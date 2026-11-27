#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TC_ROOT = path.resolve(__dirname, '..');
const unit = process.argv[2] || 'KB1_LU1';
const slug = unit.toLowerCase();
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const enginePath = path.join(TC_ROOT, unit, 'broll_engine.html');
const manifest = JSON.parse(fs.readFileSync(path.join(TC_ROOT, unit, `timeline_${slug}_manifest.json`), 'utf8'));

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

const userDataDir = `/tmp/chrome_audit_${process.pid}_${Date.now()}`;
fs.mkdirSync(userDataDir, { recursive: true });
const chrome = spawn(CHROME_PATH, [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files',
  '--window-size=1920,1080', `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0',
  `file://${encodeURI(enginePath)}`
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
await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });

const res = await client.send('Runtime.evaluate', {
  expression: `(async () => {
    const svgEl = document.getElementById('scene');
    const stageEl = document.getElementById('stage');
    const sr = stageEl.getBoundingClientRect();
    const sf = 1920 / sr.width;
    const toBox = (el) => {
      const r = el.getBoundingClientRect();
      const x = (r.left - sr.left) * sf, y = (r.top - sr.top) * sf;
      const w = r.width * sf, h = r.height * sf;
      return { x, y, x2: x + w, y2: y + h, w, h };
    };
    const effOp = (node) => {
      let p = node, op = 1;
      while (p && p !== svgEl) {
        if (p.getAttribute && p.getAttribute('display') === 'none') return 0;
        const oa = p.getAttribute && p.getAttribute('opacity');
        if (oa !== null && oa !== '') op *= parseFloat(oa);
        p = p.parentNode;
      }
      return op;
    };

    const scenes = window.TC032_SCENES_SPEC;
    const summary = {};
    for (const sc of scenes) {
      summary[sc.id] = {
        hudHits: new Set(),
        settledTextClips: new Set(),
        settledSideCardClips: new Set(),
        settledHeadClips: new Set(),
        bottomTextLeaks: new Set(),
        qcFlags: new Set()
      };
    }

    const getCamSig = (rootG) => {
      const tfs = [];
      for (const ch of rootG.children) {
        if (ch.getAttribute('data-hud-fixed') === '1') continue;
        tfs.push(ch.getAttribute('transform') || '');
        for (const sub of ch.children) {
          if (effOp(sub) > 0.2) tfs.push(sub.getAttribute('transform') || '');
        }
      }
      return tfs.join('|');
    };

    let steps = 0;
    for (let t = 0; t <= ${manifest.duration}; t += 0.10) {
      steps++;
      const sc = scenes.find((s, idx) => t >= s.start && (t < s.end || idx === scenes.length - 1));
      const lt = t - sc.start;
      const inInterTrans = (sc !== scenes[0] && lt < (sc.transDur ?? 0.58));

      // Probe t - 0.05 and t + 0.05 to see if camera is settled (holding) vs actively panning
      const rootG = document.getElementById('stage_' + sc.id);
      window.renderAt(Math.max(sc.start, t - 0.05));
      const sigPrev = getCamSig(rootG);
      window.renderAt(Math.min(sc.end - 0.002, t + 0.05));
      const sigNext = getCamSig(rootG);

      const qc = await window.__qcAuditAt(t);
      const sigNow = getCamSig(rootG);
      const isSettledHold = !inInterTrans && sigPrev === sigNow && sigNext === sigNow;

      if (qc.bottomTextLeaks && qc.bottomTextLeaks.length) {
        qc.bottomTextLeaks.forEach((lk) => summary[sc.id].bottomTextLeaks.add(\`lt=\${lt.toFixed(1)}s: \${lk}\`));
      }
      if (qc.charStrokeCount || qc.darkChinCount || qc.overlapCount || qc.spacingFlags.length || qc.bottomTextLeaks.length || qc.brackets.length || qc.errs.length) {
        summary[sc.id].qcFlags.add(JSON.stringify({
          lt: +lt.toFixed(2),
          stroke: qc.charStrokeCount,
          chin: qc.darkChinCount,
          ov: qc.overlaps,
          sp: qc.spacingFlags,
          bot: qc.bottomTextLeaks,
          errs: qc.errs
        }));
      }
      if (inInterTrans) continue;

      const badges = [];
      rootG.querySelectorAll('[data-step-badge="1"]').forEach((b) => {
        if (effOp(b) > 0.15) badges.push({ el: b, ...toBox(b) });
      });

      // Check HUD badges on ALL non-transition frames (including pans & zooms!)
      rootG.querySelectorAll('[data-self-tf="1"], [data-wall-board="1"], [data-char-head-box="1"], text').forEach((el) => {
        if (effOp(el) <= 0.20) return;
        if (el.closest && (el.closest('[data-persp-sign="1"]') || el.closest('[data-bg-fixed="1"]'))) return;
        const b = toBox(el);
        for (const hb of badges) {
          if (hb.el.contains(el) || el.contains(hb.el)) continue;
          const ox = Math.min(hb.x2 + 4, b.x2) - Math.max(hb.x - 4, b.x);
          const oy = Math.min(hb.y2 + 4, b.y2) - Math.max(hb.y - 4, b.y);
          if (ox > 0 && oy > 0) {
            const label = (el.textContent || el.tagName).trim().slice(0, 36);
            summary[sc.id].hudHits.add(\`lt=\${lt.toFixed(1)}s: \${label} [x:\${Math.round(b.x)}..\${Math.round(b.x2)}, y:\${Math.round(b.y)}..\${Math.round(b.y2)}]\`);
          }
        }
      });

      if (!isSettledHold) continue;

      rootG.querySelectorAll('text').forEach((tx) => {
        if (effOp(tx) <= 0.20) return;
        if (tx.closest && (tx.closest('[data-persp-sign="1"]') || tx.closest('[data-step-badge="1"]'))) return;
        const b = toBox(tx);
        if (b.w < 2 || b.h < 2 || b.x2 <= 0 || b.x >= 1920 || b.y2 <= 0 || b.y >= 1080) return;
        if ((b.x < 10 && b.x2 > 2) || (b.x < 1918 && b.x2 > 1910) || (b.y < 10 && b.y2 > 2)) {
          summary[sc.id].settledTextClips.add(\`lt=\${lt.toFixed(1)}s: \${(tx.textContent || '').trim().slice(0, 28)} [x:\${Math.round(b.x)}..\${Math.round(b.x2)}, y:\${Math.round(b.y)}]\`);
        }
      });

      rootG.querySelectorAll('[data-self-tf="1"]').forEach((cd) => {
        if (effOp(cd) <= 0.20) return;
        const b = toBox(cd);
        if (b.w > 1350 || b.x2 <= 0 || b.x >= 1920 || b.y2 <= 0 || b.y >= 1080) return;
        if ((b.x < 4 && b.x2 > 24) || (b.x < 1896 && b.x2 > 1916)) {
          summary[sc.id].settledSideCardClips.add(\`lt=\${lt.toFixed(1)}s: \${(cd.textContent || '').trim().slice(0, 28)} [x:\${Math.round(b.x)}..\${Math.round(b.x2)}, y:\${Math.round(b.y)}]\`);
        }
      });

      rootG.querySelectorAll('[data-char-head-box="1"]').forEach((hd) => {
        if (effOp(hd) <= 0.20) return;
        const b = toBox(hd);
        if ((b.x < 0 && b.x2 > 14) || (b.x < 1906 && b.x2 > 1920) || (b.y < 0 && b.y2 > 14)) {
          summary[sc.id].settledHeadClips.add(\`lt=\${lt.toFixed(1)}s: HEAD [x:\${Math.round(b.x)}..\${Math.round(b.x2)}, y:\${Math.round(b.y)}]\`);
        }
      });

      rootG.querySelectorAll('[data-is-char="1"]').forEach((ch) => {
        if (effOp(ch) <= 0.25 || !ch.querySelector('[data-char-head-box]')) return;
        const b = toBox(ch);
        if ((b.x < 0 && b.x2 > 2 && b.x2 < 120) || (b.x > 1800 && b.x < 1918 && b.x2 > 1920)) {
          summary[sc.id].settledHeadClips.add(\`lt=\${lt.toFixed(1)}s: DISEMBODIED_LIMB [x:\${Math.round(b.x)}..\${Math.round(b.x2)}, y:\${Math.round(b.y)}..\${Math.round(b.y2)}]\`);
        }
      });
    }

    const out = { steps, totalQcFlags: 0, totalHudHits: 0, totalSettledTextClips: 0, totalSettledSideCardClips: 0, totalSettledHeadClips: 0, bottomTextLeaks: 0, shots: {} };
    for (const [k, v] of Object.entries(summary)) {
      out.totalQcFlags += v.qcFlags.size;
      out.totalHudHits += v.hudHits.size;
      out.totalSettledTextClips += v.settledTextClips.size;
      out.totalSettledSideCardClips += v.settledSideCardClips.size;
      out.totalSettledHeadClips += v.settledHeadClips.size;
      out.bottomTextLeaks += v.bottomTextLeaks.size;
      if (v.qcFlags.size || v.hudHits.size || v.settledTextClips.size || v.settledSideCardClips.size || v.settledHeadClips.size || v.bottomTextLeaks.size) {
        out.shots[k] = {
          hudHits: [...v.hudHits].slice(0, 8),
          settledTextClips: [...v.settledTextClips].slice(0, 8),
          settledSideCardClips: [...v.settledSideCardClips].slice(0, 8),
          settledHeadClips: [...v.settledHeadClips].slice(0, 8),
          bottomTextLeaks: [...v.bottomTextLeaks].slice(0, 8),
          qcFlags: [...v.qcFlags].slice(0, 8)
        };
      }
    }
    return out;
  })()`,
  awaitPromise: true,
  returnByValue: true
});

console.log(JSON.stringify(res.result.value, null, 2));
client.close();
try { chrome.kill('SIGKILL'); } catch {}
await new Promise((r) => setTimeout(r, 250));
try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch {}
