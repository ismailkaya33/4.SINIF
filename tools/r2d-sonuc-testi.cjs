const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm');
const targets=[['metninkonusu','tur-metnin-konusu',16],['metninbolumleri','tur-metnin-bolumleri',14],['metinmimarlari','tur-metin-mimarlari',16],['hikayededektifi','tur-hikaye-dedektifi',16]];
const banks=Object.fromEntries(['metinmimarlari'].map(f=>[f,vm.runInNewContext(fs.readFileSync('Turkce/'+f+'.html','utf8').match(/const tasks=(\[[\s\S]*?\n\]);/)[1])]));
async function start(fr,file){if(file==='metinmimarlari'&&await fr.locator('#startBtn').isVisible())await fr.locator('#startBtn').click();if(file==='metninbolumleri'&&await fr.locator('#screen-intro').isVisible())await fr.getByRole('button',{name:'Maceraya Başla',exact:true}).click();}
async function answer(fr,file,wrong=false){
 if(file==='metninbolumleri'){
  const st=await fr.locator('.screen.active').getAttribute('id');
  if(st==='screen-stage1'){const key=await fr.evaluate(()=>game.s1Data[game.s1Index].type);await fr.locator('[onclick="game.checkStage1(\''+(wrong?(key==='bilgi'?'hikaye':'bilgi'):key)+'\')"]').click();}
  else if(st==='screen-stage2'){const key=await fr.evaluate(()=>game.s2Data[game.s2Index].ans);await fr.locator('[onclick="game.checkStage2(\''+(wrong?(key==='Giriş'?'Sonuç':'Giriş'):key)+'\')"]').click();}
  else {const n=st==='screen-stage3'?3:4;for(const i of (wrong?[2,1,3]:[1,2,3]))await fr.locator('#s'+n+'-'+i).click();await fr.locator('#s'+n+'-btn').click();}return;
 }
 if(file==='metinmimarlari'){
  const i=Number((await fr.locator('.taskNo').textContent()).match(/GÖREV (\d+)/)[1])-1,t=banks[file][i];
  if(t.type==='choice'||t.type==='missing')await fr.locator('.choice[data-i="'+(wrong?(t.ans+1)%t.opts.length:t.ans)+'"]').click();
  else if(t.type==='sort'){for(const id of (wrong?[...t.order].reverse():t.order)){await fr.locator('.dragcard[data-id="'+id+'"]').click();await fr.locator('#drop').click();}await fr.locator('#checkSort').click();}
  else if(t.ans===null&&!wrong)await fr.locator('#noError').click();else await fr.locator('.par[data-i="'+(wrong?(t.ans===null?0:(t.ans+1)%t.paras.length):t.ans)+'"]').click();return;
 }
 if(file==='metninkonusu'){
  const t=await fr.evaluate(()=>current());
  if(t.type==='mc')await fr.locator('#opts [data-id="'+(wrong?'opt'+(Number(t.correctAnswer.slice(3))%t.data.options.length+1):t.correctAnswer)+'"]').click();
  else if(t.type==='classify'){for(const [id,target]of Object.entries(t.correctAnswer)){await fr.locator('#cards [data-id="'+id+'"]').click();await fr.locator('.targetBtn[data-target="'+target+'"]').click();}await fr.locator('#checkClass').click();}
  else if(t.type==='match'){for(const [key,value]of Object.entries(t.correctAnswer))await fr.locator('select[data-i="'+key.slice(1)+'"]').selectOption(value);await fr.locator('#checkMatch').click();}
  else if(t.type==='order'){for(let i=0;i<t.correctAnswer.length;i++){let ids=await fr.evaluate(()=>current().result.answer);while(ids[i]!==t.correctAnswer[i]){const id=t.correctAnswer[i];await fr.locator('#order [data-id="'+id+'"]').click();ids=await fr.evaluate(()=>current().result.answer);}}await fr.locator('#checkOrder').click();}return;
 }
 const t=await fr.evaluate(()=>current());
 if(['mc','choice2','evidence'].includes(t.type)){const id=wrong?t.data.options.find(o=>o[0]!==t.data.correct)[0]:t.data.correct;await fr.locator('.option[data-id="'+id+'"]').click();}
 else if(t.type==='sequence'){for(const id of t.data.correct)await fr.locator('#seqPool [data-id="'+id+'"]').click();await fr.locator('#checkSeq').click();}
 else if(t.type==='classify'||t.type==='drag'){for(const [id,text,target]of t.data.cards){await fr.locator('.dragCard[data-card="'+id+'"]').click();await fr.locator('.drop[data-target="'+target+'"]').click();}await fr.locator('#checkClass').click();}
 else if(t.type==='text'){await fr.locator('#answerInput').fill(wrong?'zincir':t.data.accepted[0]);await fr.locator('#checkText').click();}
 else if(t.type==='boss'){for(const id of t.data.correct)await fr.locator('.option[data-id="'+id+'"]').click();}
}
async function next(fr,file){if(file==='metninbolumleri')return;await fr.locator(file==='metninkonusu'?'#next':'#nextBtn').click();}
async function skip(fr,file){await fr.locator(file==='metninbolumleri'?'.screen.active [data-skip]':file==='metinmimarlari'?'#skipTask':file==='metninkonusu'?'#skip':'#skipBtn').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R2d');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R2D_ONLY||t[0]===process.env.R2D_ONLY))for(const scenario of ['full','resume','wrong','skip','empty','replay',...(file==='hikayededektifi'?['text-negative','class-correction']:[])]){
  if(process.env.R2D_SCENARIO&&scenario!==process.env.R2D_SCENARIO)continue;
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r2d.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Turkce/'+file+'.html')}));await page.goto('https://r2d.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Turkce/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='replay'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();await fr.locator(file==='metninkonusu'?'[onclick="init()"]':file==='metninbolumleri'?'[onclick="game.reset()"]':file==='metinmimarlari'?'#replayBtn':'#replay').click();await start(fr,file);assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='text-negative'){
   await fr.evaluate(()=>{state.currentIndex=7;render()});for(const value of ['<img src=x onerror="window.__bad=1"> bisikletin zincirini takmasına yardım eder','zincir','yardım eder','bisikletin zincirini takmasına yardım etmez','zinciri yerine takar demiyorum']){await fr.locator('#answerInput').fill(value);await fr.locator('#checkText').click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),0,value);}await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='class-correction'){
   await fr.evaluate(()=>{state.currentIndex=14;render()});const t=await fr.evaluate(()=>current());for(const c of t.data.cards){await fr.locator('[data-card="'+c[0]+'"]').click();await fr.locator('.drop[data-target="prediction"]').click();}await fr.locator('#checkClass').click();for(const c of t.data.cards.filter(c=>c[2]==='weak')){await fr.locator('[data-card="'+c[0]+'"]').click();await fr.locator('.drop[data-target="weak"]').click();}assert.equal(await fr.locator('.dragCard').count(),4);await fr.locator('#checkClass').click();const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R2D_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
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
  if(scenario==='text-negative'){assert.equal(await fr.locator('#finalCard img').count(),0);assert.equal(await fr.evaluate(()=>window.__bad),undefined);}
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png'),animations:'disabled'});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R2D_ONLY?'-'+process.env.R2D_ONLY:'')+(process.env.R2D_SCENARIO?'-'+process.env.R2D_SCENARIO:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
