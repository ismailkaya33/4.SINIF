# Codex iş tarifi D — B16 "eski kopya" uyarısı — ÖĞRETMEN ONAYLADI (2026-12-08)

Yalnız `tools/haftalik-hatirlatma.mjs` değişir. **Başka hiçbir dosyaya dokunma** (portal dalı, `portal/`, JSON'lar, skill'ler dahil).
Bağlam: `IYILESTIRME-LISTESI.md` B16 maddesi (22 Kasım'da geride kalan portal kopyası yüzünden takip kaydı yapılamadı).

İstenen: araç çıktısının **en başına** tek satır uyarı:
- Portal dalı (`hazirlik/kazanim-takibi-20261101`) yerelde varsa ve `origin/` karşılığından geride ise:
  `⚠ Portal dalı kopyası GitHub'dan N değişiklik geride — önce güncelle (git fetch + pull).`
  N = `git rev-list --count <yerel>..origin/<dal>`. Önce `git fetch origin <dal>` dene; ağ yoksa son indirilen kopyayla say ve
  "(çevrimdışı, son indirilen kopyaya göre)" ekle. Yerel dal yoksa uyarı yok.
- Depo sığ kopyaysa (`git rev-parse --is-shallow-repository` = true) ikinci satır: `⚠ Bu klasör sığ kopya (geçmişin bir kısmı yok).`
- Geride değilse ve sığ değilse hiçbir şey yazma.
Git komutu başarısız olursa araç çökmemeli; uyarı atlanır, araç eskisi gibi devam eder. Çıktının geri kalanı aynen kalmalı.
Kendin dene: aracı bir kez çalıştır, ilk satırları rapora yaz. Commit/push yok.
