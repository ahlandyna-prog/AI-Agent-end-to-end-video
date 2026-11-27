# SOGTM End-to-End Learning Video Studio — Developer Handover Pack

Paket ini merupakan **Engineering & Architecture Handover Package** lengkap dari ekosistem produksi otomatis **Programmatic Learning Video Studio SOGTM (`/sogtm-orchestrator-learning-video`)**

Seluruh isi paket ini murni berisi **spesifikasi orkestrasi, standar kualitas non-negotiable, source code platform, engine animasi 2D/2.5D/Kinetic Text, aset master brand/karakter/SFX, serta blueprint kode produksi end-to-end**.

---

## 1. Peta Direktori Paket Handover

```text
SOGTM_Developer_Handover_Pack/
├── README.md                               # Dokumen orientasi utama & quick-start tim programmer
├── INSTALL_AND_SETUP_GUIDE.md              # ★ PANDUAN INSTALASI LENGKAP (macOS, Linux, Windows, MCP, & Uji Pertama)
├── setup_sogtm_dev.mjs                     # ★ INSTALLER OTOMATIS 1-PERINTAH (`node setup_sogtm_dev.mjs` — Cross-Platform)
├── ARCHITECTURE_END_TO_END_SPEC.md         # Spesifikasi teknis arsitektur pipeline End-to-End, skema JSON, & DSP/Visual Gates
├── MANIFEST_INVENTORY.json                 # Inventaris otomatis seluruh modul, jumlah file, & audit kebersihan (0% history / 0% hasil video)
│
├── 01_Orchestrator_And_Core_Rules/         # Otak Orkestrator, Standar Kualitas Studio, & Pustaka 204 Skill
│   ├── AGENTS.md                           # 10 Standar Emas Non-Negotiable Studio SOGTM & 4-Gate Pipeline
│   ├── rules/                              # Aturan sistem inti:
│   │   ├── animator-motion-engine-memory.md      # 17 Pilar Penganimasian Sinematik 30/60fps, Kamera Tenang, & Audio -14 LUFS
│   │   ├── illustrator-whimsical-animator.md     # Aturan ilustrasi & rigging vektor
│   │   └── master-3d-animator-flow-guardrails.md # Guardrail produksi 3D Google Flow 4K
│   ├── engineering_memory/                 # Basis pengetahuan teknis rekayasa terbaru (MEM-001 s.d. MEM-067) + sogtm_brain.py + Graph HTML
│   ├── core_51_sogtm_skills/               # 51 Skill Inti yang aktif digunakan oleh /sogtm-orchestrator-learning-video:
│   │   ├── sogtm-orchestrator-learning-video/    # ★ ENTRY POINT UTAMA (SKILL.md + 9 dokumen spesifikasi di references/)
│   │   ├── hpl-video-tcuc/                       # Standar Pedagogi Telkom CorpU & Audience Profiling Dirkom Level 1–5
│   │   ├── modul-pembelajaran-tcuc/              # Penyusunan modul kurikulum TCUC
│   │   ├── video-script-builder/                 # Konversi materi/PPT/PDF ke naskah VO microlearning
│   │   ├── tts-script-enhancer/                  # Injeksi prosodi & audio tags TTS alami
│   │   ├── sogtm-studio/ & sogtm-studio-assets/  # Integrasi CLI & WebCodecs GPU Studio (:4173)
│   │   ├── sogtm-kinetic-text-pack/              # 24 Template Kinetic Text 60fps (KT01..12 & T63_01..12)
│   │   ├── sogtm-sound-designer/ & add-sfx/      # Engine Sound Design organik 9.901 SFX & 6 Keluarga Woven_SFX
│   │   ├── kokbisa-2d-storytelling/              # Standar animasi naratif karakter 2D/2.5D & 3-Pin Curved Puppet Walk
│   │   ├── master-video-editor/ & mve-pin01..08/ # 8 Gaya Editorial Referensi + mve-pro-finishing (10 Pilar Craft)
│   │   └── ... (total 51 skill inti ekosistem SOGTM)
│   ├── supporting_107_framework_skills/    # 107 Skill framework non-Blender pendukung (GSAP, HyperFrames, Remotion, OpenMontage, MotionMaxxing, OneTake, Video-Shotcraft, Tesseract, dll. — 0% skill 3D Blender)
│   └── KATALOG_SKILL_LENGKAP.md            # Katalog deskripsi skill
│
├── 02_Brand_Kits_Characters_And_SFX/       # Aset Master Resmi Brand, Rig Karakter 60fps, Font, Kinetic Text, & Pustaka SFX
│   ├── sogtm-brand/                        # Kit Brand Resmi Telkom CorpU:
│   │   ├── tokens.json & style.md                # Koridor warna HSL (Navy Hue 218°-232°, Teal-Cyan Hue 178°-190°, Cool Mist)
│   │   ├── sogtm_kinetic_text.js                 # Engine 24 Template Kinetic Text v3.3.0 (Canvas 2D 60fps Anti-Glitch)
│   │   ├── sogtm_kinetic_sfx.py & _map.json      # Generator SFX 1:1 6 Keluarga Woven_SFX v3.1.0
│   │   ├── build_sogtm_character_sheet.mjs       # Generator turnaround karakter 2D Chibi Lineless (0% stroke)
│   │   ├── Character_Sheet_*.jpg                 # 7 Master Character Bible & Turnaround Sheets (Front, 3/4, Side, Rear, Action, Facial)
│   │   └── assets/                               # Aset Master Resmi: Bumper In/Out Telkom CorpU, Stinger In/Out, Watermark 1080p
│   ├── character_master_vectors/           # Sistem Karakter Rigged 60fps & Sumber Desain:
│   │   ├── 01_ReadyToAnimate_60fps_Rig_Kit/      # ★ UTAMA: Rig Karakter 2D/2.5D Mulus 60fps (Pure Bezier Ribbons + Decomposed 2.5D Head Parallax, 0% Masking Statis) + INTERACTIVE_CHARACTER_RIG_PLAYGROUND_60FPS.html
│   │   └── 02_Legacy_Static_Design_Source_AI_SVG/# Sumber desain statis awal Adobe Illustrator (hanya referensi visual, jangan dianimasikan dengan masking mentah)
│   ├── kinetic_text_24_templates/          # Runner HTML/JS showcase untuk KT01..KT12 & T63_01..T63_12 + Katalog Visual .jpg
│   ├── fonts/                              # Webfonts & TTF resmi (Poppins 400/500/600/700/Italic, Plus Jakarta Sans, Inter, dll.)
│   └── sfx_library/                        # Pustaka Rekaman Audio Organik Studio (0% gelombang sintetis):
│       ├── Woven_SFX/                            # 6 Keluarga SFX Editorial (Click, Tick, Swoosh, Shutter, Flash, Typewriting)
│       ├── one_shots_core/                       # One-shot standar kartu, ceklis, transisi, & UI
│       ├── curated_packs/                        # Paket foley & cinematic organik pilihan (50_SFX_Pack & SFX_Pack_Mini)
│       └── katalog_sfx.txt                       # Indeks pencarian 9.901 sampel SFX untuk sfx_catalog_tool.mjs
│
├── 03_Studio_Platform_And_Engines/         # Source Code Aplikasi Web, Engine Render GPU, Backend, Plugin & MCP (0% Blender)
│   ├── SOGTM_Studio_Development/           # Aplikasi Utama Divisi L&D (:4173) — Node.js + WebCodecs Metal/GPU 152fps + NLE Timeline + Native [CC] CapCut #057A7C 55% + TTS Voices + L&D Portfolio
│   ├── Narrative_2D_Engine_Kit_Latest/     # Engine Animasi Naratif 2D/2.5D Terbaru (tc032_narrative_engine.js, tc032_kit.js, tc032_chars.js, tc032_sets.js, build_unit_pipeline.mjs, audit_dense_viewport.mjs, Cinematography Bible, Floor Plans & Set Lookbook)
│   ├── SOGTM_Studio_Control_Room/          # Backend Python untuk orkestrasi multi-style, forensik frame, & jembatan Remotion-HyperFrames
│   ├── plugins_and_mcp_servers/            # MCP Produksi Non-Blender (flow-mcp, woven-sfx-mcp, illustrator-mcp, chrome-devtools-plugin + mcp_tool_schemas + mcp.config.example.json) & Plugins (sogtm-agent-office, route-llm, lumenstick)
│   └── companion_toolkits/                 # growkaz-stickman-studio, MotionClone (DNA kamera referensi), claude-code-video-toolkit, SkillSpector
│
├── 04_EndToEnd_Reference_Blueprints/       # Implementasi Kode Nyata End-to-End (Tanpa File Video/Audio Output Proyek)
│   ├── 01_Format_2S_SOGTM_2D_Style_Golden_LU2/        # Arsitektur Emas "2D Animation SOGTM Style" (TC002_L3_KB1_LU2)
│   ├── 02_Format_2A_Flat2D_And_Keynote_LU3/           # Flat 2D Multi-Act + Apple Keynote Selective Kinetic Text (TC002_L3_KB3_LU3)
│   ├── 03A_Format_2_Dirkom_L2_Guided_Execution_KB1_LU1/ # Pipeline Dirkom Level 2 Terbaru (TC002_L2/KB1_LU1)
│   ├── 03B_Format_2_Narrative_Puppet_World_TC032_KB1_LU1/ # 3-Pin Curved Puppet Walk & 2.5D Facial Parallax (TC032_L3/KB1_LU1)
│   ├── 04_Format_1_TalkingHead_CleanTH_Plus_BRoll/    # Hybrid Presenter CleanTH 1.000x + 2.5D Metaphor B-Roll (TC271_L3_KB1_LU1)
│   ├── 05_Format_2_25D_Workspace_Storytelling/        # Full 2.5D Interactive Workspace Storytelling (TC271_L3_KB3_LU3)
│   └── 06_Format_Editorial_MVE_60fps_Cinema_Engines/  # Standalone 60fps Cinema Engines (pin01 Architectural Blueprint & pin04 Swiss Kinetic Invert)
│
└── 05_Showcase_Snapshots_And_Style_Samples/# ★ VISUAL SHOWCASE FITUR & 9 SAMPLE VIDEO MULTI-STYLE (1080p, -14.0 LUFS)
    ├── README.md                           # Galeri lengkap 13 fitur utama & tabel 9 sample video lintas gaya
    ├── 01_Feature_Snapshots/               # 13 screenshot 1080p fitur utama (Selection Box, Send to Agent, Self-Edit, 3D Office, Rig 60fps, dll.)
    └── 02_Video_Style_Samples_MP4/         # 9 klip contoh hasil video berbagai style (2D Narrative, LU2, LU3, Hybrid TH, Kinetic, 3D Flow, Pin01 & Pin04 60fps)
```

### Sorotan Visual Fitur Unggulan (`05_Showcase_Snapshots_And_Style_Samples/`)
> Lihat galeri lengkap 13 tangkapan layar fitur & 9 video multi-style di **[`05_Showcase_Snapshots_And_Style_Samples/README.md`](./05_Showcase_Snapshots_And_Style_Samples/README.md)**.

![Fitur Unggulan SOGTM Studio (:4173) — Visual Canvas Selection Box & 1-Click Send to Agent](./05_Showcase_Snapshots_And_Style_Samples/01_Feature_Snapshots/Snap_02_SOGTM_Live_Editor_4173_Timeline_CC_Revisi.jpg)
![Fitur Unggulan SOGTM Studio (:4173) — Edit Video Mandiri Tanpa Koding & Backsound Auto-dB](./05_Showcase_Snapshots_And_Style_Samples/01_Feature_Snapshots/Snap_02C_SOGTM_Live_Editor_Easy_Self_Edit_BGM_CC_Export.jpg)

---

## 2. Urutan Baca Wajib bagi Unit Programmer (Onboarding 30 Menit)

Agar tim engineering memahami bagaimana standar kualitas SOGTM diterjemahkan menjadi kode produk otomatis, baca dokumen berikut secara berurutan:

1. **`ARCHITECTURE_END_TO_END_SPEC.md`** *(di folder root ini)* — Memetakan arsitektur sistem dari hulu ke hilir (Input Materi/Script $\rightarrow$ TTS & Word-Timestamp $\rightarrow$ Storyboard & Scene Engine $\rightarrow$ GPU Render & DSP Audio `-14.0 LUFS` $\rightarrow$ Web NLE `:4173`).
2. **`01_Orchestrator_And_Core_Rules/AGENTS.md`** — Memahami **10 Standar Emas Studio** yang wajib dijadikan *automated validation / linter* di produk.
3. **`01_Orchestrator_And_Core_Rules/core_51_sogtm_skills/sogtm-orchestrator-learning-video/SKILL.md`** beserta folder **`references/`**-nya:
   - `references/sogtm-studio-integration.md` (Kontrak aplikasi `:4173`, `[CC]`, `[WM]`, `[Bumper In/Out]`, & `/dispatch/wait`).
   - `references/sogtm-2d-animation-style.md` (Spesifikasi teknis *2D Animation SOGTM Style*).
   - `references/cinematography-shot-angle-movement-bible.md` (Rumus matematika kamera 2D/2.5D).
   - `references/craft-and-style-pillars.md` (24 Template Kinetic Text + 6 Keluarga SFX + Quad-Engine).
   - `references/multi-agent-pipeline.md` (Arsitektur paralelisasi 7 worker pra-produksi s.d. QC).
4. **`01_Orchestrator_And_Core_Rules/rules/animator-motion-engine-memory.md`** & **`engineering_memory/MEMORY.md`** — Berisi 63 *engineering lessons* hasil uji produksi nyata (misal: anti-floating feet `MEM-063`, proporsi meja 3D Top-Down vs OTS `MEM-060`/`MEM-062`, pencegahan glitch shader Skia `TwoPointConicalGradient`).
5. **`03_Studio_Platform_And_Engines/SOGTM_Studio_Development/`** & **`Narrative_2D_Engine_Kit_Latest/`** — Kode sumber runtime utama yang siap diintegrasikan ke arsitektur produk.

---

## 3. Quick-Start Menjalankan `SOGTM Studio Development (:4173)` bagi Developer

Prasyarat sistem:
- **Node.js** `>= 20.x` (direkomendasikan Node 22 LTS untuk `node:sqlite` bawaan)
- **Python** `>= 3.10` (`numpy`, `scipy`, `soundfile` untuk pemrosesan sinyal audio organik & *resample_poly*)
- **FFmpeg & FFprobe** `>= 6.0` (dengan filter `ebur128`, `loudnorm`, `sidechaincompress`, `equalizer`)
- **Google Chrome / Chromium** (untuk *headless WebCodecs GPU / deterministic frame rendering*)

Langkah instalasi otomatis **1-perintah** (macOS, Linux, & Windows — panduan lengkap tersedia di **[`INSTALL_AND_SETUP_GUIDE.md`](./INSTALL_AND_SETUP_GUIDE.md)**):

```bash
# 1. Jalankan installer otomatis (audit prasyarat, npm install, link 158 skills, & generate mcp_config)
node setup_sogtm_dev.mjs

# 2. Atau langsung instal + nyalakan server Studio L&D di http://127.0.0.1:4173
node setup_sogtm_dev.mjs --start
```

Instalasi manual aplikasi Studio saja (tanpa workspace generator):

```bash
cd 03_Studio_Platform_And_Engines/SOGTM_Studio_Development
npm install

# Cek kesiapan dependensi sistem (Chrome, FFmpeg, WebCodecs)
node bin/sogtm-studio.js doctor

# Jalankan server Studio L&D di http://127.0.0.1:4173
node bin/sogtm-studio.js start
```

Konfigurasi API Key opsional (tidak disertakan di dalam paket demi keamanan kredensial):
- **ElevenLabs TTS / Backsound**: set environment variable `ELEVENLABS_API_KEY` atau jalankan `node bin/sogtm-studio.js connect set elevenlabs <KEY>`
- **Google Gemini TTS / VLM**: set environment variable `GEMINI_API_KEY` atau jalankan `node bin/sogtm-studio.js connect set gemini <KEY>`
- **Mode Gratis (`Rp0`)**: Mendukung Microsoft Edge Neural TTS Bahasa Indonesia (`id-ID-GadisNeural` / `id-ID-ArdiNeural`) tanpa API Key.

---

## 4. Jaminan Kebersihan Paket (*Privacy & Cleanliness Audit*)

- **0% Conversation History**: Tidak ada database percakapan (`recall_fts5.db`, `office_memories.db`, `learning_log.jsonl`), log swarm, maupun profil personal.
- **0% Credentials / Secrets**: Tidak ada file `.env` atau API key yang ter-hardcode di dalam skrip mana pun.
- **0% Hasil Render Video Proyek**: Seluruh file `.mp4`/`.mov`/`.wav` hasil produksi modul pembelajaran pengguna telah dikecualikan; hanya aset master template resmi di `sogtm-brand/assets/` (Bumper In/Out, Stinger, Watermark) dan pustaka sampel `sfx_library/` yang disertakan sebagai bahan baku engine.
