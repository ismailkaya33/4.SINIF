# Etkileşimli etkinlik ve değerlendirme (bölüm 2, 4, 4.1, 4.1a, 5)
> `SKILL.md`'den 2026-12-26'da ayrıldı (kota tasarrufu: her işte yalnız gereken dosya okunur). Bölüm numaraları aynı kaldı.
> `references/`, `scripts/` ve `assets/` yolları skill klasörüne (`.claude/skills/4d-icerik-uret/`) göredir.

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

## 5. Öğretmene sonuç (portal bağlantısı)
Öğrenciler 6 haneli kodla portala girer; etkinlik portalın içinde açılınca sonuç öğretmen paneline kendiliğinden gider. **EKR1 kodu, öğrencinin kod kopyalaması ve ayrı öğretmen paneli YOKTUR.**
- **Yeni etkinlik `node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs` ile kurulur** (rapor motoru v3 + cevap defteri
  `tools/sonuc-defteri.js` + soru kutusu gömülü gelir; her cevap `4d:answer` ile anında kaydedilir ve kilitlenir, sonda tek
  `4d:activity-finished`). Ayrıntı `MIMARI.md`. Aşağıdaki v2 çağrıları yalnız eski etkinliklerde görülür:
- Oyun başında `RaporMotoru.init({oyunId, oyunAdi, kazanimlar})`, her maddeden sonra `RaporMotoru.kaydet({kazanim, madde, yanilgi, ilkDenemeDogru, deneme, ipucu, cozumGoruldu, sureMs, tekrar})`, sonda `RaporMotoru.ekranCiz(el)` (öğrenciye "Kazanım Karnem" + sonucu portala gönderir; oyun başına bir kez).
- `oyunId` = portal kayıt listesindeki kimlik (ör. `tur-ikilemeler`). Yeni kimlik için `4d-etkinlik-takibe-al` skill'ine göre `portal/etkinlik-kayitlari.json` dosyasına eklenir (portal dalı; canlıya çıkmadan önce öğretmenin onayı).
- Seviye kuralı: ilk denemede doğru ≥%85 ve ipucu ≤%25 → Ustalaştı; ≥%60 → Gelişiyor; altı → Destek gerekli; <3 madde → Veri az; `tekrar` maddeleri seviyeye katılmaz.
- Madde bazlı mesaj (`4d:item-result`) motor tarafından gönderilir ama **portal bunu henüz dinlemiyor ve kaydetmiyor**
  (2026-11-13 kontrolü). Portal yalnız Fen Besinler için ayrı bir mesajı (`4d:question-answer`) kaydeder. Madde bazlı
  kayıt ayrı bir geliştirmedir; öğretmene "soru bazlı sonuç raporda görünür" denmez.
