const count = fr => fr.locator('#answer-book [data-rows] p').count();
export default {
  'Matematik/yuvarlama.html': {
    soruSayisi:20, baslat:async()=>{}, kilitliSayisi:count,
    async cevapla(fr,n){
      for(let i=0;i<n;i++){
        const num=Number((await fr.locator('#number').innerText()).replace(/\./g,''));
        const place=(await fr.locator('#task').innerText()).includes('onluğa')?10:100;
        const answer=Math.floor((num+place/2)/place)*place;
        await fr.locator('[data-value="'+answer+'"]').click();await fr.locator('#next').click();
      }return n;
    }
  },
  'Matematik/yuvarlama2.html': {
    soruSayisi:12, baslat:fr=>fr.locator('button[onclick="startGame()"]').click(), kilitliSayisi:count,
    async cevapla(fr,n){
      for(let i=0;i<n;i++){
        const num=Number(await fr.locator('.draggable').getAttribute('data-value'));
        const answer=Math.floor((num+5)/10)*10;
        await fr.locator('.draggable').click();await fr.locator('.dropzone[data-value="'+answer+'"]').click();
        await fr.waitForTimeout(1900);
      }return n;
    }
  },
  'Matematik/toplama.html': {
    soruSayisi:16, baslat:async()=>{}, kilitliSayisi:count,
    async cevapla(fr,n){
      for(let i=0;i<n;i++){
        const nums=(await fr.locator('.math-vertical').innerText()).match(/\d+/g).map(Number);
        const answer=String(nums[0]+nums[1]);
        const options=fr.locator('.option-btn');
        for(let j=0;j<await options.count();j++)if((await options.nth(j).innerText())===answer){await options.nth(j).click();break;}
        await fr.locator('#btn-check').click();await fr.locator('#btn-next').click();
      }return n;
    }
  }
};
