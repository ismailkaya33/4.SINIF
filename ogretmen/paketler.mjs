import { etkinlikYolu, paketAdresi } from '../tools/paket-adresi.mjs';
import { etkinlikQr } from './paket-qr.mjs';

const eleman = id => document.getElementById(id);
const ara = eleman('ara'), liste = eleman('liste'), sonuc = eleman('sonuc');
const pencere = eleman('qr-pencere'), qrCizim = eleman('qr-cizim'), qrDurum = eleman('qr-durum');
const SVG = 'http://www.w3.org/2000/svg';
const duzelt = metin => metin.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');
const sirala = new Intl.Collator('tr', { numeric: true });
let icerikler = [], acikAdres = '', bildirimZamani;

function dugum(tur, metin, sinif) {
  const el = document.createElement(tur);
  if (metin) el.textContent = metin;
  if (sinif) el.className = sinif;
  return el;
}

function dugme(metin, islem, sinif) {
  const b = dugum('button', metin, sinif);
  b.type = 'button';
  b.addEventListener('click', islem);
  return b;
}

function bildirim(metin) {
  clearTimeout(bildirimZamani);
  const alan = eleman('bildirim');
  alan.hidden = false;
  alan.textContent = metin;
  bildirimZamani = setTimeout(() => { alan.hidden = true; }, 4200);
}

async function kopyala(adres, etkinlik) {
  try {
    await navigator.clipboard.writeText(adres);
    if (pencere.open) qrDurum.textContent = 'Bağlantı kopyalandı.';
    else bildirim('Bağlantı kopyalandı.');
  } catch {
    if (!pencere.open) qrGoster(etkinlik);
    qrDurum.textContent = 'Otomatik kopyalanamadı. Yukarıdaki bağlantıyı seçip kopyalayın.';
    const secim = window.getSelection();
    if (secim) {
      const aralik = document.createRange();
      aralik.selectNodeContents(eleman('qr-adres'));
      secim.removeAllRanges();
      secim.addRange(aralik);
    }
  }
}

function qrGoster(etkinlik) {
  const { adres, cizim, toplamModul } = etkinlikQr(etkinlik.yol);
  acikAdres = adres;
  eleman('qr-etkinlik').textContent = etkinlik.ad;
  eleman('qr-adres').textContent = adres;
  qrDurum.textContent = '';
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + toplamModul + ' ' + toplamModul);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Etkinlik bağlantısının QR kodu');
  svg.setAttribute('shape-rendering', 'crispEdges');
  const beyaz = document.createElementNS(SVG, 'rect');
  beyaz.setAttribute('width', String(toplamModul));
  beyaz.setAttribute('height', String(toplamModul));
  beyaz.setAttribute('fill', '#fff');
  const siyah = document.createElementNS(SVG, 'path');
  siyah.setAttribute('fill', '#000');
  siyah.setAttribute('d', cizim);
  svg.append(beyaz, siyah);
  qrCizim.replaceChildren(svg);
  if (!pencere.open) pencere.showModal();
}

function goster() {
  const terimler = duzelt(ara.value).trim().split(/\s+/).filter(Boolean);
  const secilen = icerikler.filter(etkinlik => terimler.every(t => etkinlik.arama.includes(t)));
  const gruplar = new Map();
  for (const etkinlik of secilen) {
    if (!gruplar.has(etkinlik.ders)) gruplar.set(etkinlik.ders, new Map());
    const uniteler = gruplar.get(etkinlik.ders);
    if (!uniteler.has(etkinlik.unite)) uniteler.set(etkinlik.unite, []);
    uniteler.get(etkinlik.unite).push(etkinlik);
  }
  const fragment = document.createDocumentFragment();
  for (const [ders, uniteler] of [...gruplar].sort(([a], [b]) => sirala.compare(a, b))) {
    const bolum = dugum('section', '', 'ders');
    bolum.append(dugum('h2', ders));
    for (const [unite, etkinlikler] of [...uniteler].sort(([a], [b]) => sirala.compare(a, b))) {
      bolum.append(dugum('h3', unite));
      const ul = dugum('ul');
      for (const etkinlik of etkinlikler.sort((a, b) => sirala.compare(a.ad, b.ad))) {
        const li = dugum('li'), aksiyon = dugum('div', '', 'aksiyonlar');
        const kopya = dugme('Bağlantıyı kopyala', () => void kopyala(paketAdresi(etkinlik.yol), etkinlik), 'secondary');
        const qr = dugme('QR göster', () => qrGoster(etkinlik));
        kopya.setAttribute('aria-label', 'Bağlantıyı kopyala: ' + etkinlik.ad);
        qr.setAttribute('aria-label', 'QR göster: ' + etkinlik.ad);
        aksiyon.append(kopya, qr);
        li.append(dugum('strong', etkinlik.ad), aksiyon);
        ul.append(li);
      }
      bolum.append(ul);
    }
    fragment.append(bolum);
  }
  liste.replaceChildren(fragment);
  sonuc.textContent = secilen.length ? secilen.length + ' etkinlik gösteriliyor.' : 'Aramanıza uyan etkinlik bulunamadı.';
}

async function yukle() {
  eleman('yeniden').hidden = true;
  ara.disabled = true;
  sonuc.textContent = 'Etkinlikler yükleniyor…';
  try {
    const yanit = await fetch('../icerik-katalogu.json');
    if (!yanit.ok) throw new Error('Katalog yüklenemedi.');
    const katalog = await yanit.json();
    if (!Array.isArray(katalog.icerikler)) throw new Error('Katalog okunamadı.');
    icerikler = katalog.icerikler.filter(s => s && (s.gizli == null || s.gizli === false) && etkinlikYolu(s.yol) &&
        typeof s.ad === 'string' && typeof s.ders === 'string')
      .map(s => {
        const unite = typeof s.unite === 'string' && s.unite.trim() ? s.unite : 'Ünitesi belirtilmeyenler';
        return { yol:s.yol, ad:s.ad, ders:s.ders, unite, arama:duzelt([s.ad, s.ders, unite].join(' ')) };
      });
    ara.disabled = false;
    goster();
  } catch {
    sonuc.textContent = 'Etkinlik listesi açılmadı. Biraz sonra yeniden deneyin.';
    eleman('yeniden').hidden = false;
  }
}

ara.addEventListener('input', goster);
eleman('yeniden').addEventListener('click', yukle);
eleman('kapat').addEventListener('click', () => pencere.close());
eleman('qr-kopyala').addEventListener('click', () => void kopyala(acikAdres));
eleman('yazdir').addEventListener('click', () => window.print());
void yukle();
