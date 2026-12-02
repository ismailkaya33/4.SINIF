// Fen — Mıknatıslar: 4 alt konu (öğretmen seçti 2026-11-13; kazanım kodları doğrulanmalı).
// 8 görselin hepsi kodla, sade çizgi tarzında (öğretmenin kararı 2026-12-03: kalabalık renkli karikatür yerine minimalist
// ama etkileyici çizim). Renk yalnız mıknatısın kırmızı (N) – mavi (S) uçlarında; bilgi taşıdığı için.
// Bilgi kontrolü: anahtarların çoğu pirinçtir (çekilmez) → örnek olarak kullanılmadı; alüminyum kutu, bakır, altın çekilmez;
// mıknatıs etkisi kâğıt/cam/su/plastikten geçer; çekim kutuplarda en güçlü.

// --- ortak küçük çizimler (S = çizim bağlamı) ---
function cubukMiknatis(S, x, y, w, h) {   // sol yarı N (kırmızı), sağ yarı S (mavi)
  const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
  ekle(rc.rectangle(x, y, w / 2, h, o({ fill: S.r(R.kirmizi), fillStyle: 'hachure', hachureGap: 5, strokeWidth: 2.4 })));
  ekle(rc.rectangle(x + w / 2, y, w / 2, h, o({ fill: S.r(R.mavi), fillStyle: 'hachure', hachureGap: 5, strokeWidth: 2.4 })));
  yazi(x + w / 4, y + h / 2 + 8, 'N', 22, { class: 'kalin', 'text-anchor': 'middle' });
  yazi(x + 3 * w / 4, y + h / 2 + 8, 'S', 22, { class: 'kalin', 'text-anchor': 'middle' });
}
function atas(S, x, y, aci = 0, k = 1) {   // dikey ataş; (x, y) üst uç
  const { rc, o, ekle } = S;
  const d = `M ${x} ${y} l 0 ${22 * k} a ${4.5 * k} ${4.5 * k} 0 0 0 ${9 * k} 0 l 0 ${-24 * k} a ${3.5 * k} ${3.5 * k} 0 0 0 ${-6.5 * k} 0 l 0 ${18 * k}`;
  const g = rc.path(d, o({ strokeWidth: 1.6, roughness: 0.5 }));
  if (aci) g.setAttribute('transform', `rotate(${aci} ${x} ${y})`);
  ekle(g);
}
function igne(S, x, y, aci = 0) {          // toplu iğne
  const { rc, o, ekle } = S;
  const g1 = rc.line(x, y + 6, x, y + 44, o({ strokeWidth: 1.8, roughness: 0.4 }));   // başı mıknatısa değer
  const g2 = rc.circle(x, y + 5, 10, o({ fill: '#111', fillStyle: 'solid', strokeWidth: 1 }));
  for (const g of [g1, g2]) { if (aci) g.setAttribute('transform', `rotate(${aci} ${x} ${y})`); ekle(g); }
}
function civi(S, x, y, aci = 0) {          // demir çivi: üstte baş
  const { rc, o, ekle } = S;
  const g1 = rc.line(x - 8, y + 1, x + 8, y + 1, o({ strokeWidth: 3.4, roughness: 0.3 }));
  const g2 = rc.path(`M ${x} ${y} L ${x} ${y + 44} L ${x + 1.5} ${y + 52}`, o({ strokeWidth: 2.8, roughness: 0.4 }));
  for (const g of [g1, g2]) { if (aci) g.setAttribute('transform', `rotate(${aci} ${x} ${y})`); ekle(g); }
}
function etiket(S, t, boy = 20) {
  S.yazi(255, 338, t, boy, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(Sketchnote.R.lacivert) });
}

Sketchnote.defterNotu({
  baslik: 'MIKNATISLAR',
  bloklar: [
    { konu: '1. Mıknatıs ve çektiği maddeler' },
    { madde: 'Bazı maddeleri **kendine çeken** cisimlere **mıknatıs** denir.' },
    { madde: 'Mıknatıs **demir, nikel, kobalt** ve bunları içeren cisimleri **çeker**: ataş, toplu iğne, demir çivi, çelik vida.' },
    { madde: 'Mıknatıs **tahta, plastik, cam, kâğıt, kumaş, lastik** gibi maddeleri **çekmez**.' },
    { dikkat: 'Her metal mıknatısa yapışmaz! **Alüminyum** içecek kutusu, **bakır** tel ve **altın** yüzük mıknatısa yapışmaz.' },
    { gorseller: [1, 2] },

    { konu: '2. Mıknatısın kutupları' },
    { madde: 'Mıknatısın iki ucuna **kutup** denir: **kuzey kutbu (N)** ve **güney kutbu (S)**.' },
    { madde: 'Mıknatısın çekim etkisi **kutuplarında en güçlü**, ortasında en zayıftır.' },
    { madde: '**Aynı** kutuplar birbirini **iter** (N ile N, S ile S). **Zıt** kutuplar birbirini **çeker** (N ile S).' },
    { gorseller: [3, 4] },

    { konu: '3. Mıknatısın şekilleri ve aradan etkisi' },
    { madde: 'Mıknatıslar farklı şekillerde olabilir: **çubuk**, **U (at nalı)**, **halka** ve **disk** mıknatıs.' },
    { madde: 'Mıknatısın etkisi **kâğıt, karton, cam, su** ve **plastik** gibi maddelerin **içinden geçer**.' },
    { ornek: 'Kâğıdın altında gezdirilen mıknatıs, kâğıdın üstündeki ataşı hareket ettirir.' },
    { ornek: 'Su dolu bardağın dibindeki ataş, bardağın dışından mıknatısla yukarı çıkarılabilir.' },
    { gorseller: [5, 6] },

    { konu: '4. Mıknatısların kullanım alanları' },
    { madde: 'Buzdolabı kapağı ve süsleri, çanta ve kalemlik kapakları, **pusula**, mıknatıslı oyuncaklar ve yazı tahtası mıknatısları.', birlikte: true },
    { madde: 'Hurdalıklarda büyük **mıknatıslı vinçler** demir parçalarını öteki atıklardan ayırır.', birlikte: true },
    { dikkat: 'Küçük mıknatıslar **yutulursa çok tehlikelidir**. Mıknatısları banka kartı gibi manyetik şeritli kartlara yaklaştırmayız.', birlikte: true },
    { gorseller: [7, 8] },
  ],

  gorseller: [
    // 1 — Çektikleri: havada tutulan mıknatısın altında asılı ataş, iğne, çivi
    { ad: 'Mıknatısın çektikleri', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      yazi(255, 36, 'Mıknatıs ÇEKER', 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.yesil) });
      cubukMiknatis(S, 95, 62, 320, 58);
      // sol uç (N): üç ataşlık zincir ve çivi
      atas(S, 112, 120, 0, 1.5); atas(S, 113, 158, 5, 1.5); atas(S, 115, 196, -4, 1.5);
      civi(S, 160, 121, -6);
      // sağ uç (S): toplu iğneler ve çivi (hepsi mıknatısa değiyor)
      igne(S, 362, 120, -10); igne(S, 380, 120, 4); igne(S, 398, 120, 14); civi(S, 340, 121, 5);
      yazi(135, 290, 'ataş zinciri', 19, { class: 'kalin', 'text-anchor': 'middle' });
      yazi(255, 200, 'demir çivi', 19, { class: 'kalin', 'text-anchor': 'middle' });
      S.ok([[214, 192], [190, 180], [172, 166]], S.m(R.lacivert)); S.ok([[296, 192], [318, 186], [334, 190]], S.m(R.lacivert));
      yazi(380, 290, 'toplu iğne', 19, { class: 'kalin', 'text-anchor': 'middle' });
      etiket(S, 'Demir, nikel, kobalt içeren cisimleri çeker');
    } },
    // 2 — Çekmedikleri: mıknatısın yanında yapışmadan duran nesneler
    { ad: 'Mıknatısın çekmedikleri', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      yazi(255, 36, 'Mıknatıs ÇEKMEZ', 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      // mıknatıs ortada; çevresinde çekmediği nesneler, aralarında kırmızı çarpı
      cubukMiknatis(S, 195, 150, 120, 46);
      const lbl = (x, y, t) => yazi(x, y, t, 18, { class: 'kalin', 'text-anchor': 'middle' });
      const carpi = (x, y) => { ekle(rc.line(x - 7, y - 7, x + 7, y + 7, o({ strokeWidth: 2.4, stroke: S.r(R.kirmizi) }))); ekle(rc.line(x + 7, y - 7, x - 7, y + 7, o({ strokeWidth: 2.4, stroke: S.r(R.kirmizi) }))); };
      // sol üst: kurşun kalem (tahta)
      ekle(rc.path('M 40 92 L 140 92 L 158 82 L 140 72 L 40 72 Z', o({ strokeWidth: 2.2 }))); ekle(rc.line(140, 72, 140, 92, o({ strokeWidth: 1.4 })));
      lbl(98, 118, 'tahta kalem'); carpi(176, 128);
      // sol alt: silgi (plastik)
      ekle(rc.rectangle(70, 214, 62, 36, o({ strokeWidth: 2.2 }))); lbl(101, 274, 'plastik silgi'); carpi(168, 222);
      // sağ üst: alüminyum kutu
      ekle(rc.rectangle(392, 52, 52, 80, o({ strokeWidth: 2.2 }))); ekle(rc.ellipse(418, 52, 52, 14, o({ strokeWidth: 1.6 })));
      lbl(418, 154, 'alüminyum kutu'); carpi(344, 136);
      // sağ alt: cam bilye ve kâğıt
      ekle(rc.circle(372, 238, 40, o({ strokeWidth: 2.2 }))); ekle(rc.arc(372, 238, 22, 22, Math.PI, Math.PI * 1.5, false, o({ strokeWidth: 1.4 })));
      lbl(372, 282, 'cam bilye'); carpi(338, 214);
      ekle(rc.path('M 440 260 L 440 206 L 474 206 L 486 218 L 486 260 Z', o({ strokeWidth: 2 }))); lbl(463, 282, 'kâğıt');
      etiket(S, 'Tahta, plastik, cam, kâğıt ve alüminyumu çekmez');
    } },
    // 3 — Kutupların etkileşimi (kodla)
    { ad: 'Kutuplar: iter mi, çeker mi?', ciz(S) {
      const { rc, o, ekle, yazi, ok } = S, R = Sketchnote.R;
      yazi(270, 40, 'Kutuplar: İter mi, Çeker mi?', 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      const mik = (x, y, sol) => { // sol: 'N' ya da 'S' (soldaki uç)
        const sag = sol === 'N' ? 'S' : 'N', renk = { N: R.kirmizi, S: R.mavi };
        for (const [i, k] of [[0, sol], [1, sag]]) {
          ekle(rc.rectangle(x + i * 50, y, 50, 40, o({ fill: S.r(renk[k]), fillStyle: 'hachure', hachureGap: 6, strokeWidth: 2.2 })));
          yazi(x + i * 50 + 25, y + 30, k, 26, { class: 'kalin', 'text-anchor': 'middle' });
        }
      };
      const satir = (y, a, b, sonuc, cek) => {
        // Mıknatıs 100 birim geniş. Oklar iki mıknatısın arasındaki boşlukta durur (kutup harflerinin üstüne binmez):
        // çekerken birbirine doğru (→ ←), iterken birbirinden uzağa (← →).
        mik(20, y, a); mik(cek ? 188 : 216, y, b);
        if (cek) { ok([[124, y + 20], [137, y + 21], [151, y + 20]], S.m(R.yesil)); ok([[184, y + 20], [171, y + 21], [157, y + 20]], S.m(R.yesil)); }
        else { ok([[164, y + 20], [146, y + 21], [127, y + 20]], S.m(R.kirmizi)); ok([[172, y + 20], [190, y + 21], [209, y + 20]], S.m(R.kirmizi)); }
        yazi(330, y + 18, sonuc, 22, { class: 'kalin', fill: S.m(cek ? R.yesil : R.kirmizi) });
        yazi(330, y + 42, cek ? 'zıt kutuplar' : 'aynı kutuplar', 18, { fill: S.m(R.lacivert) });
      };
      satir(76, 'N', 'N', 'ÇEKER', true);
      satir(160, 'N', 'S', 'İTER', false);
      satir(244, 'S', 'N', 'İTER', false);
      yazi(255, 340, 'N: kuzey kutbu (kırmızı)  •  S: güney kutbu (mavi)', 18, { 'text-anchor': 'middle', fill: S.m(R.lacivert) });
    } },
    // 4 — Çekim kutuplarda güçlü: uçlarda ataş salkımı, ortada boş
    { ad: 'Çekim kutuplarda güçlü', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      cubukMiknatis(S, 105, 120, 300, 50);
      // sol uç salkımı
      [[110, 170, 0], [122, 170, 12], [100, 172, -14], [114, 196, 8], [128, 198, -6], [104, 222, 4], [118, 226, 15],
       [112, 92, 180], [126, 94, 168], [98, 96, 192]].forEach(([x, y, a]) => atas(S, x, y, a, 0.9));
      // sağ uç salkımı
      [[392, 170, 0], [404, 170, -12], [380, 172, 14], [396, 196, -8], [384, 198, 6], [404, 222, -4], [390, 226, -15],
       [396, 92, 180], [410, 94, 192], [382, 96, 168]].forEach(([x, y, a]) => atas(S, x, y, a, 0.9));
      // ortada tek ataş bile yok → kesik çizgili boş alan
      ekle(rc.rectangle(205, 184, 100, 46, o({ strokeWidth: 1.4, strokeLineDash: [5, 5], roughness: 0.6 })));
      yazi(255, 214, 'boş', 19, { 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      yazi(112, 290, 'güçlü', 21, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.yesil) });
      yazi(398, 290, 'güçlü', 21, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.yesil) });
      yazi(255, 290, 'zayıf', 21, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      etiket(S, 'Çekim kutuplarda en güçlü, ortada en zayıf');
    } },
    // 5 — Mıknatıs şekilleri (kodla)
    { ad: 'Mıknatıs şekilleri', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      yazi(270, 40, 'Mıknatıs Şekilleri', 28, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      const K = S.r(R.kirmizi), M = S.r(R.mavi), dol = (r) => o({ fill: r, fillStyle: 'hachure', hachureGap: 6, strokeWidth: 2.2 });
      // çubuk
      ekle(rc.rectangle(30, 100, 80, 44, dol(K))); ekle(rc.rectangle(110, 100, 80, 44, dol(M)));
      yazi(70, 130, 'N', 24, { class: 'kalin', 'text-anchor': 'middle' }); yazi(150, 130, 'S', 24, { class: 'kalin', 'text-anchor': 'middle' });
      yazi(110, 176, 'çubuk', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      // U (at nalı)
      ekle(rc.path('M 300 70 L 300 130 A 50 50 0 0 0 400 130 L 400 70 L 372 70 L 372 130 A 22 22 0 0 1 328 130 L 328 70 Z', o({ fill: S.r('#c9c9c9'), fillStyle: 'hachure', hachureGap: 8, strokeWidth: 2.2 })));
      ekle(rc.rectangle(300, 62, 28, 30, dol(K))); ekle(rc.rectangle(372, 62, 28, 30, dol(M)));
      yazi(284, 86, 'N', 20, { class: 'kalin', 'text-anchor': 'middle' }); yazi(416, 86, 'S', 20, { class: 'kalin', 'text-anchor': 'middle' });
      yazi(350, 210, 'U (at nalı)', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      // halka
      ekle(rc.circle(110, 270, 90, dol(M))); ekle(rc.circle(110, 270, 40, o({ fill: '#fff', fillStyle: 'solid', strokeWidth: 2 })));
      yazi(110, 340, 'halka', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      // disk
      ekle(rc.ellipse(350, 262, 110, 40, dol(K))); ekle(rc.line(295, 262, 295, 282, o())); ekle(rc.line(405, 262, 405, 282, o()));
      ekle(rc.path('M 295 282 A 55 20 0 0 0 405 282', o({ fill: S.r(R.mavi), fillStyle: 'hachure', hachureGap: 6 })));
      yazi(350, 340, 'disk', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
    } },
    // 6 — Etki kartondan geçer: yandan kesit; üstte ataş, altta mıknatıs birlikte ilerler
    { ad: 'Etki kartondan geçer', ciz(S) {
      const { rc, o, ekle, yazi, ok } = S, R = Sketchnote.R;
      yazi(255, 36, 'Yandan bakış', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      ekle(rc.rectangle(30, 160, 450, 14, o({ fill: S.r('#d9b98c'), fillStyle: 'hachure', hachureGap: 6, strokeWidth: 2.4 })));
      yazi(478, 150, 'karton', 19, { class: 'kalin', 'text-anchor': 'end' });
      // eski konum (kesik çizgili)
      ekle(rc.rectangle(92, 132, 60, 22, o({ strokeWidth: 1.2, strokeLineDash: [4, 4] })));
      ekle(rc.rectangle(92, 180, 64, 40, o({ strokeWidth: 1.2, strokeLineDash: [4, 4] })));
      // ataş (yatay, büyük) kartonun üstünde
      ekle(rc.path('M 292 154 l 54 0 a 8 8 0 0 0 0 -16 l -58 0 a 6 6 0 0 0 0 12 l 48 0', o({ strokeWidth: 2.2, roughness: 0.5 })));
      yazi(318, 122, 'ataş', 20, { class: 'kalin', 'text-anchor': 'middle' });
      // mıknatıs kartonun altında
      ekle(rc.rectangle(286, 180, 32, 40, o({ fill: S.r(R.kirmizi), fillStyle: 'hachure', hachureGap: 4, strokeWidth: 2.2 })));
      ekle(rc.rectangle(318, 180, 32, 40, o({ fill: S.r(R.mavi), fillStyle: 'hachure', hachureGap: 4, strokeWidth: 2.2 })));
      yazi(318, 244, 'mıknatıs', 20, { class: 'kalin', 'text-anchor': 'middle' });
      // birlikte hareket okları
      ok([[150, 100], [210, 98], [270, 100]], S.m(R.yesil));
      ok([[150, 262], [210, 264], [270, 262]], S.m(R.yesil));
      // etkinin geçtiğini gösteren kesik çizgiler
      for (const x of [300, 318, 336]) ekle(rc.line(x, 178, x, 158, o({ strokeWidth: 1.4, strokeLineDash: [3, 3], stroke: S.r(R.mavi) })));
      etiket(S, 'Mıknatısın etkisi kartonun içinden geçer');
    } },
    // 7 — Mıknatıslı vinç: demirler yukarı, tahta ve plastik yerde
    { ad: 'Mıknatıslı vinç', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      // vinç
      ekle(rc.line(70, 300, 70, 50, o({ strokeWidth: 4 }))); ekle(rc.line(70, 54, 330, 54, o({ strokeWidth: 4 })));
      ekle(rc.line(70, 110, 130, 54, o({ strokeWidth: 2 }))); ekle(rc.rectangle(40, 270, 60, 30, o({ strokeWidth: 2.4 })));
      ekle(rc.line(300, 54, 300, 120, o({ strokeWidth: 1.6 })));
      // yuvarlak mıknatıs (disk)
      ekle(rc.ellipse(300, 132, 90, 26, o({ fill: S.r(R.kirmizi), fillStyle: 'hachure', hachureGap: 5, strokeWidth: 2.4 })));
      ekle(rc.path('M 255 132 L 255 146 A 45 13 0 0 0 345 146 L 345 132', o({ fill: S.r(R.mavi), fillStyle: 'hachure', hachureGap: 5, strokeWidth: 2.4 })));
      // yapışan demir parçalar
      [[272, 160, 18, 8], [296, 162, 22, 9], [322, 159, 14, 12]].forEach(([x, y, w, h]) => ekle(rc.rectangle(x, y, w, h, o({ fill: '#111', fillStyle: 'cross-hatch', hachureGap: 3, strokeWidth: 1.6 }))));
      // yükselen demir (hareket çizgili)
      ekle(rc.rectangle(292, 214, 18, 9, o({ fill: '#111', fillStyle: 'cross-hatch', hachureGap: 3, strokeWidth: 1.6 })));
      for (const x of [294, 301, 308]) ekle(rc.line(x, 230, x, 244, o({ strokeWidth: 1.2 })));
      yazi(380, 200, 'demir', 19, { class: 'kalin', fill: S.m(R.yesil) });
      // yerde kalanlar
      ekle(rc.line(150, 300, 490, 300, o({ strokeWidth: 2.4 })));
      ekle(rc.rectangle(200, 282, 70, 14, o({ strokeWidth: 2 }))); ekle(rc.line(208, 289, 262, 289, o({ strokeWidth: 1 })));
      yazi(235, 276, 'tahta', 17, { 'text-anchor': 'middle' });
      ekle(rc.path('M 400 298 L 400 270 Q 400 262 408 260 L 408 252 L 418 252 L 418 260 Q 426 262 426 270 L 426 298 Z', o({ strokeWidth: 2 })));
      yazi(413, 244, 'plastik', 17, { 'text-anchor': 'middle' });
      etiket(S, 'Mıknatıslı vinç demir parçalarını ayırır');
    } },
    // 8 — Kullanım alanları (kodla)
    { ad: 'Mıknatıs nerede kullanılır?', ciz(S) {
      const { rc, o, ekle, yazi, ok, genislik } = S, R = Sketchnote.R, SARI = Sketchnote.SARI, MAVI = Sketchnote.MAVI;
      yazi(270, 40, 'Mıknatıs Nerede Kullanılır?', 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      ekle(rc.ellipse(255, 196, 150, 70, o({ fill: S.r(SARI), fillStyle: 'hachure', hachureGap: 7, strokeWidth: 2.6 })));
      yazi(255, 205, 'MIKNATIS', 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      const dallar = [[96, 96, 'buzdolabı kapağı'], [414, 96, 'çanta kapağı'], [74, 196, 'pusula'], [436, 196, 'oyuncaklar'], [110, 300, 'kalemlik kapağı'], [400, 300, 'hurda vinci']];
      for (const [x, y, t] of dallar) {
        const w = genislik(t, 20, { class: 'kalin' }) + 22, dx = x < 255 ? 1 : -1;
        const bas = [255 - dx * (Math.abs(y - 196) < 10 ? 76 : 44), 196 + (y - 196) * 0.36];
        const uc = [x + dx * (w / 2 + 6), y + (y < 196 ? 10 : y > 196 ? -14 : 0)];
        ok([bas, [(bas[0] + uc[0]) / 2, (bas[1] + uc[1]) / 2], uc], S.m(R.mavi));
        ekle(rc.rectangle(x - w / 2, y - 20, w, 34, o({ fill: S.r(MAVI), fillStyle: 'hachure', hachureGap: 9, fillWeight: 1, strokeWidth: 1.8 })));
        yazi(x, y + 3, t, 20, { class: 'kalin', 'text-anchor': 'middle' });
      }
    } },
  ],
});
