# Eski defter notu yolları (arşiv)

> 2026-12-19'da `SKILL.md`'den taşındı. Geçerli yol: `references/defter-notu.md` 6.0 (Yol A, Codex çizer).
> Bu dosya yalnız bu yollarla yapılmış **eski notları yenilerken** okunur.

## Tam sayfa defter notu ChatGPT'ye çizdirilirse (eski 4.2 parçası)

**Tam sayfa defter notu ChatGPT'ye çizdirilirse** (6.1) zemin aşağıdaki iki düzenden biri olur ama içindeki küçük
çizimler yine karikatür tarzındadır ("karakter yok" ifadesi istemden çıkarılır). Düzen konuya göre Claude karar
verir ve öğretmene hangisini seçtiğini bir cümleyle söyler:
- **El yazısı defter** (işlem, kural, adım adım çözüm ağırlıklı konular: Matematik işlemleri, yazım/noktalama, dil
  bilgisi). İstemin tarz kısmı: "kareli defter sayfası üzerine öğrencinin kendi el yazısıyla tuttuğu düzenli ders notu
  (bullet journal), koyu mavi tükenmez kalem yazısı, önemli kelimelerin altında sarı ve pembe fosforlu kalem vurgusu,
  başlığın üstünde yarı saydam yeşil washi bant, kenarlarda küçük el çizimi oklar ve kesik çizgili not kutusu; köşelerde
  küçük renkli karikatür figürler."
- **Sketchnote** (kavram, süreç, ilişki ağırlıklı konular: Fen, Sosyal, İnsan Hakları, Trafik, metin türleri, kavram
  haritası). İstemin tarz kısmı: "sketchnote (görsel not) tarzı, beyaz zemin üzerinde ince siyah kalem çizgileri, yalnız
  sarı ve mavi iki vurgu rengi, el çizimi düzensiz çerçeveler ve konuşma bulutları, kıvrımlı oklar, küçük fikir çizimleri
  (ampul, büyüteç, konuyla ilgili nesne), el yazısı görünümlü ama okunaklı yazı; ifadeli küçük karikatür figürler."

---

### 6.0-D2D (bırakıldı, 2026-12-12) Defter notu — D2D TARZI (öğretmenin kararı, 2026-12-10)
Yalnız bu yolla üretilmiş eski notların yenilenmesi için tutulur.

**D2D iş akışı — 4 adım:**

1. **Görsel istemleri yaz (SinirsizFoto için):** Her illüstrasyon için İngilizce prompt yaz.
   Temel tarz: `"Children's primary school textbook illustration of [konu]. Bold ink outlines, soft light pastel watercolor
   washes, bright uncluttered composition, strong contrast so shapes remain sharp when photocopied in black and white."`
   Çıktı: `B:\GitHub Programlar\SinirsizFoto\outputs\<tarih>_<konu>/image.png`
   → `Baski/<Ders>/defter-gorseller/<konu>/` altına kopyalanır, HTML `gorseller/<ad>.jpg` şeklinde referans verir.

2. **HTML dosyasını oluştur:** `Yerel/taslaklar/2026-12-19-temizlik/tools/defter-notu-d2d/sablon.html` şablonunu temel al.
   - CSS: `Yerel/taslaklar/2026-12-19-temizlik/tools/defter-notu-d2d/taslak.css` (basılan dosyayla aynı klasöre kopyalanır)
   - Tarz: `class="sheet akis"` (mavi, Adım Adım) — varsayılan. `sade` (yeşil) veya `atolye` (mor) opsiyonel.
   - Defter sayfası `id="defter"`, kes-yapıştır sayfası `class="cut"` alır.
   - Görselli kavramlar: `.terrain` ızgarası (genelde 3 sütun), her öğe `.piece.pasted` görselli kart.
   - Diyagram gerekiyorsa: `.profileBox` içinde SVG (elle çizilir, `viewBox="0 0 690 125"`).
   - Karşılaştırma: `.concept` iki sütun div.
   - Tanım kutusu: `<aside class="note">`, hatırlatıcı: `<aside class="note cloud mt">`.
   - Öğrenci yanıt alanı: `<div class="responseRules">`.
   - Her kes-yapıştır kartı 54 × 35 mm; geniş kart (diyagram) 178 × 28 mm.
   - Çıktı: `Baski/<Ders>/<konu>-defter-notu.html` (taslak.css de aynı klasörde).

3. **PDF bas:** Edge headless ile yazdır.
   ```powershell
   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu `
     --print-to-pdf="Baski\<Ders>\<konu>-defter-notu.pdf" `
     --print-to-pdf-no-header "Baski\<Ders>\<konu>-defter-notu.html"
   ```
   Kes-yapıştır ayrı PDF: `<konu>-kes-yapistir.pdf`.

4. **Portal için PNG:** Birinci sayfa ekran görüntüsü → 1240 × 1754 px → `<Ders>/DefterNotlari/<konu>.png`.
   `defter-notlari.json`'a satır eklenir.

**Kural:** Görsel promptta okul/öğrenci/öğretmen adı geçmez.

---

### 6.0-eski Defter notu + kes-yapıştır görselleri — SKETCHnote YOLU (yalnız önceki notlar için; öğretmenin kararı, 2026-11-13)
Defter notu kodla üretilir (`Sketchnote.defterNotu`, bkz. 4.3); her not iki çıktı verir:
1. **Not sayfası** (renkli, A4, spiral defter görünümü; portala gider). Zemin: matematik ve fen **kareli**, diğer dersler
   **çizgili** (araç dosya adının başından — `mat-`/`fen-` — kendisi seçer; notta `zemin: 'kareli' | 'cizgili'` yazılırsa o geçer).
   Yazı tipi **Patrick Hand** (yuvarlak, dik çocuk yazısı; öğretmenin kararı 2026-12-06; kavram haritası Kalam'da kalır). Ara başlık hapları, renkli madde imleri,
   `**anahtar kelime**` kırmızı-kalın. Not için gereken görseller (genelde **2**) ilgili yazının yanında
   **"✂ Görsel N — buraya yapıştır"** kesik çizgili kutuyla gösterilir; öğrenci yeri buradan görür.
2. **Kes-yapıştır sayfaları** (A4, çıktı alınır, portala gitmez): görseller ikişerli gruplanır (1+2, 3+4 …); her grup
   bir A4: 2 sütun × 4 satır, her satır bir öğrencinin takımı (**1 sayfa = 4 öğrenci**); tek kalan görselde 8 öğrenci. Varsayılan siyah-beyaz,
   boyanabilir (`--renkli` ile renkli). Görseller iki sayfada da aynı boyuttadır: **8,5 × 6 cm** (deftere sığar),
   köşede görsel numarası, çevresinde kesme çizgisi.
- **Kapsam ve seviye (öğretmenin geri bildirimi, 2026-11-13):** konu bütün alt konularıyla ve 4. sınıf düzeyinde
  işlenir (örn. çarpma: anlam/terimler, eldeli, iki basamaklıyla, 10-100-1000 ve katları, 5-25-50, üç sayı, tahmin,
  problem). Not **1–3 sayfa** olabilir; araç sığmayanı sonraki sayfaya taşır, "1 / 3" diye numaralar. Konuları ve alt
  konuları Claude tahmin etmez, **öğretmene sorar** (alt konu önerip onay alır).
- **Görseller:** konuya göre ikişer ikişer, ilgili bölümün sonunda yan yana (`gorseller: [1, 2]`); kes-yapıştırda da
  aynı ikililer bir A4 olur. Görselde olan bilgi yazıda tekrarlanmaz. Şema/işlem/tablo kodla çizilir; nesne/sahne
  gösteren görseller (ör. Fen) kodla basit kalır → ChatGPT ile olgun tarzda çizdirilir (öğretmenin bilgisayarında,
  Claude in Chrome; 4.2). Her görsel "kavram haritası" biçiminde olmaz.
- **Gereksiz görsel yok (öğretmenin kuralı, 2026-11-14):** öğrencinin deftere kendisinin kolayca yazabileceği ya da
  çizebileceği basit şeyler (örnek cümle listesi, olumlu→olumsuz tablosu, soru sözcükleri kümesi gibi kısa metin/şema)
  kes-yapıştır görseli yapılmaz; bunlar notta madde olarak kalır. Görsel yalnız öğrencinin kendi çizemeyeceği sahne,
  nesne, harita/kroki ya da karmaşık şema için kullanılır.
- **ChatGPT görseli = resim yuvası:** `{ ad, resim: 'Baski/<Ders>/resimler/<ad>.png', istem: '…', etiketler: [{ x, y, t }] }`.
  İstem yazısız illüstrasyon ister (yatay 3:2; gerekirse "iki eşit panel"); Türkçe etiketleri kod resmin üstüne yazar.
  Resim yokken yer tutucu basılır (düzen görülür); dosya gelince aynı komut resmi gömer, kes-yapıştırda gri tonlu basar.
  İstemleri listelemek: `node tools/sketchnote-yap.mjs <not>.js --istemler`. Akış: Claude istemleri Chrome'da ChatGPT'ye
  verir → Claude tam boyutlu resmi indirir (4.2 adım 4) → `İndirilenler`'den `Baski/<Ders>/resimler/`'e o adla kopyalar →
  notu yeniden basar. (Bulut oturumu tarayıcıya erişemez; bu adım öğretmenin bilgisayarında yapılır.)
- **Sayfa tarzı (öğretmenin kararı, 2026-12-06; yalnız yeni notlar, basılmış notlar yeniden basılmaz):** dalgalı kenarlı
  kırmızı başlık kutusu (yanında yıldız/kalp), kabataslak (el çizimi, hafif dalgalı) kutular, boyanmamış hatırlatıcı
  bulutlar (rengi öğrenci seçer), tahtadan okunacak büyüklükte yazı, yıldız madde imleri. Tablolar ve kavram haritaları
  **"…defterine çiz"** etiketiyle verilir; öğrenci kendisi çizer (kes-yapıştır görseli yapılmaz). Konu daha çok örnekle,
  ayrıntılı işlenir (çözümlü örnek, örnek durum/fıkra kutusu, "Sıra sende", "Hatayı bul"). Örnek: `tools/sketchnote/test/ornekler/yeni-tarz.js`.
- Not dosyası: `tools/sketchnote/notlar/<ders>-<konu>.js` (tam örnek: `mat-carpma`). Bloklar: `konu` (alt konu
  başlığı), `ara`, `tanim` (mavi dalgalı tanım kutusu), `madde`, `adim` (numaralı), `ornek`, `dikkat` (Dikkat! bulutu),
  `hatirlatici` (bulut; `baslik`, `simge: 'yildiz'|'unlem'`), `kutu` (örnek metin/problem; `baslik`, `renk`),
  `tablo` (+ `satirlar`), `harita` (örümcek kavram haritası, + `kollar` 2–6), `agac` (+ `dallar` 1–4, `{ t, alt }`),
  `bolme` (uzun bölme, adımları kendisi hesaplar; `bos: true` öğrenci çözer), `iki` (iki sütun: `[[sol], [sağ]]`, sağda
  `{ gorsel: N }` olabilir), `gorsel` (sağda görsel, solda maddeler), `gorseller` (yan yana),
  `sayfa` (zorunlu sayfa sonu); `birlikte: true` bir bloğu sonrakiyle aynı sayfada tutar. Notta `ders: 'Matematik'` sağ üstte görünür. Alt alta işlem
  görseli için `Sketchnote.dikey(...)` (basamaklar hizalı, elde, soluk sıfır). Görsel çizimi 510 × 360 birimlik alanda; `S.r(renk)` / `S.m(renk)` siyah-beyazda
  dolguyu kaldırır / yazıyı siyah yapar (ayrıntı `tools/sketchnote/defter.js` başı).
- Basmak: `node tools/sketchnote-yap.mjs tools/sketchnote/notlar/<ad>.js --png <Ders>/DefterNotlari/<ad>.png
  --pdf Baski/<Ders>/<ad>-defter-notu.pdf --kes Baski/<Ders>/<ad>-kes-yapistir.pdf [--renkli]`.
  Çok sayfalı notta PNG'ler `<ad>-1.png, <ad>-2.png …` olur. "Yazı sığmıyor" uyarısında metin kısaltılır.
- Görseller bilgi taşır (tablo, şema, işlem, yön gülü…); süs değildir. İçerik ve her işlem Claude tarafından doğrulanır;
  kazanım kodu sayfaya yazılmaz, not dosyasının başına "doğrulanmalı" diye not edilir.
- Sahne/illüstrasyon gereken notlarda aşağıdaki ChatGPT yolu (6.1) kullanılabilir.

### 6.1 Defter notu tasarımı — İKİ PARÇA, ChatGPT yolu (öğretmenin kuralı, 2026-11-12)
Örnekler: `Baski/ornekler/defter-notu-stili/` (yalnız bu bilgisayarda; başka öğretmenin işi, depoya/yayına konmaz,
filigranı ve metni kopyalanmaz — yalnız düzen ve tarz örneğidir). Her defter notu iki parçadan oluşur:
1. **Not sayfası (renkli, A4 dikey, portala gider):** spiral telli defter sayfası (çizgili ya da kareli zemin, solda kırmızı
   kenar çizgisi); üstte renkli balon/şerit içinde büyük kırmızı başlık; tanım cümlesi kırmızı madde imiyle, anahtar kelime
   kırmızı-kalın; pembe hap etiketli ara başlıklar ("… Özellikleri:", "Örnekler:"); maddeler mavi yazı; altta kesik pembe
   çerçeveli **örnek ızgarası** (genelde 2×3 kart: başlık hapı + sevimli renkli çizim + "Anlamı:"/"Cümle:" ya da konuya
   uygun etiketler) veya kocaman renkli bir özet sahnesi (konuşma balonlu çocuklar, simge kartları).
   **Yazı tipi:** çocuk el yazısına benzeyen, yuvarlak, dik, bitişik olmayan, çok okunaklı okul yazısı; başlıklar kalın
   ve büyük. Renkler: başlık kırmızı, metin lacivert/mavi, etiketler sarı-yeşil-pembe pastel haplar.
2. **Yapıştırmalık sayfa (A4, çıktı alınır, deftere yapıştırılır; portala gitmez):** not sayfasının görsel bölümü
   (örnek ızgarası ya da özet sahnesi) **yarım A4 yatay** olarak çizilir ve A4'e **alt alta 2 kopya** yerleşir, araya
   makas simgeli kesik çizgi. Varsayılan **siyah-beyaz boyama** sürümü (aynı çizim, yalnız kalın dış çizgi, içi beyaz;
   yazılar aynen); istenirse renkli sürüm de. Yarım sayfa resmi Claude A4'e 2'li dizer:
   `node tools/gorsel-uret.mjs --ikili Baski/<Ders>/<ad>-yarim.png` (çıktı: `<ad>-ikili.pdf`).
- Üretim: ChatGPT (Chrome). Önce not sayfası; **aynı sohbette** "görsel bölümünü yarım A4 yatay, siyah-beyaz boyama
  olarak yeniden çiz" denir ki çizimler birebir aynı kalsın. Stil için `Baski/ornekler/defter-notu-stili/01-deyimler-not.jpg`
  istemle birlikte yüklenebilir ("yalnız düzen ve tarz örneği; yazı, filigran ve kişi kopyalanmaz").
- Filigran, kullanıcı adı, sosyal medya etiketi, logo **eklenmez**. Gerçek kurum logosu (Yeşilay vb.) çizdirilmez; adı yazıyla geçer.
- Hazır istem: `Baski/istemler/defter-notu-iki-parca.md`. Eski tek sayfalık defter notu tarzı (`defter-notlari-10-hafta.md`)
  bu kuraldan önce yapıldı; yeni notlar bu kurala göre yapılır.

## Eski çizim tarzları: minimalist ve karikatür (eski 4.2 parçası, 2026-12-19'da taşındı)

~~**Çizim tarzı = MİNİMALİST ÇİZİM** (öğretmenin kararı, 2026-12-03)~~ — 2026-12-06'da serbest eskizle değişti.
Eski kural (yalnız geçmiş çizimler için):
**~~Çizim tarzı = KARİKATÜR~~ (öğretmenin kararı, 2026-11-21; 2026-11-12'deki "olgun, karakter yok" kuralının yerine):**
ChatGPT'ye çizdirilen her sahne/nesne resmi (kes-yapıştır görseli, poster, resimli kâğıt) **renkli karikatür** tarzında
olur. İstemdeki tarz cümlesi (not dosyalarında `ORTAK`): "Tarz: renkli karikatür tarzı (çocuk dergisindeki esprili
karikatürler gibi); karakterlerin yüz ifadeleri abartılı ve canlı, başları ve elleri biraz büyük, pozları hareketli ve
neşeli; canlı doygun renkler, yumuşak gölge, orta kalınlıkta koyu kontur, sade açık arka plan; 10–13 yaş için eğlenceli
ama özenli. Boyama sayfası gibi renksiz olmasın; bilinen bir çizgi film karakterine ya da stüdyo tarzına benzemesin;
kimseyle alay eden ya da korkutucu öğe olmasın." Sonuç gerçekçi/ciddi gelirse aynı sohbette "daha karikatürvari,
ifadeler daha abartılı olsun" diye bir tur düzeltme istenir.
**Renk kuralı (öğretmenin kararı, 2026-11-21; yalnız yeni çizimler, mevcutlar kalır):** öğretmen her çıktıyı renkli
basamıyor. Kes-yapıştır görselleri **varsayılan siyah-beyaz karikatür** çizdirilir; istemdeki tarz cümlesinde "renkli…canlı
doygun renkler, yumuşak gölge" yerine: "siyah-beyaz karikatür: beyaz zemin, net siyah kontur, renk ve gri dolgu yok
(gerekirse çok az ince tarama), fotokopide temiz çıkacak; boyama sayfası kadar kalın çizgili değil". **Renkli** yalnız
rengin bilgi taşıdığı görsellerde: renk değişimi (bozulan besin, mevsim), bayrak, harita/bölge renkleri, mıknatısın
kırmızı-mavi uçları, trafik ışığı gibi. Claude her görsel için karar verir, not dosyasında görselin yanına
`// renkli: neden` yazar ve öğretmene hangilerinin renkli basılması gerektiğini tek satırla söyler.
