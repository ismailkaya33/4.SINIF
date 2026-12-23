// T.4.3.17. Metnin ana fikri/ana duygusunu belirler. (şiirde ana duygu)
// Kaynak kitap sırası: Türkçe Avcı s. 123–128 "Şiir ve Ana Duygu" (17. hafta, 11–15 Ocak).
// Şiirlerin tamamı bu etkinlik için özgün yazılmıştır; kitaptan alıntı yoktur.
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fdf1f6"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#a63f72">Şiirin sesi, yüreğin duygusu</text>
  <g stroke="#7d2f55" stroke-width="3" fill="none">
    <rect x="96" y="40" width="168" height="86" rx="8" fill="#ffffff"/>
    <path d="M180 40v86"/>
  </g>
  <g stroke="#c98fae" stroke-width="3">
    <path d="M110 58h54M110 72h54M110 86h40M110 100h48"/>
    <path d="M196 58h54M196 72h44M196 86h54M196 100h36"/>
  </g>
  <g fill="#e07aa5"><circle cx="80" cy="52" r="7"/><circle cx="68" cy="66" r="5"/><circle cx="286" cy="60" r="7"/><circle cx="298" cy="74" r="5"/></g>
  <text x="180" y="142" text-anchor="middle" font-size="14" fill="#7d2f55">dize · kıta · uyak · ana duygu</text>
</svg>`;

// Şiir, soru metninin içinde değil ayrı bir kutuda gösterilir; böylece dizeler alt alta görünür.
const siir = (baslik, dizeler) => `<div style="border:3px solid #c98fae;border-radius:16px;background:#fff7fb;padding:14px 22px;max-width:430px;text-align:center;line-height:1.75;color:#5c2140;font-size:19px">
  <div style="font-weight:700;letter-spacing:1px;margin-bottom:10px;color:#a63f72">${baslik}</div>${dizeler.join('<br>')}</div>`;

const KIS_SABAHI = siir('KIŞ SABAHI', ['Camlarda buz çiçekleri,', 'Sobanın başında kedi.', 'Annem çayı demliyor,', 'Isındı evin içi.']);
const GIDEN_KUSLAR = siir('GİDEN KUŞLAR', ['Gökyüzünde dizi dizi,', 'Uzaklara gidiyorlar.', 'Bahçem yine sessiz kaldı,', 'Ben baharı bekliyorum.']);
const FIDAN = siir('FİDAN', ['Avluya bir fidan diktim,', 'Her sabah suyunu verdim.', 'İlk yaprağı çıktı bugün,', 'Yarın gölge verecek bana.']);

export default {
  id: 'tr-siir-ana-duygu',
  ad: 'Şiir Defteri: Ana Duyguyu Bul',
  ders: 'Turkce', dersAd: 'Türkçe', tur: 'etkinlik',
  hedef: 'Turkce/siiranaduygu.html',
  giris: 'Bilge, dedesinin tavan arasında eski bir şiir defteri buldu. Defterdeki şiirlerin altına "bu şiir bana ne hissettirdi?" diye notlar düşülmüş ama bazı notlar silinmiş. Bilge\'ye yardım et: her şiirin ana duygusunu birlikte bulalım.',
  kapak,
  bolumler: [
    { ad: '1. Sayfa · Şiirin dili', sorular: [
      { id: 's1', tur: 'bosluk', kazanim: 'T.4.3.17', ozet: 'Şiirin yapı terimleri',
        soru: 'Bilge defterin ilk sayfasındaki notu okuyor. Kartları doğru boşluklara sürükle.',
        metin: 'Şiirin her satırına ___ denir. Dizelerin oluşturduğu kümelere ___ denir. Şiiri okurken içimizde uyanan duyguya ise şiirin ___ denir.',
        dogru: ['dize', 'kıta', 'ana duygusu'],
        celdirici: ['konusu', 'olayı'],
        ipucu: 'Düz yazıda satır ve paragraf vardır; şiirde bunların adı başkadır.',
        aciklama: 'Şiirde satırın adı dize, satır kümesinin adı kıtadır. Şiirin bizde bıraktığı duyguya ana duygu denir; konu ise şiirin neden söz ettiğidir.' },
      { id: 's2', tur: 'eslestir', kazanim: 'T.4.3.17', ozet: 'Terim – anlam eşleştirme',
        soru: 'Şiir terimlerini anlamlarıyla eşleştir.',
        ciftler: [
          ['Dize', 'Şiirin bir satırı'],
          ['Kıta', 'Dizelerden oluşan küme'],
          ['Uyak', 'Dize sonlarındaki ses benzerliği'],
          ['Ana duygu', 'Şiirin okuyanda uyandırdığı asıl his']],
        ipucu: '"Uyak" sözcüğü ses benzerliğiyle ilgilidir.',
        aciklama: 'Dize satır, kıta satır kümesi, uyak dize sonlarındaki ses benzerliği, ana duygu ise şiirin bize hissettirdiğidir.' },
      { id: 's3', tur: 'grupla', kazanim: 'T.4.3.17', ozet: 'Duygu sözcüklerini ayırma',
        soru: 'Bir şiirin ana duygusu bir duygu sözcüğüyle anlatılır. Kartları doğru sepete taşı.',
        gruplar: ['Ana duygu olabilir', 'Ana duygu olamaz'],
        kartlar: [
          { t: 'Özlem', g: 0 }, { t: 'Sevinç', g: 0 }, { t: 'Umut', g: 0 }, { t: 'Huzur', g: 0 },
          { t: 'Kalem', g: 1 }, { t: 'Pazartesi', g: 1 }, { t: 'Üç kıta', g: 1 }],
        ipucu: 'Ana duygu bir histir; nesne ya da sayı değildir.',
        aciklama: 'Özlem, sevinç, umut ve huzur birer duygudur. Kalem bir nesne, pazartesi bir gün, "üç kıta" ise şiirin yapısıyla ilgili bir bilgidir.' },
    ]},
    { ad: '2. Sayfa · Şiiri oku, duyguyu bul', sorular: [
      { id: 's4', tur: 'secmeli', kazanim: 'T.4.3.17', dogru: 2, ozet: 'Kış Sabahı: ana duygu',
        gorsel: KIS_SABAHI,
        soru: 'Yukarıdaki şiiri oku. Bu şiirin ana duygusu hangisidir?',
        secenekler: ['Kış mevsimi', 'Yalnızlık', 'Huzur', 'Telaş'],
        ipucu: 'Şiirdeki ev nasıl bir yer? Şiirde yalnız kalan ya da acele eden biri var mı?',
        aciklama: 'Soba, demlenen çay ve "ısındı evin içi" sözleri sıcak, güvenli bir ev anlatır; bu da okuyana huzur verir. "Kış mevsimi" şiirin konusudur, duygusu değil.' },
      { id: 's5', tur: 'secmeli', kazanim: 'T.4.3.17', dogru: 1, ozet: 'Giden Kuşlar: ana duygu',
        gorsel: GIDEN_KUSLAR,
        soru: 'Yukarıdaki şiiri oku. Bu şiirin ana duygusu hangisidir?',
        secenekler: ['Sevinç', 'Özlem', 'Güz mevsimi', 'Merak'],
        ipucu: 'Kuşlar gidince geriye ne kalıyor? Son dizede şair ne yapıyor?',
        aciklama: 'Bahçenin sessiz kalması ve "ben baharı bekliyorum" dizesi, geride kalanın duyduğu özlemi anlatır. "Güz mevsimi" konudur, duygu değildir.' },
      { id: 's6', tur: 'secmeli', kazanim: 'T.4.3.17', dogru: 0, ozet: 'Fidan: ana duygu',
        gorsel: FIDAN,
        soru: 'Yukarıdaki şiiri oku. Bu şiirin ana duygusu hangisidir?',
        secenekler: ['Umut', 'Korku', 'Kıskançlık', 'Fidan dikmek'],
        ipucu: 'Son dize bugünden mi, yarından mı söz ediyor?',
        aciklama: 'Emek verilen fidanın yapraklanması ve "yarın gölge verecek bana" dizesi geleceğe bakar; bu da umuttur. "Fidan dikmek" şiirin konusudur.' },
      { id: 's7', tur: 'eslestir', kazanim: 'T.4.3.17', ozet: 'Dize – duygu eşleştirme',
        soru: 'Her dizeyi, okuyanda uyandırdığı duyguyla eşleştir.',
        ciftler: [
          ['"Zil çaldı, koştuk bahçeye hep birden."', 'Coşku'],
          ['"Mektubun hâlâ çekmecemde duruyor."', 'Özlem'],
          ['"Karanlıkta bir dal cama vurdu."', 'Korku'],
          ['"Yarın yine deneyeceğim, biliyorum."', 'Umut']],
        ipucu: 'Dizeyi içinden oku; aklına ilk gelen duyguyu seç.',
        aciklama: 'Şairin seçtiği sözcükler duyguyu taşır: "koştuk hep birden" coşku, "hâlâ duruyor" özlem, karanlıkta ses korku, "yarın yine deneyeceğim" umut verir.' },
    ]},
    { ad: '3. Sayfa · Şair gibi düşün', sorular: [
      { id: 's8', tur: 'dogruyanlis', kazanim: 'T.4.3.17', ozet: 'Şiir bilgisi doğru/yanlış',
        soru: 'Defterin arka sayfasındaki cümleleri oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Bir şiirin ana duygusu, şiirin bütününden anlaşılır.', true, 'Tek bir dizeye değil, şiirin tamamına bakarız.'],
          ['Her şiirde olaylar baştan sona anlatılır.', false, 'Şiirde çoğu zaman olay değil, duygu ve izlenim anlatılır.'],
          ['Şiirin başlığı ana duyguyu bulmakta yardımcı olabilir.', true, 'Başlık çoğu zaman şiirin konusunu sezdirir.'],
          ['Ana duygu, şiirin kaç kıtadan oluştuğuna bakılarak bulunur.', false, 'Kıta sayısı yapıyla ilgilidir; duyguyla bir ilgisi yoktur.']],
        ipucu: 'Duygu sayılarla değil, sözcüklerle taşınır.',
        aciklama: 'Ana duyguyu bulmak için şiirin tamamını okur, seçilen sözcüklere ve başlığa bakarız.' },
      { id: 's9', tur: 'sirala', kazanim: 'T.4.3.17', ozet: 'Ana duyguyu bulma adımları',
        soru: 'Bir şiirin ana duygusunu bulurken izlenecek adımları sıraya koy.',
        ogeler: [
          'Önce şiiri baştan sona, acele etmeden oku.',
          'Sonra bilmediğin sözcükleri tahmin et, gerekirse sözlükten bak.',
          'Ardından duygu taşıyan sözcüklerin altını çiz.',
          'En sonunda bu sözcüklerin birlikte anlattığı duyguyu söyle.'],
        ipucu: 'Adımların başındaki "önce, sonra, ardından, en sonunda" sözcükleri sırayı gösteriyor.',
        aciklama: 'Okumadan işaretleme, işaretlemeden karar verme: önce okuruz, sözcükleri anlarız, duygu taşıyanları buluruz ve en sonunda ana duyguyu söyleriz.' },
      { id: 's10', tur: 'secmeli', kazanim: 'T.4.3.17', dogru: 3, ozet: 'Hata bulma: ana duygu mu, konu mu',
        gorsel: GIDEN_KUSLAR,
        soru: 'Bilge, yukarıdaki şiirin altına ana duygu olarak "kuşlar" yazdı. Dedesi bunun doğru olmadığını söyledi. Dedesi neden haklıdır?',
        secenekler: [
          'Ana duygu her zaman iki sözcükle yazılır.',
          'Şiirde kuş sözcüğü yalnızca başlıkta geçmektedir.',
          'Ana duyguyu yalnızca şairin kendisi söyleyebilir.',
          'Kuşlar şiirin konusudur; ana duygu ise şiirin hissettirdiğidir.'],
        ipucu: 'Şiir neyden söz ediyor, bize ne hissettiriyor? Bu ikisi aynı şey midir?',
        aciklama: 'Konu "şiir neden söz ediyor?" sorusunun, ana duygu ise "şiir bana ne hissettiriyor?" sorusunun cevabıdır. Kuşlar konudur; ana duygu özlemdir.' },
    ]},
  ],
};
