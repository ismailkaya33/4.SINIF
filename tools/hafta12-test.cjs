const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
let playwright;try{playwright=require('playwright')}catch{playwright=require(path.join(process.env.USERPROFILE,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'))}
const {chromium}=playwright;
// The portal keeps one answer per question. A pending answer may be sent again
// while the test iframe is waiting for the ACK, but the payload must not change.
function yanitlariDogrula(mesajlar,beklenen){
  const kayitlar=new Map();
  for(const cevap of mesajlar.filter(m=>m.type==='4d:answer')){
    assert.ok(cevap.answer&&cevap.answer.length<=80,cevap.questionId);
    if(kayitlar.has(cevap.questionId))assert.deepEqual(cevap,kayitlar.get(cevap.questionId));
    else kayitlar.set(cevap.questionId,cevap);
  }
  assert.deepEqual(new Set(kayitlar.keys()),new Set(beklenen));
  return [...kayitlar.values()];
}
for(const file of ['Sosyal/dogalbeseri.html','Insanhaklari/saygiyolu.html','Matematik/carpmatahmin.html']){
const oyun=fs.readFileSync(path.join(root,file),'utf8').match(/const OYUN\s*=\s*([\s\S]*?);\s*const RaporMotoru\b/);
assert.ok(oyun,file+': OYUN bulunamadı');
const o=JSON.parse(oyun[1]);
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
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'4d-hafta12-test-'));
let browser;
try {
browser=await chromium.launch({channel:'msedge',headless:true,args:['--allow-file-access-from-files']});
const log=[];
for(const file of ['Sosyal/dogalbeseri.html','Insanhaklari/saygiyolu.html','Matematik/carpmatahmin.html']){
const name=path.basename(file,'.html');
for(const profile of ['dogru','yanilgili','kayitli','erken']){
console.log(file,profile);const page=await browser.newPage({viewport:{width:profile==='yanilgili'?390:1280,height:profile==='yanilgili'?844:900},reducedMotion:'reduce'});page.setDefaultTimeout(7000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
const src=pathToFileURL(path.join(root,file)).href;
const harness=path.join(dir,'test-'+name+'.html');fs.writeFileSync(harness,`<!doctype html><meta charset="utf-8"><script>window.mesajlar=[];addEventListener('message',e=>{const d=e.data;mesajlar.push(d);if(d.type==='4d:ready'&&${JSON.stringify(profile)}==='kayitli')e.source.postMessage({type:'4d:saved-answers',activityId:d.activityId,answers:[{questionId:${JSON.stringify(name==='dogalbeseri'?'dag':name==='saygiyolu'?'soz':'carp-405-100')},correct:true,firstTry:true,answer:'Önceki cevap'}]},'*');if(d.type==='4d:answer')e.source.postMessage({type:'4d:answer-ack',activityId:d.activityId,questionId:d.questionId,locked:true,saved:d},'*')});</script><iframe style="width:100%;height:95vh;border:0" src="${src}"></iframe>`);
await page.goto(pathToFileURL(harness).href);const frame=await (await page.locator('iframe').elementHandle()).contentFrame();await frame.waitForSelector('#basla');
const kayitId=name==='dogalbeseri'?'dag':name==='saygiyolu'?'soz':'carp-405-100';
if(profile==='kayitli')await frame.waitForFunction(id=>Boolean(RaporMotoru.kayitli(id)),kayitId);
await frame.locator('#basla').click();
if(profile==='erken'){
const id=await frame.evaluate(()=>{const id=durum.m.id;sec_(durum.sec.findIndex(x=>x[0]===durum.m.dogru));return id});
await frame.waitForFunction(id=>Boolean(RaporMotoru.kayitli(id)),id);
await frame.locator('#bitir').click();await frame.locator('#bitir').click();
assert.equal(await frame.locator('#karne').count(),1);
await page.waitForFunction(()=>mesajlar.some(m=>m.type==='4d:activity-finished'));
const msgs=await page.evaluate(()=>mesajlar);
yanitlariDogrula(msgs,[id]);
assert.equal(msgs.filter(m=>m.type==='4d:activity-finished').length,1);
log.push({file,profile,answers:1,finished:1});
}
else{
let n=0;while(await frame.locator('[data-i]').count()&&n++<30){
const data=await frame.evaluate(()=>({id:durum.m.id,correct:durum.sec.findIndex(x=>x[0]===durum.m.dogru),wrong:durum.sec.map((x,i)=>x[0]!==durum.m.dogru?i:-1).filter(x=>x>=0)}));
if(profile==='kayitli')assert.notEqual(data.id,kayitId);
if(profile==='yanilgili'){await frame.locator('#ip').click();await frame.locator('[data-i="'+data.wrong[0]+'"]').click();if(n===1&&data.wrong.length>1){await frame.locator('[data-i="'+data.wrong[1]+'"]').click();}else await frame.locator('[data-i="'+data.correct+'"]').click();}
else await frame.locator('[data-i="'+data.correct+'"]').click();
// Portal onayi gelmeden bitirmek yersiz yeniden gonderimlere neden olabilir.
await frame.waitForFunction(id=>Boolean(RaporMotoru.kayitli(id)),data.id);
assert(await frame.locator('[data-i]').evaluateAll(bs=>bs.every(b=>b.disabled)));
assert(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await frame.locator('#dev').click();
}
assert(n<30);await frame.waitForSelector('#karne');
await frame.locator('#bitir').click();
await page.waitForFunction(()=>mesajlar.some(m=>m.type==='4d:activity-finished'));
const msgs=await page.evaluate(()=>mesajlar),finished=msgs.filter(x=>x.type==='4d:activity-finished');
const ids=await frame.evaluate(()=>OYUN.maddeler.map(m=>m.id));
const answers=yanitlariDogrula(msgs,profile==='kayitli'?ids.filter(id=>id!==kayitId):ids);
assert.equal(finished.length,1);assert.equal(finished[0].correct+finished[0].wrong,finished[0].total);assert(finished[0].firstTry<=finished[0].correct);
if(profile==='yanilgili'){assert(answers.every(a=>!a.firstTry));if(name==='carpmatahmin')assert.equal(answers[0].correct,false);}
log.push({file,profile,answers:answers.length,finished:finished.length});
}
assert.deepEqual(errors,[]);await page.close();
}
}
console.log(JSON.stringify(log,null,2));
} finally {
  try { await browser?.close(); }
  finally { fs.rmSync(dir,{recursive:true,force:true,maxRetries:3}); }
}
})().catch(e=>{console.error(e);process.exit(1)});
