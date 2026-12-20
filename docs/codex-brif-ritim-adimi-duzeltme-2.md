# Codex brifi — Ritim Adımı 2. düzeltme (2026-12-20, pedagojik denetimden)

`Atolye/ritimadimi.html`'de yalnız aşağıdakileri düzelt. Kurallar ilk brifteki gibi: commit/push yok, katalog ve
`portal/` klasörüne dokunma.

## Hatalar
1. **Bestecide ta-a uyarısı yanlış çıkıyor.** Bir yer iki türlü sus olabiliyor: öğrencinin koyduğu sus ya da hiç
   dokunulmamış boş yer. Ekranda ikisi de aynı "sus" kutusu olarak görünüyor. Kod ise yalnız boş yere ta-a koyduruyor.
   - Sonraki yer sus ise (`k:'rest'`) ta-a onun da üstüne yazılabilsin.
   - Uyarı yalnız iki durumda çıksın: ölçünün son vuruşundaysa ya da sonraki yerde ses taşıyan bir simge varsa. Uyarı
     metni de buna göre olsun: "ta-a 2 vuruş sürer; aynı ölçüde yanında yer olmalı."
2. **Boşluk/Enter bir basışta iki kez sayılabiliyor.** Bir tuşa basınca sayfanın tuş olayı `tap()`'i çağırıyor.
   Odaktaki düğmenin klavye "click"i de aynı basışı ikinci kez sayabiliyor ya da yankıyı yeniden başlatabiliyor.
   Yankı ve ayar sürerken klavye basışı yalnız bir kez `tap()` saysın; odaktaki düğmenin click'i o sırada yok
   sayılsın. Teste ekle: odak "Dinle ve başla" ya da "VUR" üzerindeyken Boşluk ile 4 doğru vuruş yap. 4 yeşil çıkmalı,
   yankı yeniden başlamamalı.

## Küçük iyileştirmeler
3. Söz ritmine ta-a örnekleri ekle: uzatılarak söylenen iki tek heceli sözcük, "ça-ay" ve "su-u". Her biri iki vuruş
   sürsün.
4. Tahta Modunda her kutuda simgenin altında beden hareketi de küçük yazıyla görünsün (`types[k].move`).
5. Dil düzeltmeleri:
   - "4 kez metronomla birlikte vur" yerine "Sonra 4 kez, duyduğun tıklarla birlikte vur" yaz.
   - Bestecide "Bir hece seç" yerine "Bir simge seç" yaz.
   - "Ses taşıyan her simgenin" yerine "sus dışındaki her simgenin" yaz.
6. 5. basamak tempoyu 110'a çıkardığında durum satırına "Tempo hızlandı: 110" yaz.
7. Dedektifte yanlış cevap mesajı şöyle olsun: "Doğru seçenek: B. Hepsini yeniden dinleyip karşılaştırabilirsin."
   Seçenekleri dinleme düğmeleri cevaptan sonra da çalışsın.
8. Ses kapalıyken Dedektif oynanabilsin. "Dinle" düğmesi kalıbı görsel olarak oynatsın: vuruşlar sırayla yansın,
   ışıklar yansın. "Ses kapalı: ışıkları izle" yazsın.

## Deneme
- `node tools/ritim-adimi-test.cjs` yine geçmeli. 1. ve 2. maddenin testleri de eklenmiş olmalı.
- Önizlemeleri yenile.
- `docs/ritim-adimi-rapor.md` dosyasına "Düzeltme 2" notu ekle.
