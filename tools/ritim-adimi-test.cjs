// Ritim Adımı (Muzik/ritimadimi.html) denemesi: node tools/ritim-adimi-test.cjs [html yolu] [görüntü klasörü]
// Bütün istasyonları açar, "Sıra sende" görevlerini rastgele cevaplarla bitirir, taşma ve hata arar.
const os = require('os'), path = require('path'), { pathToFileURL } = require('url');
const { chromium } = require(path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
const dosya = path.resolve(process.argv[2] || path.join(__dirname, '../Muzik/ritimadimi.html'));
const cikti = process.argv[3];

(async () => {
  const tarayici = await chromium.launch({ channel: 'msedge', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const sorun = [];
  try {
    for (const [en, boy] of [[1280, 720], [1920, 1080], [768, 1024], [390, 844]]) {
      const p = await tarayici.newPage({ viewport: { width: en, height: boy } });
      p.setDefaultTimeout(5000);
      p.on('pageerror', e => sorun.push(`${en}: ${e.message}`));
      p.on('dialog', d => { sorun.push(`${en}: pencere açıldı`); d.dismiss(); });
      await p.goto(pathToFileURL(dosya).href);
      const bak = async ad => {
        const o = await p.evaluate(() => ({ x: document.documentElement.scrollWidth - innerWidth, y: document.documentElement.scrollHeight - innerHeight }));
        if (o.x > 0) sorun.push(`${en} ${ad}: yana taşma ${o.x}`);
        if (en >= 1280 && o.y > 0) sorun.push(`${en} ${ad}: aşağı taşma ${o.y}`);
        if (cikti) await p.screenshot({ path: path.join(cikti, `r-${en}-${ad}.png`) });
      };
      for (let i = 0; i < 9; i++) {
        for (const k of [0, 1]) { await p.evaluate(([a, b]) => RitimTest.git(a, b), [i, k]); await bak(`${i + 1}-${k}`); }
        await p.evaluate(a => RitimTest.git(a, 2), i);
        let onceki = -1, bitti = false;
        for (let adim = 0; adim < 400 && !bitti; adim++) {
          const d = await p.evaluate(() => RitimTest.durum());
          if (d.istasyon !== i) { bitti = true; break; }
          if (d.gorev !== onceki) { onceki = d.gorev; await bak(`${i + 1}-2-gorev${d.gorev + 1}`); }
          if (i === 8 && d.gorev === 4) {           // besteci: serbest bölüm
            await p.click('#random');
            await p.getByRole('button', { name: 'Çal', exact: true }).click();
            await p.waitForTimeout(300);
            if (!(await p.evaluate(() => RitimTest.durum().caliyor))) sorun.push(`${en}: besteci çalmıyor`);
            await bak('9-2-besteci-dolu'); bitti = true; break;
          }
          if (await p.$('#next')) { await bak(`${i + 1}-2-sonuc${d.gorev + 1}`); await p.click('#next'); continue; }
          const git = p.getByRole('button', { name: 'Sonraki istasyon', exact: true });
          if (await git.count()) { await git.click(); continue; }
          await p.evaluate(() => {
            const b = [...document.querySelectorAll('#actions button, .visual-buttons button')].filter(x => !x.disabled);
            b[Math.floor(Math.random() * b.length)].click();
          });
        }
        if (!bitti) sorun.push(`${en}: ${i + 1}. istasyon bitirilemedi`);
      }
      await p.evaluate(() => RitimTest.git(9)); await bak('sarkilar');
      // Çalma: 2 sayım + 8 vuruş kendi kendine bitmeli
      await p.evaluate(() => RitimTest.git(7, 1)); await p.click('#start'); await p.waitForTimeout(4200); await bak('8-calarken');
      if (!(await p.evaluate(() => RitimTest.durum().caliyor))) sorun.push(`${en}: tekerleme çalmıyor`);
      await p.waitForTimeout(6500);
      if (await p.evaluate(() => RitimTest.durum().caliyor)) sorun.push(`${en}: tekerleme durmadı`);
      await p.close();
    }
  } catch (e) { sorun.push(e.message); }
  await tarayici.close();
  console.log(sorun.length ? 'SORUN:\n' + [...new Set(sorun)].join('\n') : 'Temiz');
  process.exitCode = sorun.length ? 1 : 0;
})();
