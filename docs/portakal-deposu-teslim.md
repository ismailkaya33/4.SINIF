# Portakal Deposu teslim notu

16 soru, 4 istasyon, 8 tür. Sayısal cevaplar veri dosyasında kodla hesaplanır; 44 hesap ayrı JavaScript ortamında yeniden doğrulanır. Kazanım kodları mevcut etkinliklerdeki gibi son nokta olmadan kullanıldı; yıllık plandaki M.4.1.5.3 ve M.4.1.5.4 ile eşleşir.

## Değişen dosyalar

- tools/soru-kutusu.js: paketle ve tahmin, erişilebilir kontroller, yanlış adım geri bildirimi, hesapla ilgili hareketler; ayrılmış eşleştirme sorularının resize dinleyicileri yeni soruyu etkilemez. susHareketi:false ile süs hareketleri kapanır.
- tools/etkinlik/OKU-BENI.md: iki yeni türün alanları.
- tools/etkinlik/mat-zihinden-bolme-tahmin.mjs: yeni etkinlik verisi ve depo SVG'si.
- Matematik/zihindenbolmetahmin.html: üretilen tek dosyalı etkinlik.
- Matematik/bolmeustalari.html: ortak motorla yeniden üretildi.
- tools/portakal-cevap-tarifi.mjs: yeni iki tür ve iki eski etkinlik için kayıt/yeniden açma tarifi.
- tools/portakal-portal-fixture.mjs: git kopyasından yerel test portalı üretir; üretim portalını değiştirmez.
- tools/portakal-deposu-test.mjs: hesaplar, iki Edge profili, yanlışlar, ikinci hak, kilit, tekil kayıt, alıştırma ve ekran görüntüleri.
- docs/portakal-deposu-teslim.md: bu rapor ve cevap tablosu.
- Baski/ornekler/yeni-etkinlik/portakal-deposu-*.png: 375 ve 1280 px genişlikte 10 ekran görüntüsü (Baski git tarafından yok sayılıyor; dosyalar diskte).

Örnek etkinlik, Baski/ yazma sınırı korunarak .tmp/portakal/bolme-ornek.html hedefine yeniden üretildi. Portal, .github ve icerik-katalogu.json değiştirilmedi. Commit/push yapılmadı. Önceden var olan yerel değişiklikler korundu.

## Kontroller

PowerShell'de Playwright için: $env:NODE_PATH='C:\Users\ismai\AppData\Roaming\npm\node_modules'

~~~text
node tools/etkinlik-yap.mjs tools/etkinlik/mat-zihinden-bolme-tahmin.mjs
✓ 16 soru; paketle, grupla, eslestir, dogruyanlis, tahmin, secmeli, kisa, sayidogrusu
node tools/etkinlik-yap.mjs tools/etkinlik/mat-bolme-ornek.mjs --cikti .tmp/portakal/bolme-ornek.html
✓ 11 soru
node tools/etkinlik-yap.mjs tools/etkinlik/mat-bolme-ustalari.mjs
✓ 16 soru
node tools/portakal-portal-fixture.mjs
node tools/cevap-defteri-testi.mjs --tarif tools/portakal-cevap-tarifi.mjs --dosya .tmp/portakal/portal.html
✓ 3 etkinlik denendi, 0 başarısız.
✓ Her etkinlikte 2 kayıt → yeniden açınca 2 kilit → 1 yeni kayıt → yeniden açınca 3 kilit.
✓ Yeni etkinlikte p1 (paketle), p9 (tahmin), p3 (boy) sınandı; kodsuz açılışlar geçti.
node tools/sonuc-takip-kontrol.mjs
✓ Mevcut katalog için Kural tamam.
node tools/portakal-deposu-test.mjs
✓ 44 hesap; eski üç etkinlikle aynı soru metni yok.
✓ Edge 375/1280 px × doğru/yanılgılı: 4 tam tur, tur başına 16 tekil cevap ve 1 bitiş mesajı.
✓ 16 kayıtlı soru yeniden açılışta kilitli; yatay taşma ve JavaScript hatası yok.
✓ Az kasa: 400 portakal taşar; fazla kasa: 6 boş kasa; yanlış yuvarlama kırmızı, doğru adımlar kilitli.
✓ İki yanlışta çözüm/yanlış kayıt; yalnız fark yanlışken ikinci hak; üç parçalı cevap biçimi.
✓ Klavye ile ± ayarı, sıfır alt sınırı, azaltılmış hareket; #alistirma mesaj göndermez.
~~~

## Bilinen sınırlar

Yeni etkinlik henüz canlı portal takip listesinde ve katalogda yok. Standart takip denetimi yalnız katalogdakileri taradığı için bu eksikliği kendisi bildirmiyor; canlı takip kurulmuş sayılmaz. Yerel test kopyasına iki geçici takip kaydı eklendi.

Kaynak portal Map oluşturduğu yarimEtkinlikler üzerinde .add çağırıyor ve mevcut Bölme Ustaları testinde de hata veriyor. Yalnız .tmp içindeki test kopyasında .set uyarlaması yapıldı. Bu nedenle yukarıdaki 3/3 portal sonucu bu açık uyarlamayla geçerlidir; üretim portalı hatası giderilmedi. Kaynak portalda değişiklik yapılması istenmediğinden kapsam dışında bırakıldı.

p5'te bir sayı 10, 100 ve 1000'e birden bölünebildiğinden yönerge en büyük böleni seçtirir. p16'da öğrenci farkı ayrıca yazar; doğru sayılması için bu da gerekir. Cevap defterinin istenen yuvarlama|tahmin|gerçek biçimi korunur; fark bu iki bölümden hesaplanabilir.

## Cevap tablosu

Tahmin sorularında değer sırası: yuvarlama / tahmin / gerçek; p16'da son değer farktır. Gruplama kutuları tam bölündüğü en büyük böleni gösterir.

| Soru | İşlem | Cevap |
|---|---|---|
| p1 | 34000 / 100 | 340 |
| p2 | 58000 / 10 | 5800 |
| p3 | 46000 / 46 | 1000 |
| p4 | 73 * 1000 | 73000 |
| p5 | 12340%100; 56780%100; 23400%1000; 67800%1000; 39000%1000; 87000%1000 | 12340 → 10’a tam bölünür (en büyük); 56780 → 10’a tam bölünür (en büyük); 23400 → 100’e tam bölünür (en büyük); 67800 → 100’e tam bölünür (en büyük); 39000 → 1000’e tam bölünür (en büyük); 87000 → 1000’e tam bölünür (en büyük) |
| p6 | 48000/100; 63000/1000; 82000/10; 96000/1000 | 480; 63; 8200; 96 |
| p7 | 45000/100; 92000/1000; 1000/100 | Y, D, Y |
| p8 | 270 * 100 | 27000 |
| p9 | Math.round(936/100)*100; 900/3; 936/3; Math.abs(300-312) | 900  /  300  /  312 |
| p10 | Math.round(2436/100)*100; 2400/6; 2436/6; Math.abs(400-406) | 2400  /  400  /  406 |
| p11 | Math.round(4350/100)*100; 4400/50; 4350/50; Math.abs(88-87) | 4400  /  88  /  87 |
| p12 | Math.round(6846/1000)*1000; 7000/7; 6846/7; Math.abs(1000-978) | 7000  /  1000  /  978 |
| p13 | 7200/100; 7200/10 | 100 yerine 10’a bölmüş; iki basamak küçültmeliydi. |
| p14 | 36000/1000; 36/9 | 36; 4 |
| p15 | Math.round(5280/100)*100; 5300/5 | 5300; 1060 |
| p16 | Math.round(3276/1000)*1000; 3000/6; 3276/6; Math.abs(500-546) | 3000  /  500  /  546  /  46 |

