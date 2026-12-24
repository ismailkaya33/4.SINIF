// Deneme-4 Türkçe soruları (1-20)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};

{
  // Her okuma metni, ona bağlı bütün sorularda gösterilir.
  const golgeMetni = `
    <p>Cuma öğleden sonra Mina, gölge oyununun provasına erkenden geldi. Salonun perdelerini kapattı ve lambayı yaktı. Kartondan kestiği tavşanı ışığın önüne koydu. Tavşanı oynatmadan önce okumaya başlayacağı yeri bulmak için defterini açtı. Tam o sırada duvardaki tavşan gölgesi, karton tavşan yerinde durduğu hâlde sıçrayıp duvardaki saate kondu.</p>
    <p>“Her şeyi bir solukta okuyorsun,” dedi gölge. “Ben daha kulaklarımı oynatırken sen öteki sayfaya geçiyorsun.” Mina başta itiraz etti. Provanın çabuk bitmesini istiyordu. Sonra defteri kapattı ve gölgenin duvarda yaptıklarını izledi. Gölge kulaklarını kaldırıp sessizce bekleyince Mina onun bir ses duyduğunu anladı. Oysa az önce metni okurken bu bekleyişe hiç yer bırakmamıştı.</p>
    <p>Mina, defterinde duraklayacağı iki yere kurşun kalemle birer nokta koydu. Oyun günü ilk noktaya geldiğinde sustu. Ön sıradaki çocuklar biraz öne eğilip perdeye baktılar. Bir çocuk yanındakine “Tavşan ne duydu acaba?” diye fısıldadı. Mina ikinci noktaya geldiğinde de acele etmeden bekledi.</p>`;

  const panoMetni = `
    <p>Çarşamba günü Deniz ile Selin, Millî Mücadele haftası için okulun girişine bir pano kurdu. Panoda o günlerde köyünden cepheye yiyecek gönderen insanların öyküsü vardı. Deniz metni küçük kartlara yazdı. Kendi çizdiği büyük haritayı ise herkes görsün diye panonun tam ortasına astı. Haritada yiyeceklerin köyden hangi yolla götürüldüğü gösteriliyordu.</p>
    <p>Öğle arasında alt sınıflardan bir çocuk panonun önünde durdu. İlk kartı okudu ama sıradaki karta gözü yetişmedi. Geriye doğru iki adım atıp yeniden denedi. Yazılar uzaktan küçük göründüğü için bu kez hiçbirini okuyamadı. Deniz önce çocuğa kartları tek tek okumayı düşündü. Sonra teneffüste panoya tek başına bakacak başka çocuklar da olacağını fark etti.</p>
    <p>Deniz, saatlerdir üzerinde çalıştığı haritayı ortadan alıp panonun yanına astı. Selin’le birlikte kartları göz hizasına indirdiler. En alta da köyün adını büyük harflerle yazdılar. Ertesi sabah aynı çocuk bir arkadaşıyla geldi. İkisi önce kartları okudu, sonra haritaya dönüp yiyeceklerin gittiği yolu parmaklarıyla izledi.</p>`;

  const tasMetni = `
    <p>Köyün bayram buluşmasında meydanın bir köşesine taş işçiliği için bir tezgâh kuruldu. İrem, ustanın taş yüzeyinde asma deseni oluşturmasını izledi. Çekicin sesi kesilince tezgâhın önündeki çocuklar taşa yaklaştı. Usta, onlara eski çeşmenin çevresinde de aynı deseni bulabileceklerini söyledi. İrem çeşmeye her gün uğrardı ama gölgelik taraftaki desenleri daha önce fark etmemişti.</p>
    <p>Usta, tezgâha biri işlenmiş, öteki düz iki taş bıraktı. Çocuklar taşlara dokunup aradaki farkı anlattılar. Sonra usta, elindeki çekici neden hafifçe tuttuğunu gösterdi. Sert vurduğunda desenin kenarından istemediği bir parçanın kopabileceğini söyledi. İrem, yaprağın ince çizgilerinin nasıl ortaya çıktığını o zaman anladı.</p>
    <p>Bir sonraki buluşmada usta başka bir köye gidecekti. İrem bu kez çeşmenin önünde bekledi. Gelen çocuklara önce taşın üzerindeki asmaları buldurdu. Sonra onlara ustadan öğrendiği hafif vuruşların neden önemli olduğunu anlattı. Çocuklardan biri kendi sokağındaki taş kapıda da böyle desenler olabileceğini söyleyip eve dönerken kapıya bakmaya karar verdi.</p>`;

  window.DENEME4_SORULAR.turkce = [
    {
      no: 1,
      kazanim: "T.4.3.18.",
      zorluk: "kolay",
      metin: golgeMetni,
      govde: "Mina, gölge oyununun provasına ne zaman gelmiştir?",
      siklar: ["Cuma sabahı", "Cuma öğleden sonra", "Cumartesi sabahı", "Cumartesi öğleden sonra"],
      dogru: "B",
      cozum: "İlk cümlede Mina’nın provaya cuma günü öğleden sonra geldiği yazıyor."
    },
    {
      no: 2,
      kazanim: "T.4.3.26.",
      zorluk: "orta",
      metin: golgeMetni,
      govde: "Aşağıdaki olay çiftlerinden hangisinde <b>iki olay da</b> gerçek hayatta olabilir?",
      siklar: [
        "Mina’nın lambayı yakması ve gölgenin Mina’ya seslenmesi",
        "Gölgenin duvardaki saate konması ve bir çocuğun arkadaşına fısıldaması",
        "Gölgenin kartondan bağımsız sıçraması ve Mina’nın defterine nokta koyması",
        "Mina’nın salonun perdelerini kapatması ve çocukların öne eğilmesi"
      ],
      dogru: "D",
      cozum: "Perde kapatmak ve öne eğilmek günlük hayatta yapılabilir. Bir gölge kendi başına hareket edemez ve konuşamaz."
    },
    {
      no: 3,
      kazanim: "T.4.3.26.",
      zorluk: "zor",
      metin: golgeMetni,
      govde: "Metin yeniden yazılırken gölgenin konuşması yerine Mina’nın sesli düşünmesi yazılıyor. Geriye kalan hayal ürünü olayı gidermek için ilk paragrafta başka hangi değişiklik yapılmalıdır?",
      siklar: [
        "Gölge, Mina karton tavşanı yukarı kaldırınca saate doğru uzanmalı.",
        "Gölge, saate konmak yerine tek başına lamba düğmesine doğru yürümeli.",
        "Saat, tavşanın gölgesi sıçradığında ona yer açmak için yana kaymalı.",
        "Karton tavşan ışığın önünde kaldığı hâlde gölgesi salonun dışına çıkmalı."
      ],
      dogru: "A",
      cozum: "Mina karton tavşanı hareket ettirince gölge de yer değiştirebilir. Diğer seçeneklerde gölge ya da saat kendi kendine hareket ediyor."
    },
    {
      no: 4,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: golgeMetni,
      govde: "Ön sıradaki çocuğun fısıltısı, Mina’nın prova sonrasında yaptığı değişikliğin hangi işe yaradığını gösterir?",
      siklar: [
        "Çocukların oyundaki sesleri daha uzaktan duymasına",
        "Çocukların metindeki sözcükleri Mina’yla birlikte söylemesine",
        "Çocukların tavşanın ne fark etmiş olabileceğini düşünmesine",
        "Çocukların tavşanın hareketlerini daha hızlı izlemesine"
      ],
      dogru: "C",
      cozum: "Mina okumaya ara verdiğinde çocuk tavşanın ne duyduğunu merak etti. Bekleyiş, çocuğa olup bitenleri düşünmesi için zaman verdi."
    },
    {
      no: 5,
      kazanim: "T.4.3.16.",
      zorluk: "kolay",
      metin: panoMetni,
      govde: "Bu metnin konusu nedir?",
      siklar: [
        "Bir köyden cepheye gönderilen yiyeceklerin hazırlanması",
        "Bir okul gezisi için izlenecek yolun haritada belirlenmesi",
        "Bir okul panosunun çocuklar için yeniden düzenlenmesi",
        "Bir öğrencinin sınıf arkadaşlarına harita çizmeyi göstermesi"
      ],
      dogru: "C",
      cozum: "Deniz ve Selin, okuldaki panoyu hazırlar ve küçük çocukların okuyabilmesi için yeniden düzenler."
    },
    {
      no: 6,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: panoMetni,
      govde: "Çocuğun panodan uzaklaşması, kartları okumasını neden kolaylaştırmadı?",
      siklar: [
        "Uzaklaşınca kartlardaki yazıları daha küçük gördü.",
        "Uzaklaşınca harita kartların önünü kapattı.",
        "Çocuk uzaklaşınca Selin kartların yerini değiştirdi.",
        "Çocuk geriye gidince okulun girişinde ışık azaldı."
      ],
      dogru: "A",
      cozum: "Çocuk ikinci kartı görebilmek için geri çekildi. Bu kez yazılar uzaktan küçük göründüğü için kartları okuyamadı."
    },
    {
      no: 7,
      kazanim: "T.4.3.20.",
      zorluk: "zor",
      metin: panoMetni,
      gorsel: `<table role="img" aria-label="Olay çizelgesi. İlk satır: Çarşamba öğle arası, okulun girişi. İkinci satır: Ertesi sabah, okulun girişi. İlk satırda 1 numaralı olay, ikinci satırda 2 numaralı olay boş." style="font-size:16px;color:#334155;border-color:#cbd5e1">
        <thead style="color:#1d4ed8;background:#eff6ff">
          <tr><th scope="col">Zaman</th><th scope="col">Yer</th><th scope="col">Olay</th></tr>
        </thead>
        <tbody>
          <tr><td>Çarşamba öğle arası</td><td>Okulun girişi</td><td>1</td></tr>
          <tr><td>Ertesi sabah</td><td>Okulun girişi</td><td>2</td></tr>
        </tbody>
      </table>`,
      govde: "Çizelgedeki olay kutularına sırasıyla hangileri yazılmalıdır?",
      siklar: [
        "İki çocuk haritada yolu izler. / Bir çocuk okumak için geriye çekilir.",
        "Çocuklar köyden cepheye yiyecek götürür. / Deniz haritayı panonun ortasına asar.",
        "Deniz ile Selin panoya kartları yerleştirir. / Bir çocuk ikinci karta gözünün yetişmediğini fark eder.",
        "Bir çocuk okumak için geriye çekilir. / İki çocuk haritada yolu izler."
      ],
      dogru: "D",
      cozum: "Çocuk çarşamba günü öğle arasında kartları okuyabilmek için geri çekildi. Ertesi sabah arkadaşıyla haritadaki yolu izledi."
    },
    {
      no: 8,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: panoMetni,
      govde: "Deniz’in haritayı yerinden almasına bakarak onun için hangisinin daha önemli olduğu söylenebilir?",
      siklar: [
        "Haritayı inceleyenlerin kartları daha sonra okuması",
        "Panoya bakan çocukların kartları yardım almadan okuyabilmesi",
        "Kendi yaptığı haritanın panonun en çok görünen yerinde durması",
        "Küçük çocuklara panodaki öyküyü kendisinin anlatması"
      ],
      dogru: "B",
      cozum: "Deniz önce çocuğa okumayı düşündü. Yeniden düzenleme yapınca panoya tek başına gelen çocukların da kartları okuyabilmesini sağladı."
    },
    {
      no: 9,
      kazanim: "T.4.3.21.",
      zorluk: "orta",
      metin: tasMetni,
      resim: "../deneme-3/resimler/mimar-usta.jpg",
      govde: "Aşağıdaki başlıklardan hangisi hem metindeki el sanatını hem de İrem’in öğrendiklerini başkalarına anlatmasını yansıtır?",
      siklar: [
        "Taş İşçiliğini Anlatan Çocuk",
        "Bayram Meydanına Kurulan Tezgâh",
        "Eski Çeşmenin Gölgelik Köşesi",
        "Bir Çekicin Çıkardığı Ses"
      ],
      dogru: "A",
      cozum: "İrem taş işçiliğini ustadan öğrenip başka çocuklara anlattı. Bu başlık iki olayı birden karşılıyor."
    },
    {
      no: 10,
      kazanim: "T.4.3.17.",
      zorluk: "zor",
      metin: tasMetni,
      govde: "Metinde asıl anlatılmak istenen düşünce hangisidir?",
      siklar: [
        "Geleneksel el sanatlarını tanımak için öncelikle eski yapıları gezmek gerekir.",
        "Bir el sanatına ilgi çekmenin en etkili yolu onu bayramda sergilemektir.",
        "Bir el sanatı, onunla ilgili bilgiler öğrenilip başkalarına aktarıldıkça yaşar.",
        "El sanatlarını anlatırken yapılması en zor işleri öne çıkarmak gerekir."
      ],
      dogru: "C",
      cozum: "Usta, taş işçiliğinden bir örnek gösterip bilgisini çocuklarla paylaştı. İrem’in öğrendiklerini başka çocuklara anlatması bu paylaşımı sürdürdü."
    },
    {
      no: 11,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: tasMetni,
      govde: "İrem’in anlattıklarını dinleyen bir çocuk kendi sokağında da işlemeli bir taş kapı buluyor. İrem ve ustanın yaptığı çalışmayı sürdürmek için en uygun adım hangisidir?",
      siklar: [
        "İşlemeli kapıyla çeşmenin birbirine ne kadar uzak olduğunu ölçmek",
        "Kapının resmini çekip onu kendi fotoğraf kutusunda saklamak",
        "Kapıdaki deseni çeşmedekinden daha güzel bulduğunu söylemek",
        "Kapının yapılışını bilen birine sorular sorup öğrendiklerini arkadaşlarına anlatmak"
      ],
      dogru: "D",
      cozum: "Çocuk, yapıdaki işçiliğin nasıl yapıldığını öğrenip başkalarına anlatarak İrem gibi davranmış olur."
    },
    {
      no: 12,
      kazanim: "T.4.3.13.",
      zorluk: "kolay",
      resim: "../deneme-3/resimler/ucurtma.jpg",
      govde: "Resimle ilgili hangi seçenekte ilk cümle <b>resimden doğrulanabilir</b>, ikinci cümle ise <b>bir öneri</b> bildirir?",
      siklar: [
        "Uçurtma en güzel oyuncaktır. Okulda bir uçurtma günü düzenleyelim.",
        "Çayırda üç çocuk var. Okulda bir uçurtma günü düzenleyelim.",
        "Çayırda üç çocuk var. Resme bakınca çok sevindim.",
        "Uçurtma en güzel oyuncaktır. Resme bakınca çok sevindim."
      ],
      dogru: "B",
      cozum: "Çocukların sayısını resme bakarak doğrulayabiliriz. Uçurtma günü düzenlemek ise bir öneridir."
    },
    {
      no: 13,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: "<p>Sınıfta artık malzemelerle yeni oyuncaklar yapıyoruz. <b>(.....................................)</b></p>",
      govde: "Boşluğa hangisi yazılırsa ilk cümlede sözü edilen oyuncaklara <b>örnek</b> verilmiş olur?",
      siklar: [
        "Atölyenin perdesi bayrak gibi dalgalanıyordu.",
        "Atölyedeki masamız, sınıftaki masadan daha küçük.",
        "Çoraptan kukla, kartondan araba yaptık.",
        "Kutuları önceden biriktirdiğimiz için malzeme bulmakta zorlanmadık."
      ],
      dogru: "C",
      cozum: "Çoraptan kukla ve kartondan araba, artık malzemelerle yapılan oyuncaklara örnektir. A seçeneğinde benzetme, B seçeneğinde karşılaştırma yapılır."
    },
    {
      no: 14,
      kazanim: "T.4.3.8.",
      zorluk: "zor",
      gorsel: `<table role="img" aria-label="Düzenlenecek sözcük çiftleri. Birinci satır: armağan, hediye. İkinci satır: siyah, beyaz. Üçüncü satır: konuk, ev sahibi." style="font-size:16px;color:#334155;border-color:#cbd5e1">
        <thead style="color:#1d4ed8;background:#eff6ff">
          <tr><th scope="col">Satır</th><th scope="col">Birinci sözcük</th><th scope="col">İkinci sözcük</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">1</th><td>armağan</td><td>hediye</td></tr>
          <tr><th scope="row">2</th><td>siyah</td><td>beyaz</td></tr>
          <tr><th scope="row">3</th><td>konuk</td><td>ev sahibi</td></tr>
        </tbody>
      </table>`,
      govde: "Tablodaki üç satırın da <b>eş anlamlı</b> sözcüklerden oluşması için hangi değişiklikler birlikte yapılmalıdır?",
      siklar: [
        "2. satırdaki “siyah” yerine “ak”, 3. satırdaki “ev sahibi” yerine “misafir” yazılır.",
        "2. satırdaki “siyah” yerine “gri”, 3. satırdaki “ev sahibi” yerine “misafir” yazılır.",
        "2. satırdaki “siyah” yerine “ak”, 3. satırdaki “konuk” yerine “misafir” yazılır.",
        "1. satırdaki “armağan” yerine “ödül”, 3. satırdaki “ev sahibi” yerine “misafir” yazılır."
      ],
      dogru: "A",
      cozum: "Armağan ile hediye, ak ile beyaz, konuk ile misafir aynı anlamı verir. Tabloda siyah ile beyaz zıt anlamlıdır."
    },
    {
      no: 15,
      kazanim: "T.4.3.9.",
      zorluk: "kolay",
      govde: "Koyu yazılan hangi iki sözcük aynı yazıldığı hâlde farklı anlamlarda kullanılmıştır?",
      siklar: [
        "Penceredeki <b>cam</b> kırıldı. / Masada <b>cam</b> bir sürahi duruyor.",
        "Yol çok <b>dar</b>. / Evin <b>dar</b> koridoruna iki kişi sığmadı.",
        "Bahçedeki <b>taş</b> yerinden oynamış. / Dere kenarında yassı bir <b>taş</b> bulduk.",
        "Havuzda iki tur <b>yüz</b>. / Babam bana <b>yüz</b> lira verdi."
      ],
      dogru: "D",
      cozum: "Birinci cümlede “yüz” yüzme işini bildirir. İkinci cümlede “yüz” bir sayının adıdır."
    },
    {
      no: 16,
      kazanim: "T.4.3.10.",
      zorluk: "orta",
      gorsel: `<svg viewBox="0 0 400 142" role="img" aria-label="Üç örnek cümle. 1. Kuşun kanadı ıslandı. Vurgulanan sözcük: kanadı. 2. Bu çocuğa hemen ısındım. Vurgulanan sözcük: ısındım. 3. Üçgenin iki kenarını ölçtüm. Vurgulanan sözcük: kenarını.">
        <path d="M6 6H394V46H6Z M6 51H394V91H6Z M6 96H394V136H6Z" fill="#eff6ff" stroke="#cbd5e1"/>
        <g font-size="18" fill="#334155">
          <text x="20" y="32"><tspan fill="#1d4ed8">1.</tspan> Kuşun <tspan font-weight="700">kanadı</tspan> ıslandı.</text>
          <text x="20" y="77"><tspan fill="#1d4ed8">2.</tspan> Bu çocuğa hemen <tspan font-weight="700">ısındım.</tspan></text>
          <text x="20" y="122"><tspan fill="#1d4ed8">3.</tspan> Üçgenin iki <tspan font-weight="700">kenarını</tspan> ölçtüm.</text>
        </g>
      </svg>`,
      govde: "Koyu yazılan sözcükler, bu cümlelerde sırasıyla hangi anlamda kullanılmıştır?",
      siklar: [
        "Gerçek – Terim – Mecaz",
        "Gerçek – Mecaz – Terim",
        "Mecaz – Gerçek – Terim",
        "Terim – Mecaz – Gerçek"
      ],
      dogru: "B",
      cozum: "Kuşun kanadı gerçek anlamdadır. “Isındım” sözcüğü burada “yakınlık duydum” demektir. “Kenar” ise üçgenle ilgili bir matematik terimidir."
    },
    {
      no: 17,
      kazanim: "T.4.3.11.",
      zorluk: "zor",
      govde: "Aşağıdaki olayların hangisinde <b>dört elle sarılmak</b> deyimi ile <b>işleyen demir ışıldar</b> atasözü birlikte kullanılabilir?",
      siklar: [
        "Aylin, boncuk dizmeyi öğrenmek için her gün istekle çalıştı. Önceleri yavaşken zamanla daha düzgün ve hızlı dizmeye başladı.",
        "Aylin, boncuk kutusundaki renkleri çok beğendi. Kutuyu, zarar gelmesin diye çekmeceye kaldırdı.",
        "Aylin, boncuk dizmeyi çok istedi. Bütün işi ablası yapınca bitmiş bilekliği arkadaşına gösterdi.",
        "Aylin, boncuk dizmekten çabuk sıkıldı. Bir gün hiç beklemediği bir anda eski bir bileklik buldu."
      ],
      dogru: "A",
      cozum: "Dört elle sarılmak, bir işi büyük istekle yapmaktır. İşleyen demir ışıldar sözü de düzenli çalışan insanın gelişeceğini anlatır."
    },
    {
      no: 18,
      kazanim: "T.4.3.35.",
      zorluk: "orta",
      govde: "“Çadır, çanta, çapa, çatal, çay” sözcükleri sözlük sırasına dizilmiştir. “Çamur” sözcüğü bu sırayı bozmadan nereye eklenebilir?",
      siklar: [
        "Çay sözcüğünden sonra",
        "Çanta ile çapa sözcükleri arasına",
        "Çadır sözcüğünden önce",
        "Çadır ile çanta sözcükleri arasına"
      ],
      dogru: "D",
      cozum: "Bu sözcüklerin ilk iki harfi aynıdır. Üçüncü harflerine bakınca “d” ile “n” arasında “m” yer alır."
    },
    {
      no: 19,
      kazanim: "T.4.4.10.",
      zorluk: "orta",
      govde: "Bir öğrenci, bahçe gezisinden sonra notuna <b>bir çok</b> ve <b>herşey</b> yazdı. Bu iki ifadenin doğru yazılışı sırasıyla hangisidir?",
      siklar: ["bir çok – her şey", "birçok – herşey", "birçok – her şey", "bir çok – herşey"],
      dogru: "C",
      cozum: "“Birçok” bitişik yazılır. “Her şey” ayrı yazılır."
    },
    {
      no: 20,
      kazanim: "T.4.4.10.",
      zorluk: "orta",
      govde: "Bir gezi notunda Eskişehir’e gidileceği bildiriliyor. Sonraki cümlede su, şapka ve yedek çorap getirilip getirilmediği soruluyor. Not hangi seçenekte doğru yazılmıştır?",
      siklar: [
        "Yarın eskişehir’e gideceğiz. Su, şapka ve yedek çorap getirdiniz mi?",
        "Yarın Eskişehir’e gideceğiz. Su, şapka ve yedek çorap getirdiniz mi?",
        "Yarın Eskişehire gideceğiz. Su, şapka ve yedek çorap getirdiniz mi?",
        "Yarın Eskişehir’e gideceğiz. Su şapka ve yedek çorap getirdiniz mi."
      ],
      dogru: "B",
      cozum: "Eskişehir büyük harfle başlar ve aldığı ek kesme işaretiyle ayrılır. Bildirme cümlesi noktayla, soru cümlesi soru işaretiyle biter. Sıralanan “su” ve “şapka” arasına virgül konur."
    }
  ];
}

