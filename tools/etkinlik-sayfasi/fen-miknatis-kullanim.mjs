// F.4.3.2.3. Mıknatısların günlük yaşamdaki kullanım alanlarına örnekler verir.
// F.4.3.2.4. Mıknatısların yeni kullanım alanları konusunda fikirlerini açıklar.
// Yıllık plan: 16. hafta (4–8 Ocak), 3. Ünite: Kuvvetin Etkileri.
// Yeni tasarım denemesi (öğretmenin kararı 2026-12-22): büyük punto, kavram haritası + sütun grafiği, açıklayıcı sorular.
// RESİM hurda-vinci.png: Ucunda yuvarlak mıknatıs olan vinç kolu, mıknatısa yapışmış hurda demirler havada.
// RESİM uc-arac.png: Yan yana pusula, yuvarlak hoparlör ve tahta kalemi.
// İstem ve kurallar: docs/codex-brif-hafta16-soru-resimleri.md
export default {
  ders: 'Fen',
  konu: 'Mıknatısların Kullanım Alanları',
  baslik: 'Mıknatıslar Günlük Hayatımızda',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Mıknatıslar nerelerde kullanılır?',
        yonerge: 'Aşağıdaki kavram haritası, mıknatısların hangi alanlarda kullanıldığını ve her alanda hangi araçların içinde bulunduğunu gösteriyor. Kesik çizgili boş kutuları, derste konuştuklarımızı hatırlayarak kendin doldur.',
        merkez: 'Mıknatısların kullanım alanları',
        dallar: [
          { ad: 'Evde', alt: ['Buzdolabı kapağı', '[Hoparlör]'] },
          { ad: 'Okulda', alt: ['Yazı tahtası mıknatısı', 'Kalem kutusu kilidi'] },
          { ad: '[Sanayide]', alt: ['Hurda taşıyan vinç', 'Elektrik motoru'] },
          { ad: 'Sağlıkta', alt: ['MR görüntüleme cihazı', '[İşitme cihazı]'] },
        ],
      },
      {
        tur: 'eslestir',
        baslik: 'Araç ile mıknatısın görevini eşleştir',
        yonerge: 'Soldaki sütunda günlük hayatta kullandığımız araçlar, sağdaki sütunda ise mıknatısın o araçta yaptığı iş yazılıdır. Her aracın karşısındaki kutuya, ona uyan açıklamanın harfini yaz.',
        ciftler: [
          ['Pusula', 'İğnesi Dünya\'nın çekimiyle hep kuzeyi gösterir.'],
          ['Hurda vinci', 'Ağır demir parçalarını çekip kaldırır, bırakınca düşürür.'],
          ['Hoparlör', 'Titreşerek sesin duyulmasını sağlar.'],
          ['Buzdolabı kapağı', 'Kapağın sıkıca kapalı kalmasını sağlar.'],
        ],
        fazla: ['Suyu ısıtarak buhara dönüştürür.'],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Aşağıdaki cümlelerin her biri mıknatısların kullanımıyla ilgilidir. Cümleyi dikkatle okuduktan sonra doğru olduğunu düşünüyorsan kutuya D, yanlış olduğunu düşünüyorsan Y yaz.',
        maddeler: [
          ['Hurda sahalarında kullanılan vinçler, demir parçalarını mıknatıs sayesinde çeker.', true],
          ['Mıknatıs, tahta ve plastikten yapılmış bütün eşyaları da kendine çeker.', false],
          ['Pusulanın iğnesi bir mıknatıstır; bu yüzden yönümüzü bulmamıza yardım eder.', true],
          ['Kulaklık ve hoparlörlerin içinde mıknatıs bulunur.', true],
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Mıknatıslı araçlardan geç',
        yonerge: 'Kutuların bir kısmında mıknatıs bulunan araçlar, bir kısmında ise mıknatıs bulunmayan eşyalar yazılıdır. Yalnız mıknatıs bulunan araçlardan geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş.',
        sutun: 4,
        satir: 3,
        dogru: ['Hoparlör', 'Pusula', 'Hurda vinci', 'Kulaklık', 'MR cihazı', 'Elektrik motoru'],
        yanlis: ['Tahta cetvel', 'Cam bardak', 'Plastik tarak', 'Kâğıt defter', 'Lastik silgi', 'Ahşap kaşık'],
      },
    ],
    [
      {
        tur: 'grafik',
        baslik: 'Sınıf araştırmamızın grafiği',
        yonerge: 'Sınıfımızdaki 24 öğrenci, evlerinde mıknatıs bulunan eşyaları aradı ve bulduklarını sınıfta saydı. Grafik, her eşyayı kaç öğrencinin evinde bulduğunu gösteriyor; grafiği inceledikten sonra alttaki soruları cevapla.',
        eksen: 'Öğrenci sayısı',
        adim: 4,
        yuk: 26,
        veri: [['Buzdolabı kapağı', 24], ['Dolap mıknatısı', 18], ['Hoparlör', 12], ['Oyuncak', 9], ['Pusula', 4]],
      },
      {
        tur: 'yaz',
        baslik: 'Grafiği okuyalım',
        yonerge: 'Grafiğe bakarak cevapla; cevabında grafikteki sayıyı da belirt.',
        sorular: [
          { s: 'Grafikte en çok bulunan eşya ile en az bulunan eşya hangileridir? Bu iki eşyayı bulan öğrenci sayıları arasındaki fark kaçtır?', satir: 2, cevap: 'En çok buzdolabı kapağı (24), en az pusula (4) bulundu. Aradaki fark 24 − 4 = 20 öğrencidir.' },
          { s: 'Hoparlörü evinde bulan öğrenci sayısı, oyuncağı bulan öğrenci sayısından kaç fazladır? Bu iki eşyanın içinde mıknatısın ne işe yaradığını da yaz.', satir: 2, cevap: '12 − 9 = 3 öğrenci fazladır. Hoparlörde mıknatıs titreşerek ses üretir, oyuncaklarda ise parçaları birbirine tutturur.' },
        ],
      },
      {
        tur: 'coktan',
        baslik: 'Doğru seçeneği işaretle',
        yonerge: 'Soruları okuduktan sonra doğru olduğunu düşündüğün seçeneği işaretle.',
        sorular: [
          {
            s: 'Bir hurda sahasında çalışan vinç, demir parçalarını havaya kaldırdıktan sonra istediği yere bırakabilmektedir. Vincin ucundaki mıknatısın bu işi yapabilmesi için hangi özelliğe sahip olması gerekir?',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Mıknatısların Kullanım Alanları/resim/hurda-vinci.png',
            gorselGen: '26mm',
            sec: ['Çekme gücünün istenildiğinde kesilebilmesi', 'Renginin koyu olması', 'Ağırlığının çok az olması'],
            d: 0,
            alt: true,
          },
          {
            s: 'Aşağıdaki araçlardan hangisinin çalışması mıknatısın çekme özelliğiyle doğrudan ilgili değildir?',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Mıknatısların Kullanım Alanları/resim/uc-arac.png',
            gorselGen: '26mm',
            sec: ['Pusula', 'Hoparlör', 'Tahta kalemi'],
            d: 2,
          },
        ],
      },
      {
        tur: 'yaz',
        genis: true,
        baslik: 'Kendi fikrini yaz',
        yonerge: 'Mıknatısların bugün kullanılmadığı ama kullanılırsa işimizi kolaylaştıracağını düşündüğün bir yer hayal et. Fikrini yazarken mıknatısın orada hangi işi yapacağını ve kime yararı olacağını da açıkla.',
        sorular: [
          { s: 'Mıknatısı yeni bir yerde kullanmak isteseydin nerede kullanırdın? Mıknatıs orada hangi işi yapardı ve bu kime yarar sağlardı?', satir: 5, cevap: 'Öğrencinin fikrine göre değişir. Örnek: Okul çantasının kapağına mıknatıs konursa çanta tek hareketle kapanır; bu da acelesi olan öğrencilerin işini kolaylaştırır.' },
        ],
      },
    ],
  ],
};
