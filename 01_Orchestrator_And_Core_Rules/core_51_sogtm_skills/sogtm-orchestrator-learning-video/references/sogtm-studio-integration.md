# Integrasi Resmi `SOGTM Studio Development` (`sogtm-studio` & `sogtm-studio-assets`) ke `/sogtm-orchestrator-learning-video`

Dokumen ini mendefinisikan arsitektur teknis, standar kualitas Divisi Learning Development, dan integrasi penuh antara aplikasi utama tunggal **`SOGTM Studio Development`** (`SOGTM_Studio_Development/` — `http://127.0.0.1:4173`) dengan **`/sogtm-orchestrator-learning-video`**.

---

## 1. Lokasi Instalasi & Peran Sebagai Satu-Satunya Aplikasi Utama Divisi L&D

- **Folder Engine `SOGTM Studio Development`**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/SOGTM_Studio_Development`
- **Binary CLI Global**: `/Users/macbookpro/.local/bin/sogtm-studio` (`sogtm-studio init`, `sogtm-studio doctor`, `sogtm-studio edit`, `sogtm-studio stills`, `sogtm-studio events`, `sogtm-studio render`, `sogtm-studio restart`, `sogtm-studio stop`)
- **Brand Asset Kit Default**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/` (`kit.json`, `tokens.json`, `style.md`, `sogtm_kinetic_text.js` `v3.3.0-telkom-corpu-silk-woven-sfx` yang juga disajikan bawaan di `/__sogtm/kinetic-text.js` & disalin otomatis saat `sogtm-studio init`, serta `sogtm_kinetic_sfx.py` + `sogtm_kinetic_sfx_map.json` `v3.1.0-woven-6family-editorial-sfx` berbasis 6 keluarga editorial `Woven_SFX/`: `Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash`, `Typewriting` dari `add-sfx`)
- **Skill Terpasang (Zero-Duplicate Canonical Source)**:
  - Workspace `.agents/skills/`: `sogtm-studio` & `sogtm-studio-assets` (tanpa duplikasi global `~/.gemini/config/skills/` agar hemat budget token `< 20.000`)
- **Alamat Web Aplikasi Tunggal**: `http://127.0.0.1:4173` (menggantikan dashboard lama `:4877` dengan antarmuka minimalis yang jauh lebih cepat, stabil, dan 100% menampilkan *output* nyata).

> **Aturan Kebersihan Repo**: DILARANG membuat proyek pengguna di dalam `SOGTM_Studio_Development/`. Buat proyek baru di root workspace dengan `sogtm-studio init <FolderProyek> --tc TC-xxx --level Lx --kb KBx --lu LUx --quarter Qx --lo "..."`.

---

## 2. Lima Kapabilitas Utama untuk Divisi Learning Development (`:4173`)

1. **Portofolio L&D Terpadu (`[P]` — Tim, Manager, & Senior Manager)**:
   - Mendeteksi otomatis seluruh proyek kanvas kode (`project.json`) sekaligus seluruh folder video pembelajaran MP4 di workspace (`TC002_*`, `TC271_*`, `CRM_*`) secara *non-destruktif* (tanpa menulis file ke folder aktif saat ditonton).
   - Menyediakan ringkasan target kuartal `Q1–Q4`, persetujuan status 1-klik (`Draft` $\rightarrow$ `In Review` $\rightarrow$ `Revisi` $\rightarrow$ `Approved LMS`), tombol **`Buka ↗`** untuk memutar/mereview unit mana pun per-*frame*, serta **`Unduh Laporan (.csv)`** (`/portfolio.csv`).
2. **Kartu Unit Pembelajaran (`TC · Level · KB · LU · Quarter · Status · PIC · Learning Objective`)**:
   - Tersimpan terpusat di `~/.sogtm-studio/ld-portfolio.json` (serta `project.json` untuk proyek kanvas).
3. **QC Standar L&D (`Safe 10% [G]` + `QC L&D [Q]`)**:
   - Mengecek resolusi genap LMS, durasi ideal *microlearning* (`<= 6 menit`), laju kata VO aktual (`kata/menit` dari `VO_*.json`), puncak sampel audio `dBFS`, kelengkapan `TC & LO`, serta menyediakan tombol **`Buat Storyboard Sheet (.jpg)`** dan **`Paket Handover LMS (.md)`**.
4. **Revisi Frame-Box Berkategori (`Visual`, `SFX`, `Audio VO`, `Materi`, `Timing`) + `Kirim ke Agent ↗`**:
   - Menulis `<proyek>/REVISI_SOGTM.md` + `selection.json` beserta tangkapan area `selection/<n>.png` dan menyalin perintah `/sogtm-orchestrator-learning-video`.
5. **Brand & Bumper Interaktif (`[B]` — Watermark, Bumper In, & Bumper Out)**:
   - Menyediakan sakelar *Show / Hide* dan kustomisasi langsung untuk **Watermark** (teks/badge SOGTM maupun unggah logo `.png/.svg`, 4 sudut, opasitas, skala), **Bumper In** (template animasi pembuka kurikulum atau unggah `.mp4` + pemotong intro bawaan), serta **Bumper Out** (kapsul `Sampai Jumpa!` atau unggah `.mp4` + pemotong outro bawaan) yang tersimpan non-destruktif di `~/.sogtm-studio/studio-media/<slug>/config.json`.
6. **Backsound Manual / AI ElevenLabs Kontekstual & Optimasi Desibel Otomatis (`[M]`)**:
   - Pengguna dapat mengunggah backsound manual (`.mp3/.wav/.m4a`), menekan **`✨ Generate Otomatis (ElevenLabs)`** langsung dari UI (`POST /p/<slug>/backsound/generate`), atau menekan **`🤖 Minta Agent Buatkan di Chat ↗`** (`BACKSOUND_SOGTM.md`).
   - Saat Agent menerima instruksi `/sogtm-orchestrator-learning-video buatkan dan pasangkan backsound ElevenLabs ...` (atau saat merender video penuh), Agent otomatis membaca konteks materi (`Judul`, `TC/KB/LU`, `LO`, dan daftar *scene*) serta durasi presisi video, men-generate stem musik instrumental via API ElevenLabs (`~/.config/elevenlabs/key` / `ELEVENLABS_API_KEY`), memahat *Vocal-Pocket EQ* (`-2.6 dB @ 640 Hz`), menerapkan *VO Sidechain Auto-Ducking* (`-21 dB` di bawah dialog narator, naik halus saat jeda napas/bumper), menormalisasi master akhir ke **`-14.0 LUFS / -1.0 dBTP`**, dan mendaftarkannya langsung ke `~/.sogtm-studio/studio-media/<slug>/config.json` agar aktif otomatis di `SOGTM Studio Development (:4173)`.
7. **Mastering Audio Broadcast LMS `-14.0 LUFS` Bawaan**:
   - Ekspor MP4 (`720p LMS`, `1080p Master`, `1440p`, `4K`) otomatis menormalisasi audio ke `-14.0 LUFS` / `-1.0 dBTP` (`48 kHz` stereo).
8. **Protokol Isolasi `<slug>` pada Background Listener `watch-dispatch` Multi-Sesi (`Zero Cross-Chat Interference`)**:
   - Endpoint `http://127.0.0.1:4173/dispatch/wait` mem-*broadcast* klik tombol **`● Kirim ke Agent ↗`** ke seluruh proses *watcher* yang terhubung. Apabila pengguna bekerja pada beberapa unit pembelajaran secara paralel di beberapa tab chat (mis. `TC002_L3_KB1_LU3` di Tab A dan `TC002_L3_KB2_LU1` di Tab B), menjalankan `sogtm-studio watch-dispatch` tanpa filter `<slug>` akan membangunkan sesi chat yang salah.
   - Oleh karena itu, setiap sesi percakapan yang sedang menangani proyek spesifik `<slug>` **WAJIB** menjalankan listener latar belakang yang memfilter hanya `String(d.slug || '').toLowerCase() === '<slug>'` (`IsDaemon: false`, `WaitMsBeforeAsync: 500`):
     `node -e '(async()=>{for(;;){try{const r=await fetch("http://127.0.0.1:4173/dispatch/wait",{headers:{"X-SOGTM-Watcher":"1"}});if(r.status===200){const d=await r.json();if(d&&d.ok&&d.prompt&&String(d.slug||"").toLowerCase()==="<slug>"){console.log("=== [SOGTM STUDIO DIRECT AGENT DISPATCH: <slug>] ===\n"+d.prompt+"\n"+(d.briefMarkdown||""));process.exit(0);}}}catch{}await new Promise(s=>setTimeout(s,1200));}})()'`
   - Dengan demikian, klik `Kirim ke Agent ↗` pada proyek `<slug>` tetap membangunkan sesi ini secara instan (*Reactive Wakeup*), sementara sinyal dari proyek lain diabaikan dengan aman tanpa menyentuh folder luar *scope*.
