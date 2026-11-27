# Daftar placeholder & bentuk data JSON

Dua template di `assets/` sudah berisi penanda `{{...}}`. File ini menjelaskan
apa yang diisi ke masing-masing. Contoh lengkap yang bisa langsung dijalankan
ada di `assets/contoh-data-fk.json` dan `assets/contoh-data-jk.json` — cara
tercepat memulai adalah menyalin salah satunya lalu mengganti isinya.

Kalau ragu, jangan menebak: jalankan
`python3 scripts/isi_template.py assets/template-jk.docx --list-placeholders`.

Penekanan dalam kalimat: tulis `*miring*` dan `**tebal**` di dalam nilai teks.
Dokumen asli memiringkan istilah asing (*platform*, *Reskill/Upskill*) dan
menebalkan nama inisiatif strategis (**LEAD FUTURE**). Tanpa itu paragrafnya
tampil rata tanpa penekanan dan terlihat berbeda dari dokumen yang biasa
diedarkan.

---

## template-fk.docx

| Placeholder | Isi |
|---|---|
| `unit_kerja` | School of Go-To-Market |
| `nomor_akun` | `T752E25/51505001/6817BI` |
| `nama_kegiatan` | dipakai di blok identitas **dan** judul tabel Data Kebutuhan |
| `total_anggaran` | hasil `terbilang.py`, mis. `Rp18,000,000,- (Delapan Belas Juta Rupiah)` |
| `saat_penggunaan` | `Triwulan 2 2026` |
| `dasar_penggunaan` | satu paragraf, lihat kalimat baku di `data-tetap.md` |
| `items` | list; tiap item: `nama`, `satuan`, `frekuensi`, `kuantitas`, `harga_satuan`, `total_harga` (`no` diisi otomatis) |
| `total_angka` | angka total tanpa "Rp", mis. `18,000,000` |
| `kota_tanggal` | `Bandung, 2 Juni 2026` |
| `jabatan_pengaju` / `nama_pengaju` / `nik_pengaju` | blok kiri atas |
| `jabatan_pemroses` / `nama_pemroses` / `nik_pemroses` | blok kanan atas |
| `jabatan_penyetuju` / `nama_penyetuju` / `nik_penyetuju` | blok tengah bawah |

FK format baru memakai pemisah ribuan **koma** (`18,000,000`). Panggil
`terbilang.py --sep ,` supaya konsisten.

---

## template-fk-sppd.docx

Varian FK untuk SPPD dan penyelenggaraan pelatihan. Blok identitas dan blok
tanda tangannya sama persis dengan `template-fk.docx`; yang berbeda hanya tabel
Data Kebutuhan — 8 kolom dengan **dua** kolom satuan:

`No | Nama Barang/Jasa | Qty | Satuan | Freq | Satuan | Harga Satuan | Total Harga`

Bentuk ini perlu karena satu item punya dua dimensi berbeda satuan: "5 orang ×
1 event", "5 peserta × 4,5 hari". Total Harga = Qty × Freq × Harga Satuan.

| Placeholder | Isi |
|---|---|
| `items` | list; tiap item: `nama`, `qty`, `satuan_qty`, `freq`, `satuan_freq`, `harga_satuan`, `total_harga` |
| `dasar_penggunaan` | satu teks; pisahkan butir dengan `\n` (lihat di bawah) |

Sisanya identik dengan `template-fk.docx`.

**Baris pengelompokan** ("Biaya SPPD peserta", "Biaya Penyelenggaraan") bukan
sel ter-merge — cukup satu item dengan kolom selain `no` dan `nama` diisi string
kosong:

```json
{"no": "1", "nama": "Biaya SPPD peserta (Bandung -> Jakarta)",
 "qty": "", "satuan_qty": "", "freq": "", "satuan_freq": "",
 "harga_satuan": "", "total_harga": ""}
```

Item di bawahnya memakai `"no": ""` supaya penomoran tidak ikut jalan. Perhatikan
bedanya: field `no` yang **tidak ada** akan diisi otomatis 1, 2, 3; field `no`
yang ada tapi berisi string kosong dibiarkan kosong. Untuk tabel bertingkat
seperti ini, selalu tulis `no` secara eksplisit di semua baris.

**Dasar Penggunaan berbutir.** FK pelatihan menuliskannya sebagai daftar
bernomor, bukan satu kalimat. Pisahkan dengan `\n` di dalam satu nilai:

```json
"dasar_penggunaan": "1. Menunjuk Nota Dinas ...\n2. Terminal Learning Objective (TLO) ...\n3. Pelatihan dilakukan secara offline"
```

Jangan memakai penanda pengulangan `{{#...}}` di dalam sel tabel: penanda itu
menggandakan seluruh **barisnya**, sehingga label di kolom kiri ikut terulang.
Pemisahan dengan `\n` berlaku di mana pun, termasuk di luar tabel.

---

## template-jk.docx

### Blok identitas

`nomor_wbs` (boleh kosong), `estimasi_anggaran`, `tahun_anggaran`,
`akun_anggaran`, `nama_kegiatan`, `jenis_kebutuhan`,
`pusat_pertanggungjawaban`.

`nama_kegiatan` muncul di tiga tempat: judul dokumen, blok identitas, dan baris
Nama Dokumen pada Lembar Persetujuan. Cukup diisi sekali.

### Bagian I–III (paragraf berulang)

| Placeholder | Bentuk |
|---|---|
| `latar_belakang` | list teks → jadi butir a, b, c, … |
| `latar_belakang_sub` | list teks → sub-butir bertanda "-" di bawah butir terakhir; isi `[]` kalau tidak perlu |
| `aspek_strategis` | list teks → butir 1, 2, 3, … |
| `aspek_bisnis` | list teks → butir 1, 2, 3, … |

Penomorannya otomatis dari Word, jadi jangan mengetik "a." atau "1." di dalam
teksnya — nanti dobel.

### IV. Spesifikasi Teknik

| Placeholder | Bentuk |
|---|---|
| `spesifikasi_pengantar` | satu kalimat pengantar |
| `catatan_pengantar` | kalimat pembuka blok Catatan |
| `catatan` | list teks → butir bertanda "·"; isi `[]` kalau tidak perlu |

**Tabel spesifikasinya sendiri tidak punya placeholder — dan itu disengaja.**

Tabel 11 baris itu adalah ketentuan baku produksi video learning: kategori
video, subtitle, voice over, bumper, watermark, logo, requirement video lecture,
script & storyboard, dan format deliverable. Isinya sama di setiap JK video
learning, jadi ia ikut apa adanya dari template — **lengkap dengan 5 tautan
Google Drive ke aset resmi** (bumper, watermark, logo, sheet script, contoh
video) **dan 2 gambar contoh** (contoh subtitle, letak watermark). Tautan dan
gambar itu bagian dari ketentuan, bukan sisa dokumen lama, dan hilangnya akan
membuat mitra kehilangan rujukan aset.

Itu juga alasan tabel ini tidak dijadikan baris berulang: tiap barisnya berbeda
jenis — sebagian bertautan, sebagian bergambar, sebagian teks biasa — sehingga
menggandakan satu baris contoh justru akan menyalin tautan dan gambar ke baris
yang tidak ada hubungannya.

**Kalau kebutuhannya bukan video learning**, isi tabel ini tidak relevan dan
harus diganti. Cara paling aman: kerjakan pada salinan template, buang baris
yang tidak terpakai, lalu susun ulang isinya. Pakai `docx_util.py` yang sudah
ada di `scripts/` supaya tidak perlu paket tambahan:

```python
import sys
sys.path.insert(0, 'scripts')
from docx_util import Docx, W_TBL, W_TR

dok = Docx('/tmp/jk-kerja.docx')
_, badan = next(dok.akar())
tabel = list(badan.iter(W_TBL))[1]          # tabel spesifikasi
for tr in tabel.findall(W_TR)[1:]:          # sisakan baris judul
    tabel.remove(tr)
dok.simpan()
```

Setelah itu barisnya disusun ulang sesuai kebutuhan. Untuk pengadaan yang bukan
produksi video, sering lebih rapi menuliskan spesifikasi sebagai uraian
bernarasi (Tujuan → Output → Standar Referensi → Persyaratan) seperti dijelaskan
di `struktur-jk.md`, dan tabelnya dihapus sekalian.

### V. Volume Kebutuhan

Tabel biayanya 7 kolom dan **judul kolomnya ikut bisa diganti**, supaya template
yang sama bisa dipakai untuk jenis kebutuhan berbeda:

| Placeholder | Isi |
|---|---|
| `volume_pengantar` | mis. `Adapun detail kebutuhan terlampir:` |
| `kolom_2` … `kolom_7` | judul kolom ke-2 sampai ke-7 (kolom 1 selalu "No") |
| `items` | list objek dengan `kolom_2` … `kolom_7` (`no` otomatis) |
| `grand_total` | angka total, mis. `262.500.000` |

Judul kolom yang sudah terbukti dipakai:

- **Video learning:** Kompetensi · Level · Modul / Judul Video · Estimasi Durasi (menit) · Harga Satuan (Rp) · Total (Rp)
- **Jasa/pengembangan umum:** Kegiatan · Vol · Unit · Keterangan · Harga Satuan (Rp) · Total (Rp)

Kalau butuh jumlah kolom yang berbeda, ubah dulu salinan templatenya dengan
`scripts/atur_kolom.py` (lihat bagian bawah file ini). Jangan memaksakan data ke
kolom yang tidak cocok — lebih baik jumlah kolomnya yang menyesuaikan.

### VI. Rencana Pelaksanaan

| Placeholder | Isi |
|---|---|
| `rencana_pengantar` | periode dan durasi pelaksanaan |
| `periode_1` … `periode_6` | judul kolom, mis. `Minggu-1` … `Minggu-6` |
| `timeline_label` | label baris, mis. `Target Jumlah Video (kumulatif)` |
| `target_1` … `target_6` | nilai target per periode |

Tabel lini masa bawaannya 1 kolom label + 6 kolom periode. Pelaksanaan yang
lebih panjang atau lebih pendek ditangani `scripts/atur_kolom.py` (di bawah).

### VII–IX

`distribusi_penggunaan`, `posisi_persediaan`, `anggaran_paragraf`,
`cost_center`, `gl_account`, `code_activity`.

Tiga yang pertama punya kalimat baku di `data-tetap.md`.

### X. Penutup

Tidak ada placeholder — dua paragraf pernyataannya tetap di template dan memang
tidak boleh diubah.

### XI. Lembar Persetujuan

`penandatangan` — list objek berisi `uraian` (mis. `Dibuat oleh:`), `nama`,
`nik`, `jabatan`. Barisnya bertambah sendiri sesuai jumlah penandatangan, jadi
JK dengan tiga pemeriksa cukup diisi dengan lima entri.

Kolom TANGGAL dan TANDA TANGAN sengaja dibiarkan kosong karena diisi oleh
sistem tanda tangan digital.

---

## Mengubah jumlah kolom tabel

Dua tabel JK punya jumlah kolom tetap: tabel biaya (7) dan tabel lini masa
(7 = 1 label + 6 periode). Kalau kebutuhannya tidak pas — pelaksanaan 8 minggu,
misalnya — salin templatenya lalu ubah:

```bash
cp assets/template-jk.docx /tmp/jk-8minggu.docx
python3 scripts/atur_kolom.py /tmp/jk-8minggu.docx --daftar      # lihat indeksnya
python3 scripts/atur_kolom.py /tmp/jk-8minggu.docx --tabel 3 --kolom 9
```

Kolom baru menggandakan kolom terakhir lengkap dengan formatnya, dan placeholder
berakhiran angka ikut dinaikkan sendiri (`{{periode_6}}` → `{{periode_7}}`,
`{{periode_8}}`), jadi tinggal menambahkan `periode_7`, `target_7`, dan
seterusnya ke data. Lebar kolom dibagi rata dalam lebar tabel semula sehingga
tidak melebar keluar margin.

Jangan mengubah file di dalam `assets/` — selalu bekerja pada salinan, supaya
template aslinya tetap bersih untuk dokumen berikutnya.

Yang tidak ditangani script ini: mengubah bentuk tabel lini masa jadi matriks
kegiatan × minggu dengan sel diarsir. Itu perlu diedit di Word.

---

## Yang sudah disesuaikan dari dokumen sumber

Empat hal diubah saat template dibuat, semuanya disengaja:

1. **Penomoran romawi.** Template asal memberi PENUTUP nomor XI dan LEMBAR
   PERSETUJUAN nomor XII, sehingga melompati X. Sekarang jadi X dan XI.
2. **Baris tabel tidak lagi boleh terbelah antar halaman** (`cantSplit`), dan
   judul Lembar Persetujuan menempel pada tabelnya. Tanpa ini, dokumen yang
   isinya lebih panjang atau lebih pendek bisa memotong tabel tanda tangan di
   tengah baris. Tampilan tidak berubah selama isinya muat.
3. **Tabel spesifikasi teknik dipertahankan utuh** sebagai isi bawaan template,
   berikut 5 tautan ke aset resmi dan 2 gambar contohnya — bukan dijadikan baris
   berulang. Alasannya ada di bagian IV di atas.
4. **Butir Catatan dibuat rata kiri.** Sebelumnya rata kanan-kiri dan diawali
   tab, sehingga butir sebaris yang panjangnya mendekati lebar halaman
   direnggangkan sampai spasi antar katanya hilang. Hal yang sama diterapkan ke
   sel Dasar Penggunaan pada varian SPPD, yang isinya daftar berbutir.
