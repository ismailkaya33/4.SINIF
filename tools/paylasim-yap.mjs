#!/usr/bin/env node
// Paylaşım kopyaları (öğretmenin kararı 2026-12-22): her HTML etkinliğin, başka öğretmenlerle ve sosyal medyada/eğitim
// sitelerinde paylaşılabilen kopyası. Kopya portala/öğretmene sonuç GÖNDERMEZ, portal uyarısı içermez, her öğrenciye
// hitap eder. Yalnız bu bilgisayarda: Paylasim/ klasörü GitHub'a gitmez (.git/info/exclude).
//   node tools/paylasim-yap.mjs           → bütün yayındaki etkinlikler (icerik-katalogu.json, gizli olmayanlar)
//   node tools/paylasim-yap.mjs --dene    → yazmadan, kalan uyarıları listeler
// Çıktı: Paylasim/<Ders adı>/<Etkinlik adı>.html  +  Paylasim/OKU-BENI.txt
// Yeni bir portal cümlesi çıkarsa aşağıdaki DEGIS listesine eklenir; araç sonda "kalan" cümleleri yazar.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DERS_AD, dosyaAdi } from './baski-yolu.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HEDEF = path.join(KOK, 'Paylasim');
const DENE = process.argv.includes('--dene');
const KLASOR = { ...DERS_AD, GorselSanatlar: 'Görsel Sanatlar', Muzik: 'Müzik', Kitaplar: 'Birlikte Okuduklarımız', Oyunlar: 'Oyunlar' };

// [aranan, yerine]. Sıra önemli: uzun cümleler önce.
const DEGIS = [
  ['Bu düşünce sorusu puanlanmaz. Yazdığın metin yalnızca bu sayfadaki raporda görünür; portala kaydedilmez.', 'Bu düşünce sorusu puanlanmaz. Yazdığın metin yalnızca bu sayfadaki raporda görünür.'],
  ['🔁 Alıştırma turu: cevapların kaydedilmez, öğretmenine giden puanın değişmez.', '🔁 Alıştırma turu: ilk puanın değişmez.'],
  ['Sonucunun öğretmenine gitmesi için etkinliği öğrenci portalından aç.', 'Hazırsan başla. Sonucunu sonda göreceksin.'],
  ['Cevapların öğretmenine gitmesi için sınavı öğrenci portalından aç.', 'Hazırsan başla. Sonucunu sonda göreceksin.'],
  ['Bu bir alıştırma turuydu; öğretmenine giden ilk sonucun değişmedi.', 'Bu bir alıştırma turuydu; ilk sonucun değişmedi.'],
  ['Bu görev puanlanmaz; öğretmenin görebilmesi için raporun sonunda yer alır.', 'Bu görev puanlanmaz; yazdıkların raporun sonunda yer alır.'],
  ['Sonuçların portaldan açıldığında otomatik iletilir. Bu özeti kendin de saklayabilirsin.', 'Bu özeti saklayabilirsin.'],
  ['Portal içinden açtıysan değerlendirilen görevlerin sonuçları otomatik kaydedilir.', 'Görevlerin sonuçları sonda karnende görünür.'],
  ['Bu metinler yalnız bu sayfada görünür; portala kaydedilmez.', 'Bu metinler yalnız bu sayfada görünür.'],
  ['Sonuçların portal üzerinden öğretmenine iletilir.', 'Sonuçların sonda karnende görünür.'],
  ['cevabın öğretmenine kaydedildi; kaydedilen cevaplar değişmez.', 'cevabın kaydedildi; kaydedilen cevaplar değişmez.'],
  ['Şimdi bitirirsen boş kalan görevler öğretmenine <strong>yapılmadı</strong> olarak gider.', 'Şimdi bitirirsen boş kalan görevler <strong>yapılmadı</strong> sayılır.'],
  ['Portaldan yeniden açınca kalan soruları çözebilirsin.', 'Sayfayı yeniden açınca kalan soruları çözebilirsin.'],
  ['Karnen bu cihazda. Öğretmenine gönderilmedi.', 'Karnen bu cihazda.'],
  ['✓ Sonucun öğretmenine gönderildi', '✓ Etkinliği tamamladın'],
  ['Sonucun öğretmenine gönderildi.', 'Tebrikler, etkinliği tamamladın!'],
  ['Sonucunu öğretmenin görecek.', 'Sonucunu sonda göreceksin.'],
  [' • Öğretmen kontrol paneli', ''],
  ['4/D Sınıfının', 'Sınıfımızın'],
  ['İstersen kopyalayıp öğretmenine gönderebilirsin:', 'İstersen kopyalayıp saklayabilirsin:'],
  ['<h3>Öğretmenine Gönder</h3>', '<h3>Sonucunu Sakla</h3>'],
  ["Aşağıdaki metni kopyala ve WhatsApp'tan öğretmenine gönder.", 'Aşağıdaki metni kopyalayıp saklayabilir ya da öğretmeninle paylaşabilirsin.'],
];
// Paylaşım kopyasında portal bağlantısı hiç kurulmaz: sayfa kendi başına açılmış gibi davranır.
const KALKAN = `<script>/* Paylaşım sürümü: sonuç hiçbir yere gönderilmez */(function(){try{var w=window;if(w.parent!==w){Object.defineProperty(w,'parent',{get:function(){return w}});}}catch(e){}})();</script>`;

const katalog = JSON.parse(fs.readFileSync(path.join(KOK, 'icerik-katalogu.json'), 'utf8')).icerikler;
const kalan = new Map(); let yazilan = 0;
const GORUNUR = /[>"'`]([^<>"'`\n]{0,80}(?:portal|öğretmenine|Öğretmenine|4\/D)[^<>"'`\n]{0,80})[<"'`]/g;
for (const e of katalog) {
  if (e.gizli) continue;
  const kaynak = path.join(KOK, ...e.yol.split('/'));
  if (!fs.existsSync(kaynak)) continue;
  const ders = KLASOR[e.yol.split('/')[0]] || 'Diğer';
  let t = fs.readFileSync(kaynak, 'utf8');
  for (const [a, b] of DEGIS) t = t.split(a).join(b);
  t = /<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, m => m + KALKAN) : KALKAN + t;
  for (const m of t.matchAll(GORUNUR)) { // kod değil, cümle gibi görünenler
    const s = m[1].trim(); if (!/\s/.test(s) || /[{};=?]|\bif\(|\.test\(/.test(s)) continue;
    if (/4\/[A-D]\b/.test(s) && !/portal|öğretmenine/i.test(s)) continue; // soru içindeki sınıf adları (4/C, 4/D) içerik, kalır
    kalan.set(s, [...(kalan.get(s) || []), e.yol]);
  }
  const ad = dosyaAdi(String(e.ad).replace(/\p{Extended_Pictographic}|️/gu, '')).replace(/\s+/g, ' ').trim();
  const cikti = path.join(HEDEF, ders, ad + '.html');
  yazilan++;
  if (!DENE) { fs.mkdirSync(path.dirname(cikti), { recursive: true }); fs.writeFileSync(cikti, t); }
}
if (!DENE) fs.writeFileSync(path.join(HEDEF, 'OKU-BENI.txt'),
  'Bu klasördeki etkinlikler paylaşım sürümüdür: tek dosya, internetsiz açılır, sonuç hiçbir yere gönderilmez.\r\n' +
  'Başka öğretmenlerle, sosyal medyada veya eğitim sitelerinde paylaşabilirsiniz. Portal sürümü ders klasörlerindedir.\r\n' +
  'Yeniden üretmek: node tools/paylasim-yap.mjs\r\n', 'utf8');
for (const [s, y] of kalan) console.log(`⚠ kalan (${y.length}): ${s}  ← ${y.slice(0, 2).join(', ')}`);
console.log(`${DENE ? '(deneme) ' : ''}✓ ${yazilan} etkinlik → Paylasim/`);
