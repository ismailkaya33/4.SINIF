// 2026-12-21: Bölme püf noktaları — 1 sayfa basılı hatırlatma kâğıdı (öğretmenin isteği). Öğrenci deftere yapıştırır.
// İçerik tahtadaki tools/tahta-sunum/mat-bolme-puf-noktalari.mjs ile aynı sırada ve aynı örneklerle; burada çözümler açık yazılı.
// Kazanım: M.4.1.5.1. Az mürekkep: ince çerçeve, dolgu yok.
const kutu = ic => `<div style="border:1.5px solid #555;border-radius:8px;padding:4px 7px;margin:3px 0">${ic}</div>`;
const ornek = ic => `<div style="margin:3px 0 0;padding-left:6px;border-left:3px solid #999">${ic}</div>`;
const katlar = d => `<div style="display:grid;grid-template-columns:repeat(3,auto);gap:2px 10px;margin:3px 0">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<span style="white-space:nowrap${k === 7 ? ';font-weight:700;text-decoration:underline' : ''}">${k} × ${d} = ${k * d}</span>`).join('')}</div>`;

export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  kazanimlar: ['M.4.1.5.1'],
  ders: 'Matematik',
  konu: 'Bölme İşlemi',
  baslik: 'Bölme Püf Noktaları',
  gorsel: true,
  sayfalar: [[
    { tur: 'html', genis: true, baslik: 'Bölmenin 4 adımı',
      html: kutu('<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 14px"><span><b>1. BÖL:</b> Aldığım sayının içinde bölen kaç kez var? Tahmin ederim.</span><span><b>2. ÇARP:</b> Tahminimi bölenle çarpıp altına yazarım.</span><span><b>3. ÇIKAR:</b> Çıkarırım; <b>kalan bölenden küçük</b> olmalı.</span><span><b>4. İNDİR:</b> Sıradaki basamağı indiririm, yeniden başlarım.</span></div>🔁 Böl → Çarp → Çıkar → İndir … basamak bitene kadar. Sonunda <b>sağlama</b> yaparım.') },

    { tur: 'html', baslik: 'Püf 1: Kaç basamak alacağım?',
      html: kutu('Bölen iki basamaklıysa bölünenin ilk <b>iki</b> basamağına bakarım. Bölenden <b>büyük ya da eşitse</b> iki basamak, <b>küçükse</b> üç basamak alırım.') +
        ornek('<b>89</b>3 : 38 → 89 ≥ 38, <b>89</b> alınır.<br><b>413</b> : 58 → 41 &lt; 58, <b>413</b> alınır.') },

    { tur: 'html', baslik: 'Püf 2: Bölenin katlarını yaz',
      html: kutu('Kenara bölenin 1’den 9’a kadar katlarını yazarım; tahmin kolaylaşır.') +
        ornek('168 : 24 = ?' + katlar(24) + '7 × 24 = 168 → 168 : 24 = <b>7</b>') },

    { tur: 'html', baslik: 'Püf 3: Böleni yuvarla, tahmin et',
      html: kutu('Böleni en yakın onluğa yuvarlarım, sonundaki sıfırı kapatırım, küçük bölme yaparım.') +
        ornek('<b>413 : 58</b> → 58 ≈ 60 → 41 : 6 ≈ <b>6</b><br>6 × 58 = 348, 413 − 348 = 65. 65 &gt; 58 → tahmin <b>küçük</b>, bir artırırım: <b>7</b>.<br>7 × 58 = 406, kalan 7 ✓') },

    { tur: 'html', baslik: 'Püf 4: Tahmin büyük gelirse',
      html: kutu('Çarpım aldığım sayıdan büyükse çıkarma yapılamaz: tahmini <b>bir azaltırım</b>. (Kalan bölene eşit ya da büyükse <b>artırırım</b>.)') +
        ornek('<b>245 : 41</b> → 41 ≈ 40 → 24 : 4 = 6<br>6 × 41 = 246 &gt; 245 ✗ → <b>5</b> denerim.<br>5 × 41 = 205, 245 − 205 = 40. 40 &lt; 41 ✓') },

    { tur: 'html', baslik: 'Püf 5: Ara sıfırı unutma',
      html: kutu('İndirdiğim sayı bölenden küçükse bölüme <b>0</b> yazarım, bir basamak daha indiririm.') +
        ornek('<b>2496 : 12</b> → 24 : 12 = 2, kalan 0. 9 iner: 9 &lt; 12 → bölüme <b>0</b>.<br>6 iner: 96 : 12 = 8. Bölüm <b>208</b>.<br>0’ı unutan 28 bulur: 28 × 12 = 336 ✗') },

    { tur: 'html', baslik: 'Püf 6: Bölüm kaç basamaklı?',
      html: kutu('İlk aldığım sayı bölüme <b>1 basamak</b> verir. Bölünende geride kalan <b>her rakam</b> 1 basamak daha ekler.') +
        ornek('<b>58</b>174 : 29 → 58 alınır, geride 3 rakam kaldı.<br>1 + 3 = <b>4 basamaklı</b>. Gerçekten 58174 : 29 = 2006 ✓') },

    { tur: 'html', baslik: 'Püf 7: Sağlama',
      html: kutu('İşlem bitince iki şeye bakarım: ✔ Kalan bölenden küçük mü?<br>✔ <b>Bölüm × Bölen + Kalan = Bölünen</b> mi?') +
        ornek('975 : 43 → bölüm 22, kalan 29<br>29 &lt; 43 ✓ &nbsp; 22 × 43 = 946, 946 + 29 = <b>975</b> ✓') },
    { tur: 'html', genis: true, baslik: 'Kendini dene: Püf noktalarını kullan',
      html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 18px;line-height:1.55">${[
        '7326 : 33 → İlk kaç basamak alınır? ______ &nbsp; Bölüm kaç basamaklı? ______',
        '621 : 69 → 69’u yuvarla: ______ &nbsp; İlk tahmin: ______ &nbsp; Doğrusu: ______',
        '3654 : 18 → Bölümde ara sıfır var mı? ______ &nbsp; Bölüm: ______',
        '864 : 27 = 32 → Sağlama: 32 × 27 = ______ &nbsp; Doğru mu? ______',
      ].map((s, i) => `<span><b>${'abcd'[i]})</b> ${s}</span>`).join('')}</div>`,
      anahtarHtml: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 18px;line-height:1.55;color:#c00">${[
        '7326 : 33 → 73 alınır (73 ≥ 33). 1 + 2 = <b>3 basamaklı</b> (222)',
        '621 : 69 → 70; 62 : 7 ≈ <b>8</b>; 8 × 69 = 552, kalan 69 → <b>9</b> (9 × 69 = 621)',
        '3654 : 18 → Evet: 36 : 18 = 2, 5 &lt; 18 → 0, 54 : 18 = 3 → <b>203</b>',
        '32 × 27 = <b>864</b> → Doğru ✓',
      ].map((s, i) => `<span><b>${'abcd'[i]})</b> ${s}</span>`).join('')}</div>` },
  ]],
};
