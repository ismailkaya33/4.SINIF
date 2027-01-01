# Aylık raporlar — ClassDojo, portal raporu, Ayın Yıldızları

> Bu dosya `CLAUDE.md`'den taşındı. İçerik birebir korunmuştur. Yalnız ay sonu işlerinde okunur.

## Aylık ClassDojo raporu
Öğretmen ClassDojo PDF'ini klasöre bırakır → `python -I tools/classdojo-rapor.py "<pdf>"` → `VeliRaporlari/<ay>/tabloya-yapistir.tsv`
(klasör ve PDF `.gitignore`'da, GitHub'a gitmez). PDF yerine ClassDojo'nun CSV dosyası da aynı komuta verilebilir
(2027-01; dosya adındaki tarihler değiştirilmez; CSV proje klasörüne kopyalanmaz, İndirilenler'den okunur). Rapor portalda olduğu için WhatsApp'a öğrenci başına PDF bölünmez
(öğretmenin kararı; istenirse `--bol`). TSV'yi Claude panoya kopyalar (`Set-Clipboard`), öğretmen portal tablosundaki
`VELI_RAPORLARI` sayfasına yapıştırılır (en alttaki boş satıra; başlık satırı zararsız). Portal `VeliRaporu.gs` ile
öğrenciye yalnız kendi adındaki `YAYINDA` satırları gösterir. Ad eşleşmesi için öğretmen Apps Script'te
`veliRaporuEslesmeKontrolu` çalıştırır. Claude ClassDojo'ya giriş yapmaz.

**Aylık portal raporu (kullanım + doğruluk):** öğretmen ay sonunda portal tablosunu Dosya → İndir → .xlsx yapıp
`AylikRapor/` klasörüne koyar → `python -I tools/aylik-rapor.py "AylikRapor/<dosya>.xlsx" --ay YYYY-AA` →
`AylikRapor/<ay>/aylik-rapor.html` (yazdırılabilir) + `ogrenci-ozeti.tsv`. Klasör `.gitignore`'da. Araç giriş kodu
sütununu okumaz, TEST hesaplarını saymaz; .xlsx kodları içerdiği için rapordan sonra silinir. Portala dokunmaz.

**Ayın Yıldızları:** aynı araç `yildizlar-yapistir.tsv` de üretir (ilk üç = net puan olumlu−geliştirme; "GELİŞEN" =
önceki aya göre olumlu yüzdesi en çok artan, ilk üç hariç). Öğretmen `AYIN_YILDIZLARI` sayfasına yapıştırır; portal
`AyinYildizlari.gs` ile gösterir (ad "AD S." biçiminde; kayıt adı yalnız "Bu sensin" için, tarayıcıya gitmez).
Ödül: istediği yemeği ısmarlama hakkı. Eşitlikte öğretmen karar verir.

**ClassDojo beceri düzeni (2027-01-01, öğretmen onaylı; eski 2026-11-11 düzeninin yerine):**
- Olumlu: Tam Ödev, Örnek Öğrenci, Mükemmel Yazı ve Defter Düzeni, Gayretli Öğrenci, Yardımsever Öğrenci +3; Hatasını
  Düzeltti +2; Derse Katıldı, Problem Çözdü, Portal Etkinliği Tamamladı (etkinlik başına), Sırası Tertemiz +1.
- Değerlendirme (hepsi aynı görsel; e-Okul aralıkları): 85–100 +5, 70–84 +4, 55–69 +3, 45–54 +2, tamamladı +1.
- Geliştirmesi gerek: Küfür Etti −5; Ödev Yok, Kaba Söz Söyledi −3; Ödevin Çoğu Eksik, Arkadaşının Arkasından Konuştu,
  Sınıfta Bağırdı, Dersi Takip Etmedi, Defteri Eksik ya da Özensiz −2; Ödevin Azı Eksik, Söz Almadan Konuştu, Araç Gereci
  Eksik, Sırasının Altı Dağınık −1. Geç gelme puan değil, yoklamadır.

İngilizce adlı beceriler İngilizce öğretmeninindir, dokunulmaz. Silinen/yeniden adlandırılan becerilerin geçmiş puanları raporda
eski adıyla kalır.
