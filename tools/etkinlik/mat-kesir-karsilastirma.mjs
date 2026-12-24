// Birim kesirleri ve paydaları eşit kesirleri karşılaştırma, sıralama; bir çokluğun basit kesir kadarı.
// Kazanım: M.4.1.6.x — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Kaynak sıra: Matematik Avcı s. 147–156.
// Yıllık plan: 19. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const serit = (pay, payda, renk = '#4bb3fd') => {
  const en = 180, yuk = 26, bir = en / payda;
  let p = '';
  for (let i = 0; i < payda; i++) {
    p += `<rect x="${(i * bir).toFixed(1)}" y="0" width="${bir.toFixed(1)}" height="${yuk}" fill="${i < pay ? renk : '#ffffff'}" stroke="#1f4a6b" stroke-width="2"/>`;
  }
  return `<svg viewBox="-2 -2 ${en + 4} ${yuk + 4}" width="190" aria-hidden="true">${p}</svg>`;
};
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eaf6ff"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#1f4a6b">Şerit Terazisi</text>
  <g transform="translate(86,34) scale(0.9)">${serit(1, 2)}</g>
  <g transform="translate(86,70) scale(0.9)">${serit(1, 4)}</g>
  <g transform="translate(86,106) scale(0.9)">${serit(1, 8)}</g>
  <g font-size="12" font-weight="700" fill="#1f4a6b" text-anchor="end">
    <text x="76" y="52">1/2</text><text x="76" y="88">1/4</text><text x="76" y="124">1/8</text>
  </g>
</svg>`;

export default {
  id: 'mat-kesir-karsilastirma',
  ad: 'Şerit Terazisi: Kesirleri Karşılaştır',
  ders: 'Matematik', dersAd: 'Matematik', tur: 'etkinlik',
  hedef: 'Matematik/kesirkarsilastirma.html',
  giris: 'Marangoz Hakkı Usta, aynı boydaki tahta şeritleri farklı sayıda eşit parçaya kesiyor. Çırağı Nehir şaşkın: "Usta, payda büyüdükçe parçalar neden küçülüyor?" Terazinin başına geç ve kesirleri karşılaştırmayı Nehir\'le birlikte öğren.',
  kapak,
  bolumler: [
    { ad: '1. Tezgâh · Birim kesirler', sorular: [
      { id: 'c1', tur: 'bosluk', kazanim: 'M.4.1.6', ozet: 'Birim kesirlerde payda-büyüklük ilişkisi',
        soru: 'Atölye panosundaki kuralı tamamla.\n\nBİLGİ: Payı 1 olan kesirlere birim kesir denir.',
        metin: 'Aynı bütün daha çok parçaya bölünürse her bir parça daha ___ olur. Bu yüzden birim kesirlerde payda büyüdükçe kesrin değeri ___ . Örneğin 1/4 kesri 1/8 kesrinden ___ .',
        dogru: ['küçük', 'küçülür', 'büyüktür'],
        celdirici: ['büyük', 'eşittir'],
        ipucu: 'Bir pastayı 4 kişiye mi, 8 kişiye mi bölünce herkese daha çok düşer?',
        aciklama: 'Bütün ne kadar çok parçaya bölünürse parçalar o kadar küçülür. Birim kesirlerde payda büyüdükçe kesir küçülür: 1/2 > 1/4 > 1/8.' },
      { id: 'c2', tur: 'secmeli', kazanim: 'M.4.1.6', ozet: 'Birim kesirleri karşılaştırma',
        gorsel: `<svg viewBox="-2 -2 184 74" width="190" aria-hidden="true">
          <g transform="translate(0,2)">${serit(1, 3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
          <g transform="translate(0,42)">${serit(1, 6, '#7ed6a5').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
        </svg>`,
        soru: 'Hakkı Usta aynı boydaki iki şeridi kesti. Resimdeki üstteki şeridi 3, alttaki şeridi 6 eşit parçaya ayırdı; her birinden bir parça boyandı. Bu iki boyalı parça karşılaştırılırsa hangisi doğrudur?',
        secenekler: ['1/3 < 1/6', '1/3 > 1/6', '1/3 = 1/6'],
        dogru: 1,
        ipucu: 'Resimdeki boyalı parçalardan hangisi daha uzun?',
        aciklama: 'Aynı bütün 3 parçaya bölünürse her parça, 6 parçaya bölündüğündekinden büyüktür. Bu yüzden 1/3 > 1/6\'dır.' },
      { id: 'c3', tur: 'sirala', kazanim: 'M.4.1.6', ozet: 'Birim kesirleri sıralama',
        soru: 'Birim kesirleri BÜYÜKTEN KÜÇÜĞE sırala.',
        ogeler: ['1/2', '1/3', '1/5', '1/9', '1/12'],
        ipucu: 'Paydası küçük olan kesir daha büyüktür.',
        aciklama: 'Birim kesirlerde payda büyüdükçe kesir küçülür: 1/2 > 1/3 > 1/5 > 1/9 > 1/12.' },
    ]},
    { ad: '2. Tezgâh · Paydaları eşit kesirler', sorular: [
      { id: 'c4', tur: 'bosluk', kazanim: 'M.4.1.6', ozet: 'Paydaları eşit kesirlerde kural',
        soru: 'İkinci kuralı tamamla.',
        metin: 'Paydaları eşit olan kesirlerde parçaların büyüklüğü ___ . Bu yüzden karşılaştırırken yalnız ___ bakarız. Payı büyük olan kesir daha ___ .',
        dogru: ['aynıdır', 'paylara', 'büyüktür'],
        celdirici: ['farklıdır', 'paydalara'],
        ipucu: 'Parçalar aynı büyüklükteyse, kim daha çok parça aldıysa o daha çok almıştır.',
        aciklama: 'Paydalar eşitse parçalar aynı büyüklüktedir; bu durumda payı büyük olan kesir daha büyüktür: 5/8 > 3/8.' },
      { id: 'c5', tur: 'grupla', kazanim: 'M.4.1.6', ozet: 'Karşılaştırmaların doğruluğu',
        soru: 'Karşılaştırmaları doğru sepete taşı.',
        gruplar: ['Doğru karşılaştırma', 'Yanlış karşılaştırma'],
        kartlar: [
          { t: '5/8 > 3/8', g: 0 }, { t: '1/4 > 1/7', g: 0 }, { t: '9/10 > 7/10', g: 0 }, { t: '1/6 < 1/3', g: 0 },
          { t: '2/9 > 6/9', g: 1 }, { t: '1/5 > 1/2', g: 1 }, { t: '4/11 > 8/11', g: 1 }],
        ipucu: 'Paydalar eşitse paylara bak; paylar 1 ise paydalara bak.',
        aciklama: 'Paydalar eşitken payı büyük olan büyüktür (5/8 > 3/8). Birim kesirlerde paydası küçük olan büyüktür (1/4 > 1/7). 2/9 > 6/9 ve 4/11 > 8/11 yanlıştır, çünkü pay küçüktür. 1/5 > 1/2 de yanlıştır.' },
      { id: 'c6', tur: 'sirala', kazanim: 'M.4.1.6', ozet: 'Paydaları eşit kesirleri sıralama',
        soru: 'Paydaları eşit kesirleri KÜÇÜKTEN BÜYÜĞE sırala.',
        ogeler: ['2/12', '5/12', '7/12', '9/12', '11/12'],
        ipucu: 'Paydalar aynı; yalnız payları karşılaştır.',
        aciklama: 'Paydalar eşit olduğu için yalnız paylara bakarız: 2 < 5 < 7 < 9 < 11.' },
      { id: 'c7', tur: 'sayidogrusu', kazanim: 'M.4.1.6', ozet: 'Kesri sayı doğrusunda yerleştirme',
        soru: 'Bir bütün 8 eşit parçaya bölündü ve parçalar sayı doğrusunda 0\'dan 8\'e kadar numaralandı. Her parça 1/8 kadardır. 5/8 kesri kaçıncı numaranın üzerine düşer? İşaretçiyi o numaraya getir.',
        min: 0, max: 8, adim: 1, etiket: 1,
        dogru: 5, tolerans: 0,
        ipucu: '0\'dan başlayarak beş parça say.',
        aciklama: 'Her parça 1/8\'dir. Beş parça saydığımızda 5 numaraya geliriz; burası 5/8 kesrini gösterir. Yarıdan (4 numaradan) biraz büyüktür.' },
    ]},
    { ad: '3. Tezgâh · Çokluğun kesir kadarı', sorular: [
      { id: 'c8', tur: 'bosluk', kazanim: 'M.4.1.6', ozet: 'Çokluğun kesir kadarını bulma yolu',
        soru: 'Üçüncü kuralı tamamla.\n\nBİLGİ: Bir çokluğun basit kesir kadarını bulmak için önce bölüp sonra çarparız.',
        metin: 'Bir çokluğun kesir kadarını bulmak için önce çokluğu kesrin ___ böleriz; böylece bir parçanın kaç ettiğini buluruz. Sonra çıkan sayıyı kesrin ___ çarparız.',
        dogru: ['paydasına', 'payı ile'],
        celdirici: ['payına', 'paydası ile'],
        ipucu: 'Önce bir parçanın kaç ettiğini nasıl bulursun?',
        aciklama: 'Önce paydaya böleriz (bir parçayı buluruz), sonra payla çarparız (kaç parça aldığımızı buluruz).' },
      { id: 'c9', tur: 'kisa', kazanim: 'M.4.1.6', ozet: 'Çokluğun kesir kadarı (kolay)',
        soru: 'Hakkı Usta\'nın atölyesinde 32 tahta şerit vardır. Bu şeritlerin 3/4\'ü kullanılmıştır. Kaç şerit kullanılmıştır?',
        dogru: 24, birim: 'şerit',
        ipucu: 'Önce 32\'yi 4\'e böl, sonra çıkan sayıyı 3 ile çarp.',
        aciklama: '32 : 4 = 8 (bir parça). 8 × 3 = 24. Şeritlerin 3/4\'ü 24 tanedir.' },
      { id: 'c10', tur: 'kisa', kazanim: 'M.4.1.6', ozet: 'Çokluğun kesir kadarı (çok adımlı)',
        soru: 'Bir sınıftaki 30 öğrencinin 2/5\'i kitap kulübüne üyedir. Kitap kulübüne üye OLMAYAN kaç öğrenci vardır?',
        dogru: 18, birim: 'öğrenci',
        ipucu: 'Önce üye olanları bul, sonra toplamdan çıkar.',
        aciklama: '30 : 5 = 6, 6 × 2 = 12 öğrenci üyedir. Üye olmayanlar: 30 − 12 = 18 öğrenci.' },
      { id: 'c11', tur: 'isaretle', kazanim: 'M.4.1.6', sutun: 2, ozet: 'Çokluğun kesir kadarı sonuçlarını seçme',
        soru: 'Doğru hesaplanmış bütün sonuçları işaretle.',
        ogeler: [
          { t: '20 cevizin 1/4\'ü 5 cevizdir.', dogru: true },
          { t: '27 boyanın 2/9\'u 6 boyadır.', dogru: true },
          { t: '35 fidanın 3/5\'i 15 fidandır.' },
          { t: '56 sayfanın 3/8\'i 21 sayfadır.', dogru: true },
          { t: '42 kalemin 5/6\'sı 7 kalemdir.' },
          { t: '18 bilyenin 2/3\'ü 12 bilyedir.', dogru: true }],
        ipucu: 'Önce çokluğu paydaya böl, çıkan sayıyı payla çarp. Sonucu kontrol et.',
        aciklama: 'Doğrular: 20:4=5, 5×1=5. 27:9=3, 3×2=6. 56:8=7, 7×3=21. 18:3=6, 6×2=12. Yanlışlar: 35:5=7, 7×3=21 (15 değil). 42:6=7, 7×5=35 (7 değil; 7 yalnız bir parçadır).' },
    ]},
  ],
};
