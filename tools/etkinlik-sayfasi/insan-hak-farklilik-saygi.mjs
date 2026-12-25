// Farklılıklara saygı ve kapsayıcı davranış.
// Kazanım Y.4.3.1 — DOĞRULANMALI (portal etkinliğinden alındı).
// Portal karşılığı: Insanhaklari/farkliliklarasaygi.html (Renk Renk Sınıfımız).
// ÖRNEK AYRIMI: Portal dış özellik / sevilen uğraş / konuşma biçimi ayrımını ve pano görevi
// düzenlemesini kullanıyor. Bu kâğıt yeni gelen arkadaş, beslenme farkı, doğum yeri, gözlük,
// işitme cihazı ve el kullanımı örnekleriyle gidiyor.
// KVKK: Gerçek öğrenci, okul ya da aile bilgisi geçmez; adlar kurgudur. Sağlık durumu
// örnekleri genel ve kurgusaldır, hiçbir öğrenciye işaret etmez.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Insanhaklari',
  konu: 'Farklılıklara Saygı',
  baslik: 'Farklıyız, Birlikteyiz',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Farklılık karşısında ne yaparız?',
        yonerge: 'Kesik çizgili kutulara uygun birer davranış yaz.',
        merkez: 'FARKLILIKLARA SAYGI',
        dallar: [
          { ad: 'Tanırız', alt: ['Merak eder, sorar, dinleriz', '[Farklılığı eksiklik saymayız]'] },
          { ad: 'Değer veririz', alt: ['Herkesi olduğu gibi kabul ederiz', '[Kırıcı söz ve lakaptan kaçınırız]'] },
          { ad: 'Katılım sağlarız', alt: ['Engeli azaltacak düzenleme yaparız', '[Görevleri herkese uygun dağıtırız]'] },
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Davranışları ayır',
        yonerge: 'Aşağıdaki davranışları doğru sütuna yaz.',
        gruplar: [
          { ad: 'Saygılı davranış', uyeler: ['yeni gelen arkadaşa sınıfı gezdirmek', 'farklı bir yemeği merak edip sormak', 'oyun kurarken herkese görev vermek', 'anlamadığı sözcüğü nazikçe sormak'] },
          { ad: 'Saygısız davranış', uyeler: ['konuşma biçimini taklit etmek', 'gözlüğü yüzünden lakap takmak', 'oyuna almamak için bahane üretmek', 'ailesinin işiyle alay etmek'] },
        ],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['İnsanların ilgi alanlarının farklı olması doğaldır.', true],
          ['Bir arkadaşımızı tanımadan onun hakkında karar vermek doğrudur.', false],
          ['Bir kişinin dış görünüşü, onun nasıl biri olduğunu gösterir.', false],
          ['Farklılıklarımızı konuşmak birbirimizi daha iyi tanımamızı sağlar.', true],
        ],
      },
    ],
    [
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Durumu düzelt',
        yonerge: 'Her durumda yanlış olan davranışı ve yerine yapılması gerekeni yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Durum', 'Yanlış olan', 'Yerine yapılacak'],
        genislik: ['40%', '26%', '34%'],
        satirlar: [
          ['Arkadaşı farklı bir ilde doğduğu için ona gülüyorlar.', 'Alay etmek', 'Doğduğu yeri merak edip sormak'],
          ['İşitme cihazı takan arkadaş oyuna çağrılmıyor.', '[Dışlamak]', '[Oyuna çağırmak, kuralı yüzüne bakarak anlatmak]'],
          ['Sol eliyle yazan arkadaşa "yanlış yazıyorsun" deniyor.', '[Haksız yere eleştirmek]', '[Sol elle yazmanın da doğal olduğunu söylemek]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'SAYGI',
        sorular: [
          { s: 'Sınıfa başka bir şehirden yeni bir arkadaş geldi. İlk yapılacak en doğru davranış hangisidir?', sec: ['Kendini tanıtıp ona sınıfı anlatmak', 'Konuşmasını düzeltmeye çalışmak', 'Alışana kadar onunla konuşmamak'], d: 0 },
          { s: 'Bir arkadaşın beslenme çantasında hiç tanımadığın bir yiyecek var. Ne yaparsın?', sec: ['Yüzümü buruştururum', 'Merak edip ne olduğunu sorarım', 'Arkadaşlarıma söyleyip gülerim'], d: 1 },
          { s: 'Takım oyununda bir arkadaş koşmakta zorlanıyor. Adil çözüm hangisidir?', sec: ['Oyundan çıkarmak', 'Hep kaleci yapmak', 'Ona sorup birlikte uygun bir görev belirlemek'], d: 2 },
          { s: 'Farklılıklarımız için en doğru cümle hangisidir?', sec: ['Giderilmesi gereken bir eksikliktir', 'Sınıfı zenginleştiren bir durumdur', 'Konuşulmaması gereken bir konudur'], d: 1 },
          { s: 'Bir arkadaşına lakap takıldığını gördün. Ne yaparsın?', sec: ['Ben de aynı lakabı kullanırım', 'Hiç karışmam', 'Bunun kırıcı olduğunu söyler, gerekirse öğretmene haber veririm'], d: 2 },
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Sınıfında herkesin katılabilmesi için yapılabilecek bir düzenleme yaz. Kimin hangi ihtiyacını gözettiğini de belirt.', satir: 2,
            cevap: 'Örnek: Sınıf oyunlarında takımları adla değil kura ile kurmak. Böylece hep aynı arkadaşlar en son seçilmez; herkes oyuna eşit biçimde katılır.' },
        ],
      },
    ],
  ],
};
