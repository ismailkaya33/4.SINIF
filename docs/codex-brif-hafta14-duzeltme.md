# Codex brifi — Hafta 14–15 kâğıtları düzeltme (2026-12-19)

Ortak kurallar `docs/codex-brif-hafta14-kagitlar.md` ile aynı. Commit/push yok. Her değişen konu dosyasını
`node tools/etkinlik-sayfasi-yap.mjs <dosya>` ve `node tools/tahta-sunum-yap.mjs` ile yeniden üret; en sonda
`node tools/baski-duzenle.mjs`.

**Öğretmen kararı (2026-12-19):** kâğıtlardaki elle kodlanmış SVG çizimler "felaket". Kâğıt resimleri artık yalnız
**PNG çizgi resim**: siyah-beyaz, temiz kontur, gri ton yok, yazı yok (gerekiyorsa en fazla 3 kısa etiket).
Dosya `Baski/<Ders>/<Konu>/resim/<ad>.png`; blokta `gorsel: '<yol>'`, `gorselGen: '36mm'`.
Tarz örneği: `Baski/Sosyal Bilgiler/Yer Şekilleri ve Nüfus/resim/yer-dag-koyu.png` ve
`tools/etkinlik-sayfasi/sos-yer-sekilleri-nufus.mjs`. Örnek resimleri konu klasörüne **kopyalama**; `-i` ile tam yolla ver.

## 1. `mat-bolmede-tahmin.mjs` — hesap hatası
- **6288 : 9 tam bölünmüyor** (anahtarda `698.6666666666666`). Her yerde **6273 : 9** yap: yuvarlanan 6300, tahmin 700,
  gerçek 697, fark 3 (tablo 2. satır, "Gerçek sonuçları denetle" kareli işlem, "Hata avı" 2. soru ve cevabı).
- **7544 : 4** yerine **7556 : 4**: yuvarlanan 7600, tahmin 1900, gerçek 1889, fark 11. "Tahmin seç ve savun" 3. soru:
  bölünen büyüdü → tahmin **büyük**; cevabı düzelt.
- Bütün satırları `node -e` ile denetle; ondalık sayı kalmasın.

## 2. `sos-turkiye-mersin-haritalari.mjs` — haritalar
- İki SVG haritayı (`tr`, `mersin`) sil.
- Yerine iki çizgi resim harita çiz. Kaynak olarak onaylı renkli resimleri `-i` ile ver:
  `Baski/Sosyal Bilgiler/Türkiye ve Mersin Haritaları/defter notu/kes-fiziki.png` ve `kes-mersin.png`.
  - `resim/turkiye-cizgi.png`: Türkiye dış çizgisi (Trakya, Hatay), kıyıları izleyen dağ sıraları (Kuzey Anadolu, Toros),
    iç kesimde boş plato alanı, doğu ucunda Ağrı Dağı; üç deniz dışarıda. Yazı **yok**; boyama kâğıdı gibi.
  - `resim/mersin-cizgi.png`: kuzeyde dağlar ve dağınık köyler, güneyde kıyı ovası ve kıyıdaki kasabalar, batıda delta,
    altta deniz. Yalnız üç büyük harf: **A** (dağlık kuzey), **B** (kıyı ovası), **C** (delta). Başka yazı yok.
- Soruları resme uydur. Şehir adları resimde olmadığından "Haritadaki dört şehir noktası" sorusunu şöyle değiştir:
  "Silifke, Erdemli, Mersin ve Tarsus kıyı ovasındadır. Bu şehirler A'da mı, B'de mi? Yer şekliyle yerleşme
  arasında nasıl bir ilişki kurarsın?" Şifredeki "Tarsus noktası hangi kesimdedir?" sorusu metinden cevaplanabilir; kalsın.
- 1. sayfaya renk anahtarı tablosunun yanına bir hata bulma maddesi daha ekle ("Siyasi haritada dağların yüksekliği
  görülür." → düzelt). Sayfa altlarında boşluk kalmasın.

## 3. Diğer SVG'li kâğıtlar — SVG'yi resimle değiştir
Her dosyada `<svg` içeren `html` bloğunu sil; konuya uygun 1–2 PNG çizgi resmi, ilgili soru bloğuna `gorsel` olarak ekle.
Sorular değişmez; yalnız "şekle bak" diyen soru varsa resim o soruyu karşılasın.
| Dosya | Resim önerisi |
|---|---|
| `mat-bolme-alistirma.mjs` | kitapları kutulara eşit dağıtan çocuk (problem bloğunun yanı) |
| `mat-zihinden-bolme.mjs` | 100'lük kalem kolileri dizili depo |
| `mat-bolmede-tahmin.mjs` | bilet gişeleri önünde sıra (bilet planı problemi) — 10 mm şemayı sil |
| `fen-kuvvet-miknatis-deney.mjs` | masada deney araçları: mıknatıs, ataş, çivi, oyuncak araba, oyun hamuru, cam bardak |
| `fen-kuvvet-unite-degerlendirme.mjs` | **dikkat:** 7–8. sorular şekle bağlı. İki çubuk mıknatıs çifti çiz: I'de karşılaşan uçlar N–N, II'de S–N; uçlarda yalnız N/S harfleri ve altta "I", "II". Harfleri resimden sonra denetle. |
| `sos-afet-hazirlik.mjs` | 5–6. sorular "çizimde hangi iki hazırlık" diyor: duvara sabitlenmiş dolap + kapı yanında hazır afet çantası. Cevap anahtarı bu iki hazırlığı söylesin. |
| `tr-benzetme-orneklendirme.mjs` | metne uygun bir sahne (dosyadaki SVG'nin anlattığı şey) |

## 4. Bitince
- Her yeni resme kendin bak (`resim/*.png`): yazı varsa harf harf doğru mu, harita biçimi doğru mu.
- Bütün değişen kâğıtları Edge headless ile ekran görüntüsü alarak kontrol et; çakışan yazı, boş alan kalmasın.
- Hangi dosyaları değiştirdiğini, doluluk yüzdeleriyle kısa liste halinde yaz.
