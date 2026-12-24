// Maddenin ısı etkisiyle hâl değişimi: erime, donma, buharlaşma, yoğuşma.
// Kazanım F.4.4.4 — DOĞRULANMALI. Yıllık plan: 19. hafta (tarih doğrulanmalı).
// RESİM dondurma-eriyen.png: Külahtan damlayan, kenarları eriyen bir dondurma.
// RESİM camasir-ip.png: Güneşli bir bahçede ipe asılmış çamaşırlar.
// RESİM bardak-terleme.png: Dışı damlacıklarla kaplı, içinde buz olan bir bardak.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Fen',
  konu: 'Isı ile Hâl Değişimi',
  baslik: 'Maddenin Isı Etkisiyle Hâl Değişimi',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Dört hâl değişimi',
        yonerge: 'Haritada dört hâl değişimi ve her birinde maddenin ısı alıp vermediği gösterilmiştir. Kesik çizgili kutuları kendin doldur.',
        merkez: 'HÂL DEĞİŞİMİ',
        dallar: [
          { ad: 'Erime', alt: ['Katı → Sıvı', 'Madde ısı [alır]'] },
          { ad: 'Donma', alt: ['[Sıvı → Katı]', 'Madde ısı verir'] },
          { ad: 'Buharlaşma', alt: ['Sıvı → Gaz', '[Madde ısı alır]'] },
          { ad: 'Yoğuşma', alt: ['[Gaz → Sıvı]', 'Madde ısı verir'] },
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Olayları hâl değişimine göre ayır',
        yonerge: 'Aşağıdaki günlük yaşam olaylarını doğru sütuna yaz.',
        gruplar: [
          { ad: 'Erime', uyeler: ['dondurmanın akması', 'mumun alevde yumuşaması', 'tereyağının tavada sıvılaşması'] },
          { ad: 'Donma', uyeler: ['suyun buz olması', 'gölün üstünün buz tutması'] },
          { ad: 'Buharlaşma', uyeler: ['çamaşırın kuruması', 'ıslak zeminin kuruması'] },
          { ad: 'Yoğuşma', uyeler: ['cam buğulanması', 'çiy tanesi oluşması', 'bardağın terlemesi'] },
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Kuralı tamamla',
        yonerge: 'Cümleleri kutudaki sözcüklerle tamamla. Her sözcük bir kez kullanılır.',
        kutu: ['alır', 'verir', 'değişmez', 'hâli'],
        maddeler: [
          'Katıdan sıvıya ve sıvıdan gaza geçerken madde ısı [alır].',
          'Sıvıdan katıya ve gazdan sıvıya geçerken madde ısı [verir].',
          'Hâl değişiminde maddenin kendisi [değişmez].',
          'Değişen yalnızca maddenin [hâli] olur.',
        ],
      },
    ],
    [
      {
        tur: 'yaz',
        baslik: 'Gözlemi açıkla',
        yonerge: 'Aşağıdaki gözlemleri okuyup sorulara tam cümlelerle cevap yaz.',
        sorular: [
          { s: 'Mete aynı miktarda suyu iki tabağa koydu. Birini güneşe, ötekini gölgeye bıraktı. Akşam güneştekinin daha az kaldığını gördü. Bu gözlem neyi gösterir? Açıklayarak yaz.',
            satir: 3,
            cevap: 'İki tabak arasındaki tek fark sıcaklıktır. Güneşte daha çok su buharlaştığına göre sıcaklık arttıkça buharlaşma hızlanır.' },
          { s: 'Buzdolabından çıkarılan bir şişenin dışında damlacıklar oluşuyor. Bu suyun şişeden sızıp sızmadığını, nereden geldiğini açıklayarak yaz.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Isı ile Hâl Değişimi/resim/bardak-terleme.png',
            gorselGen: '22mm',
            satir: 3,
            cevap: 'Su şişeden sızmaz. Havadaki su buharı soğuk şişe yüzeyine değince ısı verip sıvı hâle geçer. Bu olaya yoğuşma denir.' },
          { s: 'Islak çamaşırlar rüzgârlı ve güneşli bir günde neden daha çabuk kurur? Hangi hâl değişiminin gerçekleştiğini de yazarak açıkla.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Isı ile Hâl Değişimi/resim/camasir-ip.png',
            gorselGen: '22mm',
            satir: 3,
            cevap: 'Çamaşırdaki su ısı alıp gaz hâline geçer; bu buharlaşmadır. Sıcaklık ve rüzgâr arttıkça buharlaşma hızlanır, bu yüzden çamaşır çabuk kurur.' },
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Cümleleri oku; doğru olanların yanına D, yanlış olanların yanına Y yaz.',
        maddeler: [
          ['Buz eridiğinde yeni bir madde oluşur.', false],
          ['Donma sırasında madde çevresine ısı verir.', true],
          ['Kaynayan sudan çıkan buhar, suyun gaz hâlidir.', true],
          ['Yoğuşmada madde gaz hâlden katı hâle geçer.', false],
          ['Sıcaklık arttıkça buharlaşma hızlanır.', true],
        ],
      },
      {
        tur: 'sema',
        baslik: 'Su damlasının yolculuğu',
        yonerge: 'Doğadaki su döngüsünün adımlarını oku. Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Denizdeki su güneşten ısı alır ve buharlaşır.',
          'Yükselen su buharı soğuyunca yoğuşur ve bulutları oluşturur.',
          '[Bulutlardaki damlalar büyüyüp yağmur olarak yeryüzüne düşer.]',
        ],
      },
    ],
  ],
};
