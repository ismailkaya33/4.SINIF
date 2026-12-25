# Deneme-4 — Codex'e yapıştırılacak istemler

Dört istemi **ayrı ayrı, sırayla** ver (hepsini bir arada verme; her ders ayrı dosya).
Her istem bittikten sonra Claude denetler, sonra sıradakine geçilir.

---

## 1) Türkçe (1–20)

```
4.SINIF deposunda çalışıyorsun. denemeler/deneme-4/BRIF.md dosyasını baştan sona oku ve
denemeler/deneme-3/sorular-turkce.js dosyasına da göz at (soru tekrarı olmasın).

Görev: denemeler/deneme-4/sorular-turkce.js dosyasını yaz — 1'den 20'ye Türkçe soruları.
Brifteki biçime (window.DENEME4_SORULAR.turkce) ve kapsama birebir uy. Üç özgün okuma metni yaz.
⭐ konulardan (gerçek/hayal ürünü ögeler, örneklendirme cümlesi, millî kültür metni) en az 4 soru olsun.
En az 3 kodla çizim (gorsel) ve deneme-3 resimlerinden en az 2'si kullanılsın.
Bitirince `node --check denemeler/deneme-4/sorular-turkce.js` çalıştır. Başka dosyaya dokunma.
```

---

## 2) Matematik (21–40)

```
4.SINIF deposunda çalışıyorsun. denemeler/deneme-4/BRIF.md dosyasını baştan sona oku ve
denemeler/deneme-3/sorular-matematik.js dosyasına da göz at (soru tekrarı olmasın).

Görev: denemeler/deneme-4/sorular-matematik.js dosyasını yaz — 21'den 40'a Matematik soruları.
Brifteki biçime (window.DENEME4_SORULAR.matematik) ve kapsama birebir uy.
⭐ BÖLME bu sınavın en ağır konusu: 6–8 soru (kalanlı bölme, 10/100/1000'e zihinden bölme,
bölme sonucunu tahmin, bölünen = bölen × bölüm + kalan ile tersine düşünme, çok adımlı bölme problemi).
Çarpma-bölme ilişkisiyle denklem kurma ve eşitlik soruları YAZMA (henüz işlenmedi).
En az 8 kodla çizim (tablo, grafik, sayı doğrusu, basamak tablosu) olsun.
Bütün işlemleri iki kez hesapla; kalan < bölen olduğunu doğrula.
Bitirince `node --check denemeler/deneme-4/sorular-matematik.js` çalıştır. Başka dosyaya dokunma.
```

---

## 3) Sosyal Bilgiler (41–60)

```
4.SINIF deposunda çalışıyorsun. denemeler/deneme-4/BRIF.md dosyasını baştan sona oku ve
denemeler/deneme-3/sorular-sosyal.js dosyasına da göz at (soru tekrarı olmasın).

Görev: denemeler/deneme-4/sorular-sosyal.js dosyasını yaz — 41'den 60'a Sosyal Bilgiler soruları.
Brifteki biçime (window.DENEME4_SORULAR.sosyal) ve kapsama birebir uy.
⭐ Doğal afetlere hazırlık (SB.4.3.6) 4–5 soru: deprem çantası, çök-kapan-tutun, toplanma alanı,
evde alınan önlemler, aile afet planı; en az 1'i kroki/tablo yorumlama olsun.
4. ünite (teknolojik ürünler) konularından soru YAZMA.
En az 6 kodla çizim (kimlik tablosu, zaman şeridi, kroki, resimli grafik, soy ağacı) olsun.
Bitirince `node --check denemeler/deneme-4/sorular-sosyal.js` çalıştır. Başka dosyaya dokunma.
```

---

## 4) Fen Bilimleri (61–80)

```
4.SINIF deposunda çalışıyorsun. denemeler/deneme-4/BRIF.md dosyasını baştan sona oku ve
denemeler/deneme-3/sorular-fen.js dosyasına da göz at (soru tekrarı olmasın).

Görev: denemeler/deneme-4/sorular-fen.js dosyasını yaz — 61'den 80'e Fen Bilimleri soruları.
Brifteki biçime (window.DENEME4_SORULAR.fen) ve kapsama birebir uy.
⭐ Mıknatıslar (F.4.3.2.1–2.4) 4–5 soru: kutuplar, çeken-çekmeyen maddeler, engelin arkasından etki,
günlük kullanım; deney kurgusu ve sonuç tablosu yorumlama olsun. "Manyetik alan" terimini kullanma.
⭐ Maddeyi niteleyen temel özellikler (F.4.4.1.1) 2–3 soru: beş duyuyla belirlenen özellikler;
kütle-hacim ölçme ve birimler YAZILMAZ.
Sürtünme, maddenin hâlleri, ışık-ses konularından soru YAZMA.
En az 7 kodla çizim (mıknatıs şeması, deney tablosu, besin etiketi, gölge boyu grafiği) olsun.
Bitirince `node --check denemeler/deneme-4/sorular-fen.js` çalıştır. Başka dosyaya dokunma.
```

---

## Codex bitince (Claude yapar)

1. `pedagojik-denetci` ajanıyla dört dosyayı da denetle (kazanım uyumu, çeldirici, dil, matematik doğruluğu).
2. Harf dağılımı ve soru numaralarını denetle.
3. `index.html` ana sayfa bağlantısını `deneme.html?id=deneme-4` yap (28 Aralık sınavı bitince).
4. Portal dalında öğrenci sayfasındaki deneme listesine 4. sınavı ekle (**canlıya anında çıkar — onay şart**).
5. Yayından sonra TEST40 deneme listesine madde yaz.
