// Düzeltme brifindeki anlam, seçenek dengesi ve bitiş bildirimi için regresyon.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const game=p=>JSON.parse(read(p).match(/const OYUN = ([\s\S]*?);\s*const HAVA/)[1]);
const s=game('Sosyal/havagozlem.html'),m=game('Matematik/carpmaproblemleri.html'),h=game('Insanhaklari/birlikteyasam.html'),t=game('Trafik/gecisustunlugu.html');
assert.deepEqual([s,m,h,t].map(o=>o.soruSayisi),[18,18,12,14]);
assert.match(s.maddeler.find(q=>q.id==='toplam-kayit').soru,/gözlem simgesi/);
for(const q of s.maddeler.filter(q=>q.unit===1&&/^\d+$/.test(q.dogru))){
 const row=Array.isArray(q.hesap.param)?q.hesap.param[0]:q.hesap.param??0;
 const n=q.yanlislar.find(x=>x[1]==='komsu-satir');assert(n,q.id);
 assert([q.counts[(row+1)%5],q.counts[(row+4)%5]].includes(Number(n[0])),q.id);
}
assert.match(m.maddeler.find(q=>q.id==='uc-islem').why,/1 250 × 8 − 1 680 \+ 430 = 8 750/);
assert.equal(Number(m.maddeler.find(q=>q.id==='ters-kutu').dogru),1368-132*9);
let rights=0;
for(const q of h.maddeler){
 const options=[q.dogru,...q.yanlislar.map(x=>x[0])],lengths=options.map(x=>x.length);
 console.log(q.id,lengths.join('/'));
 assert(Math.max(...lengths)-Math.min(...lengths)<=8,'seçenek uzunlukları: '+q.id);
 assert(!options.some(x=>x.includes(';')),q.id);
 assert(!/kapsayıcı|ölçüt|yönerge|ayrıcalık|azınlık|gönüllü iş birliği/.test(JSON.stringify(q)),q.id);
 if(/(?:ifade|eğitim|oy|katılım|eşitlik) hakkı/.test(q.soru.toLocaleLowerCase('tr')))rights++;
}
assert(rights>=5);
for(const id of ['hata-yaya','kavsak-ic'])assert.equal(t.maddeler.find(q=>q.id===id).kavsak,false);
(async()=>{
 const {default:konu}=await import('./etkinlik-sayfasi/sos-hava-gozlem.mjs');
 const {sifreKur}=await import('./gorsel-sorular.mjs');
 const b=konu.sayfalar[0].find(b=>b.tur==='sifre'),built=sifreKur(b);
 assert.equal(built.sorular.map(q=>q.sec.find(s=>s.dogru).harf).join(''),'KAR');
 assert.equal(konu.kimliksiz,undefined);
 let pw;try{pw=require('playwright')}catch{pw=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')}
 const browser=await pw.chromium.launch({channel:'msedge',headless:true,args:['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--in-process-gpu']});
 try{
  const p=await browser.newPage();
  await p.route('https://review.test/activity',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:read('Insanhaklari/birlikteyasam.html')}));
  await p.route('https://review.test/',r=>r.fulfill({contentType:'text/html',body:`<script>addEventListener('message',e=>{if(e.data.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:e.data.activityId,answers:[]},'*')})</script><iframe src="https://review.test/activity"></iframe>`}));
  await p.goto('https://review.test/');const f=p.frames().find(f=>f.url().endsWith('/activity'));
  await f.locator('#basla').click();await f.locator('#bitir').click();
  assert(await f.getByText('Sonucun öğretmenine gönderildi.',{exact:true}).isVisible());
  assert.equal(await f.locator('textarea').count(),4);
  await f.locator('#incele').click();await f.locator('#backResult').click();
  assert(await f.getByText('Sonucun öğretmenine gönderildi.',{exact:true}).isVisible());
  console.log(`✓ ${rights} açık hak adı; KAR eşleşmesi; 62 soru; komşu satır seçenekleri; yansıtma sonrası görünür sonuç bildirimi.`);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
