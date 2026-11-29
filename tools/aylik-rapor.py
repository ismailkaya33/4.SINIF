# -*- coding: utf-8 -*-
"""4/D — Aylık öğrenci portal raporu (kullanım + doğruluk).

Kullanım:
    python -I tools/aylik-rapor.py "AylikRapor/<indirilen>.xlsx" [--ay 2026-11]

Girdi: öğretmenin portal tablosunun "Dosya > İndir > Microsoft Excel (.xlsx)" kopyası.
Çıktı: AylikRapor/<ay>/aylik-rapor.html (yazdırılabilir) ve ogrenci-ozeti.tsv.
AylikRapor/ klasörü .gitignore'dadır; hiçbir çıktı GitHub'a gitmez.

Giriş kodları (Sayfa1'in C sütunu) OKUNMAZ. Tur=TEST olan hesaplar (TEST40 vb.) sayılmaz.
Okunan sayfalar: Sayfa1 (A=No, B=Ad, D=Tur), ETKINLIK_SONUCLARI, ETKINLIK_CEVAPLARI,
ETKINLIK_TAMAMLAMA, DEFTER_TAMAMLAMA. Eksik sayfa varsa atlanır.
"""
import argparse
import datetime as dt
import html
import json
import re
import subprocess
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
PORTAL_DALI = "origin/hazirlik/kazanim-takibi-20261101"
AY_ADLARI = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz",
             "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]


# ---------- .xlsx okuyucu (yalnız Python'un kendi araçları; ek kurulum gerekmez) ----------
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
RID = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def sutun_no(ref):
    n = 0
    for ch in re.match(r"[A-Z]+", ref).group(0):
        n = n * 26 + ord(ch) - 64
    return n - 1


class Kitap:
    """Sayfa adı → satır listesi (her satır hücre değerleri listesi)."""

    def __init__(self, yol):
        self.z = zipfile.ZipFile(yol)
        adlar = self.z.namelist()
        self.paylasilan = []
        if "xl/sharedStrings.xml" in adlar:
            for si in ET.fromstring(self.z.read("xl/sharedStrings.xml")).findall("m:si", NS):
                self.paylasilan.append("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))
        rels = ET.fromstring(self.z.read("xl/_rels/workbook.xml.rels"))
        hedef = {r.get("Id"): r.get("Target") for r in rels}
        self.sayfalar = {}
        for sh in ET.fromstring(self.z.read("xl/workbook.xml")).find("m:sheets", NS):
            t = hedef[sh.get(RID)].lstrip("/")
            self.sayfalar[sh.get("name")] = t if t.startswith("xl/") else "xl/" + t
        self.sheetnames = list(self.sayfalar)

    def satirlar(self, ad):
        kok = ET.fromstring(self.z.read(self.sayfalar[ad]))
        out = []
        for row in kok.iter(f"{{{NS['m']}}}row"):
            hucre = {}
            for c in row.findall("m:c", NS):
                tip, v = c.get("t"), c.find("m:v", NS)
                if tip == "inlineStr":
                    deger = "".join(t.text or "" for t in c.iter(f"{{{NS['m']}}}t"))
                elif v is None:
                    continue
                elif tip == "s":
                    deger = self.paylasilan[int(v.text)]
                elif tip in ("str", "e"):
                    deger = v.text or ""
                elif tip == "b":
                    deger = v.text == "1"
                else:
                    deger = float(v.text) if v.text else None
                hucre[sutun_no(c.get("r"))] = deger
            out.append([hucre.get(i) for i in range(max(hucre) + 1)] if hucre else [])
        return out


# ---------- yardımcılar ----------
def no_duzelt(v):
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).strip()


def tarih(v):
    if isinstance(v, dt.datetime):
        return v
    if isinstance(v, dt.date):
        return dt.datetime(v.year, v.month, v.day)
    if v is None or isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):  # Excel tarih sayısı (1900 sistemi)
        return dt.datetime(1899, 12, 30) + dt.timedelta(days=float(v)) if 20000 < v < 80000 else None
    s = str(v).strip()
    for f in ("%d.%m.%Y %H:%M:%S", "%d.%m.%Y %H:%M", "%d.%m.%Y", "%Y-%m-%dT%H:%M:%S",
              "%Y-%m-%d %H:%M:%S", "%Y-%m-%d", "%d/%m/%Y %H:%M:%S", "%m/%d/%Y %H:%M:%S"):
        try:
            return dt.datetime.strptime(s[:19], f)
        except ValueError:
            pass
    try:
        return dt.datetime.fromisoformat(s.replace("Z", "+00:00")).replace(tzinfo=None)
    except ValueError:
        return None


def sayi(v):
    try:
        return int(float(v))
    except (TypeError, ValueError):
        return 0


def ay_anahtari(d):
    return f"{d.year:04d}-{d.month:02d}"


def onceki_ay(ay):
    y, m = map(int, ay.split("-"))
    return f"{y - 1:04d}-12" if m == 1 else f"{y:04d}-{m - 1:02d}"


def yuzde(d, t):
    return round(100 * d / t) if t else None


def sayfa_satirlari(wb, ad):
    """Başlık adına göre sözlük satırları döndürür."""
    if ad not in wb.sheetnames:
        print(f"  (uyarı) '{ad}' sayfası yok, atlandı.")
        return []
    rows = iter(wb.satirlar(ad))
    try:
        bas = [str(h or "").strip() for h in next(rows)]
    except StopIteration:
        return []
    out = []
    for r in rows:
        if r is None or all(c is None or str(c).strip() == "" for c in r):
            continue
        out.append({bas[i]: r[i] for i in range(min(len(bas), len(r))) if bas[i]})
    return out


def ogrenciler(wb):
    """Sayfa1: A=No, B=Ad, D=Tur. C (giriş kodu) bilerek okunmaz."""
    if "Sayfa1" not in wb.sheetnames:
        sys.exit("Sayfa1 (öğrenci listesi) bulunamadı. Tablonun tamamını .xlsx olarak indirdiğinizden emin olun.")
    sonuc, test = {}, set()
    for i, r in enumerate(wb.satirlar("Sayfa1")):
        if i == 0 or not r:
            continue
        no = no_duzelt(r[0] if len(r) > 0 else None)
        ad = str(r[1]).strip() if len(r) > 1 and r[1] else ""
        tur = str(r[3]).strip().upper() if len(r) > 3 and r[3] else ""
        if not no:
            continue
        if tur == "TEST":
            test.add(no)
            continue
        sonuc[no] = ad
    return sonuc, test


def etkinlik_bilgisi():
    """Takipli etkinlikler (portal dalı) + katalog (main) → kimlik/yol: (ad, ders, tur, soruSayisi)."""
    bilgi = {}
    try:
        ham = subprocess.run(["git", "show", f"{PORTAL_DALI}:portal/etkinlik-kayitlari.json"],
                             cwd=KOK, capture_output=True, check=True).stdout.decode("utf-8")
        for e in json.loads(ham).get("otomatikSonuc", []):
            ad = e.get("ad", e["id"]).split("•")[-1].strip()
            k = {"ad": ad, "ders": ders_adi(e.get("konu", "")), "tur": e.get("tur", "etkinlik"),
                 "soru": e.get("soruSayisi")}
            bilgi[e["id"]] = k
            if e.get("yol"):
                bilgi[e["yol"]] = k
    except Exception as hata:  # portal dalı yoksa yalnız katalog
        print(f"  (uyarı) takip listesi okunamadı ({hata}); etkinlik adları katalogdan alınacak.")
    try:
        kat = json.loads((KOK / "icerik-katalogu.json").read_text(encoding="utf-8"))
        for e in kat.get("icerikler", []):
            bilgi.setdefault(e["yol"], {"ad": e.get("ad", e["yol"]), "ders": ders_adi(e.get("ders", "")),
                                        "tur": "etkinlik", "soru": None})
            if e.get("id"):
                bilgi.setdefault(e["id"], bilgi[e["yol"]])
    except Exception:
        pass
    return bilgi


def ders_adi(s):
    s = (s or "").strip()
    if s.startswith("İnsan Hakları"):
        return "İnsan Hakları"
    if s.startswith("Trafik"):
        return "Trafik"
    return {"Fen Bilimleri": "Fen", "Sosyal Bilgiler": "Sosyal"}.get(s, s or "Diğer")


def tanim(bilgi, kimlik):
    k = bilgi.get(kimlik)
    if k:
        return k
    ders = {"tur": "Türkçe", "mat": "Matematik", "fen": "Fen", "sos": "Sosyal",
            "insan": "İnsan Hakları", "trafik": "Trafik"}.get(str(kimlik).split("-")[0].split("/")[0].lower(), "Diğer")
    return {"ad": str(kimlik), "ders": ders, "tur": "etkinlik", "soru": None}


# ---------- hesap ----------
def hesapla(wb, ay):
    ogr, test = ogrenciler(wb)
    bilgi = etkinlik_bilgisi()
    onceki = onceki_ay(ay)

    s = defaultdict(lambda: {
        "deneme": 0, "etkinlik": set(), "dogru": 0, "toplam": 0, "gun": set(),
        "ders": defaultdict(lambda: [0, 0]), "etk": defaultdict(lambda: [0, 0, 0]),  # etk: dogru,toplam,deneme
        "soru": 0, "soru_dogru": 0, "soru_ilk": 0, "beyan": set(), "defter": set(),
        "onceki_dogru": 0, "onceki_toplam": 0,
    })
    atlanan = 0

    for r in sayfa_satirlari(wb, "ETKINLIK_SONUCLARI"):
        no, z = no_duzelt(r.get("OgrenciNo")), tarih(r.get("KayitZamani"))
        if not no or no in test or z is None:
            atlanan += z is None
            continue
        d, t = sayi(r.get("Dogru")), sayi(r.get("Toplam"))
        if ay_anahtari(z) == onceki:
            s[no]["onceki_dogru"] += d
            s[no]["onceki_toplam"] += t
        if ay_anahtari(z) != ay:
            continue
        e = str(r.get("Etkinlik") or "").strip()
        k = tanim(bilgi, e)
        x = s[no]
        x["deneme"] += 1
        x["etkinlik"].add(e)
        x["dogru"] += d
        x["toplam"] += t
        x["gun"].add(z.date())
        x["ders"][k["ders"]][0] += d
        x["ders"][k["ders"]][1] += t
        x["etk"][e][0] += d
        x["etk"][e][1] += t
        x["etk"][e][2] += 1

    for r in sayfa_satirlari(wb, "ETKINLIK_CEVAPLARI"):
        no, z = no_duzelt(r.get("OgrenciNo")), tarih(r.get("KayitZamani"))
        if not no or no in test or z is None or ay_anahtari(z) != ay:
            continue
        x = s[no]
        x["soru"] += 1
        x["soru_dogru"] += str(r.get("Cozuldu")).strip() in ("1", "1.0", "True", "TRUE")
        x["soru_ilk"] += str(r.get("IlkDenemede")).strip() in ("1", "1.0", "True", "TRUE")
        x["gun"].add(z.date())

    for r in sayfa_satirlari(wb, "ETKINLIK_TAMAMLAMA"):
        no, z = no_duzelt(r.get("OgrenciNo")), tarih(r.get("TamamlamaZamani"))
        if not no or no in test or z is None or ay_anahtari(z) != ay:
            continue
        s[no]["beyan"].add(str(r.get("EtkinlikKimligi") or ""))
        s[no]["gun"].add(z.date())

    for r in sayfa_satirlari(wb, "DEFTER_TAMAMLAMA"):
        no, z = no_duzelt(r.get("OgrenciNo")), tarih(r.get("TamamlamaZamani"))
        if not no or no in test or z is None or ay_anahtari(z) != ay:
            continue
        s[no]["defter"].add(str(r.get("NotKimligi") or ""))
        s[no]["gun"].add(z.date())

    satirlar = []
    for no in sorted(ogr, key=lambda n: (len(n), n)):
        x = s[no] if no in s else None
        if x is None:
            satirlar.append({"no": no, "ad": ogr[no], "bos": True})
            continue
        dy = yuzde(x["dogru"], x["toplam"])
        oy = yuzde(x["onceki_dogru"], x["onceki_toplam"])
        dersler = {d: yuzde(v[0], v[1]) for d, v in x["ders"].items() if v[1]}
        zayif = sorted(((yuzde(v[0], v[1]), tanim(bilgi, e)["ad"]) for e, v in x["etk"].items() if v[1]),
                       key=lambda a: a[0])[:3]
        bos = not (x["deneme"] or x["soru"] or x["beyan"] or x["defter"])
        satirlar.append({
            "no": no, "ad": ogr[no], "bos": bos, "gun": len(x["gun"]), "deneme": x["deneme"],
            "etkinlik": len(x["etkinlik"]), "dogruluk": dy, "onceki": oy,
            "fark": (dy - oy) if dy is not None and oy is not None else None,
            "soru": x["soru"], "ilk": yuzde(x["soru_ilk"], x["soru"]), "beyan": len(x["beyan"]),
            "defter": len(x["defter"]), "dersler": dersler, "zayif": [z for z in zayif if z[0] < 70],
        })
    return satirlar, atlanan


# ---------- çıktı ----------
def renk(p):
    if p is None:
        return ""
    return "iyi" if p >= 85 else "orta" if p >= 70 else "dusuk" if p >= 50 else "kotu"


def p_hucre(p):
    return f'<td class="{renk(p)}">{"–" if p is None else f"%{p}"}</td>'


def html_yaz(satirlar, ay, yol):
    y, m = map(int, ay.split("-"))
    baslik = f"{AY_ADLARI[m]} {y} — Portal Kullanım ve Doğruluk Raporu"
    kullanan = [r for r in satirlar if not r["bos"]]
    olcu = [r for r in kullanan if r["dogruluk"] is not None]
    ort = round(sum(r["dogruluk"] for r in olcu) / len(olcu)) if olcu else None
    dersler = sorted({d for r in kullanan for d in r.get("dersler", {})})
    ders_ort = {}
    for d in dersler:
        v = [r["dersler"][d] for r in kullanan if d in r["dersler"]]
        ders_ort[d] = round(sum(v) / len(v)) if v else None

    e = html.escape
    p = [f"""<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>{e(baslik)}</title>
<style>
body{{font-family:Segoe UI,Arial,sans-serif;margin:24px;color:#1f2933;font-size:13px}}
h1{{font-size:20px;margin:0 0 4px}} h2{{font-size:16px;margin:26px 0 8px}}
.alt{{color:#667;margin-bottom:16px}}
.kutular{{display:flex;gap:12px;flex-wrap:wrap}} .kutu{{border:1px solid #d5dbe3;border-radius:8px;padding:10px 14px;min-width:130px}}
.kutu b{{display:block;font-size:22px}}
table{{border-collapse:collapse;width:100%}} th,td{{border:1px solid #d5dbe3;padding:4px 6px;text-align:center}}
th{{background:#eef2f7}} td.ad{{text-align:left;white-space:nowrap}}
.iyi{{background:#dcf5e3}} .orta{{background:#fff4cc}} .dusuk{{background:#ffe0c2}} .kotu{{background:#ffd0d0}}
.bos td{{color:#999}} .kart{{border:1px solid #d5dbe3;border-radius:8px;padding:10px 14px;margin:10px 0;break-inside:avoid}}
.kart h3{{margin:0 0 6px;font-size:14px}} .not{{color:#667;font-size:12px}}
@media print{{body{{margin:10mm}} .sayfa{{break-before:page}}}}
</style></head><body>
<h1>{e(baslik)}</h1><div class="alt">4/D · Yalnız öğretmen içindir, paylaşılmaz. Hazırlanma: {dt.date.today():%d.%m.%Y}</div>
<div class="kutular">
<div class="kutu">Portalı kullanan<b>{len(kullanan)} / {len(satirlar)}</b></div>
<div class="kutu">Sınıf doğruluk ort.<b>{"–" if ort is None else f"%{ort}"}</b></div>
<div class="kutu">Bitirilen etkinlik<b>{sum(r.get("deneme", 0) for r in kullanan)}</b></div>
<div class="kutu">Kaydedilen soru<b>{sum(r.get("soru", 0) for r in kullanan)}</b></div>
<div class="kutu">Defter işareti<b>{sum(r.get("defter", 0) for r in kullanan)}</b></div>
</div>"""]
    if ders_ort:
        p.append("<h2>Ders bazında sınıf ortalaması</h2><table><tr>" +
                 "".join(f"<th>{e(d)}</th>" for d in dersler) + "</tr><tr>" +
                 "".join(p_hucre(ders_ort[d]) for d in dersler) + "</tr></table>")

    p.append("""<h2>Öğrenci özeti</h2><table><tr><th>No</th><th>Ad</th><th>Aktif gün</th><th>Bitirilen<br>etkinlik</th>
<th>Farklı<br>etkinlik</th><th>Doğruluk</th><th>Geçen aya<br>göre</th><th>Kaydedilen<br>soru</th><th>İlk denemede<br>doğru</th>
<th>"Bitirdim"</th><th>Defter</th></tr>""")
    for r in satirlar:
        if r["bos"]:
            p.append(f'<tr class="bos"><td>{e(r["no"])}</td><td class="ad">{e(r["ad"])}</td>'
                     '<td colspan="9">Bu ay portalda kayıt yok</td></tr>')
            continue
        f = r["fark"]
        fark = "–" if f is None else ("▲ " if f > 0 else "▼ " if f < 0 else "= ") + f"{abs(f)}"
        p.append(f'<tr><td>{e(r["no"])}</td><td class="ad">{e(r["ad"])}</td><td>{r["gun"]}</td><td>{r["deneme"]}</td>'
                 f'<td>{r["etkinlik"]}</td>{p_hucre(r["dogruluk"])}<td>{fark}</td><td>{r["soru"]}</td>'
                 f'{p_hucre(r["ilk"])}<td>{r["beyan"]}</td><td>{r["defter"]}</td></tr>')
    p.append("</table>")

    p.append('<h2 class="sayfa">Öğrenci kartları</h2>')
    for r in satirlar:
        if r["bos"]:
            continue
        ders = " · ".join(f"{e(d)} {'–' if v is None else f'%{v}'}" for d, v in sorted(r["dersler"].items())) or "Takipli etkinlik sonucu yok"
        zayif = "; ".join(f"{e(a)} (%{v})" for v, a in r["zayif"]) or "Yok"
        p.append(f'<div class="kart"><h3>{e(r["no"])} · {e(r["ad"])}</h3>'
                 f'<div>Dersler: {ders}</div><div>Tekrar gereken (%70 altı): {zayif}</div>'
                 f'<div class="not">{r["gun"]} gün portalda · {r["deneme"]} etkinlik bitirdi · '
                 f'{r["defter"]} defter notu işaretledi</div></div>')

    p.append("""<p class="not">Doğruluk = ay içinde bitirilen takipli etkinliklerdeki toplam doğru ÷ toplam soru
(tekrar oynananlar da sayılır). Sonuç kodu olmayan eski etkinlikler yalnız "Bitirdim" sütununda görünür.
Aktif gün = portalda sonuç, cevap ya da işaret bırakılan farklı gün sayısı (giriş kayıtları 7 gün sonra silindiği için
giriş sayısı ölçülemez). Renkler: yeşil ≥85, sarı 70–84, turuncu 50–69, kırmızı &lt;50.</p></body></html>""")
    yol.write_text("\n".join(p), encoding="utf-8")


def tsv_yaz(satirlar, yol):
    bas = ["No", "Ad", "AktifGun", "BitirilenEtkinlik", "FarkliEtkinlik", "Dogruluk%", "GecenAyFark",
           "KaydedilenSoru", "IlkDenemeDogru%", "Bitirdim", "Defter"]
    out = ["\t".join(bas)]
    for r in satirlar:
        if r["bos"]:
            out.append("\t".join([r["no"], r["ad"]] + ["0"] * 2 + ["0", "", "", "0", "", "0", "0"]))
            continue
        v = [r["no"], r["ad"], r["gun"], r["deneme"], r["etkinlik"], r["dogruluk"], r["fark"],
             r["soru"], r["ilk"], r["beyan"], r["defter"]]
        out.append("\t".join("" if x is None else str(x) for x in v))
    yol.write_text("\n".join(out) + "\n", encoding="utf-8-sig")


def main():
    ap = argparse.ArgumentParser(description="4/D aylık portal raporu")
    ap.add_argument("xlsx", help="Portal tablosunun indirilmiş .xlsx kopyası")
    ap.add_argument("--ay", help="YYYY-AA (varsayılan: içinde bulunulan ay)")
    a = ap.parse_args()
    ay = a.ay or ay_anahtari(dt.datetime.now())
    xlsx = Path(a.xlsx)
    if not xlsx.exists():
        sys.exit(f"Dosya bulunamadı: {xlsx}")
    print(f"Okunuyor: {xlsx.name}  (ay: {ay})")
    wb = Kitap(xlsx)
    satirlar, atlanan = hesapla(wb, ay)
    klasor = KOK / "AylikRapor" / ay
    klasor.mkdir(parents=True, exist_ok=True)
    html_yaz(satirlar, ay, klasor / "aylik-rapor.html")
    tsv_yaz(satirlar, klasor / "ogrenci-ozeti.tsv")
    kullanan = sum(not r["bos"] for r in satirlar)
    print(f"Öğrenci: {len(satirlar)} · bu ay kullanan: {kullanan}")
    if atlanan:
        print(f"  (uyarı) tarihi okunamayan {atlanan} sonuç satırı atlandı.")
    print(f"Rapor: {klasor / 'aylik-rapor.html'}")
    print("Hatırlatma: indirilen .xlsx giriş kodlarını da içerir; rapor çıktıktan sonra silin.")


if __name__ == "__main__":
    main()
