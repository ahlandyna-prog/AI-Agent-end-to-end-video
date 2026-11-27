#!/usr/bin/env python3
"""Konversi angka rupiah ke format teks Indonesia.

Dipakai untuk mengisi field "Total Nilai Anggaran" / "Estimasi Jumlah Anggaran"
pada FK dan JK, yang selalu ditulis dalam format:
    Rp59.000.000,- (Lima Puluh Sembilan Juta Rupiah)

Menulis terbilang secara manual gampang salah (terutama di angka belasan,
seratus/seribu, dan ratusan juta), dan salah ketik di field ini adalah salah
satu alasan dokumen dikembalikan. Jadi selalu pakai script ini, jangan mengarang.

Pemakaian:
    python3 terbilang.py 262500000
    python3 terbilang.py 262500000 --ppn-note
    python3 terbilang.py 262500000 --format "Rp{angka},- ({terbilang})"

Sebagai modul:
    from terbilang import terbilang, rupiah, frasa_anggaran
"""

import argparse
import sys

SATUAN = [
    "", "Satu", "Dua", "Tiga", "Empat", "Lima",
    "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas",
]


def _terbilang_raw(n: int) -> str:
    """Terbilang tanpa kapitalisasi judul, mengikuti kaidah bahasa Indonesia."""
    if n < 0:
        return "minus " + _terbilang_raw(abs(n))
    if n < 12:
        return SATUAN[n].lower()
    if n < 20:
        return _terbilang_raw(n - 10) + " belas"
    if n < 100:
        return _terbilang_raw(n // 10) + " puluh" + (
            " " + _terbilang_raw(n % 10) if n % 10 else ""
        )
    if n < 200:
        return "seratus" + (" " + _terbilang_raw(n - 100) if n - 100 else "")
    if n < 1000:
        return _terbilang_raw(n // 100) + " ratus" + (
            " " + _terbilang_raw(n % 100) if n % 100 else ""
        )
    if n < 2000:
        return "seribu" + (" " + _terbilang_raw(n - 1000) if n - 1000 else "")
    if n < 1_000_000:
        return _terbilang_raw(n // 1000) + " ribu" + (
            " " + _terbilang_raw(n % 1000) if n % 1000 else ""
        )
    if n < 1_000_000_000:
        return _terbilang_raw(n // 1_000_000) + " juta" + (
            " " + _terbilang_raw(n % 1_000_000) if n % 1_000_000 else ""
        )
    if n < 1_000_000_000_000:
        return _terbilang_raw(n // 1_000_000_000) + " miliar" + (
            " " + _terbilang_raw(n % 1_000_000_000) if n % 1_000_000_000 else ""
        )
    return _terbilang_raw(n // 1_000_000_000_000) + " triliun" + (
        " " + _terbilang_raw(n % 1_000_000_000_000) if n % 1_000_000_000_000 else ""
    )


def terbilang(n: int, title_case: bool = True) -> str:
    """Ubah angka jadi teks. Dokumen FK/JK Telkom memakai Title Case."""
    teks = _terbilang_raw(int(n)).strip()
    if not teks:
        teks = "nol"
    if title_case:
        return " ".join(w.capitalize() for w in teks.split())
    return teks


def rupiah(n: int, sep: str = ".") -> str:
    """Format angka dengan pemisah ribuan.

    Contoh dokumen memakai dua gaya: titik (59.000.000) di template lama dan
    koma (59,000,000) di beberapa FK format baru. Ikuti gaya template yang
    sedang dipakai; default titik karena itu yang paling sering muncul.
    """
    return f"{int(n):,}".replace(",", sep)


def frasa_anggaran(n: int, belum_ppn: bool = False, sep: str = ".") -> str:
    """Frasa lengkap siap tempel ke field anggaran."""
    ekor = ", belum termasuk PPN" if belum_ppn else ""
    return f"Rp{rupiah(n, sep)},- ({terbilang(n)} Rupiah{ekor})"


def main() -> int:
    p = argparse.ArgumentParser(description="Terbilang rupiah untuk dokumen FK/JK")
    p.add_argument("angka", help="Nominal, boleh pakai titik/koma: 262.500.000")
    p.add_argument("--ppn-note", action="store_true",
                   help="Tambahkan ', belum termasuk PPN' di dalam kurung")
    p.add_argument("--sep", default=".", choices=[".", ","],
                   help="Pemisah ribuan (default: titik)")
    a = p.parse_args()

    bersih = a.angka.replace(".", "").replace(",", "").replace("Rp", "").strip()
    try:
        n = int(bersih)
    except ValueError:
        print(f"Bukan angka yang valid: {a.angka}", file=sys.stderr)
        return 1

    print(frasa_anggaran(n, a.ppn_note, a.sep))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
