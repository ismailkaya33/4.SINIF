import test from './r4b-sonuc-testi.cjs';
export default Object.fromEntries(test.targets.map(([file,id,soruSayisi])=>['Sosyal/'+file+'.html',{
 soruSayisi,baslat:fr=>test.start(fr),kilitliSayisi:fr=>fr.locator('#answer-book [data-rows] p').count(),
 async cevapla(fr,n){for(let i=0;i<n;i++){await test.answer(fr);await test.next(fr);}return n;}
}]));
