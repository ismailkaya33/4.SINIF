#!/usr/bin/env node
// 4/D — Basılı ETKİNLİK SAYFASI üretici (öğretmenin isteği, 2026-11-21: defter notu olan her konu için 2 sayfa,
// A4'ü verimli kullanan, seviyeye uygun punto, gereksiz boşluk yok).
//
// Kullanım:
//   node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs      → tek konu
//   node tools/etkinlik-sayfasi-yap.mjs --hepsi                              → klasördeki bütün konular
//   ek: --html-yalniz (PDF basmaz)  --sessiz
// Çıktı (2026-12-13): Baski/<Ders adı>/<Konu>/"<Başlık> (etkinlik).pdf" (öğrenci) + "(etkinlik - cevap anahtarı).pdf";
//   PDF'in kaynağı olan HTML Baski/_Kaynaklar/<Ders>/<Konu>/kaynak/ klasöründe durur (konu klasörü sade kalır).
// Baski/ klasörü GitHub'a gitmez (.git/info/exclude). Konu dosyası biçimi: tools/etkinlik-sayfasi/OKU-BENI.md
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { kurt, simge, TUR_SIMGE, DERS_SIMGE } from './gorsel-kutuphane.mjs';
import { labirentKur, sifreKur, resimKur } from './gorsel-sorular.mjs';
import { kavramHtml, semaHtml, grafikHtml } from './gorsel-semalar.mjs';
import { konuKlasoru, ciktiAdi, kaynakKlasoru, kaynakYolu } from './baski-yolu.mjs';
import { kirp } from './resim-kirp.mjs';
import { createRequire } from 'node:module';
const KI = createRequire(import.meta.url)('./kareli-islem.js'); // kareli defter işlemleri (tahtayla ortak)

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const KLASOR = path.join(KOK, 'tools', 'etkinlik-sayfasi');
const arg = process.argv.slice(2);
const secenek = { hepsi: arg.includes('--hepsi'), htmlYalniz: arg.includes('--html-yalniz'), sessiz: arg.includes('--sessiz') };
// Görselli tarz (öğretmenin kararı 2026-12-05): maskot, ders/görev simgeleri, kendini değerlendirme, öğrenci bilgisi
// yalnız 1. sayfada. Yeni konular için varsayılan; o tarihten önceki konu dosyalarında `gorsel: false` yazar (eski hâli korunur).
let GORSEL = true;
// Tasarım sürümü (öğretmenin kararı 2026-12-22): 2 = büyük punto, geniş çözüm alanı, somutlaştırıcı görseller.
// 2026-12-22'den önceki konu dosyalarında 	asarim: 1 yazar (eski kâğıt aynen korunur); bu satır silinmez.
let TASARIM = 2;
const dosyalar = secenek.hepsi
  ? fs.readdirSync(KLASOR).filter(f => f.endsWith('.mjs')).sort().map(f => path.join(KLASOR, f))
  : arg.filter(a => !a.startsWith('--')).map(a => path.resolve(a));
if (!dosyalar.length) { console.error('Konu dosyası verin ya da --hepsi yazın.'); process.exit(1); }

const DERS_ADI = { Turkce: 'Türkçe', Matematik: 'Matematik', Fen: 'Fen Bilimleri', Sosyal: 'Sosyal Bilgiler', Insanhaklari: 'İnsan Hakları, Yurttaşlık ve Demokrasi', Trafik: 'Trafik Güvenliği' };

// ---------- yardımcılar ----------
const kac = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let ANAHTAR = false;
// Satır içi biçim: [cevap] → boşluk (anahtarda kırmızı cevap), **kalın**, __altı çizili__, {k}...{/k} kutu
function satir(s) {
  let t = kac(s);
  // boşluktan sonra gelen ek ve noktalama boşluğa yapışsın: [su] dan → [su]dan, [x] . → [x].
  t = t.replace(/\] (?=(?:lardır|lerdir|ları|leri|lara|lere|lar|ler|dır|dir|dur|dür|tır|tir|dan|den|tan|ten|nın|nin|yı|yi|yu|yü|ya|ye|ı|i|u|ü|a|e)(?![a-zçğıöşü]))/g, ']').replace(/\] (?=[.,;:!?)])/g, ']');
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<u>$1</u>');
  t = t.replace(/\{([^{}]{1,3})\}/g, (_, c) => `<span class="kutucuk${ANAHTAR ? ' a' : ''}">${ANAHTAR ? c : ''}</span>`); // {7} → rakam kutusu
  t = t.replace(/\[([^\]]*)\]/g, (_, c) => {
    const gen = Math.max(14, Math.min(70, c.length * 2.25 + 6));
    return ANAHTAR ? `<span class="bos a" style="min-width:${gen}mm">${c || '—'}</span>` : `<span class="bos" style="width:${gen}mm"></span>`;
  });
  return t;
}
function karistir(dizi, tohum) { // her basımda aynı sıra
  let h = 2166136261; for (const ch of tohum) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const a = dizi.slice(); const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const HARF = 'abcçdefgğhıijklmnoprs';
const cizgiler = (n, ornek) => ANAHTAR && ornek
  ? `<div class="ornek">${satir(ornek)}</div>`
  : Array.from({ length: n }, () => '<div class="cizgi"></div>').join('');

// Alt alta işlem: "4567 + 2389", "803 - 457", "236 x 24"
function islemHesap(ifade) {
  const m = ifade.replace(/\s/g, '').match(/^(\d+)([+\-x×*])(\d+)$/);
  if (!m) throw new Error('İşlem anlaşılamadı: ' + ifade);
  const a = +m[1], b = +m[3], op = m[2] === '+' ? '+' : m[2] === '-' ? '−' : '×';
  return { a, b, op, sonuc: op === '+' ? a + b : op === '−' ? a - b : a * b };
}
function islemKutu(ifade, bosYer) {
  const { a, b, op, sonuc } = islemHesap(ifade);
  const gen = Math.max(String(a).length, String(b).length + 1, String(sonuc).length);
  const sag = s => `<div class="isat">${kac(String(s).padStart(gen, ' ')).replace(/ /g, '&nbsp;')}</div>`;
  const ara = (op === '×' && String(b).length > 1) ? `<div class="isara" style="height:${(String(b).length) * 5.2}mm"></div>` : '';
  const alt = ANAHTAR ? `<div class="isat a">${String(sonuc).padStart(gen, ' ').replace(/ /g, '&nbsp;')}</div>` : `<div class="isat bosat">&nbsp;</div>`;
  return `<div class="islem" style="width:${gen * 3.4 + 7}mm">${sag(a)}<div class="isop">${op}</div>${sag(b)}<div class="ischizgi"></div>${ANAHTAR ? '' : ara}${alt}${bosYer ? '' : ''}</div>`;
}

// Kelime avı: kelimeler sağa, aşağı (ve istenirse çapraz) yerleşir; boşluklar Türkçe harflerle dolar. Her basımda aynı.
function kelimeAvi(kelimeler, n, capraz) {
  const ABC = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
  let h = 7; for (const k of kelimeler.join('')) h = (h * 31 + k.charCodeAt(0)) >>> 0;
  const r = () => ((h = (Math.imul(h, 1103515245) + 12345) >>> 0) / 4294967296);
  const yonler = capraz ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0]];
  const uzun = kelimeler.find(k => k.replace(/[^\p{L}]/gu, '').length > n);
  if (uzun) throw new Error(`Kelime avı: “${uzun}” ızgaradan (${n}) uzun; boyut büyütülmeli`);
  for (let deneme = 0; deneme < 200; deneme++) {
    const g = Array.from({ length: n }, () => Array(n).fill('')); const yerler = []; let tamam = true;
    for (const ham of [...kelimeler].sort((a, b) => b.length - a.length)) {
      const k = [...ham.toLocaleUpperCase('tr').replace(/[^A-ZÇĞIİÖŞÜ]/g, '')];
      let kondu = false;
      for (let t = 0; t < 300 && !kondu; t++) {
        const [dr, dc] = yonler[Math.floor(r() * yonler.length)];
        const r0 = Math.floor(r() * (n - dr * (k.length - 1))), c0 = Math.floor(r() * (n - dc * (k.length - 1)));
        if (r0 < 0 || c0 < 0) continue;
        if (k.every((ch, i) => [ '', ch ].includes(g[r0 + dr * i][c0 + dc * i]))) {
          const yer = k.map((ch, i) => { g[r0 + dr * i][c0 + dc * i] = ch; return [r0 + dr * i, c0 + dc * i]; });
          yerler.push(yer); kondu = true;
        }
      }
      if (!kondu) { tamam = false; break; }
    }
    if (tamam) { for (const sat of g) for (let c = 0; c < n; c++) if (!sat[c]) sat[c] = ABC[Math.floor(r() * ABC.length)]; return { izgara: g, yerler }; }
  }
  throw new Error('Kelime avı yerleşmedi: ızgarayı büyütün');
}

// ---------- bloklar ----------
// problemde q.islem: öğrenciye boş kareli alan (işlemin sığacağı kadar), anahtarda çözülmüş işlem
function kareliYer(islem, yan) {
  const m = KI.kur(islem, yan);
  return `<div class="karelik" style="margin-top:1mm">${KI.ciz(ANAHTAR ? m : { hucre: [], cizgi: [], satir: m.satir, sutun: m.sutun + 3 })}</div>`;
}
const BLOK = {
  metin: b => `<div class="metinkutu">${(Array.isArray(b.metin) ? b.metin : [b.metin]).map(p => `<p>${satir(p)}</p>`).join('')}</div>`,
  bosluk: b => (b.kutu ? `<div class="kelimeler">${b.kutu.map(k => `<span>${kac(k)}</span>`).join('')}</div>` : '') +
    `<ol class="liste${b.numarasiz ? ' nosuz' : ''}">${b.maddeler.map(m => `<li>${satir(m)}</li>`).join('')}</ol>`,
  dy: b => `<ul class="dy">${b.maddeler.map(([s, d]) => `<li><span class="dyk${ANAHTAR ? ' a' : ''}">${ANAHTAR ? (d ? 'D' : 'Y') : ''}</span>${satir(s)}</li>`).join('')}</ul>`,
  eslestir: b => {
    const sag = karistir([...b.ciftler.map(c => c[1]), ...(b.fazla || [])], JSON.stringify(b.ciftler));
    const harf = x => HARF[sag.indexOf(x)];
    return `<div class="esles"><ol class="liste">${b.ciftler.map(c => `<li><span class="eskut${ANAHTAR ? ' a' : ''}">${ANAHTAR ? harf(c[1]) : ''}</span>${satir(c[0])}</li>`).join('')}</ol>` +
      `<ul class="harfli">${sag.map((s, i) => `<li><b>${HARF[i]})</b> ${satir(s)}</li>`).join('')}</ul></div>`;
  },
  coktan: b => `<ol class="liste coktan">${b.sorular.map(q => `<li${soruSinif(q)}>${soruGorsel(q)}${satir(q.s)}<div class="secenek${q.alt ? ' alt' : ''}">${q.sec.map((o, i) => `<span class="${ANAHTAR && i === q.d ? 'dogru' : ''}"><b>${'ABCD'[i]})</b> ${satir(o)}</span>`).join('')}</div></li>`).join('')}</ol>`,
  tablo: b => `<table class="tablo"${b.ortala ? ' data-o="1"' : ''}${b.satirYuk && !ANAHTAR ? ` data-y="1" style="--y:${b.satirYuk}"` : ''}>${b.basliklar ? `<tr>${b.basliklar.map((h, i) => `<th${b.genislik ? ` style="width:${b.genislik[i]}"` : ''}>${satir(h)}</th>`).join('')}</tr>` : ''}${b.satirlar.map(r => `<tr>${r.map(c => `<td>${String(c).startsWith('?') ? (ANAHTAR ? `<span class="ornek">${satir(c.slice(1))}</span>` : '') : satir(c)}</td>`).join('')}</tr>`).join('')}</table>`,
  yaz: b => `<ol class="liste${b.sorular.length === 1 ? ' nosuz' : ''}">${b.sorular.map(q => `<li${soruSinif(q)}>${soruGorsel(q)}${satir(q.s)}${cizgiler(q.satir ?? 1, q.cevap)}</li>`).join('')}</ol>`,
  // kareli defterde işlem (2026-12-12): {tur:'kareli', islemler:['852:4', {s:'Problem…', islem:'672:24'}], yanYana?, sutun?}
  // öğrenci kâğıdında yalnız işlem yazılır (çözüm için kareler boş), cevap anahtarında bütün çözüm
  kareli: b => `<div class="karelik" style="grid-template-columns:repeat(${b.sutun || 3},auto)">${b.islemler.map((x, i) => {
    const q = typeof x === 'string' ? { islem: x } : x, m = KI.kur(q.islem, b.yanYana);
    return `<div class="kkap"><i>${String.fromCharCode(97 + i)})</i>${q.s ? `<p>${satir(q.s)}</p>` : ''}${KI.ciz(m, ANAHTAR ? {} : { adim: 0, vurgula: false })}</div>`;
  }).join('')}</div>`,
  islem: b => `<div class="islemler" style="grid-template-columns:repeat(${b.sutun || 4},1fr)">${b.islemler.map((x, i) => `<div class="iskap"><i>${String.fromCharCode(97 + i)})</i>${islemKutu(x)}</div>`).join('')}</div>`,
  // Çözüm alanı (öğretmenin kararı 2026-12-22): varsayılan 34 mm ve içinde yazı çizgileri — işlem adımları sığsın.
  problem: b => `<ol class="liste${b.sorular.length === 1 ? ' nosuz' : ''}">${b.sorular.map(q => `<li${soruSinif(q)}>${soruGorsel(q)}${satir(q.s)}<div class="cozum${!ANAHTAR && !q.islem ? ' yazilik' : ''}" style="height:${ANAHTAR || q.islem ? 'auto' : (q.yer || (TASARIM === 2 ? 34 : 22)) + 'mm'}">${ANAHTAR ? `<div class="ornek">${satir(q.cozum || '')}</div>` : '<span>Çözüm:</span>'}${q.islem ? kareliYer(q.islem, q.yanYana) : ''}</div><div class="sonuc">Cevap: ${ANAHTAR ? `<span class="bos a">${kac(q.cevap)}</span>` : `<span class="bos" style="width:${TASARIM === 2 ? 40 : 34}mm"></span>`}</div></li>`).join('')}</ol>`,
  siniflandir: b => {
    const tum = b.kelimeler || karistir(b.gruplar.flatMap(g => g.uyeler), JSON.stringify(b.gruplar));
    return `<div class="kelimeler">${tum.map(k => `<span>${kac(k)}</span>`).join('')}</div><div class="gruplar" style="grid-template-columns:repeat(${b.gruplar.length},1fr)">${b.gruplar.map(g => `<div class="grup"><h4>${satir(g.ad)}</h4>${ANAHTAR ? `<div class="ornek">${g.uyeler.map(kac).join(', ')}</div>` : Array.from({ length: g.satir ?? g.uyeler.length }, () => '<div class="cizgi k"></div>').join('')}</div>`).join('')}</div>`;
  },
  kelimeavi: b => {
    const { izgara, yerler } = kelimeAvi(b.kelimeler, b.boyut || 12, b.capraz !== false);
    const isaret = new Set(ANAHTAR ? yerler.flat().map(([r, c]) => r + ',' + c) : []);
    return `<div class="avi"><table class="izgara">${izgara.map((sat, r) => `<tr>${sat.map((h, c) => `<td${isaret.has(r + ',' + c) ? ' class="a"' : ''}>${h}</td>`).join('')}</tr>`).join('')}</table>` +
      `<div class="aranan">${b.kelimeler.map(k => `<span>☐ ${kac(k.toLocaleUpperCase('tr'))}</span>`).join('')}</div></div>`;
  },
  html: b => ANAHTAR && b.anahtarHtml ? b.anahtarHtml : b.html,
  // ---- görsel soru türleri (2026-12-05; yerleşim tools/gorsel-sorular.mjs'de, tahtayla ortak) ----
  labirent: b => {
    const { R, C, hucre, yol } = labirentKur(b);
    return `<div class="lab"><span class="lgir">GİRİŞ ➜</span><table class="izg lb">${hucre.map((s, y) => `<tr>${s.map((h, x) => `<td${ANAHTAR && yol.has(y + ',' + x) ? ' class="a"' : ''}>${satir(h)}</td>`).join('')}</tr>`).join('')}</table><span class="lcik">➜ ÇIKIŞ</span></div>`;
  },
  sifre: b => {
    const { harfler, sorular } = sifreKur(b);
    return `<ol class="liste coktan">${sorular.map(q => `<li>${satir(q.s)}<div class="secenek${b.alt ? ' alt' : ''}">${q.sec.map(o => `<span class="${ANAHTAR && o.dogru ? 'dogru' : ''}"><b class="sh">${o.harf}</b> ${satir(o.metin)}</span>`).join('')}</div></li>`).join('')}</ol>` +
      `<div class="sifrek"><b>Gizli kelime:</b>${harfler.map((h, i) => `<span class="gk2"><i>${i + 1}</i><span class="kutucuk${ANAHTAR ? ' a' : ''}">${ANAHTAR ? h : ''}</span></span>`).join('')}</div>`;
  },
  resim: b => {
    const { hucre, boya } = resimKur(b);
    return `<table class="izg rs">${hucre.map((s, y) => `<tr>${s.map((h, x) => `<td${ANAHTAR && boya.has(y + ',' + x) ? ' class="a"' : ''}>${satir(h)}</td>`).join('')}</tr>`).join('')}</table>`;
  },
  // ---- somutlaştırıcı görseller (öğretmenin kararı 2026-12-22; çizim tools/gorsel-semalar.mjs, tahtayla ortak) ----
  kavram: b => `<div class="semak">${kavramHtml(b, ANAHTAR)}</div>`,
  sema: b => `<div class="semak">${semaHtml(b, ANAHTAR)}</div>`,
  grafik: b => `<div class="semak">${grafikHtml(b, ANAHTAR)}</div>`,
};

function blokHtml(b, no) {
  const ic = BLOK[b.tur]; if (!ic) throw new Error('Bilinmeyen blok türü: ' + b.tur);
  // Problem/işlem blokları öğretmenin kararıyla (2026-12-22) tek sütun: çözüm adımlarına geniş alan kalsın.
  // Kavram haritası, şema ve grafik de dar sütuna sığmaz. `genis: false` yazılırsa yine iki sütuna girer.
  const genisVar = b.genis ?? (TASARIM === 2 && ['problem', 'kareli', 'islem', 'kavram', 'sema', 'grafik'].includes(b.tur));
  const sinif = ['blok', genisVar ? 'genis' : '', b.tur === 'metin' ? 'okuma' : ''].join(' ');
  const ik = !GORSEL ? '' : b.tur === 'metin' ? `<i class="gk">${kurt()}</i>` : `<i class="gs">${simge(TUR_SIMGE[b.tur])}</i>`;
  const bas = b.baslik === false ? '' : `<h3>${b.tur === 'metin' ? '' : `<b class="no">${no}</b>`}${ik}${satir(b.baslik || '')}${b.puan ? `<em>${b.puan}</em>` : ''}</h3>`;
  return `<section class="${sinif}"${b.kenar === false ? ' data-k="0"' : ''}>${bas}${b.yonerge ? `<p class="yon">${satir(b.yonerge)}</p>` : ''}${gorselHtml(b)}${ic(b)}</section>`;
}
// gorsel: 'Baski/.../resim.png' (Codex çizimi, 2026-12-12) → bloğun sağına gömülü resim; gorselGen: genişlik (vars. 38mm)
// Dosya yoksa kesik çizgili yer tutucu basılır ve uyarı yazılır.
function gorselGom(yol) {
  let tam = kaynakYolu(KOK, yol);
  if (!fs.existsSync(tam)) { console.warn('  ⚠ resim yok: ' + yol); return null; }
  tam = kirp(tam); // çevresindeki beyaz boşluk kırpılır: aynı mm'de resim daha büyük görünür (2026-12-22)
  return `data:image/${/\.jpe?g$/i.test(tam) ? 'jpeg' : 'png'};base64,` + fs.readFileSync(tam).toString('base64');
}
// Soru başına küçük somutlaştırıcı resim (öğretmenin isteği 2026-12-22): problem, çoktan seçmeli ve yazma
// sorularında `gorsel: 'Baski/_Kaynaklar/<Ders adı>/<Konu>/resim/<ad>.png'`, `gorselGen?: '24mm'`.
// Siyah-beyaz PNG çizgi resim olur (elle kodlanmış SVG sahne YASAK — öğretmenin kararı 2026-12-19).
const soruSinif = q => (q.gorsel ? ' class="gorselli"' : '');
function soruGorsel(q) {
  if (!q.gorsel) return '';
  const src = gorselGom(q.gorsel), gen = q.gorselGen || '24mm';
  return src ? `<img class="sgorsel" src="${src}" alt="" style="width:${gen}">`
    : `<div class="sgorsel yer" style="width:${gen};height:${gen}">resim</div>`;
}
function gorselHtml(b) {
  if (!b.gorsel) return '';
  const src = gorselGom(b.gorsel), gen = b.gorselGen || '38mm';
  return src ? `<img class="bgorsel" src="${src}" alt="" style="width:${gen}">`
    : `<div class="bgorsel yer" style="width:${gen};height:${gen}">resim</div>`;
}

const CSS = KI.CSS + `
.bgorsel { float: right; margin: 0 0 1.5mm 2.5mm; height: auto; } .bgorsel.yer { border: 1px dashed #999; display: grid; place-items: center; color: #999; font-size: 9pt; }
.karelik { display: grid; gap: 2.5mm 4mm; justify-content: space-between; --k: 5.8mm; }
/* somutlaştırıcı görseller (2026-12-22): kavram haritası, akış şeması, sütun grafiği — blok genişliğince */
.semak { margin: .6mm 0 .4mm; }
.semak .sema4d { display: block; width: 100%; height: auto; }
/* soru başına küçük resim (2026-12-22): yazı resmin etrafından akar, çözüm kutusu resmin altına iner */
.liste > li.gorselli { display: flow-root list-item; }
.sgorsel { float: right; height: auto; margin: 0 0 1.5mm 2.5mm; }
.sgorsel.yer { border: 1px dashed #999; display: grid; place-items: center; color: #999; font-size: 8pt; }
.cozum, .sonuc { clear: right; }
/* çözüm alanında yazı çizgileri: işlem adımları düzgün yazılsın */
.cozum.yazilik { background-image: repeating-linear-gradient(#fff 0 7.8mm, #ccc 7.8mm 7.9mm); background-position: 0 2.2mm; }
.kkap { display: flex; flex-direction: column; gap: 1mm; } .kkap i { font-style: normal; font-weight: 700; } .kkap p { margin: 0; max-width: 62mm; }@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #ddd; }
body { font-family: "Segoe UI", "Calibri", Arial, sans-serif; color: #111; font-size: 12pt; line-height: 1.3; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.sayfa { width: 210mm; height: 297mm; margin: 0 auto 8px; background: #fff; padding: 7mm 8mm 5mm; display: flex; flex-direction: column; overflow: hidden; }
@media print { body { background: #fff; } .sayfa { margin: 0; break-after: page; } }
.ust { display: flex; align-items: stretch; gap: 3mm; border: 1.4px solid #111; border-radius: 2.5mm; padding: 1.6mm 2.6mm; margin-bottom: 2.2mm; }
.ust .ders { font-size: 9.5pt; text-transform: uppercase; letter-spacing: .4px; color: #444; }
.ust h1 { font-size: 16pt; margin: 0; line-height: 1.1; }
.ust .sol { flex: 1; min-width: 0; }
.ust .kim { font-size: 10.5pt; display: grid; grid-template-columns: auto 44mm; gap: .6mm 1.5mm; align-items: end; }
.ust .kim span { border-bottom: 1px dotted #333; height: 4.6mm; }
.ust .rozet { font-size: 10pt; border-left: 1px solid #999; padding-left: 2.4mm; display: flex; align-items: center; white-space: nowrap; }
.ust.anahtar { border-color: #c00; } .ust.anahtar h1 { color: #c00; }
.icerik { flex: 1; min-height: 0; column-count: 2; column-gap: 4mm; column-fill: balance; }
.alt { font-size: 8.5pt; color: #666; display: flex; justify-content: space-between; border-top: .6px solid #bbb; padding-top: .8mm; margin-top: 1.2mm; }
.blok { break-inside: avoid; border: 1px solid #888; border-radius: 2.2mm; padding: 1.6mm 2.2mm 1.8mm; margin: 0 0 2.2mm; }
.blok[data-k="0"] { border: none; padding: 0; }
.blok.genis { column-span: all; }
.blok h3 { font-size: 12pt; margin: 0 0 .9mm; display: flex; align-items: center; gap: 1.6mm; line-height: 1.2; }
.blok h3 em { margin-left: auto; font-style: normal; font-weight: 400; font-size: 9.5pt; color: #555; }
.no { display: inline-grid; place-items: center; min-width: 6mm; height: 6mm; border-radius: 50%; background: #111; color: #fff; font-size: 10pt; flex: none; }
.yon { margin: 0 0 1.2mm; font-size: 11pt; color: #222; font-style: italic; }
.okuma { background: #f3f3f3; border-color: #bbb; }
.okuma h3 { justify-content: center; }
.metinkutu p { margin: 0 0 1mm; text-indent: 5mm; text-align: justify; }
.metinkutu p:last-child { margin-bottom: 0; }
.liste { margin: 0; padding-left: 5.2mm; }
.liste > li { margin: 0 0 1.1mm; padding-left: .5mm; }
.liste > li:last-child { margin-bottom: 0; }
.liste.nosuz { list-style: none; padding-left: 0; }
.bos { display: inline-block; border-bottom: 1.1px solid #111; height: 4.8mm; vertical-align: -1mm; margin: 0 .6mm; }
.bos.a { border-bottom-color: #c00; color: #c00; font-weight: 700; height: auto; vertical-align: baseline; padding: 0 1mm; text-align: center; }
.kelimeler { display: flex; flex-wrap: wrap; gap: 1.2mm 1.4mm; margin: 0 0 1.4mm; padding: 1.2mm; border: 1px dashed #777; border-radius: 1.6mm; }
.kelimeler span { border: 1px solid #999; border-radius: 1.2mm; padding: 0 1.6mm; font-size: 11pt; background: #f4f4f4; }
.dy { list-style: none; margin: 0; padding: 0; }
.dy li { display: flex; gap: 1.8mm; margin: 0 0 1.1mm; align-items: flex-start; }
.dyk, .eskut { flex: none; width: 6.8mm; height: 6.8mm; border: 1.2px solid #111; border-radius: 1.2mm; display: inline-grid; place-items: center; font-weight: 700; margin-top: -.4mm; }
.dyk.a, .eskut.a { color: #c00; border-color: #c00; }
.esles { display: grid; grid-template-columns: 1fr 1fr; gap: 2mm; }
.esles .liste li { display: flex; gap: 1.4mm; align-items: flex-start; }
.harfli { list-style: none; margin: 0; padding: 0; }
.harfli li { margin: 0 0 1.1mm; }
.coktan > li { margin-bottom: 1.4mm; }
.secenek { display: flex; flex-wrap: wrap; gap: .3mm 4mm; font-size: 11.5pt; }
.secenek.alt { flex-direction: column; }
.secenek .dogru { color: #c00; font-weight: 700; outline: 1.2px solid #c00; border-radius: 1mm; padding: 0 .8mm; }
.tablo { width: 100%; border-collapse: collapse; font-size: 11.5pt; }
.tablo th, .tablo td { border: 1px solid #555; padding: .8mm 1.4mm; text-align: left; vertical-align: middle; }
.tablo th { background: #e6e6e6; font-size: 11pt; }
.tablo[data-o="1"] td, .tablo[data-o="1"] th { text-align: center; }
.tablo .bos { margin: 0; }
.tablo .bos:not(.a) { display: block; width: auto !important; height: 6.8mm; }
.tablo .bos.a { min-width: 0 !important; }
.tablo[data-y] td { height: var(--y); }
.avi { display: flex; flex-wrap: wrap; gap: 1.6mm 3mm; align-items: flex-start; }
.izgara { border-collapse: collapse; font-family: Consolas, "Courier New", monospace; font-weight: 700; font-size: 12.5pt; }
.izgara td { width: 6mm; height: 6mm; text-align: center; border: .6px solid #aaa; padding: 0; }
.izgara td.a { background: #ffd6d6; color: #c00; }
.aranan { display: flex; flex-wrap: wrap; gap: .6mm 3mm; font-size: 10.5pt; font-weight: 600; flex: 1; min-width: 26mm; }
.kutucuk { display: inline-grid; place-items: center; width: 6mm; height: 6.6mm; border: 1.2px solid #111; border-radius: 1mm; vertical-align: -1.4mm; margin: 0 .3mm; font-weight: 700; }
.kutucuk.a { color: #c00; border-color: #c00; }
.cizgi { border-bottom: 1px solid #777; height: 8.2mm; }
.cizgi.k { height: 7.2mm; }
.ornek { color: #c00; font-style: italic; margin: .6mm 0 .4mm; font-size: 11pt; }
.islemler { display: grid; gap: 2mm 2mm; }
.iskap { display: flex; gap: 1mm; align-items: flex-start; }
.iskap i { font-style: normal; font-weight: 700; font-size: 11pt; }
.islem { font-family: Consolas, "Courier New", monospace; font-size: 14pt; position: relative; letter-spacing: 1.2mm; line-height: 1.25; text-align: right; }
.isat { text-align: right; } .isat.a { color: #c00; font-weight: 700; }
.isat.bosat { height: 7.2mm; }
.isop { position: absolute; left: 0; top: 5.6mm; }
.ischizgi { border-top: 1.4px solid #111; margin: .3mm 0; }
.isara { border-bottom: 1px dashed #999; }
.cozum { border: 1px dashed #999; border-radius: 1.4mm; margin: .8mm 0; padding: .4mm 1.2mm; }
.cozum span { font-size: 9pt; color: #888; }
.sonuc { text-align: right; font-size: 11.5pt; }
.gruplar { display: grid; gap: 1.6mm; }
.grup { border: 1px solid #999; border-radius: 1.6mm; padding: .8mm 1.6mm 1.2mm; }
.grup h4 { margin: 0; font-size: 11pt; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: .5mm; }
svg text { font-family: "Segoe UI", Arial, sans-serif; }
.a, .ak { color: #c00; }
.ak-yaln { display: none; } .ANAHTAR .ak-yaln { display: inline; } .ANAHTAR .ogr-yaln { display: none; }
.lab { display: flex; align-items: center; gap: 1.2mm; }
.lab .lgir, .lab .lcik { font-size: 8pt; font-weight: 700; white-space: nowrap; }
.lab .lgir { align-self: flex-start; margin-top: 3mm; } .lab .lcik { align-self: flex-end; margin-bottom: 3mm; }
.izg { border-collapse: collapse; flex: 1; width: 100%; table-layout: fixed; }
.izg td { border: 1.2px solid #111; text-align: center; vertical-align: middle; padding: .6mm; font-size: 11pt; line-height: 1.15; height: 10.6mm; }
.izg.rs { width: auto; margin: 0 auto; } .izg.rs td { width: 12.6mm; height: 12.6mm; padding: 0; font-size: 10.5pt; font-weight: 600; }
.izg td.a { background: #ffd6d6; color: #c00; font-weight: 700; }
.sh { display: inline-grid; place-items: center; width: 5.6mm; height: 5.6mm; border: 1.2px solid #111; border-radius: 50%; font-size: 9.5pt; }
.dogru .sh { border-color: #c00; }
.sifrek { display: flex; align-items: flex-end; gap: 1.6mm; flex-wrap: wrap; margin-top: 1.4mm; padding-top: 1.2mm; border-top: 1px dashed #999; }
.gk2 { display: inline-flex; flex-direction: column; align-items: center; } .gk2 i { font-size: 8pt; font-style: normal; color: #555; }
.gk2 .kutucuk { width: 7.6mm; height: 8.1mm; font-size: 13pt; }
`;
// Eski tasarım (konu dosyasında `tasarim: 1`): 2026-12-22'den önceki punto ve çözüm alanı. Yeni konular bu eki almaz.
const CSS_ESKI = `
body { font-size: 11pt; line-height: 1.28; }
.ust .ders { font-size: 8.5pt; } .ust h1 { font-size: 15pt; } .ust .kim { font-size: 9.5pt; } .ust .rozet { font-size: 9pt; }
.alt { font-size: 7.5pt; }
.blok h3 { font-size: 11pt; } .blok h3 em { font-size: 8.5pt; }
.no { min-width: 5.6mm; height: 5.6mm; font-size: 9pt; }
.yon { margin: 0 0 1mm; font-size: 10pt; }
.bos { height: 4.4mm; } .bos.a { height: auto; }
.kelimeler span { font-size: 10pt; }
.dyk, .eskut { width: 6.2mm; height: 6.2mm; }
.secenek { font-size: 10.5pt; }
.tablo { font-size: 10.5pt; } .tablo th { font-size: 10pt; } .tablo .bos:not(.a) { height: 6.2mm; }
.izgara { font-size: 11.5pt; }
.aranan { font-size: 9.5pt; }
.kutucuk { width: 5.4mm; height: 6mm; }
.cizgi { height: 7.2mm; } .cizgi.k { height: 6.4mm; }
.ornek { font-size: 10pt; }
.iskap i { font-size: 10pt; }
.islem { font-size: 13pt; } .isat.bosat { height: 6.6mm; }
.cozum span { font-size: 8pt; } .cozum.yazilik { background-image: none; }
.sonuc { font-size: 10.5pt; }
.grup h4 { font-size: 10pt; }
.izg td { font-size: 10pt; height: 10mm; } .izg.rs td { width: 12mm; height: 12mm; font-size: 9.5pt; }
.sh { width: 5mm; height: 5mm; font-size: 8.5pt; }
.gk2 i { font-size: 7pt; } .gk2 .kutucuk { width: 7mm; height: 7.5mm; font-size: 12pt; }
.bgorsel.yer { font-size: 8pt; }
.karelik { --k: 5.2mm; }
`;

// --gorsel eki: sade, siyah-beyaz; soru alanını küçültmez
const CSS_GORSEL = `
.ust .dsim { flex: none; width: 10.5mm; height: 10.5mm; border: 1.4px solid #111; border-radius: 50%; display: grid; place-items: center; align-self: center; }
.ust .dsim svg { width: 6.4mm; height: 6.4mm; }
.ust .mas { flex: none; width: 10mm; align-self: center; opacity: .9; }
.ust { background: repeating-linear-gradient(135deg, #fff 0 2.4mm, #f3f3f3 2.4mm 3.2mm); }
.ust .sol, .ust .kim { background: #fff; border-radius: 1.4mm; padding: 0 1mm; }
.gs { flex: none; width: 5.6mm; height: 5.6mm; border: 1.2px solid #111; border-radius: 1.4mm; display: inline-grid; place-items: center; }
.gs svg { width: 4mm; height: 4mm; }
.gk { flex: none; width: 7mm; height: 7mm; display: inline-block; }
.blok h3 { border-bottom: 1px dashed #aaa; padding-bottom: .7mm; }
.okuma { background: #f6f6f6; border-style: dashed; }
.alt .kd { display: flex; align-items: center; gap: 1.6mm; color: #333; }
.alt .kd i { display: inline-flex; align-items: center; gap: .5mm; font-style: normal; }
.alt .kd svg { width: 3.8mm; height: 3.8mm; }
`;

// Taşma ve doluluk denetimi (tarayıcıda çalışır, sonucu <body data-…> içine yazar)
const DENETIM = `<script>
addEventListener('load', () => {
  const sonuc = [], tasma = [];
  document.querySelectorAll('.sayfa').forEach((s, i) => {
    const ic = s.querySelector('.icerik'); const r = ic.getBoundingClientRect();
    if (ic.scrollWidth > ic.clientWidth + 2 || ic.scrollHeight > ic.clientHeight + 2) tasma.push('Sayfa ' + (i + 1) + ' taşıyor');
    let sol = 0, sag = 0; const orta = r.left + r.width / 2; ic.querySelectorAll(':scope > .blok').forEach(b => { const br = b.getBoundingClientRect(); if (br.left >= r.right - 2) { tasma.push('Sayfa ' + (i + 1) + ': blok sayfa dışında'); return; } if (b.getClientRects().length > 1) tasma.push('Sayfa ' + (i + 1) + ': “' + (b.querySelector('h3') || b).textContent.trim().slice(0, 30) + '” iki sütuna bölündü'); const alt = br.bottom - r.top; if (br.left < orta - 5) sol = Math.max(sol, alt); if (br.right > orta + 5) sag = Math.max(sag, alt); });
    const y = v => Math.round(v / r.height * 100); sonuc.push(y(Math.max(sol, sag)) + (Math.abs(sol - sag) > r.height * 0.06 ? '(' + y(Math.min(sol, sag)) + ')' : ''));
  });
  document.body.dataset.doluluk = sonuc.join(',');
  document.body.dataset.tasma = tasma.join(' | ');
  document.body.dataset.hazir = '1';
});
</script>`;

function sayfaHtml(k, sayfa, i, toplam) {
  const ders = DERS_ADI[k.ders] || k.ders;
  const dsim = GORSEL ? `<div class="dsim">${simge(DERS_SIMGE[k.ders])}</div>` : '';
  const mas = GORSEL && !ANAHTAR ? `<div class="mas">${kurt()}</div>` : '';
  const kd = GORSEL && !ANAHTAR ? `<span class="kd">Bu sayfa benim için: <i>${simge('gulen')} kolaydı</i><i>${simge('duz')} biraz zordu</i><i>${simge('uzgun')} zordu</i></span>` : `<span>${kac(k.baslik)} · ${i + 1}/${toplam}</span>`;
  // Kâğıdın cinsi başlıkta doğru yazsın: ev ödevine "Etkinlik sayfası" demek şaşırtıyordu (2026-12-25).
  const cins = { 'ödev': 'Ev ödevi', 'değerlendirme': 'Değerlendirme' }[k.tahtaTur] || 'Etkinlik sayfası';
  const ust = `<header class="ust${ANAHTAR ? ' anahtar' : ''}">${dsim}<div class="sol"><div class="ders">${kac(ders)} · ${cins} ${i + 1}/${toplam}</div><h1>${kac(k.baslik)}${ANAHTAR ? ' — CEVAP ANAHTARI' : ''}</h1></div>` +
    (k.kimliksiz || ANAHTAR || (GORSEL && i > 0) ? '' : `<div class="kim"><b>Ad Soyad:</b><span></span><b>No / Tarih:</b><span></span></div>`) + `${mas}</header>`;
  return `<div class="sayfa">${ust}<main class="icerik">${sayfa.map(b => blokHtml(b, ++NO)).join('')}</main><footer class="alt"><span>${kac(ders)}${GORSEL ? ` · ${i + 1}/${toplam}` : ''}</span>${kd}</footer></div>`;
}
let NO = 0;
function belge(k, anahtar) {
  ANAHTAR = anahtar; NO = 0;
  const govde = k.sayfalar.map((s, i) => sayfaHtml(k, s, i, k.sayfalar.length)).join('');
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${kac(k.baslik)}${anahtar ? ' — Cevap Anahtarı' : ' — Etkinlik Sayfası'}</title><style>${CSS}${TASARIM === 1 ? CSS_ESKI : ''}${GORSEL ? CSS_GORSEL : ''}${k.css || ''}</style></head><body class="${anahtar ? 'ANAHTAR' : ''}">${govde}${DENETIM}</body></html>`;
}

// ---------- tarayıcı ----------
const TAR = [process.env.SKETCHNOTE_TARAYICI, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .find(p => p && fs.existsSync(p));
const profil = arg.find(a => a.startsWith('--tarayici-profili='));
const ORTAK = ['--headless', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', ...(process.platform !== 'win32' || arg.includes('--no-sandbox') ? ['--no-sandbox'] : []), ...(profil ? ['--user-data-dir=' + path.resolve(profil.split('=').slice(1).join('='))] : [])];
const calistir = (ek, dosya) => execFileSync(TAR, [...ORTAK, ...ek, pathToFileURL(dosya).href], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
const ozellik = (dom, ad) => { const m = (dom.match(/<body[^>]*>/) || [''])[0].match(new RegExp(`data-${ad}="([^"]*)"`)); return m ? m[1] : null; };

let hataVar = false;
const ozet = [];
for (const dosya of dosyalar) {
  let ad = path.basename(dosya, '.mjs');
  let k;
  try { k = (await import(pathToFileURL(dosya).href + '?t=' + Date.now())).default; }
  catch (e) { console.error(`✗ ${ad}: konu dosyası okunamadı → ${e.message}`); hataVar = true; continue; }
  GORSEL = k.gorsel !== false;
  TASARIM = k.tasarim === 1 ? 1 : 2;
  // Sayısal denetim: metindeki "a + b = [c]" kalıpları ve problemlerdeki işlem cevapları hesaplanır
  const yanlis = [];
  const sayi = s => Number(String(s).replace(/[\s.]/g, ''));
  const tara = v => {
    if (typeof v === 'string') {
      const duz = v.replace(/\{([^{}]{1,3})\}/g, '$1');
      // yalnız tek işlemli eşitlik: "a op b = c" (öncesinde ve sonrasında başka işlem yoksa)
      // sayılarda binlik ayırıcı nokta da olabilir (1.248); kalıp yine rakamla biter, cümle sonundaki nokta içeri girmez
      // 1. kalıbın ortasından başlamasın (1.248 → 248), 2. zincirin parçası olmasın (12 + 3 × 4 = 24 → 3 × 4),
      //    3. parantez içinde olmasın. "yaparız: 1.248 : 6 = 208" gibi cümlelerde kelime sonundaki iki nokta engel değildir.
      for (const m of duz.matchAll(/(?<![\d\].]\s*\[?)(?<![\d\]]\s*[+\-−x×:÷]\s*\[?)(?<![(]\s*\[?)\[?(\d{1,3}(?:[. ]\d{3})+|\d+)\]?\s*([+\-−x×:÷])\s*\[?(\d{1,3}(?:[. ]\d{3})+|\d+)\]?\s*=\s*\[?(\d{1,3}(?:[. ]\d{3})+|\d+)\]?(?!\s*[+\-−x×:÷(\d])/g)) {
        const a = sayi(m[1]), b = sayi(m[3]), c = sayi(m[4]);
        const g = m[2] === '+' ? a + b : '-−'.includes(m[2]) ? a - b : 'x×'.includes(m[2]) ? a * b : a / b;
        if (g !== c) yanlis.push(`${m[0].trim()} (doğrusu ${g})`);
      }
    } else if (Array.isArray(v)) v.forEach(tara); else if (v && typeof v === 'object') Object.values(v).forEach(tara);
  };
  tara(k.sayfalar);
  if (yanlis.length) { console.error(`✗ ${ad}: hesap hatası → ${yanlis.join(' ; ')}`); hataVar = true; }
  // Açıklayıcı cümle denetimi (öğretmenin kararı 2026-12-22): kestirme soru cümlesi uyarı verir.
  // Problem en az 2 cümle / 90 karakter, çoktan seçmeli ve yazma soruları en az 45 karakter olmalı.
  const kisa = [];
  if (TASARIM === 2) for (const sayfa of k.sayfalar) for (const b of sayfa) {
    const bak = (metin, enAz, cumle) => {
      const t = String(metin).replace(/\[[^\]]*\]/g, '____').trim();
      const cumleSayisi = (t.match(/[.!?…]/g) || []).length;
      if (t.length < enAz || (cumle && cumleSayisi < 2)) kisa.push(`“${t.slice(0, 48)}…”`);
    };
    if (b.tur === 'problem') b.sorular.forEach(q => bak(q.s, 90, true));
    else if (b.tur === 'coktan') b.sorular.forEach(q => bak(q.s, 45, false));
    else if (b.tur === 'yaz') b.sorular.forEach(q => bak(q.s, 45, false));
  }
  if (kisa.length) console.warn(`  ⚠ ${ad}: kestirme soru cümlesi (açıklayıcı yazılmalı) → ${kisa.join(' ; ')}`);
  // k.cikti: Baski/ altında özel klasör (ör. 'ZEP/hafta-11'); verilmezse Baski/<Ders>/<Konu>/ (baski-yolu.mjs)
  const hedefKlasor = k.cikti ? path.join(KOK, 'Baski', ...k.cikti.split('/')) : konuKlasoru(KOK, k);
  // Baskı HTML'i (PDF'in kaynağı) konu klasöründe görünmez: Baski/_Kaynaklar/<Ders>/<Konu>/kaynak/ (karar 2026-12-22)
  const kaynakKlasor = path.join(k.cikti ? hedefKlasor : kaynakKlasoru(hedefKlasor), 'kaynak');
  fs.mkdirSync(kaynakKlasor, { recursive: true });
  const htmlYol = path.join(kaynakKlasor, k.cikti ? ad + '.html' : ciktiAdi(k) + ').html');
  const anahtarYol = path.join(kaynakKlasor, k.cikti ? ad + '-cevap.html' : ciktiAdi(k) + ' - cevap anahtarı).html');
  try { fs.writeFileSync(htmlYol, belge(k, false)); fs.writeFileSync(anahtarYol, belge(k, true)); }
  catch (e) { console.error(`✗ ${ad}: ${e.message}`); hataVar = true; continue; }
  if (secenek.htmlYalniz || !TAR) { ozet.push(`${ad}: HTML yazıldı`); continue; }
  const dom = calistir(['--dump-dom'], htmlYol);
  const tasma = ozellik(dom, 'tasma'), dol = ozellik(dom, 'doluluk');
  const domA = calistir(['--dump-dom'], anahtarYol);
  const tasmaA = ozellik(domA, 'tasma');
  if (ozellik(dom, 'hazir') !== '1') { console.error(`✗ ${ad}: sayfa ölçülemedi`); hataVar = true; continue; }
  const pdfYol = h => path.join(hedefKlasor, path.basename(h).replace(/\.html$/, '.pdf'));
  const pdf = pdfYol(htmlYol), pdfA = pdfYol(anahtarYol);
  calistir(['--print-to-pdf=' + pdf, '--no-pdf-header-footer'], htmlYol);
  calistir(['--print-to-pdf=' + pdfA, '--no-pdf-header-footer'], anahtarYol);
  const onizleme = arg.find(a => a.startsWith('--onizleme='));
  if (onizleme) { // iki sayfa yan yana değil alt alta: 794×(1123×n) px
    const yol = path.resolve(onizleme.split('=')[1], ad + (arg.includes('--anahtar') ? '-cevap' : '') + '.png');
    calistir(['--screenshot=' + yol, `--window-size=794,${1131 * k.sayfalar.length}`, '--force-device-scale-factor=1'], arg.includes('--anahtar') ? anahtarYol : htmlYol);
  }
  fs.rmSync(anahtarYol); // anahtarın HTML'i gerekmez; PDF yeter
  const not = tasma ? `  ⚠ TAŞMA: ${tasma}` : '';
  const notA = tasmaA ? `  ⚠ ANAHTAR TAŞMA: ${tasmaA}` : '';
  if (tasma || tasmaA) hataVar = true;
  ozet.push(`${tasma || tasmaA ? '✗' : '✓'} ${ad}  doluluk %${dol.split(',').join(' / %')}${not}${notA}`);
}
if (!secenek.sessiz || hataVar) console.log(ozet.join('\n'));
process.exit(hataVar ? 2 : 0);
