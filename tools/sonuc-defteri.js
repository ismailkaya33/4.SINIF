/* Tek dosyalı etkinliklere gömülen cevap defteri. HTML içine kopyalanır; ağ bağımlılığı yoktur. */
function createResultBook(activityId, questionIds) {
  const portal = window.parent !== window;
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
  function refresh() {
    if (!panel) return;
    panel.querySelector('[data-status]').textContent = !ready ? 'Kayıtlı cevapların bekleniyor…' :
      rows.size + ' / ' + questionIds.length + ' cevap kaydedildi. Cevaplar değiştirilemez.';
    panel.querySelector('button').disabled = !ready || finished;
    const list = panel.querySelector('[data-rows]'); list.replaceChildren();
    rows.forEach(a => { const p = document.createElement('p');
      p.textContent = (a.correct ? '✓ ' : '✗ ') + a.questionId + ' · ' + a.answer + ' · Kilitli'; list.append(p); });
    const waiting = document.getElementById('defter-bekleniyor');
    if (waiting) waiting.hidden = ready;
  }
  function accept(a) {
    if (!a || !allowed.has(a.questionId) || typeof a.correct !== 'boolean') return false;
    const value = {questionId: a.questionId, correct: a.correct,
      firstTry: a.correct && a.firstTry === true, answer: clean(a.answer)};
    const changed = JSON.stringify(rows.get(a.questionId)) !== JSON.stringify(value);
    rows.set(a.questionId, value); pending.delete(a.questionId); return changed;
  }
  const book = {
    rows, get ready() { return ready; }, get finished() { return finished; },
    has: id => rows.has(id), get: id => rows.get(id), summary,
    configure(onRestore, onFinish) { restored = onRestore; finishAction = onFinish; },
    save(questionId, correct, firstTry, answer) {
      if (!ready || finished || !allowed.has(questionId) || rows.has(questionId)) return false;
      const row = {questionId, correct: !!correct, firstTry: !!correct && !!firstTry, answer: clean(answer)};
      rows.set(questionId, row);
      const message = {type: '4d:answer', schemaVersion: 1, activityId, ...row};
      if (portal) { pending.set(questionId, message); post(message); }
      refresh(); return true;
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
    }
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
    style.textContent = 'body{padding-bottom:110px!important}#answer-book{position:fixed;bottom:0;left:0;right:0;z-index:1000;background:#fff;color:#18212b;border-top:2px solid #6379b7;padding:8px 14px;max-height:45vh;overflow:auto;font:16px Arial}#answer-book button{padding:12px;font:700 17px Arial;cursor:pointer}#answer-book p{margin:6px 0}#defter-bekleniyor:not([hidden]){position:fixed;inset:0;z-index:2000;background:#fffffff5;display:grid;place-items:center;padding:24px;font:20px Arial;text-align:center}';
    document.head.append(style);
    panel = document.createElement('section'); panel.id = 'answer-book';
    panel.innerHTML = '<p data-status role="status"></p><button type="button">Bitir / karnemi gör</button><details><summary>Kayıtlı cevaplarım</summary><div data-rows></div></details>';
    panel.querySelector('button').onclick = () => finishAction(); document.body.append(panel);
    const waiting = document.createElement('div'); waiting.id = 'defter-bekleniyor';
    waiting.setAttribute('role', 'status'); waiting.textContent = 'Kayıtlı cevapların bekleniyor. Bağlantı gelince devam edebilirsin.';
    document.body.append(waiting); refresh(); announce();
  });
  return book;
}
