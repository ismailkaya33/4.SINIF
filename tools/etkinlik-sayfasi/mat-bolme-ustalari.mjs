// Bölme işlemi, terimleri, sağlaması ve kalan koşulu.
// Kazanım M.4.1.5.1 / M.4.1.5.2 — DOĞRULANMALI (portal etkinliğinden alındı).
// Portal karşılığı: Matematik/bolmeustalari.html (Hasat Pazarı).
// ÖRNEK AYRIMI: Portaldaki sayılar (2459:6, 4836:4, 2863:7, 864:24, 918:27, 3612:6, 957:31)
// bu kâğıtta kullanılmadı; burada 936:4, 3745:6, 985:24, 7208:8 ve sağlama tablosu var.
// 7208:8 bölümünde ara sıfır vardır (901) — bilerek konuldu.
// İstem ve kurallar: docs/codex-brif-problem-turleri.md
export default {
  ders: 'Matematik',
  konu: 'Bölme İşlemi',
  baslik: 'Bölme İşlemi, Sağlaması ve Kalan',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Bölmenin dili',
        yonerge: 'Kesik çizgili kutuları kendin doldur.',
        merkez: 'BÖLME İŞLEMİ',
        dallar: [
          { ad: 'Terimleri', alt: ['Bölünen, bölen', '[Bölüm, kalan]'] },
          { ad: 'Sağlaması', alt: ['[Bölüm × bölen + kalan]', 'Sonuç bölüneni vermeli'] },
          { ad: 'Kalan kuralı', alt: ['Kalan bölenden küçüktür', '[Kalan bölene eşit olamaz]'] },
        ],
      },
      {
        tur: 'kareli',
        baslik: 'Kareli defterde böl',
        yonerge: 'Bölümü ve varsa kalanı yaz.',
        sutun: 2,
        islemler: ['936:4', '3745:6', '985:24', '7208:8', '596:12', '4235:7'],
      },
    ],
    [
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'BÖL',
        sorular: [
          { s: '2484 : 4 işleminin bölümü kaç basamaklıdır?', sec: ['2', '3', '4'], d: 1 },
          { s: 'Bir bölme işleminde bölen 9 ise kalan en çok kaç olabilir?', sec: ['9', '10', '8'], d: 2 },
          { s: '700 : 7 işleminin sonucu kaçtır?', sec: ['100', '10', '1000'], d: 0 },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Sağlama tablosu',
        yonerge: 'Sağlama kuralını kullanarak boş kutuları doldur. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Bölünen', 'Bölen', 'Bölüm', 'Kalan'],
        genislik: ['28%', '20%', '26%', '26%'],
        satirlar: [
          ['1260', '6', '210', '0'],
          ['[2133]', '7', '304', '5'],
          ['5436', '9', '[604]', '[0]'],
        ],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Bölen 6 iken kalan 7 olabilir.', false],
          ['Bölümün ortasındaki sıfır yazılmasa da olur.', false],
          ['Bölüm 50, bölen 4, kalan 3 olan bölme işleminde bölünen 203’tür.', true],
        ],
      },
      {
        tur: 'problem',
        baslik: 'Problemi çöz',
        yonerge: 'Problemi kareli alanda çöz, cevabı en alta yaz.',
        sorular: [
          { s: 'Bir fidanlıkta 1459 fidan 6 sıraya eşit olarak dikilecektir. Her sıraya kaç fidan dikilir? Artan fidan olur mu?',
            yer: 34, islem: '1459:6',
            verilen: '1459 fidan, 6 sıra', istenen: 'Her sıradaki fidan sayısı ve artan fidan',
            cozum: '1459 : 6 işlemini yaparız. Bölüm her sıraya dikilen fidan sayısını, kalan ise artan fidanı verir.',
            cevap: 'Her sıraya 243 fidan dikilir, 1 fidan artar. Sağlama: 243 × 6 + 1 = 1459.' },
        ],
      },
    ],
  ],
};
