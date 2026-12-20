# Ritim Adımı — uygulama raporu

- Sayfa: `Atolye/ritimadimi.html`. Tek dosyadır; dış kaynak kullanmaz.
- Tekrarlanabilir Edge testi: `tools/ritim-adimi-test.cjs`.
- Önizlemeler: `kaynak/ritim-onizleme-{1280x720,768x1024}-{learn,echo,detect,compose,tahta}.png` (10 dosya). Ekran genişlikleri bu boyutlardadır; içerik uzunsa tam sayfa görüntüsü alınır ve sayfa dikey kaydırılır.
- Yankı ve Dedektif aynı havuzları kullanır. Basamak sırasıyla **15, 65, 28, 28, 28** benzersiz kalıp içerir. Havuz bitene kadar rastgele ve tekrarsız seçilir. Son üç denemenin ikisi tam olduğunda sonraki basamak işaretlenir; tüm basamaklar elle denenebilir.
- Gecikme ayarı: önce dört tık dinlenir, sonraki dört tıkla birlikte vurulur. Basışların ses saatindeki hedeflerden farklarının ortalaması hesaplanır. Yankı basışlarından bu fark çıkarılır. Dört basış yoksa veya farklardan biri 300 ms sınırını aşarsa yeniden deneme istenir. Ayar bellektedir; kalıcı kaydedilmez.
- Zamanlama: tüm sesler `AudioContext.currentTime` üzerinden önceden planlanır; görseller aynı saati animasyon kareleriyle izler. Bölüm değişimi veya Durdur, bekleyen sesleri ve görselleri iptal eder.
- Edge headless: tüm sekmeler ve kanonlu Tahta Modu açıldı; konsol hatası yok. Zamanında sahte pointer basışları dört yeşil verdi; bir basışın atlanması bir gri verdi. Sarı/fazla geri bildirimi ve tüm havuzlardaki çeldirici süreleri de doğrulandı.
- `node tools/icerik-denetle.mjs`: **0 HATA**. Yeni dosyanın katalogda bulunmadığı uyarısı beklenir; brif gereği katalog değiştirilmedi.
- Sınırlamalar: uzun bestelerde ve küçük/yatay kısa pencerelerde dikey kaydırma gerekir. Tam ekran, tarayıcı veya gömülü pencere izinlerine bağlıdır; engellenirse sayfa içinde mesaj gösterilir. Gerçek sınıf donanımındaki ses gecikmesi ayrıca dört vuruşluk ayarla ölçülmelidir.
- Commit/push yapılmadı. Puan, sonuç mesajı veya kalıcı beste kaydı yoktur.

## Düzeltme

- ti-ti simgesinin sapları ve tek üst kirişi dolgusuz çizildi; iki nota başı ayrı okunuyor. ta-a için birleşik eller ve üç noktalı bekleme simgesi eklendi.
- Dedektif çeldiricilerinde tümü sus olan kalıplar ve yinelenen seçenekler eleniyor. Beş basamağın her birinde 20 rastgele deneme ve ayrıca tüm kalıp havuzları doğrulandı: her seferinde tam iki farklı, ses taşıyan çeldirici var.
- ta-a kendi devam hücresinin üstüne yeniden yerleştirilebiliyor; arayüz üzerinden regresyon testi geçti.
- Gecikme ayarı tamamlanınca veya geçilince kutu gizleniyor. Yankı'daki “Gecikme ayarı” düğmesi yeniden açıyor. Tahta Modunda kutu görünmüyor.
- Ezgi açıkken ses taşıyan kutulara nota renginde 7 px alt şerit ve nota seçicilerine renkli çerçeve eklendi. Nota değişiminde ikisi de güncelleniyor.
- `node tools/ritim-adimi-test.cjs` Edge headless ile geçti; konsol hatası yok. Gecikme ölçümü, doğru/eksik Yankı basışları ve yeni regresyon kontrolleri geçti. 10 önizleme yenilendi; 1280×720 Tanış ve Besteci görüntülerinde ti-ti görsel olarak kontrol edildi.
- Bu düzeltmede katalog/portal değiştirilmedi; commit/push yapılmadı.

## Düzeltme 2

- Bestecide ta-a, boş yerin veya öğrencinin koyduğu sus simgesinin üzerine uzayabiliyor. Kendi devam hücresi korunuyor; sonraki ses taşıyan simgeye veya ölçü sınırına taşmaya izin verilmiyor. Uyarı metni brifteki biçime getirildi.
- Yankı ve ayar sırasında Boşluk/Enter olayları yakalama aşamasında tek kez işleniyor; odaktaki düğmenin klavye click'i yok sayılıyor. Edge'de odak hem “Dinle ve başla” hem “VUR” üzerindeyken Boşluk ve Enter ayrı ayrı denendi: dört basış, dört yeşil; Yankı yeniden başlamadı.
- Söz ritmine iki vuruş süren “ça-ay” ve “su-u” eklendi. Tahta Modundaki her kutuya beden hareketi açıklaması eklendi. İstenen kısa dil düzeltmeleri uygulandı; 5. basamakta tempo 110'a yükseldiğinde durum satırı bilgi veriyor.
- Dedektifte yanlış cevap mesajı güncellendi. Her seçeneğin dinleme düğmesi cevaptan sonra da çalışıyor. Ses kapalıyken kalıp ve dört vuruş ışığı görsel olarak oynatılıyor; “Ses kapalı: ışıkları izle” yazıyor. Her iki görev yönü ses kapalıyken de denenebiliyor.
- `node tools/ritim-adimi-test.cjs` Edge headless ile geçti; konsol hatası yok. Önceki kontroller ve yeni sus/ta-a, klavye, sessiz Dedektif, yeniden dinleme, Tahta Modu açıklamaları ve tempo mesajı testleri geçti. 10 önizleme yenilendi.
- Katalog ve portal değiştirilmedi; commit/push yapılmadı.
