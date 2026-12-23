# Codex brifi — Deprem Okulu'na sonuç kodu + cevap defteri (2026-12-23)

Amaç (öğretmenin kuralı): "öğrenci yaptıysa öğretmen panelinde görünür". Bu etkinlikte bugün hiç sonuç kodu yok;
puan yalnız ekranda kalıyor. R1–R4c dalgalarında yaptığın dönüşümün aynısı (`docs/CODEX-DEVIR-2026-12-03.md`, R1a bölümü;
protokol `MIMARI.md` → "Cevap defteri"; gömülü kaynak `tools/sonuc-defteri.js`).

| Dosya | Verilecek etkinlik kimliği |
|---|---|
| `Baski/Sosyal Bilgiler/Afetlere Hazırlık/Deprem_Simulasyonu.html` | `sos-deprem-okulu` |

Dosya portalda değil; `Baski` altındaki bu kopyayı düzenle. Claude denetleyip `Sosyal/depremokulu.html` adıyla yayınlar.
Boyut ~1,9 MB (gömülü webp dokular): **resimlere/base64 verilere dokunma**, küçültme yapma. Yalnız betiği düzenle ve
dosya boyutunu önce/sonra karşılaştırarak gömülü verileri bozmadığını göster.

## Etkinliğin bugünkü yapısı (incelendi)
- 5 sekme: oda riskleri, korunma provası, sarsıntı sonrası, çanta + aile planı, **bilgi testi**.
- Bilgi testi `tab===5`; sorular ~2203. satırdaki `quiz` dizisinde **sabit sırada 10 soru**
  (`during[0], during[1], during[3], cases[3][1][0], cases[5][1][0], after[1], after[2], after[4], trapped[1]`
  ve son sıradaki "Çantayı kontrol et" sorusu).
- Her soru iki seçenekli: `q[2]` doğru, `q[3]` yanlış; `order` değişkeni **butonların ekrandaki yerini** karıştırır,
  soru sırasını değiştirmez. `cmd==='yes'` doğru, `cmd==='no'` yanlış; `missed` bayrağı ilk denemeyi tutar.
- Bitişte `score + ' / 10 doğru'` ekranı (~2273. satır). Bu ekran kalsın, görünüşü değişmesin.

## Yapılacak
Yalnız **bilgi testinin 10 sorusu** cevap defterine kaydedilsin. Soru kimlikleri sabit ve sırayla
`dep-q01` … `dep-q10` olsun (dizideki sıra; rastgele buton sırası kimliği değiştirmez).
Diğer dört sekmedeki adımlar (risk bulma, çanta, aile planı) kaydedilmez; onlar alıştırma olarak kalır.

## Değişmez kurallar
- **Dosya adı değişmez**, içerik, soru metni, görünüş değişmez; yalnız sonuç kodu eklenir.
  Gördüğün bir içerik hatasını düzeltme, teslimde yaz.
- Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`, `Sosyal/`. Commit/push yok. Takip listesine kaydı Claude yapar.
- Her soru bitince tek `4d:answer`, onay gelene kadar 5 sn'de bir yeniden; `4d:saved-answers` gelince kayıtlı sorular
  kilitli ve cevaplı görünür, puana yeniden eklenmez. `firstTry` yalnız `missed` olmadan verilen doğru cevapta true.
- Sonda tek `4d:activity-finished` (`activityId: 'sos-deprem-okulu'`). "Bitir / karnemi gör" düğmesi her zaman görünür;
  öğrenci teste hiç girmeden bitirirse 10 soru boş sayılır. Geçilen soru yanlış sayılır.
- Portal dışında (kodsuz) açılınca etkinlik bugünkü gibi çalışır: kilit yok, mesaj gitmez, "Baştan" çalışır.
- Etkinlik sayfasında okul, öğretmen veya öğrenci adı geçmez.

## Teslim (Claude denetler)
1. Soru sayısı (10), kimlik kuralı, değişen satır aralığı, dosya boyutu önce/sonra.
2. `tools/deprem-cevap-tarifi.mjs` (R1a tarifi gibi): portal içinde 2 cevap → yeniden aç → 1 cevap daha → yeniden aç;
   bir de kodsuz açılış.
3. Senin çalıştırdığın: `node tools/cevap-defteri-testi.mjs --tarif tools/deprem-cevap-tarifi.mjs` sonucu.
4. Ekran görüntüleri `Baski/Kontrol/DepremOkulu/` altında (git dışı).
