// @hedef Matematik/bolme-pastanesi.html
// @ad Pastanede Paylaştırma
// @id mat-bolme-pastanesi
(function () {
  const { kalem, hareketli, golge, yazi, KAHVE, TEN } = Ciz;
  const darEkran = matchMedia('(max-width: 620px)');
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
  const sayi = n => n.toLocaleString('tr-TR');
  const basamaklar = [
    { deger: 1000, ad: 'binlik kasa', baslik: 'Binlikleri paylaştır', sonraki: 'yüzlük koli' },
    { deger: 100, ad: 'yüzlük koli', baslik: 'Yüzlükleri paylaştır', sonraki: 'onluk tepsi' },
    { deger: 10, ad: 'onluk tepsi', baslik: 'Onlukları paylaştır', sonraki: 'tek kurabiye' },
    { deger: 1, ad: 'tek kurabiye', baslik: 'Tekleri paylaştır' }
  ];
  const masaustu = { en: 760, boy: 384, x: 229, y: 66, rafEn: 510, ustaX: 34, ustaY: 49,
    ustaOlcek: 1.08, baslikX: 484, baslikY: 29, altBaslikY: 51, tabakBaslikY: 302 };
  const telefon = { en: 396, boy: 652, x: 14, y: 169, rafEn: 368, ustaX: 21, ustaY: 11,
    ustaOlcek: .76, baslikX: 259, baslikY: 67, altBaslikY: 99, tabakBaslikY: 403 };

  const sayfaStili = document.createElement('style');
  sayfaStili.textContent = `
    .dugmeler > .secenekler {
      width: 100%;
      min-width: 0;
      grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
    }
    @media (max-width: 620px) {
      .dugmeler > .secenekler { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ust { gap: 8px 14px; }
    }
  `;
  document.head.append(sayfaStili);

  const gecisler = `<defs>
    <linearGradient id="pastaneOnluk" x2="0" y2="1">
      <stop stop-color="#fff8e9"/><stop offset="1" stop-color="#e9cca6"/>
    </linearGradient>
    <linearGradient id="pastaneTezgah" x2="0" y2="1">
      <stop stop-color="#397b70"/><stop offset="1" stop-color="#275a53"/>
    </linearGradient>
    <linearGradient id="pastaneBosluk" x2="0" y2="1">
      <stop stop-color="#fff7e4"/><stop offset="1" stop-color="#f3dfb8"/>
    </linearGradient>
    <linearGradient id="pastanePorselen" x2="0" y2="1">
      <stop stop-color="#fffdf5"/><stop offset="1" stop-color="#eaddc8"/>
    </linearGradient>
  </defs>`;

  function usta(p, sevinc) {
    const yuz = sevinc
      ? `<path d="M57 74q6-7 12 0m14 0q6-7 12 0" stroke-width="2.6"/>
         <path d="M62 88q14 17 28 0q-14 5-28 0z" fill="#c9705f" stroke-width="2.6"/>`
      : `<circle cx="63" cy="74" r="3.4" fill="${KAHVE}" stroke="none"/>
         <circle cx="89" cy="74" r="3.4" fill="${KAHVE}" stroke="none"/>
         <path d="M58 65q6-4 11-1m14 0q6-3 11 1M64 88q12 10 24 0" stroke-width="2.6"/>`;
    return `<g data-kume="usta" transform="translate(${p.ustaX} ${p.ustaY}) scale(${p.ustaOlcek})">
      ${golge(79, 187, 58, 7)}
      ${kalem(`
        <path d="M42 129q-14 10-16 29l14 5m70-33q22 5 27-19l7 5" stroke-width="4.2"/>
        <circle cx="39" cy="163" r="8" fill="${TEN}" stroke-width="4"/>
        <circle cx="141" cy="110" r="8" fill="${TEN}" stroke-width="4"/>
        <path d="M42 122q33-20 68 0l11 54q-44 21-88 0z" fill="url(#pastaneTezgah)" stroke-width="4.2"/>
        <path d="M57 121h38l11 57q-29 10-59 0z" fill="url(#pastaneOnluk)" stroke-width="4"/>
        <path d="M60 148h33v16q-16 8-33 0zM61 151q16 5 32 0" stroke-width="2.6"/>
        <path d="M65 158l6-4m-3 9l11-7m1 7l8-5" stroke-width="1.8" opacity=".45"/>
        <path d="M62 107l14 9 14-9-4 16-10-5-11 5z" fill="#df8a6a" stroke-width="2.6"/>
        <circle cx="44" cy="80" r="8" fill="${TEN}" stroke-width="4"/>
        <circle cx="108" cy="80" r="8" fill="${TEN}" stroke-width="4"/>
        <circle cx="76" cy="76" r="32" fill="${TEN}" stroke-width="4.2"/>
        <ellipse cx="54" cy="86" rx="6.5" ry="4" fill="#dd906f" stroke="none"/>
        <ellipse cx="98" cy="86" rx="6.5" ry="4" fill="#dd906f" stroke="none"/>
        ${yuz}
        <path d="M46 50q-20-7-10-23q6-9 17-8q1-15 16-16q13-2 20 8q18-7 25 7q15 2 14 14q-1 12-22 18z"
          fill="url(#pastaneOnluk)" stroke-width="4.2"/>
        <path d="M46 47q28 6 61 0l-3 12q-27 8-56 0z" fill="url(#pastaneOnluk)" stroke-width="4"/>
        <path d="M55 36q7 4 14 3m21-4q7 3 12 0" stroke-width="2.6" opacity=".55"/>`)}
    </g>`;
  }

  function tezgah(p, rafIcerigi, not) {
    const { x, y, rafEn: en } = p;
    return `<g data-kume="tezgâh">
      ${golge(x + en / 2, y + 207, en / 2 - 19, 6)}
      ${kalem(`<rect x="${x}" y="${y}" width="${en}" height="201" rx="19"
          fill="url(#pastaneTezgah)" stroke-width="4.2"/>
        <rect x="${x + 10}" y="${y + 10}" width="${en - 20}" height="151" rx="12"
          fill="url(#pastaneBosluk)" stroke-width="4"/>
        <path d="M${x + 18} ${y + 166}h${en - 36}" stroke="#a0c0a6" stroke-width="1.8"/>`)}
      ${rafIcerigi}
      ${yazi(x + en / 2, y + 189, not, 20, '#fff6e2')}
    </g>`;
  }

  // Tepsinin gözleri bir onluğu gösterir. Tek kurabiyeler ayrı ve 10 birim yarıçaplıdır.
  function simge(deger, x, y) {
    if (deger === 1) {
      return `<circle cx="${x}" cy="${y}" r="10" fill="url(#ahsapRenk)" stroke-width="4"/>
        <path d="M${x - 3} ${y - 3}h.1m6 1h.1m-3 6h.1" stroke-width="2.6"/>`;
    }
    if (deger === 10) {
      const gozler = Array.from({ length: 10 }, (_, i) =>
        `<circle cx="${x + (i % 5 - 2) * 8.5}" cy="${y - 5 + Math.floor(i / 5) * 10}"
          r="3.4" fill="url(#ahsapRenk)" stroke-width="1.6"/>`).join('');
      return `<rect x="${x - 24}" y="${y - 14}" width="48" height="28" rx="7"
        fill="url(#pastaneOnluk)" stroke-width="4"/>${gozler}`;
    }
    const dolgu = deger === 100 ? 'catiRenk' : 'yaprakRenk';
    return `<rect x="${x - 23}" y="${y - 15}" width="46" height="30" rx="5"
        fill="url(#${dolgu})" stroke-width="4"/>
      <path d="M${x - 22} ${y - 5}h44m-26-9v23h8v-23" stroke-width="2.6" opacity=".62"/>`;
  }

  function duranSimge(deger, x, y) {
    const tek = deger === 1;
    return golge(x, y + (tek ? 9 : 14), tek ? 8 : 20, tek ? 3 : 4)
      + kalem(simge(deger, x, y));
  }

  function simgeSirasi(deger, adet, x, y, aralik, sutun = 5) {
    let icerik = '';
    for (let bas = 0; bas < adet; bas += sutun) {
      const boyut = Math.min(sutun, adet - bas);
      for (let i = 0; i < boyut; i++) {
        icerik += duranSimge(deger, x + (i - (boyut - 1) / 2) * aralik, y + bas / sutun * (deger === 1 ? 24 : 37));
      }
    }
    return icerik;
  }

  function teklerGozu(adet, ort, y) {
    const satir = Math.ceil(adet / 10);
    let icerik = '';
    for (let bas = 0; bas < adet; bas += 5) {
      const sira = Math.floor(bas / 10);
      const ikiGrup = bas - bas % 10 + 5 < adet;
      const x = ort + (ikiGrup ? (bas % 10 ? 76 : -76) : 0);
      icerik += simgeSirasi(1, Math.min(5, adet - bas), x, y + (sira - (satir - 1) / 2) * 24, 24);
    }
    return icerik;
  }

  function stokCiz(p, basamak, adet, ilk) {
    const { x, y, rafEn: en } = p;
    const ort = x + en / 2;
    if (ilk?.kutular) {
      const enler = en / ilk.kutular.length;
      return ilk.kutular.map((metin, i) => {
        const merkez = x + enler * (i + .5);
        return `<g data-kume="kutu">${duranSimge(100, merkez, y + 64)}
          ${yazi(merkez, y + 117, metin, 21, KAHVE)}</g>`;
      }).join('');
    }
    if (ilk?.birlik && ilk.onluk) {
      const sol = x + en * .35, sag = x + en * .82;
      return `<g data-kume="tepsi gözü">
        ${yazi(sol, y + 39, ilk.onluk + ' onluk tepsi', 21, KAHVE)}
        ${simgeSirasi(10, ilk.onluk, sol, y + 70, 56, 4)}</g>
        <g data-kume="tek gözü">
        ${yazi(sag, y + 39, ilk.birlik + ' tek', 21, KAHVE)}
        ${simgeSirasi(1, ilk.birlik, sag, y + 75, 24, 2)}</g>`;
    }
    if (!basamak) return yazi(ort, y + 86, 'Toplamı seçip kontrol et.', 23, KAHVE);
    const { deger, ad } = basamak;
    // Raftaki tek göz 5'erli iki sıraya kadar açılır. Daha büyük sayıyı çarpanla gösterir.
    const sinir = deger === 1 ? 50 : 8;
    const cok = adet > sinir;
    const gorunen = cok ? 1 : adet;
    const tekler = deger === 1 && !cok && adet;
    return `<g data-kume="stok gözü">
      ${yazi(ort, y + (tekler ? 35 : adet ? 41 : 92), adet ? sayi(adet) + ' ' + ad : 'Tezgâh boş', 23, KAHVE)}
      ${tekler ? teklerGozu(adet, ort, y + 99)
        : simgeSirasi(deger, gorunen, ort - (cok ? 37 : 0), y + (gorunen > 4 ? 73 : 100), 58, 4)}
      ${cok ? yazi(ort + 34, y + 108, '× ' + sayi(adet), 26, KAHVE) : ''}
    </g>`;
  }

  function yerlesim(p, adet) {
    if (adet <= 6) {
      const sutun = p === telefon ? Math.min(3, adet) : adet;
      return [Array.from({ length: adet }, (_, i) => ({
        x: p.en / 2 + (i % sutun - (Math.min(sutun, adet - Math.floor(i / sutun) * sutun) - 1) / 2) * (p === telefon ? 125 : 92),
        y: p === telefon ? 480 + Math.floor(i / sutun) * 120 : 339
      }))];
    }
    const rafSayisi = Math.ceil(adet / 5);
    return Array.from({ length: rafSayisi }, (_, r) => {
      const boyut = Math.min(5, adet - r * 5);
      const ort = p === telefon ? p.en / 2 : (r + .5) * p.en / rafSayisi;
      const aralik = p === telefon ? 63 : Math.min(53, (p.en / rafSayisi - 20) / 5);
      return Array.from({ length: boyut }, (_, i) => ({
        x: ort + (i - (boyut - 1) / 2) * aralik,
        y: p === telefon ? 454 + r * 73 : 339
      }));
    });
  }

  function tabakIci(adet, deger, x, y, kucuk) {
    if (!adet) return '';
    if (kucuk) return yazi(x, y + 6, sayi(adet), adet > 999 ? 12 : 17, KAHVE);
    // Raftaki simgeleri olduğu gibi kullan, tabakta içeriği kenara sığdır.
    const sigdir = (olcek, icerik) =>
      `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
    if ((deger === 1 && adet <= 10) || (!deger && adet < 10)) {
      const olcekler = [1, .78, .55, .42, .34];
      return sigdir(olcekler[Math.min(adet, 5) - 1],
        simgeSirasi(1, adet, 0, adet > 5 ? -12 : 0, 22));
    }
    if (!deger && adet < 20) {
      const tek = adet % 10;
      return sigdir(tek ? .32 : .64, duranSimge(10, 0, tek ? -23 : 0)
        + simgeSirasi(1, tek, 0, tek > 5 ? 0 : 13, 22));
    }
    if (deger && adet <= 2) return sigdir(adet === 1 ? .64 : .36, simgeSirasi(deger, adet, 0, 0, 53));
    if (deger) return sigdir(.42, duranSimge(deger, -21, 0) + yazi(26, 7, '× ' + sayi(adet), 19, KAHVE));
    return yazi(x, y + 6, sayi(adet), adet > 99 ? 17 : 21, KAHVE);
  }

  function tabakCiz(x, y, adet, deger, kucuk, kume) {
    const rx = kucuk ? 20 : 24, ry = kucuk ? 15 : 16;
    return `<g ${kume ? 'data-kume="tabak"' : ''} data-tabak data-adet="${adet}">
      ${golge(x, y + ry + 3, rx - 4, kucuk ? 3 : 4)}
      ${kalem(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"
        fill="url(#pastanePorselen)" stroke="#87796a" stroke-width="1.8"/>
      <ellipse cx="${x}" cy="${y}" rx="${rx - 3}" ry="${ry - 3}"
        stroke="#87796a" stroke-width="1.1" opacity=".62"/>`)}
      ${tabakIci(adet, deger, x, y, kucuk)}
    </g>`;
  }

  function tabaklarCiz(raflar, adetler, deger) {
    const kucuk = adetler.length > 6;
    let i = 0;
    return raflar.map(raf => {
      const tabaklar = raf.map(({ x, y }) => tabakCiz(x, y, adetler[i++], deger, kucuk, !kucuk)).join('');
      if (!kucuk) return tabaklar;
      const { x, y } = raf[0];
      const en = raf.at(-1).x - x + 50;
      return `<g data-kume="servis rafı">
        ${golge(x - 25 + en / 2, y + 28, en / 2, 5)}
        ${kalem(`<rect x="${x - 25}" y="${y - 28}" width="${en}" height="56" rx="13"
          fill="url(#pastaneBosluk)" stroke-width="4"/>`)}
        ${tabaklar}</g>`;
    }).join('');
  }

  let guncel;
  darEkran.addEventListener('change', () => guncel?.yenile());

  function gorunum(s) {
    let svg, durum;
    function yenile(yeni = durum) {
      if (guncel !== goruntu || (svg && !svg.isConnected)) return false;
      durum = yeni;
      const p = darEkran.matches ? telefon : masaustu;
      const { ust, alt, not, basamak, stok, ilk, paylar, son, sevinc } = durum;
      const raflar = yerlesim(p, paylar.length);
      const aciklama = [ust, alt, not, ...paylar.map((n, i) => (i + 1) + '. tabak ' + sayi(n))].join('. ');
      svg = s.ciz(gecisler + usta(p, sevinc)
        + yazi(p.baslikX, p.baslikY, ust, p === telefon ? 25 : 28, KAHVE)
        + yazi(p.baslikX, p.altBaslikY, alt, 21, '#315f54')
        + tezgah(p, stokCiz(p, basamak, stok, ilk), not)
        + yazi(p.en / 2, p.tabakBaslikY, paylar.length + ' tabak'
          + (!son && !durum.baslangic && basamak ? ' · ' + basamak.ad : ''), 23, KAHVE)
        + tabaklarCiz(raflar, paylar, son ? 0 : basamak?.deger), p.en, p.boy);
      svg.setAttribute('aria-label', aciklama);
      return true;
    }
    async function ucur(basamak, adet, i) {
      if (azHareket.matches) return;
      const p = darEkran.matches ? telefon : masaustu;
      const hedef = yerlesim(p, durum.paylar.length).flat()[i];
      const x = p.x + p.rafEn / 2, y = p.y + 104;
      svg.insertAdjacentHTML('beforeend', `<g data-kume="hareketli pay" aria-hidden="true">
        ${hareketli(simge(basamak.deger, x, y))}
        ${adet > 1 ? yazi(x + 30, y - 13, '× ' + sayi(adet), 20, KAHVE, 'start') : ''}</g>`);
      const pay = svg.lastElementChild;
      const dx = hedef.x - x, dy = hedef.y - y;
      const animasyon = pay.animate([
        { transform: 'translate(0,0)' },
        { transform: `translate(${dx * .5}px,${dy * .45 - 34}px)`, offset: .55 },
        { transform: `translate(${dx}px,${dy}px)` }
      ], { duration: 157, easing: 'ease-out', fill: 'forwards' });
      await animasyon.finished;
      pay.remove();
    }
    const goruntu = { yenile, ucur };
    return goruntu;
  }

  function ilkDurum(g) {
    const paylar = Array(g.baslangicTabak || g.tabak).fill(g.bicim === 'toplam' ? g.herBiri : 0);
    if (g.bicim === 'toplam') return { ust: 'Her tabakta', alt: sayi(g.herBiri) + ' kurabiye',
      not: 'Toplam kurabiye aranıyor', paylar, son: true };
    const kutular = g.kutu ? Array(g.kutu.adet).fill(g.kutu.icinde + ' kurabiye') : g.partiler;
    if (kutular) return { ust: 'Yeni gelenler', alt: 'Beraber sayalım', not: 'Önce toplamı bul', ilk: { kutular }, paylar };
    const basamak = basamaklar.find(b => g.toplam >= b.deger);
    const onluk = Math.floor(g.toplam / 10), birlik = g.toplam % 10;
    return { ust: 'Tezgâhta', alt: sayi(g.toplam) + ' kurabiye', not: 'Payını seç, tezgâha bak',
      basamak, stok: Math.floor(g.toplam / basamak.deger), paylar, baslangic: true,
      ilk: g.toplam < 100 ? { onluk, birlik } : null };
  }

  async function dagit(s, goruntu, toplam, tabak, herBiri, onSoz, kalanBeklenen) {
    const bekle = ms => s.bekle(azHareket.matches ? Math.min(ms, 95) : ms);
    const dagilan = Array(tabak).fill(0);
    const alt = sayi(toplam) + ' kurabiye · ' + tabak + ' tabak';
    let stok = 0, elde = 0;
    if (onSoz) {
      const basamak = basamaklar.find(b => toplam >= b.deger);
      if (!goruntu.yenile({ ust: 'Toplam', alt, not: onSoz, basamak,
        stok: Math.floor(toplam / basamak.deger), paylar: dagilan })) return;
      await bekle(950);
    }
    for (const basamak of basamaklar.filter(b => toplam >= b.deger)) {
      const { deger, ad, sonraki } = basamak;
      const rakam = Math.floor(toplam / deger) % 10;
      stok = elde + rakam;
      const durum = { ust: basamak.baslik, alt, basamak, stok, paylar: Array(tabak).fill(0),
        not: elde ? sayi(elde) + ' + ' + rakam + ' = ' + sayi(stok) + ' ' + ad : 'Tezgâhtan tabaklara' };
      if (!goruntu.yenile(durum)) return;
      await bekle(620);
      durum.not = 'Her tabak için seçilen pay: ' + sayi(herBiri);
      for (let i = 0; stok > 0 && i < tabak; i++) {
        const adet = Math.min(stok, Math.floor((herBiri - dagilan[i]) / deger));
        if (!adet) continue;
        durum.stok = stok -= adet;
        if (!goruntu.yenile(durum)) return;
        await goruntu.ucur(basamak, adet, i);
        dagilan[i] += adet * deger;
        durum.paylar[i] = adet;
        if (!goruntu.yenile(durum)) return;
      }
      const kalanDonusur = sonraki && stok;
      elde = stok * 10;
      durum.not = kalanDonusur
        ? sayi(stok) + ' ' + ad + ' → ' + sayi(elde) + ' ' + sonraki
        : (stok ? sayi(stok) + ' tek kurabiye tezgâhta kaldı' : 'Bu basamak paylaştırıldı');
      if (!goruntu.yenile(durum)) return;
      await bekle(kalanDonusur ? 1250 : 470);
    }
    const eksik = dagilan.some(n => n < herBiri);
    const butunPaylarDogru = !eksik && stok === kalanBeklenen;
    const not = eksik ? 'Kurabiye bütün tabaklara yetmedi'
      : stok ? sayi(stok) + ' kurabiye tezgâhta kaldı' : 'Bütün tabakların payı eşit';
    if (!goruntu.yenile({ ust: 'Dağıtım tamamlandı', alt, not, stok, basamak: basamaklar.at(-1),
      paylar: dagilan, son: true, sevinc: butunPaylarDogru })) return;
    return { stok, eksik };
  }

  function sik(g, secim) {
    const { toplam, tabak, bicim, herBiri } = g;
    const bolum = Math.floor(toplam / tabak), kalan = toplam % tabak;
    const [n, artan] = Array.isArray(secim) ? secim : [secim, undefined];
    const ters = bicim === 'toplam', tabakSorusu = bicim === 'tabak';
    const dogru = ters ? n === toplam : tabakSorusu ? n === tabak
      : n === bolum && (artan === undefined || artan === kalan);
    const etiket = tabakSorusu ? n + ' tabak'
      : ters ? sayi(n) + ' kurabiye'
      : artan === undefined ? n + ' tane' : n + ' düşer, ' + artan + ' artar';
    return {
      yazi: etiket, dogru,
      async tik(s) {
        if (darEkran.matches) {
          s.el('[data-kume="tezgâh"]')?.ownerSVGElement.scrollIntoView({ block: 'center' });
        }
        const eldeki = ters ? n : toplam;
        const hedefTabak = tabakSorusu ? n : tabak;
        const hedefPay = ters || tabakSorusu ? herBiri : n;
        const sonuc = await dagit(s, guncel, eldeki, hedefTabak, hedefPay, g.islem, dogru ? kalan : -1);
        if (!sonuc) return;
        const { stok, eksik } = sonuc;
        const onSoz = g.onSoz ? g.onSoz + ' ' : '';
        if (eksik) {
          const eksikAdet = sayi(hedefTabak * hedefPay - eldeki);
          s.anlat(onSoz + `Her tabağa ${sayi(hedefPay)} koymaya ${eksikAdet} kurabiye yetmedi.`, true);
        } else if (!dogru) {
          const durum = artan !== undefined && n === bolum
            ? `Tabak başına ${n} doğru. Tezgâhta ${artan} yerine ${stok} kurabiye kaldı.`
            : `Tezgâhta ${sayi(stok)} kurabiye kaldı.` + (g.kalanli && stok >= hedefTabak
              ? ' Her tabağa bir tane daha koyabiliriz.' : ' Seçtiğimiz sayıyla paylaşım tamamlanmadı.');
          s.anlat(onSoz + durum, true);
        } else {
          const kontrol = `${sayi(hedefPay)} × ${hedefTabak}${stok ? ' + ' + stok : ''} = ${sayi(eldeki)}`;
          const durum = ters ? 'Çırağın yazdığı toplam yanlıştı. Doğru toplam '
            + sayi(eldeki) + ' kurabiye.'
            : `${hedefTabak} tabağın her birine ${sayi(hedefPay)} kurabiye düştü.`
              + (stok ? ` Kalan ${stok} kurabiye tezgâhta kaldı.` : '');
          s.anlat(onSoz + `Doğru! ${durum} ${kontrol}.`);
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
        guncel = gorunum(s);
        guncel.yenile(ilkDurum(g));
        s.secenekler(g.siklar.map(n => sik(g, n)));
      }
    };
  }

  const M6 = 'M.4.1.5.6. Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer.';
  const M5 = 'M.4.1.5.5. Çarpma ve bölme arasındaki ilişkiyi fark eder.';
  const M1 = 'M.4.1.5.1. Üç basamaklı doğal sayıları en çok iki basamaklı doğal sayılara böler.';
  const M2 = 'M.4.1.5.2. En çok dört basamaklı bir sayıyı bir basamaklı bir sayıya böler.';
  const M1M2 = M1 + ' ' + M2;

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
        soru: 'Usta "60 kurabiyeyi 5 tabağa paylaştırdım, her tabağa 10 koydum" dedi. Ama bir yanlışlık var. Doğrusu kaç olmalı?',
        ozet: '60 ÷ 5 = 12; ustanın söylediği 10 yanlış (hata bulma)', kazanim: M6,
        toplam: 60, tabak: 5, siklar: [15, 10, 12, 11]
      }),
      gorev('b6', {
        soru: 'Usta 288 kurabiyeyi 12 tabağa eşit koyacak. Her tabağa kaç kurabiye düşer?',
        ozet: '288 ÷ 12 = 24', kazanim: M1,
        toplam: 288, tabak: 12, siklar: [22, 24, 26, 28]
      }),
      gorev('b7', {
        soru: 'Usta 178 kurabiyeyi 12 tabağa eşit paylaştırıyor. Bir tabağa en çok kaç kurabiye düşer, tezgâhta kaç kurabiye kalır?',
        ozet: '178 ÷ 12 = 14, kalan 10 (tezgâhta kalan kurabiyeler)', kazanim: M1,
        toplam: 178, tabak: 12, kalanli: true, siklar: [[13, 22], [14, 8], [15, 0], [14, 10]]
      }),
      gorev('b8', {
        soru: 'Usta 315 kurabiyeyi 5 tabağa eşit koyacak. Her tabağa kaç kurabiye düşer?',
        ozet: '315 ÷ 5 = 63', kazanim: M1M2,
        toplam: 315, tabak: 5, siklar: [63, 60, 65, 73]
      }),
      gorev('b9', {
        soru: 'Her birinde 42 kurabiye olan 6 kutu açıldı. Hepsi 7 tabağa eşit paylaştırılırsa bir tabağa kaç kurabiye düşer?',
        ozet: '6 × 42 = 252; 252 ÷ 7 = 36', kazanim: M1M2,
        toplam: 252, tabak: 7, partiler: ['6 kutu × 42'], islem: '6 × 42 = 252 kurabiye',
        siklar: [34, 42, 36, 30]
      }),
      gorev('b10', {
        soru: 'Usta 4 kez, her seferinde 312 kurabiye pişirdi. Hepsini 6 tabağa eşit koyarsa bir tabağa kaç kurabiye düşer?',
        ozet: '4 × 312 = 1.248; 1.248 ÷ 6 = 208', kazanim: M2,
        toplam: 1248, tabak: 6, partiler: ['4 parti × 312'], islem: '4 × 312 = 1.248 kurabiye',
        siklar: [280, 218, 206, 208]
      }),
      gorev('b11', {
        soru: 'Pastanede sabah 1.235, öğleden sonra 402 kurabiye pişti. Usta hepsini 8 tabağa eşit koyacak. Bir tabağa en çok kaç kurabiye düşer, tezgâhta kaç kurabiye kalır?',
        ozet: '1.235 + 402 = 1.637; 1.637 ÷ 8 = 204, kalan 5', kazanim: M2,
        toplam: 1637, tabak: 8, kalanli: true, partiler: ['Sabah 1.235', 'Öğleden sonra 402'],
        islem: '1.235 + 402 = 1.637 kurabiye', siklar: [[204, 5], [204, 3], [205, 0], [203, 13]]
      }),
      gorev('b12', {
        soru: 'Usta 8 tabağın her birine 702 kurabiye koydu. Çırak toplamı 5.216 yazdı. Doğru toplam kaç kurabiye?',
        ozet: '702 × 8 = 5.616; 5.616 ÷ 8 = 702 (ters işlem ve kayıt hatası)', kazanim: M2,
        toplam: 5616, tabak: 8, herBiri: 702, bicim: 'toplam', siklar: [5216, 5616, 5600, 5816]
      })
    ]
  });
})();
