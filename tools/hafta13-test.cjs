const kargo=require('./kargo-test-yardimci.cjs');
// Bu sınama yalnız teslimdeki dört HTML'i okur. Hesap/kayıt/arayüz, kişisel veri yok.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{pw=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')}
const files=['Sosyal/havagozlem.html','Matematik/carpmaproblemleri.html','Insanhaklari/birlikteyasam.html','Trafik/gecisustunlugu.html'];
const dest=path.resolve('tmp/hafta13');fs.mkdirSync(dest,{recursive:true});
const contents=files.map(file=>{const html=fs.readFileSync(file,'utf8');const o=JSON.parse(html.match(/const OYUN = ([\s\S]*?);\s*const (?:HAVA|RaporMotoru)/)[1]);
 assert(Buffer.byteLength(html)<500000);assert.equal(o.soruSayisi,o.maddeler.length);assert.equal(new Set(o.maddeler.map(q=>q.id)).size,o.soruSayisi);assert(!/<(?:script|img|link)\b[^>]*(?:src|href)=["']https?:/i.test(html));
 for(const q of o.maddeler){assert(/^[a-z0-9-]{1,40}$/.test(q.id));assert(q.why&&q.ipucu);assert.equal(new Set([q.dogru,...q.yanlislar.map(x=>x[0])]).size,1+q.yanlislar.length);}
 return {file,html,o};});
// Bağımsız, soru metinlerindeki sayılardan hesaplanan beklenen değerler.
const expected=[124*6,1024*3,236*8+120,145*12-200,1250*4-650,308*15+425,1275*6-950,214*24+360,1368-132*9,1204*5-5300,216*14+125*8,1450*3-275*4,304*12-150,128*24-372,245*16-320,1125*4+875,1250*8-1680+430,325*24-145*12];
contents[1].o.maddeler.forEach((q,i)=>assert.equal(Number(q.dogru.replace(/ /g,'')),expected[i],q.id));
const names=['Güneşli','Bulutlu','Yağmurlu','Karlı','Rüzgârlı'];
for(const q of contents[0].o.maddeler){const {type,param}=q.hesap,c=q.counts,u=q.unit;let a;
 if(['say','ters'].includes(type))a=c[param]*u;else if(type==='tamamla')a=c[param];else if(type==='toplam')a=c.reduce((x,y)=>x+y,0)*u;else if(type==='fark')a=(c[param[0]]-c[param[1]])*u;else if(type==='en')a=names[c.indexOf(Math.max(...c))];else if(type==='az')a=names[c.indexOf(Math.min(...c))];else a=names[param];assert.equal(q.dogru,String(a),q.id);}
console.log('Statik: 62 sabit soru kimliği, 18 matematik ve 18 grafik cevabı, dosya sınırları uygun.');
const launch={channel:'msedge',headless:true,args:['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--in-process-gpu']};
(async()=>{const browser=await pw.chromium.launch(launch);let profiles=0;
try{for(const item of contents.filter(x=>!process.argv[2]||x.file===process.argv[2])){for(const mode of ['dogru','yanilgili','kayitli','erken','bos','gec-kayit','alistirma','depo-kapali']){
 const mobile=mode==='yanilgili', ctx=await browser.newContext({viewport:{width:mobile?390:1280,height:mobile?844:960},reducedMotion:'reduce',hasTouch:mobile});const page=await ctx.newPage();page.setDefaultTimeout(6000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 if(mode==='depo-kapali')await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('kapalı')}}));
 await page.route('https://lesson.test/activity',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:item.html}));
 await page.route('https://lesson.test/',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:`<!doctype html><html lang="tr"><meta charset="utf-8"><title>Yerel ileti sınaması</title><script>
 window.messages=[];window.answers={};window.auto=${mode!=='gec-kayit'};
 ${mode==='kayitli'?`answers[${JSON.stringify(item.o.maddeler[0].id)}]={questionId:${JSON.stringify(item.o.maddeler[0].id)},correct:false,firstTry:false,answer:'Önceki yanıt'};`:''}
 addEventListener('message',e=>{const d=e.data;if(!d||!d.type)return;messages.push(d);
 if(d.type==='4d:ready'&&auto)e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(answers)},'*');
 if(d.type==='4d:answer'){answers[d.questionId] ||=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:answers[d.questionId]},'*')}});
 </script><iframe title="Etkinlik" style="width:100%;height:94vh;border:0" src="https://lesson.test/activity${mode==='alistirma'?'#alistirma':''}"></iframe></html>`}));
 await page.goto(mode==='depo-kapali'?'https://lesson.test/activity':'https://lesson.test/');
 const frame=mode==='depo-kapali'?page.mainFrame():page.frames().find(f=>f.url().includes('/activity'));
 await frame.waitForSelector('#basla');
 const shot=async name=>{await frame.evaluate(()=>scrollTo(0,0));const height=await frame.evaluate(()=>document.documentElement.scrollHeight);await page.locator('iframe').evaluate((el,h)=>el.style.height=h+'px',height);await page.screenshot({fullPage:true,path:path.join(dest,path.basename(item.file,'.html')+'-'+name+'.png')});await page.locator('iframe').evaluate(el=>el.style.height='94vh');};
 if(mode==='gec-kayit'){
  assert(await frame.locator('#basla').isDisabled());await frame.locator('#bitir').click();assert.equal(await page.evaluate(()=>messages.filter(m=>m.type==='4d:activity-finished').length),0);
  await page.evaluate(({id,q})=>document.querySelector('iframe').contentWindow.postMessage({type:'4d:saved-answers',activityId:id,answers:[{questionId:q,correct:true,firstTry:true,answer:'Gecikmiş kayıt'}]},'*'),{id:item.o.id,q:item.o.maddeler[0].id});
 }
 if(mode==='dogru')await shot('baslik');
 await frame.locator('#basla').click();if(item.o.id==='mat-carpma-problemleri')await kargo.goreveGir(frame);
 if(mode==='kayitli'||mode==='gec-kayit'){
  assert.equal(await frame.evaluate(()=>state.rows.size),1);await frame.locator('[data-nav="0"]').click();assert.equal(await frame.locator('#kontrol,.choices').count(),0);assert(await frame.locator('[data-cd-locked]').count());await frame.locator('#dev').click();
 }
 if(mode==='bos'){await frame.locator('#bitir').click();}
 else{
  const max=['dogru','yanilgili','alistirma'].includes(mode)?item.o.soruSayisi:2;
  for(let n=0;n<max;n++){
   if(item.o.id==='mat-carpma-problemleri')await kargo.goreveGir(frame);
   if(await frame.evaluate(()=>state.finished))break;
   if(mode==='dogru'&&n===0)await shot('soru');
   if(item.o.id==='mat-carpma-problemleri'&&mode==='dogru'&&await frame.evaluate(()=>OYUN.bolumler[current().bolum].ids[0]===current().id))await shot('durak-'+await frame.evaluate(()=>current().bolum+1));
   if(item.o.id==='mat-carpma-problemleri')await kargo.hazirla(frame);
   if(mode==='yanilgili'){
    await frame.locator('#ip').click();
    await frame.evaluate(()=>{const q=current();if(q.tur==='sayi'){document.getElementById('cevap').value='999999';submit();submit()}else if(q.tur==='tamamla'){state.count=16;submit();submit()}else{const opts=state.options.filter(x=>x.id!=='dogru');submit(opts[0].id);submit(opts[1].id)}});
   }else{
    const kind=await frame.evaluate(()=>current().tur);
    if(kind==='sayi'){const a=await frame.evaluate(()=>current().dogru);await frame.locator('#cevap').fill(a);await frame.locator('#cevap').press('Enter');}
    else if(kind==='tamamla'){const count=await frame.evaluate(()=>Number(current().dogru));for(let i=0;i<count;i++)await frame.locator('#token').click();await frame.locator('#kontrol').click();}
    else await frame.locator('[data-choice="dogru"]').click();
   }
   // Cevap kesinleştikten sonra ikinci çağrı/çift tıklama kayıt oluşturmamalı.
   await frame.evaluate(()=>submit('dogru'));
   if(mode==='dogru'&&n===0)await shot('geribildirim');
   assert(await frame.locator('#dev').isVisible());
   if(n<max-1)await frame.locator('#dev').click();
  }
  if(item.o.id==='mat-carpma-problemleri'&&max===18){await frame.locator('#dev').click();assert(await frame.locator('#bolum-devam').isVisible());await kargo.goreveGir(frame)}
  await frame.locator('#bitir').click();await frame.locator('#bitir').click();
 }
 if(mode==='dogru'||mode==='yanilgili')await shot(mode==='dogru'?'bitis':'telefon-bitis');
 assert.equal(await frame.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'taşma: '+item.file+'/'+mode);
 if(mode!=='depo-kapali'){
 // postMessage eşzamansız: bitiş mesajı gelene kadar kısa bekle (alıştırmada mesaj yok, yalnız süre dolar).
 await page.waitForFunction(()=>messages.some(m=>m.type==='4d:activity-finished'),null,{timeout:mode==='alistirma'?400:5000}).catch(()=>{});
 const messages=await page.evaluate(()=>messages),ends=messages.filter(m=>m.type==='4d:activity-finished'),answers=messages.filter(m=>m.type==='4d:answer');
 if(mode==='alistirma'){assert.equal(messages.length,0,'alıştırma mesaj üretmemeli');}
 else{
 assert.equal(ends.length,1,'tek bitiş '+mode);assert.equal(ends[0].total,item.o.soruSayisi);
 const unique=new Map();for(const a of answers){assert(a.answer&&a.answer.length<=80);if(unique.has(a.questionId))assert.deepEqual(a,unique.get(a.questionId));else unique.set(a.questionId,a)}
 if(mode==='dogru'){assert.equal(unique.size,item.o.soruSayisi);assert.equal(ends[0].correct,item.o.soruSayisi);assert.equal(ends[0].wrong,0);}
 if(mode==='yanilgili'){assert.equal(unique.size,item.o.soruSayisi);assert.equal(ends[0].correct,0);assert.equal(ends[0].wrong,item.o.soruSayisi);}
 if(mode==='bos'){assert.equal(unique.size,0);assert.equal(ends[0].correct,0);assert.equal(ends[0].wrong,item.o.soruSayisi);}
 if(mode==='erken'){assert.equal(unique.size,2);assert.equal(ends[0].wrong,item.o.soruSayisi-2);}
 if(mode==='kayitli'){
  assert(!unique.has(item.o.maddeler[0].id));assert.equal(unique.size,2);
  // İkinci açılışta üç kayıt geri gelir, tamamlanan sorular tekrar gönderilmez.
  await frame.goto('https://lesson.test/activity');await frame.locator('#basla').click();if(item.o.id==='mat-carpma-problemleri')await kargo.goreveGir(frame);assert.equal(await frame.evaluate(()=>state.rows.size),3);await frame.locator('[data-nav="0"]').click();assert.equal(await frame.locator('.choices,#kontrol').count(),0);
 }
 }
 }
 assert.deepEqual(errors,[]);console.log('✓',item.file,mode);profiles++;await ctx.close();
 }}
 // Gerçek fare sürükle-bırak; dokunma ve klavye alternatifleri yukarıdaki tam turlarda.
 const p=await browser.newPage();await p.setContent(contents[0].html);await p.locator('#basla').click();await p.locator('[data-nav="8"]').click();await p.locator('#token').dragTo(p.locator('#drop'));assert.equal(await p.evaluate(()=>state.count),1);await p.locator('#token').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>state.count),2);await p.close();
 console.log(`${profiles} tarayıcı profili + sürükle/klavye: geçti. Görüntüler: tmp/hafta13/`);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
