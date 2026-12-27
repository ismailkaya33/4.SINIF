// KUTUPHANE_TASARIMI §7.1: paket ve etkinlik adresleri aynı yol kuralını kullanır.
export const PORTAL_SITE = 'https://ismailkaya33.github.io/4.SINIF/';
export const DERS_KLASORLERI = Object.freeze([
  'Turkce', 'Matematik', 'Fen', 'Sosyal', 'Insanhaklari', 'Trafik', 'Oyunlar', 'GorselSanatlar', 'Muzik', 'Kitaplar'
]);

export function etkinlikYolu(yol) {
  if (typeof yol !== 'string') return false;
  const [klasor, dosya, ...kalan] = yol.split('/');
  return DERS_KLASORLERI.includes(klasor) && !kalan.length &&
    typeof dosya === 'string' && /^[\p{L}\p{N}_-][\p{L}\p{M}\p{N}_.-]*\.html(?![\s\S])/u.test(dosya);
}

export function paketYolu(yol) {
  if (!etkinlikYolu(yol)) throw new Error('Etkinlik adresi geçerli değil.');
  return 'paket/' + yol.slice(0, -5) + '.json';
}

export function paketAdresi(yol) {
  return PORTAL_SITE + paketYolu(yol);
}
