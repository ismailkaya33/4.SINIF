// Kat problemleri (toplam–kat, fark–kat, fazlalıklı/eksikli kat).
// Kazanım: M.4.1.4.6 (çarpma gerektiren problemler) + M.4.1.5.6 (bölme gerektiren problemler) — DOĞRULANMALI.
// Not: "kat problemi" MEB 4. sınıf programında ayrı bir kazanım değildir; çarpma-bölme problemlerinin
// bir çözüm stratejisi olarak zenginleştirme amacıyla işlenir (öğretmen isteği, 2026-12-24).
// RESİM bilye-kavanoz.png: Yan yana iki cam kavanoz, birinde az birinde çok bilye; önünde iki çocuk eli.
// RESİM kitap-rafi.png: İki raflı kitaplık, alt rafta kitaplar sık, üst rafta seyrek dizili.
// RESİM kumbara-ikili.png: Yan yana iki kumbara, birinin üstünde küçük bir madeni para yığını.
// RESİM sinif-fidan.png: Bir öğrenci grubunun taşıdığı fidan saksıları, yerde iki ayrı küme.
// İstem ve kurallar: docs/codex-brif-problem-turleri.md
export default {
  ders: 'Matematik',
  konu: 'Kat Problemleri',
  baslik: 'Kat Problemleri',
  sayfalar: [
    [
      {
        tur: 'html',
        genis: true,
        baslik: 'Şerit şema: "katı" ne demek?',
        yonerge: 'Bir sayı diğerinin kaç katıysa, o kadar eşit şeritle gösterilir.',
        html: `<div style="display:flex;gap:4mm;justify-content:space-between">
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">1) Toplam verilmiş</div>
<svg viewBox="0 0 200 86" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<rect x="6" y="8" width="38" height="20"/><text x="25" y="22" font-size="11" text-anchor="middle" stroke="none" fill="#222">1</text>
<rect x="6" y="40" width="38" height="20"/><rect x="44" y="40" width="38" height="20"/><rect x="82" y="40" width="38" height="20"/>
<path d="M128 18 L140 18"/><path d="M128 50 L140 50"/>
</g><text x="130" y="22" font-size="10" fill="#222">1 şerit</text><text x="130" y="54" font-size="10" fill="#222">3 şerit</text>
<text x="6" y="78" font-size="10" fill="#222">Toplam 4 eşit şerittir: toplam : 4</text></svg></div>
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">2) Fark verilmiş</div>
<svg viewBox="0 0 200 86" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<rect x="6" y="8" width="38" height="20"/><text x="25" y="22" font-size="11" text-anchor="middle" stroke="none" fill="#222">1</text>
<rect x="6" y="40" width="38" height="20"/><rect x="44" y="40" width="38" height="20"/><rect x="82" y="40" width="38" height="20"/><rect x="120" y="40" width="38" height="20"/>
<path d="M44 66 L158 66"/>
</g><text x="164" y="54" font-size="10" fill="#222">4 şerit</text>
<text x="6" y="80" font-size="10" fill="#222">Fark 3 eşit şerittir: fark : 3</text></svg></div>
<div style="flex:1"><div style="font-weight:700;font-size:10pt;margin-bottom:1mm">3) Fazlası / eksiği var</div>
<svg viewBox="0 0 200 86" style="width:100%;max-height:20mm"><g stroke="#222" stroke-width="1.4" fill="none">
<rect x="6" y="8" width="38" height="20"/><text x="25" y="22" font-size="11" text-anchor="middle" stroke="none" fill="#222">1</text>
<rect x="6" y="40" width="38" height="20"/><rect x="44" y="40" width="38" height="20"/>
<rect x="82" y="40" width="22" height="20" fill="#ddd"/>
</g><text x="110" y="54" font-size="10" fill="#222">fazla</text>
<text x="6" y="78" font-size="10" fill="#222">Önce fazlayı çıkar, sonra böl.</text></svg></div>
</div>`,
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Hangi sayıya bölmeliyim?',
        yonerge: 'Sütunlara şerit adedini yaz, sonra bir şeridin değerini bul. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Problemde verilen', 'Küçük sayı', 'Büyük sayı', 'Kaç eşit şerit?', 'Bir şerit kaç eder?'],
        genislik: ['30%', '14%', '14%', '18%', '24%'],
        satirlar: [
          ['Toplamları 96, biri diğerinin 3 katı', '1 şerit', '3 şerit', '4', '96 : 4 → 24'],
          ['Toplamları 140, biri diğerinin 4 katı', '1 şerit', '[4 şerit]', '[5]', '[140 : 5 → 28]'],
        ],
      },
      {
        tur: 'kavram',
        baslik: 'Üç kat problemi, üç farklı yol',
        yonerge: 'Kesik çizgili kutuları kendin doldur.',
        merkez: 'Kat problemleri',
        dallar: [
          { ad: 'Toplam verilmiş', alt: ['Toplamı böl', '[1 + kat sayısı]'] },
          { ad: 'Fark verilmiş', alt: ['Farkı böl', '[kat sayısı − 1]'] },
          { ad: 'Fazlalıklı / eksikli', alt: ['Fazlayı çıkar, eksiği ekle', '[Sonra böl]'] },
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yan yana yazdığında gizli bir kelime çıkar.',
        kelime: 'KAT',
        sorular: [
          { s: 'İki sayının toplamı 60, büyük sayı küçüğün 2 katıdır. Küçük sayı kaçtır?', sec: ['30', '20', '15'], d: 1 },
          { s: 'İki sayının farkı 45, büyük sayı küçüğün 4 katıdır. Küçük sayı kaçtır?', sec: ['15', '9', '11'], d: 0 },
          { s: 'Toplamları 70 olan iki sayıdan biri diğerinin 4 katıdır. Büyük sayı kaçtır?', sec: ['14', '50', '56'], d: 2 },
        ],
      },
    ],
    [
      {
        tur: 'problem',
        baslik: 'Dört çeşit kat problemi',
        yonerge: 'Problemi okuduktan sonra önce şeridini çiz, sonra işlemini yaz ve hangi işlemi neden yaptığını cümleyle açıkla.',
        sorular: [

          {
            s: 'Elif ile Mert\'in kavanozlarındaki bilyelerin toplamı 84 tanedir. Mert\'in bilye sayısı, Elif\'in bilye sayısının tam 3 katı kadardır. Elif\'in ve Mert\'in kaçar bilyesi olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kat Problemleri/resim/bilye-kavanoz.png',
            gorselGen: '24mm',
            yer: 20,
            cozum: 'Elif 1 şerit, Mert 3 şerit olsun. Toplam 4 şerittir: 84 : 4 = 21. Elif\'in 21 bilyesi vardır. Mert\'in bilye sayısı 21 × 3 = 63\'tür.',
            cevap: 'Elif 21, Mert 63 bilye',
          },
          {
            s: 'Bir kitaplığın alt rafındaki kitap sayısı, üst rafındaki kitap sayısının 5 katıdır. Alt rafta, üst raftan 96 kitap daha fazla bulunmaktadır. Üst rafta ve alt rafta kaçar kitap olduğunu bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kat Problemleri/resim/kitap-rafi.png',
            gorselGen: '24mm',
            yer: 20,
            cozum: 'Üst raf 1 şerit, alt raf 5 şerittir. Aradaki fark 5 − 1 = 4 şerit eder ve bu fark 96 kitaptır: 96 : 4 = 24. Üst rafta 24 kitap vardır. Alt rafta 24 × 5 = 120 kitap vardır.',
            cevap: 'Üst raf 24, alt raf 120 kitap',
          },

          {
            s: 'İki kumbarada toplam 158 lira birikmiştir. Büyük kumbaradaki para, küçük kumbaradaki paranın 3 katından 14 lira fazladır. Her iki kumbarada kaçar lira biriktiğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kat Problemleri/resim/kumbara-ikili.png',
            gorselGen: '24mm',
            yer: 20,
            cozum: 'Fazla olan 14 lirayı toplamdan çıkaralım: 158 − 14 = 144. Geriye 1 + 3 = 4 eşit şerit kalır: 144 : 4 = 36. Küçük kumbarada 36 lira vardır. Büyük kumbarada 36 × 3 + 14 = 108 + 14 = 122 lira vardır.',
            cevap: 'Küçük 36 lira, büyük 122 lira',
          },
          {
            s: 'Bir okulun iki sınıfı birlikte toplam 112 fidan dikmiştir. 4/D sınıfının diktiği fidan sayısı, 4/A sınıfının diktiği fidan sayısının 2 katından 8 eksiktir. Her iki sınıfın kaçar fidan diktiğini bulunuz.',
            gorsel: 'Baski/_Kaynaklar/Matematik/Kat Problemleri/resim/sinif-fidan.png',
            gorselGen: '24mm',
            yer: 20,
            cozum: 'Eksik olan 8 fidanı toplama ekleyelim: 112 + 8 = 120. Böylece 1 + 2 = 3 eşit şerit olur: 120 : 3 = 40. 4/A sınıfı 40 fidan dikmiştir. 4/D sınıfı 40 × 2 − 8 = 80 − 8 = 72 fidan dikmiştir.',
            cevap: '4/A 40 fidan, 4/D 72 fidan',
          },
        ],
      },
    ],
  ],
  // Tahtada ders başında gösterilen somutlaştırılmış örnek çözümler (öğretmenin isteği 2026-12-25).
  // Yalnız tahta sürümünde görünür; basılı kâğıda girmez.
  tahtaAnlatim: [
    {
      baslik: '1) Toplam verilmişse',
      s: 'Elif ile Mert\'in kavanozlarındaki bilyelerin toplamı 84 tanedir. Mert\'in bilye sayısı, Elif\'in bilye sayısının tam 3 katıdır. Elif\'in ve Mert\'in kaçar bilyesi vardır?',
      serit: { birimAd: 'bilye', satirlar: [{ ad: 'Elif', birim: 1 }, { ad: 'Mert', birim: 3 }], toplam: 84 },
      adimlar: [
        { yazi: 'Elif\'in bilyelerini bir şeritle gösterelim. Bu şeridin kaç bilye olduğunu henüz bilmiyoruz.', goster: ['satir0'] },
        { yazi: 'Mert\'inki Elif\'in 3 katı. Demek ki aynı şeritten üç tane çiziyoruz.', goster: ['satir0', 'satir1'] },
        { yazi: 'İkisi birlikte 1 + 3 = 4 eşit şerit eder. Bu dört şerit hep birlikte 84 bilyedir.', goster: ['satir0', 'satir1', 'toplam'] },
        { yazi: 'Bir şerit kaç bilye? 84 bilyeyi 4 eşit şeride paylaştırırız.', goster: ['satir0', 'satir1', 'toplam'], islem: '84:4' },
        { yazi: 'Bir şerit 21 bilye. Elif\'in 21 bilyesi var. Mert\'inki üç şerit olduğu için 21 × 3 = 63 bilye.', goster: ['satir0', 'satir1', 'birim'], islem: '21x3' },
      ],
    },
    {
      baslik: '2) Fark verilmişse',
      s: 'Bir kitaplığın alt rafındaki kitap sayısı, üst rafındaki kitap sayısının 5 katıdır. Alt rafta, üst raftan 96 kitap daha fazla vardır. Üst rafta ve alt rafta kaçar kitap vardır?',
      serit: { birimAd: 'kitap', satirlar: [{ ad: 'Üst raf', birim: 1 }, { ad: 'Alt raf', birim: 5 }], fark: 96 },
      adimlar: [
        { yazi: 'Üst raftaki kitapları bir şeritle gösterelim.', goster: ['satir0'] },
        { yazi: 'Alt raf üst rafın 5 katı. Aynı şeritten beş tane çiziyoruz.', goster: ['satir0', 'satir1'] },
        { yazi: 'Burada toplam verilmemiş, FARK verilmiş. Alt rafın fazlası 5 − 1 = 4 şerittir. İşte bu 4 şerit 96 kitaptır.', goster: ['satir0', 'satir1', 'fark'] },
        { yazi: 'Bir şerit kaç kitap? 96 kitabı 4 eşit şeride paylaştırırız.', goster: ['satir0', 'satir1', 'fark'], islem: '96:4' },
        { yazi: 'Bir şerit 24 kitap. Üst rafta 24 kitap var. Alt raf beş şerit olduğu için 24 × 5 = 120 kitap.', goster: ['satir0', 'satir1', 'birim'], islem: '24x5' },
      ],
    },
    {
      baslik: '3) Katından FAZLA ise',
      s: 'İki kumbarada toplam 158 lira birikmiştir. Büyük kumbaradaki para, küçük kumbaradaki paranın 3 katından 14 lira fazladır. Her iki kumbarada kaçar lira vardır?',
      serit: { birimAd: 'lira', satirlar: [{ ad: 'Küçük', birim: 1 }, { ad: 'Büyük', birim: 3, ek: 14 }], toplam: 158 },
      adimlar: [
        { yazi: 'Küçük kumbaradaki parayı bir şeritle gösterelim.', goster: ['satir0'] },
        { yazi: 'Büyük kumbara önce üç şerit: küçüğün 3 katı.', goster: ['satir0', 'satir1'] },
        { yazi: 'Ama "3 katından 14 lira fazla" diyor. Üç şeridin sonuna 14 liralık küçük bir parça daha ekliyoruz.', goster: ['satir0', 'satir1', 'ek'] },
        { yazi: 'Hepsi birlikte 158 lira. Şeritler eşit değil, çünkü arada fazladan 14 lira var.', goster: ['satir0', 'satir1', 'ek', 'toplam'] },
        { yazi: 'Önce o fazlalığı ayıralım ki geriye yalnız eşit şeritler kalsın: 158 − 14 = 144 lira.', goster: ['satir0', 'satir1', 'ek', 'toplam'], islem: '158-14' },
        { yazi: 'Geriye 1 + 3 = 4 eşit şerit kaldı. 144 lirayı dörde paylaştırırız.', goster: ['satir0', 'satir1', 'ek', 'toplam'], islem: '144:4' },
        { yazi: 'Bir şerit 36 lira. Küçük kumbarada 36 lira var. Büyük kumbarada 36 × 3 = 108, üstüne 14 eklenince 122 lira.', goster: ['satir0', 'satir1', 'ek', 'birim'], islem: '36x3' },
      ],
    },
    {
      baslik: '4) Katından EKSİK ise',
      s: 'Bir okulun iki sınıfı birlikte toplam 112 fidan dikmiştir. 4/D sınıfının diktiği fidan sayısı, 4/A sınıfının diktiği fidan sayısının 2 katından 8 eksiktir. Her iki sınıf kaçar fidan dikmiştir?',
      serit: { birimAd: 'fidan', satirlar: [{ ad: '4/A', birim: 1 }, { ad: '4/D', birim: 2, ek: -8 }], toplam: 112 },
      adimlar: [
        { yazi: '4/A sınıfının fidanlarını bir şeritle gösterelim.', goster: ['satir0'] },
        { yazi: '4/D önce iki şerit: 4/A\'nın 2 katı.', goster: ['satir0', 'satir1'] },
        { yazi: 'Ama "2 katından 8 eksik" diyor. İkinci şeridin ucundan 8 fidanlık bir parça eksik; orayı kesik çizgiyle boş bırakıyoruz.', goster: ['satir0', 'satir1', 'ek'] },
        { yazi: 'Elimizdeki 112 fidan, bu eksik hâlin toplamı.', goster: ['satir0', 'satir1', 'ek', 'toplam'] },
        { yazi: 'Eksik parçayı tamamlarsak şeritler eşitlenir. Bu yüzden 8\'i toplama EKLERİZ: 112 + 8 = 120.', goster: ['satir0', 'satir1', 'ek', 'toplam'], islem: '112+8' },
        { yazi: 'Artık 1 + 2 = 3 eşit şerit var. 120 fidanı üçe paylaştırırız.', goster: ['satir0', 'satir1', 'ek', 'toplam'], islem: '120:3' },
        { yazi: 'Bir şerit 40 fidan. 4/A 40 fidan dikti. 4/D iki şerit eder 40 × 2 = 80, eksik 8 çıkınca 72 fidan.', goster: ['satir0', 'satir1', 'ek', 'birim'], islem: '40x2' },
      ],
    },
  ],
};
