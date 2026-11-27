---
name: form-justifikasi-kebutuhan
description: "Membuat Form Kebutuhan (FK) dan Justifikasi Kebutuhan (JK) pengadaan barang/jasa Telkom dalam format .docx."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/form-justifikasi-kebutuhan`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/form-justifikasi-kebutuhan` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Form Kebutuhan & Justifikasi Kebutuhan (Telkom)

Dua dokumen ini adalah lampiran resmi Peraturan Direktur Keuangan dan Manajemen
Risiko PT Telkom Indonesia Tbk No. PR.324.00/r.00/HK240/COP-K0E00000/2025
tanggal 4 Agustus 2025 tentang Pedoman Pelaksanaan Pengadaan. Keduanya berfungsi
sama — meminta persetujuan anggaran untuk pengadaan barang/jasa — dan dibedakan
hanya oleh nilainya.

| | Form Kebutuhan (FK) | Justifikasi Kebutuhan (JK) |
|---|---|---|
| Nilai | **≤ Rp100.000.000** | **> Rp100.000.000** |
| Dasar | Lampiran VIII | Lampiran III |
| Judul dokumen | KEBUTUHAN BARANG/JASA (Pembelian Langsung) | JUSTIFIKASI KEBUTUHAN |
| Panjang | 1 halaman | 5–7 halaman, bagian I–XI |
| Penandatangan | 3 orang | pembuat + beberapa pemeriksa + penyetuju |

Karena ini dokumen resmi yang ditandatangani secara digital dan diarsipkan,
**format harus persis mengikuti template** — header, footer, jenis huruf, lebar
kolom, dan tata letak blok tanda tangan. Karena itu alur kerjanya adalah
*mengisi template asli*, bukan menyusun dokumen baru dari nol.

## Alur kerja

### 1. Kenali jenis kebutuhannya

Sebagian besar permintaan jatuh ke beberapa jenis yang berulang, dan komposisi
itemnya sudah diketahui. "Bikin FK untuk bangmat" tidak perlu ditanya isinya satu
per satu — snack pagi, makan siang, snack sore, goodie bag, dikali jumlah hari
dan jumlah peserta.

Katalognya ada di `assets/preset-kebutuhan.json`, cara pakainya di
`references/preset.md`. Cocokkan kata kunci permintaan dengan field `pemicu`,
lalu **sebutkan tebakanmu sebelum mengisi** — preset yang salah pilih
menghasilkan dokumen yang rapi tapi isinya bukan yang diminta, dan itu lebih
sulit dilihat daripada dokumen yang jelas-jelas kosong.

Jenis yang sudah ada presetnya: konsumsi kegiatan (bangmat/workshop/diskusi),
video learning HPL, video lewat freelancer, SPPD pelatihan/sertifikasi, dan
program pengembangan. Kalau tidak ada yang cocok, kerjakan manual dari
`references/struktur-fk.md` / `struktur-jk.md` — memaksakan preset yang hampir
cocok lebih berbahaya daripada mengisi dari nol.

**Harga dihitung dari norma biaya, bukan disalin dari dokumen lama.**
`assets/norma-biaya.json` memuat Juklak Tata Kelola Pembiayaan Learning Berbasis
Norma Biaya v3.0 (14 Maret 2025); cara memakainya ada di
`references/norma-biaya.md`. Tiga hal yang menentukan angkanya: **band posisi
peserta** (R1/R2/L1/L2), **lokasi kegiatan** (indeks, hanya untuk akomodasi dan
konsumsi), dan pilihan di dalam rentang min–max. Dua yang pertama hampir tidak
pernah disebut di permintaan awal — tanyakan.

Perjalanan dinas, honor expert, dan produksi konten video **tidak diatur** di
juklak itu; komponen-komponen itu tetap memakai penanda. Selalu tampilkan
hitungannya ke pengguna sebelum dokumen dibuat.

Tanpa harga riil dari vendor, pakai **batas atas** rentang sebagai plafon
anggaran — tapi katakan bahwa itu plafon, dan sebutkan juga berapa nilainya bila
memakai batas bawah. Yang dilarang bukan memakai batas atas, melainkan
memakainya diam-diam seolah itu tarif tetap.

### 2. Tentukan jenis dokumen

Tanyakan nilai anggarannya lebih dulu kalau belum disebut, karena itu yang
menentukan segalanya. Batas Rp100 juta bersifat mutlak: nilai Rp100.000.000 pas
masih FK, Rp100.000.001 sudah JK.

Kalau pengguna sudah menyebut "juskeb" atau "form kebutuhan", ikuti maunya —
tapi kalau nilainya bertentangan dengan aturan itu, sampaikan sekali: *"Nilainya
Rp150 juta, di atas batas FK — perlu JK. Lanjut dengan JK?"* Lebih baik
ketahuan sekarang daripada dokumen dikembalikan.

Kalau harga belum bisa dipastikan — komponen SPPD atau honor, misalnya — nilai
totalnya juga belum pasti, dan aturan batas Rp100 juta jadi seolah buntu. Jalan keluarnya: **field `dokumen` pada
preset adalah penentu jalur yang sah**, karena preset diturunkan dari dokumen
nyata yang jalurnya sudah terbukti. Pakai itu, lalu periksa kewajarannya dengan
`contoh_nyata` milik preset; kalau perkiraan kasarnya justru melewati batas,
katakan terus terang dan minta kepastian harga lebih dulu.

Verifikasi yang menyangkut angka (Grand Total cocok, terbilang cocok) otomatis
tidak berlaku pada dokumen tanpa harga — ganti dengan memastikan penanda harga
terpasang lengkap dan konsisten di semua tempat.

Seluruh script di `scripts/` hanya memakai pustaka bawaan Python — tidak ada
yang perlu dipasang, dan tidak perlu memeriksa ketersediaan paket sebelum
menjalankannya.

### 3. Kenali templatenya

Tiga template siap pakai ada di `assets/`, semuanya diturunkan langsung dari
dokumen resmi sehingga kop surat Telkom, jenis huruf, lebar kolom, dan blok
tanda tangan sudah persis:

| File | Dasar | Dipakai untuk |
|---|---|---|
| `template-fk.docx` | Lampiran VIII | FK biasa, tabel 7 kolom |
| `template-fk-sppd.docx` | Lampiran VIII | FK SPPD/pelatihan, tabel 8 kolom (`Qty + Satuan`, `Freq + Satuan`) |
| `template-jk.docx` | Lampiran III | semua JK |

Template JK juga membawa footer "Halaman x dari y"; FK footernya hanya pita
grafis Telkom, sesuai dokumen aslinya.

Varian SPPD dipakai saat satu item punya dua dimensi berbeda satuan — "5 orang ×
1 event", "5 peserta × 4,5 hari". Baris pengelompokan ("Biaya SPPD peserta",
"Biaya Penyelenggaraan") bukan sel ter-merge, melainkan baris biasa dengan kolom
selain No dan Nama dikosongkan.

`references/placeholder.md` berisi daftar lengkap isian beserta bentuk datanya,
dan `assets/contoh-data-fk.json` / `assets/contoh-data-jk.json` adalah contoh
yang bisa langsung dijalankan — menyalin salah satunya lalu mengganti isinya
biasanya jauh lebih cepat daripada menyusun JSON dari nol.

Kalau perlu memastikan, daftar penanda yang benar-benar ada di file bisa dilihat
tanpa menebak:

```bash
python3 scripts/isi_template.py assets/template-jk.docx --list-placeholders
```

### 4. Kumpulkan bahan

Tanyakan sekaligus dalam satu kali, jangan menetes satu per satu — pengguna
biasanya sudah tahu semuanya di kepala dan bolak-balik bertanya itu melelahkan.
Kalau presetnya ketemu di langkah 1, daftar yang perlu ditanya jauh lebih pendek:
cukup field `parameter` milik preset itu, ditambah nama kegiatan, waktu
penggunaan, dan tanggal.

**Selalu dibutuhkan:**
- Nama kegiatan (dipakai berulang: judul, tabel, distribusi penggunaan)
- Rincian item: uraian, satuan, volume/kuantitas, harga satuan
- Saat penggunaan (triwulan) dan tahun anggaran
- Code activity — tidak ada defaultnya, lihat `references/data-tetap.md`

**Tambahan untuk FK:** kota dan tanggal pengajuan (`Bandung, 2 Juni 2026`).
JK tidak punya baris ini, jadi jangan menanyakannya untuk JK.

**Tambahan untuk JK:**
- Dasar formal: SK, nota dinas, program prioritas, hasil forum — beserta nomor
  dan tanggalnya
- Manfaat bisnis yang diharapkan
- Spesifikasi teknis / deliverable yang diminta ke mitra
- Rencana waktu pelaksanaan (durasi dan tahapan)

Hal yang **tidak perlu ditanyakan** karena sudah ada defaultnya: unit kerja,
cost center, GL account, kalimat-kalimat baku, dan susunan penandatangan. Pakai
default, lalu sebutkan di ringkasan akhir apa saja yang memakai default supaya
pengguna bisa mengoreksi kalau perlu.

Penandatangannya **berbeda menurut unit**: dokumen konten pembelajaran dibuat
unit Learning Development, dokumen pelatihan dan SPPD dibuat unit Planning &
Support. Preset menunjuk profil yang tepat lewat field `unit`; daftarnya ada di
`assets/preset-kebutuhan.json` bagian `penandatangan` dan diringkas di
`references/data-tetap.md`. Untuk Planning & Support, pakai profil bawaannya
tetapi **selalu sebutkan di ringkasan bahwa itu perlu dicek** — dua posisi di
sana pernah diisi PGS maupun definitif, dan skill tidak punya cara mengetahui
siapa yang menjabat saat ini. Jadi tetap pakai default, jangan berhenti; yang
diminta hanya menandainya.

**Kalau tidak ada kesempatan bertanya** — dijalankan terjadwal, atau pengguna
sudah pergi — jangan berhenti dan jangan pula menebak diam-diam. Untuk hal yang
ada defaultnya, pakai defaultnya. Untuk hal yang tidak ada defaultnya, tulis
penanda mencolok di dokumen seperti `[Code Activity — mohon dilengkapi]`, lalu
kumpulkan semuanya jadi satu daftar di ringkasan akhir. Dokumen yang jelas-jelas
belum lengkap jauh lebih aman daripada dokumen yang terlihat lengkap tapi salah
di satu tempat yang tidak terlihat.

Yang pasti perlu diputuskan dalam mode ini:

| Hal | Tindakan |
|---|---|
| Preset yang dipilih | pakai, lalu **laporkan tebakannya di ringkasan** — konfirmasi di muka tidak mungkin, jadi dipindah ke belakang |
| Code activity | `[Code Activity — mohon dilengkapi]`, tidak ada default |
| Kota | `Bandung` sebagai default |
| Tanggal pengajuan | tanggal hari ini. Tapi kalau dokumen mendasarinya (nota dinas, SK) bertanggal lebih akhir, jangan dipaksakan — tulis `[tanggal pengajuan — mohon dilengkapi]`, karena dokumen tidak boleh mendahului dasarnya |
| Nomor surat dasar, TLO, pembagian volume | penanda, jangan dikarang |
| Harga | item ber-`norma` → **hitung** dari norma biaya dan laporkan hitungannya; item ber-`pedoman_terpisah` (perjalanan dinas, honor) → penanda. Lihat `references/preset.md` |

### 5. Susun isinya

Baca panduan yang sesuai:
- `references/struktur-fk.md` — untuk FK
- `references/struktur-jk.md` — untuk JK, termasuk isi bagian I–XI
- `references/data-tetap.md` — kode anggaran, penandatangan, kalimat baku,
  rujukan strategis per periode
- `references/norma-biaya.md` — rentang biaya, kelompok R1/R2/L1/L2, indeks lokasi
- `references/placeholder.md` — bentuk data JSON tiap bagian

Miringkan istilah asing dengan `*…*` dan tebalkan nama inisiatif strategis
dengan `**…**` di dalam teksnya. Dokumen aslinya konsisten begitu, dan tanpa itu
hasilnya terlihat berbeda dari yang biasa diedarkan.

Hitung nominal dengan Python, jangan di kepala, lalu ubah ke terbilang dengan:

```bash
python3 scripts/terbilang.py 262500000 --ppn-note      # JK  → Rp262.500.000,- (…)
python3 scripts/terbilang.py 48000000 --sep ,          # FK  → Rp48,000,000,- (…)
```

Perhatikan pemisah ribuannya: **JK memakai titik, FK format baru memakai koma.**
Angka di tabel harus mengikuti gaya yang sama dengan blok identitasnya —
campuran titik dan koma dalam satu dokumen langsung terlihat.

Salah hitung total atau salah terbilang adalah dua alasan paling sepele
dokumen dikembalikan, dan dua-duanya sepenuhnya bisa dicegah.

### 6. Isi template

Susun data sebagai JSON sesuai `references/placeholder.md`, lalu:

```bash
python3 scripts/isi_template.py assets/template-jk.docx data.json "JK Nama Kegiatan.docx"
```

Script akan menyebutkan placeholder mana yang belum terisi. Selesaikan semuanya
— penanda `{{...}}` yang lolos ke dokumen final terlihat sangat jelas.

Bagian yang tidak dipakai dikosongkan dengan memberi list kosong (`[]`), bukan
dengan menghapusnya dari data — paragraf atau barisnya akan hilang sendiri.

Beri nama file `FK <nama kegiatan>.docx` atau `JK <nama kegiatan>.docx`. Nama
kegiatan di nama file memudahkan saat beberapa dokumen diedarkan bersamaan untuk
ditandatangani.

Kalau jumlah kolom tabel tidak pas — pelaksanaan 8 minggu pada tabel lini masa
yang bawaannya 6, misalnya — salin dulu templatenya lalu sesuaikan dengan
`scripts/atur_kolom.py`; caranya ada di `references/placeholder.md`. Jangan
pernah mengubah file di dalam `assets/`.

### 7. Periksa sebelum menyerahkan

Verifikasi ini murah dilakukan dan mahal kalau dilewatkan:

- Grand Total di tabel **sama** dengan nominal di blok identitas — hitung ulang,
  jangan percaya angka yang disalin
- Terbilang cocok dengan angkanya (hasil `terbilang.py`, bukan ketikan manual)
- Nama kegiatan konsisten di judul, tabel, dan bagian Distribusi Penggunaan
- Rujukan strategis (Aspek Strategis) sesuai periode tahun anggarannya
- Tidak ada placeholder tersisa

```bash
python3 scripts/isi_template.py "JK Nama Kegiatan.docx" --list-placeholders  # harus kosong
```

Untuk dokumen yang panjang atau tidak biasa, sekalian lihat hasil cetaknya —
lebih cepat menangkap tabel yang terpotong atau halaman yang melompat daripada
membaca teksnya. Kalau LibreOffice tersedia di lingkungan ini:

```bash
soffice --headless --convert-to pdf --outdir /tmp "JK Nama Kegiatan.docx"
pdftoppm -r 80 -png /tmp/"JK Nama Kegiatan".pdf /tmp/cek   # lalu buka gambarnya
```

Kalau tidak tersedia, lewati saja langkah ini — ini pemeriksaan tambahan, bukan
bagian dari pembuatan dokumen.

Serahkan file .docx-nya, dan sebutkan singkat: nilai total, jenis dokumen
(FK/JK) beserta alasannya, dan bagian mana yang memakai nilai default atau masih
perlu dilengkapi pengguna.

## Soal kejujuran isi dokumen

Dokumen ini ditandatangani dengan pernyataan "dibuat dengan sebenar-benarnya
dengan mengingat sumpah jabatan". Yang menandatangani menanggung konsekuensinya,
bukan yang mengetik. Jadi:

- **Jangan pernah mengarang** nomor SK, nomor nota dinas, tanggal peraturan,
  nama vendor, atau angka manfaat/penghematan. Kalau pengguna menyebut ada dasar
  surat tapi tidak ingat nomornya, tulis `[Nomor Nota Dinas — mohon dilengkapi]`.
  Penanda yang mencolok jauh lebih baik daripada nomor karangan yang terlihat rapi.
- Untuk Aspek Bisnis, kalau angka manfaatnya tidak diketahui, jelaskan
  mekanismenya. Persentase efisiensi yang tidak berdasar adalah hal pertama yang
  ditanya approver dan tidak akan bisa dijawab.
- Rujukan strategis punya masa berlaku. Untuk tahun anggaran di luar yang
  tercatat di `data-tetap.md`, tanyakan rujukan yang berlaku.
- Kalau ragu apakah sesuatu default atau khusus, tanyakan. Satu pertanyaan lebih
  murah daripada satu putaran revisi.

## Kasus lain

**Merevisi dokumen yang sudah ada:** baca file aslinya, ubah hanya yang diminta,
simpan sebagai file baru. Jangan membangun ulang dari template — dokumen yang
sudah beredar mungkin sudah disesuaikan tangan.

**Beberapa dokumen sekaligus** (mis. tiga FK untuk tiga topik video yang
serupa): kumpulkan bahan yang berbeda-beda saja, bagian lainnya identik.
Pastikan tiap dokumen punya nama kegiatan dan nama file yang berbeda supaya
tidak tertukar saat diedarkan untuk tanda tangan.

**Kebutuhan mendekati Rp100 juta:** sebutkan bahwa penambahan kecil akan
memindahkannya ke jalur JK yang jauh lebih panjang, supaya pengguna bisa
memutuskan sejak awal.
