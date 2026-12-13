#!/usr/bin/env node
// Kes-yapıştır sayfası: resimleri A4'e, okunurluğu bozmadan EN FAZLA kopya olacak şekilde dizer (öğretmenin isteği 2026-12-13).
// Sabit "1 A4 = 4" kuralı yok: her resmin `en` değeri (mm) o resmin okunur kalacağı en küçük genişliktir. Araç bu sınırın
// altına inmeden sayfaya sığan en çok kopyayı bulur, sonra boş kalan yeri resmi büyüterek doldurur. Bir sayfada farklı
// boyda resimler de olabilir (karışık sayfa).
//
// Kullanım: node tools/kes-yapistir-yap.mjs <ayar.json>     ayar dosyası:
//   { "baslik": "Bölme İşlemi — Kes-yapıştır",
//     "cikti": "Baski/Matematik/Bölme İşlemi/defter notu/Bölme İşlemi (kes-yapıştır).pdf",   (yanına .html de yazılır)
//     "sayfalar": [                                  her öğe bir A4
//       [ { "resim": "Baski/.../kes-terimler.png", "en": 95 } ],                 tek resim: sayfa onun kopyalarıyla dolar
//       [ { "resim": "a.png", "en": 120 }, { "resim": "b.png", "en": 60 } ]      karışık: takımlar (a+b) sığdığı kadar
//     ] }
//   `en` verilmezse 85 mm. Ayrıntılı, yazılı resimde büyük (95–190), sade resimde küçük (55–70) seçilir.
//   `defter` (mm, öğretmenin isteği 2026-12-13): resmin deftere yapıştırılınca kaplayacağı genişlik = defter notu
//   sayfasında kapladığı pay × 210 mm (öğrenci defteri A4). Verilirse resim TAM bu genişlikte basılır (büyütülmez,
//   küçültülmez); sayfaya bu boyda kaç takım sığarsa o kadar dizilir. Sayfadaki bütün resimlerde `defter` olmalı.
// Çıktı: HTML (resimler göreli değil, dosya yolu ile) + Edge ile A4 PDF. Kesme çizgisi kesik gri; kenar boşluğu 4 mm.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const ayarYol = process.argv[2];
if (!ayarYol) { console.error('Ayar dosyası verin: node tools/kes-yapistir-yap.mjs <ayar.json>'); process.exit(1); }
const A = JSON.parse(fs.readFileSync(ayarYol, 'utf8'));
const W = 210, H = 297, KENAR = 4, ARA = 4;         // mm
const IW = W - 2 * KENAR, IH = H - 2 * KENAR;

// PNG/JPEG boyutunu dosya başından oku (kütüphanesiz)
function boyut(dosya) {
  const b = fs.readFileSync(dosya);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') {
    const t = b.slice(12, 16).toString();
    if (t === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (t === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  }
  throw new Error('resim boyutu okunamadı: ' + dosya);
}

// Tek resim: en ≥ sınır olacak her sütun sayısını dene; en çok kopyayı veren düzeni seç, sonra büyüt.
function tekDuzen(oran, en, sabit) {
  let iyi = null;
  for (let c = 1; c <= 6; c++) {
    const wMax = (IW - (c - 1) * ARA) / c;
    if (wMax < en - 0.01) break;
    // satır sayısı: genişlik en küçük haliyle (en) alınırsa kaç satır sığar
    const r = Math.floor((IH + ARA) / (en / oran + ARA));
    if (r < 1) continue;
    // büyütme: hem genişliğe hem yüksekliğe sığan en büyük boy (sabit boyda büyütülmez)
    const w = sabit ? en : Math.min(wMax, ((IH - (r - 1) * ARA) / r) * oran);
    const sayi = c * r;
    if (!iyi || sayi > iyi.sayi || (sayi === iyi.sayi && w > iyi.w)) iyi = { c, r, w, h: w / oran, sayi };
  }
  if (!iyi) throw new Error(`resim ${en} mm genişlikte sayfaya sığmıyor`);
  const ox = KENAR + (IW - (iyi.c * iyi.w + (iyi.c - 1) * ARA)) / 2, oy = KENAR + (IH - (iyi.r * iyi.h + (iyi.r - 1) * ARA)) / 2;
  const yer = [];
  for (let r = 0; r < iyi.r; r++) for (let c = 0; c < iyi.c; c++) yer.push({ x: ox + c * (iyi.w + ARA), y: oy + r * (iyi.h + ARA), w: iyi.w, h: iyi.h, i: 0 });
  return yer;
}

// Karışık: takımları (her resimden bir) raf raf diz; ölçek s ile hepsi aynı oranda büyür. Sığan en çok takımı veren en büyük s seçilir.
function karisikDuzen(res, sabit) {
  const dene = s => {
    const yer = []; let x = 0, y = 0, raf = 0, takim = 0;
    for (let t = 0; t < 40; t++) {
      const bu = [];
      for (const [i, r] of res.entries()) {
        const w = r.en * s, h = w / r.oran;
        if (x > 0 && x + w > IW + 0.01) { x = 0; y += raf + ARA; raf = 0; }
        if (w > IW + 0.01 || y + h > IH + 0.01) return { yer, takim };
        bu.push({ x: KENAR + x, y: KENAR + y, w, h, i }); x += w + ARA; raf = Math.max(raf, h);
      }
      yer.push(...bu); takim++;
    }
    return { yer, takim };
  };
  let iyi = dene(1);
  if (!iyi.takim) throw new Error('takım sayfaya sığmıyor; en değerlerini küçültün');
  if (!sabit) for (let s = 1.01; s < 3; s += 0.01) { const d = dene(s); if (d.takim < iyi.takim) break; iyi = d; }
  // her rafı yatayda, bütün rafları dikeyde ortala
  const raflar = {};
  for (const y of iyi.yer) (raflar[y.y.toFixed(2)] ||= []).push(y);
  for (const r of Object.values(raflar)) { const sag = Math.max(...r.map(y => y.x + y.w)); const kay = (KENAR + IW - sag) / 2; r.forEach(y => y.x += kay); }
  const alt = Math.max(...iyi.yer.map(y => y.y + y.h)), dk = (KENAR + IH - alt) / 2;
  iyi.yer.forEach(y => y.y += dk);
  return iyi.yer;
}

// Resmin çevresindeki beyaz boşluğu kırp (aynı yerde resim daha büyük görünür). Windows'ta System.Drawing ile;
// kırpılmış kopya "<ad>.kirpik.png" olarak yanına yazılır, kaynak resim değişmez. "kirp": false ile kapatılır.
function kirp(yol) {
  const hedef = yol.replace(/\.(png|jpe?g|webp)$/i, '.kirpik.png');
  if (fs.existsSync(hedef) && fs.statSync(hedef).mtimeMs >= fs.statSync(yol).mtimeMs) return hedef;
  if (process.platform !== 'win32' || /\.webp$/i.test(yol)) return yol;
  const ps = `Add-Type -AssemblyName System.Drawing; $b=[Drawing.Bitmap]::FromFile($env:KY_GIRDI);
$w=$b.Width;$h=$b.Height;$r=New-Object Drawing.Rectangle 0,0,$w,$h;
$d=$b.LockBits($r,[Drawing.Imaging.ImageLockMode]::ReadOnly,[Drawing.Imaging.PixelFormat]::Format32bppArgb);
$n=$d.Stride*$h;$p=New-Object byte[] $n;[Runtime.InteropServices.Marshal]::Copy($d.Scan0,$p,0,$n);$b.UnlockBits($d);
$x0=$w;$y0=$h;$x1=-1;$y1=-1;for($y=0;$y -lt $h;$y+=2){$o=$y*$d.Stride;for($x=0;$x -lt $w;$x+=2){$i=$o+$x*4;
if(($p[$i] -lt 235 -or $p[$i+1] -lt 235 -or $p[$i+2] -lt 235) -and $p[$i+3] -gt 20){if($x -lt $x0){$x0=$x};if($x -gt $x1){$x1=$x};if($y -lt $y0){$y0=$y};if($y -gt $y1){$y1=$y}}}}
if($x1 -lt 0){$b.Save($env:KY_CIKTI);exit};$m=[int]([Math]::Max($w,$h)*0.02);$x0=[Math]::Max(0,$x0-$m);$y0=[Math]::Max(0,$y0-$m);$x1=[Math]::Min($w-1,$x1+$m);$y1=[Math]::Min($h-1,$y1+$m);
$k=$b.Clone((New-Object Drawing.Rectangle $x0,$y0,($x1-$x0+1),($y1-$y0+1)),$b.PixelFormat);$k.Save($env:KY_CIKTI,[Drawing.Imaging.ImageFormat]::Png);$k.Dispose();$b.Dispose()`;
  execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], { env: { ...process.env, KY_GIRDI: yol, KY_CIKTI: hedef }, stdio: 'ignore' });
  return fs.existsSync(hedef) ? hedef : yol;
}

const cikti = path.resolve(KOK, A.cikti);
fs.mkdirSync(path.dirname(cikti), { recursive: true });
const ozet = [];
const hazirla = r => { let yol = path.resolve(KOK, r.resim); if (r.kirp !== false && A.kirp !== false) yol = kirp(yol); const b = boyut(yol); return { ...r, yol, oran: b.w / b.h, en: r.defter ? Math.min(r.defter, IW) : (r.en || 85) }; };
// Sabit (defter) boyda karışık sayfa: bir sayfaya az takım sığıyorsa her resim kendi sayfasına dizilir.
// Ölçü: bir kâğıttan çıkan takım sayısı. Karışık = sayfadaki takım; ayrı = 1 / Σ(1 / o resmin sayfadaki kopya sayısı).
const sayfaListesi = A.sayfalar.flatMap(s => {
  if (s.length < 2 || !s.every(r => r.defter)) return [s];
  const res = s.map(hazirla);
  let karisik = 0;
  try { karisik = karisikDuzen(res, true).filter(y => y.i === 0).length; } catch { /* takım sığmıyor */ }
  const ayri = 1 / res.reduce((t, r) => t + 1 / tekDuzen(r.oran, r.en, true).length, 0);
  return ayri > karisik ? s.map(r => [r]) : [s];
});
const sayfalarHtml = sayfaListesi.map((s, si) => {
  const res = s.map(hazirla);
  const sabit = res.every(r => r.defter);
  const yer = res.length === 1 ? tekDuzen(res[0].oran, res[0].en, sabit) : karisikDuzen(res, sabit);
  ozet.push(`${si + 1}. sayfa: ${yer.length} resim (` + res.map((r, i) => `${path.basename(r.yol)} ×${yer.filter(y => y.i === i).length}, ${yer.find(y => y.i === i).w.toFixed(0)}×${yer.find(y => y.i === i).h.toFixed(0)} mm`).join('; ') + ')');
  return '<div class="a4">' + yer.map(y => `<img src="${pathToFileURL(res[y.i].yol).href}" style="left:${y.x.toFixed(2)}mm;top:${y.y.toFixed(2)}mm;width:${y.w.toFixed(2)}mm;height:${y.h.toFixed(2)}mm" alt="">`).join('') + '</div>';
});
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${A.baslik || 'Kes-yapıştır'}</title><style>
@page{size:A4;margin:0}body{margin:0}
.a4{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;break-after:page}
.a4:last-child{page-break-after:auto;break-after:auto}
.a4 img{position:absolute;object-fit:contain;outline:.3mm dashed #999;outline-offset:1.6mm}
</style></head><body>${sayfalarHtml.join('')}</body></html>`;
// PDF'in kaynağı olan HTML, PDF'in yanındaki kaynak/ alt klasörüne yazılır (konu klasörü sade kalsın).
const htmlYol = path.join(path.dirname(cikti), 'kaynak', path.basename(cikti).replace(/\.pdf$/i, '.html'));
fs.mkdirSync(path.dirname(htmlYol), { recursive: true });
fs.writeFileSync(htmlYol, html);
const TAR = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => fs.existsSync(p));
if (TAR && /\.pdf$/i.test(cikti)) {
  execFileSync(TAR, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', '--virtual-time-budget=5000', '--print-to-pdf=' + cikti, pathToFileURL(htmlYol).href], { stdio: 'ignore' });
}
console.log(ozet.join('\n') + `\n✓ ${path.relative(KOK, cikti)}`);
