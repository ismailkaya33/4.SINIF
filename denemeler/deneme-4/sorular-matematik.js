// Deneme-4 Matematik soruları (21-40)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};
window.DENEME4_SORULAR.matematik = [
  {
    no: 21,
    kazanim: "M.4.1.1.1.",
    zorluk: "kolay",
    govde: "Ece, <b>yedi bin iki yüz dört</b> sayısını rakamlarla yazarken 7 ile 2 arasına yanlışlıkla bir sıfır koyuyor. Ece'nin yazdığı sayı nasıl okunur?",
    siklar: [
      "Yedi bin iki yüz dört",
      "Yetmiş bin yirmi dört",
      "Yetmiş bin iki yüz dört",
      "Yetmiş iki bin dört"
    ],
    dogru: "C",
    cozum: "Araya sıfır girince sayı 70 204 olur. Binler bölüğü 70, birler bölüğü 204 olduğu için sayı “yetmiş bin iki yüz dört” diye okunur."
  },
  {
    no: 22,
    kazanim: "M.4.1.1.3.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Basamak tablosu. Binler bölüğünde 5, 8, 2 ve birler bölüğünde 4, 0, 7 yazıyor.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th colspan="3">Binler bölüğü</th><th colspan="3">Birler bölüğü</th></tr>
        <tr><th scope="col">Yüz binler</th><th scope="col">On binler</th><th scope="col">Binler</th><th scope="col">Yüzler</th><th scope="col">Onlar</th><th scope="col">Birler</th></tr>
      </thead>
      <tbody style="color:#334155"><tr><td>5</td><td>8</td><td>2</td><td>4</td><td>0</td><td>7</td></tr></tbody>
    </table>`,
    govde: "Tablodaki sayının on binler ve yüzler basamaklarındaki rakamlar yer değiştiriyor. Oluşan sayının çözümlemesi hangisidir?",
    siklar: [
      "500 000 + 40 000 + 2 000 + 800 + 7",
      "500 000 + 80 000 + 2 000 + 400 + 7",
      "500 000 + 40 000 + 2 000 + 80 + 7",
      "500 000 + 40 000 + 8 000 + 200 + 7"
    ],
    dogru: "A",
    cozum: "Yer değiştiren rakamlar 8 ve 4'tür. Yeni sayı 542 807 olur ve 500 000 + 40 000 + 2 000 + 800 + 7 biçiminde çözümlenir."
  },
  {
    no: 23,
    kazanim: "M.4.1.1.5.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Kayıt numaraları. K numarası 98 706, L numarası 100 200, M numarası 100 022, N numarası 99 807.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">K</th><th scope="col">L</th><th scope="col">M</th><th scope="col">N</th></tr>
      </thead>
      <tbody style="color:#334155"><tr><td>98 706</td><td>100 200</td><td>100 022</td><td>99 807</td></tr></tbody>
    </table>`,
    govde: "Bir kayıt numarası <b>doksan sekiz bin yedi yüz altmıştan</b> büyük ve <b>yüz bin yirmiden</b> küçük olmalıdır. Tablodaki kayıtlardan hangisinin numarası iki koşulu da sağlar?",
    siklar: ["K kaydı", "L kaydı", "M kaydı", "N kaydı"],
    dogru: "D",
    cozum: "98 706 alt sınırdan küçüktür, 100 200 ve 100 022 ise üst sınırdan büyüktür. Yalnızca 99 807 verilen iki sayının arasında kalır."
  },
  {
    no: 24,
    kazanim: "M.4.1.1.4.",
    zorluk: "zor",
    gorsel: `<svg viewBox="0 0 420 100" role="img" aria-label="Sayı doğrusunda soldan sağa 7 240, 7 246, 7 250, 7 254 ve 7 260 işaretli.">
      <path d="M21 48H399 M391 42L399 48L391 54 M40 40V56 M210 40V56 M380 40V56" fill="none" stroke="#334155" stroke-width="2"/>
      <g fill="#1d4ed8">
        <circle cx="142" cy="48" r="5"/><circle cx="278" cy="48" r="5"/>
      </g>
      <g font-size="17" text-anchor="middle" fill="#334155">
        <text x="40" y="77">7 240</text><text x="210" y="77">7 250</text><text x="380" y="77">7 260</text>
      </g>
      <g font-size="17" font-weight="700" text-anchor="middle" fill="#1d4ed8">
        <text x="142" y="33">7 246</text><text x="278" y="33">7 254</text>
      </g>
    </svg>`,
    govde: "7 246 ve 7 254 sayıları için iki yöntem deneniyor. İlk yöntemde sayı doğrudan en yakın yüzlüğe yuvarlanıyor. İkinci yöntemde önce en yakın onluğa, sonra en yakın yüzlüğe yuvarlanıyor. İki yöntemde farklı sonuç veren sayı ve bu sayının ilk yöntemle bulunan sonucu hangisidir?",
    siklar: ["7 254 ve 7 200", "7 246 ve 7 200", "7 246 ve 7 300", "7 254 ve 7 300"],
    dogru: "B",
    cozum: "7 246 doğrudan yüzlüğe yuvarlanırsa 7 200 olur, önce 7 250'ye yuvarlanırsa bu kez 7 300'e ulaşır. 7 254 ise iki yöntemle de 7 300 olur."
  },
  {
    no: 25,
    kazanim: "M.4.1.1.6.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Örüntülerin ilk iki terimi. Artan örüntü 4 100 ve 4 275. Azalan örüntü 5 500 ve 5 325.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Örüntü</th><th scope="col">İlk terim</th><th scope="col">İkinci terim</th></tr>
      </thead>
      <tbody style="color:#334155">
        <tr><th scope="row">Artan</th><td>4 100</td><td>4 275</td></tr>
        <tr><th scope="row">Azalan</th><td>5 500</td><td>5 325</td></tr>
      </tbody>
    </table>`,
    govde: "Artan örüntüde her adımda aynı sayı ekleniyor. Azalan örüntüde her adımda aynı sayı çıkarılıyor. İki örüntüde aynı sırada yer alan terimler ilk kez hangi sayıda buluşur?",
    siklar: ["4 625", "4 975", "5 150", "4 800"],
    dogru: "D",
    cozum: "Artan örüntü her adımda 175 artar, azalan örüntü her adımda 175 azalır. 4 275 ve 5 325'ten sonra sırasıyla 4 450 ile 5 150, 4 625 ile 4 975 ve son olarak 4 800 ile 4 800 gelir."
  },
  {
    no: 26,
    kazanim: "M.4.1.3.2.",
    zorluk: "kolay",
    govde: "Bir sergide 6 800 broşür vardı. Sergiye 2 400 broşür daha getirildi ve 1 900 broşür dağıtıldı. Kalan broşür sayısını zihinden bulunuz.",
    siklar: ["6 300", "7 200", "7 300", "9 200"],
    dogru: "C",
    cozum: "Gelen broşürler dağıtılanlardan 2 400 − 1 900 = 500 fazladır. Bu yüzden sergide 6 800 + 500 = 7 300 broşür kalır."
  },
  {
    no: 27,
    kazanim: "M.4.1.3.4.",
    zorluk: "zor",
    gorsel: `<svg viewBox="0 0 450 240" role="img" aria-label="Satılan biletler. Pazartesi 2 400, salı 3 600 ve çarşamba 3 000 bilet.">
      <text x="24" y="22" font-size="16" font-weight="700" fill="#334155">Satılan bilet sayısı</text>
      <path d="M35 36V202H426" fill="none" stroke="#334155" stroke-width="2"/>
      <path d="M36 58H426 M36 82H426 M36 106H426 M36 130H426 M36 154H426 M36 178H426" fill="none" stroke="#cbd5e1"/>
      <g fill="#1d4ed8">
        <rect x="74" y="106" width="66" height="96"/>
        <rect x="197" y="58" width="66" height="144"/>
        <rect x="320" y="82" width="66" height="120"/>
      </g>
      <g font-size="17" font-weight="700" text-anchor="middle" fill="#1d4ed8">
        <text x="107" y="98">2 400</text><text x="230" y="50">3 600</text><text x="353" y="74">3 000</text>
      </g>
      <g font-size="16" text-anchor="middle" fill="#334155">
        <text x="107" y="225">Pazartesi</text><text x="230" y="225">Salı</text><text x="353" y="225">Çarşamba</text>
      </g>
    </svg>`,
    govde: "Bir etkinlikte üç günün bilet satış sayıları 2 400, 3 000 ve 3 600'dür. Grafiğe göre pazartesi ve çarşamba satışlarının toplamı, salı satışından kaç fazladır?",
    siklar: ["1 800", "1 200", "600", "5 400"],
    dogru: "A",
    cozum: "Pazartesi ve çarşamba toplam 2 400 + 3 000 = 5 400 bilet satılmıştır. Salı satılan 3 600 bilet çıkarılınca fark 1 800 olur."
  },
  {
    no: 28,
    kazanim: "M.4.1.3.3.",
    zorluk: "zor",
    gorsel: `<table class="veri" role="img" aria-label="Kâğıt sayısı. Başlangıçta 6 483, kullanılan 2 756.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Başlangıçtaki kâğıt</th><th scope="col">Kullanılan kâğıt</th></tr>
      </thead>
      <tbody style="color:#334155"><tr><td>6 483</td><td>2 756</td></tr></tbody>
    </table>`,
    govde: "Nil, tablodaki sayıları en yakın yüzlüğe yuvarlayıp çıkararak kalan kâğıt sayısını tahmin ediyor. Gerçek kalan, Nil'in tahminine göre nasıldır?",
    siklar: ["27 daha azdır.", "27 daha fazladır.", "73 daha azdır.", "73 daha fazladır."],
    dogru: "B",
    cozum: "Nil'in tahmini 6 500 − 2 800 = 3 700'dür. Gerçekte 6 483 − 2 756 = 3 727 kâğıt kaldığı için gerçek kalan tahminden 27 fazladır."
  },
  {
    no: 29,
    kazanim: "M.4.1.4.1.",
    zorluk: "orta",
    govde: "Arda, 238 ile 34'ü çarparken 238'i önce 4, sonra 3 ile çarpıp sonuçları topluyor. Arda işlemini nasıl düzeltmelidir?",
    siklar: [
      "İki çarpımı olduğu gibi toplayıp 1 666 bulmalıdır.",
      "238'i 4 ve 30 ile çarpıp sonuçları toplayarak 8 092 bulmalıdır.",
      "238'i 40 ve 3 ile çarpıp sonuçları toplayarak 10 234 bulmalıdır.",
      "238'i 30 ve 4 ile çarpıp sonuçları çıkararak 6 188 bulmalıdır."
    ],
    dogru: "B",
    cozum: "34 sayısındaki 3, onlar basamağında olduğu için 30'u gösterir. Doğru çarpımlar 238 × 4 = 952 ve 238 × 30 = 7 140'tır. Toplamları 8 092'dir."
  },
  {
    no: 30,
    kazanim: "M.4.1.4.4.",
    zorluk: "kolay",
    govde: "Duru, 37'yi önce 10, sonra 100, son olarak 1 000 ile ayrı ayrı çarpıyor. Bulduğu üç sonuç sırasıyla hangileridir?",
    siklar: [
      "37, 370, 3 700",
      "370, 37 000, 3 700",
      "370, 3 700, 370 000",
      "370, 3 700, 37 000"
    ],
    dogru: "D",
    cozum: "37'nin sağına sırasıyla bir, iki ve üç sıfır eklenir. Sonuçlar 370, 3 700 ve 37 000 olur."
  },
  {
    no: 31,
    kazanim: "M.4.1.4.3.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Vida kutuları. Mavi grupta 148 kutu ve kutu başına 25 vida. Yeşil grupta 74 kutu ve kutu başına 50 vida. Sarı grupta 730 kutu ve kutu başına 5 vida.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Grup</th><th scope="col">Kutu sayısı</th><th scope="col">Bir kutudaki vida sayısı</th></tr>
      </thead>
      <tbody style="color:#334155">
        <tr><th scope="row">Mavi</th><td>148</td><td>25</td></tr>
        <tr><th scope="row">Yeşil</th><td>74</td><td>50</td></tr>
        <tr><th scope="row">Sarı</th><td>730</td><td>5</td></tr>
      </tbody>
    </table>`,
    govde: "Her grubun toplam vida sayısını kısa yoldan çarparak bulunuz. Hangi ifade doğrudur?",
    siklar: [
      "Mavi ve yeşil gruplardaki vida sayıları aynıdır.",
      "Mavi ve sarı gruplardaki vida sayıları aynıdır.",
      "Yeşil ve sarı gruplardaki vida sayıları aynıdır.",
      "Sarı grupta mavi gruptan daha çok vida vardır."
    ],
    dogru: "A",
    cozum: "148 × 25 için 148'i dörde bölüp 100 ile çarparız ve 3 700 buluruz. 74 × 50 için 74'ü ikiye bölüp 100 ile çarparız ve yine 3 700 buluruz. 730 × 5 için 730'u ikiye bölüp 10 ile çarparız ve 3 650 buluruz."
  },
  {
    no: 32,
    kazanim: "M.4.1.4.6.",
    zorluk: "zor",
    resim: "../deneme-3/resimler/manav-tezgahi.jpg",
    govde: "Bir manava 24 kasa mandalina ve 18 kasa portakal geliyor. Her mandalina kasasında 136, her portakal kasasında 124 meyve var. Manav, 5 600 meyvelik siparişi tamamlamak için kaç meyve daha almalıdır?",
    siklar: ["32", "96", "104", "176"],
    dogru: "C",
    cozum: "24 × 136 = 3 264 mandalina ve 18 × 124 = 2 232 portakal vardır. Toplam 3 264 + 2 232 = 5 496 meyve eder. Siparişi tamamlamak için 5 600 − 5 496 = 104 meyve daha gerekir."
  },
  {
    no: 33,
    kazanim: "M.4.1.5.1.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Yazılan bölüm ve kalanlar. Can 34 ve 35, Selin 36 ve 8, Mina 35 ve 18, Bora 35 ve 8.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Öğrenci</th><th scope="col">Bölüm</th><th scope="col">Kalan</th></tr>
      </thead>
      <tbody style="color:#334155">
        <tr><th scope="row">Can</th><td>34</td><td>35</td></tr>
        <tr><th scope="row">Selin</th><td>36</td><td>8</td></tr>
        <tr><th scope="row">Mina</th><td>35</td><td>18</td></tr>
        <tr><th scope="row">Bora</th><td>35</td><td>8</td></tr>
      </tbody>
    </table>`,
    govde: "Dört öğrenci 953'ü 27'ye bölüyor ve buldukları bölüm ile kalanı tabloya yazıyor. Hangi öğrenci iki sayıyı da doğru bulmuştur?",
    siklar: ["Can", "Selin", "Mina", "Bora"],
    dogru: "D",
    cozum: "27 × 35 = 945 ve 953 − 945 = 8'dir. 8, 27'den küçük olduğu için doğru kalan 8, doğru bölüm 35'tir."
  },
  {
    no: 34,
    kazanim: "M.4.1.5.2.",
    zorluk: "kolay",
    govde: "Bir fırın bir günde ürettiği 7 632 ekmeği 6 satış noktasına eşit olarak gönderiyor. Her satış noktasına kaç ekmek gider?",
    siklar: ["1 227", "1 272", "1 282", "1 372"],
    dogru: "B",
    cozum: "7 632 ÷ 6 işleminin bölümü 1 272, kalanı 0'dır. Her satış noktasına 1 272 ekmek gider."
  },
  {
    no: 35,
    kazanim: "M.4.1.5.3.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Bölme tablosu. Sırayla 48 000 sayısı 10'a, 100'e ve 1 000'e bölünüyor.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Bölünen</th><th scope="col">Bölen</th><th scope="col">Bölüm</th></tr>
      </thead>
      <tbody style="color:#334155">
        <tr><td>48 000</td><td>10</td><td>?</td></tr>
        <tr><td>48 000</td><td>100</td><td>?</td></tr>
        <tr><td>48 000</td><td>1 000</td><td>?</td></tr>
      </tbody>
    </table>`,
    govde: "Tablodaki bölmeleri zihinden yapınız. Boş yerlere yukarıdan aşağıya hangi sayılar yazılmalıdır?",
    siklar: ["48 000, 4 800, 480", "4 800, 48, 480", "4 800, 480, 48", "480, 48, 4 800"],
    dogru: "C",
    cozum: "10'a, 100'e ve 1 000'e bölerken 48 000'in sağından sırasıyla bir, iki ve üç sıfır silinir. Bölümler 4 800, 480 ve 48 olur."
  },
  {
    no: 36,
    kazanim: "M.4.1.5.4.",
    zorluk: "zor",
    govde: "Buse, 837 ÷ 27 işleminin sonucunu tahmin etmek için iki sayıyı da en yakın onluğa yuvarlıyor. Buse'nin tahmini, gerçek bölümden ne kadar farklıdır?",
    siklar: ["3 daha küçüktür.", "3 daha büyüktür.", "1 daha küçüktür.", "1 daha büyüktür."],
    dogru: "A",
    cozum: "Buse 840 ÷ 30 = 28 sonucunu bulur. Gerçek işlem 837 ÷ 27 = 31 olduğundan tahmini gerçek bölümden 31 − 28 = 3 daha küçüktür."
  },
  {
    no: 37,
    kazanim: "M.4.1.5.1.",
    zorluk: "zor",
    govde: "Bir bölme işleminde bölen 18, bölüm 42'dir. Kalan alabileceği <b>en büyük</b> değerdeyse bölünen sayı kaçtır?",
    siklar: ["756", "772", "773", "774"],
    dogru: "C",
    cozum: "Kalan 18'den küçük olacağı için en çok 17 olabilir. 18 × 42 = 756 eder ve 756 + 17 = 773 bölünen sayıdır."
  },
  {
    no: 38,
    kazanim: "M.4.1.5.3.",
    zorluk: "orta",
    govde: "Mert 96 000'i 100'e, Aslı ise aynı sayıyı 1 000'e bölüyor. Zihinden buldukları bölümlerin farkı kaçtır?",
    siklar: ["96", "804", "960", "864"],
    dogru: "D",
    cozum: "Mert 96 000'in sağından iki sıfır silip 960'ı, Aslı üç sıfır silip 96'yı bulur. Bölümler arasındaki fark 960 − 96 = 864'tür."
  },
  {
    no: 39,
    kazanim: "M.4.1.5.6.",
    zorluk: "zor",
    resim: "../deneme-3/resimler/kirtasiye-raf.jpg",
    govde: "Bir kırtasiyede 438 çizgili ve 359 kareli defter var. Bunların 46'sı rafa ayrılıyor, geriye kalanların tamamı kutulanıyor. Bir kutuya 24 defter konunca yeni kutuya geçiliyor. Kaç kutu kullanılır ve son kutuda kaç defter olur?",
    siklar: ["31 kutu, 7 defter", "32 kutu, 7 defter", "32 kutu, 17 defter", "34 kutu, 5 defter"],
    dogru: "B",
    cozum: "Kutulanacak defter sayısı 438 + 359 − 46 = 751'dir. 31 kutuya 31 × 24 = 744 defter konur ve 7 defter artar. Artan 7 defter için bir kutu daha kullanılır ve toplam 32 kutu gerekir."
  },
  {
    no: 40,
    kazanim: "M.4.1.5.6.",
    zorluk: "zor",
    resim: "../deneme-3/resimler/depo-koliler.jpg",
    gorsel: `<table class="veri" role="img" aria-label="Depodaki koli sayıları. Birinci bölümde 2 867, ikinci bölümde 3 458 koli.">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Depo bölümü</th><th scope="col">Koli sayısı</th></tr>
      </thead>
      <tbody style="color:#334155">
        <tr><th scope="row">Birinci</th><td>2 867</td></tr>
        <tr><th scope="row">İkinci</th><td>3 458</td></tr>
      </tbody>
    </table>`,
    govde: "Depoda bir palet 6 koliyle doluyor. Önce iki bölümde doldurulabildiği kadar palet dolduruluyor. Sonra artan koliler bir araya getirilip aynı şekilde paletlere diziliyor. Son durumda kaç palet tam doludur ve dışarıda kaç koli kalır?",
    siklar: ["1 054 palet, 1 koli", "1 053 palet, 7 koli", "1 054 palet, 7 koli", "1 055 palet, 1 koli"],
    dogru: "A",
    cozum: "2 867 koliyle 477 palet dolar ve 5 koli artar, 3 458 koliyle 576 palet dolar ve 2 koli artar. Artan 5 + 2 = 7 koliyle bir palet daha dolar ve 1 koli dışarıda kalır. Tam dolu palet sayısı 477 + 576 + 1 = 1 054'tür."
  }
];
