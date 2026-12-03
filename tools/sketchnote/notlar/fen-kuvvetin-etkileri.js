// Fen — Kuvvetin Etkileri: 3 alt konu (öğretmen onayladı 2026-11-13; kazanım kodları doğrulanmalı).
// 6 görselin hepsi kodla, minimalist çizgi tarzında (öğretmenin kararı 2026-12-03; 2026-11-21'deki ChatGPT karikatür
// resimleri yerine). Çizgi insan, az ve büyük öğe, beyaz zemin. Renk: kuvvet oku kırmızı — siyah-beyaz baskıda da
// kalın okla okunur, renkli basmak gerekmez.

// --- ortak küçük çizimler (S = çizim bağlamı) ---
function kisi(S, p) {   // çizgi insan: bas (baş merkezi), boyun, kalca, omuz, dirsek1/el1, dirsek2/el2, diz1/ayak1, diz2/ayak2
  const { rc, o, ekle } = S, c = (n) => ekle(rc.linearPath(n, o({ strokeWidth: 3.2, roughness: 0.5 })));
  ekle(rc.circle(p.bas[0], p.bas[1], 42, o({ strokeWidth: 2.8, roughness: 0.5 })));
  c([p.boyun, p.kalca]);
  c([p.omuz, p.dirsek1, p.el1]); c([p.omuz, p.dirsek2, p.el2]);
  c([p.kalca, p.diz1, p.ayak1]); c([p.kalca, p.diz2, p.ayak2]);
}
function kuvvetOku(S, x1, y1, x2, y2, yaziY) {   // kalın kırmızı düz ok + "kuvvet" yazısı
  const { rc, o, ekle, yazi } = S, R = Sketchnote.R, renk = S.m(R.kirmizi);
  ekle(rc.line(x1, y1, x2, y2, o({ stroke: renk, strokeWidth: 5, roughness: 0.4 })));
  const aci = Math.atan2(y2 - y1, x2 - x1), u = 22;
  for (const d of [0.5, -0.5]) ekle(rc.line(x2, y2, x2 - u * Math.cos(aci + d), y2 - u * Math.sin(aci + d), o({ stroke: renk, strokeWidth: 5, roughness: 0.4 })));
  if (yaziY !== undefined) yazi((x1 + x2) / 2, yaziY, 'kuvvet', 19, { class: 'kalin', 'text-anchor': 'middle', fill: renk });
}
function zemin(S, x1, x2, y = 290) { S.ekle(S.rc.line(x1, y, x2, y, S.o({ strokeWidth: 1.6, roughness: 0.8, stroke: Sketchnote.R.gri }))); }
function ayrac(S) { S.ekle(S.rc.line(255, 20, 255, 300, S.o({ strokeWidth: 1.4, strokeLineDash: [6, 6], roughness: 0.3, stroke: Sketchnote.R.gri }))); }
function etiket(S, t, x = 255, boy = 20) {
  S.yazi(x, 338, t, boy, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(Sketchnote.R.lacivert) });
}
function baslik(S, t, x = 255) {
  S.yazi(x, 40, t, 26, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(Sketchnote.R.lacivert) });
}

Sketchnote.defterNotu({
  baslik: 'KUVVETİN ETKİLERİ',
  bloklar: [
    { konu: '1. Kuvvet nedir?' },
    { madde: 'Bir cismi hareket ettirmek, durdurmak ya da şeklini değiştirmek için uygulanan **itme** ya da **çekme** etkisine **kuvvet** denir.' },
    { madde: 'Kuvveti **göremeyiz**; ama cisimler üzerindeki **etkilerini** görebiliriz.' },
    { madde: '**İtme:** Kuvvet cismi bizden **uzaklaştırır**. Kapıyı kapatmak, alışveriş arabasını sürmek, topa vurmak itmedir.' },
    { madde: '**Çekme:** Kuvvet cismi bize **yaklaştırır**. Çekmeceyi açmak, ipi çekmek, kovayı kuyudan çekmek çekmedir.' },
    { gorseller: [1, 2] },

    { konu: '2. Kuvvetin harekete etkisi' },
    { madde: 'Kuvvet **duran** bir cismi **hareket ettirir**: Duran topa vurunca top hareket eder.' },
    { madde: 'Kuvvet **hareket eden** bir cismi **durdurur**: Kaleci gelen topu tutar.' },
    { madde: 'Kuvvet hareket eden cismi **hızlandırır** ya da **yavaşlatır**: Salıncağı ittikçe salıncak hızlanır; fren, bisikleti yavaşlatır.' },
    { madde: 'Kuvvet hareket eden cismin **yönünü değiştirir**: Raket, gelen tenis topunu geri gönderir.' },
    { gorseller: [3, 4] },

    { konu: '3. Kuvvetin şekle etkisi' },
    { madde: 'Kuvvet bazı cisimlerin **şeklini değiştirir**: oyun hamurunu sıkmak, kâğıdı buruşturmak, süngeri sıkmak.' },
    { madde: 'Sünger, yay ve lastik top gibi cisimler kuvvet kalkınca **eski şekline döner**.' },
    { madde: 'Oyun hamuru, buruşturulmuş kâğıt ve ezilmiş teneke kutu ise eski şekline **dönmez**.' },
    { dikkat: 'Bir cisme kuvvet uygulanınca birden fazla etki görülebilir. Futbol topuna vurunca top hem **hareket eder** hem de bir an **şekli değişir**.' },
    { gorseller: [5, 6] },
  ],

  gorseller: [
    // 1 — İtme: öne eğilmiş çocuk alışveriş arabasını iter; kuvvet oku arabadan uzağa
    { ad: 'İtme', ciz(S) {
      const { rc, o, ekle } = S;
      baslik(S, 'İTME');
      zemin(S, 30, 480);
      kisi(S, { bas: [118, 112], boyun: [128, 136], kalca: [104, 206], omuz: [126, 146],
        dirsek1: [160, 164], el1: [196, 166], dirsek2: [156, 172], el2: [194, 172],
        diz1: [90, 248], ayak1: [62, 290], diz2: [134, 248], ayak2: [146, 290] });
      // alışveriş arabası: tutamak, sepet, alt çubuk, tekerlekler
      ekle(rc.linearPath([[192, 168], [212, 170], [236, 256]], o({ strokeWidth: 3, roughness: 0.5 })));
      ekle(rc.polygon([[214, 182], [396, 182], [378, 246], [234, 246]], o({ strokeWidth: 2.8, roughness: 0.6 })));
      for (const x of [262, 296, 330, 364]) ekle(rc.line(x, 184, x - 3, 244, o({ strokeWidth: 1.2, roughness: 0.4 })));
      ekle(rc.line(236, 262, 380, 262, o({ strokeWidth: 2.6, roughness: 0.5 })));
      ekle(rc.line(378, 246, 380, 262, o({ strokeWidth: 2.4, roughness: 0.5 })));
      ekle(rc.circle(252, 278, 22, o({ strokeWidth: 2.6, roughness: 0.4 }))); ekle(rc.circle(366, 278, 22, o({ strokeWidth: 2.6, roughness: 0.4 })));
      kuvvetOku(S, 232, 134, 380, 134, 120);
      etiket(S, 'İtme: cismi kendimizden uzaklaştırırız');
    } },
    // 2 — Çekme: geriye yaslanan çocuk ipe bağlı oyuncak arabayı kendine çeker; kuvvet oku çocuğa doğru
    { ad: 'Çekme', ciz(S) {
      const { rc, o, ekle } = S;
      baslik(S, 'ÇEKME');
      zemin(S, 30, 480);
      // oyuncak araba (solda)
      ekle(rc.rectangle(60, 214, 132, 46, o({ strokeWidth: 2.8, roughness: 0.6 })));
      ekle(rc.circle(92, 272, 30, o({ strokeWidth: 2.6, roughness: 0.4 }))); ekle(rc.circle(162, 272, 30, o({ strokeWidth: 2.6, roughness: 0.4 })));
      // gergin ip
      ekle(rc.line(192, 232, 306, 178, o({ strokeWidth: 2, roughness: 0.3 })));
      kisi(S, { bas: [396, 110], boyun: [386, 134], kalca: [366, 206], omuz: [384, 146],
        dirsek1: [344, 164], el1: [308, 176], dirsek2: [346, 172], el2: [310, 180],
        diz1: [344, 248], ayak1: [324, 290], diz2: [384, 248], ayak2: [404, 290] });
      kuvvetOku(S, 70, 172, 196, 172, 158);
      etiket(S, 'Çekme: cismi kendimize yaklaştırırız');
    } },
    // 3 — Hareket ettirir / Durdurur
    { ad: 'Hareket ettirir / Durdurur', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R, gri = R.gri;
      ayrac(S); zemin(S, 20, 236); zemin(S, 274, 490);
      // sol: ayak duran topa vurur
      ekle(rc.linearPath([[52, 120], [72, 210], [104, 262]], o({ strokeWidth: 3.2, roughness: 0.5 })));
      ekle(rc.ellipse(112, 268, 40, 18, o({ strokeWidth: 2.6, roughness: 0.5 })));
      ekle(rc.circle(156, 266, 46, o({ strokeWidth: 2.8, roughness: 0.4 })));
      yazi(156, 222, 'duran top', 17, { 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      kuvvetOku(S, 140, 160, 228, 160, 146);
      // sağ: eldivenler gelen topu tutar
      for (const y of [166, 220]) {
        ekle(rc.rectangle(292, y, 30, 46, o({ strokeWidth: 2.6, roughness: 0.6 })));
        ekle(rc.line(278, y + 23, 292, y + 23, o({ strokeWidth: 3, roughness: 0.4 })));
      }
      ekle(rc.circle(346, 212, 46, o({ strokeWidth: 2.8, roughness: 0.4 })));
      for (const y of [198, 212, 226]) ekle(rc.line(380, y, 450, y, o({ strokeWidth: 1.4, strokeLineDash: [6, 6], roughness: 0.3, stroke: gri })));
      yazi(420, 184, 'gelen top', 17, { 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      kuvvetOku(S, 318, 130, 404, 130, 116);
      etiket(S, 'Hareket ettirir', 128); etiket(S, 'Durdurur', 383);
    } },
    // 4 — Hızlandırır / Yönünü değiştirir
    { ad: 'Hızlandırır / Yönünü değiştirir', ciz(S) {
      const { rc, o, ekle, yazi, ok } = S, R = Sketchnote.R, gri = R.gri;
      ayrac(S); zemin(S, 20, 236);
      // sol: salıncak; arkadan itilince öne doğru hızla savrulur
      ekle(rc.linearPath([[50, 290], [70, 70], [210, 70], [230, 290]], o({ strokeWidth: 2.8, roughness: 0.5 })));
      ekle(rc.line(128, 72, 166, 196, o({ strokeWidth: 1.8, roughness: 0.3 }))); ekle(rc.line(150, 72, 188, 192, o({ strokeWidth: 1.8, roughness: 0.3 })));
      ekle(rc.line(156, 198, 200, 190, o({ strokeWidth: 4.5, roughness: 0.3 })));
      ok([[194, 214], [208, 196], [214, 172]], S.m(R.yesil));
      kuvvetOku(S, 70, 202, 146, 198, 230);
      // sağ: raket gelen topu geri gönderir
      ekle(rc.ellipse(318, 186, 56, 86, o({ strokeWidth: 2.8, roughness: 0.5 })));
      for (const x of [304, 318, 332]) ekle(rc.line(x, 150, x, 222, o({ strokeWidth: 1, roughness: 0.3 })));
      for (const y of [168, 186, 204]) ekle(rc.line(294, y, 342, y, o({ strokeWidth: 1, roughness: 0.3 })));
      ekle(rc.line(318, 230, 312, 296, o({ strokeWidth: 5, roughness: 0.3 })));
      ekle(rc.circle(358, 186, 22, o({ strokeWidth: 2.4, roughness: 0.3 })));
      ok([[470, 92], [420, 132], [372, 172]], S.m(gri));
      ok([[372, 200], [420, 236], [470, 270]], S.m(R.yesil));
      yazi(470, 80, 'gelir', 17, { 'text-anchor': 'end', fill: S.m(R.lacivert) });
      yazi(470, 300, 'geri gider', 17, { 'text-anchor': 'end', fill: S.m(R.lacivert) });
      etiket(S, 'Hızlandırır', 128); etiket(S, 'Yönünü değiştirir', 383);
    } },
    // 5 — Şeklini değiştirir: sıkınca ikisi de yassılır; bırakınca hamur yassı kalır, sünger eski şekline döner
    { ad: 'Şeklini değiştirir', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R;
      ayrac(S);
      const alt = (x, t) => yazi(x, 286, t, 17, { 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      const gecis = (x) => S.ok([[x - 18, 230], [x, 228], [x + 18, 230]], S.m(R.gri));
      const sunger = (x, y, w, h) => {
        ekle(rc.rectangle(x, y, w, h, o({ strokeWidth: 2.6, roughness: 0.6 })));
        const yatay = w > h;
        for (const [a, b] of [[0.25, 0.35], [0.6, 0.6], [0.4, 0.8], [0.78, 0.25]])
          ekle(rc.circle(x + w * a, y + h * b, yatay ? 6 : 8, o({ strokeWidth: 1.2, roughness: 0.3 })));
      };
      yazi(128, 40, 'Oyun hamuru', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      yazi(383, 40, 'Sünger', 22, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      // hamur: sıkınca yassı → bırakınca yine yassı
      // kesik çizgi = sıkmadan önceki şekli
      const once = { strokeWidth: 1.4, strokeLineDash: [5, 5], roughness: 0.3, stroke: Sketchnote.R.gri };
      ekle(rc.circle(66, 210, 76, o(once))); ekle(rc.rectangle(289, 186, 72, 74, o(once)));
      ekle(rc.ellipse(66, 248, 96, 28, o({ strokeWidth: 2.8, roughness: 0.5 })));
      kuvvetOku(S, 66, 120, 66, 224, 108);
      gecis(128);
      ekle(rc.ellipse(190, 248, 96, 28, o({ strokeWidth: 2.8, roughness: 0.5 })));
      alt(66, 'sıkınca'); alt(190, 'bırakınca');
      // sünger: sıkınca yassı → bırakınca eski şekli
      sunger(282, 230, 86, 30);
      kuvvetOku(S, 325, 120, 325, 222, 108);
      gecis(386);
      sunger(412, 186, 72, 74);
      alt(325, 'sıkınca'); alt(448, 'bırakınca');
      etiket(S, 'eski şekline dönmez', 128); etiket(S, 'eski şekline döner', 383);
    } },
    // 6 — Kodla özet şema
    { ad: 'Kuvvetin etkileri (özet)', ciz(S) {
      const { rc, o, ekle, yazi, ok, genislik } = S, R = Sketchnote.R, SARI = Sketchnote.SARI, MAVI = Sketchnote.MAVI;
      yazi(270, 40, 'Kuvvetin Etkileri', 30, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      // merkez
      ekle(rc.ellipse(255, 196, 170, 92, o({ fill: S.r(SARI), fillStyle: 'hachure', hachureGap: 7, strokeWidth: 2.6 })));
      yazi(255, 192, 'KUVVET', 30, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.kirmizi) });
      yazi(255, 220, 'itme / çekme', 20, { 'text-anchor': 'middle' });
      const kutu = (cx, cy, t, renk) => {
        const w = genislik(t, 21, { class: 'kalin' }) + 24;
        ekle(rc.rectangle(cx - w / 2, cy - 22, w, 38, o({ strokeWidth: 2, roughness: 0.8 })));   // minimalist: dolgusuz
        yazi(cx, cy + 4, t, 21, { class: 'kalin', 'text-anchor': 'middle' });
      };
      const dallar = [
        [100, 92, 'hareket ettirir', MAVI], [410, 92, 'durdurur', MAVI],
        [78, 196, 'hızlandırır', R.yesil], [432, 196, 'yavaşlatır', R.yesil],
        [118, 304, 'yönünü değiştirir', R.pembe], [392, 304, 'şeklini değiştirir', R.pembe],
      ];
      for (const [x, y, t, renk] of dallar) {
        const dx = x < 255 ? 1 : -1;
        const bas = [255 - dx * 78 * (Math.abs(y - 196) < 10 ? 1 : 0.55), 196 + (y - 196) * 0.42];
        const uc = [x + dx * (Math.abs(y - 196) < 10 ? 62 : 30), y + (y < 196 ? 18 : y > 196 ? -24 : 0)];
        ok([bas, [(bas[0] + uc[0]) / 2, (bas[1] + uc[1]) / 2 + (y === 196 ? 0 : 4)], uc], S.m(R.mavi));
        kutu(x, y, t, renk);
      }
    } },
  ],
});
