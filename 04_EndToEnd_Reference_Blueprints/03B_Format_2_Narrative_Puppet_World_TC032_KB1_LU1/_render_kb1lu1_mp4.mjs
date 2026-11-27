#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';

const TOTAL_DUR = 221.07;
const FPS = 30;
const TOTAL_FRAMES = Math.round(TOTAL_DUR * FPS); // 6632
const WORKERS = 8;

const FRAMES_DIR = `/tmp/kb1lu1_31shot_frames_${process.pid}`;
fs.mkdirSync(FRAMES_DIR, { recursive: true });

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}, timeoutMs = 45000) {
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

async function openWorker(url, idx) {
  const userDataDir = `/tmp/chrome_kb1lu1_w${idx}_${process.pid}`;
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
    '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio',
    '--allow-file-access-from-files', '--window-size=1920,1080',
    `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => {
      try { chrome.kill('SIGKILL'); } catch {}
      reject(new Error(`Worker ${idx} WS timeout`));
    }, 60000);
    chrome.stderr.on('data', (c) => {
      stderr += c.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
  });

  const httpBase = wsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let target = null;
  for (let i = 0; i < 35; i++) {
    const list = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
    target = list.find((t) => t.type === 'page');
    if (target) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  const client = await createCdpClient(target.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 400));
  await client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });

  return {
    client,
    close() {
      client.close();
      try { chrome.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    }
  };
}

async function main() {
  const t0 = Date.now();
  const engineUrl = `file://${encodeURI(path.join(__dirname, 'kb1lu1_engine.html'))}`;
  console.log(`Starting ${WORKERS} parallel Chrome workers for ${TOTAL_FRAMES} frames (${TOTAL_DUR}s @ ${FPS}fps)...`);

  const workers = await Promise.all(
    Array.from({ length: WORKERS }, async (_, i) => {
      await new Promise((r) => setTimeout(r, i * 250));
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          return await openWorker(engineUrl, i);
        } catch (err) {
          if (attempt === 3) throw err;
          await new Promise((r) => setTimeout(r, 600));
        }
      }
    })
  );

  let nextFrame = 0;
  let doneFrames = 0;

  await Promise.all(workers.map(async (w) => {
    while (true) {
      const f = nextFrame++;
      if (f >= TOTAL_FRAMES) break;
      const t = (f / FPS).toFixed(4);
      await w.client.send('Runtime.evaluate', {
        expression: `window.renderAt(${t})`,
        awaitPromise: true
      });
      const shot = await w.client.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 92,
        omitBackground: false
      });
      const framePath = path.join(FRAMES_DIR, `f_${String(f).padStart(5, '0')}.jpg`);
      fs.writeFileSync(framePath, Buffer.from(shot.data, 'base64'));
      doneFrames++;
      if (doneFrames % 500 === 0 || doneFrames === TOTAL_FRAMES) {
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`  Rendered ${doneFrames}/${TOTAL_FRAMES} frames (${elapsed}s)`);
      }
    }
  }));

  workers.forEach((w) => w.close());

  const outMp4 = path.join(__dirname, 'Video_Final_TC032_L3_KB1_LU1_1080p.mp4');
  const outMp4Alias = path.join(__dirname, 'Video_Final_KB1_LU1_1080p.mp4');
  const audioMaster = path.join(__dirname, 'render', 'audio_master_kb1lu1_14lufs.wav');

  // Copy audio master to root aliases for SOGTM Studio (:4173)
  fs.copyFileSync(audioMaster, path.join(__dirname, 'audio_master_kb1_lu1_14lufs.wav'));
  fs.copyFileSync(path.join(__dirname, 'storyboard', 'Storyboard_Master_Sheet_KB1LU1.jpg'), path.join(__dirname, 'Storyboard_Master_Sheet.jpg'));
  fs.copyFileSync(path.join(__dirname, 'storyboard', 'Storyboard_Master_Sheet_KB1LU1.jpg'), path.join(__dirname, 'Storyboard_Master_Sheet_KB1LU1.jpg'));

  console.log('Muxing H.264 1080p MP4 with -14.0 LUFS Master Audio...');
  execFileSync(FFMPEG, [
    '-y',
    '-framerate', String(FPS),
    '-i', path.join(FRAMES_DIR, 'f_%05d.jpg'),
    '-i', audioMaster,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ar', '48000',
    '-movflags', '+faststart',
    '-shortest',
    outMp4
  ], { stdio: 'ignore' });

  fs.copyFileSync(outMp4, outMp4Alias);
  const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
  if (fs.existsSync(ART_DIR)) {
    fs.copyFileSync(outMp4, path.join(ART_DIR, 'Video_Final_TC032_L3_KB1_LU1_1080p.mp4'));
    fs.copyFileSync(outMp4, path.join(ART_DIR, 'Video_Final_KB1_LU1_1080p.mp4'));
    fs.copyFileSync(path.join(__dirname, 'Storyboard_Master_Sheet.jpg'), path.join(ART_DIR, 'Storyboard_Master_Sheet.jpg'));
    fs.copyFileSync(path.join(__dirname, 'Storyboard_Master_Sheet.jpg'), path.join(ART_DIR, 'Storyboard_Master_Sheet_KB1LU1.jpg'));
    console.log(`Synced Video_Final_TC032_L3_KB1_LU1_1080p.mp4 to ${ART_DIR}`);
  }
  try { fs.rmSync(FRAMES_DIR, { recursive: true, force: true }); } catch {}

  console.log(`SUCCESS! Rendered ${outMp4} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
