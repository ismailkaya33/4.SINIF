// Portal "Deneme Sonucum": öğrenci yalnız kendi sonucunu, sınav bitince görür. Sahte veri.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sayfa=rows=>({getLastRow:()=>rows.length,getRange:(r,c,nr,nc)=>({getDisplayValues:()=>rows.slice(r-1,r-1+nr).map(x=>Array.from({length:nc},(_,j)=>String(x[c-1+j]??'')))})});
const kayit=[['no','ad','kod','tur'],['1','AYŞE NUR DEMİR'],['2','ALİ KAYIN'],['3','ALİ CAN KAYIN'],['4','EFE ÖZ'],['5','EFE CAN ÖZ'],['6','EFE NUR ÖZ'],['9','MİSAFİR','','TEST']];
const oz=(d,y)=>JSON.stringify({turkce:{d,y,b:20-d-y},fen:{d:0,y:0,b:20}});
const satir=(ad,sinif,d,y,kod='KODSUZ')=>['z',ad,sinif,kod,'','','','','','',oz(d,y),'1:A'];
const bir=[['b'],satir('ayşe demir','4/D',10,3),satir('AYŞE NUR DEMİR','4/D',15,3),satir('AYŞE NUR DEMİR','4/A',20,0),
 satir('Ali Kayın','4/D',7,0),satir('EFE','4/D',9,0),satir('ÖZ EFE','4/D',8,0),satir('AYŞE NUR DEMİR','4/D',19,0,'TEST40')];
const sheets={DENEME_DENEME_1:sayfa(bir),DENEME_DENEME_2:sayfa([['b'],satir('ALİ KAYIN','4/D',18,0)])};
let simdi=new Date('2026-12-20T20:00:00+03:00').getTime();
class Tarih extends Date{constructor(...a){super(...(a.length?a:[simdi]))}static now(){return simdi}}
const ctx=vm.createContext({Date:Tarih,SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>sheets[n]||null})},
 kayitSayfasi_:()=>sayfa(kayit),oturumKaydi_:t=>t?{no:t}:null,kayitNoIle_:no=>{const r=kayit.find(x=>x[0]===no);return r?{no,ad:r[1],misafir:r[3]==='TEST'}:null}});
vm.runInContext(['VeliRaporu.gs','DenemeSinavi.gs'].map(p=>fs.readFileSync('portal/appsscript/'+p,'utf8')).join('\n'),ctx);
const al=t=>JSON.parse(JSON.stringify(ctx.ogrenciDenemeSonuclari(t)));
assert.deepEqual(al(''),{basarili:false,sonuclar:[]},'oturumsuz sonuç yok');
const a=al('1');
assert.equal(a.sonuclar.length,1);assert.equal(a.sonuclar[0].dersler[0].d,15,'iki kayıttan en çok işaretlenen; başka sınıf ve TEST40 karışmaz');
assert.deepEqual(Object.keys(a.sonuclar[0]).sort(),['baslik','cevaplar','dersler','id'],'ad, sıralama gönderilmez');
assert.equal(a.sonuclar[0].id,'deneme-1');assert.equal(a.sonuclar[0].cevaplar,'A','öğrencinin kendi işaretleri');
assert.equal(ctx.dnmCevapDizisi_('1:A, 2:-, 3:D'),'A-D');
for(const bozuk of ['','1:A, 3:B','1:Z','=1+1',null])assert.equal(ctx.dnmCevapDizisi_(bozuk),'','bozuk kayıt: '+bozuk);
assert.equal(al('2').sonuclar.length,1,'süren sınav (deneme-2) gizli');assert.equal(al('2').sonuclar[0].dersler[0].d,7);
assert.equal(al('3').sonuclar.length,0,'ALİ KAYIN kaydı ALİ CAN KAYIN öğrencisine gösterilmez');
assert.equal(al('4').sonuclar[0]?.dersler[0].d,undefined,'farklı sıralı ve birden çok kişiye uyan ad kimseye gösterilmez');
assert.equal(al('5').sonuclar.length,0);
assert.equal(al('9').sonuclar[0].dersler[0].d,19,'misafir yalnız TEST40 kaydını görür');
simdi=new Date('2026-12-20T21:00:01+03:00').getTime();
assert.deepEqual(al('2').sonuclar.map(s=>s.baslik),['Deneme Sınavı 2','Deneme Sınavı 1'],'sınav bitince görünür, yeni önce');
sheets.DENEME_DENEME_4=sayfa([['b'],satir('ALİ KAYIN','4/D',12,1)]);
simdi=new Date('2027-01-03T20:59:59+03:00').getTime();
assert(!al('2').sonuclar.some(s=>s.id==='deneme-4'),'deneme-4 sınav sürerken gizli');
simdi=new Date('2027-01-03T21:00:00+03:00').getTime();
assert.equal(al('2').sonuclar[0].id,'deneme-4','deneme-4 bitince en üstte');
assert.equal(al('2').sonuclar[0].dersler[0].d,12);
console.log('deneme-ogrenci-sonucu: tüm kontroller geçti');
