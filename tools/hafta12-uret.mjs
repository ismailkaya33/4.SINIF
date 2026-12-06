// Hafta 12: sabit, anlamlı kimliklerle içerik üretimi. Kazanım kodları doğrulanmalı.
import fs from 'node:fs';
const ornek=fs.readFileSync('Matematik/carpmaustalari.html','utf8');
const motor=ornek.slice(ornek.indexOf('const RaporMotoru ='),ornek.indexOf('</script>',ornek.indexOf('const RaporMotoru =')));
let katman=ornek.slice(ornek.indexOf('const CD_SINAV ='),ornek.lastIndexOf('RaporMotoru.init('));
katman=katman.replace('const buTur = new Set();',`const buTur = new Set();
  // Portal dışında da cevap defteri kalır; kapalı depolama öğrenmeyi durdurmaz.
  if(window.parent===window)try{const once=JSON.parse(localStorage.getItem(OYUN.id+':cevaplar')||'[]');for(const [id,a] of once)if(OYUN.maddeler.some(m=>m.id===id))yerel.set(id,a)}catch{}`)
  .replace('if (window.parent === window) yerel.clear();','// İlk cevaplar yeniden başlatmada da korunur.')
  .replace('yerel.set(id, a); buTur.add(id);',`yerel.set(id, a); buTur.add(id);
    if(window.parent===window)try{localStorage.setItem(OYUN.id+':cevaplar',JSON.stringify([...yerel]))}catch{}`);
const oyunlar=[];
function oyun(id,ad,kaz,tema,renk){const o={id,ad,kazanimlar:kaz.map(([kod,ad])=>({kod,ad})),tema,renk,maddeler:[]};oyunlar.push(o);return o;}
function ek(o,id,kad,soru,dogru,yanlislar,why,simge='🔎',tur='secim',veri=''){o.maddeler.push({id,kad,soru,dogru,yanlislar,why,simge,tur,veri,kaz:o.kazanimlar[o.id==='mat-carpma-tahmin'&&kad>=3?1:0].kod,ipucu:['Önce verilen bilgiyi incele.',o.id==='sos-dogal-beseri'?'Oluşumunda insanın yapımı ya da düzenlemesi var mı?':o.id==='insan-hak-saygi'?'Bu davranış başkasının hakkını koruyor mu?':'Basamaklara ve yuvarlama yönüne dikkat et.']});}
const s=oyun('sos-dogal-beseri','Çevre Kâşifleri',[['SB.4.3.3','Doğal ve beşerî unsurları ayırt ederim']],'Pusula ile çevre gezisine çık! Kartları uygun alana taşı, ardından nedenini düşün.','#16765c');
[
['dag',1,"Dağ",'Doğal','Dağ insanlar tarafından yapılmamıştır.','⛰️','buyuk-dogal'],
['kopru',1,"Köprü",'Beşerî','Köprü insanların yaptığı bir yapıdır.','🌉','buyuk-dogal'],
['tarla',1,"Mısır tarlası",'Beşerî','Bitkiler canlı olsa da tarla insanlarca düzenlenir.','🌽','canli-hepsi-dogal'],
['magara',1,"Mağara",'Doğal','Mağara doğal süreçlerle oluşmuştur.','🪨','eski-dogal'],
['gol-baraj',2,"Göl ve baraj var. Barajı sınıflandır.",'Beşerî','Baraj insan yapımıdır; ikisinde de su olması aynı grupta olduklarını göstermez.','💧','buyuk-dogal'],
['orman-park',2,"Orman ve park var. Parkı sınıflandır.",'Beşerî','Parktaki bitkiler canlıdır; park insan eliyle düzenlenen bir alandır.','🌳','canli-hepsi-dogal'],
['dere-kanal',2,"Dere ve kanal var. Dereyi sınıflandır.",'Doğal','Doğal yatakta oluşmuş dere doğal unsurdur.','🏞️','guzel-dogal'],
['tepe-set',2,"Tepe ve set var. Seti sınıflandır.",'Beşerî','Toprak kullanılması yetmez; yapay seti insanlar yapmıştır.','⛰️','buyuk-dogal'],
['sahne-irmak',3,"Gezi krokisinde ırmak, yol ve ev var. Irmağı sınıflandır.",'Doğal','Irmak doğal; yol ve ev beşerî unsurdur.','🏞️','buyuk-dogal'],
['sahne-yol',3,"Dağ eteğinde yol ve orman görülüyor. Asfalt yolu sınıflandır.",'Beşerî','Yol ulaşım için insanlarca yapılır.','🛣️','eski-dogal'],
['sahne-kiyi',3,"Kıyı gezisinde deniz, iskele ve fener var. Denizi sınıflandır.",'Doğal','Deniz doğal; iskele ve fener insan yapımıdır.','🌊','buyuk-dogal'],
['sahne-bahce',3,"Köyde çay, kaya ve meyve bahçesi var. Bahçeyi sınıflandır.",'Beşerî','Meyve bahçesini insanlar dikmiş ve düzenlemiştir.','🍎','canli-hepsi-dogal']
].forEach(([id,k,q,d,w,e,y])=>ek(s,id,k,q,d,[[d==='Doğal'?'Beşerî':'Doğal',y]],w,e,'kova'));
[
['gerekce-kale',4,'Yüzyıllardır ayakta duran kale neden beşerîdir?','İnsanlar tarafından yapılmıştır.','Çok eski olduğu için doğaldır.','eski-dogal','Eskilik oluşum biçimini değiştirmez.','🏰'],
['gerekce-ciceklik',4,'Renkli bir çiçeklik neden beşerî unsurdur?','İnsanlar çiçekleri dikip düzenlemiştir.','Güzel görünen her yer doğaldır.','guzel-dogal','Güzellik değil, insan eliyle düzenlenmesi belirleyicidir.','🌷'],
['gerekce-tunel',4,'Dağı aşmak için açılan tünel neden beşerîdir?','İnsanlar dağı kazarak yapmıştır.','Dağın içinde olduğu için doğaldır.','buyuk-dogal','Tünelin yeri değil nasıl oluştuğu önemlidir.','🚇'],
['gerekce-selale',4,'Kendiliğinden oluşan şelale neden doğaldır?','Doğal süreçlerle oluşmuştur.','Suyu güzel göründüğü için doğaldır.','guzel-dogal','Doğal olmanın ölçütü güzellik değildir.','💦'],
['karma-sera',5,'Camla örtülmüş, insanlarca kurulmuş sebze serası için hangi gerekçe uygundur?','İnsanlar kurduğu için beşerîdir.','İçinde canlılar olduğu için doğaldır.','canli-hepsi-dogal','Seranın düzenlenmesi insan işidir.','🥬'],
['karma-liman',5,'Dev yük gemileri için yapılan limanı nasıl açıklarsın?','İnsan yapımı olduğu için beşerîdir.','Büyük olduğu için doğaldır.','buyuk-dogal','Boyut, doğal olmanın ölçütü değildir.','⚓'],
['karma-vadi',5,'Akarsuyun zamanla oluşturduğu vadi için hangi açıklama uygundur?','Doğal süreçle oluştuğu için doğaldır.','Eski olan her şey gibi doğaldır.','eski-dogal','Bir unsurun yaşı yerine oluşumuna bakarız.','🏞️'],
['karma-gol',5,'İnsanlar doğal gölün kıyısına bank koydu. Göl ile bank nasıl sınıflanır?','Göl doğal, bank beşerîdir.','İkisi de güzel olduğu için doğaldır.','guzel-dogal','Kıyıya bank eklenmesi gölün doğal oluşumunu değiştirmez.','🪑']
].forEach(([id,k,q,d,y,t,w,e])=>ek(s,id,k,q,d,[[y,t]],w,e));
const h=oyun('insan-hak-saygi','Saygı Yolu',[['Y.4.2.6','Hak ve özgürlüklere saygı gösteririm']],'Rehber Güvercin ile dört durakta saygılı seçimler yap. Burada puan yarışı yok; her durakta düşünmek için zaman var.','#8552a1');
[
['soz',1,'Bir arkadaşın düşüncesini anlatırken sen de konuşmak istiyorsun. Ne yaparsın?','Sözünü bitirmesini bekleyip söz isterim.','Sesimi yükseltip araya girerim.','soz-kesme','Herkesin sözünü tamamlamasına fırsat vermek söz hakkını korur.','💬'],
['resim',1,'Sergide bir resmi beğenmedin. Nasıl yorum yaparsın?','Kişiyi küçümsemeden düşüncemi söylerim.','Resmi yapanla alay ederim.','alay','Farklı beğenilerimizi kişiyi incitmeden anlatabiliriz.','🖼️'],
['kalem',1,'Yan sıradaki kaleme ihtiyacın var. Ne yaparsın?','Sahibinden izin isterim.','Sormadan alırım.','izinsiz-esya','Eşya kullanmadan izin istemek başkasının hakkına saygıdır.','✏️'],
['grup',1,'Grup çalışmasında sessiz kalan arkadaşın konuşmak istiyor. Ne yaparsın?','Ona da söz verilmesini öneririm.','Yalnız hızlı konuşanları dinlerim.','soz-engelleme','Herkese kendini anlatma fırsatı vermeliyiz.','👥'],
['oyun',2,'Oyuna katılmak isteyen bir çocuk var. Alan ve malzeme yeterli. Ne yaparsın?','Birlikte katılabileceği bir düzen kurarım.','Onu sebepsizce dışarıda bırakırım.','dislama','Ortak oyuna katılım için adil fırsat oluşturabiliriz.','⚽'],
['salincak',2,'Salıncakta sıran bitti, bekleyenler var. Ne yaparsın?','Sıradakine yer veririm.','Kimseyi dinlemeden devam ederim.','sira-ihlali','Ortak araçları sırayla kullanmak başkalarının hakkını korur.','🎠'],
['kural',2,'Oyundaki bir kurala katılmıyorsun. Ne yaparsın?','Gerekçemi anlatıp birlikte konuşmayı öneririm.','Herkese kendi kuralımı zorla uygulatırım.','gorus-dayatma','Farklı görüşü gerekçeyle söylemek ve dinlemek saygılıdır.','🧩'],
['top',2,'Birinin kendi topunu kullanmak istiyorsun. Ne yaparsın?','İzin ister, istemezse kararına saygı duyarım.','Paylaşmak zorunda olduğunu söylerim.','esya-zorlama','Kişisel eşyanın sahibi kullanımına karar verebilir.','🏀'],
['oda',3,'Evde birinin kapısı kapalı. İçeri gireceksin. Ne yaparsın?','Kapıyı çalıp izin beklerim.','Kapıyı açıp hemen girerim.','ozel-alan','Özel alana girmeden izin isteriz.','🚪'],
['ses',3,'Evde biri ders çalışırken müzik dinlemek istiyorsun. Ne yaparsın?','Onu rahatsız etmeyecek ses düzeyi seçerim.','İstediğim için sesi sonuna kadar açarım.','gurultu','Özgürlüğümüzü kullanırken başkalarının çalışmasına engel olmamalıyız.','🎵'],
['defter',3,'Masada başkasına ait kapalı bir günlük gördün. Ne yaparsın?','İzinsiz okumam.','Merak ettiğim için sayfalarını açarım.','mahremiyet','Kişisel yazılar özel hayatın parçasıdır.','📔'],
['tercih',3,'Evde ortak etkinlik seçiliyor, önerin seçilmedi. Ne yaparsın?','Diğer önerileri dinleyip ortak karar ararım.','Yalnız benim dediğim yapılmalı derim.','gorus-dayatma','Ortak kararlarda herkesin görüşü değerlidir.','🏠'],
['kuyruk',4,'Bilet kuyruğunun sonuna geldin. Ne yaparsın?','Sıramı beklerim.','Öndekilerin arasına geçerim.','sira-ihlali','Sıra beklemek diğer insanların zaman hakkına saygıdır.','🎫'],
['yaya',4,'Yaya geçidinde yürürken yanında daha yavaş yürüyen biri var. Ne yaparsın?','Ona çarpmadan güvenli aralık bırakırım.','Acele ettiğim için iterek geçerim.','alan-ihlali','Ortak geçiş alanını herkes güvenle kullanabilmelidir.','🚶'],
['otobus',4,'Otobüste yanındaki boş koltuğa çantanı koydun. Ayakta bekleyen var. Ne yaparsın?','Çantamı alıp koltuğu boşaltırım.','Çantam için koltuğu tutarım.','ortak-alan','Koltuğu yolcuların kullanabilmesi ortak alana saygıdır.','🚌'],
['kutuphane',4,'Kütüphanede arkadaşına bir şey anlatacaksın. Ne yaparsın?','Alçak sesle konuşur, gerekirse dışarı çıkarım.','Herkes duyacak kadar yüksek sesle konuşurum.','gurultu','Sessiz çalışma hakkını gözeterek iletişim kurabiliriz.','📚']
].forEach(([id,k,q,d,y,t,w,e])=>ek(h,id,k,q,d,[[y,t]],w,e));
const m=oyun('mat-carpma-tahmin','Uzay Kargo: Çarp ve Tahmin Et',[['M.4.1.4.4','10, 100 ve 1 000 ile zihinden çarparım'],['M.4.1.4.5','Çarpımı tahmin eder, sonuçla karşılaştırırım']],'Kargo robotu ile sayıları büyüt, tahmin rotasını çiz ve gerçek sonuçla farkı bul.','#225ca6');
const fmt=n=>n.toLocaleString('fr-FR').replace(/\u202f/g,' ');
[[405,100],[370,10],[62,1000],[708,10]].forEach(([a,b])=>ek(m,`carp-${a}-${b}`,1,`${a} × ${fmt(b)} kaçtır?`,fmt(a*b),[[fmt(a*b/10),'sifir-eksik'],[fmt(a*b*10),'sifir-fazla']],`${a} sayısının basamak değeri ${fmt(b)} katına çıkar: ${fmt(a*b)}.`,'🚀','secim',`${a} → × ${fmt(b)} → ?`));
[[460,100],[83,1000],[209,10],[700,100]].forEach(([a,b])=>ek(m,`ters-${a}-${b}`,2,`□ × ${fmt(b)} = ${fmt(a*b)}. Kutudaki sayı nedir?`,fmt(a),[[fmt(a*10),'ters-sifir-fazla'],[fmt(a%10===0?a/10:a*100),'ters-sifir-eksik']],`${fmt(a*b)} sayısını ${fmt(b)} eş parçaya ayır: ${a}.`,'📦','secim',`□ → × ${fmt(b)} → ${fmt(a*b)}`));
[[48,6],[32,7],[76,4],[65,3]].forEach(([a,b])=>{const r=Math.floor((a+5)/10)*10;ek(m,`tahmin-${a}-${b}`,3,`${a} sıranın her birinde ${b} kitap var. ${a} sayısını en yakın onluğa yuvarlayarak toplamı tahmin et.`,fmt(r*b),[[fmt(a*b),'tahmin-yerine-islem'],[fmt((r+(a<r?-10:10))*b),'yanlis-yuvarlama']],`${a} → ${r}; ${r} × ${b} = ${fmt(r*b)}.`,'📚','secim',`Sıra sayısı | ${a}\nHer sırada kitap | ${b}`)});
[[43,6],[57,8],[84,3],[26,7]].forEach(([a,b])=>{const r=Math.floor((a+5)/10)*10,d=Math.abs(r*b-a*b);ek(m,`fark-${a}-${b}`,4,`${a} kutuda ${b} kalem var. Önce ${a} sayısını onluğa yuvarlayıp tahmin et, sonra gerçek çarpımı bul. Aradaki fark kaçtır?`,fmt(d),[[fmt(a*b),'fark-yerine-carpim'],[fmt(r*b),'fark-yerine-tahmin']],`Tahmin ${r} × ${b} = ${r*b}; gerçek ${a*b}; fark ${d}.`,'✏️','secim',`Tahmin → ?\nGerçek sonuç → ?\nBüyük − küçük → fark`)});
ek(m,'hata-67-4',5,'67 × 4 için 60 × 4 = 240 tahmini yapılmış. En yakın onluğa göre doğru tahmin hangisi?','280',[['240','hep-asagi'],['268','tahmin-yerine-islem']],'67 en yakın onluk olan 70 olur. 70 × 4 = 280.','🛠️');
ek(m,'yon-54-6',5,'54 × 6 için 50 × 6 = 300 tahmini yapıldı. Gerçek sonuçla ilişkisi nedir?','Tahmin 24 küçüktür.',[['Tahmin 24 büyüktür.','yon-ters'],['Tahmin tam eşittir.','tahmin-esittir']],'54 × 6 = 324. 324 − 300 = 24; tahmin küçüktür.','🛰️');
ek(m,'karma-900-1000',5,'900 paket, her pakette 1 000 etiket var. Toplam kaç etiket vardır?','900 000',[['90 000','sifir-eksik'],['9 000 000','sifir-fazla']],'900 × 1 000 = 900 000. Var olan sıfırlar korunur.','🏷️');
ek(m,'yon-38-5',5,'38 × 5 için 40 × 5 = 200 tahmini yapıldı. Gerçek sonuçla ilişkisi nedir?','Tahmin 10 büyüktür.',[['Tahmin 10 küçüktür.','yon-ters'],['Tahmin 2 büyüktür.','carpani-unutma']],'38 × 5 = 190. 200 − 190 = 10; tahmin büyüktür.','🔭');

// Denetim düzeltmeleri: yalnız soru içeriği, seçenekler ve ipuçları.
const sosyalGerekce=[
['Kale doğal mı, beşerî mi? Neden?','Beşerîdir; savunma için insanlar inşa etmiştir.','Çok büyük olduğu için doğaldır.','buyuk-dogal'],
['Çiçeklik doğal mı, beşerî mi? Neden?','Çiçeklerin insanlarca düzenlendiği bu alan beşerîdir.','İçinde bitki olduğu için doğaldır.','canli-hepsi-dogal'],
['Tünel doğal mı, beşerî mi? Neden?','Dağın içindeki bu geçidi insanlar açtığı için beşerîdir.','Çok eski olduğu için doğaldır.','eski-dogal'],
['Şelale doğal mı, beşerî mi? Neden?','Suyun ve yer şekillerinin doğal süreçleriyle oluşur; doğaldır.','Çok büyük olduğu için beşerîdir.','buyuk-dogal'],
['Sebze serası doğal mı, beşerî mi? Neden?','Beşerîdir; sebze yetiştirmek için insanlar kurar.','Güzel göründüğü için doğaldır.','guzel-dogal'],
['Liman doğal mı, beşerî mi? Neden?','Gemilerin yanaşması için insanlar düzenler; beşerîdir.','İçinde hayvanlar yaşadığı için doğaldır.','canli-hepsi-dogal'],
['Vadi doğal mı, beşerî mi? Neden?','Akarsuyun aşındırmasıyla oluştuğu için doğaldır.','Çok büyük olduğu için beşerîdir.','buyuk-dogal'],
['Göl kıyısında bir bank var. Göl ile bank nasıl sınıflandırılır? Neden?','Göl doğal süreçlerle oluşur, bank insan yapımıdır; göl doğal, bank beşerîdir.','Bank çok eskiyse ikisi de doğaldır.','eski-dogal']
];
s.maddeler.filter(x=>x.kad>=4).forEach((x,i)=>{const [q,d,y,etiket]=sosyalGerekce[i];x.soru=q;x.dogru=d;x.yanlislar.push([y,etiket]);});
const sosyalIpuclari=[
'Dağın oluşumunu düşün: bir yapı gibi inşa edilmesi gerekir mi?',
'Köprünün iki yaka arasında hangi ihtiyacı karşıladığını düşün.',
'Mısırların bir tarla düzeninde yetişmesi için neler gerekir?',
'Kayaların içindeki mağara boşluğunun nasıl oluşabileceğini düşün.',
'Barajın suyu tutma görevini ve oluşumunu birlikte düşün.',
'Parktaki bitkiler ile parkın yerleşim düzenini ayrı ayrı düşün.',
'Derenin yatağının zaman içinde nasıl oluşabileceğini düşün.',
'Setin toprağı tutma görevini düşün; yalnız malzemesine bakma.',
'Krokideki ırmağın akışını, ev ve yolun işlevlerinden ayır.',
'Asfalt yolun ulaşım için nasıl ortaya çıktığını düşün.',
'Denizin oluşumunu iskele ve fenerin oluşumuyla karşılaştır.',
'Meyve bahçesindeki ağaçların yerleşimini ve bakımını düşün.',
'Kalenin yaşı ile nasıl oluştuğunu birbirinden ayır.',
'Çiçeklerin canlı olması ile çiçekliğin düzenini ayır.',
'Tünelin bulunduğu dağa değil, geçidin nasıl oluştuğuna bak.',
'Şelalenin güzelliği yerine suyun hareketini düşün.',
'Sebzelerin canlı olması seranın oluşumunu tek başına açıklar mı?',
'Limanın büyüklüğünden önce kullanım amacını düşün.',
'Vadinin yaşından önce akarsuyun kayaları nasıl etkilediğini düşün.',
'Gölü ve bankı ayrı ayrı değerlendir; yan yana olmaları yeterli mi?'
];
s.maddeler.forEach((x,i)=>x.ipucu=[sosyalIpuclari[i],sosyalIpuclari[i]+' Oluşumunda insanın yapımı veya düzenlemesi var mı?']);
const haklar=[
['Arkadaşının söz hakkını gözeterek, o konuşurken ne yaparsın?','Ona yardım için cümlesini ben tamamlarım.','Sözü bitmeden yardım etmek onun anlatmasını engeller mi?'],
['Sergide bir resmi beğenmedin. Farklı görüşünü söyleme özgürlüğünü nasıl kullanırsın?','Üzülmesin diye onun adına resmi sergiden kaldırırım.','Yorumun resim sahibinin kendi kararını vermesine izin veriyor mu?'],
['Arkadaşının kişisel eşyası olan kaleme ihtiyacın var. Ne yaparsın?','İşim kısa süreceği için alıp hemen geri koyarım.','Kısa süreli kullanımda da eşya sahibinin kararı önemli mi?'],
['Grupta sessiz arkadaşının da söz hakkı var. Konuşmak istediğinde ne yaparsın?','Zaman kazanmak için onun yerine fikrini açıklarım.','Arkadaşın düşüncesini kendi sözleriyle anlatabiliyor mu?'],
['Bir çocuk oyun hakkını kullanıp katılmak istiyor. Alan ve malzeme yeterli. Ne yaparsın?','Düzen bozulmasın diye onu sonraki oyuna bırakırım.','Mevcut düzen herkesin katılımına fırsat veriyor mu?'],
['Salıncakta sıran bitti. Bekleyenlerin oyun hakkı için ne yaparsın?','Çok beklediğim için bir tur daha sallanırım.','Senin beklemiş olman sıradakinin süresini değiştirir mi?'],
['Oyun kuralına katılmıyorsun. Farklı görüşünü söyleme özgürlüğünü nasıl kullanırsın?','Oyun hızlansın diye kuralı tek başıma değiştiririm.','Önerin diğer oyuncuların görüşlerini de dikkate alıyor mu?'],
['Arkadaşının kişisel eşyası olan topu kullanmak istiyorsun. Ne yaparsın?','Herkes oynasın diye izin beklemeden topu alırım.','Herkesi oyuna katmak eşya sahibinin kararını kaldırır mı?'],
['Evde birinin kapısı kapalı. Özel alan hakkını gözeterek ne yaparsın?','Yardım için geldiğimden kapıyı açıp seslenirim.','Yardım etmek istemen içeri girme izni yerine geçer mi?'],
['Müzik dinlemek istiyorsun; evde biri ders çalışıyor. Çalışma hakkını nasıl gözetirsin?','Şarkı kısa olduğu için aynı sesle bitmesini beklerim.','Rahatsızlığın kısa sürmesi çalışmayı etkilemeyeceği anlamına gelir mi?'],
['Başkasının kapalı günlüğünü gördün. Özel hayat hakkı için ne yaparsın?','Sahibini anlamak için yalnız ilk sayfayı okurum.','İyi niyetle okumak kişinin izni yerine geçer mi?'],
['Evde ortak etkinlik seçiliyor. Herkesin görüşünü söyleme hakkı varken önerin seçilmezse ne yaparsın?','Herkesi mutlu edeceğini düşünüp kendi önerimi başlatırım.','Kendi seçiminin herkesi mutlu edeceğine kim karar veriyor?'],
['Bilet kuyruğuna geldin. Başkalarının sırayla hizmet alma hakkı için ne yaparsın?','İşim kısa olduğundan öndekinden önce bilet alırım.','İşinin kısa olması başkalarının sırasını değiştirir mi?'],
['Yaya geçidinde yavaş yürüyen biri var. Güvenli geçiş hakkını gözeterek ne yaparsın?','Yol açılsın diye çok yakından yanından geçerim.','Geçerken bıraktığın aralık diğer kişinin güvenliğine yeter mi?'],
['Otobüste çantan boş koltukta; ayakta bekleyen var. Yolcuların oturma hakkı için ne yaparsın?','Yakında ineceğimden çantamı koltukta bırakırım.','Yakında inecek olman bekleyenin koltuğu kullanmasını engeller mi?'],
['Kütüphanede arkadaşına bir şey anlatacaksın. Sessiz çalışma hakkını nasıl gözetirsin?','Ödevle ilgili olduğu için normal sesle anlatırım.','Konunun ödev olması sesin başkalarını etkilemesini değiştirir mi?']
];
h.maddeler.forEach((x,i)=>{const [q,y,ip]=haklar[i];x.soru=q;x.yanlislar.push([y,x.yanlislar[0][1]]);x.ipucu=[ip,ip+' İlgili kişinin kararını ve fırsatını düşün.'];});
h.maddeler.find(x=>x.id==='kalem').why='Eşyayı kullanmadan önce izin istemek başkasının hakkına saygıdır.';
h.maddeler.find(x=>x.id==='yaya').yanlislar[0][0]='Acele ettiğim için hızla önüne geçerim.';
m.maddeler.forEach(x=>{let ip;if(x.id.startsWith('carp-')||x.id==='karma-900-1000')ip='Çarpılan sayının sonuna kaç sıfır eklenir? Çarpanın sıfırlarını say.';else if(x.id.startsWith('ters-'))ip='Hangi sayıyı '+fmt(Number(x.id.split('-')[2]))+' ile çarparsan bu sonucu bulursun?';else ip='İki basamaklı sayıyı en yakın onluğa yuvarla: birler basamağı 5 ve üstüyse yukarı.';x.ipucu=[ip,x.id.startsWith('fark-')?ip+' Tahmin ile gerçek çarpımı bul, büyükten küçüğü çıkar.':x.id.startsWith('yon-')?ip+' Tahmin ile gerçek sonucu karşılaştır; farkın yönünü kontrol et.':ip];});

const css=`*{box-sizing:border-box}body{margin:0;font:20px system-ui;color:#172c42;background:linear-gradient(135deg,#d9f5ef,#e0e9ff,#fff0cb);min-height:100vh;padding:16px 16px 100px}main,section{max-width:880px;margin:auto}header{display:flex;gap:10px;justify-content:space-between;align-items:center}h1{font-size:clamp(28px,5vw,42px)}button{font:inherit;min-height:52px;border:2px solid #bccdde;border-radius:16px;padding:12px 20px;background:white;color:#172c42;cursor:pointer;margin:5px;max-width:100%}button:hover,button:focus-visible{outline:3px solid #e9ac00}button:disabled{opacity:.65;cursor:default}.kart{background:#ffffffed;border-radius:28px;padding:clamp(18px,4vw,36px);box-shadow:0 14px 32px #24396822;margin:16px 0}.buyuk,#cdBitir{background:var(--ana);color:white;font-weight:bold}.gorsel{white-space:pre-line;background:#eaf4ff;border-radius:18px;padding:18px;margin:14px 0;text-align:center}.simge{font-size:70px}.sec{display:grid;gap:8px}.sec button{text-align:left}#balon{padding:18px;border-left:6px solid var(--ana);background:#fff8dc;border-radius:16px}.rehber{display:flex;align-items:center;gap:12px}.rehber svg{width:100px;flex-shrink:0}.yol{display:flex;flex-wrap:wrap;gap:6px}.yol span{border-radius:50%;background:white;padding:4px 10px}.done{background:#b9eed1!important}.kilit{border-bottom:1px solid #ccc;padding:12px}footer{position:fixed;bottom:0;left:0;right:0;background:#fffef6ed;z-index:10;text-align:center;padding:7px;box-shadow:0 -3px 15px #18324c22}#cdBitir{margin:0}#cevapDefteri #cdBitir{display:none}progress{width:100%;height:20px}.kutlama{animation:zipla .6s}.tasima{touch-action:none;border:3px dashed var(--ana)}@keyframes zipla{50%{transform:translateY(-9px)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}@media(max-width:460px){body{padding:8px 8px 100px}.rehber svg{width:68px}button{padding:10px;font-size:18px}.kart{padding:18px}}`;
let engine=`
const app=document.getElementById('app');let idx=0,sira=OYUN.maddeler.map(m=>({m})),durum=null,puan=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const state={ses:true,bitis:false};function cal(t){if(!state.ses)return;try{const A=window.AudioContext||window.webkitAudioContext;const c=new A(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=t==='dogru'?660:330;g.gain.setValueAtTime(.06,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.start();o.stop(c.currentTime+.16);o.onended=()=>c.close()}catch{}}
function ruh(_,__,s){const b=document.getElementById('balon');if(b)b.textContent=s}
function rehber(s){return '<div class="rehber"><svg viewBox="0 0 100 110" role="img" aria-label="'+esc(OYUN.rehber)+'"><ellipse cx="50" cy="70" rx="35" ry="30" fill="'+OYUN.renk+'"/><circle cx="50" cy="35" r="28" fill="#ffe9a9"/><circle cx="40" cy="31" r="4"/><circle cx="61" cy="31" r="4"/><path d="M38 44 Q50 56 63 44" fill="none" stroke="#17324c" stroke-width="3"/><path d="M15 70 L3 48 M85 70 L98 49" stroke="'+OYUN.renk+'" stroke-width="8"/></svg><p id="balon" aria-live="polite">'+esc(s)+'</p></div>'}
function ust(){return '<h1>'+esc(OYUN.ad)+'</h1><div class="yol">'+sira.map(x=>'<span class="'+(CevapDefteri.kayitli(x.m.id)?'done':'')+'">'+(CevapDefteri.kayitli(x.m.id)?'🔒':x.m.simge)+'</span>').join('')+'</div><progress value="'+OYUN.maddeler.filter(m=>CevapDefteri.kayitli(m.id)).length+'" max="'+sira.length+'"></progress>'}
function baslangic(){app.innerHTML=ust()+'<div class="kart"><div class="simge">'+OYUN.simge+'</div><h2>'+OYUN.rehber+' seni bekliyor!</h2><p>'+esc(OYUN.tema)+'</p><p>İpucu alabilir, ikinci kez deneyebilir, soruyu sonraya bırakabilirsin. Tamamlanan cevaplar kilitlenir.</p><button class="buyuk" id="basla">Keşfe başla →</button></div>';document.getElementById('basla').onclick=()=>{state.bitis=false;CevapDefteri.baslat();soru()}}
function soru(){if(state.bitis)return;CevapDefteri.atla();if(idx>=sira.length){bitisEkrani();return}const m=sira[idx].m;durum={m,kilit:false,deneme:0,ipucu:0,t0:Date.now(),ilkYanilgi:'',sec:shuffle([[m.dogru,''],...m.yanlislar])};
app.innerHTML=ust()+'<div class="kart"><p>Durak '+m.kad+' · Soru '+(idx+1)+' / '+sira.length+'</p><div class="gorsel"><span class="simge">'+m.simge+'</span>'+(m.veri?'<div>'+esc(m.veri)+'</div>':'')+'</div><h2>'+esc(m.soru)+'</h2>'+(m.tur==='kova'?'<button class="tasima" id="tasi" draggable="true">☝️ Bu öğeyi taşı veya aşağıdaki sınıfa dokun</button>':'')+'<div class="sec">'+durum.sec.map((x,i)=>'<button data-i="'+i+'">'+(i+1)+'. '+esc(x[0])+'</button>').join('')+'</div><button id="ip">💡 İpucu</button><button id="atla">Sonra dön →</button><div id="devamYer"></div></div>'+rehber('Acele etme. Seçimini düşünerek yap.');
app.querySelectorAll('[data-i]').forEach(b=>{b.onclick=()=>sec_(+b.dataset.i);b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();sec_(+b.dataset.i)}});
const t=document.getElementById('tasi');if(t){t.ondragstart=e=>e.dataTransfer.setData('text/plain',m.id);t.onpointerdown=e=>{if(e.pointerType==='mouse')return;t.setPointerCapture(e.pointerId)};t.onpointerup=e=>{if(e.pointerType==='mouse')return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-i]');if(b)sec_(+b.dataset.i)}}
document.getElementById('ip').onclick=()=>{if(durum.kilit)return;ruh('','',m.ipucu[Math.min(durum.ipucu++,1)])};document.getElementById('atla').onclick=()=>{if(durum.kilit||durum.deneme)return;const x=sira.splice(idx,1)[0];sira.push(x);soru()}}
function sec_(i){if(!durum||durum.kilit||CevapDefteri.kayitli(durum.m.id))return;const b=app.querySelector('[data-i="'+i+'"]');if(!b||b.disabled)return;const [a,y]=durum.sec[i];durum.deneme++;durum.cevap=a;const ok=a===durum.m.dogru;if(!ok){durum.ilkYanilgi ||=y;b.disabled=true;cal('yanlis');if(durum.deneme<2){ruh('','','Henüz değil. '+durum.m.ipucu[1]+' Bir daha dene.');return}}durum.kilit=true;cal(ok?'dogru':'yanlis');const r={kazanim:durum.m.kaz,madde:durum.m.id,yanilgi:durum.ilkYanilgi,ilkDenemeDogru:ok&&durum.deneme===1,deneme:durum.deneme,ipucu:durum.ipucu,cozumGoruldu:!ok,sureMs:Date.now()-durum.t0,tekrar:false};CevapDefteri.kaydet(r,a);try{localStorage.setItem(OYUN.id+':ilerleme',String(idx))}catch{}app.querySelectorAll('.sec button,#ip,#atla').forEach(b=>b.disabled=true);ruh('','',(ok?'✨ Buldun! ':'📘 Birlikte bakalım. ')+durum.m.why);app.querySelector('.kart').classList.add('kutlama');document.getElementById('devamYer').innerHTML='<button class="buyuk" id="dev">Devam →</button>';document.getElementById('dev').onclick=()=>{idx++;soru()}}
function bitisEkrani(){if(state.bitis)return;state.bitis=true;durum=null;CevapDefteri.bitis();app.innerHTML=ust()+'<div class="kart kutlama"><h2>🎉 Keşif rozeti senin!</h2>'+rehber('Düşünmek ve denemek öğrenmenin parçasıdır.')+'<div id="karne"></div><button id="don">Kalan sorulara dön</button><h3>Bir şans daha: kendi kendine düşün</h3><div id="tekrar"></div></div>';RaporMotoru.ekranCiz(document.getElementById('karne'));if(OYUN.id==='insan-hak-saygi')document.getElementById('karne').innerHTML='<h2>Kazanım Karnem · Düşünme günlüğü</h2><p>Puan yarışı yok. Hangi seçim başkasının hakkını korudu? Günlük yaşamında bir örnek düşün.</p>';document.getElementById('tekrar').innerHTML=OYUN.maddeler.filter(m=>CevapDefteri.kayitli(m.id)&&!CevapDefteri.kayitli(m.id).firstTry).map(m=>'<details><summary>'+esc(m.soru)+'</summary>'+esc(m.why)+'</details>').join('')||'<p>Bugün öğrendiğin bir fikri birine anlat.</p>';document.getElementById('don').onclick=()=>{state.bitis=false;idx=0;CevapDefteri.baslat();soru()}}
document.addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='4'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();sec_(+e.key-1)}});
document.getElementById('ses').onclick=()=>{state.ses=!state.ses;document.getElementById('ses').textContent=state.ses?'🔊 Ses açık':'🔇 Ses kapalı'};
`;
// Konuya özgü rehberler ve manzara: sınıf adını açıklamayan kaynak görsel.
const sahne='<svg viewBox="0 0 500 155" role="img" aria-label="Irmak, dağ, ağaçlar, ev ve yol bulunan çevre"><rect width="500" height="155" fill="#dff4ff"/><path d="M0 110L95 15L185 110L245 40L320 110" fill="#7e9985"/><path d="M0 110H500V155H0Z" fill="#bce1a0"/><path d="M190 80Q140 115 230 155" stroke="#269ec6" stroke-width="25" fill="none"/><path d="M280 155L500 105" stroke="#87909a" stroke-width="17"/><path d="M340 92L375 62L410 92" fill="#b35547"/><rect x="347" y="92" width="56" height="35" fill="#f7d27b"/><path d="M440 115V70M468 110V65" stroke="#836343" stroke-width="8"/><circle cx="440" cy="62" r="20" fill="#388f53"/><circle cx="468" cy="55" r="21" fill="#388f53"/></svg>';
m.maddeler.find(m=>m.id==='karma-900-1000').kaz='M.4.1.4.4';
s.maddeler.filter(m=>m.kad===3).forEach(m=>m.sahne=sahne);
s.maddeler.find(m=>m.id==='sahne-kiyi').sahne='<svg viewBox="0 0 500 155" role="img" aria-label="Deniz, iskele ve fener"><rect width="500" height="155" fill="#dff4ff"/><path d="M0 85H500V155H0Z" fill="#55b5da"/><path d="M0 120Q90 110 170 155H0Z" fill="#f4d58c"/><path d="M60 112L290 112M130 112V145M240 112V145" stroke="#805d43" stroke-width="13"/><rect x="380" y="44" width="35" height="63" fill="#fff" stroke="#345" stroke-width="3"/><path d="M373 44L397 19L422 44Z" fill="#d76554"/><path d="M383 60H412M383 84H412" stroke="#d76554" stroke-width="12"/></svg>';
s.maddeler.find(m=>m.id==='sahne-bahce').sahne=sahne.replace('Irmak, dağ, ağaçlar, ev ve yol bulunan çevre','Çay, kayalık dağ, meyve ağaçları, ev ve yol bulunan köy bahçesi').replace('</svg>','<g fill="#d34242"><circle cx="431" cy="58" r="4"/><circle cx="449" cy="67" r="4"/><circle cx="462" cy="49" r="4"/><circle cx="477" cy="60" r="4"/></g></svg>');
s.maddeler.filter(m=>m.kad===2).forEach(m=>{m.veri=({ 'gol-baraj':'💧 Göl ↔ 🧱 Baraj','orman-park':'🌲 Orman ↔ 🌷 Park','dere-kanal':'〰️ Dere ↔ 📏 Kanal','tepe-set':'⛰️ Tepe ↔ 🧱 Yapay set'})[m.id]});
engine=engine.replace("+(m.veri?", "+(m.sahne||'')+(m.veri?");
engine=engine.replace("function rehber(s){",`function karakterSVG(){
if(OYUN.id==='sos-dogal-beseri')return '<svg viewBox="0 0 100 110" role="img" aria-label="Pusula Kâşif"><circle cx="50" cy="52" r="40" fill="#ffe9a9" stroke="#16765c" stroke-width="7"/><path d="M50 16L66 68L50 59L34 68Z" fill="#16765c"/><circle cx="39" cy="78" r="3"/><circle cx="61" cy="78" r="3"/><path d="M42 86Q50 94 58 86" stroke="#172c42" fill="none"/></svg>';
if(OYUN.id==='insan-hak-saygi')return '<svg viewBox="0 0 100 110" role="img" aria-label="Rehber Güvercin"><path d="M15 70Q4 30 37 54Q34 18 61 20Q89 22 78 52Q94 82 60 93Q26 97 15 70" fill="#fff" stroke="#8552a1" stroke-width="4"/><path d="M77 33L98 41L77 48" fill="#e7a521"/><circle cx="65" cy="32" r="4"/><path d="M26 61Q48 52 61 74" fill="none" stroke="#8552a1" stroke-width="4"/></svg>';
return '<svg viewBox="0 0 100 110" role="img" aria-label="Kargo Robotu"><path d="M50 17V6M11 67H2M89 67H98" stroke="#225ca6" stroke-width="7"/><rect x="18" y="20" width="64" height="57" rx="13" fill="#a9e8f5" stroke="#225ca6" stroke-width="4"/><circle cx="36" cy="41" r="6"/><circle cx="64" cy="41" r="6"/><path d="M36 59Q50 71 64 59" fill="none" stroke="#225ca6" stroke-width="4"/><rect x="28" y="81" width="44" height="22" rx="5" fill="#f5b939"/></svg>';
}
function rehber(s){`);
engine=engine.replace(/'<div class="rehber"><svg[\s\S]*?<p id="balon"/,`'<div class="rehber">'+karakterSVG()+'<p id="balon"`);
engine=engine.replace("document.getElementById('dev').onclick=",`if(OYUN.id==='insan-hak-saygi')document.getElementById('devamYer').insertAdjacentHTML('afterbegin','<div class="gorsel"><b>Düşünme molası · Puanlanmaz</b><p>Bu seçim kimin hangi hakkını koruyor? Aynı durumda kullanabileceğin saygılı bir cümleyi içinden söyle.</p></div>');document.getElementById('dev').onclick=`)
 .replace('Bir şans daha: kendi kendine düşün','Yeniden düşün: öğrendiklerini hatırla');
for(const [i,o] of oyunlar.entries()){o.rehber=['Pusula Kâşif','Rehber Güvercin','Kargo Robotu'][i];o.simge=['🏞️','🕊️','🚀'][i];const file=['Sosyal/dogalbeseri.html','Insanhaklari/saygiyolu.html','Matematik/carpmatahmin.html'][i];let k=katman.replace('(portal ? yerel.get(id) : null)', 'yerel.get(id)').replace("gorunuyor = false; ciz(); }","gorunuyor = false; ciz(); }");fs.writeFileSync(file,'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+o.ad+'</title><style>'+css+'</style><body style="--ana:'+o.renk+'"><header><b>Keşif atölyesi</b><button id="ses">🔊 Ses açık</button></header><main id="app"></main><footer><button class="buyuk" id="bitir">Bitir / karnemi gör</button></footer><script>\n// Kazanım kodları yıllık plandan; doğrulanmalı. Kimlikler açık ve sabittir.\nconst OYUN = '+JSON.stringify(o,null,2)+';\n'+motor+'\n'+engine+'\n'+k+"\nRaporMotoru.init({oyunId:OYUN.id,oyunAdi:OYUN.ad,kazanimlar:OYUN.kazanimlar});document.getElementById('bitir').onclick=bitisEkrani;baslangic();\n</script></body></html>");}
console.log(oyunlar.map(o=>[o.id,o.maddeler.length]));
