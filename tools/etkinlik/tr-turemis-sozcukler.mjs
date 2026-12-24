// Türemiş sözcükler: kök ve yapım eki. Kazanım T.4.4.x — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Kaynak sıra: Türkçe Avcı s. 161–166. 143–160 arası konular (hikâye unsurları, metnin bölümleri,
// yabancı sözcükler) portalda zaten var: hikayededektifi, metninbolumleri, dilkoruyucusu.
// Yıllık plan: 19. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eef9ec"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#2f6b32">Sözcük Fidanlığı</text>
  <g stroke="#3f5c2a" stroke-width="3" fill="none">
    <path d="M180 120 v-34"/>
    <path d="M180 92 q-34 -4 -52 -24 M180 92 q34 -4 52 -24 M180 86 q-18 -22 -10 -40 M180 86 q18 -22 10 -40"/>
  </g>
  <g fill="#8fcf7a" stroke="#3f5c2a" stroke-width="2">
    <ellipse cx="124" cy="64" rx="26" ry="15"/><ellipse cx="236" cy="64" rx="26" ry="15"/>
    <ellipse cx="166" cy="42" rx="24" ry="14"/><ellipse cx="214" cy="42" rx="24" ry="14"/>
  </g>
  <g font-size="11" font-weight="700" fill="#24431a" text-anchor="middle">
    <text x="124" y="68">gözlük</text><text x="236" y="68">gözcü</text><text x="166" y="46">gözlem</text><text x="214" y="46">gözde</text>
  </g>
  <rect x="150" y="118" width="60" height="22" rx="5" fill="#d9b382" stroke="#7a4f20" stroke-width="2"/>
  <text x="180" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#5a3613">GÖZ</text>
</svg>`;

export default {
  id: 'tr-turemis-sozcukler',
  ad: 'Sözcük Fidanlığı: Türemiş Sözcükler',
  ders: 'Turkce', dersAd: 'Türkçe', tur: 'etkinlik',
  hedef: 'Turkce/turemissozcukler.html',
  giris: 'Sözcük Fidanlığı\'nda her sözcük bir fidan gibi büyür. Köke doğru eki ekleyince yeni bir sözcük filizlenir! Bahçıvan Umut sana soruyor: "Hangi sözcük kök, hangisi türemiş? Hadi, fidanlığı birlikte düzenleyelim."',
  kapak,
  bolumler: [
    { ad: '1. Fidanlık · Kök ve ek', sorular: [
      { id: 's1', tur: 'bosluk', kazanim: 'T.4.4', ozet: 'Kök ve türemiş sözcük tanımı',
        soru: 'Fidanlık panosundaki bilgi kartını tamamla.',
        metin: 'Bir sözcüğün parçalanamayan, anlamlı en küçük parçasına ___ denir. Köke yeni bir anlam katan ekler getirilerek yapılan sözcüklere ___ sözcük denir. "Kitaplık" sözcüğünde kök ___ , eklenen ek ise ___ ekidir.',
        dogru: ['kök', 'türemiş', 'kitap', '-lık'],
        celdirici: ['cümle', 'basit'],
        ipucu: '"Kitaplık" sözcüğünden eki atınca geriye hangi anlamlı sözcük kalır?',
        aciklama: 'Kök, sözcüğün anlamlı en küçük parçasıdır. Köke yapım eki gelirse türemiş sözcük oluşur: kitap + -lık → kitaplık.' },
      { id: 's2', tur: 'grupla', kazanim: 'T.4.4', ozet: 'Kök mü, türemiş mi',
        soru: 'Sözcükleri doğru sepete taşı.',
        gruplar: ['Kök hâlinde', 'Türemiş sözcük'],
        kartlar: [
          { t: 'yol', g: 0 }, { t: 'su', g: 0 }, { t: 'göz', g: 0 }, { t: 'kış', g: 0 },
          { t: 'yolcu', g: 1 }, { t: 'sulak', g: 1 }, { t: 'gözlük', g: 1 }, { t: 'kışlık', g: 1 }],
        ipucu: 'Sözcükten bir parça atınca geriye anlamlı bir sözcük kalıyor VE o parça sözcüğe yeni bir anlam kattıysa türemiştir.',
        aciklama: 'Yol, su, göz ve kış kök hâlindedir; parçalanamaz. Yolcu, sulak, gözlük ve kışlık köke ek getirilerek türetilmiştir.' },
      { id: 's3', tur: 'eslestir', kazanim: 'T.4.4', ozet: 'Türemiş sözcüğün kökünü bulma',
        soru: 'Türemiş sözcükleri kökleriyle eşleştir.',
        ciftler: [
          ['simitçi', 'simit'],
          ['tuzluk', 'tuz'],
          ['sevgi', 'sev-'],
          ['yazar', 'yaz-'],
          ['demirci', 'demir']],
        ipucu: 'Sözcükten ekleri atınca geriye ne kalıyor?',
        aciklama: 'Simitçi → simit, tuzluk → tuz, sevgi → sev-, yazar → yaz-, demirci → demir. "Sev-" ve "yaz-" eylem kökleridir.' },
    ]},
    { ad: '2. Fidanlık · Ek ekle, sözcük türet', sorular: [
      { id: 's4', tur: 'bosluk', kazanim: 'T.4.4', ozet: 'Köke ek getirerek sözcük türetme',
        soru: 'Cümleleri, köke uygun ek getirerek oluşan sözcüklerle tamamla.',
        metin: 'Dişlerimizi tedavi eden kişiye, "diş" köküne -çi ekini getirerek ___ deriz. "Ekmek" köküne -çi ekini getirince ekmek satan kişi anlamında ___ olur. "Oyun" köküne -cu ekini getirince oyun oynayan kişi anlamında ___ olur.',
        dogru: ['dişçi', 'ekmekçi', 'oyuncu'],
        celdirici: ['dişsiz', 'oyunsuz'],
        ipucu: 'Ekleri köklerin sonuna getirip okuyarak dene.',
        aciklama: 'diş + -çi → dişçi, ekmek + -çi → ekmekçi, oyun + -cu → oyuncu. Her ek köke yeni bir anlam katar.' },
      { id: 's5', tur: 'isaretle', kazanim: 'T.4.4', sutun: 2, ozet: 'Türemiş sözcükleri seçme',
        soru: 'Türemiş olan bütün sözcükleri işaretle.',
        ogeler: [
          { t: 'kalemlik', dogru: true },
          { t: 'ağaç' },
          { t: 'balıkçı', dogru: true },
          { t: 'taş' },
          { t: 'sözlük', dogru: true },
          { t: 'bulut' },
          { t: 'gözlemci', dogru: true },
          { t: 'bilgi', dogru: true }],
        ipucu: 'Sondaki parçayı at: geriye anlamlı bir sözcük kalıyor mu ve o parça yeni bir anlam katmış mı?',
        aciklama: 'Kalemlik, balıkçı, sözlük, gözlemci ve bilgi türemiştir (kalem, balık, söz, gözlem, bil-). Ağaç, taş ve bulut kök hâlindedir.' },
      { id: 's6', tur: 'secmeli', kazanim: 'T.4.4', ozet: 'Çekim ekiyle yapım ekini ayırt etme',
        soru: 'Bazı ekler sözcüğe yeni anlam katmaz, yalnız cümledeki görevini değiştirir. Bunlara çekim eki denir.\n\nAşağıdaki sözcüklerden hangisi TÜREMİŞ bir sözcüktür?',
        secenekler: ['kitaplar', 'kitabı', 'kitaplık'],
        dogru: 2,
        ipucu: 'Hangisi yepyeni bir varlığın adı oldu?',
        aciklama: '"Kitaplar" çoğul ekiyle, "kitabı" belirtme ekiyle yapılmıştır; bunlar çekim ekidir ve yeni sözcük türetmez. "Kitaplık" ise kitap koyulan yer anlamında yeni bir sözcüktür.' },
      { id: 's7', tur: 'grupla', kazanim: 'T.4.4', ozet: 'Yapım eki mi, çekim eki mi',
        soru: 'Sözcükleri doğru sepete taşı.',
        gruplar: ['Yeni sözcük türemiş', 'Yalnız çekim eki almış'],
        kartlar: [
          { t: 'sulak', g: 0 }, { t: 'süpürge', g: 0 }, { t: 'gözlükçü', g: 0 },
          { t: 'evler', g: 1 }, { t: 'okula', g: 1 }, { t: 'defterim', g: 1 }, { t: 'yoldan', g: 1 }],
        ipucu: 'Sözcük yepyeni bir anlam mı kazandı, yoksa yalnız çoğul ya da hâl eki mi aldı?',
        aciklama: 'Sulak, süpürge ve gözlükçü yeni sözcüklerdir. Evler, okula, defterim ve yoldan ise çoğul, hâl ve iyelik ekleri almıştır; yeni sözcük değildir.' },
    ]},
    { ad: '3. Fidanlık · Bahçıvan ustası', sorular: [
      { id: 's8', tur: 'eslestir', kazanim: 'T.4.4', ozet: 'Türemiş sözcüğün anlamı',
        soru: 'Türemiş sözcükleri anlamlarıyla eşleştir.',
        ciftler: [
          ['kalemlik', 'Kalem konulan kap'],
          ['gözlükçü', 'Gözlük satan ya da yapan kişi'],
          ['kışlık', 'Kış mevsiminde kullanılan'],
          ['susuz', 'Suyu olmayan']],
        ipucu: 'Ekin kattığı anlama dikkat et: -lık yer ya da kap, -cı kişi, -sız yokluk bildirir.',
        aciklama: 'Ekler köke anlam katar: -lik kap ya da yer, -cı meslek ya da kişi, -lık mevsim için kullanım, -sız yokluk.' },
      { id: 's9', tur: 'isaretle', kazanim: 'T.4.4', sutun: 2, ozet: 'Aynı kökten türeyenleri bulma',
        soru: '"SÖZ" kökünden türemiş bütün sözcükleri işaretle.',
        ogeler: [
          { t: 'sözlük', dogru: true },
          { t: 'sözcük', dogru: true },
          { t: 'sözleşme', dogru: true },
          { t: 'süzgeç' },
          { t: 'sözsüz', dogru: true },
          { t: 'sezgi' },
          { t: 'sözlü', dogru: true }],
        ipucu: 'Sözcüğü yüksek sesle oku: içinde "söz" anlamı var mı?',
        aciklama: 'Sözlük, sözcük, sözleşme, sözsüz ve sözlü "söz" kökünden türemiştir. "Süzgeç" süz- kökünden, "sezgi" sez- kökünden gelir; yazılışları benzese de kökleri farklıdır.' },
      { id: 's10', tur: 'secmeli', kazanim: 'T.4.4', ozet: 'Kökü değişen sözcüğü ayırt etme',
        soru: 'Umut panoya "BAL" kökünden türeyen sözcükler yazacak.\n\nAşağıdakilerden hangisi panoya YAZILMAMALIDIR?',
        secenekler: ['ballı', 'balcı', 'balık'],
        dogru: 2,
        ipucu: 'Hangisinin anlamının bal ile ilgisi yok?',
        aciklama: '"Ballı" ve "balcı" bal kökünden türer. "Balık" yazılışı benzese de bal ile ilgili değildir; kendisi bir köktür. Yazılış benzerliği her zaman aynı kök anlamına gelmez.' },
      { id: 's11', tur: 'bosluk', kazanim: 'T.4.4', ozet: 'Metinde türemiş sözcükleri kullanma',
        soru: 'Umut\'un fidanlık günlüğünü tamamla. Boşluklara yalnız TÜREMİŞ sözcükler gelecek.',
        metin: 'Bugün bilmediğim sözcükleri ___ açıp aradım. Sonra kalemlerimi ___ içine yerleştirdim. Camı yeni silinen seranın içi çok ___ idi. Fidanları saksıya dizen ___ bize kökleri anlattı.',
        dogru: ['sözlükten', 'kalemliğin', 'ışıklı', 'bahçıvan'],
        celdirici: ['kitaptan', 'kutunun'],
        ipucu: 'Her boşluktaki sözcüğün kökünü bul: söz, kalem, ışık, bahçe.',
        aciklama: 'Hepsi türemiş sözcüktür: söz + -lük → sözlük, kalem + -lik → kalemlik, ışık + -lı → ışıklı, bahçe + -van → bahçıvan. Kökten sonra gelen bu ekler yeni anlam katar.' },
    ]},
  ],
};
