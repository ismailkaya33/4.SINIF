/**
 * 4/D ÖĞRETMEN RAPORU — YALNIZCA AYRI, ÖĞRETMENE ÖZEL SCRIPT PROJESİ.
 *
 * ÖNEMLİ: Bunu öğrencilerin erişebileceği Apps Script projesine eklemeyin.
 * Rapor ayrı Apps Script projesinde çalışır. Bu projeyi öğrencilere paylaşmayın.
 * Yalnız öğretmen hesabından /dev üzerinden önizleme yapılmalıdır.
 */
const RAPOR_KAYIT_SAYFASI_='Sayfa1';
const RAPOR_SONUC_SAYFASI_='ETKINLIK_SONUCLARI';
/* KATALOG BASLA: rapor-cevap-ayarlari — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const CEVAP_AYARLARI_={"mat-kayipsayilar":{"tur":"etkinlik","soru":0,"kaz":"M.4.1.3.4"},"mat-oruntuler":{"tur":"etkinlik","soru":0,"kaz":"SAYI_ORUNTULERI_KOD_BEKLIYOR"},"mat-dogalsayilar-degerlendirme":{"tur":"degerlendirme","soru":25,"kaz":"Doğal sayıları değerlendirme"},"mat-toplamacikarma-1":{"tur":"degerlendirme","soru":30,"kaz":"Toplama ve çıkarma problemleri 1"},"mat-toplamacikarma-2":{"tur":"degerlendirme","soru":30,"kaz":"Toplama ve çıkarma problemleri 2"},"insan-sorumluluk":{"tur":"etkinlik","soru":22,"kaz":"İnsan olma sorumluluğu"},"trafik-yaya":{"tur":"etkinlik","soru":25,"kaz":"Yaya olarak trafik kuralları"},"fen-besinlerdegerlendirme":{"tur":"degerlendirme","soru":136,"kaz":"Besinler ve Özellikleri — Ünite Değerlendirme"},"tur-ikilemeler":{"tur":"etkinlik","soru":20,"kaz":"İkilemeler"},"mat-cikarmaislemi":{"tur":"etkinlik","soru":16,"kaz":"Çıkarma işlemi"},"fen-besinkasifleri":{"tur":"etkinlik","soru":70,"kaz":"Besinler — Görev Haritası final testi"},"sos-oyunzamani":{"tur":"etkinlik","soru":18,"kaz":"SB.4.2.3 Geçmişten günümüze çocuk oyunları"},"insan-farkliyasamlar":{"tur":"etkinlik","soru":24,"kaz":"Y.4.2.3 Çocuk yaşantılarını karşılaştırma"},"mat-cikarmadatahmin":{"tur":"etkinlik","soru":13,"kaz":"M.4.1.3.3 Çıkarmada tahmin"},"mat-toplama-problemleri-sinav":{"tur":"degerlendirme","soru":15,"kaz":"M.4.1.2.4 / M.4.1.3.4 / M.4.1.2.2 Toplama ve çıkarma problemleri"},"sos-konum":{"tur":"etkinlik","soru":15,"kaz":"SB.4.3.1 Konum ile ilgili çıkarımlar"},"tur-atasozu-deyim-sinav":{"tur":"degerlendirme","soru":11,"kaz":"T.4.3.11 Deyim ve atasözleri"},"tur-cikarim-baslik":{"tur":"etkinlik","soru":13,"kaz":"T.4.3.28 Çıkarım / T.4.3.21 Başlık belirleme"},"trafik-oyunaraclari":{"tur":"etkinlik","soru":12,"kaz":"TG.4.1.6 Oyun araçlarını güvenli kullanma"},"tur-tablo-grafik":{"tur":"etkinlik","soru":18,"kaz":"T.4.3.34 Tablo, grafik ve çizelge okuma"},"tur-ozdeyisler":{"tur":"etkinlik","soru":15,"kaz":"Özdeyişler (kazanım kodu doğrulanmalı)"},"sos-gecmistebiz-sinav":{"tur":"degerlendirme","soru":16,"kaz":"SB.4.2.1 / SB.4.2.2 / SB.4.2.3 / SB.4.2.4 Geçmişte Biz"},"tur-pekistirme":{"tur":"etkinlik","soru":35,"kaz":"Pekiştirmeler (kazanım kodu doğrulanmalı)"},"tur-sozavcilar":{"tur":"etkinlik","soru":48,"kaz":"T.4.3.11 Deyim ve atasözleri"},"insan-hak-kisitlama":{"tur":"etkinlik","soru":14,"kaz":"Y.4.2.4 / Y.4.2.5 Hak kısıtlanınca duygu ve sorumluluk"},"tur-gercek-hayal":{"tur":"etkinlik","soru":13,"kaz":"T.4.3.26 Gerçek ve hayalî ögeler / T.4.3.27 Kahramanları karşılaştırma"},"tur-bilgi-kaynagi":{"tur":"etkinlik","soru":15,"kaz":"T.4.3.36 Bilgi kaynaklarının güvenilirliği"},"mat-carpma":{"tur":"etkinlik","soru":16,"kaz":"M.4.1.4.1 / M.4.1.4.2 Çarpma işlemi"},"sos-kroki":{"tur":"etkinlik","soru":16,"kaz":"SB.4.3.2 Kroki çizme"},"trafik-ulasim-araclari":{"tur":"etkinlik","soru":18,"kaz":"TG.4.1.7 Ulaşım araçlarını karşılaştırma"},"fen-alkol-sigara":{"tur":"etkinlik","soru":16,"kaz":"F.4.2.1.5 Alkol ve sigaranın zararları"},"tur-cumle-bilgisi":{"tur":"etkinlik","soru":28,"kaz":"Cümle bilgisi (kazanım kodu doğrulanmalı)"},"insan-bilincli-vatandas":{"tur":"etkinlik","soru":16,"kaz":"Hak, özgürlük ve sorumluluk (kazanım kodu doğrulanmalı)"},"mat-kisayoldan-carpma":{"tur":"etkinlik","soru":0,"kaz":"M.4.1.4.4 Kısa yoldan çarpma"},"mat-carpma-atolyesi":{"tur":"etkinlik","soru":10,"kaz":"M.4.1.4.1 Üç basamaklı ile iki basamaklı doğal sayıları çarpma"},"fen-kuvvetin-etkileri":{"tur":"etkinlik","soru":20,"kaz":"F.4.3.1.1 Kuvvetin, cisimlere hareket kazandırmasına ve cisimlerin şekillerini değiştirmesine yönelik deneyler yapar"},"fen-miknatislar":{"tur":"etkinlik","soru":16,"kaz":"F.4.3.2.1 Mıknatısı tanır ve kutupları olduğunu keşfeder / F.4.3.2.2 Mıknatısın etki ettiği maddeleri deney yaparak keşfeder / F.4.3.2.3 Mıknatısların günlük yaşamdaki kullanım alanlarına örnekler verir"},"tur-ana-fikir-duygu":{"tur":"etkinlik","soru":15,"kaz":"Ana fikir ve ana duygu (kazanım kodu doğrulanmalı)"},"sos-dogal-beseri":{"tur":"etkinlik","soru":20,"kaz":"SB.4.3.3 Doğal ve beşerî unsurları ayırt etme"},"insan-hak-saygi":{"tur":"etkinlik","soru":16,"kaz":"Y.4.2.6 Hak ve özgürlüklere saygı"},"mat-carpma-tahmin":{"tur":"etkinlik","soru":20,"kaz":"M.4.1.4.4 / M.4.1.4.5 10, 100, 1000 ile zihinden çarpma; çarpımı tahmin"},"mat-yuvarlama":{"tur":"etkinlik","soru":20,"kaz":"Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)"},"mat-yuvarlama2":{"tur":"etkinlik","soru":12,"kaz":"Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)"},"mat-toplama":{"tur":"etkinlik","soru":16,"kaz":"Doğal sayılarla toplama (kazanım kodu doğrulanmalı)"},"mat-zihinden-toplama":{"tur":"etkinlik","soru":15,"kaz":"Zihinden toplama (kazanım kodu doğrulanmalı)"},"mat-zihinden-cikarma":{"tur":"etkinlik","soru":13,"kaz":"Zihinden çıkarma (kazanım kodu doğrulanmalı)"},"mat-toplama2":{"tur":"etkinlik","soru":16,"kaz":"Doğal sayılarla toplama ve tahmin (kazanım kodu doğrulanmalı)"},"mat-oruntuler-ana":{"tur":"etkinlik","soru":20,"kaz":"Sayı örüntüleri (kazanım kodu doğrulanmalı)"},"mat-kayipsayilar-ana":{"tur":"etkinlik","soru":20,"kaz":"Çıkarmada verilmeyen sayılar (kazanım kodu doğrulanmalı)"},"mat-sayi-problemleri":{"tur":"etkinlik","soru":16,"kaz":"Doğal sayılar ve sayı problemleri (kazanım kodu doğrulanmalı)"},"mat-sayilar":{"tur":"etkinlik","soru":14,"kaz":"Doğal sayılar ve basamak değeri (kazanım kodu doğrulanmalı)"},"mat-karsilastir-sirala":{"tur":"etkinlik","soru":41,"kaz":"Sayıları karşılaştırma ve sıralama (kazanım kodu doğrulanmalı)"},"tur-es-sesli-1":{"tur":"etkinlik","soru":16,"kaz":"Eş sesli sözcükler (kazanım kodu doğrulanmalı)"},"tur-es-sesli-2":{"tur":"etkinlik","soru":18,"kaz":"Eş sesli sözcükler (kazanım kodu doğrulanmalı)"},"tur-es-zit-anlam":{"tur":"etkinlik","soru":22,"kaz":"Eş ve zıt anlamlı sözcükler (kazanım kodu doğrulanmalı)"},"tur-gercek-mecaz-terim-1":{"tur":"etkinlik","soru":18,"kaz":"Gerçek, mecaz ve terim anlam (kazanım kodu doğrulanmalı)"},"tur-gercek-mecaz-terim-2":{"tur":"etkinlik","soru":20,"kaz":"T.4.3.10"},"tur-dogrusunu-yaz":{"tur":"etkinlik","soru":120,"kaz":"Yazım kuralları (kazanım kodu doğrulanmalı)"},"tur-dil-koruyucusu":{"tur":"etkinlik","soru":20,"kaz":"Yabancı sözcüklerin Türkçe karşılıkları (kazanım kodu doğrulanmalı)"},"tur-noktalama-isaretleri":{"tur":"etkinlik","soru":16,"kaz":"T.4.4.10"},"tur-harf-hece":{"tur":"etkinlik","soru":64,"kaz":"Harf, hece ve sözlük sırası (kazanım kodu doğrulanmalı)"},"tur-metnin-konusu":{"tur":"etkinlik","soru":16,"kaz":"Metnin konusu (kazanım kodu doğrulanmalı)"},"tur-metnin-bolumleri":{"tur":"etkinlik","soru":14,"kaz":"Metnin bölümleri (kazanım kodu doğrulanmalı)"},"tur-metin-mimarlari":{"tur":"etkinlik","soru":16,"kaz":"Metnin bölümleri (kazanım kodu doğrulanmalı)"},"tur-hikaye-dedektifi":{"tur":"etkinlik","soru":16,"kaz":"Olayın gelişimini tahmin etme (kazanım kodu doğrulanmalı)"},"fen-madenler-1":{"tur":"etkinlik","soru":18,"kaz":"Madenler ve fosiller (kazanım kodu doğrulanmalı)"},"fen-madenler-2":{"tur":"etkinlik","soru":20,"kaz":"Madenler (kazanım kodu doğrulanmalı)"},"fen-fosiller-1":{"tur":"etkinlik","soru":13,"kaz":"Fosiller (kazanım kodu doğrulanmalı)"},"fen-fosiller-2":{"tur":"etkinlik","soru":11,"kaz":"Fosiller (kazanım kodu doğrulanmalı)"},"fen-dunya-hareketleri-1":{"tur":"etkinlik","soru":16,"kaz":"F.4.1.2.1 - F.4.1.2.2"},"fen-dunya-hareketleri-2":{"tur":"etkinlik","soru":16,"kaz":"F.4.1.2.1 - F.4.1.2.2"},"fen-dunya-hareketleri-3":{"tur":"etkinlik","soru":20,"kaz":"F.4.1.2.1 - F.4.1.2.2"},"fen-besin-akademisi":{"tur":"etkinlik","soru":16,"kaz":"Besin içerikleri (kazanım kodu doğrulanmalı)"},"fen-unite-degerlendirme-1":{"tur":"degerlendirme","soru":24,"kaz":"F.4.1"},"sos-aile-tarihi":{"tur":"etkinlik","soru":16,"kaz":"Aile tarihi (kazanım kodu doğrulanmalı)"},"sos-ilgi-ihtiyac-yetenek":{"tur":"etkinlik","soru":9,"kaz":"İlgi, ihtiyaç ve yetenek (kazanım kodu doğrulanmalı)"},"sos-kendini-onun-yerine-koy":{"tur":"etkinlik","soru":13,"kaz":"Empati ve farklılıklara saygı (kazanım kodu doğrulanmalı)"},"fen-kuvvet-atolyesi":{"tur":"etkinlik","soru":12,"kaz":"F.4.3.1.1 Kuvvetin hareket ve şekil üzerindeki etkileri"},"fen-miknatis-atolyesi":{"tur":"etkinlik","soru":12,"kaz":"F.4.3.2.1 Mıknatısı tanır ve kutupları olduğunu keşfeder / F.4.3.2.2 Mıknatısın etki ettiği maddeleri deney yaparak keşfeder"},"fen-madde-atolyesi":{"tur":"etkinlik","soru":10,"kaz":"F.4.4.1.1 Maddeyi niteleyen temel özellikler / F.4.4.2.1 Kütle ve hacmi ölçerek karşılaştırma / F.4.4.2.2 Ölçülebilir özelliklerle maddeyi tanımlama"},"sos-hava-gozlem":{"tur":"etkinlik","soru":18,"kaz":"SB.4.3.4 Çevresinde meydana gelen hava olaylarını gözlemleyerek bulgularını resimli grafiklere aktarır"},"mat-carpma-problemleri":{"tur":"etkinlik","soru":18,"kaz":"M.4.1.4.6 Doğal sayılarla çarpma işlemini gerektiren problemleri çözer"},"insan-hak-birlikte":{"tur":"etkinlik","soru":12,"kaz":"Y.4.2.7 Hak ve özgürlüklerin kullanılmasının birlikte yaşama kültürüne etkisini değerlendirir"},"trafik-gecis-ustunlugu":{"tur":"etkinlik","soru":14,"kaz":"TG.4.1.8 Trafikte geçiş üstünlüğü olan taşıtları tanır"},"tr-karsilastirma-cumleleri":{"tur":"etkinlik","soru":16,"kaz":"Karşılaştırma cümleleri (kazanım kodu doğrulanmalı)"},"mat-bolme-ustalari":{"tur":"etkinlik","soru":16,"kaz":"M.4.1.5.2 En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler; M.4.1.5.1 Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler"},"mat-bolme-atolyesi":{"tur":"etkinlik","soru":10,"kaz":"M.4.1.5.2 En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler; M.4.1.5.1 Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler"},"sos-yer-sekilleri-nufus":{"tur":"etkinlik","soru":16,"kaz":"SB.4.3.5 Yaşadığı yer ve çevresindeki yer şekilleri ve nüfus özellikleri hakkında çıkarımlarda bulunur"},"sos-afet-hazirlik":{"tur":"etkinlik","soru":16,"kaz":"SB.4.3.6 Doğal afetlere yönelik gerekli hazırlıkları yapar"},"sos-yeryuzu-maketi":{"tur":"etkinlik","soru":16,"kaz":"SB.4.3.5 Yaşadığı yer ve çevresindeki yer şekilleri ve nüfus özellikleri hakkında çıkarımlarda bulunur"},"trafik-meslek-kurum":{"tur":"etkinlik","soru":16,"kaz":"TG.4.1.9 Trafikle ilgili meslekleri ve kurumları araştırır."},"insan-hak-farklilik-saygi":{"tur":"etkinlik","soru":16,"kaz":"Y.4.3.1 İnsanların farklılıklarına saygı gösterir."},"tr-benzetme-orneklendirme":{"tur":"etkinlik","soru":16,"kaz":"Metni anlamlandırma, ifadeler arası ilişki kurma, yazılı anlatımda düşünceyi geliştirme (kodsuz, öğretmen kararı 2026-12-19)"},"mat-unite3-degerlendirme":{"tur":"degerlendirme","soru":24,"kaz":"M.4.1.4.1–M.4.1.4.6, M.4.1.5.1–M.4.1.5.6 Çarpma ve bölme ünite değerlendirmesi"},"sos-kurtulus":{"tur":"etkinlik","soru":150,"kaz":"SB.4.2.4 Millî Mücadele kahramanlarının hayatlarından hareketle Millî Mücadele’nin önemini kavrar."},"sos-milli-kultur":{"tur":"etkinlik","soru":140,"kaz":"SB.4.2.2 Ailesi ve çevresindeki millî kültürü yansıtan ögeleri araştırarak örnekler verir."},"sos-milli-mucadele":{"tur":"etkinlik","soru":40,"kaz":"SB.4.2.4 Millî Mücadele kahramanlarının hayatlarından hareketle Millî Mücadele’nin önemini kavrar."},"insan-hak-cocuk-yetiskin":{"tur":"etkinlik","soru":16,"kaz":"Y.4.1.4 Çocuk ile yetişkin arasındaki farkları açıklar."},"insan-hak-ozgurluk-sorumluluk":{"tur":"etkinlik","soru":15,"kaz":"Y.4.2.1 Hak, özgürlük ve sorumluluk arasındaki ilişkiyi fark eder."},"trafik-temel-kavramlar":{"tur":"etkinlik","soru":14,"kaz":"TG.4.1.2 Trafikle ilgili temel kavramları açıklar. (doğrulanmalı: dosyada TG.4.1.1 de geçiyor)"},"mat-zihinden-bolme-tahmin":{"tur":"etkinlik","soru":16,"kaz":"M.4.1.5.3 10, 100 ve 1000'e zihinden bölme; M.4.1.5.4 Bölme sonucunu tahmin etme"},"fen-madde-ozellikleri":{"tur":"etkinlik","soru":16,"kaz":"F.4.4.1.1 Beş duyu organını kullanarak maddeyi niteleyen temel özellikleri açıklar"},"mat-bolme-pastanesi":{"tur":"etkinlik","soru":12,"kaz":"M.4.1.5.1 Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler; M.4.1.5.2 En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler; M.4.1.5.5 Çarpma ve bölme arasındaki ilişkiyi fark eder; M.4.1.5.6 En az bir bölme işlemi gerektiren problemleri çözer"},"mat-esitlik":{"tur":"etkinlik","soru":12,"kaz":"M.4.1.5.7 Eşitlikte verilmeyen değeri belirler; M.4.1.5.8 Eşit olmayan ifadeleri eşitlemek için gereken işlemleri açıklar"},"fen-kutle-hacim":{"tur":"etkinlik","soru":12,"kaz":"F.4.4.2.1 Farklı maddelerin kütle ve hacimlerini ölçerek karşılaştırır; F.4.4.2.2 Ölçülebilir özellikleriyle maddeyi tanımlar"},"fen-miknatis-kullanim":{"tur":"etkinlik","soru":10,"kaz":"F.4.3.2.3 Mıknatısların günlük yaşamdaki kullanım alanlarına örnekler verir; F.4.3.2.4 Yeni kullanım alanları konusunda fikirlerini açıklar"},"fen-gece-gunduz-3d":{"tur":"etkinlik","soru":25,"kaz":"F.4.1.2.1 Dünya'nın dönme ve dolanma hareketleri arasındaki farkı açıklar / F.4.1.2.2 Dünya'nın hareketleri sonucu gerçekleşen olayları açıklar"},"mat-bolme-problemleri":{"tur":"etkinlik","soru":12,"kaz":"M.4.1.5.5 Çarpma ve bölme arasındaki ilişkiyi fark eder; M.4.1.5.6 En az bir bölme işlemi gerektiren problemleri çözer"},"ih-adalet-esitlik":{"tur":"etkinlik","soru":10,"kaz":"Y.4.3.2 Adalet ve eşitlik kavramlarını birbiriyle ilişkili olarak açıklar"},"trafik-toplu-tasima":{"tur":"etkinlik","soru":9,"kaz":"TG.4.1.10 Trafikte toplu taşıma araçlarını kullanmanın önemini kavrar"},"sos-teknolojik-urunler":{"tur":"etkinlik","soru":11,"kaz":"SB.4.4.1 Çevresindeki teknolojik ürünleri kullanım alanlarına göre sınıflandırır"},"tr-siir-ana-duygu":{"tur":"etkinlik","soru":10,"kaz":"T.4.3.17 Metnin ana fikrini/ana duygusunu belirler."},"tr-5n1k":{"tur":"etkinlik","soru":10,"kaz":"T.4.3.18 Okuduğu metinle ilgili soruları cevaplar."},"turkiye-mersin-cografya-3b":{"tur":"etkinlik","soru":20,"kaz":"SB.4.3.5 Yaşadığı yer ve çevresindeki yer şekilleri ve nüfus özellikleri hakkında çıkarımlarda bulunur"},"sos-deprem-okulu":{"tur":"etkinlik","soru":10,"kaz":"SB.4.3.6 Doğal afetlerden korunmak için alınabilecek önlemleri açıklar."},"tr-baglaclar":{"tur":"etkinlik","soru":12,"kaz":"T.4.4.18 Yazılarında bağlaçları kuralına uygun kullanır."},"tr-olay-sirasi":{"tur":"etkinlik","soru":10,"kaz":"T.4.3 Okuduğu metindeki olayların oluş sırasını belirler (doğrulanmalı)"},"mat-kesirleri-tanima":{"tur":"etkinlik","soru":11,"kaz":"M.4.1.6 Basit, bileşik ve tam sayılı kesirleri tanır, okur, modelle gösterir (doğrulanmalı)"},"fen-maddenin-halleri":{"tur":"etkinlik","soru":10,"kaz":"F.4.4.3 Maddenin katı, sıvı ve gaz hâllerini örneklerle açıklar (doğrulanmalı)"}};
/* KATALOG BITIR: rapor-cevap-ayarlari */
const RAPOR_DERS_ICERIKLERI_ = [{"ders":"Türkçe","icerikler":[{"ad":"Ana Fikir ve Ana Duygu Dedektifi","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/anafikiranaduygu.html"},{"ad":"Dil Muhafızları","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/dilkoruyucusu.html"},{"ad":"Sözcüklerin Doğru Yazımı","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/dogrusunuyaz.html"},{"ad":"Eş Sesli Sözcükler","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/essesli.html"},{"ad":"Eş Sesli Sözcükler 2","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/essesli2.html"},{"ad":"Eş ve Zıt Anlamlılar","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/eszitanlam.html"},{"ad":"Gerçek Mecaz ve Terim Anlam","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/gercekmecazterim.html"},{"ad":"Gerçek Mecaz ve Terim Anlam 2","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/gercekmecazterim2.html"},{"ad":"Harf ve Hece Bilgisi","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/harfhece.html"},{"ad":"Hikaye Dedektifi","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/hikayededektifi.html"},{"ad":"İkileme Dedektifi","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/ikilemeler.html"},{"ad":"Metnin Konusunu Bul","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/metninkonusu.html"},{"ad":"Metnin Mimarları","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/metinmimarlari.html"},{"ad":"Metnin Bölümleri","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/metninbolumleri.html"},{"ad":"Noktalama İşaretleri","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/noktalamaisaretleri.html"},{"ad":"Pekiştirme Dedektifi 1","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/pekistirme.html"},{"ad":"Atasözleri ve Deyimler","url":"https://ismailkaya33.github.io/4.SINIF/Turkce/sozavcıları.html"}]},{"ders":"Matematik","icerikler":[{"ad":"Sayı Örüntüleri","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/oruntuler.html"},{"ad":"Sayılar","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/sayilar.html"},{"ad":"Sayıları Karşılaştırma ve Sıralama","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/sayilarikarsilastirsirala.html"},{"ad":"Sayı Problemleri Atölyesi","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/sayiproblemleri.html"},{"ad":"Toplama Yapalım","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/toplama.html"},{"ad":"Yuvarlama Macerası 1","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/yuvarlama.html"},{"ad":"Yuvarlama Macerası 2","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/yuvarlama2.html"},{"ad":"Zihinden Toplama Ustaları","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/zihindentoplama.html"},{"ad":"Zihinden Çıkarma Ustaları","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/zihindencikarma.html"},{"ad":"Çıkarma Dedektifleri","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/cikarmaislemi.html"},{"ad":"Çıkarma İşleminde Verilmeyen Sayılar","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/kayipsayilar.html"},{"ad":"Doğal Sayılar Ünite Değerlendirme","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/dogalsayilardegerlendirme.html"},{"ad":"Toplama ve Çıkarma Problemleri 1","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/toplamacikarmaproblem1.html"},{"ad":"Toplama ve Çıkarma Problemleri 2","url":"https://ismailkaya33.github.io/4.SINIF/Matematik/toplamacikarmaproblem2.html"}]},{"ders":"Fen Bilimleri","icerikler":[{"ad":"Besin Kaşifleri: Görev Haritası","url":"https://ismailkaya33.github.io/4.SINIF/Fen/besinkasifleri.html"},{"ad":"Besin Akademisi","url":"https://ismailkaya33.github.io/4.SINIF/Fen/besinakademisi.html"},{"ad":"Dünya'nın Hareketleri 1","url":"https://ismailkaya33.github.io/4.SINIF/Fen/dunyaninhareketleri2.html"},{"ad":"Dünya'nın Hareketleri 2","url":"https://ismailkaya33.github.io/4.SINIF/Fen/dunyaninhareketleri3.html"},{"ad":"Fosil Keşfi 1","url":"https://ismailkaya33.github.io/4.SINIF/Fen/fosiller.html"},{"ad":"Fosil Keşfi 2","url":"https://ismailkaya33.github.io/4.SINIF/Fen/fosiller2.html"},{"ad":"🌍 Gece, Gündüz ve Saatler (3B Simülasyon)","url":"https://ismailkaya33.github.io/4.SINIF/Fen/gecegunduz3d.html"},{"ad":"Madenler 1","url":"https://ismailkaya33.github.io/4.SINIF/Fen/madenler.html"},{"ad":"Madenler 2","url":"https://ismailkaya33.github.io/4.SINIF/Fen/madenler2.html"},{"ad":"F.4.1 Ünite Değerlendirme Testi","url":"https://ismailkaya33.github.io/4.SINIF/Fen/unitedegerlendirme1.html"},{"ad":"Besinler: Ünite Değerlendirme","url":"https://ismailkaya33.github.io/4.SINIF/Fen/besinlerdegerlendirme.html"}]},{"ders":"Sosyal Bilgiler","icerikler":[{"ad":"Aile Tarihi","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/ailetarihi.html"},{"ad":"Kendini Onun Yerine Koy","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/kendinionunyerinekoy.html"},{"ad":"Milli Kültür Öğeleri","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/millikultur.html"},{"ad":"Milli Mücadele Dönemi","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/millimucadele.html"},{"ad":"İlgi, İhtiyaç ve Yeteneklerimiz","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/ilgiihtiyacyetenek.html"},{"ad":"Geçmişten Günümüze Çocuk Oyunları","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/oyunzamani.html"},{"ad":"Kurtuluş Yolu — Tarihin İzinde","url":"https://ismailkaya33.github.io/4.SINIF/Sosyal/kurtulus.html"}]},{"ders":"İnsan Hakları","icerikler":[{"ad":"Hak Özgürlük ve Sorumluluk","url":"https://ismailkaya33.github.io/4.SINIF/Insanhaklari/hakozgurluksorumluluk.html"},{"ad":"Bilinçli Vatandaş Kasabası","url":"https://ismailkaya33.github.io/4.SINIF/Insanhaklari/hakozgurluksorumluluk2.html"},{"ad":"Yetişkinler ve Çocuklar","url":"https://ismailkaya33.github.io/4.SINIF/Insanhaklari/cocukveyetiskinfarklar.html"},{"ad":"İnsan Olma Sorumluluğu","url":"https://ismailkaya33.github.io/4.SINIF/Insanhaklari/insanolmasorumlulugu.html"}]},{"ders":"Trafik Güvenliği","icerikler":[{"ad":"Temel Kavramlar","url":"https://ismailkaya33.github.io/4.SINIF/Trafik/temelkavramlar.html"},{"ad":"Yaya Olarak Trafik Kuralları","url":"https://ismailkaya33.github.io/4.SINIF/Trafik/yayaolaraktrafikkurallarietkinligi.html"}]},{"ders":"Oyunlar","icerikler":[{"ad":"Uzaylı Toplama Macerası 2D 🚀","url":"https://ismailkaya33.github.io/4.SINIF/Oyunlar/toplamaoyun.html"},{"ad":"Maden Kâşifi 💎","url":"https://ismailkaya33.github.io/4.SINIF/Oyunlar/madenkasifi.html"},{"ad":"Çarpma Kahramanları","url":"https://ismailkaya33.github.io/4.SINIF/Oyunlar/carpmakahramanlari.html"},{"ad":"Ördek Avcısı – Çarpım Tablosu Macerası 🦆","url":"https://ismailkaya33.github.io/4.SINIF/Oyunlar/carpmaordekvurma.html"}]}];

function doGet() { return HtmlService.createHtmlOutputFromFile("OgretmenRapor").setTitle("4/D Ogretmen Raporu"); }
function ogretmenRaporVerisi() {
  const id=PropertiesService.getScriptProperties().getProperty("OZEL_TABLO_ID");
  if(!id||!/^[A-Za-z0-9_-]{20,}$/.test(id))throw Error("OZEL_TABLO_ID tanımlanmamış.");
  const ss=SpreadsheetApp.openById(id);
  if(!ss)throw Error('Rapor, özel öğrenci kayıt E-Tablosuna bağlı olmalıdır.');
  const kayit=ss.getSheetByName(RAPOR_KAYIT_SAYFASI_);
  const sonuc=ss.getSheetByName(RAPOR_SONUC_SAYFASI_);
  if(!kayit||!sonuc)throw Error('Sayfa1 veya ETKINLIK_SONUCLARI bulunamadı.');
  const pupils=kayit.getLastRow()>1
   ?kayit.getRange(2,1,kayit.getLastRow()-1,4).getDisplayValues():[];
  const roster={};
  pupils.forEach(function(r) {
    const no=String(r[0]).trim();
    if(!no||String(r[3]).trim().toUpperCase()==='TEST')return;
    roster[no]={no:no,ad:String(r[1]).trim()};
  });
  const rows=sonuc.getLastRow()>1
   ?sonuc.getRange(2,1,sonuc.getLastRow()-1,11).getValues():[];
  const results=[];
  const seen={};
  rows.forEach(function(r) {
    const no=String(r[1]).trim(),id=String(r[2]).trim(),outcome=String(r[3]).trim();
    const total=Number(r[6]),correct=Number(r[4]),wrong=Number(r[5]);
    if(!roster[no]||!id||!outcome||!Number.isSafeInteger(correct)||!Number.isSafeInteger(total)||total<1||correct<0||correct>total||!Number.isSafeInteger(wrong)||wrong<0||wrong>total||correct+wrong!==total)return;
    const key=String(r[0]).trim();
    if(!key||seen[key])return;
    seen[key]=true;
    const wrongAttempts=Number(r[7]),firstTry=Number(r[8]);
    results.push({no:no,id:id,outcome:outcome,correct:correct,total:total,
      wrongAttempts:Number.isSafeInteger(wrongAttempts)&&wrongAttempts>=0?wrongAttempts:null,
      firstTry:Number.isSafeInteger(firstTry)&&firstTry>=0&&firstTry<=total?firstTry:null,
      at:r[10] instanceof Date?r[10].getTime():0,order:results.length});
  });
  /* Cevap defteri (ETKINLIK_CEVAPLARI): soru soru kayıt. Bir öğrencinin bir etkinlikte cevap kaydı varsa
   * sonucu buradan hesaplanır (eski tek satırlık oyun sonu kaydının yerine geçer): doğru / yanlış / boş.
   * Değerlendirmede ilk cevap kesin (ilk denemede doğru değilse yanlış); etkinlikte ikinci şans geçerli,
   * çözümü gösterilen soru yanlış. Boş = etkinliğin soru sayısı − cevaplanan (soru sayısı bilinmiyorsa 0). */
  const answerSheet=ss.getSheetByName('ETKINLIK_CEVAPLARI');
  const answerRows=answerSheet&&answerSheet.getLastRow()>1?answerSheet.getRange(2,1,answerSheet.getLastRow()-1,8).getValues():[];
  const answerMap={};
  answerRows.forEach(function(r){
    const key=String(r[0]).trim(),no=String(r[1]).trim(),id=String(r[2]).trim(),q=String(r[3]).trim();
    if(!roster[no]||!CEVAP_AYARLARI_[id]||!q||key!==no+':'+id+':'+q)return;
    const k=no+'|'+id;if(!answerMap[k])answerMap[k]={no:no,id:id,q:{},at:0};
    const m=answerMap[k];if(m.q[q])return;   // ilk kayıt geçerli
    const solved=String(r[4])==='1',first=String(r[5])==='1';
    m.q[q]={solved:solved,first:first};
    const t=r[7] instanceof Date?r[7].getTime():0;if(t>m.at)m.at=t;
  });
  const answered={};
  Object.keys(answerMap).forEach(function(k){
    const m=answerMap[k],ayar=CEVAP_AYARLARI_[m.id],qs=Object.keys(m.q).map(function(x){return m.q[x]});
    const degerlendirme=ayar.tur==='degerlendirme';
    const correct=qs.filter(function(x){return degerlendirme?x.first:x.solved}).length,wrong=qs.length-correct;
    const total=Math.max(ayar.soru||0,qs.length),blank=total-qs.length;
    answered[k]=true;
    results.push({no:m.no,id:m.id,outcome:ayar.kaz||m.id,correct:correct,wrong:wrong,blank:blank,total:total,
      wrongAttempts:null,firstTry:qs.filter(function(x){return x.first}).length,at:m.at,order:results.length,defter:true});
  });
  // Cevap defteri olan öğrenci+etkinlik için eski oyun sonu kayıtları sayılmaz (aynı çalışma iki kez sayılmasın).
  for(let i=results.length-1;i>=0;i--){if(!results[i].defter&&answered[results[i].no+'|'+results[i].id])results.splice(i,1);}
  /* Eski Besinler soru kayıtları (ETKINLIK_SORU_SONUCLARI; cevap defterinden önceki biçim, 2026-11-29 kararı):
   * öğrencinin Besinler Değerlendirmesi'nde başka hiçbir sonucu yoksa (bitiş mesajı gitmemiş ya da kaybolmuş),
   * en çok soru cevapladığı denemesi sonuç sayılır: ilk cevap kesin (değerlendirme), cevapsız soru boş. */
  const questionSheet=ss.getSheetByName('ETKINLIK_SORU_SONUCLARI');
  const questionRows=questionSheet&&questionSheet.getLastRow()>1?questionSheet.getRange(2,1,questionSheet.getLastRow()-1,7).getValues():[];
  const BESIN_='fen-besinlerdegerlendirme',besinAyar=CEVAP_AYARLARI_[BESIN_]||{soru:0,kaz:BESIN_};
  const eskiDeneme={};
  questionRows.forEach(function(row){
    const no=String(row[1]).trim(),q=Number(row[4]);
    if(!roster[no]||String(row[2]).trim()!==BESIN_||!Number.isSafeInteger(q)||q<1||q>200)return;
    let ch;try{ch=JSON.parse(String(row[5]));}catch(e){return;}
    if(!Array.isArray(ch))return;
    const ilk=ch.find(function(x){return x==='correct'||x==='wrong'});if(!ilk)return;   // hiç cevaplanmamış soru = boş
    const k=no+'|'+String(row[3]).trim();if(!eskiDeneme[k])eskiDeneme[k]={no:no,q:{},at:0};
    const d=eskiDeneme[k];d.q[q]=ilk;const t=row[6] instanceof Date?row[6].getTime():0;if(t>d.at)d.at=t;
  });
  const eskiEnIyi={};
  Object.keys(eskiDeneme).forEach(function(k){const d=eskiDeneme[k],n=Object.keys(d.q).length,o=eskiEnIyi[d.no];
    if(!o||n>o.n||(n===o.n&&d.at>o.d.at))eskiEnIyi[d.no]={d:d,n:n};});
  Object.keys(eskiEnIyi).forEach(function(no){
    if(results.some(function(x){return x.no===no&&x.id===BESIN_}))return;   // gerçek sonucu varsa eski kayıt sayılmaz
    const d=eskiEnIyi[no].d,cev=Object.keys(d.q).map(function(q){return d.q[q]});
    const correct=cev.filter(function(x){return x==='correct'}).length,total=Math.max(besinAyar.soru||0,cev.length);
    results.push({no:no,id:BESIN_,outcome:besinAyar.kaz||BESIN_,correct:correct,wrong:cev.length-correct,blank:total-cev.length,total:total,
      wrongAttempts:null,firstTry:correct,at:d.at,order:results.length,defter:true,eski:true});
  });
  results.forEach(function(x,i){x.order=i;});
  /* Panel grafiği: son 14 günde her gün kaç ayrı öğrenci çalıştı (yalnız sayı; ad gitmez). */
  const gunKimler={},gunAdi=function(t){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const gunEkle=function(no,t){if(!t)return;const k=gunAdi(t);(gunKimler[k]=gunKimler[k]||{})[no]=true;};
  results.forEach(function(x){gunEkle(x.no,x.at)});
  answerRows.forEach(function(r){const no=String(r[1]).trim();if(roster[no]&&CEVAP_AYARLARI_[String(r[2]).trim()]&&r[7] instanceof Date)gunEkle(no,r[7].getTime())});
  const bugun=new Date(),gunluk=[];
  for(let i=13;i>=0;i--){const k=gunAdi(new Date(bugun.getFullYear(),bugun.getMonth(),bugun.getDate()-i,12).getTime());gunluk.push({gun:k,ogrenci:Object.keys(gunKimler[k]||{}).length});}
  // Zorlanılan etkinlikler: ilk denemede doğru oranı en düşük olan etkinlik en üstte.
  const difficultyMap={};
  results.forEach(function(x){
    if(!difficultyMap[x.id])difficultyMap[x.id]={activityId:x.id,attempts:0,participants:{},firstTry:0,firstTryTotal:0,wrongAttempts:0,wrongAttemptCount:0};
    const v=difficultyMap[x.id];v.attempts++;v.participants[x.no]=true;
    if(x.firstTry!==null){v.firstTry+=x.firstTry;v.firstTryTotal+=x.total;}
    if(x.wrongAttempts!==null){v.wrongAttempts+=x.wrongAttempts;v.wrongAttemptCount++;}
  });
  const difficulty=Object.keys(difficultyMap).map(function(k){
    const v=difficultyMap[k];
    return {activityId:v.activityId,attempts:v.attempts,participantCount:Object.keys(v.participants).length,
      firstTryRate:v.firstTryTotal?v.firstTry/v.firstTryTotal:null,
      avgWrongAttempts:v.wrongAttemptCount?v.wrongAttempts/v.wrongAttemptCount:null};
  }).sort(function(a,b){
    const ar=a.firstTryRate===null?2:a.firstTryRate,br=b.firstTryRate===null?2:b.firstTryRate;
    return ar-br||(b.avgWrongAttempts||0)-(a.avgWrongAttempts||0);
  });
  const outcomeMap={};
  results.forEach(function(x) {
    const key=x.id+'|'+x.outcome;
    if(!outcomeMap[key])outcomeMap[key]={activityId:x.id,outcome:x.outcome,attempts:0,participants:{},correct:0,total:0};
    const v=outcomeMap[key];v.attempts++;v.participants[x.no]=true;v.correct+=x.correct;v.total+=x.total;
  });
  const outcomes=Object.keys(outcomeMap).map(function(k){
    const v=outcomeMap[k];
    return {activityId:v.activityId,outcome:v.outcome,attempts:v.attempts,participantCount:Object.keys(v.participants).length,correct:v.correct,total:v.total};
  });
  const perStudent=Object.keys(roster).map(function(no){
    const mine=results.filter(function(x){return x.no===no});
    const ids=[...new Set(mine.map(function(x){return x.id}))];
    const son=mine.reduce(function(b,x){return !b||x.at>b.at?x:b},null);
    return {no:no,ad:roster[no].ad,activityCount:ids.length,attemptCount:mine.length,correct:mine.reduce((n,x)=>n+x.correct,0),total:mine.reduce((n,x)=>n+x.total,0),lastAt:son?son.at:0,lastId:son?son.id:''};
  }).sort(function(a,b){return a.ad.localeCompare(b.ad,'tr')});
  /* KATALOG BASLA: rapor-etkinlik-kimlikleri — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const allIds=["mat-kayipsayilar","mat-oruntuler","mat-dogalsayilar-degerlendirme","mat-toplamacikarma-1","mat-toplamacikarma-2","insan-sorumluluk","trafik-yaya","fen-besinlerdegerlendirme","tur-ikilemeler","mat-cikarmaislemi","fen-besinkasifleri","sos-oyunzamani","insan-farkliyasamlar","mat-cikarmadatahmin","mat-toplama-problemleri-sinav","sos-konum","tur-atasozu-deyim-sinav","tur-cikarim-baslik","trafik-oyunaraclari","tur-tablo-grafik","tur-ozdeyisler","sos-gecmistebiz-sinav","tur-pekistirme","tur-sozavcilar","insan-hak-kisitlama","tur-gercek-hayal","tur-bilgi-kaynagi","mat-carpma","sos-kroki","trafik-ulasim-araclari","fen-alkol-sigara","tur-cumle-bilgisi","insan-bilincli-vatandas","mat-kisayoldan-carpma","mat-carpma-atolyesi","fen-kuvvetin-etkileri","fen-miknatislar","tur-ana-fikir-duygu","sos-dogal-beseri","insan-hak-saygi","mat-carpma-tahmin","mat-yuvarlama","mat-yuvarlama2","mat-toplama","mat-zihinden-toplama","mat-zihinden-cikarma","mat-toplama2","mat-oruntuler-ana","mat-kayipsayilar-ana","mat-sayi-problemleri","mat-sayilar","mat-karsilastir-sirala","tur-es-sesli-1","tur-es-sesli-2","tur-es-zit-anlam","tur-gercek-mecaz-terim-1","tur-gercek-mecaz-terim-2","tur-dogrusunu-yaz","tur-dil-koruyucusu","tur-noktalama-isaretleri","tur-harf-hece","tur-metnin-konusu","tur-metnin-bolumleri","tur-metin-mimarlari","tur-hikaye-dedektifi","fen-madenler-1","fen-madenler-2","fen-fosiller-1","fen-fosiller-2","fen-dunya-hareketleri-1","fen-dunya-hareketleri-2","fen-dunya-hareketleri-3","fen-besin-akademisi","fen-unite-degerlendirme-1","sos-aile-tarihi","sos-ilgi-ihtiyac-yetenek","sos-kendini-onun-yerine-koy","fen-kuvvet-atolyesi","fen-miknatis-atolyesi","fen-madde-atolyesi","sos-hava-gozlem","mat-carpma-problemleri","insan-hak-birlikte","trafik-gecis-ustunlugu","tr-karsilastirma-cumleleri","mat-bolme-ustalari","mat-bolme-atolyesi","sos-yer-sekilleri-nufus","sos-afet-hazirlik","sos-yeryuzu-maketi","trafik-meslek-kurum","insan-hak-farklilik-saygi","tr-benzetme-orneklendirme","mat-unite3-degerlendirme","sos-kurtulus","sos-milli-kultur","sos-milli-mucadele","insan-hak-cocuk-yetiskin","insan-hak-ozgurluk-sorumluluk","trafik-temel-kavramlar","mat-zihinden-bolme-tahmin","fen-madde-ozellikleri","mat-bolme-pastanesi","mat-esitlik","fen-kutle-hacim","fen-miknatis-kullanim","fen-gece-gunduz-3d","mat-bolme-problemleri","ih-adalet-esitlik","trafik-toplu-tasima","sos-teknolojik-urunler","tr-siir-ana-duygu","tr-5n1k","turkiye-mersin-cografya-3b","sos-deprem-okulu","tr-baglaclar","tr-olay-sirasi","mat-kesirleri-tanima","fen-maddenin-halleri"]; // İzlenebilir etkinlikler
/* KATALOG BITIR: rapor-etkinlik-kimlikleri */
  results.forEach(function(x){if(allIds.indexOf(x.id)<0)allIds.push(x.id);});
  const activities=allIds.map(function(activityId){
    const attempted={};
    results.forEach(function(x){
      if(x.id===activityId){
        const current=attempted[x.no];
        if(!current || x.at>current.at || (x.at===current.at && x.order>current.order))attempted[x.no]=x;
      }
    });
    const studentStates=perStudent.map(function(st){
      const record=attempted[st.no];
      const yarim=record&&record.defter&&record.blank>0;
      return {no:st.no,ad:st.ad,status:record?(yarim?'Yarım ('+(record.total-record.blank)+'/'+record.total+' cevaplandı)':'Tamamlandı'):'Henüz sonuç yok',
        correct:record?record.correct:null,total:record?record.total:null,
        wrong:record&&record.defter?record.wrong:null,blank:record&&record.defter?record.blank:null};
    });
    return {id:activityId,completed:Object.keys(attempted).length,waiting:perStudent.length-Object.keys(attempted).length,students:studentStates};
  });
  /* KATALOG BASLA: rapor-secili-etkinlikler — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const selectedActivities=["Turkce/ikilemeler.html","Turkce/pekistirme.html","Turkce/sozavcıları.html","Matematik/cikarmaislemi.html","Fen/besinkasifleri.html","Fen/besinlerdegerlendirme.html","Sosyal/oyunzamani.html","Sosyal/kurtulus.html","Oyunlar/carpmaordekvurma.html","Matematik/dogalsayilardegerlendirme.html","Matematik/toplamacikarmaproblem1.html","Matematik/toplamacikarmaproblem2.html","Insanhaklari/insanolmasorumlulugu.html","Trafik/yayaolaraktrafikkurallarietkinligi.html","Insanhaklari/farkliyasamlar.html","Matematik/cikarmadatahmin.html","Matematik/mat-toplama-problemleri-sinav.html","Sosyal/konumkasifi.html","Turkce/tur-atasozu-deyim-sinav.html","Turkce/cikarimbaslik.html","Trafik/oyunaraclari.html","Turkce/kantindedektifi.html","Turkce/ozdeyisler.html","Sosyal/sos-gecmistebiz-sinav.html","Insanhaklari/haklarimizinpesinde.html","Turkce/gercekmihayalmi.html","Turkce/bilgidedektifi.html","Matematik/carpmaustalari.html","Sosyal/krokiatolyesi.html","Trafik/ulasimaraclari.html","Fen/sagligimibenkorurum.html","Turkce/cumlekasabasi.html","Insanhaklari/hakozgurluksorumluluk2.html","Matematik/kisayoldancarpma.html","Matematik/carpmaatolyesi.html","Fen/kuvvetparki.html","Fen/miknatislaboratuvari.html","Insanhaklari/cocukveyetiskinfarklar.html","Turkce/anafikiranaduygu.html","Sosyal/dogalbeseri.html","Insanhaklari/saygiyolu.html","Matematik/carpmatahmin.html","Matematik/yuvarlama.html","Matematik/yuvarlama2.html","Matematik/toplama.html","Matematik/zihindentoplama.html","Matematik/zihindencikarma.html","Matematik/toplama2.html","Matematik/oruntuler.html","Matematik/kayipsayilar.html","Matematik/sayiproblemleri.html","Matematik/sayilar.html","Matematik/sayilarikarsilastirsirala.html","Turkce/essesli.html","Turkce/essesli2.html","Turkce/eszitanlam.html","Turkce/gercekmecazterim.html","Turkce/gercekmecazterim2.html","Turkce/dogrusunuyaz.html","Turkce/dilkoruyucusu.html","Turkce/noktalamaisaretleri.html","Turkce/harfhece.html","Turkce/metninkonusu.html","Turkce/metninbolumleri.html","Turkce/metinmimarlari.html","Turkce/hikayededektifi.html","Fen/madenler.html","Fen/madenler2.html","Fen/fosiller.html","Fen/fosiller2.html","Fen/dunyaninhareketleri.html","Fen/dunyaninhareketleri2.html","Fen/dunyaninhareketleri3.html","Fen/besinakademisi.html","Fen/unitedegerlendirme1.html","Sosyal/ailetarihi.html","Sosyal/ilgiihtiyacyetenek.html","Sosyal/kendinionunyerinekoy.html","Fen/kuvvetatolyesi.html","Fen/miknatisatolyesi.html","Fen/maddeatolyesi.html","Sosyal/havagozlem.html","Matematik/carpmaproblemleri.html","Insanhaklari/birlikteyasam.html","Trafik/gecisustunlugu.html","Turkce/karsilastirmacumleleri.html","Matematik/bolmeustalari.html","Matematik/bolmeatolyesi.html","Sosyal/yersekillerinufus.html","Sosyal/afethazirlik.html","Sosyal/yeryuzumaketi.html","Trafik/trafikmeslekleri.html","Insanhaklari/farkliliklarasaygi.html","Turkce/benzetmeorneklendirme.html","Sosyal/millikultur.html","Sosyal/millimucadele.html","Insanhaklari/hakozgurluksorumluluk.html","Trafik/temelkavramlar.html","Matematik/zihindenbolmetahmin.html","Fen/maddeozellikleri.html","Matematik/bolme-pastanesi.html","Matematik/esitlik.html","Fen/kutlehacim.html","Fen/miknatiskullanim.html","Fen/gecegunduz3d.html","Matematik/bolmeproblemleri.html","Insanhaklari/adaletesitlik.html","Trafik/toplutasima.html","Sosyal/teknolojikurunler.html","Turkce/siiranaduygu.html","Turkce/besnbirk.html","Sosyal/cografyaatlasi.html","Sosyal/depremokulu.html","Turkce/baglaclar.html","Turkce/olaysirasi.html","Matematik/kesirleritani.html","Fen/maddeninhalleri.html"];
/* KATALOG BITIR: rapor-secili-etkinlikler */
  const completionSheet=ss.getSheetByName('ETKINLIK_TAMAMLAMA');
  const completionRows=completionSheet&&completionSheet.getLastRow()>1
    ?completionSheet.getRange(2,1,completionSheet.getLastRow()-1,4).getDisplayValues():[];
  const declarations={},tumBildirim={};
  completionRows.forEach(function(row){
   const no=String(row[0]).trim(),activity=String(row[1]).trim(),kind=String(row[3]).trim();
   // Öğrenciler tablosu için: HER içerikteki "Tamamladım" beyanı sayılır (eski 44 etkinlik dahil, 2026-11-29).
   if(roster[no]&&activity&&kind==='OGRENCI_BEYANI'){(tumBildirim[no]=tumBildirim[no]||{})[activity]=true;}
   if(!roster[no]||selectedActivities.indexOf(activity)<0||kind!=='OGRENCI_BEYANI')return;
   if(!declarations[activity])declarations[activity]={};
   declarations[activity][no]=true;
  });
  const completionActivities=selectedActivities.map(function(activityId){
   const done=declarations[activityId]||{};
   const count=Object.keys(done).length;
   return {id:activityId,completed:count,waiting:Object.keys(roster).length-count,
    students:perStudent.map(function(st){return {no:st.no,ad:st.ad,status:done[st.no]?'Tamamladım bildirildi':'Henüz bildirim yok'};})};
  });
  /* KATALOG BASLA: rapor-defter-notlari — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const notebookCatalog={
    'Turkce':[['metninbolumleri.png','Metnin Bölümleri','ISLENDI'],['gercekmecaz.png','Gerçek, Mecaz ve Terim Anlam','ISLENDI'],['ikilemeler.jpeg','İkilemeler','ISLENDI'],['pekistirme.JPG','Pekiştirme','ISLENDI'],['atasozleri.png','Atasözleri','ISLENDI'],['deyimler.png','Deyimler','ISLENDI'],['ozdeyisler.png','Özdeyişler','ISLENDI'],['tr-cumle-bilgisi-1.png','Cümle Bilgisi 1','ISLENDI'],['tr-cumle-bilgisi-2.png','Cümle Bilgisi 2','ISLENDI'],['tr-cumle-bilgisi-3.png','Cümle Bilgisi 3','ISLENDI'],['tr-cumle-bilgisi-4.png','Cümle Bilgisi 4 (İş, Hareket, Oluş, Durum)','ISLENDI'],['tr-karsilastirma-cumleleri.jpg','Karşılaştırma Cümleleri','ISLENIYOR'],['tr-benzetme-orneklendirme.jpg','Karşılaştırma, Benzetme ve Örneklendirme'],['tr-cikarim-baslik-1.png','Çıkarım Yapma'],['tr-cikarim-baslik-2.png','Başlık Bulma'],['tr-gercek-hayal-1.png','Gerçek ve Hayalî Ögeler'],['tr-gercek-hayal-2.png','Kahramanları Karşılaştırma'],['tr-bilgi-kaynagi-1.png','Bilgi Kaynağı Güvenilir mi? 1'],['tr-bilgi-kaynagi-2.png','Bilgi Kaynağı Güvenilir mi? 2'],['tr-baglaclar.png','Bağlaçlar'],['tr-siir-ana-duygu.png','Şiir ve Ana Duygu'],['tr-5n1k.png','5N 1K']],
    'Matematik':[['toplama.png','Toplama','ISLENDI'],['cikarmadefternotu.png','Çıkarma İşlemi','ISLENDI'],['cikarmadaverilmeyen.png','Çıkarma İşleminde Verilmeyenler','ISLENDI'],['zihindencikarma.png','Zihinden Çıkarma','ISLENDI'],['zihindentoplama.png','Zihinden Toplama','ISLENDI'],['toplamacikarmaproblemleri.png','Toplama ve Çıkarma Problemleri','ISLENDI'],['mat-carpma-1.png','Çarpma İşlemi 1','ISLENDI'],['mat-carpma-2.png','Çarpma İşlemi 2','ISLENDI'],['mat-carpma-3.png','Çarpma İşlemi 3','ISLENIYOR'],['mat-bolme-1.jpg','Bölme İşlemi'],['mat-bolme-2.jpg','İki Basamaklı Sayıya Bölme'],['mat-bolme-3.jpg','10, 100 ve 1000\'e Zihinden Bölme'],['mat-bolme-4.jpg','Bölmede Tahmin'],['mat-bolme-5.jpg','Bölüm Kaç Basamaklı?'],['mat-bolme-6.jpg','Bölmenin Püf Noktaları'],['mat-esitlik.png','Eşitlik']],
    'Fen':[['besinler1.png','Besinler 1','ISLENDI'],['besinler2.png','Besinler 2','ISLENDI'],['besinler3.png','Besinler 3','ISLENDI'],['besinlerintazeligi.png','Besinlerin Tazeliği','ISLENDI'],['besinlerisaklama.png','Besinleri Saklama','ISLENDI'],['dengelibeslenme.png','Dengeli Beslenme','ISLENDI'],['hareketliyasam.png','Hareketli Yaşıyorum, Sağlığımı Koruyorum ve Besin İsrafı','ISLENDI'],['fen-alkol-sigara-1.png','Sigara ve Alkolün Zararları 1','ISLENDI'],['fen-alkol-sigara-2.png','Sigara ve Alkolün Zararları 2','ISLENDI'],['fen-kuvvetin-etkileri.jpg','Kuvvetin Etkileri','ISLENDI'],['fen-miknatislar.jpg','Mıknatıslar','ISLENIYOR'],['fen-madde-1.jpg','Maddeyi Duyularımla Tanırım'],['fen-madde-2.jpg','Yüzer mi, Emer mi, Çeker mi?'],['fen-kutle-hacim.png','Kütle ve Hacim']],
    'Sosyal':[['farkliliklarimizvesaygi.png','Farklılıklara Saygı','ISLENDI'],['ailetarihi.png','Aile Tarihi','ISLENDI'],['millikultur.png','Millî Kültür','ISLENDI'],['mersinkultur.png','Mersin Kültürü','ISLENDI'],['ailemcocuk.jpg','Ailem ve Çocuk','ISLENDI'],['cocukoyun.png','Çocuk Oyunları','ISLENDI'],['millimucadele1.png','Millî Mücadele 1','ISLENDI'],['millimucadele2.png','Millî Mücadele 2','ISLENDI'],['millimucadele3.png','Millî Mücadele 3','ISLENDI'],['millimucadele4.png','Millî Mücadele 4','ISLENDI'],['millimucadele5.png','Millî Mücadele 5','ISLENDI'],['millimucadele6.png','Millî Mücadele 6','ISLENDI'],['millimucadele7.png','Millî Mücadele 7','ISLENDI'],['sos-yonler-1.png','Yönler 1','ISLENDI'],['sos-yonler-2.png','Yönler 2','ISLENDI'],['sos-kroki-1.png','Kroki 1','ISLENDI'],['sos-kroki-2.png','Kroki 2','ISLENDI'],['sos-dogal-beseri.jpg','Doğal ve Beşerî Unsurlar','ISLENDI'],['sos-hava-olaylari.jpg','Hava Olaylarını Gözlemliyorum','ISLENIYOR'],['sos-turkiye-mersin-haritalari.jpg','Türkiye ve Mersin Haritaları'],['sos-yer-sekilleri-nufus-1.jpg','Yeryüzü Şekilleri'],['sos-yer-sekilleri-nufus-2.jpg','Yer Şekilleri ve Nüfus'],['sos-afetlere-hazirlik-1.jpg','Doğal Afetleri Tanıyorum'],['sos-afetlere-hazirlik-2.jpg','Afetlere Hazırlanıyorum'],['sos-teknolojik-urunler.png','Teknolojik Ürünler']],
    'Insanhaklari':[['ih-hak-ihlali-1.png','Haklarım Kısıtlanırsa 1','ISLENDI'],['ih-hak-ihlali-2.png','Haklarım Kısıtlanırsa 2','ISLENDI']]
  };
  const notebookNames={"Turkce":"Türkçe","Matematik":"Matematik","Fen":"Fen Bilimleri","Sosyal":"Sosyal Bilgiler","Insanhaklari":"İnsan Hakları"};
/* KATALOG BITIR: rapor-defter-notlari */
  const notebookItems=[];
  Object.keys(notebookCatalog).forEach(function(dir){
    notebookCatalog[dir].forEach(function(row){notebookItems.push({id:dir+'/'+row[0],title:notebookNames[dir]+' • '+row[1],baslangic:row[2]||'ISLENMEDI'});});
  });
  const notebookSheet=ss.getSheetByName('DEFTER_TAMAMLAMA');
  const notebookRows=notebookSheet&&notebookSheet.getLastRow()>1
    ?notebookSheet.getRange(2,1,notebookSheet.getLastRow()-1,2).getDisplayValues():[];
  const notebookDone={};
  const allowedNotes={};
  notebookItems.forEach(function(note){allowedNotes[note.id]=true;});
  notebookRows.forEach(function(row){
    const no=String(row[0]).trim(),rawId=String(row[1]).trim();
    const id=rawId==='Turkce/atasozleri.jpeg'?'Turkce/atasozleri.png':rawId==='Turkce/deyimler.jpeg'?'Turkce/deyimler.png':rawId;
    if(!roster[no]||!allowedNotes[id])return;
    if(!notebookDone[id])notebookDone[id]={};
    notebookDone[id][no]=true;
  });
  perStudent.forEach(function(st){
    st.bildirimler=Object.keys(tumBildirim[st.no]||{});   // içerik yolları (öğrenci ayrıntısı için)
    st.defterler=notebookItems.filter(function(n){return notebookDone[n.id]&&notebookDone[n.id][st.no]}).map(function(n){return n.title});
    st.bildirimCount=st.bildirimler.length;st.defterCount=st.defterler.length;
  });
  const notebooks=notebookItems.map(function(note){
    const done=notebookDone[note.id]||{},finished=[],notYet=[];
    perStudent.forEach(function(st){(done[st.no]?finished:notYet).push(st.ad);});
    return {id:note.id,title:note.title,baslangic:note.baslangic,completed:finished.length,
      waiting:notYet.length,completedStudents:finished,waitingStudents:notYet};
  });
  const questionResults=[];   // questionRows yukarıda (eski Besinler kayıtları) okundu
  questionRows.forEach(function(row){
    const no=String(row[1]).trim(),activity=String(row[2]).trim(),attempt=String(row[3]).trim(),question=Number(row[4]);
    if(!roster[no]||activity!=='fen-besinlerdegerlendirme'||!/^[A-Za-z0-9_-]{12,80}$/.test(attempt)||!Number.isSafeInteger(question)||question<1||question>200)return;
    let choices;try{choices=JSON.parse(String(row[5]));}catch(e){return;}
    if(!Array.isArray(choices)||!choices.length||choices.length>20||choices.some(function(x){return !['correct','wrong','unanswered'].includes(x)}))return;
    questionResults.push({ad:roster[no].ad,attemptId:attempt.slice(-8),question:question,choices:choices,sira:questionResults.length}); // sira: tablodaki sıra = zaman sırası (son deneme için)
  });
  questionResults.sort(function(a,b){return a.ad.localeCompare(b.ad,'tr')||a.attemptId.localeCompare(b.attemptId)||a.question-b.question;});
  return {studentCount:Object.keys(roster).length,recordCount:results.length,gunluk:gunluk,
    dersIcerikleri:RAPOR_DERS_ICERIKLERI_,outcomes:outcomes,difficulty:difficulty,students:perStudent,activities:activities,
    completionActivities:completionActivities,notebooks:notebooks,questionResults:questionResults};
}
