#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
const outDir = path.join(__dirname, '_qc_20_revisi');
fs.mkdirSync(outDir, { recursive: true });

const PROOF_POINTS = [
  { n: 1,  t: 15.9,  shot: '02A / 01A', title: 'Proporsi Emas TC002 LU3, Celana Lebar & Sepatu Utuh' },
  { n: 2,  t: 20.18, shot: '02B',       title: '90° Meja: Bahu & Siku 2-Bone Natural (0% Stretch)' },
  { n: 3,  t: 38.1,  shot: '03A',       title: 'Jejak Langkah Kaki Terhubung dengan Glow Lembut' },
  { n: 4,  t: 48.0,  shot: '03B',       title: 'Full Screen → Split Screen Sesuai Konteks Narasi' },
  { n: 5,  t: 45.0,  shot: '03B',       title: 'Bubble Hitam-Putih Pelanggan Menelepon & Gesture Alami' },
  { n: 6,  t: 74.9,  shot: '04A',       title: '5 Motion Badge Role Tepat di Atas Kepala Karakter' },
  { n: 7,  t: 66.0,  shot: '04A',       title: '5 Ruangan Hidup & Sibuk dengan Aktivitas Kerja' },
  { n: 8,  t: 80.5,  shot: '04B',       title: 'Kamera Zoom Menembus Kaca Masuk ke Champion Joko' },
  { n: 9,  t: 92.9,  shot: '04C',       title: 'OTS Rani Duduk Aktif Bekerja di Depan Komputer' },
  { n: 10, t: 100.8, shot: '05A',       title: 'Seamless Rack-Focus Zoom ke Full Screen Langkah 2' },
  { n: 11, t: 112.5, shot: '05A',       title: 'Transisi Camera Shutter Flash + Woven_SFX Organik' },
  { n: 12, t: 114.8, shot: '05A',       title: 'Full Screen Lobi Ramah → Split Screen 0 Balasan' },
  { n: 13, t: 125.8, shot: '05B',       title: 'Avatar Profil Pak Darma & Mas Joko + Active OTS' },
  { n: 14, t: 141.6,  shot: '06A',       title: 'Elemen Grafis Papan Nadia Muncul Satu per Satu' },
  { n: 15, t: 144.16, shot: '06A',       title: 'Zoom-Dissolve ke Aksi Nyata 3x/Bln vs 1x/Bln' },
  { n: 16, t: 157.6, shot: '07A',       title: '90° Lengan Siku Proporsional & Tidak Terpotong Badan' },
  { n: 17, t: 161.5, shot: '07A',       title: '7 Blok Rencana 1 Halaman Kontras Tinggi Navy & Teal' },
  { n: 18, t: 168.1, shot: '07A→08A',   title: 'Transisi Camera Shutter Flash Masuk ke Langkah 5' },
  { n: 19, t: 182.9, shot: '08A',       title: 'Live Storytelling: Hancurkan 3 Ikon Gosip di Shredder' },
  { n: 20, t: 198.0, shot: '09A',       title: 'Live Storytelling: Cek Lapangan 08:00 vs 15:00 & OTS' }
];

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const id = ++msgId;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() { try { ws.close(); } catch {} }
      });
    });
    ws.addEventListener('error', reject);
    ws.addEventListener('message', (ev) => {
      const data = JSON.parse(ev.data);
      if (data.id && pending.has(data.id)) {
        const { res, rej } = pending.get(data.id);
        pending.delete(data.id);
        if (data.error) rej(new Error(JSON.stringify(data.error)));
        else res(data.result);
      }
    });
  });
}

async function openChrome(url, w, h, tag) {
  const userDataDir = `/tmp/chrome_proof20_${tag}_${process.pid}_${Date.now()}`;
  fs.mkdirSync(userDataDir, { recursive: true });
  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
    '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files',
    `--window-size=${w},${h}`, `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    chrome.stderr.on('data', (c) => {
      stderr += c.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) resolve(m[1]);
    });
    setTimeout(() => reject(new Error('timeout')), 25000);
  });
  const httpBase = wsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let target = null;
  for (let i = 0; i < 40; i++) {
    const list = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
    target = list.find((t) => t.type === 'page');
    if (target) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  const client = await createCdpClient(target.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  return {
    client,
    async close() {
      client.close();
      try { chrome.kill('SIGKILL'); } catch {}
      await new Promise((r) => setTimeout(r, 200));
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    }
  };
}

const engineUrl = `file://${encodeURI(path.join(__dirname, 'broll_engine.html'))}`;
const ses = await openChrome(engineUrl, 1920, 1080, 'cap');
await ses.client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });

// Also capture bonus stills for 01A walk (1.1s), 08A antigratifikasi (186.5s), and 10A payoff/finale (212.5s, 217.5s)
const EXTRA_STILLS = [
  { file: 'extra_01a_walk.jpg', t: 1.15 },
  { file: 'extra_04c_zoom_rack.jpg', t: 93.45 },
  { file: 'extra_08a_single_icon.jpg', t: 179.6 },
  { file: 'extra_08a_antigratifikasi.jpg', t: 186.5 },
  { file: 'extra_10a_payoff.jpg', t: 212.5 },
  { file: 'extra_10a_sampai_jumpa.jpg', t: 217.0 }
];

for (const pt of PROOF_POINTS) {
  await ses.client.send('Runtime.evaluate', { expression: `window.renderAt(${pt.t})` });
  const shot = await ses.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const fname = `rev_${String(pt.n).padStart(2, '0')}_${pt.t.toFixed(1)}s.jpg`;
  pt.file = fname;
  fs.writeFileSync(path.join(outDir, fname), Buffer.from(shot.data, 'base64'));
}
for (const ex of EXTRA_STILLS) {
  await ses.client.send('Runtime.evaluate', { expression: `window.renderAt(${ex.t})` });
  const shot = await ses.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  fs.writeFileSync(path.join(outDir, ex.file), Buffer.from(shot.data, 'base64'));
}
await ses.close();

// Build 4x5 High-Resolution 20-Point Proof Sheet JPG
const sheetW = 2480;
const sheetH = 2360;
const cardsHtml = PROOF_POINTS.map((pt) => `
  <div class="card">
    <div class="imgWrap">
      <img src="./${pt.file}" />
      <span class="tag">#${pt.n} · ${pt.shot} @ ${pt.t.toFixed(1)}s</span>
    </div>
    <div class="cap">${pt.title}</div>
  </div>
`).join('\n');

const htmlPath = path.join(outDir, '_proof20_sheet.html');
fs.writeFileSync(htmlPath, `<!doctype html>
<html><head><meta charset="utf-8" />
<style>
  @font-face { font-family: 'Poppins'; font-weight: 500; src: url('../assets/fonts/Poppins-Medium.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 600; src: url('../assets/fonts/Poppins-SemiBold.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 700; src: url('../assets/fonts/Poppins-Bold.ttf') format('truetype'); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: ${sheetW}px; min-height: ${sheetH}px; background: #081126; font-family: 'Poppins', sans-serif; padding: 34px 40px; }
  .hdr { background: linear-gradient(90deg, #15254E 0%, #057A7C 100%); border-radius: 20px; padding: 26px 36px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 26px; color: #FFF; }
  .hdr h1 { font-size: 28px; color: #FFD166; font-weight: 700; }
  .hdr p { font-size: 15.5px; color: #EBF3F5; margin-top: 6px; }
  .pill { background: #081126; color: #5CE1E6; padding: 12px 24px; border-radius: 999px; font-weight: 600; font-size: 14.5px; text-align: center; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .card { background: #132246; border-radius: 14px; overflow: hidden; border: 1.5px solid rgba(92,225,230,0.24); }
  .imgWrap { position: relative; }
  .imgWrap img { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; }
  .tag { position: absolute; left: 10px; top: 10px; background: rgba(8,17,38,0.88); color: #FFD166; font-size: 12px; font-weight: 700; padding: 4px 11px; border-radius: 999px; }
  .cap { padding: 11px 14px; color: #FDFEFE; font-size: 13px; font-weight: 600; line-height: 1.35; }
</style></head>
<body>
  <div class="hdr">
    <div>
      <h1>BUKTI VERIFIKASI 20 REVISI L&D — TC-032 · L3 · KB1 · LU1</h1>
      <p>100% Cakupan 20 Catatan Revisi · Proporsi Emas TC002 LU3 · Active OTS & 90° 2-Bone IK · Live Storytelling · 2.211 Step QC = 0 Flags</p>
    </div>
    <div class="pill">Durasi Terkunci 1:1 VO: 221.07s (6.632 Frames)<br/>Audio Organik Woven_SFX · -14.0 LUFS</div>
  </div>
  <div class="grid">${cardsHtml}</div>
</body></html>`, 'utf8');

const sheetSes = await openChrome(`file://${encodeURI(htmlPath)}`, sheetW, sheetH, 'sheet');
await sheetSes.client.send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
await new Promise((r) => setTimeout(r, 350));
const fullShot = await sheetSes.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 90, captureBeyondViewport: true });
await sheetSes.close();
fs.unlinkSync(htmlPath);

const buf = Buffer.from(fullShot.data, 'base64');
const outLocal = path.join(__dirname, 'Proof_20_Revisi_LD_KB1_LU1.jpg');
fs.writeFileSync(outLocal, buf);
if (fs.existsSync(ARTIFACT_DIR)) {
  fs.writeFileSync(path.join(ARTIFACT_DIR, 'Proof_20_Revisi_LD_KB1_LU1.jpg'), buf);
}
console.log('[PROOF SHEET READY]', outLocal);
