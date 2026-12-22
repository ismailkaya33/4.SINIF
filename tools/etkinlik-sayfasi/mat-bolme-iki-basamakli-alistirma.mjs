// 2026-12-21: Bölme ayrı çalıştırma kâğıtları (öğretmenin isteği). Yalnız bölme alıştırması, 4 sayfa, kolaydan zora.
// Sıra = sınıfta anlatım sırası: 1) ısınma (tek basamaklı bölen) 2) 3 basamaklı : 2 basamaklı 3) 4 basamaklı : 2 basamaklı
// 4) karışık ustalık (4–5 basamaklı). 2. ve 3. sayfada bölen hep iki basamaklıdır. Kazanım: M.4.1.5.1 (yıllık plan).
// Püf noktaları tahtası: tools/tahta-sunum/mat-bolme-puf-noktalari.mjs
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  kazanimlar: ['M.4.1.5.1'],
  ders: 'Matematik',
  konu: 'Bölme İşlemi',
  baslik: 'Bölme Alıştırmaları',
  gorsel: true,
  sayfalar: [
    [
      { tur: 'kareli', genis: true, sutun: 3, baslik: 'Isınma 1: Tek basamaklı bölen',
        yonerge: 'Önce bölümün kaç basamaklı olacağını tahmin et, sonra böl ve sağlamasını yap.',
        islemler: ['846:3', '975:5', '913:4', '728:7', '4836:6', '5274:9'] },
      { tur: 'kareli', genis: true, sutun: 3, baslik: 'Isınma 2: Ara sıfırı unutma',
        yonerge: 'İndirdiğin sayı bölenden küçükse bölüme 0 yaz, bir basamak daha indir.',
        islemler: ['3215:4', '6024:6', '2418:6', '7056:7', '5430:6', '8164:4'] },
    ],
    [
      { tur: 'kareli', genis: true, sutun: 3, baslik: 'Bölüm tek basamaklı (3 basamaklı : 2 basamaklı)',
        yonerge: 'İlk iki basamak bölenden küçük. Üç basamağı birden al. Böleni onluğa yuvarlayıp tahmin et.',
        islemler: ['168:24', '255:31', '195:39', '347:42', '276:46', '413:58'] },
      { tur: 'kareli', genis: true, sutun: 3, baslik: 'Bölüm iki basamaklı (3 basamaklı : 2 basamaklı)',
        yonerge: 'İlk iki basamak bölenden büyük ya da eşit. Her adımda kalan bölenden küçük olmalı.',
        islemler: ['384:12', '726:22', '945:15', '864:27', '893:38', '975:43'] },
      { tur: 'kareli', genis: true, sutun: 3, baslik: 'Tahminini düzelt',
        yonerge: 'Tahminin büyük gelirse (çıkarma yapılamıyorsa) bir azalt; kalan bölene eşit ya da büyükse bir artır.',
        islemler: ['245:41', '621:69', '359:72', '532:76', '174:29', '483:61'] },
    ],
    [
      { tur: 'kareli', genis: true, sutun: 3, baslik: '4 basamaklı : 2 basamaklı (bölüm 2 basamaklı)',
        yonerge: 'İlk iki basamak bölenden küçükse üç basamak al. Tahmininden şüphelenirsen çarpıp dene.',
        islemler: ['1575:25', '2850:38', '3159:73', '1924:52', '4592:68', '6012:89', '2376:33', '5394:62', '7225:85'] },
      { tur: 'kareli', genis: true, sutun: 3, baslik: '4 basamaklı : 2 basamaklı (bölüm 3 basamaklı)',
        yonerge: 'Bölümde ara sıfır olabilir. Basamak indirince bölenden küçük kalırsa 0 yaz.',
        islemler: ['4368:24', '6237:27', '2496:12', '3672:36', '5040:48', '9617:47'] },
    ],
    [
      { tur: 'kareli', genis: true, sutun: 2, baslik: 'Ustalık 1: 5 basamaklı : 2 basamaklı (bölüm 3 basamaklı)',
        yonerge: 'İlk iki basamak bölenden küçük: üç basamak al. Bölüm üç basamaklı olur.',
        islemler: ['13248:24', '25935:35', '47320:56', '58296:84'] },
      { tur: 'kareli', genis: true, sutun: 2, baslik: 'Ustalık 2: 5 basamaklı : 2 basamaklı (bölüm 4 basamaklı)',
        yonerge: 'Bölümde birden çok sıfır olabilir. Sonunda sağlama yap: bölüm × bölen + kalan = bölünen.',
        islemler: ['48960:16', '63441:63', '58174:29', '90405:87'] },
    ],
  ],
};
