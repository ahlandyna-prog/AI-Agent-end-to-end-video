#!/usr/bin/env node
/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 — LOCKED SHOT LIST & TIMELINE MANIFEST BUILDER
   Aligns all 31 shots (10 scenes) 1:1 to VO_KB1V1_master.json (Female 165 WPM).
   Outputs:
     1) ../02_cinematography/ShotList_KB1V1_Pilot_LOCKED.md
     2) ./timeline_kb1lu1_manifest.json
     3) ./lib/kb1lu1_captions.js
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VO_PATH = path.join(__dirname, 'vo', 'VO_KB1V1_master.json');
const MANIFEST_OUT = path.join(__dirname, 'timeline_kb1lu1_manifest.json');
const MANIFEST_ALIAS = path.join(__dirname, 'timeline_kb1_lu1_manifest.json');
const SHOTLIST_OUT = path.resolve(__dirname, '../02_cinematography/ShotList_KB1V1_Pilot_LOCKED.md');
const CAPTIONS_OUT = path.join(__dirname, 'lib', 'kb1lu1_captions.js');

const voData = JSON.parse(fs.readFileSync(VO_PATH, 'utf8'));
const TOTAL_DUR = Number(voData.duration || 221.07);
const ALL_WORDS = voData.words || [];

function fmtMmSs(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

// 31 Beats across 10 Unified Multi-Act Scenes — Locked 1:1 to VO_KB1V1_master.json (221.07s / 6,632 frames @ 30fps)
const SHOTS_SPEC = [
  // SC01 · Paradoks Akun Baru
  {
    id: '01A', file: 's01a.jpg', scene: 'SC01 · Paradoks Akun Baru', setSetup: 'Studio Strategi Akun B2B', size: 'Wide (WS) → MS',
    angle: 'Eye-level', camMove: 'Calm Camera Drift z0.99→1.02 (0% Vertigo)', lens: '35mm',
    start: 0.00, end: 3.50, peakT: 3.05,
    title: 'Studio Strategi Akun B2B & Rani Masuk',
    blocking: '3.50s pad visual pembuka: Bumper modul TC-032 KB1 LU1 muncul; Rani berjalan masuk mulus 30fps (4-pose contrapposto stride) menuju Dinding Kalender & Aktivitas Akun Baru sementara Nadia bekerja aktif di konsol belakang',
    sfx: 'Fade-in · langkah kaki organik + Bumper Swoosh',
    cues: 'Bumper 0.18 · Rani berjalan 0.00..2.75'
  },
  {
    id: '02A', file: 's02a.jpg', scene: 'SC01 · Paradoks Akun Baru', setSetup: 'Studio Strategi Akun B2B', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Calm Camera Drift z1.02→1.04', lens: '35mm',
    start: 3.50, end: 8.20, peakT: 7.75,
    title: 'Dinding Kalender Mingguan Penuh Panggilan & Rapat',
    blocking: 'Rani menunjuk Dinding Kalender Akun Baru saat 3 kartu aktivitas muncul berurutan mengikuti VO: Minggu ke-2 Kalender Penuh (5.45s), 14 Panggilan Masuk (6.32s), dan 8 Rapat Mingguan (7.02s)',
    sfx: 'Sub-pop kartu ×3 · room tone studio',
    cues: 'kalendermu 5.45 · panggilan 6.32 · rapat 7.02'
  },
  {
    id: '02B', file: 's02b.jpg', scene: 'SC01 · Paradoks Akun Baru', setSetup: '2-Zone Split Reality (Kiri)', size: 'Medium (MS)',
    angle: 'Eye-level Split', camMove: 'Smooth Cross-Dissolve smoothUnderOp + Calm Drift z1.00→1.03', lens: '50mm',
    start: 8.20, end: 13.25, peakT: 12.15,
    title: 'Ruang Operasi Tertutup: Pak Darma Belum Membalas Pesan',
    blocking: 'Zona Kiri Split Reality: Pak Darma (Kepala Operasional) duduk fokus di balik meja monitor SLA dengan pintu eksekutif tertutup; kartu pesan Rani memunculkan status "Belum Pernah Membalas Pesan ✗" (10.53s)',
    sfx: 'Cross-dissolve halus · cross alert lembut',
    cues: 'Kepala Ops 8.87 · belum pernah membalas 10.53'
  },
  {
    id: '02C', file: 's02c.jpg', scene: 'SC01 · Paradoks Akun Baru', setSetup: '2-Zone Split Reality (Kanan)', size: 'Medium (MS)',
    angle: 'Eye-level Split', camMove: 'Calm Camera Drift z1.03→1.02', lens: '50mm',
    start: 13.25, end: 16.55, peakT: 15.80,
    title: 'Area Gudang: Mas Joko Menelpon Hampir Setiap Hari',
    blocking: 'Zona Kanan Split Reality: Mas Joko (Koordinator Gudang) berdiri di meja dok logistik memegang ponsel di atas telapak tangan (Rule 6 Z-Order) dengan kartu "Menelpon Hampir Setiap Hari · 5x/Minggu ✓" (14.10s)',
    sfx: 'Getar ponsel organik · sub-pop kartu',
    cues: 'koordinator gudang 13.15 · menelpon 14.10 · setiap hari 14.87'
  },
  // SC02 · 3 Kompas Rencana Interaksi
  {
    id: '02D', file: 's02d.jpg', scene: 'SC02 · 3 Kompas Rencana Interaksi', setSetup: 'Konsol Arsitek Strategi', size: 'Medium (MS)',
    angle: 'Eye-level', camMove: 'Partition Wipe + Calm Camera Drift z1.00→1.03', lens: '35mm',
    start: 16.55, end: 22.12, peakT: 21.15,
    title: 'Transformasi Aktivitas Acak ke Rencana Interaksi Terarah',
    blocking: 'Transisi <clipPath> nauticalHullWipeRight: Rani berdiri di Konsol Arsitek Strategi mengubah kartu "Sebelum · Aktivitas Acak ✗" menjadi "Sesudah · Rencana Interaksi Terarah ✓" (19.03s) + Teks Kinetik riseBlur',
    sfx: 'Partition wipe · swoosh konduit · check chime',
    cues: 'Di video ini 17.05 · rencana interaksi terarah 19.03'
  },
  {
    id: '02E', file: 's02e.jpg', scene: 'SC02 · 3 Kompas Rencana Interaksi', setSetup: 'Papan 3 Kompas Strategi', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Camera Drift z1.00→1.02', lens: '35mm',
    start: 22.12, end: 28.60, peakT: 27.85,
    title: 'Tiga Kompas Rencana Interaksi: Siapa, Kekuatan & Etika',
    blocking: 'Rani menunjuk 3 Kartu Kompas yang muncul satu per satu (popCardUniform + Spotlight Dimming): (1) Siapa yang Dihubungi (21.92s), (2) Seberapa Kuat Hubungan (23.52s), dan (3) Dijaga Sesuai Etika (25.62s)',
    sfx: 'Sub-pop kartu ×3 · soft chime',
    cues: 'siapa 21.92 · seberapa kuat 23.52 · sesuai etika 26.80'
  },
  // SC03 · Siklus B2B PT Mitra Logistik
  {
    id: '03A', file: 's03a.jpg', scene: 'SC03 · Siklus B2B PT Mitra Logistik', setSetup: 'Kanvas 3 Ruang PT Mitra Logistik', size: 'Wide Multi-Room',
    angle: 'Eye-level Architectural Cutaway', camMove: 'Girder Wipe + Calm Camera Drift z1.00→1.03', lens: '28mm',
    start: 28.60, end: 35.70, peakT: 34.65,
    title: 'PT Mitra Logistik: Keputusan Melibatkan Banyak Orang & Siklus Panjang',
    blocking: 'Transisi <clipPath> cameraTiltDownDesk ke Kanvas 3 Ruang PT Mitra Logistik: Pak Darma (Operasional), Bu Wulan (Pengadaan), dan Mas Joko (Lapangan Gudang) bekerja aktif saat kartu peran siklus panjang muncul berurutan',
    sfx: 'Girder wipe · sub-pop ×3 · ambience kantor B2B',
    cues: 'penjualan B2B 29.87 · banyak orang 32.54 · siklus panjang 33.35'
  },
  {
    id: '03B', file: 's03b.jpg', scene: 'SC03 · Siklus B2B PT Mitra Logistik', setSetup: 'Kanvas 3 Ruang PT Mitra Logistik', size: 'Wide Multi-Room',
    angle: 'Eye-level Architectural Cutaway', camMove: 'Calm Camera Drift z1.03→1.00', lens: '28mm',
    start: 35.70, end: 40.25, peakT: 39.65,
    title: 'Estafet Jejak Interaksi Konsisten vs Satu Pertemuan Sesaat',
    blocking: 'Arus estafet sian-emas ("Jejak Interaksi Konsisten Lintas Pihak ✓" 35.63s) mengalir menyalakan ketiga ruang Pak Darma, Bu Wulan & Mas Joko, dikontraskan dengan kartu bawah "Satu Pertemuan Sesaat: Padam ✗" (38.40s)',
    sfx: 'Relay chime · cross alert bawah',
    cues: 'jejak interaksi konsisten 35.63 · satu pertemuan 38.40'
  },
  // SC04 · Reaktif vs Terencana & Koridor Kewenangan
  {
    id: '03C', file: 's03c.jpg', scene: 'SC04 · Reaktif vs Terencana', setSetup: 'Panggung 2 Jebakan Reaktif', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level Split', camMove: 'Diagonal Sash Wipe + Calm Drift z1.00→1.02', lens: '35mm',
    start: 40.25, end: 49.75, peakT: 49.10,
    title: 'Jebakan Pola Reaktif: Menunggu Dihubungi & Hanya ke Pihak Mudah',
    blocking: 'Transisi <clipPath> diagonalGlassSashWipe: Kiri Rani duduk pasif di samping telepon diam & jam berdetak ("Menunggu Pelanggan Menghubungi ✗" 44.03s); kanan pintu eksekutif terkunci vs pintu terbuka ("Hanya ke Pihak Mudah Dijangkau ✗" 48.04s)',
    sfx: 'Diagonal wipe · detak jam · cross alert ×2',
    cues: 'reaktif 42.79 · menunggu 44.03 · mudah dijangkau 48.04'
  },
  {
    id: '03D', file: 's03d.jpg', scene: 'SC04 · Reaktif vs Terencana', setSetup: 'Konsol 4 Keputusan & Koridor Kewenangan', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.03→1.01', lens: '35mm',
    start: 49.75, end: 61.95, peakT: 59.50,
    title: '4 Keputusan Terencana dalam Koridor Batas Kewenangan Perusahaan',
    blocking: 'Smooth cross-dissolve ke Rani di Konsol 4 Kuadran Keputusan: (1) Siapa (53.57s), (2) Kapan (54.60s), (3) Saluran (55.55s), (4) Tujuan (56.97s), dibingkai pilar emas "Koridor Batas Kewenangan & Kebijakan Resmi Perusahaan ✓" (58.65s)',
    sfx: 'Sub-pop ×4 · lock chime koridor kewenangan',
    cues: 'siapa 53.57 · kapan 54.60 · saluran 55.55 · tujuan 56.97 · kewenangan 59.12'
  },
  // SC05 · Langkah 1 — Buying Center & Champion
  {
    id: '04A', file: 's04a.jpg', scene: 'SC05 · Langkah 1 — Buying Center', setSetup: 'Hall Panorama Buying Center', size: 'Wide (WS)',
    angle: 'Eye-Level → Overview', camMove: 'Crane Wipe + Calm Camera Tilt z1.04→1.00', lens: '28mm',
    start: 61.95, end: 65.25, peakT: 64.50,
    title: 'Langkah Pertama: Kenali Pihak yang Terlibat di Buying Center',
    blocking: 'Transisi <clipPath> cameraCraneUpAtrium + Stepper #1: Rani dan Team Lead Nadia berdiri di balkon strategi memetakan Peta Buying Center Organisasi sementara kamera mengalir halus dari Eye-Level ke Overview',
    sfx: 'Crane wipe · tick stepper #1',
    cues: 'Langkah pertama 62.49 · pihak terlibat 63.40'
  },
  {
    id: '04B', file: 's04b.jpg', scene: 'SC05 · Langkah 1 — Buying Center', setSetup: 'Hall Panorama 5 Peran Buying Center', size: 'Wide Overview',
    angle: 'High-Angle Overview', camMove: 'Calm Camera Drift z1.00→1.01 (0% Whip Tracking)', lens: '28mm',
    start: 65.25, end: 75.80, peakT: 74.85,
    title: 'Lima Peran Buying Center dalam Pembelian Organisasi',
    blocking: 'Rani & Nadia memandu kemunculan 5 Kartu Stasiun Buying Center berurutan mengikuti VO: (1) Pengguna (70.90s), (2) Pemberi Pengaruh (71.38s), (3) Pembeli (72.35s), (4) Pengambil Keputusan (73.16s), dan (5) Penjaga Akses (74.21s)',
    sfx: 'Sub-pop kartu ×5 berurutan',
    cues: 'pengguna 70.90 · pengaruh 71.38 · pembeli 72.35 · keputusan 73.16 · penjaga akses 74.21'
  },
  {
    id: '04C', file: 's04c.jpg', scene: 'SC05 · Langkah 1 — Buying Center', setSetup: 'Ruang Rapat Internal Pelanggan', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level Boardroom', camMove: 'Smooth Cross-Dissolve + Gentle Push-In z1.00→1.05', lens: '35mm',
    start: 75.80, end: 84.70, peakT: 82.80,
    title: 'Peran Tambahan (+1): Champion Internal di Ruang Rapat Tertutup',
    blocking: 'Smooth cross-dissolve ke dalam Ruang Rapat Internal PT Mitra Logistik (tanpa kehadiran Rani): Mas Joko berdiri di layar presentasi membela usulan efisiensi SLA -28% ("Champion Internal ✓" 79.02s) di hadapan Pak Darma & Bu Wulan',
    sfx: 'Cross-dissolve halus · check chime champion',
    cues: 'champion 79.02 · membela solusimu 81.68 · ruang rapat 82.44'
  },
  {
    id: '04D', file: 's04d.jpg', scene: 'SC05 · Langkah 1 — Buying Center', setSetup: '3-Bay Komparasi PT Mitra Logistik', size: 'Wide 3-Card Bay',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.02', lens: '35mm',
    start: 84.70, end: 93.60, peakT: 92.40,
    title: 'Pemetaan Nyata 3 Tokoh PT Mitra Logistik',
    blocking: 'Smooth cross-dissolve ke 3 Stasiun Tokoh PT Mitra Logistik sejajar (0% whip tracking): Pak Darma → Pengambil Keputusan ✓ (86.37s), Bu Wulan → Pembeli Resmi ✓ (89.22s), dan Mas Joko → Pengguna & Champion ✓ (91.15s)',
    sfx: 'Sub-pop lencana ×3 · confirm chime',
    cues: 'Kepala Ops 86.37 · Manajer Pengadaan 89.22 · Koordinator Gudang 91.15'
  },
  // SC06 · Langkah 2 — Skala Hubungan & Bukti Perilaku
  {
    id: '05A', file: 's05a.jpg', scene: 'SC06 · Langkah 2 — Skala Hubungan', setSetup: 'Jembatan Spektrum Skala -3..+3 & U', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Conduit Wipe + Calm Drift z1.00→1.03', lens: '35mm',
    start: 93.60, end: 102.60, peakT: 101.60,
    title: 'Spektrum Kekuatan Hubungan: Skala −3 s.d. +3 & Kode U',
    blocking: 'Transisi <clipPath> signalConduitWipeRight + Stepper #2: Rani mengoperasikan Papan Spektrum 7 Tingkat (-3 Menolak Keras s.d. +3 Pembela Kuat @ 97.25s) ditambah kartu khusus "Kode U · Belum Dikenal (Unknown)" (99.71s)',
    sfx: 'Conduit wipe · tick spektrum ×7 · pop kartu U',
    cues: 'Langkah kedua 94.18 · skala -3..+3 97.25 · huruf U 99.85'
  },
  {
    id: '05B', file: 's05b.jpg', scene: 'SC06 · Langkah 2 — Skala Hubungan', setSetup: 'Timbangan Presisi Bukti Perilaku', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.03→1.01', lens: '50mm',
    start: 102.60, end: 115.90, peakT: 114.80,
    title: 'Timbangan Presisi: 3 Bukti Perilaku vs Keramahan Bukanlah Bukti',
    blocking: 'Smooth cross-dissolve ke Timbangan Presisi Kuningan: 3 blok bukti nyata (1. Memulai Kontak 106.12s, 2. Terbuka Berbagi Info 108.05s, 3. Sebutan Positif 110.77s) memiringkan lengan timbangan +13.5°, sedangkan kartu kiri "Keramahan Bukanlah Bukti ✗" (113.74s) berbobot 0,0 kg',
    sfx: 'Bobot bukti ×3 · hening kontras pada Keramahan',
    cues: 'bukti perilaku 103.77 · kontak 106.64 · terbuka 108.45 · keramahan 113.74'
  },
  {
    id: '05C', file: 's05c.jpg', scene: 'SC06 · Langkah 2 — Skala Hubungan', setSetup: 'Papan Komparasi 2 Dossier Skor', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.03', lens: '35mm',
    start: 115.90, end: 126.15, peakT: 125.35,
    title: 'Komparasi Dossier Skor: Pak Darma Skor 0 vs Mas Joko Skor +2',
    blocking: 'Smooth cross-dissolve ke 2 Dossier Berdampingan: Dossier Kiri Pak Darma bergulir ke Skor 0 (Belum Pernah Membalas @ 118.69s), sedangkan Dossier Kanan Mas Joko bergulir odometer ke Skor +2 (Rutin Menelpon & Terbuka Berbagi Keluhan @ 124.49s)',
    sfx: 'Odometer roll ×2 · confirm chime',
    cues: 'skor nol 118.69 · koordinator gudang 120.43 · plus dua 124.49'
  },
  {
    id: '05D', file: 's05d.jpg', scene: 'SC06 · Langkah 2 — Skala Hubungan', setSetup: 'Papan Komparasi 2 Dossier Skor (Fokus Audit)', size: 'Medium Close (MCU)',
    angle: 'Eye-level', camMove: 'Smooth Focus Push-In z1.03→1.06', lens: '50mm',
    start: 126.15, end: 130.20, peakT: 129.55,
    title: 'Wajib Catat Setiap Skor Bersama Tanggal & 1 Bukti Utama',
    blocking: 'Kamera push-in halus menyorot panel verifikasi bawah di kedua dossier: baris "Tanggal Penilaian: 14 Oktober 2026 ✓" (127.39s) dan "1 Bukti Utama Tercatat Resmi ✓" (128.33s) mengunci di bawah skor',
    sfx: 'Sub-pop audit ×2 · stamp tick',
    cues: 'Catat 126.42 · tanggal 127.39 · bukti utama 128.33'
  },
  // SC07 · Langkah 3 — Target +1, PJ & Prioritas
  {
    id: '06A', file: 's06a.jpg', scene: 'SC07 · Langkah 3 — Target & Prioritas', setSetup: 'Meja Vektor Target & Duet PJ', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Compass Iris Wipe + Calm Drift z1.00→1.03', lens: '35mm',
    start: 130.20, end: 140.40, peakT: 139.50,
    title: 'Vektor Target +1 Langkah & Duet PJ Utama / Cadangan',
    blocking: 'Transisi <clipPath> compassIrisExpand + Stepper #3: Rani (kiri) & Nadia (kanan) menggerakkan vektor skor Pak Darma dari Skor Awal 0 menuju "Target: Skor +1 (+1 Langkah / 1 Periode) ✓" (133.10s) serta mengunci kartu PJ Utama Rani & PJ Cadangan Nadia (137.18s)',
    sfx: 'Iris wipe · vector slide · pop kartu PJ ×2',
    cues: 'Langkah ketiga 130.84 · satu langkah 134.16 · penanggung jawab 137.18'
  },
  {
    id: '06B', file: 's06b.jpg', scene: 'SC07 · Langkah 3 — Target & Prioritas', setSetup: 'Menara Equalizer Frekuensi Kontak', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.03', lens: '35mm',
    start: 140.40, end: 148.85, peakT: 148.10,
    title: 'Equalizer Prioritas Kontak: Pak Darma 3×/Bulan vs Mas Joko 1×/Bulan',
    blocking: 'Smooth cross-dissolve ke 2 Menara Equalizer Alokasi Waktu: Menara Kiri (Pak Darma · Penentu Keputusan & Jauh dari Target) menyala 3 tingkat "Dihubungi Lebih Sering: 3x/Bulan ✓" (141.13s) vs Menara Kanan (Mas Joko · Skor +2) "Cukup Dijaga: 1x/Bulan ✓" (146.18s)',
    sfx: 'Equalizer bar chime ×3 · steady lock 1×',
    cues: 'menentukan keputusan 141.13 · lebih sering 144.34 · cukup dijaga 147.32'
  },
  // SC08 · Langkah 4 — Kanvas 1 Halaman & Pesan Bernilai
  {
    id: '07A', file: 's07a.jpg', scene: 'SC08 · Langkah 4 — Rencana 1 Halaman', setSetup: 'Meja Arsitek Top-Down 90°', size: 'Close-Up Overhead',
    angle: 'Top-Down 90°', camMove: 'Parchment Dive Wipe + Calm Overhead Drift z1.00→1.03→1.01', lens: 'Overhead',
    start: 148.85, end: 162.35, peakT: 161.65,
    title: 'Meja Arsitek 90° Top-Down: Kanvas Rencana 1 Halaman (7 Unsur)',
    blocking: 'Transisi <clipPath> parchmentChartDive ke Meja Kayu Walnut 90° Top-Down (standar emas LU3 B01 Act 1b): tangan & pena arsitek Rani merangkai 7 Blok Rencana 1 Halaman berurutan (1. Pihak & Peran, 2. Skor & Target, 3. Pesan, 4. Saluran & Frekuensi, 5. PJ, 6. Bukti Keberhasilan, 7. Jadwal Tinjauan)',
    sfx: 'Parchment scroll · sub-pop 7 blok berurutan',
    cues: 'satu halaman 151.57 · 7 unsur 153.38..160.87'
  },
  {
    id: '07B', file: 's07b.jpg', scene: 'SC08 · Langkah 4 — Rencana 1 Halaman', setSetup: '2-Room Split Kontras Nilai Pesan', size: 'Medium-Wide Split',
    angle: 'Eye-level Split', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.02', lens: '50mm',
    start: 162.35, end: 168.00, peakT: 167.35,
    title: 'Kontras 2 Ruang: Pesan Berguna & Bernilai vs Sekadar Minta Bertemu',
    blocking: 'Smooth cross-dissolve ke Split 2 Ruang: Ruang Kiri Rani mempresentasikan "Simulasi Penghematan SLA Operasi -28% (Pesan Berguna ✓)" (163.37s) sehingga Pak Darma condong antusias; Ruang Kanan staf reaktif memegang kartu kosong "Boleh Minta Waktu Bertemu? ✗" (165.70s) di depan pintu tertutup',
    sfx: 'Check chime kiri · cross alert kanan',
    cues: 'pesanmu berguna 163.37 · sekadar bertemu 165.70'
  },
  // SC09 · Langkah 5 — Etika, UU PDP & Antigratifikasi
  {
    id: '08A', file: 's08a.jpg', scene: 'SC09 · Langkah 5 — Etika & UU PDP', setSetup: 'Brankas CRM Sistem Resmi Perusahaan', size: 'Medium-Wide → MCU',
    angle: 'Eye-level', camMove: 'Authority Gold Split Wipe + Smooth Track-In z1.00→1.08', lens: '35mm→50mm',
    start: 168.00, end: 178.30, peakT: 177.50,
    title: 'Filter UU PDP & Brankas CRM Sistem Resmi Perusahaan',
    blocking: 'Transisi <clipPath> authorityGoldSplit + Stepper #5: Rani memasukkan (1) Data Jabatan & Peran Kerja ✓ (173.28s) dan (2) Catatan & Bukti Interaksi Resmi ✓ ke Brankas CRM, lalu belenggu gembok kuningan mengunci fisik ("Tersimpan di Sistem Resmi ✓" 175.78s)',
    sfx: 'Gold split wipe · check ×2 · gembok brankas mengunci',
    cues: 'Langkah kelima 168.64 · data relevan 173.28 · sistem resmi 175.78'
  },
  {
    id: '08B', file: 's08b.jpg', scene: 'SC09 · Langkah 5 — Etika & UU PDP', setSetup: 'Stasiun Penapis UU PDP & Shredder (Kiri)', size: 'Medium (MS)',
    angle: 'Eye-level Split', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.03', lens: '35mm',
    start: 178.30, end: 184.15, peakT: 183.50,
    title: 'Penapis UU PDP: Hancurkan Data Keyakinan, Kabar Keluarga & Opini',
    blocking: 'Smooth cross-dissolve ke Stasiun Kepatuhan: di sisi kiri Rani memasukkan 3 kartu merah terlarang ke mesin penghancur kertas (Shredder): (1) Keyakinan Pribadi ✗ (179.24s), (2) Kondisi Keluarga dari Kabar Tidak Resmi ✗ (180.65s), dan (3) Opini Pribadi ✗ (182.60s)',
    sfx: 'Paper shredder organik ×3 · cross alert',
    cues: 'keyakinan 179.24 · keluarga 180.65 · opini 182.60'
  },
  {
    id: '08C', file: 's08c.jpg', scene: 'SC09 · Langkah 5 — Etika & UU PDP', setSetup: 'Stasiun Kepatuhan Antigratifikasi (Kanan)', size: 'Medium (MS)',
    angle: 'Eye-level Split', camMove: 'Calm Camera Drift z1.03→1.01', lens: '35mm',
    start: 184.15, end: 188.25, peakT: 187.60,
    title: 'Tolak Parsel & Jamuan: Patuh Kebijakan Anti-Gratifikasi',
    blocking: 'Di stasiun kanan, Nadia & Rani menolak sopan bingkisan parsel mewah di atas meja konter saat kartu perisai hijau-emas "Mengikuti Kebijakan Anti-Gratifikasi ✓" (185.81s) mengunci tegas',
    sfx: 'Shield lock chime · room tone',
    cues: 'Hadiah jamuan 184.73 · anti-gratifikasi 186.33'
  },
  // SC10 · Langkah 6 — Uji Kenyataan, 4 Pilar & Penutup
  {
    id: '09A', file: 's09a.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Papan Diagnosa 2 Lapis', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Harbor Gate Wipe + Calm Drift z1.00→1.03', lens: '35mm',
    start: 188.25, end: 197.70, peakT: 196.95,
    title: 'Uji Rencana dengan Kenyataan: Ubah Isi & Cara, Bukan Frekuensi',
    blocking: 'Transisi <clipPath> harborLockGateWipeLeft + Stepper #6: Rani (memegang kaca pembesar anatomis 3-lapis di tangan kanan) memeriksa gejala "Skor Pak Darma Tetap 0" (191.97s), menyalakan kartu "Ubah Isi & Cara Interaksinya ✓" (193.31s), dan mencoret "Bukan Sekadar Tambah Frekuensi ✗" (195.58s)',
    sfx: 'Gate wipe · check chime · cross alert',
    cues: 'Terakhir uji 188.90 · skor tidak bergerak 192.24 · ubah isi 193.31 · frekuensi 195.92'
  },
  {
    id: '09B', file: 's09b.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Papan Diagnosa Lapisan Bawah (2.5× Loupe)', size: 'Medium Close (MCU)',
    angle: 'Eye-level Focus', camMove: 'Smooth Focus Track-In z1.03→1.08', lens: '50mm',
    start: 197.70, end: 201.60, peakT: 200.85,
    title: 'Lensa Diagnosa 2.5×: Uji Dugaan Akar Penyebab Lebih Dahulu',
    blocking: 'Kamera push-in halus ke Lapisan Bawah Papan Diagnosa (2.5× Lensa Akar Penyebab): menyingkap "Uji Dugaan Penyebab: Pak Darma Butuh Bukti Simulasi Data Operasi Nyata + Dukungan Champion Mas Joko ✓" (197.83s)',
    sfx: 'Loupe focus chime',
    cues: 'uji dugaan penyebabnya 197.83 · sebelum mengubah pendekatan 199.58'
  },
  {
    id: '10A', file: 's10a.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Hub Sintesis 4 Pilar Strategi Akun', size: 'Wide (WS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Drift z1.00→1.02', lens: '28mm',
    start: 201.60, end: 210.40, peakT: 209.60,
    title: 'Sintesis 4 Pilar Rencana Interaksi Pelanggan Bisnis',
    blocking: 'Smooth cross-dissolve ke Hub Sintesis Golden Hour: Rani & Nadia mengapit 4 Kartu Pilar Utama yang muncul berurutan: (1) Pemetaan Pihak (203.85s), (2) Bukti Perilaku (205.38s), (3) Tujuan Jelas (207.27s), dan (4) Pencatatan Etis (208.40s)',
    sfx: 'Sub-pop pilar ×4 berurutan',
    cues: 'pemetaan pihak 203.85 · bukti perilaku 206.56 · tujuan jelas 207.27 · pencatatan etis 208.40'
  },
  {
    id: '10B', file: 's10b.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Hub Sintesis 4 Pilar + Banner Arah Terukur', size: 'Wide (WS)',
    angle: 'Eye-level', camMove: 'Calm Camera Drift z1.02→1.00', lens: '28mm',
    start: 210.40, end: 215.55, peakT: 214.80,
    title: 'Setiap Panggilan & Pertemuan Memiliki Arah yang Dapat Dijelaskan',
    blocking: 'Banner konklusi hijau-emas mengunci di bawah ke-4 pilar: "Hasil Rencana Interaksi Terukur: Setiap Panggilan dan Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓" (211.35s) sementara Rani & Nadia membentangkan kedua tangan bangga',
    sfx: 'Master synthesis chord chime',
    cues: 'setiap panggilan dan pertemuan 211.68 · arah yang dapat dijelaskan 213.31'
  },
  {
    id: '10C', file: 's10c.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Golden Finale Studio & Balasan Disetujui', size: 'Medium-Wide (MWS)',
    angle: 'Eye-level', camMove: 'Smooth Cross-Dissolve + Calm Pull-Back z1.04→1.02', lens: '35mm',
    start: 215.55, end: 217.57, peakT: 217.10,
    title: 'Notifikasi Balasan Pak Darma & Bu Wulan: Target +1 Tercapai',
    blocking: 'Smooth cross-dissolve ke panggung penutup Golden Hour bersama ke-4 tokoh (Mas Joko, Rani, Nadia, Pak Darma) di bawah kartu "Pak Darma & Bu Wulan Menyetujui Jadwal Tinjauan Solusi SLA ✓" saat narator menutup kalimat',
    sfx: 'Notification chime hangat',
    cues: 'Sampai jumpa di video berikutnya 216.00..217.28'
  },
  {
    id: '10D', file: 's10d.jpg', scene: 'SC10 · Uji Kenyataan & Penutup', setSetup: 'Golden Finale Studio & Slide-Wipe Sampai Jumpa!', size: 'Wide (WS)',
    angle: 'Eye-level', camMove: 'Calm Pull-Back z1.02→1.00', lens: '28mm',
    start: 217.57, end: 221.07, peakT: 220.15,
    title: 'Outro Lambaian 4 Tokoh & Kapsul Solid "Sampai Jumpa!"',
    blocking: '3.50s pad hening penutup: Mas Joko, Rani, Nadia, dan Pak Darma melambai mulus 30fps (multi-joint bent-elbow wave dengan fase berbeda tiap karakter) sementara kapsul solid "Sampai Jumpa!" muncul melalui vertical <clipPath> slide-wipe',
    sfx: 'Fade-out organik bersih',
    cues: 'Outro hening 217.57..221.07 · Sampai Jumpa!'
  }
];

// 5-Role Film Crew & 5-Skill Breakdown per Shot (Director × DoP × Art Director × Designer × Animator)
const CREW_NOTES_BY_SHOT = {
  '01A': 'Director (Opening Hook Studio Strategi Akun B2B) · DoP (35mm Calm Drift z0.99→1.02) · ArtDir/Designer (Daylight B2B Studio + Bumper TC-032) · Animator (Continuous 30fps 4-Pose Contrapposto Walk)',
  '02A': 'Director (Pain Point: Sibuk Aktivitas ≠ Kemajuan Keputusan) · DoP (35mm Calm Drift z1.02→1.04) · ArtDir/Designer (Dinding Kalender + 3 Kartu Aktivitas) · Animator (30fps Easy-Ease Pointing + popCardUniform)',
  '02B': 'Director (Pain Point: Penentu Keputusan Belum Membalas) · DoP (smoothUnderOp Cross-Dissolve + z1.00→1.03) · ArtDir/Designer (2-Zone Split Reality Kiri: Ruang Operasi Pak Darma) · Animator (Pak Darma Focused on SLA + Cross Alert)',
  '02C': 'Director (Pain Point: Ketimpangan Kontak Harian Gudang) · DoP (50mm Split Reality z1.03→1.02) · ArtDir/Designer (2-Zone Split Reality Kanan: Dok Gudang Mas Joko) · Animator (Rule 6 Z-Order Phone in Hand + 30fps Gesture)',
  '02D': 'Director (Turn: Dari Log Acak ke Rencana Terarah) · DoP (nauticalHullWipeRight <clipPath> + z1.00→1.03) · ArtDir/Designer (Konsol Transformasi + Apple Keynote riseBlur) · Animator (Stroke Conduit Progress + Card Pop)',
  '02E': 'Director (Thesis: 3 Kompas Rencana Interaksi B2B) · DoP (smoothUnderOp + Calm Drift z1.00→1.02) · ArtDir/Designer (3 Kartu Kompas + Spotlight Dimming) · Animator (30fps Continuous Arm Point + Staggered Pop)',
  '03A': 'Director (Proof: Kompleksitas Multi-Pihak & Siklus Panjang B2B) · DoP (cameraTiltDownDesk <clipPath> + z1.00→1.03) · ArtDir/Designer (Kanvas 3 Ruang PT Mitra Logistik) · Animator (3 Active Stakeholders @ 30fps)',
  '03B': 'Director (Buys: Jejak Interaksi Konsisten > 1 Pertemuan Sesaat) · DoP (28mm Multi-Room Overview z1.03→1.00) · ArtDir/Designer (Arus Estafet Sian-Emas vs Kartu Percikan Padam) · Animator (Traveling Relay Pulse Orb)',
  '03C': 'Director (Contrast: 2 Jebakan Pola Reaktif) · DoP (diagonalGlassSashWipe <clipPath> + z1.00→1.02) · ArtDir/Designer (Crisis Alert Stage + Jam Panik + Pintu Terkunci vs Mudah) · Animator (Slumped Passive Rani vs Easy Door)',
  '03D': 'Director (Proof: 4 Keputusan Terencana & Koridor Kewenangan) · DoP (smoothUnderOp + Calm Drift z1.00→1.03) · ArtDir/Designer (4 Kuadran Keputusan + Pilar Emas Koridor Kewenangan) · Animator (30fps Confident Command Gestures)',
  '04A': 'Director (Langkah 1 Open: Masuk Peta Buying Center) · DoP (cameraCraneUpAtrium <clipPath> + Eye-Level→Overview z1.04→1.00) · ArtDir/Designer (Stepper #1 + Hall Panorama) · Animator (Rani & Nadia Collaborative Blocking)',
  '04B': 'Director (Proof: 5 Peran Buying Center Organisasi) · DoP (28mm Overview Calm Drift z1.00→1.01, 0% Whip Tracking) · ArtDir/Designer (5 Kartu Stasiun Buying Center) · Animator (Sequential popCardUniform + 30fps Gaze)',
  '04C': 'Director (Buys: Peran +1 Champion Membela di Ruang Rapat Tertutup) · DoP (smoothUnderOp + Boardroom Push-In z1.00→1.05) · ArtDir/Designer (Ruang Rapat Internal + Grafik SLA -28%) · Animator (Mas Joko Presenting to Darma & Wulan)',
  '04D': 'Director (Proof: Pemetaan Nyata 3 Tokoh PT Mitra Logistik) · DoP (smoothUnderOp + 3-Bay Comparison z1.00→1.02) · ArtDir/Designer (3 Stasiun Sejajar LU2/LU3 Parity) · Animator (3 Role Badges Locking + Active Poses)',
  '05A': 'Director (Langkah 2: Spektrum Skala -3..+3 & Kode U) · DoP (signalConduitWipeRight <clipPath> + z1.00→1.03) · ArtDir/Designer (Stepper #2 + 7 Pilar Spektrum + Kartu Kode U) · Animator (Progressive Gauge Pop)',
  '05B': 'Director (Hero Proof: Timbangan Bukti Perilaku vs Keramahan ≠ Bukti) · DoP (smoothUnderOp + Calm Drift z1.00→1.03) · ArtDir/Designer (Timbangan Kuningan Presisi + 3 Blok Bukti vs 0kg Ramah) · Animator (Continuous +13.5° Beam Tilt)',
  '05C': 'Director (Proof: Komparasi Dossier Pak Darma 0 vs Mas Joko +2) · DoP (smoothUnderOp + 2-Dossier View z1.00→1.03) · ArtDir/Designer (2 Dossier Kartu + Vertical Odometer Drum) · Animator (Odometer Roll 0 & +2)',
  '05D': 'Director (Buys: Wajib Catat Skor Bersama Tanggal & 1 Bukti Utama) · DoP (Smooth Focus Push-In z1.03→1.06) · ArtDir/Designer (Panel Verifikasi Tanggal 14 Okt & 1 Bukti Utama) · Animator (Audit Row Lock-In)',
  '06A': 'Director (Langkah 3: Target +1 Langkah & Duet PJ Utama/Cadangan) · DoP (compassIrisExpand <clipPath> + z1.00→1.03) · ArtDir/Designer (Stepper #3 + Vektor 0→+1 + Kartu PJ Utama & Cadangan) · Animator (Rani & Nadia Dual Blocking)',
  '06B': 'Director (Proof: Equalizer Prioritas Kontak 3x vs 1x) · DoP (smoothUnderOp + Calm Drift z1.00→1.03) · ArtDir/Designer (2 Menara Equalizer Frekuensi: Darma 3x/Bln vs Joko 1x/Bln) · Animator (30fps Pointing & Bar Fill)',
  '07A': 'Director (Langkah 4: Kanvas Rencana 1 Halaman 7 Unsur) · DoP (parchmentChartDive <clipPath> + 90° Top-Down z1.00→1.03) · ArtDir/Designer (Stepper #4 + Kertas Vellum 7 Blok + Kopi & Mistar) · Animator (Top-Down Writing Hand & 7-Block Pop)',
  '07B': 'Director (Buys: Pesan Berguna vs Sekadar Permintaan Bertemu) · DoP (smoothUnderOp + 2-Room Split z1.00→1.02) · ArtDir/Designer (Kartu Simulasi SLA -28% ✓ vs Minta Ketemu ✗) · Animator (Pak Darma Lean-In vs Closed Door)',
  '08A': 'Director (Langkah 5: Filter UU PDP & Brankas Sistem Resmi) · DoP (authorityGoldSplit <clipPath> + Track-In z1.00→1.08) · ArtDir/Designer (Stepper #5 + 2 Kartu Data Kerja + Gembok Brankas) · Animator (Physical Shackle Lock)',
  '08B': 'Director (Proof: Hindari Mencatat Keyakinan, Kabar Keluarga & Opini) · DoP (smoothUnderOp + Split Left z1.00→1.03) · ArtDir/Designer (3 Kartu Merah Terlarang + Mesin Shredder Kepatuhan) · Animator (3 Prohibited Slips Pop & Cross)',
  '08C': 'Director (Buys: Patuh Kebijakan Anti-Gratifikasi) · DoP (Split Right Calm Drift z1.03→1.01) · ArtDir/Designer (Parsel Hadiah Ditolak + Kartu Perisai Antigratifikasi ✓) · Animator (Polite Refusal Pose)',
  '09A': 'Director (Langkah 6: Uji Kenyataan → Ubah Isi & Cara, Bukan Frekuensi) · DoP (harborLockGateWipeLeft <clipPath> + z1.00→1.03) · ArtDir/Designer (Stepper #6 + Papan Diagnosa 2 Lapis) · Animator (3-Layer Anatomical Magnifier Grip)',
  '09B': 'Director (Climax Proof: Lensa 2.5× Uji Dugaan Akar Penyebab) · DoP (Smooth Focus Push-In z1.03→1.08) · ArtDir/Designer (Panel 2.5× Diagnosa Akar Penyebab + Bukti Simulasi SLA) · Animator (Loupe Focus Reveal)',
  '10A': 'Director (Synthesis: 4 Pilar Utama Rencana Interaksi B2B) · DoP (smoothUnderOp + Golden Finale Wide z1.00→1.02) · ArtDir/Designer (4 Kartu Pilar: Pemetaan · Bukti · Tujuan · Etis) · Animator (Sequential 4-Pillar Lock)',
  '10B': 'Director (Payoff: Setiap Panggilan & Pertemuan Memiliki Arah Terukur) · DoP (28mm Wide Calm Drift z1.02→1.00) · ArtDir/Designer (Banner Konklusi Arah Terukur ✓) · Animator (Rani & Nadia Proud Presentation)',
  '10C': 'Director (Resolution: Balasan Pak Darma & Bu Wulan Disetujui) · DoP (smoothUnderOp + Calm Pull-Back z1.04→1.02) · ArtDir/Designer (Kartu Notifikasi Target +1 Tercapai ✓) · Animator (4 Characters Warm Nod)',
  '10D': 'Director (Outro 3.50s Pad: Lambaian 4 Tokoh & Slide-Wipe Sampai Jumpa!) · DoP (Calm Pull-Back z1.02→1.00) · ArtDir/Designer (Vertical <clipPath> Slide-Wipe Sampai Jumpa!) · Animator (Continuous 30fps Multi-Joint Wave)'
};

// Assign words to each shot
const scenesOut = SHOTS_SPEC.map((sh, idx) => {
  const words = ALL_WORDS.filter((w) => {
    const mid = 0.5 * (w.start + w.end);
    return mid >= sh.start && mid < sh.end;
  });
  const vo_text = words.map((w) => w.word).join(' ');
  const dur = +(sh.end - sh.start).toFixed(2);
  const frames = Math.round(dur * 30);
  const crewNotes = CREW_NOTES_BY_SHOT[sh.id] || '';
  return {
    idx: idx + 1,
    code: sh.id,
    id: sh.id,
    file: sh.file,
    scene: sh.scene,
    title: sh.title,
    label: `${sh.id} · ${sh.title}`,
    setSetup: sh.setSetup,
    size: sh.size,
    angle: sh.angle,
    camMove: sh.camMove,
    lens: sh.lens,
    start: sh.start,
    end: sh.end,
    vStart: sh.start,
    vEnd: sh.end,
    dur,
    frames,
    peakT: sh.peakT,
    blocking: sh.blocking,
    crewNotes,
    sfx: sh.sfx,
    cues: sh.cues,
    vo_text,
    vo: vo_text,
    words: words.map((w) => ({
      word: w.word,
      w: w.word,
      start: w.start,
      end: w.end,
      t0: w.start,
      t1: w.end,
      lt_s: +(w.start - sh.start).toFixed(3),
      lt_e: +(w.end - sh.start).toFixed(3)
    }))
  };
});

const manifestObj = {
  project: 'TC032_L3_KB1_LU1',
  title: 'TC-032 L3 · KB1 · LU1 — Merencanakan Interaksi dengan Pelanggan Bisnis',
  crew: '5-Role Film Crew (Director × DoP × Art Director × Designer × Animator)',
  skills: ['/sogtm-orchestrator-learning-video', '/lemo-opuscar', '/motionmaxxing', '/motion-art-direction', '/bang-motion', '/openmontage'],
  voice: 'Gemini_Kore_Female_165WPM',
  fps: 30,
  width: 1920,
  height: 1080,
  duration: TOTAL_DUR,
  totalFrames: Math.round(TOTAL_DUR * 30),
  scenes: scenesOut
};

fs.writeFileSync(MANIFEST_OUT, JSON.stringify(manifestObj, null, 2) + '\n', 'utf8');
fs.writeFileSync(MANIFEST_ALIAS, JSON.stringify(scenesOut, null, 2) + '\n', 'utf8');

// Build CapCut SOGTM Burn-In Captions (Poppins SemiBold 30px, #057A7C 55%, 3-7 words, <= 42 chars, lowercase clause except acronyms)
const ACRONYMS = new Map([
  ['b2b', 'B2B'],
  ['pt', 'PT'],
  ['mitra', 'Mitra'],
  ['logistik', 'Logistik'],
  ['u', 'U']
]);

function formatCaptionWord(raw) {
  const clean = String(raw).replace(/[.,!?;:"'()\[\]]+/g, '').trim();
  if (!clean) return '';
  const low = clean.toLowerCase();
  if (ACRONYMS.has(low)) return ACRONYMS.get(low);
  return low;
}

const captions = [];
let curWords = [];
let curChars = 0;

function flushCaption() {
  if (!curWords.length) return;
  const text = curWords.map((x) => x.fmt).filter(Boolean).join(' ');
  if (text) {
    captions.push({
      t0: +curWords[0].start.toFixed(2),
      t1: +curWords[curWords.length - 1].end.toFixed(2),
      text
    });
  }
  curWords = [];
  curChars = 0;
}

for (let i = 0; i < ALL_WORDS.length; i++) {
  const w = ALL_WORDS[i];
  const fmt = formatCaptionWord(w.word);
  if (!fmt) continue;
  const prev = curWords[curWords.length - 1];
  const gap = prev ? (w.start - prev.end) : 0;
  const nextLen = curChars + (curWords.length ? 1 : 0) + fmt.length;
  if (curWords.length >= 6 || nextLen > 40 || gap > 0.35) {
    flushCaption();
  }
  curWords.push({ ...w, fmt });
  curChars += (curWords.length > 1 ? 1 : 0) + fmt.length;
  if (/[.,!?]$/.test(w.word) && curWords.length >= 3) {
    flushCaption();
  }
}
flushCaption();

// Contiguous cut-to-cut smoothing across small gaps (< 0.28s)
for (let i = 0; i < captions.length - 1; i++) {
  if (captions[i + 1].t0 - captions[i].t1 < 0.28) {
    captions[i].t1 = captions[i + 1].t0;
  }
}

const capJs = `window.TC032_KB1LU1_CAPTIONS = ${JSON.stringify(captions, null, 2)};\n`;
fs.writeFileSync(CAPTIONS_OUT, capJs, 'utf8');

// Also write ShotList_KB1V1_Pilot_LOCKED.md
const rowsMd = scenesOut.map((s) =>
  `| ${s.id} | ${fmtMmSs(s.start)}–${fmtMmSs(s.end)} | ${s.dur.toFixed(2)}s | ${s.setSetup} | ${s.size} | ${s.angle} | ${s.camMove} | ${s.lens} | ${s.blocking} *(${s.cues})* | ${s.vo_text ? `"${s.vo_text}"` : '— (pad hening)'} | ${s.sfx} | ${s.file} @ ${s.peakT.toFixed(2)}s |`
).join('\n');

const shotListMd = `# Shot List Terkunci — Pilot KB1·V1 "Peta Kebun Pertama" (VO Wanita 165 WPM · ${fmtMmSs(TOTAL_DUR)})\n\n` +
  `| Shot | Waktu Terkunci | Durasi | Set · Setup | Ukuran | Sudut | Gerak kamera | Lensa | Aksi & visual (blocking + cue) | Potongan VO (verbatim) | Transisi · SFX | Peak Still |\n` +
  `|:--|:--|--:|:--|:--|:--|:--|:--|:--|:--|:--|:--|\n` +
  rowsMd + '\n';

fs.writeFileSync(SHOTLIST_OUT, shotListMd, 'utf8');

try {
  const artDir = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
  if (fs.existsSync(artDir)) {
    const cineDir = path.resolve(__dirname, '../02_cinematography');
    const mdDocs = [
      'Paket_Rancangan_Video_TC032_L3.md',
      'Rancangan_Storyline_TC032_L3.md',
      'Paket_Sinematografi_TC032_L3.md',
      'Panduan_Latar_2D_Lookbook_TC032_L3.md',
      'Denah_Lantai_Pencahayaan_TC032_L3.md',
      'Paket_Produksi_KB1_LU1_TC032_L3.md',
      'ShotList_KB1V1_Pilot_LOCKED.md'
    ];
    for (const doc of mdDocs) {
      const src = path.join(cineDir, doc);
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(artDir, doc));
    }
    const sbDoc = path.join(__dirname, 'Storyboard_Full_Preview_TC032_KB1LU1.md');
    if (fs.existsSync(sbDoc)) fs.copyFileSync(sbDoc, path.join(artDir, 'Storyboard_Full_Preview_TC032_KB1LU1.md'));
  }
} catch (e) {
  console.warn('Markdown artifact sync warning:', e.message);
}

console.log(`[OK] Wrote timeline_kb1lu1_manifest.json (${scenesOut.length} shots, ${TOTAL_DUR}s), ${captions.length} CapCut captions, and ShotList_KB1V1_Pilot_LOCKED.md`);
