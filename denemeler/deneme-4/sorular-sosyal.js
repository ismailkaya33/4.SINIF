// Deneme-4 Sosyal Bilgiler soruları (41-60)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};
window.DENEME4_SORULAR.sosyal = [
  {
    no: 41,
    kazanim: "SB.4.1.1.",
    zorluk: "orta",
    metin: "<p>Mert kitap ödünç almak için kütüphaneye üye olacak. Görevli, formdaki soyadının ve doğum tarihinin resmî kimlik kartına uygun olmasını istiyor. Formda soyadı <b>Koç</b>, doğum tarihi <b>8 Mayıs 2016</b> yazıyor.</p>",
    gorsel: `<table role="img" aria-label="Örnek kimlik kartı. Adı Mert, soyadı Koç, doğum tarihi 8 Mart 2016. Kimlik numarası paylaşılmamış." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr><th colspan="2" style="padding:8px;background:#eff6ff;color:#1d4ed8">Örnek kimlik kartı</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">Adı</th><td>Mert</td></tr>
        <tr><th scope="row" style="padding:6px">Soyadı</th><td>Koç</td></tr>
        <tr><th scope="row" style="padding:6px">Doğum tarihi</th><td>8 Mart 2016</td></tr>
        <tr><th scope="row" style="padding:6px">T.C. kimlik numarası</th><td>Paylaşılmamış</td></tr>
      </tbody>
    </table>`,
    govde: "Mert, formdaki hangi bilgiyi düzeltmelidir?",
    siklar: [
      "Soyadını Koç yerine Mert yazmalıdır.",
      "Doğum gününü 8 yerine 5 yazmalıdır.",
      "Doğum ayını Mayıs yerine Mart yazmalıdır.",
      "Doğum yılını 2016 yerine 2018 yazmalıdır."
    ],
    dogru: "C",
    cozum: "Soyadı, doğum günü ve doğum yılı kartla uyumludur. Kartta doğum ayı Mart olarak yazılmıştır."
  },
  {
    no: 42,
    kazanim: "SB.4.1.2.",
    zorluk: "zor",
    metin: "<p>Nil, yaşamındaki dört olayı en eskiden en yeniye doğru dizdi. Olay kartlarından <b>ikisinin</b> yerini yanlışlıkla değiştirdi. Yüzmeyi mahalleye taşınmadan önce öğrendiğini ve ilk fidanını mahalleye taşındıktan sonra diktiğini hatırlıyor.</p>",
    gorsel: `<svg viewBox="0 0 480 112" role="img" aria-label="Zaman şeridi. 2021 mahalleye taşındı, 2022 okula başladı, 2023 yüzmeyi öğrendi, 2024 fidan dikti.">
      <rect x="1" y="1" width="478" height="110" rx="10" fill="#eff6ff" stroke="#cbd5e1"/>
      <path d="M20 48 H459 M450 42 L459 48 L450 54" fill="none" stroke="#334155" stroke-width="2"/>
      <g fill="#1d4ed8">
        <circle cx="62" cy="48" r="5"/><circle cx="176" cy="48" r="5"/>
        <circle cx="290" cy="48" r="5"/><circle cx="404" cy="48" r="5"/>
      </g>
      <g text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">
        <text x="62" y="32">2021</text><text x="176" y="32">2022</text>
        <text x="290" y="32">2023</text><text x="404" y="32">2024</text>
      </g>
      <g text-anchor="middle" font-size="15" fill="#334155">
        <text x="62" y="75">Mahalleye<tspan x="62" dy="18">taşındı</tspan></text>
        <text x="176" y="75">Okula başladı</text>
        <text x="290" y="75">Yüzmeyi<tspan x="290" dy="18">öğrendi</tspan></text>
        <text x="404" y="75">Fidan dikti</text>
      </g>
    </svg>`,
    govde: "Nil ayrıca okula başladığı yılın <b>2022</b> olduğunu biliyor. Hangi iki olayın yerini değiştirirse şerit bu üç bilgiye de uyar?",
    siklar: [
      "Mahalleye taşınma ile yüzmeyi öğrenme",
      "Okula başlama ile yüzmeyi öğrenme",
      "Mahalleye taşınma ile fidan dikme",
      "Yüzmeyi öğrenme ile fidan dikme"
    ],
    dogru: "A",
    cozum: "Yüzmeyi öğrenme 2021'e, taşınma 2023'e alınır. Nil önce yüzmeyi öğrenir, 2022'de okula başlar, sonra mahalleye taşınıp fidanını diker."
  },
  {
    no: 43,
    kazanim: "SB.4.1.3.",
    zorluk: "orta",
    metin: "<p>Defne boş zamanlarında satranç maçlarını izlemeyi seviyor. Bir ezgiyi bir kez duyduğunda doğru biçimde söyleyebiliyor. Okulda tahtayı net görebilmek için gözlük kullanıyor.</p>",
    govde: "Defne hangi cümlede <b>ihtiyacını</b> gerekçesiyle açıklamıştır?",
    siklar: [
      "Satranç maçlarını izlemem gerekiyor, çünkü maçları izlemek hoşuma gidiyor.",
      "Satranç oynamak zorundayım, çünkü maçları izlemekten hoşlanıyorum.",
      "Ezgi söylemeye ihtiyacım var, çünkü duyduğum ezgileri kolayca söyleyebiliyorum.",
      "Gözlük kullanmaya ihtiyacım var, çünkü gözlüksüz tahtayı net göremiyorum."
    ],
    dogru: "D",
    cozum: "Defne'nin gözlüğü tahtayı net görmesini sağlar. Satranç maçlarını izlemek bir ilgi, ezgileri kolayca söylemek bir yetenektir."
  },
  {
    no: 44,
    kazanim: "SB.4.1.4.",
    zorluk: "orta",
    metin: "<p>Oyun başlamak üzereyken Can ilk kez kaleci olacağını söyledi. Gol yerse arkadaşlarının ona kızacağından korkuyordu. Takım arkadaşı Ela biraz düşündü ve bir öneri sundu.</p>",
    govde: "Hangi öneri Ela'nın Can'ın kaygısını anladığını ve Can'ın oyuna katılmasını desteklediğini gösterir?",
    siklar: [
      "Gol olursa oyunu durduralım. O zamana kadar bu konuyu düşünme.",
      "İlk kez kaleye geçmek seni kaygılandırmış olabilir. İstersen oyundan önce birlikte biraz çalışalım.",
      "İlk kez kaleye geçeceksen sen kenarda bekle, senin yerine ben oynayayım.",
      "Ben ilk kaleciliğimde hiç kaygılanmadım. Sen de benim gibi düşün."
    ],
    dogru: "B",
    cozum: "Ela, Can'ın ilk kez kaleye geçerken kaygılanabileceğini fark ediyor. Birlikte alıştırma yapmayı önererek Can'ın oyuna katılmasına destek oluyor."
  },
  {
    no: 45,
    kazanim: "SB.4.1.5.",
    zorluk: "kolay",
    metin: "<p>Kitap kulübünde Arda dinlediği öyküyü konuşarak, Suna ise yazdığı kısa bir notla anlatmak istiyor. İkisi de öykü hakkında düşüncesini paylaşmaya hazır.</p>",
    govde: "Kulüp hangi kararı alırsa iki öğrencinin tercihine de saygı göstermiş olur?",
    siklar: [
      "Herkes düşüncesini konuşarak anlatsın.",
      "Sözlü yorumları bir sonraki buluşmaya bırakalım.",
      "Sözlü yorumları dinleyelim, yazılı yorumları da okuyalım.",
      "İki öğrenciden yalnızca biri düşüncesini paylaşsın."
    ],
    dogru: "C",
    cozum: "Bu kararla Arda konuşarak, Suna yazarak düşüncesini paylaşabilir. Kulüp iki öğrencinin görüşünü de öğrenir."
  },
  {
    no: 46,
    kazanim: "SB.4.2.1.",
    zorluk: "zor",
    metin: "<p>Mine, dedesinin adının yer aldığı bir gösteri programı buldu. Tarihsiz bir fotoğrafta dedesinin sahnede bağlama çaldığını gördü. Dedesi, gösteriye çıkmadan önce çok heyecanlandığını anlattı. Evde dedesinin eski bağlaması da duruyor.</p>",
    govde: "Mine hangi seçenekte iki kaynağın da türünü ve o kaynaktan öğrendiği bilgiyi doğru vermiştir?",
    siklar: [
      "Program → yazılı kaynak → dedemin adı<br>Bağlama → nesne → gösterinin tarihi",
      "Fotoğraf → görsel kaynak → dedemin sahnede bağlama çalması<br>Program → yazılı kaynak → dedemin sahneye çıkmadan önceki duygusu",
      "Bağlama → görsel kaynak → dedemin kullandığı çalgının biçimi<br>Dedemin anlatımı → sözlü kaynak → dedemin sahneye çıkmadan önceki duygusu",
      "Fotoğraf → görsel kaynak → dedemin sahnede bağlama çalması<br>Dedemin anlatımı → sözlü kaynak → dedemin sahneye çıkmadan önceki duygusu"
    ],
    dogru: "D",
    cozum: "Fotoğraf, dedesinin sahnede bağlama çaldığını gösteren görsel kaynaktır. Dedesinin o gün ne hissettiğini anlattığı sözler ise sözlü kaynaktır."
  },
  {
    no: 47,
    kazanim: "SB.4.2.1.",
    zorluk: "zor",
    metin: "<p>Oya'nın ailesi bir albüm hazırlıyor. Bir sayfaya, soy ağacından üç kişinin adını <b>en üst kuşaktan en alt kuşağa</b> doğru yazacaklar. Herkes farklı bir kuşaktan olacak.</p>",
    gorsel: `<svg viewBox="0 0 440 208" role="img" aria-label="Soy ağacı. Sevil'in çocukları Ekin ve Oya. Ekin'in çocuğu Bora, Oya'nın çocuğu Nehir.">
      <path d="M220 48 V65 M112 82 V65 H328 V82 M112 118 V155 M328 118 V155" fill="none" stroke="#334155" stroke-width="2"/>
      <g stroke="#cbd5e1">
        <rect x="166" y="12" width="108" height="36" rx="6" fill="#eff6ff"/>
        <rect x="58" y="82" width="108" height="36" rx="6" fill="#dcfce7"/>
        <rect x="274" y="82" width="108" height="36" rx="6" fill="#dcfce7"/>
        <rect x="58" y="155" width="108" height="36" rx="6" fill="#fef3c7"/>
        <rect x="274" y="155" width="108" height="36" rx="6" fill="#fef3c7"/>
      </g>
      <g text-anchor="middle" font-size="17" font-weight="700" fill="#334155">
        <text x="220" y="36">Sevil</text>
        <text x="112" y="106">Ekin</text><text x="328" y="106">Oya</text>
        <text x="112" y="179">Bora</text><text x="328" y="179">Nehir</text>
      </g>
    </svg>`,
    govde: "Sayfaya yukarıdan aşağıya sırayla Bora'nın anneannesi, teyzesi ve Bora'nın kendisi yazılacak. Hangi sıralama bu kurala uyar?",
    siklar: ["Sevil → Oya → Bora", "Sevil → Ekin → Bora", "Sevil → Oya → Nehir", "Bora → Oya → Sevil"],
    dogru: "A",
    cozum: "Bora'nın annesi Ekin'dir. Ekin'in kardeşi Oya, Sevil ile Bora arasındaki kuşakta yer alır."
  },
  {
    no: 48,
    kazanim: "SB.4.2.2.",
    zorluk: "orta",
    metin: "<p>Bir aile, bayramdan önce evde baklava yapıyor. Büyükler hamuru açmayı çocuklara öğretiyor. Bayram günü çocuklar, öğrendikleri tarifi yazıp ziyaretlerine gelen akrabalarına veriyor.</p>",
    govde: "Bu örnek, millî kültürün hangi yolla yaşatıldığını gösterir?",
    siklar: [
      "Bir bayram yiyeceğinin tarifini saklayıp yapmamakla",
      "Bayramda hazırlanan bir yiyeceğin yapılışını öğrenmek ve başkalarıyla paylaşmakla",
      "Aile ziyaretlerini başka günlere taşıyıp bayram hazırlığını kaldırmakla",
      "Her bayram farklı bir yemek yaparak önceki tarifleri bırakmakla"
    ],
    dogru: "B",
    cozum: "Çocuklar baklava yapmayı büyüklerinden öğrenip tarifi akrabalarıyla paylaşıyor. Böylece bayram geleneğinin sürmesine katkı sağlıyorlar."
  },
  {
    no: 49,
    kazanim: "SB.4.2.3.",
    zorluk: "orta",
    resim: "../deneme-3/resimler/geleneksel-oyunlar.jpg",
    metin: "<p>Resimde dedesinin çocukluğundaki sokak oyunları var; bunlardan biri çember çevirmedir. Deniz'in dedesi çocukken çemberini bir çubukla iterek bir çizgiye kadar yuvarlarmış. Deniz ve arkadaşları çemberlerini elleriyle itiyor ve bir bitiş çizgisine kadar yuvarlıyorlar.</p>",
    govde: "Deniz oyun kartına çemberi itme biçimi ve oyunun amacıyla ilgili hangi bilgileri yazmalıdır?",
    siklar: [
      "Çember yine çubukla itiliyor. Amaç çemberi havaya atmak.",
      "Çember artık elle itiliyor. Amaç çemberi havaya atmak.",
      "Çember yine çubukla itiliyor. Amaç çemberi çizgiye ulaştırmak.",
      "Çember artık elle itiliyor. Amaç çemberi çizgiye ulaştırmak."
    ],
    dogru: "D",
    cozum: "Dedesi çemberi çubukla, Deniz ve arkadaşları ise elleriyle itiyor. Her iki oyunda da çemberi yuvarlayarak bitiş çizgisine ulaştırmak amaçlanıyor."
  },
  {
    no: 50,
    kazanim: "SB.4.2.4.",
    zorluk: "zor",
    resim: "../deneme-3/resimler/kagni-cephane.jpg",
    metin: "<p>Bir sergideki ilk görsel, Millî Mücadele'de karlı bir yolda cepheye cephane götüren bir kadınla bir çocuğu canlandırıyor. Sergi yazısı, askerlerin yurdun bağımsızlığını korumak için cephede işgal kuvvetlerine karşı savaştığını anlatıyor.</p>",
    govde: "Görsel ve sergi yazısı birlikte incelendiğinde hangi <b>iki soruya da</b> cevap verilebilir?",
    siklar: [
      "Halk cephedeki savunmaya nasıl destek oldu? Cepheye kaç kağnı gönderildi?",
      "Cephedeki savunmanın amacı neydi? Cephaneyi taşıyan kişiler hangi köyden yola çıktı?",
      "Halk cephedeki savunmaya nasıl destek oldu? Cephedeki savunmanın amacı neydi?",
      "Cephedeki savunmanın amacı neydi? Cephedeki savunma kaç gün sürdü?"
    ],
    dogru: "C",
    cozum: "Görsel, halkın cepheye cephane taşıyarak savunmaya yardım ettiğini gösterir. Yazı ise askerlerin yurdun bağımsızlığını korumak için savaştığını anlatır."
  },
  {
    no: 51,
    kazanim: "SB.4.3.1.",
    zorluk: "kolay",
    metin: "<p>Oyun parkı, kütüphanenin batısındadır. Zeynep, parkta oynadıktan sonra kütüphaneye gidecek.</p>",
    govde: "Zeynep parktan kütüphaneye doğru hangi yönde ilerler?",
    siklar: ["Doğu", "Kuzey", "Batı", "Güney"],
    dogru: "A",
    cozum: "Park, kütüphanenin batısındadır. Bu yüzden kütüphane, parkın doğusunda kalır."
  },
  {
    no: 52,
    kazanim: "SB.4.3.2.",
    zorluk: "zor",
    metin: "<p>Aylin bir meydanın kuş bakışı krokisini çizdi. Kuzey okunu ekledi ve dört yeri farklı simgelerle gösterdi. Simge açıklamasını henüz yazmadı.</p>",
    gorsel: `<svg viewBox="0 0 380 205" role="img" aria-label="Meydan krokisi. Kuzey yukarıda. Meydanın kuzeybatısında üçgen, kuzeydoğusunda daire, güneybatısında kare, güneydoğusunda yıldız var.">
      <rect x="1" y="1" width="378" height="203" rx="10" fill="#eff6ff" stroke="#cbd5e1"/>
      <path d="M327 69 V42 M320 50 L327 42 L334 50" fill="none" stroke="#1d4ed8" stroke-width="3"/>
      <text x="327" y="31" text-anchor="middle" font-size="15" fill="#1d4ed8">Kuzey</text>
      <path d="M110 58 H264 V148 H110 Z" fill="none" stroke="#334155" stroke-width="2"/>
      <rect x="143" y="83" width="88" height="40" rx="6" fill="#fff" stroke="#cbd5e1"/>
      <text x="187" y="109" text-anchor="middle" font-size="16" fill="#334155">Meydan</text>
      <g stroke="#334155" stroke-width="2">
        <path d="M110 43 L126 71 H94 Z" fill="#fef3c7"/>
        <circle cx="264" cy="58" r="14" fill="#dcfce7"/>
        <rect x="97" y="135" width="26" height="26" fill="#fff"/>
        <path d="M264 131 L269 142 L281 143 L272 151 L275 163 L264 157 L253 163 L256 151 L247 143 L259 142 Z" fill="#fef3c7"/>
      </g>
    </svg>`,
    govde: "Sağlık ocağı çeşmenin tam <b>doğusunda</b>, çocuk parkının tam <b>kuzeyindedir</b>. Simge açıklamasında sağlık ocağı hangi simgenin karşısına yazılmalıdır?",
    siklar: ["Üçgen", "Kare", "Yıldız", "Daire"],
    dogru: "D",
    cozum: "Hem solunda hem de altında bir simge bulunan tek yer sağ üstteki dairedir. Çeşme dairenin batısındaki üçgen, çocuk parkı güneyindeki yıldızdır."
  },
  {
    no: 53,
    kazanim: "SB.4.3.3.",
    zorluk: "kolay",
    metin: "<p>Mahalle parkındaki küçük havuzu işçiler kazıp suyla doldurdu. Parkın dışındaki göl ise doğada kendiliğinden oluştu.</p>",
    govde: "Havuz ve göl, oluşumlarına göre nasıl sınıflandırılır?",
    siklar: [
      "Havuz doğal, göl beşerî unsurdur.",
      "Havuz beşerî, göl doğal unsurdur.",
      "İkisi de su içerdiği için doğal unsurdur.",
      "İkisi de mahalleye yakın olduğu için beşerî unsurdur."
    ],
    dogru: "B",
    cozum: "Havuzu insanlar yaptığı için havuz beşerî unsurdur. Göl doğada kendiliğinden oluştuğu için doğal unsurdur."
  },
  {
    no: 54,
    kazanim: "SB.4.3.4.",
    zorluk: "zor",
    metin: "<p>Bir sınıf, iki hafta boyunca hava durumunu izledi. Her günü grafikte yalnız bir gruba yazdı.</p>",
    gorsel: `<svg viewBox="0 0 384 199" role="img" aria-label="Hava gözlemi resimli grafiği. Her simge bir gün. Birinci hafta 2 güneşli, 1 yağmurlu, 4 kar yağışlı gün var. İkinci hafta 4 güneşli, 2 yağmurlu, 1 kar yağışlı gün var.">
      <defs>
        <g id="deneme4-sosyal-gunes" fill="#fef3c7" stroke="#334155" stroke-width="1.6">
          <circle r="5"/><path d="M0 -8 V-12 M0 8 V12 M-8 0 H-12 M8 0 H12 M-6 -6 L-9 -9 M6 6 L9 9 M-6 6 L-9 9 M6 -6 L9 -9"/>
        </g>
        <path id="deneme4-sosyal-yagmur" d="M0 -11 Q-7 -3 -7 2 A7 7 0 0 0 7 2 Q7 -3 0 -11 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <path id="deneme4-sosyal-kar" d="M0 -11 V11 M-10 -6 L10 6 M-10 6 L10 -6" fill="none" stroke="#334155" stroke-width="2"/>
      </defs>
      <rect x="1" y="1" width="382" height="197" rx="10" fill="#fff" stroke="#cbd5e1"/>
      <path d="M2 37 H382 V13 Q382 2 371 2 H13 Q2 2 2 13 Z" fill="#eff6ff"/>
      <path d="M106 10 V156 M245 10 V156 M10 38 H374 M10 78 H374 M10 118 H374 M10 158 H374" fill="none" stroke="#cbd5e1"/>
      <g font-size="15" fill="#334155">
        <text x="136" y="26" fill="#1d4ed8">Birinci hafta</text><text x="267" y="26" fill="#1d4ed8">İkinci hafta</text>
        <text x="12" y="64">Güneşli</text><text x="12" y="104">Yağmurlu</text><text x="12" y="144">Kar yağışlı</text>
        <text x="12" y="182" fill="#1d4ed8">Her simge 1 günü gösterir.</text>
      </g>
      <use href="#deneme4-sosyal-gunes" x="126" y="58"/><use href="#deneme4-sosyal-gunes" x="156" y="58"/>
      <use href="#deneme4-sosyal-gunes" x="262" y="58"/><use href="#deneme4-sosyal-gunes" x="292" y="58"/>
      <use href="#deneme4-sosyal-gunes" x="322" y="58"/><use href="#deneme4-sosyal-gunes" x="352" y="58"/>
      <use href="#deneme4-sosyal-yagmur" x="126" y="98"/>
      <use href="#deneme4-sosyal-yagmur" x="262" y="98"/><use href="#deneme4-sosyal-yagmur" x="292" y="98"/>
      <use href="#deneme4-sosyal-kar" x="126" y="138"/><use href="#deneme4-sosyal-kar" x="156" y="138"/>
      <use href="#deneme4-sosyal-kar" x="186" y="138"/><use href="#deneme4-sosyal-kar" x="216" y="138"/>
      <use href="#deneme4-sosyal-kar" x="262" y="138"/>
    </svg>`,
    govde: "Hangi seçenek hem <b>iki haftanın toplamını</b> hem de <b>haftalar arasındaki değişimi</b> doğru yorumlar?",
    siklar: [
      "En çok kar yağışlı gün görülmüştür. İkinci hafta kar yağışlı gün sayısı artmıştır.",
      "En çok güneşli gün görülmüştür. İkinci hafta yağmurlu gün sayısı azalmıştır.",
      "En çok güneşli gün görülmüştür. İkinci hafta kar yağışlı gün sayısı azalmıştır.",
      "En çok yağmurlu gün görülmüştür. İkinci hafta güneşli gün sayısı artmıştır."
    ],
    dogru: "C",
    cozum: "İki haftada 6 güneşli, 3 yağmurlu ve 5 kar yağışlı gün var. Kar yağışlı gün sayısı ikinci hafta 4'ten 1'e düşmüş."
  },
  {
    no: 55,
    kazanim: "SB.4.3.5.",
    zorluk: "orta",
    resim: "../deneme-3/resimler/yer-sekilleri.jpg",
    metin: "<p>Görseldeki nehir, iki yamaç arasındaki bir vadiden geçiyor. Vadinin tabanında küçük bir yerleşim olduğunu düşün. Vadinin tabanı dar ve var olan evler birbirine yakın. Yeni evler için yeterli düz alan kalmamış.</p>",
    govde: "Yer şekli, bu yerleşimin nüfus artışını nasıl etkileyebilir?",
    siklar: [
      "Vadi dar olduğu için evlerin çevresindeki düz alan artar.",
      "Yeni ev yapmaya uygun alan az olduğu için yerleşime daha az kişi taşınabilir.",
      "Nehir aktığı için dik yamaçlarda ev yapmak kolaylaşır.",
      "Evler birbirine yakın olduğu için her yeni aileye yer ayırmak kolaylaşır."
    ],
    dogru: "B",
    cozum: "Vadinin dar tabanında yeni evlere uygun düz alan sınırlıdır. Ev yapmak için yer bulmak zorlaştığında yerleşime taşınabilecek kişi sayısı da azalabilir."
  },
  {
    no: 56,
    kazanim: "SB.4.3.6.",
    zorluk: "kolay",
    metin: "<p>Asya ailesinin deprem çantasını kontrol ediyor. Çantaya afet sonrasında temel bir ihtiyacı karşılayan bir malzeme ekleyecek.</p>",
    gorsel: `<table role="img" aria-label="Deprem çantasında fener, düdük ve ilk yardım malzemesi var. Eklenebilecekler içme suyu, duvar süsü, cam vazo ve fotoğraf albümü." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="padding:8px">Çantada olanlar</th><th scope="col" style="padding:8px">Eklenebilecekler</th></tr></thead>
      <tbody><tr><td style="padding:8px">Fener<br>Düdük<br>İlk yardım malzemesi</td><td style="padding:8px">İçme suyu<br>Duvar süsü<br>Cam vazo<br>Fotoğraf albümü</td></tr></tbody>
    </table>`,
    govde: "Asya çantaya hangi malzemeyi eklemelidir?",
    siklar: ["İçme suyu", "Duvar süsü", "Cam vazo", "Fotoğraf albümü"],
    dogru: "A",
    cozum: "Afet sonrasında temiz suya ulaşmak zorlaşabilir. İçme suyu, çantada bulunması gereken temel malzemelerden biridir."
  },
  {
    no: 57,
    kazanim: "SB.4.3.6.",
    zorluk: "orta",
    metin: "<p>Bir deprem sırasında Umut evin salonunda. Hemen yanında sağlam bir masa var. Masa pencereden ve devrilebilecek eşyalardan uzakta.</p>",
    govde: "Umut sarsıntı sürerken nasıl davranmalıdır?",
    siklar: [
      "Merdivene doğru koşup binadan çıkmalıdır.",
      "Masanın yanında ayakta durup sarsıntının bitmesini beklemelidir.",
      "Masanın altında çömelip neler olduğunu görmek için başını korumadan beklemelidir.",
      "Masanın altında çökmeli, başını ve ensesini koruyacak biçimde kapanmalı ve masanın ayağına tutunmalıdır."
    ],
    dogru: "D",
    cozum: "Umut güvenli yerde çök-kapan-tutun hareketini yaparak başını ve ensesini korur. Bu duruşu sarsıntı bitene kadar sürdürür."
  },
  {
    no: 58,
    kazanim: "SB.4.3.6.",
    zorluk: "zor",
    metin: "<p>Depremden sonra aile üyeleri bulundukları binalardan güvenle çıktı. Yaralanan yok. Evin yanındaki meydanın yolu kapalı. Parka giden yaya yolu ise açık ve görevliler bu yolun güvenli olduğunu bildirdi.</p>",
    gorsel: `<table role="img" aria-label="Aile afet planı. İlk buluşma noktası Çınar Meydanı, belirlenmiş toplanma alanı. İlk noktaya ulaşılamazsa Güneş Parkı, belirlenmiş diğer toplanma alanı. Haberleşme kişisi şehir dışında yaşayan teyze." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr><th colspan="2" style="padding:8px;background:#eff6ff;color:#1d4ed8">Aile afet planı</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">İlk buluşma noktası</th><td>Çınar Meydanı (toplanma alanı)</td></tr>
        <tr><th scope="row" style="padding:6px">İlk noktaya ulaşılamazsa</th><td>Güneş Parkı (diğer toplanma alanı)</td></tr>
        <tr><th scope="row" style="padding:6px">Haberleşme kişisi</th><td>Şehir dışında yaşayan teyze</td></tr>
      </tbody>
    </table>`,
    govde: "Aile, plana uymak ve telefon hatlarını gereksiz yere meşgul etmemek istiyor. Ne yapmalıdır?",
    siklar: [
      "Çınar Meydanı'na kapalı yoldan gitmeli ve teyzeye kısa mesaj göndermeli.",
      "Güneş Parkı'na açık yoldan gitmeli ve teyzeye kısa mesaj göndermeli.",
      "Güneş Parkı'na açık yoldan gitmeli ve her aile üyesi teyzeyi ayrı ayrı aramalı.",
      "Evin önünde buluşmalı ve teyzeye kısa mesaj göndermeli."
    ],
    dogru: "B",
    cozum: "Meydana giden yol kapalı olduğundan aile, plandaki diğer toplanma alanı olan parka gider. Nerede olduklarını kısa mesajla bildirmeleri, gereksiz aramalarla hatları meşgul etmelerini önler."
  },
  {
    no: 59,
    kazanim: "SB.4.3.6.",
    zorluk: "zor",
    metin: "<p>Bir aile, depremden önce evi gözden geçiriyor. Yüksek dolap duvara bağlı değil. Yatağın üstündeki rafta ağır kutular var. Koridordaki ayakkabılık çıkışı daraltıyor. Yetişkinlerden yalnız biri gaz vanası ile elektrik sigortasının yerini biliyor.</p>",
    govde: "Hangi hazırlık planı evde fark edilen <b>dört sorunu da</b> giderir?",
    siklar: [
      "Dolabı duvara sabitlemek, kutuları alt rafa taşımak, koridoru boşaltmak ve yetişkinlere vana ile sigortanın yerini göstermek",
      "Dolabı duvara sabitlemek, kutuları alt rafa taşımak, ayakkabılığı koridorda bırakmak ve yetişkinlere vana ile sigortanın yerini göstermek",
      "Dolabın yalnız kapaklarını kilitlemek, kutuları alt rafa taşımak, koridoru boşaltmak ve yetişkinlere vana ile sigortanın yerini göstermek",
      "Dolabı duvara sabitlemek, kutuları üst rafta bırakmak, koridoru boşaltmak ve yetişkinlere vana ile sigortanın yerini göstermek"
    ],
    dogru: "A",
    cozum: "Dolap sabitlenir ve ağır kutular aşağı alınır. Koridor boşaltılınca çıkış açık kalır. Yetişkinler vana ve sigortanın yerini önceden öğrenir."
  },
  {
    no: 60,
    kazanim: "SB.4.3.6.",
    zorluk: "orta",
    metin: "<p>Dört öğrenci, afet güvenliği panosu için birer öneri yazdı.</p>",
    gorsel: `<table role="img" aria-label="Afet güvenliği panosu. Sel: Su basan yola girmeden yüksek ve güvenli bir yere git. Heyelan: Toprağın kaydığı yamaçtan uzaklaş. Çığ: Uyarı verilen karlı yamacın eteğinde bekle. Bina yangını: Binadan çıkmak için asansörü kullan." style="border-collapse:collapse;width:100%;border:1px solid #cbd5e1;text-align:left">
      <thead><tr style="background:#eff6ff;color:#1d4ed8"><th scope="col" style="padding:8px">Afet</th><th scope="col" style="padding:8px">Öğrencinin önerisi</th></tr></thead>
      <tbody>
        <tr><th scope="row" style="padding:6px">Sel</th><td>Su basan yola girmeden yüksek ve güvenli bir yere git.</td></tr>
        <tr><th scope="row" style="padding:6px">Heyelan</th><td>Toprağın kaydığı yamaçtan uzaklaş.</td></tr>
        <tr><th scope="row" style="padding:6px">Çığ</th><td>Uyarı verilen karlı yamacın eteğinde bekle.</td></tr>
        <tr><th scope="row" style="padding:6px">Yangın</th><td>Binadan çıkmak için asansörü kullan.</td></tr>
      </tbody>
    </table>`,
    govde: "Panodaki <b>iki yanlış öneri</b> hangisinde güvenli davranışlarla değiştirilmiştir?",
    siklar: [
      "Selde suyun çekilmesini yolun üzerinde bekle. Yangında güvenli çıkış yolunu kullan.",
      "Heyelanda kayan toprağı görmek için yamaca yaklaş. Çığ uyarısı verilen yamaçtan uzak dur.",
      "Çığ uyarısı verilen yamaçtan uzak dur. Yangında asansör yerine güvenli çıkış yolunu kullan.",
      "Çığ uyarısı verilen yamacın üst bölümüne tırman. Yangında güvenli çıkış yolunu kullan."
    ],
    dogru: "C",
    cozum: "Çığ uyarısı verilen yamacın eteği de tehlikelidir. Yangında asansöre binmeden güvenli çıkış yolu izlenir. Panodaki sel ve heyelan önerileri güvenlidir."
  }
];
