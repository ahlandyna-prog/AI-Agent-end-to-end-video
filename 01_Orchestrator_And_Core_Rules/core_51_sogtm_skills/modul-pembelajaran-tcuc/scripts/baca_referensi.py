#!/usr/bin/env python3
"""Ekstrak isi reference material jadi teks supaya bisa dipetakan jadi topik.

    python3 scripts/baca_referensi.py bahan.pptx bahan.docx bahan.pdf ...
    python3 scripts/baca_referensi.py --gambar bahan.pdf --keluar /tmp/img

Mendukung .pptx .potx .docx .pdf .txt .md .csv. Gambar (.png/.jpg) tidak
diekstrak isinya - file gambar harus dilihat langsung dengan tool Read.

`--gambar` mengekspor gambar yang tertanam di dalam dokumen ke folder keluaran,
supaya bisa dilihat satu per satu dan digambar ulang (guidance melarang
screen capture ditempel apa adanya).
"""
from __future__ import annotations

import os
import sys
import zipfile


def dari_pptx(path):
    from pptx import Presentation

    prs = Presentation(path)
    out = []
    for i, s in enumerate(prs.slides, 1):
        out.append("\n## Slide %d" % i)
        for sh in s.shapes:
            if sh.has_text_frame and sh.text_frame.text.strip():
                out.append(sh.text_frame.text.strip())
            elif getattr(sh, "has_table", False) and sh.has_table:
                for r in sh.table.rows:
                    out.append(" | ".join(c.text.strip() for c in r.cells))
            elif sh.shape_type == 13:
                out.append("[GAMBAR]")
        if s.has_notes_slide and s.notes_slide.notes_text_frame.text.strip():
            out.append("[Catatan] " + s.notes_slide.notes_text_frame.text.strip())
    return "\n".join(out)


def dari_docx(path):
    import docx

    doc = docx.Document(path)
    out = []
    for p in doc.paragraphs:
        if p.text.strip():
            gaya = p.style.name if p.style is not None else ""
            out.append(("### " if "Heading" in gaya else "") + p.text.strip())
    for t in doc.tables:
        out.append("")
        for r in t.rows:
            out.append(" | ".join(c.text.strip() for c in r.cells))
    return "\n".join(out)


def dari_pdf(path):
    import subprocess

    r = subprocess.run(["pdftotext", "-layout", path, "-"],
                       capture_output=True, text=True)
    if r.returncode == 0 and r.stdout.strip():
        return r.stdout
    return ("[PDF tanpa lapisan teks - kemungkinan hasil pindai. Render tiap halaman "
            "jadi gambar lalu baca isinya secara visual:\n"
            "  pdftoppm -r 150 -png '%s' /tmp/hal ]" % path)


def dari_teks(path):
    return open(path, encoding="utf-8", errors="replace").read()


PEMBACA = {".pptx": dari_pptx, ".potx": dari_pptx, ".docx": dari_docx,
           ".pdf": dari_pdf, ".txt": dari_teks, ".md": dari_teks, ".csv": dari_teks}


def ekspor_gambar(path, keluar):
    os.makedirs(keluar, exist_ok=True)
    n = 0
    ext = os.path.splitext(path)[1].lower()
    if ext in (".pptx", ".potx", ".docx"):
        with zipfile.ZipFile(path) as z:
            for nama in z.namelist():
                if "/media/" in nama and not nama.endswith("/"):
                    tujuan = os.path.join(keluar, "%s-%s" % (
                        os.path.splitext(os.path.basename(path))[0][:20],
                        os.path.basename(nama)))
                    with open(tujuan, "wb") as f:
                        f.write(z.read(nama))
                    n += 1
    elif ext == ".pdf":
        import subprocess
        subprocess.run(["pdfimages", "-png", path,
                        os.path.join(keluar, "pdf")], check=False)
        n = len([f for f in os.listdir(keluar) if f.startswith("pdf")])
    return n


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    keluar = None
    if "--keluar" in sys.argv:
        keluar = sys.argv[sys.argv.index("--keluar") + 1]
        args = [a for a in args if a != keluar]
    if not args:
        print(__doc__)
        raise SystemExit(1)
    for path in args:
        ext = os.path.splitext(path)[1].lower()
        print("\n" + "=" * 70)
        print("# " + os.path.basename(path))
        print("=" * 70)
        if "--gambar" in sys.argv:
            n = ekspor_gambar(path, keluar or "/tmp/gambar-referensi")
            print("[%d gambar diekspor ke %s]" % (n, keluar or "/tmp/gambar-referensi"))
            continue
        fn = PEMBACA.get(ext)
        if fn is None:
            print("[Format %s tidak didukung. Kalau ini gambar, buka langsung "
                  "dengan tool Read.]" % ext)
            continue
        try:
            print(fn(path))
        except Exception as e:  # noqa: BLE001
            print("[Gagal membaca: %s]" % e)


if __name__ == "__main__":
    main()
