// M.4.1.5.6 — Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer. (Yıllık plan 16. hafta, 4-8 Ocak)
// Ev ödevi: yalnız problemlerden oluşur (öğretmenin isteği 2026-12-25). 1 sayfa.
// RESİM tugla-kamyon.png: Yanında tuğla yığınları olan bir kamyon; siyah-beyaz çizgi resim.
export default {
  ders: 'Matematik',
  konu: 'Bölme Problemleri',
  baslik: 'Bölme Problemleri 2 - Çok Adımlı, Tersine ve Hata Avı',
  tahtaTur: 'ödev',
  kimliksiz: false,
  css: '.gorselli .cozum { clear: none; margin-right: 29mm; }',
  sayfalar: [[
    {
      tur: 'problem',
      baslik: 'İki işlem, tek cevap',
      sorular: [
        {
          s: 'Bir şantiyeye gelen iki kamyondan birincisi 2 145, ikincisi 1 455 tuğla getirmiştir. Bütün tuğlalar 9 eşit yığına ayrılmıştır. Her yığında kaç tuğla bulunduğunu bulunuz.',
          yer: 30,
          gorsel: 'Baski/_Kaynaklar/Matematik/Bölme Problemleri/resim/tugla-kamyon.png',
          gorselGen: '26mm',
          cozum: '2145 + 1455 = 3600; 3600 : 9 = 400.',
          cevap: 'Her yığında 400 tuğla',
        },
        {
          s: 'Bir okulun deposunda 1 926 defter vardı. Bu defterlerin 246 tanesi öğretmenlere dağıtıldı. Kalan defterler 12 sınıfa eşit olarak paylaştırıldı. Daha sonra 4/D sınıfına 15 defter daha verildi. 4/D sınıfının toplam kaç defteri olduğunu bulunuz.',
          yer: 36,
          cozum: '1926 − 246 = 1680; 1680 : 12 = 140; 140 + 15 = 155.',
          cevap: '155 defter',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Tersinden düşün',
      sorular: [
        {
          s: 'Bir çiftçi topladığı yumurtaları 18\'lik viyollere yerleştirmiştir. Viyollerden 45 tanesi tamamen dolmuş, 7 yumurta ise açıkta kalmıştır. Çiftçinin topladığı yumurta sayısını bulunuz.',
          yer: 30,
          cozum: '18 × 45 = 810; 810 + 7 = 817.',
          cevap: '817 yumurta',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Hatayı bul',
      sorular: [
        {
          s: 'Deniz, 4 032 : 4 işleminin sonucunu 108 bulmuştur. Sağlama yaparak Deniz\'in sonucunun doğru olup olmadığını denetleyiniz; yanlışsa hatasının ne olduğunu açıklayıp doğru sonucu yazınız.',
          yer: 34,
          cozum: 'Sağlama: 108 × 4 = 432; bu sayı 4032 değildir, demek ki sonuç yanlıştır. Deniz bölümdeki ara sıfırı yazmayı unutmuştur; doğru sonuç 4032 : 4 = 1008\'dir.',
          cevap: 'Yanlış; doğrusu 1 008 (ara sıfır unutulmuş)',
        },
      ],
    },
  ]],
};
