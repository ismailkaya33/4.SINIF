# Plan: "Aylık Portal Karnem" — öğrenci ve velinin portal kullanımını takip etmesi

Tarih: 2026-11-30 · Durum: **plan** (yapım 11 Aralık sonrası; özellik molası kararı) · İsteyen: öğretmen

## Amaç
Öğrenci ve velisi, portalda o ay ne kadar çalışıldığını ve hangi konuda tekrar gerektiğini görsün.
Öğretmen her ay ayrı ayrı anlatmak zorunda kalmasın.

## Nasıl görünecek
Öğrenci portalında, "🌟 Aylık Davranış Raporum"un hemen altında yeni bir açılır kart: **📊 Aylık Portal Karnem**.
Veli, çocuğunun koduyla girince aynı kartı görür (davranış raporunu da böyle görüyor). Ay seçilebilir (son 12 ay).

Kartta yalnız öğrencinin **kendi** bilgisi var. Sınıf sıralaması ya da başkasıyla kıyas yok:
- Bu ay portalda çalıştığı gün sayısı
- Bitirdiği etkinlik sayısı, defter notu işaretleri
- Doğruluk: hem yüzde hem söz ("Harika / İyi / Biraz daha tekrar") ve geçen aya göre ▲▼
- Ders ders yüzde çubukları (Türkçe, Matematik, Fen, Sosyal, İnsan Hakları, Trafik)
- **Tekrar etmen gereken en fazla 3 etkinlik** (%70 altı), dokununca açılır

## Ay sonu akışı (öğretmene iş düşmez)
1. Claude tabloyu .xlsx indirir → `tools/aylik-rapor.py` çalıştırır (bugünkü araç).
2. Araç ek olarak `portal-karnesi-yapistir.tsv` üretir (öğrenci başına bir satır, Durum = TASLAK).
3. Claude satırları tablodaki yeni **PORTAL_KARNELERI** sayfasına yapıştırır.
4. Öğretmen öğretmen raporunu inceler, "yayınla" der → Claude Durum'u YAYINDA yapar.
5. İndirilen .xlsx silinir (giriş kodları içerir).

## Yapılacak işler (yaklaşık bir oturum)
| # | İş | Nerede | Not |
|---|---|---|---|
| 1 | `aylik-rapor.py`'ye karne TSV çıktısı | main, `tools/` | Portala dokunmaz |
| 2 | `PortalKarnesi.gs`: öğrencinin yalnız kendi YAYINDA satırlarını döndürür | portal dalı | `VeliRaporu.gs` örnek alınır; öğrenci no oturumdan |
| 3 | Öğrenci sayfasına kart | portal dalı `OgrenciGiris_Guncel.html` | Önce önizleme (V7 kararı) |
| 4 | `portal-sonuc-testi.mjs` + sahte veriyle önizleme | yerel | Sonuç kuralı 4 |
| 5 | Yayın (öğretmen onayı) → TEST40 ile deneme | canlı | TEST40 deneme listesine |
| 6 | Velilere tek seferlik WhatsApp bilgi mesajı (taslağı Claude yazar, öğretmen gönderir) | — | |

## KVKK 3 soru
- **Gizlilik metninde var mı?** Evet: "Etkinlik ve değerlendirme sonuçları" işleniyor; "çocuğunuz yalnız kendi sonuçlarını görür".
- **Veli onay formunda var mı?** Evet: madde 1 "etkinlik/değerlendirme sonuçları, tamamladım işaretleri"; 39 veli EVET.
- **Ne zaman silinecek?** Ders yılı sonunda, diğer sonuçlarla birlikte (metindeki süre). `PORTAL_KARNELERI` aynı silme listesine eklenir.
Yeni veri toplanmıyor; var olan sonuçların özeti gösteriliyor.

## Öğretmenin seçeceği (yapımdan önce)
1. ~~Doğruluk yüzde olarak mı, yalnız sözle mi gösterilsin?~~ **Karar (2026-11-30): yüzde + söz birlikte.**
   Söz eşikleri öğretmen raporundaki renklerle aynı: ≥85 "Harika", 70–84 "İyi", <70 "Biraz daha tekrar".
2. ~~Öğretmen notu sütunu olsun mu?~~ **Karar (2026-11-30): olmasın.** Karttan "İsteğe bağlı kısa öğretmen notu" çıkarıldı.

## Takvim
- 11 Aralık sonrası ilk oturum: 1–4. adımlar.
- Aralık sonu: ilk karne yayında, velilere bilgi mesajı.
