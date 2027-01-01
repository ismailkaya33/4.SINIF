// Deneme-4 Türkçe soruları (1-20)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};

{
  const fidanMetni = `
    <p>Bahçedeki bankın önü bütün öğleden sonra güneş alıyordu. İki çocuk, bankın yanına bir fidan dikmeyi düşündü. Böylece ağaç büyüdüğünde bankta oturanlar gölgede dinlenebilecekti. Bir yetişkin, çocuklara fidanı getirdi ve dikileceği yeri gösterdi.</p>
    <p>Çocuklardan biri küçük kürekle toprağı kazdı. Diğeri önce fidanı suladı, sonra akşam da uğrayacağını söyledi. Küreği tutan çocuk, “Yarın ben sularım,” dedi. Sulama günlerini unutmamak için bir çizelge hazırladılar. Sonra küreği ve sulama kabını yerlerine koydular. Eve dönerken ağacın gölgesinde okuyacakları kitapları düşündüler.</p>`;

  const ebruMetni = `
    <p>Bir kız, ailesiyle geleneksel el sanatlarının tanıtıldığı bir atölyeye gitti. Ebru ustası, teknenin içindeki suya birkaç damla boya bıraktı. Boyalar suyun üstünde açılınca kız biraz daha yaklaştı. Usta, renklerin hareketini görebilmesi için ona yer açtı.</p>
    <p>Usta ilk deseni kendisi kâğıda aldı. Sonraki denemede kâğıdı kız kaldırdı. Desen kâğıda geçince onu evde duvara asmayı düşündü. Çıkarken yeniden gelip bir desen hazırlamak istediğini söyledi. Usta ona bir sonraki buluşmada boyaları da kendisinin damlatabileceğini anlattı. Kız, öğrendiklerini evde kardeşine anlatmak için sabırsızlanıyordu.</p>`;

  const ormanMetni = `
    <p>Sonbaharda bir gün yağmur yağmaya başladı. Sincap, kuru bir yer bulmak için ormandaki ağaçların arasından koştu. Büyük bir mantarın altında atkılı kirpiyi gördü. Mantarın altı henüz ıslanmamıştı. Kirpi, “Burada ikimize de yer var,” dedi.</p>
    <p>Sincap mantarın altına girip kirpinin yanına oturdu. Kirpi çantasından iki fincan çıkardı ve arkadaşına çay koydu. Yağmur sürerken ikisi de çaylarını yudumladı. Bir süre sonra mantarın kenarından düşen damlalar seyrekleşti. Yağmur durunca fincanları çantaya koydular. İkisi de ıslak yaprakların üzerine basmamaya çalışarak patikadan evlerine doğru yürüdü.</p>`;

  window.DENEME4_SORULAR.turkce = [
    {
      no: 1,
      kazanim: "T.4.3.16.",
      zorluk: "kolay",
      metin: fidanMetni,
      resim: "resimler/agac-dikme.jpg",
      resimAciklama: "Bahçede bir çocuk fidanı suluyor, bir çocuk toprağı kazıyor, bir yetişkin fidan tutuyor.",
      govde: "Bu metnin konusu nedir?",
      siklar: [
        "Çocukların bahçede kitap okuması",
        "Çocukların bahçeye fidan dikmesi ve bakımını planlaması",
        "Çocukların bahçe araçlarını onarması",
        "Çocukların bahçeye yeni bir bank koyması"
      ],
      dogru: "B",
      cozum: "Metin, çocukların bir fidan dikmesini ve onu sulamak için görev paylaşmasını anlatıyor."
    },
    {
      no: 2,
      kazanim: "T.4.3.18.",
      zorluk: "kolay",
      metin: fidanMetni,
      govde: "Çocuklar sulama günlerini nasıl hatırlayacaklar?",
      siklar: [
        "Banka bir not bırakarak",
        "Her gün bir yetişkine danışarak",
        "Sulama kabını fidanın yanında bırakarak",
        "Hazırladıkları çizelgeye bakarak"
      ],
      dogru: "D",
      cozum: "Çocuklar, sulama günlerini unutmamak için bir çizelge hazırladılar."
    },
    {
      no: 3,
      kazanim: "T.4.3.27.",
      zorluk: "orta",
      metin: fidanMetni,
      govde: "Çocukların sulama günlerini paylaşması hangi ortak özelliklerini gösterir?",
      siklar: [
        "Üstlendikleri işi sürdürmeye istekli olmalarını",
        "Yeni bir işe başlamaktan çekinmelerini",
        "Bir işi tek başlarına yapmayı sevmelerini",
        "Yaptıkları işin hemen sonuçlanmasını istemelerini"
      ],
      dogru: "A",
      cozum: "Çocuklar fidanı diktikten sonra bakımını da düşündüler. Sulama görevini paylaşmaları, başladıkları işi sürdürmek istediklerini gösterir."
    },
    {
      no: 4,
      kazanim: "T.4.3.17.",
      zorluk: "orta",
      metin: ebruMetni,
      resim: "resimler/ebru-atolyesi.jpg",
      resimAciklama: "Ebru teknesinin başında bir usta duruyor, bir kız desenli kâğıdı kaldırıyor.",
      govde: "Bu metnin ana düşüncesi nedir?",
      siklar: [
        "El sanatları daha çok evleri süslemek için yapılır.",
        "Bir deseni beğenmek için onu baştan sona kendimiz yapmalıyız.",
        "Bir el sanatını ustasından görüp denemek öğrenme isteğimizi artırabilir.",
        "Geleneksel el sanatları tek bir denemede öğrenilebilir."
      ],
      dogru: "C",
      cozum: "Kız ebruyu ustasından gördü ve bir adımını denedi. Ardından yeniden gelip kendi desenini hazırlamak istedi."
    },
    {
      no: 5,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: ebruMetni,
      govde: "Metne göre kızın atölyedeki deneyimiyle ilgili hangisi <b>söylenemez</b>?",
      siklar: [
        "Ustanın yaptığı işi yakından izleme fırsatı buldu.",
        "İlk ziyaretinde suya boyaları kendisi damlattı.",
        "Bir sonraki ziyaretinde yapımın yeni bir adımını deneyebilir.",
        "Öğrendiği sanatı ailesinden biriyle paylaşmak istedi."
      ],
      dogru: "B",
      cozum: "İlk ziyarette boyaları usta damlattı, kız ise kâğıdı kaldırdı. Usta, kıza boyaları bir sonraki buluşmada damlatabileceğini söyledi."
    },
    {
      no: 6,
      kazanim: "T.4.3.28.",
      zorluk: "kolay",
      metin: ebruMetni,
      govde: "Usta, kıza neden yer açtı?",
      siklar: [
        "Renklerin suyun üstündeki hareketini görebilmesi için.",
        "Boyaları renklerine göre dizebilmesi için.",
        "Tamamlanan deseni duvara asabilmesi için.",
        "Tekneye su ekleyebilmesi için."
      ],
      dogru: "A",
      cozum: "Usta, kızın suyun üstünde hareket eden renkleri görebilmesi için ona yer açtı."
    },
    {
      no: 7,
      kazanim: "T.4.3.26.",
      zorluk: "kolay",
      metin: ormanMetni,
      resim: "resimler/kirpi-sincap.jpg",
      resimAciklama: "Yağmurlu bir ormanda atkılı kirpiyle sincap, büyük bir mantarın altında çay içiyor.",
      govde: "Metindeki hangi olay hayal ürünüdür?",
      siklar: [
        "Ormana yağmur yağması",
        "Sincabın ağaçların arasından koşması",
        "Mantarın kenarından damlaların düşmesi",
        "Kirpinin sincaba sözle seslenmesi"
      ],
      dogru: "D",
      cozum: "Gerçek hayatta bir kirpi insanlar gibi konuşamaz."
    },
    {
      no: 8,
      kazanim: "T.4.3.20.",
      zorluk: "orta",
      metin: ormanMetni,
      govde: "Hikâyenin geçtiği yer ve zaman sırasıyla hangisidir?",
      siklar: [
        "Orman – yaz",
        "Bahçe – sonbahar",
        "Orman – sonbahar",
        "Bahçe – yaz"
      ],
      dogru: "C",
      cozum: "Yağmur sonbaharda yağıyor. Sincap ise kuru bir yer bulmak için ormandaki ağaçların arasından koşuyor."
    },
    {
      no: 9,
      kazanim: "T.4.3.16.",
      zorluk: "orta",
      metin: ormanMetni,
      govde: "Metnin tamamını en iyi yansıtan başlık hangisidir?",
      siklar: [
        "Mantar Altında Yağmur Molası",
        "Kirpinin Yeni Atkısı",
        "Islak Yapraklarla Dolu Patika",
        "Sincabın Çay Tarifi"
      ],
      dogru: "A",
      cozum: "Kirpiyle sincap yağmur dinene kadar mantarın altında bekliyor. Bu başlık hem bekleme nedenini hem de sığındıkları yeri anlatıyor."
    },
    {
      no: 10,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: "<p>(1) Fırındaki çörekler pamuk gibi yumuşaktı.<br>(2) Bu fırında simit ve poğaça gibi yiyecekler satılır.<br>(3) Bu ekmek ötekinden daha sıcaktı.</p>",
      govde: "Örneklendirme ve benzetme yapılan cümlelerin numaraları sırasıyla hangileridir?",
      siklar: ["1 ve 2", "3 ve 1", "2 ve 1", "2 ve 3"],
      dogru: "C",
      cozum: "İkinci cümle fırındaki yiyeceklere örnek veriyor. Birinci cümle çörekleri pamuğa benzetiyor, üçüncü cümle ise iki ekmeğin sıcaklığını karşılaştırıyor."
    },
    {
      no: 11,
      kazanim: "T.4.3.9.",
      zorluk: "orta",
      govde: "Hangi cümlede aynı sözcük iki ayrı anlamda kullanılmıştır?",
      siklar: [
        "Bu <b>yaz</b> da geçen <b>yaz</b> gibi serin geçti.",
        "Bahçeden topladığımız <b>gül</b> ile vazodaki <b>gül</b> aynı renkteydi.",
        "Dolaptaki <b>çay</b> bitince komşudan biraz <b>çay</b> aldık.",
        "Yukarıdaki <b>çay</b> kıyısında oturup <b>çay</b> içtik."
      ],
      dogru: "D",
      cozum: "İlk “çay” akarsu anlamındadır. İkinci “çay” ise içtiğimiz içeceğin adıdır."
    },
    {
      no: 12,
      kazanim: "T.4.3.8.",
      zorluk: "kolay",
      metin: "<p>Oyunun <b>kuralını</b> ve <b>amacını</b> anlattık.</p>",
      govde: "Koyu yazılan sözcüklerin eş anlamlıları sırasıyla hangileridir?",
      siklar: ["Sınır – sonuç", "Kaide – hedef", "Kaide – neden", "Sınır – hedef"],
      dogru: "B",
      cozum: "“Kural” ile “kaide”, “amaç” ile “hedef” eş anlamlıdır."
    },
    {
      no: 13,
      kazanim: "T.4.3.7.",
      zorluk: "orta",
      govde: "Hangi cümlede koyu yazılan sözcükler zıt anlamlıdır?",
      siklar: [
        "Sepeti ben <b>taşıdım</b>, kardeşim <b>taşımadı</b>.",
        "Sabah hava <b>soğuktu</b>, öğleyin ise <b>sıcaktı</b>.",
        "Salona önce <b>misafirler</b>, ardından öteki <b>konuklar</b> girdi.",
        "Masanın üstünde bir <b>çatal</b> ve bir <b>kaşık</b> vardı."
      ],
      dogru: "B",
      cozum: "Hava için kullanılan “soğuk” ve “sıcak” karşıt durumları anlatır. “Taşımadı” ise “taşıdı” sözcüğünün olumsuzudur."
    },
    {
      no: 14,
      kazanim: "T.4.3.11.",
      zorluk: "kolay",
      metin: "<p>Sepeti kapının önüne koydum. Ben ayakkabımı bağlayana kadar kardeşim sepeti içeri taşımıştı.</p>",
      govde: "Kardeşin sepeti ne kadar çabuk taşıdığını hangi deyim anlatır?",
      siklar: ["Göz açıp kapayıncaya kadar", "Gözden düşmek", "Göz kulak olmak", "Gözünde büyütmek"],
      dogru: "A",
      cozum: "“Göz açıp kapayıncaya kadar” çok kısa bir süreyi anlatır. Sepet, ayakkabı bağlanırken içeri taşınmıştır."
    },
    {
      no: 15,
      kazanim: "T.4.3.10.",
      zorluk: "kolay",
      govde: "Hangi cümlede koyu sözcük terim anlamıyla kullanılmıştır?",
      siklar: [
        "Kuşun <b>kanadı</b> suyla ıslanmıştı.",
        "Küçük bir <b>masa</b> pencerenin yanında duruyordu.",
        "Futbolcu ikinci <b>devrede</b> oyuna girdi.",
        "Çantamdaki <b>şişe</b> yere düştü."
      ],
      dogru: "C",
      cozum: "“Devre” burada futbol maçının iki bölümünden birini anlatan spor terimidir."
    },
    {
      no: 16,
      kazanim: "T.4.4.10.",
      zorluk: "zor",
      metin: "<p>Bursa(1)ya dönerken elma(2) armut ve erik aldın mı(3)</p>",
      govde: "Hangi seçenekte kesme, virgül ve soru işareti doğru kullanılmıştır?",
      siklar: [
        "Bursaya dönerken elma, armut ve erik aldın mı?",
        "Bursa’ya dönerken elma armut ve erik aldın mı?",
        "Bursa’ya dönerken elma, armut ve erik aldın mı.",
        "Bursa’ya dönerken elma, armut ve erik aldın mı?"
      ],
      dogru: "D",
      cozum: "“Bursa’ya”daki ek kesmeyle ayrılır. Art arda sayılan elma ve armutun arasına virgül konur. Cümle soru işaretiyle biter."
    },
    {
      no: 17,
      kazanim: "T.4.3.34.",
      zorluk: "orta",
      gorsel: `<svg viewBox="0 0 360 138" role="img" aria-label="Kitap ayracı tablosu. Yaprak desenli: 6. Kuş desenli: 4. Bulut desenli: 6.">
        <rect x="1" y="1" width="358" height="136" rx="8" fill="#fff" stroke="#cbd5e1"/>
        <path d="M9 2H351Q358 2 358 9V35H2V9Q2 2 9 2Z" fill="#eff6ff"/>
        <path d="M1 35H359M1 69H359M1 103H359M238 1V137" fill="none" stroke="#cbd5e1"/>
        <g font-size="16" fill="#1d4ed8" font-weight="700">
          <text x="17" y="24">Ayraç deseni</text>
          <text x="299" y="24" text-anchor="middle">Sayı</text>
        </g>
        <g font-size="16" fill="#334155">
          <text x="17" y="58">Yaprak</text>
          <text x="17" y="92">Kuş</text>
          <text x="17" y="126">Bulut</text>
          <g text-anchor="middle">
            <text x="299" y="58">6</text>
            <text x="299" y="92">4</text>
            <text x="299" y="126">6</text>
          </g>
        </g>
      </svg>`,
      govde: "Hangi cümle tablodaki bilgilere uyan nesnel bir yargıdır?",
      siklar: [
        "Kuş desenli ayraçlar en güzel olanlardır.",
        "Yaprak ve bulut desenli ayraçların sayısı aynıdır.",
        "Kuş desenli ayraçlar bulut desenlilerden daha çoktur.",
        "Sayısı altı olan tek desen yapraktır."
      ],
      dogru: "B",
      cozum: "Tabloda iki desen için de 6 yazıyor. Sayılarla doğrulayabildiğimiz bu bilgi nesneldir."
    },
    {
      no: 18,
      kazanim: "T.4.3.18.",
      zorluk: "orta",
      gorsel: `<svg viewBox="0 0 360 107" role="img" aria-label="Sözcük kartları. Üst sıra: arı ve arpa. Alt sıra: araç ve arma.">
        <rect x="6" y="5" width="166" height="43" rx="8" fill="#eff6ff" stroke="#cbd5e1"/>
        <rect x="188" y="5" width="166" height="43" rx="8" fill="#dcfce7" stroke="#cbd5e1"/>
        <rect x="6" y="59" width="166" height="43" rx="8" fill="#dcfce7" stroke="#cbd5e1"/>
        <rect x="188" y="59" width="166" height="43" rx="8" fill="#eff6ff" stroke="#cbd5e1"/>
        <g font-size="17" text-anchor="middle" fill="#334155">
          <text x="89" y="32">arı</text>
          <text x="271" y="32">arpa</text>
          <text x="89" y="86">araç</text>
          <text x="271" y="86">arma</text>
        </g>
      </svg>`,
      govde: "Kartlardaki sözcükler sözlük sırasına göre nasıl dizilir?",
      siklar: [
        "Arı – araç – arma – arpa",
        "Araç – arma – arı – arpa",
        "Araç – arı – arma – arpa",
        "Araç – arı – arpa – arma"
      ],
      dogru: "C",
      cozum: "İlk iki harf bütün sözcüklerde aynıdır. Üçüncü harflere bakarız: “a”, “ı”, “m”, “p”."
    },
    {
      no: 19,
      kazanim: "T.4.4.10.",
      zorluk: "kolay",
      govde: "Hangi cümlede “tuz gölü” adı doğru yazılmıştır?",
      siklar: [
        "Geçen yaz tuz gölünü gördük.",
        "Geçen yaz Tuz gölünü gördük.",
        "Geçen yaz tuz Gölü’nü gördük.",
        "Geçen yaz Tuz Gölü’nü gördük."
      ],
      dogru: "D",
      cozum: "Gölün özel adı “Tuz Gölü”dür ve iki sözcük de büyük harfle başlar. Adın sonundaki ek kesme işaretiyle ayrılır."
    },
    {
      no: 20,
      kazanim: "T.4.3.11.",
      zorluk: "zor",
      govde: "Hangi durum “Bir elin nesi var, iki elin sesi var.” atasözüne <b>örnek olmaz</b>?",
      siklar: [
        "İki kardeş aynı masada ayrı ayrı resim yaptı.",
        "Bir çocuk kutuyu açtı, arkadaşı kitapları içine yerleştirdi.",
        "İki komşu, tek başlarına kaldıramadıkları masayı birlikte taşıdı.",
        "Biri dalları topladı, diğeri onları bahçeden çıkardı."
      ],
      dogru: "A",
      cozum: "Atasözü, birlikte çalışmanın işi kolaylaştırdığını söyler. Aynı masada ayrı resimler yapan kardeşler ortak bir iş yapmıyor."
    }
  ];
}
