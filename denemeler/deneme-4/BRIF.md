# Deneme-4 (yenilenmiş) — soru yazım brifi (Codex için)

4. sınıf öğrencilerine uygulanacak **80 soruluk genel deneme sınavı**nı **baştan yazıyorsun**. Eski deneme-4 soruları
iptal edildi: öğrenciler deneme-3'te çok zorlandı, bu sınav **belirgin biçimde daha kolay** olacak.
Sınav internet üzerinden uygulanır; sorular yazı olarak hazırlanır, tablo/grafik/şema sayfaya SVG/HTML çizilir.

## 1. Genel ölçüler

- 80 soru: Türkçe 1–20, Matematik 21–40, Sosyal Bilgiler 41–60, Fen Bilimleri 61–80. Dört seçenek, tek doğru cevap.
- Süre 120 dakika. Hedef kitle 10 yaş, 4. sınıf; orta düzeyde bir öğrenci soruların üçte ikisini yapabilmeli.
- **Kapsam: yıllık planın 1–15. haftası.** Sonraki konulardan soru sorulmaz.
- **Zorluk dağılımı, her derste: 8 kolay, 9 orta, 3 zor.** İlk iki soru kolay olsun; zorlar arka arkaya gelmesin.
  - Kolay = kitaptaki temel bilgiyi tanıma ya da tek adım. Orta = iki adım ya da kısa tablo okuma.
  - Zor = en çok üç adım ya da "hangisi söylenemez". Bilmece gibi, tuzaklı, çok koşullu soru yazma.
- **Kısa yaz:** okuma metni dışında bir sorunun metni + sorusu en çok 45 kelime; cümle en çok 14 kelime.
  Olumsuz kök ("söylenemez", "değildir") ders başına en çok 4 soru; olumsuz sözcük `<b>` ile yazılır.
- Kaynak: istemde verilen **harita dosyası** (MEB çalışma kitabından çıkarılan konular ve uygun sorular). Soruların en az
  12'si haritadaki bir maddeden **uyarlanır**: kurgu, sayı, ad ve cümle değişir. Kitabın cümlesi aynen yazılmaz.
- Dil sade; üst sınıf kavramı (newton, sürtünme, manyetik alan, enlem-boylam, yüzde, kesir, yoğunluk) geçmez.
- Okul, öğretmen, gerçek öğrenci adı; marka, gerçek kişi, çizgi film karakteri geçmez (Atatürk'ün adı geçebilir, söz atfedilmez).
- Deneme-3'teki (`denemeler/deneme-3/sorular-<ders>.js`) sorular tekrar edilmez.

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
    resim: "resimler/agac-dikme.jpg",  // isteğe bağlı, yalnız 4. bölümdeki listede olanlar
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
- En az şu kadar kodla çizim olacak: Matematik 6, Sosyal 5, Fen 5, Türkçe 2. Çizim sade ve kolay okunur olsun.

## 4. Resimler (`resim` alanı)

Yol `resimler/<ad>.jpg` diye yazılır. Aşağıdaki resimlerin o derse ait olanlarının **hepsi** birer soruda kullanılır; her
resim en çok bir soruda (Türkçe'de bir metnin ilk sorusunda). `resimAciklama` zorunludur. Resimlerde yazı yoktur.
Listede olmayan resim adı yazma. Resimde ne olduğundan emin olmadığın ayrıntıyı (adet, renk) sorma.

| Ad | Ders | Resimde ne var |
|---|---|---|
| agac-dikme | Türkçe | Okul bahçesinde fidan sulayan kız, küçük kürekle toprak kazan erkek çocuk, elinde fidan tutan öğretmen |
| ebru-atolyesi | Türkçe | Ebru teknesi başında yaşlı usta ve boyanmış kâğıdı kaldıran kız |
| kirpi-sincap | Türkçe | Yağmurlu sonbahar ormanında büyük mantarın altında çay içen atkılı kirpi ile sincap |
| firin | Matematik | Ekmek ve simitleri kasalara dizen fırıncı |
| gezi-otobus | Matematik | Otobüslerin önünde sıraya giren öğrenciler ve öğretmen |
| deprem-cantasi | Sosyal | Açık çanta; çevresinde el feneri, su, düdük, ilk yardım kutusu, battaniye, radyo, konserve |
| cok-kapan-tutun | Sosyal | Sınıfta sıranın altında çökmüş, başını koruyan ve sıranın ayağını tutan çocuk |
| aile-albumu | Sosyal | Nine ile torun fotoğraf albümüne bakıyor; masada gaz lambası, cep saati, kahve değirmeni |
| dogal-beseri | Sosyal | Dağ, göl, nehir, orman; taş köprü, yol, araba ve evler |
| miknatis | Fen | At nalı mıknatısa yapışmış çivi ve ataşlar; masada duran kalem, silgi, cam bilye, plastik cetvel |
| kaleci | Fen | Kendisine gelen topu elleriyle yakalayan kaleci çocuk |
| kahvalti | Fen | Süt, haşlanmış yumurta, peynir, ekmek, domates, salatalık, elma |

## 5. Ders ders kapsam (yıllık planın 1–15. haftası)

Deneme-3 ile aynı konular sürer; **aşağıda ⭐ ile işaretli konular deneme-4'te ilk kez sorulur** ve her derste
bu yeni konulardan **en az 4 soru** olur.

### Türkçe (1–20)
Temalar: 1. Çocuk Dünyası, 2. Millî Mücadele ve Atatürk, 3. Erdemler, 4. Millî Kültürümüz.
- **3 okuma metni yaz** (her biri **70–100 kelime**, özgün; kitaptan alıntı değil) ve her metne 3 soru bağla:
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
- Dört basamaklı sayılarla toplama ve çıkarma; zihinden toplama-çıkarma; tahmin etme; en çok iki adımlı problemler.
- Üç basamaklı × iki basamaklı çarpma; 10, 100, 1000 ile kısa yoldan çarpma; 5, 25, 50 ile kısa yoldan çarpma;
  çarpma problemleri.
- ⭐ **Bölme: 4 soru** (2 kolay, 2 orta).
  - Üç basamaklı sayıyı en çok iki basamaklı sayıya bölme (M.4.1.5.1.) — kalanlı bölmeler de olsun.
  - En çok dört basamaklı sayıyı bir basamaklı sayıya bölme (M.4.1.5.2.).
  - ⭐ Son üç basamağı sıfır olan sayıları 10, 100, 1000'e **zihinden** bölme (M.4.1.5.3.).
  - ⭐ Bölme işleminin sonucunu **tahmin etme** ve tahmini sonuçla karşılaştırma (M.4.1.5.4.).
  - Bölmede "bölünen = bölen × bölüm + kalan" ilişkisiyle en çok 1 **tersine düşünme** sorusu (verilmeyen bölüneni bul,
    yapılan bölme işlemindeki hatayı bul, kalan en çok kaç olabilir).
  - Bölme **problemi sorulmaz** (M.4.1.5.6., 16. hafta): paylaştırma, kaç araç gerekir, artan kaç tane gibi.
- Sorma: çarpma-bölme ilişkisiyle denklem kurma, eşitlikte verilmeyen değer, kesirler, ondalık gösterim, açı,
  çevre-alan, zaman ölçüleri, geometri — bunlar henüz işlenmedi.
- En az 6 soru tablo/grafik/sayı doğrusu/şekil örüntüsü içersin. Sayılar elde ve onluk bozmayı abartmasın.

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
- ⭐ **Mıknatıslar (F.4.3.2.1. ve F.4.3.2.2.): 4 soru.** 2.3 ve 2.4 henüz işlenmedi, sorulmaz.
  - Mıknatısın iki kutbu (N–S); aynı kutuplar iter, farklı kutuplar çeker.
  - Mıknatısın çektiği maddeler (demir, nikel; çelik ataş) ve çekmedikleri (plastik, tahta, cam, kâğıt,
    alüminyum folyo, bakır). **Deney kurgusu ve sonuç tablosu yorumlama** soruları yaz.
  - Mıknatısın günlük yaşamdaki kullanım alanları ve engel arkasından etkisi **sorulmaz**.
  - "Manyetik alan", "manyetizma", "indükleme" gibi terimler **kullanılmaz**.
- Sorma: maddeyi niteleyen özellikler (F.4.4.1.1., henüz işlenmedi), sürtünme, newton birimi, maddenin hâlleri ve hâl değişimi, ısı-sıcaklık, ışık-ses, karışımlar.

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
