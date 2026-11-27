# Pilar Craft Sinematik, Quad-Engine API Map, & Routing 24 Template Kinetic Text (`craft-and-style-pillars.md`)

Dokumen referensi pendamping untuk **`/sogtm-orchestrator-learning-video`** (`.agents/skills/sogtm-orchestrator-learning-video/SKILL.md`), memuat rincian teknis penuh Quad-Engine, 6 Suite Akselerator, **10 Pilar Craft Finishing (`mve-pro-finishing`)**, dan daftar kontekstual **24 Template Kinetic Text (`KT01`–`KT12` & `T63_01`–`T63_12`) + 6 Keluarga SFX Editorial `Woven_SFX` (`v3.1.0`)**.

---

## 1. Pemetaan Teknis Quad-Engine (`/remotion-video` × `/remotion-to-hyperframes` × `/hyperframes` × `/sogtm-studio`)

1. **Layer 1 (`/remotion-video` + `remotion-*`)**:
   - Gunakan `calculateMetadata` + `zod` schema untuk menghitung `durationInFrames = Math.round(durSec * fps)` langsung dari `VO_*.json`.
   - Gunakan `interpolate(frame, [f0, f1], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})`, `spring({frame, fps, config: {damping: 200, mass: 1, stiffness: 100}})`, serta `<Sequence>` / `<Series>`.
2. **Layer 2 (`/remotion-to-hyperframes`)**:
   - `<Composition>` $\rightarrow$ `<div id="stage" data-composition-id="..." data-start="0" data-duration="<D/fps>" data-fps="30" data-width="1920" data-height="1080">`
   - `<Sequence from={F} durationInFrames={D}>` $\rightarrow$ `<div class="clip" data-start="<F/fps>" data-duration="<D/fps>" data-track-index="N">`
   - `interpolate` $\rightarrow$ `tl.fromTo(el, {p: x}, {p: y, duration: (b-a)/fps, ease: "none"}, a/fps)`
   - `spring` $\rightarrow$ `tl.fromTo(el, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.35)"}, t0)`
   - Target fidelitas migrasi `scripts/render_diff.sh`: **Mean SSIM $\ge 0.95$** (`T1/T2`) dan **$\ge 0.90$** (`T3`).
3. **Layer 3 (`/hyperframes-core` — 7 Aturan Anti-Gagal)**:
   - Root `<div id="stage">` langsung di `<body>` tanpa `<template>`, `width: 100%; height: 100%`.
   - Satu timeline ter-pause `window.__timelines["<id>"] = gsap.timeline({ paused: true })`.
   - Bebas konflik `transform` CSS vs GSAP (`gsap_css_transform_conflict`).
   - Dilarang menganimasikan `.clip` dengan `visibility`/`autoAlpha` (`gsap_animates_clip_element`).
   - Dilarang menumpuk `data-start` pada `<video>` di dalam elemen berwaktu & dilarang `crossorigin` pada media lokal.
   - Setiap `<audio>` wajib ber-`id` unik + deklarasi `@font-face` lokal `Poppins` (`400`, `500`, `600`, `700`) + `npx hyperframes check` (5 lapis).
4. **Layer 4 (`/sogtm-studio` + `/sogtm-studio-assets` — Apple M2 Pro Metal GPU `152 fps`)**:
   - `<canvas id="c">` (`window.renderAt(t)`, `window.TOTAL`, `window.ready`, `window.EVENTS`, `/__sogtm/kinetic-text.js`, `gl3d.js`, `puppet.js`, `Mediabunny`) + review multi-scene & multi-stem di `http://127.0.0.1:4173`.

---

## 2. Sepuluh Pilar Craft Finishing Profesional (`mve-pro-finishing` — Sintesis 17 Skill)
1. **Musik / Bed (`music_bed`)**: `frames_per_beat = (60 / BPM) * fps`, komposisi multi-suara (`-24 dBFS`), *speech ducking* `-9 dB` (`80 ms` attack / `300 ms` release), *presence carve* `-2 dB @ 1.8 kHz`, *pre-hit silence drop* `80–200 ms` *(Catatan: untuk stem murni 24 Template Motion Text, musik latar wajib `0%`)*.
2. **Room Tone / Ambience (`room_tone_ambience`)**: `-28..-24 dBFS` + shared room IR (`T60 = 0.35–1.1s`, `12 ms` pre-delay) + jeda napas (`+0.4s` kalimat / `+1.0s` paragraf).
3. **Motion Blur (`motion_blur`)**: `blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)` + `180° shutter`, meluruh ke `0 px` dalam `3 frame` saat mendarat.
4. **J-Cut / L-Cut (`j_cut_l_cut`)**: *J-cut* `6 frame` (`200 ms @ 30fps`) & *L-cut* `6–18 frame` di atas *1 Continuous Unbroken PCM Buffer* (`0` hot-cut).
5. **Match Cut & Continuity Carry (`match_cut`)**: Toleransi posisi/bentuk `<= 2%` (`Carry >= 0.75`).
6. **Speed Ramp (`speed_ramp`)**: A-Roll dikunci `1.000x` lip-sync; B-Roll kurva Bézier (`100% -> 145% -> 30% -> 100%`).
7. **Light-Wrap, Alpha Matting & 3-Plane DoF**: Guided Filter (`r = 7, eps = 1e-3`) + Temporal EMA (`α = 0.78`) + `32%` Edge Light-Wrap (`sigma = 18 px`) + 3-plane DoF (`0.7 -> 5.5 -> 11 px`).
8. **Filmic / Tone Curve**: Sigmoid ACES (`55%` blend) + *text-pocket luminance* (`<= 25%` gelap atau `>= 80%` terang).
9. **Easing & Exit Animation**: Entrance `cubic-bezier(0.16, 1, 0.3, 1)`, *living hold*, Exit `7–10 frame` sebelum cut (`cubic-bezier(0.7, 0, 0.84, 0)`).
10. **Grain & Bloom**: Luma-weighted midtone temporal film grain (`σ = 0.008–0.019`) + selective highlight bloom (`threshold >= 0.78`).

---

## 3. Routing Kontekstual 24 Template Kinetic Text (`v3.3.0`) & 6 Keluarga SFX Editorial (`v3.1.0`)

### A. 12 Preset UI & Data Kinetik (`KT01`–`KT12` — Palet Telkom CorpU Navy/Teal/Cyan)
- **`KT01`**: Opening Hook / Learning Objective (*Optical Blur-to-Crisp Sweep + Cyan Sparkle* `#2796A3 -> #5CE1E6`)
- **`KT02`**: Tahapan SOP / Alur 3–4 Langkah (*Stepped Cascade + Vertical Progress Rail `01–02–03`*)
- **`KT03`**: Rantai Sebab-Akibat Sync VO (*Spotlight Layout Push + Morphing Chevron*)
- **`KT04`**: Kontras Mindset / Key Takeaway (*Dual-Layer Sans-to-Italic-Serif Cross-Morph*)
- **`KT05`**: Data Statistik / Target KPI & SLA (*Coupled Carry-Wheel Odometer + Metric Slider*, jarak vertikal `192px`)
- **`KT06`**: Pembuka Bab / Transformasi Digital (*Feathered Diagonal Volumetric Light-Slash Wipe `/`*)
- **`KT07`**: Kata Kunci Jangkar Tunggal (*Elastic Tracking Convergence `1706px -> 786px`*)
- **`KT08`**: Tutorial Sistem / Prompt AI / VoC (*Glass Prompt Bar & Single Gliding Caret `|`* dengan `8px` air-gap)
- **`KT09`**: Pengenalan Akronim / Singkatan (*Alternating Vertical Elevator Slot-Wheel Lock*, jarak `152px`)
- **`KT10`**: Kolaborasi Lintas Tim (*3 Multiplayer Cursors* `#5CE1E6`, `#2796A3`, `#DCE6F2` — `0%` ungu/hijau neon)
- **`KT11`**: Metafora Fisika 1 Kata (*Analytical Spring Squash & Stretch*)
- **`KT12`**: Overlay Pendamping Real Footage (*Clean HUD Soft-Mask Rise + Dual-Arc Sync Ring*)

### B. 12 Template Minimalis Editorial `63163854` (`T63_01`–`T63_12` — Cool Mist Daylight `#EBF3F5 -> #F3F8FA -> #E5EEF6`)
- **`T63_01`**: Judul Utama Modul 2 Kata (*Macro Pull-Down `2.25x -> 1x` + Push + Continuous CorpU HSL Gradient*)
- **`T63_02`**: Kalimat LO `3–5 Kata` (*Staggered Baseline Step-Rise* + kata akhir `#2796A3`)
- **`T63_03`**: Satu Istilah Inti (*Silver-Slate `#6E8198` -> Deep Navy `#15254E` Cascade + Invisible Top-Slit Curtain*)
- **`T63_04`**: Kata Kerja Aksi / Kalibrasi (*Feathered Top-Mask Teal HSL Drop*)
- **`T63_05`**: Pasangan 2 Tahap Cepat (*Dual-Beat `Evaluasi` `#057A7C` -> `Terapkan` Gradien CorpU*)
- **`T63_06`**: Definisi Ringkas 2 Baris (*Two-Line Airy Editorial Stack* + 1 kata aksen `#2796A3`)
- **`T63_07`**: Enumerasi 3 Contoh Mengikuti Koma VO (`#15254E Navy`, `#057A7C Teal`, `#2796A3 Bright Teal`)
- **`T63_08`**: Pernyataan Manfaat Utama (*Smooth Word-Flow + Pure Bokeh Defocus*)
- **`T63_09`**: Prinsip Emas / Guardrail (*Guided Reading Live Ink-Color Wave `#2796A3 -> #15254E`*)
- **`T63_10`**: Kata Dampak Kuat (*Oversized Hero `186px` Horizontal Motion-Streak*)
- **`T63_11`**: Ajakan Praktik Akhir Sub-Bab (*Center-Out Bokeh Bloom + Mid-Verb Accent `#2796A3`*)
- **`T63_12`**: Penutup / Tagline / Kode Kurikulum (*Single Leading Caret `|` Auto-Centered Typewriter* `1.54x -> 1.0x`, `9px` feathered air-gap, `0.0px` tabrakan huruf)

### C. Enam Keluarga Rekaman Foley Editorial Eksklusif (`sogtm_kinetic_sfx_map.json` `v3.1.0-woven-6family-editorial-sfx`)
1. **`click`**: `Woven_SFX/mouse-click-1.wav` & `mouse-click-2.wav` (`15` cue)
2. **`tick`**: `Woven_SFX/tick-sound.wav` (`20` cue)
3. **`swoosh`**: `Woven_SFX/fast-whoosh.wav`, `swish-whoosh-large.wav`, & `deep-whoosh.wav` (`33` cue)
4. **`camera_shutter`**: `Woven_SFX/camera-shutter-1-shot.wav`, `camera-shutter-release.wav`, & `camera-analog.wav` (`18` cue)
5. **`flash`**: `Woven_SFX/camera-flash.wav` (`trim_ms: 235.0`, xenon optical bloom `235–650ms`, `hpf: 95–120Hz`, `9` cue)
6. **`typewriting`**: `Woven_SFX/keyboard-typing-realistic.wav` & `keyboard-typing.wav` (`5` frasa manusia kontinu)
*(100% bebas `pop-hand`/`dull-thud`, `0%` osilator robotik, `0%` musik latar, hening `-∞ dB` di luar gerak teks).*
