// Kesirler: basit, bileşik ve tam sayılı kesirleri tanıma, okuma, modelle gösterme.
// Kazanım: M.4.1.6.x — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Kaynak sıra: Matematik Avcı s. 139–148.
// Yıllık plan: 18. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const dilim = (pay, payda, renk = '#ff9f43') => {
  const r = 34, cx = 40, cy = 40;
  let p = '';
  for (let i = 0; i < payda; i++) {
    const a1 = (i / payda) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / payda) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const buyuk = (1 / payda) > 0.5 ? 1 : 0;
    p += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${buyuk} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${i < pay ? renk : '#ffffff'}" stroke="#7a3d12" stroke-width="2"/>`;
  }
  return p;
};
const pasta = (pay, payda) => `<svg viewBox="0 0 80 80" width="80" aria-hidden="true">${dilim(pay, payda)}</svg>`;

const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fff6e8"/>
  <text x="180" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#a8521a">Kesir Pastanesi</text>
  <g transform="translate(26,38) scale(0.78)">${dilim(1, 4)}</g>
  <g transform="translate(118,38) scale(0.78)">${dilim(3, 4)}</g>
  <g transform="translate(210,38) scale(0.78)">${dilim(5, 6)}</g>
  <g transform="translate(286,38) scale(0.78)">${dilim(2, 3, '#7ed6a5')}</g>
  <text x="180" y="142" text-anchor="middle" font-size="12" fill="#a8521a">Pastaları doğru kesirle etiketle!</text>
</svg>`;

export default {
  id: 'mat-kesirleri-tanima',
  ad: 'Kesir Pastanesi: Tanı ve Oku',
  ders: 'Matematik', dersAd: 'Matematik', tur: 'etkinlik',
  hedef: 'Matematik/kesirleritani.html',
  giris: 'Kesir Pastanesi\'nin usta aşçısı Zeynep bugün çok yoğun. Pastaların etiketleri karışmış! Zeynep\'e yardım et: her pastanın kaç eşit parçaya bölündüğünü ve kaç parçasının alındığını bul, doğru kesiri yaz.',
  kapak,
  bolumler: [
    { ad: '1. Tezgâh · Pay ve payda', sorular: [
      { id: 'k1', tur: 'bosluk', kazanim: 'M.4.1.6', ozet: 'Kesrin terimleri',
        soru: 'Mutfak panosundaki bilgi kartını tamamla. Kartları boşluklara sürükle.\n\nBİLGİ: Bir bütün eşit parçalara ayrıldığında, alınan parçaları gösteren sayıya kesir denir.',
        metin: 'Kesir çizgisinin altındaki sayıya ___ denir; bütünün kaç eşit parçaya bölündüğünü gösterir. Kesir çizgisinin üstündeki sayıya ___ denir; bu parçalardan kaç tanesinin alındığını gösterir. Parçaların hepsi birbirine ___ olmalıdır.',
        dogru: ['payda', 'pay', 'eşit'],
        celdirici: ['bütün', 'farklı'],
        ipucu: 'Payda "paydaş" gibi düşünülebilir: bütünü kaça paylaştırdık?',
        aciklama: 'Payda altta, bütünün kaç eşit parçaya bölündüğünü; pay üstte, kaç parçanın alındığını gösterir. Parçalar eşit olmazsa kesir yazılamaz.' },
      { id: 'k2', tur: 'kisa', kazanim: 'M.4.1.6', ozet: 'Modelden payı okuma',
        gorsel: pasta(3, 4),
        soru: 'Zeynep bir pastayı 4 eşit dilime böldü ve bir bölümünü tabağa koydu. Resimdeki boyalı dilimler tabağa konan pastayı gösteriyor. Tabaktaki pasta bütünün kaç bölü 4\'ü kadardır? Yalnız payı yaz.',
        dogru: 3,
        ipucu: 'Resimdeki boyalı dilimleri say.',
        aciklama: '4 eşit dilimden 3 tanesi alınmıştır; kesir 3/4 olarak okunur: "dörtte üç". Pay 3\'tür.' },
      { id: 'k3', tur: 'eslestir', kazanim: 'M.4.1.6', ozet: 'Kesrin okunuşu',
        soru: 'Kesirleri okunuşlarıyla eşleştir.',
        ciftler: [
          ['3/5', 'beşte üç'],
          ['1/8', 'sekizde bir'],
          ['7/10', 'onda yedi'],
          ['5/6', 'altıda beş']],
        ipucu: 'Önce paydayı söyle: "beşte", sonra payı: "üç".',
        aciklama: 'Kesir okunurken önce payda "-de/-da/-te/-ta" ekiyle, sonra pay söylenir: 3/5 → beşte üç, 1/8 → sekizde bir.' },
    ]},
    { ad: '2. Tezgâh · Basit, bileşik, tam sayılı', sorular: [
      { id: 'k4', tur: 'bosluk', kazanim: 'M.4.1.6', ozet: 'Üç kesir çeşidinin tanımı',
        soru: 'Üç çeşit kesri anlatan kartı tamamla.',
        metin: 'Payı paydasından küçük olan kesirlere ___ kesir denir; bunlar bir bütünden ___ . Payı paydasına eşit ya da paydasından büyük olan kesirlere ___ kesir denir. Bir tam sayı ile bir basit kesrin birlikte yazılmasına ___ kesir denir.',
        dogru: ['basit', 'küçüktür', 'bileşik', 'tam sayılı'],
        celdirici: ['büyüktür', 'birim'],
        ipucu: 'Pay küçükse bütünü tamamlayamamışızdır.',
        aciklama: 'Basit kesirde pay < payda (3/5). Bileşik kesirde pay ≥ payda (7/4). Tam sayılı kesirde bir tam sayı ve bir basit kesir birlikte yazılır (2 tam 1/3).' },
      { id: 'k5', tur: 'grupla', kazanim: 'M.4.1.6', ozet: 'Basit mi, bileşik mi',
        soru: 'Kesirleri doğru sepete taşı.',
        gruplar: ['Basit kesir', 'Bileşik kesir'],
        kartlar: [
          { t: '2/7', g: 0 }, { t: '5/9', g: 0 }, { t: '1/4', g: 0 }, { t: '8/11', g: 0 },
          { t: '9/4', g: 1 }, { t: '6/6', g: 1 }, { t: '11/3', g: 1 }, { t: '7/5', g: 1 }],
        ipucu: 'Payı paydasıyla karşılaştır: hangisi büyük?',
        aciklama: 'Pay paydadan küçükse basit, paya eşit ya da büyükse bileşiktir. 6/6 bir bütüne eşittir ve bileşik kesir sayılır.' },
      { id: 'k6', tur: 'secmeli', kazanim: 'M.4.1.6', ozet: 'Modelden bileşik kesir okuma',
        gorsel: pasta(4, 4) + ' ' + pasta(1, 4),
        soru: 'Zeynep iki pastayı da 4\'er eşit dilime böldü. Resimde satılan dilimler boyalıdır: birinci pastanın tamamı, ikinci pastanın da 1 dilimi satılmıştır. Satılan pasta miktarını gösteren kesir hangisidir?',
        secenekler: ['5/4', '1/5', '4/5'],
        dogru: 0,
        ipucu: 'Toplam kaç dilim satıldı? Bir pasta kaç dilimdi?',
        aciklama: 'Birinci pastadan 4, ikinciden 1 dilim satıldı: toplam 5 dilim. Her pasta 4 dilim olduğu için payda 4\'tür: 5/4. Pay paydadan büyük olduğu için bileşik kesirdir.' },
      { id: 'k7', tur: 'kisa', kazanim: 'M.4.1.6', ozet: 'Bileşik kesirden tam sayı bulma',
        soru: '9/4 bileşik kesri tam sayılı kesir olarak yazılacaktır. Tam sayı kısmı kaç olur? Yalnız tam sayıyı yaz.',
        dogru: 2,
        ipucu: '9 içinde kaç tane 4 var?',
        aciklama: '9 : 4 işleminde bölüm 2, kalan 1\'dir. Bölüm tam sayı, kalan pay olur: 9/4 = 2 tam 1/4.' },
    ]},
    { ad: '3. Tezgâh · Pastacı ustası', sorular: [
      { id: 'k8', tur: 'eslestir', kazanim: 'M.4.1.6', ozet: 'Bileşik ve tam sayılı kesir eşleştirme',
        soru: 'Bileşik kesirleri tam sayılı karşılıklarıyla eşleştir.',
        ciftler: [
          ['7/3', '2 tam 1/3'],
          ['11/4', '2 tam 3/4'],
          ['13/5', '2 tam 3/5'],
          ['9/2', '4 tam 1/2']],
        ipucu: 'Payı paydaya böl: bölüm tam sayı, kalan pay olur.',
        aciklama: '7:3 → 2 kalan 1 (2 tam 1/3). 11:4 → 2 kalan 3. 13:5 → 2 kalan 3. 9:2 → 4 kalan 1.' },
      { id: 'k9', tur: 'sayidogrusu', kazanim: 'M.4.1.6', ozet: 'Kesri sayı doğrusunda gösterme',
        soru: 'Bir bütün 5 eşit parçaya bölündü ve parçalar sayı doğrusunda 0\'dan 5\'e kadar numaralandı. Her parça 1/5 kadardır. 3/5 kesri kaçıncı numaranın üzerine düşer? İşaretçiyi o numaraya getir.',
        min: 0, max: 5, adim: 1, etiket: 1,
        dogru: 3, tolerans: 0,
        ipucu: '0\'dan başlayarak üç parça say.',
        aciklama: 'Her parça 1/5\'tir. Üç parça saydığımızda 3 numaraya geliriz; burası 3/5 kesrini gösterir.' },
      { id: 'k10', tur: 'isaretle', kazanim: 'M.4.1.6', sutun: 2, ozet: 'Kesir yazılabilen durumlar',
        soru: 'Kesirle gösterilebilecek bütün durumları işaretle.',
        ogeler: [
          { t: 'Bir pide 8 eşit dilime bölündü, 3 dilimi yendi.', dogru: true },
          { t: 'Bir karpuz rastgele büyüklükte 6 parçaya bölündü, 2 parçası yendi.' },
          { t: 'Bir çikolata 12 eşit kareye bölündü, 5 karesi alındı.', dogru: true },
          { t: 'Bir kurdele 4 eşit parçaya kesildi, 1 parçası kullanıldı.', dogru: true },
          { t: 'Bir ekmek büyük ve küçük iki parçaya bölündü, küçüğü yendi.' },
          { t: 'Bir bardak su 5 eşit ölçeğe ayrıldı, 4 ölçeği içildi.', dogru: true }],
        ipucu: 'Kesir yazabilmek için parçaların nasıl olması gerekiyordu?',
        aciklama: 'Kesir yalnız parçalar EŞİT olduğunda yazılabilir. Rastgele büyüklükte ya da büyük-küçük parçalara ayrılan bütünlerde kesir kullanılmaz.' },
      { id: 'k11', tur: 'secmeli', kazanim: 'M.4.1.6', ozet: 'Birim kesri tanıma',
        soru: 'Aşağıdakilerden hangisi birim kesirdir?',
        secenekler: ['3/7', '1/9', '9/1'],
        dogru: 1,
        ipucu: 'Birim kesirlerin payı her zaman aynı sayıdır. Kesir çizgisinin üstüne bak.',
        aciklama: 'Birim kesirde pay 1\'dir: 1/9. 3/7\'nin payı 3, 9/1\'in payı ise 9\'dur.' },
    ]},
  ],
};
