/* 4/D — Sahne dili motoru. Tek dosyalı etkinliğe gömülür (tools/sahne-yap.mjs).
 * İşi: kâğıt çerçeveyi kurmak, canları/ilerleme şeridini/karneyi yönetmek, cevabı cevap defterine yazmak.
 * Sahnenin içini (çizim + hareket) görev dosyası yazar: Sahne.baslat({ gorevler:[{ kur(s){...} }] }).
 * Sonuç kuralı burada sağlanır: her görev 4d:answer ile kaydedilir, sonda tek 4d:activity-finished gider. */
(function (global) {
  'use strict';

  /* ---------- ortak çizim yardımcıları ---------- */
  const Ciz = {
    KAHVE: '#3a3226', TEN: '#f6d7b0', BEYAZ: '#fffdf6', KAGIT: '#fbf6ea',
    AHSAP: '#e9d3ae', YESIL: '#1f6b3a', KIRMIZI: '#c25b4a',

    /* Durağan çizim: kalem titremesi uygulanır. Hareket eden parçalarda KULLANMA (her karede yeniden hesaplanır). */
    kalem(icerik, ekBoyama) {
      return `<g filter="url(#kalem)" fill="none" stroke="${Ciz.KAHVE}" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round" ${ekBoyama || ''}>${icerik}</g>`;
    },
    /* Hareket eden çizim: filtresiz, akıcı. */
    hareketli(icerik, ekBoyama) {
      return `<g fill="none" stroke="${Ciz.KAHVE}" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round" ${ekBoyama || ''}>${icerik}</g>`;
    },
    /* Yere düşen yumuşak gölge — nesnenin boşlukta asılı durmamasını sağlar. */
    golge(cx, cy, rx, ry) {
      return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry || Math.max(6, rx / 6)}"
        fill="#3a3226" opacity=".15" filter="url(#yumusakGolge)"/>`;
    },
    /* Elle çizilmiş etiket kartı. */
    kart(x, y, en, boy, dolgu) {
      return `<path d="M${x} ${y} h${en} q8 0 8 8 v${boy - 16} q0 8 -8 8 H${x} q-8 0 -8 -8 v-${boy - 16} q0 -8 8 -8z"
        fill="${dolgu || Ciz.BEYAZ}" stroke-width="3.6"/>`;
    },
    yazi(x, y, metin, boyut, renk, hiza) {
      return `<text x="${x}" y="${y}" font-family="Comic Sans MS,Segoe Print,cursive"
        font-size="${boyut || 18}" fill="${renk || '#6b5f4a'}" text-anchor="${hiza || 'middle'}" stroke="none">${metin}</text>`;
    },
    /* Her sahne SVG'sinin başına konan tanımlar. */
    tanimlar() {
      return `<defs>
        <filter id="kalem" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="g"/>
          <feDisplacementMap in="SourceGraphic" in2="g" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="yumusakGolge" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>
        <radialGradient id="ahsapRenk" cx="35%" cy="30%">
          <stop offset="0" stop-color="#f0c285"/><stop offset="1" stop-color="#cf9048"/></radialGradient>
        <linearGradient id="yaprakRenk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9ec77f"/><stop offset="1" stop-color="#6d9e55"/></linearGradient>
        <linearGradient id="catiRenk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3c46b"/><stop offset="1" stop-color="#dfa23f"/></linearGradient>
        <radialGradient id="suRenk" cx="35%" cy="28%">
          <stop offset="0" stop-color="#cdeaf6"/><stop offset="1" stop-color="#6fb3d2"/></radialGradient>
        <linearGradient id="alevRenk" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#f2c14e"/><stop offset="1" stop-color="#d8572a"/></linearGradient>
      </defs>`;
    }
  };

  /* ---------- çerçeve ---------- */
  let A, defter, gorevler, sira = 0, can = 3, ilkDeneme = true, kilit = false, bitti = false, anlatildi = false;
  let eKagit, eCan, eSerit, eNo, eAd, eSoru, eAlan, eDugme, eSonuc, eKarne;

  function seritCiz(oran) {
    const d = Math.max(0, Math.min(1, oran));
    let s = `<svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">`;
    s += `<rect x="2" y="3" width="296" height="20" rx="10" fill="#fffdf6" stroke="${Ciz.KAHVE}" stroke-width="2.5"/>`;
    s += `<clipPath id="seritKes"><rect x="4" y="5" width="${292 * d}" height="16" rx="8"/></clipPath>`;
    s += `<g clip-path="url(#seritKes)"><rect x="4" y="5" width="292" height="16" fill="#ffd98a"/>`;
    for (let i = -2; i < 34; i++) s += `<path d="M${i * 10} 23 L${i * 10 + 12} 3" stroke="#e0a86a" stroke-width="4"/>`;
    s += `</g></svg>`;
    eSerit.innerHTML = s;
  }
  function canCiz() { eCan.textContent = '❤️'.repeat(can) + '🤍'.repeat(Math.max(0, 3 - can)); }

  function konfeti() {
    const renk = ['#e0a86a', '#ffd98a', '#1f6b3a', '#c25b4a', '#3a3226'];
    for (let i = 0; i < 70; i++) {
      const d = document.createElement('div');
      d.className = 'konfeti';
      d.style.background = renk[i % renk.length];
      d.style.left = (30 + Math.random() * 40) + '%';
      d.style.top = '40%';
      eKagit.append(d);
      const dx = (Math.random() - .5) * 760, dy = 180 + Math.random() * 280, dr = Math.random() * 900;
      d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 },
                 { transform: `translate(${dx}px,${dy}px) rotate(${dr}deg)`, opacity: 0 }],
                { duration: 1400 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => d.remove();
    }
  }

  /* ---------- görev bağlamı: sahne yazarının kullandığı API ---------- */
  function baglam(gorev) {
    let svg = null;
    const s = {
      gorev,
      /* Sahneyi çiz. icerik: SVG parçaları (Ciz.kalem / Ciz.hareketli ile sarılmış). */
      ciz(icerik, en, boy) {
        eAlan.innerHTML = `<svg viewBox="0 0 ${en || 700} ${boy || 280}" width="${en || 700}" height="${boy || 280}"
          role="img" aria-label="${(gorev.resimAciklama || gorev.soru || '').replace(/"/g, '')}">
          ${Ciz.tanimlar()}${icerik}</svg>`;
        svg = eAlan.querySelector('svg');
        return svg;
      },
      el(secici) { return svg ? svg.querySelector(secici) : null; },
      eller(secici) { return svg ? [...svg.querySelectorAll(secici)] : []; },

      /* Oyun düğmeleri (Paylaştır, Isıt…). */
      dugmeler(liste) {
        eDugme.innerHTML = '';
        liste.forEach(d => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'dg' + (d.ikincil ? ' ikinci' : '');
          b.textContent = d.yazi;
          b.onclick = () => d.tik(s, b);
          eDugme.append(b);
        });
      },
      /* Cevap şıkları. o.tik(s, dugme) verilirse önce o çalışır (sahne hareketi),
       * cevap ancak hareket bitince kaydedilir — çocuk sonucu gözüyle görür. */
      secenekler(liste) {
        const k = document.createElement('div');
        k.className = 'secenekler';
        let mesgul = false;
        liste.forEach(o => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'sec'; b.textContent = o.yazi;
          b.onclick = async () => {
            if (kilit || mesgul) return;
            mesgul = true; anlatildi = false;
            try { if (o.tik) await o.tik(s, b); } finally { mesgul = false; }
            if (kilit) return;
            if (o.dogru) { b.classList.add('dogru'); s.cevapla(true, o.yazi); }
            else {
              b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
              s.cevapla(false, o.yazi);
            }
          };
          k.append(b);
        });
        eDugme.append(k);
      },
      anlat(metin, hataMi) {
        anlatildi = true;
        eSonuc.textContent = metin;
        eSonuc.classList.toggle('hata', !!hataMi);
        eSonuc.classList.add('gor');
      },
      kutla: konfeti,
      bekle(ms) { return new Promise(r => setTimeout(r, ms)); },

      /* Cevabı bildir. Doğruda görev kilitlenir ve "Devam" çıkar; yanlışta bir can gider. */
      cevapla(dogruMu, yanit) {
        if (kilit) return;
        if (!dogruMu) {
          can = Math.max(0, can - 1); canCiz(); ilkDeneme = false;
          if (A.tur === 'degerlendirme' || can === 0) { kaydet(gorev, false, yanit); return; }
          /* Sahne zaten "neden olmadı"yı gösterdiyse onun sözünü kesme. */
          if (!anlatildi) s.anlat('Olmadı, bir daha dene.', true);
          anlatildi = false;
          return;
        }
        kaydet(gorev, true, yanit);
      }
    };
    return s;
  }

  function kaydet(gorev, dogruMu, yanit) {
    kilit = true;
    yazdir(gorev.id, dogruMu, dogruMu && ilkDeneme, String(yanit ?? ''));
    seritCiz((sira + 1) / gorevler.length);
    if (dogruMu && sira === gorevler.length - 1) konfeti();
    devamDugmesi();
  }

  /* Portal kayıtları henüz yüklenmediyse defter cevabı almaz; kaybolmasın diye yüklenene kadar denenir. */
  function yazdir(id, dogruMu, ilk, yanit) {
    if (defter.save(id, dogruMu, ilk, yanit)) return;
    if (defter.has(id) || defter.finished) return;
    setTimeout(() => yazdir(id, dogruMu, ilk, yanit), 600);
  }

  function devamDugmesi() {
    const sonMu = sira >= gorevler.length - 1;
    eDugme.innerHTML = '';
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dg';
    b.textContent = sonMu ? 'Bitir / karnemi gör' : 'Devam';
    b.onclick = () => { if (sonMu) karne(); else { sira++; gorevKur(); } };
    eDugme.append(b);
  }

  function gorevKur() {
    const g = gorevler[sira];
    /* Canlar her görevde yenilenir: yoksa erken hata yapan öğrenci kalan görevlerde
       ikinci şansını kaybeder ve öğretmen raporu haksız biçimde düşük çıkar. */
    kilit = false; ilkDeneme = true; anlatildi = false; can = 3; canCiz();
    eNo.textContent = (sira + 1) + '. görev / ' + gorevler.length;
    eSoru.textContent = g.soru || '';
    eSonuc.textContent = ''; eSonuc.classList.remove('gor', 'hata');
    eDugme.innerHTML = ''; eAlan.innerHTML = '';
    seritCiz(sira / gorevler.length);
    if (eKarne) { eKarne.remove(); eKarne = null; }
    g.kur(baglam(g));
    /* Daha önce kaydedilmiş cevap varsa görev kilitli açılır (portal kaydı değiştirilemez). */
    if (defter.has(g.id)) {
      kilit = true;
      const r = defter.get(g.id);
      eSonuc.textContent = (r.correct ? '✓ Bu görevi daha önce doğru yapmıştın.' : '✗ Bu görevin cevabı kayıtlı.');
      eSonuc.classList.add('gor'); eSonuc.classList.toggle('hata', !r.correct);
      devamDugmesi();
    }
  }

  function karne() {
    const o = defter.end() || defter.summary();
    bitti = true;
    eAlan.innerHTML = ''; eDugme.innerHTML = ''; eSoru.textContent = '';
    eNo.textContent = 'bitti';
    seritCiz(1);
    if (eKarne) eKarne.remove();
    eKarne = document.createElement('section');
    eKarne.className = 'karne';
    eKarne.innerHTML = `<h2>Karnen</h2>
      <p>Doğru: <b>${o.correct}</b> / ${o.total}</p>
      <p>İlk denemede doğru: <b>${o.firstTry}</b></p>
      <p>Boş kalan: <b>${o.blank}</b></p>
      <p>${o.correct === o.total ? 'Hepsini bildin, helal olsun!' : 'Yanlışlara bir daha bak, tekrar deneyebilirsin.'}</p>`;
    eKarne.setAttribute('role', 'status');
    document.querySelector('.ic').append(eKarne);
    eKarne.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function cerceveKur() {
    /* body'yi silmiyoruz: cevap defteri alt şeridini kendi ekliyor. */
    const kap = document.createElement('div');
    kap.innerHTML = `<div class="kagit"><div class="ic">
      <div class="ust">
        <span class="canlar"></span>
        <span class="serit"></span>
        <span class="soru-no"></span>
      </div>
      <h1 class="ad"></h1>
      <p class="alt-bilgi"></p>
      <p class="soru"></p>
      <div class="alan"></div>
      <div class="dugmeler"></div>
      <p class="sonuc" role="status" aria-live="polite"></p>
    </div></div>`;
    document.body.prepend(kap.firstElementChild);
    eKagit = document.querySelector('.kagit');
    eCan = document.querySelector('.canlar');
    eSerit = document.querySelector('.serit');
    eNo = document.querySelector('.soru-no');
    eAd = document.querySelector('.ad');
    eSoru = document.querySelector('.soru');
    eAlan = document.querySelector('.alan');
    eDugme = document.querySelector('.dugmeler');
    eSonuc = document.querySelector('.sonuc');
    eAd.textContent = A.ad;
    document.querySelector('.alt-bilgi').textContent = A.giris || '';
  }

  const Sahne = {
    Ciz,
    baslat(ayar) {
      A = ayar;
      gorevler = ayar.gorevler || [];
      if (!A.id || !gorevler.length) throw new Error('Sahne: id ve gorevler gerekli.');
      defter = createResultBook(A.id, gorevler.map(g => g.id));
      defter.configure(
        () => { if (!bitti) gorevKur(); },          // portaldan eski cevaplar geldi
        () => karne()                                // alt şeritteki "Bitir / karnemi gör"
      );
      document.addEventListener('DOMContentLoaded', () => {
        cerceveKur(); canCiz(); gorevKur();
      });
    }
  };

  global.Sahne = Sahne;
  global.Ciz = Ciz;
})(window);
