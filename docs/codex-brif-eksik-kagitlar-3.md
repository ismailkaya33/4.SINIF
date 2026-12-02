# Codex iş tarifi — Eksik etkinlik kâğıtları, 3. parti (2026-12-02)

Okuman gerekenler, dokunmayacağın yerler, genel kurallar, kontrol ve teslim: **`docs/codex-brif-eksik-kagitlar-1.md` ile aynı.**
Ek örnek: `tools/etkinlik-sayfasi/tr-cumle-bilgisi.mjs`, `tools/etkinlik-sayfasi/tr-cikarim-baslik.mjs`, `tools/etkinlik-sayfasi/tr-es-sesli.mjs`.
Türkçe kazanım kodu yazma; ilk satıra "Türkçe <alan>; kazanım kodu doğrulanmalı" yaz.
Bütün okuma metinleri **özgün** olsun (ders kitabından ya da yayımlanmış eserden alıntı yok); her metin 60–110 sözcük.
Yazım ve noktalama **TDK Yazım Kılavuzu**'na göre; emin olmadığın kuralı kullanma. Mevcut `tr-metnin-bolumleri` ve
`tr-gercek-hayal` kâğıtlarıyla aynı soruları tekrar etme.
Doluluk: her sayfa 6–7 blok; Edge açılmazsa örnek dosyaların hacmine göre ayarla (Claude ölçer).

### 1. `tr-yazim-kurallari.mjs` — "Sözcüklerin Doğru Yazımı"
Büyük harflerin kullanımı (cümle başı; kişi, yer, ülke, kurum adları; belirli bir tarih bildiren gün ve ay adları:
"29 Ekim 1923 Pazartesi" ama "her pazartesi"), bağlaç "de/da" ayrı – bulunma eki "-de/-da" bitişik (ayırt etme yolu:
cümleden çıkarınca anlam bozulmuyorsa bağlaçtır), bağlaç "ki" ayrı (ör. "Öyle yorulduk ki…") – "-ki" eki bitişik
("evdeki", "yarınki"), soru eki "mi" ayrı ve uyuma göre (mı, mi, mu, mü), sayıların yazıyla yazılışı ayrı ("on beş",
"yüz yirmi"), sık yanlış yazılan sözcükler (yanlış, herkes, şoför, yalnız, kirpik, egzoz, sürpriz, tıraş, eşofman,
orijinal; tablo: yanlış biçim → doğru biçim). Bloklar: boşluk doldurma, doğru/yanlış biçim seçme, hatalı paragrafı
düzeltme (en az 6 hata, cevap anahtarında hepsi), "de/da bağlaç mı ek mi?" sınıflandırması, gerekçe yazma.

### 2. `tr-noktalama.mjs` — "Noktalama İşaretleri"
Nokta, virgül (eş görevli sözcükleri ayırma, hitaptan sonra), soru işareti, ünlem işareti, iki nokta (açıklama ve örnek
verilecekse; konuşma çizgisinden önce), tırnak işareti (aktarılan söz, vurgulanan ad), kesme işareti (özel adlara gelen
ekler: Ankara'ya, Ece'nin; kurum adlarına gelen ekler ayrılmaz notu verme — 4. sınıf sınırı), kısa çizgi (satır
sonunda bölünen sözcük, hece sınırından), konuşma çizgisi (karşılıklı konuşmada satır başı). Bloklar: işaret–görev
eşleştirme, cümle sonuna uygun işareti koyma, işaretsiz kısa bir konuşma metnini noktalama (cevap anahtarında tam
metin), kesme işareti gereken/gerekmeyen sözcükleri sınıflandırma, hata bulma ("Ali, eve gitti mi." gibi), anlam
değişimi ("Gel, bakalım." / "Gel bakalım." gibi tek örnek, gerekçeli).

### 3. `tr-konu-ana-fikir.mjs` — "Metnin Konusu, Ana Fikri ve Ana Duygusu"
Tanımlar: konu = metnin neyi anlattığı (kısa öbek), ana fikir = yazarın vermek istediği mesaj (tam cümle), ana duygu =
metinde baskın olan duygu (özellikle şiirde). 3 özgün kısa metin (biri dört dizelik özgün şiir) + her biri için konu /
ana fikir / ana duygu; çeldiricili seçim (ayrıntıyı ana fikir sanma, konuyu ana fikir sanma), "Bu cümle ana fikir mi,
yardımcı fikir mi?" sınıflandırması, verilen ana fikre uygun 2–3 cümlelik kısa paragraf yazma, Kaan'ın hatalı cevabını
düzeltme (konuyu ana fikir diye yazmış).

### 4. `tr-hikaye-unsurlari.mjs` — "Hikâye Unsurları"
Olay, kişiler (ana ve yardımcı kişi), yer, zaman. 2 özgün kısa hikâye (biri yeri ve zamanı dolaylı ipucuyla verir:
"kar yağıyordu, zil çaldı" → kış, okul). Bloklar: hikâye haritası tablosu, 5N1K soruları (kim, ne, nerede, ne zaman,
nasıl, neden), ipucundan yer/zaman çıkarımı (gerekçeli), bir unsuru değiştirince olayın nasıl değişeceği (yer: köy →
şehir), ana kişi ile yardımcı kişiyi ayırt etme, eksik unsuru tamamlayarak 3–4 cümlelik kısa hikâye yazma.
