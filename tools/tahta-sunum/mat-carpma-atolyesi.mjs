// Tahta sürümü: Baski/_Kaynaklar/Matematik/Çarpma Problemleri/kaynak/carpma-atolyesi.html
// Görevler ve cevaplar kâğıttaki sıradadır (yalnız tahta; kâğıt basılmaz).
const kutu = (icerik = '') => `<span class="rakam">${icerik}</span>`;
const kartlar = `<div class="rakam-kartlari">${[3, 5, 7, 8, 9].map(kutu).join('')}</div>`;
const denemeler = (islemler = [['', '', ''], ['', '', ''], ['', '', '']]) => islemler.map(([a, b, sonuc]) =>
  `<div class="deneme">${[...a.padEnd(3)].map(kutu).join('')}<b>×</b>${[...b.padEnd(2)].map(kutu).join('')}<b>=</b><span class="sonuc">${sonuc}</span></div>`).join('');

export default {
  ders: 'Matematik', konu: 'Çarpma Problemleri', baslik: 'Çarpma Atölyesi', tahtaTur: 'etkinlik',
  css: `
    .rakam-kartlari,.deneme{display:flex;justify-content:center;align-items:center;gap:.35em}
    .rakam-kartlari{font-size:1.65em;margin:0 0 .6em;color:#174b9a}
    .deneme{font-size:1.35em;margin:.25em 0}
    .rakam{display:inline-grid;place-items:center;width:1.5em;height:1.5em;border:.08em solid currentColor;border-radius:.2em;font-weight:700}
    .rakam-kartlari .rakam{background:#eaf3ff;border-style:dashed}
    .deneme .sonuc{display:inline-block;min-width:4.1em;min-height:1.4em;border-bottom:.08em solid;text-align:center;font-weight:700}
    .en-buyuk{margin:.65em 0 0;text-align:center;font-size:1.25em}
  `,
  sayfalar: [[
    { tur: 'tablo', baslik: '1 Kutu yöntemi', ortala: true,
      yonerge: '**468 × 37** işlemini kutu yöntemiyle yap. Sonra aynı işlemi alt alta yaparak sonucu karşılaştır.',
      basliklar: ['×', '400', '60', '8'],
      satirlar: [['**30**', '?12 000', '?1 800', '?240'], ['**7**', '?2 800', '?420', '?56'],
        ['Kutuları topla', '', '', '?17 316']] },
    { tur: 'kareli', baslik: '1 Kutu yöntemi — Alt alta çarp',
      islemler: [{ islem: '468x37', s: '468 × 37' }] },
    { tur: 'bosluk', baslik: '2 Sırayı sen seç', numarasiz: true,
      yonerge: 'Önce çarpacağın iki sayıyı daire içine al, sonra sonucu yaz.',
      maddeler: [
        '4 × 79 × 25 = [7 900 (4 × 25 = 100)]',
        '50 × 17 × 2 = [1 700 (50 × 2 = 100)]',
        '8 × 13 × 125 = [13 000 (8 × 125 = 1 000)]',
        'Sonucu **kolayca** bulunacak üç sayılı bir çarpma işlemi de sen yaz:',
        '▢ × ▢ × ▢ = [Örnek: 20 × 5 × 3 = 300]',
      ] },
    { tur: 'html', baslik: '3 Rakam kartları',
      yonerge: 'Kartları birer kez kullanarak **▢▢▢ × ▢▢** çarpımını kur. **En büyük** sonucu bul! En az 3 deneme yap.',
      html: kartlar + denemeler() + '<p class="en-buyuk"><b>En büyüğü:</b> __________</p>',
      anahtarHtml: kartlar + denemeler([['987', '53', '52 311'], ['953', '87', '82 911'], ['873', '95', '82 935']]) +
        '<p class="en-buyuk"><b>En büyüğü:</b> 873 × 95 = <b>82 935</b></p>' },
  ]],
};
