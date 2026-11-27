---
name: sogtm-kinetic-text-pack
description: "Pustaka 24 template tipografi kinetik 60fps MotionClone (KT01-12 & T63_01-12) berpalet Telkom CorpU HSL & Woven SFX."
---

# SOGTM Modern Kinetic Text Pack (`KT01`–`KT12`)

Hasil ekstraksi DNA *frame-by-frame* dari 7 paket referensi animasi teks modern di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/Referensi video/Referensi animation text/` (`11971627`, `58682308`, `62999763`, `63163854`, `65165559`, `65207560`, `65576445`), dikalibrasi khusus agar sesuai **Brand Identity SOGTM / Telkom CorpU**, **Safe Margin 10% (`192..1728 × 108..972`)**, **Zero-Skew**, dan **Anti-Cognitive-Overload**.

Engine terprogram siap pakai (`v3.3.0-telkom-corpu-silk-woven-sfx`) tersedia langsung di:
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/sogtm_kinetic_text.js` serta modul bawaan Studio `/__sogtm/kinetic-text.js` (`window.SOGTMKineticText.draw(ctx, presetId, localT, opts)` & `pickPresetForContext(tag)`)

---

## 1. Prinsip Emas Fisika Tipografi Kinetik Modern (Dari 7 Video Referensi)

1. **Directional Optical Focus Sweep (Bukan Sekadar Fade Opacity)**:
   - Jangan memunculkan teks hanya dengan `opacity: 0 -> 1`. Gunakan jendela fokus optik bertahap dari kiri ke kanan (`filter: blur(14px -> 0px)` + `translateY(10px -> 0px)` + `stagger 90–120ms/kata` atau `28–40ms/huruf`). Saat keluar (*exit*), gunakan *rack-focus defocus* lembut (`blur(0 -> 16px)`).
2. **Satu Fokus Semantik per Beat (`2–6 Kata Maksimal`)**:
   - Maksimal **1 kata kunci atau angka** diberi aksen warna (`#5CE1E6` Cyan / `#057A7C` Teal) atau *Italic Editorial Serif*; kata pendamping wajib netral (`#FDFEFE` di latar gelap atau `#0E1A38` di latar terang).
3. **Spotlight Context Dimming (`100%` Aktif vs `36%` Konteks Sebelumnya)**:
   - Saat membangun rantai kalimat sinkron VO (`Data Mentah -> Analisis Pola -> Solusi Akurat`), redupkan frasa yang sudah diucapkan ke `opacity: 0.36` sambil menggeser tata letak secara mulus agar mata pembelajar langsung terkunci pada kata yang sedang diucapkan narator.
4. **Alternasi Polaritas Latar (*Dark Obsidian* `#090F20` ↔ *Editorial Daylight* `#F3F6FA`)**:
   - Gunakan pergantian polaritas gelap-terang antar-bab atau pada momen penekanan tinggi agar ritme visual tetap segar tanpa perlu transisi berlebihan.
5. **Zero-Skew & Tabular Numerals**:
   - Semua angka metrik/KPI wajib menggunakan perataan angka tetap (`tabular-nums`) dengan deselerasi `easeOutQuart`, dan seluruh teks berhenti pada posisi tajam `blur(0px)` & `scale(1, 1)` bebas distorsi miring (*skew/shear*).

---

## 2. Matriks Pemilihan 12 Preset Berdasarkan Konteks Materi (`KT01`–`KT12`)

| Kode Preset | Nama Teknik Kinetik | Sumber DNA Referensi | Konteks Ideal pada Video Pembelajaran (Kapan Dipakai) |
| :--- | :--- | :--- | :--- |
| **`KT01`** | **Optical Blur-to-Crisp Sweep + Sparkle** | `11971627` (*Signal/Neural*), `63163854`, `65207560` #01 | **Opening Hook, Judul Learning Objective (LO), & Pernyataan Konsep Utama**. Tenang, berwibawa, langsung mengunci fokus di awal bab. |
| **`KT02`** | **Stepped Cascade + Progress Rail (`01-02-03`)** | `65207560` #02 (*Connect / Automate / Move*) | **Urutan Langkah SOP (3–4 Tahap), Alur Proses Bisnis, & Siklus Kerja**. Tangga diagonal + rel nomor kanan membuat urutan prosedur instan dipahami. |
| **`KT03`** | **Spotlight Layout Push + Morphing Chevron** | `62999763` (*project • -> create <*) | **Rantai Sebab-Akibat, Alur Transformasi (`Data -> Analisis -> Solusi`), & Formula Singkat Sync VO 1:1**. |
| **`KT04`** | **Sans-to-Italic-Serif Emphasis Swap** | `65165559` (*Your ideas. Supercharged.*), `65576445` (*Before/After*) | **Kontras Mindset Lama vs Baru (`Asumsi -> Validasi Nyata`), Definisi Istilah Kunci, & Kalimat *Key Takeaway* Penutup**. |
| **`KT05`** | **Rolling Tabular Odometer + Metric Slider** | `65576445` (*12,400*), `65207560` #04 (*2× -> 2+*) | **Data Statistik, Target KPI / SLA (`98.4%`, `2× Efisiensi`), Hasil Survei VoC, & Dampak Bisnis Studi Kasus**. |
| **`KT06`** | **Diagonal Volumetric Light-Slash Wipe** | `65165559` (*Your Works /*), `65576445` (*Shine*) | **Pembuka Bab Baru (*Chapter Divider*), Topik Transformasi Digital / AI / Infrastruktur, & Judul Strategis**. |
| **`KT07`** | **Elastic Tracking Convergence** | `65576445` (*F l e x i b l e -> Flexible*, *Together*) | **Satu Kata Kunci Jangkar (*Single-Word Anchor*: `KOLABORASI`, `INTEGRASI`, `PRESISI`) & Bumper Sub-Topik**. |
| **`KT08`** | **Glass Prompt Bar & Precision Caret (`|`)** | `65207560` #03 (*From prompt to progress*), `11971627` | **Tutorial Sistem/UI, Contoh Prompt AI, Simulasi Pencarian/Tiket CRM, & Kutipan Langsung Pelanggan (VoC)**. |
| **`KT09`** | **Cipher & Elevator Glyph Lock** | `62999763` (*Hbout->About*, *Make* Elevator) | **Pengenalan Singkatan / Akronim Korporat (`SOGTM`, `TCUC`, `CRM`, `SLA`, `OKR`) & Dekode Istilah Teknis**. |
| **`KT10`** | **Collaborative Multiplayer Cursors** | `65207560` #05 (*One team. One flow.* + Named Cursors) | **Materi Kolaborasi Lintas Divisi, Penyelarasan Stakeholder (*Cross-Functional Alignment*), & Mediasi Tim**. |
| **`KT11`** | **Physics Metaphor Micro-Motion (`Bounce`/`Hop`)** | `65576445` (*Bounce*, *Downpour*), `58682308` (*Hop*) | **Analogi Visual 1 Kata (*Visual Pun*: `Bangkit`, `Lonjakan`, `Beban Turun`)** — gunakan hemat maksimal 1× sebagai aksen ekspresif. |
| **`KT12`** | **Clean HUD Mask Rise + Sync Ring** | `65207560` #06 (*Always in sync*), `63163854` (*Adjust*) | **Callout Pendamping *Real Footage*, *Talking Head B-Roll Overlay*, & Indikator Kesiapan/Audit Sistem**. |

---

## 3. Aturan Anti-Slop & Keselamatan Komposisi di Video Learning

1. **Jangan Mencampur Teks Kinetik Penuh dengan Adegan Karakter Sibuk**:
   - Preset *full-stage* (`KT01`–`KT11`) digunakan pada **beat kartu tipografi fokus (*Kinetic Concept Beat* `2.0–4.0s`)**, *Chapter Divider*, atau *Split-Column Layout* yang lapang.
   - Saat adegan menampilkan **karakter 2.5D beraktivitas di meja kerja** atau **wajah presenter Talking Head**, gunakan hanya label kapsul singkat `1–3 kata` di zona aman atau **`KT12` Clean HUD Mask Rise** (`0% overlap` dengan wajah/tangan karakter).
2. **Batas Kecepatan Baca Pembelajar**:
   - Durasi *reveal* masuk `0.38s – 0.85s`, diikuti **waktu tahan baca bersih (*clean hold*) minimal `0.90s – 1.50s`** dalam kondisi `blur(0px)` sebelum berpindah *beat*.
3. ** Sinkronisasi Audio Halus (`-18 dBFS` s.d. `-16 dBFS`)**:
   - Padukan *optical sweep* (`KT01`, `KT06`) dengan *soft air/silk whoosh* tipis, *odometer/caret* (`KT05`, `KT08`, `KT09`) dengan *micro-tick UI* lembut, dan hindari *heavy slam/boom* berulang yang menutupi artikulasi Voice Over.

---

## [2026-11-19] Self-Improvement: 4. Kalibrasi Kuantitatif MotionClone (60fps Silk Kinematics)

Hasil pemindaian **MotionClone (`scan_motion` budget `384` + Farneback Optical Flow + Laplacian Sharpness)** pada 11.183 *frame* dari ke-7 video referensi (`mc_textref_11971627` s.d. `mc_textref_65576445` di `MotionClone/data/`):

1. **Rasio Deselerasi Ekor Panjang (`head_to_tail_velocity_ratio = 6.9x` s.d. `22.39x`)**:
   - Referensi asli **tidak pernah** memakai `easeOutCubic` pendek (`~3.1x`). Sebanyak `70%` durasi kedatangan dihabiskan merayap halus pada `8–12px` terakhir.
   - Wajib gunakan kurva **`easeSilk(t) = 1 - (0.68*(1-t)^5 + 0.32*2^(-12.5*t))`** (`ratio ~14.5x`) berdurasi `0.72s–1.08s` pada **`60 fps`**.
2. **Per-Character Overlapping Stagger (`18–22ms/huruf`) + Peluruhan Blur Kuadratik**:
   - Jangan mem-blur 1 kata penuh sebagai blok kaku. Render per karakter (`drawPerCharOpticalLine`) dengan *stagger* `0.020s` dan `blurPx = 15 * (1 - p)^2.35` agar sisi kiri kata sudah tajam kristal sementara 2–3 huruf ekor kanan masih meleleh lembut seperti lensa bokeh (`sharpness_unblur_gain` terukur `3.04x` s.d. `395x`).
3. **Nol Patahan Diskret (*Zero Boolean Snap & Zero Layout Teleportation*)**:
   - **Layout Push (`KT03`)**: Interpolasikan lebar total kontainer secara kontinu dengan `easeQuintInOut` (`C2-continuous`), dilarang mengubah jumlah elemen secara diskret yang membuat posisi `x` melompat dalam 1 *frame*.
   - **Sans -> Italic Serif (`KT04`)**: Gunakan *dual-layer optical cross-morph* selama `0.48s` (`29 frame @ 60fps` — Sans naik `-14px` sambil mem-blur keluar, *Italic Serif* naik dari `+14px -> 0` sambil menajam).
   - **Odometer KPI (`KT05`) & Elevator Lock (`KT09`)**: Gunakan roda angka/huruf gulir vertikal sejati di dalam *feathered gradient alpha-mask* (`destination-in`) dengan *vertical motion blur* proporsional kecepatan.
   - **Prompt Caret (`KT08`)**: Gunakan indeks pecahan kontinu sehingga kursor `|` meluncur sub-piksel tanpa lompatan patah per huruf.
   - **Bounce (`KT11`)**: Gunakan pegas harmonik teredam analitik kontinu (`springAnalytical(t, zeta=0.56, omega=13.5)`) dengan *squash-stretch* kekekalan luas (`sx * sy = 1`), bebas patahan turunan *piecewise*.

---

## [2026-11-20] Self-Improvement: 5. Suite 12 Template Minimalis Editorial 63163854 (T63_01-T63_12), 100% Palet Brand Identity Telkom CorpU, & 5 Hukum Anti-Glitch / Zero Caret Overlap (`v3.3.0`)

Selain seri `KT01`–`KT12`, tersedia penuh **12 Template Tipografi Minimalis Editorial `T63_01`–`T63_12`** hasil rekonstruksi penuh **MotionClone (`mc_textref_63163854`, `4K 60fps`)** dari referensi `63163854.mp4` (dokumentasi lengkap di `.agents/skills/sogtm-orchestrator-learning-video/references/kinetic-text-templates-63163854.md` & engine `kits/sogtm-brand/sogtm_kinetic_text.js` / `/__sogtm/kinetic-text.js` `v3.3.0-telkom-corpu-silk-woven-sfx`):
- **Aturan Mutlak Palet & Gradien HSL Telkom CorpU (`Hue 178°–232°`)**: Seluruh latar, tinta, aksen, kursor tim (`KT10`), dan gradien multi-warna wajib berasal dari **Brand Identity Telkom CorpU** (`#081126`, `#15254E` Primary Navy, `#1F2855` NavyMid, `#6E8198` Silver-Slate, `#035457` Deep Teal, `#057A7C` Primary Teal, `#2796A3` Bright Teal, `#2EB3C0` Luminous Teal, `#5CE1E6` Electric Cyan, `#DCE6F2` Cool Slate, `#EBF3F5 -> #F3F8FA -> #E5EEF6` Mist Daylight Bumper). Permainan gradien dan *Hue/Saturation/Lightness* wajib tetap di keluarga warna tersebut (`modulateBrandHSL` / `sampleBrandGradient`) — **dilarang keras** memakai warna luar brand seperti ungu `#4F46E5`, lavender `#8B80F9`, hijau lumut `#E3ECD7`, atau hijau neon `#32E89F`.
- **5 Hukum Anti-Glitch Lighting, Zero Caret Overlap & Zero Exit Pop (`v3.3.0`)**: (1) **Dilarang keras** memakai `ctx.createRadialGradient` non-konsentris (`x0 != x1` / `y0 != y1`) pemicu kilatan kerucut cahaya GPU Skia `TwoPointConicalGradient`; gunakan gradien linear `#EBF3F5 -> #F3F8FA -> #E5EEF6` (`spatialStd ≈ 3.1`) pada `T63_01`–`T63_12` dan radial 100% konsentris `(cx, cy, 0, cx, cy, R)` pada `KT01`–`KT12`. (2) Gunakan **`ctx.globalAlpha *= alpha`** (dilarang `=`). (3) Gunakan **1 kursor pemimpin tunggal (`|`) + `8–9px` air-gap feathered mask** pada `T63_12` & `KT08` (`0.0px` tabrakan kursor-huruf) serta jarak drum vertikal lega (`192px` `KT05`, `152px` `KT09`). (4) Kunci baseline editorial `1.000x` di atas `_wordCanvas` tetap `1600×340` berpusat di `(800, 170)` dengan `blur(px.toFixed(2))` dan interpolasi RGB kontinu. (5) Lolos QC `max(meanDiff) < 3.5` @ `60 fps`.
- **12 Template `T63_01`–`T63_12`**: `T63_01` (*Macro Pull-Down + Push + CorpU HSL Gradient*), `T63_02` (*Baseline Step-Rise*), `T63_03` (*Silver-to-Navy Cascade + Top-Slit Curtain*), `T63_04` (*Feathered Top-Mask Teal HSL Drop*), `T63_05` (*Dual-Beat Pair `Evaluasi -> Terapkan`*), `T63_06` (*Two-Line Airy Editorial Stack*), `T63_07` (*Comma-Paced Triplet across `#15254E / #057A7C / #2796A3`*), `T63_08` (*Smooth Word-Flow + Bokeh Defocus*), `T63_09` (*Guided Reading Wave `#2796A3 -> #15254E`*), `T63_10` (*Oversized Hero Horizontal Streak*), `T63_11` (*Center-Out Bokeh Bloom + Mid-Verb Accent*), `T63_12` (*Single Leading Caret `|` Auto-Centered Typewriter*).

---

## [2026-11-23] Self-Improvement: 6. Enam Keluarga SFX Editorial `Woven_SFX/` (`Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash`, `Typewriting` — `v3.1.0`)

Seluruh 24 template (`KT01`–`KT12` & `T63_01`–`T63_12`) dipetakan eksklusif ke **6 Keluarga Rekaman Foley Editorial Nyata (`Woven_SFX/*.wav`)** tanpa pop/thud, tanpa gelombang sintetis robotik, dan tanpa musik latar:
- **Peta Resep Terverifikasi (`v3.1.0-woven-6family-editorial-sfx`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/sogtm_kinetic_sfx_map.json`
- **Mixer Foley Organik (`scipy.signal.resample_poly` + Butterworth Warmth + Dual Vocal-Pocket EQ Carve)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/sogtm_kinetic_sfx.py` (`render_kinetic_sfx_timeline`)

Enam Keluarga SFX Motion Text Wajib (`-∞ dB` hening murni di sela gerak teks):
1. **Click (`KT01`, `KT03`, `KT05`, `KT08`, `KT10`, `T63_02`, `T63_06..09`, `T63_12`)**: `Woven_SFX/mouse-click-2.wav` & `Woven_SFX/mouse-click-1.wav`.
2. **Tick (`KT02`, `KT05..07`, `KT09`, `KT11`, `KT12`, `T63_05..07`, `T63_09`, `T63_12`)**: `Woven_SFX/tick-sound.wav` (detak escapement jam mekanik presisi).
3. **Swoosh (`KT01`–`KT12`, `T63_01`–`T63_06`, `T63_08`–`T63_11`)**: `Woven_SFX/fast-whoosh.wav`, `Woven_SFX/swish-whoosh-large.wav`, & `Woven_SFX/deep-whoosh.wav`.
4. **Camera Shutter (`KT01`–`KT05`, `KT07`, `KT09`–`KT12`, `T63_01`, `T63_02`, `T63_04`, `T63_05`, `T63_07`, `T63_10`, `T63_11`)**: `Woven_SFX/camera-shutter-1-shot.wav`, `Woven_SFX/camera-shutter-release.wav`, & `Woven_SFX/camera-analog.wav`.
5. **Flash (`KT01`, `KT04`, `KT06`, `KT11`, `T63_01`, `T63_05`, `T63_08`, `T63_10`, `T63_11`)**: `Woven_SFX/camera-flash.wav` (`trim_ms: 235`, kilatan lampu xenon optik bersih).
6. **Typewriting (`KT08`, `T63_01`, `T63_03`, `T63_12`)**: Frasa ketikan manusia asli `Woven_SFX/keyboard-typing-realistic.wav` & `Woven_SFX/keyboard-typing.wav`.
