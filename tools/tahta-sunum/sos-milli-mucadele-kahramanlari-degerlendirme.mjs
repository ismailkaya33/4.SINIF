// Tahta sürümü: Baski/Sosyal/millimucadelekahramanlari.html (4 sayfalık değerlendirme, 100 puan).
// Kâğıt elle yapıldığı için soru ve cevaplar BURADA kâğıttan aynen kopyalandı; kâğıt değişirse burası da değişmeli.
// Haritalar kâğıttaki çizimle aynı koordinatlardan üretilir (şematik, ölçeksiz). Kazanım: SB.4.2.4.
const KARA = [[26.04,40.73],[26.35,41.25],[26.6,41.62],[26.36,41.72],[26.62,41.97],[27.0,42.08],[27.56,41.98],[28.0,41.98],[27.98,41.86],[28.08,41.63],[28.68,41.35],[29.1,41.23],[29.6,41.18],[30.25,41.2],[30.65,41.12],[31.12,41.09],[31.8,41.45],[32.39,41.75],[33.0,41.89],[33.76,41.98],[34.5,42.0],[34.98,42.1],[35.15,42.02],[35.2,41.8],[35.95,41.73],[36.33,41.29],[36.7,41.38],[37.28,41.13],[37.88,40.98],[38.39,40.92],[39.72,41.0],[40.52,41.03],[41.43,41.4],[41.55,41.52],[42.0,41.5],[42.5,41.45],[42.85,41.58],[43.47,41.12],[43.75,40.75],[43.6,40.48],[43.72,40.1],[44.35,40.03],[44.78,39.71],[44.4,39.42],[44.08,39.4],[44.3,38.95],[44.25,38.4],[44.5,38.1],[44.33,37.7],[44.6,37.4],[44.78,37.15],[44.25,37.25],[43.6,37.23],[42.78,37.38],[42.35,37.11],[41.2,37.07],[40.0,36.82],[39.2,36.68],[38.2,36.9],[37.0,36.65],[36.65,36.83],[36.69,36.23],[36.4,36.0],[36.0,35.83],[35.92,36.15],[35.85,36.4],[36.17,36.59],[36.2,36.88],[35.95,36.92],[35.79,36.77],[35.38,36.56],[34.65,36.79],[34.3,36.6],[33.93,36.37],[33.88,36.32],[32.8,36.02],[32.3,36.27],[32.0,36.54],[31.3,36.8],[30.7,36.88],[30.56,36.6],[30.4,36.2],[29.64,36.2],[29.1,36.65],[28.8,36.73],[28.27,36.85],[27.4,36.68],[27.42,37.03],[27.6,37.25],[27.26,37.86],[26.75,38.2],[26.3,38.32],[26.5,38.65],[26.98,38.45],[26.75,38.67],[26.88,39.07],[26.69,39.32],[26.9,39.55],[26.06,39.48],[26.2,40.0],[26.15,40.05],[26.4,40.35],[26.7,40.55],[26.85,40.6],[26.5,40.62]];
const MARMARA = [[26.4,40.15],[26.67,40.41],[27.1,40.6],[27.5,40.97],[28.25,41.07],[28.98,41.0],[29.3,40.82],[29.92,40.76],[29.4,40.7],[29.15,40.43],[28.88,40.38],[27.97,40.35],[27.9,40.5],[27.2,40.42],[26.7,40.35]];
const P = (lo, la) => [((lo - 25.7) * 31.1).toFixed(1), ((42.25 - la) * 40).toFixed(1)];
const noktalar = L => L.map(p => P(p[0], p[1]).join(',')).join(' ');
const taban = (k = 1.4) => `<polygon points="${noktalar(KARA)}" fill="#f1f1f1" stroke="#111" stroke-width="${k}" stroke-linejoin="round"/><polygon points="${noktalar(MARMARA)}" fill="#fff" stroke="#111" stroke-width="1"/>`;
const isaretler = (Y, fs, r) => Y.map(y => {
  const [x, yy] = P(y[0], y[1]).map(Number);
  const lx = y[3] ?? x + r * 1.6, ly = y[4] ?? yy + fs / 3;
  return (y[3] != null ? `<line x1="${x}" y1="${yy}" x2="${y[3]}" y2="${y[4]}" stroke="#111" stroke-width="${r / 4}"/>` : '') +
    `<circle cx="${x}" cy="${yy}" r="${r}" fill="#111" stroke="#fff" stroke-width="${r / 3}"/>` +
    `<text x="${lx}" y="${ly}" font-size="${fs}" font-weight="700" text-anchor="${y[5] || 'start'}" paint-order="stroke" stroke="#fff" stroke-width="${fs / 3.5}" dominant-baseline="middle">${y[2]}</text>`;
}).join('');
const denizler = (L, fs) => L.map(d => { const p = P(d[0], d[1]); return `<text x="${p[0]}" y="${p[1]}" font-size="${fs}" font-style="italic" fill="#555" text-anchor="middle">${d[2]}</text>`; }).join('');

const HARITA1 = `<svg viewBox="-12 -8 628 280" role="img" aria-label="Şematik Türkiye haritası">${taban()}${denizler([[34.5, 42.6, 'Karadeniz'], [31.5, 35.85, 'Akdeniz'], [26.0, 39.2, 'Ege']], 14)}${isaretler([
  [33.78, 41.38, '1 Kastamonu', 262, 70, 'middle'], [27.85, 37.85, '2 Aydın', 78, 236, 'middle'], [43.10, 40.60, '3 Kars', 540, 40, 'middle'],
  [28.30, 38.93, '4 Gördes', 120, 108, 'start'], [36.25, 37.07, '5 Osmaniye', 372, 250, 'start'], [27.14, 38.42, '6 İzmir', 26, 204, 'middle']], 15, 4.5)}</svg>`;
const HARITA2 = `<svg viewBox="-4 -4 612 272" role="img" aria-label="Güney Cephesi şehirleri">${taban()}${isaretler([
  [36.93, 37.58, 'Maraş', 330, 120, 'middle'], [37.38, 37.07, 'Antep', 330, 250, 'end'], [38.79, 37.16, 'Urfa', 440, 248, 'start']], 22, 6)}</svg>`;
const [a, b, c, d] = [P(33.76, 41.98), P(33.78, 41.38), P(33.62, 40.60), P(32.85, 39.93)];
const HARITA3 = `<svg viewBox="196 -6 130 110" role="img" aria-label="İstiklal Yolu haritası"><defs><marker id="okucu" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#111"/></marker></defs>` +
  taban(0.7) + denizler([[33.0, 42.15, 'Karadeniz']], 6) +
  `<path d="M${a} L${b} L${c} L${d}" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="3 1.6" marker-end="url(#okucu)"/>` +
  isaretler([[33.76, 41.98, 'İnebolu', 270, 15, 'start'], [33.78, 41.38, 'Kastamonu', 272, 36, 'start'], [33.62, 40.60, 'Çankırı', 270, 66, 'start'], [32.85, 39.93, '?', 236, 96, 'middle']], 6.5, 2) + '</svg>';

export default {
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Sosyal', baslik: 'Millî Mücadele Kahramanları', tahtaTur: 'değerlendirme',
  sayfalar: [[
    { tur: 'siniflandir', baslik: '1. Kavram Haritası: Kahramanlar Hangi Cephede? (10 puan)',
      yonerge: 'Kutudaki kahramanları mücadele ettikleri cepheye göre haritadaki boşluklara yaz. Her ad bir kez kullanılacak.',
      kelimeler: ['Sütçü İmam', 'Hasan Tahsin', 'Şerife Bacı', 'Şahin Bey', 'Yörük Ali Efe', 'Kâzım Karabekir Paşa', 'Ali Saip Bey', 'Gördesli Makbule', 'Tayyar Rahmiye Hanım', 'İsmet Paşa'],
      gruplar: [
        { ad: 'Batı Cephesi', uyeler: ['Hasan Tahsin', 'Yörük Ali Efe', 'Gördesli Makbule', 'İsmet Paşa'] },
        { ad: 'Güney Cephesi', uyeler: ['Sütçü İmam', 'Şahin Bey', 'Ali Saip Bey', 'Tayyar Rahmiye Hanım'] },
        { ad: 'Doğu Cephesi', uyeler: ['Kâzım Karabekir Paşa'] },
        { ad: 'Cephe Gerisi (cepheye yardım taşıyanlar)', uyeler: ['Şerife Bacı'] },
      ] },
    { tur: 'bosluk', baslik: '2. Eşleştirme: Kim Ne Yaptı? (12 puan)', numarasiz: true,
      yonerge: 'Kahramanın numarasını, yaptığı işin yanındaki kareye yaz. Sağdaki ifadelerden **biri boşta kalacak**.',
      kutu: ['1 Hasan Tahsin', '2 Kâzım Karabekir Paşa', '3 Yörük Ali Efe', '4 İsmet Paşa', '5 Mustafa Kemal', '6 Gördesli Makbule'],
      maddeler: [
        '[4] Lozan Barış Antlaşması\'nda Türk heyetine başkanlık etti.',
        '[3] Ege\'de halkın kurduğu birliklerin başında işgalcilere baskınlar düzenledi.',
        '[boşta] Doğu Cephesi\'nde Fransızlara karşı savaştı.',
        '[5] Başkomutan olarak orduyu yönetti; Millî Mücadele\'nin önderiydi.',
        '[1] İşgal günü düşmana ilk kurşunu sıktığı anlatılan gazetecidir.',
        '[6] Batı\'da gönüllü birliklerle birlikte işgalcilere karşı çarpışan kadın kahramandır.',
        '[2] Doğu\'da kazandığı zaferler Gümrü Antlaşması ile sonuçlanan komutandır.',
      ] },
  ], [
    { tur: 'bosluk', baslik: '3. Harita: Kahramanlar Nerede Mücadele Etti? (12 puan)', numarasiz: true, ustHtml: HARITA1, ustYan: true,
      yonerge: 'Haritada numaralı yerlerde mücadele eden kahramanları kutudan seçip yaz. Kutudaki adlardan **biri fazla**.',
      kutu: ['Şerife Bacı', 'Kâzım Karabekir Paşa', 'Tayyar Rahmiye Hanım', 'İsmet Paşa', 'Hasan Tahsin', 'Gördesli Makbule', 'Yörük Ali Efe'],
      maddeler: ['1 Kastamonu: [Şerife Bacı]', '2 Aydın: [Yörük Ali Efe]', '3 Kars: [Kâzım Karabekir Paşa]',
        '4 Gördes: [Gördesli Makbule]', '5 Osmaniye: [Tayyar Rahmiye Hanım]', '6 İzmir: [Hasan Tahsin]'] },
    { tur: 'tablo', baslik: '4. Harita: Şehirlerin Kahramanlık Unvanları (6 puan)', ustHtml: HARITA2,
      yonerge: 'Haritadaki üç şehir, işgale karşı gösterdiği direniş için birer unvan aldı. Unvan şehrin adına eklendi. Tabloyu doldur.',
      basliklar: ['Şehrin eski adı', 'Direnişe önderlik eden kahraman', 'Bugünkü adı'],
      satirlar: [['Maraş', '?Sütçü İmam', '?Kahramanmaraş'], ['Antep', '?Şahin Bey', '?Gaziantep'], ['Urfa', '?Ali Saip Bey', '?Şanlıurfa']] },
    { tur: 'dy', baslik: '5. Doğru mu, Yanlış mı? (6 puan)', yonerge: 'Cümle doğruysa D, yanlışsa Y.', maddeler: [
      ['a) Millî Mücadele\'ye yalnızca askerler katılmıştır.', false],
      ['b) Güney Cephesi\'nde Yunanlara karşı savaşılmıştır. (Fransızlara karşı savaşıldı.)', false],
      ['c) Sakarya Meydan Muharebesi\'nden sonra Mustafa Kemal\'e "Gazi" unvanı verilmiştir.', true],
      ['ç) Millî Mücadele\'de halk ile ordu el ele vermiştir.', true],
      ['d) Millî Mücadele, yurdumuzun yalnızca bir bölgesinde yapılmıştır.', false],
      ['e) Millî Mücadele sırasında çocuklar da cepheye yardım taşımıştır.', true],
    ] },
  ], [
    { tur: 'bosluk', baslik: '6. Boşluk Doldurma (10 puan)', yonerge: 'Kutudaki sözcüklerle cümleleri tamamla. İki sözcük boşta kalacak (İstanbul, Paşa).',
      kutu: ['Cumhuriyet', 'İstanbul', 'Kuvâ-yı Milliye', 'bağımsızlık', 'Paşa', 'Samsun', 'Mareşal'],
      maddeler: [
        'Düzenli ordu kurulmadan önce halkın işgallere karşı oluşturduğu gönüllü birliklere [Kuvâ-yı Milliye] denir.',
        'Mustafa Kemal\'in [Samsun]\'a ayak bastığı gün, Millî Mücadele\'nin başlangıcı kabul edilir.',
        'Bir milletin kendi geleceğine başka devletlerin baskısı olmadan karar vermesine [bağımsızlık] denir.',
        'Sakarya Zaferi\'nden sonra Meclis, Mustafa Kemal\'e [Mareşal] rütbesini verdi.',
        'Millî Mücadele kazanıldıktan sonra 29 Ekim 1923\'te [Cumhuriyet] ilan edildi.',
      ] },
    { tur: 'yaz', baslik: '7. Ben Kimim? (6 puan)', yonerge: 'Kahramanın kendini anlattığı kartı oku, adını söyle.', sorular: [
      { s: '“Kış ortasında kağnıyla cepheye cephane taşıdım. Cephane kardan ıslanmasın diye üzerine kendi örtümü örttüm. Cephe gerisindeki kadınların simgesiyim.”', cevap: 'Şerife Bacı' },
      { s: '“Geçimimi süt satarak sağlıyordum. Şehrimde işgalci askerlerin halka kötü davranmasına karşı çıktım. Şehrimdeki direnişin öncülerinden biri oldum.”', cevap: 'Sütçü İmam' },
      { s: '“Batı Cephesi\'nde iki savaşta düşmanın ilerleyişini durdurdum. Soyadı Kanunu çıkınca bu savaşların yapıldığı yerin adını soyadı olarak aldım.”', cevap: 'İsmet İnönü (İsmet Paşa da kabul)' },
    ] },
    { tur: 'coktan', baslik: '8. Çoktan Seçmeli (18 puan)', yonerge: 'Doğru seçeneği yuvarlak içine al.', sorular: [
      { s: '1. Millî Mücadele\'de öğretmen, çiftçi, gazeteci, asker ve ev hanımı gibi farklı kesimlerden insanların yer alması neyi gösterir?', alt: true,
        sec: ['Savaşın çok kısa bir sürede bittiğini', 'Mücadelede yalnızca askerlerin görev aldığını', 'Mücadelenin bütün milletin ortak çabasıyla kazanıldığını', 'Bu insanların hepsinin aynı şehirde yaşadığını'], d: 2 },
      { s: '2. Tayyar Rahmiye Hanım gibi kadın kahramanların cephede savaşması bize neyi gösterir?', alt: true,
        sec: ['Vatan savunmasında kadınların da önemli görevler üstlendiğini', 'O dönemde erkeklerin savaşa katılmadığını', 'Kadınların yalnızca cephe gerisinde çalıştığını', 'Savaşın yalnızca güneyde yapıldığını'], d: 0 },
      { s: '3. Millî Mücadele kazanılmasaydı aşağıdakilerden hangisi yaşanabilirdi?', alt: true,
        sec: ['Bütün şehirler kendiliğinden kurtulurdu.', 'Kahramanlara hiç ihtiyaç kalmazdı.', 'Savaş daha kısa sürede sona ererdi.', 'Yurdumuz düşman işgali altında kalabilirdi.'], d: 3 },
      { s: '4. Ege\'deki efelerin evlerini ve tarlalarını bırakıp işgale karşı silaha sarılması en çok hangi değeri gösterir?',
        sec: ['Dürüstlük', 'Vatan sevgisi', 'Tutumluluk', 'Misafirperverlik'], d: 1 },
      { s: '5. Aşağıdakilerden hangisi düzenli ordunun komutanlarından biridir?',
        sec: ['Yörük Ali Efe', 'Hasan Tahsin', 'Şerife Bacı', 'Kâzım Karabekir Paşa'], d: 3 },
      { s: '6. Kahramanlarımızın hayatlarını okuyan Elif, aşağıdaki sonuçlardan hangisine __ulaşamaz__?', alt: true,
        sec: ['Halk, vatanı için büyük fedakârlıklar yaptı.', 'Kahramanlar arasında farklı mesleklerden insanlar vardı.', 'Mücadeleyi tek bir kişi tek başına kazandı.', 'Kahramanlar zor koşullarda bile vazgeçmedi.'], d: 2 },
    ] },
  ], [
    { tur: 'tablo', baslik: '9. Sıralama: Zafere Giden Yol (4 puan)', yonerge: 'Olayları oluş sırasına göre 1\'den 4\'e kadar numaralandır.', genislik: ['78%', '22%'],
      basliklar: ['Olay', 'Sıra'],
      satirlar: [['İzmir düşmandan kurtarıldı.', '?3 (1922)'], ['Türkiye Büyük Millet Meclisi açıldı.', '?1 (1920)'],
        ['Lozan Barış Antlaşması imzalandı.', '?4 (1923)'], ['Sakarya Meydan Muharebesi kazanıldı.', '?2 (1921)']] },
    { tur: 'metin', baslik: '10. Harita ve Okuma: İstiklal Yolu', ustHtml: HARITA3, ustYan: true, metin: [
      'Millî Mücadele yıllarında yurt dışından gelen silah ve cephaneler gemilerle Karadeniz kıyısındaki bir limana getirildi. Buradan kağnılarla, kar kış demeden Kastamonu ve Çankırı üzerinden Meclis\'in bulunduğu şehre, oradan da cepheye taşındı. Bu zorlu yolculukta kadınlar ve yaşlılar da görev aldı. Haritada okla gösterilen bu yola **İstiklal Yolu** denir.'] },
    { tur: 'yaz', baslik: '10. İstiklal Yolu — Sorular (6 puan)', sorular: [
      { s: 'a) Cephanenin gemiden indirildiği liman şehri hangisidir?', cevap: 'İnebolu' },
      { s: 'b) Cephane, Meclis\'in bulunduğu hangi şehre ulaştırıldı?', cevap: 'Ankara' },
      { s: 'c) Bu yolda yük taşıyan kadınların ve yaşlıların çabası Millî Mücadele için neden önemliydi? Açıkla.', cevap: 'Silah ve cephane cepheye onların sayesinde ulaştı; ordu bu malzemeyle savaşabildi. Cephede olmayanlar da mücadeleye katıldı (dayanışma).' },
    ] },
    { tur: 'yaz', baslik: '11. Kahramanlarımızdan Öğrendiklerimiz (10 puan)', yonerge: 'Her değer için bu değeri gösteren bir kahraman söyle ve nedenini açıkla. Gerekçesi uygunsa farklı kahraman da doğrudur.', sorular: [
      { s: '**CESARET** — Kahraman ve nedeni?', cevap: 'Hasan Tahsin (işgale karşı ilk kurşun), Gördesli Makbule' },
      { s: '**FEDAKÂRLIK** — Kahraman ve nedeni?', cevap: 'Şerife Bacı (cephaneyi kendi örtüsüyle korudu)' },
      { s: '**DAYANIŞMA** — Kahraman ve nedeni?', cevap: 'İstiklal Yolu\'nda yük taşıyan halk; Ali Saip Bey (halkı örgütledi)' },
      { s: '**KARARLILIK** — Kahraman ve nedeni?', cevap: 'Sakarya\'da 22 gün süren direniş; İsmet Paşa (düşmanı iki kez durdurdu)' },
      { s: 'Sence Millî Mücadele bugün yaşadığımız hayat için neden önemlidir? Bir kahramanımızdan örnek vererek söyle.', cevap: 'Bugün bağımsız ve özgür bir ülkede yaşamamızı, Cumhuriyet\'in kurulmasını sağladı. (+ bir kahraman örneği)' },
    ] },
  ]],
};
