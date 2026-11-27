# Riset sumber dari course plan

Dipakai bila pengguna **tidak menyerahkan material sumber**, atau material sumbernya
tidak menutup semua topik. Input utamanya adalah course plan dari skill
`instructional-design-addie` (JSON atau .xlsx): satu course = satu key behaviour =
satu modul berisi tepat 3 topik.

Tujuan riset bukan mengumpulkan sebanyak mungkin tautan. Tujuannya menghasilkan
**bahan yang bisa diaudit**: setiap poin isi modul bisa ditelusuri ke sumber yang
benar-benar dibuka, beserta kutipan pendek sebagai bukti.

## 1. Ambil kebutuhan dari course plan

Untuk course yang diminta, catat:

- kode & nama kompetensi, level (1–5), key behaviour (verbatim)
- judul course dan ELO course
- untuk tiap topik: `title`, `tlo`, `core_information`, `key_points`, `key_terms`,
  `example_context`, `reference_suggestion`

`key_points` dan `key_terms` adalah daftar hal yang **wajib** ditopang sumber.
`core_information` adalah arah isi, **bukan** sumber. Jangan menyalinnya ke modul
seolah-olah itu fakta terverifikasi.

## 2. Aturan sumber (ditetapkan Dony, Learning Development CorpU)

| Boleh | Batas |
|---|---|
| Buku | Terbit **≤ 5 tahun** dari tahun berjalan |
| Jurnal / publikasi penelitian / prosiding | ≤ 5 tahun |
| Artikel (media kredibel, asosiasi profesi, lembaga standar, pemerintah) | ≤ 5 tahun |
| Dokumentasi resmi pemilik teknologi (mis. dokumentasi PostgreSQL, Microsoft Learn) | Versi yang berlaku |

| Hindari | Pengecualian |
|---|---|
| Blog vendor | Boleh bila teknologinya **hanya dimiliki vendor itu** (produk proprietary). Tulis alasannya di `pengecualian`. |
| Wikipedia | Tidak dipakai. Boleh dibaca untuk mencari sumber primernya, lalu sumber primernya yang dikutip. |
| Konten tanpa penulis/lembaga dan tanpa tanggal | Tidak dipakai |

- **Pengetahuan umum tidak perlu disitasi**, terutama konsep dasar yang
  referensinya sudah sangat tua (mis. definisi dasar yang ada di semua buku teks).
  Jangan memaksakan sitasi lama hanya supaya ada referensi.
- Standar internasional (ISO, NIST, dsb.) dipakai edisi yang berlaku. Kalau edisi
  berlakunya lebih tua dari 5 tahun, boleh dipakai dengan `pengecualian: "edisi
  standar yang masih berlaku"`.
- Tahun acuan = tahun berjalan. `periksa_naskah.py` menolak referensi lebih tua
  dari batas itu kecuali diberi alasan `pengecualian`.

## 3. Cara mencari

Per topik, lakukan pencarian terarah dari `key_points` dan `key_terms`. Beberapa
pola kueri yang biasanya efektif:

- `"<key term>" <konteks> filetype:pdf 2022..2026` (laporan/jurnal)
- `<key term> site:<lembaga standar atau dokumentasi resmi>`
- `<key term> telecommunication OR telco case study` untuk contoh konteks telco
- judul buku terbaru: `<topik> book 2023 OR 2024 OR 2025`

Kalau alat pencarian tidak tersedia, **jangan** mengisi dari ingatan. Hentikan
riset, laporkan ke pengguna, dan minta material sumber.

## 4. Aturan verifikasi (tidak boleh dilanggar)

1. **Hanya sumber yang benar-benar dibuka** (dibaca isinya lewat fetch/unduh)
   yang boleh dicantumkan. Hasil pencarian yang hanya dilihat judulnya tidak cukup.
2. Setiap sumber dicatat: penulis/lembaga, tahun, judul, jenis, URL (https),
   tanggal akses.
3. Setiap poin isi yang bersumber diberi **kutipan pendek (≤ 25 kata)** dari
   sumber sebagai bukti, plus lokasinya (bab/halaman/bagian) kalau ada.
   **Hati-hati dengan alat baca web yang meringkas halaman** (mis. WebFetch):
   kalimat yang dikembalikannya bisa berupa ringkasan atau potongan yang
   disambung, bukan kutipan persis. Minta kalimat verbatim secara eksplisit, dan
   kalau teks mentah tidak bisa dicek, tandai kutipan itu `(dari ringkasan alat,
   perlu dicek)` di dokumen riset. Metadata (judul, penulis, tahun, jurnal,
   volume) tetap wajib dicek dari halaman sumbernya.
4. Kalau sebuah `key_point` tidak menemukan sumber yang memenuhi aturan, tulis
   terang-terangan di dokumen riset: *"Belum ditemukan sumber yang memenuhi
   aturan untuk poin ini"*. Jangan menambalnya dengan pengetahuan umum yang
   disajikan seolah bersumber.
5. Angka, statistik, dan nama produk disalin persis dari sumber. Angka yang
   hanya ada di satu sumber non-primer diberi catatan.
6. Jangan mengarang judul buku, penulis, DOI, URL, atau tahun. Sitasi yang tidak
   lengkap ditandai `[Referensi - mohon dilengkapi]`.

## 5. Dokumen riset (selalu dibuat, semua level)

Simpan sebagai `riset-<kode course>-M<nomor modul>.md`, misalnya
`riset-TC119-L3-C03-M1.md`. Dokumen ini dipakai reviewer (L3–L5) dan tetap
disimpan untuk audit (L1–L2). Bentuknya:

```markdown
# Dokumen Riset - <kode course> Modul <n>: <judul modul>
Kompetensi: <kode> <nama> | Level <n> | Key behaviour: <verbatim>
Tanggal riset: <tanggal> | Status: BELUM DIREVIEW

## Ringkasan sumber
| ID | Sitasi (Harvard) | Jenis | Tahun | URL | Diakses | Pengecualian |
|---|---|---|---|---|---|---|
| S1 | ... | Jurnal | 2024 | https://... | 29 Sep 2026 | - |

## Topik 1 - <judul>
| Poin isi (dari key_points / kebutuhan modul) | Sumber | Kutipan bukti (≤ 25 kata) | Lokasi |
|---|---|---|---|
| ... | S1 | "..." | hlm. 42 |

Poin tanpa sumber yang memenuhi aturan:
- ...

## Topik 2 - ...
## Topik 3 - ...

## Catatan untuk reviewer
- sumber yang memakai pengecualian dan alasannya
- poin yang bersandar pada satu sumber saja
- istilah/angka yang perlu dikonfirmasi SME
```

## 6. Checkpoint review manusia

| Level | Perlakuan |
|---|---|
| L1 Fundamental, L2 Developing | **Tidak berhenti.** Dokumen riset tetap dibuat dan disimpan. Isi `meta.riset.status = "tanpa review (L1–L2)"`. |
| L3 Intermediate, L4 Advanced, L5 Mastery | **Wajib berhenti.** Serahkan dokumen riset ke pengguna. Modul baru disusun setelah pengguna menyetujui. Isi `meta.riset.status = "disetujui"`, `reviewer`, dan `tanggal_review`. |

Saat berhenti di checkpoint, sampaikan secara ringkas: jumlah sumber per topik,
poin yang belum bersumber, sumber yang memakai pengecualian, dan pertanyaan yang
perlu dijawab reviewer. `periksa_naskah.py` menolak naskah L3–L5 yang status
risetnya belum `disetujui`.

Kalau dijalankan tanpa kesempatan bertanya (terjadwal/otomatis) dan levelnya
L3–L5, **berhenti setelah dokumen riset selesai**. Jangan lanjut membangun modul.

## 7. Dari riset ke naskah

- Isi naskah disusun **dari dokumen riset**, bukan langsung dari hasil pencarian.
- Setiap referensi di naskah (`referensi[]`) harus ada di tabel sumber riset, dan
  setiap sumber riset yang dipakai muncul di `referensi[]` dengan `relevansi`
  menyebut topiknya.
- Contoh konteks telco boleh dibuat ilustratif (data rekaan yang masuk akal)
  selama ditandai sebagai ilustrasi dan tidak disajikan sebagai data nyata
  perusahaan.
