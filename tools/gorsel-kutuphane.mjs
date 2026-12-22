// 4/D — Basılı sayfalar için ortak görsel kütüphanesi (öğretmenin isteği, 2026-12-05).
// Hepsi kodla çizilmiş SVG: siyah-beyaz fotokopide okunur, ChatGPT'ye gitmeden her sayfada kullanılır.
// Maskot: küçük, sade bir kurt yavrusu ("dikkat çekici olmasın" — öğretmen). Simgeler 24×24 çizgi tarzı.

const cizgi = (ic, boy = '100%') =>
  `<svg viewBox="0 0 24 24" width="${boy}" height="${boy}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg>`;

// ---------- maskot: kurt yavrusu ----------
// 2026-12-12 (öğretmen onayı): maskot yeni resim tarzında (mürekkep + sulu boya, Codex çizdi). kurt() artık bu resmi
// gömülü verir; eski kodla çizilmiş baş kurtSvg() olarak kalır (adım adım çizim etkinliği için).
// 2026-12-13 (öğretmenin isteği): yeni kâğıtlarda da portaldaki yeni maskot (yeşil kapüşonlu kurt,
// gorseller/maskot/erkek-kapusonlu.png) kullanılır. Eski sulu boya resimler (gorsel/maskot-bas.png, maskot-boy.jpg) yerinde durur.
import fs from 'node:fs';
const YENI_MASKOT = new URL('../gorseller/maskot/erkek-kapusonlu.png', import.meta.url);
let _maskot;
const maskotVeri = () => (_maskot ??= `data:image/png;base64,${fs.readFileSync(YENI_MASKOT).toString('base64')}`);
export function kurt(boy = '100%') {
  return `<img class="kurt" src="${maskotVeri()}" width="${boy}" height="${boy}" alt="" style="display:block;object-fit:contain">`;
}
export function kurtBoy(boy = '100%') {
  return `<img class="kurt" src="${maskotVeri()}" width="${boy}" alt="" style="display:block;height:auto">`;
}
export function kurtSvg(boy = '100%') {
  return `<svg class="kurt" viewBox="0 0 100 100" width="${boy}" height="${boy}" aria-hidden="true" stroke="#222" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M24 40 L15 4 L44 26 Z" fill="#9a9a9a"/><path d="M76 40 L85 4 L56 26 Z" fill="#9a9a9a"/>
<path d="M25 31 L20 13 L35 25 Z" fill="#fff" stroke="none"/><path d="M75 31 L80 13 L65 25 Z" fill="#fff" stroke="none"/>
<path d="M22 34 C13 42 10 52 12 60 L4 64 L13 69 L8 76 L24 76 C30 85 40 93 50 95 C60 93 70 85 76 76 L92 76 L87 69 L96 64 L88 60 C90 52 87 42 78 34 C67 22 33 22 22 34 Z" fill="#fff"/>
<path d="M22 34 C33 22 67 22 78 34 C86 42 89 51 88 58 C80 59 71 52 61 51 L54 70 L46 70 L39 51 C29 52 20 59 12 58 C11 51 14 42 22 34 Z" fill="#b5b5b5" stroke="none"/>
<path d="M50 30 L45 70 L55 70 Z" fill="#fff" stroke="none"/>
<circle cx="36" cy="43" r="3.2" fill="#fff" stroke="none"/><circle cx="64" cy="43" r="3.2" fill="#fff" stroke="none"/>
<circle cx="36" cy="54" r="5.6" fill="#111" stroke="#fff" stroke-width="1.6"/><circle cx="64" cy="54" r="5.6" fill="#111" stroke="#fff" stroke-width="1.6"/>
<circle cx="38" cy="52" r="1.8" fill="#fff" stroke="none"/><circle cx="66" cy="52" r="1.8" fill="#fff" stroke="none"/>
<path d="M43 74 Q50 69 57 74 Q56 80 50 80 Q44 80 43 74 Z" fill="#111" stroke-width="1.5"/>
<path d="M50 80 V83 M42 82 Q46 88 50 83 Q54 88 58 82" fill="none" stroke-width="2.4"/>
</svg>`;
}

// ---------- görev simgeleri (blok türüne göre) ----------
export const SIMGE = {
  kalem: `<path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>`,
  onay: `<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 12l3 3 6-6.5"/>`,
  eslestir: `<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7.2 6.6l9.6 10.8M7.2 17.4l9.6-10.8"/>`,
  secim: `<circle cx="6" cy="6" r="2"/><circle cx="6" cy="12" r="2" fill="currentColor"/><circle cx="6" cy="18" r="2"/><path d="M11 6h9M11 12h9M11 18h9"/>`,
  tablo: `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M10 4v16"/>`,
  ampul: `<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>`,
  islem: `<path d="M7 4v6M4 7h6M14 7h6M5 15l4 4M9 15l-4 4M14 15.5h6M14 18.5h6"/>`,
  sinif: `<rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M7 3v6M5 7l2 2 2-2M17 3v6M15 7l2 2 2-2"/>`,
  buyutec: `<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/>`,
  kitap: `<path d="M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>`,
  labirent: `<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h8M15 3v8h-4M9 15h12M9 15v6"/>`,
  kilit: `<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>`,
  firca: `<path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 1.5-1 2.5-2 3 3 1 7 0 8.5-2 1-1.3 1-3.5-1.5-6z"/>`,
  yildiz: `<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>`,
  // ders simgeleri
  tupe: `<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>`,
  dunya: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><ellipse cx="12" cy="12" rx="4" ry="9"/>`,
  kalp: `<path d="M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-3 4.6 4.6 0 0 1 9 3c-2 4.6-9 9-9 9z"/>`,
  isik: `<rect x="8" y="2" width="8" height="20" rx="3"/><circle cx="12" cy="7" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="17" r="1.8"/>`,
  // hava olayları (resimli grafik, hava durumu tablosu)
  gunes: `<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>`,
  bulut: `<path d="M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z"/>`,
  parcali: `<path d="M8.5 7.5a3.5 3.5 0 0 1 6.3 1M8.5 2.5v1.3M3.8 4.3l.9.9M2.5 9h1.3"/><path d="M8 20h10a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.2A3 3 0 0 0 8 20z"/>`,
  yagmur: `<path d="M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>`,
  kar: `<path d="M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z"/><circle cx="7.5" cy="17" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="16.5" cy="17" r="1.4" fill="currentColor" stroke="none"/><circle cx="9.8" cy="21.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="21.6" r="1.1" fill="currentColor" stroke="none"/>`,
  ruzgar: `<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 14h15a3 3 0 1 1-3 3"/><path d="M3 19h7"/>`,
  simsek: `<path d="M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z"/><path d="M12.5 14l-2.5 4h3.5l-2 4"/>`,
  sis: `<path d="M4 8h16M2.5 12h19M4 16h16M7 20h10"/>`,
  // yüzler (kendini değerlendirme)
  gulen: `<circle cx="12" cy="12" r="9"/><path d="M8 14.5q4 4 8 0"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.6"/>`,
  duz: `<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5h7"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.6"/>`,
  uzgun: `<circle cx="12" cy="12" r="9"/><path d="M8 16.5q4-4 8 0"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.6"/>`,
};
export const simge = (ad, boy) => cizgi(SIMGE[ad] || SIMGE.yildiz, boy);

// blok türü → görev simgesi
export const TUR_SIMGE = { bosluk: 'kalem', dy: 'onay', eslestir: 'eslestir', coktan: 'secim', tablo: 'tablo', yaz: 'kalem', problem: 'ampul', islem: 'islem', kareli: 'islem', siniflandir: 'sinif', kelimeavi: 'buyutec', metin: 'kitap', html: 'yildiz', labirent: 'labirent', sifre: 'kilit', resim: 'firca', kavram: 'ampul', sema: 'islem', grafik: 'tablo' };
// ders → ders simgesi
export const DERS_SIMGE = { Turkce: 'kitap', Matematik: 'islem', Fen: 'tupe', Sosyal: 'dunya', Insanhaklari: 'kalp', Trafik: 'isik' };
