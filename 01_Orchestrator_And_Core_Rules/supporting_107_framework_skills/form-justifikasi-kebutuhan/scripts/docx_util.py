#!/usr/bin/env python3
"""Utilitas .docx memakai pustaka bawaan Python saja.

Kenapa tidak pakai python-docx:
skill ini dipakai di lingkungan yang berbeda-beda, dan tidak semuanya punya
python-docx terpasang atau akses internet untuk memasangnya. Standar Agent
Skills tidak menyediakan cara mendeklarasikan paket Python, jadi satu-satunya
jaminan adalah tidak bergantung pada paket luar sama sekali.

File .docx sebenarnya arsip zip berisi XML. Yang dibutuhkan skill ini —
mengganti teks dan menggandakan baris tabel — semuanya bisa dikerjakan dengan
`zipfile` dan `xml.etree.ElementTree` yang selalu ada di Python.

Satu jebakan yang ditangani di sini: ElementTree secara bawaan menulis ulang
awalan namespace jadi ns0, ns1, dan seterusnya. Word menolak dokumen semacam
itu karena atribut seperti mc:Ignorable="w14 wp14" menunjuk awalan yang tidak
lagi ada. Karena itu seluruh deklarasi xmlns pada elemen akar dibaca dulu dan
didaftarkan ulang sebelum penulisan, sehingga dokumen keluar dengan awalan yang
sama persis seperti aslinya.
"""

import re
import shutil
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

NS = {
    "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
}

W_P = f"{{{NS['w']}}}p"
W_TBL = f"{{{NS['w']}}}tbl"
W_TR = f"{{{NS['w']}}}tr"
W_TC = f"{{{NS['w']}}}tc"
W_T = f"{{{NS['w']}}}t"
W_BR = f"{{{NS['w']}}}br"
W_R = f"{{{NS['w']}}}r"
W_RPR = f"{{{NS['w']}}}rPr"
W_B = f"{{{NS['w']}}}b"
W_I = f"{{{NS['w']}}}i"
W_VAL = f"{{{NS['w']}}}val"
XML_SPACE = "{http://www.w3.org/XML/1998/namespace}space"

DEKLARASI = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n'
_XMLNS = re.compile(r'xmlns:([A-Za-z0-9_.-]+)\s*=\s*"([^"]+)"')


def _tag_akar(xml_teks: str) -> str:
    """Potongan tag elemen akar, melewati deklarasi <?xml ...?> di depannya.

    Deklarasi itu juga diakhiri '>', jadi mencari '>' pertama akan berhenti di
    sana dan tidak pernah sampai ke deklarasi xmlns yang sesungguhnya.
    """
    posisi = 0
    while True:
        mulai = xml_teks.find("<", posisi)
        if mulai == -1:
            return ""
        if xml_teks[mulai + 1:mulai + 2] in ("?", "!"):
            posisi = xml_teks.find(">", mulai) + 1
            continue
        selesai = xml_teks.find(">", mulai)
        return xml_teks[mulai:selesai + 1] if selesai != -1 else xml_teks[mulai:]


def _daftarkan_namespace(xml_teks: str) -> int:
    """Pertahankan awalan namespace asli agar Word tetap mau membuka file.

    Tanpa ini ElementTree menulis ulang semua awalan jadi ns0, ns1, dan
    seterusnya. LibreOffice masih mau membukanya, tapi atribut seperti
    mc:Ignorable jadi menunjuk awalan yang tidak ada lagi — persis jenis
    kerusakan yang baru ketahuan saat dokumen dibuka di Word oleh orang lain.
    """
    jumlah = 0
    for awalan, uri in _XMLNS.findall(_tag_akar(xml_teks)):
        try:
            ET.register_namespace(awalan, uri)
            jumlah += 1
        except ValueError:
            pass
    return jumlah


class Docx:
    """Satu berkas .docx yang terbuka, dengan bagian-bagian XML-nya."""

    # Bagian yang mungkin memuat teks: isi utama plus semua header/footer.
    POLA_BAGIAN = re.compile(r"^word/(document|header\d*|footer\d*)\.xml$")

    def __init__(self, path):
        self.path = Path(path)
        with zipfile.ZipFile(self.path) as z:
            self.isi = {n: z.read(n) for n in z.namelist()}
            self.urutan = list(z.namelist())

        self.bagian = {}
        self.tag_akar = {}
        terdaftar = 0
        for nama, data in self.isi.items():
            if not self.POLA_BAGIAN.match(nama):
                continue
            teks = data.decode("utf-8")
            terdaftar += _daftarkan_namespace(teks)
            self.tag_akar[nama] = _tag_akar(teks)
            self.bagian[nama] = ET.fromstring(teks)

        if self.bagian and terdaftar == 0:
            raise RuntimeError(
                f"{self.path.name}: tidak ada deklarasi xmlns yang terbaca. "
                "Menyimpan dalam kondisi ini akan mengganti semua awalan "
                "namespace jadi ns0 dan berpotensi merusak dokumen di Word."
            )

    def akar(self):
        """Elemen akar tiap bagian, isi utama lebih dulu."""
        utama = [n for n in self.bagian if n == "word/document.xml"]
        lain = sorted(n for n in self.bagian if n not in utama)
        for nama in utama + lain:
            yield nama, self.bagian[nama]

    def simpan(self, tujuan=None) -> Path:
        tujuan = Path(tujuan or self.path)
        for nama, akar in self.bagian.items():
            badan = ET.tostring(akar, encoding="unicode")
            # ElementTree hanya menuliskan namespace yang benar-benar terpakai,
            # sehingga belasan deklarasi lain di elemen akar ikut hilang. Isinya
            # memang tidak memakai deklarasi itu sekarang, tapi Word menyimpan
            # sebagiannya untuk fitur yang baru muncul saat dokumen diedit.
            # Tag akar aslinya dipasang kembali apa adanya supaya dokumen tetap
            # selengkap sebelumnya.
            asli = self.tag_akar.get(nama)
            if asli:
                dibuat = _tag_akar(badan)
                if dibuat and dibuat != asli:
                    badan = badan.replace(dibuat, asli, 1)
            self.isi[nama] = (DEKLARASI + badan).encode("utf-8")

        sementara = tujuan.with_suffix(tujuan.suffix + ".tmp")
        with zipfile.ZipFile(sementara, "w", zipfile.ZIP_DEFLATED) as z:
            for nama in self.urutan:
                z.writestr(nama, self.isi[nama])
        shutil.move(str(sementara), str(tujuan))
        return tujuan


# --------------------------------------------------------------------------
# Bantuan penelusuran
# --------------------------------------------------------------------------

def teks_elemen(el) -> str:
    return "".join(t.text or "" for t in el.iter(W_T))


def induk_dari(akar):
    """Peta anak -> induk. ElementTree tidak menyimpannya seperti lxml."""
    return {anak: bapak for bapak in akar.iter() for anak in bapak}
