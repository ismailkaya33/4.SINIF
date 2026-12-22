# Sahneli etkinlik — ortak iskelet (öğretmen kararı, 2026-12-22)

Soru kutusu düzeni (`tools/etkinlik-yap.mjs`) duruyor; **sahne dili** onun yanında ikinci bir yol. Fark şu:
soru kutusu *soru sorar*, sahne *olayı gösterir*. Cevap hareketin içinde saklıdır — çocuk doğruyu, "doğru" yazısını
okumadan önce gözüyle görür.

Üretim:

```
node tools/sahne-yap.mjs tools/sahne/<ad>.js [--cikti <yol.html>]
```

Tek dosya, internetsiz HTML çıkar. İçine gömülenler: cevap defteri (`tools/sonuc-defteri.js`), sahne dili
(`tools/sahne-dili.css`, `tools/sahne-dili.js`) ve senin görev dosyan. Boyut ~35 KB; resim gömülürse büyür, dosyalar
flash bellekle taşındığı için sakıncası yok.

## Görev dosyası

`tools/sahne/<ad>.js` tarayıcı JS'idir. İlk iki satır yönergedir:

```js
// @hedef Matematik/bolme-pastanesi.html
// @ad Pastanede paylaştırma
// @id mat-bolme-pastanesi
```

`@id` portal takip listesindeki kimliktir; denetim araçları HTML'de `ACTIVITY_ID` olarak bulur. Bir kez yazılır,
sonra değişmez (değişirse öğrencilerin tamamlama kayıtları kopar).

Gövdesi `Sahne.baslat({...})` çağırır:

| Alan | Anlamı |
|---|---|
| `id` | Portal takip listesindeki kimlikle **aynı**, sonradan değişmez |
| `ad`, `ders`, `giris` | Başlık ve açılış cümlesi |
| `tur` | `etkinlik` (ikinci deneme hakkı var) ya da `degerlendirme` (ilk cevap kesin) |
| `gorevler` | `[{ id:'b1', soru, ozet, kazanim, kur(s){...} }]` — `id`'ler sabit (b1, b2…) |

`ozet` öğretmen raporunda görünür. Kazanım kodundan emin değilsen yazma, "doğrulanmalı" notu düş.

## Sahne bağlamı `s` — `kur(s)` içinde kullanılır

| Çağrı | Ne yapar |
|---|---|
| `s.ciz(icerik, en, boy)` | Sahne SVG'sini kurar; `Ciz.tanimlar()` kendiliğinden eklenir |
| `s.el(secici)` / `s.eller(secici)` | Sahnedeki öğeyi / öğeleri bulur |
| `s.secenekler([{yazi, dogru, tik}])` | Cevap şıkları. `tik(s)` verilirse **önce hareket oynar**, cevap sonra kaydedilir |
| `s.dugmeler([{yazi, tik, ikincil}])` | Oyun düğmeleri (Isıt, Paylaştır…) |
| `s.anlat(metin, hataMi)` | Alttaki açıklama satırı. Yanlışta sen açıkladıysan motor "Olmadı" demez |
| `s.cevapla(dogruMu, yanit)` | Cevabı bildirir (şık kullanmıyorsan) |
| `s.bekle(ms)` | `await` ile hareket beklemek için |
| `s.kutla()` | Konfeti |

Canlar, ilerleme şeridi, görev sayacı, "Devam", karne, kilitleme ve **sonuç kuralı** motorun işi:
her görev `4d:answer` ile kaydedilir, sonda tek `4d:activity-finished` gider, `#alistirma` ile açılınca hiçbir şey
portala gitmez. Bunlara dokunma.

## Çizim kuralları (görsel dilin kendisi)

`Ciz` yardımcıları her sahnede hazırdır:

| Çağrı | Ne için |
|---|---|
| `Ciz.kalem(icerik)` | **Durağan** çizim. Kalem titremesi uygular; çizgiler elle çizilmiş gibi kıvrılır |
| `Ciz.hareketli(icerik)` | **Hareket eden** çizim. Filtresiz — yoksa her karede yeniden hesaplanır, tahtada takılır |
| `Ciz.golge(cx, cy, rx)` | Nesnenin altına yumuşak gölge. Her duran nesne gölgesini alır, yoksa havada asılı durur |
| `Ciz.kart(x, y, en, boy)` | Elle çizilmiş etiket kartı |
| `Ciz.yazi(x, y, metin, boyut)` | Sahne içi yazı (el yazısı yüzü) |

Hazır renk geçişleri: `ahsapRenk` (kurabiye, tahta), `yaprakRenk` (ağaç), `catiRenk` (bina), `suRenk` (su, cam),
`alevRenk` (ateş). Renkler: `Ciz.KAHVE` çizgi, `Ciz.TEN` ten, `Ciz.BEYAZ` nesne beyazı, `Ciz.YESIL` doğru,
`Ciz.KIRMIZI` uyarı.

Beş kural:

1. **Dış hat kalın, ayrıntı ince.** Dış çizgi 4–4,2; iç ayrıntı 2,4–2,8; tarama/gölge 1,6–2.
2. **Her duran nesnenin gölgesi olur.**
3. **Düz beyaz yerine renk geçişi** — tek renk dolgu cansız durur.
4. **Hareket eden şeye filtre uygulanmaz.** Kurabiye, tanecik, alev, pusula iğnesi, çizilen ok: hepsi `hareketli`.
5. **Cevap hareketin içinde olsun.** Çocuk bir sayı seçer, sahne o sayıyı uygular, sonucu kendi görür.
   Yanlışsa ne olduğu görünür (kurabiye artar/yetmez), sadece "yanlış" denmez.

## Tahta ölçüsü

Yazı boyutları `clamp()` ile ayarlıdır; 75" tahtada arka sıradan okunur. Sahne SVG'sini **en çok 760 birim geniş**
tut, `height:auto` ile küçülür. Tek bir sahnede 10'dan fazla ayrı nesne olmasın.

## Üretimden sonra

```
node tools/sonuc-takip-kontrol.mjs
node tools/etkinlik-yayina-hazirla.mjs <yol> --soru N --kazanim "..."
```

Sonra `pedagojik-denetci` denetimi, sonra öğretmene gösterme. Örnek: `mat-bolme-pastanesi.js` (iki görev, ikincisi
bilerek iki adımlı). Önizleme: `Baski/ornekler/sahne-onizleme.html`.
