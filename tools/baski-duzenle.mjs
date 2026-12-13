// Baski/ klasörünü öğretmenin kullanacağı biçimde toparlar (öğretmenin isteği 2026-12-13).
//   node tools/baski-duzenle.mjs            → kopyala + toparla
//   node tools/baski-duzenle.mjs --dene     → yalnız ne yapacağını yazar
//
// 1. Portal etkinliklerinin kopyası: <Ders>/<dosya>.html → Baski/<Ders adı>/<Konu>/"<Ad> (etkileşimli etkinlik).html"
//    (tahtada telefonsuz/internetsiz açılır; Drive'dan paylaşılır). Yer: tools/baski-duzen.json → "etkinlikler".
//    Etkinlik portal dışında açılınca sonuç öğretmen paneline gitmez (portal yok).
// 2. Portal defter notlarının kopyası: <Ders>/DefterNotlari/<dosya> → "<Ad> (defter notu).<uzantı>" ("defterNotlari").
// 3. Yol A defter notu: <Konu>/defter notu/sayfa.png → "<Konu> (defter notu).png" (konu klasörünün üstünde).
// 4. Konu klasörünün üstünde yalnız öğretmenin kullanacağı dosyalar kalır: PDF'ler (kâğıt, cevap anahtarı, kes-yapıştır),
//    tahta HTML'leri, etkileşimli etkinlik kopyaları, defter notu resimleri. PDF'in kaynağı olan HTML, tek resimler ve
//    yardımcı dosyalar kaynak/ alt klasörüne taşınır. Alt klasörler (resim/, defter notu/, kaynak/) olduğu gibi kalır.
// Daha önce kopyalanıp artık listede olmayan kopyalar silinir (kayıt: Baski/Ayarlar/kopyalar.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DERS_AD, dosyaAdi } from './baski-yolu.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASKI = path.join(KOK, 'Baski');
const DENE = process.argv.includes('--dene');
const oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), 'utf8'));
const duzen = oku('tools/baski-duzen.json');
const katalog = oku('icerik-katalogu.json').icerikler;
const defter = oku('defter-notlari.json').defterNotlari;
const KLASOR_DERS = { ...DERS_AD, Oyunlar: 'Oyunlar' };
const temizAd = s => dosyaAdi(String(s).replace(/\p{Extended_Pictographic}|️/gu, '')).replace(/\s+/g, ' ').trim();

const islem = { kopya: 0, ayni: 0, tasima: 0, silme: 0 };
const uyari = [];
const yapilan = new Set();
const ayniMi = (a, b) => fs.existsSync(b) && fs.statSync(a).size === fs.statSync(b).size && fs.readFileSync(a).equals(fs.readFileSync(b));
function kopyala(kaynak, hedef) {
  yapilan.add(path.relative(BASKI, hedef));
  if (ayniMi(kaynak, hedef)) { islem.ayni++; return; }
  islem.kopya++;
  if (DENE) { console.log('kopya  ', path.relative(BASKI, hedef)); return; }
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.copyFileSync(kaynak, hedef);
}
function tasi(kaynak, hedef) {
  if (fs.existsSync(hedef)) { // aynıysa eskisini sil, farklıysa adını koru
    if (ayniMi(kaynak, hedef)) { if (!DENE) fs.rmSync(kaynak); islem.tasima++; return; }
    hedef = hedef.replace(/(\.[^.]+)$/, ` (${Date.now()})$1`);
  }
  islem.tasima++;
  if (DENE) { console.log('kaynak/ ', path.relative(BASKI, kaynak)); return; }
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.renameSync(kaynak, hedef);
}

// 1. Etkinlikler
for (const e of katalog) {
  if (e.gizli) continue;
  const yer = duzen.etkinlikler[e.yol];
  if (!yer) { uyari.push(`konusu yazılmamış etkinlik: ${e.yol} (${e.ad}) → tools/baski-duzen.json`); continue; }
  const kaynak = path.join(KOK, ...e.yol.split('/'));
  if (!fs.existsSync(kaynak)) { uyari.push(`dosya yok: ${e.yol}`); continue; }
  kopyala(kaynak, path.join(BASKI, ...yer.split('/'), `${temizAd(e.ad)} (etkileşimli etkinlik).html`));
}
// 2. Portal defter notları
for (const d of defter) {
  const anahtar = `${d.ders}/${d.dosya}`, yer = duzen.defterNotlari[anahtar];
  if (!yer) { uyari.push(`konusu yazılmamış defter notu: ${anahtar} → tools/baski-duzen.json`); continue; }
  const kaynak = path.join(KOK, d.ders, 'DefterNotlari', d.dosya);
  if (!fs.existsSync(kaynak)) { uyari.push(`dosya yok: ${d.ders}/DefterNotlari/${d.dosya}`); continue; }
  kopyala(kaynak, path.join(BASKI, ...yer.split('/'), `${temizAd(d.ad)} (defter notu)${path.extname(d.dosya).toLowerCase()}`));
}

// 3 + 4. Konu klasörleri
const OGRETMEN = /\.pdf$|tahta\)\.html$|\(etkileşimli etkinlik\)\.html$|\(defter notu\)\.(png|jpe?g)$/i;
for (const ders of Object.values(KLASOR_DERS)) {
  const dk = path.join(BASKI, ders);
  if (!fs.existsSync(dk)) continue;
  const konular = ders === 'Oyunlar' ? [dk] : fs.readdirSync(dk, { withFileTypes: true })
    .filter(x => x.isDirectory() && !x.name.startsWith('_')).map(x => path.join(dk, x.name));
  for (const kk of konular) {
    // Yol A sayfaları: defter notu/ altında (alt klasörler dahil) "sayfa.png" ya da "*defter-notu.png".
    // Portalda zaten olan konular (baski-duzen.json → yolASayfasiPortalda) iki kez konmaz.
    const dn = path.join(kk, 'defter notu'), konu = path.basename(kk);
    const portalda = (duzen.yolASayfasiPortalda || []).includes(`${ders}/${konu}`);
    const sayfalar = [];
    const ara = d => { for (const x of fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)) : []) {
      if (x.isDirectory()) ara(path.join(d, x.name)); else if (/^sayfa\.png$|defter-notu\.png$/i.test(x.name)) sayfalar.push(path.join(d, x.name)); } };
    if (!portalda) ara(dn);
    sayfalar.forEach((s, i) => kopyala(s, path.join(kk, `${konu}${sayfalar.length > 1 ? ' ' + (i + 1) : ''} (defter notu).png`)));
    if (DENE && !fs.existsSync(kk)) continue;
    for (const f of fs.existsSync(kk) ? fs.readdirSync(kk, { withFileTypes: true }) : []) {
      if (!f.isFile() || f.name.toLowerCase() === 'desktop.ini' || OGRETMEN.test(f.name)) continue;
      const tam = path.join(kk, f.name);
      // PDF'i olmayan HTML (ör. eski tahta dosyası) öğretmenin kullandığı bir sayfa olabilir: yerinde bırakılır.
      if (/\.html?$/i.test(f.name) && !fs.existsSync(tam.replace(/\.html?$/i, '.pdf'))) {
        uyari.push(`yerinde bırakıldı (PDF'i yok, tahta sayfası olabilir): ${path.relative(BASKI, tam)}`); continue;
      }
      tasi(tam, path.join(kk, 'kaynak', f.name));
    }
  }
}

// Eski kopyaların temizliği
const kayitYol = path.join(BASKI, 'Ayarlar', 'kopyalar.json');
const eski = fs.existsSync(kayitYol) ? JSON.parse(fs.readFileSync(kayitYol, 'utf8')) : [];
for (const r of eski) if (!yapilan.has(r) && fs.existsSync(path.join(BASKI, r))) {
  islem.silme++;
  if (DENE) console.log('sil    ', r); else fs.rmSync(path.join(BASKI, r));
}
if (!DENE) { fs.mkdirSync(path.dirname(kayitYol), { recursive: true }); fs.writeFileSync(kayitYol, JSON.stringify([...yapilan].sort(), null, 1)); }

for (const u of uyari) console.log('⚠ ' + u);
console.log(`${DENE ? '(deneme) ' : ''}✓ ${islem.kopya} kopya, ${islem.ayni} zaten güncel, ${islem.tasima} dosya kaynak/ klasörüne, ${islem.silme} eski kopya silindi`);
