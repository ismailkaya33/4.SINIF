# Codex brifi — Görsel Sanatlar: Görsel Sanat Alanındaki Meslekler (2026-12-13)

Kazanım: **G.4.2.5. Görsel sanat alanındaki meslekleri söyler.** (4. sınıf, 10 yaş)
Çıktı: 2 sayfa A4 basılı etkinlik + cevap anahtarı + tahta sürümü. Portala gitmez.

Kurallar: `Baski/Ayarlar/`, `portal/`, `KVKK/`, `VeliRaporlari/` açma. Commit/push yok. Okul/öğretmen/öğrenci adı yok.
Kâğıt fotokopide basılır → kâğıt resimleri **siyah-beyaz, minimalist** (sade çizgi, beyaz zemin, az öğe, yazısız).
Renkli resim yalnız tahta kapağında. Türkçe yazım kusursuz (ç, ğ, ı, İ, ö, ş, ü).

## Nereye
- `tools/gorsel-sanatlar-yap.mjs` içine üçüncü etkinlik olarak `meslek()` ekle; `node tools/gorsel-sanatlar-yap.mjs meslek`
  ile basılsın (argümansız çalışınca üçü de). Var olan `belge`, `baslik`, `kimlik`, `alt`, `tahta`, `cevapBtn`, `resim`
  yardımcılarını ve aynı sayfa stilini kullan; başlıktaki maskot öbür iki etkinlikteki gibi `maskot-adim-6`.
- Konu klasörü: `Baski/Görsel Sanatlar/Görsel Sanat Alanındaki Meslekler/` (resimler `resim/`).

## Meslekler (10 tane; tanımlar kısa, çocuk dili)
ressam (tuval ve boyayla resim yapar) · heykeltıraş (taş, ahşap, kil, metalden heykel yapar) · grafik tasarımcı (afiş,
logo, kitap kapağı tasarlar) · fotoğrafçı (fotoğraf çeker) · mimar (bina tasarlar, planını çizer) · illüstratör / çizer
(kitaplara resim çizer) · karikatürist (komik, düşündüren çizimler yapar) · seramik sanatçısı (kilden çanak, vazo yapıp
fırında pişirir) · ebru sanatçısı (su üstündeki boyaları kâğıda aktarır) · hattat (yazıyı sanatla, özenle yazar).
Moda tasarımcısı ve animasyon sanatçısı tahtada "başka meslekler" olarak anılabilir.

## Resimler (Codex görüntü üretimiyle çizer)
- `arac-*.png` — her mesleğin TEK aracı/ürünü, kare, siyah çizgi, yazısız: palet ve fırça, keski ve çekiç,
  fotoğraf makinesi, cetvel-gönye ve bina planı, kil vazo ve çömlekçi çarkı, ebru teknesi (su üstünde desen),
  kamış kalem ve hokka, kalem ve çizim tableti (grafik tasarım), karikatür balonlu çizim kâğıdı, resimli kitap.
- `kapak-renkli.png` — tahta kapağı: bir atölyede farklı sanat araçları (suluboya, renkli, yazısız, insan yüzü yok).

## Sayfa 1
1. **Meslek – araç eşleştirme:** solda 10 araç resmi (harfli A–J), sağda karışık sırada meslek adları; öğrenci harfi yazar.
2. **Kim olabilir?** 5 kısa bilmece (1. tekil ağızdan). Örnek: "Kili çarkta döndürür, vazomu fırında pişiririm. Ben ……"
   En az ikisi akıl yürütme istesin (ör. "Çizdiğim plana göre okul yapılır; ama tuğlayı ben dizmem. Ben ……" → mimar).
3. **Hangisi farklı?** 3 satır, her satırda 4 sözcük; görsel sanatla ilgisi olmayan meslek ya da araç bulunup neden
   yazılır (ör. ressam · hattat · fırıncı · heykeltıraş → fırıncı). Kelime havuzu yok.

## Sayfa 2
4. **Bir sanatçıyla röportaj:** öğrencinin tanıdığı ya da araştırdığı bir görsel sanat mesleği için 4 soru-cevap satırı
   (Hangi araçları kullanırsınız? Bir işi bitirmek ne kadar sürer? …) + "Bu meslek için hangi beceriler gerekir?"
   işaretleme (☐ sabır ☐ dikkat ☐ hayal gücü ☐ el becerisi ☐ renk bilgisi ☐ ……).
5. **Kendi meslek kartımı tasarlıyorum:** büyük çerçeve: "Büyüyünce olmak istediğim görsel sanat mesleği", kendini o
   meslekte çiz (boş alan), altında "Ürettiğim eser:", "Kullandığım araçlar:" satırları. Sayfa boşluk bırakmadan dolsun.

Cevap anahtarı: 1., 2., 3. bölümler (3'te kısa gerekçe). 4–5 kişisel.

## Tahta
Kapak (renkli resim) → her meslek için bir slayt (araç resmi + adı + bir cümle) → eşleştirme (dokununca harf açılır)
→ bilmeceler (her biri `cevapBtn`) → hangisi farklı (cevap + gerekçe açılır) → röportaj ve meslek kartı yönergesi.

## Bitince
`node tools/gorsel-sanatlar-yap.mjs meslek` → "2 sayfa"; `kaynak/onizleme-1.png`, `-2.png` ve cevap anahtarına bak, taşma
ya da büyük boşluk varsa düzelt. Kısa rapor yaz.
