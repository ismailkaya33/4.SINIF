// Olayların oluş sırası: zaman bildiren sözcükler, anlatım sırası ile oluş sırası farkı.
// Kazanım T.4.3 — öğretmence onaylandı (2026-12-25). Kaynak: Türkçe Avcı s. 137–142. Yıllık plan: 18. hafta (tarih doğrulanmalı).
// Portal karşılığı: Turkce/olaysirasi.html (Zaman Şeridi Atölyesi) — sayılar ve örnekler bilerek farklı.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Turkce',
  konu: 'Olayların Oluş Sırası',
  baslik: 'Olayların Oluş Sırasını Bulma',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Zaman bildiren sözcükler',
        yonerge: 'Haritada olayların sırasını gösteren sözcükler toplanmıştır. Kesik çizgili kutuları kendin doldur.',
        merkez: 'OLAY SIRASI',
        dallar: [
          { ad: 'En başta olan', alt: ['ilk olarak, önce', '[başlangıçta, en başta]'] },
          { ad: 'Arada olan', alt: ['[sonra, ardından]', 'daha sonra, bu sırada'] },
          { ad: 'En sonda olan', alt: ['en sonunda, son olarak', '[sonunda, en son]'] },
          { ad: 'Zamanı belirten', alt: ['[ertesi gün, o sabah]', 'akşamleyin, geceleyin'] },
        ],
      },
      {
        tur: 'sema',
        baslik: 'Oluş sırasını bulma adımları',
        yonerge: 'Bir metinde olayların sırasını bulurken bu üç adımı izle. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Metni baştan sona oku, olan işleri tek tek belirle.',
          'Zaman bildiren sözcüklerin altını çiz: önce, sonra, ertesi gün...',
          '[Olayları, anlatım sırasına göre değil, gerçekte olduğu sıraya göre numaralandır.]',
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'SIRA',
        sorular: [
          { s: '"Ödevimi bitirdikten sonra oyun oynadım." Hangi iş daha önce olmuştur?', sec: ['Oyun oynamak', 'Ödevi bitirmek', 'İkisi aynı anda'], d: 1 },
          { s: 'Hangi sözcük bir olayın en sonda olduğunu bildirir?', sec: ['başlangıçta', 'bu sırada', 'nihayet'], d: 2 },
          { s: '"Kapıyı çalmadan önce saçımı taradım." Önce olan iş hangisidir?', sec: ['Saçı taramak', 'Kapıyı çalmak', 'Belli değil'], d: 0 },
          { s: '"Dişlerimi fırçaladıktan sonra yattım." Hangi iş daha SONRA olmuştur?', sec: ['Dişleri fırçalamak', 'Yatmak', 'İkisi aynı anda'], d: 1 },
        ],
      },
    ],
    [
      {
        tur: 'metin',
        baslik: 'Okuma parçası: Kar Tatili',
        metin: [
          'Akşam yatarken perdeyi araladım, gökyüzü kapkaranlıktı. Sabah uyandığımda her yer bembeyazdı. Kar gece boyunca yağmıştı.',
          'İlk olarak mutfağa koştum ve anneme müjdeyi verdim. Annem gülerek "Kahvaltını et, sonra bakarsın" dedi. Kahvaltı biterken okuldan telefon geldi: dersler tatil edilmişti. Ardından montumu, atkımı ve eldivenlerimi giydim.',
          'Bahçeye indiğimde komşumuz Tuna çoktan kardan adam yapmaya başlamıştı bile. Daha sonra ikimiz birlikte adama bir havuç burun taktık. En sonunda eve döndük; annem ikimize de sıcak çikolata hazırladı.',
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Metni anla',
        yonerge: 'Yukarıdaki parçayı okuyarak soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Kar ne zaman yağmıştır: anlatıcı uyanmadan önce mi, uyandıktan sonra mı? Nereden anladığını da yaz.', satir: 2,
            cevap: 'Uyanmadan önce yağmıştır. "Kar gece boyunca yağmıştı" cümlesi bunu söyler; anlatıcı sabah uyandığında her yer beyazdı.' },
          { s: 'Tuna kardan adam yapmaya ne zaman başlamıştır: anlatıcı bahçeye inmeden önce mi, sonra mı? Cevabını metinden bir sözcükle destekle.', satir: 2,
            cevap: 'Daha önce başlamıştır. "Çoktan başlamıştı bile" sözü, bu işin anlatıcı bahçeye inmeden önce olduğunu gösterir.' },
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Paragrafı sıraya göre tamamla',
        yonerge: 'Aşağıdaki paragrafı kutudaki sözcüklerle tamamla. Her sözcük bir kez kullanılır.',
        kutu: ['En sonunda', 'İlk olarak', 'Ardından'],
        maddeler: [
          '[İlk olarak] bahçede fidan için bir çukur kazdık.',
          '[Ardından] fidanı çukura yerleştirip köklerini toprakla örttük.',
          'Toprağın üstüne biraz gübre serptik.',
          '[En sonunda] fidanı bol suyla suladık.',
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Sözcükleri ayır',
        yonerge: 'Aşağıdaki sözcükleri doğru sütuna yaz.',
        gruplar: [
          { ad: 'Zaman bildirir (sırayı gösterir)', uyeler: ['az sonra', 'o sırada', 'ertesi hafta', 'bir süre sonra', 'akşamleyin'] },
          { ad: 'Zaman bildirmez', uyeler: ['neşeyle', 'yavaşça', 'heyecanla', 'sabırla'] },
        ],
      },
    ],
  ],
};
