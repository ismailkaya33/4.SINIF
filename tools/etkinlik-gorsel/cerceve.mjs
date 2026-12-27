export const GENISLIK = 202;
export const YUKSEKLIK = 110;

export const DERS_KISALTMALARI = Object.freeze({
  Turkce: 'TR', Matematik: 'MAT', Fen: 'FEN', Sosyal: 'SOS',
  Insanhaklari: 'HAK', Trafik: 'TRF', Oyunlar: 'OYN', GorselSanatlar: 'GRS', Muzik: 'MZK', Kitaplar: 'KTP'
});

const DERS_RENKLERI = Object.freeze({
  TR: '#3563c9', MAT: '#14846a', FEN: '#6a4fc6', SOS: '#c4601a',
  HAK: '#b83a62', TRF: '#9a6a00', OYN: '#4a58b8', SNT: '#8a3fb8',
  GRS: '#8a3fb8', MZK: '#1f7a8c', KTP: '#8a4b20'
});

export function cerceve(ders, sahne, kenarBosluklu = false) {
  if (!Object.hasOwn(DERS_RENKLERI, ders)) throw new Error(`Bilinmeyen ders kısaltması: ${ders}`);

  // Ders rengini beyazla açıp örneklerdeki gibi geniş, hafif asimetrik bir leke oluştur.
  const leke = '#' + DERS_RENKLERI[ders].slice(1).match(/../g).map(kanal =>
    Math.round(255 * 0.87 + parseInt(kanal, 16) * 0.13).toString(16).padStart(2, '0')
  ).join('');
  const lekeDonusumu = kenarBosluklu ? ' transform="translate(0 12) scale(1 .78)"' : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${GENISLIK}" height="${YUKSEKLIK}" viewBox="0 0 ${GENISLIK} ${YUKSEKLIK}">
  <rect width="${GENISLIK}" height="${YUKSEKLIK}" fill="#ffffff"/>
  <path d="M30 59C29 31 55 5 94 2c42-3 76 18 78 49 3 31-24 57-65 58C66 110 32 92 30 59Z" fill="${leke}"${lekeDonusumu}/>
  <g fill="${DERS_RENKLERI[ders]}">${sahne}</g>
</svg>`;
}
