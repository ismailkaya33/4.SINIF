// Tekrar eden örüntü ve takvim problemleri (sıradaki nesneyi ve günü bulma).
// Kazanım: M.4.1.1.6 (sayı örüntüleri; docs/HAZIRLAMA-PLANI-2026-12-02.md ile doğrulandı) ve zaman ölçme
// (yıl, ay, hafta, gün) kazanımı — zaman ölçme kodu DOĞRULANMALI, yıllık plandan bakılacak.
// Çözüm yolu bölme işleminin KALANINA dayanır (M.4.1.5.1–5.2 ile bağlantılı).
// RESİM boncuk-kolye.png: Üç renkli boncukların sırayla dizildiği yarım bitmiş bir kolye ipi.
// RESİM duvar-takvimi.png: Duvarda asılı bir ay takvimi, bir günü işaretli.
// RESİM bayrak-dizisi.png: İpe sırayla asılmış üçgen süsler, iki çeşidi dönüşümlü.
// RESİM nobet-cizelgesi.png: Sınıf panosunda haftalık nöbetçi çizelgesi kâğıdı.
export default {
  ders: 'Matematik',
  konu: 'Örüntü ve Takvim Problemleri',
  baslik: 'Tekrar Eden Örüntü ve Takvim Problemleri',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Sıradakini bulmanın yolu: kalan',
        yonerge: 'Tekrar eden bir örüntüde çok ileriki sırayı bulmak için baştan saymaya gerek yoktur. Aşağıdaki adımlar kısa yolu gösteriyor; son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Örüntünün kaç öğede bir tekrar ettiğini bul; buna grup uzunluğu diyelim.',
          'Sorulan sıra numarasını grup uzunluğuna böl.',
          'Kalana bak: kalan kaçsa, grubun o sıradaki öğesi cevaptır.',
          '[Kalan sıfırsa cevap grubun en son öğesidir.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Kalanı bul, sıradakini söyle',
        yonerge: 'Örüntü: kırmızı – sarı – mavi (3 öğede bir tekrar ediyor). Her satırda sorulan sıra için bölme yap, kalana göre rengi yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Kaçıncı boncuk?', 'İşlem', 'Kalan', 'Hangi renk?'],
        genislik: ['24%', '28%', '18%', '30%'],
        satirlar: [
          ['17. boncuk', '17 : 3 → bölüm 5, kalan 2', '2', 'Sarı'],
          ['25. boncuk', '[25 : 3 → bölüm 8, kalan 1]', '[1]', '[Kırmızı]'],
          ['30. boncuk', '[30 : 3 → bölüm 10, kalan 0]', '[0]', '[Mavi]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'GÜN',
        sorular: [
          { s: 'Kırmızı-sarı-mavi örüntüsünde 29. boncuk hangi renktir?', sec: ['Mavi', 'Kırmızı', 'Sarı'], d: 2 },
          { s: 'Bugün perşembe ise 23 gün sonra hangi gündür?', sec: ['Pazar', 'Cumartesi', 'Pazartesi'], d: 1 },
          { s: '5 öğeli bir örüntüde 60. sıradaki öğe grubun kaçıncı öğesidir?', sec: ['5.', '1.', '2.'], d: 0 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Örüntü ve takvim problemleri',
        yonerge: 'Her problemde önce kaç öğede ya da kaç günde bir tekrar olduğunu yaz, sonra bölme işlemini yap ve kalana bakarak cevabı bul.',
        sorular: [
          {
            s: 'Selin bir kolye yapmaktadır. Kolyedeki boncukları sırasıyla kırmızı, sarı, mavi, yeşil renklerini tekrarlayarak dizmektedir. Selin\'in dizdiği 43. boncuğun hangi renk olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Örüntü ve Takvim Problemleri/resim/boncuk-kolye.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Örüntü 4 öğede bir tekrar ediyor. 43 : 4 işleminde bölüm 10, kalan 3\'tür. Kalan 3 olduğu için gruptaki 3. renk olan mavi gelir.',
            cevap: 'Mavi',
          },
          {
            s: 'Bir sınıfın panosuna üçgen süsler sırasıyla sarı, sarı, yeşil olacak şekilde asılmaktadır. Panoya toplam 51 süs asılmıştır. Panodaki 51. süsün hangi renk olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Örüntü ve Takvim Problemleri/resim/bayrak-dizisi.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Örüntü 3 öğede bir tekrar ediyor: sarı, sarı, yeşil. 51 : 3 işleminde bölüm 17, kalan 0\'dır. Kalan sıfır olduğu için cevap grubun son öğesi olan yeşildir.',
            cevap: 'Yeşil',
          },
          {
            s: 'Bugün günlerden salıdır. Bir okul gezisi bugünden 40 gün sonra yapılacaktır. Gezinin haftanın hangi gününe denk geldiğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Örüntü ve Takvim Problemleri/resim/duvar-takvimi.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Günler 7 günde bir tekrar eder. 40 : 7 işleminde bölüm 5, kalan 5\'tir. Salıdan 5 gün ileri sayarız: çarşamba, perşembe, cuma, cumartesi, pazar.',
            cevap: 'Pazar',
          },
          {
            s: 'Bir sınıfta nöbetçi öğrenciler Ada, Bora, Ceren, Demir, Ela sırasıyla ve bu sıra tekrar ederek görev almaktadır. İlk nöbeti Ada tutmuştur. 68. nöbeti hangi öğrencinin tutacağını bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Örüntü ve Takvim Problemleri/resim/nobet-cizelgesi.png',
            gorselGen: '22mm',
            yer: 20,
            cozum: 'Sıra 5 kişide bir tekrar eder. 68 : 5 işleminde bölüm 13, kalan 3\'tür. Sıradaki 3. öğrenci Ceren\'dir.',
            cevap: 'Ceren',
          },
        ],
      },
    ],
  ],
};
