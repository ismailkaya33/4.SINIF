# Eksik içerik ve sonuç kodu planı (2026-12-02)

Öğretmenin isteği: "Tüm etkinlikleri tara; etkinlik kâğıdı ve tahta dokümanı olmayan konular için hazırlama planı yap;
dönem başından beri hazırlanmamış içerikleri belirle; portalda sonucu gelmeyen içerikler için yapım planı hazırla, kotaya
uygun uygula."

Tarama dayanağı: `YillikPlan/yillik-plan.json` (1–11. hafta + 12–13. hafta önü), `Baski/<Ders>/etkinlik-sayfalari/`,
`Baski/tahta/`, `icerik-katalogu.json`, `node tools/sonuc-takip-kontrol.mjs --hepsi`, `node tools/kazanim-haritasi.mjs`.
Oyunlar hariç (karar). İnsan Hakları ve Trafik'e defter notu yapılmaz (karar); kâğıt yapılıp yapılmayacağı aşağıda soru.

## 1. Durum özeti

| | Var | Eksik |
|---|---|---|
| Konu etkinlik kâğıdı (2 sayfa + cevap) | Başlangıçtaki 37 + ilerleme kaydında tamamlanan 15 konu | Listedeki 15 konu kapandı; İH/Trafik kâğıdı yapılmaz (2 Aralık kararı) |
| Kâğıdın tahta sürümü | Her konu kâğıdının tahtası var | Elle yapılmış 4–5 kâğıt/ödev (Bölüm 3) |
| Sonuç kodu olan etkinlik | 72 (4 Aralık R3c paketiyle, hepsi kayıt listesinde) | Araçta 10 kodsuz dosya; simülasyon hariç **9 dönüşüm adayı** |

## 2. Kâğıdı olmayan konular (dönem başından bu yana)

| Ders | Hafta | Kazanım | Konu | Parti |
|---|---|---|---|---|
| Fen | 1 | F.4.1.1.1 | Yer kabuğu ve kayaçlar | **1 (yapılıyor)** |
| Fen | 2 | F.4.1.1.2–3 | Madenler ve fosiller | **1** |
| Fen | 3–4 | F.4.1.2.1–2 | Dünya'nın hareketleri | **1** |
| Matematik | 1–2 | M.4.1.1.1–3 | Doğal sayılar: okuma, yazma, basamak, bölük | **1** |
| Matematik | 3 | M.4.1.1.4–5 | Yuvarlama ve sıralama | **1** |
| Matematik | 4 | M.4.1.1.6 | Sayı örüntüleri | **1** |
| Sosyal | 1 | SB.4.1.1 | Kimlik belgem | 2 |
| Sosyal | 2 | SB.4.1.2 | Yaşamımdaki olaylar (kronoloji) | 2 |
| Sosyal | 3 | SB.4.1.3–4 | İlgi, ihtiyaç, yetenek; kendini başkasının yerine koyma | 2 |
| Türkçe | — | söz varlığı | Eş sesli sözcükler | 2 |
| Türkçe | — | söz varlığı | Eş ve zıt anlamlı sözcükler | 2 |
| Türkçe | — | yazım | Sözcüklerin doğru yazımı (yazım kuralları) | 3 |
| Türkçe | — | noktalama | Noktalama işaretleri | 3 |
| Türkçe | — | okuma | Metnin konusu, ana fikir, ana duygu | 3 |
| Türkçe | — | okuma | Hikâye unsurları (yer, zaman, kişi, olay) | 3 |

Not: Matematikte toplama/çıkarma/çarpmada tahmin mevcut kâğıtların içinde (mat-toplama, mat-cikarma, mat-carpma) olduğu
için ayrı kâğıt açılmadı. Harf-hece (3. sınıf tekrarı) önerilmedi.

**Öğretmenin kararı (2026-12-02):** İnsan Hakları ve Trafik için kâğıt yapılmaz.

**Önümüzdeki hafta (12–13):** SB.4.3.3 doğal–beşerî, Y.4.2.6, M.4.1.4.3–5 → `docs/codex-brif-hafta12.md` (taslak, onay bekliyor);
kâğıtları haftalık hazırlıkla birlikte yapılır.

Her parti: Codex konu dosyasını yazar (`tools/etkinlik-sayfasi/<ad>.mjs`) → Claude `etkinlik-sayfasi-yap` (doluluk, hesap) +
içerik/cevap okuması → bir pedagojik denetim (partinin hepsi birden) → `tahta-sunum-yap` → öğretmene PDF. Portala gitmez.

## 3. Tahta sürümü eksik olanlar

| Kâğıt | Durum |
|---|---|
| ZEP kâğıtları | Tahta yapılmaz (öğretmenin kararı 2026-12-02: masada çalışılıyor) |
| Mıknatıslar kâğıdı (tahtası vardı, PDF basılmamıştı) | **Basıldı 2026-12-02** |
| `Baski/Matematik/carpma-atolyesi`, `carpmaodev`, `problem-atolyesi-semayla-coz` | Parti 3 (tahta konu dosyası `tools/tahta-sunum/`) |
| `Baski/Turkce/atasozudeyim` (ödev) | Parti 3 |

## 4. Portala sonucu gelmeyen 43 eski etkinlik

Bunlar yalnız "bitirdim" bildirimi gönderiyor; öğretmen panelinde doğru/yanlış görünmüyor. Yapılacak (her biri):
rapor motoru v3 (`4d:answer` soru soru kayıt + `4d:activity-finished`), sabit soru kimliği, her zaman görünen
"Bitir / karnemi gör", dosya adı DEĞİŞMEZ (kimlik). Sonra portal takip listesine `tur` + `soruSayisi` ile alınır.

| Dalga | Etkinlikler | Sayı |
|---|---|---|
| R1 Matematik | sayilar, sayilarikarsilastirsirala, yuvarlama, yuvarlama2, oruntuler, toplama, toplama2, zihindentoplama, zihindencikarma, kayipsayilar, sayiproblemleri | 11 yayında; T11–T14 açık, dönüşüm kalmadı |
| R2 Türkçe | essesli, essesli2, eszitanlam, gercekmecazterim, gercekmecazterim2, dogrusunuyaz, dilkoruyucusu, noktalamaisaretleri, harfhece, metninkonusu, metninbolumleri, metinmimarlari, hikayededektifi | 13 yayında; T15–T18 açık, dönüşüm kalmadı |
| R3 Fen | madenler, madenler2, fosiller, fosiller2, dunyaninhareketleri, dunyaninhareketleri2, dunyaninhareketleri3, besinakademisi, unitedegerlendirme1 | 9: R3a–c tamam; T19–T21 gerçek portal denemeleri açık |
| R4 Sosyal + İH + Trafik | ailetarihi, ilgiihtiyacyetenek, kendinionunyerinekoy, kurtulus, millikultur, millimucadele, cocukveyetiskinfarklar, hakozgurluksorumluluk, temelkavramlar | 9 |
| — | `Fen/gecegunduz3d.html` (3B simülasyon, sorusu yok) | sonuç kodu almaz (karar 2026-12-02) |

Dalga akışı: Codex 3–4 dosyalık gruplar hâlinde dönüştürür (brif: `docs/codex-brif-cevap-defteri.md` A/B biçimi) →
Claude `sonuc-takip-kontrol`, `cevap-defteri-testi`, sahte portal (`portal-sonuc-testi`) → takip listesi
(`4d-etkinlik-takibe-al`) → **öğretmen onayıyla** main + portal dalı birlikte yayın → TEST40 deneme listesine bir madde.

Önerilen sıra: R1 (12. haftaya kadar), R2 (13. hafta), R3–R4 (14. hafta). Kural gereği dalga arası tek yayın.
Not: `Sosyal/kurtulus.html` 12 MB; dönüştürülürken görsel küçültme de istenebilir (karar A14: şimdilik küçültülmez).

## 5. Kota düzeni
- Uzun üretim Codex'te (ChatGPT Plus); Claude brif + araç denetimi + yayın. Aynı anda tek Codex işi.
- Pedagojik denetçi parti başına bir kez; kâğıtlarda hesap denetimini araç yapar.
- Her parti bitince bu belgedeki tablo güncellenir.

## 6. İlerleme

- 2026-12-04 R3c yayında (`6e47438` / `af31b30`); iki aktarım, Pages ve main kontrolleri başarılı. İki canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. Besin Akademisi (16) ve Ünite Değerlendirme 1 (24). 14 tarayıcı senaryosu, iki gerçek portal HTML’iyle 2 → 3 kayıt/geri yükleme, 84 açılış ve bütün portal testleri geçti. Fen’in 9 dönüşümü tamam; toplam 33/42, kalan R4’te 9. T21 gerçek öğrenci denemesi açık. Yayın kanıtları devir notunun başında.

- 2026-12-04 R3b yayında (`2883aef` / `e85815e`); portal aktarımları, Pages ve main kontrolleri başarılı. Üç canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. Toplam 31/42, kalan 11. T20 gerçek portal denemesi açık; Fen'de yalnız Besin Akademisi ve Ünite Değerlendirme 1 kaldı.

- 2026-12-04 R3b: Dünya'nın Hareketleri 1–3 hazır (16/16/20); portal `e85815e`. 25 senaryo, üç kayıt/geri yükleme, 82 açılış ve bütün portal testleri geçti. T20 açık. Toplam 31 dönüşüm, kalan 11 (Fen 2 + R4 9). Bilimsel düzeltmeler `docs/R3b-ICERIK-KONTROLU-2026-12-04.md` içinde kaynaklıdır; canlı kanıt devir notunun başında tutulur.

- 2026-12-04 R3a yayında (`6ad1798` / `f71a610`); portal aktarımları, Pages ve main kontrolleri başarılı. Dört canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. Toplam 28/42, kalan 14. T19 gerçek portal denemesi açık; sırada Dünya'nın Hareketleri 1–3 var.

- 2026-12-04 R3a: Madenler 1–2, Fosiller 1–2 hazır (18/20/13/11); portal `f71a610`. 30 senaryo, dört kayıt/geri yükleme, 79 açılış ve bütün portal testleri geçti. T19 açık. Toplam 28 dönüşüm, kalan 14 (Fen 5 + R4 9). Bilimsel düzeltmeler `docs/R3a-ICERIK-KONTROLU-2026-12-04.md` içinde kaynaklıdır; canlı kanıt devir notunun başında tutulur.

- 2026-12-04 R2d yayında (`7b6d08a` / `4bcc065`); portal aktarımları, Pages ve main kontrolleri başarılı. Dört canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. Türkçe R2'nin 13 dönüşümü yayında. Toplam 24/42, kalan 18. T18 gerçek portal denemesi açık; sırada Fen var.

- 2026-12-04 R2d: son dört Türkçe metin etkinliği hazır (16/14/16/16); portal `4bcc065`. 26 senaryo, dört kayıt/geri yükleme, 75 açılış ve bütün portal testleri geçti. T18 açık. Matematik 11 + Türkçe 13 = 24 dönüşüm; kalan 18 (Fen 9 + R4 9). Sırada Fen var. Canlı yayın kanıtı devir notunun başında tutulur.

- 2026-12-04 R2c yayında (`489c559` / `1ad6ee0`); portal aktarımları, Pages ve main kontrolleri başarılı. Üç canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. 20/42 dönüşüm yayında, 22 aday kaldı. T17 gerçek portal denemesi açık; sırada Türkçe'deki dört metin etkinliği var.

- 2026-12-04 R2c: Dil Muhafızları, Yazım Laboratuvarı ve Harf–Hece (20/16/64) yayın paketi; portal `1ad6ee0`. 19 senaryo, 100 madde tam çözüm, bağımsız 45 hece sınırı kontrolü, üç kayıt/geri yükleme, 71 portal açılışı ve bütün portal testleri geçti. T17 açık. Toplam 20/42 dönüşüm, kalan 22. Türkçe'de kalan 4 metin etkinliği sırada.

- 2026-12-04 R2b yayında (`af2ca5c` / `9938fa7`); portal aktarımları, Pages ve main kontrolleri başarılı. Üç canlı kaynak eşleşmesi ve kodsuz cevap/erken bitirme geçti. 17/42 dönüşüm yayında, 25 aday kaldı; T16 gerçek portal denemesi açık. Sırada Türkçe'deki kalan 7 etkinlik var.

- 2026-12-04 R2b: Gerçek/Mecaz/Terim 1–2 ve Yazım Ustası (18/20/120) yayın paketi; portal `9938fa7`. 18 senaryo, üç gerçek portal HTML'iyle kayıt/geri yükleme, 68 açılış, bütün portal testleri ve entegrasyon geçti. TDK yazım denetimiyle A21 kapandı. T16 gerçek portal denemesi açık. Toplam 17 dönüşüm, 25 aday kaldı; Türkçe'de kalan 7. Ayrıntı ve canlı yayın kanıtı devir notunun başında tutulur.

- 2026-12-03 güncel: R1'in 11 Matematik etkinliği yayında (`d381f48` dahil); otomatik ve canlı kodsuz kontroller geçti. R2a Türkçe ilk üçü (Eş Sesli 1/2, Eş/Zıt Anlam: 16/18/22) yayın paketi, portal `9f566f7` iki aktarımı başarılı. 15 senaryo, 65 açılış ve üç kayıt/geri yükleme testi geçti; T15 açık. Toplam 14 dönüşüm, 28 aday kaldı. Türkçe'de kalan 10. Öğretmenin genel yayın yetkisi geçerli; yeniden grup onayı istenmez. Eski ilerleme kayıtları tarihçedir.

- 2026-12-03 R1c yayında (`d0f96d2`), otomatik ve canlı kodsuz kontroller geçti. R1d son Matematik grubu hazır: Sayılar 14, Karşılaştır/Sırala 41; 8 senaryo + 62 portal açılışı + iki kayıt/geri yükleme ve bütün portal testleri geçti. Portal `01c2f9a` gönderildi, T14 açık. R1'in 11 etkinliği dönüşür; diğer derslerde 31 aday kalır.
- 2026-12-03 R1b yayında (`27790e4` / `b2a16e1`), otomatik ve canlı kodsuz kontroller başarılı; T12 açık. R1c: Örüntüler, Kayıp Sayılar, Sayı Problemleri (20/20/16) hazır; portal `32ce4c2`. 15 senaryo, 60 portal açılışı, kayıt/geri yükleme ve negatif cevap kontrolleri geçti. T13 açık. R1'de kalan 2, bütün dalgalarda kalan 33 adaydır (R1c yayınıyla).
- 2026-12-03 R1b: Zihinden Toplama (15), Zihinden Çıkarma (13), Uzay Gemisi Tamiri (16) hazır. 15 senaryo, 57 portal açılışı, üç kayıt/geri yükleme ve entegrasyon kontrolü geçti. Portal kaydı `b2a16e1` ile gönderildi; öğretmenin genel devam/yayın onayı var. T12 canlı denemesi açık. R1'de 5, bütün dalgalarda 36 aday kalır.
- 2026-12-03: Öğretmen R1a yayınını onayladı. Üç portal kaydı `46ad163`, Yuvarlama 1/2 ve Toplama (20/12/16 soru) main `cc75a17` ile yayında. Aktarım, Pages, içerik kontrolleri ve canlı kodsuz açılış geçti. Canlı sonuç denemesi T11 açık. Yayın durumu devir notunun en üstünde tutulur; aşağıdaki ilk hazırlık kaydı tarihçedir.
- 2026-12-03 (Codex): R1–R4 tablosu 11+13+9+9 = 42 dönüşüm adayı içeriyor; araçtaki 43'e simülasyon da dahildi. R1a ilk grup: `yuvarlama.html` (20 soru), `yuvarlama2.html` (12), `toplama.html` (16). Yerel dosyalara cevap defteri, sabit kimlik ve erken bitirme eklendi. Portal kaydı yalnız `Baski/Kontrol/R1a/portal-hazir/` taslağında hazır; yayınlanmadı. Son doğrulama ve yayın sırası: `docs/CODEX-DEVIR-2026-12-03.md` R1a bölümü.
- 2026-12-02: tarama; Mıknatıslar PDF; Parti 1 Codex'e verildi; ZEP tahtaları üretildi, sonra kararla silindi
- 2026-12-02: **Parti 1 tamam** (6 kâğıt + cevap + tahta). Codex yazdı; Claude hesapları ve içeriği okudu, doluluk için
  5 kâğıda kısa soru ekledi (hepsi %85–98, taşma yok). Pedagojik denetçi çalıştırılmadı (portala gitmeyen kâğıt).
  Sıradaki: Parti 2 (`docs/codex-brif-eksik-kagitlar-2.md`).
- 2026-12-02: **Parti 2 tamam** (Sosyal 3 + Türkçe 2; kâğıt + cevap + tahta). Claude okudu, 2 dil düzeltmesi + doluluk
  eklemeleri; hepsi %86–98, taşma yok. Sıradaki: Parti 3 (Türkçe 4 konu + elle kâğıtların tahtası).
- 2026-12-02: **Parti 3 tamam** (Türkçe 4; kâğıt + cevap + tahta). Claude: taşmalar giderildi, şiir kısa dizelere
  çevrildi, "Ali, eve gitti mi." sorusu netleştirildi. **15 eksik konunun hepsi kapandı.** Kalan: elle kâğıtların tahtası
  (Çarpma Atölyesi, çarpma ödevi, problem atölyesi, atasözü-deyim ödevi) ve R1–R4 sonuç kodu dalgaları.
  (`docs/codex-brif-eksik-kagitlar-1.md`).
