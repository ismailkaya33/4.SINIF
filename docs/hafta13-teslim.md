# 13. hafta — brif B teslimi (2026-12-08)

Yerel içerik hazır; canlı sistemde denenmedi ve yayımlanmadı. Commit/push yapılmadı.

| Dosya | OYUN.id | tur | Madde / soruSayisi | Boyut (bayt) | Cevap defteri aracı |
|---|---|---|---|---:|---|
| Sosyal/havagozlem.html | sos-hava-gozlem | etkinlik | 18 / 18 | 54 124 | Aşağıdaki sınırlama |
| Matematik/carpmaproblemleri.html | mat-carpma-problemleri | etkinlik | 18 / 18 | 59 862 | Aşağıdaki sınırlama |
| Insanhaklari/birlikteyasam.html | insan-hak-birlikte | etkinlik | 12 seçim + 4 puansız yansıtma / 12 | 47 849 | Aşağıdaki sınırlama |
| Trafik/gecisustunlugu.html | trafik-gecis-ustunlugu | etkinlik | 14 / 14 | 48 362 | Aşağıdaki sınırlama |

Toplam **62 kayıtlı görev ve 4 puansız yansıtma**. Yansıtma yazıları kaydedilmez, iletiye ve sonuç toplamına girmez. Her HTML bağımsız ve çevrimdışıdır; görseller, ses ve sonuç motoru içine gömülüdür.

## Kazanım ve içerik eşleşmesi

| Kazanım | Öğrenci eylemi ve madde dağılımı | Hedeflenen yanılgılar |
|---|---|---|
| SB.4.3.4 | 5 kademe: 4 sayma/toplam, 4 karşılaştırma, 4 grafik tamamlama, 4 ölçekli dönüşüm, 2 hata bulma | Simge ile günü karıştırma, ölçeği atlama, fazla/eksik simge |
| M.4.1.4.6 | 5 kademe: 2 tek adımlı + 16 çok adımlı/tersine/hata bulma; sayı girişi ve kareli işlem alanı | İşlem işareti, onlar basamağı, elde, tersine planda fark |
| Y.4.2.7 | 4 kademe: 12 özgün senaryoda gerekçesiyle etki seçimi; sonunda 4 açık uçlu, puansız yansıtma | Katılımı sınırsız istek kabulü sanma, çoğunluk kararının diğerlerinin söz hakkını kaldırdığını sanma |
| TG.4.1.8 | 4 kademe: 4 taşıt tanıma, 3 güvenli davranış, 3 görev/uyarı ayrımı, 4 SVG kavşak/hata sahnesi | Her zaman öncelik, sıradan korna, güvensiz yol açma |

İnsan Hakları senaryoları mevcut `saygiyolu.html` olaylarını tekrar etmez; erişilebilir duyuru, katılım, karar açıklığı, ortak çalışma ve uzlaşmanın birlikte yaşama etkilerine odaklanır. Öğrenciye not veya ahlaki başarı puanı gösterilmez; kesin etkileri sorgulayan 12 görev sonuç akışına katılır.

Trafik içeriğinde görev koşulu ve güvenli yol açma esas alındı. İki acil aracın birbirine göre sırası sorulmadı. Bilgi kontrolünde [EGM açıklamaları](https://trafik.gov.tr/sss0) ve [Karayolları Trafik Yönetmeliği](https://www.kgm.gov.tr/sitecollectiondocuments/kgmdocuments/trafik/kanunyonetmelik/trafikyonetmelik.pdf) kullanıldı. Taşıt tanıma sorularındaki görselde doğru taşıtın adı yazmaz; araçlar ekipman çizimleriyle ayrılır.

## Defter notu

Yeni kaynak: `tools/sketchnote/notlar/sos-hava-olaylari.js`. Çizgili zemin, Patrick Hand ve mevcut `defter.js` yeni sayfa tarzı kullanıldı. Gözlem yöntemi, tek baskın kategoriyle kayıt kuralı, tablo → grafik örneği, ölçek, okuma, sıra sende ve hata bulma içerir.

Çıktılar:

- `Sosyal/DefterNotlari/sos-hava-olaylari.html`: bağımsız HTML, 153 051 bayt.
- `Sosyal/DefterNotlari/sos-hava-olaylari-1.png`: 1364 × 1929, 427 762 bayt.
- `Sosyal/DefterNotlari/sos-hava-olaylari-2.png`: 1364 × 1929, 472 743 bayt.
- `Baski/Sosyal/sos-hava-olaylari-defter-notu.pdf`: iki A4 sayfa, vektör PDF.
- `defter-notlari.json`: iki PNG kaydı eklendi.

Tablo ve grafik öğrencinin çizebileceği düzeyde olduğundan **0 kes-yapıştır görseli** kullanıldı. Örnek baskı brif A'dan farklıdır. Yeni matematik notu yazılmadı: mevcut `tools/sketchnote/notlar/mat-carpma.js` içindeki **7. Çarpma problemleri** bölümü çözümlü örnek, problem çözme adımları ve kontrol içeriyor. İnsan Hakları ve Trafik için brife göre not yok.

## Çalıştırılan komutlar ve sonuçlar

- `node tools/hafta13-uret.mjs`: dört HTML üretildi; her biri 500 000 bayttan küçük.
- `node tools/hafta13-test.cjs`: **32 profil geçti**. Her etkinlikte tümü doğru, iki yanlış/çözüm, kayıtlı cevap, erken bitiş, sıfır cevapla bitiş, geç gelen kayıt, alıştırma ve kapalı depolama sınandı. 390 px telefon ve 1280 px geniş ekran; taşma ve JavaScript hatası yok. Ayrıca gerçek fare sürüklemesi ve klavyeyle simge ekleme geçti. Trafik görselindeki son düzenleme sonrası `node tools/hafta13-test.cjs Trafik/gecisustunlugu.html` ile 8 trafik profili tekrar sınandı.
- `node tools/hafta13-ek-test.cjs`: **4 ek profil grubu geçti**. İkinci şansta doğru cevabın `firstTry:false` olması, ilk yanlıştan sonra gezinmeyle denemeyi sıfırlayamama, yerel yeniden açılışta kilit ve sunucudan farklı ilk kayıt döndüğünde raporun bu kaydı esas alması sınandı. Dokunma ile seçim, gerçek dokunma hareketiyle simge taşıma ve matematik işlem alanını açma/temizleme de sınandı. Test düzeneğinde önce ekran dışı hedef koordinatı ve Türkçe kodlama sorunu düzeltildi.
- Python çalışma zamanı ile `-I .claude/skills/4d-icerik-uret/scripts/html_kontrol.py Sosyal/havagozlem.html Matematik/carpmaproblemleri.html Insanhaklari/birlikteyasam.html Trafik/gecisustunlugu.html`: **4 dosyada hata yok**, çıkış 0. Komutta kullanılan Python: `C:/Users/ismai/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe`.
- `node tools/sketchnote-yap.mjs tools/sketchnote/notlar/sos-hava-olaylari.js --kontrol`: Edge GPU süreci hatasıyla çıkış 1. Ortak araç değiştirilmedi.
- `node tools/hafta13-defter.mjs`: geçici araç kopyasında Edge için `--in-process-gpu`, `--disable-software-rasterizer`, `--no-sandbox` kullanıldı; **denetim ve iki sayfanın HTML/PNG/PDF üretimi geçti**, çıkış 0. PNG ölçeği dosya sınırı için 1.1; PDF vektördür. İlk görsel kontrolde gereksiz sayfa sonu kaldırıldı, üç sayfa ikiye indirildi.
- `node tools/cevap-defteri-testi.mjs`: **çıkış 1, `--tarif <test-tarifi.mjs> gerekli`**. Bu dört dosyanın hiçbiri için bu araçtan başarılı sonuç iddia edilmiyor. Aracın normal akışı portal kodunu okuyor ve giriş kodu kullanıyor; kullanıcının açık sınırı nedeniyle o akış çalıştırılmadı. Yukarıdaki yerel çerçeve testleri gerçek sistemin yerine geçtiği anlamına gelmez.
- `rg --files …` ve `git status --short --untracked-files=no`: komutlar PATH'te bulunamadı. Dosyalar PowerShell ile hedefli okundu. Git durumu/dalı doğrulanamadı; commit, push veya dal değişikliği komutu çalıştırılmadı.

Hesap denetimi, soru metinlerindeki sayılardan oluşturulan bağımsız beklenen değerlerle **18/18 matematik ve 18/18 grafik cevabını** doğruladı. Sabit soru kimlikleri, seçeneklerin benzersizliği, cevap metni, çift cevap kilidi, boşların bitişte yanlış sayılması, tek `4d:activity-finished` ve alıştırmada sıfır ileti ayrıca doğrulandı. Çözülen her soruda `4d:answer` vardır; boş soruya bu ileti üretilmez.

Görsel kontrol: başlık, soru, geri bildirim, bitiş ve telefon bitiş görüntüleri `tmp/hafta13/` altında. Defterin iki sayfası ve etkinlik görüntüleri açılıp incelendi. Telefon/dokunma testleri Edge emülasyonunda yapıldı; fiziksel cihaz/sınıf denemesi yapılmadı.

## Dosyalar ve sınırlar

Teslim kapsamı **16 yeni dosya, 1 güncellenen dosya** (geçici test çıktıları hariç): dört etkinlik; not kaynağı; notun HTML + iki PNG + PDF çıktısı; bu rapor; `tools/hafta13-uret.mjs`, `tools/hafta13-motor.js`, `tools/hafta13-stil.css`, `tools/hafta13-test.cjs`, `tools/hafta13-ek-test.cjs`, `tools/hafta13-defter.mjs`; güncellenen `defter-notlari.json`.

Ortak rapor motoru dosyası değiştirilmedi. Etkinliklere gömülen v3 kopyasında cevap metninin taşınması, sıfır cevapla sonuç gönderme, boşları toplamda sayma ve onaylanan ilk kaydı sonuçta esas alma için yerel uyarlamalar var. Her zaman görünen bitiş düğmesi ve sabit kimliklerle kayıt kilidi arayüzde uygulanır. Yayın/takip listesi eşleştirmesi, canlı sonuç kaydı ve brifte Claude'a bırakılan takip/yayın kontrolleri yapılmadı. Yasaklanan klasörler ve korunan katalog/haftalık şerit düzenlenmedi; kişisel veri veya anahtar kullanılmadı.
