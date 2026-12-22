// Çarpma Atölyesi (Matematik/carpmaatolyesi.html) etkinliğinin kâğıt hâli — kazanım kodu doğrulanmalı

const rakamlar = n => [...String(n)].reverse().map(Number);
const basamakSayisi = n => String(n).length;
const yaz = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const tekler = [[68, 7], [94, 8], [476, 6], [859, 4]];
const ciftler = [[47, 36], [86, 58], [375, 46], [648, 73]];
const tablolar = [[34, 26], [152, 43]];
const hatalar = [[253, 34, 'kaydirma'], [467, 8, 'elde']];

// Eldeler, ilgili basamağa SAĞDAN gelen değerlerdir; ilk basamağa 0 gelir.
export function rakamlaCarp(a, b, eldeAtla = -1) {
  let elde = 0, sonuc = 0;
  const eldeler = [];
  rakamlar(a).forEach((r, i) => {
    eldeler.push(i === eldeAtla ? 0 : elde);
    const deger = r * b + eldeler[i];
    sonuc += (deger % 10) * 10 ** i;
    elde = Math.floor(deger / 10);
  });
  sonuc += elde * 10 ** basamakSayisi(a);
  return { sonuc, eldeler };
}

export function toplamaEldeleri(a, b, uzunluk) {
  const ar = rakamlar(a), br = rakamlar(b), eldeler = [];
  let elde = 0;
  for (let i = 0; i < uzunluk; i++) {
    eldeler.push(elde);
    elde = Math.floor(((ar[i] || 0) + (br[i] || 0) + elde) / 10);
  }
  return eldeler;
}

export function islemVerisi(a, b, hata) {
  const birler = rakamlaCarp(a, b % 10, hata === 'elde' ? 1 : -1);
  const onlar = b >= 10 ? rakamlaCarp(a, Math.floor(b / 10)) : null;
  const ikinci = onlar ? onlar.sonuc * (hata === 'kaydirma' ? 1 : 10) : 0;
  const sonuc = birler.sonuc + ikinci;
  return { birler, onlar, ikinci, sonuc,
    toplamEldeleri: toplamaEldeleri(birler.sonuc, ikinci, basamakSayisi(sonuc)) };
}

// Bütün seçiciler bu konuya özeldir. Araç, css alanını kendi tek style bloğuna ekler.
const css = `
.kc-islem { --kc-kutu:7.5mm; width:max-content; margin:0 auto; color:#111; font-size:14pt; font-variant-numeric:tabular-nums; }
.kc-satir { display:grid; grid-template-columns:repeat(var(--kc-sutun),var(--kc-kutu)); justify-content:end; min-height:var(--kc-kutu); align-items:center; }
.kc-hucre { height:var(--kc-kutu); display:flex; align-items:center; justify-content:center; line-height:1; }
.kc-kutu { border:.25mm solid #111; }
.kc-veri { font-weight:700; }
.kc-carpan { border-bottom:.4mm solid #111; margin-bottom:.8mm; }
.kc-elde { min-height:5mm; height:5mm; font-size:8pt; }
.kc-elde .kc-hucre { width:4.5mm; height:4.5mm; justify-self:center; border:.2mm dotted #444; }
.kc-elde .kc-etiket { width:auto; height:auto; border:0; font-size:6pt; justify-self:end; padding-right:.4mm; }
.kc-gri { background:#d9d9d9; font-size:9pt; }
.kc-toplam { border-top:.4mm solid #111; padding-top:.8mm; margin-top:.5mm; }
.kc-dort { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:2mm; padding:2mm 0 3mm; min-height:43mm; }
.kc-ikili { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8mm; padding:3mm 0 4mm; min-height:132mm; }
.kc-kart { break-inside:avoid; }
.kc-tablolar { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4mm; }
.kc-tablo { border-collapse:collapse; width:100%; font-size:10pt; table-layout:fixed; }
.kc-tablo caption { font-size:11pt; font-weight:700; padding:1mm; }
.kc-tablo th,.kc-tablo td { border:.25mm solid #111; text-align:center; height:9mm; padding:.5mm; }
.kc-tablo th { background:#eee; font-size:9pt; }
.kc-esitlik { font-size:10pt; margin:2mm 0; min-height:6mm; }
.kc-not { font-size:9pt; line-height:1.25; min-height:12mm; margin:1mm 0; }
.kc-hatalar { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4mm; padding:1mm 0 2mm; }
.kc-duzelt { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1mm; }
.kc-hatalar .kc-islem { --kc-kutu:6.5mm; }
.kc-ad { font-size:8pt; text-align:center; margin:0 0 1mm; font-weight:700; }
.kc-aciklama { font-size:9pt; min-height:10mm; line-height:1.2; margin:2mm 0 0; }
`;

function hucre(icerik = '', sinif = '', sutun) {
  return `<span class="kc-hucre ${sinif}"${sutun ? ` style="grid-column:${sutun}"` : ''}>${icerik}</span>`;
}

export function kutuluIslem(a, b, { anahtar = false, hata, verilenRakamlar } = {}) {
  const v = islemVerisi(a, b, hata);
  // Hatalı çözümde de doğru şablonla aynı sütunlar korunur.
  const n = basamakSayisi(a * b), sutun = n + 1;
  const satir = (s, sinif = '') => `<div class="kc-satir ${sinif}">${s}</div>`;
  const sayiSatiri = (deger, { kutu = false, kayma = 0, isaret = '', gri = false, sinif = '', satirAdi } = {}) => {
    const rs = rakamlar(deger);
    let s = isaret ? hucre(isaret, '', 1) : '';
    for (let i = rs.length - 1; i >= 0; i--) {
      if (verilenRakamlar) {
        // Listeler sağdan sıfır tabanlı basamak indislerini içerir.
        const gizli = verilenRakamlar[satirAdi]?.includes(i) || false;
        s += hucre(gizli && !anahtar ? '' : rs[i],
          `${kutu || gizli ? 'kc-kutu' : 'kc-veri'}${gizli ? ' kc-gizli' : ''}${gizli && anahtar ? ' kc-cevap' : ''}`,
          sutun - i - kayma);
      } else {
        s += hucre(kutu && !anahtar ? '' : rs[i], kutu ? 'kc-kutu' : 'kc-veri', sutun - i - kayma);
      }
    }
    if (gri) s += hucre('←', 'kc-kutu kc-gri', sutun);
    return satir(s, sinif);
  };
  const eldeSatiri = (eldeler, uzunluk, etiket) => {
    let s = hucre(etiket, 'kc-etiket', sutun - uzunluk);
    for (let i = uzunluk - 1; i >= 0; i--) s += hucre(anahtar && eldeler[i] ? eldeler[i] : '', '', sutun - i);
    return satir(s, 'kc-elde');
  };
  let html = eldeSatiri(v.birler.eldeler, basamakSayisi(a), 'elde');
  html += sayiSatiri(a, { satirAdi: 'carpilan' }) + sayiSatiri(b, { isaret: '×', sinif: 'kc-carpan', satirAdi: 'carpan' });
  html += sayiSatiri(v.birler.sonuc, { kutu: true, satirAdi: 'birler' });
  if (v.onlar) {
    const kayma = hata === 'kaydirma' ? 0 : 1;
    html += sayiSatiri(v.onlar.sonuc, { kutu: true, kayma, isaret: '+', gri: !hata, satirAdi: 'onlar' });
    // Etiket işaret sütununda; elde kutuları tüm sonuç basamaklarının üstünde.
    html += eldeSatiri(v.toplamEldeleri, n, 'elde');
    html += sayiSatiri(v.sonuc, { kutu: true, sinif: 'kc-toplam', satirAdi: 'toplam' });
  }
  return `<div class="kc-islem" style="--kc-sutun:${sutun}">${html}</div>`;
}

export function tabloVerisi(a, b) {
  const basamaklar = rakamlar(a).map((r, i) => r * 10 ** i).reverse();
  const carpanlar = [b % 10, Math.floor(b / 10) * 10];
  const satirlar = carpanlar.map(c => basamaklar.map(x => x * c));
  const toplamlar = satirlar.map(r => r.reduce((t, x) => t + x, 0));
  return { basamaklar, carpanlar, satirlar, toplamlar, sonuc: toplamlar.reduce((t, x) => t + x, 0) };
}

function bolunmusTablo(a, b, anahtar) {
  const v = tabloVerisi(a, b);
  return `<div><table class="kc-tablo"><caption>${a} × ${b}</caption><thead><tr><th>×</th>${v.basamaklar.map(x => `<th>${yaz(x)}</th>`).join('')}<th>Satır toplamı</th></tr></thead><tbody>${v.satirlar.map((r, i) => `<tr><th>×${v.carpanlar[i]}</th>${[...r, v.toplamlar[i]].map(x => `<td>${anahtar ? yaz(x) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="kc-esitlik">${anahtar ? `${v.toplamlar.map(yaz).join(' + ')} = ${yaz(v.sonuc)}` : `${v.toplamlar.map((_, i) => `${i + 1}. satır`).join(' + ')} = __________`}</p><p class="kc-not">${v.toplamlar.length}. satırın toplamı neden ${0} ile biter? ${anahtar ? 'Onlarla çarptığımız için; alt alta yazarken bu 0 yerine sola kayarız.' : '____________'}</p></div>`;
}

function hatayiBul(anahtar) {
  return `<div class="kc-hatalar">${hatalar.map(([a, b, hata], i) => {
    const v = islemVerisi(a, b), yanlis = islemVerisi(a, b, hata);
    const aciklama = hata === 'kaydirma'
      ? `${2}. satır: ${yaz(yanlis.ikinci)} bir basamak sola kaymalı; değeri ${yaz(v.ikinci)} olmalı.`
      : `Çarpım satırı: Onlar basamağında ${rakamlaCarp(a, b).eldeler[1]} elde eklenmemiş; doğru sonuç ${yaz(v.sonuc)}.`;
    return `<div class="kc-kart"><div class="kc-duzelt"><div><p class="kc-ad">${i + 1}) HATALI</p>${kutuluIslem(a, b, { anahtar: true, hata })}</div><div><p class="kc-ad">Doğrusu</p>${kutuluIslem(a, b, { anahtar })}</div></div><p class="kc-aciklama">${anahtar ? aciklama : 'Yanlış satırı daire içine al.'}</p></div>`;
  }).join('')}</div>`;
}

const htmlBlok = (baslik, yonerge, uret) => ({
  tur: 'html', genis: true, baslik, yonerge, html: uret(false), anahtarHtml: uret(true),
});
const islemGrubu = (islemler, sinif, anahtar) => `<div class="${sinif}">${islemler.map(([a, b]) => `<div class="kc-kart">${kutuluIslem(a, b, { anahtar })}</div>`).join('')}</div>`;

export function problemVerisi() {
  const kalem = { fiyat: 48, adet: 36 }, defter = { fiyat: 125, adet: 7 };
  const gezi = { otobus: 18, koltuk: 46, bos: 3 };
  const kalemTutari = kalem.fiyat * kalem.adet, defterTutari = defter.fiyat * defter.adet;
  const dolu = gezi.koltuk - gezi.bos;
  return [
    { s: `Bir kırtasiye tanesi ${kalem.fiyat} TL olan kalemlerden ${kalem.adet} tane, tanesi ${defter.fiyat} TL olan defterlerden ${defter.adet} tane sattı. Kırtasiye toplam kaç TL kazandı?`, yer: 28,
      cozum: `${kalem.fiyat} × ${kalem.adet} = ${yaz(kalemTutari)}, ${defter.fiyat} × ${defter.adet} = ${yaz(defterTutari)}; ${yaz(kalemTutari)} + ${yaz(defterTutari)} = ${yaz(kalemTutari + defterTutari)}`,
      cevap: `${yaz(kalemTutari + defterTutari)} TL` },
    { s: `Okul gezisine ${gezi.otobus} otobüs gitti. Her otobüste ${gezi.koltuk} koltuk var ve her otobüste ${gezi.bos} koltuk boş kaldı. Geziye kaç kişi katıldı?`, yer: 28,
      cozum: `${gezi.koltuk} − ${gezi.bos} = ${dolu}, ${dolu} × ${gezi.otobus} = ${yaz(dolu * gezi.otobus)}`,
      cevap: `${yaz(dolu * gezi.otobus)} kişi` },
  ];
}

const ucluler = [[487, 56], [709, 38], [964, 87], [608, 49]];
// Gizlenecek basamaklar sağdan sayılır; sıralama ve maskeler her baskıda sabittir.
const kayiplar = [
  { a: 68, b: 47, gizli: { birler: [1], onlar: [0], toplam: [0, 2], carpilan: [0] } },
  { a: 79, b: 64, gizli: { birler: [0], onlar: [2], toplam: [1, 3], carpan: [1] } },
  { a: 253, b: 36, gizli: { birler: [2], onlar: [1], toplam: [0, 3], carpilan: [1] } },
  { a: 418, b: 27, gizli: { birler: [1], onlar: [2], toplam: [1, 4], carpan: [0] } },
];
const secmeliIslemler = [[46, 27], [135, 24], [372, 18]];
const sifirliIslemler = [[36, 40], [125, 30], [48, 70], [207, 60]];
const yeniHatalar = [[586, 48, 'toplama-elde'], [324, 53, 'fazla-kaydirma']];

const yeniCss = `
.kc-yeni-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4mm; padding:2mm 0; min-height:106mm; }
.kc-cevap { color:#c00; font-weight:700; }
.sayfa:nth-child(4) .coktan { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5mm; }
.sayfa:nth-child(4) .secenek { flex-direction:column; }
.sayfa:nth-child(4) .blok:has(.liste:not(.coktan)):not(:has(.cozum)) .liste { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:6mm; }
`;

function kayipGrubu(anahtar) {
  return `<div class="kc-yeni-grid">${kayiplar.map(({ a, b, gizli }) => `<div class="kc-kart">${kutuluIslem(a, b, { anahtar, verilenRakamlar: gizli })}</div>`).join('')}</div>`;
}

function secenekVerisi(a, b, d) {
  const v = islemVerisi(a, b);
  const kaymamis = v.birler.sonuc + v.ikinci / 10;
  const eldesiz = rakamlaCarp(a, b % 10, 1).sonuc + v.ikinci;
  const sayilar = [kaymamis, eldesiz];
  sayilar.splice(d, 0, v.sonuc);
  return { s: `${a} × ${b} = ?`, sec: sayilar.map(yaz), d };
}

function sifirliMaddeler() {
  return sifirliIslemler.map(([a, b]) => `${a} × ${b} = ${a} × ${b / 10} × ${10} = [${yaz(a * b)}]`);
}

// Mevcut kutulu şablonun yalnızca hataya konu satırlarını değiştirir.
function yeniHataliIslem(a, b, ikinci, sonuc, toplamEldeleri) {
  const v = islemVerisi(a, b);
  const n = Math.max(basamakSayisi(a * b), basamakSayisi(sonuc));
  const sutun = n + 1, fark = n - basamakSayisi(a * b);
  const sayi = (deger, kayma = 0) => rakamlar(deger).map((r, i) => hucre(r, 'kc-kutu', sutun - i - kayma)).reverse().join('');
  let html = kutuluIslem(a, b, { anahtar: true })
    .replace(/--kc-sutun:\d+/, `--kc-sutun:${sutun}`)
    .replace(/grid-column:(\d+)/g, (_, c) => `grid-column:${Number(c) + fark}`);
  let satirNo = 0;
  html = html.replace(/<div class="kc-satir ([^"]*)">[\s\S]*?<\/div>/g, (satir, sinif) => {
    const i = satirNo++;
    if (i === 4) {
      const kayma = ikinci === v.ikinci ? 1 : 2;
      return `<div class="kc-satir ${sinif}">${hucre('+', '', 1)}${sayi(v.onlar.sonuc, kayma)}${Array.from({ length: kayma }, (_, j) => hucre('', 'kc-kutu kc-gri', sutun - j)).join('')}</div>`;
    }
    if (i === 5) {
      const eldeler = toplamEldeleri ?? toplamaEldeleri(v.birler.sonuc, ikinci, n);
      return `<div class="kc-satir ${sinif}">${hucre('elde', 'kc-etiket', 1)}${eldeler.map((elde, j) => hucre(elde || '', '', sutun - j)).reverse().join('')}</div>`;
    }
    if (i === 6) return `<div class="kc-satir ${sinif}">${sayi(sonuc)}</div>`;
    return satir;
  });
  return html;
}

function yeniHataVerisi(a, b, hata) {
  const v = islemVerisi(a, b);
  if (hata === 'toplama-elde') {
    const toplamEldeleri = toplamaEldeleri(v.birler.sonuc, v.ikinci, basamakSayisi(v.sonuc));
    const unutulan = 2;
    const sonuc = v.sonuc - toplamEldeleri[unutulan] * 10 ** unutulan;
    toplamEldeleri[unutulan] = 0;
    return { ikinci: v.ikinci, sonuc, toplamEldeleri,
      aciklama: `Toplamda yüzler basamağına gelen 1 elde eklenmemiş; doğru sonuç ${yaz(v.sonuc)}.` };
  }
  if (hata === 'fazla-kaydirma') {
    const ikinci = v.onlar.sonuc * 10 ** 2;
    return { ikinci, sonuc: v.birler.sonuc + ikinci,
      aciklama: `${2}. satır iki basamak kaydırılmış. ${yaz(v.onlar.sonuc)} bir basamak kaymalı; değeri ${yaz(v.ikinci)} olmalı. Doğru toplam ${yaz(v.sonuc)}.` };
  }
  throw new Error(`Bilinmeyen hata: ${hata}`);
}

function yeniHatayiBul(anahtar) {
  return `<div class="kc-hatalar">${yeniHatalar.map(([a, b, hata], i) => {
    const v = yeniHataVerisi(a, b, hata);
    return `<div class="kc-kart"><div class="kc-duzelt"><div><p class="kc-ad">${i + 1}) HATALI</p>${yeniHataliIslem(a, b, v.ikinci, v.sonuc, v.toplamEldeleri)}</div><div><p class="kc-ad">Doğrusu</p>${kutuluIslem(a, b, { anahtar })}</div></div><p class="kc-aciklama">${anahtar ? v.aciklama : 'Yanlış satırı daire içine al.'}</p></div>`;
  }).join('')}</div>`;
}

export function yeniProblemVerisi() {
  const fabrika = { koli: 245, sise: 24, gun: 6 };
  const ciftci = { domates: 38, biber: 26, domatesFiyat: 175, biberFiyat: 140 };
  const gunluk = fabrika.koli * fabrika.sise, toplam = gunluk * fabrika.gun;
  const domates = ciftci.domates * ciftci.domatesFiyat, biber = ciftci.biber * ciftci.biberFiyat;
  return [
    { s: `Bir fabrika her gün ${fabrika.koli} koli üretiyor. Her kolide ${fabrika.sise} şişe var. Fabrika ${fabrika.gun} günde kaç şişe üretir?`, yer: 26,
      cozum: `${fabrika.koli} × ${fabrika.sise} = ${yaz(gunluk)}; ${yaz(gunluk)} × ${fabrika.gun} = ${yaz(toplam)}`,
      cevap: `${yaz(toplam)} şişe` },
    { s: `Bir çiftçi ${ciftci.domates} kasa domates ve ${ciftci.biber} kasa biber sattı. Bir kasa domates ${ciftci.domatesFiyat} TL, bir kasa biber ${ciftci.biberFiyat} TL. Çiftçi biberden domatese göre kaç TL az kazandı?`, yer: 26,
      cozum: `${ciftci.domates} × ${ciftci.domatesFiyat} = ${yaz(domates)}; ${ciftci.biber} × ${ciftci.biberFiyat} = ${yaz(biber)}; ${yaz(domates)} − ${yaz(biber)} = ${yaz(domates - biber)}`,
      cevap: `${yaz(domates - biber)} TL` },
  ];
}

function yeniHesaplariDogrula(kontrol) {
  for (const { a, b, gizli } of kayiplar) {
    const v = islemVerisi(a, b);
    const degerler = { carpilan: a, carpan: b, birler: v.birler.sonuc, onlar: v.onlar.sonuc, toplam: v.sonuc };
    kontrol(gizli.birler.length === 1 && gizli.onlar.length === 1 && gizli.toplam.length === 2, 'Kayıp satır maskeleri');
    kontrol((gizli.carpilan?.length || 0) + (gizli.carpan?.length || 0) === 1, 'Kayıp çarpan maskesi');
    for (const [ad, indisler] of Object.entries(gizli)) {
      kontrol(new Set(indisler).size === indisler.length && indisler.every(i => Number.isInteger(i) && i >= 0 && i < basamakSayisi(degerler[ad])), 'Gizlenen basamak geçerli');
    }
    const ogrenci = kutuluIslem(a, b, { verilenRakamlar: gizli });
    const anahtar = kutuluIslem(a, b, { anahtar: true, verilenRakamlar: gizli });
    kontrol((ogrenci.match(/kc-gizli"[^>]*><\/span>/g) || []).length === 5, 'Öğrencide beş eksik rakam');
    kontrol((anahtar.match(/kc-gizli kc-cevap"[^>]*>\d<\/span>/g) || []).length === 5, 'Anahtarda beş vurgulu rakam');
    kontrol(ogrenci === kutuluIslem(a, b, { verilenRakamlar: gizli }), 'Sabit baskı');
  }
  secmeliIslemler.forEach(([a, b], d) => {
    const q = secenekVerisi(a, b, d), sayilar = q.sec.map(s => Number(s.replaceAll(' ', '')));
    const v = islemVerisi(a, b);
    kontrol(q.d === d && sayilar[d] === a * b && new Set(sayilar).size === 3, 'Çoktan seçmeli doğru konum ve ayrık seçenekler');
    kontrol(sayilar.includes(a * (b % 10) + a * Math.floor(b / 10)), 'Kaydırma unutulmuş seçenek');
    kontrol(sayilar.includes(a * b - v.birler.eldeler[1] * 10), 'Elde unutulmuş seçenek');
  });
  sifirliMaddeler().forEach((s, i) => {
    const [a, b] = sifirliIslemler[i];
    kontrol(a * (b / 10) * 10 === a * b && s.endsWith(`[${yaz(a * b)}]`), 'Sonuna sıfır hesabı');
  });
  for (const q of yeniProblemVerisi()) {
    let son;
    const sayi = s => Number(s.replaceAll(' ', ''));
    for (const m of q.cozum.matchAll(/(\d[\d ]*) ([×−]) (\d[\d ]*) = (\d[\d ]*)/g)) {
      const a = sayi(m[1]), b = sayi(m[3]);
      son = m[2] === '×' ? a * b : a - b;
      kontrol(son === sayi(m[4]), 'Problem ara hesabı');
    }
    kontrol(son === sayi(q.cevap.replace(/[^\d ]/g, '')) && q.yer >= 24 && q.yer <= 28, 'Problem cevabı ve çözüm alanı');
  }
  for (const [a, b, hata] of yeniHatalar) {
    const v = yeniHataVerisi(a, b, hata), dogru = islemVerisi(a, b);
    kontrol(v.sonuc !== a * b, 'Yeni hatalı varyant doğru çıkmadı');
    if (hata === 'toplama-elde') {
      const farklar = rakamlar(dogru.sonuc).map((r, j) => r !== rakamlar(v.sonuc)[j] ? j : -1).filter(j => j >= 0);
      kontrol(v.ikinci === dogru.ikinci && dogru.toplamEldeleri[2] === 1 && v.sonuc === dogru.sonuc - dogru.toplamEldeleri[2] * 10 ** 2, 'Toplama elde hesabi');
      kontrol(basamakSayisi(v.sonuc) === basamakSayisi(dogru.sonuc) && farklar.length === 1 && farklar[0] === 2, 'Tek hatali sutun yuzler');
      kontrol(v.toplamEldeleri.every((elde, j) => elde === (j === 2 ? 0 : dogru.toplamEldeleri[j])), 'Tek unutulan elde');
    } else {
      kontrol(v.ikinci === a * Math.floor(b / 10) * 10 ** 2 && v.sonuc === dogru.birler.sonuc + v.ikinci, 'Fazla kaydırma hesabı');
    }
    const html = yeniHataliIslem(a, b, v.ikinci, v.sonuc, v.toplamEldeleri);
    const satirlar = [...html.matchAll(/<div class="kc-satir ([^"]*)">([\s\S]*?)<\/div>/g)];
    const basamakDegeri = satir => [...satir.matchAll(/grid-column:(\d+)">(\d)<\/span>/g)]
      .reduce((t, m) => t + Number(m[2]) * 10 ** (Math.max(basamakSayisi(a * b), basamakSayisi(v.sonuc)) + 1 - Number(m[1])), 0);
    if (hata === 'toplama-elde') {
      const yuzlerSutunu = basamakSayisi(dogru.sonuc) + 1 - 2;
      kontrol(satirlar[5][2].includes(`grid-column:${yuzlerSutunu}"></span>`), 'Hatali cozumde unutulan elde kutusu bos');
      kontrol(html !== yeniHataliIslem(a, b, dogru.ikinci, dogru.sonuc), 'Toplama eldesi HTML varyanti farkli');
    }
    kontrol(satirlar.length === 7 && basamakDegeri(satirlar[3][2]) === dogru.birler.sonuc && basamakDegeri(satirlar[4][2]) === v.ikinci && basamakDegeri(satirlar[6][2]) === v.sonuc, 'Hatalı HTML sütun değerleri');
  }
}

// Dosya üretmeden, hesapları ve iki HTML kipini sınamak için dışarıdan çağrılabilir.
export function dogrula() {
  const kontrol = (kosul, mesaj) => { if (!kosul) throw new Error(mesaj); };
  const islemler = [...tekler, ...ciftler, ...tablolar, ...hatalar.map(([a, b]) => [a, b]),
    ...ucluler, ...kayiplar.map(({ a, b }) => [a, b]), ...secmeliIslemler, ...sifirliIslemler, ...yeniHatalar.map(([a, b]) => [a, b])];
  for (const [a, b] of islemler) {
    const v = islemVerisi(a, b);
    kontrol(v.sonuc === a * b, `Çarpım: ${a} × ${b}`);
    for (const r of rakamlar(b)) kontrol(rakamlaCarp(a, r).sonuc === a * r, 'Kısmi çarpım');
    kontrol(v.toplamEldeleri.every((elde, i) => elde === Math.floor(((v.birler.sonuc % 10 ** i) + (v.ikinci % 10 ** i)) / 10 ** i)), 'Toplama eldesi');
    for (const anahtar of [false, true]) kontrol(kutuluIslem(a, b, { anahtar }).includes('kc-islem'), 'İşlem HTML');
  }
  for (const [a, b] of tablolar) {
    const v = tabloVerisi(a, b);
    kontrol(v.sonuc === a * b, 'Bölünmüş tablo');
    for (const anahtar of [false, true]) kontrol(bolunmusTablo(a, b, anahtar).includes('<table'), 'Tablo HTML');
  }
  for (const [a, b, hata] of hatalar) kontrol(islemVerisi(a, b, hata).sonuc !== a * b, 'Hatalı varyant doğru çıktı');
  for (const anahtar of [false, true]) kontrol(hatayiBul(anahtar).includes('HATALI'), 'Hata HTML');
  kontrol(problemVerisi().length === 2, 'Problemler');
  yeniHesaplariDogrula(kontrol);
  return `${islemler.length} işlem, tablolar, eldeler, kayıp rakamlar, seçenekler, problemler ve hatalı varyantlar doğrulandı.`;
}

const kaydirma = { a: 47, onlar: 3, taban: 10 };
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Matematik', baslik: 'Alt Alta Çarpma — Kutulu Şablon', css: css + yeniCss,
  sayfalar: [[
    { tur: 'bosluk', genis: true, baslik: 'Kaydırma kuralı', maddeler: [
      `Çarpanın birler basamağıyla çarptığımız sonucu [${1}.] satıra yazarız.`,
      'Onlar basamağıyla çarparken sonucu bir basamak [sola] kaydırırız; birler basamağı [boş] kalır.',
      `Kaymak, sayının sonuna [${0}] koymakla aynıdır: ${kaydirma.a} × ${kaydirma.onlar * kaydirma.taban} = ${kaydirma.a} × ${kaydirma.onlar} × ${kaydirma.taban} = [${yaz(kaydirma.a * kaydirma.onlar * kaydirma.taban)}]`,
    ] },
    htmlBlok('Tek basamaklı çarpanla', 'Kutuları sağdan sola doldur. Eldeyi küçük kutuya yaz.', anahtar => islemGrubu(tekler, 'kc-dort', anahtar)),
    htmlBlok('İki basamaklı çarpanla', 'Gri kutu boş kalır: 2. satırı bir basamak sola kaydır.', anahtar => islemGrubu(ciftler, 'kc-ikili', anahtar)),
  ], [
    htmlBlok('Neden kayıyoruz?', 'Basamak değerlerine ayırıp çarp, satırları topla. Alt alta çarpmadaki satırlarla karşılaştır.', anahtar => `<div class="kc-tablolar">${tablolar.map(([a, b]) => bolunmusTablo(a, b, anahtar)).join('')}</div>`),
    htmlBlok('Hatayı bul, düzelt', 'Hatalı çözümde yanlış satırı daire içine al. Yanına doğrusunu kutulara yaz.', hatayiBul),
    { tur: 'problem', genis: true, baslik: 'Problem çöz', sorular: problemVerisi() },
  ], [
    htmlBlok('Üç basamaklı × iki basamaklı', 'Gri kutu boş kalır. Sıfıra dikkat!', anahtar => islemGrubu(ucluler, 'kc-yeni-grid', anahtar)),
    htmlBlok('Kayıp rakamları bul', 'Kutulardaki eksik rakamları bul. İşlemi tersine düşün.', kayipGrubu),
  ], [
    { tur: 'coktan', genis: true, baslik: 'Hangisi doğru?', sorular: secmeliIslemler.map(([a, b], d) => secenekVerisi(a, b, d)) },
    htmlBlok('Hatayı bul, düzelt', 'Hatalı çözümde yanlış satırı daire içine al. Yanına doğrusunu kutulara yaz.', yeniHatayiBul),
    { tur: 'bosluk', genis: true, baslik: 'Sonuna 0 koy', maddeler: sifirliMaddeler() },
    { tur: 'problem', genis: true, baslik: 'Problem çöz', sorular: yeniProblemVerisi() },
  ]],
};
