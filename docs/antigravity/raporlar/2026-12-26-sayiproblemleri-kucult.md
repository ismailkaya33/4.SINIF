# AG1 — Matematik/sayiproblemleri.html gömülü görsellerini küçültme
Tarih: 2026-12-26 | Dal: antigravity/ag1-sayiproblemleri-kucult | Durum: DENETİM BEKLİYOR

## Ne yaptım
- Güncel `main` üzerinden yeni iş dalı (`antigravity/ag1-sayiproblemleri-kucult`) açtım (eski `antigravity/sayiproblemleri-kucult` dalının `main` ile ortak geçmişi kalmadığı için çakışmaması adına yeni dal kullanıldı).
- `Matematik/sayiproblemleri.html` içindeki 16 gömülü JPEG görseli (toplam 1.528,6 KB), sayfanın HTML/CSS/JS koduna, sorularına ve sonuç mesajlarına (`4d:answer`, `4d:activity-finished`) hiç dokunmadan en büyük kenar 420 piksel olacak şekilde WebP (kalite 0,74) biçimine dönüştürdüm.
- Dosya boyutu **1.582,1 KB (1.620.050 bayt) → 508,3 KB (520.526 bayt)** oldu (**%67,9 küçülme**; ≤ 600 KB kabul ölçütü karşılandı).
- Görseller dışındaki tüm HTML/CSS/JS metninin SHA-256 özeti öncesi ve sonrası birebir aynı doğrulandı (kod mantığı ve dosya adı değişmedi).
- Öncesi/sonrası örnek görselleri ve 360 px / 1280 px ekran görüntülerini gözle inceleyerek görsellerdeki sayı ve yazıların netliğini doğruladım.

## Değişen dosyalar
- `Matematik/sayiproblemleri.html`: 16 gömülü `data:image/jpeg;base64,...` görseli 420 px WebP (`data:image/webp;base64,...`) ile değiştirildi (1.582,1 KB → 508,3 KB); başka hiçbir satır değişmedi.
- `docs/antigravity/GOREVLER.md`: AG1 satırının durumu `DENETİM BEKLİYOR`, dalı `antigravity/ag1-sayiproblemleri-kucult` olarak güncellendi.
- `docs/antigravity/raporlar/2026-12-26-sayiproblemleri-kucult.md`: Bu çalışma raporu eklendi.

## Test sonuçları
- `node tools/icerik-denetle.mjs`:
  - Öncesi: `0 HATA · 11 UYARI · 41 BİLGİ`
  - Sonrası: `0 HATA · 11 UYARI · 41 BİLGİ` (yeni HATA yok)
- `py .claude/skills/4d-icerik-uret/scripts/html_kontrol.py Matematik/sayiproblemleri.html`:
  - Sonuç: `0 HATA`, 2 mevcut uyarı (karıştırma kodu, RaporMotoru — bu etkinlik cevap defteri `createResultBook` kullanıyor), 3 bilgi (`dosya boyutu 508 KB`).
- Tarayıcı testi (Chrome, 360×800 telefon ve 1280×800 akıllı tahta):
  - Konsol hatası / sayfa hatası: `0`
  - Yatay kaydırma: 360 px'te yok (`360 ≤ 360`), 1280 px'te yok (`1265 ≤ 1280`).
  - Düğmeler: Etkinlik içi düğmelerin en küçüğü `44 px` (≥ 44 px). Not: Ortak cevap defteri alt şeridindeki `Bitir / karnemi gör` düğmesi `38 px` (etkinliğin orijinal ortak kodundan geliyor; bu işte dokunulmadı).
  - Oynanabilirlik: 16 problemin 16'sı da sırayla açıldı, 16 WebP görselin tamamı eksiksiz yüklendi (`complete && naturalWidth > 0`), 1. problem gerçek doğru cevabıyla (`102375`) çözülüp `1 ⭐` alındı, problem listesi (16 madde) ve `Bitir / karnemi gör` akışı sorunsuz çalıştı.
  - Gözle netlik kontrolü: Problem 1 (şifreli kasa), Problem 8 (yakıt istasyonu `140 052 km` / `104 502 km`), Problem 11 (`2. Salon / 372 900`) ve Problem 15 (`3 451`, `3 649`, `3 502`, `3 704`) hem 360 px hem 1280 px ekran görüntülerinde net ve okunaklı.

## Yapamadıklarım / emin olmadıklarım
- Eski `antigravity/sayiproblemleri-kucult` dalı silinmedi (silme yetkisi öğretmen/Claude'da); temiz geçmiş için yeni `antigravity/ag1-sayiproblemleri-kucult` dalı açıldı.

## Öğretmenin bakması gerekenler
- İsterseniz bu dalı Claude'a denetlettikten sonra `main` dalına alabilirsiniz.
- Eski ve artık `main` ile bağlantısı kopmuş olan `antigravity/sayiproblemleri-kucult` dalı ileride temizlikte silinebilir.
