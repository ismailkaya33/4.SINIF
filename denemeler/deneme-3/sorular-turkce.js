// Deneme-3 Türkçe soruları (1-20)
window.DENEME3_SORULAR = window.DENEME3_SORULAR || {};

{
  const bahceMetni = `
    <p>Nil, Baran ve Sarp, apartmanlarının bahçesinde domates ve biber yetiştiriyordu. Komşuları Sevim Hanım, çocuklara damla sulama hortumunu getirdi. Çocuklar hortumu fidelerin dibinden geçirdi. Sevim Hanım musluğu açınca küçük deliklerden toprağa su damlamaya başladı. Nil, hortum yola taşmasın diye onu küçük çubuklarla tuttu.</p>
    <p>Bir süre sonra Sarp, biberlerin dibindeki toprağın kuru kaldığını fark etti. Domateslerin olduğu <b>sıra</b> ise baştan sona ıslanmıştı. Baran hortumu izleyince iki sebze arasındaki dönüşte hortumun katlandığını gördü. Son biber fidesinden sonra hâlâ bir karış hortum kalmıştı. Çocuklar çubuklardan birini biraz dışarı alıp dönüşü genişletti. Hortumu kesmelerine gerek kalmadı.</p>
    <p>Nil, sulamanın bittiğini sanıp musluğa yöneldi. Sarp ona bir biber fidesinin dibini gösterdi. Orada yeni bir damla toprağa düşüyordu. Biraz daha beklediler. Musluğu kapatmadan önce Sarp bu kez ilk fidenin dibine değil, hortumun sonundaki biberin dibine baktı.</p>`;

  const trenMetni = `
    <p>İdil, babasıyla Ankara’dan Eskişehir’e hızlı trenle gidiyordu. Pencere kenarındaki koltuğa oturmuştu. Tren kentten uzaklaşınca binaların yerini sarı otlarla kaplı düzlükler aldı. Uzakta rüzgâr türbinleri dönüyordu. Yolun yanındaki direkler camın önünden hızla geçerken türbinler daha uzun süre görünüyordu. İdil, birkaç türbini tek karede çekmek için tabletini çantasından çıkardı.</p>
    <p>İlk fotoğraf bulanık çıktı. Fotoğrafta türbinlerle birlikte koltuğunun açık renkli başlığı da vardı. İdil tableti cama yaklaştırıp hafifçe çevirdi. Başlık görüntüden kayboldu. Bu kez bir direk tam türbinlerin önünden geçti. İdil ikinci fotoğrafı hemen çekmek yerine biraz bekledi. Direk geçince yan yana duran üç türbinin fotoğrafını çekti. Babası da onunla birlikte dışarıyı <b>izledi</b>.</p>
    <p>İdil, akşam kuzeniyle görüntülü konuşurken önce bulanık denemesini, ardından üç türbinli fotoğrafı gösterdi. Kuzeni ikinci karede niçin koltuk başlığının görünmediğini sordu. İdil açıklamaya girişti ama sonra tableti alıp evin penceresine doğru yürüdü. Kuzenine “Ekrandaki pencereyi görebiliyor musun?” diye sordu.</p>`;

  const senlikMetni = `
    <p>Okulun bilim şenliğinde Ceren ile Mert, atık malzemelerden yaptıkları küçük robotu gösteriyordu. Robotun gövdesi boş bir süt kutusuydu. Tekerleklerini plastik kapaklardan yapmışlardı. Robot hareket edince öğrencilerin gözleri masaya <b>kilitlendi</b>. Ceren masaya düz bir karton şerit koydu. Şeridin ucunda, daha önce bir parçayı tutturmak için kullandıkları bandın ucu havaya kalkmıştı.</p>
    <p>İlk denemede robot şerit boyunca ilerledi ama sona yaklaşınca ön tekerleklerinden biri bandın altında kaldı. Mert robotu kaldırmadan önce Ceren telefonuyla yakından bir fotoğraf çekti. Sonra Mert bandı söktü. Aynı robotu, aynı şeritte yeniden çalıştırdılar. Bu defa robot kartonun sonuna kadar gitti. Arka sıradaki öğrenciler neyi değiştirdiklerini sorunca Ceren fotoğrafı onlara gösterdi.</p>
    <p>Öğle arasında iki çocuk, robotun yapımını anlatan panoya fotoğrafın bir çıktısını ekledi. Mert fotoğrafın yanına küçük bir ok çizdi. Ok, havaya kalkmış bandın ucunu gösteriyordu. Bir sonraki gösteride masaya önce panoyu, sonra robotu getirdiler.</p>`;

  window.DENEME3_SORULAR.turkce = [
    {
      no: 1,
      kazanim: "T.4.3.18.",
      zorluk: "kolay",
      metin: bahceMetni,
      resim: "resimler/mahalle-bahcesi.jpg",
      resimAciklama: "Üç çocuk ve bir yetişkin apartman bahçesinde fidelerle ve damla sulama hortumuyla ilgileniyor.",
      govde: "Çocuklar hortumu neden küçük çubuklarla tuttu?",
      siklar: [
        "Fideler birbirine değmesin diye.",
        "Hortum yola taşmasın diye.",
        "Su daha hızlı aksın diye.",
        "Hortumun delikleri açık kalsın diye."
      ],
      dogru: "B",
      cozum: "Nil, hortumun yola taşmasını önlemek için çubukları kullandı."
    },
    {
      no: 2,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: bahceMetni,
      resim: "resimler/mahalle-bahcesi.jpg",
      resimAciklama: "Üç çocuk ve bir yetişkin apartman bahçesinde fidelerle ve damla sulama hortumuyla ilgileniyor.",
      govde: "Çocuklar hortumu kesmeden dönüşü nasıl genişletebildi?",
      siklar: [
        "Musluğu açınca hortum uzadı.",
        "İlk fideleri daha içeri aldılar.",
        "Domateslere giden suyu kestiler.",
        "Hortumun boşta kalan kısmını kullandılar."
      ],
      dogru: "D",
      cozum: "Son fideden sonra bir karış hortum boşta kalmıştı. Çubuğu dışarı alınca bu pay sayesinde hortum daha geniş dönebildi."
    },
    {
      no: 3,
      kazanim: "T.4.3.12.",
      zorluk: "orta",
      metin: bahceMetni,
      resim: "resimler/mahalle-bahcesi.jpg",
      resimAciklama: "Üç çocuk ve bir yetişkin apartman bahçesinde fidelerle ve damla sulama hortumuyla ilgileniyor.",
      govde: "Metindeki <b>sıra</b> sözcüğü hangi cümlede aynı anlamda kullanılmıştır?",
      siklar: [
        "Parkın girişinde bir <b>sıra</b> çınar ağacı vardı.",
        "Yüzme yarışında <b>sıra</b> bize geldi.",
        "Deniz, sınıfta yeni bir <b>sıra</b> aradı.",
        "Nöbette bu hafta <b>sıra</b> bizim takımda."
      ],
      dogru: "A",
      cozum: "Metindeki domatesler bir çizgi boyunca dizilmiştir. Parkın girişindeki çınarlar da böyle dizilmiştir."
    },
    {
      no: 4,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: bahceMetni,
      resim: "resimler/mahalle-bahcesi.jpg",
      resimAciklama: "Üç çocuk ve bir yetişkin apartman bahçesinde fidelerle ve damla sulama hortumuyla ilgileniyor.",
      govde: "Sarp, musluk kapanmadan önce neden özellikle hortumun sonundaki toprağa baktı?",
      siklar: [
        "Dönüşteki çubuğun yerinden oynayıp oynamadığını görmek için.",
        "Hangi sebzenin daha çok su istediğini anlamak için.",
        "Suyun en uçtaki fideye kadar ulaştığını görmek için.",
        "Hortumun ucunda ne kadar pay kaldığını ölçmek için."
      ],
      dogru: "C",
      cozum: "Hortum katlandığında domatesler sulanmış ama biberler kuru kalmıştı. Sarp, dönüş düzeltilince suyun son fideye kadar gidip gitmediğini kontrol etti."
    },
    {
      no: 5,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: trenMetni,
      resim: "resimler/hizli-tren.jpg",
      resimAciklama: "Bir kız ve babası hızlı trenin penceresinden bozkıra ve rüzgâr türbinlerine bakıyor.",
      govde: "İdil, kuzeninin sorusundan sonra evin penceresine giderek ne yapmayı düşünmüş olabilir?",
      siklar: [
        "Evden görünen direkleri saymak.",
        "Tableti cama nasıl tuttuğunu göstermek.",
        "İlk fotoğrafı daha aydınlıkta incelemek.",
        "Kuzenine dışarıdaki manzarayı göstermek."
      ],
      dogru: "B",
      cozum: "Trende tableti cama yaklaştırıp çevirince koltuk başlığı görüntüden çıkmıştı. İdil, kuzeninin sorusunu evin penceresinde aynı hareketi göstererek yanıtlamak istemiş olabilir."
    },
    {
      no: 6,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: trenMetni,
      resim: "resimler/hizli-tren.jpg",
      resimAciklama: "Bir kız ve babası hızlı trenin penceresinden bozkıra ve rüzgâr türbinlerine bakıyor.",
      govde: "İdil’in pencereden gördükleriyle ilgili hangi karşılaştırma metne uyar?",
      siklar: [
        "Türbinler, direklerden daha uzun süre göründü.",
        "Direklerin sayısı, türbinlerin sayısından azdı.",
        "Türbinler, direklere göre trene daha yakındı.",
        "Direkler, türbinlere göre daha uzundu."
      ],
      dogru: "A",
      cozum: "Direkler pencerenin önünden hızla geçti. Türbinler ise daha uzun süre görünür kaldı."
    },
    {
      no: 7,
      kazanim: "T.4.3.8.",
      zorluk: "kolay",
      metin: trenMetni,
      resim: "resimler/hizli-tren.jpg",
      resimAciklama: "Bir kız ve babası hızlı trenin penceresinden bozkıra ve rüzgâr türbinlerine bakıyor.",
      govde: "Metinde koyu yazılan <b>izledi</b> sözcüğünün yerine hangisi yazılırsa cümlenin anlamı değişmez?",
      siklar: ["İnceledi", "Dinledi", "Gösterdi", "Seyretti"],
      dogru: "D",
      cozum: "Burada “izledi” ile “seyretti” aynı anlamdadır. İkisi de pencereden görünene bir süre bakmayı anlatır."
    },
    {
      no: 8,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: senlikMetni,
      govde: "Robotun takılmasının nedeninin karton olmadığını hangi iki bilgi birlikte gösterir?",
      siklar: [
        "Karton şeritte ilerlemesi ve tekerleklerinin kapaklardan yapılması.",
        "Şeridin ucunda durması ve gövdesinin süt kutusundan yapılması.",
        "İlk denemede takılması ve bant sökülünce aynı kartonda yolu tamamlaması.",
        "Bandın daha önce parça tutturmak için kullanılması ve robotun şeritte ilerlemesi."
      ],
      dogru: "C",
      cozum: "İki denemede de aynı karton kullanıldı. Bant çıkarılınca robot yolu tamamladığı için takılmasına kartonun değil, bandın yol açtığı anlaşılır."
    },
    {
      no: 9,
      kazanim: "T.4.3.28.",
      zorluk: "zor",
      metin: senlikMetni,
      govde: "Çocuklar panoya oklu fotoğrafı ekleyerek yeni gelenlerin hangi sorusunu yanıtlamak istemiş olabilir?",
      siklar: [
        "Tekerleğin yolunu ne kesmişti?",
        "Karton şerit masaya nasıl yapıştırıldı?",
        "Robotu yapmak kaç gün sürdü?",
        "Karton şerit niçin bu kadar uzundu?"
      ],
      dogru: "A",
      cozum: "Önceki gösteride öğrenciler neyin değiştiğini sormuştu. Ok, tekerleğin takıldığı kalkık bant ucunu gösterdiği için yeni gelenler robotun niçin durduğunu fotoğraftan anlayabilir."
    },
    {
      no: 10,
      kazanim: "T.4.3.10.",
      zorluk: "orta",
      metin: senlikMetni,
      resim: "resimler/bilim-senligi.jpg",
      resimAciklama: "İki çocuk bilim şenliğinde atık malzemelerden yaptıkları küçük robotu öğrencilere gösteriyor.",
      govde: "“Öğrencilerin gözleri masaya <b>kilitlendi</b>.” cümlesinde koyu sözcük öğrencilerin ne yaptığını anlatıyor?",
      siklar: [
        "Masanın önünü kapattılar.",
        "Dikkatle masaya baktılar.",
        "Masayı gözden kaybettiler.",
        "Birbirlerine bakıp beklediler."
      ],
      dogru: "B",
      cozum: "Robot hareket edince öğrenciler gözlerini masadan ayırmadı. “Kilitlendi” sözcüğü burada dikkatle bakmayı anlatır."
    },
    {
      no: 11,
      kazanim: "T.4.3.18.",
      zorluk: "zor",
      gorsel: `<table role="img" aria-label="Sözcük kartları. 1: bilek. 2: bilgi. 3: bilet. 4: bil. 5: bitki." style="border-collapse:collapse;font-size:1rem;color:#334155">
        <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">Kart</th><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">Sözcük</th></tr></thead>
        <tbody>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">1</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">bilek</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">2</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">bilgi</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">3</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">bilet</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">4</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">bil</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">5</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">bitki</td></tr>
        </tbody>
      </table>`,
      govde: "Kartlar sözlük sırasına diziliyor. <b>Bilezik</b> yazılı yeni kart sıralamayı bozmadan hangi iki kartın arasına konabilir?",
      siklar: ["1 ile 3", "4 ile 1", "2 ile 5", "3 ile 2"],
      dogru: "D",
      cozum: "“Bilezik”, “bilet”ten sonra gelir çünkü “z”, “t”den sonradır. “Bilgi”den önce gelir çünkü dördüncü harf olan “e”, “g”den öncedir."
    },
    {
      no: 12,
      kazanim: "T.4.3.18.",
      zorluk: "kolay",
      govde: "Hangi cümlede koyu yazılan sözcüğün yazımı yanlıştır?",
      siklar: [
        "Tabletimin <b>şarjı</b> bitmek üzere.",
        "Bilim merkezinde bir <b>sürpriz</b> bizi bekliyor.",
        "Görevli mikrofon yerine <b>hopörlör</b> getirdi.",
        "Antrenmandan sonra <b>eşofmanımı</b> çantama koydum."
      ],
      dogru: "C",
      cozum: "Sözcüğün doğru yazılışı “hoparlör”dür."
    },
    {
      no: 13,
      kazanim: "T.4.3.12.",
      zorluk: "orta",
      gorsel: `<table role="img" aria-label="Tamamlanacak cümleler. 1: Spor salonunun girişi dar, koridoru ise boşluk. 2: Pencere açık, salonun kapısı ise boşluk." style="border-collapse:collapse;font-size:1rem;color:#334155">
        <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">No</th><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">Cümle</th></tr></thead>
        <tbody>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">1</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Spor salonunun girişi <b>dar</b>, koridoru ise …</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">2</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Pencere <b>açık</b>, salonun kapısı ise …</td></tr>
        </tbody>
      </table>`,
      govde: "Boşluklar, aynı satırdaki koyu sözcüğün zıt anlamlısıyla doldurulacak. Sırasıyla hangi sözcükler yazılmalıdır?",
      siklar: ["Geniş – kilitli", "Geniş – kapalı", "Uzun – kapalı", "Uzun – kilitli"],
      dogru: "B",
      cozum: "Girişin darlığının karşıtı genişliktir. Pencere için kullanılan “açık” sözcüğünün karşıtı ise “kapalı”dır."
    },
    {
      no: 14,
      kazanim: "T.4.3.9.",
      zorluk: "orta",
      resim: "resimler/yuzme-havuzu.jpg",
      resimAciklama: "Bone ve yüzücü gözlüğü takan bir kız kapalı havuzda yüzüyor.",
      metin: "<p>Havuz görevlisi, “Çizgiye kadar <b>yüz</b>.” dedi.</p>",
      govde: "Hangi cümlede <b>yüz</b> sözcüğü yukarıdakinden farklı bir anlamda kullanılmıştır?",
      siklar: [
        "Son tura kadar yavaş <b>yüz</b>.",
        "Bu turda sırtüstü <b>yüz</b>.",
        "Havuzun kenarına doğru <b>yüz</b>.",
        "Spor salonunun yeni tribünü <b>yüz</b> kişilik."
      ],
      dogru: "D",
      cozum: "Tribünün kaç kişilik olduğu söylenirken “yüz” bir sayıyı belirtir. Verilen cümlede ve öteki seçeneklerde yüzme işini anlatır."
    },
    {
      no: 15,
      kazanim: "T.4.3.10.",
      zorluk: "zor",
      gorsel: `<table role="img" aria-label="Dört cümle. 1: Binanın girişi çok geniş. 2: Salondaki halının deseni kare. 3: Duyduklarımla içime bir kuşku düştü. 4: Geometri etkinliğinde dikdörtgen çizdik. Belirgin sözcükler: giriş, halı, düştü, dikdörtgen." style="border-collapse:collapse;font-size:1rem;color:#334155">
        <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">No</th><th scope="col" style="border:1px solid #cbd5e1;padding:.3em .6em">Cümle</th></tr></thead>
        <tbody>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">1</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Binanın <b>girişi</b> çok geniş.</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">2</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Salondaki <b>halının</b> deseni kare.</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">3</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Duyduklarımla içime bir kuşku <b>düştü</b>.</td></tr>
          <tr><td style="border:1px solid #cbd5e1;padding:.2em .6em">4</td><td style="border:1px solid #cbd5e1;padding:.2em .6em">Geometri etkinliğinde <b>dikdörtgen</b> çizdik.</td></tr>
        </tbody>
      </table>`,
      govde: "Hangi cümlelerde koyu sözcük mecaz ya da terim anlamda kullanılmıştır?",
      siklar: ["3 ve 4", "1 ve 4", "2 ve 3", "1 ve 2"],
      dogru: "A",
      cozum: "İlk iki cümlede “giriş” ve “halı” gerçek anlamdadır. Üçüncüde “düştü” kuşkunun başladığını anlattığı için mecazdır. Dördüncüde “dikdörtgen” bir geometri terimidir."
    },
    {
      no: 16,
      kazanim: "T.4.3.11.",
      zorluk: "orta",
      govde: "Aşağıdaki durumlardan hangisi “Ayağını yorganına göre uzat.” atasözüne örnektir?",
      siklar: [
        "Mina, spor çantasını evde unutunca kardeşi onunkini getirdi.",
        "Aras, ilk turda geride kalınca ikinci turda daha hızlı koştu.",
        "Bora, elindeki para kaykaya yetmeyince daha ucuz bir model seçti.",
        "Aslı, sevdiği kitabın yeni baskısını almak için çıkış gününü bekledi."
      ],
      dogru: "C",
      cozum: "Atasözü, harcamayı gelire göre ayarlamayı anlatır. Bora, alacağı kaykayı elindeki paraya göre seçti."
    },
    {
      no: 17,
      kazanim: "T.4.3.11.",
      zorluk: "kolay",
      govde: "“Otobüste tabletimden maç programına <b>göz attım</b>.” cümlesindeki deyim ne anlama gelir?",
      siklar: [
        "Programı birine göstermek.",
        "Programı yeniden düzenlemek.",
        "Programı dikkatle incelemek.",
        "Programa kısaca bakmak."
      ],
      dogru: "D",
      cozum: "“Göz atmak”, bir şeye kısa süre bakmak demektir."
    },
    {
      no: 18,
      kazanim: "T.4.3.18.",
      zorluk: "zor",
      resim: "resimler/bisiklet-yolu.jpg",
      resimAciklama: "Kask takan iki çocuk kentin deniz kıyısındaki bisiklet yolunda sürüyor.",
      metin: "<p>(1) Sahil yolunda bisiklet sürdük bugün.<br>(2) Rüzgâr artınca durduk iskelede.<br>(3) İskelede biraz su içtik.<br>(4) Dönüşte ışıklarımızı yaktık.</p>",
      govde: "Hangi seçenekte iki devrik cümle de anlamı değişmeden kurallı cümleye çevrilmiştir?",
      siklar: [
        "Bugün sahil yolunda bisiklet sürdük. İskelede durunca rüzgâr arttı.",
        "Bugün sahil yolunda bisiklet sürdük. Rüzgâr artınca iskelede durduk.",
        "Sahil yolunda sürdük bugün bisiklet. Rüzgâr artınca iskelede durduk.",
        "Dönüşte sahil yolunda bisiklet sürdük. İskelede durduk rüzgâr artınca."
      ],
      dogru: "B",
      cozum: "Birinci cümle “sürdük”, ikinci cümle “durduk” ile bittiğinde ikisi de kurallı olur. Rüzgârın artması, durmalarının sebebi olarak kalır."
    },
    {
      no: 19,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      resim: "resimler/kaykay-parki.jpg",
      resimAciklama: "Kasklı ve dizlikli iki çocuk kaykay parkında. Biri rampada, diğeri kenarda bekliyor.",
      govde: "Hangi cümlede kaykay parkındaki iki rampa karşılaştırılmıştır?",
      siklar: [
        "Uzun rampada birkaç kez kaydık.",
        "İki rampanın yanında sıraya girdik.",
        "Köşedeki rampa, girişteki rampadan daha dik.",
        "Girişteki rampanın yüzeyi bugün kurudu."
      ],
      dogru: "C",
      cozum: "“Daha dik” sözüyle köşedeki rampanın eğimi girişteki rampanın eğimiyle karşılaştırılıyor."
    },
    {
      no: 20,
      kazanim: "T.4.3.28.",
      zorluk: "orta",
      metin: "<p>Geri dönüşüm masasında eski ambalajlardan yeni eşyalar yaptık. …</p>",
      govde: "Boşluğa hangi cümle yazılırsa yapılan eşyalara örnek verilmiş olur?",
      siklar: [
        "Süt kutusundan bir kalemlik yaptık.",
        "İşe başlamadan önce masayı sildik.",
        "Ambalajları evden getirmiştik.",
        "Çalışma bittiğinde malzemeleri topladık."
      ],
      dogru: "A",
      cozum: "Süt kutusundan yapılan kalemlik, eski ambalajlardan üretilen eşyalara bir örnektir."
    }
  ];
}
