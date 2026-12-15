/** 4/D AYRI öğretmen raporu projesi: hangi not/etkinlik işlendi, işleniyor, işlenmedi.
 * Öğrenci projesine EKLENMEZ. Kayıt: özel tablodaki ISLENIS_DURUMU sayfası (Yol, Durum, Guncelleme). */
function ogretmenIslenisTablosu_(){
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  return SpreadsheetApp.openById(id);
}
function ogretmenIslenisListesi(){
  const sh=ogretmenIslenisTablosu_().getSheetByName('ISLENIS_DURUMU'),durumlar={};
  const n=sh?sh.getLastRow()-1:0;
  if(n>0)sh.getRange(2,1,n,2).getDisplayValues().forEach(function(r){
    const yol=String(r[0]).trim(),durum=String(r[1]).trim();
    if(yol&&['ISLENMEDI','ISLENIYOR','ISLENDI'].indexOf(durum)!==-1)durumlar[yol]=durum;
  });
  return {basarili:true,durumlar:durumlar};
}
/** durum boşsa işaret kaldırılır. */
function ogretmenIslenisKaydet(yol,durum){
  const hedef=String(yol||''),yeni=String(durum||'');
  if(!/^(Turkce|Matematik|Fen|Sosyal|Insanhaklari|Trafik)\/[\p{L}0-9_.-]+\.(html|png|jpe?g)$/iu.test(hedef)||
     ['','ISLENMEDI','ISLENIYOR','ISLENDI'].indexOf(yeni)===-1)throw Error('İçerik veya durum geçersiz.');
  const ss=ogretmenIslenisTablosu_(),lock=LockService.getScriptLock();lock.waitLock(10000);
  try{
    let sh=ss.getSheetByName('ISLENIS_DURUMU');
    if(!sh){sh=ss.insertSheet('ISLENIS_DURUMU');sh.appendRow(['Yol','Durum','Guncelleme']);}
    const n=sh.getLastRow()-1;
    const i=n>0?sh.getRange(2,1,n,1).getDisplayValues().findIndex(function(r){return String(r[0]).trim()===hedef}):-1;
    if(!yeni){if(i>=0)sh.deleteRow(i+2);}
    else if(i>=0)sh.getRange(i+2,2,1,2).setValues([[yeni,new Date()]]);
    else sh.appendRow([hedef,yeni,new Date()]);
    return {basarili:true,yol:hedef,durum:yeni};
  }finally{lock.releaseLock();}
}
