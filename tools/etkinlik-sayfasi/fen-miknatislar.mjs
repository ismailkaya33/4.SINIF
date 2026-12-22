// FB.4.? Mıknatıslar — kazanım kodu doğrulanmalı
// RESİM miknatis-ceker-cekmez.png: Çubuk mıknatısa yapışan ataşlar ve çivi; ayrı duran tahta kalem, plastik tarak ve alüminyum kutu.
// RESİM miknatis-kutuplar.png: Üstte uzaklaşan, altta birleşen iki çift çubuk mıknatıs ve küçük bir U mıknatıs.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Fen",
  "konu": "Mıknatıslar",
  "baslik": "Mıknatıslar",
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Mıknatısın özellikleri",
        "gorsel": "Baski/_Kaynaklar/Fen Bilimleri/Mıknatıslar/resim/miknatis-ceker-cekmez.png",
        "gorselGen": "30mm",
        "kutu": [
          "demir",
          "nikel",
          "kobalt",
          "kuzey",
          "güney",
          "kutuplarında",
          "ortasında"
        ],
        "maddeler": [
          "Mıknatıs [demir], [nikel] ve [kobalt] içeren cisimleri çeker.",
          "İki kutbu vardır: N ile gösterilen [kuzey], S ile gösterilen [güney].",
          "Çekim [kutuplarında] en güçlü, [ortasında] en zayıftır."
        ]
      },
      {
        "tur": "siniflandir",
        "genis": true,
        "baslik": "Malzemeyi düşün, grubu seç",
        "yonerge": "Cisimleri çeker / çekmez diye ayır. Metal olanların hepsi aynı gruba mı girdi?",
        "gruplar": [
          {
            "ad": "Mıknatıs çeker",
            "uyeler": [
              "ataş",
              "toplu iğne",
              "demir çivi",
              "çelik vida",
              "makas ağzı"
            ]
          },
          {
            "ad": "Mıknatıs çekmez",
            "uyeler": [
              "tahta kalem",
              "plastik tarak",
              "alüminyum kutu",
              "bakır tel",
              "cam bardak"
            ]
          }
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Karşılaşan kutuplar",
        "gorsel": "Baski/_Kaynaklar/Fen Bilimleri/Mıknatıslar/resim/miknatis-kutuplar.png",
        "gorselGen": "30mm",
        "yonerge": "Karşı karşıya gelen kutuplar için iter / çeker yaz.",
        "basliklar": [
          "Kutuplar",
          "Sonuç"
        ],
        "genislik": [
          "45%",
          "55%"
        ],
        "ortala": true,
        "satirlar": [
          [
            "N – N",
            "[iter]"
          ],
          [
            "S – S",
            "[iter]"
          ],
          [
            "N – S",
            "[çeker]"
          ],
          [
            "S – N",
            "[çeker]"
          ]
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Şekillerin şifresi",
        "kelime": "UÇ",
        "sorular": [
          {
            "s": "Ortası delik halka ile disk mıknatısı ayıran özellik hangisi?",
            "sec": [
              "Halkanın ortası deliktir.",
              "İkisi de U biçimindedir.",
              "Disk uzun bir çubuktur."
            ],
            "d": 0
          },
          {
            "s": "Resimdeki küçük mıknatıs hangi biçimdedir?",
            "sec": [
              "Disk",
              "U (at nalı)",
              "Halka"
            ],
            "d": 1
          }
        ]
      }
    ],
    [
      {
        "tur": "metin",
        "genis": true,
        "baslik": "Ada ile Umut'un deneyi",
        "metin": [
          "Ada kâğıdın üstüne bir ataş ve plastik düğme koydu. Mıknatısı kâğıdın altında gezdirdi. Ataş hareket etti, düğme etmedi. Umut bir cam bardağın içindeki suya demir çivi koydu. Mıknatısı bardağın dışından yaklaştırınca çivi ona doğru geldi. Çocuklar sonuçları karşılaştırdı."
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Deney bize ne söylüyor?",
        "sorular": [
          {
            "s": "İki denemede hangi cisimler çekildi? Mıknatısın etkisi hangi maddelerin içinden geçti?",
            "satir": 2,
            "cevap": "Ataş ve demir çivi çekildi. Etki ilkinde kâğıdın, ikincisinde cam ve suyun içinden geçti."
          },
          {
            "s": "Elif: “Arada bir madde varsa çekim olmaz.” Hangi gözlem bu fikri çürütür?",
            "satir": 2,
            "cevap": "Arada cam ve su varken demir çivinin mıknatısa yaklaşması bu fikri çürütür."
          }
        ]
      },
      {
        "tur": "eslestir",
        "genis": true,
        "baslik": "Günlük yaşamda iş başında",
        "yonerge": "Kullanım yerini uygun işle eşleştir.",
        "ciftler": [
          [
            "Hurdalık vinci",
            "Demiri öteki atıklardan ayırma"
          ],
          [
            "Buzdolabı kapağı",
            "Kapağın kapalı kalması"
          ],
          [
            "Pusula",
            "Yönü bulmaya yardım etme"
          ],
          [
            "Yazı tahtası mıknatısı",
            "Kâğıdı tahtada tutma"
          ]
        ]
      },
      {
        "tur": "dy",
        "genis": true,
        "baslik": "Bilgiyi ve güvenliği kontrol et",
        "maddeler": [
          [
            "Karton, plastik ve ince tahta arada olsa da mıknatısın etkisi geçebilir.",
            true
          ],
          [
            "Kâğıt, kumaş, lastik ve altın mıknatısın çektiği maddelerdir.",
            false
          ],
          [
            "Pusula ve bazı oyuncaklar mıknatısın kullanım alanlarıdır.",
            true
          ],
          [
            "Küçük mıknatıs yutmak çok tehlikelidir.",
            true
          ],
          [
            "Mıknatıs, manyetik şeritli banka kartına yaklaştırılabilir.",
            false
          ]
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Hatayı bul",
        "sorular": [
          {
            "s": "Can: “Bütün metaller mıknatısa yapışır.” Çivi ile bakır teli karşılaştırarak düzelt.",
            "satir": 2,
            "cevap": "Demir çivi çekilir; bakır tel çekilmez. Her metal mıknatısa yapışmaz."
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Yeni kullanım fikri",
        "sorular": [
          {
            "s": "Günlük bir sorun seç. Mıknatısla nasıl çözersin? Çekilecek malzemeyi de belirt.",
            "satir": 5,
            "cevap": "Örnek: Dikiş kutusunda toplu iğneler dağılıyor. Kutuya mıknatıslı bir bölüm eklerim; toplu iğneleri bir arada tutar."
          }
        ]
      }
    ]
  ],
  "css": ".blok { margin-bottom:1.4mm; padding:1.2mm 2.2mm; } .cizgi { height:5mm; } .cizgi.k { height:5.5mm; }"
};
