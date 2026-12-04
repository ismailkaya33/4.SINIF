const fs=require('fs'),path=require('path'),assert=require('assert');
async function answer(fr,wrong=false){
 const t=await fr.evaluate(()=>state.tasks[state.currentIndex]);
 if(t.type==='mcq')await fr.locator(`[onclick="checkMCQ('${t.options.find(o=>o.c!==wrong).id}')"]`).click();
 else if(t.type==='tf')await fr.locator(`[onclick="checkTF(${t.ans!==wrong})"]`).click();
 else if(t.type==='free'){await fr.locator('#free-input').fill(wrong?'yanlış':t.id==='t15'?'nesne':t.ans);await fr.locator('[onclick="checkFree()"]').click();}
 else if(t.type==='match'){for(const p of t.pairs){await fr.locator('#match-left .match-item').filter({hasText:p.l}).click();await fr.locator('#match-right .match-item').filter({hasText:p.r}).click();}}
 else if(t.type==='order'){
  for(let i=0;i<t.items.length;i++){
   let pos=await fr.evaluate(v=>state.tasks[state.currentIndex].currentOrder.indexOf(v),t.items[i]);
   while(pos>i){await fr.locator(`[onclick="moveOrder(${pos}, -1)"]`).click();pos--;}
  }await fr.locator('[onclick="checkOrder()"]').click();
 }else if(t.type==='classify')for(const item of t.items){await fr.locator('.class-item').filter({hasText:item.t}).click();await fr.locator(`[onclick="placeClassify(${item.c})"]`).click();}
}
module.exports={answer};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const browser=await chromium.launch({channel:'msedge',headless:true});const reports=[];
 try{for(const scenario of ['full','resume','wrong','skip','empty','replay','partial-match','partial-classify','wrong-match','wrong-order','wrong-classify']){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));await context.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}}));
  await page.route('https://r4a.test/',r=>r.fulfill({contentType:'text/html',body:`<iframe style="width:100%;height:95vh;border:0"></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Sosyal/ailetarihi.html')}));await page.goto('https://r4a.test/');
  async function open(){await page.evaluate(()=>document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Sosyal/ailetarihi.html?'+Date.now());const fr=await page.waitForEvent('framenavigated',{predicate:f=>f.url().includes('/Sosyal/')});await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>book.ready);return fr;}
  let fr=await open();
  if(scenario==='full'){for(let i=0;i<16;i++){await answer(fr);await fr.locator('#btn-next').click();}const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,16);assert(rows.every(a=>a.correct&&a.firstTry));}
  else if(scenario==='resume'||scenario==='replay'){
   await answer(fr);await fr.locator('#btn-next').click();await answer(fr);
   if(scenario==='resume'){await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();}
   else{await fr.locator('#answer-book [data-finish]').click();await fr.locator('#task-area button').click();}
   assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){await answer(fr,true);await fr.evaluate(()=>checkMCQ('o1'));assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);assert.equal(await page.evaluate(()=>Object.keys(rows).length),1);}
  else if(scenario==='skip'){await fr.locator('#btn-skip').click();assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  else if(scenario.includes('match')){
   await fr.evaluate(()=>{state.currentIndex=2;renderTask(2)});
   const pairs=await fr.evaluate(()=>state.tasks[2].pairs);
   await fr.locator('#match-left .match-item').filter({hasText:pairs[0].l}).click();await fr.locator('#match-right .match-item').filter({hasText:pairs[scenario==='wrong-match'?1:0].r}).click();
   assert.equal(await page.evaluate(()=>Object.keys(rows).length),scenario==='wrong-match'?1:0);
  }else if(scenario.includes('classify')){
   await fr.evaluate(()=>{state.currentIndex=4;renderTask(4)});const item=await fr.evaluate(()=>state.tasks[4].shuffledItems[0]);
   await fr.locator('.class-item').first().click();await fr.locator(`[onclick="placeClassify(${scenario==='wrong-classify'?1-item.c:item.c})"]`).click();
   assert.equal(await page.evaluate(()=>Object.keys(rows).length),scenario==='wrong-classify'?1:0);
  }else if(scenario==='wrong-order'){
   await fr.evaluate(()=>{state.currentIndex=3;state.tasks[3].currentOrder=[...state.tasks[3].items].reverse();renderTask(3)});await fr.locator('[onclick="checkOrder()"]').click();assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);
  }
  if(!await fr.locator('#answer-book [data-finish]').isDisabled())await fr.locator('#answer-book [data-finish]').click();
  await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(m=>m.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,16);
  assert.deepEqual(errors,[]);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'telefon taşması');
  fs.mkdirSync('Baski/Kontrol/R4a',{recursive:true});if(scenario==='resume')await page.screenshot({path:'Baski/Kontrol/R4a/ailetarihi-mobil.png'});
  reports.push({scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finishes});console.log('TAMAM',scenario);await context.close();
 }fs.writeFileSync('Baski/Kontrol/R4a/test-sonuc.json',JSON.stringify(reports,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
