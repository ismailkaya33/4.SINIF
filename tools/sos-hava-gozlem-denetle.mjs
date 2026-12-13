// Yalnız bu teslimi denetler; öğrenci listesi veya başka içerik okumaz.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import konu, { hafta, sayilar, turler } from './etkinlik-sayfasi/sos-hava-gozlem.mjs';
import pano from './etkinlik-sayfasi/sos-hava-gozlem-pano.mjs';
const kok = path.resolve(import.meta.dirname, '..');
const hedef = path.join(kok, 'Baski/Sosyal Bilgiler/Hava Olayları ve Gözlem');
assert.equal(hafta.length, 5);
assert.equal(konu.sayfalar.length, 1);
assert.equal(konu.sayfalar[0].length, 8);
assert.deepEqual(sayilar, [1,3,1,0,0]);
assert.equal(sayilar[1] - (sayilar[0]+sayilar[2]), 1);
assert.equal(sayilar[0]+2+sayilar[2], 4); // Hatalı grafik toplamı.
for (const [,s] of turler) assert.equal((pano.sayfalar[0][0].html.match(new RegExp(`data-hava="${s}"`, 'g'))||[]).length,5);
const sifre = konu.sayfalar[0].find(b=>b.tur==='sifre');
assert.equal(sifre.kelime, 'KAR');
assert.deepEqual(sifre.sorular.map(q=>q.d),[1,2,0]);
const dosya = { 'sos-hava-gozlem': 'Hava Gözlem Haftası (etkinlik)', 'sos-hava-gozlem-pano': 'Hava Gözlem Haftası - Sınıf Panosu (etkinlik)' };
for (const ad of ['sos-hava-gozlem','sos-hava-gozlem-pano']) {
  const html = fs.readFileSync(path.join(hedef,'kaynak',dosya[ad]+'.html'),'utf8');
  if(ad.endsWith('-pano')) assert.ok(!/<div class="kim">/.test(html));
  else { assert.match(html, /<div class="kim">/); assert.ok(!html.includes('.kim{display:none}')); }
  assert.ok(!/<(?:script|img)[^>]+src="https?:/i.test(html));
}
const tahtaYol = path.join(kok,'Baski/Sosyal Bilgiler/Hava Olayları ve Gözlem/Hava Gözlem Haftası (etkinlik - tahta).html');
const tahta = fs.readFileSync(tahtaYol,'utf8');
assert.match(tahta,/const SINIF = null/);
// 2026-12-12: tahtada renkli maskot var (öğretmenin kararı); eski "maskot yalnız baskıda" denetimi kaldırıldı.
const tarayici = process.env.SKETCHNOTE_TARAYICI || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const tmp = path.join(kok,'tmp/hava-denetim');
fs.mkdirSync(tmp,{recursive:true});
const test = `<script>
try {
  const a = (x,m) => { if(!x) throw Error(m); };
  a(document.querySelectorAll('.kart').length === 8,'8 görev kartı');
  document.querySelector('.kart').click();
  let cevap = 0;
  for(let n=0; n<E.length; n++) {
    const cs = [...document.querySelectorAll('#icerik .c')];
    a(cs.every(c=>!c.classList.contains('acik')),'Cevap başlangıçta gizli');
    if(cs.length) {
      document.querySelector('#ileri').click();
      a(cs[0].classList.contains('acik'),'Tek cevap açma');
      document.querySelector('#geri').click();
      a(!cs[0].classList.contains('acik'),'Cevabı geri gizleme');
      document.querySelector('#hepsi').click();
      a(cs.every(c=>c.classList.contains('acik')),'Tümünü açma');
      cevap += cs.length;
    }
    document.querySelector('#ileri').click();
  }
  a(!document.querySelector('#ana').classList.contains('gizli'),'Bölümlere dönüş');
  document.body.dataset.test = 'OK '+E.length+' ekran, '+cevap+' cevap';
} catch(e) { document.body.dataset.test='FAIL '+e.message; }
</script>`;
const testYol = path.join(tmp,'tahta-test.html');
fs.writeFileSync(testYol,tahta.replace('</body>',test+'</body>'));
const dom = execFileSync(tarayici,['--headless','--disable-gpu','--no-sandbox',`--user-data-dir=${path.join(kok,'tmp/hava-edge')}`,'--window-size=1920,1080','--virtual-time-budget=1000','--dump-dom',pathToFileURL(testYol).href],{encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:32<<20});
const sonuc = dom.match(/data-test="([^"]*)"/)?.[1];
assert.ok(sonuc?.startsWith('OK'),sonuc||'Tahta test betiği çalışmadı');
console.log('✓ 8 görev (şifrede 3 alt soru), 5 gün, 25 kesme simgesi; sayımlar ve farklar doğru.');
console.log('✓ Kâğıtta boş kimlik alanı var, pano kimliksiz; sınıf listesi gömülmemiş.');
console.log('✓ Tahta gezinme / aç / gizle / tümünü aç / bölümlere dönüş: '+sonuc);
