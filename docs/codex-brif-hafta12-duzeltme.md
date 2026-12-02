# Codex düzeltme turu — 12. hafta etkinlikleri (2026-12-02)

Pedagojik denetim bulguları. Kurallar: soru kimlikleri (madde id) DEĞİŞMEZ, OYUN.id DEĞİŞMEZ, madde sayısı aynı kalır
(Sosyal 20, İnsan Hakları 16, Matematik 20). Motor/sonuç kodu değişmez. Commit/push yok. `tools/hafta12-uret.mjs` ile
üretiyorsan oradan düzelt ve yeniden üret. Bitince `python -I .claude/skills/4d-icerik-uret/scripts/html_kontrol.py` (3 dosya)
ve `node tools/hafta12-test.cjs` (varsa) çalıştır.

## Sosyal/dogalbeseri.html
1. **İpucu sızıntısı:** soru/kart metninde cevabı veren ifadeleri kaldır: "kendiliğinden oluşmuş", "yapılmış", "insanların
   ekip suladığı", "dikilmiş", "yapılan", "insanlarca kurulmuş" vb. Kartta yalnız adı ya da tarafsız betim kalsın
   (ör. "mısır tarlası", "sera", "asfalt yol", "dağ").
2. Gerekçe sorularında (4–5. kademe) soru cevabı söylemesin ("neden beşerîdir?" yerine "Doğal mı, beşerî mi? Neden?").
   Doğru şık her zaman aynı kalıpla başlamasın; çeldiriciler makul yanılgılar olsun: "çok eski olduğu için doğal",
   "içinde bitki/hayvan olduğu için doğal", "çok büyük olduğu için doğal", "güzel olduğu için doğal" (brif yanılgı etiketleri).
3. 2 seçenekli kartlar sınıflama için kalabilir; ama gerekçe sorularında en az 3 şık.
4. "sınıfla" → "sınıflandır". Bahçe sahnesinin aria-label'ı yanlış (yol sahnesiyle aynı) — kendi betimini yaz.
5. İpuçları soruya özel olsun ("İnsanlar bunu yaptı mı, değiştirdi mi? Diye sor." gibi, ama cevabı söylemeden).

## Insanhaklari/saygiyolu.html
1. Çeldiriciler karikatür gibi belli. Her soruda en az bir **makul ama yanlış** seçenek olsun (iyi niyetli ama başkasının
   hakkını göz ardı eden davranış; ör. "Arkadaşım söz alana kadar beklemeden ona yardım etmek için cevabı ben söylerim").
   Doğru şık her zaman en uzun ve en nazik seçenek olmasın; uzunlukları dengele.
2. "iterek geçerim" → "hızla önüne geçerim".
3. "Eşya kullanmadan izin istemek…" → "Eşyayı kullanmadan önce izin istemek…".
4. Soru köklerinde hak/özgürlük bağını görünür kıl (söz hakkı, kişisel eşya, oyun hakkı, farklı görüşü söyleme özgürlüğü).
5. İpuçları soruya özel.

## Matematik/carpmatahmin.html
1. Ondalık çeldiricileri kaldır ("8,3", "20,9" gibi): 4. sınıfta ondalık yok. Yerine tam sayı çeldirici (ör. 830, 2 090, 8 300).
2. İpuçları soru türüne göre: zihinden çarpmada "Çarpılan sayının sonuna kaç sıfır eklenir?"; ters işlemde "Hangi sayıyı 100 ile
   çarparsan bu sonucu bulursun?"; tahminde "İki basamaklı sayıyı en yakın onluğa yuvarla: birler basamağı 5 ve üstüyse yukarı."
3. Sayı yazımı tek biçim: 1 000, 10 000 (binlik boşluklu); 1000 bitişik yazılmasın.

## Teslim
Değişen dosyalar, her bulgu için ne yaptığın, madde sayıları (değişmedi), test sonucu.
