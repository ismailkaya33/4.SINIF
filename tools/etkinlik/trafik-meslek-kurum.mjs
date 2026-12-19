// Kurum kaynakları: https://www.kgm.gov.tr/sayfalar/kgm/sitetr/kurumsal/gorevleri.aspx ve https://www.112.gov.tr/112-acm-projesi
export default {
  "id": "trafik-meslek-kurum",
  "ad": "Trafik Kahramanları: Meslekler ve Kurumlar",
  "ders": "Trafik",
  "dersAd": "Trafik Güvenliği",
  "hedef": "Trafik/trafikmeslekleri.html",
  "tur": "etkinlik",
  "giris": "Ada ile Efe ulaşım sergisi hazırlıyor. Defterde görevler karışmış. Doğru görevleri bulup sergiyi tamamla.",
  "kapak": "<svg viewBox=\"0 0 300 100\" role=\"img\" aria-label=\"İki çocuk araştırma defterini inceliyor\"><g stroke=\"black\" stroke-width=\"2\"><circle cx=\"55\" cy=\"25\" r=\"15\" fill=\"#f5d7ac\"/><path d=\"M35 90V45h40v45\" fill=\"#b6ddd0\"/><circle cx=\"245\" cy=\"25\" r=\"15\" fill=\"#f5d7ac\"/><path d=\"M225 90V45h40v45\" fill=\"#b6ddd0\"/><path d=\"M100 35h100v60H100zM150 35v60\" fill=\"#fff0c0\"/></g></svg>",
  "bolumler": [
    {
      "ad": "1. İstasyon · Kim ne iş yapar?",
      "sorular": [
        {
          "id": "b1",
          "kazanim": "TG.4.1.9",
          "tur": "eslestir",
          "soru": "Ada görev kartlarını düzenliyor. Eşleştir.",
          "ozet": "Ada görev kartlarını düzenliyor. Eşleştir.",
          "ciftler": [
            [
              "Otobüs sürücüsü",
              "Yolcuları güvenle taşır."
            ],
            [
              "Yol yapım işçisi",
              "Yolun yapımında çalışır."
            ],
            [
              "Sürücü kursu eğitmeni",
              "Sürüş öğrenenlere eğitim verir."
            ]
          ],
          "ipucu": "Her işin asıl amacına bak.",
          "aciklama": "Sürücü taşır, işçi yapımda çalışır, eğitmen öğretir."
        },
        {
          "id": "b2",
          "kazanim": "TG.4.1.9",
          "tur": "grupla",
          "soru": "Efe ekipleri görevlerine göre ayırıyor.",
          "ozet": "Efe ekipleri görevlerine göre ayırıyor.",
          "gruplar": [
            "Ulaşım",
            "Acil yardım"
          ],
          "kartlar": [
            {
              "t": "Taksi sürücüsü",
              "g": 0
            },
            {
              "t": "Servis sürücüsü",
              "g": 0
            },
            {
              "t": "Ambulans görevlisi",
              "g": 1
            },
            {
              "t": "İtfaiye görevlisi",
              "g": 1
            }
          ],
          "ipucu": "Taşıma işi ile acil yardımı ayır.",
          "aciklama": "Taksi ve servis yolcu taşır. Ambulans sağlık yardımı, itfaiye yangına müdahale için görev yapar."
        },
        {
          "id": "b3",
          "kazanim": "TG.4.1.9",
          "tur": "secmeli",
          "soru": "Ada “Trafik polisi yol asfaltlar.” yazmış. Hangi düzeltme ve gerekçe uygun?",
          "ozet": "Ada “Trafik polisi yol asfaltlar.” yazmış. Hangi düzeltme ve gerekçe uygun?",
          "secenekler": [
            "Doğru; trafik olan her işi polis yapar.",
            "Yanlış; polis trafiği düzenler ve denetler.",
            "Yanlış; polis yalnız araç kullanmayı öğretir."
          ],
          "dogru": 1,
          "ipucu": "Denetim ile yol yapımını karşılaştır.",
          "aciklama": "Trafik polisi düzenleme ve denetimde görevlidir. Asfalt işi yol yapım ekibinindir."
        },
        {
          "id": "b4",
          "kazanim": "TG.4.1.9",
          "tur": "bosluk",
          "soru": "Efe iki görev için uygun kişileri seçsin.",
          "ozet": "Efe iki görev için uygun kişileri seçsin.",
          "metin": "Treni ___ kullanır. Yangına ___ müdahale eder.",
          "dogru": [
            "makinist",
            "itfaiye görevlisi"
          ],
          "celdirici": [
            "taksi sürücüsü"
          ],
          "ipucu": "Araç kullanmak ile yangına müdahale ayrı işlerdir.",
          "aciklama": "Treni makinist kullanır. Yangına itfaiye müdahale eder."
        }
      ]
    },
    {
      "ad": "2. İstasyon · Doğru kurum",
      "sorular": [
        {
          "id": "b5",
          "kazanim": "TG.4.1.9",
          "tur": "eslestir",
          "soru": "Defterdeki kurumları işleriyle birleştir.",
          "ozet": "Defterdeki kurumları işleriyle birleştir.",
          "ciftler": [
            [
              "Emniyet Genel Müdürlüğü Trafik birimi",
              "Trafik düzenleme ve denetleme"
            ],
            [
              "Karayolları Genel Müdürlüğü",
              "Sorumlu olduğu devlet yollarının bakımı"
            ],
            [
              "112 Acil Çağrı",
              "Acil yardım çağrılarını karşılama"
            ]
          ],
          "ipucu": "Yol bakımını acil çağrıdan ayır.",
          "aciklama": "Kurumlar farklı görevlerle birlikte çalışır; her yolun bakımı aynı kuruma ait değildir."
        },
        {
          "id": "b6",
          "kazanim": "TG.4.1.9",
          "tur": "secmeli",
          "soru": "Belediyenin sorumlu olduğu sokakta levha eğilmiş; yaralı ve acil tehlike yok. Hangi kuruma, neden haber verilmeli?",
          "ozet": "Belediyenin sorumlu olduğu sokakta levha eğilmiş; yaralı ve acil tehlike yok. Hangi kuruma, neden haber verilmeli?",
          "secenekler": [
            "Karayollarına; her sokaktaki levhayı o yeniler.",
            "112’ye; acil tehlike olmasa da bütün levhaları o onarır.",
            "Belediyeye; bu sokaktaki levhanın bakımı onun sorumluluğundadır."
          ],
          "dogru": 2,
          "ipucu": "Yolun sorumluluğunu ve acil yardım gerekip gerekmediğini birlikte değerlendir.",
          "aciklama": "Belediyenin sorumlu olduğu yoldaki levha için belediyeye bildirim yapılır."
        },
        {
          "id": "b7",
          "kazanim": "TG.4.1.9",
          "tur": "dogruyanlis",
          "soru": "Efe jandarma kartını kontrol ediyor.",
          "ozet": "Efe jandarma kartını kontrol ediyor.",
          "ifadeler": [
            [
              "Jandarma trafik, kendi sorumluluk alanında trafik denetimi yapar.",
              true,
              "Görev alanında denetim yapar."
            ],
            [
              "Jandarma trafik yalnız yolcu taşır.",
              false,
              "Yolcu taşımak sürücünün işidir."
            ]
          ],
          "ipucu": "Kurumun adı ile sürücünün işini karıştırma.",
          "aciklama": "Jandarma trafik kendi sorumluluk alanında trafik güvenliği için çalışır."
        },
        {
          "id": "b8",
          "kazanim": "TG.4.1.9",
          "tur": "secmeli",
          "soru": "Ada “Her yolun bakımını belediye yapar.” diyor. Hangi yorum doğru?",
          "ozet": "Ada “Her yolun bakımını belediye yapar.” diyor. Hangi yorum doğru?",
          "secenekler": [
            "Yanlış; bakım yolun sorumlu kurumuna bağlıdır.",
            "Doğru; bütün yollar tek kuruma bağlıdır.",
            "Yanlış; her yolu sürücü kursları onarır."
          ],
          "dogru": 0,
          "ipucu": "Devlet yolu ile belediye yolunu düşün.",
          "aciklama": "Karayolları kendi sorumluluğundaki yollarda bakım yapar. Bütün yollar belediyeye bağlı değildir."
        }
      ]
    },
    {
      "ad": "3. İstasyon · Görev yerinde",
      "sorular": [
        {
          "id": "b9",
          "kazanim": "TG.4.1.9",
          "tur": "isaretle",
          "soru": "Efe yol çalışmasının çizimini etiketliyor. Çalışma ekibinin görevlerini seç.",
          "ozet": "Efe yol çalışmasının çizimini etiketliyor. Çalışma ekibinin görevlerini seç.",
          "ogeler": [
            {
              "t": "Çukuru uygun malzemeyle onarmak",
              "dogru": true
            },
            {
              "t": "Çalışma alanını güvenle çevirmek",
              "dogru": true
            },
            {
              "t": "Sürücü belgesi eğitimi vermek",
              "dogru": false
            }
          ],
          "ipucu": "Çalışma alanının ihtiyacını düşün.",
          "aciklama": "Onarım ve çalışma alanının güvenliği yol ekibinin işidir; sürüş eğitimi ayrı bir görevdir.",
          "resim": "<svg viewBox=\"0 0 400 150\" role=\"img\" aria-label=\"Çevresi dubalarla kapalı yol onarım alanı\"><g stroke=\"black\" stroke-width=\"3\"><path d=\"M0 120H400M0 30H400\"/><ellipse cx=\"215\" cy=\"90\" rx=\"45\" ry=\"14\" fill=\"#ddd\"/><path d=\"m120 110 15-40 15 40zm170 0 15-40 15 40z\" fill=\"#f4bb73\"/><circle cx=\"210\" cy=\"30\" r=\"12\" fill=\"#f5d7ac\"/><path d=\"M195 70V45h30v25M200 70l-10 30m30-30 12 30m-9-45 30 30m-15-28 25 40\" fill=\"#c6ded4\"/></g></svg>"
        },
        {
          "id": "b10",
          "kazanim": "TG.4.1.9",
          "tur": "eslestir",
          "soru": "Ada kavşaktaki kişilere görev etiketi hazırlıyor.",
          "ozet": "Ada kavşaktaki kişilere görev etiketi hazırlıyor.",
          "ciftler": [
            [
              "Trafik polisi",
              "Trafik akışını düzenler."
            ],
            [
              "Belediye yol bakım ekibi",
              "Sorumlu olduğu levhayı yeniler."
            ],
            [
              "Servis sürücüsü",
              "Yolcularını güvenle taşır."
            ]
          ],
          "ipucu": "Üniformadan önce yapılan işe bak.",
          "aciklama": "Denetim, işaret bakımı ve taşıma farklı görevlerdir."
        },
        {
          "id": "b11",
          "kazanim": "TG.4.1.9",
          "tur": "secmeli",
          "soru": "Efe “Ambulans görevlisi trafik levhasını onarır.” yazmış. Neden yanlış?",
          "ozet": "Efe “Ambulans görevlisi trafik levhasını onarır.” yazmış. Neden yanlış?",
          "secenekler": [
            "Levha yalnız sürücüye ait olduğu için.",
            "Sağlık yardımı ile levha bakımı ayrı olduğu için.",
            "Ambulans görevlisi hiç dışarı çıkmadığı için."
          ],
          "dogru": 1,
          "ipucu": "Görevin sağlıkla mı yolla mı ilgili olduğunu bul.",
          "aciklama": "Ambulans görevlisi acil sağlık yardımında çalışır. Levha bakımı ilgili yol ekibinindir."
        },
        {
          "id": "b12",
          "kazanim": "TG.4.1.9",
          "tur": "bosluk",
          "soru": "Ada yol yapımındaki iki mesleğin görevlerini tamamlıyor.",
          "ozet": "Ada yol yapımındaki iki mesleğin görevlerini tamamlıyor.",
          "metin": "Yolun teknik projesini hazırlayan kişi ___; projeye göre yapım işinde çalışan kişi ___ olur.",
          "dogru": [
            "yol yapım mühendisi",
            "yol yapım işçisi"
          ],
          "celdirici": [
            "sürücü kursu eğitmeni"
          ],
          "ipucu": "Teknik planlama ile sahada yapım işini ayır.",
          "aciklama": "Yol yapım mühendisi teknik projeyi hazırlar; yol yapım işçisi yapım çalışmalarında görev alır."
        }
      ]
    },
    {
      "ad": "4. İstasyon · Araştırma defteri",
      "sorular": [
        {
          "id": "b13",
          "kazanim": "TG.4.1.9",
          "tur": "sirala",
          "soru": "Ada güvenli kaldırımdan bir kaza gördü. Bir yetişkin yanında. Adımları sırala.",
          "ozet": "Ada güvenli kaldırımdan bir kaza gördü. Bir yetişkin yanında. Adımları sırala.",
          "ogeler": [
            "Trafikten uzak, güvenli yerde kalır.",
            "Yanındaki yetişkinden yardım ister.",
            "Yetişkinle 112’ye yer ve olay bilgisini verir.",
            "Görevlinin sorularını dinler ve yönlendirmesini izler."
          ],
          "ipucu": "Önce kendi güvenliğini düşün.",
          "aciklama": "Yola koşmadan güvenli kalmak gerekir. Acil yardım için 112 aranır ve konum açıkça söylenir."
        },
        {
          "id": "b14",
          "kazanim": "TG.4.1.9",
          "tur": "secmeli",
          "soru": "Belediyenin sorumlu olduğu sokakta bir kaza olmuş; yaralı var ve levha da kırılmış. Önce hangi kuruma, neden haber verilmeli?",
          "ozet": "Belediyenin sorumlu olduğu sokakta bir kaza olmuş; yaralı var ve levha da kırılmış. Önce hangi kuruma, neden haber verilmeli?",
          "secenekler": [
            "Belediyeye; levhanın yenilenmesi yaralıya yardımdan önce gelir.",
            "Sürücü kursuna; yaralıya yardım ekiplerini eğitmen gönderir.",
            "112’ye; yaralı için acil yardım gerekir, levhanın onarımı sonra sorumlu kuruma bildirilir."
          ],
          "dogru": 2,
          "ipucu": "İki ihtiyacın hangisinin gecikmeden karşılanması gerektiğini düşün.",
          "aciklama": "Yaralı için önce 112’den acil yardım istenir. Levhanın bakımından sorumlu belediyeye de onarım için bildirim yapılır."
        },
        {
          "id": "b15",
          "kazanim": "TG.4.1.9",
          "tur": "isaretle",
          "soru": "Ada sergiye yalnız doğru görev notlarını asacak. Seç.",
          "ozet": "Ada sergiye yalnız doğru görev notlarını asacak. Seç.",
          "ogeler": [
            {
              "t": "Trafik polisi trafik kurallarını denetler.",
              "dogru": true
            },
            {
              "t": "Sürücü kursu eğitmeni yol asfaltlar.",
              "dogru": false
            },
            {
              "t": "Yol işçisi onarımda görev alır.",
              "dogru": true
            }
          ],
          "ipucu": "Yanlış kartı bul.",
          "aciklama": "Eğitmenin işi sürüş öğretmektir. Denetim polisle, yapım ve onarım yol işçisiyle ilgilidir."
        },
        {
          "id": "b16",
          "kazanim": "TG.4.1.9",
          "tur": "dogruyanlis",
          "soru": "Efe son kontrolü yapıyor.",
          "ozet": "Efe son kontrolü yapıyor.",
          "ifadeler": [
            [
              "Kurumun görevini resmî sayfasından araştırmak uygun bir yoldur.",
              true,
              "Resmî kaynak görev bilgisini doğrulamaya yardım eder."
            ],
            [
              "Görevini bilmediğimiz kuruma bir iş yakıştırmak yeterlidir.",
              false,
              "Tahmin yerine bilgi doğrulanmalıdır."
            ]
          ],
          "ipucu": "Araştırmada kanıtın nereden geldiğini düşün.",
          "aciklama": "Sergiye bilgi koymadan önce güvenilir kaynaktan kontrol etmeliyiz."
        }
      ]
    }
  ]
};
