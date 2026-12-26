# Deneme-3 — soru yazım brifi (Codex için)

4. sınıf öğrencilerine hafta sonu uygulanacak **80 soruluk genel deneme sınavı**nın sorularını yazacaksın.
Sınav öğrencilere internet üzerinden, portaldaki deneme modülünden uygulanacak. Sorular **yazı olarak** (resim
dosyası değil) hazırlanır; tablo/grafik/şema gerekiyorsa **sayfanın içine SVG/HTML olarak çizilir**.

## 1. Genel ölçüler

- 80 soru: Türkçe 1–20, Matematik 21–40, Sosyal Bilgiler 41–60, Fen Bilimleri 61–80.
- Dört seçenekli (A, B, C, D), tek doğru cevap.
- Süre 120 dakika. Hedef kitle 10 yaş, 4. sınıf.
- **Kapsam: yıllık planın 1–14. haftası.** Bu haftalardan sonraki konulardan soru sorulmaz.
- **Zorluk: özel okul sınavı seviyesi.** Her derste yaklaşık 4 kolay, 8 orta, 8 zor soru.
  - Zor soru = çok adımlı akıl yürütme, tabloyu/grafiği yorumlama, "hangisi **kesinlikle** doğrudur",
    "hangisi **söylenemez**", verilenden eksiği bulma, tersine düşünme (sonuçtan başlangıcı bulma),
    yapılan işlemdeki hatayı bulma.
  - Tek adımlı, küçük sayılı, ezber soru yazma. Ağır matematikte 4 basamaklı sayılar kullan.
- Dil 4. sınıf düzeyinde ve kısa cümlelerle olacak; üst sınıf kavramı (newton, sürtünme katsayısı,
  enlem-boylam derecesi, yüzde, kesirli oran) geçmeyecek.
- Okul adı, öğretmen adı, gerçek öğrenci adı geçmez. Soru içinde sıradan Türkçe adlar (Elif, Kerem…) kullanılabilir.
- Marka adı, gerçek kişi, çizgi film karakteri kullanılmaz.

## 2. Çıktı biçimi

Her ders için ayrı dosya yazacaksın (hangisini yazacağın istemde söylenir):

- `denemeler/deneme-3/sorular-turkce.js`
- `denemeler/deneme-3/sorular-matematik.js`
- `denemeler/deneme-3/sorular-sosyal.js`
- `denemeler/deneme-3/sorular-fen.js`

Dosya biçimi (örnek; `turkce` yerine o dersin kimliği yazılır):

```js
// Deneme-3 Türkçe soruları (1-20)
window.DENEME3_SORULAR = window.DENEME3_SORULAR || {};
window.DENEME3_SORULAR.turkce = [
  {
    no: 1,
    kazanim: "T.4.3.17.",
    zorluk: "orta",                       // kolay | orta | zor
    metin: "<p>Okuma metni ya da paragraf…</p>",   // isteğe bağlı
    gorsel: "<svg viewBox=\"0 0 520 220\">…</svg>", // isteğe bağlı, kodla çizim
    resim: "resimler/ucurtma.png",        // isteğe bağlı, yalnız 4. bölümdeki listede olanlar
    govde: "Bu metne göre aşağıdakilerden hangisi söylenemez?",
    siklar: [
      "Birinci seçenek",
      "İkinci seçenek",
      "Üçüncü seçenek",
      "Dördüncü seçenek"
    ],
    dogru: "C",
    cozum: "Metnin ikinci paragrafında … denildiği için C seçeneği yanlıştır."
  }
  // … 20 soru
];
```

Kurallar:
- `no` alanı sınavdaki gerçek soru numarasıdır (Matematik 21'den, Sosyal 41'den, Fen 61'den başlar).
- `govde`, `metin`, `siklar` içinde HTML yazılabilir (`<p>`, `<b>`, `<br>`, `<ul>`, `<table>`); betik (script),
  dış bağlantı, `onclick` gibi şeyler **yasak**.
- `cozum` 1–3 kısa cümle, çocuğun anlayacağı dille; "neden doğru" ve gerekiyorsa "neden öbürü yanlış".
- `dogru` harfleri ders içinde dengeli dağılsın (her harf 4–6 kez); arka arkaya üçten fazla aynı harf olmasın.
- Çeldiriciler gerçekçi olsun: tipik öğrenci hatası (işlem sırası, birimi atlama, metni yüzeysel okuma).
  "Hiçbiri", "Hepsi" seçeneği kullanılmaz.
- Dosya saf JavaScript olacak, `node --check` ile hatasız geçecek. Türkçe karakterler doğru (İ, ı, ş, ğ, ç, ö, ü).

## 3. Kodla çizim (`gorsel` alanı) kuralları

Tablo, sütun/çizgi grafiği, resimli grafik, sayı doğrusu, basamak tablosu, kroki, deney şeması, kavram şeması
→ **hepsi `gorsel` alanına SVG ya da `<table>` olarak yazılır.** Örnek dosya (üslup buradan alınacak):
`Baski/ornekler/deneme-3-gorsel-ornekleri.html`

- SVG'de `viewBox` olacak, `width/height` **yazılmayacak** (sayfa kendi ölçekler).
- Renkler: ana renk `#1d4ed8`, çizgi `#334155`, açık dolgu `#eff6ff` / `#dcfce7` / `#fef3c7`, kenarlık `#cbd5e1`.
- Yazı boyutu en az 13; SVG içindeki her yazı Türkçe ve doğru yazılmış olacak.
- Her `gorsel`in `role="img"` ve `aria-label` özelliği olacak (ekran okuyucu için kısa açıklama).
- Grafikteki sayılar soruda kullanılan sayılarla **birebir** aynı olacak.
- En az şu kadar kodla çizim olacak: Matematik 8, Sosyal 6, Fen 6, Türkçe 3.

> **2026-12-26 öğretmen düzeltmesi (alttaki eski maddelerden önce gelir):** metin ve resimler günümüz Türkiye'sini
> yansıtır (apartman, park, hızlı tren, bilim şenliği; köy/eski zaman sahnesi yalnız tarih konusunda). Türkçede
> **öznel-nesnel** ve **de/da bağlacı** sorulmaz (işlenmedi). Her soruda, yakışıyorsa, ilgili bir görsel olur;
> resim cevabı ele vermez, metinle çelişmez. Resimler `resimler/` klasöründeki `.jpg` dosyalarıdır.

## 4. Hazır resimler (`resim` alanı)

Aşağıdaki 12 resim ayrıca çizdirilip `denemeler/deneme-3/resimler/` klasörüne konacak. Soru yazarken bu
resimlerden yararlan; **listede olmayan resim adı yazma**, yeni resim isteme.

| Dosya | Sahnede ne var | Hangi ders |
|---|---|---|
| `resimler/ucurtma.png` | Çayırda uçurtma yapan ve uçuran üç çocuk | Türkçe |
| `resimler/mimar-usta.png` | Taş yontan usta, arkada kubbeli yapının ahşap iskelesi | Türkçe |
| `resimler/koy-evi-gece.png` | Gece bir köy evi; sandık taşıyan iki kişi, kapıda şaşkın bir adam | Türkçe |
| `resimler/manav-tezgahi.png` | Pazar tezgâhı: meyve kasaları, el terazisi, satıcı | Matematik |
| `resimler/kirtasiye-raf.png` | Kırtasiye rafları, üst üste dizili defter kutuları | Matematik |
| `resimler/depo-koliler.png` | Depoda paletlere dizilmiş koliler, koli taşıyan bir işçi | Matematik |
| `resimler/kagni-cephane.png` | Karlı yolda kağnı ile cephane taşıyan kadın ve yanındaki çocuk | Sosyal |
| `resimler/geleneksel-oyunlar.png` | Sokakta çember çeviren, ip atlayan, misket oynayan çocuklar | Sosyal |
| `resimler/yer-sekilleri.png` | Uzaktan görünen dağ, vadi, ova, nehir ve kıyı bir arada | Sosyal |
| `resimler/kayaclar.png` | Yan yana üç kayaç örneği: katmanlı, delikli, iri taneli parlak | Fen |
| `resimler/fosil.png` | Taş üzerinde balık ve yaprak izi (fosil) | Fen |
| `resimler/pazar-sepeti.png` | Sebze, meyve, süt, yumurta, ekmek dolu bir sepet | Fen |

Resimlerin üzerinde **hiçbir yazı, harf ya da sayı yoktur**; sayıyı ve adlandırmayı soru metninde ver.
Her derste bu resimlerden en az 2'si kullanılacak.

## 5. Ders ders kapsam (yıllık planın 1–14. haftası)

### Türkçe (1–20)
Temalar: 1. Çocuk Dünyası, 2. Millî Mücadele ve Atatürk, 3. Erdemler, 4. Millî Kültürümüz (ilk metin).
- **3 okuma metni yaz** (her biri 120–180 kelime, özgün; kitaptan alıntı değil) ve her metne 3–4 soru bağla:
  konu, ana fikir/ana duygu, başlık, metinden çıkarım, 5N1K, karakter özelliği, sebep-sonuç.
  Metinler yukarıdaki resimlerle uyumlu olabilir (uçurtma, usta, köy evi).
- Kalan sorular dil bilgisi ve kelime bilgisi: eş anlam, zıt anlam, eş sesli (sesteş), gerçek-mecaz anlam,
  deyim ve atasözü anlamı, **benzetme cümlesi**, **karşılaştırma cümlesi**, **sebep-sonuç cümlesi**,
  duygu-düşünce ayrımı, sözlük sırası, hikâye unsurları (kahraman, yer, zaman, olay),
  yazım yanlışı bulma, noktalama (nokta, virgül, soru işareti, kesme işareti, büyük harf).
- Bu konulardan sorma: zamir, sıfat/zarf terimleri, zamanlar (geniş/şimdiki) adlandırması, özne-yüklem.

### Matematik (21–40)
- 4, 5 ve 6 basamaklı doğal sayıları okuma-yazma; bölük ve basamak, basamak değeri, çözümleme.
- En yakın onluğa/yüzlüğe yuvarlama; büyük-küçük sıralama; artan-azalan sayı örüntüsü ve kuralı.
- Dört basamaklı sayılarla toplama ve çıkarma; zihinden toplama-çıkarma (100'ün katları); tahmin etme.
- Toplama-çıkarma problemleri (çok adımlı).
- Üç basamaklı sayı × iki basamaklı sayı çarpma; çarpanların yer değiştirmesi; 10, 100, 1000 ile
  kısa yoldan ve zihinden çarpma; 5, 25, 50 ile kısa yoldan çarpma; çarpma problemleri.
- Bölme yeni konu olduğu için **en çok 2 soru**: üç basamaklı ÷ iki basamaklı, dört basamaklı ÷ bir basamaklı.
- Sorma: kesirler, ondalık gösterim, açı, çevre-alan, zaman ölçüleri, geometri — bunlar henüz işlenmedi.
- En az 5 soru tablo/grafik/sayı doğrusu/şekil örüntüsü içersin.

### Sosyal Bilgiler (41–60)
- Resmî kimlik belgesi ve kişisel kimlik bilgileri (örnek kimlik tablosu kodla çizilir; gerçek kimlik numarası yazılmaz).
- Yaşam olaylarını kronolojik sıralama (zaman şeridi kodla çizilir).
- Bireysel ilgi, ihtiyaç ve yetenek ayrımı; empati; farklılıklara saygı.
- Aile tarihi çalışmasında sözlü/yazılı/görsel kaynak ve nesne ayrımı; soy ağacı.
- Millî kültür ögeleri (yemek, giysi, el sanatı, bayram, düğün, türkü); geleneksel çocuk oyunlarının
  bugünküyle karşılaştırılması (değişen ve süren yönler).
- Millî Mücadele'nin önemi ve kahramanlık örnekleri (Atatürk resmi çizdirilmez; metinle anlatılır).
- Konum: göreli konum, yön bulma, kroki okuma ve çizme kuralları (kuş bakışı, yön oku, simge).
- Doğal ve beşerî unsur ayrımı; hava olayları ve resimli grafik okuma; yer şekilleri (dağ, ova, vadi, plato,
  nehir, göl, kıyı) ile nüfusun ilişkisi.
- Sorma: Türkiye'nin coğrafi bölgeleri, enlem-boylam, harita ölçeği hesabı, ekonomik faaliyet türleri.

### Fen Bilimleri (61–80)
- Yer kabuğu ve kayaçlar; kayaçların ham madde olarak kullanımı; madenler; fosillerin oluşumu ve bize anlattıkları.
- Dünya'nın dönme ve dolanma hareketi farkı; gece-gündüz oluşumu; mevsimlerin oluşumu; gölge boyu değişimi.
- Besin içerikleri (karbonhidrat, protein, yağ, vitamin, mineral, su) ve görevleri; su ve mineralin her
  besinde bulunması; besin etiketi/tablo okuma.
- Besinlerin tazeliği ve doğallığı; son kullanma tarihi; dengeli beslenme ve öğün planlama.
- Alkol ve sigara kullanımının zararları; pasif içicilik.
- Kuvvetin etkileri: cisimleri hareket ettirme, durdurma, hızlandırma-yavaşlatma, yönünü ve şeklini değiştirme
  (itme-çekme örnekleri, yay, hamur, sünger).
- Sorma: mıknatıs, sürtünme, newton birimi, madde hâlleri, ışık-ses — henüz işlenmedi ya da kapsam dışı.

## 6. Bitirmeden önce kendin kontrol et

1. Soru sayısı tam mı, `no` numaraları doğru aralıkta mı?
2. Her sorunun tek bir doğru cevabı var mı? Çeldiricilerden biri de doğru olmuyor mu?
3. Matematikte bütün işlemleri **yeniden hesapla**; grafikteki sayılarla soru metni uyuşuyor mu?
4. `dogru` harf dağılımı dengeli mi?
5. 1–14. hafta dışından konu kaçmış mı?
6. `node --check denemeler/deneme-3/sorular-<ders>.js` hatasız mı?
7. Türkçe yazım ve noktalama doğru mu?
