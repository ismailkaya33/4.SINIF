import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { PORTAL_SITE, paketAdresi } from './paket-adresi.mjs';
import { paketleriUret } from './paket-uret.mjs';

const ILK = new Date('2026-12-05T21:01:00.000Z');
const SONRA = new Date('2026-12-06T21:01:00.000Z');
const MAT_PATH = 'Matematik/örüntüler.html';
const FEN_PATH = 'Fen/madenler.html';
const MAT_OUT = 'paket/Matematik/örüntüler.json';
const FEN_OUT = 'paket/Fen/madenler.json';
const MAT_HTML = '<p>M.4.1.1.4 M.4.1.1.2 M.4.1.1.4 F.4.2.1.1 ör. "M.4.9.9.9"</p>';

function kur(t) {
  const kok = fs.mkdtempSync(join(tmpdir(), '4d-paket-testi-'));
  t.after(() => {
    const resolved = fs.realpathSync(kok);
    assert.equal(dirname(resolved), fs.realpathSync(tmpdir()));
    assert.match(basename(resolved), /^4d-paket-testi-[\w-]+$/);
    fs.rmSync(resolved, { recursive: true });
  });
  function yaz(yol, veri) {
    const dosya = join(kok, yol);
    fs.mkdirSync(join(dosya, '..'), { recursive: true });
    fs.writeFileSync(dosya, typeof veri === 'string' ? veri : JSON.stringify(veri), 'utf8');
  }
  const icerikler = [
    { yol: MAT_PATH, ad: 'Örüntüler', ders: 'Matematik', unite: 'Doğal Sayılar', eklenme: '2026-10-05',
      ogrenci: 'KURGU ÖĞRENCİ', sonuc: { dogru: 3 }, anahtar: 'SAHTE-ANAHTAR', baglanti: 'https://ornek.invalid/?oturum=123#sonuc' },
    { yol: FEN_PATH, ad: 'Madenler', ders: 'Fen Bilimleri', degerlendirme: 'konu', eklenme: '2026-11-07' }
  ];
  function katalog() { yaz('icerik-katalogu.json', { siteAdresi: PORTAL_SITE, icerikler }); }
  katalog();
  yaz(MAT_PATH, MAT_HTML);
  yaz(FEN_PATH, '<p>F.4.2.1.1 M.4.1.1.4 ör. "F.4.9.9.9"</p>');
  const oku = yol => fs.readFileSync(join(kok, yol), 'utf8');
  const uret = (an = ILK, denetle = false) => paketleriUret({ kok, an, denetle });
  return { kok, icerikler, katalog, oku, yaz, uret };
}

test('§7.1 alan sırası, Türkiye tarihi, gerçek HTML özeti, ders kodu ve KVKK izin listesi', t => {
  const { oku, uret } = kur(t);
  assert.equal(uret().toplam, 2);
  const a = JSON.parse(oku(MAT_OUT));
  const b = JSON.parse(oku(FEN_OUT));
  const expectedKeys = [
    'id', 'tur', 'baslik', 'ders', 'sinif', 'tema', 'hedefler', 'etiketler', 'yol',
    'baglanti', 'degerlendirme', 'onizleme', 'eklenme', 'guncelleme', 'ozet'
  ];
  for (const paket of [a, b]) {
    assert.deepEqual(Object.keys(paket), ['bicim', 'bicimSurumu', 'site', 'icerik']);
    assert.deepEqual(Object.keys(paket.icerik), expectedKeys);
    assert.equal(paket.bicim, 'sinifasistani-icerik-paketi');
    assert.equal(paket.bicimSurumu, 1);
    assert.equal(paket.site, PORTAL_SITE);
    assert.equal(paket.icerik.tur, 'portal_etkinligi');
    assert.equal(paket.icerik.sinif, 4);
    assert.equal(paket.icerik.onizleme, null);
    assert.deepEqual(paket.icerik.etiketler, []);
    assert.equal(paket.icerik.guncelleme, '2026-12-06');
    assert.doesNotMatch(paket.icerik.baglanti, /[?#]/);
    assert.equal(paket.icerik.baglanti, PORTAL_SITE + paket.icerik.yol);
    assert.doesNotMatch(JSON.stringify(paket), /ogrenci|sonuc|SAHTE-ANAHTAR|ornek\.invalid/);
  }
  assert.equal(a.icerik.id, 'portal-matematik-oruntuler');
  assert.equal(a.icerik.eklenme, '2026-10-05');
  assert.equal(a.icerik.tema, 'Doğal Sayılar');
  assert.equal(a.icerik.degerlendirme, null);
  assert.deepEqual(a.icerik.hedefler, [
    { mufredat: 'meb2018', kod: 'M.4.1.1.2' }, { mufredat: 'meb2018', kod: 'M.4.1.1.4' }
  ]);
  assert.deepEqual(b.icerik.hedefler, [{ mufredat: 'meb2018', kod: 'F.4.2.1.1' }]);
  assert.equal(b.icerik.tema, '');
  assert.equal(b.icerik.degerlendirme, 'konu');
  assert.equal(a.icerik.ozet, createHash('sha256').update(MAT_HTML).digest('hex').slice(0, 12));
  assert.equal(oku(MAT_OUT), JSON.stringify(a, null, 2) + '\n');
  assert.equal(paketAdresi(MAT_PATH), PORTAL_SITE + MAT_OUT);
});

test('gizli etkinlik ile katalogdan kaldırılan etkinliğin eski dosyaları silinir', t => {
  const { icerikler, katalog, uret, kok } = kur(t);
  icerikler[0].gizli = true;
  katalog();
  assert.equal(uret().toplam, 1);
  assert.equal(fs.existsSync(join(kok, MAT_OUT)), false);
  icerikler[0].gizli = false;
  katalog();
  uret();
  icerikler[0].gizli = true;
  icerikler.pop();
  katalog();
  assert.deepEqual(uret().eski.sort(), [FEN_OUT, MAT_OUT].sort());
  assert.equal(fs.existsSync(join(kok, MAT_OUT)), false);
  assert.equal(fs.existsSync(join(kok, FEN_OUT)), false);
});

test('ikinci çalıştırmada dosya ve zaman aynı; sadece HTML özeti değişince yeni tarih', t => {
  const { oku, yaz, uret, icerikler, katalog, kok } = kur(t);
  uret();
  const first = oku(MAT_OUT);
  fs.utimesSync(join(kok, MAT_OUT), ILK, ILK);
  const mtime = fs.statSync(join(kok, MAT_OUT)).mtimeMs;
  assert.deepEqual(uret(SONRA).guncellenen, []);
  assert.equal(oku(MAT_OUT), first);
  assert.equal(fs.statSync(join(kok, MAT_OUT)).mtimeMs, mtime);
  icerikler[0].ad = 'Yeni başlık';
  katalog();
  assert.deepEqual(uret(SONRA).guncellenen, [MAT_OUT]);
  assert.equal(JSON.parse(oku(MAT_OUT)).icerik.guncelleme, '2026-12-06');
  yaz(MAT_PATH, MAT_HTML + '\n');
  assert.deepEqual(uret(SONRA).guncellenen, [MAT_OUT]);
  assert.equal(JSON.parse(oku(MAT_OUT)).icerik.guncelleme, '2026-12-07');
});

test('LF, CRLF ve tek CR satır sonları özeti ve güncelleme tarihini değiştirmez', t => {
  const { oku, yaz, uret } = kur(t);
  const lf = '<h1>Örüntüler</h1>\n' + MAT_HTML + '\n';
  yaz(MAT_PATH, lf);
  uret();
  const ilkPaket = oku(MAT_OUT);
  const ilkIcerik = JSON.parse(ilkPaket).icerik;
  assert.equal(ilkIcerik.ozet, createHash('sha256').update(lf).digest('hex').slice(0, 12));
  for (const satirSonu of ['\r\n', '\r']) {
    yaz(MAT_PATH, lf.replaceAll('\n', satirSonu));
    assert.deepEqual(uret(SONRA).guncellenen, [], JSON.stringify(satirSonu));
    assert.equal(oku(MAT_OUT), ilkPaket);
  }
  yaz(MAT_PATH, lf.replace('Örüntüler', 'Sayı örüntüleri').replaceAll('\n', '\r\n'));
  assert.deepEqual(uret(SONRA).guncellenen, [MAT_OUT]);
  const yeniIcerik = JSON.parse(oku(MAT_OUT)).icerik;
  assert.notEqual(yeniIcerik.ozet, ilkIcerik.ozet);
  assert.equal(yeniIcerik.guncelleme, '2026-12-07');
});

test('--denetle güncel değilse veya fazla alan varsa 1 döndürür, dosyaya dokunmaz', t => {
  const { kok, yaz, oku } = kur(t);
  for (const file of ['paket-uret.mjs', 'paket-adresi.mjs']) {
    yaz('tools/' + file, fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
  }
  const cli = (...args) => spawnSync(process.execPath, [join(kok, 'tools/paket-uret.mjs'), ...args], { encoding: 'utf8' });
  assert.equal(cli('--denetle').status, 1);
  assert.ok(!fs.existsSync(join(kok, 'paket')));
  assert.equal(cli().status, 0);
  assert.equal(cli('--denetle').status, 0);
  const fazlali = { ...JSON.parse(oku(MAT_OUT)), ogrenci: 'KURGU' };
  yaz(MAT_OUT, fazlali);
  assert.equal(cli('--denetle').status, 1);
  assert.equal(oku(MAT_OUT), JSON.stringify(fazlali));
});

test('Oyunlar kazanım kodu taşımaz ve yalnız portalın standart adresleri kabul edilir', t => {
  const { icerikler, katalog, oku, yaz, uret } = kur(t);
  icerikler[0].yol = 'Oyunlar/oyun.html';
  icerikler[0].ders = 'Oyunlar';
  katalog();
  yaz('Oyunlar/oyun.html', MAT_HTML);
  uret();
  assert.deepEqual(JSON.parse(oku('paket/Oyunlar/oyun.json')).icerik.hedefler, []);
  for (const yol of ['Matematik/a.html?kod=1', 'Matematik/a.html#izle', 'Matematik/a.html\r\n', 'Matematik/../a.html',
    'https://ornek.invalid/a.html', 'Matematik/a%2fb.html']) assert.throws(() => paketAdresi(yol));
});
