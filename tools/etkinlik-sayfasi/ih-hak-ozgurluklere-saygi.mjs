// Y.4.2.6 — doğrulanmalı
// 12. hafta: 7–11 Aralık 2026
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders:'Insanhaklari', baslik:'Hak ve Özgürlüklere Saygı',
  sayfalar:[[
    { tur:'metin', genis:true, baslik:'Herkesin hakkı değerlidir', metin:[
      'Hak, insan olarak sahip olduğumuz ve korunması gereken olanaklardır. Eğitim görmek, oyun oynamak ve dinlenmek haklarımızdandır. Özgürlük, düşüncelerimizi açıklayabilmek ve seçim yapabilmektir. Hak ve özgürlükler herkes içindir.',
      'Hakkımı kullanırken başkasının hakkını çiğnemem. Düşüncemi söylerken başkasını da dinlerim. Farklı düşüncelere, inançlara ve görüşlere saygı gösteririm. Katılmadığım bir görüşü kırıcı olmadan tartışabilirim.'
    ]},
    { tur:'tablo', genis:true, baslik:'Davranışın hangi hakkı koruyor?', yonerge:'Her durumun yanına korunan hakkı ya da özgürlüğü yaz.', basliklar:['Saygılı davranış','Korunan hak / özgürlük'], genislik:['62%','38%'], satirlar:[
      ['Konuşan arkadaşımın sözünü bitirmesini bekliyorum.','?Düşüncesini ifade etme hakkı'],
      ['Ortak oyunda isteyen herkese sırayla rol veriyoruz.','?Oyun oynama ve eşit katılma hakkı'],
      ['Birinin kapalı mektubunu açmıyorum.','?Özel hayatın gizliliği'],
      ['Farklı bir inancı anlatan kişiyi alay etmeden dinliyorum.','?İnanç özgürlüğü'],
      ['Evde biri dinlenirken televizyonun sesini azaltıyorum.','?Dinlenme hakkı']
    ]},
    { tur:'dy', genis:true, baslik:'Davranışı değerlendir', yonerge:'Saygılı davranışa D, saygısız davranışa Y yaz.', maddeler:[
      ['Kantin sırasına sonradan gelen biri sıranın sonuna geçer.',true],
      ['Bir arkadaşın farklı fikri konuşulmadan oylama bitirilir.',false],
      ['Ödünç alınan boya zamanında ve özenle geri verilir.',true],
      ['Birinin istemediği fotoğrafı grupta paylaşılır.',false],
      ['Bir çocuk oynamak yerine dinlenmeyi seçince kararına saygı duyulur.',true]
    ]},
    { tur:'sifre', genis:true, baslik:'Birlikte yaşama şifresi', yonerge:'Doğru seçeneklerin harflerini birleştir.', kelime:'SAYGI', sorular:[
      { s:'Arkadaşının silgisine ihtiyacın var. Ne yaparsın?', sec:['Önce izin isterim.','Çantasından alırım.','Kullandıktan sonra sorarım.'], d:0 },
      { s:'Oyun önerin kabul edilmedi. Hangisi uygundur?', sec:['Oyunu bozarım.','Nedenini dinler, başka öneri sunarım.','Kimseyle konuşmam.'], d:1 },
      { s:'Biri ailesinin özel bir konusunu anlatmak istemiyor. Ne yaparsın?', sec:['Israr ederim.','Başkalarına sorarım.','Anlatmama tercihine saygı duyarım.'], d:2 },
      { s:'Grup çalışmasında herkesin konuşması için ne yapılabilir?', sec:['Söz sırası belirlemek','Yalnız hızlı konuşanı dinlemek','Farklı fikirleri atlamak'], d:0 },
      { s:'Senden farklı inanan biriyle aynı gruptasın. Hangisi uygundur?', sec:['Onu değiştirmeye zorlamak','Birlikte göreve katılmasını desteklemek','Görev vermemek'], d:1 }
    ]}
  ],[
    { tur:'yaz', genis:true, baslik:'Saygılı mı? Doğrusunu yaz', yonerge:'Her olayda davranışı değerlendir; ilgili hakkı ve saygılı çözümü yaz. Kişiyi değil, davranışı değerlendir.', sorular:[
      { s:'Sınıfta bir çocuk, başka biri konuşurken heyecanla araya giriyor. Konuşan kişi düşüncesini tamamlayamıyor.', satir:3, cevap:'Araya girmek söz hakkına saygılı değildir. Söz almayı beklemek ve konuşan kişinin bitirmesine fırsat vermek gerekir.' },
      { s:'Okulda musluk sırasında bekleyenlerin önüne geçiliyor. Sıradakiler beklemeye devam ediyor.', satir:3, cevap:'Öne geçmek sıradakilerin eşit yararlanmasına saygılı değildir. Sıranın sonuna geçilir; acil bir ihtiyaç varsa durum açıklanıp izin istenir.' },
      { s:'Evde biri, kardeşinin defterindeki özel yazıları izin almadan okuyor. Bu durumu nasıl düzeltirsin?', satir:3, cevap:'İzinsiz okumak özel hayata saygılı değildir. Okumayı bırakmak, özür dilemek, öğrendiklerini paylaşmamak ve bundan sonra izin istemek uygundur.' }
    ]},
    { tur:'tablo', genis:true, baslik:'Benim hakkım nerede biter?', yonerge:'İsteği koruyan, başkasının hakkına da saygı duyan bir çözüm öner.', basliklar:['Benim isteğim ve durum','İki tarafı gözeten çözüm'], genislik:['50%','50%'], satirlar:[
      ['Bahçede top oynamak istiyorum; küçük çocuklar hemen yanımızda oturuyor.','?Güvenli ve uygun bir alana geçer, kimseye top çarpmamasına dikkat ederim.'],
      ['Müzik dinlemek istiyorum; evde biri ders çalışıyor.','?Sesi kısarım veya uygun başka bir yer ve zaman seçerim.'],
      ['Arkadaşımın fikrine katılmıyorum; ortak karar vereceğiz.','?Gerekçemi nazikçe söyler, onu dinler, adil bir karar yolu ararım.']
    ]},
    { tur:'yaz', genis:true, baslik:'Birlikte çözüm üret', sorular:[
      { s:'Bir grup teneffüste hep aynı kişilere oyun görevi veriyor. Kenarda bekleyenler de katılmak istiyor. Kimseyi suçlamadan iki adımlı bir çözüm öner.', satir:3, cevap:'Örnek: Önce katılmak isteyenleri dinleriz. Sonra görevleri ve sıraları dönüşümlü paylaşırız; oyuna katılmak istemeyenin kararını da gözetiriz.' },
      { s:'Haklara saygı için bugün sınıfta ve evde yapabileceğin birer somut davranış yaz.', satir:2, cevap:'Örnek: Sınıfta ortak malzemeyi kullandıktan sonra yerine koyarım. Evde birinin odasına girmeden önce kapıyı çalıp izin beklerim.' }
    ]}
  ]]
};
