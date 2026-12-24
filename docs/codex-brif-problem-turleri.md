# Codex brifi — Matematik problem türleri dizisi (2026-12-24)

Öğretmenin isteği: bölme problemleriyle bağlantılı **altı problem türü** için birer sayfa defter notu,
basitten zora basılı etkinlik kâğıdı ve tahta uygulaması.

**Kâğıtlar ve tahta sürümleri hazır** (konu dosyaları `tools/etkinlik-sayfasi/mat-*.mjs`, doluluk %84–99 arası,
hepsi ✓; `pedagojik-denetci` denetiminden geçti, engelleyici bulgular düzeltildi). Bu brif iki eksik işi içerir: **(A)** 24 soru resmi, **(B)** altı defter notu sayfası + kes-yapıştır resimleri.

İstemler Codex'e **stdin ile** verilir; komut satırına tek satır olarak yazılırsa yalnız ilk satır gider.

Ortak kurallar: resimlerde **hiçbir yazı, harf, sayı olmayacak**; okul/öğretmen/öğrenci adı geçmeyecek; gerçek kişi,
marka ya da çizgi film karakteri çizilmeyecek. Çıktılar öğretmene gösterilmeden baskıya gitmez.

## Kazanım uyarısı (öğretmene)

Altı türün hepsi MEB 4. sınıf programında **ayrı bir kazanım değildir**. Üçü doğrudan programa oturur, üçü
zenginleştirmedir:

| Konu | Program karşılığı | Durum |
|---|---|---|
| Kat problemleri | M.4.1.4.6, M.4.1.5.6 (çarpma/bölme problemleri) | Strateji — kazanım içinde (doğrulanmalı) |
| Hareket problemleri (hız, yol, zaman) | Hız kazanımı 4. sınıfta **yok** | **Zenginleştirme** |
| Birim fiyat ve ekonomik alışveriş | M.4.1.5.6 + paralarımızla ilgili problemler | Strateji — kazanım içinde (doğrulanmalı) |
| Örüntü ve takvim | M.4.1.1.6 (sayı örüntüleri, planla doğrulandı) + zaman ölçme (kod doğrulanmalı) | Kazanım içinde |
| Aralık, ağaç dikme ve kesim | Ayrı kazanım **yok**; M.4.1.5.6 + M.4.3.1 | **Zenginleştirme** |
| Eşitleme ve ortalama | Aritmetik ortalama 4. sınıfta **yok** | **Zenginleştirme** |

Sayılar her kâğıtta 4. sınıf düzeyinde tutuldu (en çok dört basamaklı bölünen, bir ya da iki basamaklı bölen).

---

## A. Soru resimleri (siyah-beyaz çizgi resim, PNG)

Tarz cümlesi (her isteme eklenecek): *"Siyah-beyaz, sade çizgi resim; beyaz zemin, gölge ve gri dolgu yok; kalın ve
temiz dış çizgiler, az sayıda büyük öğe; fotokopide temiz çıkacak biçimde. Resimde hiçbir yazı, harf ya da sayı
olmasın. Yatay 3:2."*

Hepsi `Baski/_Kaynaklar/Matematik/<Konu>/resim/` klasörüne yazılır.

### Kat Problemleri
| Dosya | Ne çizilecek |
|---|---|
| `bilye-kavanoz.png` | Yan yana iki cam kavanoz; soldaki az, sağdaki belirgin biçimde çok bilye dolu. Önlerinde iki çocuk eli. |
| `kitap-rafi.png` | İki raflı bir kitaplık; alt rafta kitaplar sık dizili, üst rafta yalnız birkaç kitap var. |
| `kumbara-ikili.png` | Yan yana iki kumbara; biri küçük, biri büyük. Büyüğün yanında küçük bir madeni para yığını. |
| `sinif-fidan.png` | Fidan saksıları taşıyan bir öğrenci grubu; yerde iki ayrı saksı kümesi, biri belirgin biçimde daha kalabalık. |

### Hareket Problemleri
| Dosya | Ne çizilecek |
|---|---|
| `servis-otobus.png` | Düz bir yolda giden okul servisi; arkasında yol şerit çizgileri ve bir yön tabelası (tabela boş). |
| `bisiklet-parkur.png` | Kask takmış bir çocuk bisikletiyle parkurda; yanında başlangıç ve bitiş direkleri. |
| `tren-istasyon.png` | Peronda duran bir yolcu treni; yanda kadranı boş bir istasyon saati. |
| `yuruyus-patika.png` | Sırt çantalı iki yürüyüşçü patikada; yol kenarında bir mesafe taşı (üzeri boş). |

### Birim Fiyat ve Ekonomik Alışveriş
| Dosya | Ne çizilecek |
|---|---|
| `market-rafi-kutu.png` | Market rafında yan yana iki boy deterjan kutusu (biri küçük, biri büyük); önlerinde boş fiyat etiketleri. |
| `yumurta-viyol.png` | Solda 10'luk, sağda 30'luk yumurta viyolü yan yana; yumurta gözleri sayılabilir biçimde. |
| `defter-paketi.png` | Kırtasiye tezgâhında solda tek bir defter, sağda bantla sarılmış beş defterlik paket. |
| `alisveris-fisi.png` | Elde tutulan uzun bir market fişi (üzeri boş çizgili) ve yanında birkaç madeni para. |

### Örüntü ve Takvim Problemleri
| Dosya | Ne çizilecek |
|---|---|
| `boncuk-kolye.png` | Yarım bitmiş bir kolye ipi; boncuklar **dört** ayrı biçimde (yuvarlak, kare, damla, yıldız) sırayla tekrarlanarak dizili. |
| `duvar-takvimi.png` | Duvarda asılı bir ay takvimi; kareler boş, bir karesinin çevresi daire içine alınmış. |
| `bayrak-dizisi.png` | İpe asılmış üçgen süsler; **iki düz, bir çizgili** sırası tekrarlanarak dizili (düz-düz-çizgili). |
| `nobet-cizelgesi.png` | Sınıf panosuna raptiyelenmiş haftalık nöbetçi çizelgesi kâğıdı; satırlar boş çizgi. |

### Aralık ve Ağaç Dikme Problemleri
| Dosya | Ne çizilecek |
|---|---|
| `yol-agaclari.png` | Düz bir yolun kenarına eşit aralıklarla dikilmiş beş fidan; yolun iki ucunda da birer fidan var. |
| `tahta-kesim.png` | Tezgâha konmuş uzun bir tahta; üzerinde kesim yerlerini gösteren kesik çizgiler ve bir el testeresi. |
| `bahce-cit.png` | Yukarıdan görünüşle dairesel bir bahçe çevresine eşit aralıklarla çakılmış çit kazıkları. |
| `merdiven-basamak.png` | Bir binanın dış merdiveni; basamaklar tek tek sayılabilecek biçimde yandan görünüyor. |

### Eşitleme ve Ortalama Problemleri
| Dosya | Ne çizilecek |
|---|---|
| `sekerleme-tabak.png` | Masada üç tabak; birinde çok, birinde orta, birinde az şekerleme var. |
| `kalem-kutulari.png` | Yan yana dört kalem kutusu; içlerindeki kalemlerin sayısı gözle görülür biçimde farklı. |
| `sinav-kagitlari.png` | Üst üste duran dört sınav kâğıdı; en üsttekinde puan yazılacak boş bir kutu. |
| `su-bardaklari.png` | Bir tepside beş bardak; su seviyeleri birbirinden farklı. |

Resimler geldikten sonra kâğıtlar ve tahta sürümleri yeniden basılır:
```
node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs
node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs
```

---

## B. Defter notu sayfaları (Yol A — bütün sayfayı Codex çizer)

Kalıp ve örnekler: `Baski/ornekler/defter-notu-stili/yol-A/` (`istem-5-sayfa.txt`, `istem-5-kes.txt`,
`codex-sayfa.png`, `ornek-zenginlik.png`). Örnek resimler `-i` ile tam yollarıyla verilir, konu klasörüne kopyalanmaz.
Her defter notunun **kendi kes-yapıştır PDF'i** olur; dizimi `tools/kes-yapistir/mat-problem-turleri.json`.

Çıktı yeri: `Baski/_Kaynaklar/Matematik/<Konu>/defter notu/sayfa.png` ve `kes-<ad>.png`.

### B1. Kat Problemleri
- Başlık: **KAT PROBLEMLERİ**
- Tanım kutusu: "Bir sayı diğerinin kaç katıysa, o sayıyı o kadar eşit şeritle gösteririz. Şeritleri çizince hangi sayıyı neye böleceğimiz görünür."
- Kavram haritası: merkez **KAT PROBLEMLERİ**; dallar: *Toplam verilmiş* · *Fark verilmiş* · *Fazlalıklı / eksikli*
- Maddeler:
  1. Küçük sayıyı 1 şerit kabul ederim; büyük sayı kaç katsa o kadar şerit çizerim.
  2. Toplam verilmişse şeritleri toplarım: 1 + 3 = 4 şerit.
  3. Fark verilmişse şeritleri çıkarırım: 3 − 1 = 2 şerit.
  4. Fazlalık varsa önce toplamdan çıkarırım, eksiklik varsa önce eklerim.
  5. Elimdeki sayıyı şerit sayısına bölerim; bir şeridin değerini bulurum.
- Örnek: Toplamları 72, biri diğerinin 5 katı → 72 : 6 = 12 ve 12 × 5 = 60
- "Sıra sende": Farkları 56, biri diğerinin 8 katı. Küçük sayı kaçtır? (cevap: 8)
- Resimler: (1) üst üste çizilmiş bir kısa bir uzun şerit, uzun şerit üç eşit parçaya bölünmüş; (2) iki kavanoz,
  birinde az birinde üç kat bilye; (3) iki raflı kitaplık, alt raf belirgin biçimde dolu.
- Kes-yapıştır resmi: **şerit şeması** (bir kısa şerit, altında üç eşit parçalı uzun şerit, yanda toplam ve fark
  oklarıyla). `defter` genişliği: 150 mm.

### B2. Hareket Problemleri
- Başlık: **HAREKET PROBLEMLERİ**
- Tanım kutusu: "Hız, bir saatte alınan yoldur. Yol, hız ve zaman üçlüsünden ikisini bilirsek üçüncüsünü buluruz."
- Kavram haritası: merkez **YOL = HIZ × ZAMAN**; dallar: *Hız = Yol : Zaman* · *Yol = Hız × Zaman* · *Zaman = Yol : Hız*
- Maddeler:
  1. Soruda hangi iki büyüklüğün verildiğini işaretlerim.
  2. Yol isteniyorsa çarparım.
  3. Hız ya da zaman isteniyorsa bölerim.
  4. Birimlere dikkat ederim: hız "saatte kaç kilometre" demektir.
  5. Dinlenme süresinde yol alınmaz; bu süreyi hesaba katmam.
- Örnek: Saatte 45 km, 4 saat → 45 × 4 = 180 km · 270 km, 3 saat → 270 : 3 = saatte 90 km
- "Sıra sende": Saatte 12 km giden bisiklet 96 km yolu kaç saatte bitirir? (cevap: 8 saat)
- Resimler: (1) yol üzerinde giden bir otobüs ve yol boyunca eşit aralıklı mesafe işaretleri; (2) kask takmış
  bisikletli çocuk; (3) kadranı boş bir duvar saati ile yanında bir yol tabelası.
- Kes-yapıştır resmi: **hız-yol-zaman üçgeni** (üstte yol, altta hız ve zaman; üçgenin içi bölmeli).
  `defter` genişliği: 110 mm.

### B3. Birim Fiyat ve Ekonomik Alışveriş
- Başlık: **BİRİM FİYAT**
- Tanım kutusu: "Birim fiyat, bir tanesinin kaç lira olduğudur. Toplam fiyatı miktara bölerek buluruz."
- Kavram haritası: merkez **BİRİM FİYAT**; dallar: *Toplam fiyat* · *Miktar* · *Bir tanesinin fiyatı*
- Maddeler:
  1. Ürünün toplam fiyatını ve içindeki miktarı yazarım.
  2. Toplam fiyatı miktara bölerim: birim fiyatı bulurum.
  3. İki ürünü karşılaştırırken birim fiyatlarına bakarım, toplam fiyatlarına değil.
  4. Birim fiyatı küçük olan ürün daha hesaplıdır.
  5. İhtiyacımdan fazlasını almak, birim fiyat ucuz olsa bile ekonomik değildir.
- Örnek: 9 kalem 108 lira → 108 : 9 = 12 lira · 4'lü 92 lira (tanesi 23), 8'li 168 lira (tanesi 21) → 8'li hesaplı
- "Sıra sende": 7 defter 161 lira. Bir defter kaç liradır? (cevap: 23 lira)
- Resimler: (1) market rafında iki boy aynı ürün, önlerinde boş fiyat etiketleri; (2) elde tutulan uzun bir fiş;
  (3) terazinin bir kefesinde ürün, ötekinde madeni paralar.
- Kes-yapıştır resmi: **iki boy ürün ve altlarında boş birim fiyat kutuları** olan karşılaştırma şeması.
  `defter` genişliği: 140 mm.

### B4. Tekrar Eden Örüntü ve Takvim Problemleri
- Başlık: **ÖRÜNTÜ VE TAKVİM**
- Tanım kutusu: "Tekrar eden bir örüntüde çok ileriki sırayı bulmak için baştan saymayız: sıra numarasını grup uzunluğuna böler, kalana bakarız."
- Kavram haritası: merkez **KALANA BAK**; dallar: *Grup uzunluğunu bul* · *Sıra numarasını böl* · *Kalan kaçsa o sıradaki öğe*
- Maddeler:
  1. Örüntünün kaç öğede bir tekrar ettiğini bulurum.
  2. Sorulan sıra numarasını bu sayıya bölerim.
  3. Kalan kaçsa, gruptaki o sıradaki öğe cevaptır.
  4. Kalan sıfırsa cevap grubun **son** öğesidir.
  5. Takvim sorularında grup uzunluğu 7'dir, çünkü günler 7 günde bir tekrar eder.
- Örnek: 4 renkli örüntüde 35. boncuk → 35 : 4, kalan 3 → 3. renk · Bugün pazartesi, 30 gün sonra → 30 : 7, kalan 2 → çarşamba
- "Sıra sende": 6 öğeli bir örüntüde 54. sıradaki öğe grubun kaçıncı öğesidir? (cevap: 6., çünkü kalan 0)
- Resimler: (1) üç biçimli boncukların sırayla dizildiği kolye ipi; (2) kareleri boş bir ay takvimi, bir karesi
  daire içinde; (3) halka biçiminde sıralanmış yedi kutucuk (haftanın döngüsü).
- Kes-yapıştır resmi: **haftanın yedi günü halkası** (yedi boş kutucuk daire biçiminde, aralarında oklar).
  `defter` genişliği: 120 mm.

### B5. Aralık, Ağaç Dikme ve Kesim Problemleri
- Başlık: **ARALIK VE AĞAÇ DİKME**
- Tanım kutusu: "Bu problemlerde iki şeyi karıştırmamak gerekir: aralık sayısı ile nesne sayısı. Önce aralık sayısını buluruz."
- Kavram haritası: merkez **ARALIK SAYISI**; dallar: *İki uca da var → +1* · *Bir uca yok → eşit* · *Kapalı çevre → eşit*
- Maddeler:
  1. Uzunluğu aralık uzunluğuna bölerim: aralık sayısını bulurum.
  2. İki uca da nesne konuyorsa nesne sayısı aralık sayısından 1 fazladır.
  3. Bir uca konmuyorsa nesne sayısı aralık sayısına eşittir.
  4. Çevresi kapalı alanda nesne sayısı aralık sayısına eşittir.
  5. Kesimde tersi olur: kesim sayısı parça sayısından 1 eksiktir.
- Örnek: 160 m yol, 8 m aralık, iki uç → 160 : 8 = 20 ve 20 + 1 = 21 ağaç · 108 cm tahta, 9 cm parça → 12 parça, 11 kesim
- "Sıra sende": Çevresi 144 m olan bahçeye 8 m'de bir kazık çakılırsa kaç kazık gerekir? (cevap: 18)
- Resimler: (1) düz yol kenarında eşit aralıklı beş ağaç, iki uçta da ağaç var; (2) kesim çizgileri olan uzun tahta
  ve testere; (3) yukarıdan görünüşle dairesel bahçe ve çevresindeki kazıklar.
- Kes-yapıştır resmi: **aralık–nesne karşılaştırma şeması** (üstte iki uca da nokta konmuş doğru parçası, altta bir
  ucu boş olanı; aralıklar numarasız yay ile işaretli). `defter` genişliği: 160 mm.

### B6. Eşitleme ve Ortalama Problemleri
- Başlık: **EŞİTLEME VE ORTALAMA**
- Tanım kutusu: "Farklı miktarları eşitlemek için önce hepsini toplarız, sonra grup sayısına böleriz. Çıkan sayıya ortalama denir."
- Kavram haritası: merkez **TOPLA, SONRA BÖL**; dallar: *Toplamı bul* · *Grup sayısına böl* · *Eşit payı yaz*
- Maddeler:
  1. Bütün grupların içindekileri toplarım.
  2. Toplamı grup sayısına bölerim: her gruba düşen eşit payı bulurum.
  3. Bir grupta eşit paydan fazlası varsa fazlalığı çıkarırım.
  4. Eksiği olan gruba, eşit paya tamamlayacak kadar eklerim.
  5. Ortalaması bilinen bir grubun toplamını bulmak için ortalamayı grup sayısıyla çarparım.
- Örnek: 25 + 14 + 21 = 60 → 60 : 3 = 20 · Ortalaması 75 olan 4 sınav → 75 × 4 = 300 puan
- "Sıra sende": 15, 21, 9 ve 23 kalem eşit paylaştırılırsa her kutuda kaç kalem olur? (cevap: 17)
- Resimler: (1) farklı yükseklikte dört sütun ve üzerlerinden geçen düz bir çizgi (ortalama çizgisi); (2) üç tabakta
  farklı sayıda şekerleme; (3) su seviyeleri farklı beş bardak ile yanlarında seviyeleri eşitlenmiş hâlleri.
- Kes-yapıştır resmi: **ortalama çizgisi şeması** (farklı yükseklikte dört sütun, üzerinden geçen yatay çizgi;
  fazlalık ve eksiklik küçük oklarla gösterilmiş). `defter` genişliği: 130 mm.

---

## Defter notu sayılarının kurala bağlanması

Defter notlarındaki örnekler ve "Sıra sende" soruları **kâğıttaki problemlerle bilerek farklı sayılarda** tutuldu;
öğrenci cevabı defterinden kopyalayamaz. Çizim sırasında sayılar değiştirilmemelidir.

## Yapılacaklar sırası

1. A bölümündeki 24 soru resmi çizdirilir → öğretmene gösterilir → onaylanınca kâğıtlar ve tahta sürümleri yeniden basılır.
2. B bölümündeki altı sayfa çizdirilir → Claude yazıyı harf harf denetler → öğretmene gösterilir.
3. Onaylanan sayfa PNG'leri `Matematik/DefterNotlari/` altına konur ve `defter-notlari.json`'a satır eklenir
   (dersin içinde konu sırasına göre); portal dalında `node tools/katalog-esitle.mjs` çalıştırılır.
4. Kes-yapıştır PDF'leri: `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/mat-problem-turleri.json`
5. `node tools/baski-duzenle.mjs --dene`, sonra `node tools/baski-duzenle.mjs`
