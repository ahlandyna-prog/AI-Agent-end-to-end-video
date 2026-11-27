# Pelatih Referensi MotionClone (`:4319`) & Otak Taste Anti-AI-Slop (`Claude Video Kit`)

Dokumen ini adalah pedoman wajib bagi [`sogtm-orchestrator-learning-video`](../SKILL.md) untuk:
1. **Menyerap kemampuan gerakan kamera, parallax, ritme editing, dan gaya visual dari video referensi mana pun** melalui **MotionClone** (`/Users/macbookpro/Downloads/Programatic Video - SOGTM/MotionClone`, server lokal `http://127.0.0.1:4319`), dan
2. **Menanamkan *Art-Director Taste*, kecerdasan sinematografi, serta menghilangkan *AI Slop*** menggunakan intisari murni **Claude Code Video Toolkit** (`/Users/macbookpro/Downloads/Programatic Video - SOGTM/claude-code-video-toolkit`).

---

## 🛡️ Pengunci Hierarki Anti-Rancu (*SOGTM Precedence Lock*)

Agar tidak pernah terjadi tabrakan aturan:
1. **Standar Emas Studio SOGTM Selalu Menang Mutlak (*Priority #1*)**:
   - Tipografi `Poppins` dengan **`letter-spacing` positif (`+0.032em` s.d. `+0.048em`)** selalu mengalahkan aturan *negative tracking* bawaan gaya Swiss-flat, kecuali pengguna secara eksplisit memilih *override* referensi eksternal di `master-video-editor`.
   - Elemen identitas resmi SOGTM (*Karakter Chibi Lineless `0% stroke` `TC002_L3_KB1_LU2`*, *3-Plane DoF*, *1-Layer Soft Shadow*, *Progress Stepper `1..N`*, *CapCut Subtitle `#057A7C 55%`*, dan *Watermark Telkom CorpU `[WM]`*) **tidak pernah diblokir** oleh daftar anti-slop umum.
2. **Satu-Satunya Muara Produksi & Review Akhir Tetap `SOGTM Studio Development (:4173)`**:
   - `MotionClone (:4319)` murni berperan sebagai **Mikroskop & Pelatih Referensi Hulu (*Upstream Reference Trainer*)**, dan `claude-code-video-toolkit/tools/` murni berperan sebagai **Pemeriksa Kualitas Lokal (`Rp 0`)** di belakang layar. Jangan pernah menaruh file proyek/render pengguna di dalam folder repo `MotionClone/` maupun `claude-code-video-toolkit/`.

---

## PILAR 1 — Melatih Kamera, Animasi, & Editing dari Referensi via **MotionClone (`:4319`)**

Saat pengguna memberikan video referensi atau selesai menjalankan rekonstruksi di `http://127.0.0.1:4319/?workspace=1`:

### 1. Ekstraksi Rumus Kamera & DNA Visual Terukur
Jalankan skrip ekstraktor resmi skill ini:
```bash
# Lihat daftar proyek referensi di MotionClone/data/
python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/sogtm-orchestrator-learning-video/scripts/extract_motionclone_dna.py" list

# Ekstrak rumus camNull, rasio parallax, ritme cut, dan palet dari job terbaru atau ID spesifik
python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/sogtm-orchestrator-learning-video/scripts/extract_motionclone_dna.py" extract latest

# Bila video referensi > 120 detik, potong otomatis per 115 detik agar siap masuk MotionClone
python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/sogtm-orchestrator-learning-video/scripts/extract_motionclone_dna.py" slice "/path/referensi.mp4" --out-dir "/path/potongan_ref"
```

### 2. Cara Menerjemahkan DNA MotionClone ke Kode Produksi SOGTM
1. **Gerakan Kamera (`sogtm_camNull_3key`)**:
   - Ambil hasil konversi `z`, `cx`, `cy` (`1920×1080`) dari `extract_motionclone_dna.py` sebagai titik tolak `KEYS[st.id]` pada pengendali `camNull`:
     - `PORTAL_ZOOM_IN` (`scale >= 1.85x`, kurva `poly4.in`) $\rightarrow$ Gunakan untuk transisi menembus objek/lensa/layar (*tanpa SFX Whoosh pada intra-scene zoom*).
     - `MACRO_TO_WIDE_PULL_OUT` (`scale < 0.60x`, kurva `expo.out`) $\rightarrow$ Buka dari detail dekat lalu tarik mundur menyingkap skala sistem/dunia utuh (pola khas *Kok Bisa*).
     - `TRUCK_HORIZONTAL` $\rightarrow$ Kunci `cy` tetap konstan, interpolasi spasial `lerp` lurus + temporal `easeInOutCubic`.
2. **Rasio Kedalaman 2.5D (`parallax_speed_ratio`)**:
   - Terapkan rasio kecepatan geser yang terukur (misal `1.21x`–`1.65x` antara *foreground/midground* terhadap *background*) pada panggung 3-lapis SOGTM (`bgFar`, `bgMid`, `hero`).
3. **Ritme Cut & Jendela Aksi Cepat (`temporal_rhythm`)**:
   - Ikuti kepadatan *cut* (`avg_segment_s`) dan letakkan perubahan babak visual tepat pada jeda klausa `VO_*.json`.

---

## PILAR 2 — Otak *Art-Director Taste*, Sinematografi, & Penangkal *AI Slop*

### 1. 14 Hukum Penangkal *AI Slop* (*Off-by-Default Kill-List*)
Kecuali diminta eksplisit oleh *style* referensi pengguna, **DILARANG** memunculkan ciri khas video generik buatan AI berikut:
1. Latar gelap kosong (*dark navy/black void*) dengan bola cahaya/partikel mengambang tanpa konteks materi.
2. *Glow*, *neon*, atau gradasi ungu-biru (*mesh gradient*) dekoratif tanpa sumber cahaya nyata.
3. Deretan kotak kosong tanpa hirarki/ikon/konteks (*plain empty text boxes*) — sebaliknya, **Kartu Perbandingan Terstruktur bergaya `LU 2` (`B10b/10c` Disiplin Lakukan vs Jebakan Hindari, `B11` Kendala $\rightarrow$ Solusi, & `B07` 8 Bagian Rangkuman 1 Halaman)** yang memadukan karakter aktif di meja masing-masing, lencana nomor, ikon vektor kustom, dan kemunculan bertahap `popCardUniform` + `revealSeqChildren` **100% DISETUJUI** karena memberikan kejelasan kognitif tinggi tanpa membuat mata penonton pusing.
4. Semua elemen muncul serentak atau semuanya memakai *fade + slide-up* yang persis sama di setiap adegan.
5. Judul/teks yang terus bergoyang, membesar-kecil, atau mengambang (*idle creep/pulse*) setelah selesai mendarat.
6. Elemen UI yang membal berlebihan (*bouncy spring* pada form/tabel serius).
7. Bingkai sudut *viewfinder* / *HUD readout* palsu di pojok layar yang tidak punya fungsi cerita (kecuali preset `pin06` dipilih).
8. Pembuka klise khas AI di naskah (*"Di era modern yang serba cepat ini..."*, *"In today's fast-paced landscape..."*, *"delve"*, *"game-changer"*, atau rentetan tanda pisah `—`). Untuk teks bahasa Inggris/publik, uji dengan:
   ```bash
   ~/.local/bin/uv run --directory "/Users/macbookpro/Downloads/Programatic Video - SOGTM/claude-code-video-toolkit" tools/copy_lint.py --text "<kalimat>"
   ```

### 2. Empat Prinsip *Art-Director Taste* (`video-design` + `narrative-patterns`)
1. **Open on the Result, Not the Title (15 Detik Pertama)**:
   - Jangan membuka video dengan slide judul statis atau daftar bab yang dibacakan. Tampilkan langsung fenomena/masalah/hasil nyata di 15 detik pertama yang memancing rasa ingin tahu (*Discovery Arc*: *Kondisi Awal → Solusi Tambal Sulam → Titik Balik Masalah → Solusi Akar*).
2. **Warna Mengikuti Babak Cerita (*Colour by Narrative Act*, Bukan Ganti Tiap Scene)**:
   - Gunakan maksimal **2–3 atmosfer warna latar** dalam satu video yang **hanya berganti ketika babak cerita berubah** (misal Babak 1 *Masalah*, Babak 2 *Bedah Sistem*, Babak 3 *Solusi*), dengan perbedaan terang-gelap (*lightness luminance*) yang tegas antar-babak bersebelahan agar *cut* bersih tanpa efek berkedip.
3. **Satu Fokus Dominan & Satu Aksen Aktif (*One Dominant Thing + One Data Accent*)**:
   - Dalam setiap *frame*, hanya boleh ada **1 pusat perhatian utama**. Warna aksen utama (`#057A7C` / `#5CE1E6` atau aksen brand) hanya menyala pada batang grafik, angka, atau simpul yang **sedang diucapkan narator detik itu**; data pendamping memakai warna netral solid (jangan pernah memakai warna transparan tanggung di atas latar berwarna karena tampak kusam/kotor).
4. **Latar dari Struktur Subjek (*Ground from the Subject*)**:
   - Jika latar polos terasa kosong, jangan menghias dengan bentuk abstrak acak. Gambar garis struktur tipis (`10–16%` opasitas tinta) dari bentuk asli topik bahasan: kisi kalender untuk penjadwalan, lajur tiket untuk CRM, kontur peta untuk wilayah, atau penomoran baris untuk kode — dan kosongkan di belakang teks agar keterbacaan tetap nomor satu.

### 3. Fisika *Motion Craft*, Rasio Pegas $\zeta$, & Kunci Kata `cue()`
1. **Ease Sesuai Peran Gerak (*Ease-by-Role* @ 30fps)**:
   - **Kedatangan (*Arrival*)**: ekor panjang melambat halus (`expo.out` / `cubic-bezier(0.16, 1, 0.3, 1)`, `10–18 frame`).
   - **Kamera & Perubahan Bidang Warna**: mulus dua arah (`easeInOutCubic`).
   - **Keluar (*Exit*) & *Portal Zoom-Through***: berakselerasi bersih (`poly4.in`, durasi keluar **`40–50%` lebih singkat** dari durasi masuk, misal `18f` masuk $\rightarrow$ `9–10f` keluar).
   - **Stagger Overlap `30–50%`**: elemen berikutnya mulai bergerak saat elemen sebelumnya baru `30–50%` selesai (`1–2 frame` antar-item daftar, `2–4 frame` antar-kata).
2. **Rasio Redaman Pegas ($\zeta = \frac{\text{damping}}{2\sqrt{\text{stiffness}\cdot\text{mass}}}$)**:
   - $\zeta = 1.0$ (`damping: 20` pada `stiffness: 100, mass: 1`): **Wajib untuk UI/Form/Tabel** (0% membal).
   - $\zeta = 0.70\text{–}0.85$ (`damping: 14–17`): **Kartu & Objek Utama** (mantap, berwibawa).
   - *Opacity* dan warna **dilarang membal** (`overshootClamping: true`).
3. **Judul Tenang Setelah Mendarat & Rumus Waktu Baca**:
   - Begitu teks selesai mendarat, kunci **100% diam tajam**.
   - Teks yang harus dibaca wajib tampil minimal **`0.5 detik + (0.3 detik × jumlah_kata)`**, ukuran teks penting di `1080p` wajib **`>= 28px`** (batas baca layar HP), maksimal 2 baris yang dipenggal manual sesuai frasa (tanpa 1 kata yatim/*orphan* sendirian di baris ke-3).
4. **Transisi Sebab-Akibat (*Causal Transitions*)**:
   - Setiap transisi antar-babak wajib memiliki pemicu visual di layar: *Zoom menembus tombol/lensa*, *Kartu membesar menjadi panggung berikutnya*, *Carry-across* (hasil adegan A mengecil menjadi komponen di adegan B), atau *Partisi Arsitektural `<clipPath>`*.
5. **Kunci Frame ke Kata Narasi (`cue('kata')`) untuk UI Tutorial & Grafik**:
   - Pada simulasi aplikasi (**Format 5**) dan grafik (**Format 3**), ikat setiap waktu klik kursor, ketikan *field*, dan sorotan batang grafik langsung ke kata di `VO_*.json` (pola `lib/components/cues.ts` di `claude-code-video-toolkit`), lalu periksa *still frame* tepat di detik klik sebelum merender video penuh agar ujung kursor tidak pernah meleset akibat *zoom* kamera.

---

## PILAR 3 — Evaluasi Mandiri *13-Pass Juror Critique* & Audit Forensik Lokal (`Gate 4`)

Sebelum menyerahkan hasil render kepada pengguna, jalankan pemeriksaan berlapis berikut:

1. **Tes Mata Juri (*Juror Contact-Sheet Check*)**:
   - Buat *contact sheet* adegan tenang dan uji cepat: (a) **Tes 1 Detik** — apakah langsung terlihat 1 fokus utama per gambar? (b) **Tes Squint Lightness** — apakah pergantian babak jelas kontras terangnya? (c) **Tes Variasi Komposisi** — pastikan tidak ada 3 *scene* berturut-turut dengan tata letak identik, dan (d) **Tes Tanpa Suara** — apakah rangkaian gambar tetap bercerita jelas meski audio dimatikan?
2. **Deteksi *Sub-Area Beku ("Motion That Stops Dead")*, *Black Gaps*, & Loudness (`tools/qc.py`)**:
   ```bash
   ~/.local/bin/uv run --directory "/Users/macbookpro/Downloads/Programatic Video - SOGTM/claude-code-video-toolkit" \
     tools/qc.py --render "/path/ke/Video_Final_1080p.mp4"
   ```
   - Memastikan tidak ada bagian layar (mis. klip B-Roll) yang bergerak `>= 3s` lalu membeku mati `>= 2s` sementara elemen lain masih jalan, bebas *black gap* `>= 0.5s`, dan audio tepat `-14.0 LUFS`.
3. **Verifikasi Optik Presisi SFX-ke-Gerak `<= 0.10s` (`tools/sync_check.py` — bila memakai klip gerak/foley kunci)**:
   ```bash
   ~/.local/bin/uv run --directory "/Users/macbookpro/Downloads/Programatic Video - SOGTM/claude-code-video-toolkit" \
     tools/sync_check.py --video "/path/ke/Video_Final_1080p.mp4" --cues "/path/ke/sync-cues.json"
   ```
   - Gunakan `kind: "peak"` untuk gerakan puncak, `"impact"` untuk benda mendarat/stempel berhenti, dan `"onset"` untuk benda yang mulai diangkat dari meja.

---

## PILAR 4 — 20 Hukum *Anti-Generic AI & Programmatic Animation* (*Simay Ezer Pekcan `Happy Souls Alive` × Emily Wallace `Passport Rush` Blender+AI Pipeline*)

Untuk memastikan setiap video yang dihasilkan Studio SOGTM (baik 2D Programmatic Canvas/SVG, 3D Blender + Google Flow, Collage, maupun Hybrid) memiliki jiwa artistik khas dan **0% terlihat generik / AI slop**:

### A. 10 Hukum Fondasi Gaya, Aset, Cadence, & Oklusi (*Happy Souls Alive Workflow*)
1. **Reusable Style Prefix & Filter *Anti-Texture-Drift* (*Think Ahead to Video*)**:
   - Ekstrak DNA sapuan kuas, bahasa bentuk (*shape language*), *shading*, dan tekstur permukaan dari referensi kurasi menjadi 1 baris **Reusable Style Prefix** (mis. `"hand-painted gouache folk-editorial, dry-brush texture, flattened geometric silhouettes"` atau token resmi *Chibi Lineless Telkom CorpU*).
   - **Tolak Tekstur Mikro Latar yang Terlalu Padat**: Jangan memakai tekstur dinding/latar berfrekuensi tinggi yang akan berenang/berkedip (*temporal drift*) saat kamera bergerak; gunakan siluet geometris tegas, tekstur sapuan kering/kertas yang stabil, dan detail wajah yang bersih.
2. **Rantai *Turnaround Style-Mother* Antar-Karakter**:
   - Bangun lembar *turnaround* karakter utama (`Front`, `Side`, `Back`, `Close-Up Portrait`) terlebih dahulu, lalu **wajib gunakan lembar karakter utama tersebut sebagai `@Style Reference` induk** saat merancang seluruh karakter pendukung agar bahasa bentuk, proporsi, dan tekstur 100% satu dunia.
3. **Isolasi Prop Kompleks & Koreksi Tangan (*Hand-Refinement in Stills*) Sebelum Animasi**:
   - Untuk properti yang berinteraksi rumit dengan pakaian/tubuh (mis. atribut pada pakaian, peralatan teknis, atau kartu pop-up 3D), buat **aset prop terisolasi** terlebih dahulu dan perbaiki detail siluet/posisinya di gambar statis (*still surgery / Photoshop hand-refinement*) sebelum masuk ke penganimasian video.
4. **Kontrak Eksplisit `= [ROLE] SOURCE OF TRUTH` & `CAMERA PATH ONLY`**:
   - Saat menggabungkan beberapa referensi, tulis pembagian tugas tiap aset secara eksplisit: pisahkan mana yang menjadi `CHARACTER IDENTITY SOURCE OF TRUTH`, `ENVIRONMENT SOURCE OF TRUTH`, `PROP DESIGN SOURCE OF TRUTH`, `STARTING GARMENT SOURCE OF TRUTH`, dan **`CAMERA PATH ONLY`** (*"No character design, texture, or lighting is drawn from this asset; it supplies only the exact arc, radius, pacing, and occlusion timing"*).
5. **Satu Aksen Jenuh Fokal (*One Saturated Accent*) + Frasa Pencahayaan Kinetik-Emosional**:
   - Jaga palet ruangan tetap teduh/harmonis sehingga **hanya 1 objek/data fokal utama yang memiliki saturasi tinggi** (mis. kain merah utama, taksi kuning cerah, atau aksen `#5CE1E6` / `#057A7C` pada elemen yang sedang dibahas VO). Sertakan frasa ritme gerak dan suasana batin (*"natural craft rhythm, minimal body movement, quiet contemplative mood"*) untuk mengarahkan jatuh bayangan dan *color grading*.
6. **Pemetaan Spasial Blok Warna 3D Previs (`@previs01`) ke Aset Final**:
   - Bangun tata letak komposisi menggunakan blok 3D berwarna kontras (3D Stage / Blender Greybox / Floor Plan `FP_*.png`), lalu petakan tiap aset ke blok warna spesifik (*"replace the mannequin with @tailor; place @poster on the foreground wall at frame right represented by the large green block in @previs01, matching its perspective and lighting"*).
7. **Picture-Plane Texture Lock & Disiplin Cadence (`100% Continuous 30/60fps` pada Rig 2D Programatik vs `On Twos` Khusus Hand-Drawn Stop-Motion)**:
   - Kunci grain/tekstur kuas agar **diam relatif terhadap bidang layar (*held static to the picture plane*)**.
   - **PERINGATAN KRITIS (`Zero 15fps Stutter pada Rig 2D SVG/Canvas`)**: Pada video **2D Programmatic Animation (`2D Animation SOGTM Style` `LU 2`/`LU 3`)**, **DILARANG KERAS** menerapkan kuantisasi `15fps` (`Math.floor(lt * 15) / 15` / *acting on twos*) atau *whip camera step-tracking*! Seluruh karakter, kepala 2.5D, dan gestur lengan pada 2D SVG/Canvas **WAJIB bergerak mulus pada `30/60fps` penuh (`easeInOutCubic` `0.65–1.05s`)** di atas kamera yang tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `rot = 0.0°`). Cadence *on twos* hanya berlaku untuk generasi video *stop-motion/hand-painted* eksternal.
8. **Mid-Gesture Departure State (Dilarang Mulai dari Pose Patung Beku)**:
   - Setiap *Start Keyframe* atau awal *scene* wajib menangkap karakter **di tengah gestur kerja aktif (*a mid-gesture moment already in motion — not a frozen single pose*)** atau *genuine hold* yang sadar ruang, bukan A-pose kaku.
9. **Rantai Aksi Mikro Per-Detik (`0.0–10.0s` Micro-Labor Action Chain) yang Berlanjut Melewati Cut**:
   - Pecah akting karakter menjadi **5–6 tahapan kerja mikro spesifik berdurasi `0.3s–2.0s`** yang tidak berulang, dan pastikan di detik terakhir (`9.0–10.0s`) **aksi masih berlangsung melewati titik potong (*gesture caught mid-motion as the shot ends, labor visibly ongoing past the cut*)**.
10. **Oklusi Pilar Arsitektural Latar Depan (*3D Foreground Pillar Wipe*) untuk *Seamless Continuous Camera Move***:
    - Tempatkan pilar/kusen/dinding latar depan di lintasan kamera (`Occlusion 1 @ 2.5–3.5s`, `Occlusion 2 @ 6.0–7.0s` pada 3D/Flow, atau partisi `<clipPath>` `44px` & siluet `fgBokeh 1.45x` pada 2D Canvas). Sembunyikan titik potong (*cut*) antar-klip tepat saat pilar menutupi 100% pandangan kamera untuk menyatukan beberapa klip menjadi satu gerakan kamera *long-take* tanpa putus!

### B. 10 Hukum Presisi Fisika, Kamera, & Akting Mikro (*Emily Wallace `Passport Rush` Blender+AI Pipeline*)
11. **Konversi Objek Cepat ke *3-Band 3D Vehicle/Prop Sheet* Saat Tekstur Cat Air Rusak di Gerak Cepat**:
    - Tekstur cat air (*watercolor*) sangat indah untuk latar/lingkungan, tetapi mudah hancur (*break down*) pada objek utama yang bergerak cepat. Untuk kendaraan atau prop aksi cepat, konversi desain cat airnya menjadi **Lembar Referensi 3D 3-Band Vertikal yang Bersih** (`TOP BAND: front 3/4 view`, `MIDDLE BAND: top-down orthographic plan view`, `BOTTOM BAND: pure side profile at hub height`) agar volumenya tetap stabil di kecepatan tinggi.
12. **Aset Mutasi Status Kontinuitas (*State-2 Damaged/Modified Asset*) & Isolasi VFX di Latar Putih**:
    - Jika sebuah objek berubah bentuk di tengah cerita (mis. kendaraan sebelum vs. sesudah atap terbuka/rusak), jangan meminta model video mengarang kerusakannya; buat **aset referensi Status-2 tersendiri** dari `@Image 1` dengan kerusakan asimetris yang meyakinkan. Untuk efek visual (asap/ledakan/partikel), buat bentuk dasar tajam di atas **latar putih polos (`#FFFFFF`)**, beri *hand-texture pass* agar menyatu dengan gaya lukisan film, baru masukkan ke adegan akhir.
13. **Hukum Anti-Konflik Referensi Visual (*Visual Target Frame Overrides Text Costume Prompt*)**:
    - **Gambar referensi kamera selalu mengalahkan teks prompt!** Jika teks menulis *"memakai headphone putih di leher di setiap frame"*, tetapi gambar `@Target Frame` lupa menampilkan headphone tersebut, model akan menghapus headphone itu. Pastikan **100% aksesoris kunci (`headphones`, kacamata, tanda pengenal, sabuk) hadir secara visual di setiap `@Target Frame`** sebelum merender video.
14. **Kunci Blocking Frame Pertama dengan Koordinat Layar `(x%, y%)` & Derajat Lensa (`OPTICS FOV`)**:
    - Hilangkan tebakan komposisi dengan mencantumkan **sudut pandang lensa dalam derajat + tinggi kamera dalam meter** (mis. `ULTRA WIDE 107°, camera 0.5 m away at seat-cushion height angled steeply up` vs `NORMAL 47°, chest height, dead level symmetrical` vs `84° low road-level 25 cm above asphalt`) serta **koordinat posisi `(x%, y%)`** elemen kunci pada *First Frame* (`head at x 48% / y 22%`, `seatbelt tongue at x 28% / y 68%`, `buckle at x 82% / y 78%`).
15. **Lima Kunci Fisika & Ruang (`GEOMETRY LOCK`, `SEAT LOCK`, `CAMERA RIG LOCK`, `3-STAGE INERTIA LOCK`, `WHEEL/SHADOW LOCK`)**:
    - **`GEOMETRY & SEATING LOCK`**: Tetapkan posisi kursi secara mutlak (mis. *Right-Hand Drive*: pengemudi `FRONT-RIGHT`, penumpang `REAR-LEFT`, `FRONT-LEFT` kosong/diagonal) dan jaga penumpang di dalam kabin **1 stop lebih gelap dari jendela luar** (terbaca lewat siluet & postur tanpa lampu wajah palsu).
    - **`CAMERA RIG LOCK`**: Jika kamera menempel pada kendaraan/objek bergerak, nyatakan kamera **terbaut kaku ke bodi (*hard-mounted to the body*)** — ikut menukik saat mengerem, bergetar saat selip, dan berhenti mendadak di *frame* yang sama persis tanpa mengambang sendiri.
    - **`3-STAGE INERTIA & SUSPENSION REBOUND LOCK`**: Pecah pengereman/benturan menjadi 3 tahap fisika nyata: (1) *Brake Bite (`~0.15s`)* — roda mengunci, hidung menukik, objek tak terikat terlempar dalam `2–3 frame`; (2) *Inertia Skid (`~0.40s`)* — meluncur maju ~1 panjang mobil dengan ban terkunci berasap; (3) *Dead Stop & Rebound (`~0.25s`)* — suspensi depan tertekan dalam, ban memipih, lalu **memantul naik 1x (*one rebound*) sebelum rata**. Roda wajib terus berputar sesuai laju dan bayangan kontak wajib menempel di permukaan jalan.
16. **Sekuens 2-Shot Terkontrol dengan *Motion-Matched Cut* (`SEG 1` $\rightarrow$ `MATCH CUT` $\rightarrow$ `SEG 2`)**:
    - Saat menyambung dua sudut kamera (baik dalam 1 generasi multi-segmen `0.0–1.5s` + `1.5–4.0s` maupun antar-shot di timeline), gunakan **Motion Match**: gerakan di akhir Shot 1 (mis. mata melirik lebih dulu diikuti putaran kepala ke kanan menuju sabuk kedua) **wajib langsung diteruskan momentum dan kecepatannya** di frame pertama Shot 2 (tangan langsung meraih sabuk tersebut tanpa jeda atau *reset* niat).
17. **Hierarki *Successive Motion* & *2-Frame Secondary Lag* (12 Prinsip Animasi Terukur)**:
    - Terapkan urutan sendi organik: **bahu memimpin $\rightarrow$ lengan mengikuti $\rightarrow$ tangan tiba paling akhir**; saat kepala menoleh, **tatapan mata (*eye saccade*) mendahului kepala, dan rambut mengayun `2–3 frame` di belakang kepala** dengan sedikit *overshoot* sebelum tenang. Tarik kamera agak mundur di Blender previs jika aksi cepat terlalu dekat agar siluet seluruh manuver terbaca utuh.
18. **Tata Bahasa Akting Wajah Asimetris (`FACIAL PERFORMANCE` — Smooth `0.65–0.85s easeInOutCubic` pada Rig 2D SVG vs `2–3 Frame` pada Generasi 3D/Stop-Motion)**:
    - **Larang Senyum Default AI**: Nyatakan emosi secara tegas (*"quietly frightened throughout; she never smiles at any point — mouth corners never turned up in any frame"*).
    - **Asimetri Wajah & Disiplin Transisi Ekspresi**: Dorong hanya **1 fitur wajah per ketukan** dengan bentuk **selalu sedikit asimetris** (satu alis sedikit lebih tinggi, mulut sedikit tertarik ke satu sisi, plus *catchlight* terang di mata). Pada **Rig Karakter 2D Programatik SVG/Canvas (`actDirChar` `LU 2`/`LU 3`)**, transisikan ekspresi wajah secara **mulus selama `0.65–0.85s` (`easeInOutCubic` pada `30/60fps` penuh — DILARANG `2-frame` snap yang terasa patah-patah)**; sedangkan perubahan `2–3 frame` hanya digunakan pada prompt generasi video *stop-motion / 3D Google Flow* eksternal.
19. **Cahaya Terkunci ke Dunia, Bukan Mengikuti Wajah (*World-Fixed Light & Traveling Terminator*)**:
    - Kunci posisi matahari/lampu utama pada koordinat dunia (*"The light is fixed to the world, not to the subject. It never rotates to follow a face or body"*). Saat karakter bergerak atau terlempar, **biarkan batas terang-gelap (*warm-to-cool terminator*) dan *rim light* berjalan melintasi wajah dan tubuhnya**, dipadu berkas cahaya *Tyndall volumetric* di udara serta pantulan hangat (*warm bounce*) dari jalan/lantai ke bagian bawah dagu dan kursi.
20. **Fokus pada Rantai Sebab-Akibat Kinetik Langsung & *Diegetic SFX Only (`No Music`)* saat Generasi**:
    - Hindari meminta model video menebak fisika pasif tidak langsung yang rumit (seperti pegangan atap lepas sendiri murni karena inersia tanpa ditarik); gunakan **rantai aksi kinetik langsung yang jelas urutan waktunya**. Selalu kunci `No music — diegetic sound only` pada generasi klip agar stem audio bersih dari musik AI dan siap di-*mixing* secara presisi dengan `Woven_SFX` / `katalog_sfx.txt` (`-14.0 LUFS`).
