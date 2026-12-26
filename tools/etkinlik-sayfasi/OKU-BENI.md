# Etkinlik sayfaları (basılı, 2 × A4)

Öğretmenin isteği (2026-11-21): defter notu olan her konu için **2 sayfalık, çıktıya hazır etkinlik sayfası**.
A4 verimli kullanılır (iki sütun, sıkı satır arası), her konunun ayrı cevap anahtarı vardır.
Baskı materyalidir: portala/siteye gönderilmez.

## Yeni tasarım (öğretmenin kararı 2026-12-22)

Yeni konu dosyaları kendiliğinden yeni tasarımla basılır:

- **Gövde 12 pt** (eskiden 11 pt); bütün yazılar bir derece büyüdü, çizgi ve kutu yükseklikleri de arttı.
- **Problem, işlem, kareli, kavram, sema, grafik blokları tek sütuna yayılır** (`genis` yazmaya gerek yok;
  `genis: false` ile iki sütuna sokulabilir). Çözüm alanı varsayılan **34 mm** ve içinde yazı çizgileri var.
- **Somutlaştırıcı görsel bloklar:** `kavram`, `sema`, `grafik` (aşağıdaki tabloda). Her yeni kâğıtta en az biri olur.
- **Soru başına küçük resim:** `problem`, `coktan` ve `yaz` sorularının her birine `gorsel: 'Baski/_Kaynaklar/<Ders adı>/<Konu>/resim/<ad>.png'`
  (+ `gorselGen?: '24mm'`) yazılabilir; resim sorunun sağına oturur, yazı etrafından akar, çözüm kutusu altına iner.
  Dar sütunda 20 mm, tek sütunda 22–26 mm iyi durur. Resim **siyah-beyaz PNG çizgi resim** olur (önce Canva, sonra Codex);
  elle kodlanmış SVG sahne yasaktır (öğretmenin 2026-12-19 kararı). Resim dosyası yoksa kesik çizgili yer tutucu basılır,
  araç `resim yok` uyarısı verir — kâğıt yine çıkar. Süs resmi konmaz: resim soruda geçen nesneyi/durumu gösterir.
  Resmin çevresindeki beyaz boşluk basımda kendiliğinden kırpılır (`tools/resim-kirp.mjs`, kes-yapıştırla ortak):
  aynı mm'de resim daha büyük görünür; kırpılmış kopya `<ad>.kirpik.png` olarak yanına yazılır, kaynak değişmez.
- **Açıklayıcı soru cümlesi:** kestirme soru yazılmaz; araç kısa problem/soru cümlelerini uyarır.
- **Soru sayısı azalır, sayfa yine 2 A4 kalır** (öğretmenin kararı). Doluluk hedefi yine %85–100.

2026-12-22'den önceki konu dosyalarının başında `tasarim: 1` yazar: o kâğıtlar eski punto ve düzende basılır,
**bu satır silinmez**. Eski bir kâğıdı yeni tasarıma almak öğretmenin kararıdır (satır silinir, sayfa yeniden dengelenir).

## Basmak

```
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs   # tek konu
node tools/etkinlik-sayfasi-yap.mjs --hepsi                            # hepsi (~4 dk)
```

Çıktı (2026-12-13'ten beri konu konu): `Baski/<Ders adı>/<Konu>/<Başlık> (etkinlik).pdf` +
`<Başlık> (etkinlik - cevap anahtarı).pdf`; PDF'in kaynağı olan HTML konu klasörünün `kaynak/` alt klasöründedir. Konu klasörünün adı konu dosyasındaki `konu:` alanından (yoksa başlığın
"—" öncesinden) gelir; aynı konunun kâğıdı, cevap anahtarı, tahta sürümü, defter notu ve kes-yapıştırı tek klasördedir.
Yol kuralı tek yerde: `tools/baski-yolu.mjs`.
Araç her konu için **doluluk** yazar (`%95 / %90(78)` = 1. sayfa %95, 2. sayfa %90, kısa sütun %78).
Hedef her sayfada %85–100; `TAŞMA` çıkarsa blok çıkarılır ya da kısaltılır. `hesap hatası` çıkarsa
metindeki “a + b = [c]” eşitliği yanlıştır. `--onizleme=<klasör>` PNG önizleme verir.

## Tahta sürümü (öğretmenin isteği, 2026-11-30)

Her etkinlik sayfası basılınca **tahta sürümü de üretilir** (kâğıt dağıtılırken tahtada bölüm bölüm, cevaplar tek tek açılır):

```
node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs   # tek konu
node tools/tahta-sunum-yap.mjs --hepsi                           # hepsi
```

Çıktı (2026-12-13'ten beri kâğıdın yanında): `Baski/<Ders adı>/<Konu>/<Başlık> (etkinlik - tahta).html`; konu dosyasında
`tahtaTur: 'ödev'` ya da `'değerlendirme'` türü, `tahtaAd` dosya adını değiştirir. Kâğıdı elle yapılmış ödev/değerlendirmelerin
tahta konu dosyaları `tools/tahta-sunum/` içindedir (`--hepsi` onları da üretir; kâğıt basılmaz). Bloğa `ustHtml` (SVG
harita/şema) ve `ustYan: true` yazılabilir. Aynı konu dosyasını okur; eşleştirme harfleri, kelime avı ve
sınıflandırma sırası kâğıttakiyle aynıdır (`karistir`/`kelimeAvi` iki araçta da aynı kalmalı). Çok sorulu bloklarda
her soru ayrı ekrandır. `kaydırma gerekir` uyarısı hata değildir (tahtada kaydırılır). Şanslı numara listesi
`Baski/Ayarlar/sinif-listesi.json` (yerel; depoya girmez). Konu dosyasına `tahtaCss` yazılırsa yalnız tahtaya eklenir.

**Problem çözümü defterdeki gibi (öğretmenin isteği 2026-12-25):** `cozum` metni tahtada numaralı adımlara ayrılır
(ayraçlar: `;`, nokta+boşluk, virgül+rakam; sayı içindeki nokta bölmez). Her adım ayrı açılır — "Sonraki cevap" bir adım
ilerler. Adımın içindeki işlem **alt alta** (defterdeki gibi, basamaklar hizalı, binlik ayracı yok) basılır; yalnız iki
terimi de 100'den küçük toplama/çıkarma yan yana kalır. **Bölme**, çocuklara öğretildiği gibi bölme köşesiyle çizilir
(`kareli-islem.js`, kâğıtla ortak); metindeki sonuç gerçek bölümle uyuşmazsa (kalanlı anlatım) köşe yerine alt alta
düzene düşer. Eşitlikten önceki açıklama adımın üstünde, sonrasındaki birim sonucun yanında durur. Konu dosyasında
değişiklik gerekmez; `cozum`'u adım adım yazmak yeter.

## Anlatım ekranları — şemayla örnek çözüm (öğretmenin isteği 2026-12-25)

Yeni bir problem türüne girerken tahtada önce somutlaştırılmış bir örnek gösterilsin diye, konu dosyasının **en üst
düzeyine** (ders/konu/baslik ile aynı seviye) `tahtaAnlatim` yazılır. **Yalnız tahtada** görünür; basılı kâğıda girmez.
Sunumun en başında, bölümler listesinde "Anlatım" başlığı altında durur. Her adım ayrı ekrandır ("Adım 3/7").
Her anlatım bloğuna bir şema eklenir (`serit`, `yol`, `dizi` veya `terazi`).

Bir adımın `goster` listesi o ekranda görünecek parçaları belirler. `goster` yoksa önceki adımın listesi kullanılır.
Yeni beliren parçalar hafifçe büyüyerek veya belirerek gelir. `prefers-reduced-motion` bu hareketleri kapatır.
`islem` verilirse çözüm adımı defterdeki düzende (bölme köşesi veya alt alta) açık gösterilir.

### Şerit (`serit`)

```js
tahtaAnlatim: [{
  baslik: '1) Toplam verilmişse',
  s: 'Problem cümlesi (her adımda üstte durur)',
  serit: {
    birimAd: 'bilye',
    satirlar: [{ ad: 'Elif', birim: 1 }, { ad: 'Mert', birim: 3, ek: 14 }], // ek: +fazla parça, −eksik parça
    toplam: 84,   // ya da  fark: 96
  },
  adimlar: [
    { yazi: 'Tahtada söylenecek cümle.', goster: ['satir0'] },
    { yazi: '…', goster: ['satir0', 'satir1', 'toplam'], islem: '84:4' },
  ],
}]
```

`satir0`, `satir1`, … ilgili satırın şeritlerini açar. `ek`, `toplam` ve `fark` ilgili parça ve ayraçları gösterir.
Karşılaştırma problemlerinde satıra sayısal `deger` ve isteğe bağlı `degerYazi` metni eklenebilir
(`{ ad: '4 kg kutu', birim: 4, deger: 240, degerYazi: '240 lira' }`). `deger0`, `deger1`, … ilgili satırın
ucundaki küçük ayracı açar ve varsa `degerYazi` metnini, aksi halde `deger` değerini gösterir. `birim` açıldığında
bu satırın kutularına sayısal `deger / birim` (örnekte 60) yazılır. Kendi sayısal değeri olmayan satırlar ortak
birim değerini kullanır.
`toplam` ve `fark` isteğe bağlıdır. Örnekler `mat-kat-problemleri.mjs` ve `mat-birim-fiyat.mjs` dosyalarındadır.

### Yol (`yol`)

```js
yol: { tur: 'acik', aralik: 20, uclar: 2, nesneAd: 'fidan', nesneSekil: 'nokta', toplamYazi: '180 m', aralikYazi: '9 m' }
```

- `cizgi` yolu ve `toplamYazi` ölçüsünü, `aralik` çentikleri, aralık sayısını ve varsa `aralikYazi` değerini açar.
- `nokta` açık yolda iç nesneleri, `uc` ise uç nesnelerini açar. `uclar: 2` iki ucu, `1` sol ucu, `0` uçsuz yolu seçer.
- `tur: 'kapali'` çember çizer. `nokta` çemberde aralık sayısı kadar nesne açar ve `uc` etkisizdir.
- `aralik` 1–30 olabilir. `nesneSekil: 'kesim'` kesik çizgi kullanır. Açık yolda `etiketler` varsa uçlar dahil
  nesne sayısı kadar etiket soldan sağa yazılır.

Örnekler `mat-aralik-agac-dikme.mjs` dosyasındadır.

### Dizi (`dizi`)

```js
dizi: { grup: ['Kırmızı', 'Sarı', 'Mavi', 'Yeşil'], tekrar: 2, soru: 43, isaret: 3 }
```

`grup` 2–7 öğeli ilk grubu ve sıra numaralarını açar. `tekrarlar` kalan tam grupları ve üç noktayı gösterir.
`tekrar` çizilecek toplam tam grup sayısıdır. `tekrar: 1` olduğunda `tekrarlar` yalnız üç noktayı gösterir.
`soru` en sağdaki boş kutuyu ve sorulan sıra numarasını açar. `isaret` ilk gruptaki cevap öğesini vurgular ve
soru kutusuna adını yazar. `isaret` 1 tabanlıdır. `0`, kalan sıfır olduğunda grubun son öğesini seçer.
Örnekler `mat-oruntu-takvim.mjs` dosyasındadır.

### Terazi (`terazi`)

```js
terazi: {
  sol: { ad: '250 g', adet: 3 },
  sag: { ad: '480 g', adet: 1, ek: '?' },
  solDeger: '750 g', sagDeger: '480 g', sagDegerEk: '480 + 270 = 750 g', durum: 'solAgir',
}
```

`sol` ve `sag` kefelerdeki ağırlıkları, `ek` sağ kefedeki kesik çerçeveli ek ağırlığı açar.
`solDeger` ve `sagDeger` kefelerin altındaki değerleri gösterir. `ek` görünürken isteğe bağlı `solDegerEk` ve
`sagDegerEk` metinleri, ilgili değer belirteci de açıksa o kefenin altındaki yazının yerini alır. Yeni yazı ilk
göründüğü adımda belirme animasyonuyla açılır.
Başlangıç `durum` değeri `denge`, `solAgir` veya `sagAgir` olabilir. Bir adıma `{ durum: 'denge' }` gibi bir alan
eklenirse kiriş ve kefeler o adımdan itibaren yeni konuma geçer. Sonraki adımda `durum` verilmezse son konum sürer.
`prefers-reduced-motion` eğim geçişini kapatır. Örnekler `mat-esitlik.mjs` dosyasındadır.

## Kes-yapıştır sayfası (öğretmenin isteği 2026-12-13)

Sabit "1 A4 = 4" yok: `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/<ad>.json`. Her resme okunur kalacağı en
küçük genişlik (`en`, mm) verilir; araç bu sınırın altına inmeden sayfaya en çok kopyayı dizer, boşluğu resmi büyüterek
doldurur, beyaz kenarları kırpar. Bir sayfada birden çok resim olursa (karışık) her satır bir öğrencinin takımıdır.
Biçim ve örnek: aracın başındaki yorum, `tools/kes-yapistir/mat-bolme.json`.
**Defter notundaki boyut (öğretmenin isteği 2026-12-13):** defter notu sayfasından gelen resimlerde `en` yerine `defter`
(mm) yazılır: resmin defter notu sayfasında kapladığı genişlik payı × 210 mm (öğrenci defteri A4). Resim tam bu boyda
basılır; deftere yapıştırılınca sayfadaki gibi durur. Karışık sayfada az takım sığıyorsa araç her resmi ayrı sayfaya dizer.

## Baski klasörünü toparlama (öğretmenin isteği 2026-12-13)

`node tools/baski-duzenle.mjs` (`--dene` ile önce bak). Konu klasörünün üstünde yalnız öğretmenin kullandığı dosyalar
kalır: kâğıt/anahtar/kes-yapıştır PDF'leri, tahta HTML'leri, `(defter notu)` resimleri ve portal etkinliklerinin
`(etkileşimli etkinlik).html` kopyaları (tahtada telefonsuz açılır, Drive'da paylaşılır; portal dışında sonuç kaydı
yoktur). Yardımcı dosyalar `kaynak/` alt klasörüne gider. Yeni portal etkinliği ya da defter notu eklenince
`tools/baski-duzen.json`'a konusu yazılır ve araç yeniden çalıştırılır (konusu yazılmamış olanı uyarır).

## Görselli tarz (öğretmenin kararı 2026-12-05)

Yeni konu dosyaları kendiliğinden görselli basılır: yavru kurt maskotu (küçük), ders simgesi, her bloğun başında görev
simgesi, sayfa altında kendini değerlendirme yüzleri; öğrenci bilgisi yalnız 1. sayfada. Tahta sürümü aynı simgeleri
kullanır (maskot yok). Çizimler `tools/gorsel-kutuphane.mjs` içinde, kodla (SVG) çizilmiştir; yenisi oraya eklenir.
2026-12-05'ten önceki konu dosyalarında `gorsel: false` yazar: eski görünüm korunur, bu satır silinmez.

## Konu dosyası

```js
export default {
  ders: 'Matematik', baslik: 'Toplama İşlemi',
  sayfalar: [[ /* 1. sayfanın blokları */ ], [ /* 2. sayfanın blokları */ ]],
};
```

Her blok `{ tur, baslik, yonerge?, genis? }` alır (`genis: true` iki sütunu kaplar). Türler:

| tur | alanlar |
|---|---|
| `bosluk` | `maddeler: ['Metin [cevap] metin']`, `kutu?: [kelime havuzu]`, `numarasiz?` |
| `dy` | `maddeler: [['cümle', true/false]]` |
| `eslestir` | `ciftler: [[sol, sağ]]`, `fazla?: [çeldirici]` (sağ sütun karışık basılır) |
| `coktan` | `sorular: [{ s, sec: [A, B, C], d: doğruSıra, alt? }]` |
| `tablo` | `basliklar`, `satirlar` (hücrede `[cevap]` boşluk; `?metin` öğrencide boş, anahtarda örnek), `genislik?`, `ortala?`, `satirYuk?` |
| `yaz` | `sorular: [{ s, satir, cevap }]` (cevap anahtarda örnek olarak görünür) |
| `problem` | `sorular: [{ s, yer (mm), cozum, cevap, verilen?, istenen?, islem?, yanYana? }]`. Tahtada sırayla açılır: verilenler → istenen → çözüm adımları tek tek → `islem` (ör. `'1260:6'`) kareli adım adım → cevap. Kâğıtta `islem` varsa çözüm yeri boş kareli alan olur |
| `islem` | `islemler: ['4678+2595', '608x43']` (alt alta; sonucu araç hesaplar; tahtada sonuç tek seferde açılır — eski konular) |
| (her blokta) `gorsel` | **Yeni (2026-12-12).** `gorsel: 'Baski/<Ders adı>/<Konu>/resim/<ad>.png'`, `gorselGen?: '38mm'` — Canva ya da Codex'in çizdiği siyah-beyaz resim bloğun sağına gömülür (tahtada da). Dosya yoksa yer tutucu basılır |
| `kareli` | **Yeni (2026-12-12), bölme/çarpma için bunu kullan.** `islemler: ['852:4', { s: 'Problem cümlesi', islem: '672:24' }]`, `yanYana?`, `sutun?` 3. Kâğıtta kareli defter kutusu (öğrencide yalnız işlem, anahtarda bütün çözüm); tahtada her işlem ayrı ekran, "Sonraki adım" her basışta **bir basamak** ilerler, maskot balonda açıklar, "Alt alta / Yan yana" düğmesi var. Bölen 1–2 basamak, çarpan 1–2 basamak |
| `siniflandir` | `gruplar: [{ ad, uyeler }]`, `kelimeler?` (verilmezse karışık) |
| `kelimeavi` | `kelimeler`, `boyut` (ızgara; en uzun kelimeden küçük olamaz) |
| `metin` | `metin: [paragraflar]` (okuma parçası, numarasız) |
| `html` | `html`, `anahtarHtml` (SVG yön gülü, kroki, aile ağacı gibi) |
| `labirent` | `dogru` (yol üstündekiler, sırayla), `yanlis` (tuzaklar), `sutun?` 5, `satir?` 4. Yol sol üstten sağ alta, tek doğru yol. Doğru sayısı en az sütun+satır−1; araç tek/çift uyumunu ve tuzak sayısını söyler. Genelde `genis: true` |
| `sifre` | `kelime` (ör. 'KURT'), `sorular: [{ s, sec, d }]` (soru sayısı = harf sayısı), `alt?`. Doğru seçeneğin harfi gizli kelimeyi verir |
| `kavram` | **Yeni (2026-12-22).** Kavram haritası: `merkez: 'Başlık'`, `dallar: [{ ad:'Dal', alt:['madde', '[boş madde]'] }]`. Merkez üstte, dallar altında yan yana. `[köşeli parantez]` içindeki yazı öğrencide boş kutu, anahtarda kırmızı |
| `sema` | **Yeni (2026-12-22).** Akış şeması: `adimlar: ['1. adım', '[2. adım]']`, `yon?: 'saga'` (vars.) ya da `'asagi'`. Numaralı kutular, aralarında ok |
| `grafik` | **Yeni (2026-12-22).** Sütun grafiği: `veri: [['Pazartesi', 12]]`, `eksen?: 'Öğrenci sayısı'`, `adim?`, `enCok?`, `yuk?` (çizim yüksekliği mm, vars. 52), `bos?: true` (sütunları öğrenci çizer) |
| `resim` | `sekil` (kalp, onay, ev, ok, gulen, yildiz) ya da `desen: ['..X..']`, `dogru` (X sayısı kadar), `yanlis` (nokta sayısı kadar; 7×6 şekillerde toplam 42). Doğru kutular boyanınca resim çıkar |

Görsel türler (`labirent`, `sifre`, `resim`) çeşitlilik içindir: her yeni konuya en az biri konur (öğretmenin isteği 2026-12-05).
Aynı yazı iki kutuda olamaz (araç durdurur). Yerleşim `tools/gorsel-sorular.mjs`'de; kâğıt ve tahta aynı çıkar.

Satır içi: `[cevap]` boşluk, `{7}` rakam kutusu, `**kalın**`, `__altı çizili__`. Boşluktan sonra gelen ek ve
noktalama boşluğa yapışır (`[su] dan` → `____dan`).
