const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', konu:'Sebep-Sonuç ve Amaç-Sonuç Cümleleri', baslik: 'Sebep mi, Amaç mı? — Sınıf İçi Çalışma',
  css: '.ust h1{font-size:13pt}.tablo td{padding:1.6mm}.liste>li{margin-bottom:2mm}.esles li{min-height:10mm}.ANAHTAR .esles li{min-height:10mm}',
  sayfalar: [[
    b('tablo', '1. Eşinle çalış — Aynı sonuç, iki cevap', {
      yonerge: '12 dakika birlikte çalışın. Önce biriniz nedeni, diğeriniz amacı söylesin; sonra rolleri değiştirin. Sebep olmuş bir durumdur; amaç ulaşılmak istenendir. Örneği inceleyin, boş hücrelere uygun sözler yazın.',
      basliklar: ['Sonuç', 'Sebebi (Neden?)', 'Amacı (Ne için?)'], genislik: ['28%', '36%', '36%'], satirYuk: '17mm',
      satirlar: [
        ['Ali pencereyi açtı.', 'Oda havasız olduğu için', 'İçeri temiz hava girmesi amacıyla'],
        ['Elif lambayı yaktı.', '?Ortalık karardığı için', '?Resim yapmak için'],
        ['Can eldiven taktı.', '?Elleri üşüdüğü için', '?Ellerini korumak için'],
        ['Emre mutfağa gitti.', '?Karnı acıktığı için', '?Sandviç hazırlamak için'],
      ],
    }),
    b('tablo', 'Zinciri sürdür: sonuç, yeni sebep olur', {
      yonerge: 'Sırayla yazın: biriniz sonucu yazsın, diğeriniz o sonucu alt satıra sebep olarak geçirip yeni sonucu yazsın. Zincir mantıklı olsun.',
      basliklar: ['Sebep (olmuş durum)', 'Sonuç'], genislik: ['50%', '50%'], satirYuk: '11mm',
      satirlar: [
        ['Sabah alarm çalmadı.', '?Elif geç uyandı.'],
        ['?Elif geç uyandı.', '?Kahvaltı yapamadı.'],
        ['?Kahvaltı yapamadı.', '?Teneffüste çok acıktı.'],
        ['?Teneffüste çok acıktı.', '?Beslenmesini hemen yedi.'],
      ],
    }),
    b('eslestir', 'Hedef ile yapılan işi eşleştir', {
      yonerge: 'Amaçların karşısına uygun işin harfini yazın. Bir iş fazladır. Eşinize “Ne istedi?” sorusuyla açıklayın.',
      ciftler: [['Balıkları görmek için', 'akvaryuma yaklaştı.'], ['Saçını kurutmak için', 'kurutma makinesini açtı.'], ['Yolu bulmak için', 'haritayı inceledi.'], ['Kek yapmak üzere', 'unu kaba koydu.'], ['Çiçekleri saymak için', 'saksıların yanına çömeldi.']], fazla: ['ayakkabısının bağını çözdü.'],
    }),
  ], [
    b('metin', '2. Şimdi sıra sende — Balkon hazırlığı', {
      yonerge: 'Parçayı tek başına oku. Olmuş durumları ve ulaşılmak istenenleri ayır.',
      metin: ['Ece, fesleğen yetiştirmek için balkonda yer açtı. Raf tozlandığı için rafı sildi. Saksı ağırdı, bu yüzden saksıyı iki eliyle taşıdı. Tohumları yerleştirmek üzere küçük bir çukur açtı. Toprak kuru olduğu için toprağa biraz su ekledi. Su yere akmasın diye saksının altına tabak koydu. Ece gülümsedi çünkü hazırlık bitmişti.'],
    }),
    b('tablo', 'Parçadaki ilişkiyi bul', {
      yonerge: 'Türü sütununa sebep-sonuç veya amaç-sonuç yaz.', basliklar: ['Parçadan cümle', 'Türü'], genislik: ['73%', '27%'],
      satirlar: [['Ece, fesleğen yetiştirmek için balkonda yer açtı.', '[amaç-sonuç]'], ['Raf tozlandığı için rafı sildi.', '[sebep-sonuç]'], ['Toprak kuru olduğu için toprağa biraz su ekledi.', '[sebep-sonuç]'], ['Su yere akmasın diye saksının altına tabak koydu.', '[amaç-sonuç]']],
    }),
    b('yaz', 'Dönüştür — İlişkiyi değiştir', {
      yonerge: 'Yapılan işi koru; gerekirse durumu değiştir. Birden çok doğru cevap olabilir. Sebep: olmuş durum. Amaç: ulaşılmak istenen.',
      sorular: [
        { s: '“Defne susadığı için sürahiye uzandı.” → Amaç-sonuç yap.', satir: 2, cevap: 'Defne su içmek için sürahiye uzandı.' },
        { s: '“Mert serinlemek için gölgeye geçti.” → Sebep-sonuç yap.', satir: 2, cevap: 'Mert sıcaktan bunaldığı için gölgeye geçti.' },
        { s: '“Ali sesi duyamadığı için yaklaştı.” → Amaç-sonuç yap.', satir: 2, cevap: 'Ali sesi duymak için yaklaştı.' },
      ],
    }),
    b('coktan', 'Hata bul — Sözcüğe değil, anlama bak', {
      sorular: [
        { s: '“Emre acıktığı için tost yaptı.” Elif, “İçin var, demek ki amaç.” diyor. Doğru açıklama hangisi?', alt: true, sec: ['Acıkma olmuş bir durumdur; sebep-sonuçtur.', 'İçin geçen her cümle amaç-sonuçtur.', 'Tost yapmak, acıkmanın sebebidir.'], d: 0 },
        { s: '“Can sevindi çünkü uçurtması yükseldi.” Ali, “Çünkü’den sonra sonuç gelir.” diyor. Doğru açıklama hangisi?', alt: true, sec: ['Sevinmek, uçurtmayı yükseltme amacıdır.', 'Uçurtmanın yükselmesi sebeptir; sevinme sonuçtur.', 'Çünkü, her zaman amaç bildirir.'], d: 1 },
      ],
    }),
  ]],
};
