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
