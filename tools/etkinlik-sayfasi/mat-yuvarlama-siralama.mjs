// M.4.1.1.4, M.4.1.1.5 — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  "ders": "Matematik",
  "baslik": "Yuvarlama ve Sıralama",
  "sayfalar": [
    [
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "İki ayrı yuvarlama",
        "basliklar": [
          "Sayı",
          "En yakın onluk",
          "En yakın yüzlük"
        ],
        "satirlar": [
          [
            "344",
            "[340]",
            "[300]"
          ],
          [
            "345",
            "[350]",
            "[300]"
          ],
          [
            "950",
            "[950]",
            "[1 000]"
          ],
          [
            "995",
            "[1 000]",
            "[1 000]"
          ],
          [
            "7 849",
            "[7 850]",
            "[7 800]"
          ],
          [
            "12 550",
            "[12 550]",
            "[12 600]"
          ]
        ],
        "satirYuk": "9mm"
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Sayı doğrusunda uzaklık",
        "basliklar": [
          "Sayı",
          "Sol onluk",
          "Sağ onluk",
          "Sola uzaklık",
          "Sağa uzaklık",
          "Yuvarlanan"
        ],
        "satirlar": [
          [
            "672",
            "670",
            "680",
            "[2]",
            "[8]",
            "[670]"
          ],
          [
            "675",
            "670",
            "680",
            "[5]",
            "[5]",
            "[680]"
          ],
          [
            "678",
            "670",
            "680",
            "[8]",
            "[2]",
            "[680]"
          ]
        ],
        "yonerge": "670 ───── 675 ───── 680 doğrusunu düşün. Eşit uzaklıkta sağdaki onluğu seç.",
        "satirYuk": "9mm"
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Sonuçtan başlangıca",
        "sorular": [
          {
            "s": "En yakın onluğa yuvarlanınca 350 olan bütün doğal sayıları yaz. En küçük ve en büyük sayıyı nasıl seçtiğini açıkla.",
            "cevap": "345, 346, 347, 348, 349, 350, 351, 352, 353, 354. 345 yukarı yuvarlanır; 355 artık 360’a gider.",
            "satir": 3
          },
          {
            "s": "En yakın yüzlüğe yuvarlanınca 2 400 olan en küçük ve en büyük doğal sayıları bul. Bu aralıkta kaç doğal sayı vardır?",
            "cevap": "En küçük 2 350, en büyük 2 449. 2 449 − 2 350 + 1 = 100 sayı vardır.",
            "satir": 3
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Hata avcısı",
        "sorular": [
          {
            "s": "Ece, 995’i en yakın onluğa 990, en yakın yüzlüğe 900 olarak yuvarladı. İki sonucu da düzelt ve hangi basamağa bakıldığını belirt.",
            "cevap": "İkisi de 1 000 olur. Onluğa yuvarlarken birler basamağındaki 5’e; yüzlüğe yuvarlarken onlar basamağındaki 9’a bakılır.",
            "satir": 3
          }
        ]
      }
    ],
    [
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Karşılaştır: <, > veya = yaz",
        "maddeler": [
          "304 050 [>] 304 005",
          "99 999 [<] 100 000",
          "450 032 [<] 450 320",
          "70 009 [=] 70 009",
          "608 700 [>] 608 070",
          "120 999 [<] 121 000"
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Sıralama atölyesi",
        "basliklar": [
          "Sayılar",
          "İstenen sıra"
        ],
        "satirlar": [
          [
            "45 070; 45 700; 45 007; 45 770; 45 077",
            "?Küçükten büyüğe: 45 007 < 45 070 < 45 077 < 45 700 < 45 770"
          ],
          [
            "305 010; 350 001; 305 100; 350 010; 305 001; 350 100",
            "?Büyükten küçüğe: 350 100 > 350 010 > 350 001 > 305 100 > 305 010 > 305 001"
          ]
        ],
        "yonerge": "Her satırdaki bütün sayıları belirtilen yönde sırala.",
        "satirYuk": "9mm"
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Eksik rakamı araştır",
        "sorular": [
          {
            "s": "45 □32 > 45 832 ise □ yerine hangi rakamlar yazılabilir? Eşitlik durumunu da düşünerek açıkla.",
            "cevap": "Yalnız 9. 8 yazılırsa eşit olur; küçük rakamlar eşitsizliği sağlamaz.",
            "satir": 3
          },
          {
            "s": "3□ 540 < 32 540 ise □ yerine hangi rakamlar gelebilir? Her olası sayıyı yaz.",
            "cevap": "0 veya 1; sayılar 30 540 ve 31 540’tır. 2 eşitlik oluşturur.",
            "satir": 3
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "İki koşulu birlikte kullan",
        "sorular": [
          {
            "s": "Bir doğal sayı 2 375’ten büyük, 2 390’dan küçüktür. En yakın onluğa yuvarlanınca 2 380 olur. Hangi sayılar olabilir?",
            "cevap": "2 376, 2 377, 2 378, 2 379, 2 380, 2 381, 2 382, 2 383, 2 384.",
            "satir": 3
          },
          {
            "s": "Mert, “Altı basamaklı iki sayıda son üç rakamı büyük olan sayı daha büyüktür.” diyor. 120 999 ile 121 000’i karşılaştırarak hatasını açıkla.",
            "cevap": "120 999 < 121 000. Soldan başlayarak karşılaştırılır; binler basamağındaki ilk fark sonucu belirler.",
            "satir": 3
          }
        ]
      }
    ]
  ]
};
