// Kazanım: M.4.1.4.x (5, 25, 50 ile kısa yoldan çarpma) — kod doğrulanmalı
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Matematik', baslik: 'Kısa Yoldan Çarpma: 5, 25 ve 50',
  sayfalar: [[
    { tur: 'metin', baslik: 'Kısa yol neden işe yarar?', metin: [
      '5, 10\'un yarısıdır. 50, 100\'ün yarısıdır. 25 ise 100\'ün dörtte biridir.',
      '**×5:** Sayının yarısını al, 10 ile çarp. **×50:** Sayının yarısını al, 100 ile çarp.',
      '**×25:** Sayının dörtte birini al, 100 ile çarp.',
      'Tek sayıda ×5 için önce 10 ile, ×50 için önce 100 ile çarp; sonra 2\'ye böl. Sayı 4\'e bölünmüyorsa ×25 için önce 100 ile çarp, sonra 4\'e böl.',
      '**Eşleştir:** 2 × 5 = 10, 2 × 50 = 100, 4 × 25 = 100. Üç çarpanlı işlemlerde bu eşleri önce çarpabilirsin.',
    ] },
    { tur: 'bosluk', baslik: 'Adım adım kısa yol', yonerge: 'Boşluklara yalnızca sayıları yaz.', maddeler: [
      '48 × 5 → yarısı [24] → × 10 = [240]',
      '64 × 50 → yarısı [32] → × 100 = [3 200]',
      '36 × 25 → dörtte biri [9] → × 100 = [900]',
      '137 × 5 → × 10 = [1 370] → ÷ 2 = [685]',
      '93 × 50 → × 100 = [9 300] → ÷ 2 = [4 650]',
      '214 × 25 → × 100 = [21 400] → ÷ 4 = [5 350]',
    ] },
    { tur: 'tablo', genis: true, baslik: 'Sayılar büyüse de yol aynı', yonerge: 'Her satırdaki sayının 5, 25 ve 50 katını kısa yoldan bul.', ortala: true,
      basliklar: ['Sayı', '× 5', '× 25', '× 50'],
      satirlar: [
        ['248', '[1 240]', '[6 200]', '[12 400]'],
        ['364', '[1 820]', '[9 100]', '[18 200]'],
        ['1 260', '[6 300]', '[31 500]', '[63 000]'],
      ] },
    { tur: 'tablo', baslik: 'Hangi yol?', yonerge: 'Önce çarp, sonra böl. İşlem yapacağın sayıları ve sonucu yaz.', ortala: true,
      basliklar: ['İşlem', 'Önce ×', 'Sonra ÷', 'Sonuç'], genislik: ['26%', '20%', '20%', '34%'],
      satirlar: [
        ['37 × 5', '[10]', '[2]', '[185]'],
        ['18 × 25', '[100]', '[4]', '[450]'],
        ['91 × 50', '[100]', '[2]', '[4 550]'],
      ] },
    { tur: 'eslestir', baslik: 'İşlem ile sonucu eşleştir', yonerge: 'İki sonuç artacaktır.',
      ciftler: [
        ['86 × 5', '430'],
        ['124 × 25', '3 100'],
        ['218 × 50', '10 900'],
        ['302 × 25', '7 550'],
        ['154 × 5', '770'],
      ], fazla: ['4 300', '15 100'] },
    { tur: 'coktan', baslik: 'Kısa yolu doğru uygula', sorular: [
      { s: '72 × 5 işleminin sonucu kaçtır?', sec: ['3 600', '360', '36'], d: 1 },
      { s: '146 × 25 işleminin sonucu kaçtır?', sec: ['3 650', '7 300', '365'], d: 0 },
      { s: '158 × 50 işleminin sonucu kaçtır?', sec: ['790', '79 000', '7 900'], d: 2 },
    ] },
    { tur: 'dy', baslik: 'Doğru mu, yanlış mı?', yonerge: 'Doğruysa D, yanlışsa Y yaz.', maddeler: [
      ['5 ile çarpmak için sayının yarısını alıp 10 ile çarpabiliriz.', true],
      ['25 ile çarpmak için sayının yarısını alıp 100 ile çarparız.', false],
      ['50 ile çarparken önce 100 ile çarpıp sonra 2\'ye bölebiliriz.', true],
      ['86 × 50 işleminin sonucu 430\'dur.', false],
      ['4 × 25 = 100 olduğu için 12 × 25 = 300\'dür.', true],
      ['250 × 4 işleminin sonucu 100\'dür.', false],
    ] },
  ], [
    { tur: 'bosluk', baslik: 'Çarpımı bil, sayıyı bul', yonerge: 'Kısa yolu tersinden düşün.', maddeler: [
      '▲ × 25 = 2 500 ise ▲ = [100]',
      'Hangi sayının 50 katı 3 600? [72]',
      '■ × 5 = 6 840 ise ■ = [1 368]',
      '25 × ● = 18 750 ise ● = [750]',
    ] },
    { tur: 'yaz', baslik: 'Hatayı bul', sorular: [
      { s: 'Ece şöyle diyor: “128 × 25 için 128\'in yarısını 64 buldum. Sonra 100 ile çarpıp 6 400 buldum.” Hatasını açıkla ve doğru kısa yolla sonucu bul.', satir: 3,
        cevap: '25, 100\'ün dörtte biridir; yarısını almak yanlıştır. 128 ÷ 4 = 32, 32 × 100 = 3 200.' },
    ] },
    { tur: 'bosluk', baslik: 'Akıllı çarp', yonerge: 'Önce 10 veya 100 yapan çarpanları eşleştir.', maddeler: [
      '25 × 17 × 4 → 17 × [100] = [1 700]',
      '5 × 38 × 2 → 38 × [10] = [380]',
      '50 × 23 × 2 → 23 × [100] = [2 300]',
      '4 × 37 × 25 → 37 × [100] = [3 700]',
    ] },
    { tur: 'coktan', baslik: 'Büyük sayılarda dikkat', sorular: [
      { s: '1 480 × 50 işleminin sonucu kaçtır?', sec: ['7 400', '74 000', '740 000'], d: 1 },
      { s: '275 × 25 işleminin sonucu kaçtır?', sec: ['13 750', '68 750', '6 875'], d: 2 },
    ] },
    { tur: 'problem', genis: true, baslik: 'Alışveriş ve para üstü', sorular: [
      { s: 'Tanesi 25 TL olan kutulardan 48 tane alınıyor. Kasaya 1 500 TL veriliyor. Kutuların toplam tutarı kaç TL\'dir? Kaç TL para üstü alınır?', yer: 23,
        cozum: '48 ÷ 4 = 12, 12 × 100 = 1 200 TL; 1 500 − 1 200 = 300 TL.', cevap: 'Toplam 1 200 TL; para üstü 300 TL.' },
    ] },
    { tur: 'problem', genis: true, baslik: 'Sayfaları hesapla', sorular: [
      { s: 'Her biri 50 sayfalık 26 defterin toplam sayfa sayısını bul. Bu defterlerin toplam 375 sayfası kullanılırsa kaç boş sayfa kalır?', yer: 23,
        cozum: '26 ÷ 2 = 13, 13 × 100 = 1 300 sayfa; 1 300 − 375 = 925 sayfa.', cevap: 'Toplam 1 300 sayfa; kalan 925 boş sayfa.' },
    ] },
    { tur: 'problem', genis: true, baslik: 'Herkese yer var mı?', sorular: [
      { s: 'Bir etkinliğe her biri 5 kişilik 46 grup ve bu gruplara dâhil olmayan 15 kişi katılıyor. Toplam kaç kişi gelir? Salonda 240 sandalye varsa kaç sandalye daha gerekir?', yer: 23,
        cozum: '46 ÷ 2 = 23, 23 × 10 = 230 kişi; 230 + 15 = 245 kişi; 245 − 240 = 5 sandalye.', cevap: 'Toplam 245 kişi; 5 sandalye daha gerekir.' },
    ] },
  ]],
};
