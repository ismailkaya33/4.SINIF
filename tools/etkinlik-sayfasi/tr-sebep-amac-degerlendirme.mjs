// Öğretmenin verdiği PDF'ten ("Değerlendirme Sayfası") uyarlandı.
// 100 puan: A(42) + B(18) + C(20) + D(20)
// Sayfa 1: A soruları 1-3 + B + C | Sayfa 2: A soruları 4-6 + D + puan kutusu
const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce',
  konu:'Sebep-Sonuç ve Amaç-Sonuç Cümleleri', baslik: 'Sebep–Sonuç ve Amaç–Sonuç — Değerlendirme',
  tahtaTur: 'değerlendirme',
  tahtaAd: 'Sebep–Sonuç ve Amaç–Sonuç Değerlendirme',
  css: '.ust h1{font-size:11.5pt}.coktan>li{margin-bottom:1.5mm}',
  sayfalar: [[
    { tur: 'coktan', baslik: 'A. Doğru Cevabı İşaretle (6 × 7 = 42 puan)',
      yonerge: 'Her sorunun doğru cevabını işaretleyiniz.',
      sorular: [
        { s: '1. Aşağıdakilerden hangisi amaç–sonuç cümlesidir?', alt: true,
          sec: ['Yorulduğu için erken yattı.', 'Sınavı kazanmak için çok çalıştı.', 'Hava soğuk olduğundan montunu giydi.', 'Yağmur yağınca sokaklar ıslandı.'], d: 1 },
        { s: '2. Aşağıdakilerden hangisi sebep–sonuç cümlesidir?', alt: true,
          sec: ['Ekmek almak üzere fırına gitti.', 'Kitap okumak amacıyla kütüphaneye gitti.', 'Çok güldüğü için karnı ağrıdı.', 'Kalbi kırılmasın diye ona nazik davrandım.'], d: 2 },
        { s: '3. "Sağlıklı olmak için her gün sebze yiyorum." — "için" yerine hangisi getirilebilir?', alt: true,
          sec: ['çünkü', 'amacıyla', 'bu yüzden', 'dolayısıyla'], d: 1 },
      ] },
    b('bosluk', 'B. İpucunu Türüyle Eşleştir (6 × 3 = 18 puan)', {
      yonerge: 'Her sözcüğün yanındaki kutuya S (Sebep–Sonuç) ya da A (Amaç–Sonuç) yazınız.',
      maddeler: [
        '{S} çünkü',
        '{A} üzere',
        '{S} bu nedenle',
        '{A} amacıyla',
        '{S} -dığından',
        '{A} diye',
      ],
    }),
    b('yaz', 'C. Cümleyi Tamamla (4 × 5 = 20 puan)', {
      yonerge: 'Cümleleri anlama uygun şekilde tamamlayınız.',
      sorular: [
        { s: '1) Yarın sınav olduğu için …', satir: 1, cevap: 'çok çalışmam gerekiyor.' },
        { s: '2) Müzeyi gezmek için …', satir: 1, cevap: 'öğretmenimizle müzeye gittik.' },
        { s: '3) Havlumu unutmuştum, bu yüzden …', satir: 1, cevap: 'saçım ıslak kaldı.' },
        { s: '4) Tahtayı daha iyi göreyim diye …', satir: 1, cevap: 'öne oturdum.' },
      ],
    }),
  ], [
    { tur: 'coktan', baslik: 'A. Doğru Cevabı İşaretle (devam) — 4–6',
      sorular: [
        { s: '4. Hangisinde ilk iş henüz gerçekleşmemiştir?', alt: true,
          sec: ['Uyuyakaldığı için okula geç kaldı.', 'Yüksek not almak için tekrar yapıyor.', 'Elini yıkamadığından hastalandı.', 'Çok koştuğu için nefes nefese kaldı.'], d: 1 },
        { s: '5. "Kar yağdığı için okullar tatil edildi." cümlesinde SEBEP hangisidir?',
          sec: ['Kar yağması', 'Okulların tatil edilmesi', 'Okula gitmek', 'Çocukların sevinmesi'], d: 0 },
        { s: '6. Hangisinde "için" sebep–sonuç ilişkisi kurmamıştır?', alt: true,
          sec: ['Hasta olduğum için okula gidemedim.', 'Seni çok sevdiğim için sana kızamıyorum.', 'Arkadaşımı görmek için evden çıktım.', 'Ayağım ağrıdığı için yürüyemedim.'], d: 2 },
      ] },
    b('yaz', 'D. Dedektif Ol (20 puan)', {
      sorular: [
        { s: '1) "çünkü" sözcüğünü kullanarak bir sebep–sonuç cümlesi yazınız. (5 p)', satir: 2, cevap: 'Bugün çok yoruldum çünkü bütün gün koştum.' },
        { s: '2) "amacıyla" sözcüğünü kullanarak bir amaç–sonuç cümlesi yazınız. (5 p)', satir: 2, cevap: 'Resim yapmak amacıyla boya kutusunu açtım.' },
        { s: '3) "Yarışı kazanmak için sabah antrenmana gitti." — Bu cümle hangi türdür? Neden? (10 p)', satir: 3, cevap: 'Amaç–sonuç cümlesidir. "Yarışı kazanmak" ulaşılmak istenen bir amaçtır; "antrenman yapmak" bu amaca ulaşmak için gerçekleştirilen eylemdir.' },
      ],
    }),
    { tur: 'html', baslik: '',
      html: '<div style="border:1.5px solid #111;border-radius:2mm;padding:2mm 3mm;display:flex;align-items:center;gap:4mm;flex-wrap:wrap;margin-top:1mm"><span style="font-weight:700;font-size:11pt">Toplam Puan:</span><span style="border-bottom:1.5px solid #111;min-width:18mm;height:5mm;display:inline-block"></span><span style="font-weight:700;font-size:11pt">/ 100</span><span style="font-size:9pt;margin-left:3mm">🌟 90–100: Süper Dedektif &nbsp;|&nbsp; Öğretmen imzası: <span style="border-bottom:1px solid #aaa;min-width:28mm;display:inline-block;height:5mm"></span></span></div>',
      anahtarHtml: '<div style="font-size:9pt;color:#c00;border:1px dashed #c00;border-radius:2mm;padding:1.5mm 2mm">A: 1-B 2-C 3-B 4-B 5-A 6-C | Puan: A/42 + B/18 + C/20 + D/20 = 100</div>',
    },
  ]],
};
