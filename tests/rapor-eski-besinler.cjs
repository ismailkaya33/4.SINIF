// Eski Besinler soru kayıtları (ETKINLIK_SORU_SONUCLARI): bitiş sonucu olmayan öğrenci panelde "Yarım" görünür. Sahte veri.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const F=path.join(__dirname,'..','portal','ogretmen-rapor','OgretmenRapor.gs');
const B='fen-besinlerdegerlendirme',s=(no,at,q,ch,t)=>['',no,B,at,q,JSON.stringify(ch),new Date(t)];
const vals={Sayfa1:[['No','Ad','x','Tur'],['1','Öğrenci A','',''],['2','Öğrenci B','',''],['3','Öğrenci C','',''],['40','TEST','','TEST']],
 ETKINLIK_SONUCLARI:[['h'],['2:'+B+':x','2',B,'k',100,36,136,5,90,30,new Date(50)]],
 ETKINLIK_CEVAPLARI:[['h']],
 ETKINLIK_TAMAMLAMA:[['h'],['3','Sosyal/eski-etkinlik.html','','OGRENCI_BEYANI'],['3','Turkce/ikilemeler.html','','OGRENCI_BEYANI'],['3','Turkce/ikilemeler.html','','OGRENCI_BEYANI']],
 DEFTER_TAMAMLAMA:[['h'],['3','Turkce/ikilemeler.jpeg']],
 ETKINLIK_SORU_SONUCLARI:[['h'],
  // A: iki deneme; kısa olan (2 soru) ve uzun olan (3 cevaplı + 1 cevapsız) → uzun sayılır; ilk cevap kesin
  s('1','denemeKISA000001',1,['correct'],1),s('1','denemeKISA000001',2,['correct'],2),
  s('1','denemeUZUN000001',1,['wrong','correct'],3),s('1','denemeUZUN000001',2,['correct'],4),s('1','denemeUZUN000001',3,['unanswered','correct'],5),s('1','denemeUZUN000001',4,['unanswered'],6),
  // B: gerçek bitiş sonucu var → eski kayıt sayılmaz
  s('2','denemeBBBB000001',1,['wrong'],7),
  // TEST hiç görünmez
  s('40','denemeTEST000001',1,['correct'],8)]};
function sh(n){const v=vals[n];if(!v)return null;return{getLastRow:()=>v.length,getRange:(r,c,nr,nc)=>({getDisplayValues:()=>v.slice(r-1,r-1+nr).map(x=>x.slice(c-1,c-1+nc).map(y=>y instanceof Date?'d':String(y))),getValues:()=>v.slice(r-1,r-1+nr).map(x=>x.slice(c-1,c-1+nc))})}}
const ctx={PropertiesService:{getScriptProperties:()=>({getProperty:()=>'A'.repeat(30)})},SpreadsheetApp:{openById:()=>({getSheetByName:sh})},HtmlService:{},Number,Object,String,Array,JSON,Date,Math,Set};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(F,'utf8')+';this.R=ogretmenRaporVerisi();',ctx);
const R=ctx.R,act=R.activities.find(a=>a.id===B),st=no=>act.students.find(x=>x.no===no),ogr=no=>R.students.find(x=>x.no===no);
const a=st('1');
assert.deepStrictEqual([a.correct,a.wrong,a.blank,a.total],[2,1,133,136],'A: uzun deneme, ilk cevap kesin, boş=136-3 '+JSON.stringify(a));
assert(/^Yarım \(3\/136/.test(a.status),a.status);
assert.equal(ogr('1').activityCount,1,'A öğrenciler tablosunda artık kayıtlı');
assert.deepStrictEqual([st('2').correct,st('2').total],[100,136],'B: gerçek sonuç korunur');
assert.equal(st('3').status,'Henüz sonuç yok');assert.equal(ogr('3').activityCount,0);
assert.deepStrictEqual([ogr('3').bildirimCount,ogr('3').defterCount],[2,1],'C: eski etkinlik dahil her bildirim (tekrarsız) ve defter notu sayılır');
assert.deepStrictEqual([ogr('1').bildirimCount,ogr('1').defterCount],[0,0]);
assert(!act.students.some(x=>x.no==='40'),'TEST görünmez');
assert.equal(R.questionResults.length,7,'soru soru ayrıntı bölümü aynen sürer');
console.log('Eski Besinler kayıtları testi geçti:',a.status);
