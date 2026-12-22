const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce', baslik: 'İş, Durum ve Oluş Cümleleri',
  tahtaAd: 'İş, Durum ve Oluş Cümleleri - Çalışma Kâğıdı',
  css: '.ust h1{font-size:13pt}.blok h3 .no{display:none}.liste>li{margin-bottom:2mm}.tablo td{padding:1.6mm}.yaz>li{margin-bottom:3mm}',
  tahtaCss: '.kart .no{display:none}',
  sayfalar: [[
    b('metin', 'Mini hatırlatma kutusu', {
      metin: [
        'İş: Yapılan iş bir nesneyi etkiler. Yükleme “Ne? / Neyi? / Kimi?” sorularından uygun olanını sorarız. Kerem kitabı okudu. → Neyi okudu? Kitabı.',
        'Durum: Bir durumu veya nesneyi etkilemeyen bir hareketi anlatır. Bebek uyudu. / Çocuklar koştu. → Etkilenen bir nesne yoktur.',
        'Oluş: Zaman içinde, kendiliğinden gerçekleşen değişimi anlatır. Yapraklar sarardı. → Yapraklarda renk değişimi vardır.',
        'İpucu: Nesne varsa iş; nesne yoksa anlama bak: Kendiliğinden değişim oluş, bir durum veya hareket ise durumdur. “Ne?” sorusuyla işi yapanı değil, işten etkilenen nesneyi ararız.',
      ],
    }),
    b('bosluk', '1. Etkinlik: İş mi, durum mu, oluş mu?', {
      yonerge: 'Yüklemin anlamına göre kutucuğa İ (İş), D (Durum) veya O (Oluş) yazınız.',
      maddeler: [
        '{İ} Annem akşam yemeğinde çorba pişirdi.',
        '{D} Küçük bebek beşiğinde derin derin uyudu.',
        '{O} Bahçedeki kiraz ağacı ilkbaharda çiçeklendi.',
        '{İ} Öğretmenimiz tahtaya yeni sorular yazdı.',
        '{D} Misafirler gelince ayağa kalktık.',
        '{O} Ekmek açıkta kaldığı için bayatladı.',
        '{İ} Ali kırılan vazoyu dikkatlice yapıştırdı.',
        '{D} Kardeşim merdivenlerden yavaşça indi.',
        '{O} Saçlarım yıllar içinde beyazladı.',
        '{İ} Manavdan iki kilo elma aldık.',
      ],
    }),
    b('tablo', '2. Etkinlik: Sor ve ayır', {
      yonerge: 'Yüklemi bulunuz. “Ne? / Neyi? / Kimi?” sorularıyla etkilenen nesneyi arayınız. Nesne yoksa “Yok” yazınız; anlamına bakarak türünü belirleyiniz.',
      basliklar: ['Cümle', 'Yüklem', 'Nesne / Yok', 'Türü'],
      genislik: ['44%', '18%', '21%', '17%'], satirYuk: '11mm',
      satirlar: [
        ['Örnek: Bahçedeki çiçekleri suladım.', 'suladım', 'çiçekleri', 'İş'],
        ['1. Kedi pencerenin önünde uzandı.', '[uzandı]', '[Yok]', '[Durum]'],
        ['2. Domatesler güneşte kızardı.', '[kızardı]', '[Yok]', '[Oluş]'],
        ['3. Defterime güzel bir resim çizdim.', '[çizdim]', '[güzel bir resim]', '[İş]'],
        ['4. Yolcular otobüse bindi.', '[bindi]', '[Yok]', '[Durum]'],
        ['5. Meyveler dalında olgunlaştı.', '[olgunlaştı]', '[Yok]', '[Oluş]'],
      ],
    }),
  ], [
    b('siniflandir', '3. Etkinlik: Karışık cümleleri sınıflandıralım', {
      yonerge: 'Cümleleri okuyunuz. Her cümleyi uygun başlığın altına yazınız.',
      kelimeler: ['Güneş batarken hava karardı.', 'Kardeşim odasını topladı.', 'Yorgunluktan koltukta uyuyakaldı.', 'Demir nemli ortamda paslandı.', 'Öğrenciler sınıf kapısında bekledi.', 'Büyükannem kazak ördü.'],
      gruplar: [
        { ad: 'İş cümleleri', satir: 4, uyeler: ['Kardeşim odasını topladı.', 'Büyükannem kazak ördü.'] },
        { ad: 'Durum cümleleri', satir: 4, uyeler: ['Yorgunluktan koltukta uyuyakaldı.', 'Öğrenciler sınıf kapısında bekledi.'] },
        { ad: 'Oluş cümleleri', satir: 4, uyeler: ['Güneş batarken hava karardı.', 'Demir nemli ortamda paslandı.'] },
      ],
    }),
    b('yaz', '4. Etkinlik: Uygun yüklemle tamamlayalım', {
      yonerge: 'Her cümleyi parantezdeki türe uygun bir yüklemle tamamlayınız. Birden fazla doğru cevap olabilir.',
      sorular: [
        { s: 'Öğle teneffüsünde kantinden tost … (İş)', satir: 1, cevap: 'Öğle teneffüsünde kantinden tost aldım.' },
        { s: 'Zilin çalmasıyla öğrenciler sıralarına … (Durum)', satir: 1, cevap: 'Zilin çalmasıyla öğrenciler sıralarına oturdu.' },
        { s: 'Soğuk havada ellerim iyice … (Oluş)', satir: 1, cevap: 'Soğuk havada ellerim iyice morardı.' },
        { s: 'Bahçedeki çimleri makineyle … (İş)', satir: 1, cevap: 'Bahçedeki çimleri makineyle biçtik.' },
        { s: 'Bebek aylar içinde … (Oluş)', satir: 1, cevap: 'Bebek aylar içinde büyüdü.' },
      ],
    }),
    b('yaz', '5. Etkinlik: Kendi cümlelerimi yazıyorum', {
      yonerge: 'Günlük hayatınızdan her tür için birer özgün cümle yazınız. Yazdıktan sonra yüklemin anlamını kontrol ediniz.',
      sorular: [
        { s: 'İş cümlem:', satir: 2, cevap: 'Masadaki kalemleri kutuya koydum.' },
        { s: 'Durum cümlem:', satir: 2, cevap: 'Arkadaşım parkta yürüdü.' },
        { s: 'Oluş cümlem:', satir: 2, cevap: 'Saksıdaki fidan zamanla uzadı.' },
      ],
    }),
  ]],
};

