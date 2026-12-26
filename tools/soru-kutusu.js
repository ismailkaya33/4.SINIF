/* SORU KUTUSU: yeni standart etkinlik iskeleti ve soru türleri (öğretmenin isteği 2026-12-12).
 * Tek dosyalı etkinliğe gömülür (internetsiz). Gerekli: tools/sonuc-defteri.js (createResultBook); isteğe bağlı:
 * tools/kareli-islem.js (kareli soru ve adım adım çözüm), tools/islem-alani.js (matematik karalama).
 * Kullanım: SoruKutusu.baslat(OYUN)  — OYUN biçimi: tools/etkinlik/OKU-BENI.md
 * Soru türleri: secmeli, grupla, eslestir, sirala, bosluk, dogruyanlis, isaretle, sayidogrusu, kisa, kareli, paketle, tahmin.
 * Her soru bitince cevap defterine TEK kayıt gider (ilk kayıt kesin). Etkinlikte 2. deneme hakkı var; iki yanlışta
 * çözüm gösterilir ve soru yanlış sayılır. Değerlendirmede (OYUN.tur === 'degerlendirme') ilk cevap kesindir.
 * Sürükle-bırak Pointer Events ile (fare + parmak + akıllı tahta); her sürüklemenin "dokun-seç, dokun-bırak" yolu da var. */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const RENK = { Matematik: '#2f6f9f', Turkce: '#b0413e', Fen: '#2f8f5b', Sosyal: '#b7791f', Insanhaklari: '#7b5ea7', Trafik: '#c2410c' };
  const TUR_SIMGE = { paketle: '📦', tahmin: '⚖', secmeli: '☑', grupla: '🧺', eslestir: '🔗', sirala: '↕', bosluk: '▭', dogruyanlis: '⇄', isaretle: '👆', sayidogrusu: '📏', kisa: '✎', kareli: '▦' };
  const TUR_YONERGE = {
    paketle: 'Ayarını yap, sonra bandı çalıştır. Her kasa eşit miktarda alır.',
    tahmin: 'Önce yuvarla ve tahmin et, sonra gerçek bölümü bulup karşılaştır.',
    grupla: 'Kartları doğru kutuya sürükle (ya da karta, sonra kutuya dokun).',
    eslestir: 'Soldan bir karta, sonra eşi olan sağdaki karta dokun.',
    sirala: 'Kartları sürükleyerek ya da oklarla doğru sıraya koy.',
    bosluk: 'Kelime kartını boşluğa sürükle ya da önce karta, sonra boşluğa dokun.',
    dogruyanlis: 'Her kart için Doğru ya da Yanlış seç.',
    isaretle: 'Doğru olanların hepsine dokunarak işaretle.',
    sayidogrusu: 'Okun ucunu sürükleyerek sayı doğrusunda doğru yere getir.',
    kareli: 'İstenen sonucu kareli alandaki boş karelere yaz.'
  };
  // Soruya özel yönerge: soruda "yonerge" yazılmışsa hazır cümlenin yerine o geçer, false yazılırsa
  // yönerge satırı hiç çıkmaz. Yazılmamışsa her zamanki hazır cümle kullanılır (eski etkinlikler aynı kalır).
  // Gerekçe: "işaretle" sorusu bazen YANLIŞ olanları istiyor, hazır cümle ise "Doğru olanların..." diyordu.
  const yonergeMetni = q => (q.yonerge === undefined ? TUR_YONERGE[q.tur] : q.yonerge);

  // ---------------- küçük yardımcılar ----------------
  function ses(iyi) {
    if (!S.ses) return;
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)(), g = c.createGain(); g.connect(c.destination);
      (iyi ? [523, 659, 784] : [311, 247]).forEach((f, i) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(c.currentTime + i * .09); o.stop(c.currentTime + i * .09 + .12); });
      g.gain.setValueAtTime(.06, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .5); setTimeout(() => c.close(), 700);
    } catch (e) { /* ses yoksa sessiz geç */ }
  }
  function konfeti(el) {
    if (OYUN?.susHareketi === false) return;
    const r = (el || document.body).getBoundingClientRect(), renk = ['#f59f00', '#e8590c', '#2f9e44', '#1c7ed6', '#ae3ec9'];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('i'); p.className = 'sk-konfeti';
      p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 40}px;background:${renk[i % 5]};--x:${(Math.random() - .5) * 420}px;--y:${-120 - Math.random() * 200}px;--d:${(Math.random() - .5) * 720}deg`;
      document.body.append(p); setTimeout(() => p.remove(), 1100);
    }
  }
  // Sürükle-bırak: el sürüklenir, bırakıldığı yerdeki [data-hedef] öğesi birakinca(hedef) ile bildirilir.
  function surukle(el, birakinca, hareket) {
    el.addEventListener('pointerdown', e => {
      if (S.kilit || e.button > 0) return;
      const r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY;
      let kopya = null;
      const tasi = ev => {
        if (!kopya && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
        if (!kopya) { kopya = el.cloneNode(true); kopya.classList.add('sk-ucan'); kopya.style.width = r.width + 'px'; document.body.append(kopya); el.classList.add('sk-golge'); }
        kopya.style.left = ev.clientX - dx + 'px'; kopya.style.top = ev.clientY - dy + 'px';
        $$('[data-hedef].sk-uzerinde').forEach(h => h.classList.remove('sk-uzerinde'));
        const h = hedefBul(ev); if (h) h.classList.add('sk-uzerinde');
        if (hareket) hareket(ev);
      };
      const hedefBul = ev => { if (kopya) kopya.style.display = 'none'; const t = document.elementFromPoint(ev.clientX, ev.clientY); if (kopya) kopya.style.display = ''; return t && t.closest('[data-hedef]'); };
      const bit = ev => {
        removeEventListener('pointermove', tasi); removeEventListener('pointerup', bit); removeEventListener('pointercancel', bit);
        $$('[data-hedef].sk-uzerinde').forEach(h => h.classList.remove('sk-uzerinde'));
        if (!kopya) return; // dokunma: tıklama yolu çalışır
        const h = hedefBul(ev); kopya.remove(); el.classList.remove('sk-golge'); el.dataset.suruklendi = '1';
        setTimeout(() => delete el.dataset.suruklendi, 50);
        if (h) birakinca(h);
      };
      addEventListener('pointermove', tasi); addEventListener('pointerup', bit); addEventListener('pointercancel', bit);
    });
  }

  // ---------------- soru türleri ----------------
  // Her tür: ciz(q, alan) → {kontrol(): {dogru, cevap, yanlislar?}, coz(): doğru cevabı göster, geriAl?(): yanlışları geri al}
  const TURLER = {
    paketle(q, alan) {
      const sor = q.sor || 'kasa', dogru = sor === 'kasa' ? q.toplam / q.kasa : sor === 'toplam' ? q.kasaSayisi * q.kasa : q.toplam / q.kasaSayisi;
      const ad = sor === 'kasa' ? 'Kasa sayısı' : sor === 'toplam' ? 'Toplam portakal' : 'Kasadaki portakal sayısı';
      let secilen = sor === 'boy' ? null : 0;
      alan.innerHTML = `<div class="sk-depo"><p>${sor !== 'toplam' ? `Toplam: <b>${q.toplam}</b> portakal · ` : ''}${sor !== 'kasa' ? `Kasa sayısı: <b>${q.kasaSayisi}</b> · ` : ''}${sor !== 'boy' ? `Her kasa: <b>${q.kasa}</b> portakal` : ''}</p>
        <fieldset class="sk-ayar"><legend>${ad}</legend>${sor === 'boy' ? '<p>Kasadaki portakal sayısını seç.</p>' + [10,100,1000].map(n => `<button data-boy="${n}" aria-pressed="false">${n}</button>`).join('') : `<label>${ad} <input data-paket type="number" inputmode="numeric" min="0" max="999999" step="1" value="0"></label><div class="sk-ayar-ok">${[-1000,-100,-10,-1,1,10,100,1000].map(n => `<button data-ekle="${n}" aria-label="${n > 0 ? 'Artır' : 'Azalt'} ${Math.abs(n)}">${n > 0 ? '+' : '−'}${Math.abs(n)}</button>`).join('')}</div>`}</fieldset>
        <div class="sk-bant" aria-label="Kasa bandı"></div><p class="sk-bant-sonuc" role="status">Ayarını yapınca bandı çalıştır.</p></div>`;
      const bant = $('.sk-bant', alan), sonuc = $('.sk-bant-sonuc', alan);
      const ciz = (calis = false) => {
        const boy = sor === 'boy' ? secilen || 10 : q.kasa;
        const sayi = sor === 'kasa' ? secilen : q.kasaSayisi;
        const toplam = sor === 'toplam' ? secilen : q.toplam;
        const tam = Math.min(sayi, Math.floor(toplam / boy)), kismi = toplam % boy;
        const n = Math.min(10, sayi);
        bant.classList.toggle('calis', calis);
        // Büyük partilerde örnek kasalar tüm bandı orantılı temsil eder; son örnek son kasadır.
        bant.innerHTML = Array.from({length:n}, (_, i) => {
          const sira = n === 1 ? sayi - 1 : Math.floor(i * (sayi - 1) / (n - 1));
          const doluluk = !calis ? 0 : sira < tam ? 100 : sira === tam ? kismi / boy * 100 : 0;
          return `<span class="sk-kasa" aria-label="${sira + 1}. kasa, yüzde ${Math.round(doluluk)} dolu"><span style="height:${doluluk}%">${esc(q.nesne || '🍊')}</span></span>`;
        }).join('') + `<b class="sk-kasa-carpan">× ${sayi} kasa${sayi > 10 ? ' (örnek görünüm)' : ''}</b>`;
        if (calis) {
          const kalan = Math.max(0, toplam - sayi * boy), bos = Math.max(0, sayi - Math.ceil(toplam / boy)), eksik = Math.max(0, sayi * boy - toplam);
          sonuc.textContent = kalan ? `Kalan: ${kalan} portakal — banda taştı.` : eksik ? `Boş: ${bos} kasa${kismi ? ` · Son dolu kasada eksik: ${boy - kismi} portakal` : ''}.` : 'Bütün kasalar tam doldu. Kalan: 0 · Boş: 0 kasa.';
          sonuc.className = 'sk-bant-sonuc ' + (secilen === dogru ? 'dogru' : 'yanlis');
          if (kalan) bant.insertAdjacentHTML('beforeend', `<span class="sk-tasma">${esc(q.nesne || '🍊')} +${kalan}</span>`);
        }
      };
      const degistir = n => {
        if (S.kilit) return;
        secilen = Math.max(0, Math.min(999999, Math.trunc(n)));
        if ($('[data-paket]', alan)) $('[data-paket]', alan).value = secilen;
        $$('[data-boy]', alan).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.boy === secilen)));
        ciz(); sonuc.textContent = 'Ayar hazır. Bandı çalıştır.'; sonuc.className = 'sk-bant-sonuc'; kontrolHazir(true);
      };
      $$('[data-ekle]', alan).forEach(b => b.onclick = () => degistir(secilen + +b.dataset.ekle));
      $$('[data-boy]', alan).forEach(b => b.onclick = () => degistir(+b.dataset.boy));
      const inp = $('[data-paket]', alan);
      if (inp) inp.oninput = () => { if (S.kilit) return; if (!inp.value || !inp.validity.valid) { kontrolHazir(false); return; } degistir(+inp.value); };
      ciz();
      const kontrolBtn = $('#sk-kontrol'); if (kontrolBtn) kontrolBtn.textContent = 'Bandı çalıştır';
      return {
        kontrol: () => { ciz(true); return { dogru: secilen === dogru, cevap: String(secilen) }; },
        geriAl: () => { $('.sk-ayar', alan).disabled = true; kontrolHazir(false); setTimeout(() => { if (!alan.isConnected || S.kilit) return; $('.sk-ayar', alan).disabled = false; kontrolHazir(true); }, 1000); },
        coz: () => { secilen = dogru; if (inp) inp.value = dogru; $$('[data-boy]', alan).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.boy === dogru))); ciz(true); },
        bitti: () => { $('.sk-ayar', alan).disabled = true; }
      };
    },

    tahmin(q, alan) {
      const yuvarlak = Math.round(q.a / q.yuvarla) * q.yuvarla, hedef = yuvarlak / q.b, gercek = q.a / q.b;
      const yanlis = yuvarlak + (yuvarlak <= q.a ? q.yuvarla : -q.yuvarla);
      const yanlisBasamak = q.yuvarla === 10 ? 100 : q.yuvarla / 10;
      let basamakYanlisi = Math.round(q.a / yanlisBasamak) * yanlisBasamak;
      // Yuvarlak sayılarda da üç farklı seçenek kalmasını sağla.
      if (basamakYanlisi === yuvarlak || basamakYanlisi === yanlis) basamakYanlisi += yanlisBasamak;
      const basamakAdi = {10: 'onluğa', 100: 'yüzlüğe', 1000: 'binliğe'}[q.yuvarla];
      let sec = null, durum = [];
      alan.innerHTML = `<div class="sk-tahmin"><fieldset data-adim="0"><legend>1 · ${q.a} sayısını en yakın ${basamakAdi} yuvarla</legend><div class="sk-yuvarla">${karistir([yuvarlak, yanlis, basamakYanlisi]).map(n => `<button data-yuvarla="${n}" aria-pressed="false">${n}</button>`).join('')}</div></fieldset>
        <fieldset data-adim="1" hidden><legend>2 · Tahmini bölüm</legend><label>Seçtiğin yuvarlanmış sayıyı ${q.b}'e böl. <input data-tahmin type="text" inputmode="decimal" aria-label="Tahmini bölüm"></label></fieldset>
        <fieldset data-adim="2" hidden><legend>3 · Gerçek bölüm</legend><label>${q.a} : ${q.b} = <input data-gercek type="text" inputmode="decimal" aria-label="Gerçek bölüm"></label><p>Gerekirse işlem alanını kullan.</p></fieldset>
        ${q.farkSor ? '<fieldset data-adim="3" hidden><legend>4 · Karşılaştır</legend><label>Tahminin ile gerçek bölümün arasındaki fark <input data-fark type="text" inputmode="decimal" aria-label="Tahmin ile gerçek arasındaki fark"></label></fieldset>' : ''}
        <div class="sk-kantar" role="status" hidden></div></div>`;
      const t = $('[data-tahmin]', alan), g = $('[data-gercek]', alan), f = $('[data-fark]', alan);
      const say = el => el && el.value.trim() !== '' ? Number(el.value.trim().replace(',', '.')) : NaN;
      const hazir = () => {
        $('[data-adim="1"]', alan).hidden = sec === null;
        $('[data-adim="2"]', alan).hidden = !Number.isFinite(say(t));
        if (f) $('[data-adim="3"]', alan).hidden = !Number.isFinite(say(g));
        kontrolHazir(sec !== null && Number.isFinite(say(t)) && Number.isFinite(say(g)) && (!f || Number.isFinite(say(f))));
      };
      $$('[data-yuvarla]', alan).forEach(b => b.onclick = () => { if (S.kilit || b.disabled) return; sec = +b.dataset.yuvarla; $$('[data-yuvarla]', alan).forEach(x => x.setAttribute('aria-pressed', String(x === b))); hazir(); });
      [t,g,f].filter(Boolean).forEach(el => el.oninput = () => { if (!S.kilit) hazir(); });
      const tart = () => { const k = $('.sk-kantar', alan); k.hidden = false; k.textContent = `⚖ Tahminin ${say(t)}, gerçek ${say(g)}, fark ${Math.abs(say(t) - say(g))}`; };
      return {
        kontrol: () => {
          durum = [sec === yuvarlak, Math.abs(say(t) - hedef) <= (q.tolerans || 0), say(g) === gercek];
          if (f) durum.push(durum[1] && durum[2] && say(f) === Math.abs(say(t) - gercek));
          durum.forEach((ok,i) => { const el = $(`[data-adim="${i}"]`, alan); el.classList.toggle('yanlis', !ok); el.classList.toggle('dogru', ok); });
          if (durum[2]) tart(); // Gerçek bölüm doğrulanmadan karşılaştırma cevap sızdırmaz.
          return {dogru: durum.every(Boolean), cevap: `${sec}|${t.value}|${g.value}`};
        },
        geriAl: () => { durum.forEach((ok,i) => { $(`[data-adim="${i}"]`, alan).disabled = ok; }); hazir(); },
        coz: () => { sec = yuvarlak; t.value = hedef; g.value = gercek; if (f) f.value = Math.abs(hedef - gercek); $$('[data-yuvarla]', alan).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.yuvarla === sec))); hazir(); tart(); },
        bitti: () => $$('fieldset', alan).forEach(el => el.disabled = true)
      };
    },
    secmeli(q, alan) {
      const sec = karistir(q.secenekler.map((t, i) => ({ t, i })));
      alan.innerHTML = `<div class="sk-secenekler ${q.secenekler.some(s => String(s).length > 28) ? 'uzun' : ''}">${sec.map((o, k) =>
        `<button class="sk-secenek" data-i="${o.i}"><span class="sk-harf">${'ABCDE'[k]}</span>${q.html ? o.t : esc(o.t)}</button>`).join('')}</div>`;
      let secili = null;
      $$('.sk-secenek', alan).forEach(b => b.onclick = () => { if (S.kilit || b.disabled) return; $$('.sk-secenek', alan).forEach(x => x.classList.remove('secili')); b.classList.add('secili'); secili = +b.dataset.i; kontrolHazir(true); });
      return {
        kontrol: () => ({ dogru: secili === q.dogru, cevap: String(q.secenekler[secili]).replace(/<[^>]+>/g, '') }),
        geriAl: () => { const b = $(`.sk-secenek[data-i="${secili}"]`, alan); b.classList.remove('secili'); b.classList.add('yanlis'); b.disabled = true; secili = null; kontrolHazir(false); },
        coz: () => $(`.sk-secenek[data-i="${q.dogru}"]`, alan).classList.add('dogru')
      };
    },

    grupla(q, alan) {
      alan.innerHTML = `<div class="sk-havuz" data-hedef="havuz">${karistir(q.kartlar.map((k, i) => ({ ...k, i }))).map(k => `<button class="sk-kart" data-i="${k.i}">${esc(k.t)}</button>`).join('')}</div>
        <div class="sk-sepetler" style="--n:${q.gruplar.length}">${q.gruplar.map((g, i) => `<div class="sk-sepet" data-hedef="${i}"><h4>${esc(g)}</h4><div class="sk-sepet-ic"></div></div>`).join('')}</div>`;
      let secili = null;
      const yerlestir = (kart, h) => { (h.dataset.hedef === 'havuz' ? h : $('.sk-sepet-ic', h)).append(kart); kart.classList.remove('secili', 'yanlis'); secili = null; kontrolHazir($$('.sk-havuz .sk-kart', alan).length === 0); };
      $$('.sk-kart', alan).forEach(k => {
        surukle(k, h => yerlestir(k, h));
        k.onclick = () => { if (S.kilit || k.dataset.suruklendi) return; $$('.sk-kart', alan).forEach(x => x.classList.remove('secili')); secili = k; k.classList.add('secili'); };
      });
      $$('[data-hedef]', alan).forEach(h => h.addEventListener('click', e => { if (secili && !e.target.closest('.sk-kart')) yerlestir(secili, h); }));
      const durum = () => $$('.sk-sepet .sk-kart', alan).map(k => ({ k, ok: +k.closest('.sk-sepet').dataset.hedef === q.kartlar[+k.dataset.i].g }));
      return {
        kontrol: () => { const d = durum(); return { dogru: d.every(x => x.ok), cevap: q.gruplar.map((g, i) => g + ': ' + $$(`.sk-sepet[data-hedef="${i}"] .sk-kart`, alan).map(k => k.textContent).join(', ')).join(' | '), yanlis: d.filter(x => !x.ok).length }; },
        geriAl: () => { durum().filter(x => !x.ok).forEach(x => { x.k.classList.add('yanlis'); setTimeout(() => yerlestir(x.k, $('.sk-havuz', alan)), 700); }); },
        coz: () => $$('.sk-kart', alan).forEach(k => { $('.sk-sepet-ic', $(`.sk-sepet[data-hedef="${q.kartlar[+k.dataset.i].g}"]`, alan)).append(k); k.classList.add('dogru'); })
      };
    },

    eslestir(q, alan) {
      const sag = karistir(q.ciftler.map((c, i) => ({ t: c[1], i })));
      alan.innerHTML = `<div class="sk-eslestir"><svg class="sk-cizgiler"></svg><div class="sk-sutun">${q.ciftler.map((c, i) => `<button class="sk-kart sol" data-i="${i}">${esc(c[0])}</button>`).join('')}</div>
        <div class="sk-sutun">${sag.map(o => `<button class="sk-kart sag" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div></div>`;
      const es = new Map(); let sol = null;
      const renkler = ['#1c7ed6', '#e8590c', '#2f9e44', '#ae3ec9', '#f59f00', '#0ca678'];
      const ciz = () => {
        if (!alan.isConnected) return; // Önceki sorunun resize dinleyicisi yeni sorunun kontrolünü değiştirmesin.
        const kutu = $('.sk-eslestir', alan), r0 = kutu.getBoundingClientRect(), svg = $('.sk-cizgiler', alan);
        svg.setAttribute('viewBox', `0 0 ${r0.width} ${r0.height}`);
        svg.innerHTML = [...es].map(([a, b], n) => {
          const A = $(`.sol[data-i="${a}"]`, alan).getBoundingClientRect(), B = $(`.sag[data-i="${b}"]`, alan).getBoundingClientRect();
          return `<line x1="${A.right - r0.left}" y1="${A.top + A.height / 2 - r0.top}" x2="${B.left - r0.left}" y2="${B.top + B.height / 2 - r0.top}" stroke="${renkler[a % 6]}" stroke-width="5" stroke-linecap="round"/>`;
        }).join('');
        $$('.sk-kart', alan).forEach(k => k.style.borderColor = '');
        es.forEach((b, a) => { $(`.sol[data-i="${a}"]`, alan).style.borderColor = $(`.sag[data-i="${b}"]`, alan).style.borderColor = renkler[a % 6]; });
        kontrolHazir(es.size === q.ciftler.length);
      };
      $$('.sol', alan).forEach(k => k.onclick = () => { if (S.kilit) return; $$('.sol', alan).forEach(x => x.classList.remove('secili')); sol = +k.dataset.i; k.classList.add('secili'); });
      $$('.sag', alan).forEach(k => k.onclick = () => {
        if (S.kilit) return; const b = +k.dataset.i;
        if (sol == null) { for (const [a, x] of es) if (x === b) es.delete(a); ciz(); return; }
        for (const [a, x] of es) if (x === b) es.delete(a);
        es.set(sol, b); $$('.sol', alan).forEach(x => x.classList.remove('secili')); sol = null; ciz();
      });
      addEventListener('resize', ciz);
      return {
        kontrol: () => ({ dogru: [...es].every(([a, b]) => a === b), cevap: [...es].map(([a, b]) => q.ciftler[a][0] + '→' + q.ciftler[b][1]).join('; ') }),
        geriAl: () => { [...es].filter(([a, b]) => a !== b).forEach(([a]) => { $(`.sol[data-i="${a}"]`, alan).classList.add('yanlis'); es.delete(a); }); setTimeout(() => { $$('.yanlis', alan).forEach(x => x.classList.remove('yanlis')); ciz(); }, 800); },
        coz: () => { es.clear(); q.ciftler.forEach((c, i) => es.set(i, i)); ciz(); }
      };
    },

    sirala(q, alan) {
      let sira = karistir(q.ogeler.map((t, i) => i));
      if (sira.every((x, i) => x === i)) sira.reverse();
      const ciz = () => {
        alan.innerHTML = `<ol class="sk-sira">${sira.map((i, n) => `<li class="sk-kart" data-i="${i}" data-hedef="${n}"><span class="sk-no">${n + 1}</span><span class="sk-t">${esc(q.ogeler[i])}</span>
          <span class="sk-oklar"><button data-yon="-1" aria-label="Yukarı">▲</button><button data-yon="1" aria-label="Aşağı">▼</button></span></li>`).join('')}</ol>`;
        $$('.sk-sira li', alan).forEach((li, n) => {
          surukle(li, h => { const m = +h.dataset.hedef; const [x] = sira.splice(n, 1); sira.splice(m, 0, x); ciz(); });
          $$('[data-yon]', li).forEach(b => b.onclick = e => { e.stopPropagation(); if (S.kilit) return; const m = n + +b.dataset.yon; if (m < 0 || m >= sira.length) return; [sira[n], sira[m]] = [sira[m], sira[n]]; ciz(); });
        });
        kontrolHazir(true);
      };
      ciz();
      return {
        kontrol: () => ({ dogru: sira.every((x, i) => x === i), cevap: sira.map(i => i + 1).join('-') }),
        geriAl: () => $$('.sk-sira li', alan).forEach((li, n) => { if (+li.dataset.i !== n) li.classList.add('yanlis'); }),
        coz: () => { sira = q.ogeler.map((t, i) => i); ciz(); $$('.sk-sira li', alan).forEach(li => li.classList.add('dogru')); }
      };
    },

    bosluk(q, alan) {
      let n = 0;
      const metin = esc(q.metin).replace(/___/g, () => `<span class="sk-bosluk" data-hedef="${n}" data-b="${n++}" tabindex="0"></span>`);
      const kartlar = karistir([...q.dogru, ...(q.celdirici || [])]);
      alan.innerHTML = `<p class="sk-metin">${metin}</p><div class="sk-havuz">${kartlar.map(t => `<button class="sk-kart">${esc(t)}</button>`).join('')}</div>`;
      let secili = null;
      const doldur = (kart, b) => {
        if (b.dataset.hedef == null) return;
        const eski = b.firstElementChild; if (eski) $('.sk-havuz', alan).append(eski);
        b.append(kart); kart.classList.remove('secili'); secili = null;
        kontrolHazir($$('.sk-bosluk', alan).every(x => x.firstElementChild));
      };
      $$('.sk-kart', alan).forEach(k => {
        surukle(k, h => doldur(k, h));
        k.onclick = e => {
          if (S.kilit || k.dataset.suruklendi) return;
          if (k.parentElement.classList.contains('sk-bosluk')) { $('.sk-havuz', alan).append(k); kontrolHazir(false); return; }
          $$('.sk-kart', alan).forEach(x => x.classList.remove('secili')); secili = k; k.classList.add('secili');
          const bos = $$('.sk-bosluk', alan).find(x => !x.firstElementChild); if (bos && e.detail === 2) doldur(k, bos);
        };
      });
      $$('.sk-bosluk', alan).forEach(b => b.onclick = e => { if (secili && !e.target.closest('.sk-kart')) doldur(secili, b); });
      const deger = () => $$('.sk-bosluk', alan).map(b => b.textContent);
      return {
        kontrol: () => ({ dogru: deger().every((t, i) => t === q.dogru[i]), cevap: deger().join(', ') }),
        geriAl: () => $$('.sk-bosluk', alan).forEach((b, i) => { if (b.textContent !== q.dogru[i]) { const k = b.firstElementChild; k.classList.add('yanlis'); setTimeout(() => { k.classList.remove('yanlis'); $('.sk-havuz', alan).append(k); kontrolHazir(false); }, 700); } }),
        coz: () => $$('.sk-bosluk', alan).forEach((b, i) => { b.innerHTML = `<span class="sk-kart dogru">${esc(q.dogru[i])}</span>`; })
      };
    },

    dogruyanlis(q, alan) {
      alan.innerHTML = `<div class="sk-dy">${q.ifadeler.map(([t], i) => `<div class="sk-dykart" data-i="${i}"><div class="on"><p>${esc(t)}</p>
        <div><button data-v="1">✔ Doğru</button><button data-v="0">✘ Yanlış</button></div></div><div class="arka"></div></div>`).join('')}</div>`;
      const sec = new Map();
      $$('.sk-dykart', alan).forEach(k => $$('button', k).forEach(b => b.onclick = () => {
        if (S.kilit || k.classList.contains('cevrildi')) return;
        $$('button', k).forEach(x => x.classList.remove('secili')); b.classList.add('secili'); sec.set(+k.dataset.i, b.dataset.v === '1');
        kontrolHazir(sec.size === q.ifadeler.length);
      }));
      const cevir = (k, i) => { const ok = sec.get(i) === q.ifadeler[i][1]; k.classList.add('cevrildi', ok ? 'dogru' : 'yanlis'); $('.arka', k).innerHTML = `<b>${q.ifadeler[i][1] ? 'DOĞRU' : 'YANLIŞ'}</b><p>${esc(q.ifadeler[i][2] || '')}</p>`; };
      return {
        kontrol: () => ({ dogru: q.ifadeler.every(([, v], i) => sec.get(i) === v), cevap: q.ifadeler.map((x, i) => sec.get(i) ? 'D' : 'Y').join('') }),
        geriAl: () => q.ifadeler.forEach(([, v], i) => { if (sec.get(i) !== v) { sec.delete(i); const k = $(`.sk-dykart[data-i="${i}"]`, alan); k.classList.add('titre'); $$('button', k).forEach(x => x.classList.remove('secili')); setTimeout(() => k.classList.remove('titre'), 600); } kontrolHazir(false); }),
        coz: () => $$('.sk-dykart', alan).forEach((k, i) => { if (!sec.has(i)) sec.set(i, !q.ifadeler[i][1]); cevir(k, i); }),
        bitti: () => $$('.sk-dykart', alan).forEach((k, i) => cevir(k, i))
      };
    },

    isaretle(q, alan) {
      alan.innerHTML = `<div class="sk-sahne" style="--sutun:${q.sutun || 4};--dar:${Math.min(q.sutun || 4, 2)}">${q.ogeler.map((o, i) => `<button class="sk-nesne" data-i="${i}" aria-pressed="false">${q.resim ? `<span class="sk-resim">${q.resim}</span>` : ''}<b>${esc(o.t)}</b></button>`).join('')}</div>`;
      $$('.sk-nesne', alan).forEach(b => b.onclick = () => { if (S.kilit) return; b.classList.toggle('isaretli'); b.setAttribute('aria-pressed', b.classList.contains('isaretli')); kontrolHazir($$('.isaretli', alan).length > 0); });
      const isaret = () => $$('.sk-nesne', alan).map(b => b.classList.contains('isaretli'));
      return {
        kontrol: () => ({ dogru: isaret().every((v, i) => v === !!q.ogeler[i].dogru), cevap: q.ogeler.filter((o, i) => isaret()[i]).map(o => o.t).join(', ') }),
        geriAl: () => $$('.sk-nesne', alan).forEach((b, i) => { if (b.classList.contains('isaretli') !== !!q.ogeler[i].dogru) { b.classList.add('yanlis'); setTimeout(() => b.classList.remove('yanlis'), 900); } }),
        coz: () => $$('.sk-nesne', alan).forEach((b, i) => { b.classList.toggle('isaretli', !!q.ogeler[i].dogru); if (q.ogeler[i].dogru) b.classList.add('dogru'); })
      };
    },

    sayidogrusu(q, alan) {
      const { min, max, adim } = q, etiket = q.etiket || adim * 5;
      let deger = min;
      const yuzde = v => (v - min) / (max - min) * 100;
      let cizgiler = '';
      for (let v = min; v <= max; v += adim) cizgiler += `<i class="${(v - min) % etiket === 0 ? 'buyuk' : ''}" style="left:${yuzde(v)}%">${(v - min) % etiket === 0 ? `<span>${v}</span>` : ''}</i>`;
      alan.innerHTML = `<div class="sk-sd"><div class="sk-sd-cizgi">${cizgiler}<div class="sk-sd-isaret" tabindex="0" role="slider" aria-valuemin="${min}" aria-valuemax="${max}"><b></b></div></div></div>`;
      const cizgi = $('.sk-sd-cizgi', alan), isaret = $('.sk-sd-isaret', alan);
      const koy = v => { deger = Math.max(min, Math.min(max, Math.round((v - min) / adim) * adim + min)); isaret.style.left = yuzde(deger) + '%'; $('b', isaret).textContent = deger; isaret.setAttribute('aria-valuenow', deger); kontrolHazir(true); };
      const xden = x => { const r = cizgi.getBoundingClientRect(); return min + (x - r.left) / r.width * (max - min); };
      isaret.addEventListener('pointerdown', e => { if (S.kilit) return; isaret.setPointerCapture(e.pointerId); isaret.onpointermove = ev => koy(xden(ev.clientX)); });
      isaret.addEventListener('pointerup', () => isaret.onpointermove = null);
      cizgi.addEventListener('click', e => { if (!S.kilit && e.target !== isaret) koy(xden(e.clientX)); });
      isaret.onkeydown = e => { if (S.kilit) return; if (e.key === 'ArrowRight') koy(deger + adim); if (e.key === 'ArrowLeft') koy(deger - adim); };
      isaret.style.left = '0%'; $('b', isaret).textContent = '?';
      return {
        kontrol: () => ({ dogru: Math.abs(deger - q.dogru) <= (q.tolerans || 0), cevap: String(deger) }),
        coz: () => { koy(q.dogru); isaret.classList.add('dogru'); }
      };
    },

    kisa(q, alan) {
      alan.innerHTML = `<div class="sk-kisa"><input inputmode="${q.sayi === false ? 'text' : 'numeric'}" autocomplete="off" aria-label="Cevabın" placeholder="${esc(q.yerTutucu || 'Cevabın')}">${q.birim ? `<span>${esc(q.birim)}</span>` : ''}</div>`;
      const inp = $('input', alan);
      const norm = s => String(s).toLocaleLowerCase('tr').replace(/[\s.]/g, '');
      inp.oninput = () => kontrolHazir(inp.value.trim() !== '');
      inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) $('#sk-kontrol').click(); };
      setTimeout(() => inp.focus(), 50);
      return {
        kontrol: () => ({ dogru: [].concat(q.dogru).some(d => norm(d) === norm(inp.value)), cevap: inp.value.trim() }),
        geriAl: () => { inp.classList.add('yanlis'); inp.select(); setTimeout(() => inp.classList.remove('yanlis'), 800); },
        coz: () => { inp.value = [].concat(q.dogru)[0]; inp.classList.add('dogru'); inp.disabled = true; }
      };
    },

    // Kareli alanda bölme: işlem yazılı gelir; öğrenci bölümü ve kalanı karelere yazar. Yanlışta adım adım çözüm açılır.
    kareli(q, alan) {
      const K = window.KareliIslem, carpma = q.islem === 'carpma';
      const m = carpma ? K.carpma(q.a, q.b) : K.bolme(q.a, q.b);
      const Q = String(carpma ? q.a * q.b : Math.floor(q.a / q.b)), R = q.a % q.b;
      const satir = carpma ? m.satir - 1 : 1;
      const bas = carpma ? Math.min(...m.hucre.filter(h => h.r === satir && /^\d$/.test(h.t)).map(h => h.c)) : m.hucre.find(h => h.cls === 'bolen').c;
      const bos = { ...m, hucre: m.hucre.filter(h => h.s === 0), satir: carpma ? m.satir : 2, sutun: Math.max(m.sutun, bas + Q.length) };
      alan.innerHTML = `<div class="sk-kareli" style="--k:clamp(24px,6vw,44px)">${K.ciz(bos, { adim: 0, vurgula: false })}
        ${carpma ? '' : '<div class="sk-kalan">Kalan: <input class="sk-kare" maxlength="2" inputmode="numeric" data-kalan aria-label="Kalan"></div>'}</div>
        <div class="sk-cozum" hidden></div>`;
      const kareli = $('.kareli', alan);
      for (let i = 0; i < Q.length; i++) kareli.insertAdjacentHTML('beforeend', `<input class="sk-kare" maxlength="1" inputmode="numeric" aria-label="${carpma ? 'Çarpımın' : 'Bölümün'} ${i + 1}. basamağı" style="top:calc(var(--k)*${satir});left:calc(var(--k)*${bas + i})">`);
      const kutular = $$('input.sk-kare', alan);
      kutular.forEach((inp, i) => inp.oninput = () => {
        inp.value = inp.value.replace(/\D/g, '');
        if (inp.value && !inp.hasAttribute('data-kalan')) { const s = kutular[i + 1]; if (s) s.focus(); }
        kontrolHazir(kutular.every(x => x.value !== ''));
      });
      setTimeout(() => kutular[0].focus(), 50);
      const bolum = () => kutular.filter(x => !x.hasAttribute('data-kalan')).map(x => x.value).join('');
      return {
        kontrol: () => ({ dogru: bolum() === Q && (carpma || +$('[data-kalan]', alan).value === R), cevap: carpma ? `çarpım ${bolum()}` : `bölüm ${bolum()}, kalan ${$('[data-kalan]', alan).value}` }),
        geriAl: () => kutular.forEach(x => { x.classList.add('yanlis'); setTimeout(() => x.classList.remove('yanlis'), 800); }),
        coz: () => {
          kutular.forEach(x => { x.disabled = true; });
          const c = $('.sk-cozum', alan); c.hidden = false; let a = 0;
          c.innerHTML = `<div class="sk-cozum-ust"><b>Adım adım çözüm</b><button data-a="-1">◀</button><span></span><button data-a="1" class="ana">İleri ▶</button><button data-a="99">Hepsi</button></div><div class="sk-cozum-alan" style="--k:clamp(24px,6vw,44px)"></div><p class="sk-cozum-metin"></p>`;
          const goster = () => { $('.sk-cozum-alan', c).innerHTML = K.ciz(m, { adim: a }); $('.sk-cozum-metin', c).textContent = m.adim[a]; $('span', c).textContent = a + ' / ' + (m.adim.length - 1); };
          $$('[data-a]', c).forEach(b => b.onclick = () => { a = Math.max(0, Math.min(m.adim.length - 1, a + +b.dataset.a)); goster(); });
          goster();
        }
      };
    }
  };

  // ---------------- iskelet ----------------
  const S = { ses: true, kilit: false, idx: 0, deneme: 0, soru: null, tur: null };
  let OYUN, defter, sorular, kok;

  function kontrolHazir(v) { const b = $('#sk-kontrol'); if (b) b.disabled = !v || S.kilit; }
  function balon(t, tur) { const b = $('#sk-balon'); if (!b) return; b.className = 'sk-balon ' + (tur || ''); b.textContent = t; }

  function yol() {
    let bolum = null, html = '';
    sorular.forEach((q, i) => {
      if (q.bolum !== bolum) { bolum = q.bolum; html += `<span class="sk-bayrak">${esc(bolum)}</span>`; }
      const k = defter.get(q.id), cls = k ? (k.correct ? 'tamam' : 'kacti') : i === S.idx ? 'simdi' : '';
      html += `<button class="sk-durak ${cls}" data-git="${i}" aria-label="Görev ${i + 1}${k ? ', tamamlandı' : ''}" title="${esc(q.tur)}">${k ? (k.correct ? '★' : '✓') : TUR_SIMGE[q.tur] || i + 1}</button>`;
    });
    $('#sk-yol').innerHTML = html;
    $('#sk-ilerleme').style.width = (defter.rows.size / sorular.length * 100) + '%';
    $('#sk-sayac').textContent = `${defter.rows.size} / ${sorular.length}`;
    $$('[data-git]').forEach(b => b.onclick = () => { if (S.deneme && !S.kilit) { balon('Önce bu görevi bitir, sonra başka göreve geçebilirsin.', 'uyari'); return; } goster(+b.dataset.git); });
  }

  function goster(i) {
    S.idx = i; S.deneme = 0; S.kilit = false;
    const q = sorular[i], kayit = defter.get(q.id);
    $('#sk-sahne').innerHTML = `<article class="sk-soru" data-tur="${q.tur}">
      <div class="sk-ust"><span class="sk-etiket">${TUR_SIMGE[q.tur] || ''} Görev ${i + 1}</span>${q.kazanim ? `<span class="sk-kazanim">${esc(q.kazanim)}</span>` : ''}</div>
      ${q.gorsel ? `<div class="sk-gorsel">${q.gorsel}</div>` : ''}
      <h2>${q.html ? q.soru : esc(q.soru)}</h2>${yonergeMetni(q) ? `<p class="sk-yonerge">${esc(yonergeMetni(q))}</p>` : ''}
      <div class="sk-alan"></div>
      <div class="sk-alt">${kayit ? '' : `<button id="sk-ipucu" class="ikinci" ${q.ipucu ? '' : 'hidden'}>💡 İpucu</button><button id="sk-kontrol" disabled>Kontrol et</button>`}
        <button id="sk-devam" class="ana" ${kayit ? '' : 'hidden'}>Sonraki görev →</button></div>
    </article>`;
    S.tur = TURLER[q.tur](q, $('.sk-alan'));
    S.soru = q;
    if (kayit) {
      S.kilit = true; S.tur.coz(); if (S.tur.bitti) S.tur.bitti();
      balon(`🔒 Bu görev kayıtlı (${kayit.correct ? 'doğru' : 'yanlış'}). Cevabın: ${kayit.answer || '—'}. ${q.aciklama || ''}`, 'bilgi');
    } else balon(q.rehber || 'Hazır mısın? Dikkatlice oku, sonra cevabını ver.');
    if ($('#sk-ipucu')) $('#sk-ipucu').onclick = () => { S.ipucu = true; balon('💡 ' + q.ipucu, 'ipucu'); };
    if ($('#sk-kontrol')) $('#sk-kontrol').onclick = kontrol;
    $('#sk-devam').onclick = sonraki;
    yol();
    $('#sk-sahne').scrollIntoView?.({ block: 'start', behavior: 'smooth' });
  }

  function kontrol() {
    const q = S.soru, s = S.tur.kontrol(), degerlendirme = OYUN.tur === 'degerlendirme';
    S.deneme++;
    if (s.dogru) {
      S.kilit = true; ses(true); konfeti($('.sk-soru'));
      if (S.tur.bitti) S.tur.bitti();
      $('.sk-soru').classList.add('kutla');
      defter.save(q.id, true, S.deneme === 1, s.cevap);
      balon((S.deneme === 1 ? ['Harika! 🎉', 'Süpersin! ⭐', 'Tam isabet! 🎯'][Math.floor(Math.random() * 3)] : 'Bu sefer oldu! 👏') + ' ' + (q.aciklama || ''), 'iyi');
      bitirDugmeleri();
    } else if (S.deneme < 2 && !degerlendirme) {
      ses(false); if (OYUN.susHareketi !== false) { $('.sk-soru').classList.add('titre'); setTimeout(() => $('.sk-soru')?.classList.remove('titre'), 500); }
      if (S.tur.geriAl) S.tur.geriAl();
      balon('Bir daha dene! ' + (q.ipucu ? '💡 ' + q.ipucu : 'Yanlış olanları düzelt.'), 'uyari');
    } else {
      S.kilit = true; ses(false);
      S.tur.coz(); if (S.tur.bitti) S.tur.bitti();
      defter.save(q.id, false, false, s.cevap);
      balon((degerlendirme ? 'Cevabın kaydedildi. ' : 'Doğrusu burada. İnceleyelim: ') + (q.aciklama || ''), 'bilgi');
      bitirDugmeleri();
    }
    yol();
  }
  function bitirDugmeleri() { $('#sk-kontrol')?.remove(); $('#sk-ipucu')?.remove(); const d = $('#sk-devam'); d.hidden = false; d.textContent = sorular.every(x => defter.has(x.id)) ? 'Karnemi gör 🏁' : 'Sonraki görev →'; d.focus(); }

  function sonraki() {
    for (let n = 1; n <= sorular.length; n++) { const i = (S.idx + n) % sorular.length; if (!defter.has(sorular[i].id)) return goster(i); }
    karne();
  }

  function karne() {
    const st = defter.finished ? defter.summary() : defter.end() || defter.summary();
    const yuzde = Math.round(st.correct / st.total * 100), soz = yuzde >= 85 ? 'Harika' : yuzde >= 70 ? 'İyi' : 'Biraz daha tekrar';
    const yildiz = yuzde >= 85 ? 3 : yuzde >= 70 ? 2 : 1;
    $('#sk-sahne').innerHTML = `<article class="sk-soru sk-karne"><div class="sk-yildizlar">${[1, 2, 3].map(n => `<span class="${n <= yildiz ? 'dolu' : ''}">★</span>`).join('')}</div>
      <h2>${soz}! %${yuzde}</h2><p>${st.correct} doğru · ${st.wrong - st.blank} yanlış · ${st.blank} boş · ilk denemede ${st.firstTry} doğru</p>
      <ul class="sk-ozet">${sorular.map((q, i) => { const k = defter.get(q.id); return `<li class="${k ? (k.correct ? 'd' : 'y') : 'b'}">${k ? (k.correct ? '✔' : '✘') : '○'} Görev ${i + 1}: ${esc(q.ozet || q.soru).slice(0, 70)}</li>`; }).join('')}</ul>
      <div class="sk-alt"><button class="ana" id="sk-tekrar">🔁 Alıştırma olarak tekrar çöz</button></div></article>`;
    $('#sk-tekrar').onclick = () => defter.practiceAgain();
    if (yildiz === 3) konfeti($('.sk-karne'));
    balon(yuzde >= 85 ? 'Muhteşem bir iş çıkardın! Kendinle gurur duy.' : 'Güzel çalıştın! Yanlışlarını alıştırma turunda tekrar çözebilirsin.', 'iyi');
    yol();
  }

  function baslat(oyun) {
    OYUN = oyun;
    sorular = [];
    (oyun.bolumler || [{ ad: '', sorular: oyun.sorular }]).forEach(b => b.sorular.forEach(q => sorular.push({ ...q, bolum: b.ad })));
    const idler = sorular.map(q => q.id);
    if (new Set(idler).size !== idler.length) throw new Error('Soru kimlikleri tekrar ediyor');
    defter = createResultBook(oyun.id, idler);
    document.documentElement.style.setProperty('--sk-ana', oyun.renk || RENK[oyun.ders] || '#2f6f9f');
    const st = document.createElement('style'); st.textContent = CSS + (window.KareliIslem ? window.KareliIslem.CSS : ''); document.head.append(st);
    kok = document.createElement('div'); kok.id = 'sk';
    if (oyun.susHareketi === false) kok.classList.add('sk-sade');
    if (window.__islemAlani) kok.classList.add('islem'); // sağ üstteki "İşlem alanı" düğmesine yer aç
    kok.innerHTML = `<header class="sk-baslik"><div class="sk-maskot-kucuk">${oyun.maskotBas || ''}</div><div><small>${esc(oyun.dersAd || oyun.ders)} · ${oyun.tur === 'degerlendirme' ? 'Değerlendirme' : 'Etkinlik'}</small><h1>${esc(oyun.ad)}</h1></div>
        <button id="sk-ses" class="sk-ikon" aria-label="Sesi aç/kapat">🔊</button></header>
      <div class="sk-yolcubuk"><div class="sk-ilerleme-dis"><div id="sk-ilerleme"></div></div><span id="sk-sayac"></span><nav id="sk-yol" aria-label="Görev yolu"></nav></div>
      <main id="sk-sahne"></main>
      <aside class="sk-rehber"><div class="sk-maskot">${oyun.maskot || ''}</div><p id="sk-balon" class="sk-balon" role="status"></p></aside>`;
    document.body.prepend(kok);
    $('#sk-ses').onclick = () => { S.ses = !S.ses; $('#sk-ses').textContent = S.ses ? '🔊' : '🔇'; };
    // Kayıtlı cevaplar gelince: açılış ekranındaysa yalnız görev yolu güncellenir; görevdeyse kilitli soru atlanır.
    defter.configure(() => { if (S.basladi && defter.has(S.soru?.id) && !S.kilit) sonraki(); else yol(); }, karne);
    // Açılış ekranı
    $('#sk-sahne').innerHTML = `<article class="sk-soru sk-acilis">${oyun.kapak || ''}<h2>${esc(oyun.giris || 'Hazırsan başlayalım!')}</h2>
      <p>${sorular.length} görev seni bekliyor. ${oyun.tur === 'degerlendirme' ? 'Her sorunun ilk cevabı kaydedilir.' : 'Yanlış yaparsan bir hakkın daha var; ipucu da alabilirsin.'} Cevapladığın görev kilitlenir, sonra kaldığın yerden devam edersin.</p>
      <div class="sk-turler">${[...new Set(sorular.map(q => q.tur))].map(t => `<span>${TUR_SIMGE[t]}</span>`).join('')}</div>
      <div class="sk-alt"><button class="ana" id="sk-basla">Başla →</button></div></article>`;
    $('#sk-basla').onclick = () => { S.basladi = true; S.idx = -1; sonraki(); };
    balon(oyun.selam || 'Merhaba! Ben Kurt. Görev yolunu birlikte tamamlayalım.');
    yol();
  }

  const CSS = `
.sk-depo fieldset,.sk-tahmin fieldset{border:2px solid #d6cfbf;border-radius:14px;padding:12px;margin:10px 0;min-width:0}
.sk-ayar button,.sk-yuvarla button{background:#fff;border:2px solid #6b6457;border-radius:10px;min-height:44px;padding:8px 12px;font-size:18px;margin:3px;color:#1d2633}
.sk-ayar input,.sk-tahmin input{box-sizing:border-box;max-width:100%;width:180px;font-family:inherit;font-weight:700;font-size:22px;border:2px solid #6b6457;border-radius:10px;padding:10px}
.sk-ayar label,.sk-tahmin label{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:18px}
.sk-ayar-ok{display:flex;flex-wrap:wrap;margin-top:8px}.sk-ayar [aria-pressed="true"],.sk-yuvarla [aria-pressed="true"]{background:#fff0ce;border:3px solid #bd5200}
.sk-bant{display:flex;flex-wrap:wrap;gap:8px;align-items:end;border-bottom:8px solid #30343b;padding:14px 0}
.sk-kasa{display:block;position:relative;overflow:hidden;width:58px;height:58px;border:3px solid #202020;border-radius:3px;background:repeating-linear-gradient(0deg,#f3e5cb 0 14px,#9b8060 15px 17px)}
.sk-kasa>span{position:absolute;bottom:0;left:0;right:0;background:#f6a63a;text-align:center;overflow:hidden;transition:height .6s ease-out;font-size:28px}
.sk-kasa-carpan{align-self:center}.sk-tasma{border:2px solid #b52c24;background:#fff1dc;padding:8px;border-radius:8px}
.sk-bant-sonuc,.sk-kantar{padding:12px;border:2px solid #d6cfbf;border-radius:12px;font-size:20px;font-weight:700}
.sk-kantar{background:#fff4d6}.sk-tahmin legend,.sk-ayar legend{font-weight:700;font-size:18px}
.sk-sade .sk-soru,.sk-sade .sk-durak,.sk-sade .yanlis{animation:none;transition:none}.sk-sade .sk-dykart{transition:none}
.sk-sade button:focus-visible{outline:3px solid #135b9e;outline-offset:3px}
#sk{--sk-zemin:#f6f3ec;--sk-kart:#fff;--sk-yazi:#1d2633;--sk-iyi:#2f9e44;--sk-kotu:#e03131;--sk-uyari:#f59f00;max-width:1100px;margin:0 auto;padding:12px 14px 20px;font-family:"Segoe UI",system-ui,Arial,sans-serif;color:var(--sk-yazi)}
body{background:var(--sk-zemin,#f6f3ec);margin:0}
#sk button{font-family:inherit;cursor:pointer}
.sk-baslik{display:flex;align-items:center;gap:12px;background:var(--sk-ana);color:#fff;border-radius:20px;padding:10px 16px;box-shadow:0 4px 0 color-mix(in srgb,var(--sk-ana) 70%,#000)}
#sk.islem .sk-baslik{margin-top:44px}
.sk-baslik h1{margin:0;font-size:clamp(20px,3vw,30px)}.sk-baslik small{opacity:.85;font-weight:600}.sk-baslik>div:nth-child(2){flex:1}
.sk-maskot-kucuk{width:52px;height:52px;background:#fff;border-radius:50%;padding:3px;flex:none}.sk-maskot-kucuk img{width:100%;height:100%}
.sk-ikon{background:rgba(255,255,255,.2);border:0;border-radius:12px;font-size:22px;padding:6px 10px;color:#fff}
.sk-yolcubuk{margin:14px 0 10px;display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center}
.sk-ilerleme-dis{height:10px;background:#e4dfd3;border-radius:99px;overflow:hidden}#sk-ilerleme{height:100%;background:linear-gradient(90deg,var(--sk-ana),#f59f00);transition:width .5s}
#sk-sayac{font-weight:700;font-size:15px}
#sk-yol{grid-column:1/3;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.sk-bayrak{background:#fff;border:2px dashed #d6cfbf;border-radius:99px;padding:3px 10px;font-size:13px;font-weight:700;color:#6b6457}
.sk-durak{width:42px;height:42px;border-radius:50%;border:3px solid #d6cfbf;background:#fff;font-size:18px;display:grid;place-items:center;transition:transform .2s}
.sk-durak.simdi{border-color:var(--sk-ana);transform:scale(1.15);box-shadow:0 0 0 4px color-mix(in srgb,var(--sk-ana) 25%,transparent)}
.sk-durak.tamam{background:#ffd43b;border-color:#f59f00;color:#7a4a00}.sk-durak.kacti{background:#e9ecef;border-color:#adb5bd;color:#495057}
.sk-soru{background:var(--sk-kart);border-radius:24px;padding:20px 22px;box-shadow:0 6px 0 #e4dfd3,0 10px 30px #0001;position:relative;animation:sk-gir .35s ease-out}
.sk-soru.kutla{box-shadow:0 6px 0 #b2f2bb,0 0 0 4px #8ce99a}.sk-soru.titre,.titre{animation:sk-titre .45s}
.sk-ust{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sk-etiket{background:color-mix(in srgb,var(--sk-ana) 14%,#fff);color:var(--sk-ana);font-weight:800;border-radius:99px;padding:4px 12px;font-size:14px}
.sk-kazanim{font-size:12px;color:#8a8478}
.sk-soru h2{font-size:clamp(20px,2.6vw,27px);margin:12px 0 4px;line-height:1.3;white-space:pre-line}.sk-yonerge{margin:0 0 12px;color:#6b6457;font-size:15px}
.sk-gorsel{display:flex;justify-content:center;margin:8px 0}.sk-gorsel svg,.sk-gorsel img{max-width:100%;max-height:220px}
.sk-alt{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:18px}
.sk-alt button{border:0;border-radius:16px;padding:14px 26px;font-size:19px;font-weight:800;background:var(--sk-ana);color:#fff;box-shadow:0 4px 0 color-mix(in srgb,var(--sk-ana) 65%,#000)}
.sk-alt button:active{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--sk-ana) 65%,#000)}
.sk-alt button:disabled{opacity:.4;cursor:default}.sk-alt button.ikinci{background:#fff4d6;color:#7a4a00;box-shadow:0 4px 0 #f2d27a}.sk-alt button.ana{background:#e8590c;box-shadow:0 4px 0 #a63e06}
.sk-rehber{display:flex;align-items:flex-end;gap:10px;margin-top:14px}.sk-maskot{width:84px;flex:none}.sk-maskot img{width:100%;height:auto}
.sk-balon{flex:1;margin:0 0 14px;background:#fff;border:3px solid #e4dfd3;border-radius:20px 20px 20px 4px;padding:12px 16px;font-size:18px;line-height:1.4;min-height:30px}
.sk-balon.iyi{border-color:#8ce99a;background:#ebfbee}.sk-balon.uyari{border-color:#ffd43b;background:#fff9db}.sk-balon.ipucu{border-color:#74c0fc;background:#e7f5ff}.sk-balon.bilgi{border-color:#d0bfff;background:#f3f0ff}
/* kartlar */
.sk-kart{border:3px solid #d6cfbf;background:#fff;border-radius:14px;padding:10px 16px;font-size:20px;font-weight:700;color:var(--sk-yazi);touch-action:none;user-select:none;box-shadow:0 3px 0 #e4dfd3;transition:transform .15s}
.sk-kart:hover{transform:translateY(-2px)}.sk-kart.secili,.sk-secenek.secili{border-color:var(--sk-ana);background:color-mix(in srgb,var(--sk-ana) 10%,#fff);box-shadow:0 0 0 3px color-mix(in srgb,var(--sk-ana) 30%,transparent)}
.yanlis{border-color:var(--sk-kotu)!important;background:#fff5f5!important;animation:sk-titre .45s}.dogru{border-color:var(--sk-iyi)!important;background:#ebfbee!important}
.sk-golge{opacity:.3}.sk-ucan{position:fixed;z-index:9999;pointer-events:none;transform:rotate(-3deg) scale(1.06);box-shadow:0 12px 24px #0003!important;margin:0}
[data-hedef].sk-uzerinde{outline:4px dashed var(--sk-ana);outline-offset:2px}
.sk-havuz{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:62px;padding:10px;border-radius:16px;background:#faf8f3;border:2px dashed #e4dfd3}
.sk-sepetler{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;margin-top:14px}
.sk-sepet{border:3px solid #d6cfbf;border-radius:20px;background:linear-gradient(#fff,#faf8f3);min-height:150px;padding:8px}
.sk-sepet h4{margin:0 0 8px;text-align:center;font-size:19px;color:var(--sk-ana)}.sk-sepet-ic{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sk-secenekler{display:grid;grid-template-columns:1fr 1fr;gap:12px}.sk-secenekler.uzun{grid-template-columns:1fr}
.sk-secenek{display:flex;align-items:center;gap:12px;text-align:left;border:3px solid #d6cfbf;background:#fff;border-radius:16px;padding:12px 14px;font-size:20px;font-weight:600;box-shadow:0 3px 0 #e4dfd3}
.sk-secenek:disabled{opacity:.5}.sk-harf{width:34px;height:34px;flex:none;border-radius:50%;background:color-mix(in srgb,var(--sk-ana) 14%,#fff);color:var(--sk-ana);display:grid;place-items:center;font-weight:800}
.sk-eslestir{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:16vw}.sk-sutun{display:flex;flex-direction:column;gap:12px;position:relative;z-index:1}
.sk-cizgiler{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sk-sira{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}.sk-sira li{display:flex;align-items:center;gap:12px;cursor:grab}
.sk-no{width:32px;height:32px;border-radius:50%;background:var(--sk-ana);color:#fff;display:grid;place-items:center;flex:none}.sk-t{flex:1;font-weight:600}
.sk-oklar button{border:0;background:#f1ede4;border-radius:8px;font-size:16px;padding:6px 10px;margin-left:4px}
.sk-metin{font-size:23px;line-height:2.3}.sk-bosluk{display:inline-flex;min-width:130px;min-height:48px;vertical-align:middle;border-bottom:4px solid var(--sk-ana);margin:0 4px;justify-content:center;background:#faf8f3;border-radius:10px 10px 0 0}
.sk-bosluk .sk-kart{padding:4px 12px}
.sk-dy{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;perspective:900px}
.sk-dykart{position:relative;min-height:150px;transform-style:preserve-3d;transition:transform .6s}.sk-dykart.cevrildi{transform:rotateY(180deg)}
.sk-dykart>div{position:absolute;inset:0;backface-visibility:hidden;border:3px solid #d6cfbf;border-radius:18px;background:#fff;padding:12px;display:flex;flex-direction:column;justify-content:space-between}
.sk-dykart p{margin:0;font-size:18px;font-weight:600}.sk-dykart .arka{transform:rotateY(180deg);justify-content:center;text-align:center}
.sk-dykart.dogru .arka{background:#ebfbee;border-color:var(--sk-iyi)}.sk-dykart.yanlis .arka{background:#fff5f5;border-color:var(--sk-kotu)}.sk-dykart .arka b{font-size:24px}
.sk-dykart button{border:2px solid #d6cfbf;background:#fff;border-radius:12px;padding:8px 12px;font-size:16px;font-weight:700;margin-right:6px}.sk-dykart button.secili{background:var(--sk-ana);color:#fff;border-color:var(--sk-ana)}
.sk-sahne{display:grid;grid-template-columns:repeat(var(--sutun),1fr);gap:12px}
.sk-nesne{border:3px solid #d6cfbf;background:#fff;border-radius:20px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;font-size:24px}
.sk-nesne .sk-resim svg{width:70px;height:70px}.sk-nesne.isaretli{border-color:var(--sk-ana);background:color-mix(in srgb,var(--sk-ana) 10%,#fff)}
.sk-nesne.isaretli::after{content:"✔";position:absolute;top:-10px;right:-10px;width:30px;height:30px;border-radius:50%;background:var(--sk-ana);color:#fff;display:grid;place-items:center;font-size:16px}
.sk-sd{padding:40px 30px 50px}.sk-sd-cizgi{position:relative;height:6px;background:var(--sk-yazi);border-radius:3px;cursor:pointer}
.sk-sd-cizgi i{position:absolute;top:-6px;width:2px;height:18px;background:var(--sk-yazi);transform:translateX(-1px)}.sk-sd-cizgi i.buyuk{height:26px;top:-10px;width:3px}
.sk-sd-cizgi i span{position:absolute;top:30px;left:50%;transform:translateX(-50%);font-style:normal;font-weight:700;font-size:16px}
.sk-sd-isaret{position:absolute;bottom:10px;width:0;height:0;touch-action:none;cursor:grab;transition:left .1s}
.sk-sd-isaret b{position:absolute;bottom:0;left:50%;transform:translateX(-50%);background:#e8590c;color:#fff;border-radius:12px;padding:6px 12px;font-size:20px;white-space:nowrap}
.sk-sd-isaret b::after{content:"";position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);border:8px solid transparent;border-top-color:#e8590c}
.sk-sd-isaret.dogru b{background:var(--sk-iyi)}
.sk-kisa{display:flex;align-items:center;gap:10px;justify-content:center}.sk-kisa input{font-size:28px;font-weight:700;width:220px;padding:10px 14px;border:3px solid #d6cfbf;border-radius:14px;text-align:center}
.sk-kisa input:focus{outline:none;border-color:var(--sk-ana)}.sk-kisa span{font-size:22px;font-weight:700}
.sk-kareli{display:flex;align-items:flex-start;gap:24px;justify-content:center;flex-wrap:wrap}.sk-kareli .kareli{background-color:#fff}
.sk-kare{position:absolute;width:calc(var(--k) - 10px);height:calc(var(--k) - 10px);margin:6px 0 0 5px;border:3px solid #e8590c;background:#fff8f0;font:700 calc(var(--k)*.6) "Segoe UI",Arial;text-align:center;padding:0;border-radius:6px;color:#1b2430}
.sk-kalan{font-size:22px;font-weight:700;display:flex;align-items:center;gap:10px}.sk-kalan .sk-kare{position:static;width:64px;height:56px;margin:0}
.sk-cozum{margin-top:16px;border-top:3px dashed #e4dfd3;padding-top:12px}.sk-cozum-ust{display:flex;align-items:center;gap:8px}.sk-cozum-ust b{flex:1}
.sk-cozum-ust button{border:0;border-radius:10px;padding:8px 14px;font-size:16px;font-weight:700;background:#f1ede4}.sk-cozum-ust button.ana{background:#e8590c;color:#fff}
.sk-cozum-alan{display:flex;justify-content:center;margin:10px 0}.sk-cozum-metin{font-size:19px;background:#fff9db;border-radius:12px;padding:10px 14px;margin:0}
.sk-acilis,.sk-karne{text-align:center}.sk-turler{font-size:28px;display:flex;gap:10px;justify-content:center}.sk-acilis .sk-alt,.sk-karne .sk-alt{justify-content:center}
.sk-yildizlar{font-size:64px;color:#e4dfd3}.sk-yildizlar .dolu{color:#fab005;display:inline-block;animation:sk-gir .5s}
.sk-ozet{text-align:left;list-style:none;padding:0;columns:2;font-size:15px}.sk-ozet li{margin:4px 0}.sk-ozet .d{color:var(--sk-iyi)}.sk-ozet .y{color:var(--sk-kotu)}.sk-ozet .b{color:#868e96}
.sk-konfeti{position:fixed;width:10px;height:14px;border-radius:2px;z-index:9999;pointer-events:none;animation:sk-konfeti 1s ease-out forwards}
@keyframes sk-konfeti{to{transform:translate(var(--x),calc(var(--y) * -1)) rotate(var(--d));opacity:0}}
@keyframes sk-gir{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes sk-titre{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@media (max-width:700px){.sk-secenekler,.sk-sepetler{grid-template-columns:1fr}.sk-eslestir{gap:28px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.sk-eslestir .sk-kart{padding-left:6px;padding-right:6px;font-size:18px;overflow-wrap:break-word}.sk-maskot{width:60px}.sk-sahne{grid-template-columns:repeat(var(--dar,2),1fr)}.sk-ozet{columns:1}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

  window.SoruKutusu = { baslat, TURLER };
})();
