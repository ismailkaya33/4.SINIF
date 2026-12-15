// İşlenen konular: öğretmen işaretler, öğrenci okur. Sahte veri.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sheets={};
const makeSheet=rows=>({rows,getLastRow:()=>rows.length,appendRow:r=>rows.push(r.slice()),deleteRow:n=>rows.splice(n-1,1),
 getRange:(r,c,nr=1,nc=1)=>({getDisplayValues:()=>rows.slice(r-1,r-1+nr).map(x=>x.slice(c-1,c-1+nc).map(String)),
  setValues:v=>v.forEach((row,i)=>row.forEach((h,j)=>{rows[r-1+i][c-1+j]=h}))})});
const ss={getSheetByName:n=>sheets[n]||null,insertSheet:n=>(sheets[n]=makeSheet([]))};
let kilit=0;
const ctx=vm.createContext({SpreadsheetApp:{getActiveSpreadsheet:()=>ss,openById:()=>ss},
 LockService:{getScriptLock:()=>({waitLock:()=>{kilit++},releaseLock:()=>{kilit--}})},
 PropertiesService:{getScriptProperties:()=>({getProperty:()=>'sahte'})},
 oturumKaydi_:t=>t==='tok'?{no:'101'}:null,kayitNoIle_:no=>no==='101'?{no}:null});
for(const f of ['portal/appsscript/IslenisDurumu.gs','portal/ogretmen-rapor/OgretmenIslenis.gs'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const J=x=>JSON.parse(JSON.stringify(x)),oku=()=>J(ctx.islenisDurumu('tok')).durumlar;
assert.deepEqual(J(ctx.islenisDurumu('tok')),{basarili:true,durumlar:{}},'sayfa yokken boş');
assert.deepEqual(J(ctx.ogretmenIslenisListesi()).durumlar,{});
assert.equal(ctx.islenisDurumu('yanlis').basarili,false,'oturumsuz okunmaz');
ctx.ogretmenIslenisKaydet('Matematik/mat-bolme-1.jpg','ISLENIYOR');
ctx.ogretmenIslenisKaydet('Turkce/sozavcıları.html','ISLENMEDI');
assert.deepEqual(oku(),{'Matematik/mat-bolme-1.jpg':'ISLENIYOR','Turkce/sozavcıları.html':'ISLENMEDI'});
ctx.ogretmenIslenisKaydet('Matematik/mat-bolme-1.jpg','ISLENDI');
assert.equal(sheets.ISLENIS_DURUMU.rows.length,3,'aynı içerik tek satır');
assert.equal(oku()['Matematik/mat-bolme-1.jpg'],'ISLENDI');
ctx.ogretmenIslenisKaydet('Turkce/sozavcıları.html','');
assert.deepEqual(oku(),{'Matematik/mat-bolme-1.jpg':'ISLENDI'},'işaret kaldırılır');
for(const [y,d] of [['Oyunlar/x.html','ISLENDI'],['=A1','ISLENDI'],['Fen/../x.html','ISLENDI'],['Fen/x.html','BELKI'],['','ISLENDI']])
 assert.throws(()=>ctx.ogretmenIslenisKaydet(y,d),/geçersiz/,y);
sheets.ISLENIS_DURUMU.rows.push(['Fen/x.html','elle yazılmış','']);
assert.equal(oku()['Fen/x.html'],undefined,'tanınmayan durum yok sayılır');
assert.equal(kilit,0);
const esle=fs.readFileSync('.github/scripts/prepare-appsscript-sync.mjs','utf8');
assert.ok(esle.includes("'portal/appsscript/IslenisDurumu.gs'")&&esle.includes("'portal/ogretmen-rapor/OgretmenIslenis.gs'"),'yayın listesinde');
console.log('islenis: tamam');
