# Basılı kâğıtlar ve tahta sürümü (bölüm 6.0a, 6.0b, 6.0c)
> `SKILL.md`'den 2026-12-26'da ayrıldı (kota tasarrufu: her işte yalnız gereken dosya okunur). Bölüm numaraları aynı kaldı.
> `references/`, `scripts/` ve `assets/` yolları skill klasörüne (`.claude/skills/4d-icerik-uret/`) göredir.

### 6.0a Konu etkinlik sayfaları (öğretmenin isteği, 2026-11-21)
Defter notu yapılan **her konu için 2 sayfalık basılı etkinlik sayfası** + ayrı cevap anahtarı hazırlanır (Oyunlar hariç).
A4 verimli kullanılır: iki sütun, 11 pt gövde, sıkı satır arası, sayfa altında boşluk kalmaz (araç doluluk yüzdesini
yazar; hedef %85–100). Etkinlik çeşitli olur: boşluk doldurma, D/Y, eşleştirme, sınıflandırma, okuma parçası + sorular,
tablo, alt alta işlem, problem, kelime avı; zorluk kuralı (çok adımlı, hata bulma) geçerlidir. Araç ve konu dosyası biçimi:
`tools/etkinlik-sayfasi/OKU-BENI.md`. Çıktı `Baski/<Ders adı>/<Konu>/` (portala gitmez; konu dosyasına `konu:` yaz). Yeni defter notu
eklenince aynı konunun etkinlik dosyası da yazılır.
**Görselli tarz (öğretmenin kararı 2026-12-05):** yeni konular kendiliğinden görselli basılır: küçük yavru kurt maskotu
(dikkat çekmez; başlıkta ve hatırlatma kutusunda), ders ve görev simgeleri, sayfa altında "kolaydı / biraz zordu / zordu"
yüzleri, öğrenci bilgisi **yalnız 1. sayfada**. Tahta sürümünde simgeler ve renkli maskot var (2026-12-12). Görseller kodla çizilir
(`tools/gorsel-kutuphane.mjs`); her sayfa için ChatGPT'ye gidilmez. Eski konu dosyalarında `gorsel: false` yazar, değiştirilmez.
Her yeni konuya en az bir **görsel soru türü** konur: `labirent` (doğru kutulardan çıkışa), `sifre` (doğru seçeneklerin
harfi gizli kelime), `resim` (doğruları boya, gizli resim çıksın). Biçim `tools/etkinlik-sayfasi/OKU-BENI.md`.

**Yeni kâğıt tasarımı (öğretmenin kararı 2026-12-22) — etkinlik, ev ödevi ve değerlendirme kâğıtlarının hepsinde:**
1. **Punto bir derece büyük:** gövde 12 pt (eskiden 11 pt), öteki yazılar da bir derece büyüdü. Araçta kendiliğinden
   gelir; konu dosyasına bir şey yazılmaz. 2026-12-22'den önceki konu dosyalarında `tasarim: 1` yazar → eski kâğıt
   aynen basılır, **bu satır silinmez**. Eski bir kâğıdı yeni tasarıma almak öğretmenin kararıdır.
2. **Somutlaştırıcı görsel şart:** her kâğıtta kavram haritası (`kavram`), akış şeması (`sema`) ya da sütun grafiği
   (`grafik`) bloklarından **en az biri** bulunur; tablo ve şekil de bol kullanılır. Hepsi kodla çizilir
   (`tools/gorsel-semalar.mjs`), ChatGPT'ye gidilmez. Köşeli parantez (`[...]`) içine yazılan kutu öğrencide boş kalır,
   cevap anahtarında kırmızı görünür. Bu, görsel soru türü (`labirent`/`sifre`/`resim`) şartının yerine geçmez.
2b. **Soru başına küçük resim (öğretmenin isteği 2026-12-22):** her problem ve çoktan seçmeli/yazma sorusunun yanında,
   soruyu somutlaştıran küçük bir resim olur — soru nesnesi/durumu görünür (kalem paketi, hurda vinci…). Konu dosyasında
   sorunun içine `gorsel: 'Baski/_Kaynaklar/<Ders adı>/<Konu>/resim/<ad>.png'`, gerekirse `gorselGen` yazılır; dosyanın
   kendisi **siyah-beyaz PNG çizgi resim** olarak **önce Canva'ya** çizdirilir (sıra 6.0b'de; Codex'e düşerse brif örneği `docs/codex-brif-hafta16-soru-resimleri.md`),
   **elle kodlanmış SVG sahne yasak**. Resim gelmeden kâğıt basılabilir (yer tutucu çıkar). Süs resmi konmaz; öğrencinin
   kendi çizebileceği basit liste/tablo resme çevrilmez. Resimler öğretmene gösterilmeden baskıya gitmez.
3. **Açıklayıcı cümle:** soru ve problemler kestirme yazılmaz ("48 : 6 = ?" değil). Durum anlatılır, ne isteniyorsa
   tam cümleyle söylenir; problem en az iki cümle olur. **İpucu vermek değildir** — çözüm yolu söylenmez. Araç kısa
   soruları uyarır ("kestirme soru cümlesi").
4. **Çözüm alanı geniş:** problem ve işlem blokları tek sütuna yayılır (araç kendiliğinden `genis` yapar), çözüm yeri
   varsayılan 34 mm ve içinde yazı çizgileri vardır. Çok adımlı problemde `yer: 42`–`48` verilir.
5. **Soru sayısı azalır, sayfa yine 2 A4'tür** (öğretmenin kararı): büyüyen punto ve geniş alan için blok/soru
   çıkarılır, sayfa sayısı artırılmaz. Doluluk hedefi yine %85–100.

### 6.0b Tahta sürümü — HER etkinlik kâğıdı, ev ödevi VE değerlendirme için (öğretmenin kararı, 2026-11-30; değerlendirme 2026-12-02)
Basılı her etkinlik kâğıdı, sınıf içi çalışma kâğıdı, ev ödevi ve değerlendirme (sınav) **tahta sürümüyle birlikte** teslim
edilir: kâğıt dağıtılırken / sınav birlikte kontrol edilirken tahtada bölüm bölüm ilerlenir, cevaplar tek tek (ya da
dokunulanı) açılır. Teslimde ikisi birlikte söylenir.
- **Klasör düzeni (öğretmenin kararı, 2026-12-22; 12-13 düzeninin yerine):** konu klasöründe **alt klasör yok**; yalnız
  öğretmenin açacağı dosyalar, işleniş sırasıyla numaralı: `<kısa ad> <n> - <alt başlık> (<tür>).<uzantı>` (ör.
  `Bölme 2 - İki Basamaklı Sayıya Bölme (defter notu).jpg`, aynı numarayla `(kes-yapıştır).pdf`, `(etkinlik).pdf`,
  `(etkinlik - tahta).html`, `(etkinlik - cevap anahtarı).pdf`; ödev/değerlendirme de kâğıdının numarasıyla) + portal
  etkinliğinin `(etkileşimli etkinlik).html` kopyası. Bütün kaynaklar (kaynak HTML, `resim/`, `defter notu/` sayfa.png,
  kes-*.png, istemler) `Baski/_Kaynaklar/<Ders adı>/<Konu>/` altında; araçlar (`baski-yolu.mjs` → `kaynakKlasoru`,
  `kaynakYolu`) oraya kendisi yazar ve okur. Numara/alt başlık sırası `tools/baski-sira.json`'da (yeni çok notlu konu
  oraya eklenir); `node tools/baski-duzenle.mjs` (önce `--dene`) dosyaları numaralar ve kaynakları taşır.
  Ders adları `Türkçe`, `Matematik`, `Fen Bilimleri`, `Sosyal Bilgiler`, `İnsan Hakları`, `Trafik Güvenliği`; tür
  `etkinlik` / `ödev` / `değerlendirme` / `ödev çözümü` / `çıkış kartı`. Günün sorusu: `Baski/Günün Sorusu/`; sınıf
  listesi `Baski/Ayarlar/sinif-listesi.json`. Yol kuralı `tools/baski-yolu.mjs`.
  İş bitince `node tools/baski-duzenle.mjs` (yeni portal etkinliği/defter notunun konusu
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
- **Kâğıtta görsel (öğretmenin kararı, 2026-12-12):** etkinlik ve değerlendirme kâğıdına konuya ait resim
  **çizdirilir** (siyah-beyaz, minimalist; önce Canva, sıra aşağıda); kâğıt görselsiz kalmaz. Resim **PNG çizgi resim** olur (`resim/<ad>.png`, blokta
  `gorsel:`); **elle kodlanmış SVG sahne/harita yasak** (2026-12-19 öğretmen: "felaket"). Harita gerekiyorsa onaylı
  kes-yapıştır resminin siyah-beyaz sürümü kullanılır. Brifte "SVG çiz" yazılmaz.
  **Resmi kim çizer (öğretmenin kararı, 2026-12-24):** sıra **Canva (`generate-image`) → Codex → ChatGPT web → Gemini web**.
  Canva Claude'un içinden çalışır (tarayıcı yok, saniyeler sürer), yazısız çizgi resimde birinci tercihtir; istemde
  "hiç yazı ve sayı olmasın" denir. Codex uzun HTML'i yazarken resimler **aynı anda** Canva'dan istenir.
  Ayrıntı: `docs/yapay-zeka-is-bolumu.md` §5b.
- Araç sonunda "✓" görülmeden teslim edilmez; "kaydırma gerekir" uyarısı hata değildir. Tahtada öğrenci adı/şanslı
  numara yalnız `Baski/` altında (`Baski/Ayarlar/sinif-listesi.json`), depoya girmez.

### 6.0c Çıktı alınacak materyal
- **Çıktı alınacak materyal (ev ödevi, sınıf içi etkinlik kâğıdı, çalışma kâğıdı, ölçme kâğıdı) siteye/portala gönderilmez
  ve gönderilsin mi diye sorulmaz** (öğretmenin kararı: PDF'i basıp dağıtıyor). Öğretmen açıkça isterse gönderilir.
  Bu dosyalar ders klasörüne değil `Baski/<Ders>/` klasörüne konur (yalnızca bu bilgisayarda; `.git/info/exclude` ile
  GitHub'a gitmez). Teslim: HTML + Edge ile basılmış A4 PDF yan yana; cevap anahtarı ayrı PDF.
  Defter notu bu kuralın dışındadır (portala gider).
