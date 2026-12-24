// Deneme-3 Türkçe soruları (1-20)
window.DENEME3_SORULAR = window.DENEME3_SORULAR || {};

{
  // Okuma metinleri, sorular tek tek açıldığında da gösterilir.
  const ucurtmaMetni = `
    <p>Cumartesi sabahı Ece, Bora ve Ada çayıra gitti. Yanlarında ince çıtalar, renkli kâğıtlar ve bir yumak ip vardı. Bora çıtaları bağladı. Ada kâğıdı kesti. Ece, evden getirdiği kumaş parçalarını uçurtmanın kuyruğuna bağladı. Bir uçurtma yapmışlardı ama her biri onu ilk önce kendisi uçurmak istiyordu. Sonunda Ece’nin ipi tutmasına karar verdiler.</p>
    <p>Ece koşmaya başlayınca uçurtma biraz yükseldi, sonra bir yana yattı. Ece daha hızlı koşmayı önerdi. Ada ise uçurtmayı yere serip kuyruğuna baktı. Kumaş parçalarının çoğu bir yana toplanmıştı. Ada parçaları iki yana eşit dağıttı. Bu kez Bora uçurtmayı kaldırdı, Ece ipi tuttu. Ada da ipin rahatça açılması için yumağı çözdü.</p>
    <p>Uçurtma çayırın üstünde yükselirken üçü de sevinçle bağırdı. Bir süre sonra Ece ipi Ada’ya verdi. Bora, sırası gelene kadar yere düşen kâğıt parçalarını topladı. Eve dönerlerken Ece ipi kimin önce tuttuğunu hatırlamaya çalıştı. Aklına ilk gelen, üçünün aynı anda attığı sevinç çığlığı oldu.</p>`;

  const ustaMetni = `
    <p>Emre, öğleye doğru avluya girdiğinde taş ustası yerdeki bir taşı yontuyordu. Avlunun arkasında kubbeli yapının ahşap iskelesi görünüyordu. Usta, yeni taşla kapının üzerindeki kırık taşı değiştirecekti. Emre, ustanın yanına oturdu. Kırık taşın üzerindeki yaprak desenini çizdi ve çizdiği kâğıdı ona uzattı.</p>
    <p>Usta, yaprağın uçlarından birini eksik görünce kâğıdı Emre’ye geri verdi. “Sağdaki yaprakla soldakini yan yana incele,” dedi. Emre, taşın sağlam kalan yanına bakınca çizgisini nerede bitirmesi gerektiğini anladı. Bu kez iki yaprağı da çizdi. Usta çizimi taşın üzerine koydu ve çalışmaya devam etti. Bir süre sonra çekiç sesleri kesildi. Emre, ustanın işini bitirdiğini sandı. Oysa usta taşı yavaşça çevirip gün ışığında yeniden inceliyordu.</p>
    <p>Taş kapının üzerine yerleştirildiğinde Emre avlunun karşısına geçti. Yeni yaprakları eskilerden ayırmak için dikkatle bakması gerekti. Ertesi gün ustaya kendi elinden çıkmış küçük bir yaprak çizimi getirdi. Bu defa kâğıdı uzatmadan önce her çizgiyi tek tek gözden geçirdi.</p>`;

  const koyMetni = `
    <p>Köyde kış akşamları bir evde toplanıp masal anlatılırdı. O akşam sıra Salih’in evindeydi. Ancak masal anlatan komşu, kar yüzünden köye dönememişti. Salih sobanın başına oturdu. Kimsenin gelmeyeceğini düşünerek minderleri dolaba kaldırdı.</p>
    <p>Gece kapı çalınınca Salih şaşırdı. Kapıda iki komşusu vardı. Birlikte küçük bir sandık taşıyorlardı. İçeri girince sandığı sobanın yanına bıraktılar. İçinden eski bir tahta kaşık, bir mendil ve ucu çatlamış bir tarak çıktı. Komşulardan biri kaşığı kaldırdı. Küçükken tahta kaşığı davul tokmağı gibi kullanıp bütün evi nasıl ayağa kaldırdığını anlattı. Öteki komşu, mendili gösterip onunla başlayan bir okul anısını paylaştı. Salih de tarağı alıp bir çobanın başından geçenleri uydurdu.</p>
    <p>Ertesi hafta sıra başka bir evdeydi. Salih sandığı oraya götürürken içine kendi çocukluğundan kalma bir düğme koydu. Sandığı açan çocuğa düğmeyi uzatıp gülümsedi. “Bu akşam ilk hikâyeyi sen anlatmak ister misin?” diye sordu.</p>`;

  window.DENEME3_SORULAR.turkce = [
    {
      no: 1,
      kazanim: "T.4.3.16.",
      zorluk: "kolay",
      metin: ucurtmaMetni,
      resim: "resimler/ucurtma.jpg",
      govde: "Bu metnin konusu aşağıdakilerden hangisidir?",
      siklar: [
        "Çayırda oyun oynayan çocukların çevreyi temizlemesi",
        "Üç arkadaşın uçurtma yarışı için hazırlanması",
        "Üç arkadaşın birlikte uçurtma yapıp uçurması",
        "Bir çocuğun arkadaşlarına uçurtma yapmayı öğretmesi"
      ],
      dogru: "C",
      cozum: "Metin, üç arkadaşın uçurtmayı yapmasını ve birlikte uçurmasını anlatıyor. Kâğıtların toplanması olayın küçük bir parçasıdır."
    },
    {
      no: 2,
      kazanim: "T.4.3.18.",
      zorluk: "orta",
      metin: ucurtmaMetni,
      govde: "Ada, uçurtmanın kuyruğundaki kumaş parçalarını neden yeniden düzenledi?",
      siklar: [
        "Kumaş parçaları kuyruğun bir yanında toplanmıştı.",
        "Ece daha hızlı koşmak için kuyruğun kısaltılmasını istemişti.",
        "Kuyruktaki parçalar uçurtma ipinin yumağa dolanmasına yol açmıştı.",
        "Kuyruktaki parçaların bir bölümü uçurtma yükselirken düşmüştü."
      ],
      dogru: "A",
      cozum: "Uçurtma bir yana yatınca Ada, kumaş parçalarının bir yanda toplandığını fark etti. Bu yüzden onları iki yana eşit dağıttı."
    },
    {
      no: 3,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: ucurtmaMetni,
      govde: "Ece’nin düşüncesinin gün içinde nasıl değiştiğini hangi seçenek en iyi anlatır?",
      siklar: [
        "Başta arkadaşlarının yardımını bekledi, sonunda uçurtmayı tek başına uçurmak istedi.",
        "Başta uçurtmanın yükselmesini önemsedi, sonunda kâğıtları toplamayı daha önemli buldu.",
        "Başta uçurtmayı uçurmaktan korktu, sonunda arkadaşlarının yardımıyla bu korkuyu yendi.",
        "Başta ipi ilk tutmayı önemsedi, sonunda birlikte yaşadıkları sevinci daha çok hatırladı."
      ],
      dogru: "D",
      cozum: "Ece başta uçurtmayı ilk uçurmak isteyenlerden biriydi. Eve dönerken aklına önce üçünün birlikte sevindiği an geldi."
    },
    {
      no: 4,
      kazanim: "T.4.3.21.",
      zorluk: "orta",
      metin: ustaMetni,
      resim: "resimler/mimar-usta.jpg",
      govde: "Aşağıdaki başlıklardan hangisi metnin bütününe en uygundur?",
      siklar: [
        "İskelenin Kuruluşu",
        "Taştaki Yaprağın İzinde",
        "Çekicin Sesi",
        "Avluda Öğle Vakti"
      ],
      dogru: "B",
      cozum: "Emre yaprak desenini inceliyor, usta aynı deseni yeni taşa işliyor. Yaprak deseni metnin başından sonuna kadar önemli."
    },
    {
      no: 5,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: ustaMetni,
      govde: "Emre’nin son paragraftaki davranışı, ustanın hangi özelliğini örnek aldığını gösterir?",
      siklar: [
        "İşini bitirdiğine karar vermeden önce ayrıntıları dikkatle inceler.",
        "Çalışmaya başlamadan önce elindeki bütün araçları sıraya dizer.",
        "Zorlandığı işlerde başkasının çizdiği örneği aynen kullanır.",
        "İşine karar verirken çevresindekilerden onay alır."
      ],
      dogru: "A",
      cozum: "Usta, taşın yontulması bitmiş gibi görünse de onu gün ışığında yeniden inceledi. Emre de ertesi gün çizimini vermeden önce bütün çizgileri kontrol etti."
    },
    {
      no: 6,
      kazanim: "T.4.3.18.",
      zorluk: "kolay",
      metin: ustaMetni,
      govde: "Emre, yaprak desenini çizmek için nereye baktı?",
      siklar: [
        "Avludaki bir ağaca",
        "Ahşap iskelenin çıtalarına",
        "Ustanın hazırladığı bir deftere",
        "Kapının üzerindeki kırık taşa"
      ],
      dogru: "D",
      cozum: "Emre, kapının üzerindeki kırık taşta gördüğü yaprak desenini kâğıda çizdi."
    },
    {
      no: 7,
      kazanim: "T.4.3.17.",
      zorluk: "orta",
      metin: koyMetni,
      resim: "resimler/koy-evi-gece.jpg",
      govde: "Bu metnin ana fikri aşağıdakilerden hangisidir?",
      siklar: [
        "Eski eşyaları uzun süre saklamak için onları özenle korumalıyız.",
        "Bir masalı ilgi çekici kılmak için onu her seferinde aynı biçimde anlatmalıyız.",
        "Bir geleneği yaşatmak için birlikte yeni yollar bulabiliriz.",
        "Eski anıları anlatmak için özel günleri beklemeliyiz."
      ],
      dogru: "C",
      cozum: "Masalcı gelmeyince komşular sandıktaki eşyalarla yeni hikâyeler anlattı. Salih de bu yolu kullanıp geleneği ertesi hafta sürdürdü."
    },
    {
      no: 8,
      kazanim: "T.4.3.20.",
      zorluk: "zor",
      metin: koyMetni,
      gorsel: `<svg viewBox="0 0 480 104" role="img" aria-label="Hikâye şeması. Kahraman: Salih. Yer: boş. Zaman: boş. Olay: Komşular sandıkla gelir.">
        <path d="M8 8H118V96H8Z M126 8H228V96H126Z M236 8H338V96H236Z M346 8H472V96H346Z" fill="#eff6ff" stroke="#cbd5e1"/>
        <g text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">
          <text x="63" y="35">Kahraman</text>
          <text x="177" y="35">Yer</text>
          <text x="287" y="35">Zaman</text>
          <text x="409" y="35">Olay</text>
        </g>
        <g text-anchor="middle" font-size="17" fill="#334155">
          <text x="63" y="68">Salih</text>
          <text x="177" y="68">?</text>
          <text x="287" y="68">?</text>
          <text x="409" y="62">Komşular</text>
          <text x="409" y="83">sandıkla gelir.</text>
        </g>
      </svg>`,
      govde: "Şema, komşuların sandıkla geldiği olayı gösteriyor. Boş kutulara sırasıyla ne yazılmalıdır?",
      siklar: [
        "Masalcının evi – O gece",
        "Salih’in evi – O gece",
        "Salih’in evi – Ertesi hafta",
        "Masalcının evi – Ertesi hafta"
      ],
      dogru: "B",
      cozum: "Kapı o gece Salih’in evinde çalındı ve komşular sandığı içeri getirdi. Sandık başka bir eve ancak ertesi hafta götürüldü."
    },
    {
      no: 9,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: koyMetni,
      govde: "Salih, düğmeyi sandığa koyup çocuğa uzatırken ne yapmayı amaçlamış olabilir?",
      siklar: [
        "Köydeki her evin sandığa aynı eşyayı koymasını sağlamak",
        "Çocuğa kendi çocukluk anılarını olduğu gibi anlattırmak",
        "Komşuların sandığa koyduğu eşyaları sahiplerine geri vermek",
        "Çocuğun bir eşyadan yola çıkarak hikâye anlatmasına fırsat vermek"
      ],
      dogru: "D",
      cozum: "Önceki buluşmada herkes sandıktan çıkan bir eşyayla ilgili bir hikâye anlattı. Salih de düğmeyi verip çocuğa ilk hikâyeyi anlatmayı teklif etti."
    },
    {
      no: 10,
      kazanim: "T.4.3.8.",
      zorluk: "orta",
      metin: "<p>Defne soruma <b>yanıt</b> verdi. Sonra birlikte <b>uzun</b> bir yoldan parka gittik.</p>",
      govde: "İlk koyu sözcük eş anlamlısıyla, ikinci koyu sözcük zıt anlamlısıyla değiştirilecek. Bu sözcükler sırasıyla hangileridir?",
      siklar: ["Soru – kısa", "Cevap – kısa", "Cevap – uzak", "Çözüm – geniş"],
      dogru: "B",
      cozum: "“Yanıt” ile “cevap” aynı anlama gelir. “Uzun” yolun karşıtı “kısa” yoldur."
    },
    {
      no: 11,
      kazanim: "T.4.3.9.",
      zorluk: "kolay",
      metin: "<p><b>Yaz</b> gelince köye gideriz.</p>",
      govde: "Hangi cümlede <b>yaz</b> sözcüğü yukarıdaki cümledekinden farklı bir anlamda kullanılmıştır?",
      siklar: [
        "Gördüğün kuşların adını defterine <b>yaz</b>.",
        "Bu <b>yaz</b> kuzenim de bizimle kalacak.",
        "Burada <b>yaz</b> akşamları serin geçer.",
        "Her <b>yaz</b> bahçedeki dutları toplarız."
      ],
      dogru: "A",
      cozum: "“Defterine yaz.” cümlesinde “yaz”, yazma işini bildirir. Öteki cümlelerde bir mevsimin adıdır."
    },
    {
      no: 12,
      kazanim: "T.4.3.10.",
      zorluk: "orta",
      metin: "<p>(1) <b>Ağır</b> kutuyu ikimiz taşıdık.<br>(2) Arkadaşına <b>ağır</b> sözler söyleyince onu üzdü.<br>(3) Kutuyu <b>ince</b> bir iple bağladık.<br>(4) Arkadaşına yer ayırmak çok <b>ince</b> bir davranıştı.</p>",
      govde: "Hangi iki cümlede koyu yazılan sözcük mecaz anlamda kullanılmıştır?",
      siklar: ["1 ve 2", "1 ve 3", "2 ve 4", "3 ve 4"],
      dogru: "C",
      cozum: "İkinci cümlede “ağır”, sözlerin kırıcı olduğunu anlatır. Dördüncü cümlede “ince”, düşünceli bir davranışı anlatır."
    },
    {
      no: 13,
      kazanim: "T.4.3.11.",
      zorluk: "zor",
      metin: "<p>Sınıf kitaplığına yeni kitaplar gelince İpek’in <b>etekleri zil çaldı</b>. Kitapları raflara yetiştirmek zor görünüyordu. Çocuklardan biri kitapları ayırdı, öteki rafları sildi, İpek de kitapları dizdi. İşi düşündüklerinden önce bitirdiler.</p>",
      govde: "İpek’in duygusu ve çocukların işi erken bitirmesine uygun atasözü hangi seçenekte birlikte verilmiştir?",
      siklar: [
        "Çok sevindi. “Damlaya damlaya göl olur.”",
        "Çok şaşırdı. “Bir elin nesi var, iki elin sesi var.”",
        "Çok telaşlandı. “Acele işe şeytan karışır.”",
        "Çok sevindi. “Bir elin nesi var, iki elin sesi var.”"
      ],
      dogru: "D",
      cozum: "“Etekleri zil çalmak” çok sevinmek demektir. Çocukların işi paylaşarak erken bitirmesi, birlikte çalışmanın yararını anlatan atasözüne uyar."
    },
    {
      no: 14,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      gorsel: `<svg viewBox="0 0 460 178" role="img" aria-label="Cümle kartları. Birinci: Bayrak rüzgârda bir dalga gibi kıvrıldı. İkinci: Bu bayrağın rengi ötekinden daha koyu. Üçüncü: Rüzgâr esince bayrak havalandı. Dördüncü: Görevli yeni bayrağı sabah astı.">
        <path d="M8 8H452V46H8Z M8 50H452V88H8Z M8 92H452V130H8Z M8 134H452V172H8Z" fill="#eff6ff" stroke="#cbd5e1"/>
        <g font-size="18" font-weight="700" fill="#1d4ed8" text-anchor="middle">
          <text x="28" y="33">1</text>
          <text x="28" y="75">2</text>
          <text x="28" y="117">3</text>
          <text x="28" y="159">4</text>
        </g>
        <g font-size="18" fill="#334155">
          <text x="52" y="33">Bayrak rüzgârda bir dalga gibi kıvrıldı.</text>
          <text x="52" y="75">Bu bayrağın rengi ötekinden daha koyu.</text>
          <text x="52" y="117">Rüzgâr esince bayrak havalandı.</text>
          <text x="52" y="159">Görevli yeni bayrağı sabah astı.</text>
        </g>
      </svg>`,
      govde: "Benzetme ve karşılaştırma yapılan cümleler sırasıyla hangi kartlardadır?",
      siklar: ["1 ve 3", "2 ve 1", "1 ve 2", "3 ve 4"],
      dogru: "C",
      cozum: "Birinci kartta bayrak dalgaya benzetiliyor. İkinci kartta iki bayrağın rengi karşılaştırılıyor."
    },
    {
      no: 15,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: "<p>Gece yağmur yağdı. Bahçedeki minderler ıslandı. Bu yüzden minderleri içeri taşıdık.</p>",
      govde: "Son iki cümlede verilen sebep ve sonuç hangi seçenekte doğru sırayla yazılmıştır?",
      siklar: [
        "Yağmurun yağması – Minderlerin ıslanması",
        "Minderlerin ıslanması – Minderlerin içeri taşınması",
        "Minderlerin içeri taşınması – Minderlerin ıslanması",
        "Yağmurun yağması – Minderlerin bahçeye çıkarılması"
      ],
      dogru: "B",
      cozum: "Son iki cümleye göre minderlerin ıslanması sebeptir. Minderlerin içeri taşınması ise bunun sonucudur."
    },
    {
      no: 16,
      kazanim: "T.4.3.28.",
      zorluk: "kolay",
      govde: "Ece, Millî Mücadele konulu sergiyi gezdi. Hangi cümlesinde bir duygusunu değil, bir düşüncesini dile getiriyor?",
      siklar: [
        "Serginin kapısında beklerken çok heyecanlandım.",
        "Eski fotoğrafları görmek beni duygulandırdı.",
        "Gezimiz bitince sergiden ayrıldığıma üzüldüm.",
        "Eski fotoğraflar geçmişi anlamamıza yardım eder."
      ],
      dogru: "D",
      cozum: "Ece son cümlede eski fotoğrafların ne işe yaradığına ilişkin düşüncesini söylüyor. Diğer cümlelerde hissettiklerini anlatıyor."
    },
    {
      no: 17,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      govde: "23 Nisan panosu için hazırlanan aşağıdaki cümlelerden hangisi <b>nesnel</b> bir yargı bildirir?",
      siklar: [
        "Türkiye Büyük Millet Meclisi 23 Nisan 1920’de açıldı.",
        "23 Nisan, nisan ayının en neşeli günüdür.",
        "Törenlerin en güzel bölümü, çocukların şiir okumasıdır.",
        "Bayram için en uygun süsleme renkli kâğıtlarla yapılır."
      ],
      dogru: "A",
      cozum: "Meclisin açılış tarihi kayıtlarla doğrulanabilir. Öteki cümleler kişiden kişiye değişebilecek yargılardır."
    },
    {
      no: 18,
      kazanim: "T.4.3.12.",
      zorluk: "zor",
      gorsel: `<svg viewBox="0 0 360 72" role="img" aria-label="Soldan sağa sözcük kartları: sarma, sarı, sar, sargı.">
        <path d="M6 12H88V60H6Z M94 12H176V60H94Z M182 12H264V60H182Z M270 12H352V60H270Z" fill="#eff6ff" stroke="#cbd5e1"/>
        <g font-size="21" fill="#1d4ed8" text-anchor="middle">
          <text x="47" y="44">sarma</text>
          <text x="135" y="44">sarı</text>
          <text x="223" y="44">sar</text>
          <text x="311" y="44">sargı</text>
        </g>
      </svg>`,
      govde: "Kartlardaki sözcükler sözlük sırasına dizilirse <b>sarı</b> sözcüğünün hemen önünde ve hemen arkasında sırasıyla hangi sözcükler yer alır?",
      siklar: ["sar – sargı", "sargı – sarma", "sarma – sargı", "sar – sarma"],
      dogru: "B",
      cozum: "“Sar”, öteki sözcüklerin başında yer aldığı için ilk sıradadır. Kalan sözcükleri dördüncü harflerine göre dizince sıra “sargı”, “sarı”, “sarma” olur."
    },
    {
      no: 19,
      kazanim: "T.4.4.18.",
      zorluk: "orta",
      govde: "Aşağıdaki cümlelerin hangisinde koyu yazılan bölümün yazımı yanlıştır?",
      siklar: [
        "Bu hafta <b>da</b> kütüphaneye gideceğiz.",
        "Çantam<b>da</b> yedek bir kalem var.",
        "Küçük kardeşim<b>de</b> bizimle gelecek.",
        "Bahçe<b>de</b> okul gezisi için toplandık."
      ],
      dogru: "C",
      cozum: "Küçük kardeş de gruba katılacak. Buradaki “de” ayrı yazılır. Doğru yazım “Küçük kardeşim de bizimle gelecek.” biçimindedir."
    },
    {
      no: 20,
      kazanim: "T.4.4.10.",
      zorluk: "zor",
      govde: "Elif, Duru’ya seslenerek Arda’nın ne zaman döneceğini soruyor. Ardından masadaki eşyaları sayıyor. Elif’in sözleri hangi seçenekte doğru yazılmıştır?",
      siklar: [
        "Duru, Arda Ankara’dan ne zaman dönecek? Masada kitap, kalem ve defter var.",
        "Duru Arda Ankara’dan ne zaman dönecek? Masada kitap, kalem ve defter var.",
        "Duru, Arda ankaradan ne zaman dönecek? Masada kitap, kalem ve defter var.",
        "Duru, Arda Ankara’dan ne zaman dönecek. Masada kitap, kalem ve defter var?"
      ],
      dogru: "A",
      cozum: "Seslenilen kişinin adından sonra virgül, sorunun sonuna soru işareti konur. “Ankara” büyük harfle başlar ve gelen ek kesme işaretiyle ayrılır. Son cümle noktayla biter."
    }
  ];
}
