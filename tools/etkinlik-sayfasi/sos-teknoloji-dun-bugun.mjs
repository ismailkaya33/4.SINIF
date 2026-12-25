// Teknolojik ürünlerin geçmişteki ve bugünkü kullanımlarını karşılaştırma.
// Kazanım SB.4.4.2 — öğretmence onaylandı (2026-12-25). Yıllık plan: 18. hafta (tarih doğrulanmalı).
// Portal karşılığı: Sosyal/teknolojidunbugun.html (Zaman Makinesi Müzesi).
// ÖRNEK AYRIMI: Portal haberleşme ve ev aletlerini (daktilo, mektup, plak, ansiklopedi, tel dolap,
// leğen-tokaç, çevirmeli telefon) kullanıyor; bu kâğıt aydınlatma, ısınma, ulaşım, tarım, su ve
// pişirme alanlarını alır. Kâğıdın kavram haritası KURAL değil, DEĞİŞİMİN MANTIĞI üzerine kuruldu;
// böylece tablo, şifre ve boşluk bloklarının cevaplarını sızdırmaz.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Sosyal',
  konu: 'Teknolojinin Dünü ve Bugünü',
  baslik: 'Teknolojik Ürünler: Dünü ve Bugünü',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Değişen ne, değişmeyen ne?',
        yonerge: 'Teknoloji değişirken bazı şeyler aynı kalır. Kesik çizgili kutulara uygun birer açıklama yaz.',
        merkez: 'TEKNOLOJİK DEĞİŞİM',
        dallar: [
          { ad: 'Değişen', alt: ['Kullanılan araç ve ürün', '[İşin hızı ve kolaylığı]'] },
          { ad: 'Değişmeyen', alt: ['[İnsanın ihtiyacı]', 'Yüzyıllar boyu sürer'] },
          { ad: 'Sonuç', alt: ['Aynı iş daha kısa sürede biter', '[İnsanların yaşam biçimi de değişir]'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Dün ve bugün',
        yonerge: 'Her satırda geçmişte kullanılan bir ürün var. Bugünkü karşılığını ve ikisinin karşıladığı ortak ihtiyacı yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Geçmişte', 'Bugün', 'Karşıladığı ortak ihtiyaç'],
        genislik: ['30%', '30%', '40%'],
        satirlar: [
          ['Gaz lambası', 'Elektrik ampulü', 'Aydınlanmak'],
          ['Odun sobası', '[Kombi, kalorifer]', '[Isınmak]'],
          ['At arabası', '[Otomobil, otobüs]', '[Bir yerden bir yere gitmek]'],
          ['Orak ve tırpan', '[Biçerdöver]', '[Ekini biçmek, hasat yapmak]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'DÜN',
        sorular: [
          { s: 'Filmli fotoğraf makinesinin yerini bugün çoğunlukla ne almıştır?', sec: ['Dürbün', 'Telefon kamerası', 'Projeksiyon'], d: 1 },
          { s: 'Geçmişte suyu kuyudan kovayla çeken insanlar bugün bu işi nasıl yapıyor?', sec: ['Musluk ve su pompasıyla', 'Yine kovayla', 'Hiç su kullanmayarak'], d: 0 },
          { s: 'Abaküsle yapılan işi bugün hangi araç yapıyor?', sec: ['Terazi', 'Pusula', 'Hesap makinesi'], d: 2 },
        ],
      },
    ],
    [
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Ürünleri ayır',
        yonerge: 'Aşağıdaki ürünleri doğru sütuna yaz.',
        gruplar: [
          { ad: 'Geçmişte çok kullanılırdı', uyeler: ['mum', 'kağnı', 'el değirmeni', 'körüklü ocak', 'taş fırın'] },
          { ad: 'Bugün çok kullanılıyor', uyeler: ['pilli el feneri', 'römorklu traktör', 'elektrikli öğütücü', 'ankastre ocak', 'elektrikli fırın'] },
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Cümleleri oku; doğru olanların yanına D, yanlış olanların yanına Y yaz.',
        maddeler: [
          ['Bir köyde kağnı yerine traktör kullanılması, hasadın daha kısa sürede bitmesini sağlar.', true],
          ['Mum yerine ampul kullanılması, aydınlanma ihtiyacını ortadan kaldırmıştır.', false],
          ['Aynı ihtiyacı karşılayan ürünler zaman içinde birbirinin yerini alabilir.', true],
          ['Bir ürünün yenisi çıkınca eskisi her zaman daha kullanışlı hâle gelir.', false],
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Cümleleri tamamla',
        yonerge: 'Aşağıdaki cümleleri kutudaki sözcüklerle tamamla. Her sözcük bir kez kullanılır.',
        kutu: ['zaman', 'değişmez', 'kolaylaştırmak', 'ihtiyaçtan'],
        maddeler: [
          'İnsanlar yeni araçları, işlerini [kolaylaştırmak] için geliştirir.',
          'Her teknolojik buluş bir [ihtiyaçtan] doğar.',
          'Araçlar [zaman] içinde gelişir ve yenilenir.',
          'Araç yenilense de karşıladığı ihtiyaç çoğu kez [değişmez].',
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Bir köyde ekmek eskiden taş fırında, bugün elektrikli fırında pişiriliyor. Bu değişimin iki etkisini yaz.', satir: 2,
            cevap: 'İş daha hızlı ve kolay olur; daha az odun ve emek gerekir. Ayrıca her evde pişirilebildiği için komşuların fırın başında buluşması azalır.' },
          { s: 'Evinde bulunan bir teknolojik ürün seç. Bu ürün yokken insanlar aynı işi nasıl yapıyordu? Yaz.', satir: 2,
            cevap: 'Örnek: Elektrikli ütü yokken giysiler, içine kor konan kömürlü ütüyle ütülenirdi.' },
        ],
      },
    ],
  ],
};
