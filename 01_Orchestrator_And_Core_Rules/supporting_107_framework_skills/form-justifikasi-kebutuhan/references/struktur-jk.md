# Justifikasi Kebutuhan (JK) — struktur & cara mengisi

Dasar: Lampiran III Peraturan Direktur Keuangan dan Manajemen Risiko
PT Telkom Indonesia Tbk No. PR.324.00/r.00/HK240/COP-K0E00000/2025,
4 Agustus 2025, perihal Pedoman Pelaksanaan Pengadaan.

Dipakai untuk kebutuhan **di atas Rp100.000.000**.

JK adalah dokumen argumentatif: pembacanya perlu diyakinkan bahwa pengeluaran
sebesar ini perlu, selaras dengan strategi perusahaan, dan sudah dipikirkan
sampai ke rencana pelaksanaannya. Jadi bobot pekerjaan ada di bagian I–IV, bukan
di tabel biaya.

---

## Blok identitas (sebelum bagian I)

| Field | Isi |
|---|---|
| Nomor WBS | Sering dikosongkan saat pengajuan. Biarkan kosong kalau pengguna tidak punya. |
| Estimasi Jumlah Anggaran | `Rp262.500.000,- (… Rupiah, belum termasuk PPN)` — pakai `scripts/terbilang.py` |
| Tahun Anggaran | mis. 2026 |
| Akun Anggaran | `T752E25/51505001/58192F` |
| Nama Kegiatan | sama persis dengan judul dokumen |
| Jenis Kebutuhan | `Barang dan/atau Jasa` |
| Pusat Pertanggungjawaban | School of Go-To-Market |

Judul dokumen: `JUSTIFIKASI KEBUTUHAN` lalu nama kegiatan di baris berikutnya.

---

## I. LATAR BELAKANG

Berisi **dasar formal**, bukan cerita. Susun sebagai daftar berhuruf (a, b, c, d)
yang masing-masing menunjuk satu pijakan: peraturan, SK, nota dinas, program
prioritas, atau keputusan forum. Butir terakhir biasanya menjelaskan tujuan
konkret dari kebutuhan yang diajukan.

Pola yang dipakai di dokumen asli:

> a. Program Prioritas CHCO (Chief Human Capital Officer) Tahun 2026, khususnya
>    inisiatif Integrated Reskill/Upskill dalam agenda transformasi Telkom Group
>    (InfraCo, B2B ICT, dan HoldCo), yang direncanakan akan dilaksanakan pada
>    Triwulan III 2026 dengan pendekatan Hyper Personalized Learning (HPL);
> b. Penetapan peran Customer interface & Competency Owner di Telkom Corpu Masa
>    Transisi sesuai dengan Nota Dinas SGM C.Tel.83/UM 000/TCU-A1000000/2026 pada
>    tanggal 11 Maret 2026;
> c. Persiapan implementasi HPL pada tahap MVP 2 …;
> d. Tujuan dari pengembangan … untuk memenuhi kebutuhan … yang kontennya merujuk
>    pada Direktori Kompetensi 11, yaitu: …

Tanda baca: tiap butir diakhiri titik koma, butir terakhir titik.

**Jangan mengarang nomor SK, nota dinas, atau peraturan.** Kalau pengguna
menyebut ada dasar surat tapi tidak ingat nomornya, tulis penanda jelas seperti
`[Nomor Nota Dinas — mohon dilengkapi]` supaya ketahuan saat review, bukan
nomor karangan yang terlihat meyakinkan.

## II. ASPEK STRATEGIS

Daftar bernomor (1, 2, 3, 4) yang mengaitkan kegiatan dengan strategi
perusahaan berlapis: CSS korporat → HCM → Telkom CorpU. Rujukan yang berlaku
ada di `data-tetap.md` bagian 6 — periksa periodenya cocok dengan tahun anggaran.

Tiap butir: sebut nama inisiatif strategisnya, lalu bagaimana kegiatan ini
mendukungnya. Satu-dua kalimat cukup.

## III. ASPEK BISNIS

Manfaat konkret bagi perusahaan bila kegiatan dijalankan. Ini bagian yang
paling sering menentukan apakah usulan lolos, jadi hindari klaim umum
("meningkatkan kualitas SDM"). Yang efektif di dokumen yang disetujui:
efisiensi biaya operasional, potensi revenue stream baru, kecepatan
time-to-market, kualitas pengambilan keputusan berbasis data, kesiapan
menghadapi program yang sudah dijadwalkan.

Kalau angka manfaatnya tidak diketahui, jelaskan mekanismenya — jangan
menyebutkan persentase penghematan yang tidak punya dasar.

## IV. SPESIFIKASI TEKNIK

Bagian terpanjang. Untuk tiap lingkup pekerjaan, uraikan:

- **Tujuan** — apa yang dihasilkan dan untuk apa
- **Output** — daftar deliverable yang bisa dihitung
- **Standar Referensi** — dokumen/kerangka acuan (mis. Direktori Kompetensi 11,
  Panduan Penyusunan Modul Telkom CorpU, OECD AI Literacy Framework)
- **Persyaratan Kualifikasi Pelaksana** — kualifikasi minimal mitra
- **Persyaratan luaran (deliverables requirement)** — daftar syarat yang harus
  dipenuhi, termasuk batas jumlah revisi
- **Hasil Akhir** — satu paragraf penutup lingkup tersebut

Untuk kebutuhan produksi video learning, spesifikasi teknik tidak berbentuk
uraian melainkan tabel atribut, dan **tabel itu sudah tersedia utuh di
`assets/template-jk.docx`** — 11 baris ketentuan baku (kategori video, subtitle,
voice over, bumper, watermark, logo, requirement, script & storyboard,
deliverable) lengkap dengan tautan ke aset resmi di Google Drive dan gambar
contohnya. Biarkan apa adanya; itu memang standar yang sama di setiap dokumen.
Yang perlu diperiksa hanya apakah ada ketentuan yang berubah sejak dokumen
terakhir.

Untuk kebutuhan **selain** produksi video, tabel itu tidak relevan — ganti
dengan uraian bernarasi mengikuti kerangka Tujuan → Output → Standar Referensi →
Persyaratan di atas. Caranya ada di `placeholder.md`.

Bagian ini yang jadi lampiran teknis saat pengadaan berjalan, jadi apa pun yang
tidak ditulis di sini sulit dituntut ke vendor belakangan. Dorong pengguna
melengkapi batas revisi dan kriteria penerimaan.

## V. VOLUME KEBUTUHAN

Dua tabel, berurutan:

**Tabel 1 — volume:** `No | Kegiatan | Qty | Satuan | Vol | Unit | Keterangan`
**Tabel 2 — estimasi biaya:** `No | Kegiatan | Vol | Unit | Keterangan | Harga Satuan (Rp) | Total (Rp)`

Untuk kebutuhan video learning, tabel biaya berbentuk:
`No | Kompetensi | Level | Modul / Judul Video | Estimasi Durasi (menit) | Harga Satuan (Rp) | Total (Rp)`

Kalau ada beberapa lingkup pekerjaan, beri baris **Sub Total** per lingkup dan
**Grand Total** di akhir. Grand Total wajib sama dengan Estimasi Jumlah Anggaran
di blok identitas — ini kesalahan yang paling sering terjadi dan paling mudah
dicegah dengan menghitung ulang, bukan menyalin.

## VI. RENCANA PELAKSANAAN

Kalimat pembuka berisi periode dan durasi ("direncanakan dilakukan pada
Triwulan II-2026 hingga Triwulan III-2026, dengan estimasi pelaksanaan selama
6 minggu"), lalu tabel lini masa. Dua bentuk yang dipakai:

- matriks kegiatan × minggu dengan sel diarsir, atau
- baris target kumulatif per minggu (mis. target jumlah video: 5, 11, 17, 23, 29, 35)

Bentuk kedua lebih cocok untuk pekerjaan produksi bertahap.

## VII. DISTRIBUSI PENGGUNAAN

Satu kalimat, lihat kalimat baku di `data-tetap.md`.

## VIII. POSISI PERSEDIAAN

Satu kalimat: persediaan internal tidak tersedia.

## IX. ANGGARAN

Nominal (angka + terbilang) + kalimat validasi ketersediaan anggaran, lalu
rincian Cost Center / GL Account / Code Activity.

## X. PENUTUP/ PERNYATAAN

Dua paragraf baku — salin persis dari `data-tetap.md`.

> **Catatan penomoran:** pada dua JK yang sudah ditandatangani, penomoran
> melompat dari IX langsung ke XI, sehingga Penutup bernomor XI dan Lembar
> Persetujuan XII. Pengguna sudah memastikan itu salah ketik yang terbawa, jadi
> gunakan penomoran urut: Penutup = **X**, Lembar Persetujuan = **XI**.

## XI. LEMBAR PERSETUJUAN

Baris `Nama Dokumen : [nama kegiatan]`, lalu tabel:

`URAIAN | NAMA/ NIK | JABATAN | TANGGAL | TANDA TANGAN`

Baris: **Dibuat oleh** → satu atau beberapa **Diperiksa oleh** → **Disetujui oleh**.
Kolom tanggal dan tanda tangan dibiarkan kosong (diisi sistem tanda tangan
digital). Susunan default ada di `data-tetap.md`.

Dua hal yang sering dikira ada padahal tidak:

- **JK tidak punya baris kota dan tanggal.** Tanggalnya datang dari sistem tanda
  tangan digital. Yang punya baris `Bandung, 2 Juni 2026` hanya FK. Jadi jangan
  menanyakan kota untuk JK.
- Nilai `Nama Dokumen` cukup nama kegiatannya saja. JK generasi lama memang
  menuliskan awalan "Justifikasi Kebutuhan", tapi dua JK terbaru tidak.
