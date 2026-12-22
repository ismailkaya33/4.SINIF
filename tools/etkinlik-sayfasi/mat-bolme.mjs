// M.4.1.5.1 — Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler.
// M.4.1.5.2 — En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
 ders:'Matematik',baslik:'Bölme İşlemi',kimliksiz:true,
 sayfalar:[[
  {tur:'bosluk',genis:true,baslik:'Terimleri yerleştir',kutu:['bölünen','bölen','bölüm','kalan'],maddeler:[
   '2459 : 6 işleminde 2459 [bölünen], 6 [bölen], 409 [bölüm], 5 [kalan] olarak adlandırılır.',
   'Sağlamada [bölüm] ile [bölen] çarpılır; [kalan] eklenince [bölünen] bulunur.'
  ]},
  {tur:'kareli',genis:true,baslik:'Basamakları koru',yonerge:'Bölümü ve kalanı bul. Ara 0 gereken basamağı atlama. Her işlemi çarpıp toplayarak denetle.',sutun:3,islemler:['4836:4','2863:7','5629:8']},
  {tur:'problem',genis:true,baslik:'Pazarda eşit paylaştır',gorsel:'Baski/_Kaynaklar/Matematik/Bölme İşlemi/resim/bolme-pazar.png',gorselGen:'36mm',sorular:[
   {s:'2468 elmanın 308’i ayrıldı. Kalan elmalar 6 kasaya eşit kondu. Her kasaya kaç elma düştü?',yer:26,verilen:'2468 elma; ayrılan 308 elma; 6 kasa.',istenen:'Her kasadaki elma sayısı.',islem:'2160:6',cozum:'2468 − 308 = 2160; 2160 : 6 = 360. Sağlama: 360 × 6 = 2160.',cevap:'Her kasada 360 elma vardır.'}
  ]},
  {tur:'siniflandir',genis:true,baslik:'Artan var mı?',yonerge:'Her işlemi hesapla. Kartları kalan durumuna göre ayır.',gruplar:[{ad:'Kalansız',uyeler:['4872 : 6','5624 : 8']},{ad:'Kalanlı',uyeler:['4875 : 6','2459 : 6']}]},
  {tur:'dy',genis:true,baslik:'İki koşulu da denetle',gorsel:'Baski/_Kaynaklar/Matematik/Bölme İşlemi/resim/bolme-koli.png',gorselGen:'20mm',maddeler:[
   ['2459 için bölüm 408, bölen 6, kalan 11 geçerli bir bölmedir.',false],
   ['Bölüneni geri bulmak için bölüm ile bölen çarpılır, kalan eklenir.',true],
   ['4836 : 4 işleminde bölümdeki ara 0 silinirse bölüm değişmez.',false]
  ]}
 ],[
  {tur:'kareli',genis:true,baslik:'İki basamaklı bölen',yonerge:'İlk alınan sayıyı dikkatle seç. Kalanı bölenle karşılaştır ve sağlamasını yap.',sutun:3,islemler:['864:24','957:31','875:25']},
  {tur:'problem',genis:true,baslik:'Önce toplamı bul',sorular:[
   {s:'Pazara 1746 yumurta geldi. Sonra 414 yumurta daha geldi. Yumurtalar 24’lük viyollere kondu. Kaç viyol doldu?',yer:30,verilen:'1746 ve 414 yumurta; her viyol 24 yumurtalık.',istenen:'Dolan viyol sayısı.',islem:'2160:24',cozum:'1746 + 414 = 2160; 2160 : 24 = 90. Sağlama: 90 × 24 = 2160.',cevap:'90 viyol doldu.'}
  ]},
  {tur:'yaz',genis:true,baslik:'Hata avı ve tersine düşünme',sorular:[
   {s:'3612 : 6 için bölüm 62, kalan 0 yazılmış. Hangi basamak atlanmış? Doğru bölümü ve sağlamayı yaz.',satir:2,cevap:'Onlar basamağındaki 0 atlanmış. Bölüm 602, kalan 0; 602 × 6 = 3612.'},
   {s:'957 : 31 için bölüm 29, kalan 58 yazılmış. Sağlama tutsa bile neden bitmemiştir? Düzelt.',satir:2,cevap:'58, 31’den küçüktür koşulunu sağlamaz. Bir grup daha ayrılır: bölüm 30, kalan 27. 30 × 31 + 27 = 957.'},
   {s:'Bölen 7, bölüm 608, kalan 4 ise bölünen kaçtır? Çarpıp toplayarak göster.',satir:2,cevap:'608 × 7 = 4256; 4256 + 4 = 4260.'}
  ]},
  {tur:'sifre',genis:true,baslik:'Hasat şifresi',kelime:'TAM',yonerge:'Sonuçları bul. Doğru seçeneklerin harflerini sırayla kutulara yaz.',sorular:[
   {s:'5629 : 8 işleminde bölüm ve kalan hangisidir?',sec:['73; kalan 5','703; kalan 5','703; kalan 8'],d:1},
   {s:'Bölen 24, bölüm 35, kalan 17 ise bölünen kaçtır?',sec:['840','823','857'],d:2},
   {s:'4875 : 6 işleminde bölüm ve kalan hangisidir?',sec:['812; kalan 3','812; kalan 6','811; kalan 9'],d:0}
  ]}
 ]]
};
