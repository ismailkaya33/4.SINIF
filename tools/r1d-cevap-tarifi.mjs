import test from './r1d-sonuc-testi.cjs';
export default Object.fromEntries(test.targets.map(([file,id,soruSayisi])=>['Matematik/'+file+'.html',{
  soruSayisi,baslat:fr=>test.start(fr,file),kilitliSayisi:fr=>fr.locator('#answer-book [data-rows] p').count(),
  async cevapla(fr,n){for(let i=0;i<n;i++){await test.answer(fr,file);await test.next(fr,file);}return n;}
}]));
