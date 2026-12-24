import {readFile, readdir} from 'node:fs/promises';
import {join, relative} from 'node:path';
import {cerceve, DERS_KISALTMALARI, GENISLIK, YUKSEKLIK} from './etkinlik-gorsel/cerceve.mjs';
import sahneler, {kenarBoslukluSahneler} from './etkinlik-gorsel/sahneler.mjs';

const KOK = join(import.meta.dirname, '..');
const GORSELLER = join(KOK, 'gorseller', 'etkinlik');
const PNG_IMZASI = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function renkleriBul(svg) {
  const renkler = new Set();
  const nitelikler = svg.matchAll(/(?:^|\s)(?:fill|stroke|color|stop-color|flood-color|lighting-color)\s*=\s*(["'])(.*?)\1/gi);
  const stiller = svg.matchAll(/(?:^|[\s;{"'])(?:fill|stroke|color|stop-color|flood-color|lighting-color)\s*:\s*([^;"'}]+)/gi);
  for (const deger of [...Array.from(nitelikler, eslesme => eslesme[2]), ...Array.from(stiller, eslesme => eslesme[1])]) {
    let renk = deger.trim().toLowerCase();
    if (/^(none|inherit|currentcolor|transparent)$|^url\(#[^)]+\)$/.test(renk)) continue;
    if (/^#[\da-f]{3,4}$/.test(renk)) renk = '#' + [...renk.slice(1)].map(kanal => kanal.repeat(2)).join('');
    if (renk === 'white') renk = '#ffffff';
    if (renk === 'black') renk = '#000000';
    renkler.add(renk.replace(/\s+/g, ''));
  }
  return renkler;
}

async function* pngYollari(klasor) {
  for (const girdi of await readdir(klasor, {withFileTypes: true})) {
    const yol = join(klasor, girdi.name);
    if (girdi.isDirectory()) yield* pngYollari(yol);
    else if (girdi.isFile() && /\.png$/i.test(girdi.name)) yield yol;
  }
}

async function kontrol() {
  const {icerikler} = JSON.parse(await readFile(join(KOK, 'icerik-katalogu.json'), 'utf8'));
  const katalog = new Set(icerikler.map(({yol}) => yol.replace(/\.html$/i, '')));
  const hatalar = [];
  const gorulenSahneler = new Map();
  const beklenenPng = new Set();
  for (const [yol, sahne] of Object.entries(sahneler)) {
    if (!katalog.has(yol)) hatalar.push(`${yol}: etkinlik katalogda yok.`);
    if (/<text|<tspan|font/i.test(sahne)) hatalar.push(`${yol}: sahnede yazı veya yazı tipi var.`);

    const klasor = yol.split('/')[0];
    if (!Object.hasOwn(DERS_KISALTMALARI, klasor)) hatalar.push(`${yol}: bilinmeyen ders klasörü.`);
    else {
      const renkler = renkleriBul(cerceve(DERS_KISALTMALARI[klasor], sahne, kenarBoslukluSahneler.has(yol)));
      if (renkler.size > 5) hatalar.push(`${yol}: ${renkler.size} ayrı renk var (${[...renkler].join(', ')}).`);
    }

    const icerik = sahne.trim().replace(/>\s+</g, '><');
    if (gorulenSahneler.has(icerik)) hatalar.push(`${yol}: ${gorulenSahneler.get(icerik)} ile aynı sahne.`);
    else gorulenSahneler.set(icerik, yol);
    beklenenPng.add(join(GORSELLER, `${yol}.png`));
  }

  let pngSayisi = 0;
  for await (const png of pngYollari(GORSELLER)) {
    const dosya = await readFile(png);
    const yol = relative(KOK, png);
    beklenenPng.delete(png);
    pngSayisi++;
    if (dosya.length < 33 || !dosya.subarray(0, 8).equals(PNG_IMZASI) ||
        dosya.readUInt32BE(8) !== 13 || dosya.toString('ascii', 12, 16) !== 'IHDR') {
      hatalar.push(`${yol}: geçersiz PNG başlığı.`);
      continue;
    }
    const genislik = dosya.readUInt32BE(16);
    const yukseklik = dosya.readUInt32BE(20);
    if (genislik !== GENISLIK || yukseklik !== YUKSEKLIK) {
      hatalar.push(`${yol}: ${genislik}×${yukseklik}, beklenen ${GENISLIK}×${YUKSEKLIK}.`);
    }
  }
  for (const png of beklenenPng) hatalar.push(`${relative(KOK, png)}: PNG bulunamadı.`);
  if (hatalar.length) throw new Error(hatalar.join('\n'));
  console.log(`${gorulenSahneler.size} sahne ve ${pngSayisi} PNG denetimden geçti.`);
}

try { await kontrol(); }
catch (hata) {
  console.error(hata.message);
  process.exitCode = 1;
}
