// Kesirler: basit, bileşik ve tam sayılı kesirleri tanıma, okuma, modelle gösterme.
// Kazanım M.4.1.6 — DOĞRULANMALI. Kaynak: Matematik Avcı s. 139–148. Yıllık plan: 18. hafta (tarih doğrulanmalı).
// RESİM pasta-dilimleri.png: Tezgâhta eşit dilimlere kesilmiş yuvarlak bir pasta, birkaç dilimi alınmış.
// RESİM cikolata-kare.png: Eşit karelere bölünmüş bir çikolata tableti, bir köşesinden kareler kırılmış.
// RESİM karpuz-esitsiz.png: Düzensiz, farklı büyüklükte parçalara bölünmüş bir karpuz.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Matematik',
  konu: 'Kesirleri Tanıma',
  baslik: 'Kesirleri Tanıma: Basit, Bileşik, Tam Sayılı',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Kesrin parçaları ve çeşitleri',
        yonerge: 'Haritada kesrin terimleri ve üç kesir çeşidi gösterilmiştir. Kesik çizgili kutuları kendin doldur.',
        merkez: 'KESİR',
        dallar: [
          { ad: 'Pay', alt: ['Üstteki sayı', '[Kaç parça alındı]'] },
          { ad: 'Payda', alt: ['Alttaki sayı', 'Kaç eşit parçaya bölündü'] },
          { ad: 'Basit kesir', alt: ['Pay paydadan küçük', '[3/5 gibi]'] },
          { ad: 'Bileşik kesir', alt: ['[Pay paydadan büyük ya da eşit]', '7/4 gibi'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Modeli kesirle yaz',
        yonerge: 'Her satırda bir bütünün kaç eşit parçaya bölündüğü ve kaç parçasının alındığı yazılıdır. Kesri yaz, okunuşunu söyle ve çeşidini belirt. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Bütün kaça bölündü?', 'Kaç parça alındı?', 'Kesir', 'Okunuşu', 'Çeşidi'],
        genislik: ['22%', '20%', '14%', '24%', '20%'],
        satirlar: [
          ['5 eşit parça', '3 parça', '3/5', 'beşte üç', 'Basit'],
          ['8 eşit parça', '7 parça', '[7/8]', '[sekizde yedi]', '[Basit]'],
          ['4 eşit parça', '9 parça', '[9/4]', '[dörtte dokuz]', '[Bileşik]'],
          ['6 eşit parça', '6 parça', '[6/6]', '[altıda altı]', '[Bileşik]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'PAY',
        sorular: [
          { s: '11/4 bileşik kesrinin tam sayı kısmı kaçtır?', sec: ['3', '2', '4'], d: 1 },
          { s: 'Aşağıdakilerden hangisi birim kesirdir?', sec: ['1/7', '7/1', '2/7'], d: 0 },
          { s: '2 tam 1/3 tam sayılı kesrinin bileşik kesir karşılığı hangisidir?', sec: ['5/3', '6/3', '7/3'], d: 2 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Kesir problemleri',
        yonerge: 'Problemleri okuduktan sonra önce bütünün kaç eşit parçaya bölündüğünü yaz, sonra sorulan kesri bul. İşlemlerini sırayla göster.',
        sorular: [
          {
            s: 'Pastacı Zeynep bir pastayı 8 eşit dilime böldü. Bu dilimlerden 5 tanesi satıldı. Satılan pasta miktarını kesir olarak yazınız ve bu kesrin basit mi bileşik mi olduğunu belirtiniz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Tanıma/resim/pasta-dilimleri.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Bütün 8 eşit dilime bölündüğü için payda 8\'dir. 5 dilim satıldığı için pay 5\'tir: 5/8. Pay paydadan küçük olduğu için basit kesirdir.',
            cevap: '5/8, basit kesir',
          },
          {
            s: 'Bir çikolata tableti 12 eşit kareye bölünmüştür. Ali bu tabletin 5 karesini, kardeşi ise 4 karesini yemiştir. İkisinin birlikte yediği çikolatayı kesir olarak yazınız ve geriye kalan kısmı da kesirle gösteriniz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Tanıma/resim/cikolata-kare.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Yenen kare sayısı: 5 + 4 = 9. Payda 12 olduğu için yenen kısım 9/12\'dir. Kalan kareler: 12 − 9 = 3, yani 3/12.',
            cevap: 'Yenen 9/12, kalan 3/12',
          },
          {
            s: 'Zeynep aynı büyüklükteki iki pastayı da 4\'er eşit dilime böldü. Birinci pastanın tamamı, ikinci pastanın ise 3 dilimi satıldı. Satılan pasta miktarını önce bileşik kesir, sonra tam sayılı kesir olarak yazınız.',
            yer: 24,
            cozum: 'Satılan dilim sayısı: 4 + 3 = 7. Her pasta 4 dilim olduğu için payda 4\'tür: 7/4. Tam sayılı kesre çevirelim: 7 : 4 işleminde bölüm 1, kalan 3\'tür, yani 1 tam 3/4.',
            cevap: '7/4 = 1 tam 3/4',
          },
          {
            s: 'Bir manav, karpuzu düzensiz ve farklı büyüklükte 6 parçaya ayırdı; bunlardan 2 parçasını sattı. Bir müşteri "satılan miktar 2/6\'dır" dedi. Müşterinin söylediği doğru mudur? Cevabınızı gerekçesiyle birlikte yazınız.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kesirleri Tanıma/resim/karpuz-esitsiz.png',
            gorselGen: '22mm',
            yer: 24,
            cozum: 'Kesir yazabilmek için parçaların EŞİT olması gerekir. Karpuz düzensiz ve farklı büyüklükte parçalara ayrıldığı için burada kesir kullanılamaz. Müşteri yanılmıştır.',
            cevap: 'Doğru değildir; parçalar eşit olmadığı için kesir yazılamaz',
          },
        ],
      },
    ],
  ],
};
