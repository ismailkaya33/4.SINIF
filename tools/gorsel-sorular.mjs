// 4/D — Görsel soru türleri (öğretmenin isteği, 2026-12-05): labirent, şifre çözme, gizli resim.
// Kâğıt (etkinlik-sayfasi-yap.mjs) ve tahta (tahta-sunum-yap.mjs) yerleşimi BURADAN alır: ikisi hep aynı çıkar.
// Her basımda aynı sonuç (tohumlu rastgele).

function zar(tohum) {
  let h = 2166136261; for (const ch of String(tohum)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}
function tekrarYok(b, ad) { // aynı yazı iki kutuda olursa öğrenci şaşırır
  const say = new Map(); [...b.dogru, ...b.yanlis].forEach(x => say.set(String(x), (say.get(String(x)) || 0) + 1));
  const cift = [...say].filter(([, n]) => n > 1).map(([x]) => x);
  if (cift.length) throw new Error(`${ad} (“${b.baslik || ''}”): aynı kutu birden çok kez var → ${cift.join(', ')}`);
}
function kar(dizi, r) { const a = dizi.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- labirent: yalnız doğru kutulardan geçerek GİRİŞ'ten ÇIKIŞ'a ----------
// { tur:'labirent', dogru:[yol üstündekiler, sırayla], yanlis:[tuzaklar], sutun?:5, satir?:4 }
// Yol sol üstten sağ alta gider; yolun kendine değen kısa yolu yoktur (tek doğru yol).
export function labirentKur(b) {
  const C = b.sutun || 5, R = b.satir || 4, L = b.dogru.length;
  const hata = m => { throw new Error(`Labirent (“${b.baslik || ''}”): ${m}`); };
  tekrarYok(b, 'Labirent');
  if (L < R + C - 1) hata(`${L} doğru kutu az; ${C}×${R} ızgarada en az ${R + C - 1} gerekir`);
  if ((L - (R + C - 1)) % 2) hata(`doğru kutu sayısı ${L}; bu ızgarada tek/çift uymuyor, bir tane ekleyin ya da çıkarın`);
  if (b.yanlis.length < R * C - L) hata(`${R * C - L} yanlış kutu gerekir, ${b.yanlis.length} verildi`);
  const r = zar(JSON.stringify(b.dogru)); let adim = 0;
  const yol = [[0, 0]], icinde = new Set(['0,0']);
  const kom = ([y, x]) => [[y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]].filter(([a, c]) => a >= 0 && c >= 0 && a < R && c < C);
  const ara = () => {
    if (++adim > 400000) return false;
    const son = yol[yol.length - 1];
    if (yol.length === L) return son[0] === R - 1 && son[1] === C - 1;
    const kalan = L - yol.length;
    for (const h of kar(kom(son), r)) {
      const k = h.join(',');
      if (icinde.has(k)) continue;
      if (kom(h).some(n => icinde.has(n.join(',')) && n.join(',') !== son.join(','))) continue; // kestirme olmasın
      if (Math.abs(R - 1 - h[0]) + Math.abs(C - 1 - h[1]) > kalan - 1) continue;
      if (h[0] === R - 1 && h[1] === C - 1 && kalan !== 1) continue;
      yol.push(h); icinde.add(k);
      if (ara()) return true;
      yol.pop(); icinde.delete(k);
    }
    return false;
  };
  if (!ara()) hata(`${L} kutuluk yol kurulamadı; doğru sayısını azaltın ya da ızgarayı büyütün`);
  const hucre = Array.from({ length: R }, () => Array(C).fill(''));
  yol.forEach(([y, x], i) => { hucre[y][x] = b.dogru[i]; });
  const tuzak = kar(b.yanlis.slice(0, R * C - L), r); let t = 0;
  for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) if (!icinde.has(y + ',' + x)) hucre[y][x] = tuzak[t++];
  return { R, C, hucre, yol: icinde };
}

// ---------- şifre: her doğru seçeneğin harfi gizli kelimeyi verir ----------
// { tur:'sifre', kelime:'KURT', sorular:[{ s, sec:[...], d: doğruSıra }] }  (soru sayısı = harf sayısı)
const ABC = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
export function sifreKur(b) {
  const harfler = [...b.kelime.toLocaleUpperCase('tr').replace(/\s/g, '')];
  if (harfler.length !== b.sorular.length) throw new Error(`Şifre: “${b.kelime}” ${harfler.length} harf, ${b.sorular.length} soru var; eşit olmalı`);
  const r = zar(b.kelime + JSON.stringify(b.sorular));
  const sorular = b.sorular.map((q, i) => {
    const kullan = new Set([harfler[i]]);
    const sec = q.sec.map((metin, j) => {
      if (j === q.d) return { metin, harf: harfler[i], dogru: true };
      let h; do { h = ABC[Math.floor(r() * ABC.length)]; } while (kullan.has(h)); kullan.add(h);
      return { metin, harf: h, dogru: false };
    });
    return { s: q.s, sec };
  });
  return { harfler, sorular };
}

// ---------- gizli resim: doğru kutuları boya, resim çıksın ----------
// { tur:'resim', sekil:'kalp'|'onay'|'ev'|'ok'|'gulen'|'yildiz', desen?:['.XX..'], dogru:[...], yanlis:[...] }
export const DESEN = {
  kalp: ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'],
  onay: ['......X', '.....XX', 'X...XX.', 'XX.XX..', '.XXX...', '..X....'],
  ev: ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '.XX.XX.', '.XX.XX.'],
  ok: ['...X...', '..XXX..', '.X.X.X.', '...X...', '...X...', '...X...'],
  gulen: ['.......', '.X...X.', '.X...X.', '.......', 'X.....X', '.XXXXX.'],
  yildiz: ['...X...', 'XXXXXXX', '.XXXXX.', '..XXX..', '.XX.XX.', 'X.....X'],
};
export function resimKur(b) {
  const desen = b.desen || DESEN[b.sekil];
  if (!desen) throw new Error(`Gizli resim: “${b.sekil}” şekli yok (${Object.keys(DESEN).join(', ')})`);
  tekrarYok(b, 'Gizli resim');
  const R = desen.length, C = desen[0].length;
  const bir = desen.join('').split('').filter(c => c === 'X').length, sifir = R * C - bir;
  if (b.dogru.length !== bir || b.yanlis.length !== sifir)
    throw new Error(`Gizli resim (${b.sekil || 'desen'}): ${bir} doğru ve ${sifir} yanlış kutu gerekir; ${b.dogru.length} doğru, ${b.yanlis.length} yanlış verildi`);
  const r = zar(JSON.stringify([b.dogru, b.yanlis]));
  const d = kar(b.dogru, r), y = kar(b.yanlis, r); let i = 0, j = 0;
  const boya = new Set();
  const hucre = desen.map((s, a) => [...s].map((c, x) => { if (c === 'X') { boya.add(a + ',' + x); return d[i++]; } return y[j++]; }));
  return { R, C, hucre, boya };
}

export const GORSEL_TUR_AD = { labirent: 'Labirent', sifre: 'Şifre çözme', resim: 'Gizli resim' };
