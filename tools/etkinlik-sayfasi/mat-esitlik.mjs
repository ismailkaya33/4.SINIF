// M.4.1.5.7. Aralarında eşitlik durumu olan iki matematiksel ifadeden birinde verilmeyen değeri belirler.
// M.4.1.5.8. Eşit olmayan iki ifadenin eşit olması için yapılması gereken işlemleri açıklar.
// Yıllık plan: 17. hafta (11–15 Ocak), 3. Ünite.
// RESİM terazi-agirlik.png: Eşit kollu terazi; sol kefesinde üç adet aynı boyda silindir ağırlık, sağ kefesinde tek büyük ağırlık.
// RESİM un-paketi.png: Yan yana dizilmiş altı küçük un paketi ve yanlarında büyük bir un çuvalı.
export default {
  ders: 'Matematik',
  konu: 'Eşitlik',
  baslik: 'Denge Atölyesi: Eşitlik',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Dengesi bozulan bir eşitliği onarma yolu',
        yonerge: 'Aşağıdaki akış şeması, iki yanı eşit olmayan bir ifadeyi eşitlerken izlediğimiz yolu gösteriyor. Boş bırakılan kutuları, derste konuştuğumuz adımları hatırlayarak kendin doldur.',
        yon: 'asagi',
        adimlar: [
          'Sol yanın değerini hesapla.',
          'Sağ yanın değerini hesapla.',
          '[İki değeri karşılaştır, hangisi ağır bul.]',
          'Çıkarma yaparak iki değer arasındaki farkı bul.',
          '[Farkı hafif yana ekle ya da ağır yandan çıkar.]',
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Verilmeyen değeri bul',
        yonerge: 'Aşağıdaki eşitliklerin her birinde bir sayı eksiktir. Önce eşittir işaretinin iki yanını hesapla, sonra eşitliğin sağlanması için gereken sayıyı kelime havuzundan seçip boşluğa yaz.',
        kutu: ['7', '33', '50', '80', '85', '100'],
        maddeler: [
          '45 + 38 = 50 + [33]',
          '7 × 9 = 70 − [7]',
          '1 200 : 4 = 250 + [50]',
          '125 × 4 = 420 + [80]',
          '860 − 275 = 500 + [85]',
          '36 × 25 = 800 + [100]',
        ],
      },
      {
        tur: 'tablo',
        baslik: 'Terazi dengede mi?',
        yonerge: 'Tabloda dört ifade var. Her satırda önce sol yanın, sonra sağ yanın değerini hesapla. İki değer aynıysa "Evet", değilse "Hayır" yaz. Son sütuna, terazinin dengeye gelmesi için yapılması gereken işlemi yaz.',
        basliklar: ['İfade', 'Sol yan', 'Sağ yan', 'Dengede mi?', 'Dengelemek için gereken işlem'],
        satirlar: [
          ['48 + 27 ile 60 + 10', '[75]', '[70]', '[Hayır]', '[Sağ yana 5 eklenir]'],
          ['9 × 8 ile 60 + 12', '[72]', '[72]', '[Evet]', '[Gerekmez]'],
          ['1 500 : 5 ile 250 + 40', '[300]', '[290]', '[Hayır]', '[Sağ yana 10 eklenir]'],
          ['15 × 12 ile 200 − 30', '[180]', '[170]', '[Hayır, dengede değil]', '[Sağ yana 10 daha eklenir]'],
        ],
        ortala: true,
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Terazi problemleri',
        yonerge: 'Problemleri dikkatle oku. Verilenleri ve isteneni belirledikten sonra işlemini çözüm alanına yap, sonucu cümleyle yaz.',
        sorular: [
          {
            s: 'Zeynep, eşit kollu terazinin sol kefesine 250 gramlık üç ağırlık koydu. Sağ kefede ise 480 gramlık tek bir ağırlık duruyor. Terazinin dengeye gelmesi için sağ kefeye kaç gramlık ağırlık daha konmalıdır?',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitlik/resim/terazi-agirlik.png',
            gorselGen: '24mm',
            yer: 36,
            cozum: '250 × 3 = 750 gram (sol kefe)\n750 − 480 = 270 gram',
            cevap: 'Sağ kefeye 270 gramlık ağırlık daha konmalıdır.',
          },
          {
            s: 'Bir fırında terazinin sol kefesine 6 paket un, sağ kefesine 12 kilogramlık bir çuval kondu ve terazi dengede kaldı. Paketlerin hepsi aynı ağırlıktadır. Bir paket unun kaç kilogram olduğunu bulduktan sonra, sol kefeye 9 paket un konsaydı sağ kefeye kaç kilogram konması gerekeceğini de hesapla.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Eşitlik/resim/un-paketi.png',
            gorselGen: '24mm',
            yer: 40,
            cozum: '12 : 6 = 2 kilogram (bir paket)\n9 × 2 = 18 kilogram',
            cevap: 'Bir paket un 2 kilogramdır; 9 paket için sağ kefeye 18 kilogram konmalıdır.',
          },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Eşitlik şifresi',
        yonerge: 'Her soruda doğru olan seçeneği işaretle, sonra doğru seçeneklerin harflerini sırayla aşağıdaki kutulara yazarak gizli kelimeyi bul.',
        kelime: 'DENK',
        sorular: [
          { s: 'Eşittir işareti bir ifadede neyi anlatır?', sec: ['Sonucu buraya yaz', 'İki yanın değeri aynıdır', 'Soldaki sayı büyüktür'], d: 1 },
          { s: 'Bir eşitliğin sol yanına 30 eklenirse eşitliğin bozulmaması için ne yapılmalıdır?', sec: ['Sağ yandan 30 çıkarılmalı', 'Hiçbir şey yapılmamalı', 'Sağ yana da 30 eklenmeli'], d: 2 },
          { s: 'Sol yanı 420, sağ yanı 395 olan bir terazide denge nasıl kurulur?', sec: ['Sağ yana 25 eklenir', 'Sol yana 25 eklenir', 'Sağ yandan 25 çıkarılır'], d: 0 },
          { s: 'İki yanı eşit olmayan bir ifadede dengeyi kurmak için önce ne yapılır?', sec: ['İki yanın farkı çıkarma ile bulunur', 'İki yan toplanır', 'Sol yan ikiye bölünür'], d: 0 },
        ],
      },
    ],
  ],
};

