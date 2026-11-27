#!/usr/bin/env python3
"""Periksa kepatuhan dan mutu modul sebelum diserahkan.

    python3 scripts/periksa_modul.py data-modul.json            # periksa data
    python3 scripts/periksa_modul.py data-modul.json modul.pptx # + periksa hasil

Dua kelompok pemeriksaan:

* PELANGGARAN - melanggar Modular Development Guidance atau membuat slide
  rusak. Harus diperbaiki.
* PERINGATAN - di bawah standar mutu modul acuan (Digital Forensics L1/L2).
  Dinilai manusia, tapi jangan diabaikan begitu saja.

Kode keluar 1 kalau ada pelanggaran.
"""
from __future__ import annotations

import json
import re
import sys

# Diukur dari modul acuan yang sudah lolos review:
#   Digital Forensics L1  : 75 kata/slide, 88% slide bervisual
#   Digital Forensics L2  : 72 kata/slide, 87% slide bervisual
TARGET_KATA_SLIDE = 60
TARGET_VISUAL = 0.70
VERBATIM_MIN, VERBATIM_MAKS = 25, 95

KATA_KERJA_LEVEL = {
    "fundamental": ["menjelaskan", "melakukan", "menunjukkan", "mengimplementasikan"],
    "developing": ["berkontribusi", "melakukan"],
    "intermediate": ["melakukan", "mengimplementasi", "mengambil tindakan", "mempengaruhi"],
    "advanced": ["mengambil keputusan"],
    "expert": ["mengevaluasi", "mendesain"],
    "mastery": ["menetapkan visi"],
}

LAYOUT_VISUAL = {"ikon-kartu", "nomor-chip", "daftar-badge", "panel-daftar",
                 "timeline", "proses", "banding", "blok", "sorotan", "gambar"}
BUTUH_ITEM = LAYOUT_VISUAL - {"gambar"}
BOLEH_TANPA_TEKS = {"proses", "blok"}
RENTANG_ITEM = {"ikon-kartu": (2, 5), "nomor-chip": (2, 5), "daftar-badge": (2, 8),
                "panel-daftar": (4, 10), "timeline": (3, 5), "proses": (3, 6),
                "banding": (2, 4), "blok": (2, 6), "sorotan": (1, 3)}


def _kata(t):
    return len(re.sub(r"\*+", "", t or "").split())


def periksa_data(d):
    salah, awas = [], []
    topik = d.get("topik") or []
    n = len(topik)
    if not 1 <= n <= 3:
        salah.append("Jumlah topik %d - guidance mewajibkan 1 sampai 3 topik." % n)

    ls = d.get("lesson") or {}
    elo = (ls.get("elo") or "").strip()
    if not elo:
        salah.append("ELO kosong. Satu modul wajib punya tepat 1 ELO.")
    else:
        if " dan mampu " in elo.lower() or elo.count(";") >= 1:
            awas.append("ELO terlihat memuat lebih dari satu tujuan.")
        kk = KATA_KERJA_LEVEL.get((d.get("level") or "").strip().lower())
        if kk and not any(k in elo.lower() for k in kk):
            awas.append("Kata kerja ELO belum tampak sesuai level %s (lazimnya: %s)."
                        % (d.get("level"), ", ".join(kk)))

    kw = ls.get("keywords") or []
    if len(kw) < 5:
        salah.append("Keywords hanya %d - minimal 5." % len(kw))
    for k in kw:
        if len(k.split()) > 2:
            salah.append("Keyword '%s' lebih dari 2 kata." % k)

    desk = (ls.get("deskripsi_modul") or "").lower()
    for frasa in ("dalam modul ini akan dibahas", "modul ini membahas tentang",
                  "pada modul ini akan"):
        if frasa in desk:
            salah.append("Deskripsi modul memakai kalimat default '%s'." % frasa)
    if not ls.get("durasi_menit"):
        salah.append("Durasi Waktu Ajar belum diisi.")

    semua_slide = [sl for t in topik for sl in (t.get("slides") or [])]
    n_konten = len(semua_slide) + sum(1 for t in topik if t.get("exercise"))
    if n_konten < 8:
        salah.append("Slide konten materi %d - minimal 8." % n_konten)
    if n_konten > 40:
        salah.append("Slide konten materi %d - maksimal 40." % n_konten)

    bervisual = 0
    total_kata = 0
    for i, t in enumerate(topik, 1):
        if not t.get("judul"):
            salah.append("Topik %d belum punya judul." % i)
        if not (t.get("slides") or []):
            salah.append("Topik %d tidak punya slide materi." % i)
        for j, sl in enumerate(t.get("slides") or [], 1):
            tag = "Topik %d slide %d (%s)" % (i, j, sl.get("judul_slide", "tanpa judul"))
            vb = sl.get("verbatim") or ""
            if not vb.strip():
                salah.append("%s belum punya verbatim." % tag)
            else:
                kv = _kata(vb)
                if kv < VERBATIM_MIN:
                    awas.append("%s: verbatim hanya %d kata. Modul acuan memakai "
                                "paragraf %d-%d kata yang sudah menjelaskan inti slide."
                                % (tag, kv, 40, 80))
                elif kv > VERBATIM_MAKS:
                    awas.append("%s: verbatim %d kata, kemungkinan meluber." % (tag, kv))
            lay = sl.get("layout", "teks")
            if lay in LAYOUT_VISUAL:
                bervisual += 1
            if lay in BUTUH_ITEM:
                item = sl.get("item") or []
                if not item:
                    salah.append("%s: layout '%s' butuh daftar 'item'." % (tag, lay))
                lo, hi = RENTANG_ITEM.get(lay, (1, 99))
                if item and not lo <= len(item) <= hi:
                    awas.append("%s: layout '%s' idealnya %d-%d item, sekarang %d."
                                % (tag, lay, lo, hi, len(item)))
                for it in item:
                    if not it.get("judul"):
                        salah.append("%s: ada item tanpa 'judul'." % tag)
                    if lay not in BOLEH_TANPA_TEKS and not it.get("teks") and lay != "banding":
                        awas.append("%s: item '%s' tanpa penjelasan - slide jadi "
                                    "terlihat kosong." % (tag, it.get("judul", "?")))
            elif lay == "gambar" and not sl.get("gambar"):
                salah.append("%s: layout 'gambar' tanpa berkas gambar." % tag)
            elif lay == "teks" and not (sl.get("isi") or []):
                salah.append("%s: kosong." % tag)
            total_kata += _kata(vb) + sum(
                _kata(x.get("judul", "")) + _kata(x.get("teks", ""))
                for x in (sl.get("item") or [])) + sum(
                _kata(x.get("teks", "") if isinstance(x, dict) else x)
                for x in (sl.get("isi") or []))

    if semua_slide:
        rasio = bervisual / len(semua_slide)
        if rasio < TARGET_VISUAL:
            awas.append("Hanya %d%% slide memakai tata letak bervisual. Modul acuan "
                        "berada di 87-88%%; slide teks polos yang banyak membuat modul "
                        "terlihat kosong." % round(rasio * 100))
        rata = total_kata / len(semua_slide)
        if rata < TARGET_KATA_SLIDE:
            awas.append("Rata-rata %d kata per slide isi. Modul acuan 72-75 kata; "
                        "di bawah itu isinya biasanya terasa dangkal." % round(rata))

    sm = d.get("summary") or []
    if len(sm) != 2 * n:
        salah.append("Summary %d poin - guidance meminta 2 poin per topik (%d topik "
                     "→ %d poin)." % (len(sm), n, 2 * n))

    quiz = d.get("quiz") or {}
    pg = quiz.get("pg") or []
    if len(pg) < 5 * n:
        salah.append("Soal pilihan ganda %d - minimal 5 per topik (%d topik → %d)."
                     % (len(pg), n, 5 * n))
    for k, q in enumerate(pg, 1):
        op = q.get("opsi") or []
        if len(op) < 4:
            salah.append("Soal %d hanya punya %d opsi." % (k, len(op)))
        if not isinstance(q.get("kunci"), int) or not 0 <= q.get("kunci", -1) < len(op):
            salah.append("Soal %d: kunci jawaban tidak valid." % k)
        if _kata(q.get("soal", "")) > 45:
            awas.append("Soal %d panjang (%d kata) - dua soal per slide bisa meluber."
                        % (k, _kata(q.get("soal", ""))))

    ref = d.get("references") or []
    if len(ref) < 2:
        salah.append("Referensi %d - minimal 2." % len(ref))
    for r in ref:
        if "http" in r and "viewed" not in r.lower() and "diakses" not in r.lower():
            awas.append("Referensi online tanpa tanggal akses: %s" % r[:70])
        if "http://" in r:
            awas.append("Referensi memakai http:// (tidak secure): %s" % r[:70])

    teks = json.dumps(d, ensure_ascii=False)
    for m in sorted(set(re.findall(r"\[[^\[\]]*(?:mohon dilengkapi|perlu dicek)[^\[\]]*\]",
                                   teks, re.I))):
        awas.append("Masih ada penanda yang perlu dilengkapi: %s" % m)

    if (d.get("level") or "").lower() == "fundamental" and topik:
        awas.append("Level Fundamental: pastikan topik pertama berperan sebagai "
                    "bridging (pengertian konsep dan urgensinya).")
    return salah, awas


def periksa_pptx(path):
    from pptx import Presentation
    from pptx.util import Emu

    salah, awas = [], []
    prs = Presentation(path)
    sisa, luber = [], []
    POLA = ("Judul Modul", "Judul Topik", "Masukan ", "Masukkan ", "Lorem ipsum",
            "xxx", "aaasa", "Introduction to Digital Forensics", "{{")
    LEBAR = Emu(prs.slide_width).cm
    TINGGI = Emu(prs.slide_height).cm
    for i, s in enumerate(prs.slides, 1):
        for sh in s.shapes:
            if sh.has_text_frame and sh.text_frame.text.strip():
                t = sh.text_frame.text
                for pola in POLA:
                    if pola in t:
                        sisa.append("slide %d: '%s'" % (i, pola))
            if sh.left is None:
                continue
            l, tp = Emu(sh.left).cm, Emu(sh.top).cm
            w, h = Emu(sh.width).cm, Emu(sh.height).cm
            if l < -1 or tp < -1 or l + w > LEBAR + 1 or tp + h > TINGGI + 1:
                if sh.has_text_frame and sh.text_frame.text.strip():
                    luber.append("slide %d: '%s'" % (i, sh.text_frame.text.strip()[:30]))
    if sisa:
        salah.append("Teks template belum diganti - %s" % "; ".join(sorted(set(sisa))[:8]))
    if luber:
        awas.append("Ada kotak teks yang keluar kanvas - %s"
                    % "; ".join(sorted(set(luber))[:6]))
    return salah, awas


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        raise SystemExit(1)
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    salah, awas = periksa_data(d)
    if len(sys.argv) > 2:
        a, b = periksa_pptx(sys.argv[2])
        salah += a
        awas += b
    if salah:
        print("PELANGGARAN (%d):" % len(salah))
        for x in salah:
            print("  x", x)
    if awas:
        print("PERINGATAN (%d):" % len(awas))
        for x in awas:
            print("  !", x)
    if not salah and not awas:
        print("Bersih: tidak ada pelanggaran maupun peringatan.")
    elif not salah:
        print("Tidak ada pelanggaran. Peringatan di atas perlu dinilai manusia.")
    raise SystemExit(1 if salah else 0)


if __name__ == "__main__":
    main()
