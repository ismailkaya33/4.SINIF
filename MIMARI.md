# 4/D Sınıf Portalı — Nasıl Çalışıyor? (Basit Anlatım)

Bu belge, portalın parçalarını kod bilmeyen birinin de anlayacağı şekilde anlatır.
İleride bir mobil uygulama ya da yeni bir site yapılırsa, buradaki kurallara uyulursa
mevcut etkinlikler ve öğrenci kayıtları olduğu gibi kullanılabilir.

## 1. Üç ana parça

| Parça | Nerede durur? | Ne işe yarar? | Benzetme |
|---|---|---|---|
| **Etkinlik sitesi** | GitHub → `main` dalı → `ismailkaya33.github.io/4.SINIF` | Oyunlar, testler, defter notları | Kütüphanedeki kitaplar |
| **Öğrenci portalı** | Google Apps Script (öğrenci projesi) | Öğrenci kodu ile giriş, etkinliği açma, sonucu kaydetme | Kütüphanenin giriş kapısı ve kayıt defteri |
| **Öğretmen raporu** | Google Apps Script (ayrı, öğretmene özel proje) | Sonuçları tablo halinde öğretmene gösterir | Öğretmenin not defteri |

Bütün kayıtlar öğretmenin özel **Google E-Tablosu**nda durur:

| Sayfa (sekme) | İçinde ne var? |
|---|---|
| `Sayfa1` | Öğrenci listesi ve giriş kodları (`Tur=TEST` olanlar raporda sayılmaz) |
| `ETKINLIK_SONUCLARI` | Her bitirilen etkinlik için bir satır: doğru, yanlış, süre… |
| `ETKINLIK_SORU_SONUCLARI` | Soru soru cevaplar (şimdilik yalnız Fen Besinler değerlendirmesi, `4d:question-answer` mesajıyla) |
| `ETKINLIK_TAMAMLAMA` | Öğrencinin “bitirdim” beyanları |
| `DEFTER_TAMAMLAMA` | “Defter notunu yazdım” işaretleri |
| `OTURUMLAR` | Açık oturumlar (anahtar özetli saklanır, 7 gün) |
| `VELI_RAPORLARI` | Aylık ClassDojo özeti; öğrenci yalnız kendi `YAYINDA` satırını görür |
| `AYIN_YILDIZLARI` | Ayın Yıldızları ve Onur Listesi |
| Duyuru ve anket sayfaları | Öğretmenin duyuruları (TASLAK → YAYINDA → ARŞİV) ve anket yanıtları |

## 2. Bir etkinliğin sonucu öğretmene nasıl ulaşır?

1. Öğrenci portala kodu ile girer.
2. Takipli bir etkinliğe dokunur; etkinlik portalın **içinde** bir pencerede açılır.
3. Etkinlik bitince portala kısa bir **mesaj** gönderir (aşağıdaki “sonuç mesajı”).
4. Portal mesajı kontrol eder ve Google tablosuna yazar.
5. Öğretmen raporu tabloyu okuyup gösterir.

Etkinlik doğrudan tabloya yazamaz; her zaman portal üzerinden geçer. Bu, öğrenci
bilgilerinin güvenli kalmasını sağlar.

### Sonuç mesajı (her etkinlik aynı biçimi kullanır)

```js
window.parent.postMessage({
  type: '4d:activity-finished', // sabit
  schemaVersion: 1,             // sabit
  activityId: 'tur-ikilemeler', // etkinliğin kimliği (katalogdaki "id")
  attemptId: 'ik_…',            // her oynayışta yeni, 12-80 harf/rakam
  correct: 16, wrong: 0, total: 16, // correct + wrong = total olmalı
  wrongAttempts: 4,             // toplam yanlış deneme sayısı
  firstTry: 12,                 // ilk denemede doğru sayısı (correct'ten büyük olamaz)
  durationSeconds: 300          // süre (en fazla 1 gün)
}, '*');
```

Kurallar: mesaj **oyun sonunda bir kez** gönderilir; “Yeniden oyna” yeni bir `attemptId`
ile yeni bir mesaj üretir.

### Cevap defteri (soru soru kayıt — öğretmenin kararı 2026-11-27)

Öğrenci her soruyu bitirdiği anda o soru Google tablosuna (`ETKINLIK_CEVAPLARI`) tek satır yazılır.
Aynı öğrenci + etkinlik + soru için **ilk kayıt geçerlidir, değiştirilemez**. Cevaplanmayan soru **boş** sayılır;
öğrenci etkinliği sonra yeniden açıp kalan soruları cevaplayabilir. Öğretmen raporu doğru / yanlış / boş gösterir
(boş = takip listesindeki `soruSayisi` − cevaplanan). Değerlendirmede (`"tur": "degerlendirme"`) ilk cevap kesindir;
etkinlikte ikinci şans geçerli, çözümü gösterilen soru yanlıştır. Cevap defteri olan öğrenci+etkinlikte eski oyun sonu kaydı sayılmaz.

```js
// etkinlik açılınca (portal kayıtlı cevapları geri verir)
parent.postMessage({type:'4d:ready', schemaVersion:1, activityId:'tur-ikilemeler'}, '*');
// her soru bitince, bir kez (onay gelene kadar 5 sn'de bir yeniden)
parent.postMessage({type:'4d:answer', schemaVersion:1, activityId:'tur-ikilemeler',
  questionId:'q7',        // SABİT soru kimliği (karıştırmadan etkilenmez), 1-60: harf, rakam, _ . : -
  correct:true,           // sonunda doğru buldu mu (çözümü gösterildiyse false)
  firstTry:false,         // ilk denemede mi doğru (correct false ise false)
  answer:'B'}, '*');      // isteğe bağlı, en çok 80 karakter: geri yüklemek için öğrencinin cevabı
// portaldan gelenler: {type:'4d:saved-answers', activityId, answers:[{questionId, correct, firstTry, answer}]}
//                     {type:'4d:answer-ack', activityId, questionId, locked, saved}
```
Rapor motoru v3 bunları kendisi yapar; etkinlik `RaporMotoru.onKayitli(fn)` / `RaporMotoru.kayitli(madde)` ile
kayıtlı maddeleri kilitler ve atlar. Örnek tam uygulama: `Fen/besinlerdegerlendirme.html` (en alttaki betik).

**Alıştırma turu (2026-12-04):** etkinlik adresi `#alistirma` ile açılırsa cevap defteri ve rapor motoru portala
hiçbir mesaj göndermez (ne `4d:ready` ne cevap ne sonuç); kayıtlı cevap gelmediği için kilit de yoktur. Düğme:
cevap defterinde alt şerit (bitince ya da hepsi cevaplıyken), rapor motorunda karne ekranı. Aynı ortak kod cevaptan
sonra "Devam/Sonraki" düğmesini görünür alana kaydırır. Matematikte `tools/islem-alani.js` (karalama, kaydedilmez).
Ortak parçalar değişince: `node tools/ortak-parcalari-yay.mjs` (elle değiştirilmiş kopyaya dokunmaz, uyarır).

## 3. Etkinlik listesi tek yerde: `portal/etkinlik-kayitlari.json`

(`hazirlik/kazanim-takibi-20261101` dalında)

Bir etkinliği takibe almak için:

1. Etkinliğin oyun sonunda yukarıdaki mesajı gönderdiğinden emin olun.
2. `portal/etkinlik-kayitlari.json` dosyasındaki `otomatikSonuc` listesine bir satır ekleyin.
3. `node tools/katalog-esitle.mjs` komutunu çalıştırın. Bu komut sunucu izin listesini,
   öğrenci portalını ve öğretmen raporunu kendiliğinden günceller.
4. Değişikliği GitHub'a gönderin; GitHub Actions kontrolleri çalıştırır ve portalı yayımlar.

Kontroller listeyle kod arasında uyumsuzluk görürse yayını durdurur.

## 4. Telefona kurulum (PWA)

Site artık “uygulama gibi” kurulabilir:

- Android/Chrome: `ismailkaya33.github.io/4.SINIF/uygulama.html` → “Bu portalı telefonuma kur”.
- iPhone/iPad: Safari → Paylaş → “Ana Ekrana Ekle”.

Dosyalar: `manifest.json` (uygulamanın adı ve simgesi), `sw.js` (küçük yardımcı),
`uygulama.html` (açılış ekranı), `cevrimdisi.html` (internet yok uyarısı), `uygulama/` (simgeler).
`sw.js` etkinlik sayfalarını saklamaz; öğrenciler her zaman en güncel etkinliği görür.

## 5. İleride mobil uygulama ya da yeni site yapılırsa

| Adım | Ne zaman? | Not |
|---|---|---|
| Kurulabilir site (PWA) | **Şimdi var** | Mağaza gerekmez, güncelleme anında gelir |
| Mağaza uygulaması | Okul/veli gerçekten isterse | Aynı site Capacitor ile paketlenir, yeniden yazılmaz |
| Yeni sunucu (Firebase/Supabase) | Birden çok sınıf, bildirim, anlık panel gerekirse | Sonuç mesajı ve katalog biçimi aynı kalırsa etkinlikler değişmez |

Değişmemesi gereken iki şey: **sonuç mesajının biçimi** ve **etkinlik kataloğu**.
Bunlar korunduğu sürece arka taraf (Google, Firebase…) değişse bile etkinliklere dokunmak gerekmez.

## 6. Güvenlik ve çocuk verisi

- Öğrenci adı ve kodları yalnız öğretmenin özel tablosunda durur; GitHub'a konmaz.
- Öğretmen raporu ayrı ve öğretmene özel projedir; öğrencilerle paylaşılmaz.
- Yanlış giriş sınırı canlıda `GirisGuvenligi.gs` ile çalışır: aynı yanlış kod 5 kez ya da tüm portalda
  5 dakikada 60 yanlış deneme → 5 dakika bekleme. Başarılı girişler sayılmaz. (`GirisDenemeKoruma_Oneri.gs` eski
  taslaktır, yayına gönderilmez.)
- Öğretmen raporunun gizliliği Apps Script'teki dağıtım ayarına bağlıdır: **Erişim = Yalnızca ben** olmalı.
- Soru bazlı `4d:item-result` mesajı portalda henüz kaydedilmez (yalnız Fen Besinler ayrı mesajla kaydedilir).
- Mobil uygulamaya geçmeden önce: tahmin edilmesi zor giriş kodları ve velilere KVKK aydınlatma metni.

## 6.1 Bir değişiklik bozuk çıkarsa geri alma

- **Etkinlik sitesi (`main`):** bozuk commit `git revert` ile geri alınıp gönderilir; birkaç dakikada eski hali yayında.
- **Portal dalı:** aynı şekilde `git revert` + gönderim; GitHub Actions önceki kodu canlıya geri yükler.
  Acil durumda öğretmen Apps Script'te Dağıt → Dağıtımları yönet → mevcut dağıtımı düzenle → önceki sürümü seçer
  (adres değişmez).

## 7. Hangi dal ne için?

| Dal | İçerik | Yayın |
|---|---|---|
| `main` | Etkinlik sitesi | Her değişiklik birkaç dakikada GitHub Pages'te yayında |
| `hazirlik/kazanim-takibi-20261101` | Öğrenci portalı + öğretmen raporu kaynakları | Bu dala gönderilen portal değişikliği **otomatik olarak canlıya** çıkar |
| `yedek/…`, `backup/…` | Eski hallerin yedekleri | Yayın yok |
| `claude/…` | Bulut otonom görevinin çalışma dalları | Yayın yok; canlıya alma öğretmen onayıyla |
| `antigravity/…` | Antigravity masaüstünün küçük işleri | Yayın yok; "yayınla" denince Claude denetler |

## 8. Araçlar, ajanlar ve yapay zekâlar (envanter — 2026-11-27)

**Yapay zekâlar (dört rol, öğretmenin kararı 2026-11-27).** Ayrıntı: `docs/yapay-zeka-is-bolumu.md`.

| Rol | Araç | Görev |
|---|---|---|
| Karar ve yayın | Claude Code (bu klasör) | Brif, kazanım kararı, denetim, portal kodu, test, yayın |
| Uzun üretim | Codex CLI (ChatGPT Plus) | Etkinlik HTML'i, düzeltme turları |
| Dil ve küçük iş | Antigravity CLI + masaüstü (Gemini Pro) | Türkçe dil denetimi, uzun okuma; `antigravity/` dallarında küçük düzeltme |
| Resim | ChatGPT web (yedek: Gemini web) | Sahne/nesne çizimi; Claude indirir |

**Claude ajanları** (`.claude/agents/`): `pedagojik-denetci` (yayından önce içerik denetimi, salt okunur),
`repo-kasifi` (ücretsiz açık kaynak araç keşfi, salt okunur).

**Skill'ler** (`.claude/skills/`, iş tarifleri): `4d-icerik-uret`, `4d-etkinlik-takibe-al`, `4d-canli-kontrol`,
`4d-haftalik-hatirlatma`, `4d-kaynak-kitap-odev`.

**Zamanlanmış görevler**

| Görev | Ne zaman | Nerede | Ne yapar |
|---|---|---|---|
| Haftalık hatırlatma | Cuma 16:00 | bu bilgisayar | Sıradaki haftanın konuları, eksik etkinlik/defter notu |
| Repo keşfi | Cumartesi 10:00 | bu bilgisayar | `docs/repo-kesif/` raporu (commit yok) |
| İyileştirme listesi takip ajanı | Pazar 22:13 | bulut | `IYILESTIRME-LISTESI.md`'yi günceller |
| İyileştirme listesini gönder | Pazar 23:00 | bu bilgisayar | Yalnız o dosyayı `main`'e gönderir |
| Otonom proje geliştirme | Pazartesi 03:00 (haftada 1) | bulut | Yalnız `claude/` dallarında; kayıt `docs/autodev/` |

**Komut araçları** (`tools/`, model gerektirmez)

| Grup | Araçlar |
|---|---|
| İçerik üretimi | `sketchnote-yap.mjs` (defter notu, kavram haritası), `etkinlik-sayfasi-yap.mjs` (A4 etkinlik sayfası), `defter-bas.mjs`, `gorsel-uret.mjs --pdf-yap` |
| Liste ve kontrol | `icerik-katalogu-guncelle.mjs`, `icerik-denetle.mjs`, `sonuc-takip-kontrol.mjs`, `portal-sonuc-testi.mjs`, `kazanim-haritasi.mjs` |
| Plan | `yillik-plan-oku.mjs`, `haftalik-hatirlatma.mjs`, `kaynak-odev-oner.mjs` |
| Rapor | `classdojo-rapor.py` (aylık ClassDojo → tablo satırları) |
| Portal dalında | `tools/katalog-esitle.mjs` (takipli etkinlik listesi) |

- `paket/`: Her görünür etkinliğin Sınıf Asistanı’na aktarılabilen, öğrenci bilgisi içermeyen bağlantı kaydı.
- `tools/paket-uret.mjs`: Katalog ve etkinlik dosyalarından paketleri üretir; `--denetle` disk üzerinde değişiklik yapmadan güncelliği doğrular.

**Belgeler:** asıl kaynak `CLAUDE.md` + skill'ler + bu dosya. Kararlar `IYILESTIRME-LISTESI.md` → "Öğretmen kararları".
Diğer yapay zekâlar için kopyalar: `GEMINI.md`, `docs/antigravity/`, `Promptlar/`, `SOHBET-BASLANGIC.md`,
`docs/PORTAL-OZETI-YAPAY-ZEKA-ICIN.md` — kural değişince bunlar da güncellenir.
