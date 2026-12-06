# R4b — İlgi, İhtiyaç ve Yetenek / Kendini Onun Yerine Koy

| Dosya | Etkinlik kimliği | Değerlendirilen görev | Puanlanmayan düşünce sorusu |
|---|---|---:|---:|
| `Sosyal/ilgiihtiyacyetenek.html` | `sos-ilgi-ihtiyac-yetenek` | 9 | 2 |
| `Sosyal/kendinionunyerinekoy.html` | `sos-kendini-onun-yerine-koy` | 13 | 2 |

- Soru kimlikleri mevcut sabit DATA kimliğinden `ilgi-q…` / `empati-q…` olarak üretilir. Seçeneklerin karışması kimliği değiştirmez. Eşleştirme/sınıflandırma görev başına bir maddedir; yarım kartlar ayrı kayıt değildir.
- İki dosyada `tools/sonuc-defteri.js` dosyasının main üzerinde kayıtlı, test edilen sürümü gömülüdür. Ağdan yardımcı dosya yüklenmez. Kayıtlar gelmeden cevap kaydedilmez; tam ekran bekleme uyarısı yoktur.
- Yanlış cevaplar çözümü açıklamadan yeniden denenebilir. Tamamlanan doğru cevabın ilk deneme durumu önceki yanlışlara göre hesaplanır. Geçilen görev yanlış kaydolur ve kilitlenir. Yeniden açılışta kayıtlı cevaplar geri yüklenir; portalda yeniden oyna bunları korur.
- Erken bitirme düğmesi her zaman görünür. Raporda kayıtlı doğru/yanlış ve boşlar gösterilir; boş soruların çözümü açıklanmaz. Her bitişte tek sonuç mesajı gönderilir.
- Düşünce soruları puanlanmaz ve cevap defterine gönderilmez. Eski “öğretmenin görebilmesi” ve WhatsApp'a elle gönderme yönergeleri kaldırıldı; metnin yalnız sayfadaki raporda göründüğü açıkça belirtilir. Öğrenci metni textarea ve rapor için HTML kaçışından geçer. Ad/soyad girişi kaldırıldı; sonuç mesajında kişisel metin yoktur.
- İlgi sorusunda yetenekle karışabilecek “zorlanmadan” ifadesi çıkarıldı. Kazanım kodları doğrulanmış gibi sunulmaz; portal kayıtlarında konu adı ve “kazanım kodu doğrulanmalı” kullanılır. Empati'nin çizimleri, maskotu ve isteğe bağlı sesi korunur.

## Doğrulama

- `tools/r4b-sonuc-testi.cjs`: 22 tarayıcı senaryosu geçti. Bütün 22 görev, yeniden açılış, yanlış/ikinci şans, geçme/kilit, boş bitirme, yeniden oyna, yarım ve yanlış eşleştirme/sınıflandırma, düşünce metninin tekrar görüntülenmesi ve HTML çalıştırmaması kontrol edildi. Depolama kapalı; gerçek öğrenci verisi yok. 390 px yatay taşma ve JavaScript hatası yok.
- `tools/r4b-cevap-tarifi.mjs`: iki gerçek portal HTML açılışında sahte sunucuyla 2 cevap → yeniden aç → üçüncü cevap → yeniden aç ve kodsuz kullanım geçti.
- Genel portal taramasında 75 takipli etkinlik + 12 haftalık kart = 87 açılış geçti. Portal listesinde yalnız iki yeni kayıt eklendiği, önceki kayıtların değişmediği doğrulandı.
- Yerel taslakta portal entegrasyonu ve sonuç takip listesi kontrolü geçti. Genel içerik denetiminde 0 hata; depoda önceden bulunan 10 uyarı ve 24 bilgi var.
- Ortak yardımcı kaynak eşleşmesi ve JavaScript sözdizimi kontrolü geçti; iki mobil rapor görüntüsü incelendi.

Bu, bütün içeriğin bağımsız pedagojik denetimi veya canlı Google tablosu kayıt kanıtı değildir. Portal taslağı `Baski/Kontrol/R4b/portal-hazir` altındadır. Yayın sırası portal → iki aktarım → main → Pages → canlı kaynak/cevap/erken bitirme kontrolüdür.

Not: Son kontroller sırasında başka bir çalışma `tools/sonuc-defteri.js` ve `rapor_motoru.js` için v2/alıştırma değişiklikleri hazırlamaya başladı. Bu paket o tamamlanmamış değişiklikleri içermez veya değiştirmez; gömülü yardımcı main sürümüyle doğrulandı. Yeni ortak sürüm ayrıca tamamlanıp kabul edildiğinde bu iki dosyanın da eşitlenmesi gerekir.
