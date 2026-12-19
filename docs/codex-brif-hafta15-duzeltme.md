# Codex brifi — 15. hafta teslimi düzeltmeleri (2026-12-19, Claude denetimi sonrası)

Yalnız aşağıdaki veri dosyalarını düzelt, sonra ilgili üretim komutunu yeniden çalıştır. Başka dosyaya, `portal/`, `.github/`,
`icerik-katalogu.json`'a dokunma; `tools/soru-kutusu.js`'e yeni değişiklik yapma. Commit/push yok. Soru kimlikleri (b1…, p01…)
değişmez.

## 1. Matematik — `tools/etkinlik/mat-unite3-degerlendirme.mjs` (ENGELLEYİCİ)
- **p20:** 7254 en yakın yüzlüğe **7300**'e yuvarlanır, soru 7200 kabul ediyor → yanlış. Sayıyı **7236** yap (7236 → 7200;
  tahmin 800; gerçek 804; tahmin 4 eksik). Soru metnindeki "gerçek bölüm 806"yı 804 yap; `hesap(...)` satırlarını ve açıklamayı
  güncelle. `tools/mat-unite3-kontrol.mjs`'e yuvarlama denetimi ekle (yuvarlanan sayı = Math.round(x/100)*100 mi?).
- Cevap tablosunu (`Baski/Kontrol/mat-unite3/cevap-tablosu.*`) güncelle; `node tools/etkinlik-yap.mjs …` ve kontrol aracı ✓.

## 2. Türkçe — `tools/etkinlik/tr-benzetme-orneklendirme.mjs`
- **b1:** soru "boy farkını gösterir" diyor, doğru şık genişlik söylüyor. Soruyu "Hangi cümle iki çadırı karşılaştırır?" yap.
  Bozuk şıkkı "Çadırlar kuruldu; örneğin sarı çadır ve yeşil çadır." yap.
- **b14 (sırala):** ilk iki adım yer değiştirebilir; adımları tek sıralı olacak biçimde yeniden yaz ya da ipucuna "önce anlatılanı bul" ekle.
- b9, b10, b12'den en az ikisini zorlaştır (ör. "gibi"nin örnek mi benzetme mi olduğu karışık iki cümle).
- Kazanım alanı (öğretmen kararı, kodu yok): `kazanim:'Metni anlamlandırma, ifadeler arası ilişki kurma, yazılı anlatımda düşünceyi geliştirme'`.
  Kâğıdın konu dosyasında da kazanım satırı varsa aynısını yaz; kod uydurma.

Kâğıt `tools/etkinlik-sayfasi/tr-benzetme-orneklendirme.mjs`: "Deniz, çarşaf gibi dümdüzdü." eşleşmesini "Düzlük başka varlıkla
anlatılmış" yap; "Kar tanesi … sanki bir kelebekti" kutusunu "Kar tanesi kelebek gibi süzülüyordu." biçiminde düzelt. Sonra
`etkinlik-sayfasi-yap` + `tahta-sunum-yap` ✓.

## 3. Trafik — `tools/etkinlik/trafik-meslek-kurum.mjs`
- **b10:** "Belediye işaret ekibi" diye bir birim yok → "Belediye yol bakım ekibi — Sorumlu olduğu levhayı yeniler."
- **b6, b14:** "hangi kurum, neden" biçiminde iki koşullu duruma çevir (daha zor). b6 ipucu cevabı veriyor, genelleştir.
- **b15** ipucu: "Yanlış kartı bul."
- b1, b10, b12 aynı bilgiyi tekrar soruyor; birini farklı bir kuruma/mesleğe (ör. jandarma trafik, yol yapım mühendisi) kaydır.

## 4. İnsan hakları — `tools/etkinlik/insan-hak-farklilik-saygi.mjs`
- **b9:** "Alaya katılmadan durmasını söyler." → "Alay edenlere durmalarını söyler."
- **b4:** "konuşmasıyla eğlenmek" → "konuşmasıyla alay etmek".
- **b8:** 3. cevabı "Sözünü kesmeden dinlenmesine fırsat verir." yap (2. ile karışmasın).
- **b10, b13:** konu dışı çeldiricileri durumla ilgili, makul ama yanlış şıklarla değiştir. b1'i zorlaştır (kart sayısını artır).

## 5. Afet kâğıdı — `tools/etkinlik-sayfasi/sos-afet-hazirlik.mjs`
"Selde yüksek yere yönelme" kartını "Sel sırasında yüksek yere çıkma" yap; kâğıt + tahta yeniden üret.

## Teslim
Değişen her sorunun eski/yeni hâli (kısa tablo), araç çıktıları (✓), `Baski/Kontrol/hafta15/DUZELTME.md`.
