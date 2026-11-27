#!/usr/bin/env node
import fs from 'node:fs';
import { spawn } from 'node:child_process';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const slug = process.argv[2] || 'kb1_lu1';
const url = `http://127.0.0.1:4173/p/${slug}/`;
const outShot = `/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a/Proof_Studio_4173_CC_ZoomPeak_${slug.toUpperCase()}.jpg`;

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

const userDataDir = `/tmp/chrome_4173_${process.pid}_${Date.now()}`;
fs.mkdirSync(userDataDir, { recursive: true });
const chrome = spawn(CHROME_PATH, [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--mute-audio', '--window-size=1600,1000',
  `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  let stderr = '';
  chrome.stderr.on('data', (c) => {
    stderr += c.toString();
    const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (m) resolve(m[1]);
  });
  setTimeout(() => reject(new Error('timeout')), 20000);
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
await client.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });

const info = await client.send('Runtime.evaluate', {
  expression: `(async () => {
    for (let i = 0; i < 80; i++) {
      const vw = document.getElementById('view');
      const has09A = Array.from(document.querySelectorAll('#scenes button.row')).some(el => (el.textContent || '').includes('09A'));
      if (vw && !vw.hidden && vw.width > 0 && has09A) break;
      await new Promise(r => setTimeout(r, 250));
    }
    const vw = document.getElementById('view');
    const ccBtn = document.getElementById('ccBtn') || Array.from(document.querySelectorAll('button')).find(b => /^CC$/i.test((b.textContent || '').trim()));
    const safeBtn = document.getElementById('safeBtn') || Array.from(document.querySelectorAll('button')).find(b => /Safe/i.test((b.textContent || '').trim()));
    if (ccBtn && !ccBtn.classList.contains('hot') && ccBtn.getAttribute('aria-pressed') !== 'true') ccBtn.click();
    if (safeBtn && !safeBtn.classList.contains('hot') && safeBtn.getAttribute('aria-pressed') !== 'true') safeBtn.click();

    // Click button.row for 09A in #scenes, play 5.2s into spoken zoom peak so live [CC] pill is actively visible, then pause!
    const sceneBtns = Array.from(document.querySelectorAll('#scenes button.row')).filter(el => (el.textContent || '').includes('09A'));
    if (sceneBtns[0]) {
      sceneBtns[0].scrollIntoView({ block: 'center' });
      await new Promise(r => setTimeout(r, 150));
      sceneBtns[0].click();
    }
    await new Promise(r => setTimeout(r, 600));
    const playBtn = document.getElementById('play');
    if (playBtn) playBtn.click();
    await new Promise(r => setTimeout(r, 5200));
    if (playBtn && playBtn.classList.contains('hot')) playBtn.click();
    await new Promise(r => setTimeout(r, 600));

    return {
      title: document.title,
      viewReady: !!(vw && !vw.hidden),
      viewSize: vw ? [vw.width, vw.height] : null,
      ccEnabled: !!(ccBtn && (ccBtn.classList.contains('hot') || ccBtn.getAttribute('aria-pressed') === 'true')),
      safeGuideVisible: !document.getElementById('safeGuide')?.hidden,
      timeReadout: (document.body.innerText.match(/\\d\\d:\\d\\d\\.\\d\\d\\s*\\/\\s*\\d\\d:\\d\\d\\.\\d\\d/) || ['N/A'])[0],
      sceneCountInSidebar: document.querySelectorAll('#scenes button.row').length
    };
  })()`,
  awaitPromise: true,
  returnByValue: true
});

const shot = await client.send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
fs.writeFileSync(outShot, Buffer.from(shot.data, 'base64'));
// Turn off Safe 10% guide before closing so user's saved UI state is clean!
await client.send('Runtime.evaluate', {
  expression: `(() => {
    const safeBtn = document.getElementById('safeBtn') || Array.from(document.querySelectorAll('button')).find(b => /Safe/i.test((b.textContent || '').trim()));
    if (safeBtn && (safeBtn.classList.contains('hot') || safeBtn.getAttribute('aria-pressed') === 'true')) safeBtn.click();
  })()`
});
await new Promise((r) => setTimeout(r, 200));
console.log(JSON.stringify(info.result.value, null, 2));
client.close();
try { chrome.kill('SIGKILL'); } catch {}
await new Promise((r) => setTimeout(r, 200));
try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch {}
