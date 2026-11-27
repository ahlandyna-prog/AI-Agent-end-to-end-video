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
