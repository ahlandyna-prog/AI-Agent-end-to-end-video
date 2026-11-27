---
name: artikel-pembelajaran-level
description: "Menyusun artikel pembelajaran (.docx) per section dari material sumber (PPT/DOCX/PDF modul), dengan gaya."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/artikel-pembelajaran-level`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/artikel-pembelajaran-level` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Artikel Pembelajaran Berbasis Level Proficiency

Skill ini mengubah material sumber (modul PPT, DOCX, PDF) menjadi **satu artikel .docx per section**. Section adalah satuan terkecil: 1 course → beberapa modul (biasanya 1 modul = 1 KB) → beberapa section (topik dalam modul). Gaya artikel ditentukan oleh level proficiency.

| Level | Nama | Model artikel | Target panjang* |
|---|---|---|---|
| 1 | Fundamental | Bahasan ringan: menjelaskan teori/konsep | 600–900 kata |
| 2 | Developing | Bahasan praktis: penerapan konsep/framework, langkah kerja | 1.200–1.800 kata |
| 3 | Intermediate | Studi kasus: tokoh menghadapi masalah, menyelesaikannya dengan konsep/teknik tertentu, termasuk batasan pekerjaannya | 1.300–1.800 kata |

*Tanpa Daftar Pustaka. Jika material section terlalu tipis untuk target, jangan menambal dengan kalimat kosong - beri tahu pengguna dan tawarkan riset tambahan.


## Sumber dan arah
Artikel adalah **komplemen video**, bukan format lain dari video. Usahakan selalu ada dua hal:
- **Sumber** (acuan isi): material/modul section tersebut.
- **Arah** (acuan alur dan penekanan): script video section yang sama, bila sudah ada.

Kalau script video sudah tersedia, minta atau pakai sebagai arah supaya artikel melengkapi video (mendalami bagian yang di video hanya disinggung, tidak mengulang kalimat video). Kalau script belum ada, artikel boleh dibuat lebih dulu, dan nanti artikel ini yang menjadi arah untuk script video. Urutannya fleksibel; yang penting sumber dan arah selaras.

## Alur kerja

### 1. Kumpulkan input (tanya hanya yang belum diketahui)
Wajib: **material sumber**, **level (1/2/3)**, **section mana** yang dibuatkan artikel (satu, beberapa, atau semua).
Opsional (ambil dari material bila ada): kode & nama kompetensi (mis. TC-114 Data Architecture), modul/KB, ELO, nama unit penyelenggara untuk header, konteks bisnis/industri yang diinginkan.
Jika level tidak disebut, **tanyakan** - jangan menebak, karena level menentukan seluruh bentuk artikel.

### 2. Baca dan petakan material
- Ekstrak teks: `.docx` → `pandoc file.docx -t plain`; `.pptx` → `python -m markitdown file.pptx` atau python-pptx (sertakan speaker notes); `.pdf` → `pdftotext -layout`.
- Susun **peta section**: nomor, judul, poin inti, istilah kunci, contoh/data, rujukan yang tercantum di material.
- Tampilkan peta section singkat ke pengguna dan konfirmasi section yang akan ditulis bila ada ambiguitas (mis. material tidak bernomor jelas). Untuk banyak section, kerjakan berurutan dan kirim artikel pertama dulu sebagai sampel gaya.

### 3. Tentukan rujukan
- Utamakan rujukan yang **sudah ada di material**.
- Boleh menambah rujukan dari riset (buku, jurnal peer-reviewed, standar/dokumentasi resmi), **utamakan ≤5 tahun**, hanya jika **benar-benar diverifikasi** lewat pencarian web (judul, penulis, tahun, penerbit cocok).
- **Dilarang mengarang** judul, penulis, statistik, kutipan, atau URL. Jika tidak bisa diverifikasi → jangan dicantumkan; tulis sebagai pengetahuan umum tanpa sitasi.
- Gaya sitasi: Harvard berbahasa Indonesia - dalam teks `(Penulis, Tahun)`, `(Penulis dan Penulis, Tahun)`, `(Penulis dkk., Tahun)`; daftar pustaka memakai "dan", "hlm.", urut abjad. Lihat `references/gaya-penulisan.md`.

### 4. Tulis artikel sesuai level
Baca **`references/aturan-level.md`** untuk struktur dan aturan rinci tiap level, lalu ikuti. Prinsip yang berlaku di semua level:
- Bahasa Indonesia baku, mengalir, paragraf 3–5 kalimat; bukan poin-poin modul yang disalin.
- Setia pada material: jangan menambah klaim di luar cakupan section; kedalaman sesuai level (L1 jangan masuk detail teknis, L3 jangan mengulang teori panjang).
- Nama organisasi disamarkan: **Perusahaan A, Perusahaan B**, dst. Tokoh disebut dengan **peran/jabatan**, bukan nama orang nyata.
- Angka ilustratif harus ditandai ilustratif. Untuk L3 wajib ada kotak **Catatan** fiksi-ilustratif.
- Visual (tabel/diagram) hanya bila benar-benar membantu; tiap visual diberi caption bernomor ("Tabel 1. …", "Gambar 1. …").

### 5. Bangun .docx
Tulis konten ke JSON sesuai skema di `references/skema-json.md`, lalu jalankan:
```bash
python scripts/build_article.py artikel.json output/NamaFile.docx
```
Script membuat header (unit, label BAHAN PEMBELAJARAN | ARTIKEL), tabel identitas (Kompetensi | Proficiency | Cakupan), kotak ELO, heading, paragraf, tabel, kotak catatan, bullet, gambar, dan daftar pustaka. Butuh `python-docx` (`pip install python-docx`).
Penamaan file: `Artikel_<KodeKompetensi>_L<level>_<Modul>_<Section>_<JudulSingkat>.docx`.
Diagram: buat PNG (mis. matplotlib/graphviz) lalu rujuk lewat blok `image`.

### 6. Periksa mutu sebelum menyerahkan
Jalankan checklist di **`references/checklist-mutu.md`** - jumlah kata (`python scripts/build_article.py --count artikel.json`), kesesuaian level, setiap sitasi di teks ada di daftar pustaka dan sebaliknya, tidak ada rujukan tak terverifikasi, nama tersamarkan, file terbuka normal (konversi `pandoc out.docx -t plain` untuk cek).

### 7. Serahkan
Kirim file .docx. Ringkas dalam 2–3 kalimat: section yang dicakup, jumlah kata, rujukan tambahan (bila ada) dan apa pun yang perlu dicek pengguna (mis. angka ilustratif, rujukan yang tidak bisa diverifikasi lalu dihapus).
