# Codex iş tarifi B — 13. hafta (14–18 Aralık 2026) etkinlikleri (A28) — ÖĞRETMEN ONAYLADI (2026-12-08)

Kurallar (kopyalanmadı, oku): `.claude/skills/4d-icerik-uret/SKILL.md` (bölüm 1–6), `CLAUDE.md` **"Sonuç kuralı"** (rapor motoru
v3: `4d:answer` + tek `4d:activity-finished`, her zaman görünen "Bitir / karnemi gör", soru kimlikleri sabit, kayıtlı cevap kilitli),
`IYILESTIRME-LISTESI.md` "Öğretmen kararları" **2026-12-06 defter notu** kararları (Patrick Hand, çizgili/kareli zemin, `defter.js`
yeni sayfa tarzı, "C – Serbest eskiz" görsel). Örnek: `Matematik/carpmaustalari.html`, `Sosyal/ailetarihi.html`.
Her dosya tek dosya, çevrimdışı, **< 500 KB**; okul/öğretmen/öğrenci adı yok. Kazanım kodları yıllık plandan doğrulandı.
Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `bu-hafta.json`. Commit/push yok.

## 1. Sosyal — SB.4.3.4 hava olaylarını gözlemleyip resimli grafiğe aktarma
`Sosyal/havagozlem.html` (kimlik önerisi `sos-hava-gozlem`). Simge sayma → resimli grafik okuma ve **tamamlama** (sürükle-bırak
simge), tablo↔grafik dönüştürme, "en çok/en az/kaç fazla", tersine ve hata bulma. 16–20 madde, 4–5 kademe. Simgeler
`tools/gorsel-kutuphane.mjs`'ten (gunes, bulut, yagmur, kar, ruzgar). Baskı kâğıdı ayrı iştir (brif A); aynı soruyu kullanma.
**Defter notu:** `tools/sketchnote/notlar/sos-hava-olaylari.js` (çizgili zemin): hava olayları nelerdir, nasıl gözlem yaparız,
resimli grafik nasıl çizilir (örnekle), grafik nasıl okunur. Kes-yapıştır en çok 2 görsel, kodla.

## 2. Matematik — M.4.1.4.6 "Doğal sayılarla çarpma işlemini gerektiren problemleri çözer."
`Matematik/carpmaproblemleri.html` (kimlik `mat-carpma-problemleri`). Önce `tools/sketchnote/notlar/mat-carpma.js`'e bak; bu
kazanımı kapsamıyorsa kareli zeminde yeni defter notu `mat-carpma-problemleri.js`, kapsıyorsa raporda söyle, not yazma.
Çok adımlı, 3–4 basamaklı sayılar, çarpma + toplama/çıkarma birlikte, tersine soru ve hata bulma; tek adımlı kolay soru az olsun.
16–20 madde, her cevap kodla hesaplanıp doğrulanır; binlik boşluk (12 480). İşlem alanı `carpmaustalari.html`'deki gibi.

## 3. İnsan Hakları — Y.4.2.7 (hak ve özgürlüklerin birlikte yaşama kültürüne etkisi)
`Insanhaklari/birlikteyasam.html` (kimlik `insan-hak-birlikte`). Senaryo + gerekçeli seçim; `saygiyolu.html`'deki senaryoları
tekrar etme. Belirsiz senaryolar puansız yansıtma olarak etiketlenir. Şiddet, aile/etnik/dinî işaret yok. **Defter notu yok.**

## 4. Trafik — TG.4.1.8 "Trafikte geçiş üstünlüğü olan taşıtları tanır."
`Trafik/gecisustunlugu.html` (kimlik `trafik-gecis-ustunlugu`). Ambulans, itfaiye, polis vb. tanıma; sesli/ışıklı uyarıda yaya ve
araç ne yapar; kavşak sahnesinde kime yol verilir (kodla basit SVG). 12–16 madde. **Defter notu yok.**

## Teslim
Her dosya için: madde sayısı, `OYUN.id`, `tur`, `soruSayisi`, dosya boyutu, `node tools/cevap-defteri-testi.mjs` sonucu.
Claude: `html_kontrol.py`, `sonuc-takip-kontrol`, `portal-sonuc-testi`, `icerik-denetle`, hesap denetimi, pedagojik denetçi; takip ve yayın.
