# Defter notu (bölüm 6.0)
> `SKILL.md`'den 2026-12-26'da ayrıldı (kota tasarrufu: her işte yalnız gereken dosya okunur). Bölüm numaraları aynı kaldı.
> `references/`, `scripts/` ve `assets/` yolları skill klasörüne (`.claude/skills/4d-icerik-uret/`) göredir.

### 6.0 Defter notu — YOL A: bütün sayfayı Codex çizer (öğretmenin kararı, 2026-12-12)
**Standart.** Örnek ve istem kalıbı: `Baski/ornekler/defter-notu-stili/yol-A/` (`codex-sayfa.png` = onaylanan örnek,
`istem-5-sayfa.txt` = sayfa istemi, `istem-5-kes.txt` = kes-yapıştır istemi, `kes-yapistir-5.html` = 4'lü A4 dizimi;
örnek resimler `ornek-zenginlik.png`, `ornek-resim-tarzi*.jpg`). Örnek resimler **konu klasörüne kopyalanmaz**:
Codex'e `-i` ile bu klasördeki tam yollarıyla verilir.
- **Not sayfası yalnız ekranda/tahtada** gösterilir; baskıya gitmez. **Baskıya yalnız kes-yapıştır görselleri** gider
  (kesme çizgili; sabit sayı yok, 2026-12-13: `node tools/kes-yapistir-yap.mjs tools/kes-yapistir/<ad>.json` resmi okunur
  en küçük boyunun altına inmeden sayfaya en çok sığdırır; tek resimli ya da karışık boylu sayfa olabilir). Öğrenci yazıyı, basit tablo/grafik/haritayı kendisi deftere yazar-çizer.
  Dosyalar `Baski/_Kaynaklar/<Ders adı>/<Konu>/defter notu/` (sayfa.png, kes-*.png, istemler); kes PDF'i konu klasöründe.
  **Her defter notunun kendi kes-yapıştır PDF'i olur** (2026-12-22), adı notla aynı numarada. Bir konuda birden çok not
  varsa tek JSON'da `notlar: [{cikti, sayfalar…}, …]` dizisi (örnek `tools/kes-yapistir/mat-bolme.json`).
- Tarz: çizgili/kareli defter sayfası, Patrick Hand benzeri yuvarlak çocuk yazısı, mürekkep + suluboya manzaralı
  resimler, renkli kavram haritası, vurgu boyaları; dolu ama öğrencinin yazacağı kadar kısa.
1. Claude konunun sayfa metnini (başlık, tanım, kavram haritası etiketleri, maddeler, "Sıra sende") `istem-5-sayfa.txt`
   kalıbıyla yazar; okul/öğretmen/öğrenci adı geçmez.
2. Codex arka planda çizer (öğretmenin ChatGPT Plus hesabı, görüntü üretimi açık); istem `-i`'den ÖNCE gelir:
   `codex exec "<istem>" --skip-git-repo-check -C <klasör> --sandbox workspace-write -i <örnek1> <örnek2>`
   (PowerShell `run_in_background`). Çıktıyı istenen dosyaya kaydettir.
3. Claude yazıyı **harf harf** denetler (Türkçe karakter, sayılar, hesap). Hata varsa düzeltme istemiyle Codex yeniden
   çizer; yazı hatalı sayfa kullanılmaz.
4. Kes-yapıştır (resimlerde yazı yok → **önce Canva `generate-image`**; tarz sayfadakini tutmazsa Codex `-i`, 2026-12-24):
   `istem-5-kes.txt` kalıbıyla aynı resimler beyaz zeminde ayrı ayrı çizdirilir, A4'e dizilir (genelde 4'lü; yazısı küçük kalacak ayrıntılı resimde 2'li, tam genişlik)
   (kalıp: `Baski/Turkce/defter-notu/karsilastirma-cumleleri/kes-yapistir.html`), Edge headless ile PDF basılır. Kes-yapıştırda maskot yok.
5. Görseller öğretmene gösterilir; onaysız baskıya/portala gitmez. Portal için sayfa PNG'si `<Ders>/DefterNotlari/<konu>.png`
   olur ve `defter-notlari.json`'a satır eklenir (bölüm 5, "Defter notu görselleri").

Eski yollar (D2D, kodla sketchnote not, iki parça ChatGPT) yalnız eski notları yenilerken: `references/eski-defter-notu-yollari.md`.

## Portala ekleme (bölüm 6)
- Defter notu görselleri `<Ders>/DefterNotlari/` altına gider ve **tek listeye** (`defter-notlari.json`, site kökü; `{ders, dosya, ad, surum?}`)
  bir satır eklenir: listenin sonuna değil, **dersin içinde konusunun işleniş sırasına** (portal bu sırayla numaralar). Yeni nota `islenis`
  yazılmaz: portalda "Henüz sınıfta işlenmedi" görünür; işlenince öğretmen, panelindeki **📍 İşlenen konular** bölümünden işaretler. `materyaller.html` bu listeyi kendisi okur. Resim yenilenince `surum` değiştirilir (önbellek). Portal ve öğretmen raporu
  için portal dalında `node tools/katalog-esitle.mjs` çalıştırılır (portal gönderimi ayrıca onay ister).
