// 4/D — Kareli alanda adım adım işlem motoru (öğretmenin isteği, 2026-12-12).
// Matematik işlemlerini defterdeki gibi kareli zeminde, her adımda BİR BASAMAK ilerleyerek gösterir.
// Biçimler: alt alta (bölme: Türk usulü bölme çizgisi; çarpma: elde ile) ve yan yana (basamak değerine ayırarak).
// Hem tarayıcıda (tahta, portal) hem Node'da (kâğıt üreticisi) çalışır. Model: {hucre:[{r,c,t,s,h?,cls?}], cizgi:[...], adim:[metin]}
//   s = göründüğü adım (0 = baştan), h = gizlendiği adım (elde gibi geçici yazılar).
(function (kok) {
  const hane = n => String(n).length;

  // ---------- BÖLME, alt alta ----------
  function bolme(a, d) {
    const A = String(a), n = A.length, D = String(d), Q = String(Math.floor(a / d));
    const hucre = [], cizgi = [], adim = [`İşlemi yazalım: ${a} : ${d}`];
    let s = 0;
    const koy = (r, c, t, st, cls) => hucre.push({ r, c, t: String(t), s: st, cls });
    for (let i = 0; i < n; i++) koy(0, i + 1, A[i], 0);
    const dc = n + 2, gen = Math.max(D.length, Q.length);
    for (let i = 0; i < D.length; i++) koy(0, dc + i, D[i], 0, 'bolen');
    cizgi.push({ v: 1, c: dc, r1: 0, r2: 1, s: 0 }, { yatay: 1, r: 0, c1: dc, c2: dc + gen - 1, s: 0 });

    let idx = 0, cur = 0;
    while (idx < n - 1 && cur * 10 + +A[idx] < d) { cur = cur * 10 + +A[idx]; idx++; }
    cur = cur * 10 + +A[idx]; idx++;
    let son = idx, satir = 0, qi = 0, kalan = 0;
    if (idx > 1) adim[0] += `. İlk basamak ${A[0]}, ${d} sayısından küçük; bu yüzden ilk ${idx} basamağı birlikte alırız: ${cur}`;
    for (;;) {
      const q = Math.floor(cur / d), carp = q * d;
      s++; koy(1, dc + qi++, q, s, 'bolum');
      adim.push(d >= 10
        ? `${cur} içinde ${d} kaç kez var? ${q} × ${d} = ${carp}` + ((q + 1) * d > cur ? `, ${q + 1} × ${d} = ${(q + 1) * d} fazla gelir. Bölüme ${q} yazarız.` : '. Bölüme ' + q + ' yazarız.')
        : `${cur} içinde ${d} kaç kez var? ${q} kez (${q} × ${d} = ${carp}). Bölüme ${q} yazarız.`);
      const P = String(carp), bas = son - P.length + 1;
      s++; for (let k = 0; k < P.length; k++) koy(satir + 1, bas + k, P[k], s); koy(satir + 1, bas - 1, '−', s, 'isaret');
      adim.push(`${q} × ${d} = ${carp}. Sonucu ${cur} sayısının altına yazar, çıkarırız.`);
      kalan = cur - carp;
      s++; cizgi.push({ yatay: 1, r: satir + 1, c1: Math.min(bas - 1, son - hane(cur)), c2: son, s });
      const R = String(kalan); for (let k = 0; k < R.length; k++) koy(satir + 2, son - R.length + 1 + k, R[k], s);
      adim.push(`${cur} − ${carp} = ${kalan}`);
      if (idx >= n) break;
      satir += 2;
      let dig = A[idx++];
      s++; koy(satir, ++son, dig, s, 'indir'); cur = kalan * 10 + +dig;
      adim.push(`Sıradaki basamaktaki ${dig} rakamını aşağı indiririz. Yeni sayımız ${cur}.`);
      while (cur < d && idx < n) {
        s++; koy(1, dc + qi++, 0, s, 'bolum');
        adim.push(`${cur} içinde ${d} yok. Bölüme 0 yazarız.`);
        dig = A[idx++];
        s++; koy(satir, ++son, dig, s, 'indir'); cur = cur * 10 + +dig;
        adim.push(`Sıradaki basamaktaki ${dig} rakamını da indiririz. Yeni sayımız ${cur}.`);
      }
      if (cur < d) { s++; koy(1, dc + qi++, 0, s, 'bolum'); adim.push(`${cur} içinde ${d} yok. Bölüme 0 yazarız; kalan ${cur}.`); kalan = cur; break; }
    }
    s++; adim.push(`Bölüm ${Q}, kalan ${kalan}. Sağlama: ${Q} × ${d}${kalan ? ' + ' + kalan : ''} = ${a} ✓`);
    return { hucre, cizgi, adim, satir: satir + 3, sutun: dc + gen, ozet: `${a} : ${d} = ${Q}${kalan ? ' (kalan ' + kalan + ')' : ''}` };
  }

  // ---------- ÇARPMA, alt alta (çarpan 1–2 basamaklı) ----------
  function carpma(a, b) {
    const A = String(a), B = String(b), sonuc = a * b, L = Math.max(hane(sonuc), A.length + 1, B.length + 1);
    const R = L; // en sağ sütun
    const hucre = [], cizgi = [], adim = [`İşlemi alt alta yazalım: ${a} × ${b}. Basamaklar aynı hizada olmalı.`];
    let s = 0;
    const koy = (r, c, t, st, cls, h) => hucre.push({ r, c, t: String(t), s: st, cls, h });
    const ra = 1, rb = 2, rk = 3; // satırlar: 0 elde, 1 a, 2 b, 3.. kısmi çarpımlar
    for (let i = 0; i < A.length; i++) koy(ra, R - A.length + 1 + i, A[i], 0);
    for (let i = 0; i < B.length; i++) koy(rb, R - B.length + 1 + i, B[i], 0);
    koy(rb, R - Math.max(A.length, B.length), '×', 0, 'isaret');
    cizgi.push({ yatay: 1, r: rb, c1: R - Math.max(A.length, B.length), c2: R, s: 0 });
    const kismi = [];
    for (let j = 0; j < B.length; j++) {
      const m = +B[B.length - 1 - j], satir = rk + j, eldeler = [];
      if (j === 1) { s++; adim.push(`Şimdi onlar basamağındaki ${m} ile çarpacağız. ${m} aslında ${m * 10} demek; bu yüzden sonuçları bir basamak sola kaydırarak yazarız.`); koy(satir, R, '·', s, 'soluk'); }
      let elde = 0;
      for (let i = A.length - 1; i >= 0; i--) {
        const x = +A[i], top = x * m + elde, col = R - (A.length - 1 - i) - j;
        s++;
        let metin = `${x} × ${m} = ${x * m}` + (elde ? `, üstüne ${elde} elde: ${x * m} + ${elde} = ${top}` : '');
        if (i > 0) {
          koy(satir, col, top % 10, s);
          const yeni = Math.floor(top / 10);
          if (yeni) { koy(0, col - 1, yeni, s, 'elde'); eldeler.push(hucre[hucre.length - 1]); }
          metin += yeni ? `. ${top % 10} yazarız, ${yeni} elde.` : `. ${top} yazarız.`;
          elde = yeni;
        } else {
          const T = String(top); for (let k = 0; k < T.length; k++) koy(satir, col - T.length + 1 + k, T[k], s);
          metin += `. ${top} yazarız.`;
        }
        adim.push(metin);
      }
      eldeler.forEach(e => (e.h = s + 1)); // sonraki satıra geçince eski eldeler silinir
      kismi.push(a * m * 10 ** j);
    }
    if (B.length === 1) {
      s++; adim.push(`Sonuç: ${a} × ${b} = ${sonuc}`);
      return { hucre, cizgi, adim, satir: rk + 1, sutun: R + 1, ozet: `${a} × ${b} = ${sonuc}` };
    }
    // kısmi çarpımları topla (basamak basamak, elde ile)
    const rs = rk + 2;
    s++; koy(rk + 1, R - hane(sonuc), '+', s, 'isaret'); cizgi.push({ yatay: 1, r: rk + 1, c1: R - hane(sonuc), c2: R, s });
    adim.push(`İki çarpımı alt alta toplayacağız: ${kismi[0]} + ${kismi[1]}`);
    let elde = 0;
    const S = String(sonuc);
    for (let p = 0; p < S.length; p++) {
      const d1 = Math.floor(kismi[0] / 10 ** p) % 10, d2 = Math.floor(kismi[1] / 10 ** p) % 10, top = d1 + d2 + elde, col = R - p;
      s++;
      const son = p === S.length - 1 || (Math.floor(kismi[0] / 10 ** (p + 1)) === 0 && Math.floor(kismi[1] / 10 ** (p + 1)) === 0);
      let metin = (p === 0 ? 'Birler' : p === 1 ? 'Onlar' : p === 2 ? 'Yüzler' : 'Binler') + ` basamağı: ${d1} + ${d2}` + (elde ? ` + ${elde} elde` : '') + ` = ${top}`;
      if (son) {
        const T = String(top); for (let k = 0; k < T.length; k++) koy(rs, col - T.length + 1 + k, T[k], s);
        metin += `. ${top} yazarız.`; adim.push(metin); break;
      }
      koy(rs, col, top % 10, s);
      const yeni = Math.floor(top / 10);
      if (yeni) koy(rk, col - 1, yeni, s, 'elde ust');
      metin += yeni ? `. ${top % 10} yazarız, ${yeni} elde.` : `. ${top} yazarız.`;
      adim.push(metin); elde = yeni;
    }
    s++; adim.push(`Sonuç: ${a} × ${b} = ${sonuc}`);
    return { hucre, cizgi, adim, satir: rs + 1, sutun: R + 1, ozet: `${a} × ${b} = ${sonuc}` };
  }

  // ---------- YAN YANA (her satır bir adım, her karakter bir kare) ----------
  function satirlardan(satirlar, ozet) {
    const hucre = [], adim = [];
    let sutun = 0;
    satirlar.forEach(([yazi, metin], r) => {
      const ch = [...yazi.replace(/ /g, '')]; // defterde her karakter bir kare, boşluk yok
      ch.forEach((t, c) => { if (t !== ' ') hucre.push({ r, c: c + 1, t, s: r, cls: /[×:+=−?]/.test(t) ? 'isaret' : '' }); });
      sutun = Math.max(sutun, ch.length + 2);
      adim.push(metin);
    });
    return { hucre, cizgi: [], adim, satir: satirlar.length, sutun, ozet };
  }
  function bolmeYanYana(a, d) {
    // parçalar alt alta bölmedeki adımlardan çıkar: 852 : 4 → 800 + 40 + 12
    const A = String(a), parca = [];
    let idx = 0, cur = 0;
    while (idx < A.length - 1 && cur * 10 + +A[idx] < d) { cur = cur * 10 + +A[idx]; idx++; }
    cur = cur * 10 + +A[idx]; idx++;
    for (;;) {
      const q = Math.floor(cur / d), kalanBasamak = A.length - idx;
      if (q) parca.push([q * d * 10 ** kalanBasamak, q * 10 ** kalanBasamak]);
      cur = cur - q * d;
      if (idx >= A.length) break;
      cur = cur * 10 + +A[idx++];
    }
    const kalan = cur, Q = Math.floor(a / d), ayir = parca.map(p => p[0]).join(' + ') + (kalan ? ' + ' + kalan : '');
    const satirlar = [[`${a} : ${d} = ?`, `İşlemi yan yana yazalım: ${a} : ${d}`],
      [`${a} = ${ayir}`, `${a} sayısını ${d} ile kolay bölünen parçalara ayırırız: ${ayir}` + (kalan ? ` (${kalan} artar)` : '')]];
    parca.forEach(([x, q]) => satirlar.push([`${x} : ${d} = ${q}`, `${x} : ${d} = ${q}`]));
    satirlar.push([`${parca.map(p => p[1]).join(' + ')} = ${Q}`, `Parçaların sonuçlarını toplarız: bölüm ${Q}` + (kalan ? `, kalan ${kalan}.` : '.')]);
    return satirlardan(satirlar, `${a} : ${d} = ${Q}${kalan ? ' (kalan ' + kalan + ')' : ''}`);
  }
  function carpmaYanYana(a, b) {
    const satirlar = [[`${a} × ${b} = ?`, `İşlemi yan yana yazalım: ${a} × ${b}`]];
    if (b < 10) {
      const A = String(a), p = [...A].map((x, i) => +x * 10 ** (A.length - 1 - i)).filter(Boolean);
      satirlar.push([`${a} = ${p.join(' + ')}`, `${a} sayısını basamaklarına ayırırız: ${p.join(' + ')}`]);
      p.forEach(x => satirlar.push([`${x} × ${b} = ${x * b}`, `${x} × ${b} = ${x * b}`]));
      satirlar.push([`${p.map(x => x * b).join(' + ')} = ${a * b}`, `Sonuçları toplarız: ${a * b}`]);
    } else {
      const on = b - (b % 10), bir = b % 10;
      satirlar.push([`${b} = ${on} + ${bir}`, `Çarpanı basamaklarına ayırırız: ${b} = ${on} + ${bir}`]);
      satirlar.push([`${a} × ${on} = ${a * on}`, `${a} × ${on} = ${a * on}  (önce ${a} × ${on / 10} = ${a * on / 10}, sonra sonuna 0)`]);
      satirlar.push([`${a} × ${bir} = ${a * bir}`, `${a} × ${bir} = ${a * bir}`]);
      satirlar.push([`${a * on} + ${a * bir} = ${a * b}`, `İki sonucu toplarız: ${a * b}`]);
    }
    return satirlardan(satirlar, `${a} × ${b} = ${a * b}`);
  }

  // ---------- çizim ----------
  // secenek: {adim: gösterilecek adım (varsayılan hepsi), vurgula: son adımı renkli göster}
  function ciz(model, secenek = {}) {
    const son = secenek.adim ?? 1e9, vurgu = secenek.vurgula !== false && secenek.adim != null;
    const gor = o => o.s <= son && !(o.h != null && o.h <= son);
    let ic = '';
    for (const l of model.cizgi) if (gor(l)) {
      const yeni = vurgu && l.s === son ? ' yeni' : '';
      ic += l.yatay ? `<i class="kc yatay${yeni}" style="top:calc(var(--k)*${l.r + 1});left:calc(var(--k)*${l.c1});width:calc(var(--k)*${l.c2 - l.c1 + 1})"></i>`
        : `<i class="kc dikey${yeni}" style="left:calc(var(--k)*${l.c});top:calc(var(--k)*${l.r1});height:calc(var(--k)*${l.r2 - l.r1 + 1})"></i>`;
    }
    for (const h of model.hucre) if (gor(h))
      ic += `<b class="kh ${h.cls || ''}${vurgu && h.s === son ? ' yeni' : ''}" style="top:calc(var(--k)*${h.r});left:calc(var(--k)*${h.c})">${h.t}</b>`;
    return `<div class="kareli" style="width:calc(var(--k)*${model.sutun + 1});height:calc(var(--k)*${model.satir + 1})">${ic}</div>`;
  }
  // Kareli zeminin ortak stili (tahta ve kâğıt aynı)
  const CSS = `.kareli{position:relative;--kz:var(--kare-cizgi,#b9d3ea);background-image:linear-gradient(var(--kz) 1px,transparent 1px),linear-gradient(90deg,var(--kz) 1px,transparent 1px);background-size:var(--k) var(--k);background-position:-1px -1px;border:1px solid var(--kz)}
.kh{position:absolute;width:var(--k);height:var(--k);display:flex;align-items:center;justify-content:center;font:600 calc(var(--k)*.66)/1 var(--kfont,"Segoe UI",Arial,sans-serif);color:var(--kmur,#1b2430)}
.kh.isaret{font-weight:500}.kh.soluk{color:#b7c0c9}
.kh.elde{font-size:calc(var(--k)*.42);align-items:flex-end;padding-bottom:calc(var(--k)*.05);color:var(--kelde,#c0392b)}
.kh.elde.ust{align-items:flex-start;justify-content:flex-start;padding:1px 3px;font-size:calc(var(--k)*.34)}
.kh.bolum{color:var(--kbolum,#1b2430)}
.kc{position:absolute;background:var(--kmur,#1b2430)}.kc.yatay{height:3px;margin-top:-1.5px}.kc.dikey{width:3px;margin-left:-1.5px}
.kh.yeni{color:var(--kyeni,#e8590c);animation:kbelir .35s ease-out}.kc.yeni{background:var(--kyeni,#e8590c)}
@keyframes kbelir{from{transform:scale(1.6);opacity:0}to{transform:none;opacity:1}}`;

  // "852:4", "852 : 4", "347x6", "47 × 23" → model (yan: yan yana)
  function kur(ifade, yan) {
    const m = String(ifade).replace(/\s/g, '').match(/^(\d+)([:÷x×*])(\d+)$/);
    if (!m) throw new Error('Kareli işlem anlaşılamadı: ' + ifade + ' (örnek: "852:4" ya da "347x6")');
    const a = +m[1], b = +m[3], bol = /[:÷]/.test(m[2]);
    return bol ? (yan ? bolmeYanYana(a, b) : bolme(a, b)) : (yan ? carpmaYanYana(a, b) : carpma(a, b));
  }

  const api = { bolme, carpma, bolmeYanYana, carpmaYanYana, kur, ciz, CSS };
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.KareliIslem = api;
})(typeof window !== 'undefined' ? window : globalThis);
