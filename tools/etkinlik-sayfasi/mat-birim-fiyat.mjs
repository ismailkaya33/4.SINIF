// Birim fiyat ve ekonomik alışveriş problemleri.
// Kazanım: M.4.1.5.6 (bölme gerektiren problemler) + paralarımızla ilgili problemler — DOĞRULANMALI.
// "Birim fiyat" terimi 4. sınıf programında ayrı kazanım olarak geçmez; bölme problemleri kapsamında
// bilinçli tüketici davranışıyla birlikte zenginleştirme olarak işlenir (öğretmen isteği, 2026-12-24).
// RESİM market-rafi-kutu.png: Market rafında yan yana iki boy deterjan kutusu, üstlerinde boş fiyat etiketleri.
// RESİM yumurta-viyol.png: 10'luk ve 30'luk iki yumurta viyolü yan yana, önünde fiyat etiketi yeri.
// RESİM defter-paketi.png: Kırtasiye tezgâhında tek defter ve 5'li defter paketi.
// RESİM alisveris-fisi.png: Elde tutulan bir market fişi ve yanında bozuk para.
export default {
  ders: 'Matematik',
  konu: 'Birim Fiyat ve Ekonomik Alışveriş',
  baslik: 'Birim Fiyat ve Ekonomik Alışveriş',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Hangisi daha hesaplı? Karar adımları',
        yonerge: 'İki farklı boy ürünün hangisinin daha hesaplı olduğunu anlamak için aşağıdaki sırayı izleriz. Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Her ürünün fiyatını ve içindeki miktarı yaz.',
          'Fiyatı miktara böl; bir tanesinin (birim fiyatın) kaç lira olduğunu bul.',
          '[Birim fiyatı küçük olan ürün daha hesaplıdır.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Birim fiyat tablosu',
        yonerge: 'Her satırda ürünün toplam fiyatı ve içindeki adet verilmiştir. Bir tanesinin kaç lira olduğunu bul. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Ürün', 'Toplam fiyat', 'İçindeki adet', 'Bir tanesi kaç lira?'],
        genislik: ['28%', '22%', '20%', '30%'],
        satirlar: [
          ['Kalem paketi', '96 lira', '8 kalem', '96 : 8 → 12 lira'],
          ['Peçete paketi', '128 lira', '4 paket', '[128 : 4 → 32 lira]'],
          ['Sabun kutusu', '216 lira', '6 sabun', '[216 : 6 → 36 lira]'],
        ],
      },
      {
        tur: 'grafik',
        baslik: 'Aynı ürün, farklı marketler',
        yonerge: 'Grafikte bir kilogram elmanın dört marketteki fiyatı gösterilmiştir. Grafiğe bakarak en hesaplı ve en pahalı marketi bul, aradaki farkı hesapla.',
        eksen: 'Bir kilogram fiyatı (lira)',
        veri: [['A marketi', 32], ['B marketi', 28], ['C marketi', 40], ['D marketi', 36]],
        adim: 4,
        yuk: 34,
        genis: false,
      },
      {
        tur: 'yaz',
        baslik: 'Grafiği oku',
        yonerge: 'Yukarıdaki grafiğe bakarak soruları cevapla.',
        sorular: [
          { s: 'Bir kilogram elma en ucuz hangi markette satılmaktadır?', satir: 1, cevap: 'B marketi (28 lira)' },
          { s: 'En pahalı market ile en ucuz market arasındaki fark kaç liradır?', satir: 1, cevap: '40 − 28 = 12 lira' },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'UCUZ',
        sorular: [
          { s: '6 tanesi 72 lira olan meyve suyunun bir tanesi kaç liradır?', sec: ['14 lira', '10 lira', '12 lira'], d: 2 },
          { s: '10 tanesi 110 lira olan aynı meyve suyunun bir tanesi kaç liradır?', sec: ['11 lira', '12 lira', '13 lira'], d: 0 },
          { s: 'Yukarıdaki iki paketten hangisi daha hesaplıdır?', sec: ['6\'lı paket', 'İkisi de aynı', '10\'lu paket'], d: 2 },
          { s: 'Toplam fiyatı yüksek bir ürünün hesaplı olup olmadığını hangi bilgi gösterir?', sec: ['Bir tanesinin fiyatı', 'Ürünün toplam fiyatı', 'Paketin büyüklüğü'], d: 0 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Alışveriş problemleri çözelim',
        yonerge: 'Problemleri okuduktan sonra yaptığın işlemleri sırasıyla yaz. Her soruda neyin sorulduğuna dikkat et.',
        sorular: [
          {
            s: 'Bir markette 4 kilogramlık deterjan kutusu 240 liraya, 6 kilogramlık deterjan kutusu ise 330 liraya satılmaktadır. İki kutuda da aynı deterjan vardır. Bir kilogram deterjanın her iki kutuda kaç liraya geldiğini bulunuz ve hangi kutunun daha hesaplı olduğunu yazınız.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Birim Fiyat ve Ekonomik Alışveriş/resim/market-rafi-kutu.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: '4 kilogramlık kutuda bir kilogram: 240 : 4 = 60 lira. 6 kilogramlık kutuda bir kilogram: 330 : 6 = 55 lira. 55 lira, 60 liradan azdır.',
            cevap: '6 kilogramlık kutu daha hesaplı (kilogramı 55 lira)',
          },
          {
            s: 'Bir kırtasiyede tek defter 35 liraya, 5 defterlik paket ise 160 liraya satılmaktadır. Ayşe\'nin 5 deftere ihtiyacı vardır. Ayşe defterleri tek tek alırsa ne kadar ödeyeceğini, paket alırsa kaç lira kârda olacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Birim Fiyat ve Ekonomik Alışveriş/resim/defter-paketi.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Tek tek alırsa: 35 × 5 = 175 lira öder. Paket 160 liradır. Aradaki fark: 175 − 160 = 15 lira.',
            cevap: 'Tek tek 175 lira; paketle 15 lira daha az öder',
          },
          {
            s: 'Bir manavda 10 yumurtalık viyol 60 liraya, 30 yumurtalık viyol 150 liraya satılmaktadır. Bir ailenin 30 yumurtaya ihtiyacı vardır. Aile 30 yumurtayı 10\'luk viyollerle alırsa kaç lira ödeyeceğini ve 30\'luk viyolü aldığında kaç lira tasarruf edeceğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Birim Fiyat ve Ekonomik Alışveriş/resim/yumurta-viyol.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: '30 yumurta için 3 tane 10\'luk viyol gerekir: 60 × 3 = 180 lira. 30\'luk viyol 150 liradır. Tasarruf: 180 − 150 = 30 lira.',
            cevap: '10\'luklarla 180 lira; 30\'lukla 30 lira tasarruf',
          },
          {
            s: 'Mert\'in alışveriş için 200 lirası vardır. Mert, tanesi 28 lira olan meyve sularından alabildiği kadar almak istemektedir. Mert\'in en çok kaç şişe meyve suyu alabileceğini ve elinde kaç lira kalacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Birim Fiyat ve Ekonomik Alışveriş/resim/alisveris-fisi.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: '200 liranın içinde kaç tane 28 lira olduğunu buluruz: 200 : 28 işleminde bölüm 7, kalan 4\'tür. Çünkü 28 × 7 = 196 ve 200 − 196 = 4.',
            cevap: '7 şişe alır, 4 lirası kalır',
          },
        ],
      },
    ],
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözümler (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: '1) Hangisi hesaplı? Bir tanesinin fiyatına bak',
      s: 'Bir markette 4 kilogramlık deterjan kutusu 240 liraya, 6 kilogramlık deterjan kutusu ise 330 liraya satılmaktadır. İki kutuda da aynı deterjan vardır. Bir kilogram deterjanın her iki kutuda kaç liraya geldiğini bulunuz ve hangi kutunun daha hesaplı olduğunu yazınız.',
      serit: {
        birimAd: 'lira', satirlar: [
          { ad: '4 kg kutu', birim: 4, deger: 240, degerYazi: '240 lira' },
          { ad: '6 kg kutu', birim: 6, deger: 330, degerYazi: '330 lira' },
        ],
      },
      adimlar: [
        { yazi: 'Küçük kutu 4 kilogram ve 240 lira. Her kare bir kilogram deterjan olsun.', goster: ['satir0', 'deger0'] },
        { yazi: 'Büyük kutu 6 kilogram ve 330 lira. Fiyatlara bakınca büyük kutu daha pahalı görünüyor.', goster: ['satir0', 'deger0', 'satir1', 'deger1'] },
        { yazi: 'Ama kutular aynı büyüklükte değil. Doğru karşılaştırma için BİR kilogramın kaç lira olduğuna bakmalıyız. Küçük kutuda 240 lirayı 4 kilograma böleriz.', goster: ['satir0', 'deger0', 'satir1', 'deger1'], islem: '240:4' },
        { yazi: 'Aynısını büyük kutuda yapalım: 330 lirayı 6 kilograma böleriz.', goster: ['satir0', 'deger0', 'satir1', 'deger1'], islem: '330:6' },
        { yazi: 'Bir kilogram küçük kutuda 60 lira, büyük kutuda 55 lira. Toplam fiyatı yüksek olan kutu, kilogramı ucuz olduğu için daha hesaplı. Karar toplam fiyata göre değil, bir tanesinin fiyatına göre verilir.', goster: ['satir0', 'deger0', 'satir1', 'deger1', 'birim'] },
      ],
    },
    {
      baslik: '2) Tek tek mi, paketle mi?',
      s: 'Bir kırtasiyede tek defter 35 liraya, 5 defterlik paket ise 160 liraya satılmaktadır. Ayşe’nin 5 deftere ihtiyacı vardır. Ayşe defterleri tek tek alırsa ne kadar ödeyeceğini, paket alırsa kaç lira kârda olacağını bulunuz.',
      serit: {
        birimAd: 'lira', satirlar: [
          { ad: 'Tek tek 5 defter', birim: 5, deger: 175, degerYazi: '175 lira' },
          { ad: '5’li paket', birim: 1, deger: 160, degerYazi: '160 lira' },
        ],
      },
      adimlar: [
        { yazi: 'Ayşe’ye 5 defter lazım. Tek defter 35 lira; beş tane 35 liralık parça.', goster: ['satir0', 'birim'] },
        { yazi: 'Tek tek alırsa ödeyeceği para: eşit parçaları birleştiririz.', goster: ['satir0', 'birim'], islem: '35x5' },
        { yazi: 'Tek tek alırsa 175 lira öder.', goster: ['satir0', 'birim', 'deger0'] },
        { yazi: 'Aynı 5 defterin paketi ise tek fiyat: 160 lira. İki yol da Ayşe’ye tam 5 defter veriyor; o yüzden karşılaştırabiliriz.', goster: ['satir0', 'birim', 'deger0', 'satir1', 'deger1'] },
        { yazi: 'Aradaki farkı bulalım.', goster: ['satir0', 'birim', 'deger0', 'satir1', 'deger1'], islem: '175-160' },
        { yazi: 'Paketi alırsa 15 lira daha az öder. Dikkat: paket her zaman ucuz değildir; hesaplamadan karar verilmez.', goster: ['satir0', 'birim', 'deger0', 'satir1', 'deger1'] },
      ],
    },
    {
      baslik: '3) Param kaç taneye yeter? (kalanlı bölme)',
      s: 'Mert’in alışveriş için 200 lirası vardır. Mert, tanesi 28 lira olan meyve sularından alabildiği kadar almak istemektedir. Mert’in en çok kaç şişe meyve suyu alabileceğini ve elinde kaç lira kalacağını bulunuz.',
      serit: { birimAd: 'lira', satirlar: [{ ad: '1 şişe', birim: 1 }], toplam: 28 },
      adimlar: [
        { yazi: 'Mert’in 200 lirası var. Bir şişe meyve suyu 28 lira; bir şişelik parçayı çizelim.', goster: ['satir0', 'toplam', 'birim'] },
        { yazi: 'Soru şu: 200 liranın içinde böyle 28 liralık kaç parça vardır?', goster: ['satir0', 'toplam', 'birim'] },
        { yazi: '200’ü 28’e böleriz.', goster: ['satir0', 'toplam', 'birim'], islem: '200:28' },
        { yazi: 'Bölüm 7, kalan 4. Yani 7 şişe alabilir; bunlara 28 × 7 = 196 lira öder.', goster: ['satir0', 'toplam', 'birim'], islem: '28x7' },
        { yazi: 'Geriye 200 − 196 = 4 lirası kalır. Burada kalan atılmaz: “kaç lirası kalır” sorusunun cevabı tam olarak odur. 8. şişeye para yetmez, çünkü 4 lira 28 liradan azdır.', goster: ['satir0', 'toplam', 'birim'], islem: '200-196' },
      ],
    },
  ],
};
