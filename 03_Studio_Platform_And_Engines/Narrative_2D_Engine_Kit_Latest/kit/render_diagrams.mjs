#!/usr/bin/env node
/* ============================================================================
   TC-032 LEVEL 3 — FLOOR PLAN & LIGHTING DIAGRAM SVG -> 1920x1080 PNG RENDERER
   Updates all 12 SVGs with 5-Role Film Crew & 5-Skill Kicker and renders PNGs.
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DIAG_DIR = path.resolve(__dirname, '../02_cinematography/diagrams');

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}, timeoutMs = 25000) {
          const id = ++msgId;
          return new Promise((res, rej) => {
            const timer = setTimeout(() => { pending.delete(id); rej(new Error(`CDP timeout on ${method}`)); }, timeoutMs);
            pending.set(id, { res: (v) => { clearTimeout(timer); res(v); }, rej: (e) => { clearTimeout(timer); rej(e); } });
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

async function main() {
  const svgFiles = fs.readdirSync(DIAG_DIR).filter((f) => f.endsWith('.svg')).sort();
  for (const f of svgFiles) {
    const p = path.join(DIAG_DIR, f);
    let raw = fs.readFileSync(p, 'utf8');
    // Update kicker & widen title-block rect slightly so 5-Role Film Crew kicker fits cleanly
    raw = raw.replace(
      /<rect x="38" y="30" width="[0-9.]+" height="96"/,
      '<rect x="38" y="30" width="845" height="96"'
    );
    raw = raw.replace(
      /TC-032 L3 · KEBUN HUBUNGAN · DOP CAMERA PLOT[^<]*/g,
      'TC-032 L3 · STUDIO STRATEGI AKUN B2B · CAMERA PLOT'
    );
    raw = raw.replace(
      /TC-032 L3 · KEBUN HUBUNGAN · DOP LIGHTING PLOT[^<]*/g,
      'TC-032 L3 · STUDIO STRATEGI AKUN B2B · LIGHTING PLOT'
    );
    raw = raw.replace(/Kebun Hubungan/gi, 'Hall Strategi B2B');
    raw = raw.replace(/Papan Musim/gi, 'Peta Strategi Akun');
    raw = raw.replace(/Bedeng/gi, 'Pod Peran');
    raw = raw.replace(/Tandon Air/gi, 'Pusat Data Akun');
    raw = raw.replace(/Pagar Kewenangan/gi, 'Batas Kewenangan B2B');
    raw = raw.replace(/Kincir Air/gi, 'Node Sinkronisasi');
    raw = raw.replace(/Musim Tanam/gi, 'Fase Pemetaan B2B');
    raw = raw.replace(/Musim Panas/gi, 'Fase Diagnostik B2B');
    raw = raw.replace(/Musim Panen/gi, 'Fase Kemitraan B2B');
    fs.writeFileSync(p, raw, 'utf8');
  }

  const userDataDir = `/tmp/chrome_tc032_diag_${process.pid}`;
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
    '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio',
    '--allow-file-access-from-files', '--window-size=1920,1080',
    `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error(`Timeout Chrome WS: ${stderr.slice(0, 200)}`)), 30000);
    chrome.stderr.on('data', (c) => {
      stderr += c.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
  });

  const httpBase = wsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let pageTarget = null;
  for (let i = 0; i < 35; i++) {
    const list = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
    pageTarget = list.find((t) => t.type === 'page');
    if (pageTarget) break;
    await new Promise((r) => setTimeout(r, 120));
  }
  const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });

  for (const f of svgFiles) {
    const svgPath = path.join(DIAG_DIR, f);
    const pngPath = path.join(DIAG_DIR, f.replace(/\.svg$/, '.png'));
    await client.send('Page.navigate', { url: `file://${encodeURI(svgPath)}` });
    await new Promise((r) => setTimeout(r, 250));
    const shot = await client.send('Page.captureScreenshot', { format: 'png', omitBackground: false });
    fs.writeFileSync(pngPath, Buffer.from(shot.data, 'base64'));
    console.log(`[OK] Rendered ${path.basename(pngPath)}`);
  }

  client.close();
  try { chrome.kill('SIGKILL'); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}

  try {
    const artCine = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/cine';
    if (fs.existsSync(path.dirname(artCine))) {
      fs.mkdirSync(artCine, { recursive: true });
      for (const f of fs.readdirSync(DIAG_DIR)) {
        if (f.endsWith('.png')) {
          fs.copyFileSync(path.join(DIAG_DIR, f), path.join(artCine, f));
        }
      }
      console.log(`Synced Floor Plan & Lighting PNGs to ${artCine}`);
    }
  } catch (e) {
    console.warn('Diagram artifact sync warning:', e.message);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
