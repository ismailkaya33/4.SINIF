# Codex brifi — 15. hafta basılı kâğıtlar ve Türkçe defter notu (2026-12-19)

Bu dosyalar **yalnız bu bilgisayarda** kalır (`Baski/`), GitHub'a ve portala gitmez. Commit/push yok. Dokunma: `portal/`,
`.github/`, `icerik-katalogu.json`, `defter-notlari.json`, `tools/etkinlik-sayfasi-yap.mjs`, `tools/tahta-sunum-yap.mjs`.
Kurallar: `.claude/skills/4d-icerik-uret/SKILL.md` bölüm 6.0, 6.0a, 6.0b; kâğıt biçimi `tools/etkinlik-sayfasi/OKU-BENI.md`;
yakın örnek konu dosyaları `tools/etkinlik-sayfasi/sos-dogal-beseri.mjs`, `tools/etkinlik-sayfasi/sos-hava-olaylari.mjs`.

## Ortak kurallar (iki kâğıt için)
- 2 sayfa A4 etkinlik + ayrı cevap anahtarı; iki sütun, sıkı; araç doluluk %85–100 yazmalı.
- Görselli tarz (`gorsel` açık): küçük yavru kurt maskotu, ders ve görev simgeleri, sayfa altında "kolaydı / biraz zordu /
  zordu" yüzleri, "Ad Soyad / No" yalnız 1. sayfada. Konuya ait resimleri sen çiz: **resim olarak** (siyah-beyaz çizgi
  resim, PNG), `Baski/<Ders>/<Konu>/resim/<ad>.png`, blokta `gorsel:` + `gorselGen:` ile. **Elle kodlanmış SVG
  sahne/harita YASAK** (2026-12-19 öğretmen kararı).
- En az bir görsel soru türü: `labirent`, `sifre` ya da `resim`. Çeşit: boşluk doldurma (kelime havuzlu), D/Y, eşleştirme,
  sınıflandırma, kısa okuma parçası + sorular. Tahtada sürüklenebildiği için kelime havuzlu `bosluk` ve `siniflandir` tercih.
- **Sorular kolay olmasın:** her kâğıtta hata bulma ve gerekçe isteyen en az 3 soru.
- Tahta sürümü aynı konu dosyasından: `node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs` (✓ görülmeli).
  Tahtadaki öğrenci adları yalnız `Baski/Ayarlar/sinif-listesi.json`'dan araçla gelir; depoya ad yazma.
- Sonunda `node tools/baski-duzenle.mjs` (konu `tools/baski-duzen.json`'da yoksa ekle).

## 1. Sosyal — Afetlere Hazırlık (etkinlik kâğıdı + tahta)
- Konu dosyası `tools/etkinlik-sayfasi/sos-afet-hazirlik.mjs`, `konu: 'Afetlere Hazırlık'` → çıktı
  `Baski/Sosyal Bilgiler/Afetlere Hazırlık/`. Kazanım `SB.4.3.6` (yıllık plandan; metnini planda bulup başlığa yazma, kod yeter).
- Bu klasörde defter notu (2 sayfa) ve kes-yapıştır var; portal etkinliği `Sosyal/afethazirlik.html` (Hazır Ekip).
  Kâğıt bu etkinliğin sorularını **tekrar etmez**; defter notundaki bilgileri pekiştirir.
- İçerik: deprem, sel, yangın, heyelan, çığ, fırtına; afet öncesi (aile afet planı, toplanma alanı, deprem çantası,
  sabitleme), sırası (çök-kapan-tutun, yangında eğil, selde yüksek yer) ve sonrası (asansör yok, 112, görevlilerin
  sözünü dinle). Korkutucu, yaralı gösteren resim yok.
- Görsel soru önerisi: `labirent` (deprem anında doğru davranışlardan toplanma alanına), çanta için `resim` (çantaya
  girecekleri boya). Hata bulma: "Ali deprem bitince asansörle indi…" türü kısa durum metinleri.

## 2. Türkçe — Karşılaştırma, Benzetme ve Örneklendirme (defter notu + kes-yapıştır + kâğıt + tahta)
Klasör: `Baski/Türkçe/Karşılaştırma, Benzetme ve Örneklendirme/` (`defter notu/` içinde istemler ve örnek resimler hazır).
Kaynak kitap: Türkçe Avcı 107–112. Kazanım kodu **doğrulanmalı** → kâğıda kod yazma.

### 2a. Defter notu (Yol A)
1. Sayfa: `defter notu/istem-sayfa.txt` istemini **aynen** kullan, örnek resimleri `-i` ile ver; çıktı
   `defter notu/sayfa.png`. Komut kalıbı (istem `-i`'den önce):
   örnek resimler konu klasörüne **kopyalanmaz**; tam yolla ver
   (`$y="C:\Users\ismai\Projeler\4.SINIF\Baski\ornekler\defter-notu-stili\yol-A"`):
   `codex exec "<istem>" --skip-git-repo-check -C "<klasör>" --sandbox workspace-write -i "$y\ornek-zenginlik.png" "$y\ornek-resim-tarzi.jpg" "$y\ornek-resim-tarzi-2.jpg"`
2. Kes-yapıştır: `defter notu/istem-kes.txt` → `defter notu/kes-harita.png`, `defter notu/kes-at.png`. Dizim için
   `tools/kes-yapistir/` altında yeni JSON yaz (örnek: aynı klasördeki eski konuların JSON'ları) ve
   `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/tr-benzetme-orneklendirme.json`; PDF konu klasörüne.
3. Yazıyı **harf harf** kendin denetle (ç, ğ, ı, İ, ö, ş, ü; istemdeki metinle birebir). Hatalıysa yeniden çiz.
   Portala koyma: portal PNG'sini ve `defter-notlari.json` satırını Claude, öğretmen resmi onaylayınca ekler.

### 2b. Etkinlik kâğıdı + tahta
- Konu dosyası `tools/etkinlik-sayfasi/tr-benzetme-orneklendirme.mjs`, `konu: 'Karşılaştırma, Benzetme ve Örneklendirme'`.
- Üç anlatım yolunu ayırt ettir: karşılaştırma (benzer/farklı yön), benzetme (benzeyen–benzetilen–yön; gibi, sanki, kadar),
  örneklendirme (örneğin, mesela, söz gelimi). "gibi"nin benzetme ve örnek vermedeki iki kullanımını ayırt eden en az iki soru.
- Bir önceki kâğıt `Baski/Türkçe/Karşılaştırma Cümleleri/` (daha/en/kadar) sorularını tekrar etme.
- Kısa okuma parçası özgün olsun (ders kitabından alıntı yok); parçada üç anlatım yolunun her biri en az bir kez geçsin.

## Teslim (Claude denetler)
Her araç çıktısındaki ✓ ve doluluk yüzdesi; oluşan PDF/HTML yolları; defter notu ve kes-yapıştır PNG'leri; başka dosyaya
dokunduysan nedeni. Resimler öğretmene gösterilmeden baskıya gitmez.
