// Brif B: yalnız dört etkinlik üretir. Katalog, haftalık şerit ve kişisel veri okunmaz.
import fs from 'node:fs';
import { simge } from './gorsel-kutuphane.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const source=read('Matematik/carpmaustalari.html');
let motor=source.slice(source.indexOf('const RaporMotoru ='),source.indexOf('</script>',source.indexOf('const RaporMotoru =')));
// v3 yerel uyarlamaları: cevap metni; boşların yalnız bitiş toplamına katılması.
// Boş sorular için 4d:answer üretilmez. Ortak motor dosyası değiştirilmez.
motor=motor.replace("correct: !x.c, firstTry: !!x.i && !x.c }","correct: !x.c, firstTry: !!x.i && !x.c, answer: x.answer }")
 .replace("k: i, m: String(r.madde", "answer: String(r.answer || '').slice(0,80), k: i, m: String(r.madde")
 .replace('if (!a.length) return;', '// Boş bitiriş de sonuç üretir.')
 .replace('const toplam = a.length, ilk', 'const toplam = OYUN.soruSayisi, ilk');
// Sunucunun ilk kayıt kilidi, onayda farklı bir cevap dönse de raporda esas alınır.
motor=motor.replace('function ozet() {',`function kesinKayit(x) {
 const a=kayitliCevaplar[x.m];
 return a ? {...x,i:a.firstTry?1:0,c:a.correct?0:1,answer:a.answer} : x;
}
function ozet() {`)
 .replace('kayit.concat(oncekiKayitlar())','kayit.map(kesinKayit).concat(oncekiKayitlar())')
 .replace('kayit.filter(x => !x.r).concat(oncekiKayitlar())','kayit.filter(x => !x.r).map(kesinKayit).concat(oncekiKayitlar())');
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const games=[];
function game(file,id,ad,kod,hedef,tema,renk,icon){const o={file,id,ad,tur:'etkinlik',soruSayisi:0,kazanimlar:[{kod,ad:hedef}],tema,renk,icon,maddeler:[],yansitmalar:[]};games.push(o);return o;}
function add(o,id,kad,soru,dogru,yanlislar,why,extra={}){o.maddeler.push({id,kad,soru,dogru,yanlislar,why,kaz:o.kazanimlar[0].kod,tur:'secim',ipucu:'Verilenleri ve isteneni ayrı ayrı incele.',...extra});}
const s=game('Sosyal/havagozlem.html','sos-hava-gozlem','Hava Gözlem İstasyonu','SB.4.3.4','Hava gözlemlerimi resimli grafiğe aktarırım.','Bulut rehberle gözlem kayıtlarını düzenle, grafikleri tamamla ve hataları keşfet.','#126b79','☁️');
const names=['Güneşli','Bulutlu','Yağmurlu','Karlı','Rüzgârlı'];
const keys=['gunes','bulut','yagmur','kar','ruzgar'];
function weather(id,kad,counts,type,param,unit=1){
 let q,ans,why,extra={counts,unit,view:'grafik',hava:keys};
 if(type==='say'){q=`Grafikte ${names[param].toLocaleLowerCase('tr')} gözlenen kaç gün var?`;ans=counts[param]*unit;why=`${counts[param]} simge × ${unit} gün = ${ans} gün.`;}
 if(type==='toplam'){q='Grafikte toplam kaç gözlem simgesi var?';ans=counts.reduce((a,b)=>a+b)*unit;why=`Her satırdaki simgeleri topla: ${counts.join(' + ')} = ${ans} gözlem. Bir günde birden çok olay olabilir.`;}
 if(type==='fark'){q=`${names[param[0]]} gün sayısı ${names[param[1]].toLocaleLowerCase('tr')} gün sayısından kaç fazladır?`;ans=(counts[param[0]]-counts[param[1]])*unit;why=`${counts[param[0]]*unit} − ${counts[param[1]]*unit} = ${ans} gün.`;}
 if(type==='tamamla'){q=`Tablodaki ${names[param].toLocaleLowerCase('tr')} satırını grafiğe aktar. Eksik satıra gereken sayıda simge yerleştir.`;ans=counts[param];why=`${counts[param]*unit} gün ÷ ${unit} gün/simge = ${ans} simge.`;extra={...extra,tur:'tamamla',target:param,view:'tablo-grafik'};}
 if(type==='ters'){q=`${names[param]} satırını tabloya aktar: gün sayısı kaçtır?`;ans=counts[param]*unit;why=`Tabloya simge sayısı değil, ${counts[param]} × ${unit} = ${ans} gün yazılır.`;extra.view='grafik-tablo';}
 if(type==='en'){q='En çok gözlenen hava olayı hangisidir?';ans=names[counts.indexOf(Math.max(...counts))];why=`En uzun satır ${ans.toLocaleLowerCase('tr')} günlere aittir.`;}
 if(type==='az'){q='En az gözlenen hava olayı hangisidir?';ans=names[counts.indexOf(Math.min(...counts))];why=`En kısa satır ${ans.toLocaleLowerCase('tr')} günlere aittir.`;}
 if(type==='hata'){q=`Tablo ile grafiği karşılaştır. Hangi satırda bir simge eksik çizilmiştir?`;ans=names[param];why=`${ans} satırında ${counts[param]} simge olmalı; grafikte ${counts[param]-1} simge var.`;extra={...extra,view:'hata',error:param};}
 const row=Array.isArray(param)?param[0]:param??0;
 const neighbour=counts[(row+1)%counts.length]!==ans?counts[(row+1)%counts.length]:counts[(row+counts.length-1)%counts.length];
 const wrong=typeof ans==='number'?
  [[String(unit===1?neighbour:ans+unit+2),unit===1?'komsu-satir':'olcegi-karistirma'],[String(ans+1),'bir-fazla'],[String(Math.max(0,ans-1)),'bir-eksik'],[String(ans+2),'iki-fazla']]
   .filter((x,i,a)=>x[0]!==String(ans)&&a.findIndex(y=>y[0]===x[0])===i).slice(0,3):
  names.filter(n=>n!==ans).slice(0,3).map(n=>[n,'satir-karsilastirma']);
 add(s,id,kad,q,String(ans),wrong.filter((x,i,a)=>x[0]!==String(ans)&&a.findIndex(y=>y[0]===x[0])===i),why,{...extra,ipucu:({say:'Sorulan satırı bul. Simgeleri atlamadan say ve simge anahtarını oku.',toplam:'Bütün satırları incele. Aynı günde farklı olaylar kaydedilmiş olabilir.',fark:'Sorulan iki satırı bul. Aynı ölçüyle gösterilen miktarları karşılaştır.',tamamla:'Tablodaki satır ile simge anahtarını birlikte incele.',ters:'Tablo gün sayısını istiyor. Simge anahtarını dikkatle oku.',en:'Satırları karşılaştırırken her satırın tamamına bak.',az:'Boş satır var mı? Bütün satırları karşılaştır.',hata:'Tablo ve grafiği aynı satırdan başlayarak karşılaştır.'})[type],hesap:{type,param}});
}
weather('gunes-say',1,[4,2,3,1,2],'say',0);
weather('kar-say',1,[2,3,1,4,2],'say',3);
weather('ruzgar-say',1,[3,2,4,1,5],'say',4);
weather('toplam-kayit',1,[2,1,3,1,2],'toplam');
weather('en-cok',2,[3,5,2,1,4],'en');
weather('en-az',2,[4,3,5,2,1],'az');
weather('gunes-yagmur-fark',2,[6,2,3,1,4],'fark',[0,2]);
weather('bulut-kar-fark',2,[2,5,3,1,4],'fark',[1,3]);
weather('tamamla-yagmur',3,[3,1,4,2,1],'tamamla',2);
weather('tamamla-ruzgar',3,[1,3,2,1,5],'tamamla',4);
weather('tamamla-bulut',3,[4,3,1,2,1],'tamamla',1);
weather('tamamla-kar',3,[2,1,3,4,1],'tamamla',3);
weather('ters-gunes',4,[3,1,2,0,1],'ters',0,2);
weather('ters-yagmur',4,[1,2,4,1,0],'ters',2,2);
weather('olcekli-fark',4,[4,1,2,0,1],'fark',[0,2],2);
weather('olcekli-tamamla',4,[1,3,2,0,1],'tamamla',1,2);
weather('hata-kar',5,[2,3,1,4,2],'hata',3);
weather('hata-bulut',5,[1,4,2,3,1],'hata',1);
const m=game('Matematik/carpmaproblemleri.html','mat-carpma-problemleri','Kargo Problem Atölyesi','M.4.1.4.6','Çarpma gerektiren problemleri çözerim.','Kutu robotuyla teslimat planı kur. İşlem alanında çöz, sonucu kontrol et ve hatalı planları düzelt.','#3f579e','📦');
const problems=[
 ['koli',1,124,6,0,'topla','Bir kolide 124 düğme var. 6 kolide toplam kaç düğme olur?'],
 ['etiket',1,1024,3,0,'topla','Bir ruloda 1 024 etiket var. 3 ruloda kaç etiket bulunur?'],
 ['kitap',1,236,8,120,'topla','8 kutunun her birinde 236 kitap var. Ayrıca 120 kitap geldi. Toplam kaç kitap oldu?'],
 ['kalem',1,145,12,200,'cikar','12 paketin her birinde 145 kalem var. 200 kalem gönderildi. Kaç kalem kaldı?'],
 ['fidan',2,1250,4,650,'cikar','4 fidanlığın her birinde 1 250 fidan var. 650 fidan dikildi. Kaç fidan kaldı?'],
 ['kart',2,308,15,425,'topla','15 kutuda 308’er kart var. 425 kart daha eklendi. Toplam kaç kart var?'],
 ['bilet',2,1275,6,950,'cikar','6 günün her birinde 1 275 bilet basıldı. Toplamın 950 tanesi ayrıldı. Kaç bilet kaldı?'],
 ['tohum',2,214,24,360,'topla','24 torbanın her birinde 214 tohum var. 360 tohum daha alındı. Toplam kaç tohum oldu?'],
 ['ters-kutu',3,132,9,180,'ters','9 kutunun her birinde 132 boncuk vardı. Sonra bir miktar boncuk daha eklendi. Toplam 1 368 oldu. Kaç boncuk eklendi?'],
 ['ters-satilan',3,1204,5,720,'ters','Her biri 1 204 çıkartmalı 5 paket açıldı. Bir kısmı dağıtılınca 5 300 çıkartma kaldı. Kaç çıkartma dağıtılmıştır?'],
 ['iki-yuk',3,216,14,125*8,'topla','14 kasanın her birinde 216 elma; 8 kasanın her birinde 125 armut var. Toplam kaç meyve var?'],
 ['iki-gider',3,1450,3,275*4,'cikar','3 satışın her birinden 1 450 TL geldi. 4 ödemenin her biri 275 TL. Geriye kaç TL kaldı?'],
 ['hata-toplama',4,304,12,150,'topla','12 kutuda 304’er parça var. 150 parça kullanıldı. Bir çözüm 304 × 12 + 150 yazıyor. Planı düzeltip kalan parça sayısını bul.'],
 ['hata-elde',4,128,24,372,'cikar','24 rafta 128’er kitap vardı. 372 kitap alındı. Bir çözüm çarpımı 2 072 bulup 372 çıkarmış. Çarpımı düzelt: geriye kaç kitap kalır?'],
 ['hata-onlar',4,245,16,320,'cikar','16 kutuda 245’er vida vardı; 320 vida kullanıldı. Bir çözüm 245 × 6 + 245 × 1 − 320 yazıyor. Onlar basamağını düzeltip kalanı bul.'],
 ['hata-isaret',4,1125,4,875,'topla','4 torbada 1 125’er pul var; 875 pul daha geldi. Bir çözüm 1 125 × 4 − 875 yazıyor. Doğru son toplam kaçtır?'],
 ['uc-islem',5,1250,8,1680-430,'cikar','8 depoda 1 250’şer ürün var. 1 680 ürün çıktı, ardından 430 ürün geldi. Son durumda kaç ürün var?'],
 ['iki-carpim',5,325,24,145*12,'cikar','24 kasada 325’er şişe vardı. 12 teslimatın her birinde 145 şişe gönderildi. Kaç şişe kaldı?']
];
for(const [id,k,a,b,c,op,q] of problems){let operation=op;if(id==='hata-toplama')operation='cikar';const result=operation==='ters'?(id==='ters-kutu'?1368-a*b:a*b-5300):operation==='cikar'?a*b-c:a*b+c;
const formula=id==='uc-islem'?'1 250 × 8 − 1 680 + 430':operation==='ters'?(id==='ters-kutu'?`${fmt(1368)} − ${fmt(a*b)}`:`${fmt(a*b)} − ${fmt(5300)}`):`${fmt(a)} × ${b} ${operation==='cikar'?'−':'+'} ${fmt(c)}`;
add(m,id,k,q,fmt(result),[[fmt(result+100),'basamak-elde'],[fmt(Math.abs(a*b+(operation==='cikar'?c:-c))),'islem-isareti'],[fmt(a+b+c),'carpma-yerine-toplama']].filter((x,i,all)=>x[0]!==fmt(result)&&all.findIndex(y=>y[0]===x[0])===i),`${formula} = ${fmt(result)}. ${id==='uc-islem'?'Önce toplamı bul, 1 680 çıkar, 430 ekle.':id==='iki-yuk'||id==='iki-gider'||id==='iki-carpim'?'İki grubu ayrı çarpıp birleştir.':'Verilenlerle sonucu yeniden kontrol et.'}`,{tur:'sayi',a,b,c,operation,ipucu:operation==='ters'?'Başlangıç ve son durumdan hangilerini biliyorsun? Aranan miktarı belirle.':id.startsWith('hata')?'Verilen çözümün her adımını sorudaki bilgilerle karşılaştır.':id==='uc-islem'?'Olayları sırayla düşün. Her değişimden sonraki durumu izle.':id.startsWith('iki-')?'İki grubun bilgilerini ayrı ayrı düzenle. Sorunun ne istediğini kontrol et.':'Bir gruptaki miktarı ve grup sayısını ayır. İstenen son durumu belirle.',sema:[`${b} eş grup`,`${fmt(a)} / grup`,id.startsWith('ters')?'Değişim: ?':`Değişim: ${id==='uc-islem'?'−1 680, +430':fmt(c)}`]});}
const h=game('Insanhaklari/birlikteyasam.html','insan-hak-birlikte','Birlikte Yaşam Bahçesi','Y.4.2.7','Hak ve özgürlüklerin birlikte yaşamaya etkisini açıklarım.','Bahçe rehberiyle ortak yaşam kararlarını incele. Seçimin yanında gerekçesini de düşün. Burada puan yarışı yok.','#74519a','🌿');
const scenarios=[
 [
  "erisim",
  1,
  "Ortak atölyenin duyurusu yüksek bir panoda; herkes okuyamıyor. Katılım hakkını korumak için ne yapılmalı?",
  "Duyuruyu herkesin kolayca okuyup ulaşabileceği bir yere de asmak.",
  "Duyuruyu yalnız atölyeye daha önce katılan kişilere tek tek okumak.",
  "Duyuruyu panoya ulaşanların birbirine anlatmasını yeterli saymak.",
  "Herkes duyuruyu okuyabilirse katılmak için eşit fırsat bulur.",
  "📢"
 ],
 [
  "sandik",
  1,
  "Toplantıda yalnız yöneticiler öneri sunuyor. Herkesin ifade hakkı korunursa ortak kararlar nasıl etkilenir?",
  "Farklı ihtiyaçlar duyulur, kararlar daha çok kişiyi düşünerek alınır.",
  "Toplantı daha kısa sürer, yöneticilerin ihtiyaçları konuşulmuş olur.",
  "Öneriler daha az değişir, eski kararları uygulamak hep yeterli olur.",
  "İfade hakkı, herkesin düşüncesini söylemesini ve ihtiyaçların duyulmasını sağlar.",
  "🗳️"
 ],
 [
  "altyazi",
  1,
  "Bir eğitim gösteriminde açıklamalar yalnız sesle veriliyor. Yazılı açıklamalar da eklemek eğitim hakkını nasıl destekler?",
  "Bilgiye farklı yollarla ulaşılır, daha çok kişi anlayıp katılır.",
  "Bilgiyi hızlı okuyanlar öğrenir, diğerleri gösterimden uzak kalır.",
  "Bilgiye ulaşmak aynı kalır, yalnız gösterimin süresi biraz uzar.",
  "Sesi duyamayan veya yazıyla daha iyi anlayan kişiler de bilgiye ulaşır.",
  "📝"
 ],
 [
  "itiraz",
  2,
  "Proje seçiminde kurallar önceden açıklanıyor, itirazlar dinleniyor. Eşitlik hakkını koruyan bu yolun etkisi nedir?",
  "Kararların nedeni anlaşılır, adil davranıldığına duyulan güven giderek artar.",
  "İtirazlar yalnız işi geciktirir, kararların nedenini açıklamak gereksiz kalır.",
  "Kurallar sadece seçilenleri ilgilendirir, diğerlerinin kararı anlaması gerekmez.",
  "Kuralların açık olması ve itirazların dinlenmesi güveni artırır.",
  "⚖️"
 ],
 [
  "acik-yol",
  2,
  "Ortak üretim alanının girişinde malzemeler var. Girişi açık tutmak birlikte yaşamı nasıl etkiler?",
  "Herkes alana kolayca ulaşır, birlikte çalışmaya katılma fırsatı artar.",
  "Sadece malzeme taşıyanlar yararlanır, diğerlerinin alana ulaşması aynı kalır.",
  "Çalışanların işi kolaylaşır, yeni gelenlerin katılmasına etkisi olmaz.",
  "Açık bir giriş, herkesin ortak çalışmaya ulaşmasını kolaylaştırır.",
  "🚪"
 ],
 [
  "gorev",
  2,
  "Ortak bahçede kişilere görüşleri sorulmadan hep aynı görev veriliyor. Katılım hakkı için görüş almak ne sağlar?",
  "İstek ve beceriler öğrenilir, birlikte isteyerek iş yapmak kolaylaşır.",
  "Sadece görevler çabuk biter, kişilerin ne istediği öğrenilmiş olmaz.",
  "Görevleri ilk konuşan belirler, diğerlerinin ne istediği önemini kaybeder.",
  "Görüşleri öğrenmek görevleri birlikte ve adil paylaşmayı kolaylaştırır.",
  "🌱"
 ],
 [
  "az-gorus",
  3,
  "Az oy alanlar sonraki toplantıda konuşturulmuyor. İfade hakkının engellenmesi ortak yaşamı nasıl etkiler?",
  "Bazı ihtiyaçlar duyulmaz, ortak kararlara duyulan güven zamanla azalabilir.",
  "Toplantılar daha kısa sürer, herkesin ihtiyacı yeterince öğrenilmiş olur.",
  "Yeni öneriler daha kolay bulunur, farklı ihtiyaçları dinlemek gerekmez.",
  "Az oy alanların da düşüncelerini açıklama hakkı vardır.",
  "💡"
 ],
 [
  "kisit",
  3,
  "On kişilik atölyeye yirmi kişi başvurdu. Eşitlik hakkını koruyan katılım planı hangisidir?",
  "Aynı kurallarla iki oturum açıp herkese bir katılma sırası vermek.",
  "İlk on kişiye bütün oturumları ayırıp kalanları sonraki aya bırakmak.",
  "Atölyeyi tanıyanlara her oturumda yer verip yeni gelenleri bekletmek.",
  "Yer sınırlıysa oturumları paylaşmak herkese katılma fırsatı verir.",
  "🛠️"
 ],
 [
  "bilgi",
  3,
  "Ortak alandaki tamirat yalnız bir gruba bildiriliyor. Diğerleri hazırlıksız geliyor. Sorunu hangi plan azaltır?",
  "Tamirat duyurusunu herkesin okuyabileceği yere asıp aynı bilgiyi paylaşmak.",
  "Tamirat haberini yalnız alanı sık kullanan kişilere ayrıca bildirmek.",
  "Tamirat haberini sadece o gün alana gelen kişilere sırayla anlatmak.",
  "Aynı bilgiye ulaşmak insanların birbirini düşünerek plan yapmasını sağlar.",
  "🔧"
 ],
 [
  "gizli-oy",
  4,
  "Bir ortak kararda herkes baskı olmadan gizli oy kullanıyor. Oy hakkını böyle korumanın yararı nedir?",
  "Kişiler düşüncelerini rahatça belirtir, karar özgürce yapılan seçimleri yansıtır.",
  "Kişiler yöneticinin isteğini seçer, karar yalnız onun düşüncesini yansıtır.",
  "Kişiler arkadaşlarının seçimini öğrenir, karar birbirine uyma isteğini yansıtır.",
  "Gizli oy, başkalarının baskısı olmadan tercih belirtmeyi kolaylaştırır.",
  "📮"
 ],
 [
  "duzenleme",
  4,
  "Ortak alana farklı ihtiyaçlar için rampalı giriş ekleniyor. Bu düzenleme birlikte yaşamı nasıl etkiler?",
  "Daha çok kişi alanı kullanır, birlikte etkinlik yapma fırsatı artar.",
  "Girişin görünüşü değişir, alanı kullanabilen kişilerin sayısı aynı kalır.",
  "Etkinlikler daha kısa sürer, alana ulaşma güçlüğü eskisi gibi sürer.",
  "Rampalı giriş, basamakları kullanmakta zorlananların da katılmasını sağlar.",
  "🛤️"
 ],
 [
  "uzlasi",
  4,
  "Çalışma saatleri için farklı ihtiyaçlar dinlenip dönüşümlü bir plan yapılıyor. Bu plan neden işe yarar?",
  "İhtiyaçlar düşünülür, anlaşmazlıkları konuşup adil çözüm bulmak kolaylaşır.",
  "Sadece ilk grubun işi kolaylaşır, diğerlerinin zamanı önemini kaybeder.",
  "Yalnız toplantı süresi kısalır, ihtiyaçları yeniden konuşmak gereksiz olur.",
  "Birbirini dinlemek ve zamanı paylaşmak birlikte yaşamı kolaylaştırır.",
  "🤝"
 ]
];
for(const [id,k,q,a,b,c,w,icon] of scenarios)add(h,id,k,q,a,[[b,'etkiyi-yanlis-yorumlama'],[c,'hakkı-sinirsiz-yorumlama']],w,{ipucu:k===1?'Bu düzenlemeden kimlerin yararlanabildiğini düşün.':k===2?'Kararın nasıl alındığı kişilerin güvenini nasıl etkiler?':k===3?'Kimlerin ihtiyacı duyuluyor, kimler dışarıda kalıyor?':id==='gizli-oy'?'Kişinin kendi tercihini rahatça yapabilmesi için gerekenleri düşün.':'Farklı ihtiyaçları aynı planda düşünmenin etkisini incele.',simge:icon});
h.yansitmalar=[
 'Ortak bahçeye dinlenme köşesi mi, üretim masası mı eklenmeli? Tek bir doğru yok. İki ihtiyacı birlikte gözeten bir öneri düşün.',
 'Toplantı saati için farklı öneriler var. Herkes için uygun zamanı ararken hangi bilgileri öğrenmek isterdin?',
 'Ortak alanın duvarı nasıl renklendirilmeli? Farklı beğenileri dinleyince önerin nasıl değişebilir?',
 'Bugün bir hakkın gözetilmesinin iş birliğini kolaylaştırdığı bir durum tasarla. Kimin hangi ihtiyacı gözetildi?'
];
const t=game('Trafik/gecisustunlugu.html','trafik-gecis-ustunlugu','Güvenli Geçiş Ekibi','TG.4.1.8','Geçiş üstünlüğü olan taşıtları tanırım.','Teker rehberle araçları tanı, uyarıları fark et ve kavşakta güvenli karar ver.','#9d4820','🚦');
const traffic=[
 ['ambulans',1,'Acil sağlık hizmetine giden hangi taşıt uygun koşullarda geçiş üstünlüğü kullanır?','Ambulans','Servis minibüsü','Taksi','Ambulans acil sağlık görevinde geçiş üstünlüğü olan taşıtlardandır.','ambulans'],
 ['itfaiye',1,'Yangına müdahale görevine giden hangi taşıt uygun koşullarda geçiş üstünlüğü kullanır?','İtfaiye aracı','Su dağıtım kamyonu','Çöp kamyonu','İtfaiye aracı acil görevinde geçiş üstünlüğü kullanabilir.','itfaiye'],
 ['polis',1,'Mavi-beyaz devriye aracı acil görevde sesli ve ışıklı uyarı veriyor. Bu taşıt hangisidir?','Polis aracı','Kargo aracı','Gezi otobüsü','Polis aracı gerekli görev koşullarında geçiş üstünlüğü kullanır.','polis'],
 ['kurtarma',1,'Afet ve acil durum görevine giden aracı seç.','Arama kurtarma aracı','Mobilya kamyonu','Gezi karavanı','Afet ve acil durum hizmetindeki araçlar uygun görev koşullarında geçiş üstünlüğüne sahiptir.','kurtarma'],
 ['yaya-bekle',2,'Kaldırımda geçmeye hazırlanıyorsun. Siren ve ışıklı uyarıyla ambulans yaklaşıyor. Ne yaparsın?','Yola girmeden güvenli yerde beklerim.','Araçtan önce geçmek için hızlanırım.','Yolun ortasına çıkıp el sallarım.','Yola girmeden beklemek aracın geçişini ve yayanın güvenliğini korur.','ambulans'],
 ['surucu',2,'Araçta yolcusun. Sürücü siren ve ışıkla yaklaşan itfaiyeyi fark ediyor. Güvenli davranış hangisidir?','Çevreyi kontrol edip yol açar, gerekirse durur.','Aniden frenleyip yolun ortasında kalır.','İtfaiyeyle yarışarak hızlanır.','Yol açmadan önce çevre kontrol edilir.','itfaiye'],
 ['takip',2,'Uyarı veren polis aracı geçip gitti. Arkasına takılarak boşluktan hızlı gitmek uygun mu?','Hayır; güvenli mesafe ve trafik kuralları korunur.','Evet; açılan yol herkese hız hakkı verir.','Evet; sadece kısa mesafe için uygundur.','Geçiş üstünlüğü başkasına hız veya takip ayrıcalığı sağlamaz.','polis'],
 ['gorevdisi',3,'Ambulans park alanında görev dışında bekliyor. Her durumda önceliği var mıdır?','Hayır; bu hak gerekli görev koşullarında kullanılır.','Evet; yalnız üzerindeki yazı yeterlidir.','Evet; aracın büyük olması yeterlidir.','Araç türü tek başına her zaman geçiş üstünlüğü kullanıldığı anlamına gelmez.','ambulans'],
 ['korna',3,'Bir otomobilin sürücüsü acele ettiği için korna çalıyor. Buradan ne sonuç çıkarılır?','Acele etmek geçiş üstünlüğü vermez.','Her korna geçiş üstünlüğü demektir.','Hızlı giden her araç önceliklidir.','Sıradan bir sürücünün acele etmesi bu hakkı doğurmaz.','otomobil'],
 ['uyari',3,'Acil görevde siren ve ışıklı uyarı veren kurtarma aracını fark ettin. Uyarıların amacı nedir?','Diğer yol kullanıcılarının güvenle yol açmasını sağlamak.','Diğer araçları yarışa çağırmak.','Yayaların yola çıkmasını istemek.','Ses ve ışık, acil görevde aracın fark edilmesini sağlar.','kurtarma'],
 ['kavsak-ambulans',4,'Kavşaktaki A ambulansı acil görevde siren ve ışık kullanıyor. B otomobili bekliyor. Önce kime güvenle yol açılır?','A ambulansına','B otomobiline','İkisine aynı anda','Görevdeki ambulansın geçişi güvenle kolaylaştırılır.','ambulans'],
 ['kavsak-itfaiye',4,'Kavşağa B itfaiyesi görevde siren ve ışıkla yaklaşıyor. A servis aracı durabiliyor. Hangi karar güvenlidir?','A bekler, B itfaiyesine yol açar.','A hızlanıp B’nin önünden geçer.','A kavşağın ortasında bekler.','Kavşak girişi açık bırakılır; görevdeki itfaiyeye güvenle yol verilir.','itfaiye'],
 ['kavsak-ic',4,'Sürücü kavşağın içindeyken siren ve ışıkla gelen polis aracını fark ediyor. Ne yapar?','Kavşağı güvenle boşaltıp geçişi engellemeyecek yerde bekler.','Kavşağın ortasında hemen park eder.','Polis aracına doğru geri gider.','Kavşağı güvenle boşaltmak acil aracın yolunu açık tutar.','polis'],
 ['hata-yaya',4,'“Işığım yeşil; siren ve ışıkla gelen ambulansı beklemem gerekmiyor.” diyen yaya kaldırımda. Hatası nedir?','Uyarıya dikkat etmeli; yola girmeden güvenle beklemelidir.','Yeşilde mutlaka koşması gerekir.','Ambulansı durdurmak için yola çıkmalıdır.','Yeşil ışık olsa da acil aracın uyarısını fark edip güvenli yerde bekleriz.','ambulans']
];
for(const [id,k,q,a,b,c,w,v] of traffic)add(t,id,k,q,a,[[b,'uyariyi-onemsememe'],[c,'guvensiz-yol-acma']],w,{vehicle:v,kavsak:k===4&&!['hata-yaya','kavsak-ic'].includes(id),ipucu:k===1?'Aracın yaptığı işi ve üzerindeki işaretleri düşün.':id==='gorevdisi'?'Aracın türü ile o anda ne yaptığını ayrı ayrı düşün.':id==='korna'?'Uyarının nedenini ve aracın görevini incele.':id==='hata-yaya'?'Yayanın bulunduğu yeri ve yaklaşan aracın uyarısını birlikte düşün.':k===4?'Kavşakta kim nerede? Güvenli geçiş için boş kalması gereken alanı düşün.':'Kimin nerede olduğunu düşün. Ani hareketlerin etkisini değerlendir.'});
for(const o of games){o.soruSayisi=o.maddeler.length;for(const q of o.maddeler){if(!q.simge)q.simge=o.icon;}}

const css=read('tools/hafta13-stil.css');
const engine=read('tools/hafta13-motor.js');
const icons=Object.fromEntries(keys.map(k=>[k,simge(k,32)]));
// Kargo özel tasarımı bu üreticiden bağımsızdır; üzerine yazma.
for(const o of games.filter(o=>o.id!=='mat-carpma-problemleri')){const html='<!doctype html>\n<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+o.ad+'</title><style>'+css+'</style></head><body style="--ana:'+o.renk+'"><header><b>Keşif atölyesi</b><button id="ses">🔊 Ses açık</button></header><main id="app"></main><aside id="defter" aria-label="Cevap defterim"></aside><footer><button id="bitir">Bitir / karnemi gör</button></footer><script>\n// Kimlikleri değiştirme. Kazanımlar onaylı briften; tek dosya, çevrimdışı.\nconst OYUN = '+JSON.stringify(o,null,2)+';\nconst HAVA = '+JSON.stringify(icons)+';\n'+motor+'\n'+engine+'\n</script>'+(o===m?'<script>'+read('tools/islem-alani.js')+'</script>':'')+'</body></html>\n';fs.writeFileSync(o.file,html);console.log(o.file,o.id,o.tur,o.soruSayisi,Buffer.byteLength(html));}
