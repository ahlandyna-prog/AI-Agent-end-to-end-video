# Panduan Desain per Level Proficiency

> Status: panduan kerja internal. Pemetaan level → Bloom, kedalaman, dan bentuk soal di bawah adalah **usulan** yang
> disusun dari pola key behaviour direktori (L1 menjelaskan → L2 mengidentifikasi/mengolah dengan supervisi →
> L3 menganalisis/menerapkan mandiri → L4 mengevaluasi/merekomendasikan/merancang → L5 menetapkan arah strategis).
> Standar soal per level **belum disepakati resmi** di internal CorpU. Selalu utamakan kata kerja di key behaviour
> spesifik; tabel ini hanya pengisi saat key behaviour tidak eksplisit.

## 1. Level, label, dan kedalaman

| Level | Nama | Label modul lama | Ranah Bloom dominan | Kedalaman materi | Jenis contoh/kasus |
|---|---|---|---|---|---|
| 1 | Fundamental | [Fundamental] | Remember, Understand | Konsep, definisi, komponen, alasan "mengapa penting". Tanpa prasyarat teknis. | Ilustrasi sederhana, analogi, contoh di Telkom Group secara umum |
| 2 | Developing | [Intermediate] | Understand, Apply (dengan supervisi) | Langkah/prosedur dasar, mengidentifikasi & mengumpulkan data, menggunakan tools dasar | Latihan terpandu, checklist, worked example |
| 3 | Intermediate | [Intermediate] | Apply mandiri, Analyze | Menganalisis, memecahkan masalah operasional, memilih metode | Studi kasus operasional dengan data, troubleshooting |
| 4 | Advanced | [Expert] | Evaluate | Mengevaluasi, mengintegrasikan, merancang kerangka/solusi, merekomendasikan ke stakeholder | Kasus kompleks multi-variabel, trade-off, rekomendasi ke manajemen |
| 5 | Mastery | [Expert] | Create, strategic Evaluate | Arah strategis, kebijakan/pedoman, inovasi, tata kelola lintas organisasi | Skenario strategis, benchmarking industri, perumusan kebijakan |

Label [Intermediate] dan [Expert] terlalu lebar. Di workbook selalu tulis level 1–5.

## 2. Menurunkan course dari key behaviour

- **1 key behaviour = 1 course.** Jangan menggabung atau memecah key behaviour. Jumlah course per level = jumlah
  key behaviour level tersebut di direktori.
- Salin key behaviour **verbatim** (script `build_xlsx.py` menolak yang tidak verbatim).
- **Judul course**: ringkas (≤8 kata), berbasis hasil, bukan salinan key behaviour. Contoh:
  KB "Mampu menjelaskan konsep dasar product analytics serta mengidentifikasi jenis data dan metrik..." →
  "Dasar Product Analytics: Data & Metrik Produk Digital".
- **ELO (course objective)** memakai format ABCD singkat: *Setelah mengikuti course ini, peserta mampu
  [kata kerja terukur sesuai level] [objek] [kondisi/konteks] [kriteria bila ada]*. Kata kerja ELO tidak boleh
  lebih rendah dari kata kerja key behaviour (KB "menganalisis" → ELO minimal "menganalisis", bukan "menjelaskan").

## 3. Memecah course menjadi 3 topik

Pola default (pilih yang paling cocok dengan kalimat key behaviour):

| Pola | Topik 1 | Topik 2 | Topik 3 | Cocok untuk |
|---|---|---|---|---|
| Konsep → Komponen → Penerapan | Apa & mengapa | Unsur/jenis/kerangka | Contoh penerapan di konteks kerja | L1 |
| Persiapan → Proses → Output | Sumber & persiapan | Langkah/prosedur | Hasil, cek mutu, pelaporan | L2 |
| Metode → Analisis → Keputusan | Memilih metode | Menjalankan analisis/penerapan | Menafsirkan & menindaklanjuti | L3 |
| Kriteria → Evaluasi → Rekomendasi | Kerangka/kriteria evaluasi | Mengevaluasi & mengintegrasikan | Menyusun & mengomunikasikan rekomendasi | L4 |
| Konteks strategis → Arah → Tata kelola | Tren & proyeksi | Merumuskan arah/kebijakan/pedoman | Mengawal implementasi & inovasi | L5 |

Kalau key behaviour memuat beberapa kata kerja/objek (mis. "menjelaskan X, Y, dan Z"), petakan tiap objek ke topik.
Setiap topik harus jelas menyumbang ke ELO; tidak boleh ada topik "pengisi".

Topik tidak boleh tumpang tindih dengan course lain di level yang sama. Topik di level lebih tinggi boleh
merujuk (bukan mengulang) topik level di bawahnya.

## 4. Ringkasan core information per topik

Tujuan: menjadi bahan inti yang bisa langsung dikembangkan menjadi modul PPT/artikel/video oleh developer atau vendor.

- Panjang 120–250 kata, paragraf padat, bahasa Indonesia sederhana.
- Isi: definisi/penjelasan inti, langkah atau kerangka utama, poin yang sering salah dipahami, kaitan ke pekerjaan.
- Kedalaman mengikuti level (tabel bagian 1). L1 jangan memuat rumus/analisis lanjutan; L4–L5 jangan berhenti di definisi.
- `key_points`: 3–5 poin yang wajib muncul di materi.
- `key_terms`: istilah yang perlu didefinisikan di materi.
- `example_context`: contoh kasus relevan dengan Telkom Group/telekomunikasi/digital. Kalau memakai data, tulis
  "(data ilustratif)". Jangan menyebut angka, nama proyek, atau kebijakan internal Telkom sebagai fakta kecuali
  pengguna memberikannya.
- `reference_suggestion`: **arah** referensi (mis. "standar ISO terkait", "dokumentasi resmi tools X", "kebijakan internal
  perusahaan tentang ..."). Sebut judul/standar spesifik **hanya** bila benar-benar yakin ada; kalau tidak, tulis jenisnya
  saja dan beri tanda "perlu dicari & diverifikasi". Jangan mengarang judul buku, penulis, URL, atau nomor regulasi.
- Tandai isi yang teknis/berisiko keliru di `sme_notes`.

## 5. Format konten & durasi (usulan default)

| Level | Format dominan | Durasi per topik | Durasi per course |
|---|---|---|---|
| 1 | Video explainer / artikel / infografis + kuis | 10–15 mnt | 30–45 mnt |
| 2 | Modul PPT + worked example / demo video | 15–20 mnt | 45–60 mnt |
| 3 | Modul PPT + studi kasus + latihan praktik | 20–30 mnt | 60–90 mnt |
| 4 | Studi kasus kompleks, diskusi/coaching, proyek mini | 30–45 mnt | 90–135 mnt |
| 5 | Forum strategis, benchmarking, proyek/paper kebijakan, mentoring | 45–60 mnt | 135–180 mnt |

Angka durasi adalah estimasi awal, bukan standar resmi. Sesuaikan jika pengguna punya standar HPL/CorpU.

## 6. Asesmen per level (usulan)

| Level | Bentuk asesmen | Tingkat kognitif soal | Contoh bentuk butir |
|---|---|---|---|
| 1 | Pilihan ganda 5–10 butir | Pemahaman konsep | "Manakah yang merupakan definisi ...?" / "Mengapa ... penting?" |
| 2 | Pilihan ganda berbasis skenario sederhana + latihan terpandu | Aplikasi prosedur | "Diberikan data berikut, langkah pertama yang tepat adalah ..." |
| 3 | Studi kasus (PG skenario / jawaban singkat), tugas praktik | Analisis | "Berdasarkan hasil ..., apa penyebab paling mungkin dan tindakan yang tepat?" |
| 4 | Case analysis + rekomendasi tertulis, dinilai rubrik | Evaluasi | "Evaluasi dua opsi solusi berikut dan susun rekomendasi ke manajemen." |
| 5 | Proyek/paper strategis, presentasi ke panel | Kreasi/strategis | "Rumuskan arah/pedoman ... untuk 2–3 tahun ke depan beserta tata kelolanya." |

Kalau platform hanya mendukung pilihan ganda: tetap tulis bentuk ideal, lalu tambahkan versi PG skenario sebagai
kompromi, dan catat bahwa PG mengukur pengetahuan, bukan kemampuan praktik.

Indikator Kirkpatrick L3 (perilaku di pekerjaan) diturunkan langsung dari kalimat key behaviour.

## 7. Implementation (default HPL)

- Mode default: self-paced digital di platform pembelajaran (HPL), kecuali level 4–5 yang disarankan blended
  (self-paced + sesi coaching/diskusi/proyek).
- Urutan: level naik; dalam satu level ikut urutan key behaviour di direktori kecuali ada ketergantungan logis.
- Gating: lulus asesmen course sebelum lanjut ke level berikutnya (usulan; konfirmasi ke pemilik program).
