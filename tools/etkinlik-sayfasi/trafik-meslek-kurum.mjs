// Trafikle ilgili meslekler ve kurumlar.
// Kazanım TG.4.1.9 — öğretmence onaylandı (2026-12-25).
// Portal karşılığı: Trafik/trafikmeslekleri.html (Trafik Kahramanları).
// ÖRNEK AYRIMI: Portal da trafik polisi, Karayolları, belediye, jandarma, itfaiye, ambulans ve
// 112'yi kullanıyor; konu gereği kurum adları ortaktır. Ayrım soruların türünde: portal görev
// eşleştirme ve hata düzeltme soruyor, bu kâğıt "hangi durumda kime haber verilir" ve
// "bir kurumun görevini nasıl öğreniriz" üzerinden gidiyor.
// 112: Türkiye'de ambulans, itfaiye, polis ve jandarma için tek acil çağrı numarasıdır
// (eski 110, 155 ve 156 aramaları da bu merkeze düşer) — öğretmence onaylandı (2026-12-25).
// Kavram haritası kullanılmadı: harita görevli adlarını yazınca eşleştirme, tablo ve şifre
// cevaplarını sızdırıyordu; yerine bildirme akış şeması konuldu.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Trafik',
  konu: 'Trafikte Meslekler ve Kurumlar',
  baslik: 'Trafikte Kim Ne Yapar?',
  sayfalar: [
    [
      {
        tur: 'sema',
        baslik: 'Trafikte bir tehlike gördüğünde',
        yonerge: 'Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Önce kendi güvenliğini sağla: yoldan uzaklaş, kaldırıma çekil.',
          'Yanındaki bir büyüğe haber ver; gerekiyorsa 112 aranır.',
          '[Yerini ve ne olduğunu açıkça anlat; bilmediğin şeyi söyleme.]',
        ],
      },
      {
        tur: 'eslestir',
        genis: true,
        baslik: 'Görevi kiminle eşleştir',
        yonerge: 'Soldaki görevi yapan kişi ya da kurumu sağdan bul, numarasını yaz.',
        ciftler: [
          ['Kavşakta elle trafiği yönetir', 'Trafik polisi'],
          ['Şehirler arası yolların yapımından sorumludur', 'Karayolları ekipleri'],
          ['Şehir içindeki yolları ve durakları düzenler', 'Belediye'],
          ['Kazada yaralıya ilk tıbbi yardımı yapar', 'Ambulans ekibi'],
          ['Okul servisinde çocukların binişine eşlik eder', 'Rehber personel'],
        ],
        fazla: ['Veteriner hekim'],
      },
      {
        tur: 'dy',
        genis: true,
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Doğru olanlara D, yanlış olanlara Y yaz.',
        maddeler: [
          ['Trafikte düzenin sağlanması yalnız sürücülerin sorumluluğudur.', false],
          ['Yayalar da trafiğin bir parçasıdır ve kurallara uymakla yükümlüdür.', true],
          ['Gereksiz yere acil çağrı numarasını aramak, gerçek acil çağrıların gecikmesine yol açar.', true],
          ['Bir kaza gördüğümüzde olay yerine yaklaşıp fotoğraf çekmeliyiz.', false],
          ['Trafikte görev yapan ekiplerin çalışabilmesi için yolun açık tutulması gerekir.', true],
          ['Jandarma, şehir dışındaki yollarda trafiği denetlemekle görevlidir.', true],
        ],
      },
    ],
    [
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Kim gelmeli?',
        yonerge: 'Her durumda hangi ekibin gelmesi gerektiğini ve nedenini yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Durum', 'Kim gelmeli?', 'Neden o ekip gelmeli?'],
        genislik: ['40%', '26%', '34%'],
        satirlar: [
          ['Kaza olmuş, bir kişi yaralanmış.', 'Ambulans ekibi', 'Yaralıya ilk tıbbi yardımı onlar yapar'],
          ['Kaza sonrası araçtan duman çıkıyor, yangın tehlikesi var.', '[İtfaiye]', '[Yangına müdahale onların görevidir]'],
          ['Kavşakta ışık çalışmıyor, araçlar birbirine girmek üzere.', '[Trafik polisi (ya da jandarma)]', '[Trafiği düzenlemek onların görevidir]'],
          ['Okul önündeki durak levhası devrilmiş.', '[Belediye ekipleri]', '[Şehir içi yol ve durak işleri onlarındır]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yaz.',
        kelime: 'YOL',
        sorular: [
          { s: 'Trafik kazası gördüğünde ilk yapılması gereken nedir?', sec: ['Güvenli bir yerden yardım çağırmak', 'Yaralıyı yerinden kaldırmak', 'Kalabalığın arasına girip bakmak'], d: 0 },
          { s: 'Yoldaki trafik levhalarının takılması ve bakımı kimin işidir?', sec: ['Sürücü eğitmeninin', 'Yol yapım ve bakım ekiplerinin', 'Yolcuların'], d: 1 },
          { s: 'Bir kurumun hangi işlerden sorumlu olduğunu öğrenmek için en doğru yol hangisidir?', sec: ['Tahmin etmek', 'Arkadaşa sormak', 'Kurumun resmî internet sayfasına bakmak'], d: 2 },
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Okulunuzun önündeki yaya geçidinin çizgileri silinmiş. Bunu kime, nasıl bildirirsiniz? Adımlarını yaz.', satir: 2,
            cevap: 'Önce öğretmenime söylerim. Okul yönetimi ya da ailem belediyenin çağrı hattını arayarak durumu bildirir. Geçidin yerini ve sorunun ne olduğunu açıkça anlatmak gerekir.' },
          { s: 'Trafikte görev yapan bir meslek seç. Bu meslek olmasaydı ne gibi sorunlar çıkardı? Yaz.', satir: 2,
            cevap: 'Örnek: Yol bakım ekipleri olmasaydı bozulan asfalt ve silinen çizgiler onarılmaz, sürücüler şeritleri göremez ve kaza sayısı artardı.' },
        ],
      },
    ],
  ],
};
