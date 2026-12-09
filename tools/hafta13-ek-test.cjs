const kargo=require('./kargo-test-yardimci.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
let pw;try{pw=require('playwright')}catch{pw=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')}
const files=['Sosyal/havagozlem.html','Matematik/carpmaproblemleri.html','Insanhaklari/birlikteyasam.html','Trafik/gecisustunlugu.html'];
(async()=>{const b=await pw.chromium.launch({channel:'msedge',headless:true,args:['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--in-process-gpu']});
try{for(const file of files){const html=fs.readFileSync(file,'utf8');
 const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true});const p=await c.newPage();
 await p.route('https://local.test/activity',r=>r.fulfill({contentType:'text/html',body:html}));
 await p.goto('https://local.test/activity');await p.locator('#basla').tap();if(file.startsWith('Matematik')){await kargo.goreveGir(p);await kargo.hazirla(p)}
 // İlk yanlış → gezinme engeli → ikinci doğru: firstTry=false, correct=true.
 await p.evaluate(()=>{if(current().tur==='sayi'){document.getElementById('cevap').value='999999';submit()}else submit(state.options.find(x=>x.id!=='dogru').id)});
 await p.locator('[data-nav="1"]').tap();assert.equal(await p.evaluate(()=>state.idx),0);
 await p.evaluate(()=>{if(current().tur==='sayi'){document.getElementById('cevap').value=current().dogru;submit()}else submit('dogru')});
 assert.deepEqual(await p.evaluate(()=>({correct:state.rows.get(current().id).correct,firstTry:state.rows.get(current().id).firstTry})),{correct:true,firstTry:false});
 await p.reload();await p.locator('#basla').tap();if(file.startsWith('Matematik'))await kargo.goreveGir(p);assert.equal(await p.evaluate(()=>state.rows.size),1);await p.locator('[data-nav="0"]').tap();assert.equal(await p.locator('[data-cd-locked]').count(),1);
 if(file.startsWith('Sosyal')){
  await p.locator('[data-nav="8"]').tap();await p.locator('#token').tap();assert.equal(await p.evaluate(()=>state.count),1);
  await p.locator('#token').scrollIntoViewIfNeeded();
  await p.evaluate(()=>{const y=document.getElementById('drop').getBoundingClientRect().y;if(y<80)scrollBy(0,y-80)});
  const start=await p.locator('#token').boundingBox(),end=await p.locator('#drop').boundingBox();const cdp=await c.newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:start.x+10,y:start.y+10}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:end.x+10,y:end.y+10}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await p.evaluate(()=>state.count),2);
 }
 if(file.startsWith('Matematik')){await p.locator('#ia-ac').tap();assert(await p.locator('#ia-tuval').isVisible());await p.locator('[data-ia="temizle"]').tap();}
 await c.close();
 // Uyuşmazlık onayı: önceki kilitli yanlış cevap, yeni doğrunun önüne geçmeli.
 const ctx=await b.newContext();const page=await ctx.newPage();
 await page.route('https://ack.test/activity',r=>r.fulfill({contentType:'text/html',body:html}));
 await page.route('https://ack.test/',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:`<script>window.messages=[];addEventListener('message',e=>{const d=e.data;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:[]},'*');if(d.type==='4d:answer')e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:{correct:false,firstTry:false,answer:'İlk kayıt'}},'*')})</script><iframe src="https://ack.test/activity"></iframe>`}));
 await page.goto('https://ack.test/');if(file.startsWith('Matematik'))await page.locator('iframe').evaluate(el=>el.style.cssText='width:100%;height:94vh;border:0');const f=page.frames().find(f=>f.url().includes('/activity'));await f.locator('#basla').click();if(file.startsWith('Matematik')){await kargo.goreveGir(f);await kargo.hazirla(f)}await f.evaluate(()=>{if(current().tur==='sayi'){document.getElementById('cevap').value=current().dogru;submit()}else submit('dogru')});await f.waitForFunction(()=>state.rows.get(current().id).answer==='İlk kayıt');assert(await f.locator('[data-cd-locked]').count());await f.locator('#bitir').click();assert.equal(await page.evaluate(()=>messages.find(m=>m.type==='4d:activity-finished').correct),0);await ctx.close();
 console.log('✓',file,'ikinci şans, gezinme kilidi, yerel yeniden açılış, dokunma, uyuşmazlık onayı');
 }
 console.log('4 ek profil grubu geçti.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
