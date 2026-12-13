import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import http from 'node:http';
import {kurt,kurtBoy,kurtSvg} from './gorsel-kutuphane.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'Baski/Maskot');
const board=path.join(root,'Baski/Maskot/Maskotumuzu Çiziyorum (etkinlik - tahta).html');
fs.mkdirSync(out,{recursive:true});
fs.mkdirSync(path.dirname(board),{recursive:true});
const instructions=[
 'Başı için yuvarlağa benzer bir şekil çiz.',
 'Üstüne iki üçgen kulak ekle.',
 'Kulakların içine küçük üçgenler çiz.',
 'Alından burna inen şeridi ve iki göz dairesini çiz.',
 'Burnu, ağzı ve kaşlardaki iki noktayı ekle.',
 'Yanaklara tüy çizgileri çiz, başın üst kısmını gri boya.'
];
// All detailed paths and circles come directly from the shared mascot.
const parts=kurtSvg().match(/<(?:path|circle)\b[^>]*\/>/g);
const smooth='M22 34 C13 42 10 52 12 60 C12 69 19 74 24 76 C30 85 40 93 50 95 C60 93 70 85 76 76 C81 74 88 69 88 60 C90 52 87 42 78 34 C67 22 33 22 22 34 Z';
function step(n){
 const ink=(s,stage,fill='none')=>s.replace(/\s(?:fill|stroke|stroke-width)="[^"]*"/g,'').replace('/>',` fill="${fill}" stroke="${stage===n?'#111':'#b9b9b9'}" stroke-width="${stage===n?3:1}"/>`);
 const p=(i,s,f)=>ink(parts[i],s,f);
 let a='';
 if(n>=2)a+=p(0,2,n===6?'#9a9a9a':'none')+p(1,2,n===6?'#9a9a9a':'none');
 if(n>=3)a+=p(2,3)+p(3,3);
 a+=n===6?p(4,1,'white'):ink(`<path d="${smooth}"/>`,1,'white');
 // Ear interiors sit behind the head, as in the reference.
 if(n===6)a+=parts[5];
 if(n>=4)a+=p(6,4,'white');
 if(n>=5)a+=p(7,5,'white')+p(8,5,'white');
 if(n>=4)a+=p(9,4,n===6?'#777':'none')+p(10,4,n===6?'#777':'none');
 if(n>=5)a+=parts[11]+parts[12]+p(13,5,n===5?'#111':'#b9b9b9')+p(14,5);
 if(n===6)a+='<path d="M12 60 L4 64 L13 69 L8 76 L24 76 M76 76 L92 76 L87 69 L96 64 L88 60" fill="none" stroke="#111" stroke-width="3"/>';
 return `<svg viewBox="0 0 100 100" role="img" aria-label="${n}. çizim adımı" stroke-linejoin="round" stroke-linecap="round">${a}</svg>`;
}
const qs=[
 ['Kurt yavrumuzun tüyleri, pamuk ______ yumuşak.','gibi'],
 ['Kurt yavrusu, kaplumbağadan ______ hızlıdır.','daha'],
 ['Oyuncak da kalem de 15 cm: Oyuncak, kalem ______ uzundur.','kadar'],
 ['Üç oyuncağın ______ yumuşağı, kurt yavrumuzun oyuncağıdır.','en']
];
const css=`@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0}body{background:#ddd;color:#111;font:11pt/1.35 "Segoe UI",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{width:210mm;height:297mm;padding:8mm;display:flex;flex-direction:column;gap:3mm;background:white;margin:0 auto 8px;break-after:page}.page:last-child{break-after:auto}header{border:1.4px solid #111;border-radius:2.5mm;padding:2.5mm;display:flex;align-items:center;gap:3mm}header>div:first-child{flex:1}header small{font-size:9pt;color:#444}h1{font-size:17pt;line-height:1.15;margin:1mm 0}header .mascot{width:17mm;height:17mm;filter:grayscale(1)}.identity{display:flex;justify-content:space-between;font-size:10pt;padding:1mm 0}.intro{margin:0;font-size:10.5pt}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm}.card{border:1px solid #777;border-radius:2mm;padding:2mm;display:flex;flex-direction:column;align-items:center;height:61mm}.card p{font-size:9pt;line-height:1.25;margin:0;align-self:stretch;height:15mm}.badge{display:inline-grid;place-items:center;background:#111;color:white;width:5mm;height:5mm;border-radius:50%;font-weight:700;margin-right:1mm}.card svg{width:39mm;height:39mm}.draw{flex:1;border:1.5px solid #555;border-radius:2mm;padding:3mm;font-size:10pt;color:#555}.footer{border-top:1px solid #aaa;padding-top:2mm;display:flex;justify-content:space-between;font-size:8.5pt}.block{border:1px solid #888;border-radius:2mm;padding:3mm}h2{font-size:12pt;margin:0 0 2mm}.bio{display:flex;gap:5mm;align-items:center;min-height:67mm}.bio .portrait{width:45mm;flex:none}.bio p{margin:0;line-height:1.6}.line{height:12mm;border-bottom:1px dotted #666;display:flex;align-items:center;gap:2mm}.line span{flex:1}.questions{flex:1}.questions p{margin:3mm 0 5mm;line-height:1.6}.wordbank{border:1px dashed #888;padding:2mm;text-align:center;margin-bottom:3mm;font-weight:600}.names .line{height:12mm}@media print{body{background:white}.page{margin:0}}html.preview body{background:white}html.preview .page{margin:0}html.preview .page:not(.selected){display:none}`;
const header=(title)=>`<header><div><small>MASKOT ETKİNLİĞİ</small><h1>${title}</h1></div><div class="mascot">${kurt()}</div></header>`;
const foot=n=>`<footer class="footer"><span>Bu sayfa benim için: ☐ kolaydı / ☐ biraz zordu / ☐ zordu</span><span>${n} / 2</span></footer>`;
const page1=`<section class="page">${header('Adım Adım Maskotumuzu Çiziyorum')}<div class="identity"><span>Ad Soyad: ........................................................</span><span>No: ........ &nbsp; Tarih: .... / .... / ........</span></div><p class="intro">Kurt yavrumuzu basit şekillerle adım adım çizelim. Her adımda yalnız <b>KALIN</b> çizilen yeni çizgileri ekle.</p><div class="grid">${instructions.map((s,i)=>`<div class="card"><p><span class="badge">${i+1}</span>${s}</p>${step(i+1)}</div>`).join('')}</div><div class="draw">Burada sen çiz!</div>${foot(1)}</section>`;
const page2=`<section class="page">${header('Maskotumuzu Tanıyalım')}<div class="block bio"><div class="portrait">${kurtBoy()}</div><div><h2>Küçük bir kurt yavrusu</h2><p>Kurtlar sürü hâlinde yaşar. Kurt yavruları inde doğar. Kurtların koku alma duyuları çok gelişmiştir. İşitme duyuları da çok güçlüdür. Kurtlar uluyarak haberleşir.</p></div></div><div class="block"><h2>Maskotumuzu anlat</h2>${['Kulakları','Gözleri','Tüyleri'].map(x=>`<div class="line">${x} <span></span></div>`).join('')}</div><div class="block questions"><h2>Karşılaştır</h2><div class="wordbank">daha · en · kadar · gibi</div><small>Her sözcüğü bir kez kullanarak cümleleri tamamla.</small>${qs.map(([q],i)=>`<p><b>${i+1}.</b> ${q}</p>`).join('')}</div><div class="block names"><h2>Maskotumuza bir ad önerelim</h2><div class="line">Önerdiğim ad: <span></span></div><div class="line">Neden bu adı seçtin? <span></span></div></div>${foot(2)}</section>`;
const wrap=(title,body,extra='')=>`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}</style>${extra}</head><body>${body}</body></html>`;
const student=wrap('Maskotumuzu Çiziyorum',page1+page2)+`<script>const n=Number(new URLSearchParams(location.search).get('sayfa'));if(n){document.documentElement.classList.add('preview');document.querySelectorAll('.page')[n-1]?.classList.add('selected')}</script>`;
const answer=wrap('Karşılaştır · Cevap Anahtarı',`<section class="page"><header><div><small>CEVAP ANAHTARI · 2. SAYFA</small><h1>Maskotumuzu Çiziyorum</h1></div></header><div class="block"><h2>Karşılaştır</h2>${qs.map(([q,a],i)=>`<p>${i+1}. ${q.replace('______',`<b><u>${a}</u></b>`)}</p>`).join('')}</div></section>`);
fs.writeFileSync(path.join(out,'maskotumuzu-ciziyorum.html'),student);
const slides=[`<div class="cover">${kurtBoy()}<div><small>Birlikte çizelim, birlikte tanıyalım</small><h1>Maskotumuzu<br>Çiziyorum</h1><p>Başlamak için sağ oka dokun.</p></div></div>`,...instructions.map((s,i)=>`<h2>Adım ${i+1} / 6</h2><div class="bigsvg">${step(i+1)}</div><p>${s}</p><small>İnce gri: önceki çizgiler · Kalın siyah: yeni çizgiler</small>`),`<h1>Şimdi sen çiz!</h1><p>Kurt yavrumuzu kendi kâğıdına çiz.<br>Altı adımı sırayla uygula.</p>`,...qs.map(([q,a],i)=>`<h2>Karşılaştır · ${i+1} / 4</h2><small>Her sözcüğü bir kez kullan: daha · en · kadar · gibi</small><p class="question">${q.replace('______',`<button class="answer" data-answer="${a}" aria-label="Cevabı göster">?</button>`)}</p><small>Cevabı açmak için soru işaretine dokun.</small>`)];
fs.writeFileSync(board,`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Maskotumuzu Çiziyorum · Tahta</title><style>*{box-sizing:border-box}body{margin:0;background:#f6f4ef;color:#1f2a44;font-family:"Segoe UI",Arial,sans-serif;overflow:hidden}.slide{height:88dvh;padding:3vh 5vw;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.5vh;text-align:center}.slide.active{display:flex}h1{font-size:7vh;line-height:1.12;margin:0}h2{font-size:4vh;margin:0}p{font-size:4.4vh;margin:1vh 0}small{font-size:2.5vh;color:#536079}.bigsvg{height:52vh}.bigsvg svg{height:100%;width:auto}.cover{display:flex;align-items:center;gap:5vw;text-align:left}.cover img{height:64vh!important;width:auto!important;mix-blend-mode:multiply}.question{font-size:5.6vh;line-height:1.7;max-width:88vw}button{font:inherit;cursor:pointer;border:0;border-radius:1.5vh;background:#2a9d8f;color:white;padding:1vh 2vw;font-weight:700}button:focus-visible{outline:4px solid #db9b00}.answer{min-width:4em;background:#dce8eb;color:#1f2a44;border:2px dashed #6b7690}.answer.open{background:#def4e9;color:#126c4b}nav{height:12dvh;display:flex;align-items:center;justify-content:center;gap:3vw;font-size:2.8vh}#count{min-width:7em;text-align:center}</style>${slides.map((s,i)=>`<section class="slide${i===0?' active':''}">${s}</section>`).join('')}<nav><button id="prev" aria-label="Önceki ekran">← Geri</button><span id="count" aria-live="polite"></span><button id="next" aria-label="Sonraki ekran">İleri →</button><button id="full">Tam ekran</button></nav><script>let index=0;const slides=[...document.querySelectorAll('.slide')];function show(n){index=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>s.classList.toggle('active',i===index));document.querySelector('#count').textContent=(index+1)+' / '+slides.length;document.querySelector('#prev').disabled=index===0;document.querySelector('#next').disabled=index===slides.length-1}document.querySelector('#prev').onclick=()=>show(index-1);document.querySelector('#next').onclick=()=>show(index+1);document.querySelector('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.querySelectorAll('.answer').forEach(b=>b.onclick=()=>{b.textContent=b.dataset.answer;b.classList.add('open');b.setAttribute('aria-label','Cevap: '+b.dataset.answer)});document.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}});let x;document.addEventListener('touchstart',e=>x=e.changedTouches[0].clientX,{passive:true});document.addEventListener('touchend',e=>{if(x!==undefined&&Math.abs(e.changedTouches[0].clientX-x)>70)show(index+(e.changedTouches[0].clientX<x?1:-1));x=undefined},{passive:true});show(0)</script></html>`);
const edge='C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(req.url.startsWith('/answer')?answer:student)});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}`;
async function run(args){await new Promise((resolve,reject)=>{const child=spawn(edge,['--headless','--disable-gpu','--no-pdf-header-footer','--no-first-run','--no-sandbox','--disable-crash-reporter',...args],{stdio:'ignore'});child.on('error',reject);child.on('exit',code=>code===0?resolve():reject(Error('Edge: '+code)))})}
try{
 await run([`--print-to-pdf=${path.join(out,'maskotumuzu-ciziyorum.pdf')}`,url]);
 await run([`--print-to-pdf=${path.join(out,'maskotumuzu-ciziyorum-cevap.pdf')}`,url+'/answer']);
 for(let n=1;n<=2;n++)await run(['--window-size=794,1123','--hide-scrollbars',`--screenshot=${path.join(out,`onizleme-${n}.png`)}`,url+`/?sayfa=${n}`]);
 for(const name of ['maskotumuzu-ciziyorum.pdf','maskotumuzu-ciziyorum-cevap.pdf']){
  const pdf=fs.readFileSync(path.join(out,name)).toString('latin1');
  console.log(name+': '+[...pdf.matchAll(/\/Type\s*\/Page\b/g)].length+' sayfa');
 }
}finally{server.close()}


