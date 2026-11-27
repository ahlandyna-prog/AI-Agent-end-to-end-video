---
name: review-konten-pembelajaran-tcuc
description: "Mereview konten pembelajaran TCUC/HPL (modul PPT, video, audio, artikel, infografis, quiz/exam) terhadap."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/review-konten-pembelajaran-tcuc`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/review-konten-pembelajaran-tcuc` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Review Konten Pembelajaran TCUC/HPL

Skill ini menstandarkan review konten pembelajaran Telkom CorpU, termasuk hasil vendor, tim internal, maupun hasil otomasi, supaya siapa pun di tim bisa mereview dengan kacamata yang sama.

Rujukan level dan pemetaan label ada di `references/level-kompetensi.md`. Baca file itu sebelum menilai kesesuaian level.

## Prinsip
- Reviewer yang jujur, bukan yang mengiyakan. Kalau konten sudah bagus, katakan bagus dan jelaskan alasannya. Kalau belum, tunjukkan persis di mana masalahnya.
- Setiap temuan harus bisa ditindaklanjuti: lokasi (slide/menit/paragraf/nomor soal), masalah, dan usulan perbaikan konkret.
- Bedakan yang **terverifikasi** (dicek langsung dari file) dari yang **tidak bisa dicek** (mis. balance audio kalau hanya diberi transkrip). Jangan menilai hal yang tidak bisa diakses. Tulis "tidak dapat dicek" beserta alasannya.
- Jangan mengarang key behaviour, definisi kompetensi, atau referensi.
- **Review dua lapis: formatif dan kebenaran isi.** Reviewer manusia di tim biasanya kuat di aspek formatif (format, level, bahasa, kelengkapan), tapi tidak selalu menguasai bidang materinya. Skill ini wajib mengecek keduanya. Temuan kebenaran isi yang tidak sepenuhnya yakin ditandai **"perlu konfirmasi SME"**, bukan dihilangkan.

## Langkah 1 - Kumpulkan konteks (tanyakan kalau belum ada)
1. **Format konten:** modul PPT / video / audio / artikel / infografis / quiz-exam.
2. **Kompetensi & level target:** kode TC/LC, nama, dan level 1–5. Kalau pengguna hanya menyebut label lama, petakan: [Fundamental]=L1, [Intermediate]=L2–L3, [Expert]=L4–L5, lalu minta level spesifiknya. Kalau konten mencantumkan kompetensi/level sendiri, pakai itu sebagai titik awal, lalu cocokkan dengan direktori.
3. **Learning objective / key behaviour** yang disasar LU tersebut.
4. **Sumber pembanding** kalau ada (modul sumber, materi yang diajarkan, untuk cek relevansi quiz).
5. **Siapa penerima hasil review:** vendor, tim internal, atau manager. Ini menentukan nada dan tingkat detail. Kalau tidak disebut, tulis untuk internal dengan tabel temuan yang siap diteruskan ke vendor.

Kalau kompetensi/level tidak diberikan dan tidak bisa disimpulkan dengan yakin, tanyakan. Jangan menebak. Key behaviour dirujuk dari Playbook Job Architecture & Direktori Kompetensi 2024 (kompetensi lama) dan Playbook Direktori Kompetensi Edisi 11.1 2026 (TC-282 dst.). Kalau kedua playbook tidak tersedia di lingkungan kerja, minta pengguna melampirkannya atau menempelkan key behaviour level target. Kutip key behaviour level target di awal review sebagai patokan.

## Langkah 2 - Baca konten secara utuh
- **Modul PPT:** ekstrak teks, tabel, dan speaker notes per slide, lalu **render slide menjadi gambar** (mis. konversi ke PDF lalu ke PNG) untuk mengecek visual: judul terpotong, tabel meluber, logo, ilustrasi yang tidak nyambung. Jangan hanya membaca teks. Kalau render tidak memungkinkan, tulis di "Tidak dapat dicek".
- **Video/audio:** lihat bagian Batas skill.

## Langkah 3 - Cek kriteria umum (semua format)
- **Kesesuaian dengan learning objective / key behaviour** pada level target.
- **Identitas kompetensi:** kode dan nama kompetensi harus persis sesuai direktori. Label level harus konsisten di semua bagian (cover, divider, quiz, teaching notes).
- **Bahasa:** pilihan kata, kejelasan, konsistensi istilah, ejaan, dan tidak ada em-dash (U+2014; standar penulisan Dony, jadi temuan kategori saran). Bahasa Indonesia sebagai default. Istilah Inggris hanya bila memang istilah teknis.
- **Kesesuaian dengan panduan** (Modular Development Guidance 2024 dan template CorpU bila relevan).
- **Kebenaran isi:** definisi, rumus, fakta, dan contoh yang keliru atau usang. Contohnya definisi metrik yang tertukar atau rumus yang terbalik.
- **Relevansi referensi:** referensi harus sesuai domain materi dan benar-benar dipakai di konten. Sumber yang dikutip di slide harus ada di daftar referensi.

### Pola masalah vendor yang sering muncul (cek khusus)
- **Sisa copy-paste dari modul lain:** label atau judul modul lain di footer/divider, speaker notes yang tidak relevan, deskripsi topik yang tertukar, exercise atau ekspektasi jawaban dari domain lain, referensi dari modul lain.
- Nama kompetensi memakai judul modul, bukan nama di direktori.
- Label level berbeda antar-slide (mis. modul L4, tapi divider quiz berlabel FUNDAMENTAL).
- Deskripsi modul berbahasa level rendah ("mengenalkan", "introduction") untuk modul L3–L5.
- Verbatim/speaker notes kosong.
- Penomoran soal atau halaman loncat.
- Summary merangkum materi yang tidak pernah diajarkan.

## Langkah 4 - Cek kriteria per format

| Format | Yang dicek |
|---|---|
| Modul PPT | Kelengkapan format sesuai template (Detail Modul, Lesson, Summary, Pre/Post Quiz, Teaching Notes, References); kesesuaian ilustrasi, grafik, dan tabel dengan isi; ada/tidaknya verbatim per slide; bahasa; kesesuaian durasi di Teaching Notes dengan Detail Modul |
| Video | Kesesuaian visual dengan penjelasan; akurasi subtitle; timing visual vs voice over; balance audio; durasi |
| Audio | Durasi; balance audio; kejelasan pelafalan (termasuk istilah asing) |
| Artikel / reading | Kesesuaian jenis dan kompleksitas bacaan dengan level proficiency; akurasi dan keterlacakan referensi |
| Infografis | Keterbacaan, akurasi data, kesesuaian dengan level |
| Quiz / exam / assessment | Kesesuaian jenis dan kompleksitas soal dengan level proficiency; relevansi dengan materi yang diajarkan; satu kunci jawaban yang benar dan tersedia; distraktor masuk akal; tidak ada petunjuk jawaban di stem; penomoran lengkap |

Acuan kompleksitas per level dan tanda salah level ada di `references/level-kompetensi.md`.

**Catatan penting soal level quiz:** standar soal per level belum disepakati bahkan di internal CorpU, dan ketidaksesuaian level adalah masalah yang berulang. Perlakukan sebagai **wajib diperbaiki**. Selalu sertakan rekomendasi konkret: contoh satu soal yang sudah ditulis ulang sesuai level target, supaya tim peminta atau vendor punya acuan saat mengeksekusi.

## Langkah 5 - Susun hasil review

Format keluaran:

**Ringkasan (1–3 kalimat):** layak / layak dengan revisi / perlu revisi mayor, beserta alasan utama.

**Temuan wajib diperbaiki** dan **Saran** (tabel terpisah):

| # | Lokasi | Temuan | Usulan perbaikan |
|---|---|---|---|

Keparahan:
- **Wajib diperbaiki:** salah konsep/fakta, tidak sesuai level atau learning objective (termasuk kompleksitas soal), identitas kompetensi salah, kunci jawaban salah/tidak ada, format wajib hilang (mis. verbatim), sisa copy-paste yang menyesatkan, audio/subtitle mengganggu pemahaman.
- **Saran:** salah ketik, perbaikan gaya, bahasa minor, tata letak visual, dan peningkatan kualitas yang tidak menghalangi tayang.

Temuan kebenaran isi yang belum pasti diberi tanda **(perlu konfirmasi SME)**.

**Yang sudah bagus:** 2–4 poin konkret. Ini penting supaya vendor/tim tahu apa yang perlu dipertahankan.

**Tidak dapat dicek:** daftar kriteria yang tidak bisa dinilai dari bahan yang diberikan.

**Catatan untuk penerima:**
- Ke vendor: fokus pada temuan dan perbaikan, bahasa formal dan netral.
- Ke tim internal/intern: tambahkan 1–2 pertanyaan pemandu supaya mereka belajar polanya.
- Ke manager: ringkasan dan keputusan (lolos/tidak), detail di lampiran.

Perbaikan dieksekusi oleh tim yang meminta review atau vendor. Reviewer memberi temuan dan contoh, bukan mengerjakan ulang seluruh konten, kecuali diminta.

## Batas skill
- **Video:** tidak bisa ditonton seperti manusia. Yang bisa dilakukan dengan tool media (ffmpeg) dan transkripsi: durasi (akurat), akurasi subtitle vs transkrip (cukup baik), tingkat volume/loudness (sebagian), kecocokan visual dengan narasi lewat cuplikan gambar per beberapa detik (terbatas), dan timing visual vs VO (kasar, selisih <1–2 detik kemungkinan tidak terdeteksi). Hasil review video adalah **penyaringan awal**, jadi review akhir tetap ditonton manusia. Kalau file media atau tool tidak tersedia, kriteria teknis ditandai "tidak dapat dicek".
- **Audio:** durasi dan loudness bisa diukur. Kejelasan pelafalan dinilai dari transkripsi (kata yang salah ditranskrip menandakan pelafalan kurang jelas), tapi tetap perlu didengar manusia.
- Skill ini tidak menggantikan keputusan akhir reviewer manusia. Hasilnya adalah rekomendasi.
