const fs=require('fs'),path=require('path'),assert=require('assert');
const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const targets=[['zihindentoplama','mat-zihinden-toplama',15],['zihindencikarma','mat-zihinden-cikarma',13],['toplama2','mat-toplama2',16]];
const output=path.resolve('Baski/Kontrol/R1b');fs.mkdirSync(output,{recursive:true});
const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{border:0;width:100%;height:100vh}</style><iframe></iframe><script>
window.rows={};window.messages=[];window.delay=0;
addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);
if(d.type==='4d:ready')setTimeout(()=>e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*'),delay);
if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*');}});
</script>`;
// İlk görevler ve tüm sayısal cevaplar, etkinliğin cevap anahtarı okunmadan hesaplanır.
const shipAnswers={t1:'3779',t2:false,t3:'Elde unutulmuştur',t4:'7554',t5:'480',t7:false,t8:'1',t9:'5500',t12:'255',t13:'618',t14:'200',t15:false,t16:'90'};
async function answer(fr,file,wrong=false){
  if(file!=='toplama2'){
    const nums=(await fr.locator('#operation').innerText()).match(/\d+/g).map(Number);
    const expected=file==='zihindentoplama'?nums[0]+nums[1]:nums[0]-nums[1];
    if(await fr.locator('#strategyGrid button').first().isEnabled())await fr.locator('#strategyGrid button').first().click();
    await fr.locator('#answerInput').fill(String(wrong?expected+1:expected));await fr.locator('#checkBtn').click();return;
  }
  const task=await fr.evaluate(()=>({id:state.tasks[state.currentIndex].id,type:state.tasks[state.currentIndex].type}));
  const val=shipAnswers[task.id];
  if(task.type==='mc'){const buttons=fr.locator('.mc-options button');for(let i=0;i<await buttons.count();i++)if(((await buttons.nth(i).innerText())===val)!==wrong){await buttons.nth(i).click();break;}}
  else if(task.type==='tf')await fr.locator('.tf-options button').nth((wrong?!val:val)?0:1).click();
  else if(task.type==='free'){await fr.locator('#free-input').fill(wrong?'0':val);await fr.locator('button[onclick="checkFree()"]').click();}
  else if(task.type==='match'){
    const pairs=[['247 + 352','600'],['389 + 276','700'],['631 + 298','900']];
    for(const [l,r] of pairs){await fr.locator('.match-col').nth(0).locator('.match-btn').filter({hasText:l}).click();await fr.locator('.match-col').nth(1).locator('.match-btn').filter({hasText:r}).click();}
  }else if(task.type==='sort'){
    for(let pos=0;pos<4;pos++){
      const values=await fr.locator('.sort-item span').allTextContents();const desired=[...values].map(x=>x.match(/\d+/g).map(Number).reduce((a,b)=>a+b)).sort((a,b)=>a-b)[pos];
      let found=values.findIndex(x=>x.match(/\d+/g).map(Number).reduce((a,b)=>a+b)===desired);
      while(found>pos){await fr.locator('.sort-item').nth(found).locator('button').nth(0).click();found--;}
    }await fr.locator('button[onclick="checkSort()"]').click();
  }else if(task.type==='classify'){
    let guard=0;while(await fr.locator('.classify-pool .classify-item').count()){if(++guard>6)throw Error('Sınıflandırma kartı kategoriye taşınmıyor');
      const card=fr.locator('.classify-pool .classify-item').first(),nums=(await card.innerText()).match(/\d+/g).map(Number);
      await card.click();await fr.locator('.classify-cat').nth(nums[0]+nums[1]<5000?0:1).locator('strong').click();
    }await fr.locator('button[onclick="checkClassify()"]').click();
  }
}
async function next(fr,file,last=false){
  if(file==='toplama2')await fr.locator('#btn-next').click();
  else if(last)await fr.waitForTimeout(200);else await fr.locator('#nextBtn').click();
}
(async()=>{const browser=await chromium.launch({channel:'msedge',headless:true});const report=[];
try{for(const [file,id,total] of targets.filter(t=>!process.env.R1B_ONLY||t[0]===process.env.R1B_ONLY))for(const scenario of (process.env.R1B_SCENARIO?[process.env.R1B_SCENARIO]:['full','resume','wrong','skip','empty'])){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r1b.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Matematik/'+file+'.html')}));
  await page.goto('https://r1b.test/');
  async function open(delay=0){await page.evaluate(({file,delay})=>{window.delay=delay;document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Matematik/'+file+'.html?test='+Date.now()},{file,delay});
    let fr;for(let n=0;n<50;n++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}
    await fr.waitForSelector('#answer-book');assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(!(await fr.locator('body').innerText()).includes('Kayıtlı cevapların bekleniyor'));
    if(delay){assert(await fr.locator('#answer-book [data-finish]').isDisabled());assert(await fr.locator(file==='toplama2'?'#task-content':'#taskPanel').isVisible());}
    await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);return fr;
  }
  let fr=await open(scenario==='resume'?700:0);
  if(scenario==='full'){
    for(let n=0;n<total;n++){if(process.env.R1B_TRACE)console.log('Soru',file,n+1);await answer(fr,file);await next(fr,file,n===total-1);}
    const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(r=>r.correct&&r.firstTry));
  }else if(scenario==='resume'){
    await answer(fr,file);await next(fr,file);await answer(fr,file);
    assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
    await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();
    assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();
    assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
    const fin=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(fin[0].correct,3);
  }else if(scenario==='wrong'){
    await answer(fr,file,true);
    if(file!=='toplama2'){assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);await answer(fr,file);}
    const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file!=='toplama2');assert.equal(rows[0].firstTry,false);
    await fr.locator('#answer-book [data-finish]').click();
  }else if(scenario==='skip'){
    await fr.locator(file==='toplama2'?'#btn-skip':'#skipBtn').click();
    const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,false);
    await fr.locator('#answer-book [data-finish]').click();
  }else await fr.locator('#answer-book [data-finish]').click();
  await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  if(scenario==='empty'){assert.equal(finishes[0].correct,0);assert.equal(await page.evaluate(()=>Object.keys(rows).length),0);const review=await fr.locator(file==='toplama2'?'.report':'#reviewList').innerText();assert(review.includes('henüz cevaplanmadı'));}
  assert.deepEqual(errors,[]);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil yatay taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(output,file+'-mobil.png')});
  report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
}fs.writeFileSync(path.join(output,'test-sonuc.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
