# Codex iş tarifi — Eksik etkinlik kâğıtları, 1. parti (2026-12-02)

Hazırlayan: Claude. Öğretmenin isteği: dönem başından beri kâğıdı olmayan konulara 2 sayfalık basılı etkinlik kâğıdı.
Bu partide 6 konu: Fen 1. ünite (3) + Matematik sayılar (3).

## Okuman gerekenler (yalnız bunlar)
- `tools/etkinlik-sayfasi/OKU-BENI.md` — konu dosyası biçimi, blok türleri, doluluk kuralı.
- `.claude/skills/4d-icerik-uret/SKILL.md` bölüm 3 (soru/çeldirici) ve 6.0a (etkinlik sayfaları).
- Örnek konu dosyaları: `tools/etkinlik-sayfasi/fen-kuvvetin-etkileri.mjs`, `tools/etkinlik-sayfasi/mat-toplama.mjs`,
  `tools/etkinlik-sayfasi/mat-carpma.mjs`, `tools/etkinlik-sayfasi/sos-kroki.mjs`.

## Dokunma / açma
`portal/`, `.github/`, `KVKK/`, `VeliRaporlari/`, `AylikRapor/`, `YillikPlan/`, `Baski/tahta/sinif-listesi.json`,
`icerik-katalogu.json`, `bu-hafta.json`. Mevcut konu dosyalarını değiştirme. Commit/push yapma.
Kâğıtlarda okul, öğretmen ya da gerçek öğrenci adı geçmez (kurgu kişi adı serbest: Ece, Kaan, Defne, Mert gibi).

## Genel kurallar
- Her konu = tek dosya `tools/etkinlik-sayfasi/<ad>.mjs`, 2 sayfa (`sayfalar: [[...],[...]]`), her sayfa %85–100 dolu.
- İlk satır yorum: kazanım kodları ve "kazanım kodu yıllık plandan; içerik MEB 4. sınıf".
- 5–8 blok, farklı türler (boşluk doldurma, sınıflandırma, tablo, eşleştirme, doğru-yanlış, kısa cevap, problem).
- **Zorluk (öğretmenin kararı):** tek adımlı, küçük sayılı soru yetmez. Her kâğıtta en az 2 blok: çok adımlı, tersine
  düşünme ("hangi sayı olabilir?"), hata bulma ("Kaan şöyle yaptı, hatası ne?") ya da gerekçe yazma.
- Cevap anahtarı alanları eksiksiz; matematikte her cevap elle hesaplanıp iki kez kontrol edilmiş olmalı.
- 10–11 yaş dili, kısa yönerge, TDK yazımı (millî, hâlâ, kâğıt gibi şapkalar dâhil).
- Görsel: gerekmedikçe yok; gerekiyorsa basit satır içi SVG (siyah-beyaz). Dış resim yok.

## Konular

### 1. `fen-kayaclar.mjs` — F.4.1.1.1 "Yer kabuğunun kara tabakasının kayaçlardan oluştuğunu belirtir."
Başlık: "Yer Kabuğu ve Kayaçlar". İçerik: yer kabuğu Dünya'nın en dış katmanıdır; karaların ve okyanus tabanlarının altı
kayaçlarla kaplıdır; kayaç = bir ya da birden çok mineralin oluşturduğu katı doğal madde (sade dille); toprak, kum, çakıl
kayaçların parçalanmasıyla oluşur; kayaçlar renk, sertlik, parlaklık, desen/tane büyüklüğü bakımından farklıdır;
örnekler: granit, mermer, kireç taşı, bazalt, çakıl taşı, ponza taşı (suda yüzebilir). Kayaçların oluşum çeşitleri
(magmatik vb.) ve Dünya'nın iç katmanları ayrıntısı **verilmez** (4. sınıf sınırı). Gözlem tablosu (renk/sertlik/doku),
"hangisi kayaç değil?" sınıflandırması (ör. tuğla, cam, beton = insan yapımı), gerekçeli doğru-yanlış.

### 2. `fen-madenler-fosiller.mjs` — F.4.1.1.2, F.4.1.1.3
Başlık: "Madenler ve Fosiller". Sayfa 1 madenler: madenler kayaçların içinde bulunur; ham madde olarak kullanılır;
örnek–kullanım eşleştirmesi (demir: köprü, araç, çivi; bakır: elektrik kablosu; altın-gümüş: takı; alüminyum: kutu,
folyo; bor: cam, temizlik ürünleri — Türkiye'de çok bulunur; mermer: yapı kaplaması; kömür: yakıt); madenler
yenilenemez/sınırlıdır → geri dönüşüm ve tasarruf. Tartışma sorusu (gerekçeli): "Bir dağda maden bulundu, çıkarılmalı mı?"
Sayfa 2 fosiller: fosil = çok eski canlıların kalıntı ya da izlerinin kayaçlarda korunması; oluşum sırası (canlı ölür →
çamur/kumla örtülür → katmanlar birikir, sertleşir → iz/kalıntı taşlaşır) — **sıralama** bloğu; fosil örnekleri (kemik,
kabuk, yaprak izi, ayak izi, kehribar içindeki böcek, buzda korunan mamut); fosillerden ne öğreniriz (geçmişteki canlılar,
o yerin eskiden deniz olup olmadığı). Hata bulma: "Dün ölen bir kuşun tüyü fosildir." gibi yanlış ifadeyi düzelt.

### 3. `fen-dunyanin-hareketleri.mjs` — F.4.1.2.1, F.4.1.2.2
Başlık: "Dünya'nın Hareketleri". Dönme: Dünya kendi ekseni etrafında batıdan doğuya döner, bir tur ≈ 24 saat = 1 gün →
gece ve gündüz. Dolanma: Güneş etrafında dolanır, bir tur ≈ 365 gün 6 saat = 1 yıl; 4 yılda bir artık yıl (Şubat 29).
Güneş'in doğudan doğup batıdan batıyor gibi görünmesi dönmenin sonucudur. **Mevsimlerin oluşumu verilmez** (üst sınıf
konusu). Bloklar: dönme/dolanma karşılaştırma tablosu, el feneri–top deneyi düzeneği (SVG ile basit çizim olabilir;
"aydınlık yüz/karanlık yüz" etiketleme), saat ve gün hesabı (ör. "3 gün kaç saat?", "730 gün yaklaşık kaç yıl?"),
"Ankara'da gündüzken dünyanın öbür yüzündeki bir şehirde ne olur?" gibi çıkarım, yanılgı düzeltme ("Güneş Dünya'nın
etrafında döner.").

### 4. `mat-sayilar.mjs` — M.4.1.1.1, M.4.1.1.2, M.4.1.1.3
Başlık: "Doğal Sayılar: Okuma, Yazma, Basamak". 4-5-6 basamaklı sayıları okuma–yazma (yazıyla ↔ rakamla; sıfırlı
sayılar: 304 050, 70 009 gibi tuzaklı), 10 000'e kadar yüzer ve biner ileri/geri sayma (boşluk doldurma dizileri),
bölük–basamak tablosu, basamak değeri ve sayı değeri ayrımı, çözümleme (ör. 506 208 = 500 000 + 6 000 + 200 + 8),
tersine: "Binler bölüğü 45, birler bölüğü 7 olan sayı?" (45 007), verilen rakamlarla en büyük/en küçük 6 basamaklı sayı,
hata bulma (yanlış okunmuş/yazılmış sayı).

### 5. `mat-yuvarlama-siralama.mjs` — M.4.1.1.4, M.4.1.1.5
Başlık: "Yuvarlama ve Sıralama". En yakın onluğa ve yüzlüğe yuvarlama (5 ve üstü yukarı; 995 → 1000 gibi taşan
örnekler), sayı doğrusu üzerinde gösterme (SVG ya da metinle), tersine: "En yakın onluğa yuvarlanınca 350 olan doğal
sayılar hangileri?" (345–354), en çok 6 basamaklı sayıları < > = ile karşılaştırma ve 5–6 sayıyı büyükten küçüğe/küçükten
büyüğe sıralama, eksik rakamlı karşılaştırma ("45 □ 32 > 45 832 ise □ yerine hangi rakamlar?"), hata bulma.

### 6. `mat-oruntuler.mjs` — M.4.1.1.6
Başlık: "Sayı Örüntüleri". Artan ve azalan örüntülerde eksik terimi bulma, kuralı sözle yazma ("25'er artan"),
kuralı verilen örüntüyü başlatma ve 6 terim yazma, ortadan eksik terimli örüntüler, iki adımlı kural (ör. +3, +3, ... değil;
"önce 10 ekle, sonra 2 çıkar" türü 4. sınıf düzeyinde tek bir sabit artış/azalış esastır — iki adımlıyı en fazla 1 soru),
şekil örüntüsünden sayı örüntüsüne (kibrit/kare, SVG ile), "örüntünün 10. terimi" gibi tablo ile ilerleme, hata bulma.

## Kontrol (sen çalıştır)
Her dosya için: `node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs`
Çıktıdaki doluluk %85–100 değilse ya da `TAŞMA` / `hesap hatası` varsa düzelt ve yeniden çalıştır. Edge açılamazsa bunu
yaz; Claude kendisi çalıştırır.

## Teslim (son mesajında)
Her dosya: blok sayısı, soru sayısı, doluluk sonucu, emin olmadığın içerik noktası (varsa). Başka dosyaya dokunmadığını yaz.
