// @hedef Matematik/bolme-pastanesi.html
// @ad Pastanede Paylaştırma
// @id mat-bolme-pastanesi
// Sahne dili örneği (2026-12-22, pedagojik denetim sonrası genişletildi).
// Mekanik: çocuk bir sayı seçer, usta o sayıyı uygular. Yanlışsa sonucu görür —
// tezgâhta kurabiye kalır ya da son tabağa yetmez. İki ayrı soru biçimi var:
//   'adet'  → her tabağa kaç tane?        'tabak' → kaç tabak gerekir?
(function () {
  const { kalem, golge, yazi, KAHVE, TEN, BEYAZ } = Ciz;

  const ARALIK = adet => Math.min(125, 560 / adet);
  const TABAK = (t, adet) => 460 - (adet - 1) * ARALIK(adet) / 2 + t * ARALIK(adet);
  const TABAK_R = adet => Math.max(22, Math.min(50, ARALIK(adet) / 2 - 6));

  /* ---------- pastacı ---------- */
  function usta(sevinc) {
    const kol = sevinc
      ? `<path d="M57 118 q-17 -13 -19 -31" stroke-width="4"/><circle cx="37" cy="84" r="7.5" fill="${TEN}" stroke-width="3"/>
         <path d="M93 118 q18 -11 20 -29" stroke-width="4"/><circle cx="114" cy="86" r="7.5" fill="${TEN}" stroke-width="3"/>`
      : `<path d="M56 116 q-24 14 -27 34" stroke-width="4"/><circle cx="28" cy="155" r="7.5" fill="${TEN}" stroke-width="3"/>
         <path d="M94 116 q22 8 26 22" stroke-width="4"/><circle cx="121" cy="142" r="7.5" fill="${TEN}" stroke-width="3"/>`;
    const goz = sevinc
      ? `<path d="M62 80 q5 -6 10 0M79 80 q5 -6 10 0" stroke-width="2.6"/>`
      : `<circle cx="67" cy="79" r="2.8" fill="${KAHVE}" stroke="none"/><circle cx="84" cy="79" r="2.8" fill="${KAHVE}" stroke="none"/>
         <path d="M62 71 q5 -4 10 -1M79 70 q5 -3 10 1" stroke-width="2.2"/>`;
    const agiz = sevinc
      ? `<path d="M64 88 q11 14 22 0 q-11 5 -22 0z" fill="#c9705f" stroke-width="2.6"/>`
      : `<path d="M67 90 q8 7 16 0" stroke-width="2.6"/>`;
    return `<g id="usta" transform="translate(6,118)">
      ${golge(75, 179, 40, 7)}
      ${kalem(`
        <path d="M54 108 q21 -7 42 0 l10 64 q-31 8 -62 0z" fill="${BEYAZ}" stroke-width="4.2"/>
        <path d="M96 112 l10 60 q-11 3 -22 3 l8 -63z" fill="#e7d7b8" stroke="none"/>
        <path d="M61 120 h28 v32 q-14 6 -28 0z" fill="#fbf6ea" stroke-width="2.6"/>
        <path d="M61 120 q14 7 28 0" stroke-width="2.2"/>
        <g opacity=".4" stroke-width="1.6"><path d="M64 130 l8 -8M64 140 l10 -10M66 150 l9 -9"/></g>
        ${kol}
        <circle cx="53" cy="82" r="5.5" fill="${TEN}" stroke-width="2.6"/>
        <circle cx="97" cy="82" r="5.5" fill="${TEN}" stroke-width="2.6"/>
        <circle cx="75" cy="80" r="23.5" fill="${TEN}" stroke-width="4.2"/>
        <ellipse cx="62" cy="88" rx="5.5" ry="3.6" fill="#e2967a" opacity=".5" stroke="none"/>
        <ellipse cx="88" cy="88" rx="5.5" ry="3.6" fill="#e2967a" opacity=".5" stroke="none"/>
        ${goz}${agiz}
        <path d="M53 58 q-4 -10 4 -14 q-2 -13 12 -13 q6 -8 14 -2 q14 -4 14 10 q10 5 4 19z" fill="${BEYAZ}" stroke-width="4.2"/>
        <path d="M51 57 h48 v9 q-24 5 -48 0z" fill="${BEYAZ}" stroke-width="3.4"/>
        <path d="M58 60 v5M70 61 v5M82 61 v5M92 60 v5" stroke-width="1.8" opacity=".45"/>`)}
    </g>`;
  }

  /* ---------- tezgâh ---------- */
  function tezgah() {
    return golge(460, 304, 290, 8) + kalem(`
      <path d="M174 150 h576 q8 0 8 8 v6 q0 8 -8 8 H174 q-8 0 -8 -8 v-6 q0 -8 8 -8z" fill="#e9d3ae" stroke-width="4"/>
      <g opacity=".45" stroke-width="1.6">
        <path d="M200 158 q60 4 120 0M340 165 q70 -5 140 0M500 158 q80 5 150 0"/>
      </g>
      <path d="M194 172 v126M730 172 v126" stroke-width="5"/>
      <path d="M194 262 h536" stroke-width="2.4" opacity=".5"/>`);
  }

  /* ---------- kutular (çok adımlı soruda: "3 kutu, her birinde 15") ---------- */
  function kutular(k) {
    if (!k) return '';
    let s = '';
    for (let i = 0; i < k.adet; i++) {
      const x = 196 + i * 186;
      s += kalem(`<path d="M${x} 108 h150 v40 h-150z" fill="#d9bb8c" stroke-width="3.6"/>
        <path d="M${x} 122 h150M${x + 50} 108 v40M${x + 100} 108 v40" stroke-width="2" opacity=".55"/>`);
      s += yazi(x + 75, 146, k.icinde + ' tane', 15, '#5d5141');
    }
    return s;
  }

  /* ---------- tabaklar ---------- */
  function tabaklar(adet) {
    const rx = TABAK_R(adet);
    let s = '';
    for (let t = 0; t < adet; t++) {
      const cx = TABAK(t, adet);
      s += `<g class="tabak" data-t="${t}" style="transform-origin:${cx}px 256px">
        ${golge(cx, 263, rx - 5, 6)}
        ${kalem(`<ellipse cx="${cx}" cy="256" rx="${rx}" ry="${Math.max(7, rx / 4)}" fill="${BEYAZ}" stroke-width="3.4"/>
                 <ellipse cx="${cx}" cy="254" rx="${rx * .7}" ry="${Math.max(4, rx / 7)}" stroke-width="1.8" opacity=".5"/>`)}
        ${adet <= 6 ? yazi(cx, 288, (t + 1) + '. tabak', 16) : yazi(cx, 288, (t + 1), 16)}
      </g>`;
    }
    return s;
  }

  /* ---------- kurabiyeler (filtresiz: akıcı hareket) ---------- */
  function ev(i, kutu) {
    if (kutu) {                                   // kutulara bölünmüş diziliş
      const k = Math.floor(i / kutu.icinde), j = i % kutu.icinde;
      const sut = 5;
      return { x: 196 + k * 186 + 26 + (j % sut) * 25, y: 132 - Math.floor(j / sut) * 12 };
    }
    return { x: 200 + (i % 16) * 14, y: 140 - Math.floor(i / 16) * 12 };
  }
  function kurabiyeler(toplam, kutu) {
    let s = '<g id="kurabiyeler">';
    for (let i = 0; i < toplam; i++) {
      const p = ev(i, kutu), d = (i * 37) % 360;
      s += `<g class="kur" data-cx="${p.x}" data-cy="${p.y}">
        <circle cx="${p.x}" cy="${p.y}" r="6" fill="url(#ahsapRenk)" stroke="${KAHVE}" stroke-width="1.9"/>
        <g fill="#6b4426" stroke="none" opacity=".85" transform="rotate(${d} ${p.x} ${p.y})">
          <circle cx="${p.x - 2.3}" cy="${p.y - 1.9}" r="1.3"/><circle cx="${p.x + 2.5}" cy="${p.y + .4}" r="1.1"/>
          <circle cx="${p.x - .6}" cy="${p.y + 2.7}" r="1"/>
        </g></g>`;
    }
    return s + '</g>';
  }

  function sahneCiz(s, toplam, tabakAdet, kutu, sevincMi) {
    s.ciz(usta(!!sevincMi) + tezgah() + kutular(kutu) + tabaklar(tabakAdet) + kurabiyeler(toplam, kutu), 760, 320);
  }

  /* Seçilen sayıyı uygula. Döner: {konan, kalan, eksikTabak} */
  async function dagit(s, toplam, tabakAdet, herBiri) {
    const kur = s.eller('.kur'), tabak = s.eller('.tabak');
    const rx = TABAK_R(tabakAdet);
    const sut = Math.max(3, Math.min(8, Math.ceil(herBiri / 2)));
    const adim = herBiri * tabakAdet > 60 ? 18 : 30;
    let indis = 0, eksikTabak = -1, eksikteKonan = 0;
    for (let t = 0; t < tabakAdet && eksikTabak < 0; t++) {
      for (let j = 0; j < herBiri; j++) {
        if (indis >= toplam) { eksikTabak = t; eksikteKonan = j; break; }
        const k = kur[indis++];
        const genis = Math.min(rx * 1.5, (sut - 1) * 12);
        const hx = TABAK(t, tabakAdet) - genis / 2 + (j % sut) * (sut > 1 ? genis / (sut - 1) : 0);
        const hy = 250 - Math.floor(j / sut) * 10;
        const dx = hx - (+k.dataset.cx), dy = hy - (+k.dataset.cy);
        setTimeout(() => {
          k.animate([
            { transform: 'translate(0,0)' },
            { transform: `translate(${dx * .55}px,${dy - 44}px)`, offset: .55 },
            { transform: `translate(${dx}px,${dy + 6}px)`, offset: .86 },
            { transform: `translate(${dx}px,${dy}px)` }
          ], { duration: 520, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' });
          const tb = tabak[t];
          if (tb) setTimeout(() => tb.animate(
            [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.86)' }, { transform: 'scaleY(1)' }],
            { duration: 220, easing: 'ease-out' }), 430);
        }, 40 + (indis - 1) * adim);
      }
    }
    await s.bekle(40 + indis * adim + 600);
    return { konan: indis, kalan: toplam - indis, eksikTabak, eksikteKonan };
  }

  function sevin(s) {
    const u = s.el('#usta');
    if (u) u.outerHTML = usta(true).replace('<g id="usta"', '<g id="usta" class="zipla"');
  }

  /* ---------- şık üretimi ---------- */
  // g: görev tanımı {toplam, tabak, kutu, kalanli, biçim:'adet'|'tabak', herBiri, onSoz, kontrol}
  function sik(g, n) {
    const adetSorusu = g.bicim !== 'tabak';
    const tamBolum = Math.floor(g.toplam / g.tabak);
    const kalanDogru = g.toplam % g.tabak;
    const dogru = adetSorusu
      ? (g.kalanli ? n === tamBolum : n * g.tabak === g.toplam)
      : n * g.herBiri === g.toplam;
    const ons = g.onSoz ? g.onSoz + ' ' : '';
    return {
      yazi: adetSorusu ? n + ' tane' : n + ' tabak',
      dogru,
      async tik(s) {
        const tabakAdet = adetSorusu ? g.tabak : n;
        const herBiri = adetSorusu ? n : g.herBiri;
        sahneCiz(s, g.toplam, tabakAdet, g.kutu);
        await s.bekle(80);
        const o = await dagit(s, g.toplam, tabakAdet, herBiri);

        if (o.eksikTabak >= 0) {
          // Son tabak boş da kalabilir, yarım da: ikisini ayır, yoksa çocuk ekranda gördüğüyle çelişir.
          const durum = o.eksikteKonan === 0
            ? `${o.eksikTabak + 1}. tabağa hiç kalmadı`
            : `${o.eksikTabak + 1}. tabağa ${herBiri} yerine yalnız ${o.eksikteKonan} tane düştü`;
          s.anlat(`${ons}Kurabiye yetmedi: ${durum}. ` +
            (adetSorusu ? `Her tabağa ${n} koymak çok fazla.` : `${n} tabağın hepsini dolduramadık.`), true);
          return;
        }
        if (dogru) {
          sevin(s);
          if (adetSorusu && g.kalanli) {
            s.anlat(`${ons}Doğru! Her tabağa ${n} düştü, ${o.kalan} kurabiye arttı. ` +
              `${g.toplam} ÷ ${g.tabak} = ${n}, kalan ${o.kalan}.`);
          } else if (adetSorusu) {
            s.anlat(`${ons}Doğru! Hepsi eşit dağıldı: ${g.toplam} ÷ ${g.tabak} = ${n}. ` +
              `Kontrol: ${n} × ${g.tabak} = ${g.toplam}.`);
          } else {
            s.anlat(`${ons}Doğru! Her tabakta ${g.herBiri} varken ${n} tabak doldu: ` +
              `${g.toplam} ÷ ${g.herBiri} = ${n}. Kontrol: ${g.herBiri} × ${n} = ${g.toplam}.`);
          }
          return;
        }
        // kurabiye arttı
        if (adetSorusu) {
          const fazlaTur = g.kalanli && o.kalan >= g.tabak;
          s.anlat(`${ons}Tezgâhta ${o.kalan} kurabiye kaldı. ` +
            (fazlaTur ? `Bu kadarla her tabağa bir tane daha düşer, demek ki ${n} az.`
                      : `Hepsi dağılmadı, demek ki ${n} az.`), true);
        } else {
          s.anlat(`${ons}Tezgâhta ${o.kalan} kurabiye kaldı, ${n} tabak yetmedi.`, true);
        }
      }
    };
  }

  function gorev(id, g) {
    return {
      id,
      soru: g.soru,
      ozet: g.ozet,
      kazanim: g.kazanim,
      resimAciklama: 'Pastane tezgâhı, kurabiyeler ve tabaklar',
      kur(s) {
        sahneCiz(s, g.toplam, g.bicim === 'tabak' ? (g.baslangicTabak || 4) : g.tabak, g.kutu);
        s.secenekler(g.siklar.map(n => sik(g, n)));
      }
    };
  }

  const M6 = 'M.4.1.5.6. Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer.';
  const M5 = 'M.4.1.5.5. Çarpma ve bölme arasındaki ilişkiyi fark eder.';

  Sahne.baslat({
    id: 'mat-bolme-pastanesi',
    ad: 'Pastanede Paylaştırma',
    ders: 'Matematik',
    tur: 'etkinlik',
    giris: 'Pastanenin ustası kurabiyeleri tabaklara paylaştıracak. Sayıyı sen seç, sonra tezgâha bak.',
    gorevler: [
      gorev('b1', {
        soru: 'Tezgâhta 84 kurabiye var, 6 tabağa eşit paylaştırılacak. Her tabağa kaç tane koyalım?',
        ozet: '84 ÷ 6 = 14', kazanim: M6,
        toplam: 84, tabak: 6, siklar: [6, 12, 14, 16]
      }),
      gorev('b2', {
        soru: 'Usta 3 kutu getirdi, her kutuda 15 kurabiye var. Hepsini 5 tabağa eşit paylaştıracak. Her tabağa kaç tane düşer?',
        ozet: '3 × 15 = 45, sonra 45 ÷ 5 = 9 (iki adımlı)', kazanim: M6,
        toplam: 45, tabak: 5, kutu: { adet: 3, icinde: 15 },
        onSoz: 'Önce kutuları say: 3 × 15 = 45 kurabiye.',
        siklar: [9, 3, 15, 12]
      }),
      gorev('b3', {
        soru: 'Tezgâhta 50 kurabiye var, 6 tabağa paylaştırılacak. Her tabağa en çok kaç tane koyabiliriz? (Artan olabilir.)',
        ozet: '50 ÷ 6 = 8, kalan 2 (kalanlı bölme)', kazanim: M6,
        toplam: 50, tabak: 6, kalanli: true, siklar: [6, 7, 8, 9]
      }),
      gorev('b4', {
        soru: 'Tezgâhta 72 kurabiye var. Usta her tabağa 8 tane koyacak. Kaç tabak gerekir?',
        ozet: '72 ÷ 8 = 9 tabak (çarpma-bölme ilişkisi)', kazanim: M5,
        toplam: 72, tabak: 9, bicim: 'tabak', herBiri: 8, baslangicTabak: 4,
        siklar: [7, 9, 8, 10]
      }),
      gorev('b5', {
        soru: 'Usta "60 kurabiyeyi 5 tabağa paylaştırdım, her tabağa 15 koydum" dedi. Ama bir yanlışlık var. Doğrusu kaç olmalı?',
        ozet: '60 ÷ 5 = 12; ustanın söylediği 15 yanlış (hata bulma)', kazanim: M6,
        toplam: 60, tabak: 5, siklar: [15, 10, 12, 11]
      })
    ]
  });
})();
