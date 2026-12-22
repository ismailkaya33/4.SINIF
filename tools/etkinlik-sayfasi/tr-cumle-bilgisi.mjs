// Tanımlar: tools/sketchnote/notlar/tr-cumle-bilgisi.js
const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
const hatirla = (baslik, maddeler) => b('bosluk', baslik + ' — Hatırlayalım', { maddeler });
const yaz = (baslik, sorular, yonerge) => b('yaz', baslik, { yonerge, sorular: sorular.map(([s, cevap]) => ({ s, cevap, satir: 1 })) });
const tablo = (baslik, basliklar, satirlar, yonerge) => b('tablo', baslik, { basliklar, satirlar, yonerge });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Turkce', baslik: 'Cümle Bilgisi',
  sayfalar: [
    [
      hatirla('1. Cümle nedir?', [
        'Bir duygu, düşünce, istek ya da olayı tam olarak anlatan sözcük grubuna [cümle] denir.',
        'Cümle [büyük] harfle başlar; anlamı [tamamdır].',
      ]),
      b('dy', 'Anlamı tamam mı?', { yonerge: 'Tam bir cümleyse D, eksik söz grubuysa Y yaz. Sözcüklerin sırasına aldanma.', maddeler: [
        ['Elif kitap', false], ['Elif kitap okudu.', true], ['Bahçedeki kırmızı', false], ['Geldi sonunda beklediğim mektup.', true], ['Can ile Defne', false], ['Uyudu.', true],
      ] }),
      yaz('Sözcükleri sıraya koy', [
        ['elmayı / Ali / yıkadı / dikkatle', 'Ali elmayı dikkatle yıkadı.'],
        ['koydu / masaya / Elif / vazoyu / çiçekli', 'Elif çiçekli vazoyu masaya koydu.'],
        ['uçtu / kuşlar / güneye / sonbaharda', 'Kuşlar sonbaharda güneye uçtu.'],
      ], 'Bütün sözcükleri birer kez kullan; işi bildiren sözcüğü sona koy. Büyük harfi ve noktayı unutma.'),
      tablo('Yazım dedektifi', ['Hatalı yazım', 'Düzeltilmiş cümle'], [
        ['elif elmayı yıkadı', '[Elif elmayı yıkadı.]'], ['can kapıyı açtı', '[Can kapıyı açtı.]'], ['defne geldi mi.', '[Defne geldi mi?]'],
      ], 'Sözcükleri değiştirmeden büyük harfi ve son işareti düzelt.'),
      yaz('Eksik sözü cümleye dönüştür', [
        ['Emre çantasını …', 'Emre çantasını topladı.'],
        ['Zeynep bahçede …', 'Zeynep bahçede oynuyor.'],
        ['Ağaçtaki kuş …', 'Ağaçtaki kuş ötüyor.'],
      ], 'Söz gruplarını kendi seçtiğin bir sözcükle tamamla, anlamı tam bir cümle yaz.'),
    ],
    [
      hatirla('2. Olumlu ve olumsuz cümle', [
        'İş, oluş ya da durumun gerçekleştiğini veya var olduğunu bildiren cümle [olumlu] cümledir.',
        'Gerçekleşmediğini veya olmadığını bildiren cümle [olumsuz] cümledir; değil [ayrı] yazılır.',
      ]),
      tablo('Anlamı tersine çevir', ['Cümle', 'Karşıt biçimi'], [
        ['Ali kapıyı açtı.', '[Ali kapıyı açmadı.]'], ['Elif suyu içmedi.', '[Elif suyu içti.]'], ['Sepette elma var.', '[Sepette elma yok.]'], ['Kutuda kalem yok.', '[Kutuda kalem var.]'], ['Bu çanta ağır.', '[Bu çanta ağır değil.]'], ['Hava soğuk değil.', '[Hava soğuk.]'],
      ], 'Yalnızca olumluluk veya olumsuzluğu değiştir; diğer sözcükleri koru.'),
      b('bosluk', 'Olumsuzluğu sağlayanı bul', { yonerge: 'Olumsuzluk ekini kısa çizgiyle, sözcüğü olduğu gibi yaz.', maddeler: [
        'Can topu atmadı. → [-ma]', 'Defne resmi çizmedi. → [-me]', 'Dolapta süt yok. → [yok]', 'Bu elma ekşi değil. → [değil]',
      ] }),
      yaz('Bitişik yazma hatasını düzelt', [
        ['“Bu kutu boşdeğil.” cümlesini doğru yaz.', 'Bu kutu boş değil.'],
        ['“Elif üzgündeğil.” cümlesini doğru yaz.', 'Elif üzgün değil.'],
      ]),
      b('siniflandir', 'İyi haber mi, olumlu cümle mi?', { yonerge: 'Haberin sevindirici olmasına değil, gerçekleşip gerçekleşmediğine bak.', gruplar: [
        { ad: 'Olumlu', uyeler: ['Vazo kırıldı.', 'Can oyunu kaybetti.', 'Bahçede kedi var.'] },
        { ad: 'Olumsuz', uyeler: ['Vazo kırılmadı.', 'Can üzgün değil.', 'Bahçede kedi yok.'] },
      ] }),
    ],
    [
      hatirla('3. Soru cümlesi', [
        'Bir şeyi öğrenmek için sorulan cümleye [soru] cümlesi denir; sonuna [soru işareti] konur.',
        'Soru bildiren mı, mi, mu, mü kendinden önceki sözcükten [ayrı] yazılır.',
      ]),
      yaz('Cevaptan soruya ulaş', [
        ['__Elif__ kapıyı açtı. (Kim ile başla.)', 'Kim kapıyı açtı?'],
        ['Can __parka__ gitti. (Can ile başla, nereye kullan.)', 'Can nereye gitti?'],
        ['Defne __dün__ geldi. (Defne ile başla, ne zaman kullan.)', 'Defne ne zaman geldi?'],
      ], 'Altı çizili bölümün yerine belirtilen soru sözcüğünü koy; diğer sözcüklerin sırasını koru.'),
      b('eslestir', 'Hangi cevap, hangi soruya?', { yonerge: 'Soru sözcüklerini uygun cevaplarla eşleştir. Bir cevap fazla.', ciftler: [
        ['Kim?', 'Zeynep'], ['Nerede?', 'Bahçede'], ['Ne zaman?', 'Yarın'], ['Kaç?', 'Üç'], ['Nasıl?', 'Yavaşça'],
      ], fazla: ['Üşüdüğü için'] }),
      yaz('Soru yazımını onar', [
        ['“Geldinmi?” cümlesini düzelt.', 'Geldin mi?'], ['“Kitabı okudunmu?” cümlesini düzelt.', 'Kitabı okudun mu?'], ['“Kutu boşmu?” cümlesini düzelt.', 'Kutu boş mu?'],
      ]),
      b('dy', 'Soru sözcüğü seni yanıltmasın', { yonerge: '“Bu bir soru cümlesidir.” yargısı doğruysa D, yanlışsa Y yaz.', maddeler: [
        ['Nereye gittiğini bilmiyorum.', false], ['Nereye gittin?', true], ['Kimin geldiğini öğrendim.', false], ['Bu kalem senin mi?', true], ['Can neden geri döndü?', true],
      ] }),
    ],
    [
      hatirla('4. Ünlem cümlesi', [
        'Sevinç, korku, şaşkınlık ve üzüntüyü coşkuyla anlatan cümlelerin sonuna [ünlem işareti] konur.',
        'Seslenme ve [emir] bildiren cümlelerin sonuna da bu işaret konabilir.',
      ]),
      tablo('İşareti ve duyguyu bul', ['Cümle', 'Son işaret', 'Duygu / istek'], [
        ['Yaşasın, oyunu kazandık', '[!]', '[sevinç]'], ['İmdat, köpek üstüme geliyor', '[!]', '[korku]'], ['Aa, bu kadar büyük bir balon görmemiştim', '[!]', '[şaşkınlık]'], ['Ah, en sevdiğim vazom kırıldı', '[!]', '[üzüntü]'], ['Hey, Emre', '[!]', '[seslenme]'], ['Derhâl buraya gel', '[!]', '[emir]'],
      ], 'Son işareti koy. Son sütunda sevinç, korku, şaşkınlık, üzüntü, seslenme veya emir kullan; her birini bir kez yaz.'),
      yaz('Duruma uygun ünlem kur', [
        ['Arkadaşın sana sürpriz yaptı. (sevinç)', 'Ne güzel bir sürpriz!'],
        ['Kardeşin koşarken yola çıkmak üzere. (uyarı / emir)', 'Dikkat et, araba geliyor!'],
        ['Kaybolan oyuncağın bulundu. (sevinç)', 'Yaşasın, oyuncağım bulundu!'],
      ], 'Bu durumda ne söylersin? Parantezdeki duyguyu anlatan bir ünlem cümlesi yaz.'),
      tablo('Nokta, soru, ünlem', ['Cümle', 'Son işaret'], [
        ['Elif çiçekleri suladı', '[.]'], ['Çiçekleri kim suladı', '[?]'], ['Eyvah, saksı düştü', '[!]'], ['Bu saksı senin mi', '[?]'], ['Can yeni bir saksı aldı', '[.]'],
      ]),
      b('coktan', 'Duyguyu düşün', { sorular: [
        { s: '“Ne güzel bir gün!” cümlesine Can “Ne var, soru cümlesidir.” diyor. Doğru açıklama hangisi?', sec: ['İçinde “ne” geçen her cümle sorudur.', 'Bilgi istemiyor, beğenisini coşkuyla anlatıyor.', 'Her cümlenin sonuna ünlem konur.'], d: 1 },
      ] }),
    ],
    [
      hatirla('5. Kurallı ve devrik cümle', [
        'İşi, oluşu ya da durumu bildiren sözcüğe [yüklem] denir.',
        'Yüklemi sonda olan cümle [kurallı], sonda olmayan cümle [devrik] cümledir.',
      ]),
      tablo('Yüklemi bul, türünü belirle', ['Cümle', 'Yüklem', 'Kurallı / devrik'], [
        ['Elif kitabı okudu.', '[okudu]', '[kurallı]'], ['Uçtu kuşlar güneye.', '[uçtu]', '[devrik]'], ['Can kapıyı açtı.', '[açtı]', '[kurallı]'], ['Sarardı bahçedeki yapraklar.', '[sarardı]', '[devrik]'], ['Kedi kanepede uyuyor.', '[uyuyor]', '[kurallı]'], ['Geldi Defne akşam.', '[geldi]', '[devrik]'],
      ]),
      yaz('Yüklemin yerini değiştir', [
        ['“Okudum bu masalı.” → Bu ile başlayan kurallı cümle kur.', 'Bu masalı okudum.'],
        ['“Kar sessizce yağıyor.” → Yağıyor ile başlayan devrik cümle kur; diğer sözcüklerin sırasını koru.', 'Yağıyor kar sessizce.'],
        ['“Koştu Can bahçeye.” → Can ile başlayan kurallı cümle kur.', 'Can bahçeye koştu.'],
      ], 'Sözcük ekleme veya çıkarma; yalnızca sıralamayı ve gerekli büyük harfleri değiştir.'),
      b('metin', 'Dört dizelik bahçe şiiri', { metin: [
        '1. Açtı bahçede çiçekler.', '2. Arılar çiçeklere kondu.', '3. Esti ılık bir rüzgâr.', '4. Yapraklar usulca sallandı.',
      ] }),
      b('bosluk', 'Şiirin düzenini çöz', { maddeler: [
        'Şiirdeki devrik dizelerin numaraları küçükten büyüğe [1 ve 3] olur.',
        'İkinci dizedeki yüklem [kondu] sözcüğüdür.',
        'Birinci dizeyi yalnızca yüklemi sona taşıyarak kurallı yap: [Bahçede çiçekler açtı.]',
      ] }),
      b('coktan', 'Sıra değişirse anlam kaybolur mu?', { sorular: [
        { s: 'Ali, “Geldi sonunda bahar.” sözünün cümle olmadığını söylüyor. Neden yanılıyor?', sec: ['Cümleler yalnızca üç sözcüklü olur.', 'Bahar sözcüğü her zaman başta olmalıdır.', 'Anlam tamamdır; yüklem başta olduğu için cümle devriktir.'], d: 2 },
      ] }),
    ],
    [
      hatirla('6. Sebep-sonuç ve amaç-sonuç', [
        'Bir olayın neden olduğunu anlatan ilişki [sebep-sonuç] ilişkisidir.',
        'Bir işin hangi niyetle yapıldığını anlatan ilişki [amaç-sonuç] ilişkisidir.',
      ]),
      tablo('Neden oldu, ne istedi?', ['Cümle', 'İlişkinin türü'], [
        ['Çok koştuğu için yoruldu.', '[sebep-sonuç]'], ['Kitap almak için dükkâna gitti.', '[amaç-sonuç]'], ['Üşüdüğünden montunu giydi.', '[sebep-sonuç]'], ['Kuşları izlemek üzere pencereye yaklaştı.', '[amaç-sonuç]'], ['Yağmur yağdı, bu yüzden ıslandık.', '[sebep-sonuç]'], ['Erken kalkmak için saatini kurdu.', '[amaç-sonuç]'],
      ]),
      b('eslestir', 'Sebepten sonuca', { yonerge: 'Her sebebi en doğrudan sonucuyla eşleştir. Bir sonuç fazla.', ciftler: [
        ['Bardak yere düştüğü için', 'paramparça oldu.'], ['Pil bittiği için', 'el feneri söndü.'], ['Çamaşırlar güneşte kaldığı için', 'kısa sürede kurudu.'], ['Kar yolu kapattığı için', 'araçlar ilerleyemedi.'],
      ], fazla: ['çiçekleri suladı.'] }),
      yaz('Verilen türde tamamla', [
        ['Amaç-sonuç: Kitap almak için …', 'Kitap almak için kırtasiyeye gittim.'],
        ['Sebep-sonuç: Yağmur yağdığı için …', 'Yağmur yağdığı için yollar ıslandı.'],
        ['Sebep-sonuç: Çok yorulduğundan …', 'Çok yorulduğundan erkenden uyudu.'],
        ['Amaç-sonuç: … diye erken yattı.', 'Sabah yorgun olmasın diye erken yattı.'],
      ], 'Cümleleri istenen türe uygun biçimde kendin tamamla.'),
      b('coktan', 'İçin sözcüğü tek başına yetmez', { sorular: [
        { s: 'Can, “Kitap almak için para biriktirdi.” cümlesine “İçin var, sebep-sonuçtur.” dedi. “Ne istedi?” sorusuna göre doğru düzeltme hangisi?', sec: ['Kitap almak istedi; amaç-sonuçtur.', 'Para biriktirdiği için kitap eskidi; sebep-sonuçtur.', 'İçin olan her cümle sebep-sonuçtur.'], d: 0 },
        { s: '“Yağmur yağdığı için ıslandı.” cümlesi neden sebep-sonuçtur?', sec: ['Islanmayı istediği için.', 'Yağmur, gerçekleşen ıslanmanın nedenidir.', 'İçin sözcüğü ayrı yazıldığı için.'], d: 1 },
      ] }),
    ],
    [
      hatirla('7. İş, hareket, oluş, durum bildiren cümle', [
        'Önce “Neyi? Kimi?” diye sor; cevap varsa [iş] bildirir. Yoksa ikinci soruya geç.',
        '“Yer değiştiriyor ya da kıpırdıyor mu?” Evetse [hareket] bildirir; hayırsa üçüncü soruya geç.',
        '“Zamanla kendiliğinden mi değişiyor?” Evetse [oluş], hayırsa durum bildirir.',
      ]),
      tablo('Sekiz cümleyi sırayla incele', ['Cümle', 'İş / hareket / oluş / durum'], [
        ['Ali kapıyı açtı.', '[iş]'], ['Kuşlar güneye uçtu.', '[hareket]'], ['Elmalar zamanla kızardı.', '[oluş]'], ['Kedi kanepede uyuyor.', '[durum]'], ['Elif mektubu okudu.', '[iş]'], ['Can bahçeye koştu.', '[hareket]'], ['Bebek zamanla büyüdü.', '[oluş]'], ['Defne bankta oturuyor.', '[durum]'],
      ]),
      b('coktan', 'Yanılgının nedenini bul', { sorular: [
        { s: 'Can, “Kar eridi.” cümlesi için “Hareket bildirir.” diyor. Neden yanılıyor?', sec: ['Her kısa cümle durum bildirir.', 'Kar, neyi sorusuna cevap verir.', 'Kar yer değiştirmez; zamanla kendiliğinden değişir, oluş bildirir.'], d: 2 },
        { s: '“Ali kapıyı açtı.” cümlesinde Ali kıpırdasa da neden iş türünü seçeriz?', sec: ['İlk soruda “Neyi açtı?” sorusunun “Kapıyı.” cevabı vardır.', 'Her insan hareketi durumdur.', 'Kapı zamanla kendiliğinden değişmiştir.'], d: 0 },
      ] }),
      yaz('Her tür için bir cümle kur', [
        ['İş bildiren bir cümle:', 'Elif elmayı yıkadı.'],
        ['Hareket bildiren bir cümle:', 'Kuşlar güneye uçtu.'],
        ['Oluş bildiren bir cümle:', 'Yapraklar sonbaharda sarardı.'],
        ['Durum bildiren bir cümle:', 'Kedi kanepede uyuyor.'],
      ], 'Her tür için kendi cümleni yaz; sonra yüklemine 3 soruyu sırayla sorarak kontrol et.'),
    ],
  ],
};
