# Aturan modul TCUC

Rangkuman *Modular Development Guidance* (SoDGM Telkom CorpU, pembaruan
2 Februari 2024). Setiap poin di bawah diambil dari dokumen itu - kalau ada
yang berbeda dengan edisi guidance yang berlaku di unit pengguna, edisi
guidance-nya yang menang, dan sebaiknya dikonfirmasi ke pengguna.

## Definisi

Modul adalah dokumen berisi bahan materi pembelajaran (*raw material*) yang
sistematis, berurutan, dan **berdiri sendiri**, terdiri dari **1 sampai 3
topik** beserta kelengkapannya, dipakai sebagai bahan menyusun program/course
secara *plug and play*.

Konsekuensinya: modul tidak boleh mengandalkan modul lain untuk bisa dipahami.
Kalau materi referensi menghasilkan lebih dari 3 topik, itu **lebih dari satu
modul**, bukan satu modul yang kepanjangan.

## Struktur modul (urutan slide)

| # | Bagian | Isi |
|---|---|---|
| 1 | Cover | Judul modul, tanggal *last update* |
| 2 | Detail Modul | Pathway, Sub Pathway, Competency, Key Element, Level, Developer, Version, Approval |
| 3 | Lesson | Modul Pembelajaran, Deskripsi Modul, ELO, Daftar Topik, Keywords, Durasi Waktu Ajar |
| 4 | Navigasi topik | Pita 1–3 segmen; segmen topik yang sedang dibahas disorot |
| 5 | Divider topik | "Topik n – Judul Topik" |
| 6 | Slide materi | Judul slide, verbatim, isi, sumber |
| 7 | Exercise | Aktivitas yang menagih ELO |
| 8 | Summary | 2 poin per topik |
| 9 | References | Harvard style, minimal 2 |
| 10 | Pre & Post Quiz | Minimal 5 soal pilihan ganda per topik, 2 soal per slide |
| 11 | Teaching Notes | Objective/Overview/Peralatan + tabel Section–To Do–Key Activities |
| 12 | Key Behavior | Opsional |

Blok 4–7 diulang untuk tiap topik.

## Batasan angka (dicek otomatis oleh `scripts/periksa_modul.py`)

- 1–3 topik per modul; tiap topik harus menjawab ELO
- **tepat 1 ELO** per modul
- minimal **8**, maksimal **40** slide konten materi (di luar kelengkapan modul)
- Keywords minimal **5** poin, satu keyword maksimal **2 kata** dan bukan kata
  kerja (kecuali istilah teknis)
- Summary **2 poin per topik**
- Pre/post quiz minimal **5 soal pilihan ganda per topik**
- Referensi minimal **2**

## Ketentuan halaman judul / cover

- Nama modul mencerminkan kompetensi yang hendak dicapai; tegas, lugas, selaras
  dengan isi.
- Judul bersifat **generik**, tidak membatasi modul pada target peserta tertentu.
  "Metode Customer Observation" benar; "Customer Observation untuk AM Divisi
  Enterprise" salah.
- Modul berkesinambungan boleh diberi kode penomoran urutan.

## Ketentuan halaman Lesson

**Versi modul** ditulis `m.n.o`, mulai dari `1.1.1`:

| Digit | Berubah kalau | Direview oleh |
|---|---|---|
| m | kebutuhan konten user/perusahaan berubah (mis. ELO berubah) | Capability Analyst |
| n | alur konten & kelengkapan modul berubah (jumlah topik, teaching notes) | Reviewer |
| o | template & tata cara penulisan (typo, kapital) | Modul Developer |

**Developer** - internal Telkom Group: `Nama/NIK/PT Telkom Indonesia`.
Eksternal: `Nama Pengembang (Nama Institusi)`.

**Deskripsi modul** harus lugas, fokus, ringkas. Dilarang memakai kalimat
default seperti "dalam modul ini akan dibahas ...".

**ELO** - satu modul hanya boleh punya satu, mengacu Direktori Kompetensi Edisi
10 dan Bloom's Taxonomy. Kata kerjanya menyesuaikan level kompetensi:

*Technical / Functional*

| Level | Kata kunci |
|---|---|
| Fundamental | Mampu menjelaskan / mampu melakukan |
| Intermediate | Mampu melakukan / mengimplementasi |
| Expert | Mampu mengevaluasi / mendesain |

*Leadership*

| Level | Kata kunci |
|---|---|
| Fundamental | Mampu menunjukkan pemahaman dan mengimplementasikan … bertanggung jawab atas diri sendiri dan rekan |
| Developing | Mampu secara proaktif berkontribusi … diri sendiri dan tim |
| Intermediate | Mampu mengambil tindakan dan mempengaruhi … diri sendiri dan unit |
| Advanced | Mampu mengambil keputusan dan tindakan … diri sendiri dan divisi/fungsi |
| Mastery | Mampu menetapkan visi dan tindakan … dampak di seluruh organisasi |

**Durasi Waktu Ajar** = total menit untuk mengajarkan/mempelajari modul.

## Ketentuan halaman isi / konten

1. Modul dikembangkan memakai template yang telah ditetapkan.
2. Bahasa Indonesia, kecuali istilah teknis yang sudah standar.
3. **Bukan paragraf ala buku teks.** Modul yang dibaca seperti jurnal atau buku
   sudah salah bentuk, meskipun isinya benar. Pecah jadi poin.
4. Setiap isi harus *self-explanatory*, tidak menimbulkan multitafsir.
5. Susun agar mudah dikonversi ke konten myDigiLearn (video, podcast, dokumen).
6. Modul level **Fundamental** perlu topik tambahan di awal sebagai *bridging*
   (pengertian konsep, urgensi pembahasan). Topik bridging boleh berulang di
   modul lain yang berkaitan.
7. **Textual based** - bukan hasil *screen capture* tulisan. Bagan/grafik pun
   digambar ulang, bukan ditempel dari sumber. Gambar wajib hi-res dan jelas.
8. Konten berupa proses/tahapan sebaiknya diberi visualisasi *overview* tahapan
   yang sekaligus berfungsi sebagai navigasi.
9. Ilustrasi kode pemrograman sebaiknya di-*repository* di GITHUBTCU.
10. Semua teks dan gambar harus terbaca jelas dan bebas isu hak cipta.
11. Semua gambar dan kutipan wajib mencantumkan sumber yang jelas.
12. Dua jenis ilustrasi: **Ilustrasi Konten** (memvisualkan materi) dan
    **Ilustrasi Tambahan** (estetika). Porsi Ilustrasi Konten diperbanyak.
13. **Setiap slide wajib punya verbatim** di bawah judul slide: kalimat
    penghubung ke slide sebelumnya (*conjunction*) + gambaran awal isi slide.
14. Kalimat yang ingin di-*highlight* ditebalkan.
15. Singkatan ditulis kepanjangannya di kemunculan pertama.
16. Setiap modul wajib punya Summary, 2 poin per topik.
17. Referensi/sitasi memakai **Harvard Referencing Style**.
18. Referensi online harus valid, aman (https), dan mencantumkan kapan sumber
    diposting serta kapan diakses.
19. Footnote/rujukan modul lain boleh ditambahkan bila perlu.
20. Glosarium bersifat opsional.
21. 8–40 slide konten materi.
22. Quiz minimal 5 soal pilihan ganda per topik.
23. Aktivitas modul harus didesain sesuai ELO. Kalau ELO menuntut peserta
    *menjelaskan*, harus ada aktivitas yang meminta peserta menjelaskan.

## Tata cara penulisan

**Leveling materi** (alfanumerik):

```
1. Level pertama dengan numerik
   a. Level kedua dengan alfanumerik
      i.  Level ketiga dengan angka romawi kecil
      ii. Level ketiga dengan angka romawi kecil
```

**Tipografi** (sudah terpasang di template, jangan diubah):

| Pemakaian | Font | Ukuran minimum |
|---|---|---|
| Cover Title | Calibri Bold | 40 |
| Content Headline | Calibri Bold | 28 |
| Body Text | Calibri | 12 (line spacing 1,5) |

Template aset skill diturunkan dari modul *Level 1 Digital Forensics*, jadi
kopnya memakai **Danantara Indonesia + Telkom Indonesia** dan kanvasnya
50,8 x 28,575 cm. Kalau unit Anda masih memakai kop lama (BUMN + Telkom CorpU),
template asetnya perlu diturunkan ulang dari modul yang memakai kop itu -
lihat `dev/bangun_template.py` di repositori pengembangan skill.

**Continuous page** - kalau satu sub-topik butuh lebih dari satu slide, judulnya
diberi penanda `[1/n]`, `[2/n]`, … Penanda ini **hanya untuk sub-topik**, bukan
untuk topik.

**Warna ITDRI**: `#1F2851` (navy), `#2696A3` (teal), `#888B8C` (abu), `#E7E6E6` (abu muda).

## Guiding principles

1. ELO menjawab TLO yang menjawab kebutuhan user
2. Daftar topik menjawab ELO
3. Isi slide menjelaskan topik
4. Penjelasan slide *self-explanatory* dengan verbatim yang tepat di tiap slide
5. Antar slide saling berhubungan dan tidak kontradiksi
6. Modul tersusun sistematis dan logis
7. Konten terkini, valid, memadai
8. Penulisan sesuai kaidah EYD
9. Proporsi desain visual dan tulisan tepat sasaran
10. Minimal 2 referensi; disarankan memakai modul yang sudah ada
