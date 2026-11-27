#!/usr/bin/env python3
"""Ubah jumlah kolom sebuah tabel di dalam .docx.

Hanya memakai pustaka bawaan Python — tidak perlu memasang apa pun.

Kenapa ada script ini:
dua tabel di template JK punya jumlah kolom tetap — tabel biaya (7 kolom) dan
tabel lini masa (7 kolom: 1 label + 6 periode). Kebutuhan nyata sering tidak
pas: pelaksanaan 8 minggu butuh 9 kolom, kebutuhan non-video kadang butuh kolom
lebih sedikit. Tanpa alat ini, satu-satunya jalan adalah mengedit XML tabel
sendiri dan menghitung ulang lebar kolom — pekerjaan yang mudah salah dan
harus diulang setiap kali.

Kolom ditambah dengan menggandakan kolom terakhir (format dan perataannya ikut),
atau dibuang dari kanan. Lebar seluruh kolom kemudian dibagi rata dalam lebar
tabel semula, sehingga tabel tidak melebar keluar margin.

Pemakaian:
    # lihat daftar tabel beserta ukurannya
    python3 atur_kolom.py dokumen.docx --daftar

    # lini masa 8 minggu = 1 kolom label + 8 kolom periode
    python3 atur_kolom.py dokumen.docx --tabel 3 --kolom 9

Jalankan pada SALINAN template sebelum diisi data — jangan mengubah file di
folder assets. Placeholder berakhiran angka ikut dinaikkan otomatis, jadi
{{periode_6}} menjadi {{periode_7}} dan {{periode_8}}; tinggal menambah
periode_7, periode_8, target_7, target_8 di data JSON.

Kolom pertama (biasanya "No" atau label baris) tidak pernah disentuh.
"""

import argparse
import copy
import re
import sys
from pathlib import Path

# Jangan menulis __pycache__ ke dalam folder skill — skill ini dibagikan
# sebagai paket, dan berkas .pyc basi ikut terbawa saat dikemas ulang.
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from docx_util import Docx, NS, W_T, W_TBL, W_TC, W_TR, teks_elemen  # noqa: E402

W_GRIDCOL = f"{{{NS['w']}}}gridCol"
W_TBLGRID = f"{{{NS['w']}}}tblGrid"
W_TCPR = f"{{{NS['w']}}}tcPr"
W_TCW = f"{{{NS['w']}}}tcW"
W_W = f"{{{NS['w']}}}w"
W_TYPE = f"{{{NS['w']}}}type"


def semua_tabel(dok):
    hasil = []
    for _, akar in dok.akar():
        hasil.extend(akar.iter(W_TBL))
    return hasil


def lebar_total(tbl):
    grid = tbl.find(W_TBLGRID)
    if grid is None:
        return None, None
    # Sebagian template menuliskan lebar sebagai pecahan (mis. 1275.714…),
    # jadi dibaca sebagai float dulu sebelum dibulatkan.
    total = int(sum(float(g.get(W_W) or 0) for g in grid.findall(W_GRIDCOL)))
    return grid, total


def atur(tbl, jumlah: int) -> str:
    baris = tbl.findall(W_TR)
    if not baris:
        return "tabel kosong"
    sekarang = len(baris[0].findall(W_TC))
    if jumlah == sekarang:
        return f"sudah {jumlah} kolom, tidak diubah"
    if jumlah < 2:
        return "jumlah kolom minimal 2"

    for tr in baris:
        sel = tr.findall(W_TC)
        if not sel:
            continue
        if jumlah > len(sel):
            for tambahan in range(1, jumlah - len(sel) + 1):
                tc = copy.deepcopy(sel[-1])
                # Placeholder berakhiran angka dinaikkan mengikuti urutannya,
                # sehingga {{periode_6}} jadi {{periode_7}}, {{periode_8}}, dst.
                # Tanpa ini setiap kolom baru memakai nama yang sama dan hanya
                # satu kolom yang benar-benar terisi.
                for t in tc.iter(W_T):
                    if t.text:
                        t.text = re.sub(
                            r"_(\d+)\s*\}\}",
                            lambda m: f"_{int(m.group(1)) + tambahan}}}}}",
                            t.text,
                        )
                tr.append(tc)
        else:
            for tc in sel[jumlah:]:
                tr.remove(tc)

    grid, total = lebar_total(tbl)
    if grid is not None and total:
        for g in grid.findall(W_GRIDCOL):
            grid.remove(g)
        bagi = total // jumlah
        sisa = total - bagi * jumlah
        lebar = [bagi + (sisa if i == 0 else 0) for i in range(jumlah)]
        for w in lebar:
            g = grid.makeelement(W_GRIDCOL, {})
            g.set(W_W, str(w))
            grid.append(g)
        for tr in tbl.findall(W_TR):
            for i, tc in enumerate(tr.findall(W_TC)):
                tcpr = tc.find(W_TCPR)
                if tcpr is None:
                    continue
                tcw = tcpr.find(W_TCW)
                if tcw is None:
                    continue
                tcw.set(W_W, str(lebar[min(i, jumlah - 1)]))
                tcw.set(W_TYPE, "dxa")

    return f"{sekarang} -> {jumlah} kolom"


def main() -> int:
    p = argparse.ArgumentParser(description="Ubah jumlah kolom tabel .docx")
    p.add_argument("dokumen")
    p.add_argument("--daftar", action="store_true", help="tampilkan daftar tabel")
    p.add_argument("--tabel", type=int, help="indeks tabel (lihat --daftar)")
    p.add_argument("--kolom", type=int, help="jumlah kolom yang diinginkan")
    p.add_argument("--keluaran", help="simpan ke file lain (default: ditimpa)")
    a = p.parse_args()

    dok = Docx(a.dokumen)
    tbls = semua_tabel(dok)

    if a.daftar or a.tabel is None:
        for i, t in enumerate(tbls):
            baris = t.findall(W_TR)
            kol = len(baris[0].findall(W_TC)) if baris else 0
            judul = " | ".join(
                teks_elemen(tc).strip()[:22]
                for tc in (baris[0].findall(W_TC) if baris else [])
            )
            print(f"[{i}] {len(baris)} baris x {kol} kolom : {judul}")
        return 0

    if a.kolom is None:
        p.error("--kolom wajib diisi bersama --tabel")
    if not 0 <= a.tabel < len(tbls):
        p.error(f"indeks tabel di luar jangkauan (0..{len(tbls)-1})")

    print(atur(tbls[a.tabel], a.kolom))
    keluaran = dok.simpan(a.keluaran or a.dokumen)
    print(f"Tersimpan: {keluaran}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
