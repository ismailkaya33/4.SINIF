// F.4.4.2.1. Farklı maddelerin kütle ve hacimlerini ölçerek karşılaştırır.
// F.4.4.2.2. Ölçülebilir özelliklerini kullanarak maddeyi tanımlar.
// Yıllık plan: 17. hafta (11–15 Ocak), 4. Ünite: Maddenin Özellikleri.
const silindir = `<svg viewBox="0 0 60 110" aria-hidden="true"><path d="M16 8h28v92a14 14 0 0 1-28 0z" fill="#eaf6ff" stroke="#30566e" stroke-width="3"/><path d="M16 56h28v44a14 14 0 0 1-28 0z" fill="#8fd0f0" stroke="#30566e" stroke-width="2"/><path d="M18 30h10M18 42h10M18 54h14M18 66h10M18 78h10" stroke="#30566e" stroke-width="2"/></svg>`;
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eef9f1"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#1f7a4d">Ölç, karşılaştır, maddeyi tanı!</text>
  <g transform="translate(96,46)">
    <path d="M0 8 v58" stroke="#6b4a1f" stroke-width="6"/><path d="M-46 24 h92" stroke="#6b4a1f" stroke-width="5"/>
    <path d="M-34 66 h68 l10 16 h-88z" fill="#c8a36a" stroke="#6b4a1f" stroke-width="3"/>
    <path d="M-62 24 v18M-16 24 v18" stroke="#6b4a1f" stroke-width="2"/>
    <path d="M-80 42 q18 20 36 0z" fill="#ffd79a" stroke="#6b4a1f" stroke-width="3"/>
    <path d="M-34 42 q18 20 36 0z" fill="#ffd79a" stroke="#6b4a1f" stroke-width="3"/>
    <circle cx="-62" cy="36" r="8" fill="#9aa6ad" stroke="#4b5559" stroke-width="2"/>
  </g>
  <g transform="translate(240,30)">${silindir.replace('<svg viewBox="0 0 60 110" aria-hidden="true">', '<g transform="scale(0.95)">').replace('</svg>', '</g>')}</g>
  <text x="96" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="#1f5f3f">kütle · gram</text>
  <text x="258" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="#1f5f3f">hacim · mililitre</text>
</svg>`;

export default {
  id: 'fen-kutle-hacim',
  ad: 'Ölçüm Laboratuvarı: Kütle ve Hacim',
  ders: 'Fen', dersAd: 'Fen Bilimleri', tur: 'etkinlik',
  hedef: 'Fen/kutlehacim.html',
  giris: 'Defne ile Poyraz, okulun fen laboratuvarında "Hangi cisim daha ağır, hangisi daha çok yer kaplar?" sorusunu çözmek istiyor. Elinde eşit kollu terazi, dereceli silindir ve bir sürü cisim var. Ölçümleri birlikte yapalım!',
  kapak,
  bolumler: [
    { ad: '1. İstasyon · Ölçüm araçları', sorular: [
      { id: 'k1', tur: 'eslestir', kazanim: 'F.4.4.2.1', ozet: 'Araç – ölçtüğü büyüklük',
        soru: 'Laboratuvar masasındaki araçları, ölçtükleri şeyle eşleştir.',
        ciftler: [
          ['Eşit kollu terazi', 'Cismin kütlesini gram olarak ölçer.'],
          ['Dereceli silindir', 'Sıvının hacmini mililitre olarak ölçer.'],
          ['Taşırma kabı', 'Suya batan katı cismin hacmini taşan suyla bulur.'],
          ['Cetvel', 'Cismin uzunluğunu santimetre olarak ölçer.']],
        ipucu: 'Hangi araçta su var? Hangisinde kefe var?',
        aciklama: 'Kütle teraziyle, sıvı hacmi dereceli silindirle, katı cismin hacmi taşırma kabıyla, uzunluk cetvelle ölçülür.' },
      { id: 'k2', tur: 'grupla', kazanim: 'F.4.4.2.1', ozet: 'Kütle / hacim birimleri',
        soru: 'Poyraz birimleri karıştırdı. Her birim kartını doğru sepete taşı.',
        gruplar: ['Kütle birimi', 'Hacim birimi'],
        kartlar: [
          { t: 'gram', g: 0 }, { t: 'kilogram', g: 0 }, { t: 'ton', g: 0 },
          { t: 'mililitre', g: 1 }, { t: 'litre', g: 1 }, { t: 'yarım litre', g: 1 }],
        ipucu: 'Terazide okunan birimler kütle, kapta okunan birimler hacim birimidir.',
        aciklama: 'Kütle: gram, kilogram, ton. Hacim: mililitre, litre (yarım litre de bir hacim ölçüsüdür).' },
      { id: 'k3', tur: 'isaretle', kazanim: 'F.4.4.2.2', sutun: 3, ozet: 'Ölçülebilir özellikler',
        soru: 'Bir maddeyi tanımlarken ölçü aletiyle ölçebileceğimiz bütün özellikleri işaretle.',
        ogeler: [
          { t: 'Kütlesi', dogru: true }, { t: 'Hacmi', dogru: true }, { t: 'Rengi' },
          { t: 'Uzunluğu', dogru: true }, { t: 'Kokusu' }, { t: 'Tadı' }],
        ipucu: 'Gözle, burnunla ya da dilinle anladığın özellik sayı ile yazılabilir mi?',
        aciklama: 'Kütle, hacim ve uzunluk bir aletle ölçülür ve sayı ile yazılır. Renk, koku ve tat duyu organlarımızla anlaşılır; ölçülemez.' },
    ]},
    { ad: '2. İstasyon · Terazide kütle', sorular: [
      { id: 'k4', tur: 'kisa', kazanim: 'F.4.4.2.1', dogru: 77, birim: 'gram', ozet: 'Terazi okuma: 50+20+5+2',
        soru: 'Defne taşı eşit kollu terazinin sol kefesine koydu. Terazi dengeye geldiğinde sağ kefede 50 gramlık, 20 gramlık, 5 gramlık ve 2 gramlık ağırlıklar duruyordu. Taşın kütlesi kaç gramdır?',
        ipucu: 'Terazi dengedeyse iki kefedeki kütleler eşittir. Sağ kefedeki ağırlıkları topla.',
        aciklama: '50 + 20 + 5 + 2 = 77 gram. Terazi dengede olduğu için taşın kütlesi de 77 gramdır.' },
      { id: 'k5', tur: 'kisa', kazanim: 'F.4.4.2.1', dogru: 90, birim: 'gram', ozet: 'Özdeş bilyelerle çok adımlı kütle',
        soru: 'Üç özdeş cam bilye teraziye konduğunda toplam kütleleri 54 gram çıktı. Aynı bilyelerden 5 tanesinin kütlesi kaç gram olur?',
        ipucu: 'Önce bir bilyenin kütlesini bul: 54 : 3. Sonra 5 ile çarp.',
        aciklama: '54 : 3 = 18 gram bir bilye. 18 × 5 = 90 gram.' },
      { id: 'k6', tur: 'dogruyanlis', kazanim: 'F.4.4.2.1', ozet: 'Kütle–hacim yanılgıları',
        soru: 'Laboratuvar defterindeki cümleleri oku: doğru mu, yanlış mı?',
        ifadeler: [
          ['Büyük görünen bir cismin kütlesi her zaman daha fazladır.', false, 'Büyük bir sünger, küçük bir demir bilyeden daha hafif olabilir. Göz yanıltır, terazi yanıltmaz.'],
          ['Hacim, maddenin kapladığı yerdir.', true, 'Bir cisim ne kadar yer kaplıyorsa hacmi o kadardır.'],
          ['Kütle, eşit kollu terazi ile ölçülür.', true, 'Kefeler dengeye gelince cismin kütlesi okunur.'],
          ['Bir cismi ikiye bölersek her parçanın kütlesi bütünün kütlesine eşit olur.', false, 'İki parçanın kütleleri toplanınca bütünün kütlesi bulunur; tek parça daha hafiftir.']],
        ipucu: 'Sünger ile demir bilyeyi düşün.',
        aciklama: 'Göz kararıyla "büyük olan ağırdır" demek yanlıştır; ölçmek gerekir. Hacim kaplanan yerdir, kütle teraziyle ölçülür.' },
    ]},
    { ad: '3. İstasyon · Suyla hacim ölçme', sorular: [
      { id: 'k7', tur: 'kisa', kazanim: 'F.4.4.2.1', dogru: 35, birim: 'mililitre', ozet: 'Taşan su yöntemiyle hacim',
        soru: 'Dereceli silindirdeki su 60 mililitre çizgisindeydi. Poyraz taşı silindire yavaşça bıraktığında su 95 mililitre çizgisine çıktı. Taşın hacmi kaç mililitredir?',
        ipucu: 'Su kaç mililitre yükseldi? Yükselen miktar, taşın kapladığı yerdir.',
        aciklama: '95 − 60 = 35 mililitre. Taş suyun içinde 35 mililitrelik yer kapladığı için su o kadar yükseldi.' },
      { id: 'k8', tur: 'sirala', kazanim: 'F.4.4.2.1', ozet: 'Taşırma kabıyla ölçüm adımları',
        soru: 'Katı bir cismin hacmini taşırma kabıyla ölçmenin adımlarını doğru sıraya koy.',
        ogeler: [
          'Taşırma kabını, musluğundan su akıncaya kadar doldur ve akmanın durmasını bekle.',
          'Kabın musluğunun altına boş dereceli silindiri yerleştir.',
          'Cismi kabın içine yavaşça bırak.',
          'Taşan suyun dereceli silindire dolmasını bekle.',
          'Dereceli silindirdeki suyun mililitre değerini oku.'],
        ipucu: 'Önce hazırlık yapılır, en son ölçü okunur.',
        aciklama: 'Taşan su, cismin kapladığı yer kadardır. Bu yüzden silindirde okunan değer cismin hacmidir.' },
      { id: 'k9', tur: 'sayidogrusu', kazanim: 'F.4.4.2.1', min: 0, max: 500, adim: 50, etiket: 100, dogru: 350, tolerans: 0, ozet: 'Toplam hacmi gösterme',
        soru: 'Defne 250 mililitre suyun içine, hacmi 100 mililitre olan ve suda batan bir metal küp bıraktı. Suyun yükseldiği yeni değeri sayı doğrusunda göster.',
        ipucu: 'Suyun hacmi ile küpün hacmini topla.',
        aciklama: '250 + 100 = 350 mililitre. Silindirdeki su 350 mililitre çizgisine yükselir.' },
    ]},
    { ad: '4. İstasyon · Maddeyi tanımla', sorular: [
      { id: 'k10', tur: 'bosluk', kazanim: 'F.4.4.2.2', ozet: 'Madde tanımı cümlesi',
        soru: 'Laboratuvar defterinin özet cümlesini tamamla. Kartları boşluklara sürükle.',
        metin: 'Kütlesi olan ve yer kaplayan her şey maddedir. Maddenin terazi ile ölçülen özelliğine ___ , kapladığı yere ise ___ denir. Bu iki özellik ___ olduğu için maddeyi tanımlarken kullanılır.',
        dogru: ['kütle', 'hacim', 'ölçülebilir'],
        celdirici: ['renk', 'koku'],
        ipucu: 'Terazi hangi özelliği ölçer? Kapladığı yer hangisidir?',
        aciklama: 'Kütlesi ve hacmi olan her şey maddedir; bu iki özellik ölçülebilir olduğu için maddeyi tanımlamada kullanılır.' },
      { id: 'k11', tur: 'secmeli', kazanim: 'F.4.4.2.1', dogru: 1, ozet: 'Karşılaştırma: eşit hacim farklı kütle',
        soru: 'Defne, aynı büyüklükte iki kutuyu ağzına kadar doldurdu: birini kuma, ötekini pamuğa. Kutuları teraziye koyunca kum dolu kutu aşağı indi. Bu deneyden hangi sonuç çıkar?',
        secenekler: [
          'Kumun hacmi pamuğun hacminden fazladır.',
          'İki maddenin hacmi eşittir ama kumun kütlesi daha fazladır.',
          'Pamuğun kütlesi ve hacmi kumdan fazladır.',
          'Pamuk madde değildir, bu yüzden hafif kalmıştır.'],
        ipucu: 'Kutular aynı büyüklükte ve ikisi de ağzına kadar dolu. Hangi özellik aynı, hangisi farklı?',
        aciklama: 'Kutular aynı olduğu için iki maddenin hacmi eşittir. Terazi kum tarafına indiğine göre kumun kütlesi daha fazladır. Bu yüzden "büyüklük = ağırlık" demek yanlıştır.' },
      { id: 'k12', tur: 'secmeli', kazanim: 'F.4.4.2.2', dogru: 2, ozet: 'Hata bulma: ölçüm kaydı',
        soru: 'Poyraz deney defterine şöyle yazdı: "Taşın kütlesi 120 mililitre, hacmi 45 gramdır." Öğretmeni cümlede bir hata buldu. Hata nedir?',
        secenekler: [
          'Taşın kütlesi ölçülemez, yalnız hacmi ölçülür.',
          'Sayılar çok büyük yazılmış, küçültmesi gerekirdi.',
          'Birimler yer değiştirmiş: kütle gram, hacim mililitre ile yazılmalıydı.',
          'Kütle ve hacim aynı şey olduğu için iki kez yazmasına gerek yoktu.'],
        ipucu: 'Terazide hangi birim okunur, dereceli silindirde hangi birim?',
        aciklama: 'Doğrusu: "Taşın kütlesi 120 gram, hacmi 45 mililitredir." Kütle gram ile, hacim mililitre ile yazılır.' },
    ]},
  ],
};
