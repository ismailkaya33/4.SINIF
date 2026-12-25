// T.4.4.9. Formları yönergelerine uygun doldurur.
const purtuk = `<g stroke="#25221e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="m22 30-16-6 11 18" fill="#ac7951"/>
  <ellipse cx="32" cy="33" rx="17" ry="13" fill="#e8c396"/>
  <circle cx="44" cy="22" r="12" fill="#b88359"/>
  <path d="M36 26q8-8 17-3q-2 9-11 10" fill="#f9e5c9" stroke="none"/>
  <path d="m55 22 8 4-9 3" fill="#f5b95d"/>
  <circle cx="48" cy="20" r="2" fill="#25221e" stroke="none"/>
  <path d="m38 37 24-19 4 5-24 19-7 2z" fill="#f5b95d"/>
  <path d="M23 32q12-7 20 6-11 6-20-1M29 46l-3 5m12-6 3 6" fill="#ac7951"/>
</g>`;

const kapak = `<svg class="yardim-kapak" viewBox="0 0 520 232" width="520" style="max-width:100%;height:auto" role="img" aria-label="Yardım Masası tabelasının altında tahta bir masa, form kâğıtları, kalemlik ve kalem tutan serçe Pürtük.">
  <rect width="520" height="232" rx="24" fill="#f8edd8"/>
  <path d="M0 180h520v28q0 24-24 24H24Q0 232 0 208z" fill="#e9d4b4"/>
  <g stroke="#25221e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M126 145h20v70h-20zm244 0h20v70h-20z" fill="#ac7951"/>
    <path d="M117 132h286l28 19H90z" fill="#f0cb98"/>
    <path d="M90 151h341v21H90z" fill="#ca9061"/>
    <path d="M111 162h55m183 0h48" fill="none"/>
    <rect x="111" y="18" width="298" height="48" rx="8" fill="#d3e6dc"/>
    <path d="m157 116 94-2 15 29-105 3z" fill="#fff8e9"/>
    <path d="m172 108 84 4-4 26-89-4z" fill="#fffdf7"/>
    <path d="m185 116 6 .3-.5 5-6-.3zm-2 8 6 .3-.5 5-6-.3zm15-5 39 2m-41 6 32 2" fill="none" stroke-width="1.6"/>
    <path d="m329 117-9-24 5-2 11 25m6 0 5-26 6 1-5 27" fill="#f5b95d"/>
    <path d="M322 111h33l-5 30h-23z" fill="#8eb9a8"/>
  </g>
  <text x="260" y="50" fill="#25221e" text-anchor="middle" font-size="27" font-weight="800">YARDIM MASASI</text>
  <g transform="translate(263 77) scale(1.08)">${purtuk}</g>
</svg>`;

const simgeler = {
  kitap: '<path d="M5 10q12-3 19 4v21q-8-6-19-3zM24 14q7-7 19-4v22q-11-3-19 3" fill="#d3e6dc"/><path d="m11 18 7 1m-7 5 7 1m12-6 7-1m-7 7 7-1" fill="none"/>',
  kulup: '<path d="m24 5 5 12 14 1-11 9 3 14-11-8-12 8 4-14-11-9 14-1z" fill="#f5d492"/>',
  arama: '<circle cx="19" cy="18" r="12" fill="#d3e6dc"/><path d="m28 27 13 13m-24-28q-5 1-5 6" fill="none"/>',
  spor: '<circle cx="24" cy="23" r="17" fill="#f5d492"/><path d="M7 23h34M24 6v34M14 9q16 14 0 28M34 9q-16 14 0 28" fill="none"/>',
};

const simge = tur => `<svg viewBox="0 0 48 46" width="48" height="46" aria-hidden="true"><g stroke="#25221e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${simgeler[tur]}</g></svg>`;

const kusGorseli = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 56">${purtuk}</svg>`;
const svgUrl = cizim => `url("data:image/svg+xml,${encodeURIComponent(cizim)}")`;
const rehberStili = `<style>
  #sk .sk-maskot, #sk .sk-maskot-kucuk {
    background: #f8edd8 ${svgUrl(kusGorseli)} center / contain no-repeat;
    border-radius: 50%;
  }
  #sk .sk-maskot { aspect-ratio: 72 / 56; align-self: center; }
  #sk .sk-maskot img, #sk .sk-maskot-kucuk img { visibility: hidden; }
</style>`;

const satir = (alan, deger, y = 0) => `<g transform="translate(0 ${y})">
  <path d="M1 1h438v42H1zm164 0v42" fill="none" stroke="#25221e" stroke-width="1.5"/>
  <text x="10" y="28" font-size="18" font-weight="700">${alan}</text>
  <text x="176" y="28" font-size="18">${deger}</text>
</g>`;

// Üçüncü parametre, formun üstünde duran yönerge cümlesidir (kazanım "yönergelerine uygun" diyor).
const form = (baslik, satirlar, yonerge = '') => {
  const ek = yonerge ? 24 : 0;
  const etiket = [baslik, yonerge && `Yönerge: ${yonerge}`, satirlar.map(([alan]) => alan).join(', ')]
    .filter(Boolean).join('. ');
  return `<svg viewBox="0 0 460 ${47 + ek + satirlar.length * 44}" width="430" style="height:auto" role="img" aria-label="${etiket}.">
  <rect x="1" y="1" width="458" height="${45 + ek + satirlar.length * 44}" rx="9" fill="#fffaf0" stroke="#25221e" stroke-width="2"/>
  <text x="230" y="28" text-anchor="middle" font-size="21" font-weight="800">${baslik}</text>
  ${yonerge ? `<text x="230" y="49" text-anchor="middle" font-size="15" font-style="italic">${yonerge}</text>` : ''}
  <g transform="translate(10 ${38 + ek})">${satirlar.map(([alan, deger], i) => satir(alan, deger, i * 44)).join('')}</g>
</svg>`;
};

const kayipSatirlari = [
  ['Eşyanın adı *', 'Suluk', false],
  ['Rengi *', '', true],
  ['Kaybolduğu yer', 'Yeşil', true],
  ['İmza *', 'İmzalı', false],
  ['Tarih *', '2026/12/29', true],
];

// Ortak işaretleme düğmelerinin her biri, formun dokunulabilir bir SVG satırıdır.
const kayipFormu = `${form('Kayıp Suluk Bildirimi', [])}<style>
  #sk .sk-soru[data-tur="isaretle"] .sk-yonerge { display: none; }
  #sk .sk-soru[data-tur="isaretle"] .sk-sahne {
    max-width: 440px;
    margin: 14px auto 0;
    grid-template-columns: minmax(0, 1fr);
    gap: 5px;
  }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne {
    width: 100%;
    min-height: 44px;
    aspect-ratio: 10;
    padding: 0;
    border-radius: 6px;
    background-color: #fffaf0;
  }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--form-satiri) center / 100% 100% no-repeat;
  }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne.isaretli { background-color: #d3e6dc; }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne b { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  ${kayipSatirlari.map(([alan, deger], i) => `
    #sk .sk-soru[data-tur="isaretle"] .sk-nesne[data-i="${i}"] {
      --form-satiri: ${svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 44" preserveAspectRatio="none" font-family="system-ui">${satir(alan, deger)}</svg>`)};
    }`).join('')}
  @media (forced-colors: active) {
    #sk .sk-soru[data-tur="isaretle"] .sk-nesne { aspect-ratio: auto; padding: 6px; }
    #sk .sk-soru[data-tur="isaretle"] .sk-nesne::before { display: none; }
    #sk .sk-soru[data-tur="isaretle"] .sk-nesne b { position: static; width: auto; height: auto; overflow: visible; clip-path: none; font-size: 16px; }
  }
</style>`;

const istasyon = (ad, tur, rehber, sorular) => ({
  ad,
  sorular: sorular.map(({ gorsel, ...soru }) => ({
    kazanim: 'T.4.4.9.',
    rehber: `Pürtük: ${rehber}`,
    gorsel: `${rehberStili}${gorsel || simge(tur)}`,
    ...soru,
  })),
});

export default {
  id: 'tr-form-doldurma',
  ad: 'Yardım Masası: Form Doldurma',
  ders: 'Turkce',
  dersAd: 'Türkçe',
  tur: 'etkinlik',
  hedef: 'Turkce/formdoldurma.html',
  renk: '#315f50',
  giris: 'Nehir ile Toprak okulun girişinde bir Yardım Masası kurdu. Arkadaşlarının formları hatalar yüzünden geri dönüyor. Hangi kutuya ne yazılır, önce ne okunur? Nehir, Toprak ve kalemini kapıp masaya konan serçe Pürtük’le formları düzelt.',
  selam: 'Pürtük: İlk kâğıt geldi! Yönerge, formun sana ne yapacağını söyleyen cümledir.',
  kapak: rehberStili + kapak,
  bolumler: [
    istasyon('Yönergeyi Oku', 'kitap', 'Önce yönergeyi oku, sonra kutulara bak.', [
      {
        id: 'b1', tur: 'secmeli', ozet: 'Büyük harf yönergesinde İ/I ayrımını görme',
        yanilgi: 'buyuk-harf',
        gorsel: form('Kütüphane Üye Kayıt Formu', [
          ['Adı *', ''], ['Soyadı *', ''], ['İmza *', ''], ['Tarih *', ''],
        ], 'Adı ve soyadı büyük harfle yazınız.'),
        soru: 'Nehir üç kütüphane kaydına bakıyor. Formda “Adı ve soyadı büyük harfle yazınız.” deniyor. Emel Işık, İrem Akın ve Eren Uzun için yazılan kayıtlardan hangisi yönergeye uymaz?',
        secenekler: ['EMEL / IŞIK', 'IREM / AKIN', 'EREN / UZUN'],
        dogru: 1,
        ipucu: 'Her harfi noktasıyla birlikte incele. Küçük i’nin büyüğü ile küçük ı’nın büyüğü aynı harf değil.',
        aciklama: 'İrem’in adı i ile başlar; büyük yazılınca noktası durur ve İREM olur. “IREM” yazımında nokta düşmüş. Işık ise ı ile başlar, büyüğü noktasız IŞIK’tır.',
      },
      {
        id: 'b2', tur: 'dogruyanlis', ozet: 'Tek kutu ve işaret türü yönergelerini birlikte okuma',
        yanilgi: 'cok-secenek',
        soru: 'Toprak’a okuma saati seçim fişi geldi. “Yalnız bir kutucuğu ✓ ya da X ile işaretleyiniz.” Serra öğleden sonraki saati istiyor. Her öneri için Doğru ya da Yanlış seç.',
        ifadeler: [
          ['Öğleden sonra kutusuna bir X koyabilir.', true, 'Fiş, ✓ ve X işaretlerinden birini kullanmaya izin veriyor.'],
          ['Sabaha X, öğleden sonraya ✓ koyabilir.', false, 'Bu fişte X de bir seçim işareti. İki kutu birden seçilmiş olur.'],
        ],
        ipucu: 'İki işaretin bu fişte ne anlama geldiğini cümleden çıkar.',
        aciklama: 'Serra öğleden sonrayı istiyor. O kutuya ✓ ya da X koyar. Sabah kutusu boş kalır.',
      },
      {
        id: 'b3', tur: 'eslestir', ozet: 'Yönergeleri formda yapılacak işlerle eşleştirme',
        yanilgi: 'yonerge-okumadi',
        soru: 'Nehir, gezici kütüphane başvurusundaki üç yönergeyi ayırdı. Her birini anlattığı işle eşleştir.',
        ciftler: [
          ['Kısaltma kullanmayınız.', 'Kelimeleri tam yaz.'],
          ['Okunaklı yazınız.', 'Yazın rahatça okunsun.'],
          ['Tarihi gün/ay/yıl biçiminde yazınız.', 'İlk sayı kaçıncı günde olduğunu göstersin.'],
        ],
        ipucu: 'Her cümle yazının başka bir özelliğini anlatıyor. Kelimenin uzunluğunu, yazının görünüşünü ve sayıların sırasını ayır.',
        aciklama: 'Kısaltmayınca kelimeyi tam yazarsın. Okunaklı yazıda harfler kolay seçilir. Gün/ay/yıl biçiminde örneğin 28/12/2026 yazılır.',
      },
      {
        id: 'b4', tur: 'secmeli', ozet: 'Zorunlu alanı ve kısaltma kuralını birlikte uygulama',
        yanilgi: 'zorunlu-bos',
        soru: 'Gezici kitap sergisi fişinde “Sınıfı *” ve “Açıklama” alanları var. Yıldızlı alan zorunlu. Yönergede “Şube adını kısaltmayınız.” yazıyor. Pelin 4. sınıfın Mavi Şubesinde. Hangi kayıt uygun?',
        secenekler: [
          'Sınıfı: 4. sınıf Mav. Şubesi / Açıklama: boş',
          'Sınıfı: boş / Açıklama: 4. sınıf Mavi Şubesi',
          'Sınıfı: 4. sınıf Mavi Şubesi / Açıklama: boş',
        ],
        dogru: 2,
        ipucu: 'Bir şıkkı seçmeden önce hem yıldızı hem şube adının nasıl yazıldığını denetle.',
        aciklama: 'Pelin’in sınıfı yıldızlı alana yazılır. “Mavi Şubesi” tam yazılır. Açıklama için bir bilgi verilmemiş ve bu alan isteğe bağlı.',
      },
    ]),
    istasyon('Doğru Kutuya', 'kulup', 'Her bilginin kendi kutusu var. Alan adlarını oku.', [
      {
        id: 'b5', tur: 'grupla', ozet: 'Soyadı önce yazma yönergesine göre alanları ayırma',
        yanilgi: 'yanlis-alan',
        gorsel: form('Tiyatro Kulübü Başvuru Formu', [
          ['Soyadı *', ''], ['Adı *', ''], ['Tarih *', ''], ['İmza *', ''],
        ], 'Soyadı satırı adın üstündedir. Tarihi gün/ay/yıl yazınız.'),
        soru: 'Tiyatro kulübüne Duru Kaya başvuruyor. Bu formda soyadı satırı adın üstünde. Başvuru günü 29 Aralık 2026. Duru imzasını da atacak. Kartları doğru kutulara taşı.',
        gruplar: ['Soyadı', 'Adı', 'Tarih', 'İmza'],
        kartlar: [{ t: 'Kaya', g: 0 }, { t: 'Duru', g: 1 }, { t: '29/12/2026', g: 2 }, { t: 'Duru’nun attığı imza', g: 3 }],
        ipucu: 'Kutuların sırası her formda aynı olmaz. Bir ad yazmakla imza atmak da iki ayrı iş.',
        aciklama: '“Kaya” Soyadı kutusuna, “Duru” Adı kutusuna yazılır; bu formda soyadı önce geliyor. 29 Aralık 2026, Tarih alanına 29/12/2026 diye yazılır. İmza alanını Duru kendi eliyle imzalar.',
      },
      {
        id: 'b6', tur: 'bosluk', ozet: 'Formda boş kalan iki alanı verilen bilgilerle tamamlama',
        yanilgi: 'yanlis-alan',
        soru: 'Resim kulübüne Ada Şen yazılıyor. Sınıfı 4/B. Veli adı Ekin Şen. Toprak, Adı ve Veli adı satırlarının boş kaldığını gördü. Kartları boşluklara sürükle.',
        metin: 'Adı: ___ · Soyadı: Şen · Sınıfı: 4/B · Veli adı: ___',
        dogru: ['Ada', 'Ekin Şen'],
        celdirici: ['Şen', 'Ada Şen'],
        ipucu: 'Hazır yazılmış Soyadı satırına bak. Veli adı satırının hangi kişiyi sorduğunu düşün.',
        aciklama: 'Adı kutusuna Ada gelir. Şen zaten Soyadı kutusunda. Veli adı için formda verilen Ekin Şen kartını kullanırız.',
      },
      {
        id: 'b7', tur: 'eslestir', ozet: 'Doğum tarihi, başvuru tarihi ve açıklamayı ayırma',
        yanilgi: 'yanlis-alan',
        soru: 'Bahçe kulübüne Fırat katılmak istiyor. 6 Nisan 2016’da doğdu. Formu 30 Aralık 2026’da veriyor. Açıklamaya tohum ekmek istediğini yazacak. Form, tarihleri gün/ay/yıl biçiminde istiyor. Her alana yazılacak bilgiyi eşleştir.',
        ciftler: [
          ['Doğum tarihi', '06/04/2016'],
          ['Başvuru tarihi', '30/12/2026'],
          ['Açıklama', 'Tohum ekmek istiyor.'],
        ],
        ipucu: 'Ayların yıl içindeki sırasını say: Nisan kaçıncı ay, Aralık kaçıncı ay? Sonra hangi tarihin doğduğu gün olduğunu düşün.',
        aciklama: 'Nisan yılın 4. ayı, o yüzden 6 Nisan 2016 → 06/04/2016 ve bu Fırat’ın doğum tarihi. Aralık 12. aydır; formu verdiği gün 30/12/2026. Açıklama satırında Fırat kulüpte ne yapmak istediğini anlatır.',
      },
      {
        id: 'b8', tur: 'grupla', ozet: 'Başvuranın ve görevlinin dolduracağı alanları ayırma',
        yanilgi: 'yetkili-alani',
        gorsel: form('Müzik Kulübü Kayıt Formu', [
          ['Adı *', ''], ['Sınıfı *', ''], ['Kayıt numarası', ''], ['Onay', ''],
        ], 'Kayıt numarası ve onay, görevli tarafından doldurulacaktır.'),
        soru: 'Müzik kulübüne Çağla, 4/A sınıfından başvuruyor. Elinde 18 yazan bir sıra fişi var ve bunu kayıt numarası sanıyor. Formdaki alanları, kimin dolduracağına göre ayır.',
        gruplar: ['Çağla doldurur', 'Görevli doldurur'],
        kartlar: [
          { t: 'Adı', g: 0 }, { t: 'Kayıt numarası', g: 1 }, { t: 'Sınıfı', g: 0 }, { t: 'Onay', g: 1 },
        ],
        ipucu: 'Formun üstündeki yönerge, bu kutuları kimin dolduracağını söylüyor. Bir numarayı bilmek onu yazma hakkı vermez.',
        aciklama: 'Çağla, adını ve sınıfını yazar. Kayıt numarası ile onayı görevliye bırakır. Sıra fişindeki 18, kayıt numarasının yerine geçmez.',
      },
    ]),
    istasyon('Hata Avı', 'arama', 'Her satırı yönergeyle karşılaştır. Hata saklanıyor olabilir.', [
      {
        id: 'b9', tur: 'isaretle', ozet: 'Suluk bildirimindeki üç hatalı satırı bulma',
        yanilgi: 'tarih-bicimi',
        sutun: 1,
        gorsel: kayipFormu,
        soru: 'Nehir, yeşil suluğun bahçede kaybolduğunu öğrendi. Bildirim 29 Aralık 2026’da yapıldı. Yıldızlı alanlar zorunlu. Tarih gün/ay/yıl biçiminde yazılmalı. Formdaki hatalı satırların hepsine dokun.',
        ogeler: kayipSatirlari.map(([alan, deger, dogru]) => ({ t: `${alan}: ${deger || 'boş'}`, dogru })),
        ipucu: 'Her satırı alan adıyla ve soru metnindeki yönergeyle karşılaştır.',
        aciklama: 'Rengi satırı zorunlu ve oraya “Yeşil” yazılır. Kaybolduğu yer “Bahçe” olmalı. Bildirim tarihi 29/12/2026 diye yazılır.',
      },
      {
        id: 'b10', tur: 'secmeli', ozet: 'Hatalı seçimi, hatanın nedeniyle birlikte saptama',
        yanilgi: 'cok-secenek',
        soru: 'Atkı bildiriminde “Eşyanın türü için yalnız bir kutucuğu X ile işaretleyiniz.” yazıyor. Formda Atkı ve Bere kutularında X var. Açıklamada “Ucu çizgili” yazıyor. Hata hangisi ve neden?',
        secenekler: [
          'Açıklama yanlış. Eşya türü oraya yazılmalı.',
          'İşaretin biçimi yanlış. X yerine ✓ konmalı.',
          'İşaretin sayısı yanlış. Tek kutu seçilmeli.',
        ],
        dogru: 2,
        ipucu: 'İşaretin şekliyle seçilen kutu sayısını ayrı ayrı denetle.',
        aciklama: 'X, formun istediği işaret. Ama iki X iki seçim demek. Yalnız Atkı kutusunu işaretleriz. “Ucu çizgili” bilgisi eşyanın bulunmasına yardım eder.',
      },
      {
        id: 'b11', tur: 'dogruyanlis', ozet: 'İmza, tarih ve istenmeyen bilgiyi kontrol etme',
        yanilgi: 'imza-eksik',
        soru: 'Toprak, kayıp kalem kutusu bildirimini inceledi. Formun sonunda İmza * boş, Tarih * dolu. Açıklamada kutunun sarı olduğu yazıyor. Form telefon istemiyor. Teslimden önce hangi öneriler geçerli?',
        ifadeler: [
          ['Tarih yazıldığı için imza boş kalabilir.', false, 'İmza için ayrı bir alan var ve yıldızlı. Bu hâliyle form kabul edilmez.'],
          ['Açıklamaya telefon numarası eklemeye gerek yok.', true, 'Form telefon istemiyor. Kalem kutusunun sarı olduğunu yazmak onu tanıtmaya yeter.'],
        ],
        ipucu: 'Önce formun sonunda eksik kutu var mı bak. Sonra formun istemediği bir bilgi eklenmeli mi diye düşün.',
        aciklama: 'İmza ve tarih formun sonunda ayrı ayrı kontrol edilir. Bu formda imza eksik. Sarı renk tarife yeter, telefon yazılmaz.',
      },
      {
        id: 'b12', tur: 'dogruyanlis', ozet: 'Büyük harf ve görevliye ayrılan kutuyu birlikte denetleme',
        yanilgi: 'yetkili-alani',
        soru: 'Eldiven bildiriminde “Adı ve soyadı büyük harfle yazınız.” ve “Eşyanın teslim edildiği tarih görevli tarafından doldurulacaktır.” yazıyor. Işıl Tunç, ad satırına IŞIL, soyadına Tunç yazmış. Teslim tarihine de bugünün tarihini yazmış.',
        ifadeler: [
          ['Adı uygun, soyadı TUNÇ diye yazılmalı.', true, 'Büyük harf yönergesi iki satır için de geçerli.'],
          ['Teslim tarihi doğru yazılmış, kalabilir.', false, 'Eldiven henüz teslim edilmedi. O satırı, eşyayı veren görevli doldurur.'],
        ],
        ipucu: 'Yönergelerde hangi alanlardan söz ediliyor? İki cümleyi sırayla formla karşılaştır.',
        aciklama: 'IŞIL doğru yazılmış, soyadı da TUNÇ olmalı. Teslim tarihi satırı boş kalır; oraya eşyayı teslim eden görevli, teslim günü yazar.',
      },
    ]),
    istasyon('Yardım Masası Açık', 'spor', 'Son kâğıtlar masada. Teslimden önce bir kez daha oku.', [
      {
        id: 'b13', tur: 'sirala', ozet: 'Formu okumadan teslime kadar adımları sıralama',
        yanilgi: 'yonerge-okumadi',
        soru: 'Toprak, basketbol kursu başvurusunu silinti yapmadan doldurmak için bir plan hazırladı. Adımları baştan sona sırala.',
        ogeler: [
          'Formun tamamını ve yönergeleri oku.',
          'Hangi bilgiyi hangi alana yazacağını düşün.',
          'Bilgileri yönergeye göre kutulara yaz.',
          'İmza ve tarih dâhil tüm alanları kontrol et.',
          'Formu görevliye ver.',
        ],
        ipucu: 'Elindeki kâğıdın alt satırlarında da kural olabilir. Kalemi eline almadan neleri bilmelisin?',
        aciklama: 'Kâğıdın tamamını okuyup kutuları planlamak silintiyi azaltır. Bilgileri yazınca son kez kontrol et, sonra teslim et.',
      },
      {
        id: 'b14', tur: 'kisa', ozet: 'Verilen hayalî doğum tarihini gün/ay/yıl biçiminde yazma',
        yanilgi: 'tarih-bicimi',
        gorsel: form('Yüzme Kursu Katılım Formu', [
          ['Adı · Soyadı *', ''], ['Doğum tarihi *', ''], ['İmza *', ''], ['Tarih *', ''],
        ], 'Tarihleri gün/ay/yıl biçiminde yazınız.'),
        soru: 'Nehir’e Kuzey’in yüzme formu geldi. Kuzey 3 Ekim 2016’da doğdu. Form 30 Aralık 2026’da verilecek. Kuzey’in doğum tarihini gün/ay/yıl biçiminde yaz. Gün ve ay iki, yıl dört rakam olsun.',
        sayi: false,
        yerTutucu: 'GG/AA/YYYY',
        dogru: '03/10/2016',
        ipucu: 'Kutunun adına bakıp iki tarihten birini seç. Bir rakamlı günü yazarken yönergedeki rakam sayısını hatırla.',
        aciklama: 'Kuzey’in doğum tarihi 03/10/2016. Gün için 03, Ekim için 10 yazılır. Aralık ayındaki tarih formun teslim günü.',
      },
      {
        id: 'b15', tur: 'grupla', ozet: 'Voleybol formundaki zorunlu ve isteğe bağlı alanları ayırma',
        yanilgi: 'zorunlu-bos',
        gorsel: form('Voleybol Kursu Katılım Formu', [
          ['Adı · Soyadı *', ''], ['Grubu *', ''], ['Açıklama', ''], ['İmza *', ''],
        ], 'Yıldızlı (*) alanların doldurulması zorunludur.'),
        soru: 'Toprak voleybol kursu formuna bakıyor. Formdaki alanların hangisini boş geçebileceğine karar ver ve kartları ayır.',
        gruplar: ['Doldurulmalı', 'Boş kalabilir'],
        kartlar: [{ t: 'Adı · Soyadı', g: 0 }, { t: 'Grubu', g: 0 }, { t: 'Açıklama', g: 1 }, { t: 'İmza', g: 0 }],
        ipucu: 'Kartların üstünde işaret yok. Karar vermeden önce formun kendisine bak: hangi satırların yanında yıldız duruyor?',
        aciklama: 'Formda Adı · Soyadı, Grubu ve İmza satırlarının yanında yıldız var; üçü de doldurulur. Açıklama yıldızsız, bu yüzden boş kalabilir.',
      },
      {
        id: 'b16', tur: 'secmeli', ozet: 'Formun istemediği ev adresini paylaşmama',
        yanilgi: 'gereksiz-bilgi',
        gorsel: form('Masa Tenisi Kursu Formu', [
          ['Adı · Soyadı *', ''], ['Grubu *', ''], ['İmza *', ''], ['Tarih *', ''],
        ], 'Yalnız yukarıdaki alanları doldurunuz.'),
        soru: 'Masa tenisi formu ad, soyadı, grup, imza ve tarih istiyor. Ayça bunların hepsini yazmış, ama kâğıdın kenarına ev adresini de eklemiş. Nehir, formu teslim etmeden önce Ayça’ya ne önermeli?',
        secenekler: [
          'Adres kalsın. Gerekirse görevli oradan okur.',
          'Temiz bir forma yalnız istenen bilgileri geçir.',
          'Adresin altına telefon numarasını da eklesin.',
        ],
        dogru: 1,
        ipucu: 'Formun yönergesi hangi alanlardan söz ediyor? Kâğıdın kenarına yazılan bir bilgi de teslim edilmiş olur.',
        aciklama: 'Ayça temiz bir forma yalnız istenen alanları yazar. Görevlinin kaydı yapması için bu bilgiler yeterli. Ev adresi ve telefon gibi bilgiler, form istemedikçe paylaşılmaz.',
      },
    ]),
  ],
};
