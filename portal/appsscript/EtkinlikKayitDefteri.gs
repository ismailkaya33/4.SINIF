/** 4/D — İzlenen etkinlikleri tek yerde tanımla.
 * Yeni bir etkinliği izlemeye almak için önce oyun sonu köprüsü,
 * testler ve öğretmen onayı tamamlanmalı. Sadece burada kayıt açmak yetmez.
 */
/* KATALOG BASLA: sunucu-izin-listesi — elle değiştirmeyin, portal/etkinlik-kayitlari.json dosyasını düzenleyin */
const SONUC_IZINLI_ETKINLIKLER_ = Object.freeze({
  'mat-kayipsayilar': Object.freeze({konu:'Matematik',kazanim:'M.4.1.3.4',maxTotal:1000,tur:'etkinlik',soruSayisi:0}),
  'mat-oruntuler': Object.freeze({konu:'Matematik',kazanim:'SAYI_ORUNTULERI_KOD_BEKLIYOR',maxTotal:1000,tur:'etkinlik',soruSayisi:0}),
  'mat-dogalsayilar-degerlendirme': Object.freeze({konu:'Matematik',kazanim:'Doğal sayıları değerlendirme',maxTotal:1000,tur:'degerlendirme',soruSayisi:25}),
  'mat-toplamacikarma-1': Object.freeze({konu:'Matematik',kazanim:'Toplama ve çıkarma problemleri 1',maxTotal:1000,tur:'degerlendirme',soruSayisi:30}),
  'mat-toplamacikarma-2': Object.freeze({konu:'Matematik',kazanim:'Toplama ve çıkarma problemleri 2',maxTotal:1000,tur:'degerlendirme',soruSayisi:30}),
  'insan-sorumluluk': Object.freeze({konu:'İnsan Hakları, Yurttaşlık ve Demokrasi',kazanim:'İnsan olma sorumluluğu',maxTotal:1000,tur:'etkinlik',soruSayisi:22}),
  'trafik-yaya': Object.freeze({konu:'Trafik Güvenliği',kazanim:'Yaya olarak trafik kuralları',maxTotal:1000,tur:'etkinlik',soruSayisi:25}),
  'fen-besinlerdegerlendirme': Object.freeze({konu:'Fen Bilimleri',kazanim:'Besinler ve Özellikleri — Ünite Değerlendirme',maxTotal:200,tur:'degerlendirme',soruSayisi:136}),
  'tur-ikilemeler': Object.freeze({konu:'Türkçe',kazanim:'İkilemeler',maxTotal:200,tur:'etkinlik',soruSayisi:20}),
  'mat-cikarmaislemi': Object.freeze({konu:'Matematik',kazanim:'Çıkarma işlemi',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'fen-besinkasifleri': Object.freeze({konu:'Fen Bilimleri',kazanim:'Besinler — Görev Haritası final testi',maxTotal:200,tur:'etkinlik',soruSayisi:70}),
  'sos-oyunzamani': Object.freeze({konu:'Sosyal Bilgiler',kazanim:'SB.4.2.3 Geçmişten günümüze çocuk oyunları',maxTotal:200,tur:'etkinlik',soruSayisi:18}),
  'insan-farkliyasamlar': Object.freeze({konu:'İnsan Hakları, Yurttaşlık ve Demokrasi',kazanim:'Y.4.2.3 Çocuk yaşantılarını karşılaştırma',maxTotal:200,tur:'etkinlik',soruSayisi:24}),
  'mat-cikarmadatahmin': Object.freeze({konu:'Matematik',kazanim:'M.4.1.3.3 Çıkarmada tahmin',maxTotal:200,tur:'etkinlik',soruSayisi:13}),
  'mat-toplama-problemleri-sinav': Object.freeze({konu:'Matematik',kazanim:'M.4.1.2.4 / M.4.1.3.4 / M.4.1.2.2 Toplama ve çıkarma problemleri',maxTotal:200,tur:'degerlendirme',soruSayisi:15}),
  'sos-konum': Object.freeze({konu:'Sosyal Bilgiler',kazanim:'SB.4.3.1 Konum ile ilgili çıkarımlar',maxTotal:200,tur:'etkinlik',soruSayisi:15}),
  'tur-atasozu-deyim-sinav': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.11 Deyim ve atasözleri',maxTotal:200,tur:'degerlendirme',soruSayisi:11}),
  'tur-cikarim-baslik': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.28 Çıkarım / T.4.3.21 Başlık belirleme',maxTotal:200,tur:'etkinlik',soruSayisi:13}),
  'trafik-oyunaraclari': Object.freeze({konu:'Trafik Güvenliği',kazanim:'TG.4.1.6 Oyun araçlarını güvenli kullanma',maxTotal:200,tur:'etkinlik',soruSayisi:12}),
  'tur-tablo-grafik': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.34 Tablo, grafik ve çizelge okuma',maxTotal:200,tur:'etkinlik',soruSayisi:18}),
  'tur-ozdeyisler': Object.freeze({konu:'Türkçe',kazanim:'Özdeyişler (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:15}),
  'sos-gecmistebiz-sinav': Object.freeze({konu:'Sosyal Bilgiler',kazanim:'SB.4.2.1 / SB.4.2.2 / SB.4.2.3 / SB.4.2.4 Geçmişte Biz',maxTotal:200,tur:'degerlendirme',soruSayisi:16}),
  'tur-pekistirme': Object.freeze({konu:'Türkçe',kazanim:'Pekiştirmeler (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:35}),
  'tur-sozavcilar': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.11 Deyim ve atasözleri',maxTotal:200,tur:'etkinlik',soruSayisi:48}),
  'insan-hak-kisitlama': Object.freeze({konu:'İnsan Hakları, Yurttaşlık ve Demokrasi',kazanim:'Y.4.2.4 / Y.4.2.5 Hak kısıtlanınca duygu ve sorumluluk',maxTotal:200,tur:'etkinlik',soruSayisi:14}),
  'tur-gercek-hayal': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.26 Gerçek ve hayalî ögeler / T.4.3.27 Kahramanları karşılaştırma',maxTotal:200,tur:'etkinlik',soruSayisi:13}),
  'tur-bilgi-kaynagi': Object.freeze({konu:'Türkçe',kazanim:'T.4.3.36 Bilgi kaynaklarının güvenilirliği',maxTotal:200,tur:'etkinlik',soruSayisi:15}),
  'mat-carpma': Object.freeze({konu:'Matematik',kazanim:'M.4.1.4.1 / M.4.1.4.2 Çarpma işlemi',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'sos-kroki': Object.freeze({konu:'Sosyal Bilgiler',kazanim:'SB.4.3.2 Kroki çizme',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'trafik-ulasim-araclari': Object.freeze({konu:'Trafik Güvenliği',kazanim:'TG.4.1.7 Ulaşım araçlarını karşılaştırma',maxTotal:200,tur:'etkinlik',soruSayisi:18}),
  'fen-alkol-sigara': Object.freeze({konu:'Fen Bilimleri',kazanim:'F.4.2.1.5 Alkol ve sigaranın zararları',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'tur-cumle-bilgisi': Object.freeze({konu:'Türkçe',kazanim:'Cümle bilgisi (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:28}),
  'insan-bilincli-vatandas': Object.freeze({konu:'İnsan Hakları, Yurttaşlık ve Demokrasi',kazanim:'Hak, özgürlük ve sorumluluk (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'mat-kisayoldan-carpma': Object.freeze({konu:'Matematik',kazanim:'M.4.1.4.4 Kısa yoldan çarpma',maxTotal:200,tur:'etkinlik',soruSayisi:0}),
  'mat-carpma-atolyesi': Object.freeze({konu:'Matematik',kazanim:'M.4.1.4.1 Üç basamaklı ile iki basamaklı doğal sayıları çarpma',maxTotal:200,tur:'etkinlik',soruSayisi:10}),
  'fen-kuvvetin-etkileri': Object.freeze({konu:'Fen Bilimleri',kazanim:'Kuvvetin etkileri (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:20}),
  'fen-miknatislar': Object.freeze({konu:'Fen Bilimleri',kazanim:'Mıknatıslar (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'tur-ana-fikir-duygu': Object.freeze({konu:'Türkçe',kazanim:'Ana fikir ve ana duygu (kazanım kodu doğrulanmalı)',maxTotal:200,tur:'etkinlik',soruSayisi:15}),
  'sos-dogal-beseri': Object.freeze({konu:'Sosyal Bilgiler',kazanim:'SB.4.3.3 Doğal ve beşerî unsurları ayırt etme',maxTotal:200,tur:'etkinlik',soruSayisi:20}),
  'insan-hak-saygi': Object.freeze({konu:'İnsan Hakları, Yurttaşlık ve Demokrasi',kazanim:'Y.4.2.6 Hak ve özgürlüklere saygı',maxTotal:200,tur:'etkinlik',soruSayisi:16}),
  'mat-carpma-tahmin': Object.freeze({konu:'Matematik',kazanim:'M.4.1.4.4 / M.4.1.4.5 10, 100, 1000 ile zihinden çarpma; çarpımı tahmin',maxTotal:200,tur:'etkinlik',soruSayisi:20}),
  'mat-yuvarlama': Object.freeze({konu:'Matematik',kazanim:'Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',maxTotal:20,tur:'etkinlik',soruSayisi:20}),
  'mat-yuvarlama2': Object.freeze({konu:'Matematik',kazanim:'Onluğa ve yüzlüğe yuvarlama (kazanım kodu doğrulanmalı)',maxTotal:12,tur:'etkinlik',soruSayisi:12}),
  'mat-toplama': Object.freeze({konu:'Matematik',kazanim:'Doğal sayılarla toplama (kazanım kodu doğrulanmalı)',maxTotal:16,tur:'etkinlik',soruSayisi:16}),
  'mat-zihinden-toplama': Object.freeze({konu:'Matematik',kazanim:'Zihinden toplama (kazanım kodu doğrulanmalı)',maxTotal:15,tur:'etkinlik',soruSayisi:15}),
  'mat-zihinden-cikarma': Object.freeze({konu:'Matematik',kazanim:'Zihinden çıkarma (kazanım kodu doğrulanmalı)',maxTotal:13,tur:'etkinlik',soruSayisi:13}),
  'mat-toplama2': Object.freeze({konu:'Matematik',kazanim:'Doğal sayılarla toplama ve tahmin (kazanım kodu doğrulanmalı)',maxTotal:16,tur:'etkinlik',soruSayisi:16}),
  'mat-oruntuler-ana': Object.freeze({konu:'Matematik',kazanim:'Sayı örüntüleri (kazanım kodu doğrulanmalı)',maxTotal:20,tur:'etkinlik',soruSayisi:20}),
  'mat-kayipsayilar-ana': Object.freeze({konu:'Matematik',kazanim:'Çıkarmada verilmeyen sayılar (kazanım kodu doğrulanmalı)',maxTotal:20,tur:'etkinlik',soruSayisi:20}),
  'mat-sayi-problemleri': Object.freeze({konu:'Matematik',kazanim:'Doğal sayılar ve sayı problemleri (kazanım kodu doğrulanmalı)',maxTotal:16,tur:'etkinlik',soruSayisi:16}),
  'mat-sayilar': Object.freeze({konu:'Matematik',kazanim:'Doğal sayılar ve basamak değeri (kazanım kodu doğrulanmalı)',maxTotal:14,tur:'etkinlik',soruSayisi:14}),
  'mat-karsilastir-sirala': Object.freeze({konu:'Matematik',kazanim:'Sayıları karşılaştırma ve sıralama (kazanım kodu doğrulanmalı)',maxTotal:41,tur:'etkinlik',soruSayisi:41}),
  'tur-es-sesli-1': Object.freeze({konu:'Türkçe',kazanim:'Eş sesli sözcükler (kazanım kodu doğrulanmalı)',maxTotal:16,tur:'etkinlik',soruSayisi:16}),
  'tur-es-sesli-2': Object.freeze({konu:'Türkçe',kazanim:'Eş sesli sözcükler (kazanım kodu doğrulanmalı)',maxTotal:18,tur:'etkinlik',soruSayisi:18}),
  'tur-es-zit-anlam': Object.freeze({konu:'Türkçe',kazanim:'Eş ve zıt anlamlı sözcükler (kazanım kodu doğrulanmalı)',maxTotal:22,tur:'etkinlik',soruSayisi:22})
});
/* KATALOG BITIR: sunucu-izin-listesi */
function etkinlikTanimi_(id) {
  if (typeof id !== 'string' ||
      !Object.prototype.hasOwnProperty.call(SONUC_IZINLI_ETKINLIKLER_, id)) return null;
  return SONUC_IZINLI_ETKINLIKLER_[id];
}
