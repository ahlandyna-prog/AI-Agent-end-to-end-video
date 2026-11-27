# Playbook 6 Format Video Pembelajaran Studio SOGTM

Dokumen ini menjelaskan cara merangkai skill spesialis di `.agents/skills/` dengan template *engine* Studio SOGTM untuk setiap format video.

---

## Format 1 — Kombinasi Talking Head + B-Roll (`CleanTH` Default / `WithTHText`)

### Referensi Proyek Emas
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB1_LU1/scenes_tahap2_lu1.js`
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB1_LU1/render_lu1_final_mp4.mjs`
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB2_LU1/build_tahap1_sync.mjs` (Lip-sync Talking Head `1.000x` terhadap TTS VO, *Selective Cut-Scale*, *Clean B-Roll Cutaway*, & *Zero Hot-Cut PCM Master*)

### Skill Spesialis yang Dipadukan
- `.agents/skills/talking-head-b-roll/SKILL.md`: Gunakan prinsip pemotongan A-Roll (presenter) vs B-Roll (visual). Tampilkan presenter saat membuka argumen, transisi empati, atau menutup kesimpulan; potong ke B-Roll penuh tepat saat presenter menyebutkan konsep, perbandingan, tahapan, atau contoh konkret.
- `.agents/skills/talking-head/SKILL.md`: Gunakan hanya jika pengguna belum memiliki rekaman video presenter dan ingin men-generate *AI Talking Head* dari foto + VO.

### Aturan Khusus Format 1
1. **Default Output = `CleanTH.mp4`**:
   - Secara default, hasilkan video dengan blok Talking Head yang bersih (`th_clean`) tanpa *motion text* di atas wajah presenter, kecuali pengguna secara spesifik meminta dual-output (`CleanTH.mp4` + `WithTHText.mp4`).
2. **Bila Diminta `WithTHText.mp4`**:
   - Gunakan `Poppins` Regular (`400`), SemiBold (`600`), dan Italic (`400/600`) dengan `letter-spacing: 0.036em`, maksimal 1 lapis *soft shadow*, *2.5D Parallax Counter-Movement*, dan *3-Phase Dynamic Rack-Focus* (tajam di awal → *soft blur* lokal saat teks diketik → kembali 100% tajam setelah teks selesai diketik).
3. **Sinkronisasi Talking Head `1.000x` dengan Voice Over (Termasuk Hasil Generate TTS)**:
   - **Handle Intro & Outro**: Sisipkan jeda `2.0s` pada awal blok pembuka `TH01` sebelum narasi mulai, dan pada blok penutup biarkan footage Talking Head berjalan utuh `1.000x` hingga frame terakhir selesai.
   - **Zero Video Speed-Warping**: Pertahankan kecepatan video Talking Head di `1.000x`. Sesuaikan durasi ucap klausa VO menggunakan `atempo` ringan penjaga *pitch* (`0.83x–1.05x`; khusus sapaan singkat 2 kata seperti *"Sampai jumpa"* boleh hingga `0.78x` dengan *cosine vowel-release fade-out* `~95 ms` sebelum jeda senyum bibir tertutup).
   - **Strategi 3-Lapis Mengatasi Selisih Durasi Bibir vs VO**:
     1. *Bibir sudah sinkron*: Gunakan `1` shot utuh `1.00x` tanpa *intra-clip scale*.
     2. *Durasi bibir tidak mencukupi kalimat VO panjang*: Potong visual ke **Clean Real-Footage B-Roll tanpa *overlay* & tanpa infografis (`broll_clean_stock`)** menggunakan *continuous unbroken PCM stream*.
     3. *Perpindahan langsung antar-footage Talking Head berurutan (mis. `TH02 -> TH03`)*: Berikan jeda emosi/napas (`~0.6s–0.85s`) dan masuk dengan ***scale punch-in* `1.24x` MCU pada frame awal** lalu *cut-out* ke `1.00x` Wide setelah jeda koma agar perpindahan kamera terasa hidup dan natural.
4. **Subtle Unified Studio Color Grading**:
   - Samakan temperatur warna antar-klip Talking Head (`GRADE_COOL`, `GRADE_WARM`, `GRADE_OUTDOOR` via FFmpeg `eq` + `colorbalance` halus) agar selaras dengan nuansa Teal-Navy video B-Roll.
5. **6 Teknik Editing Talking Head Sinematik & Editorial (Standar Referensi Raymond Chin)**:
   - **Single & Dual Over-The-Shoulder Floating Graphics**: Saat presenter berbicara di tengah layar dan menyebutkan suatu konsep atau membandingkan 2 kubu, munculkan ikon/gugus visual bersih di ruang kosong sebelah kiri dan/atau kanan bahu presenter (mis. gugus kiri vs gugus kanan) tanpa menutupi wajah.
   - **Cutaway Bukti Dokumen / Artikel / Data dengan *Animated Highlighter Sweep***: Saat mengutip laporan, berita, atau data tertulis, potong ke tampilan dokumen dengan perspektif 2.5D halus, buat teks luar agak redup/*soft-blur*, lalu sapukan stabilo (*highlighter*) kuning/merah secara beranimasi tepat pada kalimat kunci yang sedang diucapkan VO.
   - **Tipografi Penegas 2-Tingkat (*Label Strip + Bold Statement*)**: Untuk penekanan kalimat kunci (pada *Cutaway Card* atau mode *WithTHText*), gunakan pita warna kontras kecil di baris atas sebagai pengantar konteks, dipadukan dengan teks pernyataan tegas di bawahnya.
   - **Tactile Editorial Chapter Card**: Gunakan kartu pembatas bab bergaya editorial (seperti kartu kertas berklip `CHAPTER 01 — ...`) selama `1.5–2.0 detik` saat berpindah sub-bab materi untuk memberi jeda napas terstruktur.
   - **Tangible Scale Comparison di Atas Bukti Data**: Saat menyebutkan lonjakan angka/biaya/waktu, tampilkan perbandingan objek fisik kecil di kiri → panah lengkung → tumpukan objek raksasa di kanan di atas latar dokumen yang di-*blur*.
   - **Dual Contrast Split-Cards**: Gunakan 2 kartu visual berdampingan (kiri vs kanan) dengan label singkat saat merangkum dua dampak atau pilihan yang berlawanan.

---

## Format 2 — Full Animasi Storytelling (Karakter Berakting Penuh)

### Referensi Proyek Emas
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/` (`_fresh_mg_part1.js`, `_fresh_mg_part2.js`, `scenes_kb3_lu3_recommendation.js`, `render_kb3_lu3_final_mp4.mjs` — **Gold Standard Flat 2D Storytelling & Anti-Cognitive-Overload**)
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/CRM_Behavior_Needs_Analysis/generate_v3_master.mjs` (LU2)
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/CRM_Program_Interaksi_LU3/generate_lu3_master.mjs` (LU3)

### Skill Spesialis yang Dipadukan
- `.agents/skills/shot-composition/SKILL.md`: Mengatur komposisi *wide establishing shot*, *medium two-shot*, dan *over-the-shoulder (OTS)* fokus layar/dokumen.
- `.agents/skills/animation-principles/SKILL.md`: Mengatur *anticipation*, *follow-through*, dan *staging* gerakan karakter.

### Aturan Khusus Format 2
1. **Karakter Aktif Sesuai Narasi VO**:
   - Gunakan rig karakter SVG (`Raka`, `Nadia`, `Persona Pelanggan`, `Stakeholder`) dengan atribut `data-is-char="1"` agar karakter selalu berpijak di lantai sejak awal *scene*.
   - Gerakkan karakter dengan `smoothWalkStep`, `blendCharPose` (`'presentRight'`, `'presentLeft'`, `'pointR'`, `'pointL'`, `'holdMag'`, `'typing'`), dan kedipan mata natural.
2. **Z-Order Prop di Atas Tangan**:
   - Setiap objek yang digenggam tangan (*smartphone*, *tablet*, dokumen) wajib dirender **di atas layer telapak tangan (`ch.Lhand.el` / `ch.Rhand.el`)** dengan ujung jari menggenggam *bezel* objek.
3. **6 Teknik Storyboard & Penganimasian "Kok Bisa?" (Berlaku di Format 2 & Format 3)**:
   - **Hook Pembuka 3-Objek / 3-Panel Progresi (`00:00–00:15`)**: Buka video dengan kamera bergeser melewati 3 objek pemicu rasa penasaran yang saling terhubung, ATAU 3 panel vertikal yang muncul berurutan (`Panel 1 → Panah → Panel 2 → Panah → Panel 3`) untuk menampilkan kontras kondisi awal hingga kondisi ekstrem.
   - **Komposisi Kedalaman 3 Lapis (*2.5D Foreground–Midground–Background*)**: Rancang setiap *scene* dengan 3 lapis ruang: (a) *Foreground* siluet gelap penonton/objek dekat kamera yang bergerak lebih cepat saat kamera bergeser (*parallax*), (b) *Midground* aksi karakter utama, dan (c) *Background* atmosferik dengan pencahayaan fokus/*spotlight*.
   - **Teknik *Comic Split-Screen* (2–3 Panel) & *Diagonal Wipe***: Saat VO membandingkan 2–3 kondisi atau memperlihatkan aksi-reaksi simultan di tempat berbeda, bagi layar menjadi 2 atau 3 panel berbingkai garis putih tegas (vertikal atau diagonal) yang muncul berurutan mengikuti kalimat VO.
   - **Transisi Kamera *Macro-to-Micro Zoom* (Luar ke Dalam Sistem)**: Saat penjelasan beralih dari gejala luar (mis. karakter mengalami kendala) menuju proses di balik layar (mis. mekanisme internal sistem/tubuh), lakukan *Camera Dolly-In / Zoom* menembus objek untuk masuk ke visualisasi proses internal disertai 1 kartu ringkas di bawah.
   - **Akting Fisik & Metafora Beban Eksplisit pada Tubuh Karakter (*Visual Exaggeration*)**: Tampilkan emosi dan beban secara visual langsung pada tubuh karakter — seperti bayangan gelap di dahi & tetes keringat saat kewalahan, garis getar putih di lutut, bola besi beban di kaki, kepulan asap putih (*poof cloud*) saat objek berubah, serta balon pikiran (*thought bubble*) bergambar di atas kepala.
   - **Peta Spasial Beranimasi & *Name-Tag Lower Third* Kontekstual**: Saat menyebut lokasi/cabang/penyebaran, tampilkan peta bersih dengan kamera *zoom* dan pin/lencana yang muncul *pop-up* satu per satu atau garis rute yang menjalar; saat memperkenalkan peran/tokoh baru, munculkan *name-tag* ringkas di sudut bawah karakter.

---

## Format 3 — Animasi & Motion Grafis (Ilustrasi Metafora Visual)

### Referensi Proyek Emas
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB1_LU1/scenes_tahap2_lu1.js` (Blok `B01`, `B02`, `B04`, `B05`, `B06`, `B07`, `B09`, `B10`, `B11`, `B12`, `B13`, `B14`, `B15`, `B16`)

### Skill Spesialis yang Dipadukan
- `.agents/skills/bang-motion/SKILL.md`: Koreografi kamera sinematik & kontinuitas ruang agar tidak terlihat seperti slide PPT.
- `.agents/skills/explainer-video/SKILL.md` & `.agents/skills/diagram-animation/SKILL.md`: Struktur alur penjelasan konsep bertahap.

### Aturan Khusus Format 3
1. **Wajib Menggunakan 4 Strategi Ilustrasi Metafora**:
   - **Perbandingan Skala**: Bandingkan ukuran/kecepatan dengan benda akrab (contoh: *Pesawat Jet Pesan Instan* vs *Amplop Surat Lambat*).
   - **Perjalanan Karakter**: Ubah proses bertahap menjadi perjalanan (contoh: *Jembatan Solusi CRM* di atas *Jurang Titik Kritis*, atau *Pendaki menuju Puncak Solusi*).
   - **Fenomena Alam**: Jelaskan struktur abstrak dengan alam (contoh: *Gunung Es* gejala permukaan vs akar masalah di bawah air; *Pohon CRM* Akar-Batang-Tajuk; *4 Anak Sungai bermuara ke 1 Danau*).
   - **Objek Sehari-hari**: Jelaskan fungsi/aturan dengan benda akrab (contoh: *Toples Kaca diisi Batu Prioritas & Kerikil*, *Kompas vs Dadu*, *Pipa Tersumbat & Katup Pengurai*, *Jendela Panorama vs Lubang Kunci*, *Timbangan Neraca*).
2. **Minim Teks (`1–3 Kata`), Anti-Cognitive-Overload, & Relevan Penuh dengan VO (`TC271_L3_KB3_LU3` Standard)**:
   - Jangan membuat kotak infografis penuh paragraf teks (`10–14+` kotak teks) yang memicu *Split-Attention Effect* saat audiens mendengarkan VO. Utamakan **ilustrasi aktivitas nyata karakter** di dalam ruang kerja 2.5D (`buildRealWorldWorkspace`) dengan maksimal `2–4` kapsul label singkat (`1–3 kata`).
   - **Visualisasi Spesifik Domain Materi (Konteks CRM)**: Saat menjelaskan konsep atau komparasi teknis seperti *Kustomisasi Sistem CRM vs Perbaikan Alur Kerja/SOP* (`Blok 07` & `Blok 08`), tampilkan antarmuka dan objek nyata dari domain CRM — misalnya layar **SOP Layanan CRM 3 Langkah (`1. Cek Riwayat`, `2. Pilih Template`, `3. Kirim Solusi ✓`)** vs layar **Form CRM `+25 Field Kustom *` Wajib Isi**, bar terminal **`</> Ubah Kode Inti`**, lencana **`4x Approval !`**, bola beban **`BEBAN RAWAT`**, dan tumpukan koin biaya IT (bukan sekadar ikon roda gigi abstrak).
   - **Latar Teks Solid Tanpa Stroke (`stroke: none`) & `0% Overlap`**: Seluruh kotak/kapsul latar teks wajib menggunakan warna latar solid tanpa *border stroke* (`stroke: none`) dan diposisikan bebas dari kepala maupun tangan karakter (`0% overlap`).

---

## Format 4 — Video Full Real Footage + Clean Cinematic HUD

### Referensi Proyek Emas
- Fungsi `setupStockStage` di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB1_LU1/scenes_tahap2_lu1.js` (Blok `B03` & `B17`)

### Skill Spesialis yang Dipadukan
- `.agents/skills/beat-sync-editing/SKILL.md` & `.agents/skills/color-motion/SKILL.md`: Pemotongan ritme klip video & keselarasan *color grading* (`#1F2855` navy & `#2796A3` teal).
- `.agents/skills/lower-thirds/SKILL.md`: Label konteks singkat di sudut aman.
- `.agents/skills/hpl-video-tcuc/scripts/pexels.py`: Untuk mengunduh *stock footage* HD yang relevan bila pengguna belum menyediakan *footage*.

### Aturan Khusus Format 4
1. **Render HUD sebagai Sekuens PNG Transparan (`alpha`)**:
   - Gunakan `setupStockStage` (`transparent: true`, `omitBackground: true`) dan kompositkan di atas *real footage* dengan FFmpeg.
2. **Jangan Menutupi Wajah / Subjek Utama Footage**:
   - Tempatkan *title pill* di kiri-atas (`x = 76, y = 52`) dan kartu *metric/insight* ringkas di sisi yang kosong mengikuti kata kunci VO.

---

## Format 5 — Video Tutorial / Walkthrough Sistem & UI

### Skill Spesialis yang Dipadukan
- `.agents/skills/product-demo-video/SKILL.md`: Standar *browser/device frame*, *2x retina screenshot*, kurva gerakan kursor (`bezier`), *click ripple*, dan *camera zoom-to-focal-region*.
- `.agents/skills/tesseract-video/SKILL.md`: Digunakan bila memotong dan menyusun *screen recording* nyata beserta sulih suara.

### Aturan Khusus Format 5
1. **Jangan Gerakkan Kamera dan Kursor secara Bersamaan**:
   - Urutan wajib: (1) Kamera `camNull` *dolly-in* ke area form/tombol (`0.5s` `easeInOutCubic`), (2) Kamera *hold* diam sementara kursor bergerak menuju tombol dan melakukan klik (`click ripple`), (3) Elemen UI merespons / teks diketik dengan SFX *mechanical keyboard*, (4) Kamera *dolly-out* kembali ke tampilan penuh.
2. **Callout & Highlight Bersih**:
   - Gunakan *spotlight* redup tipis di luar area aktif (`opacity: 0.35`) dan *pill* petunjuk singkat (`1–3 kata`) tanpa *tight kerning*.

---

## Format 6 — Hybrid Multi-Format

Menggabungkan blok `th_clean`, `broll_anim` (Storytelling Karakter / Metafora Visual), `broll_stock` (Real Footage + HUD), dan `broll_ui` (Tutorial UI) di dalam satu daftar `MASTER_BLOCKS` pada skrip `render_*_final_mp4.mjs` dengan spesifikasi seragam (`1920x1080`, `30 FPS`, `H.264 CRF 17`, Audio `-14 LUFS`).

---

## Akselerator Lintas-Format (6 Suite Skill Teradaptasi, Sinergi Otomatis Tri-Engine, & Monitoring Multi-Agent)

- **Sinergi Otomatis Tri-Engine (`/hyperframes` × `/remotion-video` × `/remotion-to-hyperframes`)**:
  - **Layer 1 (`/remotion-video` + `remotion-best-practices`, `remotion-captions`, `remotion-maps`, `remotion-markup`)**: Mengunci skema prop `zod` (`schema.ts`), kalkulasi durasi dinamis `calculateMetadata` dari `VO_*.json`, fisika kurva murni fungsi frame (`spring({frame, fps, config: {damping: 200, mass: 1, stiffness: 100}})`, `interpolate(frame, [a, b], [x, y], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})`), serta penjadwalan `<Sequence>` / `<Series>`.
  - **Layer 2 (`/remotion-to-hyperframes`)**: Menerjemahkan idiom Remotion ke komposisi DOM/SVG/Canvas `HyperFrames` tanpa kehilangan presisi frame (`<Composition>` $\rightarrow$ `<div id="stage" data-composition-id data-duration data-fps data-width data-height>`, `<Sequence>` $\rightarrow$ `<div class="clip" data-start data-duration data-track-index>`, `interpolate` $\rightarrow$ `tl.fromTo(..., {ease: "none"})`, `spring` $\rightarrow$ `tl.fromTo(..., {ease: "back.out(1.35)"})`), menjalankan `scripts/lint_source.py` (cek *React state blocker* & interop `escape-hatch.md` PR #214), serta gerbang `scripts/render_diff.sh` (`Mean SSIM >= 0.95`).
  - **Layer 3 (`/hyperframes` + `hyperframes-core`, `hyperframes-keyframes`, `hyperframes-audio`, `hyperframes-registry`, `hyperframes-cli`)**: Menghasilkan komposisi HTML *seek-safe* dengan satu timeline tertunda `window.__timelines[id] = gsap.timeline({paused: true})`, menyuntikkan katalog 400+ efek (`npx hyperframes catalog`), memvalidasi 7 aturan lint `hyperframes-core` (`7/7 PASS`), serta menjalankan `npx hyperframes check` (5-layer: lint, runtime, layout, motion, contrast).
- **Analisis Video Contoh & Orkestrasi Tahap**: `.agents/skills/openmontage/SKILL.md` (*5-Aspect Reference Analyst*, *Stage Directors*, & `ink-theater` 2D mocap).
- **Koreografi Timeline Deterministik `tl.time(engineT)`**: `.agents/skills/gsap-core/SKILL.md`, `gsap-timeline`, `gsap-plugins`, `gsap-utils`, `gsap-performance`.
- **124 Kartu Resep Shot & Anti-Blur Teks UI `4x` CSS `zoom`**: `.agents/skills/video-shotcraft/SKILL.md` (wajib dipakai pada Format 5 UI Walkthrough & Cutaway Dokumen Format 1).
- **716 Preseden Gerak & Audit Gates `G0–G5`**: `.agents/skills/motionmaxxing/SKILL.md` (`precedent.py`, `lint.mjs`, `look.py`).
- **Kontinuitas Transisi `Carry >= 0.50` & 39 Fungsi `f(t)`**: `.agents/skills/onetake/SKILL.md` (`lib/motion.js`, `probe.py`, `verify_promo.py`).
- **B-Roll Stop-Motion Kolase Kertas Halftone `16:9`**: `.agents/skills/collage-broll/SKILL.md` (untuk cutaway editorial Format 1 & Format 3).
- **Pipeline 7-Subagent Terisolasi & Sinkronisasi Otomatis ke `SOGTM Studio Development`**: Lihat `multi-agent-pipeline.md` dan `sogtm-studio-integration.md` (`~/.local/bin/sogtm-studio edit <FolderProyek>` di `http://127.0.0.1:4173`).

### Matriks Resep Otomatis Tri-Engine (`Remotion` × `R2HF` × `HyperFrames`) untuk 25 Style Studio

| Kategori Learning | Style ID (`SOGTM_Studio_Control_Room`) | Layer 1: Skill `/remotion-video` | Layer 2: Idiom `/remotion-to-hyperframes` | Layer 3: Skill `/hyperframes-*` & Spesialis |
| :--- | :--- | :--- | :--- | :--- |
| **1. Studi Kasus & Cerita** | `sogtm_level3`, `flat2d_story`, `cartoon_3d_flow`, `lemo_investigative`, `lemo_watercolor`, `anidoodle_sketch` | `Series` + `Sequence` + `spring(damping:200)` + `remotion-captions` | `<Sequence>` $\rightarrow$ `.clip[data-start][data-track-index]` + `spring` $\rightarrow$ `back.out(1.35)` | `hyperframes-core` + `hyperframes-keyframes` (`camNull`) + `hyperframes-audio` |
| **2. Konsep & Explainer** | `kokbisa_metaphor`, `halftone_collage`, `gsap_kinetic`, `lemo_risograph`, `whiteboard_doodle`, `chalkboard`, `hpl_teal` | `interpolate` clamped + `useCurrentFrame` + `remotion-markup` | `interpolate` $\rightarrow$ `tl.fromTo(..., {ease:"none"})` + SVG `strokeDashoffset` | `hyperframes-animation` + `hyperframes-registry` (`text-effects`, `transitions`) |
| **3. Tutorial & SOP** | `ui_walkthrough_4x`, `onetake_carry`, `lemo_blueprint`, `lemo_papercut` | `calculateMetadata` + `Sequence` + `remotion-interactivity` | Bezier cursor path + `4x CSS zoom` container `.clip` | `hyperframes-keyframes` (`punch-in`, `reframe`, `FLIP`) + `video-shotcraft` |
| **4. Sistem & Data** | `lemo_satellite`, `lemo_teardown`, `isometric_tech`, `manim_science`, `data_infographic`, `ascii_terminal` | `zod` data schema + `remotion-maps` + `interpolate` counter | GeoJSON/Chart props $\rightarrow$ `window.__timelines[id]` deterministic scrub | `hyperframes-core` + `hyperframes-registry` (`backgrounds`, `shaders`) + `chart-animation` |
| **5. Leadership & Dokumenter** | `motionmaxxing_keynote`, `openmontage_doc` | `Audio` + `OffthreadVideo` + `Sequence` L-cut/J-cut | `<OffthreadVideo>` $\rightarrow$ `<video class="clip" data-start data-source-in>` | `hyperframes-audio` (LUFS `-14.0`, Vocal Carve `640Hz`) + `hyperframes-creative` |
| **6. Micro-Learning 9:16** | `vertical_shorts`, `chat_scenario`, `audiogram_wave`, `glassmorphism_ui` | `1080x1920` `Composition` + `remotion-captions` (`createTikTokStyleCaptions`) | Word-token `.clip` spans + safe-zone `9:16` layout check | `hyperframes-cli` (`npx hyperframes check`) + `caption-animation` + `audiogram` |
