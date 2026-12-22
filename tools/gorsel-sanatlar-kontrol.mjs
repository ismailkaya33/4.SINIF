// Yerel, görünmez Edge ile baskı ve tahta taşma / görsel kontrolü.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {spawn} from 'node:child_process';
const root = path.resolve('Baski/Görsel Sanatlar');
const kroot = path.resolve('Baski/_Kaynaklar/Görsel Sanatlar'); // kaynak/ burada (karar 2026-12-22)
const browser = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ['--headless', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', '--user-data-dir=' + path.resolve('tmp/gorsel-sanatlar-edge'), 'about:blank'],
  {windowsHide: true, stdio: ['ignore', 'ignore', 'pipe']});
const endpoint = await new Promise((resolve, reject) => {
  let output = '';
  browser.stderr.on('data', c => { output += c; const m = output.match(/DevTools listening on (ws:\/\/[^\s]+)/); if(m) resolve(m[1]); });
  browser.on('error', reject);
});
const port = new URL(endpoint).port;
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method:'PUT'})).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, {once:true}));
let serial=0; const pending=new Map();
ws.addEventListener('message', e => {const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}});
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
const evaluate=async expression=>(await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})).result.value;
let html=''; const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html; charset=utf-8');r.end(html);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}`;
const reports=[];
try {
 const topics = process.argv[2] === 'meslek' ? ['Görsel Sanat Alanındaki Meslekler'] : ['Maskotumuzu Çiziyorum','Yer Şekilleri Manzaram','Görsel Sanat Alanındaki Meslekler'];
 for(const topic of topics) {
  for(const mode of (topic!=='Maskotumuzu Çiziyorum'?['paper','board','answer']:['paper','board'])) {
   const board=mode==='board';
   const file=board?path.join(root,topic,`${topic} (etkinlik - tahta).html`):path.join(kroot,topic,`kaynak/${topic} (etkinlik${mode==='answer'?' - cevap anahtarı':''}).html`);
   html=fs.readFileSync(file,'utf8');
   await call('Emulation.setDeviceMetricsOverride',{width:board?1600:794,height:board?1000:1123,deviceScaleFactor:1,mobile:false});
   await call('Page.navigate',{url:url+'/?kontrol='+Date.now()});
   await evaluate(`new Promise(resolve=>{function ready(){if(document.readyState==='complete'&&document.images.length){Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))).then(()=>document.fonts.ready).then(()=>resolve(true));}else setTimeout(ready,50)}ready()})`);
   const count=await evaluate(`document.querySelectorAll('${board?'.slide':'.page'}').length`);
   if(board) {
    const navigation = await evaluate(`(()=>{show(0);document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));const forward=index===1;document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}));const back=index===0;document.querySelector('#next').click();const next=index===1;document.querySelector('#prev').click();return forward&&back&&next&&index===0})()`);
    if(!navigation) throw Error('Tahta gezinme kontrolü başarısız');
   }
   for(let i=0;i<count;i++) {
    if(board) await evaluate(`show(${i});true`);
    else await evaluate(`document.documentElement.classList.add('preview');document.querySelectorAll('.page').forEach((p,i)=>p.classList.toggle('selected',i===${i}));true`);
    // Cevaplar açıkken de sığmalı; her düğmenin doğru metni açtığını doğrula.
    if(board) await evaluate(`(()=>{for(const b of document.querySelectorAll('.slide.active .answer')){b.click();if(b.textContent!==b.dataset.answer||!b.classList.contains('open'))throw Error('Cevap açılmadı')}return true})()`);
    const data=await evaluate(`(()=>{const p=document.querySelector('${board?'.slide.active':'.page.selected'}'),r=p.getBoundingClientRect();return {images:[...p.querySelectorAll('img')].length,broken:[...p.querySelectorAll('img')].filter(i=>!i.complete||!i.naturalWidth).length,overflow:[...p.querySelectorAll('*')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&(b.right>r.right+1||b.left<r.left-1||b.bottom>r.bottom+1)}).map(e=>e.tagName+':'+e.textContent.slice(0,60))}})()`);
    reports.push({topic,mode,page:i+1,...data});
    if(!board || [0,6,count-1].includes(i)) {
     const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
     fs.writeFileSync(path.join(kroot,topic,'kaynak',board?`tahta-kontrol-${i+1}.png`:mode==='answer'?'cevap-onizleme.png':`onizleme-${i+1}.png`),Buffer.from(shot.data,'base64'));
    }
   }
  }
 }
 fs.writeFileSync(process.argv[2]==='meslek'?path.join(kroot,topics[0],'kaynak','gorsel-kontrol.json'):path.join(root,'gorsel-kontrol.json'),JSON.stringify(reports,null,2));
 console.log(JSON.stringify(reports.filter(r=>r.broken||r.overflow.length),null,2));
 console.log(`${reports.length} ekran kontrol edildi.`);
 if(reports.some(r=>r.broken||r.overflow.length)) process.exitCode=1;
} finally {ws.close();server.close();browser.kill();}
