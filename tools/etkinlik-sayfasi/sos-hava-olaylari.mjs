// RESİM hava-gozlem.png: Pencereden güvenli biçimde bulutlara bakan bir çocuk çizilecek.
// RESİM hava-defter.png: Tarih, saat ve hava simgesi bulunan açık bir gözlem defteri çizilecek.
// SB.4.3.4 — 14–18 Aralık. Veriler, grafik çalışması için örnektir.
export default {
  tasarim: 1, // 2026-12-22 oncesi kagit: eski punto ve duzen korunur (bu satir silinmez)
  "ders": "Sosyal",
  "konu": "Hava Olayları ve Gözlem",
  "baslik": "Hava Olayları ve Resimli Grafik",
  "css": ".blok { margin-bottom:1.4mm; padding:1.2mm 2.2mm; } .sayfa:nth-child(2) .cizgi { height:5mm; } .sayfa:nth-child(2) .tablo td { padding:.35mm 1.4mm; } .izg.lb td { height:9mm; }",
  "sayfalar": [
    [
      {
        "tur": "metin",
        "genis": true,
        "baslik": "Gözlemden grafiğe",
        "gorsel": "Baski/_Kaynaklar/Sosyal Bilgiler/Hava Olayları ve Gözlem/resim/hava-gozlem.png",
        "gorselGen": "30mm",
        "metin": [
          "Güneşli, bulutlu, parçalı bulutlu, yağmurlu, karlı, rüzgârlı, sisli, şimşekli/fırtınalı hava ve dolu gözlenebilir. Aynı gün birkaç olay görülebilir.",
          "Aynı yer ve saatte güvenle gözlem yap; tarihi ve olayları kaydet. Güneşe doğrudan bakma; tahmini gözlem diye yazma. Grafiğin anahtarı, bir simgenin kaç günü gösterdiğini belirtir. Burada her gün tek hava türü kaydedilmiştir."
        ]
      },
      {
        "tur": "html",
        "genis": true,
        "baslik": "Bir aylık hava kaydı",
        "yonerge": "30 günlük örnek kaydı incele. Simge sayısı ile gün sayısını ayırt et.",
        "html": "<table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Güneşli</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Bulutlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Yağmurlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Karlı</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span></td></tr></table><p style=\"margin:1mm 0 0\"><b>Anahtar: 1 simge = 2 gün.</b> Aynı satırdaki her simge, o satırın hava türünü gösterir.</p>",
        "anahtarHtml": "<table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Güneşli</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Bulutlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Yağmurlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Karlı</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span></td></tr></table><p style=\"margin:1mm 0 0\"><b>Anahtar: 1 simge = 2 gün.</b> Aynı satırdaki her simge, o satırın hava türünü gösterir.</p>"
      },
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Grafiği çözümle",
        "maddeler": [
          "En çok görülen hava [güneşli], en az görülen hava [karlı] havadır.",
          "Bulutlu günler, karlı günlerden [4] gün fazladır.",
          "Güneşli ve yağmurlu günler toplam [18] gündür; bulutlu ve karlı günlerin toplamından [6] gün fazladır."
        ]
      },
      {
        "tur": "sifre",
        "genis": true,
        "baslik": "Gözlem şifresi",
        "yonerge": "Doğru seçeneklerin harflerini sırayla kutulara yaz.",
        "kelime": "BULUT",
        "sorular": [
          {
            "s": "Sis varken hangi gözlem kaydı uygundur?",
            "sec": [
              "Uzağı görmek zorlaştı.",
              "Yarın kar yağacak.",
              "Her yer sıcaktır."
            ],
            "d": 0
          },
          {
            "s": "Aynı gün yağmur ve rüzgâr görüldü. Nasıl kaydedilir?",
            "sec": [
              "Yalnız sevilen olay",
              "İki olay da",
              "Hiçbiri"
            ],
            "d": 1
          },
          {
            "s": "1 simge 2 günse 8 günlük kayıt için kaç simge gerekir?",
            "sec": [
              "16",
              "8",
              "4"
            ],
            "d": 2
          },
          {
            "s": "Hangi kayıt karşılaştırmayı daha güvenilir yapar?",
            "sec": [
              "Farklı saatler",
              "Aynı yer ve saat",
              "Yalnız tatil günleri"
            ],
            "d": 1
          },
          {
            "s": "Dolu ile karı ayırırken neye bakılır?",
            "sec": [
              "Yağan tanenin buz parçası mı, kar kristali mi olduğuna",
              "Takvimdeki aya",
              "Günün adına"
            ],
            "d": 0
          }
        ]
      },
      {
        "tur": "dy",
        "genis": true,
        "baslik": "Önlem ve kanıt",
        "maddeler": [
          [
            "Şimşekli havada tek ağacın altına sığınmak güvenlidir.",
            false
          ],
          [
            "Yağmurluk seçmek bir önlemdir; yağışı kaydetmek bir gözlemdir.",
            true
          ],
          [
            "Bir günlük kar gözlemi, bütün haftanın karlı geçtiğini kanıtlar.",
            false
          ]
        ]
      }
    ],
    [
      {
        "tur": "tablo",
        "genis": true,
        "baslik": "İki haftalık gözlem defteri",
        "yonerge": "7–20 Aralık’ta aynı yer ve saatte her gün tek hava türü kaydedildi (örnek veri). İki haftayı birlikte say.",
        "basliklar": [
          "1. hafta / tarih",
          "Hava",
          "2. hafta / tarih",
          "Hava"
        ],
        "satirlar": [
          [
            "7 Aralık",
            "Güneşli",
            "14 Aralık",
            "Yağmurlu"
          ],
          [
            "8 Aralık",
            "Bulutlu",
            "15 Aralık",
            "Güneşli"
          ],
          [
            "9 Aralık",
            "Yağmurlu",
            "16 Aralık",
            "Bulutlu"
          ],
          [
            "10 Aralık",
            "Güneşli",
            "17 Aralık",
            "Karlı"
          ],
          [
            "11 Aralık",
            "Karlı",
            "18 Aralık",
            "Güneşli"
          ],
          [
            "12 Aralık",
            "Bulutlu",
            "19 Aralık",
            "Yağmurlu"
          ],
          [
            "13 Aralık",
            "Güneşli",
            "20 Aralık",
            "Güneşli"
          ]
        ]
      },
      {
        "tur": "html",
        "genis": true,
        "baslik": "Grafiği sen çiz",
        "yonerge": "Önce her türün günlerini say. Tablodaki 14 günü, aşağıdaki anahtara göre simgelere dönüştür.",
        "html": "<table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Güneşli</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Bulutlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Yağmurlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Karlı</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span><span style=\"display:inline-block;width:9mm;height:8mm;border:1px dotted #999;margin-right:2mm\"></span></td></tr></table><p style=\"margin:1mm 0 0\"><b>Anahtar: 1 simge = 1 gün.</b> Her kutuya en çok bir simge çiz; artan kutuları boş bırak.</p>",
        "anahtarHtml": "<table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Güneşli</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Bulutlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 18h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Yağmurlu</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 14h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 14z\"/><path d=\"M8 17l-1 3M12 17l-1 3M16 17l-1 3\"/></svg></span></td></tr><tr><th style=\"width:29mm;text-align:left;border-bottom:1px solid #aaa;padding:1mm\">Karlı</th><td style=\"border-bottom:1px solid #aaa;padding:1mm;height:10mm\"><span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span> <span style=\"display:inline-flex;width:6mm;height:6mm;vertical-align:middle\"><svg viewBox=\"0 0 24 24\" width=\"100%\" height=\"100%\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 13h10.5a3.8 3.8 0 0 0 .4-7.6 5.3 5.3 0 0 0-10.2 1.2A3.2 3.2 0 0 0 7 13z\"/><circle cx=\"7.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"19.5\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9.8\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.2\" cy=\"21.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg></span></td></tr></table><p style=\"margin:1mm 0 0\"><b>Anahtar: 1 simge = 1 gün.</b> Aynı satırdaki her simge, o satırın hava türünü gösterir.</p>"
      },
      {
        "tur": "yaz",
        "genis": true,
        "baslik": "Say, denetle, tersine düşün",
        "gorsel": "Baski/_Kaynaklar/Sosyal Bilgiler/Hava Olayları ve Gözlem/resim/hava-defter.png",
        "gorselGen": "30mm",
        "sorular": [
          {
            "s": "“İkinci hafta güneşli günler azaldı.” yorumunu haftaların sayılarını yazarak düzelt.",
            "satir": 1,
            "cevap": "İki haftada da 3’er güneşli gün var; azalma yok."
          },
          {
            "s": "“1 simge = 2 gün” olsa her türü tam simgelerle gösterebilir misin? İki türle açıkla.",
            "satir": 2,
            "cevap": "Hayır. Bulutlu ve yağmurlu günler 3’er gündür; her biri 1,5 simge ister."
          }
        ]
      },
      {
        "tur": "labirent",
        "genis": true,
        "baslik": "Doğru gözlemin yolu",
        "yonerge": "Yalnız doğru ifadelerden geç. Yatay veya dikey ilerle; çapraz geçme.",
        "sutun": 5,
        "satir": 4,
        "dogru": [
          "Sis görüşü azaltır.",
          "Dolu buz taneleridir.",
          "Rüzgâr havanın hareketidir.",
          "Yağmur sıvı yağıştır.",
          "Kar donmuş yağıştır.",
          "Gözlem tarihi yazılır.",
          "Grafiğin anahtarı okunur.",
          "Bulgular kaydedilir."
        ],
        "yanlis": [
          "Sis görüşü artırır.",
          "Dolu sıvı yağıştır.",
          "Rüzgâr hiç gözlenemez.",
          "Kar sıvı damladır.",
          "Tahmin kesin gözlemdir.",
          "Tarih yazmak gereksizdir.",
          "Anahtar önemsizdir.",
          "Her simge bir gündür.",
          "Bulutlar hep yağdırır.",
          "Güneşli hava hep sıcaktır.",
          "Şimşekte ağaç güvenlidir.",
          "Yağmurluk yağışı durdurur."
        ]
      },
      {
        "tur": "bosluk",
        "genis": true,
        "baslik": "Son kontrol",
        "maddeler": [
          "İki haftada güneşli olmayan [8] gün vardır. Bunların [6] günü bulutlu veya yağmurludur.",
          "Bir yağmurlu gün güneşli diye düzeltilirse güneşli [7], yağmurlu [2] gün olur. Toplam [14] gün kalır."
        ]
      }
    ]
  ]
};
