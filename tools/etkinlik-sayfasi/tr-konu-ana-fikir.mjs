// Türkçe metni anlama; kazanım kodu doğrulanmalı — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', baslik: 'Metnin Konusu, Ana Fikri ve Ana Duygusu',
  sayfalar: [[
    { tur: 'eslestir', genis: true, baslik: 'Üç ayrı soru', ciftler: [
      ['Konu: Metin neyi anlatıyor?', 'Kısa bir söz öbeğiyle belirtilir.'], ['Ana fikir: Yazarın mesajı nedir?', 'Tam bir cümleyle ifade edilir.'], ['Ana duygu: Hangi duygu baskın?', 'Özellikle şiirde hissedilen duygudur.'],
    ] },
    { tur: 'metin', genis: true, baslik: '1. Metin: Ortak Raf', metin: [
      'Apartmanın girişinde boş bir raf vardı. Duru, okuduğu kitapları bu rafa koyup komşularıyla paylaşmayı düşündü. Önce yalnızca iki kitap getirdi. Ertesi gün rafta bir çizgi roman belirdi. Sonra komşular da evlerindeki kitapları getirmeye başladı. Herkes aldığı kitabı bitirince yerine bırakıyordu. Bir hafta sonra Duru, daha önce hiç okumadığı bir öyküyü komşusuyla konuşuyordu. Küçük raf, insanları hem yeni kitaplarla hem birbirleriyle buluşturmuştu. Duru, tek başına kuramayacağı kadar zengin bir kitaplığın birlikte oluştuğunu görünce sevindi.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'Üç cevabı ayır', yonerge: '1. metne göre doldur. Konuyu kısa öbekle, ana fikri tam cümleyle yaz.', basliklar: ['Konu', 'Ana fikir', 'Baskın duygu'], satirlar: [
      ['?Kitap paylaşımı', '?Paylaşmak, insanları yakınlaştırır ve olanakları çoğaltır.', '?Birlikte üretmenin sevinci'],
    ] },
    { tur: 'coktan', genis: true, baslik: 'Ayrıntı mesajın yerini tutmaz', sorular: [
      { s: '1. metnin ana fikri hangisidir?', sec: ['Duru rafa iki kitap getirdi.', 'Apartmanda kitap paylaşımı', 'Birlikte paylaşarak daha zengin olanaklar oluşturabiliriz.'], d: 2 },
      { s: 'Birinci seçenek neden ana fikir değildir?', sec: ['Yalnızca bir ayrıntıyı bildirir.', 'Tam bir cümle değildir.', 'Metinde böyle bir olay yoktur.'], d: 0 },
      { s: '1. metnin sonunda baskın olan duygu hangisidir?', sec: ['Korku', 'Sevinç', 'Kızgınlık'], d: 1 },
      { s: '1. metnin konusu hangisidir?', sec: ['Apartmanda kitap paylaşımı', 'Duru’nun iki kitabı', 'Kitap okumak bizi geliştirir.'], d: 0 },
    ] },
    { tur: 'siniflandir', baslik: 'Ana fikir mi, yardımcı fikir mi?', yonerge: '1. metnin bütününü kapsayan mesajı, onu destekleyen ayrıntılardan ayır.', gruplar: [
      { ad: 'Ana fikir', uyeler: ['Paylaşım, insanları bir araya getirip olanakları artırır.'] },
      { ad: 'Yardımcı fikir', uyeler: ['Ödünç alınan kitapların geri getirilmesi rafın kullanılmasını sağlar.', 'Komşuların katkıları kitap çeşitliliğini artırır.'] },
    ] },
    { tur: 'yaz', baslik: 'Kaan’ın cevabını düzelt', sorular: [
      { s: 'Kaan ana fikir için “Kitap paylaşımı” yazdı. Neden eksik? Cevabını tam cümleye dönüştür.', satir: 3, cevap: 'Bu, metnin konusudur; bir mesaj bildirmez. Örnek ana fikir: Kitapları paylaşmak hem okuma olanaklarını artırır hem insanları yakınlaştırır.' },
      { s: 'Duru neden sevindi? Metinden bir cümleyle göster.', satir: 2, cevap: '“Duru, tek başına kuramayacağı kadar zengin bir kitaplığın birlikte oluştuğunu görünce sevindi.”' },
    ] },
  ], [
    { tur: 'metin', genis: true, baslik: '2. Metin: Acele Etmeden', metin: [
      'Arda, kartondan yaptığı köprünün küçük oyuncak arabasını taşımasını istiyordu. İlk denemede köprü ortadan çöktü. Arda kartonu kaldırıp yeniden denedi ama sonuç değişmedi. Arkadaşı ona köprünün ayaklarına bakmasını önerdi. Arda ayakların birbirinden çok uzak olduğunu fark etti. Aralarına yeni bir destek koydu ve arabayı yavaşça sürdü. Bu kez köprü sağlam kaldı. Arda yalnızca daha çok denemenin yetmediğini anladı. Neden başarısız olduğunu inceleyip yöntemini değiştirince çözümü bulmuştu. Sonraki tasarımında önce sorunu anlamaya zaman ayırmaya karar verdi.',
    ] },
    { tur: 'tablo', genis: true, baslik: '2. metni çözümle', basliklar: ['Konu (kısa öbek)', 'Ana fikir (cümle)', 'Baskın duygu'], satirlar: [
      ['?Köprü yaparken sorunu çözme', '?Sorunun nedenini anlayıp yöntemi değiştirmek başarıya yardımcı olur.', '?Başarmanın sevinci'],
    ] },
    { tur: 'yaz', genis: true, baslik: 'Başlık öner', sorular: [
      { s: '2. metne “Acele Etmeden” dışında yeni bir başlık öner. Başlığın ana fikirle ilişkisini açıkla.', satir: 2, cevap: 'Örnek: “Önce Sorunu Anla”. Başlık, sorunun nedenini bulmanın çözüm getirdiği mesajını yansıtır. Ana fikirle ilişkili başlıklar kabul edilir.' },
    ] },
    { tur: 'metin', genis: true, baslik: '3. Metin: Uzak Bahçe (özgün şiir)', metin: [
      'Akşam iner pencereme usulca,',
      'Dedemin bahçesi düşer aklıma.',
      'Nane kokusu, eski taş basamak…',
      'Günleri sayarım kavuşmak için.',
    ] },
    { tur: 'yaz', genis: true, baslik: 'Şiirin üç yönü', sorular: [
      { s: 'Şiirin konusunu, vermek istediği mesajı ve ana duygusunu ayrı ayrı yaz. Ana duygu için bir dizeden kanıt göster.', satir: 4, cevap: 'Konu: Uzakta kalan dedeye ve bahçeye özlem. Mesaj: Sevdiklerimizden uzak olsak da anılarımızı içimizde yaşatırız. Ana duygu: Özlem. Kanıt: “Günleri sayarım kavuşmak için.” Metne dayalı benzer yorumlar kabul edilir.' },
    ] },
    { tur: 'coktan', baslik: 'Konuyla duyguyu karıştırma', sorular: [
      { s: 'Şiirin ana duygusu hangi seçenektedir?', sec: ['Köy bahçesi', 'Özlem', 'Bahçeleri sulamalıyız.'], d: 1 },
      { s: '2. metinde yalnız bir ayrıntı hangisidir?', sec: ['Arda araya yeni bir destek koydu.', 'Yöntemini gözden geçirmek çözüm sağlar.', 'Sorunun nedenini araştırmak yararlıdır.'], d: 0 },
    ] },
    { tur: 'yaz', baslik: 'Mesajdan paragrafa', sorular: [
      { s: '“İş bölümü yapmak ortak bir işi kolaylaştırır.” ana fikrine uygun 2–3 cümlelik paragraf yaz. Bir olayla mesajını destekle.', satir: 5, cevap: 'Örnek: Sergi hazırlarken görevleri paylaştık. Ben etiketleri yazdım, arkadaşım resimleri astı. İş bölümü sayesinde hazırlığı zamanında bitirdik. Olayla ana fikri destekleyen 2–3 cümle kabul edilir.' },
    ] },
  ]],
};
