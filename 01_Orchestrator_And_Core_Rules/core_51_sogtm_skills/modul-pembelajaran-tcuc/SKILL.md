---
name: modul-pembelajaran-tcuc
description: "Menyusun modul pembelajaran TCUC/Telkom CorpU dalam format .docx, .md, dan/atau .pptx sesuai Modular."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/modul-pembelajaran-tcuc`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/modul-pembelajaran-tcuc` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Modul Pembelajaran TCUC

Modul TCUC adalah *raw material* pembelajaran yang berdiri sendiri: **1 sampai 3
topik**, satu Enabling Learning Objective (ELO), plus kelengkapan (Summary/
Rangkuman, soal, referensi). Pada program HPL: **1 modul = 1 course = 1 key
behaviour = tepat 3 topik**, dan setiap topik menjadi satu Learning Unit.

Aturan lengkap ada di `references/aturan-modul.md` (rangkuman *Modular
Development Guidance* SoDGM Telkom CorpU, 2 Februari 2024).

## Pilih jalur dan format dulu

**Jalur input**

| Jalur | Kapan | Langkah |
|---|---|---|
| **A. Dari material sumber** | Pengguna menyerahkan deck/dokumen/PDF | 1 → 2 → 4 → 5 → 6 |
| **B. Dari course plan + riset** | Pengguna menyebut kompetensi, level, course (atau menyerahkan hasil skill `instructional-design-addie`) tanpa material lengkap | 1b → 3 (riset) → checkpoint → 4 → 5 → 6 |

Kalau material pengguna ada tapi tidak menutup semua topik, pakai keduanya:
material pengguna diprioritaskan, riset hanya mengisi celah.

**Format keluaran**

| Format | Dibangun dari | Kapan |
|---|---|---|
| `.md` | naskah JSON (`scripts/bangun_naskah.py`) | **selalu**, karena dibaca skill turunan (script video, audio, artikel, quiz) |
| `.docx` | naskah JSON yang sama | default untuk modul HPL |
| `.pptx` | data JSON slide (`scripts/bangun_modul.py`) | bila diminta, atau bila modul akan diajarkan di kelas |

Naskah JSON adalah **satu-satunya sumber isi**. Kalau .pptx juga dibuat, isinya
diturunkan dari naskah (konsep → slide + verbatim, soal dan referensi disalin
sama persis) supaya ketiga format tidak saling berbeda. Tanyakan format di awal
bila pengguna belum menyebutnya. Tanpa kesempatan bertanya: .docx + .md.

## Alur kerja

### 1. Baca material sumber (jalur A)

```bash
python3 scripts/baca_referensi.py bahan1.pptx bahan2.docx bahan3.pdf
```

Mendukung .pptx .docx .pdf .txt .md .csv. Gambar, screenshot, dan PDF hasil
pindai dibuka langsung dengan tool Read. Gambar di dalam dokumen bisa dikeluarkan
dengan `--gambar --keluar /tmp/gambar`. Baca semuanya sampai selesai sebelum
memotong-motong jadi topik.

### 1b. Baca course plan (jalur B)

Ambil course yang diminta dari JSON/xlsx skill ADDIE (skema:
`levels[].courses[]`): key behaviour, judul course, ELO, dan 3 topik beserta
`tlo`, `core_information`, `key_points`, `key_terms`, `example_context`,
`reference_suggestion`. `core_information` adalah **arah isi, bukan sumber**.
Kalau course plan tidak ada, minta pengguna menjalankan skill ADDIE dulu atau
menyebutkan kompetensi, level, key behaviour, dan 3 topiknya.

### 2. Tentukan judul, ELO, dan peta topik, lalu berhenti

Titik konfirmasi (baca `references/pemetaan-topik.md`). Sajikan sekaligus:
judul modul (2–3 alternatif), level dan ELO, 3 topik dengan ringkasan satu
kalimat, opsi pemecahan bila kandidat topik > 3, dan metadata yang belum bisa
ditentukan (Pathway, Sub Pathway, Developer, Approval, dsb.). Jangan lanjut
sebelum pengguna setuju.

Pada jalur B, judul/ELO/topik biasanya sudah disetujui lewat course plan.
Cukup konfirmasi singkat, lalu lanjut ke riset.

### 3. Riset sumber (jalur B) → dokumen riset → checkpoint

**Baca `references/riset-sumber.md` lebih dulu.** Ringkasnya:

- Sumber: buku, jurnal, publikasi penelitian, artikel **≤ 5 tahun**; dokumentasi
  resmi pemilik teknologi boleh. Pengetahuan umum tidak perlu disitasi.
- Hindari blog vendor (kecuali teknologinya hanya milik vendor itu) dan
  Wikipedia.
- Hanya sumber yang **benar-benar dibuka** yang boleh dicantumkan. Setiap poin
  isi diberi kutipan bukti ≤ 25 kata.
- Selalu tulis **dokumen riset** `riset-<kode course>-M<n>.md`.
- **Checkpoint:** L1–L2 lanjut tanpa berhenti (dokumen riset tetap disimpan).
  **L3–L5 wajib berhenti** dan menunggu persetujuan reviewer sebelum langkah 4.

### 4. Susun naskah

Baca `references/skema-naskah.md`, lalu tulis naskah JSON
(`assets/contoh-naskah.json` bisa dijadikan acuan bentuk dan kedalaman).

Yang paling menentukan mutu (diukur dari contoh modul docx L3 yang sudah lolos):

- **Konsep ±290–350 kata per topik**, ditulis sebagai penjelasan yang utuh,
  bukan daftar istilah.
- **Konteks kerja nyata dan telco**: pertimbangan situasional dibuka dengan
  "Ketika …", tabel elemen praktik memuat contoh konteks telco, matriks memuat
  bukti yang dicatat.
- **Studi kasus dengan angka konkret** dan 4–5 tugas yang menagih ELO.
- Bagian per level mengikuti tabel di `skema-naskah.md` (pola selain L3 masih
  usulan, jadi sebutkan ke pengguna).
- Rangkuman **tepat 2 poin per topik**; soal **minimal 5 PG per topik** dengan
  distraktor masuk akal dan kompleksitas sesuai level.
- Singkatan ditulis kepanjangannya di kemunculan pertama; istilah asing
  dimiringkan (`*...*`), frasa kunci ditebalkan (`**...**`).
- **Jangan pernah memakai em-dash (karakter U+2014)** di isi modul. Ganti dengan
  titik, koma, titik dua, atau tanda hubung biasa. `periksa_naskah.py` menolaknya.

Lalu periksa:

```bash
python3 scripts/periksa_naskah.py naskah.json
```

Semua **PELANGGARAN** harus selesai (termasuk referensi > 5 tahun tanpa alasan
dan status riset L3–L5 yang belum `disetujui`). **PERINGATAN** dinilai, lalu
disebutkan ke pengguna.

### 5. Bangun

```bash
python3 scripts/bangun_naskah.py naskah.json "[Intermediate] Judul Modul"   # .docx + .md
```

Untuk .pptx (bila diminta): baca `references/standar-visual.md` dan
`references/skema-data.md`, turunkan data slide dari naskah, lalu:

```bash
python3 scripts/bangun_modul.py data-modul.json "[Intermediate] Judul Modul.pptx"
python3 scripts/periksa_modul.py data-modul.json "[Intermediate] Judul Modul.pptx"
```

Aturan .pptx yang sering terlewat: verbatim 40–80 kata per slide, ≥ 70% slide
isi bervisual, setiap item blok visual punya penjelasan 10–25 kata, jangan tiga
slide berturut-turut dengan tata letak sama.

Lihat hasil cetaknya sebelum diserahkan:

```bash
soffice --headless --convert-to pdf --outdir /tmp "Judul.docx"
pdftoppm -r 60 -png /tmp/Judul.pdf /tmp/cek     # lalu buka beberapa halaman
```

Nama file mengikuti kebiasaan arsip TCUC: `[Level] Judul Modul.ext`.

### 6. Serahkan

Sebutkan singkat: judul, ELO, 3 topik, format yang dibuat, jumlah referensi, dan
**daftar yang masih perlu dilengkapi/diperiksa**: metadata kosong, poin tanpa
sumber, referensi yang memakai pengecualian, angka yang belum terverifikasi.
Sertakan dokumen riset bila jalur B.

## Soal kejujuran isi modul

Modul dipakai orang untuk belajar dan diarsipkan sebagai rujukan. Yang salah di
modul akan diulang oleh setiap peserta.

- **Jangan mengarang referensi.** Judul buku, penulis, tahun, DOI, URL, dan angka
  hanya boleh ditulis kalau ada di material pengguna atau di sumber yang benar-
  benar dibuka saat riset. Sitasi tidak lengkap ditandai
  `[Referensi - mohon dilengkapi]`.
- **Jangan menambal celah dengan pengetahuan umum** lalu menyajikannya seolah
  bersumber. Kalau bahan kurang, katakan bagian mana, lalu tawarkan riset
  tambahan atau mempersempit topik.
- Bagian material yang tidak terbaca disebutkan, bukan diisi tebakan.
- Angka, persentase, dan nama produk disalin persis dari sumber.
- Contoh konteks telco boleh ilustratif, asal ditandai sebagai ilustrasi.
- Tanpa kesempatan bertanya (dijalankan otomatis): jangan berhenti diam-diam dan
  jangan menebak. Pakai penanda `[... - mohon dilengkapi]`, kumpulkan jadi satu
  daftar di akhir. **Pengecualian:** L3–L5 tetap berhenti setelah dokumen riset.

## Kasus lain

**Merevisi modul.** Baca file aslinya (`baca_referensi.py`), ubah hanya yang
diminta. Perubahan kecil (typo, kapital): edit langsung dan naikkan digit ketiga
versi (`1.1.1` → `1.1.2`). Alur konten atau jumlah topik berubah: bangun ulang
dari JSON, naikkan digit kedua. ELO berubah: digit pertama.

**Memecah modul yang kelebihan topik.** Pecah jadi beberapa modul, masing-masing
dengan ELO sendiri dan tetap bisa dipahami tanpa yang lain.

**Beberapa modul sekaligus** (mis. semua course satu level). Kumpulkan metadata
yang berbeda saja. Untuk L3–L5, dokumen riset semua course bisa diserahkan
sekaligus dalam satu checkpoint supaya reviewer tidak dipanggil berkali-kali.

**Material berbahasa Inggris.** Isi modul tetap Bahasa Indonesia, kecuali istilah
teknis yang sudah standar. Istilah asing dimiringkan.
