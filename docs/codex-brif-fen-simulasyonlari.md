# Codex brifi — Üç Fen simülasyonu portala hazırlanıyor (2027-01-01)

Yalnız şu üç kopyayı düzenle (asılları Baski'nin başka klasörlerinde, onlara dokunma):
| Dosya (`Baski/Fen Bilimleri/Portal/`) | activityId | Soru kimlikleri |
|---|---|---|
| `maddehalleri3d.html` | `fen-madde-halleri-3d` | `hal-q01`…`hal-q10` |
| `maddeozellikleri3d.html` | `fen-madde-ozellikleri-3d` | `ozl-q01`…`ozl-q10` |
| `karisimayirma3d.html` | `fen-karisim-ayirma-3d` | `ayr-q01`…`ayr-q10` |

Kimlik, `C.QUIZ` dizisindeki sıraya bağlı değil, sorunun kendisine yazılı sabit alandır (`rid`).
Dosyalarda çok uzun gömülü satırlar var (three.js, base64): onlara dokunma, bütün dosyayı ekrana basma.
Başka dosyaya dokunma, commit/push yok. Başka hiçbir içerik ve 3B deney davranışı değişmez.

## A. Üçünde ortak
1. **Cevap defteri:** `tools/sonuc-defteri.js` aynen gömülür; örnek uygulama `Sosyal/depremokulu.html` (2180–2510. satırlar).
   Protokol `MIMARI.md` "Cevap defteri". Yalnız "Bul Bakalım" soruları kaydedilir.
   - Her soru sonuçlanınca bir `save(rid, correct, firstTry, seçeneğin Türkçe metni)`.
   - Kayıtlı sorular yeniden açılınca cevaplı/kilitli sayılır, atlanır, puana iki kez eklenmez.
   - "Bitir / karnemi gör" her modda (Keşfet, Tur, Bul Bakalım) görünür, yarıda da çalışır; tek `4d:activity-finished`.
     Hiç soru çözülmeden basılırsa da sonuç ekranı açılır. Yarım kalan soru yanlış/boş sayılır.
   - Alt şerit deney düğmelerini, soru panelini, madde tepsisini örtmesin (390×844, 844×390, 1366×768, 1920×1080).
   - Portal dışında bugünkü gibi çalışır; "Yeniden Oyna" çalışır. Portalda bittikten sonra alıştırma turu defterin düğmesinden.
   - Cevaptan önce çalışan öğrenci deneyi (maddeyi deneye sürüklemek) cevap sayılmamalı; bugün tepside tıklamak cevap
     sayılıyorsa yalnız seçenek düğmesi cevap sayılsın.
2. **İkinci şans:** ilk yanlışta "Henüz değil" + ipucu, seçilen şık kapanır, öğrenci bir kez daha dener. İkinci yanlışta doğru
   şık gösterilir + açıklama (`correct:false`). İkinci denemede doğru: `correct:true, firstTry:false`.
   Doğruda ve çözümde açıklama ekranda kalır, "Sonraki Soru" ile geçilir. "Deneyi izle" türü gösteri yalnız soru bittikten sonra oynar.
3. **İpucu baştan görünmez:** bugün soru altında hep duran `sub` cevabı sezdiriyor. `sub` yalnız ilk yanlıştan sonra ipucu olarak çıkar.
   `maddeozellikleri3d`'de ipucu yok; her soruya kısa, cevabı söylemeyen bir ipucu yaz ("Emin değilsen su tankında dene." gibi).
4. Şıklar her gösterimde karışır; doğru, kimlikle tutulur.
5. Dil düğmesi (EN) ve "Tümünü Göster (Öğretmen)" düğmesi gizlenir, metinlerdeki öğretmen düğmesi cümlesi çıkarılır;
   dil hep Türkçe (kayıtlı dil tercihi yok sayılır).
6. `localStorage` erişimleri try/catch içinde; `alert/confirm` yok. Kalan okunan metinler ≥16 px, soru ve şık ≥18 px.
7. `<title>` Türkçe ve kısa olsun. Okul/öğretmen/öğrenci adı yok.

## B. maddehalleri3d — 4. sınıf düzeyi
- **Basınç/atm** ekrandan tamamen çıkar: gösterge etiketi "Sıkışma", değerler sözle (az / orta / çok); sahnedeki kadran üstünde
  yazı/birim varsa kaldır. Kodun iç hesabı kalabilir.
- **Süblimleşme, kırağılaşma, CO₂, karbondioksit** sözcükleri görünen metinlerden çıkar. Kuru buz "Merak köşesi" olarak kalır:
  "Sıvı olmadan doğrudan gaza dönüşür." Rozetler de ("Sıvı olmadan gaza geçiyor"). "Yoğuşma" kalır (defter notunda var).
- "sert kayaç veya kristal taneciğinden" → "küçük, sert tanelerden".
- Soru değişiklikleri (q = eski sıra; ötekiler aynı kalır):
  - **q3 yeni (metin):** "Erimiş mum kalıba döküldü, soğuyunca sertleşti. Ne oldu?" ✔ "Dondu: sıvıdan katıya geçti" · "Eridi: katıdan sıvıya geçti" ·
    "Buharlaştı: sıvıdan gaza geçti" · "Başka bir maddeye dönüştü". İpucu: "Mum önce nasıldı, sonra nasıl oldu?" Açıklama: "Sıvı mum ısı verip katılaştı. Buna donma denir. Donmak için buz gibi soğuk olmak gerekmez."
  - **q4 yeni (metin):** "Bardaktaki buz eridi, su oldu. Hangi cümle doğrudur?" ✔ "Madde aynıdır, yalnız hâli değişmiştir" · "Su, buzdan farklı bir maddedir" ·
    "Buz ısı verdiği için erimiştir" · "Su yeniden buz olamaz". İpucu: "Bu suyu dondurucuya koysan ne olur?" Açıklama: "Buz da su da aynı maddedir. Buz ısı alınca erir, su ısı verince yeniden donar."
  - **q5 yeni (metin):** "Islak bez masada, kaynatılmadan kurudu. Bezdeki su ne oldu?" ✔ "Buharlaşıp havaya karıştı" · "Bezin içinde yok oldu" · "Kaynamadığı için bezde kaldı" · "Donup katılaştı".
    İpucu: "Su yok olmaz. Nereye gitmiş olabilir?" Açıklama: "Su kaynamadan da yüzeyinden yavaş yavaş buharlaşır."
  - **q7:** şıklardaki `su` (buz) **yanlış soru yapıyor** (buz tereyağından önce erir); yerine `kum`. Açıklama: "Tereyağı elimizin sıcaklığında bile yumuşar. Mum daha çok, çelik ve kum ise çok çok daha fazla ısı ister."
  - Gösteri (`demo`) için var olan uygun eylemi seç; uygunu yoksa o soruda gösteri düğmesi çıkmasın.
- Tur ve açıklamalardaki "sabit kalır / grafikte düz çizgi" cümlesi sadeleşir: "Buzun hepsi eriyene kadar termometre 0 °C’de bekler."

## C. maddeozellikleri3d
- Görünen metinlerde "manyetik", "gözenek" → "mıknatısın çektiği", "küçük delikler".
- Soru metinleri (şıklar ve cevap aynı kalır):
  - q1: "“Büyük ve ağır olan her şey suda batar.” Hangi eşya bu cümlenin yanlış olduğunu gösterir?"
  - q2: "Dört eşya kuma gömüldü. Hangisini mıknatısla bulabilirsin?"
  - q3: "“Mıknatıs bütün metalleri çeker.” Hangi eşya bu cümlenin yanlış olduğunu gösterir?"
  - q5: "Hangisi kuruyken suda yüzer, suyu emince batar?"
  - q8: "Çok hafif olduğu hâlde suda batan ve mıknatısın çektiği eşya hangisidir?"
  - q9: "Hangi metal eşya suda batar ama mıknatıs onu çekmez?"
  - q10: "Hangisi hem yumuşaktır hem de suyu emer?"
  - Açıklamaları bu sorulara göre kısa ve doğru yaz; "Hava boşlukları" yerine "Tahta büyük ve ağır olsa da suda yüzer."
- Sahnedeki davranış bu cevaplarla çelişiyorsa soruyu değiştirme, teslimde yaz.

## D. karisimayirma3d
- "Yoğunluk farkı" → "biri yüzer, biri batar"; "homojen", "çözelti" çıkar; "tanecik boyutu" → "tane büyüklüğü"; "tuz kristalleri" → "tuz taneleri"; "manyetik" → "mıknatıslı".
- "Talaş hafiftir, kum ağırdır" yanlış düşünceye götürür → ipucu: "Talaş suda yüzer, kum batar."
- q7 ipucu: "Mıknatıs her metali çeker mi?" · q9 sorusu: "Tuz Gölü’nde tuz hangi yöntemle elde edilir?" ipucu: "Güneş suyu ısıtınca ne olur?"
- q10 doğru şıkta ⭐ simgesi cevabı ele veriyor → "🧲🕸️". Çift eylemli şık tek kalmasın: "Sadece Mıknatıs" yerine "Süzme + Buharlaştırma" (🥅🔥).
- "Usta kimyager" → "Harika".

## Teslim
1. `tools/fen-simulasyon-tarifi.mjs` gibi tek tarif/test betiği: üç dosyada 2 cevap → yeniden aç → 1 cevap → yarıda bitir; yanlış→doğru; iki yanlış;
   kodsuz açılış. `tools/cevap-defteri-testi.mjs` biçimine uydur ve çalıştır (Playwright: `NODE_PATH=%APPDATA%\npm\node_modules`). Toplam ~1 dakikada bitsin.
   Tarayıcı açılamıyorsa bunu yaz; "çalışıyor" deme.
2. Kısa rapor: değişen yerler, boyut önce/sonra, gömülü uzun satırların değişmediğinin kanıtı (hash), bulduğun içerik sorunları.
