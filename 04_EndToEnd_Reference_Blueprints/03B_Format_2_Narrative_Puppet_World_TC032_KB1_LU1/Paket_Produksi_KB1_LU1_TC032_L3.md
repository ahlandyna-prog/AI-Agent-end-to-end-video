# Tahap 3D Pra-Produksi: Spesifikasi Teknis Engine `TC002_L3_KB3_LU3`, Rig `30fps` Kontinu, & Audio Organik `-14.0 LUFS` — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (`KB1·LU1`)

---

## 1. Perbaikan Total Animasi & Transisi (`0%` Animasi Patah / `0%` Shot Patah)
1. **Penghapusan Mutlak Kuantisasi `15fps` (`Math.floor(t * 15) / 15`)**:
   - Seluruh pose tubuh, langkah kaki 4-fase (*Full-Cycle 4-Pose Contrapposto Stride*), lambaian tangan multi-sendi, lirikan mata, alis asimetris (`DIR_EXPR_PRESETS`), dan *lip-sync* `60Hz` dievaluasi secara **kontinu pada `30fps` penuh** menggunakan kurva `easeInOutCubic` (durasi transisi pose minimum `>= 0.92s`).
2. **Transisi Sub-Act `smoothUnderOp >= 0.48s` & Transisi Antar-Scene `<clipPath>` `100%` Solid**:
   - Di dalam setiap *scene*, pergantian antar-babak menggunakan `subEnv` + `smoothUnderOp` sehingga babak yang keluar tidak pernah tersentak oleh kamera babak berikutnya.
   - Antar-scene (`sc01..sc10`), digunakan 9 transisi partisi arsitektural `<clipPath>` `100%` solid dengan *Zero-Rewind Handoff* (`prevEvalT = t`).
3. **Z-Order Prop Genggam (Rule 6)**:
   - Ponsel genggam `Mas Joko` (`attachHandheldPhoneProp`) dan kaca pembesar 3-lapis `Rani` (`attachAnatomicalMagnifierRight`) ditempatkan di dalam grup tangan (`ch.Rhand.el`) dengan lengan dipromosikan di atas torso/kepala dan jari-jari `#FDFEFE` membungkus gagang/bezel di lapisan terdepan.
