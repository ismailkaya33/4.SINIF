# Codex brifi — 15. hafta portal etkinlikleri (2026-12-19)

28 Aralık–1 Ocak haftası için üç yeni portal etkinliği. **Ortak düzen** (öğretmenin kararı 2026-12-12): HTML'i elle yazma;
her etkinlik için yalnız veri dosyası `tools/etkinlik/<ad>.mjs` yaz, sayfayı `node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs`
kursun. Biçim: `tools/etkinlik/OKU-BENI.md`, tam örnek `tools/etkinlik/mat-bolme-ornek.mjs`, Türkçe örnek
`tools/etkinlik/tr-karsilastirma-cumleleri.mjs`. Görünüş ve akış ölçüsü: `Insanhaklari/insanolmasorumlulugu.html`,
`Insanhaklari/farkliyasamlar.html` (öğrencilerin sevdiği etkinlikler).

## Değişmez kurallar
- Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `tools/etkinlik-yap.mjs`, `tools/sonuc-defteri.js`, `tools/soru-kutusu.js`.
  Commit/push yok.
- Her etkinlik **16 soru, 4 istasyon × 4 soru**, istasyon adları konuya göre. En az **5 farklı soru türü**; yalnız seçmeli olmaz.
- Soru kimlikleri `b1`…`b16`, sabit. Her soruda `ozet`, `ipucu` (cevabı ele vermez, her soruda farklı), `aciklama` (öğretmen gibi konuşur).
- **Sorular kolay olmasın** (öğretmenin kararı): istasyonların en az ikisinde hata bulma, tersine düşünme, iki adımlı
  karar ("hangisi yanlış ve neden") olsun. Aynı cümle/olay iki soruda kullanılmaz.
- Hikâye ve kahraman: adı olan bir ya da iki çocuk kahraman ve çözülecek bir dert; sorular hikâyenin içinden doğar.
- Çeldiriciler gerçek yanılgı, doğru şıkla **eşit uzunlukta**; doğru şık hep en uzun olmaz. Saçma şık yok.
- 10 yaş dili: kısa cümle, bilinen kelime. Okul, öğretmen ve gerçek öğrenci adı yok. Atatürk'e söz atfı yok, korkutucu öğe yok.
- Resimler veri dosyasında satır içi SVG (siyah çizgi + az renk). Dış resim, font, kütüphane yok. Dosya < 500 KB.
- `kazanim` alanına yalnız aşağıda verilen kodu yaz; vermediğim yerde boş bırak.

## 1. Trafik — Trafikle İlgili Meslekler ve Kurumlar
- Dosya `tools/etkinlik/trafik-meslek-kurum.mjs` → `id:'trafik-meslek-kurum'`, `ders:'Trafik'`, `dersAd:'Trafik Güvenliği'`,
  `hedef:'Trafik/trafikmeslekleri.html'`, ad önerisi "Trafik Kahramanları: Meslekler ve Kurumlar".
- Kazanım: `TG.4.1.9` Trafikle ilgili meslekleri ve kurumları araştırır.
- İçerik: trafik polisi, jandarma trafik, sürücü (otobüs, servis, taksi), yol yapım işçisi, trafik işaretlerini yapan/bakan
  belediye ekipleri, ambulans görevlisi, itfaiye, sürücü kursu eğitmeni, makinist/pilot (ulaşım çeşitliliği için en çok bir
  soru). Kurumlar: Emniyet Genel Müdürlüğü Trafik birimi, Jandarma, belediye, Karayolları Genel Müdürlüğü, 112 Acil Çağrı.
  Kurum adı geçen her bilgiyi doğru ve kesin olandan seç; emin olmadığın bilgiyi koyma.
- Önerilen akış: "Kim ne iş yapar?" (eşleştir/grupla) → "Hangi kuruma başvururuz?" (senaryo + seçmeli) → "Görev yerinde"
  (resimde işaretle, kavşak/yol çalışması sahnesi) → "Araştırma defteri" (yanlış bilgiyi bul, sırala: kaza anında ne yapılır).
- 112 dışında telefon numarası yazma. Kaza sahnesi yaralı/kan göstermesin.
- Mevcut `Trafik/gecisustunlugu.html` ile soru tekrarı olmasın (geçiş üstünlüğü orada işlendi; burada meslek ve kurum).

## 2. İnsan Hakları — Farklılıklarımıza Saygı
- Dosya `tools/etkinlik/insan-hak-farklilik-saygi.mjs` → `id:'insan-hak-farklilik-saygi'`, `ders:'Insanhaklari'`,
  `dersAd:'İnsan Hakları, Yurttaşlık ve Demokrasi'`, `hedef:'Insanhaklari/farkliliklarasaygi.html'`,
  ad önerisi "Renk Renk Sınıfımız: Farklılıklara Saygı".
- Kazanım: `Y.4.3.1` İnsanların farklılıklarına saygı gösterir.
- İçerik: görünüş, ilgi alanı, yetenek, dil/şive, yaşadığı yer, engellilik, yaş farkları; saygılı ve saygısız davranışı
  ayırt etme; dışlama, alay, lakap takma durumlarında ne yapılır; farklılığın zenginlik olması. Din, etnik köken ve siyasi
  konulara girme; engelli kişiyi acınacak biri gibi gösterme.
- Önerilen akış: "Farklıyız" (grupla: farklılık türleri) → "Senaryo Dedektifi" (saygılı/saygısız, gerekçeli seçim) →
  "Ne yapardın?" (sırala: arkadaşı alay edilen birine yardım adımları) → "Saygı Köprüsü" (hatalı cümleyi düzelt, D/Y).
- Mevcut `Insanhaklari/saygiyolu.html` (Y.4.2.6) ve `farkliyasamlar.html` ile soru tekrarı olmasın.
- Sonda puansız bir yansıtma sorusu olabilir; sonuç ekranı "Sonucun öğretmenine gönderildi" yazısını korur.

## 3. Türkçe — Karşılaştırma, Benzetme ve Örneklendirme
- Dosya `tools/etkinlik/tr-benzetme-orneklendirme.mjs` → `id:'tr-benzetme-orneklendirme'`, `ders:'Turkce'`, `dersAd:'Türkçe'`,
  `hedef:'Turkce/benzetmeorneklendirme.html'`, ad önerisi "Anlatım Ustaları: Karşılaştır, Benzet, Örnek Ver".
- Kazanım kodu **doğrulanmalı** → `kazanim` alanını boş bırak (karşılaştırma etkinliğindeki gibi dosyanın başına yorum yaz).
- Kaynak kitap sırası: Türkçe Avcı 107–112 "Karşılaştırma, Benzetme ve Örneklendirme" (bir önceki konu "Karşılaştırma
  Cümlesi" `tr-karsilastirma-cumleleri.mjs`; daha/en/kadar oradan tekrar edilmez, yalnız bir ısınma sorusu).
- Ayırt ettirilecek üç anlatım yolu:
  - **Karşılaştırma:** iki varlığın benzer ve farklı yönlerini anlatır ("Köy, şehirden daha sessizdir.").
  - **Benzetme:** bir varlığı bir yönden daha güçlü olan başka bir varlığa benzetir; çoğunlukla `gibi`, `sanki`, `kadar`
    ("Kızın yanakları elma gibi kırmızıydı."). Benzeyen, kendisine benzetilen, benzetme yönü.
  - **Örneklendirme:** bir düşünceyi açıklamak için örnek verir; `örneğin`, `mesela`, `söz gelimi`, `gibi` ("Bazı hayvanlar
    kış uykusuna yatar. Örneğin ayılar…").
- Zor kısım: "gibi" hem benzetmede hem örneklendirmede ("elma, armut gibi meyveler") geçer → en az iki soru bu ayrımı ister.
- Önerilen akış: "Üç Yol" (grupla: cümleyi üç sepete) → "Benzetme Atölyesi" (benzeyen/benzetilen/yön boşluk doldurma) →
  "Örnek Ver" (düşünceye uygun örneği eşleştir, ilgisiz örneği bul) → "Kısa Paragraf Dedektifi" (kısa özgün paragrafta
  hangi anlatım yolu var; hatalı benzetmeyi bul).
- Paragraflar özgün; ders kitabından aynen alıntı yok.

## Teslim (Claude denetler)
1. Her biri için `node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs` çıktısı ✓; oluşan HTML yolu ve boyutu.
2. `node tools/sonuc-takip-kontrol.mjs` sonucu (üç yeni dosya "takipte değil" diyebilir; takibi Claude yapar).
3. Her etkinlikten başlık, bir soru, doğru geri bildirim ve bitiş ekranının Edge headless görüntüsü
   `Baski/Kontrol/hafta15/` altına.
4. Değişen/yeni dosyaların listesi. Başka dosyaya dokunduysan nedenini yaz.
