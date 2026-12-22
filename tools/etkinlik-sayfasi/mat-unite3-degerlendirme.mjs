// Her madde 5 puan; bütün alt cevaplar birlikte değerlendirilir. Toplam 100 puan.
const h=(islem,cevap)=>({islem,cevap});
const yaz=(id,kazanim,s,cevap,hesaplar,satir=2)=>({tur:'yaz',baslik:id.toUpperCase(),puan:'5 puan',kazanim,sorular:[{id,s,cevap,satir,hesaplar}]});
const coktan=(id,kazanim,s,sec,d,hesaplar)=>({tur:'coktan',baslik:id.toUpperCase(),puan:'5 puan',kazanim,sorular:[{id,s,sec,d,hesaplar}]});
const kareli=(id,kazanim,islem)=>({id,kazanim,islem});
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
 ders:'Matematik',baslik:'Çarpma ve Bölme Ünite Değerlendirmesi',konu:'Çarpma ve Bölme Ünite Değerlendirmesi',tahtaTur:'değerlendirme',
 css:`.no{display:none}.ust h1{font-size:13pt}.blok{padding:1.5mm 2mm;margin-bottom:2mm}.blok h3{font-size:10.5pt}.icerik{column-gap:4mm}.karelik{--k:4.5mm;justify-content:space-around}.kkap p{max-width:84mm}.puan-kutusu{border:1.5px solid #111;padding:1.3mm 3mm;display:flex;justify-content:space-between}.ANAHTAR .ornek{font-size:10pt}.gs{width:5mm;height:5mm}.liste li{margin-bottom:1mm}.sayfa:first-of-type .ust{flex-wrap:wrap}.kim{flex-basis:100%;grid-template-columns:auto 70mm auto 50mm!important}`,
 sayfalar:[[
 {tur:'html',genis:true,baslik:false,kenar:false,html:'<div class="puan-kutusu"><span>20 soru × 5 puan = 100 puan · İşlemlerini göster.</span><strong>Puan: ______ / 100</strong></div>',anahtarHtml:'<div class="puan-kutusu">Her soru 5 puan. Çoklu cevaplarda hepsi doğruysa 5; aksi hâlde 0 puan. Toplam 100.</div>'},
 {tur:'kareli',genis:true,baslik:'K01–K02 · Kareli işlemler',puan:'2 × 5 puan',yonerge:'Çarpmaları ara çarpımlarıyla yap.',sutun:2,islemler:[kareli('k01','M.4.1.4.1','426x37'),kareli('k02','M.4.1.4.1','763x24')]},
 coktan('k03','M.4.1.4.2','24 × 4 × 25 için çarpma sırasını değiştirerek hangi yol izlenebilir?',[`24 × (4 × 25) = ${24*4*25}`,'24 × (4 + 25) = 696','(24 + 4) × 25 = 700','(24 × 4) + 25 = 121'],0,[h('24 * 4 * 25',24*4*25)]),
 yaz('k04','M.4.1.4.3','28 kutunun her biri 25 TL, 36 paketin her biri 50 TL. Toplam tutarı kısa yoldan bul.',`28 × 25 = ${28*25}; 36 × 50 = ${36*50}; toplam ${28*25+36*50} TL.`,[h('28 * 25',28*25),h('36 * 50',36*50),h('28 * 25 + 36 * 50',28*25+36*50)]),
 yaz('k05','M.4.1.4.3','143 × 700 için 10010 yazılmış. Sıfır hatasını düzelt; doğru sonucu bul.',`143 × 7 = ${143*7}; 100 katı ${143*700}. İki sıfır eklenmeliydi.`,[h('143 * 7',143*7),h('143 * 700',143*700)]),
 {tur:'eslestir',baslik:'K06',puan:'5 puan',kazanim:'M.4.1.4.3',yonerge:'Kısa yoldan çarpıp eşleştir.',id:'k06',ciftler:[['72 × 5',String(72*5)],['52 × 25',String(52*25)],['58 × 50',String(58*50)]],hesaplar:[h('72 * 5',72*5),h('52 * 25',52*25),h('58 * 50',58*50)]},
 yaz('k07','M.4.1.4.4','306 × 1000 ile 306 × 10 çarpımlarının farkını zihinden bul.',`${306*1000} − ${306*10} = ${306*1000-306*10}.`,[h('306 * 1000',306*1000),h('306 * 10',306*10),h('306 * 1000 - 306 * 10',306*1000-306*10)]),
 yaz('k08','M.4.1.4.5','58 × 7 için 58’i en yakın onluğa yuvarla. Tahmini, gerçek sonucu ve aralarındaki farkı yaz.',`Tahmin ${60*7}; gerçek ${58*7}. Tahmin ${60*7-58*7} fazladır.`,[h('60 * 7',60*7),h('58 * 7',58*7),h('60 * 7 - 58 * 7',60*7-58*7)]),
 {tur:'tablo',baslik:'K09',puan:'5 puan',id:'k09',kazanim:'M.4.1.4.6',yonerge:'İki ürünün toplam tutarını hesapla.',basliklar:['Ürün','Adet','Fiyat'],satirlar:[['Dosya','136','18 TL'],['Albüm','84','27 TL'],['Toplam tutar','','?'+(136*18+84*27)+' TL']],hesaplar:[h('136 * 18',136*18),h('84 * 27',84*27),h('136 * 18 + 84 * 27',136*18+84*27)]},
 yaz('k10','M.4.1.4.6','Bir atölye 16 gün boyunca günde 235 parça üretiyor. Bu parçaların 480’i kullanılıyor. Kaç parça kalır?',`235 × 16 = ${235*16}; ${235*16} − 480 = ${235*16-480} parça.`,[h('235 * 16',235*16),h('235 * 16 - 480',235*16-480)])
 ],[
 yaz('k11','M.4.1.4.6','Her biri 24 koltuklu 18 salon var. Her koltuk için 35 TL ödenirse tüm koltuklar toplam kaç TL eder?',`18 × 24 = ${18*24} koltuk; ${18*24} × 35 = ${18*24*35} TL.`,[h('18 * 24',18*24),h('18 * 24 * 35',18*24*35)]),
 {tur:'kareli',genis:true,baslik:'K12–K13 · Kareli bölmeler',puan:'2 × 5 puan',yonerge:'Bölümü ve kalanı bul; sağlamanı yap.',sutun:2,islemler:[kareli('k12','M.4.1.5.1','952:28'),kareli('k13','M.4.1.5.2','8647:7')]},
 yaz('k14','M.4.1.5.1','947 : 32 için bölüm 28, kalan 51 yazılmış. Bu sonuç neden geçersiz? Doğru bölüm ve kalanı bul.',`Kalan 32’den küçük olmalı. Bölüm ${Math.floor(947/32)}, kalan ${947%32}.`,[h('Math.floor(947 / 32)',Math.floor(947/32)),h('947 % 32',947%32)]),
 {tur:'tablo',baslik:'K15',puan:'5 puan',id:'k15',kazanim:'M.4.1.5.3',yonerge:'Bölmeleri zihinden yap.',basliklar:['İşlem','Bölüm'],satirlar:[['63000 : 10','?'+63000/10],['63000 : 100','?'+63000/100],['63000 : 1000','?'+63000/1000]],hesaplar:[h('63000 / 10',63000/10),h('63000 / 100',63000/100),h('63000 / 1000',63000/1000)]},
 yaz('k16','M.4.1.5.4','5376 : 6 için bölüneni en yakın yüzlüğe yuvarla. Tahmini ve gerçek bölümü karşılaştır.',`Tahmin ${5400/6}; gerçek ${5376/6}. Tahmin ${5400/6-5376/6} fazladır.`,[h('5400 / 6',5400/6),h('5376 / 6',5376/6),h('5400 / 6 - 5376 / 6',5400/6-5376/6)]),
 yaz('k17','M.4.1.5.4','6384 : 8 için bölüneni en yakın yüzlüğe yuvarla. Tahmin, gerçek bölüm ve fark kaçtır?',`Tahmin ${6400/8}; gerçek ${6384/8}. Tahmin ${6400/8-6384/8} fazladır.`,[h('6400 / 8',6400/8),h('6384 / 8',6384/8),h('6400 / 8 - 6384 / 8',6400/8-6384/8)]),
 yaz('k18','M.4.1.5.5','Bölen 8, bölüm 246, kalan 7 ise bölünen kaçtır?',`246 × 8 + 7 = ${246*8+7}.`,[h('246 * 8 + 7',246*8+7)]),
 coktan('k19','M.4.1.5.6','Bir geziye 194 kişi katılacak. Her minibüs 15 kişi alıyor. En az kaç minibüs gerekir?',[String(Math.floor(194/15)),String(Math.ceil(194/15)),'14','15'],1,[h('Math.floor(194 / 15)',Math.floor(194/15)),h('194 % 15',194%15),h('Math.ceil(194 / 15)',Math.ceil(194/15))]),
 yaz('k20','M.4.1.5.6','5837 metre ipten 229 metre ayrılıyor. Kalan ipten 6 metrelik kaç tam parça çıkar?',`5837 − 229 = ${5837-229} m. Bölüm ${Math.floor((5837-229)/6)}, kalan ${(5837-229)%6} m; ${Math.floor((5837-229)/6)} tam parça.`,[h('5837 - 229',5837-229),h('Math.floor((5837 - 229) / 6)',Math.floor((5837-229)/6)),h('(5837 - 229) % 6',(5837-229)%6)])
 ]]
};
