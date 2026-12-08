# Codex iş tarifi A — Hava Gözlem Haftası (B15) — ÖĞRETMEN ONAYLADI (2026-12-08)

Teslim: **10 Aralık perşembe**; 14 Aralık pazartesi sınıfta başlıyor. Kazanım **SB.4.3.4** "Çevresinde meydana gelen hava
olaylarını gözlemleyerek bulgularını resimli grafiklere aktarır." (yıllık plan 13. hafta; doğrulandı).
Kurallar (kopyalanmadı, oku): `.claude/skills/4d-icerik-uret/SKILL.md` (baskı ve tahta bölümleri), `IYILESTIRME-LISTESI.md`
"Öğretmen kararları" **2026-12-05 görselli sayfa** kararı. Örnek biçim: `tools/etkinlik-sayfasi/` içindeki son sosyal kâğıtları.
Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `bu-hafta.json`, ders klasörleri (bu iş yalnız baskı).

## Üretilecekler (hepsi `Baski/Sosyal/` altına; kaynak dosyaları `tools/etkinlik-sayfasi/sos-hava-gozlem*.mjs`)
1. **Sınıf panosu** (A4 yatay, 1–2 sayfa): Pazartesi–Cuma 5 sütun; her gün için "simgeyi buraya yapıştır" kutusu,
   sıcak/soğuk ve "yağış var mı?" küçük işaret satırı. Altta kesilip yapıştırılacak simge şeridi: güneşli, bulutlu, yağmurlu,
   karlı, rüzgârlı — her birinden en az 5 adet (bir gün birden çok hava olabilir). Simgeler **yalnız** `tools/gorsel-kutuphane.mjs`
   içindeki `gunes, bulut, yagmur, kar, ruzgar`; **siyah-beyaz**, fotokopiye uygun. Öğrenci adı/nöbetçi listesi yok.
2. **Resimli grafik kâğıdı** (tek A4, görselli tarz): örnek bir haftanın tablosu (kendi uydurduğun, gerçekçi 5 gün; birden fazla
   şehir/gün değil) → simgeleri say → boş resimli grafiğe çiz (1 simge = 1 gün) → sorular: en çok / en az görülen hava,
   "kaç gün fazla", "hiç görülmeyen", tersine soru (grafikten tabloyu tamamla), bir **hata bulma** ("Ece grafiği şöyle çizdi, yanlışı ne?").
   En az 8 madde, tek adımlı kolay soru ağırlıkta olmasın. Son kutu: "Kendi sınıf panomuzdaki haftayı buraya çiz" (boş grafik).
3. **Cevap anahtarı** (ayrı sayfa/PDF) ve **tahta sürümü**: `node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/sos-hava-gozlem.mjs` → `Baski/tahta/Sosyal/` altında.

## Teslim ve kendi denetimin
`node tools/etkinlik-sayfasi-yap.mjs` ile PDF üret; sayıları (sayım, farklar) kodla kontrol et. Rapor: oluşan dosyalar, madde
sayısı, cevaplar listesi. Commit/push yapma. Claude: `etkinlik-sayfasi-yap`, `icerik-denetle`, hesap denetimi.
