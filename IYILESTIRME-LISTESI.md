# 4/D Portalı — İyileştirme Listesi ve Takip

Bu dosyayı takip ajanı her hafta günceller. Öğretmen de elle işaretleyebilir.
Durum: [ ] bekliyor · [~] sürüyor · [x] bitti · [!] öğretmen kararı bekliyor

Son tarama: 2027-01-01 (`git pull` güncel; `haftalik-hatirlatma`, `sonuc-takip-kontrol --hepsi` ve `icerik-denetle` çalıştırıldı: katalogda 153 kayıt, sonuç kodlu etkinlikler takipte ("kural tamam"), 81 TEST40 maddesi açık + 2 yarım; yeni bulgular A45–A46, A32 bitti; canlı site ve portal denenmedi).

Arşiv: `IYILESTIRME-ARSIV.md` (eski tarama notları, 3 Aralık eki, denenmiş TEST40 maddeleri, C-arşiv, 2026-12-19'a kadarki tamamlananlar ve ajan günlüğü). Yeni kayıtlar yine bu dosyaya yazılır.

## Öğretmen kararları (ajan bunlara uyar)
- 2027-01-01: **Etkinlik kâğıdının başına kavram haritası konmaz**; harita/şema yalnız gerekirse yapılır. **Ana fikir ve konu kâğıtları** iki sütunlu olur, her sorunun kendi orta zor paragrafı bulunur.
- 2026-12-26: **"Adım Adım Çizim — Tüm Etkinlikler" sayfası kaldırıldı** (içindeki konular kendi kartlarında zaten vardı, A40); ayrı dosyası olmayan **19 konu sırayla eklenecek**, ilki **Enerji Tasarrufu** (yayında). Konular tek tek `node tools/cizim-konusu-ayir.mjs <konu> --dosya <ad>` ile kaldırılan sayfanın yerel kaynağından çıkarılır (konu listesi `--liste`); **sıradaki konuyu öğretmen seçer**. Enerji Tasarrufu öğretmen görmeden yayına çıktı (paralel oturumun commit'ine karıştı); öğretmen **"kalsın"** dedi, gizlenmedi.
- 2026-12-26: **Kota düzeni.** (1) Opus 5.6'da sohbet 200 bin token'da kendiliğinden özetlenir (kullanıcı ayarı). (2) Yazısız resimde **önce Canva**; 2026-12-22 ve 12-12 kararlarındaki "Codex çizer" sözü yazısız resimler için geçersizdir, defter notu tam sayfası Codex'te kalır. (3) Üç zamanlanmış görev Sonnet 5.6 ile çalışır; cuma hatırlatması yalnız liste ve hazır cümle verir, üretim yeni sohbette yapılır. (4) `4d-icerik-uret` işe göre dosyalara bölündü: önce `SKILL.md`, sonra yalnız ilgili `references/` dosyası okunur.
- 2026-12-24: **Resim üretiminde yeni sıra ve görev paylaşımı.** Yazısız resim (kâğıt/soru görseli, kes-yapıştır, sahne-nesne) sırası: **1) Canva `generate-image`** (Claude'un içinden, tarayıcı yok, saniyeler sürer; 2026-12-24 denemesi temiz çıktı) → **2) Codex** (örnek resimle tarz tutturulacaksa) → **3) ChatGPT web** → **4) Gemini web**. **Hız için aynı anda:** Codex uzun HTML'i yazarken Claude resimleri Canva'dan ister. **Canva'ya yazı/el yazısı geçen sayfa verilmez** (defter notu tam sayfası Codex'te kalır; Codex yoksa öğretmene söylenir). Bu karar 2026-12-12'de bırakılan "yol B (Canva tasarım düzenleyici)" ile ilgisizdir; burada yalnız resim üretimi kullanılır. Canva resmi de yapay görsel sayılır: öğretmen onayı olmadan baskıya/portala gitmez. Kurallar `docs/yapay-zeka-is-bolumu.md` §5b, skill `4d-icerik-uret` 4.2 / 6.0a / 6.0.
- 2027-01-01: **Deneme-4 yenilendi ve 10 Ocak 2027 Pazar 16:00–21:00'e alındı** (öğretmenin kararı; 3. denemede öğrenciler çok zorlandı). 80 yeni soru, her derste 8 kolay / 9 orta / 3 zor; kaynak MEB çalışma kitapları (`meb-kaynak-kitap/`, depoya girmez), 12 resim Canva'dan. Aynı kitaplardan **etkinlik kâğıtlarında da** yararlanılır: konu özetleri `meb-kaynak-kitap/cikarilan/<ders>-harita.md`, sorular aynen kopyalanmaz.
- ~~2026-12-24: **Deneme-4 onaylandı:** 4 Ocak 2027 Pazartesi 16:00–21:00, kapsam yıllık planın **1–15. haftası**, biçim deneme-3 ile aynı (80 yazılı soru). İlk kez sorulacak konular: Matematik **bölme** (6–8 soru, kalanlı + 10/100/1000'e zihinden + tahmin + tersine düşünme), Fen **mıknatıslar** ve **maddeyi niteleyen temel özellikler**, Sosyal **doğal afetlere hazırlık**, Türkçe **gerçek/hayal ürünü ögeler + örneklendirme cümlesi**. Yeni resim çizdirilmez; deneme-3'ün 12 resmi farklı sorularla yeniden kullanılır. Brif `denemeler/deneme-4/BRIF.md`, Codex istemleri `denemeler/deneme-4/CODEX-ISTEM.md` (dört ders ayrı ayrı, her biri Claude denetiminden geçer). Ana sayfa ve portal bağlantısı sorular hazır olunca eklenir.~~
- 2026-12-22: **Basılı kâğıt tasarımı değişti** (etkinlik + ev ödevi + değerlendirme): gövde puntosu bir derece büyüdü (11 → 12 pt); ~~kâğıtlarda somutlaştırıcı görsel (kavram haritası `kavram`, akış şeması `sema`, sütun grafiği `grafik`, tablo, şekil) bol kullanılır;~~ (2027-01-01'de değişti: yalnız gerekirse) soru ve problemler kestirme değil **açıklayıcı** cümlelerle yazılır (ipucu vermeden); problem ve işlem blokları tek sütuna yayılır, çözüm alanı 34 mm ve çizgili. **Sayfa yine 2 A4 kalır, soru sayısı azalır** (öğretmen seçti). 2026-12-22 öncesi konu dosyalarında `tasarim: 1` yazar, eski kâğıt aynen korunur. İlk deneme 16. haftada: `mat-carpma-bolme-iliskisi`, `fen-miknatis-kullanim`. Ayrıca **her problem ve sorunun yanında soruyu somutlaştıran küçük resim** olur (siyah-beyaz PNG çizgi resim, Codex çizer, öğretmen onaylamadan baskıya gitmez; süs resmi konmaz). Kurallar `4d-icerik-uret` 6.0a ve `tools/etkinlik-sayfasi/OKU-BENI.md`. 16. haftanın 5 soru resmi Codex'e çizdirildi ve kâğıtlara kondu (istemler `Baski/_Kaynaklar/<Ders>/<Konu>/resim/istem-*.txt`, brif `docs/codex-brif-hafta16-soru-resimleri.md`); **öğretmen 2026-12-22'de beşini de onayladı.** Codex çağrısında istem komut satırı yerine stdin ile verilir, yoksa yalnız ilk satır gider. Soru resimlerinin beyaz kenarı basımda kendiliğinden kırpılır (`tools/resim-kirp.mjs`).
- 2026-12-22: **Türkçe'nin eski tip dört defter notu** (Gerçek ve Hayalî Ögeler, Kahramanları Karşılaştırma, Çıkarım Yapma, Başlık Bulma) öğretmenin isteğiyle Yol A tarzında yenilendi ve yayınlandı; dosya adları aynı kaldı.
- 2026-12-22: **15. hafta (28-31 Aralık, 1 Ocak tatil) kararları:** Fen'de yıllık plandan önce Maddeyi Niteleyen Özellikler'e (F.4.4.1.1, Avcı 43-46) geçilir; Türkçe Avcı 113-122'den devam eder. Fen Madde 1 ve 2 defter notları 22 Aralık'ta onaylandı ve yayınlandı. Bekleyen: kaynak kitap ödev listesi `Yerel/hafta15-odev/` içinde hazır, 14. haftanın ödevi bitince (25 Aralık akşamı veya hafta sonu) yayınlanır.
- 2026-12-27: **"Birlikte Okuduklarımız" bölümü (öğretmen):** sınıfça okunan her kitabın kendi kartı ve kartta kendi kapak resmi olur; evde ve sınıfta kullanılır; oyun sonuçları öğretmen paneline düşer.
- 2026-12-27: **Kitap oyunlarında karne düğmesi (öğretmen):** "Bitir / karnemi gör" soruların yarısı çözülmeden çıkmaz ve menünün en sonunda durur (kelime avı ve bulmacanın kendi "Bitir"i de o oyunun yarısında çıkar). Yarıya varmayan çocuğun cevapları yine soru soru kaydedilir, toplam sonuç satırı oluşmaz. Yalnız `Kitaplar/` için. Oyunlar telefon ve tablette rahat görünmeli.
- 2026-12-26: **15. hafta kaynak kitap listesi değişti (öğretmen):** Türkçe Avcı 107–112, Matematik 113–120, Fen 35–42 (kuvvet bitmedi), Sosyal 39–40 (41–42 sonraki haftaya). İşlenmeyen konuların ödev yaprakları ve 12. hafta sonu yaprağı verilmez. 22 Aralık kararındaki sayfaların yerine geçer.
- 2026-12-22: **Kes-yapıştır resimleri renkli** (öğretmen gerekirse siyah-beyaz basar). **Her defter notunun kendi kes-yapıştır PDF'i** olur. Bir konudaki defter notları **sıra numarasıyla** adlanır ("Bölme 1 - Üç Basamaklıyı Bir Basamaklıya Bölme"); kes-yapıştır PDF'i aynı numarayı taşır.
- 2026-12-22: **Portal etkinliği alt başlık başına:** konunun alt başlıkları varsa her alt başlığa ayrı etkileşimli etkinlik; en fazla art arda gelen 2 alt başlık birleştirilir. Her konunun etkinliği olur. İnsan Hakları ve Trafik sınıfta düzenli işlenemediği için etkinlikleri **öğretici** olur (konuyu kendisi anlatır). Sıkıcılığa yeni öneri getirmeden önce ayrıntılı araştırma (ChatGPT Derin Araştırma, Claude denetler).
- 2026-12-22: **Yeni etkinlik düzeni önce matematikte denenir** (araştırma `docs/arastirma/etkinlik-ilgi-arastirma-sonuc.md`: konu oyunun kuralı olur, süs animasyonu ve uzun hikâye yok, tahtada takım yarışı). Deneme: "Portakal Deposu" (zihinden bölme + tahmin, brif `docs/codex-brif-mat-zihinden-bolme-tahmin.md`). Beğenilirse öbür derslere geçilir.
- 2026-12-22: **Paylaşım kopyası:** her HTML etkinliğin portala/öğretmene sonuç göndermeyen, portal uyarısı içermeyen, her öğrenciye hitap eden kopyası `Paylasim/` klasöründe tutulur; yalnız bu bilgisayarda, GitHub'a gitmez.
- 2026-12-22: **Baskı konu klasörü düzeni:** üstte yalnız numaralı defter notları, her notun kes-yapıştır PDF'i, numaralı etkinlik kâğıtları (cevap anahtarı aynı numarayla yanında), kâğıtların tahta HTML'leri, değerlendirme/ödev ve HTML etkinlikler. Alt klasör yok; kaynaklar (HTML kaynak, tek resim, istem) `Baski/_Kaynaklar/<Ders>/<Konu>/` altında. ~~2026-12-13 `kaynak/`, `resim/`, `defter notu/` alt klasör düzeni~~
- 2026-12-19: **Türkçe karşılaştırma / benzetme / örneklendirme konusunun ayrı kazanım kodu yok;** "Metni anlamlandırma, ifadeler arası ilişki kurma, yazılı anlatımda düşünceyi geliştirme" başlıkları altında işlenir. Bu konunun etkinliklerinde `kazanim` alanına kod uydurulmaz, bu başlık metni yazılır.
- 2026-12-12: **Üretilen materyallerde "4/D" yazısı olmaz** (öğretmen bunları başka sınıflarda da kullanıyor). Kâğıt alt bilgisi yalnız ders adını yazar; etkinlik, tahta ve şablon kodundaki "4/D" etiketleri kaldırıldı. Yeni içerikte sınıf/şube adı yazılmaz.
- 2026-12-12: **Kes-yapıştırda sayfa başına kişi sayısı resme göre değişir.** 4 öğrenci zorunlu değil; ayrıntılı, etiketli resim (ör. yer şekilleri haritası) okunur olsun diye büyük basılır, 1 A4'e 2 tane. Bu turun kes-yapıştırları renkli kaldı (öğretmen onayı; genel kural siyah-beyaz).
- 2026-12-12: Öğrenciye dağıtılan etkinlik sayfalarının **her sayfasında sınıf maskotu** (kurt yavrusu) olur ("çocuklar sevdi"); kes-yapıştırda yok. Maskot yeni resim tarzında (mürekkep + sulu boya) Codex'e çizdirildi, öğretmen onayladı: `tools/gorsel/maskot-bas.png`, `maskot-boy.jpg`; `kurt()` artık bunu basar (eski SVG `kurtSvg()`). "Maskotumuzu Çiziyorum" kâğıdı (adım adım çizim + tanıyalım/karşılaştır) ve tahta sürümü Codex'e yaptırılıyor (`tools/maskot-etkinlik-yap.mjs`).
- 2026-12-12: **Defter notu tarzı: Yol A — bütün sayfayı Codex çizer.** Örnek: `Baski/ornekler/defter-notu-stili/yol-A/codex-sayfa.png` (istem `istem-5-sayfa.txt` + örnek resimler). Codex CLI resmi öğretmenin ChatGPT Plus hesabıyla arka planda çizip kaydeder; öğretmen elle üretmez. Not sayfası yalnız **ekranda/tahtada** gösterilir, baskıya gitmez; baskıya yalnız kes-yapıştır görselleri gider (`istem-5-kes.txt`, `kes-yapistir-5.html`: 1 A4 = 4 öğrenci). Claude her sayfadaki yazıyı harf harf denetler; hata varsa Codex yeniden çizer. Görsel öğretmene gösterilmeden kullanılmaz. ~~2026-12-10 D2D/SinirsizFoto~~ ve yol B (Canva) / yol C (kodla yazı) bırakıldı. Skill 6.0 güncellendi.
- ~~2026-12-10: **Defter notu yeni standardı: D2D tarzı (HTML + CSS + SinirsizFoto).** Yeni defter notları artık `tools/defter-notu-d2d/sablon.html` şablonuyla üretilir; görsel üretimi `B:\GitHub Programlar\SinirsizFoto` (yerel Stable Diffusion). Tarz: `akis` (mavi, Adım Adım). ~~2026-12-06 Patrick Hand + sketchnote yolu~~ yalnız önceden üretilmiş notlar için tutulur; yeni konularda kullanılmaz. Skill 6.0 güncellendi.~~
- 2026-12-09: **Etkinlik tasarımı: kalıp değil, macera.** Öğrenciler `Matematik/carpmaproblemleri.html` (Kargo Problem Atölyesi) etkinliğini sıkıcı buldu: 18 düz soru tek ekranda sırayla geliyor, tema yalnız adda kalıyor, 13. haftanın dört etkinliği aynı kalıptan çıkmış. Beğenilen örnekler `Insanhaklari/insanolmasorumlulugu.html` ve `Insanhaklari/farkliyasamlar.html` (hikâye + kahraman, her biri ayrı oyun türü olan adlı bölümler, sıcak renk geçişleri, yuvarlak yazı, sonda sertifika). Yeni etkinlik kuralı `4d-icerik-uret` 4.1a'da; `pedagojik-denetci` de denetler. Kargo bu kurala göre yenilenecek.
- 2026-12-08 (öğretmen, seçiciden): **Sosyometri** — `SOSYOMETRI` sayfasındaki 35 eski cevap **kalıcı silinsin**; silmeyi öğretmen panelden yapar (panel → Sosyometri → "cevapları kalıcı sil").
- 2026-12-08 (öğretmen, seçiciden): **13. hafta (14–18 Aralık)** için dört etkinliğin de brifi yazılsın: Sosyal SB.4.3.4 hava olayları (etkinlik + defter notu), Matematik M.4.1.4.6 çarpma problemleri, İnsan Hakları Y.4.2.7, Trafik TG.4.1.8 (bu ikisinde defter notu yok). Önce Codex, Claude denetler (iş bölümü kuralı).
- 2026-12-08 (öğretmen, seçiciden): Onaylanan fikirler B'ye taşındı: C7 Hatırlama Köprüsü, C8 Çıkış bileti, C30 Hava Gözlem Haftası, C31 eski kopya uyarısı; A30 (deneme numaraları) uygulandı. C32 (TEST40 tek tur kartı) onaylanmadı, fikir listesinde kalır.
- 2026-12-05: Basılı etkinlik sayfaları çok tek düzeydi → yeni sayfalar **görselli tarzda**: küçük, dikkat çekmeyen yavru kurt maskotu, ders/görev simgeleri, "kolaydı / biraz zordu / zordu" yüzleri; öğrenci bilgisi yalnız 1. sayfada. Tahta sürümünde simgeler var, maskot yok. Görseller her seferinde ChatGPT'ye gidilmeden, kodla çizilir (`tools/gorsel-kutuphane.mjs`). **Eski içeriklere uygulanmaz** (konu dosyalarında `gorsel: false`). Görsel soru türleri (labirent, şifre, gizli resim) aynı gün araca eklendi; her yeni konuda en az biri olur.
- 2026-12-06: Defter notu yazı tipi **Patrick Hand** (yuvarlak, dik çocuk yazısı; eski eğik Kalam yerine). Zemin: matematik ve fen **kareli**, diğer dersler **çizgili** spiral defter. Kavram haritaları eskisi gibi. Yeni tasarım yalnız yeni notlara uygulanır; mevcut notlar yeniden basılmaz.
- 2026-12-06: PhET "Kuvvet ve Hareket" deney sayfası **yayınlanmadı, bırakıldı**: 4. sınıfın bilmediği kavramlar var (newton ve sayılı kuvvet, sürtünme kuvveti, hız göstergesi) ve soru dili ağır. Simülasyonların içindeki yazılar değiştirilemediği için üst sınıf kavramı gösteren simülasyon portala konmaz. Soru dili kısa ve basit olur. Dosyalar yerelde `Baski/Bekletilen/fen-kuvvet-deneyi/` klasöründe duruyor.
- 2026-12-06: Defter notu **yeni sayfa tarzı** (araca taşındı, `tools/sketchnote/defter.js`): dalgalı kenarlı başlık kutusu, kabataslak (el çizimi) kutular, boyanmamış hatırlatıcı bulutlar, tahtadan okunacak büyük yazı; tablo ve kavram haritalarını öğrenci **"defterine çizer"**; konu daha çok örnekle işlenir; "Görsel N — buraya yapıştır" kutuları kalır. **Görsel tarzı: "C – Serbest eskiz"** (siyah tükenmez/mürekkep, gevşek tarama, renk ve gri yok; 4 örnek arasından öğretmen seçti). Yalnız yeni notlar; mevcutlar yeniden basılmaz.
- 2026-12-03: Öğretmen “Tüm görevler için onay almadan devam et” dedi. Mevcut eksik listesi kapsamındaki hazırlık, düzeltme ve yayın adımları için her grupta yeniden onay istenmez. Yeni kapsam/özellik eklenmez; giriş gerektiren canlı öğrenci denemeleri öğretmene bırakılır.
- Türkçe'de ders kitabı metinleri ve kitap çalışmaları sınıfta KİTAPTAN yapılır; portala metne özel etkinlik yapılmaz (ör. Çanakkale Türküsü, Yılın Babası için etkinlik gerekmez).
- Türkçe etkinlik önerileri yalnızca DİL BİLGİSİ ve OKUMA ANLAMA (kazanım temelli, metinden bağımsız/özgün kısa metinli) alanlarında üretilir.
- 2026-11-10: `Turkce/sozavcıları.html` **eski adında kalır** (öğretmen kararı; ASCII'ye çevirme geri alındı). Etkinliğin dosya yolu
  portalda kimlik olarak kullanılıyor ve Google tablosuna (ETKINLIK_TAMAMLAMA) bu adla yazılıyor; ad değişirse eski
  "Tamamladım" işaretleri eşleşmez. Ad değiştirme önerilmez; gerekirse site + portal dalı + tablodaki kayıtlar aynı gün birlikte değişmeli.
- 2026-11-10: Oyunlar bölümü için defter notu ve değerlendirme gerekmez; eksik sayılmaz, önerilmez.
- 2026-11-27: **Sonuç kuralı** (CLAUDE.md): öğrenci portaldan yaptığı her ders etkinliğinin sonucu öğretmen panelinde görünür.
  Yeni etkinlik sonuç kodsuz/takipsiz yayınlanmaz; geçilen görev sonucu engellemez; portal değişikliği `tools/portal-sonuc-testi.mjs`'ten geçmeden yayınlanmaz.
- 2026-11-23: Trafik (TG.4.1.6 ve TG.4.1.7) için defter notu artık üretilmeyecek; eksik sayılmaz, önerilmez (öğretmen kararı).

### Tüm öğretmen kararları (tek defter — 2026-11-27'de dağınık yerlerden toplandı)
Kural: yeni karar buraya tarihle yazılır; değişen kararın eskisi silinmez, `~~üstü çizilir~~`. Ayrıntılı uygulama CLAUDE.md ve skill'lerde.

**Çalışma düzeni**
- 2026-12-25: Bu oturumda hazırlanan on basılı kâğıdın kazanım kodları öğretmence **onaylandı** (SB.4.4.2, F.4.4.1.1, T.4.4.18, T.4.3, M.4.1.5.1–4, Y.4.3.1, Y.4.3.2, TG.4.1.9, TG.4.1.10); dosyalardaki "DOĞRULANMALI" notu kaldırıldı. **112**'nin ambulans, itfaiye, polis ve jandarma için tek acil çağrı numarası olduğu da onaylandı. Okul servisinde emniyet kemeri zorunluluğu doğrulanmadı.
- 2026-12-25: `sos-teknoloji-guvenlik` kodu **SB.4.4.3** olarak netleşti: canlıdaki portal etkinliği ve `paket/Sosyal/teknolojiguvenlik.json` bu kodu "Teknolojik ürünleri kullanırken güvenlik kurallarına uyar" açıklamasıyla kullanıyor. SB.4.4.5 yalnız Claude'un kendi tereddüt notunda geçiyordu.
- 2026-12-25: `tr-turemis-sozcukler` kodu **hâlâ açık**. Portal etkinliği "T.4.4" yazıyor ama bu, Yazma öğrenme alanının başlığı; kazanım kodu değil, alt numarası eksik. 2019 Türkçe programında 4. sınıf için kök/yapım eki konusunu doğrudan karşılayan bir kazanım bulunamadı (web araması da doğrulamadı); konu kaynak kitaptan geliyor olabilir. **Öğretmen kararı (2026-12-25): kodsuz kalsın** — bu konu için kazanım kodu aranmaz, kâğıda ve konu dosyasına kod yazılmaz. Konu kaynak kitaptan işlenir.
- 2026-12-25: Portal takip listesindeki kazanım metninde "(doğrulanmalı)" ibaresi duruyor (`portal/etkinlik-kayitlari.json`, sos-teknoloji-guvenlik satırı). Bu metin öğretmen raporunda görünür. **Öğretmen kararı (2026-12-25): dursun** — kod onaylandı ama takip listesindeki ibare kaldırılmayacak; portal dalına bunun için gönderim yapılmaz. Başka bir iş için portal dalına dokunulduğunda birlikte düzeltilebilir.
- 2026-11-10: Her şey tek yerden: bu klasör + Claude Code. Kural kopyası tutulmaz.
- 2026-11-17: Bulut otonom görevi yalnız `claude/` dallarına onaysız gönderir; `main` ve portal dalı her zaman onaylı.
- 2026-11-20: Haftalık hazırlıkta onaylar başta tek seferde alınır, iş sırasında sorulmaz.
- 2026-11-20: Aynı anda en çok 1–2 alt ajan; tasarruf anlatılmaz, uygulanır; kalite düşmez.
- 2026-11-21: Uzun üretim önce Codex'te; Claude brif + denetim + yayın.
- 2026-11-27: Antigravity yalnız `antigravity/` dallarında; denetimi öğretmen "yayınla" deyince Claude bir kez yapar.
- 2026-11-27: **Dört rol:** Claude (karar, denetim, portal, yayın) · Codex (uzun HTML) · Antigravity (Türkçe denetim, küçük düzeltme) · ChatGPT web (resim). Gemini CLI emekli.
- 2026-11-27: **"Bitti" = canlıda TEST40 ile denendi.** Denenmeyenler aşağıdaki "TEST40 deneme listesi"ne yazılır; öğretmen cuma dener.
- 2026-11-27: **11 Aralık'a kadar yeni özellik molası** (takip boşluğu, deneme, KVKK, temizlik ve haftalık içerik sürer).
- 2026-11-27: **KVKK 3 soru** (gizlilik metni? veli onayı? silme tarihi?) — biri "hayır"sa yapılmaz.
- 2026-11-27: **C bölümünde en çok 10 açık fikir.** Yeni fikir ancak biri arşive inince ya da B'ye geçince eklenir; 4 hafta karar verilmeyen fikir arşive iner.
- 2026-11-27: Bulut otonom görevi haftada 1 (Pazartesi 03:00) çalışır. ~~Günde 2 kez (03:00/13:00), 2026-11-17~~
- 2026-11-27: Sonuç kodu olmayan 45 eski etkinlik toplu dönüştürülmez; biri tekrar için derse alınırsa o gün sonuç kodu eklenip takibe alınır.
- 2026-11-27: `.github/workflows/icerik-bekcisi.yml` main'e her gönderimde içerik denetimi + sonuç kuralı + 1 MB uyarısı yapar (yalnız kontrol).
- 2026-11-28: **Repo keşfi duraklatıldı** (Cumartesi 10:00 görevi kapalı; 3 haftada 57 depo, hiçbiri benimsenmedi). 11 Aralık'tan sonra öğretmen isterse ayda bir açılır. Ajan dosyası ve `docs/repo-kesif/` yerinde.
- 2026-12-01: **Sınıf Asistanı masaüstü programıyla iş bölümü:** portal = öğrenci, yayın ve içerik üretim hattı; program (`B:\Projeler\SinifAsistani`) = öğretmenin masası (öğrenci dosyası, evrak, veli, karne, plan). Program portalın üretim hattını kopyalamaz. Tasarım: `B:\Projeler\SinifAsistani\docs\portal-entegrasyonu-tasarim.md` (onay bekliyor).
- 2026-12-01: **KVKK — portal sonuçları programda yalnız gösterilir, saklanmaz** (seçenek b): veri Google tablosunda kalır; program ad/giriş kodu/sosyometri/veli raporu/yıldız almaz, okul no ile eşler. Veri kapısı (ayrı Apps Script) 11 Aralık molasından sonra kurulur.
- 2026-11-27 reddedildi (bir daha önerilmez): kopya belgelere "asıl kaynak" başlığı; eski yedek/test dallarının silinmesi; "klasörde tek yazan oturum" kuralı.

**İçerik**
- 2026-11-10: "X sayfalık" = basılacak A4 PDF. Baskı materyali (ödev, etkinlik kâğıdı) siteye/portala gitmez; yalnız defter notu gider.
- 2026-11-12: Defter notu iki parça: not sayfası + kes-yapıştır görselleri. Basit liste/tablo/soru akışı görsel olmaz, öğrenci yazar (2026-11-14, 2026-11-27).
- 2026-11-13: Sorular kolay olmasın: kazanımın üst sınırı, çok adımlı, tersine çalışma, hata bulma; en kolayı da iki adımlı.
- 2026-11-13: Büyük eski dosyalar şimdilik küçültülmez; yeni etkinlik < 500 KB.
- 2026-11-13: Kavram haritası/şema kodla çizilir (`sketchnote-yap.mjs`), ChatGPT'ye değil.
- 2026-11-14: Resmi ChatGPT çizer (yedek Gemini web), Claude indirir. ~~2026-11-21: tarz karikatür~~; kes-yapıştır varsayılan siyah-beyaz.
- ~~2026-12-03: **Çizim tarzı: minimalist ama etkileyici çizim** (kalabalık, her yeri boyalı renkli karikatür değil): sade çizgi, beyaz zemin, az ve büyük öğe, arka plan yok ya da çok az; renk yalnız bilgi taşıyorsa (ör. mıknatısın kırmızı-mavi uçları). Şema/nesne çizimleri önce kodla (sketchnote) yapılır; ChatGPT yalnız kodla anlatılamayan sahnede, aynı sade tarzla.~~ (2026-12-06'da "C – Serbest eskiz" ile değişti; "önce kodla" kuralı sürüyor.)
- 2026-11-20: İnsan Hakları ve Trafik için defter notu yok.
- 2026-11-21: Her defter notu konusuna 2 sayfa A4 etkinlik sayfası + cevap anahtarı; sayfa dolu, satır arası sıkı.
- 2026-11-22: Tahta sorularında gerçek öğrenci adı (yalnız ad) + okul no, yalnız `Baski/` altında, olumlu rolde.
- 2026-11-23: Oyun = canlı aksiyon (Ördek Avcısı, Çarpma Kahramanları); soru + şık + puan oyun değildir. Yeni oyunda mekanik önce onaylanır.
- 2026-11-26: Etkinliklerde okul/öğretmen/öğrenci adı geçmez; açık kütüphane anonim.
- 2026-11-30: **Her etkinlik kâğıdı ve ev ödevinin tahta sürümü de hazırlanır:** kâğıt dağıtılırken tahtada bölüm bölüm, cevaplar tek tek açılır (`tools/tahta-sunum-yap.mjs`; çok adımlı matematik problemlerinde Anla → Planla → Çöz → Kontrol et düzeni). Çıktı `Baski/tahta/`.
- 2026-12-02: **Değerlendirmelerin (sınavların) de tahta sürümü yapılır.** ~~`Baski/tahta/` **ders ders** düzenlenir: `<Ders>/<Başlık> (<tür>).html` (tür: etkinlik, ödev, değerlendirme, ödev çözümü, çıkış kartı), günün sorusu `Günün Sorusu/` klasöründe; kökte yalnız sınıf listesi.~~ (klasör kısmı 2026-12-13'te değişti)
- 2026-12-13: **Baski klasörü ders/konu düzeninde:** `Baski/<Ders adı>/<Konu>/` içinde o konunun her şeyi bir arada: kâğıt, cevap anahtarı, tahta sürümü (`… (etkinlik - tahta).html`), kes-yapıştır, `defter notu/` ve `resim/`. Günün sorusu `Baski/Günün Sorusu/`, sınıf listesi `Baski/Ayarlar/`. Ayrı `Baski/tahta/` klasörü yok. Yol kuralı `tools/baski-yolu.mjs`.
- 2026-12-13: **Kes-yapıştırda sabit sayı yok:** resim okunurluğunu kaybetmeden sayfaya en çok sığan sayıda basılır; bir sayfada tek resim de olabilir, sayfanın 1/8'i kadar küçük de; büyük ve küçük resim aynı sayfada olabilir (`tools/kes-yapistir-yap.mjs`).
- 2026-12-13: Üretilen materyallerde "4/D" yazmaz (başka sınıflarda da kullanılıyor).
- 2026-12-13: **Konu klasörü açılınca öğretmenin kullanacağı her şey üstte görünür:** basılacak PDF'ler, tahta HTML'i, defter notu resmi, kes-yapıştır PDF'i ve portal etkinliklerinin kopyası (`… (etkileşimli etkinlik).html`, tahtada telefon bağlamadan açmak ve Drive'dan paylaşmak için). Tek resimler ve yardımcı dosyalar alt klasörlerde (`kaynak/`, `resim/`, `defter notu/`). Araç: `tools/baski-duzenle.mjs`.
- 2026-12-13: **Portal ana sayfası:** sırayla kurt karşılama (öğrenci 6 kurttan seçer, cinsiyet sorulmaz) → Benim İlerlemem (aylık rapor ve Portal Karnem içinde) → duyuru (solda) ve bugünün kaynak kitap görevi (sağda), ikisi de açılır → dersler → yeni eklenenler → ders programı (tek yerde). "Bu Haftanın Etkinlikleri" kaldırıldı. Yarım kalan etkinlikler ders sayfasında, göze batmadan.
- 2026-12-15: **Defter notları portalda sıralı, işleniş durumu öğretmende** (veli isteği): notlar konu sırasıyla numaralı. Eklenen not hemen işlenmiş sayılmaz; not ve etkinliğin "İşlenmedi / Şu an işleniyor / İşlendi" işaretini öğretmen panelindeki "📍 İşlenen konular" bölümünden verir. Portal işleneni en üste alır, işlenmeyende "Henüz sınıfta işlenmedi" yazar.
- 2026-12-15: **Öğretmen paneli uygulama görünümünde:** ana ekranda renkli kartlar ve grafikli sınıf özeti; karta dokununca yalnız o bölüm açılır. Defter takibi ders ders, işlenmeyen not eksik sayılmaz. Besinler soru soru ayrıntısı Fen grubunda. Sosyometri ve veli onayları (KVKK) "Arşiv" kartında (veri silinmedi, HAYIR cevabı uygulanmaya devam eder). Sonuç takibi olmayan içeriklerin ayrı bölümü kaldırıldı.
- 2026-12-15: **Duyuru tek adımda yayımlanır:** taslak isteğe bağlı; bitiş günü seçilebilir (gün sonunda kendiliğinden kalkar); hazır kalıplar Ödev, Getirilecekler, Sınav, Gezi, Veli toplantısı. Bekleyen fikirler: önizleme, yayındakini düzeltme, WhatsApp için kopyala.
- 2026-12-19: **Ana sayfa Haftalık Çalışma Sayfaları iki çubuk:** üstte "📎 Sınıfa getir" (Avcı paketi ~~+ yeşil test~~, "⚠️ Pazartesi getir!" uyarısı yanında yanıp söner), altta ayrı çubukta "🏠 Evde" (o günün Ödev Yaprakları). Günlük Görevler tek katlı (iç kutu yok, açıkken başlık özeti tekrar yazılmaz). Yayındaki/taslak duyuru öğretmen panelinde "✏️ Düzelt" ile yerinde düzeltilir (durum ve tarih değişmez).
- 2027-01-01: **Haftalık Çalışma Sayfaları'nda yeşil test yazmaz:** yalnız getirilecek Avcı sayfaları görünür.
- 2027-01-01: **Her dersin simülasyonları ayrı kartta:** Etkinlikler sekmesinin başında "🔬 Simülasyonlar". İçerik listesinde `"simulasyon": true` yazan etkinlik karta kendiliğinden girer; simülasyonu olmayan derste kart görünmez.
- 2026-12-17: **TEST40'ta temsilci kuralı:** aynı ortak kodu taşıyan etkinliklerden temsilci canlıda sorunsuz çıkarsa grubunun denemeleri de "temsilciyle denendi" notu ve tarihle kapanır (gruplar B17'de). Temsilci sorun çıkarırsa grubun hepsi açık kalır. Etkinliğe özel bir hata görülürse o etkinliğin denemesi yeniden açılır.
- 2026-12-17: **Takip ajanının önerileri karara bağlandı.** Sıra: TEST40 tek tur kartı (B17) → doğal afetlere hazırlık (A32 + aile kartı B18) → Hatırlama Köprüsü denemesi (B13) → Çıkış Bileti (B14) → ocak başında tatil kartı (B19). Bekler: C19, C23, bağlaçlar. Haftalık şerit (`bu-hafta.json`) artık güncellenmez, önerilmez, eksik sayılmaz.
- 2027-01-01: **Ayın Yıldızları yayımlanınca 4 gün ana sayfada**, karşılama alanındaki boş yerde (ilk üç + en çok gelişen + onur listesi); sonra yalnız "🏆 Yıldızlar" sekmesinde. Öğretmen onayıyla yayında (portal `b4bec29`).
- 2026-12-13: ~~**Ayın Yıldızları her ay yayımlanınca 3 gün ana sayfada üstte** (İlerleme kartının altında), sonra Benim Köşem'e iner.~~ (2027-01-01 kararı geçerli) Süre, en yeni ayın ilk kez YAYINDA görüldüğü andan sayılır (`AyinYildizlari.gs`).
- 2026-12-13: **Kes-yapıştır resmi deftere yapıştırılınca defter notundaki boyunda olur** (öğrenci defteri A4): boyut defter notu sayfasındaki paydan hesaplanır (`defter` alanı); "en çok sayıda" kuralı bu boy korunarak uygulanır.
- 2026-12-02: **ZEP kâğıtlarının tahta sürümü yapılmaz** (masada çalışılıyor).
- 2026-12-02: İnsan Hakları ve Trafik için **etkinlik kâğıdı da yapılmaz** (mevcut "Hak ihlali" kâğıdı kalır).
- 2026-12-02: `Fen/gecegunduz3d.html` (3B canlandırma, sorusu yok) **sonuç kodu almaz**; "bitirdim" bildirimiyle kalır.

**Portal, veri, KVKK**
- 2026-11-10: Öğrenci 6 haneli kodla girer; EKR1/kod kopyalama yolu yok.
- 2026-11-11: ClassDojo raporu portalda; öğrenci başına PDF bölünmez.
- 2026-11-11: Konu değerlendirme puanı ClassDojo'da kalır; Ayın Yıldızları ilk üçü yemek ısmarlama hakkı kazanır.
- 2026-11-12: Portal görsel değişikliğinde önce önizleme gösterilir (V7).
- 2026-11-23: Drive yalnız `Baski/` klasörünü eşitler; tahtaya gidecek dosya `Baski/tahta/`'ya, tek dosya ve internetsiz.
- 2026-11-26: Sosyometri portaldan kaldırıldı; yeniden istenirse kâğıt + rehber öğretmen.
- 2026-11-26: Kaynak kitap: ödev = o gün ders programındaki dersin işlenen konusu; portal yalnız liste gösterir, "yaptım" işareti yok.
- 2026-11-27: Sonuç kuralı ve cevap defteri (soru soru kayıt, ilk kayıt kesin) — yukarıda ve `MIMARI.md` 2.
- 2026-11-30: Aylık Portal Karnem'de doğruluk **yüzde + söz** birlikte gösterilir (≥85 Harika, 70–84 İyi, <70 Biraz daha tekrar).
- 2026-11-30: Aylık Portal Karnem'de öğretmen notu sütunu **olmaz**.
- 2026-12-04 (öğrenci şikâyetleri, öğretmen "evet, başla"): Etkinlik bitince **"Alıştırma olarak tekrar çöz"** turu açılır; o turda hiçbir cevap/sonuç portala gitmez, öğretmenin gördüğü ilk cevaplar değişmez (cevap defteri kararı aynen geçerli). Matematik etkinliklerinde **İşlem alanı** (karalama tahtası, kaydedilmez). Cevaptan sonra "Devam/Sonraki" düğmesi görünür alana kaydırılır; alttaki cevap şeridi ince. Ortak kod: `tools/sonuc-defteri.js`, rapor motoru, `tools/islem-alani.js`; etkinliklere `node tools/ortak-parcalari-yay.mjs` ile yayılır.
- 2026-12-12: Türkçe dil bilgisi konuları (metin defter notlarına ek) **Türkçe Avcı sırasıyla** hazırlanır.
- 2026-12-12 (yeni stil; deneme konusu **Matematik bölme**, beğenilince standart olur; **eski etkinlikler çevrilmez**, istenirse tek tek):
  - Etkinlik/değerlendirme kâğıtları görselli: her bölümde konuya ait çizim + sayfada en az bir görsel soru; çizimlerin **hepsini Codex çizer**
    (yazı/sayı harf harf denetlenir); kâğıt siyah-beyaz.
  - Tahta sürümü: matematikte **adım adım çözüm, her dokunuş bir basamak** (defterde çözer gibi; ileri/geri); maskot renkli;
    kâğıda uygun düştükçe sürükle-bırak, çevirmeli kart, görselde işaretleme, kalem.
  - Portal HTML etkinlikleri: modern ama standart tek iskelet (maskot + görev yolu + soru kartları); test dışı soru türleri
    (sürükle-bırak gruplama, eşleştirme, sıralama, görselde işaretleme, kartla boşluk doldurma, doğru/yanlış kartı, sayı doğrusu,
    kısa cevap). Ortak soru türleri kütüphanesi; her tür cevap defterine soru soru kayıt gönderir, dokunmatikte çalışır.

## KVKK durumu (2026-11-27)
- [x] Veli onayları: öğretmen bildirdi, velilerin hepsi yazılı onay verdi. `VELI_ONAYLARI` sayfası panel düğmesiyle açıldı; 39 öğrencinin Portal / Sosyometri / DavranisRaporu / AyinYildizlari sütunları EVET, Not sütununda "Yazılı onay formu (öğretmen bildirdi 27.11.2026)".
- [~] Sosyometri (2026-12-08 öğretmen kararı: **kalıcı silinsin**; silme öğretmende, panelden yapılınca [x]): portaldan kaldırıldı ama `SOSYOMETRI` sayfasında 35 eski cevap satırı DURUYOR. Silmek kalıcıdır → öğretmen karar verir (panel → Sosyometri → "cevapları kalıcı sil"). Rapor `KVKK/` klasöründe.
- [~] e-Okul bilgi formu (2026-11-29 öğretmen: "PC'ye kaydet, Drive'dan sil"): **YAPILMADI** — bu oturumda Drive'da dosya arama/indirme/silme araçları yok (yalnız sürüm listesi var) ve silme geri alınamaz. Öğretmen: önce kendi bilgisayarına indirsin (tabloda Dosya → İndir → .xlsx; forma ait cevaplar tabloda), sonra Drive'da form + tabloyu çöp kutusuna atsın, çöp kutusunu da boşaltsın; Claude Drive araçları açılırsa kontrol eder. Eski not: e-Okul girişi bitince form + "4/D Öğrenci Bilgi Formu — Cevaplar (GİZLİ)" tablosu Drive'dan silinecek (veliye söz verildi). Girişin bitip bitmediği bilinmiyor.
- [~] Gizlilik metninin okul idaresince onayı: 2026-11-29 okul müdürlüğüne yazı + "OLUR" kısmı hazırlandı (Claude Docs belgesi: https://claude.ai/artifact/4TD3APZc4jcWJzkihfafrw). Öğretmen okul adı/tarihi doldurup yazdırır, ekler `KVKK/` PDF'lerinden; müdür imzalayınca [x] yapılır.

## Bulunan sorun (2026-11-27)
- [x] (2026-11-28 düzeldi, canlıda bakıldı) Öğretmen panelinde "Etkinliğe göre katılım", Zorlanılanlar, Kazanımlar, Öğrenciler boş kalıyordu. Neden: cevap defterli etkinliklerde "deneme başına yanlış" boş geliyor, panel `=== null` denetiminde çöküp alttaki bölümleri çizmiyordu (`== null` yapıldı, portal dalı be547dd). "Geride kalan 36–37" hata değil: kural = sonucu gelen etkinliklerin yarısından azını bitiren. `tests/ogrenci-ozet.cjs` CRLF yüzünden başarısızdı, düzeltildi.

## Sıradaki içerik (2026-12-12, öğretmen: "not al, şimdilik hazırlama"; önce etkinlik kâğıdı + HTML etkinlik stil değişiklikleri, bitince Claude yeniden sorar)
- 2026-12-12 karar: Türkçe dil bilgisi, metin defter notlarına ek olarak **Türkçe Avcı sırasıyla** (`kaynak-kitap/kitaplar.json`) işlenir.
  Kurallı-devrik, sebep-sonuç / amaç-sonuç sınıfta işlendi; "Cümle Kasabası" etkinliğinde küçük bölümler olarak var → ayrıca yapılmaz.
- [x] (2026-12-19 tarama: defter notu `tr-karsilastirma-cumleleri.jpg` + "Karşılaştırma Dedektifi" portalda; Baski klasör adları
  Türkçe kaldı, taşıma gereksiz) Türkçe — **Karşılaştırma Cümlesi** (Avcı 101–106).
- [x] (2026-12-25 tarama: defter notu `Turkce/DefterNotlari/tr-benzetme-orneklendirme.jpg`, portal etkinliği
  `Turkce/benzetmeorneklendirme.html` "Anlatım Ustaları", kâğıt + cevap anahtarı + tahta sürümü + kes-yapıştır
  `Baski/Türkçe/Karşılaştırma, Benzetme ve Örneklendirme/` klasöründe; hepsi 15. hafta paketiyle yapılmış)
  Türkçe — **Karşılaştırma, Benzetme ve Örneklendirme** (Avcı 107–112): defter notu + etkinlik (kaynak ödevde 28 Aralık haftası).
- [x] (2026-12-24 tarama: kâğıtlar, tahta sürümleri, Türkçe defter notu + kes-yapıştır hepsi yerinde; etkinlikler
  T54–T56 olarak yayında) **15. hafta (28 Ara) paketi:**
  `docs/codex-brif-hafta15-etkinlikler.md` (Trafik TG.4.1.9 meslekler ve kurumlar, İH Y.4.3.1 farklılıklara saygı, Türkçe
  benzetme-örneklendirme portal etkinlikleri) ve `docs/codex-brif-hafta15-kagitlar.md` (Afetlere Hazırlık kâğıdı + tahta;
  Türkçe defter notu + kes-yapıştır + kâğıt + tahta; istemler `Baski/Türkçe/Karşılaştırma, Benzetme ve Örneklendirme/defter notu/`).
  Sonra Claude: denetçi + `etkinlik-yayina-hazirla.mjs` + yayın onayı.
- [x] (2026-12-24 tarama: `Matematik/mat-carpma-bolme-sinav.html` portalda, T57) **Matematik 3. ünite değerlendirmesi** (çarpma-bölme, 24 madde, gizli başlar):
  `docs/codex-brif-mat-unite3-degerlendirme.md` (A10'un Matematik parçası).
- [x] (2026-12-19 tarama: 4 defter notu `mat-bolme-1..4` + Bölme Ustaları + Bölme Atölyesi portalda) Matematik — **Bölme**: alt konuların **her biri için ayrı defter notu** (M.4.1.5.1 üç basamaklı ÷ en çok iki basamaklı;
  M.4.1.5.2 en çok dört basamaklı ÷ bir basamaklı; M.4.1.5.3 10/100/1000'e zihinden bölme; M.4.1.5.4 bölmede tahmin) + etkinlik.
- [x] (2026-12-19 tarama: `sos-yer-sekilleri-nufus-1/2` + Yeryüzü Gezgini + Yeryüzü Şekilleri Maketi portalda) Sosyal — **Yer şekilleri ve nüfus** (SB.4.3.5): defter notu **en az 2 sayfa**. Sayfa 1: yeryüzü şekilleri (dağ, ova, tepe,
  plato, vadi, körfez, koy, nehir, göl, ada, yarımada vb.) **tek bir açıklamalı resimde**. Sayfa 2: yeryüzü şekillerinin
  nüfusa etkileri. + etkinlik.

## Sırada (2026-11-29, öğretmen "sıraya koyup yapalım" dedi)
- [x] (2026-12-24 yayında) **Deprem Okulu** → `Sosyal/depremokulu.html` (`sos-deprem-okulu`, 10 soru). Codex cevap
  defterini ekledi (`dep-q01`–`dep-q10`, satır 2176–2509; gömülü resimler bozulmadı, 2.027.151 → 2.037.286 bayt).
  Claude denetledi: sonuç-takip-kontrol TAMAM, portal sonuç testi 111/111, portal bütünlük denetimi geçti.
  Cevap defteri testi (Playwright) yalnız Codex tarafında çalıştı — bu bilgisayarda Playwright yok. TEST40: T84.

- [ ] 12 eski sonuç kodlu etkinliğe cevap defteri (soru soru kayıt + kalan yerden devam + her zaman "Bitir"): İkilemeler, Pekiştirme,
  Atasözleri ve Deyimler, Çıkarma Dedektifleri, Doğal Sayılar Değ., Toplama-Çıkarma Problemleri 1–2, Çocuk Oyunları, Bilinçli Vatandaş,
  İnsan Olma Sorumluluğu, Yaya Kuralları, Farklı Yaşamlar. Codex yazar (`docs/codex-brif-cevap-defteri.md` B), Claude denetler;
  `soruSayisi` takip listesine yazılır; yayın onaylı; sonra TEST40 deneme listesine.
  — 2026-11-29: Codex yazdı; Claude denetledi (sonuc-takip-kontrol: cevap defteri YOK kalmadı; sahte portalda 12/12 "2 kayıtlı soru kilitli";
  portal-sonuc-testi 47/47). Soru sayıları takip listesinde. **3 Aralık: öğretmen denedi, sorun yok** → T7 kapandı.

- [x] (2026-12-02, öğretmen istedi) Eksik kâğıt/tahta + 43 eski etkinliğe sonuç kodu: plan `docs/HAZIRLAMA-PLANI-2026-12-02.md`
  (15 kâğıt 3 partide; R1–R4 dönüşüm dalgaları). Parti 1 (Fen 3 + Mat 3) , Parti 2 (Sosyal 3 + Türkçe 2) ve Parti 3 (Türkçe 4) basıldı + tahta, 2026-12-02 — 15 konu kapandı.
  **R1–R4 bitti (2026-12-24 sayımı):** tablodaki 42 dönüşüm adayının hepsi takip listesinde; dalgalar 2026-12-03/04'te
  yayınlanmıştı, bu satır güncellenmemiş kalmış. 43'üncü, planın "simülasyon hariç" dediği `Fen/gecegunduz3d.html`:
  2026-12-24'te ona da sonuç kodu verildi (Uzay Görevleri 10 + Bilgi Yarışı 15 = 25 soru; laboratuvar soruları
  her seferinde üretildiği için takip dışı, serbest alıştırma kaldı). `node tools/sonuc-takip-kontrol.mjs` artık
  113 etkinliğin hepsine TAMAM diyor.
  **Elle kâğıtların tahtası bitti (2026-12-24).** Planın saydığı dört kâğıdın dördü de tahtasızdı; dördüne de konu
  dosyası yazıldı (`tools/tahta-sunum/`): `mat-carpma-atolyesi`, `mat-carpma-ev-odevi`,
  `mat-problem-atolyesi-semayla-coz`, `tur-atasozu-deyim-degerlendirme`. Çıktılar kâğıdın yanında, `Baski/` içinde
  (depoya gitmez). Her biri kâğıtla soru soru karşılaştırıldı: sayılar, şıklar, cevap anahtarı birebir aynı
  (ör. Çarpma Atölyesi kutu toplamı 17 316; Şemayla Çöz 2 103 / 3 648 / 2 752; Atasözleri çoktan seçmeli C-A-C-D-B-D).
  Edge taşma denetimi dördünde de temiz. **Bu madde kapandı.**

- [ ] (2026-12-07, öğretmen istedi) **Fen deney sırası** — Kuvvet Deney Atölyesi gibi kendi çizdiğimiz simülasyonlar
  (PhET yok; tahmin → dene → gözle → seç; üst sınıf kavramı yok). Codex üretir, Claude denetler, yayın onaylı. Konu adları
  yıllık plandaki kodlardan çıkarıldı, kazanım metni **doğrulanmalı**. Sıra planın haftasına göre:
  1. ✅ (2026-12-19 tarama: `Fen/kuvvetatolyesi.html` içinde Halat Çekme istasyonu var) (13. hf, 14–18 Ara) Kuvvet Atölyesi 3. istasyon **Halat Çekme** c1–c3: eşit iki yan → kıpırdamaz; bir yan güçlü → o yana
     gider; hepsi aynı yana → daha kolay gider. Etkinlik 12 soruya çıkar.
  2. ✅ (2026-12-24) (15–16. hf, 28 Ara–8 Oca) **Mıknatıs** F.4.3.2.x — üç deneyden ikisi (hangi cisim çekilir, kutuplar
     iter/çeker) `Fen/miknatisatolyesi.html`'de zaten vardı; eksik olan **araya engel koyma** 4. bölüm olarak eklendi
     ("Engel Deneyi": ince kâğıt, plastik tabak, su dolu cam bardak, kalın kitap yığını). Atölye 8 → **12 deney**.
     Pedagojik denetim dört düzeltme istedi, hepsi yapıldı: e3 artık ders kitabındaki gerçek deney (ataş **suyun içinde**,
     mıknatıs bardağın dışında — eskisi 7 cm uzaktan çekiyordu, evde denenince tutmazdı); e4'ün çeldiricileri asıl yanılgıyı
     ("kalın şey etkiyi keser") soruyor; e4 ipucu cevabı ele vermiyor; tahmin şıkları kendi başına anlaşılıyor.
     **Kazanım kodu düzeltmesi (yıllık plandan doğrulandı, artık "doğrulanmalı" değil):**
     `miknatislaboratuvari.html` F.4.3.4.x → **F.4.3.2.1/.2/.3**; `kuvvetparki.html`'deki uydurma F.4.3.2.1 ve F.4.3.3.1
     → tek doğru kod **F.4.3.1.1** (F.4.3.2.1 aslında mıknatısın kodu; Kuvvet Parkı'nın 5 sorusu öğretmen raporunda yanlış
     kazanımın altına düşüyordu). Takip listesi ve üretilen `.gs` dosyaları da güncellendi.
  3. (17. hf) **Maddeyi tanıyalım** F.4.4.1–2: `Fen/maddeatolyesi.html`, `maddeozellikleri.html` ve `kutlehacim.html`
     F.4.4.1.1 / F.4.4.2.1–2'yi kapsıyor (2026-12-24 taraması) — yeni iş gerekirse öğretmen söyler.
  4. (19–20. hf) **Maddenin halleri** F.4.4.3.x: buz–su–buhar; kaba konunca şekil alır mı, yayılır mı.
  5. (21–22. hf) **Isının etkisi** F.4.4.4.x: buzu ısıt → erir, suyu ısıt → buharlaşır, soğut → donar; termometreye sayı koymadan "sıcak/soğuk".
  6. (23–24. hf) **Karışımlar** F.4.4.5.x: karıştır, sonra ayır (elek, süzgeç kâğıdı, mıknatıs, bekletme).
  7. (25–30. hf) **Işık ve ses** F.4.5.x: ses kaynağına yaklaş/uzaklaş → ses azalır/artar; ses her yöne yayılır; ışık kirliliği gece
     gökyüzü (yıldız görünür/görünmez).
  8. (34–37. hf) **Basit elektrik devresi** F.4.7.1.x: pil–kablo–ampul bağla; devre açık/kapalı → ampul yanar/yanmaz; anahtar ekle.
  Her biri ayrı etkinlik dosyası (ya da atölyeye istasyon), sonuç kodlu ve takipte; öğretmen sırayı değiştirebilir.

- [ ] (2026-11-30, öğretmen istedi; **11 Aralık sonrası**) "📊 Aylık Portal Karnem": öğrenci ve veli portal kullanımını ve
  doğruluğu kendi kodlarıyla görür. Plan: `docs/plan-aylik-portal-karnesi.md` (KVKK 3 soru: evet/evet/ders yılı sonu).
  Kararlar tamam: doğruluk yüzde + söz; öğretmen notu yok. Yapıma hazır.
  — 2026-12-13: yeni ana sayfada "Benim İlerlemem" kartının içine düğme olarak girer (Aylık Davranış Raporum'un yanına).

- [x] (2026-12-24 tamam: dalın tamamı yayın dalına girmiş; yan menü, kurt maskot, sekmeli ders sayfası,
  "Bu Haftanın Etkinlikleri" kalkması, iki çubuklu haftalık sayfalar, Yıldızlar 3 gün üstte hepsi canlıda.
  Karne, 13 Aralık'ta denildiği gibi İlerlemem kartının içine değil, kendi bölümü olan Raporlarım'a girdi.)
  ~~(2026-12-13, öğretmen istedi) **Portal ana sayfa yenileme**~~: taslak `Yerel/taslaklar/2026-12-19-temizlik/docs/portal-tasarim/birlesik-taslak.html`.
  Benim İlerlemem en üstte (Canva tarzı beyaz kart; Aylık Davranış Raporum + Aylık Portal Karnem kartın içinde), "Bu Haftanın
  Etkinlikleri" kalkar, ders programı tek yerde, karşılamada **kurt maskot** (öğretmenin 6 resmi: 3 erkek, 3 fiyonklu kız
  kıyafeti; `Yerel/taslaklar/2026-12-19-temizlik/docs/portal-tasarim/gorsel/maskot/`; öğrenci kendisi seçer, cinsiyet sorulmaz). Ders sayfası sekmeli
  (Etkinlikler / Defter notları / Değerlendirme), resimli etkinlik kartları, ders içinde sade "yarım kalanlar"
  (yalnız cevap defterli etkinliklerde). ~~Öğretmen ayrıca **maskot etkinliğini** bu kurtlara göre yeniden
  hazırlatacak.~~ — 2026-12-24, öğretmen iptal etti: "etkinlik zamanı geçti".
- [x] (2026-12-24 tamam: katalogdaki **134 etkinliğin hepsine** mini resim çizildi, Codex 5 turda yaptı,
  her tur Claude'un göz denetiminden geçti, 12 resim konuyu anlatmadığı için yeniden çizildi.)
  ~~(2026-12-13, öğretmen: "bir boşlukta yapalım") **Her etkinliğe Canva tarzı mini resim**~~
  Nasıl çalışıyor: sahneler `tools/etkinlik-gorsel/sahneler.mjs`, çerçeve `tools/etkinlik-gorsel/cerceve.mjs`,
  üretim `node tools/etkinlik-gorsel-yap.mjs`, denetim `node tools/etkinlik-gorsel-kontrol.mjs`.
  Resim **etkinliğin yoluna göre** bulunur: `Turkce/x.html` → `gorseller/etkinlik/Turkce/x.png` (202×110).
  Yeni etkinlik eklenince portal kodu değişmez; sahneyi `sahneler.mjs`'e ekleyip üretim aracını çalıştırmak yeter.
  Resim yoksa eskisi gibi kodla çizilmiş simge görünür.

## TEST40 deneme listesi (öğretmen cuma dener; denenince [x] ve tarih)
- [ ] T130. (2027-01-02, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Karışımları Ayırma (3B Simülasyon)** `Fen/karisimayirma3d.html` (`fen-karisim-ayirma-3d`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T129. (2027-01-02, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Maddenin Hâlleri (3B Simülasyon)** `Fen/maddehalleri3d.html` (`fen-madde-halleri-3d`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T128. (2027-01-02, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Maddenin Özellikleri (3B Simülasyon)** `Fen/maddeozellikleri3d.html` (`fen-madde-ozellikleri-3d`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T127. (2027-01-01, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Yeşil test kalktı + Simülasyonlar kartı:** TEST40 ile portala gir → Haftalık Çalışma Sayfaları'nda "Yeşil test" yazmamalı, yalnız Avcı sayfaları görünmeli → Fen Bilimleri → Etkinlikler'in başında "🔬 Simülasyonlar" kartında 4, Sosyal Bilgiler'de 3 simülasyon olmalı → birini aç, bitir → "✓ Bitirdin" yazmalı.
- [ ] T126. (2027-01-01, **yayında** — öğretmen onayıyla, portal `b4bec29`; 2027-01-01'de öğretmen kartın canlıda göründüğünü bildirdi; kalan: "Yıldızlar →" düğmesi, başka sekmede görünmemesi ve 4 gün sonra kalkması) **Ana sayfada Ayın Yıldızları kartı:** Aralık yıldızları (11 satır) ve veli raporları (39 satır) 2027-01-01'de tabloya eklendi, dosyayla karşılaştırıldı (fark yok). TEST40 ile portala gir → adının yanında (telefonda altında) ilk üç, en çok gelişen ve onur listesi görünmeli → "Yıldızlar →" sekmeyi açmalı → başka sekmede kart görünmemeli → 4 gün sonra ana sayfadan kalkmalı.
- [ ] T125. (2026-12-31, portal `1a7ef8a` gönderildi; canlıda denenmedi) **Etkinlik arama kutusu:** TEST40 ile portala gir → "Derslerim" başlığının sağında (telefonda altında) "Etkinlik ara…" kutusu görünmeli → "kesir" yaz → sonuçlar çıkmalı → "Aç" etkinliği açmalı → portala dön, × düğmesi ders kartlarını geri getirmeli. Arama defter notlarını bulmaz.
- [x] T124. (2026-12-31, **yayında**; öğretmen aynı gün TEST40 ile girdi, kutlama kartı açıldı; kar düğmesi ve etkinlik içi ayrıca bildirilmedi) **Yeni yıl kartı ve kar:** 4 Ocak sonuna kadar denenmeli, sonra kendiliğinden kapanır. TEST40 ile portala gir → "Mutlu Yıllar" kartı açılmalı, düğmesiyle kapanmalı → kar yağmalı → adın altındaki "❄️ Kar: açık" düğmesi karı durdurmalı → bir etkinlik açılınca kar görünmemeli. Kart aynı cihazda günde bir kez açılır.
- [ ] T123. (2026-12-30, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Doğal afetler beş defter notu:** TEST40 ile portala gir → Sosyal Bilgiler → defter notları → Deprem, Sel, Çığ ve Heyelan, Fırtına-Hortum-Yıldırım, Erozyon bu sırayla görünmeli, her biri açılmalı; eski "Doğal Afetleri Tanıyorum" ve "Afetlere Hazırlanıyorum" görünmemeli. Öğretmen panelinde 📍 İşlenen konular bölümünde de beş yeni not olmalı.
- [ ] T122. (2026-12-27, **yayında** — öğretmen onayıyla; yeni tarih 2027-01-01'de yayınlandı (portal 197b6a7); TEST40 ile denenmedi) **Deneme-4 portalda:** TEST40 ile portala gir → "📝 Deneme Sınavları" → en üstte Deneme Sınavı - 4 (10 Ocak Pazar 16:00–21:00; 2027-01-01 kararıyla ~~3 Ocak~~) görünmeli; basınca "Sınav giriş saati henüz başlamadı" yazmalı. 10 Ocak 21:00'den sonra "📊 Deneme Sonucum"da Deneme Sınavı 4 en üstte çıkmalı (TEST40 yalnız kendi kaydını görür).
- [ ] T121. (2026-12-27, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Tren Yolda** `Muzik/trenyolda.html` (puansız; hız ve gürlük, kitap s. 38-39): TEST40 ile portala gir → "Müzik" kartında "Tren Yolda 🚂" görünmeli → açılmalı, "İzle ve dinle"de ses gelmeli → Gürlük istasyonunda en hafif ses de duyulmalı → «Portala Dön» → "Çalışmayı bitirdim — bildir" çalışmalı; puan satırı beklenmez. Akıllı tahtada `Baski/Müzik` kopyasıyla ses ve kollar denenmeli.
- [ ] T120. (2026-12-27, **yayında** — öğretmen onayıyla; canlıda TEST40 ile denenmedi) **Deneme yanlışlarına her cihazda bakma:** TEST40 ile portala gir → "📊 Deneme Sonucum" → sınavı seç → "🔍 Yanlışlarıma ve boşlarıma bak" → açılan sayfada "Yanlışlarımı ve boşlarımı sırayla gör". Deneme-3'te çözüm de çıkmalı. TEST40 yalnız kendi (giriş kodu TEST40 yazılmış) sınav kaydını görür; kayıt yoksa düğme çıkmaz. Yeni deneme eklenince `DenemeSinavi.gs` içindeki `DNM_SINAVLAR_` listesine de yazılmalı.
- [x] T119. (2026-12-27, **yayında**; öğretmen aynı gün TEST40 ile denedi, ikisi de açılıyor; tahta ve ses denemesi bildirilmedi) **Ritim Adımı ve Nota Atölyesi ders kitabına göre yenilendi** (`Muzik/ritimadimi.html`, `Muzik/notaatolyesi.html`; puansız): sınıfta anlaşılmadığı için Ritim Adımı 9 istasyonluk İzle → Birlikte yap → Sıra sende akışına geçti (kitap s. 20–33) + şarkı bağlantıları. Kontrol: tahtada `Baski/Müzik` kopyasını aç, 1. istasyon "Göster" sesi duyulmalı → 3. istasyonda 4 vuruş için 4 ses gelmeli → 8. istasyonda heceler sesle birlikte parlamalı; beş YouTube şarkısını derste açmadan bir kez dinle. TEST40 ile portaldan Müzik kartı → ikisi de açılmalı.
- [ ] T118. (2026-12-27, hazır, denenmedi) **Sizin Orada Ne Diyorlar?** `Kitaplar/sizin-orada-ne-diyorlar.html` (`kitap-sizin-orada-ne-diyorlar`, 81 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (41) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T117. (2026-12-27, hazır, denenmedi) **Siz Var Ne Demek?** `Kitaplar/siz-var-ne-demek.html` (`kitap-siz-var-ne-demek`, 81 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (41) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T116. (2026-12-27, hazır, denenmedi) **Masal Masal İçinde** `Kitaplar/masal-masal-icinde.html` (`kitap-masal-masal-icinde`, 108 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (54) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli. (2027-01-02: öğretmen denedi, cevaplar kaydediliyor; ana fikir bölümü baştan soruyordu, beş kitapta düzeltildi → yeniden aç: çözülen ana fikir adımları gelmemeli.)
- [ ] T115. (2026-12-27, hazır, denenmedi) **Hani Derler Ya** `Kitaplar/hani-derler-ya.html` (`kitap-hani-derler-ya`, 85 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (43) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T114. (2026-12-27, hazır, denenmedi) **Cumhuriyetin İlk Sabahı** `Kitaplar/cumhuriyetin-ilk-sabahi.html` (`kitap-cumhuriyetin-ilk-sabahi`, 86 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (43) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T113. (2026-12-27, hazır, denenmedi) **Cool Olma Kendin Ol** `Kitaplar/cool-olma-kendin-ol.html` (`kitap-cool-olma`, 57 soru): TEST40 ile portaldan Birlikte Okuduklarımız listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → soruların yarısını (29) çözünce menünün en altında çıkan "Bitir / karnemi gör" (önce görünmemeli) → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T112. (2026-12-26, **yayında** — öğretmen onayıyla; canlıda denenmedi) **Küp, Küre ve Silindir çizimi** `GorselSanatlar/kupkuresilindir.html` (541 KB). Kontrol: telefonda TEST40 koduyla gir → Görsel Sanatlar kartı → "Küp, Küre ve Silindir" → 1. seviyede sonuna kadar git (5. adımda üç cismin tonu, 6. adımda düşen gölgeler çıkmalı) → 4. seviyeyi (Usta eskizi) aç, 2. adımda küre çokgen, koni üçgen görünmeli → 5. seviyede boya kalemi düğmesini de dene. Not: 3. seviyeden sonra dördüncü cisim olarak **koni** ekleniyor, sayfanın adında yok.
- [ ] T111. (2026-12-26, **yayında** — öğretmen onayıyla; canlıda denenmedi) **Gölgeli Elma çizimi** `GorselSanatlar/golgelielma.html` (859 KB). Kontrol: telefonda TEST40 koduyla gir → Görsel Sanatlar kartı → "Gölgeli Elma" → 1. seviyede birkaç adım ilerle (5. adım "Masanın kenarı" elmadan sonra gelmeli) → 5. seviyeyi (Ressam işi) aç, hem kara kalem hem boya kalemi sürümü çizilsin. **Akıllı tahtada ilk açılış süresini ölç:** 859 KB, okul internetinde birkaç saniye sürebilir; Drive'la tek dosya olarak da taşınabilir.
- [ ] T110. (2026-12-26, **yayında** — onay alınmadan çıktı, günlüğe bakın; canlıda denenmedi) **Enerji Tasarrufu çizimi** `GorselSanatlar/enerji.html`
  (658 KB, puansız — sonuç kaydı yok, yalnız "bitirdim" bildirimi): TEST40 ile portaldan **Görsel Sanatlar**
  kartını aç → listede "Enerji Tasarrufu 💡" görünmeli → aç → **1. seviye**de "Başla" → adımlar sırayla çizilmeli
  (Adım 1/6 "Ampulün camı") → **5. seviye (Ressam işi)** seç → kurşun kalemle gölgeli resim çıkmalı →
  "Kara kalem / Boya kalemi" ve "Tam ekran" çalışmalı → "Çalışmayı bitirdim — bildir" düğmesi iş görmeli.
  **Akıllı tahtada süre ölç:** dosya 656 KB, okul internetinde ilk açılış birkaç saniye sürebilir.
  Bilgisayarda (Edge) 1. ve 5. seviye denendi, çizim motoru çalışıyor; telefon ve tahta denemesi öğretmende.
- [ ] T109. (2026-12-26, hazır, denenmedi) **35 soru resmi çizildi, öğretmen onayladı; baskıda denenmedi.** On konunun kâğıdı yeniden basıldı (doluluk %83–97, taşma yok) ve artık 59 soru resminin 59'u yerinde, boş yer tutucu kalmadı: Kat Problemleri, Hareket Problemleri, Birim Fiyat, Eşitleme ve Ortalama, Aralık ve Ağaç Dikme, Örüntü ve Takvim, Kesirleri Tanıma, Kesirleri Karşılaştırma, Maddenin Hâlleri, Isı ile Hâl Değişimi. Zayıf çıkan iki resim yeniden çizdirildi (nöbet çizelgesi → duvar panosu + çocuk; alışveriş fişi → yırtık kenarlı, çizgili fiş). Kontrol: bir kâğıt basılıp 20–22 mm'lik resimler fotokopide okunuyor mu, çizgiler kayboluyor mu. Kaynak PNG'ler `Baski/_Kaynaklar/<Ders>/<Konu>/resim/` altında (depoya gitmez), istemler aynı klasörde `istem-soru-resimleri.txt`.
- [ ] T108. (2026-12-25, hazır, denenmedi) **Pano Ustası: Bölüm Kaç Basamaklı?** `Matematik/bolumbasamaksayisi.html` (`mat-bolum-basamak`, 16 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T107. (2026-12-25, hazır, denenmedi) **Yardım Masası: Form Doldurma** `Turkce/formdoldurma.html` (`tr-form-doldurma`, 16 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T106. (2026-12-25, hazır, denenmedi) **Üç kes-yapıştır sayfası baskıda denenmedi:** Teknolojinin Dünü ve Bugünü (85 mm), Teknolojide Güvenlik (75 mm), Mıknatısların Kullanım Alanları (60 mm). Her birinden bir sayfa basılıp kontrol: çizgiler kesmeye yetecek kalınlıkta mı, boyut defter sayfasına oturuyor mu, 39 öğrenci için kaç kopya gerekiyor. Kaynak PNG'ler `Baski/_Kaynaklar/` altında (depoya gitmez); dizim dosyaları `tools/kes-yapistir/` içinde (main 7821663).
- [ ] T105. (2026-12-25, yayında, canlıda denenmedi) **16–19. hafta için yedi defter notu** (main a091cac; Actions yeşil, yedi resim de canlıda 200 döndü): `tr-olay-sirasi`, `tr-turemis-sozcukler`, `mat-carpma-bolme-iliskisi`, `mat-bolme-problemleri`, `fen-miknatis-kullanim`, `sos-teknoloji-dun-bugun`, `sos-teknoloji-guvenlik`. Kontrol: telefonda `materyaller.html` → her dersin defter notu listesinde yeni not görünmeli ve açılmalı (dosyalar 2,4–2,9 MB, yavaş açılabilir). **Öğrenci portalındaki defter listesine henüz gitmedi** — portal dalında `katalog-esitle.mjs` çalıştırılmadı (ayrı onay gerekir).
- [ ] T104. (2026-12-24, hazır, denenmedi) **Güvenli Kullanım Ekibi** `Sosyal/teknolojiguvenlik.html` (`sos-teknoloji-guvenlik`, 10 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T103. (2026-12-24, hazır, denenmedi) **Isı Mutfağı: Hâl Değişimi** `Fen/isiyladegisim.html` (`fen-isi-ile-degisim`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T102. (2026-12-24, hazır, denenmedi) **Şerit Terazisi: Kesirleri Karşılaştır** `Matematik/kesirkarsilastirma.html` (`mat-kesir-karsilastirma`, 11 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T101. (2026-12-24, hazır, denenmedi) **Sözcük Fidanlığı: Türemiş Sözcükler** `Turkce/turemissozcukler.html` (`tr-turemis-sozcukler`, 11 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T100. (2026-12-24, hazır, denenmedi) **Zaman Makinesi Müzesi: Dün ve Bugün** `Sosyal/teknolojidunbugun.html` (`sos-teknoloji-dun-bugun`, 10 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T99. (2026-12-24, hazır, denenmedi) **Tanecik Laboratuvarı: Maddenin Hâlleri** `Fen/maddeninhalleri.html` (`fen-maddenin-halleri`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T98. (2026-12-24, hazır, denenmedi) **Kesir Pastanesi: Tanı ve Oku** `Matematik/kesirleritani.html` (`mat-kesirleri-tanima`, 11 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T97. (2026-12-24, hazır, denenmedi) **Zaman Şeridi Atölyesi** `Turkce/olaysirasi.html` (`tr-olay-sirasi`, 10 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T96. (2027-01-01, yeni sorular ve 12 resim yayında (main ad9461b), TEST40 ile denenmedi) **Deneme-4: 80 yazılı soru** (~~main c4bc77c~~ — Fen soruları
  denetimden geçip düzeltildi, Pages yeşil):
  `deneme.html?id=deneme-4` → "Öğretmen girişi" → kod `OGRETMEN2026` → "Kontrol Modunda Hemen Sınava Gir".
  Kontrol: dört sekmede de 20 soru gelmeli (Fen dâhil); mıknatıs çizimi, afet krokisi, hava gözlem grafiği ve
  bölme tabloları net okunmalı; 3. sınavdan devralınan resimler (`../deneme-3/resimler/...`) açılmalı.
  **Telefonda da bakılmalı** (uzun okuma metinleri ve tablolar taşmamalı). Sınav 10 Ocak 2027 Pazar (~~3 Ocak~~)
  16:00–21:00 arası açık (2026-12-25 düzeltmesi: ~~4 Ocak~~, denemeler pazar günü yapılıyor);
  kontrol modu randevu kilidini dinlemez. Portaldaki deneme listesine 2026-12-27'de eklendi (T122);
  ana sayfa doğrudan portala yönlendirdiği için oradaki bağlantı değiştirilmedi.
  Doğrulanması gereken iki kazanım kodu: 18. soru (sözlük sırası) ve 19. soru (birçok / her şey yazımı).
- [ ] T95. (2026-12-24, hazır, sınıfta denenmedi) **Elle kâğıtların tahta sürümü** — portal işi değil, akıllı tahta işi.
  Dört yeni dosya bilgisayarınızda `Baski/` içinde, kâğıdın yanında duruyor:
  Matematik → Çarpma Problemleri → "Çarpma Atölyesi (etkinlik - tahta).html";
  Matematik → Çarpma İşlemi → "Çarpma İşlemi Ev Ödevi (ödev - tahta).html";
  Matematik → Toplama ve Çıkarma Problemleri → "Problem Atölyesi Şemayla Çöz (etkinlik - tahta).html";
  Türkçe → Atasözleri → "Atasözleri ve Deyimler Değerlendirme (değerlendirme - tahta).html".
  Tahtada birini açıp bir bölüme girin; boşluk tuşuna basınca cevaplar tek tek açılmalı, H hepsini açmalı.
  Yazılar uzaktan okunuyor mu, bir ekrana sığıyor mu — asıl bakılacak yer bu.
- [ ] T94. (2026-12-24, yayında, canlıda denenmedi) **Gece, Gündüz ve Saatler (3B) artık takipte** — R1–R4'ün son
  etkinliği: TEST40 ile portala gir → Fen → Gece, Gündüz ve Saatler. Üst şeritte her ekranda **🏁 Bitir / karnemi gör**
  düğmesi durmalı. Uzay Görevleri'nden birkaç soru cevapla (bilerek biri yanlış olsun), sonra Bitir'e bas; alttaki
  "Kazanım Karnem" doğru/yanlış/boş sayısını göstermeli. Öğretmen panelinde sonuç **25 soru üzerinden** düşmeli ve
  yanlış cevap doğru sayılmamalı (bu hata bulunup düzeltildi). Sayfayı kapatıp yeniden aç: cevapladığın sorular
  kilitli gelmeli. 3B Dünya hâlâ parmakla döndürülebilmeli — asıl bakılacak yer burası, simülasyon bozulmasın.
- [ ] T93. (2026-12-24, yayında, canlıda denenmedi) **Mıknatıs Deney Atölyesi'ne "Engel Deneyi"** (8 → 12 deney):
  TEST40 ile portala gir → Fen → Mıknatıs Deney Atölyesi. Girişte artık dört istasyon olmalı, sonuncusu 🚧 **Engel
  Deneyi**. Dört deneyi de yap: ince kâğıt, plastik tabak, su dolu cam bardak (ataş suyun içinde, mıknatıs dışarıda),
  kalın kitap yığını (ataş kıpırdamaz). Mıknatısı parmakla sürükleyerek de, "Düğmelerle oyna" altındaki düğmeyle de
  çalışmalı. Sonunda "Karnemi gör" → 12 satır görünmeli ve öğretmen panelinde sonuç 12 üzerinden düşmeli.
  Daha önce bu etkinliği bitirmiş öğrencinin eski 8 cevabı silinmez; yalnız yeni 4 deney açık kalır.
- [ ] T92. (2026-12-24, yayında, canlıda denenmedi) **Etkinlik kartlarında mini resimler** (134 etkinlik):
  TEST40 ile portala gir → Ana sayfadaki etkinlik kartlarının üstünde ve ders sayfalarındaki etkinlik
  satırlarının solunda artık tek renkli simge değil, konuya uygun renkli küçük resim görünmeli. Telefonda da
  bakılmalı. Resmi yüklenmeyen varsa orada eski simge çıkar, sayfa bozulmaz. Göze batan ya da konuya
  uymayan bir resim görürseniz adını söyleyin, yeniden çizdiririm.
- [ ] T91. (2026-12-26: **BU DENEME GEÇERSİZ — sayfa yayından kaldırıldı**, öğretmen kararı, A40. Cuma denenmesin;
  öğretmen onayı yayına gidince bu madde silinecek. Konuların kendi kartları duruyor, onların denemesi T89'da.)
  (2026-12-24, yayında, canlıda denenmedi) **Görsel Sanatlar: toplu çizim kitabı** (17,8 MB tek dosya):
  `GorselSanatlar/adimadimcizim.html` — 35 konu, 9 bölüm (Çizim atölyesi, Doğayı çiz, Işık/gölge/ton, İnsan ve
  portre, Anadolu ve Türk motifleri, Perspektif ve manzara, Yapılar, Doğayı koru, Belirli Gün ve Haftalar +
  "Kendi fotoğrafından çiz"). TEST40 ile portalda aç → menüden bir konu seç → seviye düğmeleri, Kara kalem/Boya
  kalemi, Tam ekran, İleri/Geri ve «◀ Menü» çalışmalı → «Portala Dön» → "Çalışmayı bitirdim — bildir" çalışmalı.
  **Dikkat:** dosya büyük, okul internetinde ilk açılış yavaş olabilir — akıllı tahtada süreyi ölç; yavaşsa
  bölünür ya da gizlenir (ayrı ayrı 13 etkinlik zaten yayında, bkz. T90).
- [ ] T90. (2026-12-24, yayında, canlıda denenmedi) **Görsel Sanatlar: 12 yeni adım adım çizim** (main 22253b4,
  Pages yeşil): 23 Nisan, Ağaçlar, Çömlek Ustası, Dağlar Arasında Köy, Hatayi Çiçeği, Hayat Ağacı Motifi,
  İki Kaçış Noktası, Isınma (Çizgi/Ton/Doku), Nasrettin Hoca, Portre (Yüz Oranları), Şekilden Forma,
  Uzayıp Giden Sokak + Dokulu Baykuş 2. sürümle güncellendi. TEST40 ile portala gir → "Görsel Sanatlar" kartı
  **13 etkinlik** göstermeli, hepsi listede olmalı → birkaçını aç: seviye düğmeleri, Kara kalem/Boya kalemi,
  Tam ekran ve İleri/Geri çalışmalı → «Portala Dön» → "Çalışmayı bitirdim — bildir" çalışmalı; puan beklenmez.
  Akıllı tahtada da dene (asıl kullanım yeri orası). Sitede `kutuphane.html` → Görsel Sanatlar'da 13 kart görünmeli.
- [ ] T89. (2026-12-24, hazır, denenmedi) **"Sanat ve Müzik" ikiye ayrıldı: Görsel Sanatlar + Müzik** (A36):
  TEST40 ile portala gir → Derslerim'de **iki ayrı kart** görünmeli: mor "Görsel Sanatlar" (1 etkinlik: Dokulu
  Baykuş ✏️ — 2026-12-24'te 12 çizim daha eklendi, bkz. T90) ve turkuaz "Müzik" (2 etkinlik: Nota Atölyesi 🎵,
  Ritim Adımı 🥁) → hepsi portal içinde açılmalı,
  ses/çizim çalışmalı → «Portala Dön» → "Çalışmayı bitirdim — bildir" çalışmalı; puan satırı beklenmez. Ana sayfada
  ders süzgecinde "Görsel Sanatlar" ve "Müzik" ayrı ayrı çıkmalı. Sitede `kutuphane.html` ve `materyaller.html`
  sayfalarında da iki ayrı bölüm olmalı. Bu madde T64 ve T66'nın yerine geçer (yollar değişti).
- [ ] T88. (2026-12-24, yayında, canlıda denenmedi) **Deneme-3: 80 yazılı soru** (main 9e5e863, Pages yeşil):
  `deneme.html?id=deneme-3` → "Öğretmen girişi" → kod `OGRETMEN2026` → "Kontrol Modunda Hemen Sınava Gir".
  Kontrol: sorular resim değil **yazı** olarak gelmeli; şıkka dokununca şık mavi olmalı ~~ve sağdaki optik
  form ile alttaki çubuk aynı harfi göstermeli~~ (2026-12-26: işaretleme yalnız şıkkın üstünde; Türkçe 20 soru ve resimler yenilendi); tablo, grafik, kroki ve sayı doğrusu net çizilmeli;
  12 resim (1, 4, 7, 41, 49, 51, 59, 61, 63, 74 gibi sorularda) açılmalı. Matematikte sağdaki karalama alanı
  görünmeli, öbür derslerde görünmemeli. "Sınavı Bitir ve Gönder" → karne; sınav saati geçtikten sonra
  "yanlışlarıma bak"ta doğru şık yeşil, öğrencininki kırmızı ve altında **çözüm** yazmalı. **Telefonda da
  bakılmalı** (uzun okuma metinleri ve tablolar taşmamalı). Sınav 27 Aralık Pazar 16:00–21:00 arası açık
  (2026-12-25 düzeltmesi: ~~28 Aralık~~, 28'i pazartesiydi);
  kontrol modu randevu kilidini dinlemez. Portalda da bakılmalı (portal 655adc5, aktarım yeşil): TEST40 ile gir →
  ana sayfada "📝 Deneme Sınavları" → en üstte "4. Sınıf Genel Deneme Sınavı - 3 · 27 Aralık Pazar 16:00–21:00"
  çıkmalı; sınav bittikten sonra "📊 Deneme Sonucum"da deneme-3 görünmeli. Not: cevaplar ve çözümler site dosyalarında açık duruyor
  (öğretmenin 2026-12-24 kararı: şifreleme yapılmadan yayınlandı).
- [ ] T87. (2026-12-24, yayında, canlıda denenmedi) **Aylık Portal Karnem** (portal f586d26, aktarım yeşil):
  TEST40 ile portala gir → sol menüden **Raporlarım** → "📊 Aylık Portal Karnem" kartı görünmeli. Kontrol:
  ay düğmeleri (Aralık / Kasım…) tıklanınca içerik değişmeli; "gün çalıştın / etkinlik bitirdin / defter notu
  işaretledin" sayıları TEST40'ın kendi kayıtlarıyla uyuşmalı; doğruluk yüzdesi yanında söz (Harika / İyi /
  Biraz daha tekrar) yazmalı; ders çubukları yüksekten düşüğe sıralı olmalı; "Tekrar etmen iyi olur"da en çok
  3 çalışma çıkmalı ve tıklayınca etkinlik açılmalı. Hiç kaydı olmayan bir ay seçilirse "Bu ay henüz kayıt
  yok" gibi boş mesaj çıkmalı, hata değil. Telefonda da bakılmalı. Not: karne yeni veri toplamaz, var olan
  tablolardan anlık hesaplanır; ay sonunda elle iş yoktur.
- [ ] T85. (2026-12-24, yayında, canlıda denenmedi) **17. hafta defter notları** (`Turkce/tr-siir-ana-duygu.png`,
  `Turkce/tr-5n1k.png`, `Sosyal/sos-teknolojik-urunler.png`; main a53c863, portal 066fe0a, aktarımlar yeşil):
  TEST40 ile portala gir → Defter Notlarım → Türkçe'de "Şiir ve Ana Duygu" ve "5N 1K", Sosyal Bilgiler'de
  "Teknolojik Ürünler" görünmeli, "Henüz sınıfta işlenmedi" yazmalı, resme dokununca büyümeli. Sitede
  `materyaller.html` içinde de görünmeli. Konu işlenince öğretmen panelinden 📍 İşlenen konulardan işaretle.
  Basılı kes-yapıştır PDF'leri `Baski/` altında hazır (Türkçe iki konu, Sosyal bir konu, Fen Kütle ve Hacim).
- [ ] T86. (2026-12-24, yayında, canlıda denenmedi) **Köprü Ustaları: Bağlaçlar** `Turkce/baglaclar.html` (`tr-baglaclar`, 12 soru) + defter notu `Turkce/DefterNotlari/tr-baglaclar.png`: TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T84. (2026-12-24, hazır, denenmedi) **Etkileşimli tatbikat** `Sosyal/depremokulu.html` (`sos-deprem-okulu`, 10 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T83. (2026-12-23, hazır, denenmedi) **Türkiye 3B Coğrafya Atlası · v21** `Sosyal/cografyaatlasi.html` (`turkiye-mersin-cografya-3b`, 20 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T82. (2026-12-23, hazır, denenmedi) **Haber Masası: 5N 1K** `Turkce/besnbirk.html` (`tr-5n1k`, 10 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T81. (2026-12-23, hazır, denenmedi) **Şiir Defteri: Ana Duyguyu Bul** `Turkce/siiranaduygu.html` (`tr-siir-ana-duygu`, 10 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T80. (2026-12-23, hazır, denenmedi) **Teknoloji Müzesi: Ürünleri Sınıflandır** `Sosyal/teknolojikurunler.html` (`sos-teknolojik-urunler`, 11 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T79. (2026-12-23, hazır, denenmedi) **Toplu Taşıma Takımı** `Trafik/toplutasima.html` (`trafik-toplu-tasima`, 9 soru): TEST40 ile portaldan Trafik Güvenliği listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T78. (2026-12-23, hazır, denenmedi) **Adalet Terazisi: Eşitlik ve Adalet** `Insanhaklari/adaletesitlik.html` (`ih-adalet-esitlik`, 10 soru): TEST40 ile portaldan İnsan Hakları, Yurttaşlık ve Demokrasi listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T77. (2026-12-23, hazır, denenmedi) **Fırın Kardeşler: Çarpma, Bölme ve Problemler** `Matematik/bolmeproblemleri.html` (`mat-bolme-problemleri`, 12 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T76. (2026-12-23, hazır, denenmedi) **Mıknatıs Dedektifleri: Kullanım Alanları** `Fen/miknatiskullanim.html` (`fen-miknatis-kullanim`, 10 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T75. (2026-12-23, hazır, denenmedi) **Ölçüm Laboratuvarı: Kütle ve Hacim** `Fen/kutlehacim.html` (`fen-kutle-hacim`, 12 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T74. (2026-12-23, hazır, denenmedi) **Denge Atölyesi: Eşitlik** `Matematik/esitlik.html` (`mat-esitlik`, 12 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T73. (2026-12-24 yenilendi, hazır, denenmedi) **Pastanede Paylaştırma** `Matematik/bolme-pastanesi.html` (`mat-bolme-pastanesi`, **12 soru**): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli. Ayrıca: 1. görevde bilerek bir yanlış yap, "Devam"a bas → 2. görevde canlar **❤️❤️❤️** olmalı (can düzeltmesi). Telefondan da aç: tepsiler ve tabaklar sayılabilmeli.
- [ ] T70. (2026-12-22, hazır, denenmedi) **Madde Dedektifleri: Özellikleri Keşfet** `Fen/maddeozellikleri.html` (`fen-madde-ozellikleri`, 16 soru): TEST40 ile portaldan Fen Bilimleri listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T69. (2026-12-22, hazır, denenmedi) **Portakal Deposu: Zihinden Bölme ve Tahmin** `Matematik/zihindenbolmetahmin.html` (`mat-zihinden-bolme-tahmin`, 16 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T68. (2026-12-22, yayında, denenmedi) **Portal "Yarım kaldı" düzeltmesi** (portal f193289, Apps Script aktarımı başarılı): 13 Aralık'tan beri cevap kaydından sonra portal kodu hata veriyordu (cevaplar kaydediliyordu). TEST40 ile portala gir → cevap defterli bir etkinlikte (ör. Bölme Ustaları) 2 soru cevapla → "✅ Cevapların öğretmenine kaydedildi (2 soru)" yazmalı → «Portala Dön» → etkinlik kartında turuncu **"Yarım kaldı"** etiketi görünmeli.
- [ ] T67. (2026-12-20, yayında, denenmedi) **Sosyal defter notu "Türkiye ve Mersin Haritaları"** (main b0ad059, portal e553a48, Apps Script aktarımı başarılı): TEST40 ile portala gir → Defter Notlarım → Sosyal Bilgiler → "Hava Olaylarını Gözlemliyorum" ile "Yeryüzü Şekilleri" arasında görünmeli, "Henüz sınıfta işlenmedi" yazmalı, resme dokununca büyümeli. Sitede `materyaller.html` Sosyal bölümünde de görünmeli. Konu işlenince öğretmen panelinde 📍 İşlenen konulardan işaretle.
- [ ] T65. (2026-12-20, öğrenci isteği; 21:00'den sonra yayında, canlıda denenmedi) **Deneme karnesinde "Yanlışlarıma bak"** `deneme.html`: TEST40 ile denemeyi bitir → sınav kapanmadan önce karnede soru soru cevaplar gizli, "kapanınca görebilirsin" notu görünmeli → kapanış saatinden sonra aynı cihazda aynı ad/soyad/sınıfla gir → karne açılmalı (sınava tekrar girilmemeli) → yanlış/boş kutuya dokun: soru görseli + "Senin cevabın / Doğru cevap" görünmeli → "Yanlışlarımı ve boşlarımı sırayla gör" ile Önceki/Sonraki çalışmalı. Telefonda ve tahtada dokunarak dene. Yerel: sahte öğrenciyle 17:00 (gizli) ve 21:30 (açık) denendi, öğretmen kontrol modu açık.
- [~] T66. (2026-12-20; **2026-12-24: T89'a taşındı**, yol `Muzik/ritimadimi.html` oldu) ~~**Ritim Adımı** `Atolye/ritimadimi.html`~~ (puansız, A36): TEST40 ile portala gir → "Sanat ve Müzik" kartında "Ritim Adımı 🥁" görünmeli → portal içinde açılmalı, ses gelmeli → Yankı'da Boşluk tuşuyla 4 vuruş 4 yeşil vermeli → Ritim Bestecisi'nde ritim yazıp "Dinle" çalışmalı → akıllı tahtada Tahta Modu + kanon denenmeli → «Portala Dön» → "Çalışmayı bitirdim — bildir" çalışmalı; puan satırı beklenmez.
- [~] T64. (2026-12-19; **2026-12-24: T89'a taşındı**, yol `Muzik/notaatolyesi.html` oldu) ~~**Sanat ve Müzik kartı + Nota Atölyesi** `Atolye/notaatolyesi.html`~~ (puansız, A36): TEST40 ile portala gir → Derslerim'de mor "Sanat ve Müzik" kartı görünmeli → Nota Atölyesi portal içinde açılmalı, piyanodan ses gelmeli → «Portala Dön» → "Çalışmayı bitirdim — bildir" düğmesi çalışmalı; öğretmen panelinde puan/sonuç satırı beklenmez.
- [ ] T63. (2026-12-19, hazır, denenmedi) **Trafik Dedektifleri | TG.4.1.1** `Trafik/temelkavramlar.html` (`trafik-temel-kavramlar`, 14 soru): TEST40 ile portaldan Trafik Güvenliği listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T62. (2026-12-19, hazır, denenmedi) **İnsan Hakları – Hak, Özgürlük ve Sorumluluklarımız** `Insanhaklari/hakozgurluksorumluluk.html` (`insan-hak-ozgurluk-sorumluluk`, 15 soru): TEST40 ile portaldan İnsan Hakları, Yurttaşlık ve Demokrasi listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T61. (2026-12-19, hazır, denenmedi) **Zaman Yolcusu: Büyüme Macerası** `Insanhaklari/cocukveyetiskinfarklar.html` (`insan-hak-cocuk-yetiskin`, 16 soru): TEST40 ile portaldan İnsan Hakları, Yurttaşlık ve Demokrasi listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T60. (2026-12-19, hazır, denenmedi) **Millî Mücadele Yolculuğu (1918–1923)** `Sosyal/millimucadele.html` (`sos-milli-mucadele`, 40 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T59. (2026-12-19, hazır, denenmedi) **Türk Kültürünü Keşfediyorum!** `Sosyal/millikultur.html` (`sos-milli-kultur`, 140 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T58. (2026-12-19, hazır, denenmedi) **Kurtuluş Yolu — Tarihin İzinde** `Sosyal/kurtulus.html` (`sos-kurtulus`, 150 soru): TEST40 ile portaldan Sosyal Bilgiler listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T57. (2026-12-19, hazır, denenmedi) **Ünite Değerlendirmesi: Çarpma ve Bölme** `Matematik/mat-carpma-bolme-sinav.html` (`mat-unite3-degerlendirme`, 24 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T56. (2026-12-19, hazır, denenmedi) **Anlatım Ustaları: Karşılaştır, Benzet, Örnek Ver** `Turkce/benzetmeorneklendirme.html` (`tr-benzetme-orneklendirme`, 16 soru): TEST40 ile portaldan Türkçe listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T55. (2026-12-19, hazır, denenmedi) **Renk Renk Sınıfımız: Farklılıklara Saygı** `Insanhaklari/farkliliklarasaygi.html` (`insan-hak-farklilik-saygi`, 16 soru): TEST40 ile portaldan İnsan Hakları, Yurttaşlık ve Demokrasi listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T54. (2026-12-19, hazır, denenmedi) **Trafik Kahramanları: Meslekler ve Kurumlar** `Trafik/trafikmeslekleri.html` (`trafik-meslek-kurum`, 16 soru): TEST40 ile portaldan Trafik Güvenliği listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → "Bitir / karnemi gör" → `ETKINLIK_CEVAPLARI`nda soru satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli.
- [ ] T53. (2026-12-19, yayında, canlıda denenmedi) **Ana sayfa + duyuru düzeltme:** TEST40 ile gir → ana sayfada "Haftalık Çalışma Sayfaları" kutusunda üstte sarı "📎 Sınıfa getir" çubuğu (pazartesi 12:00'ye kadar yanında yanıp sönen "⚠️ Pazartesi getir!"), altta ayrı "🏠 Evde" çubuğu → Günlük Görevler'de görev başlığı bir kez yazmalı, iç kutu olmamalı. Öğretmen paneli → Duyurular → yayındaki duyuruda "✏️ Düzelt" → bir kelime değiştir → "💾 Düzeltmeyi kaydet" → "✅ … düzeltildi" → portal yenilenince düzeltilmiş metin görünmeli. Yerel: sahte veriyle önizleme (geniş ekran + telefon); Playwright yok, portal-sonuc-testi çalıştırılamadı; Actions aktarımları (öğrenci + öğretmen) başarılı.
- [ ] T52. (2026-12-18, yayın onaylı) **Bölme Atölyesi** `Matematik/bolmeatolyesi.html` (`mat-bolme-atolyesi`, 10 soru): TEST40 ile portaldan Matematik listesinden aç → 2 soru çöz → kapat, yeniden aç: 1–2. kutular dolu, 3. sorudan devam etmeli → "Bitir, karnemi gör" → `ETKINLIK_CEVAPLARI`nda b1–b2 satırları, `ETKINLIK_SONUCLARI`nda bir satır görünmeli. Ödev bitince "Serbest alıştırma" açılır (kaydedilmez). Yerel: sahte portalda 10/10 + kayıtlı 2 soru atlandı; portal-sonuc-testi 88/88.
- [ ] T36. (2026-12-12, yayında) Deneme sınavı `deneme.html?id=deneme-1`: giriş ekranı açılmalı (sınıf + ayrı AD/SOYAD, büyük harf) → gir, 2 soru işaretle → "Ara Ver ve Çık" → aynı adla tekrar gir: "2. oturum / 2", cevaplar ve kalan süre korunmuş, Ara Ver düğmesi yok → bitir → `DENEME_DENEME_1` sekmesinde satır görünmeli. Aynı adla tekrar girince "daha önce bitirdin" demeli. Yerel test 34/34 geçti. Sınav Pazar 13.12 16:00–21:00 (21:00 kesin bitiş). 12.12: canlı portalda doPost YOKTU (sonuçlar kaydedilmiyordu) → portal dalına `DenemeSinavi.gs` eklendi, canlı yoklama geçti; `sunucuDevamKaydi: true`. Öğretmen: Apps Script > Proje ayarları > Komut dosyası özellikleri > `DENEME_OKUMA_KODU` ekle; sonra öğretmen modunda "Tablo'ya da gönderilsin" ile bir deneme bitir → `DENEME_DENEME_1` satırı + sonuclar.html açılmalı. **12.12 öğretmen denedi ✓** (okuma kodu kurulu; ÖĞRETMEN KONTROL kaydı sunucuda "bitti" görünüyor).
- [ ] T48. (eski no T42) (2026-12-15, yayında) Sonuç paneli (sonuclar.html) → Soru Bazlı Analiz → kırmızı soruya tıkla: soru tam ekran açılmalı, cevap "Cevabı göster" ile gelmeli, "Sonraki" zorlanılan soruları gezmeli. Akıllı tahtada dokunarak dene (öğretmen okuma koduyla; TEST40 gerekmez).
- [ ] T43. (2026-12-15, yayında, canlıda denenmedi) İşlenen konular: Öğretmen paneli → "📍 İşlenen konular" → Matematik → bir notu "Şu an işleniyor" yap, "✅ Kaydedildi" yazmalı → portala TEST40 ile gir → Matematik → Defter Notları: o not en üstte, işlenmeyenler en altta "⏳ Henüz sınıfta işlenmedi" ile olmalı → "Defterime yazdım" işaretle, kapat/aç → işaret durmalı. Sahte portal ve panel denemesi + portal sonuç testi 85/85 geçti.
- [ ] T44. (2026-12-15, yayında, canlıda denenmedi) Yeni öğretmen paneli: paneli aç → kartlar ve grafikler gerçek verilerle dolmalı → her karta bir kez dokun, "‹ Ana ekran" ile dön → Defter notları dersle açılmalı → Etkinlikler → Fen Bilimleri → Besinler Değerlendirmesi → "Soru soru ayrıntı" → Arşiv → Sosyometri ve Veli onayları açılmalı → telefonda geri tuşu ana ekrana dönmeli.
- [ ] T45. (2026-12-15, yayında, canlıda denenmedi) Duyuru: Öğretmen paneli → Duyurular → kısa bir deneme yaz → "Bugün" → "Yayımla" → "✅ Yayımlandı" yazmalı → TEST40 ile Günlük Görevler'de görünmeli → "Arşive kaldır" → portal yenilenince kaybolmalı. Ertesi gün: süresi dolan duyuru panelde "Süresi doldu" yazmalı.
- [ ] T40. (2026-12-14, yayında) Deneme Sınavı 2 (20 Aralık Pazar 16:00–21:00): portal → "📝 Deneme Sınavları" → "Deneme Sınavı - 2" bağlantısı görünmeli. 20 Aralık'tan önce sayfa geri sayım göstermeli; sınav günü TEST40 ile birkaç soru çöz → bitir → sonuç panelinde (sonuclar.html, deneme-2) satır görünmemeli (TEST40 ayıklanır), Google tablosunda `DENEME_DENEME_2` sayfası açılmalı. Not: T39'daki defter notları portala bu tarihte gerçekten çıktı (katalog eşitlemesi).
- [ ] T47. (eski no T36) (2026-12-12, yeni ortak düzen) Üç yeni etkinlik: "Karşılaştırma Dedektifi" (Türkçe), "Bölme Ustaları: Hasat Pazarı" (Mat), "Yeryüzü Gezgini" (Sosyal), 16'şar görev. Portaldan birini aç → kartı sepete sürükle, eşleştir, kareli bölmede karelere yaz → kapat/aç → çözülen görev kilitli → "Bitir / karnemi gör"; Google tablosunda sonuç görünmeli. Akıllı tahtada parmakla sürükleme denenmedi. Sahte portal + portal sonuç testi geçti.
- [ ] T35. (2026-12-12, yayında) Kaynak Kitap Ödevlerim kartı: sağdaki tarih mor etiket; Pazartesi 12:00'ye kadar kırmızı, yanıp sönen "⚠️ Pazartesi getir! • 14–18 Aralık". Hafta sonu TEST40 ile girince yanıp sönmeli; Pazartesi öğleden sonra mor "📅 14–18 Aralık" olmalı. Portal sonuç testi 82/94 geçti.
- [ ] T50. (2026-12-17, yayında) **Hazır Ekip: Afetlere Hazırlık** (Sosyal, SB.4.3.6, 16 soru): 2 soru çöz → kapat/aç (cevaplar kilitli gelmeli) → "Bitir / karnemi gör" → tabloda `sos-afet-hazirlik` satırı. Sürükleme dokunmatik tahtada da denensin (gerçek dokunmatikte denenmedi).
- [ ] T51. (2026-12-17) **Yeryüzü Şekilleri Maketi (3B)** (Sosyal, SB.4.3.5, 16 soru): portaldan aç → "Bul Bakalım" → 2 soru çöz → kapat/aç (kaldığı sorudan sürmeli) → "Bitir / karnemi gör" → tabloda `sos-yeryuzu-maketi` satırı. Akıcılık ve parmakla döndürme dokunmatik tahtada/telefonda da denensin (gerçek dokunmatikte denenmedi).
- [ ] 9p (2026-12-06, yayımlanmadı): Yayın ve Sınıf Asistanı 9a hazır olunca Öğretmen Paneli → Programa etkinlik ekle → QR göster; ekran görüntüsünü programda Kütüphane → Portaldan ekle alanına bırak. Bu deneme öğrenci hesabı gerektirmez. [Rapor](docs/paket-disa-verme.md).
- [ ] T28. (eski no T15) (2026-12-04, öğretmen istedi) Matematik "Çarpma Ustaları: Fabrika Görevi"nde her görevin altına kareli **işlem alanı** (karalama tahtası: 3 kalem, silgi, geri al, temizle, büyüt) eklendi. Akıllı tahtada ve tablette parmakla yaz, büyüt, temizle; sayfa kaymadan çizebilmeli. Bir görevi bitir → sonuç panele düşmeli. Bilgisayarda (fare) denendi; dokunmatik deneme öğretmende. Alana yazılan hiçbir yere kaydedilmez.
- [ ] T33. (2026-12-17: şerit 13 Aralık'ta kaldırıldı, şerit adımı ATLANIR; yalnız baskı kontrolü kaldı) (2026-12-08, yayında) Portal ana sayfası "Bu Haftanın Etkinlikleri" şeridinde 4 yeni kart görünmeli ve portal içinde açılmalı. Basılı: `Baski/Sosyal/sos-hava-gozlem-pano.pdf` (pano), `sos-hava-gozlem.pdf` (grafik kâğıdı) ve cevap anahtarı yazıcıdan düzgün çıkmalı.
Nasıl: telefonda portala TEST40 koduyla girin → maddeyi açın → sonunu getirin → Claude'a "denedim" deyin; Claude tabloda satırı kontrol eder.
Not: TEST40 öğretmen panelinde bilerek görünmez. Sonuç satırı Google tablosunda (`ETKINLIK_SONUCLARI`, soru soru kayıt `ETKINLIK_CEVAPLARI`) kontrol edilir; Claude da okuyabilir.

## A. Eksikler (tespit edildi)
- [ ] A2-eski. `Turkce/sozavcıları.html` ~4 MB → yalnız görselleri küçült (ad değişmez, bkz. öğretmen kararları)
- [ ] A3. `Fen/besinlerdegerlendirme.html` ~0,7 MB ve `Matematik/toplamacikarmaproblem1.html` ~0,65 MB → görsel/veri küçültme
- 2026-11-13 öğretmen kararı (A2, A3, A14, A15 için): **şimdilik küçültülmeyecek.** İşlenen konunun etkinlikleri gerekmedikçe tekrar açılmıyor; tahtada telefon interneti kullanıldığı için yalnız YENİ etkinlikler küçük tutulur (gömülü resim sıkıştırılmış, hedef < 500 KB).
- [ ] A14. (YENİ 2026-11-11) `Sosyal/kurtulus.html` **~12 MB** (en büyük dosya, önceki listede yoktu): telefonda/yavaş internette açılmayabilir. Görselleri küçült (ad değişmez; portalda kimlik olarak kullanılıyor olabilir).
- [ ] A15. (YENİ 2026-11-11) `Matematik/sayiproblemleri.html` ~1,6 MB → görsel küçültme
- [~] A5. (2026-11-22) 10. hafta defter notlarının çoğu klasörlerde artık var (tr-cikarim-baslik, sos-yonler/kroki, ih-hak-ihlali, mat-carpma, fen-alkol-sigara). KALAN: M.4.1.3.3 (çıkarmada tahmin) için ayrı not görünmüyor (dosya adı eşleşmesi doğrulanmalı).
- [ ] A6. Defter notu dosya adı/uzantı tutarsızlığı (.png/.jpeg/.JPG)
- [ ] A7. Etkinliklerde erişilebilirlik yok (aria etiketi, sesli yönerge, büyük yazı)
- [ ] A8. Etkinlik kataloğunda kazanım kodu alanı yok (kod uydurulmayacak, emin olunmayan "doğrulanmalı")
- [ ] A10. Ünite sonu değerlendirmesi: Fen (1. ünite, Besinler), Sosyal (Geçmişte Biz) ve Matematik (Çarpma ve Bölme) var; Türkçe, İnsan Hakları, Trafik yok. Güncel iki boşluk A45'te.
- [ ] A11. Baskı materyali yalnız 3 ödev (çalışma kâğıdı, kes-yapıştır yok)
- [ ] A45. (YENİ 2027-01-01) **Bu hafta ve gelecek hafta biten iki ünitenin portal değerlendirmesi yok:** Fen "Kuvvetin Etkileri" (F.4.3, mıknatıslar dahil) ve Sosyal "Sosyal ve Doğal Çevremiz" (SB.4.3) 16. haftada (4–8 Ocak) bitiyor, 17. haftada yeni ünite başlıyor. `Fen/` ve `Sosyal/` klasörlerinde bu iki üniteye ait değerlendirme dosyası görünmüyor (dosya adına göre). Deneme-4 bu konuların bir bölümünü soruyor ama ünite değerlendirmesinin yerini tutmaz. İstenirse sonuç kodlu iki kısa değerlendirme (Codex yazar, Claude denetler, gizli başlar).
- [ ] A46. (YENİ 2027-01-01) **16. hafta Türkçe okuma anlama boşluğu:** T.4.3.22 (şekil, sembol ve işaretler), T.4.3.13 (görsellerle ilgili sorular), T.4.3.32 (dijital metindeki mesaj) için `Turkce/` etkinliklerinde bu kodlar geçmiyor ve adından bunu işleyen etkinlik görünmüyor (eşleşme doğrulanmalı). Üçü tek etkinlikte toplanabilir; metne bağlı olmayan okuma anlama, 2026-11-10 kararına uygun. Gerçek–hayalî (T.4.3.26) için etkinlik ve iki defter notu var.
- [~] A16. (2027-01-01 ölçüm: ders, oyun ve kitap klasörlerindeki 153 HTML dosyasının 140'ında `aria-` var; sesli okuma (`speechSynthesis`) yalnız 2 dosyada.) Kalan iş sesli yönerge; `Sosyal/depremokulu.html`'deki 🔊 düğmesi örnek alınabilir (B8 ile birlikte).
- [~] A12. (2026-12-19 öğretmen onayladı: portal dalındaki Apps Script aktarımına "Portal sonuç testi" adımı eklendi, test
  dosyası main'de yok sayılan yeni etkinliği `--yeni-atla` ile atlar; yerelde 88/88 ve atlama denemesi geçti; GitHub'da ilk
  çalışma denenmedi) Etkinlikler otomatik test edilmiyor → 2026-11-27: `tools/sonuc-takip-kontrol.mjs` (sonuç kodu + takip) ve `tools/portal-sonuc-testi.mjs` (portal açma + kayıt) eklendi. KALAN: GitHub Actions'a bağlamak (portal dalında yayından önce otomatik).
- [~] A18. (2026-11-22) 10. hafta başlıyor (23 Kasım). Defter notu dosyalarının çoğu indirilmiş; portal defter listesine eklenip eklenmediği bu taramada kontrol EDİLMEDİ (portal dalı) → doğrulanmalı. Kalan: Trafik defter notu (A5). Not: İnsan Hakları'nda `haklarimizinpesinde.html` (20 Kasım) Y.4.2.4 etkinliği olabilir — kazanım eşleşmesi doğrulanmalı.

- [ ] A27. (YENİ 2026-11-29) Türkçe boşluk analizi 1. madde: **T.4.3.12 bağlamdan anlam tahmini** (10. ve 11. hafta kazanımlarında yazılı) için ayrı etkinlik görünmüyor; Metin Dedektifi çıkarım + başlığı kapsıyor. Eşleşme ADIYLA, doğrulanmalı. Yalnız doğrulama gerekirse brif yazılır.
- [~] A28. (2026-12-08: Codex üretti → denetçi 7 ÖNEMLİ bulgu → Codex düzeltme turu → bütün araçlar geçti; **yayında** (main `3cdb87a`, portal `d606b71`+`819cd34`; Actions ve canlı sayfa kontrolü geçti, TEST40 denenmedi); TEST40 T29–T33; dil denetimi AG5) (2026-12-08 öğretmen: **dördü de** yapılsın → Claude Code'da Codex brifi yazılır, sonra denetim + takip + yayın) (YENİ 2026-12-06) **13. hafta (14–18 Aralık) eksikleri** (kazanımlar `YillikPlan/yillik-plan.json`'dan; ders klasörlerinde kod/ad araması, doğrulanmalı): Sosyal **SB.4.3.4** (hava olaylarını gözlemleyip resimli grafiğe aktarma) — etkinlik ve defter notu yok (fikir C30); İnsan Hakları **Y.4.2.7** (hak ve özgürlüklerin birlikte yaşamaya etkisi) — etkinlik yok (defter notu kararı: yok); Trafik **TG.4.1.8** (geçiş üstünlüğü olan taşıtlar) — etkinlik yok (defter notu kararı: yok); Matematik **M.4.1.4.6** (çarpma problemleri) — ayrı etkinlik görünmüyor, defter notu `mat-carpma` kapsıyor mu doğrulanmalı. Fen F.4.3.1.1 için Kuvvet Parkı + 2 defter notu var (eksik değil). Türkçe 13. hafta dinleme/serbest okuma metinleri kitaptan yapılır. Şerit 18 Aralık'a kadar 13. haftayı da kapsıyor; yeni etkinlik çıkarsa şerit (en çok 12) yeniden seçilir. Üretim Codex brifiyle başlar; öğretmen sırayı seçer.

- [~] A33. (2026-12-17 öğretmen kararı: yeni araç yapılmaz; ocak başında öğretmen panelindeki katılım bilgisinden bakılır) (YENİ 2026-12-13) **Karne öncesi son 6 hafta:** MEB takvimine göre 1. dönem 22 Ocak 2027'de biter, yarıyıl tatili 25 Ocak–5 Şubat (bkz. C33). Takipli 85 etkinlikten hangilerinin hiç açılmadığı/yarım kaldığı öğretmen panelinden dönem sonu tekrarı için bakılmalı; bu işi yapacak araç yok (C20/C34 ile birlikte düşünülür).
- [ ] A35. (YENİ 2026-12-19, öğretmen kararı) **14. hafta (21–25 Aralık) içerik düzeltmesi:** Türkçe dil bilgisi yalnız Avcı
  sırasıyla (bu hafta Karşılaştırma Cümlesi 101–106 + Karşılaştırma, Benzetme ve Örneklendirme 107–112); Fen Kuvvet ve Mıknatıslar
  bitti → bu hafta değerlendirme, tekrar, sınıf deneyleri ve ilginç bilgiler; Sosyal yer şekillerinden önce **önce Türkiye, sonra
  Mersin**: yer şekilleri ve yerleşmeye/nüfusa etkisi, siyasi ve fiziki harita, haritalarla gösterilen diğer bilgiler; Matematik
  bölme alıştırmaları ve sıradaki alt konular (10/100/1000'e zihinden bölme, sonra tahmin). Haftalık baskı sayfası
  `Baski/Haftalik/14-hafta/14-hafta.html` (araç `tools/hafta-baski-sayfasi.mjs`). Eksikler Codex brifinde
  `docs/codex-brif-hafta14-kagitlar.md` (Mat 2 kâğıt + bölmede tahmin, Fen deney/ilginç bilgiler + ünite değerlendirme, Sosyal
  harita defter notu + kâğıt). 2026-12-20: Codex üretti + düzeltti; 8 kâğıtta SVG yerine çizgi resim (öğretmen kararı: elle
  SVG yasak). **Öğretmen Sosyal "Türkiye ve Mersin Haritaları" defter notu + 3 kes-yapıştır resmini onayladı** (baskıya gidebilir).
  ~~Açık: `kaynak-odev.json`'a Türkçe Avcı 107–112 eklensin mi~~ 2026-12-19 öğretmen: **eklenmez**, portal kartı 101–106 kalır (107–112 yalnız sınıfta). ZEP 14 yok.
- [~] A36. (YENİ 2026-12-19, öğretmen kararı) **Sanat ve Müzik Atölyesi bölümü:** yeni klasör `Atolye/` (ders adı "Sanat ve
  Müzik"); Oyunlar gibi **puansız**: sonuç kaydı, takip, defter notu, değerlendirme yok. Sitede (kütüphane + materyaller) görünür;
  ~~öğrenci portalında henüz yok~~ 2026-12-19 öğretmen onayıyla **portala da eklendi** (portal dalı 38f61f5, dağıtım @146): Derslerim'de
  "Sanat ve Müzik" kartı, `Atolye/` etkinlikleri katalogdan kendiliğinden gelir; takip politikasında `ogrenci_beyani` (yalnız
  "bitirdim" bildirimi, puan yok). Deneme: T64. İlk dosya `Atolye/notaatolyesi.html` (öğretmenin sınıfta kullandığı Nota Atölyesi). 2026-12-20: ikinci dosya `Atolye/ritimadimi.html` (Ritim Adımı, Mü.4.C.2; Codex üretti, 2 düzeltme turu, pedagojik denetim; test `tools/ritim-adimi-test.cjs`), deneme T66. Sıradaki: ~~Ritim Adımı~~, Gürlük
  Ustası (Mü.4.B.5, 14. hafta), Renk Laboratuvarı (G.4.1.7, 15. hafta). Sınıfta öğretilen şarkılar ("Dizek" ritim çalışması,
  "Do Bir Külah Dondurma") telifli: etkinliğe söz/ezgi kopyalanmaz, yalnız bağlantı. Hazır, canlıda denenmedi.
  **2026-12-24 öğretmen kararı: tek "Sanat ve Müzik" bölümü ikiye ayrıldı.** `Atolye/` klasörü kaldırıldı; yerine
  `GorselSanatlar/` ("Görsel Sanatlar", mor) ve `Muzik/` ("Müzik", turkuaz). Dosyalar taşındı: `Atolye/dokulubaykus.html`
  → `GorselSanatlar/dokulubaykus.html`, `Atolye/notaatolyesi.html` → `Muzik/notaatolyesi.html`, `Atolye/ritimadimi.html`
  → `Muzik/ritimadimi.html`. Portalda iki ayrı kart, kütüphane ve materyaller sayfasında iki ayrı bölüm. **Yol değişti:
  bu üç etkinliğin eski "bitirdim" bildirimleri kopar** (üçü de TEST40'ta henüz denenmemişti). Deneme: T89.
- [~] A37. (2026-12-25 tarama: bekleyen (2) ve (3) **bitti** — altı defter notunun hepsi `defter-notlari.json`'da ve ders
  klasörlerinde: `mat-esitlik.png`, `fen-kutle-hacim.png`, `fen-miknatis-kullanim.png`, `sos-teknolojik-urunler.png`,
  `tr-siir-ana-duygu.png`, `tr-5n1k.png`. Geriye yalnız (1) T74–T82'nin TEST40 ile denenmesi kaldı → madde onun için [~].)
  (YENİ 2026-12-23) **16. ve 17. hafta materyalleri tek seferde hazırlandı (gönderilmedi).** Yedi yeni portal
  etkinliği: Matematik `esitlik` (M.4.1.5.7–5.8, 17. hf) ve `bolmeproblemleri` (M.4.1.5.5–5.6, 16. hf); Fen `kutlehacim`
  (F.4.4.2.1–2.2, 17. hf) ve `miknatiskullanim` (F.4.3.2.3–2.4, 16. hf); Sosyal `teknolojikurunler` (SB.4.4.1, 17. hf);
  İnsan Hakları `adaletesitlik` (Y.4.3.2); Trafik `toplutasima` (TG.4.1.10). Hepsi `etkinlik-yap.mjs` ortak düzeniyle
  kuruldu, takip satırları `Yerel/portal-yayin`'da yerel commit olarak hazır (T74–T80), portal sonuç testi TAMAM.
  17. haftanın üç konusunda basılı etkinlik kâğıdı + cevap anahtarı + tahta sürümü de üretildi (yeni tasarım, 12 pt).
  `pedagojik-denetci` denetimi yapıldı; engelleyici 5 bulgu ve düzeltmelerin tamamı uygulandı.
  **2026-12-23 akşamı tamamlananlar:** yedi etkinlik yayına gitti (portal kaydı + main, Actions yeşil, canlı katalogda
  doğrulandı). Öğretmen Avcı içindekilerini gönderdi: `kaynak-kitap/kitaplar.json` birebir doğru, kalınan yer s. 112 →
  16. hafta s. 113–122 (içerik zaten var), 17. hafta s. 123–134. Buna göre iki Türkçe etkinliği daha üretilip yayınlandı:
  `siiranaduygu` (T.4.3.17, T81) ve `besnbirk` (T.4.3.18, T82); ikisinin basılı kâğıdı + cevap anahtarı + tahta sürümü de
  hazır. Altı soru resmi ve iki Türkçe soru resmi Codex'e çizdirildi, beş kâğıt resimlerle yeniden basıldı.
  Defter notu (Yol A): **Matematik Eşitlik** sayfası + kes-yapıştır PDF'i, **Fen Kütle ve Hacim** sayfası çizildi;
  ikisi de öğretmenin onayını bekliyor (onaysız portala girmez).
  **Bekleyen:** (1) T74–T82'nin TEST40 ile denenmesi; (2) iki defter notuna öğretmen onayı → `<Ders>/DefterNotlari/` +
  `defter-notlari.json`; (3) Codex'in görsel kotası 12:27'de yenilenince: Fen kes resimleri, Sosyal Teknolojik Ürünler
  defter notu, Türkçe Şiir ve Ana Duygu + 5N 1K defter notları. Hepsinin istemi `docs/codex-brif-hafta17.md`'de hazır.
- [ ] A38. (2026-12-25; 2027-01-01 daraldı) **Haftalık araçlar Müzik ve Görsel Sanatlar klasörlerini görmüyor:** `haftalik-hatirlatma.mjs` hâlâ "portalda klasörü yok" yazıyor; `tools/haftalik-hatirlatma.mjs` (`PORTAL` eşlemesi) ve `tools/kazanim-haritasi.mjs` (`DERS` eşlemesi) içine `'Müzik': 'Muzik'` ve `'Görsel Sanatlar': 'GorselSanatlar'` eklenmeli. Yalnız araç çıktısı değişir. ~~Gürlük Ustası (Mü.4.B.5) yok~~ → `Muzik/trenyolda.html` Mü.4.B.3 ve Mü.4.B.5 kodlarını taşıyor, 15–16. haftayı karşılıyor (T121 denenmedi).
- [ ] A39. (2026-12-25; 2027-01-01 sayım 17 → 19) **Katalogdaki 19 etkinlikte `unite` alanı boş**, kütüphanede adsız öbekte toplanıyor: `Insanhaklari/saygiyolu`, `birlikteyasam`; `Matematik/carpmatahmin`, `carpmaproblemleri`, `kesirkarsilastirma`, `kesirleritani`, `bolumbasamaksayisi`; `Sosyal/dogalbeseri`, `havagozlem`, `depremokulu`, `teknolojidunbugun`, `teknolojiguvenlik`; `Trafik/gecisustunlugu`; `Turkce/baglaclar`, `olaysirasi`, `turemissozcukler`, `formdoldurma`; `Fen/isiyladegisim`, `maddeninhalleri`. `unite`'ı yıllık plana göre Claude yazar; `icerik-denetle.mjs`'e boş `unite` uyarısı eklenirse bir daha birikmez.
- [x] A40. (2026-12-26 ÇÖZÜLDÜ — **öğretmen kararı: sayfa kaldırılsın** ("içindeki etkinlikler zaten ayrıca var,
  olmayanları ekleriz"). Yapılanlar: `GorselSanatlar/adimadimcizim.html` silindi · mini resmi
  `gorseller/etkinlik/GorselSanatlar/adimadimcizim.png` silindi · `paket/GorselSanatlar/adimadimcizim.json` silindi ·
  katalog satırı `node tools/icerik-katalogu-guncelle.mjs` ile düştü · `tools/baski-duzen.json` kaydı ve iki mini resim
  sahnesi (`tools/etkinlik-gorsel/sahneler.mjs`, `gorsel-sanatlar.mjs`) kaldırıldı. **Kaynak kaybolmadı:** birebir kopya
  `Baski/_Kaynaklar/Görsel Sanatlar/adimadimcizim - tum etkinlikler (kaynak, yayindan kaldirildi 2026-12-26).html`
  (Baski klasörü `.gitignore`'da, GitHub'a gitmez) + dosya zaten git geçmişinde duruyor. Denetimler: içerik 0 HATA,
  143 dosya / 143 katalog satırı, mini resim 133/133, sonuç-takip "kural tamam". **YAYINDA:** öğretmen onayıyla
  gönderildi (commit `8064ad9`, 2026-12-26 13:51); üç GitHub Actions işi de yeşil; canlı katalogda 143 kayıt,
  Görsel Sanatlar 13, `adimadimcizim` yok; sayfanın adresi artık 404. Portal kartları katalogdan geldiği için
  portal dalına dokunulmadı. Sayfada olup ayrı dosyası olmayan 19 konu A43'e yazıldı. TEST40'taki T91 denemesi
  geçersiz kaldı, not düşüldü.)
  (2026-12-26 ÖLÇÜLDÜ — **sebep resim değil, tekrar**: 172 resmin **138'i**
  `GorselSanatlar/agaclar.html` (43), `comlekustasi.html` (39) ve `portreyuzoranlari.html` (56) dosyalarındaki resimlerle
  **bire bir aynı bayt**; katalogda adı zaten "Adım Adım Çizim — **Tüm Etkinlikler**". Yani bu sayfa, kendi kartı olan üç
  etkinliğin içeriğini ikinci kez taşıyor, üstelik 13 konunun yalnız 3'ünü. Dosyanın içi: 172 fotoğraf 10,41 MB (metin olarak)
  · `libheif` HEIC çözücü (iPhone fotoğrafı açmak için, `type="text/plain"`, 1,94 MB) · `FOTOM` kenar bulma ağı + wasm
  (fotoğrafı çizgi resme çeviriyor, TEED, 1,57 MB) · yazı tipleri 0,21 MB. **Resimleri yeniden kodlamak işe yaramıyor:**
  `node tools/etkinlik-kucult.mjs GorselSanatlar/adimadimcizim.html --rapor` → fotoğraflar zaten küçük kaydedilmiş
  (567x800, 588x699 gibi; tanesi ~46 KB), 1200 piksel / kalite 78 ile 17,77 → 17,40 MB, 800 piksel / kalite 68 ile bile
  15,6 MB. Aynı ölçüm `kurtulus.html` (11,74 MB), `comlekustasi`, `agaclar`, `portreyuzoranlari` için de kazanç yok.
  **Öğretmen seçecek:** (a) sayfa kaldırılsın (üç konu kendi kartlarında duruyor), (b) aynı yolda kalsın ama içi
  bağlantı listesine dönsün (13 konuya link, ~10 KB; yol değişmediği için "bitirdim" kayıtları kopmaz), (c) olduğu gibi
  kalsın. Not: yol = kimlik, dosya adı değişirse tamamlama kayıtları kopar.)
  (YENİ 2026-12-25) **`GorselSanatlar/adimadimcizim.html` 17,8 MB** — artık deponun en büyük dosyası (`Sosyal/kurtulus.html`
  11,7 MB'ı geçti). Yeni etkinlik hedefi 500 KB altıydı (2026-11-13 kararı), bu onun 35 katı. Okul
  ağında github.io engelli olduğu için dosya tahtaya Drive'la tek parça gidiyor; telefon internetinde açılması da uzun sürer.
  Aynı klasörde 2–3 MB'lık dört dosya daha: `comlekustasi` 3,1 · `portreyuzoranlari` 2,9 · `agaclar` 2,8 · `daglararasindakoy` 0,7.
  `.github/workflows/icerik-bekcisi.yml` 1 MB üstü için yalnız uyarı yazıyor, yayını durdurmuyor; `icerik-denetle.mjs` 3 MB üstünü
  "BİLGİ" sayıyor.
- [ ] A41. (YENİ 2026-12-25) **Defter notu–kazanım eşleşmesi 86 notun 73'ünde yok (2027-01-01: depoda 89 not resmi, `defter-kazanim.json`'da yaklaşık 18 dosya adı; fark sürüyor):** `node tools/kazanim-haritasi.mjs`
  "eşleşmeyen defter notu 73" diyor; eşleşme `tools/defter-kazanim.json`'dan okunuyor ve orada yalnız 13 not yazılı. Bu yüzden
  "şu kazanımın defter notu var mı?" sorusu araçla cevaplanamıyor; her taramada "eşleşme ADIYLA, doğrulanmalı" yazmak gerekiyor
  (A28, A32, A35 böyle yazıldı). Dosya adı çoğunlukla konuyu zaten söylüyor (`mat-bolme-1.jpg`, `tr-baglaclar.png`), 73 satırlık
  eşleşme bir oturumda yazılabilir; emin olunmayan koda "doğrulanmalı" konur, kod uydurulmaz.
- [ ] A42. (2026-12-25; 2027-01-01 azaldı) `Sosyal/depremokulu.html` (satır 2546) sesli okuma desteklenmiyorsa hâlâ `alert()` açıyor → sayfa içi ileti kullanılmalı. ~~`Muzik/notaatolyesi.html`~~ yenilenirken düzeldi. Eskiden kalan dört yer (`Fen/besinkasifleri`, `Sosyal/millikultur`, `Trafik/temelkavramlar`, `Turkce/sozavcıları`) olduğu gibi kalır.
- [ ] A44. (YENİ 2026-12-26, **öğretmen kararı gerekiyor — 14 sayfayı birden etkiler**) **Adım adım çizim
  seviyelerinin süreleri ortak dosyada yazılı.** `konular/ortak.js` içinde tek satır: Temel "yaklaşık 40 dakika",
  Gelişen "yaklaşık 50 dakika", Ustalık "iki ders saati". Pedagojik denetçi iki konuda da aynı şeyi söyledi:
  **Gelişen'in 50 dakikası bir ders saatini (40 dk) aşıyor**, üstelik o seviyede 10'a yakın çizim adımı var;
  4. seviye "Usta eskizi"nin bir ders saati de 10 yaş için dar. Ama bu satır **ortak** olduğu için değiştirmek
  yayındaki bütün adım adım çizim sayfalarını birden değiştirir — Gölgeli Elma'da süreler konunun kendi dosyasında
  yazılı olduğu için orada tek tek düzeltilebilmişti, burada öyle değil. **Öğretmene soru:** (a) ortak süreler
  "Gelişen → iki ders saati", "Usta eskizi → iki ders saati" olsun (bütün konular birden değişir), (b) her konu
  kendi süresini yazsın (daha çok iş, konu başına ayar), (c) olduğu gibi kalsın. Süre etiketi yalnız öğretmene
  bilgi veriyor, çizimin kendisini etkilemiyor; bir kez sınıfta denendikten sonra karar vermek de olur.
- [~] A43. (2026-12-26 gece yarısı: **3/19 — Küp, Küre ve Silindir YAYINDA, öğretmen onayıyla** ("yayına al",
  2026-12-26); katalogda `gizli` `true` → `false` yapıldı. Öğretmen bu konuyu seçti (Gölgeli Elma'nın doğrudan devamı, aynı kazanım). Üretilen:
  `GorselSanatlar/kupkuresilindir.html` (**541 KB** — çizim sayfalarının en küçüğü, `enerji` 658, `golgelielma` 859 KB) ·
  katalogda "Küp, Küre ve Silindir 🎲", `unite` "Görsel Sanatlar Atölyesi" · mini resim çizildi
  (küpün üç yüzü açık/orta/koyu — resmin kendisi konunun anlattığı ton basamağını gösteriyor).
  Kazanım: **G.4.1.5, G.4.1.7** (yıllık plandan doğrulandı, uydurulmadı).
  Denetimler: içerik **0 HATA / 11 UYARI** (hiçbiri bu sayfayla ilgili değil), 146 dosya / 146 satır (1 gizli) ·
  mini resim **136/136** · sonuç-takip "kural tamam" · `koy` denemesi birebir geçiyor · Edge'de 1., 4. ve 5. seviye
  açıldı, usta eskizi ve ressam seviyesi çizdirildi, **konsolda hata yok**. Deneme maddesi **T112**.
  **`pedagojik-denetci` denetimi: 22 bulgu. 21'i düzeltildi, 1'i öğretmene bırakıldı.** Düzeltilen iki engelleyici:
  (1) "Arkadaki koni" adımı "Kürenin **önüne** taşan yerini çizme" diyordu, oysa koni arkada ve çizilmeyen yer kürenin
  **arkasında** kalan yer → düzeltildi, ayrıca "Koni, külaha benzer" açıklaması eklendi. (2) Elips tanımı yanlıştı
  ("yandan görünen dairedir" — tam yandan bakılınca çizgi görünür) → "Daireye eğik bakınca basık görünür; bu basık
  şekle elips denir." Önemli bulgular: ekranda taranan ama yönergede anılmayan yerler (küpün sağ yüzü, silindirin
  üstü, eksen çizgileri) üç adımda yönergeye eklendi; "sağ kenarlara ikinci kat" aslında kenardan biraz içeriye
  atılıyordu, düzeltildi; başlıkta olmayan **koni** 3. seviyede tanıtılıyor artık. Küçükler: "ton cetveli" adı
  malzemedeki cetvelle karışıyordu → **"Değer ölçeği"** (Gölgeli Elma'daki adla aynı oldu); kürede taramanın düz
  çizgilerle yapıldığı ekranda görüldü, ipucu buna göre düzeltildi; 4. seviyedeki "kenarlar yaklaşır" ipucu ilk
  seviyelerdeki "paralel" ile çelişiyordu, ikisi bağlandı; cetvel "yoksa elle de çizebilirsin" oldu; beş bozuk ya da
  çocuğa kapalı cümle düzeltildi. **Ekranda doğrulayıp uyguladığım iki ek düzeltme:** 4-5. seviyenin ilk adımında
  kutularla birlikte eksen çizgileri de çiziliyor (yönergeye eklendi), ikinci adımda kare/dikdörtgen değil cisimlerin
  düz çizgili kurgusu çiziliyor (yönerge buna göre yazıldı). **Denetçinin bir bulgusu ekranda doğrulanmadı ve
  uygulanmadı:** "ilk kutunun ortasından iki ölçü çizgisi" diye bir şey yok.
  **Öğretmene bırakılan tek bulgu → A44 (süreler).** Koninin masaya düşen gölgesi yok (öteki üçünün var); koni arkada
  ve gölgesi büyük ölçüde kürenin arkasında kalacağı için metin değişikliği gerekmedi.)
  (2026-12-26 gecesi: **2/19 — Gölgeli Elma YAYINDA, öğretmen onayıyla** ("yayına al", 2026-12-26);
  katalogda `gizli` `true` → `false` yapıldı. Öğretmen bu konuyu
  seçti (28 Aralık ve 4 Ocak haftalarının kazanımı G.4.1.7). Üretilen: `GorselSanatlar/golgelielma.html` (859 KB —
  bugüne kadarki en büyük çizim sayfası; yayındaki `enerji` 658, `daglararasindakoy` 662 KB) · katalogda
  "Gölgeli Elma 🍎", `unite` "Görsel Sanatlar Atölyesi" · mini resim çizildi (elma + su dolu bardak + taranmış gölgeli yan + yere düşen gölgeler).
  Kaynaktaki kazanım: **G.4.1.5 (kontur ve gölgeleme), G.4.1.7 (sanat elemanları ve tasarım ilkeleri)** — kod
  uydurulmadı, ikisinin de yıllık planda olduğu `yillik-plan.json`'dan doğrulandı.
  Denetimler: içerik **0 HATA / 11 UYARI** (hiçbiri bu sayfayla ilgili değil), 145 dosya / 145 satır · mini resim
  **135/135** · sonuç-takip **"kural tamam"** · `cizim-konusu-ayir.mjs` kendi denemesi (`koy`) hâlâ **birebir geçiyor**
  (yani kaynak arşivi bozulmadı) · Edge'de 1., 2. ve 5. seviye açıldı, kara kalem ve boya kalemi sürümleri çizdirildi,
  **konsolda hata yok**. Deneme maddesi **T111**.
  **`pedagojik-denetci` denetimi yapıldı, 21 bulgunun 21'i de düzeltildi** (hepsi önce kaynak kodda doğrulandı,
  32 metin değişikliği tek betikle uygulandı, her biri tam bir kez eşleşti):
  (1) ENGELLEYİCİ — 1. seviyede "masanın kenarını kâğıdın ortasından biraz **yukarıya** çiz" deniyordu, oysa çizgi
  ortanın **altında** (y=230 / sayfa 380); yön düzeltildi. (2) Aynı adım elmadan **önce** geliyordu, yani çocuk
  nesnelerin arkasında bırakacağı boşlukları bilemiyordu → adım bardaktan sonraya taşındı (2. seviyedeki sırayla aynı
  oldu); 1. seviye artık 8 adım. (3-4) 2. ve 3. seviyede "yardımcı çizgiler" yönergeleri ekranda çizilenle
  tutmuyordu (masa hizası sanılan çizgi aslında nesnelerin **oturduğu** çizgi; sayılmayan dik ve yatay çizgiler var;
  3. seviyede olmayan "masanın arka ve ön kenarı"ndan söz ediliyordu) → üçü de ekrandakine göre yeniden yazıldı.
  (5) 2. seviye "Açık ton" yönergesi "parlama yeri hariç **her yerine**" diyordu ama kod yalnız gölgeli yarıyı
  tarıyordu → kodda `A.mid`/`C.mid` yerine `A.all`/`C.all` kullanıldı, ekranda doğrulandı. (6) Bardağın ağzının sol
  yarısı üç adımda karalanıyor ama hiçbir yönergede geçmiyordu → üç yönergeye eklendi. (7) "Su yüzeyinin sadece önde
  kalan yarısını görürüz" yanlıştı (saydam bardakta arkası da görünür) → "biz yalnız öndeki yarısını çizeceğiz".
  (8) 5. seviyede "suyun içinde masa çizgisinin yer değiştirdiğine dikkat et" deniyordu ama bardağın içine masa
  çizgisi hiç çizilmiyor → olmayan şeye gönderme kaldırıldı, kırılma açıklaması kaldı. (9) Süreler adım sayısına göre
  yeniden ölçüldü: 2. seviye 50 dk → iki ders saati, 3. seviye iki → iki-üç, 4. seviye bir → iki, 5. seviye üç → en az
  dört. **Bu dördü öğretmenin kendi ölçüsüdür, bir denemeden sonra değiştirilebilir.** (10) Açıklanmamış terimlere
  ipucu eklendi: natürmort, kontur, eskiz, tarama. (11) 39 kişilik sınıfta cam bardak riski → malzeme satırına
  "cam yerine plastik bardak daha güvenli" kondu. (12-21) Küçük dil ve doğruluk düzeltmeleri: değer/değer ölçeği
  tanımı ayrıldı, "aşağıdaki elipsler" karışıklığı, taranan ama anılmayan sap-yaprak, renk yönergelerinde eksik
  "yaprak yeşil", "dibe yaklaştıkça" → "nesneye yaklaştıkça", "masanın önüne" → "masanın üstüne", 4B kalem,
  "morumsu kahve" → "morumsu kahverengi", "çerçevelet" → "istersen çerçeveleyip as", 1. seviyeyi varsayan son soru.
  Düzeltmeler kaynak arşivde yapıldı, sayfa yeniden üretildi; eski kaynak `…yedek2` olarak duruyor.
  **Düzeltilmeyen bulgu yok.**)
  (2026-12-26 akşamı: **1/19 bitti — Enerji Tasarrufu YAYINDA** (commit `77d4c29`; canlı katalogda 144 kayıt,
  sayfa 200 döndü, 658 KB. Yayına öğretmen onayı alınmadan çıktı — paralel oturumun commit'ine karıştı, günlüğe
  yazıldı; öğretmen "kalsın" dedi, gizlenmedi). Öğretmen bu konuyu seçti.
  Bunun için `tools/cizim-konusu-ayir.mjs` yazıldı: kaldırılan sayfanın kaynağından tek bir konuyu alıp motor
  parçalarıyla birleştiriyor ve yayındaki konu sayfalarıyla aynı yapıda bir dosya üretiyor. **Aracın kendi denemesi
  geçti:** `node tools/cizim-konusu-ayir.mjs koy --dosya daglararasindakoy --dene` → üretilen sayfa yayındaki
  `daglararasindakoy.html` ile **birebir aynı** çıktı. Böylece kalan 18 konu tek komutla alınabilir:
  `node tools/cizim-konusu-ayir.mjs <konu> --dosya <ad>` (konu listesi: `--liste`).
  Üretilen: `GorselSanatlar/enerji.html` (656 KB, yayındaki `daglararasindakoy` 662 KB ile aynı boyda) ·
  katalogda "Enerji Tasarrufu 💡", `unite` "Görsel Sanatlar Atölyesi" · mini resmi çizildi (ampul + fidan +
  rüzgâr gülü + güneş paneli) · denetimler: içerik 0 HATA, 144 dosya / 144 satır, mini resim 134/134,
  sonuç-takip "kural tamam" · Edge'de 1. ve 5. seviye açılıp çizdirildi, konsolda hata yok · deneme T110.
  Kaynaktaki kazanım bilgisi: **G.4.1.1 (biçimlendirme basamakları), G.4.1.3 (kompozisyon)** — kod uydurulmadı,
  konu dosyasında yazılı olan alındı; denetçi ikisinin de yıllık planda olduğunu doğruladı.
  **`pedagojik-denetci` denetimi yapıldı:** engelleyici bulgu yok; iki ÖNEMLİ bulgu **düzeltildi ve ekranda
  doğrulandı** — (1) "altı daralan … armuda benzesin" kendisiyle çelişiyordu (armudun altı geniştir, çocuk ampulü
  ters çizebilirdi) → "üstü yuvarlak ve geniş, altı dar. Ters duran bir armut gibi."; (2) **bilgi yanlışıydı:**
  "Duy: Ampulün lambaya vidalanan bölümüdür" — duy ampulün değil, ampulün takıldığı yuvanın adıdır → adım adı
  "Metal uç", kutu "Ampulün vidalı alt bölümüdür. Lambadaki duy denen yuvaya takılır."; konudaki öteki sekiz
  "duy" sözcüğü de "metal uç" yapıldı. Ayrıca bozuk bir cümle ("tasarruf ettiğimiz enerjinin…") düzeltildi ve
  "eksen" sözcüğüne parantez içinde "orta çizgi" açıklaması eklendi. Düzeltmeler kaynak sayfada yapıldı, sayfa
  yeniden üretildi; `koy` denemesi hâlâ birebir geçiyor.
  **Düzeltilmeyen iki bulgu öğretmene bırakıldı:** (a) yardımcı çizgilerin sırası — Gelişen/Ustalık'ta yazı
  çizgileri ilk adımda çiziliyor ama yönergede anılmıyor ve "Mesaj" adımından önce siliniyor; düzeltmek çizim
  geometrisine dokunmayı gerektirir. (b) seviye süreleri (Gelişen 50 dk, Usta eskizi bir ders saati) denetçiye
  dar geldi; süre etiketleri motorda ortak, değiştirmek öteki 13 konuyu da etkiler.)
  (YENİ 2026-12-26, öğretmen "olmayanları ekleriz" dedi) **Kaldırılan "Tüm Etkinlikler" sayfasındaki 32 konunun
  19'unun ayrı etkinliği yok.** Sayfa yayından kaldırıldı (A40); içindeki konu kataloğu ölçülüp çıkarıldı. **Ayrı dosyası
  olan 13:** baykus→`dokulubaykus`, agaclar→`agaclar`, comlek→`comlekustasi`, portre→`portreyuzoranlari`,
  hayatagaci→`hayatagacimotifi`, hatayi→`hatayicicegi`, koy→`daglararasindakoy`, sokak→`uzayipgidensokak`,
  nisan→`23nisan`, isinma→`isinmacizgitondoku`, nasreddin→`nasrettinhoca`, perspektif→`ikikacisnoktasi`,
  formlar→`sekildenforma`. **Ayrı dosyası OLMAYAN 19 (öğretmen sırayı seçer):**
  Gölgeli elma ve bardak (ışık-gölge) · Galata Kulesi (kontur, gölge) · Kubbe ve kemer (mimari) · Renk tonlu balıklar
  (renk, ton) · İsrafa dur afişi (tasarım) · Enerji tasarrufu (Ocak 2. hafta) · Çanakkale Şehitler Abidesi (18 Mart) ·
  Orman Haftası: yeni fidan (21–26 Mart) · Koçboynuzlu kilim (motif, tekrar) · Caretta caretta (doku, canlılar) ·
  Kapadokya ve balonlar (derinlik) · Küp, küre ve silindir (ışık-gölge) · Bir elma, altı stil (teknik) ·
  Manzara: ön, orta, arka (derinlik) · Selçuklu yıldızı (motif, geometri) · Çini lale (motif, simetri) ·
  Çintemani (motif, tekrar) · Yapraklar ve çiçekler (doğa) · Doğa öğeleri (doğa).
  ~~Enerji tasarrufu (Ocak 2. hafta)~~ → 2026-12-26'da yapıldı, kalan **18**.
  ~~Gölgeli elma ve bardak (ışık-gölge)~~ → 2026-12-26'da yapıldı ve öğretmen onayıyla yayınlandı, kalan **17**.
  ~~Küp, küre ve silindir (ışık-gölge)~~ → 2026-12-26'da yapıldı ve öğretmen onayıyla yayınlandı, kalan **16**.
  Dördünün belirli gün/hafta bağı var, takvime göre sıralanabilir: Enerji (ocak), Çanakkale (18 Mart), Orman (mart sonu),
  23 Nisan (zaten var). Her konunun çizim üretici kodu ve kapak resmi kaldırılan sayfanın kaynak kopyasında duruyor
  (`Baski/_Kaynaklar/Görsel Sanatlar/...`), sıfırdan yazılması gerekmez — oradan tek tek çıkarılabilir.
  Görsel Sanatlar'da sonuç kaydı/defter notu/değerlendirme yok (2026-12-19 kararı), yalnız "bitirdim" bildirimi.
- Not (2026-12-25): `Sosyal/DefterNotlari/sos-hava-olaylari.html` defter notu klasöründe duruyor ama defter notu listesinde yok
  (listede resmi `sos-hava-olaylari.jpg` olarak var). Kaynak dosya gibi görünüyor; 2026-12-22 düzenine göre yeri
  `Baski/_Kaynaklar/` altı olmalı (A6 ile birlikte).
- 2026-12-19 (öğretmen): bölme defter notunun ilk sayfası yazıldı (kaç sayfa olacağı ve hangi alt konu belirsiz, doğrulanmalı).
- Not (2026-12-13): A28'in Matematik kâğıdı için defter notu da hazır (`Baski/Matematik/Çarpma Problemleri/defter notu/`); M.4.1.4.6 tarafı kapsanmış görünüyor. TEST40 denenene kadar [~] kalır.

### Türkçe boşluk analizi (2026-11-10) — dil bilgisi ve okuma anlama
Not: etkinliklerde kazanım kodu yazılı olmadığından eşleştirme ADIYLA yapıldı → "doğrulanmalı".
VAR (17 etkinlik): ana fikir/ana duygu, konu, metnin bölümleri, hikâye dedektifi, eş sesli (2), eş-zıt anlam, gerçek/mecaz/terim (2), ikileme, pekiştirme, noktalama, harf-hece, doğru yazım, atasözü-deyim.
YOK (öncelik sırası; hafta = yıllık plandaki ilk geçtiği hafta):
1. Çıkarım yapma T.4.3.28 (h1'den beri) + başlık belirleme T.4.3.21 + bağlamdan anlam tahmini T.4.3.12
2. Gerçek–hayalî ayrımı T.4.3.26, kahraman özellikleri T.4.3.27 (h3–4)
3. Grafik/tablo/çizelge okuma T.4.3.34, görsel soruları T.4.3.13
4. Yönergeleri kavrama T.4.3.25 ve yönerge yazma T.4.4.2 (h13)
5. Bağlaçlar T.4.4.18 (h14), şekil-sembol-işaret T.4.3.22 (h16)
6. Metin türlerini ayırt etme T.4.3.23, bilgi kaynağı güvenilirliği T.4.3.36 (h11)
7. Kısaltmalar T.4.4.16 (h24), sayıları doğru yazma T.4.4.17 (h28)
Önerilen ilk üç etkinlik: (a) Çıkarım ve Başlık Dedektifi, (b) Gerçek mi Hayal mi + Kahraman Karşılaştırma, (c) Tablo ve Grafik Okuma.

## B. Öneriler
### Öğretmen tarafı
- [ ] B1. Raporda "sınıfın en çok zorlandığı kazanımlar" ekranı  (portal dalı → onay şart)
- [ ] B2. Soru bazlı kaydı tüm değerlendirme testlerine yaymak
- [ ] B3. Portal ana sayfasında "bu haftanın etkinlikleri" (yıllık plana bağlı)
- [ ] B4. Veli köşesi: haftalık özet + evde 1–2 etkinlik (öğrenci verisi içermeyen sürüm)
### Öğrenci tarafı
- [ ] B5. Yıldız/rozet ve haftalık ilerleme çubuğu
- [ ] B6. Düşük puanda "tekrar dene / ikinci etkinliğe geç" önerisi
- [ ] B7. Kolay-orta-zor seviye ve ipucu sistemi
- [ ] B8. Sesli yönerge (tarayıcı sesli okuma)
- [ ] B9. Ortak üst çubuk ve ortak tasarım dili (62 etkinlik tek portal gibi)
### Teknik
- [ ] B10. Seçmeli çevrimdışı mod ("bu haftanın etkinliklerini indir")
- [ ] B11. GitHub Actions'a etkinlik açılış/mesaj testi
- [ ] B12. (2026-12-06, C27'den taşındı; 29 Kasım akşamı öğretmen isteğiyle 14–18 Aralık haftasına planlanmıştı) (2026-11-29; **plan: 14–18 Aralık haftası**, molanın bitiminden sonra, T7 sonucu görüldükten sonra) **"Soru sayısı değişti" bekçisi:** Cevap defteri soru kimliklerinin sabit kalmasına dayanıyor. Bir etkinliğe soru eklenir/çıkarılırsa kayıtlı cevaplar yanlış soruyla eşleşebilir ve takip listesindeki `soruSayisi` eskir. `icerik-bekcisi.yml`'ye küçük bir kontrol: dosyadaki soru sayısı ≠ takip listesindeki `soruSayisi` ise UYARI yazsın. Yalnız araç/Actions; içerik ve portal değişmez, KVKK konusu yok. Önce `sonuc-takip-kontrol.mjs`'in soru sayısını nasıl okuduğuna bakılmalı (doğrulanmalı).
- [~] B13. (2026-12-17 öğretmen: mola bitti, **önce bu** bir hafta tahtada denenir; ilk konu 1000'in katlarıyla çarpma, A29) (2026-12-08 öğretmen onayladı; C7'den taşındı) (2026-12-08: yalnız plan taslağı, brif `docs/codex-brif-b13-b14-plan.md`; üretim 11 Aralık sonrası) **"Hatırlama Köprüsü" mini etkinliği:** Her hafta, 2–3 hafta önce işlenen konudan 3 soruluk kısa etkinlik. Aralıklı tekrar, öğrenileni kalıcı yapar (genel eğitim ilkesi); yeni içerik yazmadan mevcut etkinlik sorularından derlenebilir. Öğretmen hangi konuların tekrar edileceğini seçer.
- [~] B14. (2026-12-17 öğretmen: B13 denemesinden sonra) (2026-12-08 öğretmen onayladı; C8'den taşındı) (2026-12-08: plan taslağı B13 ile aynı brifte) **"Çıkış bileti" kartı:** Ders sonunda öğrencinin tek soruluk, yazdırılabilir küçük kartı (günün kazanımı, 1 soru, "anladım / yarım anladım / anlamadım" kutusu). Elle toplanır, teknik kurulum gerekmez; öğretmen ertesi gün hangi konuyu tekrar edeceğini 2 dakikada görür. `Baski/tahta/` günün sorusu düzenine eklenebilir.
- [~] B15. (2026-12-08 öğretmen onayladı; C30'den taşındı) (2026-12-08: Codex üretti ve düzeltti; pano + grafik kâğıdı + cevap anahtarı + tahta sürümü `Baski/Sosyal/` ve `Baski/tahta/Sosyal/`de hazır, araç denetimi geçti; basılmadı/denenmedi; ayrıca portal etkinliği `Sosyal/havagozlem.html` A28 ile) **"Hava Gözlem Haftası" sınıf çizelgesi (SB.4.3.4):** Kazanım "çevresindeki hava olaylarını gözlemleyerek resimli grafiğe aktarır" dediği için ekrandan önce kâğıt: 5 günlük sınıf panosu (güneşli / bulutlu / yağmurlu / karlı / rüzgârlı simgeleri; her gün nöbetçi öğrenci pencereden bakıp simgeyi yapıştırır) + hafta sonunda tek A4 "resimli grafik" kâğıdı (simgeleri say, grafiğe çiz, "en çok / en az / kaç fazla" soruları). Türkçe tablo-grafik okumayla (Kantin Dedektifi) ve Matematik veri okumayla bağ kurar. Öğrenci verisi yok, KVKK sorusu doğmaz; `Baski/Sosyal/` + tahta sürümü, simgeler kodla (`tools/gorsel-kutuphane.mjs`, 5 Aralık görselli sayfa kararı). İstenirse sonra portala sonuç kodlu kısa bir "grafiği oku" etkinliği eklenir (A28). Kazanım kodu yıllık plandan, doğrulanmalı.
- [~] B16. (2026-12-08 öğretmen onayladı; C31'den taşındı) (2026-12-08: Codex yaptı, yalnız `tools/haftalik-hatirlatma.mjs` değişti; Claude gerçek git ile denedi: "52 değişiklik geride" + "sığ kopya" satırları çıktı. Yayın bekliyor) **"Eski kopya" uyarısı haftalık araca:** 22 Kasım'da (A22) bu bilgisayardaki portal dalı kopyası GitHub'dan geride kaldığı için takip kaydı yapılamamıştı; bugün de yerel portal dalı 24 kayıt, GitHub'ın son indirilen kopyası 77 kayıt gösteriyor ve main klasörü yalnız son 2 değişikliği içeren "sığ kopya". `node tools/haftalik-hatirlatma.mjs` en başa tek satır yazsın: "Portal dalı kopyası GitHub'dan N değişiklik geride — önce güncelle" (ve sığ kopyaysa bunu söylesin). Yalnız araç çıktısı değişir; içerik, portal ve öğrenci verisi etkilenmez. Eski kopya üstüne yazıp canlıyı bozma riskini azaltır. C20'den farkı: etkinlik değil, kopyanın tazeliği.
- [x] B17. (2026-12-17 kart hazır: `Yerel/TEST40/test40-tek-tur-karti.pdf`, git dışı. **İlk tur 2026-12-17, tabloda eksik:** öğretmen "denedim" dedi; saat 01.00 sonrası okunan tabloda Toplama'nın 2 cevabı var, bitiş sonucu yok; Kargo ve Kuvvet'ten o güne ait kayıt yok. Toplama'da "Bitir"e basılmadığı öğretmence doğrulandı. Öğretmen aynı gün kart gruplarını tamamlandı saydı; Toplama, Kargo ve Kuvvet için canlı bitiş sonucu tabloda **görülmedi**. Kart dışındaki ayrı turlar açık. Bir etkinlikte sorun bildirilirse ilgili deneme yeniden açılır. Temsilciler ortak kod karşılaştırmasıyla seçildi: **Toplama Yapalım** (cevap defteri, 39 etkinlikte birebir aynı) → T11–T22, T26, T27; **Kuvvet Deney Atölyesi** (rapor motoru, 27 etkinlikte aynı) → T23–T25, T28; **Kargo Problem Atölyesi** (rapor motoru yeni sürüm, 4 etkinlik) → T29–T32, T34, T46; **ana sayfa** → T37–T39, T41, T42, T49. Ayrı turlar: bilgisayar T43–T45, tahta T28, T47, T48, hafta sonu T35, T40. Temsilci yalnız ortak kaydetme/kilit/bitirme kısmını kanıtlar, etkinliğe özel davranışı kanıtlamaz; öğretmen 2026-12-17: temsilci sorunsuz çıkarsa grubu da kapanır) (2026-12-17 öğretmen onayladı; C32'den taşındı; **ilk sıradaki iş**) (2026-12-06) **Cuma "TEST40 tek tur" kartı:** Deneme listesinde 10'dan fazla açık madde var (T11–T22) ve çoğu aynı adımları (2 cevap → kapat/aç → erken bitir) aynı ortak kodla tekrarlıyor. Öneri: her ortak kod türünden 1 temsilci (ör. rapor motoru v3'lü bir 12. hafta etkinliği, R1 Matematik, R3 Fen, R4 Sosyal) seçilip telefonda 10 dakikalık tek tur kartı; biri sorun çıkarırsa o grubun hepsi denenir. "Bitti = canlıda TEST40 ile denendi" kuralını değiştirmez — temsilcinin grubu kapatıp kapatmayacağına öğretmen karar verir. Kart bu listeden üretilir, öğrenci verisi içermez. A30 ile birlikte.
- [ ] B18. (2026-12-17 öğretmen onayladı; C35'ten taşındı; doğal afet konusuyla birlikte, A32) (2026-12-13) **"Afet Hazırlık Çantası" evde yapılacak aile kartı (SB.4.3.6, 15. hafta):** Öğrenci evde ailesiyle çanta listesi, toplanma yeri ve "önemli telefon" kutusunu doldurur; adres/telefon yerine örnek (uydurma) bilgi yazılır, kâğıt okula öğrenci verisi olarak dönmez. Dil sakin ve kaygı artırmayan tonda; içerikte AFAD'ın çocuklara yönelik resmî önerileri kaynak alınmalı (doğrulanmalı, bu taramada araştırılmadı). Etkinlik/defter notu A32'deki boşluğu veli iletişimiyle birleştirir; `Baski/Sosyal/` altında, portal dalına dokunmaz.
- [ ] B19. (2026-12-17 öğretmen onayladı; C33'ten taşındı; hazırlık ocak başı, karne tarihi okul yazısından doğrulanmalı) (2026-12-13) **"Tatilde 10 Dakika" dönem sonu paketi:** MEB 2026-2027 çalışma takvimine göre 1. dönem 22 Ocak 2027'de biter, karne o gün verilir, yarıyıl tatili 25 Ocak–5 Şubat'tır ([MEB duyurusu](https://www.meb.gov.tr/2026-2027-egitim-ogretim-yili-calisma-takvimi-aciklandi/haber/41057/tr), [Milli Gazete özeti](https://www.milligazete.com.tr/15-tatil-kac-gun-okullar-ne-zaman-kapanacak-meb-takvimindeki-ocak-ve-subat-tarihleri); tarih okul yazısından bir kez daha doğrulanmalı). Öneri: her derse tek A5 "tatilde tekrar" kartı (3 soru, cevaplar arkada) + veliye WhatsApp'a tek mesaj: portalda tatilde açılacak 5 etkinlik (`bu-hafta.json` mantığıyla seçilmiş liste). Öğrenci motivasyonu ve veli iletişimi; öğrenci verisi yok, portal kodu değişmez, KVKK 3 sorusu doğmaz. Hazırlık 4–15 Ocak, üretim Codex (iş bölümü).

### Portalın görsel gelişimi (öğretmen isteği, 2026-11-10)
- [ ] V1. Mevcut görünümü incele: öğrenci portalı (Apps Script), `materyaller.html`, `uygulama.html` ekran görüntüleri (telefon + akıllı tahta)
- [ ] V2. Ortak tasarım dili: renk, yazı tipi, düğme, ders renkleri (Türkçe/Matematik/Fen/Sosyal/İnsan Hakları/Trafik) — B9 ile birlikte
- [x] V3. 2026-11-12 akşam canlıya çıktı (portal 0e6ec65 + main bu-hafta.json). Haftalık şerit main'deki `bu-hafta.json`dan okunur; her hafta güncellenmeli (bitiş: 27 Kasım). Gerçek cihazda öğrenci girişiyle henüz denenmedi. Ana sayfa: ders kartları, "bu haftanın etkinlikleri" şeridi, arama ve ders/konu filtresi
- [ ] V4. Büyük, parmakla kolay kullanılan düğmeler; 9–10 yaş için sade yönlendirme; akıllı tahtada okunaklı boyut
- [ ] V5. Giriş ekranı ve ilerleme görünümü (yıldız/rozet — B5 ile birlikte)
- [ ] V6. Etkinlik küçük resimleri ve kısa açıklamalar (şimdi yalnız ad var)
- [ ] V7. ONAYLANDI 2026-11-12 (öğretmen, sohbetten): uygulama Claude Code'da başlatılınca önce önizleme/taslak gösterilir, yayın öncesi öğretmenin görmesi şart (portal dalı anında canlıya çıkar)

### Değerlendirme Sınavları bölümü (öğretmen isteği, 2026-11-10)
- [~] D1. Kararlar (2026-11-10): sınavlar çoğunlukla KONU bazlı, ünite sonlarında ÜNİTE sınavı da olabilir; öğrenciler istedikleri zaman açabilir; sonuçları yalnız ÖĞRETMEN görür (öğrenciye puan/doğru-yanlış gösterilmez, yalnız "tamamlandı" benzeri nötr bitiş ekranı); ders ve konu, öğretmenin yükleyeceği görsellerdeki sorulardan belirlenecek.
  Süre sınırı YOK, tekrar hakkı sınırı YOK (öğretmen kararı, 2026-11-10). Sıradaki: öğretmen görselleri gönderince ilk deneme sınavı.
- [ ] D2. Portalda ayrı "Değerlendirme Sınavları" bölümü; ders ve ünite bazlı liste
- [x] D3. (2026-11-12 akşam kontrol: zaten tamam — sınav main'de yayında, katalogda görünür, `degerlendirme: konu`; portal dalında `mat-toplama-problemleri-sinav` takipte ve ders listesinde. Aşağıdaki not eski.) Ortak sınav şablonu: ilk deneme hazır → `Deneme/mat-toplama-problemleri-sinav.html` (Matematik, 16 özgün soru, M.4.1.2.4 / M.4.1.3.4 / M.4.1.2.2). Tarayıcıda sınandı (portal iframe'inde mesajlar, klavye, telefon, boş bırakma, yarım kalanı sürdürme, localStorage kapalı). Dosya Matematik/ klasörüne taşındı, katalogda GİZLİ kayıtlı, yerelde commit edildi (bc9983a) ama push edilemedi (bu ortamda GitHub yazma yetkisi yok) → ONAYLANDI 2026-11-12 (öğretmen): Claude Code'da gönderilecek. Portala/sonuç kaydına henüz bağlanmadı; portal kaydı (`oyunId: mat-toplama-problemleri-sinav`) ve sınav bölümü öğretmen onayı bekliyor.
- [ ] D4. Sonuçlar öğretmen raporuna soru bazlı düşsün (B2 ile birlikte; yeni sayfa/sekme portal dalı → onay)
- [ ] D5. Kazanım bazlı sonuç özeti (hangi kazanımda eksik) — B1 ile birlikte
- [ ] D6. Mevcut değerlendirmeleri (Fen Besinler, Fen 1. Ünite, Matematik Doğal Sayılar) bu bölüme taşı; eksik ders/ünite sınavlarını planla (A10)
- [ ] D7. Sınav sonrası yanlış yapılan konuya yönlendirme (B6 ile birlikte)

## C. Ajanın yeni fikirleri
(2027-01-01: C39 ve C40 eklendi, C37 güncelliğini yitirdi; açık fikir 5: C19, C23, C38, C39, C40.)
(2026-12-26: C36 yapıldı ve kapandı (araç yazıldı, denendi; A40'ın sebebi resim değilmiş) → açık fikir 4: C19, C23, C37, C38; 6 yer boş.) (2026-12-25: C36–C38 eklendi; açık fikir 5: C19, C23, C36, C37, C38 — 5 yer boş. Yanlış yere düşmüş dört bitmiş madde (A21, A22, A23, A23-eski) D bölümüne taşındı.) (2026-12-17: C32, C35, C33 → B17–B19; C20, C22, C26, C34 arşive; açık fikir 2: C19, C23, ikisi de beklemede; 8 yer boş.) (2026-12-13: C33–C35 eklendi; açık fikir 9.) (2026-12-08: öğretmen C7, C8, C30, C31'i onayladı → B13–B16; açık fikir 6, 4 yer boş.) (2026-12-06: C27 B bölümüne (B12), C28 ve C29 taslakları teslim edildiği için D'ye geçti → 3 yer açıldı, C30–C32 eklendi; açık fikir 10. C7 ve C8, 10 Aralık'ta 4 haftayı doldurur: o tarihe kadar karar verilmezse bir sonraki taramada arşive iner.) (2026-11-29: C6 arşive, C9 ve C15 D'ye geçti → 3 yer açıldı, C27–C29 eklendi; açık fikir yine 10. En çok 10 açık fikir — öğretmenin kararı 2026-11-27. Ajan yeni fikri ancak yer varsa ekler; 4 hafta karar verilmeyen fikir C-arşiv'e iner. Öğretmen beğendiğini B'ye taşıtır.)


- [ ] C19. (2026-12-17 öğretmen: BEKLESİN; önce TEST40 denemeleri bitsin, arşive indirilmez) (2026-11-15 akşam) **Ortak "Yazıyı büyüt / yüksek kontrast" düğmesi:** Tek küçük ortak dosya (örn. `ortak/erisim.js`) her etkinliğe 2 düğme ekler: yazıyı büyüt, yüksek kontrast. Tahtada arka sıradakiler ve okuma güçlüğü olanlar için işe yarar. A7/B8'den farkı: etkinlikleri tek tek yeniden yazmadan toplu eklenebilmesi. Yeni dosya + etkinlik dosyalarına tek satır eklemek gerekir → onay şart; önce 3 etkinlikte denenmeli (doğrulanmalı).
- [ ] C23. (2026-12-17 öğretmen: BEKLESİN; Avcı'da yönerge yazma 25. haftada, arşive indirilmez) (2026-11-22) **"Yönerge Dedektifi" planı (T.4.3.25, 13. hafta):** Türkçe boşluk analizi 4. madde hâlâ açık: yönergeyi okuyup adım sırasını doğru dizme etkinliği (özgün kısa yönergeler: oyun kuralı, deney adımı, tarif). Yönerge yazma (T.4.4.2) için kâğıt eki. Kazanım kodları yıllık plan çıktısından, doğrulanmalı. Önce Codex'e brif (iş bölümü kuralı).
- [x] C36. (2026-12-26 YAPILDI ama bu depoda işe yaramıyor: `tools/etkinlik-kucult.mjs` yazıldı ve denendi —
  sentetik denemede 2400x1600'lük bir resim 1200x800'e indi, dosya 1,73 MB → 0,36 MB, resim dışı metin bire bir aynı kaldı.
  **Ancak depodaki büyük dosyaların hepsinde resimler zaten düzgün kaydedilmiş:** `adimadimcizim` 17,77 → 17,40 MB,
  `kurtulus` 11,74 → 11,74 MB, `comlekustasi`/`agaclar`/`portreyuzoranlari` ~%1. Yani araç durur, ileride dışarıdan gelen
  büyük resimli bir sayfada işe yarar; A40'ın çözümü bu değil, tekrar eden içerik.) (YENİ 2026-12-25)
  **"Etkinlik küçültücü" aracı (`tools/etkinlik-kucult.mjs`):** Tek dosya HTML'in içindeki
  `data:image/...` resimlerini yeniden kodlar (varsayılan: en çok 1200 piksel en, JPEG kalite 78) ve `<ad>.kucuk.html` yazar
  (`--yerine` dosyanın kendisini değiştirir, `.yedek` bırakır; `--rapor` yalnız ölçer). Resim büyüyorsa ya da açılamıyorsa o
  resme dokunmaz. Windows'ta System.Drawing ile çalışır (`resim-kirp.mjs` ile aynı yol), ek kurulum istemez.
  Öğrenci verisi yok, KVKK 3 sorusu doğmaz. Yayından önce resimler ekranda eskisiyle karşılaştırılır, öğretmen onaylar.
- ~~C37.~~ (2027-01-01: güncelliğini yitirdi; Deneme-4 hazırlanıp yayınlandı, araç yapılmadı. Açık fikir sayılmaz; sonraki deneme istenirse yeniden yazılır.) (2026-12-25)
  1–15. haftası ve 80 yazılı soru; sorular dört ayrı Codex isteminden geliyor (`denemeler/deneme-4/CODEX-ISTEM.md`). Küçük bir
  araç her sorunun kazanım kodunu planın 1–15. haftasıyla karşılaştırıp ders ders tablo yazsın: hangi kazanımdan kaç soru var,
  hangisi hiç yok, plan dışı kod var mı. Böylece baskıdan önce boşluk görülür (deneme-3'te bu elle bakılmıştı).
  `tools/mat-unite3-kontrol.mjs` aynı işi tek ders için yapıyor, ondan türetilebilir. Yalnız araç; içerik, portal ve öğrenci
  verisi değişmez.
- [ ] C38. (YENİ 2026-12-25) **Haftalık hatırlatmaya kazanım eşleşmeli "eksik" satırı:** `kazanim-haritasi.mjs` kazanımı KODLA
  eşleştirebiliyor ama çıktısı `Baski/kazanim-haritasi.html` dosyasına gidiyor; `haftalik-hatirlatma.mjs` ise kazanımları ve
  portaldaki her şeyi ADLA yan yana listeleyip eşleştirmeyi okuyana bırakıyor (bu yüzden A28/A32/A35'te hep "doğrulanmalı"
  yazdı). Öneri: hatırlatmanın her ders başlığının altına tek satır — "bu hafta eksik: `<kod>` etkinlik yok · defter notu yok".
  Haritanın hesabı yeniden kullanılır, yeni mantık yazılmaz. Defter notu tarafı A41 bitince doğru çalışır. Yalnız araç çıktısı
  değişir.




- [ ] C39. (YENİ 2027-01-01) **Kaynak ödev kartı için "süresi doluyor" uyarısı:** `kaynak-odev.json` şu an 28–31 Aralık listesini gösteriyor, `bitis` 3 Ocak; yeni liste yayınlanmazsa kart 4 Ocak'ta gizlenir. `haftalik-hatirlatma.mjs` en başa tek satır yazsın: "Kaynak ödev kartı <tarih> günü kapanacak, sonraki hafta için liste yok". Yalnız araç çıktısı; öğrenci verisi yok, KVKK sorusu doğmaz.
- [ ] C40. (YENİ 2027-01-01) **Defter notu resimlerini adını değiştirmeden küçültme:** 1,5 MB üstü 30 defter notu resmi var (en büyükleri 2,9 MB; bakılan iki örnek 1024×1536 PNG). Telefonda yavaş açılıyor. Öneri: önce tek notta, dosya adı ve uzantısı aynı kalacak biçimde PNG renk sayısını azaltmayı denemek; yazı okunurluğunu öğretmen karşılaştırıp onaylarsa ötekilere uygulamak. Kazanç ölçülmedi, doğrulanmalı; bu bilgisayarda gereken araç olup olmadığına da bakılmalı. Öğrenci verisi yok.

## D. Tamamlananlar
- (2026-12-19 öncesi: `IYILESTIRME-ARSIV.md`)
- [x] A32. (2027-01-01 kapandı) **Doğal afetlere hazırlık (SB.4.3.6):** portal etkinlikleri (`sos-afet-hazirlik`, Deprem Okulu), beş defter notu + kes-yapıştır, etkinlik kâğıdı + cevap anahtarı + tahta sürümü ve açık uçlu kâğıt `Baski/Sosyal Bilgiler/Afetlere Hazırlık/` içinde. Aynı maddede anılan Trafik TG.4.1.9 ve İnsan Hakları Y.4.3.1 etkinlikleri de yayında. Aile kartı (B18) ayrı madde olarak açık; TEST40 denemeleri ayrı.
- [x] A1. (2026-12-19 kapandı: R4c ile kalan 6 dosyaya sonuç kodu + soru soru kayıt eklendi, takibe alındı; portal testi 97/97.
  Kodsuz yalnız `gecegunduz3d` kaldı (karar gereği). TEST40 maddeleri aşağıda) **2026-12-06 ölçüm (araçla):** katalog 86 kayıt, gizli 0. `sonuc-takip-kontrol --hepsi`: 75 etkinlik TAMAM (sonuç kodu var + takipte, kimlikler uyuşuyor), 7 dosyada sonuç kodu yok: `Fen/gecegunduz3d.html` (karar: kod almaz) + R4b sonrası kalan 6 dönüşüm adayı (Sosyal kurtulus, millikultur, millimucadele; İnsan Hakları cocukveyetiskinfarklar, hakozgurluksorumluluk; Trafik temelkavramlar). GitHub portal dalının son indirilen kopyasında R4b kimlikleri (`sos-ilgi-ihtiyac-yetenek`, `sos-kendini-onun-yerine-koy`) ve 12. hafta kimlikleri var; bu bilgisayardaki portal dalı kopyası hâlâ eski (24 kayıt) — yanıltmasın. **2026-11-29 ölçüm (sayım elle; doğrulanmalı):** katalog 83 kayıt (gizli 0); Oyunlar hariç 79 etkinlikten 35'inde sonuç kodu var, 44'ünde yok (eskiden "45"); `sonuc-takip-kontrol --hepsi`: "kural tamam" (sonuç kodlu her etkinlik takipte). Origin portal dalında takipli 38; bu bilgisayardaki portal dalı kopyası 31 commit geride (24 gösteriyor, yanıltmasın). 12 eski etkinliğin cevap defteri kodu main'de var (T7 denemesi bekliyor).
  **2026-11-27 ölçüm (`node tools/sonuc-takip-kontrol.mjs --hepsi`):** sonuç kodu olan her etkinlik takipte; A22'deki 7 etkinlik 27 Kasım'da takibe alındı. KALAN: 45 eski etkinlikte sonuç kodu hiç yok (yalnız "bitirdim" bildirimi) ; `Matematik/carpmaatolyesi.html` 27 Kasım'da 10 işlemlik görevle takibe alındı (site 9d8ff9b, portal 05f38aa). Not: portal dalında `tests/ogrenci-ozet.cjs` değişikliksiz hâlde de başarısız (önceden var, incelenmeli). Bundan sonra `.github/workflows/icerik-bekcisi.yml` her gönderimde denetler. Eski not: (2026-11-22 güncel) Portal dalında takipli kayıt 24; katalogdaki 74 ders etkinliğinin (Oyunlar hariç) ~51'i takipsiz (yol karşılaştırması, doğrulanmalı). En acil: A22 (bu haftanın şeridindeki 7 yeni etkinlik). (skill: 4d-etkinlik-takibe-al)
- [x] A17. (2026-12-19 kapandı: `ozdeyis.PNG` artık yok, yalnız `ozdeyisler.png` var) (YENİ 2026-11-12) `Turkce/DefterNotlari/ozdeyis.PNG` depoda takipsiz (git'e eklenmemiş) görünüyor ve `ozdeyisler.png` ile aynı konu olabilir → öğretmen: iki dosya aynı mı, biri fazla mı? (A6 ile birlikte düzenlenir)
- [x] A20. (2026-11-23) `bu-hafta.json` yerelde hazırlandı: başlık "10–12. hafta • 23 Kasım–11 Aralık", bitiş 11 Aralık, 12 etkinlik yolu dosyalarla eşleşiyor. 2026-11-27 öğretmen onayıyla main'e gönderildi. 12. haftanın yeni etkinlikleri çıkınca şerit yeniden düzenlenebilir; sınır 12.
- [x] A26. (2026-11-29 öğretmen kararı: "senin kararına bırakıyorum" → karar verildi; commit bce6bf5, gönderilmedi) `docs/PORTAL-OZETI-YAPAY-ZEKA-ICIN.md` (sır taraması temiz) ve `tools/etkinlik-sayfasi/mat-carpma-kutulu.mjs` depoya alındı; `Paylasim/` `.gitignore`'a eklendi (dağıtım paketi yerelde kalır). Eski soru: **Depoda takipsiz 3 yeni öge:** `Paylasim/` klasörü, `docs/PORTAL-OZETI-YAPAY-ZEKA-ICIN.md`, `tools/etkinlik-sayfasi/mat-carpma-kutulu.mjs` git'e eklenmemiş görünüyor. Öğretmen: bunlar kalsın mı (commit) yoksa yerel mi kalsın (`.gitignore`)? `Paylasim/` içinde öğrenci verisi olmadığı doğrulanmadan GitHub'a gitmemeli.
- [x] A29. (2026-12-17 öğretmen: ayrı ek görev YAPILMAZ; 1000'in katlarıyla çarpma B13'ün ilk tekrar konusu olur) (2026-12-08: Codex raporu `docs/a29-kapsam-raporu.md` → **kısmen**: 5/25/50 parçası 15 maddeyle tam; 10/100/1000'in 2–9 katlarıyla kısa yoldan çarpma yalnız 1 açık madde, 1000'in katları 0. Ek görev kararı öğretmende) (YENİ 2026-12-06) 12. hafta **M.4.1.4.3** (10, 100, 1000'in katlarıyla çarpma) için kodu yazılı etkinlik görünmüyor; `Uzay Kargo` M.4.1.4.4–5'i işaretliyor. `Kısa Yoldan Çarpma` ya da `Çarpma Ustaları` kapsıyor olabilir → doğrulanmalı; gerekirse yalnız kısa bir ek görev brifi.
- [x] A30. (2026-12-08 öğretmen onayıyla uygulandı: listedeki 4 Aralık T16 → T27, T15 → T28; T22 ve T26 (R4b) eklendi; T23–T25 Fen deney atölyeleri için zaten kullanılmıştı; 3 Aralık ekindeki T15–T21 numaraları aynen kaldı) (YENİ 2026-12-06) **TEST40 deneme listesi düzeni:** üstteki 3 Aralık ekindeki T15–T21 ile aşağıdaki listedeki T15/T16 aynı numaraları farklı işler için kullanıyor; T22 (Aile Tarihi) ve R4b (İlgi-İhtiyaç-Yetenek, Kendini Onun Yerine Koy) yayın sonrası denemesi listede onay kutusu olarak yok. Öğretmen cuma denerken karışmasın diye numaralar tekleştirilmeli (takip ajanı bir sonraki taramada öğretmen "evet" derse yapar; şimdilik yalnız not). Fikir C32 ile ilgili.
- [x] A31. (2026-12-17 kapandı, geçersiz: şerit 13 Aralık kararıyla kaldırıldı, portal kodu `bu-hafta.json`'u artık kullanmıyor) (YENİ 2026-12-13) **`bu-hafta.json` 18 Aralık Cuma günü bitiyor** (şerit kendiliğinden gizlenir). 21 Aralık haftası (14. hafta) için yeni şerit gerekiyor: Matematik Bölme (M.4.1.5.1–2 → `Bolmeustalari`), Sosyal yer şekilleri (SB.4.3.5 → `Yeryüzü Gezgini`), Fen kuvvet (devam), Türkçe Karşılaştırma Dedektifi. Önerilen: 18 Aralık'a kadar öğretmen onayıyla en çok 12 yol seçilsin (`icerik-denetle.mjs` geçince main'e). Yalnız şerit dosyası değişir.
- [x] A34. (2026-12-19 öğretmen onayıyla main'e gönderildi, commit 9f94b42) (2026-12-19, öğretmen onayladı) **21–25 Aralık kaynak ödev planı:** `kaynak-odev.json` ve `kaynak-kitap/ilerleme.json` yerelde güncellendi (yedek geçici klasörde; `git diff` ile görülebilir). Öğretmen kararları: Fen Avcı 35–42; Fen Ödev Yaprakları bu hafta verilmez (pas); Mıknatıs işlendi, yalnız Karşılaştırma işlenmedi; hafta sonu 11. hafta yaprağı eklendi. Plan: Türkçe Avcı 101–106 (yeşil test 105–106), Matematik Avcı 109–116, Fen Avcı 35–42, Sosyal Avcı 37–38; ev ödevi Pazartesi–Cuma Türkçe 43–44, Matematik 49–52, Sosyal 29–30. İlerleme düzeltildi (Türkçe Avcı 106, Fen Avcı 42, Matematik 116, Sosyal 38). Bekliyor: `main`'e gönderme (öğretmen onayıyla Claude Code'da), sonra portalda "Kaynak Kitap Ödevlerim" kartı 21 Aralık'tan görünür. Şerit artık yok (A31). Fen s. 43 öğretmen sayfa numarası 42 olarak belirledi.
- [x] A21. (2026-12-04) Resmî TDK sözlük sorgusuyla doğrulandı: kuru yemiş ayrı; yeraltı ve yer altı farklı anlamlı iki madde. Yeraltı sorusuna anlam bağlamı eklendi. Ünvan anahtarı ve sözlükte iki biçimi de bulunan çeldiriciler de kontrol edildi. Ayrıntı `docs/R2b-YAZIM-DENETIMI-2026-12-04.md`; gerçek portal denemesi T16 açık.
- [x] A22. (2026-11-27 kapandı: 7'si de portal takip listesinde, araçla doğrulandı; TEST40 denemesi T listesinde.) (YENİ 2026-11-22) **Bu haftanın şeridindeki 12 etkinliğin 7'si takipsiz** (sonucu öğretmen raporuna düşmez): Türkçe Gerçek mi Hayal mi, Türkçe Bilgi Dedektifi, Matematik Çarpma Ustaları, Fen Sağlığımı Ben Korurum, Sosyal Kroki Atölyesi, İnsan Hakları Haklarımızın Peşinde, Trafik Ulaşım Araçları. Hepsi 20 Kasım'da eklendi. Öğretmen: pazartesi 23 Kasım'dan önce takibe alınsın mı? (Portal dalı → onay şart; Claude Code'da `4d-etkinlik-takibe-al`.) Doğrulanmalı: aynı işi mevcut takipliler kapsıyor olabilir. (2026-11-23 hazırlık notu) Etkinlik sayfaları sonuç mesajını gönderiyor; kimlikler: tur-gercek-hayal, tur-bilgi-kaynagi, mat-carpma, fen-alkol-sigara, sos-kroki, insan-hak-kisitlama, trafik-ulasim-araclari; kazanım kodları sayfalardan: T.4.3.26/27, T.4.3.36, M.4.1.4.1–2, F.4.2.1.5, SB.4.3.2, Y.4.2.4–5, TG.4.1.7 (hepsi doğrulanmalı); maxTotal 200 (diğerleriyle aynı). Kayıt YAPILMADI: bu bilgisayardaki portal dalı kopyası GitHub'dan 12 değişiklik geride ve güncelleme indirilemedi (bağlantı yarım kaldı); eski kopya üstüne yazmak canlıyı bozabilir. Claude Code'da `git pull` ile güncelleyip `4d-etkinlik-takibe-al` ile yapılmalı, önce öğretmene gösterilip onay alınmalı.
- [x] A23 / A17 → 2026-11-27 öğretmen kararı: `ozdeyis.PNG` fazlalıktı, silindi (`ozdeyisler.png` kalır); repo keşfi dosyaları gönderildi. `Oyunlar/sayikosucusu.html` silindi; reddedilen "Kısa Yol Kervanı" `Yerel/taslaklar/`'da (git dışı), ileride Matematik etkinliğine çevrilebilir.
- [x] A23-eski. (YENİ 2026-11-22) `Turkce/DefterNotlari/ozdeyis.PNG` hâlâ git'te takipsiz (A17) ve `docs/repo-kesif/2026-11-21.md` ile `incelenenler.md` değişikliği commit edilmemiş görünüyor; öğretmen kararı: ozdeyis.PNG mi ozdeyisler.png mi kalsın?

## E. Haftalık ajan günlüğü
- (2026-12-19 öncesi: `IYILESTIRME-ARSIV.md`)
- 2026-12-19: Öğretmen sohbette: Türkçe Avcı s. 101+ ve Fen Avcı s. 35–43 geçen haftadan kaldı; bölme defter notu ilk sayfa yazıldı. 21–25 Aralık kaynak ödev taslağı çıkarıldı (A34), dosyalara yazılmadı. Hata: şerit için hazırladığım taslak, şeridin 13 Aralık'ta kaldırıldığı kararını (A31) atladığım için gereksizdi.
- 2026-12-19 (devam): Öğretmen yanıtları: Fen Avcı 35–42, Fen yaprağı pas, hafta sonu yaprağı verilir. Kaynak ödev planı yerelde yazıldı, gönderilmedi (A34).
- 2026-12-25: Değişen: katalog 96 → 142 kayıt (Görsel Sanatlar 14, Müzik 2 dahil), sonuç kodlu ve takipli 123 etkinliğin hepsi TAMAM, `aria-` 129/142'ye çıktı; biten 12 A maddesi D'ye taşındı, A37'nin defter notu borcu kapandı. Yeni eksik: A38 (araçlar Müzik/Görsel Sanatlar'ı görmüyor, Gürlük Ustası hâlâ yok), A39 (17 etkinlikte `unite` boş), A40 (17,8 MB'lık etkinlik), A41 (defter notu–kazanım eşleşmesi 73 eksik), A42 (`alert()`). Yeni fikir: C36–C38. Bekliyor: 61 TEST40 denemesi, A37'nin T74–T82'si, sosyometri kalıcı silme, e-Okul formu silme, gizlilik metni müdür onayı.
- 2026-12-26: Öğretmen "17,8 MB'ı küçült" dedi. Küçültme aracı yazıldı ve denendi (C36 kapandı), ama ölçüm başka bir şey gösterdi: `adimadimcizim.html`'deki 172 fotoğraf zaten küçük kaydedilmiş, yeniden kodlamak 17,77 → 17,40 MB getiriyor. Asıl sebep: resimlerin 138'i `agaclar`, `comlekustasi` ve `portreyuzoranlari` sayfalarındakilerle bire bir aynı — sayfa üç etkinliğin ikinci kopyası. A40 ölçümle güncellendi ve öğretmen kararına bırakıldı (kaldır / bağlantı listesine çevir / dursun). Hiçbir etkinlik dosyası değiştirilmedi.
- 2026-12-26 (devam): Öğretmen kararı: "Tüm Etkinlikler" sayfası kaldırılsın, olmayan konular sonra eklenir. Sayfa, mini resmi, paket dosyası ve katalog satırı kaldırıldı; `baski-duzen.json` ve iki mini resim sahnesi temizlendi; birebir kopya `Baski/_Kaynaklar/Görsel Sanatlar/` altına alındı (GitHub'a gitmez). Katalog 143 → Görsel Sanatlar 13 etkinlik; içerik denetimi 0 HATA, mini resim 133/133, sonuç-takip "kural tamam". Ayrı dosyası olmayan 19 konu A43'e yazıldı; T91 denemesi geçersiz işaretlendi. **Öğretmen onayıyla yayınlandı** (commit `8064ad9`; Actions yeşil, canlı katalogda yok, adres 404). Not: commit önce yanlışlıkla `antigravity/ag1-sayiproblemleri-kucult` dalına düştü (paralel oturum dalı değiştirmişti), `main`'e alındı ve o dal eski yerine döndürüldü; Antigravity'nin yarım AG1 işi commit dışında bırakıldı (sonra kendi dalına `fdd1a18` olarak girdi).
- 2026-12-26 (üçüncü): Öğretmen eksik 19 konudan **Enerji Tasarrufu**'nu seçti. Kaldırılan sayfanın kaynağından tek konu çıkarmak için `tools/cizim-konusu-ayir.mjs` yazıldı; aracın denemesi yayındaki `daglararasindakoy.html`'i birebir yeniden üreterek geçti. `GorselSanatlar/enerji.html` (658 KB) üretildi, katalog + ünite + mini resim eklendi, Edge'de 1. ve 5. seviye çizdirildi. Pedagojik denetim iki önemli bulgu verdi (ters armut benzetmesi, yanlış "duy" tanımı); ikisi de düzeltildi ve ekranda doğrulandı. Deneme T110. Kalan 18 konu tek komutla alınabilir. **Yayın onayı bekliyor, gönderilmedi.**
- [x] 2026-12-26 (dördüncü) **ONAY ALINMADAN YAYINA ÇIKTI — öğretmen 2026-12-26'da "kalsın" dedi, etkinlik yayında kalıyor; gizlenmedi.** Enerji Tasarrufu etkinliği öğretmenin "bakayım" demesini beklerken, aynı klasörde çalışan paralel oturum kendi deneme-3 işini commit ederken benim hazırda bekleyen (stage edilmiş) altı dosyamı da yanına alıp **gönderdi**: commit `77d4c29` "Deneme-3 yenilendi…" içinde `GorselSanatlar/enerji.html`, mini resmi, `tools/cizim-konusu-ayir.mjs`, mini resim sahnesi ve katalog satırı var; commit origin'e gitmiş durumda, yani etkinlik canlıda. İçerik denetimden ve pedagojik denetimden geçmiş olduğu için zararlı bir şey yayınlanmadı, ama **öğretmen görmeden yayına çıktı**. Seçenek: (a) kalsın, (b) katalogda `"gizli": true` yapılıp öğretmen bakana kadar öğrencilerden saklansın. **Ders:** aynı depo klasöründe iki oturum çalışırken `git add` ile bekletilen dosyalar ötekinin commit'ine karışıyor; bundan sonra dosyalar ancak commit edilecekleri anda stage edilmeli, ya da iş ayrı bir worktree'de yürütülmeli.
- 2026-12-26 (beşinci): Öğretmen kalan 18 konudan **Gölgeli Elma ve Bardak**ı seçti (28 Aralık–8 Ocak haftalarının kazanımı G.4.1.7). `GorselSanatlar/golgelielma.html` (859 KB) üretildi; katalog satırı, ünite ve mini resim eklendi; kazanımlar G.4.1.5 ve G.4.1.7 yıllık plandan doğrulandı. Pedagojik denetim **21 bulgu** verdi (biri engelleyici: 1. seviyede masa çizgisinin yönü ters yazılmıştı, ayrıca o adım elmadan önce geliyordu); hepsi önce kaynak kodda doğrulandı, sonra 32 metin değişikliğiyle düzeltildi, biri koda dokundu (2. seviyedeki açık ton artık bütün elmayı kapsıyor). Denetimler: içerik 0 HATA / 145 dosya, mini resim 135/135, sonuç-takip "kural tamam", `koy` denemesi hâlâ birebir geçiyor; Edge'de 1., 2. ve 5. seviye kara kalem ve boya kalemiyle çizdirildi, konsol temiz. Deneme maddesi T111. Etkinlik önce `"gizli": true` ile bekletildi (26 Aralık'taki onaysız yayın olayının dersi), öğretmen "yayına al" dedi, `false` yapılıp gönderildi.
- 2026-12-26 (altıncı): Gölgeli Elma öğretmen onayıyla yayına alındı (commit `9133689`; canlı katalogda 145 kayıt, Görsel Sanatlar 15, sayfa 200/862 KB, üç Actions işi yeşil). Ardından öğretmen **Küp, Küre ve Silindir**'i seçti. `GorselSanatlar/kupkuresilindir.html` (541 KB) üretildi; katalog, ünite ve mini resim eklendi. Pedagojik denetim **22 bulgu** verdi; iki engelleyici (koninin hangi yanının çizilmeyeceği ters yazılmıştı, elips tanımı yanlıştı) dahil 21'i düzeltildi. Denetçinin bir bulgusu ekranda doğrulanamadı, uygulanmadı; iki ek düzeltme ekranda görülerek eklendi. Denetimler: içerik 0 HATA / 146 dosya (1 gizli), mini resim 136/136, sonuç-takip tamam, `koy` denemesi birebir geçiyor, konsol temiz. Deneme T112. **Süreler ortak dosyada olduğu için değiştirilmedi** (14 sayfayı birden etkiler) → A44 olarak öğretmene soruldu. Etkinlik önce `"gizli": true` ile bekletildi, öğretmen "yayına al" dedi, `false` yapılıp gönderildi.
- 2027-01-01: Katalog 153, takip kuralı tamam; A32 (afet) kapandı, A45 (Fen ve Sosyal ünite değerlendirmesi) ve A46 (16. hafta Türkçe okuma anlama) eklendi, C39–C40 yazıldı. Bekliyor: 3 Ocak Deneme-4, 3 Ocak'ta süresi dolan kaynak ödev kartı, B19 tatil paketi (4–15 Ocak), 81 açık + 2 yarım TEST40 maddesi. Yerel portal dalı kopyası GitHub'dan 100 değişiklik geride (dokunulmadı).
