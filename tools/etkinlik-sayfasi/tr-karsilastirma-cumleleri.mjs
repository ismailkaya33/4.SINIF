export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce', baslik: 'Karşılaştırma Cümleleri',
  css: '.sayfa:nth-child(2) .blok { margin-bottom:1mm; padding:.8mm 2.2mm; } .sayfa:nth-child(2) .cizgi { height:5mm; }',
  sayfalar: [[
    { tur: 'bosluk', genis: true, baslik: 'İpucunu oku, sözcüğü seç', yonerge: 'Havuzdaki sözcükleri birden çok kez kullanabilirsin.', kutu: ['daha', 'en', 'kadar', 'gibi'], maddeler: [
      'İki ipten kırmızı olan 30 cm, mavi olan 20 cm. Kırmızı ip, mavi ipten [daha] uzundur.',
      'Üç kutu 2, 4 ve 6 kg geliyor. Bu grubun [en] ağır kutusu 6 kg olandır.',
      'İki şişede de birer litre su var. Bu şişedeki su, öteki şişedeki [kadar] çoktur.',
      'Karın beyazlığını pamuğa benzettim: Kar, pamuk [gibi] beyazdı.',
      'Tavşan, kaplumbağadan [daha] hızlıdır.',
      'Çita, [en] hızlı kara hayvanıdır.'
    ] },
    { tur: 'dy', genis: true, baslik: 'Karşılaştırma var mı?', yonerge: 'Karşılaştırma cümlesiyse D, değilse Y yaz.', maddeler: [
      ['Bu kalem, öteki kalemden daha kısadır.', true],
      ['Çantamı kapının yanına bıraktım.', false],
      ['Kardeşimin atkısı, benimki kadar uzundur.', true],
      ['Bahçedeki çiçekleri suladık.', false],
      ['Bu raftaki en kalın kitap sözlüktür.', true],
      ['Yastık, bulut gibi yumuşaktı.', true]
    ] },
    { tur: 'eslestir', genis: true, baslik: 'Başını sonuna bağla', yonerge: 'Her cümle başını anlam ve kullanım bakımından uygun sonla eşleştir.', ciftler: [
      ['Zürafa, filden', 'daha uzundur.'],
      ['Yollar 2, 3 ve 5 km; 2 km olanı seçtim. Bu yol, üçünün', 'en kısasıdır.'],
      ['İki taş da 100 gramdır; biri öteki', 'kadar ağırdır.'],
      ['Buzun kayganlığını aynaya benzettim; buz ayna', 'gibi kaygandı.']
    ] },
    { tur: 'siniflandir', genis: true, baslik: 'Karşılaştırma sözcüğüne göre ayır', yonerge: 'Cümlelerin numaralarını uygun gruba yaz.', gruplar: [
      { ad: 'daha', uyeler: ['Bu sopa, ötekinden daha kalın.', 'Bu çanta, ötekinden daha hafif.'] },
      { ad: 'en', uyeler: ['Sepetteki en iri elmayı aldım.', 'Üç kardeşin en küçüğü benim.'] },
      { ad: 'kadar', uyeler: ['Bu kurdele, öteki kadar uzun.', 'Bu bardak, öteki kadar dolu.'] },
      { ad: 'gibi', uyeler: ['Göl, ayna gibi parlaktı.', 'Kuzu, pamuk gibi beyazdı.'] }
    ] }
  ], [
    { tur: 'metin', genis: true, baslik: 'Okuyalım: Masadaki eşyalar', metin: [
      'Masaya üç kalem koydum. Kırmızı kalem 18 cm, mavi kalem 15 cm, yeşil kalem 12 cm uzunluğundaydı. Kırmızı kalem, mavi kalemden daha uzundu. Yeşil kalem, bu üç kalemin en kısasıydı. İki silgiyi tarttım. İkisi de 20 gramdı. Beyaz silgi, pembe silgi kadar ağırdı. Sonra eşyaları kutuya yerleştirdim.'
    ] },
    { tur: 'yaz', genis: true, baslik: 'Metindeki karşılaştırmaları çöz', sorular: [
      { s: 'Kalemlerle ilgili iki karşılaştırma cümlesini bul. Bu cümlelerde kullanılan karşılaştırma sözcüklerini ve ortak karşılaştırma yönünü yaz.', satir: 2, cevap: 'Sözcükler: daha, en. Ortak yön: uzunluk.' },
      { s: 'Silgiler hangi yönden karşılaştırılmış? Eşitliği bildiren sözcüğü de yaz.', satir: 1, cevap: 'Ağırlık yönünden; kadar.' }
    ] },
    { tur: 'tablo', genis: true, baslik: 'Önce yönü, sonra cümleyi bul', yonerge: 'Verilere göre boş hücreleri tamamla. Cümlelerde belirtilen sözcüğü kullan.', basliklar: ['Varlıklar', 'Hangi yönden?', 'Karşılaştırma cümlesi'], genislik: ['32%', '19%', '49%'], satirlar: [
      ['İp: 40 cm; tel: 25 cm (daha)', '[uzunluk]', '?İp, telden daha uzundur.'],
      ['İki kutu: 3 kg ve 3 kg (kadar)', '[ağırlık]', '?Bir kutu, öteki kadar ağırdır.'],
      ['Üç ağaç: 2, 5 ve 7 m (en)', 'Boy', '?7 m olan ağaç, üçünün en uzunudur.']
    ] },
    { tur: 'bosluk', genis: true, baslik: 'Yanlış sözcüğü onar', yonerge: 'Yalnız yanlış kullanılan karşılaştırma sözcüğünü bul; yerine doğrusunu yaz.', maddeler: [
      '“Fil, kediden en büyüktür.” → Yanlış: [en]; doğrusu: [daha].',
      '“Bu üç ipin daha uzunu 50 cm olanıdır.” → Yanlış: [daha]; doğrusu: [en].'
    ] },
    { tur: 'sifre', genis: true, baslik: 'Karşılaştırma şifresi', yonerge: 'Doğru seçeneklerin harflerini sırayla kutulara yaz.', kelime: 'KALEM', sorular: [
      { s: '“Otobüs, bisikletten ... hızlıdır.” Hangi sözcük uygundur?', sec: ['en', 'daha', 'kadar'], d: 1 },
      { s: 'Bir grubun içinden birini seçen sözcük hangisi?', sec: ['gibi', 'kadar', 'en'], d: 2 },
      { s: 'İki kurdele de 25 cm. Hangi cümle doğrudur?', sec: ['Biri öteki kadar uzun.', 'Biri ötekinden daha uzun.', 'Biri ötekinden en uzun.'], d: 0 },
      { s: '“Yanakları elma gibi kırmızıydı.” Hangi yönden benzerlik var?', sec: ['Boy', 'Renk', 'Hız'], d: 1 },
      { s: 'Hangi kullanım yanlıştır?', sec: ['Üçünün en büyüğü', 'Ötekinden daha büyük', 'Ötekinden en büyük'], d: 2 }
    ] },
    { tur: 'yaz', genis: true, baslik: 'Kendi eşyalarını karşılaştır', sorular: [
      { s: 'Kendi iki eşyanı seç. Önce karşılaştırma yönünü yaz. Sonra “daha” veya “kadar” kullanarak bir karşılaştırma cümlesi kur.', satir: 2, cevap: 'Örnek: Uzunluk. Cetvelim, silgimden daha uzundur.' }
    ] }
  ]]
};
