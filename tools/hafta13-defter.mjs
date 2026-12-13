// Edge GPU hatası için yalnız bu teslimde geçici araç kopyasına ek başlatma bayrakları.
// Ortak sketchnote-yap.mjs ve defter.js değiştirilmez.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
fs.mkdirSync('tmp/hafta13',{recursive:true});
let source=fs.readFileSync('tools/sketchnote-yap.mjs','utf8');
source=source.replace(/const KOK = .*;/,"const KOK = path.resolve('tools/sketchnote');");
source=source.replace("'--headless', '--disable-gpu'","'--headless', '--no-sandbox', '--in-process-gpu', '--disable-software-rasterizer', '--disable-gpu'");
fs.writeFileSync('tmp/hafta13/sketchnote-yap.mjs',source);
execFileSync(process.execPath,['tmp/hafta13/sketchnote-yap.mjs','tools/sketchnote/notlar/sos-hava-olaylari.js',
 '--html','Sosyal/DefterNotlari/sos-hava-olaylari.html',
 '--png','Sosyal/DefterNotlari/sos-hava-olaylari.png','--olcek','1.1',
 '--pdf','Baski/Sosyal Bilgiler/Hava Olayları ve Gözlem/defter notu/sos-hava-olaylari-defter-notu.pdf'],{stdio:'inherit',windowsHide:true});
