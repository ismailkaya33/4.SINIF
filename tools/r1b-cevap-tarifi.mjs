const kilitliSayisi=fr=>fr.locator('#answer-book [data-rows] p').count();
function zihinden(ekle,soruSayisi){return{
  soruSayisi,baslat:async()=>{},kilitliSayisi,
  async cevapla(fr,n){for(let i=0;i<n;i++){
    const [a,b]=(await fr.locator('#operation').innerText()).match(/\d+/g).map(Number);
    await fr.locator('#strategyGrid button').first().click();
    await fr.locator('#answerInput').fill(String(ekle?a+b:a-b));await fr.locator('#checkBtn').click();await fr.locator('#nextBtn').click();
  }return n;}
};}
export default{
  'Matematik/zihindentoplama.html':zihinden(true,15),
  'Matematik/zihindencikarma.html':zihinden(false,13),
  'Matematik/toplama2.html':{
    soruSayisi:16,baslat:async()=>{},kilitliSayisi,
    async cevapla(fr,n){for(let i=0;i<n;i++){
      const num=Number((await fr.locator('#task-title').innerText()).match(/\d+/)[0]);
      if(num===2)await fr.locator('.tf-options button').nth(1).click();
      else{const expected=num===1?'3779':'Elde unutulmuştur';await fr.locator('.mc-options button').filter({hasText:expected}).click();}
      await fr.locator('#btn-next').click();
    }return n;}
  }
};
