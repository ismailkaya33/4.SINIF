import {mkdir, readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {parseArgs} from 'node:util';
import {cerceve, DERS_KISALTMALARI, GENISLIK, YUKSEKLIK} from './etkinlik-gorsel/cerceve.mjs';
import sahneler, {kenarBoslukluSahneler} from './etkinlik-gorsel/sahneler.mjs';

const KOK = join(import.meta.dirname, '..');

async function yap() {
  const {values: {liste, yalniz}} = parseArgs({options: {
    liste: {type: 'boolean'}, yalniz: {type: 'string'}
  }});
  if (liste && yalniz !== undefined) throw new Error('--liste ve --yalniz birlikte kullanılamaz.');

  const {icerikler} = JSON.parse(await readFile(join(KOK, 'icerik-katalogu.json'), 'utf8'));
  const katalog = new Map(icerikler.map(icerik => [icerik.yol.replace(/\.html$/i, ''), icerik]));
  const eksikler = [...katalog].filter(([yol]) => !Object.hasOwn(sahneler, yol));
  const secilen = yalniz?.replace(/\.html$/i, '');
  if (secilen !== undefined && !katalog.has(secilen)) throw new Error(`Katalogda etkinlik yok: ${yalniz}`);
  if (secilen !== undefined && !Object.hasOwn(sahneler, secilen)) throw new Error(`Sahne yok: ${secilen}`);

  let yazilan = 0;
  if (liste) {
    for (const [, {yol, ad}] of eksikler) console.log(`${yol}\t${ad}`);
  } else {
    const girdiler = secilen === undefined ? Object.entries(sahneler) : [[secilen, sahneler[secilen]]];
    for (const [yol] of girdiler) {
      if (!katalog.has(yol) || !Object.hasOwn(DERS_KISALTMALARI, yol.split('/')[0])) {
        throw new Error(`Geçersiz sahne yolu: ${yol}`);
      }
    }

    let chromium;
    try { ({chromium} = createRequire(import.meta.url)('playwright')); }
    catch (hata) {
      if (hata.code !== 'MODULE_NOT_FOUND') throw hata;
      throw new Error('Playwright bulunamadı. NODE_PATH değişkenine küresel npm modül klasörünü ekleyin.');
    }

    const tarayici = await chromium.launch(process.platform === 'win32' ? {channel: 'msedge'} : {});
    try {
      const sayfa = await tarayici.newPage({viewport: {width: GENISLIK, height: YUKSEKLIK}, deviceScaleFactor: 1});
      for (const [yol, sahne] of girdiler) {
        const ders = DERS_KISALTMALARI[yol.split('/')[0]];
        const png = join(KOK, 'gorseller', 'etkinlik', `${yol}.png`);
        await mkdir(dirname(png), {recursive: true});
        const svg = cerceve(ders, sahne, kenarBoslukluSahneler.has(yol));
        await sayfa.setContent(`<!doctype html><meta charset="utf-8"><body style="margin:0;overflow:hidden">${svg}`);
        await sayfa.screenshot({path: png});
        yazilan++;
      }
    } finally {
      await tarayici.close();
    }
  }
  console.log(`${yazilan} resim yazıldı, ${eksikler.length} etkinliğin sahnesi eksik`);
}

try { await yap(); }
catch (hata) {
  console.error(hata.message);
  process.exitCode = 1;
}
