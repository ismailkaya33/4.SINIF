// Yalnız yerel Baski/Kontrol/R1a/portal-hazir taslağını oluşturur; dal, commit ve yayın değiştirmez.
const fs=require('fs'),cp=require('child_process'),path=require('path');
const ref='origin/hazirlik/kazanim-takibi-20261101';
const root=path.resolve(__dirname,'..'),out=path.join(root,'Baski/Kontrol/R1a/portal-hazir');
const git=(...args)=>cp.execFileSync('git',args,{cwd:root,maxBuffer:32*1024*1024});
const files=git('ls-tree','-r','--name-only',ref).toString('utf8').trim().split('\n').filter(p=>p.startsWith('portal/')||['tools/katalog-esitle.mjs','.github/scripts/verify-appsscript-integration.mjs','Fen/besinlerdegerlendirme.html','test/oruntuler.html'].includes(p));
for(const p of files){const dest=path.join(out,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,git('show',ref+':'+p));}
const file=path.join(out,'portal/etkinlik-kayitlari.json'),original=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),catalog=JSON.parse(original);
const oldAutomatic=new Set(catalog.otomatikSonuc.map(e=>e.id)),oldSelected=new Set(catalog.seciliEtkinlikler.map(e=>e.yol));
const additions=[
  ['mat-yuvarlama','Matematik/yuvarlama.html','Matematik • Yuvarlama Ustası','Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',20],
  ['mat-yuvarlama2','Matematik/yuvarlama2.html','Matematik • Yuvarlama Operasyonu','Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',12],
  ['mat-toplama','Matematik/toplama.html','Matematik • Toplama Yapalım','Doğal sayılarla toplama (kazanım kodu doğrulanmalı)',16]
];
for(const [id,yol,ad,kazanim,soruSayisi] of additions){
  const existing=catalog.otomatikSonuc.find(e=>e.id===id||e.yol===yol);
  if(existing){if(existing.id!==id||existing.yol!==yol||existing.soruSayisi!==soruSayisi)throw Error('Mevcut kayıtla çelişki: '+id);}
  else catalog.otomatikSonuc.push({id,yol,ad,konu:'Matematik',kazanim,maxTotal:soruSayisi,dersListesinde:true,tur:'etkinlik',soruSayisi});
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
