import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PORTAL_SITE, DERS_KLASORLERI, etkinlikYolu, paketYolu } from './paket-adresi.mjs';

const KOK = fileURLToPath(new URL('../', import.meta.url));
const PAKET_BICIMI = 'sinifasistani-icerik-paketi';
// tools/kazanim-haritasi.mjs ile aynı desenler; o aracın davranışı değişmez.
const KOD_RE = /\b(?:T|M|F|SB|Y|TG)\.4(?:\.\d+){2,3}\b/g;
const ONEK = { Turkce: 'T.', Matematik: 'M.', Fen: 'F.', Sosyal: 'SB.', Insanhaklari: 'Y.', Trafik: 'TG.' };
const ORNEK_KOD_RE = /ör\.\s*"(?:T|M|F|SB|Y|TG)\.4(?:\.\d+){2,3}"/g;
const TARIH = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit'
});

function isoGun(metin) {
  if (typeof metin !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(metin)) return false;
  const tarih = new Date(metin + 'T00:00:00.000Z');
  return !Number.isNaN(tarih.valueOf()) && tarih.toISOString().slice(0, 10) === metin;
}

function turkiyeGunu(an) {
  const parca = Object.fromEntries(TARIH.formatToParts(an).map(({ type, value }) => [type, value]));
  return [parca.year, parca.month, parca.day].join('-');
}

function kimlik(yol) {
  return 'portal-' + yol.slice(0, -5).toLowerCase().normalize('NFKD')
    .replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
}

function hedefler(html, klasor) {
  if (!Object.hasOwn(ONEK, klasor)) return [];
  const kodlar = html.replace(ORNEK_KOD_RE, '').match(KOD_RE) ?? [];
  return [...new Set(kodlar.filter(kod => kod.startsWith(ONEK[klasor])))].sort()
    .map(kod => ({ mufredat: 'meb2018', kod }));
}

function dosyaBilgisi(yer) {
  try { return fs.lstatSync(yer); }
  catch (hata) { if (hata.code !== 'ENOENT') throw hata; return null; }
}

function katalogOku(kok) {
  const belge = JSON.parse(fs.readFileSync(path.join(kok, 'icerik-katalogu.json'), 'utf8').replace(/^\uFEFF/, ''));
  if (belge.siteAdresi !== PORTAL_SITE || !Array.isArray(belge.icerikler)) {
    throw new Error('İçerik listesi portal adresine veya katalog biçimine uymuyor.');
  }
  return belge.icerikler;
}

function mevcutPaketler(kok) {
  const kokDizin = path.join(kok, 'paket');
  const bilgi = dosyaBilgisi(kokDizin);
  if (!bilgi) return new Map();
  if (!bilgi.isDirectory() || bilgi.isSymbolicLink()) throw new Error('paket/ gerçek bir klasör olmalı.');
  const bulunan = new Map();
  for (const klasor of fs.readdirSync(kokDizin, { withFileTypes: true })) {
    if (!DERS_KLASORLERI.includes(klasor.name) || !klasor.isDirectory() || klasor.isSymbolicLink())
      throw new Error('paket/ içinde beklenmeyen öğe: ' + klasor.name);
    for (const dosya of fs.readdirSync(path.join(kokDizin, klasor.name), { withFileTypes: true })) {
      const goreli = klasor.name + '/' + dosya.name;
      if (!dosya.isFile() || dosya.isSymbolicLink() || !dosya.name.endsWith('.json') ||
          !etkinlikYolu(goreli.slice(0, -5) + '.html')) throw new Error('paket/ içinde beklenmeyen öğe: ' + goreli);
      bulunan.set('paket/' + goreli, fs.readFileSync(path.join(kokDizin, goreli), 'utf8'));
    }
  }
  return bulunan;
}

function duzMetin(ad, bosOlabilir = false) {
  return typeof ad === 'string' && (bosOlabilir || ad.trim().length > 0) &&
    !/[<>\p{Cc}]|https?:\/\/|script\.google(?:usercontent)?\.com/iu.test(ad);
}

/** Dışa verilen alanlar izin listesidir; kaynak satır veya HTML asla kopyalanmaz. */
function paketOlustur(satir, html, eskiMetin, bugun) {
  // Latin-1 keeps the original bytes intact except for the line endings.
  const lfHtml = html.toString('latin1').replace(/\r\n?/g, '\n');
  const ozet = createHash('sha256').update(lfHtml, 'latin1').digest('hex').slice(0, 12);
  let onceki;
  try { onceki = JSON.parse(eskiMetin)?.icerik; } catch { /* eski dosya onarılabilir */ }
  const guncelleme = onceki?.ozet === ozet && isoGun(onceki?.guncelleme) ? onceki.guncelleme : bugun;
  return {
    bicim: PAKET_BICIMI,
    bicimSurumu: 1,
    site: PORTAL_SITE,
    icerik: {
      id: kimlik(satir.yol),
      tur: 'portal_etkinligi',
      baslik: satir.ad,
      ders: satir.ders,
      sinif: 4,
      tema: satir.unite ?? '',
      hedefler: hedefler(html.toString('utf8'), satir.yol.split('/')[0]),
      etiketler: [],
      yol: satir.yol,
      baglanti: PORTAL_SITE + satir.yol,
      degerlendirme: satir.degerlendirme ?? null,
      onizleme: null,
      eklenme: satir.eklenme,
      guncelleme,
      ozet
    }
  };
}

export function paketleriUret({ kok = KOK, denetle = false, an = new Date() } = {}) {
  const eski = mevcutPaketler(kok);
  const beklenen = new Map();
  const kimlikler = new Set();
  const bugun = turkiyeGunu(an);
  for (const satir of katalogOku(kok)) {
    if (satir?.gizli === true) continue;
    if (!satir || (satir.gizli != null && satir.gizli !== false) ||
        !etkinlikYolu(satir?.yol) || !duzMetin(satir.ad) || !duzMetin(satir.ders) ||
        !duzMetin(satir.unite ?? '', true) || !isoGun(satir.eklenme) ||
        ![null, 'konu', 'unite'].includes(satir.degerlendirme ?? null)) {
      throw new Error('Görünür bir katalog satırı §7.1 biçimine uymuyor: ' + (satir?.yol ?? '(yol yok)'));
    }
    const goreli = paketYolu(satir.yol);
    if (beklenen.has(goreli.toLowerCase()) || kimlikler.has(kimlik(satir.yol))) {
      throw new Error('Paket yolu veya kimliği birden çok etkinliğe ait: ' + satir.yol);
    }
    const klasor = path.join(kok, satir.yol.split('/')[0]);
    const yer = path.join(kok, satir.yol);
    if (!dosyaBilgisi(klasor)?.isDirectory() || !dosyaBilgisi(yer)?.isFile()) {
      throw new Error('Katalogdaki etkinlik dosyası bulunamadı: ' + satir.yol);
    }
    const paket = paketOlustur(satir, fs.readFileSync(yer), eski.get(goreli), bugun);
    const metin = JSON.stringify(paket, null, 2) + '\n';
    if (Buffer.byteLength(metin, 'utf8') > 64 * 1024) throw new Error('Paket 64 KB sınırını aşıyor: ' + satir.yol);
    beklenen.set(goreli.toLowerCase(), { goreli, metin });
    kimlikler.add(paket.icerik.id);
  }

  const beklenenYollar = new Set([...beklenen.values()].map(paket => paket.goreli));
  const yaz = [...beklenen.values()].filter(paket => {
    const onceki = eski.get(paket.goreli);
    return (denetle ? onceki?.replace(/\r\n/g, '\n') : onceki) !== paket.metin;
  });
  const sil = [...eski.keys()].filter(goreli => !beklenenYollar.has(goreli));
  // Windows'ta yalnız harf büyüklüğü değiştirilmiş dosyanın eski yazımını önce kaldır.
  if (!denetle) {
    for (const goreli of sil.filter(goreli => beklenen.has(goreli.toLowerCase()))) fs.unlinkSync(path.join(kok, goreli));
    for (const { goreli, metin } of yaz) {
      const yer = path.join(kok, goreli);
      fs.mkdirSync(path.dirname(yer), { recursive: true });
      const gecici = yer + '.' + randomUUID() + '.tmp';
      try { fs.writeFileSync(gecici, metin, { encoding: 'utf8', flag: 'wx' }); fs.renameSync(gecici, yer); }
      finally { if (fs.existsSync(gecici)) fs.unlinkSync(gecici); }
    }
    for (const goreli of sil.filter(goreli => !beklenen.has(goreli.toLowerCase()))) fs.unlinkSync(path.join(kok, goreli));
  }
  return { toplam: beklenen.size, guncellenen: yaz.map(paket => paket.goreli), eski: sil };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    if (args.length > 1 || (args.length && args[0] !== '--denetle')) throw new Error('Kullanım: node tools/paket-uret.mjs [--denetle]');
    const denetle = args.length > 0;
    const sonuc = paketleriUret({ denetle });
    console.log(sonuc.toplam + ' paket · ' + sonuc.guncellenen.length + ' ' + (denetle ? 'güncel değil' : 'yazıldı') +
      ' · ' + sonuc.eski.length + ' ' + (denetle ? 'eski paket var' : 'kaldırıldı'));
    if (denetle && (sonuc.guncellenen.length || sonuc.eski.length)) {
      for (const yer of [...sonuc.guncellenen, ...sonuc.eski]) console.error(yer);
      process.exitCode = 1;
    }
  } catch (hata) {
    console.error(hata.message);
    process.exitCode = 1;
  }
}
