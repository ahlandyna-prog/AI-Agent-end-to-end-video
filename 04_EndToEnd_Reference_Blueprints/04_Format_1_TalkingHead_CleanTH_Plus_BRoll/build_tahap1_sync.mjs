import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const SRC_DIR = '/Volumes/Crayon_2/CORPU_SOGTM/Bahan Edit_HPL/Prioritas 3/TC-271/Level 3/KB 1/LU 1';
const VO_DIR = path.join(SRC_DIR, 'VO');
const VID_DIR = path.join(SRC_DIR, 'Video');

const WORK_DIR = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB1_LU1';
const SEG_DIR = path.join(WORK_DIR, 'segments_tahap1');
const SLATE_DIR = path.join(WORK_DIR, 'slates_tahap1');
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92';

fs.mkdirSync(SEG_DIR, { recursive: true });
fs.mkdirSync(SLATE_DIR, { recursive: true });

// 1. Concatenate Master VO (VO 1.wav + VO 2.wav + VO 3.wav)
// VO 1 = 57.120s (0.000 -> 57.120)
// VO 2 = 62.400s (57.120 -> 119.520)
// VO 3 = 60.600s (119.520 -> 180.120)
const VO1_OFFSET = 0.0;
const VO2_OFFSET = 57.120;
const VO3_OFFSET = 57.120 + 62.400; // 119.520
const TOTAL_VO_DUR = 57.120 + 62.400 + 60.600; // 180.120

const masterVoPath = path.join(WORK_DIR, 'vo_master_180s.wav');
console.log('1. Building Master VO (vo_master_180s.wav)...');
execFileSync('ffmpeg', [
  '-y',
  '-i', path.join(VO_DIR, 'VO 1.wav'),
  '-i', path.join(VO_DIR, 'VO 2.wav'),
  '-i', path.join(VO_DIR, 'VO 3.wav'),
  '-filter_complex', '[0:a][1:a][2:a]concat=n=3:v=0:a=1,aresample=48000,pan=stereo|c0=c0|c1=c0[aout]',
  '-map', '[aout]',
  '-c:a', 'pcm_s16le',
  masterVoPath
], { stdio: 'inherit' });

/**
 * Full 16-segment Master Timeline (11 Talking Head Shots + 5 B-Roll Slots)
 * Each Talking Head shot uses piecewise linear time-mapping (`anchors`: [[clipTime, voRelTime], ...])
 * so that lip-open, internal sentence pauses, and lip-close match the Master VO to the millisecond.
 */
const TIMELINE = [
  // ================= VO 1 (0.000s -> 57.120s) =================
  {
    id: 'seg01_shot01',
    type: 'talking_head',
    shotLabel: 'Shot 1 (Opening - Duduk di Sofa Kantor)',
    file: 'OPENING_Shot_1_20261027162710.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 0.000,
    voEnd: VO1_OFFSET + 6.150,
    script: 'Data segmentasi, persona, dan riwayat interaksi pelanggan sudah ada di tangan.',
    // Clip active speech: 2.150s -> 6.758s
    // VO 1 active speech: 0.326s -> 5.778s
    anchors: [
      [1.824, 0.000], // pre-speech lead-in
      [2.150, 0.326], // speech start ("Data segmentasi...")
      [6.758, 5.778], // speech end ("...sudah ada di tangan.")
      [7.130, 6.150], // post-speech smile/breath
    ],
  },
  {
    id: 'seg02_shot02',
    type: 'talking_head',
    shotLabel: 'Shot 2 (Meja Berdiri)',
    file: 'Shot_2_(Meja_Berdiri_-_20261027162710.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 6.150,
    voEnd: VO1_OFFSET + 15.280,
    script: 'Tapi bagaimana caranya semua itu diterjemahkan menjadi solusi CRM yang benar-benar dirancang untuk kebutuhan spesifik organisasi,',
    // Clip active speech: 0.894s -> 9.521s
    // VO 1 active speech: 6.517s -> 15.020s (rel: 0.367s -> 8.870s)
    anchors: [
      [0.527, 0.000], // pre-speech
      [0.894, 0.367], // speech start ("Tapi bagaimana caranya...")
      [9.521, 8.870], // speech end ("...kebutuhan spesifik organisasi,")
      [9.781, 9.130], // post-speech
    ],
  },
  {
    id: 'seg03_shot03',
    type: 'talking_head',
    shotLabel: 'Shot 3 (Rak Buku Kantor)',
    file: 'Shot_3_(Rak_Buku_Kantor_20261027162710.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 15.280,
    voEnd: VO1_OFFSET + 22.650,
    script: 'bukan sekedar mengikuti fitur yang sedang populer di pasar? Di video ini, kita akan bahas caranya.',
    // Clip Phrase 1: 2.119s -> 5.026s ("bukan sekedar... di pasar?")
    // Clip Pause: 5.026s -> 5.887s
    // Clip Phrase 2: 5.887s -> 8.516s ("Di video ini, kita akan bahas caranya.")
    // VO 1 Seg 3: 15.550s -> 18.544s (rel: 0.270s -> 3.264s)
    // VO 1 Pause: 18.544s -> 19.360s (rel: 3.264s -> 4.080s)
    // VO 1 Seg 4+5: 19.360s -> 21.877s (rel: 4.080s -> 6.597s)
    anchors: [
      [1.849, 0.000], // pre-speech
      [2.119, 0.270], // Phrase 1 start ("bukan sekedar...")
      [5.026, 3.264], // Phrase 1 end ("...di pasar?")
      [5.887, 4.080], // Phrase 2 start ("Di video ini...")
      [8.516, 6.597], // Phrase 2 end ("...kita akan bahas caranya.")
      [9.289, 7.370], // post-speech nod/smile
    ],
  },
  {
    id: 'seg04_shot04',
    type: 'talking_head',
    shotLabel: 'Shot 4 (Lorong Kaca)',
    file: 'Shot_4_(Lorong_Kaca_-_20261027162710.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 22.650,
    voEnd: VO1_OFFSET + 30.520,
    script: 'Solusi CRM yang efektif selalu berangkat dari pemahaman kebutuhan pelanggan yang telah tervalidasi secara data,',
    // Clip active speech: 1.354s -> 9.282s
    // VO 1 active speech: 23.467s -> 30.306s (rel: 0.817s -> 7.656s)
    anchors: [
      [0.537, 0.000], // pre-speech
      [1.354, 0.817], // speech start ("Solusi CRM yang efektif...")
      [9.282, 7.656], // speech end ("...tervalidasi secara data,")
      [9.496, 7.870], // post-speech
    ],
  },
  {
    id: 'seg05_shot05',
    type: 'talking_head',
    shotLabel: 'Shot 5 (Area Pantry)',
    file: 'Shot_5_(Area_Pantry.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 30.520,
    voEnd: VO1_OFFSET + 39.950,
    script: 'bukan dari asumsi tim perancang. Hasil segmentasi dan persona pelanggan menjadi bukti empiris tentang siapa yang akan dilayani oleh solusi ini.',
    // Clip Phrase 1: 0.000s -> 1.770s ("bukan dari asumsi tim perancang.")
    // Clip Pause: 1.770s -> 2.678s
    // Clip Phrase 2: 2.678s -> 9.586s ("Hasil segmentasi... oleh solusi ini.")
    // VO 1 Seg 7: 30.723s -> 32.310s (rel: 0.203s -> 1.790s)
    // VO 1 Pause: 32.310s -> 33.103s (rel: 1.790s -> 2.583s)
    // VO 1 Seg 8: 33.103s -> 39.602s (rel: 2.583s -> 9.082s)
    anchors: [
      [0.000, 0.000], // clip starts right on Phrase 1
      [1.770, 1.790], // Phrase 1 end ("...tim perancang.")
      [2.678, 2.583], // Phrase 2 start ("Hasil segmentasi...")
      [9.586, 9.082], // Phrase 2 end ("...oleh solusi ini.")
      [9.934, 9.430], // post-speech
    ],
  },
  {
    id: 'seg06_broll01',
    type: 'broll_slot',
    shotLabel: 'B-ROLL SLOT 1 (Shot 6)',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 39.950,
    voEnd: VO1_OFFSET + 48.650,
    script: 'Sementara hasil customer journey dan voice of customer menunjukkan titik-titik di mana solusi perlu memberikan dukungan paling besar.',
    brollPlan: 'Tahap 2: Animasi Customer Journey & Voice of Customer Touchpoints + Stock Video',
  },
  {
    id: 'seg07_shot07',
    type: 'talking_head',
    shotLabel: 'Shot 7 (Partisi Kaca Buram)',
    file: 'Shot_7_(Partisi_Kaca_Buram_20261027162710.mp4',
    voPart: 'VO 1',
    voStart: VO1_OFFSET + 48.650,
    voEnd: VO1_OFFSET + 57.120,
    script: 'Tugas kita adalah menerjemahkan bukti-bukti tersebut menjadi kebutuhan yang jelas dan dapat ditindaklanjuti dalam perancangan solusi.',
    // Clip active speech: 1.325s -> 9.151s
    // VO 1 active speech: 49.076s -> 56.664s (rel: 0.426s -> 8.014s)
    anchors: [
      [0.899, 0.000], // pre-speech
      [1.325, 0.426], // speech start ("Tugas kita adalah...")
      [9.151, 8.014], // speech end ("...dalam perancangan solusi.")
      [9.607, 8.470], // post-speech
    ],
  },

  // ================= VO 2 (57.120s -> 119.520s) =================
  {
    id: 'seg08_shot08',
    type: 'talking_head',
    shotLabel: 'Shot 8 (Ruang Rapat - Orbit Camera)',
    file: 'Shot_8_(Ruang_Rapat_-_20261027162710.mp4',
    voPart: 'VO 2',
    voStart: VO2_OFFSET + 0.000,
    voEnd: VO2_OFFSET + 6.520,
    script: 'Untuk menerjemahkan data pelanggan menjadi kebutuhan yang solid, dibutuhkan teknik penggalian yang sistematis,',
    // Clip Phrase 1: 1.010s -> 4.816s ("Untuk menerjemahkan data pelanggan menjadi kebutuhan yang solid,")
    // Clip Pause: 4.816s -> 5.701s (mouth closed, hand lowers slightly)
    // Clip Phrase 2: 5.701s -> 9.403s ("dibutuhkan teknik penggalian yang sistematis")
    // VO 2 Seg 1: 0.261s -> 3.504s
    // VO 2 Pause: 3.504s -> 3.931s
    // VO 2 Seg 2: 3.931s -> 6.328s
    anchors: [
      [0.749, 0.000], // pre-speech
      [1.010, 0.261], // Phrase 1 start ("Untuk menerjemahkan...")
      [4.816, 3.504], // Phrase 1 end ("...kebutuhan yang solid,")
      [5.701, 3.931], // Phrase 2 start ("dibutuhkan teknik penggalian...")
      [9.403, 6.328], // Phrase 2 end ("...yang sistematis,")
      [9.595, 6.520], // post-speech smile
    ],
  },
  {
    id: 'seg09_broll02',
    type: 'broll_slot',
    shotLabel: 'B-ROLL SLOT 2 (Shots 9 - 12)',
    voPart: 'VO 2',
    voStart: VO2_OFFSET + 6.520,
    voEnd: VO2_OFFSET + 37.600,
    script: 'tidak sekedar mengandalkan data historis semata. Ada tiga teknik yang umum digunakan. Pertama, wawancara stakeholder... Kedua, pemetaan proses bisnis... Misalnya, bagaimana sebenarnya alur penanganan tiket berjalan dari kontak awal hingga penutupan.',
    brollPlan: 'Tahap 2: Motion Infografis 3 Teknik Penggalian (1. Wawancara Stakeholder, 2. Pemetaan Proses Bisnis & Alur Tiket) + Stock Video',
  },
  {
    id: 'seg10_shot13',
    type: 'talking_head',
    shotLabel: 'Shot 13 (Area Kolaborasi)',
    file: 'Shot_13_(Area_Kolaborasi_-_20261027162710.mp4',
    voPart: 'VO 2',
    voStart: VO2_OFFSET + 37.600,
    voEnd: VO2_OFFSET + 45.780,
    script: 'Ketiga, gap analisis, yaitu mengidentifikasi kesenjangan antara proses kerja saat ini dengan kebutuhan yang diharapkan.',
    // Clip active speech: 0.600s -> 9.099s
    // VO 2 active speech: 37.979s -> 45.462s (rel: 0.379s -> 7.862s)
    anchors: [
      [0.221, 0.000], // pre-speech
      [0.600, 0.379], // speech start ("Ketiga, gap analisis...")
      [9.099, 7.862], // speech end ("...kebutuhan yang diharapkan.")
      [9.417, 8.180], // post-speech
    ],
  },
  {
    id: 'seg11_broll03',
    type: 'broll_slot',
    shotLabel: 'B-ROLL SLOT 3 (Shots 14 - 16)',
    voPart: 'VO 2',
    voStart: VO2_OFFSET + 45.780,
    voEnd: VO2_OFFSET + 62.400,
    script: 'Misalnya, menemukan bahwa sistem lama ternyata tidak mendukung integrasi WhatsApp. Lemahnya penggalian kebutuhan di tahap awal ini adalah salah satu penyebab utama sebuah solusi CRM tidak memberikan nilai bisnis yang diharapkan, meskipun secara teknis implementasinya berhasil.',
    brollPlan: 'Tahap 2: Animasi Gap Analysis (Sistem Lama vs Integrasi WhatsApp) & Dampak Nilai Bisnis CRM + Stock Video',
  },

  // ================= VO 3 (119.520s -> 180.120s) =================
  {
    id: 'seg12_shot17',
    type: 'talking_head',
    shotLabel: 'Shot 17 (Tengah Ruang Kerja)',
    file: 'Shot_17_(Tengah_Ruang_Kerja_20261027162710.mp4',
    voPart: 'VO 3',
    voStart: VO3_OFFSET + 0.000,
    voEnd: VO3_OFFSET + 6.180,
    script: 'Setelah kebutuhan tergali, langkah berikutnya adalah menyusunnya ke dalam dua kategori kriteria.',
    // Clip active speech: 1.943s -> 7.453s
    // VO 3 active speech: 0.260s -> 5.844s
    anchors: [
      [1.683, 0.000], // pre-speech
      [1.943, 0.260], // speech start ("Setelah kebutuhan tergali...")
      [7.453, 5.844], // speech end ("...dua kategori kriteria.")
      [7.789, 6.180], // post-speech
    ],
  },
  {
    id: 'seg13_broll04',
    type: 'broll_slot',
    shotLabel: 'B-ROLL SLOT 4 (Shots 18 - 21)',
    voPart: 'VO 3',
    voStart: VO3_OFFSET + 6.180,
    voEnd: VO3_OFFSET + 31.300,
    script: 'Kebutuhan fungsional menjelaskan fitur atau kemampuan yang harus dimiliki solusi, seperti pencatatan interaksi lintas kanal, otomatisasi tindak lanjut, dan pelaporan performa layanan. Kebutuhan non-fungsional menjelaskan kualitas dan batasan operasional solusi, seperti kecepatan respon sistem, keamanan data pelanggan, kemudahan penggunaan oleh tim, serta kemampuan integrasi dengan sistem yang sudah ada.',
    brollPlan: 'Tahap 2: Motion Infografis Kebutuhan Fungsional vs Non-Fungsional + Ilustrasi Karakter & Stock Video',
  },
  {
    id: 'seg14_shot22',
    type: 'talking_head',
    shotLabel: 'Shot 22 (Balkon - Cinematic)',
    file: 'Shot_22_(balkon_-_cinematic_20261027162710.mp4',
    voPart: 'VO 3',
    voStart: VO3_OFFSET + 31.300,
    voEnd: VO3_OFFSET + 36.350,
    script: 'Kedua kategori ini sama pentingnya. Kualitas sistem dan kualitas informasi',
    // Clip Phrase 1: 1.205s -> 3.224s ("Kedua kategori ini sama pentingnya.")
    // Clip Pause: 3.224s -> 4.006s (mouth closed cleanly)
    // Clip Phrase 2 (clean segment before mouth closes at 6.35s): 4.006s -> 6.350s
    // VO 3 Seg 10: 31.729s -> 33.681s (rel: 0.429s -> 2.381s)
    // VO 3 Pause: 33.681s -> 34.193s (rel: 2.381s -> 2.893s)
    // VO 3 Seg 11 start: 34.193s -> 36.160s (rel: 2.893s -> 4.860s)
    anchors: [
      [0.776, 0.000], // pre-speech
      [1.205, 0.429], // Phrase 1 start ("Kedua kategori ini...")
      [3.224, 2.381], // Phrase 1 end ("...sama pentingnya.")
      [4.006, 2.893], // Phrase 2 start ("Kualitas sistem...")
      [6.350, 4.860], // Phrase 2 end ("...dan kualitas informasi")
      [6.540, 5.050], // post-speech mouth close
    ],
  },
  {
    id: 'seg15_broll05',
    type: 'broll_slot',
    shotLabel: 'B-ROLL SLOT 5 (Shots 23 - 25)',
    voPart: 'VO 3',
    voStart: VO3_OFFSET + 36.350,
    voEnd: VO3_OFFSET + 51.950,
    script: 'memberikan pengaruh yang setara terhadap kepuasan pengguna dibandingkan kelengkapan fitur semata, sehingga tidak boleh diabaikan dalam perumusan kebutuhan. Requirement solusi CRM yang solid lahir dari penerjemahan data pelanggan yang tervalidasi',
    brollPlan: 'Tahap 2: Animasi Kesetaraan Kualitas Sistem & Informasi -> Kepuasan Pengguna + Summary Diagram',
  },
  {
    id: 'seg16_shot26',
    type: 'talking_head',
    shotLabel: 'Shot 26 (Closing - Jendela Besar Kota)',
    file: 'Shot_26_(Jendela_Besar_Kota_20261027162710.mp4',
    voPart: 'VO 3',
    voStart: VO3_OFFSET + 51.950,
    voEnd: VO3_OFFSET + 60.600,
    script: 'melalui teknik penggalian yang sistematis, mencakup baik kebutuhan fungsional maupun non-fungsional. Sampai jumpa di video berikutnya.',
    // Clip Phrase 1: 1.032s -> 3.104s ("melalui teknik penggalian yang sistematis,")
    // Clip Pause 1: 3.104s -> 3.475s
    // Clip Phrase 2: 3.475s -> 7.032s ("mencakup baik kebutuhan fungsional maupun non-fungsional.")
    // Clip Pause 2: 7.032s -> 7.710s
    // Clip Phrase 3: 7.710s -> 9.261s ("Sampai jumpa di video berikutnya.")
    // VO 3 Seg 16: 52.168s -> 54.478s (rel: 0.218s -> 2.528s)
    // VO 3 Pause 1: 54.478s -> 54.807s (rel: 2.528s -> 2.857s)
    // VO 3 Seg 17+18: 54.807s -> 58.034s (rel: 2.857s -> 6.084s)
    // VO 3 Pause 2: 58.034s -> 58.746s (rel: 6.084s -> 6.796s)
    // VO 3 Seg 19: 58.746s -> 60.221s (rel: 6.796s -> 8.271s)
    anchors: [
      [0.814, 0.000], // pre-speech
      [1.032, 0.218], // Phrase 1 start ("melalui teknik...")
      [3.104, 2.528], // Phrase 1 end ("...yang sistematis,")
      [3.475, 2.857], // Phrase 2 start ("mencakup baik...")
      [7.032, 6.084], // Phrase 2 end ("...maupun non-fungsional.")
      [7.710, 6.796], // Phrase 3 start ("Sampai jumpa...")
      [9.261, 8.271], // Phrase 3 end ("...di video berikutnya.")
      [9.640, 8.650], // post-speech warm closing smile
    ],
  },
];

function fmtTimecode(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

/**
 * Helper to render a clean SVG -> PNG slate for B-Roll slots using Chrome headless
 */
function renderBrollSlatePng(seg, outPngPath) {
  const dur = (seg.voEnd - seg.voStart).toFixed(2);
  const tcRange = `${fmtTimecode(seg.voStart)} – ${fmtTimecode(seg.voEnd)} (${dur}s)`;
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1280px; height: 720px; overflow: hidden;
    background: radial-gradient(circle at 20% 20%, #1F2855 0%, #0F1531 65%, #090D20 100%);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #FFFFFF;
    display: flex; align-items: center; justify-content: center;
  }
  .card {
    width: 1060px; padding: 48px 56px;
    background: rgba(255, 255, 255, 0.06);
    border: 2px solid rgba(39, 150, 163, 0.55);
    border-radius: 24px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.45);
  }
  .badge-row {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 24px;
  }
  .badge {
    background: #2796A3; color: #FFFFFF;
    padding: 8px 20px; border-radius: 999px;
    font-size: 18px; font-weight: 700; letter-spacing: 0.06em;
  }
  .tc {
    font-size: 20px; font-weight: 600; color: #7CE0EC;
    font-variant-numeric: tabular-nums;
  }
  h1 {
    font-size: 34px; font-weight: 800; color: #FFFFFF;
    margin-bottom: 18px;
  }
  .plan {
    font-size: 20px; font-weight: 600; color: #9ADCE4;
    background: rgba(39, 150, 163, 0.16);
    border-left: 4px solid #2796A3;
    padding: 14px 20px; border-radius: 8px;
    margin-bottom: 24px;
  }
  .vo-label {
    font-size: 14px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: #969799; margin-bottom: 8px;
  }
  .vo-text {
    font-size: 22px; line-height: 1.55; color: #E8ECF5; font-style: italic;
  }
</style>
</head>
<body>
  <div class="card">
    <div class="badge-row">
      <div class="badge">${seg.shotLabel} • PLACEHOLDER TAHAP 1</div>
      <div class="tc">${seg.voPart} • ${tcRange}</div>
    </div>
    <h1>Slot Visual B-Roll (Akan Diisi pada Tahap 2)</h1>
    <div class="plan">${seg.brollPlan}</div>
    <div class="vo-label">Narasi Master Voice Over Aktif:</div>
    <div class="vo-text">"${seg.script}"</div>
  </div>
</body>
</html>`;
  const htmlPath = outPngPath.replace(/\.png$/, '.html');
  fs.writeFileSync(htmlPath, html, 'utf8');
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--window-size=1280,720',
    `--screenshot=${outPngPath}`,
    `file://${htmlPath}`
  ], { stdio: 'pipe' });
}

console.log('2. Rendering 16 Timeline Segments (11 Synchronized Talking Head Shots + 5 B-Roll Slots)...');

const allSegmentPaths = [];
const talkingHeadSegmentPaths = [];

for (const seg of TIMELINE) {
  const segOutPath = path.join(SEG_DIR, `${seg.id}.mp4`);
  const segDur = +(seg.voEnd - seg.voStart).toFixed(4);
  const needsRebuild = seg.id === 'seg02_shot02' || seg.id === 'seg04_shot04' || !fs.existsSync(segOutPath);

  if (!needsRebuild) {
    console.log(`   -> Keeping untouched ${seg.id} (${seg.shotLabel})`);
    allSegmentPaths.push(segOutPath);
    if (seg.type === 'talking_head') {
      talkingHeadSegmentPaths.push(segOutPath);
    }
    continue;
  }

  if (seg.type === 'talking_head') {
    const inputVid = path.join(VID_DIR, seg.file);
    // Build piecewise trim + setpts (+ optional scale/crop per subShot) filter chain
    const subShotList = seg.subShots || [
      { scaleFilter: 'scale=1280:720:flags=lanczos', anchors: seg.anchors }
    ];
    const vParts = [];
    const concatLabels = [];
    let partIdx = 0;
    for (const sub of subShotList) {
      for (let i = 0; i < sub.anchors.length - 1; i++) {
        const [c0, v0] = sub.anchors[i];
        const [c1, v1] = sub.anchors[i + 1];
        const clipSpan = c1 - c0;
        const voSpan = v1 - v0;
        const scalePts = (voSpan / clipSpan).toFixed(6);
        vParts.push(
          `[0:v]trim=start=${c0.toFixed(4)}:end=${c1.toFixed(4)},setpts=${scalePts}*(PTS-STARTPTS),${sub.scaleFilter}[v${partIdx}]`
        );
        concatLabels.push(`[v${partIdx}]`);
        partIdx++;
      }
    }
    const filterComplex = [
      ...vParts,
      `${concatLabels.join('')}concat=n=${concatLabels.length}:v=1:a=0,fps=30,format=yuv420p[vout]`,
      `[1:a]atrim=start=${seg.voStart.toFixed(4)}:end=${seg.voEnd.toFixed(4)},asetpts=PTS-STARTPTS[aout]`
    ].join(';');

    console.log(`   -> Syncing ${seg.id} (${seg.shotLabel}) | ${ fmtTimecode(seg.voStart) } -> ${ fmtTimecode(seg.voEnd) } (${segDur}s)`);
    execFileSync('ffmpeg', [
      '-y',
      '-i', inputVid,
      '-i', masterVoPath,
      '-filter_complex', filterComplex,
      '-map', '[vout]',
      '-map', '[aout]',
      '-t', segDur.toFixed(4),
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      segOutPath
    ], { stdio: 'pipe' });

    allSegmentPaths.push(segOutPath);
    talkingHeadSegmentPaths.push(segOutPath);
  } else {
    const pngPath = path.join(SLATE_DIR, `${seg.id}.png`);
    renderBrollSlatePng(seg, pngPath);
    const filterComplex = [
      `[0:v]fps=30,scale=1280:720:flags=lanczos,format=yuv420p,trim=duration=${segDur.toFixed(4)},setpts=PTS-STARTPTS[vout]`,
      `[1:a]atrim=start=${seg.voStart.toFixed(4)}:end=${seg.voEnd.toFixed(4)},asetpts=PTS-STARTPTS[aout]`
    ].join(';');

    console.log(`   -> Building ${seg.id} (${seg.shotLabel}) | ${ fmtTimecode(seg.voStart) } -> ${ fmtTimecode(seg.voEnd) } (${segDur}s)`);
    execFileSync('ffmpeg', [
      '-y',
      '-loop', '1', '-i', pngPath,
      '-i', masterVoPath,
      '-filter_complex', filterComplex,
      '-map', '[vout]',
      '-map', '[aout]',
      '-t', segDur.toFixed(4),
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      segOutPath
    ], { stdio: 'pipe' });

    allSegmentPaths.push(segOutPath);
  }
}

// 3. Concatenate Full 180.12s Timeline Preview (11 Talking Head + 5 B-Roll Slots + Master VO)
console.log('3. Concatenating Full Timeline Master VO Preview (180.12s)...');
const fullConcatList = path.join(WORK_DIR, 'concat_full_tahap1.txt');
fs.writeFileSync(
  fullConcatList,
  allSegmentPaths.map(p => `file '${p.replace(/'/g, "'\\''")}'`).join('\n'),
  'utf8'
);

const fullPreviewOut = path.join(WORK_DIR, 'preview_Tahap1_FullTimeline_MasterVO_180s.mp4');
execFileSync('ffmpeg', [
  '-y',
  '-f', 'concat', '-safe', '0', '-i', fullConcatList,
  '-i', masterVoPath,
  '-map', '0:v:0',
  '-map', '1:a:0',
  '-c:v', 'copy',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-shortest',
  '-movflags', '+faststart',
  fullPreviewOut
], { stdio: 'inherit' });

// 4. Concatenate Talking Head Cut-to-Cut Only Preview (11 Talking Head shots back-to-back)
console.log('4. Concatenating Talking Head Cut-to-Cut Only Preview (11 Shots)...');
const thInputs = [];
const thFilterParts = [];
talkingHeadSegmentPaths.forEach((p, idx) => {
  thInputs.push('-i', p);
  thFilterParts.push(`[${idx}:v:0][${idx}:a:0]`);
});
const thFilterComplex = `${thFilterParts.join('')}concat=n=${talkingHeadSegmentPaths.length}:v=1:a=1[vout][aout]`;
const thPreviewOut = path.join(WORK_DIR, 'preview_Tahap1_TalkingHead_CutToCut_Only.mp4');
execFileSync('ffmpeg', [
  '-y',
  ...thInputs,
  '-filter_complex', thFilterComplex,
  '-map', '[vout]',
  '-map', '[aout]',
  '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-movflags', '+faststart',
  thPreviewOut
], { stdio: 'inherit' });

// 5. Copy both previews to Artifact Directory for immediate preview
const artifactFull = path.join(ARTIFACT_DIR, 'preview_Tahap1_FullTimeline_MasterVO_180s.mp4');
const artifactTh = path.join(ARTIFACT_DIR, 'preview_Tahap1_TalkingHead_CutToCut_Only.mp4');
fs.copyFileSync(fullPreviewOut, artifactFull);
fs.copyFileSync(thPreviewOut, artifactTh);

// Save manifest JSON for Tahap 2
fs.writeFileSync(
  path.join(WORK_DIR, 'tahap1_timeline_manifest.json'),
  JSON.stringify({ totalDuration: TOTAL_VO_DUR, timeline: TIMELINE }, null, 2),
  'utf8'
);

console.log('DONE! Both Tahap 1 preview videos built and copied to artifacts.');
