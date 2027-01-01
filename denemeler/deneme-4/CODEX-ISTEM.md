# Deneme-4 (yenilenmiş, 2027-01-01) — Codex istemi

Dört ders için aynı istem kullanılır; `<DERS>` ve `<ARALIK>` değişir: turkce 1–20, matematik 21–40, sosyal 41–60, fen 61–80.
Ölçüler ve kapsam yalnız `BRIF.md`'dedir; istemde tekrar edilmez.

```
denemeler/deneme-4/BRIF.md dosyasını baştan sona oku. Sonra harita/<DERS>-harita.md (MEB çalışma kitabından çıkarılan
konular ve uygun sorular), denemeler/deneme-3/sorular-<DERS>.js (soru tekrarı olmasın) ve
Baski/ornekler/deneme-3-gorsel-ornekleri.html (çizim üslubu) dosyalarına bak.

Görev: denemeler/deneme-4/sorular-<DERS>.js dosyasını yaz — <ARALIK> arası 20 soru, window.DENEME4_SORULAR.<DERS>.
Brifteki zorluk dağılımına (8 kolay, 9 orta, 3 zor), kelime sınırına, kapsama ve resim listesine birebir uy.
Harita kitabın cevabını "uyuşmazlık" diye işaretlemişse o maddeyi kullanma. Kitaptaki cümleleri aynen yazma.
Her sorunun cevabını şıklara bakmadan yeniden çöz, `dogru` ile karşılaştır. Brifin 6. bölümündeki kontrolleri yap.
Bitirince `node --check denemeler/deneme-4/sorular-<DERS>.js` çalıştır. Başka dosya oluşturma ya da değiştirme.
Son mesajında her soru için tek satır yaz: no | zorluk | doğru harf | konu | haritadaki kaynak sayfa (yoksa "yeni").
```

Haritalar yalnız bu bilgisayarda: `meb-kaynak-kitap/cikarilan/` (kitaplar telifli, depoya girmez).
