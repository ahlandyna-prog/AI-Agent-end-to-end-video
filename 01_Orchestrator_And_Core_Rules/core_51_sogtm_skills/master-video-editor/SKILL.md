---
name: master-video-editor
description: "AI Video Editor dari folder materi pengguna & ekstraksi gaya referensi Pinterest (pin01-08) dengan free stock & multi-font."
---

# Master Video Editor — Reference-Driven Context Engineering & 17-Skill Pro Craft (`master-video-editor`)

Skill ini adalah pusat kendali teknis untuk **`master-video-editor`** (pasangan wajib dari `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/master-video-editor/AGENT.md`), terintegrasi langsung dengan `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/sogtm-orchestrator-learning-video/SKILL.md`, `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`, dan halaman **✂️ AI Video Editor** di Studio Mission Control (`http://127.0.0.1:4877`).

---

## 1. Pipeline 4-Tahap Ekstraksi Link Referensi Menjadi Skill (`Context Engineering`)

Ketika pengguna memberikan link referensi baru (mis. `https://pin.it/...` atau `https://id.pinterest.com/pin/...`) atau memilih salah satu style referensi di Mission Control:

### Tahap 1 — Ingestion (Pengambilan Media & Metadata)
- Jalankan modul `SOGTM_Studio_Control_Room/pinterest_skill_extractor.py`:
  - Resolusi *shortlink* (`pin.it`) dan ekstraksi stream `.mp4` resolusi tertinggi (`v1.pinimg.com/...720w.mp4`) atau gambar asli (`i.pinimg.com/originals/...`) beserta judul, deskripsi, dan *tags* tanpa melewati/mem-bypass CAPTCHA.
  - Deteksi otomatis apakah video merupakan *Before vs After Breakdown*; bila ya, fokuskan pengukuran `ffmpeg -vf scdet` dan sampling palet warna ke area panggung **"After"**.
  - Bangun *8-Frame Timestamped Contact Sheet* (`sheet_<pin_id>.jpg`) untuk dianalisis secara visual.

### Tahap 2 — Multimodal Cinematography Deconstruction (10-Pillar Craft Schema)
Gunakan rubrik dekonstruksi sinematografi lengkap yang mencakup **10 Pilar Craft Profesional** (hasil sintesis 17 skill Studio SOGTM):

```json
{
  "skill_id": "mve_pin01_arch_blueprint",
  "source_url": "https://pin.it/6vsQhuobm",
  "pacing_rhythm": {
    "avg_clip_sec": 2.1,
    "bpm_grid": 116,
    "cadence_class": "fast_editorial",
    "cut_triggers": ["keyword_emphasis", "blueprint_to_photo_wipe", "metaphor_cutout_rise"],
    "j_cut_l_cut": {
      "j_cut_lead_frames": 6,
      "l_cut_trail_frames": 12,
      "audio_crossfade_ms": 80
    },
    "match_cut": {
      "shared_anchor": "blueprint_wireframe_edges_to_photo_architecture",
      "carry_score_target": 0.75,
      "position_tolerance_pct": 2.0
    },
    "speed_ramp": {
      "a_roll_presenter_speed": 1.0,
      "b_roll_time_remap": "100%_runup -> 145%_travel -> 30%_slowmo_on_keyword_beat -> 100%_release",
      "interpolation": "cubic_bezier_optical_blend"
    }
  },
  "color_grading": {
    "temperature": "warm_tungsten",
    "filmic_tone_curve": "aces_sigmoid_s_curve_55pct_shoulder_toe_rolloff",
    "split_toning": {
      "shadows_rgb": [-6, -2, -10],
      "highlights_rgb": [14, 8, -10]
    },
    "contrast": 1.12,
    "saturation": 0.94,
    "dominant_hex": ["#0F110E", "#1F241F", "#FACC15", "#D9A726", "#F4F4F0"],
    "grain_bloom": {
      "film_grain_sigma": 0.014,
      "grain_weighting": "luma_midtone_weighted_4Y_1_minus_Y",
      "bloom_threshold": 0.78,
      "bloom_halation_gain": 0.18
    }
  },
  "typography": {
    "headline_font": "Montserrat-ExtraBold",
    "accent_font": "Allura-Regular",
    "body_font": "Montserrat-Medium",
    "placement": "chest_center_and_split_lower",
    "primary_color": "#F4F4F0",
    "highlight_color": "#FACC15",
    "easing_exit_animation": {
      "enter_ease": "cubic-bezier(0.16, 1, 0.3, 1) / expo.out (12 frames = 400ms, 55ms word stagger)",
      "hold_drift": "1.5px/frame linear drift + 1.5% scale creep",
      "exit_ease": "cubic-bezier(0.7, 0, 0.84, 0) / accelExit (8 frames = 260ms before cut)"
    }
  },
  "transitions_fx": {
    "primary_transition": "blueprint_sketch_to_reality_wipe",
    "secondary_composite": "top_square_pip_with_surreal_cutout_stage",
    "motion_blur": {
      "shutter_angle_deg": 180,
      "directional_smear_px": "clamp(0.55 * velocity_px_per_frame, 0, 65)",
      "settle_sharp_within_frames": 3
    },
    "light_wrap_alpha_matting": {
      "segmentation": "grabcut_640x360_mask_propagation",
      "edge_refinement": "guided_filter_r7_eps1e-3 + temporal_ema_0.78",
      "light_wrap_pct": 32,
      "light_wrap_sigma_px": 18
    }
  },
  "audio_architecture": {
    "music_bed": {
      "mood": "warm_architectural_pulse",
      "bpm": 116,
      "speech_duck_db": -9.0,
      "duck_attack_ms": 80,
      "duck_release_ms": 300,
      "pre_hit_silence_drop_ms": 120
    },
    "room_tone_ambience": {
      "profile": "warm_studio_room_tone_brown_pink",
      "level_dbfs": -28.0,
      "reverb_room_t60_s": 0.45
    },
    "sfx_bus": {
      "ui_pop_ducked_peak_dbfs": [-18.0, -15.0],
      "vocal_pocket_eq_carve": "-2.5dB @ 640Hz",
      "camera_zoom_sfx": "strictly_zero_silent",
      "master_loudness": "-14.0 LUFS / -1.0 dBTP"
    }
  }
}
```

### Tahap 3 — Penyimpanan sebagai JSON Skill & `SKILL.md` Mandiri
- Simpan objek JSON ke:
  1. Database SQLite lokal `SOGTM_Studio_Control_Room/mc_state/style_skills.db` (tabel `editing_skills`),
  2. File registri `SOGTM_Studio_Control_Room/mc_state/extracted_style_skills.json`,
  3. Folder skill terpisah `.agents/skills/<skill-slug>/SKILL.md` lengkap dengan aturan 10 pilar craft, komposisi, font, kurva warna filmic, dan kebutuhan asetnya.

### Tahap 4 — Eksekusi Hybrid `Rp 0` pada Folder Materi Pengguna
- Panggil `mve_real_edit.py` (di atas `mve_pro.py`) dan `viral_editor_engine.run_viral_folder_editor()` yang menggabungkan:
  - **FFmpeg + Python PIL/NumPy/OpenCV** (pemotongan J/L-cut presisi kata dengan *moving transition handles*, *speed ramp* B-Roll, *filmic S-curve tone curve* + *split-toning* + *grain* + *bloom/halation*, *guided-filter alpha matting* + `32%` *light-wrap*, *directional motion blur*, serta *3-bus audio* dengan *music bed* + *room tone* pada `-14.0 LUFS`),
  - **Tri-Engine (`HyperFrames` HTML5 GSAP + `Remotion` TSX)** untuk grafik gerak modern tanpa biaya cloud API,
  - **Premiere Pro `.XML` & `.OTIO`** untuk fleksibilitas revisi manual editor manusia.

---

## 2. Sepuluh Pilar Craft Sintesis 17 Skill Studio SOGTM (Wajib di Semua Editan)

Setiap editan yang dihasilkan `master-video-editor` wajib menerapkan 10 pilar craft hasil sintesis dari `sogtm-orchestrator-learning-video`, `ad-creative-video`, `bang-motion`, `lemo-opuscar`, `motionmaxxing`, `talking-head`, `talking-head-b-roll`, `onetake`, `gsap-web`, `video-collage-explainer`, `whiteboard-animation`, `product-demo-video`, `collage-broll`, `beat-sync-editing`, `anidoodle`, `tesseract-motion`, dan `hpl-video-tcuc`:

1. **Musik / Bed (`music / musik / bgm`)**:
   - Gunakan *composed multi-voice music bed* (`pad + motif harmonik >= F4 + sub-bass pulse` ala `anidoodle` & `onetake`) yang dikunci pada grid BPM (`frames_per_beat = (60 / BPM) * fps` dari `beat-sync-editing`).
   - Terapkan *dynamic envelope* (`motionmaxxing` & `tesseract-motion`): *ducking* `-9 dB` saat narator berbicara (`80 ms` *attack* sebelum kata pertama, `300 ms` *release* setelah kalimat selesai), lekukan kehadiran `-2.0 dB @ 1.8 kHz`, serta jeda hening dramatis `80–200 ms` (`silence before the hit`) tepat sebelum *turn* atau *reveal* utama.
2. **Room Tone / Ambience (`room tone / ambience`)**:
   - Lapisi seluruh durasi timeline dengan *studio room tone / ambience* hangat pada `-28 s.d. -24 dBFS` (`18–24 dB` di bawah dialog VO) dan *shared room impulse* (`T60 = 0.4–1.1s`, `12 ms` *pre-delay* dari `onetake`) sehingga `0%` frame mengalami *digital dead-air* (`< -70 dBFS`), dipadukan jeda napas alami (`+0.4s` kalimat / `+1.0s` paragraf dari `hpl-video-tcuc`).
3. **Motion Blur (`motion blur / 180° shutter / directional smear`)**:
   - Terapkan **Directional Velocity Motion Blur** searah sumbu gerak `(vx, vy)` dengan panjang `blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)` (`15–35 px` pada kartu/PiP masuk-keluar, `8–30 px` pada kata kinetik, `65–120 px` pada `whip-pan`) atau **180° Shutter Sub-Frame Integration** pada gerakan `> 80 px/frame` (`motionmaxxing R4.2/R4.8`, `bang-motion` §2, `onetake`).
   - Pastikan blur meluruh ke `0 px` dalam `3–4 frame` saat elemen mendarat agar teks 100% tajam saat dibaca (`tesseract-motion`).
4. **J-Cut / L-Cut (`J-cut / L-cut`)**:
   - **J-Cut**: Audio transisi (*whoosh* / *breath*) dan kemunculan struktur visual mendahului batas potongan sebesar **`6 frame` (`200 ms @ 30fps`, rentang `4–12 frame` sesuai `talking-head-b-roll` `VISUAL_LEAD_FRAMES` & `beat-sync-editing`)**.
   - **L-Cut**: Kalimat VO presenter terus mengalir di atas potongan visual menuju B-Roll selama **`6–18 frame` (`0.20–0.60s`)** menggunakan **1 Continuous Unbroken PCM Buffer** (`0 hot-cut`, titik potong di lembah hening `<= -50 dB` RMS + `80 ms` *cosine crossfade*).
5. **Match Cut & Continuity Carry (`match cut / carry`)**:
   - Rancang `6 frame terakhir Beat A` dan `6 frame pertama Beat B` secara berpasangan (`motionmaxxing R1.1`, `onetake` `Carry >= 0.75`, `anidoodle` `checkRelay <= 2 px`): bawa satu objek/geometri yang sama (*carried object*: lingkaran jam $\rightarrow$ koin/lampu sorot, kurva Bézier $\rightarrow$ kartu catatan, garis blueprint $\rightarrow$ gedung nyata) pada koordinat layar yang selaras (`<= 2%` lebar layar) dengan *real moving footage handles* (tanpa membekukan frame terakhir klip keluar).
6. **Speed Ramp (`speed ramp / time-remap`)**:
   - Pertahankan A-Roll wajah presenter pada kecepatan murni **`1.000x`** (`AGENTS.md` Rule #8).
   - Pada klip B-Roll stok dan *cutaway* visual, terapkan kurva *speed ramp* berbasis *cubic-Bézier* (`beat-sync-editing`): **`100%` *run-up* $\rightarrow$ `145%` akselerasi gerak $\rightarrow$ `30%` *slow-motion* tepat mendarat di kata kunci / *downbeat* $\rightarrow$ `100%` *release***.
7. **Light-Wrap, Alpha Matting & 3-Plane Depth (`light-wrap / alpha matte / guided filter`)**:
   - Gunakan `PersonMatte` berbasis *GrabCut* `640×360` dengan propagasi mask antar-frame, **Edge-Preserving Guided Filter (`r = 7, eps = 1e-3`)**, dan **Temporal EMA (`α = 0.78`)** sehingga *matte flicker* `< 0.12%`.
   - Tambahkan **`32%` Edge Light-Wrap** (`sigma = 18 px`) yang membiaskan cahaya latar ke tepi bahu/rambut presenter, *Cream Keyline* `#FAF6EE` untuk potongan kertas (`collage-broll`), serta pemisahan 3 bidang kedalaman (*Foreground* $\rightarrow$ *Midground Depth Text/Prop* $\rightarrow$ *Rack-Focus Background* `1.6–4.8 px`).
8. **Filmic / Tone Curve (`S-curve / filmic / tone curve`)**:
   - Gunakan kurva **ACES-Inspired Filmic S-Curve** (`toe` & `shoulder roll-off`) yang dipadukan dengan *Shadow/Highlight Split-Toning* spesifik per Pin dan kantong kontras teks (`luminance <= 25%` untuk teks putih atau `>= 80%` untuk teks gelap sesuai `bang-motion` §1b).
9. **Easing & Exit Animation (`ease / easing / exit / keluar`)**:
   - **Asymmetric Easing (`motionmaxxing` & `gsap-web`)**: Masuk dengan deselerasi `softLand` / `cubic-bezier(0.16, 1, 0.3, 1)` (`10–12 frame = 330–400 ms`, *stagger* `55 ms`/kata, *overshoot* `popOver <= 8%`), diikuti *living hold* (`1.5 px/f` *drift* / kursor `smoothstep` `product-demo-video` / garis `getPointAtLength` `whiteboard-animation`), lalu **WAJIB keluar (`exit animation`)** `7–10 frame` (`240–330 ms`) sebelum *cut* dengan akselerasi `accelExit` / `cubic-bezier(0.7, 0, 0.84, 0)` atau *clip-edge wipe* `5 frame`.
10. **Grain & Bloom / Halation (`grain / bloom / halation`)**:
    - Terapkan **Luma-Weighted Temporal Film Grain** (`σ = 0.008–0.019` pada *midtones* `4 * Y * (1 - Y)`) agar gradasi bebas *banding* di MP4, serta **High-Threshold Highlight Bloom / Halation** (`threshold >= 0.78`, `sigma = 18 px`, `gain = 0.14–0.22`) khusus pada sumber cahaya/aksen neon tanpa mengaburkan teks.

---

## 3. Router ke 8 Skill Style Referensi Pinterest (Terpisah Satu-per-Satu)

Saat pengguna memilih style editan di Mission Control atau meminta gaya tertentu, baca `SKILL.md` spesifiknya:

| No | Skill Folder Terpisah | Link Referensi Asli | Pasangan Font Default | Karakteristik Utama & Fokus Craft |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `.agents/skills/mve-pin01-arch-blueprint-split/SKILL.md` | `https://pin.it/6vsQhuobm` (`671599363236225503`) | `Montserrat ExtraBold` + `Allura Script` | Studio tungsten hangat, *match cut* garis CAD Blueprint ke foto nyata, *speed ramp* B-Roll, & *split-box* PiP di atas tangga 3D. |
| **02** | `.agents/skills/mve-pin02-amber-polaroid-editorial/SKILL.md` | `pin/897412663267269144` | `Cheltenham Bold/Italic` + `Montserrat` | Podcast amber-espresso (*filmic S-curve* + *bloom*), *Polaroid matte snap*, J/L-cut halus, & siluet B-Roll titik *halftone* + *grain*. |
| **03** | `.agents/skills/mve-pin03-museum-spotlight-grid/SKILL.md` | `pin/1086986060093505821` | `Thunder Bold` / `Caprasimo` + `Cheltenham Italic` | Koridor museum *chiaroscuro spotlight*, *match cut* bingkai emas ke grid alas potong hijau `1cm` (4 kartu bukti), & *room tone* galeri. |
| **04** | `.agents/skills/mve-pin04-swiss-kinetic-invert/SKILL.md` | `pin/933230354043913635` | `Montserrat ExtraBold` + `Satisfy Script` | Kanvas krem Swiss `#F5F3EE` dengan kurva Bézier mengalir kontinu, kartu berpaku payung merah berayun, & *match-cut invert* `#050507`. |
| **05** | `.agents/skills/mve-pin05-masked-depth-scribble/SKILL.md` | `pin/1149403136184229928` | `Kanit Bold` + `Montserrat` | *Guided-filter alpha matting* + `32%` *light-wrap* (teks raksasa mengapit di belakang kepala), coretan kapur `getPointAtLength`, & *cutout* gedung. |
| **06** | `.agents/skills/mve-pin06-dark-bracket-neon-3d/SKILL.md` | `pin/879820477207025790` | `Montserrat ExtraBold` + `Satisfy Neon` + `Yanone Condensed` | Obsidian noir dengan siku *viewfinder* `[ ]`, 3-font neon *halation bloom*, *sub-hit* setelah jeda hening, & ingot emas 3D di atas `[ keyword ]`. |
| **07** | `.agents/skills/mve-pin07-pixallow-widescreen-pip/SKILL.md` | `pin/591660469841341660` | `Yanone Kaffeesatz Bold` + `Allura Script` | Format 16:9 biru kobalt: teks *depth* di belakang kepala, *whip* `motion blur` ke *Left-PiP* + *speed ramp* B-Roll kanan, & grafik berkursor `smoothstep`. |
| **08** | `.agents/skills/mve-pin08-gridbox-icon-cutout/SKILL.md` | `pin/753438212701653184` | `Subjectivity Bold` + `Caveat Brush` | Kontras A-Roll gelap berlampu tabung LED $\leftrightarrow$ panggung putih-abu berbayangan tirai jendela, kotak *graph-paper*, lencana 3D, & *match cut* jam beker. |

---

## 4. Sistem Multi-Font, Override Identitas Brand, & Stok `100% Free`

1. **Font Lokal Siap Pakai (`SOGTM_Studio_Control_Room/fonts/`)**: `Montserrat`, `Cheltenham`, `Gloock`, `Kanit`, `YanoneKaffeesatz`, `Thunder`, `Caprasimo`, `Allura`, `Satisfy`, `Caveat`, `GloriaHallelujah`, `SyneMono`, `Subjectivity`, `PlusJakartaSans`, dan `Poppins`.
2. **Override Brand Identity (`brand_font` & `brand_palette`)**: Mendukung penggantian font utama dan pemetaan 3–5 warna HEX identitas brand pengguna secara otomatis dengan rasio kontras `>= 4.5:1`.
3. **Pencarian Stok & Generasi Aset `100% Free` (`free_asset_sourcer.py`)**: Memadukan API Pexels/Pixabay, Wikimedia Commons & Openverse CC0, serta generasi aset programatik / Google AI Ultra (`Rp 0`).

---

## 5. Pro Finishing Gate Wajib (`mve_forensics.py`)

Sebelum menyerahkan hasil editan kepada pengguna, jalankan `python3 SOGTM_Studio_Control_Room/mve_forensics.py` dan pastikan seluruh ambang di `.agents/skills/mve-pro-finishing/SKILL.md` terpenuhi (`static_run_max_s <= 1.2s`, `matte_flicker <= 0.12%`, `dead_air_audio == 0%`, `loudness == -14.0 ± 0.3 LUFS`, `sfx_peak_ducked == -18..-15 dBFS`).
