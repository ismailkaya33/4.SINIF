// Aralık, ağaç dikme ve kesim problemleri (+1 / −1 mantığı).
// Kazanım: MEB 4. sınıf programında ayrı bir kazanım değildir; M.4.1.5.6 (bölme gerektiren problemler) ve
// M.4.3.1 (uzunluk ölçme) kapsamında ZENGİNLEŞTİRME olarak işlenir (öğretmen isteği, 2026-12-24). DOĞRULANMALI.
// RESİM yol-agaclari.png: Düz bir yolun kenarına eşit aralıklarla dikilmiş fidanlar, iki uçta birer fidan.
// RESİM tahta-kesim.png: Tezgâha konmuş uzun bir tahta ve üzerinde testere, kesim yerleri çizgili.
// RESİM bahce-cit.png: Bahçe çevresinde dairesel dizilmiş çit kazıkları.
// RESİM merdiven-basamak.png: Bir binanın dış merdiveni, basamaklar sayılabilir hâlde.
export default {
  ders: 'Matematik',
  konu: 'Aralık ve Ağaç Dikme Problemleri',
  baslik: 'Aralık, Ağaç Dikme ve Kesim Problemleri',
  sayfalar: [
    [
      {
        tur: 'html',
        genis: true,
        baslik: 'Aralık mı, nesne mi? İkisini karıştırma',
        yonerge: 'Bu problemlerde iki şeyi ayırt etmek gerekir: aralık sayısı ile nesne sayısı. Aşağıdaki üç şemaya bakarak aralarındaki farkı gör.',
        html: `<div style="display:flex;gap:4mm;justify-content:space-between">
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">1) İki uca da dikilirse</div>
<svg viewBox="0 0 200 54" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<path d="M14 34 L186 34"/>
<circle cx="14" cy="34" r="5" fill="#222"/><circle cx="57" cy="34" r="5" fill="#222"/><circle cx="100" cy="34" r="5" fill="#222"/><circle cx="143" cy="34" r="5" fill="#222"/><circle cx="186" cy="34" r="5" fill="#222"/>
<text x="35" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">1</text><text x="78" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">2</text><text x="121" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">3</text><text x="164" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">4</text>
</g><text x="6" y="50" font-size="10" fill="#222">4 aralık → 5 ağaç (aralık + 1)</text></svg></div>
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">2) Bir uca dikilmezse</div>
<svg viewBox="0 0 200 54" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<path d="M14 34 L186 34"/>
<circle cx="14" cy="34" r="5" fill="#222"/><circle cx="57" cy="34" r="5" fill="#222"/><circle cx="100" cy="34" r="5" fill="#222"/><circle cx="143" cy="34" r="5" fill="#222"/><circle cx="186" cy="34" r="5" fill="#fff"/>
<text x="35" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">1</text><text x="78" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">2</text><text x="121" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">3</text><text x="164" y="26" font-size="10" text-anchor="middle" stroke="none" fill="#222">4</text>
</g><text x="6" y="50" font-size="10" fill="#222">4 aralık → 4 ağaç (aralık kadar)</text></svg></div>
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">3) Çevresi kapalıysa</div>
<svg viewBox="0 0 200 54" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<circle cx="100" cy="21" r="15"/>
<circle cx="100" cy="6" r="4" fill="#222"/><circle cx="114" cy="16" r="4" fill="#222"/><circle cx="109" cy="33" r="4" fill="#222"/><circle cx="91" cy="33" r="4" fill="#222"/><circle cx="86" cy="16" r="4" fill="#222"/>
</g><text x="6" y="52" font-size="10" fill="#222">5 aralık → 5 kazık (eşit)</text></svg></div>
</div>`,
      },
      {
        tur: 'sema',
        baslik: 'Çözüm sırası',
        yonerge: 'Bu problemlerin hepsi aynı sırayla çözülür. Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Uzunluğu aralık uzunluğuna böl; aralık sayısını bul.',
          'Problemin hangi duruma uyduğuna bak: iki uç, tek uç, kapalı çevre ya da kesim.',
          '[Duruma göre aralık sayısına 1 ekle, 1 çıkar ya da aynen yaz.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Aralık sayısından nesne sayısına',
        yonerge: 'Her satırda yolun uzunluğu ve aralık uzunluğu verilmiştir. Önce aralık sayısını bul, sonra duruma göre nesne sayısını yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Durum', 'Uzunluk / Aralık', 'Aralık sayısı', 'Nesne ya da kesim sayısı'],
        genislik: ['34%', '22%', '20%', '24%'],
        satirlar: [
          ['İki uca da ağaç dikiliyor', '120 m / 8 m', '15', '16 ağaç'],
          ['Bir uca ağaç dikilmiyor', '96 m / 6 m', '[16]', '[16 ağaç]'],
          ['Tahtada kaç kesim yapılır?', '84 cm / 7 cm', '[12]', '[11 kesim]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'YOL',
        sorular: [
          { s: '60 metrelik yolun iki ucuna da 5 metrede bir ağaç dikilirse kaç ağaç dikilir?', sec: ['12', '11', '13'], d: 2 },
          { s: '72 santimetrelik tahta 8 santimetrelik parçalara ayrılırsa kaç kesim yapılır?', sec: ['8', '9', '10'], d: 0 },
          { s: 'Çevresi 80 metre olan kapalı bir bahçeye 4 metrede bir kazık çakılırsa kaç kazık gerekir?', sec: ['21', '20', '19'], d: 1 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Aralık ve kesim problemleri',
        yonerge: 'Her problemde önce aralık sayısını bul, sonra durumun hangi kurala uyduğunu yaz ve cevabını bul.',
        sorular: [
          {
            s: 'Uzunluğu 180 metre olan düz bir yolun bir kenarına, başından sonuna kadar 9 metrede bir fidan dikilecektir. Yolun iki ucuna da fidan dikilmektedir. Bu yola kaç fidan dikileceğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Aralık ve Ağaç Dikme Problemleri/resim/yol-agaclari.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Önce aralık sayısı: 180 : 9 = 20 aralık. İki uca da fidan dikildiği için fidan sayısı aralık sayısından 1 fazladır: 20 + 1 = 21.',
            cevap: '21 fidan',
          },
          {
            s: 'Bir marangoz, uzunluğu 96 santimetre olan bir tahtayı 8 santimetrelik eşit parçalara ayıracaktır. Marangozun bu tahtayı kaç parçaya ayıracağını ve bunun için kaç kesim yapacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Aralık ve Ağaç Dikme Problemleri/resim/tahta-kesim.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Parça sayısı: 96 : 8 = 12 parça. Son parçayı ayırmak için ayrıca kesim gerekmez, bu yüzden kesim sayısı parça sayısından 1 eksiktir: 12 − 1 = 11.',
            cevap: '12 parça, 11 kesim',
          },
          {
            s: 'Çevresinin uzunluğu 150 metre olan dairesel bir bahçenin çevresine, 6 metrede bir çit kazığı çakılacaktır. Bu bahçeye kaç kazık çakılacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Aralık ve Ağaç Dikme Problemleri/resim/bahce-cit.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Aralık sayısı: 150 : 6 = 25. Çevre kapalı olduğu için başlangıç ve bitiş aynı noktadır; kazık sayısı aralık sayısına eşittir.',
            cevap: '25 kazık',
          },
          {
            s: 'Bir apartmanın birinci katından dördüncü katına çıkan Ceren, toplam 54 basamak çıkmıştır. Katlar arasındaki basamak sayıları birbirine eşittir. Ceren\'in bir kattan diğer kata çıkarken kaç basamak çıktığını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Aralık ve Ağaç Dikme Problemleri/resim/merdiven-basamak.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Birinci kattan dördüncü kata çıkarken 4 − 1 = 3 kat aralığı geçilir. Her aralıktaki basamak sayısı: 54 : 3 = 18.',
            cevap: '18 basamak',
          },
        ],
      },
    ],
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözümler (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: '1) İki uca da dikilirse: aralık + 1',
      s: 'Uzunluğu 180 metre olan düz bir yolun bir kenarına, başından sonuna kadar 9 metrede bir fidan dikilecektir. Yolun iki ucuna da fidan dikilmektedir. Bu yola kaç fidan dikileceğini bulunuz.',
      yol: { tur: 'acik', aralik: 20, uclar: 2, nesneAd: 'fidan', nesneSekil: 'nokta', toplamYazi: '180 m', aralikYazi: '9 m' },
      adimlar: [
        { yazi: 'Yol 180 metre uzunluğunda. Önce yolu düz bir çizgi olarak çizelim.', goster: ['cizgi'] },
        { yazi: 'Fidanlar 9 metrede bir dikilecek. Yani yolu 9 metrelik eşit parçalara bölüyoruz. 180’in içinde kaç tane 9 var?', goster: ['cizgi'], islem: '180:9' },
        { yazi: '20 çıktı. DİKKAT: bu sayı ARALIK sayısıdır, fidan sayısı değil. Yolu 20 parçaya böldük.', goster: ['cizgi', 'aralik'] },
        { yazi: 'Şimdi fidanları koyalım. Parçaların arasındaki bölme noktalarına birer fidan geliyor: 19 nokta var.', goster: ['cizgi', 'aralik', 'nokta'] },
        { yazi: 'Ama yolun BAŞI ile SONU hâlâ boş. Soruda iki uca da fidan dikildiği yazıyor; o iki fidanı da koyalım.', goster: ['cizgi', 'aralik', 'nokta', 'uc'], islem: '19+2' },
        { yazi: 'Toplam 21 fidan. Kısa yolu şudur: iki uca da dikiliyorsa fidan sayısı aralık sayısından 1 fazladır: 20 + 1 = 21.', goster: ['cizgi', 'aralik', 'nokta', 'uc'] },
      ],
    },
    {
      baslik: '2) Kesimde: parça − 1',
      s: 'Bir marangoz, uzunluğu 96 santimetre olan bir tahtayı 8 santimetrelik eşit parçalara ayıracaktır. Marangozun bu tahtayı kaç parçaya ayıracağını ve bunun için kaç kesim yapacağını bulunuz.',
      yol: { tur: 'acik', aralik: 12, uclar: 0, nesneAd: 'kesim', nesneSekil: 'kesim', toplamYazi: '96 cm', aralikYazi: '8 cm' },
      adimlar: [
        { yazi: 'Tahta 96 santimetre. 8 santimetrelik eşit parçalara ayrılacak.', goster: ['cizgi'] },
        { yazi: '96’nın içinde kaç tane 8 var? Bu bize PARÇA sayısını verir.', goster: ['cizgi'], islem: '96:8' },
        { yazi: '12 çıktı. Tahtayı 12 eşit parçaya böldük; şemada bu 12 aralık demek.', goster: ['cizgi', 'aralik'] },
        { yazi: 'Şimdi testereyi düşünelim. Kesim yalnız parçaların ARASINA yapılır; tahtanın iki ucunu kesmeye gerek yok.', goster: ['cizgi', 'aralik', 'nokta'] },
        { yazi: 'Parçaların arasında 11 yer var. Demek ki 12 parça için 11 kesim yeter: kesim sayısı parça sayısından 1 eksiktir.', goster: ['cizgi', 'aralik', 'nokta'], islem: '12-1' },
      ],
    },
    {
      baslik: '3) Çevresi kapalıysa: aralık kadar',
      s: 'Çevresinin uzunluğu 150 metre olan dairesel bir bahçenin çevresine, 6 metrede bir çit kazığı çakılacaktır. Bu bahçeye kaç kazık çakılacağını bulunuz.',
      yol: { tur: 'kapali', aralik: 25, nesneAd: 'kazık', nesneSekil: 'nokta', toplamYazi: 'çevre 150 m', aralikYazi: '6 m' },
      adimlar: [
        { yazi: 'Bahçenin çevresi 150 metre ve kapalı: çizgi dönüp başladığı yere geliyor.', goster: ['cizgi'] },
        { yazi: 'Kazıklar 6 metrede bir çakılacak. 150’nin içinde kaç tane 6 var?', goster: ['cizgi'], islem: '150:6' },
        { yazi: '25 aralık çıktı. Kazıkları aralıkların uçlarına çakalım.', goster: ['cizgi', 'aralik', 'nokta'] },
        { yazi: 'Burada “yolun başı” ile “yolun sonu” diye ayrı iki yer yok; ikisi aynı noktadır. Bu yüzden fazladan kazık eklemeyiz: kazık sayısı aralık sayısına EŞİTTİR, 25 kazık.', goster: ['cizgi', 'aralik', 'nokta'] },
      ],
    },
    {
      baslik: '4) Katlar arası: önce aralığı say',
      s: 'Bir apartmanın birinci katından dördüncü katına çıkan Ceren, toplam 54 basamak çıkmıştır. Katlar arasındaki basamak sayıları birbirine eşittir. Ceren’in bir kattan diğer kata çıkarken kaç basamak çıktığını bulunuz.',
      yol: { tur: 'acik', aralik: 3, uclar: 2, nesneAd: 'kat', nesneSekil: 'nokta', toplamYazi: 'toplam 54 basamak', etiketler: ['1. kat', '2. kat', '3. kat', '4. kat'] },
      adimlar: [
        { yazi: 'Ceren 1. kattan 4. kata çıkıyor. Katları sırayla yan yana koyalım: dört kat var.', goster: ['cizgi', 'nokta', 'uc'] },
        { yazi: 'Ama Ceren dört merdiven çıkmadı! Katların ARASINDAKİ merdivenleri sayalım: 1→2, 2→3, 3→4. Yani 3 aralık.', goster: ['cizgi', 'aralik', 'nokta', 'uc'], islem: '4-1' },
        { yazi: 'Bu üç merdivende toplam 54 basamak var ve hepsi eşit.', goster: ['cizgi', 'aralik', 'nokta', 'uc'] },
        { yazi: 'Bir merdivende kaç basamak? 54 basamağı 3 eşit aralığa paylaştırırız.', goster: ['cizgi', 'aralik', 'nokta', 'uc'], islem: '54:3' },
        { yazi: 'Bir kattan diğerine 18 basamak çıkılır. Buradaki tuzak şuydu: kat sayısı 4, aralık sayısı 3. Bölerken kat sayısını değil, aralık sayısını kullandık.', goster: ['cizgi', 'aralik', 'nokta', 'uc'] },
      ],
    },
  ],
};
