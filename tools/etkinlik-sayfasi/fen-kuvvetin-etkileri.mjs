// FB.4.3 Kuvvetin Etkileri — kazanım kodu doğrulanmalı
// RESİM kuvvet-itme-cekme.png: Bir çocuk alışveriş arabasını itiyor, diğeri çekmeceyi çekiyor (iki sahne yan yana).
// RESİM kuvvet-sekil.png: Elle sıkılan sünger ve elde ezilmiş oyun hamuru yan yana.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Fen",
  "konu": "Kuvvetin Etkileri",
  "baslik": "Kuvvetin Etkileri",
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Etkiyi fark et",
        "gorsel": "Baski/_Kaynaklar/Fen Bilimleri/Kuvvetin Etkileri/resim/kuvvet-itme-cekme.png",
        "gorselGen": "30mm",
        "kutu": [
          "itme",
          "çekme",
          "kuvvet",
          "etkisini",
          "uzaklaştırır",
          "yaklaştırır"
        ],
        "maddeler": [
          "[itme] ya da [çekme] etkisine [kuvvet] denir.",
          "Kuvvetin kendisini görmeyiz; cisim üzerindeki [etkisini] görürüz.",
          "İtme cismi bizden [uzaklaştırır]; çekme bize [yaklaştırır]."
        ]
      },
      {
        "tur": "siniflandir",
        "genis": true,
        "baslik": "Hareketi nasıl başlatırız?",
        "yonerge": "Belirtilen hareketleri iki gruba ayır.",
        "gruplar": [
          {
            "ad": "İtme",
            "uyeler": [
              "Düğmeyi parmakla içeri bastırma",
              "Oyuncak kamyonu ileri iteleme",
              "Kitabı masada ileri kaydırma",
              "Duran kızağı arkadan ileri itme"
            ]
          },
          {
            "ad": "Çekme",
            "uyeler": [
              "Fermuarın ucunu kendine çekme",
              "Perde ipini aşağı çekme",
              "Çorabı ucundan kendine doğru çekme",
              "Mıknatısın ataşı kendine yaklaştırması"
            ]
          }
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Gözlenen değişimi adlandır",
        "yonerge": "Yalnız anlatılan değişimi yaz: hareket ettirir, durdurur, hızlandırır, yavaşlatır, yönünü değiştirir, şeklini değiştirir.",
        "basliklar": [
          "Olay",
          "Kuvvetin etkisi"
        ],
        "genislik": [
          "65%",
          "35%"
        ],
        "satirlar": [
          [
            "Duran oyuncak trene dokununca tren ilerledi.",
            "[hareket ettirir]"
          ],
          [
            "Yuvarlanan bilyeyi elimizle tamamen tuttuk.",
            "[durdurur]"
          ],
          [
            "Dönen atlıkarıncayı elle itince daha hızlı döndü.",
            "[hızlandırır]"
          ],
          [
            "Fren yapılan bisiklet durmadan daha yavaş gitti.",
            "[yavaşlatır]"
          ],
          [
            "Gelen pinpon topu rakete çarpıp geri döndü.",
            "[yönünü değiştirir]"
          ],
          [
            "Merdane, hamur parçasını yassılaştırdı.",
            "[şeklini değiştirir]"
          ]
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Etkinin şifresi",
        "kelime": "İZ",
        "sorular": [
          {
            "s": "Giden bir kaykayın durması neyi gösterir?",
            "sec": [
              "Kuvvet hareketi durdurabilir.",
              "Yalnız şekil değişir.",
              "Kuvvet uygulanmamıştır."
            ],
            "d": 0
          },
          {
            "s": "Bir nesnenin biçimi değişti. Hangi sonuç kesindir?",
            "sec": [
              "Mutlaka hızlandı.",
              "Kuvvetin şekle etkisi görüldü.",
              "Mutlaka bize yaklaştı."
            ],
            "d": 1
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Hatayı bul",
        "sorular": [
          {
            "s": "Can: “Kuvvet yalnız hareket eden cisme uygulanır.” Duran bir cisim örneğiyle düşüncesini düzelt.",
            "satir": 2,
            "cevap": "Duran cisme de kuvvet uygulanır. Duran sandalyeyi çekerek hareket ettirebiliriz."
          }
        ]
      }
    ],
    [
      {
        "tur": "siniflandir",
        "genis": true,
        "baslik": "Kuvvet kalkınca ne olur?",
        "gorsel": "Baski/_Kaynaklar/Fen Bilimleri/Kuvvetin Etkileri/resim/kuvvet-sekil.png",
        "gorselGen": "30mm",
        "yonerge": "Cisimleri koparmadan veya kırmadan şekillerini değiştirdiğimizi düşün. Serbest bırakılınca eski şekline dönmesine göre ayır.",
        "gruplar": [
          {
            "ad": "Eski şekline döner",
            "uyeler": [
              "Sünger",
              "Yay",
              "Lastik top",
              "Paket lastiği"
            ]
          },
          {
            "ad": "Eski şekline dönmez",
            "uyeler": [
              "Oyun hamuru",
              "Kil",
              "Buruşturulmuş kâğıt",
              "Ezilmiş teneke kutu"
            ]
          }
        ]
      },
      {
        "tur": "metin",
        "genis": true,
        "baslik": "Parktaki deneme",
        "metin": [
          "Ada önce duran oyuncak arabayı itti. İkinci itişte araba hızlandı. Umut arabayı eliyle durdurdu. Ada duran lastik topa vurunca top ilerledi ve bir an yassılaştı. Sonra eski şekline döndü."
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Olayların sırası",
        "yonerge": "Parçadaki araba olaylarını oluş sırasına göre 1, 2, 3 ile numarala. Etkisini yaz.",
        "basliklar": [
          "Olay",
          "Sıra",
          "Etki"
        ],
        "satirlar": [
          [
            "Umut'un arabayı tutması",
            "[3]",
            "[durdurma]"
          ],
          [
            "Ada'nın ilk itişi",
            "[1]",
            "[hareket ettirme]"
          ],
          [
            "Ada'nın ikinci itişi",
            "[2]",
            "[hızlandırma]"
          ]
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "İki etkiyi ayırt et",
        "sorular": [
          {
            "s": "Parçadaki topa vurma olayında aynı anda görülen iki kuvvet etkisini yaz.",
            "satir": 2,
            "cevap": "Duran top hareket etti. Topun şekli bir an değişti."
          },
          {
            "s": "Elif: “Kuvvet kalkınca her cisim eski şekline döner.” Kil ile paket lastiğini karşılaştırarak düzelt.",
            "satir": 2,
            "cevap": "Her cisim dönmez. Şekli değişen kil eski şekline kendiliğinden dönmez; gerilen paket lastiği serbest bırakılınca döner."
          }
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Şekil şifresi",
        "kelime": "EL",
        "sorular": [
          {
            "s": "Sıkılan sünger bırakılınca açılıyor. Hangisi doğrudur?",
            "sec": [
              "Hiç şekil değiştirmedi.",
              "Eski şekline döndü.",
              "Kâğıt gibi kaldı."
            ],
            "d": 1
          },
          {
            "s": "Düz kâğıdı buruşturduk. Elimizi açınca ne olur?",
            "sec": [
              "Kendiliğinden dümdüz olmaz.",
              "Hemen ilk şekline döner.",
              "Şekli hiç değişmez."
            ],
            "d": 0
          }
        ]
      },
      {
        "tur": "dy",
        "genis": true,
        "baslik": "Son karar",
        "maddeler": [
          [
            "Bir cisimde aynı anda iki kuvvet etkisi görülebilir.",
            true
          ],
          [
            "Kuvvet sadece cisimleri hızlandırır.",
            false
          ],
          [
            "Oyun hamurunun ezilmesi şekil değişimine örnektir.",
            true
          ],
          [
            "Yavaşlayan her cisim o anda tamamen durmuştur.",
            false
          ]
        ]
      }
    ]
  ],
  "css": ".blok { margin-bottom:1.4mm; padding:1.2mm 2.2mm; } .cizgi { height:5.8mm; } .cizgi.k { height:5.5mm; } .cizgi { height:5mm; }"
};
