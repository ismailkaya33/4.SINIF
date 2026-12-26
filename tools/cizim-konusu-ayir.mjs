// 4/D — "Adım adım çizim" konularını tek tek, kendi sayfası olarak çıkarır.
//
// Yayından kaldırılan "Tüm Etkinlikler" sayfası (A40) 32 konunun kodunu bir arada taşıyordu.
// Bu araç o kaynaktan tek bir konuyu alır, motor parçalarıyla birleştirir ve
// GorselSanatlar/<dosya>.html olarak yazar. Yayındaki konu sayfalarıyla aynı yapıdadır.
//
// Kullanım:
//   node tools/cizim-konusu-ayir.mjs --liste                        → kaynaktaki konuları ve durumlarını yazar
//   node tools/cizim-konusu-ayir.mjs enerji --dosya enerji          → GorselSanatlar/enerji.html üretir
//   node tools/cizim-konusu-ayir.mjs koy --dosya daglararasindakoy --dene
//        → üretir ama yazmaz; yayındaki dosyayla karşılaştırır (aracın kendi denemesi)
//
// Kaynak: Baski/_Kaynaklar/Görsel Sanatlar/adimadimcizim - tum etkinlikler (...).html  (GitHub'a gitmez)
// Kabuk (baş/son HTML): yayındaki GorselSanatlar/daglararasindakoy.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KAYNAK = path.join(KOK, 'Baski', '_Kaynaklar', 'Görsel Sanatlar',
  'adimadimcizim - tum etkinlikler (kaynak, yayindan kaldirildi 2026-12-26).html');
const KABUK = path.join(KOK, 'GorselSanatlar', 'daglararasindakoy.html');

// Motor parçaları (kalem, plan, ders şablonu, ortak yardımcılar, açıcı, ressam seviyeleri)
// kabuk sayfanın kendisinden alınır: yayındaki sürüm, kaynaktakinden birkaç satır farklı
// (kaynaktaki menü sayfası için yazılmıştı). Konu dosyaları kaynaktan gelir.
const MOTOR_ADET = 6;

const arg = process.argv.slice(2);
const konuId = arg.find(a => !a.startsWith('--'));
const sec = (ad) => { const i = arg.indexOf('--' + ad); return i >= 0 ? arg[i + 1] : null; };
const LISTE = arg.includes('--liste');
const DENE = arg.includes('--dene');

const dur = (m) => { console.error(m); process.exit(1); };
if (!fs.existsSync(KAYNAK)) dur('Kaynak sayfa yok:\n  ' + KAYNAK);
if (!fs.existsSync(KABUK)) dur('Kabuk sayfa yok: ' + KABUK);

const kaynak = fs.readFileSync(KAYNAK, 'utf8');
const moduller = new Map();
for (const m of kaynak.matchAll(/<script[^>]*data-f="([^"]+)"[^>]*>([\s\S]*?)<\/script>/g)) {
  moduller.set(m[1], m[2]);
}

// Konu başlıkları: kaynaktaki kart kataloğundan (const C={ ... })
const katalog = new Map();
const kBas = kaynak.search(/const C=\{\s*\w+:\{id:'/);
if (kBas >= 0) {
  for (const m of kaynak.slice(kBas, kBas + 30000).matchAll(/(\w+):\{id:'(\w+)'([^}]*)\}/g)) {
    const al = (ad) => {
      const r = m[3].match(new RegExp(ad + ":\\s*'((?:[^'\\\\]|\\\\.)*)'"));
      return r ? r[1].replace(/\\'/g, "'") : '';
    };
    katalog.set(m[2], { baslik: al('t'), aciklama: al('d'), konu: al('k') });
  }
}

if (LISTE) {
  const yayinda = fs.readdirSync(path.join(KOK, 'GorselSanatlar')).filter(f => f.endsWith('.html'));
  const katalogYollari = new Set(JSON.parse(fs.readFileSync(path.join(KOK, 'icerik-katalogu.json'), 'utf8'))
    .icerikler.map(k => k.yol));
  console.log('Kaynaktaki konular (' + katalog.size + '):\n');
  for (const [id, k] of katalog) {
    const ek = moduller.has('konular/' + id + '-usta.js') ? 'usta haritası'
      : moduller.has('konular/' + id + '-ek.js') ? 'ek dosya' : '—';
    const boy = (moduller.get('konular/' + id + '.js') || '').length
      + (moduller.get('konular/' + id + '-usta.js') || '').length
      + (moduller.get('konular/' + id + '-ek.js') || '').length;
    console.log(`  ${id.padEnd(12)} ${k.baslik.padEnd(30)} ${ek.padEnd(14)} ${String(Math.round(boy / 1024)).padStart(4)} KB`);
  }
  console.log('\nYayındaki Görsel Sanatlar sayfaları (' + yayinda.length + '): ' + yayinda.join(', '));
  console.log('Katalogda olmayan dosya: ' + (yayinda.filter(f => !katalogYollari.has('GorselSanatlar/' + f)).join(', ') || 'yok'));
  process.exit(0);
}

if (!konuId) dur('Konu kimliği gerek. Önce: node tools/cizim-konusu-ayir.mjs --liste');
const konuDosyasi = 'konular/' + konuId + '.js';
if (!moduller.has(konuDosyasi)) dur('Kaynakta böyle bir konu yok: ' + konuId);

// Konunun kendi parçaları: önce usta/ek haritası, sonra konunun kendisi (yayındaki sıra).
const parcalar = [];
if (moduller.has('konular/ek.js') && moduller.has('konular/' + konuId + '-ek.js')) parcalar.push('konular/ek.js');
if (moduller.has('konular/' + konuId + '-usta.js')) parcalar.push('konular/' + konuId + '-usta.js');
if (moduller.has('konular/' + konuId + '-ek.js')) parcalar.push('konular/' + konuId + '-ek.js');
parcalar.push(konuDosyasi);

for (const p of parcalar) if (!moduller.has(p)) dur('Kaynakta eksik parça: ' + p);

// Kabuğu al: ilk 6 script motor parçasıdır, olduğu gibi kalır; sonrası konuya göre yenilenir.
const kabuk = fs.readFileSync(KABUK, 'utf8');
const kabukBloklar = [...kabuk.matchAll(/<script[^>]*>[\s\S]*?<\/script>/g)];
if (kabukBloklar.length <= MOTOR_ADET) dur('Kabukta beklenen script blokları yok.');
const ilk = kabukBloklar[0].index;
const motorSon = kabukBloklar[MOTOR_ADET - 1];
const sonBlok = kabukBloklar[kabukBloklar.length - 1];
const bas = kabuk.slice(0, ilk);
const motor = kabuk.slice(ilk, motorSon.index + motorSon[0].length);
const son = kabuk.slice(sonBlok.index + sonBlok[0].length);

const bilgi = katalog.get(konuId) || { baslik: konuId, aciklama: '', konu: '' };
const baslik = sec('baslik') || bilgi.baslik;
const aciklama = sec('aciklama') || ('4. sınıf adım adım çizim: ' + (bilgi.aciklama || baslik).replace(/^./, c => c.toLowerCase()));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const yeniBas = bas
  .replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(baslik) + '</title>')
  .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + esc(aciklama) + b);

const govde = parcalar.map(p => '<script>' + moduller.get(p) + '</script>').join('\n');
const sayfa = yeniBas + motor + '\n' + govde + son;

const dosyaAdi = (sec('dosya') || konuId) + '.html';
const hedef = path.join(KOK, 'GorselSanatlar', dosyaAdi);

console.log('Konu: ' + konuId + ' · ' + baslik);
console.log('Parçalar: (kabuktan) 6 motor dosyası → ' + parcalar.join(' → '));
console.log('Sayfa boyutu: ' + (sayfa.length / 1024).toFixed(0) + ' KB');

if (DENE) {
  if (!fs.existsSync(hedef)) dur('Karşılaştırılacak yayındaki dosya yok: ' + hedef);
  const simdiki = fs.readFileSync(hedef, 'utf8');
  console.log('Yayındaki dosya: ' + (simdiki.length / 1024).toFixed(0) + ' KB');
  console.log(sayfa === simdiki ? 'DENEME GEÇTİ: üretilen sayfa yayındakiyle birebir aynı.'
    : 'FARK VAR: üretilen sayfa yayındakiyle aynı değil (uzunluk farkı ' + (sayfa.length - simdiki.length) + ' karakter).');
  process.exit(sayfa === simdiki ? 0 : 1);
}

if (fs.existsSync(hedef)) dur('Bu dosya zaten var, üzerine yazmam: ' + hedef);
fs.writeFileSync(hedef, sayfa, 'utf8');
console.log('Yazıldı: GorselSanatlar/' + dosyaAdi);
console.log('Sırada: katalog satırı (unite), mini resim sahnesi, denetim araçları, TEST40 maddesi.');
