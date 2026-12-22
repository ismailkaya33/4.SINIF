// M.4.1.5.5. Çarpma ve bölme arasındaki ilişkiyi fark eder.
// M.4.1.5.6. Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer.
// Yıllık plan: 16. hafta (4–8 Ocak), 3. Ünite.
// Yeni tasarım denemesi (öğretmenin kararı 2026-12-22): büyük punto, geniş çözüm alanı, akış şeması + kavram haritası.
// RESİM kalem-paketi.png: Kırtasiye tezgâhında kalem yığını ve altışarlı iki küçük kalem paketi.
// RESİM defter-hata.png: Açık kareli defterde bölme işleminin çizgisi (rakamsız), yanında silgi-kalem ve soru işareti.
// RESİM su-kolileri.png: Üst üste dört koli ve yanında bir gözünde su şişeleri dizili market rafı.
// İstem ve kurallar: docs/codex-brif-hafta16-soru-resimleri.md
export default {
  ders: 'Matematik',
  konu: 'Çarpma ile Bölme Arasındaki İlişki',
  baslik: 'Çarpma ile Bölme Arasındaki İlişki',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Bölme işlemini çarpma ile sağlama',
        yonerge: 'Bir bölme işlemini bitirdikten sonra doğru yapıp yapmadığını çarpma işlemiyle kontrol edebilirsin. Aşağıdaki dört adım bu kontrolün nasıl yapıldığını sırasıyla gösteriyor. Son adımdaki boş kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Bölme işlemini yap; bölümü ve kalanı bul.',
          'Bulduğun bölümü, bölen sayı ile çarp.',
          'Çarpımın üzerine kalanı ekle.',
          '[Sonuç bölünene eşitse işlem doğrudur.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Sağlama tablosunu tamamla',
        yonerge: 'Tabloda bazı bölme işlemlerinin bölünen, bölen, bölüm ve kalan değerleri verilmiştir. Önce eksik kutuları doldur; sonra en sağdaki sütunda bölüm ile böleni çarpıp kalanı ekleyerek sağlamasını yap.',
        ortala: true,
        basliklar: ['Bölünen', 'Bölen', 'Bölüm', 'Kalan', 'Sağlama: bölüm × bölen + kalan'],
        genislik: ['18%', '12%', '16%', '14%', '40%'],
        satirlar: [
          ['847', '4', '[211]', '[3]', '?211 × 4 + 3 → 847'],
          ['1.236', '5', '[247]', '[1]', '?247 × 5 + 1 → 1.236'],
          ['[2.905]', '7', '415', '0', '?415 × 7 → 2.905'],
        ],
      },
      {
        tur: 'problem',
        baslik: 'Problem çözelim',
        yonerge: 'Problemi okuduktan sonra çözüm alanına hangi işlemi neden yaptığını da yaz. Kareli alanda bölme işlemini adım adım göster.',
        sorular: [
          {
            s: 'Bir kırtasiyeye 1.248 adet kurşun kalem gelmiştir. Kırtasiye sahibi bu kalemlerin hepsini 6\'şarlı paketler hâlinde satışa hazırlamak istemektedir. Kırtasiye sahibi kaç paket hazırlayabilir? İşlemini bitirdikten sonra bulduğun bölümü 6 ile çarparak cevabını kontrol et.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Çarpma ile Bölme Arasındaki İlişki/resim/kalem-paketi.png',
            gorselGen: '22mm',
            islem: '1248:6',
            cozum: '1.248 kalem 6\'şarlı paketlere ayrılacağı için bölme yaparız: 1.248 : 6 = 208. Sağlama: 208 × 6 → 1.248, kalan yok.',
            cevap: '208 paket',
          },
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Sağlaması doğru olan yoldan geç',
        yonerge: 'Her kutuda bir bölme işleminin sağlaması yazılıdır. Sağlaması doğru olan kutulardan geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş; sonucu yanlış olan kutulara girme.',
        sutun: 4,
        satir: 3,
        dogru: [
          '212×4+1 → 849',
          '135×6+3 → 813',
          '207×5+2 → 1.037',
          '148×7+4 → 1.040',
          '309×3+1 → 928',
          '126×8+5 → 1.013',
        ],
        yanlis: [
          '143×6+2 → 862',
          '205×4+3 → 833',
          '117×7+5 → 829',
          '260×3+2 → 790',
          '134×5+1 → 681',
          '208×6+4 → 1.256',
        ],
      },
    ],
    [
      {
        tur: 'kavram',
        baslik: 'Bölme işleminin parçaları',
        yonerge: 'Aşağıdaki kavram haritasında bölme işleminin dört parçası ve her birinin ne anlama geldiği gösterilmiştir. Kesik çizgili boş kutuları, haritadaki diğer bilgilerden yararlanarak kendin doldur.',
        merkez: '1.248 : 6 = 208 bölme işlemi',
        dallar: [
          { ad: 'Bölünen', alt: ['Paylaşılan sayıdır', '1.248'] },
          { ad: 'Bölen', alt: ['[Kaç gruba ayrıldığını söyler]', '6'] },
          { ad: 'Bölüm', alt: ['Her gruba düşen sayıdır', '[208]'] },
          { ad: '[Kalan]', alt: ['Bölenden küçük olmalıdır', '0'] },
        ],
      },
      {
        tur: 'problem',
        baslik: 'Hatayı bul, çok adımlı problemi çöz',
        yonerge: 'Birinci soruda arkadaşının işlemini kontrol ediyorsun, ikinci soruda ise iki ayrı işlem yapman gerekiyor. Her iki soruda da yaptığın işlemleri sırasıyla yaz.',
        sorular: [
          {
            s: 'Ayşe, 2.415 sayısını 5\'e bölmüş ve bölümü 48 bulduğunu söylemiştir. Ayşe\'nin bulduğu bölümü 5 ile çarpıp sonucu 2.415 ile karşılaştır. Ayşe\'nin işleminde bir hata var mıdır? Varsa nerede hata yapmış olabileceğini yaz ve doğru bölümü bul.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Çarpma ile Bölme Arasındaki İlişki/resim/defter-hata.png',
            yer: 36,
            cozum: 'Sağlama yapalım: 48 × 5 = 240. Bu sonuç 2.415\'ten çok küçük, demek ki hata var. Ayşe bölümün yüzler basamağını yazmayı unutmuş. Doğru işlem 2.415 : 5 = 483\'tür, çünkü 483 × 5 → 2.415.',
            cevap: 'Doğru bölüm 483',
          },
          {
            s: 'Bir markete 4 koli içinde toplam 1.152 şişe su gelmiştir. Kolilerin hepsinde eşit sayıda şişe vardır. Market görevlisi bir kolideki şişelerin tamamını, her rafa 6 şişe koyarak yerleştirecektir. Önce bir kolide kaç şişe olduğunu, sonra bir kolideki şişelerin kaç rafa yerleştirileceğini bul.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Çarpma ile Bölme Arasındaki İlişki/resim/su-kolileri.png',
            yer: 40,
            cozum: 'Önce bir kolideki şişe sayısı: 1.152 : 4 = 288. Sonra raf sayısı: 288 : 6 = 48.',
            cevap: 'Bir kolide 288 şişe, 48 raf',
          },
        ],
      },
    ],
  ],
};
