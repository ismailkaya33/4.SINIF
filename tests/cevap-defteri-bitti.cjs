// Cevap defteri: bütün soruları kayıtlı etkinlik öğrenciye "bitti", bir kısmı kayıtlı olan "yarım" görünür.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root='portal/appsscript/';
let data={};
// Sahte tablo: getRange hangi sütundan istenirse istensin satırları olduğu gibi verir;
// bu yüzden ETKINLIK_CEVAPLARI satırları burada yalnız [OgrenciNo, Etkinlik] (B, C sütunları).
const ctx=vm.createContext({oturumKaydi_:t=>t==='valid'?{no:40}:null,kayitNoIle_:no=>({no}),SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:name=>data[name]?{getLastRow:()=>data[name].length+1,getRange:()=>({getValues:()=>data[name],getDisplayValues:()=>data[name]})}:null})}});
vm.runInContext(['EtkinlikKayitDefteri.gs','OgrenciCalismaDurumu.gs','EtkinlikSonuclari.gs'].map(p=>fs.readFileSync(root+p,'utf8')).join('\n'),ctx);
const run=()=>ctx.ogrenciIlerlemeOzeti('valid');
const once=run().etkinlikSayisi;
// 24 soruluk Çocuk Yaşantıları: 10 cevap -> yarım
data.ETKINLIK_CEVAPLARI=Array.from({length:10},()=>['40','insan-farkliyasamlar']);
data.ETKINLIK_CEVAPLARI.push(['39','insan-farkliyasamlar']); // başka öğrenci sayılmaz
let r=run();
assert.ok(!r.kaydedilenEtkinlikler.includes('insan-farkliyasamlar'));
assert.deepEqual(JSON.parse(JSON.stringify(r.yarimEtkinlikler)),[{id:'insan-farkliyasamlar',cevap:10,toplam:24}]);
assert.equal(r.etkinlikSayisi,once);
// 24 cevap -> bitti (bitiş sonucu gelmemiş olsa da)
data.ETKINLIK_CEVAPLARI=Array.from({length:24},()=>['40','insan-farkliyasamlar']);
r=run();
assert.ok(r.kaydedilenEtkinlikler.includes('insan-farkliyasamlar'));
assert.equal(r.yarimEtkinlikler.length,0);
assert.equal(r.etkinlikSayisi,once+1);
assert.equal(r.toplam,0,'doğru/yanlış oranına cevap defteri eklenmez');
// Bitiş sonucu varsa yarım listesine girmez, iki kez sayılmaz
data.ETKINLIK_CEVAPLARI=Array.from({length:3},()=>['40','fen-besinlerdegerlendirme']);
data.ETKINLIK_SONUCLARI=[['40','fen-besinlerdegerlendirme','',100,36,136,0,0,1]];
r=run();
assert.ok(r.kaydedilenEtkinlikler.includes('fen-besinlerdegerlendirme'));
assert.equal(r.yarimEtkinlikler.length,0);
assert.equal(r.etkinlikSayisi,once+1);
// Yeni bildirim listesi: Yetişkinler ve Çocuklar bildirilebilir
assert.equal(ctx.seciliEtkinlikMi_('Insanhaklari/cocukveyetiskinfarklar.html'),true);
const html=fs.readFileSync(root+'OgrenciGiris_Guncel.html','utf8');
for(const block of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi))new vm.Script(block[1]);
assert.ok(!/if\(!r\.kilitli\)\{kaydedilenEtkinlikler\.add/.test(html),'tek cevap "bitti" saymamalı');
console.log('PASS: tam cevap = bitti, kısmi = yarım, öğrenci ayrımı, çift sayım yok, Yetişkinler ve Çocuklar bildirilebilir, portal sözdizimi.');
