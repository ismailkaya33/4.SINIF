/**
 * 4/D — Etkinlik sonuç kaydı.
 * Gizli veri içermez. Bağımlılıklar: Kod.gs (kayitNoIle_), OgrenciOturum.gs (oturumKaydi_).
 * Yalnız HtmlService üzerinden google.script.run ile çağrılması amaçlanır.
 */
const SONUC_SAYFASI_ADI_ = 'ETKINLIK_SONUCLARI';
const SONUC_MAX_SURE_SN_ = 86400;

function sonucSayfasi_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SONUC_SAYFASI_ADI_);
  if (!s) {
    s = ss.insertSheet(SONUC_SAYFASI_ADI_);
    s.appendRow(['KayitKimligi', 'OgrenciNo', 'Etkinlik', 'Kazanim', 'Dogru',
      'Yanlis', 'Toplam', 'YanlisDeneme', 'IlkDeneme', 'SureSaniye', 'KayitZamani']);
  }
  return s;
}

function etkinlikSonucuDogrula_(veri) {
  if (!veri || typeof veri !== 'object' || Array.isArray(veri)) return null;
  const id = String(veri.activityId || '');
  const izin = etkinlikTanimi_(id);
  if (!izin) return null;
  const fields = ['correct', 'wrong', 'total', 'wrongAttempts', 'firstTry', 'durationSeconds'];
  for (const f of fields) {
    if (!Number.isSafeInteger(veri[f]) || veri[f] < 0) return null;
  }
  if (veri.total < 1 || veri.total > izin.maxTotal ||
      veri.correct > veri.total || veri.wrong > veri.total ||
      veri.correct + veri.wrong !== veri.total ||
      veri.firstTry > veri.correct || veri.wrongAttempts > 10000 ||
      veri.durationSeconds > SONUC_MAX_SURE_SN_) return null;
  if (typeof veri.attemptId !== 'string' ||
      !/^[a-zA-Z0-9_-]{12,80}$/.test(veri.attemptId)) return null;
  return {id, izin, attemptId: veri.attemptId, correct: veri.correct,
    wrong: veri.wrong, total: veri.total, wrongAttempts: veri.wrongAttempts,
    firstTry: veri.firstTry, durationSeconds: veri.durationSeconds};
}

/**
 * Tarayıcıdan çağrılabilen uç nokta. Öğrenci kimliği istemciden ALINMAZ.
 * Token yalnızca parametrede kullanılır; tabloya/loga yazılmaz.
 */
function etkinlikSonucuKaydet(token, veri) {
  if (typeof token !== 'string' || token.length !== 73) return {basarili: false};
  const sonuc = etkinlikSonucuDogrula_(veri);
  if (!sonuc) return {basarili: false, mesaj: 'Geçersiz etkinlik sonucu.'};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return {basarili: false, mesaj: 'Sistem meşgul.'};
  try {
    const oturum = oturumKaydi_(token);
    if (!oturum) return {basarili: false, mesaj: 'Oturum geçersiz.'};
    const ogrenci = kayitNoIle_(oturum.no);
    if (!ogrenci || !ogrenci.no) return {basarili: false, mesaj: 'Öğrenci bulunamadı.'};
    const sheet = sonucSayfasi_();
    // Çakışmaları öğrenci numarası + etkinlik + deneme kimliğiyle sınırla.
    const key = ogrenci.no + ':' + sonuc.id + ':' + sonuc.attemptId;
    const last = sheet.getLastRow();
    if (last > 1) {
      const keys = sheet.getRange(2, 1, last - 1, 1).getDisplayValues();
      if (keys.some(row => row[0] === key)) {
        return {basarili: true, tekrar: true};
      }
    }
    sheet.appendRow([key, ogrenci.no, sonuc.id, sonuc.izin.kazanim,
      sonuc.correct, sonuc.wrong, sonuc.total, sonuc.wrongAttempts,
      sonuc.firstTry, sonuc.durationSeconds, new Date()]);
    return {basarili: true, tekrar: false};
  } catch (e) {
    // Sunucu iç hatalarını / tablo içeriğini istemciye aktarma.
    return {basarili: false, mesaj: 'Kayıt sırasında hata oluştu.'};
  } finally {
    lock.releaseLock();
  }
}

/**
 * Kendi ilerlemem: yalnız geçerli oturumun öğrenci numarası ile filtreler.
 * MİSAFİR denemeleri öğretmen sınıf ortalamasına katılmaz.
 */
function ogrenciIlerlemeOzeti(token) {
  const session = oturumKaydi_(token);
  if (!session) return {basarili:false};
  const student = kayitNoIle_(session.no);
  if (!student) return {basarili:false};
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SONUC_SAYFASI_ADI_);
  const rows = sheet && sheet.getLastRow() > 1 ? sheet.getRange(2,2,sheet.getLastRow()-1,9).getValues() : [];
  const unique = new Set();
  let attempts=0, correct=0, total=0;
  rows.forEach(function(r){
    if (String(r[0]).trim() !== String(student.no).trim()) return;
    const activity=String(r[1]).trim();
    const d=Number(r[3]), t=Number(r[5]);
    if (!etkinlikTanimi_(activity) || !Number.isSafeInteger(d) ||
        !Number.isSafeInteger(t) || t<1 || d<0 || d>t) return;
    unique.add(activity); attempts++; correct+=d; total+=t;
  });
  // A result and a completion declaration for the same activity count once.
  /* KATALOG BASLA: ilerleme-yollari — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const paths = {
    'mat-dogalsayilar-degerlendirme':'Matematik/dogalsayilardegerlendirme.html',
    'mat-toplamacikarma-1':'Matematik/toplamacikarmaproblem1.html',
    'mat-toplamacikarma-2':'Matematik/toplamacikarmaproblem2.html',
    'insan-sorumluluk':'Insanhaklari/insanolmasorumlulugu.html',
    'trafik-yaya':'Trafik/yayaolaraktrafikkurallarietkinligi.html',
    'fen-besinlerdegerlendirme':'Fen/besinlerdegerlendirme.html',
    'tur-ikilemeler':'Turkce/ikilemeler.html',
    'mat-cikarmaislemi':'Matematik/cikarmaislemi.html',
    'fen-besinkasifleri':'Fen/besinkasifleri.html',
    'sos-oyunzamani':'Sosyal/oyunzamani.html',
    'insan-farkliyasamlar':'Insanhaklari/farkliyasamlar.html',
    'mat-cikarmadatahmin':'Matematik/cikarmadatahmin.html',
    'mat-toplama-problemleri-sinav':'Matematik/mat-toplama-problemleri-sinav.html',
    'sos-konum':'Sosyal/konumkasifi.html',
    'tur-atasozu-deyim-sinav':'Turkce/tur-atasozu-deyim-sinav.html',
    'tur-cikarim-baslik':'Turkce/cikarimbaslik.html',
    'trafik-oyunaraclari':'Trafik/oyunaraclari.html',
    'tur-tablo-grafik':'Turkce/kantindedektifi.html',
    'tur-ozdeyisler':'Turkce/ozdeyisler.html',
    'sos-gecmistebiz-sinav':'Sosyal/sos-gecmistebiz-sinav.html',
    'tur-pekistirme':'Turkce/pekistirme.html',
    'tur-sozavcilar':'Turkce/sozavcıları.html',
    'insan-hak-kisitlama':'Insanhaklari/haklarimizinpesinde.html',
    'tur-gercek-hayal':'Turkce/gercekmihayalmi.html',
    'tur-bilgi-kaynagi':'Turkce/bilgidedektifi.html',
    'mat-carpma':'Matematik/carpmaustalari.html',
    'sos-kroki':'Sosyal/krokiatolyesi.html',
    'trafik-ulasim-araclari':'Trafik/ulasimaraclari.html',
    'fen-alkol-sigara':'Fen/sagligimibenkorurum.html',
    'tur-cumle-bilgisi':'Turkce/cumlekasabasi.html',
    'insan-bilincli-vatandas':'Insanhaklari/hakozgurluksorumluluk2.html',
    'mat-kisayoldan-carpma':'Matematik/kisayoldancarpma.html',
    'mat-carpma-atolyesi':'Matematik/carpmaatolyesi.html',
    'fen-kuvvetin-etkileri':'Fen/kuvvetparki.html',
    'fen-miknatislar':'Fen/miknatislaboratuvari.html',
    'tur-ana-fikir-duygu':'Turkce/anafikiranaduygu.html',
    'sos-dogal-beseri':'Sosyal/dogalbeseri.html',
    'insan-hak-saygi':'Insanhaklari/saygiyolu.html',
    'mat-carpma-tahmin':'Matematik/carpmatahmin.html',
    'mat-yuvarlama':'Matematik/yuvarlama.html',
    'mat-yuvarlama2':'Matematik/yuvarlama2.html',
    'mat-toplama':'Matematik/toplama.html',
    'mat-zihinden-toplama':'Matematik/zihindentoplama.html',
    'mat-zihinden-cikarma':'Matematik/zihindencikarma.html',
    'mat-toplama2':'Matematik/toplama2.html',
    'mat-oruntuler-ana':'Matematik/oruntuler.html',
    'mat-kayipsayilar-ana':'Matematik/kayipsayilar.html',
    'mat-sayi-problemleri':'Matematik/sayiproblemleri.html',
    'mat-sayilar':'Matematik/sayilar.html',
    'mat-karsilastir-sirala':'Matematik/sayilarikarsilastirsirala.html',
    'tur-es-sesli-1':'Turkce/essesli.html',
    'tur-es-sesli-2':'Turkce/essesli2.html',
    'tur-es-zit-anlam':'Turkce/eszitanlam.html',
    'tur-gercek-mecaz-terim-1':'Turkce/gercekmecazterim.html',
    'tur-gercek-mecaz-terim-2':'Turkce/gercekmecazterim2.html',
    'tur-dogrusunu-yaz':'Turkce/dogrusunuyaz.html',
    'tur-dil-koruyucusu':'Turkce/dilkoruyucusu.html',
    'tur-noktalama-isaretleri':'Turkce/noktalamaisaretleri.html',
    'tur-harf-hece':'Turkce/harfhece.html',
    'tur-metnin-konusu':'Turkce/metninkonusu.html',
    'tur-metnin-bolumleri':'Turkce/metninbolumleri.html',
    'tur-metin-mimarlari':'Turkce/metinmimarlari.html',
    'tur-hikaye-dedektifi':'Turkce/hikayededektifi.html',
    'fen-madenler-1':'Fen/madenler.html',
    'fen-madenler-2':'Fen/madenler2.html',
    'fen-fosiller-1':'Fen/fosiller.html',
    'fen-fosiller-2':'Fen/fosiller2.html',
    'fen-dunya-hareketleri-1':'Fen/dunyaninhareketleri.html',
    'fen-dunya-hareketleri-2':'Fen/dunyaninhareketleri2.html',
    'fen-dunya-hareketleri-3':'Fen/dunyaninhareketleri3.html',
    'fen-besin-akademisi':'Fen/besinakademisi.html',
    'fen-unite-degerlendirme-1':'Fen/unitedegerlendirme1.html',
    'sos-aile-tarihi':'Sosyal/ailetarihi.html',
    'sos-ilgi-ihtiyac-yetenek':'Sosyal/ilgiihtiyacyetenek.html',
    'sos-kendini-onun-yerine-koy':'Sosyal/kendinionunyerinekoy.html',
    'fen-kuvvet-atolyesi':'Fen/kuvvetatolyesi.html',
    'fen-miknatis-atolyesi':'Fen/miknatisatolyesi.html',
    'fen-madde-atolyesi':'Fen/maddeatolyesi.html',
    'sos-hava-gozlem':'Sosyal/havagozlem.html',
    'mat-carpma-problemleri':'Matematik/carpmaproblemleri.html',
    'insan-hak-birlikte':'Insanhaklari/birlikteyasam.html',
    'trafik-gecis-ustunlugu':'Trafik/gecisustunlugu.html',
    'tr-karsilastirma-cumleleri':'Turkce/karsilastirmacumleleri.html',
    'mat-bolme-ustalari':'Matematik/bolmeustalari.html',
    'mat-bolme-atolyesi':'Matematik/bolmeatolyesi.html',
    'sos-yer-sekilleri-nufus':'Sosyal/yersekillerinufus.html',
    'sos-afet-hazirlik':'Sosyal/afethazirlik.html',
    'sos-yeryuzu-maketi':'Sosyal/yeryuzumaketi.html',
    'trafik-meslek-kurum':'Trafik/trafikmeslekleri.html',
    'insan-hak-farklilik-saygi':'Insanhaklari/farkliliklarasaygi.html',
    'tr-benzetme-orneklendirme':'Turkce/benzetmeorneklendirme.html',
    'sos-kurtulus':'Sosyal/kurtulus.html',
    'sos-milli-kultur':'Sosyal/millikultur.html',
    'sos-milli-mucadele':'Sosyal/millimucadele.html',
    'insan-hak-cocuk-yetiskin':'Insanhaklari/cocukveyetiskinfarklar.html',
    'insan-hak-ozgurluk-sorumluluk':'Insanhaklari/hakozgurluksorumluluk.html',
    'trafik-temel-kavramlar':'Trafik/temelkavramlar.html',
    'mat-zihinden-bolme-tahmin':'Matematik/zihindenbolmetahmin.html',
    'fen-madde-ozellikleri':'Fen/maddeozellikleri.html',
    'mat-bolme-pastanesi':'Matematik/bolme-pastanesi.html',
    'mat-esitlik':'Matematik/esitlik.html',
    'fen-kutle-hacim':'Fen/kutlehacim.html',
    'fen-miknatis-kullanim':'Fen/miknatiskullanim.html',
    'fen-gece-gunduz-3d':'Fen/gecegunduz3d.html',
    'mat-bolme-problemleri':'Matematik/bolmeproblemleri.html',
    'ih-adalet-esitlik':'Insanhaklari/adaletesitlik.html',
    'trafik-toplu-tasima':'Trafik/toplutasima.html',
    'sos-teknolojik-urunler':'Sosyal/teknolojikurunler.html',
    'tr-siir-ana-duygu':'Turkce/siiranaduygu.html',
    'tr-5n1k':'Turkce/besnbirk.html',
    'turkiye-mersin-cografya-3b':'Sosyal/cografyaatlasi.html',
    'sos-deprem-okulu':'Sosyal/depremokulu.html',
    'tr-baglaclar':'Turkce/baglaclar.html',
    'tr-olay-sirasi':'Turkce/olaysirasi.html',
    'mat-kesirleri-tanima':'Matematik/kesirleritani.html',
    'fen-maddenin-halleri':'Fen/maddeninhalleri.html',
    'sos-teknoloji-dun-bugun':'Sosyal/teknolojidunbugun.html',
    'tr-turemis-sozcukler':'Turkce/turemissozcukler.html',
    'mat-kesir-karsilastirma':'Matematik/kesirkarsilastirma.html',
    'fen-isi-ile-degisim':'Fen/isiyladegisim.html',
    'sos-teknoloji-guvenlik':'Sosyal/teknolojiguvenlik.html',
    'tr-form-doldurma':'Turkce/formdoldurma.html',
    'mat-bolum-basamak':'Matematik/bolumbasamaksayisi.html',
    'kitap-cool-olma':'Kitaplar/cool-olma-kendin-ol.html',
    'kitap-cumhuriyetin-ilk-sabahi':'Kitaplar/cumhuriyetin-ilk-sabahi.html',
    'kitap-hani-derler-ya':'Kitaplar/hani-derler-ya.html',
    'kitap-masal-masal-icinde':'Kitaplar/masal-masal-icinde.html',
    'kitap-siz-var-ne-demek':'Kitaplar/siz-var-ne-demek.html',
    'kitap-sizin-orada-ne-diyorlar':'Kitaplar/sizin-orada-ne-diyorlar.html',
    'fen-madde-ozellikleri-3d':'Fen/maddeozellikleri3d.html',
    'fen-madde-halleri-3d':'Fen/maddehalleri3d.html',
    'fen-karisim-ayirma-3d':'Fen/karisimayirma3d.html'
  };
/* KATALOG BITIR: ilerleme-yollari */
  const available = new Set(SECILI_ETKINLIKLER_);
  Object.keys(SONUC_IZINLI_ETKINLIKLER_).forEach(id=>available.add(paths[id]||id));
  const completed = new Set([...unique].map(id=>paths[id]||id));
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  function ownIds(name) {
    const sh=ss.getSheetByName(name);
    return sh && sh.getLastRow()>1 ? sh.getRange(2,1,sh.getLastRow()-1,2).getDisplayValues()
      .filter(r=>String(r[0]).trim()===String(student.no).trim()).map(r=>r[1]) : [];
  }
  ownIds(ETKINLIK_BEYAN_SAYFASI_).forEach(id=>{if(available.has(id))completed.add(id)});
  // Cevap defteri: bütün soruları kayıtlıysa bitiş sonucu gelmemiş olsa da "bitti";
  // bir kısmı kayıtlıysa "yarım" (öğretmenin kararı 2026-11-27, kural 6).
  const answerCounts={};
  const answerSheet=ss.getSheetByName(CEVAP_SAYFASI_ADI_);
  if(answerSheet&&answerSheet.getLastRow()>1){
    // B: OgrenciNo, C: Etkinlik
    answerSheet.getRange(2,2,answerSheet.getLastRow()-1,2).getDisplayValues().forEach(function(r){
      if(String(r[0]).trim()!==String(student.no).trim())return;
      const id=String(r[1]).trim();
      if(etkinlikTanimi_(id))answerCounts[id]=(answerCounts[id]||0)+1;
    });
  }
  const partial=[];
  Object.keys(answerCounts).forEach(function(id){
    if(unique.has(id))return;
    const need=etkinlikTanimi_(id).soruSayisi||0;
    if(need>0&&answerCounts[id]>=need){unique.add(id);completed.add(paths[id]||id);}
    else partial.push({id:id,cevap:answerCounts[id],toplam:need});
  });
  const notes=new Set(ownIds(DEFTER_DURUM_SAYFA_).filter(defterNotuGecerli_).map(defterNotuStandart_));
  const noteTotal=Object.keys(DEFTER_NOTLARI_).reduce((n,dir)=>n+DEFTER_NOTLARI_[dir].length,0);
  const taskTotal=available.size+noteTotal, taskDone=completed.size+notes.size;
  return {basarili:true,etkinlikSayisi:completed.size,denemeSayisi:attempts,
    defterSayisi:notes.size,tamamlananCalisma:taskDone,toplamCalisma:taskTotal,
    tamamlamaOrani:taskTotal?Math.round(taskDone*100/taskTotal):0,
    dogru:correct,toplam:total,oran:total?Math.round(correct*100/total):0,
    kaydedilenEtkinlikler:[...unique],yarimEtkinlikler:partial};
}


/** Soru bazlı değerlendirme yanıtları; öğrenci numarası yalnız oturumdan çözülür. */
const ETKINLIK_SORU_SONUCLARI_SAYFASI_ = 'ETKINLIK_SORU_SONUCLARI';
const FEN_BESINLER_DEGERLENDIRME_ID_ = 'fen-besinlerdegerlendirme';
function etkinlikSoruSonucuKaydet(token, veri) {
  if (typeof token !== 'string' || token.length !== 73 || !veri || typeof veri !== 'object' || Array.isArray(veri) ||
      veri.activityId !== FEN_BESINLER_DEGERLENDIRME_ID_ || typeof veri.attemptId !== 'string' ||
      !/^[A-Za-z0-9_-]{12,80}$/.test(veri.attemptId) ||
      !Number.isSafeInteger(veri.question) || veri.question < 1 || veri.question > 200 ||
      !Array.isArray(veri.choices) || veri.choices.length < 1 || veri.choices.length > 20 ||
      veri.choices.some(function(x){return !['correct','wrong','unanswered'].includes(x)})) return {basarili:false};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return {basarili:false};
  try {
    const session = oturumKaydi_(token);
    if (!session) return {basarili:false};
    const pupil = kayitNoIle_(session.no);
    if (!pupil || !pupil.no) return {basarili:false};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(ETKINLIK_SORU_SONUCLARI_SAYFASI_);
    if (!sheet) {
      sheet = ss.insertSheet(ETKINLIK_SORU_SONUCLARI_SAYFASI_);
      sheet.appendRow(['KayitKimligi','OgrenciNo','Etkinlik','DenemeKimligi','SoruNo','SecimGecmisi','GuncellemeZamani']);
    }
    const key = String(pupil.no)+':'+veri.activityId+':'+veri.attemptId+':'+veri.question;
    const last = sheet.getLastRow();
    const keys = last > 1 ? sheet.getRange(2,1,last-1,1).getDisplayValues() : [];
    const row = keys.findIndex(function(r){return r[0]===key;});
    const record = [key,String(pupil.no),veri.activityId,veri.attemptId,veri.question,JSON.stringify(veri.choices),new Date()];
    if (row >= 0) sheet.getRange(row+2,1,1,7).setValues([record]);
    else sheet.appendRow(record);
    return {basarili:true};
  } catch (e) { return {basarili:false}; }
  finally { lock.releaseLock(); }
}


/* ==== Cevap defteri (öğretmenin kararı 2026-11-27) ====
 * Öğrencinin bitirdiği HER soru tek satır olarak yazılır; aynı öğrenci+etkinlik+soru için İLK kayıt geçerlidir,
 * sonradan değiştirilemez. Öğrenci etkinliği yeniden açınca kayıtlı cevaplar geri verilir, kalanları çözer.
 * Cevaplanmayan soru "boş" sayılır (öğretmen raporu etkinliğin soru sayısından hesaplar).
 * Öğrenci numarası yalnız oturumdan çözülür; token tabloya yazılmaz. */
const CEVAP_SAYFASI_ADI_ = 'ETKINLIK_CEVAPLARI';
const CEVAP_SORU_KIMLIGI_ = /^[A-Za-z0-9_.:-]{1,60}$/;

function cevapSayfasi_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(CEVAP_SAYFASI_ADI_);
  if (!s) {
    s = ss.insertSheet(CEVAP_SAYFASI_ADI_);
    s.appendRow(['KayitKimligi', 'OgrenciNo', 'Etkinlik', 'Soru', 'Cozuldu', 'IlkDenemede', 'Cevap', 'KayitZamani']);
    s.getRange('A:A').setNumberFormat('@');
    s.getRange('D:D').setNumberFormat('@');
  }
  return s;
}

/** Tarayıcıdan gelen tek soru cevabını denetler. Geçersizse null. */
function etkinlikCevabiDogrula_(veri) {
  if (!veri || typeof veri !== 'object' || Array.isArray(veri)) return null;
  const id = String(veri.activityId || '');
  const izin = etkinlikTanimi_(id);
  if (!izin) return null;
  if (typeof veri.questionId !== 'string' || !CEVAP_SORU_KIMLIGI_.test(veri.questionId)) return null;
  if (typeof veri.correct !== 'boolean' || typeof veri.firstTry !== 'boolean') return null;
  if (veri.firstTry && !veri.correct) return null;
  let cevap = '';
  if (veri.answer !== undefined && veri.answer !== null) {
    if (typeof veri.answer !== 'string' || veri.answer.length > 80 || /[\u0000-\u001f<>]/.test(veri.answer)) return null;
    cevap = veri.answer;
  }
  return {id, izin, soru: veri.questionId, cozuldu: veri.correct, ilk: veri.firstTry, cevap};
}

function cevapSatiri_(r) {
  return {questionId: String(r[3]), correct: String(r[4]) === '1', firstTry: String(r[5]) === '1', answer: String(r[6] || '')};
}

/** Kendi cevaplarım: yalnız oturumdaki öğrencinin, istenen etkinlikteki kayıtları. */
function etkinlikCevaplarim(token, activityId) {
  if (typeof token !== 'string' || token.length !== 73 || !etkinlikTanimi_(String(activityId || ''))) return {basarili: false};
  try {
    const oturum = oturumKaydi_(token);
    if (!oturum) return {basarili: false, mesaj: 'Oturum geçersiz.'};
    const ogrenci = kayitNoIle_(oturum.no);
    if (!ogrenci || !ogrenci.no) return {basarili: false};
    const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CEVAP_SAYFASI_ADI_);
    if (!s || s.getLastRow() < 2) return {basarili: true, cevaplar: []};
    const onEk = String(ogrenci.no) + ':' + activityId + ':';
    /* Tek okuma: satır satır okumak 100+ kayıtta saniyeler sürüyordu (2026-11-30). */
    const cevaplar = s.getRange(2, 1, s.getLastRow() - 1, 8).getDisplayValues()
      .filter(function(r) { return r[0].indexOf(onEk) === 0; }).map(cevapSatiri_);
    return {basarili: true, cevaplar: cevaplar};
  } catch (e) {
    return {basarili: false, mesaj: 'Cevaplar okunamadı.'};
  }
}

/** Tek soru cevabını kaydeder. Daha önce kaydedildiyse DEĞİŞTİRMEZ, kayıtlı olanı döndürür (kilitli). */
function etkinlikCevabiKaydet(token, veri) {
  if (typeof token !== 'string' || token.length !== 73) return {basarili: false};
  const c = etkinlikCevabiDogrula_(veri);
  if (!c) return {basarili: false, mesaj: 'Geçersiz cevap.'};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return {basarili: false, mesaj: 'Sistem meşgul.'};
  try {
    const oturum = oturumKaydi_(token);
    if (!oturum) return {basarili: false, mesaj: 'Oturum geçersiz.'};
    const ogrenci = kayitNoIle_(oturum.no);
    if (!ogrenci || !ogrenci.no) return {basarili: false, mesaj: 'Öğrenci bulunamadı.'};
    const s = cevapSayfasi_();
    const onEk = String(ogrenci.no) + ':' + c.id + ':', anahtar = onEk + c.soru;
    if (s.getLastRow() > 1) {
      const bulunan = s.getRange(2, 1, s.getLastRow() - 1, 1).createTextFinder(onEk).matchCase(true).findAll()
        .filter(function(h) { return String(h.getValue()).indexOf(onEk) === 0; });
      const ayni = bulunan.find(function(h) { return String(h.getValue()) === anahtar; });
      if (ayni) return {basarili: true, kilitli: true, kayit: cevapSatiri_(s.getRange(ayni.getRow(), 1, 1, 8).getDisplayValues()[0])};
      const sinir = c.izin.soruSayisi || c.izin.maxTotal;
      if (bulunan.length >= sinir) return {basarili: false, mesaj: 'Soru sayısı sınırı.'};
    }
    s.appendRow([anahtar, String(ogrenci.no), c.id, c.soru, c.cozuldu ? 1 : 0, c.ilk ? 1 : 0, c.cevap, new Date()]);
    return {basarili: true, kilitli: false, kayit: {questionId: c.soru, correct: c.cozuldu, firstTry: c.ilk, answer: c.cevap}};
  } catch (e) {
    return {basarili: false, mesaj: 'Kayıt sırasında hata oluştu.'};
  } finally {
    lock.releaseLock();
  }
}

/** Birden çok soru cevabını TEK seferde kaydeder (2026-11-30). Neden: "Kontrol et"e basınca bir bölümün 20–30 cevabı
 * aynı anda ayrı ayrı geliyordu; her biri kilidi 10 sn bekleyip "meşgul" dönüyor, öğrenci çıkınca cevaplar kayboluyordu.
 * Kurallar tek kayıtla aynı: ilk kayıt geçerli (kilitli döner), etkinliğin soru sayısı aşılmaz.
 * Dönüş: {basarili, sonuclar:[{questionId, basarili, kilitli, kayit}]} — geçersiz cevap basarili:false (yeniden denenmez). */
function etkinlikCevaplariniKaydet(token, liste) {
  if (typeof token !== 'string' || token.length !== 73 || !Array.isArray(liste) || !liste.length || liste.length > 200) return {basarili: false};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return {basarili: false, mesaj: 'Sistem meşgul.'};
  try {
    const oturum = oturumKaydi_(token);
    if (!oturum) return {basarili: false, mesaj: 'Oturum geçersiz.'};
    const ogrenci = kayitNoIle_(oturum.no);
    if (!ogrenci || !ogrenci.no) return {basarili: false, mesaj: 'Öğrenci bulunamadı.'};
    const no = String(ogrenci.no), s = cevapSayfasi_();
    const mevcut = {}, sayac = {};
    if (s.getLastRow() > 1) {
      s.getRange(2, 1, s.getLastRow() - 1, 8).getDisplayValues().forEach(function(r) {
        if (r[0].indexOf(no + ':') !== 0) return;
        mevcut[r[0]] = r;
        sayac[r[2]] = (sayac[r[2]] || 0) + 1;
      });
    }
    const yeni = [], zaman = new Date();
    const sonuclar = liste.map(function(veri) {
      const soruKimligi = veri && typeof veri.questionId === 'string' ? veri.questionId : '';
      const c = etkinlikCevabiDogrula_(veri);
      if (!c) return {questionId: soruKimligi, basarili: false};
      const anahtar = no + ':' + c.id + ':' + c.soru;
      if (mevcut[anahtar]) return {questionId: c.soru, basarili: true, kilitli: true, kayit: cevapSatiri_(mevcut[anahtar])};
      if ((sayac[c.id] || 0) >= (c.izin.soruSayisi || c.izin.maxTotal)) return {questionId: c.soru, basarili: false};
      const satir = [anahtar, no, c.id, c.soru, c.cozuldu ? 1 : 0, c.ilk ? 1 : 0, c.cevap, zaman];
      yeni.push(satir);
      mevcut[anahtar] = satir.map(String);
      sayac[c.id] = (sayac[c.id] || 0) + 1;
      return {questionId: c.soru, basarili: true, kilitli: false, kayit: {questionId: c.soru, correct: c.cozuldu, firstTry: c.ilk, answer: c.cevap}};
    });
    if (yeni.length) s.getRange(s.getLastRow() + 1, 1, yeni.length, 8).setValues(yeni);
    return {basarili: true, sonuclar: sonuclar};
  } catch (e) {
    return {basarili: false, mesaj: 'Kayıt sırasında hata oluştu.'};
  } finally {
    lock.releaseLock();
  }
}
