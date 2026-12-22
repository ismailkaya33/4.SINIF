// Nesne düzeyinde satır içi SVG; dış kaynak veya sahne çizimi yok.
const nesne = (ad,ic) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90" role="img" aria-label="${ad}"><g fill="none" stroke="#254c59" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ic}</g></svg>`;
const ikon = {
  kasik:nesne('Tahta kaşık','<ellipse cx="35" cy="45" rx="24" ry="17"/><path d="M59 39h65v12H59M22 42q10-9 23-1"/>'),
  tipa:nesne('Mantar tıpa','<path d="M42 20h56l-5 54H47Z"/><ellipse cx="70" cy="20" rx="28" ry="9"/><path d="M57 37h3m18 12h4M58 60h4m21-25h2"/>'),
  sise:nesne('Boş kapalı plastik şişe','<path d="M59 13h22v12l13 15v33q0 8-8 8H54q-8 0-8-8V40l13-15Z"/><path d="M57 8h26v9H57ZM48 45h44m-44 14h44m-44 12h44"/>'),
  tas:nesne('Taş','<path d="M21 62l8-29 29-16 37 8 25 31-17 18H43Z"/><path d="M29 33l36 9 30-17M65 42l-7 30"/>'),
  civi:nesne('Demir çivi','<path d="M31 24l12-12 18 18-12 12ZM46 38l57 36 10 3-5-10-53-34"/>'),
  bilye:nesne('Cam bilye','<circle cx="70" cy="45" r="31"/><path d="M48 32q17-20 37-7M46 48q25 19 48-5M59 16q33 29 10 60"/>'),
  miknatis:nesne('Mıknatıs','<path d="M32 17v34a38 30 0 0 0 76 0V17H86v34a16 12 0 0 1-32 0V17Z"/><path d="M32 33h22m32 0h22"/>')
};
const kartResimleri = adlar => `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">${adlar.map(([k,t])=>`<figure style="margin:0;width:112px;text-align:center">${ikon[k]}<figcaption style="font-size:14px">${t}</figcaption></figure>`).join('')}</div>`;
// Ortak aracı değiştirmeden her seçilebilir karta kendi nesne resmini verir.
const resimliSecim = adlar => ({
  gorsel:`<style>.sk-nesne .sk-resim>svg{display:none}${adlar.map((_,i)=>`.sk-nesne[data-i="${i}"] .sk-resim>svg:nth-child(${i+1}){display:block}`).join('')}</style>`,
  resim:adlar.map(k=>ikon[k]).join('')
});
const q = (id,tur,soru,ozet,ipucu,aciklama,alanlar) => ({id,tur,soru,kazanim:'F.4.4.1.1',ozet,ipucu,aciklama,...alanlar});
export default {
  id:'fen-madde-ozellikleri',ders:'Fen',dersAd:'Fen Bilimleri',hedef:'Fen/maddeozellikleri.html',
  ad:'Madde Dedektifleri: Özellikleri Keşfet',tur:'etkinlik',susHareketi:false,
  giris:'Depodaki malzemelerin etiketleri kayboldu. Ada: “Gözlemleri eşleştirelim.” Bora: “Etiketleri deney kanıtıyla yerleştirelim.”',
  kapak:`<div style="width:min(220px,55vw);margin:0 auto">${ikon.miknatis}</div>`,
  bolumler:[
    {ad:'Duyu Masası',sorular:[
      q('b1','eslestir','Etiketler silinmiş, yalnız gözlem cümleleri kalmış. Her gözlemi hangi duyuyla yaparız? Eşleştir.',
        'Gözlemi uygun duyuyla eşleştirir.','Nesnenin adını değil, gözlemde neyin fark edildiğini düşün.',
        'Renk ve parlaklığı gözümüzle, sesi kulağımızla ayırt ederiz. Pürüzü güvenli bir yüzeye dokunarak hissederiz. Koku araştırmasında yalnız güvenli örnek kullanılır.',
        {ciftler:[['Mavi ve parlak göründü.','Görme'],['Tıkırtısı duyuldu.','İşitme'],['Güvenli örneğin kokusu yelpazelenince algılandı.','Koklama'],['Güvenli yüzeyde çıkıntılar hissedildi.','Dokunma']]}),
      q('b2','grupla','Depo notlarını ayır. Bu notların hangisi yalnız bakarak, hangisi hafifçe bastırıp bırakarak sınanır?',
        'Görünüş ile biçim değişimini ayırır.','Her nottaki eyleme bak: görmek mi, bir kuvvet uygulamak mı gerekiyor?',
        'Saydamlık ve renk bakarak incelenebilir. Yumuşaklığı bastırarak, esnekliği ise kuvveti kaldırdıktan sonraki biçime bakarak sınarız.',
        {gruplar:['Yalnız bakarak','Bastırıp bırakarak'],kartlar:[{t:'Arkasındaki şekil net görünüyor.',g:0},{t:'Yüzeyi mat ve yeşil görünüyor.',g:0},{t:'Bastırınca kolayca çöküyor.',g:1},{t:'Sıkılıp bırakılınca eski biçimine dönüyor.',g:1}]}),
      q('b3','bosluk','Aynı sarı renkteki iki örneğin etiketini tamamla. Renkleri aynı diye özellikleri de aynı mı?',
        'Yumuşaklık ile esnekliği birlikte yorumlar.','Bastırma anını ve bıraktıktan sonraki anı ayrı değerlendir.',
        'İkisi de yumuşak olabilir. Sünger bırakılınca eski biçimine döner; oyun hamuru ezilmiş kalır. Bu yüzden yumuşak olan her madde esnek değildir.',
        {metin:'Sünger sıkılınca çöker, bırakılınca geri döner: yumuşak ve ___. Oyun hamuru ezilmiş kalır: yumuşak ama ___.',dogru:['esnek','esnek olmayan'],celdirici:['saydam','sert']}),
      q('b4','secmeli','Etiketsiz bir toz var. Yanında yenebilir olduğu bilinen bir yiyecek duruyor. Hangi araştırma planı güvenlidir?',
        'Tat ve koku için güvenli sınırları belirler.','Yanındaki bir örneği tanımak, ötekini de tanıdığın anlamına gelir mi?',
        'Yanındaki yiyecek güvenli olsa da toz bilinmiyor. Bilinmeyen madde tadılmaz ve doğrudan koklanmaz. Kokuyu elle yelpazeleme yalnız güvenli olduğu bilinen örneklerde, yetişkin yönlendirmesiyle yapılır.',
        {secenekler:['Tozun rengini gözler, ona dokunmadan bir yetişkine haber veririm.','Tozdan çok az tadar, yiyeceğe benziyorsa etiketi yapıştırırım.','Tozu burnuma yaklaştırır, kokusu tanıdıksa güvenli sayarım.'],dogru:0})
    ]},
    {ad:'Su Kabı',sorular:[
      q('b5','secmeli','Önce tahmin et: Tahta kaşık ile cam bilyeyi suya ayrı ayrı bırakınca etiketleri nasıl yerleştirirsin?',
        'Su deneyi öncesinde iki nesne için tahmin yapar.','Yüzme kararını yalnız nesnenin büyüklüğüne bağlama.',
        'Bu iki nesnenin su deneyi sonucu şöyledir: tahta kaşık yüzer, cam bilye batar. “Hafif olan her şey yüzer.” kuralı kurulamaz. Şimdi öteki depo nesnelerini de sınıflandır.',
        {gorsel:kartResimleri([['kasik','Tahta kaşık'],['bilye','Cam bilye']]),secenekler:['İkisi de yüzer; çünkü ikisi de hafif.','Kaşık batar, bilye yüzer; çünkü kaşık daha büyük.','Kaşık yüzer, bilye batar; bunu deneyle sınarım.'],dogru:2}),
      q('b6','isaretle','Bu dört nesne su dolu kaba bırakılacak. “Yüzer” kutusuna gidecek olanların hepsini işaretle.',
        'Suda yüzen nesneleri seçer.','Evde ya da sınıfta suya düşen benzer nesneleri düşün: Hangisi yüzeyde kalmıştı?',
        'Mantar tıpa ve boş kapalı plastik şişe yüzer. Taş ve demir çivi batar. Büyük şişe yüzer, küçük çivi batar; yalnız boya bakarak karar veremeyiz.',
        {...resimliSecim(['tipa','sise','tas','civi']),sutun:2,ogeler:[{t:'Mantar tıpa',dogru:true},{t:'Boş kapalı plastik şişe',dogru:true},{t:'Taş'},{t:'Demir çivi'}]}),
      q('b7','grupla','Dört malzemenin üstüne birer damla su bırakılacak. Hangisi suyu içine çeker, hangisinde su üstte kalır? Kartları ayır.',
        'Maddeleri suyu emme özelliğine göre sınıflandırır.','Suyun örneğin içine geçmesi ile üstünde durması aynı şey mi?',
        'Pamuk ve kâğıt havlu suyu emer. Plastik poşet ve alüminyum folyo suyu emmez. Su emme etiketi, yüzme-batma etiketinden farklı bir özelliği anlatır.',
        {gruplar:['Suyu emer','Suyu emmez'],kartlar:[{t:'Kâğıt havlu',g:0},{t:'Pamuk',g:0},{t:'Plastik poşet',g:1},{t:'Alüminyum folyo',g:1}]}),
      q('b8','dogruyanlis','Depo görevlisinin su notlarını denetle. Her iddia gözlemlerle uyumlu mu?',
        'Yüzme ve su emmeyle ilgili genellemeleri sınar.','Bir karşı örnek, “her zaman” diyen bir kuralı sınamaya yeter.',
        'Cam bilye batar ama suyu emmez. Tahta kaşık yüzer. Yüzme-batma ile su emme ayrı özelliklerdir; ağır-hafif diye tek bir kuralla karar veremeyiz.',
        {ifadeler:[['Suyu emmeyen cam bilyeye mutlaka yüzer etiketi verilir.',false,'Cam bilye suyu emmez ama batar.'],['Tahta kaşık ve taş farklı yüzme-batma kutularına gider.',true,'Tahta kaşık yüzer; taş batar.'],['Hafif olduğu söylenen her nesneye deney yapmadan yüzer denir.',false,'Yalnız hafiflik bilgisiyle yüzme kararı verilemez.']]})
    ]},
    {ad:'Mıknatıs Tezgâhı ve Yanılgılar',sorular:[
      q('b9','dogruyanlis','Demir çivi çekildi; bakır tel ve alüminyum folyo çekilmedi. Bu kayda göre iddiaları denetle.',
        'Mıknatıs gözlemleriyle metal yanılgısını düzeltir.','“Metal” etiketi, deneydeki üç sonucun aynı olmasını gerektiriyor mu?',
        'Demir mıknatısla çekilir. Bakır ve alüminyum çekilmez. Demek ki bütün metallerin mıknatısla çekileceğini söyleyemeyiz.',
        {gorsel:ikon.miknatis,ifadeler:[['Metal yazan bütün kartlar çekilir kutusuna gitmelidir.',false,'Bakır ve alüminyum bu iddiaya karşı örnektir.'],['Bakır telin çekilmemesi, mıknatısın kesin bozuk olduğunu kanıtlar.',false,'Aynı mıknatısın demir çiviyi çekmesi çalıştığını gösterir.'],['Demir çivi için çekilir etiketi gözlemle desteklenir.',true,'Kaydedilen gözlem demir çivinin çekildiğidir.']]}),
      q('b10','secmeli','Notta “Demir çivi çekildi, bakır tel çekilmedi; o hâlde bakır tel metal değildir.” yazıyor. Hangi düzeltme kanıta uygundur?',
        'Hatalı deney çıkarımını gerekçesiyle düzeltir.','Bir maddenin adıyla, mıknatıs karşısındaki davranışını ayrı düşün.',
        'Bakır da metaldir; mıknatısla çekilmez. Çekilmeyen bir nesnenin metal olmadığını söyleyemeyiz. Demir çekilir; bakır ve alüminyum çekilmez.',
        {secenekler:['Bakır tel de metaldir; her metal mıknatısla çekilmez.','Bakır tel metal değildir; her metal mıknatısla çekilir.','Bakır tel de çekilmiştir; metal olan hiç çekilmeden durmaz.'],dogru:0}),
      q('b11','isaretle','İki özellik birlikte aranıyor: Hem suda batan hem mıknatısla çekilen kartların hepsini seç. Bakır telin su deneyi yapılmadı.',
        'İki koşulun aynı kartta sağlanmasını arar.','Her kartta iki koşulu da ayrı ayrı kontrol et; biri yetmez.',
        'Demir çivi hem batar hem çekilir. Cam bilye batar ama çekilmez. Mantar tıpa yüzer. Bakır tel çekilmediği için su deneyi yapılmasa da iki koşulu birlikte sağlamaz.',
        {sutun:2,ogeler:[{t:'Demir çivi: batar, çekilir',dogru:true},{t:'Cam bilye: batar, çekilmez'},{t:'Mantar tıpa: yüzer, çekilmez'},{t:'Bakır tel: çekilmez; su deneyi yok'}]}),
      q('b12','bosluk','Karışan iki etiketi tamamla: Folyonun üstünde su damlası yuvarlak kaldı; mıknatıs yaklaşınca folyo kıpırdamadı. Demir çivi kabın dibine indi; mıknatıs yaklaşınca ona yapıştı.',
        'Emme, batma ve çekilmeyi ayrı etiketler olarak kullanır.','Bir etiketin anlattığı deneyi ötekine taşımadan oku.',
        'Folyo için suyu emmez ve çekilmez etiketleri uygundur. Demir çivi batar ve çekilir. Emmeme, çekilmeme ve batma birbirinin yerine kullanılamaz.',
        {metin:'Folyo: suyu ___, mıknatısla ___. Demir çivi: suda ___ ve mıknatısla ___.',dogru:['emmez','çekilmez','batar','çekilir'],celdirici:['emer','yüzer']})
    ]},
    {ad:'Doğru Madde, Doğru İş',sorular:[
      q('b13','secmeli','Kayıp etikette “Yumuşak, suyu emer, sıkılıp bırakılınca eski biçimine döner.” yazıyor. Hangi malzeme üç ipucunu da karşılar?',
        'Üç özelliği birleştirerek malzemeyi bulur.','Bir adayı seçmeden önce üç ipucunun her birini onunla karşılaştır.',
        'Bulaşık süngeri üç koşulu da sağlar. Oyun hamuru ezilmiş kalır; paket lastiği suyu emmez. Cam bilye serttir ve suyu emmez. Etiket için yalnız tek özelliğin uyması yetmez.',
        {secenekler:['Yumuşak bir oyun hamuru','Kuru bir bulaşık süngeri','Bir parça paket lastiği','Parlak bir cam bilye'],dogru:1}),
      q('b14','eslestir','Dört işin etiketini, iki özelliği birlikte sağlayan malzemeye bağla.',
        'İşe uygun malzemeyi gerekçesiyle eşleştirir.','İşin iki ihtiyacını da karşılamayan malzemeyi ele.',
        'Yağmurluk suyu emmemeli ve giyilebilmelidir. Sünger yumuşak olup suyu emer. Pencere camı saydamdır. Sıkılan topun kauçuğu ise kuvvet kalkınca eski biçimine döner.',
        {ciftler:[['Yağmurluk: suyu emmesin, bükülebilsin.','Su geçirmez, bükülebilen plastik'],['Bulaşık temizleme: yumuşak olsun, suyu emsin.','Yumuşak, su emen sünger'],['Pencere: sert olsun, arkasını net göstersin.','Sert, renksiz saydam cam'],['Oyuncak top: sıkılsın, bırakılınca geri dönsün.','Yumuşak, esnek kauçuk']]}),
      q('b15','sirala','Yeni örneğin suyu emip emmediğini bulacağız. Bağlantılı deney adımlarını sırala.',
        'Tahmin, deneme, gözlem ve etiketleme sırasını kurar.','Sonraki adımın yapılabilmesi için bir önceki adımda ne hazırlanmalı?',
        'Önce kuru örnek için tahminini yaz. Sonra damlat, gözle ve tahmininle karşılaştır. Son etiketi görünüşe göre değil, damlanın içine geçip geçmediğine göre koy.',
        {ogeler:['Kuru örneği seçip suyu emip emmeyeceğine dair tahmini yaz.','Tahmin yazılan örneğe bir damla su bırak.','Damlanın örneğin içine geçip geçmediğini gözle ve kaydet.','Kaydı tahminle karşılaştırıp emer veya emmez etiketi koy.']}),
      q('b16','grupla','Hangi etiketin kanıtı tam, hangisi için bir kontrol daha gerekli? Kartları ayır.',
        'Kanıtla desteklenen etiket ile eksik deneyi ayırır.','Etiketin tanımındaki bütün koşullar gözlenmiş mi?',
        'Esnek diyebilmek için kuvvet kalkınca geri dönmeyi de görmek gerekir. Parlak olmak saydamlığı kanıtlamaz. Damlanın içine geçmesi emmeye; mıknatısa doğru hareket etmesi çekilmeye kanıttır.',
        {gruplar:['Etiket için yeterli gözlem','Ek kontrol gerekli'],kartlar:[{t:'Su damlası içine geçti → suyu emer.',g:0},{t:'Demir çivi mıknatısa doğru geldi → çekilir.',g:0},{t:'Sıkılınca biçimi değişti, bırakılmadı → esnek.',g:1},{t:'Yüzeyi parlak göründü, arkasına bakılmadı → saydam.',g:1}]})
    ]}
  ]
};
