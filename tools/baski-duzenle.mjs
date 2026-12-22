// Baski/ klasörünü öğretmenin kullanacağı biçimde toparlar (öğretmenin isteği 2026-12-13; yeni düzen 2026-12-22).
//   node tools/baski-duzenle.mjs            → kopyala + toparla + numarala
//   node tools/baski-duzenle.mjs --dene     → yalnız ne yapacağını yazar
//
// Konu klasörünü açınca öğretmen yalnız şunları görür (alt klasör YOK):
//   numaralı defter notları, her notun kes-yapıştır PDF'i, numaralı etkinlik kâğıtları (cevap anahtarı aynı numarayla
//   yanında), kâğıtların tahta HTML'leri, değerlendirme/ödev, HTML etkinlikler (portal etkinliği kopyası, simülasyon).
// 1. Portal etkinliklerinin kopyası: <Ders>/<dosya>.html → "<Ad> (etkileşimli etkinlik).html" (tools/baski-duzen.json → etkinlikler).
// 2. Portal defter notlarının kopyası → "<Ad> (defter notu).<uzantı>" (defterNotlari). Sıralı konuda "<kısa> <n> - <alt başlık>".
// 3. Yol A defter notu sayfası (defter notu/…/sayfa.png) → "(defter notu).png" (portalda olmayan konular).
// 4. Konu klasöründeki her alt klasör (kaynak/, resim/, defter notu/ …) ve öğretmene ait olmayan dosya
//    Baski/_Kaynaklar/<Ders>/<Konu>/ altına taşınır (baski-yolu.mjs → kaynakKlasoru). Taşımalar Ayarlar/tasima-kaydi.json'a yazılır.
// 5. Numaralama: tools/baski-sira.json'daki başlıklar "<kısa> <n> - <başlık> (<tür>)" olur; yeniden basılan dosya eskisinin yerine geçer.
// Daha önce kopyalanıp artık listede olmayan kopyalar silinir (kayıt: Baski/Ayarlar/kopyalar.json; yalnız depodaki dosyaların kopyaları).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DERS_AD, dosyaAdi, kaynakKlasoru } from './baski-yolu.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASKI = path.join(KOK, 'Baski');
const DENE = process.argv.includes('--dene');
const oku = f => JSON.parse(fs.readFileSync(path.join(KOK, f), 'utf8'));
const duzen = oku('tools/baski-duzen.json');
const sira = oku('tools/baski-sira.json').konular;
const katalog = oku('icerik-katalogu.json').icerikler;
const defter = oku('defter-notlari.json').defterNotlari;
const KLASOR_DERS = { ...DERS_AD, GorselSanatlar: 'Görsel Sanatlar', Oyunlar: 'Oyunlar' };
const temizAd = s => dosyaAdi(String(s).replace(/\p{Extended_Pictographic}|️/gu, '')).replace(/\s+/g, ' ').trim();
const goreli = p => path.relative(BASKI, p);
const kayitYol = path.join(BASKI, 'Ayarlar', 'kopyalar.json');
const eski = fs.existsSync(kayitYol) ? JSON.parse(fs.readFileSync(kayitYol, 'utf8')) : [];
const eskiKopya = new Set(eski);

const islem = { kopya: 0, ayni: 0, tasima: 0, numara: 0, silme: 0 };
const uyari = [], kayit = [];
const yapilan = new Set();
const ayniMi = (a, b) => fs.existsSync(b) && fs.statSync(a).size === fs.statSync(b).size && fs.readFileSync(a).equals(fs.readFileSync(b));

// Sıralı konuda başlığın numaralı adı; listede yoksa null.
// sadeceAd: defter notu ve kes-yapıştır yalnız alt başlık adıyla eşleşir (kâğıt başlığıyla değil).
function numarali(konuYer, baslik, sadeceAd = false) {
  const s = sira[konuYer]; if (!s) return null;
  const i = s.sira.findIndex(x => x.ad === baslik || (!sadeceAd && (x.dosyalar || []).includes(baslik)));
  return i < 0 ? null : `${s.kisa} ${i + 1} - ${baslik}`;
}
function defterAdi(konuYer, anahtar, varsayilan) {
  const s = sira[konuYer]; const i = s ? s.sira.findIndex(x => x.defter === anahtar) : -1;
  return i < 0 ? varsayilan : `${s.kisa} ${i + 1} - ${s.sira[i].ad}`;
}
function kopyala(kaynak, hedef) {
  yapilan.add(goreli(hedef));
  if (ayniMi(kaynak, hedef)) { islem.ayni++; return; }
  islem.kopya++;
  if (DENE) { console.log('kopya   ', goreli(hedef)); return; }
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.copyFileSync(kaynak, hedef);
}
// Kaynak taşıma: hedefte aynısı varsa kaynak silinir, farklıysa ikisi de kalır (taşınan saat damgalı adla).
function tasi(kaynak, hedef) {
  if (fs.existsSync(hedef)) {
    if (ayniMi(kaynak, hedef)) { if (!DENE) fs.rmSync(kaynak); islem.tasima++; return; }
    hedef = hedef.replace(/(\.[^.\\/]+)?$/, m => ` (${Date.now()})${m}`);
  }
  islem.tasima++;
  if (DENE) { console.log('kaynak  ', goreli(kaynak), '→', goreli(hedef)); return; }
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.renameSync(kaynak, hedef);
  kayit.push([goreli(kaynak), goreli(hedef)]);
}
// Klasörü içindekilerle birlikte _Kaynaklar'a taşır (birleştirerek); boşalan klasör silinir.
function klasorTasi(kl) {
  for (const x of fs.readdirSync(kl, { withFileTypes: true })) {
    const tam = path.join(kl, x.name);
    if (x.isDirectory()) { klasorTasi(tam); continue; }
    const hedef = kaynakKlasoru(tam);
    if (x.name.toLowerCase() === 'desktop.ini' && fs.existsSync(hedef)) { if (!DENE) fs.rmSync(tam, { force: true }); continue; }
    tasi(tam, hedef);
  }
  if (!DENE) try { fs.rmdirSync(kl); } catch { uyari.push(`klasör boşalmadı: ${goreli(kl)}`); }
}
// Yeniden adlandırma (numaralama): yeni basılan dosya eskisinin yerine geçer.
function adlandir(eski, yeni) {
  islem.numara++;
  if (DENE) { console.log('numara  ', goreli(eski), '→', path.basename(yeni)); return; }
  if (fs.existsSync(yeni)) fs.rmSync(yeni);
  fs.renameSync(eski, yeni);
  kayit.push([goreli(eski), goreli(yeni)]);
}

// 1. Etkinlikler
for (const e of katalog) {
  if (e.gizli) continue;
  const yer = duzen.etkinlikler[e.yol];
  if (!yer) { uyari.push(`konusu yazılmamış etkinlik: ${e.yol} (${e.ad}) → tools/baski-duzen.json`); continue; }
  const kaynak = path.join(KOK, ...e.yol.split('/'));
  if (!fs.existsSync(kaynak)) { uyari.push(`dosya yok: ${e.yol}`); continue; }
  const ad = temizAd(e.ad);
  kopyala(kaynak, path.join(BASKI, ...yer.split('/'), `${numarali(yer, ad) || ad} (etkileşimli etkinlik).html`));
}
// 2. Portal defter notları
for (const d of defter) {
  const anahtar = `${d.ders}/${d.dosya}`, yer = duzen.defterNotlari[anahtar];
  if (!yer) { uyari.push(`konusu yazılmamış defter notu: ${anahtar} → tools/baski-duzen.json`); continue; }
  const kaynak = path.join(KOK, d.ders, 'DefterNotlari', d.dosya);
  if (!fs.existsSync(kaynak)) { uyari.push(`dosya yok: ${d.ders}/DefterNotlari/${d.dosya}`); continue; }
  const ad = defterAdi(yer, anahtar, temizAd(d.ad));
  kopyala(kaynak, path.join(BASKI, ...yer.split('/'), `${ad} (defter notu)${path.extname(d.dosya).toLowerCase()}`));
}

// 3–5. Konu klasörleri
const OGRETMEN = /\.pdf$|tahta\)\.html$|\(etkileşimli etkinlik\)\.html$|\(defter notu\)\.(png|jpe?g)$/i;
const TUR = /^(.*?) \(((?:etkinlik|ödev|ödev çözümü|değerlendirme|çıkış kartı|adım adım çözüm|defter notu|kes-yapıştır|etkileşimli etkinlik)(?: - [^)]*)?)\)(\.\w+)$/i;
for (const ders of Object.values(KLASOR_DERS)) {
  const dk = path.join(BASKI, ders);
  if (!fs.existsSync(dk)) continue;
  // Ders klasöründeki "_" ile başlayan yardımcı klasörler de kaynaktır.
  if (ders !== 'Oyunlar') for (const x of fs.readdirSync(dk, { withFileTypes: true }))
    if (x.isDirectory() && x.name.startsWith('_')) klasorTasi(path.join(dk, x.name));
  const konular = ders === 'Oyunlar' ? [dk] : fs.readdirSync(dk, { withFileTypes: true })
    .filter(x => x.isDirectory() && !x.name.startsWith('_')).map(x => path.join(dk, x.name));
  for (const kk of konular) {
    const konu = path.basename(kk), konuYer = `${ders}/${konu}`;
    // 4a. Alt klasörler → _Kaynaklar
    for (const x of fs.existsSync(kk) ? fs.readdirSync(kk, { withFileTypes: true }) : []) if (x.isDirectory()) klasorTasi(path.join(kk, x.name));
    // 3. Yol A sayfaları (artık _Kaynaklar/…/defter notu/ altında). Portalda olan konular iki kez konmaz.
    const dnYeni = path.join(kaynakKlasoru(kk), 'defter notu'), dn = fs.existsSync(dnYeni) ? dnYeni : path.join(kk, 'defter notu');
    const portalda = (duzen.yolASayfasiPortalda || []).includes(konuYer);
    const sayfalar = [];
    const ara = d => { for (const x of fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)) : []) {
      if (x.isDirectory()) ara(path.join(d, x.name)); else if (/^sayfa\.png$|defter-notu\.png$/i.test(x.name)) sayfalar.push(path.join(d, x.name)); } };
    if (!portalda) ara(dn);
    sayfalar.forEach((s, i) => kopyala(s, path.join(kk, `${konu}${sayfalar.length > 1 ? ' ' + (i + 1) : ''} (defter notu).png`)));
    // Hazır kes-yapıştır PDF'leri _Kaynaklar'dan konu klasörüne: notun kendi PDF'i (kes) ya da eski toplu PDF (kesHepsi)
    const s = sira[konuYer], kkK = kaynakKlasoru(kk);
    if (s) {
      s.sira.forEach((x, i) => { if (!x.kes) return; const k = path.join(kkK, x.kes);
        if (fs.existsSync(k)) kopyala(k, path.join(kk, `${s.kisa} ${i + 1} - ${x.ad} (kes-yapıştır).pdf`)); else uyari.push(`kes-yapıştır yok: ${goreli(k)}`); });
      if (s.kesHepsi) { const k = path.join(kkK, s.kesHepsi);
        if (fs.existsSync(k)) kopyala(k, path.join(kk, `${konu} (kes-yapıştır - bütün notlar).pdf`)); else uyari.push(`kes-yapıştır yok: ${goreli(k)}`); }
    }
    // 4b + 5. Üstteki dosyalar
    for (const f of fs.existsSync(kk) ? fs.readdirSync(kk, { withFileTypes: true }) : []) {
      if (!f.isFile() || f.name.toLowerCase() === 'desktop.ini') continue;
      const tam = path.join(kk, f.name);
      if (OGRETMEN.test(f.name)) {
        if (yapilan.has(goreli(tam)) || eskiKopya.has(goreli(tam))) continue; // depodan kopya: adını kopyalama adımı verir
        const m = TUR.exec(f.name), yeni = m && numarali(konuYer, m[1], /^(defter notu|kes-yapıştır|etkileşimli etkinlik)$/i.test(m[2]));
        if (yeni) adlandir(tam, path.join(kk, `${yeni} (${m[2]})${m[3]}`));
        continue;
      }
      // PDF'i olmayan HTML (simülasyon, eski tahta sayfası) öğretmenin kullandığı bir etkinliktir: yerinde kalır.
      if (/\.html?$/i.test(f.name) && !fs.existsSync(tam.replace(/\.html?$/i, '.pdf'))) continue;
      tasi(tam, path.join(kaynakKlasoru(kk), 'kaynak', f.name));
    }
  }
}

// Eski kopyaların temizliği (yalnız bu aracın daha önce depodan kopyaladığı dosyalar)
for (const r of eski) if (!yapilan.has(r) && fs.existsSync(path.join(BASKI, r))) {
  islem.silme++;
  if (DENE) console.log('sil     ', r); else fs.rmSync(path.join(BASKI, r));
}
if (!DENE) {
  fs.mkdirSync(path.dirname(kayitYol), { recursive: true });
  fs.writeFileSync(kayitYol, JSON.stringify([...yapilan].sort(), null, 1));
  if (kayit.length) { // geri almak için: her satır [eski yer, yeni yer]
    const ty = path.join(BASKI, 'Ayarlar', 'tasima-kaydi.json');
    const once = fs.existsSync(ty) ? JSON.parse(fs.readFileSync(ty, 'utf8')) : [];
    fs.writeFileSync(ty, JSON.stringify([...once, { tarih: new Date().toISOString(), tasimalar: kayit }], null, 1));
  }
}

for (const u of uyari) console.log('⚠ ' + u);
console.log(`${DENE ? '(deneme) ' : ''}✓ ${islem.kopya} kopya, ${islem.ayni} zaten güncel, ${islem.tasima} dosya _Kaynaklar'a, ${islem.numara} numaralandı, ${islem.silme} eski kopya silindi`);
