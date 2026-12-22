// 4/D — Resmin çevresindeki beyaz boşluğu kırpar (aynı yerde resim daha büyük görünür).
// Kes-yapıştır sayfaları ve etkinlik kâğıdındaki soru resimleri buradan kullanır (2026-12-22'de ortaklaştırıldı).
// Kırpılmış kopya "<ad>.kirpik.png" olarak kaynağın yanına yazılır; kaynak resim değişmez.
// Windows'ta System.Drawing ile çalışır; başka işletim sisteminde ya da .webp'te kaynak yolu olduğu gibi döner.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

export function kirp(yol) {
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
  try {
    execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], { env: { ...process.env, KY_GIRDI: yol, KY_CIKTI: hedef }, stdio: 'ignore' });
  } catch { return yol; }
  return fs.existsSync(hedef) ? hedef : yol;
}
