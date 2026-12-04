/* Tek dosyalı etkinliklere gömülen cevap defteri. HTML içine kopyalanır; ağ bağımlılığı yoktur.
 * v2 (2026-12-04, öğrenci şikâyetleri): alt şerit ince; cevaptan sonra "Devam/Sonraki" düğmesi görünür alana kaydırılır;
 * etkinlik bitince "Alıştırma olarak tekrar çöz" (adres #alistirma): o turda hiçbir şey portala gitmez, kilit yoktur. */
function createResultBook(activityId, questionIds) {
  const practice = /(^|[#&])alistirma(&|$)/.test(location.hash);
  const inFrame = window.parent !== window, portal = inFrame && !practice;
  const allowed = new Set(questionIds), rows = new Map(), pending = new Map();
  let ready = !portal, restored = () => {}, finishAction = () => {}, panel;
  let finished = false, startedAt = Date.now(), attemptId = newAttempt();
  const clean = value => String(value ?? '').replace(/[<>]/g, '').slice(0, 80);
  function newAttempt() { return 'r1-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 14); }
  function post(message) { if (portal) window.parent.postMessage(message, '*'); }
  function summary() {
    const answers = [...rows.values()];
    const correct = answers.filter(a => a.correct).length;
    return {correct, wrong: questionIds.length - correct, total: questionIds.length,
      answered: answers.length, blank: questionIds.length - answers.length,
      firstTry: answers.filter(a => a.correct && a.firstTry).length};
  }
  /* Cevaptan sonra açılan açıklama "Devam" düğmesini aşağı iterse düğmeyi görünür alana getir. */
  function showNext() {
    const re = /devam|sonraki|sıradaki|ileri|next/;
    const look = () => {
      const bar = panel ? panel.getBoundingClientRect().height : 0;
      const btn = [...document.querySelectorAll('button,a,[role="button"]')].find(b => {
        if (panel && panel.contains(b)) return false;
        if (b.disabled || b.hidden || b.getAttribute('aria-disabled') === 'true') return false;
        const r = b.getBoundingClientRect(), s = getComputedStyle(b);
        return r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && re.test((b.textContent || '').toLocaleLowerCase('tr'));
      });
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      if (r.bottom > window.innerHeight - bar - 8 || r.top < 0) btn.scrollIntoView({block: 'center', behavior: 'smooth'});
    };
    setTimeout(look, 350); setTimeout(look, 1300);
  }
  function startPractice() {
    location.hash = 'alistirma';
    location.reload();
  }
  function refresh() {
    if (!panel) return;
    const status = panel.querySelector('[data-status]');
    if (practice && inFrame) status.textContent = '🔁 Alıştırma turu: cevapların kaydedilmez, öğretmenine giden puanın değişmez.';
    else status.textContent = ready ? rows.size + ' / ' + questionIds.length + ' cevap kaydedildi (değiştirilemez).' : '';
    status.hidden = !status.textContent;
    panel.querySelector('[data-finish]').disabled = !ready || finished;
    panel.querySelector('[data-practice]').hidden = !(portal && ready && (finished || rows.size >= questionIds.length));
    panel.querySelector('details').hidden = !rows.size || practice;
    const list = panel.querySelector('[data-rows]'); list.replaceChildren();
    rows.forEach(a => { const p = document.createElement('p');
      p.textContent = (a.correct ? '✓ ' : '✗ ') + a.questionId + ' · ' + a.answer + ' · Kilitli'; list.append(p); });
    document.body.style.setProperty('padding-bottom', (panel.getBoundingClientRect().height + 16) + 'px', 'important');
  }
  function accept(a) {
    if (!a || !allowed.has(a.questionId) || typeof a.correct !== 'boolean') return false;
    const value = {questionId: a.questionId, correct: a.correct,
      firstTry: a.correct && a.firstTry === true, answer: clean(a.answer)};
    const changed = JSON.stringify(rows.get(a.questionId)) !== JSON.stringify(value);
    rows.set(a.questionId, value); pending.delete(a.questionId); return changed;
  }
  const book = {
    rows, get ready() { return ready; }, get finished() { return finished; }, get practice() { return practice; },
    has: id => rows.has(id), get: id => rows.get(id), summary,
    configure(onRestore, onFinish) { restored = onRestore; finishAction = onFinish; },
    save(questionId, correct, firstTry, answer) {
      if (!ready || finished || !allowed.has(questionId) || rows.has(questionId)) return false;
      const row = {questionId, correct: !!correct, firstTry: !!correct && !!firstTry, answer: clean(answer)};
      rows.set(questionId, row);
      const message = {type: '4d:answer', schemaVersion: 1, activityId, ...row};
      if (portal) { pending.set(questionId, message); post(message); }
      refresh(); showNext(); return true;
    },
    end() {
      if (!ready || finished) return null;
      finished = true;
      const stats = summary();
      post({type: '4d:activity-finished', schemaVersion: 1, activityId, attemptId,
        correct: stats.correct, wrong: stats.wrong, total: stats.total, firstTry: stats.firstTry,
        durationSeconds: Math.max(0, Math.floor((Date.now() - startedAt) / 1000))});
      refresh(); return stats;
    },
    restart() {
      finished = false; startedAt = Date.now(); attemptId = newAttempt();
      if (!portal) rows.clear();
      refresh();
    },
    practiceAgain: startPractice
  };
  window.addEventListener('message', event => {
    const d = event.data;
    if (!portal || event.source !== window.parent || !d || d.activityId !== activityId) return;
    if (d.type === '4d:saved-answers' && Array.isArray(d.answers)) {
      let changed = !ready;
      d.answers.forEach(a => { changed = accept(a) || changed; });
      ready = true; refresh(); if (changed && !finished) restored();
    }
    if (d.type === '4d:answer-ack' && allowed.has(d.questionId)) {
      // Yalnız doğrulanmış kaydı kabul et; boş onay bekleyen iletinin tekrarını durdurmaz.
      if (d.saved && typeof d.saved === 'object' && typeof d.saved.correct === 'boolean') {
        const changed = accept({...d.saved, questionId: d.questionId});
        refresh(); if (changed && !finished) restored();
      }
    }
  });
  const announce = () => post({type: '4d:ready', schemaVersion: 1, activityId});
  setInterval(() => { if (!ready) announce(); pending.forEach(post); }, 5000);
  window.addEventListener('load', () => {
    const style = document.createElement('style');
    style.textContent = '#answer-book{position:fixed;bottom:0;left:0;right:0;z-index:1000;background:#fff;color:#18212b;border-top:2px solid #6379b7;padding:4px 10px;max-height:40vh;overflow:auto;font:14px Arial;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}#answer-book button{padding:6px 12px;min-height:38px;font:700 15px Arial;cursor:pointer;border-radius:8px}#answer-book [data-practice]{background:#fff4d6;border:2px solid #c98a00}#answer-book p{margin:2px 0}#answer-book [data-status]{flex:1 1 220px;margin:0}#answer-book details{flex:1 1 100%}#answer-book summary{cursor:pointer}';
    document.head.append(style);
    panel = document.createElement('section'); panel.id = 'answer-book';
    panel.innerHTML = '<p data-status role="status"></p><button type="button" data-finish>Bitir / karnemi gör</button><button type="button" data-practice hidden>🔁 Alıştırma olarak tekrar çöz</button><details><summary>Kayıtlı cevaplarım</summary><div data-rows></div></details>';
    panel.querySelector('[data-finish]').onclick = () => finishAction();
    panel.querySelector('[data-practice]').onclick = startPractice;
    document.body.append(panel);
    if (window.ResizeObserver) new ResizeObserver(refresh).observe(panel);
    // Kayıtlar arka planda yüklenir; açılışta etkinliği örten bir bekleme ekranı gösterilmez.
    refresh(); announce();
  });
  return book;
}
