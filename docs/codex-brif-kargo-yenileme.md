# Codex brifi — Kargo Problem Atölyesi'ni yeniden tasarla (2026-12-09)

**Neden:** Öğrenciler `Matematik/carpmaproblemleri.html` etkinliğini sıkıcı buldu. 18 düz problem aynı "yaz + Kontrol et"
ekranında art arda geliyor, "kutu robotu" teması yalnız adda kalıyor, ekran sade bir form gibi görünüyor, açıklamalar makineden
çıkmış gibi ("124 × 6 + 0 = 744", "Değişim: 0"). Dosya 13. haftanın diğer üç etkinliğiyle aynı kalıptan üretilmiş, içinde hava
grafiği kodu bile var. Yeni kural: `.claude/skills/4d-icerik-uret/SKILL.md` **4.1a "Kalıp değil, macera"**. Önce onu, sonra
4 ve 4.1 bölümlerini oku.

**Görünüş ve akış örneği (bunlara benzesin):** `Insanhaklari/insanolmasorumlulugu.html` ve `Insanhaklari/farkliyasamlar.html`.
Hikâye kahramanları, adlı bölümler, renk geçişli kartlar, yuvarlak yazı ve sondaki sertifika oradan örnek alınır. **Ama** o iki
dosya Tailwind, Google Fonts ve Font Awesome'ı internetten çekiyor. Yeni dosyada **hiçbir dış adres olmayacak**: CSS elle
yazılır, simgeler satır içi SVG ya da emoji olur.

## Değişmeyecekler (cevap defteri ve sonuç kaydı bunlara bağlı)
- Dosya yolu `Matematik/carpmaproblemleri.html`, `OYUN.id = "mat-carpma-problemleri"`, `tur: "etkinlik"`, `soruSayisi: 18`, kazanım `M.4.1.4.6`.
- **18 madde kimliği ve doğru cevapları aynen kalır:** koli 744 · etiket 3 072 · kitap 2 008 · kalem 1 540 · fidan 4 350 · kart 5 045 ·
  bilet 6 700 · tohum 5 496 · ters-kutu 180 · ters-satilan 720 · iki-yuk 4 024 · iki-gider 3 250 · hata-toplama 3 498 ·
  hata-elde 2 700 · hata-onlar 3 600 · hata-isaret 5 375 · uc-islem 8 750 · iki-carpim 6 060.
  Soruların **sayıları ve sorduğu şey** aynı kalır; yalnız metin hikâyeye giydirilir ("Bir kolide 124 düğme var" →
  "Defne'nin kamyonuna 6 koli yüklendi, her kolide 124 düğme var…"). Bazı öğrenciler cevap kaydetmiş olabilir, bu yüzden
  kimlik ve cevap değişirse kayıtlar bozulur.
- Gömülü rapor motoru (v3, cevap defteri, `4d:answer`, tek `4d:activity-finished`, kayıtlı maddeleri kilitleme, "Bitir / karnemi gör"
  düğmesi, "Alıştırma olarak tekrar çöz") mevcut dosyadan **olduğu gibi** taşınır; davranışı değişmez. İkinci şans → 2. yanlışta
  çözüm gösterilir ve madde yanlış sayılır (SKILL 3. bölüm).

## Yeni tasarım
**Hikâye:** Defne ile Kerem, mahallenin "Hızlı Kargo" deposunda bir günlüğüne yardımcı oluyor. Görevleri: kamyonları doğru
yükleyip akşama kadar teslimatları bitirmek. Rehber karakter: sevimli bir kutu robot (SVG), konuşma balonuyla ipucu verir.
Gerçek kişi/marka adı yok; adlar uydurma ve sınıf öğrencilerinden değil.

**4 adlı bölüm, her birinde başka bir oyun türü** (bölüm başında kısa giriş ekranı, sonunda küçük kutlama + rozet):
1. **"Yükleme Rampası"** — koli, etiket, kitap, kalem. Önce **işlemi kur**: öğrenci sayı ve işaret kartlarını (124, 6, ×, +, −)
   sürükleyip işlem şeridine dizer, sonra sonucu yazar. Doğru cevapta kamyonun kasası kutularla dolar (SVG animasyonu).
2. **"Depo Sayımı"** — fidan, kart, bilet, tohum, iki-yuk, iki-gider. Raf/depo çizimi üzerinde soru; önce "Hangi bilgiye
   gerek var?" adımı (gereksiz bilgi içeren bir kart da olabilir ama sayılar değişmez), sonra sonuç. Doğru cevapta raf sayacı
   güncellenir. iki-yuk ve iki-gider'de iki kamyonun yükü yan yana çizilir.
3. **"Kayıp Kutu Dedektifi"** — ters-kutu, ters-satilan, uc-islem, iki-carpim. Tersine çalışma: "Başta ne vardı, ne değişti,
   sonda ne var?" üç kutulu şema (başta / değişim / sonda) doldurulur, bilinmeyen kutu "?" ile gösterilir.
4. **"Hatalı Fiş Avı"** — hata-toplama, hata-elde, hata-onlar, hata-isaret. Ekranda bir teslim fişi ve yanlış çözüm var; öğrenci
   önce **hatalı satıra dokunur** (yalnız yönlendirme; puanlanan şey yine 18 maddenin sayısal cevabı), sonra doğru sonucu yazar.
   Doğruda fişe "ONAYLANDI" damgası basılır.

Bölüm sırası sabit; bölüm içindeki sorular kolaydan zora. Haritada 4 durak (rampa → depo → dedektif → fiş) ve kamyon simgesi
ilerler. Kilitli (önceden kaydedilmiş) maddeler haritada ✓ ile görünür, bölüm içinde atlanır.

**Görünüş:** Sıcak renk geçişli zemin (turuncu–sarı–açık mavi gibi), gölgeli yuvarlak kartlar, büyük renkli düğmeler, ≥18 px yazı.
**Yazı tipi:** `tools/sketchnote/fontlar/` içindeki woff2 dosyaları base64 ile dosyaya gömülür. Başlıklar için Patrick Hand
(latin + latin-ext birlikte; Türkçe harfler latin-ext'te). Gövdede Andika kullanacaksan ç ğ ı İ ö ş ü harflerinin onda
göründüğünü kontrol et; görünmüyorsa gövde `system-ui`. Toplam dosya < 500 KB.

**Geri bildirim dili:** Öğretmen gibi konuşur, her soruda aynı cümle olmaz. Örnek: "Harika! 6 kolinin her birinde 124 düğme
var: 124 × 6 = 744." Makine izi ("+ 0", "Değişim: 0", "Verilenlerle sonucu yeniden kontrol et" kalıbı) olmaz. İpucu soru
türüne göre değişir ve işlemi söylemez.

**Final:** Bitişte konfeti + "Günün Kargo Ustası" sertifikası. Ad kutusu yalnız ekranda görünür, hiçbir yere gönderilmez,
kaydedilmez. Ardından Kazanım Karnem. Yansıtma (puansız düşünme) bölümü yok.

**Temizlik:** Başka etkinliğe ait artık kod (hava grafiği, "insan" dalı, `HAVA` simgeleri vb.) kalmaz. Hava, İnsan Hakları ve
Trafik dosyalarına **dokunma**. `tools/hafta13-uret.mjs` artık Kargo'yu üretmesin (yeniden çalıştırılınca bu dosyanın üzerine
yazmasın). `tools/hafta13-test.cjs`, `hafta13-ek-test.cjs` ve `hafta13-duzeltme-test.cjs` içindeki Kargo kontrollerini yeni
dosyaya uyarla (kimlik, 18 madde, cevaplar, sonuç mesajı); diğer üç etkinliğin kontrolleri aynı kalır.

## Dokunma
`portal/`, `.github/`, `icerik-katalogu.json`, `bu-hafta.json`, `tools/etkinlik-sayfasi-yap.mjs`, `tools/tahta-sunum-yap.mjs`,
`tools/etkinlik-sayfasi/mat-carpma-problemleri.mjs` (basılı kâğıt ayrı iş). Commit/push yok.

## Bilinen durum (2026-12-09, yenilemeden önce)
`hafta13-test`, `hafta13-duzeltme-test` ve `sonuc-takip-kontrol` geçiyor. `hafta13-ek-test` Hava ve Kargo'yu geçiyor, sonra
üçüncü dosyada `Cannot read properties of undefined (reading 'correct')` hatasıyla duruyor (yenilemeden önce de vardı).
Kargo kısmı yeni dosyayla geçmeli. Diğer dosyadaki hatanın nedenini yalnız **raporla**, o dosyayı düzeltme.

## Teslim
- Değişen dosyaların listesi ve her bölümün nasıl çalıştığına dair 3–4 satır.
- `node tools/hafta13-test.cjs`, `node tools/hafta13-ek-test.cjs`, `node tools/hafta13-duzeltme-test.cjs`, `node tools/sonuc-takip-kontrol.mjs` çıktıları.
- `Matematik/carpmaproblemleri.html` içinde `http` geçen satır sayısı (0 olmalı) ve dosya boyutu.
