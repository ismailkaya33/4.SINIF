const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['oruntuler','mat-oruntuler-ana',20],['kayipsayilar','mat-kayipsayilar-ana',20],['sayiproblemleri','mat-sayi-problemleri',16]];
const pattern=['a','b','c','c','51','420,360','112','120,30','c','b','d','c'];
const vault=[243,777,534,665,316,877,344,878,'42','64','785',266,834,437,4135,2217,6303,3174,7824,[3277,5171]];
const problems=['102375','37','300000','9704','503479','11|108','638606','L>M>K|104500','57234','3800','8450','24','154','1329','3502|3704','980|6'];
async function start(fr,file){if(file==='oruntuler'&&await fr.locator('#go').isVisible())await fr.locator('#go').click();}
async function answer(fr,file,wrong=false){
  if(file==='sayiproblemleri'){
    const n=Number((await fr.locator('#counter').innerText()).match(/\d+/)[0]);
    await fr.locator('#answer').fill(wrong?'0':problems[n-1]);await fr.locator('#check').click();return;
  }
  if(file==='kayipsayilar'){
    const i=Number(await fr.locator('.map-tile.is-current').getAttribute('data-go'));
    if(await fr.locator('[data-op="add"]').count())await fr.locator('[data-op="add"]').click();
    const phases=i===19?vault[i]:[vault[i]];
    for(const value of phases){const chars=(wrong?'0'.repeat(String(value).length):String(value)).split('');if(![8,9,10].includes(i))chars.reverse();
      for(const c of chars){const selectable=fr.locator('[data-card]:not([disabled]),[data-tile]:not([disabled])');
        if(await selectable.count()){
          let found=false;for(let j=0;j<await selectable.count();j++)if((await selectable.nth(j).innerText()).trim()===c){await selectable.nth(j).click();found=true;break;}
          assert(found,'Şifre rakamı bulunmalı: '+c);
        }else await fr.locator('[data-key="'+c+'"]').click();
      }
      const check=fr.locator('[data-action="check"]');if(await check.count()&&await check.isEnabled())await check.click();
    }return;
  }
  const n=Number((await fr.locator('#scount').innerText()).match(/\d+/)[0]);
  if(n<=4||n>=9&&n<=12)await fr.locator('.choice[data-id="'+(wrong?(pattern[n-1]==='a'?'b':'a'):pattern[n-1])+'"]').click();
  else if(n<=8||n>=17){const value=n<=8?pattern[n-1]:['45,54,63','460,420,380','45,55,50,60','60,90,70,100'][n-17];await fr.locator('#inp').fill(wrong?'0':value);await fr.locator('#chk').click();}
  else if(n===13||n===14){
    const order=n===13?['b','d','c','a']:['a','c','d','b'];
    for(let pos=0;pos<order.length;pos++){let current=(await fr.locator('.orderitem').evaluateAll(bs=>bs.map(b=>b.dataset.id))).indexOf(order[pos]);while(current>pos){await fr.locator('.orderitem[data-id="'+order[pos]+'"]').click();await fr.locator('#up').click();current--;}}
    await fr.locator('#orderCheck').click();
  }else if(n===15){for(let i=1;i<=4;i++){await fr.locator('#leftcol [data-id="l'+i+'"]').click();await fr.locator('#rightcol [data-id="r'+i+'"]').click();}}
  else{for(let i=1;i<=4;i++){await fr.locator('[data-card="c'+i+'"]').click();await fr.locator('[data-target="'+(i%2?'inc':'dec')+'"]').click();}}
}
async function next(fr,file){await fr.locator(file==='oruntuler'?'#next':file==='kayipsayilar'?'[data-action="next"]':'#next').click();}
async function skip(fr,file){await fr.locator(file==='oruntuler'?'#skip':file==='kayipsayilar'?'[data-action="skip"]':'#skip').click();}
module.exports={targets,start,answer,next,skip};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R1c');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];window.delay=0;addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')setTimeout(()=>e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*'),delay);if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R1C_ONLY||t[0]===process.env.R1C_ONLY))for(const scenario of ['full','resume','wrong','skip','empty']){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r1c.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Matematik/'+file+'.html')}));await page.goto('https://r1c.test/');
  async function open(delay=0){await page.evaluate(({file,delay})=>{window.delay=delay;document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Matematik/'+file+'.html?x='+Date.now()},{file,delay});
   let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}
   await fr.waitForSelector('#answer-book');assert.equal(await fr.locator('#defter-bekleniyor').count(),0);await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open(scenario==='resume'?500:0);
  if(file==='sayiproblemleri'&&scenario==='full'){
   assert(await fr.evaluate(()=>tasks[2].answer==='300000'&&isCorrect(tasks[2],'300000')));
   for(const [n,value] of [[6,'11108'],[8,'K>M>L|104500'],[15,'3502|3502|3704'],[16,'9800|6']])assert.equal(await fr.evaluate(([n,value])=>isCorrect(tasks.find(t=>t.n===n),value),[n,value]),false,'Hatalı çok parçalı cevap reddedilmeli');
  }
  if(scenario==='full'){
   for(let n=0;n<total;n++){if(process.env.R1C_TRACE)console.log('Soru',file,n+1);await answer(fr,file);if(n<total-1)await next(fr,file);}
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
   await fr.locator('#answer-book [data-finish]').click();
  }else if(scenario==='resume'){
   await answer(fr,file);await next(fr,file);await answer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),2);
   await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);
   await answer(fr,file);await fr.locator('#answer-book [data-finish]').click();assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await answer(fr,file,true);if(file!=='oruntuler')await answer(fr,file);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file!=='oruntuler');assert.equal(rows[0].firstTry,false);await fr.locator('#answer-book [data-finish]').click();
  }else if(scenario==='skip'){await skip(fr,file);await fr.locator('#answer-book [data-finish]').click();assert.equal(await page.evaluate(()=>Object.values(rows)[0].correct),false);}
  else await fr.locator('#answer-book [data-finish]').click();
  await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png')});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R1C_ONLY?'-'+process.env.R1C_ONLY:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
