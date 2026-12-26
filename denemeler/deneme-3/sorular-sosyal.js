// Deneme-3 Sosyal Bilgiler soruları (41-60)
window.DENEME3_SORULAR = window.DENEME3_SORULAR || {};
window.DENEME3_SORULAR.sosyal = [
  {
    no: 41,
    kazanim: "SB.4.1.1.",
    zorluk: "kolay",
    gorsel: `<table role="img" aria-label="Örnek kimlik kartı. Adı Elif, soyadı Akın, doğum tarihi 12 Nisan 2016, son geçerlilik tarihi 12 Nisan 2031. Kimlik numarası gizli." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr><th colspan="2" style="padding:8px;background:#eff6ff;color:#1d4ed8">Örnek kimlik kartı</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">Adı ve soyadı</th><td>Elif Akın</td></tr>
        <tr><th scope="row" style="padding:6px">Doğum tarihi</th><td>12.04.2016</td></tr>
        <tr><th scope="row" style="padding:6px">Son geçerlilik tarihi</th><td>12.04.2031</td></tr>
        <tr><th scope="row" style="padding:6px">T.C. kimlik numarası</th><td>Gizli</td></tr>
      </tbody>
    </table>`,
    govde: "Karttaki bilgilere göre Elif hakkında hangisi doğrudur?",
    siklar: [
      "Elif 12 Nisan 2031'de doğmuştur.",
      "Elif 12 Nisan 2016'da doğmuştur.",
      "Elif, kimlik kartını doğduğu gün almıştır.",
      "Elif'in kimlik numarası doğum tarihinden öğrenilebilir."
    ],
    dogru: "B",
    cozum: "Doğum tarihi satırında 12.04.2016 yazıyor. Son geçerlilik tarihi, kimlik kartıyla ilgili ayrı bir bilgidir."
  },
  {
    no: 42,
    kazanim: "SB.4.1.2.",
    zorluk: "zor",
    metin: "<p>Elif, kütüphaneye üye olduktan sonra ve okula başlamadan önce kütüphaneden ilk kitabını ödünç aldı. İlk öyküsünü ise okula başladıktan sonra, sergiye katılmadan önce yazdı.</p>",
    gorsel: `<svg viewBox="0 0 400 122" role="img" aria-label="Elif'in zaman şeridi. 2022'de kütüphaneye üye oldu, 2023'te okula başladı, 2025'te sergiye katıldı.">
      <rect x="1" y="1" width="398" height="120" rx="10" fill="#eff6ff" stroke="#cbd5e1"/>
      <path d="M24 47 H372 M362 40 L372 47 L362 54" fill="none" stroke="#334155" stroke-width="2"/>
      <g fill="#1d4ed8">
        <circle cx="70" cy="47" r="5"/><circle cx="200" cy="47" r="5"/><circle cx="330" cy="47" r="5"/>
      </g>
      <g text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">
        <text x="70" y="31">2022</text><text x="200" y="31">2023</text><text x="330" y="31">2025</text>
      </g>
      <g text-anchor="middle" font-size="15" fill="#334155">
        <text x="70" y="78">Kütüphaneye<tspan x="70" dy="19">üye oldu</tspan></text>
        <text x="200" y="78">Okula başladı</text>
        <text x="330" y="78">Sergiye katıldı</text>
      </g>
    </svg>`,
    govde: "Metindeki iki olay zaman şeridine eklendiğinde hangi sıralama doğru olur?",
    siklar: [
      "İlk kitabı ödünç alma → Kütüphaneye üye olma → Okula başlama → İlk öyküyü yazma → Sergiye katılma",
      "Kütüphaneye üye olma → Okula başlama → İlk kitabı ödünç alma → İlk öyküyü yazma → Sergiye katılma",
      "Kütüphaneye üye olma → İlk kitabı ödünç alma → Okula başlama → Sergiye katılma → İlk öyküyü yazma",
      "Kütüphaneye üye olma → İlk kitabı ödünç alma → Okula başlama → İlk öyküyü yazma → Sergiye katılma"
    ],
    dogru: "D",
    cozum: "İlk kitap, kütüphaneye üye olma ile okula başlama arasına gelir. İlk öykü, okula başlama ile sergiye katılma arasına gelir."
  },
  {
    no: 43,
    kazanim: "SB.4.1.3.",
    zorluk: "orta",
    resim: "resimler/kus-gozlem.jpg",
    resimAciklama: "Göl kıyısında dürbünle daldaki kuşları izleyen bir çocuk",
    metin: "<p>Kerem boş zamanlarında kuşları izlemeyi seviyor. Duyduğu kuş seslerini kolayca taklit edebiliyor. Uzun bir yürüyüşten sonra su içmesi gerekiyor.</p>",
    govde: "Kerem'in ilgisi, yeteneği ve ihtiyacı sırasıyla hangisidir?",
    siklar: [
      "Kuşları izlemek, kuş seslerini taklit etmek, su içmek",
      "Kuş seslerini taklit etmek, kuşları izlemek, su içmek",
      "Kuşları izlemek, su içmek, kuş seslerini taklit etmek",
      "Su içmek, kuş seslerini taklit etmek, kuşları izlemek"
    ],
    dogru: "A",
    cozum: "Kuşları izlemek Kerem'in sevdiği, kuş seslerini taklit etmek ise iyi yapabildiği bir iştir. Su içmek bedeninin ihtiyacıdır."
  },
  {
    no: 44,
    kazanim: "SB.4.1.4.",
    zorluk: "orta",
    metin: "<p>Duru grup çalışmasında fikrini söylemek için iki kez söz istedi. Arkadaşları konuşurken onu fark etmedi. Bir süre sonra Duru elini indirdi ve konuşmaya katılmadı.</p>",
    govde: "Kendini Duru'nun yerine koyan bir arkadaşı ne söyleyebilir?",
    siklar: [
      "Elini indirdiğine göre fikrin değişmiş olmalı. Biz seçelim.",
      "Benim aklıma bir öneri geldi. İstersen sen benim önerimi anlat.",
      "Söz alamayınca dinlenmediğini düşünmüş olabilirsin. Fikrini duymak isterim.",
      "Daha yüksek sesle konuşursan seni daha çabuk fark ederiz."
    ],
    dogru: "C",
    cozum: "Arkadaşı, söz alamamanın Duru'ya nasıl hissettirmiş olabileceğini düşünüyor ve onu dinlemek istediğini söylüyor."
  },
  {
    no: 45,
    kazanim: "SB.4.1.5.",
    zorluk: "kolay",
    resim: "resimler/afis-hazirlama.jpg",
    resimAciklama: "Boş bir afiş kâğıdının başında konuşan iki çocuk",
    metin: "<p>Ece ve Baran bir afiş hazırlıyor. Ece yazı yazmayı, Baran resim çizmeyi seviyor. İkisi de afişe katkı vermek istiyor.</p>",
    govde: "Hangi karar ikisinin de farklı ilgilerine saygı gösterir?",
    siklar: [
      "Ece yazıları yazsın, Baran resimleri çizsin.",
      "İkisi de aynı işi yapsın diye bütün yazıları birlikte yazsınlar.",
      "Afişte resim olmasın, Baran da yazı yazsın.",
      "Afişte yazı olmasın, Ece de resim çizsin."
    ],
    dogru: "A",
    cozum: "Ece sevdiği yazma işini, Baran sevdiği çizme işini üstlenir. Böylece ikisi de afişe katkı verir."
  },
  {
    no: 46,
    kazanim: "SB.4.2.1.",
    zorluk: "zor",
    gorsel: `<table role="img" aria-label="Aile tarihi kaynakları. 1, anneannenin taşındıkları evi anlatması. 2, yeni evin adresini ve taşınma yılını yazdığı mektup. 3, yeni evin odalarını gösteren yazısız ve tarihsiz fotoğraf. 4, taşınırken kullanılan bavul." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="padding:8px">No.</th><th scope="col" style="padding:8px">Aile tarihi kaynağı</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">1</th><td>Anneannenin taşındıkları evi anlatması</td></tr>
        <tr><th scope="row" style="padding:6px">2</th><td>Anneannenin yeni evin adresini ve taşınma yılını yazdığı mektup</td></tr>
        <tr><th scope="row" style="padding:6px">3</th><td>Yeni evin odalarını gösteren yazısız ve tarihsiz fotoğraf</td></tr>
        <tr><th scope="row" style="padding:6px">4</th><td>Taşınırken kullanılan bavul</td></tr>
      </tbody>
    </table>`,
    govde: "Zeynep, ailesinin <b>hangi yıl taşındığını</b> yazılı, <b>yeni evin içini</b> görsel bir kaynakla göstermek istiyor. Hangi iki kaynağı bu sırayla kullanmalı?",
    siklar: [
      "1 ve 3",
      "2 ve 4",
      "3 ve 2",
      "2 ve 3"
    ],
    dogru: "D",
    cozum: "Mektup, taşınma yılını bildiren yazılı kaynaktır. Fotoğraf ise evin içini gösteren görsel kaynaktır."
  },
  {
    no: 47,
    kazanim: "SB.4.2.1.",
    zorluk: "orta",
    gorsel: `<svg viewBox="0 0 400 208" role="img" aria-label="Ada'nın soy ağacı. Nermin, Selma ile Murat'ın annesidir. Selma ile Ozan, Ada'nın anne ve babasıdır.">
      <desc>Yan yana çizgi eşleri, alt sıraya inen çizgi çocukları gösterir.</desc>
      <g fill="none" stroke="#334155" stroke-width="2">
        <path d="M136 48 V65 M66 82 V65 H206 V82 M256 99 H284 M270 99 V136 H240 V156"/>
      </g>
      <g stroke="#cbd5e1">
        <rect x="86" y="14" width="100" height="34" rx="6" fill="#eff6ff"/>
        <rect x="16" y="82" width="100" height="34" rx="6" fill="#dcfce7"/>
        <rect x="156" y="82" width="100" height="34" rx="6" fill="#dcfce7"/>
        <rect x="284" y="82" width="100" height="34" rx="6" fill="#dcfce7"/>
        <rect x="190" y="156" width="100" height="34" rx="6" fill="#fef3c7"/>
      </g>
      <g text-anchor="middle" font-size="16" font-weight="700" fill="#334155">
        <text x="136" y="36">Nermin</text>
        <text x="66" y="104">Murat</text><text x="206" y="104">Selma</text><text x="334" y="104">Ozan</text>
        <text x="240" y="178">Ada</text>
      </g>
    </svg>`,
    govde: "Soy ağacında Nermin, Ada'nın anneannesidir. Buna göre Murat, Ada'nın nesidir?",
    siklar: ["Amcası", "Dayısı", "Dedesi", "Babası"],
    dogru: "B",
    cozum: "Soy ağacında Murat ile Ada'nın annesi Selma kardeştir. Annenin erkek kardeşine dayı denir."
  },
  {
    no: 48,
    kazanim: "SB.4.2.2.",
    zorluk: "orta",
    resim: "resimler/kultur-sergisi.jpg",
    resimAciklama: "Sergide soldan sağa asılı kilim, yöresel giysi ve aile fotoğrafına bakan iki çocuk",
    metin: "<p>Bir kültür sergisinde elde dokunmuş bir kilim, bir yöreye ait giysi ve bayram ziyaretini gösteren bir aile fotoğrafı var.</p>",
    govde: "Sergideki örneklere sırasıyla hangi etiketler konmalıdır?",
    siklar: [
      "El sanatı, bayram geleneği, yöresel giysi",
      "Yöresel giysi, el sanatı, bayram geleneği",
      "El sanatı, yöresel giysi, bayram geleneği",
      "Yöresel giysi, bayram geleneği, el sanatı"
    ],
    dogru: "C",
    cozum: "Elde dokunan kilim bir el sanatıdır. Yöreye ait giysi ikinci, bayram ziyareti geleneği ise üçüncü örnektir."
  },
  {
    no: 49,
    kazanim: "SB.4.2.3.",
    zorluk: "orta",
    resim: "resimler/ip-atlama.jpg",
    resimAciklama: "Apartmanların önündeki parkta sırayla ip atlayan çocuklar",
    metin: "<p>Eren'in anneannesi çocukken sokakta arkadaşlarıyla sırayla ip atlarmış. Eren bugün apartmanlarının yanındaki parkta arkadaşlarıyla sırayla ip atlıyor.</p>",
    govde: "Anneannesiyle Eren'in ip atlayışı karşılaştırıldığında ne söylenebilir?",
    siklar: [
      "Oyunun oynandığı yer aynı kalmış, sıra kuralı değişmiştir.",
      "Oyunun oynandığı yer ve sıra kuralı değişmiştir.",
      "Oyunun oynandığı yer ve sıra kuralı aynı kalmıştır.",
      "Oyunun oynandığı yer değişmiş, sıra kuralı aynı kalmıştır."
    ],
    dogru: "D",
    cozum: "Anneannesi sokakta, Eren parkta oynuyor. İkisi de arkadaşlarıyla sırayla ip atlıyor."
  },
  {
    no: 50,
    kazanim: "SB.4.2.2.",
    zorluk: "zor",
    resim: "resimler/aile-albumu.jpg",
    resimAciklama: "Büyükannesiyle eski bir fotoğraf albümüne bakan kız çocuğu",
    metin: "<p>Aslı, anneannesinin düğününde hangi türkünün söylendiğini ve düğün yemeğinin ailede bugün de yapılıp yapılmadığını araştırıyor. Eski düğün fotoğrafında sofrayı görüyor. Fotoğraftan yemeğin adını ve türküyü öğrenemiyor.</p>",
    govde: "Aslı hangi iki çalışmayı yaparsa araştırmasındaki <b>iki soruya da</b> yanıt bulabilir?",
    siklar: [
      "Anneannesine türküyü sormak, fotoğraftaki tören yerinin bugün nasıl göründüğünü öğrenmek",
      "Düğüne katılan birine türküyü sormak, düğün yemeğini öğrenip ailenin bugün de o yemeği yapıp yapmadığını araştırmak",
      "Düğündeki yemeği öğrenip ailede hâlâ yapılıp yapılmadığını sormak, fotoğrafta kaç kişinin olduğunu saymak",
      "Bugünkü bir düğünde söylenen türküyü öğrenmek, anneannesinin düğününde kaç çeşit yemek sunulduğunu araştırmak"
    ],
    dogru: "B",
    cozum: "Düğüne katılan biri o gün söylenen türküyü anlatabilir. O günkü yemek ile ailenin bugün yaptığı yemekleri karşılaştırmak da ikinci soruyu yanıtlar."
  },
  {
    no: 51,
    kazanim: "SB.4.2.4.",
    zorluk: "kolay",
    resim: "resimler/kagni-cephane.jpg",
    resimAciklama: "Kağnıyla cephane taşıyan insanlar",
    metin: "<p>Resim, Millî Mücadele yıllarında bir kadınla bir çocuğun karlı yolda kağnıyla cepheye cephane taşımasını canlandırıyor.</p>",
    govde: "Bu sahne halkın Millî Mücadele'ye hangi yolla destek verdiğini gösterir?",
    siklar: [
      "İşgal haberlerini çevre köylere ulaştırarak",
      "Cepheden dönen yaralıları tedavi ederek",
      "Cephede gereken malzemeyi taşıyarak",
      "Askerler için kışlık giysi hazırlayarak"
    ],
    dogru: "C",
    cozum: "Kadın ve çocuk cephaneyi kağnıyla cepheye götürüyor. Böylece cephede ihtiyaç duyulan malzemenin ulaşmasına yardım ediyorlar."
  },
  {
    no: 52,
    kazanim: "SB.4.2.4.",
    zorluk: "zor",
    metin: "<p>Millî Mücadele'de bazı kentlerde halk, yaşadığı yeri işgalden korumak için savunmaya katıldı. Başka yerlerde aileler, cephedekiler için yiyecek ve giyecek hazırlayıp gönderdi.</p>",
    govde: "Hangi cümle iki örneği de dikkate alarak Millî Mücadele'nin önemini açıklar?",
    siklar: [
      "Yurdun bağımsızlığı için halk hem savunmaya katıldı hem de cephedekilerin ihtiyaçlarını karşıladı.",
      "Yurdun bağımsızlığı için kentler yalnız kendi halkının yardımıyla savunuldu.",
      "Halkın Millî Mücadele'ye katkısı cepheye erzak göndermeye başlayınca ortaya çıktı.",
      "Halkın Millî Mücadele'ye katkısı, cephede savaşa katılmasıyla sınırlı kaldı."
    ],
    dogru: "A",
    cozum: "İlk örnekte halk savunmaya katılıyor, ikinci örnekte cepheye yardım ediyor. İki katkı da yurdun bağımsızlığı için verilen mücadeleyi destekliyor."
  },
  {
    no: 53,
    kazanim: "SB.4.3.1.",
    zorluk: "orta",
    metin: "<p>Selin bahçede yüzünü Güneş'in doğduğu yöne dönüyor. Bu sırada kütüphane sağında kalıyor.</p>",
    govde: "Kütüphane, Selin'in bulunduğu noktanın hangi yönündedir?",
    siklar: ["Batısında", "Kuzeyinde", "Doğusunda", "Güneyinde"],
    dogru: "D",
    cozum: "Güneş'in doğduğu yön doğudur. Yüzümüz doğuya dönükken sağımız güneyi gösterir."
  },
  {
    no: 54,
    kazanim: "SB.4.3.2.",
    zorluk: "zor",
    gorsel: `<svg viewBox="0 0 400 226" role="img" aria-label="Kuzeyi sağ taraf olan kroki. Üst sırada soldan sağa ev, fırın ve okul var. Alt sırada aynı hizalarda gölet, park ve kütüphane var. Yerleri yatay ve dikey yollar bağlıyor.">
      <rect x="1" y="1" width="398" height="224" rx="10" fill="#eff6ff" stroke="#cbd5e1"/>
      <path d="M65 97 H335 M65 173 H335 M65 97 V173 M200 97 V173 M335 97 V173" fill="none" stroke="#334155" stroke-width="3"/>
      <path d="M277 33 H373 M361 25 L373 33 L361 41" fill="none" stroke="#1d4ed8" stroke-width="3"/>
      <text x="268" y="39" text-anchor="end" font-size="16" font-weight="700" fill="#1d4ed8">Kuzey</text>
      <g stroke="#cbd5e1">
        <rect x="17" y="78" width="96" height="38" rx="5" fill="#fff"/>
        <rect x="152" y="78" width="96" height="38" rx="5" fill="#fef3c7"/>
        <rect x="287" y="78" width="96" height="38" rx="5" fill="#fff"/>
        <rect x="17" y="154" width="96" height="38" rx="5" fill="#fff"/>
        <rect x="152" y="154" width="96" height="38" rx="5" fill="#dcfce7"/>
        <rect x="287" y="154" width="96" height="38" rx="5" fill="#fff"/>
      </g>
      <g text-anchor="middle" font-size="16" fill="#334155">
        <text x="65" y="103">Ev</text><text x="200" y="103">Fırın</text><text x="335" y="103">Okul</text>
        <text x="65" y="179">Gölet</text><text x="200" y="179">Park</text><text x="335" y="179">Kütüphane</text>
      </g>
    </svg>`,
    govde: "Fırından çıkan Mete önce <b>doğuya</b>, sonra <b>kuzeye</b> gidiyor. Her yönde yol üzerindeki ilk yere kadar yürüdüğüne göre sırasıyla nerelere ulaşır?",
    siklar: [
      "Park ve kütüphane",
      "Okul ve kütüphane",
      "Park ve gölet",
      "Ev ve gölet"
    ],
    dogru: "A",
    cozum: "Kuzey oku sağa baktığı için doğu krokide aşağı yöndedir. Mete fırından aşağıdaki parka, parktan da sağdaki kütüphaneye gider."
  },
  {
    no: 55,
    kazanim: "SB.4.3.2.",
    zorluk: "zor",
    metin: "<p>İpek, bir arkadaşının okul bahçesinde kitaplığı ve çeşmeyi bulabilmesi için kroki çiziyor. Bahçeyi kapıdan bakıyormuş gibi yandan çizmiş. Kitaplık ile çeşme için aynı simgeyi kullanmış ve yön oku eklememiş.</p>",
    govde: "İpek hangi düzeltmeyle krokisindeki <b>üç sorunu da</b> çözer?",
    siklar: [
      "Bahçeyi kuş bakışı çizer, iki yeri aynı simgeyle gösterir ve yön oku ekler.",
      "Bahçeyi yandan çizer, iki yer için ayrı simgeler kullanır ve yön oku ekler.",
      "Bahçeyi kuş bakışı çizer, iki yer için anlamı açıklanmış ayrı simgeler kullanır ve yön oku ekler.",
      "Bahçeyi kuş bakışı çizer, iki yer için anlamı açıklanmış ayrı simgeler kullanır ve yalnızca kapının adını yazar."
    ],
    dogru: "C",
    cozum: "Kuş bakışı çizim, yerleri yukarıdan gösterir. Açıklanmış ayrı simgeler kitaplıkla çeşmeyi ayırt ettirir, yön oku da krokide yön bulmayı sağlar."
  },
  {
    no: 56,
    kazanim: "SB.4.3.3.",
    zorluk: "kolay",
    resim: "resimler/vadi-kopru.jpg",
    resimAciklama: "Vadiden akan nehre ve üzerindeki köprüye tepeden bakan çocuklar",
    metin: "<p>Geziye çıkan çocuklar bir vadiden akan nehri ve nehrin üzerine yapılmış bir köprüyü görüyor.</p>",
    govde: "Gezide görülen yerlerden hangileri sırasıyla doğal ve beşerî unsurdur?",
    siklar: ["Köprü ve vadi", "Nehir ve köprü", "Vadi ve nehir", "Köprü ve nehir"],
    dogru: "B",
    cozum: "Nehir doğada oluşmuştur. Köprüyü insanlar yaptığı için köprü beşerî unsurdur."
  },
  {
    no: 57,
    kazanim: "SB.4.3.3.",
    zorluk: "orta",
    metin: "<p>Yıllar önce bir yamacın eteğinde doğal bir kaynak vardı. Daha sonra insanlar suyu çeşmeye taşıyan bir boru döşedi ve çeşmenin yanına taş bir yol yaptı.</p>",
    govde: "Hangi seçenekte <b>önceden de var olan bir doğal unsur</b> ile <b>sonradan eklenen iki beşerî unsur</b> doğru sırayla verilmiştir?",
    siklar: [
      "Su kaynağı, boru ve taş yol",
      "Su kaynağı, yamaç ve çeşme",
      "Çeşme, boru ve taş yol",
      "Yamaç, su kaynağı ve çeşme"
    ],
    dogru: "A",
    cozum: "Su kaynağı önceden de vardı ve doğada oluşmuştur. Boruyu ve taş yolu insanlar sonradan yapmıştır."
  },
  {
    no: 58,
    kazanim: "SB.4.3.4.",
    zorluk: "zor",
    metin: "<p>Sınıf, gözlem yaptığı her günü yalnız bir gruba yazdı. Sonra güneşli olarak yazılan iki günün aslında yağmurlu olduğunu fark etti.</p>",
    gorsel: `<svg viewBox="0 0 400 190" role="img" aria-label="Hava gözlem grafiği. Güneşli satırında üç güneş, bulutlu satırında iki bulut, yağmurlu satırında bir yağmur simgesi var. Her simge iki günü gösterir.">
      <defs>
        <g id="deneme3-sosyal-gunes">
          <circle r="8" fill="#fef3c7" stroke="#334155" stroke-width="2"/>
          <path d="M0 -12 V-16 M0 12 V16 M-12 0 H-16 M12 0 H16 M-9 -9 L-12 -12 M9 9 L12 12 M9 -9 L12 -12 M-9 9 L-12 12" fill="none" stroke="#334155" stroke-width="2"/>
        </g>
        <path id="deneme3-sosyal-bulut" d="M-13 6 C-21 6 -19 -6 -11 -6 C-9 -15 4 -15 7 -6 C17 -8 21 6 12 6 Z" fill="#eff6ff" stroke="#334155" stroke-width="2"/>
        <g id="deneme3-sosyal-yagmur">
          <use href="#deneme3-sosyal-bulut" y="-4"/>
          <path d="M-8 7 L-11 14 M0 7 L-3 14 M8 7 L5 14" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        </g>
      </defs>
      <rect x="1" y="1" width="398" height="188" rx="10" fill="#fff" stroke="#cbd5e1"/>
      <path d="M15 55 H385 M15 101 H385 M15 147 H385 M109 12 V147" fill="none" stroke="#cbd5e1"/>
      <g font-size="16" fill="#334155">
        <text x="20" y="36">Güneşli</text><text x="20" y="82">Bulutlu</text><text x="20" y="128">Yağmurlu</text>
        <text x="20" y="174" fill="#1d4ed8">Her simge 2 günü gösterir.</text>
      </g>
      <use href="#deneme3-sosyal-gunes" x="145" y="30"/><use href="#deneme3-sosyal-gunes" x="193" y="30"/><use href="#deneme3-sosyal-gunes" x="241" y="30"/>
      <use href="#deneme3-sosyal-bulut" x="145" y="76"/><use href="#deneme3-sosyal-bulut" x="193" y="76"/>
      <use href="#deneme3-sosyal-yagmur" x="145" y="122"/>
    </svg>`,
    govde: "Kayıt hatası düzeltildiğinde aşağıdakilerden hangisi doğru olur?",
    siklar: [
      "Yağmurlu günlerin sayısı, güneşli günlerin sayısından 2 fazla olur.",
      "Güneşli günlerin sayısı, bulutlu günlerin sayısından 2 fazla kalır.",
      "Toplam gözlem günü sayısı 2 artar.",
      "Üç gruptaki gün sayısı birbirine eşit olur."
    ],
    dogru: "D",
    cozum: "Başta 6 güneşli, 4 bulutlu ve 2 yağmurlu gün var. İki günü güneşliden yağmurluya aktarınca her grupta 4 gün kalır."
  },
  {
    no: 59,
    kazanim: "SB.4.3.5.",
    zorluk: "orta",
    resim: "resimler/yer-sekilleri.jpg",
    resimAciklama: "Dağ, vadi, ova, nehir ve kıyının görüldüğü manzara",
    metin: "<p>Resimde dağ, vadi, ova, nehir ve kıyı görülüyor. Yeni evler için resimdeki geniş ve düz ova ile dik dağ yamacı karşılaştırılıyor.</p>",
    govde: "Bu iki yerden hangisinde daha çok insanın yerleşmesi beklenebilir?",
    siklar: [
      "Dağ yamacında, çünkü dik yamaçta düzlüktekinden daha kolay yol yapılır.",
      "Ovada, çünkü düz arazide evler ve yollar daha kolay yapılabilir.",
      "Dağ yamacında, çünkü yükselti arttıkça ev yapmak için daha çok düz alan bulunur.",
      "Her iki yerde de aynı sayıda, çünkü arazinin biçimi yerleşmeyi etkilemez."
    ],
    dogru: "B",
    cozum: "Düz ovada ev ve yol yapmaya elverişli alanları bulmak daha kolaydır. Bu durum insanların ovaya yerleşmesini kolaylaştırabilir."
  },
  {
    no: 60,
    kazanim: "SB.4.3.5.",
    zorluk: "zor",
    gorsel: `<table role="img" aria-label="Dört yerin yer şekilleri ve nüfusu. A, göl kıyısındaki ova, 600 kişi. B, vadi tabanı, 420 kişi. C, gölden uzaktaki dik dağ yamacı, 140 kişi. D, gölden uzaktaki plato, 480 kişi." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="padding:8px">Yer</th><th scope="col" style="padding:8px">Yer şekli ve konum</th><th scope="col" style="padding:8px">Nüfus</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">A</th><td>Göl kıyısındaki ova</td><td>600 kişi</td></tr>
        <tr><th scope="row" style="padding:6px">B</th><td>Vadi tabanı</td><td>420 kişi</td></tr>
        <tr><th scope="row" style="padding:6px">C</th><td>Gölden uzaktaki dik dağ yamacı</td><td>140 kişi</td></tr>
        <tr><th scope="row" style="padding:6px">D</th><td>Gölden uzaktaki plato</td><td>480 kişi</td></tr>
      </tbody>
    </table>`,
    govde: "Ege, A'nın nüfusunun C'den fazla olmasının tek nedeninin göl kıyısında bulunması olduğunu söylüyor. Yalnızca tabloya bakarak Ege'nin sözü neden <b>kesin olarak doğrulanamaz</b>?",
    siklar: [
      "Çünkü gölden uzaktaki D'nin nüfusu, göl kıyısındaki A'nın nüfusundan fazladır.",
      "Çünkü A ile C'nin nüfus farkı, A ile B'nin nüfus farkından daha azdır.",
      "Çünkü A ile C'nin yer şekilleri de farklıdır ve tablo nüfus farkının hangi etkenden kaynaklandığını göstermez.",
      "Çünkü A ile C aynı yer şekline sahiptir ve nüfusları da birbirine eşittir."
    ],
    dogru: "C",
    cozum: "A ovada, C dik bir dağ yamacındadır. Tablo, nüfus farkının göle yakınlıktan mı, yer şeklinden mi, başka bir etkenden mi kaynaklandığını tek başına göstermez."
  }
];
