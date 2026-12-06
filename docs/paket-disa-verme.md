# 9p · Portal etkinlik bağlantısı ve QR

6 Aralık 2026 · Yerel dal: `paket/disa-verme` · **Denetime hazır; yayımlanmadı.**

## Yapılanlar

- `tools/paket-uret.mjs`, portal kataloğu ve etkinlik dosyalarından §7.1 biçiminde **86 paket** üretti. Ders bazında Türkçe 24, Matematik 21, Fen Bilimleri 15, Sosyal Bilgiler 11, İnsan Hakları 7, Trafik Güvenliği 4, Oyunlar 4. Bu katalogda gizli satır yok; gizleme ve eski dosyayı kaldırma kurgu girdilerle doğrulandı.
- Katalog güncelleme işi, mevcut tetikleyicileri değişmeden `paket/` üretimini ve yeni/silinen paketlerin birlikte kaydını kapsıyor. İş akışı bu dalda tetiklenmedi.
- Öğretmen paneline **Programa etkinlik ekle** bağlantısı eklendi. Yeni sayfada ders/ünite gruplaması, arama, kopyalama ve yazdırılabilir QR var.

## Doğrulama

| Kontrol | Sonuç |
|---|---|
| `node --test tools/paket-uret.test.mjs` | 5/5; izinli alanlar, Türkiye tarihi, özete göre güncelleme, gizli/kaldırılan etkinlik, örnek kodlar, salt okunur denetim |
| `node tools/paket-uret.mjs` (ikinci tur), `node tools/paket-uret.mjs --denetle` | 86 paket; 0 yazma, 0 silme, 0 güncel olmayan dosya |
| Tüm paketlerde ayrı adres/özet taraması | 86 bağlantı ve ham HTML özeti birebir; sorgu, bölüm işareti, veri kapısı veya kimlik yok; en büyük dosya 1.168 bayt |
| Edge, 360 ve 1280 px | 86 satır / 7 ders, arama, gizli kurgu kaydının görünmemesi, gerçek pano kopyası, Escape, yatay taşma yok; dış istek ve konsol hatası 0 |
| QR ve yazdırma | Örüntüler ve Türkçe dosya adlı Atasözleri örneklerinin ekran görüntüleri iki genişlikte bağımsız çözücüyle okundu (4/4); çözüm, pano ve görüntülenen adres harfi harfine aynı. Yazdır düğmesi denendi, bir A4 PDF’de yalnız QR bölümü ve aynı adres doğrulandı. Fiziksel telefon ve yazıcı denenmedi. |
| `node tools/icerik-denetle.mjs --json` | Başlangıç ve dal: 0 hata, 10 mevcut uyarı, 24 bilgi |
| İş akışı YAML | Ayrıştırıldı; tetikleyiciler aynı, paket üretimi katalogdan sonra ve kayıttan önce |
| Yazılmayan alanlar | `kutuphane.html`, etkinlik HTML’leri, katalog ve katalog aracında fark yok. Apps Script, veri kapısı ve Sınıf Asistanı deposuna yazılmadı. |

## Seçimlerim

- Özet hesaplanırken HTML’deki CRLF ve tek CR satır sonları LF’ye çevrilir (§7.1). Böylece aynı içerik Windows ve GitHub’da aynı özeti verir; özet aynı ve önceki tarih geçerliyse güncelleme tarihi korunur. 84 LF paketi bayt düzeyinde değişmedi. Git’te zaten CRLF olan iki oyun dosyasının (Maden Kaşifi ve Toplama Oyunu) yalnız paket özetleri bir kez güncellendi; tarihleri korundu. Geçişten sonra üretim ve denetim 86 pakette 0 değişiklik gösterdi.
- Ünite yoksa paket alanı boş metin, listede “Ünitesi belirtilmeyenler”. 43 paketin eşleşen MEB 2018 kodu yok (4 oyun dahil); kod uydurulmadı.
- Türkçe harfli mevcut `Turkce/sozavcıları.html` dosyası yeniden adlandırılmadı. `yol` ve `site + yol` metni §7.1 uyarınca olduğu gibi kalır; kopya ve QR UTF‑8 olarak aynı adresi taşır. 9a'nın son uçtan uca denemesinde bu örnek de kullanılmalı. Ortak sözleşmede değişiklik yok.
- QR, [Kazuhiko Arase qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator/tree/js2.0.4) ile yerel üretilir (MIT, M düzeyi, dört modül beyaz kenar). Dağıtım dosyası `83b7e8fe3fddd3b0368dbafd6ce56995bd25e3c8` sürümünden değiştirilmeden kopyalandı; lisansı `ogretmen/vendor/` içinde. Npm bağımlılığı eklenmedi.
- Panel bağlantısı öğretmen bölümünde. Yeni statik sayfanın bilinen doğrudan adresi ise yalnız kamuya açık etkinlik bilgisi gösterir; yeni giriş, hesap veya öğrenci verisi işlemez. Yayımdan önce 9a kurulumu/gerçek portal bağlantısı denenmedi.

## Yayından sonra üç adım

1. Öğretmen panelinde **Programa etkinlik ekle**’yi aç.
2. Bir etkinlikte **QR göster**’e bas ve QR’ın ekran görüntüsünü al.
3. Görüntüyü Sınıf Asistanı’nda **Kütüphane → Portaldan ekle** alanına bırak; çıkan etkinlik adını kontrol et.
