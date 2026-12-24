# Codex brifi: Bağlaçlar etkinliği (T.4.4.18)

Tek bir dosya yaz: `tr-baglaclar.mjs`. Başka dosyayı değiştirme, HTML yazma, commit/push yapma, internete çıkma.
Biçim: `OKU-BENI.md`. Kalite ve yazım örneği: `tr-5n1k.mjs` (soruları, kahramanı ve sahneleri kopyalama).

## Kazanım
T.4.4.18. "Yazılarında bağlaçları kuralına uygun kullanır." Her soruda `kazanim: 'T.4.4.18'`.

## Kapsam
- Konu: ve, ile, ama, fakat, çünkü, veya, ya da, hem … hem de.
- KAPSAM DIŞI: "de/da" ve "ki" bağlaçları ile yazımları. Bunları soru, seçenek, çeldirici ya da kural olarak SORMA
  (sonraki bir haftanın konusu). "hem … hem de" kalıbındaki "de" serbest.
- Anlam ilişkileri: ve/ile = birlikte, ekleme · ama/fakat = karşıtlık (beklenenin tersi) · çünkü = sebep ·
  veya/ya da = seçenek · hem … hem de = ikisi birden.
- Kurallar: "ve", "veya", "ya da" sözcüklerinden önce ve sonra virgül konmaz. "ya da" ayrı yazılır.
  Bundan başka yazım/noktalama kuralı ekleme.
- "ile" yalnız "ve" anlamında kullanılsın ("Defter ile kalem aldım"). Araç/birliktelik bildiren "ile"yi
  ("otobüs ile geldi") kullanma; 4. sınıfta karışıklık olur.
- "Çünkü"den sonra sebep gelir. "Çünkü" ile "bu yüzden" karıştırılması iyi bir yanılgıdır (sebep-sonuç yönü ters).

## Üst alanlar
id `tr-baglaclar` · ad `Köprü Ustaları: Bağlaçlar` · ders `Turkce` · dersAd `Türkçe` · tur `etkinlik` ·
hedef `Turkce/baglaclar.html` · kapak: SVG (iki kıyıyı birleştiren köprü; kıyılarda iki sözcük kartı, köprüde "ve").

## Hikâye
Kahramanlar: Defne ile dedesi Usta Rıza. Sözcük Irmağı'nın üstündeki köprülerin tahtaları (bağlaçlar) düşmüş; iki kıyıdaki
sözcükler ve cümleler birbirine kavuşamıyor. Her soru onarımın bir parçası olsun, tema yalnız başlıkta kalmasın.

## Bölümler: 4 bölüm, toplam 12 soru, kimlikler b1…b12 (sabit)
1. "Tahtaları tanı" (3): anlam–bağlaç eşleştirme (`eslestir`), cümlede bağlaç bulma (`isaretle`), bağlaçları görevine göre
   sepete koyma (`grupla`).
2. "Doğru tahtayı tak" (3): kısa bir paragrafta boşluk doldurma (`bosluk`, çeldiricili, her boşluğun TEK doğru cevabı var),
   anlamı bozan bağlacı bulma (`secmeli`), iki cümleyi uygun bağlaçla birleştirme (`secmeli`).
3. "Çürük tahtaları bul" (3): virgül ve "ya da" yazımı kuralları (`dogruyanlis`), yanlış yazılmış cümleleri işaretleme
   (`isaretle`), çünkü / bu yüzden karışıklığı (`secmeli`).
4. "Kendi köprünü kur" (3): kartları anlamlı cümle olacak sıraya dizme (`sirala`, TEK doğru sıra), Defne'nin 4–5 cümlelik
   mektubunu bağlaçlarla tamamlama (`bosluk`), aynı bağlacı üst üste kullanan metni en iyi düzelten seçenek (`secmeli`).

## Soru kuralları
- Çok kolay olmasın: cevap yalnız bir sözcüğe bakarak değil, iki cümlenin anlam ilişkisi düşünülerek bulunsun.
- Tek doğru kesin. "ama" ile "fakat" ya da "veya" ile "ya da" aynı soruda İKİSİ BİRDEN seçenek/çeldirici olamaz.
  `bosluk` sorularında her kartın yerine başka bir kart gelince cümle açıkça bozulmalı; şüpheli boşluğu değiştir.
  Çeldirici kartlar da hiçbir boşluğa uymamalı.
- Çeldiriciler gerçek yanılgı olsun. Doğru cevabın yeri ve uzunluğu dengeli dağılsın; en uzun seçenek hep doğru olmasın.
- Her soruda `ozet`, `ipucu` (cevabı söylemez), `aciklama` (öğretmen gibi, neden doğru olduğunu anlatır; hepsi aynı kalıp olmaz).
- En az 7 soruda `gorsel` (SVG ya da stilli HTML kutu: köprü, mektup, tabela, tablo). Görsel cevabı sızdırmaz. Yazı ≥16 px.
- Aynı cümle iki soruda kullanılmaz. Metinler özgün; kitaptan alıntı, gerçek kişi, okul adı yok. Dil 10 yaşa uygun, kısa.
- Türkçe yazım kusursuz: ç, ğ, ı, İ, ö, ş, ü.

## Bitirirken
`node --check tr-baglaclar.mjs` çalıştır. Sonra her `bosluk` ve `secmeli` soruda öteki seçenekleri cümleye tek tek koyup
ikinci bir doğru çıkmadığını denetle, çıkanı düzelt. Sonunda yalnız kısa bir özet yaz.
