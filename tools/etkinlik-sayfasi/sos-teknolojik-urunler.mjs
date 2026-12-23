// SB.4.4.1. Çevresindeki teknolojik ürünleri, kullanım alanlarına göre sınıflandırır.
// Yıllık plan: 17. hafta (11–15 Ocak), 4. Ünite: Zaman İçindeki Teknoloji.
// RESİM eski-yeni-telefon.png: Yan yana duran eski çevirmeli masa telefonu ile bugünün akıllı telefonu.
// RESİM teknoloji-salonu.png: Müze rafında yan yana dizilmiş daktilo, radyo ve dizüstü bilgisayar.
export default {
  ders: 'Sosyal',
  konu: 'Teknolojik Ürünleri Sınıflandırma',
  baslik: 'Teknoloji Müzesi: Ürünleri Sınıflandır',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Teknolojik ürünler nerelerde kullanılır?',
        yonerge: 'Aşağıdaki kavram haritası, teknolojik ürünlerin kullanıldığı alanları ve her alana örnek ürünleri gösteriyor. Kesik çizgili boş kutuları derste konuştuklarımızı hatırlayarak kendin doldur.',
        merkez: 'Teknolojik ürünlerin kullanım alanları',
        dallar: [
          { ad: 'İletişim', alt: ['Akıllı telefon', '[Bilgisayar]'] },
          { ad: '[Ulaşım]', alt: ['Metro', 'Uçak'] },
          { ad: 'Sağlık', alt: ['MR cihazı', '[Ateş ölçer]'] },
          { ad: 'Ev işleri', alt: ['[Çamaşır makinesi]', 'Elektrikli süpürge'] },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Müze şifresi',
        yonerge: 'Her soruda doğru olan seçeneği işaretle, sonra doğru seçeneklerin harflerini sırayla kutulara yazarak gizli kelimeyi bul.',
        kelime: 'MÜZE',
        sorular: [
          { s: 'Teknolojik ürün nedir?', sec: ['Doğada kendiliğinden bulunan varlıktır', 'İnsanın bir ihtiyacı için ürettiği araçtır', 'Yalnız fabrikalarda kullanılan makinedir'], d: 1 },
          { s: 'Aşağıdakilerden hangisi teknolojik ürün değildir?', sec: ['Uydu', 'Dikiş makinesi', 'Dere'], d: 2 },
          { s: 'Teknolojik ürünler sınıflandırılırken hangi ölçüt kullanılır?', sec: ['Kullanım alanı', 'Ağırlığı', 'Rengi'], d: 0 },
          { s: 'Zaman içinde eski araçların yerini neden yenileri alır?', sec: ['Eski araçlar daha pahalı olduğu için', 'Yeni araçlar ihtiyacı daha kolay karşıladığı için', 'Eski araçlar daha az yer kapladığı için'], d: 1 },
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Müzenin salonlarını düzenle',
        yonerge: 'Aşağıdaki ürünler müzeye karışık geldi. Her ürünü, en çok kullanıldığı salonun altına yaz.',
        gruplar: [
          { ad: 'İletişim salonu', uyeler: ['Telsiz', 'Telgraf'] },
          { ad: 'Ulaşım salonu', uyeler: ['Tramvay', 'Vapur'] },
          { ad: 'Tarım salonu', uyeler: ['Traktör', 'Biçerdöver'] },
        ],
      },
    ],
    [
      {
        tur: 'eslestir',
        baslik: 'Eski araç, yeni araç',
        yonerge: 'Soldaki sütunda geçmişte kullanılan araçlar, sağdaki sütunda ise bugün aynı ihtiyacı karşılayan araçlar yazılıdır. Her eski aracın karşısındaki kutuya, onun yerini alan yeni aracın harfini yaz.',
        ciftler: [
          ['Çamaşır leğeni ve tokmak', 'Çamaşır makinesi'],
          ['Kar kuyusu', 'Buzdolabı'],
          ['Posta güvercini', 'E-posta'],
          ['Gaz lambası', 'LED ampul'],
        ],
        fazla: ['Akıllı tahta'],
      },
      {
        tur: 'grafik',
        baslik: 'Sınıf araştırmamızın grafiği',
        yonerge: 'Sınıfımızdaki 30 öğrencinin her biri, evinde en çok kullandığı teknolojik ürünü söyledi. Grafik, her ürünü kaç öğrencinin seçtiğini gösteriyor. Grafiği inceledikten sonra alttaki soruları cevapla.',
        eksen: 'Öğrenci sayısı',
        adim: 2,
        yuk: 28,
        veri: [['Akıllı telefon', 12], ['Televizyon', 8], ['Bilgisayar', 5], ['Tablet', 3], ['Radyo', 2]],
      },
      {
        tur: 'yaz',
        baslik: 'Grafiği okuyalım',
        yonerge: 'Grafiğe bakarak soruları cevapla. Cevabında grafikteki sayıları da kullan.',
        sorular: [
          {
            s: 'Grafikte en çok ve en az seçilen ürünler hangileridir? Bu iki ürünü seçen öğrenci sayısı arasındaki farkı hesaplayarak yaz.',
            satir: 2,
            cevap: 'En çok akıllı telefon (12), en az radyo (2) seçilmiş. Aradaki fark 12 − 2 = 10 öğrencidir.',
          },
          {
            s: 'Bilgisayar ve tablet kullanan öğrencilerin hepsi bu ürünleri hangi alanlarda kullanıyor olabilir? İki alan yazarak açıkla.',
            satir: 2,
            cevap: 'Örnek: Eğitimde ders araştırması yaparken ve iletişimde görüntülü konuşurken kullanıyor olabilirler.',
          },
        ],
      },
      {
        tur: 'coktan',
        baslik: 'Doğru seçeneği işaretle',
        yonerge: 'Soruları okuduktan sonra doğru olduğunu düşündüğün seçeneği işaretle.',
        sorular: [
          {
            s: 'Resimde müzenin bir rafında daktilo, radyo ve dizüstü bilgisayar yan yana duruyor. Bu üç ürünün aynı rafa konmasının nedeni aşağıdakilerden hangisidir?',
            gorsel: 'Baski/_Kaynaklar/Sosyal Bilgiler/Teknolojik Ürünleri Sınıflandırma/resim/teknoloji-salonu.png',
            gorselGen: '24mm',
            sec: ['Üçü de tarlada çalışmak için üretilmiştir.', 'Üçü de bilgi ve haber iletmekte kullanılır.', 'Üçü de insanları bir yerden bir yere taşır.'],
            d: 1,
            alt: true,
          },
        ],
      },
    ],
  ],
};
