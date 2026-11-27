# Kitab Sinematografi Studio SOGTM: 4-Dimensi Shot Size, Komposisi Naratif, Camera Angle, & Camera Movement (`2D Canvas/SVG` × `3D Blender/Flow`)

Dokumen ini adalah referensi wajib bagi **Director (`Sutradara`)**, **Director of Photography (`DoP`)**, **`agent-storyboard-director`**, dan **`agent-broll-animator`** di dalam [`/sogtm-orchestrator-learning-video`](../SKILL.md) dan [`/master-3d-animator`](../../master-3d-animator/SKILL.md).

> **Kontrak Wajib Sinematografi Edukasi Tenang (*Calm Educational Cinematography Guardrails — `0% Vertigo / Motion Sickness`*)**:
> 1. **Kurva Kamera Tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `rot = 0.0°`) pada Video Pembelajaran 2D**:
>    - Pada video pembelajaran (`2D Animation SOGTM Style`, *Explainer*, *Infografis*), kamera di dalam satu *act/scene* **WAJIB bergerak sangat tenang dengan 2–3 keyframe `easeInOutCubic` (`z = 0.98..1.08`, `Δcx <= 45px`)**.
>    - **DILARANG KERAS** melakukan *Whip Step-Tracking* (melompat-lompat `1 -> 2 -> 3` antar-kartu di dalam 1 papan), *Dutch Tilt (`rot != 0°`)*, *Crash Zoom*, *Dolly Zoom Vertigo*, *Whip Pan*, atau *Handheld Shake* karena membuat mata penonton pusing dan merusak fokus belajar!
> 2. **Biarkan Elemen Visual & Gestur Karakter yang Memandu Mata**:
>    - Gunakan kemunculan kartu satu per satu (`popCardUniform` + `revealSeqChildren`) dan arah tunjuk/tatapan karakter (`30/60fps` kontinu `easeInOutCubic`) untuk memandu mata penonton membaca kartu `1 -> 2 -> 3` di atas panggung yang stabil.
> 3. **Perpindahan Sudut Kamera Hanya Lewat Cross-Dissolve Sub-Act (`applyActCam` + `smoothUnderOp >= 0.48s`) atau Partisi `<clipPath>`**:
>    - Variasikan *Shot Size* & *Camera Angle* secara natural antar-babak (*Wide/Medium Studio*, *`90° Top-Down` Meja Arsitek*, *`50mm OTS` Boardroom*, *2-Room Authority Split*, *3-Card Comparison Bays*, *Neighborhood Medium Shot $\rightarrow$ Smooth Track-Out*) tanpa pernah menyentak kamera di tengah pembacaan teks.

---

## 1. Dimensi 1 — *Type of Shot* Berdasarkan Ukuran Bingkai (*Shot Size* & Rumus `z / cy` di 2D/3D)

| Kode & Nama Shot Size | Proporsi Subjek vs Ruang | Fungsi Naratif & Psikologis | Implementasi Teknis di 2D SOGTM (`1920×1080`) & 3D Lensa |
| :--- | :--- | :--- | :--- |
| **`EWS / ELS`**<br>*Extreme Wide Shot* | Subjek sangat kecil (`< 12%` tinggi layar); lanskap/gedung mendominasi penuh. | *Establishing shot* lokasi makro, skala sistem raksasa, atau isolasi karakter di tengah masalah besar. | `charScale = 0.28..0.38`, `z = 0.82..0.92`, `5-Plane Parallax` aktif penuh, lensa `14mm–18mm`. |
| **`VWS`**<br>*Very Wide Shot* | Subjek mulai dikenali (`~20–30%` tinggi layar), namun arsitektur ruang masih mendominasi. | Memperlihatkan hubungan spasial karakter dengan keseluruhan lantai kerja, pabrik, atau dermaga. | `charScale = 0.45..0.55`, `z = 0.94..1.00`, lensa `20mm–24mm`. |
| **`WS / LS / FS`**<br>*Wide / Full Shot* | Tubuh subjek utuh dari kepala hingga kaki dengan *headroom* & *footroom* lega. | Menampilkan aksi fisik utuh (berjalan, mendaki, membawa kargo, postur tubuh penuh). | `charScale = 0.75..0.90`, `z = 1.00`, kaki berpijak presisi di lantai (`0.0px` slip), lensa `24mm–28mm`. |
| **`MLS / MWS`**<br>*Medium Long / Knee Shot* | Memotong dari sekitar lutut hingga atas kepala (*Cowboy Shot*). | Ideal saat gestur tangan yang memegang alat/dokumen di pinggang DAN ekspresi wajah harus terbaca bersamaan. | `z = 1.16..1.24`, `cy` dikunci di sekitar dada-perut (`y ≈ 560`), lensa `35mm`. |
| **`MS`**<br>*Medium Shot* | Membingkai dari pinggang ke atas. | Standar dialog kasual, presenter *Talking Head*, dan interaksi meja kerja yang seimbang. | `z = 1.28..1.38`, `cy` di dada (`y ≈ 480`), latar `bgMid` mulai bokeh (`blur: 2.5px`), lensa `35mm–50mm`. |
| **`MCU`**<br>*Medium Close Up* | Membingkai dari dada/bahu ke atas. | Menangkap perubahan ekspresi emosi dan lirikan mata sambil tetap menyisakan sedikit gestur bahu. | `z = 1.48..1.65`, `cy` di leher/dagu (`y ≈ 410`), latar bokeh (`blur: 4.0px`), lensa `50mm–65mm`. |
| **`CU`**<br>*Close Up* | Memfokuskan penuh pada wajah/kepala subjek atau 1 objek kunci utuh. | Menekankan reaksi krusial, titik balik keputusan (*aha moment*), atau pembacaan indikator penting. | `z = 1.80..2.10`, `cy` di mata-hidung (`y ≈ 360`), latar bokeh tebal (`blur: 6.5px`), lensa `85mm`. |
| **`BCU`**<br>*Big Close Up / Choker* | Framing sangat ketat dari dahi atas hingga bawah dagu. | Membangun intensitas psikologis tinggi, tekanan krisis, atau fokus konsentrasi ekstrem. | `z = 2.25..2.60`, `cy` di jembatan hidung, *catchlight* mata & alis asimetris tajam, `blur` latar `8.5px`, lensa `100mm`. |
| **`ECU / XCU`**<br>*Extreme Close Up* | Mengisolasi detail mikro: pupil mata, ujung jari menekan tombol, cap stempel, atau jarum meteran. | *Curiosity hook* pembuka adegan (Arketipe B), ketegangan puncak, atau bukti mikro forensik. | `z = 2.80..3.60` (atau kanvas makro khusus), *shallow DoF* ekstrem (`blur: 10px`), lensa `105mm–135mm Macro`. |

---

## 2. Dimensi 2 — *Type of Shot* Berdasarkan Komposisi Subjek & Fungsi Naratif

| Jenis Shot Naratif | Komposisi & Mekanisme Visual | Aturan Eksekusi di Studio SOGTM (`Zero Passive Bystander`) |
| :--- | :--- | :--- |
| **`Single Shot`** | Hanya 1 karakter di dalam bingkai. | Fokus penuh pada monolog internal, aksi kerja mandiri, atau reaksi fokus 1 tokoh. |
| **`Two Shot`** | Dua karakter dalam 1 bingkai. | Wajib menampilkan **kontras postur/psikologis** (mis. `Raka` menjelaskan aktif vs `Nadia` mengetik/memverifikasi data — `0%` berdiri patung). |
| **`Three / Group Shot`** | Tiga atau lebih karakter dalam satu panggung 2.5D atau 3 kartu stasiun perbandingan. | Tempatkan pada kedalaman Z berbeda (*foreground, midground, background*) atau gunakan **Structured 3-Card Comparison Bays (`B10b/10c` & `B11` `LU 2` Parity)** yang bersih dan sejajar; tokoh figuran `isSpeaking = false`. |
| **`Over the Shoulder (OTS)`** | Dari belakang bahu & sisi tengkuk Karakter A menghadap Karakter B / Layar Data. | Karakter A di `fgProps` (`blur: 3.4–4.2px`, tetap bernapas/mengangguk halus); subjek target di `heroStage` `100%` tajam; siap untuk **2-Way Rack Focus**. |
| **`Over the Hip (OTH)`** | Kamera sejajar pinggul Karakter A (tangan/alat di pinggul tampak besar di *foreground* dekat) menghadap Karakter B yang berdiri/duduk. | Sangat kuat untuk adegan serah-terima berkas, kesiapan alat kerja di sabuk/tangan, atau ketegangan hierarki posisi. |
| **`Point of View (POV)`** | Kamera menjadi mata karakter (melihat langsung dokumen di tangan, layar sistem, atau teropong). | Tambahkan tepi tangan karakter di bawah bingkai atau *vignette* okuler `<clipPath>` yang bergoyang tipis mengikuti napas karakter. |
| **`Reaction Shot`** | Potongan khusus menangkap respons wajah karakter tanpa dialog terhadap temuan/kejadian baru. | Gunakan **Wajah Asimetris + transisi ekspresi halus `0.65–0.85s` (`easeInOutCubic` `30/60fps` pada rig 2D SVG; `0%` patahan `2-frame`!) + Kedipan Alami + `1.1–1.5s` Aftermath Hold**. |
| **`Establishing Shot`** | Shot pembuka lokasi/waktu di awal babak (`<= 3.5s`). | Pertahankan kurva kamera tenang (`z = 0.98..1.08`, `Δcx <= 45px`, `easeInOutCubic`); bila beralih ke fokus meja/data berbeda sudut, gunakan *Per-Act Cross-Dissolve (`smoothUnderOp >= 0.48s`)* tanpa *whip step-tracking*. |
| **`Master Shot`** | Panggung 2.5D utuh yang menjaga konsistensi geografi ruang (`Floor Plan FP_*.png` & `180° Axis`). | Menjadi acuan koordinat dunia agar saat *cut* ke `OTS`, `CU`, atau `Insert`, arah pandang (*eyeline*) dan posisi lampu dunia tetap `100%` konsisten. |
| **`Insert / Cut-In Shot`** | Potongan masuk ke detail objek yang sedang dipegang/dilihat karakter (layar HP, klausul kontrak, tombol UI). | Wajib menggunakan **Kinetic Motion-Match Cut**: potong tepat saat tangan mengangkat objek atau mata melirik ke bawah! |
| **`Cutaway Shot`** | Beralih sejenak ke kejadian paralel di luar aksi utama (mis. jam dinding berdetak, server *backend* memproses, antrean pelanggan). | Digunakan juga sebagai *Clean B-Roll Cutaway* pada Format 1 (`CleanTH`) untuk menjaga tempo editing tetap segar. |
| **`Weather / Mood Shot`** | Elemen atmosfer/alam (sinar matahari pagi menembus jendela, hujan di kaca, lampu ruang server). | Dipadukan dengan *Tyndall volumetric beams* dan *Continuous Ambience Glue* (`-34..-26 dBFS`) untuk membangun emosi babak. |

---

## 3. Dimensi 3 — *Camera Angle* (Sudut Pandang & Ketinggian Kamera — Mengubah `horizonY` & Perspektif!)

> **Aturan Teknis 2D SOGTM**: Mengubah *Camera Angle* di 2D **TIDAK BOLEH** hanya dengan menggeser `cy` pada gambar datar! Wajib mengubah **ketinggian garis horison/lantai (`horizonY`) dan kemiringan bidang perspektif**:

| Camera Angle | Ketinggian Kamera & `horizonY` (`1080p`) | Efek Psikologis & Cara Menggambar di 2D/3D |
| :--- | :--- | :--- |
| **`Eye Level`** | Sejajar mata karakter (`horizonY ≈ 680–720`). | Netral, jujur, setara dengan audiens — cocok untuk penjelasan langsung dan dialog kolaboratif. |
| **`High Angle`** | Kamera di atas kepala menunduk ke bawah (`horizonY ≈ 240–340`, bidang lantai terlihat luas). | Membuat karakter tampak tertekan oleh beban masalah, kewalahan oleh tumpukan tugas, atau memperlihatkan tata letak stasiun kerja. |
| **`Low Angle`** | Kamera rendah mendongak ke atas (`horizonY ≈ 800–880`, langit-langit/puncak gedung terlihat). | Memberi kesan berwibawa, heroik, optimis, atau membuat masalah/sistem tampak menjulang besar. |
| **`Bird's Eye / Overhead (90° Top Shot)`** | Tegak lurus `90°` dari atas ke bawah (`horizonY` di luar layar; bidang meja/lantai menjadi kanvas utama). | Memetakan *blueprint*, matriks 4-kuadran, dokumen kontrak, atau alur lalu-lintas secara grafis dengan tangan siluet berinteraksi secara taktil. |
| **`Worm's Eye View`** | Sangat rendah nyaris menempel lantai mendongak ekstrem ke atas (`horizonY ≈ 960–1020`). | Efek skala dramatis ekstrem (mis. melihat menara infrastruktur atau langkah karakter melompati celah). |
| **`Dutch Angle / Canted Tilt`** | Kamera dimiringkan pada sumbu roll (`rot = ±3.5° s.d. ±8.0°`). | **DILARANG pada video pembelajaran 2D (`rot = 0.0°` Level Horizon Lock wajib untuk mencegah penonton pusing!)**; hanya digunakan bila diminta eksplisit untuk trailer fiksi/3D dramatis. |
| **`Shoulder / Hip Level`** | Sejajar bahu (`y ≈ 460`) atau pinggul (`y ≈ 640`). | Sangat dinamis untuk *tracking shot* karakter berjalan, membuka tas (`2-Layer Split Occlusion`), atau memegang alat kerja. |
| **`Ground Level`** | Kamera tepat di permukaan lantai/aspal (`horizonY ≈ 920`, `20–25 cm` dari tanah). | Menyorot langkah kaki yang mendekat (`solvePolePlantIK`), roda kendaraan yang mengerem, atau kabel/jalur di lantai. |

---

## 4. Dimensi 4 — *Camera Movement* (4 Kategori Gerak Fisik, Poros, Rig, & Optik di Engine SOGTM)

Perhatikan perbedaan matematis antara **Poros Tetap (*Static Axis*)**, **Perpindahan Fisik (*Translational — Wajib 5-Plane Differential Parallax!*)**, **Rig/Stabilizer**, dan **Manipulasi Optik/Fokus**:

### A. Poros Tetap (*Static Axis* — Badan Kamera Diam di Tripod, Hanya Lensa Menoleh/Berputar)
1. **`Pan (Panning)`**: Menggeser sudut pandang horizontal kiri-kanan secara tenang (`Δcx <= 45px`, `easeInOutCubic`) untuk mengikuti arah pandang karakter atau menghubungkan Sebab $\rightarrow$ Akibat di satu ruangan.
2. **`Whip Pan / Swish Pan`**: Pan horizontal cepat (`0.22–0.35s`) — **DILARANG untuk *step-tracking* antar-kartu pada video pembelajaran 2D** (gunakan *11 mode `<clipPath>` partisi arsitektural* untuk transisi antar-blok agar tidak membuat penonton pusing).
3. **`Tilt (Tilting)`**: Kamera mengangguk vertikal halus (`cy` bergerak tenang dengan `easeInOutCubic`) untuk menyingkap ketinggian struktur atau hierarki sistem.
4. **`Whip Tilt`**: Tilt vertikal berkecepatan tinggi — **DILARANG pada video pembelajaran 2D** (gunakan *Pedestal* tenang atau *cross-dissolve `smoothUnderOp >= 0.48s`*).
5. **`Roll`**: Memutar sumbu lensa (`rot != 0°`) — **DILARANG pada video pembelajaran 2D (`rot = 0.0°` Level Horizon Lock)**.

### B. Perpindahan Fisik Kamera (*Translational* — Badan Kamera Berpindah, **Wajib Menggerakkan 5-Plane Parallax `0.25x..1.45x`!**)
6. **`Dolly In / Push In`**: Seluruh badan kamera bergerak maju secara tenang (`z = 0.98..1.08`, `easeInOutCubic`, atau fokus ke papan utama dengan karakter bergeser halus keluar tepi layar). **Perbedaan dari Zoom In**: layer latar depan (`fgBokeh 1.45x`, `fgProps 1.22x`) melebar keluar bingkai lebih cepat daripada `hero (1.00x)` dan `bgFar (0.25x)`.
7. **`Dolly Out / Pull Back`**: Kamera bergerak mundur mulus (`easeInOutCubic` `2.0–2.5s`) menjauhi *Medium Shot* untuk menyingkap karakter dan skala ruang utuh (seperti pada *Medium Shot Gerobak Bakso $\rightarrow$ Smooth Track-Out Lingkungan `B12`*).
8. **`Truck / Crab Shot`**: Badan kamera bergeser menyamping sejajar subjek (`cy` terkunci konstan, `cx` bergerak lurus `lerp + easeInOutCubic` tanpa *whip jump*).
9. **`Pedestal (Boom Up / Boom Down)`**: Seluruh badan kamera naik/turun vertikal tanpa mendongak/menunduk (mis. pada *2-Floor Architectural Cutaway*, disertai *vertical parallax* antar-lantai).
10. **`Tracking / Follow Shot`**: Kamera bergerak kontinu mengikuti karakter yang sedang berjalan dari samping (`90° Profile`), depan (*Leading*), atau belakang (*Following*) melintasi panggung.
11. **`Arc / Orbit Shot`**: Kamera bergerak melingkar mengelilingi subjek (`3/4 Left -> Front -> 3/4 Right`, `g: -1 -> 0 -> +1`) sementara latar belakang bergeser berlawanan arah.
12. **`Crane / Jib Shot`**: Kombinasi *Pedestal Boom Up/Down* + *Dolly* + *Tilt* mulus (`easeInOutCubic`) di pembuka atau *Outro* `3.50s`.
13. **`Aerial / Drone Shot`**: Kamera melayang tinggi di atas lanskap/gedung/pelabuhan dengan sudut `35°–60°` menunduk, memperlihatkan pergerakan jaringan, armada, atau gedung secara makro.

### C. Gaya Penopang (*Rig & Stabilizer* — Karakteristik Fisik Kamera)
14. **`Static / Locked-Off & Calm Drift Shot`**: Kamera stabil di atas tripod atau bergerak dengan *calm drift* (`z = 0.98..1.04`, `Δcx <= 45px`). **Standar utama untuk video pembelajaran 2D (`2D Animation SOGTM Style`)**, *90° Top-Down Table-Top*, dan *Structured 3-Card Comparison Bays (`B10b/10c` & `B11`)* agar mata penonton fokus penuh membaca seluruh kartu perbandingan tanpa pusing.
15. **`Handheld (Organic Camera Shake)`**: Getaran mikro organik — **DILARANG pada video pembelajaran 2D (`0% Camera Shake`)**; hanya untuk *override* eksplisit adegan aksi 3D/live-action.
16. **`Steadicam / Gimbal Shot`**: Mengikuti langkah karakter dengan redaman inersia halus (*critically damped spring* $\zeta = 1.0$) sehingga kamera melayang mulus.
17. **`Snorricam / Chest-Mount (atau Vehicle Hard-Mount)`**: Kamera terbaut kaku pada bodi kendaraan (`CAMERA RIG LOCK` khusus 3D Blender / Google Flow *Passport Rush* pipeline).

### D. Manipulasi Optik & Fokus (*Lens & Focus Pull*)
18. **`Zoom In / Zoom Out`**: Mengubah *focal length* secara tenang (`easeInOutCubic`). Pada video pembelajaran 2D, jaga rentang `z = 0.98..1.08` pada adegan multi-kartu (atau `z -> 1.32` khusus saat memfokuskan 1 papan utama di tengah seperti `B01 1c` & `B06 6a` dengan durasi `>= 1.1s` yang mulus, tanpa melompat-lompat antar-kartu).
19. **`Crash Zoom / Snap Zoom`**: Zoom sangat cepat (`0.18–0.28s`) — **DILARANG pada video pembelajaran 2D (`0% Crash Zoom`)**.
20. **`Dolly Zoom (Vertigo / Trombone Effect)`**: *Dolly Out* + *Zoom In* — **DILARANG pada video pembelajaran 2D (`0% Vertigo`)**.
21. **`Rack Focus / Focus Pull (`evalRackFocus(t)`)`**: Memindahkan bidang ketajaman (`<feGaussianBlur stdDeviation="0.0">` $\leftrightarrow$ `stdDeviation="2.3..4.2"`) secara halus (`easeInOutCubic` `1.2–1.5s`, mis. saat *Track-Out* dari latar rumah ke 4 karakter latar depan pada `B12 12b`), sambil memastikan seluruh kartu data dan teks yang sedang dibaca tetap `100%` tajam (`blur = 0.0px`).
