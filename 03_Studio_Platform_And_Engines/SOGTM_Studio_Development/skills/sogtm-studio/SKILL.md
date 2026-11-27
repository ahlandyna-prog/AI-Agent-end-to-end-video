---
name: sogtm-studio
description: Make, review and manage learning videos as code with SOGTM Studio Development (WebCodecs Metal GPU engine + minimalist L&D Division Studio at :4173). Supports L&D Curriculum Cards (TC/Level/KB/LU/LO/Status), Executive Q1-Q4 Portfolio & CSV report, Safe 10% LMS guides, QC L&D + Handover spec, tagged frame-box revisions, and -14.0 LUFS export.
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
5. **Multi-Scene Timeline, Multi-Layer Audio Stems (Mute/Solo), & Live Caption `CC` Toggle (`[C]`) Across All Projects**:
   - Auto-extracts individual scenes (`B01..Bxx`, `TH01..Bxx`) from `timeline_*_manifest.json`, `tahap1_timeline_manifest.json`, `scenes_vo_data.json`, or `Storyboard_Master_Sheet*.html` using a shared single-decoder sub-clip pool (`clipFrom` / `clipDur`).
   - Detects separate `Voice Over (Narator)` stems (`vo_master_unbroken.wav` / `vo/vo.wav`) alongside `Musik, SFX & Master (-14 LUFS)` with per-track Mute/Unmute buttons and zero VO doubling.
   - Renders live **CapCut SOGTM (`#057A7C 55%`, `Poppins SemiBold`)** captions on canvas + a `CC` subtitle strip on the timeline, toggled live via **`CC` (`[C]`)**, plus optional **`Burn-In Caption (CC)`** during MP4 export.

## Page Contract & Runtime Modules (`/__sogtm/*`)

Every scene page in `scenes/` exposes `<canvas id="c">`, `window.TOTAL`, `window.ready`, `window.renderAt(t)`, and optional `window.EVENTS`. Built-in modules: `/__sogtm/motion.js`, `/__sogtm/footage.js`, `/__sogtm/cuts.js`, `/__sogtm/transitions.js` (with `/__motlab/*` compatibility alias).
