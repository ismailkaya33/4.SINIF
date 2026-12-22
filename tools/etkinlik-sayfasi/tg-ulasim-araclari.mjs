// TG.4.1.7 — doğrulanmalı
// 12. hafta: 7–11 Aralık 2026
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders:'Trafik', baslik:'Ulaşım Araçlarını Karşılaştıralım',
  sayfalar:[[
    { tur:'metin', genis:true, baslik:'Yolculuğa göre araç seç', metin:[
      'Otomobil ve otobüs kara yolunda; tren demir yolunda; gemi ve vapur deniz yolunda; uçak hava yolunda kullanılır. Bir yolculukta birkaç ulaşım türünden yararlanılabilir.',
      'Araçları hız, taşıdığı yolcu ve yük, maliyet, çevreye etki ve güvenlik bakımından karşılaştırırız. Yol, mesafe, hava, sefer ve doluluk seçimi etkiler. En hızlı araç her yolculukta en uygun seçenek olmayabilir.',
      'Yakıt ve enerji kullanımı ile gürültü çevreyi etkiler. Toplu taşıma, çok kişiyi birlikte taşıyarak kişi başına enerji tüketimini ve trafikteki araç sayısını azaltabilir. Güvenlik; bakımlı araç, kurallara uyma ve uygun koşullarla desteklenir.'
    ]},
    { tur:'siniflandir', genis:true, baslik:'Hangi ulaşım yolu?', yonerge:'Araçları kullandıkları yola göre gruplandır.', gruplar:[
      { ad:'Kara yolu', uyeler:['Otobüs','Kamyon','Otomobil'] },
      { ad:'Demir yolu', uyeler:['Yük treni','Yolcu treni'] },
      { ad:'Deniz yolu', uyeler:['Yük gemisi','Vapur'] },
      { ad:'Hava yolu', uyeler:['Yolcu uçağı','Kargo uçağı'] }
    ]},
    { tur:'tablo', genis:true, baslik:'Araçların güçlü yönlerini karşılaştır', yonerge:'Verilen duruma göre boş hücreye bir özellik yaz. Kesin hız ve fiyat yazman gerekmiyor.', basliklar:['Karşılaştırma durumu','Uygun araç','Gerekçe'], genislik:['43%','20%','37%'], satirlar:[
      ['Uzun mesafede acil yolculuk; iki kentte de havaalanı var.','Uçak','?Uçuş süresi genellikle kısadır; havaalanına erişim ve bekleme de hesaba katılır.'],
      ['Ray bağlantılı iki merkez arasında ağır ve çok miktarda yük.','Yük treni','?Çok yükü birlikte taşıyabilir.'],
      ['Karşı kıyıya düzenli sefer var; kara yolu çok dolanıyor.','Vapur','?Denizden doğrudan geçiş sağlayabilir.'],
      ['Aynı mahalleden aynı yere giden kalabalık grup.','Otobüs','?Birçok kişiyi birlikte taşır; ayrı otomobil ihtiyacını azaltabilir.']
    ]},
    { tur:'sifre', genis:true, baslik:'Ulaşım şifresi', yonerge:'Doğru seçeneklerin harflerini sırayla yaz.', kelime:'SEFER', sorular:[
      { s:'Hangi ikili farklı ulaşım yollarını kullanır?', sec:['Otobüs–kamyon','Tren–vapur','Gemi–vapur'], d:1 },
      { s:'Yolculuğun toplam süresine hangisi eklenmelidir?', sec:['Yalnız aracın hareket süresi','Yalnız bilet alma süresi','Durağa erişim ve bekleme de'], d:2 },
      { s:'Maliyeti karşılaştırırken hangisi uygundur?', sec:['Biletin yanında aktarma giderini de düşünmek','Her uçuşa ucuz demek','Yalnız araç rengine bakmak'], d:0 },
      { s:'Çevreye etkiyi değerlendiren soru hangisi?', sec:['Koltuk ne renk?','Ne kadar enerji kullanıyor, ne kadar gürültü çıkarıyor?','Bilet ne renk?'], d:1 },
      { s:'Güvenli seçim için hangisine bakılır?', sec:['Yalnız büyüklüğe','Yalnız hıza','Bakım, kurallar ve yol koşullarına'], d:2 }
    ]}
  ],[
    { tur:'dy', genis:true, baslik:'Genellemeleri sorgula', yonerge:'D veya Y yaz. Yanlış cümlelerin doğrusunu sonraki bölümde düşün.', maddeler:[
      ['Bir aracın yolcu ve yük kapasitesi modeline göre değişebilir.',true],
      ['Uçak her mesafede kapıdan kapıya en kısa sürede ulaştırır.',false],
      ['Toplu taşıma kullanmak trafikteki araç sayısını azaltmaya yardımcı olabilir.',true],
      ['Elektrikle çalışan bir araç çevreyi hiçbir şekilde etkilemez.',false],
      ['Deniz yolunu seçmek için limana erişim ve seferler de düşünülür.',true]
    ]},
    { tur:'yaz', genis:true, baslik:'Yanlış bilgiyi düzelt', sorular:[
      { s:'“Tren her yolculukta otobüsten ucuzdur.” sözünü neden kesin kabul edemeyiz? Karşılaştırmada bakılacak iki etken yaz.', satir:2, cevap:'Ücretler güzergâh, sefer, bilet türü ve aktarmaya göre değişir. Toplam bilet ve erişim giderleri karşılaştırılmalıdır.' }
    ]},
    { tur:'yaz', genis:true, baslik:'Duruma göre karar ver', yonerge:'Araç seçimini en az iki gerekçeyle açıkla. Uygun gerekçesi olan başka seçimler de kabul edilir.', sorular:[
      { s:'İzmir’den İstanbul’a 300 koli gidecek. Koliler bir kamyona sığıyor. Yük ertesi gün doğrudan depoya ulaşmalı; depoların ray ve liman bağlantısı yok. Hangi aracı seçersin? Deniz yolu düşünülse hangi ek işler gerekir?', satir:3, cevap:'Kamyon uygundur: koliler sığıyor ve depoya doğrudan gidebilir; aktarmayı azaltır. Deniz yolu için limana götürme, uygun sefer, yükleme ve varış limanından depoya taşıma planlanır. Süre ve maliyet karşılaştırılır.' },
      { s:'Kalabalık bir grup, düzenli otobüs hattının geçtiği bir müzeye gidecek. Her aile ayrı otomobille gitmek yerine neden otobüsü düşünebilir? Çevre ve trafik açısından açıkla.', satir:3, cevap:'Otobüs birçok kişiyi birlikte taşır. Ayrı otomobillerin sayısı ve park ihtiyacı azalabilir; yeterli dolulukta kişi başına yakıt ve enerji tüketimi düşebilir. Sefer, kapasite ve güvenli biniş planlanır.' },
      { s:'Karşı kıyıda bir yakınını ziyaret edeceksin. Vapur seferi var; fakat kuvvetli rüzgâr nedeniyle iptal duyuruldu. Kara yoluyla otobüs bağlantısı açık. Hız isteğin ile güvenliği nasıl dengelersin?', satir:3, cevap:'İptal edilen sefere binmeye çalışmam. Güncel duyuruları kontrol edip güvenli ve açık otobüs bağlantısını değerlendiririm; süre uzasa da kurallara uyarım. Gerekirse yolculuğu ertelerim.' }
    ]},
    { tur:'tablo', genis:true, baslik:'Seçimden önce son kontrol', basliklar:['Ölçüt','Soracağım soru'], satirlar:[
      ['Yolcu / yük','?Kaç kişi veya ne kadar yük taşınacak; kapasite yeterli mi?'],
      ['Maliyet','?Bilet, erişim ve aktarma ile toplam gider ne olur?'],
      ['Güvenlik','?Araç bakımlı mı; yol ve hava koşulları uygun mu?']
    ]}
  ]]
};
