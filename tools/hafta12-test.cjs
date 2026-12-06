const fs=require('fs'),path=require('path'),assert=require('assert');
let playwright;try{playwright=require('playwright')}catch{playwright=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'))}
const {chromium}=playwright;
for(const file of ['Sosyal/dogalbeseri.html','Insanhaklari/saygiyolu.html','Matematik/carpmatahmin.html']){
const o=JSON.parse(fs.readFileSync(file,'utf8').match(/const OYUN = ([\s\S]*?);\nconst RaporMotoru/)[1]);
assert.equal(new Set(o.maddeler.map(m=>m.id)).size,o.maddeler.length);
for(const m of o.maddeler){assert(/^[A-Za-z0-9_.:-]{1,60}$/.test(m.id));assert.equal(new Set([m.dogru,...m.yanlislar.map(y=>y[0])]).size,1+m.yanlislar.length)}
if(o.id==='mat-carpma-tahmin')for(const m of o.maddeler){
const parts=m.id.split('-'),a=+parts[1],b=+parts[2],r=Math.floor((a+5)/10)*10;
const expected=parts[0]==='carp'?a*b:parts[0]==='ters'?a:parts[0]==='tahmin'?r*b:parts[0]==='fark'?Math.abs(r*b-a*b):m.id==='hata-67-4'?70*4:m.id==='karma-900-1000'?900*1000:m.id==='yon-54-6'?'Tahmin '+(54*6-50*6)+' küçüktür.':'Tahmin '+(40*5-38*5)+' büyüktür.';
assert.equal(m.dogru,typeof expected==='number'?expected.toLocaleString('fr-FR').replace(/\u202f/g,' '):expected,m.id);
}
}
console.log('Sabit kimlikler, seçenek benzersizliği ve 20 matematik cevabı doğrulandı.');
(async()=>{
const root=process.cwd(),dir=path.join(root,'.tmp-hafta12');fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
const log=[];
for(const file of ['Sosyal/dogalbeseri.html','Insanhaklari/saygiyolu.html','Matematik/carpmatahmin.html']){
const name=path.basename(file,'.html');
for(const profile of ['dogru','yanilgili','kayitli','erken']){
console.log(file,profile);const page=await browser.newPage({viewport:{width:profile==='yanilgili'?390:1280,height:profile==='yanilgili'?844:900}});page.setDefaultTimeout(7000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
const src='file:///'+path.join(root,file).replaceAll('\\','/');
const harness=path.join(dir,'test-'+name+'.html');fs.writeFileSync(harness,`<!doctype html><meta charset="utf-8"><script>window.mesajlar=[];addEventListener('message',e=>{const d=e.data;mesajlar.push(d);if(d.type==='4d:ready'&&${JSON.stringify(profile)}==='kayitli')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:[{questionId:${JSON.stringify(name==='dogalbeseri'?'dag':name==='saygiyolu'?'soz':'carp-405-100')},correct:true,firstTry:true,answer:'Önceki cevap'}]},'*');if(d.type==='4d:answer')e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,locked:true,saved:d},'*')});</script><iframe style="width:100%;height:95vh;border:0" src="${src}"></iframe>`);
await page.goto('file:///'+harness.replaceAll('\\','/'));const frame=page.frames()[1];await frame.waitForSelector('#basla');
if(profile==='dogru')await frame.locator('body').screenshot({path:path.join(dir,name+'-baslik.png')});
await frame.locator('#basla').click();
if(profile==='erken'){
await frame.evaluate(()=>sec_(durum.sec.findIndex(x=>x[0]===durum.m.dogru)));
await frame.locator('#bitir').click();await frame.locator('#bitir').click();
assert.equal(await frame.locator('#karne').count(),1);
assert.equal((await page.evaluate(()=>mesajlar)).filter(m=>m.type==='4d:activity-finished').length,1);
log.push({file,profile,answers:1,finished:1});
}
else{
let n=0;while(await frame.locator('[data-i]').count()&&n++<30){
const data=await frame.evaluate(()=>({id:durum.m.id,correct:durum.sec.findIndex(x=>x[0]===durum.m.dogru),wrong:durum.sec.map((x,i)=>x[0]!==durum.m.dogru?i:-1).filter(x=>x>=0)}));
if(profile==='kayitli')assert.notEqual(data.id,name==='dogalbeseri'?'dag':name==='saygiyolu'?'soz':'carp-405-100');
if(n===1&&profile==='dogru')await frame.locator('body').screenshot({path:path.join(dir,name+'-soru.png')});
if(profile==='yanilgili'){await frame.locator('#ip').click();await frame.locator('[data-i="'+data.wrong[0]+'"]').click();if(n===1&&data.wrong.length>1){await frame.locator('[data-i="'+data.wrong[1]+'"]').click();}else await frame.locator('[data-i="'+data.correct+'"]').click();}
else await frame.locator('[data-i="'+data.correct+'"]').click();
if(n===1&&profile==='dogru')await frame.locator('body').screenshot({path:path.join(dir,name+'-geribildirim.png')});
assert(await frame.locator('[data-i]').evaluateAll(bs=>bs.every(b=>b.disabled)));
assert(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await frame.locator('#dev').click();
}
assert(n<30);await frame.waitForSelector('#karne');
await frame.locator('#bitir').click();const msgs=await page.evaluate(()=>mesajlar);const answers=msgs.filter(x=>x.type==='4d:answer'),finished=msgs.filter(x=>x.type==='4d:activity-finished');
const count=await frame.evaluate(()=>OYUN.maddeler.length);assert.equal(answers.length,profile==='kayitli'?count-1:count);assert.equal(new Set(answers.map(x=>x.questionId)).size,answers.length);assert(answers.every(a=>a.answer&&a.answer.length<=80));assert.equal(finished.length,1);assert.equal(finished[0].correct+finished[0].wrong,finished[0].total);assert(finished[0].firstTry<=finished[0].correct);
if(profile==='yanilgili'){assert(answers.every(a=>!a.firstTry));if(name==='carpmatahmin')assert.equal(answers[0].correct,false);}
if(profile==='dogru')await frame.locator('body').screenshot({path:path.join(dir,name+'-bitis.png')});
log.push({file,profile,answers:answers.length,finished:finished.length});
}
assert.deepEqual(errors,[]);await page.close();
}
}
await browser.close();fs.writeFileSync(path.join(dir,'test-sonuc.json'),JSON.stringify(log,null,2));console.log(JSON.stringify(log,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
