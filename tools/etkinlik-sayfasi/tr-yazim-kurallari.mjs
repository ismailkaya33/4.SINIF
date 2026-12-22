// Türkçe yazım kuralları; kazanım kodu doğrulanmalı — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', baslik: 'Sözcüklerin Doğru Yazımı',
  sayfalar: [[
    { tur: 'bosluk', genis: true, baslik: 'Büyük harfi yerleştir', yonerge: 'Parantezdeki küçük harfli sözcüğü doğru biçimiyle yaz.', maddeler: [
      '(bugün) [Bugün] erkenden uyandım.', '(ece) [Ece], (ankara) [Ankara] gezisine katıldı.', '(türkiye) [Türkiye] bizim ülkemizdir.', '(türk dil kurumu) [Türk Dil Kurumu] sözlüğüne baktım.', 'Tören 29 (ekim) [Ekim] 2026 (perşembe) [Perşembe] günü yapılacak.', 'Kitaplığı her (pazartesi) [pazartesi] düzenleriz.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'Sık karıştırılan yazımlar', yonerge: 'Soldaki yanlış biçimin doğrusunu yaz.', basliklar: ['Yanlış → doğru', 'Yanlış → doğru'], satirlar: [
      ['yalnış → [yanlış]', 'herkez → [herkes]'], ['şöför → [şoför]', 'yanlız → [yalnız]'],['süpriz → [sürpriz]', 'traş → [tıraş]'], ['eşortman → [eşofman]', 'orjinal → [orijinal]'],
    ] },
    { tur: 'siniflandir', baslik: 'De / da: bağlaç mı, ek mi?', yonerge: 'Altı çizili sözcüğün sonundaki de/da bölümünü sınıflandır.', gruplar: [
      { ad: 'Bağlaç', uyeler: ['Ece __de__ geldi.', 'Kitap __da__ aldım.', 'Sen __de__ oku.'] },
      { ad: 'Bulunma eki', uyeler: ['Kalem __çantada__.', 'Kuş __dalda__.', 'Mert __evde__.'] },
    ] },
    { tur: 'bosluk', genis: true, baslik: 'Ki ve mi nasıl yazılır?', yonerge: 'Parantezdeki iki parçayı doğru biçimde birleştir ya da ayrı yaz.', maddeler: [
      'Öyle yorulduk (ki) [ki] hemen dinlendik.', '(evde + ki) [evdeki] çiçekleri suladım.', '(yarın + ki) [yarınki] geziye hazırlanıyorum.', '(aldın + mı) [Aldın mı] yeni kitabı?', '(geldi + mi) [Geldi mi] beklediğin haber?', '(güldü + mü) [Güldü mü] küçük çocuk?',
    ] },
  ], [
    { tur: 'metin', genis: true, baslik: 'Yazım dedektifi: yedi hatayı bul', metin: [
      'pazar sabahı ece ile kuzeni, küçük bir sergi hazırlamak için buluştu. Masaya onbeş renkli kâğıt ve iki kutu boya koydular. Ece, evde ki eski kartları da getirmişti. Kuzeni, resimlerin altına kısa açıklamalar yazdı. Bir süre sonra herkez çalışmaları görmek için odaya geldi. Ece de arkadaşlarına bir süpriz hazırladı: Her ziyaretçiye küçük bir ayraç verdi. Kuzeni “Bu kart orjinal mi?” diye sordu. Ece gülümseyerek kartın desenini kendisinin çizdiğini anlattı. Günün sonunda bütün malzemeleri birlikte topladılar.',
    ] },
    { tur: 'yaz', genis: true, baslik: 'Paragrafı onar', sorular: [
      { s: 'Yukarıdaki metindeki yedi yazım hatasını yanlış → doğru biçiminde yaz. Noktalama işaretlerini değiştirme.', satir: 5, cevap: 'pazar → Pazar; ece → Ece; onbeş → on beş; evde ki → evdeki; herkez → herkes; süpriz → sürpriz; orjinal → orijinal. “Ece de” doğru yazılmıştır.' },
    ] },
    { tur: 'tablo', genis: true, baslik: 'Doğru biçimi yaz, kuralını belirt', basliklar: ['Verilen biçim', 'Doğrusu', 'Kural'], satirlar: [
      ['kitapda', '[kitapta]', '[Bulunma eki bitişir, sert ünsüze uyar.]'], ['Sen de mi?', '[Sen de mi?]', '[Bağlaç de ve soru eki mi ayrıdır.]'], ['Biliyorumki', '[Biliyorum ki]', '[Bağlaç ki ayrı yazılır.]'], ['bahçede ki', '[bahçedeki]', '[-ki eki bitişir.]'],
    ] },
    { tur: 'yaz', baslik: 'Kaan’ın açıklamasını düzelt', sorular: [
      { s: 'Kaan, “Her de ayrı yazılır; bu yüzden sokak da oynadık yazdım.” diyor. Cümleyi düzelt ve ekin görevini açıkla.', satir: 3, cevap: 'Sokakta oynadık. Bulunma eki, nerede sorusunu cevaplar; sözcüğe bitişir. Sokak sözcüğünde -ta olur.' },
    ] },
    { tur: 'yaz', baslik: 'Kuralın nedenini açıkla', sorular: [
      { s: '“Bende bir bilet var.” ile “Ben de bir bilet aldım.” cümlelerinde yazım neden farklı? İkinci cümleden de sözcüğünü çıkararak açıkla.', satir: 3, cevap: 'İlkinde bende, bulunma eki almıştır ve bitişiktir. İkincide de bağlaçtır, ayrıdır. “Ben bir bilet aldım.” cümlesi anlamlıdır; yalnız ekleme anlamı kaybolur.' },
    ] },
    { tur: 'yaz', genis: true, baslik: 'İki kuralı birlikte kullan', sorular: [
      { s: 'Birinde belirli tarih, diğerinde genel gün adı kullanarak iki cümle yaz. Büyük harf farkının nedenini belirt.', satir: 4, cevap: 'Örnek: 23 Nisan 2027 Cuma günü tören var. Her cuma resim yaparım. Belirli tarih bildiren ay ve gün adları büyük, genel gün adı küçük harfle başlar.' },
    ] },
  ]],
};
