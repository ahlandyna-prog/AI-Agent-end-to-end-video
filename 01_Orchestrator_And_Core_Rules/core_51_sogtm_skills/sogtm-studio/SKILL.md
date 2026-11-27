---
name: sogtm-studio
description: "Engine WebCodecs Metal GPU & aplikasi L&D Studio (:4173) untuk membuat, mereview, QC, dan ekspor learning video -14 LUFS."
---

# SOGTM Studio Development (`sogtm-studio`)

Build, review, approve, and export programmatic learning videos in **SOGTM Studio Development (`http://127.0.0.1:4173`)** — the unified, minimalist flagship application for **Divisi Learning Development (SoGTM)**, serving Team Creators (Instructional Designers & Animators), Operational Managers, and Senior Managers in one clean interface.

## Engine & CLI (`sogtm-studio`)

`sogtm-studio` is installed on PATH (`~/.local/bin/sogtm-studio`). Run `sogtm-studio --help` once at the start to inspect commands and the engine path (`SOGTM_Studio_Development/`).

Key commands:
- `sogtm-studio init <folder> [--tc TC-002 --level L3 --kb KB1 --lu LU1 --quarter Q4 --lo "Tujuan pembelajaran"]` — scaffold a new Learning Development unit project outside the engine repo.
- `sogtm-studio edit [folder]` — open any Canvas project OR existing Master MP4 Learning Unit folder (`TC002_*`, `TC271_*`, `CRM_*`) in `http://127.0.0.1:4173/p/<slug>/`.
- `sogtm-studio stills <scene.html> <outDir> 0.5 1.5 ...` — render exact PNG/JPG stills for visual QC.
- `sogtm-studio events <scene.html> <events.json>` — dump `window.EVENTS` cues for `mix.py` sound design.
- `sogtm-studio render <folder> [out.mp4] [--scale 1]` — hardware-accelerated Apple Metal WebCodecs MP4 render with `-14.0 LUFS` LMS broadcast normalization.
- `sogtm-studio doctor` / `sogtm-studio restart` / `sogtm-studio stop`.

> **Rule**: Never store user projects inside `SOGTM_Studio_Development/`.

## Learning Development Division Features (`:4173`)

1. **Portofolio L&D (`[P]` — Executive & Manager Dashboard Inside the Same Minimalist App)**:
   - Auto-discovers **all** Learning Units across the workspace — both Native Canvas Scene projects (`project.json`) and Rendered Master MP4 folders (`TC002_*`, `TC271_*`, `CRM_*`) without modifying active source folders.
   - Displays 4 live KPI cards (`Total Unit LU`, `Capaian Quarter Q1–Q4` with editable LU target, `Approved LMS`, `Review & Revisi`), filters by Quarter / Competency (`TC`) / Status, 1-click inline Manager approval (`Draft` / `In Review` / `Revisi` / `Approved LMS`), and **1-Click `Unduh Laporan (.csv)`** (`/portfolio.csv`) for leadership reporting.
2. **Kartu Unit Pembelajaran L&D (`Header Pill`)**:
   - Stores `TC`, `Level`, `KB`, `LU`, `Quarter`, `Status L&D`, `PIC`, and `Learning Objective (LO)` in `~/.sogtm-studio/ld-portfolio.json` (and `project.json` for Canvas projects), with a live status dot in the top bar.
3. **Kesiapan Standar L&D (`Safe 10% [G]` + `QC L&D [Q]`)**:
   - `Safe 10% [G]`: Non-destructive `10%` LMS safe boundary + `CAPCUT / LMS SUBTITLE (#057A7C 55%)` zone.
   - `QC L&D [Q]`: Checks even LMS resolution, microlearning duration (`<= 6 min`), actual VO narration word rate (`kata/menit` from `VO_*.json` or `@130 kpm` budget), sample peak `dBFS`, `TC & LO` completeness, open SME notes, plus **1-Click `Buat Storyboard Sheet (.jpg)`** and **1-Click `Paket Handover LMS (.md)`**.
4. **Tagged Frame-Box Revisions (`Visual` | `Materi` | `Audio VO` | `Timing`) + `Kirim ke Agent ↗`**:
   - Reviewers draw a box/point on any frame, pick a category chip, and click **`Kirim ke Agent ↗`** to generate `<project>/REVISI_SOGTM.md` and copy the `/sogtm-orchestrator-learning-video` execution command.

## Page Contract & Runtime Modules (`/__sogtm/*`)

Every scene page in `scenes/` exposes `<canvas id="c">`, `window.TOTAL`, `window.ready`, `window.renderAt(t)`, and optional `window.EVENTS`. Built-in modules: `/__sogtm/motion.js`, `/__sogtm/footage.js`, `/__sogtm/cuts.js`, `/__sogtm/transitions.js`, `/__sogtm/kinetic-text.js` (`v3.3.0-telkom-corpu-silk-woven-sfx` — 24 MotionClone `60 fps` contextual kinetic-text presets `KT01`–`KT12` & `T63_01`–`T63_12`, also scaffolded into `scenes/sogtm_kinetic_text.js` on `sogtm-studio init`), and `/__sogtm/three.module.min.js` (with `/__motlab/*` compatibility alias).
