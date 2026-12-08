# Codex iş tarifi — Çarpma problemleri etkinlik kâğıdı (M.4.1.4.6) — ÖĞRETMEN ONAYLADI (2026-12-08)

Kazanım **M.4.1.4.6** "Doğal sayılarla çarpma işlemini gerektiren problemleri çözer." (yıllık plan 13. hafta; doğrulandı).
Kurallar (kopyalanmadı, oku): `.claude/skills/4d-icerik-uret/SKILL.md` (etkinlik sayfası bölümleri), `tools/etkinlik-sayfasi/OKU-BENI.md`,
`IYILESTIRME-LISTESI.md` "Öğretmen kararları" **2026-12-05 görselli sayfa** kararı (maskot, ders/görev simgeleri, kendini değerlendirme
yüzleri, ad alanı yalnız 1. sayfada; simgeler `tools/gorsel-kutuphane.mjs`). Biçim örneği: `tools/etkinlik-sayfasi/mat-toplama-cikarma-problemleri.mjs`.
Yalnız yeni dosya: `tools/etkinlik-sayfasi/mat-carpma-problemleri.mjs`. Başka dosyaya dokunma; commit/push yok.

## İçerik (2 sayfa A4, sıkı ve dolu)
- Tekrar ETME: `Matematik/carpmaproblemleri.html` ve `tools/etkinlik-sayfasi/mat-carpma.mjs` "Problem çöz" bölümündeki problemler (sayılar ve bağlam farklı olsun).
- Tek adımlı kolay problem en çok 2. Ağırlık: çok adımlı (çarpma + toplama/çıkarma), 3–4 basamaklı sayılar, iki basamaklı çarpan.
- Bölümler (öneri): çözümlü örnek (adım adım) → şemayla/tabloyla çöz → çok adımlı problemler (çözüm yeri geniş) →
  tersine ("toplam verildi, eksik olanı bul") → hata bulma (yanlış çözümde hatayı yaz) → problem kur (verilen işleme uygun problem yaz).
- En az 10 madde. Sayı yazımında binlik boşluk (12 480). Öğrenci/okul adı yok; problemdeki kişi adları uydurma ve kısa.

## Çıktı ve denetim
`node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/mat-carpma-problemleri.mjs` (öğrenci + cevap anahtarı PDF) ve
`node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/mat-carpma-problemleri.mjs` (tahta sürümü). Taşma olmamalı.
Her cevabı kodla hesapla (problem metnindeki sayılardan bağımsız yeniden hesapla) ve rapora "soru → işlem → cevap" listesi yaz.
