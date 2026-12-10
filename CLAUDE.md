# 4/D Sınıf Portalı — Claude için sistem özeti

> Bu depo kendi kurallarıyla yürür; burada üretilen araç ve kodlar `B:\Claude Program` altına kurulmaz, depo içinde kalır (kişisel CLAUDE.md istisnası).

Sahibi: İsmail Kaya (ismailkaya33), 4/D sınıf öğretmeni. **Kod bilmiyor:** sade Türkçe konuş, teknik terimi benzetmeyle
açıkla, kullanıcıdan bir adım istenecekse tıklanacak yeri tek tek yaz. Müfredat: MEB 4. sınıf.

## Tek çalışma yeri
Her şey bu klasörden (`C:\Users\ismai\Projeler\4.SINIF`) ve Claude Code'dan üretilir: içerik, etkinlik, portal, panel.
Ayrı bir sohbet projesi kullanılmaz. Kurallar burada ve `.claude/skills/` altında durur; başka kopya tutma.

| Skill | Ne zaman |
|---|---|
| `4d-icerik-uret` | Etkinlik, oyun, değerlendirme, defter notu, çalışma kâğıdı, sunum üretmek (kalite kuralları burada) |
| `4d-etkinlik-takibe-al` | Bir etkinliğin sonucu öğretmen paneline düşsün |
| `4d-canli-kontrol` | Gönderilen değişikliğin canlıda çalıştığını kontrol etmek |
| `4d-haftalik-hatirlatma` | Yıllık plana göre bu/sıradaki haftanın konuları ve portalda eksik etkinlik/defter notu |
| `4d-kaynak-kitap-odev` | Kaynak kitaplardan (Avcı seti) haftalık ödev planı; portaldaki "Kaynak Kitap Ödevlerim" kartı |

**Önce diğer yapay zekâlar (öğretmenin kararı 2026-11-21):** Claude kotası çabuk bitiyor. Uzun üretim işini (etkinlik/oyun
HTML'i, etkinlik sayfası konu dosyaları, çok sayıda soru/metin, toplu düzeltme) **önce Codex CLI** (öğretmenin ChatGPT Plus
hesabı) yapar; çizim ChatGPT/Gemini web'de. Claude yalnız kısa brif yazar, çıktıyı araçla denetler (`etkinlik-sayfasi-yap.mjs`,
`html_kontrol.py`, hesap denetimi), düzeltme turunu yine Codex'e verir ve yayınlar. Çağrı yolu ve sınırlar:
`docs/yapay-zeka-is-bolumu.md`. Codex çalışmazsa öğretmene söylenir, iş sessizce Claude'a kaymaz.
**Dört rol (öğretmenin kararı 2026-11-27):** Claude = karar, denetim, portal kodu, yayın · Codex = uzun HTML ·
Antigravity = Türkçe dil denetimi + küçük düzeltme dalları · ChatGPT web = resim (Gemini web yalnız yedek).
Gemini CLI (ücretsiz Flash) emekli; kullanılmaz.

**Antigravity masaüstü (2026-11-27):** kuralları `GEMINI.md`, görevleri `docs/antigravity/GOREVLER.md`; yalnız
`antigravity/` dallarına gönderir. **Portal yetkisi (2026-12-10):** `portal/` klasörünü okuyabilir ve `antigravity/`
dalında portal dosyaları düzenleyebilir/ekleyebilir; portal dalına doğrudan push yasak, Claude denetleyip birleştirir. Denetim **yalnız öğretmen sohbette "yayınla" deyince**, tek sefer, `docs/antigravity/DENETIM-TALIMATI.md`'ye
göre yapılır (amaç Claude kotasını rahatlatmak; öğretmenin kararı 2026-11-27). Bulut otonom görevi Antigravity dallarını denetlemez, dokunmaz.

**Kota bitince başka yapay zekâ:** her iş türü için hazır prompt `Promptlar/` klasöründe (`00-OKU-BENI.txt`). Öğretmen dışarıda
yaptırdığı işi getirince `4d-icerik-uret` bölüm 9'a göre kontrol edilip sisteme alınır; portal kodu için dış prompt yoktur (bilerek).

Ajan: `pedagojik-denetci` (`.claude/agents/`) — yeni/yenilenen etkinlik veya değerlendirmeyi **yayın onayı istenmeden önce**
salt okunur denetler (kazanım, cevap doğruluğu, dil, erişilebilirlik, sonuç mesajı). Dosya değiştirmez; son karar öğretmenin.
Ajan: `repo-kasifi` — GitHub'da projeye ve öğretmene yarayacak **tamamen ücretsiz** açık kaynak depo/araç arar, inceler
(lisans, bakım, KVKK, çevrimdışı). Salt okunur; depo indirmez/çalıştırmaz. Haftalık yerel görev `4d-repo-kesfi` (Cumartesi 10:00; **2026-11-28'den beri duraklatıldı**, 11 Aralık sonrası öğretmen isterse ayda bir)
raporu `docs/repo-kesif/<tarih>.md`'ye, hafızasını `docs/repo-kesif/incelenenler.md`'ye yazar (commit/push yok). Öğretmen
istemediği öneriyi orada "reddedildi" yapar; bir daha önerilmez.

**Görsel üretimi** (boyama, poster, resimli not): Claude in Chrome ile öğretmenin ChatGPT Plus (yedek: Gemini Pro) hesabında çizdirilir,
tam boyutlu resmi Claude indirir (öğretmenin kararı 2026-11-14), Claude A4 PDF yapar (`node tools/gorsel-uret.mjs --pdf-yap`). API anahtarı
(`GEMİNİ_API_KEY`) kurulu ama faturalandırma yok → araçla doğrudan çizim kapalı. Ayrıntı: `4d-icerik-uret` 4.2.
Tarz: çizimler **minimalist ama etkileyici** (sade çizgi, az öğe, beyaz zemin; öğretmenin kararı 2026-12-03, karikatürün yerine);
şema/nesne görselleri önce kodla (sketchnote), boyama sayfası değil. Kes-yapıştır görseli
varsayılan **siyah-beyaz** (fotokopi renksiz); renk yalnız bilgi taşıyorsa ya da tam sayfa notta. Ayrıntı `4d-icerik-uret` 4.2;
tam sayfa notta zemin konuya göre **el yazısı defter** ya da **sketchnote** (Claude seçer).
**Kavram haritası / şema / süreç** gibi yazının doğru olması gereken sketchnote'lar ChatGPT'siz, kodla çizilir:
`node tools/sketchnote-yap.mjs tools/sketchnote/notlar/<ad>.js --png … --pdf …` (öğretmenin kararı 2026-11-13; ayrıntı `4d-icerik-uret` 4.3).
**Defter notu** de aynı araçla: not sayfasında görsellerin yapıştırılacağı yer belli, ayrıca kes-yapıştır sayfası
(1 A4 = 4 öğrencinin 2'şer görseli, 8,5 × 6 cm; `--kes`). Ayrıntı `4d-icerik-uret` 6.0.

**İyileştirme listesi:** `IYILESTIRME-LISTESI.md` (site kökü). Bekleyen işler, fikirler ve **öğretmen kararları** burada;
haftalık takip ajanı günceller. Bulut otonom ajanı yalnız okur ve kararlara uyar, dosyayı değiştirmez.

Yıllık plan: `YillikPlan/*.docx` (yerel, GitHub'a gitmez) → `node tools/yillik-plan-oku.mjs` → `YillikPlan/yillik-plan.json`.

## Parçalar (ayrıntı: `MIMARI.md`)
- **Etkinlik sitesi:** `main` dalı → GitHub Pages `https://ismailkaya33.github.io/4.SINIF/`. Ders klasörleri:
  `Turkce, Matematik, Fen, Sosyal, Insanhaklari, Trafik, Oyunlar`. Kodsuz katalog: `materyaller.html`.
- **İçerik listesi:** `icerik-katalogu.json`. Ders klasörüne `.html` gelince GitHub Actions (`icerik-katalogu.yml`) listeye
  ekler; portal, öğretmen raporu ve katalog bu listeden okur. Gizlemek: `"gizli": true`.
- **Açık kütüphane:** `kutuphane.html` (site kökü) — başka öğretmen/öğrenciler için **anonim**, girişsiz, sonuçsuz liste;
  aynı katalogdan okur, ders → `"unite"` alanına göre gruplar (Türkçe'de beceri alanı). Yeni etkinliğin `"unite"`'ı yoksa
  "Yeni eklenenler"de görünür → Claude yıllık plana göre ekler. Etkinliklerde okul/öğretmen/öğrenci adı geçmez (öğretmenin kararı 2026-11-26).
- **Öğrenci portalı + öğretmen raporu:** Google Apps Script. Kaynağı `hazirlik/kazanim-takibi-20261101` dalında `portal/`.
  Bu dala `portal/appsscript/**` veya `portal/ogretmen-rapor/**` gönderimi **anında canlıya** çıkar → önce öğretmenin onayı.
- **Sonuç akışı:** öğrenci 6 haneli kodla girer → takipli etkinlik portal içinde açılır → etkinlik `postMessage`
  (`4d:activity-finished`) gönderir → portal oturumla `ETKINLIK_SONUCLARI` sayfasına yazar. Soru bazlı `4d:item-result`
  (rapor motoru gönderir) portalda **henüz kaydedilmiyor**; yalnız Fen Besinler ayrı mesajla (`4d:question-answer`) kaydedilir.
  Etkinlik doğrudan sunucuya POST etmez; öğrenci kodu etkinlik sayfasına taşınmaz.
- **Takipli etkinlik listesi:** `portal/etkinlik-kayitlari.json` (portal dalı) → `node tools/katalog-esitle.mjs`.
- **Oyunlar** klasörü için sonuç kaydı yapılmaz; defter notu ve değerlendirme de hazırlanmaz/önerilmez (öğretmenin kararı).

## Sonuç kuralı — "öğrenci yaptıysa öğretmen panelinde görünür" (öğretmenin kararı 2026-11-27)
Neden: 27 Kasım'da portaldaki bir tıklama değişikliği bütün takipli etkinliklerin sonucunu yarım gün kaybettirdi; ayrıca
"görev geçilince sonuç gitmiyor" ve "takip listesine alınmamış yeni etkinlik" hataları vardı. Oyunlar hariç her ders etkinliği için:
1. **Sonuç kodu şart.** Yeni etkinlik oyun sonunda tek `4d:activity-finished` mesajı gönderir (rapor motoru); kimliği (`OYUN.id`)
   portal takip listesindekiyle aynıdır. Sonuç kodu olmayan etkinlik ders klasörüne konmaz.
2. **Sonuç her bitişte gider.** "Her görev doğru olursa gönder" şartı yasak: görev geçilse ya da öğrenci "bugünlük bitir" dese de
   sonuç gider (geçilen = yanlış). Yarıda bırakılan çok bölümlü etkinlikte "Bitir / karnemi gör" düğmesi her zaman görünür.
3. **Aynı gün takip.** Etkinlik main'e giderken portal takip listesine de alınır (`4d-etkinlik-takibe-al`); ikisi birlikte yayınlanır.
4. **Yayından önce iki araç** (ikisi de geçmeden "yayınla" denmez):
   - `node tools/sonuc-takip-kontrol.mjs` — her etkinliğin sonuç kodu var mı, takipte mi, kimlik uyuşuyor mu (main'e her yeni etkinlikte).
   - `node tools/portal-sonuc-testi.mjs --dosya <portal-dalı>/portal/appsscript/OgrenciGiris_Guncel.html` — portal koduna (öğrenci
     sayfası) dokunan HER değişiklikte: her takipli etkinlik ders listesinden ve "Bu Haftanın Etkinlikleri"nden portal içinde açılıp
     sonucu kaydediliyor mu (sahte sunucu, gerçek veri yok; Playwright gerekir).
5. **Yayından sonra** öğretmen TEST40 ile bir takipli etkinliği bitirir, `ETKINLIK_SONUCLARI` sekmesinde satırı görür (`4d-canli-kontrol`).
6. **Soru soru kayıt (cevap defteri, öğretmenin kararı 2026-11-27).** Öğrenci kaç soru cevapladıysa o kadar sonuç gider:
   cevapladığı doğru/yanlış, cevaplamadığı boş sayılır. Bitirdiği her soru anında kaydedilir ve **değiştirilemez**; etkinliği
   sonra açınca kayıtlı cevaplar geri gelir, yalnız kalanları çözer. Değerlendirmede ilk cevap kesin; etkinlikte ikinci şans
   geçerli, çözümü gösterilen yanlış. Yeni etkinlik `4d:answer` gönderir (rapor motoru v3) ve kayıtlı maddeleri kilitler;
   soru kimlikleri sabittir. Takip listesinde `tur` ve `soruSayisi` yazılır. Ayrıntı: `MIMARI.md` "Cevap defteri".
7. Kural öncesi ~45 eski etkinlikte sonuç kodu yok; bunlar "bitirdim" bildirimiyle izlenir. Öğretmen istedikçe Codex ile koda kavuşturulur.

## Kurallar
- Göndermeden (push) önce ne yayınlanacağını söyle ve onay al; portal dalında iki kez dikkat et.
  İstisna (öğretmenin kararı 2026-11-17): zamanlanmış "4. SINIF — OTONOM PROJE GELİŞTİRME" görevi yalnız `claude/` ile başlayan
  dallara (canlıya çıkmazlar) onaysız push edebilir; `main` ve portal dalı için kural aynen geçerlidir.
- İşe başlarken `git pull`; iş bitince klasörü **main** dalında bırak.
- Sır (anahtar, tablo kimliği, öğrenci adı/kodu) depoya yazılmaz; öğrenci verisi herkese açık sayfaya gömülmez.
- TEST40 öğretmen raporunda bilerek görünmez; Claude canlı Google sitesine kod girmez, girişi öğretmen yapar.
- Test etmediğin şeyi "çalışıyor" deme. Önizleme: Edge headless + sahte veri.
- **"Bitti" = canlıda TEST40 ile bir kez denendi** (öğretmenin kararı 2026-11-27). Denenmeyen iş "hazır, denenmedi" diye
  söylenir ve iyileştirme listesindeki **"TEST40 deneme listesi"**ne yazılır; öğretmen her cuma ~10 dakikada dener.
- **Yeni özellik molası 11 Aralık 2026'ya kadar** (öğretmenin kararı 2026-11-27): yalnız takip boşluğu, canlı deneme, KVKK
  kapanışı, temizlik ve haftalık içerik üretimi. Yeni portal özelliği/modülü önerilmez, başlanmaz.
- **KVKK 3 soru:** kişisel veri işleyen her yeni fikirde önce: gizlilik metninde var mı? veli onay formunda var mı?
  ne zaman silinecek? Biri "hayır"sa yapılmaz (öğretmenin kararı 2026-11-27).
- **Öğretmen kararlarının tek yeri** `IYILESTIRME-LISTESI.md` → "Öğretmen kararları". Yeni karar oraya tarihle yazılır;
  değişen kararın eskisi silinmez, `~~üstü çizilir~~`. CLAUDE.md ve skill'ler yalnız kuralın kendisini taşır.
- Kazanım kodunu uydurma; emin değilsen "doğrulanmalı" yaz ve sor.
- **KVKK:** aydınlatma metni `gizlilik.html`, veli onay formu `veli-onay-formu.html` (site kökü; yazdırmalık PDF'ler yerelde
  `KVKK/`, GitHub'a gitmez). Velinin "HAYIR" cevabı özel tablodaki `VELI_ONAYLARI` sayfasına yazılır; portal sosyometri,
  davranış raporu ve Ayın Yıldızları'nda uygular (`VeliOnaylari.gs`). Portalda yeni bir veri türü işlenirse önce bu metni ve formu güncelle.
  Bekleyen: metnin okul idaresince onaylanması, formların toplanıp tabloya işlenmesi.
- **Token tasarrufu:** tarayıcıda ekran görüntüsü yerine önce metin okuma (`get_page_text`/`read_page`/`find`) kullan;
  görüntü gerekirse küçük ölçek (`scale` 0.5) ya da `zoom`. `portal/appsscript/OgrenciGiris_Guncel.html` (~100 KB)
  bütün okunmaz: önce `Grep` ile yeri bul, sadece o aralığı oku. Aynı dosyayı tekrar tekrar okuma.

## Aylık ClassDojo raporu
Öğretmen ClassDojo PDF'ini klasöre bırakır → `python -I tools/classdojo-rapor.py "<pdf>"` → `VeliRaporlari/<ay>/tabloya-yapistir.tsv`
(klasör ve PDF `.gitignore`'da, GitHub'a gitmez). Rapor portalda olduğu için WhatsApp'a öğrenci başına PDF bölünmez
(öğretmenin kararı; istenirse `--bol`). TSV'yi Claude panoya kopyalar (`Set-Clipboard`), öğretmen portal tablosundaki
`VELI_RAPORLARI` sayfasına yapıştırılır (en alttaki boş satıra; başlık satırı zararsız). Portal `VeliRaporu.gs` ile
öğrenciye yalnız kendi adındaki `YAYINDA` satırları gösterir. Ad eşleşmesi için öğretmen Apps Script'te
`veliRaporuEslesmeKontrolu` çalıştırır. Claude ClassDojo'ya giriş yapmaz.

**Aylık portal raporu (kullanım + doğruluk):** öğretmen ay sonunda portal tablosunu Dosya → İndir → .xlsx yapıp
`AylikRapor/` klasörüne koyar → `python -I tools/aylik-rapor.py "AylikRapor/<dosya>.xlsx" --ay YYYY-AA` →
`AylikRapor/<ay>/aylik-rapor.html` (yazdırılabilir) + `ogrenci-ozeti.tsv`. Klasör `.gitignore`'da. Araç giriş kodu
sütununu okumaz, TEST hesaplarını saymaz; .xlsx kodları içerdiği için rapordan sonra silinir. Portala dokunmaz.

**Ayın Yıldızları:** aynı araç `yildizlar-yapistir.tsv` de üretir (ilk üç = net puan olumlu−geliştirme; "GELİŞEN" =
önceki aya göre olumlu yüzdesi en çok artan, ilk üç hariç). Öğretmen `AYIN_YILDIZLARI` sayfasına yapıştırır; portal
`AyinYildizlari.gs` ile gösterir (ad "AD S." biçiminde; kayıt adı yalnız "Bu sensin" için, tarayıcıya gitmez).
Ödül: istediği yemeği ısmarlama hakkı. Eşitlikte öğretmen karar verir.

**ClassDojo beceri düzeni (2026-11-11):** olumlu 8 davranış (+1/+2) + 5 değerlendirme düzeyi (85–100 +5, 70–84 +4,
55–69 +3, 45–54 +2, tamamladı +1; e-Okul aralıkları); geliştirmesi gerek 6 (−1, kötü davranış −2). İngilizce adlı
beceriler İngilizce öğretmeninindir, dokunulmaz. Silinen/yeniden adlandırılan becerilerin geçmiş puanları raporda
eski adıyla kalır.

## İlgili proje
SınıfAsistanı → `B:\Projeler\SinifAsistani` (ayrı depo, Electron masaüstü programı). Bu bölüm yalnız bilgi amaçlıdır; bu oturumda oraya dosya yazılmaz, oradan kod alınmaz.
