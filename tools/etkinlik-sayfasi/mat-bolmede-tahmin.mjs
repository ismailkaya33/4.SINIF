// Hafta 14–15: PNG çizgi resimler; yerel baskı, commit/push yok.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "kazanimlar": [
    "M.4.1.5.4"
  ],
  "ders": "Matematik",
  "konu": "Bölme İşlemi",
  "baslik": "Bölmede Tahmin",
  "gorsel": true,
  "sayfalar": [
    [
      {
        "tur": "metin",
        "baslik": "Yaklaştır, böl, karşılaştır",
        "metin": [
          "Bu kâğıtta bölüneni en yakın yüzlüğe yuvarla, böleni değiştirme. Tahmin kesin sonuç değildir. Sonra gerçek bölümü bul; farkı ve tahminin az mı çok mu olduğunu belirt."
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Tahmin laboratuvarı",
        "yonerge": "Bölüneni en yakın yüzlüğe yuvarla. Son sütuna tahmin ile gerçek bölümün farkını yaz.",
        "basliklar": [
          "İşlem",
          "Yuvarlanan",
          "Tahmin",
          "Gerçek",
          "Fark"
        ],
        "satirYuk": 17,
        "satirlar": [
          [
            "3564 : 6",
            "[3600]",
            "[600]",
            "[594]",
            "[6]"
          ],
          [
            "6273 : 9",
            "[6300]",
            "[700]",
            "[697]",
            "[3]"
          ],
          [
            "4832 : 8",
            "[4800]",
            "[600]",
            "[604]",
            "[4]"
          ],
          [
            "7556 : 4",
            "[7600]",
            "[1900]",
            "[1889]",
            "[11]"
          ]
        ]
      },
      {
        "tur": "kareli",
        "genis": true,
        "baslik": "Gerçek sonuçları denetle",
        "sutun": 3,
        "islemler": [
          "3564:6",
          "6273:9",
          "4832:8"
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Hata avı",
        "sorular": [
          {
            "s": "“3564 en yakın yüzlüğe 3500 olur; çünkü yüzler basamağı 5.” diyen öğrencinin hatasını düzelt. Hangi basamağa bakılmalı?",
            "satir": 3,
            "cevap": "Onlar basamağı 6 olduğundan yukarı yuvarlanır: 3600."
          },
          {
            "s": "“6273’ü 6300 yaptım. Tahminim gerçek sonuçtan küçüktür.” diyen öğrenciye gerekçeli yanıt ver.",
            "satir": 3,
            "cevap": "Bölünen büyütülüp aynı bölen korunduğundan tahmin büyüktür. Tahmin 700, gerçek 697; fark 3."
          }
        ]
      },
      {
        "tur": "bosluk",
        "baslik": "Karşılaştırma dili",
        "kutu": [
          "büyük",
          "küçük",
          "aynı"
        ],
        "maddeler": [
          "Bölünen yukarı yuvarlanır, bölen korunursa tahmin gerçek bölümden [büyük] olur.",
          "Bölünen aşağı yuvarlanır, bölen korunursa tahmin gerçek bölümden [küçük] olur.",
          "Bölünen değişmezse sonuç [aynı] kalır."
        ]
      }
    ],
    [
      {
        "tur": "problem",
        "baslik": "Bilet planı",
        "sorular": [
          {
            "s": "Bir gösterinin 5632 bileti 8 gişeye eşit verilecek. 5632’yi en yakın yüzlüğe yuvarlayarak gişe başına bilet sayısını tahmin et. Gerçek sonuçtan farkını bul.",
            "yer": 38,
            "verilen": "5632 bilet; 8 gişe.",
            "istenen": "Tahmin ve gerçek bölümün farkı.",
            "islem": "5632:8",
            "cozum": "5632 → 5600; 5600 : 8 = 700. Gerçek bölüm 704.",
            "cevap": "Yüzlüğe yuvarlama tahmini 700; tam bölüm karşılaştırmasında 4 eksiktir."
          }
        ],
        "gorsel": "Baski/_Kaynaklar/Matematik/Bölme İşlemi/resim/tahmin-gise.png",
        "gorselGen": "36mm"
      },
      {
        "tur": "yaz",
        "baslik": "Tahmin seç ve savun",
        "sorular": [
          {
            "s": "4186 : 7 için 4200 : 7 mi, 4900 : 7 mi daha yakın tahmin verir? Bölünenler arasındaki uzaklıklarla açıkla.",
            "satir": 4,
            "cevap": "4200 daha yakındır: uzaklığı 14, diğerinin 714. Gerçek 598; tahmin 600."
          },
          {
            "s": "“Tahmin ile gerçek bölüm farkını bulmak için yalnız bölünenlerin farkını almak yeter.” sözünü 4832 : 8 için düzelt.",
            "satir": 3,
            "cevap": "4832 ile 4800 farkı 32’dir. Bölüm farkı için 32’yi 8’e böleriz; fark 4 olur."
          },
          {
            "s": "7556 : 4 işleminde 7600’e yuvarladığında tahminin yönünü hesap yapmadan açıkla.",
            "satir": 3,
            "cevap": "Bölünen büyüdü, bölen aynı kaldı; tahmin gerçek bölümden büyüktür."
          }
        ]
      },
      {
        "tur": "siniflandir",
        "baslik": "En yakın yüzlüğe yuvarla",
        "gruplar": [
          {
            "ad": "Bölünen büyür",
            "uyeler": [
              "2472 : 4",
              "8672 : 8"
            ]
          },
          {
            "ad": "Bölünen küçülür",
            "uyeler": [
              "5124 : 6",
              "9344 : 8"
            ]
          }
        ]
      },
      {
        "tur": "sifre",
        "baslik": "Tahmin şifresi",
        "kelime": "AZ",
        "sorular": [
          {
            "s": "2944 en yakın yüzlüğe hangisine yuvarlanır?",
            "sec": [
              "2900",
              "3000",
              "2940"
            ],
            "d": 0
          },
          {
            "s": "2944 : 4 için 2900 : 4 tahmini gerçek bölümden nasıldır?",
            "sec": [
              "Fazla",
              "Eksik",
              "Eşit"
            ],
            "d": 1
          }
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Tahminin kullanımı",
        "sorular": [
          {
            "s": "Bir hesabın yaklaşık sonucunu bilmek, kesin hesabındaki büyük bir hatayı nasıl fark ettirir? Kendi örneğini yaz.",
            "satir": 3,
            "cevap": "Örnek: 2944 : 4 yaklaşık 725’tir. 74 gibi bir sonuç tahminden çok uzaktır; basamak hatasını araştırırım."
          }
        ]
      }
    ]
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözüm (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: 'Yuvarla, böl, sonra gerçekle karşılaştır',
      s: 'Bir gösterinin 5632 bileti 8 gişeye eşit verilecek. 5632’yi en yakın yüzlüğe yuvarlayarak gişe başına bilet sayısını tahmin et. Gerçek sonuçtan farkını bul.',
      serit: { birimAd: 'bilet', satirlar: [{ ad: '8 gişe', birim: 8 }], toplam: 5600 },
      adimlar: [
        { yazi: '5632 bileti 8 gişeye eşit dağıtacağız. 5632’yi zihinden 8’e bölmek kolay değil. Önce yaklaşık cevabı, yani bir TAHMİN bulalım.' },
        { yazi: 'Tahmin için bölüneni en yakın yüzlüğe yuvarlarız. 5632’de onlar basamağı 3; 5’ten küçük olduğu için aşağı yuvarlanır: 5600. Böleni hiç değiştirmeyiz.' },
        { yazi: 'Artık kolay bir resim var: 5600 bileti 8 eşit gişeye paylaştıralım.', goster: ['satir0', 'toplam'] },
        { yazi: '56’nın içinde 8 tam 7 kere vardır; sonuna iki sıfır eklenir.', goster: ['satir0', 'toplam'], islem: '5600:8' },
        { yazi: 'Tahminimiz: her gişeye yaklaşık 700 bilet. Şimdi gerçek sonuca bakalım.', goster: ['satir0', 'toplam', 'birim'], islem: '5632:8' },
        { yazi: 'Gerçek sonuç 704, tahmin 700. Fark 4. Bölüneni KÜÇÜLTTÜĞÜMÜZ (5632 yerine 5600 aldığımız) için tahminimiz gerçek sonuçtan küçük çıktı.', goster: ['satir0', 'toplam', 'birim'], islem: '704-700' },
      ],
    },
  ],
  "css": ".sayfa:nth-child(2) .cizgi{height:8mm}.sayfa:nth-child(2) .blok{margin-bottom:4mm;padding:3mm}.sayfa:nth-child(2) .cizgi{height:9mm} .blok:has(.bgorsel){display:flow-root}"
};
