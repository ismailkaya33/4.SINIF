// Maddenin hâlleri: katı, sıvı, gaz. Kazanım F.4.4.3 — DOĞRULANMALI. Yıllık plan: 18. hafta (tarih doğrulanmalı).
// RESİM uc-kap.png: Yan yana üç kap: birinde buz küpleri, birinde su, birinin ağzından buhar çıkıyor.
// RESİM balon-sisme.png: Şişirilmiş bir balon ve yanında sönük bir balon.
// RESİM bardak-bosaltma.png: Uzun ince bir bardaktan kısa geniş bir bardağa su boşaltılıyor.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Fen',
  konu: 'Maddenin Hâlleri',
  baslik: 'Maddenin Hâlleri: Katı, Sıvı, Gaz',
  sayfalar: [
    [
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Üç hâlin karşılaştırma tablosu',
        yonerge: 'Tabloda maddenin üç hâli karşılaştırılmaktadır. Boş kutuları "vardır" ya da "yoktur" yazarak ve tanecik düzenini anlatarak tamamla. İlk sütun örnek olarak doldurulmuştur.',
        ortala: true,
        basliklar: ['Özellik', 'Katı', 'Sıvı', 'Gaz'],
        genislik: ['28%', '24%', '24%', '24%'],
        satirlar: [
          ['Belirli şekli', 'Vardır', '[Yoktur]', '[Yoktur]'],
          ['Belirli hacmi', 'Vardır', '[Vardır]', '[Yoktur]'],
          ['Tanecikler arası uzaklık', 'Çok az', '[Orta]', '[Çok fazla]'],
          ['Örnek', 'Buz', '[Su]', '[Su buharı]'],
        ],
      },
      {
        tur: 'sema',
        baslik: 'Hangi hâlde olduğunu bulma adımları',
        yonerge: 'Elindeki maddenin hangi hâlde olduğunu anlamak için aşağıdaki soruları sırayla sor. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Maddenin kendine ait belirli bir şekli var mı? Varsa katıdır.',
          'Şekli kabına göre değişiyor ama miktarı aynı kalıyor mu? Kalıyorsa sıvıdır.',
          '[Hem şekli hem miktarı belirsizse ve kabın her yerine yayılıyorsa gazdır.]',
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Maddeleri hâllerine göre ayır',
        yonerge: 'Aşağıdaki maddeleri doğru sütuna yaz.',
        gruplar: [
          { ad: 'Katı', uyeler: ['buz', 'demir çivi', 'tuz tanesi', 'cam bardak'] },
          { ad: 'Sıvı', uyeler: ['süt', 'zeytinyağı', 'sirke'] },
          { ad: 'Gaz', uyeler: ['hava', 'su buharı', 'doğal gaz'] },
        ],
      },
    ],
    [
      {
        tur: 'yaz',
        baslik: 'Gözlemi açıkla',
        yonerge: 'Aşağıdaki gözlemleri okuyup sorulara tam cümlelerle cevap yaz.',
        sorular: [
          { s: 'Elif 250 mililitre suyu uzun ince bir bardaktan kısa geniş bir bardağa boşalttı. Suyun yüksekliği azaldı. Elif\'in suyunun miktarı azalmış mıdır? Cevabını nedeniyle birlikte yaz.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Maddenin Hâlleri/resim/bardak-bosaltma.png',
            gorselGen: '22mm',
            satir: 3,
            cevap: 'Hayır, azalmamıştır. Sıvılar bulundukları kabın şeklini alır ama hacimleri değişmez. Su yine 250 mililitredir.' },
          { s: 'Bir balona hava üflenip ağzı bağlanıyor. Balonun her yeri şişiyor. Bu gözlem gazların hangi özelliğini gösterir? Açıklayarak yaz.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Maddenin Hâlleri/resim/balon-sisme.png',
            gorselGen: '22mm',
            satir: 3,
            cevap: 'Gazların belirli bir şekli ve hacmi yoktur; bulundukları kabın her yerine yayılırlar. Bu yüzden balonun tamamı şişer.' },
          { s: 'Buz, su ve su buharı aynı madde midir, farklı maddeler midir? Cevabını nedeniyle birlikte yaz.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Maddenin Hâlleri/resim/uc-kap.png',
            gorselGen: '22mm',
            satir: 3,
            cevap: 'Üçü de aynı maddedir: su. Yalnız hâlleri farklıdır. Hâl değişiminde maddenin kendisi değişmez.' },
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Cümleleri oku; doğru olanların yanına D, yanlış olanların yanına Y yaz.',
        maddeler: [
          ['Katı maddeler bulundukları kabın şeklini alır.', false],
          ['Sıvı maddelerin belirli bir hacmi vardır.', true],
          ['Gazlar bulundukları kabın tamamını doldurur.', true],
          ['Taneciklerin birbirine en uzak olduğu hâl katı hâldir.', false],
          ['Tuz toz hâlinde olduğu için sıvıdır.', false],
          ['Su buharı suyun gaz hâlidir.', true],
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Yalnız katılardan geçerek çıkışa ulaş',
        yonerge: 'Kutularda maddeler yazılıdır. Yalnız KATI olan maddelerin bulunduğu kutulardan geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş.',
        sutun: 4,
        satir: 3,
        dogru: ['Buz küpü', 'Tahta kaşık', 'Demir çivi', 'Kum tanesi', 'Cam bardak', 'Şeker tanesi'],
        yanlis: ['Süt', 'Zeytinyağı', 'Hava', 'Su buharı', 'Sirke', 'Doğal gaz'],
      },
    ],
  ],
};
