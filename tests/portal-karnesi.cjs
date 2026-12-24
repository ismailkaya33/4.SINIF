// Aylık Portal Karnem: öğrenci YALNIZ kendi özetini görür; gün/etkinlik/defter sayısı,
// doğruluk sözü, ders çubukları, tekrar önerisi ve geçen aya göre yön. Sahte veri.
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const kaynak = fs.readFileSync(__dirname + '/../portal/appsscript/PortalKarnesi.gs', 'utf8');

function sayfa(rows) {
  return {
    getLastRow: () => rows.length + 1,
    getRange: (satir, sutun, adet, genislik) =>
      ({getValues: () => rows.slice(satir - 2, satir - 2 + adet).map(r => r.slice(sutun - 1, sutun - 1 + genislik))})
  };
}

// ETKINLIK_SONUCLARI: KayitKimligi,OgrenciNo,Etkinlik,Kazanim,Dogru,Yanlis,Toplam,YanlisDeneme,IlkDeneme,Sure,KayitZamani
const S = (no, id, dogru, toplam, t) => ['k', no, id, 'kz', dogru, toplam - dogru, toplam, 0, dogru, 30, t];
const sonuclar = [
  S('7', 'mat-a', 8, 10, new Date(2026, 11, 2, 10, 0)),
  S('7', 'tr-a', 5, 10, new Date(2026, 11, 2, 11, 0)),
  S('7', 'ih-a', 9, 10, new Date(2026, 11, 15, 9, 0)),
  S('7', 'mat-a', 5, 10, new Date(2026, 10, 10, 9, 0)),
  S('8', 'mat-a', 10, 10, new Date(2026, 11, 2, 10, 0))
];
const defterler = [
  ['7', 'Turkce/atasozleri.png', new Date(2026, 11, 20, 12, 0)],
  ['8', 'Turkce/deyimler.png', new Date(2026, 11, 21, 12, 0)]
];

const sheets = {ETKINLIK_SONUCLARI: sayfa(sonuclar), DEFTER_TAMAMLAMA: sayfa(defterler)};
const ctx = {
  console,
  SONUC_SAYFASI_ADI_: 'ETKINLIK_SONUCLARI',
  DEFTER_DURUM_SAYFA_: 'DEFTER_TAMAMLAMA',
  SONUC_IZINLI_ETKINLIKLER_: {
    'mat-a': {konu: 'Matematik', kazanim: 'M.4.1.5.1'},
    'tr-a': {konu: 'Türkçe', kazanim: 'T.4.3.1'},
    'ih-a': {konu: 'İnsan Hakları, Yurttaşlık ve Demokrasi', kazanim: 'Y.4.3.1'}
  },
  oturumKaydi_: t => (t === 'iyi' ? {no: '7'} : null),
  kayitNoIle_: no => (String(no) === '7' ? {no: '7', ad: 'Öğrenci A'} : null),
  SpreadsheetApp: {getActiveSpreadsheet: () => ({getSheetByName: ad => sheets[ad] || null})}
};
vm.createContext(ctx);
vm.runInContext(kaynak + ';this.portalKarnem=portalKarnem;', ctx);

// VM içinden gelen nesneler başka bir "realm"den geldiği için deepEqual kullanılmaz; JSON ile karşılaştırılır.
const esit = (a, b, mesaj) => assert.equal(JSON.stringify(a), JSON.stringify(b), mesaj);

// Oturumu olmayan hiçbir şey görmez.
esit(ctx.portalKarnem('kotu'), {basarili: false, aylar: []});

const c = ctx.portalKarnem('iyi');
assert.equal(c.basarili, true);
assert.equal(c.aylar.length, 2, 'iki ay beklenir');

const aralik = c.aylar[0];
assert.equal(aralik.ay, '2026-12');
assert.equal(aralik.ayAdi, 'Aralık 2026');
assert.equal(aralik.gun, 3, '2 Aralık, 15 Aralık ve defter notu günü 20 Aralık');
assert.equal(aralik.etkinlik, 3);
assert.equal(aralik.defter, 1);
assert.equal(aralik.yuzde, 73, '22/30');
assert.equal(aralik.soz, 'İyi');
// Ders çubukları: yüksekten düşüğe, uzun ders adı kısaltılmış
esit(aralik.dersler, [
  {ders: 'İnsan Hakları', yuzde: 90},
  {ders: 'Matematik', yuzde: 80},
  {ders: 'Türkçe', yuzde: 50}
]);
// Tekrar önerisi yalnız %70 altı
esit(aralik.tekrar, [{id: 'tr-a', yuzde: 50, ders: 'Türkçe', kazanim: 'T.4.3.1'}]);
// Geçen aya göre yön
assert.equal(aralik.yon, 'yukari');
assert.equal(aralik.fark, 23);

const kasim = c.aylar[1];
assert.equal(kasim.ayAdi, 'Kasım 2026');
assert.equal(kasim.yuzde, 50);
assert.equal(kasim.soz, 'Biraz daha tekrar');
assert.equal(kasim.yon, '', 'öncesi yoksa yön gösterilmez');
esit(kasim.tekrar, [{id: 'mat-a', yuzde: 50, ders: 'Matematik', kazanim: 'M.4.1.5.1'}]);

// Başka öğrencinin satırları hiç karışmamalı
const tumIdler = c.aylar.flatMap(a => a.tekrar.map(t => t.id));
assert.ok(!tumIdler.includes('yok'), 'yabancı kayıt sızmamalı');
assert.equal(c.aylar.reduce((t, a) => t + a.defter, 0), 1, 'yalnız kendi defter işareti');

// Söz eşikleri
assert.equal(ctx.portalKarnem('iyi').aylar[0].soz, 'İyi');
console.log('portal-karnesi OK');
