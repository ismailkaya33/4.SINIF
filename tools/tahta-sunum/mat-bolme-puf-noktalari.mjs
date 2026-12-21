// 2026-12-21: İki basamaklı sayıya bölmenin püf noktaları + adım adım çözüm (yalnız tahta; kâğıt basılmaz).
// Sıra = sınıfta anlatım sırası; örnekler "Bölme Çalıştırma Kâğıtları" (tools/etkinlik-sayfasi/mat-bolme-iki-basamakli-alistirma.mjs)
// ile aynı sayılardan seçildi. Kareli bloklarda "Sonraki adım" her basışta bir basamak ilerler, maskot açıklar.
const K = (ic, ek = '') => `<div style="font-size:1.25em;line-height:1.45;${ek}">${ic}</div>`;
const kutu = (renk, ic) => `<div style="border:3px solid ${renk};border-radius:16px;padding:.5em .8em;margin:.35em 0;background:#fff">${ic}</div>`;
const satirlar = (dizi, renk = '#1d4ed8') => dizi.map((x, i) => `<div style="display:flex;gap:.6em;align-items:baseline;margin:.25em 0"><b style="min-width:1.6em;height:1.6em;border-radius:50%;background:${renk};color:#fff;display:inline-grid;place-items:center">${i + 1}</b><span>${x}</span></div>`).join('');
const katlar = (d, vurgu) => `<div style="display:grid;grid-template-columns:repeat(3,auto);gap:.3em;margin:.3em auto;font-size:1.1em">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<span style="border:2px solid ${k === vurgu ? '#d97706' : '#94a3b8'};border-radius:10px;padding:.15em .5em;white-space:nowrap;${k === vurgu ? 'background:#fde68a;font-weight:700' : ''}">${k} × ${d} = ${k * d}</span>`).join('')}</div>`;

const KONU = {
  ders: 'Matematik', konu: 'Bölme İşlemi', baslik: 'Bölme Püf Noktaları', tahtaTur: 'adım adım çözüm',
  gorsel: true,
  sayfalar: [[
    { tur: 'html', baslik: 'Bölmenin 4 adımı', yonerge: 'Her bölmede bu döngü tekrar eder.',
      html: K(kutu('#1d4ed8', satirlar([
        '<b>BÖL:</b> Aldığım sayının içinde bölen kaç kez var? Tahmin et.',
        '<b>ÇARP:</b> Tahminimi bölenle çarp, altına yaz.',
        '<b>ÇIKAR:</b> Çıkar. <b>Kalan bölenden küçük</b> olmalı!',
        '<b>İNDİR:</b> Sıradaki basamağı aşağı indir, yeniden başla.',
      ])) + kutu('#16a34a', '🔁 Böl → Çarp → Çıkar → İndir … basamak bitene kadar. Sonunda <b>sağlama</b> yap.')) },

    { tur: 'html', baslik: 'Püf 1: Kaç basamak alacağım?', yonerge: 'Bölen iki basamaklıysa önce bölünenin ilk İKİ basamağına bak.',
      html: K(kutu('#7c3aed', 'İlk iki basamak bölenden <b>büyük ya da eşitse</b> → iki basamak al.<br>İlk iki basamak bölenden <b>küçükse</b> → üç basamak al.') +
        '<p style="margin:.4em 0">Hangisini alırız?</p><div style="display:flex;gap:2em;justify-content:center;font-size:1.3em"><b>893 : 38</b><b>413 : 58</b></div>'),
      anahtarHtml: K('<div style="display:flex;gap:2em;justify-content:center;font-size:1.15em"><span><b>89</b>3 : 38 → 89 ≥ 38, <b>89</b> alınır</span><span><b>413</b> : 58 → 41 &lt; 58, <b>413</b> alınır</span></div>') },
    { tur: 'kareli', baslik: 'Örnek: 893 : 38', islemler: ['893:38'] },

    { tur: 'html', baslik: 'Püf 2: Bölenin katlarını yanına yaz', yonerge: 'Bölen iki basamaklıysa kenara 1’den 9’a kadar katlarını yaz; tahmin kolaylaşır.',
      html: K('<div style="display:flex;gap:1.5em;align-items:center;justify-content:center"><div>' + katlar(24, 0) + '</div><div style="font-size:1.3em;white-space:nowrap">168 : 24 = ?<br><small>Listede 168’i bul!</small></div></div>'),
      anahtarHtml: K('<div style="display:flex;gap:1.5em;align-items:center;justify-content:center"><div>' + katlar(24, 7) + '</div><div style="font-size:1.3em;white-space:nowrap">7 × 24 = 168<br>168 : 24 = <b>7</b></div></div>'), tamCevap: true },
    { tur: 'kareli', baslik: 'Örnek: 168 : 24', islemler: ['168:24'] },

    { tur: 'html', baslik: 'Püf 3: Böleni yuvarla, tahmin et', yonerge: 'Böleni en yakın onluğa yuvarla, sıfırları kapat, küçük bölme yap.',
      html: K(kutu('#ea580c', '<b>413 : 58</b><br>58 → yaklaşık <b>60</b>. &nbsp; 41<s style="opacity:.5">3</s> : 6<s style="opacity:.5">0</s> → 41 : 6 ≈ ?')),
      anahtarHtml: K(kutu('#ea580c', '41 : 6 ≈ <b>6</b> → Dene: 6 × 58 = 348, 413 − 348 = <b>65</b>.<br>65, 58’den büyük! Tahmin <b>küçük</b> kaldı → bir artır: <b>7</b>.<br>7 × 58 = 406, kalan 7 ✓')) },
    { tur: 'kareli', baslik: 'Örnek: 413 : 58', islemler: ['413:58'] },

    { tur: 'html', baslik: 'Püf 4: Tahmin büyük gelirse', yonerge: 'Çarpım, aldığın sayıdan büyük çıkarsa çıkarma yapılamaz.',
      html: K(kutu('#dc2626', '<b>245 : 41</b><br>41 → yaklaşık 40. &nbsp; 24 : 4 = <b>6</b> diye tahmin ettik.<br>6 × 41 = ?')),
      anahtarHtml: K(kutu('#dc2626', '6 × 41 = <b>246</b> &gt; 245 → çıkarma yapılamaz! Tahmin <b>büyük</b> → bir azalt: <b>5</b>.<br>5 × 41 = 205, 245 − 205 = 40. Kalan 40 &lt; 41 ✓') +
        kutu('#16a34a', '📌 Çıkarma yapılamıyorsa → <b>azalt</b>. &nbsp; Kalan bölene eşit/büyükse → <b>artır</b>.')) },
    { tur: 'kareli', baslik: 'Örnek: 245 : 41', islemler: ['245:41'] },

    { tur: 'html', baslik: 'Püf 5: Ara sıfırı unutma', yonerge: 'İndirdiğin sayı bölenden küçükse bölüme 0 yaz, bir basamak daha indir.',
      html: K(kutu('#0891b2', '<b>2496 : 12</b><br>24 : 12 = 2, kalan 0. Sonra 9 inince elimizde <b>9</b> var.<br>9 içinde 12 var mı?')),
      anahtarHtml: K(kutu('#0891b2', 'Yok! Bölüme <b>0</b> yazarız, 6’yı da indiririz: 96 : 12 = 8.<br>Bölüm <b>208</b>. (0’ı unutan 28 bulur: 28 × 12 = 336 ≠ 2496 ✗)')) },
    { tur: 'kareli', baslik: 'Örnek: 2496 : 12', islemler: ['2496:12'] },

    { tur: 'html', baslik: 'Püf 6: Bölüm kaç basamaklı olacak?', yonerge: 'İşleme başlamadan bölümün basamak sayısını bul; sonunda kontrol et.',
      html: K(kutu('#7c3aed', 'İlk aldığın sayı bölümün <b>ilk basamağını</b> verir. Sonra bölünende kalan <b>her basamak</b> bölüme bir basamak daha ekler.') +
        '<div style="text-align:center;font-size:1.3em;margin:.4em 0"><b>58174 : 29</b> &nbsp; bölüm kaç basamaklı?</div>'),
      anahtarHtml: K(kutu('#7c3aed', '<b>58</b>174 → ilk alınan 58 bölüme 1 basamak verir; geride 3 basamak (1, 7, 4) kaldı → 1 + 3 = <b>4 basamaklı</b>.<br>Gerçekten: 58174 : 29 = <b>2006</b> ✓')) },
    { tur: 'kareli', baslik: 'Örnek: 58174 : 29', islemler: ['58174:29'] },

    { tur: 'html', baslik: 'Püf 7: Sağlama', yonerge: 'İşlem bitti mi? Bu iki kontrolü yap.',
      html: K(kutu('#16a34a', satirlar(['<b>Kalan bölenden küçük mü?</b>', '<b>Bölüm × Bölen + Kalan = Bölünen</b> mi?'], '#16a34a')) +
        '<div style="text-align:center;font-size:1.25em">975 : 43 → bölüm 22, kalan 29. Doğru mu?</div>'),
      anahtarHtml: K(kutu('#16a34a', '29 &lt; 43 ✓ &nbsp; 22 × 43 = 946, 946 + 29 = <b>975</b> ✓ Doğru!')) },
    { tur: 'kareli', baslik: 'Birlikte çözelim: 4592 : 68', islemler: ['4592:68'] },
    { tur: 'kareli', baslik: 'Birlikte çözelim: 47320 : 56', islemler: ['47320:56'] },
  ]],
};
// cevap açılınca soru da ekranda kalsın: anahtar = soru + cevap
for (const b of KONU.sayfalar[0]) if (b.anahtarHtml && !b.tamCevap) b.anahtarHtml = b.html + b.anahtarHtml;
export default KONU;
