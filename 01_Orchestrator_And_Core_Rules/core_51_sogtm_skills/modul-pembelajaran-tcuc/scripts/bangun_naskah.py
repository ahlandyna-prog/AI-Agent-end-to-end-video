#!/usr/bin/env python3
"""Bangun naskah modul (.docx dan .md) dari satu file JSON.

Pemakaian:
    python3 bangun_naskah.py naskah.json "Judul Modul"          # hasilkan .docx + .md
    python3 bangun_naskah.py naskah.json "Judul Modul" --md-saja
    python3 bangun_naskah.py naskah.json "Judul Modul" --docx-saja

Skema JSON dijelaskan di references/skema-naskah.md. Tampilan .docx mengikuti
contoh modul docx TCUC (Modul LV3 KB3 M1 Database Management) dan memakai
assets/template-naskah.docx sebagai dasar gaya (font, heading, ukuran halaman).

Bagian topik bersifat opsional: bagian yang tidak diisi tidak ditampilkan, dan
huruf A, B, C, ... dihitung ulang otomatis sesuai bagian yang ada.
"""
from __future__ import annotations

import json
import os
import re
import sys

try:
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Pt, RGBColor
except ImportError:
    Document = None

HERE = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = os.path.join(HERE, "..", "assets", "template-naskah.docx")

NAVY = "1F4E79"
BIRU_MUDA = "EAF3F8"
BARIS_GANJIL = "F7FBFD"
KOTAK = {
    "biru": ("EAF3F8", "1F4E79"),
    "oranye": ("FFF7E6", "B07A1E"),
    "hijau": ("EFF6EF", "2E6B2E"),
}
LEBAR_PENUH = 10512  # dxa, lebar area tulis halaman Letter dengan margin template

KOLOM_ELEMEN = ["Elemen", "Pertanyaan Kunci yang Harus Dijawab", "Contoh Konteks Telco", "Konsekuensi Jika Diabaikan"]
KOLOM_MATRIKS = ["Situasi Lapangan", "Risiko yang Muncul", "Keputusan / Kontrol Operasional", "Bukti yang Dicatat"]

LEVEL_NAMA = {1: "Fundamental", 2: "Developing", 3: "Intermediate", 4: "Advanced", 5: "Mastery"}


# ---------------------------------------------------------------- utilitas docx
def _shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tcPr.append(shd)


def _borders(cell, color, sz=12):
    tcPr = cell._tc.get_or_add_tcPr()
    b = OxmlElement("w:tcBorders")
    for side in ("top", "left", "bottom", "right"):
        e = OxmlElement(f"w:{side}")
        e.set(qn("w:val"), "single")
        e.set(qn("w:sz"), str(sz))
        e.set(qn("w:color"), color)
        b.append(e)
    tcPr.append(b)


def _width(cell, dxa):
    tcPr = cell._tc.get_or_add_tcPr()
    w = OxmlElement("w:tcW")
    w.set(qn("w:type"), "dxa")
    w.set(qn("w:w"), str(dxa))
    tcPr.append(w)


def _vcenter(cell):
    tcPr = cell._tc.get_or_add_tcPr()
    v = OxmlElement("w:vAlign")
    v.set(qn("w:val"), "center")
    tcPr.append(v)


def _grid(table, lebar):
    """Tetapkan lebar kolom di tblGrid (dibaca Word dan LibreOffice)."""
    from docx.shared import Twips
    table.autofit = False
    grid = table._tbl.tblGrid
    for j, gc in enumerate(grid.findall(qn("w:gridCol"))):
        if j < len(lebar):
            gc.set(qn("w:w"), str(lebar[j]))
    for j, col in enumerate(table.columns):
        if j < len(lebar):
            col.width = Twips(lebar[j])


def _cant_split(row):
    trPr = row._tr.get_or_add_trPr()
    e = OxmlElement("w:cantSplit")
    trPr.append(e)


def _repeat_header(row):
    trPr = row._tr.get_or_add_trPr()
    e = OxmlElement("w:tblHeader")
    trPr.append(e)


def _runs(p, teks, size=None, bold=None, color=None, italic_asing=True):
    """Tulis teks dengan dukungan **tebal** dan *miring*."""
    parts = re.split(r"(\*\*[^*]+\*\*|\*[^*]+\*)", teks or "")
    for part in parts:
        if not part:
            continue
        b = bold
        i = False
        if part.startswith("**") and part.endswith("**"):
            part, b = part[2:-2], True
        elif part.startswith("*") and part.endswith("*") and italic_asing:
            part, i = part[1:-1], True
        r = p.add_run(part)
        if b is not None:
            r.bold = b
        if i:
            r.italic = True
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = RGBColor.from_string(color)
    return p


def _para_cell(cell, teks, size=8, bold=False, color=None, first=True, align="left"):
    p = cell.paragraphs[0] if first else cell.add_paragraph()
    pf = p.paragraph_format
    pf.space_after = Pt(0)
    pf.space_before = Pt(0)
    pf.line_spacing = 1.0
    p.alignment = {"left": WD_ALIGN_PARAGRAPH.LEFT, "center": WD_ALIGN_PARAGRAPH.CENTER}[align]
    _runs(p, teks, size=size, bold=bold, color=color)
    return p


class Naskah:
    def __init__(self, data):
        self.d = data
        self.doc = Document(TEMPLATE)
        m = data["meta"]
        self.level = int(m["level"])
        self.level_nama = m.get("level_nama") or LEVEL_NAMA.get(self.level, "")

    # ------------------------------------------------------------ blok dasar
    def h1(self, teks):
        self.doc.add_paragraph(teks, style="Heading 1")

    def h2(self, teks):
        self.doc.add_paragraph(teks, style="Heading 2")

    def para(self, teks, justify=True, lead=None):
        p = self.doc.add_paragraph()
        p.paragraph_format.space_after = Pt(5)
        if justify:
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        if lead:
            _runs(p, lead.rstrip() + " ", bold=True, color=NAVY)
        _runs(p, teks)
        return p

    def bullet(self, teks, cell=None, size=None):
        if cell is not None:
            p = cell.add_paragraph()
        else:
            p = self.doc.add_paragraph()
        pf = p.paragraph_format
        pf.left_indent = Pt(14)
        pf.first_line_indent = Pt(-9)
        pf.space_after = Pt(2)
        _runs(p, "•  " + teks, size=size)
        return p

    def kotak(self, judul, isi=None, poin=None, warna="biru"):
        fill, garis = KOTAK[warna]
        t = self.doc.add_table(rows=1, cols=1)
        t.alignment = 1
        _grid(t, [LEBAR_PENUH])
        c = t.cell(0, 0)
        _width(c, LEBAR_PENUH)
        _shade(c, fill)
        _borders(c, garis)
        p = c.paragraphs[0]
        _runs(p, judul, size=10, bold=True, color=garis)
        for i, par in enumerate([isi] if isinstance(isi, str) else (isi or [])):
            q = c.add_paragraph()
            q.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            q.paragraph_format.space_after = Pt(3)
            _runs(q, par, size=9, bold=False)
        for x in poin or []:
            self.bullet(x, cell=c, size=9)
        self.doc.add_paragraph()

    def tabel(self, header, baris, lebar, kolom_pertama_tebal=False):
        t = self.doc.add_table(rows=1, cols=len(header))
        t.style = "Table Grid"
        t.alignment = 1
        _grid(t, lebar)
        hr = t.rows[0]
        _repeat_header(hr)
        for j, h in enumerate(header):
            c = hr.cells[j]
            _width(c, lebar[j])
            _vcenter(c)
            _shade(c, NAVY)
            _para_cell(c, h, size=8, bold=True, color="FFFFFF")
        for i, b in enumerate(baris):
            row = t.add_row()
            _cant_split(row)
            for j, val in enumerate(b):
                c = row.cells[j]
                _width(c, lebar[j])
                _vcenter(c)
                if kolom_pertama_tebal and j == 0:
                    _shade(c, BIRU_MUDA)
                else:
                    _shade(c, BARIS_GANJIL if i % 2 == 0 else "FFFFFF")
                _para_cell(c, str(val), size=8, bold=(kolom_pertama_tebal and j == 0))
        self.doc.add_paragraph()
        return t

    # ------------------------------------------------------------ bagian modul
    def header_footer(self):
        m = self.d["meta"]
        sec = self.doc.sections[0]
        hp = sec.header.paragraphs[0]
        hp.text = ""
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        _runs(hp, f"{m['kode_kompetensi']} {m['nama_kompetensi']} | Level {self.level_nama} (Level {self.level})", size=7, color="808080")
        fp = sec.footer.paragraphs[0]
        fp.text = ""
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        _runs(fp, f"Modul Pembelajaran | {m['course_judul']}", size=7, color="808080")

    def judul(self):
        m = self.d["meta"]
        for teks, size, bold, color in [
            ("MODUL PEMBELAJARAN", 20, True, NAVY),
            (f"{m['kode_kompetensi']} {m['nama_kompetensi']} | Level: {self.level_nama}", 12, True, NAVY),
            (f"Course {m.get('course_no', '')}: {m['course_judul']}", 12, False, None),
            (f"Modul {m.get('modul_no', 1)}: {m['modul_judul']}", 14, True, None),
        ]:
            p = self.doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            _runs(p, teks, size=size, bold=bold, color=color)
        self.doc.add_paragraph()
        if self.d.get("fokus"):
            self.kotak("Fokus Modul", self.d["fokus"])

    def informasi(self):
        m = self.d["meta"]
        n_topik = len(self.d["topik"])
        n_soal = sum(len(t.get("soal", [])) for t in self.d["topik"])
        baris = [
            ["Kode Kompetensi", f"{m['kode_kompetensi']} - {m['nama_kompetensi']}"],
            ["Level", f"{self.level_nama} (Level {self.level})"],
            ["Course", m["course_judul"]],
            ["Judul Modul", m["modul_judul"]],
        ]
        if m.get("prasyarat"):
            baris.append(["Prasyarat", m["prasyarat"]])
        baris.append(["Jumlah Topik", f"{n_topik} Topik"])
        per = n_soal // n_topik if n_topik else 0
        baris.append(["Jumlah Soal", f"{n_soal} Soal Pre-Test & Post-Test ({per} soal/topik)"])
        if m.get("sasaran_bloom"):
            baris.append(["Sasaran Bloom", m["sasaran_bloom"]])
        if m.get("durasi_menit"):
            baris.append(["Durasi Belajar", f"{m['durasi_menit']} menit"])
        if m.get("definisi_kompetensi"):
            baris.append(["Definisi Kompetensi", m["definisi_kompetensi"]])
        self.h1("Informasi Modul")
        self.tabel(["Elemen", "Keterangan"], baris, [2600, 7912], kolom_pertama_tebal=True)

        if m.get("key_behaviour"):
            self.h1("Key Behavior Terkait")
            for kb in m["key_behaviour"]:
                self.bullet(kb)
            self.doc.add_paragraph()
        self.h1("Enabling Learning Objective (ELO) Modul")
        self.kotak("ELO Modul", self.d["elo"])
        if self.d.get("deskripsi_course"):
            self.h1("Deskripsi Course")
            self.para(self.d["deskripsi_course"])
        self.h1("Peta Topik Modul")
        rows = [[f"Topik {i}", t.get("fokus_pembelajaran", t["judul"]), t.get("situasi_kerja", "-"), t.get("output_peserta", "-")]
                for i, t in enumerate(self.d["topik"], 1)]
        self.tabel(["Topik", "Fokus Pembelajaran", "Situasi Kerja yang Dilatih", "Output Peserta"], rows, [1100, 3000, 3400, 3012])

    def topik(self, i, t):
        self.h1(f"TOPIK {i}")
        self.h1(t["judul"])
        huruf = iter("ABCDEFGHIJ")
        if t.get("konsep"):
            self.h2(f"{next(huruf)}. {t.get('judul_konsep', 'Konsep dan Konteks Penerapan')}")
            for par in t["konsep"]:
                self.para(par)
        for sb in t.get("subbagian", []):
            self.h2(f"{next(huruf)}. {sb['judul']}")
            for par in sb.get("paragraf", []):
                self.para(par)
            for x in sb.get("poin", []):
                self.bullet(x)
        if t.get("pertimbangan"):
            self.h2(f"{next(huruf)}. Pertimbangan Situasional dalam Penerapan")
            for x in t["pertimbangan"]:
                self.para(x["isi"], lead=x["judul"])
        if t.get("elemen_praktik"):
            self.h2(f"{next(huruf)}. Elemen Praktik yang Perlu Diperhatikan")
            self.tabel(t.get("kolom_elemen", KOLOM_ELEMEN), t["elemen_praktik"], [1900, 2900, 2850, 2862])
        if t.get("matriks"):
            self.h2(f"{next(huruf)}. Matriks Situasi Lapangan, Risiko, Kontrol, dan Bukti")
            self.tabel(t.get("kolom_matriks", KOLOM_MATRIKS), t["matriks"], [2500, 2400, 3100, 2512])
        if t.get("batas_praktik"):
            self.h2(f"{next(huruf)}. Batas Praktik, Kewenangan, dan Titik Eskalasi")
            bp = t["batas_praktik"]
            self.kotak(f"Batas Praktik Topik {i}", bp.get("pengantar"), bp.get("poin"), "biru")
        if t.get("studi_kasus"):
            self.h2("Studi Kasus dan Latihan Terapan")
            sk = t["studi_kasus"]
            self.kotak(f"Studi Kasus - Topik {i}", sk.get("narasi"), sk.get("tugas"), "oranye")
        if t.get("langkah_kerja"):
            self.h2("Langkah Kerja / Guidance")
            rows = [[str(n), x["panduan"], x["bukti"]] for n, x in enumerate(t["langkah_kerja"], 1)]
            self.tabel(["No.", "Panduan Penerapan", "Bukti / Output Langkah"], rows, [700, 5900, 3912])
        if t.get("catatan_supervisor"):
            self.kotak("Catatan Supervisor", t["catatan_supervisor"], warna="hijau")

    def penutup(self):
        self.h1("Rangkuman Modul")
        self.kotak("Poin Kunci", None, self.d.get("rangkuman", []))
        self.h1("Referensi")
        rows = [[str(n), r["sitasi"], r.get("jenis", "-"), r.get("relevansi", "-")]
                for n, r in enumerate(self.d.get("referensi", []), 1)]
        self.tabel(["No.", "Sumber", "Jenis", "Relevansi Topik"], rows, [700, 5600, 1700, 2512])

    def soal(self):
        self.h1("Soal Pre-Test & Post-Test")
        if self.d.get("pengantar_soal"):
            self.para(self.d["pengantar_soal"])
        n = 0
        for i, t in enumerate(self.d["topik"], 1):
            self.h2(f"TOPIK {i} - {t['judul']}")
            for s in t.get("soal", []):
                n += 1
                tb = self.doc.add_table(rows=1, cols=3)
                tb.style = "Table Grid"
                _grid(tb, [900, 7912, 1700])
                c0, c1, c2 = tb.rows[0].cells
                _cant_split(tb.rows[0])
                for c, w in ((c0, 900), (c1, 7912), (c2, 1700)):
                    _width(c, w)
                    _vcenter(c)
                _shade(c0, NAVY)
                _para_cell(c0, str(n), size=9, bold=True, color="FFFFFF", align="center")
                _para_cell(c1, s["stem"], size=8)
                for k in "ABCDE":
                    if k in s["opsi"]:
                        _para_cell(c1, f"{k}. {s['opsi'][k]}", size=8, first=False)
                _shade(c2, BIRU_MUDA)
                _para_cell(c2, f"Jawaban: {s['kunci']}", size=8, bold=True, color=NAVY, align="center")
                if s.get("pembahasan"):
                    p = _para_cell(c1, f"Pembahasan: {s['pembahasan']}", size=7, first=False)
                    for r in p.runs:
                        r.italic = True
                sp = self.doc.add_paragraph()
                sp.paragraph_format.space_after = Pt(2)

    def perlu_dilengkapi(self):
        items = self.d.get("perlu_dilengkapi") or []
        if items:
            self.kotak("Perlu Dilengkapi / Diverifikasi Sebelum Diajukan", None, items, "oranye")

    def bangun(self, path):
        self.header_footer()
        self.judul()
        self.informasi()
        for i, t in enumerate(self.d["topik"], 1):
            self.topik(i, t)
        self.penutup()
        self.soal()
        self.perlu_dilengkapi()
        self.doc.save(path)


# ---------------------------------------------------------------- markdown
def _md_tabel(header, rows):
    esc = lambda s: str(s).replace("|", "\\|").replace("\n", " ")
    out = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    out += ["| " + " | ".join(esc(c) for c in r) + " |" for r in rows]
    return "\n".join(out) + "\n"


def bangun_md(d, path):
    m = d["meta"]
    lv = int(m["level"])
    ln = m.get("level_nama") or LEVEL_NAMA.get(lv, "")
    L = []
    w = L.append
    w(f"# Modul {m.get('modul_no', 1)}: {m['modul_judul']}\n")
    w(f"**{m['kode_kompetensi']} {m['nama_kompetensi']}** | Level {ln} (Level {lv}) | Course {m.get('course_no', '')}: {m['course_judul']}\n")
    if d.get("fokus"):
        w(f"> **Fokus Modul.** {d['fokus']}\n")
    w("## Informasi Modul\n")
    info = [["Kode Kompetensi", f"{m['kode_kompetensi']} - {m['nama_kompetensi']}"], ["Level", f"{ln} (Level {lv})"],
            ["Course", m["course_judul"]], ["Judul Modul", m["modul_judul"]]]
    for k, lab in (("prasyarat", "Prasyarat"), ("sasaran_bloom", "Sasaran Bloom"), ("durasi_menit", "Durasi Belajar (menit)"),
                   ("definisi_kompetensi", "Definisi Kompetensi")):
        if m.get(k):
            info.append([lab, m[k]])
    w(_md_tabel(["Elemen", "Keterangan"], info))
    if m.get("key_behaviour"):
        w("## Key Behavior Terkait\n")
        w("\n".join(f"- {kb}" for kb in m["key_behaviour"]) + "\n")
    w("## Enabling Learning Objective (ELO)\n")
    w(f"> {d['elo']}\n")
    if d.get("deskripsi_course"):
        w("## Deskripsi Course\n")
        w(d["deskripsi_course"] + "\n")
    w("## Peta Topik\n")
    w(_md_tabel(["Topik", "Fokus Pembelajaran", "Situasi Kerja yang Dilatih", "Output Peserta"],
                [[f"Topik {i}", t.get("fokus_pembelajaran", t["judul"]), t.get("situasi_kerja", "-"), t.get("output_peserta", "-")]
                 for i, t in enumerate(d["topik"], 1)]))
    for i, t in enumerate(d["topik"], 1):
        w(f"## Topik {i}: {t['judul']}\n")
        huruf = iter("ABCDEFGHIJ")
        if t.get("konsep"):
            w(f"### {next(huruf)}. {t.get('judul_konsep', 'Konsep dan Konteks Penerapan')}\n")
            w("\n\n".join(t["konsep"]) + "\n")
        for sb in t.get("subbagian", []):
            w(f"### {next(huruf)}. {sb['judul']}\n")
            if sb.get("paragraf"):
                w("\n\n".join(sb["paragraf"]) + "\n")
            if sb.get("poin"):
                w("\n".join(f"- {x}" for x in sb["poin"]) + "\n")
        if t.get("pertimbangan"):
            w(f"### {next(huruf)}. Pertimbangan Situasional dalam Penerapan\n")
            w("\n\n".join(f"**{x['judul']}** {x['isi']}" for x in t["pertimbangan"]) + "\n")
        if t.get("elemen_praktik"):
            w(f"### {next(huruf)}. Elemen Praktik yang Perlu Diperhatikan\n")
            w(_md_tabel(t.get("kolom_elemen", KOLOM_ELEMEN), t["elemen_praktik"]))
        if t.get("matriks"):
            w(f"### {next(huruf)}. Matriks Situasi Lapangan, Risiko, Kontrol, dan Bukti\n")
            w(_md_tabel(t.get("kolom_matriks", KOLOM_MATRIKS), t["matriks"]))
        if t.get("batas_praktik"):
            bp = t["batas_praktik"]
            w(f"### {next(huruf)}. Batas Praktik, Kewenangan, dan Titik Eskalasi\n")
            w((bp.get("pengantar") or "") + "\n")
            w("\n".join(f"- {x}" for x in bp.get("poin", [])) + "\n")
        if t.get("studi_kasus"):
            sk = t["studi_kasus"]
            w("### Studi Kasus dan Latihan Terapan\n")
            w(sk.get("narasi", "") + "\n")
            w("\n".join(f"- {x}" for x in sk.get("tugas", [])) + "\n")
        if t.get("langkah_kerja"):
            w("### Langkah Kerja / Guidance\n")
            w(_md_tabel(["No.", "Panduan Penerapan", "Bukti / Output Langkah"],
                        [[n, x["panduan"], x["bukti"]] for n, x in enumerate(t["langkah_kerja"], 1)]))
        if t.get("catatan_supervisor"):
            w(f"> **Catatan Supervisor.** {t['catatan_supervisor']}\n")
    w("## Rangkuman Modul\n")
    w("\n".join(f"- {x}" for x in d.get("rangkuman", [])) + "\n")
    w("## Referensi\n")
    w(_md_tabel(["No.", "Sumber", "Jenis", "Relevansi Topik"],
                [[n, r["sitasi"], r.get("jenis", "-"), r.get("relevansi", "-")] for n, r in enumerate(d.get("referensi", []), 1)]))
    w("## Soal Pre-Test & Post-Test\n")
    if d.get("pengantar_soal"):
        w(d["pengantar_soal"] + "\n")
    n = 0
    for i, t in enumerate(d["topik"], 1):
        w(f"### Topik {i} - {t['judul']}\n")
        for s in t.get("soal", []):
            n += 1
            ops = "\n".join(f"   - {k}. {s['opsi'][k]}" for k in "ABCDE" if k in s["opsi"])
            extra = f"\n   - *Pembahasan: {s['pembahasan']}*" if s.get("pembahasan") else ""
            w(f"{n}. {s['stem']}\n{ops}\n   - **Jawaban: {s['kunci']}**{extra}\n")
    if d.get("perlu_dilengkapi"):
        w("## Perlu Dilengkapi / Diverifikasi\n")
        w("\n".join(f"- {x}" for x in d["perlu_dilengkapi"]) + "\n")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(L))


def main(argv):
    if len(argv) < 3:
        print(__doc__)
        return 1
    data = json.load(open(argv[1], encoding="utf-8"))
    base = argv[2]
    for ext in (".docx", ".md"):
        if base.endswith(ext):
            base = base[: -len(ext)]
    hasil = []
    if "--md-saja" not in argv:
        Naskah(data).bangun(base + ".docx")
        hasil.append(base + ".docx")
    if "--docx-saja" not in argv:
        bangun_md(data, base + ".md")
        hasil.append(base + ".md")
    print("Selesai:", ", ".join(hasil))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
