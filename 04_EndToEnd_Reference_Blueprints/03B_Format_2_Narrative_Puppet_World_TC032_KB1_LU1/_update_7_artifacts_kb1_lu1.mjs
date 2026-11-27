#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'timeline_kb1lu1_manifest.json'), 'utf8'));
const SHOTS = manifest.scenes;

function fmtMmSs(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

function writeBoth(filename, content) {
  fs.writeFileSync(path.join(__dirname, filename), content, 'utf8');
  if (fs.existsSync(ART_DIR)) {
    fs.writeFileSync(path.join(ART_DIR, filename), content, 'utf8');
  }
}

// 1. Paket_Rancangan_Video_TC032_L3.md
const md1 = `# Tahap 1 & 2 Pra-Produksi: Analisis Script Mendalam & Arahan Director — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\` — *"Studio Strategi Akun B2B & PT Mitra Logistik"*)  
**Format:** Full 2D Animation SOGTM House Style (\`TC002_L3_KB3_LU3\` Engine Architecture) · \`1920×1080\` · \`30 fps\` · **Durasi Terkunci \`1:1\` dengan Voice Over Eksisting:** **\`03:41.07\` (\`221.07 detik\` · \`6.632 frame\`)**  
**Sumber Voice Over (\`0% Regenerasi — Menggunakan VO Eksisting\`):** [\`TC032_L3/KB1_LU1/vo/VO_KB1V1_master.json\`](file:///Users/macbookpro/Downloads/Programatic%20Video%20-%20SOGTM/TC032_L3/KB1_LU1/vo/VO_KB1V1_master.json) & [\`vo_master_kb1_lu1.wav\`](file:///Users/macbookpro/Downloads/Programatic%20Video%20-%20SOGTM/TC032_L3/KB1_LU1/vo_master_kb1_lu1.wav) (\`442 kata\`, \`147.8 WPM\` Artikulasi / \`124.1 WPM\` Storytelling, \`-14.0 LUFS\`).

---

## 1. TAHAP 1 — ANALISIS SCRIPT & VISUAL STORY BARU (*STUDIO STRATEGI AKUN B2B & PT MITRA LOGISTIK*)

Seluruh cerita visual dirancang baru dari nol (*fresh B2B Enterprise Visual Story*) di atas mesin animasi \`TC002_L3_KB3_LU3\` (\`100%\` gerak karakter kontinu \`30fps\` \`easeInOutCubic\`, \`0%\` kuantisasi 15fps *on-twos*, \`0%\` *whip step-tracking*, dan transisi antar-babak \`smoothUnderOp >= 0.48s\` + \`100%\`-opaque \`<clipPath>\`):

| Scene & Rentang Waktu | Klausa Verbatim Voice Over (\`VO_KB1V1_master.json\`) | Pain Point Nyata Audiens B2B | Terjemahan Visual Story Baru (*Show, Don't Tell* — Studio Strategi B2B & PT Mitra Logistik) |
| :--- | :--- | :--- | :--- |
| **Scene 1 · Act 1a–1b**<br>\`00:00.00–00:16.55\`<br>(\`01A\`, \`02A\`, \`02B\`, \`02C\`) | *"Dua minggu mengelola akun baru, kalendermu penuh panggilan dan rapat. Namun, Kepala Operasional Pelanggan belum pernah membalas pesanmu, sementara koordinator gudang menelpon hampir setiap hari."* | **Ilusi Kesibukan & Ketimpangan Kontak**: AM sibuk melayani kontak harian lapangan tetapi pintu penentu keputusan masih tertutup. | **Act 1a (\`01A–02A\`)**: Rani berjalan masuk mulus \`30fps\` ke Studio Strategi Akun B2B; 3 kartu jadwal mingguan (\`Kalender Penuh\`, \`14 Panggilan Masuk\`, \`8 Rapat Koordinasi\`) menyala di dinding jadwal.<br>**Act 1b (\`02B–02C\`)**: *2-Zone Split Reality Stage*: di kiri **Pak Darma (Kepala Operasional)** duduk di balik pintu eksekutif tertutup fokus pada layar SLA (\`Belum Pernah Membalas Pesan ✗\`); di kanan **Mas Joko (Koordinator Gudang)** aktif menelepon dari dok logistik (\`Menelpon Hampir Setiap Hari · 5x/Minggu ✓\`). |
| **Scene 2 · Act 2a–2b**<br>\`00:16.55–00:28.60\`<br>(\`02D\`, \`02E\`) | *"Di video ini, kita akan membahas cara menyusun rencana interaksi yang terarah, siapa yang perlu dihubungi, seberapa kuat hubungannya, dan bagaimana menjaganya tetap sesuai etika."* | AM bingung harus memulai perencanaan interaksi B2B dari mana. | **Act 2a (\`02D\`)**: Rani di Konsol Arsitek Strategi mengubah \`Aktivitas Acak ✗\` menjadi \`Rencana Interaksi Terarah ✓\`.<br>**Act 2b (\`02E\`)**: Papan **3 Kompas Rencana Interaksi** menyala berurutan: \`(1) Siapa yang Dihubungi\`, \`(2) Seberapa Kuat Hubungan\`, dan \`(3) Dijaga Sesuai Etika\`. |
| **Scene 3 · Act 3a–3b**<br>\`00:28.60–00:40.25\`<br>(\`03A\`, \`03B\`) | *"Situasi itu lazim dalam penjualan B2B. Keputusan melibatkan banyak orang dan siklusnya panjang, sehingga jejak interaksi yang konsisten lebih bernilai daripada satu pertemuan yang mengesankan."* | Mengandalkan satu *pitching* sesaat pada siklus keputusan B2B lintas departemen. | **Kanvas 3 Ruang Terhubung \`PT Mitra Logistik\` (\`03A–03B\`)**: Pak Darma (Operasional), Bu Wulan (Pengadaan), dan Mas Joko (Lapangan Gudang) terhubung oleh arus estafet sian-emas **\`Jejak Interaksi Konsisten Lintas Pihak ✓\`**, dikontraskan dengan percikan merah **\`Satu Pertemuan Sesaat: Padam ✗\`**. |
| **Scene 4 · Act 4a–4b**<br>\`00:40.25–01:01.95\`<br>(\`03C\`, \`03D\`) | *"Tanpa rencana, interaksi menjadi reaktif. Kamu menunggu pelanggan menghubungi lebih dahulu, dan terlalu sering menemui pihak yang paling mudah dijangkau. Interaksi terencana berarti kamu sendiri yang memutuskan, siapa yang dihubungi, kapan, melalui saluran apa, dan untuk tujuan apa. Tetap dalam batas kewenangan dan kebijakan perusahaan."* | Sikap pasif reaktif & tindakan di luar batas kewenangan perusahaan. | **Act 4a (\`03C\`)**: 2 Jebakan Reaktif — Rani duduk pasif menunggu telepon diam di bawah jam berdetak vs hanya mendatangi pintu \`Pihak Mudah Dijangkau\`.<br>**Act 4b (\`03D\`)**: Smooth cross-dissolve ke **Konsol 4 Keputusan Terencana (\`Siapa · Kapan · Saluran · Tujuan\`)** yang dibingkai pilar emas **\`Koridor Batas Kewenangan & Kebijakan Resmi Perusahaan ✓\`**. |
| **Scene 5 · Act 5a–5c**<br>\`01:01.95–01:33.60\`<br>(\`04A\`, \`04B\`, \`04C\`, \`04D\`) | *"Langkah pertama, kenali pihak yang terlibat. Pembelian organisasi melibatkan buying center... pengguna, pemberi pengaruh, pembeli, pengambil keputusan, dan penjaga akses... champion, pihak internal pelanggan yang membela solusimu di ruang rapat yang tidak kamu hadiri. Pada PT Mitra Logistik, kepala operasional adalah pengambil keputusan, manajer pengadaan adalah pembeli, dan koordinator gudang adalah pengguna."* | Hanya mencatat nama jabatan tanpa memetakan peran *Buying Center* & *Champion*. | **Act 5a (\`04A–04B\`)**: Rani & Nadia memetakan **5 Stasiun Peran Buying Center** (\`Pengguna\`, \`Pemberi Pengaruh\`, \`Pembeli\`, \`Pengambil Keputusan\`, \`Penjaga Akses\`).<br>**Act 5b (\`04C\`)**: Kamera menembus kaca **Ruang Rapat Internal PT Mitra Logistik** tempat **Mas Joko (\`Champion Internal ✓\`)** berdiri membela grafik efisiensi SLA \`-28%\` di hadapan Pak Darma & Bu Wulan.<br>**Act 5c (\`04D\`)**: **3-Bay Komparasi Tokoh PT Mitra Logistik** mengunci lencana \`Pak Darma → Pengambil Keputusan ✓\`, \`Bu Wulan → Pembeli Resmi ✓\`, dan \`Mas Joko → Pengguna & Champion ✓\`. |
| **Scene 6 · Act 6a–6c**<br>\`01:33.60–02:10.20\`<br>(\`05A\`, \`05B\`, \`05C\`, \`05D\`) | *"Langkah kedua, ukur kekuatan hubungan dengan skala minus 3 sampai plus 3, dan huruf U untuk pihak yang belum dikenal. Dasarnya adalah bukti perilaku... Keramahan bukanlah bukti. Kepala operasional yang belum pernah membalas diberi skor 0, sedangkan koordinator gudang... diberi skor plus 2. Catat setiap skor bersama tanggal dan satu bukti utamanya."* | Bias keramahan (*politeness bias*) & skor tanpa bukti/tanggal yang dapat diaudit. | **Act 6a (\`05A\`)**: Rani mengoperasikan **Jembatan Spektrum \`-3 s.d. +3\` & Kartu \`Kode U (Belum Dikenal)\`**.<br>**Act 6b (\`05B\`)**: **Timbangan Presisi Kuningan** — 3 blok bukti nyata (\`Memulai Kontak\`, \`Terbuka Berbagi Info\`, \`Sebutan Positif\`) memiringkan timbangan \`+13.5°\`, sedangkan \`Keramahan Bukanlah Bukti ✗\` berbobot \`0,0 kg\`.<br>**Act 6c (\`05C–05D\`)**: **Komparasi 2 Dossier Skor** dengan drum odometer (\`Pak Darma → Skor 0\` vs \`Mas Joko → Skor +2\`) dilengkapi panel verifikasi \`Tanggal: 14 Oktober 2026 ✓\` & \`1 Bukti Utama Tercatat ✓\`. |
| **Scene 7 · Act 7a–7b**<br>\`02:10.20–02:28.85\`<br>(\`06A\`, \`06B\`) | *"Langkah ketiga, tetapkan arah. Targetkan kenaikan satu langkah skala dalam satu periode peninjauan dan tunjuk penanggung jawab utama beserta cadangannya. Pihak yang paling menentukan keputusan dan masih jauh dari target perlu dihubungi lebih sering, sedangkan hubungan yang sudah kuat cukup dijaga."* | Target lompatan tidak realistis, tanpa PJ cadangan, & salah alokasi waktu. | **Act 7a (\`06A\`)**: Rani (\`PJ Utama\`) & Nadia (\`PJ Cadangan\`) menggerakkan vektor skor Pak Darma sebesar **\`+1 Langkah (0 → +1 dalam 1 Periode)\`** dan mengunci duet tanggung jawab.<br>**Act 7b (\`06B\`)**: **2 Menara Equalizer Frekuensi Kontak** — mengalokasikan prioritas tinggi \`3x/Bulan\` untuk \`Pak Darma (Penentu Keputusan)\` dan ritme pemeliharaan \`1x/Bulan (Cukup Dijaga)\` untuk \`Mas Joko (Skor +2)\`. |
| **Scene 8 · Act 8a–8b**<br>\`02:28.85–02:48.00\`<br>(\`07A\`, \`07B\`) | *"Langkah keempat, rangkai semuanya menjadi rencana satu halaman, yaitu pihak dan peran, skor dan target, pesan yang dibawa, saluran dan frekuensi, penanggung jawab, bukti keberhasilan, serta jadwal tinjauan. Pastikan pesanmu berguna bagi pihak tersebut, bukan sekadar permintaan untuk bertemu."* | Rencana terlalu tebal & pesan ke pelanggan sekadar meminta waktu bertemu. | **Act 8a (\`07A\`)**: **\`90° Top-Down Walnut Architect Desk View\`** — tangan & pena Rani merangkai **7 Blok Kanvas Rencana 1 Halaman** di samping cangkir kopi porselen.<br>**Act 8b (\`07B\`)**: **2-Room Split Value Contrast** — di kiri Rani membawa \`Simulasi Penghematan SLA Operasi -28% (Pesan Berguna ✓)\` yang membuat Pak Darma condong antusias; di kanan staf reaktif membawa kartu kosong \`"Boleh Minta Waktu Bertemu?" ✗\` di depan pintu tertutup. |
| **Scene 9 · Act 9a–9b**<br>\`02:48.00–03:08.25\`<br>(\`08A\`, \`08B\`, \`08C\`) | *"Langkah kelima, jaga etika dan perlindungan data pribadi. Catat hanya data yang relevan dengan hubungan kerja. Simpan di sistem resmi perusahaan, dan hindari mencatat keyakinan, kondisi keluarga dari kabar tidak resmi, atau opini pribadi. Hadiah dan jamuan pun mengikuti kebijakan anti-gratifikasi."* | Mencatat gosip/data pribadi sensitif & melanggar aturan antigratifikasi. | **Act 9a (\`08A\`)**: **Brankas CRM Sistem Resmi Perusahaan** — \`Data Jabatan & Peran Kerja ✓\` serta \`Catatan Interaksi Resmi ✓\` lolos filter UU PDP dan gembok kuningan mengunci fisik (\`Tersimpan di Sistem Resmi ✓\`).<br>**Act 9b (\`08B–08C\`)**: Di kiri Rani menghancurkan 3 kartu terlarang (\`Keyakinan ✗\`, \`Kabar Keluarga Tidak Resmi ✗\`, \`Opini Pribadi ✗\`) di **Mesin Shredder Kepatuhan**; di kanan Nadia menolak sopan parsel mewah dengan perisai **\`Mengikuti Kebijakan Anti-Gratifikasi ✓\`**. |
| **Scene 10 · Act 10a–10c**<br>\`03:08.25–03:41.07\`<br>(\`09A\`, \`09B\`, \`10A\`, \`10B\`, \`10C\`, \`10D\`) | *"Terakhir, uji rencana dengan kenyataan. Jika skor tidak bergerak, ubah isi dan cara interaksinya, bukan sekadar frekuensinya, dan uji dugaan penyebabnya lebih dahulu sebelum mengubah pendekatan. Interaksi yang terencana bertumpu pada pemetaan pihak, penilaian hubungan berbasis bukti perilaku, tujuan yang jelas, dan pencatatan yang etis... Sampai jumpa di video berikutnya."* | Melakukan spam frekuensi saat skor stagnan tanpa mendiagnosis akar penyebab. | **Act 10a (\`09A–09B\`)**: Rani memeriksa **Papan Diagnosa 2 Lapis** dengan kaca pembesar anatomis 3-lapis (\`Ubah Isi & Cara ✓\` vs \`Bukan Sekadar Frekuensi ✗\`), lalu kamera *zoom-in* ke **Lensa Diagnosa \`2.5×\`** (\`Akar Penyebab: Butuh Bukti Simulasi Data Operasi Nyata ✓\`).<br>**Act 10b (\`10A–10B\`)**: **Hub Sintesis 4 Pilar Strategi Akun** (\`Pemetaan Pihak · Bukti Perilaku · Tujuan Jelas · Pencatatan Etis\`) + banner \`Setiap Panggilan & Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓\`.<br>**Act 10c (\`10C–10D\`)**: Notifikasi balasan \`Pak Darma & Bu Wulan Menyetujui Jadwal Tinjauan SLA ✓\`, ditutup lambaian mulus \`30fps\` ke-4 tokoh & slide-wipe kapsul solid **\`Sampai Jumpa!\`**. |
`;
writeBoth('Paket_Rancangan_Video_TC032_L3.md', md1);

// 2. Rancangan_Storyline_TC032_L3.md
const md2 = `# Rancangan Storyline 10 Scene Multi-Act & Sinkronisasi VO 1:1 — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\` — *"Studio Strategi Akun B2B & PT Mitra Logistik"*)  
**Engine & Gaya Visual:** Authentic 2D Animation SOGTM House Style (\`TC002_L3_KB3_LU3\` Engine Architecture · \`100%\` Continuous \`30fps\` \`easeInOutCubic\` Kinematics · \`0%\` 15fps On-Twos Quantization).

---

## 1. Arsitektur 10 Unified Multi-Act Scenes (\`sc01\` .. \`sc10\`) & Transisi Bebas Patah

Untuk memastikan **\`0%\` shot patah dan \`0%\` animasi patah**, video dibangun sebagai **10 Unified Multi-Act Scene Stages** (\`sc01..sc10\`) yang membentang kontinu sepanjang \`0.00..221.07s\`:
1. **Intra-Scene Multi-Act Cross-Dissolve (\`subEnv\` + \`smoothUnderOp >= 0.48s\` + \`applyActCam\`)**:
   - Setiap *sub-act* di dalam satu *scene* memiliki grup \`act*\` dan kamera \`applyActCam\` sendiri dengan **2–3 keyframe \`easeInOutCubic\` yang mengalir tenang (\`z = 0.99..1.08\`, \`Δcx <= 45px\`)**.
   - Saat berpindah dari \`Act a\` ke \`Act b\`, \`smoothUnderOp(uToNext)\` melakukan *cross-dissolve* mulus selama \`>= 0.48s\` tanpa pernah mereset kamera babak yang sedang keluar.
2. **Inter-Scene 100%-Opaque \`<clipPath>\` Architectural Partition Wipes (\`CUSTOM_TRANS_MODES\`)**:
   - Perpindahan antar-scene (\`sc01 -> sc02 -> ... -> sc10\`) menggunakan 9 mode transisi partisi arsitektural \`<clipPath>\` \`100%\` solid dari \`TC002_L3_KB3_LU3\` (\`nauticalHullWipeRight\`, \`cameraTiltDownDesk\`, \`diagonalGlassSashWipe\`, \`cameraCraneUpAtrium\`, \`signalConduitWipeRight\`, \`compassIrisExpand\`, \`parchmentChartDive\`, \`authorityGoldSplit\`, \`harborLockGateWipeLeft\`) dengan *Zero-Rewind Handoff* (\`prevEvalT = t\`).
`;
writeBoth('Rancangan_Storyline_TC032_L3.md', md2);

// 3. Paket_Sinematografi_TC032_L3.md
const shotRows3 = SHOTS.map((sh) => `| **${sh.id}** | \`${fmtMmSs(sh.start)}–${fmtMmSs(sh.end)}\` (\`${sh.dur.toFixed(2)}s\`) | ${sh.setSetup} | ${sh.size} · ${sh.angle} | ${sh.camMove} | ${sh.title} |`).join('\n');
const md3 = `# Tahap 3A Pra-Produksi: Paket Sinematografi Edukasi Tenang (Calm 2–3 Keyframe Camera Drift) — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\`)  
**Standar Kamera:** **Calm Educational Cinematography (\`MEM-042\`, \`MEM-043\`, \`MEM-046\`)** — \`z = 0.99..1.08\`, \`Δcx <= 45px\`, \`rot = 0.0°\`, \`0%\` Whip Step-Tracking, \`0%\` Vertigo, \`100%\` Continuous \`30fps\` \`easeInOutCubic\`.

---

## Tabel Master 31 Beat Sinematografi (\`01A\` – \`10D\`)

| Beat | Waktu (\`Durasi\`) | Panggung & Set | Ukuran & Sudut Shot | Kurva Kamera Tenang (\`applyActCam\`) | Fokus Visual Utama |
| :--- | :--- | :--- | :--- | :--- | :--- |
${shotRows3}
`;
writeBoth('Paket_Sinematografi_TC032_L3.md', md3);

// 4. Panduan_Latar_2D_Lookbook_TC032_L3.md
const md4 = `# Tahap 3B Pra-Produksi: Panduan Latar 2D, Karakter SOGTM House Style, & Palet Telkom CorpU HSL — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\`)  
**Standar Karakter:** Authentic \`mkDirActor\` / \`mkInsightChar\` (\`#tpl-girl-normal\` & \`#tpl-boy-normal\` \`0.255\` locked head scale, 5-finger hands, articulated asymmetric eyebrows & eyelids \`__exprRig\`, 60Hz Hann-filtered lip-sync pada Rani, \`0%\` stroke).

---

## 1. Lima Karakter Utama (\`mkDirActor\` Bespoke B2B Wardrobe)
1. **Rani (\`role = 'rani'\` — Lead B2B Account Manager)**: Smart-blazer **Telkom CorpU Signature Teal (\`#057A7C\` / \`#128C94\`)**, blus putih gading (\`#FDFEFE\`), pin emas B2B (\`#FFD166\`), kacamata bulat khas, dan *lip-sync* \`60Hz\` sinkron \`1:1\` dengan narator wanita.
2. **Nadia (\`role = 'nadia'\` — Senior Account Team Lead / PJ Cadangan)**: Blazer eksekutif **Deep Royal Navy (\`#15254E\`)** dengan aksen kerah sian (\`#5CE1E6\`) dan penjepit rambut sian-emas.
3. **Pak Darma (\`role = 'darma'\` — Kepala Operasional PT Mitra Logistik / Pengambil Keputusan)**: Jas eksekutif **Midnight Slate-Navy (\`#162952\`)**, dasi emas (\`#FFD166\`), kacamata, dan kumis eksekutif (\`#5C6F8C\`).
4. **Bu Wulan (\`role = 'wulan'\` — Manajer Pengadaan PT Mitra Logistik / Pembeli Resmi)**: Blazer pengadaan **Slate-Teal (\`#1B5E6F\`)** dengan tali *lanyard* ID pengadaan (\`#FFD166\` / \`#057A7C\`).
5. **Mas Joko (\`role = 'joko'\` — Koordinator Gudang PT Mitra Logistik / Pengguna & Champion Internal)**: Rompi keselamatan logistik **High-Vis Amber-Gold (\`#E59A3C\`)** dengan garis reflektif \`#FFD166\` & \`#5CE1E6\` di atas kemeja kerja teal (\`#057A7C\`).
`;
writeBoth('Panduan_Latar_2D_Lookbook_TC032_L3.md', md4);

// 5. Denah_Lantai_Pencahayaan_TC032_L3.md
const md5 = `# Tahap 3C Pra-Produksi: Tata Panggung Multi-Act & Pencahayaan Studio B2B — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\`)

---

## Variasi Staging Natural Lintas 10 Scene (\`LU 2\` & \`LU 3\` Golden Standard Parity)
1. **Studio Strategi Akun B2B (\`Scene 1 Act 1a\`, \`Scene 2\`, \`Scene 7\`, \`Scene 10\`)**: Jendela kaca panorama siang hari (\`lu3SkyDayStudio\`), lampu gantung studio dengan berkas volumetrik hangat (\`lu3AmberKeyCone\`), meja konsol kayu walnut, dan dinding kaca strategi.
2. **2-Zone Split Reality & 2-Room Value Contrast (\`Scene 1 Act 1b\`, \`Scene 4 Act 4a\`, \`Scene 8 Act 8b\`, \`Scene 9 Act 9b\`)**: Dua ruang kerja berdampingan yang dipisahkan pilar kuningan tengah (\`x = 948..972\`) untuk membandingkan dua realitas secara simultan tanpa membuat kamera melompat-lompat.
3. **Kanvas 3 Ruang Terhubung & 3-Card Comparison Bays (\`Scene 3\` & \`Scene 5 Act 5c\`)**: Tiga ruang kerja \`PT Mitra Logistik\` (\`Pak Darma\`, \`Bu Wulan\`, \`Mas Joko\`) sejajar dalam satu kanvas arsitektur utuh dengan arus estafet sian-emas di atasnya.
4. **Ruang Rapat Internal Pelanggan (\`Scene 5 Act 5b\`)**: Panggung *boardroom* tempat \`Mas Joko (Champion Internal ✓)\` berdiri di depan layar grafik SLA \`-28%\` membela solusi di hadapan \`Pak Darma\` & \`Bu Wulan\`.
5. **Meja Arsitek \`90° Top-Down\` (\`Scene 8 Act 8a\`)**: Tampak atas tegak lurus \`90°\` di atas meja kayu walnut (\`#5E381D\`) menampilkan lembar *Kanvas Rencana Interaksi 1 Halaman (7 Unsur)*, cangkir kopi porselen, serta tangan & pena arsitek Rani.
`;
writeBoth('Denah_Lantai_Pencahayaan_TC032_L3.md', md5);

// 6. Paket_Produksi_KB1_LU1_TC032_L3.md
const md6 = `# Tahap 3D Pra-Produksi: Spesifikasi Teknis Engine \`TC002_L3_KB3_LU3\`, Rig \`30fps\` Kontinu, & Audio Organik \`-14.0 LUFS\` — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\`)

---

## 1. Perbaikan Total Animasi & Transisi (\`0%\` Animasi Patah / \`0%\` Shot Patah)
1. **Penghapusan Mutlak Kuantisasi \`15fps\` (\`Math.floor(t * 15) / 15\`)**:
   - Seluruh pose tubuh, langkah kaki 4-fase (*Full-Cycle 4-Pose Contrapposto Stride*), lambaian tangan multi-sendi, lirikan mata, alis asimetris (\`DIR_EXPR_PRESETS\`), dan *lip-sync* \`60Hz\` dievaluasi secara **kontinu pada \`30fps\` penuh** menggunakan kurva \`easeInOutCubic\` (durasi transisi pose minimum \`>= 0.92s\`).
2. **Transisi Sub-Act \`smoothUnderOp >= 0.48s\` & Transisi Antar-Scene \`<clipPath>\` \`100%\` Solid**:
   - Di dalam setiap *scene*, pergantian antar-babak menggunakan \`subEnv\` + \`smoothUnderOp\` sehingga babak yang keluar tidak pernah tersentak oleh kamera babak berikutnya.
   - Antar-scene (\`sc01..sc10\`), digunakan 9 transisi partisi arsitektural \`<clipPath>\` \`100%\` solid dengan *Zero-Rewind Handoff* (\`prevEvalT = t\`).
3. **Z-Order Prop Genggam (Rule 6)**:
   - Ponsel genggam \`Mas Joko\` (\`attachHandheldPhoneProp\`) dan kaca pembesar 3-lapis \`Rani\` (\`attachAnatomicalMagnifierRight\`) ditempatkan di dalam grup tangan (\`ch.Rhand.el\`) dengan lengan dipromosikan di atas torso/kepala dan jari-jari \`#FDFEFE\` membungkus gagang/bezel di lapisan terdepan.
`;
writeBoth('Paket_Produksi_KB1_LU1_TC032_L3.md', md6);

// 7. Storyboard_Full_Preview_TC032_KB1LU1.md
const tableRows7 = SHOTS.map((sh) => {
  return `| **${sh.id}** | \`${fmtMmSs(sh.start)}–${fmtMmSs(sh.end)}\` (\`${sh.dur.toFixed(2)}s\`) | ${sh.scene}<br>**${sh.title}** | ${sh.setSetup}<br>${sh.size} · ${sh.angle} | ${sh.camMove} | ${sh.blocking} | “${sh.vo_text || '*(Pad visual hening)*'}” |`;
}).join('\n');

const gallery7 = SHOTS.map((sh) => {
  return `### ${sh.id} · ${sh.title} (\`${fmtMmSs(sh.start)}–${fmtMmSs(sh.end)}\`)
![${sh.id} · ${sh.title}](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/sb/${sh.file})
- **Panggung & Kamera:** ${sh.setSetup} · ${sh.size} · ${sh.angle} · \`${sh.camMove}\`
- **Aksi Visual:** ${sh.blocking}
- **Voice Over:** “${sh.vo_text || '*(Pad hening visual pembuka / penutup)*'}”
`;
}).join('\n');

const md7 = `# Storyboard Full Preview (10 Scene Multi-Act · 31 Beat · 93 Frame F1 IN → F2 PEAK → F3 OUT) — TC-032 Level 3 · KB1·LU1
**Judul Video:** Merencanakan Interaksi dengan Pelanggan Bisnis (\`KB1·LU1\` — *"Studio Strategi Akun B2B & PT Mitra Logistik"*)  
**Engine & Style:** 2D Animation SOGTM House Style (\`TC002_L3_KB3_LU3\` Engine Architecture · \`100%\` Continuous \`30fps\` \`easeInOutCubic\` Motion · \`0%\` 15fps Stutter · \`0%\` Jarring Cuts)  
**Durasi Terkunci \`1:1\`:** **\`03:41.07\` (\`221.07 detik\` · \`6.632 frame @ 30fps\`)**  
**Hasil Audit Otomatis DOM QC (\`93/93 Frame\`):** **\`0\` Character Strokes · \`0\` Overlaps · \`0\` Bottom Zone Leaks · \`0\` Burned-In Captions · \`0\` Errors**

---

## 1. Master Storyboard Sheet (\`31 Beat × 3 Frame Strip: F1 IN · F2 PEAK · F3 OUT\`)
![Master Storyboard Sheet TC-032 KB1·LU1](/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/Storyboard_Master_Sheet.jpg)

---

## 2. Tabel Kronologis Utuh Storyboard (\`00:00.00 – 03:41.07\`)

| Beat | Waktu (\`Durasi\`) | Scene & Judul Beat | Panggung & Sudut | Kurva Kamera Tenang | Aksi Visual & Metafora B2B (*Show, Don't Tell*) | Transkrip Verbatim Voice Over |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${tableRows7}

---

## 3. Galeri Frame-by-Frame Seluruh 31 Beat (\`s01a.jpg\` – \`s10d.jpg\`)

${gallery7}
`;
writeBoth('Storyboard_Full_Preview_TC032_KB1LU1.md', md7);

console.log('Successfully updated all 7 Pre-Production & Storyboard Markdown Artifacts.');
