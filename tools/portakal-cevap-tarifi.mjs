// Portakal Deposu ve ortak motorun iki eski etkinliği için yeniden açma tarifi.
export async function doldur(fr,q){
 const loc=s=>fr.locator(s);
 if(q.tur==='paketle'){
  const sor=q.sor||'kasa',v=sor==='kasa'?q.toplam/q.kasa:sor==='toplam'?q.kasaSayisi*q.kasa:q.toplam/q.kasaSayisi;
  if(sor==='boy')await loc(`[data-boy="${v}"]`).click();else await loc('[data-paket]').fill(String(v));
 }else if(q.tur==='tahmin'){
  const r=Math.round(q.a/q.yuvarla)*q.yuvarla;
  await loc(`[data-yuvarla="${r}"]`).click();await loc('[data-tahmin]').fill(String(r/q.b));await loc('[data-gercek]').fill(String(q.a/q.b));
  if(q.farkSor)await loc('[data-fark]').fill(String(Math.abs(r/q.b-q.a/q.b)));
 }else if(q.tur==='bosluk'){
  for(let i=0;i<q.dogru.length;i++){await loc('.sk-havuz .sk-kart').filter({hasText:q.dogru[i]}).first().click();await loc(`[data-b="${i}"]`).click();}
 }else if(q.tur==='sirala'){
  for(let i=0;i<q.ogeler.length;i++)while(await loc('.sk-sira li').nth(i).getAttribute('data-i')!==String(i)){
   await loc(`.sk-sira li[data-i="${i}"] [data-yon="-1"]`).click();
  }
 }else if(q.tur==='kareli'){
  const digits=String(Math.floor(q.a/q.b));for(let i=0;i<digits.length;i++)await loc('input.sk-kare:not([data-kalan])').nth(i).fill(digits[i]);await loc('[data-kalan]').fill(String(q.a%q.b));
 }else if(q.tur==='eslestir'){
  await fr.waitForTimeout(1500); // Soru acilirken sayfa kayabiliyor (sonuc-defteri look 350/1300 ms); robot tiklamasi bosa gitmesin.
  for(let i=0;i<q.ciftler.length;i++){await loc(`.sol[data-i="${i}"]`).click();await loc(`.sag[data-i="${i}"]`).click();try{await fr.waitForFunction(n=>document.querySelectorAll('.sk-cizgiler line').length===n,i+1,{timeout:6000});}catch{throw Error('eslestir '+i+': '+await fr.evaluate(()=>JSON.stringify({cizgi:document.querySelectorAll('.sk-cizgiler line').length,secili:[...document.querySelectorAll('.sol.secili')].map(x=>x.dataset.i),balon:document.querySelector('.sk-balon')?.innerText,gorunur:document.visibilityState,odak:document.activeElement?.className,y:scrollY})));}}
 }else if(q.tur==='grupla'){
  for(let i=0;i<q.kartlar.length;i++){await loc(`.sk-kart[data-i="${i}"]`).click();await loc(`.sk-sepet[data-hedef="${q.kartlar[i].g}"] h4`).click();}
 }else if(q.tur==='dogruyanlis'){
  for(let i=0;i<q.ifadeler.length;i++)await loc(`.sk-dykart[data-i="${i}"] [data-v="${q.ifadeler[i][1]?1:0}"]`).click();
 }else if(q.tur==='secmeli')await loc(`.sk-secenek[data-i="${q.dogru}"]`).click();
 else if(q.tur==='kisa')await loc('.sk-kisa input').fill(String(q.dogru));
 else if(q.tur==='sayidogrusu'){
  await loc('.sk-sd-isaret').focus();for(let i=0;i<(q.dogru-q.min)/q.adim;i++)await loc('.sk-sd-isaret').press('ArrowRight');
 }else throw Error('Tarif eksik: '+q.tur);
}
const tarif=(sira)=>({
 soruSayisi:16,kilitliSayisi:fr=>fr.locator('.sk-durak.tamam,.sk-durak.kacti').count(),
 baslat:fr=>fr.locator('#sk-basla').click(),
 async cevapla(fr,n){for(let j=0;j<n;j++){
  const i=await fr.evaluate(sira=>sira.find(i=>!document.querySelector(`[data-git="${i}"]`).matches('.tamam,.kacti')),sira);
  await fr.locator(`[data-git="${i}"]`).click();const q=await fr.evaluate(i=>OYUN.bolumler.flatMap(b=>b.sorular)[i],i);
  await doldur(fr,q);await fr.locator('#sk-kontrol').click();await fr.locator('#sk-devam').waitFor({state:'visible'});
 }return n;}
});
export default {
 'Matematik/zihindenbolmetahmin.html':tarif([0,8,2]),
 '.tmp/portakal/bolme-ornek.html':{...tarif([0,1,2]),soruSayisi:11},
 'Matematik/bolmeustalari.html':tarif([0,1,2])
};
