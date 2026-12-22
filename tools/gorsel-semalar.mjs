// 4/D — Somutlaştırıcı görsel bloklar (öğretmenin kararı 2026-12-22): kavram haritası, akış şeması, sütun grafiği.
// Hepsi kodla çizilir (SVG, siyah-beyaz fotokopide okunur). Kâğıt (etkinlik-sayfasi-yap.mjs) ve tahta
// (tahta-sunum-yap.mjs) ikisi de buradan alır; ikisinde aynı çıkar.
//
// Ortak kural: bir yazı [köşeli parantez] içindeyse öğrenci kâğıdında BOŞ kutu, cevap anahtarında kırmızı yazı olur.
// Ölçü birimi ≈ mm (viewBox genişliği 180 = A4 yazı alanı); CSS width:100% ile ölçeklenir.

const kac = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const EN = 180;                       // çizim genişliği (mm)
const PUNTO = { buyuk: 4.6, orta: 4.0, kucuk: 3.4 };

// [yazı] → { metin, bos:true }
function coz(ham) {
  const s = String(ham ?? '');
  const m = s.match(/^\[(.*)\]$/);
  return m ? { metin: m[1], bos: true } : { metin: s, bos: false };
}

// Kutuya sığacak biçimde satırlara böl (kaba genişlik hesabı: harf ≈ 0.52 × punto)
function sarr(metin, en, punto) {
  const harf = punto * 0.52, sigar = Math.max(1, Math.floor(en / harf));
  const satirlar = []; let o = '';
  for (const kelime of String(metin).split(/\s+/).filter(Boolean)) {
    if (!o) { o = kelime; continue; }
    if ((o + ' ' + kelime).length <= sigar) o += ' ' + kelime; else { satirlar.push(o); o = kelime; }
  }
  if (o) satirlar.push(o);
  return satirlar.length ? satirlar : [''];
}

// Ortalanmış, satırlara bölünmüş yazı
function yazi(metin, x, y, en, punto, { kalin = false, anahtar = false, bos = false } = {}) {
  if (bos && !anahtar) return '';
  const satirlar = sarr(metin, en, punto), yuk = punto * 1.18;
  const bas = y - ((satirlar.length - 1) * yuk) / 2;
  return `<text x="${x}" y="${bas}" text-anchor="middle" dominant-baseline="middle" font-size="${punto}"${kalin ? ' font-weight="700"' : ''}${anahtar && bos ? ' fill="#c00" font-style="italic"' : ''}>` +
    satirlar.map((s, i) => `<tspan x="${x}" dy="${i ? yuk : 0}">${kac(s)}</tspan>`).join('') + '</text>';
}
// Yazının kaç satır tutacağı (kutu yüksekliği için)
const satirSayisi = (metin, en, punto) => sarr(metin, en, punto).length;

function kutu(x, y, en, yuk, { bos = false, yuvarlak = 2, kalinCizgi = false, tarali = false } = {}) {
  return `<rect x="${x}" y="${y}" width="${en}" height="${yuk}" rx="${yuvarlak}" fill="${tarali ? '#f0f0f0' : '#fff'}" stroke="#111" stroke-width="${kalinCizgi ? 1.1 : 0.6}"${bos ? ' stroke-dasharray="2 1.4"' : ''}/>`;
}
const cizgi = (x1, y1, x2, y2, kesik) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="0.6"${kesik ? ' stroke-dasharray="2 1.4"' : ''}/>`;
const OK = `<marker id="ok4d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#111"/></marker>`;
const okCizgi = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="0.8" marker-end="url(#ok4d)"/>`;

const svg = (yuk, ic, ok) => `<svg class="sema4d" viewBox="0 0 ${EN} ${yuk}" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif" fill="#111">${ok ? `<defs>${OK}</defs>` : ''}${ic}</svg>`;

// ---------- kavram haritası ----------
// { tur:'kavram', merkez:'Mıknatıs', dallar:[{ ad:'Kutupları', alt:['N kutbu','[S kutbu]'] }], sutun?:  }
// Merkez üstte, dallar altında yan yana; her dalın altında maddeleri alt alta. Boş bırakılan yazı [parantez] içinde.
export function kavramHtml(b, anahtar) {
  const dallar = b.dallar || [];
  if (!dallar.length) throw new Error('Kavram haritası: dallar boş');
  const n = dallar.length, bosluk = 4;
  const dalEn = (EN - bosluk * (n - 1)) / n;
  const m = coz(b.merkez);
  const merkezEn = Math.min(EN * 0.6, 90), merkezX = (EN - merkezEn) / 2;
  const merkezYuk = Math.max(13, satirSayisi(m.metin, merkezEn - 6, PUNTO.buyuk) * PUNTO.buyuk * 1.18 + 7);
  const dalBas = merkezYuk + 10;
  // dal başlığı yüksekliği (en uzun dala göre eşitlenir)
  const dalYuk = Math.max(...dallar.map(d => satirSayisi(coz(d.ad).metin, dalEn - 5, PUNTO.orta))) * PUNTO.orta * 1.18 + 5.5;
  const altBas = dalBas + dalYuk + 6;
  const altYuk = (d) => (d.alt || []).reduce((t, x) => t + Math.max(8, satirSayisi(coz(x).metin, dalEn - 7, PUNTO.kucuk) * PUNTO.kucuk * 1.18 + 3.4) + 2.4, 0);
  const toplamYuk = altBas + Math.max(0, ...dallar.map(altYuk)) + 2;
  let ic = kutu(merkezX, 0, merkezEn, merkezYuk, { bos: m.bos, kalinCizgi: true, tarali: !m.bos }) +
    yazi(m.metin, EN / 2, merkezYuk / 2, merkezEn - 6, PUNTO.buyuk, { kalin: true, anahtar, bos: m.bos });
  dallar.forEach((d, i) => {
    const x = i * (dalEn + bosluk), orta = x + dalEn / 2, a = coz(d.ad);
    ic += cizgi(EN / 2, merkezYuk, orta, merkezYuk + 5) + cizgi(orta, merkezYuk + 5, orta, dalBas);
    ic += kutu(x, dalBas, dalEn, dalYuk, { bos: a.bos }) + yazi(a.metin, orta, dalBas + dalYuk / 2, dalEn - 5, PUNTO.orta, { kalin: true, anahtar, bos: a.bos });
    let y = altBas;
    for (const ham of d.alt || []) {
      const c = coz(ham), yuk = Math.max(8, satirSayisi(c.metin, dalEn - 7, PUNTO.kucuk) * PUNTO.kucuk * 1.18 + 3.4);
      ic += cizgi(orta, y - 2.4, orta, y, true) + kutu(x + 2.5, y, dalEn - 5, yuk, { bos: c.bos, yuvarlak: 6 }) +
        yazi(c.metin, orta, y + yuk / 2, dalEn - 7, PUNTO.kucuk, { anahtar, bos: c.bos });
      y += yuk + 2.4;
    }
  });
  return svg(toplamYuk, ic, false);
}

// ---------- akış şeması ----------
// { tur:'sema', adimlar:['Böleni tahmin et','[Çarp ve çıkar]'], yon?:'saga'|'asagi' }
export function semaHtml(b, anahtar) {
  const adimlar = (b.adimlar || []).map(coz);
  if (!adimlar.length) throw new Error('Şema: adımlar boş');
  const saga = (b.yon || 'saga') === 'saga';
  if (saga) {
    const n = adimlar.length, okEn = 7, kutuEn = (EN - okEn * (n - 1)) / n;
    const yuk = Math.max(16, Math.max(...adimlar.map(a => satirSayisi(a.metin, kutuEn - 6, PUNTO.orta))) * PUNTO.orta * 1.18 + 9);
    let ic = '';
    adimlar.forEach((a, i) => {
      const x = i * (kutuEn + okEn);
      ic += kutu(x, 0, kutuEn, yuk, { bos: a.bos, kalinCizgi: i === 0 }) +
        `<circle cx="${x + 4.6}" cy="4.6" r="3.2" fill="#111"/><text x="${x + 4.6}" y="4.8" text-anchor="middle" dominant-baseline="middle" font-size="3.4" fill="#fff" font-weight="700">${i + 1}</text>` +
        yazi(a.metin, x + kutuEn / 2, yuk / 2 + 2, kutuEn - 6, PUNTO.orta, { anahtar, bos: a.bos });
      if (i < n - 1) ic += okCizgi(x + kutuEn + 0.8, yuk / 2, x + kutuEn + okEn - 0.8, yuk / 2);
    });
    return svg(yuk, ic, true);
  }
  const kutuEn = Math.min(EN, 120), x = (EN - kutuEn) / 2, okYuk = 6;
  let y = 0, ic = '';
  adimlar.forEach((a, i) => {
    const yuk = Math.max(11, satirSayisi(a.metin, kutuEn - 8, PUNTO.orta) * PUNTO.orta * 1.18 + 6);
    ic += kutu(x, y, kutuEn, yuk, { bos: a.bos, kalinCizgi: i === 0 }) +
      `<circle cx="${x + 4.6}" cy="${y + yuk / 2}" r="3.2" fill="#111"/><text x="${x + 4.6}" y="${y + yuk / 2 + 0.2}" text-anchor="middle" dominant-baseline="middle" font-size="3.4" fill="#fff" font-weight="700">${i + 1}</text>` +
      yazi(a.metin, x + kutuEn / 2 + 3, y + yuk / 2, kutuEn - 12, PUNTO.orta, { anahtar, bos: a.bos });
    y += yuk;
    if (i < adimlar.length - 1) { ic += okCizgi(EN / 2, y + 0.8, EN / 2, y + okYuk - 0.8); y += okYuk; }
  });
  return svg(y, ic, true);
}

// ---------- sütun grafiği ----------
// { tur:'grafik', veri:[['Pazartesi',12],['Salı',8]], eksen?:'Kitap sayısı', adim?:2, enCok?:14, bos?:true }
// bos:true → sütunlar çizilmez (öğrenci tabloya bakıp kendi çizer); anahtarda çizilir.
export function grafikHtml(b, anahtar) {
  const veri = b.veri || [];
  if (!veri.length) throw new Error('Grafik: veri boş');
  const degerler = veri.map(v => Number(v[1]));
  const adim = b.adim || Math.max(1, Math.ceil(Math.max(...degerler) / 7));
  const enCok = b.enCok || Math.ceil(Math.max(...degerler) / adim) * adim;
  const solPay = 20, altPay = 14, ustPay = 4, cizimYuk = b.yuk || 52;   // yuk: çizim yüksekliği (mm), sayfa doluysa küçült
  const toplamYuk = cizimYuk + altPay + ustPay;
  const taban = ustPay + cizimYuk, genislik = EN - solPay - 4;
  const sutunAdim = genislik / veri.length, sutunEn = Math.min(sutunAdim * 0.62, 22);
  const yOl = d => taban - (d / enCok) * cizimYuk;
  let ic = '';
  for (let d = 0; d <= enCok; d += adim) {
    ic += cizgi(solPay, yOl(d), EN - 2, yOl(d), d !== 0) +
      `<text x="${solPay - 2.4}" y="${yOl(d)}" text-anchor="end" dominant-baseline="middle" font-size="${PUNTO.kucuk}">${d}</text>`;
  }
  ic += `<line x1="${solPay}" y1="${ustPay}" x2="${solPay}" y2="${taban}" stroke="#111" stroke-width="0.9"/>`;
  if (b.eksen) ic += `<text x="${-(ustPay + cizimYuk / 2)}" y="4" text-anchor="middle" font-size="${PUNTO.kucuk}" font-weight="700" transform="rotate(-90)">${kac(b.eksen)}</text>`;
  veri.forEach(([ad, d], i) => {
    const orta = solPay + sutunAdim * (i + 0.5), x = orta - sutunEn / 2;
    if (!b.bos || anahtar) ic += `<rect x="${x}" y="${yOl(d)}" width="${sutunEn}" height="${taban - yOl(d)}" fill="${anahtar && b.bos ? '#ffd6d6' : '#dcdcdc'}" stroke="${anahtar && b.bos ? '#c00' : '#111'}" stroke-width="0.7"/>`;
    ic += yazi(ad, orta, taban + 4.8, sutunAdim - 1, PUNTO.kucuk, {});
  });
  return svg(toplamYuk, ic, false);
}

export const SEMA_TUR_AD = { kavram: 'Kavram haritası', sema: 'Akış şeması', grafik: 'Sütun grafiği' };
