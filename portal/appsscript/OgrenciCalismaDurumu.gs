/** 4/D - Defter notu tamamlandi bildirimi; kullanicinin kimligi oturumdan gelir. */
/* KATALOG BASLA: defter-notlari-izin-listesi — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const DEFTER_NOTLARI_ = Object.freeze({
 'Turkce':['metninbolumleri.png','gercekmecaz.png','ikilemeler.jpeg','pekistirme.JPG','atasozleri.png','deyimler.png','ozdeyisler.png','tr-cumle-bilgisi-1.png','tr-cumle-bilgisi-2.png','tr-cumle-bilgisi-3.png','tr-cumle-bilgisi-4.png','tr-karsilastirma-cumleleri.jpg','tr-benzetme-orneklendirme.jpg','tr-cikarim-baslik-1.png','tr-cikarim-baslik-2.png','tr-gercek-hayal-1.png','tr-gercek-hayal-2.png','tr-bilgi-kaynagi-1.png','tr-bilgi-kaynagi-2.png','tr-baglaclar.png','tr-siir-ana-duygu.png','tr-5n1k.png','tr-olay-sirasi.png','tr-turemis-sozcukler.png'],
 'Matematik':['toplama.png','cikarmadefternotu.png','cikarmadaverilmeyen.png','zihindencikarma.png','zihindentoplama.png','toplamacikarmaproblemleri.png','mat-carpma-1.png','mat-carpma-2.png','mat-carpma-3.png','mat-bolme-1.jpg','mat-bolme-2.jpg','mat-bolme-3.jpg','mat-bolme-4.jpg','mat-bolme-5.jpg','mat-bolme-6.jpg','mat-carpma-bolme-iliskisi.png','mat-bolme-problemleri.png','mat-esitlik.png'],
 'Fen':['besinler1.png','besinler2.png','besinler3.png','besinlerintazeligi.png','besinlerisaklama.png','dengelibeslenme.png','hareketliyasam.png','fen-alkol-sigara-1.png','fen-alkol-sigara-2.png','fen-kuvvetin-etkileri.jpg','fen-miknatislar.jpg','fen-madde-1.jpg','fen-madde-2.jpg','fen-miknatis-kullanim.png','fen-kutle-hacim.png'],
 'Sosyal':['farkliliklarimizvesaygi.png','ailetarihi.png','millikultur.png','mersinkultur.png','ailemcocuk.jpg','cocukoyun.png','millimucadele1.png','millimucadele2.png','millimucadele3.png','millimucadele4.png','millimucadele5.png','millimucadele6.png','millimucadele7.png','sos-yonler-1.png','sos-yonler-2.png','sos-kroki-1.png','sos-kroki-2.png','sos-dogal-beseri.jpg','sos-hava-olaylari.jpg','sos-turkiye-mersin-haritalari.jpg','sos-yer-sekilleri-nufus-1.jpg','sos-yer-sekilleri-nufus-2.jpg','sos-afet-1-deprem.jpg','sos-afet-2-sel.jpg','sos-afet-3-cig-heyelan.jpg','sos-afet-4-firtina-hortum-yildirim.jpg','sos-afet-5-erozyon.jpg','sos-teknolojik-urunler.png','sos-teknoloji-dun-bugun.png','sos-teknoloji-guvenlik.png'],
 'Insanhaklari':['ih-hak-ihlali-1.png','ih-hak-ihlali-2.png']
});
/* KATALOG BITIR: defter-notlari-izin-listesi */
const DEFTER_DURUM_SAYFA_='DEFTER_TAMAMLAMA';
function defterNotuStandart_(id) {
 if (id==='Turkce/atasozleri.jpeg') return 'Turkce/atasozleri.png';
 if (id==='Turkce/deyimler.jpeg') return 'Turkce/deyimler.png';
 return id;
}
function defterNotuGecerli_(id) {
 if (typeof id!=='string') return false;
 const canonical=defterNotuStandart_(id),items=canonical.split('/');
 return items.length===2 && Object.prototype.hasOwnProperty.call(DEFTER_NOTLARI_,items[0]) &&
    DEFTER_NOTLARI_[items[0]].indexOf(items[1])!==-1;
}
function defterDurumSayfasi_() {
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 let sheet=ss.getSheetByName(DEFTER_DURUM_SAYFA_);
 if (!sheet) {
  sheet=ss.insertSheet(DEFTER_DURUM_SAYFA_);
  sheet.appendRow(['OgrenciNo','NotKimligi','TamamlamaZamani']);
 }
 return sheet;
}
/** Bu bildirimin anlamı "öğrenci yazdığını beyan etti"dir; öğretmen doğrulaması değildir. */
function defterNotuTamamla(token,id) {
 if(!oturumTokenGecerliBicimdeMi_(token)||!defterNotuGecerli_(id))return {basarili:false};
 const lock=LockService.getScriptLock();
 if(!lock.tryLock(10000))return {basarili:false};
 try{
  const session=oturumKaydi_(token);
  if(!session)return {basarili:false};
  const pupil=kayitNoIle_(session.no);
  if(!pupil)return {basarili:false};
  const sheet=defterDurumSayfasi_();
  const canonical=defterNotuStandart_(id);
  const rows=sheet.getLastRow()>1?sheet.getRange(2,1,sheet.getLastRow()-1,2).getDisplayValues():[];
  if(rows.some(r=>String(r[0])===String(pupil.no)&&defterNotuStandart_(r[1])===canonical))return {basarili:true,tekrar:true};
  sheet.appendRow([String(pupil.no),canonical,new Date()]);
  return {basarili:true,tekrar:false};
 }catch(e){return {basarili:false}}finally{lock.releaseLock()}
}
/** Set the authenticated pupil's note state; retrying either state is safe. */
function defterNotuDurumKaydet(token,id,tamamlandi) {
 if(typeof tamamlandi!=='boolean')return {basarili:false};
 if(tamamlandi)return defterNotuTamamla(token,id);
 if(!oturumTokenGecerliBicimdeMi_(token)||!defterNotuGecerli_(id))return {basarili:false};
 const lock=LockService.getScriptLock();
 if(!lock.tryLock(10000))return {basarili:false};
 try {
  const session=oturumKaydi_(token);
  if(!session)return {basarili:false};
  const pupil=kayitNoIle_(session.no);
  if(!pupil)return {basarili:false};
  const sheet=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(DEFTER_DURUM_SAYFA_);
  if(!sheet||sheet.getLastRow()<2)return {basarili:true};
  const canonical=defterNotuStandart_(id);
  const rows=sheet.getRange(2,1,sheet.getLastRow()-1,2).getDisplayValues();
  for(let i=rows.length-1;i>=0;i--){
   if(String(rows[i][0])===String(pupil.no)&&defterNotuStandart_(rows[i][1])===canonical)sheet.deleteRow(i+2);
  }
  return {basarili:true};
 }catch(e){return {basarili:false}}finally{lock.releaseLock()}
}
function defterNotuDurumum(token) {
 if(!oturumTokenGecerliBicimdeMi_(token))return {basarili:false};
 const session=oturumKaydi_(token);
 if(!session)return {basarili:false};
 const pupil=kayitNoIle_(session.no);
 if(!pupil)return {basarili:false};
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 const sheet=ss.getSheetByName(DEFTER_DURUM_SAYFA_);
 const done=[];
 if(sheet&&sheet.getLastRow()>1){
  const rows=sheet.getRange(2,1,sheet.getLastRow()-1,2).getDisplayValues();
  rows.forEach(r=>{if(String(r[0])===String(pupil.no)&&defterNotuGecerli_(r[1]))done.push(defterNotuStandart_(r[1]))});
 }
 return {basarili:true,tamamlananlar:[...new Set(done)]};
}

/** Pilot: yalnız öğretmenin seçtiği mevcut altı etkinlik.
 * İşaret öğrenci beyanıdır; otomatik puan / doğru-yanlış sonucu değildir.
 */
/* KATALOG BASLA: secili-etkinlikler — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const SECILI_ETKINLIKLER_ = Object.freeze([
 'Turkce/ikilemeler.html',
 'Turkce/pekistirme.html',
 'Turkce/sozavcıları.html',
 'Matematik/cikarmaislemi.html',
 'Fen/besinkasifleri.html',
 'Fen/besinlerdegerlendirme.html',
 'Sosyal/oyunzamani.html',
 'Sosyal/kurtulus.html',
 'Oyunlar/carpmaordekvurma.html',
 'Matematik/dogalsayilardegerlendirme.html',
 'Matematik/toplamacikarmaproblem1.html',
 'Matematik/toplamacikarmaproblem2.html',
 'Insanhaklari/insanolmasorumlulugu.html',
 'Trafik/yayaolaraktrafikkurallarietkinligi.html',
 'Insanhaklari/farkliyasamlar.html',
 'Matematik/cikarmadatahmin.html',
 'Matematik/mat-toplama-problemleri-sinav.html',
 'Sosyal/konumkasifi.html',
 'Turkce/tur-atasozu-deyim-sinav.html',
 'Turkce/cikarimbaslik.html',
 'Trafik/oyunaraclari.html',
 'Turkce/kantindedektifi.html',
 'Turkce/ozdeyisler.html',
 'Sosyal/sos-gecmistebiz-sinav.html',
 'Insanhaklari/haklarimizinpesinde.html',
 'Turkce/gercekmihayalmi.html',
 'Turkce/bilgidedektifi.html',
 'Matematik/carpmaustalari.html',
 'Sosyal/krokiatolyesi.html',
 'Trafik/ulasimaraclari.html',
 'Fen/sagligimibenkorurum.html',
 'Turkce/cumlekasabasi.html',
 'Insanhaklari/hakozgurluksorumluluk2.html',
 'Matematik/kisayoldancarpma.html',
 'Matematik/carpmaatolyesi.html',
 'Fen/kuvvetparki.html',
 'Fen/miknatislaboratuvari.html',
 'Insanhaklari/cocukveyetiskinfarklar.html',
 'Turkce/anafikiranaduygu.html',
 'Sosyal/dogalbeseri.html',
 'Insanhaklari/saygiyolu.html',
 'Matematik/carpmatahmin.html',
 'Matematik/yuvarlama.html',
 'Matematik/yuvarlama2.html',
 'Matematik/toplama.html',
 'Matematik/zihindentoplama.html',
 'Matematik/zihindencikarma.html',
 'Matematik/toplama2.html',
 'Matematik/oruntuler.html',
 'Matematik/kayipsayilar.html',
 'Matematik/sayiproblemleri.html',
 'Matematik/sayilar.html',
 'Matematik/sayilarikarsilastirsirala.html',
 'Turkce/essesli.html',
 'Turkce/essesli2.html',
 'Turkce/eszitanlam.html',
 'Turkce/gercekmecazterim.html',
 'Turkce/gercekmecazterim2.html',
 'Turkce/dogrusunuyaz.html',
 'Turkce/dilkoruyucusu.html',
 'Turkce/noktalamaisaretleri.html',
 'Turkce/harfhece.html',
 'Turkce/metninkonusu.html',
 'Turkce/metninbolumleri.html',
 'Turkce/metinmimarlari.html',
 'Turkce/hikayededektifi.html',
 'Fen/madenler.html',
 'Fen/madenler2.html',
 'Fen/fosiller.html',
 'Fen/fosiller2.html',
 'Fen/dunyaninhareketleri.html',
 'Fen/dunyaninhareketleri2.html',
 'Fen/dunyaninhareketleri3.html',
 'Fen/besinakademisi.html',
 'Fen/unitedegerlendirme1.html',
 'Sosyal/ailetarihi.html',
 'Sosyal/ilgiihtiyacyetenek.html',
 'Sosyal/kendinionunyerinekoy.html',
 'Fen/kuvvetatolyesi.html',
 'Fen/miknatisatolyesi.html',
 'Fen/maddeatolyesi.html',
 'Sosyal/havagozlem.html',
 'Matematik/carpmaproblemleri.html',
 'Insanhaklari/birlikteyasam.html',
 'Trafik/gecisustunlugu.html',
 'Turkce/karsilastirmacumleleri.html',
 'Matematik/bolmeustalari.html',
 'Matematik/bolmeatolyesi.html',
 'Sosyal/yersekillerinufus.html',
 'Sosyal/afethazirlik.html',
 'Sosyal/yeryuzumaketi.html',
 'Trafik/trafikmeslekleri.html',
 'Insanhaklari/farkliliklarasaygi.html',
 'Turkce/benzetmeorneklendirme.html',
 'Sosyal/millikultur.html',
 'Sosyal/millimucadele.html',
 'Insanhaklari/hakozgurluksorumluluk.html',
 'Trafik/temelkavramlar.html',
 'Matematik/zihindenbolmetahmin.html',
 'Fen/maddeozellikleri.html',
 'Matematik/bolme-pastanesi.html',
 'Matematik/esitlik.html',
 'Fen/kutlehacim.html',
 'Fen/miknatiskullanim.html',
 'Fen/gecegunduz3d.html',
 'Matematik/bolmeproblemleri.html',
 'Insanhaklari/adaletesitlik.html',
 'Trafik/toplutasima.html',
 'Sosyal/teknolojikurunler.html',
 'Turkce/siiranaduygu.html',
 'Turkce/besnbirk.html',
 'Sosyal/cografyaatlasi.html',
 'Sosyal/depremokulu.html',
 'Turkce/baglaclar.html',
 'Turkce/olaysirasi.html',
 'Matematik/kesirleritani.html',
 'Fen/maddeninhalleri.html',
 'Sosyal/teknolojidunbugun.html',
 'Turkce/turemissozcukler.html',
 'Matematik/kesirkarsilastirma.html',
 'Fen/isiyladegisim.html',
 'Sosyal/teknolojiguvenlik.html',
 'Turkce/formdoldurma.html',
 'Matematik/bolumbasamaksayisi.html',
 'Kitaplar/cool-olma-kendin-ol.html',
 'Kitaplar/cumhuriyetin-ilk-sabahi.html',
 'Kitaplar/hani-derler-ya.html',
 'Kitaplar/masal-masal-icinde.html',
 'Kitaplar/siz-var-ne-demek.html',
 'Kitaplar/sizin-orada-ne-diyorlar.html',
 'Fen/maddeozellikleri3d.html',
 'Fen/maddehalleri3d.html',
 'Fen/karisimayirma3d.html'
]);
/* KATALOG BITIR: secili-etkinlikler */
const ETKINLIK_BEYAN_SAYFASI_='ETKINLIK_TAMAMLAMA';
function seciliEtkinlikMi_(id) {
 return typeof id==='string' && SECILI_ETKINLIKLER_.indexOf(id)!==-1;
}
function etkinlikBeyanSayfasi_() {
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 let sheet=ss.getSheetByName(ETKINLIK_BEYAN_SAYFASI_);
 if(!sheet){
  sheet=ss.insertSheet(ETKINLIK_BEYAN_SAYFASI_);
  sheet.appendRow(['OgrenciNo','EtkinlikKimligi','TamamlamaZamani','KayitTuru']);
 }
 return sheet;
}
function seciliEtkinlikTamamla(token,id) {
 if(!oturumTokenGecerliBicimdeMi_(token)||!seciliEtkinlikMi_(id))return {basarili:false};
 const lock=LockService.getScriptLock();
 if(!lock.tryLock(10000))return {basarili:false};
 try {
  const record=oturumKaydi_(token);
  if(!record)return {basarili:false};
  const pupil=kayitNoIle_(record.no);
  if(!pupil)return {basarili:false};
  const sheet=etkinlikBeyanSayfasi_();
  const rows=sheet.getLastRow()>1?sheet.getRange(2,1,sheet.getLastRow()-1,2).getDisplayValues():[];
  if(rows.some(r=>String(r[0])===String(pupil.no)&&r[1]===id))return {basarili:true,tekrar:true};
  sheet.appendRow([String(pupil.no),id,new Date(),'OGRENCI_BEYANI']);
  return {basarili:true,tekrar:false};
 }catch(e){return {basarili:false}}finally{lock.releaseLock()}
}
function seciliEtkinlikDurumum(token) {
 if(!oturumTokenGecerliBicimdeMi_(token))return {basarili:false};
 const record=oturumKaydi_(token);
 if(!record)return {basarili:false};
 const pupil=kayitNoIle_(record.no);
 if(!pupil)return {basarili:false};
 const sheet=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ETKINLIK_BEYAN_SAYFASI_);
 const done=[];
 if(sheet&&sheet.getLastRow()>1){
  sheet.getRange(2,1,sheet.getLastRow()-1,2).getDisplayValues().forEach(r=>{
   if(String(r[0])===String(pupil.no)&&seciliEtkinlikMi_(r[1]))done.push(r[1]);
  });
 }
 return {basarili:true,tamamlananlar:[...new Set(done)]};
}
