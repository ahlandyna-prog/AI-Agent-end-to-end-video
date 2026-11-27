# SOGTM Studio Development (`sogtm-studio`)

**SOGTM Studio Development** adalah aplikasi tunggal (*single flagship application*) & *programmatic learning video engine* resmi milik **Divisi Learning Development — SoGTM (School of Go-To-Market)** berbasis **HTML5 Canvas / WebGL / Three.js + WebCodecs Hardware GPU (`Apple Metal` / `NVENC`) + Mediabunny**, dengan antarmuka minimalis bertema *Dark Obsidian-Slate & SOGTM Teal*.

Dirancang untuk menyatukan alur kerja **Anggota Tim (Instructional Designer & Animator)**, **Manager (Reviewer Kualitas & Approver)**, serta **Senior Manager (Pemantau Portofolio Kurikulum Q1–Q4)** dalam satu rumah yang ringan, cepat, dan 100% *real output* di **`http://127.0.0.1:4173`**:

1. **Portofolio L&D Terintegrasi (`[P]` — Pengganti Bersih Dashboard Lama)**:
   - Mendeteksi otomatis seluruh **Unit Pembelajaran (`LU`)** di workspace — baik proyek kanvas kode (`project.json`) maupun folder hasil *render* MP4 (`TC002_*`, `TC271_*`, `CRM_*`) tanpa mengubah isi folder aktif.
   - Menampilkan 4 kartu KPI eksekutif (`Total Unit LU`, `Capaian Target Quarter Q1–Q4`, `Approved LMS`, `Review & Revisi`), filter cepat per Quarter/Kompetensi/Status, *approval* 1-klik (`Draft` / `In Review` / `Revisi` / `Approved LMS`), tombol **`Buka ↗`** untuk langsung menonton/mereview unit mana pun, serta **1-Klik `Unduh Laporan (.csv)`** siap buka di Excel/Sheets.
2. **Kartu Unit Pembelajaran L&D (`TC · Level · KB · LU · Status · LO · PIC`)**:
   - *Pill* kurikulum berindikator status warna di *header* untuk menyimpan struktur kompetensi, nama PIC/ID, dan **Learning Objective (LO)**.
3. **Alat Bantu Kualitas Pedagogis & LMS (`Safe 10% [G]` + `QC L&D [Q]`)**:
   - **`Safe 10% [G]`**: Garis batas aman `10%` player LMS dan zona **Subtitle CapCut / LMS (`#057A7C` 55%)**.
   - **`QC L&D [Q]`**: Pemeriksaan *real-time* resolusi genap LMS, durasi ideal *microlearning* (`<= 6 menit`), kecepatan kata narasi VO aktual (`kata/menit` dari `VO_*.json` atau estimasi `@130 kpm`), puncak sampel audio (`dBFS`), kelengkapan `TC & LO`, serta 2 tombol dokumentasi 1-klik: **`Buat Storyboard Sheet (.jpg)`** dan **`Paket Handover LMS (.md)`**.
4. **Revisi Kotak Frame Berkategori (`Visual` | `Materi` | `Audio VO` | `Timing`) + `Kirim ke Agent ↗`**:
   - Tarik kotak langsung pada *frame* video yang perlu diperbaiki, pilih kategori revisi L&D, lalu klik **`Kirim ke Agent ↗`** untuk menyusun `REVISI_SOGTM.md` dan menyalin komando `/sogtm-orchestrator-learning-video`.
5. **Mastering Audio Broadcast LMS `-14.0 LUFS` Bawaan**:
   - Ekspor MP4 (`720p LMS`, `1080p Master`, `1440p`, `4K`) diakselerasi GPU Apple Metal dengan normalisasi otomatis EBU R128 `-14.0 LUFS` / `-1.0 dBTP` (`48 kHz` stereo).

## Perintah CLI (`sogtm-studio`)

- `sogtm-studio init <folder> [--tc TC-002 --level L3 --kb KB1 --lu LU1 --quarter Q4 --lo "Tujuan belajar"]`
- `sogtm-studio edit [folder]` — membuka proyek atau folder Learning Unit di `http://127.0.0.1:4173`
- `sogtm-studio render <folder> [out.mp4] [--scale N] [--no-lufs]`
- `sogtm-studio stills <scene.html> <outDir> <t1> <t2> ...`
- `sogtm-studio events <scene.html> <out.json>`
- `sogtm-studio doctor` | `sogtm-studio restart` | `sogtm-studio stop`

## Lisensi

Berlisensi [MIT](LICENSE) (lihat [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).
