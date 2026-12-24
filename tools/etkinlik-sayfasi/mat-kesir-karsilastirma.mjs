// Kesirleri karşılaştırma ve sıralama; bir çokluğun basit kesir kadarını bulma.
// Kazanım M.4.1.6 — DOĞRULANMALI. Kaynak: Matematik Avcı s. 147–156. Yıllık plan: 19. hafta (tarih doğrulanmalı).
// RESİM serit-kesim.png: Marangoz tezgâhında aynı boy iki tahta şerit; biri 3, öteki 6 eşit parçaya işaretlenmiş.
// RESİM sinif-kitap.png: Sınıf kitaplığının önünde kitap taşıyan bir grup öğrenci.
// RESİM bahce-fidan.png: Bahçede sıra sıra dikilmiş fidanlar, bir bölümü sulanmış.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Matematik',
  konu: 'Kesirleri Karşılaştırma',
  baslik: 'Kesirleri Karşılaştırma ve Sıralama',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'İki kesri karşılaştırma adımları',
        yonerge: 'İki kesri karşılaştırırken önce paydalarına bakarız. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Paydalar eşit mi, bak.',
          'Paydalar eşitse yalnız paylara bak: payı büyük olan kesir büyüktür.',
          '[Paylar 1 ise (birim kesir) paydası küçük olan kesir büyüktür.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Hangi kural işler?',
        yonerge: 'Her satırda iki kesir verilmiştir. Hangi kuralın işlediğini yaz ve karşılaştırmayı tamamla. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Kesirler', 'Paydalar eşit mi?', 'Hangi kural?', 'Karşılaştırma'],
        genislik: ['22%', '22%', '32%', '24%'],
        satirlar: [
          ['5/9 ve 7/9', 'Eşit', 'Payı büyük olan büyüktür', '5/9 < 7/9'],
          ['1/5 ve 1/8', '[Eşit değil]', '[Paydası küçük olan büyüktür]', '[1/5 > 1/8]'],
          ['11/12 ve 4/12', '[Eşit]', '[Payı büyük olan büyüktür]', '[11/12 > 4/12]'],
          ['1/3 ve 1/2', '[Eşit değil]', '[Paydası küçük olan büyüktür]', '[1/3 < 1/2]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'BÜTÜN',
        sorular: [
          { s: 'Hangi kesir en büyüktür?', sec: ['1/4', '1/9', '1/6'], d: 0 },
          { s: '3/11, 8/11 ve 5/11 kesirlerinden en küçüğü hangisidir?', sec: ['8/11', '3/11', '5/11'], d: 1 },
          { s: '24 cevizin 3/8\'i kaç cevizdir?', sec: ['12', '6', '9'], d: 2 },
          { s: '40 sayfalık bir kitabın 2/5\'i okundu. Kaç sayfa okunmuştur?', sec: ['20', '16', '8'], d: 1 },
          { s: 'Aşağıdaki karşılaştırmalardan hangisi doğrudur?', sec: ['1/7 > 1/3', '6/13 > 9/13', '1/2 > 1/10'], d: 2 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Karşılaştırma ve kesir kadarı problemleri',
        yonerge: 'Problemleri okuduktan sonra hangi kuralı kullandığını da yaz. Çokluğun kesir kadarını bulurken önce bölüp sonra çarptığını göster.',
        sorular: [
          {
            s: 'Marangoz Hakkı Usta aynı boydaki iki tahta şeritten birini 3, ötekini 6 eşit parçaya ayırdı. Birinci şeritten bir parça, ikinci şeritten de bir parça aldı. Hangi parçanın daha uzun olduğunu bulunuz ve nedenini yazınız.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Karşılaştırma/resim/serit-kesim.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Birinci parça 1/3, ikinci parça 1/6\'dır. İkisi de birim kesirdir. Aynı bütün daha az parçaya bölününce her parça daha uzun olur; paydası küçük olan kesir büyüktür: 1/3 > 1/6.',
            cevap: 'Birinci şeridin parçası (1/3) daha uzundur',
          },
          {
            s: 'Bir sınıf kitaplığında 36 kitap bulunmaktadır. Bu kitapların 5/9\'u hikâye kitabıdır. Kitaplıkta kaç hikâye kitabı olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Karşılaştırma/resim/sinif-kitap.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Önce bir parçayı buluruz: 36 : 9 = 4. Sonra payla çarparız: 4 × 5 = 20.',
            cevap: '20 hikâye kitabı',
          },
          {
            s: 'Bir bahçede 48 fidan vardır. Fidanların 3/8\'i sulanmıştır. Sulanan fidan sayısını ve HENÜZ SULANMAYAN fidan sayısını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Karşılaştırma/resim/bahce-fidan.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Bir parça: 48 : 8 = 6. Sulanan: 6 × 3 = 18 fidan. Sulanmayan: 48 − 18 = 30 fidan.',
            cevap: 'Sulanan 18, sulanmayan 30 fidan',
          },
          {
            s: 'Deniz bir kitabın 2/7\'sini, Umut ise aynı kitabın 5/7\'sini okumuştur. Hangisinin daha çok okuduğunu bulunuz. Kitap 63 sayfa ise ikisinin okuduğu sayfa sayılarını da hesaplayınız.',
            yer: 26,
            cozum: 'Paydalar eşit olduğu için paylara bakarız: 5 > 2, yani Umut daha çok okumuştur. Bir parça: 63 : 7 = 9 sayfa. Deniz: 9 × 2 = 18 sayfa. Umut: 9 × 5 = 45 sayfa.',
            cevap: 'Umut daha çok okumuştur; Deniz 18, Umut 45 sayfa',
          },
        ],
      },
    ],
  ],
};
