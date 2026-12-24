// Tahta sürümü: Baski/_Kaynaklar/Matematik/Çarpma İşlemi/kaynak/carpmaodev.html
// 1–16. sorular ve çözümler kâğıttaki sıradadır (yalnız tahta; kâğıt basılmaz).
const HATALI_ISLEM = `<svg viewBox="60 0 180 74" role="img" aria-label="Deniz'in işlemi: 324 × 26 için 1944 ile 648'i toplayıp 2592 buldu.">
  <g font-family="Consolas, monospace" font-size="13" text-anchor="end">
    <text x="110" y="12">324</text>
    <text x="110" y="25">26</text><text x="62" y="25" text-anchor="start">×</text>
    <text x="110" y="42">1944</text>
    <text x="110" y="55">648</text><text x="62" y="55" text-anchor="start">+</text>
    <text x="110" y="69" font-weight="bold">2592</text>
  </g>
  <g stroke="#111" stroke-width="1.2"><line x1="66" y1="29" x2="114" y2="29"/><line x1="66" y1="59" x2="114" y2="59"/></g>
  <text x="130" y="69" font-size="11">← Deniz'in cevabı</text>
</svg>`;
const KANTIN = `<table class="tablo orta">
  <tr><th>Ürün</th><th>Tanesi</th><th>Satılan</th></tr>
  <tr><td>Tost</td><td>35 TL</td><td>48 tane</td></tr>
  <tr><td>Ayran</td><td>15 TL</td><td>63 tane</td></tr>
</table>`;
const PROBLEMLER = 'Çarpma İşlemi — 2: Problemler';

export default {
  ders: 'Matematik', konu: 'Çarpma İşlemi', baslik: 'Çarpma İşlemi Ev Ödevi', tahtaTur: 'ödev',
  sayfalar: [[
    { tur: 'kareli', baslik: 'Çarpma İşlemi — 1',
      yonerge: 'İşlemleri kutunun içinde alt alta yap. Zorlandığın sorunun **Zorlandım** kutusunu işaretle.',
      islemler: [
        { islem: '247x36', s: '1. İşlemi yap. 247 × 36 = ?' },
        { islem: '508x47', s: '2. İşlemi yap. Dikkat: çarpılan sayının ortasında **0** var. 508 × 47 = ?' },
        { islem: '699x85', s: '3. İşlemi yap. Her basamakta elde var! 699 × 85 = ?' },
      ] },
    { tur: 'tablo', baslik: '4. Kutu yöntemi', ortala: true,
      yonerge: '**326 × 24** işlemini kutu yöntemiyle yap: her kutuya satır ile sütunun çarpımını yaz, sonra hepsini topla.',
      basliklar: ['×', '300', '20', '6'],
      satirlar: [['**20**', '?6 000', '?400', '?120'], ['**4**', '?1 200', '?80', '?24'],
        ['Toplama', '', '', '?7 824']] },
    { tur: 'bosluk', baslik: '5. Çarpma sırası', numarasiz: true,
      yonerge: 'Önce hangi iki sayıyı çarparsan işlem kolaylaşır? O ikisini daire içine al, sonra hesapla.',
      maddeler: ['25 × 37 × 4 = [3 700 (25 × 4 = 100)]'] },
    { tur: 'bosluk', baslik: '6. Çarpma sırası', numarasiz: true,
      yonerge: 'Çarpma sırasını değiştirerek en kolay yoldan hesapla. Hangi sırayla çarptığını yaz.',
      maddeler: ['5 × 86 × 20 = [8 600 (5 × 20 = 100)]'] },
    { tur: 'bosluk', baslik: '7. Kutudaki rakam', numarasiz: true,
      yonerge: 'Kutudaki rakamı bul. Bulduğun rakamla işlemi yaparak kontrol et.',
      maddeler: ['3 {7} 7 × 23 = 8 671', 'İşlem: [377 × 23 = 7 540 + 1 131 = 8 671]'] },
    { tur: 'yaz', baslik: '8. Açıklama ve işlem', ustHtml: HATALI_ISLEM, ustYan: true,
      sorular: [{ s: "Deniz 324 × 26 işlemini yandaki gibi yaptı. Deniz'in hatasını açıkla ve doğru cevabı bul.",
        cevap: 'Deniz, onlar basamağıyla çarpımı bir basamak sola kaydırmamış. 324 × 6 = 1 944, 324 × 20 = 6 480. Doğru cevap: 1 944 + 6 480 = **8 424**.' }] },
  ], [
    { tur: 'problem', baslik: PROBLEMLER,
      yonerge: 'Bu sayfadaki problemlerin hepsi en az iki adımlıdır. Önce bir plan yap: **ne biliyorum, ne soruluyor, hangi sırayla?**',
      sorular: [
        { s: '9. Bir kitapçı tanesi 145 TL olan kitaplardan 24 tane aldı. Satıcıya 5 000 TL verdi. Kaç TL para üstü aldı?',
          cozum: '145 × 24 = 3 480 TL. 5 000 − 3 480 = 1 520 TL', cevap: '1 520 TL' },
        { s: "10. Bir okulda her birinde 32 öğrenci olan 14 sınıf var. Bu öğrencilerin 175'i okula servisle geliyor. Servisle gelmeyen kaç öğrenci var?",
          cozum: '32 × 14 = 448 öğrenci. 448 − 175 = 273 öğrenci', cevap: '273 öğrenci' },
        { s: '11. Bir kolide 12 paket, her pakette 25 kalem var. 4 kolide toplam kaç kalem vardır? **En kolay sırayla** çarp.',
          cozum: '25 × 4 = 100. 100 × 12 = 1 200', cevap: '1 200 kalem' },
        { s: "12. Elif her gün 45 dakika, Can her gün 38 dakika kitap okuyor. 28 günün sonunda Elif, Can'dan kaç dakika fazla kitap okumuş olur?",
          cozum: '45 − 38 = 7 dakika. 7 × 28 = 196 dakika. Diğer yol: 1 260 − 1 064 = 196 dakika', cevap: '196 dakika' },
      ] },
    { tur: 'problem', baslik: '13. Kantin tablosu', ustHtml: KANTIN, ustYan: true,
      sorular: [{ s: 'Tabloda kantinin bir günlük satışı var. Kantin o gün toplam kaç TL kazandı?',
        cozum: 'Tost: 35 × 48 = 1 680 TL. Ayran: 15 × 63 = 945 TL. Toplam: 1 680 + 945 = 2 625 TL', cevap: '2 625 TL' }] },
    { tur: 'problem', baslik: PROBLEMLER + ' (14–16)', sorular: [
      { s: "14. Bir fabrika her gün 375 oyuncak üretiyor. 26 günde üretilen oyuncakların 2 850'si satıldı. Kaç oyuncak satılmadı?",
        cozum: '375 × 26 = 9 750 oyuncak. 9 750 − 2 850 = 6 900 oyuncak', cevap: '6 900 oyuncak' },
      { s: "15. Bir sinema salonunda 18 sıra, her sırada 24 koltuk var. Gösteriye 3 okuldan 145'er öğrenci geldi. Herkes oturabilir mi? Oturamazsa kaç öğrenci ayakta kalır?",
        cozum: '18 × 24 = 432 koltuk. 145 × 3 = 435 öğrenci. 435 − 432 = 3 öğrenci', cevap: 'Hayır, 3 öğrenci ayakta kalır.' },
      { s: '16. Bir otoparkın 3 katı var. Her katta 14 sıra, her sırada 25 park yeri bulunuyor. Otoparkta 965 araç varsa kaç park yeri boştur?',
        cozum: '14 × 25 = 350 yer. 350 × 3 = 1 050 yer. 1 050 − 965 = 85 yer', cevap: '85 yer' },
    ] },
  ]],
};
