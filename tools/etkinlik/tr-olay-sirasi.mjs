// T.4.3.x Okuduğu metindeki olayların oluş sırasını belirler. — KAZANIM KODU DOĞRULANMALI (yıllık plandan).
// Kaynak sıra: Türkçe Avcı s. 137–142 "Olayların Oluş Sırası".
// Yıllık plan: 18. hafta — TARİH DOĞRULANMALI (YillikPlan/ bu kopyada yok).
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#fff3e6"/>
  <text x="180" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="#a8521a">Zaman Şeridi Atölyesi</text>
  <g stroke="#7a3d12" stroke-width="3" fill="#ffffff">
    <path d="M30 92h300"/>
    <circle cx="60" cy="92" r="13" fill="#ffd9a8"/><circle cx="140" cy="92" r="13" fill="#ffd9a8"/>
    <circle cx="220" cy="92" r="13" fill="#ffd9a8"/><circle cx="300" cy="92" r="13" fill="#ffd9a8"/>
  </g>
  <g font-size="13" font-weight="700" fill="#7a3d12" text-anchor="middle">
    <text x="60" y="97">1</text><text x="140" y="97">2</text><text x="220" y="97">3</text><text x="300" y="97">4</text>
  </g>
  <g font-size="11" fill="#7a3d12" text-anchor="middle">
    <text x="60" y="118">önce</text><text x="140" y="118">sonra</text><text x="220" y="118">daha sonra</text><text x="300" y="118">en son</text>
  </g>
  <text x="180" y="142" text-anchor="middle" font-size="12" fill="#a8521a">Karışan olayları doğru sıraya diz!</text>
</svg>`;

export default {
  id: 'tr-olay-sirasi',
  ad: 'Zaman Şeridi Atölyesi',
  ders: 'Turkce', dersAd: 'Türkçe', tur: 'etkinlik',
  hedef: 'Turkce/olaysirasi.html',
  giris: 'Defne ile dedesi eski bir sandık buldu. Sandıktan çıkan mektubun sayfaları karışmış! Defne\'nin dedesi şöyle diyor: "Olayları doğru sıraya dizersek mektup yeniden okunur hâle gelir." Atölyeye gir ve karışan olayları zaman şeridine yerleştir.',
  kapak,
  bolumler: [
    { ad: '1. Durak · Sıra sözcükleri', sorular: [
      { id: 'o1', tur: 'bosluk', kazanim: 'T.4.3', ozet: 'Oluş sırası bildiren sözcükler',
        soru: 'Bilgi kartını tamamla. Kartları boşluklara sürükle.',
        metin: 'Bir metinde olayların hangisinin daha ___ olduğunu anlamak için zaman bildiren sözcüklere bakarız. "Önce" sözcüğü ilk olan olayı, "___" sözcüğü ise en son olan olayı gösterir. Olayları sıraya dizerken ___ sıralarını izleriz.',
        dogru: ['erken', 'en sonunda', 'zaman'],
        celdirici: ['uzun', 'birden'],
        ipucu: 'Hangi sözcük bir olayın en sonda olduğunu söyler?',
        aciklama: 'Zaman bildiren sözcükler olayların sırasını gösterir: önce → sonra → daha sonra → en sonunda.' },
      { id: 'o2', tur: 'grupla', kazanim: 'T.4.3', ozet: 'Önce mi, sonra mı bildiriyor',
        soru: 'Sözcükleri doğru sepete taşı.',
        gruplar: ['Önceliği bildirir', 'Sonralığı bildirir'],
        kartlar: [
          { t: 'ilk olarak', g: 0 }, { t: 'önce', g: 0 }, { t: 'başlangıçta', g: 0 }, { t: 'en başta', g: 0 },
          { t: 'ardından', g: 1 }, { t: 'daha sonra', g: 1 }, { t: 'en sonunda', g: 1 }, { t: 'ertesi gün', g: 1 }],
        ipucu: 'Sözcüğü bir cümlenin başına koy: olay en başta mı oluyor, daha geç mi?',
        aciklama: '"İlk olarak, önce, başlangıçta, en başta" bir olayın erken olduğunu; "ardından, daha sonra, en sonunda, ertesi gün" daha geç olduğunu gösterir.' },
      { id: 'o3', tur: 'dogruyanlis', kazanim: 'T.4.3', ozet: 'Oluş sırası hakkında yargılar',
        soru: 'Kartlara dokun; doğru mu yanlış mı karar ver.',
        ifadeler: [
          ['Olaylar bazen oluş sırasıyla anlatılmaz.', true, 'Yazar bazen sonu önce anlatır, sonra geriye döner. Bu yüzden zaman sözcüklerine dikkat etmek gerekir.'],
          ['"Ertesi gün" sözcüğü, olayın bir gün sonra olduğunu gösterir.', true, 'Doğru. "Ertesi gün" bir sonraki günü anlatır.'],
          ['Olayların sırasını bulmak için metni okumaya gerek yoktur, başlığa bakmak yeter.', false, 'Başlık yalnız konuyu sezdirir. Sırayı bulmak için metindeki olayları ve zaman sözcüklerini okumak gerekir.'],
          ['"Önce" ve "sonra" sözcükleri olayların sırasını belirlememize yardım eder.', true, 'Doğru. Bu sözcükler zaman bildirir.'],
        ],
        ipucu: 'Her cümleyi okurken "metni okumadan bunu bilebilir miyim?" diye sor.',
        aciklama: 'Oluş sırasını bulmak için metindeki olayları ve zaman bildiren sözcükleri birlikte okuruz.' },
    ]},
    { ad: '2. Durak · Karışan sayfalar', sorular: [
      { id: 'o4', tur: 'sirala', kazanim: 'T.4.3', ozet: 'Kısa metinde olay sırası',
        soru: 'Defne\'nin sabahını anlatan cümleleri doğru sıraya diz.',
        ogeler: [
          'Defne sabah zilin sesiyle uyandı.',
          'Yüzünü yıkayıp kahvaltı masasına oturdu.',
          'Çantasını hazırlayıp kapıdan çıktı.',
          'Okul servisine binip sınıfına ulaştı.'],
        ipucu: 'Bir insan sabah ilk olarak ne yapar?',
        aciklama: 'Olaylar günlük akışa göre sıralanır: uyanmak → kahvaltı → çantayı hazırlamak → okula gitmek.' },
      { id: 'o5', tur: 'sirala', kazanim: 'T.4.3', ozet: 'Zaman sözcüklerinden sıra bulma',
        soru: 'Bu cümlelerde zaman sözcükleri var. Cümleleri olayların oluş sırasına göre diz.',
        ogeler: [
          'İlk olarak dede sandığın kilidini açtı.',
          'Ardından sandıktan eski bir mektup çıktı.',
          'Daha sonra Defne mektubun sayfalarını tek tek düzeltti.',
          'En sonunda ikisi mektubu baştan sona okudu.'],
        ipucu: 'Cümlelerin başındaki sözcükleri oku: ilk olarak, ardından, daha sonra, en sonunda.',
        aciklama: 'Cümle başlarındaki zaman sözcükleri sırayı doğrudan söyler: ilk olarak → ardından → daha sonra → en sonunda.' },
      { id: 'o6', tur: 'secmeli', kazanim: 'T.4.3', ozet: 'Anlatım sırası ile oluş sırası farkı',
        soru: 'Metin şöyle başlıyor: "Mektubu okuduktan sonra Defne çok duygulandı. Sandığı o sabah dedesiyle birlikte tavan arasında bulmuşlardı."\n\nBu metinde ÖNCE olan olay hangisidir?',
        secenekler: [
          'Defne\'nin duygulanması',
          'Sandığın tavan arasında bulunması',
          'Mektubun okunması'],
        dogru: 1,
        ipucu: 'Eylemlerin zamanına bak: hangisi daha eski bir zamanı anlatıyor?',
        aciklama: 'Yazar sonu önce anlatmıştır. "Bulmuşlardı" sözcüğü sandığın bulunmasının en erken olay olduğunu gösterir. Anlatım sırası ile oluş sırası her zaman aynı değildir.' },
    ]},
    { ad: '3. Durak · Hikâye ustası', sorular: [
      { id: 'o7', tur: 'sirala', kazanim: 'T.4.3', ozet: 'Uzun metinde olay sırası',
        soru: 'MEKTUP: "Babam gençken köyden şehre taşındı. Şehirde küçük bir marangoz atölyesi açtı. Atölyede yaptığı ilk sandığı kızına, yani anneme armağan etti. Yıllar sonra o sandık tavan arasına kaldırıldı. Geçen hafta torunum Defne ile sandığı orada bulduk."\n\nMektuptaki olayları doğru sıraya diz.',
        ogeler: [
          'Dedenin babası köyden şehre taşındı.',
          'Şehirde küçük bir marangoz atölyesi açtı.',
          'Atölyede yaptığı ilk sandığı kızına armağan etti.',
          'Yıllar sonra o sandık tavan arasına kaldırıldı.',
          'Geçen hafta Defne ile dedesi sandığı tavan arasında buldu.'],
        ipucu: 'Mektubu baştan sona oku; olaylar orada sırayla anlatılıyor.',
        aciklama: 'Olaylar zamanda ileri doğru akar: taşınma → atölyenin açılması → sandığın yapılması → tavan arasına kaldırılması → bulunması.' },
      { id: 'o8', tur: 'bosluk', kazanim: 'T.4.3', ozet: 'Sıra sözcükleriyle metin tamamlama',
        soru: 'Defne\'nin hikâyeyi anlattığı paragrafı tamamla. Kartları boşluklara sürükle.',
        metin: '___ dedemle tavan arasına çıktık. Orada tozlu bir sandık gördük. ___ sandığın kapağını açtık. ___ içinden çıkan mektubu birlikte okuduk.',
        dogru: ['İlk olarak', 'Daha sonra', 'En sonunda'],
        celdirici: ['Oysaki', 'Çünkü'],
        ipucu: 'Olaylar hangi sırayla oldu? Kartları o sıraya göre yerleştir.',
        aciklama: 'Paragrafta olaylar sırayla anlatılır: ilk olarak çıkıldı, sonra sandık görüldü, daha sonra açıldı, en sonunda mektup okundu.' },
      { id: 'o9', tur: 'secmeli', kazanim: 'T.4.3', ozet: 'Araya giren olayı bulma',
        soru: '"Defne mektubu okudu. Okumadan önce ellerini yıkadı, çünkü kâğıt çok eskiydi."\n\nBu iki cümleye göre olayların doğru sırası hangisidir?',
        secenekler: [
          'Mektup okundu → eller yıkandı',
          'Eller yıkandı → mektup okundu',
          'İkisi aynı anda oldu'],
        dogru: 1,
        ipucu: '"Okumadan önce" ne anlama geliyor?',
        aciklama: '"Okumadan önce ellerini yıkadı" cümlesi, el yıkamanın okumadan daha erken olduğunu söyler. Cümlenin yazılış sırası ile oluş sırası aynı değildir.' },
      { id: 'o10', tur: 'isaretle', kazanim: 'T.4.3', sutun: 2, ozet: 'Zaman bildiren sözcükleri seçme',
        soru: 'Olayların sırasını gösteren bütün sözcükleri işaretle.',
        ogeler: [
          { t: 'ilk olarak', dogru: true },
          { t: 'güzelce' },
          { t: 'ardından', dogru: true },
          { t: 'en sonunda', dogru: true },
          { t: 'sessizce' },
          { t: 'ertesi sabah', dogru: true },
          { t: 'birlikte' },
          { t: 'daha sonra', dogru: true }],
        ipucu: 'Sözcük "ne zaman?" sorusuna mı, "nasıl?" sorusuna mı cevap veriyor?',
        aciklama: '"İlk olarak, ardından, en sonunda, ertesi sabah, daha sonra" zaman bildirir. "Güzelce, sessizce, birlikte" ise işin nasıl yapıldığını anlatır, sırayı göstermez.' },
    ]},
  ],
};
