// sinavlar.js
// ============================================================================
// 4. Sınıf Online Deneme Sınavı Modülü - Sınav Veri ve Ayar Dosyası
// ----------------------------------------------------------------------------
// YENİ DENEME EKLEME:
// 1. Soru görsellerini `denemeler/deneme-2/sorular/01.png` ... `80.png` (veya
//    sayfa görsellerini `denemeler/deneme-2/01.png` ... `16.png`) olarak koyun.
// 2. Aşağıdaki `SINAVLAR` nesnesine `"deneme-2": { ... }` bloğunu ekleyin.
// 3. Bağlantı olarak `deneme.html?id=deneme-2` adresini paylaşın.
//    (`?id=` verilmezse listedeki ilk sınav açılır.)
// ============================================================================

const GAS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzXyUUynqADi0RQjqvEq4lvUUnwQ6bJa1aPueWfsgQTMNiuEbrFnZw5phWg_Eztwjer/exec";

const SINAVLAR = {
  "deneme-1": {
    baslik: "4. Sınıf Genel Deneme Sınavı - 1",
    aciklama: "Türkçe, Matematik, Sosyal Bilgiler ve Fen Bilimleri (Toplam 80 Soru)",

    // Randevu Giriş Penceresi (Türkiye Saati +03:00)
    // randevuAktif: true  -> Öğrenciler yalnızca başlangıç-bitiş aralığında giriş yapabilir.
    // randevuAktif: false -> Saat kilidi kapatılır, sınav her zaman girişe açık olur.
    randevuAktif: true,
    // bitisZamani sınavın KESİN bitişidir: o saatte herkesin sınavı kapanır ve
    // cevaplar gönderilir (geç başlayan daha az süre kullanır).
    baslangicZamani: "2026-12-13T16:00:00+03:00",
    bitisZamani: "2026-12-13T21:00:00+03:00",

    // Öğrencinin toplam sınav süresi (dakika). Ara verdiği süre sayılmaz.
    sinavSuresiDakika: 120,

    // Sınav kaç oturumda yapılabilir (2 = öğrenci 1 kez "Ara Ver ve Çık" diyebilir).
    // Son oturumda ara verilemez; süre bitince cevaplar kendiliğinden gönderilir.
    // Giriş penceresi (bitisZamani) kapanınca yarım kalan sınavlar ilk girişte gönderilir.
    oturumSayisi: 2,

    // true: ara verme kaydı Google Tablo'ya da yazılır (başka cihazdan devam,
    // bitiren öğrencinin tekrar girememesi, öğretmenin "kim sınavda" görmesi).
    // Sunucu kodu: portal dalı portal/appsscript/DenemeSinavi.gs (Actions yükler).
    sunucuDevamKaydi: true,

    // Öğretmen Kontrol ve Saat Ayar Kodu:
    // Giriş kodu alanına bu kod yazıldığında randevu kilidi olmadan sınavı test edebilir
    // ve sınav saatini düzenleyip güncel sinavlar.js dosyasını indirebilirsiniz.
    // (Kapatmak için "" bırakabilirsiniz.)
    ogretmenTestKodu: "OGRETMEN2026",

    // Görsellerin bulunduğu ana klasör yolu
    klasor: "denemeler/deneme-1",

    // Giriş Kodu Ayarları:
    // - kodZorunlu: false -> Kodu olan kodunu girer; olmayan kodsuz devam edebilir.
    // - kodZorunlu: true  -> Yalnızca kodKurallari listesindeki geçerli kodlarla giriş yapılır.
    // - kodKurallari içindeki değer (örn. "4/D") doluysa sınıf otomatik seçilir,
    //   boşsa ("") öğrenci kendi sınıfını veya "Diğer Sınıf / Okul" seçeneğini girer.
    kodZorunlu: false,
    kodKurallari: {
      "4D2026": "4/D", // Kendi sınıfınız için örnek kod
      "DENEME1": ""    // Diğer sınıflara/okullara paylaşabileceğiniz ortak kod
    },

    // Öğrencilerin seçebileceği sınıf listesi
    sinifSecenekleri: [
      "4/A",
      "4/B",
      "4/C",
      "4/D",
      "4/E",
      "4/F",
      "Diğer Sınıf / Okul"
    ],

    // Ders tanımları, netleştirilmiş tek-soru görselleri ve 20'şer soruluk cevap anahtarları
    dersler: [
      {
        id: "turkce",
        ad: "Türkçe",
        baslangicSoru: 1,
        bitisSoru: 20,
        sayfalar: ["01.png", "02.png", "03.png", "04.png"],
        soruGorselleri: [
          "sorular/01.png", "sorular/02.png", "sorular/03.png", "sorular/04.png", "sorular/05.png",
          "sorular/06.png", "sorular/07.png", "sorular/08.png", "sorular/09.png", "sorular/10.png",
          "sorular/11.png", "sorular/12.png", "sorular/13.png", "sorular/14.png", "sorular/15.png",
          "sorular/16.png", "sorular/17.png", "sorular/18.png", "sorular/19.png", "sorular/20.png"
        ],
        cevaplar: "DCCBDCADCADBCBACCCAD"
      },
      {
        id: "matematik",
        ad: "Matematik",
        baslangicSoru: 21,
        bitisSoru: 40,
        sayfalar: ["05.png", "06.png", "07.png", "08.png"],
        soruGorselleri: [
          "sorular/21.png", "sorular/22.png", "sorular/23.png", "sorular/24.png", "sorular/25.png",
          "sorular/26.png", "sorular/27.png", "sorular/28.png", "sorular/29.png", "sorular/30.png",
          "sorular/31.png", "sorular/32.png", "sorular/33.png", "sorular/34.png", "sorular/35.png",
          "sorular/36.png", "sorular/37.png", "sorular/38.png", "sorular/39.png", "sorular/40.png"
        ],
        cevaplar: "DCBCDBACCADDBDACCDBD"
      },
      {
        id: "sosyal",
        ad: "Sosyal Bilgiler",
        baslangicSoru: 41,
        bitisSoru: 60,
        sayfalar: ["09.png", "10.png", "11.png", "12.png"],
        soruGorselleri: [
          "sorular/41.png", "sorular/42.png", "sorular/43.png", "sorular/44.png", "sorular/45.png",
          "sorular/46.png", "sorular/47.png", "sorular/48.png", "sorular/49.png", "sorular/50.png",
          "sorular/51.png", "sorular/52.png", "sorular/53.png", "sorular/54.png", "sorular/55.png",
          "sorular/56.png", "sorular/57.png", "sorular/58.png", "sorular/59.png", "sorular/60.png"
        ],
        cevaplar: "CDCDBBACBCDDBCBCDCBD"
      },
      {
        id: "fen",
        ad: "Fen Bilimleri",
        baslangicSoru: 61,
        bitisSoru: 80,
        sayfalar: ["13.png", "14.png", "15.png", "16.png"],
        soruGorselleri: [
          "sorular/61.png", "sorular/62.png", "sorular/63.png", "sorular/64.png", "sorular/65.png",
          "sorular/66.png", "sorular/67.png", "sorular/68.png", "sorular/69.png", "sorular/70.png",
          "sorular/71.png", "sorular/72.png", "sorular/73.png", "sorular/74.png", "sorular/75.png",
          "sorular/76.png", "sorular/77.png", "sorular/78.png", "sorular/79.png", "sorular/80.png"
        ],
        cevaplar: "DDCDAAADACAAABDBBCDD"
      }
    ]
  },

  "deneme-2": {
    baslik: "4. Sınıf Genel Deneme Sınavı - 2",
    aciklama: "Türkçe, Matematik, Sosyal Bilgiler ve Fen Bilimleri (Toplam 80 Soru)",
    // Ayarların açıklaması için yukarıdaki "deneme-1" bloğuna bakın.
    randevuAktif: true,
    baslangicZamani: "2026-12-20T16:00:00+03:00",
    bitisZamani: "2026-12-20T21:00:00+03:00",
    sinavSuresiDakika: 120,
    oturumSayisi: 2,
    sunucuDevamKaydi: true,
    ogretmenTestKodu: "OGRETMEN2026",
    klasor: "denemeler/deneme-2",
    kodZorunlu: false,
    kodKurallari: {
      "4D2026": "4/D",
      "DENEME2": ""
    },
    sinifSecenekleri: ["4/A", "4/B", "4/C", "4/D", "4/E", "4/F", "Diğer Sınıf / Okul"],
    dersler: [
      { id: "turkce", ad: "Türkçe", baslangicSoru: 1, bitisSoru: 20, sayfaNo: [1, 4], cevaplar: "BDACADBCCBCDDADCBADC" },
      { id: "matematik", ad: "Matematik", baslangicSoru: 21, bitisSoru: 40, sayfaNo: [5, 8], cevaplar: "ADCBBACCBABCCACBDADB" },
      { id: "sosyal", ad: "Sosyal Bilgiler", baslangicSoru: 41, bitisSoru: 60, sayfaNo: [9, 12], cevaplar: "DDCBCADBDDABACDCDCDD" },
      { id: "fen", ad: "Fen Bilimleri", baslangicSoru: 61, bitisSoru: 80, sayfaNo: [13, 16], cevaplar: "DBDBADCACADDBCBBDBBA" }
    ].map((d) => {
      const iki = (n) => String(n).padStart(2, "0");
      const sayfalar = [];
      for (let s = d.sayfaNo[0]; s <= d.sayfaNo[1]; s++) sayfalar.push(iki(s) + ".png");
      const soruGorselleri = [];
      for (let q = d.baslangicSoru; q <= d.bitisSoru; q++) soruGorselleri.push("sorular/" + iki(q) + ".png");
      return { id: d.id, ad: d.ad, baslangicSoru: d.baslangicSoru, bitisSoru: d.bitisSoru, sayfalar, soruGorselleri, cevaplar: d.cevaplar };
    })
  },

  // --------------------------------------------------------------------------
  // DENEME-3: sorular resim değil, YAZI olarak gelir (deneme.html "yazılı soru kipi").
  // Soru metinleri denemeler/deneme-3/sorular-<ders>.js dosyalarındadır; o dosyalar
  // deneme.html'in başında yüklenir ve window.DENEME3_SORULAR nesnesini doldurur.
  // Cevap anahtarı sorulardan kendiliğinden çıkarılır; ayrıca yazılmaz.
  // --------------------------------------------------------------------------
  "deneme-3": {
    baslik: "4. Sınıf Genel Deneme Sınavı - 3",
    aciklama: "Türkçe, Matematik, Sosyal Bilgiler ve Fen Bilimleri (Toplam 80 Soru)",
    randevuAktif: true,
    baslangicZamani: "2026-12-27T16:00:00+03:00",
    bitisZamani: "2026-12-27T21:00:00+03:00",
    sinavSuresiDakika: 120,
    oturumSayisi: 2,
    sunucuDevamKaydi: true,
    ogretmenTestKodu: "OGRETMEN2026",
    klasor: "denemeler/deneme-3",
    kodZorunlu: false,
    kodKurallari: {
      "4D2026": "4/D",
      "DENEME3": ""
    },
    sinifSecenekleri: ["4/A", "4/B", "4/C", "4/D", "4/E", "4/F", "Diğer Sınıf / Okul"],
    dersler: [
      { id: "turkce", ad: "Türkçe", baslangicSoru: 1, bitisSoru: 20 },
      { id: "matematik", ad: "Matematik", baslangicSoru: 21, bitisSoru: 40 },
      { id: "sosyal", ad: "Sosyal Bilgiler", baslangicSoru: 41, bitisSoru: 60 },
      { id: "fen", ad: "Fen Bilimleri", baslangicSoru: 61, bitisSoru: 80 }
    ].map((d) => {
      const kaynak = (typeof window !== "undefined" && window.DENEME3_SORULAR) || {};
      const sorular = Array.isArray(kaynak[d.id]) ? kaynak[d.id] : [];
      const cevaplar = sorular.map((s) => String(s.dogru || "").trim()).join("");
      return { ...d, sorular, cevaplar };
    })
  },

  // --------------------------------------------------------------------------
  // DENEME-4: deneme-3 ile aynı kipte (yazılı soru). Kapsam yıllık planın 1-15. haftası.
  // Soru metinleri denemeler/deneme-4/sorular-<ders>.js dosyalarındadır (window.DENEME4_SORULAR).
  // Soru yazım brifi: denemeler/deneme-4/BRIF.md
  // --------------------------------------------------------------------------
  "deneme-4": {
    baslik: "4. Sınıf Genel Deneme Sınavı - 4",
    aciklama: "Türkçe, Matematik, Sosyal Bilgiler ve Fen Bilimleri (Toplam 80 Soru)",
    randevuAktif: true,
    baslangicZamani: "2027-01-03T16:00:00+03:00",
    bitisZamani: "2027-01-03T21:00:00+03:00",
    sinavSuresiDakika: 120,
    oturumSayisi: 2,
    sunucuDevamKaydi: true,
    ogretmenTestKodu: "OGRETMEN2026",
    klasor: "denemeler/deneme-4",
    kodZorunlu: false,
    kodKurallari: {
      "4D2026": "4/D",
      "DENEME4": ""
    },
    sinifSecenekleri: ["4/A", "4/B", "4/C", "4/D", "4/E", "4/F", "Diğer Sınıf / Okul"],
    dersler: [
      { id: "turkce", ad: "Türkçe", baslangicSoru: 1, bitisSoru: 20 },
      { id: "matematik", ad: "Matematik", baslangicSoru: 21, bitisSoru: 40 },
      { id: "sosyal", ad: "Sosyal Bilgiler", baslangicSoru: 41, bitisSoru: 60 },
      { id: "fen", ad: "Fen Bilimleri", baslangicSoru: 61, bitisSoru: 80 }
    ].map((d) => {
      const kaynak = (typeof window !== "undefined" && window.DENEME4_SORULAR) || {};
      const sorular = Array.isArray(kaynak[d.id]) ? kaynak[d.id] : [];
      const cevaplar = sorular.map((s) => String(s.dogru || "").trim()).join("");
      return { ...d, sorular, cevaplar };
    })
  }
};
