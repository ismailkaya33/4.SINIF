// T.4.3.18. Okuduğu metinle ilgili soruları cevaplar. (5N 1K)
// Türkçe Avcı s. 129–134 "5N 1K" — 17. hafta (11–15 Ocak).
// Metinler bu kâğıt için özgün yazılmıştır; kitaptan alıntı yoktur.
// RESİM gazete-muhabiri.png: Elinde not defteri ve kalemle not alan bir çocuk muhabir, yanında okul gazetesi tomarı.
export default {
  ders: 'Turkce',
  konu: '5N 1K',
  baslik: 'Haber Masası: 5N 1K',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Bir metni sorgularken izlediğim yol',
        yonerge: 'Aşağıdaki akış şeması, bir metni 5N 1K soruları ile incelerken izlediğimiz adımları gösteriyor. Kesik çizgili boş kutuları kendin doldur.',
        yon: 'saga',
        adimlar: ['Metni baştan sona okurum', '[Altı soruyu sorarım]', 'Cevapları metinde işaretlerim', '[Metinde olmayana "yok" derim]'],
      },
      {
        tur: 'metin',
        baslik: 'Okuma metni',
        genis: true,
        metin: [
          'KÜTÜPHANEYE GİDEN OTOBÜS',
          'Geçen perşembe sabahı Yeşiltepe ilkokulunun bahçesine turuncu bir otobüs geldi. Otobüsün içi baştan sona raflarla kaplıydı; raflarda yüzlerce kitap diziliydi. Gezici kütüphane adı verilen bu otobüs, kitapçısı ve kütüphanesi olmayan köylere kitap ulaştırmak için yola çıkmıştı.',
          'Öğrenciler sırayla otobüse binip istedikleri kitabı seçti. Kütüphaneci, seçilen her kitabı bir deftere not etti ve kitapların iki hafta sonra geri getirileceğini söyledi. Otobüs öğleden sonra yandaki köyün okuluna gitmek üzere bahçeden ayrıldı.',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Haberin 5N 1K tablosu',
        yonerge: 'Yukarıdaki metni yeniden oku. Tablodaki boş hücreleri, metinde yazanlara göre doldur. Cevabı metinde bulunmayan satıra "metinde yazmıyor" yaz.',
        basliklar: ['Soru', 'Metindeki cevap'],
        genislik: [28, 72],
        satirlar: [
          ['Ne oldu?', '[Okul bahçesine gezici kütüphane otobüsü geldi.]'],
          ['Kim geldi?', 'Gezici kütüphane otobüsü ve kütüphaneci'],
          ['Nerede oldu?', '[Yeşiltepe ilkokulunun bahçesinde]'],
          ['Ne zaman oldu?', '[Geçen perşembe sabahı]'],
          ['Neden geldi?', '[Kitapçısı ve kütüphanesi olmayan köylere kitap ulaştırmak için]'],
          ['Kaç öğrenci kitap aldı?', '[Metinde yazmıyor]'],
        ],
      },
      {
        tur: 'eslestir',
        genis: true,
        baslik: 'Soru sözcüğü, aradığı bilgi',
        yonerge: 'Soldaki sütunda soru sözcükleri, sağdaki sütunda bu sözcüklerin metinde aradığı bilgiler yazılıdır. Her sorunun karşısındaki kutuya, aradığı bilginin harfini yaz.',
        ciftler: [
          ['Kim?', 'Olayı yaşayan ya da yapan kişiyi'],
          ['Nerede?', 'Olayın geçtiği yeri'],
          ['Ne zaman?', 'Olayın olduğu zamanı'],
          ['Neden?', 'Olayın sebebini'],
          ['Nasıl?', 'Olayın oluş biçimini'],
        ],
      },
    ],
    [
      {
        tur: 'yaz',
        baslik: 'Metni sorgulayalım',
        yonerge: 'Soruları yukarıdaki metne göre cevapla. Cevabını yazarken metindeki bilgileri kullan, kendinden bilgi ekleme.',
        gorsel: 'Baski/_Kaynaklar/Türkçe/5N 1K/resim/gazete-muhabiri.png',
        gorselGen: '26mm',
        sorular: [
          {
            s: 'Kütüphaneci, öğrencilerin seçtiği kitapları nasıl kayıt altına aldı? Bunu neden yapmış olabilir? İki cümleyle açıkla.',
            satir: 3,
            cevap: 'Seçilen her kitabı bir deftere not etti. Kitapların iki hafta sonra geri getirilip getirilmediğini izleyebilmek için böyle yapmış olabilir.',
          },
          {
            s: 'Metinde cevabı bulunmayan bir soru yaz ve bu sorunun cevabının neden metinde olmadığını açıkla.',
            satir: 3,
            cevap: 'Örnek: "Otobüste kaç kitap vardı?" Metinde yalnız "yüzlerce kitap" deniyor, kesin sayı yazmıyor; bu yüzden cevabı metinden bulunamaz.',
          },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Muhabirin gizli sözcüğü',
        yonerge: 'Her soruda doğru seçeneği işaretle, sonra doğru seçeneklerin harflerini sırayla kutulara yazarak gizli sözcüğü bul.',
        kelime: 'SORU',
        sorular: [
          { s: '"Nasıl?" sorusu bir metinde neyi arar?', sec: ['Olayın oluş biçimini', 'Olayın geçtiği yeri', 'Olayı yaşayan kişiyi'], d: 0 },
          { s: '"Yağmur yağdığı için maç ertelendi." cümlesi hangi sorunun cevabını verir?', sec: ['Nerede?', 'Ne zaman?', 'Neden?'], d: 2 },
          { s: 'Bir metinde bir sorunun cevabı yazmıyorsa ne yaparız?', sec: ['Aklımıza geleni yazarız', 'Arkadaşımıza sorarız', 'Cevabın metinde olmadığını söyleriz'], d: 2 },
          { s: 'Bir haberde "kim" sorusunun cevabı aşağıdakilerden hangisi olabilir?', sec: ['Dün akşam', 'Okul bahçesinde', 'Dördüncü sınıf öğrencileri'], d: 2 },
        ],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Aşağıdaki cümleleri oku. Doğru olanların başına D, yanlış olanların başına Y yaz.',
        maddeler: [
          ['5N 1K soruları ne, nerede, ne zaman, neden, nasıl ve kim sorularıdır.', true],
          ['Bir metinde altı sorunun da cevabı bulunmak zorundadır.', false],
          ['"Ne zaman?" sorusunun cevabı zaman bildiren sözcüklerdir.', true],
          ['Metinde yazmayan bir bilgiyi uydurup cevap olarak yazabiliriz.', false],
          ['Bir haberi yazarken bu altı soruyu kendimize sorarsak haberimiz eksiksiz olur.', true],
        ],
      },
    ],
  ],
};
