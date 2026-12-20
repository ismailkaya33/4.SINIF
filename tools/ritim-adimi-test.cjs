const fs=require('fs'),assert=require('node:assert/strict'),path=require('path');let pw;try{pw=require('playwright')}catch{pw=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')}
(async()=>{const browser=await pw.chromium.launch({channel:'msedge',headless:true});const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('file:///'+path.resolve('Atolye/ritimadimi.html').replaceAll('\\','/'));const click=async id=>page.locator(id).dispatchEvent('click',{detail:0});
for(const size of [{width:1280,height:720},{width:768,height:1024}]){await page.setViewportSize(size);await click('#calLater');for(const tab of ['learn','echo','detect','compose']){await click('[data-tab='+tab+']');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);if(tab==='compose'){await click('#examples button:first-child');await page.locator('#melody').evaluate(e=>e.open=true);await page.waitForTimeout(100);assert.equal(await page.locator('#composeGrid select').count()>0,true);await click('#play');await click('#stop')}await page.screenshot({path:'kaynak/ritim-onizleme-'+size.width+'x'+size.height+'-'+tab+'.png',fullPage:true})}await click('#boardToggle');await page.locator('#canon').check();await click('#boardPlay');await click('#boardStop');await page.screenshot({path:'kaynak/ritim-onizleme-'+size.width+'x'+size.height+'-tahta.png',fullPage:true})}
await click('[data-tab=echo]');await page.locator('#tempo').fill('120');await page.locator('#tempo').dispatchEvent('input');
// Real audio-clock playback and pointer events, driven just ahead of each target.
await page.evaluate(()=>{echoPattern=['ta','ti','rest','ta'];pattern($('echoPattern'),echoPattern)});await click('#echoStart');await page.waitForFunction(()=>echo&&ctx.currentTime>=echo.start-.03,{},{timeout:15000});await page.evaluate(()=>new Promise(resolve=>{const targets=expected(echoPattern,echo.b),start=echo.start;let i=0;function f(){while(i<targets.length&&ctx.currentTime>=start+targets[i]){document.getElementById('hit').dispatchEvent(new PointerEvent('pointerdown',{button:0}));i++}if(i===targets.length)resolve();else requestAnimationFrame(f)}f()}));await page.waitForFunction(()=>!echo);assert.equal(await page.locator('#echoResults .green').count(),4);assert.equal(await page.locator('#echoResults .gray').count(),0);
await click('#echoStart');await page.waitForFunction(()=>echo&&ctx.currentTime>=echo.start-.03,{},{timeout:15000});await page.evaluate(()=>new Promise(resolve=>{const targets=expected(echoPattern,echo.b).slice(1),start=echo.start;let i=0;function f(){while(i<targets.length&&ctx.currentTime>=start+targets[i]){$('hit').dispatchEvent(new PointerEvent('pointerdown',{button:0}));i++}if(i===targets.length)resolve();else requestAnimationFrame(f)}f()}));await page.waitForFunction(()=>!echo);assert.equal(await page.locator('#echoResults .gray').count(),1);
await click('#echoNext');assert.equal(await page.locator('#echoResults .mark').count(),0);
await page.evaluate(()=>{for(let l=0;l<5;l++){detectLevel=l;for(const p of banks[l]){const a=alternatives(p);if(a.length!==2||a.some(q=>length(q)!==length(p)))throw Error('Çeldirici');}}detectLevel=0;newDetect();const r=grade(['ta','ti','rest','ta'],[.2,.5,.75,1.5,1.9],.5);if(!r.some(x=>x.kind==='yellow')||!r.some(x=>x.kind==='gray'))throw Error('Geri bildirim');});
await click('[data-tab=detect]');await page.locator('#direction').selectOption('read');for(let i=0;i<3;i++){await click('#detectOptions .option:nth-child('+(i+1)+') button:first-of-type')}await click('#detectOptions .option:first-child button:last-child');
await click('[data-tab=echo]');await click('#calOpen');assert.equal(await page.locator('#calibration').isVisible(),true);await click('#boardToggle');assert.equal(await page.locator('#calibration').isVisible(),false);await click('[data-tab=echo]');await click('#calStart');await page.waitForFunction(()=>cal&&ctx.currentTime>=cal.start-.03,{},{timeout:15000});await page.evaluate(()=>new Promise(resolve=>{let i=0;function f(){while(i<4&&ctx.currentTime>=cal.start+i*cal.b+.08){$('calHit').dispatchEvent(new PointerEvent('pointerdown',{button:0}));i++}if(i===4)resolve();else requestAnimationFrame(f)}f()}));await page.waitForFunction(()=>!cal);assert.equal(await page.evaluate(()=>calibrated&&delay>=.07&&delay<.15),true);
assert.equal(await page.locator('#calibration').isVisible(),false);
await click('[data-tab=learn]');assert.equal(await page.locator('#calibration').isVisible(),false);
await click('[data-tab=echo]');await click('#calOpen');assert.equal(await page.locator('#calibration').isVisible(),true);await click('#calLater');await click('[data-tab=compose]');assert.equal(await page.locator('#calibration').isVisible(),false);
// Twenty randomized draws per level, plus every bank pattern and the lone-sound edge case.
await page.evaluate(()=>{
 function check(p){const a=alternatives(p),all=[p,...a];if(a.length!==2||new Set(all.map(q=>q.join())).size!==3||all.some(q=>q.every(k=>k==='rest'))||a.some(q=>length(q)!==length(p)))throw Error('Sessiz veya yinelenen çeldirici')}
 for(let l=0;l<5;l++){detectLevel=l;for(let i=0;i<20;i++)check(banks[l][Math.floor(Math.random()*banks[l].length)]);banks[l].forEach(check)}
 detectLevel=0;check(['ta','rest','rest','rest']);newDetect();
});
// Replace a long symbol through the real controls; its own hold is free for this operation.
await click('#clear');await click('#palette button:nth-child(3)');await click('#composeGrid [data-beat="0"]');
await page.evaluate(()=>{$('composeStatus').textContent='yeniden seçiliyor'});await click('#composeGrid [data-beat="0"]');
assert.equal(await page.evaluate(()=>cells[0].k==='long'&&cells[1]==='hold'&&$('composeStatus').textContent.startsWith('ta-a eklendi')),true);
await page.locator('#melody').evaluate(e=>e.open=true);await page.waitForTimeout(100);
await page.locator('#composeGrid select').first().selectOption('5');
assert.deepEqual(await page.locator('#composeGrid [data-beat="0"]').evaluate(e=>[getComputedStyle(e).borderBottomWidth,getComputedStyle(e).borderBottomColor]),['7px','rgb(63, 115, 163)']);
assert.equal(await page.locator('#composeGrid select').first().evaluate(e=>getComputedStyle(e).borderColor),'rgb(63, 115, 163)');
// An explicit rest and an untouched slot must both accept a neighbouring long note.
await click('#clear');await click('#palette button:nth-child(4)');await click('#composeGrid [data-beat="1"]');await click('#palette button:nth-child(3)');await click('#composeGrid [data-beat="0"]');
assert.equal(await page.evaluate(()=>cells[0].k==='long'&&cells[1]==='hold'),true);
await click('#composeGrid [data-beat="3"]');assert.equal(await page.locator('#composeStatus').textContent(),'ta-a 2 vuruş sürer; aynı ölçüde yanında yer olmalı.');
await click('#clear');await click('#palette button:first-child');await click('#composeGrid [data-beat="1"]');await click('#palette button:nth-child(3)');await click('#composeGrid [data-beat="0"]');assert.equal(await page.evaluate(()=>cells[0]===null&&cells[1].k==='ta'),true);
// Native keyboard events with focus on either start or hit must yield exactly four taps.
await click('[data-tab=echo]');await page.evaluate(()=>{delay=0;echoPattern=['ta','ta','ta','ta'];pattern($('echoPattern'),echoPattern)});
for(const focus of ['#echoStart','#hit'])for(const key of ['Space','Enter']){
 await click('#echoStart');await page.locator(focus).focus();const originalStart=await page.evaluate(()=>echo.start);
 for(let i=0;i<4;i++){
  await page.waitForFunction(i=>echo&&ctx.currentTime>=echo.start+i*echo.b, i,{timeout:15000});
  await page.keyboard.press(key);
  // Explicitly exercise the native keyboard click guard as well as browser defaults.
  await page.locator(focus).dispatchEvent('click',{detail:0});
  assert.equal(await page.evaluate(()=>echo.start),originalStart);
  assert.equal(await page.evaluate(()=>echo.taps.length),i+1);
 }
 await page.waitForFunction(()=>!echo);assert.equal(await page.locator('#echoResults .green').count(),4);assert.equal(await page.locator('#echoResults .mark').count(),4);
}
// Silent Detective playback animates the pattern and beat lights, even after an answer.
await click('[data-tab=detect]');await page.locator('#direction').selectOption('listen');if(!await page.evaluate(()=>muted))await click('#sound');await click('#mystery');
await page.waitForFunction(()=>$('detectLights').querySelector('.active')&&$('detectTarget').querySelector('.active'));
assert.equal(await page.locator('#detectStatus').textContent(),'Ses kapalı: ışıkları izle');
const wrong=await page.evaluate(()=>detect.opts.findIndex(p=>p.join()!==detect.p.join()));await click('#detectOptions .option:nth-child('+(wrong+1)+') button:last-child');
assert.match(await page.locator('#detectStatus').textContent(),/^Doğru seçenek: [ABC]\. Hepsini yeniden dinleyip karşılaştırabilirsin\.$/);
await click('#detectOptions .option:first-child button:first-of-type');await page.waitForFunction(()=>$('option0').querySelector('.active')&&$('detectLights').querySelector('.active'));
await page.locator('#direction').selectOption('read');for(let i=0;i<3;i++)await click('#detectOptions .option:nth-child('+(i+1)+') button:first-of-type');
const right=await page.evaluate(()=>detect.opts.findIndex(p=>p.join()===detect.p.join()));await click('#detectOptions .option:nth-child('+(right+1)+') button:last-child');assert.match(await page.locator('#detectStatus').textContent(),/Aferin/);
await page.evaluate(()=>stop());await click('#sound');await click('[data-tab=echo]');await page.locator('#tempo').fill('80');await page.locator('#tempo').dispatchEvent('input');await click('#echoLevels button:last-child');assert.match(await page.locator('#echoStatus').textContent(),/Tempo hızlandı: 110/);
await click('#boardToggle');assert.equal(await page.locator('#boardA .tile small').count(),await page.locator('#boardA .tile').count());
const counts=await page.evaluate(()=>banks.map(b=>b.length));assert.ok(counts.every(n=>n>=8));assert.deepEqual(errors,[]);console.log(JSON.stringify({counts,errors,echo:'4 yeşil; atlanan vuruşta 1 gri',screenshots:10,corrections2:'sus üstüne ta-a; odaklı Boşluk ve Enter ile tek basış; sessiz Dedektif; yeniden dinleme; tahta hareketleri; tempo mesajı',corrections:'100 rastgele çeldirici + tüm havuzlar; ta-a yeniden yerleştirme; ayar görünürlüğü; nota şeridi'}));await browser.close()})().catch(e=>{console.error(e);process.exitCode=1});

