# Antigravity görev panosu

Kurallar: `GEMINI.md`. Görevleri öğretmen ya da Claude ekler. Antigravity yalnız **sahibi Antigravity** ve durumu
**BEKLIYOR** olan işi alır. Durumlar: BEKLIYOR → YAPILIYOR (tarih) → DENETİM BEKLİYOR → ONAYA HAZIR / DÜZELTİLMELİ → BİTTİ (tarih).
Denetim: öğretmen "yayınla" deyince Claude bir kez yapar; sonuç bu dosyanın en altındaki **Denetim notları** bölümüne yazılır.

Çakışmayı önlemek için: bulutta çalışan Claude ajanının işleri `claude/` dallarındadır ve buraya yazılmaz.
Bir dosya Claude'un açık bir işindeyse (o dalın `docs/autodev/TASKS.md` dosyasında YARIM) Antigravity o dosyaya dokunmaz.

| Kod | İş | Kabul ölçütü | Kaynak | Risk | Sahibi | Durum | Dal |
|---|---|---|---|---|---|---|---|
| AG1 | `Matematik/sayiproblemleri.html` içindeki gömülü görselleri küçült (~1,6 MB). Dosya adı ve kod mantığı aynı kalır. | Dosya ≤ 600 KB; görseller telefonda net; etkinlik baştan sona oynanıyor; `icerik-denetle` yeni HATA yok | IYILESTIRME A15 | düşük | Antigravity | YAPILIYOR (2026-12-26) | `antigravity/ag1-sayiproblemleri-kucult` |
| AG2 | `Fen/besinlerdegerlendirme.html` (~0,7 MB) ve `Matematik/toplamacikarmaproblem1.html` (~0,65 MB) görsellerini küçült | Her biri ≤ 350 KB; sonuç mesajı kodu değişmemiş; tarayıcı testi geçti | IYILESTIRME A3 | düşük | Antigravity | BEKLIYOR | — |
| AG3 | Renk körlüğü kontrolü: 5 etkinlikte doğru/yanlış geri bildirimi yalnız renkle mi veriliyor? Yalnız renkse ✓ / ✗ simgesi ve kısa yazı ekle | Rapor: 5 dosyanın durumu; düzeltilenlerde renk yanında simge+yazı var; puanlama değişmemiş | IYILESTIRME C4 | düşük | Antigravity | BEKLIYOR | — |
| AG4 | Türkçe yazım/dil denetimi (salt okuma): `Turkce/anafikiranaduygu.html`, `Turkce/tur-atasozu-deyim-sinav.html` ve öğretmenin seçeceği 1 Türkçe etkinliğin yönerge ve soru metinleri | Rapor: "eski → öneri (TDK gerekçesi)" listesi; dosya **değiştirilmez**, kararı Claude ve öğretmen verir | yapay-zeka-is-bolumu.md | düşük | Antigravity | BEKLIYOR | — |
| AG5 | (2026-12-08, Claude ekledi) **13. hafta Türkçe dil denetimi + küçük düzeltme.** Dosyalar main'e gelince başla: `Sosyal/havagozlem.html`, `Matematik/carpmaproblemleri.html`, `Insanhaklari/birlikteyasam.html`, `Trafik/gecisustunlugu.html`, `tools/sketchnote/notlar/sos-hava-olaylari.js` ve `tools/etkinlik-sayfasi/sos-hava-gozlem*.mjs` içindeki yönerge, soru, şık, geri bildirim metinleri. Yalnız yazım/noktalama/anlatım (10–11 yaş, kısa cümle). Soru kimliği, cevap, puan, sayı, kod mantığı **değişmez**. | Dal `antigravity/hafta13-dil`; her değişiklik için "eski → yeni (TDK gerekçesi)" listesi bu dosyanın Denetim notları bölümüne; kararsız kalınanlar değiştirilmez, listeye "öneri" diye yazılır; `icerik-denetle` yeni HATA yok | IYILESTIRME A28, B15 | düşük | Antigravity | BEKLIYOR (dosyalar main'de, 2026-12-08) | — |

| AG6 | (2026-12-10, Claude ekledi) **Deneme Sınavı modülü dil denetimi + küçük düzeltme.** Yeni eklenen `deneme.html`, `sonuclar.html` ve `sinavlar.js` dosyalarındaki tüm Türkçe metinleri (yönerge, düğme, hata mesajı, bilgi kutusu) denetle; yazım/noktalama/anlatım hatalarını düzelt (10–11 yaş dil düzeyi, kısa cümle). Ayrıca her iki HTML dosyasını tarayıcıda 360 px (telefon) ve 1280 px (akıllı tahta) genişlikte aç: yatay kaydırma var mı, düğmeler ≥ 44 px mi, yazılar okunaklı mı — küçük boyut/boşluk sorunlarını düzelt. Soru kimliği, cevap mantığı, `GAS_WEB_APP_URL`, JavaScript işlevleri **değişmez**. | Dal `antigravity/deneme-dil`; her metin değişikliği için "eski → yeni (TDK gerekçesi)" listesi; kararsız kalınanlar değiştirilmez, listeye "öneri" yazılır; tarayıcı testi 360/1280 px geçti; `icerik-denetle` yeni HATA yok | — | düşük | Antigravity | BEKLIYOR | — |

## Denetim notları
(henüz yok)
