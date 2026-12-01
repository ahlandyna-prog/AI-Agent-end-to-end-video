# Resep Mendalam Penganimasian Sinematik Lintas Gaya (`animator-deep-recipes.md`)

Dokumen referensi lengkap untuk `.agents/rules/animator-motion-engine-memory.md` dan `/sogtm-orchestrator-learning-video`, memuat rincian penuh teknik *Kok Bisa?*, *Raymond Chin*, *GrowKaz / Continuous Quest*, *Manpu*, *Flat 2D `TC271_L3_KB3_LU3`*, dan *2D Animation SOGTM Style `TC002_L3_KB1_LU2`*.

---

## 1. Standar Storyboard & Animasi "Kok Bisa?" serta Editing Talking Head "Raymond Chin"
- **6 Teknik Storyboard & Penganimasian ("Kok Bisa?" Style)**:
  1. **Hook Pembuka 3-Objek / 3-Panel Progresi (`00:00–00:15`)**: Buka dengan kamera bergeser melewati 3 objek misteri yang terhubung atau 3 panel vertikal berurutan (`Panel 1 → Panah → Panel 2 → Panah → Panel 3`) untuk menampilkan kontras kondisi awal vs kondisi ekstrem.
  2. **Komposisi Kedalaman 3 Lapis (*2.5D Foreground–Midground–Background*)**: Setiap *scene* memiliki siluet *Foreground* (`4–8px` Gaussian blur, parallax `1.4x`), *Midground* tempat aksi karakter (`100% sharp`), dan *Background* panggung atmosferik/*spotlight* (parallax `0.6x`), dengan **Depth-Integrated Typography** di belakang karakter *Midground*.
  3. **Comic Split-Screen (2–3 Panel) & Diagonal Wipe**: Bagi layar menjadi 2–3 panel berbingkai tegas saat membandingkan kondisi atau memperlihatkan aksi-reaksi simultan.
  4. **Transisi Kamera *Macro-to-Micro Zoom***: Gunakan *Camera Dolly-In / Zoom* menembus objek luar untuk masuk ke visualisasi mekanisme internal di balik layar disertai 1 kartu ringkas di bawah.
  5. **Akting Fisik & Metafora Beban Eksplisit pada Tubuh Karakter (*Visual Exaggeration*)**: Tampilkan indikator fisik langsung pada tubuh karakter (gradasi gelap/keringat saat kewalahan, garis getar lutut, bola beban `"1 TON"` di kaki, kepulan asap *poof* saat objek berganti, dan *thought bubble* bergambar).
  6. **Peta Spasial Beranimasi & *Name-Tag Lower Third* Kontekstual**: Gunakan peta bersih dengan *pin pop-up* / garis rute berjalan saat menyebut lokasi, dan *name-tag* ringkas saat memperkenalkan peran/tokoh baru.
- **6 Teknik Editing Format Video Talking Head ("Raymond Chin" Style)**:
  1. **Single & Dual Over-The-Shoulder Floating Graphics**: Munculkan gugus ikon/kartu bersih di ruang kosong sebelah kiri dan/atau kanan bahu presenter tanpa menutupi wajah.
  2. **Cutaway Bukti Dokumen / Artikel dengan *Animated Highlighter Sweep***: Tampilkan kutipan laporan/artikel dalam perspektif 2.5D halus, buat area luar agak redup/*soft-blur*, lalu sapukan stabilo kuning/merah secara beranimasi tepat pada kalimat kunci yang diucapkan VO.
  3. **Tipografi Penegas 2-Tingkat (*Label Strip + Bold Statement*)**: Gunakan pita warna kontras kecil di baris atas sebagai konteks pengantar dipadu teks pernyataan tegas di bawahnya.
  4. **Tactile Editorial Chapter Card**: Sisipkan kartu pembatas bab bergaya editorial (`CHAPTER 01 — ...`) selama `1.5–2.0s` sebagai jeda napas struktur materi.
  5. **Tangible Scale Comparison di Atas Bukti Data**: Visualisasikan lonjakan angka dengan perbandingan objek fisik kecil di kiri → panah lengkung → tumpukan objek besar di kanan di atas latar dokumen yang di-*blur*.
  6. **Dual Contrast Split-Cards**: Gunakan 2 kartu visual berdampingan (kiri vs kanan) saat merangkum dua dampak atau pilihan yang berlawanan.

---

## 2. Continuous Main Character Quest, Integrasi Anatomi & Arsitektur, & 6 Sinematografi GrowKaz Studio
- **Continuous Main Character Quest Progression (`walkTrack` + Scene Entry/Exit Portals)**: Hadirkan Karakter Utama secara konsisten di seluruh *scene* (`Blok 01..18`) masuk dari kiri, berinteraksi dengan mekanisme/jembatan di tengah, lalu menuju gerbang kanan.
- **100% Body-Integrated Character Clothing (`<clipPath>` Silhouette Integration)**: Pakaian kustom dipotong ke `TORSO_SILHOUETTE`, `SHIN_SILHOUETTE`, dan `FORE_SILHOUETTE` pada `character.el` di bawah dagu/kepala.
- **100% Architecturally Integrated Bridges & Cliffs (`y = 1240`)**: Jembatan/platform wajib menyatu dengan tebing kiri-kanan menggunakan *stone abutments* dan pilar vertikal menancap ke dasar jurang (`y = 1240`).
- **6 Peningkatan Sinematik GrowKaz Studio**:
  1. *Directional Rim-Light & Far-Limb Depth Shading* (`Larm`/`Lleg`).
  2. *12-Shot Cinematic Camera Vocabulary* (`OTS`, `Macro Insert`, `Reaction Close-Up`, `Establishing Wide`).
  3. *Freeze-Frame / Time-Stop* pada momen jebakan kritis (`FX.rings` + badge status kritis).
  4. *Blueprint Diagram Overlay* (`#5CE1E6` & `#F6AD55`) menggambar alur *real-time* sinkron VO.
  5. *Dynamic Cinematic Letterbox Bars* (`wide` -> `scope` pada klimaks).
  6. *Word-Synced Glowing Readout Badges & Dimension Callouts* (`Poppins`).

---

## 3. Disiplin Kontekstual Simbol Visual Ikonik (*Manpu* — `?`, `???`, `?!`) & Smooth Depth of Field
- **DILARANG** menyematkan ikon `?` secara generik di setiap pose/adegan. Gunakan `manpu: '?' | '???' | '?!'` **HANYA** saat:
  1. **Ekspresi & Kondisi Mental**: *Kebingungan Ekstrem*, *Kehilangan Ingatan (Amnesia)*, atau *Keterkejutan (Disorientasi)*.
  2. **Investigasi & Rasa Penasaran**: *Kecurigaan* melihat anomali/celah masalah atau *Menemukan Petunjuk / Pertanyaan Kunci Investigatif*.
- **Variasi Visual & DoF**:
  - `?` tunggal/berpasangan tanpa *background bubble*: kiri `94px` miring `-14°` tajam + kanan `142px` miring `+16°` dengan Gaussian Blur (`#dofQuestionBlur`, `stdDeviation="4.8"`, `color-interpolation-filters="sRGB"`), `0% overlap` dengan rambut.
  - `???` bertebaran untuk situasi sangat kacau/*blank*; `?!` / `!?` untuk *shocked disbelief*.
  - Pada adegan solusi, evaluasi matriks, serah terima laporan, dan *outro*, `manpu` wajib `null`.

---

## 4. 7 Pilar Flat 2D Storytelling & Anti-Cognitive-Overload (`TC271_L3_KB3_LU3` Gold Standard)
1. **Ruang Kerja Karakter 2.5D Multiplane (`buildRealWorldWorkspace`)**: 3 lapis DoF (`bgFar` `4.8`, `bgMid` `2.6`, `hero` `100% sharp`, `fgBokeh` OTS).
2. **Desain Karakter Flat 2D Bersih (`0% Stroke`), *Hands-Free Acting*, & Serah Terima Fisik Map Laporan (*Rule 6*)**: Jari kedua karakter menggenggam pinggiran map di atas layer telapak tangan.
3. **Pencegahan *Cognitive Overload* & Visualisasi Spesifik Domain Materi**: Maksimal `2–4` kapsul label singkat (`1–3 kata`) per *scene*; tampilkan UI/objek nyata domain materi (mis. *SOP Layanan CRM 3 Langkah* vs *Form CRM `+25 Field Kustom *` Wajib Isi*, `</> Ubah Kode Inti`, `4x Approval !`, bola beban `BEBAN RAWAT`).
4. **Kartu Teks Solid Tanpa Stroke (`stroke: none`), `0% Overlap` (`y = 205`), & Outro Simpel (`Sampai Jumpa!`)**.
5. **Kalibrasi *Burn-In Caption* CapCut SOGTM (`-15%` pada `1080p`)**: `font-size: 25.5px`, `height: 71.4px`, `rx: 14.28px`, `padding-x: 21.25px`, `rgba(5, 122, 124, 0.55)`, `cx = 960px, cy = 934.5px`.
6. **Transisi Geser Partisi Ruang `<clipPath>` (`pushRight`/`pushDown`/`pushUp` — `0%` Double-Exposure)** + **Wajib Hapus Cache Transisi `Scene N+1` (`f_00000..f_00024.jpg` + `seg_{N+1}.mp4`)** setiap merevisi `Scene N`.
7. **7 Pilar `2D Animation SOGTM Style` (`TC002_L3_KB1_LU2` & `TC002_L3_KB3_LU3`)**: Lihat juga `references/sogtm-2d-animation-style.md` untuk **Sinematografi Edukasi Tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `rot = 0.0°`, `0%` whip step-tracking/vertigo)**, **100% Continuous `30fps` Smooth Biomechanical Motion (`0%` `15fps` on-twos quantization)**, **Structured 3-Card Comparison Bays (`B10b/10c` & `B11`)**, **Natural Neighborhood Medium Shot $\rightarrow$ Smooth Track-Out $\rightarrow$ Roofline Slide-Wipe `"Sampai Jumpa!"` (`B12`)**, *Rear-View + Portal Zoom* hening `<clipPath>`, `solvePolePlantIK` (`0.0px` slip), tas `2-layer` isi terlihat (`B01`), dan audit programatik offset SFX `1:1` (`lt = P + t0`).

---

## 5. Sepuluh Dimensi Craft "Kok Bisa?" (2026 Triple-Video Frame-by-Frame Bible: `xXnlvhn6r_k`, `-fZjTdzehVQ`, & Tutorial AE `xUKNbX00_Q8`)
1. **Narrative / Character-Driven Storytelling Animation (*Show, Don't Tell*)**:
   - Jangan menyampaikan materi lewat karakter yang hanya berdiri menunjuk papan slide gelap di ruang kosong! Terjemahkan setiap klausa VO menjadi **situasi nyata sehari-hari** di mana tokoh mengalami masalah secara langsung di tempat kerjanya dan menemukan/menerapkan solusinya (mis. *Account Manager* kewalahan di meja kerja dengan telepon berdering & tumpukan berkas sebelum sistem dirapikan; dua rekan berdiskusi di meja strategi kayu; *cutaway* gedung klien 5 meja departemen; tokoh pengadaan di balik bilik kaca buram `"Belum Dikenal"`).
   - Gunakan **3-Stage Cause-Effect Escalation** dalam satu rangkaian kalimat (*Situasi Masalah Nyata* $\rightarrow$ *Intervensi/Alat Kerja Karakter* $\rightarrow$ *Hasil Kolaborasi Tim*).
2. **3-Pin Curved Puppet Walk & Limb Mesh (`https://youtu.be/xUKNbX00_Q8` — Puppet Position Pin + Legacy Engine + Expansion 50 + F9 Easy Ease)**:
   - **Mengapa Rotasi Kaku Terlihat seperti Animator Junior**: Menggerakkan kaki hanya dengan rotasi lurus dari poros pinggul (`Lthigh.r / Rthigh.r`) membuat kaki tampak seperti dua tiang kaku yang terpisah (panel kiri di `0:08` video tutorial *Kok Bisa?*).
   - **Resep 3-Pin Curved Bezier Leg & Arm Mesh (`ch.__puppetLegRig`)**:
     - Setiap tungkai dan lengan dikendalikan oleh **3 titik pin (`Hip -> Knee -> Ankle` & `Shoulder -> Elbow -> Wrist`)** yang dirender sebagai kurva Bezier mulus tanpa patahan sudut tajam (`<path d="M hipX hipY Q ctrlX ctrlY ankleX ankleY" stroke-linecap="round">`, `ctrl = 2*Knee - 0.5*(Hip + Ankle)`).
     - **Crossed `X` Stride & Passing Knee Flexion (`0.5s` / 15-Frame Stride + `F9 Easy Ease`)**: Saat berjalan (`wEnv > 0`), pangkal pinggul mengumpul di dekat garis tengah panggul (`hipX = lerp(±21, ±5 * d, wEnv)`) sehingga kedua tungkai **bersilangan membentuk siluet `X`** saat melangkah (`ankleX = ±27px`). Pada fase *Passing/Swing*, lutut kaki ayun menekuk maju (`kneeX = +15 * d`) sementara pergelangan kaki terangkat tinggi ke belakang (`ankleY = -14 - 24px`) dan sepatu bersol putih miring mengikuti garis singgung (`shoeDeg = +32°`).
     - **Opposite-Phase Arm Swing (*Menyilang Sama Kaki*) & Root Bounce**: Lengan depan dan belakang berayun berlawanan arah dengan kaki di sisi yang sama, disertai lekukan siku natural, `F9 Easy Ease` (`easeInOutCubic`), dan pantulan vertikal tubuh (`root.y`) `2x` per siklus langkah.
     - **Transisi Mulus Berjalan $\rightarrow$ Berdiri (`100%` Proporsi Tetap, Zero Clone-Swap)**: Saat karakter berhenti (`wEnv: 1 -> 0`), ke-3 pin `(Hip, Knee, Ankle)` berinterpolasi kembali ke posisi berdiri sejajar `(±21, -96, -14)` pada **1 rig yang sama** tanpa pernah menukar `opacity` ke rig lain.
3. **Tata Bahasa Akting Karakter 5-Lapis (*5-Layer Character Acting Grammar*)**:
   - **Mata**: Titik bulat (`● ●`) untuk fokus/tertegun, busur melengkung (`^ ^`) untuk antusias/senang, garis datar/setengah terpejam (`ㅡ ㅡ`) untuk lelah/tertekan.
   - **Alis & Bayangan Dahi (*Forehead Gloom Gradient*)**: Alis menukik (`\ /`) saat tegas, melengkung (`/ \`) saat cemas, ditambah gradasi gelap transparan di dahi (`opacity ~30–38%`) dan tetes keringat saat tokoh mengalami tekanan/kebingungan berat.
   - **Postur & Gestur Prop**: Bedakan garis punggung tegak (*confident*) vs membungkuk *C-curve* (*slouch/gloomy*); tangan selalu berakting aktif dengan prop (memanggul kardus, menggaruk belakang kepala, mengacungkan jempol, memegang dokumen POV).
4. **Tiga Mode Lokomosi 1-Rig Konsisten (`3/4 Walk`, `Front Walk`, `Rear Walk`), Auto-Orient Path, & Variasi Sudut Kamera (`POV`, `OTS`, `High/Low`)**:
   - **Larangan Mutlak Profile-to-Front Clone-Swap**: Gunakan **1 instance rig `3/4` tunggal yang konsisten proporsinya (`mkDirActor`)** dengan **3-Pin Curved Puppet Walk** + **Continuous 2.5D Parametric Head/Gaze Turn (`setCharGaze25D`)** saat karakter berhenti dan menoleh ke papan atau penonton.
   - **Pen Tool Motion Path + Auto-Orient (`Ctrl+Alt+O`)**: Untuk objek/kendaraan/prop yang melaju di lintasan lengkung (roket, paket data, pesawat, ikon alur), hitung posisi `(x, y)` dari Bezier Path dan rotasikan sudutnya otomatis mengikuti vektor singgung $\theta(t) = \text{atan2}(y'(t), x'(t))$.
   - **Front Walk, Rear-View Walk, First-Person Hand POV & OTS**: Gunakan *Front Walk* (*vertical bounce* + *foreshortening*), *Rear-View Walk* menuju pintu *backlit*, *First-Person Hand POV*, dan *Single/Two-Shot OTS*.
5. **Enam Transisi Menyambung Non-Generik (*Zero Rough-Cut & Zero Repetitive Horizontal Wipe Bar*)**:
   - **DILARANG** memakai batang *horizontal wipe* yang sama berulang-ulang di setiap pergantian *sub-act*! Hubungkan adegan secara organik dengan: (1) *Macro-to-Micro Object/Document Zoom-Through*, (2) *Progressive 2–3 Panel Split-Screen Expansion*, (3) *Rack-Focus Depth-Blur Push*, (4) *Architectural Crane-Up / Floor Reveal*, (5) *Desk-to-Board Camera Tilt-Up*, dan (6) *2.5D Multiplane Parallax Dolly-Pan*.
6. **Bubble Chat Komik, Depth-Blurred Definition Cards, & Diegetic Signage**:
   - **Bubble Chat (`drawKokBisaBubbleChat`)**: Kapsul putih membulat (`#FFFFFF`, `stroke: none`, ekor segitiga lengkung) berisi `1–4 kata` ekspresif tepat di samping kepala karakter.
   - **Depth-Blurred Kinetic Definition Card & Diegetic Signage**: Sematkan teks pada plang bangunan, papan tulis, meja kerja, dokumen POV, dan kartu definisi di atas latar *rack-focus*.
7. **Emotional Lighting Script, Sound Design Jeda Napas, & Konsistensi Kanon**:
   - Gunakan *Volumetric Diagonal Window God-Rays + Sparkles*, *Directional Cone Spotlights*, *Practical Smartphone/Server LED Rim-Glow* pada wajah di ruang gelap, serta kontras latar *muted* terhadap karakter/prop utama, dipadu *section-pivot audio accents*, langkah kaki `1:1` sesuai fase *Contact*, dan *diegetic foley* (`-14.0 LUFS`).

---

## 6. Standar *Direct Camera Movement*, Siklus 3-Fase *Split-Screen*, Meja Kerja `3/4` OTS Ergonomis, & Duduk 2-Tahap (`TC032_L3` Standard)
1. **4 Pola *Direct Context-Driven Camera Movement* (`z = 1.00 ↔ 1.22..1.36`, `easeInOutCubic`, `rot = 0.0°`)**:
   - **Direct Push-In ke Bukti/Aksi (`z: 1.00 → 1.24..1.35` menuju `(cx, cy)` objek)**: Arahkan kamera langsung ke kartu skor, kolom rencana yang sedang ditulis, atau ekspresi karakter tepat saat kata kunci VO diucapkan, diikuti *purposeful hold* `0.8–1.2s`.
   - **Character-First Medium → Smooth Pull-Back Reveal (`z: 1.26 → 1.00`)**: Buka adegan lebih dekat pada wajah/aksi karakter utama, lalu tarik mundur mulus menyingkap keseluruhan ruang kerja atau lawan bicara.
   - **Guided Lateral Pan-Reframe (`z ≈ 1.18..1.24`)**: Pada adegan multi-ruangan/multi-tokoh, bingkai lebih dekat ke subjek pertama di kiri lalu geser halus mengikuti urutan narasi sebelum melebar penuh (`z → 1.00`) di akhir.
2. **Siklus Wajib 3-Fase *Split-Screen* (`createFullToSplitInOutRig` — DILARANG Muncul Langsung Terbelah!)**:
   - **Fase 1 (*Full-Screen Establish*, `uIn = 0`)**: Panel pertama tampil `100%` *full-screen* (`splitX = 1928`, `leftPanX = +480` sehingga subjek kiri di `x ≈ 480` berada tepat di tengah layar `x ≈ 960`).
   - **Fase 2 (*Motivated Split-In + Auto-Recenter*, `uIn: 0 → 1`, `0.55–0.70s` `easeInOutCubic`)**: Tepat di kata pembanding VO, `splitX` meluncur `1928 → 956` dan `leftPanX` bergeser `480 → 0` sembari menyingkap panel kanan (`rightPanX: +220 → 0`).
   - **Fase 3 (*Split-Out Resolution*, `uOut: 0 → 1`, `0.50–0.65s` `easeInOutCubic`)**: Menjelang akhir *shot*, panel yang menjadi fokus simpulan melebar kembali menjadi `100%` *full-screen* (`mode = 'right'` menggeser `splitX: 956 → -8` & `rightPanX: 0 → -480`; `mode = 'left'` menggeser `splitX: 956 → 1928` & `leftPanX: 0 → +480`) sehingga keluar dalam kondisi layar utuh.
3. **5 Hukum Komposisi Meja Kerja `3/4` OTS Realistis & Lengan Chibi `1-Kurva` (`0%` Pipa Kurus / `0%` Wrist Stick)**:
   - **Kolong Meja & Kursi Putar `3/4`**: Kaki kiri meja di `x ≈ 314`, kursi putar di `chairSeatX ≈ 488` (di dalam kolong meja, serong `~30°` ke monitor `cx ≈ 1118`) dengan z-order `roda 5-bintang + bantalan + paha masuk kolong meja` $\rightarrow$ `badan cardigan` $\rightarrow$ `sandaran punggung + tiang + armrest`.
   - **Eye-Line Match Kepala `3/4` (*Character Sheet #2*)**: Kubah bob belakang-serong utuh tanpa takik kotak; pipi putih naik ke `y ≈ 570..692` sehingga mata samping ber-*glint* dan kacamata kontras tajam di atas pipi putih menatap layar (`0%` menutupi *bezel*).
   - **Keyboard di Depan Dada, Mouse di Kanan, & Lengan Chibi `1-Kurva`**: *Keyboard* (`kbX0 = chairSeatX - 12`, `-4.5°`) di depan dada, *mouse* tepat di kanannya (`~115–130px` dari bahu), dijembatani lembar catatan kerja + pena; lengan digambar 1 kurva Bezier berisi (`rSh = 27px -> rCuff = 20.5px`, `cuff` ditarik `22px` dari telapak, `0%` batang pergelangan putih) sehingga telapak putih chibi mungil menangkup *mouse* putih secara natural.
4. **Kunci Pijakan Lantai (`+4.5`) & Mekanika Duduk 2-Tahap**:
   - Kaki tumpu terkunci pada `groundedAnkleY = -15.5 - bobY` (`holderSoleY === +4.5` sejajar roda kursi & kaki meja); gerak duduk dibagi menjadi `0.00..0.62` (menurunkan pinggul dengan kedua kaki `100%` menapak lantai) dan `0.62..1.00` (setelah duduk di bantalan kursi, sepatu chibi terangkat sedikit `~12–16` unit dari lantai).

---

## 7. Blueprint *Signature Intro Materi Motion-Text Overlay* (`createIntroTitleOverlay` & `getIntroOverlaySfxEvents`)

Digunakan **wajib** pada akhir `OPENING` menuju awal `NARASI UTAMA` (`<= 5.00 detik`, ideal `~4.85–4.95s`). Seluruh transisi adegan di bawahnya wajib **murni `smoothCrossFade` (`0%` glass wipe / partisi kolom `44px`)**, dengan kurva **After Effects Smooth Easy Ease (`cubic-bezier(0.42, 0.00, 0.18, 1.00)`)**, posisi **`100%` Dynamic Center `(960, 540)`**, **1 baris Bold (`54px`)** untuk judul ringkas atau **Bold (`54px`) + Subtitle kontekstual (`35px` Regular)** untuk judul panjang, *cascading each-character wave* bebas DOM-swap *kerning jump*, dan SFX eksklusif 6 keluarga **`Woven_SFX/`**:

```js
// Kurva After Effects Smooth Easy Ease: cubic-bezier(0.42, 0.00, 0.18, 1.00)
function cubicBezierY(x, x1, y1, x2, y2) {
  const cx = Math.max(0, Math.min(1, x));
  let t = cx;
  for (let i = 0; i < 8; i++) {
    const u = 1 - t;
    const bx = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
    const dx = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2);
    if (Math.abs(bx - cx) < 1e-5 || Math.abs(dx) < 1e-6) break;
    t = Math.max(0, Math.min(1, t - (bx - cx) / dx));
  }
  const u = 1 - t;
  return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
}
const smoothEasyEase = (p) => cubicBezierY(p, 0.42, 0.00, 0.18, 1.00);

function measureTextPx(text, fontPx, weight = 700) {
  // SVG/Canvas approximation atau DOM getComputedTextLength() untuk akurasi 100% kerning Poppins
  return text.length * fontPx * (weight >= 700 ? 0.56 : 0.51);
}

/**
 * @param {SVGSVGElement} svgRoot - Root SVG 1920x1080
 * @param {SVGGElement} stageRoot - Grup panggung adegan di bawah overlay (untuk blur 0 <-> 14px)
 * @param {SVGDefsElement} defs - <defs> untuk filter blur overlay
 * @param {{ line1: string, line2?: string, tStart: number, tEnd: number }} opts
 */
export function createIntroTitleOverlay(svgRoot, stageRoot, defs, { line1, line2 = '', tStart, tEnd }) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent = null) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    if (parent) parent.appendChild(n);
    return n;
  };
  const dur = Math.min(5.00, Math.max(3.80, tEnd - tStart)); // Hard-cap <= 5.00s
  const tEffEnd = tStart + dur;

  const flt = el('filter', { id: 'introBgBlur', x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs);
  const blurNode = el('feGaussianBlur', { stdDeviation: '0' }, flt);

  const layer = el('g', { opacity: '0', 'pointer-events': 'none' }, svgRoot);
  const scrim = el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#071024', opacity: '0' }, layer);

  // Hitung Dynamic Center (960, 540) aktual
  const videoFontPx = 106, boldFontPx = 54, subFontPx = 35, GAP = 26;
  const wVideo = measureTextPx('Video', videoFontPx, 700);
  const wL1 = measureTextPx(line1, boldFontPx, 700);
  const wL2 = line2 ? measureTextPx(line2, subFontPx, 400) : 0;
  const wTotal = wVideo + GAP + Math.max(wL1, wL2);
  const xVideoLeft = 960 - wTotal / 2;
  const xTitleLeft = xVideoLeft + wVideo + GAP;
  const cyCenter = 540;
  const yL1 = line2 ? cyCenter - 12 : cyCenter + 16;
  const yL2 = cyCenter + 38;

  const videoWordG = el('g', {}, layer);
  const videoTxt = el('text', {
    x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Poppins, sans-serif',
    'font-size': videoFontPx, 'font-weight': '700', fill: '#32B2B0', 'letter-spacing': '0.02em',
  }, videoWordG);
  videoTxt.textContent = 'Video';

  const makeEachCharLine = (text, xStart, yBase, fontPx, weight, fill) => {
    const tEl = el('text', {
      x: xStart, y: yBase, 'text-anchor': 'start', 'font-family': 'Poppins, sans-serif',
      'font-size': fontPx, 'font-weight': weight, fill, 'letter-spacing': '0.036em',
    }, layer);
    const spans = [...text].map((ch) => {
      const sp = el('tspan', { opacity: '0' }, tEl);
      sp.textContent = ch;
      return sp;
    });
    return spans; // Tanpa DOM swap -> 0% kerning jump!
  };
  const spans1 = makeEachCharLine(line1, xTitleLeft, yL1, boldFontPx, 700, '#FDFEFE');
  const spans2 = line2 ? makeEachCharLine(line2, xTitleLeft, yL2, subFontPx, 400, 'rgba(253,254,254,0.88)') : [];

  return function update(t) {
    if (t < tStart || t > tEffEnd) {
      layer.setAttribute('opacity', '0');
      blurNode.setAttribute('stdDeviation', '0');
      stageRoot.removeAttribute('filter');
      return;
    }
    const lt = t - tStart;
    const inP = smoothEasyEase(Math.min(1, lt / 0.44));
    const outP = lt > dur - 0.54 ? smoothEasyEase(Math.min(1, (tEffEnd - t) / 0.54)) : 1;
    const masterOp = Math.min(inP, outP);

    stageRoot.setAttribute('filter', 'url(#introBgBlur)');
    blurNode.setAttribute('stdDeviation', (14 * masterOp).toFixed(2));
    scrim.setAttribute('opacity', (0.50 * masterOp).toFixed(3));
    layer.setAttribute('opacity', masterOp.toFixed(3));

    // Fase Pop-Up "Video" (0.08..0.54s) -> Glide ke xVideoLeft (0.62..1.26s)
    const popP = smoothEasyEase(Math.max(0, Math.min(1, (lt - 0.08) / 0.46)));
    const glideP = smoothEasyEase(Math.max(0, Math.min(1, (lt - 0.62) / 0.64)));
    const vx = 960 + ((xVideoLeft + wVideo / 2) - 960) * glideP;
    const vScale = (0.76 + 0.24 * popP);
    videoWordG.setAttribute('transform', `translate(${vx.toFixed(2)} ${(cyCenter + 34).toFixed(2)}) scale(${vScale.toFixed(4)})`);
    videoWordG.setAttribute('opacity', popP.toFixed(3));

    // Cascading each-character wave (mulai 1.10s, selesai <= dur - 0.90s)
    const charWindow = Math.max(0.8, dur - 2.05);
    const totalChars = spans1.length + spans2.length;
    const step = totalChars > 1 ? (charWindow - 0.36) / totalChars : 0.03;
    [...spans1, ...spans2].forEach((sp, idx) => {
      const cp = smoothEasyEase(Math.max(0, Math.min(1, (lt - (1.10 + idx * step)) / 0.36)));
      sp.setAttribute('opacity', cp.toFixed(3));
    });
  };
}

export function getIntroOverlaySfxEvents(tStart, tEnd) {
  const dur = Math.min(5.00, Math.max(3.80, tEnd - tStart));
  return [
    { t: +(tStart + 0.08).toFixed(3), sfx: 'Woven_SFX/mouse-click-1.wav', gainDb: -13.5 },
    { t: +(tStart + 0.12).toFixed(3), sfx: 'Woven_SFX/fast-whoosh.wav', gainDb: -14.0 },
    { t: +(tStart + 0.62).toFixed(3), sfx: 'Woven_SFX/swish-whoosh-large.wav', gainDb: -13.5 },
    { t: +(tStart + 1.10).toFixed(3), sfx: 'Woven_SFX/keyboard-typing-realistic.wav', gainDb: -13.0, maxDur: +(dur - 1.95).toFixed(2) },
    { t: +(tStart + 1.18).toFixed(3), sfx: 'Woven_SFX/tick-sound.wav', gainDb: -15.0 },
    { t: +(tStart + dur - 0.54).toFixed(3), sfx: 'Woven_SFX/deep-whoosh.wav', gainDb: -13.5 },
  ];
}
```

---

## 8. Blueprint `createSmoothActStage` (6 Transisi Kamera/Objek/Karakter — `0%` Wipe Glass) + Koreografi Aksi Fisik (`03A` Loupe Scan & `09A` Escalation Handover)

**LARANG KERAS** `glassMullionPan`, `partWipe_` (`COL_W = 44`), maupun *hard clip seam*! Gunakan `createSmoothActStage` dengan **6 Transisi Kamera/Objek/Karakter** yang dirotasi tanpa pengulangan berurutan, dipadu **Non-Mandatory Presenter (`<= 45%` sub-babak)** dan **Rantai Aksi 3-Tahap** (*Approach → Physical Contact → Detail Focus `z = 1.38..1.58`*):

### A. 6 Mode Transisi Sinematik `createSmoothActStage` (`0%` Wipe Glass)
```js
export const SMOOTH_TRANSITION_MODES = [
  'cameraDollyPan',      // 1. Pan horizontal mulus 1920px + motion blur halus antar-ruang
  'cameraPushThrough',   // 2. Dolly-in menembus dokumen/layar fokus ke ruang adegan berikutnya
  'cameraCraneDrift',    // 3. Pedestal/crane vertikal mulus tanpa garis potong tajam
  'objectFolderPass',    // 4. Map berkas/folder foreground soft-bokeh melintas dekat lensa
  'characterWalkPass',   // 5. Siluet rekan kerja foreground bokeh melintas alami di depan kamera
  'opticalRackDissolve', // 6. Rack-focus depth-of-field blur optik lembut antar-ruang
];

// Kontrak pemakaian di build(camG, defs, idx):
// const stage = createSmoothActStage(camG, defs, '03a_' + idx, [
//   { t0: 10.05, dur: 0.52, mode: 'cameraPushThrough' }
// ]);
// const [act1, act2] = stage.slots.map((s) => s.camInner);
// Di dalam tick(lt, t): stage.update(lt);
export function createSmoothActStage(parentG, defs, tagId, transitions = []) {
  const slots = Array.from({ length: transitions.length + 1 }, () => {
    const outer = sG({ opacity: '0', display: 'none' }, parentG);
    const camInner = sG({}, outer);
    return { outer, camInner };
  });
  const fgPassG = sG({ 'pointer-events': 'none', opacity: '0' }, parentG);
  return {
    slots,
    update(lt) {
      let activeIdx = 0;
      for (let i = 0; i < transitions.length; i++) {
        if (lt >= transitions[i].t0) activeIdx = i + 1;
      }
      slots.forEach((s, i) => {
        const trPrev = i > 0 ? transitions[i - 1] : null;
        const trNext = transitions[i] || null;
        let op = i === activeIdx ? 1 : 0;
        let tx = 0, ty = 0, sc = 1;
        if (trPrev && lt >= trPrev.t0 && lt <= trPrev.t0 + trPrev.dur) {
          const u = easeInOutCubic((lt - trPrev.t0) / trPrev.dur);
          op = u;
          if (trPrev.mode === 'cameraDollyPan') tx = (1 - u) * 1920;
          else if (trPrev.mode === 'cameraCraneDrift') ty = (1 - u) * 1080;
          else if (trPrev.mode === 'cameraPushThrough') sc = 0.92 + 0.08 * u;
        }
        if (trNext && lt >= trNext.t0 && lt <= trNext.t0 + trNext.dur) {
          const u = easeInOutCubic((lt - trNext.t0) / trNext.dur);
          op = 1 - u;
          if (trNext.mode === 'cameraDollyPan') tx = -u * 1920;
          else if (trNext.mode === 'cameraCraneDrift') ty = -u * 1080;
          else if (trNext.mode === 'cameraPushThrough') sc = 1 + 0.18 * u;
        }
        s.outer.setAttribute('display', op > 0.002 ? 'block' : 'none');
        s.outer.setAttribute('opacity', op.toFixed(3));
        s.outer.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${sc.toFixed(4)})`);
      });
    },
  };
}
```

### B. Pola Interaksi Fisik Karakter–Objek (`03A` Loupe Scan) & Antar-Karakter (`09A` Escalation Handover)
1. **Loupe Document Scan (`03A` — Karakter–Objek):**
   - Karakter berjalan dari `x = 520` mendekati meja arsip `x = 830` (`walkAmt` penuh via `easeInOutCubic`), mencondongkan badan, lalu **lensa kaca pembesar (`loupeScanG`)** berpindah fisik menyapu setiap tab berkas (`scanTimes = [4.25, 5.22, 6.24, 7.35, 8.46]`, `lx = lerp(...)`, `ly = -42 - Math.sin(uStep * Math.PI) * 14`) sementara kamera *track-in* **`z: 1.18 → 1.46`**.
2. **Supervisor Escalation Walk-and-Handover (`09A` — Antar-Karakter `220–300px`):**
   - **DILARANG** dua karakter berdiri kaku berjauhan (`|xA - xB| > 750px`)! Pelapor (`rani2`) berjalan melintasi ruangan dari `x = 540` ke `x = 945` menghampiri meja atasan (`laras` di `x = 1255 → 1220`, jarak alami **`275px`**), **menyerahkan 1 map fisik tunggal (`propR: 'redFolder'` → `bindG` mendarat di atas meja `x = 1100`)**, diikuti anggukan atasan dalam *Medium Two-Shot* (`z = 1.32..1.36`).
