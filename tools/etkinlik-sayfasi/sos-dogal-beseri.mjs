// SB.4.3.3 — kazanım kodu yıllık plandan; içerik MEB 4. sınıf. Kod doğrulanmalı.
export default {
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Sosyal', baslik: 'Doğal ve Beşerî Unsurlar',
  sayfalar: [[
    {tur:'bosluk',genis:true,baslik:'Oluşumunu düşün',kutu:['doğal','beşerî','insan','oluşumuna'],maddeler:[
      'Kendiliğinden oluşan çevre unsurlarına [doğal] unsur denir.',
      'İnsanların yaptığı ya da düzenlediği unsurlara [beşerî] unsur denir.',
      'Bir unsurun sınıfını belirlerken güzelliğine değil [oluşumuna] bakarız.',
      'Bir alanın düzenlenmesinde [insan] emeği varsa beşerî unsur olabilir.'
    ]},
    {tur:'siniflandir',genis:true,baslik:'Çevre sepetleri',gruplar:[{ad:'Doğal',uyeler:['deniz','vadi','şelale','ada','kaya']},{ad:'Beşerî',uyeler:['fabrika','stadyum','tünel','liman','buğday tarlası']}]},
    {tur:'tablo',genis:true,baslik:'İpuçlarını kullan',basliklar:['Gözlem','Doğal / Beşerî','Gerekçe'],satirYuk:'11mm',satirlar:[
      ['Dalgaların aşındırdığı kıyı','[Doğal]','?Doğal süreçlerle oluşmuştur.'],
      ['Sebze yetiştirmek için kurulmuş sera','[Beşerî]','?İnsanlar kurmuştur.'],
      ['Yağmur sularının açtığı yarıntı','[Doğal]','?Su aşındırmasıyla oluşmuştur.'],
      ['Taşlar dizilerek örülmüş duvar','[Beşerî]','?Taşı insanlar işlemiş ve düzenlemiştir.']
    ]},
    {tur:'yaz',genis:true,baslik:'Hata dedektifi',sorular:[
      {s:'Bir gezgin “Saray çok eski; öyleyse doğal unsurdur.” diyor. Hatasını bul, doğru sınıfı ve gerekçesini yaz.',satir:3,cevap:'Eskilik ölçüt değildir. Saray insan yapımı olduğu için beşerîdir.'},
      {s:'“Ağaçlar canlıdır. Bu yüzden insanların ağaç dikerek kurduğu meyvelik doğaldır.” sözünü düzelt.',satir:3,cevap:'Canlılık tek başına ölçüt değildir. Meyvelik insanlarca düzenlendiği için beşerîdir.'}
    ]}
  ],[
    {tur:'metin',genis:true,baslik:'Dere boyunca gezi',metin:['Bir grup çocuk, kendiliğinden oluşmuş bir derenin kıyısından yürüdü. Kıyıda sazlar kendiliğinden büyüyordu. Biraz ileride insanların kurduğu bir su değirmeni, diktiği bir kavaklık ve yaptığı taş yol vardı. Yürüyüşün sonunda doğal bir kayalık gördüler.']},
    {tur:'tablo',genis:true,baslik:'Metinden kanıt topla',basliklar:['Unsur','Sınıfı','Metindeki kanıt'],satirYuk:'11mm',satirlar:[
      ['Dere','[Doğal]','?Kendiliğinden oluşmuş.'],['Sazlar','[Doğal]','?Kendiliğinden büyümüş.'],['Değirmen','[Beşerî]','?İnsanlar kurmuş.'],['Kavaklık','[Beşerî]','?İnsanlar dikmiş.'],['Taş yol','[Beşerî]','?İnsanlar yapmış.'],['Kayalık','[Doğal]','?Doğal olduğu belirtilmiş.']
    ]},
    {tur:'yaz',genis:true,baslik:'Tersine düşün ve gerekçelendir',sorular:[
      {s:'Üzerinde bitkiler bulunan beşerî bir alana metinde olmayan bir örnek yaz. Neden beşerî olduğunu açıkla.',satir:3,cevap:'Örnek: İnsanlarca düzenlenen botanik bahçesi; bitkiler canlı olsa da alan düzenlenmiştir.'},
      {s:'Bir öğrenci “Suyla ilgili her unsur doğaldır.” dedi. Bu düşünceyi çürüten iki örnek yaz ve ortak nedenlerini açıkla.',satir:3,cevap:'Örnek: Sulama kanalı ve baraj. İkisini de insanlar yapar.'},
      {s:'Doğal bir dağın yamacına otel yapılınca dağ ile oteli aynı sınıfa mı koyarız? İkisini ayrı ayrı gerekçelendir.',satir:3,cevap:'Dağ doğal süreçle oluştuğu için doğal, otel insanlarca yapıldığı için beşerîdir.'}
    ]},
    {tur:'dy',genis:true,baslik:'Son kontrol',maddeler:[['Bir unsurun büyük olması onun doğal olduğunu kanıtlamaz.',true],['İnsanlarca dikilmiş bir çay bahçesi yalnızca yeşil olduğu için doğaldır.',false],['Doğal bir koyun önüne yapılan dalgakıran beşerîdir.',true],['Bir yapının yüzyıllarca ayakta kalması onu doğal unsura dönüştürür.',false]]}
  ]]
};
