# Codex brifi — 14. hafta (21–25 Aralık) basılı kâğıtlar ve Sosyal defter notu (2026-12-19)

Öğretmen düzeltmesinden sonra 14. hafta için eksik kalanlar. Dosyalar **yalnız bu bilgisayarda** kalır (`Baski/`), GitHub'a ve
portala gitmez. Commit/push yok. Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `defter-notlari.json`,
`tools/etkinlik-sayfasi-yap.mjs`, `tools/tahta-sunum-yap.mjs`, `tools/hafta-baski-sayfasi.mjs`, `Baski/Haftalik/`.
Kurallar: `.claude/skills/4d-icerik-uret/SKILL.md` bölüm 6.0, 6.0a, 6.0b; kâğıt biçimi `tools/etkinlik-sayfasi/OKU-BENI.md`.
Bölümler birbirinden bağımsız; öğretmen sırayla ayrı ayrı yapıştırabilir. Öncelik sırası: 1 (Pazartesi–Salı lazım), 2, 3, 4.

## Ortak kurallar
- 2 sayfa A4 + ayrı cevap anahtarı; iki sütun, sıkı; araç doluluk %85–100 yazmalı.
- Görselli tarz (`gorsel` açık): küçük yavru kurt maskotu, ders ve görev simgeleri, sayfa altında "kolaydı / biraz zordu /
  zordu" yüzleri, "Ad Soyad / No" yalnız 1. sayfada. Konuya ait resimleri sen çiz: **resim olarak** (siyah-beyaz çizgi
  resim, PNG), `Baski/<Ders>/<Konu>/resim/<ad>.png`, blokta `gorsel:` + `gorselGen:` ile (örnek:
  `tools/etkinlik-sayfasi/sos-yer-sekilleri-nufus.mjs`). **Elle kodlanmış SVG sahne/harita YASAK** (2026-12-19 öğretmen:
  "felaket"); SVG yalnız tablo çizgisi, ok, kutu gibi basit şekiller için.
- En az bir görsel soru türü: `labirent`, `sifre` ya da `resim`. Çeşit: kelime havuzlu boşluk, D/Y, eşleştirme,
  sınıflandırma, kısa okuma parçası + sorular. Tahtada sürüklenebildiği için kelime havuzlu `bosluk` ve `siniflandir` tercih.
- **Sorular kolay olmasın:** her kâğıtta hata bulma ve gerekçe isteyen en az 3 soru; matematikte çok adımlı, 4–5 basamaklı
  sayılar, tersine düşünme (eksik sayıyı bulma).
- Aynı konunun eski kâğıdındaki soruları tekrar etme (adı her bölümde yazılı).
- Tahta sürümü aynı konu dosyasından: `node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs` (✓ görülmeli).
  Tahtadaki öğrenci adları yalnız `Baski/Ayarlar/sinif-listesi.json`'dan araçla gelir; depoya ad yazma.
- Kazanım kodu yalnız aşağıda yazılanlar; kod uydurma.
- Sonunda `node tools/baski-duzenle.mjs` (yeni konu `tools/baski-duzen.json`'da yoksa ekle).

## 1. Matematik — Bölme Alıştırmaları ve Bölümün Basamak Sayısı (kâğıt + tahta)
- Konu dosyası `tools/etkinlik-sayfasi/mat-bolme-alistirma.mjs`, `konu: 'Bölme İşlemi'`,
  `baslik: 'Bölme Alıştırmaları ve Bölümün Basamak Sayısı'` → `Baski/Matematik/Bölme İşlemi/`. Kazanım M.4.1.5.1, M.4.1.5.2.
  Kaynak kitap: Matematik Avcı 109–116.
- Eski kâğıt `tools/etkinlik-sayfasi/mat-bolme.mjs` ve ünite değerlendirmesi `tools/etkinlik/mat-unite3-degerlendirme.mjs`:
  işlemlerini ve problemlerini tekrar etme.
- İçerik: kareli alt alta bölme (4 basamaklı ÷ 1 basamaklı, bölümde ara 0 olanlar; 3 basamaklı ÷ 2 basamaklı); **işlem
  yapmadan bölümün kaç basamaklı olacağını bulma** ve gerekçesi (bölünenin ilk basamağı bölenden küçükse…); sağlama
  (bölen × bölüm + kalan = bölünen); "kalan bölenden büyük olamaz" hata bulma; eksik bölüneni/böleni bulma; iki işlemli
  problemler (önce toplama ya da çarpma, sonra bölme). Görsel soru: `sifre` ya da `labirent` (doğru bölüm yolunu izle).

## 1b. Matematik — 10, 100 ve 1000'e Zihinden Bölme (kâğıt + tahta) — Cuma lazım
- Konu dosyası `tools/etkinlik-sayfasi/mat-zihinden-bolme.mjs`, `konu: 'Bölme İşlemi'`,
  `baslik: "10, 100 ve 1000'e Zihinden Bölme"`. Kazanım M.4.1.5.3 (son üç basamağı sıfır olan, en çok beş basamaklı sayılar).
  Kaynak kitap: Matematik Avcı 117–120. Defter notu klasörde hazır: `10, 100 ve 1000'e Zihinden Bölme (defter notu).jpg`.
- İçerik: sondaki sıfırları atma kuralı ve neden işe yaradığı; tablo (aynı sayıyı 10, 100, 1000'e böl); tersine (□ : 100 = 340);
  hata bulma ("45 000 : 100 = 45", "7 200 : 10 = 72"); paket/koli/sayfa problemleri (iki adımlı). Bölünenin son üç basamağı
  sıfır olmayan sayı KULLANMA (kalanlı zihinden bölme kapsam dışı). Görsel soru: `sifre`.

## 1c. Matematik — Bölmede Tahmin (kâğıt + tahta) — 15. hafta için, 1 ve 1b'den sonra
- Konu dosyası `tools/etkinlik-sayfasi/mat-bolmede-tahmin.mjs`, `konu: 'Bölme İşlemi'`, `baslik: 'Bölmede Tahmin'`.
  Kazanım M.4.1.5.4. Kaynak kitap: Matematik Avcı 121–124. Defter notu hazır: `Bölmede Tahmin (defter notu).jpg`.
- İçerik: bölüneni uygun sayıya yuvarlayıp tahmin; tahmini gerçek sonuçla karşılaştırma (fark, az mı çok mu?); "en iyi tahmin
  hangisi?" gerekçeli; hata bulma (yanlış yuvarlama). Ünite değerlendirmesindeki tahmin sorularını (p20 vb.) tekrar etme.
  Yuvarlama sonucunu her soruda `Math.round` ile kendin denetle.

## 2. Fen — Kuvvet ve Mıknatıs Deneyleri (kâğıt + tahta)
- Konu dosyası `tools/etkinlik-sayfasi/fen-kuvvet-miknatis-deney.mjs`, `konu: 'Kuvvet ve Mıknatıs Tekrarı'`,
  `baslik: 'Kuvvet ve Mıknatıs Deneyleri'` → `Baski/Fen Bilimleri/Kuvvet ve Mıknatıs Tekrarı/`. Kazanım F.4.3.1.1, F.4.3.2.1, F.4.3.2.2.
- Öğretmen: ünite bitti; bu hafta tekrar, sınıfta grup deneyi ve **ilginç bilgiler**.
- **1. sayfa — deney föyü** (her deney: Malzeme · Ne yapacağız? (2–3 adım) · Tahminim · Gözlemim · Sonuç tablosu):
  1. Oyun hamuru: sık, çek, bastır → şekil değişir mi? Kuvvet kalkınca eski hâline döner mi? (sünger ile karşılaştır)
  2. Oyuncak araba: arkadan it, önden it, yandan it → hızlanma, yavaşlama/durma, yön değiştirme.
  3. Mıknatıs çeker mi?: ataş, demir çivi, silgi, tahta kalem, alüminyum folyo, plastik kapak, cam bilye. (Madeni para KOYMA.)
  4. Mıknatısın etkisi geçer mi?: kâğıt, karton, cam bardak, su dolu bardak içindeki ataşı dışarıdan mıknatısla hareket ettirme.
  Güvenlik notu kutusu: mıknatısı telefona, tablete ve akıllı tahtaya yaklaştırma; küçük mıknatısları ağza alma.
- **2. sayfa — "Biliyor muydunuz?"**: 6 bilgi kutusu, her kutunun altında 1 kısa soru (D/Y, boşluk ya da "neden?").
  Bilgileri **yalnız bu listeden** al, başka bilgi ekleme:
  - Dünya dev bir mıknatıs gibi davranır; pusulanın iğnesi bu yüzden hep kuzey–güney yönünü gösterir.
  - Bazı hızlı trenler güçlü mıknatıslar sayesinde raya değmeden, havada süzülür gibi ilerler.
  - Hastanelerdeki MR cihazında çok güçlü bir mıknatıs vardır; bu yüzden odaya metal eşya alınmaz.
  - Bazı göçmen kuşlar ve deniz kaplumbağaları yön bulurken Dünya'nın mıknatıslığından yararlanır.
  - Hurdalıklardaki mıknatıslı vinçler çok ağır demir yığınlarını bir anda kaldırabilir; düğmeye basılınca bırakır.
  - Futbolcu topa vurduğunda top çok kısa bir an ezilir, sonra eski şekline döner.
  - Buzdolabı kapağının lastiğinin içinde ince bir mıknatıs şerit vardır; kapak bu yüzden sıkıca kapanır.
- Üst sınıf kavramı yok: "manyetik alan", "newton", "sürtünme", "enerji" sözcükleri geçmez. Dil kısa.
- Eski kâğıtlar `fen-kuvvetin-etkileri.mjs`, `fen-miknatislar.mjs`: sorularını tekrar etme.

## 3. Fen — Kuvvetin Etkileri Ünite Değerlendirme (kâğıt + tahta)
- Konu dosyası `tools/etkinlik-sayfasi/fen-kuvvet-unite-degerlendirme.mjs`, `konu: 'Kuvvet ve Mıknatıs Tekrarı'`,
  `baslik: 'Kuvvetin Etkileri Ünite Değerlendirme'`, `tahtaTur: 'değerlendirme'`. Kazanım F.4.3.1.1, F.4.3.2.1, F.4.3.2.2.
- 2 sayfa, 20 soru: 10 çoktan seçmeli (4 şık, çeldiriciler makul), D/Y, eşleştirme, 4 açık uçlu "neden?" sorusu.
  Kapsam: itme/çekme; kuvvetin hareket ettirme, durdurma, hızlandırma, yavaşlatma, yön ve şekil değiştirme etkisi
  (kalıcı/geçici şekil değişikliği); mıknatısın çektiği/çekmediği maddeler; kutuplar (aynı kutuplar iter, zıt kutuplar çeker;
  çekim uçlarda güçlü); kullanım alanları. En az 2 soru deney yorumlama (şekilli durum, "hangi sonuca varılır?").
- Avcı 39–42 ve 2. bölümdeki deney föyü sorularını tekrar etme.

## 4. Sosyal — Türkiye ve Mersin Haritaları (defter notu + kes-yapıştır + kâğıt + tahta)
Klasör: `Baski/Sosyal Bilgiler/Türkiye ve Mersin Haritaları/` (`defter notu/` içinde istemler ve örnek resimler hazır).
Kazanım SB.4.3.5. Kaynak kitap: Sosyal Avcı 37–38 "Türkiye'nin Coğrafi Özellikleri". Öğretmen sırası: **önce Türkiye, sonra
yaşadığımız yer Mersin**; siyasi ve fiziki harita, haritalarla gösterilen diğer bilgiler; yer şeklinin yerleşmeye ve nüfusa etkisi.

### 4a. Defter notu (Yol A)
1. Sayfa: `defter notu/istem-sayfa.txt` istemini **aynen** kullan, örnek resimleri `-i` ile ver; çıktı `defter notu/sayfa.png`:
   örnek resimler tek yerde durur, konu klasörüne **kopyalanmaz**; tam yolla ver
   (`$y="C:\Users\ismai\Projeler\4.SINIF\Baski\ornekler\defter-notu-stili\yol-A"`):
   `codex exec "<istem>" --skip-git-repo-check -C "<klasör>" --sandbox workspace-write -i "$y\ornek-zenginlik.png" "$y\ornek-resim-tarzi.jpg" "$y\ornek-resim-tarzi-2.jpg"`
2. Kes-yapıştır: `defter notu/istem-kes.txt` → `kes-siyasi.png`, `kes-fiziki.png`, `kes-mersin.png`. Dizim için
   `tools/kes-yapistir/sos-turkiye-mersin-haritalari.json` yaz (örnek: `tools/kes-yapistir/tr-benzetme-orneklendirme.json`) ve
   `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/sos-turkiye-mersin-haritalari.json`; PDF konu klasörüne.
3. Yazıyı **harf harf** denetle (istemdeki metinle birebir). Haritada Türkiye'nin şekli bozuksa (Trakya yok, kıyılar
   yanlış, Mersin Akdeniz kıyısında değil) yeniden çiz. Portala koyma: öğretmen resmi onaylamadan hiçbir yere gitmez.

### 4b. Etkinlik kâğıdı + tahta
- Konu dosyası `tools/etkinlik-sayfasi/sos-turkiye-mersin-haritalari.mjs`, `konu: 'Türkiye ve Mersin Haritaları'`.
- Eski kâğıt `tools/etkinlik-sayfasi/sos-yer-sekilleri-nufus.mjs` (genel ova/dağ/nüfus) sorularını tekrar etme; bu kâğıt
  **haritaya bakarak** çıkarım yaptırır.
- Haritalar: ~~şematik SVG~~ (2026-12-19: kaldırıldı) → onaylı kes-yapıştır resimlerinin siyah-beyaz çizgi resim sürümü. Mersin haritasında bölgeler harfli (A dağlık
  kuzey, B kıyı ovası, C Göksu Deltası) olabilir; ölçek ve sayısal nüfus verisi YOK.
- Kullanılacak bilgiler (yalnız bunlar): harita = kuşbakışı, küçültülmüş çizim; siyasi harita il sınırlarını, şehirleri,
  komşu ülkeleri gösterir; fiziki harita yer şekillerini renklerle gösterir (yeşil alçak/ova, sarı-turuncu plato, kahverengi
  yüksek/dağ, mavi deniz-göl); haritada kuzey çoğunlukla yukarıda; Türkiye'nin üç tarafı denizlerle çevrili (Karadeniz, Ege,
  Akdeniz), Kuzey Anadolu Dağları ve Toros Dağları kıyıya paralel, iç kesimde platolar ve ovalar, en yüksek dağ Ağrı Dağı;
  nüfus kıyılarda ve ovalarda yoğun, yüksek dağlık yerlerde seyrek. Mersin: kuzeyde Toros Dağları, güneyde Akdeniz kıyısı,
  kıyıda dar ovalar, Göksu Deltası (Silifke), Tarsus Ovası; şehirler (Silifke, Erdemli, Mersin, Tarsus) kıyıda ve ovada;
  ovalarda tarım (narenciye, sebze), dağlık yerlerde dağınık köyler ve az nüfus; yazın yaylalara çıkılır. Haritalarla
  gösterilen diğer bilgiler: nüfus, yol, turizm, ürün, hava durumu.
- Soru önerileri: fiziki harita renginden yer şeklini bul; siyasi mi fiziki mi? (gerekçeli); "Neden Mersin'in şehirleri
  kıyıda?" çıkarım; hata bulma ("Fiziki haritada kahverengi yerler denizdir", "Dağlık yerlerde nüfus daha kalabalıktır…");
  hangi haritaya bakmalıyım? eşleştirme (tatil planı → turizm haritası, yol tarifi → yol haritası…); `labirent` ya da `sifre`.

## Teslim (Claude denetler)
Her araç çıktısındaki ✓ ve doluluk yüzdesi; oluşan PDF/HTML yolları; defter notu ve kes-yapıştır PNG'leri; başka dosyaya
dokunduysan nedeni. Resimler öğretmene gösterilmeden baskıya gitmez. İş bitince Claude haftalık sayfayı yeniden üretir:
`node tools/hafta-baski-sayfasi.mjs Baski/Haftalik/14-hafta/hafta-14.mjs`.
