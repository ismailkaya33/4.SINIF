// SB.4.4.1. Çevresindeki teknolojik ürünleri, kullanım alanlarına göre sınıflandırır.
// Yıllık plan: 17. hafta (11–15 Ocak), 4. Ünite: Zaman İçindeki Teknoloji.
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fff3e6"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#b4601f">Teknoloji Müzesi açılıyor!</text>
  <g stroke="#7a4a16" stroke-width="3" fill="none">
    <rect x="22" y="44" width="86" height="60" rx="6" fill="#ffd9ad"/>
    <rect x="137" y="44" width="86" height="60" rx="6" fill="#d9ecff"/>
    <rect x="252" y="44" width="86" height="60" rx="6" fill="#dcf6e2"/>
  </g>
  <g fill="#7a4a16" font-size="13" font-weight="700" text-anchor="middle">
    <text x="65" y="122">İletişim</text><text x="180" y="122">Ulaşım</text><text x="295" y="122">Sağlık</text>
  </g>
  <g stroke="#30566e" stroke-width="3" fill="#ffffff">
    <rect x="52" y="58" width="26" height="36" rx="4"/><path d="M58 94h14" stroke-width="2"/>
    <path d="M152 86h56l-8-18h-40z" fill="#9fd4ff"/><circle cx="164" cy="92" r="7" fill="#4b5559"/><circle cx="196" cy="92" r="7" fill="#4b5559"/>
    <rect x="272" y="60" width="46" height="34" rx="6" fill="#ffffff"/><path d="M278 86q10-16 20 0t14-10" fill="none" stroke="#b4451f" stroke-width="3"/>
  </g>
</svg>`;

export default {
  id: 'sos-teknolojik-urunler',
  ad: 'Teknoloji Müzesi: Ürünleri Sınıflandır',
  ders: 'Sosyal', dersAd: 'Sosyal Bilgiler', tur: 'etkinlik',
  hedef: 'Sosyal/teknolojikurunler.html',
  giris: 'Zeynep ile Kerem, şehirde açılan Teknoloji Müzesi\'nde rehber yardımcısı oldu. Kutulardan çıkan ürünler karışmış: hangisi hangi salona girecek? Müzeyi birlikte düzenleyelim.',
  kapak,
  bolumler: [
    { ad: '1. Salon · Ürünleri yerleştir', sorular: [
      { id: 't1', tur: 'grupla', kazanim: 'SB.4.4.1', ozet: 'Kullanım alanına göre sınıflama',
        soru: 'Müzenin üç salonu var. Her ürünü, en çok kullanıldığı salona taşı.',
        gruplar: ['İletişim', 'Ulaşım', 'Ev işleri'],
        kartlar: [
          { t: 'Cep telefonu', g: 0 }, { t: 'Telsiz', g: 0 }, { t: 'Telgraf', g: 0 },
          { t: 'Metro', g: 1 }, { t: 'Uçak', g: 1 }, { t: 'Vapur', g: 1 },
          { t: 'Çamaşır makinesi', g: 2 }, { t: 'Elektrikli süpürge', g: 2 }, { t: 'Buzdolabı', g: 2 }],
        ipucu: 'Kendine sor: Bu ürünü ne için kullanıyoruz? Haberleşmek için mi, bir yere gitmek için mi, evdeki işler için mi?',
        aciklama: 'Teknolojik ürünler kullanım alanına göre ayrılır: haberleşme için iletişim araçları, yolculuk için ulaşım araçları, evdeki işleri kolaylaştıran ev araçları.' },
      { id: 't2', tur: 'eslestir', kazanim: 'SB.4.4.1', ozet: 'Ürün – kullanıldığı alan',
        soru: 'Müzenin ikinci katındaki ürünleri, kullanıldıkları alanla eşleştir.',
        ciftler: [
          ['MR cihazı', 'Sağlık'],
          ['Traktör', 'Tarım'],
          ['Akıllı tahta', 'Eğitim'],
          ['Vinç', 'İnşaat']],
        ipucu: 'Bu araç hangi meslekten insanların elinde görülür?',
        aciklama: 'MR cihazını hastanede doktorlar, traktörü tarlada çiftçiler, akıllı tahtayı okulda öğretmenler, vinci şantiyede inşaat ustaları kullanır.' },
      { id: 't3', tur: 'isaretle', kazanim: 'SB.4.4.1', sutun: 3, ozet: 'Teknolojik ürün mü, doğal varlık mı',
        soru: 'Müzeye yalnız teknolojik ürünler girebilir. Aşağıdakilerden teknolojik ürün olanların hepsini işaretle.',
        ogeler: [
          { t: 'Tablet', dogru: true }, { t: 'Ağaç' }, { t: 'Elektrikli süpürge', dogru: true },
          { t: 'Uydu', dogru: true }, { t: 'Dere' }, { t: 'Dikiş makinesi', dogru: true }],
        ipucu: 'Teknolojik ürünü insan, bir ihtiyacını karşılamak için üretir.',
        aciklama: 'Tablet, elektrikli süpürge, uydu ve dikiş makinesi insan yapımı teknolojik ürünlerdir. Ağaç ve dere ise doğal varlıktır.' },
    ]},
    { ad: '2. Salon · Zaman içinde değişim', sorular: [
      { id: 't4', tur: 'sirala', kazanim: 'SB.4.4.1', ozet: 'İletişim araçlarının zaman sırası',
        soru: 'İletişim salonunda araçlar karışmış. En eskisinden en yenisine doğru sırala.',
        ogeler: ['Dumanla haberleşme', 'Mektup', 'Telgraf', 'Ev telefonu', 'Akıllı telefon'],
        ipucu: 'Elektrik olmadan önce haber nasıl giderdi?',
        aciklama: 'En eski yol uzaktan görülen duman işaretleriydi. Sonra yazılı mektup, elektrikle çalışan telgraf ve telefon geldi; en son internete bağlanan akıllı telefon çıktı.' },
      { id: 't5', tur: 'sirala', kazanim: 'SB.4.4.1', ozet: 'Ulaşım araçlarının zaman sırası',
        soru: 'Ulaşım salonundaki araçları da en eskiden en yeniye sırala.',
        ogeler: ['At arabası', 'Buharlı tren', 'Otomobil', 'Uçak', 'Hızlı tren'],
        ipucu: 'Hangi araç hayvan gücüyle, hangisi makineyle çalışıyor?',
        aciklama: 'At arabası hayvan gücüyle çalışırdı. Buhar makinesiyle tren, motorla otomobil ve uçak, en sonunda hızlı tren geldi.' },
      { id: 't6', tur: 'grupla', kazanim: 'SB.4.4.1', ozet: 'Geçmişin ve bugünün ürünleri',
        soru: 'Müzenin "Dün ve Bugün" köşesini hazırla: her ürünü doğru rafa taşı.',
        gruplar: ['Geçmişte kullanılırdı', 'Bugün kullanılıyor'],
        kartlar: [
          { t: 'Daktilo', g: 0 }, { t: 'Gaz lambası', g: 0 }, { t: 'Pikap (plak çalar)', g: 0 },
          { t: 'Dizüstü bilgisayar', g: 1 }, { t: 'LED ampul', g: 1 }, { t: 'Kablosuz kulaklık', g: 1 }],
        ipucu: 'Evinizde hangisini görüyorsun, hangisini yalnız müzede ya da eski fotoğraflarda?',
        aciklama: 'Teknoloji geliştikçe eski araçların yerini yenileri alır: daktilo → bilgisayar, gaz lambası → LED ampul, plak çalar → telefondan müzik dinleme.' },
      { id: 't7', tur: 'eslestir', kazanim: 'SB.4.4.1', ozet: 'Eski ürün – yerini alan yeni ürün',
        soru: 'Her eski aracın yerini bugün hangi araç aldı? Eşleştir.',
        ciftler: [
          ['Çamaşır leğeni ve tahta tokmak', 'Çamaşır makinesi'],
          ['Kar kuyusu', 'Buzdolabı'],
          ['Mektup ve posta güvercini', 'E-posta'],
          ['Odun sobası', 'Kombi']],
        ipucu: 'İkisi de aynı ihtiyacı karşılıyor; biri eski, biri yeni.',
        aciklama: 'Aynı ihtiyaç bugün daha kolay karşılanıyor: yıkamak, soğutmak, haberleşmek, ısınmak.' },
    ]},
    { ad: '3. Salon · Rehber olmaya hazır mısın?', sorular: [
      { id: 't8', tur: 'bosluk', kazanim: 'SB.4.4.1', ozet: 'Teknolojik ürün tanımı',
        soru: 'Müzenin giriş panosundaki cümleleri tamamla. Kartları boşluklara sürükle.',
        metin: 'İnsanların bir ___ karşılamak için ürettiği araçlara teknolojik ürün denir. Bu ürünler, ___ alanlarına göre sınıflandırılır. Zaman içinde eski araçların yerini daha ___ olanları alır.',
        dogru: ['ihtiyacını', 'kullanım', 'kullanışlı'],
        celdirici: ['doğal', 'renkli'],
        ipucu: 'Panoda "ne için üretilir, nasıl ayrılır, ne olur" sırası var.',
        aciklama: 'Teknolojik ürünler bir ihtiyaçtan doğar, kullanım alanlarına göre sınıflandırılır ve zamanla daha kullanışlı olanları ortaya çıkar.' },
      { id: 't9', tur: 'dogruyanlis', kazanim: 'SB.4.4.1', ozet: 'Teknoloji kullanımı doğru/yanlış',
        soru: 'Ziyaretçilerin sorduğu cümleleri oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Teknolojik ürünler insanların işini kolaylaştırmak için üretilir.', true, 'Her teknolojik ürün bir ihtiyaçtan doğar.'],
          ['Bir ürün yalnız tek bir alanda kullanılabilir.', false, 'Örneğin bilgisayar hem eğitimde hem sağlıkta hem de iletişimde kullanılır.'],
          ['Teknolojik ürünleri kullanırken güvenlik kurallarına uymak gerekir.', true, 'Elektrikli araçlar yanlış kullanılırsa kazaya yol açabilir.'],
          ['Teknoloji ilerlediği için eski araçları tanımamıza hiç gerek yoktur.', false, 'Eski araçları bilmek, bugünkü araçların nasıl geliştiğini anlamamızı sağlar.']],
        ipucu: 'Bilgisayarı kaç farklı yerde kullandığımızı düşün.',
        aciklama: 'Teknolojik ürünler ihtiyaçtan doğar, birden çok alanda kullanılabilir ve güvenli kullanılmalıdır. Geçmişi bilmek bugünü anlamayı kolaylaştırır.' },
      { id: 't10', tur: 'secmeli', kazanim: 'SB.4.4.1', dogru: 2, ozet: 'Senaryo: ürünü doğru salona koyma',
        soru: 'Müzeye yeni bir bağış geldi: hastanelerde kullanılan, kalbin çalışmasını kâğıda çizen bir cihaz. Kerem bu cihazı hangi salona koymalı?',
        secenekler: ['Ulaşım salonuna', 'Tarım salonuna', 'Sağlık salonuna', 'Ev araçları salonuna'],
        ipucu: 'Cihazı kim, nerede kullanıyor?',
        aciklama: 'Cihaz hastanede, hastaların kalbini incelemek için kullanılıyor; bu yüzden sağlık alanına girer. Bir ürünü sınıflandırırken "nerede ve ne için kullanılıyor?" diye sorarız.' },
      { id: 't11', tur: 'secmeli', kazanim: 'SB.4.4.1', dogru: 1, ozet: 'Hata bulma: sınıflandırma ölçütü',
        soru: 'Zeynep ürünleri renklerine göre raflara dizdi: beyaz olanlar bir rafa, siyah olanlar başka bir rafa. Müze müdürü bu sıralamayı beğenmedi. Sence neden?',
        secenekler: [
          'Renk sıralaması zor olduğu için.',
          'Ürünler kullanım alanlarına göre sınıflandırılmalı; renk, ürünün ne işe yaradığını anlatmaz.',
          'Beyaz ürünler müzeye konulmaz.',
          'Ürünlerin hepsi aynı renge boyanmalıydı.'],
        ipucu: 'Bir ziyaretçi müzeye "ulaşım araçlarını görmeye" gelir mi, "beyaz araçları görmeye" mi?',
        aciklama: 'Sınıflandırma işe yarar bir ölçütle yapılır. Teknolojik ürünlerde ölçüt, ürünün hangi alanda kullanıldığıdır: iletişim, ulaşım, sağlık, tarım, eğitim, ev işleri…' },
    ]},
  ],
};
