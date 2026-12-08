# A29 — M.4.1.4.3 kapsam raporu

İnceleme: `Matematik/kisayoldancarpma.html` ve `Matematik/carpmaustalari.html`. Sayım soru kimliği esaslıdır; rehberli soruların alt adımları ayrıca sayılmaz.

**1. 10/100/1000’in 2–9 katlarıyla çarpma**

- `kisayoldancarpma.html`: **0 madde**. Kısa yolun içindeki ×10/×100 adımları bu bölüme sayılmadı.
- `carpmaustalari.html`: **9 maddede temas var**; bunların **1’i kısa yolu açıkça kullanıyor:** `b7`, 25 × 8 = 200 → 32 × 200 = 6400. Soru, eksik çarpanı bulduruyor.
- Diğer **8 madde**, alt alta/alan yöntemi veya hata kontrolünde **ara işlem** içeriyor: `a1` (128 × 30), `a2` (40 × 20), `a3` (476 × 50), `h1` (305 × 20), `h2` (407 × 30), `h3` (184 × 20), `t1` (392 × 40), `p1` (245 × 30). Bunlar ayrı kısa yol soruları olarak değerlendirilmedi.
- **1000’in 2–9 katlarıyla: 0 madde.** `b1`, `b2`, `b5`, `b8`, `b6` içindeki ×100/×1000 işlemleri bu bölümün kanıtı sayılmadı.

**2. İki basamaklı sayıyı 5, 25, 50 ile kısa yoldan çarpma**

`kisayoldancarpma.html`: **15 madde**:

- ×5: **4** — `r5-1`, `r5-2`, `a5-1`, `f3`.
- ×25: **6** — `r25-1`, `r25-2`, `a25-1`, `a25-2`, `f1`, `f4`.
- ×50: **5** — `r50-1`, `r50-2`, `a50-1`, `a50-2`, `f2`.

`a5-2` (126 × 5), iki basamak sınırını aştığından dışarıda. `carpmaustalari.html`: bu bölüme uygun bağımsız kısa yol maddesi **0**; üç çarpanlı sorular ayrıca sayılmadı.

**Başlık/meta ve kazanım etiketleri:** “Kısa Yoldan Çarpma: 5, 25 ve 50” ve “Çarpma Ustaları: Fabrika Görevi” başlıklarında kod yok; meta alanlarında da yok. `OYUN.kazanimlar` sırasıyla **M.4.1.4.4** ve **M.4.1.4.1, M.4.1.4.2** bildiriyor; **M.4.1.4.3 yazmıyor**.

kısmen (eksik: 1000’in 2–9 katlarıyla kısa yoldan çarpma; onluk katlar ağırlıkla ara işlem düzeyinde)
