// Tahta sürümü: Baski/_Kaynaklar/Türkçe/Atasözleri/kaynak/atasozudeyim.html
// Sözler, anlamlar ve seçenekler kâğıttaki sıradadır (yalnız tahta; kâğıt basılmaz).
const DEYIMLER = `<ol class="liste deyim-listesi">
  <li>burnu havada olmak</li><li>ağzı kulaklarına varmak</li><li>gözden düşmek</li>
  <li>kulak asmamak</li><li>eli ayağına dolaşmak</li><li>pireyi deve yapmak</li>
</ol>`;
const OKUMA = '10 Okuma ve Yorum';

export default {
  ders: 'Turkce', konu: 'Atasözleri', baslik: 'Atasözleri ve Deyimler Değerlendirme', tahtaTur: 'değerlendirme',
  tahtaCss: `
    .yanyana:has(.deyim-listesi){grid-template-columns:1fr 1.8fr;align-items:start}
    .gercek-deyim{display:none}
    .icerik:has(.gercek-deyim) .tablo :is(th,td):nth-child(n+3){text-align:center}
    .icerik:has(.gercek-deyim) .c.hucre:not(.acik){background:none;outline:none;position:relative;pointer-events:auto}
    .icerik:has(.gercek-deyim) .c.hucre:not(.acik)::after{content:'○';color:var(--yazi);position:absolute;inset:0;display:grid;place-items:center}
  `,
  sayfalar: [[
    { tur: 'siniflandir', baslik: '1 Sınıflama: Atasözü mü, Deyim mi? (10 puan)',
      yonerge: 'Sözlerin hepsi küçük harfle ve noktasız yazıldı. Atasözü ise **A**, deyim ise **D** sütunundaki yuvarlağı işaretle.',
      kelimeler: ['damlaya damlaya göl olur', 'gözden kaçırmak', 'ağaç yaşken eğilir', 'etekleri zil çalmak',
        'bugünün işini yarına bırakma', 'dili tutulmak', 'komşu komşunun külüne muhtaçtır', 'eli açık olmak',
        'sakla samanı gelir zamanı', 'kafa yormak'],
      gruplar: [
        { ad: 'A — Atasözü', uyeler: ['damlaya damlaya göl olur', 'ağaç yaşken eğilir', 'bugünün işini yarına bırakma',
          'komşu komşunun külüne muhtaçtır', 'sakla samanı gelir zamanı'] },
        { ad: 'D — Deyim', uyeler: ['gözden kaçırmak', 'etekleri zil çalmak', 'dili tutulmak', 'eli açık olmak', 'kafa yormak'] },
      ] },
    // eslestir sağ sütunu karıştırıp harf verir; kâğıtta burada sağa yazılan cevaplar 1–6'dır.
    { tur: 'bosluk', baslik: '2 Eşleştirme: Deyim ve Anlamı (12 puan)', numarasiz: true, ustHtml: DEYIMLER, ustYan: true,
      yonerge: 'Deyimin numarasını anlamının yanındaki kareye yaz. Sağdaki anlamlardan **biri boşta kalacak**.',
      maddeler: [
        '{6} Küçük bir sorunu olduğundan çok büyük göstermek',
        '{4} Söylenenleri önemsememek, dinlememek',
        '{1} Kendini başkalarından üstün görmek',
        '{—} Söylenenleri dikkatle dinlemek',
        '{5} Telaştan ne yapacağını şaşırmak',
        '{2} Çok sevinmek',
        '{3} Eski değerini ve sevgisini yitirmek',
      ] },
    { tur: 'bosluk', baslik: '3 Atasözünü Tamamla (10 puan)', yonerge: 'Atasözlerinin eksik bölümünü yaz. Bu soruda sözcük kutusu yok.',
      maddeler: ['Ayağını yorganına göre [uzat]', 'Bir elin nesi var, [iki elin sesi var]', 'Üzüm üzüme baka baka [kararır]',
        'Söz gümüşse [sükût altındır]', 'İşleyen demir [ışıldar]'] },
  ], [
    { tur: 'dy', baslik: '4 Doğru mu, Yanlış mı? (6 puan)',
      yonerge: 'Cümle doğruysa **D**, yanlışsa **Y** sütunundaki yuvarlağı işaretle.',
      maddeler: [
        ['a) Atasözlerinin söyleyeni belli değildir; halkın uzun deneyimlerinden doğmuştur.', true],
        ['b) "Göz boyamak" deyimi "bir şeyi renklendirmek" anlamına gelir.', false],
        ['c) "Gözü yolda kalmak" deyimi, birini ya da bir şeyi uzun süre özlemle beklemek demektir.', true],
        ['ç) Her deyim, atasözleri gibi bir öğüt verir.', false],
        ['d) "Dereyi görmeden paçaları sıvama" atasözü, sonucu belli olmayan bir iş için önceden telaşa kapılmamayı öğütler.', true],
        ['e) Deyimlerdeki sözcükleri eş anlamlılarıyla değiştirebiliriz; örneğin "baş göstermek" yerine "kafa göstermek" diyebiliriz.', false],
      ] },
    { tur: 'bosluk', baslik: '5 Boşluk Doldurma: Deyimi Cümleye Yerleştir (10 puan)',
      yonerge: 'Kutudaki deyimleri cümlelere uygun biçimde yaz. Deyimin sonunu cümleye göre değiştirmen gerekebilir (ör. "sevinmek → sevindi"). **İki deyim boşta kalacak.**',
      kutu: ['göz yummak', 'eli kulağında', 'kılı kırk yarmak', 'içi içine sığmamak', 'pabucu dama atılmak', 'ağzı açık kalmak', 'burnundan solumak'],
      maddeler: [
        "Bayram tatiline bir gün kala Ece'nin [içi içine sığmıyordu]; çantasını bile şimdiden hazırladı.",
        'Sihirbazın şapkadan güvercin çıkardığını gören çocukların [ağzı açık kaldı].',
        "Yeni oyuncak bisiklet gelince eski scooter'ın [pabucu dama atıldı].",
        'Vazonun kırıldığını gören annem öfkeden [burnundan soluyordu].',
        'Kar fırtınası [eli kulağında]; hemen eve dönelim.',
      ] },
    { tur: 'tablo', baslik: '6 Gerçek mi, Deyim mi? (6 puan)', ustHtml: '<span class="gercek-deyim"></span>',
      yonerge: 'Altı çizili söz **gerçek anlamıyla** kullanıldıysa **G**, **deyim** olarak kullanıldıysa **D** sütununu işaretle.',
      basliklar: ['#', 'Cümle', 'G', 'D'], genislik: ['5%', '83%', '6%', '6%'],
      satirlar: [
        ['a', 'Kardeşim evde hiçbir işe yardım etmiyor, __elini sıcak sudan soğuk suya sokmuyor__.', '○', '?✓'],
        ['b', 'Bulaşıkları yıkarken su çok ısınınca annem __elini soğuk suya soktu__.', '?✓', '○'],
        ['c', 'Yeni öğretmenimiz güler yüzüyle kısa sürede __hepimizin gönlünü kazandı__.', '○', '?✓'],
        ['ç', 'Rüzgâr birden sertleşince uçurtmamızın __ipi koptu__.', '?✓', '○'],
        ['d', 'Küçük kardeşim dondurma alalım diye bütün gün __başımın etini yedi__.', '○', '?✓'],
        ['e', 'Ağrısı geçmeyince doktor, kardeşimin __kulağına baktı__.', '?✓', '○'],
      ] },
  ], [
    { tur: 'coktan', baslik: '7 Çoktan Seçmeli (18 puan)',
      yonerge: 'Doğru seçeneği yuvarlak içine al. Dikkat: Bazı sorular "değildir / uygun değildir" diye soruyor.',
      sorular: [
        { s: '1. Aşağıdaki cümlelerin hangisinde "göz" sözcüğü bir __deyimin__ içinde kullanılmıştır?', d: 2,
          sec: ['Rüzgârda gözüme toz kaçtı.', 'Babam gözlüğü için göz doktoruna gitti.', 'Sınavdan önce notlarıma bir göz attım.', 'Kedimizin gözleri yemyeşildi.'] },
        { s: "2. Mert, harçlığının hepsini haftanın ilk günü harcadı. Cuma günü arkadaşlarıyla sinemaya gitmek isteyince parası kalmadığını gördü. Mert'e hangi atasözü öğüt olur?", d: 0,
          sec: ['Ak akçe kara gün içindir.', 'Acele işe şeytan karışır.', 'Görünen köy kılavuz istemez.', 'Bin işit, bir söyle.'] },
        { s: '3. "Birlikten kuvvet doğar." atasözüne aşağıdaki durumlardan hangisi __örnek olamaz__?', d: 2,
          sec: ['Sınıfça el ele verip okul bahçesini bir saatte temizlediler.', 'Köylüler imeceyle köy yolunu onardılar.',
            'Ayşe, bin parçalık yapbozu kimseden yardım almadan bitirdi.', 'Oyuncular birbirine pas vererek takımlarına galibiyet golünü attırdı.'] },
        { s: '4. "Sütten ağzı yanan yoğurdu üfleyerek yer." atasözüne en uygun davranış hangisidir?', d: 3,
          sec: ['Çorbası çok sıcak olan Arda, kaşığını üfleyerek içti.', 'Kahvaltıda yoğurt yemeyen Ece, süt içmeyi tercih etti.',
            'Hiç düşmemiş olan Can, buzlu yolda koşarak ilerledi.', 'Geçen kış buzda kayıp düşen Efe, bu kış ıslak zeminde bile çok dikkatli yürüyor.'] },
        { s: '5. Aşağıdakilerin hangisinde deyim, anlamına __uygun kullanılmamıştır__?', d: 1,
          sec: ["Hediyesini çok beğenen Defne'nin yüzü güldü.", 'Takımının kazandığını duyan Kaan sevinçten küplere bindi.',
            'Yarışı kazanan takımın sevinçten ayakları yerden kesildi.', "Duyduğu güzel haberle Selin'in gözleri parladı."] },
        { s: '6. Hangi atasözünün anlamı __yanlış__ açıklanmıştır?', d: 3,
          sec: ['Taşıma su ile değirmen dönmez: Bir iş, sürekli dışarıdan gelen yardımla yürütülemez.',
            'Ne ekersen onu biçersin: Ne yaparsan karşılığını ona göre görürsün.',
            'Tatlı dil yılanı deliğinden çıkarır: Güzel ve kibar konuşma zor işleri bile çözer.',
            'Her yiğidin bir yoğurt yiyişi vardır: Herkes yoğurdu farklı bir kaşıkla yer.'] },
      ] },
    { tur: 'tablo', baslik: '8 Eksik Organ Adı (6 puan)',
      yonerge: 'Her deyimde bir organ adı eksik. Anlamına bakarak boşluğa uygun organ adını yaz (ör. "__kulak__ asmamak").',
      basliklar: ['Deyim', 'Anlamı'], genislik: ['40%', '60%'],
      satirlar: [
        ['a) [yüzü] kızarmak', 'Utanmak, mahcup olmak'],
        ['b) [göz] ile kulak arasında', 'Çok kısa sürede, hemencecik'],
        ['c) [yüreği] pek olmak', 'Cesur, korkusuz olmak'],
        ['ç) [tırnağını] dişine takmak', 'Bir işi başarmak için büyük güçlüklere katlanarak çalışmak'],
        ['d) [kulak] kabartmak', 'Konuşulanları gizlice duymaya çalışmak'],
        ['e) [elini] çabuk tutmak', 'Bir işi hızlı yapmak, acele etmek'],
      ] },
  ], [
    { tur: 'yaz', baslik: '9 Karışık Sözcükler (6 puan)',
      yonerge: 'Sözcükleri sıraya koyarak atasözünü yaz, sonra anlamını kendi cümlenle açıkla.',
      sorular: [
        { s: 'muradına · derviş · ermiş · sabreden', cevap: 'Atasözü: **Sabreden derviş muradına ermiş.** Anlamı: Sabırla bekleyen, sonunda isteğine kavuşur.' },
        { s: 'olmaz · emek · yemek · olmadan', cevap: 'Atasözü: **Emek olmadan yemek olmaz.** Anlamı: Çalışmadan, emek vermeden kazanç elde edilmez.' },
      ] },
    { tur: 'metin', baslik: OKUMA + ' (10 puan)',
      metin: 'Zeynep, okulun bilim şenliği için bir rüzgâr gülü yapmaya karar verdi. İlk denemesinde kanatlar yamuk oldu, ikincisinde gövde devrildi. Ağabeyi gülerek "Bırak bu işi, bunun altından kalkamazsın." dedi. Zeynep ise ağabeyini dinlemedi, bildiğini okudu. Her akşam biraz çalıştı, hatalarını tek tek düzeltti. Şenlik günü rüzgâr gülü fırıl fırıl dönünce ağabeyi gözlerine inanamadı.' },
    { tur: 'yaz', baslik: OKUMA + ' — a) (4 puan)', sorular: [
      { s: 'a) Metinde geçen deyimlerden **ikisini** bul ve yaz.',
        cevap: 'Herhangi ikisi: altından kalkmak, bildiğini okumak, gözlerine inanamamak.' },
    ] },
    { tur: 'coktan', baslik: OKUMA + ' — b) (4 puan)', sorular: [
      { s: 'b) Aşağıdaki atasözlerinden hangisi metne en uygundur? İşaretle ve **nedenini** yaz.', d: 0,
        sec: ['Azimle sıçan duvarı deler.', 'Ateş olmayan yerden duman çıkmaz.', 'Yalnız taş duvar olmaz.', 'Çok bilen çok yanılır.'] },
    ] },
    { tur: 'yaz', baslik: OKUMA + ' — b) Gerekçe', sorular: [
      { s: 'Çünkü:', cevap: 'Zeynep vazgeçmeden, kararlılıkla çalışıp başardı.' },
    ] },
    { tur: 'yaz', baslik: OKUMA + ' — c) (2 puan)', sorular: [
      { s: "c) Sen Zeynep'in yerinde olsan ağabeyine ne cevap verirdin? Cevabında bir atasözü ya da deyim kullan.",
        cevap: 'Damlaya damlaya göl olur, her gün biraz çalışırsam bitiririm.' },
    ] },
    { tur: 'yaz', baslik: '11 Cümle Kurma (6 puan)',
      yonerge: 'Her deyimi **anlamına uygun** birer cümlede kullan. Anlamları: kulağına küpe olmak = bir öğüdü hiç unutmamak · ipe un sermek = bir işi yapmamak için bahaneler bulmak · taş çatlasa = en fazla, ne olursa olsun.',
      sorular: [
        { s: 'a) kulağına küpe olmak', cevap: 'Dedemin "Önce düşün, sonra konuş." sözü kulağıma küpe oldu.' },
        { s: 'b) ipe un sermek', cevap: 'Ödev yapmamak için ipe un seriyor.' },
        { s: 'c) taş çatlasa', cevap: 'Yürüyerek gitsek taş çatlasa on dakika sürer.' },
      ] },
  ]],
};
