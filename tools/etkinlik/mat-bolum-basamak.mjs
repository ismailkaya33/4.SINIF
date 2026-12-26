const cizgi = '#202429';
const sari = '#ffdb7b';
const yesil = '#d0e9df';
const acik = '#fff8e8';

const robot = `<g stroke="${cizgi}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 43v10h-8m28-10v10h8M22 37l-9 3m33-3 9 3m1-1 6-9m-9-2 3 5 5 2 5-4" fill="none"/>
  <rect x="22" y="30" width="24" height="17" rx="5" fill="${yesil}"/>
  <path d="M26 29c0-5-7-7-7-14a15 13 0 0 1 30 0c0 7-7 9-7 14v4H26z" fill="${sari}"/>
  <path d="M26 29h16m-11 8h6m-7-17q4 5 8 0" fill="none"/>
  <circle cx="27" cy="15" r="1.4"/><circle cx="41" cy="15" r="1.4"/>
</g>`;

const svg = (en, boy, icerik, etiket = '') => `<svg viewBox="0 0 ${en} ${boy}" width="${en}" style="max-width:100%;height:auto" ${etiket ? `role="img" aria-label="${etiket}"` : 'aria-hidden="true"'}>${icerik}</svg>`;
const svgUrl = (en, boy, icerik) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${en} ${boy}">${icerik}</svg>`)}")`;

const kutu = (x, y, rakam, acikMi) => `<g transform="translate(${x} ${y})">
  <rect width="48" height="50" rx="7" fill="${acikMi ? acik : '#b8c9c4'}" stroke="${cizgi}" stroke-width="2"/>
  <circle cx="24" cy="7" r="3" fill="${acikMi ? sari : '#68817b'}" stroke="${cizgi}"/>
  <text x="24" y="37" text-anchor="middle" font-size="24" font-weight="800" fill="${cizgi}">${rakam}</text>
</g>`;

const pano = svg(520, 208, `
  <rect width="520" height="208" rx="20" fill="#f7efda"/>
  <path d="M0 170h520v18a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#ead9b6"/>
  <g stroke="${cizgi}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M114 47l22-25 24 25m145 0 23-25 23 25M368 128v47q0 14 20 14h47q17 0 17-14v-12m-7-3h14m-12-7v7m10-7v7" fill="none"/>
    <rect x="86" y="48" width="292" height="101" rx="11" fill="#87b4a9"/>
    <circle cx="97" cy="138" r="2"/><circle cx="367" cy="138" r="2"/>
    <path d="M29 183 48 90h10l-19 93zm42 0 19-93h10l-19 93zM44 115h41m-46 20h42m-46 20h42m-45 19h41" fill="${sari}"/>
  </g>
  <text x="230" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="${cizgi}">DİJİTAL SONUÇ PANOSU</text>
  ${kutu(117, 83, '?', true)}${kutu(174, 83, '?', true)}${kutu(231, 83, '–', false)}${kutu(288, 83, '–', false)}
  <g transform="translate(273 5) scale(.86)">${robot}</g>`,
  'Duvara asılı ampullü sonuç panosu. Yanında merdiven ve kablo, üstünde ampul başlı Vıtvıt var.');

const stil = `<style>
  #sk .sk-maskot, #sk .sk-maskot-kucuk {
    background: ${acik} ${svgUrl(70, 57, robot)} center / contain no-repeat;
    border-radius: 50%;
  }
  #sk .sk-maskot { aspect-ratio: 70 / 57; align-self: center; }
  #sk .sk-maskot img, #sk .sk-maskot-kucuk img { visibility: hidden; }
  #sk .pano-rehber { margin: 14px auto 0; max-width: 780px; text-align: left; }
  #sk .pano-rehber summary, #sk .pano-kareli summary {
    cursor: pointer; padding: 10px 14px; background: ${yesil}; border-radius: 10px; font-weight: 700;
  }
  #sk .pano-rehber p { margin: 6px 0 14px; }
  #sk .pano-rehber svg { display: block; }
  #sk .sk-soru[data-tur="kareli"] { display: flex; flex-direction: column; }
  #sk .sk-soru[data-tur="kareli"] .sk-gorsel { order: 1; }
  #sk .sk-soru[data-tur="kareli"] .sk-alan { order: 2; }
  #sk .sk-soru[data-tur="kareli"] .sk-alt { order: 3; }
  #sk .sk-soru:has(.pano-kareli:not([open])) .sk-alan,
  #sk .sk-soru:has(.pano-kareli:not([open])) #sk-kontrol { display: none; }
  #sk .pano-kareli { text-align: center; }
  #sk .pano-kareli summary { margin-top: 4px; }
  #sk .sk-dykart { min-height: 180px; }
</style>`;

const bolmeKutusu = (bolunen, bolen, parca, bolum) => svg(240, 58, `
  <rect x="4" y="3" width="${8 + 15 * parca}" height="29" rx="5" fill="${sari}" stroke="${cizgi}" stroke-width="2"/>
  <path d="M75 5v47m0-26h52" fill="none" stroke="${cizgi}" stroke-width="2"/>
  <g font-family="monospace" font-size="24" font-weight="700" fill="${cizgi}">
    <text x="9" y="25">${bolunen}</text><text x="85" y="22">${bolen}</text><text x="85" y="50">${bolum}</text>
  </g>`, `${bolunen} bölü ${bolen}. İlk alınan parça ${String(bolunen).slice(0, parca)}, bölüm ${bolum}.`);

const kurallar = `<details class="pano-rehber"><summary>Vıtvıt’ın örneklerine bak</summary>
  <h3>Bölen tek basamaklıysa</h3>
  ${bolmeKutusu(936, 3, 1, 312)}
  <p>İlk rakam 9, bölenden büyük. İlk rakam bölene eşit olsa da buradan başlarsın. Bölüm, bölünen kadar basamaklı olur.</p>
  ${bolmeKutusu(735, 8, 2, 91)}
  <p>7, 8’den küçük. İlk iki rakamla, yani 73’le başlarsın. Bölüm bir basamak kısalır. Burada bölüm 91, kalan 7’dir.</p>
  <h3>Bölen iki basamaklıysa</h3>
  ${bolmeKutusu(756, 21, 2, 36)}
  <p>İlk iki rakamın oluşturduğu 75, 21’den büyük. Bu parça bölene eşit olsa da buradan başlarsın. Bölüm bir basamak kısalır.</p>
  ${bolmeKutusu(184, 23, 3, 8)}
  <p>18, 23’ten küçük. Üçüncü rakamı da alıp 184’ten başlarsın. Bölüm iki basamak kısalır.</p>
  <h3>Kutuları say, sonra kontrol et</h3>
  <p>İlk parça bir kutu ister. Bundan sonra aşağı indireceğin her rakam da bir kutu ister. Bölüme yazdığın sıfır kendi kutusunu doldurur.</p>
  <p>Önce kestirdiğin kutu sayısını bölümün basamak sayısıyla karşılaştır. Sayılar farklıysa kestirimini ve işlemini gözden geçir. Sağlama için bölümle böleni çarp, kalanı ekle. Bölüneni bulmalısın. Kalan da bölenden küçük olmalı.</p>
</details>`;

const simgeler = {
  lamba: svg(74, 50, '<rect x="8" y="6" width="58" height="38" rx="10" fill="#d0e9df" stroke="#202429" stroke-width="2"/><path d="M22 25h10m-5-5v10m15 1h9" stroke="#202429" stroke-width="2" stroke-linecap="round"/><circle cx="47" cy="20" r="5" fill="#ffdb7b" stroke="#202429" stroke-width="2"/>'),
  dugme: svg(74, 50, '<path d="M11 42V8h52v34zM43 8v19h20" fill="#fff8e8" stroke="#202429" stroke-width="2"/><text x="26" y="27" text-anchor="middle" font-size="16" fill="#202429">÷</text><path d="M15 32h23m-23 5h15" stroke="#202429" stroke-width="2"/>'),
  mercek: svg(74, 50, '<circle cx="31" cy="21" r="15" fill="#d0e9df" stroke="#202429" stroke-width="2"/><path d="m43 32 14 12M23 20q0-6 7-7" fill="none" stroke="#202429" stroke-width="3" stroke-linecap="round"/>'),
  fis: svg(74, 50, '<rect x="15" y="6" width="44" height="38" rx="5" fill="#fff8e8" stroke="#202429" stroke-width="2"/><path d="M23 17h27M23 25h27m-27 8h12m7-1 4 4 7-8" fill="none" stroke="#202429" stroke-width="2" stroke-linecap="round"/>'),
};

const bolmePerdesi = `<details class="pano-kareli"><summary>Önce kaç kutu gerektiğini düşün, sonra işlem karelerini aç</summary></details>`;

const panoSatirlari = [
  { t: '618 : 6 → [1] [3]', dogru: true },
  { t: '739 : 8 → [0] [9] [2]', dogru: true },
  { t: '848 : 8 → [1] [0] [6]', dogru: false },
];
const satirZemini = svgUrl(460, 54, `<rect x="1" y="1" width="458" height="52" rx="9" fill="none" stroke="${cizgi}" stroke-width="2"/><circle cx="24" cy="27" r="6" fill="${sari}" stroke="${cizgi}" stroke-width="2"/><circle cx="436" cy="27" r="6" fill="${sari}" stroke="${cizgi}" stroke-width="2"/>`);
const panoSatirGorseli = `${svg(360, 38, `<rect x="1" y="1" width="358" height="36" rx="8" fill="${yesil}" stroke="${cizgi}" stroke-width="2"/><text x="180" y="25" text-anchor="middle" font-size="19" font-weight="700" fill="${cizgi}">Deneme Panosu</text>`, 'Deneme Panosu')}
<style>
  #sk .sk-soru[data-tur="isaretle"] .sk-sahne { grid-template-columns: minmax(0, 1fr); max-width: 460px; margin: auto; gap: 6px; }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne { min-height: 54px; padding: 8px 42px; font-size: clamp(16px, 4.7vw, 22px); background: ${acik} ${satirZemini} center / 100% 100% no-repeat; }
  #sk .sk-soru[data-tur="isaretle"] .sk-nesne.isaretli { background-color: ${yesil}; }
</style>`;

const kestirim = 'M.4.1.5.4.';
const tek = 'M.4.1.5.2.';
const iki = 'M.4.1.5.1.';
const gruplar = ['1 basamaklı', '2 basamaklı', '3 basamaklı'];

const istasyon = (ad, simge, rehber, sorular) => ({
  ad,
  sorular: sorular.map(({ gorsel, ...soru }) => ({ rehber: `Vıtvıt: ${rehber}`, gorsel: `${stil}${gorsel || simgeler[simge]}`, ...soru })),
});

export default {
  id: 'mat-bolum-basamak',
  ad: 'Pano Ustası: Bölüm Kaç Basamaklı?',
  ders: 'Matematik', dersAd: 'Matematik', tur: 'etkinlik',
  hedef: 'Matematik/bolumbasamaksayisi.html',
  renk: '#275c53',
  kapak: `${stil}${pano}${kurallar}`,
  giris: 'Ece ile Doruk, bilim şenliği için bir sonuç panosu kurdu. Kutu sayısı yanlışsa pano kırmızı yanıyor. Bölümü bulmadan kaç kutu açılacağını kestirebilir misin?',
  selam: 'Ben Vıtvıt! Panoda bölümün her rakamı için bir kutu açıyoruz. İstersen başlamadan önce örneklerime bak.',
  bolumler: [
    istasyon('İlk Rakam Testi', 'lamba', 'Bölümü hesaplamadan kutu sayısına karar ver.', [
      {
        id: 'b1', tur: 'secmeli', kazanim: kestirim, ozet: 'İlk rakam bölene eşitse basamak sayısını kestirme',
        yanilgi: 'boleni-cikardi',
        soru: 'Ece, 7042 : 7 için kutuları açacak. Sonucu hesaplamadan düşün. Bölüm kaç basamaklı olur?',
        secenekler: ['3 basamaklı', '4 basamaklı', '2 basamaklı'], dogru: 1,
        ipucu: 'İlk rakamla böleni karşılaştır. Eşitlik, ilk parçadan başlamaya engel mi?',
        aciklama: 'İlk rakam 7, bölen de 7. İlk kutu binler basamağından açılır. Yüzler, onlar ve birler de birer kutu ister. Toplam dört kutu açılır.',
      },
      {
        id: 'b2', tur: 'grupla', kazanim: kestirim, ozet: 'Bir basamaklı bölenle kutu sayısına göre kartları ayırma',
        yanilgi: 'hep-ayni-basamak', gruplar,
        soru: 'Doruk, deneme kartlarını buldu. İşlem yapmadan her kartı bölümünün basamak sayısına göre sepete taşı.',
        kartlar: [{ t: '53 : 6', g: 0 }, { t: '81 : 8', g: 1 }, { t: '899 : 9', g: 1 }, { t: '900 : 9', g: 2 }, { t: '374 : 3', g: 2 }, { t: '47 : 5', g: 0 }],
        ipucu: 'Önce 899 ve 900’ün ilk rakamlarına bak. Aynı bölenle neden farklı sepetlere gidebilirler?',
        aciklama: '53 ve 47’de ilk rakam yetmez. İkisine de bir kutu açılır. 81’de ilk rakam yeter, 899’da ilk iki rakam gerekir. İkisine de iki kutu açılır. 900 ve 374 ilk rakamdan başlar ve üçer kutu ister.',
      },
      {
        id: 'b3', tur: 'secmeli', kazanim: kestirim, ozet: 'İstenen basamak sayısından uygun bölme işlemini seçme',
        yanilgi: 'ilk-basamak-kucuk',
        soru: 'Ece panoda iki kutu açtı. Hangi işlemin bölümü iki basamaklıdır? Hesaplamadan seç.',
        secenekler: ['762 : 7', '687 : 7', '862 : 7'], dogru: 1,
        ipucu: 'İki kutu için ilk parçandan sonra yalnız bir rakam inmeli. Hangi seçenekte bu olur?',
        aciklama: '687’de 6, 7’den küçük. İlk parçan 68 olur ve geriye bir rakam kalır. İki kutu açılır. 762 ve 862’de ilk rakam tek başına yeter. İkisi de üç kutu ister.',
      },
      {
        id: 'b4', tur: 'dogruyanlis', kazanim: kestirim, ozet: 'İlk rakam küçükken ve eşitken verilen kutu kararlarını sınama',
        yanilgi: 'ilk-basamak-kucuk',
        soru: 'Doruk, iki deneme için de dört kutu açmak istiyor. İşlem yapmadan kararlarını denetle.',
        ifadeler: [
          ['5987 : 6 için dört kutu açılır.', false, '5, 6’dan küçük. İlk parça 59 olur. Üç kutu açılır.'],
          ['6004 : 6 için dört kutu açılır.', true, 'İlk rakam 6, bölene eşit. Dört kutu açılır.'],
        ],
        ipucu: 'İki bölünen de dört rakamlı. İlk parçayı seçince aşağı indirilecek rakamları say.',
        aciklama: 'Birinci işlemde 59 ile başlarsın ve ardından iki rakam indirirsin. İkinci işlemde 6 ile başlarsın ve ardından üç rakam indirirsin. İlk parça da bir kutu ister.',
      },
    ]),
    istasyon('Kutuları Aç', 'dugme', 'Önce kutu sayısını kestir. Sonra bölerek denetle.', [
      {
        id: 'b5', tur: 'kareli', kazanim: tek, a: 4207, b: 4, ozet: 'Dört basamaklı bölünenle kestirim ve kalanlı bölme',
        yanilgi: 'kalani-basamak-saydi',
        gorsel: `<div>${simgeler.dugme}${bolmePerdesi}</div>`,
        soru: 'Ece 4207 ışığı 4 eşit sıraya ayırıyor. Bir sırada kaç ışık olur, kaç ışık artar? Karelere bölümü ve kalanı yaz.',
        ipucu: 'Bir rakamı indirdiğinde elindeki sayı bölen için küçük kalırsa açtığın kutuyu boş bırakma.',
        aciklama: 'İlk rakam 4, bölene eşit. Dört kutu açılır. Bir sırada 1051 ışık olur, 3 ışık artar. 1051 × 4 + 3 işlemi 4207’yi verir. Artan 3, bölüm için açılan kutulara girmez.',
      },
      {
        id: 'b6', tur: 'bosluk', kazanim: kestirim, ozet: 'İlk alınan parçayı seçip bölümün basamak sayısını kestirme',
        yanilgi: 'ilk-basamak-kucuk',
        soru: 'Doruk, 846 ışığı 9 eşit sıraya ayırıyor. Önce kutu sayısını kestir. Sonra böl ve kartlarını kontrol et.',
        metin: '846 : 9 işleminde ilk alınan parça ___, bölüm ___ basamaklıdır.',
        dogru: ['84', '2'], celdirici: ['86', '3'],
        ipucu: 'İlk parça, sayının solundan başlar. Bir rakam daha gerektiğinde aradan rakam atlayabilir misin?',
        aciklama: '8, 9’dan küçük olduğu için 84’le başlarsın. İlk parça ve aşağı indirdiğin 6 için birer kutu açılır. Bölüm 94 çıkar. 94 × 9 = 846, yani ışık artmaz.',
      },
      {
        id: 'b7', tur: 'eslestir', kazanim: kestirim, ozet: 'Aynı bölenle farklı kutu sayılarını kestirip işlemle doğrulama',
        yanilgi: 'hep-ayni-basamak',
        soru: 'Ece üç deneme kurdu. Önce her işlemi gerektirdiği kutu sayısıyla eşleştir. Sonra bölerek eşlerini denetle.',
        ciftler: [['63 : 7', gruplar[0]], ['458 : 5', gruplar[1]], ['702 : 6', gruplar[2]]],
        ipucu: 'Bölünenin uzunluğuna bakmak yetmez. Her işlemde ilk parçanın bölenden büyük olup olmadığına bak.',
        aciklama: '63 : 7 işleminde ilk parça 63’tür, bölüm 9 çıkar. 458 : 5 işleminde 4, 5’ten küçük olduğu için 45 ile başlanır ve bölüm 91 olur, 3 artar. 702 : 6 işleminde 7, 6’dan büyük olduğu için bölüm üç basamaklıdır: 117.',
      },
      {
        id: 'b8', tur: 'kareli', kazanim: tek, a: 3214, b: 8, ozet: 'İlk rakam yetmeyince kestirimi sıfırlı bölümle doğrulama',
        yanilgi: 'sifir-atladi',
        gorsel: `<div>${simgeler.dugme}${bolmePerdesi}</div>`,
        soru: 'Doruk 3214 ışığı 8 eşit sıraya ayırıyor. Karelere bölümü ve kalanı yaz. Ortadaki basamağa ne yazacağına dikkat et.',
        ipucu: 'İlk bölüm rakamını yazdıktan sonra sıradaki rakamı indir. Orada bölen hiç yoksa o basamağa ne yazılır?',
        aciklama: '3, 8’den küçük. 32 ile başlayınca üç kutu yeter. Bölüm 401, kalan 6’dır. Ortadaki 0 da kutu doldurur. Sağlama yapınca 401 × 8 + 6 = 3214 çıkar.',
      },
    ]),
    istasyon('Pano Hatası', 'mercek', 'Kutuları ve rakamları ayrı ayrı denetle.', [
      {
        id: 'b9', tur: 'isaretle', kazanim: tek, ozet: 'Panoda atlanan ya da başa fazladan yazılan sıfırı bulma',
        yanilgi: 'sifir-atladi', sutun: 1, gorsel: panoSatirGorseli,
        soru: 'Pano bazı bölümleri yanlış gösteriyor. Bölüm için açılan kutu sayısı yanlış olan bütün satırlara dokun.',
        yonerge: 'Hatalı satırların hepsine dokunarak işaretle.',
        ogeler: panoSatirlari,
        ipucu: 'Bir sıfır bölümün başına yazılmış, biri aradan kaybolmuş olabilir. İlk parçayı bulup her satırı denetle.',
        aciklama: '618 : 6 işleminin bölümü 103’tür. Ortadaki sıfır atlanınca 13 görünür. 739 : 8 işleminin bölümü 92, kalanı 3’tür. Baştaki sıfıra kutu açılmaz. 848 : 8 işleminin bölümü 106’dır. O satırın üç kutusu doğru.',
      },
      {
        id: 'b10', tur: 'secmeli', kazanim: tek, ozet: 'Yanlış pano satırını, hatanın nedeniyle birlikte seçme',
        yanilgi: 'sifir-atladi',
        soru: 'Ece iki satır okudu. A satırında 465 : 5 için 93, B satırında 4260 : 6 için 71 yazıyor. Hangi satır yanlış? Neden?',
        secenekler: [
          'B satırı. Sonda sıfır eksik.',
          'B satırı. Başta sıfır fazla.',
          'A satırı. Sonda sıfır eksik.',
        ], dogru: 0,
        ipucu: 'Her satırda aşağı inen son rakamı bul. O rakam için de bir kutu doldurulmuş mu?',
        aciklama: '4260 : 6 işlemi 42 ile başlar. Son rakam olan 0 indiğinde bölüme 0 yazılır, çünkü 0 içinde 6 yoktur. Doğru bölüm 710’dur ve 710 × 6 = 4260. A satırı doğrudur: 93 × 5 = 465.',
      },
      {
        id: 'b11', tur: 'dogruyanlis', kazanim: tek, ozet: 'Bölümün basamaklarıyla kalanı birbirinden ayırma',
        yanilgi: 'kalani-basamak-saydi',
        soru: 'Doruk 593 : 6 işlemini yaptı. Bölümü 98, kalanı 5 buldu. Ece’nin pano önerilerini denetle.',
        ifadeler: [
          ['Bölüm için 9 ve 8’e birer kutu açalım.', true, 'Bölüm 98. İki rakamı için iki kutu gerekir.'],
          ['5’i üçüncü kutuya yazıp bölümü 985 gösterelim.', false, '5 kalandır. Kalan, panoda ayrı gösterilir.'],
        ],
        ipucu: 'Sağlamada hangi sayı bölenle çarpılır, hangi sayı en son eklenir?',
        aciklama: '98 × 6 + 5 = 593. 98, bölüm olduğu için panoda iki kutu doldurur. 5, kalan olarak ayrı gösterilir.',
      },
      {
        id: 'b12', tur: 'dogruyanlis', kazanim: kestirim, ozet: 'Kutu sayısı tutsa da işlemin sağlamasını yapma',
        yanilgi: 'tahmini-unuttu',
        soru: 'Doruk 2456 : 6 için üç kutu kestirdi. Panoda bölüm 408, kalan 2 göründü. Ece iki kontrol yaptı. Hangileri doğru?',
        ifadeler: [
          ['Görünen bölümün basamak sayısı kestirime uyuyor.', true, '408’in üç basamağı var. Kutu sayısı tutuyor.'],
          ['Kutu sayısı tuttuğu için 408 kesin doğru.', false, '408 × 6 + 2 işlemi 2456’yı vermez.'],
        ],
        ipucu: 'Bir sayının doğru uzunlukta olması, rakamlarının da doğru yerde olduğunu gösterir mi?',
        aciklama: 'Üç kutu doğru, ama panonun sayısı yanlış. 408 × 6 + 2 = 2450. Doğru bölüm 409’dur. 409 × 6 + 2 = 2456.',
      },
    ]),
    istasyon('Büyük Pano', 'fis', 'Bölen iki basamaklıysa karşılaştırmaya ilk iki rakamla başla.', [
      {
        id: 'b13', tur: 'sirala', kazanim: iki, ozet: 'İki basamaklı bölenle kestirim ve sağlama adımlarını sıralama',
        yanilgi: 'iki-basamakli-bolen',
        soru: 'Ece 483 : 24 için bir deneme planı yazdı. Kartları ilk adımdan son kontrole kadar sırala.',
        ogeler: [
          'Bölünenin ilk iki rakamını al.',
          'Aldığın parçayı bölenle karşılaştır.',
          'Nereden başlayacağına ve kutu sayısına karar ver.',
          'Bölümü ve kalanı bul.',
          'Sağlama yap ve basamak sayısını kestiriminle karşılaştır.',
        ],
        ipucu: 'Kutular, pano sonucu göstermeden önce açılır. Sonucu bulmayı hangi kartın arkasına koymalısın?',
        aciklama: '48, 24’ten büyük, bu yüzden bölüme iki kutu açılır. Sonra bölünce 20 bulunur, 3 artar. Hem iki kutu kestirimi tutar hem de 20 × 24 + 3 = 483 çıkar.',
      },
      {
        id: 'b14', tur: 'kareli', kazanim: iki, a: 859, b: 24, ozet: 'İki basamaklı bölenle bölümü ve kalanı bulma',
        yanilgi: 'iki-basamakli-bolen',
        gorsel: `<div>${simgeler.fis}${bolmePerdesi}</div>`,
        soru: 'Doruk 859 ışığı 24 eşit sıraya ayırıyor. Bir sırada kaç ışık olur, kaç ışık artar? Karelere bölümü ve kalanı yaz.',
        ipucu: '85 içinde 24 kaç kez var? Çarpa çarpa dene; bölenden büyük bir kalan bırakma.',
        aciklama: '85 ile başlarsın, çünkü 8 tek başına 24’ten küçüktür. Bir sırada 35 ışık olur, 19 ışık artar. 35 × 24 + 19 = 859 ve artan 19, bölen 24’ten küçüktür.',
      },
      {
        id: 'b15', tur: 'secmeli', kazanim: iki, ozet: 'İlk iki rakam bölene eşit olduğunda kutu sayısı ve nedenini seçme',
        yanilgi: 'boleni-cikardi',
        soru: 'Ece, 320 : 32 işlemi için panoya bir ayar notu bırakacak. Hangi notta hem kutu sayısı hem de nedeni doğru?',
        secenekler: [
          '1 kutu, çünkü bölen iki rakamlı.',
          '3 kutu, çünkü sayı üç basamaklı.',
          '2 kutu, çünkü parça bölene eşit.',
        ], dogru: 2,
        ipucu: 'İlk iki rakamın oluşturduğu sayı, böleni bir kez alabiliyor mu? Ardından kaç rakam iner?',
        aciklama: '32 ile başlarsın çünkü parça bölene eşit. Ardından 0 iner ve o da bir kutu ister. Bölüm 10’dur ve kalan yoktur.',
      },
      {
        id: 'b16', tur: 'grupla', kazanim: iki, ozet: 'Pano kestirimlerini gerçek bölümün basamak sayısıyla karşılaştırma',
        yanilgi: 'tahmini-unuttu',
        soru: 'Şenlik başlıyor! Ece ile Doruk’un kestirimleri kartlarda. Önce sen de kestir, sonra her işlemi yap. Karttaki kutu sayısı doğruysa “tutar” sepetine, yanlışsa “değişmeli” sepetine koy.',
        gruplar: ['Kutu sayısı tutar', 'Kutu sayısı değişmeli'],
        kartlar: [
          { t: '459 : 46 → 2 kutu', g: 1 }, { t: '621 : 31 → 2 kutu', g: 0 },
          { t: '581 : 58 → 1 kutu', g: 1 }, { t: '719 : 72 → 1 kutu', g: 0 },
        ],
        ipucu: 'Her kartta önce ilk iki rakama bak. İşlemi yapınca kestiriminle bölümün rakam sayısını karşılaştır. Karttaki sayı hangisine uyuyor?',
        aciklama: '459 : 46 için bölüm 9, kalan 45. Bir kutu yeter. 621 : 31 için bölüm 20, kalan 1. İki kutu uygun. 581 : 58 için bölüm 10, kalan 1. İki kutu gerekir. 719 : 72 için bölüm 9, kalan 71. Bir kutu uygun. Pano hazır!',
      },
    ]),
  ],
};
