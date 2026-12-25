// Zihinden bölme (10, 100, 1000'e) ve bölme sonucunu tahmin etme.
// Kazanım M.4.1.5.3 / M.4.1.5.4 — DOĞRULANMALI (portal etkinliğinden alındı).
// Portal karşılığı: Matematik/zihindenbolmetahmin.html (Portakal Deposu).
// ÖRNEK AYRIMI: Portaldaki sayılar (34000, 48000:100, 63000:1000, 82000:10, 96000:1000, 936:3,
// 2436:6, 4350:50, 6846:7, 7200:100, 9000:1000,
// 5280:5, 3276:6) bu kâğıtta kullanılmadı.
// İstem ve kurallar: docs/codex-brif-problem-turleri.md
export default {
  ders: 'Matematik',
  konu: 'Zihinden Bölme ve Tahmin',
  baslik: 'Zihinden Bölme ve Bölmede Tahmin',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Zihinden bölmenin yolları',
        yonerge: 'Kesik çizgili kutulara uygun birer örnek yaz.',
        merkez: 'ZİHİNDEN BÖLME',
        dallar: [
          { ad: '10’a bölme', alt: ['Sondaki bir sıfırı sil', '[480 : 10 = 48]'] },
          { ad: '100’e bölme', alt: ['Sondaki iki sıfırı sil', '[3600 : 100 = 36]'] },
          { ad: '1000’e bölme', alt: ['Sondaki üç sıfırı sil', '[7000 : 1000 = 7]'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Zihinden böl, sonra sağlamasını yap',
        yonerge: 'İşlemleri zihinden çöz, sonucu çarparak sağlamasını yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['İşlem', 'Sonuç', 'Sağlaması'],
        genislik: ['28%', '20%', '52%'],
        satirlar: [
          ['720 : 10', '72', '72 × 10 = 720'],
          ['5400 : 100', '[54]', '[54 × 100 = 5400]'],
          ['8000 : 1000', '[8]', '[8 × 1000 = 8000]'],
          ['46 000 : 1000', '[46]', '[46 × 1000 = 46 000]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'HIZ',
        sorular: [
          { s: '6300 : 100 işleminin sonucu kaçtır?', sec: ['63', '630', '6'], d: 0 },
          { s: 'Bir sayıyı 10’a bölünce sonuç nasıl olur?', sec: ['Sayı büyür', 'Sayı küçülür', 'Sayı değişmez'], d: 1 },
          { s: '56 000 : 1000 işleminin sonucu kaçtır?', sec: ['560', '5600', '56'], d: 2 },
        ],
      },
    ],
    [
      {
        tur: 'sema',
        baslik: 'Bölmede tahmin nasıl yapılır?',
        yonerge: 'Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Bölüneni en yakın yüzlüğe ya da binliğe yuvarla.',
          'Yuvarlanmış sayıyı zihinden böl; bu senin tahminindir.',
          '[Gerçek bölümü işlemle bul, tahminle karşılaştır.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Tahmin et, sonra hesapla',
        yonerge: 'Bölüneni en yakın yüzlüğe yuvarlayıp tahmin et, sonra gerçek bölümü bul. İlk satır örnektir.',
        ortala: true,
        basliklar: ['İşlem', 'Yuvarlanmış bölünen', 'Tahmini bölüm', 'Gerçek bölüm'],
        genislik: ['22%', '28%', '24%', '26%'],
        satirlar: [
          ['1230 : 3', '1200', '400', '410'],
          ['3180 : 4', '[3200]', '[800]', '[795]'],
          ['2370 : 3', '[2400]', '[800]', '[790]'],
          ['2070 : 3', '[2100]', '[700]', '[690]'],
        ],
      },
      {
        tur: 'problem',
        baslik: 'Problemi çöz',
        yonerge: 'Problemi kareli alanda çöz, cevabı en alta yaz.',
        sorular: [
          { s: 'Bir depoda 3560 kilogram portakal vardır. Bu portakallar 4 kamyona eşit olarak paylaştırılacaktır. Her kamyona kaç kilogram portakal düşer? Önce bölüneni en yakın yüzlüğe yuvarlayıp tahmin et, sonra gerçek sonucu bul ve tahmininle karşılaştır.',
            yer: 32, islem: '3560:4',
            verilen: '3560 kg portakal, 4 kamyon', istenen: 'Her kamyondaki portakalın tahmini ve gerçek miktarı',
            cozum: '3560 sayısını en yakın yüzlüğe yuvarlarız: 3600. Tahmin için 3600 : 4 = 900 buluruz. Gerçek sonuç ise 3560 : 4 = 890’dır.',
            cevap: 'Tahmin 900 kg, gerçek sonuç 890 kg. Tahmin gerçeğe 10 kg yakındır.' },
        ],
      },
    ],
  ],
};
