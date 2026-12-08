# Codex düzeltme turu — 13. hafta + Hava Gözlem (2026-12-08)

Kaynak: pedagojik denetçi + Claude araç denetimi. Kurallar önceki briflerdeki gibi (`docs/codex-brif-hafta13.md`,
`docs/codex-brif-hava-gozlem.md`). HTML'ler `tools/hafta13-uret.mjs` ile üretildiyse **kaynağı düzelt, yeniden üret**; soru
kimlikleri, doğru cevaplar (aşağıda değişen hariç), madde sayıları ve sonuç kodu **değişmez**. Dokunma: `portal/`, `.github/`,
`icerik-katalogu.json`, `bu-hafta.json`, `tools/etkinlik-sayfasi-yap.mjs`, `tools/tahta-sunum-yap.mjs`. Commit/push yok.

## Karar: bir günde birden çok hava olayı olabilir (pano ile aynı)
1. Defter notu `tools/sketchnote/notlar/sos-hava-olaylari.js`: "her günün baskın durumunu tek kategoriye yazıyoruz" kuralını kaldır →
   "Bir günde birden çok olay varsa her olay için ayrı simge kullanırız; simge sayısı gün sayısından fazla olabilir." Örnekte
   "Toplam 8 gün" → "Toplam 8 gözlem". "güneşlenme" → "güneşli hava"; "baskın" kelimesini kullanma. PNG/PDF'i yeniden üret.
2. `Sosyal/havagozlem.html` `toplam-kayit`: bu karara uyumla (soruyu "kaç simge / kaç gözlem" diye sor ya da örnekte her güne tek olay olsun).

## ÖNEMLİ
3. `Matematik/carpmaproblemleri.html` `uc-islem`: çözüm metni → "1 250 × 8 − 1 680 + 430 = 8 750".
4. Aynı dosya `ters-kutu`: soru → "9 kutunun her birinde 132 boncuk vardı. Sonra bir miktar boncuk daha eklendi. Toplam 1 368 oldu. Kaç boncuk eklendi?" (cevabı kodla yeniden hesapla: 1 368 − 1 188 = 180).
5. `Insanhaklari/birlikteyasam.html`: (a) 12 soruda doğru şık hep en uzun ve ";" ile gerekçeli → çeldiricileri makul ve doğru şıkla
   **eşit uzunlukta** yaz, saçma şık bırakma; (b) en az 5 soruda hakkın adı açık geçsin (ifade, eğitim, oy, katılım, eşitlik…), örn.
   `sandik`, `gizli-oy`, `az-gorus`; (c) dil: "kapsayıcı, ölçüt, yönerge, ayrıcalık, gönüllü iş birliği" yerine 10 yaş kelimesi;
   "azınlık" yerine "az oy alanlar"; (d) yansıtma bölümü karneyi siliyorsa "Sonucun öğretmenine gönderildi" yazısı görünür kalsın.
6. `Trafik/gecisustunlugu.html` `hata-yaya` ve `kavsak-ic`: kavşak resmi soruyla uyuşmuyor → `kavsak:false` (ya da soruya uygun çizim).
7. `tools/etkinlik-sayfasi/sos-hava-gozlem.mjs` `sifre` 2. soru: "Hafta 7 gündür." çeldiricisi gerçekte doğru → açıkça yanlış bir
   seçenek ("Bu grafikte 7 gün gözlenmiştir." gibi). Şifre harf eşlemesini yeniden doğrula.
8. Aynı kâğıt: `kimliksiz:true` kaldır — 2026-12-05 kararı gereği 1. sayfada "Ad Soyad / No" alanı olmalı (pano kimliksiz kalabilir).

## KÜÇÜK (yapılabiliyorsa)
9. Dört etkinlikte ipucu her soruda aynı → soru türüne göre kısa, cevabı ele vermeyen ipucu (matematikte "gelen eklenir, giden çıkarılır" işlemi söylemesin).
10. `havagozlem` birim 1 olan sorularda "olcegi-karistirma" çeldiricisi → komşu satırın değeri. Trafik `polis` sorusunu "mavi-beyaz devriye aracı"na bağla; `korna` → "Buradan ne sonuç çıkarılır?"; "yol açma manevrası", "gözetmeli" sadeleşsin.
11. Kâğıt "Grafik dedektifi" "Toplam kaç gün olur?" → hangisi sorulduğunu netleştir (düzeltilmiş grafikte).

## Teslim
Değişen dosyalar, her maddenin yapıldığı yer; `node tools/hafta13-test.cjs`, `node tools/hafta13-ek-test.cjs`,
`node tools/etkinlik-sayfasi-yap.mjs tools/etkinlik-sayfasi/sos-hava-gozlem.mjs`, `node tools/sos-hava-gozlem-denetle.mjs`,
`node tools/tahta-sunum-yap.mjs tools/etkinlik-sayfasi/sos-hava-gozlem.mjs` sonuçları; dosya boyutları < 500 KB.
