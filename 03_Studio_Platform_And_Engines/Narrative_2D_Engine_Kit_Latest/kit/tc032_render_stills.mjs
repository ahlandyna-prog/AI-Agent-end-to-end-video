#!/usr/bin/env node
/* ============================================================================
   TC-032 LEVEL 3 — HEADLESS CHROME CDP STILLS RENDERER (1920x1080 PNG)
   Reuses the native Chrome CDP pattern from TC002_L3_KB1_LU3 (zero npm deps).
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT_DIR = path.resolve(__dirname, '../02_cinematography/lookbook');
fs.mkdirSync(OUT_DIR, { recursive: true });

const PLATES = [
  'LB00_size_comparison_chart',
  'LB01_cast_lineup',
  'LB02_cast_turnaround_raka',
  'LB03_setA_kantor_KB1_pagi',
  'LB04_setA_kantor_KB2_siang',
  'LB05_setA_kantor_KB3_goldenhour',
  'LB06_setB_mitra_cutaway',
  'LB07_setC_kebun_KB1',
  'LB08_setC_kebun_KB2',
  'LB09_setC_kebun_KB3',
  'LB10_hud_motifs',
  'LB11_palette_colorscript'
];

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
            const timer = setTimeout(() => {
              pending.delete(id);
              rej(new Error(`CDP timeout on ${method}`));
            }, timeoutMs);
            pending.set(id, {
              res: (v) => { clearTimeout(timer); res(v); },
              rej: (e) => { clearTimeout(timer); rej(e); }
            });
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

async function launchChrome(url) {
  const userDataDir = `/tmp/chrome_tc032_lb_${process.pid}`;
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu-sandbox',
    '--hide-scrollbars',
    '--mute-audio',
    '--allow-file-access-from-files',
    '--window-size=1920,1080',
    `--user-data-dir=${userDataDir}`,
    '--remote-debugging-port=0',
    url
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const browserWsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error(`Timeout waiting for Chrome WS: ${stderr.slice(0, 200)}`)), 30000);
    chrome.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    chrome.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}): ${stderr.slice(0, 200)}`));
    });
  });

  return { chrome, browserWsUrl, userDataDir };
}

export async function renderLookbook(targetPlates = PLATES) {
  const htmlPath = path.join(__dirname, 'lookbook_runner.html');
  const url = `file://${encodeURI(htmlPath)}`;
  const { chrome, browserWsUrl, userDataDir } = await launchChrome(url);

  const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let pageTarget = null;
  for (let i = 0; i < 35; i++) {
    const list = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
    pageTarget = list.find((t) => t.type === 'page');
    if (pageTarget) break;
    await new Promise((r) => setTimeout(r, 120));
  }
  const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise((r) => setTimeout(r, 450));

  const results = [];
  for (const plateId of targetPlates) {
    const ev = await client.send('Runtime.evaluate', {
      expression: `window.renderPlate(${JSON.stringify(plateId)})`,
      awaitPromise: true,
      returnByValue: true
    });
    if (ev.exceptionDetails) {
      throw new Error(`Render error on ${plateId}: ${JSON.stringify(ev.exceptionDetails)}`);
    }
    const diag = ev.result?.value || {};
    await new Promise((r) => setTimeout(r, 80));
    const shot = await client.send('Page.captureScreenshot', {
      format: 'png',
      omitBackground: false
    });
    const outPath = path.join(OUT_DIR, `${plateId}.png`);
    fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
    if (plateId === 'LB00_size_comparison_chart') {
      const shotJpg = await client.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 94,
        omitBackground: false
      });
      const jpgBuf = Buffer.from(shotJpg.data, 'base64');
      fs.writeFileSync(path.join(OUT_DIR, 'Size_Comparison_Chart_TC032_KB1LU1.jpg'), jpgBuf);
      const sbDir = path.resolve(__dirname, '../KB1_LU1/storyboard');
      fs.mkdirSync(sbDir, { recursive: true });
      fs.writeFileSync(path.join(sbDir, 'Size_Comparison_Chart_TC032_KB1LU1.jpg'), jpgBuf);
    }
    results.push({ outPath, diag });
    console.log(
      `[OK] ${plateId}.png | charStrokes=${diag.charStrokeCount} overlaps=${diag.overlapCount} brackets=${diag.bracketCount} errs=${(diag.errs || []).length}`,
      diag.overlapCount ? diag.overlaps : '',
      diag.charStrokeCount ? diag.charStrokes : ''
    );
  }

  client.close();
  try { chrome.kill('SIGKILL'); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}

  try {
    const artDir = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
    if (fs.existsSync(artDir)) {
      const artSb = path.join(artDir, 'sb');
      fs.mkdirSync(artSb, { recursive: true });
      for (const f of fs.readdirSync(OUT_DIR)) {
        if (f.endsWith('.png') || f.endsWith('.jpg')) {
          fs.copyFileSync(path.join(OUT_DIR, f), path.join(artDir, f));
          if (f.endsWith('.jpg')) {
            fs.copyFileSync(path.join(OUT_DIR, f), path.join(artSb, f));
          }
        }
      }
      console.log(`Synced Lookbook plates to ${artDir}`);
    }
  } catch (e) {
    console.warn('Lookbook artifact sync warning:', e.message);
  }
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argPlates = process.argv.slice(2);
  renderLookbook(argPlates.length ? argPlates : PLATES).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
