#!/usr/bin/env python3
"""Bangun modul pembelajaran (.pptx) dari data JSON.

    python3 scripts/bangun_modul.py data-modul.json "Nama Modul.pptx"
    python3 scripts/bangun_modul.py --skema        # cetak skema JSON
    python3 scripts/bangun_modul.py --tata-letak   # daftar tata letak & ikon

Template aset (`assets/template-modul.pptx`) berisi satu slide prototipe per
peran, ditandai `#PROTO:<nama>` di notes, dengan tiap kotak isian diberi nama
`TCU:<peran>`. Script hanya mengganti teks dan menggambar blok infografis, jadi
kop, font, warna, dan tata letak selalu persis modul acuan.

Urutan slide, nomor halaman, breadcrumb, penomoran quiz, dan rentang Section
pada Teaching Notes dihitung otomatis.
"""
from __future__ import annotations

import copy
import json
import os
import re
import sys

from pptx import Presentation
from pptx.oxml.ns import qn
from pptx.util import Cm, Emu, Pt

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tata_letak as TL  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = os.path.join(HERE, "..", "assets", "template-modul.pptx")

SKEMA = """
{
  "judul_modul": "Judul generik yang mencerminkan kompetensi",
  "last_update": "2 September 2026",
  "level": "Fundamental | Intermediate | Expert",
  "detail_modul": {
    "pathway": "", "sub_pathway": "", "competency": "", "key_element": "",
    "developer": ["Nama (Institusi)"], "version": "1.1.1",
    "approval": ["Manager ...", "Senior Manager ..."]
  },
  "lesson": {
    "deskripsi_modul": "Lugas dan ringkas, tanpa kalimat 'dalam modul ini akan dibahas...'",
    "elo": "Satu kalimat, satu tujuan, kata kerja sesuai level",
    "keywords": ["min 5", "maks 2 kata"],
    "durasi_menit": 90
  },
  "topik": [{
    "judul": "Judul Topik",
    "ringkasan": "Satu-dua kalimat untuk slide navigasi",
    "durasi_menit": 30,
    "slides": [{
      "judul_slide": "Judul Slide *Istilah Asing*",
      "verbatim": "Paragraf 40-80 kata: kalimat penghubung dari slide sebelumnya lalu inti slide ini, dengan **frasa kunci ditebalkan**.",
      "layout": "ikon-kartu | nomor-chip | daftar-badge | panel-daftar | timeline | proses | banding | blok | sorotan | teks | gambar",
      "item": [{"judul": "Label", "teks": "Penjelasan 10-25 kata", "ikon": "nama-ikon"}],
      "isi": [{"teks": "hanya untuk layout 'teks'", "level": 0}],
      "gambar": "hanya untuk layout 'gambar'",
      "sumber": "Penulis Tahun",
      "catatan": "Naskah narasi / teaching note slide ini"
    }],
    "exercise": {"situasi": "...", "pertanyaan": "...", "ekspektasi": "...", "panduan": ["..."]}
  }],
  "summary": ["2 poin per topik"],
  "quiz": {"pg": [{"soal": "", "opsi": ["a","b","c","d"], "kunci": 0}],
           "esai": [{"soal": "", "jawaban": ""}]},
  "references": ["Harvard style, min 2"],
  "key_behavior": {"kode": "", "definisi": ""}
}
"""

# ------------------------------------------------------------------ util pptx


def _clone_slide(prs, src):
    from pptx.opc.constants import RELATIONSHIP_TARGET_MODE as RTM
    from pptx.opc.package import _Relationship

    dest = prs.slides.add_slide(src.slide_layout)
    for shp in list(dest.shapes):
        shp._element.getparent().remove(shp._element)
    drels = dest.part.rels
    saved = list(drels._rels.items())
    drels._rels.clear()
    for rId, rel in src.part.rels.items():
        drels._rels[rId] = _Relationship(
            drels._base_uri, rId, rel.reltype,
            RTM.EXTERNAL if rel.is_external else RTM.INTERNAL,
            rel.target_ref if rel.is_external else rel.target_part)
    for rId, rel in saved:
        if rId in drels._rels:
            if rel.is_external or drels._rels[rId].is_external:
                continue
            if drels._rels[rId].target_part is rel.target_part:
                continue
            n = drels._next_rId
            drels._rels[n] = _Relationship(drels._base_uri, n, rel.reltype,
                                           RTM.INTERNAL, rel.target_part)
        else:
            drels._rels[rId] = rel
    for shp in src.shapes:
        dest.shapes._spTree.append(copy.deepcopy(shp._element))
    if src.has_notes_slide:
        dest.notes_slide.notes_text_frame.text = ""
    return dest


def _delete_slide(prs, slide):
    rId = None
    for _rId, rel in prs.part.rels.items():
        if not rel.is_external and rel.target_part is slide.part:
            rId = _rId
            break
    RID = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
    for sldId in list(prs.slides._sldIdLst):
        if sldId.get(RID) == rId:
            prs.slides._sldIdLst.remove(sldId)
    prs.part.rels.pop(rId)


def _semua(kumpulan):
    """Telusuri bentuk termasuk yang berada di dalam grup."""
    for sh in kumpulan:
        yield sh
        if sh.shape_type == 6:
            for c in _semua(sh.shapes):
                yield c


def _shapes(slide, role):
    return [sh for sh in _semua(slide.shapes) if sh.name == "TCU:" + role]


def _first(slide, role):
    s = _shapes(slide, role)
    return s[0] if s else None


# ------------------------------------------------------------ pengisian teks

_MARKUP = re.compile(r"(\*\*.+?\*\*|\*.+?\*)")


def _pecah(text):
    out = []
    for part in _MARKUP.split(text):
        if not part:
            continue
        if part.startswith("**") and part.endswith("**") and len(part) > 4:
            out.append((part[2:-2], True, None))
        elif part.startswith("*") and part.endswith("*") and len(part) > 2:
            out.append((part[1:-1], None, True))
        else:
            out.append((part, None, None))
    return out


def _para_styles(tf):
    per_level, per_indeks = {}, []
    for p in tf.paragraphs:
        el = copy.deepcopy(p._p)
        per_indeks.append(el)
        if p.level not in per_level and p.runs:
            per_level[p.level] = el
    if not per_level and per_indeks:
        per_level[0] = per_indeks[0]
    return per_level, per_indeks


def _sisakan_satu_run(p_el):
    runs = p_el.findall(qn("a:r"))
    for r in runs[1:]:
        p_el.remove(r)
    for tag in ("a:br", "a:fld"):
        for e in p_el.findall(qn(tag)):
            p_el.remove(e)
    return p_el.find(qn("a:r"))


def set_lines(tf, items, peta=None, italic=None, tanpa_bullet=False,
               bold=None):
    if items is None:
        return
    if isinstance(items, str):
        items = [items]
    norm = []
    for it in items:
        if isinstance(it, str):
            norm.append({"teks": it, "level": 0, "bold": None})
        else:
            norm.append({"teks": it.get("teks", ""),
                         "level": int(it.get("level", 0) or 0),
                         "bold": it.get("bold")})
    per_level, per_indeks = _para_styles(tf)
    if not per_indeks:
        return
    body = tf._txBody
    for p in body.findall(qn("a:p")):
        body.remove(p)
    for it in norm:
        lv = it["level"]
        proto = None
        if peta and lv in peta and peta[lv] < len(per_indeks):
            proto = per_indeks[peta[lv]]
        if proto is None:
            proto = per_level.get(lv)
        if proto is None:
            proto = per_level.get(0)
        if proto is None:
            proto = per_indeks[0]
        p_el = copy.deepcopy(proto)
        r_el = _sisakan_satu_run(p_el)
        if r_el is None:
            continue
        pPr = p_el.find(qn("a:pPr"))
        if pPr is None:
            pPr = p_el.makeelement(qn("a:pPr"), {})
            p_el.insert(0, pPr)
        if tanpa_bullet:
            for tag in ("a:buChar", "a:buAutoNum", "a:buNone", "a:buFont"):
                for e in pPr.findall(qn(tag)):
                    pPr.remove(e)
            pPr.append(pPr.makeelement(qn("a:buNone"), {}))
        if not peta:
            if lv:
                pPr.set("marL", str(int(Cm(1.1 * lv))))
                pPr.set("indent", "0")
            else:
                pPr.attrib.pop("marL", None)
                pPr.attrib.pop("indent", None)
        base = copy.deepcopy(r_el)
        p_el.remove(r_el)
        for teks, bold_run, ital in _pecah(it["teks"]):
            nr = copy.deepcopy(base)
            rPr = nr.find(qn("a:rPr"))
            if rPr is None:
                rPr = nr.makeelement(qn("a:rPr"), {"lang": "id-ID"})
                nr.insert(0, rPr)
            b = it["bold"] if it["bold"] is not None else bold
            if bold_run is not None:
                b = bold_run
            if b is not None:
                rPr.set("b", "1" if b else "0")
            if ital:
                rPr.set("i", "1")
            elif italic is False:
                rPr.set("i", "0")
            t = nr.find(qn("a:t"))
            if t is None:
                t = nr.makeelement(qn("a:t"), {})
                nr.append(t)
            t.text = teks
            p_el.append(nr)
        body.append(p_el)


def set_role(slide, role, items, peta=None, italic=None, tanpa_bullet=False,
             bold=None):
    for sh in _shapes(slide, role):
        if sh.has_text_frame:
            set_lines(sh.text_frame, items, peta, italic,
                      tanpa_bullet=tanpa_bullet, bold=bold)


def set_cell(cell, items):
    set_lines(cell.text_frame, items)


def _clone_last_row(table, times):
    tbl = table._tbl
    proto = tbl.findall(qn("a:tr"))[-1]
    for _ in range(times):
        proto.addnext(copy.deepcopy(proto))


def _hapus_baris(table, mulai):
    tbl = table._tbl
    for tr in tbl.findall(qn("a:tr"))[mulai:]:
        tbl.remove(tr)


# ------------------------------------------------------ ukur & pas-kan teks

def paskan(shape, ukuran_awal, minimum=10, spasi=TL.SPASI):
    """Kecilkan huruf sampai teks diperkirakan muat di dalam kotaknya."""
    tf = shape.text_frame
    teks = tf.text
    if not teks.strip():
        return
    sz = TL.muat(teks, Emu(shape.width).cm, Emu(shape.height).cm,
                 ukuran_awal, minimum, spasi)
    for p in tf.paragraphs:
        for r in p.runs:
            r.font.size = Pt(sz)
    return sz


# ------------------------------------------------------------------ pembangun


class Pembangun:
    def __init__(self, data):
        self.d = data
        self.prs = Presentation(TEMPLATE)
        self.proto = {}
        for s in list(self.prs.slides):
            note = s.notes_slide.notes_text_frame.text.strip() if s.has_notes_slide else ""
            if note.startswith("#PROTO:"):
                self.proto[note[len("#PROTO:"):].strip()] = s
        self.asal = list(self.prs.slides)
        self.hasil = []
        self.catatan_lengkapi = []

    def add(self, proto, footer=None):
        if proto not in self.proto:
            raise SystemExit("Prototipe '%s' tidak ada di template." % proto)
        s = _clone_slide(self.prs, self.proto[proto])
        self.hasil.append([s, footer])
        return s

    # ------------------------------------------------------------- slide isi
    def _slide_isi(self, sl, bc):
        s = self.add("isi", bc)
        set_role(s, "judul-slide", sl.get("judul_slide", ""))
        set_role(s, "verbatim", sl.get("verbatim", ""), italic=False)

        jd = _first(s, "judul-slide")
        if jd is not None:
            paskan(jd, 40, 24)
        vb = _first(s, "verbatim")
        if vb is not None:
            paskan(vb, 20, 13)

        lay = sl.get("layout", "teks")
        if lay == "gambar" and sl.get("gambar"):
            self._gambar(s, sl["gambar"])
        elif lay == "teks":
            self._teks_polos(s, sl.get("isi") or [])
        else:
            TL.gambar(s, lay, sl.get("item") or [])

        if sl.get("sumber"):
            self._sumber(s, sl["sumber"])
        catatan = sl.get("catatan") or ""
        if sl.get("perlu_dilengkapi"):
            catatan = (catatan + "\n[PERLU DILENGKAPI] " +
                       sl["perlu_dilengkapi"]).strip()
            self.catatan_lengkapi.append("%s: %s" % (sl.get("judul_slide", "?"),
                                                     sl["perlu_dilengkapi"]))
        if catatan:
            s.notes_slide.notes_text_frame.text = catatan
        return s

    def _teks_polos(self, s, isi):
        from pptx.enum.text import PP_ALIGN
        kotak = TL.kotak(s, TL.KIRI + 1.2, TL.ATAS, TL.LEBAR - 2.4, TL.TINGGI)
        tf = kotak.text_frame
        tf.word_wrap = True
        from pptx.enum.text import MSO_ANCHOR
        tf.vertical_anchor = MSO_ANCHOR.TOP
        panjang = sum(len(i.get("teks", i) if isinstance(i, dict) else i) for i in isi)
        sz = 20 if panjang < 400 else (17 if panjang < 800 else 14)
        for i, it in enumerate(isi):
            teks = it.get("teks", "") if isinstance(it, dict) else it
            lv = int(it.get("level", 0)) if isinstance(it, dict) else 0
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.alignment = PP_ALIGN.JUSTIFY
            p.line_spacing = 1.25
            p.space_after = Pt(8)
            if lv:
                p.level = min(lv, 4)
            TL._runs(p, teks, sz - 2 * min(lv, 2), "404040", False)

    def _gambar(self, s, path):
        from PIL import Image
        with Image.open(path) as im:
            w, h = im.size
        maks_w, maks_h = TL.LEBAR - 6, TL.TINGGI - 0.6
        skala = min(maks_w / (w / 96 * 2.54), maks_h / (h / 96 * 2.54))
        wc, hc = (w / 96 * 2.54) * skala, (h / 96 * 2.54) * skala
        s.shapes.add_picture(path, Cm(TL.KIRI + (TL.LEBAR - wc) / 2),
                             Cm(TL.ATAS + (TL.TINGGI - hc) / 2), Cm(wc), Cm(hc))

    def _sumber(self, s, teks):
        from pptx.enum.text import PP_ALIGN
        k = TL.kotak(s, 25.5, 25.9, 16.8, 0.9)
        p = k.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.RIGHT
        TL._runs(p, "Source: %s" % teks, 12, TL.ABU, False)

    # ---------------------------------------------------------------- utama
    def bangun(self):
        d = self.d
        judul = d["judul_modul"]
        topik = d.get("topik", [])
        n = len(topik)
        if not 1 <= n <= 3:
            raise SystemExit("Modul harus 1-3 topik (sekarang %d)." % n)
        ls = d.get("lesson", {})

        s = self.add("cover")
        set_role(s, "judul-modul", judul)
        set_role(s, "last-update", "Last Update: %s" % d.get("last_update", ""))

        s = self.add("detail-modul", judul)
        set_role(s, "judul-modul", judul)
        dm = d.get("detail_modul", {})
        t = _first(s, "tabel-detail").table
        nilai = [dm.get("pathway"), dm.get("sub_pathway"), dm.get("competency"),
                 d.get("level"), dm.get("developer"), dm.get("version"),
                 dm.get("approval")]
        if dm.get("key_element"):
            nilai.insert(3, dm.get("key_element"))
            if len(t.rows) < len(nilai):
                _clone_last_row(t, len(nilai) - len(t.rows))
        for i, v in enumerate(nilai):
            if v and i < len(t.rows):
                set_cell(t.cell(i, 1), v)

        s = self.add("lesson", judul)
        t = _first(s, "tabel-lesson").table
        for i, v in enumerate([judul, ls.get("deskripsi_modul"), ls.get("elo"),
                               [tp["judul"] for tp in topik], ls.get("keywords"),
                               "%s menit" % ls.get("durasi_menit", "")]):
            if v:
                set_cell(t.cell(i, 1), v)

        for i, tp in enumerate(topik, 1):
            bc = "%s > %s" % (judul, tp["judul"])
            if n > 1:
                nav = self.add("navigasi", judul)
                for j in range(1, 4):
                    if j <= n:
                        set_role(nav, "judul-topik-%d" % j, topik[j - 1]["judul"])
                        set_role(nav, "ringkas-topik-%d" % j,
                                 topik[j - 1].get("ringkasan", ""))
                    else:
                        for sh in (_shapes(nav, "judul-topik-%d" % j) +
                                   _shapes(nav, "ringkas-topik-%d" % j)):
                            sh._element.getparent().remove(sh._element)
                self._atur_navigasi(nav, n, i)

            dv = self.add("topik-divider", bc)
            set_role(dv, "judul-divider", "Topik %d – \n%s" % (i, tp["judul"]))

            awal = len(self.hasil) + 1
            for sl in tp.get("slides", []):
                self._slide_isi(sl, bc)
            tp["_rentang"] = (awal, len(self.hasil))

            ex = tp.get("exercise")
            if ex:
                xs = self.add("exercise", bc)
                self._isi_exercise(xs, ex, i)
                tp["_hal_exercise"] = len(self.hasil)

        s = self.add("summary", "%s > Summary" % judul)
        set_role(s, "isi", [{"teks": x, "level": 0} for x in d.get("summary", [])],
                 italic=False, bold=False)
        k = _first(s, "isi")
        if k is not None:
            paskan(k, 24, 14, spasi=1.7)
        hal_summary = len(self.hasil)

        refs = d.get("references", [])
        potongan_ref = [refs[i:i + 8] for i in range(0, len(refs), 8)] or [[]]
        for k, chunk in enumerate(potongan_ref, 1):
            s = self.add("references", "%s > References" % judul)
            judul_ref = "References" if len(potongan_ref) == 1 else \
                "References (%d/%d)" % (k, len(potongan_ref))
            set_role(s, "judul-slide", judul_ref)
            set_role(s, "isi", [{"teks": x, "level": 0} for x in chunk],
                     italic=False, bold=False)
            k = _first(s, "isi")
            if k is not None:
                paskan(k, 20, 12, spasi=1.7)
        hal_ref = len(self.hasil)

        self.add("terima-kasih")

        quiz = d.get("quiz", {}) or {}
        pg = quiz.get("pg") or []
        esai = quiz.get("esai") or []
        bc = "%s > Pre & Post Quiz" % judul
        halaman = ([("pg", pg[i:i + 2]) for i in range(0, len(pg), 2)] +
                   [("esai", esai[i:i + 2]) for i in range(0, len(esai), 2)])
        if halaman:
            s = self.add("quiz-divider", bc)
            set_role(s, "judul-modul", judul)
            set_role(s, "level-modul", (d.get("level") or "").upper())
            no = 1
            for k, (jenis, kelompok) in enumerate(halaman, 1):
                s = self.add("quiz", bc)
                set_role(s, "judul-slide", "Pre & Post Quiz (%d/%d)" % (k, len(halaman)))
                set_role(s, "instruksi",
                         "A. Pilihlah jawaban yang benar!" if jenis == "pg" else
                         "B. Jawablah pertanyaan-pertanyaan di bawah ini dengan benar!")
                baris = []
                for q in kelompok:
                    baris.append({"teks": "%d. %s" % (no, q.get("soal", "")), "level": 0})
                    if jenis == "pg":
                        for idx, op in enumerate(q.get("opsi", [])):
                            baris.append({"teks": "%s. %s" % ("ABCD"[idx] if idx < 4 else "?", op),
                                          "level": 1, "bold": idx == q.get("kunci", 0)})
                    else:
                        baris.append({"teks": "**Jawaban:** %s" % q.get("jawaban", ""),
                                      "level": 1})
                    baris.append({"teks": "", "level": 0})
                    no += 1
                set_role(s, "isi", baris, italic=False, tanpa_bullet=True)
                kotak_isi = _first(s, "isi")
                if kotak_isi is not None:
                    paskan(kotak_isi, 22, 12, spasi=1.5)

        bc = "%s > Teaching Notes" % judul
        s = self.add("tn-divider", bc)
        set_role(s, "judul-modul", judul)
        set_role(s, "level-modul", (d.get("level") or "").upper())

        s = self.add("teaching-notes-ringkas", bc)
        t = _first(s, "tabel-tn-ringkas").table
        set_cell(t.cell(2, 0), ls.get("elo", ""))
        set_cell(t.cell(4, 0), ls.get("deskripsi_modul", ""))
        tn = [s]

        baris_tn = []
        for i, tp in enumerate(topik, 1):
            a, b = tp["_rentang"]
            for hal in range(a, b + 1):
                sl = tp["slides"][hal - a]
                baris_tn.append((
                    "%d\n(Durasi Waktu Ajar: %d Menit)" % (
                        hal, max(2, round(tp.get("durasi_menit", 20) /
                                          max(1, len(tp.get("slides", [1])))))),
                    "Topik %d: %s\n%s" % (i, tp["judul"], sl.get("judul_slide", "")),
                    "Menjelaskan dan membuka kesempatan berdiskusi terkait %s."
                    % sl.get("judul_slide", "materi ini")))
            if tp.get("_hal_exercise"):
                baris_tn.append((
                    "%d\n(Durasi Waktu Ajar: 10 Menit)" % tp["_hal_exercise"],
                    "Exercise Topik %d\nDiskusi" % i,
                    "Memberikan contoh dan menginstruksikan peserta melakukan "
                    "*exercise*. Hasilnya dinilai bersama sebagai *feedback*."))
        baris_tn.append(("%d\n(Durasi Waktu Ajar: 5 Menit)" % hal_summary, "Summary",
                         "Melakukan penutupan dengan memberikan kesimpulan materi."))
        baris_tn.append(("%d\n(Durasi Waktu Ajar: 5 Menit)" % hal_ref, "References",
                         "Melakukan penutupan dengan menyampaikan referensi materi."))

        PER = 5
        potongan = [baris_tn[i:i + PER] for i in range(0, len(baris_tn), PER)]
        for chunk in potongan:
            s = self.add("teaching-notes-tabel", bc)
            t = _first(s, "tabel-tn").table
            data_rows = len(t.rows) - 2
            if len(chunk) > data_rows:
                _clone_last_row(t, len(chunk) - data_rows)
            elif len(chunk) < data_rows:
                _hapus_baris(t, 2 + len(chunk))
            for r, b in enumerate(chunk):
                for c in range(3):
                    set_cell(t.cell(r + 2, c), b[c].split("\n"))
            tn.append(s)
        for k, s in enumerate(tn, 1):
            set_role(s, "judul-slide", "TEACHING NOTES (%d/%d)" % (k, len(tn)))

        self.add("terima-kasih")

        for i, (s, footer) in enumerate(self.hasil, 1):
            if footer is not None:
                set_role(s, "footer", footer)
            set_role(s, "nomor-halaman", str(i))
            for sh in _shapes(s, "nomor-halaman"):
                if sh.has_text_frame:
                    sh.text_frame.word_wrap = False
                    kanan = Emu(sh.left).cm + Emu(sh.width).cm
                    sh.width = Cm(3.2)
                    sh.left = Cm(min(kanan, 49.6) - 3.2)
        for s, _f in self.hasil:
            set_role(s, "last-update", "Last Update: %s" % d.get("last_update", ""))
        for s in self.asal:
            _delete_slide(self.prs, s)
        return self.prs

    def _isi_exercise(self, s, ex, nomor):
        from pptx.enum.text import PP_ALIGN
        import copy as _copy
        set_role(s, "judul-slide", "Exercise Topik %d" % nomor)
        # label "Situasi:" bawaan template terbungkus hiasan yang sulit diisi
        # ulang; gambar sendiri supaya hasilnya pasti terbaca
        for sh in list(_shapes(s, "label-situasi")):
            sh._element.getparent().remove(sh._element)
        for sh in list(s.shapes):
            if sh.shape_type == 6 and 5.0 < Emu(sh.top).cm < 7.5 \
                    and Emu(sh.width).cm < 8:
                sh._element.getparent().remove(sh._element)
        pil = TL.kotak(s, 3.2, 5.8, 4.6, 1.5, TL.TEAL)
        TL._teks(pil, "Situasi:", 20, TL.PUTIH, True)
        set_role(s, "label-ekspektasi", "Ekspektasi Jawaban Peserta")
        set_role(s, "label-panduan", "Practice Guide")
        for sh in _shapes(s, "kosongkan"):
            sh.text_frame.clear()
            for p in sh.text_frame.paragraphs:
                for r in list(p.runs):
                    r._r.getparent().remove(r._r)

        def tulis(role, isi, ukuran):
            for sh in _shapes(s, role):
                tf = sh.text_frame
                tf.word_wrap = True
                for p in list(tf.paragraphs)[1:]:
                    p._p.getparent().remove(p._p)
                p0 = tf.paragraphs[0]
                for r in list(p0.runs):
                    r._r.getparent().remove(r._r)
                baris = isi if isinstance(isi, list) else [isi]
                pPr0 = p0._p.find(qn("a:pPr"))
                for j, b in enumerate(baris):
                    pp = p0 if j == 0 else tf.add_paragraph()
                    if j and pPr0 is not None:
                        pp._p.insert(0, _copy.deepcopy(pPr0))
                    pp.alignment = PP_ALIGN.JUSTIFY
                    pp.line_spacing = 1.15
                    TL._runs(pp, b, ukuran, "1F2851", False)
                paskan(sh, ukuran, 11)

        tulis("isi", ex.get("situasi") or ex.get("pertanyaan", ""), 19)
        tulis("isi-ekspektasi", ex.get("ekspektasi", ""), 17)
        tulis("isi-panduan", ex.get("panduan", []) or [], 17)

    def _atur_navigasi(self, slide, n, aktif):
        """Sesuaikan pita navigasi 3 segmen bawaan menjadi n segmen."""
        from pptx.enum.shapes import MSO_SHAPE_TYPE as T
        BAND_KIRI, BAND_LEBAR, SL = 1.56, 47.67, 50.8
        batas = [BAND_KIRI + BAND_LEBAR * i / n for i in range(n + 1)]
        pusat = [(batas[i] + batas[i + 1]) / 2 for i in range(n)]
        autos = [sh for sh in slide.shapes if sh.shape_type == T.AUTO_SHAPE]
        overlay = [sh for sh in autos if Emu(sh.width).cm > 25 and Emu(sh.height).cm > 15]
        gambar = sorted([sh for sh in slide.shapes if sh.shape_type == T.PICTURE],
                        key=lambda s: s.left)
        proto = overlay[0]._element if overlay else None
        for sh in overlay:
            sh._element.getparent().remove(sh._element)
        if n == 2 and len(gambar) >= 3:
            gambar[1]._element.getparent().remove(gambar[1]._element)
            gambar = [gambar[0], gambar[2]]
        for i, sh in enumerate(gambar[:n]):
            sh.left = Cm(pusat[i] - Emu(sh.width).cm / 2)
        seg = BAND_LEBAR / n
        for i in range(1, n + 1):
            for sh in _shapes(slide, "judul-topik-%d" % i):
                w = seg - 1.6
                sh.width, sh.height = Cm(w), Cm(2.9)
                sh.left = Cm(pusat[i - 1] - w / 2)
                sh.top = Cm(12.9)
                sh.text_frame.word_wrap = True
                paskan(sh, 24, 13, spasi=1.15)
            for sh in _shapes(slide, "ringkas-topik-%d" % i):
                w = seg - 1.4
                sh.width, sh.height = Cm(w), Cm(6.7)
                sh.left = Cm(pusat[i - 1] - w / 2)
                sh.text_frame.word_wrap = True
                paskan(sh, 24, 13, spasi=1.3)
        if proto is None:
            return
        mati, blok = [i for i in range(1, n + 1) if i != aktif], []
        for i in mati:
            a, b = batas[i - 1], batas[i]
            if i == 1:
                a = 0.0
            if i == n:
                b = SL
            if blok and abs(blok[-1][1] - a) < 0.01:
                blok[-1][1] = b
            else:
                blok.append([a, b])
        for a, b in blok:
            el = copy.deepcopy(proto)
            slide.shapes._spTree.append(el)
            sh = slide.shapes[-1]
            sh.left, sh.width = Cm(a), Cm(b - a)


def main():
    if "--skema" in sys.argv:
        print(SKEMA)
        return
    if "--tata-letak" in sys.argv:
        print("Tata letak:", ", ".join(sorted(TL.TATA_LETAK)))
        print("Ikon      :", ", ".join(TL.daftar_ikon()))
        return
    if len(sys.argv) < 3:
        print(__doc__)
        raise SystemExit(1)
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    b = Pembangun(data)
    prs = b.bangun()
    prs.save(sys.argv[2])
    print("Tersimpan: %s (%d slide)" % (sys.argv[2], len(prs.slides)))
    if b.catatan_lengkapi:
        print("Perlu dilengkapi:")
        for c in b.catatan_lengkapi:
            print("  -", c)


if __name__ == "__main__":
    main()
