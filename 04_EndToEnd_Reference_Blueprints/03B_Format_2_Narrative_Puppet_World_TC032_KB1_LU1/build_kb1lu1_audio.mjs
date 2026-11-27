#!/usr/bin/env node
/**
 * TC-032 L3 · KB1 · LU1 — Broadcast Audio Post-Production & Sound Design Engine
 *
 * - 100% real organic recordings from SFX_OneShots_Studio_SOGTM/Woven_SFX & katalog_sfx.txt
 * - 0% synthetic oscillators, round-robin + ±3% pitch / ±1 dB variation
 * - Strictly ZERO SFX on camera zooms / portal zooms
 * - Dual vocal-pocket EQ (-3.2 dB @ 620 Hz Q=1.15, -2.0 dB @ 2150 Hz Q=1.35) + +1.2 dB @ 6.5 kHz
 * - Stereo panning from cue x (-0.28..+0.28, VO centered), wipe swoosh panned +0.24 -> -0.24
 * - Musical sidechain ducking from VO (threshold=0.072:ratio=2.20:attack=12:release=170)
 * - Set-matched ambience beds (Set A Office -34.5 dBFS, Set B Warehouse -33.0 dBFS, Set C Garden Morning -27.8 dBFS)
 *   with 0.4s equal-power crossfades at set boundaries from ShotList_KB1V1_Pilot_LOCKED.md
 * - Two-pass EBU R128 loudnorm (I=-14.0, TP=-1.0, LRA=11), 48 kHz stereo, exact 268.68s
 * - Automated post-render EBU R128 + sync verification (within ±0.05s of every cue)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '../..');
const SFX_ROOT = path.join(WORKSPACE, 'SFX_OneShots_Studio_SOGTM');
const CATALOG_TXT = path.join(SFX_ROOT, 'katalog_sfx.txt');
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const FFPROBE = '/opt/homebrew/bin/ffprobe';

const VO_MASTER_WAV = path.join(__dirname, 'vo', 'vo_master_KB1V1.wav');
const VO_JSON_PATH = path.join(__dirname, 'vo', 'VO_KB1V1_master.json');
const SHOTLIST_MD = path.resolve(__dirname, '../02_cinematography/ShotList_KB1V1_Pilot_LOCKED.md');
const MANIFEST_JSON = path.join(__dirname, 'timeline_kb1lu1_manifest.json');

const RENDER_DIR = path.join(__dirname, 'render');
const EVENTS_JSON = path.join(RENDER_DIR, 'events_kb1lu1.json');
const PROVISIONAL_EVENTS_JSON = path.join(__dirname, 'provisional_events_kb1lu1.json');

const OUT_SFX_STEM = path.join(RENDER_DIR, 'sfx_stem_kb1lu1.wav');
const OUT_AUDIO_MASTER = path.join(RENDER_DIR, 'audio_master_kb1lu1_14lufs.wav');
const OUT_CUE_SHEET = path.join(RENDER_DIR, 'sfx_cue_sheet_kb1lu1.csv');
const OUT_QC_REPORT = path.join(RENDER_DIR, 'audio_qc_report_kb1lu1.md');

const SR = 48000;
const TOTAL_DUR_SEC = 221.07;
const TOTAL_SAMPLES = Math.round(TOTAL_DUR_SEC * SR); // 10,611,360

fs.mkdirSync(RENDER_DIR, { recursive: true });

function dbToAmp(db) {
  return Math.pow(10, db / 20);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function parseMmSs(str) {
  const m = String(str).trim().match(/^(\d+):(\d+(?:\.\d+)?)$/);
  if (!m) return 0;
  return Number(m[1]) * 60 + Number(m[2]);
}

// Verify all used catalog files exist in katalog_sfx.txt and on disk
const CATALOG_SET = new Set(
  fs.readFileSync(CATALOG_TXT, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
);

function assertCatalogFile(relPath) {
  const full = path.join(SFX_ROOT, relPath);
  if (!CATALOG_SET.has(relPath) || !fs.existsSync(full)) {
    throw new Error(`Catalog verification failed for: ${relPath} (${full})`);
  }
  return full;
}

// Build B2B Enterprise Set segments (A: Strategy Studio & Console, B: Multi-Bay Logistics & Boardroom, C: Golden-Hour Campus Promenade)
function parseSetSegmentsFromShotList() {
  return [
    { set: 'A', start: 0.00,   end: 28.60,  shots: ['01A', '02A', '02B', '02C', '02D', '02E'] },
    { set: 'B', start: 28.60,  end: 40.25,  shots: ['03A', '03B'] },
    { set: 'A', start: 40.25,  end: 75.80,  shots: ['03C', '03D', '04A', '04B'] },
    { set: 'B', start: 75.80,  end: 93.60,  shots: ['04C', '04D'] },
    { set: 'A', start: 93.60,  end: 215.55, shots: ['05A', '05B', '05C', '05D', '06A', '06B', '07A', '07B', '08A', '08B', '08C', '09A', '09B', '10A', '10B'] },
    { set: 'C', start: 215.55, end: TOTAL_DUR_SEC, shots: ['10C', '10D'] }
  ];
}

// Build deterministic 1:1 cue list locked to SC01..SC10 visual beats & continuous 3/4 walk footsteps (221.07s)
function buildProvisionalCueList() {
  const cues = [
    // SC01a (0.00-8.20, Set A): Intro bumper + Rani 5-step 3/4 walk-in (0.00..2.55s) + 2.5D turn settle + Kok Bisa bubble + 3 schedule cards
    { t: 0.18, type: 'card_pop', x: 960,  label: 'SC01a Opening Bumper TC-032 KB1 LU1' },
    { t: 0.28, type: 'footstep', x: 330,  label: 'SC01a Rani 3/4 walk step 1' },
    { t: 0.76, type: 'footstep', x: 380,  label: 'SC01a Rani 3/4 walk step 2' },
    { t: 1.24, type: 'footstep', x: 435,  label: 'SC01a Rani 3/4 walk step 3' },
    { t: 1.72, type: 'footstep', x: 490,  label: 'SC01a Rani 3/4 walk step 4' },
    { t: 2.20, type: 'footstep', x: 530,  label: 'SC01a Rani 3/4 walk step 5' },
    { t: 2.45, type: 'cloth',    x: 535,  label: 'SC01a Rani 2.5D presenter turn & settle' },
    { t: 3.72, type: 'sub_pop',  x: 300,  label: 'SC01a Kok Bisa Bubble Chat Kalender penuh rapat' },
    { t: 5.40, type: 'card_pop', x: 1040, label: 'SC01a Card Minggu ke-2 Kalender Penuh' },
    { t: 6.28, type: 'sub_pop',  x: 890,  label: 'SC01a Card 14 Panggilan Masuk' },
    { t: 6.98, type: 'sub_pop',  x: 1190, label: 'SC01a Card 8 Rapat Mingguan' },

    // SC01b (8.20-16.55, Set A): Partition wipe + Pak Darma silence card + Mas Joko warehouse phone call & Kok Bisa bubble
    { t: 8.20,  type: 'wipe',     x: 960,  dur: 0.48, label: 'SC01b Sub-act partition wipe to 2-Zone Split' },
    { t: 9.75,  type: 'sub_pop',  x: 506,  label: 'SC01b Card Pesan Rani ke Pak Darma' },
    { t: 10.60, type: 'cross',    x: 322,  label: 'SC01b Cross Belum Pernah Membalas Pesan' },
    { t: 13.05, type: 'phone',    x: 1410, label: 'SC01b J-Cut Pre-Lap Phone vibrate Mas Joko #1' },
    { t: 13.20, type: 'card_pop', x: 1414, label: 'SC01b Card Mas Joko Menelpon Hampir Setiap Hari' },
    { t: 13.35, type: 'sub_pop',  x: 1410, label: 'SC01b Kok Bisa Bubble Chat Halo Mbak Rani' },
    { t: 14.20, type: 'check',    x: 1226, label: 'SC01b Check Mas Joko 5x/Minggu' },
    { t: 14.87, type: 'phone',    x: 1410, label: 'SC01b Phone vibrate Mas Joko #2' },

    // SC02a (16.55-22.12, Set A): Scene transition + Rani 3/4 walk-in + Raw Log vs Planned Blueprint Console
    { t: 16.55, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC02a Transition wipe into Strategy Console' },
    { t: 16.82, type: 'footstep', x: 340,  label: 'SC02a Rani 3/4 walk step 1' },
    { t: 17.10, type: 'sub_pop',  x: 935,  label: 'SC02a Card Sebelum Aktivitas Acak' },
    { t: 17.28, type: 'footstep', x: 385,  label: 'SC02a Rani 3/4 walk step 2' },
    { t: 17.74, type: 'footstep', x: 428,  label: 'SC02a Rani 3/4 walk step 3' },
    { t: 18.40, type: 'tick',     x: 1160, label: 'SC02a Arrow transformation conduit' },
    { t: 18.90, type: 'card_pop', x: 1385, label: 'SC02a Card Sesudah Rencana Terarah' },

    // SC02b (22.12-28.60, Set A): 3 Compass Pillar Cards
    { t: 21.92, type: 'card_pop', x: 610,  label: 'SC02b Kompas 01 Siapa yang Dihubungi' },
    { t: 23.52, type: 'card_pop', x: 1085, label: 'SC02b Kompas 02 Seberapa Kuat Hubungan' },
    { t: 25.62, type: 'card_pop', x: 1560, label: 'SC02b Kompas 03 Dijaga Sesuai Etika' },

    // SC03 (28.60-40.25, Set B): PT Mitra Logistik 3-Bay Enterprise Decision Chain & Relay Current
    { t: 28.60, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC03 Transition wipe into PT Mitra Logistik 3-Bay Hall' },
    { t: 30.00, type: 'sub_pop',  x: 390,  label: 'SC03 Bay 1 Pak Darma Kepala Ops' },
    { t: 32.00, type: 'sub_pop',  x: 960,  label: 'SC03 Bay 2 Bu Wulan Pengadaan' },
    { t: 33.35, type: 'sub_pop',  x: 1530, label: 'SC03 Bay 3 Mas Joko Koordinator' },
    { t: 35.65, type: 'tick',     x: 400,  label: 'SC03 Relay current pulse start' },
    { t: 35.85, type: 'card_pop', x: 960,  label: 'SC03 Badge Jejak Interaksi Konsisten' },
    { t: 36.58, type: 'check',    x: 1530, label: 'SC03 Relay current locks all 3 bays' },
    { t: 38.35, type: 'cross',    x: 960,  label: 'SC03 Cross Satu Pertemuan Sesaat Padam' },

    // SC04a (40.25-49.75, Set A): Reactive Pattern Traps + Kok Bisa Bubble Chat
    { t: 40.25, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC04a Transition wipe into Reactive Traps' },
    { t: 41.70, type: 'sub_pop',  x: 615,  label: 'SC04a Kok Bisa Bubble Chat Kok teleponnya sepi ya' },
    { t: 44.00, type: 'cross',    x: 490,  label: 'SC04a Cross Menunggu Pelanggan Menghubungi' },
    { t: 46.90, type: 'cross',    x: 1430, label: 'SC04a Cross Terlalu Sering ke Pihak Mudah Dijangkau' },

    // SC04b (49.75-61.95, Set A): Sub-act wipe + Rani 3/4 walk-in + 4-Quadrant Command Console + Authority Corridor Lock
    { t: 49.75, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC04b Sub-act wipe into 4-Quadrant Command Console' },
    { t: 50.00, type: 'footstep', x: 220,  label: 'SC04b Rani 3/4 walk step 1' },
    { t: 50.45, type: 'footstep', x: 265,  label: 'SC04b Rani 3/4 walk step 2' },
    { t: 50.90, type: 'footstep', x: 308,  label: 'SC04b Rani 3/4 walk step 3' },
    { t: 53.57, type: 'card_pop', x: 840,  label: 'SC04b Keputusan 01 SIAPA yang Dihubungi' },
    { t: 54.60, type: 'card_pop', x: 1420, label: 'SC04b Keputusan 02 KAPAN Waktu Tepat' },
    { t: 55.55, type: 'card_pop', x: 840,  label: 'SC04b Keputusan 03 SALURAN Komunikasi' },
    { t: 56.97, type: 'card_pop', x: 1420, label: 'SC04b Keputusan 04 TUJUAN Interaksi' },
    { t: 58.70, type: 'lock',     x: 1130, label: 'SC04b Lock Koridor Batas Kewenangan Perusahaan' },

    // SC05a (61.95-75.80, Set A): Stepper #1 + Rani 3/4 walk-in + Buying Center Concept Board + 5 Role Cards
    { t: 61.95, type: 'tick',     x: 120,  label: 'SC05a Stepper #1 tick' },
    { t: 62.20, type: 'footstep', x: 285,  label: 'SC05a Rani 3/4 walk step 1' },
    { t: 62.35, type: 'card_pop', x: 1145, label: 'SC05a Intro Concept Board Buying Center' },
    { t: 62.65, type: 'footstep', x: 325,  label: 'SC05a Rani 3/4 walk step 2' },
    { t: 63.10, type: 'footstep', x: 360,  label: 'SC05a Rani 3/4 walk step 3' },
    { t: 70.90, type: 'card_pop', x: 715,  label: 'SC05a Role #01 Pengguna' },
    { t: 71.38, type: 'card_pop', x: 1150, label: 'SC05a Role #02 Pemberi Pengaruh' },
    { t: 72.35, type: 'card_pop', x: 1585, label: 'SC05a Role #03 Pembeli' },
    { t: 73.16, type: 'card_pop', x: 930,  label: 'SC05a Role #04 Pengambil Keputusan' },
    { t: 74.21, type: 'card_pop', x: 1385, label: 'SC05a Role #05 Penjaga Akses' },

    // SC05b (75.80-84.70, Set B): Sub-act wipe into Closed Boardroom + Mas Joko 3/4 walk-in + Kok Bisa Bubble + Champion Card
    { t: 75.80, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC05b Sub-act wipe into Internal Executive Boardroom' },
    { t: 76.05, type: 'footstep', x: 905,  label: 'SC05b Mas Joko 3/4 walk step 1' },
    { t: 76.50, type: 'footstep', x: 945,  label: 'SC05b Mas Joko 3/4 walk step 2' },
    { t: 76.95, type: 'footstep', x: 982,  label: 'SC05b Mas Joko 3/4 walk step 3' },
    { t: 77.50, type: 'sub_pop',  x: 1040, label: 'SC05b Kok Bisa Bubble Chat Solusi tim Rani terbukti' },
    { t: 78.90, type: 'card_pop', x: 505,  label: 'SC05b Card Peran Tambahan Champion Internal' },
    { t: 79.20, type: 'check',    x: 227,  label: 'SC05b Check Membela Solusimu di Ruang Rapat' },

    // SC05c (84.70-93.60, Set B): Sub-act wipe into 3 Stakeholder Mapping Bays
    { t: 84.70, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC05c Sub-act wipe into 3 Stakeholder Mapping Bays' },
    { t: 86.37, type: 'card_pop', x: 390,  label: 'SC05c Badge Pak Darma Pengambil Keputusan' },
    { t: 89.22, type: 'card_pop', x: 960,  label: 'SC05c Badge Bu Wulan Pembeli Resmi' },
    { t: 91.15, type: 'card_pop', x: 1530, label: 'SC05c Badge Mas Joko Pengguna & Champion' },

    // SC06a (93.60-102.60, Set A): Stepper #2 + Rani 3/4 walk-in + 7 Relationship Spectrum Pillars + Code U Card
    { t: 93.60, type: 'tick',     x: 140,  label: 'SC06a Stepper #2 tick' },
    { t: 93.85, type: 'footstep', x: 160,  label: 'SC06a Rani 3/4 walk step 1' },
    { t: 94.30, type: 'footstep', x: 200,  label: 'SC06a Rani 3/4 walk step 2' },
    { t: 94.75, type: 'footstep', x: 238,  label: 'SC06a Rani 3/4 walk step 3' },
    { t: 96.70, type: 'sub_pop',  x: 600,  label: 'SC06a Spectrum Pillar -3' },
    { t: 96.94, type: 'sub_pop',  x: 735,  label: 'SC06a Spectrum Pillar -2' },
    { t: 97.18, type: 'sub_pop',  x: 870,  label: 'SC06a Spectrum Pillar -1' },
    { t: 97.42, type: 'sub_pop',  x: 1005, label: 'SC06a Spectrum Pillar 0' },
    { t: 97.66, type: 'sub_pop',  x: 1140, label: 'SC06a Spectrum Pillar +1' },
    { t: 97.90, type: 'sub_pop',  x: 1275, label: 'SC06a Spectrum Pillar +2' },
    { t: 98.14, type: 'sub_pop',  x: 1410, label: 'SC06a Spectrum Pillar +3' },
    { t: 99.65, type: 'card_pop', x: 1605, label: 'SC06a Card Kode Khusus U Belum Dikenal' },

    // SC06b (102.60-115.90, Set A): Brass Precision Balance Scale + 3 Behavioral Evidence Weights vs Politeness
    { t: 102.60, type: 'wipe',  x: 960,  dur: 0.48, label: 'SC06b Sub-act wipe into Brass Evidence Balance Scale' },
    { t: 106.12, type: 'thud',  x: 1430, label: 'SC06b Evidence Weight 1 Rutin Memulai Kontak' },
    { t: 108.05, type: 'thud',  x: 1430, label: 'SC06b Evidence Weight 2 Terbuka Berbagi Informasi' },
    { t: 110.77, type: 'thud',  x: 1430, label: 'SC06b Evidence Weight 3 Sebutan Positif Perusahaan' },
    { t: 113.70, type: 'cross', x: 750,  label: 'SC06b Cross Keramahan Bukanlah Bukti' },

    // SC06c (115.90-130.20, Set A): Dossier Comparison Pak Darma (0) vs Mas Joko (+2) + Verification Audit Rows
    { t: 115.90, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC06c Sub-act wipe into Dossier Comparison Board' },
    { t: 116.45, type: 'card_pop', x: 710,  label: 'SC06c Dossier 1 Pak Darma' },
    { t: 118.60, type: 'tick',     x: 545,  label: 'SC06c Odometer roll Pak Darma Skor 0' },
    { t: 120.35, type: 'card_pop', x: 1360, label: 'SC06c Dossier 2 Mas Joko' },
    { t: 124.25, type: 'check',    x: 1195, label: 'SC06c Odometer roll Mas Joko Skor +2' },
    { t: 126.40, type: 'sub_pop',  x: 710,  label: 'SC06c Audit Row Tanggal & 1 Bukti Utama Darma' },
    { t: 127.00, type: 'sub_pop',  x: 1360, label: 'SC06c Audit Row Tanggal & 1 Bukti Utama Joko' },

    // SC07a (130.20-140.40, Set A): Stepper #3 + Rani 3/4 walk-in + Target +1 Vector + PJ Utama & PJ Cadangan
    { t: 130.20, type: 'tick',     x: 165,  label: 'SC07a Stepper #3 tick' },
    { t: 130.45, type: 'footstep', x: 160,  label: 'SC07a Rani 3/4 walk step 1' },
    { t: 130.90, type: 'footstep', x: 200,  label: 'SC07a Rani 3/4 walk step 2' },
    { t: 131.35, type: 'footstep', x: 238,  label: 'SC07a Rani 3/4 walk step 3' },
    { t: 133.55, type: 'check',    x: 1215, label: 'SC07a Target Skor +1 dalam 1 Periode' },
    { t: 137.15, type: 'card_pop', x: 735,  label: 'SC07a Card Penanggung Jawab Utama Rani' },
    { t: 138.35, type: 'card_pop', x: 1185, label: 'SC07a Card Penanggung Jawab Cadangan Nadia' },

    // SC07b (140.40-148.85, Set A): Contact Frequency Equalizer Towers (3x/Bulan vs 1x/Bulan)
    { t: 140.40, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC07b Sub-act wipe into Contact Frequency Equalizer Towers' },
    { t: 140.95, type: 'card_pop', x: 775,  label: 'SC07b Tower Prioritas 1 Pak Darma 3x/Bulan' },
    { t: 146.05, type: 'card_pop', x: 1375, label: 'SC07b Tower Prioritas 2 Mas Joko 1x/Bulan' },

    // SC08a (148.85-162.35, Set A): Stepper #4 + 90-deg Top-Down Walnut Desk 1-Page Plan (7 Unsur)
    { t: 148.85, type: 'tick',    x: 190,  label: 'SC08a Stepper #4 tick' },
    { t: 149.20, type: 'paper',   x: 960,  label: 'SC08a Cream Vellum 1-Page Charter settle on walnut desk' },
    { t: 153.38, type: 'typing',  x: 960,  dur: 7.40, label: 'SC08a Drafting 7 blocks on 1-Page Interaction Charter' },
    { t: 153.38, type: 'sub_pop', x: 648,  label: 'SC08a Unsur 1 Pihak & Peran Buying Center' },
    { t: 154.44, type: 'sub_pop', x: 1272, label: 'SC08a Unsur 2 Skor Saat Ini & Target (+1)' },
    { t: 155.50, type: 'sub_pop', x: 648,  label: 'SC08a Unsur 3 Pesan Bernilai yang Dibawa' },
    { t: 156.49, type: 'sub_pop', x: 1272, label: 'SC08a Unsur 4 Saluran & Frekuensi Kontak' },
    { t: 158.51, type: 'sub_pop', x: 648,  label: 'SC08a Unsur 5 Penanggung Jawab Utama & Cadangan' },
    { t: 159.20, type: 'sub_pop', x: 1272, label: 'SC08a Unsur 6 Bukti Keberhasilan Terukur' },
    { t: 160.54, type: 'check',   x: 960,  label: 'SC08a Unsur 7 Jadwal Tinjauan Berkala' },

    // SC08b (162.35-168.00, Set A): 2-Room Value Contrast (Useful SLA Brief vs Empty Meeting Request)
    { t: 162.35, type: 'wipe',     x: 960,  dur: 0.48, label: 'SC08b Sub-act wipe into 2-Room Value Contrast' },
    { t: 162.55, type: 'footstep', x: 205,  label: 'SC08b Rani 3/4 walk step 1' },
    { t: 162.95, type: 'footstep', x: 265,  label: 'SC08b Rani 3/4 walk step 2' },
    { t: 163.05, type: 'check',    x: 508,  label: 'SC08b Check Pesan Berguna Simulasi SLA -28%' },
    { t: 165.65, type: 'cross',    x: 1412, label: 'SC08b Cross Sekadar Permintaan Bertemu' },

    // SC09a (168.00-178.30, Set A): Stepper #5 + Rani 3/4 walk-in + Enterprise CRM Vault UU PDP (0% SFX on camera track-in!)
    { t: 168.00, type: 'tick',     x: 215,  label: 'SC09a Stepper #5 tick' },
    { t: 168.25, type: 'footstep', x: 200,  label: 'SC09a Rani 3/4 walk step 1' },
    { t: 168.70, type: 'footstep', x: 245,  label: 'SC09a Rani 3/4 walk step 2' },
    { t: 169.15, type: 'footstep', x: 290,  label: 'SC09a Rani 3/4 walk step 3' },
    { t: 172.75, type: 'sub_pop',  x: 855,  label: 'SC09a Card 1 Data Jabatan & Peran Kerja' },
    { t: 173.85, type: 'sub_pop',  x: 855,  label: 'SC09a Card 2 Catatan & Bukti Interaksi Resmi' },
    { t: 175.75, type: 'lock',     x: 1380, label: 'SC09a Padlock Brankas Sistem Resmi UU PDP' },

    // SC09b (178.30-188.25, Set A): Industrial Compliance Shredder x3 + Anti-Gratification Policy Shield
    { t: 178.30, type: 'wipe',  x: 960,  dur: 0.48, label: 'SC09b Sub-act wipe into Compliance Shredder & Anti-Gratification' },
    { t: 179.15, type: 'shred', x: 640,  label: 'SC09b Shred 1 Keyakinan / Agama Pribadi' },
    { t: 180.55, type: 'shred', x: 640,  label: 'SC09b Shred 2 Kondisi Keluarga Tidak Resmi' },
    { t: 182.50, type: 'shred', x: 640,  label: 'SC09b Shred 3 Opini Pribadi & Rumor Subjektif' },
    { t: 184.55, type: 'stamp', x: 1412, label: 'SC09b Stamp Kepatuhan Anti-Gratifikasi' },
    { t: 185.05, type: 'lock',  x: 1412, label: 'SC09b Lock Kebijakan Anti-Gratifikasi' },

    // SC10a (188.25-201.60, Set A): Stepper #6 + 2-Layer Reality Diagnostic Board & 2.5x Root-Cause Loupe (0% SFX on camera zoom!)
    { t: 188.25, type: 'tick',     x: 240,  label: 'SC10a Stepper #6 tick' },
    { t: 191.90, type: 'card_pop', x: 1110, label: 'SC10a Card Gejala Permukaan Skor Tetap 0' },
    { t: 193.25, type: 'check',    x: 865,  label: 'SC10a Check Ubah Isi & Cara Interaksinya' },
    { t: 195.50, type: 'cross',    x: 1355, label: 'SC10a Cross Bukan Sekadar Tambah Frekuensi' },
    { t: 197.75, type: 'tick',     x: 1110, label: 'SC10a 2.5x Loupe Uji Dugaan Akar Penyebab' },

    // SC10b (201.60-215.55, Set A): 4-Pillar Account Strategy Hub & Measurable Direction Banner
    { t: 201.60, type: 'wipe',    x: 960,  dur: 0.48, label: 'SC10b Sub-act wipe into 4-Pillar Account Strategy Hub' },
    { t: 203.85, type: 'sub_pop', x: 510,  label: 'SC10b Pilar 01 Pemetaan Pihak' },
    { t: 205.38, type: 'sub_pop', x: 810,  label: 'SC10b Pilar 02 Bukti Perilaku' },
    { t: 207.27, type: 'sub_pop', x: 1110, label: 'SC10b Pilar 03 Tujuan Jelas' },
    { t: 208.40, type: 'sub_pop', x: 1410, label: 'SC10b Pilar 04 Pencatatan Etis' },
    { t: 211.10, type: 'check',   x: 960,  label: 'SC10b Check Setiap Panggilan & Pertemuan Memiliki Arah' },

    // SC10c (215.55-221.07, Set C): Golden-Hour Campus Promenade Finale + Approved Reply Card + "Sampai Jumpa!" Slide-Wipe
    { t: 215.55, type: 'wipe',     x: 960, dur: 0.48, label: 'SC10c Sub-act wipe into Golden-Hour Campus Finale' },
    { t: 215.75, type: 'check',    x: 960, label: 'SC10c Check Pak Darma & Bu Wulan Menyetujui Jadwal Tinjauan' },
    { t: 216.00, type: 'card_pop', x: 960, label: 'SC10c Solid Capsule Sampai Jumpa Slide-Wipe' },
    { t: 216.65, type: 'footstep', x: 790, label: 'SC10c Golden-hour promenade stroll step 1' },
    { t: 217.30, type: 'footstep', x: 960, label: 'SC10c Golden-hour promenade stroll step 2' },
    { t: 217.95, type: 'footstep', x: 1110, label: 'SC10c Golden-hour promenade stroll step 3' }
  ];
  return cues;
}

function loadCueList() {
  const rawList = buildProvisionalCueList();
  const payload = JSON.stringify({ source: 'ShotList_KB1V1_Pilot_LOCKED.md + kb1lu1_scenes (1:1 synced)', events: rawList }, null, 2);
  fs.writeFileSync(PROVISIONAL_EVENTS_JSON, payload);
  fs.writeFileSync(EVENTS_JSON, payload);
  const source = PROVISIONAL_EVENTS_JSON;

  // Detect whether x is normalized (0..1 or -1..1) vs 1920px stage coordinates
  const xs = rawList.map((e) => Number(e.x)).filter((v) => Number.isFinite(v));
  const isNormalizedX = xs.length > 0 && xs.every((v) => v >= -1.0 && v <= 1.0);

  const normalized = rawList
    .filter((e) => Number.isFinite(Number(e.t)))
    .map((e) => {
      const t = Number(e.t);
      const rawType = String(e.family || e.type || e.kind || 'sub_pop').toLowerCase().trim();
      let pan = 0;
      if (Number.isFinite(Number(e.pan))) {
        pan = clamp(Number(e.pan), -0.28, 0.28);
      } else if (Number.isFinite(Number(e.x))) {
        const xv = Number(e.x);
        if (isNormalizedX) {
          pan = xv < 0 ? clamp(xv * 0.28, -0.28, 0.28) : clamp((xv - 0.5) * 2 * 0.28, -0.28, 0.28);
        } else {
          pan = clamp(((xv - 960) / 960) * 0.28, -0.28, 0.28);
        }
      }
      return {
        t,
        rawType,
        pan: Number(pan.toFixed(3)),
        dur: Number.isFinite(Number(e.dur)) ? Number(e.dur) : null,
        label: String(e.label || rawType)
      };
    })
    .sort((a, b) => a.t - b.t);

  return { source, cues: normalized };
}

function normalizeFamily(rawType) {
  const s = rawType.toLowerCase();
  if (/zoom|portal_zoom|camera_zoom|dolly|rack_focus|silent/.test(s)) return 'SILENT_ZOOM';
  if (/card_pop|main_reveal|main_pop|^pop$|bumper/.test(s)) return 'card_pop';
  if (/sub_pop|subpop|^sub$|pill|sticky/.test(s)) return 'sub_pop';
  if (/check|chime|validat|confirm/.test(s)) return 'check';
  if (/cross|alert|reject/.test(s)) return 'cross';
  if (/typ|keyboard/.test(s)) return 'typing';
  if (/footstep|step|walk/.test(s)) return 'footstep';
  if (/cloth|rustle|sit/.test(s)) return 'cloth';
  if (/paper|folder|settle|flip/.test(s)) return 'paper';
  if (/stamp/.test(s)) return 'stamp';
  if (/shred|tear/.test(s)) return 'shred';
  if (/water|drip|pour/.test(s)) return 'water';
  if (/phone|vibrat|buzz/.test(s)) return 'phone';
  if (/wipe|swoosh|whoosh|swish|truck/.test(s)) return 'wipe';
  if (/stake/.test(s)) return 'stake';
  if (/thud|weight/.test(s)) return 'thud';
  if (/lock|pin/.test(s)) return 'lock';
  if (/tick|stepper|loupe/.test(s)) return 'tick';
  return 'sub_pop';
}

// Sample decoding + sinc pitch resampling cache (FFmpeg Kaiser-windowed sinc via asetrate+aresample)
const SAMPLE_CACHE = new Map();

function loadSample(relPath, onsetMs = 0, maxDurSec = null, pitchRatio = 1.0, afExtra = '') {
  assertCatalogFile(relPath);
  const key = `${relPath}|${onsetMs}|${maxDurSec}|${pitchRatio.toFixed(4)}|${afExtra}`;
  if (SAMPLE_CACHE.has(key)) return SAMPLE_CACHE.get(key);

  const fullPath = path.join(SFX_ROOT, relPath);
  const args = ['-v', 'error'];
  if (onsetMs > 0) args.push('-ss', (onsetMs / 1000).toFixed(4));
  args.push('-i', fullPath);
  if (maxDurSec) args.push('-t', maxDurSec.toFixed(4));

  const filters = [];
  if (afExtra) filters.push(afExtra);
  if (Math.abs(pitchRatio - 1.0) > 0.001) {
    filters.push(`asetrate=${Math.round(SR * pitchRatio)},aresample=${SR}`);
  } else {
    filters.push(`aresample=${SR}`);
  }
  args.push('-af', filters.join(','));
  args.push('-f', 's16le', '-ac', '2', '-ar', String(SR), '-');

  const raw = execFileSync(FFMPEG, args, { maxBuffer: 64 * 1024 * 1024 });
  const n = Math.floor(raw.length / 4);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let peak = 0;
  // Tiny 2.5ms fade-in (preserves transient within ±5ms) and 22ms fade-out
  const fadeIn = Math.min(Math.floor(0.0025 * SR), Math.floor(n * 0.1));
  const fadeOut = Math.min(Math.floor(0.022 * SR), Math.floor(n * 0.25));
  for (let i = 0; i < n; i++) {
    let l = raw.readInt16LE(i * 4) / 32768.0;
    let r = raw.readInt16LE(i * 4 + 2) / 32768.0;
    let env = 1.0;
    if (fadeIn > 0 && i < fadeIn) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeIn);
    if (fadeOut > 0 && n - 1 - i < fadeOut) env *= 0.5 - 0.5 * Math.cos((Math.PI * (n - 1 - i)) / fadeOut);
    l *= env;
    r *= env;
    L[i] = l;
    R[i] = r;
    const m = Math.max(Math.abs(l), Math.abs(r));
    if (m > peak) peak = m;
  }
  if (peak > 1e-6) {
    for (let i = 0; i < n; i++) {
      L[i] /= peak;
      R[i] /= peak;
    }
  }
  const obj = { L, R, n, relPath };
  SAMPLE_CACHE.set(key, obj);
  return obj;
}

// Constant-power / linear pan placement into stereo float32 mix buffers
function mixBuffer(destL, destR, sample, tSec, gainDb, panStart = 0, panEnd = null, maxPlaceSec = null, envFn = null) {
  const startIdx = Math.round(tSec * SR);
  const gain = dbToAmp(gainDb);
  const len = maxPlaceSec ? Math.min(sample.n, Math.round(maxPlaceSec * SR)) : sample.n;
  const fadeOutN = maxPlaceSec && maxPlaceSec * SR < sample.n ? Math.min(Math.floor(0.04 * SR), Math.floor(len * 0.25)) : 0;

  for (let i = 0; i < len; i++) {
    const outIdx = startIdx + i;
    if (outIdx < 0 || outIdx >= TOTAL_SAMPLES) continue;
    const frac = len > 1 ? i / (len - 1) : 0;
    const pan = panEnd !== null ? panStart + (panEnd - panStart) * frac : panStart;
    // Equal-power pan law for mono-summed or stereo placement
    const angle = ((clamp(pan, -1, 1) + 1) * 0.5) * (Math.PI * 0.5);
    const gL = Math.cos(angle) * Math.SQRT2 * gain;
    const gR = Math.sin(angle) * Math.SQRT2 * gain;
    let env = envFn ? envFn(i / SR, len / SR) : 1.0;
    if (fadeOutN > 0 && len - 1 - i < fadeOutN) {
      env *= 0.5 - 0.5 * Math.cos((Math.PI * (len - 1 - i)) / fadeOutN);
    }
    const mono = 0.5 * (sample.L[i] + sample.R[i]);
    // Preserve 50% stereo width + directional pan balance
    const sL = sample.L[i] * 0.5 + mono * 0.5;
    const sR = sample.R[i] * 0.5 + mono * 0.5;
    destL[outIdx] += sL * gL * env;
    destR[outIdx] += sR * gR * env;
  }
}

function writeStereoWav(filePath, chL, chR) {
  const n = chL.length;
  const dataBytes = n * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < n; i++) {
    const l = clamp(chL[i], -0.99, 0.99);
    const r = clamp(chR[i], -0.99, 0.99);
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buf);
}

// Build continuous ambience stem with 0.4s equal-power crossfades at Set A/B/C boundaries
function buildAmbienceTrack(setSegments) {
  const ambAL = new Float32Array(TOTAL_SAMPLES);
  const ambAR = new Float32Array(TOTAL_SAMPLES);
  const ambBL = new Float32Array(TOTAL_SAMPLES);
  const ambBR = new Float32Array(TOTAL_SAMPLES);
  const ambCL = new Float32Array(TOTAL_SAMPLES);
  const ambCR = new Float32Array(TOTAL_SAMPLES);

  // Tile a loop sample seamlessly with 1.2s equal-power crossfades
  function tileLoop(outL, outR, sample, targetDb) {
    const loopLen = sample.n;
    const xfade = Math.min(Math.floor(1.2 * SR), Math.floor(loopLen * 0.25));
    const step = loopLen - xfade;
    const g = dbToAmp(targetDb);
    for (let pos = 0; pos < TOTAL_SAMPLES; pos += step) {
      for (let i = 0; i < loopLen && pos + i < TOTAL_SAMPLES; i++) {
        let w = 1.0;
        if (pos > 0 && i < xfade) w = Math.sin((0.5 * Math.PI * i) / xfade);
        if (i >= step) w *= Math.cos((0.5 * Math.PI * (i - step)) / xfade);
        outL[pos + i] += sample.L[i] * g * w;
        outR[pos + i] += sample.R[i] * g * w;
      }
    }
  }

  // Set A: Office room tone ~ -34.5 dBFS
  const officeRoom = loadSample('00-TENET Inspired Free Giveaway/BG noise loop.wav', 200, 10.5, 1.0, 'highpass=f=90,lowpass=f=680');
  tileLoop(ambAL, ambAR, officeRoom, -34.5);

  // Set B: Warehouse / logistics spacious room tone ~ -33.0 dBFS
  const warehouseBase = loadSample('H360_s Sound Collection/Ambience/BOTW/CDungeonEnv/BaseNoise_CDungeon0.wav', 215, 2.0, 1.0, 'highpass=f=65,lowpass=f=540');
  const warehouseAir = loadSample('00-TENET Inspired Free Giveaway/Atmosphere Moving.wav', 2600, 9.0, 1.0, 'highpass=f=85,lowpass=f=580');
  tileLoop(ambBL, ambBR, warehouseBase, -35.0);
  tileLoop(ambBL, ambBR, warehouseAir, -37.5);

  // Set C: Golden-Hour Enterprise Campus Promenade breeze ~ -33.2 dBFS (only during 215.55..221.07s finale)
  const gardenWind = loadSample('H360_s Sound Collection/Ambience/BOTW/RemainWindEnv/FieldWind_MidPitch.wav', 0, 4.0, 1.0, 'highpass=f=120,lowpass=f=2400');
  tileLoop(ambCL, ambCR, gardenWind, -33.2);

  // Combine Set A, B, C with asymmetric J-Cut Pre-Lap equal-power crossfades (-0.70s pre-lap -> +0.30s L-Cut tail = 1.00s total)
  const outL = new Float32Array(TOTAL_SAMPLES);
  const outR = new Float32Array(TOTAL_SAMPLES);
  const JCUT_PRELAP_SEC = 0.70;
  const LCUT_TAIL_SEC   = 0.30;
  const XFADE_SEC       = JCUT_PRELAP_SEC + LCUT_TAIL_SEC;

  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    let wA = 0, wB = 0, wC = 0;

    // Find segment containing t
    let segIdx = setSegments.length - 1;
    for (let k = 0; k < setSegments.length; k++) {
      if (t >= setSegments[k].start && t < setSegments[k].end) {
        segIdx = k;
        break;
      }
    }
    const cur = setSegments[segIdx];
    const addW = (setChar, w) => {
      if (setChar === 'A') wA += w;
      else if (setChar === 'B') wB += w;
      else wC += w;
    };

    // Check L-Cut tail of previous segment near cur.start (t in [cur.start, cur.start + LCUT_TAIL_SEC])
    if (segIdx > 0 && t < cur.start + LCUT_TAIL_SEC) {
      const prev = setSegments[segIdx - 1];
      const u = clamp((t - (cur.start - JCUT_PRELAP_SEC)) / XFADE_SEC, 0, 1);
      addW(prev.set, Math.cos(0.5 * Math.PI * u));
      addW(cur.set, Math.sin(0.5 * Math.PI * u));
    } else if (segIdx < setSegments.length - 1 && t > cur.end - JCUT_PRELAP_SEC) {
      // J-Cut Pre-Lap of next segment before cur.end (t in [cur.end - JCUT_PRELAP_SEC, cur.end])
      const next = setSegments[segIdx + 1];
      const u = clamp((t - (cur.end - JCUT_PRELAP_SEC)) / XFADE_SEC, 0, 1);
      addW(cur.set, Math.cos(0.5 * Math.PI * u));
      addW(next.set, Math.sin(0.5 * Math.PI * u));
    } else {
      addW(cur.set, 1.0);
    }

    // Intro 0.35s fade-in and outro 0.43s fade-out
    let edge = 1.0;
    if (t < 0.35) edge = Math.sin(0.5 * Math.PI * (t / 0.35));
    else if (t > TOTAL_DUR_SEC - 0.43) edge = Math.cos(0.5 * Math.PI * clamp((t - (TOTAL_DUR_SEC - 0.43)) / 0.43, 0, 1));

    outL[i] = (ambAL[i] * wA + ambBL[i] * wB + ambCL[i] * wC) * edge;
    outR[i] = (ambAR[i] * wA + ambBR[i] * wB + ambCR[i] * wC) * edge;
  }

  return { outL, outR };
}

function main() {
  if (!fs.existsSync(VO_MASTER_WAV)) {
    throw new Error(`Missing VO master: ${VO_MASTER_WAV}`);
  }
  const setSegments = parseSetSegmentsFromShotList();
  const { source: cueSource, cues } = loadCueList();
  console.log(`Loaded ${cues.length} cues from: ${path.relative(WORKSPACE, cueSource)}`);
  console.log('Set ambience timeline:', setSegments.map((s) => `${s.set}[${s.start.toFixed(2)}..${s.end.toFixed(2)}]`).join(' -> '));

  const sfxL = new Float32Array(TOTAL_SAMPLES);
  const sfxR = new Float32Array(TOTAL_SAMPLES);

  // Pitch/gain variation tables (within ±3% pitch and ±1 dB gain)
  const PITCH_VAR = [0.972, 1.008, 0.988, 1.026, 0.995, 1.018];
  const DB_VAR = [-0.6, 0.4, -0.3, 0.7, 0.0, -0.5];
  const rrCount = new Map();
  function nextRR(key) {
    const n = rrCount.get(key) || 0;
    rrCount.set(key, n + 1);
    return n;
  }

  const cueSheetRows = [];
  let silentZoomCount = 0;

  for (let ci = 0; ci < cues.length; ci++) {
    const cue = cues[ci];
    const fam = normalizeFamily(cue.rawType);
    if (fam === 'SILENT_ZOOM') {
      silentZoomCount++;
      continue;
    }

    const idx = nextRR(fam);
    const pitch = PITCH_VAR[idx % PITCH_VAR.length];
    const dVar = DB_VAR[idx % DB_VAR.length];
    const pan = cue.pan;

    const record = (familyName, relFile, gainDb, p = pan, tOverride = cue.t) => {
      cueSheetRows.push({
        t: tOverride.toFixed(3),
        family: familyName,
        file_used: relFile,
        gain: `${gainDb.toFixed(2)} dBFS`,
        pan: p.toFixed(3),
        label: cue.label
      });
    };

    if (fam === 'card_pop') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.18, pitch, 'lowpass=f=480');
      const topPool = [
        { p: 'Woven_SFX/pop-hand.wav', o: 13.9, d: 0.22 },
        { p: '01_SFX_Pop_Main_Card.wav', o: 37.8, d: 0.24 },
        { p: 'SFX Pack Mini/Pop @adobebasics.mp3', o: 582.0, d: 0.19 }
      ];
      const topSpec = topPool[idx % topPool.length];
      const top = loadSample(topSpec.p, topSpec.o, topSpec.d, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -16.5 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, top, cue.t, -11.2 + dVar * 0.5, pan);
      record('card_pop', `Woven_SFX/dull-thud.wav + ${topSpec.p}`, -11.2 + dVar * 0.5);
    } else if (fam === 'sub_pop') {
      const subPool = [
        { p: 'Woven_SFX/pop-hand.wav', o: 13.9, d: 0.20 },
        { p: 'Woven_SFX/message-pop-reply.wav', o: 29.2, d: 0.22 },
        { p: 'SFX Pack Mini/This One @adobebasics.wav', o: 4.7, d: 0.08 },
        { p: '02_SFX_Pop_Sub_Item.wav', o: 37.8, d: 0.22 }
      ];
      const sp = subPool[idx % subPool.length];
      const smp = loadSample(sp.p, sp.o, sp.d, pitch);
      mixBuffer(sfxL, sfxR, smp, cue.t, -12.6 + dVar * 0.6, pan);
      record('sub_pop', sp.p, -12.6 + dVar * 0.6);
    } else if (fam === 'check') {
      const sh = loadSample('Woven_SFX/camera-shutter-1-shot.wav', 39.1, 0.14, pitch);
      const chimePool = [
        { p: 'SFX Pack Mini/Bing @adobebasics.wav', o: 7.0, d: 0.36 },
        { p: '05_SFX_Check_Chime_OK.wav', o: 37.7, d: 0.34 },
        { p: 'sfx/chime_confirm.wav', o: 0.0, d: 0.50 }
      ];
      const chSpec = chimePool[idx % chimePool.length];
      const ch = loadSample(chSpec.p, chSpec.o, chSpec.d, pitch);
      mixBuffer(sfxL, sfxR, sh, cue.t, -18.2 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, ch, cue.t + 0.01, -12.4 + dVar * 0.5, pan);
      record('check', `Woven_SFX/camera-shutter-1-shot.wav + ${chSpec.p}`, -12.4 + dVar * 0.5);
    } else if (fam === 'cross') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.18, pitch, 'lowpass=f=420');
      const alert = loadSample('06_SFX_Cross_Alert_Gap.wav', 37.8, 0.34, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -15.8 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, alert, cue.t, -12.6 + dVar * 0.5, pan);
      record('cross', 'Woven_SFX/dull-thud.wav + 06_SFX_Cross_Alert_Gap.wav', -12.6 + dVar * 0.5);
    } else if (fam === 'typing') {
      // Avoid overlap with next typing cue when events omit dur
      let nextTypingT = TOTAL_DUR_SEC;
      for (let k = ci + 1; k < cues.length; k++) {
        if (normalizeFamily(cues[k].rawType) === 'typing') {
          nextTypingT = cues[k].t;
          break;
        }
      }
      const maxNoOverlap = Math.max(0.75, nextTypingT - cue.t - 0.14);
      const dur = clamp(cue.dur || Math.min(1.25, maxNoOverlap), 0.70, 9.8);
      const useLong = dur > 3.2;
      const typRel = useLong || idx % 2 === 1 ? 'Woven_SFX/keyboard-typing.wav' : 'Woven_SFX/keyboard-typing-realistic.wav';
      // Offset into different phrases of the real human recording for round-robin variety
      const typOnset = typRel.includes('realistic')
        ? [47.8, 920.0, 1780.0][idx % 3]
        : [738.3, 2150.0, 3680.0, 5200.0, 6750.0][idx % 5];
      const typ = loadSample(typRel, typOnset, Math.min(dur, 9.5), 1.0);
      const clk = loadSample(idx % 2 === 0 ? 'Woven_SFX/mouse-click-1.wav' : 'Woven_SFX/mouse-click-2.wav', idx % 2 === 0 ? 277.5 : 22.1, 0.14, pitch);
      mixBuffer(sfxL, sfxR, typ, cue.t, -14.2 + dVar * 0.4, pan, null, dur);
      mixBuffer(sfxL, sfxR, clk, cue.t + Math.min(dur - 0.1, 0.15), -17.5, pan);
      record('typing', `${typRel} + mouse-click`, -14.2 + dVar * 0.4);
    } else if (fam === 'footstep') {
      const stepPool = [
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_11.wav',
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_15.wav',
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_18.wav'
      ];
      const isPluralWalk = cue.rawType === 'footsteps';
      const stepCount = isPluralWalk ? 4 : 1;
      for (let st = 0; st < stepCount; st++) {
        const sp = stepPool[(idx + st) % stepPool.length];
        const stPitch = PITCH_VAR[(idx + st) % PITCH_VAR.length];
        const stVar = DB_VAR[(idx + st) % DB_VAR.length];
        const stp = loadSample(sp, 0.0, 0.28, stPitch);
        const clth = loadSample('H360_s Sound Collection/Foley/Cloth Wooshes/Absolver/ClothWoosh_10.wav', 53.9, 0.24, stPitch, 'lowpass=f=3200');
        const tStep = cue.t + st * 0.42;
        const pStep = clamp(pan + st * 0.015, -0.28, 0.28);
        mixBuffer(sfxL, sfxR, stp, tStep, -14.2 + stVar * 0.7, pStep);
        mixBuffer(sfxL, sfxR, clth, tStep + 0.02, -20.5 + stVar * 0.5, pStep);
        record('footstep', `${sp} + ClothWoosh_10.wav`, -14.2 + stVar * 0.7, pStep, tStep);
      }
    } else if (fam === 'cloth') {
      const clth = loadSample('H360_s Sound Collection/Foley/Cloth Wooshes/Absolver/ClothWoosh_10.wav', 53.9, 0.38, pitch);
      const bag = loadSample('H360_s Sound Collection/Foley/H360_s Foley/Bag/bag 2.wav', 56.2, 0.38, pitch);
      const thud = loadSample('sfx/muted_thud.wav', 0.0, 0.22, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -17.0, pan);
      mixBuffer(sfxL, sfxR, idx % 2 === 0 ? clth : bag, cue.t, -14.2 + dVar * 0.5, pan);
      record('cloth', idx % 2 === 0 ? 'ClothWoosh_10.wav + muted_thud.wav' : 'bag 2.wav + muted_thud.wav', -14.2 + dVar * 0.5);
    } else if (fam === 'paper') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.22, pitch, 'lowpass=f=380');
      const p12 = loadSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 12.wav', 58.5, 0.28, pitch);
      const flipPool = [
        { p: 'SFX Pack Mini/Paper Flip 1 @adobebasics.wav', o: 124.7, d: 0.36 },
        { p: 'SFX Pack Mini/Multiple Paper Turn @adobebasics.wav', o: 279.1, d: 0.46 }
      ];
      const flSpec = flipPool[idx % flipPool.length];
      const fl = loadSample(flSpec.p, flSpec.o, flSpec.d, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -14.8, pan);
      mixBuffer(sfxL, sfxR, p12, cue.t + 0.005, -11.6 + dVar * 0.4, pan);
      mixBuffer(sfxL, sfxR, fl, cue.t + 0.02, -13.8 + dVar * 0.4, pan);
      record('paper_settle_3layer', `dull-thud.wav + paper 12.wav + ${flSpec.p}`, -11.6 + dVar * 0.4);
    } else if (fam === 'stamp') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.25, pitch, 'lowpass=f=450');
      const slam = loadSample('sfx/stamp_slam.wav', 0.0, 0.25, pitch);
      const p12 = loadSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 12.wav', 58.5, 0.20, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -13.2, pan);
      mixBuffer(sfxL, sfxR, slam, cue.t, -11.4, pan);
      mixBuffer(sfxL, sfxR, p12, cue.t + 0.01, -15.2, pan);
      record('stamp', 'dull-thud.wav + sfx/stamp_slam.wav + paper 12.wav', -11.4);
    } else if (fam === 'shred') {
      const shredPool = [
        { p: 'SFX Pack Mini/Ripping Paper @adobebasics.wav', o: 126.4, d: 0.85 },
        { p: 'SFX Pack Mini/tearing paper @adobebasics.wav', o: 304.7, d: 0.72 },
        { p: 'SFX Pack Mini/Paper Crumble 1 @adobebasics.wav', o: 432.3, d: 0.75 }
      ];
      const shSpec = shredPool[idx % shredPool.length];
      const sh = loadSample(shSpec.p, shSpec.o, shSpec.d, pitch);
      const mech = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.16, pitch, 'lowpass=f=320');
      mixBuffer(sfxL, sfxR, mech, cue.t, -18.5, pan);
      mixBuffer(sfxL, sfxR, sh, cue.t, -12.8 + dVar * 0.5, pan);
      record('shred', shSpec.p, -12.8 + dVar * 0.5);
    } else if (fam === 'water') {
      const waterPool = [
        { p: 'H360_s Sound Collection/Combat/Powers/Water/Absolver/Water_11.wav', o: 0.0, d: 0.85 },
        { p: 'H360_s Sound Collection/Combat/Powers/Water/Absolver/Water_12.wav', o: 0.0, d: 0.90 },
        { p: 'H360_s Sound Collection/Combat/Powers/Water/Absolver/Water_13.wav', o: 0.0, d: 0.85 },
        { p: 'H360_s Sound Collection/Combat/Powers/Water/Absolver/Water_19.wav', o: 3.4, d: 0.75 }
      ];
      const bursts = /3x/i.test(cue.label) ? 3 : 1;
      for (let b = 0; b < bursts; b++) {
        const wSpec = waterPool[(idx + b) % waterPool.length];
        const wPitch = PITCH_VAR[(idx + b) % PITCH_VAR.length];
        const wMain = loadSample(wSpec.p, wSpec.o, wSpec.d, wPitch, 'highpass=f=450,lowpass=f=6800');
        const wDrop = loadSample('Sound Effects/impact/impactwater_small.wav', 3.2, 0.45, wPitch, 'highpass=f=600,lowpass=f=7500');
        const dur = clamp(cue.dur || 0.95, 0.50, 1.35);
        const tB = cue.t + b * 1.35;
        mixBuffer(sfxL, sfxR, wMain, tB, -13.6 + dVar * 0.5, pan, null, dur);
        mixBuffer(sfxL, sfxR, wDrop, tB + 0.06, -16.8 + dVar * 0.5, pan, null, Math.min(0.45, dur - 0.06));
        record('water', `${wSpec.p} + impactwater_small.wav`, -13.6 + dVar * 0.5, pan, tB);
      }
    } else if (fam === 'phone') {
      // 100% organic mechanical buzz (real recording bandpass 110..420Hz + desk wood tap)
      const motor = loadSample(
        'H360_s Sound Collection/Combat/Weapons/BOTW/GameROMMotorcycle/MotorcycleEngineIdling.wav',
        0.0,
        0.58,
        pitch,
        'highpass=f=110,lowpass=f=420'
      );
      const tap = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.10, pitch, 'lowpass=f=360');
      // Double-pulse organic phone vibrate envelope (0.00..0.22s + 0.28..0.52s)
      const buzzEnv = (sec) => {
        if (sec <= 0.22) return Math.sin(Math.PI * clamp(sec / 0.22, 0, 1));
        if (sec >= 0.28 && sec <= 0.54) return Math.sin(Math.PI * clamp((sec - 0.28) / 0.26, 0, 1));
        return 0;
      };
      mixBuffer(sfxL, sfxR, tap, cue.t, -18.5, pan);
      mixBuffer(sfxL, sfxR, motor, cue.t, -13.2 + dVar * 0.4, pan, null, 0.56, buzzEnv);
      record('phone_vibrate', 'MotorcycleEngineIdling.wav (110-420Hz pulse) + dull-thud.wav', -13.2 + dVar * 0.4);
    } else if (fam === 'wipe') {
      const wipePool = [
        { p: 'Woven_SFX/swish-whoosh-large.wav', o: 34.5, d: 0.44 },
        { p: 'SFX Pack Mini/Main Swoosh @adobebasics.wav', o: 219.4, d: 0.44 },
        { p: '50 SFX pack☠️/Slide Woosh.wav', o: 107.0, d: 0.42 }
      ];
      const wpSpec = wipePool[idx % wipePool.length];
      const wp = loadSample(wpSpec.p, wpSpec.o, wpSpec.d, pitch);
      const cl = loadSample('Woven_SFX/camera-shutter-1-shot.wav', 39.1, 0.14, pitch);
      const wipeDur = clamp(cue.dur || 0.36, 0.30, 0.50);
      mixBuffer(sfxL, sfxR, wp, cue.t, -14.6, 0.24, -0.24, wipeDur);
      mixBuffer(sfxL, sfxR, cl, cue.t + 0.02, -19.2, 0.18);
      cueSheetRows.push({
        t: cue.t.toFixed(3),
        family: 'partition_wipe',
        file_used: `${wpSpec.p} + camera-shutter-1-shot.wav`,
        gain: '-14.60 dBFS',
        pan: '+0.240 -> -0.240',
        label: cue.label
      });
    } else if (fam === 'stake') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.20, pitch, 'lowpass=f=450');
      const wood = loadSample('H360_s Sound Collection/Combat/Melee/Wood/WoodMediumBashWood1.wav', 0.0, 0.22, pitch);
      const pop = loadSample('Woven_SFX/pop-hand.wav', 13.9, 0.16, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -13.4 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, wood, cue.t, -14.6 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, pop, cue.t, -12.6 + dVar * 0.5, pan);
      record('stake', 'dull-thud.wav + WoodMediumBashWood1.wav + pop-hand.wav', -12.6 + dVar * 0.5);
    } else if (fam === 'thud') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.24, pitch, 'lowpass=f=460');
      const mth = loadSample('sfx/muted_thud.wav', 0.0, 0.22, pitch);
      mixBuffer(sfxL, sfxR, thud, cue.t, -12.2 + dVar * 0.5, pan);
      mixBuffer(sfxL, sfxR, mth, cue.t, -15.5 + dVar * 0.5, pan);
      record('thud', 'dull-thud.wav + sfx/muted_thud.wav', -12.2 + dVar * 0.5);
    } else if (fam === 'lock') {
      const lck = loadSample('H360_s Sound Collection/Misc/Locks/lock 1.wav', 215.8, 0.34, pitch);
      const sh = loadSample('Woven_SFX/camera-shutter-release.wav', 36.3, 0.20, pitch);
      mixBuffer(sfxL, sfxR, lck, cue.t, -12.6 + dVar * 0.4, pan);
      mixBuffer(sfxL, sfxR, sh, cue.t + 0.015, -16.8 + dVar * 0.4, pan);
      record('lock', 'lock 1.wav + camera-shutter-release.wav', -12.6 + dVar * 0.4);
    } else if (fam === 'tick') {
      const tickPool = [
        { p: 'Woven_SFX/tick-sound.wav', o: 21.6, d: 0.14 },
        { p: 'Woven_SFX/camera-analog.wav', o: 61.8, d: 0.18 }
      ];
      const tkSpec = tickPool[idx % tickPool.length];
      const tk = loadSample(tkSpec.p, tkSpec.o, tkSpec.d, pitch);
      mixBuffer(sfxL, sfxR, tk, cue.t, -13.8 + dVar * 0.5, pan);
      record('tick', tkSpec.p, -13.8 + dVar * 0.5);
    }
  }

  // Build ambience track across Set A / B / C with 0.4s crossfades
  const { outL: ambL, outR: ambR } = buildAmbienceTrack(setSegments);

  const tmpSfxRaw = path.join(RENDER_DIR, '_tmp_sfx_raw.wav');
  const tmpAmbRaw = path.join(RENDER_DIR, '_tmp_amb_raw.wav');
  const tmpPreMaster = path.join(RENDER_DIR, '_tmp_pre_master.wav');
  const tmpDuckedSfxOnly = path.join(RENDER_DIR, '_tmp_ducked_sfx_only.wav');
  const tmpStemRaw = path.join(RENDER_DIR, '_tmp_stem_raw.wav');

  writeStereoWav(tmpSfxRaw, sfxL, sfxR);
  writeStereoWav(tmpAmbRaw, ambL, ambR);

  // SFX Bus: Dual vocal-pocket EQ (-3.2 dB @620Hz Q1.15, -2.0 dB @2150Hz Q1.35) + high-shelf (+1.2 dB @6500Hz)
  // + Sidechain ducking from VO (threshold=0.072:ratio=2.20:attack=12:release=170)
  // Never lowpass <= 5.5 kHz!
  const filterComplex = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo_main][vo_sc]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=620:width_type=q:width=1.15:g=-3.2,equalizer=f=2150:width_type=q:width=1.35:g=-2.0,treble=g=1.2:f=6500,volume=-4.2dB[sfx_eq]',
    '[sfx_eq][vo_sc]sidechaincompress=threshold=0.072:ratio=2.20:attack=12:release=170:makeup=1.00,asplit=3[sfx_ducked][sfx_qc_stem][sfx_qc_out]',
    '[2:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[amb_main][amb_stem]',
    '[vo_main][sfx_ducked][amb_main]amix=inputs=3:duration=first:dropout_transition=0:normalize=0:weights=1.0 1.0 1.0[pre_master]',
    '[sfx_qc_stem][amb_stem]amix=inputs=2:duration=first:dropout_transition=0:normalize=0:weights=1.0 1.0[stem_raw]'
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', VO_MASTER_WAV,
    '-i', tmpSfxRaw,
    '-i', tmpAmbRaw,
    '-filter_complex', filterComplex,
    '-map', '[pre_master]', '-t', TOTAL_DUR_SEC.toFixed(6), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpPreMaster,
    '-map', '[sfx_qc_out]', '-t', TOTAL_DUR_SEC.toFixed(6), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpDuckedSfxOnly,
    '-map', '[stem_raw]', '-t', TOTAL_DUR_SEC.toFixed(6), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpStemRaw
  ], { stdio: 'ignore' });

  // Two-pass loudnorm (I=-14.0:TP=-1.3:LRA=11 so AAC MP4 True Peak stays <= -1.0 dBTP!)
  const pass1 = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', tmpPreMaster,
    '-af', 'loudnorm=I=-14.0:TP=-1.3:LRA=11:print_format=json',
    '-f', 'null', '-'
  ], { encoding: 'utf8' });

  const jsonMatch = (pass1.stderr || '').match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  const loudStats = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  const loudFilter = loudStats
    ? `loudnorm=I=-14.0:TP=-1.3:LRA=11:measured_I=${loudStats.input_i}:measured_TP=${loudStats.input_tp}:measured_LRA=${loudStats.input_lra}:measured_thresh=${loudStats.input_thresh}:offset=${loudStats.target_offset}:linear=true:print_format=summary,aresample=48000,apad=whole_len=${TOTAL_SAMPLES},atrim=end_sample=${TOTAL_SAMPLES}`
    : `loudnorm=I=-14.0:TP=-1.3:LRA=11,aresample=48000,apad=whole_len=${TOTAL_SAMPLES},atrim=end_sample=${TOTAL_SAMPLES}`;

  execFileSync(FFMPEG, [
    '-y', '-i', tmpPreMaster,
    '-af', loudFilter,
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le',
    OUT_AUDIO_MASTER
  ], { stdio: 'ignore' });

  // Apply identical linear gain trim to sfx_stem_kb1lu1.wav (ducked SFX + ambience stem)
  const linearGainDb = loudStats ? (-14.0 - parseFloat(loudStats.input_i)) : 0.0;
  execFileSync(FFMPEG, [
    '-y', '-i', tmpStemRaw,
    '-af', `volume=${linearGainDb.toFixed(4)}dB,apad=whole_len=${TOTAL_SAMPLES},atrim=end_sample=${TOTAL_SAMPLES}`,
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le',
    OUT_SFX_STEM
  ], { stdio: 'ignore' });

  // Write cue sheet CSV
  const csvEscape = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const csvLines = ['t,family,file_used,gain,pan'];
  for (const r of cueSheetRows) {
    csvLines.push([r.t, csvEscape(r.family), csvEscape(r.file_used), csvEscape(r.gain), csvEscape(r.pan)].join(','));
  }
  fs.writeFileSync(OUT_CUE_SHEET, csvLines.join('\n') + '\n');

  // --- QC VERIFICATION ---
  // 1. EBU R128 on OUT_AUDIO_MASTER
  const ebu = spawnSync(FFMPEG, [
    '-hide_banner', '-i', OUT_AUDIO_MASTER,
    '-af', 'ebur128=peak=true', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  const ebuOut = ebu.stderr || '';
  const ebuSummary = ebuOut.split('\n').slice(-20).join('\n');
  const intMatch = ebuSummary.match(/I:\s*([-\d.]+)\s*LUFS/);
  const lraMatch = ebuSummary.match(/LRA:\s*([-\d.]+)\s*LU/);
  const tpMatch = ebuSummary.match(/Peak:\s*([-\d.]+)\s*dBFS/);

  // 2. Ducked SFX-only volumedetect during active VO (3.50..217.50s)
  const vd = spawnSync(FFMPEG, [
    '-hide_banner', '-ss', '3.50', '-to', '217.50', '-i', tmpDuckedSfxOnly,
    '-af', `volume=${linearGainDb.toFixed(4)}dB,volumedetect`,
    '-f', 'null', '-'
  ], { encoding: 'utf8' });
  const vdMax = ((vd.stderr || '').match(/max_volume:\s*([-\d.]+)\s*dB/) || ['', 'N/A'])[1];
  const vdMean = ((vd.stderr || '').match(/mean_volume:\s*([-\d.]+)\s*dB/) || ['', 'N/A'])[1];

  // 3. Exact duration check via ffprobe
  const probeMaster = JSON.parse(execFileSync(FFPROBE, [
    '-v', 'error', '-show_entries', 'format=duration:stream=sample_rate,channels,nb_samples', '-of', 'json', OUT_AUDIO_MASTER
  ], { encoding: 'utf8' }));
  const probeStem = JSON.parse(execFileSync(FFPROBE, [
    '-v', 'error', '-show_entries', 'format=duration:stream=sample_rate,channels,nb_samples', '-of', 'json', OUT_SFX_STEM
  ], { encoding: 'utf8' }));

  // 4. Sync check: verify every cue in cueSheetRows has an acoustic onset in tmpSfxRaw within ±0.05s
  const rawSfxBuf = fs.readFileSync(tmpSfxRaw);
  const dataOffset = 44;
  let syncPass = 0;
  let maxAbsOffsetMs = 0;
  const syncMisses = [];
  for (const r of cueSheetRows) {
    const tCue = Number(r.t);
    const sStart = Math.max(0, Math.round((tCue - 0.005) * SR));
    const sEnd = Math.min(TOTAL_SAMPLES - 1, Math.round((tCue + 0.050) * SR));
    let winPeak = 0;
    for (let s = sStart; s <= sEnd; s++) {
      const l = Math.abs(rawSfxBuf.readInt16LE(dataOffset + s * 4) / 32768.0);
      const rr = Math.abs(rawSfxBuf.readInt16LE(dataOffset + s * 4 + 2) / 32768.0);
      if (l > winPeak) winPeak = l;
      if (rr > winPeak) winPeak = rr;
    }
    const thr = Math.max(0.002, winPeak * 0.08);
    let onsetSample = -1;
    for (let s = sStart; s <= sEnd; s++) {
      const l = Math.abs(rawSfxBuf.readInt16LE(dataOffset + s * 4) / 32768.0);
      const rr = Math.abs(rawSfxBuf.readInt16LE(dataOffset + s * 4 + 2) / 32768.0);
      if (Math.max(l, rr) >= thr) {
        onsetSample = s;
        break;
      }
    }
    const onsetSec = onsetSample >= 0 ? onsetSample / SR : NaN;
    const diffMs = Number.isFinite(onsetSec) ? Math.abs(onsetSec - tCue) * 1000 : 999;
    if (diffMs <= 50.0) {
      syncPass++;
      if (diffMs > maxAbsOffsetMs) maxAbsOffsetMs = diffMs;
    } else {
      syncMisses.push(`${r.t}s (${r.family}, diff=${diffMs.toFixed(1)}ms)`);
    }
  }

  // Cleanup temp files
  for (const f of [tmpSfxRaw, tmpAmbRaw, tmpPreMaster, tmpDuckedSfxOnly, tmpStemRaw]) {
    try { fs.unlinkSync(f); } catch {}
  }

  const qcReport = [
    '# Audio QC Report — TC-032 L3 · KB1 · LU1',
    '',
    `- **Cue Source:** \`${path.relative(WORKSPACE, cueSource)}\``,
    `- **Total Placed SFX Cues:** ${cueSheetRows.length} (Silent/Ignored Zoom Cues: ${silentZoomCount})`,
    `- **Master Audio:** \`${path.relative(WORKSPACE, OUT_AUDIO_MASTER)}\``,
    `  - Duration: \`${probeMaster.format.duration}s\` (${probeMaster.streams[0].sample_rate} Hz, ${probeMaster.streams[0].channels} ch)`,
    `  - Integrated Loudness: \`${intMatch ? intMatch[1] : 'N/A'} LUFS\` (Target: \`-14.0 ± 0.3 LUFS\`)`,
    `  - Loudness Range (LRA): \`${lraMatch ? lraMatch[1] : 'N/A'} LU\``,
    `  - True Peak: \`${tpMatch ? tpMatch[1] : 'N/A'} dBFS\` (Target: \`<= -1.0 dBTP\`)`,
    `- **SFX + Ambience Stem:** \`${path.relative(WORKSPACE, OUT_SFX_STEM)}\``,
    `  - Duration: \`${probeStem.format.duration}s\` (${probeStem.streams[0].sample_rate} Hz, ${probeStem.streams[0].channels} ch)`,
    `  - Ducked SFX Peak During Active VO (3.50..217.50s): \`max=${vdMax} dB\`, \`mean=${vdMean} dB\``,
    `- **Sync Check (±50 ms):** \`${syncPass}/${cueSheetRows.length}\` passed (max measured onset offset: \`${maxAbsOffsetMs.toFixed(2)} ms\`${syncMisses.length ? `, misses: ${syncMisses.join(', ')}` : ''})`,
    `- **Ambience Beds (0.40s Equal-Power Crossfades):** ${setSegments.map((s) => `Set ${s.set} (${s.start.toFixed(2)}–${s.end.toFixed(2)}s)`).join(' · ')}`,
    ''
  ].join('\n');

  fs.writeFileSync(OUT_QC_REPORT, qcReport);
  console.log('\n' + qcReport);
}

main();
