// Baski/ klasör düzeni (öğretmenin kararı 2026-12-13; kaynaklar 2026-12-22'den beri ayrı): her konunun her şeyi bir arada.
//   Baski/<Ders adı>/<Konu>/  → kâğıt PDF'i, cevap anahtarı, tahta sürümü, defter notu, kes-yapıştır
// Ders adı Türkçe tam ad (Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İnsan Hakları, Trafik Güvenliği).
// Konu: konu dosyasındaki `konu`; yoksa `baslik`ın " — " öncesi ("Sebep mi, Amaç mı? — Ev Ödevi" → "Sebep mi, Amaç mı").
// Kaynaklar konu klasörünün DIŞINDA (öğretmenin kararı 2026-12-22): HTML kaynakları, tek resimler, Codex istemleri
//   Baski/<Ders adı>/<Konu>/{kaynak,resim,defter notu}/…  →  Baski/_Kaynaklar/<Ders adı>/<Konu>/{kaynak,resim,defter notu}/…
// Konu klasörünün üstünde yalnız öğretmenin dosyaları kalır; numaralama tools/baski-sira.json ile (baski-duzenle.mjs).
import fs from 'node:fs';
import path from 'node:path';

export const KAYNAK = '_Kaynaklar';
// Baski/ altındaki bir yolu (klasör ya da dosya) _Kaynaklar karşılığına çevirir; zaten oradaysa aynen döner.
export function kaynakKlasoru(yol) {
  const p = path.resolve(yol).split(path.sep), i = p.lastIndexOf('Baski');
  if (i < 0 || p[i + 1] === KAYNAK || p.length < i + 2) return path.resolve(yol);
  return [...p.slice(0, i + 1), KAYNAK, ...p.slice(i + 1)].join(path.sep);
}
// Konu dosyalarında eski yol (Baski/<Ders>/<Konu>/resim/…) kalmışsa _Kaynaklar'daki dosyayı bulur.
export function kaynakYolu(KOK, yol) {
  const tam = path.resolve(KOK, yol);
  if (fs.existsSync(tam)) return tam;
  const yeni = kaynakKlasoru(tam);
  return fs.existsSync(yeni) ? yeni : tam;
}

export const DERS_AD = Object.freeze({
  Turkce: 'Türkçe', Matematik: 'Matematik', Fen: 'Fen Bilimleri', Sosyal: 'Sosyal Bilgiler',
  Insanhaklari: 'İnsan Hakları', Trafik: 'Trafik Güvenliği',
});

// Windows dosya adında olmayan işaretler atılır; tire benzerleri " - " olur.
export const dosyaAdi = s => String(s).replace(/\*\*|__/g, '').replace(/\s*[—–]\s*/g, ' - ')
  .replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().replace(/[ .]+$/, '');

export const konuAdi = k => dosyaAdi(k.konu || String(k.baslik).split(/\s+[—–]\s+/)[0]);

export const konuKlasoru = (KOK, k) => path.join(KOK, 'Baski', DERS_AD[k.ders] || k.ders, konuAdi(k));

// Aynı konudaki dosyaların adları: "<Başlık> (<tür>).pdf", "(<tür> - cevap anahtarı).pdf", "(<tür> - tahta).html"
export const ciktiAdi = k => `${dosyaAdi(k.tahtaAd || k.baslik)} (${k.tahtaTur || 'etkinlik'}`;
