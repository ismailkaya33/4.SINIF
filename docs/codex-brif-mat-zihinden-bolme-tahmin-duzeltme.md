# Codex düzeltme brifi: Portakal Deposu (2026-12-22)

Önceki iş: `docs/codex-brif-mat-zihinden-bolme-tahmin.md`, teslim `docs/portakal-deposu-teslim.md`. Bu tur yalnız
`tools/etkinlik/mat-zihinden-bolme-tahmin.mjs` ve gerekirse `tools/soru-kutusu.js`'in `tahmin` türü değişir. Soru
kimlikleri (p1–p16) aynı kalır. Hesaplar yine kodla yapılır, cevap tablosu güncellenir.

## Kazanım kapsamı
1. **p5 (grupla):** 12340 ve 56780 kapsam dışında; kazanım yalnız son üç basamağı sıfır olan sayıları kapsar. Yeni soru:
   "Bölünce sonuç kaç basamak küçülür?" kutuları "1 basamak", "2 basamak", "3 basamak" olsun. Kartlar işlem olsun:
   45000 : 10, 45000 : 100, 45000 : 1000, 60000 : 100, 9000 : 1000, 87000 : 10 gibi. Yönerge 1 cümle, açık.
2. **p3 (sor:'boy'):** bölen 46 olduğu için kazanım dışında, "kasanın boyu" da anlaşılmıyor. Çarpma-bölme ilişkisi
   olarak yeniden yaz: "46 kasanın her birine eşit sayıda portakal kondu, toplam 46000 oldu. Her kasada kaç portakal
   var?". Seçenekler 10 / 100 / 1000 olsun (yönerge "kasadaki portakal sayısını seç"). Arayüzde "boy" kelimesi
   hiçbir yerde geçmez; "kasadaki portakal sayısı" yazar.

## Anlaşılırlık
3. **p2:** soru cümlesi soruyla bitsin: "…Kaç kasa gerekir?"
4. **Tahmin soruları (p9, p10, p11, p12, p16):** "yükleme yerine eşit ayrılıyor" yerine "N kamyona eşit
   paylaştırılıyor". Yuvarlama "en yakın yüzlüğe" ya da "en yakın binliğe" diye yazılır, "100'e yuvarla" yazılmaz.
   Bu değişiklik soru metnine ve `tahmin` türündeki adım başlığına uygulanır. p16'nın sonu "…tahmininle gerçek bölüm
   arasındaki farkı yaz." olsun.
5. **p5 yönergesi** ve **p7 açıklamaları:** "iki basamak küçültür" yerine somut örnek ver: "iki sıfır atılır:
   45000 → 450". p7'nin ipucu üçüncü ifadeye de yön göstersin.
6. **p14 açıklaması:** "Son kamyonda da 9 palet vardır." yerine "4 kamyon da tam dolar."

## Çeldirici ve zorluk
7. **`tahmin` türünün yuvarlama adımı:** 2 yerine 3 seçenek olsun: doğru yuvarlama, ters yöne yuvarlama, yanlış
   basamağa yuvarlama. Örnek 936 için 900 / 1000 / 940. Sıralama karışık gelsin.
8. **p11 (4350 : 50):** 4350 tam ortada; "5 ve üstü yukarı" kuralını sınar, kalsın. Açıklamaya kural yazılsın:
   "Onlar basamağı 5 olduğu için yukarı yuvarlanır: 4400." Yanlış yuvarlama seçeneklerinden biri 4300 olsun.
9. **p13 seçenekleri:** gerçekçi yanılgılar olsun, uzunlukları eşit olsun, doğru şık ipucunu tekrar etmesin:
   - "100 yerine 10'a bölmüş."
   - "İşlem doğru, sonuç 720."
   - "Sondaki sıfırların hepsini atmış."
   - "7200'den 100 çıkarmış."
10. **p8 iki adımlı olsun:** "270 kasanın her birinde 100 portakal var. 3000 portakal satıldı. Depoda kaç portakal
    kaldı?" (`kisa` ya da `paketle` + açıklama; cevap kodla).

## Kontrol
Önceki brifteki 5 kontrolün hepsi yeniden ✓ olmalı. Ekran görüntüleri yenilenir. Teslimde yeni cevap tablosu ve
değişen soruların eski/yeni metni verilir. Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`. Commit ya da push yok.
