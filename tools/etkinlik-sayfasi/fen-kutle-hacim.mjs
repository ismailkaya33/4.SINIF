// F.4.4.2.1. Farklı maddelerin kütle ve hacimlerini ölçerek karşılaştırır.
// F.4.4.2.2. Ölçülebilir özelliklerini kullanarak maddeyi tanımlar.
// Yıllık plan: 17. hafta (11–15 Ocak), 4. Ünite: Maddenin Özellikleri.
// RESİM esit-kollu-terazi.png: Eşit kollu terazi; sol kefede bir taş, sağ kefede üst üste konmuş gram ağırlıkları.
// RESİM dereceli-silindir.png: İçinde su olan dereceli silindir ve yanında suya bırakılacak küçük bir taş.
export default {
  ders: 'Fen',
  konu: 'Kütle ve Hacim Ölçme',
  baslik: 'Ölçüm Laboratuvarı: Kütle ve Hacim',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Maddenin ölçülebilir özellikleri',
        yonerge: 'Aşağıdaki kavram haritası, maddenin ölçülebilen özelliklerini, bu özellikleri ölçen araçları ve kullanılan birimleri gösteriyor. Kesik çizgili boş kutuları derste öğrendiklerini hatırlayarak doldur.',
        merkez: 'Maddenin ölçülebilir özellikleri',
        dallar: [
          { ad: 'Kütle', alt: ['Eşit kollu terazi ile ölçülür', '[Birimi gramdır]'] },
          { ad: '[Hacim]', alt: ['Dereceli silindir ile ölçülür', 'Birimi mililitredir'] },
          { ad: 'Uzunluk', alt: ['[Cetvel ile ölçülür]', 'Birimi santimetredir'] },
        ],
      },
      {
        tur: 'siniflandir',
        baslik: 'Ölçülebilen ve ölçülemeyen özellikler',
        yonerge: 'Aşağıdaki özelliklerden hangileri bir ölçü aletiyle ölçülüp sayıyla yazılabilir, hangileri yalnız duyu organlarımızla anlaşılır? Her özelliği doğru grubun altına yaz.',
        gruplar: [
          { ad: 'Ölçü aletiyle ölçülebilir', uyeler: ['Kütle', 'Hacim', 'Uzunluk'] },
          { ad: 'Duyu organlarıyla anlaşılır', uyeler: ['Renk', 'Koku', 'Tat', 'Pürüzlülük'] },
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Ölçüm yolundan geç',
        yonerge: 'Kutuların bir kısmında ölçülebilen özellikler ve ölçü birimleri, bir kısmında ise ölçülemeyen özellikler yazılıdır. Yalnız ölçülebilen özelliklerden ve birimlerden geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş.',
        sutun: 4,
        satir: 3,
        dogru: ['Kütle', 'Gram', 'Hacim', 'Mililitre', 'Uzunluk', 'Santimetre'],
        yanlis: ['Tatlılık', 'Güzellik', 'Kokusu', 'Parlaklık', 'Yumuşaklık', 'Rengi'],
      },
    ],
    [
      {
        tur: 'bosluk',
        baslik: 'Doğru birimi yaz',
        yonerge: 'Aşağıdaki cümlelerde eksik bırakılan ölçü birimlerini kelime havuzundan seçerek yaz. Her birim yalnız bir kez kullanılacaktır.',
        kutu: ['gram', 'kilogram', 'mililitre', 'litre', 'santimetre'],
        maddeler: [
          'Bir silginin kütlesi yaklaşık 20 [gram] olarak ölçülür.',
          'Bir öğrencinin kütlesi yaklaşık 35 [kilogram] olarak yazılır.',
          'Bir çay bardağına sığan suyun hacmi yaklaşık 100 [mililitre] kadardır.',
          'Markette satılan büyük su şişesinin hacmi 5 [litre] yazar.',
          'Kaleminin uzunluğu cetvelle 15 [santimetre] ölçülür.',
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Aşağıdaki cümleleri dikkatle oku. Doğru olduğunu düşündüğün cümlenin kutusuna D, yanlış olduğunu düşündüğün cümlenin kutusuna Y yaz.',
        maddeler: [
          ['Büyük görünen bir cismin kütlesi her zaman küçük cisminkinden fazladır.', false],
          ['Suya bırakılan bir taşın hacmi, taşın suda yükselttiği su miktarı kadardır.', true],
          ['Kütle gram ile, hacim mililitre ile yazılır.', true],
          ['Aynı büyüklükteki iki kaptan kumla dolu olan, pamukla dolu olandan daha ağırdır.', true],
        ],
      },
      {
        tur: 'problem',
        baslik: 'Laboratuvar ölçümleri',
        yonerge: 'Problemleri dikkatle oku. İşlemini çözüm alanına yap ve sonucu birimiyle birlikte cümle olarak yaz.',
        sorular: [
          {
            s: 'Defne bir taşı eşit kollu terazinin sol kefesine koydu. Terazi dengeye geldiğinde sağ kefede 50 gramlık, 20 gramlık, 10 gramlık ve 5 gramlık ağırlıklar duruyordu. Taşın kütlesinin kaç gram olduğunu bul.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Kütle ve Hacim Ölçme/resim/esit-kollu-terazi.png',
            gorselGen: '24mm',
            yer: 34,
            cozum: '50 + 20 + 10 + 5 = 85 gram',
            cevap: 'Taşın kütlesi 85 gramdır.',
          },
          {
            s: 'Poyraz dereceli silindire 80 mililitre su koydu. Suyun içine bir taş bıraktığında su 110 mililitre çizgisine yükseldi. Bu taşı çıkarıp yerine aynı büyüklükte iki taş bıraksaydı suyun kaç mililitre çizgisine yükseleceğini hesapla.',
            gorsel: 'Baski/_Kaynaklar/Fen Bilimleri/Kütle ve Hacim Ölçme/resim/dereceli-silindir.png',
            gorselGen: '24mm',
            yer: 38,
            cozum: '110 − 80 = 30 mililitre (bir taşın hacmi)\n30 × 2 = 60 mililitre\n80 + 60 = 140 mililitre',
            cevap: 'Su 140 mililitre çizgisine yükselirdi.',
          },
        ],
      },
    ],
  ],
};
