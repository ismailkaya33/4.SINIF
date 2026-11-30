// Toplu cevap kaydı (etkinlikCevaplariniKaydet, 2026-11-30): tek kayıtla aynı kurallar, tek seferde.
const fs=require('fs'),vm=require('vm'),assert=require('assert');const K=process.argv[2]||require('path').join(__dirname,'..','portal','appsscript');
function sheet(){const rows=[];return {rows,appendRow:r=>rows.push(r.map(String)),getLastRow:()=>rows.length,
 getRange(a,c,nr,nc){if(typeof a==='string')return{setNumberFormat(){}};const R=a;return{
  getDisplayValues:()=>rows.slice(R-1,R-1+nr).map(r=>r.slice(c-1,c-1+nc)),
  setValues(v){assert(R===rows.length+1&&v.length===nr,'satır sonuna yazılmalı');v.forEach(r=>rows.push(r.map(String)))},
  createTextFinder(t){return{matchCase(){return this},findAll:()=>rows.map((r,i)=>[r,i]).slice(R-1,R-1+nr).filter(([r])=>r[0].includes(t)).map(([r,i])=>({getRow:()=>i+1,getValue:()=>r[0]}))}}}}}}
const sheets={};let kilitVar=true;const ctx={SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>sheets[n]||null,insertSheet:n=>(sheets[n]=sheet())})},
 LockService:{getScriptLock:()=>({tryLock:()=>kilitVar,releaseLock(){}})},Number,Object,String,Array,JSON,Date,
 oturumKaydi_:t=>t==='T'.repeat(73)?{no:'7'}:t==='U'.repeat(73)?{no:'17'}:null,kayitNoIle_:no=>({no})};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(K+'/EtkinlikKayitDefteri.gs','utf8')+fs.readFileSync(K+'/EtkinlikSonuclari.gs','utf8'),ctx);
const T='T'.repeat(73),U='U'.repeat(73),A='sos-gecmistebiz-sinav';
const c=(q,ok,ans)=>({activityId:A,questionId:q,correct:ok,firstTry:ok,answer:ans});
// Eski yoldan 1 kayıt; toplu pakette aynısı kilitli dönmeli
assert(ctx.etkinlikCevabiKaydet(T,c('s1',true,'o0')).basarili);
let r=ctx.etkinlikCevaplariniKaydet(T,[c('s1',false,'o2'),c('s2',true,'o1'),c('s3',false,'o3'),c('s 4',true),c('s2',false,'o0')]);
assert(r.basarili&&r.sonuclar.length===5,JSON.stringify(r));
assert(r.sonuclar[0].kilitli&&r.sonuclar[0].kayit.correct===true&&r.sonuclar[0].kayit.answer==='o0','önceki kayıt kilitli döner');
assert(r.sonuclar[1].basarili&&!r.sonuclar[1].kilitli,'yeni kayıt');
assert(r.sonuclar[2].basarili&&r.sonuclar[2].kayit.answer==='o3');
assert(!r.sonuclar[3].basarili,'geçersiz kimlik reddedilir, diğerleri etkilenmez');
assert(r.sonuclar[4].kilitli&&r.sonuclar[4].kayit.correct===true,'aynı pakette ikinci kez gelen soru ilkine kilitlenir');
assert.strictEqual(sheets.ETKINLIK_CEVAPLARI.rows.length-1,3,'3 satır');
// Başka öğrenci (17 ⊃ 7 öneki) ayrı sayılır
r=ctx.etkinlikCevaplariniKaydet(U,[c('s1',false,'o1')]);assert(r.sonuclar[0].basarili&&!r.sonuclar[0].kilitli,'başka öğrenci');
// Soru sayısı sınırı (16): 3 kayıtlı + 13 = 16; 17. reddedilir
const p=[];for(let i=4;i<=17;i++)p.push(c('s'+i,true,'o0'));
r=ctx.etkinlikCevaplariniKaydet(T,p);assert(r.sonuclar.slice(0,13).every(s=>s.basarili)&&!r.sonuclar[13].basarili,'sınır 16');
const m=ctx.etkinlikCevaplarim(T,A);assert(m.basarili&&m.cevaplar.length===16,JSON.stringify(m.cevaplar.length));
assert(ctx.etkinlikCevaplarim(U,A).cevaplar.length===1,'yalnız kendi cevapları');
// Kilit alınamazsa hiçbir şey yazılmaz, "meşgul" döner (portal yeniden dener)
kilitVar=false;const once=sheets.ETKINLIK_CEVAPLARI.rows.length;
r=ctx.etkinlikCevaplariniKaydet(T,[c('s1',true)]);assert(!r.basarili&&r.mesaj==='Sistem meşgul.'&&sheets.ETKINLIK_CEVAPLARI.rows.length===once);
kilitVar=true;
assert(!ctx.etkinlikCevaplariniKaydet('x',[c('s1',true)]).basarili,'token');
assert(!ctx.etkinlikCevaplariniKaydet(T,[]).basarili,'boş paket');
assert(!ctx.etkinlikCevaplariniKaydet(T,new Array(201).fill(c('s1',true))).basarili,'çok büyük paket');
console.log('Toplu cevap kaydı testleri geçti:',sheets.ETKINLIK_CEVAPLARI.rows.length-1,'satır');
