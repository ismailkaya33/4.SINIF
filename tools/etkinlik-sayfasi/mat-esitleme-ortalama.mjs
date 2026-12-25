// Eşitleme ve ortalama problemleri.
// Kazanım: "Aritmetik ortalama" MEB 4. sınıf programında YOKTUR (üst sınıflardadır). Bu kâğıt
// M.4.1.5.6 (bölme gerektiren problemler) kapsamında, "eşit paylaştırma" diliyle ZENGİNLEŞTİRME olarak
// hazırlanmıştır (öğretmen isteği, 2026-12-24). DOĞRULANMALI.
// RESİM sekerleme-tabak.png: Masada üç tabak, birinde çok birinde az şekerleme.
// RESİM kalem-kutulari.png: Yan yana dört kalem kutusu, içlerindeki kalem sayıları farklı.
// RESİM sinav-kagitlari.png: Üst üste duran dört sınav kâğıdı, üstünde puan yazacak boş kutu.
// RESİM su-bardaklari.png: Bir tepside beş bardak, su seviyeleri farklı.
export default {
  ders: 'Matematik',
  konu: 'Eşitleme ve Ortalama Problemleri',
  baslik: 'Eşitleme ve Ortalama Problemleri',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Eşit paylaştırmanın iki adımı',
        yonerge: 'Birkaç grupta farklı sayıda nesne varsa, hepsini eşitlemek için önce toplar, sonra bölersin. Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Bütün grupların içindekileri topla; elindeki toplam sayıyı bul.',
          'Toplamı grup sayısına böl.',
          '[Çıkan sayı her gruba düşen eşit paydır (ortalamadır).]',
        ],
      },
      {
        tur: 'grafik',
        baslik: 'Eşitlemeden önce ve sonra',
        yonerge: 'Grafikte bir sınıfın dört haftada topladığı atık pil sayısı gösterilmiştir.',
        eksen: 'Toplanan pil sayısı',
        veri: [['1. hafta', 14], ['2. hafta', 22], ['3. hafta', 10], ['4. hafta', 18]],
        adim: 2,
        yuk: 26,
        genis: true,
      },
      {
        tur: 'yaz',
        baslik: 'Grafiği oku',
        yonerge: 'Yukarıdaki grafiğe bakarak soruları cevapla.',
        sorular: [
          { s: 'Grafikteki dört haftanın sayılarını toplayarak sınıfın toplam kaç pil topladığını yaz.', satir: 1, cevap: '14 + 22 + 10 + 18 = 64 pil' },
          { s: 'Bu piller dört haftaya eşit dağılsaydı her hafta kaç pil toplanmış olacağını yaz.', satir: 1, cevap: '64 : 4 = 16 pil' },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'PAY',
        sorular: [
          { s: '12, 15 ve 24 şekerleme üç tabağa eşit paylaştırılırsa her tabakta kaç tane olur?', sec: ['18', '17', '16'], d: 1 },
          { s: 'Dört kutudaki toplam 72 kalem eşit paylaştırılırsa her kutuda kaç kalem olur?', sec: ['18', '16', '20'], d: 0 },
          { s: 'Üç sınavdan 65, 80 ve 95 alan bir öğrencinin puan ortalaması kaçtır?', sec: ['85', '80', '75'], d: 1 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Eşitleme ve ortalama problemleri',
        yonerge: 'Problemi okuduktan sonra hangi işlemi neden yaptığını cümleyle de açıkla. Her soruda neyin sorulduğuna dikkat et.',
        sorular: [
          {
            s: 'Üç tabakta sırasıyla 32, 19 ve 27 şekerleme bulunmaktadır. Anne, şekerlemeleri üç tabağa eşit olacak biçimde yeniden paylaştırmak istemektedir. Paylaştırmadan sonra her tabakta kaç şekerleme olacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitleme ve Ortalama Problemleri/resim/sekerleme-tabak.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Önce toplam şekerleme: 32 + 19 + 27 = 78. Sonra üç tabağa eşit paylaştırırız: 78 : 3 = 26.',
            cevap: 'Her tabakta 26 şekerleme',
          },
          {
            s: 'Dört kalem kutusunda sırasıyla 18, 24, 12 ve 26 kalem bulunmaktadır. Öğretmen bütün kalemleri bu dört kutuya eşit olacak biçimde yeniden yerleştirecektir. Her kutuda kaç kalem olacağını ve 3. kutuya kaç kalem ekleneceğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitleme ve Ortalama Problemleri/resim/kalem-kutulari.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Toplam kalem: 18 + 24 + 12 + 26 = 80. Dört kutuya eşit paylaştırırız: 80 : 4 = 20. 3. kutuda 12 kalem vardı, eklenecek kalem: 20 − 12 = 8.',
            cevap: 'Her kutuda 20 kalem; 3. kutuya 8 kalem eklenir',
          },
          {
            s: 'Bir öğrencinin ilk üç matematik sınavından aldığı puanların ortalaması 80\'dir. Öğrenci dördüncü sınavdan 92 puan almıştır. Öğrencinin dört sınavdaki puanlarının ortalamasının kaç olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitleme ve Ortalama Problemleri/resim/sinav-kagitlari.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Ortalaması 80 olan üç sınavın toplam puanı: 80 × 3 = 240. Dördüncü sınavla birlikte toplam: 240 + 92 = 332. Dört sınavın ortalaması: 332 : 4 = 83.',
            cevap: '83 puan',
          },
          {
            s: 'Bir tepsideki beş bardakta toplam 900 mililitre su bulunmaktadır. Bardaklardaki su miktarları birbirinden farklıdır. Su eşit olacak biçimde paylaştırıldığında her bardakta kaç mililitre su olacağını bulunuz. Bu bardaklardan birinde 250 mililitre su varsa, o bardaktan kaç mililitre alınması gerektiğini de yazınız.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitleme ve Ortalama Problemleri/resim/su-bardaklari.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Eşit pay: 900 : 5 = 180 mililitre. 250 mililitre olan bardakta fazlalık vardır: 250 − 180 = 70 mililitre alınmalıdır.',
            cevap: 'Her bardakta 180 mL; o bardaktan 70 mL alınır',
          },
        ],
      },
    ],
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözümler (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: '1) Topla, eşit paylaştır',
      s: 'Dört kalem kutusunda sırasıyla 18, 24, 12 ve 26 kalem bulunmaktadır. Öğretmen bütün kalemleri bu dört kutuya eşit olacak biçimde yeniden yerleştirecektir. Her kutuda kaç kalem olacağını ve 3. kutuya kaç kalem ekleneceğini bulunuz.',
      serit: { birimAd: 'kalem', satirlar: [{ ad: '4 kutu', birim: 4 }], toplam: 80 },
      adimlar: [
        { yazi: 'Dört kutuda 18, 24, 12 ve 26 kalem var; hiçbiri eşit değil. Eşitlemek için önce hepsini bir havuzda toplarız: 18 + 24 + 12 + 26 = 80 kalem.' },
        { yazi: 'Elimizde 80 kalem var. Şimdi bunları dört kutuya EŞİT koyacağız; dört tane eşit kutu çizelim.', goster: ['satir0'] },
        { yazi: 'Dört kutu hep birlikte yine 80 kalem eder. Kalem ne artar ne eksilir, yalnız yer değiştirir.', goster: ['satir0', 'toplam'] },
        { yazi: 'Bir kutuya kaç kalem düşer? 80 kalemi 4 eşit kutuya paylaştırırız.', goster: ['satir0', 'toplam'], islem: '80:4' },
        { yazi: 'Her kutuda 20 kalem olacak. 3. kutuda 12 kalem vardı; o kutuya eksik kalan kadar kalem eklenir.', goster: ['satir0', 'toplam', 'birim'], islem: '20-12' },
      ],
    },
    {
      baslik: '2) Ortalama veriliyorsa toplamı geri bul',
      s: 'Bir öğrencinin ilk üç matematik sınavından aldığı puanların ortalaması 80’dir. Öğrenci dördüncü sınavdan 92 puan almıştır. Öğrencinin dört sınavdaki puanlarının ortalamasının kaç olduğunu bulunuz.',
      serit: { birimAd: 'puan', satirlar: [{ ad: '4 sınav', birim: 4 }], toplam: 332 },
      adimlar: [
        { yazi: 'Burada sınav puanları tek tek verilmemiş, yalnız ORTALAMA verilmiş: 80. Bu şu demek: üç sınav eşitlenseydi her biri 80 olurdu.' },
        { yazi: 'Öyleyse üç sınavın toplam puanını geri bulabiliriz: üç tane 80’lik eşit parça.', islem: '80x3' },
        { yazi: 'Üç sınavın toplamı 240 puan. Dördüncü sınavdan 92 aldı; onu da ekleriz.', islem: '240+92' },
        { yazi: 'Dört sınavın toplamı 332 puan. Şimdi dördünü eşitleyelim: dört eşit kutu, hepsi birlikte 332 puan.', goster: ['satir0', 'toplam'] },
        { yazi: 'Ortalama için toplamı sınav sayısına böleriz.', goster: ['satir0', 'toplam'], islem: '332:4' },
        { yazi: 'Dört sınavın ortalaması 83 oldu. Ortalama 80’den 83’e çıktı, çünkü son sınav ortalamanın üstündeydi.', goster: ['satir0', 'toplam', 'birim'] },
      ],
    },
    {
      baslik: '3) Toplam veriliyorsa: eşit pay ve fazlalık',
      s: 'Bir tepsideki beş bardakta toplam 900 mililitre su bulunmaktadır. Bardaklardaki su miktarları birbirinden farklıdır. Su eşit olacak biçimde paylaştırıldığında her bardakta kaç mililitre su olacağını, 250 mililitre su olan bardaktan kaç mililitre alınması gerektiğini bulunuz.',
      serit: { birimAd: 'mL', satirlar: [{ ad: '5 bardak', birim: 5 }], toplam: 900 },
      adimlar: [
        { yazi: 'Beş bardakta toplam 900 mililitre su var, ama seviyeler farklı. Eşitlenmiş hâli çizelim: beş eşit bardak.', goster: ['satir0'] },
        { yazi: 'Eşitlesek de toplam değişmez: beşi birlikte yine 900 mililitredir. Su ne artar ne eksilir.', goster: ['satir0', 'toplam'] },
        { yazi: 'Bir bardağa kaç mililitre düşer? 900’ü 5 eşit bardağa paylaştırırız.', goster: ['satir0', 'toplam'], islem: '900:5' },
        { yazi: 'Eşit pay: her bardakta 180 mililitre.', goster: ['satir0', 'toplam', 'birim'] },
        { yazi: 'Bir bardakta 250 mililitre varmış; bu, eşit paydan fazla. Fazlalık kadarını o bardaktan almamız gerekir.', goster: ['satir0', 'toplam', 'birim'], islem: '250-180' },
      ],
    },
  ],
};
