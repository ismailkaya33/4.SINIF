/** 4/D öğrenci projesi: "📊 Aylık Portal Karnem" — öğrencinin YALNIZ kendi aylık portal özeti.
 *
 * Plan: docs/plan-aylik-portal-karnesi.md. Plandaki "her ay TSV yapıştır" akışı YAPILMADI:
 * gereken her şey zaten tabloda duruyor, karne istendiği anda hesaplanıyor. Böylece ay sonunda
 * öğretmene de Claude'a da iş düşmüyor ve karne her zaman güncel.
 *
 * Okunan sayfalar (yeni veri TOPLANMAZ, var olanın özeti gösterilir):
 *   ETKINLIK_SONUCLARI  B OgrenciNo | C Etkinlik | E Dogru | G Toplam | K KayitZamani
 *   DEFTER_TAMAMLAMA    A OgrenciNo | B NotKimligi | C TamamlamaZamani
 *
 * Sınıf sıralaması, başka öğrenciyle kıyas ve öğretmen notu YOKTUR (2026-11-30 öğretmen kararı).
 * Doğruluk hem yüzde hem sözle verilir: >=85 "Harika", 70-84 "İyi", <70 "Biraz daha tekrar".
 */
const KARNE_AY_SAYISI_ = 12;
const KARNE_ZAYIF_SINIR_ = 70;
const KARNE_ZAYIF_EN_COK_ = 3;
const KARNE_AY_ADLARI_ = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
/** Uzun ders adları karta sığmıyor. */
const KARNE_DERS_KISA_ = Object.freeze({
  'İnsan Hakları, Yurttaşlık ve Demokrasi': 'İnsan Hakları',
  'Trafik Güvenliği': 'Trafik',
  'Birlikte Okuduklarımız': 'Kitaplarımız'
});

function karneAyAnahtari_(t) {
  return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2);
}

function karneAyAdi_(anahtar) {
  const p = String(anahtar).split('-');
  const ay = Number(p[1]);
  return (KARNE_AY_ADLARI_[ay - 1] || '') + ' ' + p[0];
}

function karneGunAnahtari_(t) {
  return t.getFullYear() + '-' + t.getMonth() + '-' + t.getDate();
}

function karneTarih_(v) {
  const t = v instanceof Date ? v : new Date(v);
  return isNaN(t.getTime()) ? null : t;
}

function karneYuzde_(dogru, toplam) {
  return toplam > 0 ? Math.max(0, Math.min(100, Math.round((dogru * 100) / toplam))) : 0;
}

function karneSoz_(yuzde) {
  if (yuzde >= 85) return 'Harika';
  if (yuzde >= KARNE_ZAYIF_SINIR_) return 'İyi';
  return 'Biraz daha tekrar';
}

function karneDersAdi_(id) {
  const tanim = typeof SONUC_IZINLI_ETKINLIKLER_ !== 'undefined' ? SONUC_IZINLI_ETKINLIKLER_[id] : null;
  const konu = tanim ? String(tanim.konu || '') : '';
  if (!konu) return '';
  return KARNE_DERS_KISA_[konu] || konu;
}

function karneKazanim_(id) {
  const tanim = typeof SONUC_IZINLI_ETKINLIKLER_ !== 'undefined' ? SONUC_IZINLI_ETKINLIKLER_[id] : null;
  const k = tanim ? String(tanim.kazanim || '') : '';
  return k.length > 60 ? k.slice(0, 57) + '…' : k;
}

/** Boş ay kaydı. */
function karneAyKutusu_() {
  return {gunler: {}, etkinlikler: {}, defter: 0};
}

/** Bir ayın ham kaydını karta hazır özete çevirir. */
function karneAyOzeti_(anahtar, kutu) {
  let dogru = 0, toplam = 0;
  const dersler = {};
  const zayiflar = [];
  Object.keys(kutu.etkinlikler).forEach(function (id) {
    const e = kutu.etkinlikler[id];
    dogru += e.dogru;
    toplam += e.toplam;
    const ders = karneDersAdi_(id);
    if (ders) {
      const d = dersler[ders] || (dersler[ders] = {dogru: 0, toplam: 0});
      d.dogru += e.dogru;
      d.toplam += e.toplam;
    }
    const y = karneYuzde_(e.dogru, e.toplam);
    // ders/kazanim yalnız yedek ad içindir: etkinliğin adı tarayıcıdaki listede yoksa kullanılır.
    if (e.toplam > 0 && y < KARNE_ZAYIF_SINIR_) zayiflar.push({id: id, yuzde: y, ders: ders, kazanim: karneKazanim_(id)});
  });
  const dersListesi = Object.keys(dersler).map(function (ad) {
    return {ders: ad, yuzde: karneYuzde_(dersler[ad].dogru, dersler[ad].toplam)};
  }).sort(function (a, b) { return b.yuzde - a.yuzde; });
  zayiflar.sort(function (a, b) { return a.yuzde - b.yuzde; });
  const yuzde = karneYuzde_(dogru, toplam);
  return {
    ay: anahtar,
    ayAdi: karneAyAdi_(anahtar),
    gun: Object.keys(kutu.gunler).length,
    etkinlik: Object.keys(kutu.etkinlikler).length,
    defter: kutu.defter,
    yuzde: yuzde,
    soz: karneSoz_(yuzde),
    olcum: toplam,
    dersler: dersListesi,
    tekrar: zayiflar.slice(0, KARNE_ZAYIF_EN_COK_)
  };
}

/** Tarayıcıdan çağrılır: yalnız oturumu açık öğrencinin kendi karnesi (en yeni ay önce, en çok 12). */
function portalKarnem(token) {
  const oturum = oturumKaydi_(token);
  const ogrenci = oturum ? kayitNoIle_(oturum.no) : null;
  if (!ogrenci) return {basarili: false, aylar: []};
  const no = String(ogrenci.no).trim();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aylar = {};

  const sonuc = ss.getSheetByName(SONUC_SAYFASI_ADI_);
  if (sonuc && sonuc.getLastRow() > 1) {
    const rows = sonuc.getRange(2, 1, sonuc.getLastRow() - 1, 11).getValues();
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (String(r[1]).replace(/^'/, '').trim() !== no) continue;
      const t = karneTarih_(r[10]);
      if (!t) continue;
      const kutu = aylar[karneAyAnahtari_(t)] || (aylar[karneAyAnahtari_(t)] = karneAyKutusu_());
      kutu.gunler[karneGunAnahtari_(t)] = 1;
      const id = String(r[2]).trim();
      if (!id) continue;
      const e = kutu.etkinlikler[id] || (kutu.etkinlikler[id] = {dogru: 0, toplam: 0});
      const d = Number(r[4]), tp = Number(r[6]);
      if (Number.isFinite(d) && d >= 0) e.dogru += d;
      if (Number.isFinite(tp) && tp >= 0) e.toplam += tp;
    }
  }

  const defter = ss.getSheetByName(DEFTER_DURUM_SAYFA_);
  if (defter && defter.getLastRow() > 1) {
    const rows = defter.getRange(2, 1, defter.getLastRow() - 1, 3).getValues();
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (String(r[0]).replace(/^'/, '').trim() !== no) continue;
      const t = karneTarih_(r[2]);
      if (!t) continue;
      const kutu = aylar[karneAyAnahtari_(t)] || (aylar[karneAyAnahtari_(t)] = karneAyKutusu_());
      kutu.gunler[karneGunAnahtari_(t)] = 1;
      kutu.defter++;
    }
  }

  const siraliAylar = Object.keys(aylar).sort().reverse().slice(0, KARNE_AY_SAYISI_);
  const ozetler = siraliAylar.map(function (a) { return karneAyOzeti_(a, aylar[a]); });
  // Geçen aya göre yön: yalnız iki ayda da ölçüm varsa.
  for (let i = 0; i < ozetler.length; i++) {
    const onceki = ozetler[i + 1];
    if (!onceki || !ozetler[i].olcum || !onceki.olcum) { ozetler[i].yon = ''; continue; }
    const fark = ozetler[i].yuzde - onceki.yuzde;
    ozetler[i].yon = fark > 2 ? 'yukari' : (fark < -2 ? 'asagi' : 'ayni');
    ozetler[i].fark = Math.abs(fark);
  }
  return {basarili: true, aylar: ozetler};
}
