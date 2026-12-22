// 4/D — Kodla defter notu + kes-yapıştır görselleri (öğretmenin kararları, 2026-11-13; yeni tarz 2026-12-06).
// Bir not dosyası iki çıktı verir:
//   1) Not sayfaları (A4 dikey, spiral defter görünümü; matematik/fen kareli, diğerleri çizgili; yazı Patrick Hand).
//      Tarz (2026-12-06): dalgalı kenarlı başlık kutusu, kabataslak (el çizimi) kutular, boyanmamış hatırlatıcı bulutlar,
//      öğrencinin deftere çizeceği tablo ve kavram haritaları, yıldız madde imleri. Konu 1–3 sayfa sürebilir; sığmayan
//      blok bir sonraki sayfaya geçer, başlık sayfa sonunda yalnız kalmaz, sayfalar "1 / 3" diye numaralanır. Görsellerin
//      yeri "✂ Görsel N — buraya yapıştır" kesik çizgili kutuyla gösterilir.
//   2) Kes-yapıştır sayfaları (#kes): görseller ikişerli gruplanır (1+2, 3+4, …). Her grup bir A4: 2 sütun × 4 satır,
//      her satır bir öğrencinin takımı → 1 A4 = 4 öğrenci. Tek kalan görselin A4'ünde 8 kopya (8 öğrenci).
//      Varsayılan siyah-beyaz (#kes-renkli: renkli).
// Görsel boyutu iki çıktıda da aynıdır: 8,5 × 6 cm (öğrenci defterine sığar).
//
// Not dosyası:
//   Sketchnote.defterNotu({ baslik, ders: 'Matematik', bloklar: [...], gorseller: [{ ad, ciz(S, renkli) }, ...] })
// Bloklar (yukarıdan aşağı akar):
//   { konu: 'Alt konu başlığı' }              kalp + dalgalı altı çizili bölüm başlığı
//   { ara: 'Ara başlık' }                     pastel hap etiket
//   { tanim: '… **anahtar** …' }              mavi dalgalı kutuda tanım (kalın sözcüklerin altı çizili)
//   { madde: 'Metin **anahtar kelime** …' }    renkli yıldız madde imi; **…** kırmızı-kalın
//   { adim: ['…', '…'] }                      numaralı adımlar (1, 2, 3 …)
//   { ornek: '25 × 10 = 250' }                girintili örnek satırı (→)
//   { dikkat: 'Metin' }                       "Dikkat!" bulutu
//   { hatirlatici: 'Metin', baslik: 'Aklımda kalsın', simge: 'yildiz' | 'unlem' }   boyanmamış bulut
//   { kutu: 'Metin', baslik: 'Örnek fıkra', renk: 'sari' }   kabataslak çerçeveli kutu (örnek metin, problem …)
//   { tablo: ['Başlık 1', 'Başlık 2'], satirlar: [['a', 'b'], ['', '']] }   öğrencinin deftere çizeceği tablo
//   { harita: 'MERKEZ', kollar: ['…', …] }     örümcek kavram haritası (en çok 6 kol)
//   { agac: 'KÖK', dallar: [{ t: 'Dal', alt: 'açıklama' }, …] }   ağaç kavram haritası (en çok 4 dal)
//   { bolme: [{ bolunen: 358, bolen: 7, baslik: 'Kalanlı', alt: 'Sağlama: …', bos: false }, …] }   uzun bölme(ler) yan yana
//   { iki: [[sol bloklar], [sağ bloklar]], oran: 0.6 }   iki sütun (sağda { gorsel: N } ya da bulut olabilir)
//   { gorsel: 1, metin: ['madde', …] }        görsel 1 sağda, maddeler solda
//   { gorseller: [1, 2] }                     görseller yan yana
//   { sayfa: true }                           buradan yeni sayfaya geç
//   herhangi bir bloğa birlikte: true         bir sonraki blokla aynı sayfada kalır (ör. problem + çözüm adımları)
// Görsel: { ad, ciz(S, renkli) } kodla çizim  ya da  { ad, resim: 'Baski/_Kaynaklar/Fen Bilimleri/_kaynak-resimler/x.png', istem: 'ChatGPT istemi',
//   altyazi: 'Resmin altına yazı', etiketler: [{ x, y, t, ok }] }  (resim yoksa yer tutucu;
//   istemler: node tools/sketchnote-yap.mjs <not> --istemler). Resim tarzı: serbest mürekkep eskizi (4d-icerik-uret 4.2).
// Görsel çizimi 510 × 360 birimlik alanda yapılır (8,5 × 6 cm). S.r(renk) siyah-beyazda dolguyu kaldırır,
// S.m(renk) siyah-beyazda yazıyı siyah yapar. Alt alta işlem için Sketchnote.dikey(S, x, y, satirlar, ops).
// Sayfa seçimi (PNG için): #not&s=2, #kes&s=1. Sayfa sayıları body[data-sayfa], body[data-kes-sayfa].
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const CM = 1240 / 21;
  const GW = 510, GH = 360, KW = 8.5 * CM, KH = 6 * CM, K = KW / GW;
  const R = { kirmizi: '#d62828', lacivert: '#1d3557', mavi: '#1f6fd1', sari: '#f2b705', yesil: '#2a9d8f', pembe: '#e5527a', gri: '#8a8a8a' };
  const MUR = '#24324f'; // mürekkep (yazı)
  const HAPLAR = ['#ffe08a', '#b7e4c7', '#ffc8dd', '#bde0fe'];
  const IMLER = [R.sari, R.mavi, R.pembe, R.yesil];
  const BASLIK_RENK = [R.kirmizi, R.yesil, R.mavi, R.pembe];
  const SOL = 140, SAG = 1195, UST_ILK = 190, UST = 150, ALT = 1705;
  const MADDE_BOY = 31, MADDE_SATIR = 43, KONU_H = 92, ARA_H = 100;
  const renkAdi = (r, yedek) => R[r] || r || yedek;

  function sekil(ust, ad, ozellik) {
    const n = document.createElementNS(NS, ad);
    for (const [k, v] of Object.entries(ozellik)) n.setAttribute(k, v);
    return ust.appendChild(n);
  }

  // **kalın** işaretli metni satırlara böler: [[{t, kalin, bitisik}], …]
  function satirlaIsaretli(S, metin, boy, gen) {
    const kelimeler = []; let kalin = false, onceki = '';
    String(metin).split('**').forEach((parca, pi) => {
      // ** sınırında boşluk yoksa önceki kelimeye yapışık yazılır ("**0**'dır", "**değişmez**:")
      const yapisik = pi > 0 && !onceki.endsWith(' ') && !parca.startsWith(' ');
      parca.split(' ').forEach((k, ki) => {
        if (k) kelimeler.push({ t: k, kalin, bitisik: yapisik && ki === 0 && kelimeler.length > 0 });
      });
      if (parca) onceki = parca;
      kalin = !kalin;
    });
    const bosluk = S.genislik('a a', boy) - S.genislik('aa', boy);
    const satirlar = []; let satir = [], g = 0;
    for (const k of kelimeler) {
      const w = S.genislik(k.t, boy, k.kalin ? { class: 'kalin' } : {});
      const ek = satir.length && !k.bitisik ? bosluk : 0;
      if (satir.length && g + ek + w > gen) { satirlar.push(satir); satir = []; g = 0; }
      g += (satir.length && !k.bitisik ? bosluk : 0) + w; satir.push(k);
    }
    if (satir.length) satirlar.push(satir);
    return satirlar;
  }
  // ops: { orta: true (ortala), vurgu: kalın rengi, alt: kalının altını çiz, altRenk }
  function yazIsaretli(S, x, y, metin, boy, gen, satirAra, renk, ops) {
    const o = ops || {};
    const satirlar = satirlaIsaretli(S, metin, boy, gen);
    satirlar.forEach((satir, i) => {
      const ek = { fill: renk, style: 'white-space:pre' };
      if (o.orta) ek['text-anchor'] = 'middle';
      const yy = y + i * satirAra;
      const t = S.yazi(x, yy, '', boy, ek);
      const kalinlar = [];
      satir.forEach((k, j) => {
        const ts = document.createElementNS(NS, 'tspan');
        ts.textContent = (j && !k.bitisik ? ' ' : '') + k.t;
        if (k.kalin) { ts.setAttribute('class', 'kalin'); ts.setAttribute('fill', o.vurgu || R.kirmizi); kalinlar.push(ts); }
        t.appendChild(ts);
      });
      if (o.alt) for (const ts of kalinlar) {
        try {
          const n = ts.getNumberOfChars(), bas = ts.textContent.startsWith(' ') ? 1 : 0;
          if (n <= bas) continue;
          const x1 = ts.getStartPositionOfChar(bas).x, x2 = ts.getEndPositionOfChar(n - 1).x;
          S.ekle(S.rc.line(x1, yy + 8, x2, yy + 7, S.o({ stroke: o.altRenk || o.vurgu || R.kirmizi, strokeWidth: 2, roughness: 1 })));
        } catch (e) { /* ölçülemezse alt çizgi atlanır */ }
      }
    });
    return satirlar.length;
  }
  const satirSay = (S, metin, boy, gen) => satirlaIsaretli(S, metin, boy, gen).length;

  // ---- Kabataslak (el çizimi) çizim yardımcıları ----
  function yildizCiz(S, cx, cy, r, renk) {
    const n = []; for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; n.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    S.ekle(S.rc.polygon(n, S.o({ fill: renk, fillStyle: 'solid', stroke: renk, strokeWidth: 1.4, roughness: 0.5 })));
  }
  function kalpCiz(S, cx, cy, s, renk) {
    S.ekle(S.rc.path(`M ${cx} ${cy + s * 0.9} C ${cx - s * 1.3} ${cy} ${cx - s * 0.9} ${cy - s} ${cx} ${cy - s * 0.35} C ${cx + s * 0.9} ${cy - s} ${cx + s * 1.3} ${cy} ${cx} ${cy + s * 0.9} Z`,
      S.o({ fill: renk, fillStyle: 'solid', stroke: renk, strokeWidth: 1.4, roughness: 0.4 })));
  }
  function dalgaCiz(S, x1, x2, y, renk, sw) {
    let d = `M ${x1} ${y}`; for (let x = x1; x < x2; x += 24) d += ' q 6 -7 12 0 t 12 0';
    S.ekle(S.rc.path(d, S.o({ stroke: renk, strokeWidth: sw || 3, roughness: 0.3 })));
  }
  // Dalgalı kenarlı kutu (başlık, tanım)
  function dalgaliKutu(S, x, y, w, h, renk, sw) {
    const a = 6, adim = 26; let d = `M ${x} ${y}`;
    const nX = Math.max(1, Math.round(w / adim)), nY = Math.max(1, Math.round(h / adim)), dx = w / nX, dy = h / nY;
    for (let i = 0; i < nX; i++) d += ` q ${dx / 2} ${-a} ${dx} 0`;
    for (let i = 0; i < nY; i++) d += ` q ${a} ${dy / 2} 0 ${dy}`;
    for (let i = 0; i < nX; i++) d += ` q ${-dx / 2} ${a} ${-dx} 0`;
    for (let i = 0; i < nY; i++) d += ` q ${-a} ${-dy / 2} 0 ${-dy}`;
    S.ekle(S.rc.path(d + ' Z', S.o({ stroke: renk, strokeWidth: sw || 2.8, roughness: 0.3, fill: '#fff', fillStyle: 'solid' })));
  }
  // Kabataslak kutu: hafif dalgalı kenar + iki kez geçilmiş kalem çizgisi
  function taslakKutu(S, x, y, w, h, renk, sw) {
    const a = 3.5, adim = 46; let d = `M ${x} ${y}`;
    const nX = Math.max(2, Math.round(w / adim)), nY = Math.max(1, Math.round(h / adim)), dx = w / nX, dy = h / nY;
    for (let i = 0; i < nX; i++) d += ` q ${dx / 2} ${i % 2 ? a : -a} ${dx} 0`;
    for (let i = 0; i < nY; i++) d += ` q ${i % 2 ? -a : a} ${dy / 2} 0 ${dy}`;
    for (let i = 0; i < nX; i++) d += ` q ${-dx / 2} ${i % 2 ? -a : a} ${-dx} 0`;
    for (let i = 0; i < nY; i++) d += ` q ${i % 2 ? a : -a} ${-dy / 2} 0 ${-dy}`;
    S.ekle(S.rc.path(d + ' Z', S.o({ stroke: renk, strokeWidth: sw || 2.2, roughness: 1.1, bowing: 1.2, fill: '#fff', fillStyle: 'solid' })));
  }
  const taslakOval = (S, cx, cy, w, h, renk) => S.ekle(S.rc.ellipse(cx, cy, w, h, S.o({ stroke: renk, strokeWidth: 2.6, roughness: 1.3, bowing: 1.5, fill: '#fff', fillStyle: 'solid' })));
  const taslakCizgi = (S, x1, y1, x2, y2, renk, sw) => S.ekle(S.rc.line(x1, y1, x2, y2, S.o({ stroke: renk, strokeWidth: sw || 2, roughness: 1.2, bowing: 1.5 })));
  // Bulut: dikdörtgenin çevresinde dışa doğru kabarıklar (boyanmamış; rengi öğrenci seçer)
  function bulutCiz(S, x, y, w, h) {
    const n = [], cevre = 2 * (w + h), adet = Math.max(10, Math.round(cevre / 70));
    for (let i = 0; i < adet; i++) {
      let t = (i / adet) * cevre, px, py;
      if (t < w) { px = x + t; py = y; } else if ((t -= w) < h) { px = x + w; py = y + t; } else if ((t -= h) < w) { px = x + w - t; py = y + h; } else { t -= w; px = x; py = y + h - t; }
      n.push([px, py]);
    }
    let d = `M ${n[0][0]} ${n[0][1]}`;
    n.forEach((p, i) => { const q = n[(i + 1) % n.length], dd = Math.hypot(q[0] - p[0], q[1] - p[1]); d += ` A ${dd * 0.56} ${dd * 0.56} 0 0 1 ${q[0]} ${q[1]}`; });
    S.ekle(S.rc.path(d + ' Z', S.o({ stroke: '#1a1a1a', strokeWidth: 2, roughness: 0.9, bowing: 1, fill: '#fff', fillStyle: 'solid' })));
  }
  // Hatırlatıcı bulut: üstte başlık, içinde kısa metin (tahtadan okunsun diye büyük). Yüksekliği döndürür.
  const BULUT_BOY = 34, BULUT_SATIR = 44;
  const bulutH = (S, metin, w) => 74 + satirSay(S, metin, BULUT_BOY, w - 70) * BULUT_SATIR;
  function hatirlaticiCiz(S, x, ust, w, baslik, metin, simge) {
    const h = bulutH(S, metin, w);
    bulutCiz(S, x, ust, w, h);
    const bw = S.genislik(baslik, 36, { class: 'kalin' });
    if (simge === 'unlem') S.yazi(x + w / 2 - bw / 2 - 28, ust + 44, '!', 42, { class: 'kalin', fill: R.kirmizi });
    else yildizCiz(S, x + w / 2 - bw / 2 - 30, ust + 31, 15, R.sari);
    S.yazi(x + w / 2, ust + 44, baslik, 36, { class: 'kalin', 'text-anchor': 'middle', fill: R.kirmizi });
    yazIsaretli(S, x + w / 2, ust + 96, metin, BULUT_BOY, w - 70, BULUT_SATIR, MUR, { orta: true });
    return h;
  }
  // "Defterine çiz" etiketi (öğrencinin kendi çizeceği yer)
  function cizEtiketi(S, x, y, t) {
    S.ekle(S.rc.path(`M ${x} ${y + 4} l 16 -16 l 6 6 l -16 16 z`, S.o({ stroke: R.yesil, strokeWidth: 2, roughness: 0.3 })));
    S.yazi(x + 30, y + 4, t, 24, { class: 'kalin', fill: R.yesil });
  }
  // Kutuya tek satırda sığan en büyük yazı boyu; en küçükte de sığmazsa taşma
  function kutuBoyu(S, metin, boy, enAz, gen, ad) {
    let b = boy;
    while (b > enAz && satirSay(S, metin, b, gen) > 1) b -= 1;
    if (satirSay(S, metin, b, gen) > 1) S.tasmaKontrol(`${ad} sığmıyor (kısaltın): ${String(metin).replace(/\*\*/g, '')}`, 1, 0);
    return b;
  }

  // Alt alta işlem: rakamlar sabit aralıkla, sağa hizalı (basamaklar tam alt alta gelir).
  // satirlar: [{ t: '136' }, { t: '24', isaret: '×' }, { cizgi: true }, { t: '544', etiket: '136 × 4', renk },
  //            { t: '2720', isaret: '+', soluk: 1 } (sağdan 1 rakam soluk/mavi), { elde: { 2: '1' } } (sağdan 2. basamağın üstüne küçük elde)]
  function dikey(S, x, y, satirlar, ops) {
    const o = Object.assign({ boy: 40, ara: 46, adim: 25, etiketX: x + 26, etiketBoy: 21 }, ops || {});
    let yy = y; let enGenis = 0;
    for (const s of satirlar) if (s.t) enGenis = Math.max(enGenis, s.t.length);
    for (const s of satirlar) {
      if (s.cizgi) { S.ekle(S.rc.line(x - (enGenis + 1.2) * o.adim, yy - o.ara + 14, x + 8, yy - o.ara + 14, S.o({ strokeWidth: 2.6, roughness: 0.6 }))); continue; }
      if (s.elde) {
        for (const [bas, t] of Object.entries(s.elde))
          S.yazi(x - (Number(bas) - 0.5) * o.adim + 2, yy - o.boy * 0.95, t, o.boy * 0.5, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
        continue;
      }
      const rakamlar = s.t.split('');
      rakamlar.forEach((c, i) => {
        const sagdan = rakamlar.length - i; // 1 = birler
        const soluk = s.soluk && sagdan <= s.soluk;
        S.yazi(x - (sagdan - 0.5) * o.adim, yy, c, o.boy, { class: 'kalin', 'text-anchor': 'middle', fill: soluk ? S.m(R.mavi) : S.m(s.renk || '#1f1f1f') });
      });
      if (s.isaret) S.yazi(x - (enGenis + 0.9) * o.adim, yy, s.isaret, o.boy, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      if (s.etiket) S.yazi(o.etiketX, yy - 4, s.etiket, o.etiketBoy, { class: 'kalin', fill: S.m(s.etiketRenk || R.yesil) });
      yy += o.ara;
    }
    return yy;
  }

  // Uzun bölme (Türk usulü): adımları kendisi hesaplar. Satır listesi: [{ t, son (basamak sütunu), tur: 'sayi'|'cikar'|'kalan' }]
  function bolmeAdimlari(bolunen, bolen) {
    const rk = String(bolunen).split('').map(Number), n = rk.length, satirlar = [];
    let i = 0, r = 0, goster = false;
    do { r = r * 10 + rk[i]; i++; } while (r < bolen && i < n);
    let son = i - 1;
    for (;;) {
      const qd = Math.floor(r / bolen);
      if (qd === 0 && i < n) { r = r * 10 + rk[i]; son = i; i++; continue; }
      if (goster) satirlar.push({ t: String(r), son, tur: 'sayi' });
      satirlar.push({ t: String(qd * bolen), son, tur: 'cikar' });
      r -= qd * bolen;
      if (i >= n) { satirlar.push({ t: String(r), son, tur: 'kalan' }); break; }
      r = r * 10 + rk[i]; son = i; i++; goster = true;
    }
    return satirlar;
  }
  const BOL_D = 28, BOL_BOY = 38, BOL_AR = 48;
  function bolmeCiz(S, x0, by, bolunen, bolen, bos) {
    const yaz = (t, son, yy, renk) => [...t].forEach((c, k) => S.yazi(x0 + (son - t.length + 1 + k) * BOL_D + BOL_D / 2, yy, c, BOL_BOY, { 'text-anchor': 'middle', fill: renk || MUR }));
    const bs = String(bolunen), n = bs.length;
    yaz(bs, n - 1, by, R.kirmizi);
    const xv = x0 + n * BOL_D + 14, q = String(Math.floor(bolunen / bolen));
    taslakCizgi(S, xv, by - 38, xv, by + 30, MUR, 2.4); taslakCizgi(S, xv, by + 14, xv + Math.max(100, q.length * BOL_D + 30), by + 14, MUR, 2.4);
    S.yazi(xv + 14, by, String(bolen), BOL_BOY, { fill: R.mavi });
    if (bos) return;
    S.yazi(xv + 14, by + BOL_AR + 8, q, BOL_BOY, { fill: R.yesil, 'letter-spacing': '4' });
    bolmeAdimlari(bolunen, bolen).forEach((s, j) => {
      const yy = by + (j + 1) * BOL_AR, bas = s.son - s.t.length + 1;
      if (s.tur === 'cikar') {
        S.yazi(x0 + bas * BOL_D - 14, yy, '–', BOL_BOY, { 'text-anchor': 'middle', fill: MUR });
        yaz(s.t, s.son, yy);
        taslakCizgi(S, x0 + bas * BOL_D - 8, yy + 12, x0 + (s.son + 1) * BOL_D + 4, yy + 12, MUR, 1.8);
      } else if (s.tur === 'kalan') {
        yaz(s.t, s.son, yy, R.pembe);
        S.ekle(S.rc.circle(x0 + s.son * BOL_D + BOL_D / 2, yy - 13, 44, S.o({ stroke: R.pembe, strokeWidth: 2, roughness: 1.2 })));
      } else yaz(s.t, s.son, yy);
    });
  }

  // Bir görseli (x, y) köşesine 8,5 × 6 cm çizer.
  function gorselCiz(S, v, no, x, y, renkli, cerceve) {
    const g = v.gorseller[no - 1];
    if (!g) return; // "tanımlı değil" hatası notuDenetle'de bildirildi
    S.tohumla(1000 * no); // her kopyada aynı çizim
    S.r = (c) => (renkli ? c : undefined);
    S.m = (c) => (renkli ? c : '#111');
    S.renkli = renkli;
    S.grup(x, y, K, () => {
      const grup = S.svg.lastChild;
      sekil(grup, 'rect', { x: 0, y: 0, width: GW, height: GH, fill: '#fff' });
      if (g.resim) resimYuvasi(S, grup, g, renkli);
      if (g.ciz) g.ciz(S, renkli);
      for (const e of g.etiketler || []) etiket(S, e, renkli);
      if (g.altyazi) S.yazi(GW / 2, GH - 14, g.altyazi, 21, { class: 'kalin', 'text-anchor': 'middle', fill: '#1a1a1a' });
      sekil(grup, 'rect', { x: 0, y: 0, width: GW, height: GH, fill: 'none', stroke: cerceve, 'stroke-width': 2.2 / K, 'stroke-dasharray': `${10 / K} ${7 / K}` });
      sekil(grup, 'circle', { cx: 22, cy: 22, r: 15, fill: renkli ? R.lacivert : '#fff', stroke: '#111', 'stroke-width': 2 });
      S.yazi(22, 29, String(no), 20, { class: 'kalin', 'text-anchor': 'middle', fill: renkli ? '#fff' : '#111' });
      gorselTasmaDenetimi(S, grup, no);
    });
  }
  // Görselin içindeki yazılar 510 × 360 alanın sağından/solundan taşıyor mu? Basımı durdurmaz, uyarı verir
  // (kesim çizgisinin dışında kalan yazı kes-yapıştırda kesilir).
  function gorselTasmaDenetimi(S, grup, no) {
    for (const t of grup.querySelectorAll('text')) {
      let k; try { k = t.getBBox(); } catch (e) { continue; }
      if (!k.width) continue;
      const sol = k.x, sag = k.x + k.width, y = Number(t.getAttribute('y'));
      if (sol < -2 || sag > GW + 2 || y < 0 || y > GH + 2) {
        const ne = sol < -2 ? `soldan ${Math.round(-sol)}` : sag > GW + 2 ? `sağdan ${Math.round(sag - GW)}` : 'alttan/üstten';
        S.uyar(`Görsel ${no}: "${t.textContent.trim().slice(0, 40)}" yazısı görsel kutusundan taşıyor (${ne} birim)`);
      }
    }
  }
  // ChatGPT (ya da başka kaynaktan) gelen resim: yuvaya kırpılarak sığar (altyazı varsa resim küçülür, bütünü görünür);
  // siyah-beyaz baskıda gri tonlu. Resim dosyası yoksa yer tutucu çizilir (sayfa düzeni yine görülür).
  function resimYuvasi(S, grup, g, renkli) {
    const veri = (Sketchnote.RESIMLER || {})[g.resim];
    if (veri) {
      const im = g.altyazi
        ? sekil(grup, 'image', { href: veri, x: 4, y: 4, width: GW - 8, height: GH - 44, preserveAspectRatio: 'xMidYMid meet' })
        : sekil(grup, 'image', { href: veri, x: 0, y: 0, width: GW, height: GH, preserveAspectRatio: 'xMidYMid slice' });
      if (!renkli) im.setAttribute('filter', 'url(#gri)');
      return;
    }
    const kirp = sekil(grup, 'svg', { x: 0, y: 0, width: GW, height: GH, overflow: 'hidden' }); // çizgiler kutudan taşmasın
    sekil(kirp, 'rect', { x: 0, y: 0, width: GW, height: GH, fill: '#f3f5f9' });
    for (let d = -GH; d < GW; d += 26) sekil(kirp, 'line', { x1: d, y1: GH, x2: d + GH, y2: 0, stroke: '#e2e7ef', 'stroke-width': 3 });
    // data-yt: yer tutucu yazısı (test imzasına girmez; resim gelince zaten kaybolur)
    S.yazi(GW / 2, GH / 2 - 22, 'ChatGPT ile çizilecek', 26, { class: 'kalin', 'text-anchor': 'middle', fill: '#7a8599', 'data-yt': 1 });
    S.yazi(GW / 2, GH / 2 + 12, g.ad || '', 22, { 'text-anchor': 'middle', fill: '#7a8599', 'data-yt': 1 });
    S.yazi(GW / 2, GH / 2 + 40, String(g.resim).split('/').pop(), 17, { 'text-anchor': 'middle', fill: '#9aa3b2', 'data-yt': 1 });
  }
  // Resim üstüne etiket: { x, y, t, ok: [[x1,y1],[x2,y2],...], renk, boy } — beyaz zeminli, okunaklı
  function etiket(S, e, renkli) {
    const boy = e.boy || 24, renk = renkli ? (e.renk || R.kirmizi) : '#111';
    if (e.ok) S.ok(e.ok, renkli ? (e.okRenk || R.kirmizi) : '#111');
    const w = S.genislik(e.t, boy, { class: 'kalin' });
    const x = e.x - w / 2;
    sekil(S.svg.lastChild, 'rect', { x: x - 10, y: e.y - boy * 0.95, width: w + 20, height: boy * 1.35, rx: 10, fill: '#fff', 'fill-opacity': 0.92, stroke: renk, 'stroke-width': 2 });
    S.yazi(e.x, e.y, e.t, boy, { class: 'kalin', 'text-anchor': 'middle', fill: renk });
  }
  function makas(svg, x, y) {
    sekil(svg, 'circle', { cx: x - 8, cy: y - 9, r: 6, fill: 'none', stroke: '#555', 'stroke-width': 2 });
    sekil(svg, 'circle', { cx: x - 8, cy: y + 9, r: 6, fill: 'none', stroke: '#555', 'stroke-width': 2 });
    sekil(svg, 'path', { d: `M ${x - 3} ${y - 6} L ${x + 14} ${y + 6} M ${x - 3} ${y + 6} L ${x + 14} ${y - 6}`, stroke: '#555', 'stroke-width': 2.2, fill: 'none' });
  }

  // ---- Sayfa yapısı ----
  function yeniSayfa(ilk) {
    if (ilk) return ilk;
    const kap = document.querySelector('.sayfa').cloneNode(false);
    const svg = document.createElementNS(NS, 'svg');
    for (const a of ['viewBox', 'xmlns', 'role', 'aria-label']) svg.setAttribute(a, document.getElementById('s').getAttribute(a));
    kap.appendChild(svg);
    document.body.insertBefore(kap, document.querySelector('script'));
    return svg;
  }
  // Zemin: 'kareli' (matematik, fen) ya da 'cizgili' (diğer dersler); araç Sketchnote.ZEMIN'i dosya adına göre koyar.
  function defterZemini(svg) {
    if (Sketchnote.ZEMIN === 'cizgili') {
      for (let y = 100; y < 1740; y += MADDE_SATIR) sekil(svg, 'line', { x1: 100, y1: y, x2: 1240, y2: y, stroke: '#cfdcef', 'stroke-width': 1.4 });
    } else {
      for (let x = 118; x < 1240; x += 29.5) sekil(svg, 'line', { x1: x, y1: 0, x2: x, y2: 1754, stroke: '#e3ebf5', 'stroke-width': 1.2 });
      for (let y = 20; y < 1754; y += 29.5) sekil(svg, 'line', { x1: 100, y1: y, x2: 1240, y2: y, stroke: '#e3ebf5', 'stroke-width': 1.2 });
    }
    sekil(svg, 'line', { x1: 110, y1: 0, x2: 110, y2: 1754, stroke: '#f28b82', 'stroke-width': 2.5 });
    for (let y = 45; y < 1740; y += 62) {
      sekil(svg, 'circle', { cx: 66, cy: y, r: 9, fill: '#d9d9d9', stroke: '#9a9a9a', 'stroke-width': 1.5 });
      sekil(svg, 'path', { d: `M 66 ${y} C 40 ${y - 6} 18 ${y - 2} 14 ${y + 10}`, fill: 'none', stroke: '#555', 'stroke-width': 5, 'stroke-linecap': 'round' });
    }
  }

  // Bir bloğun türü; tanınmayan ya da boş blok için null (sessizce atlanmaz, hata verilir).
  const TURLER = ['konu', 'ara', 'tanim', 'madde', 'adim', 'ornek', 'dikkat', 'hatirlatici', 'kutu', 'tablo', 'harita', 'agac', 'bolme', 'iki', 'gorsel', 'gorseller', 'sayfa'];
  const LISTE_TURLER = ['adim', 'gorseller', 'tablo', 'bolme', 'iki'];
  function blokTuru(b) {
    if (!b || typeof b !== 'object') return null;
    for (const t of TURLER) {
      const d = b[t];
      if (d === undefined || d === null || d === false || d === '') continue;
      if (LISTE_TURLER.includes(t) && !(Array.isArray(d) && d.length)) continue;
      return t;
    }
    return null;
  }
  // Not dosyasını çizmeden önce denetler: yazım hatalı blok adı, boş blok, tanımsız/kullanılmayan görsel…
  // Hatalar basımı durdurur (S.tasmaKontrol), uyarılar durdurmaz (S.uyar).
  function notuDenetle(S, v) {
    const hata = (m) => S.tasmaKontrol(m, 1, 0);
    if (!v || typeof v !== 'object') throw new Error('Not verisi yok: Sketchnote.defterNotu({ baslik, bloklar, gorseller }) biçiminde olmalı.');
    if (!v.baslik || !String(v.baslik).trim()) throw new Error('Notta "baslik" yok ya da boş.');
    if (!Array.isArray(v.bloklar) || !v.bloklar.length) throw new Error('Notta "bloklar" listesi yok ya da boş.');
    if (v.gorseller !== undefined && !Array.isArray(v.gorseller)) throw new Error('"gorseller" bir liste olmalı: gorseller: [ { ad, ciz(S) {…} }, … ]');
    v.gorseller = v.gorseller || [];
    const kullanim = new Map();
    const kullan = (no, ad) => {
      if (!Number.isInteger(no) || no < 1 || no > v.gorseller.length) { hata(`${ad}: Görsel ${no} tanımlı değil (notta ${v.gorseller.length} görsel var)`); return; }
      kullanim.set(no, (kullanim.get(no) || 0) + 1);
    };
    const blokDenetle = (b, ad, icte) => {
      const tur = blokTuru(b);
      if (!tur) {
        const adlar = b && typeof b === 'object' ? Object.keys(b).filter(k => k !== 'birlikte') : [];
        hata(`${ad} ${adlar.length ? `tanınmadı ya da boş (${adlar.join(', ')})` : 'boş'} — geçerli türler: ${TURLER.join(', ')}`);
        return;
      }
      const cift = TURLER.filter(t => t !== tur && b[t] !== undefined && b[t] !== null && b[t] !== false && b[t] !== '');
      if (cift.length) hata(`${ad}: bir blokta tek tür olur; "${tur}" ile birlikte "${cift.join(', ')}" de yazılmış — ayrı bloklara bölün`);
      if (icte && ['sayfa', 'iki', 'gorseller'].includes(tur)) hata(`${ad}: "${tur}" iki sütunlu bloğun içinde kullanılamaz`);
      if (tur === 'adim') b.adim.forEach((m, j) => { if (!m || !String(m).trim()) hata(`${ad}: ${j + 1}. adım boş`); });
      if (tur === 'gorsel') {
        kullan(b.gorsel, ad);
        if (b.metin !== undefined && !Array.isArray(b.metin)) { hata(`${ad}: "metin" bir liste olmalı: metin: ['…', '…']`); b.metin = []; }
      }
      if (tur === 'gorseller') {
        if (b.gorseller.length > 2) hata(`${ad}: yan yana en çok 2 görsel sığar (${b.gorseller.length} verilmiş) — ikişerli bloklara bölün`);
        b.gorseller.forEach(no => kullan(no, ad));
      }
      if (tur === 'tablo') {
        if (!Array.isArray(b.satirlar) || !b.satirlar.length) { hata(`${ad}: tabloda "satirlar" listesi yok: satirlar: [['…', '…'], …]`); b.satirlar = [[]]; }
        b.satirlar.forEach((s, j) => { if (!Array.isArray(s) || s.length > b.tablo.length) hata(`${ad}: tablonun ${j + 1}. satırı ${b.tablo.length} hücreli bir liste olmalı`); });
      }
      if (tur === 'harita' && (!Array.isArray(b.kollar) || b.kollar.length < 2 || b.kollar.length > 6)) { hata(`${ad}: kavram haritasında 2–6 "kollar" olmalı`); b.kollar = ['', '']; }
      if (tur === 'agac' && (!Array.isArray(b.dallar) || !b.dallar.length || b.dallar.length > 4)) { hata(`${ad}: ağaçta 1–4 "dallar" olmalı`); b.dallar = ['']; }
      if (tur === 'bolme') {
        if (b.bolme.length > 4) hata(`${ad}: yan yana en çok 4 bölme sığar`);
        b.bolme.forEach((x, j) => { if (!x || !(Number.isInteger(x.bolunen) && x.bolunen > 0 && Number.isInteger(x.bolen) && x.bolen > 0)) { hata(`${ad}: ${j + 1}. bölmede "bolunen" ve "bolen" pozitif tam sayı olmalı`); b.bolme[j] = { bolunen: 1, bolen: 1, bos: true }; } });
      }
      if (tur === 'iki') {
        if (b.iki.length !== 2 || !b.iki.every(Array.isArray)) { hata(`${ad}: "iki" iki listeden oluşmalı: iki: [[sol bloklar], [sağ bloklar]]`); b.iki = [[], []]; return; }
        b.iki.forEach((sutun, s) => sutun.forEach((ic, j) => blokDenetle(ic, `${ad} (${s ? 'sağ' : 'sol'} ${j + 1})`, true)));
      }
    };
    v.bloklar.forEach((b, i) => blokDenetle(b, `Blok ${i + 1}`, false));
    v.gorseller.forEach((g, i) => {
      const no = i + 1;
      if (!g || typeof g !== 'object') { hata(`Görsel ${no} boş`); v.gorseller[i] = { ad: '', ciz() {} }; return; }
      if (!g.ciz && !g.resim) hata(`Görsel ${no}${g.ad ? ` (${g.ad})` : ''}: "ciz" ya da "resim" yok`);
      if (g.ciz && typeof g.ciz !== 'function') { hata(`Görsel ${no}: "ciz" bir fonksiyon olmalı`); g.ciz = null; }
      if (g.resim && !g.istem) S.uyar(`Görsel ${no}${g.ad ? ` (${g.ad})` : ''}: ChatGPT istemi ("istem") yazılmamış`);
      if (!kullanim.has(no)) S.uyar(`Görsel ${no}${g.ad ? ` (${g.ad})` : ''} notta hiçbir yere yerleştirilmemiş (yalnız kes-yapıştır sayfasında çıkar)`);
      else if (kullanim.get(no) > 1) S.uyar(`Görsel ${no} notta ${kullanim.get(no)} kez kullanılmış`);
    });
  }
  // Tek satırlık başlıklar (not başlığı, alt konu, ara başlık) genişliğe sığana kadar küçülür;
  // en küçük boyda da sığmazsa taşma sayılır. Sığan başlığın boyu değişmez.
  function sigdir(S, metin, boy, enAz, gen, ad) {
    let b = boy;
    while (S.genislik(metin, b, { class: 'kalin' }) > gen && b > enAz) b -= 1;
    if (S.genislik(metin, b, { class: 'kalin' }) > gen) S.tasmaKontrol(`${ad} satıra sığmıyor (kısaltın): ${metin}`, 1, 0);
    return b;
  }
  // Sayfadaki yazılar sağ kenardan taşıyor mu? (bölünemeyen çok uzun sözcük gibi)
  function yatayTasmaDenetimi(S0, svg, sayfaNo) {
    for (const t of svg.children) {
      if (t.tagName !== 'text') continue;
      let k; try { k = t.getBBox(); } catch (e) { continue; }
      if (k.width && k.x + k.width > SAG + 22) S0.tasmaKontrol(`Sayfa ${sayfaNo}: "${t.textContent.trim().slice(0, 40)}…" satırı sağdan taşıyor (bölünemeyen uzun sözcük?)`, 1, 0);
    }
  }
  // Başlık kutusu: dalgalı kenarlı kırmızı kutu, yanında yıldız/kalp süsleri
  function baslikKutusu(S, metin, bb, ust) {
    const bw = S.genislik(metin, bb, { class: 'kalin' }), h = bb * 1.45, cx = 655;
    dalgaliKutu(S, cx - bw / 2 - 50, ust, bw + 100, h, R.kirmizi, 3);
    S.yazi(cx, ust + h / 2 + bb * 0.35, metin, bb, { class: 'kalin', 'text-anchor': 'middle', fill: R.kirmizi });
    if (bb >= 56) {
      yildizCiz(S, cx - bw / 2 - 100, ust + 30, bb / 4, R.sari); yildizCiz(S, cx - bw / 2 - 82, ust + h - 20, bb / 7, R.pembe);
      yildizCiz(S, cx + bw / 2 + 96, ust + 36, bb / 5.5, R.mavi); kalpCiz(S, cx + bw / 2 + 92, ust + h - 18, bb / 6, R.pembe);
    } else { yildizCiz(S, cx - bw / 2 - 86, ust + h / 2, bb / 3.5, R.sari); kalpCiz(S, cx + bw / 2 + 86, ust + h / 2, bb / 4.5, R.pembe); }
  }

  // ---- Blokların yüksekliği (yerleştirmek için önce ölçülür) ve çizimi ----
  // y: bloğun ilk yazı satırının taban çizgisi; kutulu bloklar y - 30'dan başlar. w: bloğun genişliği.
  const ikiGenislik = (b, w) => {
    const sagGorsel = b.iki[1].some(x => x && x.gorsel);
    const sw = sagGorsel ? KW : Math.round(w * (1 - (b.oran || 0.6)));
    return [w - sw - 40, sw];
  };
  const agacOlc = (S, b, w) => {
    const n = b.dallar.length, dw = Math.min(230, w / n - 14);
    const altlar = b.dallar.map(d => (d && d.alt ? 26 + satirSay(S, d.alt, 28, dw - 20) * 34 : 0));
    return { n, dw, altlar, enAlt: Math.max(...altlar) };
  };
  const bolmeH = (x) => (x.baslik ? 110 : 60) + (x.bos ? 40 : (bolmeAdimlari(x.bolunen, x.bolen).length) * BOL_AR) + (x.alt ? 66 : 0) + 30;
  function yukseklik(S, b, w, icte) {
    w = w || SAG - SOL;
    if (b.konu) return KONU_H;
    if (b.ara) return ARA_H;
    if (b.tanim) return 86 + (satirSay(S, b.tanim, 36, w - 80) - 1) * 46 + 24;
    if (b.madde) return satirSay(S, b.madde, MADDE_BOY, w - 32) * MADDE_SATIR + 14;
    if (b.adim) return b.adim.reduce((t, m) => t + satirSay(S, m, MADDE_BOY, w - 50) * MADDE_SATIR + 14, 0);
    if (b.ornek) return satirSay(S, '→ ' + b.ornek, 31, w - 60) * 44 + 12;
    if (b.dikkat) return bulutH(S, b.dikkat, w - 20) + 56;
    if (b.hatirlatici) return bulutH(S, b.hatirlatici, w - 20) + 56;
    if (b.kutu) return (b.baslik ? 88 : 48) + (satirSay(S, b.kutu, 31, w - 80) - 1) * 42 + 26 + 24;
    if (b.tablo) return 34 + 58 + b.satirlar.length * (b.sh || 44) + 24;
    if (b.harita) return 165 + (Math.ceil(b.kollar.length / 2) - 1) * 108;
    if (b.agac) { const a = agacOlc(S, b, w); return a.enAlt ? 300 + a.enAlt / 2 + 24 : 186 + 29 + 24; }
    if (b.bolme) return Math.max(...b.bolme.map(bolmeH));
    if (b.iki) {
      const [lw, rw] = ikiGenislik(b, w);
      const sutun = (liste, sw) => liste.reduce((t, x) => t + (blokTuru(x) ? yukseklik(S, x, sw, true) : 0), 0);
      return Math.max(sutun(b.iki[0], lw), sutun(b.iki[1], rw));
    }
    if (b.gorsel) {
      if (icte) return KH + 62;
      const gen = w - KW - 30;
      const metin = (b.metin || []).reduce((t, m) => t + satirSay(S, m, MADDE_BOY, gen - 32) * MADDE_SATIR + 14, 0);
      return Math.max(40 + metin, 58 + KH);
    }
    if (b.gorseller) return 68 + KH;
    return 0;
  }

  function blokCiz(S, svg, v, b, x, y, w, icte, d) {
    const bas = y;
    const madde = (mx, yy, metin, gen, imiRenk) => {
      yildizCiz(S, mx + 11, yy - 11, 12, imiRenk || IMLER[d.imi++ % IMLER.length]);
      return yazIsaretli(S, mx + 32, yy, metin, MADDE_BOY, gen - 32, MADDE_SATIR, MUR);
    };
    const yapistirKutusu = (no, kx, ky) => {
      makas(svg, kx + 14, ky + 17);
      S.yazi(kx + 36, ky + 26, `Görsel ${no} — buraya yapıştır`, 26, { class: 'kalin', fill: R.pembe });
      gorselCiz(S, v, no, kx, ky + 38, true, R.pembe);
    };
    if (b.konu) {
      const kb = sigdir(S, b.konu, 40, 30, w - 40, 'Alt konu başlığı');
      kalpCiz(S, x + 14, y + 26, 14, R.kirmizi);
      S.yazi(x + 40, y + 38, b.konu, kb, { class: 'kalin', fill: MUR });
      dalgaCiz(S, x + 40, x + 40 + S.genislik(b.konu, kb, { class: 'kalin' }), y + 52, R.pembe, 2.6);
    } else if (b.ara) {
      const ab = sigdir(S, b.ara, 34, 26, w - 44, 'Ara başlık');
      const aw = S.genislik(b.ara, ab, { class: 'kalin' });
      S.ekle(S.rc.rectangle(x, y + 4, aw + 44, 52, S.o({ stroke: '#5a6478', strokeWidth: 1.6, roughness: 1, fill: HAPLAR[d.ara++ % HAPLAR.length], fillStyle: 'solid' })));
      S.yazi(x + 22, y + 41, b.ara, ab, { class: 'kalin', fill: R.lacivert });
    } else if (b.tanim) {
      const sat = satirSay(S, b.tanim, 36, w - 80), h = 86 + (sat - 1) * 46;
      dalgaliKutu(S, x + 4, y - 30, w - 4, h, R.mavi, 2.4);
      yazIsaretli(S, x + 40, y + 25, b.tanim, 36, w - 80, 46, MUR, { alt: true, altRenk: R.mavi });
    } else if (b.madde) {
      madde(x, y, b.madde, w);
    } else if (b.adim) {
      let yy = y;
      b.adim.forEach((m, i) => {
        S.ekle(S.rc.circle(x + 16, yy - 11, 34, S.o({ stroke: R.lacivert, strokeWidth: 1.6, roughness: 0.8, fill: HAPLAR[i % HAPLAR.length], fillStyle: 'solid' })));
        S.yazi(x + 16, yy - 2, String(i + 1), 24, { class: 'kalin', 'text-anchor': 'middle', fill: R.lacivert });
        yy += yazIsaretli(S, x + 50, yy, m, MADDE_BOY, w - 50, MADDE_SATIR, MUR) * MADDE_SATIR + 14;
      });
    } else if (b.ornek) {
      yazIsaretli(S, x + 60, y, '→ ' + b.ornek, 31, w - 60, 44, R.mavi);
    } else if (b.dikkat) {
      hatirlaticiCiz(S, x + 10, y - 20, w - 20, 'Dikkat!', b.dikkat, 'unlem');
    } else if (b.hatirlatici) {
      hatirlaticiCiz(S, x + 10, y - 20, w - 20, b.baslik || 'Aklımda kalsın', b.hatirlatici, b.simge || 'yildiz');
    } else if (b.kutu) {
      const renk = renkAdi(b.renk, R.sari), ust = y - 30, bs = b.baslik ? 88 : 48;
      const kh = bs + (satirSay(S, b.kutu, 31, w - 80) - 1) * 42 + 26;
      taslakKutu(S, x + 6, ust, w - 6, kh, renk, 2.6);
      if (b.baslik) { yildizCiz(S, x + 40, ust + 30, 13, renk); S.yazi(x + 62, ust + 42, b.baslik, 32, { class: 'kalin', fill: MUR }); }
      yazIsaretli(S, x + 40, ust + bs, b.kutu, 31, w - 80, 42, MUR);
    } else if (b.tablo) {
      const ust = y - 30, sh = b.sh || 44, bh = 58, ty = ust + 34, h = bh + b.satirlar.length * sh, cw = (w - 8) / b.tablo.length, tx = x + 8;
      cizEtiketi(S, tx + 4, ust + 18, 'Tabloyu defterine çiz');
      taslakKutu(S, tx, ty, w - 8, h, MUR, 2.4);
      taslakCizgi(S, tx, ty + bh, tx + w - 8, ty + bh, MUR, 2.4);
      for (let i = 1; i < b.tablo.length; i++) taslakCizgi(S, tx + i * cw, ty, tx + i * cw, ty + h, MUR, 2);
      for (let j = 1; j < b.satirlar.length; j++) taslakCizgi(S, tx + 4, ty + bh + j * sh, tx + w - 12, ty + bh + j * sh, '#8a93a6', 1.2);
      b.tablo.forEach((bsl, i) => {
        const t = typeof bsl === 'string' ? bsl : bsl.t, renk = typeof bsl === 'string' ? BASLIK_RENK[i % BASLIK_RENK.length] : renkAdi(bsl.renk, MUR);
        S.yazi(tx + i * cw + cw / 2, ty + 41, t, sigdir(S, t || ' ', 33, 22, cw - 14, 'Tablo başlığı'), { class: 'kalin', 'text-anchor': 'middle', fill: renk });
      });
      b.satirlar.forEach((s, j) => s.forEach((t, i) => {
        if (!t) return;
        const fb = kutuBoyu(S, t, 30, 22, cw - 14, 'Tablo hücresi');
        yazIsaretli(S, tx + i * cw + cw / 2, ty + bh + j * sh + sh / 2 + 10, t, fb, cw - 14, sh, MUR, { orta: true });
      }));
    } else if (b.harita) {
      const ust = y - 30, n = b.kollar.length, sol = Math.ceil(n / 2), sag = n - sol, dy = 108, bw = Math.min(340, (w - 300) / 2), bh = 62;
      const cx = x + w / 2, cy = ust + 84 + (sol - 1) * dy / 2, Lx = x + bw / 2 + 6, Rx = x + w - bw / 2 - 6;
      const yer = [];
      for (let i = 0; i < sol; i++) yer.push([Lx, ust + 84 + i * dy]);
      for (let i = 0; i < sag; i++) yer.push([Rx, ust + 84 + i * dy + (sol - sag) * dy / 2]);
      cizEtiketi(S, x + 4, ust + 18, 'Kavram haritasını defterine çiz');
      const mb = kutuBoyu(S, b.harita, 36, 26, w - 2 * bw - 60, 'Kavram haritasının merkezi');
      const ow = Math.max(250, S.genislik(b.harita, mb, { class: 'kalin' }) + 70);
      yer.forEach(([bx, by]) => taslakCizgi(S, cx + (bx < cx ? -ow / 2 + 20 : ow / 2 - 20), cy, bx + (bx < cx ? bw / 2 : -bw / 2), by, MUR, 2));
      taslakOval(S, cx, cy, ow, 86, R.kirmizi);
      S.yazi(cx, cy + 12, b.harita, mb, { class: 'kalin', 'text-anchor': 'middle', fill: R.kirmizi });
      yer.forEach(([bx, by], i) => {
        taslakKutu(S, bx - bw / 2, by - bh / 2, bw, bh, R.yesil, 2.4);
        if (b.kollar[i]) yazIsaretli(S, bx, by + 11, b.kollar[i], kutuBoyu(S, b.kollar[i], 31, 22, bw - 16, 'Kavram haritası kutusu'), bw - 16, 36, MUR, { orta: true });
      });
    } else if (b.agac) {
      const ust = y - 30, a = agacOlc(S, b, w), cx = x + w / 2, cy = ust + 88, y2 = ust + 186, y3 = ust + 300;
      const xs = b.dallar.map((_, i) => x + w / a.n * i + w / a.n / 2);
      cizEtiketi(S, x + 4, ust + 18, b.etiket || 'Kavram haritasını defterine çiz');
      const kb = kutuBoyu(S, b.agac, 34, 24, w - 40, 'Ağacın kökü');
      taslakOval(S, cx, cy, Math.max(220, S.genislik(b.agac, kb, { class: 'kalin' }) + 80), 76, R.kirmizi);
      xs.forEach(bx => taslakCizgi(S, cx + (bx - cx) * 0.35, cy + 34, bx, y2 - 29, MUR, 2));
      S.yazi(cx, cy + 12, b.agac, kb, { class: 'kalin', 'text-anchor': 'middle', fill: R.kirmizi });
      b.dallar.forEach((dal, i) => {
        const t = typeof dal === 'string' ? dal : dal.t;
        taslakKutu(S, xs[i] - a.dw / 2, y2 - 29, a.dw, 58, R.mavi, 2.4);
        if (t) yazIsaretli(S, xs[i], y2 + 11, `**${t}**`, kutuBoyu(S, `**${t}**`, 31, 22, a.dw - 12, 'Ağaç dalı'), a.dw - 12, 36, MUR, { orta: true });
        if (dal && dal.alt) {
          const ah = a.altlar[i];
          taslakCizgi(S, xs[i], y2 + 29, xs[i], y3 - ah / 2, MUR, 2);
          taslakKutu(S, xs[i] - a.dw / 2, y3 - ah / 2, a.dw, ah, R.yesil, 2.2);
          yazIsaretli(S, xs[i], y3 - ah / 2 + 40, dal.alt, 28, a.dw - 20, 34, MUR, { orta: true });
        }
      });
    } else if (b.bolme) {
      const kol = w / b.bolme.length, ust = y - 30;
      b.bolme.forEach((bl, k) => {
        const kx = x + k * kol;
        if (bl.baslik) S.yazi(kx + 30, ust + 34, bl.baslik, 30, { class: 'kalin', fill: BASLIK_RENK[(k + 1) % BASLIK_RENK.length] });
        const by = ust + (bl.baslik ? 110 : 60);
        bolmeCiz(S, kx + 70, by, bl.bolunen, bl.bolen, bl.bos);
        const satir = bl.bos ? 0 : bolmeAdimlari(bl.bolunen, bl.bolen).length;
        if (bl.alt) yazIsaretli(S, kx + 30, by + satir * BOL_AR + 66, bl.alt, 27, kol - 30, 34, MUR);
      });
    } else if (b.iki) {
      const [lw, rw] = ikiGenislik(b, w);
      [[b.iki[0], x, lw], [b.iki[1], x + lw + 40, rw]].forEach(([liste, sx, sw]) => {
        let yy = y;
        for (const ic of liste) { if (!blokTuru(ic)) continue; blokCiz(S, svg, v, ic, sx, yy, sw, true, d); yy += yukseklik(S, ic, sw, true); }
      });
    } else if (b.gorsel) {
      if (icte) yapistirKutusu(b.gorsel, x, y - 30);
      else {
        const gx = x + w - KW, metinGen = gx - 30 - x;
        let ty = y + 40;
        for (const m of b.metin || []) ty += madde(x, ty, m, metinGen) * MADDE_SATIR + 14;
        yapistirKutusu(b.gorsel, gx, y - 30);
      }
    } else if (b.gorseller) {
      const say = b.gorseller.length, bosluk = 40, top = say * KW + (say - 1) * bosluk;
      let gx = x + (w - top) / 2;
      for (const no of b.gorseller) { yapistirKutusu(no, gx, y - 30); gx += KW + bosluk; }
    }
    return bas + yukseklik(S, b, w, icte);
  }

  function notSayfalari(S0, v) {
    // 1) Bloklar sayfalara dağıtılır
    const sayfalar = [[]]; let y = UST_ILK;
    v.bloklar.forEach((b, i) => {
      if (!blokTuru(b)) return; // hatası notuDenetle'de bildirildi
      if (b.sayfa) { if (sayfalar[sayfalar.length - 1].length) { sayfalar.push([]); y = UST; } return; }
      const h = yukseklik(S0, b);
      // Başlıklar (konu, ara) ve 'birlikte: true' işaretli bloklar bir sonraki blokla aynı sayfada kalır (zincir).
      let gerek = h;
      for (let j = i; j < v.bloklar.length - 1; j++) {
        const bu = v.bloklar[j], sonraki = v.bloklar[j + 1];
        if (!(bu.konu || bu.ara || bu.birlikte) || !sonraki || sonraki.sayfa || !blokTuru(sonraki)) break;
        gerek += yukseklik(S0, sonraki);
      }
      if (y + gerek > ALT && sayfalar[sayfalar.length - 1].length) { sayfalar.push([]); y = UST; }
      sayfalar[sayfalar.length - 1].push(b); y += h;
    });
    if (sayfalar.length > 1 && !sayfalar[sayfalar.length - 1].length) sayfalar.pop(); // sondaki { sayfa: true } boş sayfa açmasın
    const n = sayfalar.length;
    if (n > 3) S0.uyar(`Not ${n} sayfa tuttu (kural: 1–3 sayfa). Konuyu iki nota bölmek ya da metni kısaltmak gerekebilir.`);
    // 2) Her sayfa çizilir
    const d = { ara: 0, imi: 0 };
    sayfalar.forEach((bloklar, si) => {
      const svg = yeniSayfa(si === 0 ? S0.svg : null);
      const S = si === 0 ? S0 : Object.assign(Sketchnote.araclar(svg), { tasmaKontrol: S0.tasmaKontrol });
      defterZemini(svg);
      if (si === 0) baslikKutusu(S, v.baslik, sigdir(S, v.baslik, 68, 40, SAG - SOL - 260, 'Not başlığı'), 40);
      else baslikKutusu(S, v.baslik, sigdir(S, v.baslik, 40, 24, SAG - SOL - 200, 'Devam başlığı'), 30);
      if (v.ders) S.yazi(SAG, 58, v.ders, 24, { class: 'kalin', 'text-anchor': 'end', fill: '#8a93a6' });
      if (n > 1) S.yazi(655, 1735, `${si + 1} / ${n}`, 26, { class: 'kalin', 'text-anchor': 'middle', fill: R.gri });
      let y = si === 0 ? UST_ILK : UST;
      for (const b of bloklar) y = blokCiz(S, svg, v, b, SOL, y, SAG - SOL, false, d);
      S0.tasmaKontrol(`Sayfa ${si + 1}: tek bir blok sayfaya sığmayacak kadar uzun`, y - 40, ALT + 10);
      yatayTasmaDenetimi(S0, svg, si + 1);
    });
    return n;
  }

  function kesSayfalari(S0, v, renkli) {
    const gruplar = [];
    if (!v.gorseller.length) throw new Error('Bu notta görsel yok; kes-yapıştır sayfası hazırlanamaz.');
    for (let i = 1; i <= v.gorseller.length; i += 2) gruplar.push(i + 1 <= v.gorseller.length ? [i, i + 1] : [i]);
    gruplar.forEach((grp, si) => {
      const svg = yeniSayfa(si === 0 ? S0.svg : null);
      const S = si === 0 ? S0 : Object.assign(Sketchnote.araclar(svg), { tasmaKontrol: S0.tasmaKontrol });
      const ogrenci = grp.length === 2 ? 4 : 8;
      const kesBaslik = v.baslik + ' — kes-yapıştır görselleri' + (gruplar.length > 1 ? ` (${si + 1}/${gruplar.length})` : '');
      S.yazi(620, 62, kesBaslik, sigdir(S, kesBaslik, 34, 20, 1160, 'Kes-yapıştır başlığı'), { class: 'kalin', 'text-anchor': 'middle' });
      const aciklama = grp.length === 2 ? `her satır bir öğrenci: Görsel ${grp[0]} + Görsel ${grp[1]}` : `Görsel ${grp[0]}`;
      S.yazi(620, 102, `${ogrenci} öğrenci için · ${aciklama} · 8,5 × 6 cm · kesik çizgiden kesin`, 24, { 'text-anchor': 'middle', fill: '#444' });
      const bosluk = 56, x0 = (1240 - 2 * KW - bosluk) / 2, y0 = 135, satirAra = (1754 - 30 - y0 - 4 * KH) / 3;
      for (let h = 0; h < 8; h++) {
        const sat = Math.floor(h / 2), sut = h % 2;
        const x = x0 + sut * (KW + bosluk), y = y0 + sat * (KH + satirAra);
        gorselCiz(S, v, grp[h % grp.length], x, y, renkli, '#555');
        if (sut === 0) makas(svg, x - 22, y + KH / 2);
      }
    });
    return gruplar.length;
  }

  function defterNotu(v) {
    return Sketchnote.ciz(S => {
      const [mod, ...parametre] = (location.hash || '#not').slice(1).split('&');
      const secili = Number((parametre.find(p => p.startsWith('s=')) || 's=0').slice(2));
      const kes = mod.startsWith('kes');
      notuDenetle(S, v);
      document.title = v.baslik + (kes ? ' — kes-yapıştır' : ' — defter notu');
      const n = kes ? kesSayfalari(S, v, mod === 'kes-renkli') : notSayfalari(S, v);
      document.body.dataset[kes ? 'kesSayfa' : 'sayfa'] = String(n);
      if (secili) document.querySelectorAll('.sayfa').forEach((d, i) => { d.style.display = i + 1 === secili ? '' : 'none'; });
    });
  }

  Sketchnote.defterNotu = defterNotu;
  Sketchnote.dikey = dikey;
  Sketchnote.R = R;
})();
