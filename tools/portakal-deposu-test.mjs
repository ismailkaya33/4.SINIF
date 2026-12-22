import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
import oyun from './etkinlik/mat-zihinden-bolme-tahmin.mjs';import {doldur} from './portakal-cevap-tarifi.mjs';
const qs=oyun.bolumler.flatMap(b=>b.sorular),root=process.cwd(),out='.tmp/portakal';fs.mkdirSync(out,{recursive:true});
const byId=Object.fromEntries(qs.map(q=>[q.id,q]));
// Düzeltme brifinin on maddesi: önceki tamamlanmış işi geriye götürme.
assert.deepEqual(qs.map(q=>q.id),Array.from({length:16},(_,i)=>`p${i+1}`));
assert.equal(byId.p5.soru,'Bölünce sonuç kaç basamak küçülür?');
assert.deepEqual(byId.p5.gruplar,['1 basamak','2 basamak','3 basamak']);
assert.deepEqual(byId.p5.kartlar.map(k=>k.t),['45000 : 10','45000 : 100','45000 : 1000','60000 : 100','9000 : 1000','87000 : 10']);
assert.deepEqual(byId.p5.kartlar.map(k=>k.g),[0,1,2,1,2,0]);
assert.ok(byId.p5.kartlar.every(k=>Number(k.t.split(' : ')[0])%1000===0));
assert.equal(byId.p3.soru,'46 kasanın her birine eşit sayıda portakal kondu, toplam 46000 oldu. Her kasada kaç portakal var?');
assert.match(byId.p2.soru,/Kaç kasa gerekir\?$/);
for(const q of qs.filter(q=>q.tur==='tahmin')){
 assert.ok(q.soru.includes(`${q.b} kamyona eşit paylaştırılıyor`));
 assert.ok(q.soru.includes(q.yuvarla===100?'en yakın yüzlüğe':'en yakın binliğe'));
 assert.doesNotMatch(q.soru,/yükleme yerine|100['’]e yuvarla/);
}
assert.match(byId.p16.soru,/tahmininle gerçek bölüm arasındaki farkı yaz\.$/);
assert.match(byId.p5.aciklama,/iki sıfır atılır: 45000 → 450/);
assert.match(byId.p7.aciklama,/iki sıfır atılır: 45000 → 450/);
assert.match(byId.p7.ipucu,/üçüncü.*karşılaştır/);
assert.match(byId.p14.aciklama,/4 kamyon da tam dolar\./);
assert.equal(byId.p11.a,4350);assert.equal(byId.p11.b,50);
assert.match(byId.p11.aciklama,/Onlar basamağı 5 olduğu için yukarı yuvarlanır: 4400\./);
assert.deepEqual(byId.p13.secenekler,["100 yerine 10'a bölmüş.",'İşlem doğru, sonuç 720.','Sondaki sıfırların hepsini atmış.',"7200'den 100 çıkarmış."]);
assert.equal(byId.p13.dogru,0);assert.ok(!byId.p13.ipucu.includes(byId.p13.secenekler[0]));
assert.equal(byId.p8.tur,'kisa');assert.equal(byId.p8.dogru,240);
assert.equal(byId.p8.soru,'Depoda 27000 portakal vardı, 3000 portakal satıldı. Kalanlar 100’lük kasalara konursa kaç kasa dolar?');
const yuvarlamaSecenekleri={p9:[900,940,1000],p10:[2400,2440,2500],p11:[4300,4350,4400],p12:[6000,6800,7000],p16:[3000,3300,4000]};
// Bağımlılıksız render kontrolü: gerçek motorun ürettiği HTML'yi yakalar.
// Bu küçük alan taklidi tarayıcı, yerleşim veya etkileşim testi yerine geçmez.
const motor=fs.readFileSync('tools/soru-kutusu.js','utf8');
function render(q,random){
 const math=Object.create(Math);math.random=()=>random;
 const sandbox={window:{},document:{querySelector:()=>null},Math:math};
 vm.runInNewContext(motor,sandbox);
 const bant={classList:{toggle(){}},innerHTML:''},sonuc={};
 const alan={innerHTML:'',querySelector:s=>s==='.sk-bant'?bant:s==='.sk-bant-sonuc'?sonuc:null,querySelectorAll:()=>[]};
 sandbox.window.SoruKutusu.TURLER[q.tur](q,alan);
 return alan.innerHTML;
}
const siralar=[];
for(const random of [0,0.999])for(const q of qs.filter(q=>q.tur==='tahmin')){
 const html=render(q,random),values=[...html.matchAll(/data-yuvarla="(\d+)"/g)].map(m=>Number(m[1]));
 assert.deepEqual([...values].sort((a,b)=>a-b),yuvarlamaSecenekleri[q.id]);
 assert.ok(html.includes(q.yuvarla===100?'en yakın yüzlüğe yuvarla':'en yakın binliğe yuvarla'));
 if(q.id==='p9')siralar.push(values);
}
assert.notDeepEqual(siralar[0],siralar[1]);
const p3html=render(byId.p3,0),p3text=p3html.replace(/<[^>]*>/g,' ');
assert.doesNotMatch(p3text,/boy/i);assert.match(p3text,/Kasadaki portakal sayısını seç/);
assert.deepEqual([...p3html.matchAll(/data-boy="(\d+)"/g)].map(m=>Number(m[1])),[10,100,1000]);
const records=qs.map(q=>{
 for(const h of q.hesaplar)assert.equal(vm.runInNewContext(h.islem,{Math}),h.cevap,q.id+' '+h.islem);
 if(q.tur==='tahmin'){assert.ok(Number.isInteger(q.a/q.b));assert.ok(Number.isInteger(Math.round(q.a/q.yuvarla)*q.yuvarla/q.b));}
 return {id:q.id,islem:q.hesaplar.map(h=>h.islem).join('; '),cevap:q.tur==='dogruyanlis'?q.ifadeler.map(x=>x[1]?'D':'Y').join(', '):q.tur==='grupla'?q.kartlar.map(k=>k.t+' → '+q.gruplar[k.g]).join('; '):q.tur==='secmeli'?q.secenekler[q.dogru]:q.tur==='tahmin'?q.hesaplar.slice(0,q.farkSor?4:3).map(h=>h.cevap).join(' | '):q.hesaplar.map(h=>h.cevap).join('; ')};
});
assert.equal(qs.length,16);assert.equal(new Set(qs.map(q=>q.id)).size,16);assert.ok(oyun.bolumler.every(b=>b.sorular.length===4));
for(const f of ['Matematik/bolmeustalari.html','Matematik/bolmeatolyesi.html','tools/etkinlik/mat-unite3-degerlendirme.mjs']){
 const old=fs.readFileSync(f,'utf8').replace(/\s/g,'').toLocaleLowerCase('tr');for(const q of qs)assert.ok(!old.includes(q.soru.replace(/\s/g,'').toLocaleLowerCase('tr')),'Aynı soru: '+q.id+' '+f);
}
fs.writeFileSync(out+'/cevaplar.json',JSON.stringify(records,null,2));
fs.writeFileSync(out+'/cevap-tablosu.md',['| Soru | İşlem | Cevap |','|---|---|---|',...records.map(r=>`| ${r.id} | ${r.islem} | ${r.cevap.replaceAll('|',' / ')} |`)].join('\n'));
console.log(`✓ ${qs.length} soru, 4 istasyon; ${qs.flatMap(q=>q.hesaplar).length} sayısal hesap doğru; eski sorularla tam metin tekrarı yok.`);
console.log('✓ Düzeltme brifi: soru metinleri, kapsam, açıklamalar, çeldiriciler ve iki adımlı p8 doğrulandı.');
console.log('✓ Gerçek motorun HTML çıktısı: p3 etiketi ve 10/100/1000; 5 tahmin sorusunda üç seçenek, adım başlığı ve belirli rastgele değerlerle karıştırma.');
if(process.argv.includes('--veri'))process.exit(0);
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({channel:'msedge'}),errors=[];
const parent=`<style>body{margin:0}iframe{display:block}</style><script>window.mesaj=[];window.rows={};addEventListener('message',e=>{const d=e.data;if(!d||!d.type)return;mesaj.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script><iframe style="border:0;width:100%;height:2000px" src="/oyun.html"></iframe>`;
const go=async(p,practice=false)=>{await p.route('https://depo.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:r.request().url().includes('oyun.html')?fs.readFileSync(oyun.hedef):parent.replace('/oyun.html',practice?'/oyun.html#alistirma':'/oyun.html')}));await p.goto('https://depo.test');const fr=p.frames().find(f=>f.url().includes('oyun.html'));await fr.locator('#sk-basla').click();return fr;};
fs.mkdirSync('Baski/ornekler/yeni-etkinlik',{recursive:true});
for(const width of [375,1280])for(const profile of ['dogru','yanilgili']){
 const p=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});p.on('pageerror',e=>errors.push(e.message));const fr=await go(p);
 const snap=async name=>{await p.evaluate(()=>scrollTo(0,0));await p.screenshot({fullPage:true,path:`Baski/ornekler/yeni-etkinlik/portakal-deposu-${width}-${profile}-${name}.png`});};
 for(let i=0;i<qs.length;i++){
  const q=qs[i];await fr.locator(`[data-git="${i}"]`).click();
  if(q.id==='p3'){
   assert.doesNotMatch(await fr.locator('.sk-alan').innerText(),/boy/i);
   assert.match(await fr.locator('.sk-alan').innerText(),/Kasadaki portakal sayısını seç/);
   assert.deepEqual(await fr.locator('[data-boy]').allTextContents(),['10','100','1000']);
  }
  if(q.tur==='tahmin'){
   const values=await fr.locator('[data-yuvarla]').evaluateAll(bs=>bs.map(b=>Number(b.dataset.yuvarla)).sort((a,b)=>a-b));
   assert.deepEqual(values,yuvarlamaSecenekleri[q.id],q.id+' üç farklı yuvarlama seçeneği');
   assert.match(await fr.locator('[data-adim="0"] legend').innerText(),q.yuvarla===100?/en yakın yüzlüğe/:/en yakın binliğe/);
  }
  if(profile==='dogru'&&['p3','p5','p8','p11'].includes(q.id))await snap(q.id);
  if(profile==='yanilgili'&&(i===0||i===1)){
   const v=q.toplam/q.kasa+(i===0?-4:6);await fr.locator('[data-paket]').fill(String(v));await fr.locator('#sk-kontrol').click();
   assert.match(await fr.locator('.sk-bant-sonuc').textContent(),i===0?/Kalan: 400/:/Boş: 6/);assert.equal(await fr.locator('.sk-kasa').count(),10);
   await snap(i===0?'az-kasa':'fazla-kasa');await fr.waitForTimeout(1050);assert.equal(await fr.locator('[data-paket]').inputValue(),String(v));
  }
  if(profile==='yanilgili'&&i===8){
   const r=Math.round(q.a/q.yuvarla)*q.yuvarla;await fr.locator('[data-yuvarla="1000"]').click();await fr.locator('[data-tahmin]').fill(String(r/q.b));await fr.locator('[data-gercek]').fill(String(q.a/q.b));await fr.locator('#sk-kontrol').click();
   assert.ok(await fr.locator('[data-tahmin]').isDisabled());assert.ok(await fr.locator('[data-gercek]').isDisabled());assert.equal(await fr.locator('fieldset.yanlis').count(),1);await snap('yanlis-yuvarlama');await fr.locator(`[data-yuvarla="${r}"]`).click();
  }else await doldur(fr,q);
  assert.ok(await fr.locator('#sk-kontrol').isEnabled(),`Kontrol kapalı: ${width} ${profile} ${q.id}: ${await fr.locator('.sk-alan').innerText()}`);
  await fr.locator('#sk-kontrol').click();await fr.locator('#sk-devam').waitFor({state:'visible'});
  const row=await p.evaluate(id=>rows[id],q.id);assert.equal(row.correct,true,q.id);assert.equal(row.firstTry,!(profile==='yanilgili'&&[0,1,8].includes(i)),q.id);
  if(i===0&&profile==='dogru')await snap('kasa');if(i===8&&profile==='dogru')await snap('kantar');
 }
 await fr.locator('#sk-devam').click();await fr.locator('.sk-karne').waitFor();
 assert.equal(await p.evaluate(()=>Object.keys(rows).length),16);/* sonuc-defteri onay gelene kadar 5 sn'de bir ayni cevabi yeniden yollar; tekil soru sayilir, tekrarlar birebir ayni olmali */assert.equal(await p.evaluate(()=>new Set(mesaj.filter(x=>x.type==='4d:answer').map(x=>x.questionId+'|'+x.correct+'|'+x.firstTry+'|'+x.answer)).size),16);assert.equal(await p.evaluate(()=>mesaj.filter(x=>x.type==='4d:activity-finished').length),1);
 assert.ok(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Yatay taşma');
 await p.locator('iframe').evaluate(el=>el.contentWindow.location.reload());const restored=p.frames().find(f=>f.url().includes('oyun.html'));await restored.locator('#sk-basla').waitFor();assert.equal(await restored.locator('.sk-durak.tamam').count(),16);
 await restored.locator('[data-git="0"]').click();assert.ok(await restored.locator('[data-paket]').isDisabled());assert.equal(await restored.locator('#sk-kontrol').count(),0);
 console.log(`✓ Edge ${width}px ${profile}: 16 doğru, 16 tekil kayıt, 1 bitiş; tekrar açılınca 16 kilit; yatay taşma yok.`);await p.close();
}
// Karıştırma rastgele şansa bağlı sınanmaz; iki belirli rastgelelik kaynağı kullanılır.
{
 const p=await browser.newPage();let fr=await go(p);const orders=[];
 for(const value of [0,0.999]){
  await fr.evaluate(v=>{window.__portakalRandom=Math.random;Math.random=()=>v;},value);
  await fr.locator('[data-git="8"]').click();
  orders.push(await fr.locator('[data-yuvarla]').allTextContents());
  await fr.evaluate(()=>{Math.random=window.__portakalRandom;delete window.__portakalRandom;});
 }
 assert.notDeepEqual(orders[0],orders[1]);
 // Her iki yanlış seçeneğin de yalnız yuvarlama adımını yeniden açması gerekir.
 for(const wrong of [4300,4350]){
  await fr.locator('[data-git="10"]').click();await fr.locator(`[data-yuvarla="${wrong}"]`).click();
  await fr.locator('[data-tahmin]').fill('88');await fr.locator('[data-gercek]').fill('87');await fr.locator('#sk-kontrol').click();
  assert.equal(await fr.locator('fieldset.yanlis').count(),1);assert.ok(await fr.locator('[data-tahmin]').isDisabled());assert.ok(await fr.locator('[data-gercek]').isDisabled());
  await fr.locator('[data-yuvarla="4400"]').click();await fr.locator('#sk-kontrol').click();assert.equal((await p.evaluate(()=>rows.p11)).correct,true);
  // Diğer yanlış seçeneği yeni, kayıtsız bir oturumda sına.
  if(wrong===4300){await p.reload();fr=p.frames().find(f=>f.url().includes('oyun.html'));await fr.locator('#sk-basla').click();}
 }
 await fr.locator('[data-git="7"]').click();await fr.locator('.sk-kisa input').fill('24000');await fr.locator('#sk-kontrol').click();
 assert.equal(await p.evaluate(()=>rows.p8),undefined);await fr.locator('.sk-kisa input').fill('240');await fr.locator('#sk-kontrol').click();assert.equal((await p.evaluate(()=>rows.p8)).correct,true);
 await p.close();console.log('✓ Üç yuvarlama seçeneği ve karıştırma; p11: 4300/4350 yanlış, 4400 doğru; p8: 24000 yanlış, 240 doğru.');
}
// İki yanlışta çözüm ve yanlış kayıt; eksik tahmin/gerçek hazır sayılmaz.
{
 const p=await browser.newPage();p.on('pageerror',e=>errors.push(e.message));const fr=await go(p);await fr.locator('[data-paket]').fill('1');await fr.locator('#sk-kontrol').click();await fr.waitForTimeout(1050);await fr.locator('#sk-kontrol').click();assert.equal((await p.evaluate(()=>rows.p1)).correct,false);assert.equal(await fr.locator('[data-paket]').inputValue(),'340');
 await fr.locator('[data-git="8"]').click();await fr.locator('[data-yuvarla]').first().click();await fr.locator('[data-tahmin]').fill('abc');assert.ok(await fr.locator('#sk-kontrol').isDisabled());await p.close();console.log('✓ İki yanlışta çözüm ve tek yanlış kayıt; geçersiz tahminde kontrol kapalı.');
}
{
 const p=await browser.newPage();const fr=await go(p,true);await doldur(fr,qs[0]);await fr.locator('#sk-kontrol').click();assert.equal(await p.evaluate(()=>mesaj.filter(x=>['4d:ready','4d:answer','4d:activity-finished'].includes(x.type)).length),0);await p.close();console.log('✓ #alistirma: portala mesaj gönderilmedi.');
}
{
 const p=await browser.newPage({reducedMotion:'reduce'});const fr=await go(p);
 await fr.locator('[data-ekle="1000"]').focus();await fr.locator('[data-ekle="1000"]').press('Enter');assert.equal(await fr.locator('[data-paket]').inputValue(),'1000');
 await fr.locator('[data-ekle="-1000"]').press('Enter');await fr.locator('[data-ekle="-1"]').press('Enter');assert.equal(await fr.locator('[data-paket]').inputValue(),'0');
 assert.equal(await fr.locator('.sk-kasa').count(),0);await fr.locator('[data-paket]').fill('340');
 assert.equal(await fr.locator('.sk-kasa>span').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
 await fr.locator('[data-git="15"]').click();const q=qs[15],r=Math.round(q.a/q.yuvarla)*q.yuvarla;
 await fr.locator(`[data-yuvarla="${r}"]`).click();await fr.locator('[data-tahmin]').fill(String(r/q.b));await fr.locator('[data-gercek]').fill(String(q.a/q.b));await fr.locator('[data-fark]').fill('1');await fr.locator('#sk-kontrol').click();
 assert.ok(await fr.locator('[data-gercek]').isDisabled());assert.ok(await fr.locator('[data-tahmin]').isDisabled());assert.ok(await fr.locator('[data-fark]').isEnabled());
 await fr.locator('[data-fark]').fill('46');await fr.locator('#sk-kontrol').click();const row=await p.evaluate(()=>rows.p16);assert.equal(row.correct,true);assert.equal(row.answer,'3000|500|546');assert.equal(row.firstTry,false);
 await p.close();console.log('✓ Klavye ile ± ayarı, sıfır sınırı, azaltılmış hareket; fark adımının ikinci hakkı ve üç parçalı cevap biçimi.');
}
await browser.close();assert.deepEqual(errors,[]);console.log('✓ JavaScript hatası yok.');

