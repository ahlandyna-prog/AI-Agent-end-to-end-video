# Playbook Resmi: "2D Animation SOGTM Style" (`TC002_L3_KB1_LU2` & `TC002_L3_KB1_LU3` Golden Standard)

Dokumen ini adalah spesifikasi produksi wajib setiap kali pengguna memanggil `/sogtm-orchestrator-learning-video` dan mengetik **`2D animation sogtm style`** (atau memilih preset **`2D Animation SOGTM Style`** pada menu interaktif).

## 1. Referensi Kode Emas (*Golden Reference Codebase*)
Gunakan arsitektur dan komponen teruji di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU2/` dan `/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU3/` sebagai fondasi utama:
- **Engine Karakter, Pakaian Domain (`doctor`, `lab_tech`, `office_worker`), Kamera `camNull`, Stepper, & UI Primitives**: `_engine_header_lu2.js` / `_engine_header_lu3.js`
- **Koreografi Multi-Angle, Kinematika 1-Rig Utuh, Kedalaman 2.5D Non-Etalase, Akting Kolaboratif, & IK Kontak Fisik**: `_build_storyboard_v2_scenes_lu2.mjs` / `_scenes_body_lu3.js`
- **Generator Komposisi HTML Real-Time `1:1` VO Sync + Clipped Architectural Partition Wipe (`#transClipPrev/Cur`)**: `_gen_broll_html.mjs` / `_gen_broll_html_lu3.mjs` -> `broll_engine.html`
- **Renderer Paralel 1080p 30fps, Multi-Layer Catalog Foley (`-12.1 s.d. -16.5 dBFS`), Dual Vocal-Pocket EQ, & Two-Pass `-14.0 LUFS`**: `render_kb1_lu2_final_mp4.mjs` / `render_kb1_lu3_final_mp4.mjs`

---

## 2. Identitas Visual, Karakter Chibi Lineless, & Color Script Multi-Mood (`KK`)
1. **Karakter Studio Chibi-Stylized Lineless (`0% Stroke`)**:
   - Seluruh karakter (`Raka`, `Nadia`, `Atasan/Stakeholder`, staf pendukung, dan siluet `OTS`) digambar dengan bidang vektor bersih **tanpa garis tepi (`stroke: none`)**, wajah cerah `#FDFEFE`, rambut `#1F2855`, kacamata tipis kontekstual, dan **skala kepala konsisten `'normal'` (`0.255`)** di seluruh adegan.
   - **Lip-Sync Khusus Narator Utama (`Raka`) & Disiplin Karakter Figuran (`0%` Lip-Sync)**: Hanya karakter narator utama (`Raka`) yang menggerakkan mulut mengikuti amplop RMS `60 Hz` dari file Voice Over (`window.__VO_ENV`). Saat adegan analogi/ilustrasi menampilkan tokoh figuran seperti Dokter (`doctor`), Pegawai Lab (`lab_tech`), atau Karyawan Kantoran umum (`office_worker`), bedakan pakaian & atributnya secara tegas dari `Raka` (jas lab + stetoskop, seragam tunik + ID *lanyard*, kemeja + dasi + rompi tanpa kacamata) dan kunci `isSpeaking = false` (**`0%` *lip-sync***).
2. **Navigasi *Progress Stepper* Sudut Kiri Atas (`1..N`)**:
   - Tampilkan lencana progres ringkas `drawStepProgress(env.ui, activeStep, doneThrough)` di kiri atas (`x = 54, y = 44`) yang menyorot tahapan materi aktif (mis. langkah `1..6`) dan bertransformasi menjadi batu pijakan / pilar jembatan sintesis di babak akhir.
3. **Color Script Atmosferik Multi-Mood (`KK`) + Keseimbangan Ruang Terang**:
   - Ubah temperatur warna latar dan sorot lampu secara terarah mengikuti emosi narasi:
     - *Pendakian / Pembuka Fajar*: `#163552` -> `#275778` dengan sorot emas `#F4B942`.
     - *Ruang Strategi / Operasi Terang*: Padukan ~`25–35%` adegan ruang arsitektural terang/hangat (`#E6F2FA` / `#1A3860`) di sela ~`65–75%` panggung atmosferik gelap-kontras (`#0B203F` Cyan Vault, `#1E0F29` Plum/Crimson Crisis Lamp, `#070D22` Starry Observatory, `#1C2747` Warm Boardroom) agar mata penonton tetap segar sepanjang durasi `5+` menit.
4. **Zona Aman Bawah Bersih (`y = 850..1080`)**:
   - Kosongkan area bawah `y = 850..1080` untuk subtitle eksternal LMS secara default (atau pasang *Burn-In Caption* CapCut `#057A7C` `55%` terkalibrasi `25.5px` hanya bila diminta eksplisit oleh pengguna).

---

## 3. Sinematografi Edukasi Tenang (*Calm 2–3 Keyframe Camera Drift*, Variasi Staging Natural, & `0%` Vertigo / Motion Sickness)
**DILARANG KERAS** membuat pergerakan kamera hiperaktif yang membuat penonton pusing (seperti *Whip Step-Tracking* melompat-lompat `1 -> 2 -> 3` antar-kartu, *Crash Zoom*, *Dutch Tilt `rot != 0°`*, atau *Camera Shake*)!
1. **Kurva Kamera Tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `rot = 0.0°` Level Horizon)**:
   - Pada setiap *scene* atau *sub-act*, gunakan kurva kamera **2–3 keyframe `easeInOutCubic` yang mengalir sangat tenang dan stabil (`z = 0.98..1.08`, `Δcx <= 45px`)** pada `applyActCam` dan `KEYS[st.id]` (tanpa *mid-scene camera reset*).
   - Biarkan urutan kemunculan kartu satu per satu (`popCardUniform` + `revealSeqChildren`) dan arah tunjuk/tatapan karakter (`30fps` kontinu `easeInOutCubic`) yang memandu mata penonton membaca seluruh kartu/poin materi (`1..3` atau `1..8`) secara utuh di layar yang tenang.
2. **Per-Act Cross-Dissolve (`applyActCam` + `smoothUnderOp >= 0.48s`)**:
   - Saat satu blok memiliki 2–3 *sub-act* berbeda latar/sudut (mis. `B01`: *Studio Wide* $\rightarrow$ *`90° Top-Down` Meja Arsitek* $\rightarrow$ *Papan 6 Langkah & 1 Halaman*; atau `B12`: *Rumah Kinerja* $\rightarrow$ *Medium Shot Gerobak Bakso Warga $\rightarrow$ Smooth Track-Out Lingkungan*), tempatkan tiap *sub-act* di grup `act*` tersendiri dengan kamera `applyActCam` masing-masing dan transisikan menggunakan `smoothUnderOp(uToNext)` (`>= 0.48s` `easeInOutCubic`) agar panggung yang keluar tidak pernah tersentak oleh kamera babak berikutnya.
3. **Kedalaman 2.5D Halus & Keterbacaan Data `100%` Tajam**:
   - Gunakan bokeh lembut hanya pada latar belakang jauh atau siluet latar depan (`OTS`), sedangkan **seluruh kartu data, teks, dan karakter utama wajib `100%` tajam (`blur = 0.0px`)** sepanjang penjelasan materi.
4. **8 Pola Staging & Sudut Kamera Natural yang Dirotasi Tanpa Membuat Pusing**:
   1. **Studio / Architectural Wide-to-Medium Stage (`B01 1a`, `B04`, `B05` Pattern)**: Panggung studio/ruang kerja tenang dengan metafora fisik utama di tengah (kanvas arsitek, timbangan kuningan 5 beban, gerbang target) diapit karakter yang berinteraksi aktif.
   2. **Animated Shallow-DoF Over-The-Shoulder (`OTS` — `B02 2b` Pattern)**: Karakter pengamat di latar depan membelakangi kamera (tengkuk chibi ringkas, gerakan bernapas + mengangguk lembut) menghadap papan strategi dan rekan bicara yang `100%` tajam di *midground*.
   3. **`90°` Overhead Top-Down Architect Drafting Table (`B01 1b`, `B03 3a`, `B07` Pattern)**: Kamera tegak lurus `90°` dari atas meja kayu arsitek melihat blueprint/8 bagian rangkuman 1 halaman, dengan aktor top-down (`drawTopDownActor`) atau tangan `2-Bone IK` menunjuk secara halus.
   4. **Two-Zone Authority Corridor Split (`B08 8a` -> `8b` Magnifying Loupe Pattern)**: Dua ruang kerja berdampingan (*Ruang Tim: Putuskan Sendiri* vs *Ruang Pimpinan: Perlu Persetujuan*) dipisahkan pilar kuningan tengah, diikuti *sub-act* kaca pembesar (*magnifying loupe*) pada kalimat pembuka keputusan.
   5. **Structured 3-Card Comparison & Problem-Solution Bays (`B10b/10c` & `B11` `LU 2` Parity Pattern)**: Untuk perbandingan 3 disiplin *Lakukan vs Hindari* (`B10b/10c`) atau 6 *Kendala $\rightarrow$ Solusi* (`B11`), gunakan 3 kartu stasiun/perbandingan terstruktur yang bersih dan sejajar (`DISIPLIN #01..03 • LAKUKAN ✓`, `JEBAKAN #01..03 • HINDARI ✗`, `KENDALA #01..06 -> TERATASI ✓`) dengan karakter terbingkai rapi di meja masing-masing.
   6. **Architectural 2-Floor Backend Cutaway & Rear-View Ocular Portal (`B07`/`B10` `LU 2` Pattern)**: Potongan gedung 2 lantai atau karakter tampak belakang (`rear-view`) dengan *zoom-in* hening menembus `<clipPath>`.
   7. **Natural Neighborhood Medium Shot $\rightarrow$ Smooth Track-Out $\rightarrow$ Roofline Slide-Wipe Outro (`B12 12b` Pattern)**:
      - Buka *sub-act* penutup dari **Medium Shot (`z = 1.92`)** pada aktivitas warga yang hidup (mis. penjual & pembeli di gerobak *Bakso & Mie Ayam* di bawah lampu jalan hangat, warga berjalan di trotoar, mobil melintas), lalu lakukan **Smooth Track-Out (`z: 1.92 -> 1.00`, `easeInOutCubic` selama `2.45s`)** menyingkap deretan 4 rumah lingkungan sore hari sementara latar rumah memburam lembut (`blur: 0 -> 3.6px`) dan ke-4 karakter muncul berjalan santai (`walkFreq = 3.35–3.60`) sambil melambai hangat.
      - Munculkan kapsul solid **`Sampai Jumpa!`** melalui **Vertical Slide-Wipe (`<clipPath>` di atas garis atap `y = 216`)** sehingga papan seolah-olah terbit mulus dari balik atap rumah tanpa memantul/pop kasar.

---

## 4. Jeda Napas Intro/Outro `3,50 Detik` & Ritme Pemeriksaan Fisik
1. **Jeda Pembuka (`INTRO_VISUAL_PAD = 3.50s`)**: Berikan aksi visual pembuka tanpa suara narator selama `3.0–5.0 detik` (standar `3.50s`) di awal `B01` lengkap dengan foley fisik halus (langkah kaki, ketukan tongkat, lipatan peta) sebelum kata VO pertama dimulai.
2. **Jeda Penutup (`OUTRO_VISUAL_PAD = 3.50s`)**: Setelah kata VO terakhir selesai di blok penutup, kunci mulut seluruh karakter tertutup rapat, tampilkan lambaian tangan hangat + *camera pull-back* hening selama `3.50 detik` bersama satu kapsul solid **`Sampai Jumpa!`** (`stroke: none`, tanpa daftar rangkuman atau teks kode modul).
3. **Jeda Aksi Pemeriksaan (`0.55–0.85s`)**: Sisipkan jeda napas alami antar-klausa saat karakter membuka ransel, memutar turet lensa, mengetok stempel, atau menyerahkan map rekomendasi.

---

## 5. Realisme Anatomi, Kinematika Kontak `2-Bone IK`, Occlusion Tas `2-Layer`, & Anti-AI-Slop
1. **Aturan Mutlak Anti-Leher-Patah (*Zero Broken-Neck Anatomy*)**:
   - **DILARANG** menampilkan kepala tampak depan (2 mata simetris) di atas badan yang mencondong miring ke samping untuk mengintip alat. Gunakan profil samping murni (1 lensa kacamata + garis hidung) atau pola **Tampak Belakang (`Rear-View`) + Portal Zoom (`B10`)**.
2. **Kinematika Tongkat / Alat Pijakan (`solvePolePlantIK` — `0.0 px` Slip)**:
   - Saat karakter mendaki atau bertumpu pada tongkat/tuas (`sebagai pijakan`), hitung posisi bahu -> siku -> genggaman tangan dengan **perpotungan 2-lingkaran (`2-Bone IK`)** sehingga ujung tongkat menancap presisi di atas batu pijakan (`0.0 px` selip) saat tubuh terdorong naik, lalu terangkat mengayun maju ke pijakan berikutnya.
3. **Interaksi Tangan Masuk ke Dalam Tas/Wadah & Isi Terlihat Jelas (`2-Layer Split Occlusion`)**:
   - Tempatkan tas dekat di samping karakter (`jarak <= 45–50 px`), gambar mulut tas terbuka lebar dalam perspektif `3/4`:
     - **Layer Belakang (`bagBackG` — di belakang tangan depan)**: Rongga gelap mulut tas + minimal **3 item bekal berbeda warna & bentuk** yang langsung dikenali mata (mis. *Kotak Bekal Emas*, *Botol Air Sian*, *Kotak P3K Putih*).
     - **Layer Tengah**: Lengan & telapak tangan depan karakter yang bergerak turun masuk ke dalam mulut tas, sementara lengan belakang bertumpu natural di lutut/samping agar tidak menghalangi pandangan ke isi tas.
     - **Layer Depan (`bagFrontG` — di depan tangan depan)**: Dinding depan tas dengan lekukan mulut berbentuk huruf `U` sehingga pergelangan tangan tampak benar-benar terbenam di dalam tas.
4. **Disiplin Prop Kontekstual, Z-Order Pakaian (`findGarmentInsertRef`), & Prop Inspeksi/Serah Terima di Layer Teratas**:
   - Setel `withTablet: false, withClipboard: false, withPhone: false` sebagai **default wajib** di setiap *scene*; hanya aktifkan prop genggam pada *scene* yang narasinya memang membahas benda tersebut.
   - **DILARANG KERAS** menggambar prop genggam + bulatan putih "jari palsu" melayang di grup koordinat dunia (`env.hero`) terpisah dari lengan karakter.
   - **Z-Order Pakaian Kustom & Alat Inspeksi (`LU3 S13` Pattern)**: Selalu sisipkan pakaian tambahan (`coat`, `cardigan`, `tunic`, `vest`) **sebelum** lengan depan melalui `findGarmentInsertRef(charObj, torsoEl)` agar tidak menutupi `Rarm.el`/`Larm.el`. Untuk alat inspeksi seperti **kaca pembesar tegak (`attachMagnifierProp`)**, pasang langsung di dalam `hand.el` DAN promosikan lengan pemegangnya ke urutan paling atas `torso.el` (`torso.el.appendChild(arm.el)`). Untuk map/buku serah terima antar-karakter (`HASIL LAB`, `ANGGARAN`, `REKOMENDASI`), letakkan grup prop di urutan paling depan (`env.hero`) **di atas telapak tangan kedua karakter** dengan jari pembungkus bezel.
5. **Kinematika 1-Rig Karakter Kontinu (*Zero Clone-Swap*), Furnitur Ruangan Solid Sejak `00:00`, & Tatapan `3/4` Fokus Kerja (`LU3 S01` Pattern)**:
   - **Furnitur Fisik Hadir Utuh Sejak `lt = 0.00s` (`opacity = 1`)**: Meja instrumen/kantor, mikroskop, kursi putar, meja kerja, monitor, lampu meja, dan cangkir wajib sudah berdiri kokoh sejak detik `0.00s` (tidak boleh memudar masuk dari udara kosong di belakang karakter yang sudah berdiri atau saat kamera melakukan *pan* masuk ke ruangan baru).
   - **Larangan Mutlak *Multi-Clone Opacity Swap***: Saat satu tokoh berpindah dari berdiri menerima dokumen $\rightarrow$ menoleh $\rightarrow$ berjalan $\rightarrow$ duduk $\rightarrow$ mengetik, gunakan **1 instance rig karakter tunggal** dari awal hingga akhir *scene*:
     - **Putaran Wajah & Kacamata `3/4` Parametrik (`g ∈ [-1, +1]`)**: Interpolasi mulus `easeInOutCubic` (`0.50–0.60s`) pada `exL = -23 + 13.5g`, `exR = 23 + 13.5g`, `rxL/R = 6.55 ± 0.85g`, lebar/posisi lensa & gagang kacamata, alis, kelopak kedip, serta mulut (`13.5g`).
     - **Duduk Terkunci di Lantai (`0.0px` Slip) & Tatapan Bergantian**: Tekuk paha & betis berlawanan arah (`thigh.r = -76° * uSit`, `shin.r = +76° * uSit`, `foot.r = 0`) disertai `root.y = 86 * (1 - Math.cos(thighRad))` ke bantalan kursi putar di layer belakang karakter, letakkan meja berkolong terbuka (*open knee-well*) di layer depan lutut, angkat lengan bawah `-9.5° * uSit` agar tangan mengetik bersih **di atas** daun meja, dan arahkan pandangan wajah `3/4` bergantian secara halus antara dokumen di penyangga meja dan layar monitor.
6. **Kartu Perbandingan Terstruktur (`LU 2` Parity — `B10b/10c` & `B11`), Label di Atas Aset, & Akting Kolaboratif (`30fps` Kontinu)**:
   - **Kartu Perbandingan Terstruktur**: Untuk merangkum 3 poin *Disiplin Lakukan vs Jebakan Hindari* (`B10b/10c`) atau 6 *Kendala $\rightarrow$ Solusi* (`B11`), gunakan 3 kartu stasiun terstruktur yang bersih dan sejajar dengan karakter di meja masing-masing sehingga audiens dapat membandingkan ketiganya sekaligus tanpa kamera perlu melompat-lompat (*zero whip step-tracking*).
   - **100% Continuous `30fps` Biomechanical Motion**: Seluruh gerak karakter (`actDirChar`), napas, putaran kepala `3/4`, kedipan mata, dan gestur tangan wajib dihitung secara kontinu pada `30fps` penuh (`easeInOutCubic` `0.65–1.05s`, **dilarang** memakai `Math.floor(lt * 15) / 15` *on twos* yang membuat gerakan patah-patah).
   - **Label di Atas Aset & Akting Kolaboratif (*Zero Passive Bystander*)**: Letakkan kapsul teks label secara konsisten **di atas** masing-masing aset, dan pastikan rekan kerja (`Nadia` / `Teknisi` / `Pimpinan`) berinteraksi aktif tanpa berdiri patung.

---

## 6. Komposisi Kartu `100% Zero-Overlap`, Bebas Kurung Siku `[ ]`, Transisi Partisi `<clipPath>`, & Arsip Melengkung (`B14` Standard)
1. **Kalibrasi Ukuran Font, Padding Kartu Multi-Kolom, & Bebas Kurung Siku Mentah `[ ]`**:
   - Untuk kartu perbandingan 2 kolom (lebar per kolom `~360–380 px`), batasi ukuran teks isi maksimal **`24–25 px`** (`Poppins SemiBold`, `letter-spacing: 0.034em`) dengan maksimal `18–20 karakter` per baris sehingga tersisa **padding horizontal lega `40–65 px`** di kiri dan kanan teks, dilengkapi garis pembatas sub-judul dan `<clipPath>` *Track Matte*.
   - **Dilarang** menampilkan kurung siku teknis mentah pada kapsul teks layar (`[7]`, `[1]`, `[ASUMSI]` $\rightarrow$ tulis bersih `7. Keputusan ↑ 1. Temuan` atau `ASUMSI`).
2. **Larangan Asap/Partikel di Atas Teks**:
   - Jangan pernah memunculkan `fxSmokePoof` atau partikel kabut di tengah kotak teks; gunakan pendaran tepi luar (*outer glow*) atau denyut lembut pada lencana nomor kartu.
3. **Jarak Aman Karakter (`60–110 px`) & Animasi Simpan ke Rak Samping**:
   - Jaga ruang kosong minimal **`60–110 px`** antara tepi kartu utama, karakter (`Raka`/`Nadia`), dan rak status samping (`LOLOS QC`).
   - Saat menyimpan kartu yang sudah diperiksa ke rak arsip di belakang karakter, **dilarang** menggeser bayangan kartu melintasi wajah/tubuh karakter; animasikan lencana kapsul ringkas **melengkung tinggi melewati atas kepala karakter (`y <= 250 px`)** dan mengunci `1:1` tepat ke slot rak yang bersangkutan.
4. **Transisi Antar-Adegan Partisi Ruang Terpotong `<clipPath>` & Invalidate Cache Frame `Scene N+1`**:
   - Pada transisi geser ruang (`pushRight` / `pushDown` / `pushUp`), wajib memotong `prevStage` dan `curStage` secara presisi pada koordinat kolom partisi `44px` (`#transClipPrev` & `#transClipCur`, keduanya `opacity = 1.000` dengan `horizonY`, `cy`, dan `z` identik agar lantai menyambung `0.00px` tanpa *double-exposure*).
   - Setiap kali merevisi `Scene N`, **WAJIB** menghapus `f_00000..f_00024.jpg` + `seg_{N+1}.mp4` milik `Scene N+1` agar transisi merender ulang *state* terbaru `Scene N`.

---

## 7. Audit Programatik Timing SFX `1:1` (`V = B + P`), Katalog Foley Berlapis, & Kalibrasi Kehadiran SFX (`-12.1 s.d. -16.5 dBFS` · `-14.0 LUFS`)
1. **Wajib Ekstrak Timestamp dari Offset Aktual Scene (`lt = P + t0`)**:
   - Apabila sebuah scene menggunakan offset jeda masuk (`const P = 0.90..1.10; const V = B + P;`) lalu memicu elemen dengan `REV(..., V + t0)`, maka setiap cue SFX di `SCENE_SFX_MAP` **wajib menambahkan `+ P` (`lt = P + t0`)** dan diverifikasi secara programatik terhadap kode scene agar `0.00s` meleset (*zero early/late SFX drift*).
2. **Atmosfer Ruang Terukur (`-34.5 dBFS` Indoor / `-27.8 dBFS` Outdoor) & Katalog Foley Taktil Berlapis**:
   - **Jangan** memasang *low-mid sine drone* berlumpur, dan **dilarang** memasang `lowpass <= 5.5 kHz` atau redaman bus ganda (`volume=-3.8dB`) yang menenggelamkan SFX.
   - Padukan rekaman foley organik nyata dari `SFX_OneShots_Studio_SOGTM/Woven_SFX/` (`add-sfx` / MCP `woven-sfx`) dan `SFX_OneShots_Studio_SOGTM/katalog_sfx.txt` (`0.0 ms` *onset-trimmed*, `scipy.signal.resample_poly`, **0% osilator sintetis robotik & 0% pengulangan sampel tunggal metronomik**):
     1. `Card Pop Organik Berlapis` (`Woven_SFX/dull-thud.wav` tipis + `Woven_SFX/pop-hand.wav` / `Pop @adobebasics.mp3`, `-11.2 dBFS` pre-ducking) untuk kartu & pill utama,
     2. `Sub-Pop Round-Robin` (rotasi `Woven_SFX/pop-hand.wav` `0.95x/1.03x` $\leftrightarrow$ `Woven_SFX/message-pop-reply.wav` $\leftrightarrow$ `This One @adobebasics.wav`, `-12.6 dBFS`) untuk sub-item beruntun bebas efek *machine-gun*,
     3. `Check Validation Berlapis` (`Woven_SFX/camera-shutter-1-shot.wav` lembut + `Bing @adobebasics.wav`, `-12.4 dBFS`) untuk validasi `✓`,
     4. `Cross Alert Berlapis` (`Woven_SFX/dull-thud.wav` + `06_SFX_Cross_Alert_Gap.wav`, `-12.6 dBFS`) untuk celah/anomali `✗`,
     5. `Real Human Multi-Finger Keyboard Phrase` (`Woven_SFX/keyboard-typing-realistic.wav` / `keyboard-typing.wav` frasa manusia asli + `Woven_SFX/mouse-click-1/2.wav`, `-14.2 dBFS`) saat karakter duduk mengetik atau teks diketik di layar,
     6. `Round-Robin Real Footsteps + Cloth Rustle` (`Footstep_11/15/18.wav` `-14.2 dBFS`) pada langkah kaki & duduk kursi karakter,
     7. `3-Layer Folder/Binder Settle` (`Woven_SFX/dull-thud.wav` + `paper 12` + `Paper Flip 1`, `-11.6 dBFS`) pada serah terima & peletakan dokumen,
     8. `Mechanical Lock / Shutter / Film-Advance / Slide` (`Woven_SFX/camera-analog.wav`, `Woven_SFX/camera-shutter-release.wav`, `Woven_SFX/tick-sound.wav`, `lock 1`, `wheel_helm_turn`, `-12.6..-13.4 dBFS`),
     9. `Partition Wipe Organic Swoosh` (`Woven_SFX/swish-whoosh-large.wav` / `Main Swoosh` ber-*panning* `+0.24 -> -0.24` `-14.6 dBFS` + `Woven_SFX/camera-shutter-1-shot.wav` khusus transisi partisi antar-adegan — **tetap `0%` SFX pada seluruh kamera zoom dalam adegan**).
   - Terapkan **Dual Vocal-Pocket Parametric EQ Carve** (`-3.2 dB @ 620 Hz` `Q=1.15` + `-2.0 dB @ 2150 Hz` `Q=1.35` + *high-shelf* `+1.2 dB @ 6500 Hz`), *Stereo Pan* (`-0.28..+0.28`), *Sidechain Ducking* musikal `~4.0 dB` (`threshold=0.072:ratio=2.20:attack=12:release=170`) sehingga puncak SFX saat VO aktif mendarat tegas di **`-16.5 s.d. -12.0 dBFS`** (`max_volume ≈ -12.1 dB`, `mean_volume ≈ -42.5 dB`), dan Two-Pass `loudnorm=I=-14.0:TP=-1.0:LRA=11`.
