# Codex brifi — 18. ve 19. hafta

Hazırlayan: Claude · Tarih: 2026-12-24 · Dal: `claude/compassionate-meitner-5cq03w`

Bu dosya **Codex CLI** içindir. İki iş var:

- **A bölümü:** Basılı etkinlik kâğıtlarının içindeki küçük soru resimleri (12 adet PNG).
- **B bölümü:** Dört konu için birer sayfa defter notu (Yol A — tam sayfa çizim).

> **Uyarı — kazanım kodları:** Bu kopyada `YillikPlan/` klasörü yok (GitHub'a gitmiyor). Aşağıdaki kodlar
> kaynak kitap sırasından çıkarıldı ve **doğrulanmamıştır**. Çizime başlamadan önce öğretmen yıllık plandan
> doğrulamalı. Defter notu sayfasına kazanım kodu **yazma**; yalnız konu başlığı yaz.

| Hafta | Ders | Konu | Varsayılan kazanım (doğrulanmalı) |
|---|---|---|---|
| 18 | Türkçe | Olayların oluş sırası | T.4.3 |
| 18 | Matematik | Kesirleri tanıma (basit, bileşik, tam sayılı) | M.4.1.6 |
| 18 | Fen | Maddenin hâlleri (katı, sıvı, gaz) | F.4.4.3 |
| 18 | Sosyal | Teknolojinin dünü ve bugünü | SB.4.4.2 |
| 19 | Türkçe | Türemiş sözcükler (kök ve ek) | T.4.3 veya T.4.4 |
| 19 | Matematik | Kesirleri karşılaştırma ve sıralama | M.4.1.6 |
| 19 | Fen | Isı etkisiyle hâl değişimi | F.4.4.4 |
| 19 | Sosyal | Teknolojik ürünlerde güvenlik | SB.4.4.3 veya SB.4.4.5 |

---

## A bölümü — Soru resimleri (12 PNG)

**Ortak stil:** Siyah-beyaz, kalın tek çizgi (line art), gölgesiz, dolgusuz. Kare çerçeve.
Çıktı 300×300 piksel PNG, saydam ya da beyaz zemin. Resimde **yazı, rakam, sayı, etiket olmasın** —
sayılar soru metninde zaten var. İnsan çizilecekse yüz ayrıntısı olmasın, basit çizgi figür olsun.
Okul adı, marka, logo yok.

Dosyalar şu klasörlere konacak (klasörler yoksa oluştur):

### 1. Matematik — Kesirleri Tanıma
Klasör: `Baski/_Kaynaklar/Matematik/Kesirleri Tanıma/resim/`

| Dosya | Çizim |
|---|---|
| `pasta-dilimleri.png` | Tezgâh üstünde yuvarlak bir pasta; eşit dilimlere kesilmiş, birkaç dilimi alınıp yana konmuş. |
| `cikolata-kare.png` | Eşit karelere bölünmüş dikdörtgen bir çikolata tableti; bir köşesinden birkaç kare kırılmış. |
| `karpuz-esitsiz.png` | Bir karpuz, **düzensiz ve farklı büyüklükte** parçalara bölünmüş. Eşitsizlik açıkça görünsün. |

### 2. Matematik — Kesirleri Karşılaştırma
Klasör: `Baski/_Kaynaklar/Matematik/Kesirleri Karşılaştırma/resim/`

| Dosya | Çizim |
|---|---|
| `serit-kesim.png` | Marangoz tezgâhı; üst üste duran **aynı boyda** iki tahta şerit, biri az sayıda, öteki çok sayıda eşit parçaya çizgiyle bölünmüş. |
| `sinif-kitap.png` | Sınıf kitaplığının önünde kucağında kitap taşıyan birkaç öğrenci. |
| `bahce-fidan.png` | Bahçede sıra sıra dikilmiş fidanlar, yanında sulama kovası. |

### 3. Fen Bilimleri — Maddenin Hâlleri
Klasör: `Baski/_Kaynaklar/Fen Bilimleri/Maddenin Hâlleri/resim/`

| Dosya | Çizim |
|---|---|
| `uc-kap.png` | Yan yana üç kap: birinde buz küpleri, birinde su, üçüncüsünün ağzından buhar çıkıyor. |
| `balon-sisme.png` | Şişirilip ağzı bağlanmış bir balon, yanında sönük duran bir balon. |
| `bardak-bosaltma.png` | Uzun ince bir bardaktan kısa geniş bir bardağa su boşaltılıyor; su akışı görünsün. |

### 4. Fen Bilimleri — Isı ile Hâl Değişimi
Klasör: `Baski/_Kaynaklar/Fen Bilimleri/Isı ile Hâl Değişimi/resim/`

| Dosya | Çizim |
|---|---|
| `dondurma-eriyen.png` | Külahtaki dondurma; kenarları erimiş, aşağıya damlıyor. |
| `camasir-ip.png` | Bahçede ipe asılmış çamaşırlar, hafif rüzgârda. Güneş küçük bir köşede. |
| `bardak-terleme.png` | İçinde buz küpleri olan bir bardak; **dışı** irili ufaklı damlacıklarla kaplı. |

**Hazır olunca** şu komutlarla PDF'ler yeniden üretilir (öğretmenin bilgisayarında):

```bash
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/mat-kesirleri-tanima.mjs
```

```bash
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/mat-kesir-karsilastirma.mjs
```

```bash
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/fen-maddenin-halleri.mjs
```

```bash
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/fen-isi-ile-degisim.mjs
```

---

## B bölümü — Defter notları (Yol A, tam sayfa)

**Ortak kurallar:** A4 dikey, tek sayfa, el yazısı hissi veren sketchnote. Siyah + en çok iki vurgu rengi.
Başlık üstte, kutular ve oklar belirgin. 10-11 yaş okunurluğu: kısa cümle, büyük yazı.
Sayfada **okul, öğretmen, öğrenci adı geçmez**. Örneklerdeki sayılar, **etkinlik kâğıdındaki sayılarla
aynı olmasın** (öğrenci kopyalamasın diye); aşağıda verilen sayılar bu kurala göre seçilmiştir.

Üretilen PNG'ler `<Ders>/DefterNotlari/` altına konur ve `defter-notlari.json`'a eklenir.
**Dosya 1 MB'ı geçmesin** (içerik denetimi 1 MB üstünü "telefonda yavaş" diye işaretliyor).

---

### B1 · Matematik — Kesirleri Tanıma
Dosya: `Matematik/DefterNotlari/mat-kesirleri-tanima.png`

- **Başlık:** Kesirleri Tanıyorum
- **Tanım kutusu:** "Bir bütün EŞİT parçalara ayrılırsa, alınan parçaları gösteren sayıya **kesir** denir."
- **Kesir çizgisi şeması:** Büyük bir `3/5` yazılsın. Üstteki sayıdan "PAY — kaç parça aldık?" oku,
  alttaki sayıdan "PAYDA — kaça böldük?" oku çıksın.
- **Üç çeşit (üç kutu, her birinde küçük bir pasta çizimi):**
  1. **Basit kesir** — pay < payda — örnek `2/7` (pastanın az bir kısmı boyalı)
  2. **Bileşik kesir** — pay ≥ payda — örnek `8/5` (bir tam pasta + bir pastanın bir kısmı)
  3. **Tam sayılı kesir** — tam sayı + basit kesir — örnek `1 tam 3/5`
- **Okunuş kutusu:** "Önce paydayı söyle, sonra payı: 3/5 → beşte üç · 1/8 → sekizde bir"
- **Uyarı kutusu (ünlem işaretiyle):** "Parçalar EŞİT değilse kesir yazılamaz!" Yanına düzensiz
  bölünmüş bir karpuz çizimi ve üzerine çarpı.
- **Sıra sende:** "Bir pideyi 6 eşit dilime böl. 4 dilimini boya. Kesri yaz ve oku."

### B2 · Matematik — Kesirleri Karşılaştırma
Dosya: `Matematik/DefterNotlari/mat-kesir-karsilastirma.png`

- **Başlık:** Kesirleri Karşılaştırıyorum
- **Kural 1 kutusu:** "**Paydalar eşitse** → paya bak. Payı büyük olan büyüktür." Örnek: `6/11 > 2/11`
  Yanına iki eşit uzunlukta şerit, ikisi de 11 parçaya bölünmüş, biri 6 biri 2 parçası boyalı.
- **Kural 2 kutusu:** "**Birim kesirlerde (pay 1)** → paydaya bak. Paydası KÜÇÜK olan büyüktür."
  Örnek: `1/2 > 1/4 > 1/10` Yanına üç şerit: 2'ye, 4'e, 10'a bölünmüş, her birinin bir parçası boyalı.
  Parçaların küçüldüğü açıkça görünsün.
- **Hatırlatma (el çizimi, parmak işaretiyle):** "Payda büyüyünce parça küçülür!"
- **Çokluğun kesir kadarı şeması (iki adımlı ok):**
  "**1.** Çokluğu **paydaya BÖL** → bir parça kaç eder? → **2.** Çıkanı **payla ÇARP**"
  Örnek: 45 cevizin 2/9'u → 45 : 9 = 5 → 5 × 2 = **10 ceviz**
- **Sıra sende:** "28 kalemin 3/4'ü kaç kalemdir?" (cevap sayfada yazmasın)

### B3 · Fen — Maddenin Hâlleri
Dosya: `Fen/DefterNotlari/fen-maddenin-halleri.png`

- **Başlık:** Maddenin Hâlleri
- **Üç sütunlu büyük tablo.** Sütun başlıkları: KATI · SIVI · GAZ. Her sütunun üstünde bir çizim:
  katı için bir tahta küp, sıvı için bardakta su, gaz için şişmiş balon. Satırlar:
  | | KATI | SIVI | GAZ |
  |---|---|---|---|
  | Belirli şekli | var | yok (kabın şeklini alır) | yok |
  | Belirli hacmi | var | var | yok (her yere yayılır) |
  | Örnek | demir çivi | zeytinyağı | hava |
- **Tanecik çizimi (üç küçük kutu):** katıda noktalar sıkı ve düzenli; sıvıda yakın ama dağınık;
  gazda birbirinden çok uzak. Altına: "Katıda tanecikler titreşir ama yer değiştirmez."
- **Uyarı kutusu:** "Buz, su ve su buharı **aynı maddedir**: su. Yalnız hâlleri farklıdır."
- **Sıra sende:** "Mutfakta bir katı, bir sıvı, bir gaz bul ve defterine yaz."

### B4 · Fen — Isı ile Hâl Değişimi
Dosya: `Fen/DefterNotlari/fen-isi-ile-degisim.png`

- **Başlık:** Isı ile Hâl Değişimi
- **Ana şema (sayfanın yarısı):** Üç kutu yan yana: **KATI — SIVI — GAZ**.
  - Üstte soldan sağa giden oklar: KATI →(**erime**)→ SIVI →(**buharlaşma**)→ GAZ.
    Bu okların yanına kırmızı/turuncu küçük alev simgesi ve "**ISI ALIR**" yazısı.
  - Altta sağdan sola giden oklar: GAZ →(**yoğuşma**)→ SIVI →(**donma**)→ KATI.
    Bu okların yanına mavi kar tanesi simgesi ve "**ISI VERİR**" yazısı.
- **Dört küçük örnek çizim, adlarıyla:** eriyen dondurma (erime) · buz kalıbı (donma) ·
  ipteki çamaşır (buharlaşma) · terleyen bardak (yoğuşma)
- **Uyarı kutusu:** "Hâl değişiminde **madde değişmez**, yalnız hâli değişir."
- **Su döngüsü şeridi (sayfanın altı, ince bir kuşak):** deniz → güneş → buharlaşma → bulut →
  yoğuşma → yağmur → deniz. Döngü oklarla kapansın.
- **Sıra sende:** "Buzdolabından çıkan şişenin dışındaki damlalar nereden gelir? Bir cümleyle yaz."

---

## Yapılacaklar sırası

1. A bölümündeki 12 PNG'yi üret, verilen klasörlere koy.
2. Dört `etkinlik-sayfasi-yap` komutunu çalıştır, PDF'lerde resimlerin yerine oturduğunu gör.
3. B bölümündeki dört defter notunu çiz, `<Ders>/DefterNotlari/` altına koy (her biri 1 MB altı).
4. `defter-notlari.json`'a dört kayıt ekle.
5. Türkçe ve Sosyal'in defter notları bu brife **dâhil değil**; öğretmen isterse ayrıca istenecek.
