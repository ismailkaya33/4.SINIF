// T.4.4.18. Yazılarında bağlaçları kuralına uygun kullanır.
const kapak = `<svg viewBox="0 0 360 156" width="360" style="max-width:100%;height:auto" role="img" aria-label="İki kıyıdaki tahta ve çivi kartlarını birleştiren köprünün ortasında ve yazıyor.">
  <rect width="360" height="156" rx="14" fill="#f2eee1"/>
  <path d="M116 0C147 33 104 62 123 96C135 117 152 135 141 156H261C273 129 242 105 247 79C252 54 279 25 257 0Z" fill="#a9d8e1"/>
  <path d="M152 28q13-6 26 0m27 10q13-6 26 0m-65 87q13-6 26 0m16 12q13-6 26 0" fill="none" stroke="#367d90" stroke-width="2" stroke-linecap="round"/>
  <g stroke="#272c2b" stroke-width="3" stroke-linejoin="round">
    <path d="M101 112h14V75h-14zm144 0h14V75h-14z" fill="#95643c"/>
    <path d="M83 96Q180 51 277 96l-6 12Q180 65 89 108Z" fill="#d5a46c"/>
    <path d="M111 85l6 12m17-20 4 12m84-12-4 12m27-4-5 12" fill="none"/>
    <rect x="15" y="47" width="85" height="39" rx="7" fill="#fffdf6"/>
    <rect x="260" y="47" width="85" height="39" rx="7" fill="#fffdf6"/>
    <rect x="153" y="60" width="54" height="37" rx="6" fill="#fce5b8"/>
  </g>
  <g fill="#272c2b" font-size="22" font-weight="700" text-anchor="middle">
    <text x="57.5" y="74">tahta</text><text x="180" y="86">ve</text><text x="302.5" y="74">çivi</text>
  </g>
</svg>`;

const pano = (baslik, yazi) => `<div style="width:100%;max-width:530px;box-sizing:border-box;border:2px solid #866444;border-left-width:7px;border-radius:10px;background:#fff8e9;padding:12px 16px;color:#33281e;font-size:18px;line-height:1.5;text-align:left">
  <div style="font-weight:700;margin-bottom:4px">${baslik}</div>${yazi}
</div>`;

const mektup = `<svg viewBox="0 0 300 94" width="300" role="img" aria-label="Usta Rıza’ya gönderilecek mektubun zarfı.">
  <rect x="8" y="6" width="284" height="82" rx="9" fill="#fff8e9" stroke="#46352a" stroke-width="2"/>
  <path d="M11 10l55 39 53-39M11 84l43-43m63 43L78 41" fill="none" stroke="#866444" stroke-width="2"/>
  <rect x="253" y="16" width="26" height="25" rx="3" fill="#a9d8e1" stroke="#46352a" stroke-width="2"/>
  <text x="196" y="67" text-anchor="middle" fill="#33281e" font-size="22" font-weight="700">Usta Rıza’ya</text>
</svg>`;

export default {
  id: 'tr-baglaclar',
  ad: 'Köprü Ustaları: Bağlaçlar',
  ders: 'Turkce',
  dersAd: 'Türkçe',
  tur: 'etkinlik',
  hedef: 'Turkce/baglaclar.html',
  giris: 'Sözcük Irmağı’nın köprülerinden bağlaç tahtaları düşmüş. İki kıyıdaki sözcükler ve cümleler birbirine kavuşamıyor. Defne’ye ve dedesi Usta Rıza’ya yardım et. Tahtaları tanı, uygun yerlere tak ve Defne ile dedesiyle birlikte köprüleri aç.',
  kapak,
  bolumler: [
    { ad: 'Tahtaları tanı', sorular: [
      { id: 'b1', tur: 'eslestir', kazanim: 'T.4.4.18', ozet: 'Bağlacı anlam ilişkisiyle eşleştirme',
        gorsel: pano('Usta Rıza’nın atölyesi', 'Irmağa düşen tahtaların üzerindeki yazılar sağlam.'),
        soru: 'Defne tahtaları kıyıdan topladı. Her tahtanın üzerindeki bağlacı yaptığı işle eşleştir.',
        ciftler: [
          ['ve', 'Bir bilgiye yenisini ekler.'],
          ['fakat', 'Beklenenin tersini gösterir.'],
          ['çünkü', 'Bir durumun sebebini açıklar.'],
          ['veya', 'Seçenek sunar.'],
          ['hem … hem de', 'İkisinin birden olduğunu vurgular.'],
        ],
        ipucu: 'İki kıyıda birer bilgi olduğunu düşün. Bu bilgilerin arasına her tahtayı koyunca nasıl bir ilişki oluşur?',
        aciklama: '“Ve” iki bilgiyi bir araya getirir. “Fakat” bir beklentinin boşa çıktığını, “çünkü” bir durumun nedenini gösterir. “Veya” seçenekleri sıralar. “Hem … hem de” iki bilginin birden geçerli olduğunu vurgular.' },
      { id: 'b2', tur: 'isaretle', kazanim: 'T.4.4.18', ozet: 'Cümlede iki bağlacı bulma',
        gorsel: pano('Defne’nin malzeme notu', 'Defne vida ile somunu buldu ama anahtarı bulamadı.'),
        soru: 'Usta Rıza bu notta tahtalara yazılacak iki bağlaç buldu. Cümledeki bağlaçların ikisini işaretle.',
        sutun: 3,
        ogeler: [
          { t: 'Defne' }, { t: 'vida' }, { t: 'ile', dogru: true }, { t: 'somunu' }, { t: 'buldu' },
          { t: 'ama', dogru: true }, { t: 'anahtarı' }, { t: 'bulamadı' }, { t: 'malzeme' },
        ],
        ipucu: 'Bir şeyin adı olan sözcükleri ve iş bildiren sözcükleri ayır. Geriye, iki parçayı birbirine bağlayan sözcükler kalır.',
        aciklama: '“İle”, vida ve somunu bir araya getiriyor. “Ama” ise Defne’nin iki parçayı bulmasına rağmen anahtarı bulamadığını anlatıyor.' },
      { id: 'b3', tur: 'grupla', kazanim: 'T.4.4.18', ozet: 'Bağlaçları görevine göre gruplama',
        soru: 'Usta Rıza, köprülere taşımadan önce tahtaları görevlerine göre ayırıyor. Her bağlacı uygun sepete koy.',
        gruplar: ['Ekleme', 'Karşıtlık', 'Sebep', 'Seçenek'],
        kartlar: [
          { t: 'ile', g: 0 }, { t: 'çünkü', g: 2 }, { t: 'ya da', g: 3 },
          { t: 've', g: 0 }, { t: 'ama', g: 1 },
        ],
        ipucu: 'İki malzemeyi tek listeye yazmakla onlardan birini seçmek farklı işlerdir. Sepetleri düşünürken kendi köprü örneğini kur.',
        aciklama: '“Kalem ile silgi aldım.” cümlesinde iki eşya birlikte sayılıyor. “Ve” aynı işi yapar. “Ama” karşıt iki durumu bağlar, “çünkü” sebebe götürür, “ya da” seçenek sunar.' },
    ] },
    { ad: 'Doğru tahtayı tak', sorular: [
      { id: 'b4', tur: 'bosluk', kazanim: 'T.4.4.18', ozet: 'Seçenek ve sebep bildiren bağlaçları yerleştirme',
        soru: 'Defne ve Usta Rıza yeni tahtayı ölçüyor. Onarım defterinde eksik kalan iki bağlacı boşluklara yerleştir.',
        metin: 'Defne, yeni tahtanın boyunu ölçmek için iki yol önerdi. “Yalnız birini seçelim. Tahtayı karışla ___ ölçü ipiyle ölçebiliriz.” Usta Rıza eski ipi çantasından çıkardı. “Bu ipi kullanamayız ___ ip ortasından kopmuş.”',
        dogru: ['ya da', 'çünkü'],
        celdirici: ['ile', 'ama'],
        ipucu: 'Defne’nin ölçüm için koyduğu koşulu oku. Sonra ipin durumuyla ilgili verilen bilginin neyi açıkladığını düşün.',
        aciklama: 'Karışla ölçmek ve ip kullanmak, Defne’nin sunduğu iki seçenek. Aralarına “ya da” gelir. Usta Rıza, ipin neden kullanılamadığını anlatmak için “çünkü” der: ip kopmuştur.' },
      { id: 'b5', tur: 'secmeli', kazanim: 'T.4.4.18', ozet: 'Anlam ilişkisini bozan bağlacı belirleme',
        gorsel: pano('Onarım günlüğü', 'Defne bugün ölçüleri, yapılan işleri ve karşılaştıkları sorunları kaydetti.'),
        soru: 'Usta Rıza günlüğü okurken bir bağlacın yanlış yere takıldığını fark etti. Hangi cümledeki bağlaç, anlatılanlar arasındaki ilişkiyi bozuyor?',
        secenekler: [
          'Usta Rıza çivileri saydı ve eksik olanları kutuya ekledi.',
          'Defne yeni tahtayı yerine oturttu ama tahta iki uçtan dışarı taştı.',
          'Defne geçide girmedi veya geçidin ilk basamağı kırıktı.',
          'Kıyıda çalışmaya ara verdiler çünkü su seviyesi birden yükseldi.',
        ],
        dogru: 2,
        ipucu: 'Her seçenekte ikinci parçanın birinciye ne kattığına bak. Bağlaç aynı ilişkiyi kuruyor mu?',
        aciklama: 'İlk basamağın kırık olması, Defne’nin geçide girmemesinin sebebi. “Veya” okuyucuya iki seçenek sunar. Bu cümlede sebebi göstermek için “çünkü” gerekir.' },
      { id: 'b6', tur: 'secmeli', kazanim: 'T.4.4.18', ozet: 'İki cümleyi karşıtlık bağlacıyla birleştirme',
        gorsel: pano('Korkuluk denemesi', 'İlk denemede korkuluğun sallanacağını düşündük. Korkuluk hiç kıpırdamadı.'),
        soru: 'Defne bu iki cümleyi birleştirip köprünün deneme raporuna yazacak. İki durum arasındaki karşıtlığı hangi cümle gösterir?',
        secenekler: [
          'İlk denemede korkuluğun sallanacağını düşündük çünkü korkuluk hiç kıpırdamadı.',
          'İlk denemede korkuluğun sallanacağını düşündük fakat korkuluk hiç kıpırdamadı.',
          'İlk denemede korkuluğun sallanacağını düşündük veya korkuluk hiç kıpırdamadı.',
          'İlk denemede korkuluğun sallanacağını düşündük ve korkuluk hiç kıpırdamadı.',
        ],
        dogru: 1,
        ipucu: 'Defne’nin beklediği hareketi, denemede gerçekten gördüğü hareketle karşılaştır.',
        aciklama: 'Defne korkuluğun sallanmasını bekliyor. Denemede korkuluk yerinden oynamıyor. “Fakat” bu iki durumu bağlayarak beklenenin tersi olduğunu gösteriyor.' },
    ] },
    { ad: 'Çürük tahtaları bul', sorular: [
      { id: 'b7', tur: 'dogruyanlis', kazanim: 'T.4.4.18', ozet: 'Virgül kuralları ve “ya da” yazımı',
        gorsel: pano('Geçit tabelası atölyesi', 'Defne ve Usta Rıza tabelaları asmadan önce yazıları kontrol ediyor.'),
        soru: 'Usta Rıza tabelaların yazımını denetlerken dört not buldu. Her notun doğru mu yanlış mı olduğunu seç.',
        ifadeler: [
          ['“Veya”dan hemen önce virgül konur.', false, '“Veya”nın hemen önünde virgül kullanılmaz.'],
          ['“Ya da” ayrı yazılır.', true, '“Ya” ile “da” arasında boşluk bırakılır.'],
          ['“Ya da”dan hemen sonra virgül konur.', false, '“Ya da”nın hemen arkasına virgül gelmez.'],
          ['“Ve”nin hemen önünde ve hemen arkasında virgül kullanılmaz.', true, '“Ve” bağladığı sözcükleri ya da cümleleri virgül koymadan birleştirir.'],
        ],
        ipucu: 'Bağlacın soluna ve sağına ayrı ayrı bak. Tabelada virgül görürsen o virgülün orada gerekli olup olmadığını düşün.',
        aciklama: '“Ve”, “veya” ve “ya da” sözcüklerinin hemen önünde ve hemen arkasında virgül kullanılmaz. “Ya da” ayrı yazılır.' },
      { id: 'b8', tur: 'isaretle', kazanim: 'T.4.4.18', ozet: 'Yanlış yazılmış köprü tabelalarını işaretleme',
        soru: 'Defne geçit tabelalarını astı. Bağlacı yanlış yazılan ya da bağlacın yanında gereksiz virgül olan tabelaları işaretle.',
        yonerge: 'Hatalı tabelaların hepsine dokunarak işaretle.',
        sutun: 1,
        ogeler: [
          { t: 'Bu köprüden yayalar ve bisikletliler geçebilir.' },
          { t: 'Gevşek yada çatlak tahtaları Usta Rıza’ya bildirin.', dogru: true },
          { t: 'Halat ve, kancaları kıyıdaki kutuya bırakın.', dogru: true },
          { t: 'Geçiş için üst yolu ya da dere yolunu kullanın.' },
        ],
        ipucu: 'Her tabelada önce bağlacı bul. Yazılışını ve virgülün hemen yanında durup durmadığını denetle.',
        aciklama: 'Gevşek tahtaları bildirmeyi isteyen tabelada “ya da” ayrı yazılmalı. Malzeme kutusunu gösteren tabelada ise “ve”nin arkasındaki virgül silinmeli.' },
      { id: 'b9', tur: 'secmeli', kazanim: 'T.4.4.18', ozet: '“Çünkü” ve “bu yüzden” ile sebep ve sonucu ayırma',
        gorsel: pano('Geçici kapatma notu', 'Geçidi kullanıma kapattık ___ ırmağın yükselen suyu basamakları örttü.'),
        soru: 'Önce su yükselip basamakları örttü. Ardından Defne geçidi kapattı. Notta cümlenin iki bölümünün yerini değiştirmeden boşluğa ne yazmalı?',
        secenekler: ['bu yüzden', 'veya', 'ama', 'çünkü'],
        dogru: 3,
        ipucu: 'Notun ilk bölümü Defne’nin kararını anlatıyor. Karardan sonra yazılan bilgi, kararın sebebi mi sonucu mu?',
        aciklama: 'Suyun basamakları örtmesi, Defne’nin geçidi kapatma sebebi. Bu sebep cümlenin ikinci bölümünde verildiği için “çünkü” kullanılır. “Bu yüzden”den sonra ise sonuç gelir.' },
    ] },
    { ad: 'Kendi köprünü kur', sorular: [
      { id: 'b10', tur: 'sirala', kazanim: 'T.4.4.18', ozet: 'İki işi vurgulayan cümleyi sıralama',
        gorsel: pano('Geçit açılış defteri', 'Defne, köprüyü açılışa nasıl hazırlayacağını yazacak.'),
        soru: 'Defne’nin yapmayı planladığı iki işi tek cümlede anlatmak için kartları anlamlı bir sıraya diz.',
        ogeler: ['Defne’nin amacı', 'hem girişte biriken', 'taşları toplamak', 'hem de köprünün korkuluğunu', 'silmekti.'],
        ipucu: 'Bir kartta toplanacak bir şeyden, başka bir kartta silinecek bir şeyden söz ediliyor. Önce bu işleri ilgili sözcüklerle bir araya getir.',
        aciklama: 'Defne taşları toplamayı ve korkuluğu silmeyi amaçlıyor. “Hem” birinci işi başlatıyor, “hem de” ikinci işi ona bağlıyor. Böylece iki işin birden yapılması planlanıyor.' },
      { id: 'b11', tur: 'bosluk', kazanim: 'T.4.4.18', ozet: 'Mektupta iki işi ve karşıtlığı bağlama',
        gorsel: mektup,
        soru: 'Usta Rıza malzeme almaya gitti. Defne ona köprüde bir not bıraktı. Notu oku. Eksik kalan bağlaçları yerlerine koy.',
        metin: 'Sevgili Dedeciğim, sen yokken köprüde çalıştım. Köprünün girişinde ___ gevşek tahtaları söktüm hem de yerlerine yenilerini taktım. Çivi sandığını kıyıya çekmenin kolay olacağını sandım ___ sandık yerinden bile kıpırdamadı. Sandığı birlikte taşımak için seni bekliyorum. Sevgiler, Defne',
        dogru: ['hem', 'fakat'],
        celdirici: ['çünkü', 'veya'],
        ipucu: 'Defne’nin bitirdiği işleri say. Sonra sandığı çekmeden önce ne beklediğini ve sonunda ne olduğunu düşün.',
        aciklama: 'Defne gevşek tahtaları söküp yenilerini takmış. İki işi birden yaptığını vurgulayan “hem … hem de” kalıbını ilk boşluk tamamlıyor. “Fakat”, sandığın kolay çekileceği beklentisini sandığın hiç kıpırdamamasıyla karşı karşıya getiriyor.' },
      { id: 'b12', tur: 'secmeli', kazanim: 'T.4.4.18', ozet: 'Bağlaç tekrarını giderip anlam ilişkilerini koruma',
        gorsel: pano('Defne’nin açılış duyurusu', 'Köprü hazırdı ve açılışı erteledik ve şiddetli yağmur başladı.'),
        soru: 'Köprü hazır olmasına rağmen yağmur başlayınca açılış ertelendi. Defne duyuruyu asacak. Hangi seçenek bağlaç tekrarını giderir ve olayların ilişkisini doğru anlatır?',
        secenekler: [
          'Köprü hazırdı ama açılışı erteledik çünkü şiddetli yağmur başladı.',
          'Köprü hazırdı ve şiddetli yağmur başladı ve açılışı erteledik.',
          'Köprü hazırdı çünkü açılışı erteledik ama şiddetli yağmur başladı.',
          'Köprü hazırdı ama açılışı erteledik veya şiddetli yağmur başladı.',
        ],
        dogru: 0,
        ipucu: 'Hazır bir köprüde açılış için ne beklenir? Erteleme kararına hangi olay yol açmış?',
        aciklama: 'Köprü hazır olunca açılmasını bekleriz. “Ama” bu beklentiyle erteleme kararını birbirine bağlıyor. “Çünkü” ise ertelemenin sebebini, yani başlayan şiddetli yağmuru açıklıyor.' },
    ] },
  ],
};
