// Öğretmenin verdiği PDF'ten ("Dedektif Defteri — Ev Ödevi") uyarlandı.
const b = (tur, baslik, alanlar) => ({ tur, baslik, genis: true, ...alanlar });
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  ders: 'Turkce',
  konu:'Sebep-Sonuç ve Amaç-Sonuç Cümleleri', baslik: 'Dedektif Defteri — Sebep ve Amaç–Sonuç (Ev Ödevi)',
  tahtaTur: 'ödev',
  tahtaAd: 'Sebep–Sonuç ve Amaç–Sonuç Ev Ödevi',
  css: '.ust h1{font-size:11pt}.liste>li{margin-bottom:2.4mm}.tablo td{padding:1.8mm}',
  sayfalar: [[
    b('metin', '📓 Sevgili Dedektif, bu hafta görev sende!', {
      metin: [
        'Evde, sokakta ve kitaplarda ipuçları arayacaksın. Göreve başlamadan ders defterindeki ipuçlarına bir göz at.',
        'Teslim tarihi: ……/……/………',
      ],
    }),
    b('tablo', '🔎 Görev 1: Aile Dedektifi', {
      yonerge: '"Niçin?" ve "Hangi amaçla?" sorularıyla ailenden 3 cümle topla. Cümlelerin türünü belirle.',
      basliklar: ['Kime sordun?', 'Topladığım cümle', 'Türü'],
      genislik: ['20%', '60%', '20%'],
      satirYuk: '16mm',
      satirlar: [
        ['?Annem / Babam / …', '?Örnek: Yemek yapmak amacıyla mutfağa gitti.', '?Amaç–Sonuç'],
        ['?', '?', '?'],
        ['?', '?', '?'],
      ],
    }),
    b('tablo', '🪤 Görev 2: Cümle Tuzağı', {
      yonerge: 'Her cümlenin türünü belirle (S = Sebep–Sonuç, A = Amaç–Sonuç) ve hangi ipucu sözcüğünü kullandığını yaz.',
      basliklar: ['Cümle', 'S / A', 'Hangi ipucu sözcüğü?'],
      genislik: ['56%', '10%', '34%'],
      satirYuk: '14mm',
      satirlar: [
        ['Annem pazara gitti, çünkü evde sebze kalmamıştı.', '[S]', '[çünkü]'],
        ['Pazara sebze almak üzere gitti.', '[A]', '[üzere]'],
        ['Çok yorulduğum için erken uyudum.', '[S]', '[için (-dığı için)]'],
        ['Sabah erken kalkmak için alarm kurdum.', '[A]', '[için]'],
      ],
    }),
  ], [
    b('yaz', '✍️ Görev 3: Dedektif Hikâyesi', {
      yonerge: 'Aşağıdaki başlıklardan birini seç ve kısa bir hikâye / diyalog yaz. Kurallar: en az 6 cümle · en az 2 sebep–sonuç ve 2 amaç–sonuç cümlesi kullan · sebep–sonuç cümlelerinin altını turuncu, amaç–sonuç cümlelerinin altını mavi kalemle çiz.',
      sorular: [
        { s: 'Başlıklar: 1) Kayıp Anahtar  2) Okulda Sürpriz Gün  3) Robotum Çalışmıyor  4) Kendi başlığın: ………………………\nBaşlığım:', satir: 1, cevap: 'Öğrencinin seçtiği başlık.' },
        { s: 'Hikâyem:', satir: 8, cevap: 'Öğrencinin özgün hikâyesi; en az 2 sebep–sonuç ve 2 amaç–sonuç cümlesi içermeli.' },
      ],
    }),
    { tur: 'html', baslik: '',
      html: '<div style="display:flex;gap:3mm;margin-top:2mm"><div style="border:1px solid #888;border-radius:2mm;padding:2mm 3mm;flex:1"><b style="font-size:10pt">Kendimi değerlendiriyorum</b><div style="margin-top:1.5mm;line-height:1.9;font-size:10pt">☐ Görevlerin hepsini yaptım<br>☐ Cümlelerin altını çizdim<br>☐ Cümlelerimi tekrar okudum</div></div><div style="border:1px solid #888;border-radius:2mm;padding:2mm 3mm;flex:1"><b style="font-size:10pt">Veli görüşü / imzası</b><div style="border-bottom:1px solid #bbb;height:9mm;margin:2mm 0"></div><div style="border-bottom:1px solid #bbb;height:9mm"></div></div></div>',
      anahtarHtml: '<div style="font-size:9pt;color:#c00;border:1px dashed #c00;border-radius:2mm;padding:1.5mm 2mm">Kendini değerlendirdi ve veli imzası alındı.</div>',
    },
  ]],
};
