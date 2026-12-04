# R3c — Fen kayıt ve içerik kontrolü (4 Aralık 2026)

Besin Akademisi (`fen-besin-akademisi`): 16 madde = bir bütün eşleştirme + beş boşluk + beş doğru–yanlış + beş test. Laboratuvar öğretici canlandırmadır; izlemek doğru cevap sayılmaz. Boşluk ve eşleştirmede çözüm açıklanmadan ikinci şans korunur. Doğru–yanlış ve testte açıklama gösterildiği için ilk cevap kesindir. Boş girdiyi denetlemek kayıt üretmez. Geçilen soru yanlış kaydolur. Kısmen tamamlanan eşleştirmenin parçaları ayrı soru değildir.

Ünite Değerlendirme 1 (`fen-unite-degerlendirme-1`): sabit 24 madde, portal türü `degerlendirme`; ilk cevap kesin. İki yansıtma sorusu puansız, isteğe bağlı ve cevap defterine gönderilmez. Önceki kazanım özeti ve görseller korunur. İsteğe bağlı ad yerelde kalır; metin raporda HTML olarak çalışmaz. Erken rapor boşların çözümünü açıklamaz.

İki etkinlikte sabit soru kimlikleri ve ortak gömülü cevap defteri kullanılır. Yeniden açılışta kayıtlar kilitli geri gelir. Portalda yeniden başlatmak kayıt silmez. Tam ekran bağlantı/bekleme uyarısı yoktur. Bitiş tek seferliktir; boşlar toplamdan hesaplanır.

## İçerik düzeltmeleri ve kaynaklar

- Lugol/iyot deneyi bütün karbonhidratları değil nişastayı gösterir. Laboratuvar başlıkları ve açıklamaları bu ayrımı taşır. [Boston Üniversitesi besin deneyleri](https://www.bu.edu/gk12/nishant/NutrientTesting.htm).
- İnsan vücudunun su oranı yaş ve vücut bileşimine göre değişir; sabit yüzde 70 genellemesi kaldırıldı. [USGS — The Water in You](https://www.usgs.gov/water-science-school/science/water-you-water-and-human-body).
- Sebzelerin tümünü protein kaynağı saydıran eşleştirme yerine açık örnekler kullanıldı; baklagillerin protein katkısı ile sebze grubunun çeşitliliği ayrıldı. Kişiye özgü tabak oranı önerisi yerine besin çeşitliliği anlatıldı. [USDA Food and Nutrition Service — Food Groups](https://fns-prod.azureedge.us/sites/default/files/resource-files/dmp-tg-appendixc.pdf).
- Fosiller her zaman taşlaşmış değildir; hızlı örtülme korunma olasılığını artırır. Öğle vakti Güneş'in mutlaka tam tepede olduğu söylenmez. Mevsimler eksen eğikliği ile dolanmanın birlikte etkisidir. Yaklaşık yıl süresi 365 gün 6 saat; soru gerçek dönme sayısı yerine yılın yaklaşık gün sayısını sorar. Bu düzeltmelerin NPS ve NASA kaynakları önceki [R3a](R3a-ICERIK-KONTROLU-2026-12-04.md) ve [R3b](R3b-ICERIK-KONTROLU-2026-12-04.md) notlarındadır.

## Doğrulama ve sınırlar

14 tarayıcı senaryosu: 40 maddenin tamamı, yeniden açılış, yanlış, geçme, boş bitirme, kayıt koruyan yeniden başlatma, boş denetleme/ikinci şans ve puansız yansıtma/HTML kaçışı. 390 px mobil görünüm ve JavaScript hataları denetlendi. İki gerçek portal HTML'iyle sahte sunucuda 2 → 3 kayıt/geri yükleme ve kodsuz açılış; 84 portal açılışı; bütün portal testleri ve entegrasyon geçti. İçerik denetiminde hata yok. Araçlar: `tools/r3c-sonuc-testi.cjs`, `tools/r3c-cevap-tarifi.mjs`.

Bu kontroller gerçek öğrenci hesabı veya Google tablosuna yazma denemesi değildir. T21 öğretmen denemesi açık; tüm soru bankasına bağımsız pedagojik onay verildiği iddia edilmez. Yayın ve canlı kaynak kanıtları devir notunun başında tutulur.
