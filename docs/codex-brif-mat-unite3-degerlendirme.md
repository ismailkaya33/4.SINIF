# Codex brifi — Matematik 3. Ünite değerlendirmesi: Çarpma ve Bölme (2026-12-19)

Ünite yıllık plana göre 18. haftaya (18–22 Ocak) kadar sürer; bölme 14–16. haftalarda işlenir. Değerlendirme şimdi hazırlanır,
portalda **gizli** başlar; öğretmen 16. hafta sonunda açtırır. İki parça: portal değerlendirmesi + basılı kâğıt ve tahta.

## Kapsam (kodlar yıllık plandan; `kazanim` alanına aynen yaz)
| Kod | Kazanım | Madde |
|---|---|---|
| M.4.1.4.1–M.4.1.4.2 | Üç basamaklı × iki basamaklı çarpma; üç sayının çarpımında sıra değişince sonuç değişmez | 4 |
| M.4.1.4.3 | 10/100/1000'in en çok 9 katıyla ve 5, 25, 50 ile kısa yoldan çarpma | 3 |
| M.4.1.4.4–M.4.1.4.5 | 10, 100, 1000 ile zihinden çarpma; çarpımı tahmin edip sonuçla karşılaştırma | 3 |
| M.4.1.4.6 | Çarpma problemleri | 3 |
| M.4.1.5.1–M.4.1.5.2 | Bölme (üç basamaklı ÷ iki basamaklı; dört basamaklı ÷ bir basamaklı) | 4 |
| M.4.1.5.3–M.4.1.5.4 | 10/100/1000'e zihinden bölme; bölümü tahmin | 3 |
| M.4.1.5.5–M.4.1.5.6 | Çarpma–bölme ilişkisi; bölme problemleri | 4 |

Toplam 24 madde. Kazanım adlarını `YillikPlan/yillik-plan.json`'dan doğrula; uyuşmazsa teslimde yaz. M.4.1.5.7–8 (eşitlik) dahil değil.

## 1. Portal değerlendirmesi (ortak düzen)
- Veri dosyası `tools/etkinlik/mat-unite3-degerlendirme.mjs` → `id:'mat-unite3-degerlendirme'`, `tur:'degerlendirme'`
  (ilk cevap kesin), `ders:'Matematik'`, `hedef:'Matematik/mat-carpma-bolme-sinav.html'`,
  ad "Ünite Değerlendirmesi: Çarpma ve Bölme". `node tools/etkinlik-yap.mjs tools/etkinlik/mat-unite3-degerlendirme.mjs`.
- 4 bölüm × 6 soru; en az 5 tür (`kareli` en az 4 soru: 2 çarpma, 2 bölme; ayrıca `secmeli`, `kisa`, `eslestir`,
  `dogruyanlis`, `sayidogrusu` ya da `grupla`). Biçim `tools/etkinlik/OKU-BENI.md`, örnek `mat-bolme-ornek.mjs`.
- **Zorluk (öğretmen kuralı):** tek adımlı küçük sayılı soru en çok 4 tane. Gerisi çok adımlı problem, 4 basamaklı sayılar,
  tersine soru ("bölüm 125, kalan 3, bölen 6 ise bölünen?"), hata bulma (yanlış yapılmış işlemde hatayı bul), kalanın anlamı
  ("38 öğrenci 4'lü sıralara oturursa kaç sıra gerekir?").
- Her sayısal cevabı kodla hesapla, teslimde tablo olarak ver (soru id, işlem, cevap).
- Bilgi görselle: en az 6 soru tablo, resim grafik, şerit şema ya da fiyat listesi üzerinden sorulur.
- Mevcut etkinliklerle (`carpmaustalari`, `kisayoldancarpma`, `uzaykargo`, `kargoproblem`, `bolmeustalari`, `bolmeatolyesi`)
  aynı soru olmasın.

## 2. Basılı kâğıt + cevap anahtarı + tahta
- Konu dosyası `tools/etkinlik-sayfasi/mat-unite3-degerlendirme.mjs`, `tahtaTur: 'değerlendirme'`, konu klasörü
  `Baski/Matematik/Çarpma ve Bölme Ünite Değerlendirmesi/`. Portal sorularının **aynısı değil**, eş düzeyde 20 soru;
  2 sayfa, "Ad Soyad / No" 1. sayfada, puan kutusu. Bölme ve çarpma için `kareli` blok (tahtada basamak basamak açılır).
- `node tools/etkinlik-sayfasi-yap.mjs …` ve `node tools/tahta-sunum-yap.mjs …` ✓; sonra `node tools/baski-duzenle.mjs`.

## Kurallar
Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`. Commit/push yok. Okul/öğretmen/öğrenci adı yok (tahtadaki adlar
araçla `Baski/Ayarlar/` listesinden gelir). Dosya < 500 KB.

## Teslim (Claude denetler)
Cevap tablosu (portal + kâğıt), araç çıktıları, `node tools/sonuc-takip-kontrol.mjs` sonucu, başlık/soru/bitiş ekran
görüntüleri `Baski/Kontrol/mat-unite3/` altında.
