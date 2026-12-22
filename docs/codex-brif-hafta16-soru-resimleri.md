# Codex brifi — 16. hafta kâğıtlarının soru resimleri (2026-12-22)

Öğretmenin yeni kâğıt tasarımı kararı: **her problem ve sorunun yanında, soruyu somutlaştıran küçük bir resim** olacak.
Bu brif, 16. haftanın iki kâğıdı için gereken 5 resmi istiyor. Kâğıtlar hazır ve basılıyor; resim gelmeyen yerde şimdilik
kesik çizgili "resim" yer tutucusu görünüyor. Resimler konuldukça yer tutucular kendiliğinden kalkar.

## Değişmez kurallar

- **Siyah-beyaz PNG çizgi resim.** Elle kodlanmış SVG sahne **yasak** (öğretmenin 2026-12-19 kararı). İstemde "SVG" geçmez.
- Arka plan beyaz ve saydam değil; çizgiler kalın ve net, fotokopide kaybolmaz. Gölge, tarama dokusu, gri doluluk yok.
- Resimde **yazı yok** (sayı, etiket, marka, ad yazılmaz). Çocuk varsa yüzü sade, okul/öğretmen/öğrenci adı geçmez.
- Kare çerçeveye sığsın (1:1), kenarlarda boşluk bırakılsın; kâğıtta 20–22 mm basılacak, o boyda okunur olmalı.
- Resim **soruyu somutlaştırır**, süs değildir: soruda geçen nesne/durum görünür.
- Dosyalar aşağıdaki tam yollara, verilen adlarla kaydedilir (klasör yoksa oluşturulur).
- **Öğretmen onayı olmadan baskıya gitmez:** bittiğinde beş resim öğretmene birlikte gösterilir.

## 1. Matematik — Çarpma ile Bölme Arasındaki İlişki

Klasör: `Baski/_Kaynaklar/Matematik/Çarpma ile Bölme Arasındaki İlişki/resim/`

| Dosya | Soru | Resimde ne var |
|---|---|---|
| `kalem-paketi.png` | 1.248 kalem 6'şarlı paketlere ayrılacak | Bir kırtasiye tezgâhı üzerinde yığın hâlinde kurşun kalemler ve yanlarında altışar kalemden oluşan, lastikle bağlanmış iki küçük paket |
| `defter-hata.png` | Ayşe'nin bölme işlemindeki hatayı bul | Açık bir kareli defter sayfası; üzerinde bölme işleminin köşeli bölme çizgisi (rakam yazılmaz), yanında silgi ve kalem; defterin üstünde büyükçe bir soru işareti |
| `su-kolileri.png` | 4 kolide 1.152 şişe, 6'şarlı raflara | Üst üste duran dört kapalı koli ve yanında bir market rafı; rafın bir gözünde yan yana dizili su şişeleri |

## 2. Fen Bilimleri — Mıknatıslar Günlük Hayatımızda

Klasör: `Baski/_Kaynaklar/Fen Bilimleri/Mıknatısların Kullanım Alanları/resim/`

| Dosya | Soru | Resimde ne var |
|---|---|---|
| `hurda-vinci.png` | Hurda vincinin mıknatısı yükü bırakabilmeli | Hurda sahasında, ucunda büyük yuvarlak mıknatıs bulunan bir vinç kolu; mıknatısa yapışmış hurda demir parçaları havada, altında hurda yığını |
| `uc-arac.png` | Hangisinin çalışması mıknatısla ilgili değil | Yan yana üç nesne: bir pusula (kadranı ve iğnesi görünür), bir yuvarlak hoparlör, bir tahta kalemi (beyaz tahta kalemi) |

## Teslimde yaz

- Hangi resim hangi istemle çizildi (istem metinleri `Baski/_Kaynaklar/<Ders adı>/<Konu>/resim/istem-<ad>.txt` olarak kaydedilsin).
- Çizilemeyen ya da okunur olmayan resim varsa adıyla söyle; sessizce atlama.
- Resimler yerine konduktan sonra şu iki komut çalıştırılır ve çıktıdaki `resim yok` uyarısının kalmadığı kontrol edilir:

```
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/mat-carpma-bolme-iliskisi.mjs
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/fen-miknatis-kullanim.mjs
```

Resim eklenince sayfa dolulugu artabilir; `TAŞMA` uyarısı çıkarsa resim genişliğini (`gorselGen`) 2 mm küçült, yine
çıkarsa teslimde söyle — soru çıkarma kararını öğretmen verir.
