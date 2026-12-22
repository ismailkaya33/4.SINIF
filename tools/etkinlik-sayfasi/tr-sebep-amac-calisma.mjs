// Öğretmenin verdiği beş etkinlik. Aynı kaynak basılı kâğıdı ve tahta sürümünü üretir.
const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce', konu:'Sebep-Sonuç ve Amaç-Sonuç Cümleleri', baslik: 'Sebep–Sonuç ve Amaç–Sonuç Cümleleri',
  tahtaAd: 'Sebep–Sonuç ve Amaç–Sonuç Cümleleri - Çalışma Kâğıdı',
  css: '.ust h1{font-size:13pt}.blok h3 .no{display:none}.liste>li{margin-bottom:2.8mm}.tablo td{padding:2mm}.yaz>li{margin-bottom:3mm}',
  tahtaCss: '.kart .no{display:none}',
  sayfalar: [[
    b('metin', 'Mini hatırlatma kutusu', {
      metin: [
        'Sebep–sonuç: Bir olayın veya durumun nedenini bildirir. Soru: Neden? / Niçin? Sebep → Sonuç: Yağmur yağdı → Yerler ıslandı.',
        'Amaç–sonuç: Yapılan işin hedefini bildirir. Soru: Hangi amaçla? Amaç → Yapılan iş: Kitap almak → Kitapçıya gitmek.',
        '“İçin” sözcüğü her iki türde de bulunabilir. Karar verirken cümlenin anlamına bak.',
      ],
    }),
    b('bosluk', '1. Etkinlik: Sebep mi, amaç mı?', {
      yonerge: 'Cümle sebep–sonuç bildiriyorsa kutucuğa S, amaç–sonuç bildiriyorsa A yazınız.',
      maddeler: [
        '{A} Dişlerim çürümesin diye her akşam fırçalıyorum.',
        '{S} Yoğun kar yağışı yüzünden yollar kapandı.',
        '{A} Kütüphaneye araştırma yapmak üzere gitti.',
        '{S} Dün akşam erken uyuduğum için bugün çok dinçim.',
        '{A} Yarışmada birinci olmak için her gün antrenman yapıyor.',
        '{S} Süt dolapta uzun süre beklediğinden ekşimiş.',
        '{A} Kardeşime sürpriz yapmak amacıyla harçlıklarımı biriktirdim.',
        '{S} Hava çok rüzgârlı olduğu için uçurtmamız yükseklere çıktı.',
      ],
    }),
    b('tablo', '2. Etkinlik: Cümleleri eşleştirelim', {
      yonerge: 'Sol sütundaki cümleleri sağdaki uygun devamıyla eşleştiriniz. Son sütuna harfini ve türünü (Sebep / Amaç) yazınız. Sağ sütundaki sıralama eşleştirme değildir.',
      basliklar: ['Sol sütun', 'Sağ sütun (karışık)', 'Harf / Türü'],
      genislik: ['38%', '37%', '25%'], satirYuk: '18mm',
      satirlar: [
        ['1. Yeni kelimeler öğrenmek için…', 'a) …yağmurda sırılsıklam ıslandı.', '[c / Amaç]'],
        ['2. Şemsiyesini evde unuttuğundan…', 'b) …mevsimine uygun kalın giysiler giydi.', '[a / Sebep]'],
        ['3. Hasta olmamak amacıyla…', 'c) …her gün düzenli kitap okuyor.', '[b / Amaç]'],
        ['4. Ödevlerini zamanında bitirdiği için…', 'd) …öğretmeninden tebrik aldı.', '[d / Sebep]'],
      ],
    }),
  ], [
    b('yaz', '3. Etkinlik: Cümle tamamlama', {
      yonerge: 'Cümleleri belirtilen anlama uygun şekilde kendi ifadelerinizle tamamlayınız. Birden fazla doğru cevap olabilir.',
      sorular: [
        { s: '(Sebep–Sonuç) Sokak hayvanları üşüdüğü için …', satir: 2, cevap: 'Sokak hayvanları üşüdüğü için onlara korunaklı bir yuva yaptık.' },
        { s: '(Sebep–Sonuç) Alarmı duymadığım için …', satir: 2, cevap: 'Alarmı duymadığım için okula geç kaldım.' },
        { s: '(Amaç–Sonuç) Sağlıklı büyümek için …', satir: 2, cevap: 'Sağlıklı büyümek için dengeli besleniyorum.' },
        { s: '(Amaç–Sonuç) … amacıyla erken uyandım.', satir: 2, cevap: 'Servise yetişmek amacıyla erken uyandım.' },
      ],
    }),
    b('yaz', '4. Etkinlik: Altını çiz ve ayır', {
      yonerge: 'Sebep veya amaç bildiren bölümün altını çiziniz. Türünü işaretleyiniz. Örnek: “Çok koştuğu için nefes nefese kaldı.” → Altı çizilecek bölüm: Çok koştuğu için. Türü: Sebep–Sonuç.',
      sorular: [
        { s: 'Tiyatro biletlerini almak için gişede sıraya girdik. → □ Sebep–Sonuç   □ Amaç–Sonuç', satir: 1, cevap: '__Tiyatro biletlerini almak için__ → Amaç–Sonuç' },
        { s: 'Fırtına çıktığı için balıkçı tekneleri limana döndü. → □ Sebep–Sonuç   □ Amaç–Sonuç', satir: 1, cevap: '__Fırtına çıktığı için__ → Sebep–Sonuç' },
        { s: 'Doğayı temiz tutmak üzere okul bahçesinde etkinlik düzenledik. → □ Sebep–Sonuç   □ Amaç–Sonuç', satir: 1, cevap: '__Doğayı temiz tutmak üzere__ → Amaç–Sonuç' },
      ],
    }),
    b('yaz', '5. Etkinlik: Çıkış bileti — Kendin yaz!', {
      yonerge: 'Günlük hayatınızdan bir sebep–sonuç, bir amaç–sonuç cümlesi yazınız.',
      sorular: [
        { s: 'Benim sebep–sonuç cümlem:', satir: 2, cevap: 'Kalemimin ucu kırıldığı için kalemtıraşımı çıkardım.' },
        { s: 'Benim amaç–sonuç cümlem:', satir: 2, cevap: 'Arkadaşıma yardım etmek için çantasını taşıdım.' },
      ],
    }),
  ]],
};
