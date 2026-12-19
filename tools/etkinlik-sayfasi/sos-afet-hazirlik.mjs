// Yerel baskı içeriği; portal gönderimi ve commit yok.
export default {
  "ders": "Sosyal",
  "konu": "Afetlere Hazırlık",
  "baslik": "Afetlere Hazırlık · SB.4.3.6",
  "gorsel": true,
  "css": ".blok{padding:1.5mm 2mm;margin-bottom:2mm} .cizgi{height:6mm} h1{font-size:17pt} .ANAHTAR .blok{padding:.8mm 1.5mm;margin-bottom:1.2mm} .ANAHTAR .tablo td{padding:.4mm 1mm} .ANAHTAR .ornek{font-size:9pt}",
  "sayfalar": [
    [
      {
        "tur": "bosluk",
        "baslik": "Hazırlığın nedenini bul",
        "kutu": [
          "sabitleme",
          "aile afet planı",
          "toplanma alanı",
          "kontrol"
        ],
        "maddeler": [
          "Evde kim ne yapacak? Bunu önceden belirleyen çalışma [aile afet planı]dır.",
          "Devrilebilen eşyalar için yapılan [sabitleme], yaralanma riskini azaltır.",
          "Mahallenin afet sonrası güvenle buluştuğu yer [toplanma alanı]dır.",
          "Çanta hazır olsa da düzenli [kontrol] gerekir; ihtiyaçlar değişebilir."
        ]
      },
      {
        "tur": "eslestir",
        "baslik": "Afeti ayırt et",
        "yonerge": "Olayı uygun afetle eşleştir.",
        "ciftler": [
          [
            "Yerin aniden sarsılması",
            "Deprem"
          ],
          [
            "Suyun yatağından taşıp çevreyi kaplaması",
            "Sel"
          ],
          [
            "Eğimli yerde toprağın kütle hâlinde kayması",
            "Heyelan"
          ],
          [
            "Dağ yamacındaki kar kütlesinin kayması",
            "Çığ"
          ],
          [
            "Ateşin kontrol dışına çıkıp yayılması",
            "Yangın"
          ],
          [
            "Çok şiddetli rüzgârın çevreye zarar vermesi",
            "Fırtına"
          ]
        ]
      },
      {
        "tur": "siniflandir",
        "baslik": "Ne zaman yapılır?",
        "yonerge": "Kartları afetin öncesi, sırası ve sonrasına ayır.",
        "gruplar": [
          {
            "ad": "Önce",
            "uyeler": [
              "Buluşma yerini öğrenme",
              "Rafları sabitleme"
            ]
          },
          {
            "ad": "Sıra",
            "uyeler": [
              "Sarsıntıda başı koruma",
              "Sel sırasında yüksek yere çıkma"
            ]
          },
          {
            "ad": "Sonra",
            "uyeler": [
              "Görevlilerin talimatını izleme",
              "Güvenli alanda haber bekleme"
            ]
          }
        ]
      },
      {
        "tur": "dy",
        "baslik": "Kararları denetle",
        "yonerge": "Doğruya D, yanlışa Y yaz.",
        "maddeler": [
          [
            "Afet planı yalnız yetişkinlerin bildiği bir sır olmalıdır.",
            false
          ],
          [
            "Çantanın yerini ailede herkes bilmelidir.",
            true
          ],
          [
            "Sel suyunun derinliği az görünüyorsa içinden yürünebilir.",
            false
          ],
          [
            "Fırtınada ağaçların ve direklerin dibinde beklemek güvenlidir.",
            false
          ]
        ]
      },
      {
        "tur": "html",
        "baslik": "Çizimden kanıt topla",
        "html": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 110\" role=\"img\" aria-label=\"Duvara bağlı dolap ve açık çıkış yolu\"><g fill=\"white\" stroke=\"black\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M8 5v98h282\"/><rect x=\"28\" y=\"23\" width=\"70\" height=\"75\"/><path d=\"M63 23v75M55 55v10M71 55v10M28 30H12V15h23\"/><rect x=\"204\" y=\"12\" width=\"58\" height=\"86\"/><circle cx=\"250\" cy=\"58\" r=\"2\"/><path d=\"M118 85h64m-10-8 10 8-10 8\"/><rect x=\"39\" y=\"82\" width=\"12\" height=\"12\"/></g></svg>",
        "anahtarHtml": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 110\" role=\"img\" aria-label=\"Duvara bağlı dolap ve açık çıkış yolu\"><g fill=\"white\" stroke=\"black\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M8 5v98h282\"/><rect x=\"28\" y=\"23\" width=\"70\" height=\"75\"/><path d=\"M63 23v75M55 55v10M71 55v10M28 30H12V15h23\"/><rect x=\"204\" y=\"12\" width=\"58\" height=\"86\"/><circle cx=\"250\" cy=\"58\" r=\"2\"/><path d=\"M118 85h64m-10-8 10 8-10 8\"/><rect x=\"39\" y=\"82\" width=\"12\" height=\"12\"/></g></svg>"
      },
      {
        "tur": "yaz",
        "baslik": "Resmi yorumla",
        "sorular": [
          {
            "s": "Çizimde hangi iki hazırlık görülüyor? Her birinin neden gerekli olduğunu yaz.",
            "satir": 4,
            "cevap": "Dolap duvara bağlıdır; devrilme riski azalır. Çıkış yolu açıktır; güvenli çıkışı engelleyen eşya yoktur."
          }
        ]
      },
      {
        "tur": "tablo",
        "baslik": "Çanta listesini tamamla",
        "yonerge": "Çantadaki eksik eşyanın adını ve kontrol edilecek özelliğini yaz.",
        "basliklar": [
          "İhtiyaç",
          "Eşya",
          "Neyi kontrol edersin?"
        ],
        "satirYuk": "12mm",
        "satirlar": [
          [
            "İçmek",
            "[su]",
            "?Ambalajını ve tarihini."
          ],
          [
            "Isınmak",
            "[battaniye]",
            "?Temiz ve kuru olmasını."
          ],
          [
            "Karanlıkta görmek",
            "[el feneri]",
            "?Çalışmasını ve pillerini."
          ],
          [
            "Beslenmek",
            "[kuru gıda]",
            "?Dayanıklılığını, tarihini."
          ]
        ]
      }
    ],
    [
      {
        "tur": "metin",
        "baslik": "Okuma: Apartman toplantısı",
        "metin": [
          "Apartmanda hazırlık toplantısı yapıldı. Bir aile, koridordaki kolileri kaldırdı. Başka bir aile çantasındaki suyu ve ilaçları kontrol etti. Herkes buluşma yerini öğrendi. Akşam tatbikatında sarsıntının bittiği söylendi. Bir komşu, “Bina sağlam görünüyor, hemen geri dönebiliriz.” dedi. Görevli ise kontrol tamamlanana kadar güvenli alanda beklemelerini istedi."
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Metinden sonuç çıkar",
        "sorular": [
          {
            "s": "Kolileri kaldırmak ile suyu kontrol etmek hangi ortak amaca hizmet ediyor? İki farklı yararını yaz.",
            "satir": 2,
            "cevap": "İkisi de hazırlıktır. Koliler çıkışı engellemez; kullanılabilir su hazır tutulur."
          },
          {
            "s": "Komşunun önerisindeki hata nedir? Görevliyi dinlemek neden daha güvenlidir?",
            "satir": 2,
            "cevap": "Dış görünüş güvenliği kanıtlamaz. Uzman kontrolü bitmeden binaya dönülmez; görevlilerin talimatına uyulur."
          }
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Hata dedektifi",
        "yonerge": "Her durumda hatayı bul, güvenli davranışı ve gerekçesini yaz.",
        "sorular": [
          {
            "s": "Ali, deprem bittikten sonra “Daha çabuk inerim.” diyerek asansöre yöneldi. Hata nerede?",
            "satir": 2,
            "cevap": "Asansör kullanılmaz; elektrik kesilebilir veya sistem hasarlı olabilir. Sarsıntı bitince büyüklerle güvenli çıkış yolundan çıkılır."
          },
          {
            "s": "Dumanı gören Ece, çıkış yolunda dik yürüyüp oyuncağını almak için odasına dönmek istedi. İki hatayı açıkla.",
            "satir": 2,
            "cevap": "Dumanda eğilerek güvenli çıkışa ilerlemeli; eşya almak için geri dönmemelidir. Duman ve gecikme tehlikelidir."
          },
          {
            "s": "Can, 112’yi arayıp “Bir şey yok, numarayı deniyorum.” dedi. Bu davranış neden yanlış? Ne zaman aranmalı?",
            "satir": 2,
            "cevap": "Gereksiz arama acil yardıma ulaşmayı engelleyebilir. Gerçek acil yardım gerektiğinde aranır; yer ve durum açıkça bildirilir."
          }
        ]
      },
      {
        "tur": "sifre",
        "baslik": "Güvenli karar şifresi",
        "kelime": "PLAN",
        "sorular": [
          {
            "s": "Çığ uyarısı olan gezi rotası için ne yapılır?",
            "sec": [
              "Uyarı yok sayılır.",
              "Güvenli başka rota seçilir.",
              "Karın üstünde beklenir."
            ],
            "d": 1
          },
          {
            "s": "Heyelan riski olan yamacın dibinde bekleyen gruba ne önerirsin?",
            "sec": [
              "Yamaçtan uzak güvenli yere geçin.",
              "Toprak durunca yaklaşın.",
              "Yamacı kazarak inceleyin."
            ],
            "d": 0
          },
          {
            "s": "Deprem sınıftayken başladı. İlk güvenli davranış hangisi?",
            "sec": [
              "Çantayı kapıp koşmak",
              "Pencereye yaklaşmak",
              "Çök-kapan-tutun uygulamak"
            ],
            "d": 2
          },
          {
            "s": "Afet sonrası hangi haber esas alınır?",
            "sec": [
              "Sosyal medyadaki her ileti",
              "Yetkililerin doğrulanmış duyurusu",
              "Kaynağı bilinmeyen söylenti"
            ],
            "d": 1
          }
        ]
      },
      {
        "tur": "yaz",
        "baslik": "Bir önlem daha",
        "sorular": [
          {
            "s": "Aile planı var ama hiç denenmemiş. Neyi önerirsin? Gerekçeni yaz.",
            "satir": 3,
            "cevap": "Birlikte tatbikat yapılmasını öneririm; herkes görevini ve güvenli yolu deneyerek öğrenir."
          }
        ]
      },
      {
        "tur": "bosluk",
        "baslik": "Doğru davranışı tamamla",
        "kutu": [
          "eğilerek",
          "kapalı",
          "yüksek",
          "112"
        ],
        "maddeler": [
          "Dumanlı ortamdan güvenli çıkışa [eğilerek] ilerlenir.",
          "Fırtınada pencerelerden uzakta, güvenli [kapalı] bir yerde kalınır.",
          "Sel uyarısında dereye değil, güvenli [yüksek] yere yönelinir.",
          "Acil yardım çağrısında [112] görevlisine açık adres ve durum söylenir."
        ]
      }
    ]
  ]
};
