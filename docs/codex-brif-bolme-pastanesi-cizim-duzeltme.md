# Codex brifi — Pastanede Paylaştırma: iki görsel düzeltme (2026-12-23)

Önceki iş (`docs/codex-brif-bolme-pastanesi-cizim.md`) **kabul edildi**. 12 soru, onluk tepsi mantığı, telefon
yerleşimi ve usta figürü iyi oldu; bunlara dokunma. Yalnız aşağıdaki iki kusur düzeltilecek.

Dosya: `tools/sahne/mat-bolme-pastanesi.js` → `node tools/sahne-yap.mjs tools/sahne/mat-bolme-pastanesi.js`

## 1. Tabaklar mavi; pastaneye ait değil

Önceki brifte "tabaklara renk geçişi ver, `suRenk` ya da uygun bir geçiş" yazmıştım. `suRenk` seçilmiş ve tabaklar
parlak mavi olmuş — sıcak bej bir fırının ortasında buz mavisi altı oval duruyor. Yanlış yönlendirme bendeydi,
şimdi düzeltiyorum:

- Tabaklar **krem / porselen beyazı** olsun. Hafif bir açıktan koyuya geçiş ve ince gri-kahve kenar çizgisi yeter;
  düz beyaz da olmasın, mavi de. Sahnenin sıcak bej-kahve paletinden çıkmasın.
- **Boyut orantısı bozuk:** bugün bir tabak, 10 kurabiyelik onluk tepsiden daha iri. Tabak, üstüne konacak
  kurabiyeleri alacak kadar olsun ama tepsiden büyük görünmesin. Göz, tepsi ile tabağı aynı dünyadan iki nesne
  olarak görsün.
- Tabağın altındaki gölge kalsın (çizim kuralı 2).

## 2. Masaüstünde cevap şıkları ekranın altında kalıyor

Sahne 320'den 510 birime yükselince şıklar görünür alanın dışına çıktı; çocuk cevap vermek için **aşağı kaydırmak
zorunda.** Önceki sürümde sahne ve şıklar birlikte görünüyordu. Sınıfta akıllı tahtada bu can sıkıcı.

- 1200 × 900 piksellik bir masaüstü penceresinde **soru, sahne ve dört şık kaydırmadan birlikte görünsün.**
- Gerekirse sahne yüksekliğini 510'dan düşür, tabak sırasını yukarı al, ölü boşlukları kıs. Genişlik yine en çok
  760 birim.
- Telefon yerleşimine (396 × 652, dikey akış) dokunma; orada kaydırma normal.

## Dokunma

- Soru metinleri, kimlikler (`b1`–`b12`), cevaplar, kazanımlar, soru sayısı (12): hiçbiri değişmez.
- Onluk tepsi / basamak basamak paylaştırma mantığı aynen kalır.
- Usta figürü, tezgâh kutusu ve telefon yerleşimi aynen kalır.
- `tools/sahne-dili.js`, `tools/sahne-dili.css`, `tools/sonuc-defteri.js`, `portal/`, `.github/`,
  `icerik-katalogu.json`: dokunma.
- Etkinlik kimliği `mat-bolme-pastanesi`, dosya adı `Matematik/bolme-pastanesi.html` değişmez.
- Commit ve push yok.

## Teslim

1. Tabakların yeni rengi ve ölçüsü; tepsiye göre oranı.
2. Yeni sahne yüksekliği ve 1200 × 900'de şıkların kaydırmadan göründüğünün kanıtı.
3. Ekran görüntüleri `Baski/Kontrol/BolmePastanesi/` altına: `1200-v2.png` ve `375-v2.png`.
4. `node tools/sonuc-takip-kontrol.mjs` çıktısı.
