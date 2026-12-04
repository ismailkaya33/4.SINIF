const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['besinakademisi','fen-besin-akademisi',16],['unitedegerlendirme1','fen-unite-degerlendirme-1',24]];
async function start(fr,file){if(file==='unitedegerlendirme1'){if(await fr.locator('#startBtn').count())await fr.locator('#startBtn').click();}else await fr.evaluate(()=>{const id=IDS.find(id=>!book.has(id));switchTab(id?.startsWith('besin-test')?'test':'etkinlik');});}
async function answer(fr,file,wrong=false){
 if(file==='besinakademisi'){
  const id=await fr.evaluate(()=>IDS.find(id=>!book.has(id)));
  if(id==='besin-match'){await fr.evaluate(()=>switchTab('etkinlik'));const pairs=await fr.evaluate(()=>matchData);if(wrong){await fr.locator('#match-left [data-id="0"]').click();await fr.locator('#match-right [data-id="1"]').click();return;}for(let i=0;i<pairs.length;i++){await fr.locator('#match-left [data-id="'+i+'"]').click();await fr.locator('#match-right [data-id="'+i+'"]').click();}}
  else if(id.startsWith('besin-bosluk')){const i=Number(id.split('-').at(-1))-1;await fr.evaluate(()=>switchTab('etkinlik'));const ans=await fr.locator('.blank-input').nth(i).getAttribute('data-ans');await fr.locator('.blank-input').nth(i).fill(wrong?'yanlış':ans);await fr.locator('[onclick="checkBlanks()"]').click();}
  else if(id.startsWith('besin-tf')){const i=Number(id.split('-').at(-1))-1,ans=await fr.evaluate(i=>tfData[i].ans,i);await fr.evaluate(()=>switchTab('etkinlik'));await fr.locator('[onclick="selectTF('+i+', '+(wrong?!ans:ans)+', this)"]').click();await fr.locator('[onclick="checkTF()"]').click();}
  else{await fr.evaluate(()=>switchTab('test'));const q=await fr.evaluate(()=>quizData[qIndex]);await fr.locator('.quiz-opt').nth(wrong?(q.a+1)%q.opts.length:q.a).click();}return;
 }
 const d=await fr.evaluate(()=>D(ST.idx));
 if(d.type==='mc')await fr.locator('[data-opt="'+(wrong?d.opts.find(o=>o.id!==d.correct).id:d.correct)+'"]').click();
 else if(d.type==='tf')await fr.locator('[data-opt="'+(d.correct!==wrong?'true':'false')+'"]').click();
 else if(d.type==='text'){await fr.locator('#txtIn').fill(wrong?'dolanma değil':d.answers[0]);await fr.locator('#txtBtn').click();}
 else if(d.type==='classify'){for(const item of d.items){await fr.locator('[data-item="'+item.id+'"]').click();await fr.locator('[data-cat="'+item.cat+'"]').click();}}
 else if(d.type==='match'){for(const p of d.pairs){await fr.locator('[data-l="'+p.id+'"]').click();await fr.locator('[data-r="'+p.id+'"]').click();}}
 else if(d.type==='order'){for(const i of d.items)await fr.locator('[data-op="'+i.id+'"]').click();await fr.locator('#chkBtn').click();}
}
async function next(fr,file){if(file==='unitedegerlendirme1')await fr.locator('#nextBtn').click();else{const b=fr.locator('#quiz-next');if(await b.count()&&await b.isVisible())await b.click();}}
async function skip(fr,file){if(file==='unitedegerlendirme1')await fr.locator('#skipBtn').click();else await fr.locator('#match-skip').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R3c');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R3C_ONLY||t[0]===process.env.R3C_ONLY))for(const scenario of ['full','resume','wrong','skip','empty','replay','partial']){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r3c.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Fen/'+file+'.html')}));await page.goto('https://r3c.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Fen/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R3C_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);if(file==='besinakademisi')await answer(fr,file);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file==='besinakademisi');assert.equal(rows[0].firstTry,false);
   }else if(scenario==='replay'){
   await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();
   await fr.locator(file==='besinakademisi'?'#besin-restart':'#replayBtn').click();await start(fr,file);
   assert.equal(await page.evaluate(()=>Object.keys(rows).length),1);await answer(fr,file);
   assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
  }else if(scenario==='partial'){
   if(file==='besinakademisi'){
    await fr.locator('[onclick="checkBlanks()"]').click();await fr.locator('[onclick="checkTF()"]').click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);
    await fr.locator('.blank-input').first().fill('yanlış');await fr.locator('[onclick="checkBlanks()"]').click();
    const a=await fr.locator('.blank-input').first().getAttribute('data-ans');await fr.locator('.blank-input').first().fill(a);await fr.locator('[onclick="checkBlanks()"]').click();
    assert.equal(await page.evaluate(()=>Object.values(rows)[0].firstTry),false);
   }else{
    await fr.evaluate(()=>{ST.idx=DATA.findIndex(x=>x.type==='reflect');render();});await fr.locator('#reflectBox').fill('<img src=x onerror="alert(1)">');await next(fr,file);await next(fr,file);
    assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);assert.equal(await fr.locator('.reviewitem img').count(),0);
   }
  }else if(scenario==='skip'){
await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  if(!await fr.locator('#answer-book [data-finish]').isDisabled())await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png'),animations:'disabled'});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R3C_ONLY?'-'+process.env.R3C_ONLY:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});

