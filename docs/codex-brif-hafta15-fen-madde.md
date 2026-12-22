# Codex brifi — 15. hafta Fen: Maddeyi Niteleyen Özellikler (2026-12-22)

İki iş: **A) basılı etkinlik kâğıdı + tahta sürümü**, **B) portal etkinliği**. Defter notu ayrı çiziliyor, ona dokunma.
Kazanım: **F.4.4.1.1. Beş duyu organını kullanarak maddeyi niteleyen temel özellikleri açıklar.** Başka kod yazma.
Kaynak kitap sırası: Fen Avcı 43–46 (yalnız konu sırası; kitaptan soru ya da metin alma).

## Dokunma
`portal/`, `.github/`, `icerik-katalogu.json`, `defter-notlari.json`, `tools/*.mjs`, `tools/*.js` (araçların kendisi; şu anda
başka bir Codex işi `tools/soru-kutusu.js` ve `tools/etkinlik/mat-zihinden-bolme-tahmin.mjs` üzerinde çalışıyor),
`IYILESTIRME-LISTESI.md`, `Baski/Haftalik/`. Commit/push yok. Yalnız aşağıda adı geçen dosyaları yaz.

## Konu kapsamı (ikisi için de)
- Duyularla: renk, parlaklık/matlık, koku, tat, ses; sert–yumuşak, esnek–esnek olmayan, pürüzlü–pürüzsüz, saydamlık (ışığı geçirme).
- Deneyle: suda yüzme–batma, suyu emme–emmeme, mıknatısla çekilme–çekilmeme.
- **Kapsam dışı:** kütle, hacim, terazi, dereceli kap (F.4.4.2), katı–sıvı–gaz, ısı, yoğunluk sözcüğü, kaldırma kuvveti.
- Doğruluk kuralları:
  - Yüzme–batma için yalnız kesin örnekler: tahta kaşık, mantar tıpa, boş kapalı plastik şişe yüzer; taş, demir çivi, cam bilye,
    madenî anahtar batar. "Ağır olan batar, hafif olan yüzer" bir **yanılgıdır**; çeldirici olarak kullan, açıklamada düzelt.
  - "Mıknatıs bütün metalleri çeker" bir **yanılgıdır**: alüminyum folyo ve bakır tel çekilmez, demir çekilir. Madeni para KULLANMA.
  - Esnek = kuvvet kalkınca eski hâline döner (paket lastiği, sünger, yay). Oyun hamuru yumuşaktır ama esnek değildir.
  - Tat: bilinmeyen maddenin tadına bakılmaz, doğrudan burna yaklaştırılıp koklanmaz (elle yelpazelenir).
- Mevcut `Fen/maddeatolyesi.html` ve `Fen/miknatislaboratuvari.html` sorularını tekrar etme.
- Sorular kolay olmasın: birden çok özelliği birlikte düşünme, hata bulma, gerekçe, "bu iş için hangi madde ve neden".
- 10 yaş dili, kısa cümle. Okul, öğretmen ve gerçek öğrenci adı yok.

## A) Kâğıt + tahta
- Konu dosyası `tools/etkinlik-sayfasi/fen-maddenin-ozellikleri.mjs`; biçim `tools/etkinlik-sayfasi/OKU-BENI.md`, örnek
  `tools/etkinlik-sayfasi/fen-miknatislar.mjs` ve `sos-afet-hazirlik.mjs`.
  `ders: 'Fen Bilimleri'`, `konu: 'Maddenin Özellikleri'`, `baslik: 'Maddeyi Niteleyen Özellikler'`.
- 2 sayfa A4, iki sütun, doluluk %85–100, `TAŞMA` yok; ayrı cevap anahtarı araçtan çıkar.
- İçerik: kelime havuzlu `bosluk`; `siniflandir` (en az iki tane: yüzer/batar ve emer/emmez gibi); 5 maddeyi 4 özelliğe göre
  dolduran `tablo`; `dy` (yanlışların çoğu yukarıdaki yanılgılardan); kısa özgün deney metni + çıkarım soruları (`metin` + `yaz`);
  "Hangi maddeyi seçerdin, neden?" (yağmurluk, bulaşık süngeri, pencere, top) ; en az 3 hata bulma/gerekçe sorusu;
  bir görsel soru türü (`labirent`, `sifre` ya da `resim`).
- Resim: 1–2 tane siyah-beyaz çizgi resim PNG'yi sen çiz (gri dolgu ve yazı yok): su dolu kapta yüzen ve batan nesneler; mıknatıs,
  sünger, zımpara, paket lastiği. Yer: `Baski/_Kaynaklar/Fen Bilimleri/Maddenin Özellikleri/resim/<ad>.png`; blokta `gorsel:`
  yolunu `fen-miknatislar.mjs`'teki güncel yol biçimiyle yaz. **SVG sahne çizme.**
- Çalıştır: `node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/fen-maddenin-ozellikleri.mjs`, sonra
  `node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/fen-maddenin-ozellikleri.mjs` (✓ görülmeli).

## B) Portal etkinliği
- Veri dosyası `tools/etkinlik/fen-madde-ozellikleri.mjs` → `id:'fen-madde-ozellikleri'`, `ders:'Fen'`, `dersAd:'Fen Bilimleri'`,
  `hedef:'Fen/maddeozellikleri.html'`, ad: "Madde Dedektifleri: Özellikleri Keşfet". HTML'i elle yazma:
  `node tools/etkinlik-yap.mjs tools/etkinlik/fen-madde-ozellikleri.mjs`. Biçim `tools/etkinlik/OKU-BENI.md`.
- 16 soru, 4 istasyon × 4; kimlikler `b1`…`b16`; en az 6 farklı soru türü; en çok 5 `secmeli`. Her soruda `kazanim:'F.4.4.1.1'`,
  `ozet`, farklı `ipucu` (cevabı ele vermez), öğretmen gibi konuşan `aciklama`.
- **Konu oyunun kuralıdır** (`docs/arastirma/etkinlik-ilgi-arastirma-sonuc.md`): uzun hikâye ve süs hareketi yok. Dert: karışan
  malzeme deposunda etiketleri kaybolan maddeleri özelliklerinden bulmak. Kahramanlar Ada ve Umut, birer cümle.
- İstasyonlar: "Duyu Masası" (eşleştir/grupla) → "Su Kabı" (yüzer–batar, emer–emmez; önce tahmin, resimde işaretle) →
  "Mıknatıs Tezgâhı ve Yanılgılar" (doğru–yanlış, hatalı deney notunu bul) → "Doğru Madde, Doğru İş" (özellik ipuçlarından
  maddeyi bul, işe uygun maddeyi seç, deney adımlarını sırala).
- Çeldiriciler gerçek yanılgı, doğru şıkla benzer uzunlukta. Tek doğru cevap kesin olsun; iki yere de konabilecek kart kullanma.
- Resimler veri dosyasında sade satır içi SVG (nesne düzeyinde; sahne değil). Dosya < 500 KB, dış bağlantı yok.

## Teslim
Son mesajında: üretilen dosyalar, araç çıktıları (doluluk, ✓), portal etkinliğinin 16 soruluk cevap tablosu, emin olmadığın bilgi.
Edge headless ile etkinliğin başlık, soru ve bitiş ekranı ile kâğıdın iki sayfasının PNG'si: `Baski/Kontrol/hafta15-fen/`.
