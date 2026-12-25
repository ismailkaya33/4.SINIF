// Toplu taşıma araçlarını kullanma, yararları ve kuralları.
// Kazanım TG.4.1.10 — öğretmence onaylandı (2026-12-25).
// Portal karşılığı: Trafik/toplutasima.html (Durak durak).
// ÖRNEK AYRIMI: Portal otobüse BİNİŞ adımlarını, "bir otobüs 40 otomobil kadar taşır" hesabını,
// araç sınıflandırmasını (toplu taşıma / kişisel araç), yarar işaretlemesini, tutamak ve yer
// verme kurallarını kullanıyor. Bu kâğıt İNİŞ adımlarını, raylı/lastik tekerlekli ayrımını ve
// farklı davranış kurallarını alıyor. Yararlar iki yerde de geçer; burada trafik-çevre-bütçe
// başlıkları altında gruplanmıştır.
// AÇIK: "Okul servisinde emniyet kemeri takmak zorunludur" maddesi (dy) mevzuata dayanıyor ama
// öğretmence henüz doğrulanmadı.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Trafik',
  konu: 'Toplu Taşıma',
  baslik: 'Toplu Taşımayı Doğru Kullanmak',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Toplu taşıma neden önemli?',
        yonerge: 'Kesik çizgili kutulara uygun birer yarar yaz.',
        merkez: 'TOPLU TAŞIMA',
        dallar: [
          { ad: 'Trafiğe etkisi', alt: ['Yoldaki araç sayısı azalır', '[Sıkışıklık ve kaza riski düşer]'] },
          { ad: 'Çevreye etkisi', alt: ['[Egzoz gazı azalır, hava temizlenir]', 'Yakıt tasarrufu sağlanır'] },
          { ad: 'Bütçeye etkisi', alt: ['Yolculuk daha ucuza gelir', '[Park yeri arama derdi olmaz]'] },
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Araçları ayır',
        yonerge: 'Aşağıdaki toplu taşıma araçlarını nasıl çalıştıklarına göre doğru sütuna yaz.',
        gruplar: [
          { ad: 'Raylı sistemle çalışır', uyeler: ['metro', 'tramvay', 'banliyö treni', 'hızlı tren'] },
          { ad: 'Lastik tekerlekle çalışır', uyeler: ['otobüs', 'minibüs', 'dolmuş', 'okul servisi'] },
        ],
      },
      {
        tur: 'sema',
        baslik: 'Araçtan inerken',
        yonerge: 'Toplu taşıma aracından inerken şu sırayı izleriz. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Durağa yaklaşınca tutamağa tutunarak kapıya doğru ilerle.',
          'Araç tamamen durunca kapıdan dikkatlice in.',
          '[Kaldırımda bekle; araç gidince karşıya yaya geçidinden geç.]',
        ],
      },
    ],
    [
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Araç hareket hâlindeyken koltuklar arasında dolaşmak sakıncasızdır.', false],
          ['Okul servisinde emniyet kemeri takmak zorunludur.', true],
          ['Araçta yüksek sesle konuşmak öteki yolcuları rahatsız etmez.', false],
          ['Toplu taşımada bilet ya da kart olmadan yolculuk edilmez.', true],
          ['Aracın kapısı kapanırken elini kapı arasına uzatmak tehlikelidir.', true],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'DURAK',
        sorular: [
          { s: 'Vapurda yolculuk ederken en doğru davranış hangisidir?', sec: ['Küpeştenin üstüne çıkıp denize bakmak', 'Oturarak ya da tutunarak yolculuk etmek', 'Güverte kenarında koşmak'], d: 1 },
          { s: 'Metroda peron ile vagon arasındaki boşluk için ne yapılmalıdır?', sec: ['Boşluğa dikkat ederek adım atmak', 'Üstünden atlamak', 'Boşluğa bakmadan yürümek'], d: 0 },
          { s: 'Toplu taşıma kartını yanında bulundurmanın yararı nedir?', sec: ['Sıra beklemeden bindirir', 'Biniş daha hızlı ve düzenli olur', 'Araçta ayakta durmayı önler'], d: 1 },
          { s: 'Minibüste ücret öderken en uygun davranış hangisidir?', sec: ['Sürücü hareket hâlindeyken onu meşgul etmek', 'Parayı araca bırakıp inmek', 'Araç durakta dururken ödemek'], d: 2 },
          { s: 'Tramvay raylarının üzerinden geçerken ne yapmalıyız?', sec: ['Koşarak geçmek', 'İki yöne bakıp tramvay yokken geçmek', 'Telefona bakarak geçmek'], d: 1 },
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruyu tam cümlelerle cevapla.',
        sorular: [
          { s: 'Kalabalık bir otobüste bir yolcu, inecek kişilerin önünü kapatarak kapının önünde duruyor. Bu neden sorun olur? Ne yapılmalıdır?', satir: 2,
            cevap: 'İnecek yolcular zamanında inemez, kapıda itişme olur ve araç gecikir. Kapının önünde duran yolcu aracın arka tarafına doğru ilerlemeli, inenlerin geçmesine yol vermelidir.' },
        ],
      },
    ],
  ],
};
