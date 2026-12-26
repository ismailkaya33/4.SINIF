# Kodla kavram haritası ve şema (bölüm 4.3)
> `SKILL.md`'den 2026-12-26'da ayrıldı (kota tasarrufu: her işte yalnız gereken dosya okunur). Bölüm numaraları aynı kaldı.
> `references/`, `scripts/` ve `assets/` yolları skill klasörüne (`.claude/skills/4d-icerik-uret/`) göredir.

## 4.3 Kodla sketchnote: kavram haritası ve şema (öğretmenin kararı, 2026-11-13)
> **Eski yol:** yeni defter notu Yol A ile yapılır (6.0). Bu bölüm yalnız eski sketchnote notlarını düzeltirken ve
> kavram haritası gerektiğinde geçerli; yollar artık `Baski/_Kaynaklar/...` altında (6.0b).
**Hangi yol?** Yazının birebir doğru olması gereken, kutu-ok-simge ile anlatılan işler (kavram haritası, sınıflandırma,
süreç, karşılaştırma, "Unutma!" özetli şema) → **kodla sketchnote**. Sahne, manzara, karakter, ayrıntılı resim,
boyama sayfası → ChatGPT (4.2). Kodla çizimde Türkçe yazım hatası olmaz, PDF vektördür (her boyutta keskin),
indirme adımı yoktur, tek HTML dosyası internetsiz açılır. Simgeler basit karalama düzeyindedir; illüstrasyon beklenmez.
- Araç: `tools/sketchnote/` (rough.js MIT + yazı tipleri OFL: defter notunda Patrick Hand, kavram haritasında Kalam; lisansları klasörde; `sketchnote.js` ortak çizim,
  `sayfa.html` kabuk). Her not `tools/sketchnote/notlar/<ders>-<konu>.js` dosyasıdır ve yalnız içeriği tutar:
  ```js
  Sketchnote.kavramHaritasi({ baslik: 'BESİN İÇERİKLERİ', giris: '…', merkez: ['BESİN','İÇERİKLERİ'], rozet: '6',
    kutular: [{ ad: 'Proteinler', is: '…', ornek: '…', simge: 'yumurta' }, …],   // 4 ya da 6 kutu önerilir
    unutma: ['…', '…'] });
  ```
  Örnek: `notlar/fen-besin-icerikleri.js`. Defter notu + kes-yapıştır için `Sketchnote.defterNotu` (bkz. 6.0). Simgeler: yumurta, ekmek, sise, portakal, dis, bardak, damla, ampul,
  buyutec, yildiz (yenisi `sketchnote.js` → `simge` bölümüne eklenir). Serbest düzen için `Sketchnote.ciz(S => …)`.
- Basmak: `node tools/sketchnote-yap.mjs tools/sketchnote/notlar/<ad>.js --png <yol>.png --pdf <yol>.pdf [--html <yol>.html]`
  (Edge ile; PNG 1984×2806, PDF A4). Defter notu PNG'si `<Ders>/DefterNotlari/`, baskı PDF'i `Baski/<Ders>/`.
  Araç basmadan önce **taşmayı** denetler; "Yazı kutudan taşıyor: …" derse o kutunun metni kısaltılır.
- Tarz: beyaz zemin, siyah kalem çizgisi, yalnız sarı + mavi vurgu, karakter yok.
  Metin 4. sınıf dilinde, kısa (kutu başına 1–2 cümle + örnekler). İçerik bilgisi doğrulanır; kazanım kodu sayfaya
  yazılmaz (gerekirse "doğrulanmalı").
- Basılan PNG Claude tarafından açılıp (Read) kontrol edilir; öğretmene PNG + PDF gösterilir.
