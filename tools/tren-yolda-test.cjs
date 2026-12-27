// Tren Yolda (Muzik/trenyolda.html) denemesi: node tools/tren-yolda-test.cjs [html yolu] [görüntü klasörü]
// Dört ekran boyutu (sahte saatle, hızlı) ve gerçek ses ölçümü aynı anda çalışır; "Temiz" ya da "SORUN" yazar.
const os = require('os'), path = require('path'), { pathToFileURL } = require('url');
const { chromium } = require(path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const dosya = path.resolve(process.argv[2] || path.join(__dirname, '../Muzik/trenyolda.html'));
const cikti = process.argv[3];
const yalniz = process.argv[4]; // isteğe bağlı: 1280, 1920, 768, 390 ya da ses
const sorun = [];

async function sayfaAc(tarayici, ad, viewport) {
  const p = await tarayici.newPage({ viewport });
  p.setDefaultTimeout(8000);
  p.on('pageerror', e => sorun.push(`${ad}: ${e.message}`));
  p.on('dialog', d => { sorun.push(`${ad}: pencere açıldı`); d.dismiss(); });
  return p;
}
const dugme = (p, ad) => p.getByRole('button', { name: ad, exact: true });

async function boyut(tarayici, en, boy) {
  const p = await sayfaAc(tarayici, en, { width: en, height: boy });
  await p.clock.install();
  await p.addInitScript(() => { window.AudioContext = window.webkitAudioContext = undefined; });
  await p.goto(pathToFileURL(dosya).href);
  // Uzun beklemeyi kare kare değil tek adımda geçer; başı ve sonu gerçekten çalışır
  const gec = async ms => { await p.clock.runFor(300); await p.clock.fastForward(ms - 500); await p.clock.runFor(200); };
  const durum = () => p.evaluate(() => TrenTest.durum());
  const bak = async ad => {
    const o = await p.evaluate(() => ({
      x: document.documentElement.scrollWidth - innerWidth, y: document.documentElement.scrollHeight - innerHeight,
      kesik: [...document.querySelectorAll('button')].filter(b => b.offsetParent && (b.scrollWidth > b.clientWidth + 2 || b.scrollHeight > b.clientHeight + 3)).map(b => b.textContent),
      kucuk: [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 47.5).map(b => b.textContent)
    }));
    if (o.x > 0) sorun.push(`${en} ${ad}: yana taşma ${o.x}`);
    if (en >= 1280 && o.y > 0) sorun.push(`${en} ${ad}: aşağı taşma ${o.y}`);
    if (o.kesik.length) sorun.push(`${en} ${ad}: sığmayan yazı ${o.kesik}`);
    if (o.kucuk.length) sorun.push(`${en} ${ad}: küçük düğme ${o.kucuk}`);
    if (cikti) await p.screenshot({ path: path.join(cikti, `t-${en}-${ad}.png`) });
  };
  for (let i = 0; i < 5; i++) for (const k of [0, 1, 2]) { await p.evaluate(([a, b]) => TrenTest.git(a, b), [i, k]); await bak(`${i + 1}-${k}`); }
  await p.evaluate(() => TrenTest.git(5)); await bak('sarki');
  await dugme(p, 'Duyduklarımızı işaretleyelim').click(); await bak('sarki-acik');

  // Örnek oynarken: hız istasyonunda ses, gürlük istasyonunda hız değişmemeli
  for (const [i, sabit] of [[0, 'kazanc'], [1, 'hiz']]) {
    await p.evaluate(a => TrenTest.git(a, 0), i);
    await dugme(p, 'İzle ve dinle').click();
    await p.clock.runFor(700);
    const ilk = (await durum())[sabit];
    for (let t = 0; t < 4; t++) {
      await gec(3000);
      if (Math.abs((await durum())[sabit] - ilk) > .001) sorun.push(`${en}: ${i + 1}. istasyonda ${sabit} değişti`);
      if (t === 1) await bak(`${i + 1}-oynarken`);
    }
    await gec(12000);
    if ((await durum()).caliyor) sorun.push(`${en}: ${i + 1}. örnek durmadı`);
  }
  // Kol: müzik kolu izlemeli
  await p.evaluate(() => TrenTest.git(0, 1));
  for (let n = 0; n < 4; n++) await dugme(p, 'Hızlandır').click();
  await p.clock.runFor(1500);
  const ara = (await durum()).hiz;
  if (ara < 100 || ara > 140) sorun.push(`${en}: kol giderek değiştirmiyor (${ara})`);
  await p.clock.runFor(2200);
  if ((await durum()).hiz < 145) sorun.push(`${en}: hız kolu izlenmiyor (${(await durum()).hiz})`);
  await p.evaluate(() => TrenTest.git(1, 1));
  if ((await durum()).caliyor) sorun.push(`${en}: istasyon değişince durmadı`);

  // Aynı gizli örnek, cevap gösterilene kadar değişmemeli
  await p.evaluate(() => TrenTest.git(2, 1));
  const iz = [];
  for (let t = 0; t < 4; t++) { await dugme(p, 'Örneği dinle').click(); await gec(9000); iz.push(JSON.stringify([(await durum()).hiz, (await durum()).kazanc].map(x => x.toFixed(2)))); }
  if (new Set(iz).size > 1) sorun.push(`${en}: gizli örnek kendiliğinden değişti`);
  // Ses kapalıyken dinleme sorusu açılmamalı
  await p.evaluate(() => TrenTest.git(0, 2));
  await dugme(p, 'Ses açık').click(); await p.click('#listen'); await p.clock.runFor(500);
  if ((await durum()).caliyor || !/Ses kapalı/.test(await p.locator('.feedback').textContent())) sorun.push(`${en}: ses kapalı uyarısı yok`);
  await dugme(p, 'Ses kapalı').click();

  // Sorular: önce yanlış (ipucu), sonra yanlış/doğru dönüşümlü; hepsi bitmeli
  for (const [i, n] of [[0, 3], [1, 3], [2, 8], [3, 3]]) {
    await p.evaluate(a => TrenTest.git(a, 2), i);
    for (let g = 0; g < n; g++) {
      const d = await durum();
      if (d.istasyon !== i || d.gorev !== g) { sorun.push(`${en}: ${i + 1}. istasyon ${g + 1}. görev sırası bozuk`); break; }
      await p.click('#listen'); await gec(9000);
      const secenek = p.locator('.panel .grid2 button');
      const kac = await secenek.count();
      await secenek.nth(g % kac).click();
      if (!(await dugme(p, 'Devam').count())) { if (!/Henüz değil/.test(await p.locator('.feedback').textContent())) sorun.push(`${en}: ipucu yok`); await bak(`${i + 1}-ipucu${g + 1}`); await secenek.nth((g + 1) % kac).click(); }
      await bak(`${i + 1}-cozum${g + 1}`);
      await dugme(p, 'Devam').click();
    }
    if ((await durum()).istasyon !== i + 1) sorun.push(`${en}: ${i + 1}. istasyon bitmedi`);
  }
  // Yolculuk: örnek, çalma, sınır uyarısı, geri al
  await p.evaluate(() => TrenTest.git(4, 2));
  await dugme(p, 'Örnek yolculuk').click(); await dugme(p, 'Çal').click();
  await gec(10000); await bak('5-calarken');
  if (!(await durum()).caliyor) sorun.push(`${en}: yolculuk çalmıyor`);
  await gec(33000);
  if ((await durum()).caliyor) sorun.push(`${en}: yolculuk durmadı`);
  await dugme(p, 'Temizle').click();
  await p.getByRole('button', { name: 'Yokuş aşağı' }).first().click();
  for (let c = 0; c < 4; c++) await p.locator(`[data-cell="${c}"]`).click();
  await dugme(p, 'Çal').click(); await gec(16000);
  if (!/zaten çok hızlı/.test(await p.locator('.feedback').textContent())) sorun.push(`${en}: sınır uyarısı yok`);
  await bak('5-uyari');
  await p.close();
}

// Gerçek ses: hoparlöre giden sinyalin ilk ve son bölüm düzeyi (RMS) ve tepe değeri
async function ses(tarayici, tur, ad) {
  const p = await sayfaAc(tarayici, tur, { width: 1280, height: 720 });
  await p.addInitScript(() => {
    const eski = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (hedef, ...x) {
      if (hedef instanceof AudioDestinationNode && !this.olcer) {
        const a = this.olcer = this.context.createAnalyser(); a.fftSize = 8192;
        const v = new Float32Array(8192); window.olcum = [];
        setInterval(() => { a.getFloatTimeDomainData(v); let t = 0, m = 0; for (const s of v) { t += s * s; m = Math.max(m, Math.abs(s)); } window.olcum.push([Math.sqrt(t / 8192), m]); }, 100);
        eski.call(this, a);
      }
      return eski.call(this, hedef, ...x);
    };
  });
  await p.goto(pathToFileURL(dosya).href);
  await p.evaluate(() => TrenTest.git(2, 0));
  await dugme(p, ad).click(); await p.waitForTimeout(7900);
  const o = await p.evaluate(() => window.olcum || []);
  const ort = a => Math.sqrt(a.reduce((t, x) => t + x[0] ** 2, 0) / a.length);
  const bas = ort(o.slice(3, 17)), son = ort(o.slice(-14, -1)), tepe = Math.max(...o.map(x => x[1]));
  console.log(`${ad}: baş ${bas.toFixed(3)}, son ${son.toFixed(3)}, tepe ${tepe.toFixed(2)}`);
  if (!(bas > .003 && son > .003)) sorun.push(`${ad}: ses yok ya da çok zayıf`);
  if (tepe >= 1) sorun.push(`${ad}: ses kırpılıyor`);
  if (tur === 'kuvvetlenme' && son < bas * 2.5) sorun.push(`${ad}: kuvvetlenme duyulmuyor`);
  if (tur === 'hafifleme' && bas < son * 2.5) sorun.push(`${ad}: hafifleme duyulmuyor`);
  await p.close();
}

(async () => {
  const tarayici = await chromium.launch({ channel: 'msedge', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const isler = [[1280, 720], [1920, 1080], [768, 1024], [390, 844]].filter(([a]) => !yalniz || yalniz === String(a)).map(([a, b]) => boyut(tarayici, a, b));
  if (!yalniz || yalniz === 'ses') isler.push(ses(tarayici, 'kuvvetlenme', 'Giderek kuvvetlenme'), ses(tarayici, 'hafifleme', 'Giderek hafifleme'));
  for (const s of await Promise.allSettled(isler)) if (s.status === 'rejected') sorun.push(s.reason.message);
  await tarayici.close();
  console.log(sorun.length ? 'SORUN:\n' + [...new Set(sorun)].join('\n') : 'Temiz');
  process.exitCode = sorun.length ? 1 : 0;
})();
