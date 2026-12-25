# Codex brifi — Matematik: Bölüm Kaç Basamaklı? (2026-12-25)

14–15. haftanın bölme konusunda eksik kalan alt başlık: **bölme işleminde bölümün basamak sayısını bulma/tahmin etme**.
**Ortak düzen** (öğretmenin kararı 2026-12-12): HTML'i elle yazma; yalnız veri dosyası
`tools/etkinlik/mat-bolum-basamak.mjs` yaz, sayfayı `node tools/etkinlik-yap.mjs tools/etkinlik/mat-bolum-basamak.mjs`
kursun. Biçim: `tools/etkinlik/OKU-BENI.md`, tam örnek `tools/etkinlik/mat-bolme-ornek.mjs`, yeni örnek
`tools/etkinlik/tr-form-doldurma.mjs`. Görünüş ve akış ölçüsü: `Insanhaklari/insanolmasorumlulugu.html`,
`Insanhaklari/farkliyasamlar.html` (öğrencilerin sevdiği etkinlikler).

## Değişmez kurallar
- Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `tools/etkinlik-yap.mjs`, `tools/sonuc-defteri.js`,
  `tools/soru-kutusu.js`. Commit/push yok.
- **16 soru, 4 istasyon × 4 soru**. En az **5 farklı soru türü**; yalnız seçmeli olmaz.
- Soru kimlikleri `b1`…`b16`, sabit. Her soruda `ozet`, `ipucu` (cevabı ele vermez, her soruda farklı),
  `aciklama` (öğretmen gibi konuşur, makine izi yok: "124 : 4 = 31, değişim 0" gibi yazma).
- **Sorular kolay olmasın** (öğretmenin kararı): en az iki istasyonda hata bulma, tersine düşünme ya da iki adımlı karar
  ("hangisi yanlış ve neden") olsun. Aynı işlem iki soruda kullanılmaz.
- Hikâye ve kahraman: adı olan iki çocuk kahraman, sorular hikâyenin içinden doğar.
- Çeldiriciler gerçek yanılgı, doğru şıkla **eşit uzunlukta**; doğru şık hep en uzun olmaz. Saçma şık yok.
- 10 yaş dili: kısa cümle. Okul, öğretmen ve gerçek öğrenci adı yok; korkutucu öğe yok.
- Resimler veri dosyasında satır içi SVG (siyah çizgi + az renk). Dış resim, font, kütüphane yok. Dosya < 500 KB.
- **Bütün işlemleri hesapla ve iki kez kontrol et.** Bölüm basamak sayıları ve kalanlar doğru olmalı.

## Dosya ve kimlik
- `tools/etkinlik/mat-bolum-basamak.mjs` → `id:'mat-bolum-basamak'`, `ders:'Matematik'`, `dersAd:'Matematik'`,
  `hedef:'Matematik/bolumbasamaksayisi.html'`, ad: **"Pano Ustası: Bölüm Kaç Basamaklı?"**
- Kazanımlar (yıllık plandan, doğru):
  - `M.4.1.5.4.` Bir bölme işleminin sonucunu tahmin eder ve tahminini işlem sonucu ile karşılaştırır. → basamak
    sayısını önceden kestiren sorular.
  - `M.4.1.5.1.` Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler. → iki basamaklı bölenli işlemler.
  - `M.4.1.5.2.` En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler. → tek basamaklı bölenli işlemler.
  Her soruda `kazanim` alanına bunlardan biri yazılır.

## Hikâye
Ece ile Doruk okulun bilim şenliğinde **dijital sonuç panosu** kurar. Pano, bir bölme işleminin sonucunu göstermeden önce
kaç tane **rakam kutucuğu** açacağını sorar. Yanlış sayıda kutucuk açılırsa pano kırmızı yanar ve sonuç bozuk görünür.
İkili, "sonucu hesaplamadan önce kaç basamaklı olacağını kestirme" işini öğrenir. Tema görseli: duvara asılı, ampullü
kutucukları olan bir sonuç panosu, yanında merdiven ve kablo. Rehber karakter: panonun üstüne tüneyen, ampul şeklinde
başı olan sevimli bir tamirci robot (adı **Vıtvıt**).

## Öğretilecek kural (4. sınıf düzeyi, görselle anlatılacak)
1. **Tek basamaklı bölen:** Bölünenin **ilk rakamı** bölenden büyük ya da ona eşitse, bölüm bölünenle **aynı** basamak
   sayısındadır. Küçükse bölüm **bir basamak eksiktir**.
   - 846 : 2 → 8 ≥ 2 → bölüm 3 basamaklı (423).
   - 846 : 9 → 8 < 9 → ilk iki basamak (84) alınır → bölüm 2 basamaklı (94, kalan 0).
2. **İki basamaklı bölen:** Bölünenin **ilk iki rakamı** bölenden büyük ya da ona eşitse bölüm bir basamak eksiktir;
   küçükse iki basamak eksiktir.
   - 756 : 21 → 75 ≥ 21 → bölüm 2 basamaklı (36).
   - 184 : 23 → 18 < 23 → bölüm 1 basamaklı (8).
3. **Bölümdeki sıfır basamak sayar:** 618 : 6 = 103 → bölüm 3 basamaklıdır, sıfır atlanırsa 13 olur ve bir basamak
   kaybedilir. (Hata avının en önemli maddesi.)
4. **İşe hangi basamaktan başlanır:** bölme kutusunda ilk alınan parça (ilk bir ya da iki rakam), açılacak kutucuk
   sayısını da söyler.
5. **Kontrol:** bölüm × bölen + kalan = bölünen; basamak sayısı kestirimi tutmadıysa işlemde hata vardır.

## İstasyonlar (akış)
1. **"İlk Rakam Testi"** (4 soru) — tek basamaklı bölen, yalnız kestirim; hesap yok.
   Türler: `secmeli` (bölüm kaç basamaklı?), `grupla` (işlem kartlarını "1 basamaklı / 2 basamaklı / 3 basamaklı bölüm"
   sepetlerine), `dogruyanlis`. En az bir soru *tersine*: "Bölümü 2 basamaklı olan işlem hangisidir?"
2. **"Kutuları Aç"** (4 soru) — kestirim + işlemle doğrulama.
   Türler: `kareli` (bölme işlemini karelere yaz; iki yanlışta adım adım çözüm), `bosluk` (kartı boşluğa sürükle:
   "846 : 9 işleminde ilk alınan parça ___, bölüm ___ basamaklıdır"), `eslestir` (işlem ↔ bölümün basamak sayısı).
3. **"Pano Hatası"** (4 soru) — hata avı; panoda yanlış kutucuk sayısı ya da bölümde atlanmış sıfır.
   Türler: `isaretle` (pano görselindeki yanlış satırlara dokun; SVG pano çizimi), `secmeli` (iki adımlı: "hangisi
   yanlış ve neden"), `dogruyanlis`. Bölümde sıfır yanılgısı burada mutlaka geçer.
4. **"Büyük Pano"** (4 soru) — iki basamaklı bölen ve tahminle karşılaştırma.
   Türler: `sirala` (kestirme adımlarını sıraya koy: ilk parçayı al → bölenle karşılaştır → kutucuk sayısına karar ver →
   işlemi yap → kontrol et), `kisa` (verilen işlemde bölümün kaç basamaklı olduğunu yaz), `secmeli`, `grupla`.
   Son soru: kestirimi işlem sonucuyla karşılaştırma (M.4.1.5.4.).

## Hedeflenen yanılgı etiketleri (`yanilgi` alanına)
`hep-ayni-basamak` (bölüm hep bölünenle aynı basamaklı sanılır) · `ilk-basamak-kucuk` (ilk rakam bölenden küçükken
basamak eksiltmemek) · `boleni-cikardi` (bölenin basamak sayısını bölünenden çıkarmak) · `sifir-atladi` (bölümdeki sıfırı
yazmamak) · `iki-basamakli-bolen` (iki basamaklı bölende ilk iki rakama bakmamak) · `kalani-basamak-saydi` (kalanı
bölümün basamağı sanmak) · `tahmini-unuttu` (kestirimi işlem sonucuyla karşılaştırmamak)

## Görsel
- Kapak: sonuç panosu sahnesi (ampullü kutucuklar, merdiven, robot Vıtvıt) — SVG.
- Her istasyonda konuya uygun SVG: açılmış/kapalı rakam kutucukları, bölme kutusu (ilk alınan parça renkli çerçeveli),
  3. istasyonda yanlış doldurulmuş pano satırları.
- Her soru kartında küçük bir çizim ya da simge; görsel cevabı sızdırmaz (kutucuk sayısı cevabı ele vermesin).
- Bütün yazılar doğru Türkçe karakterle (İ, ı, ş, ğ, ç, ö, ü).

## Teslim (Claude denetler)
1. `node tools/etkinlik-yap.mjs tools/etkinlik/mat-bolum-basamak.mjs` çıktısı ✓; oluşan HTML yolu ve boyutu.
2. `node tools/sonuc-takip-kontrol.mjs` sonucu ("takipte değil" diyebilir; takibi Claude yapar).
3. Başlık, bir soru, doğru geri bildirim ve bitiş ekranının Edge headless görüntüsü
   `Baski/Kontrol/mat-bolum-basamak/` altına.
4. Değişen/yeni dosyaların listesi. Başka dosyaya dokunduysan nedenini yaz.
