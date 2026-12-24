// Maddenin ısı etkisiyle hâl değişimi: erime, donma, buharlaşma, yoğuşma.
// Kazanım: F.4.4.4.x — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Yıllık plan: 19. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fff0ea"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#b4441f">Isı Mutfağı</text>
  <g stroke="#8a3315" stroke-width="3" fill="none">
    <rect x="44" y="52" width="52" height="40" rx="4" fill="#cdeafd"/>
    <text x="70" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#15607a" stroke="none">BUZ</text>
    <path d="M106 72h30" marker-end="none"/><path d="M130 66l8 6-8 6" fill="#8a3315"/>
    <path d="M150 58 q26 -8 52 0 l-6 36 q-20 6 -40 0 z" fill="#8fd4ff"/>
    <text x="176" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#15607a" stroke="none">SU</text>
    <path d="M212 72h30"/><path d="M236 66l8 6-8 6" fill="#8a3315"/>
    <path d="M262 92 q6 -16 14 -22 M284 94 q6 -18 14 -26 M306 90 q6 -14 14 -22" stroke="#9aa7ad"/>
    <text x="292" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#5d6a70" stroke="none">BUHAR</text>
  </g>
  <text x="180" y="136" text-anchor="middle" font-size="12" fill="#b4441f">Isı verince ne olur, ısı alınca ne olur?</text>
</svg>`;

export default {
  id: 'fen-isi-ile-degisim',
  ad: 'Isı Mutfağı: Hâl Değişimi',
  ders: 'Fen', dersAd: 'Fen Bilimleri', tur: 'etkinlik',
  hedef: 'Fen/isiyladegisim.html',
  giris: 'Isı Mutfağı\'nda bugün dört gözlem var: tenceredeki buz eriyor, soğuyan su donuyor, kaynayan sudan buhar çıkıyor, soğuk camda damlalar oluşuyor. Aşçı Mete sana soruyor: "Hangisinde madde ısı alıyor, hangisinde ısı veriyor?" Önlüğünü tak ve çöz.',
  kapak,
  bolumler: [
    { ad: '1. Ocak · Dört hâl değişimi', sorular: [
      { id: 'i1', tur: 'bosluk', kazanim: 'F.4.4.4', ozet: 'Hâl değişimlerinin adları',
        soru: 'Mutfak panosundaki kartı tamamla.\n\nBİLGİ: Maddeler ısı alıp verdiğinde hâl değiştirir.',
        metin: 'Katı bir madde ısı alınca sıvı hâle geçer; buna ___ denir. Sıvı bir madde ısı verince katı hâle geçer; buna ___ denir. Sıvı bir madde ısı alınca gaz hâle geçer; buna ___ denir. Gaz hâldeki bir madde ısı verince sıvı hâle geçer; buna ___ denir.',
        dogru: ['erime', 'donma', 'buharlaşma', 'yoğuşma'],
        celdirici: ['ısınma', 'çözünme'],
        ipucu: 'Buzun suya dönüşmesine ne diyoruz?',
        aciklama: 'Erime: katı → sıvı (ısı alır). Donma: sıvı → katı (ısı verir). Buharlaşma: sıvı → gaz (ısı alır). Yoğuşma: gaz → sıvı (ısı verir).' },
      { id: 'i2', tur: 'eslestir', kazanim: 'F.4.4.4', ozet: 'Olay ile hâl değişimini eşleştirme',
        soru: 'Günlük yaşamdan olayları hâl değişimleriyle eşleştir.',
        ciftler: [
          ['Dondurmanın sıcakta akması', 'Erime'],
          ['Derin dondurucuda suyun buz olması', 'Donma'],
          ['Islak çamaşırın güneşte kuruması', 'Buharlaşma'],
          ['Soğuk camın iç yüzünde damlacık oluşması', 'Yoğuşma']],
        ipucu: 'Madde hangi hâlden hangi hâle geçiyor?',
        aciklama: 'Dondurma katıdan sıvıya geçer (erime). Su sıvıdan katıya geçer (donma). Çamaşırdaki su sıvıdan gaza geçer (buharlaşma). Camdaki su buharı gazdan sıvıya geçer (yoğuşma).' },
      { id: 'i3', tur: 'grupla', kazanim: 'F.4.4.4', ozet: 'Isı alan mı, ısı veren mi',
        soru: 'Hâl değişimlerini doğru sepete taşı.',
        gruplar: ['Madde ISI ALIR', 'Madde ISI VERİR'],
        kartlar: [
          { t: 'Erime', g: 0 }, { t: 'Buharlaşma', g: 0 }, { t: 'Mumun alevle eriyen kısmı', g: 0 },
          { t: 'Donma', g: 1 }, { t: 'Yoğuşma', g: 1 }, { t: 'Buhardan su damlası oluşması', g: 1 }],
        ipucu: 'Madde daha serbest hâle (katı → sıvı → gaz) geçerken ısı alır.',
        aciklama: 'Katıdan sıvıya, sıvıdan gaza geçerken madde ısı alır (erime, buharlaşma). Ters yönde geçerken ısı verir (donma, yoğuşma).' },
    ]},
    { ad: '2. Ocak · Gözlem masası', sorular: [
      { id: 'i4', tur: 'dogruyanlis', kazanim: 'F.4.4.4', ozet: 'Hâl değişimi hakkında yargılar',
        soru: 'Kartlara dokun; doğru mu yanlış mı karar ver.',
        ifadeler: [
          ['Buz eridiğinde yeni bir madde oluşur.', false, 'Hayır. Buz da su da aynı maddedir; yalnız hâli değişir. Hâl değişiminde madde değişmez.'],
          ['Islak zeminin kuruması buharlaşmadır.', true, 'Doğru. Zemindeki su ısı alıp gaz hâle geçer.'],
          ['Donma sırasında madde çevresine ısı verir.', true, 'Doğru. Sıvıdan katıya geçerken madde ısı verir.'],
          ['Bir bardak buzlu suyun dışındaki damlalar bardaktan sızan sudur.', false, 'Hayır. Bunlar havadaki su buharının soğuk bardakta yoğuşmasıyla oluşur.'],
        ],
        ipucu: 'Buzlu bardağın dışındaki su nereden geliyor olabilir?',
        aciklama: 'Hâl değişiminde madde değişmez, yalnız hâli değişir. Bardağın dışındaki damlalar havadaki su buharının yoğuşmasıdır.' },
      { id: 'i5', tur: 'secmeli', kazanim: 'F.4.4.4', ozet: 'Buharlaşmayı hızlandıran etken',
        soru: 'Mete aynı miktarda suyu iki tabağa koydu. Birini güneşe, ötekini gölgeye bıraktı. Akşam güneştekinin daha az kaldığını gördü.\n\nBu gözlem neyi gösterir?',
        secenekler: [
          'Sıcaklık arttıkça buharlaşma hızlanır.',
          'Suyun rengi buharlaşmayı etkiler.',
          'Gölgedeki su donmuştur.'],
        dogru: 0,
        ipucu: 'İki tabak arasındaki tek fark neydi?',
        aciklama: 'İki tabak arasındaki tek fark sıcaklıktır. Güneşte daha çok su buharlaştığına göre sıcaklık arttıkça buharlaşma hızlanır.' },
      { id: 'i6', tur: 'sirala', kazanim: 'F.4.4.4', ozet: 'Su döngüsündeki sıralama',
        soru: 'Bir su damlasının yolculuğunu doğru sıraya diz.',
        ogeler: [
          'Denizdeki su güneşten ısı alır.',
          'Su buharlaşarak gaz hâline geçer ve yükselir.',
          'Yükseklerde soğuyan su buharı yoğuşur, bulutları oluşturur.',
          'Bulutlardaki damlalar büyüyüp yağmur olarak yeryüzüne düşer.'],
        ipucu: 'Önce ısı alınır mı, ısı verilir mi?',
        aciklama: 'Su önce ısı alıp buharlaşır, yükselir; soğuyunca ısı verip yoğuşur, bulut olur ve yağmur olarak düşer.' },
    ]},
    { ad: '3. Ocak · Mutfak ustası', sorular: [
      { id: 'i7', tur: 'isaretle', kazanim: 'F.4.4.4', sutun: 2, ozet: 'Yoğuşma örneklerini seçme',
        soru: 'Yoğuşmaya örnek olan bütün durumları işaretle.',
        ogeler: [
          { t: 'Kış sabahı araba camının içinin buğulanması', dogru: true },
          { t: 'Çamaşırın ipte kuruması' },
          { t: 'Sıcak çorbanın üstündeki kapağın altında damlacıklar oluşması', dogru: true },
          { t: 'Buzdolabından çıkarılan şişenin dışının terlemesi', dogru: true },
          { t: 'Tencerede suyun kaynaması' },
          { t: 'Sabah otların üzerinde çiy tanelerinin oluşması', dogru: true }],
        ipucu: 'Yoğuşmada gaz hâlindeki su sıvıya dönüşür; yani bir yerde su damlası ortaya çıkar.',
        aciklama: 'Buğulanma, kapak altındaki damlacıklar, terleyen şişe ve çiy taneleri yoğuşmadır: su buharı soğuk bir yüzeyde sıvıya döner. Kuruma ve kaynama ise buharlaşmadır.' },
      { id: 'i8', tur: 'bosluk', kazanim: 'F.4.4.4', ozet: 'Deney raporunu tamamlama',
        soru: 'Deney raporunu tamamla.\n\nDENEY: Buzdolabından çıkarılan bir kap buz, tezgâhta bırakılıp gözlenmiştir.',
        metin: 'Buz, ortamdan ___ aldığı için bir süre sonra ___ başladı ve ___ hâle geçti. Bu olaya ___ denir. Kaptaki maddenin kendisi değişmedi, yalnız ___ değişti.',
        dogru: ['ısı', 'erimeye', 'sıvı', 'erime', 'hâli'],
        celdirici: ['soğuk', 'donmaya'],
        ipucu: 'Buz, oda sıcaklığındaki havadan ne alır?',
        aciklama: 'Buz ortamdan ısı alır, erir ve sıvı hâle geçer. Madde yine sudur; yalnız hâli değişmiştir.' },
      { id: 'i9', tur: 'secmeli', kazanim: 'F.4.4.4', ozet: 'Donmanın etkisini yorumlama',
        soru: 'Kışın çok soğuk gecelerde su borularının patlamaması için musluktan ince bir su akıtılması önerilir.\n\nBunun nedeni aşağıdakilerden hangisidir?',
        secenekler: [
          'Akan su daha çabuk buharlaşır.',
          'Akan suyun donması zorlaşır, böylece boru içinde buz oluşmaz.',
          'Akan su boruyu temizler.'],
        dogru: 1,
        ipucu: 'Durgun su mu daha kolay donar, akan su mu?',
        aciklama: 'Durgun su daha kolay donar. Su akmaya devam ederse donması zorlaşır; boruda buz oluşmaz ve boru patlamaz.' },
      { id: 'i10', tur: 'kisa', kazanim: 'F.4.4.4', ozet: 'Günlük yaşamda hâl değişimini açıklama',
        soru: 'Mete, dondurucudan çıkardığı bir tabak dondurulmuş bezelyeyi tezgâhta unuttu. Akşam tabakta su birikmiş olduğunu gördü. Tabaktaki suyun oluşmasına yol açan hâl değişiminin adını yaz.',
        dogru: ['erime', 'erimedir'], sayi: false,
        ipucu: 'Bezelyelerin üstündeki buz ortamdan ısı alınca ne oldu?',
        aciklama: 'Bezelyelerin üzerindeki buz, ortamdan ısı alarak eridi ve tabakta su birikti. Bu olay erimedir.' },
    ]},
  ],
};
