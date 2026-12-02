// Sosyal Bilgiler — Doğal ve Beşerî Unsurlar (12. hafta). Kazanım: SB.4.3.3 Yaşadığı çevredeki doğal ve beşerî unsurları
// ayırt eder (yıllık plandan). Etkinlik: Sosyal/dogalbeseri.html. Önceki not: sos-kroki.js.
// İki görsel de kodla çizildi: 1) kırsal bir manzarada doğal (D) ve beşerî (B) unsurlar, 2) kıyıda doğal ve beşerî unsurlar.
// Siyah-beyaz fotokopide de okunsun diye unsurlar renkle değil (D)/(B) harfiyle ayrılır.
Sketchnote.defterNotu({
  baslik: 'DOĞAL VE BEŞERÎ UNSURLAR',
  bloklar: [
    { konu: '1. Doğal unsur' },
    { madde: 'İnsanlar yapmadan, **doğada kendiliğinden** var olan varlıklara **doğal unsur** denir.' },
    { madde: '**Yer şekilleri:** dağ, tepe, ova, vadi · **Sular:** deniz, göl, akarsu, şelale · **Bitki örtüsü:** orman, çayır · ayrıca kumsal, mağara, doğal kaynak suyu.' },

    { konu: '2. Beşerî unsur' },
    { madde: '**İnsanların yaptığı** ya da insan eliyle **değiştirdiği** her şeye **beşerî unsur** denir. ("Beşer" insan demektir.)' },
    { madde: 'Ev, okul, cami, hastane, yol, köprü, baraj, liman, fabrika, park, **ekili tarla**, meyve bahçesi.' },
    { gorsel: 1, metin: [
      '**(D)** harfli olanlar doğal, **(B)** harfli olanlar beşerî unsurdur.',
      'Akarsu doğaldır; üzerindeki **köprü** beşerîdir.',
      'Orman doğaldır; insanların ektiği **tarla** beşerîdir.',
    ] },

    { konu: '3. Nasıl ayırt ederiz? "İnsan eli testi"' },
    { adim: [
      'Kendime sorarım: **Bunu insanlar mı yaptı?** Evet → **beşerî**.',
      'İnsanlar yapmadıysa: **İnsanlar onu değiştirdi mi?** (ekti, kazdı, düzenledi) Evet → **beşerî**.',
      'İkisine de "hayır" ise → **doğal**.',
    ] },
    { dikkat: '**Güzel, büyük ya da eski olması** bir şeyi doğal yapmaz. Bitki ve hayvan doğaldır ama insanların ektiği tarla, düzenlediği park **beşerîdir**.' },

    { konu: '4. Çevremizden örnekler' },
    { gorsel: 2, metin: [
      '**Deniz** ve **kumsal** doğal; **liman** ve **deniz feneri** beşerîdir.',
      'Yaşadığımız yerde dağları, akarsuları, denizi (doğal) ve evleri, yolları, seraları (beşerî) birlikte görürüz.',
    ] },
    { ara: 'Kendini dene', birlikte: true },
    { ornek: 'göl → **doğal**   •   baraj → **beşerî**   •   orman → **doğal**   •   park → **beşerî**' },
    { ornek: 'dere → **doğal**   •   sulama kanalı → **beşerî**   •   mağara → **doğal**   •   tünel → **beşerî**' },
  ],

  gorseller: [
    // 1 — Kırsal manzara
    { ad: 'Kırsal manzara', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R, MAVI = Sketchnote.MAVI;
      const etiket = (x, y, t) => yazi(x, y, t, 17, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      // dağlar (D)
      ekle(rc.polygon([[10, 170], [110, 40], [210, 170]], o({ fill: S.r('#b9a27a'), fillStyle: 'hachure', hachureGap: 7, strokeWidth: 2.2 })));
      ekle(rc.polygon([[150, 170], [250, 70], [350, 170]], o({ fill: S.r('#c9b48c'), fillStyle: 'hachure', hachureGap: 9, strokeWidth: 2.2 })));
      ekle(rc.polygon([[92, 62], [110, 40], [128, 62]], o({ fill: '#fff', fillStyle: 'solid', strokeWidth: 1.6 })));
      etiket(110, 120, 'dağ (D)');
      // orman (D)
      for (const [x, y] of [[380, 150], [410, 140], [440, 152], [468, 142], [495, 154]]) {
        ekle(rc.line(x, y + 10, x, y + 28, o({ strokeWidth: 2.4 })));
        ekle(rc.circle(x, y, 30, o({ fill: S.r(R.yesil), fillStyle: 'hachure', hachureGap: 4, strokeWidth: 1.8 })));
      }
      etiket(440, 112, 'orman (D)');
      // akarsu (D)
      ekle(rc.path('M 244 172 C 232 215, 262 240, 252 290 S 238 330, 248 348', o({ strokeWidth: 2.4 })));
      ekle(rc.path('M 286 172 C 274 215, 304 240, 294 290 S 280 330, 290 348', o({ strokeWidth: 2.4 })));
      for (const y of [200, 300, 330]) ekle(rc.path(`M ${256 + (y > 250 ? 0 : -6)} ${y} q 6 -6 12 0 t 12 0`, o({ strokeWidth: 1.4, stroke: S.r(MAVI) })));
      etiket(190, 330, 'akarsu (D)');
      // köprü (B) — altındaki akarsu çizgileri örtülür
      ekle(rc.rectangle(222, 238, 96, 32, o({ stroke: 'none', fill: '#fff', fillStyle: 'solid', roughness: 0 })));
      ekle(rc.rectangle(222, 254, 96, 14, o({ fill: S.r('#d9a66b'), fillStyle: 'solid', strokeWidth: 2.2 })));
      ekle(rc.line(226, 254, 226, 240, o({ strokeWidth: 2 }))); ekle(rc.line(314, 254, 314, 240, o({ strokeWidth: 2 })));
      ekle(rc.line(226, 240, 314, 240, o({ strokeWidth: 2 })));
      etiket(362, 248, 'köprü (B)');
      // yol (B)
      ekle(rc.line(20, 262, 222, 262, o({ strokeWidth: 2.4 }))); ekle(rc.line(20, 276, 222, 276, o({ strokeWidth: 2.4 })));
      ekle(rc.line(318, 262, 500, 262, o({ strokeWidth: 2.4 }))); ekle(rc.line(318, 276, 500, 276, o({ strokeWidth: 2.4 })));
      for (let x = 30; x < 500; x += 34) if (x < 214 || x > 324) ekle(rc.line(x, 269, x + 14, 269, o({ strokeWidth: 1.4, roughness: 0.4 })));
      etiket(90, 300, 'yol (B)');
      // ev (B)
      ekle(rc.rectangle(40, 196, 64, 52, o({ fill: S.r('#f6d28f'), fillStyle: 'solid', strokeWidth: 2.2 })));
      ekle(rc.polygon([[32, 198], [72, 168], [112, 198]], o({ fill: S.r(R.kirmizi), fillStyle: 'hachure', hachureGap: 5, strokeWidth: 2.2 })));
      ekle(rc.rectangle(64, 220, 16, 28, o({ strokeWidth: 1.8 })));
      etiket(150, 214, 'ev (B)');
      // ekili tarla (B)
      ekle(rc.rectangle(360, 292, 140, 52, o({ fill: S.r('#c9b48c'), fillStyle: 'hachure', hachureGap: 6, hachureAngle: 0, strokeWidth: 2 })));
      etiket(430, 320, 'tarla (B)');
    } },
    // 2 — Kıyı
    { ad: 'Kıyıda', ciz(S) {
      const { rc, o, ekle, yazi } = S, R = Sketchnote.R, MAVI = Sketchnote.MAVI;
      const etiket = (x, y, t) => yazi(x, y, t, 17, { class: 'kalin', 'text-anchor': 'middle', fill: S.m(R.lacivert) });
      // deniz (D)
      ekle(rc.rectangle(10, 190, 300, 150, o({ fill: S.r(MAVI), fillStyle: 'hachure', hachureGap: 8, hachureAngle: 0, strokeWidth: 2 })));
      for (const y of [220, 260, 300]) ekle(rc.path(`M 30 ${y} q 15 -10 30 0 t 30 0 t 30 0`, o({ strokeWidth: 1.6 })));
      etiket(160, 322, 'deniz (D)');
      // kumsal (D)
      ekle(rc.path('M 310 190 C 340 230, 330 300, 360 340', o({ strokeWidth: 2.4 })));
      for (const [x, y] of [[360, 220], [400, 240], [450, 225], [380, 270], [470, 265], [420, 330], [480, 320], [370, 320]]) ekle(rc.circle(x, y, 4, o({ fill: '#111', fillStyle: 'solid', strokeWidth: 1 })));
      etiket(430, 300, 'kumsal (D)');
      // tepe (D)
      ekle(rc.path('M 330 190 Q 420 80 500 190', o({ fill: S.r(R.yesil), fillStyle: 'hachure', hachureGap: 8, strokeWidth: 2.2 })));
      etiket(420, 168, 'tepe (D)');
      // liman iskelesi (B)
      ekle(rc.rectangle(150, 190, 110, 16, o({ fill: S.r('#d9a66b'), fillStyle: 'solid', strokeWidth: 2.2 })));
      for (const x of [160, 200, 240]) ekle(rc.line(x, 206, x, 236, o({ strokeWidth: 2.4 })));
      // tekne
      ekle(rc.path('M 170 246 L 250 246 L 236 268 L 184 268 Z', o({ fill: '#fff', fillStyle: 'solid', strokeWidth: 2 })));
      ekle(rc.line(210, 246, 210, 216, o({ strokeWidth: 2 })));
      etiket(205, 180, 'liman (B)');
      // deniz feneri (B)
      ekle(rc.polygon([[40, 190], [56, 60], [84, 60], [100, 190]], o({ fill: '#fff', fillStyle: 'solid', strokeWidth: 2.4 })));
      for (const y of [90, 125, 160]) ekle(rc.line(48 + (190 - y) * 0.06, y, 92 - (190 - y) * 0.06, y, o({ strokeWidth: 6, stroke: S.r(R.kirmizi) })));
      ekle(rc.rectangle(52, 40, 36, 22, o({ fill: S.r('#f6d28f'), fillStyle: 'solid', strokeWidth: 2 })));
      ekle(rc.polygon([[48, 40], [70, 22], [92, 40]], o({ fill: '#111', fillStyle: 'solid', strokeWidth: 1.6 })));
      etiket(150, 120, 'deniz feneri (B)');
      yazi(255, 30, 'D = doğal   •   B = beşerî', 19, { 'text-anchor': 'middle', fill: S.m(R.kirmizi), class: 'kalin' });
    } },
  ],
});
