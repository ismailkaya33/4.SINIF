# R2c içerik ve kayıt kontrolü — 4 Aralık 2026

Üç etkinlik: Dil Muhafızları 20; Yazım Laboratuvarı 16; Harf–Hece 64 (45 hece, 8 beşli sözlük sıralaması, 11 kelimenin harf ayrımı).

## İçerik düzeltmeleri

- Harf–Hece: [TDK hece kuralları](https://tdk.gov.tr/icerik/yazim-kurallari/hece-yapisi-ve-satir-sonunda-kelimelerin-bolunmesi/) doğrultusunda `SÜR-PRİZ` → `SÜRP-RİZ`; üç ünsüz kuralı uygulanarak `E-LEK-TRİK` → `E-LEKT-RİK`. Mevcut `KONT-ROL` ve `SANT-RAL` TDK örnekleriyle uyumludur, korundu. Bütün 45 anahtar, yazılı cevap dizisinden bağımsız ünlü/ünsüz sınır hesabıyla karşılaştırıldı. Tek sözcük gibi sunulan `YERKABUĞU` yerine `KAPLUMBAĞA` kullanıldı; sayı değişmedi.
- Dil Muhafızları: bir cümlede birden fazla yabancı kökenli sözcük varken yalnız birini doğru sayma sorunu, yönergede aranan anlamı (sunucu/tasarım/gerilim) belirterek giderildi. Diğer sözcükler Türkçe kökenlidir diye yanlış açıklama yapılmaz. Yanlış geri bildirimi çözümü açıklamayan genel ipucuna çevrildi; doğru cevaptan sonra ikinci şans kaydı korunur. Eşleştirmede yanlış denemenin ilk doğru puanını koruması ve aynı çifti yeniden sayma ihtimali düzeltildi. `kuşak` ile aynı bağlamda doğru olabilen `nesil` çeldiricisi değiştirildi. “Tamam vermek” yerine “tamam demek” cümlesi kuruldu.
- Yazım Laboratuvarı: `___roşür` boşluğu seçenekle tamamlanınca oluşan tekrar giderildi. Eğik çizgi sorusunun bağlamı tek yanıtlı bir kesir gösterimine çevrildi. Cümle kurma görevi tırnak ve yüklemiyle tamamlandı; beş parça birlikte kontrol edilir.

## Kayıt davranışı

Sabit kimlikler, cevap kilitleri, yeniden açılışta ilk cevaplanmayan görev ve her zaman görünen erken bitirme bulunur. Tam ekran bekleme uyarısı yoktur. Hece sorusunda çözüm gösterildiği için ilk yanlış kesinleşir; sıralama, harf ayrımı ve diğer iki etkinlikte çözüm açıklanmadan ikinci şans korunur. “Geç” ve Harf–Hece'deki cevaplanmamış görevden “Yeni Kelime” ile ayrılma yanlış kaydedilir. Çok parçalı görevler bir soru sayılır; yarım kalan görevdeki tek tek kartlar ayrı sonuç satırı değildir.

Harf–Hece'de rastgele tekrar eden sonsuz tur yerine aynı 64 görev kullanılır; yalnız gösterim sırası değişir. Görev kimliği sözcükten veya sıralama grubunun içeriğinden hesaplanır. Yerel sıralama kaynak grubu değiştirilmez. Puan yalnız kesin doğru görevlere göre hesaplanır; bir soruyu tekrar kontrol etmek puan kazandırmaz.

Tarayıcı testleri cevap anahtarından tüm soruları çözer; bu, üç etkinliğin kapsamlı ve bağımsız dil/kazanım denetimi değildir. Hece sınır testi ve yanlış eşleştirme/sürükleme senaryoları ayrıca uygulanır. Gerçek öğrenci girişi ve Google tablosu sonucu T17'de öğretmen denemesini bekler.
