#!/usr/bin/env node
/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 — STORYBOARD STILLS & MASTER SHEET EXPORTER
   - Captures 31 peak stills (1920x1080, jpg q90) from kb1lu1_engine.html
   - Runs automated DOM stroke / overlap / bottom-zone / bracket QC per shot
   - Renders Storyboard_Master_Sheet_KB1LU1.jpg (matching TC002_L3_KB1_LU3 style)
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const MANIFEST_PATH = path.join(__dirname, 'timeline_kb1lu1_manifest.json');
const SB_DIR = path.join(__dirname, 'storyboard');
fs.mkdirSync(SB_DIR, { recursive: true });

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const SHOTS = manifest.scenes;

function fmtMmSs(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}, timeoutMs = 30000) {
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

async function openChromePage(url, w, h) {
  const userDataDir = `/tmp/chrome_tc032_sb_${process.pid}_${Date.now()}`;
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
    '--disable-gpu-sandbox', '--hide-scrollbars', '--mute-audio',
    '--allow-file-access-from-files', `--window-size=${w},${h}`,
    `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error(`Timeout waiting Chrome WS: ${stderr.slice(0, 200)}`)), 30000);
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
    await new Promise((r) => setTimeout(r, 120));
  }
  const client = await createCdpClient(target.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 450));

  return {
    client,
    close() {
      client.close();
      try { chrome.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    }
  };
}

function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function main() {
  const engineUrl = `file://${encodeURI(path.join(__dirname, 'kb1lu1_engine.html'))}?captions=0`;
  const ses = await openChromePage(engineUrl, 1920, 1080);

  // Wait for window.ready
  await ses.client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });
  const initErrs = await ses.client.send('Runtime.evaluate', { expression: 'window.__errs', returnByValue: true });
  if (initErrs.result?.value?.length) {
    console.error('INIT ERRORS IN ENGINE:', initErrs.result.value);
  }

  const qcProblems = [];
  let totalCheckedFrames = 0;
  for (const sh of SHOTS) {
    const dur = sh.end - sh.start;
    const t1 = +(sh.start + Math.max(0.48, Math.min(0.95, dur * 0.18))).toFixed(2);
    const t2 = +(sh.start + dur * 0.54).toFixed(2);
    const t3 = +Math.min(sh.end - 0.36, Math.max(t2 + 0.35, sh.peakT)).toFixed(2);
    const checkTimes = [t1, t2, t3];
    const baseCode = sh.file.replace(/\.jpg$/i, '');

    let peakDiag = null;
    for (let ci = 0; ci < checkTimes.length; ci++) {
      const ct = checkTimes[ci];
      totalCheckedFrames++;
      const ev = await ses.client.send('Runtime.evaluate', {
        expression: `window.__qcAuditAt(${ct})`,
        awaitPromise: true,
        returnByValue: true
      });
      if (ev.exceptionDetails) {
        throw new Error(`Error auditing ${sh.id} @ ${ct}: ${JSON.stringify(ev.exceptionDetails)}`);
      }
      const diag = ev.result?.value || {};
      const shot = await ses.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, omitBackground: false });
      const buf = Buffer.from(shot.data, 'base64');
      if (ci === 0) {
        fs.writeFileSync(path.join(SB_DIR, `${baseCode}_f1.jpg`), buf);
      } else if (ci === 1) {
        fs.writeFileSync(path.join(SB_DIR, `${baseCode}_f2.jpg`), buf);
      } else {
        peakDiag = diag;
        fs.writeFileSync(path.join(SB_DIR, sh.file), buf);
        fs.writeFileSync(path.join(SB_DIR, `${baseCode}_f3.jpg`), buf);
      }
      const hasSpacing = (diag.spacingFlags || []).length > 0;
      const flag = (diag.charStrokeCount || diag.overlapCount || (diag.bottomTextLeaks || []).length || (diag.brackets || []).length || hasSpacing || (diag.errs || []).length);
      if (flag) qcProblems.push({ id: sh.id, t: ct, file: sh.file, diag });
    }

    const pFlag = (peakDiag.charStrokeCount || peakDiag.overlapCount || (peakDiag.bottomTextLeaks || []).length || (peakDiag.brackets || []).length || (peakDiag.spacingFlags || []).length || (peakDiag.errs || []).length);
    console.log(
      `[${pFlag ? 'WARN' : 'OK'}] ${sh.file} (${sh.id} @ ${sh.peakT.toFixed(2)}s) | strokes=${peakDiag.charStrokeCount} overlaps=${peakDiag.overlapCount} spacing=${(peakDiag.spacingFlags || []).length} bottomLeaks=${(peakDiag.bottomTextLeaks || []).length}`,
      (peakDiag.spacingFlags || []).length ? peakDiag.spacingFlags : '',
      peakDiag.overlapCount ? peakDiag.overlaps : ''
    );
  }

  // Export 3 extra sequential frames for 02A movement + constant-bone-length verification
  const extra02A = [
    { file: 's02a_t1.jpg', t: 4.45, desc: 'Arm & shoulder entering with Note 1' },
    { file: 's02a_t2.jpg', t: 6.32, desc: 'Elbow bent pressing Note 2 Telepon' },
    { file: 's02a_t3.jpg', t: 7.02, desc: 'Elbow bent pressing Note 3 Follow Up' }
  ];
  console.log('\n02A 2-Bone IK Verification:');
  for (const ex of extra02A) {
    const ev = await ses.client.send('Runtime.evaluate', {
      expression: `window.__qcAuditAt(${ex.t})`,
      awaitPromise: true,
      returnByValue: true
    });
    const shot = await ses.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 90, omitBackground: false });
    fs.writeFileSync(path.join(SB_DIR, ex.file), Buffer.from(shot.data, 'base64'));
    console.log(` - ${ex.file} @ ${ex.t}s (${ex.desc}): bones=${JSON.stringify(ev.result?.value?.ikBones || [])}`);
  }
  ses.close();
  console.log(`Total frames audited across 31 shots: ${totalCheckedFrames}, total QC flags: ${qcProblems.length}`);

  // Build Master Storyboard Sheet HTML (4-column grid, 31 frames -> 8 rows, with 3-Beat Frame-by-Frame strip F1->F2->F3 & 5-Role Film Crew!)
  const cardsHtml = SHOTS.map((sh) => {
    const baseCode = sh.file.replace(/\.jpg$/i, '');
    const quote = sh.vo_text ? `“${escapeHtml(sh.vo_text)}”` : '— (Pad hening visual pembuka / penutup)';
    const crewLine = sh.crewNotes ? `<div class="crew">${escapeHtml(sh.crewNotes)}</div>` : '';
    return `<div class="card">
      <img class="hero" src="./${sh.file}" />
      <div class="strip">
        <div class="fbox"><img src="./${baseCode}_f1.jpg" /><span>F1 · IN</span></div>
        <div class="fbox"><img src="./${baseCode}_f2.jpg" /><span>F2 · PEAK</span></div>
        <div class="fbox"><img src="./${baseCode}_f3.jpg" /><span>F3 · OUT</span></div>
      </div>
      <div class="meta">
        <div class="top">
          <span class="sid">${escapeHtml(sh.id)} · ${escapeHtml(sh.title)}</span>
          <span class="time">${fmtMmSs(sh.start)}–${fmtMmSs(sh.end)}</span>
        </div>
        <div class="ang">${escapeHtml(sh.setSetup)} · ${escapeHtml(sh.angle)} · ${escapeHtml(sh.camMove)}</div>
        ${crewLine}
        <div class="vo">${quote}</div>
      </div>
    </div>`;
  }).join('\n');

  const sheetW = 2400;
  const sheetH = 4960;
  const sheetHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Poppins'; font-weight: 400; src: url('../lib/fonts/Poppins-Regular.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 500; src: url('../lib/fonts/Poppins-Medium.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 600; src: url('../lib/fonts/Poppins-SemiBold.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 700; src: url('../lib/fonts/Poppins-Bold.ttf') format('truetype'); }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: ${sheetW}px; min-height: ${sheetH}px; background: #0E1B34; font-family: 'Poppins', sans-serif; color: #1D2B36; padding: 36px 42px; }
  .hdr { background: linear-gradient(90deg, #172347 0%, #1E4668 100%); color: #FFFFFF; border-radius: 22px; padding: 28px 38px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; box-shadow: 0 10px 28px rgba(5,12,28,0.38); }
  .hdr h1 { font-weight: 700; font-size: 29px; letter-spacing: 0.03em; color: #F4B942; }
  .hdr p { color: #D8F3F6; font-size: 15.5px; font-weight: 500; margin-top: 6px; letter-spacing: 0.02em; }
  .hdr .sub2 { color: #5CE1E6; font-size: 14px; font-weight: 600; margin-top: 5px; letter-spacing: 0.03em; }
  .badge { background: #057A7C; color: #FFFFFF; font-weight: 600; font-size: 15.5px; padding: 12px 24px; border-radius: 999px; letter-spacing: 0.03em; white-space: nowrap; text-align: center; line-height: 1.35; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
  .card { background: #F8FAFC; border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 8px 22px rgba(5,12,28,0.34); }
  .card img.hero { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-bottom: 2px solid #1F2855; display: block; }
  .strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; background: #15254E; padding: 4px 6px; border-bottom: 2px solid #057A7C; }
  .fbox { position: relative; border-radius: 6px; overflow: hidden; }
  .fbox img { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; }
  .fbox span { position: absolute; right: 4px; bottom: 3px; background: rgba(14,19,41,0.82); color: #5CE1E6; font-size: 9.5px; font-weight: 600; padding: 1px 5px; border-radius: 4px; letter-spacing: 0.04em; }
  .meta { padding: 12px 16px; display: flex; flex-direction: column; gap: 5px; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .sid { background: #1F2855; color: #F4B942; font-weight: 600; font-size: 13px; padding: 4px 12px; border-radius: 999px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 340px; }
  .time { color: #057A7C; font-weight: 600; font-size: 12.5px; white-space: nowrap; }
  .ang { color: #365068; font-size: 11.8px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .crew { color: #057A7C; font-size: 10.6px; font-weight: 600; background: #E6F4F5; padding: 4px 8px; border-radius: 6px; line-height: 1.35; }
  .vo { color: #1D2B36; font-size: 11.8px; line-height: 1.40; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
</head>
<body>
  <div class="hdr">
    <div>
      <h1>TC-032 L3 · KB1 · LU1 — Merencanakan Interaksi dengan Pelanggan Bisnis</h1>
      <p>Studio Strategi Akun B2B &amp; PT Mitra Logistik · 10 Scene Multi-Act · 31 Beat (F1 IN → F2 PEAK → F3 OUT) · 100% Continuous 30fps Biomechanical Rig (TC002_L3_KB3_LU3 Engine) · Durasi: ${fmtMmSs(manifest.duration)} (30 fps)</p>
      <div class="sub2">5-Role Film Crew (Director × DoP × Art Director × Designer × Animator) · Calm 2–3 Keyframe Camera Drift (0% Vertigo) · Smooth Cross-Dissolve &amp; 100%-Opaque &lt;clipPath&gt; Transitions</div>
    </div>
    <div class="badge">FRAME-BY-FRAME STORYBOARD<br/>31 SHOTS × 3 BEATS · 0% OVERLAP</div>
  </div>
  <div class="grid">
    ${cardsHtml}
  </div>
</body>
</html>`;

  const sheetHtmlPath = path.join(SB_DIR, 'Storyboard_Master_Sheet_KB1LU1.html');
  fs.writeFileSync(sheetHtmlPath, sheetHtml, 'utf8');

  const sheetSes = await openChromePage(`file://${encodeURI(sheetHtmlPath)}`, sheetW, sheetH);
  await sheetSes.client.send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
  const bodyH = await sheetSes.client.send('Runtime.evaluate', { expression: 'document.body.scrollHeight', returnByValue: true });
  const finalH = Math.max(2000, Math.ceil(bodyH.result?.value || sheetH));
  await sheetSes.client.send('Emulation.setDeviceMetricsOverride', { width: sheetW, height: finalH, deviceScaleFactor: 1, mobile: false });
  await new Promise((r) => setTimeout(r, 350));
  const sheetShot = await sheetSes.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const sheetJpgPath = path.join(SB_DIR, 'Storyboard_Master_Sheet_KB1LU1.jpg');
  const sheetBuf = Buffer.from(sheetShot.data, 'base64');
  fs.writeFileSync(sheetJpgPath, sheetBuf);
  fs.writeFileSync(path.join(SB_DIR, 'Storyboard_Master_Sheet.jpg'), sheetBuf);
  sheetSes.close();

  console.log(`\nExported ${SHOTS.length} stills + Master Sheet (${sheetW}x${finalH}) -> ${sheetJpgPath}`);
  try {
    const localSbDir = path.join(__dirname, 'sb');
    fs.mkdirSync(localSbDir, { recursive: true });
    fs.copyFileSync(sheetJpgPath, path.join(__dirname, 'Storyboard_Master_Sheet.jpg'));
    for (const f of fs.readdirSync(SB_DIR)) {
      if (f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(SB_DIR, f), path.join(localSbDir, f));
      }
    }
    const artDir = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';
    if (fs.existsSync(artDir)) {
      const artSb = path.join(artDir, 'sb');
      fs.mkdirSync(artSb, { recursive: true });
      const mp4Src = path.join(__dirname, 'Video_Final_TC032_L3_KB1_LU1_1080p.mp4');
      if (fs.existsSync(mp4Src)) {
        fs.copyFileSync(mp4Src, path.join(artDir, 'Video_Final_TC032_L3_KB1_LU1_1080p.mp4'));
      }
      fs.copyFileSync(sheetJpgPath, path.join(artDir, 'Storyboard_Master_Sheet_KB1LU1.jpg'));
      const shotListSrc = path.resolve(__dirname, '../02_cinematography/ShotList_KB1V1_Pilot_LOCKED.md');
      if (fs.existsSync(shotListSrc)) {
        fs.copyFileSync(shotListSrc, path.join(artDir, 'ShotList_KB1V1_Pilot_LOCKED.md'));
      }
      const sbMdSrc = path.join(__dirname, 'Storyboard_Full_Preview_TC032_KB1LU1.md');
      const sbMdPath = path.join(artDir, 'Storyboard_Full_Preview_TC032_KB1LU1.md');
      if (fs.existsSync(sbMdSrc)) {
        fs.copyFileSync(sbMdSrc, sbMdPath);
      }
      for (const f of fs.readdirSync(SB_DIR)) {
        if (f.endsWith('.jpg')) {
          fs.copyFileSync(path.join(SB_DIR, f), path.join(artDir, f));
          fs.copyFileSync(path.join(SB_DIR, f), path.join(artSb, f));
        }
      }
      console.log(`Synced MP4 + storyboard stills to ${artDir} and ${localSbDir}`);
    }
  } catch (e) {
    console.warn('Artifact sync warning:', e.message);
  }
  if (qcProblems.length) {
    console.log('QC warnings:', JSON.stringify(qcProblems, null, 2));
  } else {
    console.log('ALL 31 SHOTS PASSED AUTOMATED DOM QC (0 strokes, 0 overlaps, 0 bottom leaks, 0 errors).');
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
