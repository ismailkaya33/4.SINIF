// RESİM dogal-vadi.png: Kendiliğinden oluşmuş dağ, akarsu ve orman içeren bir vadi çizilecek.
// RESİM cevre-manzara.png: Dağ, dere, köprü, tarla, baraj gölü ve düzenlenmiş park içeren bir manzara çizilecek.
// SB.4.3.3 — kazanım kodu yıllık plandan; içerik MEB 4. sınıf.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Sosyal",
  "konu": "Doğal ve Beşerî Unsurlar",
  "baslik": "Doğal ve Beşerî Unsurlar",
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Oluşumunu düşün",
        "gorsel": "Baski/_Kaynaklar/Sosyal Bilgiler/Doğal ve Beşerî Unsurlar/resim/dogal-vadi.png",
        "gorselGen": "30mm",
        "kutu": [
          "doğal",
          "beşerî",
          "oluşumuna",
          "insan"
        ],
        "maddeler": [
          "Kendiliğinden oluşan unsurlara [doğal] unsur denir.",
          "İnsanların yaptığı ya da düzenlediği unsurlara [beşerî] unsur denir.",
          "Bir unsuru sınıflandırırken rengine değil [oluşumuna] bakarız.",
          "Tarla düzenlenirken [insan] emeği vardır."
        ]
      },
      {
        "tur": "siniflandir",
        "genis": true,
        "baslik": "Kartları iki gruba ayır",
        "gruplar": [
          {
            "ad": "Doğal unsurlar",
            "uyeler": [
              "dağ",
              "akarsu",
              "göl",
              "mağara",
              "vadi"
            ]
          },
          {
            "ad": "Beşerî unsurlar",
            "uyeler": [
              "yol",
              "köprü",
              "baraj",
              "baraj gölü",
              "tarla",
              "park ağaçlığı"
            ]
          }
        ]
      },
      {
        "tur": "dy",
        "genis": true,
        "baslik": "Yeşil olan her yer doğal mı?",
        "yonerge": "Doğruya D, yanlışa Y yaz. Yanlış cümleleri sözlü olarak düzelt.",
        "maddeler": [
          [
            "İnsanların düzenlediği meyve bahçesi beşerîdir.",
            true
          ],
          [
            "Baraj gölü su içerdiği için doğal unsurdur.",
            false
          ],
          [
            "Dere kendiliğinden oluşur.",
            true
          ],
          [
            "Doğal orman ile düzenlenmiş park aynı yolla oluşur.",
            false
          ]
        ]
      },
      {
        "tur": "eslestir",
        "genis": true,
        "baslik": "İpucu ile unsuru eşleştir", "fazla": ["Baraj gölü"],
        "ciftler": [
          [
            "Akarsuyun yıllar içinde açtığı dik yamaçlı, çok derin vadi",
            "Kanyon"
          ],
          [
            "İnsanların trenler için döşediği ulaşım hattı",
            "Demir yolu"
          ],
          [
            "Yer altından kendiliğinden çıkan sıcak su",
            "Sıcak su kaynağı"
          ]
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Gerekçeni yaz",
        "sorular": [
          {
            "s": "Bir yapı çok eski olunca doğal unsura dönüşür mü? Bir örnekle açıkla.",
            "cevap": "Hayır. Eski bir saray insanlarca yapıldığı için beşerîdir.",
            "satir": 2
          },
          {
            "s": "Bir unsurun canlı olması, doğal olduğunu tek başına kanıtlar mı?",
            "cevap": "Hayır. İnsanların düzenlediği çay tarlası beşerîdir.",
            "satir": 1
          }
        ]
      }
    ],
    [
      {
        "tur": "metin",
        "genis": true,
        "baslik": "Manzarayı sözcüklerle incele",
        "gorsel": "Baski/_Kaynaklar/Sosyal Bilgiler/Doğal ve Beşerî Unsurlar/resim/cevre-manzara.png",
        "gorselGen": "30mm",
        "metin": [
          "Dağın eteğinde doğal dere ve orman vardır. İnsanlar dereye köprü yapmış, tarla açmıştır. Baraj kurularak baraj gölü oluşturulmuş, kıyıdaki parka ağaç dikilmiştir."
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Manzaradan kanıt bul",
        "sorular": [
          {
            "s": "Manzaradan üç doğal unsur seç. Her birinin neden doğal olduğunu yaz.",
            "cevap": "Dağ, dere ve orman kendiliğinden oluşmuştur.",
            "satir": 2
          },
          {
            "s": "Baraj gölü ile doğal gölü hangi ölçüte göre ayırırsın?",
            "cevap": "Oluşumuna göre: Baraj gölü insan yapımıdır; doğal göl kendiliğinden oluşur.",
            "satir": 2
          },
          {
            "s": "Tarla ve park ağaçlığında bitkiler vardır. Bu alanlar neden beşerîdir?",
            "cevap": "Tarla ve parkı insanlar düzenlemiştir.",
            "satir": 2
          }
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Çevre şifresi",
        "kelime": "YER",
        "sorular": [
          {
            "s": "Hangisi kendiliğinden oluşabilir?",
            "sec": [
              "Tünel",
              "Şelale",
              "Stadyum"
            ],
            "d": 1
          },
          {
            "s": "Hangisi insan düzenlemesidir?",
            "sec": [
              "Sebze bahçesi",
              "Doğal koy",
              "Kayalık"
            ],
            "d": 0
          },
          {
            "s": "Sınıflandırmada hangi soru sorulur?",
            "sec": [
              "Ne renk?",
              "Kaç yaşında?",
              "Nasıl oluşmuş?"
            ],
            "d": 2
          }
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Çevremi gözlemliyorum",
        "yonerge": "Çevrenden ikişer doğal ve beşerî unsur yaz; oluşumuna kısa bir kanıt ekle.",
        "basliklar": [
          "Tür",
          "Çevremden örnek",
          "Oluşumuna ilişkin kanıt"
        ],
        "satirYuk": "10mm",
        "satirlar": [
          [
            "Doğal 1",
            "?Örnek: tepe",
            "?Doğal süreçle oluşmuş."
          ],
          [
            "Doğal 2",
            "?Örnek: dere",
            "?Kendiliğinden akıyor."
          ],
          [
            "Beşerî 1",
            "?Örnek: sokak",
            "?İnsanlar yapmış."
          ],
          [
            "Beşerî 2",
            "?Örnek: oyun parkı",
            "?İnsanlar düzenlemiş."
          ]
        ]
      }
    ]
  ]
};
