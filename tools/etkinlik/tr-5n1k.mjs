// T.4.3.18. Okuduğu metinle ilgili soruları cevaplar. (5N 1K ile metni sorgulama)
// Kaynak kitap sırası: Türkçe Avcı s. 129–134 "5N 1K" (17. hafta, 11–15 Ocak).
// Metinlerin tamamı bu etkinlik için özgün yazılmıştır; kitaptan alıntı yoktur.
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eef4ff"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#2f5aa8">Haber masasında 6 soru var!</text>
  <g font-size="17" font-weight="700" text-anchor="middle">
    <rect x="20" y="44" width="50" height="34" rx="8" fill="#2f5aa8"/><text x="45" y="67" fill="#ffffff">Ne</text>
    <rect x="80" y="44" width="56" height="34" rx="8" fill="#3f78c4"/><text x="108" y="67" fill="#ffffff">Kim</text>
    <rect x="146" y="44" width="76" height="34" rx="8" fill="#5a93d8"/><text x="184" y="67" fill="#ffffff">Nerede</text>
    <rect x="232" y="44" width="108" height="34" rx="8" fill="#7fb0e8"/><text x="286" y="67" fill="#15375e">Ne zaman</text>
    <rect x="60" y="88" width="80" height="34" rx="8" fill="#9cc4ef"/><text x="100" y="111" fill="#15375e">Neden</text>
    <rect x="150" y="88" width="80" height="34" rx="8" fill="#c3dcf7"/><text x="190" y="111" fill="#15375e">Nasıl</text>
  </g>
  <g stroke="#2f5aa8" stroke-width="3" fill="none"><circle cx="286" cy="105" r="14"/><path d="M296 115l12 12"/></g>
</svg>`;

// Haber metni ayrı bir kutuda gösterilir; böylece soru ile metin birbirine karışmaz
// ve aynı metin birden çok soruda yeniden okunabilir.
const haber = (baslik, paragraf) => `<div style="border:3px solid #7fb0e8;border-radius:16px;background:#f5f9ff;padding:14px 20px;max-width:560px;line-height:1.7;color:#15375e;font-size:18px;text-align:left">
  <div style="font-weight:700;letter-spacing:1px;margin-bottom:8px;color:#2f5aa8">${baslik}</div>${paragraf}</div>`;

const YEMLIK = haber('OKUL BAHÇESİNDE KUŞ YEMLİĞİ',
  'Dün öğleden sonra 4. sınıf öğrencileri, okul bahçesindeki serçelerin karlı toprakta yiyecek aradığını fark etti. ' +
  'Kuşların kışın yiyecek bulmakta zorlandığını öğrenen öğrenciler, aynı gün atık malzemelerden (plastik şişe ve kartondan) ' +
  'yemlik yaptı ve yemlikleri bahçedeki ağaçlara astı.');

const PARK = haber('MAHALLEDE TEMİZLİK GÜNÜ',
  'Geçen cumartesi sabahı mahalle sakinleri, parkın çöplerini topladı. Çocuklar da eldivenlerini giyip onlara yardım etti.');

const KEDI = haber('KORİDORDAKİ MİSAFİR',
  'Belediyenin bakım ekibi, dün öğleden sonra gelip yavru kediyi veterinere götürdü. Ekibi müdür yardımcımız aramıştı; ' +
  'ona durumu biz haber vermiştik. Kediyi sabah koridorda dolaşırken görmüş, hemen önüne bir kap su koymuştuk.');

export default {
  id: 'tr-5n1k',
  ad: 'Haber Masası: 5N 1K',
  ders: 'Turkce', dersAd: 'Türkçe', tur: 'etkinlik',
  hedef: 'Turkce/besnbirk.html',
  giris: 'Toprak, okul gazetesinin yeni muhabiri oldu. İyi bir haber yazmak için altı soruyu sormayı öğrenmesi gerekiyor: Ne? Kim? Nerede? Ne zaman? Neden? Nasıl? Metinleri birlikte okuyup bu soruların cevabını bulalım.',
  kapak,
  bolumler: [
    { ad: '1. Görev · Altı soruyu tanı', sorular: [
      { id: 'h1', tur: 'eslestir', kazanim: 'T.4.3.18', ozet: 'Soru sözcüğü – aradığı bilgi',
        soru: 'Her soru sözcüğünü, metinde aradığı bilgiyle eşleştir.',
        ciftler: [
          ['Kim?', 'Olayı yaşayan ya da yapan kişiyi'],
          ['Ne?', 'Olup biteni'],
          ['Nerede?', 'Olayın geçtiği yeri'],
          ['Ne zaman?', 'Olayın olduğu zamanı'],
          ['Neden?', 'Olayın sebebini'],
          ['Nasıl?', 'Olayın oluş biçimini']],
        ipucu: 'Her soru başka bir bilgiyi arar: kişi, olay, yer, zaman, sebep, biçim.',
        aciklama: 'Beş soru N, bir soru K harfiyle başladığı için bunlara 5N 1K denir: ne, nerede, ne zaman, neden, nasıl ve kim.' },
      { id: 'h2', tur: 'grupla', kazanim: 'T.4.3.18', ozet: 'Cevap hangi soruya ait',
        soru: 'Aşağıdaki cevaplar hangi soruya aittir? Kartları doğru sepete taşı.',
        gruplar: ['"Nerede?" sorusunun cevabı', '"Ne zaman?" sorusunun cevabı', '"Neden?" sorusunun cevabı'],
        kartlar: [
          { t: 'Okulun bahçesinde', g: 0 }, { t: 'Kütüphanede', g: 0 },
          { t: 'Dün sabah', g: 1 }, { t: 'Yarıyıl tatilinde', g: 1 },
          { t: 'Yağmur yağdığı için', g: 2 }, { t: 'Arkadaşına yardım etmek amacıyla', g: 2 }],
        ipucu: 'Yer bildiren sözler nerede, zaman bildirenler ne zaman, sebep bildirenler neden sorusunu cevaplar.',
        aciklama: '"-de, -da" ekli yer sözleri nerede; "dün, yarın, tatilde" gibi sözler ne zaman; "…için, …amacıyla" biçimindeki sözler neden sorusunu cevaplar.' },
      { id: 'h3', tur: 'bosluk', kazanim: 'T.4.3.18', ozet: 'Hangi soru neyi arar',
        soru: 'Toprak\'ın muhabir defterindeki notu tamamla. Kartları boşluklara sürükle.',
        metin: 'Bir metni iyi anlamak için ona altı soru sorarız. Bunlardan ___ sorusu olayı yaşayan kişiyi, ___ sorusu olayın sebebini, ___ sorusu ise olayın oluş biçimini arar.',
        dogru: ['kim', 'neden', 'nasıl'],
        celdirici: ['nerede', 'ne zaman'],
        ipucu: 'Sebebi soran sözcük "…için" diye başlayan cevapları ister.',
        aciklama: 'Kim kişiyi, neden sebebi, nasıl ise oluş biçimini arar. Nerede yeri, ne zaman zamanı sorar.' },
    ]},
    { ad: '2. Görev · Haberi oku, soruları cevapla', sorular: [
      { id: 'h4', tur: 'secmeli', kazanim: 'T.4.3.18', dogru: 1, ozet: 'Haber metni: neden',
        gorsel: YEMLIK,
        soru: 'Yukarıdaki haberi oku. Öğrenciler yemlikleri neden yaptı?',
        secenekler: [
          'Bahçeyi süslemek için.',
          'Kuşlar kışın yiyecek bulmakta zorlandığı için.',
          'Öğretmenleri ödev verdiği için.',
          'Ağaçlar yapraklarını döktüğü için.'],
        ipucu: '"Neden" sorusu sebebi arar. Haberde "…öğrenen öğrenciler" diyen bölüme bak.',
        aciklama: 'Haberde sebep açıkça yazıyor: kuşlar kışın yiyecek bulmakta zorlanıyor. Öğrenciler bunun için yemlik yaptı.' },
      { id: 'h5', tur: 'secmeli', kazanim: 'T.4.3.18', dogru: 2, ozet: 'Haber metni: nasıl',
        gorsel: YEMLIK,
        soru: 'Aynı habere göre öğrenciler yemlikleri nasıl yaptı?',
        secenekler: [
          'Hazır yemlik satın alarak.',
          'Marangozdan tahtadan ısmarlayarak.',
          'Atık plastik şişe ve kartonu kullanarak.',
          'Ağaç dallarını keserek.'],
        ipucu: '"Nasıl" sorusu işin yapılış biçimini arar.',
        aciklama: 'Haberde "atık malzemelerden (plastik şişe ve kartondan) yemlik yaptı" deniyor. Bu, işin nasıl yapıldığını gösterir.' },
      { id: 'h6', tur: 'eslestir', kazanim: 'T.4.3.18', ozet: 'Metinden 5N 1K çıkarma',
        gorsel: YEMLIK,
        soru: 'Aynı habere göre her soruyu cevabıyla eşleştir.',
        ciftler: [
          ['Kim?', '4. sınıf öğrencileri'],
          ['Ne zaman?', 'Dün öğleden sonra'],
          ['Nerede?', 'Okul bahçesinde'],
          ['Ne oldu?', 'Ağaçlara kuş yemliği asıldı']],
        ipucu: 'Haberi bir kez daha oku; her sorunun cevabı metnin içinde geçiyor.',
        aciklama: 'İyi bir haberde bu soruların hepsinin cevabı bulunur: kim, ne zaman, nerede, ne oldu.' },
      { id: 'h7', tur: 'isaretle', kazanim: 'T.4.3.18', sutun: 2, ozet: 'Metinde cevabı olan sorular',
        gorsel: PARK,
        soru: 'Yukarıdaki metni oku. Bu metinden cevabı bulunabilecek soruların hepsini işaretle.',
        ogeler: [
          { t: 'Ne zaman yapıldı?', dogru: true },
          { t: 'Kimler çalıştı?', dogru: true },
          { t: 'Nerede yapıldı?', dogru: true },
          { t: 'Kaç kilo çöp toplandı?' },
          { t: 'Ne yapıldı?', dogru: true },
          { t: 'Parkı kim kirletmişti?' }],
        ipucu: 'Metinde yazmayan bir bilgiyi tahmin etmek, cevabını bulmak değildir.',
        aciklama: 'Metinde zaman (geçen cumartesi sabahı), kişi (mahalle sakinleri ve çocuklar), yer (park) ve olay (çöp toplandı) var. Çöpün miktarı ve parkı kimin kirlettiği yazmıyor.' },
    ]},
    { ad: '3. Görev · Muhabir sensin', sorular: [
      { id: 'h8', tur: 'sirala', kazanim: 'T.4.3.18', ozet: 'Olayın oluş sırası',
        gorsel: KEDI,
        soru: 'Yukarıdaki haber, olayları sondan başa doğru anlatıyor. Olayları gerçekte olduğu sıraya koy.',
        ogeler: [
          'Koridorda bir kedi yavrusu görüldü.',
          'Öğrenciler yavrunun önüne bir kap su koydu.',
          'Müdür yardımcısına haber verildi.',
          'Belediyenin bakım ekibi arandı.',
          'Yavru veterinere götürüldü.'],
        ipucu: 'Haberdeki "sabah" ve "öğleden sonra" sözcükleri hangi olayın önce olduğunu gösterir.',
        aciklama: 'Haber sondan anlatıyor ama olaylar şöyle oldu: sabah gördük → su verdik → haber verdik → ekip arandı → öğleden sonra veterinere götürüldü.' },
      { id: 'h9', tur: 'secmeli', kazanim: 'T.4.3.18', dogru: 0, ozet: 'Eksik bilgiyi fark etme',
        soru: 'Toprak haberini şöyle yazdı: "Öğrenciler kitap bağışladı. Çok güzel oldu." Gazete sorumlusu haberi eksik buldu. Toprak\'ın öncelikle hangi bilgileri eklemesi gerekir?',
        secenekler: [
          'Bağışın ne zaman, nerede ve neden yapıldığını.',
          'Kendi adını, sınıfını ve numarasını.',
          'Başlığı büyük harfle ve renkli kalemle yazmayı.',
          'Kitapların renklerini, kalınlıklarını ve sayısını.'],
        ipucu: 'İyi bir haberde hangi soruların cevabı bulunmalıydı?',
        aciklama: 'Haberde kim, ne, nerede, ne zaman, neden, nasıl sorularının cevapları olmalıdır. Toprak\'ın haberinde yalnız "kim" ve "ne" var; yer, zaman ve sebep eksik.' },
      { id: 'h10', tur: 'dogruyanlis', kazanim: 'T.4.3.18', ozet: '5N 1K kontrolü',
        soru: 'Muhabir defterindeki son notları oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['"Nasıl?" sorusu, olayın oluş biçimini öğrenmek için sorulur.', true, 'Örnek: "Yürüyerek gittiler." cevabı bu soruya aittir.'],
          ['İyi bir haberde altı sorunun cevabı bulunur; ama her metinde hepsi yazmayabilir.', true, 'Kısa bir metinde örneğin sebep yazmayabilir; o zaman o sorunun cevabı metinde yoktur.'],
          ['Metinde yazmayan bir bilgiyi uydurup cevap olarak yazabiliriz.', false, 'Cevabı metinden buluruz; uydurulan bilgi haberi yanlış yapar.'],
          ['"Ne zaman?" sorusunun cevabı "dün akşam" olabilir.', true, 'Zaman bildiren sözler bu sorunun cevabıdır.']],
        ipucu: 'Az önce bir metinde cevabı olmayan soruları işaretlemiştin; onu hatırla.',
        aciklama: '5N 1K sorularının cevapları metinden bulunur. Metinde olmayan bilgi "yoktur" diye belirtilir, uydurulmaz.' },
    ]},
  ],
};
