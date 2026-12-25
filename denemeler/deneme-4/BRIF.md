# Deneme-4 — soru yazım brifi (Codex için)

4. sınıf öğrencilerine uygulanacak **80 soruluk genel deneme sınavı**nın sorularını yazacaksın.
Sınav öğrencilere internet üzerinden, portaldaki deneme modülünden uygulanacak. Sorular **yazı olarak**
(resim dosyası değil) hazırlanır; tablo/grafik/şema gerekiyorsa **sayfanın içine SVG/HTML olarak çizilir**.
Biçim deneme-3 ile birebir aynıdır; **değişen tek şey kapsamdır** (5. bölüme bak).

## 1. Genel ölçüler

- 80 soru: Türkçe 1–20, Matematik 21–40, Sosyal Bilgiler 41–60, Fen Bilimleri 61–80.
- Dört seçenekli (A, B, C, D), tek doğru cevap.
- Süre 120 dakika. Hedef kitle 10 yaş, 4. sınıf.
- **Kapsam: yıllık planın 1–15. haftası.** Bu haftalardan sonraki konulardan soru sorulmaz.
- **Zorluk: özel okul sınavı seviyesi.** Her derste yaklaşık 4 kolay, 8 orta, 8 zor soru.
  - Zor soru = çok adımlı akıl yürütme, tabloyu/grafiği yorumlama, "hangisi **kesinlikle** doğrudur",
    "hangisi **söylenemez**", verilenden eksiği bulma, tersine düşünme (sonuçtan başlangıcı bulma),
    yapılan işlemdeki hatayı bulma.
  - Tek adımlı, küçük sayılı, ezber soru yazma. Ağır matematikte 4 basamaklı sayılar kullan.
- Dil 4. sınıf düzeyinde ve kısa cümlelerle olacak; üst sınıf kavramı (newton, sürtünme katsayısı,
  manyetik alan, enlem-boylam derecesi, yüzde, kesirli oran, yoğunluk) geçmeyecek.
- Okul adı, öğretmen adı, gerçek öğrenci adı geçmez. Soru içinde sıradan Türkçe adlar (Elif, Kerem…) kullanılabilir.
- Marka adı, gerçek kişi, çizgi film karakteri kullanılmaz.
- **Deneme-3'teki soruların hiçbiri tekrar edilmez.** Yazmaya başlamadan önce
  `denemeler/deneme-3/sorular-<ders>.js` dosyasını oku; aynı sayılarla aynı kurguyu kullanma, benzer
  metinleri yeniden yazma.

## 2. Çıktı biçimi

Her ders için ayrı dosya yazacaksın (hangisini yazacağın istemde söylenir):

- `denemeler/deneme-4/sorular-turkce.js`
- `denemeler/deneme-4/sorular-matematik.js`
- `denemeler/deneme-4/sorular-sosyal.js`
- `denemeler/deneme-4/sorular-fen.js`

Dosya biçimi (örnek; `turkce` yerine o dersin kimliği yazılır — **nesne adı `DENEME4_SORULAR`**):

```js
// Deneme-4 Türkçe soruları (1-20)
window.DENEME4_SORULAR = window.DENEME4_SORULAR || {};
window.DENEME4_SORULAR.turkce = [
  {
    no: 1,
    kazanim: "T.4.3.17.",
    zorluk: "orta",                       // kolay | orta | zor
    metin: "<p>Okuma metni ya da paragraf…</p>",   // isteğe bağlı
    gorsel: "<svg viewBox=\"0 0 520 220\">…</svg>", // isteğe bağlı, kodla çizim
    resim: "../deneme-3/resimler/ucurtma.jpg",     // isteğe bağlı, yalnız 4. bölümdeki listede olanlar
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
- Çeldiriciler gerçekçi olsun: tipik öğrenci hatası (işlem sırası, birimi atlama, kalanı unutma, metni yüzeysel okuma).
  "Hiçbiri", "Hepsi" seçeneği kullanılmaz.
- Dosya saf JavaScript olacak, `node --check` ile hatasız geçecek. Türkçe karakterler doğru (İ, ı, ş, ğ, ç, ö, ü).

## 3. Kodla çizim (`gorsel` alanı) kuralları

Tablo, sütun/çizgi grafiği, resimli grafik, sayı doğrusu, basamak tablosu, kroki, deney şeması, kavram şeması
→ **hepsi `gorsel` alanına SVG ya da `<table>` olarak yazılır.** Örnek dosya (üslup buradan alınacak):
`Baski/ornekler/deneme-3-gorsel-ornekleri.html`

- SVG'de `viewBox` olacak, `width/height` **yazılmayacak** (sayfa kendi ölçekler).
- Renkler: ana renk `#1d4ed8`, çizgi `#334155`, açık dolgu `#eff6ff` / `#dcfce7` / `#fef3c7`, kenarlık `#cbd5e1`.
  Mıknatıs çizimlerinde kutup renkleri: N kırmızı `#dc2626`, S mavi `#1d4ed8`.
- Yazı boyutu en az 13; SVG içindeki her yazı Türkçe ve doğru yazılmış olacak.
- Her `gorsel`in `role="img"` ve `aria-label` özelliği olacak (ekran okuyucu için kısa açıklama).
- Grafikteki sayılar soruda kullanılan sayılarla **birebir** aynı olacak.
- En az şu kadar kodla çizim olacak: Matematik 8, Sosyal 6, Fen 7, Türkçe 3.

## 4. Hazır resimler (`resim` alanı)

Deneme-4 için **yeni resim çizdirilmeyecek.** Deneme-3'ün resimleri yeniden kullanılır; yol başına
`../deneme-3/resimler/` yazılır ve uzantı **`.jpg`**'dir. Listede olmayan resim adı yazma, yeni resim isteme.

| Dosya | Sahnede ne var | Hangi ders |
|---|---|---|
| `../deneme-3/resimler/ucurtma.jpg` | Çayırda uçurtma yapan ve uçuran üç çocuk | Türkçe |
| `../deneme-3/resimler/mimar-usta.jpg` | Taş yontan usta, arkada kubbeli yapının ahşap iskelesi | Türkçe |
| `../deneme-3/resimler/koy-evi-gece.jpg` | Gece bir köy evi; sandık taşıyan iki kişi, kapıda şaşkın bir adam | Türkçe |
| `../deneme-3/resimler/manav-tezgahi.jpg` | Pazar tezgâhı: meyve kasaları, el terazisi, satıcı | Matematik |
| `../deneme-3/resimler/kirtasiye-raf.jpg` | Kırtasiye rafları, üst üste dizili defter kutuları | Matematik |
| `../deneme-3/resimler/depo-koliler.jpg` | Depoda paletlere dizilmiş koliler, koli taşıyan bir işçi | Matematik |
| `../deneme-3/resimler/kagni-cephane.jpg` | Karlı yolda kağnı ile cephane taşıyan kadın ve yanındaki çocuk | Sosyal |
| `../deneme-3/resimler/geleneksel-oyunlar.jpg` | Sokakta çember çeviren, ip atlayan, misket oynayan çocuklar | Sosyal |
| `../deneme-3/resimler/yer-sekilleri.jpg` | Uzaktan görünen dağ, vadi, ova, nehir ve kıyı bir arada | Sosyal |
| `../deneme-3/resimler/kayaclar.jpg` | Yan yana üç kayaç örneği: katmanlı, delikli, iri taneli parlak | Fen |
| `../deneme-3/resimler/fosil.jpg` | Taş üzerinde balık ve yaprak izi (fosil) | Fen |
| `../deneme-3/resimler/pazar-sepeti.jpg` | Sebze, meyve, süt, yumurta, ekmek dolu bir sepet | Fen |

Resimlerin üzerinde **hiçbir yazı, harf ya da sayı yoktur**; sayıyı ve adlandırmayı soru metninde ver.
Her derste bu resimlerden en az 2'si kullanılacak; **deneme-3'tekinden farklı bir soruyla** kullanılacak.

## 5. Ders ders kapsam (yıllık planın 1–15. haftası)

Deneme-3 ile aynı konular sürer; **aşağıda ⭐ ile işaretli konular deneme-4'te ilk kez sorulur** ve her derste
bu yeni konulardan **en az 4 soru** olur.

### Türkçe (1–20)
Temalar: 1. Çocuk Dünyası, 2. Millî Mücadele ve Atatürk, 3. Erdemler, 4. Millî Kültürümüz.
- **3 okuma metni yaz** (her biri 120–180 kelime, özgün; kitaptan alıntı değil) ve her metne 3–4 soru bağla:
  konu, ana fikir/ana duygu, başlık, metinden çıkarım, 5N1K, karakter özelliği, sebep-sonuç.
- ⭐ **Gerçek ve hayal ürünü ögeleri ayırt etme** (metindeki hangi olay gerçekte olabilir, hangisi olamaz).
- ⭐ **Örneklendirme cümlesi** ve benzetme/karşılaştırma cümlesiyle karışmasını ölçen sorular.
- ⭐ **Millî kültür konulu metin** (bayram, gelenek, el sanatı, türkü) üzerinden ana fikir ve çıkarım.
- Kalan sorular dil bilgisi ve kelime bilgisi: eş anlam, zıt anlam, eş sesli (sesteş), gerçek-mecaz-terim anlam,
  deyim ve atasözü anlamı, benzetme cümlesi, karşılaştırma cümlesi, sebep-sonuç cümlesi, duygu-düşünce ayrımı,
  öznel-nesnel yargı, sözlük sırası, hikâye unsurları (kahraman, yer, zaman, olay), yazım yanlışı bulma,
  noktalama (nokta, virgül, soru işareti, kesme işareti, büyük harf).
- Bu konulardan sorma: zamir, sıfat/zarf terimleri, zamanlar (geniş/şimdiki) adlandırması, özne-yüklem,
  bağlaçların yazımı (de/ki — henüz işlenmedi), form doldurma.

### Matematik (21–40)
- 4, 5 ve 6 basamaklı doğal sayıları okuma-yazma; bölük ve basamak, basamak değeri, çözümleme.
- En yakın onluğa/yüzlüğe yuvarlama; büyük-küçük sıralama; artan-azalan sayı örüntüsü ve kuralı.
- Dört basamaklı sayılarla toplama ve çıkarma; zihinden toplama-çıkarma; tahmin etme; çok adımlı problemler.
- Üç basamaklı × iki basamaklı çarpma; 10, 100, 1000 ile kısa yoldan çarpma; 5, 25, 50 ile kısa yoldan çarpma;
  çarpma problemleri.
- ⭐ **Bölme artık tam kapsamda ve en ağır konudur: 6–8 soru.**
  - Üç basamaklı sayıyı en çok iki basamaklı sayıya bölme (M.4.1.5.1.) — kalanlı bölmeler de olsun.
  - En çok dört basamaklı sayıyı bir basamaklı sayıya bölme (M.4.1.5.2.).
  - ⭐ Son üç basamağı sıfır olan sayıları 10, 100, 1000'e **zihinden** bölme (M.4.1.5.3.).
  - ⭐ Bölme işleminin sonucunu **tahmin etme** ve tahmini sonuçla karşılaştırma (M.4.1.5.4.).
  - Bölmede "bölünen = bölen × bölüm + kalan" ilişkisiyle **tersine düşünme** soruları (verilmeyen bölüneni bul,
    yapılan bölme işlemindeki hatayı bul, kalan en çok kaç olabilir).
  - En az 2 soru **çok adımlı bölme problemi** olsun (kutulara paylaştırma, kaç araç gerekir, artan kaç tane).
- Sorma: çarpma-bölme ilişkisiyle denklem kurma, eşitlikte verilmeyen değer, kesirler, ondalık gösterim, açı,
  çevre-alan, zaman ölçüleri, geometri — bunlar henüz işlenmedi.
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
- ⭐ **Doğal afetlere hazırlık (SB.4.3.6.): 4–5 soru.**
  - Deprem, sel, heyelan, çığ, yangın: hangi afette ne yapılır, ne yapılmaz.
  - **Deprem çantası** içeriği (gerekli–gereksiz ayrımı), toplanma alanı, çök-kapan-tutun, afet sonrası
    telefonu meşgul etmemek, aile afet planı ve buluşma noktası.
  - Evde önceden alınan önlemler: dolabı duvara sabitleme, yatağın üstünde ağır eşya bulundurmama,
    kaçış yolunu açık tutma, vana ve sigortanın yerini bilme.
  - En az 1 soru tablo/kroki yorumlama olsun (ör. krokide doğru toplanma alanını ya da güvenli köşeyi bulma).
- Sorma: Türkiye'nin coğrafi bölgeleri, enlem-boylam, harita ölçeği hesabı, ekonomik faaliyet türleri,
  teknolojik ürünlerin sınıflandırılması (4. ünite, henüz işlenmedi).

### Fen Bilimleri (61–80)
- Yer kabuğu ve kayaçlar; kayaçların ham madde olarak kullanımı; madenler; fosillerin oluşumu ve bize anlattıkları.
- Dünya'nın dönme ve dolanma hareketi farkı; gece-gündüz oluşumu; mevsimlerin oluşumu; gölge boyu değişimi.
- Besin içerikleri (karbonhidrat, protein, yağ, vitamin, mineral, su) ve görevleri; besin etiketi/tablo okuma;
  tazelik, son kullanma tarihi, dengeli beslenme; alkol ve sigaranın zararları, pasif içicilik.
- Kuvvetin etkileri: cisimleri hareket ettirme, durdurma, hızlandırma-yavaşlatma, yönünü ve şeklini değiştirme.
- ⭐ **Mıknatıslar (F.4.3.2.1.–F.4.3.2.4.): 4–5 soru.**
  - Mıknatısın iki kutbu (N–S); aynı kutuplar iter, farklı kutuplar çeker.
  - Mıknatısın çektiği maddeler (demir, nikel; çelik ataş) ve çekmedikleri (plastik, tahta, cam, kâğıt,
    alüminyum folyo, bakır). **Deney kurgusu ve sonuç tablosu yorumlama** soruları yaz.
  - Mıknatısın uzaktan ve ince engelin arkasından (kâğıt, plastik, cam bardak) etki etmesi; kalın engelde etkinin
    zayıflaması.
  - Günlük yaşamda kullanımı: buzdolabı kapağı, pusula, hoparlör, çanta kilidi, kaldırma vinci, kalem kutusu,
    hurda ayırma.
  - "Manyetik alan", "manyetizma", "indükleme" gibi terimler **kullanılmaz**.
- ⭐ **Maddeyi niteleyen temel özellikler (F.4.4.1.1.): 2–3 soru.**
  - Beş duyu ile belirlenen özellikler: renk, koku, tat, sertlik-yumuşaklık, pürüzlülük, parlaklık, esneklik,
    saydamlık, ses verme.
  - Hangi özelliğin hangi duyuyla belirlendiği; tadına bakmanın güvenli olmadığı durumlar;
    özelliklerinden yola çıkarak maddeyi tanıma (tablo yorumlama).
  - **Kütle ve hacim ölçme, birimler (gram, litre) sorulmaz** — 17. haftada işlenecek.
- Sorma: sürtünme, newton birimi, maddenin hâlleri ve hâl değişimi, ısı-sıcaklık, ışık-ses, karışımlar.

## 6. Bitirmeden önce kendin kontrol et

1. Soru sayısı tam mı, `no` numaraları doğru aralıkta mı?
2. Her sorunun tek bir doğru cevabı var mı? Çeldiricilerden biri de doğru olmuyor mu?
3. Matematikte bütün işlemleri **yeniden hesapla** (özellikle bölmelerde kalanı kontrol et:
   bölen × bölüm + kalan = bölünen, kalan < bölen); grafikteki sayılarla soru metni uyuşuyor mu?
4. `dogru` harf dağılımı dengeli mi?
5. 1–15. hafta dışından konu kaçmış mı? ⭐ konulardan en az 4'er soru var mı?
6. Deneme-3'teki bir soru tekrar edilmiş mi?
7. `node --check denemeler/deneme-4/sorular-<ders>.js` hatasız mı?
8. Türkçe yazım ve noktalama doğru mu?
