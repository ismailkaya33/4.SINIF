// Türkçe noktalama; kazanım kodu doğrulanmalı — kazanım kodu yıllık plandan; içerik MEB 4. sınıf
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', baslik: 'Noktalama İşaretleri',
  sayfalar: [[
    { tur: 'eslestir', genis: true, baslik: 'İşaret ve görev', ciftler: [
      ['Nokta (.)', 'Tamamlanmış bildirme cümlesini bitirir.'], ['Virgül (,)', 'Eş görevli sözcükleri ayırır; hitaptan sonra kullanılır.'], ['Soru işareti (?)', 'Soru cümlesinin sonuna gelir.'], ['Ünlem (!)', 'Coşkulu duyguyu veya uyarıyı belirtir.'], ['İki nokta (:)', 'Ardından açıklama ya da örnek verilecek cümlede kullanılır.'],
    ] },
    { tur: 'bosluk', genis: true, baslik: 'Cümleyi tamamla', yonerge: 'Köşeli boşluklara yalnız uygun noktalama işaretini koy.', maddeler: [
      'Defne kitabını bitirdi[.]', 'Yarın kaçta buluşacağız[?]', 'Eyvah, saksı devrildi[!]', 'Sepete elma[,] armut ve erik koydum.', 'Sevgili arkadaşım[,] sana güzel haberlerim var.', 'Çantamda üç araç var[:] kalem, silgi ve cetvel.',
    ] },
    { tur: 'tablo', genis: true, baslik: 'İşaretin görevini keşfet', basliklar: ['Örnek', 'İşaretin görevi'], satirlar: [
      ['Ece “Birlikte başarırız.” dedi.', '[Tırnak, aktarılan sözü gösterir.]'], ['“Küçük Bahçe” adlı yazıyı okudum.', '[Tırnak, yazının adını belirtir.]'], ['Ankara’ya gideceğiz.', '[Kesme, özel ada gelen eki ayırır.]'], ['Satır sonunda: ki- / tap', '[Kısa çizgi, hece sınırından bölünmeyi gösterir.]'], ['— Bu kalem senin mi?', '[Konuşma çizgisi, konuşanı gösterir.]'],
    ] },
    { tur: 'siniflandir', baslik: 'Kesme gerekir mi?', yonerge: 'Ek getirilecek biçimleri sınıflandır; henüz kesme işareti ekleme.', gruplar: [
      { ad: 'Kesme gerekir', uyeler: ['Ecenin', 'Ankaraya', 'Türkiyede'] },
      { ad: 'Kesme gerekmez', uyeler: ['kedinin', 'bahçeye', 'evde'] },
    ] },
    { tur: 'yaz', baslik: 'Yanlış işareti onar', sorular: [
      { s: '“Ali, eve gitti mi.” cümlesinde Ali’ye seslenilmiyor; Ali’nin eve gidip gitmediği soruluyor. Cümleyi düzelt. Virgülü neden kaldırdığını ve sona ne koyduğunu açıkla.', satir: 3, cevap: 'Ali eve gitti mi? Ali burada hitap değildir; kısa cümlede virgüle gerek yoktur. Bilgi isteyen soru olduğu için sona soru işareti gelir.' },
    ] },
    { tur: 'yaz', genis: true, baslik: 'Satır sonunda böl', sorular: [
      { s: 'Satırın sonunda yalnız “pen” hecesine yer var. “Pencere” sözcüğünü iki satırda nasıl yazarsın? Kısa çizginin yerini göster.', satir: 2, cevap: 'İlk satır: pen- / İkinci satır: cere. Sözcük hece sınırından bölünür; kısa çizgi ilk satırın sonundadır.' },
    ] },
  ], [
    { tur: 'metin', genis: true, baslik: 'Noktalamasız konuşma', yonerge: 'Her satırı ayrı tut. Gerekli işaretleri ekle; konuşmalarda konuşma çizgisi kullan. Sözcükleri değiştirme.', metin: [
      'Ece atölyedeki masaya üç şey bıraktı renkli kâğıt ip ve makas arkadaşı Mert kapıdan seslendi',
      'Ece bunlarla ne yapacağız',
      'Ece elindeki örneği gösterdi ve cevap verdi',
      'Bir rüzgâr süsü yapacağız önce kâğıtları katlayalım sonra ipleri bağlayalım',
      'İkisi de dikkatle çalıştı süs tamamlanınca Mert pencereye yaklaştı dışarıda hafif bir rüzgâr esiyordu kâğıtlar dönmeye başlayınca ikisi de gülümsedi yaptıkları süsü diğer arkadaşlarına göstermek için masanın üzerini topladılar artan kâğıtları da bir kutuda sakladılar',
    ] },
    { tur: 'yaz', genis: true, baslik: 'Konuşmayı yeniden yaz', sorular: [
      { s: 'Metni doğru noktalama ve cümle başlarında büyük harflerle yeniden yaz.', satir: 7, cevap: 'Ece atölyedeki masaya üç şey bıraktı: renkli kâğıt, ip ve makas. Arkadaşı Mert kapıdan seslendi:\n— Ece, bunlarla ne yapacağız?\nEce elindeki örneği gösterdi ve cevap verdi:\n— Bir rüzgâr süsü yapacağız. Önce kâğıtları katlayalım, sonra ipleri bağlayalım.\nİkisi de dikkatle çalıştı. Süs tamamlanınca Mert pencereye yaklaştı. Dışarıda hafif bir rüzgâr esiyordu. Kâğıtlar dönmeye başlayınca ikisi de gülümsedi. Yaptıkları süsü diğer arkadaşlarına göstermek için masanın üzerini topladılar. Artan kâğıtları da bir kutuda sakladılar. Anlamlı diğer cümle sınırları kabul edilir.' },
    ] },
    { tur: 'yaz', genis: true, baslik: 'Virgülün etkisini açıkla', sorular: [
      { s: '“Oku, baban gibi tembel olma.” ile “Oku baban gibi, tembel olma.” cümlelerini karşılaştır. Hangi cümlede baba okumaya örnektir? İlk cümle babayı nasıl anlatır?', satir: 3, cevap: 'İkinci cümlede baba okumaya örnektir. İlk cümlede babanın tembel olduğu söylenir. Virgülün yeri, hangi sözlerin birlikte anlamlandırılacağını değiştirir.' },
    ] },
    { tur: 'coktan', baslik: 'Kısa çizgi mi, konuşma çizgisi mi?', sorular: [
      { s: 'Karşılıklı konuşmada satır başında hangisi kullanılır?', sec: ['Kısa çizgi (-)', 'Konuşma çizgisi (—)', 'Kesme (’)'], d: 1 },
      { s: 'Satır sonunda hangi bölünme doğrudur?', sec: ['penc-ere', 'pen-cere', 'pe-ncere'], d: 1 },
    ] },
    { tur: 'yaz', genis: true, baslik: 'İki işaretin görevini savun', sorular: [
      { s: '“Mert, çantanda şunlar var mı: defter, kalem ve silgi?” cümlesindeki ilk virgül ile iki noktanın görevlerini ayrı ayrı yaz.', satir: 3, cevap: 'İlk virgül hitap olan Mert sözcüğünden sonra gelir. İki nokta, şunlar sözcüğünün ardından verilecek örnekleri başlatır.' },
    ] },
  ]],
};
