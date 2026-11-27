#!/usr/bin/env python3
"""Periksa naskah modul (JSON) sebelum dibangun menjadi .docx/.md.

Pemakaian:
    python3 periksa_naskah.py naskah.json [--tahun-acuan 2026]

PELANGGARAN harus diselesaikan. PERINGATAN dinilai, lalu disebutkan ke pengguna.
Angka acuan diukur dari contoh modul docx TCUC Level 3 (TC-119, Modul 1):
konsep ±290–350 kata per topik, pertimbangan ±330–360 kata per topik.
"""
from __future__ import annotations

import datetime
import json
import os
import re
import sys

PENANDA = re.compile(r"\[[^\]]*mohon dilengkapi[^\]]*\]", re.I)
DILARANG = re.compile(r"wikipedia\.org|wikipedia", re.I)


def kata(s):
    return len(re.findall(r"\w+", s or ""))


def tahun_ref(r):
    if r.get("tahun"):
        try:
            return int(r["tahun"])
        except (TypeError, ValueError):
            return None
    m = re.search(r"\((\d{4})\)", r.get("sitasi", ""))
    return int(m.group(1)) if m else None


def periksa(d, tahun_acuan):
    P, W = [], []
    m = d.get("meta", {})
    for k in ("kode_kompetensi", "nama_kompetensi", "level", "course_judul", "modul_judul"):
        if not m.get(k):
            P.append(f"meta.{k} kosong")
    lv = int(m.get("level") or 0)
    if not d.get("elo"):
        P.append("ELO kosong (wajib tepat 1 ELO per modul)")
    elif isinstance(d["elo"], list):
        P.append("ELO harus satu kalimat, bukan daftar")

    topik = d.get("topik", [])
    if not 1 <= len(topik) <= 3:
        P.append(f"jumlah topik {len(topik)} (aturan TCUC: 1–3)")
    elif len(topik) != 3:
        W.append(f"jumlah topik {len(topik)}; pada HPL 1 modul = 1 course = 3 topik")

    for i, t in enumerate(topik, 1):
        tag = f"Topik {i}"
        if not t.get("judul"):
            P.append(f"{tag}: judul kosong")
        soal = t.get("soal", [])
        if len(soal) < 5:
            P.append(f"{tag}: soal {len(soal)} (minimal 5 per topik)")
        for j, s in enumerate(soal, 1):
            ops = s.get("opsi", {})
            if len(ops) < 4:
                P.append(f"{tag} soal {j}: opsi kurang dari 4")
            if s.get("kunci") not in ops:
                P.append(f"{tag} soal {j}: kunci '{s.get('kunci')}' tidak ada di opsi")
        kunci = [s.get("kunci") for s in soal]
        if len(kunci) >= 5 and len(set(kunci)) == 1:
            W.append(f"{tag}: semua kunci jawaban '{kunci[0]}', sebaran kunci perlu divariasikan")
        k = sum(kata(p) for p in t.get("konsep", []))
        if k < 250:
            W.append(f"{tag}: konsep {k} kata (acuan ±290–350); cek apakah isinya cukup")
        if lv >= 3:
            for bag in ("pertimbangan", "studi_kasus", "langkah_kerja"):
                if not t.get(bag):
                    W.append(f"{tag}: bagian '{bag}' kosong; contoh modul L3 selalu memuatnya")
        if not t.get("studi_kasus") and not any("latihan" in (sb.get("judul", "").lower()) for sb in t.get("subbagian", [])):
            W.append(f"{tag}: tidak ada studi kasus/latihan; aktivitas harus menagih ELO")

    rang = d.get("rangkuman", [])
    if len(rang) < 2 * len(topik):
        P.append(f"rangkuman {len(rang)} poin (aturan: 2 poin per topik = {2 * len(topik)})")

    refs = d.get("referensi", [])
    if len(refs) < 2:
        P.append(f"referensi {len(refs)} (minimal 2)")
    batas = tahun_acuan - 5
    for n, r in enumerate(refs, 1):
        th = tahun_ref(r)
        pengecualian = r.get("pengecualian")
        if th is None:
            W.append(f"Referensi {n}: tahun tidak terbaca")
        elif th < batas and not pengecualian:
            P.append(f"Referensi {n}: tahun {th} lebih tua dari batas {batas} dan tidak diberi alasan 'pengecualian'")
        if DILARANG.search(r.get("sitasi", "") + " " + r.get("url", "")):
            P.append(f"Referensi {n}: Wikipedia tidak boleh dipakai")
        if r.get("url") and not r["url"].startswith("https://"):
            W.append(f"Referensi {n}: URL bukan https")
        if (r.get("url") or "http" in r.get("sitasi", "")) and not (r.get("diakses") or "diakses" in r.get("sitasi", "").lower()):
            W.append(f"Referensi {n}: referensi online tanpa tanggal akses")
        if r.get("jenis", "").lower().startswith("blog") and not pengecualian:
            W.append(f"Referensi {n}: blog vendor, dipakai hanya bila teknologinya milik vendor itu (isi 'pengecualian')")

    riset = m.get("riset") or {}
    if not riset.get("dokumen"):
        W.append("meta.riset.dokumen kosong; dokumen riset tetap disimpan untuk audit")
    if lv >= 3 and riset.get("status") != "disetujui":
        P.append(f"Level {lv}: riset sumber wajib direview manusia sebelum modul dibangun "
                 f"(meta.riset.status = '{riset.get('status', '-')}', harus 'disetujui')")

    teks = json.dumps(d, ensure_ascii=False)
    n_em = teks.count("\u2014")
    if n_em:
        P.append(f"{n_em} em-dash (U+2014) ditemukan; ganti dengan titik, koma, titik dua, atau tanda hubung biasa")
    penanda = PENANDA.findall(teks)
    if penanda:
        W.append(f"{len(penanda)} penanda 'mohon dilengkapi' masih ada: " + "; ".join(sorted(set(penanda))[:8]))
    return P, W


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 1
    tahun = datetime.date.today().year
    if "--tahun-acuan" in argv:
        tahun = int(argv[argv.index("--tahun-acuan") + 1])
    d = json.load(open(argv[1], encoding="utf-8"))
    P, W = periksa(d, tahun)
    print(f"Naskah: {os.path.basename(argv[1])} | tahun acuan referensi: {tahun} (batas {tahun - 5})")
    for x in P:
        print("PELANGGARAN:", x)
    for x in W:
        print("PERINGATAN :", x)
    if not P and not W:
        print("OK, tidak ada temuan.")
    return 1 if P else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
