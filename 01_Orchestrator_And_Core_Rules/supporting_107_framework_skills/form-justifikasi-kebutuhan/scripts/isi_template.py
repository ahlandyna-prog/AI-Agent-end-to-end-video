#!/usr/bin/env python3
"""Isi template .docx FK/JK dengan data dari file JSON.

Hanya memakai pustaka bawaan Python — tidak perlu memasang apa pun. Lihat
`docx_util.py` untuk alasannya.

Kenapa mengisi template, bukan menyusun dokumen dari nol:
FK dan JK adalah lampiran peraturan perusahaan. Header, footer, font, lebar
kolom, dan tata letak blok tanda tangan harus persis seperti template resmi.
Menyusun ulang lewat kode hampir selalu menghasilkan dokumen yang "mirip tapi
tidak sama". Dengan mengisi template asli, seluruh format bawaan ikut utuh —
termasuk kop Telkom, tautan ke aset, dan gambar contoh — dan yang berubah hanya
isinya.

Cara kerja
----------
1. Placeholder teks: tulis {{nama_kegiatan}} di template, isi lewat JSON.
   Penggantian dicoba dulu di dalam masing-masing <w:t> supaya format tiap
   bagian kalimat tetap utuh; kalau placeholder-nya terpecah antar run oleh
   Word, seluruh paragraf disatukan ke format run pertama.

2. Baris tabel berulang: tandai SATU baris contoh dengan {{#items}} di sel mana
   pun (biasanya digabung dengan {{items.no}} di sel pertama). Baris itu
   diduplikasi sebanyak isi list `items`, memakai field `items.<key>`.

       | {{#items}}{{items.no}} | {{items.uraian}} | {{items.satuan}} | ... |

3. Paragraf berulang: pola yang sama berlaku di luar tabel. Satu paragraf
   bertanda {{#latar_belakang}}{{latar_belakang}} diduplikasi sebanyak isi list
   `latar_belakang`. Kalau isinya teks biasa, {{nama}} berisi teks itu; kalau
   objek, pakai {{nama.field}}.

   Ini penting untuk JK: butir Latar Belakang dan Aspek Strategis memakai
   penomoran otomatis Word (a, b, c...). Menduplikasi paragrafnya membuat
   penomoran menyesuaikan sendiri — tidak terjadi kalau nomornya diketik
   sebagai teks biasa.

4. Nomor otomatis: kalau item tabel tidak punya field `no`, script mengisinya
   sendiri (1, 2, 3, ...) supaya penomoran tidak bisa loncat.

5. Penekanan dalam kalimat: tulis *miring* dan **tebal** di dalam nilai data.
   Dokumen JK asli memiringkan istilah asing (Chief Human Capital Officer,
   platform) dan menebalkan nama inisiatif strategis (LEAD FUTURE). Tanpa ini
   paragrafnya tampil rata tanpa penekanan dan terlihat berbeda dari dokumen
   yang biasa diedarkan. Bintang yang memang bagian dari teks ditulis \\*.

Daftar kosong (`[]`) menghapus paragraf atau baris bertanda itu sepenuhnya —
begitulah cara mengosongkan bagian yang tidak dipakai.

Pemakaian
---------
    python3 isi_template.py TEMPLATE.docx data.json OUTPUT.docx
    python3 isi_template.py TEMPLATE.docx --list-placeholders

Jalankan --list-placeholders dulu pada template yang belum dikenal supaya tahu
persis field apa yang tersedia; jangan menebak nama placeholder.
"""

import argparse
import copy
import json
import re
import sys
from pathlib import Path

# Jangan menulis __pycache__ ke dalam folder skill — skill ini dibagikan
# sebagai paket, dan berkas .pyc basi ikut terbawa saat dikemas ulang.
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from docx_util import (  # noqa: E402
    Docx, W_B, W_BR, W_I, W_P, W_R, W_RPR, W_T, W_TBL, W_TR, W_VAL,
    XML_SPACE, induk_dari, teks_elemen,
)

PLACEHOLDER = re.compile(r"\{\{\s*([#/]?[\w.]+)\s*\}\}")
LOOP_MARK = re.compile(r"\{\{\s*#(\w+)\s*\}\}")
MARKUP = re.compile(r"(?<!\\)\*\*(.+?)(?<!\\)\*\*|(?<!\\)\*(.+?)(?<!\\)\*", re.S)


# --------------------------------------------------------------------------
# Penekanan *miring* / **tebal**
# --------------------------------------------------------------------------

def _pecah_markup(teks):
    bagian, akhir = [], 0
    for m in MARKUP.finditer(teks):
        if m.start() > akhir:
            bagian.append((teks[akhir:m.start()], False, False))
        if m.group(1) is not None:
            bagian.append((m.group(1), True, False))
        else:
            bagian.append((m.group(2), False, True))
        akhir = m.end()
    if akhir < len(teks):
        bagian.append((teks[akhir:], False, False))
    return [(t.replace("\\*", "*"), b, i) for t, b, i in bagian if t]


def _isi_run(r, teks) -> None:
    """Tulis teks ke dalam satu run, mengubah \\n jadi ganti baris Word.

    Dipakai antara lain oleh Dasar Penggunaan pada FK pelatihan, yang isinya
    beberapa butir bernomor di dalam satu sel. Memecahnya jadi beberapa
    paragraf tidak bisa: penanda pengulangan di dalam sel akan menggandakan
    seluruh barisnya, berikut label di kolom kiri.
    """
    for anak in list(r):
        if anak.tag in (W_T, W_BR):
            r.remove(anak)
    potongan = teks.split("\n")
    for i, bagian in enumerate(potongan):
        if i:
            r.append(r.makeelement(W_BR, {}))
        t = r.makeelement(W_T, {})
        t.text = bagian
        t.set(XML_SPACE, "preserve")
        r.append(t)


def _tulis_polos(par, tnodes, teks) -> None:
    """Tulis teks tanpa penekanan; pakai run bila ada supaya \\n tetap jadi
    ganti baris."""
    peta = induk_dari(par)
    r = peta.get(tnodes[0])
    if "\n" in teks and r is not None and r.tag == W_R:
        _isi_run(r, teks)
        for t in tnodes[1:]:
            if t is not r.find(W_T):
                t.text = ""
        return
    tnodes[0].text = teks.replace("\n", " ")
    tnodes[0].set(XML_SPACE, "preserve")
    for t in tnodes[1:]:
        t.text = ""


def _tulis_bergaya(par, tnodes, teks) -> None:
    """Tulis teks ke paragraf, menerapkan penekanan bila ada penandanya."""
    bagian = _pecah_markup(teks)
    polos = len(bagian) <= 1 and not any(b or i for _, b, i in bagian)

    if polos:
        _tulis_polos(par, tnodes, teks.replace("\\*", "*"))
        return

    peta = induk_dari(par)
    r0 = peta.get(tnodes[0])
    if r0 is None or r0.tag != W_R:
        # tidak berada di dalam run biasa (mis. di dalam hyperlink) — tulis polos
        bersih = re.sub(r"(?<!\\)\*{1,2}", "", teks).replace("\\*", "*")
        _tulis_polos(par, tnodes, bersih)
        return

    induk = peta.get(r0)
    anak = list(induk)
    posisi = anak.index(r0)

    for offset, (potongan, tebal, miring) in enumerate(bagian):
        r = copy.deepcopy(r0)
        _isi_run(r, potongan)
        rpr = r.find(W_RPR)
        if rpr is None:
            rpr = r.makeelement(W_RPR, {})
            r.insert(0, rpr)
        for tag, aktif in ((W_B, tebal), (W_I, miring)):
            if aktif and rpr.find(tag) is None:
                rpr.append(rpr.makeelement(tag, {}))
            elif aktif:
                rpr.find(tag).set(W_VAL, "1")
        induk.insert(posisi + offset, r)
    induk.remove(r0)
    for t in tnodes[1:]:
        t.text = ""


# --------------------------------------------------------------------------
# Penggantian placeholder
# --------------------------------------------------------------------------

def _ambil(data, kunci):
    nilai = data
    for bagian in kunci.split("."):
        if isinstance(nilai, dict) and bagian in nilai:
            nilai = nilai[bagian]
        else:
            return None, False
    return nilai, True


def _isi_paragraf(par, data) -> bool:
    tnodes = list(par.iter(W_T))
    if not tnodes or "{{" not in "".join(t.text or "" for t in tnodes):
        return False

    def ganti(m):
        kunci = m.group(1)
        if kunci.startswith(("#", "/")):
            return ""
        nilai, ada = _ambil(data, kunci)
        if not ada:
            return m.group(0)
        return "" if nilai is None else str(nilai)

    # Tahap 1 — ganti di dalam masing-masing <w:t>, menjaga format tiap run.
    # Berkat ini paragraf "Nama Dokumen: {{nama_kegiatan}}" tetap punya label
    # biasa dengan nilai tebal-miring seperti aslinya.
    berubah = False
    for t in tnodes:
        asli = t.text or ""
        if "{{" not in asli:
            continue
        hasil = PLACEHOLDER.sub(ganti, asli)
        if hasil != asli:
            _tulis_bergaya(par, [t], hasil)
            berubah = True

    # Tahap 2 — placeholder yang terpecah antar run oleh Word.
    tnodes = list(par.iter(W_T))
    gabung = "".join(t.text or "" for t in tnodes)
    if PLACEHOLDER.search(gabung):
        baru = PLACEHOLDER.sub(ganti, gabung)
        if baru != gabung:
            _tulis_bergaya(par, tnodes, baru)
            berubah = True
    return berubah


# --------------------------------------------------------------------------
# Pengulangan
# --------------------------------------------------------------------------

def _kembangkan_baris(akar, data) -> None:
    for tbl in list(akar.iter(W_TBL)):
        for tr in list(tbl.findall(W_TR)):
            m = LOOP_MARK.search(teks_elemen(tr))
            if not m:
                continue
            nama = m.group(1)
            items = data.get(nama)
            if not isinstance(items, list):
                print(f"  ! penanda {{{{#{nama}}}}} ada di template, tapi data "
                      f"'{nama}' bukan list — baris dilewati", file=sys.stderr)
                continue

            anak = list(tbl)
            posisi = anak.index(tr)
            for i, item in enumerate(items):
                if isinstance(item, dict) and "no" not in item:
                    item = {**item, "no": i + 1}
                tr_baru = copy.deepcopy(tr)
                tbl.insert(posisi + i, tr_baru)
                konteks = {**data, nama: item}
                for par in tr_baru.iter(W_P):
                    _isi_paragraf(par, konteks)
            tbl.remove(tr)


def _kembangkan_paragraf(akar, data) -> None:
    """Dijalankan setelah baris tabel, jadi penanda di dalam baris berulang
    sudah habis dan tidak diproses dua kali."""
    peta = induk_dari(akar)
    for par in list(akar.iter(W_P)):
        m = LOOP_MARK.search(teks_elemen(par))
        if not m:
            continue
        nama = m.group(1)
        items = data.get(nama)
        if not isinstance(items, list):
            print(f"  ! penanda {{{{#{nama}}}}} ada di template, tapi data "
                  f"'{nama}' bukan list — paragraf dilewati", file=sys.stderr)
            continue

        induk = peta.get(par)
        if induk is None:
            continue
        posisi = list(induk).index(par)
        for i, item in enumerate(items):
            par_baru = copy.deepcopy(par)
            induk.insert(posisi + i, par_baru)
            _isi_paragraf(par_baru, {**data, nama: item})
        induk.remove(par)


# --------------------------------------------------------------------------

def daftar_placeholder(dok: Docx):
    hasil = []
    for nama, akar in dok.akar():
        label = "body" if nama.endswith("document.xml") else nama.split("/")[-1]
        for par in akar.iter(W_P):
            for m in PLACEHOLDER.finditer(teks_elemen(par)):
                hasil.append((label, m.group(1)))
    return hasil


def isi(template: Path, data: dict, keluaran: Path) -> int:
    dok = Docx(template)

    for _, akar in dok.akar():
        _kembangkan_baris(akar, data)
    for _, akar in dok.akar():
        _kembangkan_paragraf(akar, data)
    for _, akar in dok.akar():
        for par in akar.iter(W_P):
            _isi_paragraf(par, data)

    dok.simpan(keluaran)

    sisa = sorted(set(daftar_placeholder(Docx(keluaran))))
    if sisa:
        print("Placeholder belum terisi — lengkapi datanya:", file=sys.stderr)
        for lokasi, kunci in sisa:
            print(f"  - {{{{{kunci}}}}} di {lokasi}", file=sys.stderr)
    return len(sisa)


def main() -> int:
    p = argparse.ArgumentParser(description="Isi template FK/JK dari data JSON")
    p.add_argument("template")
    p.add_argument("data", nargs="?")
    p.add_argument("keluaran", nargs="?")
    p.add_argument("--list-placeholders", action="store_true")
    a = p.parse_args()

    if a.list_placeholders:
        daftar = sorted(set(daftar_placeholder(Docx(a.template))))
        for lokasi, kunci in daftar:
            print(f"{{{{{kunci}}}}}\t{lokasi}")
        if not daftar:
            print("(tidak ada placeholder tersisa)")
        return 0

    if not (a.data and a.keluaran):
        p.error("butuh argumen data.json dan OUTPUT.docx")

    data = json.loads(Path(a.data).read_text(encoding="utf-8"))
    sisa = isi(Path(a.template), data, Path(a.keluaran))
    print(f"Tersimpan: {a.keluaran}")
    return 1 if sisa else 0


if __name__ == "__main__":
    raise SystemExit(main())
