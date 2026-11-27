import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const DIR = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB3_LU3';
const OUT_DIR = path.join(DIR, '_pre_qc_stills');
try { fs.rmSync(OUT_DIR, { recursive: true, force: true }); } catch {}
fs.mkdirSync(OUT_DIR, { recursive: true });

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BLOCKS = JSON.parse(fs.readFileSync(path.join(DIR, 'timeline_tc002_kb3_lu3_manifest.json'), 'utf8'));

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    const exceptions = [];
    ws.addEventListener('open', () => {
      resolve({
        exceptions,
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
      if (data.method === 'Runtime.exceptionThrown') {
        exceptions.push(JSON.stringify(data.params?.exceptionDetails?.exception?.description || data.params));
      }
      if (data.id && pending.has(data.id)) {
        const { res, rej } = pending.get(data.id);
        pending.delete(data.id);
        if (data.error) rej(new Error(JSON.stringify(data.error)));
        else res(data.result);
      }
    });
  });
}

const userDataDir = path.join(DIR, '.chrome_preqc_kb3_lu3');
try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
fs.mkdirSync(userDataDir, { recursive: true });

const url = `file://${encodeURI(path.join(DIR, 'broll_engine.html'))}?clean=1`;
const chrome = spawn(CHROME_PATH, [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--enable-gpu-rasterization', '--ignore-gpu-blocklist',
  '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files',
  '--window-size=1920,1080', `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
], { stdio: ['ignore', 'pipe', 'pipe'] });

const browserWsUrl = await new Promise((resolve, reject) => {
  let stderr = '';
  const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS')), 25000);
  chrome.stderr.on('data', (chunk) => {
    stderr += chunk.toString();
    const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (match) { clearTimeout(timer); resolve(match[1]); }
  });
});

const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
let pageTarget = null;
for (let i = 0; i < 35; i++) {
  const targets = await fetch(`${httpBase}/json/list`).then(r => r.json()).catch(() => []);
  pageTarget = targets.find(t => t.type === 'page');
  if (pageTarget) break;
  await new Promise(r => setTimeout(r, 150));
}

const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
await client.send('Page.enable');
await client.send('Runtime.enable');
await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await new Promise(r => setTimeout(r, 700));
await client.send('Runtime.evaluate', { expression: `document.fonts.ready.then(() => true)`, awaitPromise: true });

const CHECK_FN = `((engineT, slotIdx) => {
  window.OPENER.seekFrame(engineT, slotIdx);
  const errs = window.__errs ? [...window.__errs] : [];

  function isVisible(el, minOp = 0.22) {
    let cur = el;
    let prodOp = 1.0;
    while (cur && cur.tagName && cur.tagName.toLowerCase() !== 'body') {
      const st = window.getComputedStyle(cur);
      if (st.display === 'none' || st.visibility === 'hidden') return false;
      const cOp = parseFloat(st.opacity);
      if (!Number.isNaN(cOp)) prodOp *= cOp;
      const attrOp = cur.getAttribute && cur.getAttribute('opacity');
      if (attrOp !== null && !Number.isNaN(parseFloat(attrOp))) {
        // Note: computedStyle.opacity already reflects attribute opacity in SVG, so avoid double-multiplying if equal
        if (Math.abs(cOp - parseFloat(attrOp)) > 0.05) prodOp = Math.min(prodOp, parseFloat(attrOp));
      }
      if (prodOp < minOp) return false;
      cur = cur.parentElement;
    }
    return prodOp >= minOp;
  }

  // Collect SVG texts + HTML Keynote words/lines
  const svgTexts = Array.from(document.querySelectorAll('svg text'))
    .filter(el => el.textContent && el.textContent.trim() && isVisible(el, 0.24))
    .map(el => {
      const r = el.getBoundingClientRect();
      return {
        kind: 'svgText',
        text: el.textContent.trim().slice(0, 42),
        x: Math.round(r.x), y: Math.round(r.y),
        w: Math.round(r.width), h: Math.round(r.height)
      };
    });

  const htmlLines = Array.from(document.querySelectorAll('.kn-title, .kn-sub, .kn-eyebrow'))
    .filter(el => el.textContent && el.textContent.trim() && isVisible(el, 0.24))
    .map(el => {
      const r = el.getBoundingClientRect();
      return {
        kind: 'knText',
        text: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 50),
        x: Math.round(r.x), y: Math.round(r.y),
        w: Math.round(r.width), h: Math.round(r.height)
      };
    });

  const texts = [...svgTexts, ...htmlLines]
    .filter(b => b.w > 2 && b.h > 2 && b.x + b.w > 0 && b.x < 1920 && b.y + b.h > 0 && b.y < 1080);

  const overlaps = [];
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix > 6 && iy > 5) {
        overlaps.push(a.text + ' [' + a.x + ',' + a.y + ',' + a.w + 'x' + a.h + '] <-> ' + b.text + ' [' + b.x + ',' + b.y + ',' + b.w + 'x' + b.h + ']');
      }
    }
  }

  // Check character heads vs external texts
  const charHeads = Array.from(document.querySelectorAll('g[data-char-head-box="1"]'))
    .filter(el => isVisible(el, 0.30))
    .map(el => {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    })
    .filter(h => h.w > 10 && h.w < 260 && h.h > 8 && h.h < 260 && h.x + h.w > 0 && h.x < 1920);

  const headTextOverlaps = [];
  for (const h of charHeads) {
    for (const t of texts) {
      if (t.w < 18 && /^[0-9✓✗!]+$/.test(t.text)) continue;
      const ix = Math.min(h.x + h.w, t.x + t.w) - Math.max(h.x, t.x);
      const iy = Math.min(h.y + h.h, t.y + t.h) - Math.max(h.y, t.y);
      if (ix > 8 && iy > 6) {
        headTextOverlaps.push('CharHead[' + h.x + ',' + h.y + ',' + h.w + 'x' + h.h + '] <-> "' + t.text + '"[' + t.x + ',' + t.y + ']');
      }
    }
  }

  const lowTexts = texts.filter(t => (t.y + t.h) > 888);
  const clippedTexts = texts.filter(t => t.x < 16 || (t.x + t.w) > 1904 || t.y < 12);
  return { errs, textCount: texts.length, overlaps, headTextOverlaps, lowTexts, clippedTexts };
})`;

const results = [];

// 1. Capture Sub-Scene Stills + Extra Early/Mid Beats for B01 Architect Story
for (const blk of BLOCKS) {
  const slotIdx = blk.slotIdx;
  const stride = blk.slotStride || 45.0;
  const subs = blk.sub_scenes || [];
  for (const sub of subs) {
    const dur = sub.tEnd - sub.tStart;
    const lt = sub.tStart + Math.min(dur * 0.80, Math.max(dur - 0.35, dur * 0.55));
    const engineT = +(slotIdx * stride + lt).toFixed(3);

    const evalRes = await client.send('Runtime.evaluate', {
      expression: `${CHECK_FN}(${engineT}, ${slotIdx})`,
      returnByValue: true,
      awaitPromise: true
    });
    const diag = evalRes.result.value;
    const shot = await client.send('Page.captureScreenshot', { format: 'jpeg', quality: 90, omitBackground: false });
    const fname = `${String(blk.idx).padStart(2, '0')}_${blk.code}_${sub.id}_${lt.toFixed(2)}s.jpg`;
    fs.writeFileSync(path.join(OUT_DIR, fname), Buffer.from(shot.data, 'base64'));
    results.push({ blk: blk.code, sub: sub.id, lt: +lt.toFixed(2), engineT, ...diag, fname });
  }
  if (blk.code === 'B12') {
    for (const extraLt of [9.20, 11.65, 14.80]) {
      const engineT = +(slotIdx * stride + extraLt).toFixed(3);
      await client.send('Runtime.evaluate', {
        expression: `${CHECK_FN}(${engineT}, ${slotIdx})`,
        returnByValue: true,
        awaitPromise: true
      });
      const shot = await client.send('Page.captureScreenshot', { format: 'jpeg', quality: 90, omitBackground: false });
      const fname = `12_B12_extra_${extraLt.toFixed(2)}s.jpg`;
      fs.writeFileSync(path.join(OUT_DIR, fname), Buffer.from(shot.data, 'base64'));
    }
  }
}

// 2. Dense Multi-Timestamp Sweep Every 0.5s Across All 12 Blocks (~490 Checks!)
let sweepIssues = 0;
const sweepLog = [];
for (const blk of BLOCKS) {
  const slotIdx = blk.slotIdx;
  const stride = blk.slotStride || 45.0;
  const dur = blk.durSec || (blk.frames / 30);
  const countsOverTime = [];
  for (let lt = 0.25; lt < dur - 0.15; lt += 0.50) {
    const engineT = +(slotIdx * stride + lt).toFixed(3);
    const evalRes = await client.send('Runtime.evaluate', {
      expression: `${CHECK_FN}(${engineT}, ${slotIdx})`,
      returnByValue: true,
      awaitPromise: true
    });
    if (evalRes.exceptionDetails) {
      console.error(`EXCEPTION at ${blk.code} lt=${lt.toFixed(2)}s:`, JSON.stringify(evalRes.exceptionDetails, null, 2));
      break;
    }
    const d = evalRes.result.value;
    countsOverTime.push(d.textCount);
    if (d.errs.length || d.overlaps.length || d.headTextOverlaps.length || d.lowTexts.length || d.clippedTexts.length) {
      sweepIssues++;
      sweepLog.push({
        blk: blk.code, lt: +lt.toFixed(2),
        errs: d.errs, overlaps: d.overlaps,
        headTextOverlaps: d.headTextOverlaps,
        lowTexts: d.lowTexts, clippedTexts: d.clippedTexts
      });
    }
  }
  const minC = Math.min(...countsOverTime);
  const maxC = Math.max(...countsOverTime);
  console.log(`[1-by-1 Progression] ${blk.code}: visible text/label count progresses ${minC} -> ${maxC} across ${countsOverTime.length} half-second samples`);
}

console.log('Runtime exceptions:', client.exceptions.length);
if (client.exceptions.length) console.log(client.exceptions.slice(0, 10));

if (sweepLog.length) {
  console.log(`DENSE SWEEP ISSUES (${sweepLog.length}):`);
  for (const item of sweepLog.slice(0, 25)) {
    console.log(`  [${item.blk} @ ${item.lt}s]`, JSON.stringify(item));
  }
} else {
  console.log('DENSE SWEEP: 0 overlaps, 0 head-text collisions, 0 caption-zone intrusions, 0 edge clips across ALL ~490 timestamps!');
}

fs.writeFileSync(path.join(OUT_DIR, '_qc_report.json'), JSON.stringify({ exceptions: client.exceptions, results, sweepLog }, null, 2));

client.close();
try { chrome.kill('SIGKILL'); } catch {}
try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
