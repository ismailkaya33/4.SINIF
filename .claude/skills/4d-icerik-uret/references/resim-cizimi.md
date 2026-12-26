# Resim çizdirme (bölüm 4.2)
> `SKILL.md`'den 2026-12-26'da ayrıldı (kota tasarrufu: her işte yalnız gereken dosya okunur). Bölüm numaraları aynı kaldı.
> `references/`, `scripts/` ve `assets/` yolları skill klasörüne (`.claude/skills/4d-icerik-uret/`) göredir.

## 4.2 Resimli materyal: önce Canva, sonra Codex, ChatGPT, Gemini (öğretmenin kararı, 2026-12-24)
Claude kodla (SVG) ancak basit çizim yapar. **Boyama sayfası, poster, resimli defter notu gibi illüstrasyon kalitesi
gereken işlerde resmi yapay zekâ çizer**; Claude istemi yazar, kontrol eder, sayfaya yerleştirir.
**Sıra (öğretmenin kararı, 2026-12-24): 1) Canva `generate-image` (Claude'un içinden, tarayıcı yok, en hızlı) →
2) Codex (`-i` ile örnek resim verilecekse) → 3) Chrome'da ChatGPT (öğretmenin Plus hesabı) → 4) Gemini web.**
Aşağıdaki 1–5 adımları 3. ve 4. yol (tarayıcı) içindir; Canva'da yalnız istem yazılır, resim doğrudan gelir.
Canva'ya **yazı geçen sayfa** (el yazılı defter notu) verilmez. Resim hangi araçtan gelirse gelsin öğretmen onayı şart.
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
**Renk (öğretmenin kararı, 2026-12-22):** **kes-yapıştır resimleri renkli**
(renkliyi öğretmen siyah-beyaz da basabilir). Etkinlik/değerlendirme kâğıdındaki resimler siyah-beyaz çizgi resim kalır (6.0b).
Eski tarzlar (minimalist, karikatür) yalnız geçmiş çizimler için: `references/eski-defter-notu-yollari.md`.
Eski tam sayfa ChatGPT defter notu düzenleri (el yazısı defter / sketchnote): `references/eski-defter-notu-yollari.md`.
- Her istemde ayrıca: "Hedef kitle 10–13 yaş: düzenli ve okunaklı olsun." Tarz cümlesi yukarıdaki `TARZ` (serbest eskiz).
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
  öğretmen ChatGPT çizimini daha iyi buldu → tarayıcı yolunda **önce ChatGPT**, Gemini yedek. İstem tek paragraf yazılır (Enter gönderir).
  ChatGPT resmi 1024×1536 verir (A4'te ~125 dpi, çizgi için yeterli).
- Gerçek kişi, marka, çizgi film karakteri veya kitap sayfası taklidi istenmez; Atatürk/tarihî kişi resmi çizdirilmez
  (öğretmenin verdiği görsel kullanılır).
- Etkileşimli HTML etkinliklerde görseller yine dosyaya gömülü olur; Gemini resmi gömülecekse küçültülüp
  (WebP/PNG, birkaç yüz KB) `data:` olarak eklenir.
