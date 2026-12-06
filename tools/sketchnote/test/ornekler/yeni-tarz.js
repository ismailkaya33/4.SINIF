// Test örneği (gerçek ders notu değil): 2026-12-06 yeni defter notu tarzının bütün yeni blokları.
// Resimler Baski/ornekler/ altında (GitHub'a gitmez); başka bilgisayarda yer tutucu çizilir.
const TARZ = ' TARZ: hızlı serbest eskiz — siyah tükenmez/mürekkep kalemle elle çizilmiş gibi, yer yer üst üste geçilmiş canlı çizgiler, az ve gevşek tarama, kara kalem defteri havası, samimi ve sıcak; gri dolgu ve renk yok. Beyaz zemin, arka plan yok ya da çok az; az sayıda büyük öğe; yatay 3:2; resimde hiçbir yazı, harf ya da sayı olmasın.';
const RES = 'Baski/ornekler/defter-notu-stili/resimler/';

Sketchnote.defterNotu({
  baslik: 'Doğal Afetler',
  ders: 'Sosyal Bilgiler',
  bloklar: [
    { tanim: 'Doğada kendiliğinden olan ve insanlara **zarar** veren olaylara **doğal afet** denir.' },
    { konu: 'Ülkemizde görülen doğal afetler' },
    { iki: [[
      { madde: '**Deprem**: yer kabuğunun sarsılması' },
      { madde: '**Sel**: aşırı yağışla suların taşması' },
      { madde: '**Heyelan**: toprağın yamaçtan kayması' },
      { madde: '**Çığ**: dağdan kar kütlesinin kayması' },
      { hatirlatici: 'Afetleri **önleyemeyiz** ama zararını **azaltabiliriz**.' },
    ], [
      { gorsel: 1 },
    ]] },
    { harita: 'DOĞAL AFETLER', kollar: ['Deprem', 'Sel', 'Heyelan', 'Çığ', 'Fırtına', 'Orman yangını'] },
    { dikkat: 'Deprem anında **asansöre binme**, merdivenlere koşma!' },
    { konu: 'Afetten önce, afet anında, afetten sonra' },
    { tablo: ['Önce', 'Afet anında', 'Sonra'], satirlar: [['afet çantası hazırla', 'sakin ol', 'dikkatle dışarı çık'], ['dolapları sabitle', 'çök – kapan – tutun', 'toplanma alanına git'], ['', '', '']] },
    { kutu: 'Ayşe evdeyken deprem oldu. Hemen **masanın altına** girip başını korudu. Sarsıntı bitince ailesiyle **toplanma alanına** gitti.', baslik: 'Örnek durum', renk: 'sari' },
    { agac: 'BİZE YARDIM EDENLER', dallar: [{ t: 'AFAD', alt: 'kurtarma ve yardım' }, { t: 'Kızılay', alt: 'çadır, yiyecek, kan' }, { t: '112', alt: 'tek numaralı acil çağrı' }] },
    { gorseller: [2] },
  ],
  gorseller: [
    { ad: 'Çök – kapan – tutun', resim: RES + 'sos-cok-kapan-tutun.png', altyazi: 'Çök – kapan – tutun', istem: 'Bir görsel oluştur: deprem anında çök, kapan, tutun; üç küçük sahne.' + TARZ },
    { ad: 'Toplanma alanı', resim: RES + 'sos-toplanma-alani.png', altyazi: 'Sarsıntı bitince: toplanma alanı', istem: 'Bir görsel oluştur: deprem sonrası toplanma alanında sakin bekleyen bir aile.' + TARZ },
  ],
});
