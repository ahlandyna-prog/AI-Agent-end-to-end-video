---
name: instructional-design-addie
description: "Menyusun instructional design berbasis ADDIE dalam file Excel (.xlsx) dari kompetensi Direktori Kompetensi."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/instructional-design-addie`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/instructional-design-addie` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Instructional Design ADDIE dari Direktori Kompetensi

Mengubah **kompetensi + level** dari Direktori Kompetensi Telkom Group menjadi workbook instructional design (.xlsx)
yang siap dijadikan dasar pengembangan materi.

Aturan inti:
- **1 key behaviour = 1 course. 1 course = tepat 3 topik.**
- Tidak ada analisis gap: peserta diasumsikan **belum memiliki kompetensi di level target** dan sudah menguasai level
  sebelumnya. Kalau diminta L1–L5, desain menjadi learning path berjenjang dari Fundamental sampai Mastery.
- Nama kompetensi, kode, definisi, dan key behaviour **wajib diambil dari direktori** (bundel `references/competencies.json`).
  Jangan mengarang atau memparafrasekan key behaviour.

## Bahan yang tersedia
- `references/competencies.json` — 10 LC + 318 TC (Playbook Direktori Kompetensi Ed. 11 2024 + addendum Ed. 11.1 2026),
  lengkap dengan definisi & key behaviour per level. `references/competency-index.csv` = daftar ringkas.
- `scripts/find_competency.py` — cari kompetensi & tampilkan key behaviour.
- `references/level-design-guide.md` — pedoman kedalaman materi, pola 3 topik, format, durasi, dan asesmen per level. **Baca sebelum mendesain.**
- `references/output-schema.md` — skema JSON design.
- `scripts/build_xlsx.py` — validasi JSON + bangun workbook.
- `assets/example-design.json` & `assets/example-TC113-L1.xlsx` — contoh hasil (TC-113 Data Analytics L1).

## Alur kerja

### 1. Klarifikasi scope (tanyakan di awal, singkat)
Tanyakan hanya yang belum diketahui, sekaligus dalam satu pesan:
1. **Kompetensi** (nama atau kode) dan **level** (satu level, beberapa level, atau L1–L5).
2. **Target peserta** (unit/role/jumlah) dan konteks penyampaian (default: HPL self-paced).
3. Batasan khusus bila ada: durasi maksimal, format yang wajib/tidak tersedia, platform asesmen (mis. hanya pilihan ganda).

Kalau pengguna tidak menjawab poin 2–3, lanjutkan dengan default dan tulis sebagai asumsi di `meta.assumptions`.

### 2. Tarik data kompetensi
```bash
python3 scripts/find_competency.py "<nama atau kode>"                 # cari
python3 scripts/find_competency.py TC-113 --levels 1,2 --json         # ambil data untuk design
```
- Beberapa kandidat → tampilkan dan minta pengguna memilih.
- Tidak ditemukan → coba `--search-kb "<kata kunci>"`; kalau tetap tidak ada, katakan tidak ada di direktori dan tawarkan
  kompetensi terdekat. **Jangan membuat kompetensi baru.**
- Tampilkan ke pengguna: kode, nama, sumber, dan jumlah key behaviour per level (= jumlah course) sebelum mendesain.
  Jika total course > 15, konfirmasi dulu apakah mau dikerjakan per level agar kualitas terjaga.

### 3. Analysis
Per level: asumsi kondisi awal peserta (`entry_assumption`), profil setelah lulus (`exit_profile`), dan per course
`performance_context` (situasi kerja tempat key behaviour dipakai).

### 4. Design
Ikuti `references/level-design-guide.md`:
- Judul course ringkas, ELO format ABCD dengan kata kerja **tidak lebih rendah** dari kata kerja key behaviour.
- Pecah tiap course menjadi 3 topik memakai pola level yang sesuai; tiap topik punya TLO.
- Tulis **core information 120–250 kata** per topik + key points, key terms, contoh kontekstual (tandai "data ilustratif"),
  arah referensi, catatan SME. Kedalaman harus sesuai level.
- Tidak ada topik yang tumpang tindih antar-course di level yang sama.

### 5. Development, Implementation, Evaluation
- Development: format konten & durasi per topik (tabel bagian 5 panduan).
- Implementation: urutan learning path, gating, mode penyampaian.
- Evaluation: blueprint asesmen per course (bentuk, jumlah butir, tingkat kognitif, contoh butir, kriteria lulus,
  indikator perilaku Kirkpatrick L3) + rencana Kirkpatrick L1–L4 program.

### 6. Bangun & validasi
Tulis JSON sesuai `references/output-schema.md`, lalu:
```bash
python3 scripts/build_xlsx.py design.json "ID-ADDIE_<KODE>_<Nama>_L<levels>.xlsx"
```
Script menolak output bila key behaviour tidak verbatim, jumlah course ≠ jumlah key behaviour, atau topik ≠ 3.
Perbaiki JSON dan jalankan ulang sampai `OK`. Tanggapi setiap PERINGATAN (mis. core information terlalu pendek).
Kalau Python/openpyxl tidak tersedia (`pip install openpyxl`), buat tabel dengan kolom sama per sheet secara manual.

### 7. Cek mutu sebelum menyerahkan
- [ ] Kata kerja ELO & kedalaman core information sesuai level (L1 tidak berisi analisis lanjutan; L4–L5 tidak berhenti di definisi).
- [ ] Setiap topik jelas berkontribusi ke ELO; 3 topik tidak saling mengulang.
- [ ] Contoh butir asesmen sesuai tingkat kognitif level.
- [ ] Tidak ada referensi, angka, regulasi, atau kebijakan internal yang dikarang. Yang belum pasti ditulis sebagai arah
      referensi dan masuk sheet "7. Verifikasi".
- [ ] Sheet Verifikasi minimal berisi: validasi core information oleh SME, verifikasi referensi, dan asumsi peserta/durasi.

### 8. Serahkan
Kirim file .xlsx, lalu ringkas dalam 3–5 baris: jumlah course & topik per level, asumsi utama, dan hal yang wajib
divalidasi SME. Sarankan langkah lanjut bila relevan: pengembangan modul (skill modul pembelajaran) atau bank soal.

## Kejujuran
- Core information ditulis dari pengetahuan umum model → selalu status **DRAFT, perlu validasi SME**.
- Pemetaan level → Bloom/durasi/asesmen adalah **usulan**, bukan standar resmi CorpU. Sebutkan ini bila ditanya.
- Relasi level ke band posisi hanya berlaku untuk Leadership Competency (LC); jangan menyimpulkan level TC dari band.
- Data direktori adalah snapshot Ed. 11 (2024) + Ed. 11.1 (2026). Kalau pengguna memberi versi lebih baru atau
  key behaviour berbeda, pakai data pengguna, catat di asumsi, dan beritahu bahwa bundel perlu diperbarui.
