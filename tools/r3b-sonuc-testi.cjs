const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['dunyaninhareketleri','fen-dunya-hareketleri-1',16],['dunyaninhareketleri2','fen-dunya-hareketleri-2',16],['dunyaninhareketleri3','fen-dunya-hareketleri-3',20]];
async function start(fr){if(await fr.locator('#startBtn').count())await fr.locator('#startBtn').click();}
async function answer(fr,file,wrong=false){
 const d=await fr.evaluate(()=>D(ST.idx));
 if(d.type==='mc'){const id=wrong?d.opts.find(o=>o.id!==d.correct).id:d.correct;await fr.locator('[data-opt="'+id+'"]').click();}
 else if(d.type==='tf')await fr.locator('[data-opt="'+(d.correct!==wrong?'true':'false')+'"]').click();
 else if(d.type==='match'){
  // Identical labels are interchangeable. Swap their ids to verify semantic pairing.
  const used=new Set();for(const p of d.pairs){const r=[...d.pairs].reverse().find(q=>q.r===p.r&&!used.has(q.id));used.add(r.id);await fr.locator('[data-l="'+p.id+'"]').click();await fr.locator('[data-r="'+r.id+'"]').click();}
 }else if(d.type==='classify'){for(const item of d.items){await fr.locator('[data-item="'+item.id+'"]').click();await fr.locator('.catbtn[data-cat="'+item.cat+'"]').click();}}
}
async function next(fr){await fr.locator('#nextBtn').click();}
async function skip(fr){await fr.locator('#skipBtn').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R3b');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R3B_ONLY||t[0]===process.env.R3B_ONLY))for(const scenario of ['full','resume','wrong','skip','empty','replay','match-retry','class-retry',...(file==='dunyaninhareketleri3'?['name-html']:[])]){
  if(process.env.R3B_SCENARIO&&scenario!==process.env.R3B_SCENARIO)continue;
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r3b.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Fen/'+file+'.html')}));await page.goto('https://r3b.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Fen/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='replay'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();await fr.locator('#replayBtn').click();await start(fr,file);assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='match-retry'){
   await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='match');render()});const d=await fr.evaluate(()=>D(ST.idx));const wrong=d.pairs.find(p=>p.r!==d.pairs[0].r);await fr.locator('[data-l="'+d.pairs[0].id+'"]').click();await fr.locator('[data-r="'+wrong.id+'"]').click();await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='class-retry'){
   await fr.evaluate(()=>{ST.idx=DATA.findIndex(d=>d.type==='classify');render()});const d=await fr.evaluate(()=>D(ST.idx)),item=d.items[0],wrong=d.cats.find(c=>c!==item.cat);await fr.locator('[data-item="'+item.id+'"]').click();await fr.locator('.catbtn[data-cat="'+wrong+'"]').click();assert.equal(await fr.locator('[data-item="'+item.id+'"]').count(),1);await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='name-html'){
   await fr.evaluate(()=>{ST.name='<img src=x onerror="window.__bad=1">';});await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();assert.equal(await fr.locator('#app img').count(),0);assert.equal(await fr.evaluate(()=>window.__bad),undefined);assert((await fr.locator('#summaryText').textContent()).includes('<img'));assert(!(await page.evaluate(()=>JSON.stringify(messages))).includes('__bad'));
  }else if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R3B_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);await answer(fr,file);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,true);assert.equal(rows[0].firstTry,false);
  }else if(scenario==='skip'){await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  if(!await fr.locator('#answer-book [data-finish]').isDisabled())await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png'),animations:'disabled'});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R3B_ONLY?'-'+process.env.R3B_ONLY:'')+(process.env.R3B_SCENARIO?'-'+process.env.R3B_SCENARIO:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
