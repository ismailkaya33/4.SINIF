const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['dilkoruyucusu','tur-dil-koruyucusu',20],['noktalamaisaretleri','tur-noktalama-isaretleri',16],['harfhece','tur-harf-hece',64]];
async function start(){}
async function answer(fr,file,wrong=false){
 if(file==='dilkoruyucusu'){
  const t=await fr.evaluate(()=>State.tasks[State.currentIndex]);
  if(t.type==='mcq'){const o=t.options.find(x=>x.isCorrect!==wrong);await fr.locator('[onclick="App.selectMCQ(\''+o.id+'\')"]').click();}
  else if(t.type==='tf')await fr.locator('[onclick="App.selectMCQ(\''+((t.isCorrect!==wrong)?'t':'f')+'\')"]').click();
  else if(t.type==='find_error'){const n=t.words.findIndex(w=>w.replace(/[.,!?]/g,'').toLowerCase()===t.correctWord.toLowerCase());await fr.locator('.clickable-word').nth(wrong?(n+1)%t.words.length:n).click();}
  else if(t.type==='classify'){for(const i of t.items.filter(x=>x.isTurkish))await fr.locator('[onclick="App.toggleClassify(\''+i.id+'\')"]').click();}
  else if(t.type==='match'){for(const p of t.pairs){await fr.locator('#match-left [data-val="'+p.foreign+'"]').click();await fr.locator('#match-right [data-val="'+p.turkish+'"]').click();}return;}
  else if(t.type==='boss'){for(let i=0;i<t.segments.length;i++)if(t.segments[i].type==='select')await fr.locator('#boss-sel-'+i).selectOption(t.segments[i].correct);}
  await fr.locator('#btn-check').click();
 }else if(file==='noktalamaisaretleri'){
  const t=await fr.evaluate(()=>current());
  if(t.type==='choice')await fr.locator('#work .choice[data-i="'+(wrong?(t.answer+1)%t.options.length:t.answer)+'"]').click();
  else if(t.type==='match'){for(let i=0;i<t.pairs.length;i++){await fr.locator('#ml [data-id="'+i+'"]').click();await fr.locator('#mr [data-id="'+i+'"]').click();}return;}
  else if(t.type==='sort'){const order=t.answer.map(i=>t.items[i]);for(let i=0;i<order.length;i++){let a=await fr.locator('.sortitem .grow').allTextContents();while(a[i]!==order[i]){const j=a.indexOf(order[i]);await fr.locator('.tiny[data-i="'+j+'"][data-m="-1"]').click();a=await fr.locator('.sortitem .grow').allTextContents();}}}
  else if(t.type==='classify'){for(let i=0;i<t.cards.length;i++){await fr.locator('.token[data-i="'+i+'"]').click();await fr.locator('.dropzone[data-bin="'+t.cards[i][1]+'"]').click();}}
  else if(t.type==='build'){for(let i=0;i<t.parts.length;i++)await fr.locator('select[data-i="'+i+'"]').selectOption(''+t.parts[i].answer);}
  else if(t.type==='boss'){for(let i=0;i<t.rows.length;i++)await fr.locator('#rows>div').nth(i).locator('[data-j="'+t.rows[i].answer+'"]').click();}
  await fr.locator('#check').click();
 }else{
  const type=await fr.evaluate(()=>aktifSekme);
  if(type==='hece'){
   const w=await fr.evaluate(()=>currentHece);let offset=0;const cuts=w.correct.split('-').slice(0,-1).map(p=>(offset+=p.length));
   if(wrong&&cuts.length===0)await fr.locator('#heceBoard .dash-zone').first().click();if(!wrong)for(const n of cuts)await fr.locator('#heceBoard .dash-zone').nth(n-1).click();
   await fr.getByRole('button',{name:'✅ Kontrol Et',exact:true}).click();
  }else if(type==='siralama'){
   // The bank-wide test fills the same slots; the pointer mechanism has a separate scenario.
   await fr.evaluate(()=>{document.getElementById('sira-bank-left').replaceChildren();document.getElementById('sira-bank-right').replaceChildren();document.querySelectorAll('.sira-slot').forEach((el,i)=>{const d=document.createElement('div');d.className='placed-item';d.textContent=siraMevcutCevap[i];el.replaceChildren(d);});});
   await fr.getByRole('button',{name:'✅ Sıralamayı Kontrol Et',exact:true}).click();
  }else{
   await fr.evaluate(()=>{for(const card of [...document.querySelectorAll('#harf-bank .draggable')]){aktifKart=card;handleHarfDrop(document.querySelector('.bin[data-type="'+card.dataset.type+'"]'));}aktifKart=null;});
  }
 }
}
async function next(fr,file){if(file==='dilkoruyucusu')await fr.locator('#btn-next').click();else if(file==='noktalamaisaretleri')await fr.locator('#next').click();else{await fr.evaluate(()=>{if(aktifSekme==='hece'){yeniHece();if(!currentHece)showTab('siralama',document.querySelectorAll('.tab')[1]);}else if(aktifSekme==='siralama'){yeniSira();if(!currentSiraGroup)showTab('harf',document.querySelectorAll('.tab')[2]);}else yeniHarfSorusu();});}}
async function skip(fr,file){if(file==='harfhece')await next(fr,file);else await fr.locator(file==='dilkoruyucusu'?'#btn-skip':'#skip').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R2c');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*');if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R2C_ONLY||t[0]===process.env.R2C_ONLY))for(const scenario of ['full','resume','wrong','skip','empty',...(file==='dilkoruyucusu'?['match-retry','replay']:file==='harfhece'?['pointer']:['replay'])]){
  if(process.env.R2C_SCENARIO&&scenario!==process.env.R2C_SCENARIO)continue;
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r2c.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Turkce/'+file+'.html')}));await page.goto('https://r2c.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Turkce/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='replay'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();await fr.locator(file==='dilkoruyucusu'?'[onclick="App.replay()"]':'#replay').click();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='match-retry'){
   await fr.evaluate(()=>{State.currentIndex=8;App.updateUI()});const t=await fr.evaluate(()=>State.tasks[8]);await fr.locator('#match-left [data-val="'+t.pairs[0].foreign+'"]').click();await fr.locator('#match-right [data-val="'+t.pairs[1].turkish+'"]').click();await fr.waitForTimeout(850);assert.equal(await fr.evaluate(()=>State.history[8].firstTry),false);assert.equal(await fr.evaluate(()=>State.wrongCount),1);await answer(fr,file);const row=await page.evaluate(()=>Object.values(rows)[0]);assert.equal(row.correct,true);assert.equal(row.firstTry,false);
  }else if(scenario==='pointer'){
   await fr.locator('.tab').nth(1).click();const card=fr.locator('#sira-bank-left .draggable').first(),slot=fr.locator('.sira-slot').first();await slot.scrollIntoViewIfNeeded();const a=await card.boundingBox(),b=await slot.boundingBox();await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:12});await page.mouse.up();assert.equal(await slot.locator('.placed-item').count(),1);assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);
  }else if(scenario==='full'){
   if(file==='harfhece'){
    const bank=await fr.evaluate(()=>heceHavuzu);
    for(const w of bank){const vowels=[...w.word].map((c,i)=>'AEIİOÖUÜ'.includes(c)?i:-1).filter(i=>i>=0);let parts=[],last=0;for(let n=1;n<vowels.length;n++){const cut=vowels[n]-vowels[n-1]>1?vowels[n]-1:vowels[n];parts.push(w.word.slice(last,cut));last=cut;}parts.push(w.word.slice(last));assert.equal(w.correct,parts.join('-'),'TDK hece kuralı: '+w.word);}
   }
   for(let n=0;n<total;n++){if(process.env.R2C_TRACE)console.log(file,'Soru',n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);if(file!=='harfhece')await answer(fr,file);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file!=='harfhece');assert.equal(rows[0].firstTry,false);
  }else if(scenario==='skip'){await skip(fr,file);assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,scenario==='replay'?2:1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png')});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R2C_ONLY?'-'+process.env.R2C_ONLY:'')+(process.env.R2C_SCENARIO?'-'+process.env.R2C_SCENARIO:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
