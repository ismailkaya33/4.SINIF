// T.4.3.17. Metnin ana fikri/ana duygusunu belirler. (şiirde ana duygu)
// Türkçe Avcı s. 123–128 "Şiir ve Ana Duygu" — 17. hafta (11–15 Ocak).
// Şiirler bu kâğıt için özgün yazılmıştır; kitaptan alıntı yoktur.
// RESİM bahce-agac.png: Dalları eğilmiş yaşlı bir erik ağacı ve altında duran boş tahta sıra.
export default {
  ders: 'Turkce',
  konu: 'Şiir ve Ana Duygu',
  baslik: 'Şiiri Oku, Duyguyu Bul',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Şiirde nelere bakarım?',
        yonerge: 'Aşağıdaki kavram haritası bir şiiri incelerken baktığımız üç yanı gösteriyor. Kesik çizgili boş kutuları, derste öğrendiklerini hatırlayarak kendin doldur.',
        merkez: 'Bir şiiri incelerken',
        dallar: [
          { ad: 'Yapısına bakarım', alt: ['Dize', '[Kıta]'] },
          { ad: 'Sesine bakarım', alt: ['[Uyak]', 'Ölçü'] },
          { ad: 'Anlamına bakarım', alt: ['Konu', '[Ana duygu]'] },
        ],
      },
      {
        tur: 'metin',
        baslik: 'Şiir 1',
        genis: true,
        metin: [
          'DEDEMİN BAHÇESİ',
          'Erik ağacı yaşlandı, dalları yere eğik,',
          'Altındaki tahta sıra bugün bomboş duruyor.',
          'Dedem orada otururdu, elinde bir bardak çay,',
          'Her bahar o bahçeye yine onu arıyorum.',
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Şiiri inceleyelim',
        yonerge: 'Yukarıdaki şiiri iki kez oku. Soruları cevaplarken şiirden örnek sözcükler göstermeyi unutma.',
        gorsel: 'Baski/_Kaynaklar/Türkçe/Şiir ve Ana Duygu/resim/bahce-agac.png',
        gorselGen: '28mm',
        sorular: [
          {
            s: 'Bu şiir kaç dizeden oluşuyor? Sayarak yaz ve şiirin konusunun ne olduğunu bir cümleyle söyle.',
            satir: 2,
            cevap: 'Şiir 4 dizeden oluşuyor. Konusu, dedesinin bahçesini ve dedesini anan bir torunun anlattıklarıdır.',
          },
          {
            s: 'Bu şiirin ana duygusu nedir? Cevabını, bu duyguyu hissettiren en az iki sözcüğü göstererek açıkla.',
            satir: 3,
            cevap: 'Ana duygu özlemdir. "Bomboş duruyor" ve "yine onu arıyorum" sözleri, artık orada olmayan birinin arandığını gösterir.',
          },
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Doğru sözcüğü yerine yaz',
        yonerge: 'Aşağıdaki cümlelerde eksik bırakılan yerleri, kutudaki sözcüklerden uygun olanını seçerek tamamla. Her sözcük bir kez kullanılacak.',
        kutu: ['dize', 'kıta', 'uyak', 'ana duygu', 'konu'],
        maddeler: [
          'Şiirin her satırına [dize] denir.',
          'Dizelerin oluşturduğu kümeye [kıta] denir.',
          'Dize sonlarındaki ses benzerliğine [uyak] denir.',
          'Şiirin neden söz ettiğini söylersek şiirin [konu] sunu söylemiş oluruz.',
          'Şiiri okuyunca içimizde uyanan duyguya şiirin [ana duygu] su denir.',
        ],
      },
    ],
    [
      {
        tur: 'metin',
        baslik: 'Şiir 2',
        genis: true,
        metin: [
          'İLK KAR',
          'Perdeyi araladım, bahçe bembeyaz olmuş,',
          'Botlarımı giydim, kapıdan fırladım.',
          'Kardan adamın burnu havuç, gözleri düğme,',
          'Üşüdüm ama içim kıpır kıpır, gülüyorum.',
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli sözcüğü bul',
        yonerge: 'Aşağıdaki soruların hepsi yukarıdaki iki şiirle ilgilidir. Her soruda doğru seçeneği işaretle, sonra doğru seçeneklerin harflerini sırayla kutulara yazarak gizli sözcüğü bul.',
        kelime: 'DİZE',
        sorular: [
          { s: '"İlk Kar" şiirinin ana duygusu aşağıdakilerden hangisidir?', sec: ['Sevinç', 'Korku', 'Pişmanlık'], d: 0 },
          { s: '"Dedemin Bahçesi" şiirinde anlatılan bahçe bugün nasıldır?', sec: ['Kalabalıktır', 'Yeni dikilmiştir', 'Boş ve sessizdir'], d: 2 },
          { s: 'Bir şiirin ana duygusunu bulmak için ne yaparız?', sec: ['Kıtaları sayarız', 'Şiirin tamamını okuyup duygu taşıyan sözcüklere bakarız', 'Yalnız başlığı okuruz'], d: 1 },
          { s: 'Aşağıdakilerden hangisi bir ana duygu olamaz?', sec: ['Umut', 'Özlem', 'Kardan adam'], d: 2 },
        ],
      },
      {
        tur: 'eslestir',
        genis: true,
        baslik: 'Dizeyi duygusuyla eşleştir',
        yonerge: 'Soldaki sütunda ayrı ayrı dizeler, sağdaki sütunda duygular yazılıdır. Her dizenin karşısındaki kutuya, o dizenin okuyanda uyandırdığı duygunun harfini yaz.',
        ciftler: [
          ['Zil çaldı, bahçeye koştuk hep birden.', 'Coşku'],
          ['Mektubun hâlâ çekmecemde duruyor.', 'Özlem'],
          ['Karanlıkta bir dal cama vurdu.', 'Korku'],
          ['Yarın yine deneyeceğim, biliyorum.', 'Umut'],
        ],
        fazla: ['Şaşkınlık'],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Aşağıdaki cümleleri oku. Doğru olanların başına D, yanlış olanların başına Y yaz.',
        maddeler: [
          ['Bir şiirin ana duygusu, şiirin tamamı okunarak bulunur.', true],
          ['Şiirin kaç kıtadan oluştuğuna bakarak ana duyguyu buluruz.', false],
          ['Şiirin konusu ile ana duygusu aynı şeydir.', false],
          ['Şairin seçtiği sözcükler, şiirin duygusunu okuyana taşır.', true],
        ],
      },
    ],
  ],
};
