# Pustaka 12 Template Tipografi Kinetik Minimalis Editorial (`T63_01`–`T63_12` — MotionClone `63163854.mp4`)

Dokumen referensi resmi untuk **`/sogtm-orchestrator-learning-video`** hasil dekonstruksi penuh **MotionClone (`mc_textref_63163854`, `4K 60 fps`, `1.298 frame`)** pada video referensi `/Users/macbookpro/Downloads/Programatic Video - SOGTM/Referensi video/Referensi animation text/63163854.mp4`.

Seluruh 12 template siap dipanggil secara deterministik (`seek-safe`, `60 fps` / `30 fps`, **100% Zero-Glitch Lighting, Zero Caret Overlap & Zero Exit Pop**) melalui:
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/sogtm_kinetic_text.js` (`v3.3.0-telkom-corpu-silk-woven-sfx`) maupun modul bawaan Studio `<script src="/__sogtm/kinetic-text.js"></script>` (dan otomatis tersalin ke `scenes/sogtm_kinetic_text.js` saat `sogtm-studio init`)
- `/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand/sogtm_kinetic_sfx.py` + `sogtm_kinetic_sfx_map.json` (`v3.1.0-woven-6family-editorial-sfx` — 100% rekaman foley organik nyata dari **6 Keluarga SFX Editorial `Woven_SFX/*.wav`**: `Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash`, `Typewriting` via skill `add-sfx`, `0%` pop/thud, `0%` gelombang sintetis robotik, `0%` musik latar)
- Mendukung **2 Mode Palet Warna**:
  1. `palette: "sogtm"` *(Default Wajib Video Pembelajaran Telkom CorpU)*: **100% Brand Identity Telkom CorpU & Keluarga HSL Terkontrol (`Hue 178°–232°`)** — Tinta Utama Deep Navy `#15254E` (`NavyMid` `#1F2855`, `SilverMuted` `#6E8198`) + Gradien Multi-Stop & Modulasi Hue/Saturasi Keluarga CorpU (`#15254E -> #057A7C -> #2796A3 -> #2EB3C0` / `#035457 -> #057A7C -> #1698A3 -> #2EB3C0`) di atas kanvas linear merata **Cool Mist Daylight** resmi Bumper Telkom CorpU (`#EBF3F5 -> #F3F8FA -> #E5EEF6`, `spatialStd ≈ 3.1`, bebas bercak lampu sorot). **Bebas 100%** dari warna luar brand seperti ungu/indigo `#4F46E5`, lavender `#8B80F9`, hijau lumut `#E3ECD7`, atau hijau neon `#32E89F`.
  2. `palette: "ref63"` *(Khusus Mode Ekstraksi Referensi Eksternal `master-video-editor`)*: Tinta Charcoal `#141518` + Gradien Coral-Magenta-Violet `#E53935 -> #D81B68 -> #651FFF` di atas kanvas kertas hangat `#E3ECD7 -> #ECEFE9`.

---

## 1. Katalog Lengkap 12 Template `T63_01` – `T63_12` & Aturan Konteks Materi

| Kode Template | Nama Gerakan (DNA `63163854.mp4`) | Timestamp Asli | Fisika Gerak Terukur MotionClone (`60 fps`) | Konteks Ideal pada Video Pembelajaran (`/sogtm-orchestrator-learning-video`) |
| :--- | :--- | :--- | :--- | :--- |
| **`T63_01`** | **Macro Pull-Down + Push + Gradient Unblur** | `0.10s–2.15s` (*Text -> Text Animation*) | Kata 1 muncul besar di tengah (`scale 2.25x -> 1.0x`, `blur 15 -> 0px`), lalu bergeser ke kiri memberi ruang bagi Kata 2 yang menyapu per-huruf dengan gradien 3-warna | **Judul Pembuka Modul / Judul Utama Topik 2 Kata** (mis. *Strategi Komunikasi*, *Analisis Masalah*, *Manajemen Risiko*) |
| **`T63_02`** | **Staggered Baseline Step-Rise** | `2.22s–3.86s` (*Animate your text*) | Tiap kata naik satu per satu dari `+30px` di bawah garis dasar (`stagger 190ms`) sambil menajam dari *blur*, kata terakhir berwarna aksen | **Kalimat Tujuan Pembelajaran (*Learning Objective*) Singkat `3–5 Kata`** |
| **`T63_03`** | **Metallic Tonal Cascade + Top-Slit Curtain** | `3.88s–4.88s` (*Type*) | Huruf bergradien vertikal (`muted -> ink`) muncul berurutan, lalu keluar terpotong naik menembus celah tirai plafon tak kasatmata (*feathered ceiling slit*) | **Penekanan Satu Kata Benda / Konsep Inti Tunggal** (mis. *Struktur*, *Fondasi*, *Standar*) |
| **`T63_04`** | **Feathered Top-Mask Drop & Slit Wipe** | `4.88s–5.95s` (*Adjust*) | Huruf bergradien hangat turun dari balik *masking* atas lembut (`yDrop -32px -> 0px`) dan keluar bersih ke atas | **Kata Kerja Tindakan / Kalibrasi Prosedur** (mis. *Kalibrasi*, *Evaluasi*, *Adaptasi*) |
| **`T63_05`** | **Dual-Beat Rapid Pair (`A -> B`)** | `5.98s–7.92s` (*Preview -> Export*) | Dua kata aksi berpasangan tampil bergantian cepat dalam satu rangkaian ritme (Kata A naik memudar, langsung disambut Kata B bergradien dalam) | **Pasangan Dua Tahap Berurutan Cepat** (*Analisis $\rightarrow$ Eksekusi*, *Rencana $\rightarrow$ Realisasi*, *Uji $\rightarrow$ Terapkan*) |
| **`T63_06`** | **Two-Line Airy Editorial Stack** | `8.15s–9.70s` (*Pre-built animations / ready to use*) | Teks 2 baris ringkas (`50px`) terpusat dengan 1 kata beraksen di baris atas, sementara baris kedua terbuka kata demi kata di bawahnya | **Definisi Ringkas 2 Baris / Penjelasan Pendamping di Ruang Lega B-Roll** |
| **`T63_07`** | **Comma-Paced Triplet Enumeration** | `9.70s–11.15s` (*For titles, ads, social*) | Tiga item dipisah koma muncul berurutan mengikuti jeda ucap narator dengan pergeseran warna bertahap di keluarga Telkom CorpU (`Navy #15254E -> CorpU Teal #057A7C -> Bright Teal #2796A3`) | **Menyebutkan 3 Contoh / 3 Pilar / 3 Kategori Mengikuti Koma Voice Over** |
| **`T63_08`** | **Smooth Word-Flow + Pure Bokeh Defocus** | `11.22s–12.55s` (*Boost your workflow*) | Kalimat mengalir kiri-ke-kanan lalu saat selesai meleleh langsung di tempat menjadi *bokeh lens blur* `14px` tanpa bergeser X/Y | **Pernyataan Manfaat Utama (*Value Proposition*) Sebelum Masuk Studi Kasus** |
| **`T63_09`** | **Guided Reading Live Ink-Color Wave** | `12.60s–14.00s` (*Focus on creativity*) | Setiap kata masuk dengan warna aksen menyala saat *unblur*, lalu `0,34s` kemudian mendingin halus menjadi tinta gelap solid dari kiri ke kanan | **Prinsip Emas / *Guardrail* Penting** — warna memandu mata membaca kata demi kata tanpa meninggalkan kesan ramai |
| **`T63_10`** | **Oversized Hero Horizontal Streak** | `14.08s–16.15s` (*Build -> Faster*) | Tipografi raksasa (`148px`) bergradien penuh meluncur masuk dengan ekor regangan horizontal (`xStreak +38px -> 0px`) | **Kata Dampak Kuat (*Impact Word*: *Akselerasi*, *Lebih Cepat*, *Presisi Tinggi*)** |
| **`T63_11`** | **Center-Out Bokeh Bloom + Mid-Verb Accent** | `16.22s–17.34s` (*Get started now*) | Frasa 3 kata mekar serentak dari *optical blur* (`scale 0.93 -> 1.0`) dengan **kata kerja tengah** diberi warna aksen | **Kalimat Ajakan Praktik (*Call-to-Action* Pembelajaran di Akhir Topik)** |
| **`T63_12`** | **Single Leading Caret `|` Auto-Centered Typewriter** | `17.44s–20.10s` (*`|` -> `y|` -> `yoursi|` -> `yoursite.com|`*) | Kursor optik tunggal `|` di tengah memimpin ketikan utuh secara *auto-centered* sambil mengecil mulus `1,54x -> 1,0x` dengan gelombang warna Teal $\rightarrow$ Deep Navy & *feathered mask* berjarak `9px` di kiri kursor (`0,0px` tabrakan huruf) | **Penutup Video, Kode Unit Kurikulum (`TC-002 • LU1`), atau Tagline Utama** |

---

## 2. Kapan Memilih Seri `T63_01..12` vs Seri `KT01..12` di `/sogtm-orchestrator-learning-video`

1. **Gunakan Seri `T63_01..T63_12` (*Telkom CorpU Mist Daylight Editorial Optical*)** saat:
   - Video bertema **terang, bersih, minimalis, korporat modern, *Apple-style explainer*, B-Roll di atas latar terang sejuk Telkom CorpU (`#E3F1F3 -> #F5FAFB -> #DCE6F2`), atau *Talking Head* dengan sisipan kartu konsep tenang**.
   - Membutuhkan *motion text* yang sangat halus di mata tanpa kotak/panel berat (*borderless pure typography*) dengan gradien & modulasi Hue/Saturation murni di dalam keluarga **Navy–Teal–Cyan Telkom CorpU**.
2. **Gunakan Seri `KT01..KT12` (*Telkom CorpU Deep Navy `#081126 -> #15254E` / Mist Daylight UI + Data Kinetic*)** saat:
   - Materi membutuhkan **elemen UI pendamping** (*Progress Rail `01-02-03`* `KT02`, *Rolling Drum Odometer KPI* `KT05`, *Glass Prompt Input Bar* `KT08`, *Multiplayer Team Cursors* `KT10` berwarna `#5CE1E6`/`#2796A3`/`#DCE6F2`, *Sync Ring* `KT12`, atau *Dark Volumetric Chapter Divider* `KT06`).
3. **Kombinasi *Hybrid* + Disiplin 6 Keluarga SFX Editorial `Woven_SFX/` (`Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash`, `Typewriting` — `0%` Robotik, `0%` Musik Latar di Stem SFX Teks)**:
   - Anda bebas memadukan keduanya mengikuti babak cerita (*Colour by Narrative Act*): misalnya membuka bab dengan `T63_01`, memandu prinsip utama dengan `T63_09` (*Guided Reading Wave*), menampilkan capaian SLA dengan `KT05` (*Drum Odometer*), dan menutup bab dengan `T63_12` (*Single Leading Caret*), selalu diiringi stem **6 Keluarga SFX Editorial `Woven_SFX/*.wav`** (`.agents/skills/add-sfx/SKILL.md` + `sogtm_kinetic_sfx.py` `v3.1.0-woven-6family-editorial-sfx` — `mouse-click-1/2.wav`, `tick-sound.wav`, `fast-whoosh/swish-whoosh-large/deep-whoosh.wav`, `camera-shutter-1-shot/release/analog.wav`, `camera-flash.wav`, & `keyboard-typing-realistic.wav`, tanpa suara robotik & tanpa musik latar, hening `-∞ dB` saat teks diam).

---

## 3. Lima Hukum Wajib Anti-Glitch Lighting, Zero Caret Overlap & 60fps Silk Smoothness (`v3.3.0-telkom-corpu-silk-woven-sfx`)

1. **Larangan Mutlak `TwoPointConicalGradient` (`x0 != x1` / `y0 != y1` pada `ctx.createRadialGradient`)**:
   - Menggeser titik fokus lingkaran dalam sekecil `0.00027 px` di sekitar `0.0 px` memicu singularitas presisi *floating-point* pada shader GPU Skia Chrome yang berkedip membentuk kerucut lampu sorot setengah layar (terdeteksi pada `f=10, 154, 298, ...`).
   - Seri `T63_01`–`T63_12` wajib memakai gradien linear merata **Cool Mist Daylight** (`#EBF3F5 -> #F3F8FA -> #E5EEF6`, `spatialStd ≈ 3.1`), dan seri `KT01`–`KT12` wajib memakai gradien radial **100% konsentris `(cx, cy, 0, cx, cy, R)`**.
2. **Komposisi Alpha Multiplikatif (`ctx.globalAlpha *= alpha`, DILARANG `=`)**:
   - Selalu gunakan `*=` pada `ctx` utama agar *parent exit fade* (`1 - exitP`) meluruh mulus hingga `0.000` (`0` exit pop).
3. **Single Leading Caret + `8–9px` Air-Gap Feathered Mask (`T63_12` & `KT08` — `0.0px` Glyph Overlap)**:
   - Dilarang menggambar 2 batang kursor statis `||` yang memotong huruf (`s o| g t|m`) atau menaruh kursor di atas huruf yang sedang muncul. Gunakan 1 kursor pemimpin `|` di kanan teks yang dipotong halus dengan `destination-in` `8–9px` sebelum posisi kursor.
4. **Baseline Editorial Terkunci `1.000x`, Kanvas Kata Tetap `1600×340`, & Interpolasi Warna Kontinu**:
   - Kunci panggung editorial `T63_01`–`T63_12` pada skala `1.000x` (tanpa *zoom swimming* `camScale`), gambar blur optik `blur(px.toFixed(2))` di pusat `(800, 170)` pada `_wordCanvas` `1600×340` (`0.0px` sub-pixel jump saat `blur -> 0`), jaga Kata 1 pada `T63_01` tetap `100%` tajam kristal saat bergeser tanpa *re-blur* `pushSmear`, dan gunakan interpolasi RGB kontinu `sampleBrandGradient`.
5. **Gerbang Audit Forensik Frame-Delta (`max(meanDiff) < 3.5` @ `60 fps`)**:
   - Verifikasi selisih luma rata-rata antar-*frame* berturutan (`np.abs(f[i] - f[i-1]).mean()`) di bawah `3.5` untuk seluruh `1.727` transisi `60 fps`.
