# 4/D Sınıf Portalı: başka bir yapay zekâ için özet

**Hazırlanma tarihi:** 25 Kasım 2026. Hazırlayan: Claude (Claude Code).
**Dayanak:** depo dosyaları, `main` ve portal dalının GitHub'daki güncel hâli, git geçmişi, proje kuralları.
**Denenmeyen:** Bu özet hazırlanırken canlı site, öğrenci portalı, öğretmen paneli ve Google tablosu açılıp denenmedi.

> Bu dosya bir **anlık fotoğraftır**, kural kaynağı değildir. Bir bilgi asıl dosyayla çelişirse asıl dosya geçerlidir
> (bkz. bölüm 12). Öğrenci adı, öğrenci kodu, anahtar ve tablo kimliği bilerek yazılmamıştır.

---

## 0. Önce bunu oku (bir dakikada)

1. Bu, bir ilkokul **4. sınıf öğretmeninin** (4/D, 39 öğrenci, MEB müfredatı) kendi sınıfı için kurduğu sistemdir.
   Asıl amaç öğretmenin yükünü azaltmak ve öğrencilerin **konuyu anlayıp anlamadığını izlemektir**. Ticari ürün değildir.
2. **Öğretmen kod bilmez.** Sade Türkçe konuş; bir şey yapması gerekiyorsa tıklayacağı yeri tek tek yaz.
3. Üç parça var: herkese açık **etkinlik sitesi**, kodla girilen **öğrenci portalı**, öğretmene özel **öğretmen raporu**.
4. İki dal canlıya bağlıdır: `main` → site; `hazirlik/kazanim-takibi-20261101` → portal ve rapor.
   **Portal dalına gönderilen kod kendiliğinden canlıya çıkar.** Onaysız hiçbir şey gönderme.
5. Öğrenci verisini isteme, kullanma, depoya yazma. Kazanım kodu uydurma. Denemediğin şeye "çalışıyor" deme.

## 1. Sistem nasıl kurulu?

| Parça | Nerede? | Ne yapar? | Benzetme |
|---|---|---|---|
| Etkinlik sitesi | GitHub `main` → GitHub Pages: `https://ismailkaya33.github.io/4.SINIF/` | Etkinlikler, oyunlar, defter notları, değerlendirmeler | Kütüphanedeki kitaplar |
| Öğrenci portalı | Google Apps Script (öğrenci projesi), kaynağı portal dalında `portal/appsscript/` | Giriş, etkinliği açma, sonucu kaydetme, duyuru, anket | Kütüphanenin kapısı ve kayıt defteri |
| Öğretmen raporu | **Ayrı** Apps Script projesi, kaynağı `portal/ogretmen-rapor/` | Sonuçları, anketleri, sosyometriyi öğretmene gösterir | Öğretmenin not defteri |
| Veri | Öğretmenin özel Google E-Tablosu | Bütün kayıtlar burada durur | Kilitli dolap |
| Üretim yeri | Öğretmenin bilgisayarı, `C:\Users\ismai\Projeler\4.SINIF` | İçerik, baskı, araçlar | Atölye |

```
Öğrenci ──6 karakterli kod──> Öğrenci portalı (Apps Script)
                                 │  etkinliği kendi içinde pencere (iframe) olarak açar
                                 ▼
                         Etkinlik (github.io, tek HTML)
                                 │  bitince postMessage: 4d:activity-finished
                                 ▼
                         Portal mesajı denetler + oturum anahtarını ekler
                                 ▼
                         Sunucu yeniden denetler → ETKINLIK_SONUCLARI
                                 ▼
                         Öğretmen raporu tabloyu okur ve gösterir
```

**Etkinlik asla doğrudan tabloya yazmaz ve öğrencinin kim olduğunu bilmez.** Öğrenci kodu etkinlik sayfasına taşınmaz.

### Dallar

| Dal | İçerik | Ne olur? |
|---|---|---|
| `main` | Site, içerik, araçlar, kurallar | Birkaç dakikada GitHub Pages'te yayında |
| `hazirlik/kazanim-takibi-20261101` | Portal + rapor kaynağı | `portal/appsscript/**` ya da `portal/ogretmen-rapor/**` değişince GitHub Actions denetler, testleri çalıştırır ve mevcut Apps Script uygulamasını **canlıda** günceller (adres değişmez) |
| `claude/site-gelistirme`, `claude/ogretmen-paneli-gelistirme` | Bulut otonom ajanının çalışma dalları | Canlıya çıkmaz |
| `yedek/…`, `backup/…`, `pilot/…`, `test/…` | Eski yedek ve denemeler | Yayın yok |

`main` ile portal dalı birbirinden **çok ayrılmıştır; birleştirme (merge) yapılmaz**. Portal işi ayrı bir çalışma
kopyasında yapılır. Bu bilgisayardaki yerel portal dalı GitHub'dan **12 gönderi geridedir**: portal işine başlarken önce güncelle.

## 2. `main` klasör haritası

| Yol | İçerik |
|---|---|
| `Turkce, Matematik, Fen, Sosyal, Insanhaklari, Trafik` | Ders etkinlikleri (`.html`) ve `DefterNotlari/` |
| `Oyunlar` | Eğlence oyunları; **sonuç kaydı, defter notu, değerlendirme yok** |
| `test/` | İki eski takipli etkinlik burada durur; silme |
| `icerik-katalogu.json` | Portalın, raporun ve kataloğun okuduğu içerik listesi |
| `defter-notlari.json` | Defter notlarının tek listesi |
| `bu-hafta.json` | Portal ana sayfasındaki "Bu Haftanın Etkinlikleri" şeridi (en çok 12, `bitis` tarihinden sonra gizlenir) |
| `materyaller.html` | Girişsiz açık katalog |
| `uygulama.html, manifest.json, sw.js, cevrimdisi.html` | Telefona kurulum (PWA) |
| `gizlilik.html, veli-onay-formu.html` | KVKK aydınlatma metni ve veli onay formu |
| `tools/` | Üretim araçları (bölüm 6) |
| `.claude/skills/`, `.claude/agents/` | Ayrıntılı çalışma kuralları ve denetçi ajanlar |
| `Promptlar/` | Dış yapay zekâlar için iş türü başına hazır istemler |
| `docs/` | İş bölümü belgesi, repo keşif raporları, bu özet |
| `CLAUDE.md`, `MIMARI.md`, `IYILESTIRME-LISTESI.md` | Ana kurallar, mimari, bekleyen işler ve öğretmen kararları |

**GitHub'a gitmeyen yerel klasörler:** `Baski/` (basılacak işler, çizimler), `VeliRaporlari/`, `YillikPlan/`, `KVKK/`,
`Yerel/`, kökteki ClassDojo PDF'i. Bunlarda öğrenci verisi olabilir.

## 3. Sayılarla durum (25 Kasım 2026, dosyalardan sayıldı)

- Katalogda **78** içerik, gizli yok: Türkçe 23, Matematik 18, Fen 13, Sosyal 10, İnsan Hakları 6, Trafik 4, Oyunlar 4.
  Bunların 6'sı konu ya da ünite değerlendirmesi.
- `defter-notlari.json`: **55** defter notu satırı.
- Sonucu rapora düşen (takipli) etkinlik: **31** (29'u ders klasörlerinde, 2'si `test/` altında).
- Katalogdaki ders etkinliklerinden takipsiz olan: **45**.
- Bu haftanın şeridindeki 12 etkinliğin **12'si de takipli**.

## 4. Etkinlik teknik sözleşmesi

### 4.1 Sonuç mesajı (değiştirilemez biçim)

```js
window.parent.postMessage({
  type: '4d:activity-finished',
  schemaVersion: 1,
  activityId: 'tur-ikilemeler',      // portal kayıt listesindeki id
  attemptId: 'ik_…',                 // her oynayışta yeni; 12–80 karakter: A-Z a-z 0-9 _ -
  correct: 16, wrong: 0, total: 16,  // correct + wrong = total
  wrongAttempts: 4,                  // toplam yanlış deneme
  firstTry: 12,                      // ≤ correct
  durationSeconds: 300               // ≤ 86400
}, '*');
```

- Oyun sonunda **bir kez** gönderilir; "Yeniden oyna" yeni `attemptId` üretir.
- Portal şunları denetler: mesaj `https://ismailkaya33.github.io` adresinden **ve** açtığı pencereden mi, `activityId` o an
  açık etkinlik mi, biçim doğru mu. Sunucu sayıları yeniden denetler; `total` o etkinliğin `maxTotal` sınırını aşamaz.
- Aynı öğrenci + etkinlik + deneme ikinci kez yazılmaz. Kayıt başarılıysa etkinlik "tamamlandı" da işaretlenir.
- Bütün sayılar **tam sayı** ve ≥ 0 olmalı.
- `4d:item-result` (soru bazlı) mesajını rapor motoru gönderir ama portal **kaydetmez**. Soru bazlı kayıt yalnız Fen Besinler
  değerlendirmesinde, `4d:question-answer` mesajıyla vardır.
- Sonuçlar tarayıcıda hesaplanır; öğretime yol gösterir, **güvenli sınav kaydı değildir**.

### 4.2 Dosya kuralları

- Tek HTML dosyası, internetsiz çalışır: dış kütüphane, font, resim, ağ isteği yok. Yeni dosya hedefi < 500 KB.
  (Okul ağında github.io engelli; tahtada telefon interneti ya da Drive'dan indirilen dosya kullanılıyor.)
- Dosya adı ASCII, küçük harf, boşluksuz. **Var olan dosyanın adı değiştirilmez**: yol, portalda kimliktir ve eski
  "tamamladım" kayıtları kopar. `Turkce/sozavcıları.html` bu yüzden Türkçe karakterli adıyla kalır.
- `alert/confirm/prompt` yok. `localStorage` her zaman `try/catch` içinde; kapalıyken de çalışmalı.
- Öğrenciye ad, numara ya da kod sorulmaz.
- Telefon (360 px) ve akıllı tahtada taşmaz; fare, dokunma ve klavyeyle çalışır; yazı ≥ 18 px; `lang="tr"`.
- Yeni etkinlik kalıbı: `.claude/skills/4d-icerik-uret/assets/oyun-iskeleti.html` + `rapor_motoru.js`.

### 4.3 Yeni etkinlik nasıl yayınlanır?

1. Dosya ders klasörüne konur, denetlenir, öğretmenden onay alınır, `main`'e gönderilir.
2. GitHub Actions dosyayı `icerik-katalogu.json` listesine kendisi ekler; 2–3 dakikada portalda "YENİ" olarak görünür.
   **Bu aşamada oynanır ama sonucu rapora düşmez.**
3. Takip için portal dalında `portal/etkinlik-kayitlari.json` → `otomatikSonuc` (ve ders listesindeyse
   `seciliEtkinlikler`) listesine satır eklenir.
4. `node tools/katalog-esitle.mjs`, ardından `node .github/scripts/verify-appsscript-integration.mjs` çalıştırılır.
   Kodda `KATALOG BASLA … KATALOG BITIR` arası elle düzenlenmez.
5. **Öğretmen onayı** → gönderim → GitHub Actions ve site kontrolü → öğretmen TEST40 ile dener.

## 5. Portal ve öğretmen raporu

### 5.1 Öğrenci portalı

- **Giriş:** 6 karakterli kod (harf/rakam). Doğruysa rastgele oturum anahtarı verilir; tabloda yalnız özeti (hash) saklanır,
  7 gün geçerlidir. Öğrenci kimliği her istekte **sunucuda oturumdan** bulunur.
- **Giriş sınırı:** aynı yanlış kod 5 kez ya da 5 dakikada toplam 60 yanlış deneme → 5 dakika bekleme. Başarılı girişler sayılmaz.
- **Ana sayfa:** kısayollar, arama, ders süzgeci, Bu Haftanın Etkinlikleri, ders kartları (etkinlik / değerlendirme /
  defter notu sekmeleri, YENİ rozeti), Benim Köşem (ilerleme).
- **Diğer bölümler:** duyurular, anketler, defter notunu yazdım işareti, Aylık Davranış Raporum, Ayın Yıldızları ve Onur
  Listesi, Sınıf Arkadaşlarım (sosyometri; öğretmen açmadıkça görünmez).

| Sunucu dosyası | İşi |
|---|---|
| `Kod.gs`, `OgrenciOturum.gs`, `GirisGuvenligi.gs` | Açılış, giriş, oturum, deneme sınırı |
| `EtkinlikKayitDefteri.gs`, `EtkinlikSonuclari.gs` | İzin listesi, sonuç kaydı, ilerleme özeti |
| `OgrenciCalismaDurumu.gs` | Defter notu ve "tamamladım" beyanları |
| `OgrenciDuyurulari.gs`, `OgrenciAnketleri.gs` | Duyuru, anket |
| `VeliRaporu.gs`, `AyinYildizlari.gs`, `Sosyometri.gs`, `VeliOnaylari.gs` | Aylık rapor, yıldızlar, sosyometri, veli onayı |
| `OgrenciGiris_Guncel.html` (~100 KB) | Bütün öğrenci ekranı; bütün okuma, arayıp ilgili yeri oku |

`GirisDenemeKoruma_Oneri.gs` kullanılmayan eski taslaktır. `portal/appsscript/README.md` de eskidir; güncel saymayın.

### 5.2 Öğretmen raporu

Öğrenci takip özeti, sınıf sonuçları, son 7 gün, zorlanılanlar, duyuru ve anket yönetimi, sosyometri, veli onay tablosu.
Erişim ayarı **yalnız öğretmen** olmalı. `Tur=TEST` hesapları (TEST40) raporda **bilerek görünmez**; sonucu yalnız tabloda görülür.

### 5.3 Google tablosundaki sayfalar

| Sayfa | İçerik |
|---|---|
| `Sayfa1` | Öğrenci listesi, giriş kodları, `Tur` |
| `OTURUMLAR` | Açık oturumlar |
| `ETKINLIK_SONUCLARI` | Her bitirilen deneme için bir satır |
| `ETKINLIK_SORU_SONUCLARI` | Soru bazlı cevaplar (yalnız Fen Besinler) |
| `ETKINLIK_TAMAMLAMA`, `DEFTER_TAMAMLAMA` | Öğrenci beyanları |
| `DUYURULAR` | TASLAK → YAYINDA → ARSIV |
| `ANKETLER`, `ANKET_CEVAPLARI` | Anketler ve cevaplar |
| `SOSYOMETRI_TURLARI`, `SOSYOMETRI` | Sosyometri turları ve cevapları |
| `VELI_RAPORLARI`, `AYIN_YILDIZLARI` | Aylık ClassDojo özeti ve yıldızlar; yalnız `YAYINDA` satırları görünür |
| `VELI_ONAYLARI` | KVKK onayları (EVET / HAYIR / boş) |

## 6. Araçlar

| Komut / araç | İşi |
|---|---|
| `node tools/yillik-plan-oku.mjs` | Yıllık plan `.docx` → `YillikPlan/yillik-plan.json` (yerel) |
| `node tools/haftalik-hatirlatma.mjs [tarih]` | Bu ve sıradaki haftanın konuları |
| `node tools/kazanim-haritasi.mjs` | Plan × etkinlik × defter notu haritası |
| `node tools/icerik-denetle.mjs` | İçerik denetimi (ör. büyük dosya uyarısı) |
| `node tools/sketchnote-yap.mjs <not>.js --png … --pdf … [--kes …]` | Kodla defter notu, kavram haritası, kes-yapıştır |
| `node tools/defter-bas.mjs` | Defter notunu tek komutla basma |
| `node tools/etkinlik-sayfasi-yap.mjs` | Konu başına 2 sayfa A4 etkinlik + cevap anahtarı |
| `node tools/gorsel-uret.mjs --pdf-yap …` | Çizilen resmi A4 PDF yapma |
| `python -I tools/classdojo-rapor.py "<pdf>"` | ClassDojo PDF → tabloya yapıştırılacak satırlar |
| `python -I .claude/skills/4d-icerik-uret/scripts/html_kontrol.py <dosya>` | Etkinlik HTML denetimi |
| `node tools/katalog-esitle.mjs` (yalnız portal dalında) | Kayıt listesini koda işler |

## 7. İçerik kuralları (öğretmenin kararları)

**Öncelik:** kazanım doğruluğu > gerçekten öğreten mekanik > çalışan, test edilmiş kod > görsel zenginlik > hız.

- **Zorluk:** tek adımlı, küçük sayılı sorular basit kalıyor. Çok adımlı, dört basamaklı, tersine ve hata bulma soruları iste.
- **Soru:** tek doğru; yanlış seçenekler gerçek kavram yanılgısı; cevap sızmaz; seçenekler karışır. Yanlışta ipucu → ikinci
  şans → açıklamalı çözüm. Kitaptan aynen kopya yok. Atatürk'e söz atfı yok.
- **Görsellik zorunlu:** tema, rehber karakter, her soruda görsel, kutlama, ses kapatma. Bilgi tablo, şema, zaman çizelgesi
  ve grafikle verilir; düz metin + soru dizisi teslim edilmez (değerlendirmeler dahil).
- **Türkçe:** kitap metnine özel etkinlik yapılmaz; yalnız dil bilgisi ve okuma anlama, özgün kısa metinle.
- **Oyun ≠ test:** oyunda öğrenci bir şeyi yönetir, cevap vurulan/yakalanan bir nesnedir, işlem 2–3 saniyeliktir; can,
  skor, kombo vardır. Ölçü: `carpmakahramanlari`, `carpmaordekvurma`, `toplamaoyun`. Önce mekaniği söyle, onay al.
- **Değerlendirme sınavları:** öğrenci istediği zaman açar, süre ve tekrar sınırı yok; puanı öğrenci değil öğretmen görür.
- **Defter notu:** renkli not sayfası + ayrı siyah-beyaz kes-yapıştır. Öğrencinin kendi çizebileceği basit şey görsel yapılmaz.
  **İnsan Hakları ve Trafik için artık defter notu hazırlanmaz.**
- **Her defter notu konusuna** 2 sayfa dolu A4 etkinlik + cevap anahtarı.
- **Baskı materyali** (ev ödevi, çalışma kâğıdı) `Baski/<Ders>/` klasörüne gider; siteye/portala gönderilmez ve **sorulmaz**.
  "X sayfalık" demek basılacak A4 PDF demektir.
- **Çizim:** ChatGPT (yedek Gemini), öğretmenin Chrome hesabında; yazısız resim. Yeni çizimler siyah-beyaz karikatür,
  renk yalnız bilgi taşıyorsa. Türkçe yazı kodla eklenir.
- **Tahta materyali:** kendi içinde tam, internetsiz tek HTML; `Baski/tahta/`.

## 8. Claude neler yaptı? (8–25 Kasım 2026, git geçmişinden)

| Dönem | Yapılanlar |
|---|---|
| 8 Kasım | Etkinlik listesi tek dosyada toplandı; portal tek tasarım düzenine alındı; ortak içerik kataloğu ve otomatik ekleme; PWA; `MIMARI.md` |
| 10 Kasım | Öğretmen raporu yenilendi (son 7 gün); anket ve duyurular; Konu/Ünite Değerlendirme ayrımı; çok sayıda etkinlik takibe alındı; önbellek sorunu düzeltildi |
| 11–12 Kasım | ClassDojo aylık rapor aracı, Ayın Yıldızları ve Onur Listesi; yeni portal ana sayfası; `bu-hafta.json`; Kantin Dedektifi; kazanım haritası; görsel üretim akışı |
| 13 Kasım | Özdeyişler; Geçmişte Biz ünite değerlendirmesi; YENİ rozetleri; giriş sınırının yalnız yanlışları sayması; CI testleri; kodla sketchnote ve defter notu aracı; pedagojik denetçi ajanı |
| 14–15 Kasım | Sosyometri; KVKK metni, veli onay formu ve portalda uygulaması; ders sayfası sekmeleri; Mıknatıslar, Kuvvet, Yönler, Cümle Bilgisi notları; içerik denetim aracı |
| 16–18 Kasım | Dış yapay zekâ istemleri (`Promptlar/`); tek defter notu listesi; bulut otonom geliştirme düzeni; öğretmen panelinde öğrenci takip özeti ve açılır bölümler; eski Firebase kalıntısı kaldırıldı |
| 18–20 Kasım | Telefonda taşma ve ekran okuyucu düzeltmeleri; e-Okul bilgi formu; 10–11. hafta için 7 etkinlik + 7 defter notu ve 7 etkinliğin takibe alınması; sigara/alkol notu |
| 20–22 Kasım | Yapay zekâ iş bölümü; Antigravity (Gemini) ve Codex çağrı yolları; karikatür tarzı; konu etkinlik sayfaları; repo keşfi ajanı |
| 23–25 Kasım | Oyun tanımı netleşti; `bu-hafta.json` 10–12. haftaya göre hazırlandı (**henüz gönderilmedi**) |

Tablo git kayıtlarının özetidir; işlerin bir kısmını bulut otonom ajanı, Codex ya da ChatGPT (çizim) üretmiştir. 8 Kasım
öncesinin ayrıntısı incelenmedi. Otonom ajanın iki çalışma dalındaki (`claude/site-gelistirme`,
`claude/ogretmen-paneli-gelistirme`) kod değişiklikleri canlı dallara alınmış durumda (25 Kasım denetimi); öteki
`claude/…` dallarına bakılmadı.

### Claude nasıl çalışıyor?

- **İş bölümü:** uzun HTML, çok soru ve toplu düzeltmeyi önce **Codex** yapar; Türkçe dil denetimi ve uzun okuma
  **Antigravity/Gemini Pro**; çizim ChatGPT web. Claude kısa brif yazar, kazanıma karar verir, denetler, yayınlar.
  Codex çalışmazsa öğretmene söylenir; iş sessizce Claude'a kaymaz.
- **Denetim sırası:** `html_kontrol.py` → cevapların hesapla doğrulanması → Edge'de iki profil (hepsi doğru / yanılgılı) →
  `pedagojik-denetci` → öğretmene ne yayınlanacağı → onay → gönderim → canlı kontrol.
- **Zamanlanmış işler (bilgisayar):** Cuma 16:00 haftalık hatırlatma; Cumartesi 10:00 repo keşfi; Pazar 23:00 iyileştirme
  listesini gönderme. **Bulut:** günde iki kez (03:00, 13:00) otonom geliştirme, yalnız `claude/` dallarına; Pazar 22:13 liste takibi.
- **Canlı portala kod girmez, şifre girmez;** TEST40 denemesini öğretmen yapar.

## 9. Kesin sınırlar

1. Öğretmenin açık onayı olmadan `main` ya da portal dalına gönderme yapılmaz; portal dalında iki kez dikkat.
   (İstisnalar: otonom ajan yalnız `claude/` dalları; Pazar görevi yalnız `IYILESTIRME-LISTESI.md`.)
2. **Portal kodu dış yapay zekâya yaptırılmaz** (öğretmenin kararı): canlıya anında çıkar ve öğrenci verisine dokunur.
3. Dış yapay zekâ şunları görmez: öğrenci adı/kodu, anahtar, tablo kimliği, `portal/`, `KVKK/`, `VeliRaporlari/`, yıllık plan `.docx`.
   Dış yapay zekâ commit/push yapmaz; getirdiği iş denetlenecek **taslaktır**.
4. Depo herkese açıktır. Gerçek öğrenci adı yalnız yerel `Baski/` materyalinde, olumlu rolde kullanılabilir.
5. Portal yeni bir veri türü işleyecekse önce `gizlilik.html` ve `veli-onay-formu.html` güncellenir.
6. Emin olunmayan kazanım kodu "doğrulanmalı" yazılır. TDK'den doğrulanmayan yazım kesin diye sunulmaz.
7. Dosya adı değiştirme, sonuç mesajı biçimini değiştirme, `KATALOG` bölümlerini elle düzenleme yok.
8. Okul ağı engelini aşma yöntemi (VPN vb.) önerilmez.

## 10. Bilinen eksikler ve tuzaklar

- **`IYILESTIRME-LISTESI.md` A22 maddesi eski:** "şeritte 7 etkinlik takipsiz, takipli 24" der. GitHub'daki portal dalında
  bu 7 etkinlik 20 Kasım'da takibe alınmıştır; takipli sayı 31'dir. Yanlışın nedeni eski yerel portal kopyasına bakılmasıdır.
- **Veli onayı:** kod yalnız sosyometri, davranış raporu ve Ayın Yıldızları için "HAYIR"ı uygular. `Portal = HAYIR`
  kodda denetlenmez; girişi öğretmen tabloda elle kapatır. Form gelmediyse (boş) engel sayılmaz.
- **Aylık ClassDojo satırları** tabloya yapıştırılmadan önce portal onayı olmayan öğrenciler elle çıkarılmalıdır.
- KVKK metninin okul idaresince onayı ve formların tabloya işlenmesi son kayıtlara göre bekliyor; sosyometri öncesi sorulmalı.
- Özdeyişler etkinliğinin kazanım kodu geçicidir; `pekistirme` ve bazı kayıtlarda da kod doğrulanmalı.
- Büyük dosyalar (ör. `Sosyal/kurtulus.html` ~12 MB): öğretmen şimdilik küçültülmemesine karar verdi.
- Pek çok etkinlikte sesli okuma yok, erişilebilirlik etiketleri eksik; etkinlikler için otomatik test yok.
- Takibe alınan etkinliklerin hepsinin gerçek portalda TEST40 ile denendiği kayıtlı değil.
- Bazı portal belgeleri (`portal/appsscript/README.md` gibi) pilot döneminden kalma; kod esastır.
- Windows PowerShell 5.1: `codex.cmd` kullan; Türkçe metni UTF-8 dosyadan stdin ile ver.

### Bu bilgisayarda GitHub'a gönderilmemiş değişiklikler (25 Kasım)

| Dosya | Durum |
|---|---|
| `bu-hafta.json` | 10–12. hafta, bitiş 11 Aralık; onay bekliyor (canlıda bitiş 4 Aralık) |
| `.claude/skills/4d-icerik-uret/SKILL.md` | "Oyun" tanımı eklendi |
| `IYILESTIRME-LISTESI.md`, `docs/repo-kesif/…` | Güncellemeler |
| `Oyunlar/kisayolkervani.html` | Öğretmen "oyun değil, test" diye **reddetti**; yayınlama |
| `Oyunlar/sayikosucusu.html` | Yeni oyun dosyası; onay durumu bu dosyadan bilinmiyor, öğretmene sor |
| `Turkce/DefterNotlari/ozdeyis.PNG` | `ozdeyisler.png` ile aynı mı? Öğretmen kararı bekliyor |

## 11. Sen (başka yapay zekâ) nasıl yardımcı olabilirsin?

1. Önce bölüm 0, 7 ve 9'u uygula. İş türüne uygun `Promptlar/` dosyası varsa onu esas al.
2. Ders, konu, **kazanım kodu ve metni**, çıktı türü yoksa tek mesajda en fazla 3 soru sor.
3. Kısa kazanım planı yaz: kazanım → madde sayısı → hedef yanılgılar → mekanik. Öğretmen onaylayınca üret.
4. Bitmiş, tek dosyalık çıktı ver; "devamı…" ya da yarım mekanik bırakma.
5. Sonunda **teslim kartı** yaz:

```
Dosya adı ve konacağı klasör:
Ders / konu / kazanım (kaynak: öğretmen, plan ya da "doğrulanmalı"):
oyunId (takipli ise) ve toplam madde sayısı:
Sonuç mesajı: var / yok
Cevap anahtarı:
Denenenler:
Denenmeyenler / riskler:
```

6. Öğretmen dosyayı Claude Code'a getirir; Claude denetler, takibe alır, onayla yayınlar.

## 12. Asıl kaynaklar

| Konu | Dosya |
|---|---|
| Genel kurallar | `CLAUDE.md` |
| Mimari | `MIMARI.md` |
| İçerik kalitesi | `.claude/skills/4d-icerik-uret/SKILL.md` ve `references/` |
| Takibe alma / canlı kontrol / haftalık | `.claude/skills/4d-etkinlik-takibe-al`, `4d-canli-kontrol`, `4d-haftalik-hatirlatma` |
| Öğretmen kararları, bekleyenler | `IYILESTIRME-LISTESI.md` |
| Yapay zekâ iş bölümü | `docs/yapay-zeka-is-bolumu.md` |
| Dış yapay zekâ istemleri | `Promptlar/00-OKU-BENI.txt` |
| Takipli etkinlikler | Portal dalı: `portal/etkinlik-kayitlari.json` |

Dosyalar arasında çelişki görürsen tahmin etme: hangisinin yeni olduğuna git geçmişinden bak, sonra öğretmene sor.
