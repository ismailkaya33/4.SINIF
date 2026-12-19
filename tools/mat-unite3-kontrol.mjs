// Ünite 3'e özgü içerik/cevap denetimi. Kaynak veriyi değiştirmez; raporları Baski/Kontrol'e yazar.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import portal from './etkinlik/mat-unite3-degerlendirme.mjs';
import kagit from './etkinlik-sayfasi/mat-unite3-degerlendirme.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'Baski/Kontrol/mat-unite3');fs.mkdirSync(out,{recursive:true});
const assert=(x,t)=>{if(!x)throw Error(t)};
const ps=portal.bolumler.flatMap(b=>b.sorular);
const ks=kagit.sayfalar.flatMap(page=>page.flatMap(b=>b.tur==='kareli'?b.islemler.map(x=>({...x,tur:'kareli'})):b.sorular?b.sorular.map(x=>({...x,kazanim:b.kazanim,tur:b.tur})):b.id?[b]:[]));
assert(ps.length===24&&portal.bolumler.every(b=>b.sorular.length===6),'4 × 6 portal sorusu');
assert(ks.length===20&&kagit.sayfalar.length===2,'20 kâğıt sorusu, 2 sayfa');
assert(new Set([...ps,...ks].map(q=>q.id)).size===44,'44 sabit benzersiz soru kimliği');
assert(new Set(ps.map(q=>q.tur)).size>=5,'En az 5 portal türü');
assert(ps.filter(q=>q.tur==='kareli'&&q.islem==='carpma').length>=2,'İki kareli çarpma');
assert(ps.filter(q=>q.tur==='kareli'&&q.islem!=='carpma').length>=2,'İki kareli bölme');
assert(ps.filter(q=>q.gorsel).length>=6,'En az 6 veri görseli');
const groups=[['M.4.1.4.1','M.4.1.4.2'],['M.4.1.4.3'],['M.4.1.4.4','M.4.1.4.5'],['M.4.1.4.6'],['M.4.1.5.1','M.4.1.5.2'],['M.4.1.5.3','M.4.1.5.4'],['M.4.1.5.5','M.4.1.5.6']];
const counts=[4,3,3,3,4,3,4];groups.forEach((g,i)=>assert(ps.filter(q=>g.includes(q.kazanim)).length===counts[i],'Kapsam: '+g.join(', ')));
const plan=JSON.parse(fs.readFileSync(path.join(root,'YillikPlan/yillik-plan.json'),'utf8'));
const names=new Map();const visit=v=>{if(v&&typeof v==='object'){if(v.kod&&v.ad)names.set(v.kod.replace(/\.$/,''),v.ad);Object.values(v).forEach(visit)}};visit(plan);
for(const q of [...ps,...ks])assert(names.has(q.kazanim)&&!/^M\.4\.1\.5\.[78]$/.test(q.kazanim),'Geçerli kapsam: '+q.id);
const calc=s=>vm.runInNewContext(s,{Math},{timeout:100});
const records=[];
for(const [label,items]of [['Portal',ps],['Kâğıt',ks]])for(const q of items){
 if(q.yuvarlama)assert(q.yuvarlama.yuvarlanan===Math.round(q.yuvarlama.sayi/100)*100,'En yakın yüzlüğe yuvarlama: '+q.id);
 let hs=q.hesaplar;
 if(q.tur==='kareli'&&q.islem&&q.islem!=='carpma'){
  const [a,op,b]=q.islem.match(/^(\d+)([x:])(\d+)$/).slice(1);const A=+a,B=+b;
  hs=op==='x'?[{islem:`${A} * ${B}`,cevap:A*B}]:[{islem:`Math.floor(${A} / ${B})`,cevap:Math.floor(A/B)},{islem:`${A} % ${B}`,cevap:A%B}];
 }
 assert(hs?.length,'Hesap kaydı: '+q.id);
 hs.forEach(h=>assert(Number.isFinite(h.cevap)&&calc(h.islem)===h.cevap,'Hatalı cevap: '+q.id+' '+h.islem));
 if(q.tur==='kisa'||q.tur==='sayidogrusu')assert(hs.some(h=>h.cevap===q.dogru),'Anahtar-hesap: '+q.id);
 if(q.tur==='eslestir')q.ciftler.forEach(([a,b])=>assert(calc(a.replace(/×/g,'*').replace(/:/g,'/'))===+b,'Eşleştirme: '+q.id));
 const cevap=q.tur==='dogruyanlis'?q.ifadeler.map(x=>x[1]?'D':'Y').join(', '):q.tur==='secmeli'?q.secenekler[q.dogru]:q.tur==='coktan'?q.sec[q.d]:q.tur==='eslestir'?q.ciftler.map(c=>c.join(' → ')).join('; '):['kisa','sayidogrusu'].includes(q.tur)?String(q.dogru):q.tur==='kareli'&&hs.length===2?`Bölüm ${hs[0].cevap}; kalan ${hs[1].cevap}`:q.cevap||hs.map(h=>h.cevap).join('; ');
 records.push({bolum:label,id:q.id,kazanim:q.kazanim,tur:q.tur,hesaplar:hs,cevap});
}
const norm=s=>s.toLocaleLowerCase('tr').replace(/\s/g,'');
const oldFiles=['carpmaustalari','kisayoldancarpma','carpmatahmin','carpmaproblemleri','bolmeustalari','bolmeatolyesi'];
const old=oldFiles.map(f=>({f,text:fs.readFileSync(path.join(root,`Matematik/${f}.html`),'utf8')}));
const identical=[];for(const q of ps)for(const o of old)if(norm(o.text).includes(norm(q.soru)))identical.push(q.id+':'+o.f);
assert(!identical.length,'Eski sorunun aynısı: '+identical.join(','));
const opHits=[];for(const q of [...ps,...ks]){
 const hs=records.find(r=>r.id===q.id).hesaplar;
 for(const h of hs){const m=h.islem.match(/^(\d+)\s*([*\/])\s*(\d+)$/);if(!m)continue;
 const re=new RegExp(`${m[1]}\\s*${m[2]==='*'?'[×x*]':'[:÷/]'}\\s*${m[3]}(?!\\d)`,'u');
 for(const o of old)if(re.test(o.text))opHits.push({id:q.id,islem:h.islem,kaynak:o.f});
 }}
fs.writeFileSync(path.join(out,'islem-benzerlikleri.json'),JSON.stringify(opHits,null,2));
const md=['# Cevap tablosu','', 'Her sayısal doğru cevap Node.js ile hesaplandı; ifadeler bağımsız ortamda yeniden çalıştırıldı. D/Y sırası kart sırasıdır. Bölme kayıtlarında ilk değer bölüm, ikinci değer kalandır.','',...['Portal','Kâğıt'].flatMap(label=>['## '+label,'','| Soru | Kazanım | İşlem → hesaplanan cevap | Anahtar |','|---|---|---|---|',...records.filter(r=>r.bolum===label).map(r=>`| ${r.id} | ${r.kazanim} | ${r.hesaplar.map(h=>h.islem+' → '+h.cevap).join('<br>')} | ${r.cevap} |`),'']),'## Yıllık plandaki kazanım adları (aynen)','',...groups.flat().map(k=>`- **${k}**: ${names.get(k)}`),'','Not: Planda kodların sonunda nokta var; kazanim alanlarında brifte istenen noktasız kodlar kullanıldı. Adlardaki “en çokiki”, “değişmesinin,sonucu” gibi kaynak yazımları yukarıda aynen korundu.'];
fs.writeFileSync(path.join(out,'cevap-tablosu.md'),md.join('\n'));
fs.writeFileSync(path.join(out,'cevap-tablosu.json'),JSON.stringify(records,null,2));
console.log(`✓ Portal: ${ps.length} soru, 4 × 6, ${new Set(ps.map(q=>q.tur)).size} tür, ${ps.filter(q=>q.gorsel).length} veri görseli. Kâğıt: ${ks.length} soru, 2 sayfa. ${records.flatMap(r=>r.hesaplar).length} hesap doğrulandı.`);
console.log('✓ Kapsam: '+counts.join('/')+'; M.4.1.5.7–8 yok. Tam metin tekrarı yok. İşlem benzerlikleri: '+opHits.length+' (rapora yazıldı).');
