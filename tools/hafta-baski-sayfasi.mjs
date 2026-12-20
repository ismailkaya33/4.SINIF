// Haftalık baskı sayfası üretir: Baski/Haftalik/<N>-hafta/<N>-hafta.html
// Kullanım: node tools/hafta-baski-sayfasi.mjs Baski/Haftalik/14-hafta/hafta-14.mjs
// Ayar dosyası günlük planı, kazanımları ve konu klasörlerini verir; kartlar klasördeki
// "Ad (tür).uzantı" adlı dosyalardan kendiliğinden çıkar.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const ayarYolu = process.argv[2];
if (!ayarYolu) { console.error('Ayar dosyası ver: node tools/hafta-baski-sayfasi.mjs Baski/Haftalik/14-hafta/hafta-14.mjs'); process.exit(1); }
const A = (await import(pathToFileURL(path.resolve(ayarYolu)).href)).default;
const cikisKlasor = path.resolve(path.dirname(ayarYolu));
const cikis = path.join(cikisKlasor, `${A.hafta}-hafta.html`);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const goreli = mutlak => path.relative(cikisKlasor, mutlak).split(path.sep).map(encodeURIComponent).join('/');

const TUR = [ // sıra = kartların sırası
  ['kagit', 'Kâğıt (PDF)'], ['kes', 'Kes-yapıştır'], ['defter', 'Defter notu'],
  ['tahta', 'Tahta sunumu'], ['cevap', 'Cevap anahtarı'], ['portal', 'Etkileşimli (portal)'],
];
function turBul(ek, uz) {
  if (ek === 'defter notu') return 'defter';
  if (ek === 'kes-yapıştır') return 'kes';
  if (ek === 'etkileşimli etkinlik') return 'portal';
  if (ek.includes('cevap anahtarı')) return 'cevap';
  if (ek.includes('tahta')) return 'tahta';
  if (uz === '.pdf') return 'kagit';
  return null;
}
function kagitEtiket(ek) {
  if (ek.startsWith('değerlendirme')) return 'Değerlendirme (PDF)';
  if (ek.startsWith('ödev')) return 'Ev ödevi (PDF)';
  return 'Kâğıt (PDF)';
}

let no = 0, eksik = [];
function kart(tip, etiket, ad, mutlak) {
  if (!fs.existsSync(mutlak)) eksik.push(path.relative(KOK, mutlak));
  const src = goreli(mutlak);
  const img = tip === 'defter' ? `<img loading="lazy" src="${src}" alt="${esc(ad)}">` : '';
  return `<div class="mat ${tip}" id="m${++no}">${img}<div class="mb"><span class="et ${tip}">${etiket}</span><b>${esc(ad)}</b>
<div class="dug"><button data-src="${src}" data-tip="${tip}" data-ad="${esc(ad)}">👁 Burada aç</button><a href="${src}" target="_blank">↗ Yeni sekme</a></div></div></div>`;
}

function konuKartlari(k) {
  const liste = [];
  for (const kl of [].concat(k.klasor || [])) {
    const d = path.join(KOK, 'Baski', kl);
    if (!fs.existsSync(d)) { if (!k.bekliyor) eksik.push('Baski/' + kl + '/'); continue; }
    const dosyalar = fs.readdirSync(d).filter(f => fs.statSync(path.join(d, f)).isFile());
    const defterJpg = new Set(dosyalar.filter(f => /\(defter notu\)\.jpe?g$/i.test(f)).map(f => f.replace(/\.[^.]+$/, '')));
    for (const f of dosyalar) {
      if ((k.haric || []).some(h => f.includes(h))) continue;
      if (k.yalniz && !k.yalniz.some(h => f.startsWith(h))) continue;
      const m = f.match(/^(.*) \((.+)\)(\.[a-z]+)$/i);
      if (!m) continue;
      const [, ad, ek, uz] = m;
      if (uz.toLowerCase() === '.png' && defterJpg.has(f.replace(/\.[^.]+$/, ''))) continue; // jpg varsa png'yi atla
      const tip = turBul(ek, uz.toLowerCase());
      if (!tip) continue;
      const etiket = tip === 'kagit' ? kagitEtiket(ek) : TUR.find(t => t[0] === tip)[1];
      liste.push({ tip, etiket, ad, ek, yol: path.join(d, f) });
    }
  }
  for (const e of k.ekstra || []) liste.push({ tip: e.tip, etiket: e.etiket || TUR.find(t => t[0] === e.tip)[1], ad: e.ad, yol: path.join(KOK, e.yol) });
  const sira = t => TUR.findIndex(x => x[0] === t);
  liste.sort((a, b) => sira(a.tip) - sira(b.tip) || a.ad.localeCompare(b.ad, 'tr'));
  const hazir = new Set(liste.map(x => x.ad + ' (' + (x.ek || '') + ')'));
  const hazirMi = b => /\)$/.test(b) ? hazir.has(b) : hazir.has(b + ' (etkinlik)') || hazir.has(b + ' (değerlendirme)');
  // bekliyor: henüz üretilmemiş malzemeler; dosyası gelince kart kendiliğinden gerçek karta döner
  const bekleyen = (k.bekliyor || []).filter(b => !hazirMi(b)).map(b =>
    `<div class="mat bekle"><div class="mb"><span class="et bekle">Hazırlanıyor</span><b>${esc(b)}</b></div></div>`);
  return liste.map(x => kart(x.tip, x.etiket, x.ad, x.yol)).concat(bekleyen).join('\n');
}

const GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
const hucre = h => h ? `<td>${h}</td>` : '<td class="bos">—</td>';
const plan = `<div class="kutu" id="plan">
<h2 class="bh">📅 ${A.hafta}. Hafta Günlük Plan · ${A.tarih} <span class="p" style="font-size:12px">· 🟢 = yeşil test (sınıfta) · ÖY = Ödev Yaprakları · ★ = portal etkinliği · gün dağılımı öneridir</span></h2>
<table class="plan">
<thead><tr><th class="ders">Ders</th>${GUN.map(g => `<th>${g}</th>`).join('')}</tr></thead>
<tbody>
${A.plan.map(r => `<tr><th class="ders ${r.sinif}">${r.ders}${r.alt ? `<br><span class="p">${r.alt}</span>` : ''}</th>\n${r.gunler.map(hucre).join('')}</tr>`).join('\n')}
<tr class="ev"><th class="ders">🏠 Ev ödevi (ÖY)</th>${A.ev.map(hucre).join('')}</tr>
<tr class="bas"><th class="ders">🖨️ O gün kâğıt</th>${A.kagit.map(hucre).join('')}</tr>
</tbody></table>
<p class="dipnot" style="margin:6px 0 0">${A.dipnot}</p>
</div>`;

const kaz = `<div class="kutu" id="kazanimlar">
<h2 class="bh">🎯 Yıllık plana göre bu haftanın konuları</h2>
<div class="kaz">
${A.kazanimlar.map(k => `<div style="--r:${k.renk}"><b>${k.baslik}</b>${k.alt ? `<span class="p">${k.alt}</span>` : ''}
<ul>${k.maddeler.map(m => `<li>${m}</li>`).join('')}</ul></div>`).join('\n')}
</div></div>`;

const mat = `<div id="materyaller">
<div class="kutu"><h2 class="bh">📚 Bu haftanın bütün çalışmaları</h2>
<p class="dipnot" style="margin:0">Her karttaki <b>👁 Burada aç</b> kâğıdı, tahta sunumunu ya da defter notunu bu sayfanın içinde büyük açar (Esc ile kapanır). Yazdırmak için PDF'i <b>↗ Yeni sekme</b> ile açıp Ctrl+P.
Renkli etiketler: <span class="et kagit">Kâğıt</span> <span class="et kes">Kes-yapıştır</span> <span class="et cevap">Cevap anahtarı</span> <span class="et tahta">Tahta</span> <span class="et defter">Defter notu</span> <span class="et portal">Etkileşimli</span></p>${A.uyari ? `\n<p class="dipnot" style="margin:6px 0 0;color:#8a3a00">⚠ ${A.uyari}</p>` : ''}</div>
${A.dersler.map(d => `<section class="ders" style="--r:${d.renk}"><h2>${d.ders}</h2>
${d.konular.map(k => `<div class="konu"><h3>${k.baslik}${k.alt ? ` <small>${k.alt}</small>` : ''}</h3>
<div class="izgara">${konuKartlari(k)}</div></div>`).join('\n')}</section>`).join('\n')}
</div>`;

const CSS = `@page{size:A4 landscape;margin:9mm}
*{box-sizing:border-box}
body{font-family:"Segoe UI",Arial,sans-serif;color:#1d2733;margin:0;background:#f4f7fb;font-size:14px;line-height:1.35}
header{position:sticky;top:0;z-index:5;background:#fff;border-bottom:3px solid #3563c9;padding:8px 16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
header h1{font-size:19px;margin:0}
header nav a{margin-right:10px;color:#3563c9;font-weight:600;text-decoration:none}
header nav a:hover{text-decoration:underline}
main{max-width:1400px;margin:0 auto;padding:12px 16px 40px}
.kutu{background:#fff;border:1px solid #d6e0ee;border-radius:10px;padding:12px 14px;margin-bottom:14px}
h2.bh{font-size:17px;margin:0 0 8px}
table.plan{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12.5px}
.plan th,.plan td{border:1px solid #c9d5e6;padding:5px 6px;vertical-align:top}
.plan th{background:#eaf0f9}
.plan th.ders{width:12%;text-align:left}
.plan td b{display:block}
.TR{border-left:5px solid #3563c9}.MAT{border-left:5px solid #14846a}.FEN{border-left:5px solid #6a4fc6}
.SOS{border-left:5px solid #c4601a}.HAK{border-left:5px solid #b83a62}.DIG{border-left:5px solid #8a96a8}
.ev{background:#f6f9fd}.bas{background:#fff8e8}
.k{color:#13763f;font-weight:700}.p{color:#5b6f88;font-weight:400}.bos{color:#a3adbb;text-align:center}
.kaz{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:8px 16px;font-size:13px}
.kaz div{border-left:4px solid var(--r);padding:2px 8px}
.kaz b{display:block}
.kaz ul{margin:2px 0 0;padding-left:16px}
section.ders{background:#fff;border:1px solid #d6e0ee;border-top:5px solid var(--r);border-radius:10px;padding:10px 14px;margin-bottom:14px}
section.ders h2{margin:0 0 4px;font-size:17px;color:var(--r)}
.konu h3{font-size:14.5px;margin:10px 0 6px}
.konu h3 small{font-weight:400;color:#5b6f88;margin-left:6px}
.izgara{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;align-items:start}
.mat{border:1px solid #dbe3ef;border-radius:8px;background:#fbfcfe;overflow:hidden;display:flex;flex-direction:column}
.mat img{width:100%;height:150px;object-fit:cover;object-position:top;border-bottom:1px solid #dbe3ef;cursor:zoom-in}
.mb{padding:7px 8px;display:flex;flex-direction:column;gap:4px;flex:1}
.mb b{font-size:13px}
.et{align-self:flex-start;font-size:11px;font-weight:700;padding:1px 7px;border-radius:9px;background:#eef2f7;color:#3d4d63}
.et.kagit{background:#e3f1ea;color:#13763f}.et.kes{background:#fff1d6;color:#8a5a00}.et.cevap{background:#f3e8f7;color:#7a3a96}
.mat.bekle{border-style:dashed;background:#fafafa}.et.bekle{background:#f1f1f1;color:#777}
.et.tahta{background:#e4ecfb;color:#2a50a8}.et.defter{background:#fde8ec;color:#a3324f}.et.portal{background:#e6f6f8;color:#16707e}
.dug{margin-top:auto;display:flex;gap:6px;flex-wrap:wrap}
.dug button,.dug a{font:inherit;font-size:12px;border:1px solid #b9c7da;background:#fff;border-radius:6px;padding:3px 8px;cursor:pointer;color:#1d2733;text-decoration:none}
.dug button:hover,.dug a:hover{background:#eaf0f9}
#gor{position:fixed;inset:0;background:rgba(15,25,40,.72);display:none;z-index:20;padding:18px}
#gor.acik{display:flex;flex-direction:column}
#gor .ust{display:flex;justify-content:space-between;align-items:center;color:#fff;margin-bottom:8px;gap:10px}
#gor .ust b{font-size:16px}
#gor .ust button,#gor .ust a{font:inherit;background:#fff;border:0;border-radius:6px;padding:5px 12px;cursor:pointer;color:#1d2733;text-decoration:none}
#gor .alan{flex:1;background:#fff;border-radius:8px;overflow:auto;display:flex;justify-content:center;align-items:flex-start}
#gor iframe{width:100%;height:100%;border:0}
#gor img{max-width:100%}
.dipnot{font-size:12.5px;color:#4a5a70}
@media print{
  header,#gor,#materyaller,.yazdirma{display:none!important}
  body{background:#fff;font-size:9pt;zoom:.84}
  main{padding:0;max-width:none}
  .kutu{border:0;padding:0;margin:0 0 6px}
  h2.bh{font-size:13pt;margin-bottom:4px}
  table.plan{font-size:8.6pt;line-height:1.25}
  .plan th,.plan td{padding:3px 5px}
  .kaz{grid-template-columns:repeat(3,1fr);font-size:9pt}
  #kazanimlar{break-before:page}
}`;

const JS = `const gor=document.getElementById('gor'),alan=document.getElementById('gorAlan');
function ac(src,tip,ad){
  document.getElementById('gorAd').textContent=ad;
  document.getElementById('gorYeni').href=src;
  alan.innerHTML='';
  if(tip==='defter'){const i=new Image();i.src=src;i.alt=ad;alan.appendChild(i);}
  else{const f=document.createElement('iframe');f.src=src;f.title=ad;alan.appendChild(f);}
  gor.classList.add('acik');
}
function kapat(){gor.classList.remove('acik');alan.innerHTML='';}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-src]');
  if(b){ac(b.dataset.src,b.dataset.tip,b.dataset.ad);return;}
  const im=e.target.closest('.mat img');
  if(im){const k=im.closest('.mat').querySelector('button[data-src]');ac(k.dataset.src,'defter',k.dataset.ad);}
});
document.getElementById('gorKapat').onclick=kapat;
gor.addEventListener('click',e=>{if(e.target===gor)kapat();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')kapat();});`;

const html = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${A.hafta}. Hafta · ${A.kisaTarih} · 4/D</title>
<style>
${CSS}
</style></head><body>
<header><h1>${A.hafta}. Hafta · ${A.kisaTarih}</h1>
<nav><a href="#plan">📅 Günlük plan</a><a href="#kazanimlar">🎯 Konular / kazanımlar</a><a href="#materyaller">📚 Bütün çalışmalar</a></nav>
<button class="yazdirma" onclick="print()" style="margin-left:auto;font:inherit;border:1px solid #b9c7da;background:#fff;border-radius:6px;padding:4px 10px;cursor:pointer">🖨️ Planı yazdır</button>
</header>
<main>
${plan}

${kaz}

${mat}
</main>
<div id="gor"><div class="ust"><b id="gorAd"></b><span><a id="gorYeni" target="_blank">↗ Yeni sekme</a> <button id="gorKapat">✕ Kapat (Esc)</button></span></div><div class="alan" id="gorAlan"></div></div>
<script>
${JS}
</script>
</body></html>
`;

fs.writeFileSync(cikis, html, 'utf8');
console.log(`Yazıldı: ${path.relative(KOK, cikis)} · ${no} kart`);
if (eksik.length) { console.log('⚠ Bulunamayan dosya/klasör:'); eksik.forEach(e => console.log('  ' + e)); process.exitCode = 2; }
