# Codex brifi — 17. hafta (11–15 Ocak) görselleri

Bu brif iki iş içerir: **(A)** basılı kâğıtların soru resimleri, **(B)** üç konunun defter notu sayfası ve
kes-yapıştır resimleri (Yol A, `4d-icerik-uret` 6.0). İstemler Codex'e **stdin ile** verilir; komut satırına tek satır
olarak yazılırsa yalnız ilk satır gider (16. haftanın dersi).

Ortak kurallar: resimlerde **hiçbir yazı, harf, sayı olmayacak**; okul/öğretmen/öğrenci adı geçmeyecek; gerçek kişi,
marka ya da çizgi film karakteri çizilmeyecek. Çıktılar öğretmene gösterilmeden baskıya gitmez.

---

## A. Soru resimleri (siyah-beyaz çizgi resim, PNG)

Tarz cümlesi (her isteme eklenecek): *"Siyah-beyaz, sade çizgi resim; beyaz zemin, gölge ve gri dolgu yok; kalın ve
temiz dış çizgiler, az sayıda büyük öğe; fotokopide temiz çıkacak biçimde. Resimde hiçbir yazı, harf ya da sayı
olmasın. Yatay 3:2."*

| Dosya | Yol | Ne çizilecek |
|---|---|---|
| `terazi-agirlik.png` | `Baski/_Kaynaklar/Matematik/Eşitlik/resim/` | Eşit kollu terazi. Sol kefede üç adet aynı boyda silindir ağırlık üst üste değil yan yana; sağ kefede tek büyük ağırlık. Terazi hafifçe sola yatık (sol taraf ağır). |
| `un-paketi.png` | `Baski/_Kaynaklar/Matematik/Eşitlik/resim/` | Yan yana dizilmiş altı küçük dikdörtgen un paketi ve yanlarında ağzı bağlı büyük bir un çuvalı. |
| `esit-kollu-terazi.png` | `Baski/_Kaynaklar/Fen Bilimleri/Kütle ve Hacim Ölçme/resim/` | Eşit kollu terazi; sol kefede iri bir taş, sağ kefede farklı boylarda dört gram ağırlığı. Terazi dengede, kollar yatay. |
| `dereceli-silindir.png` | `Baski/_Kaynaklar/Fen Bilimleri/Kütle ve Hacim Ölçme/resim/` | Üzerinde çizgi bölmeleri olan dereceli silindir, içinde yarıya kadar su; yanında suya bırakılmak üzere duran küçük bir taş. Bölme çizgileri çizgi olarak görünsün, sayı yazılmasın. |
| `teknoloji-salonu.png` | `Baski/_Kaynaklar/Sosyal Bilgiler/Teknolojik Ürünleri Sınıflandırma/resim/` | Müze rafında yan yana duran daktilo, eski radyo ve dizüstü bilgisayar. |
| `eski-yeni-telefon.png` | `Baski/_Kaynaklar/Sosyal Bilgiler/Teknolojik Ürünleri Sınıflandırma/resim/` | Solda eski çevirmeli masa telefonu, sağda bugünün akıllı telefonu; aralarında ince bir ok. (Şu an kâğıtta kullanılmıyor, yedek.) |

Resimler geldikten sonra kâğıtlar yeniden basılır:
`node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs` ve `node tools/tahta-sunum-yap.mjs ...`

---

## B. Defter notu sayfaları (Yol A — bütün sayfayı Codex çizer)

Kalıp ve örnekler: `Baski/ornekler/defter-notu-stili/yol-A/` (`istem-5-sayfa.txt`, `istem-5-kes.txt`,
`codex-sayfa.png`, `ornek-zenginlik.png`). Örnek resimler `-i` ile tam yollarıyla verilir, konu klasörüne kopyalanmaz.
Her defter notunun **kendi kes-yapıştır PDF'i** olur.

### B1. Matematik — "Eşitlik" (M.4.1.5.7, M.4.1.5.8)
Sayfa metni (Claude yazdı, harfi harfine kullanılacak):

- Başlık: **EŞİTLİK**
- Tanım kutusu: "Eşittir (=) işareti, iki yanın değerinin aynı olduğunu gösterir. Eşitlik, dengede duran bir terazi gibidir."
- Kavram haritası: merkez **EŞİTLİK**; dallar: *Verilmeyen değeri bulma* · *Dengeyi kurma* · *Sağlama*
- Maddeler:
  1. Önce sol yanı, sonra sağ yanı hesaplarım.
  2. İki değer aynıysa eşitlik sağlanır; terazi dengededir.
  3. Değerler farklıysa önce farkı bulurum: büyük değer − küçük değer.
  4. Farkı hafif yana eklerim ya da ağır yandan çıkarırım.
  5. Bir yana yapılan işlem öteki yana da yapılırsa eşitlik bozulmaz.
- Örnek: 45 + 38 = 50 + 33 (iki yan da 83) · 1 200 : 4 = 250 + 50 (iki yan da 300)
- "Sıra sende": 7 × 9 = 70 − ___ (cevap: 7)
- Resimler: (1) dengede terazi, iki kefede eşit sayıda küp; (2) sol kefesi ağır gelmiş terazi ve sağ kefeye konmak
  üzere tutulan küçük ağırlık; (3) iki yanı eşit iki kutu dizisi.

### B2. Fen Bilimleri — "Kütle ve Hacim Ölçme" (F.4.4.2.1, F.4.4.2.2)
- Başlık: **KÜTLE VE HACİM**
- Tanım kutusu: "Kütlesi ve hacmi olan her şey maddedir. Kütle, maddenin terazi ile ölçülen miktarıdır; hacim,
  maddenin kapladığı yerdir."
- Kavram haritası: merkez **ÖLÇÜLEBİLİR ÖZELLİKLER**; dallar: *Kütle — eşit kollu terazi — gram* ·
  *Hacim — dereceli silindir — mililitre* · *Uzunluk — cetvel — santimetre*
- Maddeler:
  1. Kütleyi eşit kollu terazi ile ölçerim; birimi gramdır.
  2. Sıvının hacmini dereceli silindirle ölçerim; birimi mililitredir.
  3. Katı bir cismin hacmini taşırma kabıyla bulurum: taşan su kadar yer kaplar.
  4. Göz kararıyla "büyük olan ağırdır" diyemem; ölçmek gerekir.
  5. Renk, koku ve tat ölçülemez; kütle, hacim ve uzunluk ölçülür.
- Örnek: Su 60 mL iken taş bırakılınca 95 mL oldu → taşın hacmi 35 mL.
- "Sıra sende": Aynı büyüklükte iki kutudan biri kum, biri pamuk dolu. Hangisinin kütlesi fazladır? Neden?
- Resimler: (1) eşit kollu terazi ve gram ağırlıkları; (2) dereceli silindir, suya bırakılan taş ve yükselen su
  seviyesi; (3) taşırma kabından silindire akan su.

### B3. Sosyal Bilgiler — "Teknolojik Ürünleri Sınıflandırma" (SB.4.4.1)
- Başlık: **TEKNOLOJİK ÜRÜNLER**
- Tanım kutusu: "İnsanların bir ihtiyacını karşılamak için ürettiği araçlara teknolojik ürün denir."
- Kavram haritası: merkez **KULLANIM ALANLARI**; dallar: *İletişim* (telefon, bilgisayar) · *Ulaşım* (metro, uçak) ·
  *Sağlık* (MR cihazı, ateş ölçer) · *Tarım* (traktör) · *Ev işleri* (çamaşır makinesi)
- Maddeler:
  1. Teknolojik ürünler bir ihtiyaçtan doğar.
  2. Ürünleri sınıflandırırken "nerede ve ne için kullanılıyor?" diye sorarım.
  3. Bir ürün birden çok alanda kullanılabilir (bilgisayar: eğitim, sağlık, iletişim).
  4. Zaman içinde eski araçların yerini daha kullanışlı olanları alır.
  5. Teknolojik ürünleri güvenlik kurallarına uyarak kullanırım.
- Zaman şeridi: ulak → mektup → telgraf → ev telefonu → akıllı telefon
- "Sıra sende": Evindeki üç teknolojik ürünü yaz, her birinin hangi alanda kullanıldığını söyle.
- Resimler: (1) eski çevirmeli telefon ile akıllı telefon yan yana; (2) müze rafında daktilo, radyo, dizüstü
  bilgisayar; (3) traktör ve tarla.

---

## Durum (2026-12-23, akşam)

**Bitti:**
- A bölümündeki 6 soru resmi çizildi; ayrıca Türkçe'nin iki yeni konusu için `bahce-agac.png` (Şiir ve Ana Duygu) ve
  `gazete-muhabiri.png` (5N 1K) çizildi. Beş kâğıt (3 + 2 Türkçe) resimlerle yeniden basıldı, tahta sürümleri yenilendi.
- B1 Matematik "Eşitlik" defter notu sayfası + iki kes-yapıştır resmi çizildi; kes-yapıştır PDF'i basıldı
  (`tools/kes-yapistir/mat-esitlik.json`).
- B2 Fen "Kütle ve Hacim" defter notu sayfası çizildi.

**Kalan (Codex'in görsel kotası doldu, 12:27'de yenileniyor):**
1. Fen "Kütle ve Hacim" kes-yapıştır resimleri → istem hazır, `sayfa.png` ile birlikte verilecek; sonra
   `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/fen-kutle-hacim.json`.
2. B3 Sosyal "Teknolojik Ürünleri Sınıflandırma" defter notu sayfası + kes resimleri + kes JSON'u.
3. Türkçe "Şiir ve Ana Duygu" ve "5N 1K" defter notu sayfaları + kes resimleri + kes JSON'ları (17. hafta Türkçe
   konuları; etkinlikleri ve kâğıtları hazır).
4. Hepsi için öğretmen onayı → sayfa PNG'si `<Ders>/DefterNotlari/` + `defter-notlari.json` satırı → portal.

Çalıştırma biçimi (işe yarayan): istem bir dosyaya yazılır ve
`Get-Content -Raw <istem.txt> | codex exec --skip-git-repo-check -C <depo> --sandbox workspace-write -i <örnekler>`
ile verilir. Aynı anda ikiden çok iş başlatmak kotayı hızlı tüketiyor.
