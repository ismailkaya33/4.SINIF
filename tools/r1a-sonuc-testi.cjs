const fs=require('fs'),path=require('path'),assert=require('assert');
let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')))}
const targets=[
  {file:'Matematik/yuvarlama.html',id:'mat-yuvarlama',total:20},
  {file:'Matematik/yuvarlama2.html',id:'mat-yuvarlama2',total:12},
  {file:'Matematik/toplama.html',id:'mat-toplama',total:16}
];
const out=path.resolve('Baski/Kontrol/R1a');fs.mkdirSync(out,{recursive:true});
const harness=`<!doctype html><html lang="tr"><meta charset="utf-8"><title>R1a sahte portal</title><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>
window.rows={};window.messages=[];window.noAck=false;window.delay=0;
addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;
messages.push(d);if(d.type==='4d:ready')setTimeout(()=>e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*'),delay);
if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;if(!noAck)e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,locked:true,saved:rows[d.questionId]},'*');}
});</script></html>`;
async function start(frame,t){
  if(t.id==='mat-yuvarlama2')await frame.locator('button[onclick="startGame()"]').click();
}
async function solve(frame,t,wrong=false){
  if(t.id==='mat-yuvarlama'){
    const n=Number((await frame.locator('#number').innerText()).replace(/\./g,''));
    const place=(await frame.locator('#task').innerText()).includes('onluğa')?10:100;
    const ans=Math.floor((n+place/2)/place)*place;
    const buttons=frame.locator('#choices .choice');
    for(let i=0;i<await buttons.count();i++){const value=Number(await buttons.nth(i).getAttribute('data-value'));if((value===ans)!==wrong){await buttons.nth(i).click();break;}}
  }else if(t.id==='mat-yuvarlama2'){
    await frame.evaluate(wrong=>{const t=tasks[currentTaskIndex];if(t.type==='error'){document.querySelectorAll('.error-item')[t.items.findIndex(x=>x.isError!==wrong)].click();}else if(t.type==='drag'){document.querySelector('.draggable').click();[...document.querySelectorAll('.dropzone')].find(x=>(Number(x.dataset.value)===t.answer)!==wrong).click();}else if(t.type==='button'){[...document.querySelectorAll('#task-area button')].find(x=>(Number(x.dataset.value)===t.answer)!==wrong).click();}else{document.querySelector('#task-input').value=wrong?t.answer+1:t.answer;document.querySelector('#btn-submit').click();}},wrong);
    if(wrong)await solve(frame,t,false);
  }else{
    await frame.evaluate(wrong=>{const t=tasks[state.currentIndex];if(['mc','missing_mc','tf','word_mc'].includes(t.type)){[...document.querySelectorAll('.option-btn')].find(x=>(x.textContent===String(t.answer))!==wrong).click();}else if(t.type==='match'){t.items.forEach((x,i)=>document.getElementById('match-'+i).value=wrong?t.options.find(v=>String(v)!==String(x.a)):x.a);}else if(t.type==='order'){t.items.forEach((x,i)=>document.getElementById('order-'+i).value=wrong?String(4-Number(x.correctPos)):x.correctPos);}else{document.querySelector('#ans-input').value=wrong?'0':t.answer;}document.getElementById('btn-check').click();},wrong);
  }
}
async function next(frame,t){
  if(t.id==='mat-yuvarlama')await frame.locator('#next').click();
  else if(t.id==='mat-yuvarlama2')await frame.waitForTimeout(1900);
  else await frame.locator('#btn-next').click();
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});const report=[];
  try{
    for(const t of targets.filter(t=>!process.env.R1A_ONLY||t.id===process.env.R1A_ONLY))for(const scenario of (process.env.R1A_SCENARIO?[process.env.R1A_SCENARIO]:['resume','full','wrong','retry'])){
      const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama kapalı')}})});
      await page.route('https://r1a.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
      await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(t.file)}));
      await page.goto('https://r1a.test/');
      async function open(delay=0){await page.evaluate(({file,delay})=>{window.delay=delay;document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/'+file+'?t='+Date.now();},{file:t.file,delay});
        let frame;for(let i=0;i<40;i++){frame=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(frame)break;await page.waitForTimeout(50);}assert(frame,'iframe açılmalı');
        await frame.waitForSelector('#answer-book');
        assert.equal(await frame.locator('#defter-bekleniyor').count(),0,'açılışta tam ekran bekleme katmanı olmamalı');
        assert(!(await frame.locator('body').innerText()).includes('Kayıtlı cevapların bekleniyor'),'bekleme uyarısı gösterilmemeli');
        if(delay){
          assert(await frame.locator('#answer-book [data-finish]').isDisabled(),'kayıtlar gelmeden bitiş özeti gönderilmemeli');
          const content=frame.locator(t.id==='mat-yuvarlama'?'#number':t.id==='mat-yuvarlama2'?'#task-area':'#task-content');
          assert(await content.isVisible(),'etkinlik içeriği kayıtlar gelmeden görünmeli');
          if(t.id!=='mat-yuvarlama2')await solve(frame,t);
          assert.equal(await page.evaluate(()=>Object.keys(rows).length),0,'kayıtlar gelmeden yeni cevap eski kaydı değiştirememeli');
        }
        await frame.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(frame,t);return frame;}
      let frame=await open(scenario==='resume'?1500:0);
      if(scenario==='full'){
        for(let n=0;n<t.total;n++){await solve(frame,t);await next(frame,t);}
        await page.waitForTimeout(100);const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,t.total);assert(rows.every(a=>a.correct&&a.firstTry));
      }else if(scenario==='wrong'){
        await solve(frame,t,true);await next(frame,t);
        if(t.id==='mat-toplama'){await frame.locator('#btn-skip').click();}
        await frame.locator('#answer-book [data-finish]').click();
        const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,t.id==='mat-toplama'?2:1);assert.equal(rows[0].correct,t.id==='mat-yuvarlama2');assert.equal(rows[0].firstTry,false);
      }else if(scenario==='resume'){
        await solve(frame,t);await next(frame,t);await solve(frame,t);
        await page.waitForTimeout(50);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
        const firstIds=await page.evaluate(()=>Object.keys(rows));
        await page.evaluate(()=>document.querySelector('iframe').src='about:blank');frame=await open();
        assert((await frame.locator('#answer-book').innerText()).includes('2 / '+t.total));
        for(const id of firstIds)assert((await frame.locator('[data-rows]').textContent()).includes(id));
        await page.screenshot({path:path.join(out,t.id+'-resume.png')});
        assert(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
        await frame.locator('#answer-book [data-finish]').click();
        const fin=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));
        assert.equal(fin.length,1);assert.equal(fin[0].correct,2);assert.equal(fin[0].wrong,t.total-2);
        await page.evaluate(()=>document.querySelector('iframe').src='about:blank');frame=await open();
        await solve(frame,t);await frame.locator('#answer-book [data-finish]').click();
        assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
      }else{
        await page.evaluate(()=>noAck=true);await solve(frame,t);await page.waitForTimeout(5300);
        const messages=await page.evaluate(()=>messages.filter(d=>d.type==='4d:answer'));assert(messages.length>=2,'onaysız cevap yeniden gönderilmeli');
        assert.equal(new Set(messages.map(x=>x.questionId)).size,1);await page.evaluate(()=>noAck=false);await page.waitForTimeout(5100);
        assert.equal(await page.evaluate(()=>Object.keys(rows).length),1);await frame.locator('#answer-book [data-finish]').click();
      }
      await frame.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click',{bubbles:true})));
      const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));
      assert.equal(finishes.length,scenario==='resume'?2:1);
      for(const m of finishes){assert.equal(m.correct+m.wrong,t.total);assert(m.firstTry<=m.correct);assert(m.attemptId.length>=12);}
      assert.deepEqual(errors,[]);
      report.push({file:t.file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finishCount:finishes.length});console.log('TAMAM',t.file,scenario);await context.close();
    }
    fs.writeFileSync(path.join(out,process.env.R1A_ONLY?'test-sonuc-'+process.env.R1A_ONLY+'.json':'test-sonuc.json'),JSON.stringify(report,null,2));
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
