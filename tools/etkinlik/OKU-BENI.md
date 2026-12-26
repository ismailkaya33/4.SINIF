# Ortak düzende portal etkinliği (öğretmenin kararı, 2026-12-12)

Yeni ders etkinlikleri elle tek HTML olarak yazılmaz. Bu klasöre bir **veri dosyası** yazılır, sayfayı araç kurar:

```
node tools/etkinlik-yap.mjs tools/etkinlik/<ad>.mjs [--cikti <yol>]
```

Araç şunları dosyaya gömer: sonuç defteri (`tools/sonuc-defteri.js`), soru türleri (`tools/soru-kutusu.js`), kareli işlem
motoru (`tools/kareli-islem.js`, kareli soru varsa), Matematik'te işlem alanı, maskot resimleri. İnternetsiz çalışır.
Sonuç kuralı kendiliğinden sağlanır: her soru `4d:answer` ile kaydedilir ve kilitlenir, sonda tek `4d:activity-finished`
gider, `#alistirma` ile açılınca hiçbir şey gönderilmez. Etkinlikte ikinci deneme hakkı vardır; iki yanlışta çözüm
gösterilir ve soru yanlış sayılır. `tur: 'degerlendirme'` ise ilk cevap kesindir.

Tam örnek: `mat-bolme-ornek.mjs` (bütün türler).

## Dosyanın üst alanları

| Alan | Anlamı |
|---|---|
| `id` | Portal takip listesindeki kimlikle **aynı** (değişmez) |
| `ad`, `ders` (`Matematik`, `Turkce`…), `dersAd` | Başlık ve ders rengi |
| `tur` | `etkinlik` (varsayılan) ya da `degerlendirme` |
| `hedef` | Çıktı yolu, ör. `Matematik/bolme-ustalari.html` |
| `giris`, `kapak?` | Açılış ekranındaki cümle ve SVG resim |
| `bolumler` | `[{ ad: '1. İstasyon · …', sorular: [...] }]` (görev yolunda istasyon olur) |

## Her soruda

`id` (b1, b2… **sabit**, sonradan değişmez), `tur`, `soru`, `kazanim` (emin değilsen yazma, "doğrulanmalı" notu düş),
`ozet` (öğretmen raporunda görünür), `ipucu`, `aciklama` (yanlışta ve çözümde gösterilir).

`yonerge` (isteğe bağlı): soru metninin altındaki "nasıl cevaplanır" cümlesi. Yazılmazsa türün hazır cümlesi çıkar.
**`isaretle` sorusu YANLIŞ/eksik olanları istiyorsa bunu yazmak zorunludur:** hazır cümle "Doğru olanların hepsine
dokunarak işaretle." der ve soruyla çelişir (2026-12-25'te üç yayındaki etkinlikte bulundu). Örnek:
`yonerge: 'Hatalı satırların hepsine dokunarak işaretle.'`. `yonerge: false` yazılırsa cümle hiç çıkmaz.

| `tur` | Ek alanlar |
|---|---|
| `secmeli` | `secenekler: [..]`, `dogru: sıra` |
| `grupla` | `gruplar: ['A','B']`, `kartlar: [{ t, g: grupSırası }]` — kartı sepete sürükle |
| `eslestir` | `ciftler: [[sol, sağ]]` — çizgiyle eşleştir |
| `sirala` | `ogeler: [doğru sırayla]` (araç karıştırır) |
| `bosluk` | `metin` (`___` boşluk), `dogru: [sırayla]`, `celdirici?: [..]` — kartı boşluğa sürükle |
| `dogruyanlis` | `ifadeler: [[cümle, true/false, açıklama]]` — kart döner, arkasında açıklama |
| `isaretle` | `ogeler: [{ t, dogru? }]`, `resim?` (SVG), `sutun?` — resimlere dokunarak seç |
| `sayidogrusu` | `min`, `max`, `adim`, `etiket`, `dogru`, `tolerans` |
| `kisa` | `dogru` (sayı ya da metin), `birim?` |
| `paketle` | `toplam`, `kasa` (10/100/1000), `nesne?`, `sor?: 'kasa'\|'toplam'\|'boy'`, `kasaSayisi` (son iki durumda). Tek sayısal cevap; bant doluluk, artan ve boş kasaları gösterir. |
| `tahmin` | `a`, `b`, `yuvarla` (10/100/1000), `tolerans`. Yuvarlama → tahmini bölüm → gerçek bölüm; tek kayıt `yuvarlama\|tahmin\|gerçek`. `farkSor: true` ise öğrenci farkı da yazar; doğruluk koşuluna katılır, kayıt biçimi değişmez. Gerçek bölüm ve yuvarlanmış sayı/bölen tam çıkacak veriler seçilir. |
| `kareli` | `a`, `b` — varsayılan bölme (`a : b`): bölüm ve kalan; `islem: 'carpma'` verilirse çarpım karelere yazılır. Yanlışta adım adım çözüm açılır |

Bir etkinlikte **en az 5 farklı tür** olur; yalnız çoktan seçmeli etkinlik yapılmaz. Resimler SVG olarak veri dosyasına
yazılır (siyah çizgi + az renk). Üretimden sonra: `node tools/sonuc-takip-kontrol.mjs`, sahte portal denemesi
(`Baski/ornekler/yeni-etkinlik/sahte-portal.html` örneği), `pedagojik-denetci` denetimi.
