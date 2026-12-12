#!/usr/bin/env node
// 4/D — Yeni standart etkinlik üreticisi (öğretmenin isteği 2026-12-12). Veri dosyasından TEK DOSYA, internetsiz HTML kurar:
// soru kutusu (tools/soru-kutusu.js) + cevap defteri (tools/sonuc-defteri.js) + gerekirse kareli işlem ve işlem alanı + maskot.
// Kullanım: node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs [--cikti <yol.html>]
//   Veri dosyası `export default { id, ad, ders, dersAd, tur, hedef, bolumler:[{ad, sorular:[...]}] }` verir (biçim: soru-kutusu.js başı).
//   hedef: depodaki yol (ör. 'Matematik/bolme.html'); --cikti verilirse oraya yazar (örnek/önizleme için).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { kurt, kurtBoy } from './gorsel-kutuphane.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.slice(2);
const veriYolu = arg.find(a => !a.startsWith('--'));
if (!veriYolu) { console.error('Kullanım: node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs [--cikti yol.html]'); process.exit(1); }
const ci = arg.indexOf('--cikti');
const OYUN = (await import(pathToFileURL(path.resolve(veriYolu)).href)).default;
const cikti = path.resolve(KOK, ci >= 0 ? arg[ci + 1] : OYUN.hedef);
const oku = f => fs.readFileSync(path.join(KOK, 'tools', f), 'utf8');

const tumSorular = OYUN.bolumler.flatMap(b => b.sorular);
const kareliGerek = tumSorular.some(q => q.tur === 'kareli');
const veri = { ...OYUN, maskot: kurtBoy('100%'), maskotBas: kurt('100%') };
const html = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${OYUN.ad}</title>
<!-- 4/D standart etkinlik · soru kutusu · ${new Date().toISOString().slice(0, 10)} · üretici: tools/etkinlik-yap.mjs (elle düzenleme; veri dosyasını değiştirip yeniden üret) -->
</head><body>
<script>${oku('sonuc-defteri.js')}</script>
${kareliGerek ? `<script>${oku('kareli-islem.js')}</script>` : ''}
${OYUN.ders === 'Matematik' ? `<script>${oku('islem-alani.js')}</script>` : ''}
<script>${oku('soru-kutusu.js')}</script>
<script>const OYUN=${JSON.stringify(veri)};SoruKutusu.baslat(OYUN);</script>
</body></html>`;
fs.mkdirSync(path.dirname(cikti), { recursive: true });
fs.writeFileSync(cikti, html);
console.log(`Hazır: ${path.relative(KOK, cikti)} · ${tumSorular.length} soru · türler: ${[...new Set(tumSorular.map(q => q.tur))].join(', ')}`);
