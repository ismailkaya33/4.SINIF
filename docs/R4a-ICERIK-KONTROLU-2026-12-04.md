# R4a — Aile Tarihi

- Dosya: `Sosyal/ailetarihi.html`; kimlik: `sos-aile-tarihi`; sabit 16 görev (`aile-t1`–`aile-t16`). Eşleştirme/sıralama/sınıflandırma görev başına bir kayıt sayılır.
- Ortak `tools/sonuc-defteri.js` gömülüdür; ağdan yardımcı dosya yüklenmez. Cevaplar anında kaydedilir, yeniden açılışta geri yüklenir ve kilitlenir. Çözüm açıklaması gösterilen yanlış ilk cevap kesinleşir. Geçilen yanlış, cevaplanmayan boş kalır; bitiş mesajında toplam 16'dır.
- Kayıtlı seçim/metin cevap defterine gönderilir. Çok parçalı görevlerde yarım eşleştirme veya sınıflandırma ayrı soru sayılmaz. Eşleşmiş kart yeniden seçilmez. Erken bitişte boş soruların çözümleri gösterilmez. Tek bitişte tek sonuç gönderilir; portalda yeniden oyna önceki kayıtları korur.
- Sonuç ekranındaki doğru/yanlış/boş sayıları kayıtlarla hesaplanır. Önceki koşulsuz kusursuz sonuç mesajı kaldırıldı. Öğrencinin yazdığı metin rapor HTML'ine eklenmez; ortak defter `textContent` kullanır.
- 15. soruda açıklamanın zaten kabul ettiği “nesne”, “eşya” ile birlikte doğru sayılır. Ses/video kaydı sorusunda görüşülen kişinin izni belirtilir. Kazanım kodu uydurulmadı; portal kaydında doğrulanmalı denir.
- `tools/r4a-sonuc-testi.cjs`: 11 senaryo; 16 görevin tamamı, kayıt/yeniden açılış, yanlışın kilidi, geçme, boş bitiş, yeniden oyna, yarım eşleştirme/sınıflandırma ve yanlış eşleştirme/sıralama/sınıflandırma. Depolama kapalı; gerçek öğrenci verisi kullanılmaz. 390 px taşma ve JavaScript hatası kontrol edilir.
- `tools/r4a-cevap-tarifi.mjs`: gerçek portal HTML'iyle sahte sunucuda 2 → yeniden aç → 3 cevap → yeniden aç ve kodsuz kullanım geçti.

Bu kontroller bütün soru bankasının bağımsız pedagojik denetimi veya canlı Google tablosu kayıt kanıtı değildir. Canlı yayın sonrası TEST40 ile öğretmen denemesi ayrıca gerekir.
