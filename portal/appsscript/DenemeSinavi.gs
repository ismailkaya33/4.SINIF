/**
 * 4/D — Online Deneme Sınavı kayıt modülü (deneme.html + sonuclar.html, main dalı).
 * GitHub Actions bu dosyayı öğrenci portalı projesine "DenemeSinavi" adıyla yükler.
 *
 * - doPost: deneme.html'den gelen sonuç (tur: deneme_sonuc), ara verme / ilerleme
 *   (tur: deneme_ara) ve giriş kontrolü (tur: deneme_durum) istekleri.
 * - doGet (Kod.gs) ?tur=deneme_sonuclari → dnmSonuclariOku_ : öğretmenin sonuç paneli.
 *   Okuma için Komut dosyası özelliği DENEME_OKUMA_KODU gerekir (depoya yazılmaz).
 *
 * Sayfalar (portal tablosunda kendiliğinden açılır):
 *   DENEME_<SINAV>        → bitirenlerin sonuçları
 *   DENEME_<SINAV>_DURUM  → başlayan / ara veren / bitiren (devam kaydı)
 */

function doPost(e) {
  let body = {};
  try {
    body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
  } catch (_) {
    return dnmJson_({ ok: false, error: 'Geçersiz istek' });
  }
  if (body && (body.tur === 'deneme_sonuc' || body.tur === 'deneme_ara' || body.tur === 'deneme_durum')) {
    return dnmPost_(body);
  }
  return dnmJson_({ ok: false, error: 'Bilinmeyen istek' });
}

function dnmJson_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function dnmSinavKimligi_(sinavId) {
  const id = String(sinavId || '').trim();
  return /^[a-zA-Z0-9_-]{1,40}$/.test(id) ? id : '';
}

function dnmSayfaAdi_(sinavId) {
  return 'DENEME_' + String(sinavId).replace(/[^a-zA-Z0-9]/g, '_').toUpperCase().slice(0, 25);
}

function dnmSonucSayfasi_(sinavId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ad = dnmSayfaAdi_(sinavId);
  let sayfa = ss.getSheetByName(ad);
  if (!sayfa) {
    sayfa = ss.insertSheet(ad);
    sayfa.appendRow([
      'Zaman', 'AdSoyad', 'Sinif', 'GirisKodu',
      'ToplamDogru', 'ToplamYanlis', 'ToplamBos', 'ToplamNet',
      'SureDakika', 'SinavBaslik', 'DersOzet', 'Cevaplar'
    ]);
    sayfa.setFrozenRows(1);
  }
  return sayfa;
}

function dnmDurumSayfasi_(sinavId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ad = dnmSayfaAdi_(sinavId) + '_DURUM';
  let sayfa = ss.getSheetByName(ad);
  if (!sayfa) {
    sayfa = ss.insertSheet(ad);
    sayfa.appendRow([
      'Guncelleme', 'AdSoyad', 'Sinif', 'GirisKodu', 'Durum',
      'Oturum', 'KalanDakika', 'IsaretliSoru', 'KalanMs', 'Cevaplar'
    ]);
    sayfa.setFrozenRows(1);
  }
  return sayfa;
}

function dnmKisiAnahtari_(sinif, adSoyad) {
  const up = (s) => String(s || '').trim().replace(/\s+/g, ' ')
    .replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
  return up(sinif) + '|' + up(adSoyad);
}

function dnmMetin_(v, uzunluk) {
  return String(v == null ? '' : v).slice(0, uzunluk);
}

function dnmDurumSatiriBul_(sayfa, anahtar) {
  const son = sayfa.getLastRow();
  if (son < 2) return 0;
  const veri = sayfa.getRange(2, 2, son - 1, 2).getValues(); // AdSoyad, Sinif
  for (let i = veri.length - 1; i >= 0; i--) {
    if (dnmKisiAnahtari_(veri[i][1], veri[i][0]) === anahtar) return i + 2;
  }
  return 0;
}

function dnmDurumYaz_(body, durum) {
  const sayfa = dnmDurumSayfasi_(body.sinavId);
  const anahtar = dnmKisiAnahtari_(body.sinif, body.adSoyad);
  const satir = dnmDurumSatiriBul_(sayfa, anahtar);
  const cevaplar = dnmMetin_(body.cevaplar || '{}', 5000);
  let isaretli = 0;
  try { isaretli = Object.keys(JSON.parse(cevaplar)).length; } catch (_) {}
  const kalanMs = Math.max(0, Math.min(24 * 3600000, Number(body.kalanMs) || 0));
  const deger = [
    new Date(),
    dnmMetin_(body.adSoyad, 80),
    dnmMetin_(body.sinif, 80),
    dnmMetin_(body.girisKodu, 30),
    durum,
    Math.max(0, Math.min(9, Number(body.oturum) || 0)),
    Math.ceil(kalanMs / 60000),
    isaretli,
    kalanMs,
    cevaplar
  ];
  if (satir) {
    if (durum === 'BITTI') {
      sayfa.getRange(satir, 1).setValue(new Date());
      sayfa.getRange(satir, 5).setValue('BITTI');
    } else {
      sayfa.getRange(satir, 1, 1, 10).setValues([deger]);
    }
  } else if (durum !== 'BITTI') {
    sayfa.appendRow(deger);
  }
}

function dnmBitirdiMi_(sinavId, anahtar) {
  const sayfa = dnmSonucSayfasi_(sinavId);
  const son = sayfa.getLastRow();
  if (son < 2) return false;
  const veri = sayfa.getRange(2, 2, son - 1, 2).getValues();
  return veri.some((r) => dnmKisiAnahtari_(r[1], r[0]) === anahtar);
}

function dnmDurumOku_(body) {
  const anahtar = dnmKisiAnahtari_(body.sinif, body.adSoyad);
  if (dnmBitirdiMi_(body.sinavId, anahtar)) return { ok: true, bitti: true, devam: null };
  const sayfa = dnmDurumSayfasi_(body.sinavId);
  const satir = dnmDurumSatiriBul_(sayfa, anahtar);
  if (!satir) return { ok: true, bitti: false, devam: null };
  const r = sayfa.getRange(satir, 1, 1, 10).getValues()[0];
  if (String(r[4]) === 'BITTI') return { ok: true, bitti: true, devam: null };
  return {
    ok: true, bitti: false,
    devam: { durum: String(r[4]), oturum: Number(r[5]) || 1, kalanMs: Number(r[8]) || 0, cevaplar: String(r[9] || '{}') }
  };
}

function dnmPost_(body) {
  body.sinavId = dnmSinavKimligi_(body.sinavId);
  if (!body.sinavId) return dnmJson_({ ok: false, error: 'sinavId eksik' });
  if (!String(body.adSoyad || '').trim() || !String(body.sinif || '').trim()) {
    return dnmJson_({ ok: false, error: 'Ad veya sınıf eksik' });
  }
  if (body.tur === 'deneme_durum') {
    try { return dnmJson_(dnmDurumOku_(body)); } catch (_) { return dnmJson_({ ok: false, error: 'Durum okuma hatası' }); }
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    if (body.tur === 'deneme_ara') {
      dnmDurumYaz_(body, dnmMetin_(body.durum || 'ARA', 12).toUpperCase());
      return dnmJson_({ ok: true });
    }
    // deneme_sonuc
    const sayfa = dnmSonucSayfasi_(body.sinavId);
    sayfa.appendRow([
      new Date(),
      dnmMetin_(body.adSoyad, 80),
      dnmMetin_(body.sinif, 80),
      dnmMetin_(body.girisKodu, 30),
      Number(body.toplamDogru) || 0,
      Number(body.toplamYanlis) || 0,
      Number(body.toplamBos) || 0,
      dnmMetin_(body.toplamNet || '0', 10),
      Number(body.sureDakika) || 0,
      dnmMetin_(body.sinavBaslik, 120),
      dnmMetin_(JSON.stringify(body.dersOzet || {}), 2000),
      dnmMetin_(body.cevaplar, 2000)
    ]);
    try { dnmDurumYaz_(body, 'BITTI'); } catch (_) {}
    return dnmJson_({ ok: true });
  } catch (err) {
    return dnmJson_({ ok: false, error: 'Kayıt hatası' });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

// Öğretmen sonuç paneli (sonuclar.html). Kod, Komut dosyası özelliklerindeki
// DENEME_OKUMA_KODU ile aynı olmalı; özellik yoksa okuma kapalıdır.
function dnmSonuclariOku_(e) {
  try {
    const p = (e && e.parameter) || {};
    const beklenen = String(PropertiesService.getScriptProperties().getProperty('DENEME_OKUMA_KODU') || '').trim().toUpperCase();
    if (!beklenen) return dnmJson_({ ok: false, error: 'Okuma kodu ayarlanmamış (Apps Script > Proje ayarları > Komut dosyası özellikleri > DENEME_OKUMA_KODU).' });
    if (String(p.kod || '').trim().toUpperCase() !== beklenen) return dnmJson_({ ok: false, error: 'Öğretmen okuma kodu hatalı.' });
    const sinavId = dnmSinavKimligi_(p.sinavId);
    if (!sinavId) return dnmJson_({ ok: false, error: 'sinavId eksik' });

    const sayfa = dnmSonucSayfasi_(sinavId);
    const son = sayfa.getLastRow();
    if (son < 2) return dnmJson_({ ok: true, results: [] });
    const rows = sayfa.getRange(2, 1, son - 1, 12).getDisplayValues();
    const results = rows.map((r) => ({
      tarihSaat: r[0], adSoyad: r[1], sinif: r[2], girisKodu: r[3],
      toplamDogru: Number(r[4]), toplamYanlis: Number(r[5]), toplamBos: Number(r[6]),
      toplamNet: r[7], sureDakika: Number(r[8]), sinavBaslik: r[9],
      dersOzet: (() => { try { return JSON.parse(r[10]); } catch (_) { return {}; } })(),
      cevaplar: r[11]
    }));
    return dnmJson_({ ok: true, results });
  } catch (err) {
    return dnmJson_({ ok: false, error: 'Okuma hatası' });
  }
}

/* ---------- Öğrenci portalı: "Deneme Sonucum" (öğretmenin isteği 2026-12-15) ----------
 * Yalnız oturumu açık öğrencinin KENDİ sonucu döner; sıralama ve sınıf ortalaması gönderilmez.
 * Sonuç, sınavın bitiş saatinden sonra görünür. Yeni sınav eklenince bu listeye de yazılır. */
const DNM_SINAVLAR_ = [
  { id: 'deneme-4', baslik: 'Deneme Sınavı 4', bitis: '2027-01-10T21:00:00+03:00' },
  { id: 'deneme-3', baslik: 'Deneme Sınavı 3', bitis: '2026-12-27T21:00:00+03:00' },
  { id: 'deneme-2', baslik: 'Deneme Sınavı 2', bitis: '2026-12-20T21:00:00+03:00' },
  { id: 'deneme-1', baslik: 'Deneme Sınavı 1', bitis: '2026-12-13T21:00:00+03:00' }
];
const DNM_DERSLER_ = [['turkce', 'Türkçe'], ['matematik', 'Matematik'], ['sosyal', 'Sosyal Bilgiler'], ['fen', 'Fen Bilimleri']];

/** Sınavda yazılan adın hangi öğrenciye ait olduğunu bulur; emin olunamazsa '' döner.
 *  Önce tam ad; yoksa eksik ya da fazla yazılmış ad (ör. ikinci ad) yalnız TEK öğrenciye uyuyorsa kabul edilir. */
function dnmOgrenciBul_(yazilan, kayitAdlari) {
  const ad = veliRaporAdNormal_(yazilan);
  if (!ad) return '';
  const bitisik = (x) => x.replace(/ /g, '');   // METE HAN = METEHAN
  const tam = kayitAdlari.filter((k) => bitisik(k) === bitisik(ad));
  if (tam.length) return tam.length === 1 ? tam[0] : '';
  const parca = ad.split(' ');
  if (parca.length < 2) return '';
  const icinde = (az, cok) => az.length >= 2 && az.every((x) => cok.indexOf(x) >= 0);
  const uyan = kayitAdlari.filter((k) => { const p = k.split(' '); return icinde(parca, p) || icinde(p, parca); });
  return uyan.length === 1 ? uyan[0] : '';
}

/** "1:A, 2:-, 3:C" kaydını "A-C" dizisine çevirir (yanlışlara bakma bağlantısı için). Kayıt bozuksa '' döner. */
function dnmCevapDizisi_(kayit) {
  const parcalar = String(kayit || '').split(',').map((x) => x.trim()).filter(Boolean);
  let dizi = '';
  for (let i = 0; i < parcalar.length; i++) {
    const m = /^(\d{1,3}):([A-E-])$/.exec(parcalar[i]);
    if (!m || Number(m[1]) !== i + 1) return '';
    dizi += m[2];
  }
  return dizi;
}

/** Tarayıcıdan çağrılır: öğrencinin bitmiş sınavlardaki kendi sonuçları (yeni sınav önce). */
function ogrenciDenemeSonuclari(token) {
  const oturum = oturumKaydi_(token);
  const ogrenci = oturum ? kayitNoIle_(oturum.no) : null;
  if (!ogrenci) return { basarili: false, sonuclar: [] };
  const benim = veliRaporAdNormal_(ogrenci.ad);
  const kayit = kayitSayfasi_();
  const adlar = kayit.getLastRow() < 2 ? [] :
    kayit.getRange(2, 2, kayit.getLastRow() - 1, 1).getDisplayValues().map((r) => veliRaporAdNormal_(r[0])).filter(Boolean);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sonuclar = [];
  DNM_SINAVLAR_.forEach((sinav) => {
    if (Date.now() < new Date(sinav.bitis).getTime()) return;
    const sayfa = ss.getSheetByName(dnmSayfaAdi_(sinav.id));
    if (!sayfa || sayfa.getLastRow() < 2) return;
    let secilen = null;
    sayfa.getRange(2, 1, sayfa.getLastRow() - 1, 12).getDisplayValues().forEach((r) => {
      const test = String(r[3]).trim().toUpperCase() === 'TEST40';
      const benimMi = ogrenci.misafir ? test
        : !test && String(r[2]).toUpperCase().replace(/[^0-9A-Z]/g, '') === '4D' && !!benim && dnmOgrenciBul_(r[1], adlar) === benim;
      if (!benimMi) return;
      let ozet = {};
      try { ozet = JSON.parse(r[10]) || {}; } catch (_) {}
      const dersler = DNM_DERSLER_.filter((d) => ozet[d[0]]).map((d) => {
        const o = ozet[d[0]], sayi = (v) => Math.max(0, Math.min(200, Number(v) || 0));
        return { ad: d[1], d: sayi(o.d), y: sayi(o.y), b: sayi(o.b) };
      });
      if (!dersler.length) return;
      const isaretli = dersler.reduce((t, d) => t + d.d + d.y, 0);
      // Aynı öğrenci iki kez göndermişse en çok soru işaretlediği sınav gösterilir.
      if (!secilen || isaretli > secilen.isaretli) secilen = { isaretli: isaretli, dersler: dersler, cevaplar: dnmCevapDizisi_(r[11]) };
    });
    if (secilen) sonuclar.push({ id: sinav.id, baslik: sinav.baslik, dersler: secilen.dersler, cevaplar: secilen.cevaplar });
  });
  return { basarili: true, sonuclar: sonuclar };
}
