// Ortak parçaları (cevap defteri, rapor motoru, işlem alanı) etkinliklerdeki gömülü kopyalara yayar.
// Kullanım: node tools/ortak-parcalari-yay.mjs [--dene]   (--dene: dosya yazmaz, yalnız ne değişeceğini söyler)
// Gömülü kopya, ana dosyanın git geçmişindeki hiçbir sürümüyle aynı değilse (elle değiştirilmişse) dokunmaz, uyarır.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DENE = process.argv.includes('--dene');
const DERSLER = ['Turkce', 'Matematik', 'Fen', 'Sosyal', 'Insanhaklari', 'Trafik'];
// Kendi karalama tahtası olan etkinlikler:
const ISLEM_ALANI_YOK = new Set(['Matematik/carpmaustalari.html']);

const oku = p => fs.readFileSync(path.join(KOK, p), 'utf8').replace(/\r\n/g, '\n');
const D_BAS = 'function createResultBook', D_BIT = '\n  return book;\n}';
const M_BAS = 'const RaporMotoru', M_BIT = '\n})();';
const parca = (t, bas, bit) => { const i = t.indexOf(bas), j = t.lastIndexOf(bit); return i >= 0 && j > i ? t.slice(i, j + bit.length) : null; };
const yeniDefter = parca(oku('tools/sonuc-defteri.js'), D_BAS, D_BIT);
const yeniMotor = parca(oku('.claude/skills/4d-icerik-uret/assets/rapor_motoru.js'), M_BAS, M_BIT);
const islem = oku('tools/islem-alani.js').trim();
const IA_BAS = '<!-- islem-alani:basla -->', IA_BIT = '<!-- islem-alani:bit -->\n';
const islemBlok = IA_BAS + '\n<script>\n' + islem + '\n</script>\n' + IA_BIT;

// Bilinen sürümler (git geçmişinden): yalnız bunlardan biriyle aynı olan kopya değiştirilir.
function gecmis(dosya, bas, bit) {
  const out = new Set();
  let kayitlar = [];
  try { kayitlar = execSync('git log --format=%H -- "' + dosya + '"', { cwd: KOK, encoding: 'utf8' }).trim().split('\n').filter(Boolean); } catch (e) { /* git yok */ }
  for (const k of kayitlar) {
    try {
      const t = execSync('git show ' + k + ':"' + dosya + '"', { cwd: KOK, encoding: 'utf8', maxBuffer: 1 << 24 }).replace(/\r\n/g, '\n');
      const p = parca(t, bas, bit); if (p) out.add(p);
    } catch (e) { /* o kayıtta dosya yok */ }
  }
  return out;
}
const BILINEN = new Set([...gecmis('tools/sonuc-defteri.js', D_BAS, D_BIT),
  ...gecmis('.claude/skills/4d-icerik-uret/assets/rapor_motoru.js', M_BAS, M_BIT)]);

function degistir(metin, bas, bit, yeni, denetle) {
  const i = metin.indexOf(bas);
  if (i < 0) return { metin, durum: 'yok' };
  const j = metin.indexOf(bit, i);
  if (j < 0) return { metin, durum: 'bitis-yok' };
  const eski = metin.slice(i, j + bit.length);
  if (eski === yeni) return { metin, durum: 'guncel' };
  if (denetle && !BILINEN.has(eski)) return { metin, durum: 'elle-degismis' };
  return { metin: metin.slice(0, i) + yeni + metin.slice(j + bit.length), durum: 'degisti' };
}

let toplam = 0, uyari = 0;
for (const ders of DERSLER) {
  for (const ad of fs.readdirSync(path.join(KOK, ders)).filter(f => f.endsWith('.html'))) {
    const yol = ders + '/' + ad, tam = path.join(KOK, yol);
    const ham = fs.readFileSync(tam, 'utf8'), crlf = ham.includes('\r\n');
    let m = ham.replace(/\r\n/g, '\n');
    const notlar = [];
    const isle = (bas, bit, yeni, etiket) => {
      const r = degistir(m, bas, bit, yeni, true);
      if (r.durum === 'bitis-yok' || r.durum === 'elle-degismis') { notlar.push('UYARI ' + etiket + ': ' + r.durum); uyari++; }
      else if (r.durum === 'degisti') { m = r.metin; notlar.push(etiket); }
      return r.durum !== 'yok';
    };
    const defterli = isle(D_BAS, D_BIT, yeniDefter, 'cevap defteri');
    const motorlu = isle(M_BAS, M_BIT, yeniMotor, 'rapor motoru');
    if (ders === 'Matematik' && (defterli || motorlu) && !ISLEM_ALANI_YOK.has(yol)) {
      if (m.includes(IA_BAS)) {
        const r = degistir(m, IA_BAS, IA_BIT, islemBlok, false);
        if (r.durum === 'degisti') { m = r.metin; notlar.push('işlem alanı'); }
      } else {
        const k = m.lastIndexOf('</body>');
        if (k < 0) { notlar.push('UYARI </body> yok'); uyari++; }
        else { m = m.slice(0, k) + islemBlok + m.slice(k); notlar.push('işlem alanı (yeni)'); }
      }
    }
    if (!notlar.length) continue;
    console.log(yol + ': ' + notlar.join(', '));
    if (notlar.some(n => !n.startsWith('UYARI'))) {
      toplam++;
      if (!DENE) fs.writeFileSync(tam, crlf ? m.replace(/\n/g, '\r\n') : m, 'utf8');
    }
  }
}
console.log((DENE ? '[deneme] ' : '') + toplam + ' dosya ' + (DENE ? 'değişecek' : 'güncellendi') + ', ' + uyari + ' uyarı.');
if (uyari) process.exitCode = 1;
