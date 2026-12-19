# Codex brifi — R4c: kalan 6 eski etkinliğe sonuç kodu + cevap defteri (2026-12-19)

Amaç (öğretmenin kuralı): "öğrenci yaptıysa öğretmen panelinde görünür". Bu 6 etkinlik bugün yalnız "bitirdim" bildirimi
veriyor; soru soru kayıt yok. R1–R4b dalgalarında yaptığın dönüşümün aynısı (`docs/CODEX-DEVIR-2026-12-03.md`, R1a bölümü ve
R3 notları; protokol `MIMARI.md` → "Cevap defteri"; gömülü kaynak `tools/sonuc-defteri.js`).

| Dosya | Verilecek etkinlik kimliği |
|---|---|
| `Sosyal/kurtulus.html` | `sos-kurtulus` |
| `Sosyal/millikultur.html` | `sos-milli-kultur` |
| `Sosyal/millimucadele.html` | `sos-milli-mucadele` |
| `Insanhaklari/cocukveyetiskinfarklar.html` | `insan-hak-cocuk-yetiskin` |
| `Insanhaklari/hakozgurluksorumluluk.html` | `insan-hak-ozgurluk-sorumluluk` |
| `Trafik/temelkavramlar.html` | `trafik-temel-kavramlar` |

## Değişmez kurallar
- **Dosya adı değişmez** (yol = kimlik; tamamlama kayıtları kopar). İçerik, soru metni, görünüş değişmez; yalnız sonuç kodu eklenir.
  Gördüğün bir içerik hatasını düzeltme, teslimde yaz.
- `Sosyal/kurtulus.html` ~12 MB (gömülü resimler): **resimlere dokunma**, küçültme yapma (öğretmen kararı). Yalnız betiği düzenle;
  dosyayı bir bütün olarak yeniden yazarken base64 resimleri bozmadığını boyut ve sağlama (hash) karşılaştırmasıyla göster.
- Dokunma: `portal/`, `.github/`, `icerik-katalogu.json`. Commit/push yok. Takip listesine kaydı Claude yapar.
- Soru kimlikleri sabit (karıştırma ve rastgele seçimle değişmez); her soru bitince tek `4d:answer`, onay gelene kadar 5 sn'de
  bir yeniden; `4d:saved-answers` gelince kayıtlı sorular kilitli ve cevaplı görünür, puana yeniden eklenmez.
- Sonda tek `4d:activity-finished` (`activityId` yukarıdaki kimlik). "Bitir / karnemi gör" düğmesi her zaman görünür; yarıda
  bitirince cevaplanmayan sorular boş kalır. Geçilen soru yanlış sayılır.
- Portal dışında (kodsuz) açılınca etkinlik bugünkü gibi çalışır, kilit yok, mesaj gitmez.
- Rastgele soru üreten bölüm varsa R1a'daki gibi sabit havuza çevir ve teslimde söyle.

## Teslim (Claude denetler)
1. Her dosya: soru sayısı (ilk kez sorulan), soru kimliği kuralı, değişen satır aralığı, dosya boyutu önce/sonra.
2. `tools/r4c-cevap-tarifi.mjs` (R1a tarifi gibi): portal içinde 2 cevap → yeniden aç → 1 cevap daha → yeniden aç; kodsuz açılış.
3. Senin çalıştırdığın: `node tools/sonuc-takip-kontrol.mjs --hepsi` (bu 6 dosya "SONUÇ KODU YOK" olmamalı; "takip listesinde
   yok" demeleri beklenir), `node tools/cevap-defteri-testi.mjs --tarif tools/r4c-cevap-tarifi.mjs` sonucu.
4. Ekran görüntüleri `Baski/Kontrol/R4c/` altında (git dışı).
