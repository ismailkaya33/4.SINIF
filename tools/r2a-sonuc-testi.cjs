const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['essesli','tur-es-sesli-1',16],['essesli2','tur-es-sesli-2',18],['eszitanlam','tur-es-zit-anlam',22]];
const exact=value=>new RegExp('^'+value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$');
async function start(fr,file){if(file==='eszitanlam'&&await fr.locator('#startBtn').count())await fr.locator('#startBtn').click();}
async function closeModal(fr){const modal=fr.locator('#feedback-modal');if(await modal.count()&&await modal.isVisible())await modal.locator('button').click();}
async function answer(fr,file,wrong=false){
 if(file==='essesli'){
  const t=await fr.evaluate(()=>state.tasks[state.currentIndex]);
  if(t.type==='mcq'||t.type==='find_error')await fr.locator('button[onclick^="handleMCQ('+(wrong?(t.correctIndex+1)%t.options.length:t.correctIndex)+',"]').click();
  else if(t.type==='tf')await fr.locator('button[onclick^="handleTF('+(wrong?!t.correct:t.correct)+',"]').click();
  else if(t.type==='input'){await fr.locator('#input-answer').fill(wrong?'yanlış':t.correct[0]);await fr.locator('button[onclick="handleInput()"]').click();}
  else if(t.type==='match'||t.type==='boss'){
   for(let i=0;i<t.pairs.length;i++){const right=t.type==='boss'&&i<2?1-i:i;await fr.locator('#match-left [data-id="'+i+'"]').click();await fr.locator('#match-right [data-id="'+right+'"]').click();}
  }else if(t.type==='classify'){
   while(await fr.locator('#classify-items .option-btn').count()){
    const item=fr.locator('#classify-items .option-btn').first(),cat=await item.getAttribute('data-cat');await item.click();await fr.locator('.bucket').filter({hasText:exact(cat)}).click();
   }
  }return;
 }
 if(file==='essesli2'){
  const t=await fr.evaluate(()=>currentTask);
  if(t.type==='mc'||t.type==='final-boss'){const expected=t.options.find(o=>o.isCorrect!==wrong).text;await fr.locator('#task-content .option-btn').filter({hasText:expected}).click();}
  else if(t.type==='tf')await fr.locator(t.isCorrect!==wrong?'.tf-true':'.tf-false').click();
  else if(t.type==='free-text'){await fr.locator('#free-input').fill(wrong?'yanlış':t.correctAnswers[0]);await fr.locator('button[onclick="handleFreeText()"]').click();}
  else if(t.type==='classification'){
   const items=fr.locator('#task-content [data-group]');
   // Seçim elemanları ve kategori hedefleri kaynakta ayrı sınıflardır.
   for(const item of t.items){await fr.locator('#class-source .draggable').filter({hasText:exact(item.text)}).click();await fr.locator('.class-bin strong').filter({hasText:exact(item.group)}).click();}
  }else if(t.type==='matching'){
   for(const p of t.pairs){await fr.locator('#colA .match-item').filter({hasText:p.a}).click();await fr.locator('#colB .match-item').filter({hasText:p.b}).click();}
  }return;
 }
 const d=await fr.evaluate(()=>DATA[ST.idx]);
 if(d.type==='mc'||d.type==='tf'){
  const correct=d.type==='mc'?d.correct:String(d.correct),val=wrong?(correct==='a'?'b':correct==='true'?'false':'a'):correct;
  await fr.locator('[data-opt="'+val+'"]').click();
 }else if(d.type==='match'){for(const p of d.pairs){await fr.locator('[data-l="'+p.id+'"]').click();await fr.locator('[data-r="'+p.id+'"]').click();}}
 else if(d.type==='classify'){for(const i of d.items){await fr.locator('[data-item="'+i.id+'"]').click();await fr.locator('.catbtn[data-cat="'+i.cat+'"]').click();}}
}
async function next(fr,file){if(file==='essesli')await closeModal(fr);else{await closeModal(fr);await fr.locator(file==='essesli2'?'#btn-next':'#nextBtn').click();}}
async function skip(fr,file){await fr.locator(file==='eszitanlam'?'#skipBtn':'#btn-skip').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R2a');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R2A_ONLY||t[0]===process.env.R2A_ONLY))for(const scenario of ['full','resume','wrong','skip','empty']){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r2a.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Turkce/'+file+'.html')}));await page.goto('https://r2a.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Turkce/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R2A_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);if(file!=='essesli'){await closeModal(fr);await answer(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file!=='essesli');assert.equal(rows[0].firstTry,false);
  }else if(scenario==='skip'){await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png')});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R2A_ONLY?'-'+process.env.R2A_ONLY:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
