# B13–B14 plan taslağı

8 Aralık 2026 · Claude incelemesi → öğretmen onayı · Uygulama: **11 Aralık 2026 sonrası**. Bu teslim yalnız plandır.

## B13 — Hatırlama Köprüsü

- **Öneri:** Haftada bir, 2–3 hafta önce işlenen tek konudan 3 soru; tahtada 5–7 dakikalık ortak tekrar. Cevaplar bireysel kaydedilmez; çözüm ve kısa gerekçe birlikte açılır.
- **Seçim:** Öğretmen haftalık tek satır verir: `hafta | ders | tekrar konusu | işlendiği hafta`. Codex mevcut etkinliklerden kazanımı uygun, farklı durumlar içeren, kolaydan zora üç soru seçer. İçerik listesi `kaynak dosya | mevcut soru kimliği` tutar; kimlik yoksa bölüm + soru sırası ve kısa metin başlangıcı kullanılır. Kaynaklar değiştirilmez; yeni soru yazmak yerine seçilenler bağımsız kısa tahta sunumuna derlenir. Kazanım kodu kaynaktan doğrulanır; belirsizse “doğrulanmalı” yazılır.
- **Seçenekler:** Tahta: baskı ve giriş gerektirmez; bireysel eksikleri göstermez (**önerilen**). Baskı: herkes kendi hızında çözer; çoğaltma ve dağıtma yükü vardır, yanında aynı soruların tahta sürümü gerekir. Portal: bireysel dönüt sağlar; sonuç motoru, sabit soru kimlikleri, takip kaydı ve test gerektirir. Sonuç kuralı gereği kayıtsız yeni ders etkinliği olarak yayınlanamaz; bu planın öğrenci verisi toplamama sınırına uymaz.
- **Risk / sınır:** Üç soru yalnız hatırlatma içindir; skill’deki kazanım başına en az dört maddelik değerlendirme yerine geçmez. Ezberlenen cevabı tekrarlamamak için farklı kaynak soruları seçilir. Portal alternatifi ayrıca gizlilik metni, veli onayı ve silme süresi sorularını doğurur; bu taslak kapsamında uygulanmaz.

## B14 — Çıkış bileti

- **Öneri:** Haftada **2 kart/öğrenci**; öğretmenin seçtiği iki ders sonunda 2–3 dakika. Bir A4’te aynı karttan 4 adet (2 × 2, yaklaşık 105 × 148,5 mm alan); kesme çizgisi ve yazma boşluğu. Kartta günün kazanımı öğrenci diliyle, **1 kısa soru** ve `☐ anladım  ☐ yarım  ☐ anlamadım` bulunur. Ad, kod veya başka tanıtıcı alan olmaz.
- **Araç:** Mevcut `tools/etkinlik-sayfasi/` yapısı iki A4 içindir; hazır dört kart desteği varsayılmaz. İlk denemede ayrı, yazdırılabilir A4 HTML düzeni; aynı sorunun tahta verisi `tools/tahta-sunum/` üzerinden hazırlanır, çıktı `Baski/tahta/<Ders>/<Başlık> (çıkış kartı).html` olur. Günün sorusu düzeni sunum örneğidir; kart baskısını tek başına karşılamaz. Kalıcı araç genişletmesi deneme sonrasında ayrıca değerlendirilir.
- **Görünüm / kontrol:** 5 Aralık kararına uygun küçük yavru kurt, ders/görev simgesi, beyaz zemin ve az mürekkep; çizimler `tools/gorsel-kutuphane.mjs` ile. Tahtada maskot yok. B13 baskısı da aynı tarzda olur. Mini biçimlerde üç soru/tek soru sınırı korunur; uzun görsel bulmaca eklenmez, uygun soruda küçük işlevsel çizim kullanılır. Cevap ve gerekçe öğretmen kopyasında ayrı tutulur; baskı–tahta eşliği ve A4 taşması denetlenir.
- **Veri / risk:** Kartlar karıştırılarak isimsiz toplanır; öğretmen 2 dakikada yalnız ertesi günün tekrar konusunu seçer, bireysel sonuç/çetele tutmaz. Fotoğraf, tarama, dijital aktarım ve arşiv yok; inceleme sonrası kâğıtlar imha edilir. El yazısı tanınabilir: kimlikle ilişkilendirilmez. Tek soru ve öz değerlendirme not vermeye yetmez. Bu akışta öğrenci verisi toplanmaz; kimlikli saklama istenirse gizlilik/onay/silme soruları yeniden doğar.

## Tahmini emek (dakika; ilk kurulum / sonraki haftalık hazırlık)

| İş | Codex | Claude | Öğretmen |
|---|---:|---:|---:|
| B13: üç soru + tahta | 30–45 / 10–15 | 10–15 / 5–10 | 5–10 / 3–5 |
| B14: dört kart düzeni + iki farklı kart + tahta | 60–90 / 15–25 | 15–20 / 5–10 | 10–15 / 5–10 |

Sınıf uygulama süreleri yukarıda, hazırlık tahminlerine dahil değildir. B13 portal alternatifi ek **Codex 90–150, Claude 45–75, öğretmen 15–20 dakika**; erişim ve canlı denemeye bağlı kaba tahmindir. Onay konusu: B13 tahta, B14 haftada iki kart; önce bir haftalık deneme. Dayanak: iş brifi, `CLAUDE.md` Kurallar/sonuç kuralı, `IYILESTIRME-LISTESI.md` B13–B14 ve 2026-12-05 kararı, `4d-icerik-uret` §1, §6.0a–b ve içerik standartları.
