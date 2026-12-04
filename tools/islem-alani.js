/* İşlem alanı (karalama tahtası) — 2026-12-04, öğrenci şikâyeti "işlem yapacak alan istiyoruz".
 * Tek dosyalı etkinliklere gömülür; ağ bağımlılığı yoktur. Sağ üstte "✏️ İşlem alanı" düğmesi; açılınca geniş ekranda
 * sağda, dar ekranda altta kareli tahta (kalem, silgi, geri al, temizle). Sayfa içeriği tahtanın altında kalmaz.
 * Yazılanlar HİÇBİR yere kaydedilmez/gönderilmez. */
(function () {
  if (window.__islemAlani) return; window.__islemAlani = true;
  const RENK = { siyah: '#1f2a44', mavi: '#1565c0', kirmizi: '#c0392b' };
  let acik = false, arac = 'siyah', cizgiler = [], aktif = null, kutu, cv, ctx, ac, bosluk;
  function stil() {
    const s = document.createElement('style');
    s.textContent =
      '#ia-ac{position:fixed;top:8px;right:8px;z-index:1200;padding:8px 14px;min-height:44px;border-radius:12px;border:2px solid #1565c0;background:#fff;color:#0d3c7a;font:800 15px Arial,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
      '#ia-ac[aria-expanded="true"]{background:#1565c0;color:#fff}' +
      '#ia-kutu{position:fixed;z-index:1150;background:#fff;color:#18212b;box-shadow:0 0 18px rgba(0,0,0,.3);display:flex;flex-direction:column;padding:8px;gap:6px;font:15px Arial,sans-serif}' +
      '#ia-kutu[hidden]{display:none}' +
      '#ia-kutu.sag{top:0;right:0;bottom:0;width:40vw;border-left:3px solid #1565c0;padding-top:60px}' +
      '#ia-kutu.alt{left:0;right:0;bottom:0;height:52vh;border-top:3px solid #1565c0}' +
      '#ia-ust{display:flex;flex-wrap:wrap;gap:6px;align-items:center}' +
      '#ia-ust b{flex:1 1 100%;font-size:15px}' +
      '#ia-ust button{min-height:42px;min-width:42px;border-radius:10px;border:2px solid #d5deec;background:#fff;font:700 14px Arial,sans-serif;padding:2px 10px;cursor:pointer;color:#18212b}' +
      '#ia-ust button[aria-pressed="true"]{border-color:#1565c0;background:#e8f1ff}' +
      '.ia-renk{width:20px;height:20px;border-radius:50%;display:inline-block;vertical-align:middle}' +
      '#ia-tuval{flex:1;width:100%;min-height:0;border-radius:12px;border:2px solid #d5deec;touch-action:none;cursor:crosshair;background-color:#fbfdff;' +
      'background-image:linear-gradient(#e2eaf6 1px,transparent 1px),linear-gradient(90deg,#e2eaf6 1px,transparent 1px);background-size:28px 28px}';
    document.head.appendChild(s);
  }
  function kur() {
    stil();
    ac = document.createElement('button'); ac.type = 'button'; ac.id = 'ia-ac';
    ac.setAttribute('aria-expanded', 'false'); ac.setAttribute('aria-controls', 'ia-kutu'); ac.textContent = '✏️ İşlem alanı';
    kutu = document.createElement('section'); kutu.id = 'ia-kutu'; kutu.hidden = true; kutu.setAttribute('aria-label', 'İşlem alanı');
    kutu.innerHTML = '<div id="ia-ust"><b>✏️ İşlemini buraya yaz (kaydedilmez)</b>' +
      '<button type="button" data-ia="siyah" aria-pressed="true" aria-label="Siyah kalem"><span class="ia-renk" style="background:#1f2a44"></span></button>' +
      '<button type="button" data-ia="mavi" aria-pressed="false" aria-label="Mavi kalem"><span class="ia-renk" style="background:#1565c0"></span></button>' +
      '<button type="button" data-ia="kirmizi" aria-pressed="false" aria-label="Kırmızı kalem"><span class="ia-renk" style="background:#c0392b"></span></button>' +
      '<button type="button" data-ia="silgi" aria-pressed="false">🧽 Silgi</button>' +
      '<button type="button" data-ia="geri" aria-label="Son çizgiyi geri al">↶ Geri al</button>' +
      '<button type="button" data-ia="temizle">🗑️ Temizle</button></div>' +
      '<canvas id="ia-tuval" aria-label="Karalama alanı: parmağınla, kalemle ya da fareyle işlem yapabilirsin"></canvas>';
    bosluk = document.createElement('div'); bosluk.setAttribute('aria-hidden', 'true'); bosluk.style.display = 'none';
    document.body.appendChild(bosluk); document.body.appendChild(kutu); document.body.appendChild(ac);
    cv = kutu.querySelector('canvas'); ctx = cv.getContext('2d');
    ac.onclick = () => goster(!acik);
    kutu.querySelectorAll('[data-ia]').forEach(b => {
      b.onclick = () => {
        const k = b.dataset.ia;
        if (k === 'temizle') { cizgiler = []; yenidenCiz(); return; }
        if (k === 'geri') { cizgiler.pop(); yenidenCiz(); return; }
        arac = k;
        kutu.querySelectorAll('[data-ia="siyah"],[data-ia="mavi"],[data-ia="kirmizi"],[data-ia="silgi"]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      };
    });
    cv.addEventListener('pointerdown', e => {
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { /* eski tarayıcı */ }
      aktif = { renk: RENK[arac] || '#000', silgi: arac === 'silgi', n: [nokta(e)] }; cizgiler.push(aktif); cizgiCiz(aktif);
    });
    cv.addEventListener('pointermove', e => {
      if (!aktif) return; e.preventDefault();
      aktif.n.push(nokta(e)); cizgiCiz({ renk: aktif.renk, silgi: aktif.silgi, n: aktif.n.slice(-2) });
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => cv.addEventListener(t, () => { aktif = null; }));
    window.addEventListener('resize', () => { if (acik) yerlestir(); });
  }
  function yerlestir() {
    const genis = window.innerWidth >= 900;
    kutu.className = genis ? 'sag' : 'alt';
    document.body.style.marginRight = genis ? '40vw' : '';
    bosluk.style.cssText = genis ? 'display:none' : 'display:block;height:52vh';
    boyutla();
  }
  function goster(v) {
    acik = v; kutu.hidden = !v; ac.setAttribute('aria-expanded', String(v));
    ac.textContent = v ? '✖ İşlem alanını kapat' : '✏️ İşlem alanı';
    if (v) yerlestir(); else { document.body.style.marginRight = ''; bosluk.style.display = 'none'; }
  }
  function boyutla() {
    const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    if (!r.width || !r.height) return;
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0); yenidenCiz();
  }
  function nokta(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function cizgiCiz(c) {
    ctx.globalCompositeOperation = c.silgi ? 'destination-out' : 'source-over';
    ctx.strokeStyle = c.renk; ctx.lineWidth = c.silgi ? 26 : 3.5; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(c.n[0][0], c.n[0][1]);
    if (c.n.length === 1) ctx.lineTo(c.n[0][0] + 0.1, c.n[0][1]);
    for (let i = 1; i < c.n.length; i++) ctx.lineTo(c.n[i][0], c.n[i][1]);
    ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
  }
  function yenidenCiz() { ctx.clearRect(0, 0, cv.width, cv.height); cizgiler.forEach(cizgiCiz); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
