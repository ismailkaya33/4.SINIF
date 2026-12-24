// Tahta sürümü: Baski/_Kaynaklar/Matematik/Toplama ve Çıkarma Problemleri/kaynak/problem-atolyesi-semayla-coz.html
// Kâğıttaki örnek, öğrenci şemaları ve cevap anahtarı kullanılır (yalnız tahta).
const ORNEK = `<svg viewBox="0 0 180 26" style="width:min(100%,44em)" role="img" aria-label="İki parçadan oluşan bir bütün. Parçalardan biri soru işaretiyle gösterilmiş.">
  <rect x="2" y="9" width="70" height="14" fill="#ddd" stroke="#111" stroke-width="1.3"/>
  <rect x="72" y="9" width="50" height="14" fill="#fff" stroke="#111" stroke-width="1.3"/>
  <text x="37" y="20" font-size="9" text-anchor="middle">parça</text>
  <text x="97" y="20" font-size="10" text-anchor="middle" font-weight="bold">?</text>
  <path d="M2 6 V3 H122 V6" fill="none" stroke="#111" stroke-width="1"/>
  <text x="150" y="20" font-size="9" text-anchor="middle">← bütün</text>
</svg>`;
const DEFTER = `<svg viewBox="0 0 200 80" role="img" aria-label="Bütün ve üç boş parça: Pazartesi, Salı, Kalan.">
  <path d="M4 18 V10 H196 V18" fill="none" stroke="#111" stroke-width="1.3"/>
  <rect x="80" y="0" width="40" height="12" fill="#fff"/>
  <rect x="82" y="1" width="36" height="11" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="2 2"/>
  <rect x="4" y="22" width="56" height="26" fill="#ddd" stroke="#111" stroke-width="1.5"/>
  <rect x="60" y="22" width="70" height="26" fill="#ddd" stroke="#111" stroke-width="1.5"/>
  <rect x="130" y="22" width="66" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/>
  <text x="32" y="62" font-size="9" text-anchor="middle">Pazartesi</text>
  <text x="95" y="62" font-size="9" text-anchor="middle">Salı</text>
  <text x="163" y="62" font-size="9" text-anchor="middle">Kalan</text>
  <g fill="none" stroke="#111" stroke-width="1" stroke-dasharray="2 2">
    <rect x="12" y="66" width="40" height="12"/><rect x="75" y="66" width="40" height="12"/><rect x="143" y="66" width="40" height="12"/>
  </g>
</svg>`;
const KUMBARA = `<svg viewBox="0 0 200 80" role="img" aria-label="Ece, Ali ve Can için boş şerit çizgileri.">
  <text x="2" y="18" font-size="11" font-weight="bold">Ece</text>
  <text x="2" y="44" font-size="11" font-weight="bold">Ali</text>
  <text x="2" y="70" font-size="11" font-weight="bold">Can</text>
  <g stroke="#bbb"><line x1="34" y1="22" x2="198" y2="22"/><line x1="34" y1="48" x2="198" y2="48"/><line x1="34" y1="74" x2="198" y2="74"/></g>
  <line x1="34" y1="2" x2="34" y2="78" stroke="#111" stroke-width="1.3"/>
</svg>`;
const ZINCIR = `<svg viewBox="0 0 200 50" role="img" aria-label="Bilinmeyen sayıdan 1 486 çıkar, boş kutuya 739 ekle, 2 005'e ulaş.">
  <defs><marker id="sema-oku" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#111"/></marker></defs>
  <rect x="2" y="16" width="40" height="22" rx="4" fill="#fff" stroke="#111" stroke-width="1.5" stroke-dasharray="3 2"/>
  <text x="22" y="32" font-size="13" text-anchor="middle" font-weight="bold">?</text>
  <line x1="44" y1="27" x2="76" y2="27" stroke="#111" stroke-width="1.3" marker-end="url(#sema-oku)"/>
  <text x="60" y="12" font-size="9" text-anchor="middle" font-weight="bold">− 1 486</text>
  <rect x="80" y="16" width="40" height="22" rx="4" fill="#fff" stroke="#111" stroke-width="1.5"/>
  <line x1="122" y1="27" x2="154" y2="27" stroke="#111" stroke-width="1.3" marker-end="url(#sema-oku)"/>
  <text x="138" y="12" font-size="9" text-anchor="middle" font-weight="bold">+ 739</text>
  <rect x="158" y="16" width="40" height="22" rx="4" fill="#ddd" stroke="#111" stroke-width="1.5"/>
  <text x="178" y="32" font-size="11" text-anchor="middle" font-weight="bold">2 005</text>
</svg>`;

export default {
  ders: 'Matematik', konu: 'Toplama ve Çıkarma Problemleri', baslik: 'Problem Atölyesi: Şemayla Çöz', tahtaTur: 'etkinlik',
  sayfalar: [[
    { tur: 'html', baslik: 'Şerit şema',
      yonerge: '**Şerit şema** problemi resme çevirir: uzun şerit **bütün**, bölmeler **parçalar**dır. Bilmediğin yere **?** yaz.',
      html: ORNEK },
    { tur: 'problem', baslik: '1 Şemayı tamamla', ustHtml: DEFTER, ustYan: true, sorular: [{
      s: 'Kırtasiyede 2 400 defter vardı. Pazartesi 385 defter, salı ise pazartesiden 127 **fazla** defter satıldı. Çarşamba 600 defter daha geldi. Kırtasiyede şimdi kaç defter var?',
      cozum: 'Salı: 385 + 127 = 512. Satılan: 385 + 512 = 897. Kalan: 2 400 − 897 = 1 503. Gelenle: 1 503 + 600 = 2 103',
      cevap: '2 103 defter',
    }] },
    { tur: 'problem', baslik: '2 Şemayı kendin çiz', ustHtml: KUMBARA, ustYan: true, sorular: [{
      s: "Ece'nin kumbarasında 1 275 TL var. Ali'nin parası Ece'ninkinden 348 TL **az**, Can'ınki ise Ali'ninkinden 519 TL **fazla**. Üçünün **toplam** kaç TL'si var?",
      cozum: 'Ali: 1 275 − 348 = 927. Can: 927 + 519 = 1 446. Toplam: 1 275 + 927 + 1 446 = 3 648',
      cevap: '3 648 TL',
    }] },
    { tur: 'problem', baslik: '3 Tersine düşün — a)', ustHtml: ZINCIR, ustYan: true, sorular: [{
      s: 'Bir sayıdan 1 486 çıkarıp sonuca 739 ekledik, 2 005 bulduk. **a)** Baştaki sayı kaçtır?',
      cozum: '2 005 − 739 = 1 266. 1 266 + 1 486 = 2 752. Sağlama: 2 752 − 1 486 + 739 = 2 005',
      cevap: '2 752',
    }] },
    { tur: 'yaz', baslik: '3 Tersine düşün — b)', ustHtml: ZINCIR, ustYan: true, sorular: [{
      s: '**b)** Bu zincire uyan bir problem yaz.',
      cevap: "Elif'in parasından 1 486 TL harcandı, sonra 739 TL harçlık aldı; 2 005 TL'si oldu. Başta kaç TL'si vardı?",
    }] },
  ]],
};
