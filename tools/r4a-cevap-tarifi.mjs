import test from './r4a-sonuc-testi.cjs';
export default {'Sosyal/ailetarihi.html':{
 soruSayisi:16,baslat:async()=>{},kilitliSayisi:fr=>fr.locator('#answer-book [data-rows] p').count(),
 async cevapla(fr,n){for(let i=0;i<n;i++){await test.answer(fr);await fr.locator('#btn-next').click();}return n;}
}};
