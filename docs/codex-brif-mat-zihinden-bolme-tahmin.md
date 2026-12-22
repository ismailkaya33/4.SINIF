# Codex brifi: Matematik deneme etkinliği "Portakal Deposu" (2026-12-22)

**Neden:** Öğretmen yeni etkinlik düzenini matematikte denemek istedi. Araştırma: `docs/arastirma/etkinlik-ilgi-arastirma-sonuc.md`.
Ana ilke **"öğrenilen şey oyunun kuralı olsun"**. Öğrenci soruya cevap yazıp puan almaz. Bölmeyi doğru yaparsa depodaki iş
gerçekten yürür: kasalar dolar, kamyon tam yüklenir. Yanlışta düzen gözle görülür biçimde bozulur. Süs animasyonu yok;
her hareket hesabın sonucunu gösterir. Hikâye 2 cümleyi geçmez.

## Kapsam (yıllık plan 15. hafta, 28 Aralık–1 Ocak; defter notları Bölme 3 ve Bölme 4)
| Kod | Kazanım |
|---|---|
| M.4.1.5.3 | Son üç basamağı sıfır olan en çok beş basamaklı doğal sayıları 10, 100 ve 1000'e zihinden böler |
| M.4.1.5.4 | Bir bölme işleminin sonucunu tahmin eder ve tahminini işlem sonucu ile karşılaştırır |

Kod ve adlar `YillikPlan/yillik-plan.json` ile aynı. `kazanim` alanına kodu yaz.

## 1. Soru kutusuna iki yeni tür (`tools/soru-kutusu.js`, `TURLER` içine)
Var olan türlerin düzenine uy: `ciz(q, alan)` → `{kontrol(), coz(), geriAl?()}`. `kontrolHazir()` ve `S.kilit` kullanılır.
`TUR_SIMGE` ve `TUR_YONERGE`'ye eklenir. Biçim `tools/etkinlik/OKU-BENI.md` tablosuna yazılır. Cevap defteri ve rapor
akışı değişmez: her soru yine tek cevap olarak kaydedilir.

### a) `paketle`: kasa bandı (zihinden bölme)
- Alanlar: `toplam` (ör. 34000), `kasa` (10/100/1000), `nesne` (ör. '🍊'), `sor: 'kasa'|'toplam'|'boy'` (varsayılan
  'kasa'), `kasaSayisi` (sor ≠ 'kasa' ise verilen).
- **'kasa':** toplam ve kasa boyu yazılı gelir; öğrenci kaç kasa gerektiğini ayarlar. Ayar düğmeleri ±1, ±10, ±100, ±1000
  ve istenirse sayı kutusu. "Bandı çalıştır" deyince (kontrol düğmesi) kasalar dolar:
  - en çok 10 kasa çizilir, fazlası "× 340 kasa" gibi gösterilir;
  - doğruysa hepsi tam dolar, artan ve eksik kalmaz;
  - azsa portakallar banda taşar, "Kalan: 400 portakal" yazar;
  - fazlaysa son kasalar boş kalır, "Boş: 6 kasa" yazar.
- **'toplam':** kasa sayısı ve boyu verilir, öğrenci toplam portakalı bulur. **'boy':** toplam ve kasa sayısı verilir,
  öğrenci kasa boyunu 10/100/1000 düğmelerinden seçer.
- `kontrol` → `{dogru, cevap: String(seçilen)}`; `coz` doğru ayarı yapıp bandı dolu gösterir; `geriAl` ayarı korur,
  taşma/boşluk 1 sn görünür. Klavye ile de kullanılabilir. Animasyon kısa (≤ 1 sn), `prefers-reduced-motion`'da yok.

### b) `tahmin`: önce tahmin et, sonra tart (tahmin ve karşılaştırma)
- Alanlar: `a`, `b` (bölünen, bölen), `yuvarla` (bölüneni yuvarlama basamağı: 10/100/1000), `tolerans` (tahmin için
  kabul edilen fark).
- **Adım 1:** öğrenci bölüneni yuvarlar (iki seçenek kartı: doğru yuvarlama + yaygın yanlış), sonra tahmini bölümü
  `kisa` gibi yazar.
- **Adım 2:** gerçek bölüm hesaplanır (öğrenci yazar; kareli gerekmez, işlem alanı var). Sonuç bir kantar ya da
  terazide tahminle yan yana çıkar: "Tahminin 400, gerçek 412, fark 12".
- **Doğru sayılma:** yuvarlama doğru, tahmin `Math.round(a/yuvarla)*yuvarla / b`'ye ±tolerans yakın ve gerçek bölüm
  doğru olmalı. Üçü de tek kontrol düğmesinde biter (adımlar aynı ekranda alt alta açılır). `cevap` alanı
  `"yuvarlama|tahmin|gerçek"` olur.
- Yanlışta hangi adımın yanlış olduğu kırmızı gösterilir; ikinci hakta yalnız o adım düzeltilir.

## 2. Etkinlik veri dosyası
- `tools/etkinlik/mat-zihinden-bolme-tahmin.mjs`, `id: 'mat-zihinden-bolme-tahmin'`, `ders: 'Matematik'`,
  `hedef: 'Matematik/zihindenbolmetahmin.html'`, `ad: 'Portakal Deposu: Zihinden Bölme ve Tahmin'`.
- `giris`: 2 cümle. Mersin'de bir narenciye deposu; portakalları kasalara ve kamyonlara bölüştürerek depoyu çalıştırırsın.
  Okul, öğretmen ve öğrenci adı yok.
- **16 soru, 4 bölüm (istasyon):**
  1. *Kasa bandı:* 4 `paketle`. Kasa boyları 10, 100, 1000 karışık. Sayılar beş basamaklıya kadar ve son üç basamağı
     sıfır. Biri `sor:'boy'`, biri `sor:'toplam'`.
  2. *Sıfırların sırrı:* 4 soru.
     - 1 `grupla`: "10'a / 100'e / 1000'e tam bölünür" (kartlar sayılar).
     - 1 `eslestir`: bölme işlemi ile sonucu.
     - 1 `dogruyanlis`: örüntü ifadeleri, ör. "45000 : 100 = 4500", yanlış.
     - 1 `paketle`: tersine düşünme, "kasaya 100 koydum, 270 kasa oldu, kaç portakal vardı?".
  3. *Kamyon tahmini:* 4 `tahmin`. Bölünen 3–4 basamaklı, bölen tek basamaklı ya da 10'un katı (ör. 812 : 4,
     2380 : 6, 4150 : 50, 6890 : 7).
  4. *Depo müdürü:* 4 soru.
     - 1 `secmeli`: hata bulma, "Bir işçi 7200 : 100 işleminin sonucunu 720 buldu. Hatası ne?" (gerçek kişi adı kullanma).
     - 1 `kisa`: iki adımlı problem, ör. 36000 portakal 1000'lik paletlere, her kamyona 9 palet; kaç kamyon? Kalan
       palet yoksa cevap tam çıkmalı.
     - 1 `sayidogrusu`: tahmini bölümü sayı doğrusunda göster.
     - 1 `tahmin`: tahminle gerçeğin farkı istenir.
- Matematik zorluk kuralı (öğretmen): tek adımlı küçük sayılı soru en çok 3 tane. Gerisi çok adımlı, büyük sayılı,
  tersine ya da hata bulmalı. Var olan `bolmeustalari`, `bolmeatolyesi`, `mat-unite3-degerlendirme` ile aynı soru olmaz.
- Her sorunun `ipucu`'su yön gösterir, cevabı vermez. `aciklama` neden doğru olduğunu 1–2 cümleyle anlatır. `ozet`
  öğretmen raporu için kısa olur.
- Her sayısal cevabı kodla hesapla. Teslimde tablo ver: soru id, işlem, cevap.
- Kapak SVG'si: depo, bant, kasalar. Siyah çizgi, az renk, konuyla ilgili. Maskot araçtan gelir.

## 3. Kontroller (hepsi ✓ olmadan teslim yok)
1. `node tools/etkinlik-yap.mjs tools/etkinlik/mat-zihinden-bolme-tahmin.mjs`
2. `node tools/cevap-defteri-testi.mjs` (yeni türlerle; gerekiyorsa teste iki türün örneğini ekle)
3. `node tools/sonuc-takip-kontrol.mjs` (takip listesinde henüz yoksa uyarı beklenir, teslimde yaz)
4. Var olan etkinliklerin bozulmadığını göster: `mat-bolme-ornek.mjs` ve `mat-bolme-ustalari.mjs` yeniden kurulup
   aynı testten geçsin.
5. Edge headless ile iki profil oyna: hepsi doğru ve yanılgılı (az kasa, fazla kasa, yanlış yuvarlama). Telefon
   (375 px) ve tahta (1280 px) ekran görüntüsü al: `Baski/ornekler/yeni-etkinlik/portakal-deposu-*.png`.

## Kurallar
Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `Baski/` (yalnız yukarıdaki ekran görüntüsü). Commit ya da push
yok. Teslim mesajı kısa olsun: değişen dosyalar, cevap tablosu, test çıktıları, bilinen eksik.
