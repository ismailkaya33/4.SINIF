# Codex brifi — Türkçe: Form Doldurma (2026-12-25)

15. haftanın (28 Aralık–1 Ocak) eksik kalan tek Türkçe kazanımı için bir portal etkinliği. **Ortak düzen** (öğretmenin
kararı 2026-12-12): HTML'i elle yazma; yalnız veri dosyası `tools/etkinlik/tr-form-doldurma.mjs` yaz, sayfayı
`node tools/etkinlik-yap.mjs tools/etkinlik/tr-form-doldurma.mjs` kursun. Biçim: `tools/etkinlik/OKU-BENI.md`, tam örnek
`tools/etkinlik/mat-bolme-ornek.mjs`, Türkçe örnekler `tools/etkinlik/tr-baglaclar.mjs`,
`tools/etkinlik/tr-benzetme-orneklendirme.mjs`. Görünüş ve akış ölçüsü: `Insanhaklari/insanolmasorumlulugu.html`,
`Insanhaklari/farkliyasamlar.html` (öğrencilerin sevdiği etkinlikler).

## Değişmez kurallar
- Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `tools/etkinlik-yap.mjs`, `tools/sonuc-defteri.js`,
  `tools/soru-kutusu.js`. Commit/push yok.
- **16 soru, 4 istasyon × 4 soru**, istasyon adları konuya göre. En az **5 farklı soru türü**; yalnız seçmeli olmaz.
- Soru kimlikleri `b1`…`b16`, sabit. Her soruda `ozet`, `ipucu` (cevabı ele vermez, her soruda farklı),
  `aciklama` (öğretmen gibi konuşur, makine izi yok).
- **Sorular kolay olmasın** (öğretmenin kararı): istasyonların en az ikisinde hata bulma, tersine düşünme, iki adımlı
  karar ("hangisi yanlış ve neden") olsun. Aynı form/olay iki soruda kullanılmaz.
- Hikâye ve kahraman: adı olan iki çocuk kahraman ve çözülecek bir dert; sorular hikâyenin içinden doğar.
- Çeldiriciler gerçek yanılgı, doğru şıkla **eşit uzunlukta**; doğru şık hep en uzun olmaz. Saçma şık yok.
- 10 yaş dili: kısa cümle, bilinen kelime. Okul, öğretmen ve gerçek öğrenci adı yok; korkutucu öğe yok.
- Resimler veri dosyasında satır içi SVG (siyah çizgi + az renk). Dış resim, font, kütüphane yok. Dosya < 500 KB.
- **KVKK (bu etkinlikte en önemli kural):** öğrenciden *kendi* adı, soyadı, doğum tarihi, adresi, telefonu, okul
  numarası, veli bilgisi **hiçbir soruda istenmez**. Bütün form alanları hikâyedeki hayalî kişilerin bilgisiyle
  doldurulur ve bu bilgiler soru metninde zaten verilir. `kisa` türünde bile kişisel veri sorulmaz.
  Tam tersi, bir soruda "formun istemediği kişisel bilgiyi yazmamak" doğru davranış olarak işlenir.

## Dosya ve kimlik
- `tools/etkinlik/tr-form-doldurma.mjs` → `id:'tr-form-doldurma'`, `ders:'Turkce'`, `dersAd:'Türkçe'`,
  `hedef:'Turkce/formdoldurma.html'`, ad önerisi **"Yardım Masası: Form Doldurma"**.
- Kazanım (yıllık plandan, doğru): `T.4.4.9` Formları yönergelerine uygun doldurur. Her soruda `kazanim: 'T.4.4.9.'`.

## Hikâye
Deniz ile Toprak okulun girişinde bir **"Yardım Masası"** kurar. Kütüphaneye üye olmak, kulübe yazılmak, kayıp eşyasını
aramak isteyen arkadaşları formları yanlış dolduruyor, kâğıtlar geri çevriliyor. İkili, formu doğru doldurmanın yolunu
öğretecek. Her istasyonda masaya başka bir form gelir. Tema görseli: tahta bir masa, üstünde form kâğıtları, kalemlik,
"YARDIM MASASI" tabelası. Rehber karakter: masaya tüneyen, kalem tutan sevimli bir **serçe** (adı Pürtük).

## Öğretilecek içerik (4. sınıf düzeyi)
- **Yönerge** = formun sana ne yapmanı söylediği cümle ("Büyük harfle yazınız.", "Yalnız bir kutucuğu işaretleyiniz.",
  "Tarihi gün/ay/yıl biçiminde yazınız.", "Kısaltma kullanmayınız.", "Okunaklı yazınız.").
- **Alanın adı** ile **yazılacak bilgi** birbirine uyar: Adı / Soyadı / Doğum tarihi / Sınıfı / Veli adı / İmza /
  Tarih / Açıklama. Soyadı kutusuna ad yazılmaz.
- **Zorunlu alan** yıldızla (*) gösterilir; boş bırakılmaz.
- **"Bu bölüm görevli tarafından doldurulacaktır."** yazan yer öğrenci tarafından doldurulmaz.
- **Tarih biçimi:** 28/12/2026 gibi gün/ay/yıl. 2026/12/28 ya da "28 Aralıkta" yazılmaz.
- **İşaretleme:** kutucuk ✓ ya da X ile işaretlenir; "yalnız bir tanesini seç" denmişse ikisi birden işaretlenmez.
- **İmza ve tarih** formun sonunda, unutulursa form geçersiz sayılır.
- **Formun istemediği bilgi yazılmaz** (telefon numarası, ev adresi istenmiyorsa yazılmaz) — gizlilik.
- **Form doldurmadan önce tamamı okunur**, sonra yazılır; silinti olmasın diye önce düşünülür.

## İstasyonlar (akış)
1. **"Yönergeyi Oku"** (4 soru) — kütüphane üye kayıt formu. Yönerge cümlesi verilir, öğrenci ne istendiğini çözer.
   Türler: `secmeli`, `dogruyanlis` (kart arkasında açıklama), `eslestir` (yönerge ↔ ne yapılır).
   En az bir soru *tersine*: "Bu yönergeye uymayan hangisidir?"
2. **"Doğru Kutuya"** (4 soru) — okul kulübü başvuru formu. Bilgi hangi alana yazılır?
   Türler: `grupla` (bilgi kartlarını "Adı / Soyadı / Tarih / İmza" sepetlerine), `bosluk` (kartı boşluğa sürükle;
   doldurulmuş bir formun eksik satırları), `eslestir`.
3. **"Hata Avı"** (4 soru) — kayıp eşya bildirim formu, yanlış doldurulmuş hâliyle. Öğrenci hatayı bulur.
   Türler: `isaretle` (form görselindeki hatalı satırlara dokun; SVG form çizimi, sütunlu), `secmeli` (iki adımlı:
   "hangisi yanlış ve neden"), `dogruyanlis`. Burada yanılgıların hepsi bir kez görünür.
4. **"Yardım Masası Açık"** (4 soru) — spor kursu katılım formu + özet.
   Türler: `sirala` (form doldurma adımlarını sıraya koy), `kisa` (verilen doğum tarihini gün/ay/yıl biçiminde yaz —
   hayalî kişinin tarihi, soru metninde verilir), `secmeli`, `grupla`.
   Son soru: gizlilik — form istemediği hâlde ev adresini yazan kişi ne yapmalı?

## Hedeflenen yanılgı etiketleri (`yanilgi` alanına yazılacak)
`yonerge-okumadi` · `yanlis-alan` (bilgiyi yanlış kutuya) · `tarih-bicimi` · `yetkili-alani` (görevlinin alanını doldurma)
· `cok-secenek` (tek seçenek isteniyorken birkaçını işaretleme) · `imza-eksik` · `buyuk-harf` (büyük harf yönergesine
uymama) · `gereksiz-bilgi` (istenmeyen kişisel bilgiyi yazma) · `zorunlu-bos` (yıldızlı alanı boş bırakma)

## Görsel
- Kapak: Yardım Masası sahnesi (masa, form kâğıtları, serçe Pürtük, kalemlik) — SVG.
- Her istasyonun formu ayrı bir SVG **form çizimi** olur: kutucuklu satırlar, alan adları okunaklı, zorunlu alanda
  yıldız, altta imza/tarih satırı. 3. istasyonda yanlış doldurulmuş satırlar görünür (üstü çizili değil, yanlış yazılmış).
- Her soru kartında konuyu canlandıran küçük bir çizim ya da simge; görsel cevabı sızdırmaz.
- Form görselindeki her yazı doğru Türkçe karakterle (İ, ı, ş, ğ, ç, ö, ü).

## Teslim (Claude denetler)
1. `node tools/etkinlik-yap.mjs tools/etkinlik/tr-form-doldurma.mjs` çıktısı ✓; oluşan HTML yolu ve boyutu.
2. `node tools/sonuc-takip-kontrol.mjs` sonucu ("takipte değil" diyebilir; takibi Claude yapar).
3. Başlık, bir soru, doğru geri bildirim ve bitiş ekranının Edge headless görüntüsü `Baski/Kontrol/tr-form-doldurma/` altına.
4. Değişen/yeni dosyaların listesi. Başka dosyaya dokunduysan nedenini yaz.
