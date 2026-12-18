# Yeryüzü Şekilleri Maketi (v4.1) — Claude Devir Notu
Tarih: 2026-12-18 | Durum: YAYINLANDI (main — öğretmen onayıyla)

## Ne yaptım
- Portaldaki eski `Sosyal/yeryuzumaketi.html` (v2, 805.461 B) yerine `B:\simulasyonlar\maket_kaynak\` altındaki güncel **v4.1** sürümünü portal cevap defteriyle birleştirip derledim.
- **Yeni sürüm özellikleri:** Organik görünümlü plato, göl, ada ve obruk; göl kasabası, koyun sürüsü (yayla) ve ek beşeri yapılar; 8 adet 360° gözlem noktası; gece ay ışığı ve pist/ev ışıkları; önlem kameralı ve karşılaştırmalı 9 gerçekçi doğal afet (deprem, sel, heyelan, çığ, orman yangını, hortum, tsunami + kıyı seti, yıldırım, yanardağ).
- **4 başlıklı yeni "Bul Bakalım" sistemi:**
  1. `yeryuzu` — Yeryüzü Şekilleri (haritada dokunarak bulma)
  2. `dogalbeseri` — Doğal ve Beşeri Unsurlar (haritada bulma + Doğal/Beşeri sınıflandırma)
  3. `afet` — Doğal Afetler (risk bölgesi bulma + afet önlemi çoktan seçmeli sorular)
  4. `hava` — Hava Olayları (soruya göre sahnenin hava/gece durumunu canlı değiştirip geri yükleyen çoktan seçmeli sorular)
  - Bağımsız/tahta açılışında ayrıca 5. sekme olarak `karisik` (tüm başlıklardan karma sorular) görünür.
- **Cevap defteri (`tools/sonuc-defteri.js`):** `createResultBook('sos-yeryuzu-maketi', PORTAL_QIDS)` birebir gömüldü; 2. deneme hakkı ve *"Bitir / karnemi gör"* şeridi korundu.

## Portal uyumluluğu ve 16 soru kimliği (Claude için önemli)
- `portal/etkinlik-kayitlari.json` içindeki `maxTotal: 16` ve `soruSayisi: 16` sınırıyla birebir uyumludur; `hazirlik/kazanim-takibi-20261101` dalında değişiklik gerekmez.
- Sabit 16 portal soru kimliği (`CEVAP_SORU_KIMLIGI_` kuralına uygun, her başlıkta 4 soru):
  - `yeryuzu`: `ys:plato`, `ys:obruk`, `ys:delta`, `ys:yarimada`
  - `dogalbeseri`: `db:kasaba`, `db:havalimani`, `db:cls-baraj`, `db:cls-selale`
  - `afet`: `af:sel`, `af:tsunami`, `af:onlem-cig`, `af:onlem-yangin`
  - `hava`: `hv:firtina`, `hv:kar`, `hv:sis`, `hv:dolu`
- **Dikkat:** Eski v2 sürümü `dag..ada` kimliklerini kullanıyordu (`IYILESTIRME-LISTESI.md` içindeki `T51` henüz canlıda denenmemişti). Öğrencilerin eski `ETKINLIK_CEVAPLARI` satırları varsa `dag..ada` kimlikli kalabilir; gerekirse canlı tabloda `sos-yeryuzu-maketi` satırları kontrol edilmelidir.

## Değişen dosyalar ve kaynak konumu
- **Portal hedefi (depo içi):** `Sosyal/yeryuzumaketi.html` (805.461 B → **1.054.619 B**, ~1,03 MB; tek dosya, çevrimdışı; dosya adı değişmedi).
- **Bu rapor:** `docs/antigravity/raporlar/2026-12-18-yeryuzumaketi-v4.md`
- **Kaynak kod ve derleme (depo dışı çalışma klasörü):** `B:\simulasyonlar\maket_kaynak\` (`src/index.html`, `src/content.js`, `src/app.js`, `src/ulasim.js`, `src/afetler.js`, `src/sonuc-defteri.js`, `build.py`) ve yedek kopya `B:\simulasyonlar\Yeryuzu_Sekilleri_Maketi.html`.
- **Dokunulmayanlar:** `icerik-katalogu.json`, `portal/`, `tools/gorsel-sanatlar-kontrol.mjs` ve depodaki mevcut izlenmeyen (`??`) taslak dosyalar.

## Test sonuçları
- `node tools/sonuc-takip-kontrol.mjs` → `Sosyal/yeryuzumaketi.html TAMAM` (`EC=0`).
- `node tools/icerik-denetle.mjs` → `0 HATA · 14 UYARI · 24 BİLGİ` (`Sosyal/yeryuzumaketi.html` için yeni hata/uyarı yok).
- `python .claude/skills/4d-icerik-uret/scripts/html_kontrol.py Sosyal/yeryuzumaketi.html` → `EC=0` (standart bilgi notları ve `rapor_motoru.js` yerine `sonuc-defteri.js` kullanıldığı için genel uyarı).
- **Tarayıcı testi (0 konsol hatası):**
  - 1280×800 bağımsız mod: 5 sekme, canlı hava değişimi ve çoktan seçmeli/dokunmatik sorular doğrulandı.
  - 1280×800 sahte portal (`iframe`): `4d:ready`, `4d:saved-answers`, 4 başlıkta `(0/4)` sayacı ve `0 / 16` şeridi doğrulandı; ilk turda `4d:answer` ve `4d:activity-finished` (`total: 16`) kontrol edildi, mobil CSS düzeltmesi sonrası `0 / 16` açılış ve el sıkışma yeniden doğrulandı.
  - 360×740 mobil: Yatay taşma yok; alt çubuk ile kamera/pusula düğmeleri çakışmıyor.

## Claude / Öğretmen için kalan adımlar
- `Sosyal/yeryuzumaketi.html` ve bu devir notu öğretmenin onayıyla `main` dalına gönderilmiştir (`git status`'taki diğer yerel dosyalara dokunulmamıştır).
- Canlıda `IYILESTIRME-LISTESI.md` içindeki `T51` maddesi `TEST40` ile denenir (4 başlık ve `ETKINLIK_SONUCLARI` / `ETKINLIK_CEVAPLARI` kontrolü).
- İstenirse `Sosyal/` altındaki eski izlenmeyen taslaklar (`Yeryuzu_Sekilleri_Maketi.html`, `Yeryuzu_Sekilleri_Maketi v0.02.html`) öğretmen onayıyla temizlenebilir.
