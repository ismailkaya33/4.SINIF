// Yeni Kargo akışının hazırlık oyunlarını gerçek arayüz düğmeleriyle tamamlar.
const assert=require('node:assert/strict');
async function goreveGir(f){
 for(let i=0;i<3;i++){
  if(await f.locator('#bolum-basla').count()){await f.locator('#bolum-basla').click();continue}
  if(await f.locator('#bolum-devam').count()){await f.locator('#bolum-devam').click();continue}
  break;
 }
}
async function hazirla(f){
 await goreveGir(f);
 if(await f.evaluate(()=>state.locked||state.finished||state.prepared))return;
 const q=await f.evaluate(()=>current());
 if(q.bolum===0){
  for(const text of q.islem){const id=await f.evaluate(text=>state.tokens.findIndex((t,i)=>t.text===text&&!state.slots.includes(i)),text);await f.locator('[data-token="'+id+'"]').click()}
  await f.locator('#plan-kontrol').click();
 }else if(q.bolum===1){for(const x of q.bilgiler.filter(x=>x.gerekli))await f.locator('[data-info="'+x.id+'"]').click();await f.locator('#plan-kontrol').click()}
 else if(q.bolum===2){for(let i=0;i<3;i++){const id=await f.evaluate(text=>state.tokens.findIndex(t=>t.text===text),q.semaKartlari[i]);await f.locator('[data-token="'+id+'"]').click();await f.locator('[data-slot="'+i+'"]').click()}await f.locator('#plan-kontrol').click()}
 else await f.locator('[data-line="'+q.hataliSatir+'"]').click();
 assert(await f.locator('#cevap').isVisible(),'Hazırlık oyunu sonuç alanını açmalı: '+q.id);
}
module.exports={goreveGir,hazirla};
