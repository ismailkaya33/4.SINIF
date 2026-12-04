const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['madenler','fen-madenler-1',18],['madenler2','fen-madenler-2',20],['fosiller','fen-fosiller-1',13],['fosiller2','fen-fosiller-2',11]];
async function start(fr,file){if(file==='fosiller'&&await fr.locator('#studentName').count())await fr.getByRole('button',{name:'Maceraya Başla',exact:true}).click();if(file==='fosiller2'&&await fr.locator('#startScreen').isVisible())await fr.getByRole('button',{name:'Araştırmaya Başla',exact:true}).click();}
async function answer(fr,file,wrong=false){
 if(file==='madenler'){
  const t=await fr.evaluate(()=>tasks[state.current]);
  if(['mcq','tf','odd','visual_mcq'].includes(t.type)){const o=t.opts.find(o=>(o.id===t.ans)!==wrong);await fr.locator('.opt-btn').filter({hasText:o.t}).click();}
  else if(t.type==='classify'){const o=t.targets.find(o=>o.id===t.ans);await fr.locator('.classify-box').filter({hasText:o.t}).click();}
  else if(t.type==='fill')await fr.locator('.fill-input').fill(wrong?'manto':t.ans[0]);
  else if(t.type==='match'){for(const p of t.pairs){await fr.locator('.match-grid>div').nth(0).locator('.match-item').filter({hasText:p.l}).click();await fr.locator('.match-grid>div').nth(1).locator('.match-item').filter({hasText:p.r}).click();}}
  else if(t.type==='order'){for(let i=0;i<t.items.length;i++){const order=await fr.evaluate(()=>state.interactionData.order.map(x=>x.id));const j=order.indexOf(t.items[i].id);if(j!==i){await fr.locator('.order-item').nth(i).click();await fr.locator('.order-item').nth(j).click();}}}
  await fr.locator('#btn-action').click();return;
 }
 if(file==='madenler2'){
  const t=await fr.evaluate(()=>BANK.find(t=>t.stage===S.stage&&!book.has(t.id)));
  if(t.type==='choice'){const host=t.host?'#'+t.host:t.stage===3?'#detect':t.stage===4?'#tf':'#final';const v=wrong?t.options.find(x=>x!==t.answer):t.answer;await fr.locator(host+' .opt').getByText(v,{exact:true}).click();}
  else if(t.type==='match'){const pairs=await fr.evaluate(()=>DATA.pairs);for(let i=0;i<pairs.length;i++){await fr.locator('#ml [data-i="'+i+'"]').click();await fr.locator('#mr [data-i="'+i+'"]').click();}}
  else if(t.type==='lab'){await fr.locator('.mine[data-n="Linyit"]').click();await fr.locator('.mine[data-n="Taş kömürü"]').click();await fr.locator('#check').click();}
  else if(t.type==='order'){for(let i=0;i<4;i++)await fr.locator('#seq [data-i="'+i+'"]').click();}return;
 }
 if(file==='fosiller'){
  const z=await fr.evaluate(()=>appData.zones[currentZone]);
  if(z.type==='sequence'){for(let i=0;i<z.correctOrder.length;i++){let a=await fr.evaluate(()=>sequenceState.map(x=>x.id));let j=a.indexOf(z.correctOrder[i]);while(j>i){await fr.locator('.sequence-item').nth(j).getByRole('button',{name:'▲',exact:true}).click();j--;}}await fr.getByRole('button',{name:'Sıralamayı Kontrol Et',exact:true}).click();}
  else {const t=await fr.evaluate(()=>appData.zones[currentZone].tasks[currentSubTask]);await fr.locator('[onclick="checkChoice('+(wrong?(t.correct+1)%t.options.length:t.correct)+', this)"]').click();}return;
 }
 const data=await fr.evaluate(()=>({zone:activityData[currentZoneIndex],task:activityData[currentZoneIndex].tasks[currentTaskIndex]})),t=data.task;
 if(data.zone.type==='sequence'){for(let i=0;i<4;i++){const a=await fr.evaluate(()=>seqArray.map(x=>x.id));let j=a.indexOf(i+1);while(j>i){await fr.locator('.seq-item').nth(j).getByRole('button',{name:'▲',exact:true}).click();j--;}}await fr.getByRole('button',{name:'Sıralamayı Kontrol Et',exact:true}).click();}
 else if(data.zone.type==='tf')await fr.locator('#interactiveArea').getByRole('button',{name:(t.ans!==wrong)?'Doğru':'Yanlış',exact:true}).click();
 else await fr.locator('#interactiveArea .option-btn').nth(wrong?(t.ans+1)%t.options.length:t.ans).click();
}
async function next(fr,file){
 if(file==='madenler'){await fr.locator('#modal-btn').click();return;}
 if(file==='fosiller'){await fr.locator('#fossil-next').click();return;}
 if(file==='fosiller2'){await fr.locator('#nextBtn').click();return;}
 const state=await fr.evaluate(()=>({stage:S.stage,remaining:BANK.some(t=>t.stage===S.stage&&!book.has(t.id))}));
 if(!state.remaining){if(state.stage<6)await fr.locator('#go'+(state.stage+1)).click();return;}
 if(state.stage===3||state.stage===4||state.stage===6)await fr.locator('.stage.active [data-next]').click();
}
async function skip(fr,file){await fr.locator(file==='madenler'?'#btn-skip':file==='madenler2'?'.stage.active [data-skip]':'#fosil-skip').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R3a');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R3A_ONLY||t[0]===process.env.R3A_ONLY))for(const scenario of ['full','resume','wrong','skip','empty','replay',...(file==='madenler'?['match-retry','invalid-fill']:file==='madenler2'?['match-retry','order-retry','repeat']:file==='fosiller2'?['sequence-skip']:[])]){
  if(process.env.R3A_SCENARIO&&scenario!==process.env.R3A_SCENARIO)continue;
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r3a.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Fen/'+file+'.html')}));await page.goto('https://r3a.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Fen/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='sequence-skip'){
   await fr.evaluate(()=>{currentZoneIndex=1;currentTaskIndex=0;seqArray=[];loadTask()});await fr.locator('.seq-item').nth(0).getByRole('button',{name:'▼',exact:true}).click();await fr.locator('#fosil-skip').click();const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.questionId,'fosil2-1-0');assert.equal(row.correct,false);
  }else if(scenario==='replay'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();await fr.locator(file==='madenler'?'[onclick="replayGame()"]':file==='fosiller'?'[onclick="resetApp()"]':'[onclick="restart()"]').click();await start(fr,file);assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='match-retry'){
   if(file==='madenler'){await fr.evaluate(()=>{state.current=3;renderTask()});await fr.locator('.match-grid>div').nth(0).locator('.match-item').first().click();const v=await fr.evaluate(()=>state.interactionData);const left=await fr.locator('.match-item.selected').textContent();const task=await fr.evaluate(()=>tasks[3]);const target=task.pairs.find(p=>p.l===left);const wrong=task.pairs.find(p=>p.id!==target.id);await fr.locator('.match-grid>div').nth(1).locator('.match-item').getByText(wrong.r,{exact:true}).click();await fr.locator('#modal-btn').click();}
   else{await fr.evaluate(()=>show(2));await fr.locator('#ml [data-i="0"]').click();await fr.locator('#mr [data-i="1"]').click();}
   await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='invalid-fill'){
   for(const [index,value]of [[5,'kum değil'],[15,'manto']]){await fr.evaluate(i=>{state.current=i;renderTask()},index);await fr.locator('.fill-input').fill(value);await fr.locator('#btn-action').click();await fr.locator('#modal-btn').click();}let rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,2);assert(rows.every(a=>!a.correct));await fr.evaluate(()=>{state.current=15;state.interactionData.selected='magma';checkAnswer()});rows=await page.evaluate(()=>Object.values(rows));assert(rows.every(a=>!a.correct));
  }else if(scenario==='order-retry'){
   await fr.evaluate(()=>show(5));for(const i of [3,2,1,0])await fr.locator('#seq [data-i="'+i+'"]').click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);for(const i of [0,1,2,3])await fr.locator('#seq [data-i="'+i+'"]').click();const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='repeat'){
   await fr.evaluate(()=>show(5));await answer(fr,file);await fr.evaluate(()=>document.getElementById('check').onclick());assert.equal(await page.evaluate(()=>Object.keys(rows).length),1);assert.equal(await fr.evaluate(()=>S.score),10);await answer(fr,file);await fr.evaluate(()=>document.querySelector('#seq button')?.onclick());assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);assert.equal(await fr.evaluate(()=>S.score),20);
  }else if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R3A_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,false);assert.equal(rows[0].firstTry,false);
  }else if(scenario==='skip'){await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  if(!await fr.locator('#answer-book [data-finish]').isDisabled())await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png'),animations:'disabled'});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R3A_ONLY?'-'+process.env.R3A_ONLY:'')+(process.env.R3A_SCENARIO?'-'+process.env.R3A_SCENARIO:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
