---
name: bank-soal-exam-assessment-hpl
description: "Membuat file EXAM, ASSESSMENT, dan QUIZ bilingual dari materi Konten HPL di OneDrive (quiz per section."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/bank-soal-exam-assessment-hpl`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/bank-soal-exam-assessment-hpl` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Bank Soal EXAM, ASSESSMENT & QUIZ - Konten HPL

Membangun file EXAM, ASSESSMENT, dan QUIZ untuk learning path di
`Konten HPL (Ready to Publish)` (OneDrive, PT Telkom Indonesia - ITDRI/SOGTM).
Struktur konten: **Learning Path > Course > Section > Konten**.

Ada **tiga template berbeda**:

| Jenis | Template | Isi |
|---|---|---|
| EXAM | `Template_Import_Exam.xlsx` (lama) | 10 soal per Section, tanpa tipe & explanation |
| ASSESSMENT | `Assessment_Template_Competency_Level.xlsx` (baru, sejak 29 Sep 2026) | 15 soal per LP, bertipe per level kompetensi, dengan explanation ID+EN dan Bundle (kode & level kompetensi) |
| QUIZ | `Quiz_Template_Competency_Level.xlsx` (sejak 1 Okt 2026) | 10 soal per Section, mutu & tipe soal sama dengan ASSESSMENT (pola 4-3-3), **explanation per opsi** ID+EN (BENAR./SALAH.), Bundle per Section |

Pekerjaan dijalankan **per batch** (3–7 LP sekali jalan).

**Selalu tanyakan dulu sebelum eksekusi** bila ada keraguan soal template, format, atau keputusan lain
(instruksi tetap Dony). Utamakan kejujuran: tandai ketidakpastian, jangan mengarang sumber/angka/fitur produk.

## Bahan skill (template, panduan level, skrip)

Semua bahan tersimpan di **folder skill** milik Dony di OneDrive - bukan di folder Konten HPL:

`/Users/930224/Library/CloudStorage/OneDrive-PT.TelekomunikasiIndonesia/LEARNING/AI Agent Skill/skill collection/create exam and assessment/`

```
templates/Template_Import_Exam.xlsx                  ← template EXAM
templates/Assessment_Template_Competency_Level.xlsx  ← template ASSESSMENT
templates/Quiz_Template_Competency_Level.xlsx       ← template QUIZ
panduan-level/l1.py l2.py l3.py                      ← panduan resmi level 1–3 (l4.py, l5.py: level 4–5, belum dipakai)
panduan-level/ATURAN-ASSESSMENT.md                   ← aturan untuk subagent ASSESSMENT (= bagian 3B)
panduan-level/ATURAN-QUIZ.md                         ← aturan untuk subagent QUIZ (= bagian 3C)
scripts/ex2.py      ekstraktor kuis multi-format (5 format)
scripts/prep.py     artikel → art/<p>_c<C>_s<S>.txt, kuis → src_<p>.txt, EXAM+ASSESSMENT lama → asm/exam_<p>.txt
scripts/chk.py      pemeriksa EXAM (jumlah, sebaran kunci, panjang opsi, akhiran stem)
scripts/mk.py       perakit JSON EXAM per LP (make(lp, abbr, courses, prefix, outname))
scripts/buildlp.py  pembangun .xlsx EXAM + verifikasi + manifest.json
scripts/chk_as.py   pemeriksa ASSESSMENT format baru
scripts/build_as2.py pembangun .xlsx ASSESSMENT format baru
scripts/stres.py    catat mtime ASSESSMENT dari hasil stage ke mtimes.json
scripts/chk_qz.py   pemeriksa QUIZ (10 soal, 4-3-3, explanation per opsi)
scripts/build_qz.py pembangun .xlsx QUIZ
README-CARA-INSTALL-v3.md, Skill-Bank-Soal-HPL-portabel-v3.zip  ← paket untuk ChatGPT/Gemini
```

**Di awal sesi:**
1. Pastikan folder skill dan folder `Konten HPL (Ready to Publish)` tersambung. Bila folder skill belum tersambung,
   minta akses (`device_request_folder_access`) ke jalur di atas.
2. `device_stage_files` seluruh isi `templates/`, `panduan-level/`, dan `scripts/` (21 file) ke container
   (masuk ke `/mnt/user-data/uploads/create exam and assessment/...`).
3. Siapkan direktori kerja W (di scratchpad), salin `scripts/*.py` ke W, lalu set:
   - `HPL_TEMPLATE=<staged>/templates/Template_Import_Exam.xlsx`
   - `HPL_AS_TEMPLATE=<staged>/templates/Assessment_Template_Competency_Level.xlsx`
   - `HPL_QZ_TEMPLATE=<staged>/templates/Quiz_Template_Competency_Level.xlsx`
   - `HPL_ROOT` = folder Konten HPL yang di-stage (default skrip: `/mnt/user-data/uploads/Project Hyper Personalized
     Learning - Documents/Konten HPL (Ready to Publish)`)
   Skrip membaca modul soal dan menulis keluaran di **direktori kerja (cwd)**, jadi jalankan dari W.
4. Baca penuh panduan level yang relevan dan `ATURAN-ASSESSMENT.md` (plus `ATURAN-QUIZ.md` untuk QUIZ) sebelum menulis
   atau mendelegasikan soal.

Bila folder skill tidak dapat dijangkau, minta Dony melampirkan template dan `prompts.zip` di chat. Jangan menebak isi
template atau panduan dari ingatan.

Bila skrip, template, atau aturan berubah: perbarui file di folder skill (stage dulu, commit dengan `expectedMtimeMs`),
perbarui paket portabel bila relevan (versi baru diberi nama baru, versi lama tidak dihapus), lalu sampaikan ke Dony.

## 0. Mulai dari catatan progres

Sebelum apa pun, baca dokumen progres di project (`project_read`, biasanya
`claude/progress-exam-assessment-hpl.md`). Dokumen itu memuat: learning path yang sudah
selesai, yang tersisa, keputusan khusus per LP, dan daftar temuan yang menunggu konfirmasi.
Jangan mengulang LP yang sudah dikerjakan. Per 29 Sep 2026: seluruh 43 ASSESSMENT sudah dikonversi ke template baru.

Kalau dokumennya belum ada, buat di akhir batch pertama. Progres QUIZ dicatat di bagian tersendiri dokumen yang sama
(per LP: section yang sudah punya QUIZ).

## 1. Aturan yang sudah disepakati (jangan diubah tanpa konfirmasi)

### Umum
- Score **100**, 4 opsi **A–D**, Option E dikosongkan, bilingual **Indonesia + Inggris**.
- Penamaan: `EXAM_<abbr>_C<n>_Section<m>.xlsx` dan `ASSESSMENT_<abbr>.xlsx` (QUIZ: lihat bagian QUIZ),
  dengan `<abbr>` seperti `DM_Fundamental`, `ETA_Intermediate`, `IDM_Developing`
  (Data Analytics = `DA_`, Data Architecture = `DArch_` - jangan tertukar).
- **Konteks Telkom OPSIONAL dan DIBATASI maksimal 20% tiap paket soal** (ASSESSMENT: ≤3 dari 15;
  EXAM & QUIZ: ≤2 dari 10). Yang dihitung: penyebutan Telkom, Telkomsel, IndiHome, IndiBiz, Neucentrix, STO, EBIS,
  Kominfo/Komdigi, dsb. Soal lain memakai konteks netral ("sebuah perusahaan telekomunikasi", "Perusahaan A").
- Artikel/modul (.docx/.pdf) dipakai sebagai sumber, terutama bila kuis section tidak valid atau tidak ada.

### EXAM (template lama)
- `Template_Import_Exam.xlsx`, isi **hanya** sheet `Multiple Choice Single Answer`.
- 1 file per folder Section, **10 soal**. Pool soal satu course = gabungan seluruh kuis course tersebut
  (kuis sumber umumnya 5 soal per section, dikembangkan jadi 10). Antar section satu course tidak boleh berulang.
- Kolom Competency Code/Level tidak ada di template import.
- **Gaya soal mengikuti level LP**:
  - *Fundamental* → konsep/teori (istilah, mekanisme, perbedaan konsep, klasifikasi)
  - *Developing* → pemahaman praktis (penerapan pada pekerjaan, memilih langkah kerja, membaca hasil)
  - *Intermediate* → situasional/studi kasus (situasi kerja konkret, lalu tindakan paling tepat)

### ASSESSMENT (template baru - kompetensi)
- 1 file per LP, **15 soal**, diletakkan di **root folder LP** (menimpa file lama).
- Sheet `Bundle Question Details`: B1 = Bundle Title (nama LP, mis. "Data Analytics Fundamental"),
  B2 = Competency Code (harus ada di sheet MASTER Competencies), B3 = Competency Level (angka).
- Sheet `Multiple Choice Single Answer`, kolom: Score | Question Type | Question (IND) | Answer | Explanation (IND) |
  Option A–E (ID) | Question (EN) | Explanation (EN) | Option A–E (EN). Sheet lain dibiarkan kosong.
- Level: **Fundamental = 1, Developing = 2, Intermediate = 3**.
- Tipe soal per blok (hard gate, nilai kolom Question Type persis):

| Level | Soal 1–5 | Soal 6–10 | Soal 11–15 |
|---|---|---|---|
| 1 Fundamental | Recall | Understand | Identify |
| 2 Developing | Apply | Operate | Modify |
| 3 Intermediate | Apply | Compare | Complete |

- Sumber = artikel, kuis sumber, dan EXAM LP tersebut (pengganti "Key Behaviour" di panduan). Course terwakili
  seimbang (3 course → ±5 soal/course; 2 course → 7–8; 1 course → semua section), tiap section sebisa mungkin ≥1 kali.
- **Bukan salinan/parafrase-dekat** stem EXAM, ASSESSMENT lama, atau kuis sumber.

### QUIZ (template kompetensi, explanation per opsi)
- 1 file per **Section**, **10 soal**, diletakkan di **folder Section**.
- Template `Quiz_Template_Competency_Level.xlsx`. Sheet `Bundle Details` (bukan `Bundle Question Details`):
  B1 = **judul Section**, B2 = Competency Code, B3 = Level (angka). B4/B5 Case Study **dikosongkan**.
- Sheet `Multiple Choice Single Answer`, kolom A–X: Score | Question (IND) | Answer | Option A–E (ID) | Question (EN) |
  Option A–E (EN) | Explanation A–E (ID) | Explanation A–E (EN). **Tidak ada kolom Question Type.**
- **Mutu & tipe soal sama dengan ASSESSMENT** (definisi tipe, kerangka pengecoh, penyesuaian Dony), dengan sebaran
  **4-3-3**: soal 1–4 / 5–7 / 8–10 = Recall/Understand/Identify (L1), Apply/Operate/Modify (L2),
  Apply/Compare/Complete (L3). Tipe dicatat di modul kerja untuk verifikasi.
- Nama file: `Quiz_Video_<TC tanpa strip>_LVL<n>_V1_<Judul_Section>.xlsx`
  (mis. `Quiz_Video_TC118_LVL3_V1_Kebutuhan_Bisnis_ke_Desain_Visual.xlsx`). Angka di depan nama file contoh Dony
  (`10_...`) hanya urutan proses pekerjaan lain, **tidak dipakai**.
- File contoh Dony dibuat sebelum ada aturan panjang opsi, jadi melanggar batas opsi benar terpanjang (6/10).
  Contoh itu acuan **format dan gaya explanation saja**; batas panjang opsi tetap berlaku dan **tidak dilonggarkan**.
- Sumber = artikel/modul dan kuis sumber section tersebut; bukan salinan/parafrase-dekat kuis sumber, EXAM section itu,
  atau ASSESSMENT LP.

Kode kompetensi yang sudah dipakai: TC-017 PPM, TC-039 ETA, TC-102 DL, TC-103 Edge Computing, TC-104 ML, TC-105 NLP,
TC-113 Data Analytics, TC-114 Data Architecture, TC-115 Data Engineering, TC-116 Data Privacy & Assurance,
TC-117 Data Science Management, TC-118 Data Visualization, TC-119 Database Management, TC-120 Integrated Data Management,
TC-140 Digital Marketing, TC-161 Solution Architecture. Selalu cocokkan dengan sheet MASTER Competencies.

## 2. Alur kerja

### 2.1 Enumerasi struktur

File OneDrive berstatus *cloud-only* **tidak terbaca** lewat shell di perangkat. Enumerasi memakai
`mcp__remote-devices__device_list_dir` (recursive) pada folder yang ter-connect. Catat jumlah course dan section per LP -
**jangan berasumsi 3 course × 3 section**; sudah ditemui LP dengan 1 atau 2 course, 4 atau 10 section, section kosong,
dan artikel yang sama disalin ke beberapa section.

Periksa juga apakah LP punya kuis di **root folder** (pola `<Nama> LV3 - Course N - Section M.xlsx`).
Bila ada, itulah yang dipakai; kuis di dalam folder section diabaikan.

### 2.2 Stage sumber

`mcp__remote-devices__device_stage_files` dengan `acknowledge_cloud_downloads: true` (maks 50 file per panggilan).
Untuk EXAM cukup kuis `.xlsx` dulu; artikel belakangan bila perlu. Untuk ASSESSMENT format baru, stage **seluruh** isi LP:
kuis (.xlsx/.docx), artikel (.docx/.pdf), EXAM, dan ASSESSMENT lama (wajib juga - itu menghidrasi file cloud dan memberi
`mtimeMs` untuk commit).

Catatan teknis:
- Nama file/folder dengan **NBSP (U+00A0)** harus ditulis sebagai escape `\u00a0` di JSON path; NBSP literal
  ternormalisasi dan gagal "does not exist".
- Hasil stage yang terlalu besar disimpan ke file tool-result; parse dengan `stres.py` untuk mencatat
  mtime ASSESSMENT ke `mtimes.json`.
- Commit ke file yang masih placeholder cloud ditolak - stage dulu.

### 2.3 Ekstraksi

- Kuis xlsx: `ex2.py`, sudah menangani lima format. Bila section mengembalikan 0 soal, periksa formatnya
  dengan openpyxl (`wb.sheetnames` + 5 baris pertama tiap sheet) sebelum menyimpulkan kuisnya kosong. Kuis bisa juga
  .docx berisi tabel (jawaban benar ditandai "✓ Jawaban Benar").
- Cek duplikat antar section dengan hash stem pertama tiap file - kuis identik antar section = salah unggah, laporkan.
- Untuk ASSESSMENT: `python3 prep.py <prefix> "<folder LP>"` (butuh pandoc & pdftotext) mengubah artikel ke
  `art/<p>_c<C>_s<S>.txt` (artikel ganda → akhiran `_2`; modul di root course → `s0`), kuis ke `src_<p>.txt`, dan stem
  EXAM + ASSESSMENT lama ke `asm/exam_<p>.txt` (bahan pembanding anti-salin).

### 2.4 Penulisan soal (subagent paralel, satu per LP)

Setiap subagent diberi: direktori kerja, jalur `ATURAN-ASSESSMENT.md` dan panduan level yang di-stage, lokasi sumber,
prefix, TC & level, catatan cakupan (jumlah course, section duplikat, section tanpa kuis/artikel), perintah verifikasi
mandiri, dan format laporan (output chk, jumlah soal Telkom, pemetaan soal→course/section, temuan janggal hanya yang
benar-benar terlihat di file). Instruksi lengkap sejak awal → umumnya 0 masalah pada pass pertama.

**EXAM** - modul per course (`<prefix>_c1.py` berisi list S1, S2, S3, dan S4 bila ada) dengan tuple
(huruf kunci menunjuk posisi opsi benar pada **kedua** daftar):
```python
("B", "pertanyaan ID...", ["opsi A","opsi B","opsi C","opsi D"], "question EN...", ["option A","option B","option C","option D"])
```
Verifikasi `python3 chk.py <modul...>` sampai 0 masalah.

**ASSESSMENT** - `<prefix>_as2.py` berisi `A` = list 15 dict berurutan:
```python
{"type": "Recall", "ans": "B", "qid": "...", "oid": [4 opsi ID], "eid": "Opsi B benar karena ... Opsi A kurang tepat karena ...",
 "qen": "...", "oen": [4 opsi EN], "een": "Option B is correct because ... Option A is wrong because ..."}
```
Stem boleh multi-baris ("\n"). Verifikasi: `python3 chk_as.py <prefix>_as2 <level>` sampai `TOTAL MASALAH: 0`,
lalu tinjau sendiri checklist validasi (Section 7) panduan level.

**QUIZ** - satu modul per section, `<prefix>_qz_c<C>s<S>.py` berisi `Q` = list 10 dict:
```python
{"type": "Apply", "ans": "C", "qid": "...", "oid": [4 opsi ID], "xid": ["SALAH. ...","SALAH. ...","BENAR. ...","SALAH. ..."],
 "qen": "...", "oen": [4 opsi EN], "xen": ["INCORRECT. ...","INCORRECT. ...","CORRECT. ...","INCORRECT. ..."]}
```
Verifikasi: `python3 chk_qz.py <modul> <level>` sampai `TOTAL MASALAH: 0`. Satu subagent dapat menangani seluruh
section satu LP (sumber satu LP sama), dengan `ATURAN-QUIZ.md` + `ATURAN-ASSESSMENT.md` + panduan level.

### 2.5 Bangun

EXAM: `make()` dari `mk.py` → `lp_<x>.json`, lalu `python3 buildlp.py out_bN lp_a.json lp_b.json ...`
→ target 0 duplikat, 0 issue. (`mk.py`/`buildlp.py` hanya membuat ASSESSMENT format lama bila modul `<prefix>_as.py`
ada - jangan dipakai lagi untuk ASSESSMENT.)

ASSESSMENT:
```bash
b(){ python3 chk_as.py $1_as2 $4 | tail -1; python3 build_as2.py $1_as2 "$2" $3 $4 out_bNN/ASSESSMENT_$5.xlsx \
     && cp out_bNN/ASSESSMENT_$5.xlsx /mnt/user-data/outputs/batchNN/; }
b daf "Data Analytics Fundamental" TC-113 1 DA_Fundamental
```

QUIZ:
```bash
python3 chk_qz.py daf_qz_c1s1 1 | tail -1
python3 build_qz.py daf_qz_c1s1 "<judul Section>" TC-113 1 out_qNN/Quiz_Video_TC113_LVL1_V1_<Judul>.xlsx \
  && cp out_qNN/*.xlsx /mnt/user-data/outputs/quizNN/
```
`build_qz.py` menolak kode yang tidak ada di MASTER Competencies.

### 2.6 Commit ke OneDrive

`mcp__remote-devices__device_commit_files` dengan `stagedPath` (di `/mnt/user-data/outputs/batchNN/`) dan
`devicePath` = `~/mnt/<folder connected>/Konten HPL (Ready to Publish)/<LP>/…` (QUIZ: folder Section; EXAM: pakai `device_sub` dari
`manifest.json`) persis mengikuti nama folder apa adanya (penamaan tidak konsisten: `Section 1 - ...`, `1. ...`,
spasi hilang, NBSP). Untuk menimpa file yang ada, sertakan `expectedMtimeMs` dari hasil stage agar suntingan pengguna
tidak tertimpa; bila ditolak karena mtime berubah, stage ulang - jangan `force`.

### 2.7 Perbarui catatan progres

`project_write` ke dokumen progres setelah **setiap batch**: bagian batch (LP, jumlah soal Telkom per LP, catatan cakupan),
progres x/total, catatan teknis baru, dan **setiap temuan sumber yang janggal** (bagian "Perlu validasi manusia").

## 3. Aturan penulisan soal (bagian paling menentukan mutu)

Sampaikan **sejak awal** kepada penulis soal. Memperbaikinya di belakang jauh lebih mahal.

### 3A. Berlaku untuk EXAM dan ASSESSMENT
1. **Jumlah**: tiap list S1/S2/S3/S4 EXAM tepat 10 soal; ASSESSMENT tepat 15 soal; QUIZ tepat 10 soal.
2. **Jangan menyalin stem kuis sumber**, dan **jangan menyalin stem EXAM ke ASSESSMENT**. Tulis pertanyaan baru pada
   tema yang sama. Pelanggaran aturan kedua ini pernah terjadi dua kali dan selalu mahal diperbaiki.
3. **Bahasa**: Indonesia baku ragam profesional; Inggris baku, sepadan dengan versi ID.
4. **Stem** diakhiri elipsis (`... adalah...` / `... is...`) atau tanda tanya. Jangan `... adalah berikut.` / `... is this.`
5. **Opsi harus sulit ditebak** (ID dan EN):
   - Pengecoh **serinci** opsi benar (melompati validasi, tunduk pada tekanan pemangku kepentingan, menyimpulkan dari
     bukti terbatas, menunda tanpa dasar, menyerahkan tanggung jawab, menukar definisi, perbaikan parsial).
   - **Jangan** menulis opsi benar sebagai satu-satunya opsi yang merinci seluruh rangkaian tindakan - jawaban jadi
     tertebak dari panjangnya (pernah terjadi pada 371 dari 510 pasangan opsi dalam satu batch; perbaikannya tiga putaran).
   - Opsi benar tidak lebih panjang >**20 karakter** dari pengecoh terpanjang; rentang panjang opsi ≤**45 karakter**;
     opsi benar menjadi terpanjang maks **40%** soal (ASSESSMENT: ≤6 dari 15; QUIZ: ≤4 dari 10).
   - Tanpa "semua/tidak ada di atas"; hindari kata absolut kecuali sumbernya begitu.
6. **Distribusi kunci** merata; tidak ada huruf melebihi 40% soal.
7. **Jawaban benar harus benar** menurut artikel/praktik baku; jangan mengarang fitur produk/standar.
8. **Konteks Telkom ≤20%** per paket (lihat bagian 1).

### 3B. Khusus ASSESSMENT (template kompetensi)
Rincian lengkap ada di `panduan-level/ATURAN-ASSESSMENT.md`; panduan resmi di `l1.py`/`l2.py`/`l3.py`.

**Penyesuaian Dony (mengalahkan panduan level bila bertentangan):**
1. Konteks Telkom opsional, maks **3 dari 15** soal.
2. **L3 Apply TIDAK wajib berbentuk mengurutkan langkah.** Soal Intermediate harus lebih sulit daripada Developing:
   penalaran lebih dalam, menimbang beberapa faktor/kendala, pemahaman kasus spesifik. Soal urutan boleh sesekali saja.
3. Abaikan bagian panduan tentang ekstraksi file Key Behaviour dengan pandas, STATE/RESUME, dan ekspor JSON.

**Definisi tipe (ringkasan panduan l1/l2/l3):**
- *Recall*: mengambil fakta/definisi/aturan dari materi. *Understand*: menafsirkan makna/tujuan/implikasi konsep.
  *Identify*: mengenali artefak/risiko/peran/langkah dasar yang tepat dalam skenario singkat. L1 tidak memakai studi kasus
  berat.
- *Apply (L2)*: skenario pemecahan masalah; pengecoh = kesalahan penerapan yang masuk akal tapi gagal karena alasan halus.
  *Operate*: implementasi proses/konfigurasi; pengecoh = langkah kredibel tapi terlewat/salah urutan/usang.
  *Modify*: stem memuat **proses bercacat ≥4 langkah bernomor** ("1. …") di ID & EN; pengecoh = perbaikan parsial.
- *Apply (L3)*: kasus spesifik dengan beberapa kendala yang harus ditimbang (boleh sesekali urutan).
  *Compare*: ≥2 kandidat solusi dengan trade-off + kendala eksplisit; tepat satu opsi memenuhi semua kendala, tiap pengecoh
  gagal **satu** kendala tertentu. *Complete*: status pekerjaan + kendala eksplisit + praktik baik tersirat; pilih langkah
  pelengkap terbaik; dua pengecoh "hampir benar" (gagal satu syarat), satu masuk akal tapi salah konteks.
- Pengecoh: kerangka tiga lapis - miskonsepsi umum, pemahaman parsial, logika masuk akal tapi keliru dalam konteks.

**Explanation (ID & EN)**, ±2–4 kalimat, khas tiap soal, selalu menyebut huruf keempat opsi:
"Opsi B benar karena … Opsi A kurang tepat karena …; Opsi C …; Opsi D …" /
"Option B is correct because … Option A is wrong because …; Option C …; Option D …".

**Sebaran kunci**: tetapkan urutan kunci sebelum menulis; huruf sama maks 2 berturut-turut; tanpa pola berulang periode
≤4 (ABAB, ABCABC); tiap huruf 2–5 kali.

### 3C. Khusus QUIZ
Semua aturan 3A dan 3B berlaku (kecuali format explanation dan sebaran kunci di bawah). Rincian: `ATURAN-QUIZ.md`.
- **Explanation per opsi**, ID dan EN. Opsi benar diawali `BENAR.` / `CORRECT.`, pengecoh `SALAH.` / `INCORRECT.`.
  Setelah label: ±2 kalimat (±150–260 karakter). Pengecoh: sebut **nama kekeliruannya** lalu **akibatnya** dalam konteks
  soal; opsi benar: prinsip yang membuatnya tepat. Tidak menyebut huruf opsi; empat explanation tidak boleh kembar.
- **Sebaran kunci 10 soal**: tiap huruf 1–4 kali; huruf sama maks 2 berturut-turut; tanpa pola berulang periode ≤4.
- Konteks Telkom maks 2 dari 10.

## 4. Menangani anomali materi sumber

Anomali sering terjadi: folder section kosong, kuis duplikat antar section, kuis/artikel milik course/LP lain (mis. artikel
ML Fund tertaruh di Edge Int, file EXAM bernama C3 di folder Course 1), artikel yang sama disalin ke semua section, artikel
tak sejalan dengan kuis, tema kuis tidak sejalan dengan judul section, kode kompetensi keliru di nama/isi file, LP bersarang
di folder LP lain, kalimat sarkas/informal, klaim tanpa rujukan, definisi metrik keliru (mis. F1 dijelaskan sebagai recall).

Sikapnya: **ambil asumsi yang paling masuk akal, bangun tetap jalan, lalu laporkan terbuka** - ke pengguna dan ke dokumen
progres. Jangan diam-diam memakai sumber yang salah. Bila kuis suatu section tidak valid, bangun soal dari artikel/modul di
folder yang sama (atau dari judul video bila itu satu-satunya petunjuk tema), lalu catat dasar asumsinya.
Untuk hal yang mengubah file sumber (rename, pindah, menyelaraskan EXAM dengan kuis baru), **tanyakan dulu** - jangan
eksekusi sendiri.

**Jangan melaporkan temuan palsu**: subagent hanya melihat file yang di-stage. Verifikasi ke inventaris OneDrive sebelum
meneruskan klaim "tidak ada artikel/kuis/folder section".

## 5. Lapor ke pengguna (bahasa Indonesia)

Setiap akhir batch: tabel ringkas (LP, level, jumlah soal Telkom, cakupan course), hasil verifikasi apa adanya, temuan
sumber yang perlu konfirmasi, keputusan yang masih menunggu pengguna, dan pengingat bahwa terjemahan Inggris buatan
Claude perlu review bahasa.

Kalau ada mutu yang meleset dan harus diperbaiki di tengah jalan, katakan terus terang apa yang meleset dan berapa
banyak - jangan hanya melaporkan hasil akhirnya.