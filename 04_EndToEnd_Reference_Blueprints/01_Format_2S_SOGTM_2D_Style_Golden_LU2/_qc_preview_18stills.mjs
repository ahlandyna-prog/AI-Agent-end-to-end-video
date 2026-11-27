import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const outDir = path.join(__dirname, '_qc_stills_kurz');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const userDataDir = path.join(__dirname, '.chrome_qc_kurz');
fs.rmSync(userDataDir, { recursive: true, force: true });
fs.mkdirSync(userDataDir, { recursive: true });

const url = `file://${encodeURI(path.join(__dirname, 'broll_engine.html'))}?clean=1`;
const chrome = spawn(CHROME_PATH, [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--hide-scrollbars',
  '--allow-file-access-from-files', '--window-size=1920,1080',
  `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
], { stdio: ['ignore', 'pipe', 'pipe'] });

const browserWsUrl = await new Promise((resolve, reject) => {
  let stderr = '';
  chrome.stderr.on('data', (c) => {
    stderr += c.toString();
    const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (m) resolve(m[1]);
  });
  setTimeout(() => reject(new Error('timeout')), 15000);
});

const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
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
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const d = JSON.parse(ev.data);
  if (d.id && pending.has(d.id)) {
    const fn = pending.get(d.id); pending.delete(d.id);
    fn(d.result);
  }
});
const send = (method, params = {}) => new Promise((res) => {
  const cur = ++id; pending.set(cur, res);
  ws.send(JSON.stringify({ id: cur, method, params }));
});

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await new Promise((r) => setTimeout(r, 700));
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });

const samples = [
  [0, 8.2, 'B01_shot1_mcu'], [0, 19.2, 'B01_shot2_wide'],
  [1, 8.6, 'B02_shot1_mcu'], [1, 23.8, 'B02_shot2_noc'],
  [2, 9.4, 'B03_shot1_vault'], [2, 18.6, 'B03_shot2_counter'],
  [3, 5.9, 'B04_shot1_track'], [3, 14.5, 'B04_shot2_crown'],
  [4, 2.5, 'B05_shot1_pass'], [4, 6.4, 'B05_shot2_clone'],
  [5, 5.4, 'B06_shot1_jam_mcu'], [5, 10.8, 'B06_shot2_fixed'],
  [6, 6.6, 'B07_shot1_cust'], [6, 11.2, 'B07_shot2_link'],
  [7, 2.8, 'B08_shot1_cs'], [7, 7.8, 'B08_shot2_ops_coffee'], [7, 13.5, 'B08_shot3_trace'],
  [8, 9.3, 'B09_shot1_mcu'], [8, 16.5, 'B09_shot2_sw'],
  [9, 5.2, 'B10_shot1_ot'], [9, 9.6, 'B10_shot2_empathy_mcu'],
  [10, 4.8, 'B11_shot1_scope_mcu'], [10, 16.2, 'B11_shot2_4lenses'],
  [11, 6.2, 'B12_shot1_fusion'], [11, 10.5, 'B12_shot2_scale'],
  [12, 8.6, 'B13_shot1_q1_mcu'], [12, 14.1, 'B13_shot2_q2_mcu'],
  [13, 3.2, 'B14_shot1_q4'], [13, 9.2, 'B14_shot2_wide'],
  [14, 7.0, 'B15_case1'], [14, 27.6, 'B15_case5'],
  [15, 14.8, 'B16_shot1_board'], [15, 19.6, 'B16_shot2_handover_mcu'],
  [16, 4.8, 'B17_shot1_cliff'], [16, 11.6, 'B17_shot2_bridge_walk'],
  [17, 2.4, 'B18_outro']
];

for (const [slot, lt, tag] of samples) {
  const engineT = (slot * 15.0 + lt).toFixed(3);
  await send('Runtime.evaluate', { expression: `window.OPENER.seekFrame(${engineT}, ${slot})`, awaitPromise: true });
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
  fs.writeFileSync(path.join(outDir, `${tag}.jpg`), Buffer.from(shot.data, 'base64'));
}

const errsRes = await send('Runtime.evaluate', { expression: 'JSON.stringify(window.__errs || [])', returnByValue: true });
console.log('window.__errs =', errsRes?.result?.value);

ws.close();
chrome.kill('SIGKILL');
fs.rmSync(userDataDir, { recursive: true, force: true });
console.log(`Captured ${samples.length} QC stills in ${outDir}`);
