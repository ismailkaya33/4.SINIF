// "Birlikte Okuduklarımız" oyunlarını siteye alır.
// Kaynak: Baski/Birlikte Okuduklarımız/Portal/<Kitap>/ (Kitap Okuma Programı'nın ürettiği HTML; git'e girmez)
// Çıktı : Kitaplar/<dosya>.html — içerik düzeltmeleri işlenmiş, soru soru sonuç kaydı eklenmiş;
//         kapak.png → gorseller/etkinlik/Kitaplar/<dosya>.png (küçültülür; sharp yoksa atlanır, NODE_PATH ile bulunur).
//   node tools/kitap-oyunu-al.mjs            → bütün kitaplar
//   node tools/kitap-oyunu-al.mjs siz-var    → adı eşleşen
// Kitaplar/*.html elle düzenlenmez: düzeltme aşağıdaki listeye yazılır, betik yeniden çalıştırılır.
// YAYINDAN SONRA kelime silme/ekleme soru kimliklerini kaydırır; yalnız metin düzeltilebilir.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KAYNAK = path.join(KOK, 'Baski', 'Birlikte Okuduklarımız', 'Portal');

// metin: [eski, yeni] bütün yazılarda; tanim: kelimenin anlamı; cikar: kelime oyunlarından çıkarılan kelime;
// cumleCikar: yalnız boşluk doldurmadan çıkan; celdirme: o cümlede şık olamayacak kelimeler; ozel: elle.
const KITAPLAR = [
  { klasor: 'Cool Olma Kendin Ol', dosya: 'cool-olma-kendin-ol', id: 'kitap-cool-olma', ad: 'Cool Olma Kendin Ol',
    cikar: ['doğal', 'tasarım', 'yardımcı'],
    metin: [['hazırlanan ablalarının adı', 'hazırlanan ablasının adı'], ['kelimedir onun yerine', 'kelimedir, onun yerine'],
      [' yerini savunma gibi', ' yerine savunma gibi']] },
  { klasor: 'Cumhuriyetin İlk Sabahı', dosya: 'cumhuriyetin-ilk-sabahi', id: 'kitap-cumhuriyetin-ilk-sabahi', ad: 'Cumhuriyetin İlk Sabahı',
    cikar: ['mizanpaj'], cumleCikar: ['kapitülasyon'],
    tanim: { 'güğüm': 'Genellikle bakırdan yapılan, yandan kulplu, geniş karınlı su kabı.',
      'dekovil': 'Küçük vagonların çalıştığı dar demir yolu.',
      'çarık': 'İşlenmemiş sığır veya manda derisinden yapılan, ayağa iple bağlanarak giyilen basit ayakkabı.',
      'karargâh': 'Askerî birliklerin yönetildiği, komutanın bulunduğu yer.' },
    metin: [["Duvara kömürle yazdığı İstiklal Marşı'nın ilk dizesinde geçen sancak.", 'Ay yıldızlı, kırmızı millî simgemiz.'],
      ['Demir yolunda yürüyen ve sesini', 'Çocuğun demir yolunda gördüğü ve sesini'],
      ['Cumhuriyetin ilanıyla birlikte sokaklarda yapılan coşkulu kutlama.', 'Boşluğu doldur: "Bayramdaki ___ şiir okudum." (Kelime "tören", ek almış.)']],
    ozel(V) {
      gez(V, (o) => { if (o.kelime === 'heybem') { o.kelime = 'heybe'; if (o.hucreler) o.hucreler.pop(); } });
      // ipucunda cevabın kökü yazmasın
      gez(V, (o) => { if (o.cevap === 'TÖRENDE') o.ipucu = 'Boşluğu doldur: "Bayram günü okuldaki ___ şiir okudum." (Coşkulu kutlama; kelime ek almış.)'; });
    } },
  { klasor: 'Hani Derler Ya', dosya: 'hani-derler-ya', id: 'kitap-hani-derler-ya', ad: 'Hani Derler Ya',
    tanim: { 'hafife': '“… almak” biçiminde söylenir: önemsememek, küçümsemek.' },
    celdirme: { 'ansiklopedi': ['hazine'], 'gönül': ['kültür'] },
    metin: [['çözmeyi çok sevdiği bulmaca etkinliği.', 'çözmeyi çok sevdiği, kutucuklu kelime oyunu.'],
      ['Yolda erimesin diye ablamınki de yenilen tatlı.', "Etem'in, yolda erimesin diye ablasınınkini de yediği tatlı."],
      ['Annem mutfakta yemek yaparken', "Etem'in annesinin mutfakta yemek yaparken"],
      ['maç yaparken annelerinin araya girmesi', 'maç yaparken annenin araya girmesi']] },
  { klasor: 'Masal Masal İçinde', dosya: 'masal-masal-icinde', id: 'kitap-masal-masal-icinde', ad: 'Masal Masal İçinde',
    tanim: { 'cesaret': 'Güç veya tehlikeli bir işe girişirken duyulan güven, yüreklilik.', 'yadsımak': 'İnkâr etmek, kabul etmemek.',
      'gurur': 'Övünme, kendini büyük görme duygusu.', 'dehliz': 'Dar ve uzun geçit, tünel.',
      'tebdilikıyafet': 'Tanınmamak için kılık değiştirme.' },
    celdirme: { 'özlem': ['merak'], 'açgözlülük': ['gurur'] },
    metin: [['Ensene her vurana', 'Ensesine her vurana'], ['Kusursuz bakmayın', 'Kusura bakmayın'],
      ['Siz de kimsiziniz? Kim olduğumuz önemli mi? Seni kanlar içinde yerde yatar görünce yardımına geldik', 'Siz de kimsiniz?'],
      ['Ölünün göbeğinde bulunan ve yeşil toz barındıran nesne.', 'İçinde yeşil toz saklanan nesne.'],
      ['koştu ve kanlar içinde yere yığıldı', 'koştu ve sonunda yere yığıldı']],
    ozel(V) {
      const kim = V.etkinlikler.find((e) => e.kod === 'kim');
      const once = kim.veri.length;
      kim.veri = kim.veri.filter((s) => !s.soz.includes('şerefsiz'));
      if (kim.veri.length !== once - 1) throw new Error('kim sorusu bulunamadı');
      const kb = V.etkinlikler.find((e) => e.kod === 'karakter_bil').veri.find((s) => s.secenekler[0] === 'Köradam');
      kb.bilgi = 'Ensesine vuran herkese bir kese altın verir.';
    } },
  { klasor: 'Siz Var Ne Demek', dosya: 'siz-var-ne-demek', id: 'kitap-siz-var-ne-demek', ad: 'Siz Var Ne Demek?',
    cumleCikar: ['açık', 'jübile', 'müteahhit'],
    tanim: { 'müdahale': 'Karışma, araya girme, el atma.', 'iade': 'Geri verme, geri gönderme.',
      'jübile': 'Sporu bırakan sporcu için düzenlenen veda karşılaşması.' },
    celdirme: { 'yardımlaşma': ['hatıra'], 'müdahale': ['teşekkür', 'iade'] },
    metin: [['Hastalarına karşı her zaman kibar davranıp onları rahatlattı.', 'Hastalarıyla tatlı dille konuşup onları rahatlattı.'],
      ["Dedemin evinde bulunan radyosu olmayan müzik aleti.", 'Dedenin evinde bulunan, plak çalan eski müzik aleti.'],
      ['Satlık dayre tabelasıyla bilinen emlakçı.', 'Tabelasına yanlışlıkla “Satlık dayre” yazan emlakçı.']],
    ozel(V) {
      let n = 0;
      gez(V, (o) => { if (o.olay === 'Etem karakolda komiserle sohbet eder.') { o.onemli = false; n++; } });
      if (n !== 1) throw new Error('karakol olayı bulunamadı');
      for (const s of V.etkinlikler.find((e) => e.kod === 'takim').veri)
        if (s.secenekler[0] === 'titiz') s.secenekler = s.secenekler.map((x) => (x === 'mükemmeliyetçi' ? 'dikkatsiz' : x));
    } },
  { klasor: 'Sizin Orda Ne Dİyorlar', dosya: 'sizin-orada-ne-diyorlar', id: 'kitap-sizin-orada-ne-diyorlar', ad: 'Sizin Orada Ne Diyorlar?',
    cumleCikar: ['bibi'], tanim: { 'göbel': 'İç Anadolu ağzında çocuk.' },
    metin: [[' göğüs demek. Döş eti hayvanın göğüs kısmından alınan et anlamına gelir.', ' göğüs demek.'],
      ['Karadeniz sözlüğümüne', 'Karadeniz sözlüğüme'],
      ['Uzun sopanın ucuna keskin metal bağlanarak yapılan tarım aleti.', 'Uzun saplı, eğri bıçaklı ot biçme aleti.']] },
];

function gez(d, f) { if (Array.isArray(d)) d.forEach((x) => gez(x, f)); else if (d && typeof d === 'object') { f(d); Object.values(d).forEach((x) => gez(x, f)); } }
const LISTE_OYUNLARI = ['anlam', 'ters_anlam', 'kelime_esle', 'hafiza', 'hizli_anlam', 'harf_sirala', 'cumle_bosluk'];

function icerikDuzelt(V, k) {
  for (const kelime of k.cikar || []) {
    let n = 0;
    for (const e of V.etkinlikler) if (LISTE_OYUNLARI.includes(e.kod)) { const o = e.veri.length; e.veri = e.veri.filter((s) => s.kelime !== kelime); n += o - e.veri.length; }
    if (!n) throw new Error(`${k.ad}: çıkarılacak kelime yok: ${kelime}`);
  }
  for (const kelime of k.cumleCikar || []) {
    const e = V.etkinlikler.find((x) => x.kod === 'cumle_bosluk'), o = e.veri.length;
    e.veri = e.veri.filter((s) => s.kelime !== kelime);
    if (e.veri.length === o) throw new Error(`${k.ad}: cümle yok: ${kelime}`);
  }
  for (const [kelime, anlam] of Object.entries(k.tanim || {})) {
    const eski = new Set(); let n = 0;
    gez(V, (o) => { if (o.kelime === kelime && 'anlam' in o) { eski.add(o.anlam); o.anlam = anlam; n++; } });
    gez(V, (o) => { if (eski.has(o.soru)) o.soru = anlam; });          // takım yarışı soruları
    if (!n) throw new Error(`${k.ad}: tanımı değişecek kelime yok: ${kelime}`);
  }
  for (const [kelime, yasak] of Object.entries(k.celdirme || {})) {
    const s = V.etkinlikler.find((x) => x.kod === 'cumle_bosluk').veri.find((x) => x.kelime === kelime);
    if (!s) throw new Error(`${k.ad}: çeldirici cümlesi yok: ${kelime}`);
    s.celdirme = yasak;
  }
  let metin = JSON.stringify(V);
  for (const [eski, yeni] of k.metin || []) {
    const a = JSON.stringify(eski).slice(1, -1), b = JSON.stringify(yeni).slice(1, -1);
    if (!metin.includes(a)) throw new Error(`${k.ad}: metin bulunamadı: ${eski}`);
    metin = metin.split(a).join(b);
  }
  const Y = JSON.parse(metin);
  k.ozel?.(Y);
  return Y;
}

// ------------------------------------------------------------------ motor yaması
const KAYIT_KODU = (id) => `
// ------------------------------------------------------------ sonuç kaydı (portal cevap defteri)
// Her oyunun sabit bir soru kümesi vardır (ilk tur). Cevaplanan soru bir kez kaydedilir; sonraki turlar alıştırmadır.
const ACTIVITY_ID = '${id}';
const ALISTIRMA = location.hash === "#alistirma";
const PORTALDA = window.parent !== window && !ALISTIRMA;
const SINIR = { anlam: 12, ters_anlam: 12, cumle_bosluk: 12, harf_sirala: 8, kelime_esle: 15 };
const SERBEST = ["hafiza", "hizli_anlam", "karakterler", "takim"];      // şans/süre/takım oyunu: puana girmez
const SORU = {};                                                         // kod → soru kimlikleri
for (const e of V.etkinlikler) {
  const v = e.veri;
  let n = 0;
  if (SERBEST.includes(e.kod)) continue;
  if (e.kod === "ana_fikir") { SORU[e.kod] = ["konu", "olaylar", "degisim", "secim"].map((x) => "ana_fikir-" + x); continue; }
  if (e.kod === "kelime_avi") n = v.yerler.length;
  else if (e.kod === "bulmaca") n = v.yatay.length + v.dikey.length;
  else n = Math.min(v.length, SINIR[e.kod] || v.length);
  SORU[e.kod] = Array.from({ length: n }, (_, i) => e.kod + "-" + i);
}
const TUM_SORULAR = Object.values(SORU).flat();
const KAYIT = {};                 // soru kimliği → {correct, firstTry}
const bekleyen = {};
let etkin = null, sonGonderilen = -1, turBasi = Date.now();
const portala = (m) => { if (PORTALDA) window.parent.postMessage({ schemaVersion: 1, activityId: ACTIVITY_ID, ...m }, "*"); };
function soruKaydet(kimlik, correct, firstTry = correct, answer) {
  if (ALISTIRMA || KAYIT[kimlik] || !TUM_SORULAR.includes(kimlik)) return;
  KAYIT[kimlik] = { correct: !!correct, firstTry: !!(correct && firstTry) };
  if (!PORTALDA) return;
  bekleyen[kimlik] = { type: "4d:answer", questionId: kimlik, ...KAYIT[kimlik], ...(answer ? { answer: String(answer).slice(0, 80) } : {}) };
  portala(bekleyen[kimlik]);
}
setInterval(() => { for (const m of Object.values(bekleyen)) portala(m); }, 5000);
window.addEventListener("message", (e) => {
  const d = e.data;
  if (!PORTALDA || e.source !== window.parent || !d || d.activityId !== ACTIVITY_ID) return;
  if (d.type === "4d:saved-answers" && Array.isArray(d.answers)) {
    for (const a of d.answers) if (a && TUM_SORULAR.includes(a.questionId)) { KAYIT[a.questionId] = { correct: !!a.correct, firstTry: !!a.firstTry }; delete bekleyen[a.questionId]; }
    if (!etkin) menu();
  } else if (d.type === "4d:answer-ack") delete bekleyen[d.questionId];
});
const acikSoru = (kod) => (SORU[kod] || []).filter((s) => !KAYIT[s]);
const oyunSonucu = (kod) => { const s = SORU[kod] || []; return { dogru: s.filter((x) => KAYIT[x]?.correct).length, cevap: s.filter((x) => KAYIT[x]).length, toplam: s.length }; };
// Öğretmen kararı (2026-12-27): "Bitir / karnemi gör" soruların yarısı cevaplanmadan çıkmaz ve menünün en sonunda durur.
const YARISI = Math.ceil(TUM_SORULAR.length / 2);
const cevapSayisi = () => TUM_SORULAR.filter((s) => KAYIT[s]).length;
function karneAlani() {
  const n = cevapSayisi();
  return el("div", { class: "karne-ac" }, n >= YARISI ? el("button", { class: "dugme", type: "button", onclick: karne }, "Bitir / karnemi gör")
    : el("p", {}, "Karnen, soruların yarısını çözünce burada açılır: " + n + " / " + YARISI));
}
const bitirGoster = (dugme, n, toplam) => dugme.classList.toggle("gizli", n < Math.ceil(toplam / 2));
// Kelime avında parmak hafif kayarsa seçimi en yakın düz ya da çapraz çizgiye oturtur.
function hizala(a, z, n) {
  const dr = z.r - a.r, dc = z.c - a.c, R = Math.abs(dr), C = Math.abs(dc);
  if (R > 2 * C) return { r: z.r, c: a.c };
  if (C > 2 * R) return { r: a.r, c: z.c };
  const y = Math.sign(dr), x = Math.sign(dc);
  const u = Math.min(Math.max(R, C), y > 0 ? n - 1 - a.r : a.r, x > 0 ? n - 1 - a.c : a.c);
  return { r: a.r + y * u, c: a.c + x * u };
}
// Kayıtlı tur: sabit kümenin cevaplanmamış soruları; hepsi bittiyse ya da alıştırmada rastgele tur.
function turSec(kod, v, n) {
  const acik = ALISTIRMA ? [] : acikSoru(kod).map((s) => v[+s.split("-").pop()]).filter(Boolean);
  return acik.length ? acik : sec(v, n);
}
function karne() {
  etkin = null;
  const cevap = TUM_SORULAR.filter((s) => KAYIT[s]).length, dogru = TUM_SORULAR.filter((s) => KAYIT[s]?.correct).length;
  const ilk = TUM_SORULAR.filter((s) => KAYIT[s]?.firstTry).length, toplam = TUM_SORULAR.length;
  if (cevap && cevap !== sonGonderilen) {
    sonGonderilen = cevap;
    const attemptId = ("kitap-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12) + "000000").slice(0, 40);
    portala({ type: "4d:activity-finished", attemptId, correct: dogru, wrong: toplam - dogru, total: toplam,
      wrongAttempts: cevap - dogru, firstTry: ilk, durationSeconds: Math.max(1, Math.round((Date.now() - turBasi) / 1000)) });
  }
  const md = document.getElementById("menu-dugme");
  md.replaceChildren("← Menü"); md.classList.remove("gizli"); md.onclick = menu;
  const satir = V.etkinlikler.filter((e) => SORU[e.kod]).map((e) => { const s = oyunSonucu(e.kod);
    return el("div", { class: "karne-satir" }, el("span", {}, e.ad), el("b", {}, s.cevap ? s.dogru + " doğru" : "–"),
      el("small", {}, s.cevap < s.toplam ? (s.toplam - s.cevap) + " soru duruyor" : "bitti ✓")); });
  ana.replaceChildren(el("section", { style: "--renk:var(--kelime)" }, el("div", { class: "kutu sonuc-kutu" },
    el("h2", {}, "Karnem"),
    el("p", {}, cevap ? toplam + " sorudan " + cevap + " tanesini cevapladın, " + dogru + " tanesi doğru." : "Henüz soru cevaplamadın. Menüden bir oyun seç."),
    el("div", { class: "karne" }, satir),
    el("p", {}, PORTALDA ? "Cevapların kaydedildi. Kalan oyunlara başka gün de devam edebilirsin." : ""),
    el("p", {}, "Bitirdiğin oyunu yeniden oynarsan alıştırma olur, karnen değişmez."),
    el("div", { class: "alt-dugmeler" }, el("button", { class: "dugme", type: "button", onclick: menu }, "Menüye dön", ikon("arrow-right"))))));
  window.scrollTo(0, 0);
}
`;

const CSS = `
.karne { max-width: 34rem; margin: 1rem auto; text-align: left; }
.karne-satir { display: grid; grid-template-columns: 1fr auto 9rem; gap: .8rem; align-items: baseline; padding: .55rem .2rem; border-bottom: 1px solid rgba(0,0,0,.12); }
.karne-satir small { text-align: right; }
.karne-ac { display: flex; justify-content: center; margin: 1.6rem 0 .4rem; }
.karne-ac p { margin: 0; text-align: center; color: var(--ikincil); font-weight: 700; }
/* ---------- telefon ve tablet */
.alt-bilgi { font-size: .82rem; }
.es-oge, .secenek span, .hf-kart .yuz.arka { overflow-wrap: break-word; min-width: 0; }
.cevir, .cevir-ic { min-height: 16.8rem; }
.hf-kart .yuz.arka { justify-content: safe center; }
.eslestir .sutun { min-width: 0; }
.av-izgara { max-width: min(38rem, max(20rem, 100vh - 13rem)); }
.bl-kaydir { position: relative; overflow-x: auto; scroll-margin-top: 4.5rem; }
.bl-izgara { min-width: calc(var(--sutun) * 29px); }
.bl-hucre .no { font-size: max(.55em, 9px); left: 2px; }
.bl-simdi { display: flex; align-items: center; gap: .4rem; margin-top: .8rem; max-width: 40rem; padding: .3rem; border-radius: 12px;
  background: color-mix(in srgb, var(--renk) 14%, white); }
.bl-simdi span { flex: 1; min-width: 0; font-size: .98rem; line-height: 1.35; }
.bl-simdi button { flex: none; width: 2.6rem; height: 2.8rem; border: none; border-radius: 10px; background: var(--kart); font-size: 1.5rem; font-weight: 900; }
.klavye .sil { grid-column: span 1; }
@media (max-width: 960px) and (orientation: portrait) { .av-duzen { grid-template-columns: 1fr; } .av-izgara { max-width: 38rem; margin: 0 auto; } }
@media (max-width: 600px) {
  main { padding: .7rem .5rem 2.5rem; }
  .ust { padding: .4rem .5rem; }
  #menu-dugme:not(.gizli) ~ .kitap-ad { visibility: hidden; }
  .kutu { padding: .9rem .6rem; }
  .giris { padding: .6rem 0 .2rem; }
  .giris h1 { font-size: 1.7rem; }
  .izgara-menu { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6rem; }
  .etk-kart { padding: .7rem; min-height: 7rem; }
  .etk-kart strong { font-size: 1rem; }
  .etk-kart .sonuc { position: static; flex-wrap: wrap; }
  .etk-ust h2 { font-size: 1.25rem; }
  .klavye { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: .25rem; margin-top: .6rem; }
  .klavye .sil { grid-column: span 3; }
  .bl-izgara { gap: 1px; }
  .bl-hucre.dolu { font-size: min(1.5rem, 64cqw / var(--sutun)); }
  .av-izgara { gap: 2px; }
  .av-hucre { border-radius: 5px; font-size: calc(66cqw / var(--n)); }
  .eslestir { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: .5rem; }
  .eslestir .sutun:first-child { position: sticky; top: 4rem; align-self: start; }
  .es-oge { padding: .5rem .55rem; font-size: .95rem; line-height: 1.35; }
  .hf-kart .yuz { padding: .35rem; }
  .hf-kart .yuz.arka.kelime { font-size: 1.05rem; }
  .alt-dugmeler { justify-content: center; }
}
@media (max-width: 359px) { .hf-kart .yuz.arka { font-size: .82rem; } }
@media (orientation: landscape) and (max-height: 500px) {
  .ust { position: static; padding: .25rem .8rem; }
  main { padding-top: .5rem; }
  .etk-ust { margin-bottom: .4rem; } .ilerleme { margin-bottom: .6rem; } .kutu { padding: .8rem 1rem; }
  .giris { padding: .4rem 0; } .giris .kapak-ikon { display: none; }
  .bl-sol { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .8rem; align-items: start; }
  .bl-simdi { margin-top: 0; }
  .klavye { grid-template-columns: repeat(8, minmax(0, 1fr)); gap: .2rem; margin-top: .4rem; } .klavye .sil { grid-column: span 3; }
  .av-duzen { grid-template-columns: minmax(0, 20rem) minmax(0, 1fr); }
}
@media (max-width: 480px) { .karne-satir { grid-template-columns: 1fr auto; } .karne-satir small { grid-column: 1 / -1; text-align: left; } }
`;

const YAMALAR = (id) => [
  ['const RENK = {', KAYIT_KODU(id) + 'const RENK = {'],
  // üst puan: kayıtlı sorular
  ['  for (const s of Object.values(sonuclar)) { d += s.dogru; t += s.toplam; }', '  for (const s of TUM_SORULAR) if (KAYIT[s]) { t++; if (KAYIT[s].correct) d++; }'],
  ['function menu() {\n', 'function menu() {\n  etkin = null;\n'],
  ['      const s = sonuclar[e.kod];\n', '      const k = oyunSonucu(e.kod), s = k.cevap ? { dogru: k.dogru, toplam: k.toplam, kalan: k.toplam - k.cevap } : sonuclar[e.kod] && !k.toplam ? { toplam: 0 } : null;\n'],
  ['s.toplam ? el("span", { class: "yildizlar" }, yildiz(s.dogru / s.toplam)) : "✓",\n          s.toplam ? ` ${s.dogru}/${s.toplam}` : "") : null);',
    's.toplam && !s.kalan ? el("span", { class: "yildizlar" }, yildiz(s.dogru / s.toplam)) : s.toplam ? "" : "✓",\n          s.toplam ? ` ${s.dogru}/${s.toplam}${s.kalan ? ` · ${s.kalan} soru kaldı` : ""}` : "") : !k.toplam ? el("span", { class: "sonuc" }, "serbest oyun") : null);'],
  ['"Kitap Okuma Programı ile hazırlandı · İnternetsiz çalışır, hiçbir bilgi gönderilmez"));',
    'PORTALDA ? "Kitap Okuma Programı ile hazırlandı · Cevapların öğretmenine gider." : "Kitap Okuma Programı ile hazırlandı · Bu sayfada cevaplar kaydedilmez."));'],
  ['  parcalar.push(el("p", { class: "alt-bilgi" }', '  if (!ALISTIRMA) parcalar.push(karneAlani());\n  parcalar.push(el("p", { class: "alt-bilgi" }'],
  ['function ac(e) {\n', 'function ac(e) {\n  etkin = e;\n'],
  ['  md.onclick = menu;\n  document.title', '  md.onclick = menu;\n  if (!ALISTIRMA && SORU[e.kod] && !acikSoru(e.kod).length) md.append(" · alıştırma turu");\n  document.title'],
  ['        el("button", { class: "dugme ikincil", type: "button", onclick: () => ac(e) }, "Yeniden oyna"),',
    '        el("button", { class: "dugme ikincil", type: "button", onclick: () => ac(e) }, "Yeniden oyna"),\n        cevapSayisi() === TUM_SORULAR.length ? el("button", { class: "dugme ikincil", type: "button", onclick: karne }, "Bitir / karnemi gör") : null,'],
  ['      if (sonuc !== null) { puanli++; if (sonuc) dogru++; }',
    '      if (sonuc !== null) { puanli++; if (sonuc) dogru++; soruKaydet(`${etkin.kod}-${etkin.veri.indexOf(oge)}`, sonuc, ek?.ilk ?? sonuc, ek?.cevap); puanYaz(); }'],
  ['    ciz(oge, kutu, (sonuc) => {', '    ciz(oge, kutu, (sonuc, ek) => {'],
  ['      cevapla(dogruMu);\n', '      cevapla(dogruMu, { cevap: s });\n'],
  ['CIZ.anlam = (c, v, b, f) => soruAkisi(c, sec(v, 12)', 'CIZ.anlam = (c, v, b, f) => soruAkisi(c, turSec("anlam", v, 12)'],
  ['CIZ.ters_anlam = (c, v, b, f) => soruAkisi(c, sec(v, 12)', 'CIZ.ters_anlam = (c, v, b, f) => soruAkisi(c, turSec("ters_anlam", v, 12)'],
  ['CIZ.cumle_bosluk = (c, v, b, f) => soruAkisi(c, sec(v, 12)', 'CIZ.cumle_bosluk = (c, v, b, f) => soruAkisi(c, turSec("cumle_bosluk", v, 12)'],
  ['CIZ.harf_sirala = (c, v, b, f) => soruAkisi(c, sec(v, 8)', 'CIZ.harf_sirala = (c, v, b, f) => soruAkisi(c, turSec("harf_sirala", v, 8)'],
  ['  secenekliSoru(kutu, [s.kelime, ...digerleri(v, s, "kelime")], cevapla, { harfli: false,',
    '  secenekliSoru(kutu, [s.kelime, ...digerleri(v.filter((x) => !(s.celdirme || []).includes(x.kelime)), s, "kelime")], cevapla, { harfli: false,'],
  ...['ozellik', 'kanit', 'karakter_bil', 'kim'].map((k) => [`CIZ.${k} = (c, v, b, f) => soruAkisi(c, v, b`, `CIZ.${k} = (c, v, b, f) => soruAkisi(c, turSec("${k}", v, v.length), b`]),
  ['(d) => { dugme?.remove(); bilgi?.classList.remove("gizli"); cevapla(d); }', '(d, ek) => { dugme?.remove(); bilgi?.classList.remove("gizli"); cevapla(d, ek); }'],
  // eşleştirme: kayıtlı turda sabit beşli kümeler
  ['  const d = sec(v, 15), kumeler = [];\n  for (let i = 0; i < d.length; i += 5) kumeler.push(d.slice(i, i + 5));\n  if (kumeler.length > 1 && kumeler[kumeler.length - 1].length < 3) kumeler.pop();',
    `  const ilk = !ALISTIRMA && acikSoru("kelime_esle").length > 0;
  const d = ilk ? v.slice(0, 15) : sec(v, 15);
  let kumeler = [];
  for (let i = 0; i < d.length; i += 5) kumeler.push(d.slice(i, i + 5));
  if (kumeler.length > 1 && kumeler[kumeler.length - 1].length < 3) kumeler[kumeler.length - 2].push(...kumeler.pop());
  if (ilk) kumeler = kumeler.filter((k) => k.some((x) => !KAYIT["kelime_esle-" + v.indexOf(x)]));`],
  ['ciftler: k.map((x) => ({ sol: x.kelime, sag: x.anlam }))', 'ciftler: k.map((x) => ({ sol: x.kelime, sag: x.anlam, kimlik: "kelime_esle-" + v.indexOf(x) }))'],
  ['x.style.background = r; }\n        secili = null;', 'x.style.background = r; }\n        if (cf.kimlik) { soruKaydet(cf.kimlik, !hatali.has(cf.n)); puanYaz(); }\n        secili = null;'],
  ['        hatali.add(secili.n);\n', '        hatali.add(secili.n);\n        if (cf.kimlik) { soruKaydet(k.ciftler[secili.n].kimlik, false, false, cf.sag); puanYaz(); }\n'],
  // harf sıralama: en çok iki ipucu; ipuçlu çözüm "ilk denemede" sayılmaz
  ['  let deneme = 0, bitti = false;\n  const kutular = harfler.map((_, i)', '  let deneme = 0, bitti = false, verilen = 0;\n  const kutular = harfler.map((_, i)'],
  ['    cevapla(iyi);\n', '    cevapla(iyi, { ilk: iyi && !deneme && !verilen });\n'],
  ['    if (n >= 0) koy(n);\n', '    if (n >= 0) { verilen++; koy(n); }\n    if (verilen >= Math.max(1, Math.min(2, harfler.length - 3)) && !bitti) { ipucu.disabled = true; ipucu.textContent = "İpucu hakkın bitti"; }\n'],
  // kelime avı: bulunan kaydedilir, yarım kalan tur kaldığı yerden sürer
  ['      bulunan.add(i);\n      const renk', '      bulunan.add(i);\n      soruKaydet("kelime_avi-" + i, true); puanYaz(); bitirGoster(bitirDugme, bulunan.size, v.yerler.length);\n      const renk'],
  ['    bas = son = null;\n  };\n  izgara.addEventListener("pointerdown"', `    bas = son = null;
  };
  if (!ALISTIRMA && acikSoru("kelime_avi").length) {
    v.yerler.forEach((y, i) => { if (!KAYIT["kelime_avi-" + i]) return;
      bulunan.add(i);
      for (const [r, k] of y.hucreler) { const h = hucre(r, k); h.classList.add("bulundu"); h.style.background = ESLESME_RENK[bulunan.size % ESLESME_RENK.length]; }
      listeEl.querySelector(\`[data-i="\${i}"]\`).classList.add("bulundu"); });
    document.getElementById("av-sayac").textContent = \`\${bulunan.size} / \${v.yerler.length}\`;
  }
  bitirGoster(bitirDugme, bulunan.size, v.yerler.length);
  izgara.addEventListener("pointerdown"`],
  ['if (k) { son = k; isaretle(); }', 'if (k) { son = hizala(bas, k, n); isaretle(); }'],
  // bulmaca
  ['  const cozulen = new Set();\n', `  const cozulen = new Set(), denendi = new Set();
  let bitiyor = false;
  if (!ALISTIRMA && acikSoru("bulmaca").length) kelimeler.forEach((k, i) => {
    if (KAYIT["bulmaca-" + i]) k.hucreler.forEach(([r, c], j) => { yazilan[\`\${r},\${c}\`] = k.cevap[j]; }); });
`],
  ['      if (dogru && !cozulen.has(i)) cozulen.add(i);', '      if (yazi.length === k.cevap.length && !dogru) denendi.add(i);\n      if (dogru && !cozulen.has(i)) { cozulen.add(i); soruKaydet("bulmaca-" + i, true, !denendi.has(i)); puanYaz(); }'],
  ['    if (cozulen.size === kelimeler.length) setTimeout(() => bitir(cozulen.size, kelimeler.length), 1000);',
    '    if (cozulen.size === kelimeler.length && !bitiyor) { bitiyor = true; setTimeout(() => { if (document.body.contains(izgara)) bitir(cozulen.size, kelimeler.length); }, 1000); }'],
  ['      if (bulunan.size === v.yerler.length) setTimeout(() => bitir(bulunan.size, v.yerler.length), 1200);',
    '      if (bulunan.size === v.yerler.length) setTimeout(() => { if (document.body.contains(izgara)) bitir(bulunan.size, v.yerler.length); }, 1200);'],
  ['  sec(0, 0);\n};', '  sec(Math.max(0, kelimeler.findIndex((k) => k.hucreler.some(([r, c]) => !yazilan[`${r},${c}`]))), 0);\n  denetle();\n};'],
  ['    document.getElementById("bl-sayac").textContent = ', '    bitirGoster(bitirDugme, cozulen.size, kelimeler.length);\n    document.getElementById("bl-sayac").textContent = '],
  // etkin ipucu klavyenin hemen üstünde; dar ekranda büyük bulmaca yana kayar
  ['el("div", {}, izgara, klavye),', 'el("div", { class: "bl-sol" }, kaydir, el("div", {}, simdi, klavye)),'],
  ['  const bitirDugme = el("button", { class: "dugme ikincil", type: "button", onclick: () => bitir(cozulen.size',
    `  const kaydir = el("div", { class: "bl-kaydir" }, izgara);
  const simdiYazi = el("span", {});
  const gec = (y) => { let i = etkin; do i = (i + y + kelimeler.length) % kelimeler.length; while (cozulen.has(i) && i !== etkin); sec(i, 0); };
  const simdi = el("div", { class: "bl-simdi" }, el("button", { type: "button", "aria-label": "Önceki ipucu", onclick: () => gec(-1) }, "‹"), simdiYazi,
    el("button", { type: "button", "aria-label": "Sonraki ipucu", onclick: () => gec(1) }, "›"));
  const bitirDugme = el("button", { class: "dugme ikincil", type: "button", onclick: () => bitir(cozulen.size`],
  ['type: "button", onclick: () => sec(i, 0) },', 'type: "button", onclick: () => { sec(i, 0); if (kaydir.getBoundingClientRect().top < 0) kaydir.scrollIntoView({ block: "start" }); } },'],
  ['    ipucuEl.forEach((x, i) => x && x.classList.toggle("etkin", i === etkin));\n', `    ipucuEl.forEach((x, i) => x && x.classList.toggle("etkin", i === etkin));
    simdiYazi.replaceChildren(el("b", {}, k.no + (k.yatay ? " → " : " ↓ ")), k.ipucu + " (" + k.harf + ")");
    const od = hucreEl[k.hucreler[imlec].join(",")];
    if (od.offsetLeft < kaydir.scrollLeft + 8 || od.offsetLeft + od.offsetWidth > kaydir.scrollLeft + kaydir.clientWidth - 8) kaydir.scrollLeft = od.offsetLeft - kaydir.clientWidth / 3;
`],
  // ana fikir: dört puanlı adım; bir hatayla bulan doğru, iki ve üstü yanlış
  ['(d) => { defter.push(["Konu", konu.dogru]); bitti(d ? 1 : 0, 1); }', '(d, ek) => { soruKaydet("ana_fikir-konu", d, d, ek?.cevap); defter.push(["Konu", konu.dogru]); bitti(d ? 1 : 0, 1); }'],
  ['if (!kalan) { defter.push(["Önemli olaylar"', 'if (!kalan) { soruKaydet("ana_fikir-olaylar", hata <= 1, !hata); defter.push(["Önemli olaylar"'],
  ['(d) => { defter.push(["Öğrendiği şey"', '(d, ek) => { soruKaydet("ana_fikir-degisim", d, d, ek?.cevap); defter.push(["Öğrendiği şey"'],
  ['        defter.push(["Ana fikir", v.ana_fikir]);\n', '        soruKaydet("ana_fikir-secim", hata <= 1, !hata); defter.push(["Ana fikir", v.ana_fikir]);\n'],
  ['      dogru += d; toplam += t;\n      kutu.append(el("div", { class: "alt-dugmeler" }', '      dogru += d; toplam += t; puanYaz();\n      kutu.append(el("div", { class: "alt-dugmeler" }'],
  // ana fikir: kayıtlı adımlar yeniden sorulmaz, cevapları deftere yazılır; bu açılışta bitirilmişse "Yeniden oyna" baştan alıştırmadır
  ['  const goster = () => {\n    if (i >= adimlar.length) return bitir(dogru, toplam, `Ana fikir: ${v.ana_fikir}`);\n', `  const devam = !ALISTIRMA && !sonuclar.ana_fikir;
  let atlanan = 0;
  const KAYITLI = { "Konu": ["konu", "Konu", konu.dogru], "Önemli olaylar": ["olaylar", "Önemli olaylar", onemli.map((x) => x.olay).join(" · ")],
    "Değişim": ["degisim", "Öğrendiği şey", degisim.ders], "İpuçları": ["secim"], "Ana fikri seç": ["secim", "Ana fikir", v.ana_fikir] };
  const goster = () => {
    while (devam && i < adimlar.length) {
      const [soru, ad, metin] = KAYITLI[adimlar[i][0]] || [];
      if (!soru || !KAYIT["ana_fikir-" + soru]) break;
      if (ad) { defter.push([ad, metin]); atlanan++; }
      i++;
    }
    if (i >= adimlar.length) {
      const s = oyunSonucu("ana_fikir");
      return atlanan ? bitir(s.dogru, s.toplam, \`Ana fikir: \${v.ana_fikir}\`) : bitir(dogru, toplam, \`Ana fikir: \${v.ana_fikir}\`);
    }
`],
  ['hazırlandı. İnternetsiz çalışır; hiçbir veri gönderilmez.', 'hazırlandı, tools/kitap-oyunu-al.mjs ile siteye alındı. Elle düzenlenmez.'],
  ['\nmenu();\n</script>', '\nmenu();\nportala({ type: "4d:ready" });\n</script>'],
];

const KAPAK = path.join(KOK, 'gorseller', 'etkinlik', 'Kitaplar');
let sharp = null;
try { sharp = createRequire(import.meta.url)('sharp'); } catch { console.log('UYARI: sharp yok, kapaklar yenilenmedi.'); }
const suz = process.argv[2];
fs.mkdirSync(KAPAK, { recursive: true });
fs.mkdirSync(path.join(KOK, 'Kitaplar'), { recursive: true });
for (const k of KITAPLAR) {
  if (suz && !k.dosya.includes(suz)) continue;
  const dizin = path.join(KAYNAK, k.klasor);
  const html = fs.readdirSync(dizin).filter((f) => f.endsWith('.html'));
  if (html.length !== 1) throw new Error(`${k.klasor}: tek HTML bekleniyordu, ${html.length} bulundu`);
  let t = fs.readFileSync(path.join(dizin, html[0]), 'utf8').replace(/\r\n/g, '\n');
  const kalip = /(<script id="veri"[^>]*>)([\s\S]*?)(<\/script>)/;
  const V = icerikDuzelt(JSON.parse(t.match(kalip)[2]), k);
  V.kitap.ad = k.ad;
  const veri = JSON.stringify(V).replace(/</g, '\\u003c');
  t = t.replace(kalip, (_, a, __, c) => a + veri + c);
  for (const [eski, yeni] of YAMALAR(k.id)) {
    const n = t.split(eski).length - 1;
    if (n !== 1) throw new Error(`${k.ad}: yama ${n} kez eşleşti: ${eski.slice(0, 90)}`);
    t = t.replace(eski, () => yeni);
  }
  t = t.replace('</style>', () => CSS + '</style>');
  t = t.replace(/<title>[^<]*<\/title>/, () => `<title>${k.ad}</title>`);
  fs.writeFileSync(path.join(KOK, 'Kitaplar', k.dosya + '.html'), t);
  if (sharp) await sharp(path.join(dizin, 'kapak.png')).resize({ width: 300 }).png({ palette: true, quality: 80 }).toFile(path.join(KAPAK, k.dosya + '.png'));
  const sinir = { anlam: 12, ters_anlam: 12, cumle_bosluk: 12, harf_sirala: 8, kelime_esle: 15 };
  let soru = 0;
  for (const e of V.etkinlikler) {
    if (['hafiza', 'hizli_anlam', 'karakterler', 'takim'].includes(e.kod)) continue;
    soru += e.kod === 'ana_fikir' ? 4 : e.kod === 'kelime_avi' ? e.veri.yerler.length : e.kod === 'bulmaca' ? e.veri.yatay.length + e.veri.dikey.length : Math.min(e.veri.length, sinir[e.kod] || e.veri.length);
  }
  console.log(`Kitaplar/${k.dosya}.html  kimlik=${k.id}  soru=${soru}  ${(t.length / 1024 | 0)} KB  dış bağlantı=${(t.replace(/http:\/\/www\.w3\.org\/\S+/g, '').match(/(src|href)="https?:/g) || []).length}`);
}
