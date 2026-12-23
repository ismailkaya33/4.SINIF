// Y.4.3.2. Adalet ve eşitlik kavramlarını birbiriyle ilişkili olarak açıklar.
// Yıllık plan: 16.–17. hafta (4–15 Ocak), 3. Ünite: Adalet ve Eşitlik.
// Not: İnsan Hakları etkinlikleri konuyu kendisi öğretir (kısa anlatım → uygulama → kontrol).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#f3efff"/>
  <text x="180" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#5b3fa8">Aynı olan her zaman adil midir?</text>
  <g transform="translate(90,80)" stroke="#4a3480" stroke-width="3" fill="none">
    <rect x="-26" y="-6" width="52" height="10" fill="#cdbdf7"/>
    <rect x="-16" y="4" width="32" height="28" fill="#e7dfff"/>
    <circle cx="0" cy="-20" r="13" fill="#ffe0b8"/>
  </g>
  <g transform="translate(180,86)" stroke="#4a3480" stroke-width="3" fill="none">
    <rect x="-26" y="-12" width="52" height="10" fill="#cdbdf7"/>
    <rect x="-16" y="-2" width="32" height="34" fill="#e7dfff"/>
    <circle cx="0" cy="-26" r="13" fill="#ffe0b8"/>
  </g>
  <g transform="translate(270,74)" stroke="#4a3480" stroke-width="3" fill="none">
    <rect x="-26" y="0" width="52" height="10" fill="#cdbdf7"/>
    <rect x="-16" y="10" width="32" height="22" fill="#e7dfff"/>
    <circle cx="0" cy="-14" r="13" fill="#ffe0b8"/>
  </g>
  <path d="M30 118h300" stroke="#4a3480" stroke-width="3"/>
  <text x="180" y="140" text-anchor="middle" font-size="14" fill="#4a3480">Herkesin boyu aynı değil; herkese aynı sandalye yeter mi?</text>
</svg>`;

export default {
  id: 'ih-adalet-esitlik',
  ad: 'Adalet Terazisi: Eşitlik ve Adalet',
  ders: 'Insanhaklari', dersAd: 'İnsan Hakları', tur: 'etkinlik',
  hedef: 'Insanhaklari/adaletesitlik.html',
  giris: 'Şenlik Sokağı\'nda üç arkadaş var: Deniz, Eylül ve Bora. Bazen "aynı şeyi almak" onları mutlu ediyor, bazen etmiyor. Eşitlik ile adaletin farkını onlarla birlikte keşfedelim.',
  kapak,
  bolumler: [
    { ad: '1. Bölüm · İki kavramı tanıyalım', sorular: [
      { id: 'a1', tur: 'bosluk', kazanim: 'Y.4.3.2', ozet: 'Eşitlik ve adalet tanımı',
        soru: 'Sokağın panosundaki açıklamayı tamamla. Kartları boşluklara sürükle.\n\nBİLGİ: Eşitlik, herkese aynı şeyi vermektir. Adalet ise herkesin hakkını, ihtiyacını gözeterek davranmaktır. Adaletli davranmak için çoğu zaman eşit davranırız; ama ihtiyaçlar farklıysa eşit davranmak adaletsizlik olabilir.',
        metin: 'Herkese aynı şeyi vermeye ___ denir. Herkese hakkı olanı, ihtiyacına göre vermeye ise ___ denir. Bir sınıfta bütün öğrencilere aynı kitabın verilmesi ___ , gözü görmeyen bir öğrenciye kabartma kitap verilmesi ___ örneğidir.',
        dogru: ['eşitlik', 'adalet', 'eşitliğe', 'adalete'],
        celdirici: ['sorumluluğa', 'özgürlüğe'],
        ipucu: 'Aynı olan hangisi, ihtiyaca bakan hangisi?',
        aciklama: 'Eşitlik "aynı", adalet "hakkı olan" demektir. İhtiyaçlar aynıysa eşit davranmak adildir; ihtiyaçlar farklıysa adalet, farkı gözetmeyi ister.' },
      { id: 'a2', tur: 'secmeli', kazanim: 'Y.4.3.2', dogru: 1, ozet: 'Aynı sandalye örneği',
        soru: 'Öğretmen üç öğrencinin hepsine aynı yükseklikte sandalye verdi. Bora tahtayı rahat görüyor, boyu kısa olan Eylül ise göremiyor. Bu durumda ne söylenebilir?',
        secenekler: [
          'Herkese aynı sandalye verildiği için hem eşitlik hem adalet sağlanmıştır.',
          'Eşitlik sağlanmıştır ama Eylül tahtayı göremediği için adalet sağlanmamıştır.',
          'Adalet sağlanmıştır ama eşitlik sağlanmamıştır.',
          'Ne eşitlik ne adalet sağlanmıştır.'],
        ipucu: 'Verilen şey aynı mı? Sonuçta herkes aynı imkâna kavuştu mu?',
        aciklama: 'Verilen şey aynıysa eşitlik vardır. Ama Eylül\'ün ihtiyacı farklı; tahtayı görebilmesi için daha yüksek bir sandalye gerekir. İhtiyaç gözetilmediği için adalet eksik kalmıştır.' },
      { id: 'a3', tur: 'grupla', kazanim: 'Y.4.3.2', ozet: 'Eşit davranış / ihtiyacı gözeten davranış',
        soru: 'Sokaktaki davranışları doğru sepete taşı.',
        gruplar: ['Herkese aynı davranılıyor (eşitlik)', 'İhtiyaca göre davranılıyor (adalet)'],
        kartlar: [
          { t: 'Sınıftaki bütün öğrencilere aynı ders kitabı veriliyor.', g: 0 },
          { t: 'Oyunda herkese aynı süre top oynama hakkı veriliyor.', g: 0 },
          { t: 'Sınavda herkese aynı sorular soruluyor.', g: 0 },
          { t: 'Tekerlekli sandalye kullanan öğrenci için okula rampa yapılıyor.', g: 1 },
          { t: 'Az gören öğrenciye büyük puntolu kitap veriliyor.', g: 1 },
          { t: 'Türkçeyi yeni öğrenen öğrenciye okuma saatinde ek destek veriliyor.', g: 1 }],
        ipucu: 'Davranış herkese aynı mı uygulanıyor, yoksa birinin ihtiyacı için mi değişiyor?',
        aciklama: 'İhtiyaçlar aynıysa aynı davranmak (eşitlik) adil olur. İhtiyaç farklıysa adalet, o farkı kapatmak için ek destek verir. Bu, ötekilere haksızlık değildir.' },
    ]},
    { ad: '2. Bölüm · Senaryo dedektifi', sorular: [
      { id: 'a4', tur: 'secmeli', kazanim: 'Y.4.3.2', dogru: 2, ozet: 'Senaryo: pasta paylaşımı',
        soru: 'Deniz doğum gününde pastayı kesiyor. Arkadaşlarının ikisi pasta yemeyi çok seviyor, biri ise yumurtaya alerjisi olduğu için bu pastayı yiyemiyor. Deniz için en adil davranış hangisidir?',
        secenekler: [
          'Pastayı üçe böler, alerjisi olan arkadaşına da pasta verir.',
          'Pastayı yalnız kendisi yer, kimseye vermez.',
          'Pastayı pasta yiyebilen iki arkadaşıyla paylaşır, alerjisi olan arkadaşı için de yiyebileceği bir ikram hazırlar.',
          'Pastayı kimse yemesin diye saklar.'],
        ipucu: 'Adalet "aynısını ver" değil, "hakkını, ihtiyacını gözet" demektir.',
        aciklama: 'Herkese pasta vermek burada eşitlik olurdu ama alerjisi olan arkadaş yararlanamazdı. Onun yiyebileceği bir ikram hazırlamak ihtiyacını gözetmektir; bu adalettir.' },
      { id: 'a5', tur: 'secmeli', kazanim: 'Y.4.3.2', dogru: 0, ozet: 'Senaryo: sıra kapatma',
        soru: 'Okul kantininde uzun bir sıra var. Bora, arkadaşı sırada beklemesin diye onu kendi önüne alıyor. Sıradaki öteki öğrenciler itiraz ediyor. Sence kim haklı?',
        secenekler: [
          'Öteki öğrenciler haklı; herkesin sıra bekleme hakkı aynıdır, öne almak adaletsizliktir.',
          'Bora haklı; arkadaşına yardım etmek her zaman adildir.',
          'Kimse haklı değil; sıra olmasa daha iyi olurdu.',
          'Bora haklı; kantin kuralları öğrencileri bağlamaz.'],
        ipucu: 'Burada arkadaşın özel bir ihtiyacı var mı, yoksa yalnız beklemek mi istemiyor?',
        aciklama: 'Sırada beklemek konusunda herkesin ihtiyacı aynıdır; birini öne almak ötekilerin hakkını yer. İhtiyaçlar aynıyken eşit davranmak adaletin kendisidir.' },
      { id: 'a6', tur: 'secmeli', kazanim: 'Y.4.3.2', dogru: 1, ozet: 'Senaryo: görev dağılımı',
        soru: 'Sınıf panosunu hazırlamak için öğretmen görev dağıtıyor. Eylül\'ün kolu alçıda. Öğretmenin en adil davranışı hangisidir?',
        secenekler: [
          'Eylül\'e hiç görev vermez, bir kenarda oturmasını söyler.',
          'Eylül\'e elini çok kullanmayacağı bir görev verir: yazıları okuyup sıralamak gibi.',
          'Herkese aynı görevi verir, Eylül de kesme yapıştırma yapar.',
          'Panoyu yalnız öğretmen hazırlar.'],
        ipucu: 'Adalet, kimseyi dışarıda bırakmadan ihtiyacına uygun yol bulmaktır.',
        aciklama: 'Eylül\'e hiç görev vermemek onu dışarıda bırakır; herkese aynı görevi vermek ise kolundaki alçıyı görmezden gelir. İkisi de adaletsizliktir. Adalet, herkesin katılabileceği bir yol bulmaktır.' },
    ]},
    { ad: '3. Bölüm · Kontrol zamanı', sorular: [
      { id: 'a7', tur: 'dogruyanlis', kazanim: 'Y.4.3.2', ozet: 'Kavram kontrolü',
        soru: 'Şenlik Sokağı\'nın panosundaki cümleleri oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Eşitlik, herkese aynı şeyi vermektir.', true, 'Eşitlikte ölçü "aynı olmak"tır.'],
          ['Adalet her zaman herkese aynı şeyi vermek demektir.', false, 'İhtiyaçlar farklıysa aynı şeyi vermek adaletsizlik olabilir. Adalet, hakkı ve ihtiyacı gözetir.'],
          ['Adaletli davranmak için çoğu zaman eşit davranırız.', true, 'İhtiyaçlar aynıysa eşit davranmak adildir; sıra beklemek buna örnektir.'],
          ['Birinin ihtiyacı için ek destek vermek, ötekilere haksızlıktır.', false, 'Ek destek, farkı kapatmak içindir; kimsenin hakkını eksiltmez.']],
        ipucu: 'İkisinin farkını sandalye örneğinden hatırla.',
        aciklama: 'Eşitlik "aynı", adalet "hakkı olanı" verir. İkisi birbirine bağlıdır: ihtiyaçlar aynıyken eşitlik adaleti sağlar, farklıyken adalet eşitliğin ötesine geçer.' },
      { id: 'a8', tur: 'eslestir', kazanim: 'Y.4.3.2', ozet: 'Durum – kavram eşleştirme',
        soru: 'Her durumu, anlattığı kavramla eşleştir.',
        ciftler: [
          ['Sınıftaki bütün öğrenciler aynı saatte teneffüse çıkar.', 'Eşitlik: herkese aynı süre'],
          ['Okula tekerlekli sandalye için rampa yapılır.', 'Adalet: ihtiyacı olana ek düzenleme'],
          ['Sırada bekleyen herkes sırasını korur.', 'Eşitlik: herkese aynı kural'],
          ['Hasta olup derse gelemeyen öğrenciye konular ayrıca anlatılır.', 'Adalet: eksiği kapatan destek']],
        ipucu: 'Davranış herkese aynı mı uygulanıyor, yoksa birinin eksiğini mi kapatıyor?',
        aciklama: 'Aynı uygulanan kurallar eşitliktir; bir ihtiyacı karşılamak için yapılan düzenlemeler adalettir.' },
      { id: 'a9', tur: 'sirala', kazanim: 'Y.4.3.2', ozet: 'Adil karar adımları',
        soru: 'Bir anlaşmazlıkta adil karar verirken izlenecek adımları sıraya koy.',
        ogeler: [
          'Tarafların hepsini dinle.',
          'Herkesin ihtiyacını ve hakkını öğren.',
          'Kuralları ve hakları gözeterek bir çözüm düşün.',
          'Kararı gerekçesiyle birlikte açıkla.',
          'Kararın herkese uygulandığını kontrol et.'],
        ipucu: 'Dinlemeden karar verilmez; karar verildikten sonra uygulanıp uygulanmadığına bakılır.',
        aciklama: 'Adil karar: önce dinlemek, ihtiyaçları görmek, kurala uygun çözüm bulmak, gerekçesini söylemek ve kararı herkese eşit uygulamaktır.' },
      { id: 'a10', tur: 'secmeli', kazanim: 'Y.4.3.2', dogru: 3, ozet: 'Özet: ikisinin ilişkisi',
        soru: 'Deniz günün sonunda defterine bir cümle yazacak. Eşitlik ile adaletin ilişkisini en doğru anlatan cümle hangisidir?',
        secenekler: [
          'Eşitlik ile adalet aynı şeydir, aralarında fark yoktur.',
          'Adalet varsa eşitliğe gerek kalmaz.',
          'Eşitlik iyidir, adalet gereksizdir.',
          'Eşitlik herkese aynısını vermek, adalet ise herkesin hakkını gözetmektir; ihtiyaçlar aynıyken eşitlik adaleti sağlar.'],
        ipucu: 'Gün boyu gördüğün örnekleri düşün: sıra beklemek ve rampa yapmak.',
        aciklama: 'İki kavram birbirine bağlıdır: adalet çoğu zaman eşit davranmayı gerektirir, ihtiyaçlar farklılaştığında ise adalet farkı gözeten çözümler ister.' },
    ]},
  ],
};
