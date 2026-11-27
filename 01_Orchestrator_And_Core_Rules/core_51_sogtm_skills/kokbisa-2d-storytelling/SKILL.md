---
name: kokbisa-2d-storytelling
description: "Style Guide & Production SOP resmi untuk produksi video pembelajaran 2D Animation (Kok Bisa Style) di Studio."
---

# Style Guide & Production SOP: 2D Animation (Kok Bisa Style)

Skill ini mendefinisikan **Standar Operasional Prosedur (SOP) & Panduan Gaya Visual** untuk memproduksi video edukasi dan pembelajaran bergaya **2D Animation (Kok Bisa Style)** berdasarkan bedah teknis *frame-by-frame* atas empat referensi resmi *Kok Bisa?*:
1. *"Gimana Rasanya Hidup di Zaman Akhir Kekaisaran Rusia?"* (`https://youtu.be/7illxKXueNI`)
2. *"Di Mana Negara yang Paling Enak Buat Tinggal?"* (`https://youtu.be/xXnlvhn6r_k`)
3. *"Seberapa Aman Data Center AI Sebenarnya?"* (`https://youtu.be/-fZjTdzehVQ`)
4. *"Bikin Gambarmu Hidup! Bagian 2, Tutorial Puppet & Path di Adobe After Effects"* (`https://youtu.be/xUKNbX00_Q8` — Enrico Jonathan, Creative Lead *Kok Bisa?*)
yang dipadukan dengan standar kualitas Studio SOGTM (`1080p/720p 30fps`, `-14.0 LUFS`, Native `:4173` `[CC]` `#057A7C`).

---

## 1. Empat Pilar Teknis & Estetika Utama

### 1.1 Gaya Visual, Character Design, & Tekstur (Visual & Animation Style)
1. **Flat Vector Lineless (`0% Outline Stroke`) dengan Tekstur Painterly Halus**:
   - Seluruh objek, karakter, dan latar digambar menggunakan bidang geometri *flat vector* tegas **tanpa garis tepi hitam (`stroke: none`)**.
   - Pemisahan antar-bidang mengandalkan kontras *value* (terang-gelap), gradasi lembut (*soft-brush shading*), serta tekstur *paper/noise grain* halus (`3–5% opacity`) dan sapuan kuas lingkungan (*snow/dust/smoke*).
2. **Desain Karakter Proporsi *Chibi-Stylized* (`1:2` s.d. `1:2.5` Head-to-Body Ratio)**:
   - Kepala membulat agak besar untuk menonjolkan keterbacaan ekspresi dari jarak jauh, mata titik gelap ekspresif dengan alis tebal yang bergerak dinamis, pipi kemerahan (*blush/cold-air tint*), serta siluet kostum/atribut ikonik yang langsung membedakan peran tokoh (mis. bangsawan/manajer vs pekerja/pelanggan).
   - **Varian Karakter Simbolik (*Countryball / Icon-Avatar*)**: Saat menjelaskan interaksi makro antar-institusi, divisi, atau negara, gunakan representasi bola simbolik berbendera/berikon dengan mata ekspresif agar konsep abstrak yang rumit menjadi instan dipahami.
3. **Palet Warna Mood-Driven (Kontras Suhu Warna)**:
   - Gunakan kontras suhu warna untuk membedakan kondisi naratif:
     - **Zona Masalah / Krisis / Tekanan**: *Cold Slate Blue* (`#1E293B`), *Desaturated Navy* (`#0F172A`), & *Crimson Danger* (`#DC2626`).
     - **Zona Drama / Puncak Konflik**: *Blood Red* (`#991B1B`), *Ash Grey* (`#CBD5E1`), & *Amber Spark* (`#F59E0B`).
     - **Zona Solusi / Analogi / Harapan**: *Warm Gold* (`#FBBF24`), *Teal Clairvoyance* (`#0D9488`), & *Cream Parchment* (`#FEF3C7`).
4. **Teknik Pergerakan Animasi (*3-Pin Curved Puppet Walk `xUKNbX00_Q8` + 1-Rig `3/4` Continuous Locomotion + 5-Layer Acting + Secondary Particle Loop*)**:
   - **3-Pin Curved Puppet Walk & Limb Mesh (`Hip -> Knee -> Ankle` & `Shoulder -> Elbow -> Wrist`, `Legacy Engine + Expansion 50`)**:
     - Jangan pernah menggerakkan kaki hanya dengan rotasi lurus kaku dari poros pinggul (yang membuat kedua kaki tampak seperti dua tiang paralel kaku). Gunakan **3-Pin Curved Bezier Leg Mesh (`ch.__puppetLegRig`)** dengan pipa tungkai lengkung kontinu (`<path d="M hipX hipY Q ctrlX ctrlY ankleX ankleY" stroke-linecap="round">`) dan sepatu bersol putih yang berotasi mengikuti garis singgung pergelangan kaki.
     - Saat berjalan (`0.5s` / 15-frame stride + `F9 Easy Ease` `easeInOutCubic`), pangkal pinggul mengumpul di dekat garis tengah panggul (`hipX = lerp(±21, ±5 * d, wEnv)`) sehingga kedua tungkai **bersilangan membentuk siluet `X`**. Pada fase *Passing/Swing*, lutut menekuk ke depan (`kneeX = +15 * d`) dan pergelangan kaki terangkat tinggi ke belakang (`ankleY = -14 - 24px`, `shoeDeg = +32°`), sementara lengan berayun berlawanan fase (*menyilang sama kaki*) dan `body` memantul vertikal (`root.y`).
     - Saat berhenti berdiri (`wEnv -> 0`), ke-3 pin `(Hip, Knee, Ankle)` kembali mulus ke posisi berdiri sejajar pada **1 instance rig `3/4` tunggal (`mkDirActor`)** + *Continuous 2.5D Parametric Head/Gaze Turn (`setCharGaze25D`)* (**DILARANG KERAS** menukar `opacity` antara rig samping tipis dan rig depan lebar!).
   - **Character-Driven Narrative Storytelling (*Show, Don't Tell*)**:
     - Terjemahkan setiap klausa naskah VO menjadi situasi nyata sehari-hari di mana tokoh mengalami masalah di lingkungan kerjanya (meja kerja penuh telepon berdering & berkas, diskusi meja strategi, gedung pelanggan 5 divisi, bilik pengadaan tertutup) dan menerapkan solusinya secara nyata — **DILARANG** hanya menaruh karakter berdiri pasif di samping papan gelap raksasa.
   - **Tiga Arah Jalan, Auto-Orient Motion Path, & Sudut Kamera Karakter**: Kuasai *Side/3-4 Walk*, *Front Walk Toward Camera* (*vertical bounce* + *foreshortening* + *Z-scale*), *Rear-View Walk Away* menuju pintu *backlit*, *Pen Tool Motion Path + Auto-Orient* ($\theta = \text{atan2}(y', x')$), *First-Person Character Hand/Document POV*, serta *Single/Two-Shot OTS*.
   - **5-Layer Character Acting**: (1) *Eye Grammar* (`● ●` fokus/kaget, `^ ^` antusias, `ㅡ ㅡ` lelah), (2) *Dynamic Brows + Dark Forehead Gloom Gradient & Sweat Drop* saat tertekan, (3) *Contextual Mouth Shapes*, (4) *Spine Posture* (*upright* vs *C-curve slouch*), dan (5) *Prop-Driven Hand Gestures* (`easeInOutCubic`, `eye blink` setiap `2.5–4.0s`).
   - **Frame-by-Frame Secondary Action**: Efek api berkobar, uap menyembur, partikel kilau/*sparkles* pada sorot cahaya jendela, dan asap mengepul berjalan terus-menerus (*ambient loop*) agar layar tidak pernah mati (*zero dead-frame*).

---

### 1.2 Sinematografi & Komposisi Kedalaman Ruang (3-Plane 2.5D Multiplane)
Setiap adegan wajib disusun minimal dalam **3 lapisan kedalaman Z-depth**:
1. **Lapisan 1 — *Foreground Silhouette (FG)* (`z-near`, Gaussian Blur `4–8px`)**:
   - Siluet objek gelap atau partikel di tepi kiri/kanan bawah (mis. bahu kerumunan, dedaunan, tumpukan berkas, tepi meja) yang bergerak *parallax* `1.35x–1.60x` lebih cepat dari kamera untuk menciptakan efek mengintip (*voyeuristic framing*).
2. **Lapisan 2 — *Midground Action Stage (MG)* (`z-zero`, `100% Sharp Focus`)**:
   - Panggung utama tempat karakter berakting, objek metafora bekerja, dan teks kunci berada. Ditempatkan mengikuti *Rule of Thirds* atau *Center Hero Framing* saat momen klimaks.
3. **Lapisan 3 — *Background Atmosphere (BG)* (`z-far`, Soft Focus + Vignette)**:
   - Arsitektur ruangan/lanskap, tekstur langit, dan sorot cahaya atmosferik (*volumetric god-rays / spotlight*) yang bergerak lambat `0.55x–0.75x`.
4. **Variasi Shot Size & Camera Angle Kontekstual**:
   - **Wide Establishing Shot (WS)**: Membuka lokasi/konteks baru dengan partikel atmosfer.
   - **Medium Shot (MS) / Over-The-Shoulder (OTS)**: Menunjukkan interaksi karakter dengan sistem/dokumen.
   - **Extreme Close-Up (ECU)**: Memperlihatkan ekspresi mata panik, jarum indikator merah, atau detail kunci.
   - **Low Angle (Sudut Rendah)**: Digunakan saat menampilkan otoritas besar, beban masalah raksasa, atau sistem yang menekan.
   - **High Angle / Bird's-Eye View**: Digunakan saat memperlihatkan skala sistem keseluruhan, peta alur, atau posisi karakter yang terpojok.

---

### 1.3 Pergerakan Kamera Virtual & Transisi Antar-Adegan
1. **Continuous Slow Dolly-In / Pull-Back (`1.00x -> 1.12x` atau sebaliknya)**:
   - Kamera hampir selalu bergerak perlahan mendekati subjek (*Slow Push-In*) saat narator membangun tensi cerita, atau mundur (*Pull-Back Reveal*) untuk memperlihatkan skala masalah yang jauh lebih besar dari dugaan awal.
2. **2.5D Multiplane Parallax Pan / Truck**:
   - Saat kamera bergeser horizontal (`Kiri -> Kanan`) mengikuti alur proses, lapisan *Foreground*, *Midground*, dan *Background* bergeser dengan kecepatan berbeda sehingga tercipta ilusi ruang tiga dimensi.
3. **Depth-Integrated Typography, Rounded Comic Bubble Chat (`#FFFFFF`, `0% Stroke`), & Depth-Blurred Definition Cards**:
   - Judul babak atau angka dampak **tidak ditempel datar sebagai overlay biasa**, melainkan diletakkan **di belakang siluet karakter/objek *Midground*** atau di atas latar adegan yang di-*blur* halus (*Rack-Focus Depth-Blur Definition Card*, `Gaussian Blur ~10–12px` + `dimming ~35%`).
   - **Rounded White Comic Bubble Chat (`drawKokBisaBubbleChat`)**: Gunakan balon percakapan/pikiran putih membulat (`#FFFFFF`, `stroke: none`, ekor segitiga lengkung menunjuk ke kepala tokoh) berisi `1–4 kata` ekspresif dengan tipografi tebal gelap (`#15254E` / `#1E293B`), serta integrasikan teks informasi langsung pada objek dunia cerita (*diegetic signage*: plang bangunan, dokumen POV, papan tulis, *lower-third ticker* berita).
4. **Enam Transisi Sinematik Menyambung (*Zero Rough-Cut Jar*)**:
   - Gunakan (1) *Macro-to-Micro Object/Document Zoom-Through* (menembus kertas/pintu masuk ke mekanisme di dalamnya), (2) *Progressive 2–3 Panel Split-Screen Expansion* dengan jalur koneksi putus-putus, (3) *Rack-Focus Depth-Blur Transition*, (4) *Directional Motion-Blur Streak / Whip-Pan* untuk perbandingan skala, (5) *Foreground Object / Graphic Shape Wipe*, atau (6) *Per-Act Cross-Dissolve* atmosferik yang halus (`>= 0.48s`).

---

### 1.4 Visual Storytelling, Metafora Fisik, & Pacing Retensi Tinggi
1. **Struktur Narasi 5-Babak dengan *Cold Open Dramatis***:
   - **Babak 1 — *Cold Open / In Medias Res* (`00:00–00:35`)**: Jangan langsung membuka dengan definisi teori! Buka dengan skenario nyata/dramatis yang memancing empati dan rasa penasaran (*"Bayangkan Anda berada di..."*), diakhiri pertanyaan kunci (*"Kok bisa sampai begini?"*).
   - **Babak 2 — *Title Bumper Singkat* (`2.5–3.5 detik`)**: Identitas visual singkat sebagai jeda napas sebelum masuk ke bedah materi.
   - **Babak 3 — *Akar Masalah lewat Metafora Fisik Sehari-hari***: Terjemahkan konsep abstrak yang kompleks menjadi **benda fisik sehari-hari yang mudah dibayangkan** (contoh di video referensi: *kekaisaran yang penuh masalah diibaratkan sebagai **Panci Presto** yang terus dipanaskan tanpa katup uap hingga meledak*; atau di konteks korporat: *Gunung Es Keluhan Pelanggan*, *Pipa Layanan Tersumbat*, *Timbangan Beban Kerja*).
   - **Babak 4 — *Eskalasi Rantai Sebab-Akibat (Domino Effect)***: Tunjukkan bagaimana Faktor A memicu Faktor B lalu meruntuhkan Faktor C menggunakan komposisi progresif atau *split-screen*.
   - **Babak 5 — *Resolusi / Kesimpulan & Pertanyaan Reflektif Penutup***: Rangkum pelajaran inti dalam 1 visual kuat dan tutup dengan kalimat reflektif yang hangat.
2. **Ritme Pergantian Visual (*Visual Beat Pacing* `2.0–3.5 Detik`)**:
   - Setiap `2.0–3.5 detik` (setiap klausa kalimat VO), wajib ada perubahan visual di layar: baik berupa kemunculan elemen baru (`revealOneByOne`), perubahan gestur karakter, pergeseran kamera, maupun pergantian shot agar mata penonton terus terikat.
3. **Sinkronisasi Audio-Visual (*Sonic Anchoring* `-14.0 LUFS`)**:
   - Setiap perubahan visual disertai penegas akustik yang halus di bawah VO: *soft whoosh* pada transisi ruang, *bubble/marimba pop* pada kemunculan ikon metafora, serta *ambient foley* kontekstual (desis uap panci presto, deru angin, detak jam, atau ketikan keyboard) yang telah di-*ducking* rapi di bawah vokal utama.

---

## 2. Checklist Wajib Produksi (SOP Gate Sebelum Render Final)

Sebelum menyerahkan Storyboard atau Video MP4 bergaya **2D Animation (Kok Bisa Style)** kepada pengguna, pastikan seluruh 8 poin SOP ini terpenuhi:
- [ ] **SOP-01 (Cold Open Hook)**: Adegan pertama (`Shot 01`) membuka cerita dengan situasi konkret/pertanyaan pemicu rasa ingin tahu, bukan definisi teks kaku.
- [ ] **SOP-02 (Chibi Lineless 0% Stroke)**: Karakter menggunakan proporsi `1:2`–`1:2.5` *lineless vector* tanpa garis tepi hitam kasar, lengkap dengan ekspresi mata/alis yang hidup.
- [ ] **SOP-03 (3-Plane 2.5D Depth)**: Setiap shot memiliki pemisahan jelas antara *Foreground* (blur/siluet), *Midground* (tajam), dan *Background* (atmosferik).
- [ ] **SOP-04 (Analogi Metafora Fisik)**: Minimal 1 konsep abstrak utama diterjemahkan menjadi mekanisme objek fisik (mis. *Panci Presto*, *Gunung Es*, *Jembatan di Atas Jurang*, *Pipa & Katup*).
- [ ] **SOP-05 (Depth-Integrated Label)**: Teks judul/kata kunci (`1–3 kata`) terintegrasi di dalam kedalaman panggung (tidak menutupi wajah karakter, `0% overlap`).
- [ ] **SOP-06 (2.0–3.5s Visual Beat)**: Tidak ada frame statis yang diam lebih dari `3.0 detik` tanpa gerakan kamera atau aksi sekunder.
- [ ] **SOP-07 (CapCut Subtitle `#057A7C`)**: Bila mode *Burn-In Subtitle* aktif, gunakan kotak `#057A7C` `55% opacity`, `Poppins SemiBold`, `cx = 50%`, `cy = 86.53%`.
- [ ] **SOP-08 (Broadcast Audio `-14.0 LUFS`)**: Jalur VO + Foley/Pop SFX telah melewati *Vocal-Pocket EQ Carve* (`-2.5 dB @ 640 Hz`), *Sidechain Ducking* (`4–5.5 dB`), dan normalisasi `-14.0 LUFS`.
