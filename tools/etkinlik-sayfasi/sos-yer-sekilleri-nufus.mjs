// SB.4.3.5 — Yaşadığı yer ve çevresindeki yer şekilleri ve nüfus özellikleri hakkında çıkarımlarda bulunur.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
 ders:'Sosyal',baslik:'Yer Şekilleri ve Nüfus',kimliksiz:true,
 sayfalar:[[
  {tur:'eslestir',genis:true,baslik:'Ayırıcı özelliği bul',ciftler:[
   ['Dağ','Çevresine göre çok yüksek, yamaçları dik yer.'],['Tepe','Dağdan alçak, üstü yuvarlak yükselti.'],
   ['Ova','Alçakta, düz ve geniş, toprağı verimli yer.'],['Plato','Yüksekte, akarsularla yarılmış geniş düzlük.'],
   ['Vadi','Akarsuyun aktığı, iki yanı yüksek uzun çukur.'],['Akarsu','Yatağında sürekli akan su.']
  ]},
  {tur:'bosluk',genis:true,baslik:'Suyun konumunu izle',kutu:['göl','ada','yarımada','körfez','koy'],maddeler:[
   'Kara içindeki bir çukurda biriken su [göl] oluşturur; dört yanı suyla çevrili kara ise [ada] olur.',
   'Üç yanı suyla çevrili kara [yarımada] olarak adlandırılır.',
   'Denizin karaya büyükçe girdiği yer [körfez], daha küçük girdiği yer [koy] olarak adlandırılır.'
  ]},
  {tur:'siniflandir',genis:true,baslik:'Yeri ve nedeni birlikte düşün',yonerge:'Genel nüfus durumuna göre sınıflandır.',gorsel:'Baski/_Kaynaklar/Sosyal Bilgiler/Yer Şekilleri ve Nüfus/resim/yer-dag-koyu.png',gorselGen:'36mm',gruplar:[
   {ad:'Kalabalık',uyeler:['Verimli büyük ova','Ulaşımı kolay kıyı','İş imkânı çok kıyı ovası']},
   {ad:'Seyrek',uyeler:['Yüksek, dik dağlık yer','Tarım alanı az dağlık kesim','Kışları uzun ve sert yüksek yer']}
  ]},
  {tur:'tablo',genis:true,baslik:'Çıkarım tablosu',yonerge:'Boşlukları tamamla. Nedenleri yerin özelliğine bağla.',basliklar:['Yer','Yer şekli','Nüfus','Neden?'],genislik:[23,18,16,43],satirYuk:14,satirlar:[
   ['Çukurova','[Ova]','[Yoğun]','?Düz, verimli; tarım ve ulaşım kolay.'],
   ['Doğu Anadolu’nun yüksek kesimi','[Dağlık]','[Seyrek]','?Ulaşım zor, tarım alanı az.'],
   ['Düz, verimli kıyı kasabası','[Kıyı ovası]','[Yoğun]','?Yol, ev ve fabrika kurmak kolay.']
  ]},
  {tur:'dy',genis:true,baslik:'Yanlış gerekçeyi yakala',maddeler:[
   ['Her geniş düzlük alçakta olduğu için ovadır.',false],
   ['Akarsu ve göl kenarları suya yakınlık nedeniyle tercih edilir.',true],
   ['Yüksek dağlık kesimlerde ulaşım kolay olduğu için nüfus seyrektir.',false],
   ['Türkiye’de nüfus kıyılarda ve büyük ovalarda genellikle yoğundur.',true]
  ]}
 ],[
  {tur:'metin',genis:true,baslik:'İki yer, iki yaşam alanı',gorsel:'Baski/_Kaynaklar/Sosyal Bilgiler/Yer Şekilleri ve Nüfus/resim/yer-kiyi-ovasi.png',gorselGen:'40mm',metin:[
   'Bir kasaba kıyıdaki geniş bir ovada kurulmuştur. Toprağı verimlidir. Düz yerde yol, ev ve fabrika yapmak kolaydır. Ulaşım kolay, iş imkânı çoktur. Kasabanın nüfusu yoğundur.',
   'Bir köy ise yüksek, dağlık bir yerdedir. Yamaçlar diktir. Tarım alanı azdır ve ulaşım zordur. Kışlar uzun ve sert geçer. Köyün nüfusu seyrektir.'
  ]},
  {tur:'coktan',genis:true,baslik:'Metinden kanıt seç',sorular:[
   {s:'Kasabanın kalabalık olmasını birlikte açıklayan özellikler hangileridir?',sec:['Verimli toprak ve kolay ulaşım','Dik yamaç ve az tarım alanı','Uzun kış ve zor ulaşım'],d:0},
   {s:'“Köy yüksek olduğu için geniş bir ovadır.” yorumunun hatası nedir?',sec:['Her yüksek yer göldür.','Yüksek ve dağlık yer, alçak geniş düzlük olan ova değildir.','Ovada ulaşım her zaman zordur.'],d:1}
  ]},
  {tur:'yaz',genis:true,baslik:'Nedenini açıkla',sorular:[
   {s:'Kasaba ile köyün nüfus farkını ulaşım ve tarımla açıkla. İki kanıt yaz.',satir:3,cevap:'Kasabada düz yer ve verimli toprak tarımı, düz yollar ulaşımı kolaylaştırır; nüfus yoğundur. Köyde tarım alanı az, ulaşım zor olduğu için nüfus seyrektir.'},
   {s:'Göl kenarı neden tercih edilir? Tek neden yaz.',satir:1,cevap:'Göl kenarı suya yakın olduğu için tercih edilir.'}
  ]},
  {tur:'sifre',genis:true,baslik:'Yer şekli şifresi',kelime:'OVA',yonerge:'Tanımı ve nedeni birlikte incele. Doğru seçeneklerin harflerini sırayla yaz.',sorular:[
   {s:'Alçak, düz, geniş ve verimli yer hangisidir?',sec:['Plato','Ova','Dağ'],d:1},
   {s:'Yüksekteki, akarsularla yarılmış geniş düzlük hangisidir?',sec:['Plato','Ova','Vadi'],d:0},
   {s:'Dağlık yerlerde nüfusun seyrek olmasının nedeni hangisidir?',sec:['Ulaşımın kolaylığı','Verimli düz alanın çokluğu','Ulaşımın zorluğu'],d:2}
  ]},
  {tur:'yaz',genis:true,baslik:'Yaşadığım yer',sorular:[
   {s:'Yaşadığın yerin yer şekillerini ve nüfusunu anlat.',satir:4,cevap:'Örnek: Yaşadığım yer geniş bir kıyı ovasıdır. Nüfusu yoğundur. Düz ve verimli alanlar ile kolay ulaşım yerleşmeyi artırır. Yanıt, öğrencinin yaşadığı yerle tutarlı olmalıdır.'}
  ]}
 ]]
};
