// Maddenin hâlleri: katı, sıvı, gaz. Kazanım F.4.4.3.x — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Yıllık plan: 18. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const tanecik = (yerler, baslik, renk) => `<svg viewBox="0 0 110 120" width="110" aria-hidden="true">
  <text x="55" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="#15607a">${baslik}</text>
  <path d="M14 26 L14 108 L96 108 L96 26" fill="none" stroke="#15607a" stroke-width="3"/>
  ${yerler.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${renk}" stroke="#15607a" stroke-width="2"/>`).join('')}
</svg>`;
const KATI = tanecik([[30,56],[48,56],[66,56],[84,56],[30,74],[48,74],[66,74],[84,74],[30,92],[48,92],[66,92],[84,92]], 'Katı', '#8fb7ff');
const SIVI = tanecik([[28,74],[46,70],[64,76],[82,71],[32,92],[52,94],[72,90],[88,94]], 'Sıvı', '#7ed6a5');
const GAZ  = tanecik([[26,36],[62,44],[90,32],[38,70],[78,66],[30,100],[66,96],[92,88]], 'Gaz', '#ffc66b');

const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eaf7ff"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#15607a">Tanecik Laboratuvarı</text>
  <g transform="translate(16,26) scale(0.85)">${KATI}</g>
  <g transform="translate(126,26) scale(0.85)">${SIVI}</g>
  <g transform="translate(236,26) scale(0.85)">${GAZ}</g>
</svg>`;

export default {
  id: 'fen-maddenin-halleri',
  ad: 'Tanecik Laboratuvarı: Maddenin Hâlleri',
  ders: 'Fen', dersAd: 'Fen Bilimleri', tur: 'etkinlik',
  hedef: 'Fen/maddeninhalleri.html',
  giris: 'Laboratuvarda üç kap var: birinde buz, birinde su, birinde su buharı. Hepsi aynı madde ama üçü de bambaşka davranıyor! Mikroskobu eline al, taneciklerin nasıl dizildiğine bak ve maddenin üç hâlini çöz.',
  kapak,
  bolumler: [
    { ad: '1. Tezgâh · Üç hâli tanı', sorular: [
      { id: 'h1', tur: 'bosluk', kazanim: 'F.4.4.3', ozet: 'Katı, sıvı, gaz tanımı',
        soru: 'Laboratuvar panosundaki bilgi kartını tamamla.\n\nBİLGİ: Maddeler doğada katı, sıvı ve gaz hâlde bulunur.',
        metin: 'Belirli bir şekli ve belirli bir hacmi olan maddeler ___ hâldedir. Belirli bir hacmi olan ama bulunduğu kabın şeklini alan maddeler ___ hâldedir. Ne belirli bir şekli ne de belirli bir hacmi olan, bulunduğu kabın her yerine yayılan maddeler ise ___ hâldedir.',
        dogru: ['katı', 'sıvı', 'gaz'],
        celdirici: ['sıcak', 'ağır'],
        ipucu: 'Bir taşın şekli değişir mi? Peki suyun?',
        aciklama: 'Katının şekli de hacmi de bellidir. Sıvının hacmi bellidir ama şekli kabına göre değişir. Gazın ikisi de belli değildir, kabın tamamına yayılır.' },
      { id: 'h2', tur: 'grupla', kazanim: 'F.4.4.3', ozet: 'Maddeleri hâllerine göre ayırma',
        soru: 'Maddeleri doğru sepete taşı.',
        gruplar: ['Katı', 'Sıvı', 'Gaz'],
        kartlar: [
          { t: 'Buz küpü', g: 0 }, { t: 'Demir çivi', g: 0 }, { t: 'Tahta kaşık', g: 0 }, { t: 'Taş', g: 0 },
          { t: 'Süt', g: 1 }, { t: 'Zeytinyağı', g: 1 }, { t: 'Meyve suyu', g: 1 },
          { t: 'Balonun içindeki hava', g: 2 }, { t: 'Su buharı', g: 2 }, { t: 'Doğal gaz', g: 2 }],
        ipucu: 'Maddeyi başka bir kaba koysan şekli değişir mi?',
        aciklama: 'Buz, çivi, kaşık ve taş katıdır. Süt, zeytinyağı ve meyve suyu kabının şeklini alır, sıvıdır. Hava, su buharı ve doğal gaz her yere yayılır, gazdır.' },
      { id: 'h3', tur: 'eslestir', kazanim: 'F.4.4.3', ozet: 'Hâl ve tanecik düzeni',
        soru: 'Maddenin hâllerini tanecik düzenleriyle eşleştir.',
        ciftler: [
          ['Katı', 'Tanecikler sıkı dizili, titreşir ama yer değiştirmez'],
          ['Sıvı', 'Tanecikler birbirine yakın ama kayarak yer değiştirir'],
          ['Gaz', 'Tanecikler birbirinden uzak, her yöne hızla dağılır']],
        ipucu: 'Hangi hâlde tanecikler sımsıkı dizilidir?',
        aciklama: 'Katıda tanecikler sıkı ve düzenlidir, titreşirler ama yer değiştirmezler. Sıvıda yakındır ama kayabilir. Gazda uzaktır ve serbestçe hareket eder.' },
    ]},
    { ad: '2. Tezgâh · Şekil ve hacim', sorular: [
      { id: 'h4', tur: 'dogruyanlis', kazanim: 'F.4.4.3', ozet: 'Hâllerin özellikleri hakkında yargılar',
        soru: 'Kartlara dokun; doğru mu yanlış mı karar ver.',
        ifadeler: [
          ['Bir sıvıyı dar bir şişeden geniş bir kâseye boşaltırsak miktarı değişmez.', true, 'Sıvının şekli değişir ama hacmi aynı kalır. 200 mL su hangi kapta olursa olsun 200 mL\'dir.'],
          ['Katı maddeler bulundukları kabın şeklini alır.', false, 'Katıların kendi şekli vardır. Bir taşı kâseye koyarsak taş kâse biçimine girmez.'],
          ['Gazlar konuldukları kabın her yerine yayılır.', true, 'Gaz tanecikleri serbest hareket ettiği için kabın tamamını doldurur.'],
          ['Buz, su ve su buharı birbirinden farklı maddelerdir.', false, 'Üçü de aynı maddedir: su. Yalnız hâlleri farklıdır.'],
        ],
        ipucu: 'Buzun erimesiyle ortaya çıkan şey nedir?',
        aciklama: 'Sıvılar şeklini değiştirir ama hacmini korur; katıların kendi şekli vardır; gazlar kabı tamamen doldurur. Buz, su ve su buharı aynı maddenin üç hâlidir.' },
      { id: 'h5', tur: 'isaretle', kazanim: 'F.4.4.3', sutun: 2, ozet: 'Gazın özelliklerini seçme',
        soru: 'Gaz hâlindeki maddelerin özelliği olan bütün cümleleri işaretle.',
        ogeler: [
          { t: 'Bulunduğu kabın tamamını doldurur.', dogru: true },
          { t: 'Belirli bir şekli yoktur.', dogru: true },
          { t: 'Elle tutulup şekli korunarak taşınabilir.' },
          { t: 'Tanecikleri birbirinden uzaktır.', dogru: true },
          { t: 'Belirli bir hacmi yoktur.', dogru: true },
          { t: 'Her zaman gözle görülür.' }],
        ipucu: 'Odadaki havayı görebiliyor musun?',
        aciklama: 'Gazın belirli şekli ve hacmi yoktur, kabı doldurur, tanecikleri uzaktır. Elle tutulamaz ve çoğu gaz gözle görülmez.' },
      { id: 'h6', tur: 'secmeli', kazanim: 'F.4.4.3', ozet: 'Sıvının hacmini koruması',
        soru: 'Elif 250 mililitre suyu uzun ve ince bir bardaktan, kısa ve geniş bir bardağa boşalttı. Suyun yüksekliği azaldı.\n\nElif\'in gözlemine göre aşağıdakilerden hangisi doğrudur?',
        secenekler: [
          'Suyun miktarı azaldı, çünkü yüksekliği düştü.',
          'Suyun şekli değişti ama miktarı yine 250 mililitredir.',
          'Su katı hâle geçti.'],
        dogru: 1,
        ipucu: 'Sıvının hangi özelliği kaba göre değişir, hangisi değişmez?',
        aciklama: 'Sıvı bulunduğu kabın şeklini alır, bu yüzden yüksekliği değişir. Ama hacmi (miktarı) değişmez: su yine 250 mililitredir.' },
    ]},
    { ad: '3. Tezgâh · Laboratuvar ustası', sorular: [
      { id: 'h7', tur: 'sirala', kazanim: 'F.4.4.3', ozet: 'Taneciklerin dizilişini sıralama',
        soru: 'Maddeleri, taneciklerinin birbirine en YAKIN olduğundan en UZAK olduğuna doğru sırala.',
        ogeler: ['Demir çivi (katı)', 'Zeytinyağı (sıvı)', 'Hava (gaz)'],
        ipucu: 'Katı, sıvı, gaz sırasına göre düşün.',
        aciklama: 'Tanecikler katıda en sıkı, sıvıda daha gevşek, gazda en uzaktır: demir çivi → zeytinyağı → hava.' },
      { id: 'h8', tur: 'bosluk', kazanim: 'F.4.4.3', ozet: 'Deney sonucunu yorumlama',
        soru: 'Deney raporunu tamamla.\n\nDENEY: Aynı miktardaki su, buz ve su buharı üç ayrı kapta gözlenmiştir.',
        metin: 'Buz kaptan çıkarıldığında şeklini ___ . Su kaba göre şeklini ___ ama miktarı aynı kalır. Su buharı kabın ağzı açıksa odaya ___ . Üçünde de madde ___ .',
        dogru: ['korur', 'değiştirir', 'yayılır', 'aynıdır'],
        celdirici: ['kaybolur', 'ağırlaşır'],
        ipucu: 'Buz, su ve su buharı hangi maddenin hâlleridir?',
        aciklama: 'Katı şeklini korur, sıvı şeklini değiştirir ama hacmini korur, gaz yayılır. Üçü de sudur; yalnız hâlleri farklıdır.' },
      { id: 'h9', tur: 'secmeli', kazanim: 'F.4.4.3', ozet: 'Günlük yaşamdan hâl ayırt etme',
        soru: 'Bir market poşetinin içine hava üflenip ağzı bağlanıyor. Poşet şişiyor ve her yeri doluyor.\n\nBu gözlem havanın hangi özelliğini gösterir?',
        secenekler: [
          'Havanın belirli bir şekli olduğunu',
          'Havanın bulunduğu kabın her yerine yayıldığını',
          'Havanın katı olduğunu'],
        dogru: 1,
        ipucu: 'Poşetin yalnız bir köşesi mi şişti, her yeri mi?',
        aciklama: 'Hava gazdır. Gazlar bulundukları kabın tamamına yayılır; bu yüzden poşetin her yeri şişer.' },
      { id: 'h10', tur: 'isaretle', kazanim: 'F.4.4.3', sutun: 2, ozet: 'Katıları seçme',
        soru: 'Katı hâlde olan bütün maddeleri işaretle.',
        ogeler: [
          { t: 'Kalem', dogru: true },
          { t: 'Sirke' },
          { t: 'Tuz tanesi', dogru: true },
          { t: 'Balondaki hava' },
          { t: 'Cam bardak', dogru: true },
          { t: 'Şeker tanesi', dogru: true },
          { t: 'Kolonya' },
          { t: 'Kum tanesi', dogru: true }],
        ipucu: 'Dökülen şeylerin tek bir tanesini düşün: o tanenin kendi şekli var mı?',
        aciklama: 'Kalem, tuz, bardak, şeker ve kum katıdır; toz hâlinde dökülseler bile her tanecik şeklini korur. Sirke ve kolonya sıvı, balondaki hava gazdır.' },
    ]},
  ],
};
