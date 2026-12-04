const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['gercekmecazterim','tur-gercek-mecaz-terim-1',18],['gercekmecazterim2','tur-gercek-mecaz-terim-2',20],['dogrusunuyaz','tur-dogrusunu-yaz',120]];
const exact=s=>new RegExp('^'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$');
async function start(){}
async function closeModal(fr){const m=fr.locator('#modal-overlay');if(await m.count()&&await m.isVisible())await fr.locator('#btn-modal-close').click();}
async function answer(fr,file,wrong=false){
 if(file==='dogrusunuyaz'){const item=await fr.evaluate(()=>deck[index]);await fr.locator('#options button').filter({hasText:exact(wrong?item.wrong:item.correct)}).click();return;}
 if(file==='gercekmecazterim'){
  const t=await fr.evaluate(()=>tasksData[state.currentIndex]);
  if(t.type==='tag'||t.type==='mcq'){const v=wrong?t.options.find(x=>x!==t.answer):t.answer;await fr.getByRole('button',{name:v,exact:true}).click();}
  else if(t.type==='find_error'){const o=t.options.find(x=>x.isWrong!==wrong);await fr.getByRole('button',{name:o.text,exact:true}).click();}
  else if(t.type==='pair'){for(const p of t.pairs){await fr.locator('#pair-left .pair-item').filter({hasText:exact(p.text)}).click();await fr.locator('#pair-right .pair-item').filter({hasText:exact(p.match)}).click();}}
  else if(t.type==='dragdrop'){for(const i of t.items){await fr.locator('.dd-sentence').filter({hasText:exact(i.text)}).click();await fr.locator('.dd-box').filter({hasText:new RegExp('^'+i.target)}).click();}}
  else if(t.type==='boss'){for(let i=0;i<t.targets.length;i++)await fr.locator('#boss-sel-'+i).selectOption(t.targets[i].answer);await fr.getByRole('button',{name:'Kilidi Aç',exact:true}).click();}
 }else{
  const t=await fr.evaluate(()=>cur());
  if(t.type==='choice'||t.type==='passage')await fr.locator('[data-choice="'+(wrong?(t.key+1)%t.opts.length:t.key)+'"]').click();
  else if(t.type==='input'){await fr.locator('#answerInput').fill(wrong?'yanlış':t.accepted[0]);await fr.locator('#submitInput').click();}
  else if(t.type==='classify'){for(const c of t.cards){await fr.locator('[data-card="'+c[0]+'"]').click();await fr.locator('[data-target="'+c[2]+'"]').click();}await fr.locator('#checkClass').click();}
  else if(t.type==='match'){for(const p of t.pairs){await fr.locator('[data-left="'+p[0]+'"]').click();await fr.locator('[data-right="'+p[2]+'"]').click();}}
  else if(t.type==='order'){for(let i=0;i<t.items.length;i++){for(let n=0;n<3;n++){const a=await fr.evaluate(()=>cur().order);if(a[i]===t.items[i][0])break;const at=a.indexOf(t.items[i][0]);await fr.locator('[data-order="'+a[(at+2)%3]+'"]').click();}}await fr.locator('#checkOrder').click();}
  else if(t.type==='final'){for(const [id,w,k] of t.items)await fr.locator('[data-final="'+id+'"][data-value="'+k+'"]').click();await fr.locator('#checkFinal').click();}
 }
}
async function next(fr,file){await closeModal(fr);await fr.locator(file==='gercekmecazterim'?'#btn-next':file==='gercekmecazterim2'?'#nextBtn':'#next').click();}
async function skip(fr,file){await fr.locator(file==='gercekmecazterim'?'#btn-skip':'#skipBtn').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R2b');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R2B_ONLY||t[0]===process.env.R2B_ONLY))for(const scenario of (file==='dogrusunuyaz'?['full','resume','wrong','empty','replay']:['full','resume','wrong','skip','empty','replay',...(file==='gercekmecazterim2'?['class-retry']:[])])){
  if(process.env.R2B_SCENARIO&&scenario!==process.env.R2B_SCENARIO)continue;
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r2b.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Turkce/'+file+'.html')}));await page.goto('https://r2b.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Turkce/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='replay'){await answer(fr,file);await next(fr,file);await answer(fr,file);await closeModal(fr);await fr.locator('#answer-book [data-finish]').click();await fr.locator(file==='gercekmecazterim'?'#btn-replay':file==='gercekmecazterim2'?'#replayBtn':'#reset').click();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='class-retry'){
   await fr.evaluate(()=>{state.currentIndex=10;render()});const t=await fr.evaluate(()=>cur());for(const c of t.cards){await fr.locator('[data-card="'+c[0]+'"]').click();await fr.locator('[data-target="fig"]').click();}await fr.locator('#checkClass').click();await fr.locator('#clearClass').click();assert.equal(await fr.locator('[data-card]').count(),t.cards.length);await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R2B_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);if(file==='gercekmecazterim2'){await closeModal(fr);await answer(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file==='gercekmecazterim2');assert.equal(rows[0].firstTry,false);
  }else if(scenario==='skip'&&file!=='dogrusunuyaz'){await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png')});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R2B_ONLY?'-'+process.env.R2B_ONLY:'')+(process.env.R2B_SCENARIO?'-'+process.env.R2B_SCENARIO:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
