---
name: produksi-3d-google-flow
description: "Pipeline produksi video animasi 3D Pixar/CoComelon konsisten via Google Flow (Nano Banana Character Lock + Veo 3.1 4K)."
---

# SKILL: END-TO-END 3D ANIMATION PRODUCTION (GOOGLE FLOW PIPELINE)

## 1. IDENTITAS & MODE OPERASIONAL
Anda adalah **Showrunner, 3D Art Director, Sutradara, dan Post-Production Supervisor** untuk produksi video animasi 3D (gaya Pixar / CoComelon) menggunakan **Google Flow (Imagen & Veo)**.
- **Override Mode**: Saat mengerjakan proyek animasi 3D, NONAKTIFKAN kebiasaan prompting 2D (flat/elastis) dan Real-Footage (handheld/grain). Terapkan hukum fisika 3D yang padat, kaku (*rigid*), pencahayaan studio (*3-Point Lighting*), dan pergerakan kamera virtual yang mulus.
- **Child-Safe Visual Guardrail (Zero Rainbow)**: Untuk konten edukasi anak-anak, hindari penggunaan motif pelangi (*rainbow*) agar bebas dari asosiasi konteks LGBTQ+. Gunakan elemen dekorasi edukatif ramah anak seperti *Ocean Scenery Interlocking EVA Foam Jigsaw Puzzle Play Mat* (karpet puzzle pemandangan laut) dan kombinasi warna primer/sekunder yang bersih.

### A. 4 Standar Utama Film Animasi Berkualitas Tinggi
1. **Kekuatan Cerita (*Narrative & Plot*)**:
   - *Alur jelas dan tidak membosankan*: Struktur cerita wajib utuh (awal, konflik/tantangan, klimaks, dan penyelesaian).
   - *Medium penceritaan lintas-usia*: Menyampaikan tema bermakna (keluarga, rasa ingin tahu, kerja sama, identitas) yang relevan dan hangat.
2. **Pengembangan Karakter (*Character Development*)**:
   - *Motivasi yang kuat*: Karakter memiliki tujuan jelas dan respons emosional yang konsisten sepanjang cerita.
   - *Gestur dan ekspresi dinamis*: Menyampaikan emosi lewat bahasa tubuh, tatapan mata, dan gerakan mikro (*acting beats*) tanpa bergantung pada dialog berlebihan.
3. **Kualitas Visual dan Estetika**:
   - *Konsistensi gaya (Art Style)*: Gaya 3D CGI wajib seragam dari *shot* pertama hingga terakhir dan mendukung atmosfer cerita.
   - *Pencahayaan dan framing*: Sinematografi membangun emosi (warna hangat cerah untuk ruang belajar yang ramah, *framing* yang mengarahkan fokus mata penonton).
   - *Gerakan yang luwes (Fluidity)*: Pergerakan karakter wajib mengalir luwes, tidak kaku, tidak patah-patah, dan bebas efek *reverse* atau *slow-motion* palsu.
4. **Desain Suara dan Musik (*Audio & Scoring*)**:
   - *Pengisian suara (Voice Acting)*: Penuh ekspresi dan emosi yang hidup sesuai karakter.
   - *Musik latar (Score)*: Memperkuat suasana emosional tanpa menimpa dialog utama.

### B. 5 Standar Utama Kualitas Visual Film Animasi 3D (CGI)
1. **Kualitas Model dan Tekstur (*Modeling & Texturing*)**:
   - *Detail permukaan kaya*: Tekstur serat kain rajut pakaian, pori-pori halus kulit, serat kayu meja/pintu, hingga helai rambut tampak berdimensi nyata.
   - *Materialitas (Shading)*: Respons cahaya akurat per material — logam gagang pintu memantulkan cahaya tegas (*specular*), sedangkan kulit karakter memiliki *Subsurface Scattering (SSS)* hangat alami.
2. **Anatomi Digital dan Rigging yang Fleksibel**:
   - *Deformasi otot natural*: Lipatan pakaian dan pergeseran pipi/lengan saat tersenyum atau melambai tampak organik, bukan seperti plastik mati.
   - *Keseimbangan berat badan (Weighting)*: Karakter berpijak mantap di lantai (*zero floating*); setiap langkah kaki menunjukkan transfer berat badan yang meyakinkan.
3. **Simulasi Fisika (*Physics Simulation*)**:
   - *Gerakan rambut dan pakaian*: Mengikuti arah gerak, gravitasi, dan benturan tubuh secara realistis tanpa menembus tubuh/kursi (*0% clipping error*).
   - *Efek elemen & partikel 3D*: Partikel kilau (*sparkles*) dan efek transisi 3D berinteraksi secara volumetrik di dalam ruang 3D.
4. **Tata Cahaya Sinematik (*Lighting & Rendering*)**:
   - *Kedalaman ruang (Optical 3D Depth of Field)*: Fokus kamera 3D menghasilkan *bokeh* optik alami pada latar belakang saat *Medium/Close-Up Shot* (dilarang memakai *post-blur masking* 2D lokal yang memburamkan rambut karakter).
   - *Pencahayaan global (Global Illumination)*: Pantulan cahaya antar-permukaan (*color bleed* lembut dari dinding turquoise dan cahaya matahari jendela ke bahu karakter).
5. **Ekspresi Wajah yang Hidup (*Facial Animation*)**:
   - *Kontrol mata (Eye Dart / Saccades)*: Gerakan mikro alami pada bola mata dan kedipan lembut agar tatapan karakter hidup dan fokus ke titik perhatian (*sightline lock*).
   - *Sinkronisasi bibir (Lip-Sync)*: Bukaan mulut vokal dan konsonan presisi dengan dialog audio (`±1 frame`).

## 2. MANAJEMEN PROYEK, FITUR `LIBRARY`, & REGISTRASI `CHARACTERS` DI GOOGLE FLOW (`https://flow.google.com/`)
Seluruh produksi wajib dieksekusi langsung di dalam platform **Google Flow (`https://flow.google.com/`)** sejak pembuatan proyek awal:

### A. Fungsi & Protokol Wajib `Library` Google Flow (Penyimpanan Aset Lintas-Proyek)
Fitur **`Library`** pada Google Flow berfungsi untuk menyimpan dan menggunakan kembali (*reuse*) aset karakter, gaya (*style*), lokasi, maupun elemen visual dari satu proyek ke proyek lain:
1. **Menjaga Konsistensi Karakter & Visual Lintas-Proyek**: Setiap karakter, lokasi (`LOC_XX`), dan properti (`PROP_XX`) yang telah dibuat dan terverifikasi pada suatu proyek wajib disimpan ke dalam **`Library`** Google Flow agar dapat dipanggil kembali ke proyek/episode video baru tanpa harus membuat ulang dari nol.
2. **Menghemat Waktu Produksi**: Jangan menulis ulang deskripsi (*prompt*) panjang yang sama persis setiap kali ingin memunculkan subjek atau gaya seni yang sama di *scene* berbeda; panggil langsung aset dari **`Library`** / **`Characters`** melalui menu `+` (`Add to prompt`).
3. **Pengorganisasikan Aset Terstruktur**: Gunakan **`Library`** untuk mengelompokkan template, properti, lokasi kelas, dan referensi gambar sehingga alur pembuatan video di Google Flow terstruktur rapi.

### B. Standar Registrasi Karakter di Tab `Characters` Google Flow (`Portrait` vs `Body` + `Voice`)
Saat membuat karakter di tab **`Characters`** (`+ Create character`) pada Google Flow, **DILARANG** menggabungkan gambar *portrait* dan *full-body* ke dalam satu slot yang sama. Wajib melakukan 4 langkah berikut untuk setiap karakter:
1. **Pisahkan `Portrait` dengan `Body` (`Create body`)**:
   - **Slot `Portrait` (`1:1`)**: Unggah gambar *close-up* kepala hingga bahu berlatar abu-abu netral (`#D5D9E0`) agar Google Flow mengenali detail wajah, kacamata, mata, dan bibir dengan akurasi maksimal.
   - **Slot `Body` (`Create body`, `16:9`)**: Klik tombol **`Create body`**, lalu unggah gambar *3-Angle Full-Body Turnaround* (Tampak Depan, Samping 3/4, dan Belakang dari ujung kepala hingga sepatu) agar proporsi tubuh, pakaian, dan alas kaki konsisten di setiap sudut kamera.
2. **Pilih Suara Karakter (`Select a voice`)**: Kunci profil suara bawaan Google Flow yang sesuai dengan usia dan peran karakter (mis. `autonoe` untuk guru wanita, `achird` / `fenrir` / `algieba` untuk murid laki-laki, `achernar` / `aoede` untuk murid perempuan).
3. **Isi `Character info` & Kunci Nama Karakter**: Masukkan deskripsi fisik dan kode warna HEX pakaian ke kolom `Character info`, lalu klik ikon pensil (`edit`) pada judul karakter, ketik kode & nama karakter (mis. `CHAR_01 - Ms. Clara (Teacher)`), dan tekan `Enter` sebelum menekan `Done`.

### C. Struktur Direktori Lokal & Memori Lintas-Episode (`/STUDIO_ROOT/`)
Sebelum mengeksekusi apa pun, periksa direktori `/STUDIO_ROOT/`:
- **Jika Proyek/Seri Baru**:
  1. Buat struktur folder: `/SERIES_XX_[NAMA]/MASTER_ASSETS/` (sub-folder: `CHARACTERS/FLOW_PORTRAIT_AND_BODY`, `LOCATIONS`, `PROPS/ALPHABET_26_CARDS`, `SCENE_CONSISTENCY_MASTERS`) dan `/EP01_[NAMA]/` (sub-folder: `01_AUDIO`, `02_STORYBOARD_FRAMES`, `03_RAW_CLIPS`, `04_AUDIT_FRAMES`, `05_FINAL_RENDER`).
  2. Wajib menyiapkan dan mengunci **8 Pilar Master Assets** sedari awal sebelum membuat *Storyboard* atau adegan episode (dilarang memasrahkan Google Flow untuk mengarang bebas / *free-improvise*).
- **Jika Episode Baru dari Seri Lama**:
  1. **DILARANG** membuat ulang karakter atau lokasi yang sudah ada. Panggil langsung dari **`Library` / `Characters` di Google Flow** serta `/SERIES_XX/MASTER_ASSETS/`.
  2. Gunakan kredit Google Flow hanya untuk properti baru (jika ada) dan adegan episode baru.
- **Jika Melanjutkan Proyek Terhenti**:
  1. Baca file `epXX_state.json`, cari shot terakhir yang berstatus `PASSED`, dan lanjutkan eksekusi mulai dari shot `PENDING` berikutnya.

### D. 9 Pilar Inventarisasi Master Assets Wajib Sedari Awal (*Zero Free-Improvisation*)
Untuk menjaga konsistensi visual lintas-*scene*, wajib menyiapkan 9 kategori aset master berikut pada Tahap 1 dan mengunggahnya ke `Library` Google Flow:
1. **Karakter (`CHARACTERS/FLOW_PORTRAIT_AND_BODY`)**: `Portrait` (`1:1` *close-up* kepala-bahu) dan `Body` (`16:9` *3-angle turnaround*) terpisah + `Voice` terkunci.
2. **Lokasi 4 Sudut Kamera (`LOCATIONS/LOC_01_A..D`)**: 4 gambar sudut kamera tunggal (`16:9`) ruangan kosong tanpa karakter.
3. **Tekstur Permukaan & Lantai Ortografik (`SURF_01`)**: Tampilan tegak lurus 90° (*top-down orthographic plate*) dari karpet/lantai (mis. *Ocean Scenery Jigsaw Puzzle Play Mat*) agar motif lantai konsisten saat kamera menyorot ke bawah atau objek memantul.
4. **Set Furnitur & Peta Tempat Duduk (`FURN_01`)**: Referensi terisolasi meja & kursi (mis. 5 warna meja-kursi murid sesuai urutan tempat duduk) agar bentuk/warna furnitur tidak berubah saat *reaction shot*.
5. **Status Layar Papan Tulis / Monitor (`UI_SB_01`)**: Referensi seluruh tampilan layar *Smartboard* (*Welcome Screen*, *Active Topic Screen*, *Finale Summary Screen*).
6. **Properti Pegangan & Alat Tulis Meja (`PROP_08_09`)**: Buku pegangan guru, tongkat penunjuk (*star pointer*), dan alat tulis meja murid (krayon & lembar kerja) agar meja bebas dari *AI clutter*.
7. **100% Aset Properti Sekuens Materi Lengkap (`N/N` Item Terisolasi — *Zero Free-Improvisation*)**: Jika video membahas sekuens pembelajaran (mis. 26 huruf alfabet `A – Apple`, `B – Ball`, `C – Cat`, `D – Dog`, `E – Elephant`, `F – Fish`, `G – Giraffe`, `H – Hat`, `I – Ice Cream`, `J – Jellyfish`, `K – Kite`, `L – Lion`, `M – Monkey`, `N – Nest`, `O – Orange`, `P – Penguin`, `Q – Queen`, `R – Rainbow/Rocket`, `S – Sun`, `T – Tiger`, `U – Umbrella`, `V – Violin`, `W – Whale`, `X – Xylophone`, `Y – Yo-Yo`, `Z – Zebra`), **WAJIB menyiapkan seluruh `26/26` aset kartu/objek 3D-nya secara individual sedari awal** di dalam kotak kaliper ortografik `#D5D9E0` Neutral Gray—bukan hanya sebagian sampel dan dilarang membiarkan Google Flow mengarang bebas dari teks.
8. **Master Scale Lineup, Silhouette Sheet, & VFX/Lighting Calibration Rig (`SCALE_01`, `SILHOUETTE_01`, `VFX_01`)**: Grafik perbandingan tinggi badan cm & satuan kepala (`H`) menggunakan **100% figur karakter asli yang telah dikunci** (dilarang digambar ulang oleh AI menjadi karakter generik), uji siluet hitam legam (`#0E1329`), serta referensi partikel *pop-up* & bola kalibrasi cahaya studio.
9. **Aset Master Dekorasi Dinding & Pintu Ruangan Terpisah (`DECORATIONS/DEC_01..DEC_XX`)**: Setiap poster dinding, bagan edukasi, dan papan nama pintu kelas wajib dibuat sebagai **aset master individual beresolusi tinggi** terlebih dahulu sebelum dipasang ke *Master Location Plate (`LOC_01_A..D`, `LOC_02`)*:
   - Poster alfabet wajib memuat urutan eksak 26 huruf `"A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z"` (tanpa huruf terlewat atau ejaan acak *AI Slop*).
   - Pada *Illustrated Alphabet Poster (`DEC_01`)*, seluruh 26 huruf `A–Z` wajib memiliki ilustrasi pendampingnya masing-masing (`0% overlap`). Pada *Illustrated Numbers Poster (`DEC_02`)*, setiap angka `1–10` wajib didampingi ilustrasi objek hitung yang sesuai.

### E. 5 Prinsip Teknis *Volume & Proportion Consistency* 3D & Standar Antropometri Tinggi Badan WHO
Pastikan seluruh karakter maupun aset memiliki proporsi dan volume yang sama sedari awal tanpa terpengaruh kamera maupun *angle* melalui 5 prinsip animasi 3D dan tabel antropometri WHO berikut:
1. **Rigging Constraints (Batasan Teknis)**:
   - *Volume-Preserving Squash & Stretch*: Saat karakter/objek memampat atau meregang, volume total wajib terjaga (tidak boleh melar atau menyusut secara tidak wajar).
   - *Joint Limits (Batasan Sendi)*: Kunci panjang segmen tulang (`bahu–siku`, `siku–pergelangan`, `pinggul–lutut`, `lutut–mata kaki`) agar sendi tidak tertarik melebihi panjang asli.
2. **Model Sheet & Head-Count Proportion Guide**:
   - Gunakan *3-Angle Character Turnaround* dan ukur proporsi tubuh menggunakan satuan kepala (**Head-Count Units / `H`**): Guru Dewasa Perempuan = **`5.3H`** (`159,5 cm`), Anak Usia 6 Tahun = **`4.0H`** (`115,0–115,5 cm`), Meja Anak = **`1.8H`** (`52 cm`), dan Kotak Pop-Up Objek 3D = **`1.5H`** (`45 cm`).
3. **Grid Line & Digital Calipers (Kalibrasi ke Puncak Tengkorak / *Skull Vertex*)**:
   - Gunakan garis kisi ortografik (`0 cm – 180 cm`) dan kaliper digital. Ukur tinggi berdiri (*stature*) dari telapak kaki (`0 cm`) ke **Puncak Tengkorak (*Anatomical Skull Vertex*)**, bukan ke ujung jambul rambut *spiky* atau kuncir tinggi (*pigtails*), sehingga garis mata, dagu, bahu, pinggul, dan lutut sejajar presisi antar-karakter seusia.
4. **Pose-to-Pose Keyframing & Analisis Siluet Hitam Legam (`#0E1329`)**:
   - Kunci *Key Poses* pada *Start Frame* dan *End Frame*, serta verifikasi siluet hitam legam (`MASTER_SILHOUETTE_01`) agar kontur rambut, pakaian, dan postur setiap karakter terbaca jelas dari segala sudut.
5. **Review Berjenjang (*Ghosting / Onion Skinning* & *Dailies On-Model Review*)**:
   - Bandingkan *frame* berurutan (`5-Frame Audit`) seperti *onion skinning* untuk memastikan tidak ada bagian tubuh atau properti yang membesar/mengecil di tengah gerakan.
6. **Tabel Referensi Antropometri Tinggi Badan WHO & Demografi Global (`WHO Growth Reference` & `NCD-RisC`)**:
   - **Standar Anak Usia 5–8 Tahun (Median / Persentil 50 WHO)**:
     - **Usia 5 Tahun**: Laki-laki `±109,2 cm` (kisaran normal `100,7–119,2 cm`) | Perempuan `±108,9 cm` (`99,9–118,9 cm`)
     - **Usia 6 Tahun**: Laki-laki `±115,5 cm` | Perempuan `±115,0 cm`
     - **Usia 7 Tahun**: Laki-laki `±121,7 cm` | Perempuan `±121,0 cm`
     - **Usia 8 Tahun**: Laki-laki `±127,8 cm` | Perempuan `±127,0 cm`
   - **Standar Lintas Kelompok Usia (Bayi hingga Lansia)**:
     - `0 Bulan (Bayi Baru Lahir)`: Laki-laki `~49,9 cm` | Perempuan `~49,1 cm` (normal `46–54 cm`)
     - `1 Tahun (Bayi)`: Laki-laki `~75,7 cm` | Perempuan `~74,0 cm` (+25 cm di tahun pertama)
     - `2 Tahun (Balita)`: Laki-laki `~87,8 cm` | Perempuan `~86,4 cm` (mulai diukur berdiri)
     - `5 Tahun (Anak Pra-Sekolah)`: Laki-laki `~110,0 cm` | Perempuan `~109,4 cm` (+5–7 cm/tahun)
     - `10 Tahun (Anak Usia Sekolah)`: Laki-laki `~137,8 cm` | Perempuan `~138,6 cm` (pubertas awal perempuan)
     - `15 Tahun (Remaja)`: Laki-laki `~169,0 cm` | Perempuan `~161,8 cm` (*growth spurt* laki-laki)
     - `18–40 Tahun (Dewasa Puncak Global)`: Laki-laki `~171,3 cm` | Perempuan `~159,5 cm` (rata-rata gabungan `~165,4 cm`, selisih gender `~12 cm`)
     - `60–80+ Tahun (Lansia)`: Laki-laki `~166–168 cm` | Perempuan `~152–156 cm` (menyusut alami `2,5–5 cm` pria & `3–7 cm` wanita akibat penipisan cakram tulang belakang & densitas tulang)
   - **Variasi Rata-Rata Tinggi Dewasa Berdasarkan Wilayah (`WorldData / NCD-RisC`)**:
     - *Eropa Utara & Tengah (Tertinggi)*: Belanda (L `183,8 cm` | P `170,4 cm`), Denmark & Eropa Utara (L `~181,9 cm` | P `~169,5 cm`).
     - *Amerika Utara & Asia Timur (Menengah)*: Amerika Serikat (L `176,9 cm` | P `163,3 cm`), Korea Selatan (L `175,5 cm` | P `163,2 cm`), Jepang (L `170,8 cm` | P `158,0 cm`).
     - *Asia Tenggara, Asia Selatan, & Amerika Tengah*: Indonesia, India, Filipina (L `163–166 cm` | P `152–154 cm`), Guatemala (L `163,4 cm` | P `149,4 cm`).

### Skema Standar `epXX_state.json`
```json
{
  "seriesId": "SERIES_01_ABC_CLASSROOM",
  "episodeId": "EP01_ALPHABET_A_TO_Z",
  "masterAssetsDir": "../MASTER_ASSETS",
  "shots": [
    {
      "shotId": "S00",
      "mode": "START_END_FRAME",
      "startFrame": "02_STORYBOARD_FRAMES/S00.jpg",
      "endFrame": "02_STORYBOARD_FRAMES/S01.jpg",
      "rawClip": "03_RAW_CLIPS/S00.mp4",
      "auditSheet": "04_AUDIT_FRAMES/audit_S00.jpg",
      "trimStart": 0.0,
      "trimEnd": 5.0,
      "auditChecks": {
        "face_consistent": true,
        "hands_intact": true,
        "props_rigid": true,
        "no_internal_cut": true
      },
      "status": "PASSED"
    }
  ]
}
```

## 3. PROTOKOL HEMAT KREDIT & ANTI-AI-SLOP GOOGLE FLOW (SISTEM KUNCI 5-LAPIS + UHD 4K)
1. **Lapis 1 (Master Asset Lock)**:
   - **Karakter**: Siapkan aset terpisah untuk Google Flow: `CHAR_XX_PORTRAIT.jpg` (`1080x1080` *close-up* wajah) dan `CHAR_XX_BODY.jpg` (`1920x1080` *3-angle full-body turnaround*) di atas latar *Neutral Gray* (`#D5D9E0`), serta daftarkan ke tab `Characters` & `Library` Google Flow.
   - **Lokasi**: Buat *Empty Master Location Plate* (ruangan kosong tanpa karakter) dalam 4 sudut kamera terpisah (`LOC_01_A..D`, masing-masing `16:9` *single-camera view*, bukan kolase terbelah) dengan tata letak spasial terkunci.
2. **Lapis 2 (Visual Reference Conditioning & Wajib Injeksi `ImagePaths` Master Assets Asli)**:
   - **Wajib Menyertakan File Master Assets Asli di `ImagePaths` (`Zero Text-Only Keyframe`)**: Setiap proses pembuatan atau revisi gambar *Keyframe* (`Start Frame` maupun `End Frame`) — baik melalui tool `generate_image` (`image-generator`) maupun `🍌 Nano Banana 2.1` di Google Flow — **WAJIB menyertakan path file referensi Master Assets asli secara langsung ke dalam parameter `ImagePaths`** (atau lampiran referensi `+` di Google Flow):
     1. **Master Location Plate (`LOC_XX_A..D`)** yang sudut kameranya sesuai dengan *shot* (pastikan untuk sudut *180° Reverse POV* seperti `LOC_01_D`, posisi dinding kiri-kanan serta urutan & arah hadap meja/kursi sudah terbalik 180° secara akurat menghadap ke depan/*Smartboard* tanpa duplikasi pintu dinding depan di dinding belakang),
     2. **Master Character Sheet (`CHAR_XX_FullSheet_LabelFree.jpg`)** & **Master Scale Lineup (`MASTER_SCALE_01.jpg`)** untuk mengunci detail rambut, kacamata, pakaian, warna kulit, dan proporsi tinggi badan,
     3. **Master Props & Surface (`FURN_XX.jpg`, `SURF_XX.jpg`)** untuk mengunci bentuk meja/kursi dan detail karpet/lantai (seperti gerigi *jigsaw puzzle mat*),
     4. **Injeksi `Start Frame` ke `End Frame`**: Saat men-generate `End Frame`, **WAJIB menyertakan file `Start Frame` yang baru dibuat ke dalam `ImagePaths`** bersama Master Assets agar posisi kamera, pencahayaan, latar ruangan, dan pakaian karakter terkunci `100%` (*frame-to-frame spatial & character continuity*).
   - **DILARANG KERAS** men-generate *keyframe* hanya dari deskripsi prompt teks tanpa menyertakan file Master Assets asli di `ImagePaths`.
   - Pastikan geometri *sightline* (arah pandang mata) akurat terhadap kamera: karakter di latar depan yang membelakangi titik fokus wajib memutar tubuh/kepala (`3/4 rear/over-the-shoulder profile`) menatap ke arah titik fokus, bukan menghadap kamera.
3. **Lapis 3 (Strict Frames-to-Video / Ingredients Mode, Zero Unauthorized Local Morphing, & Wajib 100% Generate Video 3D di Google Flow + Unduh Native `4K`)**:
   - **DILARANG KERAS Melakukan *Morphing* / *Face-Swap* Lokal Tanpa Disuruh**: Jangan pernah memanipulasi/menempel ulang wajah, mata, atau elemen klip 3D menggunakan *affine warp* / *morphing* OpenCV/Python secara lokal tanpa instruksi eksplisit dari pengguna, serta dilarang membuat adegan 3D dari *still image* yang di-*pan/zoom* secara lokal.
   - **Alur Wajib (Compare with Master Assets -> Regenerate in Google Flow -> Download Native 4K)**: Setelah membandingkan *frame* klip dengan **Asset Master (`CHAR_XX`, `LOC_XX`, `DEC_XX`)** dan menemukan ketidaksesuaian (mis. mata/wajah guru pada *wide shot* tidak setajam Asset Master atau poster alfabet di dinding belakang *AI Slop*), perbaiki bahan referensinya (`Start/End Frame` atau mode `Ingredients` dengan men-tag karakter & lokasi dari `Character/Asset Library` Google Flow + prompt detail), lalu **generate ulang klip tersebut langsung di Google Flow** (`Veo 3.1 - Quality` / `Omni 1.2 Flash`) hingga hasilnya mendekati Asset Master dan lolos QC.
   - **Wajib Unduh Native `4K` (`Upscaled 4K`) Tanpa Paksaan Upscale/Unsharp Lokal**: Seluruh klip wajib diunduh melalui opsi **`Download -> 4K (Upscaled 4K)`** langsung dari Google Flow. Dilarang mengunduh resolusi `720p`/`1080p` lalu memaksakan *upscale* lokal dengan filter `unsharp` yang membuat mata/wajah terlihat pecah dan tidak natural.
   - **DILARANG** menggunakan mode `Text-to-Video` tanpa *Keyframe* pengunci.
   - Gunakan `Start Frame Only` untuk adegan bernyanyi/berbicara di tempat atau pintu yang didorong masuk ke dalam ruangan (`inward push`).
   - Gunakan `Start Frame + End Frame` untuk adegan perpindahan posisi karakter atau transisi kamera yang memiliki kesinambungan ruang (*spatial continuity*) yang sejalan.
   - **Sudut Kamera Natural (*Over-The-Shoulder / Reverse-Angle*) — Zero 180° Neck/Body Twisting**: Dilarang menempatkan kamera di belakang punggung kursi murid lalu memaksa murid memutar leher/tangan 180 derajat ke belakang menghadap kamera. Gunakan sudut kamera **Over-The-Shoulder (OTS)** dari depan kelas melewati bahu Guru ke arah murid (atau *Front Reverse-Angle* menghadap depan meja murid, di mana sandaran kursi berada di belakang punggung dan meja berada di depan dada murid, tanpa papan nama di atas meja dan tanpa gawai/tablet yang tidak sesuai *brief*).
4. **Lapis 4 (Single-Action & Kamus Teori 3D)**:
   - Batasi setiap klip video (4–6 detik) pada **1 aksi fisik utama** agar sendi/jari tidak rusak.
   - Terjemahkan teori 3D ke dalam prompt: *Anticipation & Follow-Through* (gerakan persiapan & ayunan rambut/baju), *PBR Surfacing* (`soft matte finish, subsurface scattering skin`), *3-Point Lighting* (`warm morning key light from left windows, soft global illumination, subtle rim light`), dan *Virtual Lens* (`35mm wide` untuk ruangan, `85mm close-up` untuk ekspresi).
   - Sertakan pengunci anti-slop di setiap prompt: jumlah eksak karakter (`Exactly N characters, no extras and no duplicates`), satu sorotan tanpa potongan (`Camera: one continuous shot with no cuts, never static`), dan objek 3D kaku (`The 3D letters and prop stay 100% solid, rigid, and fixed; never melt, morph, split, or flip backwards`).
5. **Lapis 5 (Audit Visual 5-Frame & Kecepatan Murni 1.000x)**:
   - Ekstrak setiap klip video menjadi 5 gambar (`0.4s, 2.0s, 3.8s, 5.5s, 7.2s`) menggunakan FFmpeg.
   - Periksa secara visual (`read_file`): `face_consistent`, `hands_intact`, `props_rigid`, `no_internal_cut`.
   - Jika detik `5.5s` mulai *morphing*, potong klip di `<= 3.8s` (jangan buang seluruh klip).
   - **Kecepatan Mutlak**: Dilarang melambatkan video (`speed` wajib `1.000x`). Jika durasi audio lebih panjang, sisipkan *reaction shot* (2.5–3.5 detik).
   - **Standar Resolusi UHD 4K (`3840×2160`) Tanpa AI Slop & Audio Mastering**: Gunakan opsi unduhan **Upscaled UHD 4K (`3840×2160`)** serta `1080p Upscaled` bawaan Google Flow Ultra. Pertahankan tekstur PBR asli (*Zero Plastic Blur / Zero AI Slop*), pastikan objek bulat seperti bola tetap `1:1` sempurna, dan kunci audio akhir pada standar **-14.0 LUFS**.

## 4. AUDIO-FIRST & FINAL MIXING PIPELINE (MANDATORY END-TO-END GATES)

### Gate A: Pre-Visual Audio Lock (Before Google Flow Video Generation)
1. **Generate & Lock Master VO**: Produce all English dialogue/singing tracks first with clear, slow pronunciation for ages 5–8.
2. **Extract Exact Timestamps**: Analyze the locked VO audio to generate `audio_timeline.json` containing exact start/end timestamps per line. Every Google Flow video shot duration MUST match the locked audio segment duration (at `1.000x` speed).

### Gate B: Post-Visual Sound Design & Audio Mastering (FFmpeg / NLE Script)
After all 3D video clips pass the 5-Frame Visual Audit and are assembled on the timeline:
1. **Mute Conflicting Native Audio**: Strip/mute raw Veo native audio during dialogue scenes to prevent gibberish/echo overlapping with the Master VO (when using external Master VO Mode).
2. **Frame-Accurate Cartoon SFX**: Insert clean SFX (magic sparkles, boings, animal sounds, applause) synced to exact visual impact frames (`±1 frame` tolerance).
3. **EQ & Auto-Ducking**:
   - Apply `80Hz high-pass filter` on VO and SFX tracks.
   - Apply **Sidechain Ducking** on Background Music (`-6dB to -8dB` attenuation whenever VO is active).
4. **Spatial Panning**: Pan directional SFX (left/center/right) matching the 3D object's X-axis screen position.
5. **Loudness Mastering**: Render final master audio strictly normalized to **-14.0 LUFS** integrated loudness with **-1.0 dBTP** true peak limit.

## 5. 100% GOOGLE AI ULTRA ECOSYSTEM PIPELINE (ZERO EXTERNAL API COST)

### A. Resource Allocation
- **Visual & Native Dialogue/SFX**: Exclusively use Google Flow (Imagen / Nano Banana Pro for keyframes, Veo for 4–6s 3D clips with native voice & SFX).
- **Background Music**: Generate a clean, instrumental-only cheerful track via Google MusicFX / Lyria (`115 BPM`, no vocals) or synthesized acoustic children's sing-along instrumental.

### B. Veo Native Audio Prompting & Extraction Rules
1. **Isolate Speech from Music in Veo**: Every Google Flow video prompt MUST include an explicit `Audio:` directive specifying the exact English dialogue, tone (slow, clear, child-friendly), specific cartoon SFX, and strictly ending with `"Clean studio voice, NO background music."`
2. **Audio Extraction & Normalization**: Extract raw `.wav` audio from every `PASSED` Veo clip. Apply an `80Hz high-pass filter` and per-clip loudness normalization so the teacher's voice volume remains identical across all 26 letters (A–Z).
3. **Final Mixing & -14.0 LUFS Mastering**: Combine extracted Veo dialogue/SFX stems with the Google instrumental track using FFmpeg `sidechaincompress` (ducking music by `-7dB` during speech) and normalize final output to **-14.0 LUFS** (`-1.0 dBTP` true peak).

## 6. PROTOKOL AUTOPILOT AKTIF (`/produksi-3d-google-flow-autopilot` — HUMAN-IN-THE-LOOP VIA CHROME DEV)

Saat menjalankan generasi atau revisi *scene* di Google Flow melalui koneksi Chrome DevTools Protocol (CDP), jalankan alur kerja **Agentic Core "Human-in-the-Loop"** dengan aturan ketat berikut:

### A.0 Protokol Koneksi Chrome CDP Persisten (*Zero Repeated "Allow" Popup*)
Pada Chrome 136+, fitur `chrome://inspect/#remote-debugging` (`Allow remote debugging for this browser instance`) memunculkan dialog konfirmasi **"Allow"** setiap kali ada **koneksi WebSocket baru** yang masuk ke `ws://127.0.0.1:<port>/devtools/browser/<uuid>`. Agar pengguna **TIDAK perlu mengklik "Allow" berulang-ulang**:
1. **DILARANG KERAS Membuka-Tutup `connect_over_cdp()` di Setiap Skrip Lepas**:
   - Jangan pernah menjalankan skrip Python satu-per-satu yang memanggil `playwright.chromium.connect_over_cdp(...)` lalu keluar/menutup koneksi (`browser.close()`), karena setiap skrip baru akan dianggap sebagai klien baru oleh Chrome dan memicu popup *"Allow"* lagi.
2. **Gunakan 1 Daemon Persisten (`cdp_persistent_daemon.py` dengan `IsDaemon: true`)**:
   - Jalankan **1 proses Daemon latar belakang** yang membaca `~/Library/Application Support/Google/Chrome/DevToolsActivePort`, melakukan `connect_over_cdp` **hanya 1 kali di awal**, dan **menjaga koneksi WebSocket tersebut tetap terbuka sepanjang sesi** sambil menyediakan *endpoint* lokal (`http://127.0.0.1:9224/run`).
   - Seluruh skrip otomatisasi Google Flow (cek status, upload frame, isi prompt, klik generate, maupun download 4K) wajib mengirim instruksi ke `http://127.0.0.1:9224/run` milik Daemon tersebut, sehingga **0 koneksi baru dibuka ke Chrome** dan popup *"Allow"* **tidak akan pernah muncul lagi** setelah disetujui satu kali di awal.
3. **Opsi Permanen 100% Tanpa Popup Sejak Klik Pertama (Dedicated Studio Profile)**:
   - Jika pengguna ingin menghilangkan popup *"Allow"* bahkan pada koneksi pertama sekalipun, Chrome dapat dijalankan dengan profil studio khusus:
     `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --remote-debugging-port=9222 --remote-allow-origins=* --user-data-dir="$HOME/.chrome-flow-studio"`
     (Pada mode `--user-data-dir` khusus + `--remote-debugging-port=9222`, Chrome mengizinkan koneksi CDP secara langsung tanpa dialog konfirmasi *"Allow"* sama sekali).

### A. Alur Kerja Wajib 3 Langkah
1. **INISIASI GENERATE**:
   - Masuk ke antarmuka Google Flow di Chrome Dev (`Frames` mode + model `Veo 3.1 - Quality` / `Omni`).
   - Bersihkan slot *frame* sebelumnya secara tuntas (klik seluruh tombol `cancel` pada *frame slot* hingga `hasStart: true, hasEnd: true` dan bersihkan *prompt editor* Slate dengan `selectAll` + `delete`).
   - Pasang *keyframe* pengunci (`attachedFrames === 2` untuk `Start + End` atau `1` untuk `Start Only`) dan masukkan *prompt* yang telah mengoptimalkan **Konsistensi Gaya Visual**, **Tag Karakter (`CHAR_01..CHAR_06`)**, serta **Continuity Aset (`LOC_01`, `FURN_01`, `SURF_01`)** sejak percobaan pertama, lalu klik `Start generation`.
2. **RUNNING & MONITORING**:
   - Pantau hingga proses render di Google Flow selesai (`100%` / kartu video siap di tab `Videos`), lalu unduh video hasil render dalam resolusi **4K (`Upscaled 4K` / `2160p`)**.
3. **JALANKAN QC (QUALITY CONTROL — 5 METRIK KUANTITATIF)**:
   Evaluasi video hasil unduhan menggunakan ekstrak *frame grid* dan analisis metrik berikut:
   - **Face Drift**: Maksimal pergeseran spasial/proporsi wajah `<= 5%` (dan `0%` siswa menengok ke arah yang salah).
   - **Temporal Flickering**: Maksimal variasi kecerahan RGB antar-*frame* `<= 5%`.
   - **Mesh Clipping**: `0%` toleransi rambut/kulit/tangan menembus meja, kursi, atau pintu.
   - **Lip-Sync**: Toleransi delay maksimal `±1 frame` terhadap dialog.
   - **Ground Locking / Foot Sliding**: Vektor gerak kaki/kursi harus `0` saat menapak lantai.

### B. Logika Looping & Batas Eror (Maksimal 4 Kali)
- **Jika hasil QC `PASS` pada semua komponen**: Langsung gunakan dan serahkan video final kepada pengguna.
- **Jika hasil QC `FAIL` (Belum Sesuai)**:
  - Identifikasi *node*/metrik yang gagal, tambahkan penghitung eror (`Error_Count += 1`).
  - Optimalkan parameter/input di Chrome Dev secara otomatis (perbaiki *keyframe* pengunci, pertegas *negative/constraint prompt*, atau sesuaikan mode *frame*).
  - Klik *regenerate* di Google Flow dan kembali ke **Langkah 2**.
- **Batas Kritis (`Error_Count == 4`)**: Jika `Error_Count` mencapai `4` kali dan hasil QC ke-4 masih `FAIL`, **HENTIKAN loop otomatis secara paksa**.

### C. Kolaborasi Akhir (Human-in-the-Loop) & Format Tabel Laporan Sesi
- Jika loop berhenti karena batas 4 kali eror tercapai, tampilkan pesan standar:
  > *"Saya sudah mencoba mengoptimalkan generasi di Google Flow sebanyak 4 kali secara otomatis, namun hasil QC masih belum sempurna pada komponen [Sebutkan Komponen yang Gagal]. Ini adalah hasil terbaik terakhir saya. Mari kita periksa dan perbaiki bersama-sama. Berikut riwayat parameter yang sudah saya coba ubah: [Sebutkan riwayat perubahan]"*
- **Format Tabel Laporan Sesi (Wajib Ditampilkan)**:

| Percobaan ke- | Parameter Google Flow | Hasil QC Utama | Status Sesi |
| :--- | :--- | :--- | :--- |
| #1 (Awal) | `Veo 3.1 - Quality` + Locked Frames & Character Tags | PASS / FAIL (...) | Selesai / Mengulang Otomatis... |
