// R4c: gerçek portal HTML'i + sahte sunucu ile 2 → 3 cevap ve kodsuz açılış.
// Altı kayıt henüz portal listesine eklenmedi. Bu yüzden normal komut altı
// "takip listesinde yok" verir. Yerel test kopyası için --dosya kullanılır;
// portal/ kaynaklarına veya takip listesine bu tarif dokunmaz.
const locked=fr=>fr.locator('#answer-book [data-rows] p').count();
export default {
 'Sosyal/kurtulus.html':{soruSayisi:150,kilitliSayisi:locked,
  async baslat(fr){
   await fr.locator('#startBtn').click();
   await fr.locator('#nextBtn').waitFor();
   {
    const initial=await fr.locator('#stepBody .cine').count();
    if(initial){await fr.locator('#nextBtn').click();await fr.locator('#stepBody [data-k]').first().waitFor();}
   }
  },
  async cevapla(fr,n){for(let j=0;j<n;j++){
   if(await fr.locator('#stepBody [data-k]').count()){
   const cards=fr.locator('#stepBody [data-k]');for(let k=0;k<await cards.count();k++){await cards.nth(k).click();await fr.locator('#modalClose').click();}
    await fr.locator('#nextBtn').click();await fr.locator('#stepBody .btn-choice').first().waitFor();
   }else{
    await fr.locator('#stepBody .btn-choice[data-j="0"]').click();await fr.locator('#rqNext').click();
   }
  }return n;}
 },
 'Sosyal/millikultur.html':{soruSayisi:140,kilitliSayisi:locked,
  async baslat(fr){await fr.evaluate(()=>gosterSec('dy'));await fr.locator('#dyBaslat').click();},
  async cevapla(fr,n){for(let j=0;j<n;j++){
   const yes=await fr.evaluate(()=>DY[dyListe[dyIx]][1]);await fr.locator(yes?'#dyD':'#dyY').click();await fr.waitForTimeout(1900);
  }return n;}
 },
 'Sosyal/millimucadele.html':{soruSayisi:40,kilitliSayisi:locked,
  async baslat(fr){await fr.evaluate(()=>show(6));await fr.locator('#c6 > button[data-i="3"]').click();},
  async cevapla(fr,n){for(let j=0;j<n;j++){
   const answer=await fr.evaluate(()=>{const q=document.querySelector('#gm .card p').textContent;return TF.find(t=>t.q===q).a;});
   await fr.locator('#gm button.a').filter({hasText:answer}).click();await fr.locator('#nx').click();
  }return n;}
 },
 'Insanhaklari/cocukveyetiskinfarklar.html':{soruSayisi:16,kilitliSayisi:locked,
  async baslat(fr){await fr.waitForFunction(()=>state.tasks.length>0);while(await fr.evaluate(()=>state.tasks[state.currentIndex].isCompleted))await fr.locator('#main-area .btn-next').click();},
  async cevapla(fr,n){for(let j=0;j<n;j++){
   const a=await fr.evaluate(()=>state.tasks[state.currentIndex].correct);
   await fr.locator('.option-btn').filter({hasText:a}).filter({visible:true}).first().click();await fr.locator('#main-area .btn-next').click();
  }return n;}
 },
 'Insanhaklari/hakozgurluksorumluluk.html':{soruSayisi:15,kilitliSayisi:locked,
  async baslat(fr){while(await fr.evaluate(()=>result().status!=='pending'))await fr.locator('#nextBtn').click();},
  async cevapla(fr,n){for(let j=0;j<n;j++){
   const t=await fr.evaluate(()=>current());
   if(t.kind==='match')for(const [l,r] of Object.entries(t.answer)){await fr.locator('[data-left="'+l+'"]').click();await fr.locator('[data-right="'+r+'"]').click();}
   else await fr.locator('[data-choice="'+t.options.indexOf(t.answer)+'"]').click();
   await fr.locator('#nextBtn').click();
  }return n;}
 },
 'Trafik/temelkavramlar.html':{soruSayisi:14,kilitliSayisi:locked,
  async baslat(fr){while(await fr.evaluate(()=>current().result.locked))await fr.locator('.nav .primary').click();},
  async cevapla(fr,n){for(let j=0;j<n;j++){
   const a=await fr.evaluate(()=>{const t=current();return t.data.options.find(o=>o.id===t.correctAnswer).text});
   await fr.locator('.option').filter({hasText:a}).click();await fr.locator('.nav .primary').click();
  }return n;}
 }
};
