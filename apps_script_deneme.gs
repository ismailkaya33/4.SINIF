/**
 * 4/D — Deneme Sınavı Sonuç Kayıt Modülü
 * ========================================
 * Bu dosyayı Google Apps Script editörüne YENI bir dosya olarak ekleyin.
 * Dosya adı: apps_script_deneme (uzantısız — Apps Script .gs uzantısını kendi ekler)
 *
 * Mevcut Kod.gs dosyasında şu değişiklikleri yapın:
 *
 *  1) doPost() fonksiyonu YOKSA ekleyin, VARSA başına şu bloğu ekleyin:
 *
 *       function doPost(e) {
 *         const body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
 *         if (body.tur === 'deneme_sonuc' || body.sinavId) return handleDenemePost_(body);
 *         // ... eski doPost kodunuz devam eder
 *       }
 *
 *  2) doGet() fonksiyonunun BAŞINA şu bloğu ekleyin (function doGet(e) { şeklinde değiştirin):
 *
 *       function doGet(e) {
 *         if (e && e.parameter && e.parameter.tur === 'deneme_sonuclari') return handleDenemeGet_(e);
 *         // ... eski doGet kodunuz devam eder (HTML döndürme)
 *         return HtmlService.createHtmlOutputFromFile('OgrenciGiris').setTitle('4/D Öğrenci Girişi');
 *       }
 *
 * Değişikliklerden sonra "Yeni sürüm olarak dağıt" ile yayınlayın.
 */

// ─── Yardımcı: JSON çıktı ────────────────────────────────────────────────────

function jsonOut_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ─── Sayfa yönetimi ──────────────────────────────────────────────────────────

function getOrCreateDenemeSheet_(sinavId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ad = 'DENEME_' + String(sinavId).replace(/[^a-zA-Z0-9]/g, '_').toUpperCase().slice(0, 25);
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

// ─── Devam (ara verme) kaydı ─────────────────────────────────────────────────
// Öğrenci ara verince / 5 dakikada bir cevapları ve kalan süresi buraya yazılır.
// Böylece başka cihazdan girse de kaldığı yerden sürer; öğretmen kimin sınavda
// olduğunu bu sayfada görür. Sınav bitince satır "BITTI" olur.

function denemeKisiAnahtari_(sinif, adSoyad) {
  const up = (s) => String(s || '').trim().replace(/\s+/g, ' ')
    .replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
  return up(sinif) + '|' + up(adSoyad);
}

function getOrCreateDenemeDurumSheet_(sinavId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ad = 'DENEME_' + String(sinavId).replace(/[^a-zA-Z0-9]/g, '_').toUpperCase().slice(0, 25) + '_DURUM';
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

function denemeDurumSatiriBul_(sayfa, anahtar) {
  const son = sayfa.getLastRow();
  if (son < 2) return 0;
  const veri = sayfa.getRange(2, 2, son - 1, 2).getValues(); // AdSoyad, Sinif
  for (let i = veri.length - 1; i >= 0; i--) {
    if (denemeKisiAnahtari_(veri[i][1], veri[i][0]) === anahtar) return i + 2;
  }
  return 0;
}

function denemeDurumYaz_(body, durum) {
  const sayfa = getOrCreateDenemeDurumSheet_(body.sinavId);
  const anahtar = denemeKisiAnahtari_(body.sinif, body.adSoyad);
  const satir = denemeDurumSatiriBul_(sayfa, anahtar);
  let isaretli = 0;
  try { isaretli = Object.keys(JSON.parse(body.cevaplar || '{}')).length; } catch (_) {}
  const kalanMs = Number(body.kalanMs || 0);
  const deger = [[
    new Date(),
    String(body.adSoyad || ''),
    String(body.sinif || ''),
    String(body.girisKodu || ''),
    durum,
    Number(body.oturum || 0),
    Math.ceil(kalanMs / 60000),
    isaretli,
    kalanMs,
    String(body.cevaplar || '{}')
  ]];
  if (satir) {
    if (durum === 'BITTI') {
      sayfa.getRange(satir, 1, 1, 1).setValue(new Date());
      sayfa.getRange(satir, 5, 1, 1).setValue('BITTI');
    } else {
      sayfa.getRange(satir, 1, 1, 10).setValues(deger);
    }
  } else if (durum !== 'BITTI') {
    sayfa.appendRow(deger[0]);
  }
}

function handleDenemeAra_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    denemeDurumYaz_(body, String(body.durum || 'ARA').toUpperCase());
    return jsonOut_({ ok: true });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Durum kayıt hatası' });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

// Öğrenci giriş yaparken: daha önce bitirdi mi? yarım kalmış sınavı var mı?
function handleDenemeDurum_(body) {
  try {
    const anahtar = denemeKisiAnahtari_(body.sinif, body.adSoyad);
    const sonucSayfa = getOrCreateDenemeSheet_(body.sinavId);
    const son = sonucSayfa.getLastRow();
    if (son >= 2) {
      const veri = sonucSayfa.getRange(2, 2, son - 1, 2).getValues(); // AdSoyad, Sinif
      for (let i = 0; i < veri.length; i++) {
        if (denemeKisiAnahtari_(veri[i][1], veri[i][0]) === anahtar) {
          return jsonOut_({ ok: true, bitti: true, devam: null });
        }
      }
    }
    const durumSayfa = getOrCreateDenemeDurumSheet_(body.sinavId);
    const satir = denemeDurumSatiriBul_(durumSayfa, anahtar);
    if (satir) {
      const r = durumSayfa.getRange(satir, 1, 1, 10).getValues()[0];
      if (String(r[4]) === 'BITTI') return jsonOut_({ ok: true, bitti: true, devam: null });
      return jsonOut_({ ok: true, bitti: false, devam: { durum: r[4], oturum: Number(r[5]), kalanMs: Number(r[8]), cevaplar: String(r[9]) } });
    }
    return jsonOut_({ ok: true, bitti: false, devam: null });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Durum okuma hatası' });
  }
}

// ─── POST: Öğrenci sonucu kaydet ─────────────────────────────────────────────

function handleDenemePost_(body) {
  if (body && body.tur === 'deneme_ara') return handleDenemeAra_(body);
  if (body && body.tur === 'deneme_durum') return handleDenemeDurum_(body);
  const lock = LockService.getScriptLock();
  try {
    if (!body || !body.sinavId) return jsonOut_({ ok: false, error: 'sinavId eksik' });
    lock.waitLock(20000);

    const sayfa = getOrCreateDenemeSheet_(body.sinavId);
    try { denemeDurumYaz_(body, 'BITTI'); } catch (_) {}
    sayfa.appendRow([
      new Date(),
      String(body.adSoyad   || ''),
      String(body.sinif     || ''),
      String(body.girisKodu || ''),
      Number(body.toplamDogru  || 0),
      Number(body.toplamYanlis || 0),
      Number(body.toplamBos    || 0),
      String(body.toplamNet    || '0'),
      Number(body.sureDakika   || 0),
      String(body.sinavBaslik  || ''),
      JSON.stringify(body.dersOzet || {}),
      String(body.cevaplar  || '')
    ]);
    return jsonOut_({ ok: true });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Kayıt hatası' });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

// ─── GET: Öğretmen sonuçları okur ────────────────────────────────────────────

function handleDenemeGet_(e) {
  try {
    const params = (e && e.parameter) || {};
    const sinavId = params.sinavId || '';
    if (!sinavId) return jsonOut_({ ok: false, error: 'sinavId eksik' });

    const sayfa = getOrCreateDenemeSheet_(sinavId);
    const sonSatir = sayfa.getLastRow();
    if (sonSatir < 2) return jsonOut_({ ok: true, results: [] });

    const rows = sayfa.getRange(2, 1, sonSatir - 1, 12).getDisplayValues();
    const results = rows.map(r => ({
      tarihSaat:    r[0],
      adSoyad:      r[1],
      sinif:        r[2],
      girisKodu:    r[3],
      toplamDogru:  Number(r[4]),
      toplamYanlis: Number(r[5]),
      toplamBos:    Number(r[6]),
      toplamNet:    r[7],
      sureDakika:   Number(r[8]),
      sinavBaslik:  r[9],
      dersOzet:     (() => { try { return JSON.parse(r[10]); } catch (_) { return {}; } })(),
      cevaplar:     r[11]
    }));

    return jsonOut_({ ok: true, results });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Okuma hatası' });
  }
}
