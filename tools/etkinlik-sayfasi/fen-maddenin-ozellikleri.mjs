// F.4.4.1.1 · Özgün sorular; basılı kâğıt ve tahta aynı kaynaktan üretilir.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Fen Bilimleri', konu: 'Maddenin Özellikleri', baslik: 'Maddeyi Niteleyen Özellikler',
  kazanim: 'F.4.4.1.1',
  css: '.blok{padding:1.5mm 2mm;margin-bottom:2mm}.cizgi{height:6mm}.cizgi.k{height:5mm}.blok:has(.bgorsel){display:flow-root}.tablo td .bos{min-width:5mm!important;width:5mm!important}.tablo td{padding:1.2mm .6mm}.ANAHTAR .blok{padding:1mm 1.5mm;margin-bottom:1.5mm}.ANAHTAR .ornek{font-size:9.5pt}.ANAHTAR h1{font-size:15pt}',
  sayfalar: [
    [
      {tur:'bosluk', baslik:'İpucundan özelliğe', yonerge:'Havuzdaki her sözcüğü bir kez kullan.',
        kutu:['saydam','esnek','pürüzlü','mat','ses'], maddeler:[
          'Işığı geçirip arkasını net gösteren madde [saydam]dır.',
          'Kuvvet kalkınca eski hâline dönen madde [esnek]tir.',
          'Ele küçük çıkıntılar hissettiren yüzey [pürüzlü]dür.',
          'Parlak görünmeyen yüzey [mat]tır.',
          'Gözümüz kapalıyken çanın çaldığını [ses] özelliğiyle anlarız.'
        ]},
      {tur:'siniflandir', baslik:'Su kabındaki yerini düşün',
        gorsel:'Baski/_Kaynaklar/Fen Bilimleri/Maddenin Özellikleri/resim/su-kabi.png', gorselGen:'29mm',
        yonerge:'Kartları ayır. Resimdeki kaşık ve taşın yerlerini de kontrol et.', gruplar:[
          {ad:'Yüzer',uyeler:['Tahta kaşık','Mantar tıpa','Boş kapalı plastik şişe']},
          {ad:'Batar',uyeler:['Taş','Demir çivi','Cam bilye','Madenî anahtar']}
        ]},
      {tur:'tablo', baslik:'Bir madde, dört özellik',
        yonerge:'Her hücreye E (evet) veya H (hayır) yaz. Sünger sıkılınca geri döner. Lastik saydam değildir; bilye renksiz saydam camdandır.',
        basliklar:['Madde','Sert mi?','Esnek mi?','Saydam mı?','Mıknatıs çeker mi?'],
        genislik:['30%','15%','17%','18%','20%'],ortala:true,
        satirlar:[
          ['Sünger','[H]','[E]','[H]','[H]'],
          ['Oyun hamuru','[H]','[H]','[H]','[H]'],
          ['Paket lastiği','[H]','[E]','[H]','[H]'],
          ['Cam bilye','[E]','[H]','[E]','[H]'],
          ['Demir çivi','[E]','[H]','[H]','[E]']
        ]},
      {tur:'siniflandir',baslik:'Dökülen su için iki grup',yonerge:'Kuru malzemeleri, su damlasını içine alıp almamasına göre ayır.',gruplar:[
        {ad:'Suyu emer',uyeler:['Pamuk','Kâğıt havlu','Bulaşık süngeri']},
        {ad:'Suyu emmez',uyeler:['Plastik poşet','Alüminyum folyo','Cam bardak']}
      ]},
      {tur:'dy',baslik:'Deney defterini denetle',yonerge:'Doğruya D, yanlışa Y yaz.',maddeler:[
        ['Yalnız ağır olduğuna bakarak her cismin batacağını söyleyebiliriz.',false],
        ['Alüminyum folyo metal olduğu için mıknatısa çekilir.',false],
        ['Oyun hamuru yumuşak olduğundan mutlaka esnektir.',false],
        ['Suyu emmeyen her madde suda yüzer.',false],
        ['Renk ve parlaklık gözle ayırt edilebilir.',true],
        ['Bilinmeyen maddenin tadına bakılmaz.',true],
        ['Koku için maddeyi doğrudan burna dayamak güvenlidir.',false]
      ]},
      {tur:'yaz',baslik:'Üç hatayı gerekçeyle düzelt',sorular:[
        {s:'“Bakır tel de metal; demir çiviyle aynı mıknatıs kutusuna girmeli.” Bu kararı düzelt.',satir:2,cevap:'Demir çivi çekilir; bakır tel çekilmez. Metal olmak tek başına çekilmeyi göstermez.'},
        {s:'“Küçük cam bilye hafiftir, kesin yüzer.” Sonuç ve gerekçe doğru mu?',satir:2,cevap:'Cam bilye batar. Hafif olan her cisim yüzmez; yüzme-batma deneyle sınanır.'},
        {s:'“Hamur ezilince değişti; esnek etiketi verelim.” Hangi kontrol eksik?',satir:2,cevap:'Kuvvet kalkınca eski biçimine dönüp dönmediği kontrol edilmelidir. Hamur yumuşaktır ama esnek değildir.'}
      ]}
    ],
    [
      {tur:'metin',baslik:'Etiketi kaybolan üç örnek',metin:[
        'Üç kuru örneğe K, L, M denildi. Her birine birer su damlası bırakıldı. K damlayı içine aldı; L ve M almadı. Hafifçe sıkılıp bırakıldığında K eski biçimine döndü, L ezilmiş kaldı. M sertti ve biçimi değişmedi.',
        'Aynı mıknatıs, aynı uzaklıktan yaklaştırıldı. Yalnız M çekildi. Masadaki adaylar bulaşık süngeri, oyun hamuru ve demir çiviydi.'
      ]},
      {tur:'yaz',baslik:'İki kanıtla etiketle',sorular:[
        {s:'K hangi adaydır? Kararını destekleyen iki gözlemi yaz.',satir:2,cevap:'K bulaşık süngeridir. Suyu emer ve sıkılıp bırakılınca eski biçimine döner.'},
        {s:'L neden paket lastiği olamaz? Metinden kanıt göster.',satir:2,cevap:'L ezilmiş kalır. Paket lastiği kuvvet kalkınca eski biçimine döner. L oyun hamurudur.'},
        {s:'“M suyu emmediği için çekildi.” Bu neden doğru bir açıklama değildir?',satir:2,cevap:'L de suyu emmediği hâlde çekilmedi. M demir çividir; demir olduğu için çekilir. Suyu emmemek çekilmenin nedeni değildir.'}
      ]},
      {tur:'yaz',baslik:'Güvenli duyu araştırması',sorular:[
        {s:'Etiketsiz bir tozun rengini, kokusunu ve tadını araştırmak isteyen birine hangi sınırları koyarsın?',satir:3,cevap:'Rengine bakabilir. Tadına bakamaz; doğrudan koklayamaz. Bilinmeyen maddeye dokunmaz, bir yetişkine haber verir. Yalnız güvenli olduğu bilinen örneğin kokusu, yetişkin yönlendirmesiyle elle yelpazelenir.'}
      ]},
      {tur:'sifre',baslik:'Kanıtın şifresi',kelime:'FEN',sorular:[
        {s:'Pencere için “parlak” demek yeterli mi?',sec:['Evet, parlaksa arkasını gösterir.','Hayır, saydamlık da sınanmalı.','Evet, sert olan her şey saydamdır.'],d:1},
        {s:'Zımparayla pürüzsüz camı güvenle ayıran özellik?',sec:['Yüzeydeki pürüz','Bilinmeyen tat','Yalnız renk'],d:0},
        {s:'Folyo çekilmedi. Hangi sonuç desteklenir?',sec:['Hiçbir metal çekilmez.','Bütün metaller çekilir.','Metal olmak çekilmek için yeterli değildir.'],d:2}
      ]},
      {tur:'yaz',baslik:'Hangi maddeyi seçerdin, neden?',
        gorsel:'Baski/_Kaynaklar/Fen Bilimleri/Maddenin Özellikleri/resim/malzeme-kartlari.png',gorselGen:'32mm',
        yonerge:'Her işte malzemeyi ve işe yarayan özelliklerini birlikte yaz.',sorular:[
          {s:'Yağmurluk: pamuklu kumaş mı, bükülebilen su geçirmez plastik mi?',satir:3,cevap:'Su geçirmez plastik. Suyu emmez; bükülebildiği için giyilebilir. Pamuk suyu emer.'},
          {s:'Bulaşık temizleme: sünger mi, demir levha mı? İki özellik belirt.',satir:3,cevap:'Sünger. Yumuşaktır, suyu emer; sıkıldıktan sonra eski biçimine döner.'},
          {s:'Dışarıyı net görmek için pencere: renksiz saydam cam mı, mat tahta mı?',satir:3,cevap:'Renksiz saydam cam. Işığı geçirir ve arkasını net gösterir; serttir.'},
          {s:'Sıkılıp bırakılan oyuncak top: esnek kauçuk mu, oyun hamuru mu?',satir:3,cevap:'Esnek kauçuk. Sıkılınca değişir, kuvvet kalkınca eski biçimine döner. Hamur ezilmiş kalır.'}
        ]},
      {tur:'yaz',baslik:'Yeni etiket için kanıt tasarla',sorular:[
        {s:'Kırmızı ve parlak bir top gördün. “Kesin esnek ve saydamdır.” notunu denetlemek için iki ayrı kontrol öner.',satir:3,cevap:'Esneklik için topu hafifçe sıkıp bırakır, eski biçimine dönmesini gözlerim. Saydamlık için arkasındaki şeklin net görülüp görülmediğine bakarım. Renk ve parlaklık bu iki özelliği kanıtlamaz.'}
      ]}
    ]
  ]
};
