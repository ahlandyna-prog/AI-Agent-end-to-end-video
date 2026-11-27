# Spesifikasi Teknis Arsitektur End-to-End Learning Video SOGTM

Dokumen ini ditujukan bagi **System Architect, Backend/Frontend Engineer, AI Engineer, dan Audio/Graphics Programmer** yang mengembangkan produk pembuatan video pembelajaran otomatis berstandar **SOGTM (`/sogtm-orchestrator-learning-video`)**.

---

## 1. Arsitektur End-to-End 4-Gate Pipeline

```mermaid
flowchart TD
    subgraph INTAKE["Tahap 0: Pedagogical Intake & Dirkom Profiling"]
        M["Materi Mentah / Modul / PPT / Script"] --> P["Profiling Kompetensi Dirkom L1–L5<br/>(Bloom C1–C6 & Persona Audiens)"]
        P --> SB["Script Builder & Anti-Overstimulus Rule<br/>(Show Don't Tell, 124–148 WPM)"]
    end

    subgraph G1["Gate 1: Voice Over & Word-Level Sync"]
        SB --> TTS["TTS Engine: ElevenLabs / Gemini TTS / Edge-TTS<br/>Sampel Approval 10–15s (-14 LUFS)"]
        TTS --> ALIGN["Full VO + Valley Cut (<= -50 dB RMS)<br/>& Word-Level Timestamp JSON (VO_*.json)"]
    end

    subgraph G2_G3["Gate 2 & 3: Style Engine & Full Visual Storyboard"]
        ALIGN --> DIR["5-Role Film Crew Orchestration<br/>(Director, DoP, Art Director, Designer, Animator)"]
        DIR --> MAN["Timeline Manifest (timeline_*_manifest.json)<br/>1:1 Real-Time Slot (0% Time-Stretch)"]
        MAN --> STILLS["Render Storyboard_Master_Sheet.jpg<br/>+ Preview Stills per Blok (b01..bxx.jpg)"]
    end

    subgraph G4["Gate 4: Parallel Render, Organic DSP Audio & Studio :4173"]
        STILLS --> VID["Deterministic 30/60fps Scene Renderer<br/>(SVG/Canvas2D/WebGL/WebCodecs GPU)<br/>100% Clean Master MP4 (Zero Baked-In Subtitle)"]
        STILLS --> SFX["Organic Sound Design Engine<br/>(Woven_SFX + 9.901 Katalog WAV)<br/>Vocal-Pocket EQ + Sidechain Ducking + -14.0 LUFS"]
        VID --> MUX["Master Video + Stem Audio Terpisah<br/>(vo_master.wav + audio_master.wav)"]
        SFX --> MUX
        MUX --> QC["Automated Forensic QC Gate<br/>(Frame Delta, Safe Margin 10%, Zero Overlap, ebur128)"]
        QC --> STUDIO["SOGTM Studio Development (:4173)<br/>Native [CC] #057A7C 55% + [WM] + [Bumper In/Out] + Frame Revision"]
    end
```

---

## 2. Kontrak Data Inti (*Core Data Contracts*)

Untuk membangun pipeline yang modular, seluruh engine SOGTM berkomunikasi melalui **4 kontrak JSON baku**:

### 2.1. Kontrak Word-Level Timestamp (`transcripts/VO_*.json`)
Digunakan oleh **Scene Animator** (untuk memicu animasi kartu/gestur tepat pada kata kunci) dan oleh **SOGTM Studio `:4173`** (untuk merender *native* `[CC]` CapCut `#057A7C 55%` tanpa memanggang teks ke MP4 master):

```json
{
  "audio_file": "vo_master.wav",
  "duration": 184.50,
  "sample_rate": 48000,
  "segments": [
    {
      "id": 0,
      "start": 3.50,
      "end": 9.12,
      "text": "Langkah pertama, daftarkan sumber daya dan kapabilitas.",
      "words": [
        { "word": "Langkah", "start": 3.50, "end": 3.92 },
        { "word": "pertama,", "start": 3.92, "end": 4.48 },
        { "word": "daftarkan", "start": 4.60, "end": 5.18 },
        { "word": "sumber", "start": 5.18, "end": 5.56 },
        { "word": "daya", "start": 5.56, "end": 5.90 },
        { "word": "dan", "start": 5.90, "end": 6.12 },
        { "word": "kapabilitas.", "start": 6.12, "end": 6.95 }
      ]
    }
  ]
}
```
- **Aturan Pemotongan Klausa (*Zero Hot-Cut*)**: Pemotongan atau penyisipan jeda antar-blok VO **wajib** dilakukan di lembah hening alami (`RMS <= -50 dB`) pada satu buffer PCM utuh agar napas narator tidak pernah terpotong kasar.

### 2.2. Kontrak Timeline & Storyboard Manifest (`timeline_<slug>_manifest.json`)
Menghubungkan naskah, waktu absolut video (`vStart`..`vEnd`), kamera, deskripsi visual, dan desain suara untuk setiap blok (`TH01..THxx` atau `B01..Bxx`):

```json
[
  {
    "idx": 1,
    "code": "B01",
    "slotIdx": 0,
    "engine": "sogtm_narrative_2d",
    "type": "Animasi 2D Multi-Angle",
    "prePadSec": 3.5,
    "postPadSec": 0.4,
    "vStart": 0.0,
    "vEnd": 28.5,
    "dur": 28.5,
    "frames": 855,
    "voStartLocal": 3.5,
    "voEndLocal": 28.1,
    "label": "Cek Bekal Ransel · Daya Saing & Baca Tren · 6 Langkah",
    "camAngleShot": "Wide-to-medium calm drift (z=1.00->1.05, rot=0deg) -> 90deg top-down desk",
    "vo": "Teks narasi penuh untuk blok ini...",
    "visual": "Deskripsi aksi naratif karakter & kemunculan elemen satu per satu...",
    "soundDesign": "Ambience ruang kerja -32 dBFS + foley tas & kertas (0% SFX pada kamera zoom)"
  }
]
```
- **Hukum `1:1` Real-Time Mapping**: Dilarang melakukan *time-stretching* (misal merender animasi `10.0s` lalu melambatkannya ke `16.4s` dengan FFmpeg `setpts`). Setiap frame `f` wajib dihitung deterministik terhadap waktu detik asli: `lt = f / FPS`.
- **Jeda Pembuka & Penutup**: Untuk Full Animasi 2D, `B01` memiliki `prePadSec: 3.5` (visual hook pembuka tanpa VO) dan blok terakhir ditutup dengan kapsul solid **`Sampai Jumpa!`** (`3.5s`). Untuk Talking Head (`CleanTH`), jeda pembuka `2.0s`.

### 2.3. Kontrak Brand Identity Tokens (`02_Brand_Kits_Characters_And_SFX/sogtm-brand/tokens.json`)
Seluruh komponen UI, latar, kartu, teks kinetik, dan gradien **wajib terkunci di koridor HSL Telkom CorpU (`Hue 178°–232°`)**:
- **Deep Navy (`Hue 218°–232°`)**: `#081126`, `#0E1A38`, `#15254E` (Primary Navy), `#1F2855`, `#6E8198`
- **Signature Teal–Cyan (`Hue 178°–190°`)**: `#035457`, `#057A7C` (Primary Teal), `#128C94`, `#2796A3`, `#2EB3C0`, `#5CE1E6`
- **Cool Mist Daylight (`Hue 188°–216°`)**: `#EBF3F5 -> #F3F8FA -> #E5EEF6` & `#FDFEFE`
- **Larangan Warna**: Dilarang keras memakai ungu/indigo (`#4F46E5`, `#8B80F9`), hijau lumut, atau hijau neon di luar brand.

---

## 3. Spesifikasi Engine Visual, Kamera, & Kinematika Karakter (`30/60 fps`)

Lihat implementasi referensi langsung di:
- `03_Studio_Platform_And_Engines/Narrative_2D_Engine_Kit_Latest/kit/tc032_narrative_engine.js`
- `04_EndToEnd_Reference_Blueprints/01_Format_2S_SOGTM_2D_Style_Golden_LU2/_studio_flat2d_base.js`
- `02_Brand_Kits_Characters_And_SFX/sogtm-brand/sogtm_kinetic_text.js`

### 3.1. Hukum Sinematografi Kontekstual, *3-Phase Split-Screen*, & *Zero Motion Sickness*
1. **Direct Context-Driven Camera Movement (`z = 1.00 ↔ 1.22..1.36` ke `(cx, cy)` Subjek, `rot = 0.0°`)**:
   - **Dilarang** membiarkan kamera diam pasif di *wide shot* (`1.00→1.04`) dan **dilarang** melakukan gerakan pemicu pusing (*Whip Step-Tracking* melompat `1 -> 2 -> 3` antar-kartu, *Crash Zoom*, *Dutch Tilt `rot != 0°`*, *Dolly-Zoom*, atau *Handheld Shake*).
   - Gunakan **2–4 keyframe `easeInOutCubic` (`1.1–2.2s` + *purposeful hold* `0.8–1.2s`)**:
     - ***Direct Push-In*** (`z: 1.00 → 1.22..1.36` tepat ke koordinat bukti/kolom/ekspresi yang di-*highlight* VO).
     - ***Character-First Medium → Pull-Back Reveal*** (`z: 1.24..1.30` pada karakter $\rightarrow$ `z: 1.00` menyingkap konteks ruang).
     - ***Guided Lateral Pan-Reframe*** (`z ≈ 1.20` mengikuti alur subjek kiri $\rightarrow$ kanan sebelum melebar).
2. **Hukum Triangle Lock (`VO Word Timestamp lt_s == Animation Reveal t0 == SFX Trigger lt_sfx` — `Δt = 0.00s`)**:
   - Setiap `t0` kemunculan kartu/animasi dan transisi *sub-act* wajib dikunci tepat pada detik kata kunci `lt_s` diucapkan di `VO_*.json`, dan pemicu suara di `SCENE_SFX_EVENTS` wajib memakai `t0` yang sama (`|lt_sfx - t0_anim| <= 0.04s`).
3. **Siklus Wajib 3-Fase pada Seluruh Adegan *Split-Screen* (`Full-Screen → Split-In → Split-Out`)**:
   - **Dilarang** menampilkan *split-screen* langsung terbelah statis sejak `lt = 0.00s`. Wajib: *(1) `100%` Full-Screen Establish pada subjek pertama $\rightarrow$ (2) Motivated Split-In (`<clipPath>`) + Auto-Recenter tepat di kata pembanding VO $\rightarrow$ (3) Split-Out Resolution melebar kembali menjadi `100%` Full-Screen sebelum pindah shot*.
4. **Rotasi 6 Pola Blocking Karakter (*Anti-Edge-Parking*), 2.5D DoF Separation, & Variasi Staging**:
   - Jangan memarkir karakter utama di pinggir kiri/kanan di `> 2` *scene* berurutan; rotasikan antara *Center Anchor (`x=960`)*, *Center-to-Thirds Walk*, *Mid-Stage Two-Shot Desk*, *Right-Third Counter-Lead*, dan *Contextual Foreground Pop-In + 3-Phase Optical DoF Rack Focus* (selektif 1–2x/video).
   - Pisahkan **Karakter Utama di *Foreground* (`y = 850..890`, tajam `0.0px`)** dan **Karakter Pendamping + Meja di *Background/Midground* (`y = 748..785`, *soft DoF bokeh* `1.6..2.8px`)** agar memiliki kedalaman ruang 2.5D nyata.
   - **Ergonomic `3/4` OTS Workstation**: Dudukkan karakter di kolong meja (`chairSeatX ≈ 488`) pada kursi putar serong `~30°` menatap pusat layar (*eye-line match*, `0%` menutupi bezel), *keyboard* di depan dada, *mouse* di kanan dijembatani catatan kerja, dengan **lengan chibi pendek-berisi `1-kurva` (diameter `54→41px`, `0%` siku patah, `0%` batang pergelangan putih)** menangkup *mouse* putih.
   - **`90° Top-Down` Architect Desk**: Slab meja kayu bertepi 3D (`x=150..1770, y=84..768`) di atas lantai ubin `#DCE8F1` sehingga kursi & bahu karakter berada `100%` di lantai depan meja.
   - **Story-Bookend Callback Finale, *Camera Jimmy Jib Out*, & Subjek Melambai Kontekstual**: Rancang *outro* yang menjawab kembali analogi pembuka materi melalui *Jimmy Jib Out (`z: 2.38..2.54 → 1.00`)*. Barisan 4 karakter melambai di *foreground* **tidak harus selalu ada** — sesuaikan dengan konteks cerita penutup (misal bila *callback* menampilkan Teknisi AC memperbaiki Outdoor AC di tangga fasad Gedung Kantor, jadikan Teknisi AC tersebut satu-satunya subjek melambai yang tetap `100%` tajam `0.0px` blur hingga kapsul **`Sampai Jumpa!`** muncul).
5. **Stage-0 Character Wardrobe Casting**:
   - Petakan peran, pakaian, properti genggam, dan kesesuaian gender VO di awal analisis skrip (staf kantor berkemeja + ID lanyard `noHelmet: true`; topi teknisi + alat ukur hanya dipakai teknisi lapangan pada adegan servis fisik).
6. **Transisi Bersih**: Gunakan `smoothUnderOp >= 0.48s` antar-*sub-act* atau partisi arsitektural `<clipPath>` `100%` solid (`0%` *double-exposure*).

### 3.2. Kinematika Karakter 1-Rig Kontinu & Zero-Skew Motion
1. **100% Continuous `30/60fps` Interpolation**: Dilarang mengkuantisasi waktu karakter ke `15fps` (`Math.floor(lt * 15) / 15`). Seluruh gerak tulang, kedipan mata, *2.5D decomposed facial parallax* (rambut belakang, wajah, poni ter-clip langsung ke `<path>`, mata, mulut), *3-Pin Curved Puppet Walk* (`Hip -> Knee -> Ankle` Bezier), serta duduk 2-fase harus mulus di `30/60fps`.
2. **Zero Clone-Swap & Floor-Locked IK**: Gunakan **1 instance rig karakter tunggal** dari jalan $\rightarrow$ berhenti $\rightarrow$ menoleh $\rightarrow$ duduk (dilarang menukar `opacity` dua kloning rig berbeda proporsi!). Kunci telapak kaki menapak lantai (`0.0px` slip).
3. **Zero-Skew Card Reveal**: Semua kartu/kapsul muncul berurutan mengikuti VO (`revealChildrenOneByOne`) menggunakan **Uniform Scale `scale(U)`** dari titik pusat elemen + `backOutC` (`0%` *non-uniform diagonal scale* pemicu distorsi miring/*shear*). Jaga jarak aman `60–110px` antara kartu dan karakter (`0% overlap`).

### 3.3. Lima Hukum Anti-Glitch Canvas 2D (`sogtm_kinetic_text.js` `v3.3.0`)
1. **Zero `TwoPointConicalGradient`**: Pada `ctx.createRadialGradient(x0, y0, r0, x1, y1, r1)`, wajib konsentris `x0 === x1` dan `y0 === y1` (pergeseran sub-piksel memicu kilatan kerucut shader GPU Skia di Chrome). Gunakan gradien linear untuk latar Mist Daylight.
2. **Multiplicative Alpha**: Selalu gunakan `ctx.globalAlpha *= alpha` (dilarang menimpa dengan `=`) agar *parent fade-out* tidak pernah melompat terang (*exit pop*).
3. **Single Leading Caret + `8–9px` Air-Gap**: Pada efek ketik (`T63_12`, `KT08`), gambar hanya **1 kursor pemimpin `|`** di kanan teks dengan *feathered `destination-in` mask* berjarak `8–9px` (0% memotong huruf).
4. **Locked Offscreen Buffer**: Gunakan `_wordCanvas` tetap `1600x340` dengan nilai blur `.toFixed(2)`.
5. **QC Frame-Delta**: Wajib lolos `max(meanDiff) < 3.5` pada `60 fps`.

---

## 4. Spesifikasi Engine Audio Organik & Mastering Broadcast (`-14.0 LUFS`)

Lihat implementasi referensi di:
- `02_Brand_Kits_Characters_And_SFX/sogtm-brand/sogtm_kinetic_sfx.py` & `sogtm_kinetic_sfx_map.json`
- `01_Orchestrator_And_Core_Rules/core_51_sogtm_skills/sogtm-sound-designer/` & `add-sfx/`
- `04_EndToEnd_Reference_Blueprints/02_Format_2A_Flat2D_And_Keynote_LU3/_build_master_vo_and_env_kb3_lu3.py`

1. **100% Sampel WAV Rekaman Asli (`0%` Sintetis Prosedural)**:
   - Dilarang membuat efek suara dengan `Math.sin` / noise generator. Ambil seluruh sampel dari `02_Brand_Kits_Characters_And_SFX/sfx_library/Woven_SFX/` dan `katalog_sfx.txt`.
   - Untuk 24 template Kinetic Text, gunakan eksklusif **6 Keluarga SFX Editorial**: `Click`, `Tick`, `Swoosh`, `Camera Shutter`, `Flash` (`camera-flash.wav` `trim_ms: 235`), dan `Typewriting` (`keyboard-typing-realistic.wav`).
2. **Anti Machine-Gun & Zero Zoom-SFX**:
   - Gunakan *Round-Robin* minimal 3 variasi sampel/pitch-shift halus menggunakan `scipy.signal.resample_poly` + *raised-cosine micro-fade*.
   - **Dilarang** memasang SFX *whoosh* pada pergerakan kamera *zoom-in / zoom-out* biasa di dalam adegan.
3. **DSP Mixing & Mastering Chain**:
   - **Dual Vocal-Pocket EQ Carve pada Bus SFX/BGM**: `-3.2 dB @ 620 Hz (Q=1.15)`, `-2.0 dB @ 2150 Hz (Q=1.35)`, `+1.2 dB @ 6500 Hz` (tanpa lowpass agresif agar artikulasi foley tetap jernih namun tidak menutupi vokal narator).
   - **VO Sidechain Ducking**: `~4.0 dB` reduksi otomatis saat narator berbicara sehingga puncak SFX berada di koridor nyaman `-16.5 s.d. -12.0 dBFS`.
   - **Two-Pass EBU R128 Loudness Normalization**: Wajib target **`I = -14.0 LUFS`**, **`TP <= -1.0 dBTP`**, **`LRA = 11`**, `48 kHz` Stereo.

---

## 5. Arsitektur Native Caption `[CC]`, Brand Overlay, & Human-in-the-Loop di `:4173`

1. **Larangan Baked-In Subtitle pada Video Master**:
   - Renderer scene **wajib** menghasilkan `Video_Final_*_1080p.mp4` yang **100% bersih tanpa teks subtitle terbakar di piksel video**, serta mengosongkan area bawah `y = 850..1080` dari kartu penting.
2. **Native `[CC]` CapCut SOGTM di `SOGTM Studio Development (:4173)`**:
   - Aplikasi `:4173` (`src/editor.js` & `src/render.js`) membaca `VO_*.json` secara langsung untuk menampilkan maupun mengekspor *subtitle* dengan standar baku:
     - Font: `Poppins SemiBold` `#FFFFFF` ukuran `25.5px` (@ `1920x1080`), `+0.036em` letter-spacing
     - Kotak kapsul: `rgba(5, 122, 124, 0.55)` (`#057A7C` 55% opacity), tinggi `71.4px`, `border-radius: 14.28px`, padding horizontal `21.25px`, pusat `cx = 960, cy = 934.5`
     - Segmentasi: 1 baris `3–7 kata` huruf kecil per klausa tanpa tanda titik akhir, transisi *cut-to-cut* (`0-frame fade`).
3. **Stem Terpisah, Pelacakan Status Revisi (`⏳ Belum` / `☑ Selesai`), & Kontrol Non-Destruktif**:
   - Proyek yang didaftarkan ke `:4173` menyertakan stem `vo_master.wav`, `audio_master.wav`, `VO_*.json`, dan `timeline_*_manifest.json` sehingga reviewer/instruktur dapat menyalakan/mematikan `[CC]`, `[WM]` (Watermark Telkom CorpU), `[Bumper In/Out]`, mengatur level BGM, atau menggambar kotak revisi per-*frame*.
   - Setiap catatan revisi di Live Editor `:4173` memiliki status eksplisit (`⏳ Belum` vs `☑ Selesai` dengan *1-click checkbox*) serta otomatis berubah menjadi `Selesai` saat MP4 revisi baru selesai dirender, sehingga klik **`● Kirim ke Agent ↗`** (`/dispatch/wait`) hanya mengirimkan tiket revisi baru yang belum selesai tanpa mengeksekusi ulang catatan lama.
