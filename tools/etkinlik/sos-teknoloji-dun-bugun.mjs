// Teknolojik ürünlerin geçmişteki ve bugünkü kullanımlarını karşılaştırma.
// Kazanım: SB.4.4.2 — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Yıllık plan: 18. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#f3eefc"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#5b3fa0">Zaman Makinesi Müzesi</text>
  <g stroke="#4a3280" stroke-width="3" fill="#ffffff">
    <rect x="34" y="46" width="78" height="54" rx="6" fill="#e3d8fb"/>
    <circle cx="73" cy="73" r="17"/><circle cx="73" cy="73" r="5" fill="#4a3280"/>
    <rect x="150" y="56" width="60" height="44" rx="4" fill="#e3d8fb"/>
    <path d="M150 100h60l12 14h-84z" fill="#cfc0f5"/>
    <rect x="256" y="42" width="44" height="72" rx="8" fill="#e3d8fb"/>
    <rect x="263" y="52" width="30" height="48" rx="3" fill="#ffffff"/>
  </g>
  <g font-size="11" fill="#4a3280" text-anchor="middle">
    <text x="73" y="118">çevirmeli telefon</text><text x="180" y="130">dizüstü bilgisayar</text><text x="278" y="128">akıllı telefon</text>
  </g>
  <path d="M30 136h300" stroke="#8a74c9" stroke-width="3" stroke-dasharray="10 8"/>
</svg>`;

export default {
  id: 'sos-teknoloji-dun-bugun',
  ad: 'Zaman Makinesi Müzesi: Dün ve Bugün',
  ders: 'Sosyal', dersAd: 'Sosyal Bilgiler', tur: 'etkinlik',
  hedef: 'Sosyal/teknolojidunbugun.html',
  giris: 'Müzede yeni bir bölüm açılıyor: "Dün ve Bugün". Rehber Ozan, her vitrine bir eski ürün ile onun bugünkü hâlini koyacak. Ama etiketler karışmış! Ozan\'a yardım et: hangi ürün hangi ürünün atası, birlikte bulalım.',
  kapak,
  bolumler: [
    { ad: '1. Salon · Dünün ürünleri', sorular: [
      { id: 't1', tur: 'eslestir', kazanim: 'SB.4.4.2', ozet: 'Eski ürün ile bugünkü karşılığı',
        soru: 'Geçmişte kullanılan ürünleri bugünkü karşılıklarıyla eşleştir.',
        ciftler: [
          ['Daktilo', 'Bilgisayar klavyesi'],
          ['Mektup', 'E-posta'],
          ['Pikap ve plak', 'Müzik uygulaması'],
          ['Ansiklopedi', 'İnternet arama motoru'],
          ['Tel dolap', 'Buzdolabı']],
        ipucu: 'Her ikisi de aynı işi görür: yazmak, haberleşmek, müzik dinlemek, bilgi bulmak, yiyecekleri saklamak.',
        aciklama: 'Teknoloji değişse de ihtiyaç aynı kalır. Daktilo ile klavye yazar, mektup ile e-posta haberleştirir, plak ile uygulama müzik dinletir, ansiklopedi ile arama motoru bilgi verir, tel dolap ile buzdolabı yiyecekleri saklar.' },
      { id: 't2', tur: 'grupla', kazanim: 'SB.4.4.2', ozet: 'Geçmiş mi, bugün mü',
        soru: 'Ürünleri doğru vitrine taşı.',
        gruplar: ['Geçmişte çok kullanılırdı', 'Bugün çok kullanılıyor'],
        kartlar: [
          { t: 'Çevirmeli telefon', g: 0 }, { t: 'Daktilo', g: 0 }, { t: 'Teleks', g: 0 }, { t: 'Siyah beyaz televizyon', g: 0 },
          { t: 'Akıllı telefon', g: 1 }, { t: 'Tablet', g: 1 }, { t: 'Uydu alıcısı', g: 1 }, { t: 'Elektrikli araba', g: 1 }],
        ipucu: 'Bugün evinde hangilerini görüyorsun?',
        aciklama: 'Çevirmeli telefon, daktilo, teleks ve siyah beyaz televizyon geçmişte yaygındı. Akıllı telefon, tablet, uydu alıcısı ve elektrikli araba bugünün ürünleridir.' },
      { id: 't3', tur: 'sirala', kazanim: 'SB.4.4.2', ozet: 'Haberleşme araçlarını zamana göre sıralama',
        soru: 'Haberleşme araçlarını eskiden yeniye doğru sırala.',
        ogeler: ['Mektup', 'Telgraf', 'Çevirmeli telefon', 'Cep telefonu', 'Akıllı telefon'],
        ipucu: 'Hangisi en eski, hangisi en yeni?',
        aciklama: 'Haberleşme sırayla gelişti: mektup → telgraf → çevirmeli telefon → cep telefonu → akıllı telefon.' },
    ]},
    { ad: '2. Salon · Ne değişti?', sorular: [
      { id: 't4', tur: 'bosluk', kazanim: 'SB.4.4.2', ozet: 'Teknolojinin getirdiği değişim',
        soru: 'Müze panosundaki yazıyı tamamla.',
        metin: 'Teknolojik ürünler zamanla değişir, ama karşıladıkları ___ çoğu zaman aynı kalır. Yeni ürünler işleri daha ___ yapmamızı sağlar. Bir mektubun ulaşması günler sürerken e-posta ___ ulaşır. Bu değişim insanların yaşam biçimini de ___ .',
        dogru: ['ihtiyaç', 'hızlı', 'saniyeler içinde', 'değiştirir'],
        celdirici: ['renk', 'yavaş'],
        ipucu: 'Mektup da e-posta da aynı işi görür: haberleşmek.',
        aciklama: 'Teknoloji değişse de ihtiyaçlar aynıdır. Yeni ürünler işleri hızlandırır ve yaşam biçimini değiştirir.' },
      { id: 't5', tur: 'isaretle', kazanim: 'SB.4.4.2', sutun: 2, ozet: 'Teknolojinin yararlarını seçme',
        soru: 'Teknolojik gelişmenin günlük yaşamımıza getirdiği kolaylıkları işaretle.',
        ogeler: [
          { t: 'Uzaktaki akrabalarla anında görüşebilmek', dogru: true },
          { t: 'Bilgiye hızlıca ulaşabilmek', dogru: true },
          { t: 'Ekran başında çok uzun vakit geçirmek' },
          { t: 'Hastalıkların daha erken teşhis edilebilmesi', dogru: true },
          { t: 'Yüz yüze sohbetin azalması' },
          { t: 'Yolculuk sürelerinin kısalması', dogru: true }],
        ipucu: 'Her maddeye "bu bize kolaylık mı sağlıyor?" diye sor.',
        aciklama: 'Hızlı iletişim, bilgiye erişim, erken teşhis ve kısalan yolculuk teknolojinin yararlarıdır. Uzun ekran süresi ve azalan yüz yüze sohbet ise dikkat etmemiz gereken olumsuz yanlardır.' },
      { id: 't6', tur: 'dogruyanlis', kazanim: 'SB.4.4.2', ozet: 'Değişim hakkında yargılar',
        soru: 'Kartlara dokun; doğru mu yanlış mı karar ver.',
        ifadeler: [
          ['Teknolojik ürünler geliştikçe eski ürünlerin bazıları kullanılmaz olur.', true, 'Doğru. Daktilo ve teleks gibi ürünler artık neredeyse hiç kullanılmıyor.'],
          ['Bugünkü ürünlerin çoğu, geçmiştekilerin geliştirilmesiyle ortaya çıkmıştır.', true, 'Doğru. Akıllı telefon, çevirmeli telefonun geliştirilmiş hâlidir.'],
          ['Teknoloji geliştikçe insanların ihtiyaçları da tamamen değişir.', false, 'İhtiyaçlar çoğunlukla aynı kalır: haberleşmek, ısınmak, bilgi edinmek. Değişen, bu ihtiyacı karşılayan araçtır.'],
          ['Eski teknolojik ürünler müzelerde korunarak geçmişi öğrenmemizi sağlar.', true, 'Doğru. Müzedeki ürünler geçmişteki yaşamı anlamamıza yardım eder.'],
        ],
        ipucu: 'Dedenin de senin de haberleşmeye ihtiyacı var mı?',
        aciklama: 'Araçlar değişir, ihtiyaçlar büyük ölçüde aynı kalır. Eski ürünler müzelerde korunur.' },
    ]},
    { ad: '3. Salon · Müze rehberi', sorular: [
      { id: 't7', tur: 'secmeli', kazanim: 'SB.4.4.2', ozet: 'Aynı ihtiyacı karşılayan ürünler',
        soru: 'Ozan vitrine bir "leğen ve tahta tokaç" koydu. Yanına bugünkü karşılığını koyacak.\n\nVitrine hangi ürün konmalıdır?',
        secenekler: ['Bulaşık makinesi', 'Çamaşır makinesi', 'Elektrikli süpürge'],
        dogru: 1,
        ipucu: 'Leğene su doldurulup tokaçla ne yıkanırdı?',
        aciklama: 'Leğen ve tokaç çamaşır yıkamak içindi. Bugün aynı işi çamaşır makinesi yapar.' },
      { id: 't8', tur: 'bosluk', kazanim: 'SB.4.4.2', ozet: 'Müze etiketi yazma',
        soru: 'Vitrin etiketini tamamla.',
        metin: 'Geçmişte bilgi aramak için kalın ___ ciltlerine bakılırdı. Bugün aynı bilgiye ___ üzerinden saniyeler içinde ulaşılır. İkisinin de karşıladığı ihtiyaç ___ edinmektir. Ama internetten bulunan bilginin ___ kontrol edilmelidir.',
        dogru: ['ansiklopedi', 'internet', 'bilgi', 'doğruluğu'],
        celdirici: ['defter', 'rengi'],
        ipucu: 'İnternetteki her bilgi doğru mudur?',
        aciklama: 'Ansiklopedi ile internet aynı ihtiyacı karşılar: bilgi edinmek. İnternetteki bilginin doğruluğu güvenilir kaynaklardan kontrol edilmelidir.' },
      { id: 't9', tur: 'isaretle', kazanim: 'SB.4.4.2', sutun: 2, ozet: 'Geçmişte olmayan ürünleri seçme',
        soru: 'Dedelerimizin çocukluğunda HENÜZ OLMAYAN ürünleri işaretle.',
        yonerge: 'Soruda istenen ürünlerin hepsine dokunarak işaretle.',
        ogeler: [
          { t: 'Akıllı saat', dogru: true },
          { t: 'Radyo' },
          { t: 'Tablet bilgisayar', dogru: true },
          { t: 'Bisiklet' },
          { t: 'İnternet', dogru: true },
          { t: 'Gaz lambası' },
          { t: 'Elektrikli otomobil', dogru: true }],
        ipucu: 'Bunlardan hangileri son otuz-kırk yılda yaygınlaştı?',
        aciklama: 'Akıllı saat, tablet, internet ve elektrikli otomobil yeni ürünlerdir. Radyo, bisiklet ve gaz lambası dedelerimizin çocukluğunda da vardı.' },
      { id: 't10', tur: 'secmeli', kazanim: 'SB.4.4.2', ozet: 'Değişimin nedenini açıklama',
        soru: 'Ozan ziyaretçilere soruyor: "Teknolojik ürünler neden sürekli değişir?"\n\nEn uygun cevap hangisidir?',
        secenekler: [
          'İnsanlar işlerini daha kolay, hızlı ve güvenli yapmak istediği için',
          'Eski ürünlerin rengi beğenilmediği için',
          'Müzelere yeni ürün konması gerektiği için'],
        dogru: 0,
        ipucu: 'Yeni bir ürün çıkınca hayatımızda ne kolaylaşıyor?',
        aciklama: 'İnsanlar ihtiyaçlarını daha kolay, hızlı ve güvenli karşılamak istedikleri için ürünleri geliştirir. Değişimin asıl nedeni budur.' },
    ]},
  ],
};
