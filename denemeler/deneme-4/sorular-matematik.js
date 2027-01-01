// Deneme-4 Matematik soruları (21-40)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};
window.DENEME4_SORULAR.matematik = [
  {
    // Harita: PDF s. 20, soru 24
    no: 21,
    kazanim: "M.4.1.1.1.",
    zorluk: "kolay",
    govde: "Bir kutunun üzerindeki <b>304 072</b> sayısı nasıl okunur?",
    siklar: [
      "Üç yüz kırk bin yetmiş iki",
      "Üç yüz dört bin yetmiş iki",
      "Üç yüz dört bin yedi yüz iki",
      "Üç yüz dört bin yirmi yedi"
    ],
    dogru: "B",
    cozum: "Binler bölüğü üç yüz dört, birler bölüğü yetmiş iki diye okunur. İkisi birleşince üç yüz dört bin yetmiş iki olur."
  },
  {
    // Harita: PDF s. 31, soru 47
    no: 22,
    kazanim: "M.4.1.3.2.",
    zorluk: "kolay",
    govde: "Azalan bir örüntüde her adımda 300 çıkarılıyor. Bir terim 746 ise sonraki terim kaçtır? Sonucu zihinden bul.",
    siklar: ["716", "546", "443", "446"],
    dogru: "D",
    cozum: "7 yüzlükten 3 yüzlük çıkarılınca 4 yüzlük kalır. Onlar ve birler değişmediği için sonuç 446'dır."
  },
  {
    // Harita: PDF s. 48, soru 79, ilk satır
    no: 23,
    kazanim: "M.4.1.1.4.",
    zorluk: "orta",
    gorsel: `<svg viewBox="0 0 430 104" role="img" aria-label="Sayı doğrusunda 2780 ve 2790 arasında 2786 işaretli. Sonraki işaret 2800.">
      <path d="M16 56H414 M408 50L414 56L408 62 M48 49V63 M208 49V63 M368 49V63" fill="none" stroke="#334155" stroke-width="2"/>
      <g text-anchor="middle" font-size="16" fill="#334155">
        <text x="48" y="84">2780</text><text x="208" y="84">2790</text><text x="368" y="84">2800</text>
      </g>
      <circle cx="144" cy="56" r="6" fill="#1d4ed8"/>
      <text x="144" y="36" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">2786</text>
    </svg>`,
    govde: "İşaretli sayı en yakın onluğa ve en yakın yüzlüğe ayrı ayrı yuvarlanıyor. Sonuçlar aynı sırayla hangileridir?",
    siklar: ["2780 ve 2800", "2790 ve 2700", "2790 ve 2800", "2800 ve 2800"],
    dogru: "C",
    cozum: "2786 sayısı 2780'den çok 2790'a yakındır. 2700'den çok 2800'e yakın olduğu için en yakın yüzlük 2800'dür."
  },
  {
    // Harita: PDF s. 34, soru 53
    no: 24,
    kazanim: "M.4.1.1.6.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Artan örüntü. Birinci terim 72, ikinci terim 87. Üçüncü, dördüncü ve beşinci terimler boş." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">1. terim</th><th scope="col">2. terim</th><th scope="col">3. terim</th><th scope="col">4. terim</th><th scope="col">5. terim</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><td>72</td><td>87</td><td>?</td><td>?</td><td>?</td></tr>
      </tbody>
    </table>`,
    govde: "Tablodaki örüntü her adımda 15 artıyor. Örüntü ilk kez hangi terimde 110'u geçer?",
    siklar: ["4. terimde", "3. terimde", "5. terimde", "2. terimde"],
    dogru: "A",
    cozum: "87'ye 15 ekleyince 102, bir kez daha 15 ekleyince 117 bulunur. 110'u geçen ilk sayı 117'dir ve dördüncü terimdedir."
  },
  {
    // Harita: PDF s. 22, soru 29
    no: 25,
    kazanim: "M.4.1.2.1.",
    zorluk: "kolay",
    govde: "Dört bin iki yüz on üçe 2145 eklersek toplam kaç olur?",
    siklar: ["6258", "6348", "6358", "6458"],
    dogru: "C",
    cozum: "Dört bin iki yüz on üç, 4213 diye yazılır. 4213 ile 2145'i toplarsak 6358 buluruz."
  },
  {
    // Harita: PDF s. 11, soru 5
    no: 26,
    kazanim: "M.4.1.1.5.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Oyun puanları. Mavi takım 168 290, Sarı takım 168 902, Yeşil takım 167 920, Mor takım 169 208." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Takım</th><th scope="col">Puan</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><th scope="row">Mavi</th><td>168 290</td></tr>
        <tr><th scope="row">Sarı</th><td>168 902</td></tr>
        <tr><th scope="row">Yeşil</th><td>167 920</td></tr>
        <tr><th scope="row">Mor</th><td>169 208</td></tr>
      </tbody>
    </table>`,
    govde: "Takımlar puanlarına göre büyükten küçüğe sıralanıyor. Bu sıralamada ikinci takım hangisidir?",
    siklar: ["Mavi", "Sarı", "Yeşil", "Mor"],
    dogru: "B",
    cozum: "En büyük puan 169 208'dir. Sonraki iki puan 168 ile başlar ve 168 902 daha büyüktür. Bu yüzden Sarı takım ikincidir."
  },
  {
    // Harita: PDF s. 21, soru 26
    no: 27,
    kazanim: "M.4.1.1.3.",
    zorluk: "zor",
    govde: "68 439 sayısında basamak değeri en büyük ve en küçük olan rakamları bul. Bu iki rakamın farkı kaçtır?",
    siklar: ["2", "5", "6", "3"],
    dogru: "D",
    cozum: "En büyük basamak değeri 60 000'dir ve 6'ya aittir. En küçük basamak değeri 9'dur ve 9'a aittir. Rakamların farkı 9 − 6 = 3'tür."
  },
  {
    // Harita: PDF s. 104, soru 84, 9010 satırı
    no: 28,
    kazanim: "M.4.1.2.3.",
    zorluk: "kolay",
    govde: "5632 sayısına 800 eklersen zihinden hangi sonucu bulursun?",
    siklar: ["6432", "5732", "5832", "5712"],
    dogru: "A",
    cozum: "5632 sayısına 8 yüzlük eklenince sonuç 6432 olur."
  },
  {
    // Harita: PDF s. 66, soru 5
    no: 29,
    kazanim: "M.4.1.3.1.",
    zorluk: "kolay",
    gorsel: `<table class="veri" role="img" aria-label="Şenlik biletleri. Hazırlanan bilet sayısı 7534, satılan bilet sayısı 4212." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Biletler</th><th scope="col">Sayı</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><th scope="row">Hazırlanan</th><td>7534</td></tr>
        <tr><th scope="row">Satılan</th><td>4212</td></tr>
      </tbody>
    </table>`,
    govde: "Tablo şenlik biletlerini gösteriyor. Satılmayı bekleyen kaç bilet vardır?",
    siklar: ["3222", "3322", "3422", "4322"],
    dogru: "B",
    cozum: "Hazırlanan biletlerden satılanları çıkarırız. 7534 − 4212 = 3322 bilet kalır."
  },
  {
    // Harita: PDF s. 158, soru 89, 41 × 1000 kutusu
    no: 30,
    kazanim: "M.4.1.4.4.",
    zorluk: "kolay",
    gorsel: `<table class="veri" role="img" aria-label="Çarpım tablosu. 37 çarpı 10, 370 eder. 37 çarpı 100, 3700 eder. 37 çarpı 1000 satırının sonucu boş." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">İşlem</th><th scope="col">Sonuç</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><th scope="row">37 × 10</th><td>370</td></tr>
        <tr><th scope="row">37 × 100</th><td>3700</td></tr>
        <tr><th scope="row">37 × 1000</th><td style="background:#fef3c7">?</td></tr>
      </tbody>
    </table>`,
    govde: "Son satırdaki işlemi zihinden yap. Tabloya hangi sonuç yazılmalıdır?",
    siklar: ["370", "3700", "37 000", "370 000"],
    dogru: "C",
    cozum: "37'yi 1000 ile çarparken 37'nin sağına üç sıfır yazarız. Sonuç 37 000'dir."
  },
  {
    // Harita: PDF s. 151, soru 81.6
    no: 31,
    kazanim: "M.4.1.5.3.",
    zorluk: "kolay",
    govde: "36 000 sayısını 100'e zihinden bölersen hangi sonucu bulursun?",
    siklar: ["36", "3600", "36 000", "360"],
    dogru: "D",
    cozum: "36 000'i 100'e bölmek için sağdan iki sıfır sileriz. Geriye 360 kalır."
  },
  {
    no: 32,
    kazanim: "M.4.1.1.3.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Basamak değerleri soldan sağa 70 000, 3000, 50 ve 4." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th colspan="4" scope="colgroup">Basamak değerleri</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><td>70 000</td><td>3000</td><td>50</td><td>4</td></tr>
      </tbody>
    </table>`,
    govde: "Tablodaki basamak değerlerini birleştirince oluşan sayı nasıl okunur?",
    siklar: [
      "Yetmiş üç bin elli dört",
      "Yetmiş üç bin beş yüz dört",
      "Yetmiş bin üç yüz elli dört",
      "Otuz yedi bin elli dört"
    ],
    dogru: "A",
    cozum: "70 000, 3000, 50 ve 4 birleşince 73 054 olur. Bu sayı yetmiş üç bin elli dört diye okunur."
  },
  {
    // Harita: PDF s. 69, soru 14
    no: 33,
    kazanim: "M.4.1.2.2.",
    zorluk: "zor",
    govde: "3456 ile 2530'un gerçek toplamı 5986'dır. Toplananları en yakın onluğa yuvarlayarak bir tahmin yap. Bulduğun tahmin, gerçek toplamdan kaç eksik ya da kaç fazladır?",
    siklar: ["4 eksiktir.", "4 fazladır.", "6 eksiktir.", "6 fazladır."],
    dogru: "B",
    cozum: "3456 sayısı 3460'a yuvarlanır, 2530 aynı kalır. Tahmin 3460 + 2530 = 5990 olur. Bu sonuç 5986'dan 4 fazladır."
  },
  {
    // Harita: PDF s. 150, soru 80, ilk işlem
    no: 34,
    kazanim: "M.4.1.4.1.",
    zorluk: "orta",
    govde: "213 sayısını 14 ile çarparsak sonuç kaç olur?",
    siklar: ["852", "1065", "2130", "2982"],
    dogru: "D",
    cozum: "213 × 10 = 2130 ve 213 × 4 = 852 olur. İki sonucu toplayınca 2130 + 852 = 2982 bulunur."
  },
  {
    // Harita: PDF s. 133, soru 37
    no: 35,
    kazanim: "M.4.1.5.2.",
    zorluk: "kolay",
    govde: "4848 sayısını 4'e bölersen bölüm kaç olur?",
    siklar: ["1122", "1222", "1212", "2212"],
    dogru: "C",
    cozum: "4800'ü 4'e bölersek 1200, 48'i 4'e bölersek 12 buluruz. Bu iki sonucu topladığımızda bölüm 1212 olur."
  },
  {
    // Harita: PDF s. 145, soru 74, 24 × 25 kutusu
    no: 36,
    kazanim: "M.4.1.4.3.",
    zorluk: "orta",
    gorsel: `<table class="veri" role="img" aria-label="Birinci işlem 32 çarpı 25. İkinci işlem 5 çarpı 50." style="width:100%;border-collapse:collapse;text-align:center;color:#334155;border:1px solid #cbd5e1">
      <thead style="background:#eff6ff;color:#1d4ed8">
        <tr><th scope="col">Birinci işlem</th><th scope="col">İkinci işlem</th></tr>
      </thead>
      <tbody style="border-top:1px solid #cbd5e1">
        <tr><td>32 × 25</td><td>5 × 50</td></tr>
      </tbody>
    </table>`,
    govde: "Tablodaki çarpımları kısa yoldan bul. Birinci ve ikinci işlemin sonucu sırasıyla kaçtır?",
    siklar: ["800 ve 250", "800 ve 500", "1600 ve 250", "3200 ve 500"],
    dogru: "A",
    cozum: "32'yi 100 ile çarpıp 4'e bölersek 800 olur. 5'i 100 ile çarpıp 2'ye bölersek 250 olur."
  },
  {
    // Harita: PDF s. 155, soru 86, ilk işlem
    no: 37,
    kazanim: "M.4.1.5.4.",
    zorluk: "orta",
    govde: "576 ÷ 18 işleminde iki sayıyı da en yakın onluğa yuvarlayarak bölümü tahmin et. Tahmin ettiğin bölüm ile gerçek bölüm sırasıyla kaçtır?",
    siklar: ["28 ve 32", "29 ve 31", "32 ve 29", "29 ve 32"],
    dogru: "D",
    cozum: "576 sayısı 580'e, 18 sayısı 20'ye yuvarlanır. Tahmin 580 ÷ 20 = 29 olur. 18 × 32 = 576 olduğu için gerçek bölüm 32'dir."
  },
  {
    // Harita: PDF s. 120, soru 2
    no: 38,
    kazanim: "M.4.1.4.6.",
    zorluk: "orta",
    resim: "resimler/firin.jpg",
    resimAciklama: "Ekmek ve simitleri kasalara dizen fırıncı",
    govde: "Fırıncı 12 kasanın her birine 35 simit koydu. Sonra bu simitlerin 100'ünü sattı. Kaç simit kaldı?",
    siklar: ["250", "320", "420", "520"],
    dogru: "B",
    cozum: "Kasaların tamamında 12 × 35 = 420 simit vardı. 100 simit satılınca 420 − 100 = 320 simit kaldı."
  },
  {
    no: 39,
    kazanim: "M.4.1.4.6.",
    zorluk: "zor",
    resim: "resimler/gezi-otobus.jpg",
    resimAciklama: "Otobüslerin önünde sıraya giren öğrenciler ve öğretmen",
    govde: "Gezi için ayrılan 6 otobüsün her birinde öğrenciler için 24 koltuk var. Geziye 131 öğrenci katılıyor. Öğrenciler oturduğunda kaç koltuk boş kalır?",
    siklar: ["7", "23", "13", "3"],
    dogru: "C",
    cozum: "6 otobüste öğrenciler için toplam 6 × 24 = 144 koltuk vardır. 131 öğrenci oturduğunda 144 − 131 = 13 koltuk boş kalır."
  },
  {
    // Harita: PDF s. 154, soru 85, ikinci işlem
    no: 40,
    kazanim: "M.4.1.5.1.",
    zorluk: "orta",
    govde: "437 sayısını 12'ye böl. Bölüm ve kalan sırasıyla kaçtır?",
    siklar: ["36 ve 5", "35 ve 5", "36 ve 0", "37 ve 7"],
    dogru: "A",
    cozum: "12 × 36 = 432 olur ve 437 − 432 = 5 kalır. 5, 12'den küçük olduğu için bölüm 36 ve kalan 5'tir."
  }
];
