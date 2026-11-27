---
name: collage-broll
description: "Mengubah kalimat Voice Over (~4–7 detik) atau konsep abstrak menjadi klip B-Roll animasi stop-motion kolase."
---

# Collage-Broll — Editorial Halftone Paper-Collage Stop-Motion B-Roll (SOGTM & Antigravity Edition)

Skill ini mengadaptasi `gbro-collage-broll` agar berjalan mulus di dalam **Google Antigravity** dan terintegrasi langsung dengan **Format 1 (`Talking Head + B-Roll`)** serta **Format 3 (`Animasi & Motion Grafis`)** di [`sogtm-orchestrator-learning-video`](../sogtm-orchestrator-learning-video/SKILL.md).

## Keunggulan & Kapan Digunakan

Gunakan skill ini saat sebuah klausa VO (~4–7 detik) membutuhkan **cutaway B-Roll kolase editorial bergaya Vox / Raymond Chin** yang kuat secara metafora:
- Satu kalimat VO diringkas menjadi **1 proposisi visual tajam** dengan **3–6 objek guntingan kertas terpisah** (*black-and-white halftone photographic cut-outs* dipadu aksen kertas karton warna selektif, garis tepi krem tipis *warm-cream keyline*, tekstur kertas *uncoated*, dan bayangan lembut).
- Adegan beranimasi **assemble-from-empty** (dari bidang kertas warna kosong `first-frame.png` menuju komposisi kolase utuh `last-frame.png` dengan gerak *stop-motion* taktil yang tegas, **tanpa teks AI cacat di dalam gambar**).

## Protokol 3-Gate Teradaptasi Antigravity & Studio SOGTM

### Gate 1 — Perancangan Metafora Visual (Terintegrasi dengan Storyboard Tahap 2B)
1. Ekstrak dari klausa VO:
   - **Makna Inti**: Apa satu hal yang harus langsung dipahami penonton.
   - **Kata Kerja Fisik**: *Menyambung, menyaring, mengunci, menimbang, membuka, merakit*.
   - **3–6 Objek Kertas Utama**: Jangan melebihi 6 kelompok objek agar rakitan *stop-motion* bersih dan mudah dibaca.
   - **Bidang Warna Semantik (*Color Field*)**:
     - Teal SOGTM (`#057A7C`) / Navy (`#15254E`): Sistem terpadu, tata kelola, kolaborasi cerdas.
     - Warm Cream (`#F5EFE6`) + Aksen Teal/Amber: Dokumentasi bukti, SOP bersih, evaluasi.
     - Burnt Orange / Coral (`#D9534F`): Beban kerja berlebih, pemborosan waktu, urgensi masalah.
     - Mustard Amber (`#E89B2D`): Peringatan, celah proses, biaya tersembunyi.
   - **Urutan Rakitan (*Assembly Order*)**: `Struktur Dasar -> Subjek/Kartu Utama -> Konektor -> Hasil Akhir`.

### Gate 2 — Generasi Still Frame Akhir (`last-frame.png`) & Frame Awal Kosong (`first-frame.png`)
Di lingkungan **Antigravity** (tidak membutuhkan Codex `image_gen`), gunakan salah satu jalur resmi berikut:
1. **Jalur A (Cepat & Lokal via Subagent Antigravity)**: Panggil tool `invoke_subagent` dengan `TypeName: "image-generator"` untuk membuat *completed editorial paper-collage frame* (`16:9` `1920×1080` untuk Learning Video SOGTM, atau `9:16` `1080×1920` bila diminta vertikal).
2. **Jalur B (Koleksi Studio Google Flow `Nano Banana 2.1`)**: Gunakan koneksi *Single-Allow ChromeDev* ke koleksi Google Flow studio.

**Template Prompt Gambar (`last-frame.png` — Wajib `0%` Teks/Huruf):**
- *Subject & Style*: Premium editorial stop-motion paper collage expressing `<satu kalimat metafora visual>`. Black-and-white halftone photographic cut-outs mixed with selective `<aksen warna>` colored cardstock on a flat `<warna latar + hex>` uncoated paper field.
- *Composition*: `<16:9 horizontal 1920x1080 | 9:16 vertical>` locked frame, central subject within safe middle 70% (keeping bottom `y = 850..1080` clean for SOGTM CapCut subtitles), `3–6` distinct separable paper groups with visible halftone dots, crisp cut edges, thin warm-cream paper keylines, and soft low-opacity drop shadows.
- *Strict Negative*: `no typography, no letters, no numbers, no logos, no watermark, no UI chrome, no glossy 3D`.

Setelah `last-frame.png` lolos inspeksi visual (`read_file`), buat `first-frame.png` berupa bidang kertas polos berwarna identik menggunakan `ffmpeg` (`color=c=0x<HEX>:s=1920x1080`).

### Gate 3 — Generasi Video Rakitan Stop-Motion (*First-to-Last Frame*)
Gunakan salah satu jalur berikut sesuai ketersediaan kunci/sesi:
1. **Skrip Bawaan Gemini Omni Flash (`scripts/generate_video.py`)**:
   - Memakai `GEMINI_API_KEY` dan model `gemini-omni-flash-preview` (atau `scripts/generate_veo_first_last.py` untuk Veo 3.1 First-Last Frame) dengan pasangan `[first-frame.png, last-frame.png]`.
2. **Google Flow Studio (`Omni 1.2 Flash` / `Veo 3.1 - Quality` First-to-Last Frame)**:
   - Unggah `first-frame.png` (Start) dan `last-frame.png` (End) di koleksi Google Flow studio, lalu unduh video resolusi penuh.

**Pasca-Proses Wajib SOGTM:**
- Buang jalur audio bawaan model (`ffmpeg -map 0:v:0 -c:v copy -an`) agar 100% bersih dari derau AI.
- Konversi ke kecepatan frame proyek (`30 FPS`, `1920×1080`) dan tambahkan:
  - Opsional kapsul judul singkat `1–3 kata` secara terprogram (`Poppins SemiBold`, latar solid `stroke: none`),
  - SFX foley gesekan kertas halus / *Bubble-Marimba UI Pop* (`-18 s.d. -15 dB FS` ter-*ducking* di bawah VO).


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

