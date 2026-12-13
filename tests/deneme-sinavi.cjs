// Online deneme sınavı kaydı (DenemeSinavi.gs): sonuç, ara verme/devam, bitiren tekrar giremez, okuma kodu. Sahte veri.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function makeSheet(rows){
 return {rows,getLastRow:()=>rows.length,setFrozenRows:()=>{},
  getRange:(r,c,nr=1,nc=1)=>({
   getDisplayValues:()=>rows.slice(r-1,r-1+nr).map(x=>Array.from({length:nc},(_,j)=>x[c-1+j]instanceof Date?'01.01.2026':String(x[c-1+j]??''))),
   getValues:()=>rows.slice(r-1,r-1+nr).map(x=>Array.from({length:nc},(_,j)=>x[c-1+j])),
   setValue:v=>{rows[r-1][c-1]=v},
   setValues:vs=>vs.forEach((row,i)=>row.forEach((v,j)=>{rows[r-1+i][c-1+j]=v}))}),
  appendRow:r=>rows.push(r.slice())};
}
const sheets={};
const ss={getSheetByName:n=>sheets[n]||null,insertSheet:n=>(sheets[n]=makeSheet([]))};
let okumaKodu='';
const ctx=vm.createContext({
 SpreadsheetApp:{getActiveSpreadsheet:()=>ss},
 LockService:{getScriptLock:()=>({waitLock:()=>{},releaseLock:()=>{}})},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>k==='DENEME_OKUMA_KODU'?okumaKodu:null})},
 ContentService:{MimeType:{JSON:'json'},createTextOutput:t=>({t,setMimeType(){return this}})},
 HtmlService:{createHtmlOutputFromFile:f=>({sayfa:f,setTitle(){return this},addMetaTag(){return this}})}
});
vm.runInContext(['Kod.gs','DenemeSinavi.gs'].map(p=>fs.readFileSync('portal/appsscript/'+p,'utf8')).join('\n'),ctx);
const post=b=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(b)}}).t);
const get=p=>{const o=ctx.doGet({parameter:p});return o.t?JSON.parse(o.t):o;};

// doGet: portal sayfası bozulmamalı
assert.equal(get({}).sayfa,'OgrenciGiris','portal sayfası açılır');
assert.equal(ctx.doGet().sayfa,'OgrenciGiris','parametresiz doGet çalışır');

// Bilinmeyen / bozuk istek tabloya yazmaz
assert.equal(post({sinavId:'deneme-1'}).ok,false,'tur yoksa reddedilir');
assert.equal(post({tur:'deneme_sonuc',sinavId:'../x',adSoyad:'A B',sinif:'4/D'}).ok,false,'bozuk sinavId reddedilir');
assert.equal(Object.keys(sheets).length,0,'reddedilen istek sayfa açmaz');

const ogr={sinavId:'deneme-1',adSoyad:'ALİ VELİ',sinif:'4/D',girisKodu:'KODSUZ'};
// Başladı → ara verdi
assert.ok(post({...ogr,tur:'deneme_ara',durum:'BASLADI',oturum:1,kalanMs:7200000,cevaplar:'{}'}).ok);
assert.ok(post({...ogr,tur:'deneme_ara',durum:'ARA',oturum:1,kalanMs:3000000,cevaplar:'{"1":"A","21":"C"}'}).ok);
const durum=sheets.DENEME_DENEME_1_DURUM.rows;
assert.equal(durum.length,2,'aynı öğrenci tek satır (güncellenir)');
assert.equal(durum[1][4],'ARA');assert.equal(durum[1][6],50,'kalan dakika');assert.equal(durum[1][7],2,'işaretli soru');

// Başka cihazdan giriş: devam bilgisi döner (küçük harf / farklı boşlukla da eşleşir)
let d=post({tur:'deneme_durum',sinavId:'deneme-1',adSoyad:'ali  veli',sinif:'4/d'});
assert.equal(d.bitti,false);assert.equal(d.devam.kalanMs,3000000);assert.equal(d.devam.cevaplar,'{"1":"A","21":"C"}');
assert.equal(post({tur:'deneme_durum',sinavId:'deneme-1',adSoyad:'AYŞE DEMİR',sinif:'4/A'}).devam,null,'yeni öğrenci için kayıt yok');

// Sonuç: sonuç sayfasına yazılır, durum BITTI olur, tekrar giriş engellenir
assert.ok(post({...ogr,tur:'deneme_sonuc',sinavBaslik:'Deneme 1',toplamDogru:50,toplamYanlis:10,toplamBos:20,toplamNet:'46.67',sureDakika:95,dersOzet:{turkce:{d:15}},cevaplar:'1:A, 2:-'}).ok);
const sonuc=sheets.DENEME_DENEME_1.rows;
assert.equal(sonuc.length,2);assert.equal(sonuc[1][1],'ALİ VELİ');assert.equal(sonuc[1][4],50);assert.equal(sonuc[1][8],95);
assert.equal(durum[1][4],'BITTI','durum BITTI');
assert.equal(post({tur:'deneme_durum',sinavId:'deneme-1',adSoyad:'Ali Veli',sinif:'4/D'}).bitti,true,'bitiren tekrar giremez');

// Öğretmen okuma: kod ayarlı değilse kapalı, yanlışsa reddedilir, doğruysa sonuçlar gelir
assert.equal(get({tur:'deneme_sonuclari',sinavId:'deneme-1',kod:'X'}).ok,false,'okuma kodu yokken kapalı');
okumaKodu='gizli123';
assert.equal(get({tur:'deneme_sonuclari',sinavId:'deneme-1',kod:'YANLIS'}).ok,false,'yanlış kod');
const g=get({tur:'deneme_sonuclari',sinavId:'deneme-1',kod:'GIZLI123'});
assert.equal(g.ok,true);assert.equal(g.results.length,1);assert.equal(g.results[0].toplamDogru,50);assert.equal(g.results[0].dersOzet.turkce.d,15);
console.log('deneme-sinavi: tüm kontroller geçti');
