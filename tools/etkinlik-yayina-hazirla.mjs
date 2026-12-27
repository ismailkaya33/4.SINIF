// 4/D — Yeni etkinliği yayına TEK KOMUTLA hazırlar (2026-12-19).
// Eskiden 4–5 ayrı adımdı: takip listesine ekle → katalog eşitle → portal denetimi → portal sonuç testi → TEST40 maddesi.
//
// Kullanım (depo klasöründe, main dalında; etkinlik dosyası ders klasöründe hazır olmalı):
//   node tools/etkinlik-yayina-hazirla.mjs Sosyal/afethazirlik.html --soru 16 --kazanim "SB.4.3.6 Doğal afetlere ..."
//   Seçenekler: --ad "Sosyal Bilgiler • ..." (yoksa dosyadan okunur)  --tur degerlendirme (varsayılan etkinlik)
//               --ders-listesinde-degil (yalnız haftalık listede)   --test40-yok (TEST40 maddesi yazma)
//               Birden çok etkinlik: sonuncusu dışındakilere --ara (genel denetim + portal testi sonda bir kez),
//               ilki dışındakilere --devam (önceki yerel hazırlığın üstüne ekler)
//
// Ne yapar?
//   1. Etkinlik dosyasını denetler: Oyunlar değil, '4d:activity-finished' gönderiyor, kimliği (OYUN.id / activityId) okunuyor.
//   2. Portal dalının temiz kopyasını Yerel/portal-yayin klasörüne alır (GitHub'a gitmeyen klasör), takip listesine
//      (portal/etkinlik-kayitlari.json) satırı ekler, 'katalog-esitle' ve portal denetimini çalıştırır, YEREL commit yapar.
//   3. Portal sonuç testini (Playwright) bu kopyayla çalıştırır.
//   4. IYILESTIRME-LISTESI.md → "TEST40 deneme listesi"ne madde ekler.
// GÖNDERMEZ (push yok): yayın öğretmen onayıyla Claude tarafından yapılır; komut sonunda sıra ve komutlar yazılır.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {homedir} from 'node:os';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DAL = 'hazirlik/kazanim-takibi-20261101';
const KOPYA = join(KOK, 'Yerel', 'portal-yayin');
const KONULAR = {Turkce: 'Türkçe', Matematik: 'Matematik', Fen: 'Fen Bilimleri', Sosyal: 'Sosyal Bilgiler',
  Insanhaklari: 'İnsan Hakları, Yurttaşlık ve Demokrasi', Trafik: 'Trafik Güvenliği', Kitaplar: 'Birlikte Okuduklarımız'};

const arg = process.argv.slice(2);
const al = ad => { const i = arg.indexOf(ad); return i >= 0 ? arg[i + 1] : undefined; };
const var_ = ad => arg.includes(ad);
const dur = m => { console.error('\n✗ ' + m); process.exit(1); };
const adim = m => console.log('\n▶ ' + m);
const calis = (komut, args, cwd, env) => execFileSync(komut, args, {cwd, stdio: 'inherit', env: {...process.env, ...env}});
const git = (args, cwd = KOK) => execFileSync('git', args, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();

// ---- 1. Etkinlik dosyası
const yol = (arg[0] || '').replace(/\\/g, '/');
if (!yol || yol.startsWith('--')) dur('Etkinlik yolunu verin. Örnek: node tools/etkinlik-yayina-hazirla.mjs Sosyal/x.html --soru 16 --kazanim "SB.4.3.6 ..."');
const klasor = yol.split('/')[0];
if (klasor === 'Oyunlar') dur('Oyunlar klasörü takibe alınmaz (öğretmenin kararı).');
if (klasor === 'GorselSanatlar' || klasor === 'Muzik') dur(`${klasor} klasörü puansızdır, takibe alınmaz (öğretmenin kararı 2026-12-19).`);
if (!KONULAR[klasor]) dur(`Ders klasörü tanınmadı: ${klasor} (beklenen: ${Object.keys(KONULAR).join(', ')})`);
if (!existsSync(join(KOK, yol))) dur('Dosya yok: ' + yol);
const soru = Number(al('--soru'));
if (!Number.isInteger(soru) || soru < 1) dur('--soru <sayı> gerekli (etkinlikteki soru sayısı).');
const kazanim = al('--kazanim');
if (!kazanim) dur('--kazanim "<kod ve açıklama>" gerekli. Kazanım kodunu uydurmayın; emin değilseniz "(doğrulanmalı)" ekleyin.');
const tur = al('--tur') || 'etkinlik';
if (!['etkinlik', 'degerlendirme'].includes(tur)) dur('--tur etkinlik | degerlendirme olmalı.');

adim('Etkinlik dosyası denetleniyor: ' + yol);
const html = readFileSync(join(KOK, yol), 'utf8');
if (!html.includes('4d:activity-finished')) dur("Dosya '4d:activity-finished' sonuç mesajını göndermiyor. Sonuç kodu olmayan etkinlik ders klasörüne konmaz.");
// Kimlik okuma, tools/sonuc-takip-kontrol.mjs ile aynı kalıplar (ikisi aynı kimliği görmeli).
const idler = [...new Set([
  /activityId\s*:\s*['"]([a-z0-9-]{3,60})['"]/g, /(?:ACTIVITY_ID|DORTD_ACTIVITY)\s*=\s*['"]([a-z0-9-]{3,60})['"]/g,
  /OYUN\s*=\s*\{\s*["']?id["']?\s*:\s*["']([a-z0-9-]{3,60})["']/g, /createResultBook\(\s*['"]([a-z0-9-]{3,60})['"]/g,
].flatMap(r => [...html.matchAll(r)].map(m => m[1])))];
if (idler.length !== 1) dur(`Etkinlik kimliği tek ve açık bulunamadı (bulunan: ${idler.join(', ') || 'yok'}). OYUN.id ya da activityId sabit yazılmalı.`);
const id = idler[0];
let ad = al('--ad') || (html.match(/OYUN\s*=\s*\{[^}]*?\bad\s*:\s*'([^']+)'/) || [])[1] || (html.match(/<title>([^<]+)<\/title>/) || [])[1];
if (!ad) dur('Etkinlik adı bulunamadı; --ad "<Ders> • <Ad>" verin.');
ad = ad.trim();
if (!ad.includes('•')) ad = `${KONULAR[klasor]} • ${ad}`;
if (!html.includes('4d:answer')) console.log("  ! Uyarı: '4d:answer' (soru soru kayıt) yok; yalnız bitiş sonucu kaydedilir.");
console.log(`  kimlik: ${id} · ad: ${ad} · ${soru} soru · ${tur}`);

// ---- 2. Portal kopyası
adim('Portal dalının temiz kopyası hazırlanıyor (Yerel/portal-yayin)');
git(['fetch', '-q', 'origin', `${DAL}:refs/remotes/origin/${DAL}`]);
if (!existsSync(KOPYA)) git(['worktree', 'add', '--detach', KOPYA, `origin/${DAL}`]);
else {
  if (git(['status', '--porcelain'], KOPYA)) dur('Yerel/portal-yayin içinde kaydedilmemiş değişiklik var; önce Claude incelesin.');
  const ileride = git(['rev-list', '--count', `origin/${DAL}..HEAD`], KOPYA);
  // --devam: aynı turda birden çok etkinlik; önceki hazırlığın (gönderilmemiş yerel commit) üstüne ekler.
  if (var_('--devam')) {
    try { git(['merge-base', '--is-ancestor', `origin/${DAL}`, 'HEAD'], KOPYA); } catch { dur('Yerel/portal-yayin portal dalının gerisinde; --devam olmadan baştan başlayın.'); }
    console.log(`  --devam: önceki ${ileride} hazırlık commit'inin üstüne ekleniyor`);
  } else {
    if (ileride !== '0') dur(`Yerel/portal-yayin içinde gönderilmemiş ${ileride} commit var (önceki hazırlık). Aynı turdaysa --devam ekleyin; değilse önce gönderin ya da atın.`);
    git(['checkout', '-q', '--detach', `origin/${DAL}`], KOPYA);
  }
}
const listeYolu = join(KOPYA, 'portal', 'etkinlik-kayitlari.json');
const ham = readFileSync(listeYolu, 'utf8');
const liste = JSON.parse(ham);
if (liste.otomatikSonuc.some(e => e.id === id)) dur(`"${id}" zaten takip listesinde. Değişiklik gerekmiyorsa yalnız main'e gönderin.`);
if (liste.otomatikSonuc.some(e => e.yol === yol)) dur(`${yol} başka bir kimlikle takipte; kimliği değiştirmek eski kayıtları koparır, Claude'a sorun.`);
const derste = !var_('--ders-listesinde-degil');
const kayit = {id, yol, ad, konu: KONULAR[klasor], kazanim, maxTotal: soru, dersListesinde: derste, tur, soruSayisi: soru};
const nl = ham.includes('\r\n') ? '\r\n' : '\n';
const satirlar = ham.split(/\r?\n/);
function ekle(dizi, metin) { // dizinin kapanış satırından önce, aynı biçimde (tek satır nesne) ekler
  const bas = satirlar.findIndex(s => s.includes(`"${dizi}"`));
  const son = satirlar.findIndex((s, i) => i > bas && /^\s*\],?\s*$/.test(s));
  if (bas < 0 || son < 0) dur(`etkinlik-kayitlari.json içinde "${dizi}" listesi bulunamadı.`);
  satirlar[son - 1] = satirlar[son - 1].replace(/\s*$/, '') + ',';
  satirlar.splice(son, 0, '    ' + metin);
}
ekle('otomatikSonuc', JSON.stringify(kayit));
// Eski ("bitirdim" ile izlenen) etkinlik ders listesinde zaten olabilir: ikinci kez eklenmez.
const zatenDerste = (liste.seciliEtkinlikler || []).some(s => s.yol === yol);
if (derste && !zatenDerste) ekle('seciliEtkinlikler', JSON.stringify({yol, ad}));
const yeni = satirlar.join(nl);
JSON.parse(yeni); // bozulmadı mı?
writeFileSync(listeYolu, yeni);
console.log('  takip listesine eklendi' + (derste ? ' (ders listesinde de)' : ''));

try {
  adim('katalog-esitle (portal dosyaları listeye göre güncelleniyor)');
  calis('node', ['tools/katalog-esitle.mjs'], KOPYA);
  adim('Portal denetimi (verify-appsscript-integration)');
  calis('node', ['.github/scripts/verify-appsscript-integration.mjs'], KOPYA);

  // ---- 3. İçerik listesi + portal sonuç testi
  adim('İçerik listesi (icerik-katalogu.json) yerelde güncelleniyor (GitHub da aynısını yapar)');
  calis('node', ['tools/icerik-katalogu-guncelle.mjs'], KOK);
  if (var_('--ara')) {
    // Aynı turda başka etkinlik de eklenecek: genel denetim ve portal testi son etkinlikte (--ara olmadan) bir kez çalışır.
    console.log('  --ara: sonuç takip denetimi ve portal testi turun son etkinliğine bırakıldı');
  } else {
    adim('Sonuç takip denetimi (sonuc-takip-kontrol, hazırlanan listeyle)');
    calis('node', ['tools/sonuc-takip-kontrol.mjs', '--portal-list', listeYolu], KOK);
    adim('Portal sonuç testi (her takipli etkinlik portal içinde açılıp sonucu kaydediliyor mu?)');
    const codexNM = join(homedir(), '.cache', 'codex-runtimes', 'codex-primary-runtime', 'dependencies', 'node', 'node_modules');
    calis('node', ['tools/portal-sonuc-testi.mjs', '--dosya', join(KOPYA, 'portal', 'appsscript', 'OgrenciGiris_Guncel.html')], KOK,
      existsSync(codexNM) && !process.env.NODE_PATH ? {NODE_PATH: codexNM} : {});
  }
} catch (e) {
  git(['reset', '--hard', '-q'], KOPYA); // yalnız bu araca ait kopya; yarım kalan değişiklik silinir
  dur('Bir denetim geçmedi (ayrıntı yukarıda). Portal kopyası temizlendi; düzeltip komutu yeniden çalıştırın.');
}

const mesaj = `Takip: ${ad.split('•').pop().trim()} (${id}, ${soru} soru)`;
git(['add', '-A'], KOPYA);
git(['commit', '-q', '-m', mesaj], KOPYA);
console.log(`  yerel commit: ${mesaj}`);

// ---- 4. TEST40 maddesi
let tNo = '';
if (!var_('--test40-yok')) {
  adim('TEST40 deneme listesine madde ekleniyor');
  const lp = join(KOK, 'IYILESTIRME-LISTESI.md');
  let metin = readFileSync(lp, 'utf8');
  const tumu = metin + (existsSync(join(KOK, 'IYILESTIRME-ARSIV.md')) ? readFileSync(join(KOK, 'IYILESTIRME-ARSIV.md'), 'utf8') : '');
  const n = Math.max(0, ...[...tumu.matchAll(/\bT(\d{1,3})\b/g)].map(m => +m[1])) + 1;
  tNo = 'T' + n;
  const bugun = new Date().toISOString().slice(0, 10);
  const madde = `- [ ] ${tNo}. (${bugun}, hazır, denenmedi) **${ad.split('•').pop().trim()}** \`${yol}\` (\`${id}\`, ${soru} soru): ` +
    `TEST40 ile portaldan ${KONULAR[klasor]} listesinden aç → 2 soru çöz → kapat, yeniden aç: kayıtlı sorular kilitli olmalı → ` +
    `"Bitir / karnemi gör" → \`ETKINLIK_CEVAPLARI\`nda soru satırları, \`ETKINLIK_SONUCLARI\`nda bir satır görünmeli.`;
  const lnl = metin.includes('\r\n') ? '\r\n' : '\n';
  const baslik = metin.match(/^## TEST40 deneme listesi.*$/m);
  if (!baslik) console.log('  ! "TEST40 deneme listesi" başlığı bulunamadı; madde eklenmedi.');
  else {
    const yer = baslik.index + baslik[0].length;
    metin = metin.slice(0, yer) + lnl + madde + metin.slice(yer).replace(/^\r?\n/, lnl);
    writeFileSync(lp, metin);
    console.log('  ' + tNo + ' eklendi');
  }
}

console.log(`
✓ HAZIR (gönderilmedi). Yayın sırası — öğretmenin "evet"inden sonra:
  1) Portal kaydı (canlıya çıkar):  git -C Yerel/portal-yayin push origin HEAD:${DAL}
  2) main: git add ${yol} icerik-katalogu.json IYILESTIRME-LISTESI.md ; git commit ; git push origin main
  Ters sıra İçerik bekçisini kırmızı yapar. Sonra: 4d-canli-kontrol${tNo ? ' ve öğretmen ' + tNo + "'i dener" : ''}.`);
