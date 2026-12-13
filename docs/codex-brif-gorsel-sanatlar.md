# Codex brifi — Görsel Sanatlar: Maskotumuzu Çiziyorum + Yer Şekilleri Manzaram (2026-12-13)

Öğretmen ilk sürümü beğenmedi: kodla çizilen kurt portaldaki maskota benzemiyor, yer şekilleri manzarası basit ve
estetikten uzak. Bu turda **resimleri sen çiz** (görüntü üretimi), sonra sayfalara yerleştir.

Kurallar: `Baski/Ayarlar/`, `portal/`, `KVKK/`, `VeliRaporlari/` klasörlerini açma. Commit/push yapma.
Resimlerde yazı yok (yalnız aşağıda açıkça istenen "1", "2", "K"). Okul/öğretmen/öğrenci adı yok.
Kâğıt fotokopide basılır: **kâğıt resimleri siyah-beyaz çizgi** (beyaz zemin, gri ton en az). Renkli resim yalnız tahta için.

## A) Maskot — referans: `gorseller/maskot/kiz-kapusonlu.png`, `gorseller/maskot/erkek-kapusonlu.png`
Kurt **birebir bu maskot** olmalı: mavi-gri tüy, alında mavi bölge, gözlerin çevresinde iki büyük beyaz leke, beyaz ağız
ve yanak bölgesi, yanaklarda sivri tüy uçları, başın tepesinde küçük tüy tutamı, uzun sivri kulaklar (içi pembe),
kocaman yuvarlak gözler (ışık noktalı), küçük kara burun, dili görünen gülen ağız. Fiyonk yok (herkese uygun).
Klasör: `Baski/Görsel Sanatlar/Maskotumuzu Çiziyorum/resim/`
1. `maskot-adim-1.png` … `maskot-adim-6.png` — 10 yaş için "adım adım nasıl çizilir" (kare, beyaz zemin, siyah çizgi).
   Her resim öncekinin AYNISI + yeni parça. Yeni çizgiler kalın siyah, önceki adımların çizgileri açık gri.
   1 baş şekli (yanak tüy uçları, tepe tutamı) · 2 kulaklar ve iç kulaklar · 3 göz çevresi beyaz lekeler ve beyaz
   ağız-yanak bölgesinin sınırı · 4 gözler (bebek, ışık noktası) · 5 burun, gülen ağız, dil · 6 kaşlar ve tüy ayrıntıları,
   bütün çizgiler siyah (bitmiş boyama sayfası gibi).
   Yol önerisi: önce 6. adımı (bitmiş çizgi) çiz, öncekileri ondan parça silerek türet ki çizgiler birebir aynı kalsın.
2. `maskot-adim-6-renkli.png` — 6. adımın portal renkleriyle boyanmışı (tahta için).
3. `maskot-kiyafet-kalip.png` — aynı kurt, belden yukarı, bir eli sallıyor; üstünde **desensiz, boş** düz bir tişört
   (yalnız dış çizgi), öğrenci kıyafet tasarlayacak. Dikey 3:4, siyah çizgi.
4. `maskot-duygu-bos.png` — aynı kurdun başı, **gözsüz, kaşsız, ağızsız** (burun ve beyaz lekelerin sınırı kalsın);
   öğrenci duygu çizecek. Kare, siyah çizgi.

## B) Yer şekilleri — tarz referansı: `Baski/Sosyal Bilgiler/Yer Şekilleri ve Nüfus/defter notu/kes-yer-sekilleri.png`
Aynı manzara ruhu (dağ, tepe, plato, vadi, nehir, ova, göl, koy, yarımada, ada) ama **zarif mürekkep çizimi**: ince/kalın
çizgi, hafif tarama, küçük ağaçlar, tarlalar, dalgalar, birkaç martı. Çocuğun kopyalayabileceği sadelikte ama güzel.
Klasör: `Baski/Görsel Sanatlar/Yer Şekilleri Manzaram/resim/`
1. `yer-adim-1.png` … `yer-adim-6.png` — yatay 3:2, aynı manzaranın adım adım kuruluşu (yeni kısım kalın siyah,
   önceki açık gri; 6. adımda hepsi siyah). 1 ufuk ve girintili-çıkıntılı kıyı çizgisi · 2 karlı sivri dağ sırası ·
   3 yuvarlak tepe ve üstü düz, yamaçları dik plato · 4 dağla tepe arasında vadi ve denize kıvrılan nehir · 5 ova
   (tarlalar, ağaçlar) ve küçük göl · 6 koy, yarımada, ada, dalgalar, martılar. Yine önce 6'yı çiz, geriye doğru türet.
2. `yer-manzara-renkli.png` — 6. adımın suluboya renkli hâli (tahta kapağı).
3. `siluet-dag.png`, `siluet-tepe.png`, `siluet-plato.png`, `siluet-vadi.png`, `siluet-ada.png` — yatay 3:2, düz
   siyah siluet, altında ince yer/su çizgisi; şekil tek başına tanınır olsun (dağ sivri ve karlı tepe çizgisi, tepe
   yuvarlak, plato üstü dümdüz yamaçları dik, vadi iki yamaç arası V ve dipte nehir, ada suyun ortasında).
4. `hayal-adasi.png` — yatay 3:2, eski harita tarzı kuşbakışı ada **dış çizgisi** (içi bomboş beyaz, öğrenci çizecek),
   etrafta dalga çizgileri, süslü çerçeve, sağ üstte pusula gülü (kuzeyde yalnız "K" harfi). Adada açıkça görülen bir
   **koy** (denizin karaya girdiği küçük girinti) yanında daire içinde "1", açıkça görülen bir **yarımada** (üç yanı su)
   yanında daire içinde "2". Siyah çizgi.

## C) Sayfalara yerleştir — `tools/gorsel-sanatlar-yap.mjs`
- Resimleri base64 gömen küçük bir yardımcı yaz (`resim(konu, ad)` → `<img>`; `object-fit:contain`).
- Kâğıt: kurt adım kartları → `maskot-adim-n.png`; kıyafet kalıbı → `maskot-kiyafet-kalip.png`; duygu yüzleri →
  `maskot-duygu-bos.png` (4 kez); yer adım kartları → `yer-adim-n.png`; siluetler → `siluet-*.png` (sıra aynı:
  tepe, vadi, dağ, ada, plato; cevap anahtarı da); hayal adası → `hayal-adasi.png` (SVG'deki 1/2/K artık resimde).
  Cevap anahtarında hayal adası resminin altına "1 = koy, 2 = yarımada" yaz.
- Tahta: adım slaytları aynı resimler; son adım slaytı ve kapak renkli resim (`maskot-adim-6-renkli.png`,
  `yer-manzara-renkli.png`). Duygu slaydında `maskot-duygu-bos.png`.
- Artık kullanılmayan SVG çizim kodunu (KURT, MANZARA, kalip, bosKafa, SILUET svg, hayalAdasi) sil.
- Sayfa metinleri ve düzen aynı kalsın; her sayfa tam bir A4 (taşma yok).
- Çalıştır: `node tools/gorsel-sanatlar-yap.mjs` → "2 sayfa" görmelisin. `kaynak/onizleme-1.png` ve `-2.png`'ye bak;
  resim taşması, kayma, boş kalan büyük alan varsa düzelt.

## Bitince
Kısa rapor: hangi dosyalar üretildi, maskot referansa ne kadar benziyor, yapamadığın/ödün verdiğin bir şey var mı.
