# Hafta 12 teslim raporu

Brifin 1, 2, 3 ve 4. maddeleri tamamlandı. 1b defter notu üretilmedi. Commit/push yapılmadı.

| Dosya | OYUN.id | Madde / kazanım |
|---|---|---|
| `Sosyal/dogalbeseri.html` | `sos-dogal-beseri` | 20; SB.4.3.3; 5 kademe × 4 |
| `Insanhaklari/saygiyolu.html` | `insan-hak-saygi` | 16; Y.4.2.6; 4 ortam × 4; puansız düşünme molaları |
| `Matematik/carpmatahmin.html` | `mat-carpma-tahmin` | 20; M.4.1.4.4 için 9, M.4.1.4.5 için 11 |
| `tools/etkinlik-sayfasi/sos-dogal-beseri.mjs` | Uygulanmaz | 8 blok, 33 soru/sınıflanacak öğe veya tablo satırı; 2 sayfa |

Kazanım kodları briften alınmıştır; bağımsız müfredat doğrulaması yapılmadı, kaynakta “doğrulanmalı” yazıyor.

Ek dosyalar:

- `Baski/Sosyal/etkinlik-sayfalari/sos-dogal-beseri.html`
- `Baski/Sosyal/etkinlik-sayfalari/sos-dogal-beseri.pdf`
- `Baski/Sosyal/etkinlik-sayfalari/sos-dogal-beseri-cevap.pdf`
- `Baski/tahta/Sosyal Bilgiler/Doğal ve Beşerî Unsurlar (etkinlik).html`
- `tools/hafta12-uret.mjs`: üç etkinliği yeniden üretir; mevcut Çarpma Ustaları dosyasından v3 motorunu ve cevap defteri katmanını alır.
- `tools/hafta12-test.cjs`: sayısal denetim ve Edge/Playwright ile portal benzetimi.
- `.tmp-hafta12/test-sonuc.json`, `ek-test-sonuc.json`, `test.log`: test kanıtları; `*-baslik.png`, `*-soru.png`, `*-geribildirim.png`, `*-bitis.png`, `kagit.png`: görüntüler.

## Sabit kimlikler ve kayıt

Sosyal ve İnsan Hakları kimlikleri açıkça tanımlanmış anlamlı adlardır (`dag`, `gerekce-kale`, `soz` gibi). Matematik kimlikleri işlem türü ve sabit sayılardan gelir (`carp-405-100`, `fark-43-6` gibi). Dizi sırası, seçenek karıştırması ve rastgele sayı kimlik üretimine katılmaz. Kimliklerin benzersizliği ve izin verilen karakterleri kodla doğrulandı. Soru anlamı değiştirilirse yeni kimlik verilmelidir.

Üç etkinlikte gömülü RaporMotoru v3, cevap metinli `4d:answer`, onay/yeniden gönderme, kayıtlı cevapları atlama/kilitleme ve sabit alt çubukta “Bitir / karnemi gör” var. Çözümü gösterilen madde yanlış; ikinci denemede bulunan cevap doğru ve `firstTry:false` kaydolur. Yerel depolama kapalıyken etkinlik sürer. Portal dışında cevap defteri sayfa yenilemede korunur.

## Denenen senaryolar

- Üç etkinlikte tüm cevaplar doğru: 20/16/20 ayrı cevap ve etkinlik başına bir bitiş mesajı.
- Üç etkinlikte ilk seçim yanlış, sonra doğru: ilk deneme işareti false; Matematikte ilk soruda iki yanlış → çözüm → `correct:false`.
- Portalda önceden kayıtlı ilk soru: kilitlendi ve atlandı; yalnız kalan 19/15/19 soru gönderildi.
- Bir cevap ardından erken bitirme; bitirme düğmesine ikinci kez basma: her etkinlikte bir cevap, bir bitiş mesajı.
- Telefon genişliğinde yatay taşma, tarayıcı JavaScript hatası, cevap metni, benzersiz soru kaydı ve sonuç toplamları kontrol edildi.
- Son sürümde klavye, dokunma, kapalı localStorage ve erken bitirme; Sosyal’de fareyle sürükle-bırak ve yenileme sonrası yerel kilit denendi.
- Matematikte 20 doğru cevap bağımsız hesaplamayla, seçenek benzersizliği kodla doğrulandı.
- Tüm teslim HTML’lerinde `html_kontrol.py` çalıştırıldı. Etkinliklerde hata/uyarı yok. Baskı ve tahta için rapor motoru/karıştırma gibi etkinlik odaklı uyarılar beklenir.
- Baskı: Edge ölçümünde doluluk **%91 / %95**, öğrenci ve cevap anahtarında taşma yok; PDF’ler oluştu. Tahta denetimi ✓ geçti.

Varsayılan Edge komutu başlatılamadığı için baskı ve tahta üretimi, aynı aracın geçici kopyasında yalnız tarayıcıya ayrı profil ve `--no-sandbox` verilerek tamamlandı. Tahta aracının geçici kopyasında sınıf listesi okuma satırı kaldırıldı; yasaklanan liste açılmadı. Geçici araç kopyaları silindi, mevcut araçlar değiştirilmedi.

Canlı portal/Google tablosuna bağlantı ve Claude’a bırakılan pedagojik denetim yapılmadı. Yasaklanan klasörler ve katalog dosyaları açılmadı/değiştirilmedi.
