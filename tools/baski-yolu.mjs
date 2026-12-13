// Baski/ klasör düzeni (öğretmenin kararı 2026-12-13): her konunun her şeyi bir arada.
//   Baski/<Ders adı>/<Konu>/  → kâğıt PDF'i, cevap anahtarı, tahta sürümü, defter notu, kes-yapıştır
// Ders adı Türkçe tam ad (Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İnsan Hakları, Trafik Güvenliği).
// Konu: konu dosyasındaki `konu`; yoksa `baslik`ın " — " öncesi ("Sebep mi, Amaç mı? — Ev Ödevi" → "Sebep mi, Amaç mı").
import path from 'node:path';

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
