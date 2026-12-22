#!/usr/bin/env node
// 4/D — Sahneli etkinlik üreticisi (karma görsel dil, 2026-12-22).
// Tek dosya, internetsiz HTML kurar: cevap defteri + sahne dili (CSS/JS) + görev dosyası.
// Kullanım: node tools/sahne-yap.mjs tools/sahne/<ad>.js [--cikti <yol.html>]
//
// Görev dosyası tarayıcı JS'idir; başına iki yönerge satırı yazılır:
//   // @hedef Matematik/bolme-pastanesi.html
//   // @ad Pastanede paylaştırma
// Gövdesi Sahne.baslat({...}) çağırır. Ayrıntı: tools/sahne/OKU-BENI.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.slice(2);
const kaynak = arg.find(a => !a.startsWith('--'));
if (!kaynak) {
  console.error('Kullanım: node tools/sahne-yap.mjs tools/sahne/<ad>.js [--cikti yol.html]');
  process.exit(1);
}
const kaynakYolu = path.resolve(kaynak);
if (!fs.existsSync(kaynakYolu)) { console.error('Görev dosyası yok: ' + kaynak); process.exit(1); }
const kod = fs.readFileSync(kaynakYolu, 'utf8');

const yonerge = ad => (kod.match(new RegExp('^//\\s*@' + ad + '\\s+(.+)$', 'm')) || [])[1]?.trim();
const ci = arg.indexOf('--cikti');
const hedef = ci >= 0 ? arg[ci + 1] : yonerge('hedef');
const ad = yonerge('ad') || path.basename(kaynak, '.js');
if (!hedef) { console.error('Çıktı yolu yok: dosyanın başına "// @hedef <ders>/<dosya>.html" yaz ya da --cikti ver.'); process.exit(1); }

// Etkinlik kimliği: "// @id ..." yönergesi, yoksa Sahne.baslat içindeki ilk id.
// Denetim araçları (sonuc-takip-kontrol, etkinlik-yayina-hazirla) kimliği HTML'de ACTIVITY_ID olarak arar.
const kimlik = yonerge('id') || (kod.match(/id:\s*['"]([a-z0-9-]{3,60})['"]/) || [])[1];
if (!kimlik) { console.error('Kimlik okunamadı: dosyanın başına "// @id <kimlik>" yaz.'); process.exit(1); }

const oku = f => fs.readFileSync(path.join(KOK, 'tools', f), 'utf8');
const cikti = path.resolve(KOK, hedef);
const bugun = new Date().toISOString().slice(0, 10);

const html = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ad}</title>
<!-- Sahneli etkinlik · karma görsel dil · ${bugun} · üretici: tools/sahne-yap.mjs
     Elle düzenleme: ${path.relative(KOK, kaynakYolu).replace(/\\/g, '/')} dosyasını değiştirip yeniden üret. -->
<style>${oku('sahne-dili.css')}</style>
</head><body>
<script>const ACTIVITY_ID = ${JSON.stringify(kimlik)};</script>
<script>${oku('sonuc-defteri.js')}</script>
<script>${oku('sahne-dili.js')}</script>
<script>${kod}</script>
</body></html>`;

fs.mkdirSync(path.dirname(cikti), { recursive: true });
fs.writeFileSync(cikti, html);
const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(`Hazır: ${path.relative(KOK, cikti).replace(/\\/g, '/')} · ${kb} KB · kimlik: ${kimlik || '(okunamadı)'}`);
console.log('Sırada: node tools/sonuc-takip-kontrol.mjs  ve  node tools/etkinlik-yayina-hazirla.mjs <yol> --soru N --kazanim "..."');
