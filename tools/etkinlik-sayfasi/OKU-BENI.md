# Etkinlik sayfaları (basılı, 2 × A4)

Öğretmenin isteği (2026-11-21): defter notu olan her konu için **2 sayfalık, çıktıya hazır etkinlik sayfası**.
A4 verimli kullanılır (iki sütun, sıkı satır arası, 11 pt gövde), her konunun ayrı cevap anahtarı vardır.
Baskı materyalidir: portala/siteye gönderilmez.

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
| `problem` | `sorular: [{ s, yer (mm), cozum, cevap, verilen?, istenen?, islem?, yanYana? }]`. Tahtada sırayla açılır: verilenler → istenen → çözüm satırları tek tek → `islem` (ör. `'1260:6'`) kareli adım adım → cevap. Kâğıtta `islem` varsa çözüm yeri boş kareli alan olur |
| `islem` | `islemler: ['4678+2595', '608x43']` (alt alta; sonucu araç hesaplar; tahtada sonuç tek seferde açılır — eski konular) |
| (her blokta) `gorsel` | **Yeni (2026-12-12).** `gorsel: 'Baski/<Ders adı>/<Konu>/resim/<ad>.png'`, `gorselGen?: '38mm'` — Codex'in çizdiği siyah-beyaz resim bloğun sağına gömülür (tahtada da). Dosya yoksa yer tutucu basılır |
| `kareli` | **Yeni (2026-12-12), bölme/çarpma için bunu kullan.** `islemler: ['852:4', { s: 'Problem cümlesi', islem: '672:24' }]`, `yanYana?`, `sutun?` 3. Kâğıtta kareli defter kutusu (öğrencide yalnız işlem, anahtarda bütün çözüm); tahtada her işlem ayrı ekran, "Sonraki adım" her basışta **bir basamak** ilerler, maskot balonda açıklar, "Alt alta / Yan yana" düğmesi var. Bölen 1–2 basamak, çarpan 1–2 basamak |
| `siniflandir` | `gruplar: [{ ad, uyeler }]`, `kelimeler?` (verilmezse karışık) |
| `kelimeavi` | `kelimeler`, `boyut` (ızgara; en uzun kelimeden küçük olamaz) |
| `metin` | `metin: [paragraflar]` (okuma parçası, numarasız) |
| `html` | `html`, `anahtarHtml` (SVG yön gülü, kroki, aile ağacı gibi) |
| `labirent` | `dogru` (yol üstündekiler, sırayla), `yanlis` (tuzaklar), `sutun?` 5, `satir?` 4. Yol sol üstten sağ alta, tek doğru yol. Doğru sayısı en az sütun+satır−1; araç tek/çift uyumunu ve tuzak sayısını söyler. Genelde `genis: true` |
| `sifre` | `kelime` (ör. 'KURT'), `sorular: [{ s, sec, d }]` (soru sayısı = harf sayısı), `alt?`. Doğru seçeneğin harfi gizli kelimeyi verir |
| `resim` | `sekil` (kalp, onay, ev, ok, gulen, yildiz) ya da `desen: ['..X..']`, `dogru` (X sayısı kadar), `yanlis` (nokta sayısı kadar; 7×6 şekillerde toplam 42). Doğru kutular boyanınca resim çıkar |

Görsel türler (`labirent`, `sifre`, `resim`) çeşitlilik içindir: her yeni konuya en az biri konur (öğretmenin isteği 2026-12-05).
Aynı yazı iki kutuda olamaz (araç durdurur). Yerleşim `tools/gorsel-sorular.mjs`'de; kâğıt ve tahta aynı çıkar.

Satır içi: `[cevap]` boşluk, `{7}` rakam kutusu, `**kalın**`, `__altı çizili__`. Boşluktan sonra gelen ek ve
noktalama boşluğa yapışır (`[su] dan` → `____dan`).
