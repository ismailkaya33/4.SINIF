// Eşitlik ve adalet kavramlarını ayırt etme.
// Kazanım Y.4.3.2 — DOĞRULANMALI (portal etkinliğinden alındı).
// Portal karşılığı: Insanhaklari/adaletesitlik.html (Adalet Terazisi).
// ÖRNEK AYRIMI: Portal sandalye-tahta senaryosunu, rampayı, büyük puntolu kitabı, Türkçe desteğini,
// aynı ders kitabını, aynı top süresini, aynı soruları, alçılı kol nöbetini ve aynı saatte
// teneffüsü kullanıyor. Bu kâğıt yemekhane, kütüphane, sınıf panosu ve okuma saati örnekleriyle
// gidiyor; bu örnekler portalda yok.
// KVKK ve hassasiyet: Gerçek öğrenci, okul ya da öğretmen adı geçmez. Sağlık örneği olarak
// belirli bir hastalık değil, yaygın bir besin duyarlılığı kullanıldı; hiçbir öğrenciye işaret
// etmez. "Sesi duymayan", "boyu kısa olan" gibi damgalayıcı kalıplar kullanılmaz.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Insanhaklari',
  konu: 'Adalet ve Eşitlik',
  baslik: 'Eşitlik mi, Adalet mi?',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'İki kavramı ayır',
        yonerge: 'Eşitlik ve adalet aynı şey değildir. Kesik çizgili kutulara kendi örneğini yaz.',
        merkez: 'EŞİTLİK VE ADALET',
        dallar: [
          { ad: 'Eşitlik', alt: ['Herkese aynısı verilir', '[Örnek: herkese aynı süre]'] },
          { ad: 'Adalet', alt: ['Herkes aynı imkâna kavuşur', '[Örnek: ihtiyaca göre destek]'] },
          { ad: 'Ortak yanı', alt: ['İkisi de hakları gözetmek içindir', '[Amaç: kimse geride kalmasın]'] },
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Davranışları ayır',
        yonerge: 'Aşağıdaki davranışları doğru sütuna yaz.',
        gruplar: [
          { ad: 'Herkese aynı davranılıyor', uyeler: ['aynı not sistemiyle değerlendirilmek', 'aynı sıra düzenine uymak', 'aynı okul kıyafetini giymek', 'aynı ödevi almak'] },
          { ad: 'İhtiyaca göre davranılıyor', uyeler: ['işitmekte zorlanan arkadaşa yazılı yönerge vermek', 'rafa yetişemeyene basamak koymak', 'yeni gelene arkadaş eşlik ettirmek', 'okulu uzak olana servis ayarlamak'] },
        ],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Eşitlik sağlandığında adalet de kendiliğinden sağlanmış olur.', false],
          ['Bir kurala herkesin uyması, o kuralın adil olduğunu kanıtlar.', false],
          ['Farklı ihtiyaçları olan kişilere farklı destek vermek ayrımcılık değildir.', true],
          ['Haklarımızı kullanırken başkalarının hakkını da gözetiriz.', true],
        ],
      },
    ],
    [
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Durumu incele',
        yonerge: 'Her durumun eşitlik mi adalet mi olduğunu ve nedenini yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Durum', 'Eşitlik mi, adalet mi?', 'Neden'],
        genislik: ['44%', '22%', '34%'],
        satirlar: [
          ['Yemekhanede herkese aynı büyüklükte tabak veriliyor.', 'Eşitlik', 'Verilen şey herkes için aynı'],
          ['Süt dokunan bir öğrenciye süt yerine başka bir içecek veriliyor.', '[Adalet]', '[Beslenme ihtiyacı gözetiliyor]'],
          ['Kütüphanede herkese aynı sürede kitap ödünç veriliyor.', '[Eşitlik]', '[Kural herkese aynı]'],
          ['Sınıf panosu, herkesin görebileceği yüksekliğe indiriliyor.', '[Adalet]', '[Boy farkı gözetiliyor]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'HAK',
        sorular: [
          { s: 'Bir yarışmada koşu parkuru herkes için aynı uzunlukta. Bu neyin örneğidir?', sec: ['Eşitliğin', 'Haksızlığın', 'Ayrımcılığın'], d: 0 },
          { s: 'İki arkadaş aynı işi yaptığı hâlde yalnız biri ödüllendiriliyor. Bu durum nedir?', sec: ['Eşitlik', 'Adalet', 'Haksızlık'], d: 2 },
          { s: 'Adalet sağlanırken kişilere verilen şey için ne söylenebilir?', sec: ['Her zaman aynı olmalıdır', 'Hiç verilmemelidir', 'İhtiyaca göre değişebilir'], d: 2 },
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Bir sınıfta kitap okuma saatinde herkese aynı kitap veriliyor. Ancak bir arkadaş henüz akıcı okuyamıyor. Burada eşitlik var mıdır, adalet var mıdır? Nedenini yaz.', satir: 2,
            cevap: 'Eşitlik vardır çünkü herkese aynı kitap verilmiştir. Ama adalet yoktur; akıcı okuyamayan arkadaş kitabı anlayamaz. Ona düzeyine uygun bir kitap ya da okuma desteği verilmelidir.' },
          { s: 'Eşitliğin sağlandığı ama adaletin sağlanmadığı başka bir durum düşün ve yaz.', satir: 2,
            cevap: 'Örnek: Sınıf gezisine herkesten aynı ücret isteniyor; ücreti karşılayamayan arkadaş gezide yer alamıyor. Eşitlik vardır ama adalet yoktur; onun da katılabilmesi için bir destek sağlanmalıdır.' },
        ],
      },
    ],
  ],
};
