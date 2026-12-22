// RESİM carpma-kumas.png: Kumaş ruloları ve sevkiyat için ayrılmış bir rulo çizilecek.
// RESİM carpma-yem.png: Yan yana yem çuvalları ve bir yem kabı çizilecek.
// M.4.1.4.6 — Doğal sayılarla çarpma işlemini gerektiren problemleri çözer.
// Kazanım ve 13. hafta eşleşmesi: öğretmenin onayladığı 2026-12-08 tarihli brif.
// Plan: 1 çözümlü örnek + 13 görev; tablo, çok adımlı çözüm, tersine düşünme,
// hata açıklama, şifre ve problem kurma. Tüm görevler M.4.1.4.6 ile eşleşir.
// Yanılgılar: çarpma yerine toplama, son işlemi atlama, artanı/harcananı karıştırma,
// onlar basamağını kaydırmama. Şifredeki çeldiriciler bu yanılgıları temsil eder.
// Gerçek kişi/okul bilgisi yok; boş kimlik alanı da istenmediği için kapalı.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Matematik",
  "konu": "Çarpma Problemleri",
  "baslik": "Çarpma Problemleri",
  "kimliksiz": true,
  "sayfalar": [
    [
      {
        "tur": "metin",
        "genis": true,
        "baslik": "Nasıl çözeriz?",
        "metin": [
          "Eşit grupların toplamını çarparak bul. Sonra eklenen ya da ayrılan miktara bak. Her adımın sonucunu birimiyle yaz; son soruyu yanıtladığını kontrol et."
        ]
      },
      {
        "tur": "problem",
        "genis": true,
        "baslik": "Dokuma atölyesinde",
        "gorsel": "Baski/_Kaynaklar/Matematik/Çarpma Problemleri/resim/carpma-kumas.png",
        "gorselGen": "30mm",
        "sorular": [
          {
            "s": "Bir atölye 17 gün boyunca günde 326 metre kumaş dokudu. Kumaşın 1 485 metresi gönderildi. Kaç metre kaldı?",
            "islem": "326x17",
            "verilen": "Günde 326 m; 17 gün; gönderilen 1 485 m.",
            "istenen": "Kalan kumaş.",
            "cozum": "326 × 7 = 2282; 326 × 10 = 3260; 2282 + 3260 = 5542; 5542 − 1485 = 4057.",
            "cevap": "4 057 metre.",
            "yer": 27
          }
        ]
      },
      {
        "tur": "kareli",
        "genis": true,
        "baslik": "Çarp, basamakları koru",
        "sutun": 3,
        "islemler": [
          "437x16",
          "1132x13",
          "215x28"
        ]
      },
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "Üretimden kalana",
        "yonerge": "Önce çarp, sonra kullanılanı çıkar. Ara işlemleri hücrelere yaz.",
        "basliklar": [
          "Ürün",
          "Günlük üretim × gün",
          "Kullanılan",
          "Üretim işlemi",
          "Kalan işlemi"
        ],
        "satirYuk": "17mm",
        "satirlar": [
          [
            "Kiremit",
            "437 adet × 16 gün",
            "2 635",
            "[437 × 16 = 6992]",
            "[6992 − 2635 = 4357]"
          ],
          [
            "Sabun",
            "1 132 adet × 13 gün",
            "3 765",
            "[1132 × 13 = 14716]",
            "[14716 − 3765 = 10951]"
          ]
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Son adımı kontrol et",
        "sorular": [
          {
            "s": "Bir üretim probleminde yalnız çarpımı bulmak her zaman yeterli midir? Kalanı soran bir problem üzerinden açıkla.",
            "cevap": "Hayır. Örneğin 125 × 12 = 1500 ürün üretilip 300 ürün satılırsa kalan için 1500 − 300 = 1200 işlemi de gerekir.",
            "satir": 2
          }
        ]
      }
    ],
    [
      {
        "tur": "problem",
        "genis": true,
        "baslik": "İki hafta sonra",
        "gorsel": "Baski/_Kaynaklar/Matematik/Çarpma Problemleri/resim/carpma-yem.png",
        "gorselGen": "30mm",
        "sorular": [
          {
            "s": "Bir bakım merkezi, her biri 215 kg olan 28 çuval yem aldı. İlk hafta 1 680 kg, ikinci hafta 1 945 kg yem kullanıldı. Kaç kg kaldı?",
            "islem": "215x28",
            "verilen": "28 çuval; çuval başına 215 kg; kullanılan 1 680 ve 1 945 kg.",
            "istenen": "Kalan yem.",
            "cozum": "215 × 28 = 6020; 1680 + 1945 = 3625; 6020 − 3625 = 2395 kg.",
            "cevap": "2 395 kg.",
            "yer": 19
          }
        ]
      },
      {
        "tur": "problem",
        "genis": true,
        "baslik": "Hedefe ne kadar kaldı?",
        "sorular": [
          {
            "s": "1 046 metrelik 14 yol bölümü ve 2 385 metre ek yol yapıldı. 18 000 metre hedefine kaç metre kaldı?",
            "islem": "1046x14",
            "verilen": "14 bölüm; her biri 1 046 m; ek 2 385 m; hedef 18 000 m.",
            "istenen": "Eksik yol uzunluğu.",
            "cozum": "1046 × 14 = 14644; 14644 + 2385 = 17029; 18000 − 17029 = 971 m.",
            "cevap": "971 metre.",
            "yer": 19
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Hatayı bul",
        "sorular": [
          {
            "s": "314 × 26 için 1884 + 628 = 2512; sonra 2512 − 1750 = 762 yazıldı. Basamak hatasını açıkla, doğru kalanı bul.",
            "cevap": "İkinci ara çarpım 6280 olmalı. 1884 + 6280 = 8164; 8164 − 1750 = 6414.",
            "satir": 2
          }
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Doğru planın şifresi",
        "kelime": "TAM",
        "sorular": [
          {
            "s": "127 litrelik 33 depodan 865 litre kullanıldı. Kaç litre kaldı?",
            "sec": [
              "4 191",
              "3 326",
              "5 056"
            ],
            "d": 1
          },
          {
            "s": "18 gün boyunca günde 1 306 belge tarandı. Önceden 2 470 belge vardı. Toplam kaç belge oldu?",
            "sec": [
              "25 978",
              "23 508",
              "21 038"
            ],
            "d": 0
          },
          {
            "s": "283 koltuklu 22 bölümde 946 koltuk boştur. Kaç koltuk doludur?",
            "sec": [
              "7 172",
              "6 226",
              "5 280"
            ],
            "d": 2
          }
        ]
      }
    ]
  ]
};
