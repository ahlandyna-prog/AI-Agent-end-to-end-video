# Orkestrasi 7-Subagent End-to-End Studio SOGTM (Pra-Produksi → Produksi Paralel → Pasca-Produksi & QC)

Dokumen ini menjadi pedoman baku bagi [`sogtm-orchestrator-learning-video`](../SKILL.md) saat mengoordinasikan pembuatan video pembelajaran cepat dan berkualitas tinggi menggunakan skuad **Subagent (`define_subagent` + `invoke_subagent`)** maupun **Swarm (`swarm`)**, sekaligus mendaftarkan hasil akhir secara otomatis ke **`SOGTM Studio Development`** (`http://127.0.0.1:4173`).

---

## 1. Protokol Isolasi Sesi Mutlak (`Zero Cross-Session Mixing`)

Sebelum meluncurkan subagent pertama, Koordinator Utama **WAJIB** menetapkan identitas sesi unik:

1. **`SESSION_KEY = <conversation_id_8char>__<NamaFolderProyek>`** (misal: `c1a6fc02__TC271_L3_KB1_LU1`).
2. **Larangan Menyentuh Proyek Sesi Lain**:
   - Setiap brief subagent **wajib mencantumkan path eksplisit folder proyek miliknya** dan daftar file spesifik yang boleh ditulis (`owned_files`).
   - Subagent **DILARANG KERAS** membaca-tulis, mengubah, atau menghapus file di folder proyek lain yang sedang aktif dikerjakan sesi agent lain.
3. **Sharding Irisan File Bebas Tabrakan (*Zero Write-Collision*)**:
   - Di fase Produksi Paralel, dua subagent tidak boleh menulis ke file `.js`/`.mjs`/`.wav` yang sama.
   - Bila blok B-Roll berjumlah banyak (misal `B01..B16`), pecah menjadi irisan file terpisah (`animator-1` menulis `_scenes_part1.js` untuk `B01..B08`, `animator-2` menulis `_scenes_part2.js` untuk `B09..B16`).

---

## 2. Peta Koordinasi 7 Subagent Spesialis & 6 Suite Skill Baru

### Fase A — Pra-Produksi (*Sequential Gate sebelum Render*)

| Urutan & Nama Subagent | Mode & Hak Tulis | Skill yang Dipadukan | Tugas Inti & Output Kanonik (`Done Looks Like`) |
| :--- | :--- | :--- | :--- |
| **1. `agent-intake-script`**<br>*(Intake, Script & VO Analyst)* | `EnableWriteTools: true`<br>File: `vo/*.wav`, `transcripts/VO_*.json` | • `openmontage` (*5-Aspect Reference Video Analyst*)<br>• `onetake` (`scripts/analyze_ref.py`)<br>• `video-script-builder` & `tts-script-enhancer` | • Membedah video contoh (bila ada) ke 5 aspek (`Subject, Motion, Overlays, Framing, Camera`).<br>• Menyiapkan VO manual atau Gemini 3.1 Flash TTS.<br>• Mengekstrak *word-level* `VO_*.json` dengan titik potong klausa di lembah hening `<= -50 dB` RMS (`0 hot-cut`). |
| **2. `agent-storyboard-director`**<br>*(Storyboard & Metaphor Director)* | `EnableWriteTools: true`<br>File: `MASTER_BLOCKS.json`, `Storyboard_Master_Sheet.jpg`, `b01..bxx.jpg` | • `video-shotcraft` (*124 Shot Recipe Cards*)<br>• `motionmaxxing` (*716 Precedent Search* `precedent.py`)<br>• `onetake` (*Carry Transition Planning* `>= 0.50`)<br>• `openmontage` (*Scene Director*) | • **Kontrak Anti-Template (`Analysis-to-Shot Binding`)**: Menerjemahkan analisis naskah ke dunia visual *bespoke* (dilarang memakai ulang pola *"Karakter berdiri di kiri + 3 kartu melayang di kanan"* di seluruh *scene*!).<br>• **Wajib Rotasi 6 Arketipe Staging & Kamera (`A..F`)**: (A) *Establish Wide `<=3.5s` $\rightarrow$ Auto Track-In ke Data/Infografis + Rack-Focus*, (B) *Macro-First Hook (`85mm`) $\rightarrow$ Dolly Pull-Out Reveal*, (C) *`90° Top-Down` Tactile Desk/Blueprint*, (D) *`50mm OTS` + 2-Way Rack-Focus*, (E) *Lateral Tracking Journey + Pillar Wipe*, (F) *`35° Isometric / 2-Floor Cutaway` atau `180° Rear-View Portal Zoom`*. **Dilarang ada 2 scene berurutan dengan arketipe yang sama!**<br>• Merender `Storyboard_Master_Sheet.jpg` + frame per blok untuk **Gate Review Interaktif Tahap 2B (`RequestFeedback: true`)**. |

> **STOP GATE WAJIB (Tahap 2B):** Koordinator menyerahkan Artifact `Storyboard_Full_Preview_<NamaProyek>.md` kepada pengguna dan menunggu tombol **Proceed** (kecuali di Tahap 0 pengguna memilih langsung lanjut render penuh).

---

### Fase B — Produksi Paralel (*3 Jalur Berjalan Serentak — 3× Lebih Cepat!*)

Begitu Storyboard disetujui, Koordinator meluncurkan **3 jalur subagent secara paralel** dalam satu giliran:

| Jalur Paralel & Nama Subagent | Track NLE & Irisan File Eksklusif | Skill Spesialis yang Dikoordinasikan | Standar Emas yang Dikunci |
| :--- | :--- | :--- | :--- |
| **3. `agent-talkinghead-stage`**<br>*(A-Roll Stage & Lip-Sync)* | **Track `V1`**<br>`build_tahap1_sync.mjs`, `concat_tahap3_clean_th.txt` | • `talking-head-b-roll`<br>• `openmontage` (`talking-head/edit-director.md` & `color-grading.md`) | • Default **`CleanTH`** (tanpa teks di wajah presenter).<br>• Kecepatan murni `1.000x`, jeda intro `2.0s`, *handle* penutup utuh.<br>• *Cut-scale punch-in* `1.24x` MCU → `1.00x` selektif + *unified Teal-Navy color grade*. |
| **4. `agent-broll-animator`**<br>*(Sharded `animator-1..k`)* | **Track `V2` & `V3`**<br>`_scenes_part1.js` (`B01..B08`), `_scenes_part2.js` (`B09..B16`) | • `gsap-core`, `gsap-timeline`, `gsap-plugins`, `gsap-utils`, `gsap-performance`<br>• `motionmaxxing` (`runtime/` + Zero-Overlap)<br>• `video-shotcraft` (*4x CSS `zoom` PageCam* untuk UI tajam)<br>• `onetake` (`lib/motion.js` 39 `f(t)` moves & `UIK`)<br>• `collage-broll` (16:9 *halftone paper-collage stop-motion*)<br>• `openmontage/ink-theater` (2D CMU Mocap bila perlu) | • Slot real-time `1:1` (`engineT = slot * 15.0 + f / 30`, `0% time-stretch`).<br>• **Insting Kamera Humanis Otomatis (Zero Menunggu Revisi User)**: Pada scene `> 5s` yang memuat Data/Infografis, *Wide Shot* karakter maksimal `3.5s` untuk *establishing*, lalu **WAJIB otomatis *Track-In / Zoom-In* (`z: 1.00 -> 1.28..1.45, cx/cy -> dataCenterX/Y`) + *Rack-Focus DoF* (`blur: 0.0 -> 3.8px` pada tepi ruangan)** langsung ke fokus data/infografis saat dibahas VO (`VO_*.json`), *step-track* antar-poin `1 -> 2 -> 3`, dan *Track-Out / Zoom-Out* saat kesimpulan! (`Δz >= 0.18` atau `Δcx >= 140px`).<br>• **Multi-Angle & 5-Plane Parallax**: Variasikan `28mm Wide`, `50mm OTS`, `85mm Macro`, `90° Top-Down`, `35° Isometric`, & `180° Rear-View Portal Zoom` dengan 5 layer parallax (`0.25x..1.45x`).<br>• **Kinematika Humanis**: *Successive joint delay* (`eye saccade -> head -> shoulder -> arm -> hand`, `Δt = 0.06s`), *2-frame secondary lag*, wajah asimetris, *world-fixed traveling rim-light*, & `1.1–1.5s aftermath hold`.<br>• Reveal `scale(U)` **100% Zero-Skew** + `revealOneByOne` + proteksi `data-self-tf="1"`. |
| **5. `sogtm-sound-designer`**<br>*(Lead Sound Designer & Audio Post-Production Specialist)* | **Track `A1`, `A2`, `A3`**<br>`vo/audio_master_14lufs.wav`, `vo/_sfx_ducked_qc.wav`, Blueprint Tabel Sound Design | • **WAJIB BACA UTAMA**: `.agents/skills/sogtm-sound-designer/AGENT.md` & `SKILL.md`<br>• Indeks `SFX_OneShots_Studio_SOGTM/katalog_sfx.txt` (`9.866` file via `scripts/sfx_catalog_tool.mjs`)<br>• `video-sound` & `openmontage` (`creative/sound-design.md`) | • **Langkah 1–3**: Analisis Genre (*Sinematik* vs *Konten Digital/Edukasi* bebas meme), 100% path valid dari `katalog_sfx.txt` (dipangkas `0.0ms` `onsetMs`).<br>• `A1`: *Continuous Unbroken PCM VO* (`0 hot-cut`).<br>• `A2`: **Multi-Layering 2–3 Frekuensi (`Low+Mid+High`)** pada klimaks/reveal, **Pre-Lap J-Cut (`-0.5s..-1.5s`)** pada *Subtle Riser/Swell/Cinematic Whoosh* (`0` Whoosh pada *zoom* rutin), *Foley* fisik `1:1`, *Vocal-Pocket EQ* `-2.5 dB @ 640 Hz`, & *Sidechain Ducking* `4–5.5 dB`.<br>• `A3`: **Continuous Ambience / Atmos Glue** per lokasi (`-34..-26 dBFS` crossfaded).<br>• Mastering Two-Pass **`-14.0 LUFS` (`TP <= -1.0 dBTP`)** + laporan 3-Bagian. |

---

### Fase C — Pasca-Produksi & Verifikasi QC Independen (*Zero Self-Grading*)

| Urutan & Nama Subagent | Track NLE & Peran | Skill & Skrip Pemeriksa | Kriteria Lulus Mutlak Sebelum Serah Terima |
| :--- | :--- | :--- | :--- |
| **6. `agent-caption-assembler`**<br>*(CapCut `#057A7C` & NLE Exporter)* | **Track `C1` + Master Mux**<br>`Video_Final_1080p.mp4`, `timeline.xml`, `timeline.otio`, `subtitles.srt` | • `sogtm-studio-monitor`<br>• `remotion-captions` | • Merakit `V1+V2+V3` dengan `A1+A2+A3` dalam bitrate tinggi CBR yang tajam (`< 250 MB`).<br>• Memasang **Burn-In Caption CapCut SOGTM**: `Poppins SemiBold`, `#057A7C` `55%` Opacity, Rounded `40%`, W/H `28%`, X/Y `50%`, *Optical `"Hxk"` Center*.<br>• Mengekspor `timeline.xml` (FCP7 XML untuk FilmCraft/Premiere/Resolve) & `timeline.otio`. |
| **7. `agent-qc-verifier`**<br>*(Independent Read-Only Verifier)* | **`EnableWriteTools: false` (100% Read-Only)** | • `motionmaxxing` (`scripts/look.py` & `scripts/lint.mjs` Gates `G0–G5`)<br>• `onetake` (`scripts/probe.py` & `scripts/verify_promo.py`)<br>• `review-konten-pembelajaran-tcuc` | • Mengekstrak & memeriksa langsung (`read_file`) frame awal/tengah/akhir tiap *scene* (`0% overlap`, `0% skew`, optical center subtitle presisi).<br>• Memastikan skor transisi `Carry >= 0.50`, `ebur128 = -14.0 LUFS` (`TP <= -1.0 dBTP`), dan puncak SFX ter-*ducking* `-18..-15 dB FS`.<br>• Bila ditemukan cacat, mengembalikan tiket revisi spesifik ke subagent pemilik file (tidak mengedit sendiri). |

---

## 3. Cara Memilih `define_subagent` vs `swarm`

1. **Default Harian Hemat Kuota (`define_subagent` + `invoke_subagent`)**:
   - Gunakan untuk 1 video pembelajaran standar (`1–3 menit`). Daftarkan `sogtm-broll-animator`, `sogtm-audio-foley`, dan `sogtm-qc-verifier` (read-only), lalu jalankan paralel di Fase B sementara Koordinator mengelola `SESSION_KEY` dan Artifact pengguna.
2. **Skala Besar / Batch Multi-LU (`swarm` — saat diminta `/teamwork` atau batch beberapa modul)**:
   - Gunakan `swarm(action="add", workspace="share")` untuk penulis kode paralel dan `workspace="inherit"` untuk `agent-qc-verifier`, lengkap dengan pelaporan `emit_telemetry.py` ke `SOGTM_Studio_Control_Room`.
