// Öğretmenin verdiği PDF'ten ("Dedektif Çalışma Kâğıdı") uyarlandı.
const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce',
  konu:'Sebep-Sonuç ve Amaç-Sonuç Cümleleri', baslik: 'Dedektif Çalışma Kâğıdı — Sebep ve Amaç–Sonuç',
  tahtaAd: 'Sebep–Sonuç ve Amaç–Sonuç — Dedektif Çalışma Kâğıdı',
  css: '.ust h1{font-size:11.5pt}.liste>li{margin-bottom:2.4mm}.tablo td{padding:1.8mm 1.4mm}',
  sayfalar: [[
    b('metin', '🕵️ İpucu Çantam', {
      metin: [
        '"Niçin?" sorusunu soruyorsan SEBEP aranıyor → Sebep–sonuç cümlesi.',
        '"Hangi amaçla?" sorusunu soruyorsan AMAÇ aranıyor → Amaç–sonuç cümlesi.',
        'İpucu: "için" yerine "amacıyla" getirebiliyorsan, bu bir AMAÇ–SONUÇ cümlesidir!',
      ],
    }),
    b('bosluk', '1. Etkinlik: İpucu Avı', {
      yonerge: 'Cümle sebep–sonuç bildiriyorsa kutucuğa S, amaç–sonuç bildiriyorsa A yazınız.',
      maddeler: [
        '{S} Yağmur yağdığı için maç ertelendi.',
        '{A} Maçı izlemek için stadyuma gittik.',
        '{A} Kitap okumak amacıyla kütüphaneye gitti.',
        '{S} Çok yorulduğundan erkenden uyudu.',
        '{S} Dişlerini fırçalamadı, bu yüzden dişi ağrıdı.',
        '{A} Kalbi kırılmasın diye ona nazik davrandım.',
        '{A} Ekmek almak üzere fırına gitti.',
        '{S} Hava soğuk olduğu için montumu giydim.',
      ],
    }),
    b('tablo', '2. Etkinlik: Cümleyi Parçala', {
      yonerge: 'Türünü yaz, ardından sebep/amaç kısmını ve sonuç kısmını belirle.',
      basliklar: ['Cümle', 'Türü', 'Sebep / Amaç kısmı', 'Sonuç kısmı'],
      genislik: ['35%', '14%', '28%', '23%'],
      satirYuk: '16mm',
      satirlar: [
        ['Kardeşime hediye almak için oyuncakçıya gittim.', '?Amaç–Sonuç', '?Kardeşime hediye almak için', '?oyuncakçıya gittim'],
        ['Yağmur yağdığı için maçı erteledik.', '?Sebep–Sonuç', '?Yağmur yağdığı için', '?maçı erteledik'],
        ['Soru çözmek üzere kitabını açtı.', '?Amaç–Sonuç', '?Soru çözmek üzere', '?kitabını açtı'],
        ['Uykum geldiğinden erken yattım.', '?Sebep–Sonuç', '?Uykum geldiğinden', '?erken yattım'],
      ],
    }),
  ], [
    b('eslestir', '3. Etkinlik: Parçaları Eşleştir', {
      yonerge: 'Sol sütundaki cümle başlangıçlarını sağdaki uygun devamıyla eşleştiriniz.',
      ciftler: [
        ['1. Sınıfta çok gürültü yaptığımız için…', '…öğretmenimiz bizi uyardı.'],
        ['2. Maçı kazanmak için…', '…takım olarak çok çalıştık.'],
        ['3. Hava çok sıcak olduğundan…', '…dondurma yedik.'],
        ['4. Dersi iyi anlamak için…', '…öğretmenimize soru sordum.'],
        ['5. Geç kaldığım için…', '…dersin başını kaçırdım.'],
        ['6. Ormanı korumak amacıyla…', '…ağaç dikiyoruz.'],
      ],
    }),
    b('bosluk', '4. Etkinlik: Boşluğu Doldur', {
      yonerge: 'Kutudaki sözcüklerden uygun olanı seçerek boşlukları doldurunuz. Her sözcük yalnızca bir kez kullanılır.',
      kutu: ['çünkü', 'bu yüzden', 'amacıyla', 'diye', 'üzere', 'için'],
      maddeler: [
        'Yağmur yağıyordu, [bu yüzden] şemsiyemi aldım.',
        'Yağmurda ıslanmayayım [diye] şemsiyemi aldım.',
        'Sınıfımızı süslemek [amacıyla] renkli kâğıtlar getirdik.',
        'Hasta olduğum [için] okula gidemedim.',
        'Ahmet kitap almak [üzere] kitapçıya gitti.',
        'Servisi kaçırdım, [çünkü] geç kalmıştım.',
      ],
    }),
    b('tablo', '5. Etkinlik: Dedektif Hikâyesi', {
      yonerge: 'Her olay için bir sebep–sonuç ve bir amaç–sonuç cümlesi yazınız.',
      basliklar: ['Olay', 'Sebep–sonuç cümlem', 'Amaç–sonuç cümlem'],
      genislik: ['28%', '36%', '36%'],
      satirYuk: '22mm',
      satirlar: [
        ['🚲 Hasan bisikletine atladı ve çok hızlı pedal çevirmeye başladı.',
         '?Hasan çok acele ettiği için bisikletine atlayıp hızla pedal çevirdi.',
         '?Hasan okula yetişmek amacıyla bisikletine atlayıp hızla pedal çevirdi.'],
        ['🏃‍♀️ Elif mutfağa koştu.',
         '?Elif karnı çok acıktığı için mutfağa koştu.',
         '?Elif yemek hazırlamak amacıyla mutfağa koştu.'],
      ],
    }),
  ]],
};
