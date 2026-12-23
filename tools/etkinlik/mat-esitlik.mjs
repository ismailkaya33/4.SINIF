// M.4.1.5.7. Aralarında eşitlik durumu olan iki matematiksel ifadeden birinde verilmeyen değeri belirler ve
//            eşitliğin sağlandığını açıklar.
// M.4.1.5.8. Aralarında eşitlik durumu olmayan iki matematiksel ifadenin eşit olması için yapılması gereken
//            işlemleri açıklar.
// Yıllık plan: 17. hafta (11–15 Ocak), 3. Ünite.
const kefe = (x, yuk) => `<g transform="translate(${x},0)"><path d="M-34 ${70 - yuk} h68" stroke="#6b4a1f" stroke-width="3"/><path d="M-30 ${70 - yuk} q30 26 60 0" fill="#ffd79a" stroke="#6b4a1f" stroke-width="3"/><path d="M0 ${30} v${40 - yuk}" stroke="#6b4a1f" stroke-width="2"/></g>`;
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect x="0" y="0" width="360" height="150" fill="#eaf4ff"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#2f6f9f">İki yan eşitse terazi dengede!</text>
  <g transform="translate(180,40)">
    <path d="M0 10 v70" stroke="#6b4a1f" stroke-width="6"/>
    <path d="M-60 30 h120" stroke="#6b4a1f" stroke-width="5"/>
    <circle cx="0" cy="30" r="7" fill="#2f6f9f"/>
    <path d="M-40 80 h80 l10 18 h-100z" fill="#c8a36a" stroke="#6b4a1f" stroke-width="3"/>
    ${kefe(-60, 0)}${kefe(60, 0)}
  </g>
  <text x="120" y="128" text-anchor="middle" font-size="17" font-weight="700" fill="#1f4f74">25 + 15</text>
  <text x="180" y="128" text-anchor="middle" font-size="19" font-weight="700" fill="#b4451f">=</text>
  <text x="240" y="128" text-anchor="middle" font-size="17" font-weight="700" fill="#1f4f74">30 + 10</text>
</svg>`;

export default {
  id: 'mat-esitlik',
  ad: 'Denge Atölyesi: Eşitlik',
  ders: 'Matematik', dersAd: 'Matematik', tur: 'etkinlik',
  hedef: 'Matematik/esitlik.html',
  giris: 'Ada ile Umut, dedelerinin oyuncak atölyesinde çalışıyor. Atölyedeki eski terazi, iki yanı eşit olmadan hiçbir kutuyu teslim etmiyor. Dengeyi kurmalarına yardım eder misin?',
  kapak,
  bolumler: [
    { ad: '1. İstasyon · Terazinin dili', sorular: [
      { id: 'e1', tur: 'dogruyanlis', kazanim: 'M.4.1.5.7', ozet: 'Eşitlik kavramı',
        soru: 'Atölyenin duvarında eşitlikle ilgili kartlar asılı. Her kartı oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Eşittir işaretinin iki yanındaki değer aynı olmalıdır.', true, 'Eşittir, "iki yan aynı değerde" demektir; terazinin dengede durması gibi.'],
          ['Eşittir işareti "sonucu buraya yaz" demektir; iki yanın eşit olması gerekmez.', false, 'Çok yapılan bir yanılgı. 8 + 5 = 13 + 2 yazarsak eşitlik bozulur: 13 ile 15 eşit değildir.'],
          ['Bir eşitliğin sol yanına 40 eklersek, eşitliğin bozulmaması için sağ yanına da 40 eklemeliyiz.', true, 'Terazinin bir kefesine ağırlık koyarsak, öteki kefeye de aynısını koymalıyız.'],
          ['125 + 75 = 180 + 20 eşitliği doğrudur.', true, 'Sol yan 200, sağ yan da 200. İki yan eşit olduğu için eşitlik sağlanır.']],
        ipucu: 'Her kartı küçük bir örnekle dene: sol yanı hesapla, sağ yanı hesapla, karşılaştır.',
        aciklama: 'Eşittir işareti bir "denge" işaretidir: iki yanın değeri aynı olmalıdır. Bir yana yapılan işlem öteki yana da yapılır.' },
      { id: 'e2', tur: 'grupla', kazanim: 'M.4.1.5.7', ozet: 'Dengede mi, değil mi',
        soru: 'Umut kutuların üstündeki eşitlikleri okudu. Hangi terazi dengede, hangisi değil? Kartları doğru sepete taşı.',
        gruplar: ['Dengede (iki yan eşit)', 'Dengede değil'],
        kartlar: [
          { t: '35 + 48 = 50 + 33', g: 0 }, { t: '120 − 45 = 60 + 15', g: 0 }, { t: '9 × 8 = 60 + 12', g: 0 },
          { t: '144 : 12 = 6 + 5', g: 1 }, { t: '250 + 130 = 400 − 30', g: 1 }, { t: '7 × 9 = 70 − 6', g: 1 }],
        ipucu: 'Önce solu, sonra sağı hesapla. İki sayı aynıysa terazi dengededir.',
        aciklama: 'Dengede olanlar: 83 = 83 · 75 = 75 · 72 = 72. Dengede olmayanlar: 12 ile 11, 380 ile 370, 63 ile 64.' },
    ]},
    { ad: '2. İstasyon · Eksik ağırlığı bul', sorular: [
      { id: 'e3', tur: 'kisa', kazanim: 'M.4.1.5.7', dogru: 210, ozet: 'Verilmeyen değer: 1 250 + 460',
        soru: 'Terazinin sol kefesinde 1 250 ve 460 gramlık iki kutu var. Sağ kefede 1 500 gramlık bir kutu duruyor. Terazinin dengelenmesi için sağ kefeye kaç gramlık kutu daha konmalıdır?',
        birim: 'gram',
        ipucu: 'Önce sol yanı topla, sonra sağ yandaki 1 500 gramı çıkar.',
        aciklama: '1 250 + 460 = 1 710. Sağ yanda 1 500 var: 1 710 − 1 500 = 210. Sağ kefeye 210 gramlık kutu konur, iki yan da 1 710 gram olur.' },
      { id: 'e4', tur: 'kisa', kazanim: 'M.4.1.5.7', dogru: 200, ozet: 'Verilmeyen değer: 36 × 5 = ? − 20',
        soru: 'Atölyedeki 36 kutunun her birinde 5 oyuncak var. Bu sayı, büyük depodaki oyuncak sayısının 20 eksiğine eşittir. Depoda kaç oyuncak vardır?',
        ipucu: '36 × 5 işleminin sonucunu bul. Depodaki sayıdan 20 çıkarınca bu sonucu buluyoruz.',
        aciklama: '36 × 5 = 180. Depodaki sayı 20 fazla olmalı: 180 + 20 = 200. Sağlama: 200 − 20 = 180.' },
      { id: 'e5', tur: 'bosluk', kazanim: 'M.4.1.5.7', ozet: 'Eşitliği açıklama cümlesi',
        soru: 'Ada, bulduğu sonucu deftere açıklıyor. Kartları doğru boşluklara sürükle.',
        metin: 'Sol yanın değeri 1 710, sağ yanın değeri 1 500 olduğuna göre sağ yan ___ gram eksiktir. Sağ yana bu kadar eklenince iki yan da ___ gram olur ve eşitlik ___ .',
        dogru: ['210', '1 710', 'sağlanır'],
        celdirici: ['3 210', 'bozulur', '1 500'],
        ipucu: 'Fark = büyük değer − küçük değer. Eklemeyi yapınca iki yan da büyük değere ulaşır.',
        aciklama: '1 710 − 1 500 = 210 eksik. 1 500 + 210 = 1 710 olunca iki yan eşitlenir, yani eşitlik sağlanır.' },
    ]},
    { ad: '3. İstasyon · Dengeyi kur', sorular: [
      { id: 'e6', tur: 'secmeli', kazanim: 'M.4.1.5.8', dogru: 1, ozet: 'Dengeyi kurma: 48 + 27 ile 60 + 10',
        soru: 'Terazinin sol kefesinde 48 + 27, sağ kefesinde 60 + 10 gramlık kutular var. Terazi hangi işlemle dengeye gelir?',
        secenekler: ['Sol yana 5 gram eklenmeli.', 'Sağ yana 5 gram eklenmeli.', 'Sağ yandan 5 gram çıkarılmalı.', 'Terazi zaten dengededir, işlem gerekmez.'],
        ipucu: 'Önce iki yanı da hesapla, sonra hangisinin hafif kaldığına bak.',
        aciklama: '48 + 27 = 75, 60 + 10 = 70. Sağ yan 5 gram hafif; sağ yana 5 eklenirse iki yan da 75 olur.' },
      { id: 'e7', tur: 'secmeli', kazanim: 'M.4.1.5.8', dogru: 2, ozet: 'Dengeyi kurma: 8 × 7 ile 72 − 8',
        soru: 'Sol kefede 8 × 7, sağ kefede 72 − 8 işleminin sonucu kadar oyuncak var. Umut iki yanı eşitlemek istiyor. Ne yapmalı?',
        secenekler: ['Sol yandan 8 oyuncak çıkarmalı.', 'Sağ yana 8 oyuncak eklemeli.', 'Sağ yandan 8 oyuncak çıkarmalı.', 'Sol yana 16 oyuncak eklemeli.'],
        ipucu: 'Çarpmayı ve çıkarmayı yap; bu kez hangi yanın ağır olduğuna bak.',
        aciklama: 'Sol yan 56, sağ yan 64. Sağ yan 8 fazla; sağ yandan 8 çıkarılırsa iki yan da 56 olur. (Sol yana 8 eklemek de denge kurar ama seçeneklerde yok.)' },
      { id: 'e8', tur: 'eslestir', kazanim: 'M.4.1.5.8', ozet: 'Eşit olmayan ifade – gereken işlem',
        soru: 'Her teraziyi dengeye getiren işlemle eşleştir.',
        ciftler: [
          ['340 + 160 ile 400 + 60', 'Sağ yana 40 eklenmeli'],
          ['9 × 9 ile 90 − 15', 'Sağ yana 6 eklenmeli'],
          ['1 200 : 4 ile 250 + 70', 'Sağ yandan 20 çıkarılmalı'],
          ['75 − 28 ile 50 − 13', 'Sağ yana 10 eklenmeli']],
        ipucu: 'Her satırda önce iki yanı hesapla, sonra farkı bul.',
        aciklama: '500 ile 460 → 40 eksik · 81 ile 75 → 6 eksik · 300 ile 320 → 20 fazla · 47 ile 37 → 10 eksik.' },
      { id: 'e9', tur: 'isaretle', kazanim: 'M.4.1.5.7', sutun: 3, ozet: 'Doğru eşitlikleri seçme',
        soru: 'Atölyeye gelen etiketlerin bazıları yanlış yazılmış. Doğru olan bütün eşitlikleri işaretle.',
        ogeler: [
          { t: '60 : 5 = 4 × 3', dogru: true }, { t: '15 × 4 = 50 + 10', dogru: true }, { t: '800 : 10 = 60 + 25' },
          { t: '1 000 − 350 = 600 + 50', dogru: true }, { t: '7 × 8 = 48 + 6' }, { t: '2 500 : 5 = 400 + 100', dogru: true }],
        ipucu: 'Her etikette solu ve sağı ayrı ayrı hesapla; aynıysa doğrudur.',
        aciklama: 'Doğrular: 12 = 12 · 60 = 60 · 650 = 650 · 500 = 500. Yanlışlar: 80 ile 85 · 56 ile 54.' },
    ]},
    { ad: '4. İstasyon · Usta görevi', sorular: [
      { id: 'e10', tur: 'kisa', kazanim: 'M.4.1.5.7', dogru: 180, ozet: 'Çok adımlı denge problemi',
        soru: 'Ada, terazinin sol kefesine 125 gramlık 4 ağırlık koydu. Sağ kefede yalnızca 320 gramlık bir ağırlık var. Terazinin dengelenmesi için sağ kefeye kaç gram daha konmalıdır?',
        birim: 'gram',
        ipucu: 'Önce sol kefedeki toplamı bul: 125 × 4. Sonra sağ kefedeki 320 gramı çıkar.',
        aciklama: '125 × 4 = 500 gram. 500 − 320 = 180. Sağ kefeye 180 gram daha konunca iki yan da 500 gram olur.' },
      { id: 'e11', tur: 'sirala', kazanim: 'M.4.1.5.8', ozet: 'Denge kurma adımları',
        soru: 'Dengesi bozulan bir teraziyi eşitlerken izlenecek adımları doğru sıraya koy.',
        ogeler: [
          'İki yanın değerini ayrı ayrı hesapla.',
          'Değerleri karşılaştır, hangisinin ağır olduğunu bul.',
          'İki değer arasındaki farkı çıkarma ile bul.',
          'Farkı hafif yana ekle ya da ağır yandan çıkar.'],
        ipucu: 'Fark bulunmadan ekleme ya da çıkarma yapılamaz.',
        aciklama: 'Önce iki yan hesaplanır, karşılaştırılır, fark bulunur; en son fark kadar ekleme ya da çıkarma yapılır.' },
      { id: 'e12', tur: 'secmeli', kazanim: 'M.4.1.5.7', dogru: 0, ozet: 'Hata bulma: 1 400 : 7 = 150 + ?',
        soru: 'Umut, 1 400 : 7 = 150 + ___ eşitliğindeki boşluğa 350 yazdı. Sence hatası nedir?',
        secenekler: [
          'Boşluğa 50 yazmalıydı; Umut çıkarma yerine 150 ile 200\'ü toplamış.',
          'Hata yok, boşluğa 350 yazılır.',
          'Boşluğa 250 yazmalıydı.',
          'Eşitliğin sağ yanını da 7\'ye bölmesi gerekirdi.'],
        ipucu: '1 400 : 7 işlemini yap, sonra 150 ile arasındaki farkı bul.',
        aciklama: '1 400 : 7 = 200. Sağ yan da 200 olmalı: 150 + 50 = 200. Umut 150 ile 200\'ü toplayıp 350 yazmış; oysa farkı bulması gerekiyordu.' },
    ]},
  ],
};
