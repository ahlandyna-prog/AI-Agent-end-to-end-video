# Walkthrough Hasil Penyempurnaan Video `1080p` — TC-002 · Level 3 · KB 3 · LU 3 (*Merancang Kebutuhan Perbaikan yang Terukur*)

> [!IMPORTANT]
> **Pemulihan Versi Tenang & Nyaman Ditonton (`LU 2` Parity — `0% Vertigo / Motion Sickness` · `1080p` · `30 fps` Kontinu · `04:09.50` · `-14.1 LUFS`) + Evaluasi `/sogtm-orchestrator-learning-video`**:
> 1. **Kurva Kamera Edukasi Tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `rot = 0.0°` Level Horizon — `0% Whip Step-Tracking / 0% Dutch Tilt`)**:
>    - Seluruh gerakan kamera hiperaktif yang melompat-lompat antar-kartu (*whip step-tracking* `1 -> 2 -> 3` di `B02`, `B04`, `B06`, `B07`, `B08`), kemiringan layar (*Dutch tilt* `-3.8°` di `B09`), dan *crash-zoom* telah **dihapus 100%** dan dikembalikan ke kurva kamera 2–3 keyframe `easeInOutCubic` yang sangat tenang dan stabil (`z = 0.98..1.08`). Fokus mata penonton dipandu secara alami oleh kemunculan kartu satu per satu (`popCardUniform` + `revealSeqChildren`) dan arah tunjuk karakter.
> 2. **100% Continuous `30fps` Smooth Biomechanical Motion (`0%` Kuantisasi `15fps` *On-Twos* / `0%` Patahan 2-Frame)**:
>    - Seluruh kuantisasi waktu `Math.floor(lt * 15) / 15` (*acting on twos*) dan patahan ekspresi `2-frame snap` pada rig karakter `actDirChar` telah dihapus dan dikembalikan ke **interpolasi kontinu `30fps` penuh (`easeInOutCubic` durasi `0.65–1.05s`)** sehingga gerakan napas, tolehan kepala 2.5D, langkah kaki, dan gestur lengan kembali mengalir halus seperti versi sebelumnya.
> 3. **Pemulihan Kartu Perbandingan Terstruktur Bergaya `LU 2` pada `B10b/10c` (`Disiplin Lakukan vs Jebakan Hindari`) & `B11` (`6 Kendala -> Solusi`)**:
>    - `B10 Act 10b` & `10c` kembali menampilkan **3 Kartu Stasiun Terstruktur** (`DISIPLIN #01..03 • LAKUKAN ✓` dan `JEBAKAN #01..03 • HINDARI ✗`) dengan Raka, Teknisi, dan Nadia terbingkai rapi di meja masing-masing.
>    - `B11` kembali menampilkan **2 Gelombang × 3 Kartu Perbandingan Terstruktur** (`KENDALA #01..#06` yang bertransformasi mulus menjadi hijau `TERATASI ✓` lengkap dengan stepper `1..6` di atas).
> 4. **`B01 Act 1a–1c` (`00:00–00:17.2s`) — Studio Arsitektur, Meja Gambar Top-Down 3 Panel (`Desain Final`, `Denah 12m × 8m`, `RAB Rp 385 Juta`), & Morph 6 Langkah ke 1 Halaman**:
>    - Arsitek Raka menyelesaikan goresan atap rumah di kanvas (`0.00–0.97s`), melangkah mundur memandangi kanvas (`1a`), dilanjutkan meja gambar top-down `90°` dengan tangan `2-Bone IK` (`1b`), dan papan 6 langkah yang bertransformasi menjadi cetak biru 1 halaman (`1c`).
> 5. **`B07` (`02:13.07–02:29.73`) — Meja Arsitek Top-Down Rangkuman 1 Halaman (8 Bagian Utuh `01..08`)**:
>    - Menampilkan ke-8 ubin bagian (`01 Tren & Alasan` s.d. `08 Persetujuan Atasan`) di atas kertas vellum dengan aktor top-down Raka & Nadia (`drawTopDownActor`) yang menunjuk lembut tanpa kamera melompat-lompat.
> 6. **`B12 Act 12b` (`03:52.77–04:09.50`) — *Medium Shot* Gerobak Bakso & Pembeli $\rightarrow$ *Smooth Camera Track-Out* (`z: 1.92 -> 1.00`) + 4 Karakter Berjalan Santai Melambai + Slide-Wipe `"Sampai Jumpa!"` dari Balik Atap Rumah**:
>    - Dibuka saat jeda narasi (`lt = 8.15–9.85s`) dengan *Medium Shot* tenang pada Tukang Bakso yang melayani pembeli di gerobak *Bakso & Mie Ayam* beserta warga yang berjalan di trotoar dan mobil melintas, lalu kamera melakukan *Smooth Track-Out* (`z: 1.92 -> 1.00`, `easeInOutCubic` `2.45s`) menyingkap 4 rumah lingkungan sore hari (`blur: 0 -> 3.6px`) saat ke-4 karakter muncul berjalan santai (`walkFreq = 3.35–3.60`) sambil melambai, diikuti papan **`Sampai Jumpa!`** yang terbit mulus dari balik garis atap rumah (`<clipPath>` di atas `y = 216`).

---

## 1. Video Final `1080p` (`TC002_L3_KB3_LU3_Final.mp4`)

![Video Final 1080p — TC-002 Level 3 KB 3 LU 3 Merancang Kebutuhan Perbaikan yang Terukur](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/TC002_L3_KB3_LU3_Final.mp4)

- **File Master Proyek**: [TC002_L3_KB3_LU3_Final.mp4](file:///Users/macbookpro/Downloads/Programatic%20Video%20-%20SOGTM/TC002_L3_KB3_LU3/TC002_L3_KB3_LU3_Final.mp4)
- **File Master Course**: [TC-002 - Level 3 - KB 3 - LU 3 - Merancang Kebutuhan Perbaikan yang Terukur.mp4](file:///Users/macbookpro/Downloads/TC-002/Level%203/KB%203/LU%203/TC-002%20-%20Level%203%20-%20KB%203%20-%20LU%203%20-%20Merancang%20Kebutuhan%20Perbaikan%20yang%20Terukur.mp4)
- **Live Preview & Timeline Editor (`SOGTM Studio :4173`)**: http://127.0.0.1:4173/p/tc002_l3_kb3_lu3/

---

## 2. Highlight Detail Penyempurnaan Adegan (`B01`, `B03`, `B06`, & `B12` 2-Shot Bakso $\rightarrow$ Track-Out + Slide-Wipe `"Sampai Jumpa!"`)

````carousel
![B01 Act 1a Fase Menggambar (00:00.60) — Di Dalam Studio Arsitektur: Arsitek Raka Menyelesaikan Goresan Atap Rumah di Kanvas](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B01_Act1a_DrawingCanvas.jpg)
<!-- slide -->
![B01 Act 1a Fase Memandangi Kanvas (00:02.80) — Raka Melangkah Mundur & Memandangi Hasil Desain Rumahnya dengan Ekspresi Bangga](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B01_Act1a_StudioBackView.jpg)
<!-- slide -->
![B01 Act 1b (00:08.25) — 1. Desain Final Rumah, 2. Denah Rumah Detail & Ukuran (12m × 8m), serta 3. Rincian Anggaran (RAB Rp 385 Juta)](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B01_Act1b_TopDownDrafting.jpg)
<!-- slide -->
![B01 Act 1c Fase 1 (00:13.60) — Kamera Zoom-In Fokus Penuh ke Papan Enam Langkah Merancang Kebutuhan Terukur](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B01_Act1c_SixStepsBoard.jpg)
<!-- slide -->
![B01 Act 1c Fase 2 (00:15.80) — Hasil Motion Morph Papan 6 Langkah Menjadi Cetak Biru Kebutuhan Terukur Satu Halaman (1–6 Berurutan)](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B01_Act1c_OnePageMorph.jpg)
<!-- slide -->
![B03 Act 3b — Aksi Karakter Kontekstual: Raka Memegang Clipboard Baseline 6 Hari & Teknisi Membawa Diagnostic Tester Router 3 Hari](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B03.jpg)
<!-- slide -->
![B06 Act 6a (00:17.50) — Kamera Zoom-In Fokus ke Peta Dua Kota Uji Coba Lengkap dengan Pembanding 6 Minggu, Aktivasi, Kepuasan, & Ambang ≤ 4 Hari](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B06_Act6a_TwoCityMap.jpg)
<!-- slide -->
![B12 Act 12b Shot 1 (lt = 9.20s, Jeda Narasi) — Medium Shot (MS) Tukang Bakso Menyerahkan Mangkuk Bakso Panas Beruap kepada Pembeli](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B12_Act12b_BaksoMediumShot.jpg)
<!-- slide -->
![B12 Act 12b Shot 2 (lt = 11.65s) — Kamera Track-Out + Rack Focus ke 4 Karakter yang Berjalan Pelan Sambil Melambaikan Tangan & Teks "Sampai Jumpa!" Keluar dari Balik Atap Rumah dengan Bottom Slide-Wipe Animation](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_v10_B12_Act12b_SampaiJumpaSlideWipe.jpg)
<!-- slide -->
![B12 Act 12b Shot 2 Final Hold (lt = 14.80s) — 4 Karakter NusaNet Berjalan Pelan Menyusuri Promenade Malam Sambil Melambaikan Tangan di Bawah "Sampai Jumpa!"](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B12.jpg)
````

---

## 3. Master Storyboard Sheet & Galeri Lengkap 12 Blok (`B01` – `B12`)

![Storyboard Master Sheet — TC-002 Level 3 KB 3 LU 3](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/Storyboard_Master_Sheet_TC002_KB3_LU3.jpg)

````carousel
![B01 (00:00–00:17.20) — Studio Arsitek: Kanvas Rumah Impian, Meja Denah Detail + Ukuran + Rincian RAB, & Motion Morph 6 Langkah ke 1 Halaman](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B01.jpg)
<!-- slide -->
![B02 (00:17.20–00:33.57) — Kasus NusaNet: 2 Prioritas Teratas & Penyelarasan Lintas Fungsi (Penjualan, Operasi, Keuangan)](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B02.jpg)
<!-- slide -->
![B03 (00:33.57–00:55.37) — Langkah 1: Rumuskan Pernyataan Kebutuhan 5 Unsur (6 Hari menjadi 3 Hari dalam 2 Kuartal) & Hindari Solusi Terselubung](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B03.jpg)
<!-- slide -->
![B04 (00:55.37–01:10.70) — Langkah 2: Tetapkan Target Bersama Lintas Fungsi & Buku Catatan Alasan di Balik Tiap Target](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B04.jpg)
<!-- slide -->
![B05 (01:10.70–01:38.57) — Langkah 3: Timbang Jujur Lima Hal, Survei Global 39% Dampak AI pada Laba Operasional, & Biaya Tersembunyi](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B05.jpg)
<!-- slide -->
![B06 (01:38.57–02:13.07) — Langkah 4: Zoom-In Peta Uji Coba Dua Kota (Ambang ≤ 4 Hari) & Pelibatan 4 Ruang Pihak Terkait](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B06.jpg)
<!-- slide -->
![B07 (02:13.07–02:29.73) — Langkah 5: Cetak Biru Rangkuman 1 Halaman Lengkap 8 Bagian (01 Tren s.d. 08 Persetujuan Atasan)](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B07.jpg)
<!-- slide -->
![B08 (02:29.73–02:44.50) — Pemisahan Keputusan Sendiri vs Persetujuan Atasan & Kalimat Pembuka Keputusan yang Diminta](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B08.jpg)
<!-- slide -->
![B09 (02:44.50–03:06.07) — Langkah 6: Tinjauan Berkala (Mingguan, Kuartalan, Tahunan) & Tuas Pemicu Koreksi 3 Periode Menurun](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B09.jpg)
<!-- slide -->
![B10 (03:06.07–03:28.87) — Kunci Syarat Lanjut Sebelum Uji Coba, 3 Disiplin Utama, & 3 Jebakan Kredibilitas](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B10.jpg)
<!-- slide -->
![B11 (03:28.87–03:52.77) — Enam Kendala Umum Merancang Kebutuhan & Transformasi Solusi Praktisnya (#01–#06)](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B11.jpg)
<!-- slide -->
![B12 (03:52.77–04:09.50) — Rumah Kinerja Terbangun Utuh & Kehidupan Malam Kompleks Perumahan NusaNet (Medium Shot Tukang Bakso -> Track-Out Rack Focus + Karakter Berjalan Pelan Melambaikan Tangan + Slide-Wipe "Sampai Jumpa!")](/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9/KB3_LU3_B12.jpg)
````

---

## 4. Hasil Verifikasi QC Forensik

| Parameter QC | Hasil Verifikasi | Status |
| :--- | :--- | :--- |
| **Audit Geometri 490 Sampel Waktu (`_pre_qc_kb3_lu3.mjs`)** | `0 overlaps`, `0 head-text collisions`, `0 caption-zone intrusions`, `0 edge clips`, `0 runtime exceptions` | **LULUS** |
| **Resolusi, Frame Rate, & Durasi** | `1920×1080` (`1080p`), `30.00 fps`, `7.485 frame` (`249.50 detik` / `04:09.50`), `0 black frames` | **LULUS** |
| **Mastering Audio Organik (`142` Cue Foley Studio SOGTM)** | Integrated `-14.1 LUFS`, True Peak `-1.2 dBTP`, LRA `3.3 LU`, `1:1` sinkronisasi VO + jeda narasi alami `3,54 detik` sebelum `"Sampai jumpa"` | **LULUS** |

---

## 5. Evaluasi & Rekalibrasi `/sogtm-orchestrator-learning-video` (`[MEM-040..046]`)

Berdasarkan evaluasi terhadap penyebab video sebelumnya terasa membuat pusing (*visual vertigo*), seluruh aturan di dalam `/sogtm-orchestrator-learning-video` (`SKILL.md`, `references/cinematography-shot-angle-movement-bible.md`, `references/sogtm-2d-animation-style.md`, `references/taste-anti-slop-and-motionclone-trainer.md`, `references/animator-deep-recipes.md`), `.agents/rules/animator-motion-engine-memory.md`, `AGENTS.md`, dan `.agents/memory/MEMORY.md` (`[MEM-040..046]`) telah direkalibrasi permanen:

| Aspek di `/sogtm-orchestrator-learning-video` | Aturan Lama yang Menyebabkan Penonton Pusing | Standar Baru Hasil Rekalibrasi (`Calm Educational Cinematography & LU 2 Parity`) |
| :--- | :--- | :--- |
| **1. Gerak Kamera Intra-Scene** | Memaksa setiap scene `> 5s` melakukan *Auto Track-In* (`z: 1.00 -> 1.45`) lalu *Whip Step-Track* melompat-lompat antar-kartu (`1 -> 2 -> 3`, `Δz >= 0.18` / `Δcx >= 140px`). | **Calm 2–3 Keyframe Camera Drift (`z = 0.98..1.08`, `Δcx <= 45px`, `easeInOutCubic`)**: Kamera mengalir tenang agar seluruh kartu perbandingan terbaca utuh; fokus mata dipandu oleh `popCardUniform` + `revealSeqChildren` dan tunjuk tangan karakter. |
| **2. Cadence Gerak Karakter (`actDirChar`)** | Menerapkan *Stepped Pose-to-Pose Acting on Twos* (`15fps` `Math.floor(lt * 15) / 15`) dan `2-frame expression snap` pada rig 2D SVG yang bergerak di kamera `30fps`. | **100% Continuous `30/60fps` Smooth Biomechanical Motion (`easeInOutCubic` `0.65–1.05s`)**: Seluruh napas, putaran kepala 2.5D, langkah kaki, dan lengan diinterpolasi mulus pada frame rate penuh (`0%` stutter `15fps`). |
| **3. Kemiringan & Efek Kamera Ekstrem** | Mengizinkan *Dutch Angle / Canted Tilt* (`rot = ±3.5°..±8°`), *Whip Pan*, *Crash Zoom*, *Dolly-Zoom Vertigo*, dan *Handheld Shake* pada adegan masalah. | **`0.0°` Level Horizon Lock (`Zero Dutch Tilt / Zero Camera Shake / Zero Crash Zoom`)**: Horizon layar selalu `0.0°` rata; ketegangan masalah disampaikan lewat warna (`KK.ROSE_CORAL`), ekspresi karakter, dan metafora visual. |
| **4. Tata Letak Perbandingan Multi-Item** | Melarang kartu stasiun (*Zero Shop-Window Box*) sehingga `B10b/10c` dan `B11` menjadi lantai terbuka yang ramai dan memaksa kamera bergerak liar. | **Structured 3-Card Comparison Bays (`LU 2` Parity — `B10b/10c` & `B11`)**: Mengizinkan dan menstandarkan kartu stasiun terstruktur yang bersih dan sejajar untuk perbandingan *Lakukan vs Hindari* dan *Kendala $\rightarrow$ Solusi*. |
