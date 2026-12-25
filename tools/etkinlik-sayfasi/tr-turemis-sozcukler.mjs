// Türemiş sözcükler: kök, yapım eki, çekim ekiyle farkı.
// Kazanım AÇIK — yıllık plandan okunmalı. Portal etkinliği (tools/etkinlik/tr-turemis-sozcukler.mjs)
// "T.4.4" yazıyor, ama T.4.4 Yazma öğrenme alanının başlığıdır, kazanım kodu değildir; alt numarası
// eksik. 2019 Türkçe programında 4. sınıf için kök/yapım eki konusunu doğrudan karşılayan bir
// kazanım bulunamadı; konu kaynak kitaptan (Türkçe Avcı s. 161–166) geliyor olabilir.
// Öğretmen yıllık plandaki kodu söyleyene kadar kâğıda kazanım kodu yazılmaz.
// Portal karşılığı: Turkce/turemissozcukler.html (Sözcük Fidanlığı).
// ÖRNEK AYRIMI: Portal göz/söz/bal/su/yol/taş/kalem/tuz/diş/ekmek ailelerini kullanıyor; bu kâğıt
// kum, çay, süt, kömür, şeker, gazete, çiçek, boya, tat, temiz, dal, köy, çam ailelerini kullanır.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Turkce',
  konu: 'Türemiş Sözcükler',
  baslik: 'Kök ve Ek: Türemiş Sözcükler',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Sözcüğün parçaları',
        yonerge: 'Haritada sözcüğün parçaları ve eklerin iki çeşidi gösterilmiştir. Kesik çizgili kutuları kendin doldur.',
        merkez: 'SÖZCÜK',
        dallar: [
          { ad: 'Kök', alt: ['Anlamlı en küçük parça', '[Örnek: kum, süt, sil-]'] },
          { ad: 'Yapım eki', alt: ['[Yeni bir sözcük türetir]', 'çay + cı → çaycı'] },
          { ad: 'Çekim eki', alt: ['Yeni sözcük türetmez', '[çay + lar → çaylar]'] },
        ],
      },
      {
        tur: 'sema',
        baslik: 'Türemiş mi, değil mi?',
        yonerge: 'Bir sözcüğün türemiş olup olmadığını üç adımda anlarsın. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Önce çekim eklerini ayır: çoğul (-ler), hâl (-den, -a, -de) ve iyelik (-im, -ı) ekleri.',
          'Geriye kalan sözcükte, köke yeni bir anlam katan bir ek var mı, bak.',
          '[Böyle bir ek varsa sözcük türemiştir. Yoksa sözcük kök hâlindedir.]',
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Kökünü ve ekini bul',
        yonerge: 'Her satırdaki sözcüğü kök ve eke ayır, sonra ekin kattığı anlamı yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Sözcük', 'Kök', 'Ek', 'Ekin kattığı anlam'],
        genislik: ['22%', '18%', '16%', '44%'],
        satirlar: [
          ['gazeteci', 'gazete', '-ci', 'Bu işi yapan kişi'],
          ['şekerlik', '[şeker]', '[-lik]', '[İçine o şey konan kap]'],
          ['tatsız', '[tat]', '[-sız]', '[O şeyin olmaması]'],
          ['kömürlük', '[kömür]', '[-lük]', '[O şeyin konduğu yer]'],
        ],
      },
    ],
    [
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Sözcükleri ayır',
        yonerge: 'Aşağıdaki sözcükleri doğru sütuna yaz.',
        gruplar: [
          { ad: 'Kök hâlinde', uyeler: ['dal', 'kum', 'köy', 'çam'] },
          { ad: 'Türemiş (yeni sözcük)', uyeler: ['kumluk', 'köylü', 'çamlık', 'temizlik'] },
          { ad: 'Yalnız çekim eki almış', uyeler: ['dallar', 'kuma', 'köyü', 'çamlar'] },
        ],
      },
      {
        tur: 'bosluk',
        baslik: 'Cümleleri tamamla',
        yonerge: 'Ayraç içinde kök verilmiştir. Köke uygun eki getirip oluşan sözcükle cümleyi tamamla.',
        maddeler: [
          'Evimizin duvarlarını (boya) [boyacı] boyadı.',
          'Dedem çayını (şeker) [şekersiz] içmeyi sever.',
          'Anneme (çiçek) [çiçekçiden] gül aldım.',
          'Bahçedeki (yağmur) [yağmurlu] günlerde dışarı çıkamıyoruz.',
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'KÖK',
        sorular: [
          { s: 'Aşağıdakilerden hangisi TÜREMİŞ bir sözcüktür?', sec: ['dağlar', 'sütçü', 'dağdan'], d: 1 },
          { s: '"Duvarcı" sözcüğünün kökü hangisidir?', sec: ['duvarda', 'duvarı', 'duvar'], d: 2 },
          { s: 'Hangi sözcük yalnız ÇEKİM eki almıştır (yeni sözcük değildir)?', sec: ['sabunluk', 'kapıları', 'kitapçı'], d: 1 },
        ],
      },
      {
        tur: 'labirent',
        genis: true,
        baslik: 'Yalnız türemiş sözcüklerden geçerek çıkışa ulaş',
        yonerge: 'Yalnız TÜREMİŞ sözcüklerin kutularından geçerek GİRİŞ\'ten ÇIKIŞ\'a ulaş. Çekim eki almış sözcükler tuzaktır.',
        sutun: 4,
        satir: 3,
        dogru: ['silgi', 'yağlı', 'odunluk', 'sevinç', 'tatlı', 'balkonlu'],
        yanlis: ['kapılar', 'sınıfta', 'kedim', 'kuşlar', 'camı', 'masaya'],
      },
    ],
  ],
};
