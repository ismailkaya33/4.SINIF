/** 4/D Öğrenci Portalı — E-Tabloya bağlı Apps Script. */
const GIRIS_SAYFA_ADI = 'Sayfa1';
const OTURUM_SAYFA_ADI = 'OTURUMLAR';
const OTURUM_MILISANIYE = 7 * 24 * 60 * 60 * 1000;

function doGet(e) {
  // Deneme sınavı öğretmen sonuç paneli (DenemeSinavi.gs); diğer her şey portal sayfası.
  if (e && e.parameter && e.parameter.tur === 'deneme_sonuclari') return dnmSonuclariOku_(e);
  // Apps Script sayfanın kendi viewport etiketini yok sayar; telefonun dar ekran düzenini (alttaki menü) görmesi için burada verilir.
  return HtmlService.createHtmlOutputFromFile('OgrenciGiris')
    .setTitle('4/D Öğrenci Girişi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function kayitSayfasi_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sayfa = ss.getSheetByName(GIRIS_SAYFA_ADI);
  if (!sayfa) throw new Error('Öğrenci kayıt sayfası bulunamadı.');
  return sayfa;
}

function kayitBul_(kod) {
  const sayfa = kayitSayfasi_();
  const sonSatir = sayfa.getLastRow();
  if (sonSatir < 2) return null;
  const rows = sayfa.getRange(2, 1, sonSatir - 1, 4).getDisplayValues();
  const matches = rows.filter(r => String(r[2]).trim().toUpperCase() === kod);
  // Aynı kod iki kişide bulunursa rastgele ilk hesabı açma.
  if (matches.length !== 1) return null;
  const [no, ad, , tur] = matches[0];
  if (!String(no).trim() || !String(ad).trim()) return null;
  return {
    no: String(no).trim(),
    ad: String(ad).trim(),
    misafir: String(tur).trim().toUpperCase() === 'TEST'
  };
}

function ozet_(metin) {
  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    metin,
    Utilities.Charset.UTF_8
  ).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

// Önceki deneme fonksiyonu ogrenciGirisiTest bilerek kaldırıldı.
// Giriş için tek API: ogrenciGirisiYap(kod).
