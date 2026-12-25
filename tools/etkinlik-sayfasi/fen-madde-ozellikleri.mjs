// Maddeyi niteleyen gözlemlenebilir özellikler.
// Kazanım F.4.4.1.1 — DOĞRULANMALI (portal etkinliğinden alındı).
// Portal karşılığı: Fen/maddeozellikleri.html (Madde Dedektifleri).
// ÖRNEK AYRIMI: Portal saydamlık, suda yüzme-batma ve su emmeyi işliyor. Bu kâğıt sertlik-kırılganlık,
// esneklik, pürüzlülük ve sesle tanıma üzerinden gidiyor. Sünger, folyo, lastik ve cam portalda da
// geçiyor; sorular farklıdır ama örnek tamamen ayrık değildir.
// GÜVENLİK: Tat ve koku denemesi istenmez. Dokunma adımında kararı öğretmen verir;
// kırılganlık için çocuğa deneme yaptırılmaz, öğretmenin denemesi gözlenir.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Fen',
  konu: 'Maddenin Özellikleri',
  baslik: 'Maddeyi Tanıyan Özellikler',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Bir maddeyi nasıl tanırız?',
        yonerge: 'Maddeyi tanırken baktığımız özellikler gruplanabilir. Kesik çizgili kutulara uygun birer örnek yaz.',
        merkez: 'MADDEYİ TANIYAN ÖZELLİKLER',
        dallar: [
          { ad: 'Bakarak', alt: ['Renk, büyüklük, şekil', '[Mat mı, parlak mı]'] },
          { ad: 'Dokunarak', alt: ['Sert mi, yumuşak mı', '[Pürüzlü mü, düz mü]'] },
          { ad: 'Dinleyerek', alt: ['Vurulunca çıkardığı ses', '[Tok mu, çınlayıcı mı]'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Gözlem defteri',
        yonerge: 'Her madde için gözlenen özelliği ve bunu hangi duyuyla anladığımızı yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Madde', 'Gözlenen özellik', 'Hangi duyuyla anlaşılır'],
        genislik: ['28%', '40%', '32%'],
        satirlar: [
          ['Cam bardak', 'Saydam ve serttir', 'Görme ve dokunma'],
          ['Zımpara kâğıdı', '[Yüzeyi pürüzlüdür]', '[Dokunma]'],
          ['Alüminyum folyo', '[Parlaktır, kolay bükülür]', '[Görme ve dokunma]'],
          ['Metal üçgen çalpara', '[Vurulunca çınlar]', '[İşitme]'],
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Demir serttir ama kolay kırılmaz.', true],
          ['Sert maddeler hiçbir zaman kırılmaz.', false],
          ['Maddeleri duyu organlarımızla inceleyerek tanırız.', true],
        ],
      },
      {
        tur: 'sema',
        baslik: 'Madde incelerken izlenecek sıra',
        yonerge: 'Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Uzaktan bak: rengi, büyüklüğü, biçimi.',
          'Öğretmen güvenli derse dokun, yüzeyini incele.',
          '[Gözlemini deftere yaz, karşılaştır.]',
        ],
      },
    ],
    [
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Maddeleri ayır',
        yonerge: 'Aşağıdaki maddeleri doğru sütuna yaz.',
        gruplar: [
          { ad: 'Esnektir', uyeler: ['yay', 'sünger', 'balon', 'saç lastiği'] },
          { ad: 'Kırılgandır', uyeler: ['cam bilye', 'kiremit', 'yumurta kabuğu', 'porselen tabak'] },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'SERT',
        sorular: [
          { s: 'Metal kaşığa vurulunca çınlayan bir ses duyuluyor. Bu gözlemi hangi duyumuzla yaparız?', sec: ['İşitme', 'Tatma', 'Koklama'], d: 0 },
          { s: 'Aynı büyüklükteki iki topun biri zıplıyor, öteki zıplamıyor. Bu fark hangi özellikten gelir?', sec: ['Renklerinden', 'Esnekliklerinden', 'Büyüklüklerinden'], d: 1 },
          { s: 'Tanımadığın beyaz bir tozla karşılaşırsan ne yaparsın?', sec: ['Biraz tadarım', 'Koklarım', 'Dokunmadan bir yetişkine haber veririm'], d: 2 },
          { s: 'Bir maddenin kolay kırılıp kırılmadığını öğrenmenin en güvenli yolu nedir?', sec: ['Yere atıp denemek', 'Isırmak', 'Öğretmenin denemesini gözlemek'], d: 2 },
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Bakır tel bükülünce büküldüğü gibi kalır; lastik bant ise çekilip bırakılınca eski boyuna döner. Bu iki maddenin farkını yaz.', satir: 2,
            cevap: 'Bakır tel bükülebilir ama esnek değildir; verilen biçimi korur. Lastik bant esnektir; çekilip bırakılınca eski biçimine döner.' },
          { s: 'Bir çocuk bardak taşırken "Bu cam, dikkatli olmalıyım." diyor. Camın hangi özelliği bu dikkati gerektirir? Yaz.', satir: 2,
            cevap: 'Cam kırılgandır. Sert olmasına rağmen çarpınca ya da düşünce kolay kırılır, parçaları da keser.' },
        ],
      },
    ],
  ],
};
