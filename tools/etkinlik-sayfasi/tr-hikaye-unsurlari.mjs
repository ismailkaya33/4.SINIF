// Türkçe hikâye unsurları; kazanım kodu doğrulanmalı — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', baslik: 'Hikâye Unsurları',
  sayfalar: [[
    { tur: 'eslestir', genis: true, baslik: 'Hikâyenin yapı taşları', ciftler: [
      ['Olay', 'Hikâyede yaşanan durum veya yapılan iş'], ['Kişiler', 'Olayı yaşayanlar; ana kişi ve yardımcı kişiler'], ['Yer', 'Olayın geçtiği alan'], ['Zaman', 'Olayın yaşandığı dönem veya vakit'],
    ] },
    { tur: 'metin', genis: true, baslik: '1. Hikâye: Uçuşan Etiketler', metin: [
      'Bir yaz sabahı Elif, köy meydanındaki tohum takası için masaları hazırlıyordu. Her torbanın önüne tohumun adını yazdığı bir kart koydu. Tam işini bitirmişti ki rüzgâr kartları savurdu. Elif hangi kartın hangi torbaya ait olduğunu karıştırdı. Yan masada bekleyen Bora, torbalardaki tohumları birlikte incelemeyi önerdi. Elif, getirdiği küçük defterdeki çizimlere bakarak adları yeniden buldu. Bora kartları küçük taşlarla sabitledi. Takasa gelenler tohumları kolayca seçti. Elif, bir sonraki buluşma için kartlara ip bağlamayı not etti.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'Hikâye haritasını çıkar', basliklar: ['Unsur', '1. hikâyedeki karşılığı'], satirlar: [
      ['Olay', '?Savrulan tohum kartlarının yeniden eşleştirilip sabitlenmesi'], ['Ana kişi', '[Elif]'], ['Yardımcı kişi', '[Bora]'], ['Yer', '[Köy meydanı]'], ['Zaman', '[Bir yaz sabahı]'],
    ] },
    { tur: 'yaz', genis: true, baslik: '5N1K: altı soruyu cevapla', sorular: [
      { s: 'Kim hazırlık yapıyordu? Ne oldu?', satir: 2, cevap: 'Elif hazırlık yapıyordu. Rüzgâr kartları savurdu, tohum adları karıştı.' },
      { s: 'Olay nerede, ne zaman yaşandı?', satir: 1, cevap: 'Köy meydanında, bir yaz sabahı.' },
      { s: 'Elif adları nasıl buldu? Kartlar neden taşlarla sabitlendi?', satir: 2, cevap: 'Defterindeki çizimlere bakıp tohumları karşılaştırdı. Kartlar yeniden uçmasın diye taşlarla sabitlendi.' },
    ] },
    { tur: 'coktan', baslik: 'Ana kişiyi ayırt et', sorular: [
      { s: 'Elif neden ana kişidir?', sec: ['Adı en kısa olduğu için.', 'Hazırlığı ve sorun çözme çabası hikâyenin merkezinde olduğu için.', 'Bora hiç yardım etmediği için.'], d: 1 },
    ] },
    { tur: 'yaz', baslik: 'Yer değişirse ne olur?', sorular: [
      { s: 'Takas köy meydanı yerine şehirde kapalı bir salonda yapılsaydı kartların uçması sorunu nasıl değişirdi? Olayı buna uygun iki cümleyle yeniden kur.', satir: 3, cevap: 'Örnek: Kapalı salonda rüzgâr kartları savurmazdı. Birinin masaya çarpmasıyla kartlar karışabilir, Elif yine defterinden yararlanabilirdi. Yeni yere uygun neden ve çözüm içeren cevaplar kabul edilir.' },
    ] },
  ], [
    { tur: 'metin', genis: true, baslik: '2. Hikâye: Islak Pano', metin: [
      'Dışarıda kar taneleri dönüp duruyordu. Zil çalınca öğrenciler koridordan içeri girdi, montlarını askılara astı. Deniz, pencerenin yanındaki panonun altına su damladığını gördü. Kendi çizimi de panoda asılıydı. Hemen arkadaşlarını uyardı ve görevli yetişkine haber verdi. Arkadaşı Selin boş bir masa hazırladı. Deniz, izin alarak panodaki kâğıtları kuru masaya taşıdı. Yetişkin pencerenin aralığını kapattı, sızıntıyı kontrol etti. Ders başlamadan bütün çizimler kurtarılmıştı. Deniz resmini kaldırırken arkadaşlarının çalışmalarının da güvende olmasına sevindi. Sonra herkes sırasına oturup kitaplarını açtı.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'İpucu → çıkarım → gerekçe', yonerge: 'Yer ve zamanı kesin tarih uydurmadan çıkar. Her cevabı metindeki ipucuna bağla.', basliklar: ['İpucu', 'Çıkarım ve gerekçe'], satirlar: [
      ['Zil, öğrenciler, ders, sıralar', '?Yer büyük olasılıkla okuldaki bir sınıftır; ders ve sıralar bunu destekler.'], ['Dışarıda kar taneleri', '?Mevsim büyük olasılıkla kıştır; kar yağışı bunu düşündürür, kesin ay bilinmez.'], ['Ders başlamadan, kitapları açma', '?Zaman bir dersin başlamasından öncedir; sabah olduğu kesin söylenemez.'],
    ] },
    { tur: 'yaz', genis: true, baslik: 'Olayı ve kişileri ilişkilendir', sorular: [
      { s: '2. hikâyenin olayını bir cümlede yaz. Ana kişiyi ve iki yardımcı kişiyi görevleriyle belirt.', satir: 3, cevap: 'Deniz, su damlayan panodaki çizimlerin kurtarılmasını sağlar. Ana kişi Deniz sorunu fark eder ve harekete geçer; Selin masa hazırlar, görevli yetişkin pencereyi kapatıp sızıntıyı kontrol eder.' },
    ] },
    { tur: 'coktan', baslik: 'Kaan’ın çıkarımını denetle', sorular: [
      { s: 'Kaan “Olay kesinlikle ocak ayında, sabah dokuzda geçiyor.” dedi. Hangi düzeltme uygundur?', sec: ['Kar her zaman ocakta yağar.', 'Zil yalnız sabah dokuzda çalar.', 'Metin kesin ay ve saat vermiyor; yalnız ipuçlarından yaklaşık zaman bulabiliriz.'], d: 2 },
    ] },
    { tur: 'tablo', baslik: 'İki hikâyeyi karşılaştır', basliklar: ['Soru', 'Cevap'], satirlar: [
      ['Hangisinde yer açıkça söylenir?', '[1. hikâyede]'], ['Hangisinde yer ipucuyla bulunur?', '[2. hikâyede]'], ['Bora ile Selin’in ortak görevi nedir?', '?Ana kişiye sorunu çözmede yardım ederler.'],
    ] },
    { tur: 'yaz', genis: true, baslik: 'Eksik unsuru tamamla, hikâyeni yaz', sorular: [
      { s: 'Kişiler: Mert ve Ece. Zaman: bir sonbahar öğleden sonrası. Olay: karışan bitki etiketlerini düzeltme. Eksik yer unsurunu kendin seç. Bütün unsurları içeren, çözümü olan 3–4 cümlelik hikâye yaz.', satir: 6, cevap: 'Örnek: Bir sonbahar öğleden sonrası Mert ile Ece serada çalışıyordu. Mert, saksıların etiketlerinin karıştığını fark etti. Ece bitkileri çizimli defterleriyle karşılaştırdı. Birlikte etiketleri doğru saksılara yerleştirdiler. Verilen kişi, zaman ve olayı koruyan; yer ekleyen, tutarlı çözümlü 3–4 cümle kabul edilir.' },
    ] },
  ]],
};
