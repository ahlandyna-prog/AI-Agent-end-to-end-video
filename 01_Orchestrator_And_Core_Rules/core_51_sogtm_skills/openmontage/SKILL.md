---
name: openmontage
description: "Arsitektur orkestrasi produksi video multi-pipeline OpenMontage yang telah diadaptasi ke Studio SOGTM."
---

# OpenMontage — Adapted Multi-Pipeline & Reference Analyst Skill (SOGTM Edition)

Skill ini mengintegrasikan kecerdasan berlapis **OpenMontage** ke dalam ekosistem [`sogtm-orchestrator-learning-video`](../sogtm-orchestrator-learning-video/SKILL.md) dan skuad subagent paralel Studio SOGTM.

## Kapan Menggunakan Skill Ini

1. **Bedah Video Referensi Pengguna (*5-Aspect Reference Video Analyst*)**:
   - Saat pengguna memberikan URL atau file video contoh (*"buatkan video dengan alur/gaya seperti ini"*), baca `references/skills/meta/video-reference-analyst.md` untuk membedah per-shot menjadi **5 Aspek Baku (CMU/Harvard CHAI)**:
     - `Subject` (jenis, jumlah, atribut, transisi antar-shot)
     - `Subject Motion` (urutan aksi temporal, gestur vs lokomosi)
     - `Scene` (pisahkan `Overlays` teks/HUD dari `Setting`, POV, dinamika ruang)
     - `Spatial Framing` (ECU/CU/MS/WS, kedalaman `Foreground–Midground–Background`)
     - `Camera` (kecepatan `1.000x`, lensa, DoF, gerakan linear `dolly/truck/pan`)
2. **Koordinasi Subagent Pra-Produksi s.d. Pasca-Produksi (*Stage Directors*)**:
   - Gunakan panduan direktur per-tahap di `references/skills/pipelines/{explainer,talking-head,screen-demo,animation,character-animation,cinematic,documentary-montage,hybrid}/` sebagai instruksi spesialis bagi masing-masing subagent (`research-director`, `script-director`, `scene-director`, `asset-director`, `edit-director`, `compose-director`, `executive-producer`).
3. **Kamus Sinematografi AI Video & Prompting Terstruktur (`Veo 3.1` / `Omni`)**:
   - Baca `references/skills/creative/video-gen-prompting.md` dan `references/skills/creative/prompting/veo-prompting.md` saat menyusun prompt adegan B-Roll sinematik atau Format 7 (`produksi-3d-google-flow`).
4. **Mode *Atelier* (Bespoke) vs *Templated* & Engine `Ink Theater / Ink Puppet`**:
   - Baca `references/skills/meta/taste-direction.md` dan `references/skills/meta/bespoke-composition.md` untuk mencegah keseragaman visual generik.
   - Gunakan `ink-theater/` (`ink-theater.js`, `ink-puppet.js`, `mocap/catalog.json` dengan 12 gerak CMU mocap murni fungsi waktu) saat pengguna menginginkan ilustrasi tinta/karakter sketsa yang berakting fisik mengoperasikan mesin metafora secara deterministik.

## Peta Direktori Referensi di Skill Ini

- `references/AGENT_GUIDE.md` & `references/PROJECT_CONTEXT.md` — Kontrak state-machine & artefak kanonik.
- `references/skills/INDEX.md` — Indeks lengkap seluruh skill kreatif, core, meta, dan stage director.
- `references/skills/meta/` — `video-reference-analyst.md`, `taste-direction.md`, `bespoke-composition.md`, `reviewer.md`, `checkpoint-protocol.md`.
- `references/skills/creative/` — `video-gen-prompting.md`, `storytelling.md`, `broll-planning.md`, `sound-design.md`, `color-grading.md`, `video-stitching.md`.
- `references/skills/pipelines/` — Panduan Stage Director lengkap untuk 12 jenis pipeline produksi video.
- `references/pipeline_defs/` & `references/styles/` — Manifest YAML tahapan & *style playbooks*.
- `ink-theater/` — Runtime deterministik `ink-theater.js`, `ink-puppet.js`, dan konverter BVH mocap `mocap/`.


---

## Adaptasi Wajib Standar Emas Studio SOGTM (`sogtm-orchestrator-learning-video`)

Saat skill ini digunakan di dalam produksi **Video Pembelajaran Studio SOGTM** (baik oleh Koordinator Utama maupun Subagent Paralel), aturan berikut **WAJIB mengunci dan meng-override** kebiasaan default bawaan:

1. **Isolasi Sesi Multi-Agent (`Zero Cross-Session Mixing`)**:
   - Setiap subagent wajib bekerja hanya di dalam folder proyek dan namespace sesi miliknya (`SESSION_ID = <conversation_id>__<project_slug>`). **DILARANG KERAS** membaca-tulis, menimpa, atau menyentuh folder proyek yang sedang dikerjakan sesi agent lain.
2. **Sinkronisasi VO Presisi Kata `1:1` (`15.0s` Real-Time Slot — `0% Time-Stretching`)**:
   - Seluruh animasi wajib dikendalikan sebagai fungsi deterministik waktu `engineT = blk.slotIdx * 15.0 + (f / FPS)` atau *paused timeline* `tl.time(engineT)` yang terkunci pada transkrip kata `VO_*.json` (`0 hot-cut`, titik potong di lembah hening alami `<= -50 dB` RMS). Dilarang memakai `repeat: -1`, `Math.random()` tanpa seed, atau timer jam dinding bebas.
3. **Kamera Sinematik Stabil `camNull` (`0%` Goyangan Sinusoidal / Shake)**:
   - Gunakan maksimal `2–3` keyframe per *scene* dengan interpolasi spasial **Linear (`lerp`)** dan temporal **Easy-Ease (`easeInOutCubic` / `power2.inOut`)**, serta kunci koordinat vertikal `cy` saat kamera bergeser mendatar (*truck*). **Matikan total** `Math.sin(t)`, *two-sine handheld float*, `OM.shake`, maupun *beat-pump* kamera.
4. **Zero-Skew Uniform Scale (`scale(U)`) & Proteksi `data-self-tf="1"`**:
   - Gunakan skala seragam `scale(U)` dari titik pusat elemen (`svgOrigin` / pusat bbox) dipadu translasi halus. Dilarang memakai *non-uniform diagonal scale* atau *skew*. Beri atribut `data-self-tf="1"` pada ikon beranimasi mandiri.
5. **Tipografi `Poppins` Tracking Positif, Latar Teks Solid (`stroke: none`), & Ruang Aman Subtitle CapCut**:
   - Gunakan font **`Poppins`** (`400` Regular, `600` SemiBold, `400/600` Italic) dengan `letter-spacing` positif (`0.034em–0.048em`), kotak teks latar solid tanpa garis tepi (`stroke: none`), karakter *flat 2D* bersih `0% stroke`, default **`CleanTH.mp4`**, dan kosongkan area bawah `y = 850..1080` untuk **Burn-In Subtitle CapCut `#057A7C` `55%`**.
6. **Disiplin Audio Broadcast `-14.0 LUFS` & Larangan Total SFX Kamera Zoom**:
   - **DILARANG memberi SFX pada gerakan kamera *zoom-in*, *zoom-out*, atau *portal zoom*** (100% hening). Pasang `1:1` *Bubble-Marimba UI Pop* (`-18 s.d. -15 dB FS` ter-*ducking* `4–5.5 dB` + *Vocal-Pocket EQ Carve* `-2.5 dB @ 640 Hz`) pada aset *pop-up*, *mechanical keyboard* pada *typewriter*, dan mastering Two-Pass `loudnorm=I=-14:TP=-1.0:LRA=11`.
7. **Penyerahan Hasil Visual (BUKAN Potongan Kode)**:
   - Seluruh hasil diserahkan sebagai aset visual nyata (`.jpg` / `.mp4`) di direktori Artifact (`RequestFeedback: true`) dan/atau terpantau di **SOGTM Studio Control Room**, tanpa membanjiri pengguna dengan blok kode mentah maupun promosi eksternal.

