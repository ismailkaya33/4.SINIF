#!/usr/bin/env node
// 4/D — ETKİNLİK SAYFASI → AKILLI TAHTA SUNUMU (öğretmenin isteği, 2026-11-30).
// Kâğıt hangi konu dosyasından basılıyorsa tahta sunumu da aynı dosyadan çıkar: sorular, sıralar, eşleştirme harfleri
// kâğıttakiyle birebir aynıdır. Tahtada her bölüm büyük yazıyla açılır; cevaplar dokundukça TEK TEK görünür.
//
// Kullanım:
//   node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs   → tek konu
//   node tools/tahta-sunum-yap.mjs --hepsi                           → bütün konular (+ tools/tahta-sunum/ içindekiler)
//   ek: --denetimsiz (Edge ile taşma denetimi yapmaz)
// Çıktı (öğretmenin isteği 2026-12-13: konu konu, kâğıdın yanında): Baski/<Ders adı>/<Konu>/<Başlık> (<tür> - tahta).html
//   tür: konu dosyasında tahtaTur: 'etkinlik' (varsayılan) | 'ödev' | 'değerlendirme'. İnternetsiz; Baski/ GitHub'a gitmez.
// Kâğıdı elle (Codex/tek HTML) yapılmış ödev ve değerlendirmelerin tahta konu dosyaları tools/tahta-sunum/ klasöründedir
//   (orada kâğıt basılmaz). Bloğa ustHtml: '<svg…>' yazılırsa (harita, şema) ekranın üstünde gösterilir.
// Şanslı numara için sınıf listesi Baski/Ayarlar/sinif-listesi.json'dan okunur (yoksa düğme çıkmaz). Liste depoya YAZILMAZ.
// Tahtada: Boşluk / → sonraki cevap, ← geri al, H hepsini göster, Esc bölümler. Cevaba dokunmak onu tek başına açar/kapatır.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { simge, TUR_SIMGE as ORTAK_TUR_SIMGE, DERS_SIMGE, kurt, kurtBoy } from './gorsel-kutuphane.mjs';
import { labirentKur, sifreKur, resimKur, GORSEL_TUR_AD } from './gorsel-sorular.mjs';
import { kavramHtml, semaHtml, grafikHtml, SEMA_TUR_AD } from './gorsel-semalar.mjs';
import { createRequire } from 'node:module';
import { konuKlasoru, ciktiAdi, kaynakYolu } from './baski-yolu.mjs';
const KI = createRequire(import.meta.url)('./kareli-islem.js'); // kareli defter işlemleri (kâğıtla ortak)

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const KLASOR = path.join(KOK, 'tools', 'etkinlik-sayfasi');
const KLASOR2 = path.join(KOK, 'tools', 'tahta-sunum');
const HEDEF = path.join(KOK, 'Baski');
const arg = process.argv.slice(2);
const mjsler = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.mjs')).sort().map(f => path.join(d, f)) : [];
const dosyalar = arg.includes('--hepsi')
  ? [...mjsler(KLASOR), ...mjsler(KLASOR2)]
  : arg.filter(a => !a.startsWith('--')).map(a => path.resolve(a));
if (!dosyalar.length) { console.error('Konu dosyası verin ya da --hepsi yazın.'); process.exit(1); }

const DERS = {
  Turkce: ['Türkçe', '#e76f51', '📖'], Matematik: ['Matematik', '#3a86ff', '🔢'], Fen: ['Fen Bilimleri', '#2a9d8f', '🔬'],
  Sosyal: ['Sosyal Bilgiler', '#9b5de5', '🗺️'], Insanhaklari: ['İnsan Hakları', '#c9871a', '⚖️'], Trafik: ['Trafik Güvenliği', '#e63946', '🚦'],
};
const TUR_IK = { metin: '📄', bosluk: '✏️', dy: '✅', eslestir: '🔗', coktan: '🔘', tablo: '📋', yaz: '📝', islem: '➗', kareli: '➗', problem: '🧩', siniflandir: '🗂️', kelimeavi: '🔍', html: '🧭', labirent: '🌀', sifre: '🔐', resim: '🎨', kavram: '🗺️', sema: '➡️', grafik: '📊', anlatim: '💡' };
const TUR_SIMGE = { ...ORTAK_TUR_SIMGE, anlatim: 'ampul' };

let SINIF = null;
if (!arg.includes('--sinif-listesiz')) {
  try { SINIF = JSON.parse(fs.readFileSync(path.join(KOK, 'Baski', 'Ayarlar', 'sinif-listesi.json'), 'utf8')); } catch { /* düğme çıkmaz */ }
}

// ---------- kâğıtla AYNI kalması gerekenler (etkinlik-sayfasi-yap.mjs'den kopya; orada değişirse burada da değişmeli) ----------
function karistir(dizi, tohum) {
  let h = 2166136261; for (const ch of tohum) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const a = dizi.slice(); const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const HARF = 'abcçdefgğhıijklmnoprs';
function kelimeAvi(kelimeler, n, capraz) {
  const ABC = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
  let h = 7; for (const k of kelimeler.join('')) h = (h * 31 + k.charCodeAt(0)) >>> 0;
  const r = () => ((h = (Math.imul(h, 1103515245) + 12345) >>> 0) / 4294967296);
  const yonler = capraz ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0]];
  for (let deneme = 0; deneme < 200; deneme++) {
    const g = Array.from({ length: n }, () => Array(n).fill('')); const yerler = []; let tamam = true;
    for (const ham of [...kelimeler].sort((a, b) => b.length - a.length)) {
      const k = [...ham.toLocaleUpperCase('tr').replace(/[^A-ZÇĞIİÖŞÜ]/g, '')];
      let kondu = false;
      for (let t = 0; t < 300 && !kondu; t++) {
        const [dr, dc] = yonler[Math.floor(r() * yonler.length)];
        const r0 = Math.floor(r() * (n - dr * (k.length - 1))), c0 = Math.floor(r() * (n - dc * (k.length - 1)));
        if (r0 < 0 || c0 < 0) continue;
        if (k.every((ch, i) => ['', ch].includes(g[r0 + dr * i][c0 + dc * i]))) {
          yerler.push(k.map((ch, i) => { g[r0 + dr * i][c0 + dc * i] = ch; return [r0 + dr * i, c0 + dc * i]; })); kondu = true;
        }
      }
      if (!kondu) { tamam = false; break; }
    }
    if (tamam) { for (const sat of g) for (let c = 0; c < n; c++) if (!sat[c]) sat[c] = ABC[Math.floor(r() * ABC.length)]; return { izgara: g, yerler }; }
  }
  throw new Error('Kelime avı yerleşmedi');
}
function islemHesap(ifade) {
  const m = ifade.replace(/\s/g, '').match(/^(\d+)([+\-x×*])(\d+)$/);
  if (!m) throw new Error('İşlem anlaşılamadı: ' + ifade);
  const a = +m[1], b = +m[3], op = m[2] === '+' ? '+' : m[2] === '-' ? '−' : '×';
  return { a, b, op, sonuc: op === '+' ? a + b : op === '−' ? a - b : a * b };
}

// ---------- yazı biçimi ----------
const kac = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  .replace(/(\d) (?=\d{3}\b)/g, '$1&nbsp;'); // "4 250" satır sonunda bölünmesin
let ADIM = 0; // bir ekrandaki cevap sırası
const cvp = (ic, sinif = '') => `<span class="c ${sinif}" data-s="${ADIM++}">${ic}</span>`;
function bicim(t) { return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<u>$1</u>'); }
function satir(s) { // [cevap] → açılır boşluk, {7} → açılır kutucuk
  let t = kac(s);
  t = t.replace(/\] (?=(?:lardır|lerdir|ları|leri|lara|lere|lar|ler|dır|dir|dur|dür|tır|tir|dan|den|tan|ten|nın|nin|yı|yi|yu|yü|ya|ye|ı|i|u|ü|a|e)(?![a-zçğıöşü]))/g, ']').replace(/\] (?=[.,;:!?)])/g, ']');
  t = bicim(t);
  t = t.replace(/\{([^{}]{1,3})\}/g, (_, c) => cvp(c, 'kutu'));
  t = t.replace(/\[([^\]]*)\]/g, (_, c) => cvp(c || '—', 'bos'));
  return t;
}
const duz = s => bicim(kac(s)); // cevap içermeyen yazı

function cozumAdimlari(metin) {
  return metin.split(/;|\.\s+|,\s+(?=\d)/).map(p => p.trim().replace(/\.$/, '').trim()).filter(Boolean);
}

// Bölme köşesinin modeli sağda/altta boş kareler bırakır; çözüm kutusunda bu boşluk
// ekranı gereksiz uzatıp yazıyı küçültüyordu. Gerçekten çizilen en son satır/sütuna kırpar.
function kirp(model) {
  const satirlar = [...model.hucre.map(h => h.r), ...model.cizgi.map(l => l.yatay ? l.r : l.r2)];
  const sutunlar = [...model.hucre.map(h => h.c), ...model.cizgi.map(l => l.yatay ? l.c2 : l.c)];
  if (!satirlar.length || !sutunlar.length) return model;
  return { ...model, satir: Math.max(...satirlar), sutun: Math.max(...sutunlar) };
}

function cozumAdimi(parca, sira, acik = false) {
  const rozet = `<span class="no">${sira}</span>`;
  const kutu = icerik => cvp(`${rozet}<span class="cadim-ic">${icerik}</span>`, acik ? 'cadim acik sabit' : 'cadim');
  const sayi = String.raw`\d+(?:[. \u00a0\u202f]\d{3})*`;
  const desen = new RegExp(`(${sayi})\\s*([+−–×x*:÷-])\\s*(${sayi})\\s*=\\s*(${sayi})`, 'g');
  let esitlik;
  for (let eslesme; (eslesme = desen.exec(parca));) {
    esitlik = eslesme;
    desen.lastIndex -= eslesme[4].length; // Sonuç, bir sonraki eşitliğin ilk terimi olabilir.
  }
  if (!esitlik) return kutu(duz(parca));

  const [ifade, a, isaret, b, sonuc] = esitlik;
  let onyazi = parca.slice(0, esitlik.index);
  const sonyazi = parca.slice(esitlik.index + ifade.length).trim();
  const rakamlar = n => n.replace(/\D/g, '');
  // Defterde olduğu gibi: alt alta işlemde binlik ayracı yok, basamaklar birebir hizalanır.
  const yaz = n => kac(rakamlar(n));
  const simge = op => op.replace(/[-–]/, '−').replace(/[x*]/, '×').replace('÷', ':');
  const op = simge(isaret);
  const toplamsal = op === '+' || op === '−';
  // Zincir toplamlarında ilk terimleri de aynı işlemin satırları olarak göster.
  const onTerimler = toplamsal ? onyazi.match(new RegExp(`(?:${sayi}\\s*[+−–-]\\s*)+$`)) : null;
  const terimler = (onTerimler?.[0] ?? '').concat(a).split(/\s*([+−–-])\s*/);
  if (onTerimler) onyazi = onyazi.slice(0, onTerimler.index);
  onyazi = onyazi.trim();
  const ust = onyazi ? `<span class="onyazi">${duz(onyazi)}</span>` : '';
  const ek = sonyazi ? `<span class="sonyazi">${duz(sonyazi)}</span>` : '';

  if (toplamsal && !onTerimler && +rakamlar(a) < 100 && +rakamlar(b) < 100) {
    return kutu(`${ust}<span class="cadim-islem"><span class="basit">${yaz(a)} ${op} ${yaz(b)} = ${yaz(sonuc)}</span>${ek}</span>`);
  }

  // Bölme, çocuklara öğretildiği gibi bölme köşesiyle yazılır (kareli-islem.js, kâğıtla ortak);
  // alt alta çıkarma düzeni bölmede yanlış görünüyordu (öğretmenin uyarısı 2026-12-25).
  if (op === ':') {
    const bolunen = +rakamlar(a), bolen = +rakamlar(b);
    // Metindeki sonuç gerçek bölümle uyuşmuyorsa (kalanlı anlatım gibi) köşe çizilmez.
    if (bolen > 0 && Math.floor(bolunen / bolen) === +rakamlar(sonuc)) {
      try {
        return kutu(`${ust}<span class="cadim-islem"><span class="cadim-kose">${KI.ciz(kirp(KI.kur(`${bolunen}:${bolen}`, false)))}</span>${ek}</span>`);
      } catch { /* desen tutmazsa aşağıdaki alt alta düzene düşer */ }
    }
  }

  const satirlar = terimler.concat(op, b);
  let dikey = `<span>${yaz(satirlar[0])}</span>`;
  for (let i = 1; i < satirlar.length; i += 2) {
    dikey += `<span><span class="op">${simge(satirlar[i])}</span>${yaz(satirlar[i + 1])}</span>`;
  }
  return kutu(`${ust}<span class="cadim-islem"><span class="islem">${dikey}<hr><span>${yaz(sonuc)}</span></span>${ek}</span>`);
}

function seritBirim({ satirlar, toplam, fark }) {
  if (toplam != null) {
    const ek = satirlar.reduce((t, s) => t + (s.ek || 0), 0);
    return (toplam - ek) / satirlar.reduce((t, s) => t + s.birim, 0);
  }
  if (fark != null && satirlar.length === 2) {
    const [kisa, uzun] = [...satirlar].sort((a, b) => a.birim - b.birim);
    if (uzun.birim !== kisa.birim) return (fark - (uzun.ek || 0) + (kisa.ek || 0)) / (uzun.birim - kisa.birim);
  }
}

function anlatimParcasi(acilis, adim) {
  return (ad, animasyon, html, ...bagli) => {
    const ilk = Math.max(acilis.get(ad), ...bagli.map(ad => acilis.get(ad)));
    return `<g data-a="${ilk}"${ilk === adim ? ` class="${animasyon}"` : ''}>${html}</g>`;
  };
}

function seritSema(serit, gorunen, parca, birim) {
  const { satirlar, toplam, fark, birimAd } = serit;
  const bas = 180, yuk = 50, ara = 78;
  const yanYana = toplam != null && satirlar.some(s => (s.degerYazi ?? s.deger) != null);
  const gen = (yanYana ? 610 : 680) / (Math.max(...satirlar.map(s => s.birim)) + (satirlar.some(s => s.ek > 0) ? .65 : 0));
  const kutu = (x, y, w, sinif = 'serit-birim') =>
    `<rect class="${sinif}" x="${x}" y="${y}" width="${w}" height="${yuk}"/>`;
  const yazi = (x, y, metin) => `<text x="${x}" y="${y}">${kac(metin)}</text>`;
  const cizgi = (d, x, y, deger, ad) => parca(ad, 'serit-belir',
    `<path class="serit-kapsam" d="${d}"/>${yazi(x, y, deger)}`);
  const bitisler = [];
  const govde = satirlar.map(({ ad, birim: adet, ek, deger, degerYazi }, i) => {
    const isaret = 'satir' + i;
    if (!gorunen.has(isaret)) return '';
    const y = 32 + bitisler.length * ara;
    const satirBirim = deger == null ? birim : deger / adet;
    const ekVar = ek && gorunen.has('ek');
    // Küçük farkların işareti de tahtadan okunacak genişlikte kalsın.
    const parcaGen = ekVar ? gen * Math.max(.25, Math.min(.65, Math.abs(ek) / (satirBirim || Math.abs(ek) * 2))) : 0;
    const uc = bas + adet * gen;
    bitisler.push(uc + Math.sign(ek || 0) * parcaGen);
    const eksik = ek < 0 ? parcaGen : 0;
    let kutular = '', degerler = '';
    for (let j = 0; j < adet; j++) {
      const x = bas + j * gen, w = gen - (j === adet - 1 ? eksik : 0);
      kutular += kutu(x, y, w);
      if (gorunen.has('birim') && satirBirim != null) {
        const metin = birimAd && w >= 110 ? `${satirBirim} ${birimAd}` : satirBirim;
        degerler += yazi(x + w / 2, y + yuk / 2, metin);
      }
    }
    let html = parca(isaret, 'serit-belir', yazi(83, y + yuk / 2, ad)) + parca(isaret, 'serit-buyur', kutular);
    if (ekVar) {
      const x = uc - eksik;
      html += parca('ek', ek > 0 ? 'serit-buyur' : 'serit-belir', kutu(x, y, parcaGen, ek > 0 ? 'serit-ek' : 'serit-eksik'), isaret);
      html += parca('ek', 'serit-belir', yazi(x + parcaGen / 2, y - 15, (ek > 0 ? '+' : '−') + Math.abs(ek)), isaret);
    }
    // Birim daha önce açıklanmışsa yeni satırın değerleri satırla birlikte belirir.
    if (degerler) html += parca('birim', 'serit-belir', degerler, isaret);
    if ((degerYazi ?? deger) != null && gorunen.has('deger' + i)) {
      const x = bitisler.at(-1) + 8;
      const etiket = degerYazi == null ? yazi(x + 49, y + yuk / 2, deger) : semaYazi(x + 49, y + yuk / 2, degerYazi, 72);
      html += parca('deger' + i, 'serit-belir',
        `<path class="serit-kapsam" d="M ${x} ${y} q 9 0 9 9 v ${yuk - 18} q 0 9 -9 9"/>` +
        etiket, isaret);
    }
    return html;
  }).join('');
  if (!bitisler.length) return '';
  const alt = 32 + (bitisler.length - 1) * ara + yuk;
  const uzun = Math.max(...bitisler), kisa = Math.min(...bitisler);
  let kapsam = '', son = alt + 10;
  if (gorunen.has('toplam') && toplam != null) {
    kapsam += cizgi(`M 880 32 q 12 0 12 12 V ${alt - 12} q 0 12 -12 12`, 944, (32 + alt) / 2, toplam, 'toplam');
  }
  if (gorunen.has('fark') && fark != null && uzun > kisa) {
    const y = alt + 21, kivrim = Math.min(12, (uzun - kisa) / 2);
    kapsam += cizgi(`M ${kisa} ${y - 12} q 0 12 ${kivrim} 12 H ${uzun - kivrim} q ${kivrim} 0 ${kivrim} -12`,
      (kisa + uzun) / 2, y + 22, fark, 'fark');
    son = y + 39;
  }
  return `<svg class="serit-sema" viewBox="0 0 1000 ${son}" role="img"><title>Şerit şeması</title>${govde}${kapsam}</svg>`;
}

const anlatimSvg = (baslik, yukseklik, html) =>
  `<svg class="anlatim-sema" viewBox="0 0 1000 ${yukseklik}" role="img"><title>${kac(baslik)}</title>${html}</svg>`;

function semaYazi(x, y, metin, gen) {
  const uzunluk = String(metin).length * .61;
  const boy = gen ? Math.max(14, Math.min(24, Math.floor(gen / Math.max(1, uzunluk)))) : 24;
  const olcu = gen && uzunluk * boy > gen ? ` textLength="${gen}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${x}" y="${y}"${boy === 24 ? '' : ` style="font-size:${boy}px"`}${olcu}>${kac(metin)}</text>`;
}

function yolSema({ tur, aralik, uclar, nesneAd, nesneSekil, toplamYazi, aralikYazi, etiketler }, gorunen, parca) {
  const kapali = tur === 'kapali';
  const bas = 64, son = 936, y = 76;
  const yaricap = 126, merkezY = 168, aci = 2 * Math.PI / aralik;
  const cemberNoktasi = (i, r = yaricap) => [500 + r * Math.sin((i - .5) * aci), merkezY - r * Math.cos((i - .5) * aci)];
  const noktalar = Array.from({ length: aralik + Number(!kapali) }, (_, i) =>
    kapali ? cemberNoktasi(i) : [bas + i * (son - bas) / aralik, y]);
  const yolCizgisi = kapali ? `<circle cx="500" cy="${merkezY}" r="${yaricap}"/>` : `<path d="M ${bas} ${y} H ${son}"/>`;
  let govde = '';
  if (gorunen.has('cizgi')) {
    const olcuY = etiketler ? 141 : 112;
    const ok = `<path class="sema-ince" d="M ${bas} ${olcuY} H ${son} M ${bas + 9} ${olcuY - 6} l -9 6 9 6 M ${son - 9} ${olcuY - 6} l 9 6 -9 6"/>`;
    const olcu = toplamYazi == null ? '' : kapali ? semaYazi(500, 321, toplamYazi) : ok + semaYazi(500, olcuY + 25, toplamYazi);
    govde += parca('cizgi', 'serit-belir', `<g class="sema-cizgi">${yolCizgisi}</g>${olcu}`);
  }
  if (gorunen.has('aralik')) {
    const centikler = noktalar.map(([x, ny], i) => kapali
      ? `M ${cemberNoktasi(i, yaricap - 8).join(' ')} L ${cemberNoktasi(i, yaricap + 8).join(' ')}`
      : `M ${x} ${ny - 11} v 22`).join(' ');
    const dis = yaricap + 9;
    const yay = aralik === 1 ? `<circle class="sema-ince" cx="500" cy="${merkezY}" r="${dis}"/>`
      : `<path class="sema-ince" d="M ${cemberNoktasi(0, dis).join(' ')} A ${dis} ${dis} 0 0 1 ${cemberNoktasi(1, dis).join(' ')}"/>`;
    const x1 = noktalar[0][0], x2 = noktalar[1]?.[0] ?? x1;
    const aralikOlcusu = aralikYazi == null ? '' : kapali
      ? yay + semaYazi(500, 16, aralikYazi)
      : `<path class="sema-ince" d="M ${x1} 62 v -7 H ${x2} v 7"/>${semaYazi((x1 + x2) / 2, 43, aralikYazi)}`;
    govde += parca('aralik', 'serit-belir', `<path class="sema-ince" d="${centikler}"/>` +
      semaYazi(500, kapali ? merkezY : 15, `${aralik} aralık`) + aralikOlcusu);
  }
  const nesne = ([x, ny], i) => {
    const sekil = nesneSekil === 'kesim'
      ? `<path class="yol-kesim" d="M ${x} ${ny - 19} v 38"/>`
      : `<circle class="yol-nokta" cx="${x}" cy="${ny}" r="${aralik > 18 ? 6 : 8}"/>`;
    return sekil + (etiketler?.[i] == null ? '' : semaYazi(x, ny + 30, etiketler[i]));
  };
  if (gorunen.has('nokta')) {
    const ic = kapali ? noktalar.map(nesne) : noktalar.slice(1, -1).map((p, i) => nesne(p, i + Number(uclar > 0)));
    if (ic.length) govde += parca('nokta', 'serit-belir', ic.join(''));
  }
  if (!kapali && gorunen.has('uc') && uclar > 0) {
    const sag = uclar === 2 ? nesne(noktalar.at(-1), aralik) : '';
    govde += parca('uc', 'serit-belir', nesne(noktalar[0], 0) + sag);
  }
  return anlatimSvg(nesneAd ? `Yol şeması · ${nesneAd}` : 'Yol şeması', kapali ? 342 : etiketler ? 186 : 158, govde);
}

function diziSema({ grup, tekrar, soru, isaret }, gorunen, parca) {
  const adet = grup.length, sira = (isaret || adet) - 1;
  const bosluk = 12, devamGen = 44, y = 48, yuk = 52;
  const grupGen = (976 - devamGen - bosluk * tekrar) / (tekrar + 1 / adet);
  const gen = grupGen / adet;
  const grupX = i => 12 + i * (grupGen + bosluk);
  const soruX = grupX(tekrar) + devamGen;
  const kutu = (x, metin, sinif) =>
    `<rect class="${sinif}" x="${x + 3}" y="${y}" width="${gen - 6}" height="${yuk}" rx="5"/>` +
    semaYazi(x + gen / 2, y + yuk / 2, metin, gen - 14);
  const grupCiz = i => {
    const x = grupX(i);
    const cerceve = `<rect class="dizi-grup" x="${x}" y="${y - 6}" width="${grupGen}" height="${yuk + 43}" rx="8"/>`;
    return cerceve + grup.map((ad, j) => kutu(x + j * gen, ad, 'serit-birim') +
      semaYazi(x + (j + .5) * gen, y + yuk + 17, i * adet + j + 1, gen - 14)).join('');
  };
  let govde = '';
  if (gorunen.has('grup')) govde += parca('grup', 'serit-belir', grupCiz(0));
  if (gorunen.has('tekrarlar')) {
    const gruplar = Array.from({ length: tekrar - 1 }, (_, i) => grupCiz(i + 1)).join('');
    govde += parca('tekrarlar', 'serit-belir', gruplar + semaYazi(soruX - devamGen / 2, y + yuk / 2, '…'));
  }
  if (gorunen.has('soru')) {
    govde += parca('soru', 'serit-belir', kutu(soruX, '', 'dizi-soru') + semaYazi(soruX + gen / 2, 25, `${soru}.`, gen - 14));
  }
  if (gorunen.has('isaret')) {
    const x = grupX(0) + sira * gen;
    if (gorunen.has('grup')) govde += parca('isaret', 'serit-belir', kutu(x, grup[sira], 'dizi-isaret'), 'grup');
    if (gorunen.has('soru')) {
      govde += parca('isaret', 'serit-belir', semaYazi(soruX + gen / 2, y + yuk / 2, grup[sira], gen - 14), 'soru');
      if (gorunen.has('grup')) {
        govde += parca('isaret', 'serit-belir',
          `<path class="dizi-bag" d="M ${x + gen / 2} 138 V 150 H ${soruX + gen / 2} V ${y + yuk + 3}"/>`, 'grup', 'soru');
      }
    }
  }
  return anlatimSvg('Örüntü şeması', 160, govde);
}

function teraziSema({ sol, sag, solDeger, sagDeger, solDegerEk, sagDegerEk }, gorunen, parca, durum, oncekiDurum) {
  const yon = { denge: 0, solAgir: -1, sagAgir: 1 };
  const egim = yon[durum], onceki = yon[oncekiDurum];
  const satirBoyu = 36, kapasite = 4;
  const sagAdet = sag.adet + Number(sag.ek != null);
  const kirisY = 69 + satirBoyu * Math.ceil(Math.max(sol.adet, sagAdet) / kapasite);
  const kayma = 24, kefeY = kirisY + 47;
  const hareket = (simdi, eski, html) => {
    if (simdi === eski) return `<g style="transform:${simdi}">${html}</g>`;
    return `<g class="terazi-hareket" style="--onceki:${eski};--sonraki:${simdi}">${html}</g>`;
  };
  const kefe = (x, taraf, veri, deger, degerEk, isaret, adet) => {
    const sutun = Math.ceil(adet / Math.max(1, Math.ceil(adet / kapasite)));
    const kutu = (i, ad, sinif) => {
      const gen = Math.min(136, 340 / sutun), satir = Math.floor(i / sutun);
      const sayi = Math.min(sutun, adet - satir * sutun);
      const kx = x + (i % sutun - sayi / 2) * gen, ky = kefeY - (satir + 1) * satirBoyu;
      return `<rect class="${sinif}" x="${kx + 2}" y="${ky}" width="${gen - 4}" height="${satirBoyu - 2}" rx="4"/>` +
        semaYazi(kx + gen / 2, ky + (satirBoyu - 2) / 2, ad, gen - 12);
    };
    let govde = `<path class="sema-ince" d="M ${x} ${kirisY} l -173 47 m 173 -47 l 173 47"/>` +
      `<path class="terazi-kefe" d="M ${x - 178} ${kefeY} h 356 q -8 16 -23 16 h -310 q -15 0 -23 -16 Z"/>`;
    if (gorunen.has(isaret)) govde += parca(isaret, 'serit-belir', Array.from({ length: veri.adet }, (_, i) => kutu(i, veri.ad, 'serit-birim')).join(''));
    const ekGorunur = gorunen.has('ek');
    if (isaret === 'sag' && veri.ek != null && ekGorunur) govde += parca('ek', 'serit-belir', kutu(veri.adet, veri.ek, 'terazi-ek'));
    const ekDegeriGoster = ekGorunur && degerEk != null;
    const etiket = ekDegeriGoster ? degerEk : deger;
    const degerIsareti = isaret + 'Deger';
    if (etiket != null && gorunen.has(degerIsareti)) {
      govde += parca(degerIsareti, 'serit-belir', semaYazi(x, kefeY + 36, etiket), ...(ekDegeriGoster ? ['ek'] : []));
    }
    const konum = egim => `translateY(${taraf * egim * kayma}px)`;
    return hareket(konum(egim), konum(onceki), govde);
  };
  const aci = Math.asin(kayma / 270) * 180 / Math.PI;
  const donus = egim => `rotate(${egim * aci}deg)`;
  const kiris = `<g class="terazi-donus" style="transform-origin:500px ${kirisY}px">${hareket(donus(egim), donus(onceki),
    `<path class="terazi-kiris" d="M 230 ${kirisY} H 770"/>`)}</g>`;
  const direk = `<path class="terazi-kefe" d="M 500 ${kirisY} l -38 104 h 76 Z"/>`;
  return anlatimSvg('Eşit kollu terazi', kefeY + 78, direk + kiris +
    kefe(230, -1, sol, solDeger, solDegerEk, 'sol', sol.adet) + kefe(770, 1, sag, sagDeger, sagDegerEk, 'sag', sagAdet));
}

function anlatimEkranlari({ s, serit, yol, dizi, terazi, adimlar }) {
  const acilis = new Map();
  let gorunen = new Set(), birim = serit && seritBirim(serit), teraziDurum = terazi?.durum ?? 'denge';
  return adimlar.map(({ yazi, goster, islem, durum }, i) => {
    const adim = i + 1;
    if (goster) {
      const yeni = new Set(goster);
      for (const ad of yeni) if (!gorunen.has(ad)) acilis.set(ad, adim);
      gorunen = yeni;
    }
    let cozum = '';
    if (islem) {
      const bolme = islem.match(/^(\d+)\s*[:÷]\s*(\d+)$/);
      const sonuc = bolme ? Math.floor(+bolme[1] / +bolme[2]) : islemHesap(islem).sonuc;
      if (serit && bolme && birim == null) birim = +bolme[1] / +bolme[2];
      cozum = cozumAdimi(`${islem} = ${sonuc}`, adim, true);
    }
    const parca = anlatimParcasi(acilis, adim);
    const oncekiDurum = teraziDurum;
    teraziDurum = durum ?? teraziDurum;
    const sema = serit ? seritSema(serit, gorunen, parca, birim)
      : yol ? yolSema(yol, gorunen, parca)
      : dizi ? diziSema(dizi, gorunen, parca)
      : teraziSema(terazi, gorunen, parca, teraziDurum, oncekiDurum);
    return `<div class="anlatim"><p class="soru">${duz(s)}</p>${sema}` +
      `<p class="anlatim-yazi">${duz(yazi)}</p>${cozum}</div>`;
  });
}

// ---------- bloklar → ekranlar (çok sorulu bloklarda her soru ayrı ekran) ----------
// Soru başına küçük resim (2026-12-22): kâğıttakiyle aynı dosya, tahtada sorunun üstünde görünür
const soruGorsel = q => { if (!q.gorsel) return ''; const tam = kaynakYolu(KOK, q.gorsel);
  return fs.existsSync(tam) ? `<img class="tgorsel sgorsel" alt="" src="data:image/${/\.jpe?g$/i.test(tam) ? 'jpeg' : 'png'};base64,${fs.readFileSync(tam).toString('base64')}">` : ''; };
const tek = h => [h];
// Şema/kavram/grafik ekranı: öğrenci hâli, boş yer varsa tıklayınca cevap hâline döner
const semaEkran = (og, ak) => og === ak ? `<div class="sh"><template><div class="og">${og}</div></template></div>`
  : cvp(`<div class="sh"><template><div class="og">${og}</div><div class="ak">${ak}</div></template></div>`, 'v takas');
// Kareli defterde adım adım işlem (2026-12-12): "Sonraki" her basışta BİR basamak ilerler, maskot balonda açıklar.
// Alt alta / yan yana düğmesiyle yazılış değişir. Ekranda en çok bir adımlı işlem olur; sırası öteki cevaplar arasında korunur.
const att = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const islemYazi = x => String(x).replace(/\s/g, '').replace(/[:÷]/, ' : ').replace(/[x×*]/, ' × ');
const adimli = (islem, yan) => `<div class="adimli" data-s="${ADIM++}" data-mod="${yan ? 'yan' : 'alt'}" data-m="${att(JSON.stringify({ alt: KI.kur(islem, false), yan: KI.kur(islem, true) }))}">` +
  '<div class="kmod"><button type="button" data-mod="alt">Alt alta</button><button type="button" data-mod="yan">Yan yana</button></div><div class="kz"></div></div>';
const BLOK = {
  anlatim: anlatimEkranlari,
  metin: b => tek(`<div class="okuma">${(Array.isArray(b.metin) ? b.metin : [b.metin]).map(p => `<p>${duz(p)}</p>`).join('')}</div>`),
  bosluk: b => tek((b.kutu ? `<div class="havuz">${b.kutu.map(k => `<span>${kac(k)}</span>`).join('')}</div>` : '') +
    `<ol class="liste${b.numarasiz ? ' nosuz' : ''}">${b.maddeler.map(m => `<li>${satir(m)}</li>`).join('')}</ol>`),
  dy: b => tek(`<ul class="dy">${b.maddeler.map(([s, d]) => `<li>${cvp(d ? 'D' : 'Y', 'kutu ' + (d ? 'd' : 'y'))}<span>${satir(s)}</span></li>`).join('')}</ul>`),
  eslestir: b => {
    const sag = karistir([...b.ciftler.map(c => c[1]), ...(b.fazla || [])], JSON.stringify(b.ciftler));
    return tek(`<div class="esles"><ol class="liste">${b.ciftler.map(c => `<li>${cvp(HARF[sag.indexOf(c[1])], 'kutu')}<span>${satir(c[0])}</span></li>`).join('')}</ol>` +
      `<ul class="harfli">${sag.map((s, i) => `<li><b>${HARF[i]})</b> ${satir(s)}</li>`).join('')}</ul></div>`);
  },
  coktan: b => b.sorular.map(q => soruGorsel(q) + `<p class="soru">${satir(q.s)}</p><div class="secenek${q.alt || q.sec.some(o => o.length > 28) ? ' alt' : ''}">${q.sec.map((o, i) =>
    i === q.d ? cvp(`<b>${'ABCD'[i]})</b> ${satir(o)}`, 'v sec') : `<span class="sec"><b>${'ABCD'[i]})</b> ${satir(o)}</span>`).join('')}</div>`),
  tablo: b => tek(`<table class="tablo${b.ortala ? ' orta' : ''}">${b.basliklar ? `<tr>${b.basliklar.map((h, i) => `<th${b.genislik ? ` style="width:${b.genislik[i]}"` : ''}>${satir(h)}</th>`).join('')}</tr>` : ''}` +
    b.satirlar.map(r => `<tr>${r.map(c => `<td>${String(c).startsWith('?') ? cvp(duz(String(c).slice(1)), 'hucre') : satir(c)}</td>`).join('')}</tr>`).join('') + '</table>'),
  yaz: b => b.sorular.map(q => soruGorsel(q) + `<p class="soru">${satir(q.s)}</p>` +
    (q.cevap ? `<div class="etiket">Örnek cevap</div>${cvp(satir(q.cevap), 'blok')}` : '<div class="etiket">Cevaplar öğrenciye göre değişir.</div>')),
  islem: b => tek(`<div class="islemler">${b.islemler.map((x, i) => {
    const { a, b: bb, op, sonuc } = islemHesap(x); const gen = Math.max(String(a).length, String(bb).length, String(sonuc).length);
    const sat = n => `<div>${String(n).padStart(gen, ' ').replace(/ /g, '&nbsp;')}</div>`;
    return `<div class="iskap"><i>${String.fromCharCode(97 + i)})</i><div class="islem">${sat(a)}<div><span class="op">${op}</span>${String(bb).padStart(gen, ' ').replace(/ /g, '&nbsp;')}</div><hr>${cvp(String(sonuc).padStart(gen, ' ').replace(/ /g, '&nbsp;'), 'sonuc')}</div></div>`;
  }).join('')}</div>`),
  kareli: b => b.islemler.map(x => { const q = typeof x === 'string' ? { islem: x } : x;
    return `<p class="soru">${q.s ? satir(q.s) : kac(islemYazi(q.islem))}</p>${adimli(q.islem, b.yanYana)}`; }),
  // problem adım adım (2026-12-12): verilenler → istenen → çözüm satırları tek tek → (kareli işlem) → cevap
  problem: b => b.sorular.map(q => soruGorsel(q) + `<p class="soru">${satir(q.s)}</p>` +
    (q.verilen ? `<div class="etiket">Verilenler</div>${cvp(satir(q.verilen), 'blok coz')}` : '') +
    (q.istenen ? `<div class="etiket">İstenen</div>${cvp(satir(q.istenen), 'blok coz')}` : '') +
    (q.cozum ? `<div class="etiket">Çözüm</div>${cozumAdimlari(q.cozum).map((p, i) => cozumAdimi(p, i + 1)).join('')}` : '') +
    (q.islem ? `<div class="etiket">İşlem</div>${adimli(q.islem, q.yanYana)}` : '') +
    `<div class="etiket">Cevap</div>${cvp(duz(q.cevap), 'blok son')}`),
  siniflandir: b => {
    const tum = b.kelimeler || karistir(b.gruplar.flatMap(g => g.uyeler), JSON.stringify(b.gruplar));
    return tek(`<div class="havuz">${tum.map(k => `<span>${kac(k)}</span>`).join('')}</div><div class="gruplar" style="grid-template-columns:repeat(${b.gruplar.length},1fr)">` +
      b.gruplar.map(g => `<div class="grup"><h4>${satir(g.ad)}</h4>${cvp(g.uyeler.map(kac).join(', '), 'blok')}</div>`).join('') + '</div>');
  },
  kelimeavi: b => {
    const { izgara, yerler } = kelimeAvi(b.kelimeler, b.boyut || 12, b.capraz !== false);
    const isaret = new Set(yerler.flat().map(([r, c]) => r + ',' + c));
    return tek(cvp(`<table class="izgara">${izgara.map((s, r) => `<tr>${s.map((h, c) => `<td${isaret.has(r + ',' + c) ? ' class="a"' : ''}>${h}</td>`).join('')}</tr>`).join('')}</table>`, 'v avi') +
      `<div class="havuz">${b.kelimeler.map(k => `<span>${kac(k.toLocaleUpperCase('tr'))}</span>`).join('')}</div>`);
  },
  // görsel soru türleri: yerleşim kâğıtla ortak (gorsel-sorular.mjs); tıklayınca doğru yol/kutular/harfler açılır
  labirent: b => {
    const { hucre, yol } = labirentKur(b);
    return tek(`<div class="lab"><span class="lgir">GİRİŞ ➜</span>${cvp(`<table class="izg">${hucre.map((s, y) => `<tr>${s.map((h, x) => `<td${yol.has(y + ',' + x) ? ' class="a"' : ''}>${duz(h)}</td>`).join('')}</tr>`).join('')}</table>`, 'v avi')}<span class="lcik">➜ ÇIKIŞ</span></div>`);
  },
  sifre: b => {
    const { harfler, sorular } = sifreKur(b);
    // her soru ayrı ekran; son ekranda gizli kelime harf harf açılır
    return [...sorular.map((q, i) => `<p class="soru">${i + 1}. ${satir(q.s)}</p><div class="secenek${b.alt ? ' alt' : ''}">${q.sec.map(o =>
      o.dogru ? cvp(`<b>${o.harf})</b> ${satir(o.metin)}`, 'v sec') : `<span class="sec"><b>${o.harf})</b> ${satir(o.metin)}</span>`).join('')}</div>`),
      `<div class="sifrek"><b>Gizli kelime:</b> ${harfler.map(h => cvp(h, 'kutu')).join('')}</div>`];
  },
  resim: b => {
    const { hucre, boya } = resimKur(b);
    return tek(cvp(`<table class="izg rs">${hucre.map((s, y) => `<tr>${s.map((h, x) => `<td${boya.has(y + ',' + x) ? ' class="a"' : ''}>${duz(h)}</td>`).join('')}</tr>`).join('')}</table>`, 'v avi'));
  },
  // somutlaştırıcı görseller (2026-12-22): kâğıtla aynı çizim; boş bırakılan yerler tıklayınca açılır
  kavram: b => tek(semaEkran(kavramHtml(b, false), kavramHtml(b, true))),
  sema: b => tek(semaEkran(semaHtml(b, false), semaHtml(b, true))),
  grafik: b => tek(semaEkran(grafikHtml(b, false), grafikHtml(b, true))),
  // kâğıda özel şekiller (yön gülü, kutulu çarpma…) kendi kâğıt CSS'iyle ayrı bir "gölge" içinde çizilir; tahtanın görünüşünü bozmaz
  html: b => tek(b.anahtarHtml ? cvp(`<div class="sh"><template><div class="og">${b.html}</div><div class="ak">${b.anahtarHtml}</div></template></div>`, 'v takas')
    : `<div class="sh"><template><div class="og">${b.html}</div></template></div>`),
};

function ekranlar(k) {
  const liste = []; let no = 0, anlatimNo = 0;
  const sayfaEkranlari = (sayfa, sayfaNo) => {
    let metinEkran = null;
    sayfa.forEach(b => {
      const anlatim = b.tur === 'anlatim';
      // Anlatım kartlarının kimliği ayrı, kâğıttaki bölüm numaraları aynı.
      const blokNo = anlatim ? -(++anlatimNo) : ++no;
      const f = BLOK[b.tur]; if (!f) throw new Error('Bilinmeyen blok türü: ' + b.tur);
      ADIM = 0; const parcalar = f(b); // cevaplar data-s sırasıyla açılır (ekran içinde artan sıra yeter)
      if (b.gorsel && !b.ustHtml) { // kâğıttaki Codex resmi tahtada da (gömülü; dosya yoksa atlanır)
        const tam = kaynakYolu(KOK, b.gorsel);
        if (fs.existsSync(tam)) parcalar[0] = `<img class="tgorsel" alt="" src="data:image/${/\.jpe?g$/i.test(tam) ? 'jpeg' : 'png'};base64,${fs.readFileSync(tam).toString('base64')}">` + parcalar[0];
      }
      if (b.ustHtml) parcalar[0] = b.ustYan // ustYan: şekil solda, soru sağda (geniş harita için)
        ? `<div class="yanyana"><div class="ustsekil">${b.ustHtml}</div><div>${parcalar[0]}</div></div>`
        : `<div class="ustsekil">${b.ustHtml}</div>` + parcalar[0];
      parcalar.forEach((html, i) => liste.push({
        no: blokNo, tur: b.tur, ik: TUR_IK[b.tur] || '•', baslik: b.baslik === false ? '' : (b.baslik || ''), yonerge: b.yonerge || '',
        alt: anlatim || parcalar.length > 1 ? `${anlatim ? 'Adım' : 'Soru'} ${i + 1}/${parcalar.length}` : '', sayfa: sayfaNo, html,
        metin: b.tur === 'metin' ? null : metinEkran,
      }));
      if (b.tur === 'metin') metinEkran = liste.length - 1;
    });
  };
  sayfaEkranlari((k.tahtaAnlatim || []).map(b => ({ ...b, tur: 'anlatim' })), 0);
  k.sayfalar.forEach((sayfa, si) => sayfaEkranlari(sayfa, si + 1));
  return liste.map(e => ({ ...e, baslik: e.baslik.replace(/\*\*|__/g, ''), yonerge: duz(e.yonerge) }));
}

// ---------- sayfa ----------
// html bloklarının gölge içi CSS'i: kâğıttaki temel sınıflar + konu dosyasının kendi css'i. Tahtada 1,6 kat büyük.
const KAGIT_CSS = ':host{display:block;zoom:1.6;font-family:"Segoe UI",Arial,sans-serif;font-size:11pt;line-height:1.28;color:#111}' +
  '.ak{display:none}:host-context(.acik) .ak{display:block}:host-context(.acik) .og{display:none}' +
  '.ornek,.a,.ak .a{color:#c00}.ornek{font-style:italic}svg{max-width:100%;height:auto}' +
  '.kutucuk{display:inline-grid;place-items:center;width:5.4mm;height:6mm;border:1.2px solid #111;border-radius:1mm;font-weight:700}.kutucuk.a{border-color:#c00}' +
  '.bos{display:inline-block;border-bottom:1.1px solid #111;height:4.4mm;margin:0 .6mm}.bos.a{color:#c00;font-weight:700;height:auto;border-bottom-color:#c00}' +
  '.ak-yaln{display:none}.ak .ak-yaln{display:inline}.ak .ogr-yaln{display:none}';
const CSS = `
:root{--zemin:#f6f4ef;--yazi:#1f2a44;--soluk:#6b7690;--yesil:#2a9d8f;--o:1}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif;color:var(--yazi);overflow:hidden;
  background:radial-gradient(circle at 8% 10%,color-mix(in srgb,var(--c) 18%,transparent) 0 11%,transparent 12%),radial-gradient(circle at 94% 90%,#dff3ef 0 13%,transparent 14%),var(--zemin)}
button{font:inherit;cursor:pointer;color:inherit}button:focus-visible{outline:5px solid #ffd166;outline-offset:3px}
.ekran{position:absolute;inset:0;display:flex;flex-direction:column;padding:2.2vh 2.6vw}.gizli{display:none!important}
header{display:flex;align-items:center;gap:1.4vw}
h1{margin:0;font-size:4.6vh;line-height:1.15}h1 small{display:block;font-size:2.3vh;color:var(--soluk);font-weight:600}
.dg{border:0;background:#fff;border-radius:999px;padding:1vh 1.5vw;font-size:2.4vh;font-weight:800;box-shadow:0 .5vh 0 #0001;white-space:nowrap}
.dg.ana{background:var(--c);color:#fff}
.sayfaad{grid-column:1/-1;font-size:2.4vh;font-weight:900;color:var(--soluk);margin-top:.6vh;text-transform:uppercase;letter-spacing:.5px}
.kartlar{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:min-content;gap:1.6vh 1.4vw;margin-top:2vh;overflow:auto;align-content:start;padding-bottom:1vh}
.kart{border:0;border-radius:2.4vh;background:#fff;display:flex;align-items:center;gap:1.1vw;padding:1.5vh 1.3vw;text-align:left;box-shadow:0 .8vh 0 color-mix(in srgb,var(--c) 30%,transparent),0 1.6vh 3vh #0001}
.kart .no{flex:none;width:7vh;height:7vh;border-radius:50%;background:var(--c);color:#fff;font-size:3.8vh;font-weight:900;display:grid;place-items:center}
.kart .ik{font-size:4.4vh}.kart b{display:block;font-size:2.6vh;line-height:1.2}.kart small{display:block;font-size:1.9vh;color:var(--soluk)}
.kart.bakildi{opacity:.55}
.ust{display:flex;align-items:center;gap:1vw;flex-wrap:wrap}
.rozet{background:var(--c);color:#fff;font-weight:900;border-radius:999px;padding:.7vh 1.6vw;font-size:3vh}
.ust h2{margin:0;font-size:3.4vh;flex:1;min-width:20vw}.ust h2 small{font-size:2.3vh;color:var(--soluk);margin-left:.8vw}
.sag{display:flex;gap:.6vw;align-items:center}
.sayac{font-size:4.4vh;font-weight:900;min-width:7vw;text-align:center}.sayac.az{color:#c0392b}
.sans{font-size:2.6vh;font-weight:800}.sans b{display:inline-block;background:#ffd166;border-radius:1.4vh;padding:.2vh .8vw;font-size:3.6vh;margin:0 .4vw}
.yon{margin:1.4vh 0 0;font-size:2.7vh;color:#3b4560;font-style:italic;line-height:1.35}
.kutuk{flex:1;min-height:0;margin:1.8vh 0;background:#fff;border-radius:3vh;padding:3vh 2.6vw;box-shadow:0 1.2vh 0 var(--c),0 3vh 6vh #0001;overflow:auto}
.icerik{font-size:calc(3.6vh * var(--o));line-height:1.45}
.alt{display:flex;gap:1vw;align-items:center}.alt .ilerleme{font-size:2.4vh;color:var(--soluk);font-weight:800}
.buyuk{border:0;border-radius:2.2vh;padding:1.6vh 2.6vw;font-size:3vh;font-weight:900;color:#fff;background:var(--c);box-shadow:0 .7vh 0 #0003}
.buyuk.ik2{background:#fff;color:var(--yazi)}
/* cevaplar: gizliyken yer tutar, dokununca açılır */
.c{cursor:pointer;border-radius:.4em;transition:background .2s,color .2s}
.c:not(.v):not(.acik){color:transparent!important;background:repeating-linear-gradient(-45deg,#eef1f8 0 .4em,#e2e7f2 .4em .8em);outline:.12em dashed #9aa6c4}
.c:not(.v):not(.acik) *{color:transparent!important;border-color:transparent!important}
.c.acik{color:#0f7a6c;background:#e3f6f3}
.c.bos{display:inline-block;min-width:3em;padding:0 .35em;text-align:center;font-weight:800;line-height:1.25}
.c.kutu{display:inline-grid;place-items:center;min-width:1.5em;height:1.5em;font-weight:900;flex:none;margin-right:.5em;padding:0 .2em}
.c.kutu.acik.y{color:#c0392b;background:#fdecea}
.c.blok{display:block;padding:.5em .8em;margin:.3em 0 .6em}.c.son{font-weight:900;font-size:1.15em}
.c.hucre{display:block;min-height:1.4em;padding:.1em .3em}
.c.sec.acik{outline:.18em solid var(--yesil);background:#e3f6f3}
.c.sonuc{display:block}
.avi.acik td.a{background:#ffd6d6;color:#c0392b}
.lab{display:flex;align-items:center;gap:.6em}.lab .lgir,.lab .lcik{font-weight:900;color:var(--c);white-space:nowrap}
.lab .lgir{align-self:flex-start;margin-top:1em}.lab .lcik{align-self:flex-end;margin-bottom:1em}.lab .c{flex:1}
.izg{border-collapse:collapse;width:100%;table-layout:fixed}
.izg td{border:.15em solid var(--yazi);text-align:center;vertical-align:middle;padding:.35em .2em;line-height:1.15;background:#fff}
.izg.rs{width:auto;margin:0 auto}.izg.rs td{width:10vh;height:10vh;padding:0;font-weight:800}.avi.acik .izg.rs td.a{background:var(--c);color:#fff}
.sifrek{display:flex;align-items:center;gap:.4em;flex-wrap:wrap;margin-top:.8em}
.takas.acik{background:none}.sh{display:block}
.soru{margin:0 0 .6em;font-weight:700}
.etiket{font-size:.72em;font-weight:900;color:#5a6480;text-transform:uppercase;letter-spacing:.05em;margin-top:.5em}
.liste{margin:0;padding-left:1.4em}.liste>li{margin:0 0 .5em}.liste.nosuz{list-style:none;padding-left:0}
.havuz{display:flex;flex-wrap:wrap;gap:.35em .5em;margin:0 0 .7em;padding:.4em;border:.1em dashed #9aa6c4;border-radius:.5em}
.havuz span{background:#f4f6fb;border:.06em solid #c5cde0;border-radius:.4em;padding:.05em .5em;font-size:.85em;font-weight:700}
.dy{list-style:none;margin:0;padding:0}.dy li,.esles .liste li{display:flex;align-items:flex-start;margin:0 0 .5em}
.esles{display:grid;grid-template-columns:1fr 1fr;gap:1.2em}.harfli{list-style:none;margin:0;padding:0}.harfli li{margin:0 0 .5em}
.secenek{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:.5em 2em}.secenek.alt{grid-template-columns:1fr}
.sec{padding:.2em .5em;border-radius:.4em;background:#f4f6fb}
.tablo{width:100%;border-collapse:collapse;font-size:.9em}.tablo th,.tablo td{border:.08em solid #8a94ad;padding:.3em .5em;text-align:left;vertical-align:middle}
.tablo th{background:#eef1f8}.tablo.orta td,.tablo.orta th{text-align:center}
.islemler{display:flex;flex-wrap:wrap;gap:1em 2.4em}.iskap{display:flex;gap:.4em}.iskap i{font-style:normal;font-weight:900}
.islem{font-family:Consolas,"Courier New",monospace;font-size:1.25em;text-align:right;letter-spacing:.12em;line-height:1.2}
.islem .op{float:left;margin-right:.3em}.islem hr{border:0;border-top:.1em solid var(--yazi);margin:.1em 0}
.gruplar{display:grid;gap:.8em}.grup{border:.08em solid #9aa6c4;border-radius:.5em;padding:.3em .6em}.grup h4{margin:0 0 .2em;text-align:center;font-size:.95em}
.izgara{border-collapse:collapse;font-family:Consolas,monospace;font-weight:700;margin-bottom:.6em}.izgara td{width:1.5em;height:1.5em;text-align:center;border:.04em solid #c5cde0;padding:0}
.okuma p{margin:0 0 .6em;text-indent:1.5em;text-align:justify}.ustsekil{margin:0 0 .5em}.ustsekil svg{display:block;width:auto;max-width:100%;height:40vh;margin:0 auto}.yanyana{display:grid;grid-template-columns:1.25fr 1fr;gap:1.2em;align-items:center}.yanyana .ustsekil svg{height:auto;max-height:62vh;width:100%}

.tgorsel{float:right;width:calc(30vh * var(--o));height:auto;margin:0 0 .5em 1em;border-radius:1vh}
/* 2026-12-12: kareli adım adım işlem, maskot balonu, kalem, sürükle-bırak, işaretleme, çevrilen cevap */
.adimli{--k:calc(min(7.5vh,4.4vw) * var(--o));display:flex;gap:1.2em;align-items:flex-start;margin:.2em 0 .6em}
.kmod{display:flex;flex-direction:column;gap:.4em;font-size:.6em}.kmod button{border:.12em solid var(--c);background:#fff;border-radius:999px;padding:.3em .9em;font-weight:800}
.kmod button.on{background:var(--c);color:#fff}.kz .kareli{background-color:#fff}
.mk{width:9vh;flex:none}.bal{flex:1;display:flex;align-items:center;gap:.8vw;min-width:0}
.balyazi{flex:1;background:#fff8e6;border:.3vh solid #f2d27a;border-radius:2vh;padding:1vh 1.2vw;font-size:2.9vh;line-height:1.3;position:relative}
.balyazi:empty{visibility:hidden}.balyazi::before{content:"";position:absolute;left:-1.4vh;top:40%;border:.9vh solid transparent;border-right-color:#f2d27a;border-left:0}
#kalem{position:fixed;z-index:4;touch-action:none;cursor:crosshair}#kalem.kapali{pointer-events:none}
.dg.on{background:#ffd166}
.havuz span{touch-action:none;cursor:grab;user-select:none}.havuz span.secili{outline:.15em solid var(--c);background:#fff}
.havuz span.yerde{opacity:.25;cursor:default}.ucan{position:fixed;z-index:6;pointer-events:none;background:#fff;border:.06em solid var(--c);border-radius:.4em;padding:.05em .5em;font-weight:700;box-shadow:0 1vh 2vh #0003}
.yerler{display:flex;flex-wrap:wrap;gap:.3em;margin:.2em 0}.yerler span{background:#e3f6f3;color:#0f7a6c;border-radius:.4em;padding:0 .4em;font-weight:700;font-size:.85em}
.sec:not(.c){cursor:pointer}.sec.yok{background:#fdecea;color:#c0392b;text-decoration:line-through}
.salla{animation:salla .4s}@keyframes salla{25%{transform:translateX(-.3em)}75%{transform:translateX(.3em)}}
@media (prefers-reduced-motion:no-preference){.c.kutu.acik,.c.bos.acik,.c.blok.acik,.c.hucre.acik{animation:cevir .35s ease-out}@keyframes cevir{from{transform:perspective(30em) rotateX(90deg)}}}
.perde{position:fixed;inset:0;background:#0007;display:grid;place-items:center;z-index:5}
.perde>div{background:#fffdf7;border-radius:3vh;padding:3vh 3vw;width:min(90vw,1400px);max-height:88vh;overflow:auto;font-size:3.4vh;line-height:1.5;position:relative}
.perde h3{margin:0 0 1vh;font-size:3.2vh}
@media (prefers-reduced-motion:no-preference){.kutuk{animation:gir .25s ease-out}@keyframes gir{from{opacity:0;transform:translateY(1.5vh)}}}
/* Adım kutusu em ile ölçülür ki ekrana sığdırma (--o) çalışsın; vh kullanılmaz. */
.cadim{display:block;position:relative;margin:.35em 0;padding:.3em .6em .3em 2.9em;border-left:.3em solid var(--c);border-radius:.5em;background:#f4f6fb;font-weight:800}
.cadim .no{position:absolute;top:.35em;left:.55em;display:grid;place-items:center;width:1.9em;height:1.9em;border-radius:50%;color:#fff;font-weight:900}
.cadim.acik .no{background:var(--c)}
.cadim-ic{display:block;min-height:1.9em}
.cadim .onyazi,.cadim .sonyazi{font-size:.78em;color:#3b4560}
.cadim .onyazi{display:block;margin-bottom:.1em}
.cadim-islem{display:inline-flex;gap:.4em;align-items:flex-end}
.cadim .islem{font-size:1.5em;font-weight:800;line-height:1.15;color:#1b2430}
.cadim.acik .islem{color:inherit}
.cadim .islem>span{display:block;white-space:nowrap}
.cadim .islem .op{margin-right:.4em}
.cadim .islem hr{border-top:.12em solid currentColor}
.cadim .basit{font-size:1.45em;font-weight:800;white-space:nowrap}
/* Bölme köşesi: kareli zemin, uzaktan okunacak kare boyu; --o ile birlikte küçülür. */
.cadim-kose{--k:calc(min(6vh,3.6vw) * var(--o,1));display:inline-block;margin:.15em 0}
.cadim-kose .kareli{background-color:#fff}
/* Kapalıyken kareli zemin ve çizgiler de görünmesin (yazı gizleme kuralı onları kapatmaz). */
.cadim:not(.acik) .cadim-kose{visibility:hidden}
`;

const CSS_ANLATIM = yeniSema => `
.kutuk.anlatim-kutu{animation:none}
.anlatim .soru{font-size:.9em;margin:0 0 .3em}
.anlatim-yazi{font-size:1.15em;font-weight:800;margin:.2em 0}
.anlatim .cadim.sabit{cursor:default}
.serit-sema{display:block;width:100%;max-height:45vh}
.serit-sema text{fill:var(--yazi);font-size:24px;font-weight:800;text-anchor:middle;dominant-baseline:central}
.serit-birim,.serit-ek,.serit-eksik,.serit-kapsam{stroke:var(--yazi);stroke-width:3}
.serit-birim{fill:#cfe8ff}.serit-ek{fill:#ffd193}.serit-eksik{fill:none;stroke:#9b4908;stroke-dasharray:8 5}
.serit-kapsam{fill:none}
.serit-buyur{transform-box:fill-box;transform-origin:left;animation:serit-buyur .35s ease-out both}
.serit-belir{animation:serit-belir .35s ease-out both}
@keyframes serit-buyur{from{transform:scaleX(0)}}
@keyframes serit-belir{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.serit-buyur,.serit-belir{animation:none}}
${yeniSema ? `.anlatim-sema{display:block;width:100%;max-height:45vh}
.anlatim-sema text{fill:var(--yazi);font-size:24px;font-weight:800;text-anchor:middle;dominant-baseline:central}
.sema-cizgi,.sema-ince,.dizi-bag,.terazi-kiris{fill:none;stroke:var(--yazi);stroke-linecap:round;stroke-linejoin:round}
.sema-cizgi{stroke-width:4}.sema-ince{stroke-width:2}
.yol-nokta{fill:var(--yazi);stroke:#cfe8ff;stroke-width:2}
.yol-kesim{fill:none;stroke:#9d3e32;stroke-width:4;stroke-dasharray:6 4}
.dizi-grup{fill:none;stroke:var(--yazi);stroke-opacity:.45;stroke-width:1.5}
.dizi-soru,.dizi-isaret,.terazi-kefe,.terazi-ek{stroke:var(--yazi);stroke-width:3}
.dizi-soru{fill:none;stroke-dasharray:6 4}.dizi-isaret{fill:#ffd193;stroke-width:4}
.dizi-bag{stroke-width:1.5;stroke-dasharray:4 4}
.terazi-kiris{stroke-width:8}.terazi-kefe{fill:#cfe8ff}.terazi-ek{fill:#ffd193;stroke-dasharray:6 4}
.terazi-donus>g{transform-origin:inherit}
.terazi-hareket{transform:var(--sonraki);animation:terazi-egim .5s ease-in-out}
@keyframes terazi-egim{from{transform:var(--onceki)}}
@media (prefers-reduced-motion:reduce){.terazi-hareket{animation:none}}
` : ''}`;

const CSS_GORSEL = `
.dsim{display:inline-grid;place-items:center;width:1.5em;height:1.5em;border-radius:50%;border:.08em solid var(--c);color:var(--c);vertical-align:middle;margin-right:.2em}
.dsim svg{width:.95em;height:.95em}
.kart .ik{display:grid;place-items:center;width:6vh;height:6vh;border-radius:1.4vh;border:.3vh solid var(--c);color:var(--c);flex:none}
.kart .ik svg{width:4vh;height:4vh}
.bik{display:inline-grid;place-items:center;width:1.3em;height:1.3em;border-radius:.3em;border:.08em solid var(--c);color:var(--c);vertical-align:middle;margin-right:.35em}
.bik svg{width:.85em;height:.85em}
`;
function motor() { /* tarayıcıda çalışır */
  const $ = id => document.getElementById(id);
  let i = -1, acilan = [], zam = null;
  const goruldu = new Set();
  function liste() {
    i = -1; $('sunum').classList.add('gizli'); $('ana').classList.remove('gizli'); durdur();
    if ($('kalemBtn').classList.contains('on')) $('kalemBtn').click(); kalemSil();
    let son = null, h = '';
    E.forEach((e, k) => {
      if (e.alt && !/^(Soru|Adım) 1\//.test(e.alt)) return;
      if (e.sayfa !== son) { son = e.sayfa; h += '<div class="sayfaad">' + (son ? 'Sayfa ' + son : 'Anlatım') + '</div>'; }
      const sayi = E.filter(x => x.no === e.no).length;
      h += '<button class="kart' + (goruldu.has(e.no) ? ' bakildi' : '') + '" data-k="' + k + '"><span class="no">' + (e.tur === 'metin' ? '📄' : Math.abs(e.no)) + '</span><span class="ik">' + e.ik + '</span><span><b>' +
        (e.baslik || (e.tur === 'metin' ? 'Okuma parçası' : 'Bölüm ' + e.no)) + '</b><small>' + (e.tur === 'metin' ? 'Birlikte okuyalım' : sayi > 1 ? sayi + (e.tur === 'anlatim' ? ' adım' : ' soru') : TUR[e.tur]) + '</small></span></button>';
    });
    $('kartlar').innerHTML = h;
    $('kartlar').querySelectorAll('.kart').forEach(b => b.onclick = () => ac(+b.dataset.k));
  }
  function ac(k) {
    i = k; acilan = []; const e = E[k]; goruldu.add(e.no);
    $('ana').classList.add('gizli'); $('sunum').classList.remove('gizli');
    $('rozet').textContent = e.tur === 'metin' ? '📄' : Math.abs(e.no);
    $('baslik').innerHTML = (G && e.tur !== 'metin' ? '<span class="bik">' + e.ik + '</span>' : e.tur === 'anlatim' ? e.ik + ' ' : '') + (e.baslik || (e.tur === 'metin' ? 'Okuma parçası' : 'Bölüm ' + e.no)) + (e.alt ? '<small>' + e.alt + '</small>' : '');
    $('yon').innerHTML = e.yonerge; $('yon').classList.toggle('gizli', !e.yonerge);
    $('metinBtn').classList.toggle('gizli', e.metin == null);
    const ic = $('icerik'); ic.innerHTML = e.html;
    ic.querySelectorAll('.sh').forEach(s => { const r = s.attachShadow({ mode: 'open' }); const tp = s.querySelector('template');
      r.innerHTML = '<style>' + KCSS + '</style>' + tp.innerHTML; });
    SEC = null; balon('');
    ic.querySelectorAll('.c:not(.sabit)').forEach(c => c.onclick = () => { if (SEC) { dene(SEC, c); return; } if (c.classList.contains('acik')) kapa(c); else goster(c); });
    ic.querySelectorAll('.sec:not(.c)').forEach(s => s.onclick = () => { s.classList.toggle('yok'); if (s.classList.contains('yok')) { salla(s); ses(220, .15); } });
    ic.querySelectorAll('.grup').forEach(g => g.onclick = e => { if (SEC && !e.target.closest('.c')) dene(SEC, g); });
    ic.querySelectorAll('.havuz span').forEach(tasinir);
    adKur(); kalemSil();
    const kutu = $('kutuk'); kutu.classList.toggle('anlatim-kutu', e.tur === 'anlatim');
    kutu.style.animation = 'none'; void kutu.offsetWidth; kutu.style.animation = '';
    sigdir(); durum(); kutu.scrollTop = 0;
  }
  function sigdir() { // yazı ekrana sığmazsa küçült (en çok %55'e)
    const kutu = $('kutuk'), ic = $('icerik'); let o = 1; ic.style.setProperty('--o', o);
    const tum = [...ic.querySelectorAll('.c')]; const once = tum.map(c => c.classList.contains('acik')); tum.forEach(c => c.classList.add('acik'));
    if (AD) adCiz(true);
    while (kutu.scrollHeight > kutu.clientHeight + 2 && o > 0.55) { o -= 0.05; ic.style.setProperty('--o', o.toFixed(2)); }
    const sigdi = kutu.scrollHeight <= kutu.clientHeight + 2;
    tum.forEach((c, n) => c.classList.toggle('acik', once[n])); if (AD) adCiz();
    return sigdi;
  }
  const cevaplar = () => [...$('icerik').querySelectorAll('.c:not(.sabit)')].sort((a, b) => a.dataset.s - b.dataset.s);
  function goster(c) { c.classList.add('acik'); acilan.push(c); c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); ses(760, .07); durum(); }
  function kapa(c) { c.classList.remove('acik'); acilan = acilan.filter(x => x !== c); durum(); }
  // ---- kareli adım adım işlem: her adım bir basamak; açıklamayı maskot söyler ----
  let AD = null;
  function adKur() {
    AD = null; const el = $('icerik').querySelector('.adimli'); if (!el) return;
    AD = { el, m: JSON.parse(el.dataset.m), mod: el.dataset.mod, k: 0, s: +el.dataset.s };
    el.querySelectorAll('.kmod button').forEach(b => b.onclick = () => { AD.mod = b.dataset.mod; AD.k = 0; acilan = acilan.filter(x => x !== 'AD'); adCiz(); durum(); });
    adCiz();
  }
  const adSon = () => AD.m[AD.mod].adim.length - 1;
  function adCiz(tam) {
    const m = AD.m[AD.mod];
    AD.el.querySelector('.kz').innerHTML = KareliIslem.ciz(m, tam ? {} : { adim: AD.k });
    AD.el.querySelectorAll('.kmod button').forEach(b => b.classList.toggle('on', b.dataset.mod === AD.mod));
    if (!tam) balon(m.adim[AD.k]);
  }
  function adIleri() { AD.k++; acilan.push('AD'); adCiz(); ses(700, .06); durum(); }
  function balon(t) { $('balYazi').textContent = t || ''; }
  function durum() {
    const t = cevaplar(), son = i === E.length - 1, ak = AD ? AD.k : 0, an = AD ? adSon() : 0;
    const top = t.length + an, a = t.filter(c => c.classList.contains('acik')).length + ak;
    const kapali = t.find(c => !c.classList.contains('acik')), adSirada = AD && ak < an && (!kapali || +kapali.dataset.s > AD.s);
    $('ilerleme').textContent = adSirada ? 'Adım ' + (ak + 1) + ' / ' + (an + 1) : top ? 'Cevap: ' + a + ' / ' + top : '';
    $('hepsi').classList.toggle('gizli', !top || a === top);
    // Anlatımda ekranlar soru değil adımdır; düğme de öyle desin.
    const ayniBolum = !son && E[i + 1].no === E[i].no;
    $('ileri').textContent = top && a < top ? (adSirada ? 'Sonraki adım ▶' : 'Sonraki cevap ▶')
      : (son ? '← Bölümlere dön' : 'Sonraki ' + (ayniBolum ? (E[i].tur === 'anlatim' ? 'adım' : 'soru') : 'bölüm') + ' ▶');
  }
  function ileri() {
    const kapali = cevaplar().find(c => !c.classList.contains('acik'));
    if (AD && AD.k < adSon() && (!kapali || +kapali.dataset.s > AD.s)) adIleri();
    else if (kapali) goster(kapali); else if (i < E.length - 1) ac(i + 1); else liste();
  }
  function geri() {
    const x = acilan[acilan.length - 1];
    if (x === 'AD') { acilan.pop(); AD.k--; adCiz(); durum(); } else if (x) kapa(x); else if (i > 0) ac(i - 1);
  }
  function hepsi() {
    cevaplar().forEach(c => { if (!c.classList.contains('acik')) { c.classList.add('acik'); acilan.push(c); } });
    if (AD) { while (AD.k < adSon()) { AD.k++; acilan.push('AD'); } adCiz(); }
    durum();
  }
  // ---- sürükle-bırak: kelime havuzundaki kart boşluğa ya da gruba; dokun-seç-dokun da olur ----
  let SEC = null;
  function salla(el) { el.classList.remove('salla'); void el.offsetWidth; el.classList.add('salla'); }
  function tasinir(ch) {
    ch.onpointerdown = e => {
      if (ch.classList.contains('yerde') || $('kalemBtn').classList.contains('on')) return;
      e.preventDefault(); const r = ch.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; let ucan = null;
      const tas = ev => {
        if (!ucan && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 8) return;
        if (!ucan) { ucan = document.createElement('span'); ucan.className = 'ucan'; ucan.textContent = ch.textContent; ucan.style.fontSize = getComputedStyle(ch).fontSize; document.body.appendChild(ucan); }
        ucan.style.left = ev.clientX - dx + 'px'; ucan.style.top = ev.clientY - dy + 'px';
      };
      const birak = ev => {
        removeEventListener('pointermove', tas); removeEventListener('pointerup', birak);
        if (!ucan) { const ayni = SEC === ch; secBirak(); if (!ayni) { SEC = ch; ch.classList.add('secili'); } return; }
        ucan.remove(); dene(ch, document.elementFromPoint(ev.clientX, ev.clientY));
      };
      addEventListener('pointermove', tas); addEventListener('pointerup', birak);
    };
  }
  function secBirak() { if (SEC) SEC.classList.remove('secili'); SEC = null; }
  function dene(ch, yer) {
    secBirak(); const h = yer && yer.closest('.grup, .c.bos'); if (!h) return;
    const t = ch.textContent.trim();
    if (h.classList.contains('grup')) {
      const c = h.querySelector('.c'), uye = c.textContent.split(',').map(s => s.trim());
      if (!uye.includes(t)) { salla(ch); salla(h); ses(220, .15); return; }
      ch.classList.add('yerde'); ses(880, .08);
      let y = h.querySelector('.yerler'); if (!y) { y = document.createElement('div'); y.className = 'yerler'; h.insertBefore(y, c); }
      const k = document.createElement('span'); k.textContent = t; y.appendChild(k);
      if (y.children.length === uye.length && !c.classList.contains('acik')) { y.remove(); goster(c); }
    } else if (!h.classList.contains('acik') && h.textContent.trim() === t) { ch.classList.add('yerde'); goster(h); }
    else { salla(ch); salla(h); ses(220, .15); }
  }
  // ---- kalem: tahtada cevap kutusunun üstüne çizim; ekran değişince silinir ----
  const kal = $('kalem'), kx = kal.getContext('2d');
  function kalemYer() { const r = $('kutuk').getBoundingClientRect(); Object.assign(kal.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); kal.width = r.width; kal.height = r.height; }
  function kalemSil() { kx.clearRect(0, 0, kal.width, kal.height); }
  $('kalemBtn').onclick = () => { const on = $('kalemBtn').classList.toggle('on'); kal.classList.toggle('kapali', !on); $('silBtn').classList.toggle('gizli', !on); if (on) kalemYer(); };
  $('silBtn').onclick = kalemSil;
  kal.onpointerdown = e => {
    kal.setPointerCapture(e.pointerId); kx.strokeStyle = '#d6336c'; kx.lineWidth = 5; kx.lineCap = kx.lineJoin = 'round';
    kx.beginPath(); kx.moveTo(e.offsetX, e.offsetY);
    kal.onpointermove = ev => { kx.lineTo(ev.offsetX, ev.offsetY); kx.stroke(); };
  };
  kal.onpointerup = () => { kal.onpointermove = null; };
  addEventListener('resize', () => { if ($('kalemBtn').classList.contains('on')) kalemYer(); });
  function durdur() { clearInterval(zam); zam = null; $('sayac').textContent = ''; $('sayac').classList.remove('az'); }
  function sure(n) {
    durdur(); let k = n; const yaz = () => { $('sayac').textContent = Math.floor(k / 60) + ':' + String(k % 60).padStart(2, '0'); $('sayac').classList.toggle('az', k <= 10); };
    yaz(); zam = setInterval(() => { k--; yaz(); if (k <= 0) { durdur(); $('sayac').textContent = '⏰'; ses(520, .35); } }, 1000);
  }
  function sansli() { // herkes bir kez çıkmadan kimse ikinci kez çıkmaz (Günün Sorusu ile ortak sıra)
    const nolar = SINIF.map(o => o[0]); let kalan;
    try { kalan = JSON.parse(localStorage.getItem('4d-sansli-numara') || '[]'); } catch (e) { kalan = sansli.b || []; }
    kalan = kalan.filter(x => nolar.includes(x)); if (!kalan.length) kalan = nolar.slice();
    const no = kalan[Math.floor(Math.random() * kalan.length)]; kalan.splice(kalan.indexOf(no), 1); sansli.b = kalan;
    try { localStorage.setItem('4d-sansli-numara', JSON.stringify(kalan)); } catch (e) {}
    const ad = SINIF.find(o => o[0] === no)[1];
    $('sans').innerHTML = '<b>' + no + '</b>' + ad.replace(/[&<>]/g, ''); ses(660, .08);
  }
  let actx = null;
  function ses(f, d) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(.12, actx.currentTime); g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + d);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d + .02); } catch (e) {} }
  $('geriBtn').onclick = liste; $('ileri').onclick = ileri; $('geri').onclick = geri; $('hepsi').onclick = hepsi;
  $('s1').onclick = () => sure(60); $('s3').onclick = () => sure(180); $('s5').onclick = () => sure(300);
  if (SINIF) $('sansBtn').onclick = sansli; else $('sansBtn').classList.add('gizli');
  $('metinBtn').onclick = () => { const m = E[E[i].metin]; $('perdeIc').innerHTML = '<h3>' + (m.baslik || 'Okuma parçası') + '</h3>' + m.html; $('perde').classList.remove('gizli'); };
  $('perde').onclick = () => $('perde').classList.add('gizli');
  document.addEventListener('keydown', e => {
    if (!$('perde').classList.contains('gizli')) { $('perde').classList.add('gizli'); return; }
    if (i < 0) return;
    if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); ileri(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); geri(); }
    else if (e.key === 'Escape') liste(); else if (e.key === 'h' || e.key === 'H') hepsi();
  });
  liste();
  if (/[?&]denetim/.test(location.search)) { // araç için: her ekran sığıyor mu, hata var mı?
    const sorun = [];
    E.forEach((e, k) => { ac(k); if (!sigdir()) sorun.push(e.no + (e.alt ? ' (' + e.alt + ')' : '') + ' sığmıyor'); });
    document.body.dataset.sorun = sorun.join(' | '); document.body.dataset.hazir = '1';
  }
}

function belge(k, ad) {
  const [dersAd, renk, ik] = DERS[k.ders] || [k.ders, '#3a86ff', '📘'];
  // Görselli tarz (2026-12-05): kâğıttaki ders/görev simgeleri tahtada da. 2026-12-12: renkli maskot tahtada var
  // (öğretmenin kararı; alttaki balonda kareli işlem adımlarını anlatır).
  const G = k.gorsel !== false;
  const E = ekranlar(k).map(e => G ? { ...e, ik: simge(TUR_SIMGE[e.tur]) } : e);
  const basIk = G ? `<span class="dsim">${simge(DERS_SIMGE[k.ders])}</span>` : ik;
  const TUR = { bosluk: 'Boşluk doldurma', dy: 'Doğru / yanlış', eslestir: 'Eşleştirme', coktan: 'Çoktan seçmeli', tablo: 'Tablo', yaz: 'Yazma', islem: 'İşlemler', kareli: 'Kareli işlem (adım adım)', problem: 'Problem', siniflandir: 'Sınıflandırma', kelimeavi: 'Kelime avı', html: 'Şekil', ...GORSEL_TUR_AD, ...SEMA_TUR_AD };
  if (k.tahtaAnlatim?.length) TUR.anlatim = 'Anlatım';
  const js = s => JSON.stringify(s).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tahta · ${kac(k.baslik)}</title>
<!-- Akıllı tahta: "${ad}" kâğıdının tahta sürümü. tools/tahta-sunum-yap.mjs üretir; elle değiştirmeyin,
     konu dosyasını (tools/etkinlik-sayfasi/ ya da tools/tahta-sunum/ içinde ${ad}.mjs) değiştirip aracı yeniden çalıştırın. İnternetsiz çalışır.
     Şanslı numara için öğrenci adı ve okul numarası içerir: yalnız öğretmenin bilgisayarında/Drive'ında durur, GitHub'a gitmez. -->
<style>${KI.CSS}${CSS}${k.tahtaAnlatim?.length ? CSS_ANLATIM(k.tahtaAnlatim.some(b => b.yol || b.dizi || b.terazi)) : ''}${G ? CSS_GORSEL : ''}${k.tahtaCss || ''}</style>
</head>
<body style="--c:${renk}">
<section class="ekran" id="ana">
  <header><div style="width:11vh;flex:none">${kurt('100%')}</div><h1>${basIk} ${kac(k.baslik)}<small>${dersAd} · Etkinlik sayfası · Hangi bölümü birlikte yapalım?</small></h1></header>
  <div class="kartlar" id="kartlar"></div>
</section>
<section class="ekran gizli" id="sunum">
  <div class="ust">
    <button class="dg" id="geriBtn" type="button">← Bölümler</button><span class="rozet" id="rozet"></span><h2 id="baslik"></h2>
    <span class="sag"><button class="dg ana gizli" id="metinBtn" type="button">📄 Metin</button><span class="sans" id="sans"></span><button class="dg" id="sansBtn" type="button">🎲</button>
    <button class="dg" id="kalemBtn" type="button" title="Kalem: tahtaya çiz">✏️</button><button class="dg gizli" id="silBtn" type="button" title="Çizimi sil">🧽</button>
    <button class="dg" id="s1" type="button">⏱ 1</button><button class="dg" id="s3" type="button">3</button><button class="dg" id="s5" type="button">5 dk</button><span class="sayac" id="sayac"></span></span>
  </div>
  <p class="yon" id="yon"></p>
  <div class="kutuk" id="kutuk"><div class="icerik" id="icerik"></div></div>
  <div class="alt"><div class="bal"><div class="mk">${kurtBoy('100%')}</div><div class="balyazi" id="balYazi" aria-live="polite"></div></div><span class="ilerleme" id="ilerleme"></span><button class="buyuk ik2" id="geri" type="button">◀ Geri</button><button class="buyuk ik2" id="hepsi" type="button">Hepsini göster</button><button class="buyuk" id="ileri" type="button"></button></div>
</section>
<div class="perde gizli" id="perde"><div id="perdeIc"></div></div>
<canvas id="kalem" class="kapali"></canvas>
<script>${fs.readFileSync(path.join(KOK, 'tools', 'kareli-islem.js'), 'utf8')}</script>
<script>
'use strict';
const E = ${js(E)};
const TUR = ${js(TUR)};
const SINIF = ${SINIF ? js(SINIF) : 'null'};
const G = ${G};
const KCSS = ${js(KAGIT_CSS + (k.css || ''))};
(${motor.toString()})();
</script>
</body>
</html>
`;
}

// ---------- denetim (Edge) ----------
const TAR = [process.env.SKETCHNOTE_TARAYICI, 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .find(p => p && fs.existsSync(p));
const profil = arg.find(a => a.startsWith('--tarayici-profili='));
const denetle = dosya => execFileSync(TAR, ['--headless', '--disable-gpu', '--hide-scrollbars', '--window-size=1920,1080', '--virtual-time-budget=8000', ...(process.platform !== 'win32' || arg.includes('--no-sandbox') ? ['--no-sandbox'] : []), ...(profil ? ['--user-data-dir=' + path.resolve(profil.split('=').slice(1).join('='))] : []), '--dump-dom', pathToFileURL(dosya).href + '?denetim'],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
const ozellik = (dom, ad) => { const m = (dom.match(/<body[^>]*>/) || [''])[0].match(new RegExp(`data-${ad}="([^"]*)"`)); return m ? m[1] : null; };

// "Sebep mi, Amaç mı? — Sınıf İçi" → "Sebep mi, Amaç mı - Sınıf İçi" (Windows dosya adında olmayan işaretler atılır)
const dosyaAdi = s => String(s).replace(/\*\*|__/g, '').replace(/\s*[—–]\s*/g, ' - ').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim();
const yazilan = new Map();
let hataVar = false;
for (const dosya of dosyalar) {
  const ad = path.basename(dosya, '.mjs');
  try {
    const k = (await import(pathToFileURL(dosya).href + '?t=' + Date.now())).default;
    // tahtaAyri: tahta sürümü elle kurulmuş ayrı bir sunum (ör. adım adım problem çözümü); bu araç üretmez
    if (k.tahtaAyri) { console.log('– ' + ad + ' atlandı (ayrı tahta sunumu: ' + k.tahtaAyri + ')'); continue; }
    // 2026-12-13: tahta sürümü kâğıdın yanında, Baski/<Ders adı>/<Konu>/"<Başlık> (<tür> - tahta).html"
    const klasor = k.tahtaKlasor ? path.join(KOK, 'Baski', ...k.tahtaKlasor.split('/')) : konuKlasoru(KOK, k);
    fs.mkdirSync(klasor, { recursive: true });
    const yol = path.join(klasor, ciktiAdi(k) + ' - tahta).html');
    if (yazilan.has(yol)) throw new Error(`aynı dosya adı: ${path.basename(yol)} (${yazilan.get(yol)} ile); konu dosyasına tahtaAd yazın`);
    yazilan.set(yol, ad);
    fs.writeFileSync(yol, belge(k, ad));
    let not = '';
    if (TAR && !arg.includes('--denetimsiz')) {
      const dom = denetle(yol);
      if (ozellik(dom, 'hazir') !== '1') { not = '  ⚠ sayfa açılamadı (betik hatası?)'; hataVar = true; }
      else if (ozellik(dom, 'sorun')) not = '  ⚠ kaydırma gerekir: ' + ozellik(dom, 'sorun');
    }
    console.log(`${not.includes('açılamadı') ? '✗' : '✓'} ${ad} → ${path.relative(HEDEF, yol)}${not}`);
  } catch (e) { console.error(`✗ ${ad}: ${e.message}`); hataVar = true; }
}
process.exit(hataVar ? 2 : 0);
