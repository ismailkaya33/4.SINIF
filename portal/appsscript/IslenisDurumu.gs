/** 4/D öğrenci projesi: öğretmenin "İşlenen konular" işaretlerini yalnız OKUR (kişisel veri içermez).
 * Yazan taraf: öğretmen projesi, OgretmenIslenis.gs. */
function islenisDurumu(token){
  const oturum=oturumKaydi_(token);
  if(!oturum || !kayitNoIle_(oturum.no)) return {basarili:false,durumlar:{}};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('ISLENIS_DURUMU'),durumlar={};
  const n=sh?sh.getLastRow()-1:0;
  if(n>0)sh.getRange(2,1,n,2).getDisplayValues().forEach(function(r){
    const yol=String(r[0]).trim(),durum=String(r[1]).trim();
    if(yol&&['ISLENMEDI','ISLENIYOR','ISLENDI'].indexOf(durum)!==-1)durumlar[yol]=durum;
  });
  return {basarili:true,durumlar:durumlar};
}
