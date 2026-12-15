// Duyuru: tek adımda yayımlama, bitiş günü, süresi dolanı yeniden yayımlama. Sahte tablo.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const rows=[['Kimlik','Baslik','Metin','Durum','BitisTarihi']];
const sh={getLastRow:()=>rows.length,appendRow:r=>rows.push(r),getRange:(r,c,n=1,m=1)=>({getValue:()=>rows[r-1][c-1],setValue:v=>{rows[r-1][c-1]=v},getValues:()=>rows.slice(r-1,r-1+n).map(x=>x.slice(c-1,c-1+m)),getDisplayValues:()=>rows.slice(r-1,r-1+n).map(x=>x.slice(c-1,c-1+m).map(String))})};
const ss={getSheetByName:()=>sh};
const ctx={Date,PropertiesService:{getScriptProperties:()=>({getProperty:()=>'A'.repeat(30)})},SpreadsheetApp:{openById:()=>ss,getActiveSpreadsheet:()=>ss},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},oturumKaydi_:()=>({no:'1'}),kayitNoIle_:()=>true};
vm.createContext(ctx);for(const f of ['ogretmen-rapor/OgretmenDuyuruTaslak.gs','appsscript/OgrenciDuyurulari.gs'])vm.runInContext(fs.readFileSync(__dirname+'/../portal/'+f,'utf8'),ctx);
const gorunen=()=>Array.from(ctx.ogrenciDuyurulari('t').duyurular,x=>x.baslik).join();
const tr=n=>new Date(Date.now()+3*36e5+n*864e5).toISOString().slice(0,10);   // Türkiye günü
assert.equal(ctx.duyuruEkleOgretmen('Taslak','m','').durum,'TASLAK');assert.equal(ctx.duyuruEkleOgretmen('Eski çağrı','m','','evet').durum,'TASLAK','yalnız true yayımlar');assert.equal(gorunen(),'');
assert.equal(ctx.duyuruEkleOgretmen('Bugünlük','m',tr(0),true).durum,'YAYINDA');assert.equal(gorunen(),'Bugünlük');
assert.equal(rows[3][4].toISOString(),tr(0)+'T20:59:59.000Z');
assert.throws(()=>ctx.duyuruEkleOgretmen('x','m',tr(-1),true),/geçmişte/);assert.throws(()=>ctx.duyuruEkleOgretmen('x','m','2027-02-30',true),/geçersiz/);assert.equal(rows.length,4);
rows[3][4]=new Date(Date.now()-1000);assert.equal(gorunen(),'');assert.equal(ctx.ogretmenDuyuruListesi()[0].suresiDoldu,true);
const r=ctx.ogretmenDuyuruDurumDegistir(String(rows[3][0]),'YAYINDA');assert.equal(r.bitisKalkti,true);assert.equal(gorunen(),'Bugünlük');
const ileri=new Date(Date.now()+864e5);rows[3][4]=ileri;assert.equal(ctx.ogretmenDuyuruDurumDegistir(String(rows[3][0]),'YAYINDA').bitisKalkti,false);assert.equal(rows[3][4],ileri);
console.log('PASS: duyuru — tek adım yayımlama, bitiş günü, süresi dolanı yeniden yayımlama.');
