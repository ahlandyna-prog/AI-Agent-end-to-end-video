# Rancangan Storyline 10 Scene Multi-Act & Sinkronisasi VO 1:1 — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (`KB1·LU1` — *"Studio Strategi Akun B2B & PT Mitra Logistik"*)  
**Engine & Gaya Visual:** Authentic 2D Animation SOGTM House Style (`TC002_L3_KB3_LU3` Engine Architecture · `100%` Continuous `30fps` `easeInOutCubic` Kinematics · `0%` 15fps On-Twos Quantization).

---

## 1. Arsitektur 10 Unified Multi-Act Scenes (`sc01` .. `sc10`) & Transisi Bebas Patah

Untuk memastikan **`0%` shot patah dan `0%` animasi patah**, video dibangun sebagai **10 Unified Multi-Act Scene Stages** (`sc01..sc10`) yang membentang kontinu sepanjang `0.00..221.07s`:
1. **Intra-Scene Multi-Act Cross-Dissolve (`subEnv` + `smoothUnderOp >= 0.48s` + `applyActCam`)**:
   - Setiap *sub-act* di dalam satu *scene* memiliki grup `act*` dan kamera `applyActCam` sendiri dengan **2–3 keyframe `easeInOutCubic` yang mengalir tenang (`z = 0.99..1.08`, `Δcx <= 45px`)**.
   - Saat berpindah dari `Act a` ke `Act b`, `smoothUnderOp(uToNext)` melakukan *cross-dissolve* mulus selama `>= 0.48s` tanpa pernah mereset kamera babak yang sedang keluar.
2. **Inter-Scene 100%-Opaque `<clipPath>` Architectural Partition Wipes (`CUSTOM_TRANS_MODES`)**:
   - Perpindahan antar-scene (`sc01 -> sc02 -> ... -> sc10`) menggunakan 9 mode transisi partisi arsitektural `<clipPath>` `100%` solid dari `TC002_L3_KB3_LU3` (`nauticalHullWipeRight`, `cameraTiltDownDesk`, `diagonalGlassSashWipe`, `cameraCraneUpAtrium`, `signalConduitWipeRight`, `compassIrisExpand`, `parchmentChartDive`, `authorityGoldSplit`, `harborLockGateWipeLeft`) dengan *Zero-Rewind Handoff* (`prevEvalT = t`).
