// Görsel Sanatlar baskı etkinlikleri (yalnız Baski/, portala gitmez).
//   node tools/gorsel-sanatlar-yap.mjs            → ikisi de
//   node tools/gorsel-sanatlar-yap.mjs maskot     → Maskotumuzu Çiziyorum (portaldaki kurt, 2026-12-13)
//   node tools/gorsel-sanatlar-yap.mjs yer        → Yer Şekilleri Manzaram (Sosyal Bilgiler ile ortak)
// Çıktı: Baski/Görsel Sanatlar/<Konu>/<Başlık> (etkinlik).pdf, (etkinlik - tahta).html, cevap anahtarı; HTML kaynağı ve önizleme kaynak/.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import http from 'node:http';
import {kurt} from './gorsel-kutuphane.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DERS = path.join(KOK, 'Baski', 'Görsel Sanatlar');
const png = ad => 'data:image/png;base64,' + fs.readFileSync(path.join(KOK, 'gorseller', 'maskot', ad + '.png')).toString('base64');
const KIYAFET = [['erkek-kapusonlu', 'Kapüşonlu'], ['kiz-tulum', 'Tulum'], ['erkek-kolej', 'Kolej ceketi'],
  ['kiz-yagmurluk', 'Yağmurluk'], ['erkek-yelek', 'Yelek'], ['kiz-kapusonlu', 'Fiyonk ve kapüşonlu']];

// ---------- Çizim motoru: her parça [etiket, öznitelik, adım, renk, baskı rengi, seçenek] ----------
// Adım çizimi: önceki adımlar ince gri, o adım kalın siyah; son adım renkli (tahta) ya da gri tonlu (kâğıt).
function ciz(parcalar, n, kip, {son, kalin, ince, cerceve = '#2b3445'}) {
  const koyu = f => f === '#111';
  return parcalar.filter(p => p[2] <= n).map(([tag, a, adim, renk, baski, sec = {}]) => {
    let fill, stroke, sw;
    if (n === son && kip !== 'cizgi') {
      fill = kip === 'renk' ? renk : baski; stroke = sec.cizgiRenk && kip === 'renk' ? sec.cizgiRenk : (kip === 'renk' ? cerceve : '#111'); sw = ince * 1.3;
    } else if (n === son || adim === n) {
      fill = koyu(renk) ? '#111' : 'white'; stroke = '#111'; sw = n === son ? ince * 1.3 : kalin;
    } else {
      fill = koyu(renk) ? '#cfcfcf' : 'white'; stroke = '#b3b3b3'; sw = ince;
    }
    if (sec.acik) fill = 'none';
    if (sec.bolge) { stroke = 'none'; if (n !== son || kip === 'cizgi') fill = 'none'; }
    if (sec.izsiz) { stroke = 'none'; if (adim < n && n !== son) fill = 'none'; }
    if (sec.genis && n === son && kip === 'renk') sw = sec.genis;
    return `<${tag} ${a} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }).join('');
}
const svg = (vb, ic, etiket) => `<svg viewBox="${vb}" role="img" aria-label="${etiket}" stroke-linejoin="round" stroke-linecap="round">${ic}</svg>`;
// Soldaki parçanın aynası (yalnız mutlak M/C/L/Z yollarında, viewBox genişliği 120).
const ayna = d => { let i = 0; return d.replace(/-?\d+(\.\d+)?/g, s => (i++ % 2 === 0 ? String(120 - Number(s)) : s)); };

// ---------- Kurt (portaldaki maskot: mavi-gri tüy, beyaz yüz, kocaman gözler) ----------
const R = {tuy: '#5f7896', kulak: '#efb3b9', dil: '#ef8a95', agiz: '#7b2c3a'};
const kulakL = 'M33 50 C28 34 28 18 33 7 C45 12 53 22 55 34 Z';
const icL = 'M37 41 C34 31 34 22 37 15 C44 19 48 25 50 33 Z';
const kasL = 'M37 45 C41 41 47 41 51 44';
const tuyL = 'M30 60 L36 62 M32 67 L38 68';
const KURT = [
  ['path', `d="${kulakL}"`, 2, R.tuy, '#9a9a9a'], ['path', `d="${ayna(kulakL)}"`, 2, R.tuy, '#9a9a9a'],
  ['path', `d="${icL}"`, 2, R.kulak, '#e4e4e4'], ['path', `d="${ayna(icL)}"`, 2, R.kulak, '#e4e4e4'],
  ['path', 'd="M60 30 C42 30 31 40 29 55 L18 63 L28 66 L21 75 L33 76 C39 86 49 92 60 92 C71 92 81 86 87 76 L99 75 L92 66 L102 63 L91 55 C89 40 78 30 60 30 Z"', 1, R.tuy, '#b4b4b4'],
  ['path', 'd="M53 33 L56 28 L59 33 L62 27 L65 33"', 6, 'none', 'none', {acik: true}],
  ['path', 'd="M60 55 C56 47 51 43 44 43 C36 43 31 50 32 60 C33 71 38 81 47 87 C51 89 55 90 60 90 C65 90 69 89 73 87 C82 81 87 71 88 60 C89 50 84 43 76 43 C69 43 64 47 60 55 Z"', 3, '#fff', '#fff'],
  ['path', `d="${tuyL}"`, 6, 'none', 'none', {acik: true}], ['path', `d="${ayna(tuyL)}"`, 6, 'none', 'none', {acik: true}],
  ['ellipse', 'cx="46" cy="58" rx="7.5" ry="9"', 4, '#fff', '#fff'], ['ellipse', 'cx="74" cy="58" rx="7.5" ry="9"', 4, '#fff', '#fff'],
  ['ellipse', 'cx="47" cy="59.5" rx="5.2" ry="6.4"', 4, '#111', '#111'], ['ellipse', 'cx="73" cy="59.5" rx="5.2" ry="6.4"', 4, '#111', '#111'],
  ['circle', 'cx="49" cy="56.5" r="2"', 4, '#fff', '#fff', {izsiz: true}], ['circle', 'cx="71" cy="56.5" r="2"', 4, '#fff', '#fff', {izsiz: true}],
  ['path', `d="${kasL}"`, 4, 'none', 'none', {acik: true}], ['path', `d="${ayna(kasL)}"`, 4, 'none', 'none', {acik: true}],
  ['path', 'd="M49 78 C53 88 67 88 71 78 C65 81 55 81 49 78 Z"', 5, R.agiz, '#555'],
  ['path', 'd="M54 83.5 C56 88 64 88 66 83.5 C62 82 58 82 54 83.5 Z"', 5, R.dil, '#d8d8d8', {izsiz: true}],
  ['path', 'd="M52 70 C52 66 68 66 68 70 C68 74 63 77 60 77 C57 77 52 74 52 70 Z"', 5, '#111', '#111'],
  ['ellipse', 'cx="57" cy="69" rx="2.2" ry="1.1"', 5, '#fff', '#fff', {izsiz: true}],
];
const kurtAdim = (n, kip = 'baski') => svg('8 2 104 94', ciz(KURT, n, kip, {son: 6, kalin: 2.8, ince: 1.1}), `${n}. çizim adımı`);
// Duygu çizimi için gözsüz, ağızsız boş kafa.
const bosKafa = () => svg('8 2 104 94', ciz(KURT.filter(p => p[2] <= 3), 6, 'cizgi', {son: 6, kalin: 2.8, ince: 1.1}), 'Boş kurt yüzü');
// Kıyafet tasarımı: el sallayan kurt, gövde boş.
function kalip() {
  const govde = '<path d="M33 150 C31 128 38 112 60 110 C82 112 89 128 87 150 L90 190 L30 190 Z" fill="white" stroke="#111" stroke-width="1.6"/>';
  const sol = '<path d="M38 118 C28 128 22 148 24 168 C25 175 34 175 35 168 C35 152 37 140 42 130" fill="white" stroke="#111" stroke-width="1.6"/>'
    + '<path d="M24 166 C22 174 26 179 30 179 C34 179 37 175 35 167" fill="#d0d0d0" stroke="#111" stroke-width="1.6"/>';
  const sag = '<path d="M80 120 C92 116 100 106 103 94 L112 97 C109 112 98 126 86 133" fill="white" stroke="#111" stroke-width="1.6"/>'
    + '<path d="M100 96 C95 90 95 80 99 76 L100 68 C101 65 104 65 105 68 L105 74 L107 65 C108 62 111 62 112 65 L111 74 L114 67 C115 64 118 65 118 68 L115 78 L118 74 C120 72 122 74 121 77 C119 84 116 92 112 97 Z" fill="#d0d0d0" stroke="#111" stroke-width="1.6"/>';
  const kafa = `<g transform="translate(14 22) scale(.77)">${ciz(KURT, 6, 'cizgi', {son: 6, kalin: 2.8, ince: 1.6})}</g>`;
  return svg('6 20 122 172', govde + sol + sag + kafa, 'Kıyafet tasarlanacak el sallayan kurt');
}

// ---------- Manzara (yan görünüş, 160 × 100) ----------
const Y = {kara: '#b7d98b', deniz: '#7cc1e4', dag: '#8b8fa3', tepe: '#8cc56a', plato: '#c9a46b', nehir: '#3d8fd1', tarla: '#e2c46f'};
const kiyi = 'M0 80 C10 79 18 81 24 80 C28 79 30 72 36 72 C42 72 44 79 48 80 C56 81 62 80 68 81 C72 82 74 88 78 94 C81 98 88 98 90 93 C92 88 94 82 100 81 C112 80 130 82 160 80';
const MANZARA = [
  ['path', 'd="M0 62 L160 62 L160 80 C130 82 112 80 100 81 C94 82 92 88 90 93 C88 98 81 98 78 94 C74 88 72 82 68 81 C62 80 56 81 48 80 C44 79 42 72 36 72 C30 72 28 79 24 80 C18 81 10 79 0 80 Z"', 1, Y.kara, '#fff', {bolge: true}],
  ['path', `d="${kiyi} L160 100 L0 100 Z"`, 1, Y.deniz, '#d9d9d9', {bolge: true}],
  ['path', `d="M0 62 L160 62 M${kiyi.slice(1)}"`, 1, 'none', 'none', {acik: true}],
  ['path', 'd="M8 62 L28 30 L36 38 L48 12 L60 32 L66 27 L80 62 Z"', 2, Y.dag, '#a3a3a3'],
  ['path', 'd="M43 21 L48 12 L53.5 22 L50.5 20 L48 24 L45.5 20 Z"', 2, '#fff', '#fff'],
  ['path', 'd="M110 62 L116 38 L150 38 L156 62 Z"', 3, Y.plato, '#c4c4c4'],
  ['path', 'd="M114.5 46 L151.5 46 M112.5 54 L153.5 54"', 3, 'none', 'none', {acik: true}],
  ['path', 'd="M80 62 C85 44 104 42 114 62 Z"', 3, Y.tepe, '#d2d2d2'],
  ['path', 'd="M70 40 L80 62 L86 49"', 4, 'none', 'none', {acik: true}],
  ['path', 'd="M80 62 C76 66 83 69 79 73 C75 77 70 76 66 81"', 4, 'none', 'none', {acik: true, cizgiRenk: Y.nehir, genis: 2.4}],
  ['path', 'd="M18 67 L44 67 L41 75 L12 75 Z M48 66 L64 66 L63 71 L46 71 Z M120 66 L146 66 L150 75 L123 75 Z"', 5, Y.tarla, '#e6e6e6'],
  ['path', 'd="M16 71 L42.5 71 M125 70.5 L148 70.5"', 5, 'none', 'none', {acik: true}],
  ['ellipse', 'cx="104" cy="70" rx="9" ry="3.2"', 5, Y.deniz, '#d9d9d9'],
  ['circle', 'cx="56" cy="76" r="2.2"', 5, '#4f9a45', '#bbbbbb'], ['circle', 'cx="92" cy="74" r="2.2"', 5, '#4f9a45', '#bbbbbb'],
  ['path', 'd="M126 93 C128 88 136 86 142 88 C147 90 146 95 140 96 C134 97 126 97 126 93 Z"', 6, Y.kara, '#fff'],
  ['path', 'd="M6 90 Q9 88 12 90 Q15 92 18 90 M44 95 Q47 93 50 95 Q53 97 56 95 M108 92 Q111 90 114 92 Q117 94 120 92 M148 96 Q151 94 154 96"', 6, 'none', 'none', {acik: true}],
];
const ETIKET = [['Dağ', 48, 9], ['Tepe', 97, 47], ['Plato', 133, 35], ['Vadi', 72, 44], ['Nehir', 64, 74], ['Ova', 30, 66],
  ['Göl', 104, 67], ['Koy', 36, 77], ['Yarımada', 84, 88], ['Ada', 136, 92]];
const manzaraAdim = (n, kip = 'baski', etiketli = false) => svg('0 4 160 96',
  ciz(MANZARA, n, kip, {son: 6, kalin: 2.1, ince: .8}) + (etiketli ? ETIKET.map(([t, x, y]) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="4.6" font-weight="700" fill="#1f2a44" stroke="white" stroke-width="1.6" paint-order="stroke">${t}</text>`).join('') : ''),
  `${n}. çizim adımı`);
// Siluetler (karışık sırada): cevap = ad.
const SILUET = [
  ['tepe', '<path d="M4 34 C14 14 46 14 56 34 Z"/>'],
  ['vadi', '<path d="M2 34 L2 8 L25 32 L35 32 L58 8 L58 34 Z"/>'],
  ['dağ', '<path d="M2 34 L18 14 L24 20 L32 4 L42 18 L48 14 L58 34 Z"/>'],
  ['ada', '<path d="M12 29 C16 16 42 14 48 29 Z"/><path d="M2 31 Q6 29 10 31 Q14 33 18 31 Q22 29 26 31 Q30 33 34 31 Q38 29 42 31 Q46 33 50 31 Q54 29 58 31 M8 36 Q12 34 16 36 M40 36 Q44 34 48 36" fill="none" stroke="#111" stroke-width="1.4"/>'],
  ['plato', '<path d="M4 34 L12 12 L48 12 L56 34 Z"/>'],
];
const siluet = s => svg('0 0 60 38', `<line x1="0" y1="34.5" x2="60" y2="34.5" stroke="#999" stroke-width=".8"/><g fill="#111">${s}</g>`, 'Yer şekli silueti');
// Hayal adası (kuşbakışı): 1 = koy, 2 = yarımada.
const ADA = 'M30 30 C50 12 90 10 112 22 C126 30 130 40 128 50 C138 52 152 54 151 62 C150 69 136 68 126 66 C122 76 112 86 96 88 C88 89 86 79 79 79 C72 79 70 89 62 90 C42 92 22 84 16 68 C10 54 16 40 30 30 Z';
const hayalAdasi = (cevap = false) => svg('0 0 160 100', `<path d="M0 0 H160 V100 H0 Z" fill="none"/>`
  + `<g stroke="#bbb" stroke-width=".7" fill="none">${[[8, 12], [140, 14], [10, 92], [136, 88], [150, 34], [4, 50]].map(([x, y]) => `<path d="M${x} ${y} q2.5 -1.6 5 0 q2.5 1.6 5 0"/>`).join('')}</g>`
  + `<path d="${ADA}" fill="white" stroke="#111" stroke-width="1.4"/>`
  + `<g font-size="5.5" font-weight="700" text-anchor="middle"><circle cx="79" cy="91" r="4" fill="white" stroke="#111"/><text x="79" y="93">1</text>`
  + `<circle cx="146" cy="72.5" r="4" fill="white" stroke="#111"/><text x="146" y="74.5">2</text></g>`
  + (cevap ? '<g font-size="5" font-weight="700" fill="#126c4b"><text x="62" y="99">koy</text><text x="133" y="80">yarımada</text></g>' : '')
  + '<g transform="translate(150 6)" font-size="4.5" font-weight="700" text-anchor="middle"><path d="M0 2 L-2.5 9 L0 7.5 L2.5 9 Z" fill="#111"/><text x="0" y="1">K</text></g>', 'Hayal adası haritası');

// ---------- Ortak sayfa kalıbı ----------
const css = `@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0}body{background:#ddd;color:#111;font:11pt/1.35 "Segoe UI",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:8mm;display:flex;flex-direction:column;gap:2.6mm;background:white;margin:0 auto 8px;break-after:page;overflow:hidden}.page:last-child{break-after:auto}
header{border:1.4px solid #111;border-radius:2.5mm;padding:2.2mm 3mm;display:flex;align-items:center;gap:3mm}header>div:first-child{flex:1}header small{font-size:9pt;color:#444;letter-spacing:.3px}h1{font-size:17pt;line-height:1.15;margin:.6mm 0}header .mascot{width:17mm;height:17mm}header .mascot img{width:100%;height:100%;object-fit:contain}.gri{filter:grayscale(1)}
.identity{display:flex;justify-content:space-between;font-size:10pt}.intro{margin:0;font-size:10.5pt}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4mm}.card{border:1px solid #777;border-radius:2mm;padding:2mm;display:flex;flex-direction:column;align-items:center}.card p{font-size:9pt;line-height:1.25;margin:0;align-self:stretch}
.badge{display:inline-grid;place-items:center;background:#111;color:white;width:5mm;height:5mm;border-radius:50%;font-weight:700;margin-right:1mm;font-size:8.5pt}
.draw{flex:1;border:1.5px solid #555;border-radius:2mm;padding:2.5mm 3mm;font-size:10pt;color:#555}.footer{border-top:1px solid #aaa;padding-top:1.6mm;display:flex;justify-content:space-between;font-size:8.5pt}
.block{border:1px solid #888;border-radius:2mm;padding:2.6mm 3mm}h2{font-size:12pt;margin:0 0 1.6mm;display:flex;align-items:center;gap:2mm}h2 .badge{width:6mm;height:6mm}.not{font-size:9.5pt;margin:0 0 1.5mm;color:#333}
.line{height:9mm;border-bottom:1px dotted #666;display:flex;align-items:flex-end;gap:2mm;padding-bottom:.6mm;font-size:10pt}.line span{flex:1}.page svg{display:block;width:100%;height:100%}
@media print{body{background:white}.page{margin:0}}html.preview body{background:white}html.preview .page{margin:0}html.preview .page:not(.selected){display:none}`;
const baslik = (ust, t, maskot) => `<header><div><small>${ust}</small><h1>${t}</h1></div><div class="mascot">${maskot}</div></header>`;
const kimlik = '<div class="identity"><span>Ad Soyad: ........................................................</span><span>No: ........ &nbsp; Tarih: .... / .... / ........</span></div>';
const alt = (n, top) => `<footer class="footer"><span>Bu sayfa benim için: ☐ kolaydı / ☐ biraz zordu / ☐ zordu</span><span>${n} / ${top}</span></footer>`;
const belge = (t, govde, ek = '') => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><style>${css}${ek}</style></head><body>${govde}<script>const n=Number(new URLSearchParams(location.search).get('sayfa'));if(n){document.documentElement.classList.add('preview');document.querySelectorAll('.page')[n-1]?.classList.add('selected')}</script></body></html>`;

// Tahta: tam ekran slaytlar, ok tuşu/kaydırma; ? düğmesi cevabı açar.
function tahta(t, slaytlar) {
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Tahta</title><style>*{box-sizing:border-box}body{margin:0;background:#f6f4ef;color:#1f2a44;font-family:"Segoe UI",Arial,sans-serif;overflow:hidden}
.slide{height:88dvh;padding:3vh 5vw;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.6vh;text-align:center}.slide.active{display:flex}h1{font-size:7vh;line-height:1.12;margin:0}h2{font-size:4.2vh;margin:0}p{font-size:4.2vh;margin:.6vh 0;max-width:90vw}small{font-size:2.5vh;color:#536079}
.big{height:54vh;max-width:92vw}.big svg{height:100%;width:100%}.cover{display:flex;align-items:center;gap:5vw;text-align:left}.cover img{height:62vh}.cover .big{height:58vh;width:58vw}
.kiyafet{display:grid;grid-template-columns:repeat(3,1fr);gap:2vh 3vw}.kiyafet figure{margin:0}.kiyafet img{height:24vh}.kiyafet figcaption{font-size:2.8vh;font-weight:600}
.kafalar{display:flex;gap:3vw}.kafalar figure{margin:0;background:white;border-radius:2vh;padding:1.5vh}.kafalar svg{height:30vh;width:30vh}.kafalar figcaption{font-size:3.4vh;font-weight:700}
.silu{display:grid;grid-template-columns:repeat(5,1fr);gap:2vw}.silu figure{margin:0;background:white;border-radius:2vh;padding:1.5vh}.silu svg{width:100%;height:20vh}.silu b,.silu .answer{font-size:3.4vh}
.yan{display:flex;gap:4vw;align-items:center;text-align:left}.yan .big{width:52vw;height:56vh}.yan ol{font-size:3.4vh;line-height:1.5;max-width:36vw;margin:0}
button{font:inherit;cursor:pointer;border:0;border-radius:1.5vh;background:#2a9d8f;color:white;padding:1vh 2vw;font-weight:700}button:focus-visible{outline:4px solid #db9b00}.answer{min-width:4em;background:#dce8eb;color:#1f2a44;border:2px dashed #6b7690}.answer.open{background:#def4e9;color:#126c4b}
nav{height:12dvh;display:flex;align-items:center;justify-content:center;gap:3vw;font-size:2.8vh}#count{min-width:7em;text-align:center}</style></head><body>
${slaytlar.map((s, i) => `<section class="slide${i === 0 ? ' active' : ''}">${s}</section>`).join('')}
<nav><button id="prev" aria-label="Önceki ekran">← Geri</button><span id="count" aria-live="polite"></span><button id="next" aria-label="Sonraki ekran">İleri →</button><button id="full">Tam ekran</button></nav>
<script>let index=0;const slides=[...document.querySelectorAll('.slide')];function show(n){index=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>s.classList.toggle('active',i===index));document.querySelector('#count').textContent=(index+1)+' / '+slides.length;document.querySelector('#prev').disabled=index===0;document.querySelector('#next').disabled=index===slides.length-1}
document.querySelector('#prev').onclick=()=>show(index-1);document.querySelector('#next').onclick=()=>show(index+1);document.querySelector('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.querySelectorAll('.answer').forEach(b=>b.onclick=()=>{b.textContent=b.dataset.answer;b.classList.add('open');b.setAttribute('aria-label','Cevap: '+b.dataset.answer)});
document.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}});let x;document.addEventListener('touchstart',e=>x=e.changedTouches[0].clientX,{passive:true});document.addEventListener('touchend',e=>{if(x!==undefined&&Math.abs(e.changedTouches[0].clientX-x)>70)show(index+(e.changedTouches[0].clientX<x?1:-1));x=undefined},{passive:true});show(0)</script></body></html>`;
}
const cevapBtn = c => `<button class="answer" data-answer="${c}" aria-label="Cevabı göster">?</button>`;

// ---------- 1) Maskotumuzu Çiziyorum ----------
function maskot() {
  const adimlar = [
    'Baş için geniş bir yuvarlak çiz. Yanaklara sivri tüy uçları ekle.',
    'Başın üstüne iki sivri kulak, içlerine küçük kulaklar çiz.',
    'Yüzün ortasına kalbe benzeyen beyaz yüz bölgesini çiz.',
    'Kocaman iki göz çiz. Göz bebeklerini kara, ışık noktalarını beyaz bırak. Kaşları ekle.',
    'Yuvarlak burnu, gülen ağzı ve dili çiz.',
    'Başın üstüne ve yanaklara tüy çizgileri ekle. Gri yerleri mavi-griye boya.',
  ];
  const basMaskot = `<img class="gri" src="${png('erkek-kapusonlu')}" alt="">`;
  const s1 = `<section class="page">${baslik('GÖRSEL SANATLAR · MASKOT ETKİNLİĞİ', 'Adım Adım Maskotumuzu Çiziyorum', basMaskot)}${kimlik}
<p class="intro">Portaldaki kurt yavrumuzu basit şekillerle çizelim. Her adımda yalnız <b>KALIN</b> çizilen yeni çizgileri ekle; gri çizgiler önceki adımlardır.</p>
<div class="grid">${adimlar.map((s, i) => `<div class="card" style="height:62mm"><p style="height:15mm"><span class="badge">${i + 1}</span>${s}</p><div style="width:44mm;height:40mm">${kurtAdim(i + 1)}</div></div>`).join('')}</div>
<div class="draw">Burada sen çiz! <small>(İpucu: Önce hafif çiz, beğenince üzerinden kalın geç.)</small></div>${alt(1, 2)}</section>`;
  const duygu = ['Mutlu', 'Şaşkın', 'Uykulu', 'Sen seç: .........'];
  const s2 = `<section class="page">${baslik('GÖRSEL SANATLAR · MASKOT ETKİNLİĞİ', 'Maskotumuz Moda Tasarımcısı', basMaskot)}
<div class="block" style="display:flex;gap:4mm">
 <div style="width:72mm;flex:none"><h2><span class="badge">1</span>Kıyafetini tasarla</h2><p class="not">Portalda kurdunu kendin seçiyorsun. Şimdi ona yeni bir kıyafet çiz ve boya.</p><div style="height:96mm">${kalip()}</div></div>
 <div style="flex:1;display:flex;flex-direction:column;gap:2mm"><p class="not" style="margin:0"><b>Portaldaki kıyafetler</b> (fikir alabilirsin, aynısını çizme):</p>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.5mm">${KIYAFET.map(([a, t]) => `<figure style="margin:0;text-align:center"><img class="gri" src="${png(a)}" alt="" style="width:100%;height:21mm;object-fit:contain"><figcaption style="font-size:8pt">${t}</figcaption></figure>`).join('')}</div>
  <p class="not" style="margin:1mm 0 0">Kıyafetinde neler var? İşaretle:</p>
  <div style="font-size:9.5pt;line-height:1.6;columns:2">☐ çizgili desen<br>☐ puantiyeli desen<br>☐ kareli desen<br>☐ cep<br>☐ düğme / fermuar<br>☐ şapka<br>☐ atkı / fiyonk<br>☐ ................</div>
  <div class="line">Kıyafetimin adı: <span></span></div><div class="line">Kullandığım renkler: <span></span></div><div class="line">Kurdum bu kıyafetle nereye gider? <span></span></div>
 </div></div>
<div class="block"><h2><span class="badge">2</span>Duygularını çiz</h2><p class="not">Yalnız gözleri, kaşları ve ağzı değiştirerek her yüze bir duygu ver.</p>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;text-align:center">${duygu.map(d => `<figure style="margin:0"><div style="height:30mm">${bosKafa()}</div><figcaption style="font-size:10pt;font-weight:600">${d}</figcaption></figure>`).join('')}</div></div>
<div class="block" style="flex:1;display:flex;flex-direction:column"><h2><span class="badge">3</span>Mini çizgi roman: Maskotumuzun okulda bir günü</h2><p class="not">Üç kareye sırayla çiz. Konuşma balonlarına kısa cümleler yaz.</p>
 <div style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">${['Sabah', 'Teneffüs', 'Eve dönüş'].map(k => `<div style="border:1.4px solid #111;border-radius:1.5mm;position:relative;padding:1.5mm"><small style="font-weight:700">${k}</small><svg viewBox="0 0 60 24" style="position:absolute;right:2mm;top:5mm;width:34mm;height:14mm" aria-hidden="true"><path d="M4 2 H56 Q58 2 58 4 V16 Q58 18 56 18 H18 L10 23 L12 18 H4 Q2 18 2 16 V4 Q2 2 4 2 Z" fill="white" stroke="#777" stroke-width=".8"/></svg></div>`).join('')}</div></div>
${alt(2, 2)}</section>`;
  const sl = [
    `<div class="cover"><img src="${png('kiz-tulum')}" alt="Portaldaki kurt maskot"><div><small>Görsel Sanatlar · Maskot etkinliği</small><h1>Maskotumuzu<br>Çiziyorum</h1><p style="font-size:3.4vh">Adım adım çizelim, kıyafet tasarlayalım,<br>duygularını çizelim.</p></div></div>`,
    ...adimlar.map((s, i) => `<h2>Adım ${i + 1} / 6</h2><div class="big">${kurtAdim(i + 1, 'renk')}</div><p>${s}</p><small>İnce gri: önceki çizgiler · Kalın siyah: yeni çizgiler</small>`),
    `<h1>Şimdi sen çiz!</h1><p>Kurt yavrumuzu kâğıdındaki kutuya çiz.<br>Önce hafif çiz, beğenince kalın geç.</p>`,
    `<h2>Portaldaki kıyafetler</h2><div class="kiyafet">${KIYAFET.map(([a, t]) => `<figure><img src="${png(a)}" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('')}</div><p style="font-size:3.2vh">Sen kurduna hangi kıyafeti tasarlayacaksın? Desen, cep, şapka… Sen seç!</p>`,
    `<h2>Duygularını çiz</h2><div class="kafalar">${duygu.slice(0, 3).map(d => `<figure>${bosKafa()}<figcaption>${d}</figcaption></figure>`).join('')}</div><p style="font-size:3.2vh">Gözler, kaşlar ve ağız değişince duygu da değişir.<br>Mutlu bir kurdun kaşları nasıl olur? Şaşkın bir kurdun ağzı?</p>`,
    `<h2>Mini çizgi roman</h2><p>Sabah → Teneffüs → Eve dönüş</p><p style="font-size:3.2vh">Her karede kurdun ne yapıyor? Ne söylüyor?<br>Konuşma balonuna kısa bir cümle yaz.</p>`,
  ];
  return {konu: 'Maskotumuzu Çiziyorum', ogrenci: belge('Maskotumuzu Çiziyorum', s1 + s2), tahta: tahta('Maskotumuzu Çiziyorum', sl)};
}

// ---------- 2) Yer Şekilleri Manzaram ----------
function yer() {
  const adimlar = [
    ['Kara ve deniz', 'Ortaya düz bir çizgi çiz. Altına girintili çıkıntılı kıyı çizgisini ekle; altı deniz olsun.'],
    ['Dağ', 'Çok yüksek, yamaçları dik. Sivri tepeli bir dağ çiz, zirvesine kar ekle.'],
    ['Tepe ve plato', 'Tepe: dağdan alçak, üstü yuvarlak. Plato: yüksekte geniş düzlük; üstü dümdüz çiz.'],
    ['Vadi ve nehir', 'Vadi: akarsuyun aktığı uzun çukur. Dağla tepenin arasından denize kıvrılan bir nehir çiz.'],
    ['Ova ve göl', 'Ova: alçakta, düz ve verimli. Ovaya tarlalar, ağaçlar ve küçük bir göl çiz.'],
    ['Koy, yarımada, ada', 'Koy: denizin karaya girdiği küçük yer. Yarımada: üç yanı su. Ada: dört yanı su. Denize bir ada ve dalgalar çiz.'],
  ];
  const s1 = `<section class="page">${baslik('GÖRSEL SANATLAR · SOSYAL BİLGİLER', 'Adım Adım Yer Şekilleri Manzaram', kurt())}${kimlik}
<p class="intro">Yer şekillerini yan yana getirip bir manzara çizelim. Her adımda yalnız <b>KALIN</b> çizilen yeni çizgileri ekle. En sonda manzaranı boya: dağlar gri-kahve, ova yeşil, deniz mavi.</p>
<div class="grid">${adimlar.map(([b, s], i) => `<div class="card" style="height:66mm"><p style="height:20mm"><span class="badge">${i + 1}</span><b>${b}.</b> ${s}</p><div style="width:60mm;height:40mm">${manzaraAdim(i + 1)}</div></div>`).join('')}</div>
<div class="draw">Burada sen çiz! <small>(Kâğıdı yan çevirmeden, geniş bir manzara çiz. Bitince her yer şeklinin adını küçükçe yaz.)</small></div>${alt(1, 2)}</section>`;
  const lejant = [['Dağ', '<svg viewBox="0 0 24 12" style="height:6mm"><path d="M2 11 L7 3 L12 11 M10 11 L15 2 L22 11" fill="none" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'],
    ['Tepe', ''], ['Plato', ''], ['Ova', ''], ['Göl', ''], ['Nehir', '']];
  const s2 = `<section class="page">${baslik('GÖRSEL SANATLAR · SOSYAL BİLGİLER', 'Siluet Dedektifi ve Hayal Adası', kurt())}
<div class="block"><h2><span class="badge">1</span>Siluet dedektifi</h2><p class="not"><b>Siluet</b>, bir şeklin içi dolu dış çizgisidir. Her siluetin altına yer şeklinin adını yaz.</p>
 <div style="border:1px dashed #888;padding:1.2mm;text-align:center;font-weight:600;margin-bottom:2mm">dağ · tepe · plato · vadi · ada</div>
 <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;text-align:center">${SILUET.map(([, s], i) => `<div><div style="height:22mm">${siluet(s)}</div><div class="line" style="height:8mm"><b>${'ABCDE'[i]})</b><span></span></div></div>`).join('')}</div></div>
<div class="block" style="flex:1;display:flex;flex-direction:column"><h2><span class="badge">2</span>Hayal adası: kendi haritanı çiz</h2>
 <ol style="margin:0 0 1.5mm;padding-left:5mm;font-size:9.5pt;line-height:1.35;columns:2;column-gap:6mm"><li>Lejantta her yer şekli için <b>kendi işaretini</b> çiz. Dağ örneği verildi.</li><li>Adanın <b>kuzeyine</b> dağlar, <b>güneyine</b> ova çiz. Ortaya bir göl koy.</li><li>Dağlardan doğup denize dökülen bir <b>nehir</b> çiz.</li><li>Tepe ve platoyu da istediğin yere yerleştir.</li><li>1 ve 2 numaralı yerlerin adını yaz.</li><li>Haritanı boya, adaya bir ad ver.</li></ol>
 <div style="flex:1;min-height:0;border:1px solid #bbb;border-radius:1.5mm;padding:1mm">${hayalAdasi()}</div>
 <table style="border-collapse:collapse;font-size:9.5pt;width:100%;margin-top:2mm;table-layout:fixed"><tr><th style="text-align:left;width:17%;padding-right:2mm">Lejant</th>${lejant.map(([a]) => `<th style="border:1px solid #888;padding:.6mm">${a}</th>`).join('')}</tr><tr><td style="font-size:8.5pt;color:#444">işaretim</td>${lejant.map(([, s]) => `<td style="border:1px solid #888;height:11mm;text-align:center">${s}</td>`).join('')}</tr></table>
 <div style="display:flex;gap:6mm"><div class="line" style="flex:1">1 numaralı yer: <span></span></div><div class="line" style="flex:1">2 numaralı yer: <span></span></div><div class="line" style="flex:1.3">Adanın adı: <span></span></div></div></div>
${alt(2, 2)}</section>`;
  const cevap = belge('Yer Şekilleri Manzaram · Cevap Anahtarı', `<section class="page">${baslik('CEVAP ANAHTARI · 2. SAYFA', 'Siluet Dedektifi ve Hayal Adası', kurt())}
<div class="block"><h2>1. Siluet dedektifi</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;text-align:center">${SILUET.map(([c, s], i) => `<div><div style="height:22mm">${siluet(s)}</div><b>${'ABCDE'[i]}) ${c}</b></div>`).join('')}</div></div>
<div class="block"><h2>2. Hayal adası</h2><p>1 numaralı yer: <b>koy</b> (deniz karaya girmiş). 2 numaralı yer: <b>yarımada</b> (üç yanı su).</p><div style="width:120mm">${hayalAdasi(true)}</div><p class="not">Çizim ve lejant işaretleri öğrenciye göre değişir. Kontrol: dağlar kuzeyde (K oku yönünde), ova güneyde, nehir dağdan denize akıyor, her işaret lejantta var.</p></div></section>`);
  const sl = [
    `<div class="cover"><div class="big">${manzaraAdim(6, 'renk', true)}</div><div><small>Görsel Sanatlar · Sosyal Bilgiler</small><h1>Yer Şekilleri<br>Manzaram</h1><p style="font-size:3.4vh">Adım adım manzara çizelim,<br>siluetleri tanıyalım, bir hayal adası tasarlayalım.</p></div></div>`,
    ...adimlar.map(([b, s], i) => `<h2>Adım ${i + 1} / 6 · ${b}</h2><div class="big">${manzaraAdim(i + 1, 'renk', i === 5)}</div><p style="font-size:3.6vh">${s}</p><small>İnce gri: önceki çizgiler · Kalın siyah: yeni çizgiler</small>`),
    `<h1>Şimdi sen çiz!</h1><p>Manzaranı kâğıdındaki kutuya çiz ve boya.<br>Her yer şeklinin adını küçükçe yaz.</p>`,
    `<h2>Siluet dedektifi</h2><small>Siluet: içi dolu dış çizgi. Sözcükler: dağ · tepe · plato · vadi · ada</small><div class="silu">${SILUET.map(([c, s], i) => `<figure>${siluet(s)}<b>${'ABCDE'[i]}) </b>${cevapBtn(c)}</figure>`).join('')}</div><small>Cevabı açmak için soru işaretine dokun.</small>`,
    `<h2>Hayal adası</h2><div class="yan"><div class="big">${hayalAdasi()}</div><ol><li>1 numaralı yer: ${cevapBtn('koy')}</li><li>2 numaralı yer: ${cevapBtn('yarımada')}</li><li>Kuzeye dağlar, güneye ova</li><li>Dağdan denize nehir</li><li>Lejantta kendi işaretin</li></ol></div>`,
  ];
  return {konu: 'Yer Şekilleri Manzaram', ogrenci: belge('Yer Şekilleri Manzaram', s1 + s2), cevap, tahta: tahta('Yer Şekilleri Manzaram', sl)};
}

// ---------- Basım ----------
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const calistir = args => new Promise((ok, red) => {
  const c = spawn(EDGE, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--no-first-run', '--no-sandbox', '--disable-crash-reporter', ...args], {stdio: 'ignore'});
  c.on('error', red); c.on('exit', k => k === 0 ? ok() : red(Error('Edge: ' + k)));
});
async function bas(e) {
  const klasor = path.join(DERS, e.konu), kaynak = path.join(klasor, 'kaynak'), ad = `${e.konu} (etkinlik`;
  fs.mkdirSync(kaynak, {recursive: true});
  fs.writeFileSync(path.join(kaynak, ad + ').html'), e.ogrenci);
  fs.writeFileSync(path.join(klasor, ad + ' - tahta).html'), e.tahta);
  const sunucu = http.createServer((q, r) => { r.setHeader('Content-Type', 'text/html; charset=utf-8'); r.end(q.url.startsWith('/cevap') ? e.cevap : e.ogrenci); });
  await new Promise(r => sunucu.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${sunucu.address().port}`;
  try {
    await calistir([`--print-to-pdf=${path.join(klasor, ad + ').pdf')}`, url]);
    if (e.cevap) await calistir([`--print-to-pdf=${path.join(klasor, ad + ' - cevap anahtarı).pdf')}`, url + '/cevap']);
    for (const n of [1, 2]) await calistir(['--window-size=794,1123', '--hide-scrollbars', `--screenshot=${path.join(kaynak, `onizleme-${n}.png`)}`, url + `/?sayfa=${n}`]);
  } finally { sunucu.close(); }
  const pdf = fs.readFileSync(path.join(klasor, ad + ').pdf')).toString('latin1');
  console.log(`${e.konu}: ${[...pdf.matchAll(/\/Type\s*\/Page\b/g)].length} sayfa → ${path.relative(KOK, klasor)}`);
}
const sec = process.argv[2];
if (!sec || sec === 'maskot') await bas(maskot());
if (!sec || sec === 'yer') await bas(yer());
