// M.4.1.4.6 — Doğal sayılarla çarpma işlemini gerektiren problemleri çözer.
// Öğretmenin isteği (2026-12-13): akıl yürütme ve mantık problemleri; bölme yok (yalnız "yarısı" gibi temel durum).
// 1–6 öğretmenin verdiği örnek dosyadan; 7–10 aynı tarzda yeni. Tahtada adım adım çözümü (Anla → Planla → Çöz → Kontrol):
// Baski/Matematik/Çarpma Problemleri/Çarpma Problemleri 3 - Akıl Yürütme (adım adım çözüm - tahta).html
// (sorular orada SORULAR nesnesinde, bu dosyayla aynı sırada; biri değişirse öbürü de değişir).
// RESİM carpma-depo.png: Raflarda dizili eşit büyüklükte koliler ve bir el arabası.
const p = (baslik, s, cozum, cevap, yer = 30, ek = {}) => ({ tur: 'problem', baslik, ...ek, sorular: [{ s, cozum, cevap, yer }] });

export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Matematik',
  konu: 'Çarpma Problemleri',
  baslik: 'Çarpma Problemleri 3 – Akıl Yürütme',
  kimliksiz: true,
  tahtaAyri: 'Çarpma Problemleri 3 - Akıl Yürütme (adım adım çözüm - tahta).html',
  sayfalar: [
    [
      p('Kütüphane bağışı',
        'Bir okul kütüphanesinde 450 kitap vardır. Okula her birinde 24 kitap bulunan 15 koli kitap bağışlandı. Rafa dizerken 38 kitabın yıprandığı görülüp depoya kaldırıldı. Son durumda raflarda kaç kitap vardır?',
        '15 × 24 = 360; 450 + 360 = 810; 810 − 38 = 772.', '772 kitap.', 30,
        { genis: true, gorsel: 'Baski/_Kaynaklar/Matematik/Çarpma Problemleri/resim/carpma-depo.png', gorselGen: '30mm' }),
      p('Kırtasiyecinin kârı',
        'Bir kırtasiyeci tanesi 18 TL’den 35 defter aldı. Bunların 20 tanesini 25 TL’den, kalanını 22 TL’den sattı. Kırtasiyeci kaç TL kâr etti?',
        '35 × 18 = 630; 20 × 25 = 500; 35 − 20 = 15; 15 × 22 = 330; 500 + 330 = 830; 830 − 630 = 200.', '200 TL.', 58),
      p('Oyuncak atölyesi',
        'Bir üretim bandı her çalışma saatinde 28 araba üretiyor. Her 3 saatlik çalışmadan sonra 1 saat bakım yapılıyor; bu saatte üretim durur. Atölye 08.00’de açılıp 18.00’de kapanıyor. Gün boyunca kaç araba üretilir?',
        '08–11 üretim (3 sa), 11–12 bakım, 12–15 üretim (3 sa), 15–16 bakım, 16–18 üretim (2 sa). 3 + 3 + 2 = 8 saat; 8 × 28 = 224.', '224 araba.', 58),
      p('Kumbara yarışı',
        'Kerem’in kumbarasında 14 tane 5 TL ve 6 tane 10 TL var. Selin’in parası, Kerem’in parasının 2 katından 25 TL eksik. Defne’nin parası, Selin’in parasının 3 katından 15 TL fazla. Üçünün parası toplam kaç TL’dir?',
        'Kerem: 14 × 5 = 70; 6 × 10 = 60; 70 + 60 = 130. Selin: 130 × 2 = 260; 260 − 25 = 235. Defne: 235 × 3 = 705; 705 + 15 = 720. Toplam: 130 + 235 + 720 = 1085.', '1 085 TL.', 60),
      p('Gizli çarpım',
        'Efe, rakamları farklı iki basamaklı en büyük çift sayı ile rakamları farklı iki basamaklı en küçük tek sayıyı çarptı. Sonucun yüzler basamağındaki rakam ile birler basamağındaki rakamın çarpımı kaçtır?',
        'En büyük çift sayı 98. En küçük tek sayı 13 (11’in rakamları aynı). 98 × 13 = 1274; yüzler 2, birler 4; 2 × 4 = 8.', '8', 50),
    ],
    [
      p('Bilet gişesi',
        'Bir tiyatro salonunda 16 sıra ve her sırada 25 koltuk var. Koltukların yarısı yetişkinlere 40 TL’den, diğer yarısı öğrencilere 25 TL’den satıldı. Toplam bilet geliri kaç TL’dir?',
        '16 × 25 = 400 koltuk; yarısı 200. 200 × 40 = 8000; 200 × 25 = 5000; 8000 + 5000 = 13000.', '13 000 TL.', 72),
      p('Çiftlik hayvanları',
        'Bir çiftlikte 145 tavuk var. Ördek sayısı, tavuk sayısının 3 katından 48 eksik. Kaz sayısı, ördek sayısından 27 fazla. Çiftlikte toplam kaç hayvan vardır?',
        'Ördek: 145 × 3 = 435; 435 − 48 = 387. Kaz: 387 + 27 = 414. Toplam: 145 + 387 + 414 = 946.', '946 hayvan.', 72),
      p('Fidan kampanyası',
        'Bir kampanyada 1. gün 12 fidan dikildi. Sonraki her gün, bir önceki günün 2 katı fidan dikildi. 5 günün sonunda toplam kaç fidan dikilmiş olur?',
        '1. gün 12; 2. gün 12 × 2 = 24; 3. gün 24 × 2 = 48; 4. gün 48 × 2 = 96; 5. gün 96 × 2 = 192. Toplam: 12 + 24 + 48 + 96 + 192 = 372.', '372 fidan.', 48),
      p('Otoparkın sabahı',
        'Bir otoparkta sabah bir miktar araba vardı. Öğlene kadar 12 sıra hâlinde, her sırada 15 araba geldi. Akşamüstü 96 araba çıktı ve otoparkta 250 araba kaldı. Sabah otoparkta kaç araba vardı?',
        'Gelen: 12 × 15 = 180. Sondan başa: 250 + 96 = 346; 346 − 180 = 166. Kontrol: 166 + 180 − 96 = 250.', '166 araba.', 48),
      p('Park ücreti',
        'Bir otoparkta ilk saat 60 TL, sonraki her saat 35 TL ödeniyor. Bir araba 09.00’da girip 15.00’te çıktı. Kaç TL ödenir?',
        '09.00–15.00 arası 6 saat: ilk saat 60 TL, kalan 6 − 1 = 5 saat. 5 × 35 = 175; 60 + 175 = 235.', '235 TL.', 48),
    ],
  ],
};
