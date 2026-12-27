> **Behavioral Directives (Token Efficiency):**
> 1. Read existing files before writing code.
> 2. Be concise in output.
> 3. Prefer editing over rewriting whole files.
> 4. Do not re-read files you have already read.
> 5. Test your code before declaring done.
> 6. No sycophantic openers or closing fluff (no "Sure!", "I hope this helps!").
> 7. Keep solutions simple and direct. No unsolicited suggestions.
> 8. User instructions always override this file.

# 4/D Sınıf Portalı — Claude için sistem özeti

Sahibi: İsmail Kaya (ismailkaya33), 4/D sınıf öğretmeni. **Kod bilmiyor:** sade Türkçe konuş, teknik terimi benzetmeyle
açıkla, kullanıcıdan bir adım istenecekse tıklanacak yeri tek tek yaz. Müfredat: MEB 4. sınıf.
Bu depo kendi kurallarıyla yürür: üretilen her şey bu klasörde kalır (`B:\Claude Program`'a kurulmaz). Kurallar yalnız
burada ve `.claude/skills/` altında durur; başka kopya tutma.

| Skill / ajan | Ne zaman |
|---|---|
| `4d-icerik-uret` | Etkinlik, oyun, değerlendirme, defter notu, çalışma kâğıdı, sunum, görsel (kalite kuralları burada) |
| `4d-etkinlik-takibe-al` | Bir etkinliğin sonucu öğretmen paneline düşsün |
| `4d-canli-kontrol` | Gönderilen değişikliğin canlıda çalıştığını kontrol etmek |
| `4d-haftalik-hatirlatma` | Yıllık plana göre haftanın konuları ve eksik etkinlik/defter notu |
| `4d-haftalik-kart` | "Haftalık kart": haftalık hazırlığı tek kartla, izinler başta alınarak yürütmek |
| `4d-kaynak-kitap-odev` | Kaynak kitaplardan (Avcı seti) haftalık ödev planı |
| ajan `pedagojik-denetci` | Yeni/yenilenen etkinlik veya değerlendirme, **yayın onayı istenmeden önce** |
| ajan `repo-kasifi` | Yalnız öğretmen isterse (haftalık görevi duraklatıldı) |

## İş bölümü (ayrıntı: `docs/yapay-zeka-is-bolumu.md`)
- **Claude** = karar, denetim, portal kodu, yayın. **Codex CLI** = uzun üretim (etkinlik HTML'i, etkinlik sayfaları, çok
  soru/metin, toplu düzeltme) ve defter notu çizimi. **Antigravity** = Türkçe dil denetimi + küçük düzeltme dalları
  (kurallar `GEMINI.md`). **Resim:** Canva (`generate-image`, Claude'un içinden) → Codex → ChatGPT web → Gemini web;
  Canva'ya yazılı/el yazısı sayfa verilmez. Codex HTML yazarken resimler aynı anda Canva'dan istenir (2026-12-24).
- Claude uzun üretimi kendisi yazmaz: kısa brif verir, çıktıyı araçla denetler, düzeltmeyi yine Codex'e verir. Codex
  çalışmazsa öğretmene söylenir; iş sessizce Claude'a kaymaz.
- Antigravity dalları yalnız öğretmen sohbette "yayınla" deyince, `docs/antigravity/DENETIM-TALIMATI.md`'ye göre denetlenir.
- Kota bitince öğretmen `Promptlar/` klasöründeki hazır promptları kullanır; getirdiği iş `4d-icerik-uret` bölüm 9'a göre alınır.

## Parçalar (ayrıntı: `MIMARI.md`)
- **Etkinlik sitesi:** `main` → GitHub Pages `https://ismailkaya33.github.io/4.SINIF/`. Ders klasörleri:
  `Turkce, Matematik, Fen, Sosyal, Insanhaklari, Trafik, Oyunlar, GorselSanatlar, Muzik, Kitaplar`.
  `Kitaplar` = "Birlikte Okuduklarımız": `node tools/kitap-oyunu-al.mjs` üretir (kaynak `Baski/Birlikte Okuduklarımız/Portal/`),
  elle düzenlenmez; sonuçları takiplidir.
- **İçerik listesi:** `icerik-katalogu.json`; ders klasörüne `.html` gelince GitHub Actions ekler. Gizlemek: `"gizli": true`.
  Açık kütüphane `kutuphane.html` aynı listeden `"unite"`'a göre gruplar; yeni etkinliğin `"unite"`'ını Claude yıllık plana
  göre ekler. Etkinliklerde okul/öğretmen/öğrenci adı geçmez.
- **Öğrenci portalı + öğretmen raporu:** Google Apps Script; kaynak `hazirlik/kazanim-takibi-20261101` dalında `portal/`.
  Bu dala `portal/appsscript/**` veya `portal/ogretmen-rapor/**` gönderimi **anında canlıya** çıkar → önce öğretmenin onayı.
- **Takipli etkinlik listesi:** `portal/etkinlik-kayitlari.json` (portal dalı) → `node tools/katalog-esitle.mjs`.
- **Oyunlar**, **GorselSanatlar** ve **Muzik** klasörleri: sonuç kaydı, defter notu, değerlendirme yok. Portalda ayrı
  "Görsel Sanatlar" ve "Müzik" kartları (2026-12-24'te tek "Sanat ve Müzik" kartından ayrıldı); takip politikasında
  `ogrenci_beyani`.
- Yıllık plan: `node tools/yillik-plan-oku.mjs` → `YillikPlan/yillik-plan.json`.
- `IYILESTIRME-LISTESI.md`: bekleyenler, TEST40 deneme listesi ve **öğretmen kararlarının tek yeri** (yeni karar tarihle
  yazılır, eskisi `~~üstü çizilir~~`). Bulut otonom ajanı yalnız okur.

## Sonuç kuralı — "öğrenci yaptıysa öğretmen panelinde görünür"
Oyunlar hariç her ders etkinliği için:
1. **Sonuç kodu şart:** oyun sonunda tek `4d:activity-finished` (rapor motoru); `OYUN.id` takip listesindekiyle aynı.
2. **Sonuç her bitişte gider:** görev geçilse ya da "bugünlük bitir" dense de (geçilen = yanlış). Çok bölümlüde
   "Bitir / karnemi gör" düğmesi her zaman görünür (istisna `Kitaplar/`: soruların yarısından sonra, menünün sonunda; 2026-12-27).
3. **Aynı gün takip:** etkinlik main'e giderken portal takip listesine de alınır. Tek komut:
   `node tools/etkinlik-yayina-hazirla.mjs <yol> --soru N --kazanim "..."` (takip + denetimler + TEST40 maddesi; göndermez).
4. **Yayından önce iki araç geçmeli:** `node tools/sonuc-takip-kontrol.mjs` (her yeni etkinlikte) ve portal öğrenci sayfasına
   dokunan her değişiklikte `node tools/portal-sonuc-testi.mjs --dosya <portal-dalı>/portal/appsscript/OgrenciGiris_Guncel.html`.
5. **Soru soru kayıt (cevap defteri):** `4d:answer` (rapor motoru v3); cevaplanan soru anında kaydedilir ve kilitlenir,
   cevaplanmayan boş sayılır; soru kimlikleri sabit; takip listesinde `tur` ve `soruSayisi`. Ayrıntı `MIMARI.md`.
6. Kural öncesi ~45 eski etkinlik "bitirdim" bildirimiyle izlenir; öğretmen istedikçe Codex ile koda kavuşur.

## Kurallar
- Göndermeden (push) önce ne yayınlanacağını söyle ve onay al; portal dalında iki kez dikkat et. İstisna: zamanlanmış
  otonom görev yalnız `claude/` dallarına onaysız push edebilir.
- İşe başlarken `git pull`; iş bitince klasörü **main** dalında bırak.
- Sır (anahtar, tablo kimliği, öğrenci adı/kodu) depoya yazılmaz; öğrenci verisi herkese açık sayfaya gömülmez.
- Claude canlı Google sitesine kod girmez, girişi öğretmen yapar. TEST40 öğretmen raporunda bilerek görünmez.
- **"Bitti" = canlıda TEST40 ile bir kez denendi.** Denenmeyen iş "hazır, denenmedi" denir ve iyileştirme listesindeki
  "TEST40 deneme listesi"ne yazılır (öğretmen cuma dener). Önizleme: Edge headless + sahte veri.
- **KVKK:** kişisel veri işleyen her fikirde 3 soru: gizlilik metninde (`gizlilik.html`) var mı? veli onay formunda
  (`veli-onay-formu.html`) var mı? ne zaman silinecek? Biri "hayır"sa yapılmaz. Velinin "HAYIR"ı `VELI_ONAYLARI` sayfasında,
  portal `VeliOnaylari.gs` ile uygular.
- Kazanım kodunu uydurma; emin değilsen "doğrulanmalı" yaz ve sor.
- **Token tasarrufu:** tarayıcıda önce metin okuma (`get_page_text`/`read_page`/`find`), görüntü gerekirse `scale` 0.5
  ya da `zoom`. `OgrenciGiris_Guncel.html` (~100 KB) ve `IYILESTIRME-LISTESI.md` bütün okunmaz: `Grep` ile yeri bul, o aralığı oku.

## Aylık raporlar
Yalnız ay sonunda: ClassDojo, portal .xlsx raporu, Ayın Yıldızları. Başlamadan önce `docs/aylik-raporlar.md`'yi baştan
sona oku. Claude ClassDojo'ya giriş yapmaz; bu işler portal kodunu değiştirmez.
