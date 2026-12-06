// Yalnız yerel portal taslağını oluşturur; dal, commit ve yayın değiştirmez. --grup R1b ikinci grubu seçer.
const fs=require('fs'),cp=require('child_process'),path=require('path');
const ref='origin/hazirlik/kazanim-takibi-20261101';
const groupIndex=process.argv.indexOf('--grup'),group=groupIndex>=0?process.argv[groupIndex+1]:'R1a';
if(!['R1a','R1b','R1c','R1d','R2a','R2b','R2c','R2d','R3a','R3b','R3c','R4a','R4b'].includes(group))throw Error('Bilinmeyen grup: '+group);
const root=path.resolve(__dirname,'..'),out=path.join(root,'Baski/Kontrol',group,'portal-hazir');
const git=(...args)=>cp.execFileSync('git',args,{cwd:root,maxBuffer:32*1024*1024});
const files=git('ls-tree','-r','--name-only',ref).toString('utf8').trim().split('\n').filter(p=>p.startsWith('portal/')||['tools/katalog-esitle.mjs','.github/scripts/verify-appsscript-integration.mjs','Fen/besinlerdegerlendirme.html','test/oruntuler.html'].includes(p));
for(const p of files){const dest=path.join(out,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,git('show',ref+':'+p));}
const file=path.join(out,'portal/etkinlik-kayitlari.json'),original=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),catalog=JSON.parse(original);
const oldAutomatic=new Set(catalog.otomatikSonuc.map(e=>e.id)),oldSelected=new Set(catalog.seciliEtkinlikler.map(e=>e.yol));
const additions=group==='R4b'?[
  ['sos-ilgi-ihtiyac-yetenek','Sosyal/ilgiihtiyacyetenek.html','Sosyal • İlgi, İhtiyaç ve Yetenek','İlgi, ihtiyaç ve yetenek (kazanım kodu doğrulanmalı)',9],
  ['sos-kendini-onun-yerine-koy','Sosyal/kendinionunyerinekoy.html','Sosyal • Kendini Onun Yerine Koy','Empati ve farklılıklara saygı (kazanım kodu doğrulanmalı)',13]
]:group==='R4a'?[
  ['sos-aile-tarihi','Sosyal/ailetarihi.html','Sosyal • Aile Tarihi','Aile tarihi (kazanım kodu doğrulanmalı)',16]
]:group==='R3c'?[
  ['fen-besin-akademisi','Fen/besinakademisi.html','Fen • Besin Akademisi','Besin içerikleri (kazanım kodu doğrulanmalı)',16],
  ['fen-unite-degerlendirme-1','Fen/unitedegerlendirme1.html','Fen • 1. Ünite Değerlendirme','F.4.1',24,'degerlendirme']
]:group==='R3b'?[
  ['fen-dunya-hareketleri-1','Fen/dunyaninhareketleri.html','Fen • Dünya’nın Hareketleri 1','F.4.1.2.1 - F.4.1.2.2',16],
  ['fen-dunya-hareketleri-2','Fen/dunyaninhareketleri2.html','Fen • Dünya’nın Hareketleri 2','F.4.1.2.1 - F.4.1.2.2',16],
  ['fen-dunya-hareketleri-3','Fen/dunyaninhareketleri3.html','Fen • Dünya’nın Hareketleri 3','F.4.1.2.1 - F.4.1.2.2',20]
]:group==='R3a'?[
  ['fen-madenler-1','Fen/madenler.html','Fen • Madenler ve Fosiller','Madenler ve fosiller (kazanım kodu doğrulanmalı)',18],
  ['fen-madenler-2','Fen/madenler2.html','Fen • Maden Kaşifleri','Madenler (kazanım kodu doğrulanmalı)',20],
  ['fen-fosiller-1','Fen/fosiller.html','Fen • Paleontolog Akademisi','Fosiller (kazanım kodu doğrulanmalı)',13],
  ['fen-fosiller-2','Fen/fosiller2.html','Fen • Fosil Laboratuvarı','Fosiller (kazanım kodu doğrulanmalı)',11]
]:group==='R2d'?[
  ['tur-metnin-konusu','Turkce/metninkonusu.html','Türkçe • Oku, Yakala, Konuyu Bul','Metnin konusu (kazanım kodu doğrulanmalı)',16],
  ['tur-metnin-bolumleri','Turkce/metninbolumleri.html','Türkçe • Metnin Bölümleri','Metnin bölümleri (kazanım kodu doğrulanmalı)',14],
  ['tur-metin-mimarlari','Turkce/metinmimarlari.html','Türkçe • Metin Mimarları','Metnin bölümleri (kazanım kodu doğrulanmalı)',16],
  ['tur-hikaye-dedektifi','Turkce/hikayededektifi.html','Türkçe • Hikâye Dedektifi','Olayın gelişimini tahmin etme (kazanım kodu doğrulanmalı)',16]
]:group==='R2c'?[
  ['tur-dil-koruyucusu','Turkce/dilkoruyucusu.html','Türkçe • Dil Muhafızları','Yabancı sözcüklerin Türkçe karşılıkları (kazanım kodu doğrulanmalı)',20],
  ['tur-noktalama-isaretleri','Turkce/noktalamaisaretleri.html','Türkçe • Yazım Laboratuvarı','T.4.4.10',16],
  ['tur-harf-hece','Turkce/harfhece.html','Türkçe • Harf, Hece ve Sözlük Sırası','Harf, hece ve sözlük sırası (kazanım kodu doğrulanmalı)',64]
]:group==='R2b'?[
  ['tur-gercek-mecaz-terim-1','Turkce/gercekmecazterim.html','Türkçe • Gerçek, Mecaz ve Terim Anlam','Gerçek, mecaz ve terim anlam (kazanım kodu doğrulanmalı)',18],
  ['tur-gercek-mecaz-terim-2','Turkce/gercekmecazterim2.html','Türkçe • Sözcük Dedektifleri','T.4.3.10',20],
  ['tur-dogrusunu-yaz','Turkce/dogrusunuyaz.html','Türkçe • Yazım Ustası','Yazım kuralları (kazanım kodu doğrulanmalı)',120]
]:group==='R2a'?[
  ['tur-es-sesli-1','Turkce/essesli.html','Türkçe • Eş Sesli Sözcükler','Eş sesli sözcükler (kazanım kodu doğrulanmalı)',16],
  ['tur-es-sesli-2','Turkce/essesli2.html','Türkçe • Eş Sesli Sözcükler 2','Eş sesli sözcükler (kazanım kodu doğrulanmalı)',18],
  ['tur-es-zit-anlam','Turkce/eszitanlam.html','Türkçe • Eş ve Zıt Anlamlı Sözcükler','Eş ve zıt anlamlı sözcükler (kazanım kodu doğrulanmalı)',22]
]:group==='R1d'?[
  ['mat-sayilar','Matematik/sayilar.html','Matematik • Sayılar','Doğal sayılar ve basamak değeri (kazanım kodu doğrulanmalı)',14],
  ['mat-karsilastir-sirala','Matematik/sayilarikarsilastirsirala.html','Matematik • Sayıları Karşılaştır ve Sırala','Sayıları karşılaştırma ve sıralama (kazanım kodu doğrulanmalı)',41]
]:group==='R1c'?[
  ['mat-oruntuler-ana','Matematik/oruntuler.html','Matematik • Sayı Örüntüsü Laboratuvarı','Sayı örüntüleri (kazanım kodu doğrulanmalı)',20],
  ['mat-kayipsayilar-ana','Matematik/kayipsayilar.html','Matematik • Gizemli Hazine Kasası','Çıkarmada verilmeyen sayılar (kazanım kodu doğrulanmalı)',20],
  ['mat-sayi-problemleri','Matematik/sayiproblemleri.html','Matematik • Sayı Problemleri Atölyesi','Doğal sayılar ve sayı problemleri (kazanım kodu doğrulanmalı)',16]
]:group==='R1b'?[
  ['mat-zihinden-toplama','Matematik/zihindentoplama.html','Matematik • Zihinden Toplama Ustaları','Zihinden toplama (kazanım kodu doğrulanmalı)',15],
  ['mat-zihinden-cikarma','Matematik/zihindencikarma.html','Matematik • Zihinden Çıkarma Ustaları','Zihinden çıkarma (kazanım kodu doğrulanmalı)',13],
  ['mat-toplama2','Matematik/toplama2.html','Matematik • Uzay Gemisi Tamiri','Doğal sayılarla toplama ve tahmin (kazanım kodu doğrulanmalı)',16]
]:[
  ['mat-yuvarlama','Matematik/yuvarlama.html','Matematik • Yuvarlama Ustası','Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',20],
  ['mat-yuvarlama2','Matematik/yuvarlama2.html','Matematik • Yuvarlama Operasyonu','Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',12],
  ['mat-toplama','Matematik/toplama.html','Matematik • Toplama Yapalım','Doğal sayılarla toplama (kazanım kodu doğrulanmalı)',16]
];
for(const [id,yol,ad,kazanim,soruSayisi,tur='etkinlik'] of additions){
  const konu={Matematik:'Matematik',Turkce:'Türkçe',Fen:'Fen Bilimleri',Sosyal:'Sosyal Bilgiler',Insanhaklari:'İnsan Hakları, Yurttaşlık ve Demokrasi',Trafik:'Trafik Güvenliği'}[yol.split('/')[0]];
  if(!konu)throw Error('Bilinmeyen ders: '+yol);
  const existing=catalog.otomatikSonuc.find(e=>e.id===id||e.yol===yol);
  if(existing){if(existing.id!==id||existing.yol!==yol||existing.soruSayisi!==soruSayisi||existing.konu!==konu||existing.tur!==tur)throw Error('Mevcut kayıtla çelişki: '+id);}
  else catalog.otomatikSonuc.push({id,yol,ad,konu,kazanim,maxTotal:soruSayisi,dersListesinde:true,tur,soruSayisi});
  if(!catalog.seciliEtkinlikler.some(e=>e.yol===yol))catalog.seciliEtkinlikler.push({yol,ad});
}
const automatic=catalog.otomatikSonuc.filter(e=>!oldAutomatic.has(e.id)),selected=catalog.seciliEtkinlikler.filter(e=>!oldSelected.has(e.yol));
let text=original;
if(automatic.length)text=text.replace(/(\n  \],\n  "seciliEtkinlikler": \[)/,',\n'+automatic.map(e=>'    '+JSON.stringify(e)).join(',\n')+'$1');
if(selected.length)text=text.replace(/(\n  \]\n\}\s*)$/,',\n'+selected.map(e=>'    '+JSON.stringify(e)).join(',\n')+'$1');
if(JSON.stringify(JSON.parse(text))!==JSON.stringify(catalog))throw Error('Katalog ekleme doğrulaması başarısız');
fs.writeFileSync(file,text);
cp.execFileSync(process.execPath,['tools/katalog-esitle.mjs'],{cwd:out,env:{...process.env,DEFTER_KAYNAK:'main'},stdio:'inherit'});
fs.writeFileSync(path.join(out,'KAYNAK.txt'),ref+'\n'+git('rev-parse',ref).toString('utf8').trim()+'\n');
console.log('Yayın yapılmadı. Yerel portal taslağı: '+out);
