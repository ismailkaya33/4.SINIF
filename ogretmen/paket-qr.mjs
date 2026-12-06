import qrcode from './vendor/qrcode.mjs';
import { paketAdresi } from '../tools/paket-adresi.mjs';

// Dosya adı Türkçe harf içerdiğinde de adresi kayıpsız UTF-8 byte olarak kodlar.
qrcode.stringToBytes = metin => Array.from(new TextEncoder().encode(metin));
export const QR_KENAR = 4;
export const QR_DUZELTME = 'M';

export function etkinlikQr(yol) {
  const adres = paketAdresi(yol);
  const qr = qrcode(0, QR_DUZELTME);
  qr.addData(adres, 'Byte');
  qr.make();
  const modules = qr.getModuleCount();
  let cizim = '';
  for (let row = 0; row < modules; row++) {
    for (let col = 0; col < modules; col++) {
      if (qr.isDark(row, col)) cizim += 'M' + (col + QR_KENAR) + ' ' + (row + QR_KENAR) + 'h1v1h-1z';
    }
  }
  return { adres, cizim, toplamModul: modules + 2 * QR_KENAR };
}
