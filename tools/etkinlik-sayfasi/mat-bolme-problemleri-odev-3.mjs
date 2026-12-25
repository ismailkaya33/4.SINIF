// M.4.1.5.6 — Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer. (Yıllık plan 16. hafta, 4-8 Ocak)
// Ev ödevi: yalnız problemlerden oluşur (öğretmenin isteği 2026-12-25). 1 sayfa.
// RESİM yol-direk.png: Düz bir yolun kenarında eşit aralıklarla dikilmiş elektrik direkleri, perspektifli; siyah-beyaz çizgi resim.
// RESİM zeytinyagi-teneke.png: Yan yana duran biri büyük biri küçük iki zeytinyağı tenekesi; siyah-beyaz çizgi resim.
export default {
  ders: 'Matematik',
  konu: 'Bölme Problemleri',
  baslik: 'Bölme Problemleri 3 - Hayatın İçinden',
  tahtaTur: 'ödev',
  kimliksiz: false,
  css: '.gorselli .cozum { clear: none; margin-right: 31mm; }',
  sayfalar: [[
    {
      tur: 'problem',
      baslik: 'Kat ve aralık',
      sorular: [
        {
          s: 'Bir depodaki pirinç çuvallarının sayısı, mercimek çuvallarının sayısının 4 katıdır. Depoda ikisi birlikte 275 çuval bulunmaktadır. Depoda kaçar çuval pirinç ve mercimek olduğunu bulunuz.',
          yer: 32,
          cozum: 'Mercimek 1 şerit, pirinç 4 şerit olsun; toplam 1 + 4 = 5 şerittir: 275 : 5 = 55; pirinç 55 × 4 = 220.',
          cevap: 'Mercimek 55, pirinç 220 çuval',
        },
        {
          s: '240 metre uzunluğundaki düz bir yolun bir kenarına, yolun başından sonuna kadar 8 metrede bir direk dikilecektir. Yolun iki ucuna da direk dikildiğine göre kaç direk gerektiğini bulunuz.',
          yer: 32,
          gorsel: 'Baski/_Kaynaklar/Matematik/Bölme Problemleri/resim/yol-direk.png',
          gorselGen: '28mm',
          cozum: 'Aralık sayısı: 240 : 8 = 30; iki uca da direk dikildiği için direk sayısı aralıktan 1 fazladır: 30 + 1 = 31.',
          cevap: '31 direk',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Alışverişte hesap',
      sorular: [
        {
          s: 'Bir markette 5 kilogramlık zeytinyağı tenekesi 850 lira, 3 kilogramlık tenekesi ise 540 liradır. Hangi tenekenin bir kilogramının daha ucuz olduğunu ve o tenekede bir kilogram zeytinyağının kaç lira ettiğini bulunuz.',
          yer: 34,
          gorsel: 'Baski/_Kaynaklar/Matematik/Bölme Problemleri/resim/zeytinyagi-teneke.png',
          gorselGen: '26mm',
          cozum: '850 : 5 = 170 lira; 540 : 3 = 180 lira; 170 lira, 180 liradan azdır.',
          cevap: '5 kilogramlık teneke daha ucuz; kilogramı 170 lira',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Yolda geçen zaman',
      sorular: [
        {
          s: 'Bir otobüs 441 kilometrelik yolu 7 saatte tamamlamıştır. Otobüsün saatte ortalama kaç kilometre yol aldığını ve aynı hızla giderse 4 saatte kaç kilometre yol alacağını bulunuz.',
          yer: 34,
          cozum: '441 : 7 = 63 kilometre; 63 × 4 = 252 kilometre.',
          cevap: 'Saatte 63 km; 4 saatte 252 km',
        },
      ],
    },
  ]],
};
