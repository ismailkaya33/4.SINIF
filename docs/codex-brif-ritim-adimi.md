# Codex brifi — Sanat ve Müzik Atölyesi: Ritim Adımı (2026-12-20)

Sınıfta nota adları ve renkleri öğretildi (`Atolye/notaatolyesi.html`), "Dizek" şarkısıyla ritim çalışıldı. Nota
Atölyesi'nin bestecisinde bütün notalar eşit uzunlukta, yani ritim yok. Bu sayfa ritmi öğretiyor ve bestecinin
eksiğini tamamlıyor.

**Dosya:** `Atolye/ritimadimi.html`. Tek dosya, internetsiz çalışır. Dış kütüphane, yazı tipi ya da ses dosyası
kullanma; sesleri Web Audio ile üret. Sayfa portalın içindeki pencerede de akıllı tahtada da açılır.

## Kurallar
- `portal/`, `Baski/Ayarlar/`, `KVKK/`, `VeliRaporlari/` klasörlerini açma. `icerik-katalogu.json` ve `paket/`'e
  dokunma. Commit/push yapma.
- **Puansız atölye:** `4d:activity-finished` ya da `4d:answer` yok, `postMessage` yok, puan ya da karne yok. Oyun
  içinde yıldız ve "aferin" gibi anlık geri bildirim olabilir; kaydedilmez. `localStorage` en fazla son tempo ve ses
  açık/kapalı için.
- **Telif:** "Dizek" ve "Do Bir Külah Dondurma" şarkılarının sözü ve ezgisi kullanılmaz, adları da geçmez. Bütün
  örnek kalıplar ve sözler senin yazdığın kısa, özgün kalıplar olur.
- Okul, öğretmen ya da öğrenci adı yok. `alert()`/`confirm()` yok; mesajları sayfa içinde göster.
- Dil 10–11 yaşa uygun olsun, cümleler kısa. Müzik terimi az: "vuruş", "ölçü", "tempo" ilk geçtiği yerde bir cümleyle
  açıklanır. Üst sınıf kavramı (kesir, 4/4 ölçü sayısı, "sekizlik" gibi adlar) yok. Simgenin yanında hep hece adı olsun.
- Görünüş Nota Atölyesi'ne benzesin. Onun `:root` renklerini, yazı tipini, kart ve düğme biçimini al. Nota renkleri
  aynı: Do kırmızı, Re turuncu, Mi sarı, Fa yeşil, Sol turkuaz, La mavi, Si mor, İnce Do kırmızı. Tam ekran düğmesi
  olsun (alert'siz).
- Dokunma ve fare (`pointerdown`) ile klavye (Boşluk/Enter) birlikte çalışsın. Dokunma hedefleri en az 56 px olsun.
  Bilgi yalnız renkle verilmesin: şekil ve yazı da olsun. "Ses kapalı" düğmesi olsun; ses kapalıyken görsel vuruş
  sürsün.

## Dört ritim simgesi (bir vuruş = metronomun bir tıkı)
| Hece | Simge (kodla çiz, SVG) | Süre | Beden hareketi |
|---|---|---|---|
| **ta** | içi dolu yuvarlak + sap (dörtlük) | 1 vuruş | el çırp |
| **ti-ti** | iki dolu yuvarlak, saplar üstten kirişle bağlı | 1 vuruşta 2 ses | dizlere iki kez vur |
| **ta-a** | içi boş yuvarlak + sap (ikilik) | 2 vuruş | çırp, eller birleşik bekle |
| **sus** | dörtlük sus işareti | 1 vuruş sessiz | eller açık, "şş" |

Bir **ölçü** = 4 vuruş. Ölçüler ince dikey çizgiyle ayrılır.

## Bölümler (üstte sekmeler)
1. **Tanış**
   - Dört kart: dokununca ses çalar, simge ve beden hareketi gösterilir (kodla çizilmiş basit el/diz simgesi).
   - "Söz ritmi" kutusu: kendi yazdığın kısa sözcükler, örneğin kuş = ta, ke-di = ti-ti, sus = sus. En az 8 sözcük
     koy (meyve, hayvan, okul eşyası). Dokununca hece hece okunur gibi vurulur.
2. **Yankı (dinle, tekrarla)**
   - 4 tıklık sayma ("1-2-3-4" ışıkları) yapılır, sonra bilgisayar 1 ölçülük bir kalıbı vurur. Öğrenci aynı kalıbı
     büyük "VUR" düğmesine ya da Boşluk tuşuna basarak tekrarlar.
   - Her vuruşu kalıbın altında yeşil (tam), sarı (biraz erken/geç) ya da gri (eksik/fazla) işaretle.
   - Pay ±150 ms (sarı ±250 ms). Sayfa açılınca bir kez "4 kez metronomla birlikte vur" diye kısa bir ayar adımı yap
     ve ortalama gecikmeyi düş.
   - Basamaklar (kolay olmasın, ilerledikçe zorlaşsın):
     - 1: ta + sus
     - 2: ti-ti eklenir
     - 3: ta-a eklenir
     - 4: karışık, 2 ölçü
     - 5: karışık, 2 ölçü, tempo artar
   - Her basamakta en az 8 farklı kalıp olsun, rastgele sırayla gelsin. 3 kalıbın 2'si tam olunca sonraki basamak
     açılır; basamaklar elle de seçilebilir.
3. **Ritim Dedektifi (oku, bul)**
   - Bir kalıp çalınır. Ekranda yazılı 3 kalıp vardır, öğrenci duyduğunu seçer. Çeldiriciler tek bir yeri değişik
     olsun (ti-ti ↔ ta, ta-a ↔ ta sus gibi), ki gerçekten dinlemek gereksin.
   - Ters yön de olsun: yazılı kalıp verilir, öğrenci çalınan 3 kalıptan (A, B, C düğmeleri) doğrusunu seçer.
   - 5 basamak, Yankı'daki gibi.
4. **Ritim Bestecisi**
   - 2 ya da 4 ölçülük ızgara olsun. Öğrenci her vuruş yerine simge koyar; ta-a iki vuruş yer kaplar. Ölçü 4 vuruşu
     aşarsa koyma, nazikçe söyle; boş kalan yer çalarken sus sayılır.
   - **Ezgi ekle** (açılır kapanır) seçeneği olsun. Her ses taşıyan simgenin üstüne Do–İnce Do arası bir nota
     seçilir (Nota Atölyesi renkleriyle); kapalıyken ritim alkış sesiyle çalar.
   - Tempo kaydırıcısı 60–120 arası olsun, varsayılan 80. Bir uçta kaplumbağa, öbür uçta tavşan simgesi; yanında
     "yavaş / hızlı" yazsın. "Çal", "Durdur" ve "Temizle" düğmeleri olsun. Çalarken o anki vuruş parlasın.
   - 3 hazır örnek beste olsun (özgün). Besteyi kalıcı kaydetmek gerekmez.
5. **Tahta Modu** (sağ üstte düğme)
   - Seçilen kalıp kocaman gösterilir, bütün sınıf beden hareketiyle birlikte vurur. Önce 4 tıklık sayma yapılır,
     o anki vuruş büyür.
   - "Kanon" seçeneği: iki grup (A turuncu, B mavi) aynı kalıbı 1 ölçü arayla vurur; ekranda iki satır görünür.

## Ses
- Metronom: kısa tık; ölçü başı biraz daha yüksek perdede.
- ta / ti-ti: alkış ya da tahta blok sesi (gürültü + zarf).
- ta-a: sesin uzadığı duyulsun (Ezgi kapalıyken iki vuruş süren yumuşak bir ton).
- Ezgi açıkken nota frekansları Nota Atölyesi'ndeki ile aynı olsun.
- Zamanlama `AudioContext.currentTime` ile önceden planlansın (setTimeout ile değil), ki tempo kaymasın.
- İlk dokunuşta ses bağlamını başlat (`resume`).

## Kazanım
Yıllık planda 19. hafta Mü.4.C.2 (ritim eşlik). Sayfanın alt bilgisine yalnız "Mü.4.C.2" yaz, kazanım cümlesi uydurma.

## Deneme (bitirmeden önce)
- Edge headless ile `Atolye/ritimadimi.html` sayfasını aç. Her sekmeyi ve Tahta Modunu tıklat. Konsol hatası
  olmamalı.
- 1280×720 ve 768×1024 ekran görüntülerini `kaynak/ritim-onizleme-*.png` olarak kaydet. Taşan ya da kesilen öğe
  olmamalı.
- Yankı'yı otomatik dene: doğru zamanda sahte basışlar gönder, sonra hepsinin yeşil çıktığını doğrula. Bir de bir
  vuruşu atla, griyi doğrula.
- `node tools/icerik-denetle.mjs` çalıştır: Atolye için HATA çıkmamalı.

## Bitince
Kısa rapor yaz:
- hangi dosyalar üretildi;
- her basamakta kaç kalıp var;
- gecikme ayarının nasıl çalıştığı;
- yapamadığın ya da ödün verdiğin bir şey var mı.
