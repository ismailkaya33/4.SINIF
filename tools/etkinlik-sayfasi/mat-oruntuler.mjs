// M.4.1.1.6 — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  "ders": "Matematik",
  "baslik": "Sayı Örüntüleri",
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Eksikleri tamamla",
        "maddeler": [
          "125, 150, [175], 200, [225], 250",
          "960, 920, [880], [840], 800, 760",
          "1 250, [1 500], 1 750, [2 000], 2 250",
          "[3 600], 3 450, [3 300], 3 150, 3 000",
          "5 040, 5 015, [4 990], [4 965], 4 940"
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Kuralı sözle yaz",
        "basliklar": [
          "Örüntü",
          "Kural"
        ],
        "satirlar": [
          [
            "240, 270, 300, 330",
            "[30’ar artar.]"
          ],
          [
            "2 400, 2 200, 2 000, 1 800",
            "[200’er azalır.]"
          ],
          [
            "75, 150, 225, 300",
            "[75’er artar.]"
          ],
          [
            "980, 945, 910, 875",
            "[35’er azalır.]"
          ],
          [
            "4 500, 4 250, 4 000, 3 750",
            "[250’şer azalır.]"
          ],
          [
            "105, 210, 315, 420",
            "[105’er artar.]"
          ]
        ],
        "satirYuk": "9mm"
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Kuraldan örüntüye",
        "sorular": [
          {
            "s": "320’den başlayıp 45’er artan örüntünün ilk altı terimini yaz. Son terimle ilk terim arasındaki farkı hesapla.",
            "cevap": "320, 365, 410, 455, 500, 545. Fark: 545 − 320 = 225.",
            "satir": 3
          },
          {
            "s": "1 800’den başlayıp 125’er azalan örüntünün ilk altı terimini yaz. Altı terime ulaşmak için kaç kez çıkarma yaptın?",
            "cevap": "1 800, 1 675, 1 550, 1 425, 1 300, 1 175. Beş kez çıkarma yapılır.",
            "satir": 3
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Yanlış terimi onar",
        "sorular": [
          {
            "s": "Kaan 650’den başlayıp 75’er azaltarak “650, 575, 500, 435, 350” yazdı. Yanlış terimi bul, düzelt ve komşu terimlerle kontrol et.",
            "cevap": "435 yerine 425 olmalı. 500 − 75 = 425; 425 − 75 = 350.",
            "satir": 3
          }
        ]
      }
    ],
    [
      {
        "tur": "html",
        "genis": true,
        "baslik": "Yan yana kibrit kareleri",
        "yonerge": "Her çizgi bir kibrittir. Yan yana kareler bir kenarı ortak kullanır. Şekilleri sayarak sonraki tabloyu doldur.",
        "html": "<svg viewBox=\"0 0 500 75\" style=\"width:100%;display:block\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"black\" stroke-width=\"2\"><path d=\"M20 15h35v35H20z M150 15h70v35h-70z M185 15v35 M310 15h105v35H310z M345 15v35 M380 15v35\"/></g><g font-size=\"13\" text-anchor=\"middle\"><text x=\"38\" y=\"70\">1. adım</text><text x=\"185\" y=\"70\">2. adım</text><text x=\"362\" y=\"70\">3. adım</text></g></svg>",
        "anahtarHtml": "<svg viewBox=\"0 0 500 75\" style=\"width:100%;display:block\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" stroke=\"black\" stroke-width=\"2\"><path d=\"M20 15h35v35H20z M150 15h70v35h-70z M185 15v35 M310 15h105v35H310z M345 15v35 M380 15v35\"/></g><g font-size=\"13\" text-anchor=\"middle\"><text x=\"38\" y=\"70\">1. adım</text><text x=\"185\" y=\"70\">2. adım</text><text x=\"362\" y=\"70\">3. adım</text></g></svg>"
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Şekilden sayıya",
        "basliklar": [
          "Adım",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10"
        ],
        "satirlar": [
          [
            "Kibrit sayısı",
            "[4]",
            "[7]",
            "[10]",
            "[13]",
            "[16]",
            "[19]",
            "[22]",
            "[25]",
            "[28]",
            "[31]"
          ],
          [
            "Kare sayısı",
            "1",
            "2",
            "3",
            "[4]",
            "[5]",
            "[6]",
            "[7]",
            "[8]",
            "[9]",
            "[10]"
          ]
        ],
        "yonerge": "Kuralı sürdür. Onuncu adıma kadar her sütunu doldur.",
        "satirYuk": "9mm"
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Kuralı açıkla, geriye düşün",
        "sorular": [
          {
            "s": "Her yeni kare için neden 4 değil 3 kibrit eklenir? 22 kibrit kullanılan adımda kaç kare vardır? Tabloyla kontrol et.",
            "cevap": "Bir kenar önceki kareyle ortaktır, yalnız üç yeni kenar eklenir. 22 kibrit 7. adımda kullanılır; 7 kare vardır.",
            "satir": 3
          },
          {
            "s": "Ece onuncu adımdaki kibrit sayısını 4 + 10 × 3 = 34 buldu. Hatasını açıkla ve doğru hesabı yaz.",
            "cevap": "İlk kare zaten 4 kibrittir. Onuncu adıma ulaşmak için 9 kez 3 eklenir: 4 + 9 × 3 = 31.",
            "satir": 3
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Örüntü dedektifi",
        "sorular": [
          {
            "s": "Bir örüntü 180, 210, 240 diye başlıyor ve aynı miktarda artıyor. Tablo oluşturarak 10. terime ulaş. 390 kaçıncı terimdir?",
            "cevap": "1–10. terimler: 180, 210, 240, 270, 300, 330, 360, 390, 420, 450. 10. terim 450; 390, 8. terimdir.",
            "satir": 3
          },
          {
            "s": "Bir örüntüde 3. terim 560, 5. terim 640’tır. Her adımda aynı miktarda artıyorsa artış kaçtır? İlk beş terimi yaz.",
            "cevap": "İki adımda artış 80; bir adımda 40. Terimler 480, 520, 560, 600, 640.",
            "satir": 3
          }
        ]
      }
    ]
  ]
};
