// M.4.1.5.5. Çarpma ve bölme arasındaki ilişkiyi fark eder.
// M.4.1.5.6. Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer.
// Yıllık plan: 16. hafta (4–8 Ocak), 3. Ünite.
// Not: Aynı konunun basılı kâğıdı tools/etkinlik-sayfasi/mat-carpma-bolme-iliskisi.mjs; sorular bilerek farklıdır.
const ekmek = (x, y) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="22" ry="12" fill="#e2a855" stroke="#8a5a1f" stroke-width="2"/><path d="M-12 -4q6 6 12 0M-2 -6q6 6 12 0" stroke="#8a5a1f" stroke-width="2" fill="none"/></g>`;
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fff6e8"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#a85a1f">Çarpma ve bölme: aynı yolun gidiş–dönüşü</text>
  <rect x="40" y="44" width="280" height="76" rx="10" fill="#f7dcb4" stroke="#8a5a1f" stroke-width="3"/>
  <path d="M40 82h280" stroke="#8a5a1f" stroke-width="2"/>
  ${ekmek(85, 64)}${ekmek(145, 64)}${ekmek(205, 64)}${ekmek(265, 64)}
  ${ekmek(85, 102)}${ekmek(145, 102)}${ekmek(205, 102)}${ekmek(265, 102)}
  <text x="180" y="142" text-anchor="middle" font-size="15" font-weight="700" fill="#8a5a1f">2 × 4 = 8  ·  8 : 4 = 2</text>
</svg>`;

export default {
  id: 'mat-bolme-problemleri',
  ad: 'Fırın Kardeşler: Çarpma, Bölme ve Problemler',
  ders: 'Matematik', dersAd: 'Matematik', tur: 'etkinlik',
  hedef: 'Matematik/bolmeproblemleri.html',
  giris: 'Nehir ile Tuna, mahalle fırınında babalarına yardım ediyor. Tepsileri dizerken çarpma, ekmekleri paylaştırırken bölme kullanıyorlar. Siparişleri birlikte yetiştirelim!',
  kapak,
  bolumler: [
    { ad: '1. Tezgâh · Gidiş ve dönüş', sorular: [
      { id: 'p1', tur: 'eslestir', kazanim: 'M.4.1.5.5', ozet: 'Çarpma – ters bölme işlemi',
        soru: 'Her çarpma işleminin "dönüş yolu" olan bölme işlemini bul ve eşleştir.',
        ciftler: [
          ['8 × 7 = 56', '56 : 8 = 7'],
          ['12 × 9 = 108', '108 : 12 = 9'],
          ['25 × 4 = 100', '100 : 25 = 4'],
          ['15 × 6 = 90', '90 : 15 = 6']],
        ipucu: 'Çarpımı, çarpanlardan birine bölersen öteki çarpanı bulursun.',
        aciklama: 'Çarpma ile bölme birbirinin ters işlemidir: 8 × 7 = 56 ise 56 : 8 = 7 ve 56 : 7 = 8 olur.' },
      { id: 'p2', tur: 'bosluk', kazanim: 'M.4.1.5.5', ozet: 'İlişki cümlesi ve sağlama',
        soru: 'Tuna defterine kuralı yazıyor. Kartları doğru boşluklara sürükle.',
        metin: 'Bölme işleminin doğru olup olmadığını ___ işlemiyle anlarız. Bölümü ___ ile çarpar, varsa ___ ekleriz; sonuç ___ sayısına eşit olmalıdır.',
        dogru: ['çarpma', 'bölen', 'kalanı', 'bölünen'],
        celdirici: ['toplama', 'bölüm'],
        ipucu: 'Bölmeyi tersine çevirince hangi işlem çıkar? Kalanı da unutma.',
        aciklama: 'Sağlama: bölüm × bölen + kalan = bölünen. Bu yüzden çarpma, bölmenin sağlamasıdır.' },
      { id: 'p3', tur: 'isaretle', kazanim: 'M.4.1.5.5', sutun: 3, ozet: 'Sağlaması doğru olanlar',
        soru: 'Nehir dört bölme işlemi yaptı. Sağlaması doğru olan bütün işlemleri işaretle.',
        ogeler: [
          { t: '96 : 8 = 12', dogru: true }, { t: '144 : 6 = 26' }, { t: '210 : 7 = 30', dogru: true },
          { t: '132 : 11 = 12', dogru: true }, { t: '175 : 5 = 34' }, { t: '208 : 4 = 52', dogru: true }],
        ipucu: 'Bölümü bölenle çarp; bölüneni bulman gerekir.',
        aciklama: 'Doğrular: 12 × 8 = 96 · 30 × 7 = 210 · 12 × 11 = 132 · 52 × 4 = 208. Yanlışlar: 26 × 6 = 156 (144 değil) · 34 × 5 = 170 (175 değil).' },
    ]},
    { ad: '2. Fırın · Kareli defterde böl', sorular: [
      { id: 'p4', tur: 'kareli', kazanim: 'M.4.1.5.6', a: 1344, b: 6, ozet: '1 344 : 6 kareli alanda',
        soru: 'Fırın haftada 6 gün çalışıyor ve bu hafta toplam 1 344 ekmek pişirdi. Her gün aynı sayıda ekmek pişirdiğine göre günde kaç ekmek pişmiştir? Bölümü ve kalanı karelere yaz.',
        ipucu: '13 içinde 6 kaç kez var? Sonra 14\'ü, sonra 24\'ü düşün.',
        aciklama: '1 344 : 6 = 224, kalan 0. Günde 224 ekmek pişmiş. Sağlama: 224 × 6 = 1 344.' },
      { id: 'p5', tur: 'kareli', kazanim: 'M.4.1.5.6', a: 912, b: 24, ozet: '912 : 24 kareli alanda',
        soru: 'Tuna 912 simidi, her birine 24 simit sığan kutulara yerleştirecek. Kaç kutu dolar? Bölümü ve kalanı karelere yaz.',
        ipucu: '9 içinde 24 yok; 91 içinde 24 kaç kez var? 24\'ü 25 gibi düşünüp tahmin et.',
        aciklama: '912 : 24 = 38, kalan 0. 38 kutu dolar. Sağlama: 38 × 24 = 912.' },
    ]},
    { ad: '3. Sipariş · Problemler', sorular: [
      { id: 'p6', tur: 'kisa', kazanim: 'M.4.1.5.6', dogru: 10, birim: 'ekmek', ozet: 'İki adımlı bölme problemi',
        soru: 'Fırın bir günde 720 ekmek üretiyor. Bu ekmekler önce 6 mahalleye eşit olarak dağıtılıyor. Bir mahalleye düşen ekmekler de o mahalledeki 12 bakkala eşit olarak paylaştırılıyor. Her bakkala kaç ekmek düşer?',
        ipucu: 'Önce bir mahalleye kaç ekmek düştüğünü bul: 720 : 6. Sonra o sayıyı 12 bakkala böl.',
        aciklama: '720 : 6 = 120 ekmek bir mahalleye düşer. 120 : 12 = 10 ekmek her bakkala düşer.' },
      { id: 'p7', tur: 'kisa', kazanim: 'M.4.1.5.6', dogru: 3750, birim: 'gram', ozet: 'Birim bulup çarpma',
        soru: 'Nehir 1 250 gram unla 5 ekmek yapıyor. Aynı ölçüyle 15 ekmek yapmak için kaç gram un gerekir?',
        ipucu: 'Önce bir ekmeğe kaç gram un gerektiğini bul: 1 250 : 5.',
        aciklama: '1 250 : 5 = 250 gram bir ekmek için gerekir. 250 × 15 = 3 750 gram un gerekir.' },
      { id: 'p8', tur: 'secmeli', kazanim: 'M.4.1.5.6', dogru: 2, ozet: 'Kalanı yorumlama',
        soru: 'Fırına 500 poğaça siparişi geldi. Poğaçalar 18\'erli kutulara konuyor. Bütün poğaçaların gönderilebilmesi için en az kaç kutu gerekir?',
        secenekler: ['27 kutu', '26 kutu', '28 kutu', '29 kutu'],
        ipucu: '500 : 18 işlemini yap. Kalan poğaçalar da bir kutuya konmalı; bu kutuyu saydın mı?',
        aciklama: '500 : 18 = 27 kutu dolar, 14 poğaça artar. Artan poğaçalar için bir kutu daha gerekir: 27 + 1 = 28 kutu.' },
      { id: 'p9', tur: 'secmeli', kazanim: 'M.4.1.5.6', dogru: 1, ozet: 'Eksik veri',
        soru: 'Tuna şu problemi yazdı: "Fırında 840 ekmek pişti. Ekmekler kutulara eşit olarak kondu. Her kutuda kaç ekmek vardır?" Nehir "Bu problem çözülemez." dedi. Neden?',
        secenekler: [
          'Çünkü 840 sayısı çok büyüktür.',
          'Çünkü kaç kutu olduğu söylenmemiş; bölen sayı eksik.',
          'Çünkü ekmek sayısı tek sayı olmalıdır.',
          'Çünkü önce çarpma yapılması gerekirdi.'],
        ipucu: 'Bölme işlemi için bölünen ve bölen gerekir. Hangisi verilmemiş?',
        aciklama: 'Bölme için hem bölünen hem bölen gerekir. Kutu sayısı verilmediği için problem çözülemez.' },
      { id: 'p10', tur: 'secmeli', kazanim: 'M.4.1.5.5', dogru: 0, ozet: 'Hata bulma: yanlış sağlama',
        soru: 'Nehir, 847 : 4 işleminin sonucunu 211 kalan 3 buldu ve sağlamasını "211 × 4 = 844, 844 + 3 = 847" diye yaptı. Tuna ise sonucu 212 kalan 1 bulduğunu söylüyor. Kim haklı?',
        secenekler: [
          'Nehir haklı; sağlaması bölünene eşit çıktığı için sonucu doğrudur.',
          'Tuna haklı; kalan her zaman 1 olmalıdır.',
          'İkisi de haklı; bölmenin iki sonucu olabilir.',
          'İkisi de yanlış; kalan bölenden büyük olmalıdır.'],
        ipucu: 'Sağlamayı iki sonuç için de yap: 212 × 4 + 1 kaç eder?',
        aciklama: 'Nehir haklı: 211 × 4 + 3 = 847. Tuna\'nın sonucu olsaydı 212 × 4 + 1 = 849 çıkardı, bu da bölünenden farklıdır. Bir bölme işleminin tek sonucu vardır.' },
      { id: 'p11', tur: 'grupla', kazanim: 'M.4.1.5.6', ozet: 'Problemi işlemle eşleştirme',
        soru: 'Gelen siparişlerin hangisi bölme, hangisi çarpma işlemiyle çözülür? Kartları doğru sepete taşı.',
        gruplar: ['Bölme ile çözülür', 'Çarpma ile çözülür'],
        kartlar: [
          { t: '960 kurabiye 8 tepsiye eşit dizilecek. Bir tepsiye kaç kurabiye düşer?', g: 0 },
          { t: '216 poğaça 6\'şarlı paketlenecek. Kaç paket olur?', g: 0 },
          { t: '1 500 gram un 5 kaba eşit bölünecek. Bir kapta kaç gram un olur?', g: 0 },
          { t: 'Her tepside 24 simit var. 7 tepside kaç simit vardır?', g: 1 },
          { t: 'Bir çuval 35 kilogram. 12 çuvalda kaç kilogram un vardır?', g: 1 }],
        ipucu: 'Paylaştırma ve gruplara ayırma bölmedir; aynı sayıdan çok grup varsa çarpmadır.',
        aciklama: 'Eşit paylaştırma ve "kaç grup olur" soruları bölme; "her grupta şu kadar varsa toplam kaç" soruları çarpma ile çözülür.' },
      { id: 'p12', tur: 'sirala', kazanim: 'M.4.1.5.6', ozet: 'Problem çözme adımları',
        soru: 'Çok adımlı bir problemi çözerken izlenecek adımları sıraya koy.',
        ogeler: [
          'Problemi oku, verilenleri ve isteneni yaz.',
          'Hangi işlemin gerektiğine karar ver.',
          'İşlemi yap.',
          'Sağlama yaparak sonucu kontrol et.'],
        ipucu: 'Okumadan işlem yapılmaz, kontrol de en sona kalır.',
        aciklama: 'Önce anlıyoruz, sonra planlıyoruz, işlemi yapıyoruz, en sonunda sağlama ile kontrol ediyoruz.' },
    ]},
  ],
};
