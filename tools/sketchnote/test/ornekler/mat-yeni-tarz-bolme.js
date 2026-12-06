// Test örneği (gerçek ders notu değil): uzun bölme bloğu, yan yana bulutlar, problem kutuları (kareli zemin).
Sketchnote.defterNotu({
  baslik: 'Bölme İşlemi',
  ders: 'Matematik',
  bloklar: [
    { tanim: 'Bir çokluğu **eşit parçalara** ayırmaya **bölme** denir.' },
    { konu: 'Çözümlü örnekler' },
    { bolme: [
      { bolunen: 96, bolen: 4, baslik: 'Kalansız bölme', alt: 'Sağlama: **4 × 24 = 96 ✓**' },
      { bolunen: 358, bolen: 7, baslik: 'Kalanlı bölme', alt: 'Sağlama: **7 × 51 + 1 = 358 ✓**' },
      { bolunen: 624, bolen: 6, baslik: 'Bölümde 0 var!', alt: 'Sağlama: **6 × 104 = 624 ✓**' },
    ] },
    { iki: [[
      { dikkat: 'İlk basamak bölene **yetmezse** iki basamağı **birlikte** alırız.' },
    ], [
      { hatirlatici: 'Aşağı indirdiğimiz sayı bölene **yetmezse** bölüme **0** yazarız.' },
    ]], oran: 0.5 },
    { konu: 'Problem çözelim' },
    { kutu: 'Okula gelen **252** kitap **4** sınıfa eşit dağıtılacak. Her sınıfa kaç kitap düşer?', baslik: 'Problem 1', renk: 'sari', birlikte: true },
    { adim: ['252 ÷ 4 = **63** kitap', 'Sağlama: 4 × 63 = 252 ✓'] },
    { konu: 'Sıra sende' },
    { bolme: [{ bolunen: 875, bolen: 5, bos: true }, { bolunen: 463, bolen: 3, bos: true }, { bolunen: 1248, bolen: 4, bos: true }] },
  ],
});
