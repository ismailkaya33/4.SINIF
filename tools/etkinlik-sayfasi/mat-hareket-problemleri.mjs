// Hareket problemleri: hız, yol, zaman ilişkisi.
// Kazanım: MEB 4. sınıf programında hız ile ilgili ayrı bir kazanım YOKTUR (hız konusu üst sınıflardadır).
// Bu kâğıt, M.4.1.4.6 ve M.4.1.5.6 (çarpma/bölme gerektiren problemler) kapsamında ZENGİNLEŞTİRME olarak
// hazırlanmıştır (öğretmen isteği, 2026-12-24). Sayılar 4. sınıf düzeyinde tutulmuştur. DOĞRULANMALI.
// RESİM servis-otobus.png: Yol üzerinde giden bir okul servisi, arkasında yol çizgileri ve bir yön tabelası.
// RESİM bisiklet-parkur.png: Kask takmış bir çocuk bisikletiyle parkurda, yanında başlangıç-bitiş direkleri.
// RESİM tren-istasyon.png: Peronda duran bir yolcu treni ve istasyon saati.
// RESİM yuruyus-patika.png: Sırt çantalı iki yürüyüşçü, patikada mesafe taşı.
export default {
  ders: 'Matematik',
  konu: 'Hareket Problemleri',
  baslik: 'Hareket Problemleri: Hız, Yol, Zaman',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Hız, yol ve zaman birbirine nasıl bağlı?',
        yonerge: 'Haritada üç büyüklüğün ne anlama geldiği ve birbirinden nasıl bulunduğu yazılıdır. Kesik çizgili kutuları kendin doldur.',
        merkez: 'Yol = Hız × Zaman',
        dallar: [
          { ad: 'Hız', alt: ['Bir saatte alınan yol', 'Hız =', '[Yol : Zaman]'] },
          { ad: 'Yol', alt: ['Gidilen toplam uzaklık', 'Yol =', 'Hız × Zaman'] },
          { ad: 'Zaman', alt: ['Yolda geçen süre', 'Zaman =', '[Yol : Hız]'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Üçlü tabloyu tamamla',
        yonerge: 'Her satırda iki büyüklük verilmiştir; üçüncüsünü bul ve hangi işlemi yaptığını yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Araç', 'Hız (saatte)', 'Zaman', 'Yol', 'Yaptığım işlem'],
        genislik: ['20%', '18%', '14%', '18%', '30%'],
        satirlar: [
          ['Traktör', '20 km', '4 saat', '80 km', '20 × 4 → 80'],
          ['Vapur', '35 km', '[3 saat]', '105 km', '[105 : 35 → 3]'],
          ['Kamyon', '[55 km]', '6 saat', '330 km', '[330 : 6 → 55]'],
        ],
      },
      {
        tur: 'sema',
        baslik: 'Hareket problemini çözme adımları',
        yonerge: 'Her hareket probleminde aşağıdaki sırayı izle. Son kutuyu kendin tamamla.',
        yon: 'saga',
        adimlar: [
          'Verilen iki büyüklüğü işaretle: hız mı, yol mu, zaman mı?',
          'Hangi büyüklüğün istendiğini yaz.',
          '[Yol isteniyorsa çarp; hız ya da zaman isteniyorsa böl.]',
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Doğru eşleşmeden geç',
        yonerge: 'Her kutuda bir hareket problemi ve cevabı yazılıdır. Cevabı doğru olan kutulardan geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş.',
        sutun: 4,
        satir: 3,
        dogru: [
          'Saatte 40 km, 3 saat → 120 km',
          'Saatte 70 km, 2 saat → 140 km',
          '240 km yol, 4 saat → saatte 60 km',
          '150 km yol, saatte 50 km → 3 saat',
          'Saatte 25 km, 4 saat → 100 km',
          '270 km yol, saatte 90 km → 3 saat',
        ],
        yanlis: [
          'Saatte 30 km, 5 saat → 35 km',
          '200 km yol, 4 saat → saatte 196 km',
          'Saatte 20 km, 6 saat → 26 km',
          '320 km yol, saatte 80 km → 240 saat',
          'Saatte 45 km, 2 saat → 47 km',
          '360 km yol, 4 saat → saatte 356 km',
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Hareket problemleri çözelim',
        yonerge: 'Problemleri okuduktan sonra önce hangi iki büyüklüğün verildiğini, sonra hangisinin istendiğini yaz. İşlemini ve kısa açıklamanı çözüm alanına yaz.',
        sorular: [
          {
            s: 'Bir okul servisi saatte 60 kilometre hızla gitmektedir. Servis, aynı hızla 3 saat boyunca yol almıştır. Servisin bu sürede toplam kaç kilometre yol aldığını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Hareket Problemleri/resim/servis-otobus.png',
            gorselGen: '22mm',
            verilen: 'Hız: saatte 60 km, Zaman: 3 saat',
            istenen: 'Alınan yol',
            yer: 20,
            cozum: 'Saatte 60 km giden araç her saat 60 km yol alır. 3 saatte alacağı yol: 60 × 3 = 180 km.',
            cevap: '180 km',
          },
          {
            s: 'Deniz, bisikletiyle bir parkurda saatte 15 kilometre hızla gitmektedir. Deniz\'in gideceği parkurun uzunluğu 75 kilometredir. Deniz\'in bu parkuru aynı hızla kaç saatte bitireceğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Hareket Problemleri/resim/bisiklet-parkur.png',
            gorselGen: '22mm',
            verilen: 'Yol: 75 km, Hız: saatte 15 km',
            istenen: 'Geçen zaman',
            yer: 20,
            cozum: 'Her saat 15 km gidiliyor. 75 kilometrenin içinde kaç tane 15 km olduğunu buluruz: 75 : 15 = 5 saat.',
            cevap: '5 saat',
          },
          {
            s: 'Bir yolcu treni iki şehir arasındaki 480 kilometrelik yolu 6 saatte tamamlamıştır. Tren yol boyunca aynı hızla gitmiştir. Trenin saatteki hızının kaç kilometre olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Hareket Problemleri/resim/tren-istasyon.png',
            gorselGen: '22mm',
            verilen: 'Yol: 480 km, Zaman: 6 saat',
            istenen: 'Saatteki hız',
            yer: 20,
            cozum: 'Hız, bir saatte alınan yoldur. Toplam yolu süreye böleriz: 480 : 6 = 80. Tren saatte 80 km gitmiştir.',
            cevap: 'Saatte 80 km',
          },
          {
            s: 'Bir yürüyüş grubu saatte 4 kilometre hızla yürümektedir. Grup önce 3 saat yürümüş, sonra 1 saat dinlenmiş, ardından yine aynı hızla 2 saat daha yürümüştür. Grubun gün boyunca toplam kaç kilometre yürüdüğünü bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Hareket Problemleri/resim/yuruyus-patika.png',
            gorselGen: '22mm',
            verilen: 'Hız: saatte 4 km, Yürünen süre: 3 saat ve 2 saat',
            istenen: 'Toplam yol',
            yer: 20,
            cozum: 'Dinlenme sırasında yol alınmaz, bu yüzden 1 saat hesaba katılmaz. Yürünen süre 3 + 2 = 5 saattir. Toplam yol: 4 × 5 = 20 km.',
            cevap: '20 km',
          },
        ],
      },
    ],
  ],
};
