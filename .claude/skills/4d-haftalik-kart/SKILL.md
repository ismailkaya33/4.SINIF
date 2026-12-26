---
name: 4d-haftalik-kart
description: 4/D öğretmeninin haftalık hazırlığı tek mesajla başlatması için kullan. "Haftalık kart", "iş kartı", "kartı getir", "haftayı hazırlayalım" isteklerinde ya da öğretmen doldurulmuş kartı yapıştırınca çalışır. Bilinenleri doldurulmuş kart sunar, izinleri başta alır, tek örnek gösterir, kalanını sormadan bitirir.
---

# 4/D — Haftalık iş kartı (öğretmenin isteği, 2026-12-26)

Amaç: haftalık hazırlıkta gidiş gelişi azaltmak. Öğretmen kartı **bir kez** doldurur; ara onay yalnız örnekte ve resimlerde.
Kod bilmez; sade ve kısa yaz.

## 1. Kartı getir
1. `git pull` (main), sonra `node tools/haftalik-hatirlatma.mjs [pazartesi tarihi]`. Hafta söylenmediyse **sıradaki okul haftası**.
2. Konuları `4d-haftalik-hatirlatma` bölüm 2'ye göre portal içeriğiyle eşleştir; kâğıtlar için `Baski/<Ders adı>/` klasör
   adlarına bak. Emin olmadığını "emin değilim" diye yaz.
3. Aşağıdaki kartı **bildiklerin doldurulmuş** olarak, tek kod kutusunda ver. Boşlara ne yazılacağını tek satırda anlat.
   Üretime başlama, başka soru sorma.

```
HAFTALIK KART
Hafta: <no> (<tarihler>)
Konular: <ders – konu; ders ders, Claude doldurur>
Eksik görünenler: <numaralı liste, Claude doldurur>
Geçen hafta işlenmeyen konu:
Çocukların takıldığı yer:
Hazırlansın (numara ya da "hepsi"):
İstemediklerim:
Nasıl anlatıyorum (istersen tahta/defter fotoğrafı ekle):
Yayın izni (yok / site / site + öğretmen paneli):
```
Karta öğrenci adı yazılmaz ("6 çocuk" yeter). Ad yazılırsa ya da fotoğrafta görünürse dosyaya, brife, dış araca aktarma.

## 2. Dolu kart gelince
- Boş satır engel değildir: takıldığı yer/istemedikleri boşsa yok say; "Hazırlansın" boşsa sor; yayın izni boşsa **yok** say.
- İşlenmeyen konu varsa listeyi ona göre kaydır; işlenmemiş konuya ödev/değerlendirme hazırlama.
- **Takıldığı yer işe yansır:** o yanılgı çeldiricilere ve hata bulma sorularına girer; ayrıca dersin ilk 10 dakikası için
  3–5 maddelik kısa bir telafi önerisi yaz (dosya değil, sohbette).
- İşleri sırala ve tek mesajda söyle. **Bir sohbette en çok 3 iş**; fazlası için yeni sohbete yapıştırılacak hazır cümle ver
  (kartın ilgili satırları içinde olsun).

## 3. Tek örnek göster
İlk işten **tek parça** (bir soru + resmi, bir defter notu sayfası ya da etkinliğin bir bölümü) yap, göster, "Tarz uygun mu?" diye sor.
Matematikte işlem anlatımı varsa örnekte mutlaka o görünür. Beğenilmezse yalnız örnek düzeltilir. Beğenilen tarz bilinen bir
kalıpsa (ör. Yol A defter notu) ve yeni anlatım yoksa örnek atlanabilir.

## 4. Kalanını sormadan bitir
- Üretim `4d-icerik-uret`'e göre; uzun iş ve yazılı sayfa Codex'te, yazısız resim önce Canva'da. Codex'i Claude çalıştırır ve
  bitişini kendisi izler; öğretmenden "bitti" haberi beklenmez.
- Yeni resimler **tek seferde toplu** gösterilir; onaysız resim baskıya ya da portala gitmez.
- Denetim ve testler hafiflemez (`pedagojik-denetci`, cevap doğrulama, `sonuc-takip-kontrol.mjs`).

## 5. Yayın izninin sınırı
| Kartta | Yapılabilen |
|---|---|
| yok | Hiçbir gönderim; sonunda ne gönderileceğini söyle ve sor |
| site | Yalnız karttaki işlerin dosyaları `main`'e |
| site + öğretmen paneli | Ek olarak bu etkinliklerin takip listesi kaydı (`4d-etkinlik-takibe-al`) portal dalına |

- İzin **yalnız o kartın işleri** içindir; sonraki haftaya taşınmaz. Portal kodunda başka değişiklik her zaman ayrıca sorulur.
- Denetimde hata, emin olunmayan cevap/kazanım, kişisel veri ya da onaysız resim varsa izin olsa da gönderme; dur ve sor.
- Baskı kâğıtları gönderilmez (`4d-icerik-uret` 6.0c).

## 6. Teslim
Kısa liste: ne hazır, dosyası nerede, ne yayınlandı, ne denenmedi. Ardından **"Bakmanız gereken 3 yer"**: en riskli üç nokta,
her biri tek cümle ve dosya bağlantısıyla. TEST40 denemesi gerekenler iyileştirme listesine yazılır.
