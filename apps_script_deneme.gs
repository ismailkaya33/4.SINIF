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

// ─── POST: Öğrenci sonucu kaydet ─────────────────────────────────────────────

function handleDenemePost_(body) {
  try {
    if (!body || !body.sinavId) return jsonOut_({ ok: false, error: 'sinavId eksik' });

    const sayfa = getOrCreateDenemeSheet_(body.sinavId);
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
