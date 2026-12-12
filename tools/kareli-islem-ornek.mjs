#!/usr/bin/env node
// 4/D — Kareli işlem ÖRNEKLERİ (öğretmenin isteği 2026-12-12: "örnekleri hazırla sonra bakalım").
// Çıktı: Baski/ornekler/kareli-islem/tahta-ornek.html (akıllı tahta, adım adım) + kagit-ornek.html/.pdf (A4 öğrenci + cevap)
// Motor: tools/kareli-islem.js (tahta ve kâğıt aynı motoru kullanır). Baski/ GitHub'a gitmez.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { kurt, kurtBoy } from './gorsel-kutuphane.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(KOK, 'Baski', 'ornekler', 'kareli-islem');
fs.mkdirSync(OUT, { recursive: true });
const MOTOR = fs.readFileSync(path.join(KOK, 'tools', 'kareli-islem.js'), 'utf8');
const ctx = {}; vm.createContext(ctx); vm.runInContext(MOTOR, ctx);
const K = ctx.KareliIslem;

const ORNEK = [
  { tur: 'bolme', a: 852, b: 4, ad: '852 : 4', alt: 'Üç basamaklı ÷ bir basamaklı' },
  { tur: 'bolme', a: 3045, b: 5, ad: '3045 : 5', alt: 'Bölümde 0 olan' },
  { tur: 'bolme', a: 4321, b: 7, ad: '4321 : 7', alt: 'Kalanlı bölme' },
  { tur: 'bolme', a: 672, b: 24, ad: '672 : 24', alt: 'İki basamaklı bölen' },
  { tur: 'bolme', a: 987, b: 32, ad: '987 : 32', alt: 'İki basamaklı, kalanlı' },
  { tur: 'carpma', a: 347, b: 6, ad: '347 × 6', alt: 'Elde ile çarpma' },
  { tur: 'carpma', a: 47, b: 23, ad: '47 × 23', alt: 'İki basamaklı çarpan' },
];

// ---------------- TAHTA ----------------
const tahta = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kareli işlem — tahta örneği</title><style>
:root{--zemin:#f4f1ea;--kart:#fff;--ana:#2f6f9f;--vurgu:#e8590c;--yazi:#1b2430}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font-family:"Segoe UI",Arial,sans-serif;background:var(--zemin);color:var(--yazi);display:grid;grid-template-columns:250px 1fr;grid-template-rows:auto 1fr auto;height:100vh}
header{grid-column:1/3;display:flex;align-items:center;gap:16px;padding:10px 20px;background:var(--ana);color:#fff}
header h1{margin:0;font-size:26px;flex:1}
.mod{display:flex;background:rgba(255,255,255,.18);border-radius:999px;padding:4px}
.mod button{border:0;background:none;color:#fff;font-weight:600;font-size:19px;padding:8px 20px;border-radius:999px;cursor:pointer;font-family:inherit}
.mod button.secili{background:#fff;color:var(--ana)}
nav{padding:14px;overflow:auto;display:flex;flex-direction:column;gap:8px;border-right:2px solid #e3ddd0}
nav button{text-align:left;border:2px solid #e3ddd0;background:#fff;border-radius:14px;padding:10px 14px;cursor:pointer;font-family:inherit}
nav button b{display:block;font-size:24px}nav button small{color:#6b7480;font-size:14px}
nav button.secili{border-color:var(--ana);box-shadow:0 0 0 3px #2f6f9f33}
main{display:flex;align-items:center;justify-content:center;padding:18px;overflow:hidden}
.defter{background:var(--kart);border-radius:18px;box-shadow:0 6px 24px #0002;padding:22px 26px 22px 46px;position:relative}
.defter::before{content:"";position:absolute;left:28px;top:0;bottom:0;width:2px;background:#f1a3a3}
footer{grid-column:1/3;display:flex;align-items:center;gap:16px;padding:10px 20px;background:#fff;border-top:2px solid #e3ddd0}
.maskot{width:96px;flex:none}
.balon{flex:1;background:#fff8e6;border:2px solid #f2d27a;border-radius:18px;padding:14px 18px;font-size:26px;line-height:1.35;position:relative;min-height:76px}
.balon::before{content:"";position:absolute;left:-12px;top:26px;border:10px solid transparent;border-right-color:#f2d27a;border-left:0}
.dugme{display:flex;align-items:center;gap:10px}
.dugme button{border:0;border-radius:16px;font-weight:700;font-size:28px;font-family:inherit;padding:14px 22px;cursor:pointer;background:#e9eef3;color:var(--yazi)}
.dugme button.ileri{background:var(--vurgu);color:#fff;padding:14px 34px}
.dugme button:disabled{opacity:.35}
.sayac{font-size:18px;color:#6b7480;min-width:70px;text-align:center}
${K.CSS}
</style></head><body>
<header><div style="width:54px">${kurt('54')}</div><h1>Kareli Defter — Adım Adım Çözüm</h1>
<div class="mod"><button data-mod="alt" class="secili">Alt alta</button><button data-mod="yan">Yan yana</button></div></header>
<nav id="liste"></nav>
<main><div class="defter" id="defter"></div></main>
<footer><div class="maskot">${kurtBoy('96')}</div><div class="balon" id="balon"></div>
<div class="dugme"><button id="geri" title="Geri (←)">◀</button><span class="sayac" id="sayac"></span><button class="ileri" id="ileri" title="Sonraki adım (Boşluk / →)">İleri ▶</button><button id="hepsi" title="Hepsini göster (H)">Hepsi</button></div></footer>
<script>${MOTOR}</script>
<script>
const ORNEK=${JSON.stringify(ORNEK)};
let sec=0,mod='alt',adim=0,model;
const $=id=>document.getElementById(id);
function kur(){const o=ORNEK[sec];model=mod==='alt'?KareliIslem[o.tur](o.a,o.b):KareliIslem[o.tur+'YanYana'](o.a,o.b);adim=0;ciz();}
function ciz(){
  const m=$('defter').parentElement,W=m.clientWidth-110,H=m.clientHeight-70;
  const k=Math.max(28,Math.min(78,Math.floor(Math.min(W/(model.sutun+1),H/(model.satir+1)))));
  $('defter').style.setProperty('--k',k+'px');
  $('defter').innerHTML=KareliIslem.ciz(model,{adim});
  $('balon').textContent=model.adim[adim];
  $('sayac').textContent=(adim)+' / '+(model.adim.length-1);
  $('geri').disabled=adim===0;$('ileri').disabled=adim>=model.adim.length-1;
  document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('secili',i===sec));
}
$('liste').innerHTML=ORNEK.map((o,i)=>'<button data-i="'+i+'"><b>'+o.ad+'</b><small>'+o.alt+'</small></button>').join('');
$('liste').onclick=e=>{const b=e.target.closest('button');if(b){sec=+b.dataset.i;kur();}};
document.querySelector('.mod').onclick=e=>{const b=e.target.closest('button');if(!b)return;mod=b.dataset.mod;document.querySelectorAll('.mod button').forEach(x=>x.classList.toggle('secili',x===b));kur();};
$('ileri').onclick=()=>{if(adim<model.adim.length-1){adim++;ciz();}};
$('geri').onclick=()=>{if(adim>0){adim--;ciz();}};
$('hepsi').onclick=()=>{adim=model.adim.length-1;ciz();};
$('defter').onclick=()=>$('ileri').click();
addEventListener('keydown',e=>{if(e.key===' '||e.key==='ArrowRight'){e.preventDefault();$('ileri').click();}else if(e.key==='ArrowLeft')$('geri').click();else if(e.key==='h'||e.key==='H')$('hepsi').click();});
addEventListener('resize',ciz);
const q=new URLSearchParams(location.hash.slice(1));sec=+(q.get('ornek')||0);if(q.get('mod')==='yan'){mod='yan';document.querySelectorAll('.mod button').forEach(x=>x.classList.toggle('secili',x.dataset.mod==='yan'));}
kur();if(q.get('adim')){adim=Math.min(+q.get('adim'),model.adim.length-1);ciz();}
</script></body></html>`;
fs.writeFileSync(path.join(OUT, 'tahta-ornek.html'), tahta);

// ---------------- KÂĞIT (A4) ----------------
const SORU = [[852, 4], [3045, 5], [4321, 7], [672, 24], [987, 32], [756, 18]];
const kutu = (a, b, cevap) => {
  const m = K.bolme(a, b), bos = { ...m, satir: Math.max(m.satir, 9), sutun: 9 };
  return `<div class="soru"><div class="sb"><span class="no"></span>${a} : ${b} = ${cevap ? '<u>' + m.ozet.split('= ')[1] + '</u>' : '. . . . . .'}</div>
  ${K.ciz(bos, cevap ? {} : { adim: 0, vurgula: false })}</div>`;
};
const yanKutu = (a, b, cevap) => {
  const m = K.bolmeYanYana(a, b), bos = { ...m, satir: Math.max(m.satir, 6), sutun: 30 };
  return `<div class="soru genis"><div class="sb"><span class="no"></span>Yan yana çöz: ${a} : ${b} (sayıyı kolay bölünen parçalara ayır)</div>
  ${K.ciz(bos, cevap ? {} : { adim: 0, vurgula: false })}</div>`;
};
const sayfa = cevap => `<section class="a4">
<div class="ust"><div class="maskot">${kurt('64')}</div><div><h1>Bölme İşlemi — Kareli Defterde Çözelim${cevap ? ' <em>(Cevap anahtarı)</em>' : ''}</h1>
<p>İşlemleri alt alta, basamakları kareler içinde hizalayarak çöz. Her rakam bir kareye!</p></div>
${cevap ? '' : '<div class="ad">Ad Soyad: ..........................<br>Tarih: ....../....../......</div>'}</div>
<div class="gorsel-yer">Codex çizimi buraya gelecek (konuya ait siyah-beyaz resim: ör. kurt yavrusu 852 cevizi 4 sepete paylaştırıyor)</div>
<div class="izgara">${SORU.map(([a, b]) => kutu(a, b, cevap)).join('')}${yanKutu(852, 4, cevap)}</div>
</section>`;
const kagit = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Kareli işlem — kâğıt örneği</title><style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"Segoe UI",Arial,sans-serif;color:#111;background:#ddd}
.a4{width:210mm;height:297mm;padding:10mm 11mm;background:#fff;margin:0 auto 6mm;display:flex;flex-direction:column;gap:3.5mm;page-break-after:always;overflow:hidden}
.ust{display:flex;gap:4mm;align-items:center}.ust h1{margin:0;font-size:19pt}.ust h1 em{font-size:12pt;color:#555}.ust p{margin:1mm 0 0;font-size:11pt}
.maskot{width:17mm;flex:none}.ad{margin-left:auto;font-size:10pt;line-height:1.8;white-space:nowrap}
.gorsel-yer{border:1.5px dashed #999;border-radius:3mm;height:26mm;display:flex;align-items:center;justify-content:center;color:#777;font-size:10pt;text-align:center;padding:0 10mm}
.izgara{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm 4mm;--k:5.2mm;--kare-cizgi:#c4c4c4;--kyeni:#111;--kelde:#111;--kmur:#111;flex:1;align-content:start}
.soru{border:1.5px solid #222;border-radius:3mm;padding:2mm 2.5mm}.soru.genis{grid-column:1/4}
.sb{font-weight:700;font-size:12pt;margin-bottom:1.5mm}.sb u{text-decoration-thickness:2px}
.kareli{margin:0 auto}
.izgara{counter-reset:s}.no::before{counter-increment:s;content:counter(s) ") "}
${K.CSS}
</style></head><body>${sayfa(false)}${sayfa(true)}</body></html>`;
fs.writeFileSync(path.join(OUT, 'kagit-ornek.html'), kagit);

// PDF + önizleme görüntüleri (Edge headless)
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
if (EDGE && !process.argv.includes('--html-yalniz')) {
  const url = f => 'file:///' + path.join(OUT, f).replace(/\\/g, '/');
  const ed = a => execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--hide-scrollbars', ...a], { stdio: 'ignore' });
  ed([`--print-to-pdf=${path.join(OUT, 'kagit-ornek.pdf')}`, url('kagit-ornek.html')]);
  for (const [ad, h] of [['tahta-1', '#ornek=3&adim=5'], ['tahta-2', '#ornek=6&adim=9'], ['tahta-3', '#ornek=2&mod=yan&adim=4']])
    ed([`--screenshot=${path.join(OUT, ad + '.png')}`, '--window-size=1600,900', '--virtual-time-budget=1500', url('tahta-ornek.html') + h]);
  ed([`--screenshot=${path.join(OUT, 'kagit-1.png')}`, '--window-size=794,2270', url('kagit-ornek.html')]);
}
console.log('Hazır:', OUT);
