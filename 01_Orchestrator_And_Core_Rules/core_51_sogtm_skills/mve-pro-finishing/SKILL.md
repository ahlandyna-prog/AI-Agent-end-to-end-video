---
name: mve-pro-finishing
description: "Standar finishing profesional hasil sintesis 17 skill Studio SOGTM untuk master-video-editor, mve-pin01..08."
---

# MVE Pro Finishing — Sintesis 17 Skill untuk Menutup 10 Celah Craft Video Editor (`mve-pro-finishing`)

Skill ini adalah **Standar Penyelesaian Profesional (*Pro Finishing Bible*)** yang wajib dibaca dan dieksekusi oleh `master-video-editor`, `mve-pin01-arch-blueprint-split` s.d. `mve-pin08-gridbox-icon-cutout`, dan `viral-video-editor` di bawah koordinasi `sogtm-orchestrator-learning-video`.

Seluruh rumus, kurva, dan parameter di bawah ini disintesis langsung dari **17 skill spesialis** di `.agents/skills/`:
1. `sogtm-orchestrator-learning-video`
2. `ad-creative-video`
3. `bang-motion`
4. `lemo-opuscar`
5. `motionmaxxing`
6. `talking-head`
7. `talking-head-b-roll`
8. `onetake`
9. `gsap-web`
10. `video-collage-explainer`
11. `whiteboard-animation`
12. `product-demo-video`
13. `collage-broll`
14. `beat-sync-editing`
15. `anidoodle`
16: `tesseract-motion`
17. `hpl-video-tcuc`

---

## 1. Peta Sintesis 17 Skill ke 10 Pilar Craft (`Zero-Gap Matrix`)

| No | Pilar Craft (Sebelumnya Kosong/Minim) | Sumber Skill yang Diserap | Spesifikasi Teknis & Rumus Kuantitatif di `mve_pro.py` & `mve_real_edit.py` |
| :--- | :--- | :--- | :--- |
| **01** | **Musik / Bed (`music / musik / bgm`)** | `anidoodle`, `beat-sync-editing`, `motionmaxxing`, `tesseract-motion`, `onetake`, `hpl-video-tcuc` | • **BPM Phrase Grid**: `frames_per_beat = (60 / BPM) * fps`, pembulatan kumulatif `round(i * (60 / bpm) * fps)` bebas *drift* (`90/100/120/128 BPM`).<br>• **Multi-Voice Composed Bed (`anidoodle` & `onetake`)**: Pad hangat + *plucked harmonic motif* (`>= F4` agar bebas lumpur frekuensi rendah `100–300 Hz`) + *sub-bass pulse* pada *downbeat*.<br>• **Dynamic Envelope (`motionmaxxing` & `tesseract-motion`)**: Ducking `-9 dB` selama VO berbicara (`80 ms` *attack* sebelum onset kata, `300 ms` *release* setelah kalimat selesai), *presence carve* `-2.0 dB @ 1.8 kHz`, dan *silence drop* `80–200 ms` (`-12 dB`) tepat sebelum *hero reveal / turn*. |
| **02** | **Room Tone / Ambience (`room tone / ambience`)** | `onetake`, `tesseract-motion`, `talking-head`, `talking-head-b-roll`, `sogtm-orchestrator-learning-video`, `hpl-video-tcuc` | • **Continuous Studio Room Tone**: Lapisan *warm filtered brown/pink room tone* kontinu pada `-28 s.d. -24 dBFS` (`18–24 dB` di bawah dialog VO) sepanjang `100%` durasi video (`0%` frame *digital dead-air* `< -70 dB`).<br>• **Shared Acoustic Space (`onetake`)**: Satu karakter ruang impuls pendek (`T60 = 0.35–1.1s`, `12 ms` *pre-delay*) + jeda napas alami (`+0.4s` kalimat / `+1.0s` paragraf dari `hpl-video-tcuc`). |
| **03** | **Motion Blur (`motion blur / shutter blur / directional smear`)** | `motionmaxxing`, `bang-motion`, `onetake`, `anidoodle`, `beat-sync-editing`, `tesseract-motion` | • **Directional Velocity Motion Blur (`R4.2` & `bang-motion` §2)**: Kernel blur searah vektor kecepatan instan `(vx, vy)` dengan panjang `blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)` (`15–35 px` untuk kartu/panel, `8–30 px` untuk kata masuk/keluar, `65–120 px` untuk `whip` transisi).<br>• **180° Shutter Sub-Frame Integration (`R4.8` & `onetake`)**: Integrasi sub-frame pada gerakan `> 80 px/frame`, dan peluruhan wajib ke `0 px` dalam `3–4 frame` saat mendarat agar teks 100% tajam saat dibaca. |
| **04** | **J-Cut / L-Cut (`J-cut / L-cut`)** | `beat-sync-editing`, `talking-head`, `talking-head-b-roll`, `motionmaxxing`, `hpl-video-tcuc` | • **J-Cut (Audio/Wipe Leads Picture)**: Transisi *whoosh*, *breath*, atau visual struktur baru mendahului potongan gambar sebesar **`4–12 frame` (`0.13–0.40s`, default `6 frame = 200 ms @ 30fps` sesuai `VISUAL_LEAD_FRAMES`)**.<br>• **L-Cut (Audio Trails Picture)**: Kalimat VO dan *room tone* mengalir mulus melintasi pergantian visual A-Roll $\rightarrow$ B-Roll selama **`6–18 frame` (`0.20–0.60s`)** di atas **1 Continuous Unbroken PCM Buffer** (`0 hot-cut`, titik potong di lembah hening `<= -50 dB` RMS + `80 ms` *cosine crossfade*). |
| **05** | **Match Cut & Continuity Carry (`match cut / carry`)** | `beat-sync-editing`, `onetake`, `motionmaxxing`, `anidoodle`, `product-demo-video`, `bang-motion` | • **Paired Boundary Handoff (`motionmaxxing R1.1` & `anidoodle checkRelay`)**: Rancang `6 frame terakhir Beat A` dan `6 frame pertama Beat B` sebagai satu pasangan dengan objek/geometri pembawa (*carried object*: lingkaran jam $\rightarrow$ koin/lampu sorot, garis Bézier $\rightarrow$ bingkai kartu, kotak *blueprint* $\rightarrow$ foto nyata) pada posisi layar yang sama (toleransi `<= 2%` lebar layar) dan vektor arah yang menyambung (`Carry Score >= 0.50`, target `>= 0.75`).<br>• **Real Moving Footage Handles**: Saat transisi `whip` / `zoomthru` / `dissolve`, klip A tetap bergerak hidup menggunakan *tail handle frames* asli (dilarang membekukan frame terakhir `prev_last`). |
| **06** | **Speed Ramp (`speed ramp / time-remap`)** | `beat-sync-editing`, `motionmaxxing`, `anidoodle`, `ad-creative-video`, `product-demo-video`, `sogtm-orchestrator-learning-video` | • **Pemisahan Mutlak A-Roll vs B-Roll**: Wajah presenter A-Roll wajib terkunci pada **`1.000x` murni** (menjaga kealamian lip-sync sesuai `AGENTS.md` Rule #8).<br>• **B-Roll Time-Remap Curve (`beat-sync-editing`)**: Pada klip B-Roll non-presenter & *cutaway* objek, terapkan kurva *speed ramp* berbasis *cubic-Bézier*: **`100%` *run-up* $\rightarrow$ `145%` akselerasi masuk $\rightarrow$ `30%` *slow-motion* tepat saat kata kunci / *downbeat impact* $\rightarrow$ `100%` *release*** dengan *frame blending* halus. |
| **07** | **Light-Wrap, Alpha Matting & 3-Plane Depth (`light-wrap / alpha matte / guided filter`)** | `tesseract-motion`, `talking-head-b-roll`, `video-collage-explainer`, `collage-broll`, `motionmaxxing`, `lemo-opuscar` | • **Stabilized Person Matte**: `640×360` *mask-propagated GrabCut* dari deteksi wajah+bahu, diperhalus dengan **Edge-Preserving Guided Filter (`r = 7, eps = 1e-3`)** pada luma `1920×1080`, dan distabilkan antar-frame dengan **EMA (`α = 0.78`)** sehingga *matte flicker* `< 0.12%`.<br>• **Edge Light-Wrap (`32%`) & 3-Plane DoF**: Pantulkan `32%` cahaya latar (`sigma = 18 px`) membungkus tepi bahu/rambut subjek, disertai *Cream Keyline* `#FAF6EE` untuk cutout kolase (`collage-broll`) dan *Rack-Focus DoF* (`0.7 -> 5.5 -> 11 px` dari `motionmaxxing R4.5`). |
| **08** | **Filmic / Tone Curve (`S-curve / filmic / tone curve`)** | `motionmaxxing`, `lemo-opuscar`, `bang-motion`, `onetake`, `ad-creative-video` | • **ACES-Inspired Filmic S-Curve**: Kurva sigmoidal dengan *toe roll-off* pada bayangan dan *shoulder protection* pada *highlight* (`55%` blend kurva filmic + kontras perseptual), dipadukan **Shadow/Highlight Split-Toning** spesifik per Pin dan kantong kontras teks (`luminance <= 25%` di bawah teks terang atau `>= 80%` di bawah teks gelap sesuai `bang-motion` §1b). |
| **09** | **Easing & Exit Animation (`ease / easing / exit / keluar`)** | `motionmaxxing`, `gsap-web`, `onetake`, `bang-motion`, `whiteboard-animation`, `product-demo-video`, `video-collage-explainer` | • **Hukum Asimetri Masuk vs Keluar (`motionmaxxing R1.4–R1.5`)**: Elemen mendarat dengan deselerasi (`softLand` / `cubic-bezier(0.16, 1, 0.3, 1)` / `power3.out` selama `10–12 frame = 0.33–0.40s`, `60–72%` jarak ditempuh di `4 frame` pertama, *stagger* kata `2–3 frame` / `55 ms`, *overshoot* `popOver <= 8%` pada `t = 0.72`).<br>• **Kewajiban Exit Animation**: Setiap teks, kartu, dan lencana **WAJIB** keluar `7–13 frame` (`0.24–0.43s`) sebelum batas *cut* menggunakan akselerasi `accelExit` (`cubic-bezier(0.7, 0, 0.84, 0)` / `power2.in`) atau sapuan *clip-edge mask* `5 frame` (`T8`). Dilarang membiarkan teks membeku sampai terpotong *hard cut*. |
| **10** | **Grain & Bloom / Halation (`grain / bloom / halation`)** | `motionmaxxing`, `bang-motion`, `video-collage-explainer`, `collage-broll`, `lemo-opuscar`, `anidoodle` | • **Luma-Weighted Temporal Film Grain**: Butiran organik ber-seed per frame (`σ = 0.008–0.019`) yang dibobotkan ke *midtones* (`4 * Y * (1 - Y)`) untuk menghilangkan *gradient banding* H.264 tanpa mengotori warna hitam/putih murni.<br>• **High-Threshold Highlight Bloom / Halation**: Hanya piksel sumber cahaya terang (`threshold >= 0.78`, `L > 200`) yang diberi *warm/neon halation glow* (`sigma = 18 px`, `gain = 0.14–0.22`) sehingga huruf judul tetap tajam (`bang-motion` §6). |

---

## 2. Sepuluh Aturan Eksekusi Pro Gate (`mve_pro.py` & `mve_forensics.py`)

1. **Asymmetric Easing & Explicit Exit (`enter_ease_out` + `exit_ease_in`)**:
   - Masuk: `10–12 frame` (`330–400 ms`) dengan `expo.out` / `cubic-bezier(0.16, 1, 0.3, 1)` + *directional motion blur* + *word stagger* `55 ms`.
   - Keluar: `7–10 frame` (`240–330 ms`) sebelum *cut* dengan `expo.in` / `cubic-bezier(0.7, 0, 0.84, 0)` atau *glyph clip-wipe* `5 frame`.
2. **Zero Visual Dead-Air (`static_pct <= 25%`, `max_static_run <= 1.2s`)**:
   - Selama fase baca (*hold*), pertahankan gerakan hidup mikro: *camera dolly/push* `5–8%`, garis kurva Bézier yang terus mengalir (`whiteboard-animation` `getPointAtLength`), kisi koordinat yang bergeser lambat (`1.5 px/f`), kursor interaktif (`product-demo-video` `smoothstep` + *click ripple*), atau getaran kolase tangan `±1.5 px @ 7.5 fps` (`video-collage-explainer` `boil`).
3. **B-Roll Speed Ramp & 100% Semantic Relevance**:
   - Presenter A-Roll terkunci pada `1.000x`.
   - Klip B-Roll stok nyata menerapkan kurva *speed ramp* (`1.40x` $\rightarrow$ `0.35x` tepat pada kata kunci VO $\rightarrow$ `1.00x`) dan pemotongan bebas *HUD/teks* bawaan (`STOCK_CROP`).
4. **Match Cut, Continuity Carry, & Moving Transition Handles**:
   - Setiap perpindahan babak membawa 1 jangkar bentuk/posisi yang sama (*match cut*) dan mendekode *handle frames* ekstra sehingga klip lama tetap bergerak hidup selama transisi `whip`, `zoomthru`, atau `dissolve`.
5. **Filmic Tone Curve, Split-Toning, Grain & Selective Bloom**:
   - Seluruh frame melewati `mve_pro.finish()` yang menerapkan kurva S-curve filmic, *split-tone* bayangan/sorotan, *selective highlight bloom/halation*, *vignette* lembut, dan *temporal film grain*.
6. **Guided-Filter Alpha Matte & 32% Edge Light-Wrap**:
   - Adegan *depth typography* di belakang kepala presenter (`pin05`, `pin07`) wajib memakai `PersonMatte` (*GrabCut* + *Guided Filter* + *EMA*) dengan `32%` *light-wrap*, *Depth of Field* `1.6–4.8 px`, dan kata kunci yang mengapit kepala di kiri-kanan agar 100% terbaca.
7. **J-Cut / L-Cut & 3-Bus Broadcast Audio (`-14.0 LUFS`)**:
   - Bus 1: Dialog VO (`1:1` *unbroken PCM*, L-cut menyeberangi *cutaway*) + *Studio Room Tone* (`-28 dBFS`).
   - Bus 2: Fungsional SFX (*Bubble-Marimba UI Pop* `1:1`, *Directional Whoosh* memimpin `0.10s` sebagai J-cut, *Sub-Hit* maksimal 2x setelah jeda hening, `0` SFX pada kamera zoom) dengan *Vocal-Pocket Carve* `-2.5 dB @ 640 Hz` dan *sidechain ducking* `4.5 dB` (puncak ter-ducking `-18 s.d. -15 dBFS`).
   - Bus 3: *Composed Music Bed* ter-sinkron BPM dengan *speech ducking* `-9 dB` (`80 ms` masuk / `300 ms` keluar) dan *mastering* Two-Pass `loudnorm=I=-14:TP=-1.0:LRA=11`.

---

## 3. Ambang Kuantitatif Wajib Lolos (`mve_forensics.py`)

| Metrik Audit Forensik | Ambang Kelulusan Wajib |
| :--- | :--- |
| **Skill Coverage (10 Topik Craft di Teks Skill)** | `> 0` penyebutan spesifik untuk **ke-10 topik** (`0` celah kosong) |
| **Static Run Terpanjang (`static_run_max_s`)** | `<= 1.2s` di seluruh 8 style (termasuk `pin04_swiss_kinetic_invert`) |
| **Persentase Frame Statis (`static_pct`)** | `<= 35%` (target `< 20%`) |
| **Matte Flicker Temporal (`pin05` Depth Mask)** | Rata-rata `<= 0.12%` piksel berubah/frame |
| **Dead-Air Audio (`< -70 dBFS`)** | `0.0%` (tertutup *room tone* & *music bed*) |
| **Energi Pita Rendah `< 200 Hz` (`low_band_pct`)** | `20% – 65%` (bukti *music bed* & *sub-bass* hadir tanpa lumpur berlebih) |
| **Integrated Loudness / True Peak / Ducked SFX Peak** | `-14.0 ± 0.3 LUFS` / `<= -1.0 dBTP` / `-18.0 s.d. -15.0 dBFS` |
