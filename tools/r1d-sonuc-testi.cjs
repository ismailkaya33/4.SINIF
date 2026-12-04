const fs=require('fs'),path=require('path'),assert=require('assert');
const targets=[['sayilar','mat-sayilar',14],['sayilarikarsilastirsirala','mat-karsilastir-sirala',41]];
const fmt=n=>Number(n).toLocaleString('tr-TR');
async function tab(fr,file,id){if(file==='sayilar')await fr.locator('.tab[onclick*="\''+id+'\'"]').click();else await fr.locator('.tab[data-tab="'+id+'"]').click();}
async function start(fr,file){await tab(fr,file,file==='sayilar'?'place':'karsilastir');}
async function basicAnswer(fr,file,wrong=false){
 if(file==='sayilar'){
  const text=await fr.locator('#placeQuestion').innerText(),n=Number(text.match(/\d+/)[0]),digit=Number(text.match(/(\d) rakamının/)[1]);
  const names=[['Yüz Binler',5],['On Binler',4],['Binler',3],['Yüzler',2],['Onlar',1],['Birler',0]],power=names.find(([name])=>text.includes(name))[1];
  assert.equal(Math.floor(n/10**power)%10,digit);const value=digit*10**power;
  const buttons=fr.locator('#choices button');for(let i=0;i<await buttons.count();i++)if((Number(await buttons.nth(i).innerText())===value)!==wrong){await buttons.nth(i).click();break;}
 }else{
  const nums=(await fr.locator('#cmpQuestion').innerText()).match(/[\d.]+/g).map(s=>Number(s.replace(/\./g,''))),value=nums[0]>nums[1]?'>':nums[0]<nums[1]?'<':'=';
  const buttons=fr.locator('#cmpChoices button');for(let i=0;i<await buttons.count();i++)if(((await buttons.nth(i).innerText())===value)!==wrong){await buttons.nth(i).click();break;}
 }
}
async function next(fr,file){await fr.locator(file==='sayilar'?'button[onclick="newPlace()"]':'#cmpNext').click();}
async function fillTable(fr){
 const result=await fr.evaluate(()=>{
  const digits=String(tableN).split('').map(Number),values=digits.map((d,i)=>String(d*10**(digits.length-i-1)));
  const zones=[...document.querySelectorAll('.dnd-dropzone:not(.disabled)')];
  for(const value of values)if(!zones.some(z=>z.dataset.expected===value))throw Error('Tabloda basamak değeri eksik: '+value);
  for(const zone of zones){aktifKart=[...document.querySelectorAll('#dragBank .draggable')].find(c=>c.dataset.val===zone.dataset.expected);if(!aktifKart)throw Error('Kart eksik');if(!handleTableDrop(zone))throw Error('Eşleştirme başarısız');}
  return zones.length;
 });assert(result>=12);
}
async function comparisonFull(fr){
 await tab(fr,'compare','kesfet');await fr.locator('#warmChoices button').filter({hasText:'542 100'}).click();
 await tab(fr,'compare','gunluk');const daily=['13 200','B takımı','24 600','Salı','7 125','105 000'];
 for(const value of daily){await fr.locator('#dailyBox .choice').filter({hasText:new RegExp('^'+value+'$')}).click();await fr.locator('#df button').click();}
 await tab(fr,'compare','karsilastir');for(let i=0;i<8;i++){await basicAnswer(fr,'compare');await next(fr,'compare');}
 await tab(fr,'compare','sirala');for(let i=0;i<5;i++){
  const values=(await fr.locator('#ordPool button').allTextContents()).map(s=>Number(s.replace(/\./g,''))).sort((a,b)=>a-b);
  for(const value of values)await fr.locator('#ordPool button').filter({hasText:new RegExp('^'+fmt(value).replace(/\./g,'\\.')+'$')}).click();
  await fr.locator('#ordCheck').click();await fr.locator('#ordNext').click();
 }
 await tab(fr,'compare','basamak');for(let i=0;i<5;i++){
  const text=await fr.locator('#labNum').innerText(),digit=await fr.locator('.target-digit').innerText(),pos=text.indexOf(digit),value=Number(digit)*10**(text.length-pos-1);
  await fr.locator('#labChoices button').filter({hasText:new RegExp('^'+fmt(value).replace(/\./g,'\\.')+'$')}).click();await fr.locator('#labNext').click();
 }
 await tab(fr,'compare','hafiza');for(let i=0;i<6;i++){await fr.locator('#memoryGrid [data-pair="'+i+'"]').nth(0).click();await fr.locator('#memoryGrid [data-pair="'+i+'"]').nth(1).click();}
 await tab(fr,'compare','test');for(let i=0;i<10;i++){
  const question=await fr.locator('#testQ').innerText(),buttons=fr.locator('#testChoices button'),opts=await buttons.allTextContents();let correct;
  const nums=question.match(/[\d.]+/g)?.map(s=>Number(s.replace(/\./g,'')))||[];
  if(question.includes('karşılaştırıldığında')){const sign=nums[0]>nums[1]?'>':nums[0]<nums[1]?'<':'=';correct=opts.findIndex(s=>s.includes(sign));}
  else if(question.includes('basamak değeri')){const n=String(nums[0]),d=nums[1],pos=n.indexOf(String(d));correct=opts.findIndex(s=>Number(s.replace(/\./g,''))===d*10**(n.length-pos-1));}
  else if(question.includes('büyük olan'))correct=opts.findIndex(s=>Number(s.replace(/\./g,''))===Math.max(...nums));
  else correct=opts.findIndex(s=>{const v=s.match(/[\d.]+/g).map(x=>Number(x.replace(/\./g,'')));return v.every((x,j)=>j===0||x>v[j-1]);});
  assert(correct>=0);await buttons.nth(correct).click();await fr.locator('#testNext').click();
 }
}
module.exports={targets,start,answer:basicAnswer,next};
if(require.main===module)(async()=>{
 const {chromium}=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
 const out=path.resolve('Baski/Kontrol/R1d');fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({channel:'msedge',headless:true}),report=[];
 const harness=`<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{width:100%;height:100vh;border:0}</style><iframe></iframe><script>window.rows={};window.messages=[];window.delay=0;addEventListener('message',e=>{const d=e.data;if(e.source!==document.querySelector('iframe').contentWindow||!d)return;messages.push(d);if(d.type==='4d:ready')setTimeout(()=>e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(rows)},'*'),delay);if(d.type==='4d:answer'){if(!rows[d.questionId])rows[d.questionId]=d;e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.questionId]},'*')}});</script>`;
 try{for(const [file,id,total] of targets.filter(t=>!process.env.R1D_ONLY||t[0]===process.env.R1D_ONLY))for(const scenario of ['full','resume','wrong','empty']){
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error('Sayfa hatası:',file,e.message)});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Depolama yok')}})});
  await page.route('https://r1d.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:harness}));
  await page.route('https://ismailkaya33.github.io/4.SINIF/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('Matematik/'+file+'.html')}));await page.goto('https://r1d.test/');
  async function open(){await page.evaluate(file=>{document.querySelector('iframe').src='https://ismailkaya33.github.io/4.SINIF/Matematik/'+file+'.html?x='+Date.now()},file);let fr;for(let i=0;i<50;i++){fr=page.frames().find(f=>f.url().includes('/4.SINIF/'));if(fr)break;await page.waitForTimeout(50);}await fr.waitForSelector('#answer-book');await fr.waitForFunction(()=>!document.querySelector('#answer-book [data-finish]').disabled);await start(fr,file);return fr;}
  let fr=await open();
  if(scenario==='full'){
   if(file==='sayilar'){for(let n=0;n<10;n++){await basicAnswer(fr,file);await next(fr,file);}await tab(fr,file,'tableGame');for(let n=0;n<4;n++){await fillTable(fr);await fr.locator('button[onclick="newTableGame()"]').click();}}
   else await comparisonFull(fr);
   const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,total);assert(rows.every(a=>a.correct&&a.firstTry));
  }else if(scenario==='resume'){
   await basicAnswer(fr,file);await next(fr,file);await basicAnswer(fr,file);await page.evaluate(()=>document.querySelector('iframe').src='about:blank');fr=await open();
   assert.equal(await fr.locator('#answer-book [data-rows] p').count(),2);await basicAnswer(fr,file);assert.equal(await page.evaluate(()=>Object.keys(rows).length),3);
  }else if(scenario==='wrong'){
   await basicAnswer(fr,file,true);if(file==='sayilar')await basicAnswer(fr,file);const rows=await page.evaluate(()=>Object.values(rows));assert.equal(rows.length,1);assert.equal(rows[0].correct,file==='sayilar');assert.equal(rows[0].firstTry,false);
  }
  await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));
  const finishes=await page.evaluate(()=>messages.filter(d=>d.type==='4d:activity-finished'));assert.equal(finishes.length,1);assert.equal(finishes[0].correct+finishes[0].wrong,total);
  assert.deepEqual(errors,[]);assert.equal(await fr.locator('#defter-bekleniyor').count(),0);assert(await fr.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobil taşma');
  if(scenario==='resume')await page.screenshot({path:path.join(out,file+'-mobil.png')});report.push({file,scenario,answers:await page.evaluate(()=>Object.keys(rows).length),finish:finishes[0]});console.log('TAMAM',file,scenario);await context.close();
 }fs.writeFileSync(path.join(out,'test-sonuc'+(process.env.R1D_ONLY?'-'+process.env.R1D_ONLY:'')+'.json'),JSON.stringify(report,null,2));}finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exit(1)});
