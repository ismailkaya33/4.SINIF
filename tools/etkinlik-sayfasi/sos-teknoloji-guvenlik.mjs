// Teknolojik ürünleri güvenli ve bilinçli kullanma.
// Kazanım SB.4.4.3 "Teknolojik ürünleri kullanırken güvenlik kurallarına uyar" — öğretmence
// onaylandı (2026-12-25). Kod, canlıdaki portal etkinliğinin ve içerik paketinin kullandığı
// koddur (paket/Sosyal/teknolojiguvenlik.json). Yıllık plan: 19. hafta (tarih doğrulanmalı).
// Portal karşılığı: Sosyal/teknolojiguvenlik.html (Güvenli Kullanım Ekibi).
// ÖRNEK AYRIMI: Portal ütü, tost makinesi, saç kurutma makinesi, mikrodalga, bisiklet, halı altı kablo
// ve şarjdaki telefonu kullanıyor; bu kâğıt su ısıtıcısı, blender, priz çoklayıcı, kulaklık ve
// uzatma kablosu örneklerini alır.
// Kavram haritası KURAL değil, HER ALANDAKİ RİSK üzerine kuruldu; böylece öteki blokların
// (şifre, sınıflandırma, doğru-yanlış, yaz) cevaplarını sızdırmaz.
// KVKK: Gerçek ad, adres, telefon ya da öğrenci bilgisi istenmez; adlar kurgudur.
// İstem ve kurallar: docs/codex-brif-hafta18-19.md
export default {
  ders: 'Sosyal',
  konu: 'Teknolojide Güvenlik',
  baslik: 'Teknolojik Ürünleri Güvenli Kullanma',
  sayfalar: [
    [
      {
        tur: 'kavram',
        baslik: 'Dört alanda hangi risk var?',
        yonerge: 'Kesik çizgili kutulara, o alanda ne gibi bir zarar doğabileceğini yaz.',
        merkez: 'GÜVENLİ KULLANIM',
        dallar: [
          { ad: 'Elektrik', alt: ['Su, ıslaklık, yıpranmış kablo', '[Çarpılma ve yangın tehlikesi]'] },
          { ad: 'Sağlık', alt: ['[Göz, boyun ve işitme sorunları]', 'Uzun ekran süresi, yüksek ses'] },
          { ad: 'Kişisel bilgi', alt: ['Şifre, ad, adres, okul', '[Kötü niyetli kişiler kullanır]'] },
          { ad: 'Çevre', alt: ['[Doğa kirlenir, enerji boşa gider]', 'Atık, açık kalan cihaz'] },
        ],
      },
      {
        tur: 'tablo',
        genis: true,
        baslik: 'Tehlikeyi gör, önlemi yaz',
        yonerge: 'Her ürün için tehlikeyi ve önlemi yaz. İlk satır örnektir.',
        ortala: true,
        basliklar: ['Ürün', 'Olabilecek tehlike', 'Alınacak önlem'],
        genislik: ['22%', '34%', '44%'],
        satirlar: [
          ['Su ısıtıcısı', 'Sıcak buhar eli haşlar', 'Kaynarken kapağı açılmaz; bir büyükle kullanılır'],
          ['Blender', '[Keskin bıçak keser]', '[Bıçağa el sürülmez, büyükten yardım istenir]'],
          ['Priz çoklayıcı', '[Aşırı yüklenir, ısınır]', '[Bir prize çok cihaz bağlanmaz]'],
          ['Kulaklık', '[Yüksek ses kulağı yorar]', '[Ses kısık tutulur, uzun süre takılmaz]'],
        ],
      },
      {
        tur: 'sifre',
        genis: true,
        baslik: 'Gizli kelimeyi bul',
        yonerge: 'Doğru seçeneklerin harflerini sırayla yazdığında gizli bir kelime çıkar.',
        kelime: 'FİŞ',
        sorular: [
          { s: 'Elif su ısıtıcısını tezgâh kenarına, kablosu sarkacak biçimde koydu. Bu neden tehlikelidir?', sec: ['Kabloya takılan biri cihazı devirebilir', 'Su daha geç kaynar', 'Daha çok elektrik harcar'], d: 0 },
          { s: 'Bahçedeki uzatma kablosunun ucu su birikintisine düşmüş. Ne yapılmalıdır?', sec: ['Elle tutup çıkarmalı', 'Üstünü kumla örtmeli', 'Suya basmadan uzak durup büyüğe haber vermeli'], d: 2 },
          { s: 'Tablete "Bu oyunu indir, bedava hediye kazan" yazan bir bağlantı geldi. Doğru davranış hangisidir?', sec: ['Hemen tıklamak', 'Tıklamadan bir büyüğe danışmak', 'Arkadaşlara göndermek'], d: 1 },
        ],
      },
    ],
    [
      {
        tur: 'sema',
        baslik: 'Bir cihazda arıza fark edersen',
        yonerge: 'Çalışan bir cihazdan garip ses, yanık kokusu, duman ya da kıvılcım geliyorsa şu sırayı izle. Son kutuyu kendin tamamla.',
        yon: 'asagi',
        adimlar: [
          'Cihaza dokunma, hemen uzaklaş.',
          'Duman ya da alev varsa odadan çık; bir büyüğe seslen, yanında yoksa 112\'yi ara.',
          '[Cihazı kendin açmaya ya da tamir etmeye çalışma.]',
        ],
      },
      {
        tur: 'siniflandir',
        genis: true,
        baslik: 'Davranışları ayır',
        yonerge: 'Aşağıdaki davranışları doğru sütuna yaz.',
        gruplar: [
          { ad: 'Güvenli davranış', uyeler: ['fişi kuru elle, kendisinden tutarak çekmek', 'cihazı düz ve sağlam zemine koymak', 'kullanmadığı cihazın fişini çekmek', 'cihazı kullanmadan önce kitapçığını okumak'] },
          { ad: 'Güvensiz davranış', uyeler: ['kabloyu kapı arasında sıkıştırmak', 'ısıtıcının üstüne çamaşır sermek', 'çalışan blenderin içine kaşık sokmak', 'şifresini arkadaşına söylemek'] },
        ],
      },
      {
        tur: 'dy',
        baslik: 'Doğru mu, yanlış mı?',
        yonerge: 'Cümleleri oku; doğru olanların yanına D, yanlış olanların yanına Y yaz.',
        maddeler: [
          ['Elektrikli bir cihazı banyoda küvetin yanında kullanmak sakıncasızdır.', false],
          ['Kulaklığı uzun süre yüksek sesle dinlemek işitmeye zarar verebilir.', true],
          ['Şarj olan bir cihazı yumuşak yastığın üstünde bırakmak ısınmasına yol açabilir.', true],
          ['Bilgisayar başında uzun süre hareketsiz oturmak sırt ve boyun ağrısına yol açabilir.', true],
          ['Elektrik kablosunun üstüne ağır eşya koymak kabloya zarar verir.', true],
        ],
      },
      {
        tur: 'yaz',
        baslik: 'Düşün ve yaz',
        yonerge: 'Durumları okuyup soruları tam cümlelerle cevapla.',
        sorular: [
          { s: 'Bir oyun uygulaması açılırken senden adını, yaşını ve hangi okula gittiğini yazmanı istiyor. Ne yaparsın? Nedenini de yaz.', satir: 2,
            cevap: 'Bu bilgileri yazmam, önce bir büyüğüme danışırım. Kişisel bilgilerimizi tanımadığımız kişilerle paylaşmayız; kötü niyetli biri bunları kullanabilir.' },
          { s: 'Sınıf panosu için güvenli kullanımla ilgili iki uyarı cümlesi yaz. Haritadakilerden farklı olsun.', satir: 2,
            cevap: 'Örnek: "Kabloyu kapı arasında sıkıştırma." / "Kulaklığını kısık sesle dinle." / "Çalışan cihazın içine elini sokma."' },
        ],
      },
    ],
  ],
};
