// Teknolojik ürünlerin güvenli ve bilinçli kullanımı.
// Kazanım: SB.4.4.3 — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Yıllık plan: 19. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
// KVKK notu: Etkinlikte gerçek ad, adres, telefon ya da öğrenci bilgisi istenmez; örnekler uydurmadır.
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eefaf2"/>
  <text x="180" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#1f7a4d">Güvenli Kullanım Ekibi</text>
  <g stroke="#17603b" stroke-width="3" fill="#ffffff">
    <path d="M70 46 l32 12 v24 q0 22 -32 32 q-32 -10 -32 -32 v-24 z" fill="#c9f0da"/>
    <path d="M58 76 l10 10 l18 -20" fill="none" stroke-width="4"/>
    <rect x="150" y="48" width="56" height="76" rx="8" fill="#c9f0da"/>
    <rect x="158" y="58" width="40" height="52" rx="3"/>
    <rect x="252" y="54" width="76" height="50" rx="5" fill="#c9f0da"/>
    <path d="M252 104h76l10 12h-96z" fill="#a8e3c3"/>
  </g>
  <text x="180" y="142" text-anchor="middle" font-size="12" fill="#1f7a4d">Kullanım kılavuzunu oku, güvenle kullan</text>
</svg>`;

export default {
  id: 'sos-teknoloji-guvenlik',
  ad: 'Güvenli Kullanım Ekibi',
  ders: 'Sosyal', dersAd: 'Sosyal Bilgiler', tur: 'etkinlik',
  hedef: 'Sosyal/teknolojiguvenlik.html',
  giris: 'Okulda "Güvenli Kullanım Ekibi" kuruldu. Ekip, sınıflara teknolojik ürünlerin güvenli kullanımını anlatacak. Sen de ekibe katıl: önce kuralları öğren, sonra sınıf panosu için doğru uyarıları seç.',
  kapak,
  bolumler: [
    { ad: '1. Görev · Kullanım kılavuzu', sorular: [
      { id: 'g1', tur: 'bosluk', kazanim: 'SB.4.4.3', ozet: 'Kullanım kılavuzunun önemi',
        soru: 'Ekip panosundaki bilgi kartını tamamla.',
        metin: 'Bir ürünü ilk kez kullanmadan önce ___ okunmalıdır. Kılavuzda ürünün nasıl kullanılacağı ve hangi ___ dikkat edileceği yazar. Kurallara uyulmazsa ürün bozulabilir ya da ___ oluşabilir. Arıza durumunda ürüne kendimiz müdahale etmez, ___ haber veririz.',
        dogru: ['kullanım kılavuzu', 'tehlikelere', 'kaza', 'bir büyüğümüze'],
        celdirici: ['reklam', 'arkadaşımıza'],
        ipucu: 'Elektrikli bir aleti açmadan önce ne yapmalıyız?',
        aciklama: 'Kullanım kılavuzu ürünün güvenli kullanımını anlatır. Arızada kendimiz müdahale etmeyiz, bir büyüğümüze haber veririz.' },
      { id: 'g2', tur: 'grupla', kazanim: 'SB.4.4.3', ozet: 'Güvenli ve güvensiz davranış',
        soru: 'Davranışları doğru sepete taşı.',
        gruplar: ['Güvenli davranış', 'Güvensiz davranış'],
        kartlar: [
          { t: 'Fişi kuru elle prizden çekmek', g: 0 },
          { t: 'Ütüyü kullandıktan sonra fişini çekmek', g: 0 },
          { t: 'Kılavuzu okuyup kuralları öğrenmek', g: 0 },
          { t: 'Bozulan aleti bir büyüğe haber vermek', g: 0 },
          { t: 'Islak elle elektrikli alete dokunmak', g: 1 },
          { t: 'Prize metal bir cisim sokmak', g: 1 },
          { t: 'Şarjdaki telefonu yatağın içinde kullanmak', g: 1 }],
        ipucu: 'Su ve elektrik bir arada olursa ne olur?',
        aciklama: 'Kuru elle fiş çekmek, kullanım sonrası fişi çekmek, kılavuz okumak ve arızayı haber vermek güvenlidir. Islak elle dokunmak, prize cisim sokmak ve şarjdaki telefonu yatakta kullanmak tehlikelidir.' },
      { id: 'g3', tur: 'isaretle', kazanim: 'SB.4.4.3', sutun: 2, ozet: 'Elektrik güvenliği kurallarını seçme',
        soru: 'Elektrikli ürünleri kullanırken uyulması gereken bütün kuralları işaretle.',
        ogeler: [
          { t: 'Fişi kablosundan değil, fişin kendisinden tutarak çekmek', dogru: true },
          { t: 'Bir prize çok sayıda alet birden bağlamamak', dogru: true },
          { t: 'Cihazı su kaynağından uzakta kullanmak', dogru: true },
          { t: 'Kabloyu halının altından geçirmek' },
          { t: 'Hasarlı kabloyu bantla sarıp kullanmaya devam etmek' },
          { t: 'Kullanmadığın cihazın fişini çekmek', dogru: true }],
        ipucu: 'Halının altındaki kablo ezilirse ne olabilir?',
        aciklama: 'Fişi kendisinden tutup çekmek, prizi aşırı yüklememek, sudan uzak tutmak ve kullanılmayan cihazın fişini çekmek güvenlidir. Kabloyu halı altından geçirmek ve hasarlı kabloyu kullanmak yangın tehlikesi doğurur.' },
    ]},
    { ad: '2. Görev · Bilinçli kullanım', sorular: [
      { id: 'g4', tur: 'dogruyanlis', kazanim: 'SB.4.4.3', ozet: 'Bilinçli kullanım yargıları',
        soru: 'Kartlara dokun; doğru mu yanlış mı karar ver.',
        ifadeler: [
          ['Teknolojik ürünleri kullanırken belirli aralıklarla ara vermek gözlerimizi korur.', true, 'Doğru. Uzun süre ekrana bakmak gözleri yorar; ara vermek gerekir.'],
          ['İnternette tanımadığımız kişilere adımızı, adresimizi ve okulumuzu söyleyebiliriz.', false, 'Hayır. Kişisel bilgilerimizi tanımadığımız kişilerle asla paylaşmayız; bir büyüğümüze danışırız.'],
          ['Teknolojik ürünler enerji harcar; gereksiz kullanımdan kaçınmak tasarruf sağlar.', true, 'Doğru. Gereksiz açık kalan cihazlar elektrik harcar.'],
          ['Eski bir cep telefonunu çöp kutusuna atabiliriz.', false, 'Hayır. Elektronik atıklar doğaya zarar verir; özel toplama kutularına atılmalıdır.'],
        ],
        ipucu: 'Elektronik atıkların içinde doğaya zararlı maddeler var mı?',
        aciklama: 'Ekrana ara vermek, enerjiyi gereksiz harcamamak ve elektronik atıkları özel kutulara atmak bilinçli kullanımdır. Kişisel bilgiler tanımadığımız kişilerle paylaşılmaz.' },
      { id: 'g5', tur: 'secmeli', kazanim: 'SB.4.4.3', ozet: 'Doğru davranışı seçme',
        soru: 'Eda evde tost makinesini çalıştırırken içine sıkışan ekmeği görüyor. Makine hâlâ fişte takılı.\n\nEda\'nın yapması gereken en doğru davranış hangisidir?',
        secenekler: [
          'Çatalla ekmeği çıkarmak',
          'Önce fişi çekip bir büyüğünden yardım istemek',
          'Makineyi ters çevirip sallamak'],
        dogru: 1,
        ipucu: 'Makine fişteyken içine metal bir şey sokmak ne kadar tehlikeli olabilir?',
        aciklama: 'Elektrikli bir alete müdahale etmeden önce mutlaka fişi çekilir. Metal çatal sokmak elektrik çarpmasına yol açabilir. En doğrusu fişi çekip bir büyükten yardım istemektir.' },
      { id: 'g6', tur: 'eslestir', kazanim: 'SB.4.4.3', ozet: 'Ürün ile güvenlik kuralını eşleştirme',
        soru: 'Teknolojik ürünleri güvenlik kurallarıyla eşleştir.',
        ciftler: [
          ['Elektrikli ısıtıcı', 'Perde ve kâğıt gibi yanıcı şeylerden uzak tutulur'],
          ['Saç kurutma makinesi', 'Banyoda suya yakın kullanılmaz'],
          ['Bisiklet', 'Kask takılarak sürülür'],
          ['Mikrodalga fırın', 'İçine metal kap konmaz']],
        ipucu: 'Her ürünün kendine özgü tehlikesi var: yangın, su, düşme, kıvılcım.',
        aciklama: 'Isıtıcı yangın, saç kurutma makinesi elektrik çarpması, bisiklet düşme, mikrodalga kıvılcım tehlikesi taşır. Her biri için ayrı kural vardır.' },
    ]},
    { ad: '3. Görev · Pano hazırlığı', sorular: [
      { id: 'g7', tur: 'sirala', kazanim: 'SB.4.4.3', ozet: 'Yeni ürün kullanma adımları',
        soru: 'Yeni alınan bir teknolojik ürünü ilk kez kullanırken izlenecek adımları sıraya diz.',
        ogeler: [
          'Kutuyu açıp parçaları ve kullanım kılavuzunu çıkar.',
          'Kullanım kılavuzunu baştan sona oku.',
          'Ürünü kılavuzdaki gibi kur ve uygun bir yere yerleştir.',
          'Fişini takıp kurallara uyarak çalıştır.',
          'İşin bitince kapatıp fişini çek.'],
        ipucu: 'Kılavuzu ne zaman okumak gerekir: çalıştırmadan önce mi, sonra mı?',
        aciklama: 'Önce kutu açılır ve kılavuz okunur, sonra ürün kurulur, çalıştırılır ve iş bitince kapatılıp fişi çekilir.' },
      { id: 'g8', tur: 'isaretle', kazanim: 'SB.4.4.3', sutun: 2, ozet: 'Panoya yazılacak uyarıları seçme',
        soru: 'Sınıf panosuna yazılmaya uygun bütün uyarıları işaretle.',
        ogeler: [
          { t: 'Kullanım kılavuzunu okumadan cihazı çalıştırma.', dogru: true },
          { t: 'Ekran karşısında her 20 dakikada bir gözlerini dinlendir.', dogru: true },
          { t: 'Şifreni arkadaşlarınla paylaş.' },
          { t: 'Elektronik atıkları özel toplama kutularına at.', dogru: true },
          { t: 'Islak elle prize dokunma.', dogru: true },
          { t: 'İnternette tanımadığın kişilerle kişisel bilgilerini paylaşma.', dogru: true },
          { t: 'Bozulan cihazı kendin açıp tamir etmeye çalış.' }],
        ipucu: 'Panoya yalnız güvenli davranışı anlatan uyarılar yazılır.',
        aciklama: 'Kılavuz okumak, göz dinlendirmek, atıkları doğru atmak, ıslak elle prize dokunmamak ve kişisel bilgileri korumak güvenli kullanımdır. Şifre paylaşmak ve cihazı kendi başına tamir etmek tehlikelidir.' },
      { id: 'g9', tur: 'secmeli', kazanim: 'SB.4.4.3', ozet: 'Elektronik atık davranışı',
        soru: 'Ekip, evlerde kullanılmayan eski şarj aletleri ve kulaklıklar için bir öneri hazırlayacak.\n\nEn doğru öneri hangisidir?',
        secenekler: [
          'Evsel çöp kutusuna atılmalıdır.',
          'Bahçeye gömülmelidir.',
          'Elektronik atık toplama kutularına bırakılmalıdır.'],
        dogru: 2,
        ipucu: 'Bu aletlerin içinde doğaya ve suya karışabilecek maddeler var.',
        aciklama: 'Elektronik atıkların içinde doğaya zararlı maddeler bulunur. Bunlar evsel çöpe atılmaz, gömülmez; elektronik atık toplama kutularına bırakılır.' },
      { id: 'g10', tur: 'bosluk', kazanim: 'SB.4.4.3', ozet: 'Pano metnini tamamlama',
        soru: 'Pano metnini tamamla.',
        metin: 'Teknolojik ürünler hayatımızı kolaylaştırır. Ama güvenli kullanmak için önce ___ okunur, kurallara ___ . Cihazlar sudan ___ tutulur. Kullanılmayan ürünlerin fişi ___ . Böylece hem kendimizi koruruz hem de enerji ___ .',
        dogru: ['kılavuz', 'uyulur', 'uzak', 'çekilir', 'tasarrufu yaparız'],
        celdirici: ['reklam', 'yakın'],
        ipucu: 'Panodaki uyarıları hatırla.',
        aciklama: 'Güvenli kullanım: kılavuz okumak, kurallara uymak, sudan uzak tutmak, kullanılmayan cihazın fişini çekmek. Bu hem güvenlik hem de enerji tasarrufu sağlar.' },
    ]},
  ],
};
