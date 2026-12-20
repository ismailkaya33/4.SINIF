# Codex brifi — Ritim Adımı düzeltme (2026-12-20)

`Atolye/ritimadimi.html` iyi çalışıyor. Aşağıdakileri düzelt; geri kalanını değiştirme. Kurallar ilk brifteki gibi
(`docs/codex-brif-ritim-adimi.md`): commit/push yok, katalog ve `portal/` yok.

1. **ti-ti simgesi kara bir kutu gibi görünüyor.** `svg('ti')` içindeki yol, `fill="currentColor"` aldığı için dolu
   dikdörtgen oluyor. Simge iki dolu nota başı, iki ayrı sap ve yalnız üstte bir kalın kiriş olsun. Saplarla kiriş
   `fill="none"` olsun, nota başları dolu kalsın. Simge küçükken (48 px) de iki ayrı nota okunmalı.
2. **ta-a beden simgesi ta ile aynı.** `bodySvg('long')` için ayrı bir çizim yap: birleşik eller ve yanında bekleme
   işareti (ör. üç nokta ya da kısa yay).
3. **Dedektif çeldiricisi tamamen sessiz olabiliyor.** `alternatives()` üç koşulu sağlasın: hiçbir seçenek bütünüyle
   sus olmasın, seçenekler birbirinden ve doğrudan farklı olsun, her zaman tam 2 çeldirici çıksın. Gerekirse başka
   bir yeri değiştir.
4. **ta-a'nın üstüne yeniden ta-a konamıyor.** `place()` içinde, sonraki hücre o ta-a'nın kendi `'hold'` hücresiyse
   koymaya izin ver.
5. **Ayar kutusu her sekmede ve Tahta Modunda en üstte yer kaplıyor.** Ayar tamamlanınca ya da "Şimdilik geç"
   denince kutuyu gizle. Yankı bölümüne küçük bir "Gecikme ayarı" düğmesi koy, kutuyu yeniden açsın. Tahta Modunda
   kutu hiç görünmesin.
6. **Ezgi rengi yalnız yazı renginde.** Ezgi açıkken her ses taşıyan kutucuğun alt kenarına notanın rengiyle kalın
   bir şerit ekle. Seçicide nota adının önüne renkli bir nokta ya da çerçeve koy (Nota Atölyesi'ndeki renk kodu
   görünsün). Renk değişince şerit de değişsin.

## Deneme
- `tools/ritim-adimi-test.cjs` yeniden geçmeli.
- Ona şu iki denemeyi ekle:
  - 5 basamağın her birinde 20 kez `alternatives()` çalıştırılsın: sessiz ya da yinelenen seçenek çıkmamalı.
  - ta-a'nın üstüne ta-a konabilmeli.
- Önizlemeleri yenile.
- `kaynak/ritim-onizleme-1280x720-learn.png` ve `-compose.png` görüntülerinde ti-ti iki ayrı nota olarak
  görünmeli.

## Bitince
`docs/ritim-adimi-rapor.md` dosyasının sonuna "Düzeltme" başlığıyla kısa not ekle.
