#!/usr/bin/env python3
"""Pustaka tata letak infografis untuk slide isi modul.

Semua tata letak digambar sebagai bentuk asli PowerPoint memakai palet ITDRI,
jadi tidak ada gambar tempel dan tidak ada risiko hak cipta. Ikon opsional
diambil dari assets/ikon/ (PNG putih transparan) dan ditempel di dalam
lingkaran berwarna.

Kanvas modul: 50,8 x 28,575 cm. Area isi: x 2,6-48,2 ; y 9,4-25,9.
"""
from __future__ import annotations

import os

from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Cm, Pt

NAVY = "1F2851"
TEAL = "2696A3"
ABU = "888B8C"
ABU_MUDA = "E7E6E6"
PUTIH = "FFFFFF"

KIRI, KANAN = 2.6, 48.2
ATAS, BAWAH = 9.4, 25.9
LEBAR = KANAN - KIRI
TINGGI = BAWAH - ATAS

_AS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
IKON_DIR = os.path.join(_AS, "ikon")            # putih, untuk latar gelap
IKON_GELAP_DIR = os.path.join(_AS, "ikon-gelap")  # navy, untuk latar terang


def daftar_ikon():
    if not os.path.isdir(IKON_DIR):
        return []
    return sorted(f[:-4] for f in os.listdir(IKON_DIR) if f.endswith(".png"))


def _ikon_path(nama, gelap=False):
    if not nama:
        return None
    p = os.path.join(IKON_GELAP_DIR if gelap else IKON_DIR, "%s.png" % nama)
    if os.path.exists(p):
        return p
    p = os.path.join(IKON_DIR, "%s.png" % nama)
    return p if os.path.exists(p) else None


# ------------------------------------------------------------------ primitif


def _teks(shape, teks, ukuran, warna, tebal=False, rata=PP_ALIGN.CENTER,
          spasi=0.95):
    tf = shape.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    tf.margin_left = tf.margin_right = Cm(0.25)
    tf.margin_top = tf.margin_bottom = Cm(0.12)
    baris = teks.split("\n") if isinstance(teks, str) else list(teks)
    for i, isi in enumerate(baris):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = rata
        p.line_spacing = spasi
        _runs(p, isi, ukuran, warna, tebal)


def _runs(p, teks, ukuran, warna, tebal):
    """Tulis teks dengan markup **tebal** dan *miring*."""
    import re
    for bagian in re.split(r"(\*\*.+?\*\*|\*.+?\*)", teks):
        if not bagian:
            continue
        b, i = tebal, False
        if bagian.startswith("**") and bagian.endswith("**") and len(bagian) > 4:
            bagian, b = bagian[2:-2], True
        elif bagian.startswith("*") and bagian.endswith("*") and len(bagian) > 2:
            bagian, i = bagian[1:-1], True
        r = p.add_run()
        r.text = bagian
        r.font.size = Pt(ukuran)
        r.font.bold = b
        r.font.italic = i
        r.font.name = "Calibri"
        r.font.color.rgb = RGBColor.from_string(warna)


def kotak(slide, x, y, w, h, isi=None, garis=None, bentuk=MSO_SHAPE.ROUNDED_RECTANGLE,
          tebal_garis=1.25):
    sh = slide.shapes.add_shape(bentuk, Cm(x), Cm(y), Cm(w), Cm(h))
    if isi is None:
        sh.fill.background()
    else:
        sh.fill.solid()
        sh.fill.fore_color.rgb = RGBColor.from_string(isi)
    if garis is None:
        sh.line.fill.background()
    else:
        sh.line.color.rgb = RGBColor.from_string(garis)
        sh.line.width = Pt(tebal_garis)
    sh.shadow.inherit = False
    sh.text_frame.text = ""
    return sh


def lingkaran(slide, cx, cy, d, isi, garis=None):
    return kotak(slide, cx - d / 2, cy - d / 2, d, d, isi, garis, MSO_SHAPE.OVAL)


def taruh_ikon(slide, nama, cx, cy, ukuran, gelap=False):
    p = _ikon_path(nama, gelap)
    if not p:
        return None
    return slide.shapes.add_picture(p, Cm(cx - ukuran / 2), Cm(cy - ukuran / 2),
                                    Cm(ukuran), Cm(ukuran))


def _warna_selang(i):
    return TEAL if i % 2 == 0 else ABU


KAR_PER_CM_PT = 58.0     # perkiraan: karakter per baris = lebar_cm * K / ukuran_pt
SPASI = 1.25             # tinggi baris sebagai kelipatan ukuran huruf


def muat(teks, w_cm, h_cm, maks=18, minimum=8, spasi=SPASI):
    """Ukuran huruf terbesar yang diperkirakan masih muat dalam kotak."""
    import re as _re
    teks = _re.sub(r"\*+", "", teks or "")
    if not teks.strip():
        return maks
    w = max(0.5, w_cm - 0.5)
    h = max(0.5, h_cm - 0.25)
    sz = maks
    while sz > minimum:
        per = max(1, int(w * KAR_PER_CM_PT / sz))
        baris = sum(max(1, -(-len(b) // per)) for b in teks.split("\n"))
        if baris * sz * 0.0353 * spasi <= h:
            break
        sz -= 1
    return sz


def muat_semua(daftar, w_cm, h_cm, maks=18, minimum=8):
    """Satu ukuran huruf yang muat untuk semua teks dalam daftar."""
    return min([muat(t, w_cm, h_cm, maks, minimum) for t in daftar] or [maks])


# ------------------------------------------------------------------ tata letak


def ikon_kartu(slide, item, **_):
    """Lingkaran ikon di atas, kartu berbingkai di bawahnya. 2-5 item."""
    n = len(item)
    sela = 0.8
    w = (LEBAR - sela * (n - 1)) / n
    d = min(5.0, w * 0.62)
    y = ATAS + d * 0.55
    h = BAWAH - y
    h_judul = 2.2
    sz_j = muat_semua([i.get("judul", "") for i in item], w - 0.8, h_judul, 22, 11)
    h_badan = h - d * 0.55 - h_judul - 0.6
    sz_b = muat_semua([i.get("teks", "") for i in item], w - 0.8, h_badan, 17, 9)
    for i, it in enumerate(item):
        x = KIRI + i * (w + sela)
        c = _warna_selang(i)
        kotak(slide, x, y, w, h, PUTIH, c, tebal_garis=1.5)
        jd = kotak(slide, x + 0.4, y + d * 0.55, w - 0.8, h_judul)
        _teks(jd, it.get("judul", ""), sz_j, NAVY, True)
        bd = kotak(slide, x + 0.4, y + d * 0.55 + h_judul, w - 0.8, h_badan)
        _teks(bd, it.get("teks", ""), sz_b, "404040")
        lingkaran(slide, x + w / 2, ATAS + d / 2, d, c)
        taruh_ikon(slide, it.get("ikon"), x + w / 2, ATAS + d / 2, d * 0.5)


def nomor_chip(slide, item, **_):
    """Chip bernomor 01..0n di atas panel, label dan penjelasan di bawah."""
    n = len(item)
    sela = 0.8
    w = (LEBAR - sela * (n - 1)) / n
    h_chip, h_panel, h_lbl = 1.9, 6.4, 2.2
    y_lbl = ATAS + h_chip + h_panel + 0.3
    h_badan = BAWAH - (y_lbl + h_lbl)
    sz_l = muat_semua([i.get("judul", "") for i in item], w, h_lbl, 22, 12)
    sz_b = muat_semua([i.get("teks", "") for i in item], w, h_badan, 18, 10)
    for i, it in enumerate(item):
        x = KIRI + i * (w + sela)
        c = _warna_selang(i)
        ch = kotak(slide, x, ATAS, w, h_chip, c)
        _teks(ch, "%02d" % (i + 1), sz_l + 6, PUTIH, True)
        kotak(slide, x, ATAS + h_chip, w, h_panel, "D7EDF0" if i % 2 == 0 else ABU_MUDA,
              bentuk=MSO_SHAPE.RECTANGLE)
        taruh_ikon(slide, it.get("ikon"), x + w / 2, ATAS + h_chip + h_panel / 2,
                   min(3.8, w * 0.55), gelap=True)
        lbl = kotak(slide, x, y_lbl, w, h_lbl)
        _teks(lbl, it.get("judul", ""), sz_l, NAVY, True, PP_ALIGN.LEFT)
        bd = kotak(slide, x, y_lbl + h_lbl, w, h_badan)
        _teks(bd, it.get("teks", ""), sz_b, "404040", rata=PP_ALIGN.LEFT)


def daftar_badge(slide, item, **_):
    """Lingkaran bernomor + label tebal + penjelasan. Satu atau dua kolom."""
    n = len(item)
    kol = 1 if n <= 4 else 2
    baris = (n + kol - 1) // kol
    w = (LEBAR - (1.4 if kol == 2 else 0)) / kol
    h = (TINGGI - 0.45 * (baris - 1)) / baris
    d = min(2.8, h * 0.6)
    w_teks = w - d - 0.5
    sz = muat_semua(["%s\n%s" % (i.get("judul", ""), i.get("teks", "")) for i in item],
                    w_teks, h, 19, 9)
    for i, it in enumerate(item):
        r, c = i // kol, i % kol
        x = KIRI + c * (w + 1.4)
        y = ATAS + r * (h + 0.45)
        col = TEAL if i % 2 == 0 else NAVY
        lingkaran(slide, x + d / 2, y + d / 2 + 0.1, d, col)
        no = kotak(slide, x, y + 0.1, d, d)
        _teks(no, str(i + 1), sz + 3, PUTIH, True)
        tx = kotak(slide, x + d + 0.5, y, w_teks, h)
        tf = tx.text_frame
        tf.word_wrap = True
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.LEFT
        p.line_spacing = 1.05
        _runs(p, it.get("judul", ""), sz + 2, NAVY, True)
        if it.get("teks"):
            p2 = tf.add_paragraph()
            p2.alignment = PP_ALIGN.JUSTIFY
            p2.line_spacing = 1.15
            _runs(p2, it["teks"], sz, "404040", False)


def panel_daftar(slide, item, **_):
    """Panel navy berisi daftar bernomor. Cocok untuk 6-10 item."""
    n = len(item)
    kol = 2 if n > 5 else 1
    per = (n + kol - 1) // kol
    w = (LEBAR - (1.0 if kol == 2 else 0)) / kol
    hh = TINGGI / max(1, per)
    d = min(1.9, hh * 0.5)
    w_teks = w - 1.6 - d
    sz = muat_semua(["%s\n%s" % (i.get("judul", ""), i.get("teks", "")) for i in item],
                    w_teks, hh - 0.3, 16, 8)
    for c in range(kol):
        x = KIRI + c * (w + 1.0)
        kotak(slide, x, ATAS, w, TINGGI, NAVY)
        bagian = item[c * per:(c + 1) * per]
        for j, it in enumerate(bagian):
            idx = c * per + j
            y = ATAS + j * hh
            lingkaran(slide, x + 0.7 + d / 2, y + hh / 2, d, PUTIH)
            no = kotak(slide, x + 0.7, y + hh / 2 - d / 2, d, d)
            _teks(no, str(idx + 1), sz + 2, NAVY, True)
            tx = kotak(slide, x + 0.7 + d + 0.4, y + 0.1, w_teks, hh - 0.2)
            tf = tx.text_frame
            tf.word_wrap = True
            tf.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = tf.paragraphs[0]
            p.alignment = PP_ALIGN.LEFT
            p.line_spacing = 1.0
            _runs(p, it.get("judul", ""), sz + 1, PUTIH, True)
            if it.get("teks"):
                p2 = tf.add_paragraph()
                p2.alignment = PP_ALIGN.JUSTIFY
                p2.line_spacing = 1.0
                _runs(p2, it["teks"], max(8, sz - 2), ABU_MUDA, False)


def timeline(slide, item, **_):
    """Garis waktu: pin ikon, pita label, panel penjelasan. 3-5 item."""
    n = len(item)
    sela = 0.7
    w = (LEBAR - sela * (n - 1)) / n
    d = min(4.0, w * 0.55)
    y_pin = ATAS + d / 2
    y_garis = ATAS + d + 0.6
    kotak(slide, KIRI + w / 2, y_garis, LEBAR - w, 0.1, ABU,
          bentuk=MSO_SHAPE.RECTANGLE)
    h_pita = 1.9
    y_panel = y_garis + 1.1 + h_pita
    h_panel = BAWAH - y_panel
    sz_p = muat_semua([i.get("judul", "") for i in item], w, h_pita, 19, 10)
    sz_b = muat_semua([i.get("teks", "") for i in item], w, h_panel, 17, 9)
    for i, it in enumerate(item):
        x = KIRI + i * (w + sela)
        cx = x + w / 2
        c = _warna_selang(i)
        lingkaran(slide, cx, y_pin, d, c)
        taruh_ikon(slide, it.get("ikon"), cx, y_pin, d * 0.52)
        lingkaran(slide, cx, y_garis + 0.05, 0.55, NAVY)
        pita = kotak(slide, x, y_garis + 1.1, w, h_pita, c)
        _teks(pita, it.get("judul", ""), sz_p, PUTIH, True)
        pnl = kotak(slide, x, y_panel, w, h_panel,
                    "D7EDF0" if i % 2 == 0 else ABU_MUDA)
        _teks(pnl, it.get("teks", ""), sz_b, "404040")


def proses(slide, item, **_):
    """Rantai tahapan dengan panah. 3-6 item."""
    n = len(item)
    panah, sela = 1.5, 0.35
    w = (LEBAR - (panah + sela) * (n - 1)) / n
    ada_teks = any(i.get("teks") for i in item)
    d = min(4.2, w * 0.5)
    h = 4.6 if not ada_teks else min(TINGGI - d - 1.6, 9.5)
    y = ATAS + d + 1.2 if not ada_teks else ATAS + (TINGGI - h) / 2
    if not ada_teks:
        y = ATAS + d + 1.4
    h_judul = 2.0 if ada_teks else h
    sz_j = muat_semua([i.get("judul", "") for i in item], w - 0.4, h_judul, 20, 10)
    sz_b = muat_semua([i.get("teks", "") for i in item], w - 0.4, h - h_judul - 0.4,
                      17, 9) if ada_teks else sz_j
    for i, it in enumerate(item):
        x = KIRI + i * (w + panah + sela)
        c = _warna_selang(i)
        if not ada_teks:
            lingkaran(slide, x + w / 2, ATAS + d / 2 + 0.3, d, c)
            if it.get("ikon"):
                taruh_ikon(slide, it["ikon"], x + w / 2, ATAS + d / 2 + 0.3, d * 0.5)
            else:
                no = kotak(slide, x + w / 2 - d / 2, ATAS + 0.3, d, d)
                _teks(no, "%02d" % (i + 1), int(d * 9), PUTIH, True)
        kotak(slide, x, y, w, h, c)
        jd = kotak(slide, x + 0.2, y + 0.2, w - 0.4, h_judul - 0.2)
        _teks(jd, it.get("judul", ""), sz_j, PUTIH, True)
        if ada_teks:
            bd = kotak(slide, x + 0.2, y + h_judul, w - 0.4, h - h_judul - 0.2)
            _teks(bd, it.get("teks", ""), sz_b, PUTIH)
        if i < n - 1:
            kotak(slide, x + w + sela / 2, y + h / 2 - 0.65, panah - sela, 1.3,
                  ABU, bentuk=MSO_SHAPE.RIGHT_ARROW)


def banding(slide, item, **_):
    """Perbandingan: tiap item satu kolom berisi daftar `baris`."""
    n = len(item)
    sela = 0.7
    w = (LEBAR - sela * (n - 1)) / n
    n_baris = max((len(i.get("baris", [])) for i in item), default=0)
    h_judul = 2.2
    h_baris = (TINGGI - h_judul - 0.3) / max(1, n_baris)
    semua = [b for i in item for b in i.get("baris", [])]
    sz = muat_semua(semua, w, h_baris - 0.2, 18, 9)
    for i, it in enumerate(item):
        x = KIRI + i * (w + sela)
        c = NAVY if i % 2 == 0 else TEAL
        hd = kotak(slide, x, ATAS, w, h_judul, c)
        _teks(hd, it.get("judul", ""), sz + 4, PUTIH, True)
        for j, b in enumerate(it.get("baris", [])):
            y = ATAS + h_judul + 0.3 + j * h_baris
            bx = kotak(slide, x, y, w, h_baris - 0.2, PUTIH, ABU_MUDA,
                       bentuk=MSO_SHAPE.RECTANGLE, tebal_garis=1.0)
            _teks(bx, b, sz, "404040")


def blok(slide, item, **_):
    """Kartu sejajar berjudul. 2-6 item."""
    n = len(item)
    sela = 0.7
    w = (LEBAR - sela * (n - 1)) / n
    ada_teks = any(i.get("teks") for i in item)
    h = 4.0 if not ada_teks else min(TINGGI - 0.6, 11.0)
    y = ATAS + (TINGGI - h) / 2
    h_judul = 2.0
    sz_j = muat_semua([i.get("judul", "") for i in item], w - 0.4, h_judul, 20, 10)
    sz_b = muat_semua([i.get("teks", "") for i in item], w - 0.6, h - h_judul - 0.4,
                      17, 9)
    for i, it in enumerate(item):
        x = KIRI + i * (w + sela)
        c = _warna_selang(i)
        kotak(slide, x, y, w, h, PUTIH, c, tebal_garis=1.5)
        kotak(slide, x, y, w, h_judul, c)
        jd = kotak(slide, x + 0.2, y, w - 0.4, h_judul)
        _teks(jd, it.get("judul", ""), sz_j, PUTIH, True)
        if ada_teks:
            bd = kotak(slide, x + 0.3, y + h_judul + 0.2, w - 0.6, h - h_judul - 0.4)
            _teks(bd, it.get("teks", ""), sz_b, "404040")


def sorotan(slide, item, **_):
    """Satu sampai tiga blok besar untuk definisi atau poin kunci."""
    n = min(len(item), 3)
    sela = 0.9
    w = (LEBAR - sela * (n - 1)) / n
    h = min(11.0, TINGGI - 1.0)
    y = ATAS + (TINGGI - h) / 2
    pakai_ikon = any(i.get("ikon") for i in item[:n])
    d = 3.2
    atas_teks = y + (d + 1.2 if pakai_ikon else 0.8)
    h_judul = 2.2
    sz_j = muat_semua([i.get("judul", "") for i in item[:n]], w - 1.0, h_judul, 26, 12)
    h_badan = y + h - (atas_teks + h_judul + 0.4)
    sz_b = muat_semua([i.get("teks", "") for i in item[:n]], w - 1.2, h_badan, 20, 10)
    for i, it in enumerate(item[:n]):
        x = KIRI + i * (w + sela)
        c = NAVY if i % 2 == 0 else TEAL
        kotak(slide, x, y, w, h, c)
        if pakai_ikon:
            lingkaran(slide, x + w / 2, y + 0.7 + d / 2, d, PUTIH)
            taruh_ikon(slide, it.get("ikon"), x + w / 2, y + 0.7 + d / 2, d * 0.55,
                       gelap=True)
        jd = kotak(slide, x + 0.5, atas_teks, w - 1.0, h_judul)
        _teks(jd, it.get("judul", ""), sz_j, PUTIH, True)
        bd = kotak(slide, x + 0.6, atas_teks + h_judul + 0.2, w - 1.2, h_badan)
        _teks(bd, it.get("teks", ""), sz_b, PUTIH)


TATA_LETAK = {
    "ikon-kartu": ikon_kartu,
    "nomor-chip": nomor_chip,
    "daftar-badge": daftar_badge,
    "panel-daftar": panel_daftar,
    "timeline": timeline,
    "proses": proses,
    "banding": banding,
    "blok": blok,
    "sorotan": sorotan,
}


def gambar(slide, nama, item, **kw):
    fn = TATA_LETAK.get(nama)
    if fn is None:
        raise SystemExit("Tata letak '%s' tidak dikenal. Pilihan: %s"
                         % (nama, ", ".join(sorted(TATA_LETAK))))
    if not item:
        raise SystemExit("Tata letak '%s' butuh daftar 'item'." % nama)
    fn(slide, item, **kw)


if __name__ == "__main__":
    print("Tata letak tersedia:", ", ".join(sorted(TATA_LETAK)))
    print("Ikon tersedia:", ", ".join(daftar_ikon()))
