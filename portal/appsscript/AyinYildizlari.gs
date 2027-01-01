/** 4/D öğrenci projesi: "Ayın Yıldızları" (ayın ilk üçü + ayın en çok gelişeni) OKUMA.
 *
 * Tablo sayfası: AYIN_YILDIZLARI (öğretmen her ay yapıştırır; GitHub'a yazılmaz).
 * Sütunlar (1. satır başlık):
 *  A Ay       "2026-10 Ekim"
 *  B Ödül     1 / 2 / 3 / GELİŞEN / ONUR (Onur Listesi: 4.–10. sıra, portalda sırasız ve alfabetik)
 *  C Öğrenci  Portalda görünecek ad (ör. "RENAS A.")
 *  D Not      İsteğe bağlı kısa açıklama (boş bırakılabilir)
 *  E Kayıt adı Portal kaydındaki tam ad (yalnız "bu sensin" işareti için; tarayıcıya GÖNDERİLMEZ)
 *  F Durum    YAYINDA / TASLAK (yalnız YAYINDA görünür)
 * Not: veliRaporAdNormal_ VeliRaporu.gs içindedir.
 */
const YILDIZ_SAYFASI_ = 'AYIN_YILDIZLARI';
const YILDIZ_ODULLER_ = {'1': 1, '2': 2, '3': 3, 'GELISEN': 4, 'ONUR': 5};

function ogrenciAyinYildizlari(token) {
  const oturum = oturumKaydi_(token);
  const ogrenci = oturum ? kayitNoIle_(oturum.no) : null;
  if (!ogrenci) return {basarili: false, aylar: []};
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(YILDIZ_SAYFASI_);
  if (!sh || sh.getLastRow() < 2) return {basarili: true, aylar: []};
  const benim = veliRaporAdNormal_(ogrenci.ad);
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 6).getDisplayValues();
  // Velisi Ayın Yıldızları'na "HAYIR" diyen öğrencinin satırı (E sütunundaki kayıt adına göre) gösterilmez.
  const gizli = {};
  const kayit = kayitSayfasi_();
  if (kayit.getLastRow() > 1) {
    kayit.getRange(2, 1, kayit.getLastRow() - 1, 2).getDisplayValues().forEach(r => {
      if (veliOnayiYok_(String(r[0]).trim(), 'AyinYildizlari')) gizli[veliRaporAdNormal_(r[1])] = true;
    });
  }
  const aylar = {};
  rows.forEach(r => {
    const ay = String(r[0]).trim();
    const odul = veliRaporAdNormal_(r[1]).replace(/\s|\./g, '');
    const ad = String(r[2]).trim();
    if (!ay || !ad || !YILDIZ_ODULLER_[odul] || veliRaporAdNormal_(r[5]).replace(/\s/g, '') !== 'YAYINDA') return;
    if (gizli[veliRaporAdNormal_(r[4])]) return;
    (aylar[ay] = aylar[ay] || []).push({
      sira: YILDIZ_ODULLER_[odul],
      ad: ad.slice(0, 40),
      not: String(r[3]).trim().slice(0, 80),
      ben: !!benim && veliRaporAdNormal_(r[4]) === benim
    });
  });
  const liste = Object.keys(aylar).sort((a, b) => b.localeCompare(a)).slice(0, 12)
    .map(ay => ({ay: ay.slice(0, 40), yildizlar: aylar[ay].sort((a, b) => a.sira - b.sira || a.ad.localeCompare(b.ad, 'tr')).slice(0, 20)}));
  return {basarili: true, aylar: liste, ustte: yildizYeniMi_(liste)};
}

/* En yeni ay ilk kez YAYINDA görüldüğünde zamanı saklanır; 4 gün boyunca portal ana sayfasında, karşılama satırında
 * gösterilir (öğretmenin kararı 2027-01-01; önce 3 gündü). Bu düzenden önce yayımlanmış aylar (2026-11 ve öncesi) üste çıkmaz. */
const YILDIZ_USTTE_GUN_ = 4;
function yildizYeniMi_(liste) {
  if (!liste.length) return false;
  try {   // ayar deposu okunamazsa yıldızlar yine görünür, yalnız üste çıkmaz
    const ay = liste[0].ay, anahtar = 'YILDIZ_YAYIN_' + ay.replace(/[^0-9A-Za-z-]/g, '').slice(0, 20);
    const p = PropertiesService.getScriptProperties();
    let t = Number(p.getProperty(anahtar));
    if (!t) { t = ay.slice(0, 7) <= '2026-11' ? 1 : Date.now(); p.setProperty(anahtar, String(t)); }
    return Date.now() - t < YILDIZ_USTTE_GUN_ * 864e5;
  } catch (e) { return false; }
}
