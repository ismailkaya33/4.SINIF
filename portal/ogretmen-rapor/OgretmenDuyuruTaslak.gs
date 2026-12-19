/** 4/D AYRI öğretmen raporu projesine eklenir. Öğrenci projesine EKLENMEZ. */
function duyuruTablosunuHazirla() {
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  const ss=SpreadsheetApp.openById(id);
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    let sh=ss.getSheetByName('DUYURULAR');
    if(!sh)sh=ss.insertSheet('DUYURULAR');
    if(sh.getLastRow()===0)sh.appendRow(['Kimlik','Baslik','Metin','Durum','BitisTarihi']);
    return {basarili:true,sayfa:'DUYURULAR'};
  } finally {lock.releaseLock();}
}
/** yayimla===true ise doğrudan YAYINDA, değilse TASLAK kaydeder. Bitiş günü (Türkiye saatiyle) gün sonuna kadar görünür. */
function duyuruEkleOgretmen(baslik,metin,bitisTarihi,yayimla) {
  const title=String(baslik||'').trim(),body=String(metin||'').trim();
  if(!title||title.length>120||!body||body.length>1500)throw Error('Başlık veya metin geçersiz.');
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  const sh=SpreadsheetApp.openById(id).getSheetByName('DUYURULAR');
  if(!sh)throw Error('DUYURULAR sayfası yok. Önce öğretmen tarafından oluşturulmalı.');
  let expiry='';
  if(bitisTarihi){
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(bitisTarihi));
    if(!match)throw Error('Tarih geçersiz.');
    const y=Number(match[1]),m=Number(match[2]),day=Number(match[3]);
    const d=new Date(Date.UTC(y,m-1,day,20,59,59));   // 23:59:59 Türkiye (UTC+3)
    if(d.getUTCFullYear()!==y||d.getUTCMonth()!==m-1||d.getUTCDate()!==day)throw Error('Tarih geçersiz.');
    if(d.getTime()<Date.now())throw Error('Bitiş tarihi geçmişte kalmış.');
    expiry=d;
  }
  const durum=yayimla===true?'YAYINDA':'TASLAK';
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const last=sh.getLastRow(),previous=last>1?Number(sh.getRange(last,1).getValue()):0;
    const next=Math.max(Date.now(),Number.isSafeInteger(previous)?previous+1:0);
    const safeText=v=>/^[=+@\-\t\r]/.test(v)?"'"+v:v;
    sh.appendRow([next,safeText(title),safeText(body),durum,expiry]);
    return {basarili:true,durum:durum};
  }
  finally{lock.releaseLock();}
}
/** Yayımlanmış ya da taslak duyurunun başlığını, metnini ve bitiş gününü yerinde düzeltir.
 *  Kimlik (eklenme anı) ve durum değişmez; öğrenci portalı bir sonraki açılışta düzeltilmiş hâli görür. */
function ogretmenDuyuruDuzenle(kimlik,baslik,metin,bitisTarihi) {
  const hedef=String(kimlik||''),title=String(baslik||'').trim(),body=String(metin||'').trim();
  if(!/^[0-9]{13}$/.test(hedef))throw Error('Duyuru geçersiz.');
  if(!title||title.length>120||!body||body.length>1500)throw Error('Başlık veya metin geçersiz.');
  let expiry='';
  if(bitisTarihi){
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(bitisTarihi));
    if(!match)throw Error('Tarih geçersiz.');
    const y=Number(match[1]),m=Number(match[2]),day=Number(match[3]);
    const d=new Date(Date.UTC(y,m-1,day,20,59,59));   // 23:59:59 Türkiye (UTC+3)
    if(d.getUTCFullYear()!==y||d.getUTCMonth()!==m-1||d.getUTCDate()!==day)throw Error('Tarih geçersiz.');
    if(d.getTime()<Date.now())throw Error('Bitiş tarihi geçmişte kalmış.');
    expiry=d;
  }
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  const sh=SpreadsheetApp.openById(id).getSheetByName('DUYURULAR');
  if(!sh)throw Error('DUYURULAR sayfası bulunamadı.');
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const n=sh.getLastRow()-1;if(n<1)throw Error('Duyuru bulunamadı.');
    const keys=sh.getRange(2,1,n,1).getDisplayValues();
    const i=keys.findIndex(r=>String(r[0]).trim()===hedef);
    if(i<0)throw Error('Duyuru bulunamadı.');
    const safeText=v=>/^[=+@\-\t\r]/.test(v)?"'"+v:v;
    sh.getRange(i+2,2,1,2).setValues([[safeText(title),safeText(body)]]);
    sh.getRange(i+2,5).setValue(expiry);
    return {basarili:true};
  } finally {lock.releaseLock();}
}
// Güvenlik: yalnız YAYINDA olan ve bitiş günü geçmemiş duyuruyu öğrenciler okur.

/** "Arşiv", "ARŞİV", "Yayında " gibi elle yazılmış durumları tek biçime getirir. */
function ogretmenDuyuruDurumuNormal_(v){
  return String(v||'').trim().toUpperCase().replace(/̇/g,'')
    .replace(/Ş/g,'S').replace(/İ/g,'I').replace(/Ğ/g,'G').replace(/Ü/g,'U').replace(/Ö/g,'O').replace(/Ç/g,'C');
}
/** Özel öğretmen projesinde mevcut duyuruları listeler. */
function ogretmenDuyuruListesi() {
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  const sh=SpreadsheetApp.openById(id).getSheetByName('DUYURULAR');
  if(!sh)return [];
  const n=sh.getLastRow()-1;
  if(n<1)return [];
  // Arşivdekiler çoğalınca yayındaki/taslak duyurular listeden düşmesin:
  // arşiv dışı olanların hepsi, arşivden en yeni 30'u gönderilir.
  let arsivSayisi=0;
  return sh.getRange(2,1,n,5).getValues().reverse().filter(function(r){
    if(ogretmenDuyuruDurumuNormal_(r[3])!=='ARSIV')return true;
    return ++arsivSayisi<=30;
  }).map(function(r){
    return {kimlik:String(r[0]),baslik:String(r[1]),metin:String(r[2]),durum:ogretmenDuyuruDurumuNormal_(r[3]),
      bitis:r[4] instanceof Date&&Number.isFinite(r[4].getTime())?[r[4].getFullYear(),String(r[4].getMonth()+1).padStart(2,'0'),String(r[4].getDate()).padStart(2,'0')].join('-'):'',
      suresiDoldu:r[4] instanceof Date&&r[4].getTime()<Date.now()};
  });
}
/** Öğretmen yetkili ayrı projede durum değişimi; kayıt kimliğiyle tam eşleşme. */
function ogretmenDuyuruDurumDegistir(kimlik,durum) {
  const hedef=String(kimlik||''),yeni=String(durum||'').toUpperCase();
  if(!/^[0-9]{13}$/.test(hedef)||!['TASLAK','YAYINDA','ARSIV'].includes(yeni))
    throw Error('Duyuru veya durum geçersiz.');
  const id=PropertiesService.getScriptProperties().getProperty('OZEL_TABLO_ID');
  if(!id)throw Error('OZEL_TABLO_ID yok.');
  const sh=SpreadsheetApp.openById(id).getSheetByName('DUYURULAR');
  if(!sh)throw Error('DUYURULAR sayfası bulunamadı.');
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const n=sh.getLastRow()-1;if(n<1)throw Error('Duyuru bulunamadı.');
    const keys=sh.getRange(2,1,n,1).getDisplayValues();
    const i=keys.findIndex(r=>String(r[0]).trim()===hedef);
    if(i<0)throw Error('Duyuru bulunamadı.');
    // Süresi dolmuş duyuru yeniden yayımlanırsa eski bitiş günü kalkar; yoksa öğrenciler göremezdi.
    let bitisKalkti=false;
    if(yeni==='YAYINDA'){const c=sh.getRange(i+2,5),b=c.getValue();if(b instanceof Date&&b.getTime()<Date.now()){c.setValue('');bitisKalkti=true;}}
    sh.getRange(i+2,4).setValue(yeni);
    return {basarili:true,durum:yeni,bitisKalkti:bitisKalkti};
  } finally {lock.releaseLock();}
}
