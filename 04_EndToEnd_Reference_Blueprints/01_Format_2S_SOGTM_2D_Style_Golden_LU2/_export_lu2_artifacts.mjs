import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FPS = 30;

const BLOCKS = JSON.parse(
  fs.readFileSync(path.join(DIR, 'timeline_tc002_kb1_lu2_manifest.json'), 'utf8')
);
const FRAMES_ROOT = path.join(DIR, '_frames_kb1_lu2_1080p');
const BLOCKS_OUT_DIR = path.join(DIR, '_blocks_kb1_lu2_1080p');
const MASTER_AUDIO_WAV = path.join(DIR, 'audio_master_kb1_lu2_14lufs.wav');

const PEAK_BEATS = {
  B01: [10.85, 25.95],
  B02: [23.05, 25.80],
  B03: [10.05, 19.20],
  B04: [5.40, 14.80],
  B05: [4.95, 7.20],
  B06: [5.80, 10.60],
  B07: [6.80, 11.60],
  B08: [8.55, 13.80],
  B09: [22.85, 29.80],
  B10: [3.10, 9.65],
  B11: [6.00, 11.20],
  B12: [9.55, 14.80],
  B13: [6.80, 10.40],
  B14: [7.80, 28.75],
  B15: [17.05, 20.80],
  B16: [5.60, 12.60],
  B17: [1.60, 5.20]
};

const SHORT_TITLES = {
  B01: 'Opening: Pendaki, Arah Video, & 6 Batu Pijakan',
  B02: 'Kasus NusaNet: Briefing, 5 Data, & Close-Up 18%',
  B03: 'Langkah 1: Sumber Daya, Kapabilitas, & 5 Butir',
  B04: 'Langkah 2: 4 Gerbang Uji VRIO & Mahkota Emas',
  B05: 'Uji VRIO (1): 80 Agen Lulus vs Setara Pesaing',
  B06: 'Uji VRIO (2): Hambatan di O & Perbaikan Organisasi',
  B07: 'Langkah 3: Rantai Nilai 2 Lantai (Pelanggan & Pendukung)',
  B08: 'Rantai Nilai NusaNet: Tiket 3 Hari & 1 Kasus Utuh',
  B09: 'Langkah 4: Rangkuman SWOT dalam 1 Ruang Terpadu',
  B10: 'Langkah 5: Komet Sinyal–Tren & Roda Optik 4 Tahap',
  B11: 'Tren NusaNet & Neraca Relevansi Tren Global',
  B12: 'Langkah 6: Matriks Dampak–Kemungkinan (Kuadran Atas)',
  B13: 'Matriks (Kuadran Bawah), Stempel Alasan, & Q1–Q4',
  B14: '5 Pemeriksaan Mutu: Kartu Seragam Bila → Maka',
  B15: 'Template Ringkasan 1 Lembar & Serah Terima Map',
  B16: 'Closing: Jembatan di Atas 6 Batu Pijakan',
  B17: 'Salam Penutup: Teras Fajar & Sampai Jumpa!'
};

function fmtMmSs(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

async function renderSheetViaChrome(cards) {
  const htmlPath = path.join(DIR, '_tmp_master_sheet_lu2.html');
  const cardsHtml = cards.map((c) => `
    <div class="card">
      <div class="thumb-wrap">
        <img src="file://${encodeURI(c.jpg)}" />
        <div class="badge">${c.code} · ${fmtMmSs(c.vStart)}–${fmtMmSs(c.vEnd)}</div>
      </div>
      <div class="title">${c.title}</div>
    </div>
  `).join('\n');

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 2160px;
    background: linear-gradient(160deg, #070E26 0%, #0E1F4D 52%, #0A2E46 100%);
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #F6FAFF;
    padding: 36px 42px 44px;
  }
  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 28px;
    padding-bottom: 18px;
    border-bottom: 2px solid rgba(92,225,230,0.28);
  }
  .hdr h1 { font-size: 30px; font-weight: 600; letter-spacing: 0.035em; color: #FFFFFF; }
  .hdr .sub { font-size: 18px; font-weight: 600; color: #5CE1E6; letter-spacing: 0.04em; }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .card {
    background: #101E46;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(4, 9, 24, 0.45);
  }
  .thumb-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #08112B; }
  .thumb-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(10, 20, 52, 0.88);
    color: #FFD166;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.04em;
    padding: 6px 14px;
    border-radius: 999px;
  }
  .title {
    padding: 12px 16px;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: #EAF7FF;
  }
</style>
</head>
<body>
  <div class="hdr">
    <div>
      <h1>STORYBOARD FULL PREVIEW — MENILAI DAYA SAING DAN TREN FUNGSI</h1>
      <div class="sub">TC-002 · Level 3 · KB 1 · LU 2 · Full Animasi 2D Multi-Angle · Tanpa Burn-In Caption · Lip-Sync Raka Saja</div>
    </div>
    <div class="sub">17 Blok · ${fmtMmSs(BLOCKS[BLOCKS.length - 1].vEnd)} (1920×1080 @ 30fps · −14.0 LUFS · Narator Sadaltager)</div>
  </div>
  <div class="grid">${cardsHtml}</div>
</body>
</html>`;

  fs.writeFileSync(htmlPath, html, 'utf8');
  const userDataDir = path.join(DIR, '.chrome_sheet_lu2');
  fs.rmSync(userDataDir, { recursive: true, force: true });
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--allow-file-access-from-files', '--window-size=2160,2920',
    `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0',
    `file://${encodeURI(htmlPath)}`
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((res, rej) => {
    let err = '';
    chrome.stderr.on('data', (d) => {
      err += d.toString();
      const m = err.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) res(m[1]);
    });
    setTimeout(() => rej(new Error('Sheet Chrome timeout')), 15000);
  });

  const httpBase = wsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let pageTarget = null;
  for (let i = 0; i < 30; i++) {
    const list = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
    pageTarget = list.find((t) => t.type === 'page');
    if (pageTarget) break;
    await new Promise((r) => setTimeout(r, 120));
  }

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const send = (method, params = {}) => new Promise((res) => {
    const cur = ++id;
    const h = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id === cur) { ws.removeEventListener('message', h); res(msg.result); }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: cur, method, params }));
  });

  await send('Page.enable');
  await new Promise((r) => setTimeout(r, 700));
  const layout = await send('Page.getLayoutMetrics');
  const h = Math.ceil(layout.contentSize.height);
  await send('Emulation.setDeviceMetricsOverride', { width: 2160, height: h, deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 250));
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const masterSheetPath = path.join(ART_DIR, 'Storyboard_Master_Sheet_TC002_KB1_LU2.jpg');
  fs.writeFileSync(masterSheetPath, Buffer.from(shot.data, 'base64'));

  ws.close();
  try { chrome.kill('SIGKILL'); } catch {}
  await new Promise((r) => setTimeout(r, 250));
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  try { fs.unlinkSync(htmlPath); } catch {}
  return masterSheetPath;
}

async function main() {
  console.log('Exporting 17 muxed block MP4s + Storyboard v2 Act-1/Act-2 JPEGs to Artifact directory...');
  const cards = [];

  for (const blk of BLOCKS) {
    const numStr = String(blk.idx).padStart(2, '0');
    const codeLower = blk.code.toLowerCase();
    const segMp4 = path.join(BLOCKS_OUT_DIR, `seg_${numStr}_${blk.code}.mp4`);
    const outMp4 = path.join(ART_DIR, `tc002_kb1_lu2_${codeLower}.mp4`);
    const outJpgA = path.join(ART_DIR, `tc002_kb1_lu2_${codeLower}_a.jpg`);
    const outJpgB = path.join(ART_DIR, `tc002_kb1_lu2_${codeLower}.jpg`);
    const blkDir = path.join(FRAMES_ROOT, `blk_${numStr}_${blk.code}`);

    execFileSync(FFMPEG, [
      '-y',
      '-i', segMp4,
      '-ss', blk.vStart.toFixed(3),
      '-t', blk.dur.toFixed(3),
      '-i', MASTER_AUDIO_WAV,
      '-c:v', 'copy',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      outMp4
    ], { stdio: 'ignore' });

    const [tA, tB] = PEAK_BEATS[blk.code] || [Math.min(2.0, blk.dur * 0.35), Math.min(blk.dur - 0.3, blk.dur * 0.8)];
    const fA = Math.max(0, Math.min(blk.frames - 1, Math.round(tA * FPS)));
    const fB = Math.max(0, Math.min(blk.frames - 1, Math.round(tB * FPS)));

    if (fs.existsSync(path.join(blkDir, `f_${String(fA).padStart(5, '0')}.jpg`))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(fA).padStart(5, '0')}.jpg`), outJpgA);
    }
    if (fs.existsSync(path.join(blkDir, `f_${String(fB).padStart(5, '0')}.jpg`))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(fB).padStart(5, '0')}.jpg`), outJpgB);
    }

    if (blk.code === 'B01' && fs.existsSync(path.join(blkDir, 'f_00063.jpg'))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(2.10 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b01_hook.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(10.85 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b01_climb1.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(14.85 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b01_boot.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(16.65 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b01_wipe.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(25.95 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b01_bino.jpg'));
    }
    if (blk.code === 'B02' && fs.existsSync(path.join(blkDir, 'f_00168.jpg'))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(5.60 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b02_ots.jpg'));
    }
    if (blk.code === 'B09' && fs.existsSync(path.join(blkDir, 'f_00327.jpg'))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(10.90 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b09_a.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(20.40 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b09_b.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(22.85 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b09_c.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(24.85 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b09_d.jpg'));
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(29.80 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b09.jpg'));
    }
    if (blk.code === 'B10' && fs.existsSync(path.join(blkDir, 'f_00508.jpg'))) {
      fs.copyFileSync(path.join(blkDir, `f_${String(Math.round(16.95 * FPS)).padStart(5, '0')}.jpg`), path.join(ART_DIR, 'tc002_kb1_lu2_b10_wheel.jpg'));
    }

    cards.push({
      code: blk.code,
      vStart: blk.vStart,
      vEnd: blk.vEnd,
      jpg: blk.code === 'B09' ? path.join(ART_DIR, 'tc002_kb1_lu2_b09_c.jpg') : outJpgB,
      title: SHORT_TITLES[blk.code] || blk.code
    });
  }

  for (const stale of ['tc002_kb1_lu2_b18.mp4', 'tc002_kb1_lu2_b18.jpg', 'tc002_kb1_lu2_b18_a.jpg']) {
    try { fs.unlinkSync(path.join(ART_DIR, stale)); } catch {}
  }

  const sheetPath = await renderSheetViaChrome(cards);
  console.log('Successfully generated Master Sheet:', sheetPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
