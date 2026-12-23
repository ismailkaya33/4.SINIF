// F.4.3.2.3. Mıknatısların günlük yaşamdaki kullanım alanlarına örnekler verir.
// F.4.3.2.4. Mıknatısların yeni kullanım alanları konusunda fikirlerini açıklar.
// Yıllık plan: 16. hafta (4–8 Ocak), 3. Ünite: Kuvvetin Etkileri.
// Not: Aynı konunun basılı kâğıdı tools/etkinlik-sayfasi/fen-miknatis-kullanim.mjs; sorular bilerek farklıdır.
const kapak = `<svg viewBox="0 0 360 150" width="360" aria-hidden="true">
  <rect width="360" height="150" fill="#eef6ff"/>
  <text x="180" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#1f5f8f">Mıknatıs nerede çalışıyor?</text>
  <g transform="translate(180,88)">
    <path d="M-52 26 a52 52 0 0 1 104 0 h-26 a26 26 0 0 0-52 0z" fill="#d63a2f" stroke="#5c1f1a" stroke-width="3"/>
    <rect x="-52" y="26" width="26" height="18" fill="#2f6f9f" stroke="#1f3f54" stroke-width="3"/>
    <rect x="26" y="26" width="26" height="18" fill="#2f6f9f" stroke="#1f3f54" stroke-width="3"/>
  </g>
  <g stroke="#4b5559" stroke-width="3" fill="none">
    <path d="M44 56h40M44 68h40M44 80h40"/><circle cx="300" cy="62" r="18" fill="#ffffff"/><path d="M300 48v28M286 62h28" stroke-width="2"/>
  </g>
  <text x="64" y="104" text-anchor="middle" font-size="13" fill="#1f3f54">hurda</text>
  <text x="300" y="98" text-anchor="middle" font-size="13" fill="#1f3f54">pusula</text>
</svg>`;

export default {
  id: 'fen-miknatis-kullanim',
  ad: 'Mıknatıs Dedektifleri: Kullanım Alanları',
  ders: 'Fen', dersAd: 'Fen Bilimleri', tur: 'etkinlik',
  hedef: 'Fen/miknatiskullanim.html',
  giris: 'Mert ile Elif bir günde üç yere gidiyor: hurdalığa, hastaneye ve kendi evlerine. Üçünde de gizli bir çalışan var: mıknatıs! Nerede ne iş yaptığını birlikte bulalım.',
  kapak,
  bolumler: [
    { ad: '1. Durak · Mıknatıs nerede çalışıyor?', sorular: [
      { id: 'n1', tur: 'grupla', kazanim: 'F.4.3.2.3', ozet: 'Kullanım alanına göre sınıflama',
        soru: 'Mert\'in not defterindeki araçları, mıknatısın kullanıldığı alana göre doğru sepete taşı.',
        gruplar: ['Sağlıkta', 'Sanayide', 'Evde'],
        kartlar: [
          { t: 'MR görüntüleme cihazı', g: 0 }, { t: 'İşitme cihazı', g: 0 },
          { t: 'Hurda taşıyan vinç', g: 1 }, { t: 'Geri dönüşümde demir ayıran bant', g: 1 },
          { t: 'Buzdolabı kapağı', g: 2 }, { t: 'Kulaklık', g: 2 }],
        ipucu: 'Bu aracı kim kullanıyor: doktor mu, fabrikada çalışan usta mı, evdeki insanlar mı?',
        aciklama: 'Mıknatıslar sağlıkta (MR, işitme cihazı), sanayide (hurda vinci, demir ayıran bant) ve evde (buzdolabı kapağı, kulaklık) kullanılır.' },
      { id: 'n2', tur: 'eslestir', kazanim: 'F.4.3.2.3', ozet: 'Araç – mıknatısın yaptığı iş',
        soru: 'Her araçta mıknatıs hangi işi yapıyor? Eşleştir.',
        ciftler: [
          ['Pusula', 'İğnesi hep kuzeyi gösterir, yön bulmayı sağlar.'],
          ['Hoparlör', 'Titreşim üreterek sesin çıkmasını sağlar.'],
          ['Hurda vinci', 'Demir parçalarını çekip kaldırır.'],
          ['Dolap kapağı mıknatısı', 'Kapağın kapalı kalmasını sağlar.']],
        ipucu: 'Araç çalışırken mıknatıs çekiyor mu, tutuyor mu, titreşiyor mu?',
        aciklama: 'Mıknatıs kimi araçta çeker, kimisinde tutar, kimisinde titreşerek ses üretir.' },
      { id: 'n3', tur: 'isaretle', kazanim: 'F.4.3.2.3', sutun: 3, ozet: 'İçinde mıknatıs olanlar',
        soru: 'Elif, evdeki eşyaları inceliyor. İçinde mıknatıs bulunan bütün eşyaları işaretle.',
        ogeler: [
          { t: 'Kulaklık', dogru: true }, { t: 'Cam bardak' }, { t: 'Buzdolabı süsü', dogru: true },
          { t: 'Tahta kaşık' }, { t: 'Çamaşır makinesi motoru', dogru: true }, { t: 'Kâğıt defter' }],
        ipucu: 'Eşyanın içinde ses üreten ya da dönerek çalışan bir parça var mı? Mıknatıs çoğu zaman oralarda saklanır.',
        aciklama: 'Kulaklıkta, buzdolabı süsünde ve elektrik motorunda mıknatıs vardır. Cam, tahta ve kâğıtta mıknatıs bulunmaz.' },
    ]},
    { ad: '2. Durak · Hurdalıktaki vinç', sorular: [
      { id: 'n4', tur: 'sirala', kazanim: 'F.4.3.2.3', ozet: 'Elektromıknatıslı vincin çalışma sırası',
        soru: 'Hurdalıktaki vinç, elektrikle çalışan bir mıknatıs kullanıyor. Vincin demir yığınını kamyona yüklemesini doğru sıraya koy.',
        ogeler: [
          'Vincin ucundaki mıknatıs demir yığınının üstüne indirilir.',
          'Elektrik verilir, mıknatıs demirleri çeker.',
          'Vinç, demirleri havada kamyonun üstüne taşır.',
          'Elektrik kesilir, mıknatısın çekme gücü biter.',
          'Demirler kamyonun kasasına düşer.'],
        ipucu: 'Elektrik verilmeden mıknatıs çekmez; elektrik kesilmeden de bırakmaz.',
        aciklama: 'Elektrikle çalışan mıknatısın gücü istenildiğinde açılıp kapatılabilir. Bu yüzden vinçlerde kullanılır.' },
      { id: 'n5', tur: 'secmeli', kazanim: 'F.4.3.2.3', dogru: 1, ozet: 'Neden elektrikli mıknatıs',
        soru: 'Hurdalıkta neden sıradan bir mıknatıs yerine elektrikle çalışan mıknatıs kullanılır?',
        secenekler: [
          'Elektrikli mıknatıs daha ucuz olduğu için.',
          'Çekme gücü istenildiğinde kesilebildiği, böylece yük istenen yere bırakılabildiği için.',
          'Elektrikli mıknatıs bütün maddeleri çektiği için.',
          'Elektrikli mıknatıs hiç ısınmadığı için.'],
        ipucu: 'Sıradan bir mıknatısa yapışan demiri bırakmak kolay mı?',
        aciklama: 'Sıradan mıknatıs çekmeyi bırakmaz; elektrikli mıknatısta akım kesilince çekme biter ve yük istenen yere düşer.' },
      { id: 'n6', tur: 'secmeli', kazanim: 'F.4.3.2.3', dogru: 2, ozet: 'Mıknatısın zarar verebileceği durum',
        soru: 'Hastanede duvarda "Mıknatıslı eşyalarla bu odaya girmeyiniz." yazıyor. Mert bunun nedenini merak etti. En doğru açıklama hangisidir?',
        secenekler: [
          'Mıknatıslar oda sıcaklığını yükseltir.',
          'Mıknatıslar hastaların konuşmasını engeller.',
          'Güçlü mıknatıslar demir eşyaları hızla kendine çeker; banka kartı ve saat gibi eşyaların da çalışmasını bozabilir.',
          'Mıknatıslar görüntü cihazının rengini bozar.'],
        ipucu: 'MR cihazının içinde çok güçlü bir mıknatıs var; çevresindeki demir eşyaya ne olur?',
        aciklama: 'Güçlü mıknatıslar demir eşyaları kendine çeker; bu çarpma tehlikesi yaratır. Banka kartı ve saat gibi eşyaların da çalışmasını bozabilir. Bu yüzden MR odasına mıknatıslı eşya sokulmaz.' },
    ]},
    { ad: '3. Durak · Yeni fikirler', sorular: [
      { id: 'n7', tur: 'bosluk', kazanim: 'F.4.3.2.3', ozet: 'Kullanım alanı özeti',
        soru: 'Elif, günün özetini deftere yazdı. Kartları boşluklara sürükle.',
        metin: 'Mıknatıslar ___ maddeleri çeker. Bu özellikleri sayesinde hurdalıklarda demir ___ , pusulada ___ bulmak için kullanılır. Elektrikle çalışan mıknatısın gücü istenildiğinde ___ .',
        dogru: ['demir', 'taşımak', 'yön', 'kesilebilir'],
        celdirici: ['plastik', 'renk'],
        ipucu: 'Günün üç durağını hatırla: hurdalık, hastane, ev.',
        aciklama: 'Mıknatıs demir, nikel gibi maddeleri çeker; taşımada, yön bulmada, ses üretmede ve tutturmada kullanılır.' },
      { id: 'n8', tur: 'dogruyanlis', kazanim: 'F.4.3.2.4', ozet: 'Yeni kullanım fikirleri',
        soru: 'Sınıfta öğrenciler yeni fikirler söyledi. Fikir mıknatısın özelliğine uygun mu? Kartları çevir.',
        ifadeler: [
          ['Kalemliğin kapağına mıknatıs konursa ataşlar dökülmeden durur.', true, 'Ataş demirdendir; mıknatıs onu tutar. Fikir mıknatısın çekme özelliğine uygundur.'],
          ['Cam bardakları birbirine tutturmak için mıknatıs kullanılabilir.', false, 'Mıknatıs camı çekmez; bu fikir çalışmaz.'],
          ['Yere dökülen toplu iğneleri toplamak için mıknatıslı bir çubuk kullanılabilir.', true, 'Toplu iğne demirdendir; mıknatıslı çubuk onları eğilmeden toplar.'],
          ['Mıknatısla bütün oyuncakları havada uçurabiliriz.', false, 'Mıknatıs yalnız demir gibi maddeleri ve ancak yakınındayken çeker; plastik oyuncağı çekmez.']],
        ipucu: 'Fikirdeki eşya demirden mi yapılmış?',
        aciklama: 'Yeni bir fikir, mıknatısın yalnız demir gibi maddeleri ve yakın mesafeden çektiğini unutmamalıdır.' },
      { id: 'n9', tur: 'secmeli', kazanim: 'F.4.3.2.4', dogru: 0, ozet: 'En kullanışlı yeni fikri seçme',
        soru: 'Sınıf, "Okulumuzda mıknatısı nerede kullanırız?" diye düşündü. Hangi fikir mıknatısın özelliğine en uygundur?',
        secenekler: [
          'Demir panoya kâğıtları tutturmak için mıknatıslı tutturucular kullanmak.',
          'Tahta sıraları birbirine mıknatısla tutturmak.',
          'Cam pencereye perdeyi mıknatısla asmak.',
          'Kâğıt sayfaları mıknatısla çevirmek.'],
        ipucu: 'Seçeneklerdeki malzemelere bak: mıknatıs hangisini çeker?',
        aciklama: 'Mıknatıs yalnız demir gibi maddeleri çeker; demir panoya mıknatıslı tutturucu yapışır. Tahta, cam ve kâğıt mıknatıstan etkilenmez.' },
      { id: 'n10', tur: 'secmeli', kazanim: 'F.4.3.2.4', dogru: 1, ozet: 'Geri dönüşümde demir ayırma',
        soru: 'Bir geri dönüşüm tesisinde bantta ilerleyen karışık atıkların içinden demir parçalarının ayrılması isteniyor. Bu iş için en kullanışlı yol hangisidir?',
        secenekler: [
          'Atıkları bir havuza dökmek.',
          'Bandın üstüne güçlü bir mıknatıs yerleştirmek.',
          'Atıkları ısıtmak.',
          'Atıkları renklerine göre ayırmak.'],
        ipucu: 'Demir parçalarını ötekilerden ayıran özellik nedir?',
        aciklama: 'Demir mıknatısa yapışır, plastik ve cam yapışmaz. Bandın üstündeki güçlü mıknatıs yalnız demir parçalarını çekip ayırır; bu yöntem gerçek tesislerde kullanılır.' },
    ]},
  ],
};
