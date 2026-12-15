---
name: 4d-icerik-uret
description: 4/D sınıfı için MEB 4. sınıf kazanımlarına uygun her türlü eğitim içeriği üretirken kullan — interaktif etkinlik/oyun (tek dosya HTML), değerlendirme testi, defter notu, çalışma kâğıdı, ev ödevi, akıllı tahta sunumu. "Şu kazanım için etkinlik yap", "oyun hazırla", "defter notu", "çalışma kâğıdı", "değerlendirme testi" gibi isteklerde devreye girer. İçeriği üretir, kontrol eder, depodaki doğru ders klasörüne koyar.
---

# 4/D — Eğitim içeriği üretimi (tek kaynak)

Kullanıcı 4/D sınıf öğretmenidir, kod bilmez. Sade Türkçe konuş; teknik terimi kullanırsan kısa bir benzetmeyle açıkla.
Bu skill, sohbetten gelen iki belgenin birleşimidir:
- **Bağlayıcı kalite kuralları:** `references/egitim-icerik-standartlari.md` (her işte uygulanır; istekle çelişirse o iş için istek geçerlidir).
- **Etkileşimli etkinlik yöntemi:** aşağıdaki bölümler + `references/ornek-analizi.md`, `references/portal-bulgulari.md`.

Öncelik sırası: **kazanım doğruluğu > öğrenmeyi gerçekten sağlayan mekanik > çalışan, test edilmiş kod > görsel zenginlik ve eğlence > hız.**
Görsel zenginlik "varsa iyi olur" değil, **zorunludur** (bkz. bölüm 4.1). Düz, süssüz, eğlencesiz etkinlik teslim edilmez.

## 0. Başlamadan önce (eksik olanı tek mesajda sor, en fazla 3 soru)
- Ders, ünite, **kazanım kodu ve metni** (kodu uydurma; emin değilsen "doğrulanmalı" diye işaretle ve sor)
- Çıktı türü: etkileşimli etkinlik / oyun / değerlendirme / defter notu / çalışma kâğıdı / sunum
- Kaynak: ünite PDF'i, görsel zip'i var mı? Fotoğraf/harita yalnızca öğretmenin verdiği dosyalardan kullanılır.
Kullanıcı hazır bir istem veya dosya verdiyse onu esas al, tekrar sorma.

## 1. Kazanım planı — üretimden önce yaz
| Kazanım kodu | Kazanım (öğrenci dili) | Bilişsel eylem | Madde sayısı | Hedeflenen yanılgı etiketleri | Mekanik |
|---|---|---|---|---|---|
- Etkinlik başına 1–4 kazanım, her kazanım için **en az 4 madde** (panel 3'ün altında "veri az" der).
- Her yanlış seçenek gerçek bir **yanılgıyı** temsil eder ve etiketlenir (`elde-unuttu`, `hep-yukari`).
- Maddeler kolaydan zora; aynı cümle/olay/durum iki soruda kullanılmaz (tekrar yasağı).
Büyük işlerde planı gösterip onay al (prototip → onay → devam).

## 2. Tür ve mekanik seçimi
| Kazanımın doğası | Uygun tür | Uygun olmayan |
|---|---|---|
| Otomatikleştirme (çarpım tablosu, hızlı işlem) | Aksiyon/koşu/nişan, kısa sorular, ayarlanabilir tempo | — |
| Kavram, sınıflama | Sürükle-bırak sınıflama, eşleştirme, sıralama, kart çevirme | Hızlı aksiyon |
| Sıralama/süreç | Olay kartlarını sıraya koyma, bölüm etiketleme | Sırayı yönergede söylemek |
| Yorumlama, çıkarım | Kaynak metin/görsel + soru merdiveni, ipucu | Süreli yarış |
| Tutum/değer | Senaryo + gerekçeli seçim, puansız yansıtma | Notlu doğru-yanlış |
| Uzamsal/bilimsel model | Sürüklenebilir model, tahmin et-dene-açıkla | Yalnız metin sorusu |
- Ana eylem kazanımın bilişsel eylemiyle aynı olsun. Aynı soruyu farklı görünümle sunmak yeni mod değildir.
- Çok mekanikli oyunda önce en fazla 2–3 mekanik **tam çalışır** yapılır; yarım mekanik teslim edilmez.
- 5–15 dakika; 3–5 kademe; yenilgi ceza değil, yanlış konunun yeniden sorulduğu fırsattır.

## 3. Soru, çeldirici, geri bildirim
- Çeldirici = gerçek yanılgı; tek doğru kesin; seçeneklerde eş/yakın anlamlı ifade yok; cevap metinde sızmıyor.
- Seçenekler her gösterimde karışır; doğru cevap kimlikle tutulur, sürekli en uzun seçenek olmaz. Doğru-yanlışı az kullan.
- Yanlışta: "Henüz değil" + ipucu (≤3 kademe) → ikinci şans → 2. yanlışta açıklamalı çözüm. Doğru cevap ekranda okunacak kadar kalır ("Devam" düğmesi).
- Her maddede kısa `why` (neden doğru). Geçilen soruya sonra dönülebilir; bölüm sonunda yanlışlara "bir şans daha".
- Sorular özgün; kitaptan aynen kopya yok. Atatürk'e söz atfı yok; gerçekçi şiddet ve korkutucu öğe yok.

## 4. Teknik standart (HTML etkinlik/oyun)
- **Tek dosya**, çevrimdışı: dış CDN, Google Fonts, harici görsel yok (görsel gerekiyorsa dosyaya gömülü). Sistem fontu, Web Audio sesi (kapatılabilir).
- Akıllı tahta + telefon/tablet aynı sürüm; dokunma, fare, klavye aynı durumu günceller; büyük dokunma alanları, ≥18 px yazı, taşma yok.
- **Veri ile motor ayrı:** içerik dosyanın başında yorumlu tek `OYUN` nesnesinde; öğretmen kodu bozmadan değiştirebilir.
- Tek `state`, tek doğrulama fonksiyonu, çift tıklama kilidi; ilerleme/rekor `localStorage`'da, her erişim `try/catch` içinde.
- Erişilebilirlik: renk + simge + metin; kontrast; `prefers-reduced-motion`; `lang="tr"`, UTF-8.
- `alert/confirm/prompt` kullanma (portal penceresinde engellenebilir).
- **Ortak düzen (öğretmenin kararı, 2026-12-12; yeni ders etkinlikleri):** Codex bütün HTML'i yazmaz; yalnız veri
  dosyasını `tools/etkinlik/<ad>.mjs` yazar (sorular, cevaplar, ipuçları, SVG resimler), sayfayı
  `node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs` kurar: ders renginde başlık, istasyonlu görev yolu, maskot balonu,
  karne, sonuç defteri (`4d:answer` + `4d:activity-finished`) hazır gelir. Soru türleri: `secmeli`, `grupla` (sepete
  sürükle), `eslestir`, `sirala`, `bosluk` (kartı boşluğa sürükle), `dogruyanlis` (dönen kart), `isaretle` (resimde
  dokun), `sayidogrusu`, `kisa`, `kareli` (karelere yaz; iki yanlışta adım adım çözüm). Bir etkinlikte **en az 5 tür**;
  yalnız çoktan seçmeli etkinlik yapılmaz. Örnek ve biçim: `tools/etkinlik/mat-bolme-ornek.mjs`, `tools/etkinlik/OKU-BENI.md`.

## 4.1 Görsel zenginlik ve eğlence (zorunlu)
Öğretmenin kararı (2026-11-10): etkinlikler görsel olarak **zengin, renkli ve eğlenceli** olur. Beyaz zemin + düz metin +
gri düğmeden oluşan "sade" ekran kabul edilmez. Görsel, öğrenmeyi destekler; süs de serbesttir ama soruyu gölgelemez.
- **Tema ve hikâye:** Her etkinliğin konuyla bağlantılı bir teması olur (kesirler → pizzacı, besinler → aşçı mutfağı,
  trafik → şehir haritası, noktalama → dedektif). Başlık ekranında büyük tema çizimi + bir-iki cümlelik hikâye/görev.
- **Rehber karakter:** SVG ile çizilmiş, konuya uygun sevimli bir karakter. Doğruda sevinir, yanlışta "bir daha dene"
  der; ipucunu konuşma balonuyla verir. Karakter her etkinlikte farklı olabilir.
- **Her soruda görsel:** Soru kartında konuyu canlandıran bir çizim veya simge bulunur (SVG, CSS çizimi, emoji).
  Matematikte nesne grupları, model, sayı doğrusu, kesir şekli; Fen'de organ/besin/devre çizimi; Türkçe'de olay sahnesi;
  Sosyal'de mekân/zaman çizelgesi. Görsel cevabı sızdırmaz.
- **Bilgi görselle taşınır (öğretmenin kuralı, 2026-11-13):** Yalnız düz metin + soru dizisinden oluşan etkinlik sıkıcıdır
  ve teslim edilmez. Konu gerektirdiğinde bilgi ve veri **tablo, infografik, şema, zaman çizelgesi, kavram haritası,
  grafik, harita/kroki, ikon ve sembollerle** verilir (ör. karşılaştırma → tablo; süreç → oklu akış şeması; geçmiş →
  zaman şeridi; sınıflama → ikonlu kartlar; miktar → çubuk/resim grafiği). Uzun açıklama metni varsa kutulara bölünür,
  anahtar kavramlar simgeyle işaretlenir. Bu kural **konu ve ünite değerlendirmelerine (`*-sinav.html`) de uygulanır**:
  soruların önemli bir kısmı bir tablo, görsel, grafik veya şema üzerinden sorulur.
- **Renk ve zemin:** Derse ve temaya özgü canlı palet (CSS değişkenleri), desenli veya geçişli (gradyan) arka plan,
  gölgeli yuvarlak köşeli kartlar, renkli büyük düğmeler, büyük ve dost görünümlü başlık yazısı. Kontrast korunur.
- **Hareket ve kutlama:** Doğruda konfeti/yıldız patlaması, puanın sayarak artması, kartın zıplaması; yanlışta hafif
  sallanma; bölüm geçişinde kısa animasyon. Her efekt ≤1 sn, oyunu bekletmez, `prefers-reduced-motion` açıksa kapanır.
- **Ödül ve ilerleme:** Toplanan yıldız/rozet/nesne, görsel ilerleme çubuğu veya ilerlenen yol haritası,
  bölüm sonunda rozet ekranı. Bitiş ekranı bir kutlama ekranıdır (karakter + rozetler + "Kazanım Karnem").
- **Ses:** Web Audio ile kısa doğru/yanlış/kutlama sesleri; varsayılan açık, köşede görünür ses kapatma düğmesi.
- **Teknik sınır (değişmez):** Her şey dosyaya gömülü: satır içi SVG, CSS, emoji, Canvas. Dış görsel, font, kütüphane yok.
  Gerçek fotoğraf/harita yalnız öğretmenin verdiği dosyalardan. Düşük donanımlı tablette akıcı kalır (büyük resim yerine
  SVG; aynı anda en fazla ~60 konfeti parçası).
- **Ölçü:** Soru metni ve seçenekler ekranın en görünür öğesidir; okuma alanının arkası sakin kalır; sürekli yanıp sönen
  veya döngüde dönen dikkat dağıtıcı öğe yok.
- **Görsel kontrol:** Teslimden önce Edge headless ile başlık, soru, doğru geri bildirim ve bitiş ekranının görüntüsü
  alınır; "Bir 4. sınıf öğrencisi bunu açınca heyecanlanır mı?" sorusuna dürüstçe bakılır, cevap hayırsa zenginleştirilir.
  Görüntüler öğretmene gösterilir.
- Bu bölüm **baskı materyaline uygulanmaz** (defter notu, çalışma kâğıdı, ev ödevi az mürekkepli kalır; ama küçük
  siyah-beyaz çizim ve simge eklenebilir).

## 4.1a Kalıp değil, macera (öğretmenin kararı, 2026-12-09)
Neden: Öğrenciler "Kargo Problem Atölyesi"ni sıkıcı buldu. Etkinlik 18 düz soruyu tek ekranda sırayla soruyordu, tema
yalnız adda kalıyordu, 13. haftanın dört etkinliği aynı kalıptan çıkmıştı. **Beğenilen ölçü:** `Insanhaklari/insanolmasorumlulugu.html`
ve `Insanhaklari/farkliyasamlar.html`. Yeni etkinlik brifinde bu iki dosya "görünüş ve akış örneği" olarak verilir.
Brif ve denetim şu maddelere bakar (Oyunlar/ ve `*-sinav.html` hariç; değerlendirmeye yalnız görünüş maddeleri uygulanır):
1. **Hikâye ve kahraman:** Adı olan bir ya da iki çocuk kahraman (ör. Ada ile Umut) ve çözülecek bir dert var. Sorular
   hikâyenin içinden doğar ("Ada'nın kargo arabası 6 koli alıyor…"); tema yalnız başlıkta kalmaz.
2. **3–4 adlı bölüm, her biri başka oyun türü:** ör. "Yaşam Pencereleri" (karşılaştır) → "Senaryo Dedektifi" (karar ver) →
   "Haklar Köprüsü" (kart sınıfla / sürükle-bırak) → "Yarışma". Bölüm başında kısa giriş ekranı; bölüm sonunda küçük kutlama.
   Aynı "soru + yaz/seç + Kontrol et" ekranının 10'dan fazla kez art arda gelmesi yasak.
3. **Matematikte de oyun hissi:** Problem bir işin parçasıdır (kargo yükle, rafı doldur, bütçeyi tut); sonuç ekranda bir
   şeyi değiştirir (araba dolar, kutular dizilir). Hata bulma, eksik veri, tahmin et-kontrol et gibi farklı görevler karışır.
4. **Görünüş:** Sıcak renk geçişleri (gradyan), gölgeli yuvarlak kartlar, **yuvarlak görünümlü yazı tipi** (Nunito/Fredoka
   benzeri). Beğenilen örnekler yazı tipini ve süsleri internetten çekiyor; yenilerde bu yasak (4. bölüm): yazı tipi dosyaya
   gömülür ya da en yakın sistem yazısı kullanılır. Sade form görünümü (tek koyu renk, sistem yazısı, düz numaralı soru
   listesi) teslim edilmez.
5. **Sonda ödül:** adı yazılabilen, çerçeveli bir sertifika ya da rozet ekranı (öğrenci adı sunucuya gitmez); ardından Kazanım Karnem.
6. **İnsan sesiyle geri bildirim:** Açıklama bir öğretmen gibi konuşur. Makine izi (ör. "124 × 6 + 0 = 744", "Değişim: 0")
   ve her soruda aynı kalıp cümle olmaz.
7. **Kalıp tekrarı yok:** Aynı haftanın etkinlikleri aynı motor dosyasından yalnız soruları değiştirilerek üretilmez.
   Rapor motoru/cevap defteri ortak kalır; ekran ve akış her etkinlikte konuya göre tasarlanır. Başka etkinliğe ait artık kod
   (ör. matematikte hava grafiği kodu) bulunmaz.
8. **Son soru:** Ekran görüntülerine bakılırken "Bu, sevilen İnsan Hakları etkinliklerinin yanına konsa sönük kalır mı?"
   diye sorulur. Cevap evetse Codex'e yeniden tasarım turu verilir.

## 4.2 Resimli materyal: ChatGPT ile çizim, Gemini yedek (öğretmenin kararı, 2026-11-12)
Claude kodla (SVG) ancak basit çizim yapar. **Boyama sayfası, poster, resimli defter notu gibi illüstrasyon kalitesi
gereken işlerde resmi yapay zekâ çizer**; Claude istemi yazar, kontrol eder, sayfaya yerleştirir.
**Varsayılan yol: Chrome'daki ChatGPT (öğretmenin Plus hesabı); Gemini yedek. Adımlar aşağıda 1–5 (iki sitede aynı).**
**Resme yazı/sayı çizdirme:** resim modeli yalnız yazısız illüstrasyon üretir; Türkçe başlık, madde, sayı ve kazanım
cümlesi Claude tarafından doğrulanıp HTML/A4 şablonunda ayrı katman olarak eklenir (yazım ve sayı hatası olmaz).
Öğretmenin kararı (2026-11-12): API ücretsiz katmanında resim
modelleri kapalı (limit 0), faturalandırma açılmadı. Tam boyutlu resmi **Claude indirir** (öğretmenin kararı,
2026-11-14; adım 4) ve `İndirilenler` klasörüne düşer — Claude oradan `Baski/<Ders>/` klasörüne ASCII adla kopyalar, PDF'i `--pdf-yap` ile basar:
`node tools/gorsel-uret.mjs --pdf-yap Baski/<Ders>/<konu>-boyama.png --adtarih`.
**Araç yolu (yalnız faturalandırma açılırsa):** `GEMINI_API_KEY` (Türkçe klavyede `GEMİNİ_API_KEY` de olur) ile:
```
node tools/gorsel-uret.mjs --istem <istem.txt> --cikti Baski/<Ders>/<konu>-boyama.png --pdf [--adtarih] [--ornek ornek.png]
```
İstem dosyası scratchpad'e yazılır. Örnek resim verilirse (öğretmenin attığı örnek ya da düzeltilecek önceki çıktı)
`--ornek` ile eklenir; düzeltmede istem "bu resimde yalnız şunu değiştir: …" diye yazılır. Model hatasında
`--modeller` ile güncel görsel modeli bulunur, `--model` ile verilir. Yedek: `--saglayici openai` (`OPENAI_API_KEY`).
Çıktı resmi Claude açıp (Read) bölüm 3'teki gibi kontrol eder.

**Çizim tarzı = SERBEST ESKİZ (öğretmenin kararı, 2026-12-06; 4 örnek arasından "C – Serbest eskiz" seçildi; minimalist
kuralının yerine):** siyah tükenmez/mürekkep kalemle hızlı elle çizilmiş görünüm, gevşek tarama, renk ve gri dolgu yok
(fotokopide temiz çıkar). Şema ve nesne görselleri yine önce **kodla** (4.3); ChatGPT kodla anlatılamayan sahnede.
ChatGPT istemindeki tarz cümlesi (not dosyalarında `TARZ`): "TARZ: hızlı serbest eskiz — siyah tükenmez/mürekkep kalemle
elle çizilmiş gibi, yer yer üst üste geçilmiş canlı çizgiler, az ve gevşek tarama, kara kalem defteri havası, samimi ve
sıcak; gri dolgu ve renk yok. Beyaz zemin, arka plan yok ya da çok az; az sayıda büyük öğe; yatay 3:2; resimde hiçbir
yazı, harf ya da sayı olmasın." Örnekler: `Baski/ornekler/defter-notu-stili/resimler/` (yalnız bu bilgisayarda).
Resmin altına kısa yazı gerekirse görselde `altyazi: '…'` (resim küçülür, bütünü görünür).
~~**Çizim tarzı = MİNİMALİST ÇİZİM** (öğretmenin kararı, 2026-12-03)~~ — 2026-12-06'da serbest eskizle değişti.
Eski kural (yalnız geçmiş çizimler için):
**~~Çizim tarzı = KARİKATÜR~~ (öğretmenin kararı, 2026-11-21; 2026-11-12'deki "olgun, karakter yok" kuralının yerine):**
ChatGPT'ye çizdirilen her sahne/nesne resmi (kes-yapıştır görseli, poster, resimli kâğıt) **renkli karikatür** tarzında
olur. İstemdeki tarz cümlesi (not dosyalarında `ORTAK`): "Tarz: renkli karikatür tarzı (çocuk dergisindeki esprili
karikatürler gibi); karakterlerin yüz ifadeleri abartılı ve canlı, başları ve elleri biraz büyük, pozları hareketli ve
neşeli; canlı doygun renkler, yumuşak gölge, orta kalınlıkta koyu kontur, sade açık arka plan; 10–13 yaş için eğlenceli
ama özenli. Boyama sayfası gibi renksiz olmasın; bilinen bir çizgi film karakterine ya da stüdyo tarzına benzemesin;
kimseyle alay eden ya da korkutucu öğe olmasın." Sonuç gerçekçi/ciddi gelirse aynı sohbette "daha karikatürvari,
ifadeler daha abartılı olsun" diye bir tur düzeltme istenir.
**Renk kuralı (öğretmenin kararı, 2026-11-21; yalnız yeni çizimler, mevcutlar kalır):** öğretmen her çıktıyı renkli
basamıyor. Kes-yapıştır görselleri **varsayılan siyah-beyaz karikatür** çizdirilir; istemdeki tarz cümlesinde "renkli…canlı
doygun renkler, yumuşak gölge" yerine: "siyah-beyaz karikatür: beyaz zemin, net siyah kontur, renk ve gri dolgu yok
(gerekirse çok az ince tarama), fotokopide temiz çıkacak; boyama sayfası kadar kalın çizgili değil". **Renkli** yalnız
rengin bilgi taşıdığı görsellerde: renk değişimi (bozulan besin, mevsim), bayrak, harita/bölge renkleri, mıknatısın
kırmızı-mavi uçları, trafik ışığı gibi. Claude her görsel için karar verir, not dosyasında görselin yanına
`// renkli: neden` yazar ve öğretmene hangilerinin renkli basılması gerektiğini tek satırla söyler.
**Tam sayfa defter notu ChatGPT'ye çizdirilirse** (6.1) zemin aşağıdaki iki düzenden biri olur ama içindeki küçük
çizimler yine karikatür tarzındadır ("karakter yok" ifadesi istemden çıkarılır). Düzen konuya göre Claude karar
verir ve öğretmene hangisini seçtiğini bir cümleyle söyler:
- **El yazısı defter** (işlem, kural, adım adım çözüm ağırlıklı konular: Matematik işlemleri, yazım/noktalama, dil
  bilgisi). İstemin tarz kısmı: "kareli defter sayfası üzerine öğrencinin kendi el yazısıyla tuttuğu düzenli ders notu
  (bullet journal), koyu mavi tükenmez kalem yazısı, önemli kelimelerin altında sarı ve pembe fosforlu kalem vurgusu,
  başlığın üstünde yarı saydam yeşil washi bant, kenarlarda küçük el çizimi oklar ve kesik çizgili not kutusu; köşelerde
  küçük renkli karikatür figürler."
- **Sketchnote** (kavram, süreç, ilişki ağırlıklı konular: Fen, Sosyal, İnsan Hakları, Trafik, metin türleri, kavram
  haritası). İstemin tarz kısmı: "sketchnote (görsel not) tarzı, beyaz zemin üzerinde ince siyah kalem çizgileri, yalnız
  sarı ve mavi iki vurgu rengi, el çizimi düzensiz çerçeveler ve konuşma bulutları, kıvrımlı oklar, küçük fikir çizimleri
  (ampul, büyüteç, konuyla ilgili nesne), el yazısı görünümlü ama okunaklı yazı; ifadeli küçük karikatür figürler."
- Her istemde ayrıca: "Hedef kitle 10–13 yaş: düzenli ve okunaklı olsun; çizimler esprili renkli karikatür tarzında,
  boyama sayfası gibi renksiz değil."
- Öğretmen açıkça **boyama sayfası** isterse yalnız o iş için aşağıdaki boyama tarifi kullanılır.

Tarayıcı yolu:
1. **Claude in Chrome** ile yeni sekmede `chatgpt.com` (yedek: `gemini.google.com/app`) açılır (öğretmenin hesabı Chrome'da açık; Claude
   giriş yapmaz, şifre girmez). Giriş yoksa öğretmenden girmesini iste.
2. İstem Claude tarafından Türkçe ve ayrıntılı yazılır: "Bir görsel oluştur:" + sınıf düzeyi + biçim (A4 dikey;
   boyama ise "yalnız kalın siyah dış çizgi, beyaz zemin, renk/gri/gölge yok, büyük boyama alanları") + başlık ve her
   kartın adı/sahnesi + "tüm yazılar doğru Türkçe karakterlerle". Kazanıma bağlı içerik planı istemden önce yapılır.
3. Sonuç ekranda kontrol edilir: Türkçe yazım (İ/ı, ş, ğ), eksik/yanlış kart, korkutucu veya uygunsuz öğe. Hata
   varsa aynı sohbette düzeltme istenir (en fazla 2–3 tur), sonra öğretmene gösterilir.
4. Tam boyutlu resmi **Claude indirir** (öğretmenin kararı, 2026-11-14: "sen indir"). ChatGPT sekmesinde JS ile
   sayfadaki son büyük resim (`main img`, `naturalWidth > 1000`; blob, tam boyut PNG 1536×1024) bir `<a download="<ad>.png">`
   bağlantısıyla indirilir → `İndirilenler`'e hedef adla düşer. Claude dosyanın PNG olduğunu (ilk baytlar `89 50 4E 47`)
   denetler ve `Baski/<Ders>/` (defter notunda `Baski/<Ders>/resimler/`) klasörüne ASCII adla kopyalar. Düzeltme
   istenen sohbette son (düzeltilmiş) resim alınır. Ön izleme resmi (~700 px) baskı için yetersizdir, kullanılmaz.
5. Claude resmi A4 HTML'e yerleştirir (gerekirse Ad/Tarih şeridi) ve Edge ile PDF basar. Teslim: PNG + PDF.
- **Hazır istemler:** `Baski/istemler/boyama-posterleri.md` (Sosyal + Fen, yıl boyu, ORTAK BAŞ + konu İÇERİK) ve
  `Baski/istemler/defter-notlari-*.md` (renkli defter notu stili). Yeni istem yazınca buraya eklenir.
- Chrome'da ChatGPT'ye yazarken: yeni sohbet aç, kutuya **tıkla** (arka sekmede odak gelmez), tek paragraf yaz, Enter.
  Birkaç istek ayrı sekmelerde gönderilebilir ama **sırayla**: ChatGPT yeni sohbet taslağını sekmeler arasında paylaşır
  (iki istem tek mesajda birleşebilir). Her sekmede yazmadan önce kutuyu `ctrl+a` + `Delete` ile temizle, 1 sn bekleyip
  Enter'a bas; adres `/c/…` olunca sonraki sekmeye geç. Sonucu görmek için resmi JS ile tam ekran kaplamaya koyup
  `zoom` ile iki yarıda oku, sonra kaplamayı kaldır.
- **ChatGPT** (`chatgpt.com`, öğretmenin Plus hesabı Chrome'da açık): aynı akış. 2026-11-12 karşılaştırmasında
  öğretmen ChatGPT çizimini daha iyi buldu → **önce ChatGPT**, Gemini yedek. İstem tek paragraf yazılır (Enter gönderir).
  ChatGPT resmi 1024×1536 verir (A4'te ~125 dpi, çizgi için yeterli).
- Gerçek kişi, marka, çizgi film karakteri veya kitap sayfası taklidi istenmez; Atatürk/tarihî kişi resmi çizdirilmez
  (öğretmenin verdiği görsel kullanılır).
- Etkileşimli HTML etkinliklerde görseller yine dosyaya gömülü olur; Gemini resmi gömülecekse küçültülüp
  (WebP/PNG, birkaç yüz KB) `data:` olarak eklenir.

## 4.3 Kodla sketchnote: kavram haritası ve şema (öğretmenin kararı, 2026-11-13)
**Hangi yol?** Yazının birebir doğru olması gereken, kutu-ok-simge ile anlatılan işler (kavram haritası, sınıflandırma,
süreç, karşılaştırma, "Unutma!" özetli şema) → **kodla sketchnote**. Sahne, manzara, karakter, ayrıntılı resim,
boyama sayfası → ChatGPT (4.2). Kodla çizimde Türkçe yazım hatası olmaz, PDF vektördür (her boyutta keskin),
indirme adımı yoktur, tek HTML dosyası internetsiz açılır. Simgeler basit karalama düzeyindedir; illüstrasyon beklenmez.
- Araç: `tools/sketchnote/` (rough.js MIT + yazı tipleri OFL: defter notunda Patrick Hand, kavram haritasında Kalam; lisansları klasörde; `sketchnote.js` ortak çizim,
  `sayfa.html` kabuk). Her not `tools/sketchnote/notlar/<ders>-<konu>.js` dosyasıdır ve yalnız içeriği tutar:
  ```js
  Sketchnote.kavramHaritasi({ baslik: 'BESİN İÇERİKLERİ', giris: '…', merkez: ['BESİN','İÇERİKLERİ'], rozet: '6',
    kutular: [{ ad: 'Proteinler', is: '…', ornek: '…', simge: 'yumurta' }, …],   // 4 ya da 6 kutu önerilir
    unutma: ['…', '…'] });
  ```
  Örnek: `notlar/fen-besin-icerikleri.js`. Defter notu + kes-yapıştır için `Sketchnote.defterNotu` (bkz. 6.0). Simgeler: yumurta, ekmek, sise, portakal, dis, bardak, damla, ampul,
  buyutec, yildiz (yenisi `sketchnote.js` → `simge` bölümüne eklenir). Serbest düzen için `Sketchnote.ciz(S => …)`.
- Basmak: `node tools/sketchnote-yap.mjs tools/sketchnote/notlar/<ad>.js --png <yol>.png --pdf <yol>.pdf [--html <yol>.html]`
  (Edge ile; PNG 1984×2806, PDF A4). Defter notu PNG'si `<Ders>/DefterNotlari/`, baskı PDF'i `Baski/<Ders>/`.
  Araç basmadan önce **taşmayı** denetler; "Yazı kutudan taşıyor: …" derse o kutunun metni kısaltılır.
- Tarz 4.2'deki sketchnote kuralıdır: beyaz zemin, siyah kalem çizgisi, yalnız sarı + mavi vurgu, karakter yok.
  Metin 4. sınıf dilinde, kısa (kutu başına 1–2 cümle + örnekler). İçerik bilgisi doğrulanır; kazanım kodu sayfaya
  yazılmaz (gerekirse "doğrulanmalı").
- Basılan PNG Claude tarafından açılıp (Read) kontrol edilir; öğretmene PNG + PDF gösterilir.

## 5. Öğretmene sonuç (portal bağlantısı)
Öğrenciler 6 haneli kodla portala girer; etkinlik portalın içinde açılınca sonuç öğretmen paneline kendiliğinden gider. **EKR1 kodu, öğrencinin kod kopyalaması ve ayrı öğretmen paneli YOKTUR.**
- `assets/rapor_motoru.js` (v2) etkinliğe gömülür: `python -I scripts/birlestir.py kaynak.html cikti.html`.
- Oyun başında `RaporMotoru.init({oyunId, oyunAdi, kazanimlar})`, her maddeden sonra `RaporMotoru.kaydet({kazanim, madde, yanilgi, ilkDenemeDogru, deneme, ipucu, cozumGoruldu, sureMs, tekrar})`, sonda `RaporMotoru.ekranCiz(el)` (öğrenciye "Kazanım Karnem" + sonucu portala gönderir; oyun başına bir kez).
- `oyunId` = portal kayıt listesindeki kimlik (ör. `tur-ikilemeler`). Yeni kimlik için `4d-etkinlik-takibe-al` skill'ine göre `portal/etkinlik-kayitlari.json` dosyasına eklenir (portal dalı; canlıya çıkmadan önce öğretmenin onayı).
- **Oyunlar klasörü için sonuç kaydı gerekmez** (öğretmenin kararı); rapor motoru eklenmeyebilir.
- **Oyunlar bölümüne defter notu ve değerlendirme (test) yapılmaz, önerilmez, eksik sayılmaz** (öğretmenin kararı).
  Oyunlar yalnız oyundur; `Oyunlar/DefterNotlari/` klasörü açılmaz.
- **"Oyun" tanımı (öğretmenin kararı, 2026-11-23):** Oyunlar bölümü öğrencinin **eğlenmesi için açılan alandır**; ölçü
  `carpmakahramanlari`, `carpmaordekvurma`, `toplamaoyun`. Bir oyunda:
  1. Ekran **canlı ve hareketlidir** (Canvas/animasyon); öğrenci bir şeyi **yönetir**: gemi sürer, nişan alır, koşar, zıplar.
  2. Cevap bir şık düğmesi değil, oyun dünyasındaki **bir nesnedir**: vurulur, yakalanır, içinden geçilir, toplanır.
  3. İşlem **kısa ve hızlıdır** (kafadan 2–3 saniye: çarpım tablosu, toplama, ×10/100/1000 gibi). Uzun sözel problem,
     tablo okuma, ipucu çantası, adım adım çözüm, açıklama ekranı **yoktur**.
  4. **Can, skor, kombo, hızlanma, rekor** vardır; kaybedince tek tıkla "Tekrar oyna". Zorluk seçimi (kolay/orta/zor),
     birden çok mod/dünya olabilir.
  5. **Yazı azdır:** kural bir iki cümle, oyun bir tıkla başlar; kazanım kodu, öğretmen paneli, ders havası yoktur.
  Soru + şık + puan düzeni (tema giydirilse bile) oyun değildir; o bir etkinliktir ve ders klasörüne gider
  (ör. reddedilen "Kısa Yol Kervanı", 2026-11-23). Yeni oyunda önce mekaniği bir cümleyle öğretmene söyle, onay al.
- Seviye kuralı: ilk denemede doğru ≥%85 ve ipucu ≤%25 → Ustalaştı; ≥%60 → Gelişiyor; altı → Destek gerekli; <3 madde → Veri az; `tekrar` maddeleri seviyeye katılmaz.
- Madde bazlı mesaj (`4d:item-result`) motor tarafından gönderilir ama **portal bunu henüz dinlemiyor ve kaydetmiyor**
  (2026-11-13 kontrolü). Portal yalnız Fen Besinler için ayrı bir mesajı (`4d:question-answer`) kaydeder. Madde bazlı
  kayıt ayrı bir geliştirmedir; öğretmene "soru bazlı sonuç raporda görünür" denmez.

## 6. Diğer çıktılar
- **Defter notu / çalışma kâğıdı / ev ödevi / ölçme / sunum:** `references/egitim-icerik-standartlari.md` bölüm 4–6'ya uy (A4, az mürekkep; cevap anahtarı ayrı; kazanım–soru eşleşme tablosu; slaytta tek kavram).
- Defter notu görselleri `<Ders>/DefterNotlari/` altına gider ve **tek listeye** (`defter-notlari.json`, site kökü; `{ders, dosya, ad, surum?}`)
  bir satır eklenir: listenin sonuna değil, **dersin içinde konusunun işleniş sırasına** (portal bu sırayla numaralar). Yeni nota `islenis`
  yazılmaz: portalda "Henüz sınıfta işlenmedi" görünür; işlenince öğretmen, panelindeki **📍 İşlenen konular** bölümünden işaretler. `materyaller.html` bu listeyi kendisi okur. Resim yenilenince `surum` değiştirilir (önbellek). Portal ve öğretmen raporu
  için portal dalında `node tools/katalog-esitle.mjs` çalıştırılır (portal gönderimi ayrıca onay ister).

### 6.0a Konu etkinlik sayfaları (öğretmenin isteği, 2026-11-21)
Defter notu yapılan **her konu için 2 sayfalık basılı etkinlik sayfası** + ayrı cevap anahtarı hazırlanır (Oyunlar hariç).
A4 verimli kullanılır: iki sütun, 11 pt gövde, sıkı satır arası, sayfa altında boşluk kalmaz (araç doluluk yüzdesini
yazar; hedef %85–100). Etkinlik çeşitli olur: boşluk doldurma, D/Y, eşleştirme, sınıflandırma, okuma parçası + sorular,
tablo, alt alta işlem, problem, kelime avı; zorluk kuralı (çok adımlı, hata bulma) geçerlidir. Araç ve konu dosyası biçimi:
`tools/etkinlik-sayfasi/OKU-BENI.md`. Çıktı `Baski/<Ders adı>/<Konu>/` (portala gitmez; konu dosyasına `konu:` yaz). Yeni defter notu
eklenince aynı konunun etkinlik dosyası da yazılır.
**Görselli tarz (öğretmenin kararı 2026-12-05):** yeni konular kendiliğinden görselli basılır: küçük yavru kurt maskotu
(dikkat çekmez; başlıkta ve hatırlatma kutusunda), ders ve görev simgeleri, sayfa altında "kolaydı / biraz zordu / zordu"
yüzleri, öğrenci bilgisi **yalnız 1. sayfada**. Tahta sürümünde simgeler var; ~~maskot yok~~ renkli maskot var (2026-12-12). Görseller kodla çizilir
(`tools/gorsel-kutuphane.mjs`); her sayfa için ChatGPT'ye gidilmez. Eski konu dosyalarında `gorsel: false` yazar, değiştirilmez.
Her yeni konuya en az bir **görsel soru türü** konur: `labirent` (doğru kutulardan çıkışa), `sifre` (doğru seçeneklerin
harfi gizli kelime), `resim` (doğruları boya, gizli resim çıksın). Biçim `tools/etkinlik-sayfasi/OKU-BENI.md`.

### 6.0b Tahta sürümü — HER etkinlik kâğıdı, ev ödevi VE değerlendirme için (öğretmenin kararı, 2026-11-30; değerlendirme 2026-12-02)
Basılı her etkinlik kâğıdı, sınıf içi çalışma kâğıdı, ev ödevi ve değerlendirme (sınav) **tahta sürümüyle birlikte** teslim
edilir: kâğıt dağıtılırken / sınav birlikte kontrol edilirken tahtada bölüm bölüm ilerlenir, cevaplar tek tek (ya da
dokunulanı) açılır. Teslimde ikisi birlikte söylenir.
- **Klasör düzeni (öğretmenin kararı, 2026-12-13; 12-02'deki `Baski/tahta/` düzeninin yerine):** konunun her şeyi
  bir arada: `Baski/<Ders adı>/<Konu>/<Başlık> (<tür>).html|pdf`, tahta sürümü `<Başlık> (<tür> - tahta).html`,
  cevap anahtarı `<Başlık> (<tür> - cevap anahtarı).pdf`, defter notu `defter notu/`, kâğıt resimleri `resim/`.
  Ders adları `Türkçe`, `Matematik`, `Fen Bilimleri`, `Sosyal Bilgiler`, `İnsan Hakları`, `Trafik Güvenliği`; tür
  `etkinlik` / `ödev` / `değerlendirme` / `ödev çözümü` / `çıkış kartı`. Günün sorusu: `Baski/Günün Sorusu/`; sınıf
  listesi `Baski/Ayarlar/sinif-listesi.json`. Yol kuralı `tools/baski-yolu.mjs`.
  **Konu klasörünün üstü sade (2026-12-13):** yalnız PDF'ler, tahta HTML'leri, `<Konu> (defter notu).png` ve portal
  etkinliğinin `(etkileşimli etkinlik).html` kopyası; HTML kaynakları ve tek resimler `kaynak/`, `resim/`, `defter notu/`
  alt klasörlerinde. İş bitince `node tools/baski-duzenle.mjs` (yeni portal etkinliği/defter notunun konusu
  `tools/baski-duzen.json`'a yazılır). Kes-yapıştırda defter notundan gelen resim `defter` (mm) ile defterdeki boyunda basılır.
- **Varsayılan yol:** kâğıdı `tools/etkinlik-sayfasi/<ad>.mjs` konu dosyasıyla yaz (ev ödevi de; 2 sayfa şartı ödevde
  yok), sonra `node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/<ad>.mjs`. Aynı dosyadan çıktığı için sıralar ve
  harfler kâğıtla aynıdır. Ev ödevinde konu dosyasına `tahtaTur: 'ödev'` yaz (dosya adı `baslik`tan; çakışırsa `tahtaAd`).
- **Kâğıt elle/Codex ile tek HTML olarak yapıldıysa** (çoğu değerlendirme böyle): soru ve cevaplar kâğıttan aynen
  `tools/tahta-sunum/<ad>.mjs` dosyasına yazılır (`tahtaTur: 'değerlendirme'`; orada kâğıt basılmaz), aynı araçla
  üretilir. Harita/şema bloğun `ustHtml`'ine SVG olarak konur (`ustYan: true` = şekil solda, soru sağda). Soru ve
  cevaplar kâğıtla birebir aynı olmalı (Claude ikisini karşılaştırır). Örnek: `sos-milli-mucadele-kahramanlari-degerlendirme.mjs`.
- **Çok adımlı matematik problemi ödevi:** ek olarak `Baski/Matematik/Toplama ve Çıkarma Problemleri/` içindeki "(ödev çözümü)" sunumu
  düzeninde (Anla → Planla/şerit şema → Çöz/alt alta işlem → Kontrol et + Dikkat) çözüm sunumu; veri `SORULAR` nesnesinde.
- **Yeni tahta stili (öğretmenin kararı, 2026-12-12; yalnız yeni içerik):** matematik işlemleri cevabı birden
  göstermez, defterde çözer gibi **bir basamak** ilerler → bölme/çarpma için `kareli` bloğu, problemde `verilen`,
  `istenen`, `islem` alanları (biçim `tools/etkinlik-sayfasi/OKU-BENI.md`). Tahtada renkli maskot alt balonda anlatır.
  Tahtada kendiliğinden gelen etkileşim: havuzdaki kartlar boşluğa/gruba **sürüklenir** (ya da dokun-seç-dokun; yanlış
  kart geri çevrilir), çoktan seçmelide yanlış seçeneğe dokununca kırmızı işaretlenir, ✏️ **kalem** ile ekrana çizilir,
  açılan cevap kart gibi döner. Bu yüzden kâğıtta kelime havuzlu `bosluk` ve `siniflandir` blokları tercih edilir.
- **Kâğıtta görsel (öğretmenin kararı, 2026-12-12):** etkinlik ve değerlendirme kâğıdına konuya ait resimleri **Codex
  çizer** (siyah-beyaz, minimalist); kâğıt görselsiz kalmaz.
- Araç sonunda "✓" görülmeden teslim edilmez; "kaydırma gerekir" uyarısı hata değildir. Tahtada öğrenci adı/şanslı
  numara yalnız `Baski/` altında (`Baski/Ayarlar/sinif-listesi.json`), depoya girmez.

### 6.0 Defter notu — YOL A: bütün sayfayı Codex çizer (öğretmenin kararı, 2026-12-12)
**Standart.** Örnek ve istem kalıbı: `Baski/ornekler/defter-notu-stili/yol-A/` (`codex-sayfa.png` = onaylanan örnek,
`istem-5-sayfa.txt` = sayfa istemi, `istem-5-kes.txt` = kes-yapıştır istemi, `kes-yapistir-5.html` = 4'lü A4 dizimi;
örnek resimler `ornek-zenginlik.png`, `ornek-resim-tarzi*.jpg`).
- **Not sayfası yalnız ekranda/tahtada** gösterilir; baskıya gitmez. **Baskıya yalnız kes-yapıştır görselleri** gider
  (kesme çizgili; sabit sayı yok, 2026-12-13: `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/<ad>.json` resmi okunur
  en küçük boyunun altına inmeden sayfaya en çok sığdırır; tek resimli ya da karışık boylu sayfa olabilir). Öğrenci yazıyı, basit tablo/grafik/haritayı kendisi deftere yazar-çizer.
  Dosyalar `Baski/<Ders adı>/<Konu>/defter notu/` (sayfa.png, kes-*.png, istemler); kes PDF'i konu klasöründe.
- Tarz: çizgili/kareli defter sayfası, Patrick Hand benzeri yuvarlak çocuk yazısı, mürekkep + suluboya manzaralı
  resimler, renkli kavram haritası, vurgu boyaları; dolu ama öğrencinin yazacağı kadar kısa.
1. Claude konunun sayfa metnini (başlık, tanım, kavram haritası etiketleri, maddeler, "Sıra sende") `istem-5-sayfa.txt`
   kalıbıyla yazar; okul/öğretmen/öğrenci adı geçmez.
2. Codex arka planda çizer (öğretmenin ChatGPT Plus hesabı, görüntü üretimi açık); istem `-i`'den ÖNCE gelir:
   `codex exec "<istem>" --skip-git-repo-check -C <klasör> --sandbox workspace-write -i <örnek1> <örnek2>`
   (PowerShell `run_in_background`). Çıktıyı istenen dosyaya kaydettir.
3. Claude yazıyı **harf harf** denetler (Türkçe karakter, sayılar, hesap). Hata varsa düzeltme istemiyle Codex yeniden
   çizer; yazı hatalı sayfa kullanılmaz.
4. Kes-yapıştır: `istem-5-kes.txt` kalıbıyla aynı resimler beyaz zeminde ayrı ayrı çizdirilir, A4'e dizilir (genelde 4'lü; yazısı küçük kalacak ayrıntılı resimde 2'li, tam genişlik)
   (kalıp: `Baski/Turkce/defter-notu/karsilastirma-cumleleri/kes-yapistir.html`), Edge headless ile PDF basılır. Kes-yapıştırda maskot yok.
5. Görseller öğretmene gösterilir; onaysız baskıya/portala gitmez. Portal PNG'si ve `defter-notlari.json` adımı aşağıdaki
   gibidir (4. adım).

---

### 6.0-D2D (bırakıldı, 2026-12-12) Defter notu — D2D TARZI (öğretmenin kararı, 2026-12-10)
Yalnız bu yolla üretilmiş eski notların yenilenmesi için tutulur.

**D2D iş akışı — 4 adım:**

1. **Görsel istemleri yaz (SinirsizFoto için):** Her illüstrasyon için İngilizce prompt yaz.
   Temel tarz: `"Children's primary school textbook illustration of [konu]. Bold ink outlines, soft light pastel watercolor
   washes, bright uncluttered composition, strong contrast so shapes remain sharp when photocopied in black and white."`
   Çıktı: `B:\GitHub Programlar\SinirsizFoto\outputs\<tarih>_<konu>/image.png`
   → `Baski/<Ders>/defter-gorseller/<konu>/` altına kopyalanır, HTML `gorseller/<ad>.jpg` şeklinde referans verir.

2. **HTML dosyasını oluştur:** `tools/defter-notu-d2d/sablon.html` şablonunu temel al.
   - CSS: `tools/defter-notu-d2d/taslak.css` (basılan dosyayla aynı klasöre kopyalanır)
   - Tarz: `class="sheet akis"` (mavi, Adım Adım) — varsayılan. `sade` (yeşil) veya `atolye` (mor) opsiyonel.
   - Defter sayfası `id="defter"`, kes-yapıştır sayfası `class="cut"` alır.
   - Görselli kavramlar: `.terrain` ızgarası (genelde 3 sütun), her öğe `.piece.pasted` görselli kart.
   - Diyagram gerekiyorsa: `.profileBox` içinde SVG (elle çizilir, `viewBox="0 0 690 125"`).
   - Karşılaştırma: `.concept` iki sütun div.
   - Tanım kutusu: `<aside class="note">`, hatırlatıcı: `<aside class="note cloud mt">`.
   - Öğrenci yanıt alanı: `<div class="responseRules">`.
   - Her kes-yapıştır kartı 54 × 35 mm; geniş kart (diyagram) 178 × 28 mm.
   - Çıktı: `Baski/<Ders>/<konu>-defter-notu.html` (taslak.css de aynı klasörde).

3. **PDF bas:** Edge headless ile yazdır.
   ```powershell
   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu `
     --print-to-pdf="Baski\<Ders>\<konu>-defter-notu.pdf" `
     --print-to-pdf-no-header "Baski\<Ders>\<konu>-defter-notu.html"
   ```
   Kes-yapıştır ayrı PDF: `<konu>-kes-yapistir.pdf`.

4. **Portal için PNG:** Birinci sayfa ekran görüntüsü → 1240 × 1754 px → `<Ders>/DefterNotlari/<konu>.png`.
   `defter-notlari.json`'a satır eklenir.

**Kural:** Görsel promptta okul/öğrenci/öğretmen adı geçmez.

---

### 6.0-eski Defter notu + kes-yapıştır görselleri — SKETCHnote YOLU (yalnız önceki notlar için; öğretmenin kararı, 2026-11-13)
Defter notu kodla üretilir (`Sketchnote.defterNotu`, bkz. 4.3); her not iki çıktı verir:
1. **Not sayfası** (renkli, A4, spiral defter görünümü; portala gider). Zemin: matematik ve fen **kareli**, diğer dersler
   **çizgili** (araç dosya adının başından — `mat-`/`fen-` — kendisi seçer; notta `zemin: 'kareli' | 'cizgili'` yazılırsa o geçer).
   Yazı tipi **Patrick Hand** (yuvarlak, dik çocuk yazısı; öğretmenin kararı 2026-12-06; kavram haritası Kalam'da kalır). Ara başlık hapları, renkli madde imleri,
   `**anahtar kelime**` kırmızı-kalın. Not için gereken görseller (genelde **2**) ilgili yazının yanında
   **"✂ Görsel N — buraya yapıştır"** kesik çizgili kutuyla gösterilir; öğrenci yeri buradan görür.
2. **Kes-yapıştır sayfaları** (A4, çıktı alınır, portala gitmez): görseller ikişerli gruplanır (1+2, 3+4 …); her grup
   bir A4: 2 sütun × 4 satır, her satır bir öğrencinin takımı (**1 sayfa = 4 öğrenci**); tek kalan görselde 8 öğrenci. Varsayılan siyah-beyaz,
   boyanabilir (`--renkli` ile renkli). Görseller iki sayfada da aynı boyuttadır: **8,5 × 6 cm** (deftere sığar),
   köşede görsel numarası, çevresinde kesme çizgisi.
- **Kapsam ve seviye (öğretmenin geri bildirimi, 2026-11-13):** konu bütün alt konularıyla ve 4. sınıf düzeyinde
  işlenir (örn. çarpma: anlam/terimler, eldeli, iki basamaklıyla, 10-100-1000 ve katları, 5-25-50, üç sayı, tahmin,
  problem). Not **1–3 sayfa** olabilir; araç sığmayanı sonraki sayfaya taşır, "1 / 3" diye numaralar. Konuları ve alt
  konuları Claude tahmin etmez, **öğretmene sorar** (alt konu önerip onay alır).
- **Görseller:** konuya göre ikişer ikişer, ilgili bölümün sonunda yan yana (`gorseller: [1, 2]`); kes-yapıştırda da
  aynı ikililer bir A4 olur. Görselde olan bilgi yazıda tekrarlanmaz. Şema/işlem/tablo kodla çizilir; nesne/sahne
  gösteren görseller (ör. Fen) kodla basit kalır → ChatGPT ile olgun tarzda çizdirilir (öğretmenin bilgisayarında,
  Claude in Chrome; 4.2). Her görsel "kavram haritası" biçiminde olmaz.
- **Gereksiz görsel yok (öğretmenin kuralı, 2026-11-14):** öğrencinin deftere kendisinin kolayca yazabileceği ya da
  çizebileceği basit şeyler (örnek cümle listesi, olumlu→olumsuz tablosu, soru sözcükleri kümesi gibi kısa metin/şema)
  kes-yapıştır görseli yapılmaz; bunlar notta madde olarak kalır. Görsel yalnız öğrencinin kendi çizemeyeceği sahne,
  nesne, harita/kroki ya da karmaşık şema için kullanılır.
- **ChatGPT görseli = resim yuvası:** `{ ad, resim: 'Baski/<Ders>/resimler/<ad>.png', istem: '…', etiketler: [{ x, y, t }] }`.
  İstem yazısız illüstrasyon ister (yatay 3:2; gerekirse "iki eşit panel"); Türkçe etiketleri kod resmin üstüne yazar.
  Resim yokken yer tutucu basılır (düzen görülür); dosya gelince aynı komut resmi gömer, kes-yapıştırda gri tonlu basar.
  İstemleri listelemek: `node tools/sketchnote-yap.mjs <not>.js --istemler`. Akış: Claude istemleri Chrome'da ChatGPT'ye
  verir → Claude tam boyutlu resmi indirir (4.2 adım 4) → `İndirilenler`'den `Baski/<Ders>/resimler/`'e o adla kopyalar →
  notu yeniden basar. (Bulut oturumu tarayıcıya erişemez; bu adım öğretmenin bilgisayarında yapılır.)
- **Sayfa tarzı (öğretmenin kararı, 2026-12-06; yalnız yeni notlar, basılmış notlar yeniden basılmaz):** dalgalı kenarlı
  kırmızı başlık kutusu (yanında yıldız/kalp), kabataslak (el çizimi, hafif dalgalı) kutular, boyanmamış hatırlatıcı
  bulutlar (rengi öğrenci seçer), tahtadan okunacak büyüklükte yazı, yıldız madde imleri. Tablolar ve kavram haritaları
  **"…defterine çiz"** etiketiyle verilir; öğrenci kendisi çizer (kes-yapıştır görseli yapılmaz). Konu daha çok örnekle,
  ayrıntılı işlenir (çözümlü örnek, örnek durum/fıkra kutusu, "Sıra sende", "Hatayı bul"). Örnek: `tools/sketchnote/test/ornekler/yeni-tarz.js`.
- Not dosyası: `tools/sketchnote/notlar/<ders>-<konu>.js` (tam örnek: `mat-carpma`). Bloklar: `konu` (alt konu
  başlığı), `ara`, `tanim` (mavi dalgalı tanım kutusu), `madde`, `adim` (numaralı), `ornek`, `dikkat` (Dikkat! bulutu),
  `hatirlatici` (bulut; `baslik`, `simge: 'yildiz'|'unlem'`), `kutu` (örnek metin/problem; `baslik`, `renk`),
  `tablo` (+ `satirlar`), `harita` (örümcek kavram haritası, + `kollar` 2–6), `agac` (+ `dallar` 1–4, `{ t, alt }`),
  `bolme` (uzun bölme, adımları kendisi hesaplar; `bos: true` öğrenci çözer), `iki` (iki sütun: `[[sol], [sağ]]`, sağda
  `{ gorsel: N }` olabilir), `gorsel` (sağda görsel, solda maddeler), `gorseller` (yan yana),
  `sayfa` (zorunlu sayfa sonu); `birlikte: true` bir bloğu sonrakiyle aynı sayfada tutar. Notta `ders: 'Matematik'` sağ üstte görünür. Alt alta işlem
  görseli için `Sketchnote.dikey(...)` (basamaklar hizalı, elde, soluk sıfır). Görsel çizimi 510 × 360 birimlik alanda; `S.r(renk)` / `S.m(renk)` siyah-beyazda
  dolguyu kaldırır / yazıyı siyah yapar (ayrıntı `tools/sketchnote/defter.js` başı).
- Basmak: `node tools/sketchnote-yap.mjs tools/sketchnote/notlar/<ad>.js --png <Ders>/DefterNotlari/<ad>.png
  --pdf Baski/<Ders>/<ad>-defter-notu.pdf --kes Baski/<Ders>/<ad>-kes-yapistir.pdf [--renkli]`.
  Çok sayfalı notta PNG'ler `<ad>-1.png, <ad>-2.png …` olur. "Yazı sığmıyor" uyarısında metin kısaltılır.
- Görseller bilgi taşır (tablo, şema, işlem, yön gülü…); süs değildir. İçerik ve her işlem Claude tarafından doğrulanır;
  kazanım kodu sayfaya yazılmaz, not dosyasının başına "doğrulanmalı" diye not edilir.
- Sahne/illüstrasyon gereken notlarda aşağıdaki ChatGPT yolu (6.1) kullanılabilir.

### 6.1 Defter notu tasarımı — İKİ PARÇA, ChatGPT yolu (öğretmenin kuralı, 2026-11-12)
Örnekler: `Baski/ornekler/defter-notu-stili/` (yalnız bu bilgisayarda; başka öğretmenin işi, depoya/yayına konmaz,
filigranı ve metni kopyalanmaz — yalnız düzen ve tarz örneğidir). Her defter notu iki parçadan oluşur:
1. **Not sayfası (renkli, A4 dikey, portala gider):** spiral telli defter sayfası (çizgili ya da kareli zemin, solda kırmızı
   kenar çizgisi); üstte renkli balon/şerit içinde büyük kırmızı başlık; tanım cümlesi kırmızı madde imiyle, anahtar kelime
   kırmızı-kalın; pembe hap etiketli ara başlıklar ("… Özellikleri:", "Örnekler:"); maddeler mavi yazı; altta kesik pembe
   çerçeveli **örnek ızgarası** (genelde 2×3 kart: başlık hapı + sevimli renkli çizim + "Anlamı:"/"Cümle:" ya da konuya
   uygun etiketler) veya kocaman renkli bir özet sahnesi (konuşma balonlu çocuklar, simge kartları).
   **Yazı tipi:** çocuk el yazısına benzeyen, yuvarlak, dik, bitişik olmayan, çok okunaklı okul yazısı; başlıklar kalın
   ve büyük. Renkler: başlık kırmızı, metin lacivert/mavi, etiketler sarı-yeşil-pembe pastel haplar.
2. **Yapıştırmalık sayfa (A4, çıktı alınır, deftere yapıştırılır; portala gitmez):** not sayfasının görsel bölümü
   (örnek ızgarası ya da özet sahnesi) **yarım A4 yatay** olarak çizilir ve A4'e **alt alta 2 kopya** yerleşir, araya
   makas simgeli kesik çizgi. Varsayılan **siyah-beyaz boyama** sürümü (aynı çizim, yalnız kalın dış çizgi, içi beyaz;
   yazılar aynen); istenirse renkli sürüm de. Yarım sayfa resmi Claude A4'e 2'li dizer:
   `node tools/gorsel-uret.mjs --ikili Baski/<Ders>/<ad>-yarim.png` (çıktı: `<ad>-ikili.pdf`).
- Üretim: ChatGPT (Chrome). Önce not sayfası; **aynı sohbette** "görsel bölümünü yarım A4 yatay, siyah-beyaz boyama
  olarak yeniden çiz" denir ki çizimler birebir aynı kalsın. Stil için `Baski/ornekler/defter-notu-stili/01-deyimler-not.jpg`
  istemle birlikte yüklenebilir ("yalnız düzen ve tarz örneği; yazı, filigran ve kişi kopyalanmaz").
- Filigran, kullanıcı adı, sosyal medya etiketi, logo **eklenmez**. Gerçek kurum logosu (Yeşilay vb.) çizdirilmez; adı yazıyla geçer.
- Hazır istem: `Baski/istemler/defter-notu-iki-parca.md`. Eski tek sayfalık defter notu tarzı (`defter-notlari-10-hafta.md`)
  bu kuraldan önce yapıldı; yeni notlar bu kurala göre yapılır.
- **Çıktı alınacak materyal (ev ödevi, sınıf içi etkinlik kâğıdı, çalışma kâğıdı, ölçme kâğıdı) siteye/portala gönderilmez
  ve gönderilsin mi diye sorulmaz** (öğretmenin kararı: PDF'i basıp dağıtıyor). Öğretmen açıkça isterse gönderilir.
  Bu dosyalar ders klasörüne değil `Baski/<Ders>/` klasörüne konur (yalnızca bu bilgisayarda; `.git/info/exclude` ile
  GitHub'a gitmez). Teslim: HTML + Edge ile basılmış A4 PDF yan yana; cevap anahtarı ayrı PDF.
  Defter notu bu kuralın dışındadır (portala gider).

## 7. Çalışma akışı ve dosyanın yeri
1. Kazanımı 2–3 satırda özetle, türü ve mekaniği bir cümleyle gerekçelendir, kazanım planını yaz.
2. Etkinliği `assets/oyun-iskeleti.html` kalıbından başlat (karıştırma, ipucu, ikinci şans, çözüm, rapor çağrıları hazır), içeriği `OYUN` nesnesine yaz, motoru `birlestir.py` ile göm.
   Kalıpta görsel donanım hazırdır: `OYUN.tema` (renkler, hikâye, karakter adı, ödül simgesi), `sahneSVG()` başlık çizimi,
   `karakterSVG()` rehber karakter (mutlu/düşün/üzgün), her maddede `gorsel` (`bloklar`, `sayiDogrusu`, `emoji`, `svg`),
   konfeti, ses, yol haritası, rozetli bitiş ekranı. **Tema, sahne ve karakter her etkinlikte konuya göre değiştirilir**
   (örnekteki "Hazine Adası/baykuş" her etkinliğe kopyalanmaz); konuya özgü yeni görsel türü gerekiyorsa `CIZ` içine eklenir.
3. Kontrol: `python -I scripts/html_kontrol.py dosya.html` + sayısal cevapları kodla doğrula + tarayıcıda (Edge headless olur) en az iki profille oyna (hepsi doğru / yanılgılı). Sınanmayan şeyi "çalışıyor" deme.
4. Dosya adı: ASCII, küçük harf, boşluksuz (ör. `cumhuriyet.html`). Dosyayı depoda (`C:\Users\ismai\Projeler\4.SINIF`, **main** dalı) ilgili ders klasörüne koy: `Turkce`, `Matematik`, `Fen`, `Sosyal`, `Insanhaklari`, `Trafik`, `Oyunlar`.
5. GitHub'a göndermeden önce öğretmene ne yayınlanacağını söyle ve onay al. Gönderince GitHub `icerik-katalogu.json`'a kendisi ekler; 2–3 dk sonra portalda "YENİ" etiketiyle görünür.
6. Teslim mesajı kısa (büyük işte dürüst teslim raporu: sınanan / yalnızca kodla bakılan / eksik-riskli / kazanım eşleşmesi).

## 8. Teslim öncesi kontrol listesi
- [ ] Her soru kazanıma/kaynağa bağlı; kazanım kodu programdan veya "doğrulanmalı"
- [ ] Çeldiriciler etiketli gerçek yanılgı; çift doğru, eş anlamlı seçenek, cevap sızıntısı yok
- [ ] Seçenekler karışıyor; doğru cevap konumu/uzunluğu dengeli
- [ ] İpucu → ikinci şans → çözüm akışı çalışıyor; `why` her maddede
- [ ] Dokunma, fare, klavye ayrı ayrı denendi; telefon ve tahta görünümünde taşma yok
- [ ] İnternetsiz açılıyor; `localStorage` kapalıyken çalışıyor
- [ ] (Oyunlar hariç her etkinlik) `oyunId` gerçek kimlik; oyun sonunda tek `4d:activity-finished` mesajı gidiyor;
      görev geçilince/yarıda "bitir" denince de gidiyor; aynı gün takibe alındı; `node tools/sonuc-takip-kontrol.mjs` temiz
- [ ] Cevap defteri: rapor motoru v3 gömülü; madde kimlikleri sabit; `RaporMotoru.onKayitli` ile kayıtlı maddeler kilitli/atlanıyor
      (MIMARI.md "Cevap defteri"); takip listesinde `tur` ve `soruSayisi` var
- [ ] Bilgi görselle taşınıyor (4.1): konu gerektirdiği yerde tablo/infografik/şema/zaman çizelgesi/sembol var; düz metin + soru dizisi değil (değerlendirmeler dahil)
- [ ] Görsel zenginlik (4.1): tema + rehber karakter + her soruda görsel + kutlama efekti + ödül/ilerleme + ses düğmesi var; ekran görüntüleri alındı
- [ ] Kalıp değil, macera (4.1a): hikâye + kahraman, 3–4 adlı bölüm ve her birinde başka oyun türü, yuvarlak yazı + sıcak renk,
      sonda sertifika; makine izi açıklama ve başka etkinlikten artık kod yok; sevilen İnsan Hakları örneklerinin yanında sönük değil
- [ ] Türkçe karakter ve yazım doğru; süre hedefe uygun; final bölümü kısa
- [ ] Sınanmayan/kurulmayan özellik için iddia yok

## 9. Dış yapay zekâdan gelen iş (öğretmenin kararı, 2026-11-16)
Kota bitince öğretmen işi `Promptlar/*.txt` ile ChatGPT/Gemini'ye yaptırır (kullanım: `Promptlar/00-OKU-BENI.txt`) ve
dosyayı + "teslim kartı"nı getirir. Bu skill'deki bir kural değişirse ilgili prompt dosyası da güncellenir.
Getirilen iş **güvenilmeyen taslaktır**; sıfırdan üretme, ama şunları yapmadan yayınlama:
1. `python -I scripts/html_kontrol.py <dosya>`; dış bağlantı, `alert/confirm/prompt`, ağ isteği, ad/kod sorusu ve
   yarım bırakılmış ("devamı…", TODO) bölüm ara. Bütün cevapları yeniden doğrula; kazanım kodunu yıllık plandan kontrol et.
2. Tarayıcıda iki profille oyna (hepsi doğru / yanılgılı); takipli işte tek `4d:activity-finished` mesajını ve
   `correct + wrong = total`, `firstTry ≤ correct`, `attemptId` (12–80, harf/rakam/_/-) kurallarını sına.
   Dış işler rapor motorunu gömmez, mesajı kendisi gönderir; çalışıyorsa motoru sonradan gömmek şart değildir.
3. `pedagojik-denetci` ajanına baktır; dosya adını/klasörünü bölüm 7'ye göre düzelt; takip için `4d-etkinlik-takibe-al`.
4. `04`/`05` çıktıları (`tools/sketchnote/notlar/*.js`): `gorselTarifleri` aracın tanımadığı bir taslak alanıdır →
   her tarifi `gorseller` içinde kod çizimine ya da resim yuvasına çevir, alanı sil, sonra bas (6.0).
5. Baskı işleri (`06`, `07`) `Baski/<Ders>/`'e; A4 taşmasını Edge ile PDF basarak kontrol et.
