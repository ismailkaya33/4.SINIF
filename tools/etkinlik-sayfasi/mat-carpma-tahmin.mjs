// M.4.1.4.5 — doğrulanmalı
// 12. hafta: 7–11 Aralık 2026
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Matematik', baslik: 'Çarpımı Tahmin Etme',
  sayfalar: [[
    { tur:'metin', genis:true, baslik:'Tahmin et, hesapla, karşılaştır', metin:[
      'İki basamaklı sayıyı en yakın onluğa yuvarla, sonra bir basamaklı çarpanla çarp. Birler basamağı 0–4 ise alt onluğa, 5–9 ise üst onluğa yuvarlanır. 95 sayısı 100 olur. Bir basamaklı çarpanı değiştirme.',
      'Örnek: 43 × 6 için tahmin 40 × 6 = 240; gerçek sonuç 258; fark 258 − 240 = 18. Farkı bulurken büyük olandan küçüğü çıkar. Fark küçüldükçe tahmin gerçeğe yaklaşır.'
    ]},
    { tur:'tablo', genis:true, baslik:'Üç adımı da tamamla', yonerge:'Tahmin sütununa yuvarlanmış çarpmayı ve sonucunu yaz. Gerçek çarpımı ayrıca hesapla.', basliklar:['İşlem','Tahmin işlemi ve sonuç','Gerçek sonuç','Fark'], ortala:true, satirlar:[
      ['34 × 7','[30 × 7 = 210]','[238]','[28]'],
      ['68 × 4','[70 × 4 = 280]','[272]','[8]'],
      ['75 × 6','[80 × 6 = 480]','[450]','[30]'],
      ['92 × 8','[90 × 8 = 720]','[736]','[16]'],
      ['95 × 3','[100 × 3 = 300]','[285]','[15]']
    ]},
    { tur:'yaz', genis:true, baslik:'Hatayı bul ve düzelt', sorular:[
      { s:'Bir çözümde “65 × 4 için 65 sayısını 60 yaptım, tahminim 240.” yazıyor. Yuvarlama hatasını açıkla. Doğru tahmini, gerçek sonucu ve aralarındaki farkı bul.', satir:3, cevap:'65, 70 olur; 5 ile biten sayı üst onluğa yuvarlanır. Tahmin 70 × 4 = 280; gerçek sonuç 260; fark 280 − 260 = 20.' },
      { s:'“28 × 7 için iki sayıyı da yuvarladım; 30 × 10 = 300.” diyen biri hangi adımı değiştirmeli? İstenen yöntemle tahmini ve gerçek sonucu yaz.', satir:2, cevap:'Bir basamaklı 7 değiştirilmez. Tahmin 30 × 7 = 210; gerçek sonuç 196.' }
    ]},
    { tur:'sifre', genis:true, baslik:'Yakınlık şifresi', yonerge:'Her doğru seçeneğin harfini sırayla yaz.', kelime:'YAKIN', sorular:[
      { s:'57 × 3 için onluğa yuvarlayarak tahmin hangisidir?', sec:['150','180','171'], d:1 },
      { s:'39 × 6 işleminin gerçek sonucu ile 240 tahmini arasındaki fark kaçtır?', sec:['6','1','60'], d:0 },
      { s:'24 × 8 için 160 ve 200 tahminlerinden hangisi gerçeğe daha yakındır?', sec:['160','Eşit uzaklıkta','200'], d:2 },
      { s:'85 × 2 işleminde 85 hangi onluğa yuvarlanır?', sec:['80','90','100'], d:1 },
      { s:'72 × 5 için tahmin ile gerçek sonuç karşılaştırılırsa hangisi doğrudur?', sec:['Tahmin 10 eksiktir.','Tahmin 10 fazladır.','Fark yoktur.'], d:0 }
    ]}
  ],[
    { tur:'coktan', genis:true, baslik:'Tersinden düşün', sorular:[
      { s:'İki basamaklı çarpanı en yakın onluğa yuvarla. Hangi seçenekteki iki işlemin de tahmini 240 olur?', sec:['38 × 6 ve 79 × 3','44 × 5 ve 62 × 4','27 × 8 ve 55 × 3'], d:0 },
      { s:'Bir sayı 4 ile çarpılıyor. Onluğa yuvarlanarak bulunan tahmin 240. İki basamaklı sayı aşağıdakilerden hangisi olabilir?', sec:['54','65','58'], d:2 }
    ]},
    { tur:'yaz', genis:true, baslik:'Hangi tahmin daha yakın?', sorular:[
      { s:'47 × 6 işlemi için 280 ve 300 tahminleri veriliyor. Gerçek sonucu bul; iki farkı da yazarak daha yakın tahmini seç. Ayrıca en yakın onluğa yuvarlama yöntemi hangi tahmini verir?', satir:3, cevap:'Gerçek sonuç 282. Farklar 282 − 280 = 2 ve 300 − 282 = 18. 280 daha yakındır. En yakın onluğa yuvarlama yöntemi 50 × 6 = 300 verir.' }
    ]},
    { tur:'problem', genis:true, baslik:'Alışveriş bütçesi', sorular:[
      { s:'Bir defter 38 TL. 7 defter için yalnızca defter fiyatını onluğa yuvarlayarak tahmin yap. Sonra gerçek tutarı bul. 300 TL veren biri gerçekte kaç TL para üstü alır? Tahminî para üstü ile gerçek para üstünün farkı kaç TL?', yer:27, cozum:'Tahmin: 40 × 7 = 280 TL. Gerçek: 38 × 7 = 266 TL. Tahminî para üstü: 300 − 280 = 20 TL. Gerçek para üstü: 300 − 266 = 34 TL. Fark: 34 − 20 = 14 TL.', cevap:'Tahmin 280 TL; gerçek tutar 266 TL; gerçek para üstü 34 TL; fark 14 TL.' }
    ]},
    { tur:'problem', genis:true, baslik:'Kutular ve dağıtım', sorular:[
      { s:'6 kutunun her birinde 45 kalem var. Kutu başına kalem sayısını onluğa yuvarlayıp toplamı tahmin et. Gerçek toplamdan 128 kalem dağıtılırsa kaç kalır? Tahminî toplamdan 128 çıkarılsaydı kalan sayı gerçeğinden kaç fazla olurdu?', yer:27, cozum:'Tahmin: 50 × 6 = 300. Gerçek: 45 × 6 = 270. Kalan: 270 − 128 = 142. Tahminî kalan: 300 − 128 = 172. Fark: 172 − 142 = 30.', cevap:'Tahmin 300; gerçek toplam 270; kalan 142 kalem; tahminî kalan 30 fazla.' }
    ]},
    { tur:'problem', genis:true, baslik:'Salondaki sıralar', sorular:[
      { s:'Bir salonda 8 sıra, her sırada 27 koltuk var. Sıra başına koltuk sayısını onluğa yuvarlayıp toplamı tahmin et. Gerçek koltuk sayısını bul. Salona 225 kişi gelirse tahmine göre yer yeter mi? Gerçekte kaç kişilik yer eksiktir?', yer:27, cozum:'Tahmin: 30 × 8 = 240. Gerçek: 27 × 8 = 216. Tahmine göre 240 − 225 = 15 boş yer olur. Gerçekte 225 − 216 = 9 kişilik yer eksiktir.', cevap:'Tahmin 240, gerçek 216 koltuk. Tahmine göre yeter; gerçekte 9 kişilik yer eksiktir.' }
    ]}
  ]]
};
