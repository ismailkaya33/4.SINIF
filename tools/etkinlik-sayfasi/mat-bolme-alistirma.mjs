// Hafta 14–15: PNG çizgi resimler, yerel baskı.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "kazanimlar": [
    "M.4.1.5.1",
    "M.4.1.5.2"
  ],
  "ders": "Matematik",
  "konu": "Bölme İşlemi",
  "baslik": "Bölme Alıştırmaları ve Bölümün Basamak Sayısı",
  "gorsel": true,
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "baslik": "İşlem yapmadan karar ver",
        "kutu": [
          "dört",
          "üç",
          "iki",
          "bir"
        ],
        "maddeler": [
          "8247 : 4 işleminde bölüm [dört] basamaklıdır.",
          "3248 : 8 işleminde bölüm [üç] basamaklıdır.",
          "756 : 21 işleminde bölüm [iki] basamaklıdır.",
          "168 : 24 işleminde bölüm [bir] basamaklıdır."
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Kuralı açıkla",
        "sorular": [
          {
            "s": "Bir öğrenci “Dört basamaklı sayının bir basamaklı sayıya bölümünde her zaman dört basamak vardır.” diyor. 3248 : 8 üzerinden hatasını gerekçelendir.",
            "satir": 3,
            "cevap": "İlk basamak 3, bölen 8’den küçüktür. İlk iki basamak alınır; bölüm üç basamaklıdır."
          }
        ]
      },
      {
        "tur": "kareli",
        "genis": true,
        "baslik": "Ara sıfırı unutma",
        "sutun": 3,
        "islemler": [
          "7236:6",
          "4527:5",
          "8148:4"
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Sağlama tek başına yeter mi?",
        "sorular": [
          {
            "s": "Bir bölmede bölen 7, bölüm 300, kalan 12 yazılmış. Bölünen 2112 olduğuna göre sağlama tutar. Buna rağmen hata nedir? Düzelt ve gerekçelendir.",
            "satir": 3,
            "cevap": "Kalan 7’den küçük olmalı. Bölüm 301, kalan 5 olur; 301 × 7 + 5 = 2112."
          }
        ]
      },
      {
        "tur": "tablo",
        "baslik": "Eksik terimi geri bul",
        "basliklar": [
          "Bölünen",
          "Bölen",
          "Bölüm",
          "Kalan"
        ],
        "satirlar": [
          [
            "[3653]",
            "6",
            "608",
            "5"
          ],
          [
            "2891",
            "[7]",
            "413",
            "0"
          ],
          [
            "[945]",
            "23",
            "41",
            "2"
          ],
          [
            "872",
            "[24]",
            "36",
            "8"
          ]
        ]
      },
      {
        "tur": "siniflandir",
        "baslik": "Bölüm kaç basamaklı?",
        "gruplar": [
          {
            "ad": "Üç basamaklı",
            "uyeler": [
              "2736 : 9",
              "5436 : 6"
            ]
          },
          {
            "ad": "Dört basamaklı",
            "uyeler": [
              "9368 : 8",
              "6825 : 5"
            ]
          }
        ]
      }
    ],
    [
      {
        "tur": "kareli",
        "genis": true,
        "baslik": "İki basamaklı bölenle çalış",
        "sutun": 3,
        "islemler": [
          "782:23",
          "925:34",
          "688:16"
        ]
      },
      {
        "tur": "problem",
        "baslik": "Kitapları paylaştır",
        "sorular": [
          {
            "s": "Kütüphaneye 1824 kitap, ardından 756 kitap geldi. Kitaplar 6 okula eşit gönderildi. Her okula kaç kitap gitti?",
            "yer": 32,
            "verilen": "1824 ve 756 kitap; 6 okul.",
            "istenen": "Okul başına kitap.",
            "islem": "2580:6",
            "cozum": "1824 + 756 = 2580; 2580 : 6 = 430.",
            "cevap": "430 kitap."
          }
        ],
        "gorsel": "Baski/_Kaynaklar/Matematik/Bölme İşlemi/resim/bolme-kitap.png",
        "gorselGen": "36mm"
      },
      {
        "tur": "problem",
        "baslik": "Üretimden kutuya",
        "sorular": [
          {
            "s": "Bir atölyede 8 gün boyunca günde 1248 düğme üretildi. Düğmeler 4 kutuya eşit kondu. Her kutuda kaç düğme oldu?",
            "yer": 32,
            "verilen": "8 gün; günde 1248 düğme; 4 kutu.",
            "istenen": "Kutu başına düğme.",
            "islem": "9984:4",
            "cozum": "1248 × 8 = 9984; 9984 : 4 = 2496.",
            "cevap": "2496 düğme."
          }
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Sıfır dedektifi",
        "sorular": [
          {
            "s": "Deniz, 5412 : 6 işleminin bölümünü 92 buldu. Hangi basamak unutuldu? Doğru sonucu sağlamayla açıkla.",
            "satir": 3,
            "cevap": "Onlar basamağındaki sıfır unutuldu. Bölüm 902; 902 × 6 = 5412."
          }
        ]
      },
      {
        "tur": "sifre",
        "baslik": "Denetim şifresi",
        "kelime": "PAY",
        "sorular": [
          {
            "s": "Bölen 8, bölüm 507, kalan 3. Bölünen?",
            "sec": [
              "4056",
              "4059",
              "4064"
            ],
            "d": 1
          },
          {
            "s": "693 : 22 işleminde bölüm ve kalan?",
            "sec": [
              "31 ve 11",
              "30 ve 33",
              "32 ve 11"
            ],
            "d": 0
          },
          {
            "s": "7218 : 9 bölümünün basamak sayısı?",
            "sec": [
              "4",
              "2",
              "3"
            ],
            "d": 2
          }
        ]
      },
      {
        "tur": "dy",
        "baslik": "Koşulları denetle",
        "maddeler": [
          [
            "Bölmede kalan bölenle eşit olabilir.",
            false
          ],
          [
            "İlk basamak bölenden küçükse ilk iki basamağa bakılır.",
            true
          ],
          [
            "Kalansız bölmede bölen ile bölümün çarpımı bölünendir.",
            true
          ]
        ]
      }
    ]
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözümler (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: '1) Önce topla, sonra paylaştır',
      s: 'Kütüphaneye 1824 kitap, ardından 756 kitap geldi. Kitaplar 6 okula eşit gönderildi. Her okula kaç kitap gitti?',
      serit: { birimAd: 'kitap', satirlar: [{ ad: '6 okul', birim: 6 }], toplam: 2580 },
      adimlar: [
        { yazi: 'Kitaplar iki kere geldi: önce 1824, sonra 756. Hepsi birlikte gönderilecek, o yüzden önce toplarız.', islem: '1824+756' },
        { yazi: 'Toplam 2580 kitap oldu. Bunlar 6 okula eşit gidecek; altı eşit kutu çizelim, her kutu bir okul.', goster: ['satir0'] },
        { yazi: 'Altı okul hep birlikte 2580 kitap alır.', goster: ['satir0', 'toplam'] },
        { yazi: 'Bir okul kaç kitap alır? 2580’i 6 eşit okula paylaştırırız.', goster: ['satir0', 'toplam'], islem: '2580:6' },
        { yazi: 'Her okula 430 kitap gitti. Bölüme bakalım: 2580’in ilk basamağı 2, bölen 6’dan küçük. Bu yüzden ilk iki basamak (25) birlikte alınır ve bölüm dört değil, ÜÇ basamaklı çıkar.', goster: ['satir0', 'toplam', 'birim'] },
      ],
    },
    {
      baslik: '2) Önce çarp, sonra paylaştır',
      s: 'Bir atölyede 8 gün boyunca günde 1248 düğme üretildi. Düğmeler 4 kutuya eşit kondu. Her kutuda kaç düğme oldu?',
      serit: { birimAd: 'düğme', satirlar: [{ ad: '4 kutu', birim: 4 }], toplam: 9984 },
      adimlar: [
        { yazi: 'Atölye bir günde 1248 düğme üretiyor ve bu iş 8 gün sürüyor. Kutulara koymadan önce toplam üretimi bulmalıyız.', islem: '1248x8' },
        { yazi: '8 günde 9984 düğme üretildi. Şimdi bunlar 4 kutuya eşit konacak; dört eşit kutu çizelim.', goster: ['satir0'] },
        { yazi: 'Dört kutu hep birlikte 9984 düğme eder.', goster: ['satir0', 'toplam'] },
        { yazi: 'Bir kutu kaç düğme? 9984’ü 4 eşit kutuya paylaştırırız.', goster: ['satir0', 'toplam'], islem: '9984:4' },
        { yazi: 'Her kutuda 2496 düğme var. Burada iki işlem vardı: önce ÇARPTIK, sonra BÖLDÜK. Sırayı değiştirirsek cevap bozulur.', goster: ['satir0', 'toplam', 'birim'] },
      ],
    },
  ],
  "css": ".tablo td{height:10mm}.cizgi{height:6mm} .blok:has(.bgorsel){display:flow-root} .sayfa:first-child .cizgi{height:8mm}.sayfa:first-child .tablo td{height:14mm}"
};
