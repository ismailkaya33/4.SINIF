// RESİM carpma-kutu.png: Eşit sayıda kalem içeren kapalı kutular ve ayrı duran kalemler çizilecek.
// RESİM carpma-teklif.png: İki farklı fiyat etiketi taşıyan defter paketleri çizilecek.
// M.4.1.4.6 — Doğal sayılarla çarpma işlemini gerektiren problemleri çözer.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Matematik",
  "konu": "Çarpma Problemleri",
  "baslik": "Çarpma Problemleri 2 – Düşün, Bul, Kur",
  "kimliksiz": true,
  "sayfalar": [
    [
      {
        "tur": "problem",
        "genis": true,
        "baslik": "Gereksiz bilgiyi bul",
        "gorsel": "Baski/_Kaynaklar/Matematik/Çarpma Problemleri/resim/carpma-kutu.png",
        "gorselGen": "30mm",
        "yonerge": "İşe yaramayan sayıyı işaretle. İşlem sırasını düşün ve çöz.",
        "sorular": [
          {
            "s": "Bir depoda her biri 145 kalem alan 24 kutu vardır. Raflar 180 cm yüksekliğindedir. 380 kalem dağıtılırsa kaç kalem kalır?",
            "islem": "145x24",
            "verilen": "24 kutu; kutuda 145 kalem; dağıtılan 380 kalem; raf 180 cm.",
            "istenen": "Kalan kalem sayısı.",
            "cozum": "180 cm gereksizdir. 145 × 24 = 3480; 3480 − 380 = 3100 kalem.",
            "cevap": "3 100 kalem.",
            "yer": 22
          }
        ]
      },
      {
        "tur": "problem",
        "genis": true,
        "baslik": "Hangi teklif daha uygun?",
        "gorsel": "Baski/_Kaynaklar/Matematik/Çarpma Problemleri/resim/carpma-teklif.png",
        "gorselGen": "30mm",
        "sorular": [
          {
            "s": "18 defter alınacak. Bir defter A teklifinde 125 TL, B’de 118 TL. Ek ücret yok. Hangi teklif kaç TL daha ucuz?",
            "islem": "125x18",
            "verilen": "18 defter; A: 125 TL; B: 118 TL.",
            "istenen": "Ucuz teklif ve fiyat farkı.",
            "cozum": "A: 125 × 18 = 2250; B: 118 × 18 = 2124; fark: 2250 − 2124 = 126 TL.",
            "cevap": "B teklifi 126 TL daha ucuz.",
            "yer": 22
          }
        ]
      },
      {
        "tur": "kareli",
        "genis": true,
        "baslik": "İki teklifin hesabı",
        "sutun": 2,
        "islemler": [
          "125x18",
          "118x18"
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Tahmin et, sonra çöz",
        "sorular": [
          {
            "s": "19 gün, günde 312 fide yetiştirildi; önceden 450 fide vardı. 312’yi yüzlüğe, 19’u onluğa yuvarla. Toplamı tahmin et, gerçek toplamı ve farkı bul.",
            "cevap": "Tahmin: 300 × 20 + 450 = 6450. Gerçek: 312 × 19 + 450 = 6378. Tahmin 72 fazla.",
            "satir": 3
          }
        ]
      }
    ],
    [
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Düşünme şifresi",
        "kelime": "BUL",
        "sorular": [
          {
            "s": "156 × 12 + 200 sonucunu bul.",
            "sec": [
              "1 872",
              "2 172",
              "2 072"
            ],
            "d": 2
          },
          {
            "s": "215 × 14 − 500 sonucunu bul.",
            "sec": [
              "2 510",
              "3 510",
              "3 010"
            ],
            "d": 0
          },
          {
            "s": "1 200 çarpımı için hangi çift uygundur?",
            "sec": [
              "120 ve 12",
              "100 ve 12",
              "300 ve 3"
            ],
            "d": 1
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Tersine düşün",
        "sorular": [
          {
            "s": "Bir atölye 16 gün, günde 235 çanta üretti. Bir bölümü gönderilince 980 çanta kaldı. Kaç çanta gönderildi? Çarpma ve çıkarma ile bul; toplayarak kontrol et.",
            "cevap": "235 × 16 = 3760; 3760 − 980 = 2780 gönderildi. Kontrol: 2780 + 980 = 3760.",
            "satir": 2
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Hatayı bul",
        "yonerge": "Hatalı adımı ve nedenini yaz; doğru sonucu bul.",
        "sorular": [
          {
            "s": "A) 243 ürünlük 12 parti üretildi; 500 ürün satıldı. Çözüm: 243 × 2 → 486; 243 × 1 → 243; toplam 729; kalan 229. Hata nerede?",
            "cevap": "Onlar basamağı kaydırılmamış: 243 × 10 = 2430. 243 × 12 − 500 = 2416 ürün.",
            "satir": 2
          },
          {
            "s": "B) 168 fideli 14 sıra dikildi; 200 fide kurudu. Çözüm: 168 × 4 → 432; 168 × 10 → 1680; toplam 2112; kalan 1912. Hata nerede?",
            "cevap": "Elde unutulmuş: 168 × 4 = 672 olmalı. 672 + 1680 − 200 = 2152 fide.",
            "satir": 2
          },
          {
            "s": "C) 135 kitaplık 16 kutuya 240 kitap daha eklendi. İlk çözüm: 135 + 16 + 240 → 391. İkinci çözüm: 135 × 16 → 2160, cevap 2160. İkisinin hatasını açıkla.",
            "cevap": "İlkinde çarpma yerine toplama yapılmış; ikincide 240 eklenmemiş. 135 × 16 + 240 = 2400 kitap.",
            "satir": 2
          }
        ]
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Adım adım problem kur",
        "yonerge": "Verilen işlem: 145 × 24 + 380. Her adımı sırayla tamamla.",
        "sorular": [
          {
            "s": "1) Konu seç: pazar, kütüphane veya çiftlik. 2) Çarpılacak sayıları ve birimlerini yaz. 3) İkinci işlem olarak 380 ekle. 4) Soru cümlesini yaz. 5) Çöz ve kontrol et.",
            "cevap": "Örnek: Her birinde 145 kitap olan 24 koliye 380 kitap eklendi. Toplam kaç kitap? 145 × 24 = 3480; 3480 + 380 = 3860 kitap. Kontrol: 3860 − 380 = 3480.",
            "satir": 4
          }
        ]
      }
    ]
  ]
};
