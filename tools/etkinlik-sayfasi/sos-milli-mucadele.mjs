// Defter notu: Sosyal/DefterNotlari/millimucadele1..7.png — kazanım: SB.4.2.4 (tools/defter-kazanim.json)
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  gorsel: false, // 2026-12-05 öncesi konu: eski (görselsiz) tarz korunur
  ders: 'Sosyal', baslik: 'Kurtuluş Destanımız: Millî Mücadele',
  sayfalar: [[
    { tur: 'tablo', genis: true, baslik: 'Tarih şeridi', yonerge: 'Olayların tarihini yaz.', basliklar: ['Olay', 'Tarih', 'Olay', 'Tarih'], genislik: ['31%', '19%', '31%', '19%'], satirlar: [
      ['Mondros Ateşkes Antlaşması', '[30 Ekim 1918]', 'TBMM\'nin açılışı', '[23 Nisan 1920]'],
      ['Mustafa Kemal\'in Samsun\'a çıkışı', '[19 Mayıs 1919]', 'Sakarya Meydan Muharebesi', '[23 Ağustos–13 Eylül 1921]'],
      ['Amasya Genelgesi', '[22 Haziran 1919]', 'Büyük Taarruz', '[26 Ağustos 1922]'],
      ['Erzurum Kongresi', '[23 Temmuz–7 Ağustos 1919]', 'İzmir\'in kurtuluşu', '[9 Eylül 1922]'],
      ['Sivas Kongresi', '[4–11 Eylül 1919]', 'Lozan Barış Antlaşması', '[24 Temmuz 1923]'],
      ['Misakımillî kararları', '[28 Ocak 1920]', 'Cumhuriyet\'in ilanı', '[29 Ekim 1923]'],
    ] },
    { tur: 'tablo', genis: true, baslik: 'Cepheler', basliklar: ['', 'Doğu Cephesi', 'Güney Cephesi', 'Batı Cephesi'], genislik: ['19%', '27%', '27%', '27%'], satirlar: [
      ['**Kime karşı?**', '[Ermeni kuvvetleri]', '[Fransızlar ve Ermeni birlikleri]', '[Yunan kuvvetleri]'],
      ['**Komutan / kahraman**', '[Kâzım Karabekir Paşa]', '[Sütçü İmam, Şahin Bey, Ali Saip Bey]', '[İsmet Paşa, Mustafa Kemal Paşa]'],
      ['**Sonuç**', '[Gümrü Antlaşması]', '[Ankara Antlaşması (1921)]', '[Mudanya Ateşkes Antlaşması]'],
    ] },
    { tur: 'eslestir', genis: true, baslik: 'Kim, ne zaman söyledi?', yonerge: 'Sözü, söylendiği olayla eşleştir.', ciftler: [
      ['“Geldikleri gibi giderler!”', 'İstanbul Boğazı\'nda düşman gemilerini görünce (1918)'],
      ['“Hattı müdafaa yoktur, sathı müdafaa vardır.”', 'Sakarya Meydan Muharebesi'],
      ['“Ordular! İlk hedefiniz Akdeniz\'dir, ileri!”', 'Başkomutanlık Meydan Muharebesi sonrası'],
      ['“Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.”', 'Amasya Genelgesi'],
    ] },
    { tur: 'bosluk', genis: true, baslik: 'Unvanları yaz', maddeler: [
      'Kahramanlıkları nedeniyle Antep\'e [Gazi] , Maraş\'a [Kahraman] , Urfa\'ya [Şanlı] unvanı verildi.',
      'Sakarya zaferinden sonra TBMM, Mustafa Kemal Paşa\'ya [Gazi] unvanı ve [Mareşal] rütbesi verdi.',
    ] },
    { tur: 'bosluk', genis: true, baslik: 'Kongreler ve Ankara', maddeler: ['Erzurum Kongresi\'nde “Millî sınırlar içinde vatan [bir bütündür] , parçalanamaz.” kararı alındı.', 'Mustafa Kemal Paşa ve Temsil Heyeti 27 Aralık 1919\'da [Ankara]\'ya geldi; burası Millî Mücadele\'nin merkezi oldu.', '16 Mart 1920\'de [İstanbul] İtilaf Devletleri tarafından resmen işgal edildi.'] },
  ], [
    { tur: 'bosluk', genis: true, baslik: 'Kavramlar', kutu: ['Kuvayımilliye', 'düzenli ordu', 'Tekâlif-i Millîye', 'Temsil Heyeti', 'manda ve himaye'], maddeler: [
      'Halkın işgallere karşı kurduğu gönüllü direniş birliklerine [Kuvayımilliye] denir.',
      'Belli bir komuta ve disiplin altında savaşan askerî birliklere [düzenli ordu] denir.',
      'Ordunun ihtiyaçlarını halktan karşılamak için yayımlanan emirlere [Tekâlif-i Millîye] emirleri denir.',
      'Sivas Kongresi\'nde [manda ve himaye] reddedildi; [Temsil Heyeti] bütün yurdu temsil edecek şekilde genişletildi.',
    ] },
    { tur: 'dy', genis: true, baslik: 'Doğru mu, yanlış mı?', yonerge: 'Doğruysa D, yanlışsa Y yaz.', maddeler: [
      ['Mondros Ateşkes Antlaşması\'ndan sonra yurdumuzun çeşitli bölgeleri işgal edildi.', true],
      ['I. İnönü Savaşı Doğu Cephesi\'nde yapıldı.', false],
      ['Kütahya-Eskişehir Savaşlarından sonra ordumuz Sakarya Nehri\'nin doğusuna çekildi.', true],
      ['Sevr Antlaşması TBMM tarafından kabul edildi.', false],
      ['Lozan Barış Antlaşması ile Türkiye\'nin bağımsızlığı uluslararası alanda kabul edildi.', true],
      ['30 Ağustos her yıl Zafer Bayramı olarak kutlanır.', true],
    ] },
    { tur: 'coktan', genis: true, baslik: 'Doğru seçeneği işaretle', sorular: [
      { s: 'Millî Mücadele\'nin merkezi hangi şehir oldu?', sec: ['İstanbul', 'Ankara', 'Sivas'], d: 1 },
      { s: 'Düzenli ordumuzun Yunan kuvvetlerine karşı kazandığı ilk önemli zafer hangisidir?', sec: ['I. İnönü Savaşı', 'Sakarya Meydan Muharebesi', 'Büyük Taarruz'], d: 0 },
      { s: 'Millî Mücadele\'nin askerî aşamasını sona erdiren antlaşma hangisidir?', sec: ['Lozan', 'Mudanya Ateşkes', 'Gümrü'], d: 1 },
    ] },
    { tur: 'yaz', genis: true, baslik: 'Düşün ve yaz', sorular: [
      { s: 'Tekâlif-i Millîye emirleri halkımızın hangi özelliklerini gösterir? Bir örnekle açıkla.', satir: 2, cevap: 'Dayanışma ve fedakârlık; halk yiyecek, giyecek, taşıt vererek orduya destek oldu.' },
      { s: 'Sen o yıllarda yaşasaydın Millî Mücadele\'ye nasıl destek olurdun?', satir: 2, cevap: 'Öğrencinin kendi cevabı (cepheye malzeme taşıma, çorap örme, haber ulaştırma vb.).' },
    ] },
  ]],
};
