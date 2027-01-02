// NODE_PATH=%APPDATA%\npm\node_modules
// node tools/fen-simulasyon-tarifi.mjs
// node tools/fen-simulasyon-tarifi.mjs --portal  (mevcut portal koşucusuyla da doğrula)
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://ismailkaya33.github.io/4.SINIF/';
const activities = [
  {file: 'maddehalleri', id: 'fen-madde-halleri-3d', prefix: 'hal'},
  {file: 'maddeozellikleri', id: 'fen-madde-ozellikleri-3d', prefix: 'ozl'},
  {file: 'karisimayirma', id: 'fen-karisim-ayirma-3d', prefix: 'ayr'},
].map(a => ({...a, path: 'Baski/Fen Bilimleri/Portal/' + a.file + '3d.html'}));
const answer = frame => frame.locator('#quizChoices button');
const finish = frame => frame.locator('[data-finish]');
const question = frame => frame.evaluate(() => {
  const number = Number(document.querySelector('#quizProg').textContent.match(/\d+/)?.[0]);
  const {rid, answer} = window.SIM_CONTENT.QUIZ[number - 1];
  return {rid, answer};
});
const pick = (frame, id) => answer(frame).filter({visible: true}).and(frame.locator(`[data-choice="${id}"]`));
const press = (frame, selector) => frame.locator(selector).first().evaluate(button => button.click());
const read = (frame, selector) => frame.locator(selector).textContent();

async function start(frame) {
  if (await frame.locator('#welcomeStart').isVisible()) await press(frame, '#welcomeStart');
  await press(frame, '#modeQuiz');
  await answer(frame).first().waitFor();
  await frame.waitForFunction(() => !document.querySelector('#answer-book [data-finish]')?.disabled);
}

async function correct(frame) {
  const q = await question(frame);
  const button = pick(frame, q.answer);
  const text = await button.textContent();
  await button.evaluate(button => button.click());
  assert.equal(await button.isDisabled(), true);
  assert.equal(await frame.locator('#quizFeedback').isVisible(), true);
  return {...q, text};
}

export default Object.fromEntries(activities.map(({path, id}) => [path, {
  soruSayisi: 10,
  baslat: start,
  async cevapla(frame, n) {
    const page = frame.page();
    const before = frame.parentFrame() ? await page.evaluate(id => Object.keys(window.__defter[id] || {}).length, id) : null;
    for (let i = 0; i < n; i++) {
      await correct(frame);
      if (i + 1 < n) await press(frame, '#quizNext');
    }
    if (before !== null) {
      await page.waitForFunction(({id, total}) => Object.keys(window.__defter[id] || {}).length === total,
        {id, total: before + n}, {timeout: 7000});
    }
    return n;
  },
  kilitliSayisi: frame => frame.locator('#answer-book [data-rows] p').count(),
}]));

function runPortalHarness() {
  const branch = 'origin/hazirlik/kazanim-takibi-20261101';
  const original = execFileSync('git', ['show', branch + ':portal/appsscript/OgrenciGiris_Guncel.html'],
    {cwd: root, encoding: 'utf8', maxBuffer: 8 << 20});
  const paths = Object.fromEntries(activities.map(a => [a.path, a.id]));
  const urls = Object.fromEntries(activities.map(a => [a.id, origin + encodeURI(a.path)]));
  const catalog = original
    .replace('const resultTrackByPath=Object.freeze({', 'const resultTrackByPath=Object.freeze({...' + JSON.stringify(paths) + ',')
    .replace('const takipliOyunlar=Object.freeze({', 'const takipliOyunlar=Object.freeze({...' + JSON.stringify(urls) + ',');
  assert.ok(catalog.includes(JSON.stringify(urls)), 'Portal URL listesi bulunamadı');
  const links = Object.values(urls).map(url => `<li><a href="${url}">Fen simülasyonu</a></li>`).join('');
  const html = catalog.replace(/(<ul[^>]*class="courseLinks"[^>]*>)/, '$1' + links);
  assert.ok(html.includes(links), 'Portal ders listesi bulunamadı');
  const temp = mkdtempSync(join(tmpdir(), 'fen-portal-'));
  try {
    const file = join(temp, 'portal.html');
    writeFileSync(file, html);
    execFileSync(process.execPath, ['tools/cevap-defteri-testi.mjs', '--tarif', 'tools/fen-simulasyon-tarifi.mjs', '--dosya', file],
      {cwd: root, stdio: 'inherit'});
  } finally {
    rmSync(temp, {recursive: true});
  }
}

// Minimal portal that acknowledges answers and retains the first row across iframe navigations.
const portal = `<!doctype html><meta charset="utf-8">
<style>body{margin:0}iframe{width:100vw;height:100vh;border:0;display:block}</style>
<iframe title="Fen simülasyonu"></iframe><script>
const rows = new Map(), answers = [], finishes = [];
const frame = document.querySelector('iframe');
window.addEventListener('message', ({source, origin, data}) => {
  if (source !== frame.contentWindow || origin !== 'https://ismailkaya33.github.io') return;
  const reply = (type, payload) => source.postMessage({type, activityId: data.activityId, ...payload}, origin);
  if (data.type === '4d:ready') reply('4d:saved-answers', {answers: [...rows.values()]});
  if (data.type === '4d:answer') {
    answers.push(data);
    if (!rows.has(data.questionId)) rows.set(data.questionId, data);
    reply('4d:answer-ack', {questionId: data.questionId, saved: rows.get(data.questionId)});
  }
  if (data.type === '4d:activity-finished') finishes.push(data);
});
</script>`;

async function wrong(frame) {
  const {answer: right} = await question(frame);
  const id = await frame.locator(`#quizChoices button:not(:disabled):not([data-choice="${right}"])`).first().getAttribute('data-choice');
  const button = pick(frame, id);
  const text = await button.textContent();
  await button.evaluate(button => button.click());
  assert.ok(await button.isDisabled());
  return text;
}

async function layout(page) {
  for (const [width, height] of [[390, 844], [844, 390], [1366, 768], [1920, 1080]]) {
    await page.setViewportSize({width, height});
    const covered = await page.evaluate(() => {
      const bar = document.querySelector('#answer-book');
      const top = bar.getBoundingClientRect().top;
      const oldScroll = scrollY;
      const side = document.querySelector('#sidePanel');
      const oldSide = side.scrollTop;
      const nodes = [...document.querySelectorAll('#trayBar button, #stationCtrlCard button, #stationCamBar button, #orbitControls button, #quizChoices button, #quizNext')]
        .filter(el => el.checkVisibility());
      const blocked = nodes.filter(el => {
        el.scrollIntoView({block: 'center', inline: 'nearest'});
        const r = el.getBoundingClientRect();
        return r.top < -1 || r.bottom > top + 1;
      }).map(el => el.id || el.textContent);
      window.scrollTo(0, oldScroll);
      side.scrollTop = oldSide;
      return blocked;
    });
    assert.deepEqual(covered, [], `${width}×${height}: şeridin üstünde erişilemeyen öğeler`);
  }
}

async function checkActivity(browser, a) {
  const page = await browser.newPage({viewport: {width: 1366, height: 768}, locale: 'en-US'});
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // Use the same low-quality scene controls available to students.
  await page.addInitScript(() => {
    for (const key of ['haller', 'madde', 'ayirma']) {
      localStorage.setItem(key + '_sim_lang', 'en');
      localStorage.setItem(key + '_sim_quality', 'low');
    }
    localStorage.setItem('ayirma_sim_sound', '0');
  });
  const html = readFileSync(join(root, a.path), 'utf8').replace(/(  <script>\(function \(\) \{)(?![\s\S]*  <script>\(function \(\) \{)/, `<script>
    const initSceneForTest = SIM_SCENE.init;
    SIM_SCENE.init = function (viewport, options) {
      window.testSceneInput = options;
      return initSceneForTest.call(this, viewport, options);
    };
  </script>$1`);
  const url = origin + encodeURI(a.path);
  await page.route('**/*', route => {
    const address = route.request().url();
    if (address === 'https://portal.test/') return route.fulfill({contentType: 'text/html', body: portal});
    if (address.split('?')[0] === url) return route.fulfill({contentType: 'text/html; charset=utf-8', body: html});
    return route.fulfill({status: 204});
  });
  try {
    await page.goto('https://portal.test/');
    async function open(version) {
      await page.locator('iframe').evaluate((element, src) => { element.src = src; }, url + '?v=' + version);
      const frame = page.frames().find(f => f.parentFrame());
      await frame.waitForURL(address => address.href === url + '?v=' + version);
      await start(frame);
      return frame;
    }
    const waitAnswers = n => page.waitForFunction(count => answers.length === count, n);
    let frame = await open(1);
    assert.equal(await frame.locator('html').getAttribute('lang'), 'tr');
    assert.equal(await frame.locator('#langBtn').isVisible(), false);
    assert.equal(await frame.locator('#quizSub').isVisible(), false);
    await press(frame, '#trayBar button');
    await frame.evaluate(prefix => {
      const input = window.testSceneInput;
      if (prefix === 'hal') input.onDropObject('kum', 'pour', 'erlenmeyer');
      if (prefix === 'ozl') {
        input.onPickObject('tahta');
        input.onDropObject('tahta', 'water');
      }
      if (prefix === 'ayr') {
        input.onPickStation('sieve');
        input.onDropMixtureAtStation('kum_cakil', 'sieve');
      }
    }, a.prefix);
    assert.equal(await page.evaluate(() => answers.length), 0, 'Tepsi veya deney eylemi cevap oldu');
    assert.equal(await read(frame, '#quizScore'), 'Puan: 0/10');
    const first = await correct(frame);
    if (a.prefix !== 'ayr') {
      const explanation = await read(frame, '#quizFeedback');
      assert.ok(await frame.locator('#quizDemo').isVisible());
      await press(frame, '#quizDemo');
      assert.equal(await read(frame, '#quizFeedback'), explanation);
    }
    await press(frame, '#quizNext');
    await wrong(frame);
    assert.match(await read(frame, '#quizFeedback'), /Henüz değil/);
    assert.match(await read(frame, '#quizSub'), /İpucu/);
    assert.equal(await frame.locator('#quizNext').isVisible(), false);
    assert.equal(await frame.locator('#quizDemo').isVisible(), false);
    await waitAnswers(1);
    const second = await correct(frame);
    await waitAnswers(2);

    frame = await open(2);
    assert.equal(await frame.locator('#answer-book [data-rows] p').count(), 2);
    assert.equal((await question(frame)).rid, a.prefix + '-q03');
    assert.equal(await read(frame, '#quizScore'), 'Puan: 2/10');
    await wrong(frame);
    const secondWrong = await wrong(frame);
    assert.match(await read(frame, '#quizFeedback'), /Doğru cevap/);
    assert.equal(await frame.locator('#quizChoices button.correct').count(), 1);
    await waitAnswers(3);
    const rows = await page.evaluate(() => answers);
    assert.deepEqual(rows.map(r => [r.activityId, r.questionId, r.correct, r.firstTry]), [
      [a.id, first.rid, true, true], [a.id, second.rid, true, false], [a.id, a.prefix + '-q03', false, false],
    ]);
    for (const [row, label] of rows.map((r, i) => [r, [first.text, second.text, secondWrong][i]])) {
      assert.ok(label.endsWith(row.answer) && row.answer.length, 'Türkçe şık metni kaydedilmedi');
    }
    await press(frame, '#quizNext');
    await wrong(frame);
    await press(frame, '[data-finish]');
    await press(frame, '[data-finish]');
    await page.waitForFunction(() => finishes.length === 1);
    assert.deepEqual(await page.evaluate(() => finishes.map(({correct, wrong, total, firstTry}) => [correct, wrong, total, firstTry])), [[2, 8, 10, 1]]);
    assert.equal(await page.evaluate(() => answers.length), 3);
    assert.match(await read(frame, '#quizSub'), /Doğru: 2 · Yanlış: 1 · Boş: 7/);
    assert.equal(await frame.locator('#quizRestart').isVisible(), false);
    await press(frame, '[data-practice]');
    await frame.waitForURL(/#alistirma$/);
    await start(frame);
    await correct(frame);
    assert.equal(await page.evaluate(() => answers.length), 3);

    await page.goto(url);
    frame = page.mainFrame();
    await press(frame, '#welcomeStart');
    await layout(page);
    await press(frame, '#modeTour');
    assert.ok(await finish(frame).isVisible());
    if (a.prefix === 'ayr') await press(frame, '#panelToggleBtn');
    if (a.prefix === 'hal') await press(frame, '#modeExplore');
    await press(frame, '[data-finish]');
    assert.match(await read(frame, '#quizSub'), /Doğru: 0 · Yanlış: 0 · Boş: 10/);
    await press(frame, '#quizRestart');
    await correct(frame);
    await layout(page);
    assert.deepEqual(errors, []);
    console.log('✓ ' + a.file + ' · kilit, iki deneme, bitirme, alıştırma, kodsuz açılış, 4 ekran boyutu');
  } finally {
    await page.close();
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  if (process.argv.includes('--portal')) runPortalHarness();
  else {
    const {chromium} = createRequire(import.meta.url)('playwright');
    const browser = await chromium.launch(process.platform === 'win32' ? {channel: 'msedge'} : {});
    try {
      for (const activity of activities) await checkActivity(browser, activity);
    } finally {
      await browser.close();
    }
  }
}
