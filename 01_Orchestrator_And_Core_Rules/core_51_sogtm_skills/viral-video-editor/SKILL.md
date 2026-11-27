---
name: viral-video-editor
description: "Skill spesialis AI Video Editor untuk mengedit materi dari folder pengguna (video mentah A-Roll/B-Roll."
---

# Viral Video Editor — Folder-to-Master Autonomous Editing & 10-Pillar Craft (`viral-video-editor`)

Skill ini adalah panduan operasional teknis untuk **`AI Viral Video Editor Agent`** (`/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/viral-video-editor/AGENT.md`), terintegrasi langsung dengan `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/sogtm-orchestrator-learning-video/SKILL.md`, `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/mve-pro-finishing/SKILL.md`, dan menu **✂️ Edit Video Folder** di Studio Mission Control (`http://127.0.0.1:4877`).

---

## 1. Alur Kerja End-to-End Mengedit Folder Materi Pengguna

1. **Pemindaian Folder Sumber (`scan_user_folder`) — 100% Read-Only**:
   - Klasifikasikan otomatis isi folder materi pengguna:
     - **A-Roll Talking Head**: File `.mp4/.mov` yang memuat wajah presenter (`TH*`, `presenter*`, `aroll*`) — wajib diputar pada kecepatan murni **`1.000x`**.
     - **B-Roll Footage & Visual Plates**: Klip video ilustrasi/stok (`broll*`, `stock*`, `scene*`, `B0*`) — diberi **Speed Ramp** (`100% -> 145% -> 30% slow-mo pada kata kunci -> 100%`) dan **Match Cut**.
     - **Voice Over & Transkrip Kata**: File `.wav/.mp3/.m4a` beserta `VO_*.json` atau `.srt` — disambung dengan **J-Cut** (`6 frame = 200 ms` mendahului potongan) dan **L-Cut** (`6–18 frame` mengalir di atas B-Roll) tanpa *hot-cut*.
     - **Slide / Dokumen / Gambar Bukti**: File `.png/.jpg/.pdf/.docx` yang siap diubah menjadi *2.5D Evidence Cutaway* atau *Parallax Cutout*.
2. **Pemilihan 8 Viral Editing Styles**:
   - Pengguna dapat memilih secara interaktif dari 8 gaya editan di bawah ini (atau membandingkan *hover-to-play preview* di Mission Control).
3. **Penerapan 10 Pilar Craft Profesional (`mve-pro-finishing`)**:
   - **Musik / Bed & Room Tone / Ambience**: *Multi-voice music bed* ter-sinkron BPM (`frames_per_beat = (60 / BPM) * fps`) dengan *speech ducking* `-9 dB` (`80 ms` masuk / `300 ms` keluar), *silence drop* `80–200 ms` sebelum *reveal*, dan *continuous studio room tone / ambience* `-28 dBFS` (`0%` *dead air*).
   - **Easing, Exit Animation & Motion Blur**: Masuk dengan deselerasi `cubic-bezier(0.16, 1, 0.3, 1)` (`expo.out`, `10–12 frame`, *stagger* `55 ms`/kata) + *directional velocity motion blur* (`blur_px = clamp(0.55 * speed, 0, 65)` / `180° shutter`), *living hold* (`1.5 px/f` *drift*), dan **wajib keluar (`exit animation`)** `7–10 frame` (`240–330 ms`) sebelum *cut* menggunakan `cubic-bezier(0.7, 0, 0.84, 0)` (`accelExit`).
   - **Light-Wrap, Guided-Filter Alpha Matting, Filmic Tone Curve, Grain & Bloom**: Pemisahan subjek memakai *GrabCut* + **Guided Filter (`r = 7, eps = 1e-3`)** + **EMA (`α = 0.78`)** + **`32%` Edge Light-Wrap**, kurva warna **ACES Filmic S-Curve** + *split-toning*, *luma-weighted temporal film grain* (`σ = 0.008–0.019`), dan *selective highlight bloom / halation* (`threshold >= 0.78`).

---

## 2. Spesifikasi 8 Viral Editing Styles

| No | ID Style (`style_id`) | Nama Gaya & Inspirasi | Karakteristik Visual, Transisi, & 10-Pillar Craft |
| :--- | :--- | :--- | :--- |
| **1** | `devin_jatho_3d_glass` | **Devin Jatho 3D Spatial & Dark Glass** | Kanvas gelap `#070B14`, *3D perspective camera tilt*, kartu *frosted glassmorphism* (`backdrop-filter: blur(18px)`), *neon rim-light*, *directional motion blur* pada *whip*, & *filmic S-curve* + *bloom*. |
| **2** | `iman_gadzhi_doc_glow` | **Iman Gadzhi Luxury Doc & OTS HUD** | *Warm-gold/teal split-tone filmic grade*, *32% edge light-wrap*, kartu data *Over-The-Shoulder (OTS)* dengan *asymmetric easing & exit animation*, *J-cut/L-cut* lembut, & *composed music bed* `-9 dB` ducked. |
| **3** | `magnates_parallax_cutout` | **MagnatesMedia 2.5D Parallax Cutout** | *3-Plane 2.5D Depth of Field* (`FG blur 4.5px`, `Midground guided-filter alpha matte cutout`, `BG atmospheric grid`), *red-string investigative path*, *match cut* objek, & *temporal film grain*. |
| **4** | `ali_abdaal_clean_desk` | **Ali Abdaal Clean Desk & Notion Cards** | Latar terang hangat `#F8FAFC` (`luminance >= 80%`), kartu putih bersih ala Apple/Notion (`scale(U)` `back.out(1.35)` + `accelExit`), *chapter progress pill*, *smoothstep cursor*, & *room tone* akustik bersih. |
| **5** | `hormozi_active_word` | **Alex Hormozi Active-Word Kinetic** | *High-retention punch-in/out*, *active-word box highlight* (`#FACC15` / `#10B981` / `#EF4444`) yang menyala presisi per kata `VO_*.json`, *speed ramp* B-Roll pada kata kunci, & *1:1 UI Pop* `-16 dBFS`. |
| **6** | `vox_highlighter_evidence` | **Vox / Raymond Chin Highlighter Evidence** | *2.5D tilted document evidence plate*, area luar diredupkan (*rack-focus DoF*), sapuan stabilo kuning/teal beranimasi (`scaleX(0 -> 1)`), *match cut* ke *Dual Contrast Split-Cards*, & *halftone grain*. |
| **7** | `paper_rip_halftone` | **Paper-Rip & Halftone Collage Cutout** | Estetika kolase kertas bertekstur *uncoated paper tooth* + *film grain*, *halftone dot pattern*, *cream keyline* `#FAF6EE`, dan animasi masuk *stop-motion* `10–12 fps` (`boil ±1.5px`) untuk metafora visual. |
| **8** | `sogtm_executive_cleanth` | **SOGTM Executive CleanTH + CapCut Pill** | Standar Emas Korporat SOGTM: `CleanTH` (`1.000x` lip-sync, `0` teks di wajah presenter) + *B-Roll Animasi Metafora* + **Burn-In Subtitle CapCut `#057A7C` `55%` Opacity (`Poppins SemiBold`)** + `-14.0 LUFS`. |

---

## 3. Checklist QC Wajib Sebelum Menyerahkan Hasil Editan (`mve_forensics.py`)
- [ ] Folder sumber pengguna tetap **100% utuh dan tidak tersentuh** (`Read-Only Verified`).
- [ ] Wajah presenter pada bagian Talking Head berjalan pada kecepatan **`1.000x`** tanpa *skew* atau teks yang menutupi mata/mulut, sementara B-Roll menerapkan **Speed Ramp** & **Match Cut**.
- [ ] Seluruh elemen teks/kartu memiliki **Entrance (`expo.out`) & Explicit Exit (`accelExit` `240 ms` sebelum cut)** serta **Motion Blur** searah gerak.
- [ ] Pemisahan subjek memakai **Guided-Filter Alpha Matte (`flicker <= 0.12%`)** + **`32%` Edge Light-Wrap**, dan warna melewati **Filmic S-Curve Tone Curve + Split-Toning + Grain + Bloom**.
- [ ] Audio 3-Bus lulus pengukuran `ebur128` (**`-14.0 LUFS`**, *True Peak* `<= -1.0 dBTP`), **J-Cut / L-Cut** mulus (`0` *hot-cut*), **Music Bed** ter-*ducking* `-9 dB`, **Room Tone / Ambience** `-28 dBFS` (`0%` *dead air*), puncak SFX *Pop-Up* ter-*ducking* di **`-18 s.d. -15 dBFS`**, dan **`0` SFX pada gerakan kamera zoom**.
