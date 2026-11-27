# Standar Ilustrasi Whimsical Lineless (Illustrator MCP) & Animasi Jalan Multi-Sudut (`illustrator-whimsical-animator`)

Aturan ini berlaku otomatis saat membuat aset ilustrasi karakter/*environment* menggunakan server MCP `illustrator` (`illustrator-mcp-server`) maupun saat merender adegan 2.5D bergaya buku cerita/eksplainer sinematik (panduan lengkap & kode ExtendScript tersedia di `.agents/skills/illustrator-whimsical-animator/SKILL.md`):

1. **Gaya Whimsical Children's Book (Lineless Gouache/Watercolor — `0%` Blok Datar Polos)**:
   - **Wajib `stroke: none` (`stroked = false`)** dan **dilarang** memakai blok warna solid tunggal yang kaku/polos pada karakter maupun *environment*.
   - Setiap bentuk utama wajib memadukan: **(a) Multi-stop linear/radial gradients** untuk pencahayaan hangat & kedalaman ruang, **(b) Inner shading ber-Gaussian Blur / Feathering** di dalam *clipping mask* untuk bayangan lembut & rona pipi/lipatan kain, serta **(c) Tekstur Grain/Gouache halus (`6–14%` soft-light/overlay)** agar tampak organik seperti lukisan gouache/cat air.
   - Gambar karakter dalam perspektif **2.5D (`3/4` atau `samping`)** dan *environment* (pohon, atap genteng, jendela, jalan, tanaman) menggunakan kurva Bezier organik yang proporsional pada skala metrik dunia nyata (`Horizon Eye-Level 152 cm`).

2. **Struktur 7-Layer Rigging & Sendi Bulat Tumpang-Tindih (`0%` Celah Rotasi)**:
   - Pisahkan dokumen karakter ke dalam **7 layer induk terurut (atas ke bawah)**: `arm_front`, `head`, `torso`, `leg_front`, `leg_back`, `arm_back`, dan `background`.
   - Pangkal bahu, siku, pangkal paha, dan lutut **wajib dibuat membulat (*semicircular ball-joint*) dan saling tumpang tindih (*overlapping*)** dengan badan/segmen induknya sehingga tidak pernah muncul celah patah saat berotasi.

3. **Ekspor PNG Transparan `3x` & Animasi Jalan Gaya Kok Bisa (1-Kurva Utuh, Tanpa `360°` Turnaround)**:
   - Ekspor setiap layer secara terpisah ke **PNG transparan resolusi tinggi (`scale 3x` / `300%`, `artBoardClipping = true`)** ke folder aset proyek, lalu hubungkan ke pipeline `/openmotion-production` / Remotion / SOGTM Studio.
   - **Standar Walk Cycle Menyatu & Transisi Samping-ke-Depan (Hasil Studi Referensi Kok Bisa)**:
     - *Kaki & Lengan 1-Kurva Menyatu (`0%` Garis Patah)*: Seluruh tungkai dan lengan wajib berupa **satu kurva Bezier utuh (`M hip Q knee ankle` & `M shoulder Q elbow wrist`, `stroke-linecap: round`)** tanpa garis potong siku, lutut, pergelangan, atau oval sol sepatu yang memotong ujung kaki.
     - *Jalan dari Belakang (`180°`)*: Kubah rambut belakang wajib bersih tanpa garis-garis belahan kaku (hanya *soft rim sheen* sangat tipis `<= 14%` opacity), lengan melengkung keluar dari bahu dengan ruang bernapas di samping pinggang, dan kaki 1-kurva mengangkat ujung sepatu membulat secara bergantian.
     - *Dilarang Scene Turnaround `360°`*: Hindari memutar karakter `360°` di tempat. Untuk berpindah dari jalan menyamping menjadi menghadap depan (atau sebaliknya), perlambat langkah sambil menggeser posisi wajah/kacamata lebih dulu (*Head-Lead*), disusul bukaan baju tengah dan pembukaan simetris kedua lengan secara mulus (`easeInOutCubic`).
