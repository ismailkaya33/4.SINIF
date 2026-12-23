# Codex brifi — Pastanede Paylaştırma: sahneyi yeniden çiz + soruları 12'ye çıkar (2026-12-23)

Öğretmen etkinliğin **çizimini** beğenmedi, ayrıca **5 sorunun artırılmasını** istedi. İki iş bu brifte birlikte.

| | |
|---|---|
| Düzenlenecek dosya | `tools/sahne/mat-bolme-pastanesi.js` (12,8 KB, 251 satır) |
| Üretim | `node tools/sahne-yap.mjs tools/sahne/mat-bolme-pastanesi.js` |
| Çıkan dosya | `Matematik/bolme-pastanesi.html` (adı **değişmez**) |
| Kurallar | `tools/sahne/OKU-BENI.md` → "Çizim kuralları" ve "Tahta ölçüsü" |

Bu dosya `sahne` görsel dilinin **ilk örneği** (sistem 2026-12-22'de kuruldu, OKU-BENI.md onu örnek gösteriyor).
Bundan sonraki bütün sahneli etkinlikler buna bakarak yazılacak; o yüzden kuralların hepsi burada eksiksiz uygulanmalı.

## Bugünkü durum (tarayıcıda masaüstü ve 375 px telefonda denendi)

Sahne `760 × 320` birim — çok geniş, çok basık bir şerit. Sonuçları:

1. **84 kurabiye sayılamıyor.** `kurabiyeler()` her kurabiyeyi ayrı `<g>` olarak çiziyor (satır 99-111), yarıçap 6,
   aralık 14 px, satırda 16 tane. Ekranda kahverengi bir leke çıkıyor. OKU-BENI.md'nin kuralı: *"Tek bir sahnede
   10'dan fazla ayrı nesne olmasın."* Burada 84 var.
   Bu yalnız görsel sorun değil: etkinliğin bütün amacı çocuğun **"gerçekten eşit dağıldı"yı gözüyle görmesi**.
   Dağıtım bitince tabaklardaki 14'er kurabiye de sayılamadığı için çocuk yazıya inanmak zorunda kalıyor.
2. **Tezgâh bomboş.** 576 birimlik tahta (satır 53) üstünde hiçbir şey yok; sahnenin ortası ölü alan.
3. **Tabaklar düz beyaz** (satır 82, `fill="${BEYAZ}"`). OKU-BENI.md kural 3: *"Düz beyaz yerine renk geçişi —
   tek renk dolgu cansız durur."* İhlal ediliyor.
4. **"1. tabak … 6. tabak" etiketleri** (satır 84) gereksiz; tabaklar zaten sayılıyor, yazılar görsel gürültü.
5. **Telefonda sahne okunamıyor.** 760 birim 375 px'e sığınca her şey yarıdan fazla küçülüyor; tabak yazıları ve
   kurabiyeler kayboluyor. Yatay şerit düzeni dar ekrana uyarlanamıyor.
6. **Usta küçük kalıyor.** Figür 150 × 180 birim (satır 29-47) ve sahnenin sol kenarına sıkışmış. Çizimin kendisi
   özenli (aşçı başlığı, önlük, yanak, sevinç kolları) ama bu ölçekte ayrıntılar görünmüyor.

## Yapılacak

### 1. Kurabiyeleri onluk tepsilerde grupla (en önemlisi)
84 tek kurabiye yerine **onluk tepsiler**: 84 = 8 tepsi (10'ar) + 4 tek. Sahnede 84 nesne yerine ~12 küme olur.
Kural: **sahnede hiçbir an 12'den fazla ayrı görsel küme bulunmasın.**

Bunun pedagojik karşılığı da var ve öğretmenin istediği şey: bölmede önce onluklar paylaştırılır, artan bozulur.
84 ÷ 6 için sahne bunu gösterebilir: 6 tabağa birer tepsi gider (6 tepsi), kalan 2 tepsi bozulup 20 tek olur,
4 tekle birlikte 24 tek kalır, her tabağa 4 düşer → tabak başına 1 tepsi + 4 tek = 14.

Her sayı bu kadar temiz bölünmüyor (ör. 50 ÷ 6 kalanlı). Tepsi mantığı kurulamayan durumlarda tek kurabiyeler
kullanılabilir, ama o zaman da **yarıçap en az 10 birim** olsun ve 5'erli kümeler hâlinde dizilsin — sayılabilsin.

### 2. Sahne oranını ve yerleşimi değiştir
- `760 × 320` yerine daha dolgun bir oran kullan (ör. `760 × 460`). Genişlik 760 birimi **aşmasın** (tahta kuralı).
- Boş tezgâh tahtasını kısalt ya da üstünü tepsilerle doldur; ölü alan kalmasın.
- Ustayı büyüt ve sahneye yerleştir (kenara sıkıştırma). Yüz ifadesi 75" tahtada arka sıradan görünsün.

### 3. Telefonda okunabilirlik (şart)
375 px genişlikte: tabaklar, tepsiler ve kurabiyeler **sayılabilir** kalmalı, sahne içi yazılar okunmalı.
Gerekiyorsa dar ekranda yerleşim dikeye dönsün (tezgâh üstte, tabaklar altta) ya da sahne iki satıra kırılsın.
Teslimde 375 px ekran görüntüsü istiyorum.

### 4. Küçük düzeltmeler
- Tabaklara renk geçişi ver (`suRenk` ya da uygun bir geçiş); düz `BEYAZ` kalmasın.
- Tabak sayısı 6 ve altındayken "1. tabak" yazılarını kaldır.
- Her duran nesnenin gölgesi olsun (kural 2); tepsiler de dâhil.
- Hareket eden her şey `Ciz.hareketli` ile çizilsin, filtre uygulanmasın (kural 4).
- Dış hat 4–4,2 / iç ayrıntı 2,4–2,8 / tarama 1,6–2 (kural 1).

### 5. Soru sayısını 5'ten 12'ye çıkar

Bugün 5 soru var; 39 kişilik sınıf için az. **Toplam 12 soru** olacak.

**Eski sorulara dikkat:** Etkinlik 22 Aralık'tan beri portalda açık, öğrenciler cevaplamış olabilir.
`b1`–`b5` kimlikleri ve bu kimliklerin **ne sorduğu** korunur, yoksa eski kayıtlar yanlış soruyla eşleşir.

| Soru | Ne yapılacak |
|---|---|
| `b1`–`b4` | Hiç dokunma. Metin, sayılar, şıklar aynı kalır. |
| `b5` | **Yalnız sayı düzeltmesi.** Bugünkü hâli matematiksel olarak imkânsız: "60 kurabiyeyi 5 tabağa paylaştırdım, her tabağa 15 koydum" deniyor ama 5 × 15 = 75 > 60. Ustanın iddiası *yanlış ama mümkün* bir sayı olsun (ör. 5 × 10 = 50, 60 değil). Soru yine hata bulma sorusu, doğru cevap yine 12. Kavram ve kimlik aynı kalır. |
| `b6`–`b12` | **7 yeni soru.** Kimlikler sırayla, daha önce kullanılmamış. |

Yeni 7 sorunun kazanımları — **bu haftanın konusu** (14. hafta, yıllık plandan doğrulandı):

- **M.4.1.5.1.** Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler.
- **M.4.1.5.2.** En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler.

Bugünkü 5 soru M.4.1.5.5 / M.4.1.5.6'ya hizmet ediyor; onlar 16. haftanın (4–8 Ocak) konusu. Yeni sorular bu açığı
kapatacak. Her iki kazanım için **en az 4'er soru** olsun (eskilerle birlikte sayılabilir).

Zorluk — öğretmenin açık isteği, tek adımlı küçük sayılı problem **basit geliyor**:

- En az 3 soruda **dört basamaklı** bölünen olsun (M.4.1.5.2).
- En az 2 soruda **iki basamaklı bölen** olsun (M.4.1.5.1).
- En az 2 soru **çok adımlı** olsun (önce çarp/topla, sonra böl).
- En az 1 soru **tersine** çalışsın: bölüm ve bölen verilip **bölünen** sorulsun.
- En az 1 soru daha **hata bulma** olsun (b5'ten farklı bir kurgu).
- En az 2 soruda **kalan** olsun ve kalanın ne anlama geldiği sorulsun.

Soru dili kısa ve 10–11 yaş düzeyinde kalsın; pastane kurgusu bozulmasın.

**Büyük sayıların çizimi — bu işin püf noktası.** 1248 kurabiyeyi tek tek ya da tepsi tepsi çizemezsin; 12 küme
kuralı çiğnenir. Büyük sayılarda sahne **basamak basamak** paylaştırsın: önce yüzlük koliler dağıtılır, artan
bozulup onluk tepsi olur, sonra onluklar dağıtılır, artan bozulup tek kurabiye olur. **Her adımda sahnede yalnız o
basamağın nesneleri görünsün** — böylece hiçbir an 12 kümeyi aşmaz. Bu, çocuğun defterde yaptığı bölme işleminin
tam olarak kendisidir; sahnenin asıl değeri burada.

## Değişmez — dokunma

- `// @id mat-bolme-pastanesi` ve görev kimlikleri `b1`–`b5` **aynı kalır.** Değişirse öğrencilerin kayıtları kopar.
- Hedef dosya adı `Matematik/bolme-pastanesi.html` değişmez.
- `b1`–`b4` soruları hiç değişmez; `b5` yalnız yukarıdaki sayı düzeltmesini alır. Yeni sorular `b6`'dan başlar.
- Takip listesindeki `soruSayisi` 5 → 12 güncellemesi **Claude'un işi** (portal dalı, öğretmen onayı gerekiyor). Sen dokunma.
- Ortak dosyalara dokunma: `tools/sahne-dili.js`, `tools/sahne-dili.css`, `tools/sonuc-defteri.js`.
  Bunlar 49 etkinlikte gömülü; buradaki bir değişiklik hepsini etkiler. (Ortak dosyadaki ayrı bir "can" hatası
  biliniyor, onu Claude ayrıca ele alacak — sen dokunma.)
- Sonuç kuralına dokunma: her görevde `4d:answer`, sonda tek `4d:activity-finished`.
- `portal/`, `.github/`, `icerik-katalogu.json` ve `Matematik/` klasörüne elle dokunma; HTML'i üreteç yazsın.
- Commit ve push yok. Yayın ve takip listesi Claude'un işi.
- Sayfada okul, öğretmen veya öğrenci adı geçmez.

## Teslim

1. Değişen satır aralıkları ve sahnenin yeni ölçüsü.
2. Sahnede en çok kaç ayrı görsel küme olduğu (hedef ≤ 12) ve nasıl saydığın — en büyük sayılı soruda da.
3. 12 sorunun listesi: kimlik, soru metni, doğru cevap, kazanım kodu ve hangi zorluk şartını karşıladığı.
   Her sorunun cevabını kendin hesaplayıp doğrula; kalanlı bölmelerde `bölüm × bölen + kalan = bölünen` kontrolünü yaz.
3. Ekran görüntüleri: masaüstü (1200 px) ve telefon (375 px), biri dağıtımdan önce biri sonra — `Baski/Kontrol/BolmePastanesi/` altında (git dışı).
4. `node tools/sonuc-takip-kontrol.mjs` çıktısı (TAMAM olmalı).
5. Üretilen HTML'in boyutu önce/sonra.
