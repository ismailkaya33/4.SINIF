// TG.4.1.10. Trafikte toplu taşıma araçlarını kullanmanın önemini kavrar.
// Yıllık plan: 17. hafta (11–15 Ocak), 1. Ünite: Trafikte Güvenlik.
// Not: Trafik etkinlikleri konuyu kendisi öğretir (kısa anlatım → uygulama → kontrol).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eaf7ff"/>
  <text x="180" y="22" text-anchor="middle" font-size="18" font-weight="700" fill="#1f6f8f">40 kişi, 1 otobüs!</text>
  <g stroke="#1f3f54" stroke-width="3">
    <rect x="30" y="44" width="190" height="56" rx="10" fill="#ffd166"/>
    <rect x="44" y="54" width="36" height="24" rx="4" fill="#cdeafd"/>
    <rect x="90" y="54" width="36" height="24" rx="4" fill="#cdeafd"/>
    <rect x="136" y="54" width="36" height="24" rx="4" fill="#cdeafd"/>
    <rect x="182" y="54" width="28" height="36" rx="4" fill="#cdeafd"/>
    <circle cx="70" cy="104" r="12" fill="#4b5559"/><circle cx="186" cy="104" r="12" fill="#4b5559"/>
  </g>
  <g stroke="#1f3f54" stroke-width="2" fill="#ffffff">
    <rect x="248" y="70" width="34" height="20" rx="4"/><circle cx="258" cy="92" r="6" fill="#4b5559"/><circle cx="274" cy="92" r="6" fill="#4b5559"/>
    <rect x="296" y="70" width="34" height="20" rx="4"/><circle cx="306" cy="92" r="6" fill="#4b5559"/><circle cx="322" cy="92" r="6" fill="#4b5559"/>
  </g>
  <path d="M20 118h320" stroke="#1f3f54" stroke-width="4" stroke-dasharray="14 10"/>
  <text x="180" y="140" text-anchor="middle" font-size="14" fill="#1f5f74">Daha az araç, daha az trafik, daha temiz hava</text>
</svg>`;

export default {
  id: 'trafik-toplu-tasima',
  ad: 'Toplu Taşıma Takımı',
  ders: 'Trafik', dersAd: 'Trafik Güvenliği', tur: 'etkinlik',
  hedef: 'Trafik/toplutasima.html',
  giris: 'Kaan ile Zehra, okula giderken her sabah aynı şeyi görüyor: uzun araç kuyrukları. Belediyeden gelen trafik görevlisi onlara bir soru soruyor: "Aynı yolu daha az araçla gitmenin yolu ne olabilir?" Takıma katıl ve cevabı birlikte bul.',
  kapak,
  bolumler: [
    { ad: '1. Durak · Neden toplu taşıma?', sorular: [
      { id: 'y1', tur: 'bosluk', kazanim: 'TG.4.1.10', ozet: 'Toplu taşıma tanımı',
        soru: 'Durakta asılı bilgi kartını tamamla. Kartları boşluklara sürükle.\n\nBİLGİ: Otobüs, metro, tramvay, vapur ve dolmuş gibi aynı anda çok sayıda yolcu taşıyan araçlara toplu taşıma araçları denir.',
        metin: 'Aynı anda çok sayıda ___ taşıyan otobüs, metro ve vapur gibi araçlara ___ araçları denir. Bu araçları kullanınca yollardaki araç sayısı ___ , hava kirliliği de ___ .',
        dogru: ['yolcu', 'toplu taşıma', 'azalır', 'azalır'],
        celdirici: ['yük', 'artar'],
        ipucu: 'Bir otobüs, 40 otomobilin taşıdığı kişiyi taşıyabilir.',
        aciklama: 'Toplu taşıma araçları çok yolcuyu birlikte taşır; böylece yolda daha az araç olur, trafik ve hava kirliliği azalır.' },
      { id: 'y2', tur: 'grupla', kazanim: 'TG.4.1.10', ozet: 'Toplu taşıma mı, kişisel araç mı',
        soru: 'Araçları doğru sepete taşı.',
        gruplar: ['Toplu taşıma aracı', 'Kişisel araç'],
        kartlar: [
          { t: 'Belediye otobüsü', g: 0 }, { t: 'Metro', g: 0 }, { t: 'Tramvay', g: 0 }, { t: 'Vapur', g: 0 },
          { t: 'Otomobil', g: 1 }, { t: 'Motosiklet', g: 1 }, { t: 'Bisiklet', g: 1 }],
        ipucu: 'Araçta aynı anda kaç kişi yolculuk edebiliyor?',
        aciklama: 'Otobüs, metro, tramvay ve vapur aynı anda çok yolcu taşır. Otomobil, motosiklet ve bisiklet bir ya da birkaç kişiliktir.' },
      { id: 'y3', tur: 'isaretle', kazanim: 'TG.4.1.10', sutun: 2, ozet: 'Toplu taşımanın yararları',
        soru: 'Toplu taşıma kullanmanın yararı olan bütün cümleleri işaretle.',
        ogeler: [
          { t: 'Yollardaki araç sayısı azalır, trafik sıkışıklığı düşer.', dogru: true },
          { t: 'Egzoz gazı azaldığı için hava daha temiz olur.', dogru: true },
          { t: 'Yolculuk masrafı artar, herkes daha çok para öder.' },
          { t: 'Trafik kazası tehlikesi azalır.', dogru: true },
          { t: 'Yakıt tüketimi azalır, enerji tasarrufu sağlanır.', dogru: true },
          { t: 'Park yeri sorunu büyür.' }],
        ipucu: '40 kişi tek otobüse binerse yolda kaç araç eksilir?',
        aciklama: 'Toplu taşıma trafiği, hava kirliliğini, yakıt tüketimini ve kaza tehlikesini azaltır; masrafı da kişi başına daha azdır. Park sorununu büyütmez, küçültür.' },
    ]},
    { ad: '2. Durak · Kurallar ve nezaket', sorular: [
      { id: 'y4', tur: 'sirala', kazanim: 'TG.4.1.10', ozet: 'Otobüse güvenli biniş adımları',
        soru: 'Zehra otobüse binerken izlemesi gereken adımları karıştırdı. Doğru sıraya koy.',
        ogeler: [
          'Durakta, kaldırımın üstünde ve beyaz çizginin gerisinde bekle.',
          'Otobüs tamamen durduktan sonra kapıya yaklaş.',
          'Önce inecek yolcuların inmesini bekle.',
          'Sıraya uyarak bin ve biletini okut.',
          'Boş koltuğa otur ya da tutamağa sıkıca tutun.'],
        ipucu: 'Araç hareket hâlindeyken kapıya yaklaşılmaz; inenler binenlerden önce geçer.',
        aciklama: 'Güvenli biniş: kaldırımda bekle, araç dursun, inenler insin, sırayla bin, tutun ya da otur.' },
      { id: 'y5', tur: 'dogruyanlis', kazanim: 'TG.4.1.10', ozet: 'Araç içi kurallar',
        soru: 'Otobüsteki davranış kartlarını oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Otobüs hareket hâlindeyken ayakta durulacaksa tutamağa sıkıca tutunulur.', true, 'Ani fren yapılırsa düşmemizi tutamak engeller.'],
          ['Yaşlı, hamile ve engelli yolculara yer verilir.', true, 'Öncelikli koltuklar onlar içindir; bu hem nezaket hem de bir haktır.'],
          ['Kafayı ya da kolu pencereden dışarı çıkarmak serbesttir.', false, 'Çok tehlikelidir; yoldan geçen bir araç ya da direk çarpabilir.'],
          ['Şoförle yolculuk sırasında uzun uzun sohbet edilir.', false, 'Şoförün dikkati dağılırsa kaza olabilir. Yolculuk sırasında şoför rahatsız edilmez.']],
        ipucu: 'Araçta güvenlik, hem kendimizi hem ötekileri düşünmektir.',
        aciklama: 'Tutunmak, yer vermek, camdan sarkmamak ve şoförü meşgul etmemek toplu taşımanın temel kurallarıdır.' },
      { id: 'y6', tur: 'secmeli', kazanim: 'TG.4.1.10', dogru: 1, ozet: 'İndikten sonra karşıya geçme',
        soru: 'Kaan otobüsten indi ve yolun karşısına geçmek istiyor. En güvenli davranış hangisidir?',
        secenekler: [
          'Otobüsün önünden hızlıca koşarak geçmek.',
          'Otobüs duraktan ayrılana kadar beklemek, sonra yaya geçidinden geçmek.',
          'Otobüsün arkasından, araçlara bakmadan geçmek.',
          'Durakta beklemeden hemen karşıya geçmek.'],
        ipucu: 'Duran otobüs, gelen araçları görmeni engeller; sürücüler de seni göremez.',
        aciklama: 'Duran bir aracın önünden ya da arkasından geçmek görüşü kapatır. Otobüs gidene kadar beklenir, sonra yaya geçidinden geçilir.' },
    ]},
    { ad: '3. Durak · Takım görevi', sorular: [
      { id: 'y7', tur: 'secmeli', kazanim: 'TG.4.1.10', dogru: 2, ozet: 'Araç sayısı karşılaştırma',
        soru: 'Bir okula her sabah 120 öğrenci geliyor. Hepsi ailesinin otomobiliyle gelirse yola 120 araç çıkıyor. Aynı öğrenciler 40\'ar kişilik servis otobüsleriyle gelirse yola kaç araç çıkar ve bu ne anlama gelir?',
        secenekler: [
          '40 araç çıkar; trafik aynı kalır.',
          '120 araç çıkar; fark olmaz.',
          '3 araç çıkar; yoldaki araç sayısı büyük ölçüde azalır, trafik rahatlar.',
          '60 araç çıkar; trafik iki katına çıkar.'],
        ipucu: '120 : 40 işlemini yap.',
        aciklama: '120 : 40 = 3 otobüs yeter. 120 araç yerine 3 araç demek, daha az sıkışıklık, daha az egzoz gazı ve daha az yakıt demektir.' },
      { id: 'y8', tur: 'eslestir', kazanim: 'TG.4.1.10', ozet: 'Durum – uygun araç',
        soru: 'Her yolculuk için en uygun toplu taşıma aracını eşleştir.',
        ciftler: [
          ['Şehir içinde yer altından, trafiğe takılmadan gitmek', 'Metro'],
          ['Boğazın ya da körfezin karşı yakasına geçmek', 'Vapur'],
          ['Şehirler arasında raylarla uzun yolculuk yapmak', 'Tren'],
          ['Mahalleden okula kısa mesafede gitmek', 'Belediye otobüsü']],
        ipucu: 'Yolculuk suda mı, yer altında mı, şehirler arasında mı?',
        aciklama: 'Her yolculuk için uygun toplu taşıma aracı farklıdır: metro yer altında, vapur suda, tren şehirler arasında, otobüs şehir içinde kullanılır.' },
      { id: 'y9', tur: 'secmeli', kazanim: 'TG.4.1.10', dogru: 0, ozet: 'Özet: önemi',
        soru: 'Takım raporunun son cümlesini yazacaksınız. Toplu taşımanın önemini en iyi anlatan cümle hangisidir?',
        secenekler: [
          'Toplu taşıma kullanmak trafiği, hava kirliliğini ve yakıt tüketimini azaltır; yolculuğu daha güvenli ve ucuz yapar.',
          'Toplu taşıma yalnız otomobili olmayan insanlar içindir.',
          'Toplu taşıma kullanmak yolculuğu her zaman uzatır, bu yüzden tercih edilmez.',
          'Toplu taşıma araçlarında kurallara uymak gerekmez.'],
        ipucu: 'Bugün öğrendiğin yararları hatırla.',
        aciklama: 'Toplu taşıma herkes içindir: trafiği ve kirliliği azaltır, enerji tasarrufu sağlar, kişi başına masrafı düşürür ve kazaları azaltır. Kurallara uyulması da güvenliğin bir parçasıdır.' },
    ]},
  ],
};
