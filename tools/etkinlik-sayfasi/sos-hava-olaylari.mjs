import { simge } from '../gorsel-kutuphane.mjs';

// SB.4.3.4 — 14–18 Aralık. Veriler, grafik çalışması için örnektir.
const turler = [['Güneşli', 'gunes'], ['Bulutlu', 'bulut'], ['Yağmurlu', 'yagmur'], ['Karlı', 'kar']];
const ikon = ad => `<span style="display:inline-flex;width:6mm;height:6mm;vertical-align:middle">${simge(ad)}</span>`;
function grafik(sayilar, birim, bos = false) {
  return `<table style="width:100%;border-collapse:collapse">${turler.map(([ad, s], i) =>
    `<tr><th style="width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm">${ad}</th><td style="border-bottom:1px solid #aaa;padding:1mm;height:10mm">${bos
      ? Array.from({ length:6 }, () => '<span style="display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm"></span>').join('')
      : Array.from({ length:sayilar[i] }, () => ikon(s)).join(' ')}</td></tr>`).join('')}</table><p style="margin:1mm 0 0"><b>Anahtar: 1 simge = ${birim} gün.</b> ${bos ? 'Her kutuya en çok bir simge çiz; artan kutuları boş bırak.' : 'Aynı satırdaki her simge, o satırın hava türünü gösterir.'}</p>`;
}
const gozlemler = [
  ['7 Aralık', 'Güneşli', '14 Aralık', 'Yağmurlu'],
  ['8 Aralık', 'Bulutlu', '15 Aralık', 'Güneşli'],
  ['9 Aralık', 'Yağmurlu', '16 Aralık', 'Bulutlu'],
  ['10 Aralık', 'Güneşli', '17 Aralık', 'Karlı'],
  ['11 Aralık', 'Karlı', '18 Aralık', 'Güneşli'],
  ['12 Aralık', 'Bulutlu', '19 Aralık', 'Yağmurlu'],
  ['13 Aralık', 'Güneşli', '20 Aralık', 'Güneşli']
];

export default {
  ders: 'Sosyal', baslik: 'Hava Olayları ve Resimli Grafik',
  css: '.blok { margin-bottom:1.4mm; padding:1.2mm 2.2mm; } .sayfa:nth-child(2) .cizgi { height:5mm; } .sayfa:nth-child(2) .tablo td { padding:.35mm 1.4mm; } .izg.lb td { height:9mm; }',
  sayfalar: [[
    { tur:'metin', genis:true, baslik:'Gözlemden grafiğe', metin:[
      'Güneşli, bulutlu, parçalı bulutlu, yağmurlu, karlı, rüzgârlı, sisli, şimşekli/fırtınalı hava ve dolu çevremizde gözleyebileceğimiz hava olaylarıdır. Aynı gün birden fazla olay görülebilir.',
      'Aynı yerde ve saatte, güvenli bir noktadan gözlem yap; tarihi ve olayları kaydet. Tahminini gözlem gibi yazma. Resimli grafikte her resim belirli sayıda günü gösterir; bu sayı anahtar/açıklama satırında belirtilir. Bu çalışmada her gün tek hava türü kaydedilmiştir.'
    ]},
    { tur:'html', genis:true, baslik:'Bir aylık hava kaydı', yonerge:'30 günlük örnek kaydı incele. Simge sayısı ile gün sayısını ayırt et.', html:grafik([6,4,3,2],2), anahtarHtml:grafik([6,4,3,2],2) },
    { tur:'bosluk', genis:true, baslik:'Grafiği çözümle', maddeler:[
      'En çok görülen hava [güneşli], en az görülen hava [karlı] havadır.',
      'Bulutlu günler, karlı günlerden [4] gün fazladır.',
      'Güneşli ve yağmurlu günlerin toplamı [18] gündür; bu toplam, bulutlu ve karlı günlerin toplamından [6] gün fazladır.',
      'Karlı günler 2 gün artsaydı ve güneşli günler 2 gün azalsaydı toplam simge sayısı [15] olurdu.'
    ]},
    { tur:'sifre', genis:true, baslik:'Gözlem şifresi', yonerge:'Doğru seçeneklerin harflerini sırayla kutulara yaz.', kelime:'BULUT', sorular:[
      { s:'Sis varken hangi gözlem kaydı uygundur?', sec:['Uzağı görmek zorlaştı.','Yarın kar yağacak.','Her yer sıcaktır.'], d:0 },
      { s:'Aynı gün yağmur ve rüzgâr görüldü. Nasıl kaydedilir?', sec:['Yalnız sevilen olay','İki olay da','Hiçbiri'], d:1 },
      { s:'1 simge 2 günse 8 günlük kayıt için kaç simge gerekir?', sec:['16','8','4'], d:2 },
      { s:'Hangi kayıt karşılaştırmayı daha güvenilir yapar?', sec:['Farklı saatler','Aynı yer ve saat','Yalnız tatil günleri'], d:1 },
      { s:'Dolu ile karı ayırırken neye bakılır?', sec:['Yağışın tanesine','Takvimdeki aya','Günün adına'], d:0 }
    ]},
    { tur:'dy', genis:true, baslik:'Önlem ve kanıt', maddeler:[
      ['Şimşekli havada açık alandaki tek ağacın altına sığınmak güvenlidir.',false],
      ['Yağmurluk seçmek bir önlemdir; yağışı kaydetmek bir gözlemdir.',true],
      ['Bir günlük kar gözlemi, bütün haftanın karlı geçtiğini kanıtlar.',false]
    ]}
  ],[
    { tur:'tablo', genis:true, baslik:'İki haftalık gözlem defteri', yonerge:'7–20 Aralık tarihleri arasında her gün aynı yerde ve saatte tek hava türü kaydedilmiştir. İki haftayı birlikte say.', basliklar:['1. hafta / tarih','Hava','2. hafta / tarih','Hava'], satirlar:gozlemler },
    { tur:'html', genis:true, baslik:'Grafiği sen çiz', yonerge:'Önce her türün günlerini say. Tablodaki 14 günü, aşağıdaki anahtara göre simgelere dönüştür.', html:grafik([6,3,3,2],1,true), anahtarHtml:grafik([6,3,3,2],1) },
    { tur:'yaz', genis:true, baslik:'Say, denetle, tersine düşün', sorular:[
      { s:'Bir yorumda “İkinci hafta güneşli gün sayısı azaldı.” deniyor. İki haftanın sayılarını yazarak hatayı düzelt.', satir:2, cevap:'İlk hafta 3, ikinci hafta 3 gün güneşlidir. Azalma yoktur; sayılar eşittir.' },
      { s:'Bu 14 gün için “1 simge = 2 gün” anahtarı seçilse her türü yalnız tam simgelerle gösterebilir miydin? İki türü örnek vererek açıkla.', satir:2, cevap:'Hayır. Bulutlu ve yağmurlu günler üçer gündür; her biri 1 tam ve yarım simge gerektirir.' }
    ]},
    { tur:'labirent', genis:true, baslik:'Doğru gözlemin yolu', yonerge:'Yalnız doğru ifadelerden geç. Yatay veya dikey ilerle; çapraz geçme.', sutun:5, satir:4,
      dogru:['Sis görüşü azaltır.','Dolu buz taneleridir.','Rüzgâr havanın hareketidir.','Yağmur sıvı yağıştır.','Kar donmuş yağıştır.','Gözlem tarihi yazılır.','Grafiğin anahtarı okunur.','Bulgular kaydedilir.'],
      yanlis:['Sis görüşü artırır.','Dolu sıvı yağıştır.','Rüzgâr hiç gözlenemez.','Kar sıvı damladır.','Tahmin kesin gözlemdir.','Tarih yazmak gereksizdir.','Anahtar önemsizdir.','Her simge bir gündür.','Bulutlar hep yağdırır.','Güneşli hava hep sıcaktır.','Şimşekte ağaç güvenlidir.','Yağmurluk yağışı durdurur.']
    },
    { tur:'bosluk', genis:true, baslik:'Son kontrol', maddeler:[
      'İki haftada güneşli olmayan [8] gün vardır. Bunların [6] günü bulutlu veya yağmurludur.',
      'Yağmurlu günlerden biri güneşli olarak düzeltilirse güneşli gün sayısı [7], yağmurlu gün sayısı [2] olur; toplam gün sayısı [14] kalır.'
    ]}
  ]]
};
