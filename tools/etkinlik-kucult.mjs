// 4/D — Tek dosya HTML etkinliğin içindeki gömülü resimleri küçültür (dosya küçülür, etkinlik aynı kalır).
// Resimler sayfanın içine "data:image/..." diye gömülü duruyor; bu araç her birini açar, gerekirse
// enini kısaltır, JPEG olarak yeniden kaydeder ve sayfaya geri yazar. Sayfanın yazısına, koduna dokunmaz.
//
// Kullanım:
//   node tools/etkinlik-kucult.mjs <dosya.html> --rapor            → yalnız ölçer, hiçbir şey yazmaz
//   node tools/etkinlik-kucult.mjs <dosya.html>                    → <dosya>.kucuk.html yazar (kaynak durur)
//   node tools/etkinlik-kucult.mjs <dosya.html> --yerine           → dosyanın kendisini değiştirir (.yedek bırakır)
//   ... --en 1200 --kalite 78                                      → en çok 1200 piksel en, JPEG kalite 78
//
// Windows'ta System.Drawing ile çalışır (resim-kirp.mjs ile aynı yol); başka işletim sisteminde durur.
// Resim büyüyorsa ya da açılamıyorsa o resim olduğu gibi bırakılır.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const arg = process.argv.slice(2);
const dosya = arg.find(a => !a.startsWith('--'));
const sayi = (ad, varsayilan) => {
  const i = arg.indexOf('--' + ad);
  return i >= 0 && arg[i + 1] ? Number(arg[i + 1]) : varsayilan;
};
const EN = sayi('en', 1200);
const KALITE = sayi('kalite', 78);
const RAPOR = arg.includes('--rapor');
const YERINE = arg.includes('--yerine');

if (!dosya) { console.error('Kullanım: node tools/etkinlik-kucult.mjs <dosya.html> [--rapor] [--yerine] [--en 1200] [--kalite 78]'); process.exit(1); }
if (!fs.existsSync(dosya)) { console.error('Dosya yok: ' + dosya); process.exit(1); }
if (process.platform !== 'win32') { console.error('Bu araç Windows ister (System.Drawing).'); process.exit(1); }

const kb = b => (b / 1024).toFixed(0).padStart(5) + ' KB';
const mb = b => (b / 1048576).toFixed(2) + ' MB';

const metin = fs.readFileSync(dosya, 'utf8');
const bastaki = fs.statSync(dosya).size;
// Gömülü resimler: data:image/jpeg|png;base64,.... (araya satır sonu girmiş olabilir)
const kalip = /data:image\/(jpe?g|png);base64,([A-Za-z0-9+/=\s]*)/g;
const bulunan = [...metin.matchAll(kalip)];
if (!bulunan.length) { console.log('Gömülü resim bulunamadı.'); process.exit(0); }

const gecici = fs.mkdtempSync(path.join(os.tmpdir(), '4d-kucult-'));
const girdiKlasor = path.join(gecici, 'girdi');
const ciktiKlasor = path.join(gecici, 'cikti');
fs.mkdirSync(girdiKlasor); fs.mkdirSync(ciktiKlasor);

const resimler = bulunan.map((m, i) => {
  const ham = Buffer.from(m[2].replace(/\s+/g, ''), 'base64');
  const ad = String(i).padStart(4, '0') + '.' + (m[1].startsWith('jp') ? 'jpg' : 'png');
  fs.writeFileSync(path.join(girdiKlasor, ad), ham);
  return { eslesme: m[0], tur: m[1], ad, eski: ham.length };
});

// Tek PowerShell turunda hepsini işler: "ad en boy yeniEn yeniBoy yeniBayt"
const ps = `
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$enc = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$par = New-Object Drawing.Imaging.EncoderParameters 1
$par.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([int]$env:KC_KALITE)
foreach ($f in Get-ChildItem $env:KC_GIRDI -File) {
  try {
    $b = [Drawing.Bitmap]::FromFile($f.FullName)
    $w = $b.Width; $h = $b.Height
    $o = [double]$env:KC_EN / $w
    if ($o -ge 1) { $o = 1 }
    $nw = [int][Math]::Round($w * $o); $nh = [int][Math]::Round($h * $o)
    if ($nw -lt 1) { $nw = 1 }; if ($nh -lt 1) { $nh = 1 }
    $y = New-Object Drawing.Bitmap $nw, $nh
    $g = [Drawing.Graphics]::FromImage($y)
    $g.CompositingQuality = 'HighQuality'
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.SmoothingMode = 'HighQuality'
    $g.PixelOffsetMode = 'HighQuality'
    # PNG saydamlığı JPEG'de siyaha dönmesin diye önce beyaz zemin
    $g.Clear([Drawing.Color]::White)
    $g.DrawImage($b, 0, 0, $nw, $nh)
    $g.Dispose()
    $hedef = Join-Path $env:KC_CIKTI ($f.BaseName + '.jpg')
    $y.Save($hedef, $enc, $par)
    $y.Dispose(); $b.Dispose()
    $yeni = (Get-Item $hedef).Length
    Write-Output ("$($f.BaseName) $w $h $nw $nh $yeni")
  } catch {
    Write-Output ("$($f.BaseName) HATA")
  }
}
`;

const ciktiMetni = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], {
  env: { ...process.env, KC_GIRDI: girdiKlasor, KC_CIKTI: ciktiKlasor, KC_EN: String(EN), KC_KALITE: String(KALITE) },
  encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
});

const olcum = new Map();
for (const satir of ciktiMetni.split(/\r?\n/)) {
  const p = satir.trim().split(/\s+/);
  if (p.length === 6) olcum.set(p[0], { en: +p[1], boy: +p[2], yeniEn: +p[3], yeniBoy: +p[4], yeniBayt: +p[5] });
}

let kucuktu = 0, atlandi = 0, eskiToplam = 0, yeniToplam = 0;
const degisim = new Map();
for (const r of resimler) {
  const anahtar = r.ad.replace(/\.(jpg|png)$/, '');
  const o = olcum.get(anahtar);
  eskiToplam += r.eski;
  if (!o) { atlandi++; yeniToplam += r.eski; r.not = 'açılamadı'; continue; }
  r.en = o.en; r.boy = o.boy; r.yeniEn = o.yeniEn; r.yeniBoy = o.yeniBoy; r.yeni = o.yeniBayt;
  if (o.yeniBayt >= r.eski) { atlandi++; yeniToplam += r.eski; r.not = 'zaten küçük'; continue; }
  kucuktu++; yeniToplam += o.yeniBayt;
  if (!RAPOR) {
    const yeniHam = fs.readFileSync(path.join(ciktiKlasor, anahtar + '.jpg'));
    degisim.set(r.eslesme, 'data:image/jpeg;base64,' + yeniHam.toString('base64'));
  }
}

console.log(`Dosya: ${dosya}  (${mb(bastaki)})`);
console.log(`Gömülü resim: ${resimler.length} · küçülen ${kucuktu} · dokunulmayan ${atlandi}`);
console.log(`Ayar: en çok ${EN} piksel en · JPEG kalite ${KALITE}`);
console.log(`Resimlerin toplamı: ${mb(eskiToplam)} → ${mb(yeniToplam)}`);
const enBuyuk = resimler.filter(r => r.yeni).sort((a, b) => b.eski - a.eski).slice(0, 5);
if (enBuyuk.length) {
  console.log('En büyük beş resim:');
  for (const r of enBuyuk) console.log(`  ${r.ad}  ${r.en}x${r.boy} → ${r.yeniEn}x${r.yeniBoy}  ${kb(r.eski)} → ${kb(r.yeni)}`);
}

if (RAPOR) {
  const tahmin = bastaki - Math.round((eskiToplam - yeniToplam) * 4 / 3);
  console.log(`Tahmini yeni dosya boyutu: ${mb(tahmin)}  (yalnız rapor, hiçbir şey yazılmadı)`);
  fs.rmSync(gecici, { recursive: true, force: true });
  process.exit(0);
}

let yeniMetin = metin;
for (const [eski, yeni] of degisim) yeniMetin = yeniMetin.replace(eski, () => yeni);

const hedefDosya = YERINE ? dosya : dosya.replace(/\.html$/i, '.kucuk.html');
if (YERINE) fs.copyFileSync(dosya, dosya + '.yedek');
fs.writeFileSync(hedefDosya, yeniMetin, 'utf8');
fs.rmSync(gecici, { recursive: true, force: true });
console.log(`Yazıldı: ${hedefDosya}  ${mb(bastaki)} → ${mb(fs.statSync(hedefDosya).size)}`);
if (YERINE) console.log(`Yedek: ${dosya}.yedek`);
console.log('Yayından önce: resimleri ekranda eskisiyle karşılaştır, öğretmen onaylasın.');
