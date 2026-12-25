// Bağlaçlar: anlam ilişkisi ve yazımı.
// Kazanım T.4.4.18 — öğretmence onaylandı (2026-12-25).
// Portal karşılığı: Turkce/baglaclar.html (Köprü Ustaları) — atölye/köprü temalı.
// ÖRNEK AYRIMI: Portaldaki köprü cümleleri yerine okul bahçesi ve kütüphane cümleleri kullanıldı.
// "yada / ya da" ve virgül yazımı portalda da var; burada farklı cümlelerle yineleniyor.
// Kavram haritası yerine akış şeması kullanıldı: haritadaki bağlaç listesi, tablo ve
// sınıflandırma cevaplarını sızdırıyordu. "ya da" doğru yazımı yalnız şifre sorusunda geçer.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Türkçe',
  konu: 'Bağlaçlar',
  baslik: 'Bağlaçlar ve Anlam İlişkileri',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Hangi bağlacı kullanmalıyım?',
        yonerge: 'İki cümleyi birleştirirken şu sırayı izleriz. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'İki cümle arasındaki ilişkiye bak: ekleme mi, karşıtlık mı, sebep mi, seçenek mi?',
          'O ilişkiyi kuran bağlacı seç.',
          '[Cümleyi baştan oku, anlamın bozulmadığını denetle.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Cümledeki bağlacı bul',
        yonerge: 'Her cümledeki bağlacı ve kurduğu anlam ilişkisini yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Cümle', 'Bağlaç', 'Anlam ilişkisi'],
        genislik: ['52%', '18%', '30%'],
        satirlar: [
          ['Bahçeye çıktık ama yağmur başladı.', 'ama', 'Karşıtlık'],
          ['Kütüphaneye uğradım çünkü kitabımı iade edecektim.', '[çünkü]', '[Sebep]'],
          ['Nöbetçi öğrenci koridoru ve merdivenleri kontrol etti.', '[ve]', '[Ekleme]'],
          ['Resim için sulu boya veya pastel boya getirebilirsin.', '[veya]', '[Seçenek]'],
          ['Törende hem şiir okudu hem de şarkı söyledi.', '[hem … hem de]', '[Ekleme]'],
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Cümleleri tamamla',
        yonerge: 'Cümleleri kutudaki bağlaçlarla tamamla. Her bağlaç bir kez kullanılır.',
        kutu: ['üstelik', 'ancak', 'veya', 'çünkü', 'oysa'],
        maddeler: [
          'Defterimi çantamda aradım [ancak] bulamadım.',
          'Beden dersine çıkamadık [çünkü] spor salonu boyanıyordu.',
          'Kantinden süt [veya] ayran alabilirsin.',
          'Ödevini eksiksiz yapmış, [üstelik] çok da düzenli yazmış.',
          'Sınavın kolay olduğunu söylediler, [oysa] sorular hiç de kolay değildi.',
        ],
      },
      {
        tur: 'coktan',
        baslik: 'Doğru bağlacı seç',
        yonerge: 'Cümlenin anlamına uyan bağlacı işaretle.',
        sorular: [
          { s: 'Sınıf kitaplığını düzenledik … eksik kitapları da listeledik.', sec: ['ama', 've', 'oysa'], d: 1 },
          { s: 'Gezi iptal edildi … hava raporunda sağanak yağış görünüyordu.', sec: ['çünkü', 'veya', 'fakat'], d: 0 },
          { s: 'Sunumunu bitirdi … sorulara da tek tek yanıt verdi.', sec: ['yahut', 'üstelik', 'ancak'], d: 1 },
          { s: 'Panoyu hazırlamaya başladık … boyalar bittiği için yarım kaldı.', sec: ['üstelik', 'çünkü', 'fakat'], d: 2 },
          { s: 'Geziye … yürüyerek … servisle gideceğiz; karar yarın verilecek.', sec: ['ya … ya', 'hem … hem', 'ne … ne'], d: 0 },
        ],
      },
    ],
    [
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Bağlaçları görevine göre ayır',
        yonerge: 'Aşağıdaki bağlaçları doğru sütuna yaz.',
        gruplar: [
          { ad: 'Karşıtlık kurar', uyeler: ['ama', 'fakat', 'ancak', 'oysa'] },
          { ad: 'Seçenek sunar', uyeler: ['veya', 'yahut', 'ister … ister', 'ya … ya'] },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'BAĞ',
        sorular: [
          { s: 'Hangi cümlede yazım doğrudur?', sec: ['Kalem yada silgi getir.', 'Kalem ya da silgi getir.', 'Kalem ya, da silgi getir.'], d: 1 },
          { s: 'Hangi cümlede virgül doğru kullanılmıştır?', sec: ['Çanta ve, defter masada duruyor.', 'Çanta, ve defter masada duruyor.', 'Çanta ve defter masada duruyor.'], d: 2 },
          { s: '"Çok çalıştı … yarışı kazanamadı." Boşluğa hangi bağlaç gelmelidir?', sec: ['çünkü', 'veya', 'ama'], d: 2 },
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Bağlaçlar yalnız sözcükleri bağlar, cümleleri bağlayamaz.', false],
          ['Bir cümlede birden çok bağlaç bulunabilir.', true],
          ['"Hem … hem" ifadesi iki şeyden yalnız birini seçtirir.', false],
          ['Bir cümledeki bağlacı değiştirmek cümlenin anlamını da değiştirebilir.', true],
        ],
      },
      {
        tur: 'yaz',
        baslik: 'İki cümleyi birleştir',
        yonerge: 'Verilen iki cümleyi, parantez içindeki anlam ilişkisini kuran bir bağlaçla birleştirip tek cümle olarak yaz.',
        sorular: [
          { s: 'Sabah erkenden kalktım. Servisi kaçırdım. (karşıtlık)', satir: 1,
            cevap: 'Sabah erkenden kalktım ama servisi kaçırdım. ("fakat", "ancak" da olur.)' },
          { s: 'Bugün bahçeye çıkamadık. Zemin çok ıslaktı. (sebep)', satir: 1,
            cevap: 'Bugün bahçeye çıkamadık çünkü zemin çok ıslaktı.' },
          { s: 'Tatilde dedemlere gidebilirim. Teyzemlere gidebilirim. (seçenek)', satir: 1,
            cevap: 'Tatilde dedemlere ya da teyzemlere gidebilirim. ("veya" da olur.)' },
        ],
      },
    ],
  ],
};
