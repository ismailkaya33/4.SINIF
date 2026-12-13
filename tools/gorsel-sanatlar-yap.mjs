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

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DERS = path.join(KOK, 'Baski', 'Görsel Sanatlar');
const png = ad => 'data:image/png;base64,' + fs.readFileSync(path.join(KOK, 'gorseller', 'maskot', ad + '.png')).toString('base64');
const KIYAFET = [['erkek-kapusonlu', 'Kapüşonlu'], ['kiz-tulum', 'Tulum'], ['erkek-kolej', 'Kolej ceketi'],
  ['kiz-yagmurluk', 'Yağmurluk'], ['erkek-yelek', 'Yelek'], ['kiz-kapusonlu', 'Fiyonk ve kapüşonlu']];

// Görseller: üretimden gelen PNG'ler HTML içine gömülür; çevrimdışı da çalışır.
const MASKOT = 'Maskotumuzu Çiziyorum';
const YER = 'Yer Şekilleri Manzaram';
const resimOnbellek = new Map();
function resim(konu, ad, alt = ad) {
  const dosya = path.join(DERS, konu, 'resim', ad + '.png');
  if (!resimOnbellek.has(dosya)) resimOnbellek.set(dosya, fs.readFileSync(dosya).toString('base64'));
  return '<img class="cizim" src="data:image/png;base64,' + resimOnbellek.get(dosya) + '" alt="' + alt + '" style="display:block;width:100%;height:100%;object-fit:contain">';
}
const kurtAdim = (n, kip = 'baski') => resim(MASKOT, n === 6 && kip === 'renk' ? 'maskot-adim-6-renkli' : 'maskot-adim-' + n);
const bosKafa = () => resim(MASKOT, 'maskot-duygu-bos', 'Duyguları çizilecek boş kurt yüzü');
const kalip = () => resim(MASKOT, 'maskot-kiyafet-kalip', 'Kıyafet tasarlanacak el sallayan kurt');
const manzaraAdim = (n, kip = 'baski') => resim(YER, n === 6 && kip === 'renk' ? 'yer-manzara-renkli' : 'yer-adim-' + n);
// Karışık sıra ve cevap anahtarı aynı kaynaktan gelir.
const SILUET = [['tepe', 'tepe'], ['vadi', 'vadi'], ['dağ', 'dag'], ['ada', 'ada'], ['plato', 'plato']];
const siluet = ad => resim(YER, 'siluet-' + ad);
const hayalAdasi = () => resim(YER, 'hayal-adasi', '1: koy, 2: yarımada, K: kuzey');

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
.kafalar{display:flex;gap:3vw}.kafalar figure{margin:0;background:white;border-radius:2vh;padding:1.5vh}.kafalar .cizim{height:30vh!important;width:30vh!important}.kafalar figcaption{font-size:3.4vh;font-weight:700}
.silu{display:grid;grid-template-columns:repeat(5,1fr);gap:2vw}.silu figure{margin:0;background:white;border-radius:2vh;padding:1.5vh}.silu .cizim{width:100%;height:20vh!important}.silu b,.silu .answer{font-size:3.4vh}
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
    'Baş için geniş, tüylü bir yuvarlak çiz. Tepeye ve yanaklara sivri tüy uçları ekle.',
    'Başın üstüne iki uzun, sivri kulak; içlerine küçük kulaklar çiz.',
    'Gözlerin yerine iki büyük leke, altına ağız ve yanak bölgesini çiz.',
    'Lekelerin içine kocaman iki göz çiz. Göz bebeklerini kara yap, ışık noktalarını beyaz bırak.',
    'Küçük kara burnu, gülen ağzı ve dili çiz.',
    'Kaşları ve tüy çizgilerini ekle. Kurdu mavi-griye boya; göz lekeleri ve ağız çevresi beyaz kalsın.',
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
    `<div class="cover"><div class="big" style="width:36vw">${resim(MASKOT, 'maskot-adim-6-renkli')}</div><div><small>Görsel Sanatlar · Maskot etkinliği</small><h1>Maskotumuzu<br>Çiziyorum</h1><p style="font-size:3.4vh">Adım adım çizelim, kıyafet tasarlayalım,<br>duygularını çizelim.</p></div></div>`,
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
  const s1 = `<section class="page">${baslik('GÖRSEL SANATLAR · SOSYAL BİLGİLER', 'Adım Adım Yer Şekilleri Manzaram', resim(MASKOT, 'maskot-adim-6'))}${kimlik}
<p class="intro">Yer şekillerini yan yana getirip bir manzara çizelim. Her adımda yalnız <b>KALIN</b> çizilen yeni çizgileri ekle. En sonda manzaranı boya: dağlar gri-kahve, ova yeşil, deniz mavi.</p>
<div class="grid">${adimlar.map(([b, s], i) => `<div class="card" style="height:66mm"><p style="height:20mm"><span class="badge">${i + 1}</span><b>${b}.</b> ${s}</p><div style="width:60mm;height:40mm">${manzaraAdim(i + 1)}</div></div>`).join('')}</div>
<div class="draw">Burada sen çiz! <small>(Kâğıdı yan çevirmeden, geniş bir manzara çiz. Bitince her yer şeklinin adını küçükçe yaz.)</small></div>${alt(1, 2)}</section>`;
  const lejant = [['Dağ', '<svg viewBox="0 0 24 12" style="height:6mm"><path d="M2 11 L7 3 L12 11 M10 11 L15 2 L22 11" fill="none" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'],
    ['Tepe', ''], ['Plato', ''], ['Ova', ''], ['Göl', ''], ['Nehir', '']];
  const s2 = `<section class="page">${baslik('GÖRSEL SANATLAR · SOSYAL BİLGİLER', 'Siluet Dedektifi ve Hayal Adası', resim(MASKOT, 'maskot-adim-6'))}
<div class="block"><h2><span class="badge">1</span>Siluet dedektifi</h2><p class="not"><b>Siluet</b>, bir şeklin içi dolu dış çizgisidir. Her siluetin altına yer şeklinin adını yaz.</p>
 <div style="border:1px dashed #888;padding:1.2mm;text-align:center;font-weight:600;margin-bottom:2mm">dağ · tepe · plato · vadi · ada</div>
 <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;text-align:center">${SILUET.map(([, s], i) => `<div><div style="height:22mm">${siluet(s)}</div><div class="line" style="height:8mm"><b>${'ABCDE'[i]})</b><span></span></div></div>`).join('')}</div></div>
<div class="block" style="flex:1;display:flex;flex-direction:column"><h2><span class="badge">2</span>Hayal adası: kendi haritanı çiz</h2>
 <ol style="margin:0 0 1.5mm;padding-left:5mm;font-size:9.5pt;line-height:1.35;columns:2;column-gap:6mm"><li>Lejantta her yer şekli için <b>kendi işaretini</b> çiz. Dağ örneği verildi.</li><li>Adanın <b>kuzeyine</b> dağlar, <b>güneyine</b> ova çiz. Ortaya bir göl koy.</li><li>Dağlardan doğup denize dökülen bir <b>nehir</b> çiz.</li><li>Tepe ve platoyu da istediğin yere yerleştir.</li><li>1 ve 2 numaralı yerlerin adını yaz.</li><li>Haritanı boya, adaya bir ad ver.</li></ol>
 <div style="flex:1;min-height:0;border:1px solid #bbb;border-radius:1.5mm;padding:1mm">${hayalAdasi()}</div>
 <table style="border-collapse:collapse;font-size:9.5pt;width:100%;margin-top:2mm;table-layout:fixed"><tr><th style="text-align:left;width:17%;padding-right:2mm">Lejant</th>${lejant.map(([a]) => `<th style="border:1px solid #888;padding:.6mm">${a}</th>`).join('')}</tr><tr><td style="font-size:8.5pt;color:#444">işaretim</td>${lejant.map(([, s]) => `<td style="border:1px solid #888;height:11mm;text-align:center">${s}</td>`).join('')}</tr></table>
 <div style="display:flex;gap:6mm"><div class="line" style="flex:1">1 numaralı yer: <span></span></div><div class="line" style="flex:1">2 numaralı yer: <span></span></div><div class="line" style="flex:1.3">Adanın adı: <span></span></div></div></div>
${alt(2, 2)}</section>`;
  const cevap = belge('Yer Şekilleri Manzaram · Cevap Anahtarı', `<section class="page">${baslik('CEVAP ANAHTARI · 2. SAYFA', 'Siluet Dedektifi ve Hayal Adası', resim(MASKOT, 'maskot-adim-6'))}
<div class="block"><h2>1. Siluet dedektifi</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;text-align:center">${SILUET.map(([c, s], i) => `<div><div style="height:22mm">${siluet(s)}</div><b>${'ABCDE'[i]}) ${c}</b></div>`).join('')}</div></div>
<div class="block"><h2>2. Hayal adası</h2><p>1 numaralı yer: <b>koy</b> (deniz karaya girmiş). 2 numaralı yer: <b>yarımada</b> (üç yanı su).</p><div style="width:120mm;aspect-ratio:3/2">${hayalAdasi()}</div><p><b>1 = koy, 2 = yarımada</b></p><p class="not">Çizim ve lejant işaretleri öğrenciye göre değişir. Kontrol: dağlar kuzeyde (K oku yönünde), ova güneyde, nehir dağdan denize akıyor, her işaret lejantta var.</p></div></section>`);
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
  const c = spawn(EDGE, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--no-first-run', '--no-sandbox', '--disable-crash-reporter', '--virtual-time-budget=1500', ...args], {stdio: 'ignore', windowsHide: true});
  c.on('error', red); c.on('exit', k => k === 0 ? ok() : red(Error('Edge: ' + k)));
});
async function bas(e) {
  const klasor = path.join(DERS, e.konu), kaynak = path.join(klasor, 'kaynak'), ad = `${e.konu} (etkinlik`;
  fs.mkdirSync(kaynak, {recursive: true});
  fs.writeFileSync(path.join(kaynak, ad + ').html'), e.ogrenci);
  if (e.cevap) fs.writeFileSync(path.join(kaynak, ad + ' - cevap anahtarı).html'), e.cevap);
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
