# Fen Bilimleri — interaktif deney / simülasyon araştırması (2026-12-06)

Amaç: portalda Fen altında, yıllık plandaki konularla örtüşen interaktif deneyler.

> **Öğretmenin kararı (2026-12-06):** İlk deneme olan PhET "Kuvvet ve Hareket" sayfası yayınlanmadı, bırakıldı.
> Gerekçe: simülasyonda 4. sınıfın bilmediği kavramlar görünüyor (newton, sürtünme kuvveti, hız göstergesi) ve bu yazılar
> değiştirilemiyor. Aşağıdaki öneriler bu gözle yeniden elenmeli: ekranında üst sınıf kavramı ya da birimi olan simülasyon portala konmaz.

## Sonuç (kısa)
- Tek güçlü kaynak **PhET** (Colorado Üniversitesi): ücretsiz, Türkçe, girişsiz, tarayıcıda çalışır.
  İlkokul düzeyinde 28 Türkçe simülasyon var; aşağıdakilerin Türkçe sürümü tek tek açılarak doğrulandı.
- Lisans (29 Mart 2026 sonrası sürümler): **CC BY-NC 4.0** — ticari olmayan sınıf/ödev kullanımı serbest, izin gerekmez.
  Şart: kullanıldığı yerin yanında atıf satırı, PhET logosu simülasyonda kapatılmaz.
  Atıf: "Simülasyon: PhET Interactive Simulations, University of Colorado Boulder, CC BY-NC 4.0 (https://phet.colorado.edu)".
  Portal ileride ücretli ürün olursa ayrı ticari lisans gerekir.
- KVKK: simülasyonların içinde Google Analytics + PhET kullanım sayacı var. Adrese `?yotta=false` eklenince
  ikisi de hiç çalışmıyor (kodda doğrulandı). Portalda her bağlantı bu ekle verilmeli.

## Konu ↔ simülasyon eşleşmesi
Adres kalıbı: `https://phet.colorado.edu/sims/html/<ad>/latest/<ad>_tr.html?yotta=false`

| Ünite (yıllık plan haftası) | Simülasyon (`<ad>`) | Ne yaptırır | Uyum |
|---|---|---|---|
| 3. Kuvvetin Etkileri (13–16. hafta, 14 Ara–8 Oca) | Kuvvet ve Hareket: Temel Prensipler (`forces-and-motion-basics`) | Halat çekme, itme ile hareket başlatma/durdurma/yön | Çok iyi |
| 3. Kuvvetin Etkileri | Mıknatıs ve Pusula (`magnet-and-compass`) | Mıknatıs kutupları, pusulanın sapması | İyi |
| 3. Kuvvetin Etkileri | Mıknatıslar ve Elektromıknatıslar (`magnets-and-electromagnets`, 1. ekran) | Çubuk mıknatıs, kutup çevirme | Orta (2. ekran 4. sınıf üstü) |
| 3. Kuvvetin Etkileri | Sürtünme (`friction`) | Sürtünme ile ısınma | Orta, yalnız tanıtım |
| 4. Maddenin Özellikleri (17–24. hafta) | Maddenin Halleri: Temel Bilgiler (`states-of-matter-basics`) | Katı-sıvı-gaz; ısıtınca/soğutunca hal değişimi | Çok iyi |
| 4. Maddenin Özellikleri | Özkütle (`density`, yalnız "Giriş" ekranı) | Kütle ve hacmi değiştirme, batma-yüzme | İyi (özkütle hesabı kullanılmaz) |
| 5. Aydınlatma ve Ses (25–33. hafta) | Ses Dalgaları (`sound-waves`) / Dalgalar: Giriş (`waves-intro`, Ses ekranı) | Ses kaynağı, sesin yayılması, uzaklaştıkça azalması | Orta (dalga dili sadeleştirilmeli) |
| 6. Basit Elektrik Devreleri (34–37. hafta) | Devre Kurulum Aracı: DC (`circuit-construction-kit-dc`) ve sadeleşmiş "Sanal Laboratuvar" sürümü (`circuit-construction-kit-dc-virtual-lab`) | Pil, ampul, anahtar, kablo ile devre kurma; açık/kapalı devre | Çok iyi |

## Boşluklar (hazır, uygun kaynak bulunamadı → gerekirse kendi HTML'imiz, Codex)
- 1. ünite: Dünya'nın dönmesi/dolanması (gece-gündüz, yıl), kayaç-maden-fosil-toprak: PhET'in "Güneş Sistemim",
  "Yerçekimi ve Yörüngeler" 4. sınıf için ağır. İngilizce kayaç döngüsü sitelerinin düzeyi 6–7. sınıf.
- 2. ünite Besinler: İngilizce tabak oyunları (MyPlate) Türk besin gruplarıyla örtüşmüyor; portalda zaten Fen Besinler var.
- Mıknatısın çektiği/çekmediği maddeleri deneme, karışımları ayırma (eleme, süzme, mıknatıs, buharlaştırma),
  ışık kirliliği, ses kirliliği, geri dönüşüm: PhET'te yok.

## Elenenler
- EBA: öğrenci girişi gerekir, portala gömülemez.
- itch.io "Sanal Laboratuvar" (Türkçe): 280 MB Windows indirmesi, ortaokul–lise kimya; tarayıcıda değil.
- ExploreLearning Gizmos, Legends of Learning: ücretli ya da öğretmen hesabı ister.
- ABC Education gece-gündüz animasyonu, MyPlate oyunları, kayaç döngüsü siteleri: İngilizce, düzey/erişim belirsiz.

## Portala nasıl girer (kurallarla uyum)
- Sonuç kuralı: PhET öğretmen paneline sonuç gönderemez. Bu yüzden her deney için **"Deney sayfası"**:
  üstte PhET (iframe, `?yotta=false`), altta 4–6 gözlem sorusu ("Sağ tarafa bir kişi daha koyunca araba ne yaptı?")
  + rapor motoru (`4d:answer` / `4d:activity-finished`). Böylece ders klasörüne ve takibe girebilir.
- Yeni portal kodu gerekmez: sayfa `Fen/` klasörüne konunca katalog ve portal Fen listesi kendiliğinden gösterir.
  Ayrı bir "İnteraktif Deneyler" bölümü yeni özellik sayılır → 11 Aralık sonrasına.
