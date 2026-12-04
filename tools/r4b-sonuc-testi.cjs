const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['ilgiihtiyacyetenek','sos-ilgi-ihtiyac-yetenek',9],['kendinionunyerinekoy','sos-kendini-onun-yerine-koy',13]];
async function start(fr){const b=fr.locator('#startBtn');if(await b.count())await b.click();}
async function answer(fr,wrong=false){
 const d=await fr.evaluate(()=>D(ST.idx));
 if(d.type==='mc')await fr.locator(`[data-opt="${wrong?d.opts.find(o=>o.id!==d.correct).id:d.correct}"]`).click();
 else if(d.type==='tf')await fr.locator(`[data-opt="${d.correct!==wrong}"]`).click();
 else if(d.type==='match'){for(const p of d.pairs){await fr.locator(`[data-l="${p.id}"]`).click();await fr.locator(`[data-r="${p.id}"]`).click();}}
 else if(d.type==='classify'){for(const i of d.items){await fr.locator(`[data-item="${i.id}"]`).click();await fr.locator(`[data-cat="${i.cat}"]`).click();}}
 else if(d.type==='reflect')await fr.locator('#reflectBox').fill('Arkadaşımı dinlerim.');
}
async function next(fr){await fr.locator('#nextBtn').click();}
module.exports={targets,start,answer,next};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const browser=await chromium.launch({channel:'msedge',headless:true}),reports=[];fs.mkdirSync('Baski/Kontrol/R4b',{recursive:true});
 const harness=`<iframe style="width:100%;height:95vh;border:0"></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets)for(const scenario of ['full','resume','wrong','skip','empty','replay','partial-match','partial-classify','wrong-match','wrong-classify','reflect']){
  const ctx=await browser.newContext({viewport:{width:390,height:844}}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await ctx.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}}));
  await page.route('https://r4b.test/',r=>r.fulfill({contentType:'text/html',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Sosyal/'+file+'.html')}));await page.goto('https://r4b.test/');
  async function open(){const navigation=page.waitForEvent('framenavigated',{predicate:f=>f.url().includes('/Sosyal/')});await page.evaluate(file=>document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Sosyal/'+file+'.html?'+Date.now(),file);const fr=await navigation;await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>book.ready);await start(fr);return fr;}
  let fr=await open();
  if(scenario==='full'){while(await fr.locator('#nextBtn').count()){await answer(fr);await next(fr);}const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(r=>r.correct&&r.firstTry));}
  else if(scenario==='resume'||scenario==='replay'){
   await answer(fr);await next(fr);await answer(fr);
   if(scenario==='resume'){await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();}
   else{await fr.locator('#answer-book [data-finish]').click();await fr.locator('#replayBtn').click();await start(fr);}
   assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){await answer(fr,true);assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);await answer(fr);const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert(rows[0].correct&&!rows[0].firstTry);}
  else if(scenario==='skip'){await fr.locator('#skipBtn').click();await fr.locator('#prevBtn').click();assert.equal(await fr.locator('[data-opt]').count(),0);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  else if(scenario.includes('match')){
   await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='match');render();});const d=await fr.evaluate(()=>D(ST.idx));
   await fr.locator(`[data-l="${d.pairs[0].id}"]`).click();await fr.locator(`[data-r="${d.pairs[scenario==='wrong-match'?1:0].id}"]`).click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);
   if(scenario==='wrong-match'){await answer(fr);assert.equal(await page.evaluate(()=>Object.values(rows)[0].firstTry),false);}
  }else if(scenario.includes('classify')){
   await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='classify');render();});const d=await fr.evaluate(()=>D(ST.idx)),item=d.items[0];
   await fr.locator(`[data-item="${item.id}"]`).click();await fr.locator(`[data-cat="${scenario==='wrong-classify'?d.cats.find(c=>c!==item.cat):item.cat}"]`).click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);
   if(scenario==='wrong-classify'){await answer(fr);assert.equal(await page.evaluate(()=>Object.values(rows)[0].firstTry),false);}
  }else if(scenario==='reflect'){
   await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='reflect');render();});await fr.locator('#reflectBox').fill('</textarea><img src=x onerror="window.pwned=true">');
   await fr.locator('#prevBtn').click();await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='reflect');render();});
   assert.equal(await fr.locator('#reflectBox').inputValue(),'</textarea><img src=x onerror="window.pwned=true">');
  }
  if(!await fr.locator('#answer-book [data-finish]').isDisabled())await fr.locator('#answer-book [data-finish]').click();
  await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  if(scenario==='reflect'){assert.equal(await fr.locator('.reviewitem img').count(),0);assert.equal(await fr.evaluate(()=>window.pwned),undefined);assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);}
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].total,total);assert.equal(finishes[0].correct+finishes[0].wrong,total);assert.deepEqual(errors,[]);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'telefon taşması');assert.equal(await fr.locator('#defter-bekleniyor').count(),0);
  if(scenario==='resume')await page.screenshot({path:`Baski/Kontrol/R4b/${file}-mobil.png`});reports.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finishes});console.log('TAMAM',file,scenario);await ctx.close();
 }fs.writeFileSync('Baski/Kontrol/R4b/test-sonuc.json',JSON.stringify(reports,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
