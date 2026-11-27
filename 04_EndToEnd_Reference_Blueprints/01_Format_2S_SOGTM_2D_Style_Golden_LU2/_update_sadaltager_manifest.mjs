import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const manifestPath = path.join(__dirname, 'timeline_tc002_kb1_lu2_manifest.json');
const masterVoWav = path.join(__dirname, 'vo_master_unbroken.wav');
const envOutPath = path.join(__dirname, '_vo_env_60hz_lu2.json');

// Exact 18-block Sadaltager alignment: every cut sits inside a verified <= -64 dB RMS silence valley!
// VO 1.wav starts at 0.800s (800ms)
// VO 2.wav starts at 67.000s (67000ms)
// VO 3.wav starts at 159.800s (159800ms)
// Total = 281.000s = 8,430 frames @ 30fps (100% integer frames, 0 mid-word hot-cuts)
const BLOCKS = [
  {
    idx: 1, code: 'B01', slotIdx: 0, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_1', voSlice: [0.00, 19.80], prePadSec: 0.80,
    vStart: 0.000, vEnd: 20.600, dur: 20.600, frames: 618,
    envName: 'Pos Pendakian Fajar Alpen · Meja Peta, Beban Ransel, Morph Sepatu & Punggungan 6 Pijakan',
    label: 'Bekal Cukup ✓ · Sepatu Kuat ✓ · Daya Saing (Dalam) & Tren (Depan) · 6 Langkah',
    camDesc: 'camNull MCU Pos Peta (z=1.38) -> Linear Truck & Pull-Back ke Punggungan 6 Pijakan (z=1.08)',
    vo: 'Pendaki yang sudah membaca ramalan cuaca dan peta jalur masih harus memeriksa ranselnya: cukupkah bekal, dan kuatkah sepatunya? Di video ini, kita menoleh ke dalam untuk menilai daya saing sebuah fungsi, lalu menoleh ke depan untuk membaca tren, dalam enam langkah yang kamu kerjakan secara mandiri.',
    visual: 'MCU di pos pendakian fajar: Nadia mencatat peta cuaca sementara Raka mengangkat ransel besar (jeda reaksi 0.4s + lutut gemetar + manpu ? kontekstual), memeriksa botol bekal ✓, dan mengetuk sepatu usang di batu yang berasap poof bermorfosis menjadi sepatu gunung tangguh ✓. Kamera melakukan Truck kanan & Pull-Back mengikuti Raka & Nadia berjalan meniti 6 batu pijakan menuju puncak sambil menoleh ke ransel (Daya Saing) dan meneropong fajar (Membaca Tren).'
  },
  {
    idx: 2, code: 'B02', slotIdx: 1, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_1', voSlice: [19.80, 45.90],
    vStart: 20.600, vEnd: 46.700, dur: 26.100, frames: 783,
    envName: 'Meja Briefing Atasan & Lantai Operasional NOC NusaNet (Kontras Tempo Agen 18% Chat)',
    label: '80 Agen · Riwayat Terpusat · 24 Jam · Kontak Pertama 62% · 18% Chat Daring ✕',
    camDesc: 'camNull MCU Briefing Atasan (z=1.36) -> Lateral Parallax Truck (cy=525) menyusuri 5 Meja NOC',
    vo: 'Kita lanjutkan kasus NusaNet, perusahaan internet fiktif. Atasan meminta penilaian daya saing Layanan Pelanggan dan tiga tren prioritas. Datamu, sebagai angka ilustrasi: 80 agen berpengalaman, riwayat pelanggan terpusat, pusat bantuan 24 jam, penyelesaian pada kontak pertama 62 persen, dan hanya 18 persen agen yang mampu melayani percakapan daring.',
    visual: 'MCU di meja briefing: Atasan menyerahkan berkas misi NusaNet kepada Raka & Nadia. Kamera kemudian melakukan Lateral Truck mendatar (cy=525 terkunci, siluet monitor foreground bergerak parallax 1.45x) mengikuti Raka & Nadia menyusuri lantai kerja hidup: meja 80 Agen tenang, server Riwayat Terpusat, jam operasional 24 Jam, layar FCR 62%, hingga berhenti fokus pada Agen CS yang mengetik panik berkeringat di bawah tumpukan balon chat (18% Chat Daring ✕).'
  },
  {
    idx: 3, code: 'B03', slotIdx: 2, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_1', voSlice: [45.90, 65.555], postPadSec: 0.645,
    vStart: 46.700, vEnd: 67.000, dur: 20.300, frames: 609,
    envName: 'Langkah 1 · Ruang Aset Sumber Daya vs Konter Layanan Aktif & Papan Bukti ~5 Butir',
    label: 'Sumber Daya (Dimiliki) · Kapabilitas (Dilakukan) · ~5 Butir + Angka & Sumber ✓',
    camDesc: 'camNull MS Ruang Aset Kiri (z=1.32) -> Lateral Truck (cy=530) ke Konter Layanan & Papan Bukti',
    vo: 'Langkah pertama, daftarkan sumber daya dan kapabilitas. Sumber daya adalah hal yang dimiliki fungsi, seperti karyawan, peralatan, dan kas. Kapabilitas adalah hal yang mampu dilakukan fungsi, seperti melayani pelanggan. Daftarkan sekitar lima butir, lengkap dengan angka dan sumber datanya.',
    visual: 'MS kiri: Raka membuka lemari inventaris fisik yang membal menampilkan Karyawan, Peralatan, dan Kas (Sumber Daya). Kamera bergeser mendatar (cy=530) mengikuti aliran kerja ke konter tengah tempat Agen CS sigap menuntaskan masalah pelanggan (Kapabilitas), lalu Nadia menempelkan segel Angka & Sumber Data ✓ pada papan ~5 Butir.'
  },
  {
    idx: 4, code: 'B04', slotIdx: 3, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [0.00, 15.90],
    vStart: 67.000, vEnd: 82.900, dur: 15.900, frames: 477,
    envName: 'Langkah 2 · Koridor 4 Gerbang Pemindai Fisik V-R-I-O Menuju Podium Keunggulan',
    label: '[V] Bernilai · [R] Jarang · [I] Sulit Ditiru · [O] Siap -> Dasar Keunggulan ✓',
    camDesc: 'camNull MCU Gerbang V (z=1.36) -> Tracking Sejajar (cy=520) Mengikuti Karakter Tembus V-R-I-O',
    vo: 'Langkah kedua, uji dengan VRIO, yaitu empat pertanyaan: apakah bernilai, jarang dimiliki pesaing, sulit ditiru, dan apakah organisasi siap menangkap nilainya. Bila keempatnya ya, itu dapat menjadi dasar keunggulan.',
    visual: 'Raka & Nadia menguji kapsul kapabilitas melewati 4 gerbang pemindai fisik berurutan ([V] Bernilai, [R] Jarang, [I] Sulit Ditiru, [O] Organisasi Siap) sementara kamera melakukan Tracking mendatar sejajar (cy=520); lolos gerbang ke-4, kapsul bermorfosis menjadi Mahkota Dasar Keunggulan ✓ di atas podium.'
  },
  {
    idx: 5, code: 'B05', slotIdx: 4, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [15.90, 23.40],
    vStart: 82.900, vEnd: 90.400, dur: 7.500, frames: 225,
    envName: 'Uji Lapangan 2 Jalur · 80 Agen Lolos Podium vs Tatap Muka Kembar Pesaing di Gerbang [R]',
    label: '80 Agen: Lulus VRIO ✓ · Riwayat & 24 Jam: Setara Pesaing',
    camDesc: 'camNull Wide 2-Jalur (z=1.10) -> Dolly-In MCU (z=1.36) ke Reaksi Kembar Setara Pesaing',
    vo: 'Pada kasus ini, agen berpengalaman lulus. Riwayat pelanggan dan pusat bantuan 24 jam hanya setara pesaing.',
    visual: 'Jalur atas meloloskan tim 80 Agen ke podium emas (Lulus VRIO ✓). Kamera melakukan Dolly-In tajam ke Gerbang [R] jalur bawah saat troli Riwayat & 24 Jam berhenti mendadak berhadapan langsung dengan staf Pesaing yang membawa perangkat identik (percikan komedi Setara Pesaing).'
  },
  {
    idx: 6, code: 'B06', slotIdx: 5, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [23.40, 35.20],
    vStart: 90.400, vEnd: 102.200, dur: 11.800, frames: 354,
    envName: 'Insiden Gerbang [O] · Mesin Pencatatan Tua Berasap Dirombak Jadi Sistem Organisasi',
    label: 'V-R-I Lolos ✓ · Sistem Pencatatan Macet ✕ -> Perbaikan Organisasi ✓',
    camDesc: 'camNull MS Tracking V-R-I (z=1.24) -> Push-In MCU Mesin Macet & Upgrade Nadia (z=1.38)',
    vo: 'Penyelesaian pada kontak pertama bernilai, langka, dan sulit ditiru, tetapi sistem pencatatan belum mendukung, sehingga yang perlu dirancang adalah perbaikan organisasi, bukan perekrutan.',
    visual: 'Kontak Pertama melewati gerbang V, R, I dengan mulus, namun terhenti (jeda 0.4s) saat mesin pencatatan tua di Gerbang [O] batuk mengeluarkan asap tebal di bawah sorot merah. Kamera Push-In saat Raka memeriksa roda gigi macet dan Nadia memasang modul alur kerja baru yang bermorfosis hijau zamrud (Perbaikan Organisasi ✓) sambil mencoret papan Perekrutan ✕.'
  },
  {
    idx: 7, code: 'B07', slotIdx: 6, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [35.20, 47.20],
    vStart: 102.200, vEnd: 114.200, dur: 12.000, frames: 360,
    envName: 'Langkah 3 · Konter Penilaian Pelanggan & Ruang Bawah Aktivitas Pendukung Rantai Nilai',
    label: 'Nilai Pelanggan (Baik ✓ / Buruk ✕) · Aktivitas Pendukung · Hubungan ✓',
    camDesc: 'camNull MCU Ekspresi Konter Pelanggan (z=1.38) -> Pull-Back 2-Lantai Sinapsis Pendukung (z=1.04)',
    vo: 'Langkah ketiga, cek rantai nilai. Mulailah dari aktivitas tempat pelanggan menilai lebih baik atau lebih buruk daripada pesaing, lalu lihat aktivitas pendukungnya dan hubungan antaraktivitas.',
    visual: 'Dibuka dengan MCU pada konter layanan tempat pelanggan bereaksi langsung (Senyum Baik ✓ vs Kecewa Buruk ✕ dibanding jendela pesaing) saat Raka mengamati. Kamera kemudian Pull-Back menampakkan lantai bawah tempat Nadia menyalakan 3 meja Aktivitas Pendukung (IT, SOP, Pelatihan) yang terhubung pipa cahaya ke konter utama.'
  },
  {
    idx: 8, code: 'B08', slotIdx: 7, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [47.20, 62.10],
    vStart: 114.200, vEnd: 129.100, dur: 14.900, frames: 447,
    envName: 'Kontras Tempo CS Sigap vs Meja Operasi Tumpukan 3 Hari (+ Kopi Beruap) & Lensa Kasus',
    label: 'Agen Sigap ✓ · Tiket Operasi 3 Hari ✕ · Telusuri 1 Kasus Awal–Akhir ✓',
    camDesc: 'camNull MCU Agen CS (z=1.40) -> Whip-Truck (cy=545) ke Meja Operasi -> Wide Lensa 1 Kasus (z=1.04)',
    vo: 'Pada kasus ini, penyelesaian pada kontak pertama rendah bukan karena agen kurang mampu, melainkan karena tiket yang diteruskan ke Operasi menunggu rata-rata tiga hari. Telusuri satu kasus nyata dari awal sampai akhir untuk melihat hambatan seperti ini.',
    visual: 'MCU kiri: Agen CS mengetik cepat dan meluncurkan kapsul tiket dalam sekejap (✓). Kamera Whip-Truck mendatar (cy=545) mengikuti pipa tiket menghantam gunung map di meja Operasi tempat petugasnya santai memegang cangkir kopi beruap saat kalender berputar 3 HARI ✕. Kamera Pull-Back saat Raka & Nadia menelusuri jalur 1 kasus nyata dengan lensa pembesar.'
  },
  {
    idx: 9, code: 'B09', slotIdx: 8, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [62.10, 81.20],
    vStart: 129.100, vEnd: 148.200, dur: 19.100, frames: 573,
    envName: 'Langkah 4 · Meja Bedah SWOT (Bukti Mikroskop vs Asap Kesan, S: 80 Agen & W: 18% Chat)',
    label: 'Hasil Analisis ✓ (Bukan Kesan ✕) · S: 80 Agen ✓ · W: 18% Chat Daring ✕',
    camDesc: 'camNull Wide Peta SWOT (z=1.06) -> Push-In Meja Analisis (z=1.36) -> Truck S ke W (cy=535)',
    vo: 'Langkah keempat, rangkum dengan SWOT: kekuatan dan kelemahan dari dalam, serta peluang dan ancaman dari luar. Isilah dari hasil analisis, bukan kesan. Kekuatannya 80 agen berpengalaman. Kelemahannya hanya 18 persen agen menguasai percakapan daring.',
    visual: 'Raka & Nadia membentangkan peta kerja SWOT di meja riset. Kamera Push-In ke meja saat Raka menepis awan merah muda "Kesan" (poof ✕) dan Nadia menyegel berkas Hasil Analisis ✓, lalu kamera melakukan Truck mendatar dari panel Kekuatan (80 Agen ✓) ke konsol Kelemahan (18% Chat Daring ✕).'
  },
  {
    idx: 10, code: 'B10', slotIdx: 9, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_2', voSlice: [81.20, 92.175], postPadSec: 0.625,
    vStart: 148.200, vEnd: 159.800, dur: 11.600, frames: 348,
    envName: 'Jendela Eksternal (Chat UKM & Kios Pesaing) -> Momen Empati Hangat di Meja Pelatihan CS',
    label: 'O: Aplikasi Pesan UKM ✓ · T: Mandiri Pesaing ! · Kesenjangan ≠ Kesalahan ✓',
    camDesc: 'camNull MS Jendela Luar O & T (z=1.18) -> Gentle Dolly-In MCU Empati Agen CS (z=1.36)',
    vo: 'Peluangnya UKM makin terbiasa memakai aplikasi pesan, dan ancamannya layanan mandiri pesaing. Kelemahan berupa kesenjangan kapabilitas belum tentu kesalahan.',
    visual: 'Melalui jendela observasi terlihat pesawat kertas chat UKM (Peluang ✓) dan kios robot mandiri pesaing (Ancaman !). Setelah jeda emosi 0.35s, suhu cahaya berubah emas hangat dan kamera Dolly-In saat Nadia & Raka menghampiri Agen CS yang cemas, memasang jembatan modul pelatihan hingga sang agen tersenyum lega (Kesenjangan ≠ Kesalahan ✓).'
  },
  {
    idx: 11, code: 'B11', slotIdx: 10, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [0.00, 17.00],
    vStart: 159.800, vEnd: 176.800, dur: 17.000, frames: 510,
    envName: 'Langkah 5 · Dek Observatorium Malam: Teleskop Sinyal-Tren & Meja 4 Lensa Penyaring',
    label: '1 Sinyal vs Pola Tren Searah ✓ · Lingkup -> Pindai -> Saring -> Prioritaskan',
    camDesc: 'camNull MCU Raka di Teleskop (z=1.36) -> Pan Langit Komet Tren -> Track Meja 4 Lensa (z=1.22)',
    vo: 'Langkah kelima, kenali sinyal dan kelompokkan menjadi tren. Sinyal adalah satu kejadian yang diamati, sedangkan tren adalah pola dari beberapa sinyal yang searah. Tahapannya: tetapkan ruang lingkup, pindai secara luas, saring dan maknai, lalu prioritaskan.',
    visual: 'MCU pada Raka meneropong 1 titik sinyal berkedip, lalu kamera bergerak ke kubah langit saat 5 sinyal searah melebur bermorfosis menjadi Komet Tren ✓. Kamera kemudian menelusuri meja optik tempat Nadia memutar 4 lensa penyaring (Lingkup, Pindai Luas, Saring & Maknai, Prioritaskan).'
  },
  {
    idx: 12, code: 'B12', slotIdx: 11, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [17.00, 28.80],
    vStart: 176.800, vEnd: 188.600, dur: 11.800, frames: 354,
    envName: 'Tabung Fusi 2 Tren NusaNet & Meja Timbangan Fisik Batu Raksasa "Tren Global"',
    label: 'Pergeseran Saluran ✓ · Sensitivitas Biaya ✓ · Timbang Relevansi Fungsi ✓',
    camDesc: 'camNull MS Tabung Fusi Kiri (z=1.28) -> Lateral Truck MCU Timbangan Neraca Kanan (cy=520, z=1.36)',
    vo: 'Tiga sinyal digital menjadi satu tren pergeseran saluran, dan kenaikan pertanyaan tagihan menjadi tren sensitivitas biaya. Tren global tidak boleh disalin; timbang dulu relevansinya bagi fungsimu.',
    visual: 'Nadia menyatukan 3 sinyal digital menjadi Tren Pergeseran Saluran ✓ dan sinyal tagihan menjadi Sensitivitas Biaya ✓. Kamera melakukan Truck mendatar (cy=520) ke meja timbangan saat batu besar "TREN GLOBAL" mendarat miring ekstrem mengejutkan Raka, lalu dipahat Nadia (poof morph) menjadi permata Relevan Fungsi ✓ yang seimbang.'
  },
  {
    idx: 13, code: 'B13', slotIdx: 12, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [28.80, 43.50],
    vStart: 188.600, vEnd: 203.300, dur: 14.700, frames: 441,
    envName: 'Langkah 6 · Meja Taktis Matriks 2×2: Kuadran Atas (Rancang Sekarang & Rencana Cadangan)',
    label: 'Tinggi×Tinggi: Rancang Sekarang (Digital ✓) · Tinggi×Rendah: Cadangan & Pantau',
    camDesc: 'camNull Wide Meja Taktis (z=1.06) -> Push-In Kanan-Atas (z=1.36) -> Truck Kiri-Atas (cy=445)',
    vo: 'Langkah keenam, prioritaskan tren dengan matriks dampak dan kemungkinan. Dampak dan kemungkinan tinggi: rancang kebutuhan sekarang, seperti pergeseran ke saluran digital. Dampak tinggi tetapi kemungkinan rendah: siapkan rencana cadangan dan pantau.',
    visual: 'Raka & Nadia berdiri mengelilingi meja taktis matriks 2×2. Kamera Push-In ke kuadran kanan-atas saat Nadia menancapkan pion roket Saluran Digital (Rancang Sekarang ✓), lalu bergeser mendatar (cy=445) ke kuadran kiri-atas saat Raka mengaktifkan perisai Cadangan & periskop Pantau.'
  },
  {
    idx: 14, code: 'B14', slotIdx: 13, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [43.50, 54.30],
    vStart: 203.300, vEnd: 214.100, dur: 10.800, frames: 324,
    envName: 'Meja Taktis Matriks Bawah + Stempel Alasan Penempatan & Cincin Review Q1–Q4',
    label: 'Pekerjaan Rutin · Catat & Tinjau · Tulis Alasan & Tinjau Kuartal ✓',
    camDesc: 'camNull MCU Kanan-Bawah (z=1.32) -> Truck Kiri-Bawah (cy=575) -> Pull-Back Utuh Q1–Q4 (z=1.02)',
    vo: 'Dampak rendah tetapi kemungkinan tinggi: tangani sebagai pekerjaan rutin. Keduanya rendah: catat dan tinjau berkala. Tulis alasan penempatan, dan tinjau setiap kuartal.',
    visual: 'Kamera menyorot dekat roda gigi Pekerjaan Rutin di kanan-bawah, bergeser mendatar ke laci arsip Catat & Tinjau di kiri-bawah, lalu Pull-Back menampilkan seluruh meja saat Nadia membubuhkan stempel Alasan Penempatan ✓ dan cincin kalender Q1–Q4 menyala mengelilingi matriks.'
  },
  {
    idx: 15, code: 'B15', slotIdx: 14, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [54.30, 83.80],
    vStart: 214.100, vEnd: 243.600, dur: 29.500, frames: 885,
    envName: 'Meja Inspeksi Mutu 5 Kasus Masalah Umum (Uji Fisik Raka & Nadia Sebelum Serah Terima)',
    label: 'Cek Pesaing · Rujuk Bukti · Sinyal Lemah · Ubah/Singkirkan · Maks 3 Prioritas ✓',
    camDesc: 'camNull Multi-Shot Dinamis Meja Inspeksi (z=1.12 <-> z=1.34) Mengikuti 5 Pengujian Mutu',
    vo: 'Periksa juga masalah umum sebelum menyerahkan hasil. Bila semua sumber daya lulus VRIO, bandingkan dengan pesaing nyata. Bila SWOT berisi pernyataan umum, rujuk tiap butir ke temuan sebelumnya. Bila sinyal terlalu sedikit, cari sumber lain atau catat sebagai sinyal lemah. Bila tren global tidak cocok, ubah menjadi pertanyaan bagi fungsi atau singkirkan. Bila semua tren berdampak tinggi, urutkan dan batasi tiga prioritas.',
    visual: 'Di meja inspeksi mutu, Raka & Nadia menguji 5 draf bermasalah secara fisik: (1) menguji piala "Semua Lulus" di depan Cermin Pesaing Nyata, (2) mengaitkan pernyataan SWOT umum ke Jangkar Temuan, (3) memperkuat sinyal tipis & memberi label Sinyal Lemah, (4) mengubah balok Tren Global menjadi Lensa Pertanyaan Fungsi, dan (5) menyaring 8 alarm merah menjadi 3 Permata Prioritas ✓.'
  },
  {
    idx: 16, code: 'B16', slotIdx: 15, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [83.80, 105.40],
    vStart: 243.600, vEnd: 265.200, dur: 21.600, frames: 648,
    envName: 'Ruang Rapat Eksekutif · Perakitan Template 1 Lembar & Serah Terima Fisik Map ke Atasan',
    label: 'Template 1 Lembar (5 Bagian) · Prioritas: Chat Daring & Alur Tiket ✓',
    camDesc: 'camNull Wide Ruang Rapat (z=1.10) -> Dolly-In MCU Serah Terima Map Fisik ke Atasan (z=1.36)',
    vo: 'Rangkum semuanya dalam template satu lembar: uji VRIO untuk lima sumber daya, hambatan rantai nilai, SWOT ringkas satu sampai dua butir per kuadran, maksimal tiga tren prioritas beserta alasannya, dan kelemahan serta ancaman yang paling menekan untuk dibawa ke rancangan, misalnya keterampilan percakapan daring dan alur tiket.',
    visual: 'Di ruang rapat eksekutif, Nadia & Raka merakit 5 bagian ke dalam layar Template 1 Lembar hingga menyorot Chat Daring & Alur Tiket ✓. Lembar cetak biru terlipat menjadi Map Laporan fisik, dan kamera melakukan Dolly-In MCU saat Raka menyerahkan map langsung ke tangan Atasan (Rule 6 Z-Order genggaman jari di atas bezel).'
  },
  {
    idx: 17, code: 'B17', slotIdx: 16, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [105.40, 117.90],
    vStart: 265.200, vEnd: 277.700, dur: 12.500, frames: 375,
    envName: 'Jembatan Jurang Sintesis · Raka & Nadia Menyeberang Menuju Gerbang Kesenjangan',
    label: 'Daya Saing (Analisis) + Prioritas Tren -> Menemukan Kesenjangan ✓',
    camDesc: 'camNull MS Tebing Kiri (z=1.28) -> Lateral Horizon Track (cy=535) Mengikuti Langkah ke Gerbang',
    vo: 'Daya saing dinilai dari analisis, bukan kesan, dan tren diprioritaskan menurut dampak dan kemungkinan. Kelemahan serta ancaman yang paling menekan menjadi bahan untuk menemukan kesenjangan.',
    visual: 'Dua pilar kokoh (Daya Saing Analisis & Prioritas Tren) mengunci membentangkan jembatan di atas jurang. Kamera melakukan Tracking mendatar sejajar (cy=535) mengikuti langkah kaki Raka & Nadia menyeberangi jembatan menuju gerbang bercahaya Menemukan Kesenjangan ✓.'
  },
  {
    idx: 18, code: 'B18', slotIdx: 17, engine: 'kurz_kokbisa_2d',
    type: 'Full Animasi 2D Interactive Storytelling (Show, Don\'t Tell)',
    voPart: 'VO_3', voSlice: [117.90, 120.12], postPadSec: 1.08,
    vStart: 277.700, vEnd: 281.000, dur: 3.300, frames: 99,
    envName: 'Teras Senja Hangat Studio · Fokus Karakter & Kapsul Solid Sampai Jumpa!',
    label: 'Sampai Jumpa!',
    camDesc: 'camNull Warm Group MS (z=1.20) -> Silent Pull-Back Teras Senja (z=1.00, 0 SFX Kamera)',
    vo: 'Sampai jumpa di video selanjutnya.',
    visual: 'Di teras senja keemasan dengan bokeh hangat di latar depan, Atasan, Raka, dan Nadia tersenyum hangat melambaikan tangan saat kamera mundur perlahan (100% hening tanpa SFX zoom) bersama satu kapsul solid Sampai Jumpa!.'
  }
];

fs.writeFileSync(manifestPath, JSON.stringify(BLOCKS, null, 2), 'utf8');
console.log(`Updated ${manifestPath}: 18 blocks, 8430 frames, 281.000s.`);

// Assemble unbroken 281.000s Sadaltager Master VO WAV (0 hot-cut!)
const vo1Path = path.join(__dirname, 'vo', 'VO 1.wav');
const vo2Path = path.join(__dirname, 'vo', 'VO 2.wav');
const vo3Path = path.join(__dirname, 'vo', 'VO 3.wav');

const filterComplex = [
  `aevalsrc=0:c=stereo:s=48000:d=281.000[sil]`,
  `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=800|800[v1]`,
  `[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=67000|67000[v2]`,
  `[2:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=159800|159800[v3]`,
  `[sil][v1][v2][v3]amix=inputs=4:duration=first:dropout_transition=0:normalize=0,highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11[vo_out]`
].join(';');

execFileSync(FFMPEG, [
  '-y', '-i', vo1Path, '-i', vo2Path, '-i', vo3Path,
  '-filter_complex', filterComplex,
  '-map', '[vo_out]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le',
  masterVoWav
], { stdio: 'ignore' });

// Also copy to vo_master_313s_unbroken.wav alias if any legacy tool reads it
fs.copyFileSync(masterVoWav, path.join(__dirname, 'vo_master_313s_unbroken.wav'));

// Extract 60Hz mouth lip-sync envelope from Sadaltager master VO WAV
const buf = fs.readFileSync(masterVoWav);
let dataOffset = 44;
for (let i = 12; i < Math.min(buf.length - 8, 512); i++) {
  if (buf[i] === 0x64 && buf[i + 1] === 0x61 && buf[i + 2] === 0x74 && buf[i + 3] === 0x61) {
    dataOffset = i + 8;
    break;
  }
}
const sampleRate = buf.readUInt32LE(24);
const channels = buf.readUInt16LE(22);
const bytesPerSample = buf.readUInt16LE(34) / 8;
const frameStride = channels * bytesPerSample;
const totalPcmFrames = Math.floor((buf.length - dataOffset) / frameStride);
const durSec = totalPcmFrames / sampleRate;
const envFps = 60;
const totalEnvSteps = Math.ceil(durSec * envFps);
const LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

const rmsArr = new Float32Array(totalEnvSteps);
let peakRms = 0.001;
const winSamples = Math.floor(sampleRate / envFps);

for (let k = 0; k < totalEnvSteps; k++) {
  const s0 = k * winSamples;
  const s1 = Math.min(totalPcmFrames, s0 + winSamples);
  let sumSq = 0;
  let cnt = 0;
  for (let s = s0; s < s1; s += 2) {
    const pos = dataOffset + s * frameStride;
    if (pos + 2 <= buf.length) {
      const v = buf.readInt16LE(pos) / 32768.0;
      sumSq += v * v;
      cnt++;
    }
  }
  const rms = cnt > 0 ? Math.sqrt(sumSq / cnt) : 0;
  rmsArr[k] = rms;
  if (rms > peakRms) peakRms = rms;
}

let envStr = '';
for (let k = 0; k < totalEnvSteps; k++) {
  const norm = Math.min(1, Math.pow(rmsArr[k] / (peakRms * 0.72), 0.78));
  const idx = Math.max(0, Math.min(61, Math.round(norm * 61)));
  envStr += LUT[idx];
}

const slotVStart = BLOCKS.map((b) => Number(b.vStart.toFixed(4)));
fs.writeFileSync(envOutPath, JSON.stringify({
  durSec: Number(durSec.toFixed(3)),
  fps: envFps,
  slotVStart,
  envStr
}), 'utf8');
console.log(`Extracted Sadaltager 60Hz mouth envelope (${totalEnvSteps} steps, ${durSec.toFixed(2)}s) -> ${envOutPath}`);
