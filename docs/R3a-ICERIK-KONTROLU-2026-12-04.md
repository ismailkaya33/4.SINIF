# R3a — Madenler ve Fosiller kontrolü

Madenler 1: 18, Madenler 2: 20, Fosiller 1: 13, Fosiller 2: 11 bağımsız görev; toplam 62. Çok parçalı eşleştirme/sıralama tek soru sayılır. Dosya adları ve gömülü kaynak görselleri korundu.

## Bilimsel ve soru düzeltmeleri

- Manto ile magma eş anlamlı sayılmıyor. Erimiş kayaç maddesini soran kısa cevap yalnız “magma” kabul ediyor; soruda artık bir katman adı aranmıyor. Mantonun tümü erimiş kayaç değildir. Kaynaklar: [USGS magma/lav ayrımı](https://www.usgs.gov/faqs/what-difference-between-magma-and-lava), [USGS mantonun durumu](https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma).
- Fosillerin Dünya'nın sayısal yaşını doğrudan hesaplatması yerine kayaç katmanlarının göreli yaşlarını ve geçmiş yaşamı araştırmaya yardımcı olması anlatılıyor. Kaynaklar: [USGS Dünya'nın yaşının belirlenmesi](https://pubs.usgs.gov/gip/geotime/age.html), [NPS fosiller ve göreli yaş](https://www.nps.gov/subjects/fossilday/faq.htm).
- Hızla örtülme ve korunma fosilleşme şansını artırır; havayla her temasın fosilleşmeyi kesin olarak engellediği öğretilmiyor. “Fosilleşemez” cevabı beklenen örneklerde kalıntının tamamen çürüyüp yok olduğu açıklandı. Her fosil taşlaşmış değildir; mineral içeren sıralama soruları belirli bir oluşum modelini anlatır. Kaynak: [NPS fosiller nasıl oluşur](https://www.nps.gov/subjects/fossils/how-fossils-form.htm).
- Bor için günlük üretim örnekleri cam, seramik ve temizlik ürünlerine bağlandı. Yakıtlarla ilgili araştırmalar olağan jet yakıtı kullanımı gibi sunulmuyor. Kaynaklar: [Eti Maden bor mineralleri](https://etimaden.gov.tr/bor-mineralleri), [cam](https://www.etimaden.gov.tr/cam), [seramik](https://www.etimaden.gov.tr/seramik).
- Madenler 2'de kullanım alanlarını sayıp madenleri sıralatacak bir veri yoktu. Keyfî 1–4 sırası, maden yatağını araştırma → çıkarma → işleme → ürünü kullanma modeliyle değiştirildi. Yakıt seçimi sorusu yalnız iki kömür türünü sorar; genel “enerjiyle ilişkili” ifadesiyle bor/bakırın da doğru olabileceği belirsizlik giderildi.
- Madenler 1'de linyit hakkında bağlamı belirsiz “çok ısı verir” çeldiricisi açıkça yanlış bir mermer iddiasıyla değiştirildi. Kum sorusunun ifadesi daraltıldı. Kısa cevaplar alt dizeyle değil, tanımlı tam yanıtlarla karşılaştırılır.

## Kayıt ve etkileşim

Ortak cevap defteri dört HTML'e gömülü; ek ağ bağımlılığı veya tam ekran bekleme uyarısı yok. Kaydedilen cevap kilitlidir. Geçilen soru yanlış kaydolur; boş soru için sahte cevap satırı oluşturulmaz. Erken bitiş raporları eski sabit tam başarı sayılarını kullanmaz.

Çözüm içeren yanlış geri bildirimi gösterilen cevap kesinleşir. Madenler 1'in eşleştirme hatasında ve Madenler 2'nin eşleştirme/sıralamasında çözüm gösterilmediği için ikinci şans korunur. Gecikmeli yanlış/ilerleme zamanlayıcıları yerine açık Sonraki düğmeleri kullanılır; eski sorunun gecikmiş işlemi yeni kaydı değiştirmez. Madenler 2'nin laboratuvarı/sıralaması tekrar puan vermez. Fosiller 2'de sıralamayı hareket ettirmek Geç düğmesini kaybettirmez.

## Kontrol kanıtları

30 senaryo: bütün 62 görevin mevcut anahtarlarla doğru çözümü; dört yeniden açılış, yanlış, geçme, boş bitirme ve yeniden oyna; iki yanlış eşleştirme, geçersiz kısa cevaplar/kayıt kilidi, yanlış sıralamayı düzeltme, tekrar puan denemesi ve sıralama sonrası geçme. Dört etkinlik gerçek portal HTML'i + sahte sunucuda 2 → 3 kayıt ve kodsuz kullanım testini geçti. 79 portal açılışı, bütün portal testleri, entegrasyon ve içerik denetimi geçti.

Bu kontroller tüm soruların bağımsız pedagojik denetimi değildir. Öğrenci adı istenen eski başlangıç alanları yerel kullanımda kalır; sonuç mesajına ad eklenmez. Gerçek öğrenci/Google tablosu denemesi T19 açık.
