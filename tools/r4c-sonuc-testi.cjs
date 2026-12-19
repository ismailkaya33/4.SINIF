// Yerel sahte üst pencere; gerçek öğrenci/Google verisi kullanılmaz.
const {createRequire}=require('module'),{pathToFileURL}=require('url');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
let playwright;try{playwright=require('playwright')}catch{playwright=require('C:/Users/ismai/AppData/Roaming/npm/node_modules/playwright')}
const ROOT=process.env.R4C_ROOT||path.resolve(__dirname,'..');
const DIR=path.join(ROOT,'Baski/Kontrol/R4c');
const HOST=`<style>body{margin:0}iframe{display:block;border:0}</style><script>
window.rows={};window.messages=[];window.ack=true;
addEventListener('message',e=>{const d=e.data;if(!d||!d.type)return;messages.push(d);
 const r=rows[d.activityId]||(rows[d.activityId]={});
 if(d.type==='4d:ready')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:Object.values(r)},'*');
 if(d.type==='4d:answer'){r[d.questionId]??={questionId:d.questionId,correct:d.correct,firstTry:d.firstTry,answer:d.answer};
 if(ack)e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:r[d.questionId]},'*');}
});</script><iframe style="width:100%;height:100vh" id="frame"></iframe>`;
(async()=>{
 const tariffs=(await import(pathToFileURL(path.join(ROOT,'tools/r4c-cevap-tarifi.mjs')).href)).default;
 const browser=await playwright.chromium.launch({channel:'msedge'}),pg=await browser.newPage({viewport:{width:1280,height:1000}}),errors=[];
 pg.on('pageerror',e=>errors.push(e.message));
 await pg.route('https://host.test/**',r=>r.fulfill({body:HOST,contentType:'text/html'}));
 await pg.route('https://activity.test/**',r=>{const f=path.join(ROOT,decodeURI(new URL(r.request().url()).pathname).slice(1));return r.fulfill(fs.existsSync(f)?{body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html; charset=utf-8':undefined}:{status:404,body:''})});
 await pg.route(/^https:\/\/(?!host\.test|activity\.test).*/,r=>r.fulfill({status:204,body:''}));
 await pg.goto('https://host.test');
 async function open(file,reset=true){await pg.evaluate(({file,reset})=>{if(reset){rows={};messages=[];ack=true;}const old=document.getElementById('frame'),f=old.cloneNode(false);old.replaceWith(f);f.src='https://activity.test/'+file+'?t='+Date.now();},{file,reset});
  await pg.waitForTimeout(150);let fr;for(let i=0;i<100;i++){fr=pg.frames().find(f=>f.url().includes('activity.test/'+file));if(fr)break;await pg.waitForTimeout(50)}
  await fr.waitForLoadState('load');await fr.locator('#answer-book [data-finish]:enabled').waitFor();return fr;
 }
 async function messages(type){return pg.evaluate(type=>window.messages.filter(x=>x.type===type),type)}
 async function finish(fr){await fr.locator('#answer-book [data-finish]').click();await fr.evaluate(()=>document.querySelector('#answer-book [data-finish]').dispatchEvent(new MouseEvent('click')));await pg.waitForTimeout(30)}
 for(const [file,t] of Object.entries(tariffs)){
  let fr=await open(file);await finish(fr);let fin=await messages('4d:activity-finished');assert.equal(fin.length,1);assert.equal(fin[0].correct,0);assert.equal(fin[0].total,t.soruSayisi);assert.equal((await messages('4d:answer')).length,0);if(file==='Trafik/temelkavramlar.html'){await fr.evaluate(()=>review());assert.equal(await fr.locator('.review-item').count(),0);}
  fr=await open(file);await t.baslat(fr);await t.cevapla(fr,2);await pg.waitForTimeout(50);await finish(fr);
  const answers=await messages('4d:answer');fin=await messages('4d:activity-finished');assert.equal(answers.length,2);assert.equal(fin.length,1);assert.equal(fin[0].correct,2);assert.equal(fin[0].wrong,t.soruSayisi-2);
  console.log('GEÇTİ · sıfır/iki cevapla erken bitiş, tek sonuç ve boşlar · '+file);
 }
 // Çözümü açılan yanlış cevap kesin, puanlanmaz ve kilitlidir.
 let fr=await open('Insanhaklari/cocukveyetiskinfarklar.html');
 const wrong=await fr.evaluate(()=>state.tasks[0].options.find(x=>x!==state.tasks[0].correct));await fr.locator('.option-btn').filter({hasText:wrong}).first().click();await fr.locator('#feedback-modal button').click();
 assert.equal((await messages('4d:answer'))[0].correct,false);assert.equal(await fr.locator('#main-area .option-btn:enabled').count(),0);
 fr=await open('Insanhaklari/hakozgurluksorumluluk.html');await fr.locator('[data-choice="1"]').click();assert.equal((await messages('4d:answer'))[0].correct,false);assert.equal(await fr.locator('#screen .option:enabled').count(),0);
 // Trafik ikinci şans ve geçme.
 fr=await open('Trafik/temelkavramlar.html');await fr.evaluate(()=>submitSimple(current(),'b'));assert.equal((await messages('4d:answer')).length,0);await fr.evaluate(()=>submitSimple(current(),'a'));let a=(await messages('4d:answer'))[0];assert.equal(a.correct,true);assert.equal(a.firstTry,false);
 await fr.locator('.nav .primary').click();await fr.getByText('Soruyu Geç',{exact:false}).click();assert.equal((await messages('4d:answer'))[1].correct,false);
 // Portal içinde prompt gerektirmeyen sınıflandırma; eşleştirmede yanlış deneme.
 fr=await open('Trafik/temelkavramlar.html');await fr.evaluate(()=>{state.currentIndex=5;render()});
 for(const [id,target] of [['alt','yapi'],['ust','yapi'],['yaya','alan'],['okul','alan']]){await fr.locator('[data-card="'+id+'"]').click();await fr.locator('[data-target="'+target+'"]').click();}
 assert.equal((await messages('4d:answer'))[0].questionId,'t06');
 await fr.evaluate(()=>{state.currentIndex=4;render();selectLeft(current(),'yaya',document.querySelector('.match-item'));selectRight(current(),'okul',document.querySelector('.match-item'))});assert.equal((await messages('4d:answer')).length,1);
 console.log('GEÇTİ · ilk yanlış, kilit, ikinci şans, geçme, portal sınıflandırma');
 // İki insan hakları ve Trafik havuzundaki bütün görevler: sonuç bağlantıları.
 for(const file of ['Insanhaklari/cocukveyetiskinfarklar.html','Insanhaklari/hakozgurluksorumluluk.html','Trafik/temelkavramlar.html']){
  fr=await open(file);
  await fr.evaluate(file=>{
   if(file.includes('cocuk'))for(let i=0;i<state.tasks.length;i++){state.currentIndex=i;const t=state.tasks[i];updateUI();if(t.type==='boss'){document.querySelectorAll('.boss-item').forEach((row,j)=>[...row.querySelectorAll('button')].find(b=>b.innerText===t.items[j].correct).click());checkBossAnswer()}else checkAnswer(t.correct,[...document.querySelectorAll('.option-btn')].find(b=>b.innerText===t.correct));}
   else if(file.includes('hakozgurluk'))for(let i=0;i<TASKS.length;i++){state.index=i;render();submit(current().answer,true);}
   else for(let i=0;i<state.tasks.length;i++){state.currentIndex=i;render();const t=current();t.result.attempts=1;markSuccess(t,typeof t.correctAnswer==='string'?t.correctAnswer:'exact');}
  },file);
  await pg.waitForTimeout(100);const answer=await messages('4d:answer'),fin=await messages('4d:activity-finished');assert.equal(answer.length,tariffs[file].soruSayisi);assert.equal(new Set(answer.map(x=>x.questionId)).size,answer.length);assert.equal(fin.length,1);assert.equal(fin[0].correct,answer.length);
  console.log('GEÇTİ · bütün görev bağlantıları · '+file+' · '+answer.length);
 }
 // Onay gelene kadar 5 saniyede yeniden; onaydan sonra durur.
 fr=await open('Insanhaklari/cocukveyetiskinfarklar.html');await pg.evaluate(()=>ack=false);await tariffs['Insanhaklari/cocukveyetiskinfarklar.html'].cevapla(fr,1);await pg.waitForTimeout(5200);assert.equal((await messages('4d:answer')).length,2);
 await pg.evaluate(()=>{ack=true;const d=messages.find(x=>x.type==='4d:answer');document.getElementById('frame').contentWindow.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,saved:rows[d.activityId][d.questionId]},'*')});await pg.waitForTimeout(5200);assert.equal((await messages('4d:answer')).length,2);
 console.log('GEÇTİ · 5 saniye yeniden gönderme / onayda durma');
 // Telefon görünümü: bitiş düğmesi görünür, yatay taşma yok.
 await pg.setViewportSize({width:390,height:844});
 for(const file of Object.keys(tariffs)){fr=await open(file);await fr.locator('#answer-book [data-finish]').waitFor({state:'visible'});await pg.waitForTimeout(300);await pg.screenshot({path:path.join(DIR,path.basename(file,'.html')+'-390.png')});const box=await fr.locator('#answer-book [data-finish]').boundingBox();assert.ok(box.y+box.height<=844,file+' bitiş düğmesi ekran dışında');const size=await fr.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(size.scroll<=size.w+1,file+' yatay taşma: '+JSON.stringify(size));}
 // Kodsuz: cevap ve bitiş üst pencereye/self'e mesaj göndermemeli.
 await pg.addInitScript(()=>{window.__posted=[];const fn=window.postMessage.bind(window);window.postMessage=(...a)=>{window.__posted.push(a[0]);return fn(...a)}});
 for(const [file,t] of Object.entries(tariffs)){await pg.goto('https://activity.test/'+file);await pg.locator('#answer-book').waitFor();await t.baslat(pg.mainFrame());await t.cevapla(pg.mainFrame(),1);await finish(pg.mainFrame());assert.equal(await pg.evaluate(()=>window.__posted.length),0,file+' kodsuz mesaj gönderdi');}
 assert.deepEqual(errors,[]);console.log('GEÇTİ · 6 kodsuz açılışta cevap/bitiş mesajı yok');console.log('GEÇTİ · JavaScript hatası yok · 6 mobil ekran');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
