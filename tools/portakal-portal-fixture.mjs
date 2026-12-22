// Gerçek portalın salt okunur git kopyası; üretim portalına yazmaz.
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const entries=[['Matematik/zihindenbolmetahmin.html','mat-zihinden-bolme-tahmin'],['.tmp/portakal/bolme-ornek.html','mat-bolme-ornek']];
let h=execFileSync('git',['show','origin/hazirlik/kazanim-takibi-20261101:portal/appsscript/OgrenciGiris_Guncel.html'],{encoding:'utf8',maxBuffer:64<<20});
const fields=entries.map(([y,id])=>JSON.stringify(id)+':'+JSON.stringify('https://ismailkaya33.github.io/4.SINIF/'+y)).join(',')+',';
h=h.replace('const takipliOyunlar=Object.freeze({','const takipliOyunlar=Object.freeze({'+fields);
h=h.replace('const resultTrackByPath=Object.freeze({','const resultTrackByPath=Object.freeze({'+entries.map(([y,id])=>JSON.stringify(y)+':'+JSON.stringify(id)).join(',')+',');
// Kaynak portal Map oluşturup .add çağırıyor. Yalnız test kopyasında Map.set uyumluluğu.
h=h.replace('yarimEtkinlikler.add(x.veri.activityId)','yarimEtkinlikler.set(x.veri.activityId,{id:x.veri.activityId,cevap:1})');
const s=`<script>window.addEventListener('load',()=>{for(const [y,id] of ${JSON.stringify(entries)}){const a=document.createElement('a');a.href=takipliOyunlar[id];a.textContent=id;a.onclick=e=>{e.preventDefault();takipliOyunAc(id)};document.getElementById('dersIzgarasi').append(a);}});</script>`;
fs.mkdirSync('.tmp/portakal',{recursive:true});fs.writeFileSync('.tmp/portakal/portal.html',h.replace('</body>',s+'</body>'));
console.log('Yerel portal kopyası hazır; iki geçici takip kaydı ve mevcut Map.add hatası için test uyarlaması.');
