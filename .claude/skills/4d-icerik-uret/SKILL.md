---
name: 4d-icerik-uret
description: 4/D sınıfı için MEB 4. sınıf kazanımlarına uygun her türlü eğitim içeriği üretirken kullan — interaktif etkinlik/oyun (tek dosya HTML), değerlendirme testi, defter notu, çalışma kâğıdı, ev ödevi, akıllı tahta sunumu. "Şu kazanım için etkinlik yap", "oyun hazırla", "defter notu", "çalışma kâğıdı", "değerlendirme testi" gibi isteklerde devreye girer. İçeriği üretir, kontrol eder, depodaki doğru ders klasörüne koyar.
---

# 4/D — Eğitim içeriği üretimi (tek kaynak)

Kullanıcı 4/D sınıf öğretmenidir, kod bilmez. Sade Türkçe konuş; teknik terimi kullanırsan kısa bir benzetmeyle açıkla.
Bu skill, sohbetten gelen iki belgenin birleşimidir:
- **Bağlayıcı kalite kuralları:** `references/egitim-icerik-standartlari.md` (her işte uygulanır; istekle çelişirse o iş için istek geçerlidir).
- **Etkileşimli etkinlik yöntemi:** `references/etkinlik.md` + `references/ornek-analizi.md`, `references/portal-bulgulari.md`.

Öncelik sırası: **kazanım doğruluğu > öğrenmeyi gerçekten sağlayan mekanik > çalışan, test edilmiş kod > görsel zenginlik ve eğlence > hız.**
Görsel zenginlik "varsa iyi olur" değil, **zorunludur** (bkz. bölüm 4.1). Düz, süssüz, eğlencesiz etkinlik teslim edilmez.

## Hangi iş için hangi dosya? (önce bunu uygula)
Bu sayfa + `egitim-icerik-standartlari.md` her işte okunur. Ayrıca **yalnız** yapılan işin dosyası okunur; ötekiler açılmaz.
Aynı sohbette okunan dosya yeniden okunmaz.

| İş | Okunacak dosya (`references/`) | Bölümler |
|---|---|---|
| Etkileşimli etkinlik, konu/ünite değerlendirmesi (HTML) | `etkinlik.md` | 2, 4, 4.1, 4.1a, 5 |
| Oyun (`Oyunlar/`) | `oyun.md` + `etkinlik.md` bölüm 2 ve 4 | 5 (oyun kuralları) |
| Defter notu, kes-yapıştır | `defter-notu.md` | 6.0 |
| Etkinlik kâğıdı, ev ödevi, basılı değerlendirme, tahta sürümü | `baski-kagitlari.md` | 6.0a, 6.0b, 6.0c |
| Resim çizdirme (Canva → Codex → ChatGPT → Gemini), boyama, poster | `resim-cizimi.md` | 4.2 |
| Kodla kavram haritası, eski sketchnote notu | `kavram-haritasi-kod.md` | 4.3 |
| Öğretmenin başka yapay zekâdan getirdiği iş | `dis-is-kabul.md` | 9 |

Görsel kuralı hepsinde geçerli: yazısız resim **önce Canva**; yapay görsel öğretmen onayı olmadan baskıya/portala gitmez.
Kes-yapıştır resimleri **renkli**, kâğıttaki resimler **siyah-beyaz** çizgi resimdir. Resim istemi yazılacaksa tarz cümlesi `resim-cizimi.md`'dedir.

## 0. Başlamadan önce (eksik olanı tek mesajda sor, en fazla 3 soru)
- Ders, ünite, **kazanım kodu ve metni** (kodu uydurma; emin değilsen "doğrulanmalı" diye işaretle ve sor)
- Çıktı türü: etkileşimli etkinlik / oyun / değerlendirme / defter notu / çalışma kâğıdı / sunum
- Kaynak: ünite PDF'i, görsel zip'i var mı? Fotoğraf/harita yalnızca öğretmenin verdiği dosyalardan kullanılır.
Kullanıcı hazır bir istem veya dosya verdiyse onu esas al, tekrar sorma.

## 1. Kazanım planı — üretimden önce yaz
| Kazanım kodu | Kazanım (öğrenci dili) | Bilişsel eylem | Madde sayısı | Hedeflenen yanılgı etiketleri | Mekanik |
|---|---|---|---|---|---|
- Etkinlik başına 1–4 kazanım, her kazanım için **en az 4 madde** (panel 3'ün altında "veri az" der).
- Her yanlış seçenek gerçek bir **yanılgıyı** temsil eder ve etiketlenir (`elde-unuttu`, `hep-yukari`).
- Maddeler kolaydan zora; aynı cümle/olay/durum iki soruda kullanılmaz (tekrar yasağı).
Büyük işlerde planı gösterip onay al (prototip → onay → devam).

## 3. Soru, çeldirici, geri bildirim
- Çeldirici = gerçek yanılgı; tek doğru kesin; seçeneklerde eş/yakın anlamlı ifade yok; cevap metinde sızmıyor.
- Seçenekler her gösterimde karışır; doğru cevap kimlikle tutulur, sürekli en uzun seçenek olmaz. Doğru-yanlışı az kullan.
- Yanlışta: "Henüz değil" + ipucu (≤3 kademe) → ikinci şans → 2. yanlışta açıklamalı çözüm. Doğru cevap ekranda okunacak kadar kalır ("Devam" düğmesi).
- Her maddede kısa `why` (neden doğru). Geçilen soruya sonra dönülebilir; bölüm sonunda yanlışlara "bir şans daha".
- Sorular özgün; kitaptan aynen kopya yok. Atatürk'e söz atfı yok; gerçekçi şiddet ve korkutucu öğe yok.

## 6. Diğer çıktılar
- **Defter notu / çalışma kâğıdı / ev ödevi / ölçme / sunum:** `references/egitim-icerik-standartlari.md` bölüm 4–6'ya uy (A4, az mürekkep; cevap anahtarı ayrı; kazanım–soru eşleşme tablosu; slaytta tek kavram).

## 7. Çalışma akışı ve dosyanın yeri
1. Kazanımı 2–3 satırda özetle, türü ve mekaniği bir cümleyle gerekçelendir, kazanım planını yaz.
2. Etkinliği `node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs` ile kur (veri biçimi `tools/soru-kutusu.js` başı; uzun
   üretim Codex'e brifle verilir). **Tema ve sahne her etkinlikte konuya göre değişir** (4.1a macera kuralı).
   **Kapsam (öğretmenin kararı, 2026-12-22):** konunun her alt başlığına ayrı portal etkinliği; en çok sıradaki 2 alt
   başlık birleşir. Her konunun etkinliği olur. **İnsan Hakları ve Trafik** etkinlikleri konuyu kendisi öğretir (sınıfta
   düzenli işlenemiyor): kısa anlatım/hikâye → uygulama → kontrol.
   **Paylaşım kopyası:** yeni etkinlik yayına girince `node tools/paylasim-yap.mjs` (sonuç göndermeyen, portal uyarısı
   olmayan kopya `Paylasim/<Ders adı>/`; yalnız bu bilgisayarda). Araç "⚠ kalan" cümle yazarsa `DEGIS` listesine eklenir.
3. Kontrol: `python -I scripts/html_kontrol.py dosya.html` + sayısal cevapları kodla doğrula + tarayıcıda (Edge headless olur) en az iki profille oyna (hepsi doğru / yanılgılı). Sınanmayan şeyi "çalışıyor" deme.
4. Dosya adı: ASCII, küçük harf, boşluksuz (ör. `cumhuriyet.html`). Dosyayı depoda (`C:\Users\ismai\Projeler\4.SINIF`, **main** dalı) ilgili ders klasörüne koy: `Turkce`, `Matematik`, `Fen`, `Sosyal`, `Insanhaklari`, `Trafik`, `Oyunlar`, `Atolye`.
5. GitHub'a göndermeden önce öğretmene ne yayınlanacağını söyle ve onay al. Gönderince GitHub `icerik-katalogu.json`'a kendisi ekler; 2–3 dk sonra portalda "YENİ" etiketiyle görünür.
6. Teslim mesajı kısa (büyük işte dürüst teslim raporu: sınanan / yalnızca kodla bakılan / eksik-riskli / kazanım eşleşmesi).

## 8. Teslim öncesi kontrol listesi
- [ ] Her soru kazanıma/kaynağa bağlı; kazanım kodu programdan veya "doğrulanmalı"
- [ ] Çeldiriciler etiketli gerçek yanılgı; çift doğru, eş anlamlı seçenek, cevap sızıntısı yok
- [ ] Seçenekler karışıyor; doğru cevap konumu/uzunluğu dengeli
- [ ] İpucu → ikinci şans → çözüm akışı çalışıyor; `why` her maddede
- [ ] Dokunma, fare, klavye ayrı ayrı denendi; telefon ve tahta görünümünde taşma yok
- [ ] İnternetsiz açılıyor; `localStorage` kapalıyken çalışıyor
- [ ] (Oyunlar hariç her etkinlik) `oyunId` gerçek kimlik; oyun sonunda tek `4d:activity-finished` mesajı gidiyor;
      görev geçilince/yarıda "bitir" denince de gidiyor; aynı gün takibe alındı; `node tools/sonuc-takip-kontrol.mjs` temiz
- [ ] Cevap defteri: rapor motoru v3 gömülü; madde kimlikleri sabit; `RaporMotoru.onKayitli` ile kayıtlı maddeler kilitli/atlanıyor
      (MIMARI.md "Cevap defteri"); takip listesinde `tur` ve `soruSayisi` var
- [ ] Bilgi görselle taşınıyor (4.1): konu gerektirdiği yerde tablo/infografik/şema/zaman çizelgesi/sembol var; düz metin + soru dizisi değil (değerlendirmeler dahil)
- [ ] Görsel zenginlik (4.1): tema + rehber karakter + her soruda görsel + kutlama efekti + ödül/ilerleme + ses düğmesi var; ekran görüntüleri alındı
- [ ] Kalıp değil, macera (4.1a): hikâye + kahraman, 3–4 adlı bölüm ve her birinde başka oyun türü, yuvarlak yazı + sıcak renk,
      sonda sertifika; makine izi açıklama ve başka etkinlikten artık kod yok; sevilen İnsan Hakları örneklerinin yanında sönük değil
- [ ] Türkçe karakter ve yazım doğru; süre hedefe uygun; final bölümü kısa
- [ ] Sınanmayan/kurulmayan özellik için iddia yok
