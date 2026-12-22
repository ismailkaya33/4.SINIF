import assert from 'node:assert/strict';
import { simge } from '../gorsel-kutuphane.mjs';

// SB.4.3.4 (brifte doğrulandı). 1–2: sayım/grafik; 3–7: yorum ve denetim;
// 8: gerçek gözlemi grafiğe aktarma. Yanılgılar: simgeyi günle karıştırma,
// sıfırı en az görülenden ayırmama, grafiğin gün sırasını verdiğini sanma.
export const turler = [['Güneşli','gunes'],['Bulutlu','bulut'],['Yağmurlu','yagmur'],['Karlı','kar'],['Rüzgârlı','ruzgar']];
export const gunler = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma'];
export const hafta = ['bulut','yagmur','bulut','gunes','bulut'];
export const sayilar = turler.map(([,s]) => hafta.filter(x => x === s).length);
assert.deepEqual(sayilar, [1,3,1,0,0]);
assert.equal(sayilar.reduce((a,b) => a+b,0),5);
assert.equal(sayilar[1]-sayilar[2],2);
assert.equal(sayilar[0]+sayilar[2],2);
assert.equal(sayilar[1]-(sayilar[0]+sayilar[2]),1);
export const ikon = (s, mm=5) => `<span style="display:inline-flex;width:${mm}mm;height:${mm}mm;vertical-align:middle;color:#111">${simge(s)}</span>`;
export const veri = `<p class="bilgi">Aynı yerde ve saatte tutulan <b>örnek</b> hafta: Her gün tek hava türü kaydedildi. Bu bir tahmin değildir.</p><table class="hava"><tr>${gunler.map(x=>`<th>${x}</th>`).join('')}</tr><tr>${hafta.map(s=>`<td>${ikon(s,6)} ${turler.find(t=>t[1]===s)[0]}</td>`).join('')}</tr></table>`;
export function grafik(dolu=false, kendi=false) {
  if (kendi) return `<table class="hava"><tr>${turler.map(([ad,s])=>`<th>${ikon(s,4)} ${ad}</th>`).join('')}</tr><tr>${turler.map(()=>`<td style="height:9mm">${Array.from({length:5},()=>'<span class="hucre"></span>').join('')}</td>`).join('')}</tr></table>`;
  return `<table class="hava grafik"><tr><th>Hava</th>${!kendi?'<th>Gün sayısı</th>':''}<th>Resimli grafik — 1 simge = 1 gün</th></tr>${turler.map(([ad,s],i)=>`<tr><th>${ikon(s,3.5)} ${ad}</th>${!kendi?`<td>${dolu?sayilar[i]:'……'}</td>`:''}<td>${Array.from({length:5},(_,j)=>`<span class="hucre">${dolu&&j<sayilar[i]?ikon(s,3.8):''}</span>`).join('')}</td></tr>`).join('')}</table>`;
}
const yaz = (baslik,s,cevap) => ({tur:'yaz',baslik, sorular:[{s,satir:2,cevap}]});
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders:'Sosyal', konu:'Hava Olayları ve Gözlem', baslik:'Hava Gözlem Haftası',
  css:`.ANAHTAR .kutucuk.a{border-color:#111}.ANAHTAR .blok p{margin:1mm 0}.ANAHTAR .ust.anahtar,.ANAHTAR .ust.anahtar h1{color:#111;border-color:#111}.ANAHTAR .secenek .dogru{outline-color:#111}.ANAHTAR .dogru .sh{border-color:#111}.ust h1{font-size:18pt}.blok{padding:1.1mm 1.7mm;margin-bottom:1.2mm}.blok h3{margin-bottom:1mm;font-size:11pt}.cizgi{height:5mm}.hava{width:100%;border-collapse:collapse;font-size:10pt}.hava th,.hava td{border:1px solid #555;padding:.7mm;text-align:center;background:white}.bilgi{margin:0 0 1mm;font-size:10pt}.hucre{display:inline-flex;justify-content:center;align-items:center;width:5mm;height:4.6mm;border:1px dotted #777;margin-right:1mm;vertical-align:middle}.grafik th{text-align:left}.grafik td{padding:.1mm}.grafik th:first-child{width:29mm}.grafik th:nth-child(2){width:23mm}.ANAHTAR .a,.ANAHTAR .ornek,.ANAHTAR .dogru{color:#111}.ANAHTAR .bos.a{border-color:#111}.ornek{font-size:10pt}.liste{font-size:10.5pt}.secenek{font-size:10pt}.sifrek{margin-top:1mm}.gk2 .kutucuk{height:6mm}.ust{background:white}`,
  sayfalar:[[
    {tur:'html',genis:true,baslik:'Örnek haftayı incele ve say',html:veri+'<p class="bilgi">Her hava türünün günlerini say; aşağıdaki sayım sütununa yaz.</p>',anahtarHtml:veri+'<p>Güneşli 1 · Bulutlu 3 · Yağmurlu 1 · Karlı 0 · Rüzgârlı 0.</p>'},
    {tur:'html',genis:true,baslik:'Sayımını resimli grafiğe aktar',yonerge:'Her kutuya en çok bir simge çiz. Artan kutuları boş bırak; gün sayıları toplamını kontrol et.',html:grafik(),anahtarHtml:grafik(true)},
    yaz('En çok ve en az','En çok, en az görülen ve hiç görülmeyen havaları gün sayılarıyla yaz.','En çok bulutlu (3); görülenler içinde en az güneşli ve yağmurlu (1’er). Karlı ve rüzgârlı hiç yok (0).'),
    yaz('İki sayımı karşılaştır','Bulutlu günler, güneşli ve yağmurlu günlerin toplamından kaç gün fazladır? İşlemini yaz.','Güneşli + yağmurlu: 1 + 1 = 2 gün. Bulutlu 3 gün; 3 − 2 = 1 gün fazla.'),
    {tur:'html',baslik:'Grafikten tabloya geri dön',yonerge:'Grafiğinden tabloyu tamamla. Grafik, bulutlu günlerin adlarını tek başına verir mi?',html:'<table class="hava"><tr><th>Bulutlu</th><th>Yağmurlu</th><th>Toplam gün</th></tr><tr><td>……</td><td>……</td><td>……</td></tr></table><div class="cizgi"></div>',anahtarHtml:'<p>Bulutlu 3 · Yağmurlu 1 · Toplam 5 gün.</p><p>Hayır; grafik gün sayılarını verir. Gün adları için gözlem tablosuna bakılır.</p>'},
    yaz('Grafik dedektifi: hatayı bul','Bir öğrenci bulutlu satırına 2 simge çizmiş; diğerleri doğru. Önce hatayı düzelt. Düzeltilmiş grafikte toplam kaç gün gösterilir?','Bulutlu satırına bir bulut eklenir: 3 simge olur. Düzeltilmiş toplam: 1 + 3 + 1 = 5 gün.'),
    {tur:'sifre',genis:true,baslik:'Gözlem şifresi',yonerge:'Doğru yanıtların harflerini sırayla yaz.',kelime:'KAR',sorular:[
      {s:'Bir gün hem yağmur hem rüzgâr varsa panoya ne yapıştırılır?',sec:['Yalnız yağmur','İki simge de','Hiçbiri'],d:1},
      {s:'Panoda 5 gün, 7 simge var. Nasıl olabilir?',sec:['Bu grafikte 7 gün gözlenmiştir.','Grafik kesin yanlıştır.','Bir günde birden çok olay.'],d:2},
      {s:'Hangi gözlem yöntemi uygundur?',sec:['Aynı yer ve saatte güvenli gözlem','Yalnız güneşli günleri yazmak','Tahmini gözlem diye yazmak'],d:0}
    ]},
    {tur:'html',genis:true,baslik:'Kendi sınıf panomuzdaki haftayı buraya çiz',yonerge:'Panodaki her türün günlerini sayıp çiz. Bir günde birden çok olay varsa toplam 5’i geçebilir. 1 simge = 1 gün.',html:grafik(false,true),anahtarHtml:'<p>Yanıt sınıf gözlemine bağlıdır. Her satır panodaki o olayın gün sayısıyla eşleşmeli; her satır 0–5 simge içermelidir. Bir günde birden çok olay varsa satır toplamları 5’i aşabilir.</p>'}
  ]]
};
