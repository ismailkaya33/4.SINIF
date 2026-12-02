# Codex iş tarifi — 12. hafta (7–11 Aralık 2026) — ÖĞRETMEN ONAYLADI (2026-12-02)

Hazırlayan: Claude (2026-12-01). Kurallar: `.claude/skills/4d-icerik-uret/SKILL.md` (bölüm 1–5), `Matematik/carpmaustalari.html`
gibi güncel etkinlikler örnek. Kazanım kodları yıllık plandan; kodlar yine de "doğrulanmalı".
Codex'in dokunmayacağı yerler: `portal/`, `.github/`, `icerik-katalogu.json`, `bu-hafta.json`. Dosya < 500 KB, tek dosya, çevrimdışı.
Sonuç kodu (rapor motoru v3, `4d:answer` + `4d:activity-finished`) ve her zaman görünen "Bitir / karnemi gör" ŞART (CLAUDE.md sonuç kuralı).
Okul/öğretmen/öğrenci adı etkinlikte geçmez. Soru kimlikleri sabit.

## 1. Sosyal — SB.4.3.3 "Yaşadığı çevredeki doğal ve beşerî unsurları ayırt eder."
Dosya: `Sosyal/dogalbeseri.html` (yeni; kimlik önerisi `sos-dogal-beseri`).
- Bilişsel eylem: ayırt etme/sınıflama → **sürükle-bırak sınıflama** (Doğal / Beşerî) + kısa yorum soruları.
- 4–5 kademe, toplam ~16–20 madde, en az 4 madde/alt beceri. Kademeler: (1) tek öğeyi sınıfla, (2) yan yana benzer öğeler
  (göl–baraj, orman–park, dere–kanal, tepe–yapay set), (3) bir manzaradaki öğeleri ayır, (4) "insan eli değdi mi?" gerekçeli seçim, (5) karma.
- Yanılgı etiketleri: `canli-hepsi-dogal` (hayvan/bitki = doğal sanıp ekili tarlayı doğal saymak), `guzel-dogal`, `buyuk-dogal`, `eski-dogal`.
- Sahne resmi gerekirse kodla basit çizim (SVG); dış görsel yok.
## 1b. Sosyal defter notu (kaynak: `tools/sketchnote/notlar/sos-dogal-beseri.js`) — Claude yazar
Alt konular ÖNERİSİ (öğretmen onaylar/değiştirir): 1) Doğal unsur nedir, 2) Beşerî unsur nedir, 3) Birbirinden nasıl ayırırız
(insan eli testi), 4) Çevremizden örnekler (yer şekilleri, su, bitki örtüsü / bina, yol, köprü, tarla). Görsel: en çok 2, kodla; sahne gerekirse ChatGPT.

## 2. İnsan Hakları — Y.4.2.6 "Hak ve özgürlüklere saygı gösterir."
Dosya: `Insanhaklari/saygiyolu.html` (yeni; kimlik önerisi `insan-hak-saygi`).
- Doğası tutum/değer → **senaryo + gerekçeli seçim**, puansız yansıtma ağırlıklı; ama her seçim kayda gider (kısmi doğru/yanlış değil,
  "saygılı davranış / saygısız davranış" ayrımı net olan senaryolar; belirsiz olanlar yansıtma sorusu olarak sonuç kodunda ayrı etiketlenir).
- 12–16 madde: sınıf, oyun alanı, ev, trafik/kuyruk senaryoları; "arkadaşının söz hakkı", "başkasının eşyası/mekânı", "farklı görüş".
- Hassas konu kuralı: hiçbir çocuğun ailesi/etnik/dinî durumu işaret edilmez; şiddet ve korkutucu öğe yok; Atatürk'e söz atfı yok.
- Pedagojik denetçi + Claude ana okur (hassas konu).

## 3. Matematik — M.4.1.4.4 + M.4.1.4.5 (onaylandı 2026-12-02)
Dosya: `Matematik/carpmatahmin.html` (yeni; kimlik önerisi `mat-carpma-tahmin`). `Kısa Yoldan Çarpma` (5-25-50) ve
`Çarpma Atölyesi` (alt alta) tekrar edilmez.
- Kademe 1–2 (M.4.1.4.4): en çok üç basamaklı sayıyı 10, 100, 1000 ile zihinden çarpma (sondaki sıfır kuralı; 405 × 100,
  370 × 10 gibi sıfırlı tuzaklar), tersine: "□ × 100 = 46 000".
- Kademe 3–4 (M.4.1.4.5): iki basamaklı × bir basamaklı çarpımı tahmin et (iki basamaklıyı en yakın onluğa yuvarla) →
  işlemi yap → farkı bul / tahmin büyük mü küçük mü? Gerçek durum soruları (ör. 48 sıra × 6 kitap).
- Kademe 5: karma + hata bulma ("Kaan 67 × 4'ü 60 × 4 = 240 diye tahmin etti; daha yakın tahmin?").
- 16–20 madde; her cevap kodla hesaplanıp doğrulanır. Sayı yazımında binlik boşluk (46 000).

## 4. Sosyal etkinlik kâğıdı — `tools/etkinlik-sayfasi/sos-dogal-beseri.mjs`
Biçim ve kurallar `docs/codex-brif-eksik-kagitlar-1.md` ile aynı (2 sayfa, cevap anahtarı, çok adımlı/tersine/hata bulma).
İçerik 1. maddedeki kavramlar; etkinlikteki sorularla aynı cümleleri kullanma. `node tools/etkinlik-sayfasi-yap.mjs` çalıştır.
## Teslim
Codex: değişen/oluşan dosya, madde sayısı, kimlik üretimi, kendi denediği senaryo. Claude: `html_kontrol.py`, `sonuc-takip-kontrol.mjs`,
`portal-sonuc-testi.mjs`, pedagojik denetçi; takip listesine alma (`4d-etkinlik-takibe-al`) ve yayın öğretmen onayıyla.
