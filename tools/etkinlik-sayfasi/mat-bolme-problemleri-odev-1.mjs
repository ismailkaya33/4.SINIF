// M.4.1.5.6 — Doğal sayılarla en az bir bölme işlemi gerektiren problemleri çözer. (Yıllık plan 16. hafta, 4-8 Ocak)
// Ev ödevi: yalnız problemlerden oluşur (öğretmenin isteği 2026-12-25). 1 sayfa.
// RESİM gezi-otobus.png: Bir okul otobüsü ve yanında sıraya girmiş birkaç öğrenci; siyah-beyaz çizgi resim.
// RESİM kurdele-makas.png: Açılmış bir kurdele rulosu ve yanında bir makas; siyah-beyaz çizgi resim.
export default {
  ders: 'Matematik',
  konu: 'Bölme Problemleri',
  baslik: 'Bölme Problemleri 1 - Gruplama ve Kalan',
  tahtaTur: 'ödev',
  kimliksiz: false,
  // Kareli alanı soru metninin yanında göster.
  css: `
    .karelik { --k: 3.8mm; }
    .liste > li:has(.karelik) {
      position: relative; min-height: 33mm; padding-right: 66mm;
    }
    .liste > li.gorselli:has(.karelik) { padding-right: 96mm; }
    .gorselli:has(.karelik) .sgorsel { position: absolute; top: 0; right: 0; margin: 0; }
    body:not(.ANAHTAR) .cozum:has(.karelik) {
      position: absolute; top: 0; right: 0; margin: 0; display: flex; gap: 2mm; align-items: start;
    }
    .ANAHTAR .liste > li:has(.karelik) { min-height: 32mm; padding-right: 46mm; }
    .ANAHTAR .liste > li.gorselli:has(.karelik) { padding-right: 73mm; }
    .ANAHTAR .karelik { position: absolute; top: 0; right: 0; }
    body:not(.ANAHTAR) .gorselli .cozum:has(.karelik), .ANAHTAR .gorselli .karelik { right: 29mm; }
    li:has(.karelik) .sonuc { text-align: left; }
  `,
  sayfalar: [[
    {
      tur: 'problem',
      baslik: 'Kaç grup olur?',
      sorular: [
        {
          s: 'Bir depoya 1 848 şişe su geldi. Şişeler 12\'lik kolilere yerleştirilecektir. Bütün şişeler kolilere konulduğunda kaç koli dolacağını bulunuz.',
          islem: '1848:12',
          yer: 30,
          cozum: '1848 : 12 = 154.',
          cevap: '154 koli',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Kalanı ne yapmalı?',
      sorular: [
        {
          s: 'Bir okulda 1 250 öğrenci geziye gidecektir. Gezide kullanılacak otobüslerin her birine 45 öğrenci binebilmektedir. Bütün öğrencilerin gidebilmesi için en az kaç otobüs gerektiğini bulunuz.',
          islem: '1250:45',
          yer: 42,
          gorsel: 'Baski/_Kaynaklar/Matematik/Bölme Problemleri/resim/gezi-otobus.png',
          gorselGen: '26mm',
          cozum: '1250 : 45 işleminde bölüm 27, kalan 35; kalan 35 öğrenci açıkta kalmasın diye bir otobüs daha gerekir: 27 + 1 = 28.',
          cevap: '28 otobüs',
        },
        {
          s: 'Bir atölyede 3 275 santimetre uzunluğunda kurdele vardır. Her kolye için 8 santimetre kurdele kesilmektedir. Kaç tam kolye yapılabileceğini ve geriye kaç santimetre kurdele artacağını bulunuz.',
          islem: '3275:8',
          yer: 42,
          gorsel: 'Baski/_Kaynaklar/Matematik/Bölme Problemleri/resim/kurdele-makas.png',
          gorselGen: '26mm',
          cozum: '3275 : 8 işleminde bölüm 409, kalan 3; artan 3 santimetre bir kolyeye yetmez.',
          cevap: '409 kolye, 3 cm artar',
        },
        {
          s: 'Bir kütüphaneye gelen 2 048 kitap, her birine 15 kitap sığan raflara dizilecektir. Kaç rafın tamamen dolacağını ve kaç kitabın açıkta kalacağını bulunuz.',
          islem: '2048:15',
          yer: 42,
          cozum: '2048 : 15 işleminde bölüm 136, kalan 8.',
          cevap: '136 raf dolar, 8 kitap açıkta kalır',
        },
      ],
    },
    {
      tur: 'problem',
      baslik: 'Önce ayıkla, sonra böl',
      sorular: [
        {
          s: 'Bir markete 1 745 kilogram patates gelmiştir. Patateslerin 260 kilogramı çürük çıktığı için ayrılmıştır. Geri kalan patatesler 8 kilogramlık filelere konulacaktır. Kaç file hazırlanacağını ve kaç kilogram patatesin artacağını bulunuz.',
          yer: 44,
          cozum: '1745 − 260 = 1485; 1485 : 8 işleminde bölüm 185, kalan 5.',
          cevap: '185 file, 5 kg artar',
        },
      ],
    },
  ]],
};
