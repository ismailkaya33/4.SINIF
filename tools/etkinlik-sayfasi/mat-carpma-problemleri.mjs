// M.4.1.4.6 — Doğal sayılarla çarpma işlemini gerektiren problemleri çözer.
// Kazanım ve 13. hafta eşleşmesi: öğretmenin onayladığı 2026-12-08 tarihli brif.
// Plan: 1 çözümlü örnek + 13 görev; tablo, çok adımlı çözüm, tersine düşünme,
// hata açıklama, şifre ve problem kurma. Tüm görevler M.4.1.4.6 ile eşleşir.
// Yanılgılar: çarpma yerine toplama, son işlemi atlama, artanı/harcananı karıştırma,
// onlar basamağını kaydırmama. Şifredeki çeldiriciler bu yanılgıları temsil eder.
// Gerçek kişi/okul bilgisi yok; boş kimlik alanı da istenmediği için kapalı.
export default {
  ders: 'Matematik', baslik: 'Çarpma Problemleri', kimliksiz: true,
  css: '.metinkutu p{text-indent:0;text-align:left}.tablo td{vertical-align:top}.cozum{background:none}.liste{list-style:none;padding-left:0}.liste>li{padding-left:0}',
  sayfalar: [[
    { tur: 'metin', genis: true, baslik: 'Birlikte çözelim • Dokuma atölyesi', metin: [
      '**Problem:** Bir atölye 17 günde, her gün 326 metre kumaş dokudu. Kumaşın 1 485 metresi gönderildi. Kaç metre kumaş kaldı?',
      '**Anla:** Her gün 326 m; 17 gün; gönderilen 1 485 m. İstenen: kalan kumaş.',
      '**Planla:** Günlük miktar × gün sayısı → dokunan kumaş; dokunan − gönderilen → kalan.',
      '**Çöz:** 326 × 7 = 2 282; 326 × 10 = 3 260. 2 282 + 3 260 = 5 542. Ardından 5 542 − 1 485 = 4 057 m kalır.',
      '**Kontrol et:** 4 057 + 1 485 = 5 542. Kalan ile gönderilenin toplamı dokunan kumaşa eşit.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'Tabloyla çöz • Üretimden kullanıma',
      yonerge: '1 ve 2: Önce toplam üretimi, sonra kalanı bul. İşlemlerini boş hücrelere yaz.',
      basliklar: ['Görev / ürün', 'Günlük üretim', 'Gün', 'Kullanılan', 'Toplam üretim', 'Kalan'],
      genislik: [24, 14, 7, 15, 20, 20], satirYuk: 17,
      satirlar: [
        ['1 • Kiremit', '437 adet', '16', '2 635 adet', '[6 992]', '[4 357]'],
        ['2 • Sabun', '1 132 adet', '13', '3 765 adet', '[14 716]', '[10 951]'],
      ],
    },
    { tur: 'problem', baslik: 'Çöz • Kaynakları kullan', yonerge: '3 ve 4: Planını, işlemlerini ve birimli cevabını yaz.', sorular: [
      { s: '3 • Bir hayvan bakım merkezi, her biri 215 kg yem içeren 28 çuval aldı. İlk hafta 1 680 kg, ikinci hafta 1 945 kg yem kullanıldı. Kaç kg yem kaldı?', yer: 39,
        cozum: '215 × 28 = 6 020; 1 680 + 1 945 = 3 625; 6 020 − 3 625 = 2 395.', cevap: '2 395 kg' },
      { s: '4 • Bir yürüyüş yolu için 1 046 metrelik 14 bölüm tamamlandı. Sonra 2 385 metre daha yapıldı. Hedef 18 000 metre olduğuna göre kaç metre yol daha yapılmalıdır?', yer: 39,
        cozum: '1 046 × 14 = 14 644; 14 644 + 2 385 = 17 029; 18 000 − 17 029 = 971.', cevap: '971 metre' },
    ] },
    { tur: 'problem', baslik: 'Çöz • İki çarpımı birleştir', yonerge: '5 ve 6: Her grubun miktarını ayrı bul.', sorular: [
      { s: '5 • Bir bisiklet onarım atölyesi 23 bakımın her birinden 342 TL, 11 onarımın her birinden 518 TL kazandı. Malzemeye 4 875 TL harcandı. Kaç TL kaldı?', yer: 39,
        cozum: '342 × 23 = 7 866; 518 × 11 = 5 698; 7 866 + 5 698 = 13 564; 13 564 − 4 875 = 8 689.', cevap: '8 689 TL' },
      { s: '6 • Bir aşevi, her biri 136 öğünlük 32 kazan çorba hazırladı. 19 dağıtım noktasının her birine 187 öğün gönderildi. Aşevinde kaç öğün çorba kaldı?', yer: 39,
        cozum: '136 × 32 = 4 352; 187 × 19 = 3 553; 4 352 − 3 553 = 799.', cevap: '799 öğün' },
    ] },
  ], [
    { tur: 'problem', genis: true, baslik: 'Tersine düşün • Eksik miktarı bul',
      yonerge: '7 ve 8: Önce çarpımı bul. Bilinmeyen miktarı bulduktan sonra sonucu kontrol et.', sorular: [
        { s: '7 • Bir güneş enerjisi sistemi, 21 günün her birinde 423 birim enerji üretti. Önceden depolanan enerji de eklenince toplam 10 650 birim oldu. Önceden depoda kaç birim enerji vardı?', yer: 14,
          cozum: '423 × 21 = 8 883; 10 650 − 8 883 = 1 767. Kontrol: 8 883 + 1 767 = 10 650.', cevap: '1 767 birim' },
        { s: '8 • Bir seramik atölyesi, her biri 1 218 gram kil gerektiren 15 vazo için kil ayırdı. Bir miktar kil kullanıldıktan sonra 12 460 gram kaldı. Kaç gram kil kullanıldı?', yer: 14,
          cozum: '1 218 × 15 = 18 270; 18 270 − 12 460 = 5 810. Kontrol: 12 460 + 5 810 = 18 270.', cevap: '5 810 gram' },
      ],
    },
    { tur: 'yaz', genis: true, baslik: 'Hatayı bul • Basamak dedektifi', sorular: [
      { s: '9 • Bir müze 26 gün boyunca günde 314 ziyaretçi ağırladı. Bunların 1 750 kişisi ücretsiz girdi. Bir çözümde çarpım için 1 884 ile 628 toplanıp 2 512 bulunmuş, ardından 1 750 çıkarılıp 762 ücretli ziyaretçi denmiş. Hata hangi adımda? Nedenini yaz ve doğru ücretli ziyaretçi sayısını bul.', satir: 2,
        cevap: 'Onlar basamağındaki 2, 20 demektir. 314 × 20 = 6 280 olmalı. 314 × 6 = 1 884; 1 884 + 6 280 = 8 164; 8 164 − 1 750 = 6 414 ücretli ziyaretçi.' },
    ] },
    { tur: 'sifre', genis: true, baslik: 'Şifre • Doğru planı seç', kelime: 'TAM',
      yonerge: '10–12: Problemi çözen işlemi seç. Seçeneklerin harflerini sırayla kutulara yaz.', sorular: [
        { s: '10 • Bir kamp alanında 33 deponun her birinde 127 litre su var. 865 litre kullanıldı. Kalan suyu hangi işlem verir?',
          sec: ['127 × 33 + 865', '127 × 33 − 865', '127 + 33 − 865'], d: 1 },
        { s: '11 • Bir arşiv 18 günde, günde 1 306 belge taradı. Önceden taranan 2 470 belge de var. Toplamı hangi işlem verir?',
          sec: ['1 306 × 18 + 2 470', '1 306 × 18 − 2 470', '1 306 × 18'], d: 0 },
        { s: '12 • Bir salona, her birinde 283 koltuk olan 22 sıra kuruldu. 946 koltuk boş kaldı. Dolu koltuk sayısını hangi işlem verir?',
          sec: ['283 × 22 + 946', '283 + 22 − 946', '283 × 22 − 946'], d: 2 },
      ],
    },
    { tur: 'yaz', genis: true, baslik: 'Problem kur • Sıra sende', sorular: [
      { s: '13 • 264 × 31 − 2 875 işlemlerine uygun, iki adımlı bir problem yaz ve çöz. Her sayının neyi belirttiği açık olsun. Cevabını birimiyle yaz.', satir: 3,
        cevap: 'Örnek: Bir çiftçi 31 gün boyunca günde 264 kg patates topladı. Patatesin 2 875 kg kısmını sattı. Kaç kg patates kaldı? 264 × 31 = 8 184; 8 184 − 2 875 = 5 309 kg. Farklı, tutarlı bağlamlar kabul edilir.' },
    ] },
  ]],
};
