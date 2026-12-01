#!/usr/bin/env node
/* ============================================================================
   TC-032 LEVEL 3 · UNIFIED NARRATIVE PRODUCTION, QC, AUDIO & RENDER PIPELINE
   Usage:
     node TC032_L3/tools/build_unit_pipeline.mjs <KB1_LU1|KB1_LU2|KB1_LU3|KB2_LU1|KB2_LU2> <compile|qc|audio|render|all>
   ============================================================================ */

import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TC_ROOT = path.resolve(__dirname, '..');
const WORKSPACE = path.resolve(TC_ROOT, '..');
const SFX_ROOT = path.join(WORKSPACE, 'SFX_OneShots_Studio_SOGTM');
const CATALOG_TXT = path.join(SFX_ROOT, 'katalog_sfx.txt');
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/5a8246ef-3add-424d-baa4-799b099a641a';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const FFPROBE = '/opt/homebrew/bin/ffprobe';
const SOGTM_CLI = path.join(WORKSPACE, 'SOGTM_Studio_Development/bin/sogtm-studio.js');
const SR = 48000;
const FPS = 30;

const UNITS = {
  KB1_LU1: {
    unit: 'KB1_LU1',
    slug: 'kb1_lu1',
    compact: 'kb1lu1',
    voCode: 'KB1V1',
    title: 'TC-032 L3 · KB1 · LU1 — Merencanakan Interaksi dengan Pelanggan Bisnis',
    subtitle: 'Character-Driven Narrative Storytelling (Kok Bisa × SOGTM 2D/2.5D) · Akun PT Mitra Logistik'
  },
  KB1_LU2: {
    unit: 'KB1_LU2',
    slug: 'kb1_lu2',
    compact: 'kb1lu2',
    voCode: 'KB1V2',
    title: 'TC-032 L3 · KB1 · LU2 — Menjalankan Komunikasi Pelanggan secara Mandiri dan Tepat',
    subtitle: 'Character-Driven Narrative Storytelling (Kok Bisa × SOGTM 2D/2.5D) · Krisis Migrasi & Siklus 4 Langkah'
  },
  KB1_LU3: {
    unit: 'KB1_LU3',
    slug: 'kb1_lu3',
    compact: 'kb1lu3',
    voCode: 'KB1V3',
    title: 'TC-032 L3 · KB1 · LU3 — Mengoperasikan Program Loyalitas secara Mandiri',
    subtitle: 'Character-Driven Narrative Storytelling (Kok Bisa × SOGTM 2D/2.5D) · Analogi Pintu Air & Disiplin Operasional'
  },
  KB2_LU1: {
    unit: 'KB2_LU1',
    slug: 'kb2_lu1',
    compact: 'kb2lu1',
    voCode: 'KB2V1',
    title: 'TC-032 L3 · KB2 · LU1 — Menyiapkan Data Pelanggan sebelum Alur Otomatis Dijalankan',
    subtitle: 'Character-Driven Narrative Storytelling (Kok Bisa × SOGTM 2D/2.5D) · Kualitas Data, Sampling, Segmen & Izin UU PDP'
  },
  KB2_LU2: {
    unit: 'KB2_LU2',
    slug: 'kb2_lu2',
    compact: 'kb2lu2',
    voCode: 'KB2V2',
    title: 'TC-032 L3 · KB2 · LU2 — Membangun Alur Otomasi yang Aman dan Dapat Dipertanggungjawabkan',
    subtitle: 'Character-Driven Narrative Storytelling (Kok Bisa × SOGTM 2D/2.5D) · Kanvas 5 Komponen, Fallback, Jeda & Uji Bertahap'
  }
};

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function dbToAmp(db) { return Math.pow(10, db / 20); }
function fmtMmSs(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}
function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function extractBetween(str, startMarker, endMarker) {
  const i = str.indexOf(startMarker);
  if (i === -1) throw new Error('Start marker not found: ' + startMarker);
  const j = str.indexOf(endMarker, i);
  if (j === -1) throw new Error('End marker not found: ' + endMarker);
  return str.slice(i, j) + '</g>';
}
function cleanHeadGroup(xml) {
  return xml
    .replace(/\sid="[^"]+"/g, '')
    .replace(/<path class="st[56]"[\s\S]*?\/>/g, '');
}

// ============================================================================
// CDP CHROME HELPERS
// ============================================================================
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

async function openChromePage(url, w = 1920, h = 1080, tag = 'w0') {
  const userDataDir = `/tmp/chrome_tc032_${tag}_${process.pid}_${Date.now()}`;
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
    const timer = setTimeout(() => {
      try { chrome.kill('SIGKILL'); } catch {}
      reject(new Error(`Chrome WS timeout (${tag}): ${stderr.slice(0, 180)}`));
    }, 35000);
    chrome.stderr.on('data', (c) => {
      stderr += c.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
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
  await new Promise((r) => setTimeout(r, 350));

  return {
    client,
    close() {
      client.close();
      try { chrome.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    }
  };
}

// ============================================================================
// STEP 1: COMPILE HTML ENGINE & LOCKED MANIFEST
// ============================================================================
async function compileUnit(cfg) {
  const unitDir = path.join(TC_ROOT, cfg.unit);
  const voJsonPath = path.join(unitDir, 'vo', `VO_${cfg.voCode}_master.json`);
  const voData = JSON.parse(fs.readFileSync(voJsonPath, 'utf8'));
  const totalDur = Number(voData.duration);
  const totalFrames = Math.round(totalDur * FPS);
  const allWords = voData.words || [];

  // Copy VO JSON to standard root alias so SOGTM Studio (:4173) [CC] detects it automatically
  fs.copyFileSync(voJsonPath, path.join(unitDir, `VO_${cfg.unit}.json`));
  const voWavSrc = path.join(unitDir, 'vo', `vo_master_${cfg.voCode}.wav`);
  if (fs.existsSync(voWavSrc)) {
    fs.copyFileSync(voWavSrc, path.join(unitDir, `vo_master_${cfg.slug}.wav`));
    fs.copyFileSync(voWavSrc, path.join(unitDir, `vo_master_${cfg.compact}.wav`));
  }

  const s1 = fs.readFileSync(path.join(unitDir, 'assets/svg/design-01.svg'), 'utf8');
  const s2 = fs.readFileSync(path.join(unitDir, 'assets/svg/design-02.svg'), 'utf8');
  const girlNormalRaw = cleanHeadGroup(extractBetween(s1, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">'));
  const boyNormalRaw  = cleanHeadGroup(extractBetween(s2, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">'));

  const sharedEngineCode = fs.readFileSync(path.join(TC_ROOT, 'kit/tc032_narrative_engine.js'), 'utf8');
  const unitScenesCode   = fs.readFileSync(path.join(unitDir, `scenes_narrative_${cfg.slug}.js`), 'utf8');

  // Extract 60Hz VO RMS envelope from master WAV for real 1:1 lip-sync on speaking characters
  let voEnvStr = '';
  if (fs.existsSync(voWavSrc)) {
    const pcmRes = spawnSync('ffmpeg', ['-v', 'error', '-i', voWavSrc, '-ac', '1', '-ar', '6000', '-f', 's16le', '-'], {
      maxBuffer: 64 * 1024 * 1024
    });
    if (pcmRes.status === 0 && pcmRes.stdout && pcmRes.stdout.length >= 200) {
      const buf = pcmRes.stdout;
      const totalPcmSamples = Math.floor(buf.length / 2);
      const stepSamples = 100; // 6000 Hz / 60 Hz = 100 samples per 1/60s frame
      const lut = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      const chars = [];
      for (let s = 0; s < totalPcmSamples; s += stepSamples) {
        const end = Math.min(totalPcmSamples, s + stepSamples);
        let sumSq = 0;
        for (let i = s; i < end; i++) {
          const v = buf.readInt16LE(i * 2) / 32768;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / Math.max(1, end - s));
        const norm = clamp((rms - 0.011) / 0.135, 0, 1);
        const shaped = Math.pow(norm, 0.72);
        const q = Math.min(61, Math.max(0, Math.round(shaped * 61)));
        chars.push(lut[q]);
      }
      voEnvStr = chars.join('');
    }
  }

  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>${escapeHtml(cfg.title)}</title>
<style>
  @font-face { font-family: 'Poppins'; src: url('assets/fonts/Poppins-Regular.ttf') format('truetype'); font-weight: 400; }
  @font-face { font-family: 'Poppins'; src: url('assets/fonts/Poppins-Medium.ttf') format('truetype'); font-weight: 500; }
  @font-face { font-family: 'Poppins'; src: url('assets/fonts/Poppins-SemiBold.ttf') format('truetype'); font-weight: 600; }
  @font-face { font-family: 'Poppins'; src: url('assets/fonts/Poppins-Bold.ttf') format('truetype'); font-weight: 700; }

  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-font-smoothing: antialiased; text-rendering: geometricPrecision; }
  html, body { width: 1920px; height: 1080px; overflow: hidden; background: #DCE8F0; font-family: 'Poppins', -apple-system, sans-serif; }
  #stage { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #DCE8F0; }
  svg { shape-rendering: geometricPrecision; text-rendering: geometricPrecision; }
  #grain2D {
    position: absolute; inset: 0; pointer-events: none; z-index: 30; opacity: 0.14; mix-blend-mode: overlay;
    background-size: 160px 160px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
  }
</style>
</head>
<body>
<div id="stage">
  <svg id="scene" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg">
    <defs id="masterDefs">
      <g id="tpl-girl-normal" transform="scale(0.255) translate(-3435.8,-856.87)">${girlNormalRaw}</g>
      <g id="tpl-boy-normal"  transform="scale(0.255) translate(-3435.8,-856.87)">${boyNormalRaw}</g>
    </defs>
  </svg>
  <div id="grain2D"></div>
</div>
<script>
window.__errs = [];
window.addEventListener('error', (e) => window.__errs.push(String(e.message || e)));
window.__VO_ENV_60HZ = ${JSON.stringify(voEnvStr)};
</script>
<script>
${sharedEngineCode}
</script>
<script>
${unitScenesCode}
</script>
<script>
(function() {
  const DUR = ${totalDur.toFixed(4)};
  const svgEl = document.getElementById('scene');
  const runtime = window.TC032_NARRATIVE.createStageRuntime(svgEl, DUR, window.TC032_SCENES_SPEC);

  window.renderAt = function(t) { return runtime.renderAt(t); };
  window.seekTo = function(t) { return runtime.renderAt(t); };
  window.__qcAuditAt = function(t) { return runtime.qcAuditAt(t); };
  window.__getScenesMetadata = function() {
    return window.TC032_SCENES_SPEC.map((s, idx) => ({
      idx: idx + 1,
      id: s.id,
      code: s.id,
      file: s.file,
      scene: s.scene,
      title: s.title,
      setSetup: s.setSetup,
      size: s.size,
      angle: s.angle,
      camMove: s.camMove,
      lens: s.lens,
      start: s.start,
      end: s.end,
      inT: s.inT,
      midT: s.midT,
      peakT: s.peakT,
      sfx: s.sfx || []
    }));
  };
  window.OPENER = {
    W: 1920, H: 1080, DURATION: DUR, ready: false,
    seek(t) { runtime.renderAt(t); },
    seekFrame(t) { runtime.renderAt(t); return Promise.resolve(); }
  };

  const q = new URLSearchParams(location.search);
  window.ready = document.fonts.ready.then(() => {
    runtime.renderAt(Number(q.get('t')) || 0);
    window.OPENER.ready = true;
    return true;
  });
})();
</script>
</body>
</html>`;

  const engineHtmlPath = path.join(unitDir, 'broll_engine.html');
  const aliasHtmlPath  = path.join(unitDir, `${cfg.compact}_engine.html`);
  fs.writeFileSync(engineHtmlPath, html, 'utf8');
  fs.writeFileSync(aliasHtmlPath, html, 'utf8');

  // Open briefly in headless Chrome to extract exact scene metadata & build 1:1 manifest!
  const ses = await openChromePage(`file://${encodeURI(engineHtmlPath)}`, 1920, 1080, `meta_${cfg.slug}`);
  await ses.client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });
  const ev = await ses.client.send('Runtime.evaluate', { expression: 'window.__getScenesMetadata()', returnByValue: true });
  const errsEv = await ses.client.send('Runtime.evaluate', { expression: 'window.__errs', returnByValue: true });
  ses.close();

  if (errsEv.result?.value?.length) {
    throw new Error(`Engine initialization errors in ${cfg.unit}: ${JSON.stringify(errsEv.result.value)}`);
  }

  const rawScenes = ev.result.value;
  const manifestScenes = rawScenes.map((sc) => {
    const scWords = allWords
      .filter((w) => {
        const mid = ((w.start ?? w.t0) + (w.end ?? w.t1)) * 0.5;
        return mid >= sc.start && mid < sc.end;
      })
      .map((w) => {
        const ws = Number(w.start ?? w.t0);
        const we = Number(w.end ?? w.t1);
        const wd = String(w.word ?? w.w);
        return {
          word: wd, w: wd,
          start: ws, end: we, t0: ws, t1: we,
          lt_s: +(ws - sc.start).toFixed(3),
          lt_e: +(we - sc.start).toFixed(3)
        };
      });
    const voText = scWords.map((w) => w.word).join(' ');
    return {
      ...sc,
      label: `${sc.id} · ${sc.title}`,
      vStart: sc.start,
      vEnd: sc.end,
      dur: +(sc.end - sc.start).toFixed(2),
      frames: Math.round((sc.end - sc.start) * FPS),
      vo_text: voText,
      vo: voText,
      words: scWords
    };
  });

  const manifest = {
    project: `TC032_L3_${cfg.unit}`,
    title: cfg.title,
    crew: '5-Role Film Crew (Director × DoP × Art Director × Designer × Animator)',
    style: 'Kok Bisa × SOGTM 2D/2.5D Narrative Storytelling (Show, Don\'t Tell)',
    voice: voData.voice || 'Gemini_Kore_Female',
    fps: FPS,
    width: 1920,
    height: 1080,
    duration: totalDur,
    totalFrames,
    scenes: manifestScenes
  };

  fs.writeFileSync(path.join(unitDir, `timeline_${cfg.slug}_manifest.json`), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(unitDir, `timeline_${cfg.compact}_manifest.json`), JSON.stringify(manifest, null, 2));

  // Save extracted 1:1 SFX events JSON for audio builder
  const allSfxEvents = [];
  for (const sc of rawScenes) {
    for (const c of (sc.sfx || [])) {
      allSfxEvents.push(c);
    }
  }
  fs.mkdirSync(path.join(unitDir, 'render'), { recursive: true });
  fs.writeFileSync(path.join(unitDir, 'render', `events_${cfg.compact}.json`), JSON.stringify({ events: allSfxEvents }, null, 2));

  console.log(`[COMPILE OK] ${cfg.unit}: ${manifestScenes.length} narrative shots, ${totalDur}s (${totalFrames} frames), ${allSfxEvents.length} SFX cues.`);
  return manifest;
}

// ============================================================================
// STEP 2: DEEP 3-POINT DOM QC + STORYBOARD STILLS & MASTER SHEET
// ============================================================================
async function runStoryboardAndQC(cfg) {
  const unitDir = path.join(TC_ROOT, cfg.unit);
  const manifest = JSON.parse(fs.readFileSync(path.join(unitDir, `timeline_${cfg.slug}_manifest.json`), 'utf8'));
  const sbDir = path.join(unitDir, 'storyboard');
  const sbAliasDir = path.join(unitDir, 'sb');
  fs.mkdirSync(sbDir, { recursive: true });
  fs.mkdirSync(sbAliasDir, { recursive: true });

  const engineUrl = `file://${encodeURI(path.join(unitDir, 'broll_engine.html'))}`;
  const ses = await openChromePage(engineUrl, 1920, 1080, `qc_${cfg.slug}`);
  await ses.client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });

  const qcIssues = [];
  let checkedFrames = 0;

  for (const sh of manifest.scenes) {
    const dur = sh.end - sh.start;
    const t1 = sh.inT !== undefined ? +Number(sh.inT).toFixed(2) : +(sh.start + Math.min(0.85, dur * 0.16)).toFixed(2);
    const t2 = sh.midT !== undefined ? +Number(sh.midT).toFixed(2) : +(sh.start + dur * 0.52).toFixed(2);
    const t3 = +Math.min(sh.end - 0.35, Math.max(t2 + 0.35, sh.peakT)).toFixed(2);
    const pts = [t1, t2, t3];
    const base = sh.file.replace(/\.jpg$/i, '');

    let peakDiag = null;
    for (let i = 0; i < pts.length; i++) {
      const ct = pts[i];
      checkedFrames++;
      const ev = await ses.client.send('Runtime.evaluate', {
        expression: `window.__qcAuditAt(${ct})`,
        awaitPromise: true,
        returnByValue: true
      });
      const diag = ev.result?.value || {};
      const shot = await ses.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
      const buf = Buffer.from(shot.data, 'base64');
      fs.writeFileSync(path.join(sbDir, `${base}_f${i + 1}.jpg`), buf);
      if (i === 2) {
        peakDiag = diag;
        fs.writeFileSync(path.join(sbDir, sh.file), buf);
        fs.writeFileSync(path.join(sbAliasDir, sh.file), buf);
      }
      const bad = (diag.charStrokeCount || diag.overlapCount || (diag.spacingFlags || []).length || (diag.bottomTextLeaks || []).length || (diag.brackets || []).length || (diag.errs || []).length);
      if (bad) {
        qcIssues.push({ shot: sh.id, t: ct, diag });
      }
    }
    const status = (peakDiag.charStrokeCount || peakDiag.overlapCount || (peakDiag.spacingFlags || []).length || (peakDiag.bottomTextLeaks || []).length || (peakDiag.brackets || []).length || (peakDiag.errs || []).length) ? 'WARN' : 'OK';
    console.log(`  [${status}] ${cfg.unit} ${sh.id} (${fmtMmSs(sh.start)}-${fmtMmSs(sh.end)}) | strokes=${peakDiag.charStrokeCount} overlaps=${peakDiag.overlapCount} spacing=${(peakDiag.spacingFlags || []).length} bottom=${(peakDiag.bottomTextLeaks || []).length} brackets=${(peakDiag.brackets || []).length}`);
  }
  ses.close();

  if (qcIssues.length > 0) {
    console.error(`[QC ISSUES IN ${cfg.unit}]:`, JSON.stringify(qcIssues, null, 2));
    throw new Error(`DOM Forensic QC detected ${qcIssues.length} issue(s) in ${cfg.unit}!`);
  }
  console.log(`[DOM QC 100% CLEAN] ${cfg.unit}: ${checkedFrames} frames audited across ${manifest.scenes.length} shots — ZERO strokes, ZERO overlaps, ZERO bottom leaks, ZERO brackets!`);

  // Build High-Res Storyboard Master Sheet JPG
  const cardsHtml = manifest.scenes.map((sh) => {
    const base = sh.file.replace(/\.jpg$/i, '');
    const quote = sh.vo_text ? `“${escapeHtml(sh.vo_text)}”` : '— (Aksi visual pembuka / penutup)';
    return `<div class="card">
      <img class="hero" src="./${sh.file}" />
      <div class="strip">
        <div class="fbox"><img src="./${base}_f1.jpg" /><span>F1 · IN</span></div>
        <div class="fbox"><img src="./${base}_f2.jpg" /><span>F2 · MID</span></div>
        <div class="fbox"><img src="./${base}_f3.jpg" /><span>F3 · PEAK</span></div>
      </div>
      <div class="meta">
        <div class="top">
          <span class="sid">${escapeHtml(sh.id)} · ${escapeHtml(sh.title)}</span>
          <span class="time">${fmtMmSs(sh.start)}–${fmtMmSs(sh.end)}</span>
        </div>
        <div class="ang">${escapeHtml(sh.setSetup)} · ${escapeHtml(sh.angle)} · ${escapeHtml(sh.camMove)}</div>
        <div class="vo">${quote}</div>
      </div>
    </div>`;
  }).join('\n');

  const rows = Math.ceil(manifest.scenes.length / 4);
  const sheetW = 2400;
  const sheetH = 260 + rows * 580;
  const sheetHtmlPath = path.join(sbDir, '_master_sheet.html');
  fs.writeFileSync(sheetHtmlPath, `<!doctype html>
<html><head><meta charset="utf-8" />
<style>
  @font-face { font-family: 'Poppins'; font-weight: 400; src: url('../assets/fonts/Poppins-Regular.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 600; src: url('../assets/fonts/Poppins-SemiBold.ttf') format('truetype'); }
  @font-face { font-family: 'Poppins'; font-weight: 700; src: url('../assets/fonts/Poppins-Bold.ttf') format('truetype'); }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: ${sheetW}px; min-height: ${sheetH}px; background: #0E1A38; font-family: 'Poppins', sans-serif; padding: 34px 40px; }
  .hdr { background: linear-gradient(90deg, #15254E 0%, #057A7C 100%); color: #FFF; border-radius: 20px; padding: 26px 36px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 26px; }
  .hdr h1 { font-size: 27px; color: #FFD166; font-weight: 700; }
  .hdr p { font-size: 15px; color: #EBF3F5; margin-top: 6px; }
  .badge { background: #081126; color: #5CE1E6; font-weight: 600; font-size: 14.5px; padding: 12px 22px; border-radius: 999px; text-align: center; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .card { background: #F8FAFC; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; }
  .card img.hero { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; }
  .strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; background: #15254E; padding: 4px 6px; }
  .fbox { position: relative; border-radius: 5px; overflow: hidden; }
  .fbox img { width: 100%; aspect-ratio: 16/9; object-fit: cover; display: block; }
  .fbox span { position: absolute; right: 4px; bottom: 3px; background: rgba(8,17,38,0.84); color: #5CE1E6; font-size: 9px; font-weight: 600; padding: 1px 5px; border-radius: 4px; }
  .meta { padding: 12px 14px; display: flex; flex-direction: column; gap: 5px; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .sid { background: #15254E; color: #FFD166; font-weight: 600; font-size: 12.5px; padding: 4px 10px; border-radius: 999px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 350px; }
  .time { color: #057A7C; font-weight: 600; font-size: 12px; white-space: nowrap; }
  .ang { color: #365068; font-size: 11.2px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .vo { color: #15254E; font-size: 11.4px; line-height: 1.38; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style></head>
<body>
  <div class="hdr">
    <div>
      <h1>${escapeHtml(cfg.title)}</h1>
      <p>${escapeHtml(cfg.subtitle)} · ${manifest.scenes.length} Narrative Shots · Durasi ${fmtMmSs(manifest.duration)} (30 fps)</p>
    </div>
    <div class="badge">Show, Don't Tell · 2.5D Facial Parallax<br/>Perspective Signage · 0% QC Flags</div>
  </div>
  <div class="grid">${cardsHtml}</div>
</body></html>`, 'utf8');

  const sheetSes = await openChromePage(`file://${encodeURI(sheetHtmlPath)}`, sheetW, sheetH, `sheet_${cfg.slug}`);
  await sheetSes.client.send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
  await new Promise((r) => setTimeout(r, 350));
  const fullShot = await sheetSes.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, captureBeyondViewport: true });
  sheetSes.close();
  fs.unlinkSync(sheetHtmlPath);

  const sheetBuf = Buffer.from(fullShot.data, 'base64');
  const outSheetUnit = path.join(unitDir, `Storyboard_Master_Sheet_${cfg.unit}.jpg`);
  const outSheetCompact = path.join(unitDir, `Storyboard_Master_Sheet_${cfg.compact.toUpperCase()}.jpg`);
  const outSheetFull = path.join(unitDir, `Storyboard_Master_Sheet_TC032_L3_${cfg.unit}.jpg`);
  const outSheetRoot = path.join(unitDir, 'Storyboard_Master_Sheet.jpg');
  fs.writeFileSync(outSheetUnit, sheetBuf);
  fs.writeFileSync(outSheetCompact, sheetBuf);
  fs.writeFileSync(outSheetFull, sheetBuf);
  fs.writeFileSync(outSheetRoot, sheetBuf);
  fs.writeFileSync(path.join(sbDir, `Storyboard_Master_Sheet_${cfg.compact.toUpperCase()}.jpg`), sheetBuf);

  if (fs.existsSync(ARTIFACT_DIR)) {
    fs.writeFileSync(path.join(ARTIFACT_DIR, `Storyboard_Master_Sheet_TC032_L3_${cfg.unit}.jpg`), sheetBuf);
    fs.writeFileSync(path.join(ARTIFACT_DIR, `Storyboard_Master_Sheet_${cfg.compact.toUpperCase()}.jpg`), sheetBuf);
    const artSbSub = path.join(ARTIFACT_DIR, `sb_${cfg.slug}`);
    fs.mkdirSync(artSbSub, { recursive: true });
    for (const sh of manifest.scenes) {
      const base = sh.file.replace(/\.jpg$/i, '');
      fs.copyFileSync(path.join(sbDir, sh.file), path.join(artSbSub, sh.file));
      for (let k = 1; k <= 3; k++) {
        const fk = `${base}_f${k}.jpg`;
        if (fs.existsSync(path.join(sbDir, fk))) {
          fs.copyFileSync(path.join(sbDir, fk), path.join(artSbSub, fk));
        }
      }
    }
  }
  console.log(`[STORYBOARD SHEET READY] ${outSheetFull}`);
}

// ============================================================================
// STEP 3: ORGANIC BROADCAST AUDIO MASTERING (-14.0 LUFS, 0% ROBOTIC, 0% ZOOM SFX)
// ============================================================================
const CATALOG_SET = new Set(
  fs.readFileSync(CATALOG_TXT, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
);
const SAMPLE_CACHE = new Map();

function loadSample(relPath, onsetMs = 0, maxDurSec = null, pitchRatio = 1.0, afExtra = '') {
  const fullPath = path.join(SFX_ROOT, relPath);
  if (!CATALOG_SET.has(relPath) || !fs.existsSync(fullPath)) {
    throw new Error(`Missing catalog SFX: ${relPath}`);
  }
  const key = `${relPath}|${onsetMs}|${maxDurSec}|${pitchRatio.toFixed(4)}|${afExtra}`;
  if (SAMPLE_CACHE.has(key)) return SAMPLE_CACHE.get(key);

  const args = ['-v', 'error'];
  if (onsetMs > 0) args.push('-ss', (onsetMs / 1000).toFixed(4));
  args.push('-i', fullPath);
  if (maxDurSec) args.push('-t', maxDurSec.toFixed(4));
  const filters = [];
  if (afExtra) filters.push(afExtra);
  filters.push(Math.abs(pitchRatio - 1.0) > 0.001 ? `asetrate=${Math.round(SR * pitchRatio)},aresample=${SR}` : `aresample=${SR}`);
  args.push('-af', filters.join(','), '-f', 's16le', '-ac', '2', '-ar', String(SR), '-');

  const raw = execFileSync(FFMPEG, args, { maxBuffer: 64 * 1024 * 1024 });
  const n = Math.floor(raw.length / 4);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let peak = 0;
  const fadeIn = Math.min(Math.floor(0.0025 * SR), Math.floor(n * 0.1));
  const fadeOut = Math.min(Math.floor(0.022 * SR), Math.floor(n * 0.25));
  for (let i = 0; i < n; i++) {
    let l = raw.readInt16LE(i * 4) / 32768.0;
    let r = raw.readInt16LE(i * 4 + 2) / 32768.0;
    let env = 1.0;
    if (fadeIn > 0 && i < fadeIn) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeIn);
    if (fadeOut > 0 && n - 1 - i < fadeOut) env *= 0.5 - 0.5 * Math.cos((Math.PI * (n - 1 - i)) / fadeOut);
    L[i] = l * env; R[i] = r * env;
    const m = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (m > peak) peak = m;
  }
  if (peak > 1e-6) {
    for (let i = 0; i < n; i++) { L[i] /= peak; R[i] /= peak; }
  }
  const obj = { L, R, n };
  SAMPLE_CACHE.set(key, obj);
  return obj;
}

function mixSample(destL, destR, totalSamples, sample, tSec, gainDb, panStart = 0, panEnd = null, maxPlaceSec = null, envFn = null) {
  const startIdx = Math.round(tSec * SR);
  const gain = dbToAmp(gainDb);
  const len = maxPlaceSec ? Math.min(sample.n, Math.round(maxPlaceSec * SR)) : sample.n;
  const fadeOutN = maxPlaceSec && maxPlaceSec * SR < sample.n ? Math.min(Math.floor(0.04 * SR), Math.floor(len * 0.25)) : 0;
  for (let i = 0; i < len; i++) {
    const outIdx = startIdx + i;
    if (outIdx < 0 || outIdx >= totalSamples) continue;
    const frac = len > 1 ? i / (len - 1) : 0;
    const pan = panEnd !== null ? panStart + (panEnd - panStart) * frac : panStart;
    const angle = ((clamp(pan, -1, 1) + 1) * 0.5) * (Math.PI * 0.5);
    const gL = Math.cos(angle) * Math.SQRT2 * gain;
    const gR = Math.sin(angle) * Math.SQRT2 * gain;
    let env = envFn ? envFn(i / SR) : 1.0;
    if (fadeOutN > 0 && len - 1 - i < fadeOutN) env *= 0.5 - 0.5 * Math.cos((Math.PI * (len - 1 - i)) / fadeOutN);
    const mono = 0.5 * (sample.L[i] + sample.R[i]);
    destL[outIdx] += (sample.L[i] * 0.5 + mono * 0.5) * gL * env;
    destR[outIdx] += (sample.R[i] * 0.5 + mono * 0.5) * gR * env;
  }
}

function writeStereoWav(filePath, chL, chR) {
  const n = chL.length;
  const dataBytes = n * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataBytes, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(clamp(chL[i], -0.99, 0.99) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(clamp(chR[i], -0.99, 0.99) * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(filePath, buf);
}

async function buildUnitAudio(cfg) {
  const unitDir = path.join(TC_ROOT, cfg.unit);
  const renderDir = path.join(unitDir, 'render');
  fs.mkdirSync(renderDir, { recursive: true });

  const manifest = JSON.parse(fs.readFileSync(path.join(unitDir, `timeline_${cfg.slug}_manifest.json`), 'utf8'));
  const totalDur = Number(manifest.duration);
  const totalSamples = Math.round(totalDur * SR);
  const voMasterWav = path.join(unitDir, 'vo', `vo_master_${cfg.voCode}.wav`);
  const eventsData = JSON.parse(fs.readFileSync(path.join(renderDir, `events_${cfg.compact}.json`), 'utf8'));
  const cues = (eventsData.events || []).slice().sort((a, b) => a.t - b.t);

  const sfxL = new Float32Array(totalSamples);
  const sfxR = new Float32Array(totalSamples);
  const PITCH_VAR = [0.974, 1.010, 0.988, 1.024, 0.996, 1.016];
  const DB_VAR    = [-0.5, 0.4, -0.3, 0.6, 0.0, -0.4];
  const rr = new Map();
  const nextRR = (k) => { const v = rr.get(k) || 0; rr.set(k, v + 1); return v; };

  for (const cue of cues) {
    const fam = String(cue.type || 'sub_pop').toLowerCase();
    if (/zoom/.test(fam)) continue;
    const idx = nextRR(fam);
    const pitch = PITCH_VAR[idx % PITCH_VAR.length];
    const dVar = DB_VAR[idx % DB_VAR.length];
    const pan = clamp((((Number(cue.x) || 960) - 960) / 960) * 0.28, -0.28, 0.28);

    if (fam === 'card_pop') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.18, pitch, 'lowpass=f=480');
      const topPool = [
        { p: 'Woven_SFX/pop-hand.wav', o: 13.9, d: 0.22 },
        { p: '01_SFX_Pop_Main_Card.wav', o: 37.8, d: 0.24 },
        { p: 'SFX Pack Mini/Pop @adobebasics.mp3', o: 582.0, d: 0.19 }
      ];
      const sp = topPool[idx % topPool.length];
      mixSample(sfxL, sfxR, totalSamples, thud, cue.t, -16.5 + dVar * 0.5, pan);
      mixSample(sfxL, sfxR, totalSamples, loadSample(sp.p, sp.o, sp.d, pitch), cue.t, -11.4 + dVar * 0.5, pan);
    } else if (fam === 'sub_pop') {
      const pool = [
        { p: 'Woven_SFX/pop-hand.wav', o: 13.9, d: 0.20 },
        { p: 'Woven_SFX/message-pop-reply.wav', o: 29.2, d: 0.22 },
        { p: 'SFX Pack Mini/This One @adobebasics.wav', o: 4.7, d: 0.08 },
        { p: '02_SFX_Pop_Sub_Item.wav', o: 37.8, d: 0.22 }
      ];
      const sp = pool[idx % pool.length];
      mixSample(sfxL, sfxR, totalSamples, loadSample(sp.p, sp.o, sp.d, pitch), cue.t, -12.8 + dVar * 0.5, pan);
    } else if (fam === 'check') {
      const sh = loadSample('Woven_SFX/camera-shutter-1-shot.wav', 39.1, 0.14, pitch);
      const pool = [
        { p: 'SFX Pack Mini/Bing @adobebasics.wav', o: 7.0, d: 0.36 },
        { p: '05_SFX_Check_Chime_OK.wav', o: 37.7, d: 0.34 },
        { p: 'sfx/chime_confirm.wav', o: 0.0, d: 0.50 }
      ];
      const sp = pool[idx % pool.length];
      mixSample(sfxL, sfxR, totalSamples, sh, cue.t, -18.2, pan);
      mixSample(sfxL, sfxR, totalSamples, loadSample(sp.p, sp.o, sp.d, pitch), cue.t + 0.01, -12.6 + dVar * 0.5, pan);
    } else if (fam === 'cross') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.18, pitch, 'lowpass=f=420');
      const al = loadSample('06_SFX_Cross_Alert_Gap.wav', 37.8, 0.34, pitch);
      mixSample(sfxL, sfxR, totalSamples, thud, cue.t, -15.8, pan);
      mixSample(sfxL, sfxR, totalSamples, al, cue.t, -12.8 + dVar * 0.5, pan);
    } else if (fam === 'typing') {
      const dur = clamp(cue.dur || 1.6, 0.75, 6.5);
      const rel = idx % 2 === 0 ? 'Woven_SFX/keyboard-typing-realistic.wav' : 'Woven_SFX/keyboard-typing.wav';
      const onset = rel.includes('realistic') ? [47.8, 920.0, 1780.0][idx % 3] : [738.3, 2150.0, 3680.0][idx % 3];
      const typ = loadSample(rel, onset, dur, 1.0);
      const clk = loadSample(idx % 2 === 0 ? 'Woven_SFX/mouse-click-1.wav' : 'Woven_SFX/mouse-click-2.wav', idx % 2 === 0 ? 277.5 : 22.1, 0.14, pitch);
      mixSample(sfxL, sfxR, totalSamples, typ, cue.t, -14.2 + dVar * 0.4, pan, null, dur);
      mixSample(sfxL, sfxR, totalSamples, clk, cue.t + 0.16, -17.4, pan);
    } else if (fam === 'footstep') {
      const stepPool = [
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_11.wav',
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_15.wav',
        'H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_18.wav'
      ];
      const stp = loadSample(stepPool[idx % stepPool.length], 0.0, 0.28, pitch);
      const clth = loadSample('H360_s Sound Collection/Foley/Cloth Wooshes/Absolver/ClothWoosh_10.wav', 53.9, 0.24, pitch, 'lowpass=f=3200');
      mixSample(sfxL, sfxR, totalSamples, stp, cue.t, -14.2 + dVar * 0.6, pan);
      mixSample(sfxL, sfxR, totalSamples, clth, cue.t + 0.02, -20.5, pan);
    } else if (fam === 'cloth') {
      const clth = loadSample('H360_s Sound Collection/Foley/Cloth Wooshes/Absolver/ClothWoosh_10.wav', 53.9, 0.38, pitch);
      const thud = loadSample('sfx/muted_thud.wav', 0.0, 0.22, pitch);
      mixSample(sfxL, sfxR, totalSamples, thud, cue.t, -17.0, pan);
      mixSample(sfxL, sfxR, totalSamples, clth, cue.t, -14.4 + dVar * 0.5, pan);
    } else if (fam === 'paper') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.22, pitch, 'lowpass=f=380');
      const p12 = loadSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 12.wav', 58.5, 0.28, pitch);
      const fl = loadSample('SFX Pack Mini/Paper Flip 1 @adobebasics.wav', 124.7, 0.36, pitch);
      mixSample(sfxL, sfxR, totalSamples, thud, cue.t, -15.0, pan);
      mixSample(sfxL, sfxR, totalSamples, p12, cue.t + 0.005, -11.8 + dVar * 0.4, pan);
      mixSample(sfxL, sfxR, totalSamples, fl, cue.t + 0.02, -13.8, pan);
    } else if (fam === 'shred') {
      const sh = loadSample('SFX Pack Mini/Ripping Paper @adobebasics.wav', 126.4, 0.85, pitch);
      mixSample(sfxL, sfxR, totalSamples, sh, cue.t, -12.8 + dVar * 0.5, pan);
    } else if (fam === 'stamp') {
      const slam = loadSample('sfx/stamp_slam.wav', 0.0, 0.25, pitch);
      mixSample(sfxL, sfxR, totalSamples, slam, cue.t, -11.8 + dVar * 0.4, pan);
    } else if (fam === 'water') {
      const wMain = loadSample('H360_s Sound Collection/Combat/Powers/Water/Absolver/Water_12.wav', 0.0, 0.90, pitch, 'highpass=f=450,lowpass=f=6800');
      const wDrop = loadSample('Sound Effects/impact/impactwater_small.wav', 3.2, 0.45, pitch, 'highpass=f=600,lowpass=f=7500');
      mixSample(sfxL, sfxR, totalSamples, wMain, cue.t, -13.4, pan, null, cue.dur || 1.1);
      mixSample(sfxL, sfxR, totalSamples, wDrop, cue.t + 0.08, -16.5, pan);
    } else if (fam === 'phone') {
      const motor = loadSample('H360_s Sound Collection/Combat/Weapons/BOTW/GameROMMotorcycle/MotorcycleEngineIdling.wav', 0.0, 0.58, pitch, 'highpass=f=110,lowpass=f=420');
      const buzzEnv = (sec) => (sec <= 0.22 ? Math.sin(Math.PI * (sec / 0.22)) : (sec >= 0.28 && sec <= 0.54 ? Math.sin(Math.PI * ((sec - 0.28) / 0.26)) : 0));
      mixSample(sfxL, sfxR, totalSamples, motor, cue.t, -13.2 + dVar * 0.4, pan, null, 0.56, buzzEnv);
    } else if (fam === 'wipe') {
      const pool = [
        { p: 'Woven_SFX/swish-whoosh-large.wav', o: 34.5, d: 0.44 },
        { p: 'SFX Pack Mini/Main Swoosh @adobebasics.wav', o: 219.4, d: 0.44 }
      ];
      const wp = pool[idx % pool.length];
      mixSample(sfxL, sfxR, totalSamples, loadSample(wp.p, wp.o, wp.d, pitch), cue.t, -14.8, 0.22, -0.22, cue.dur || 0.42);
    } else if (fam === 'shutter_flash') {
      const shut = loadSample(
        idx % 2 === 0 ? 'Woven_SFX/camera-shutter-1-shot.wav' : 'Woven_SFX/camera-shutter-release.wav',
        38.0,
        idx % 2 === 0 ? 0.19 : 0.28,
        pitch,
        'lowpass=f=8000'
      );
      const flsh = loadSample('Woven_SFX/camera-flash.wav', 235.0, 0.36, 1.0, 'highpass=f=110');
      mixSample(sfxL, sfxR, totalSamples, shut, cue.t, -11.6 + dVar * 0.3, pan);
      mixSample(sfxL, sfxR, totalSamples, flsh, cue.t + 0.02, -12.8 + dVar * 0.3, pan);
    } else if (fam === 'lock') {
      const lck = loadSample('H360_s Sound Collection/Misc/Locks/lock 1.wav', 215.8, 0.34, pitch);
      mixSample(sfxL, sfxR, totalSamples, lck, cue.t, -12.8 + dVar * 0.4, pan);
    } else if (fam === 'tick') {
      const tk = loadSample(idx % 2 === 0 ? 'Woven_SFX/tick-sound.wav' : 'Woven_SFX/camera-analog.wav', idx % 2 === 0 ? 21.6 : 61.8, 0.16, pitch);
      mixSample(sfxL, sfxR, totalSamples, tk, cue.t, -13.8 + dVar * 0.4, pan);
    } else if (fam === 'whoosh') {
      const wPool = [
        { p: 'Woven_SFX/swish-whoosh-large.wav', o: 34.5, d: 0.42 },
        { p: 'SFX Pack Mini/Main Swoosh @adobebasics.wav', o: 219.4, d: 0.40 }
      ];
      const wp = wPool[idx % wPool.length];
      mixSample(sfxL, sfxR, totalSamples, loadSample(wp.p, wp.o, wp.d, pitch), cue.t, -14.4 + dVar * 0.3, -0.18, 0.18, cue.dur || 0.38);
    } else if (fam === 'warn') {
      const thud = loadSample('Woven_SFX/dull-thud.wav', 14.5, 0.18, pitch, 'lowpass=f=420');
      const al = loadSample('06_SFX_Cross_Alert_Gap.wav', 37.8, 0.34, pitch * 0.96);
      mixSample(sfxL, sfxR, totalSamples, thud, cue.t, -15.6, pan);
      mixSample(sfxL, sfxR, totalSamples, al, cue.t + 0.01, -12.8 + dVar * 0.4, pan);
    }
  }

  // Continuous gentle office room ambience (-34.5 dBFS) with smooth intro/outro fade
  const ambL = new Float32Array(totalSamples);
  const ambR = new Float32Array(totalSamples);
  const roomTone = loadSample('00-TENET Inspired Free Giveaway/BG noise loop.wav', 200, 10.5, 1.0, 'highpass=f=90,lowpass=f=680');
  const gAmb = dbToAmp(-34.5);
  const xfade = Math.floor(1.2 * SR);
  const step = roomTone.n - xfade;
  for (let pos = 0; pos < totalSamples; pos += step) {
    for (let i = 0; i < roomTone.n && pos + i < totalSamples; i++) {
      let w = 1.0;
      if (pos > 0 && i < xfade) w = Math.sin((0.5 * Math.PI * i) / xfade);
      if (i >= step) w *= Math.cos((0.5 * Math.PI * (i - step)) / xfade);
      const t = (pos + i) / SR;
      let edge = 1.0;
      if (t < 0.40) edge = Math.sin(0.5 * Math.PI * (t / 0.40));
      else if (t > totalDur - 0.45) edge = Math.cos(0.5 * Math.PI * clamp((t - (totalDur - 0.45)) / 0.45, 0, 1));
      ambL[pos + i] += roomTone.L[i] * gAmb * w * edge;
      ambR[pos + i] += roomTone.R[i] * gAmb * w * edge;
    }
  }

  const tmpSfx = path.join(renderDir, '_tmp_sfx.wav');
  const tmpAmb = path.join(renderDir, '_tmp_amb.wav');
  const tmpPre = path.join(renderDir, '_tmp_pre.wav');
  const tmpStem = path.join(renderDir, '_tmp_stem.wav');
  writeStereoWav(tmpSfx, sfxL, sfxR);
  writeStereoWav(tmpAmb, ambL, ambR);

  const fc = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo_main][vo_sc]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=620:width_type=q:width=1.15:g=-3.2,equalizer=f=2150:width_type=q:width=1.35:g=-2.0,treble=g=1.2:f=6500,volume=-4.2dB[sfx_eq]',
    '[sfx_eq][vo_sc]sidechaincompress=threshold=0.072:ratio=2.20:attack=12:release=170:makeup=1.00,asplit=2[sfx_d1][sfx_d2]',
    '[2:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[amb1][amb2]',
    '[vo_main][sfx_d1][amb1]amix=inputs=3:duration=first:dropout_transition=0:normalize=0:weights=1 1 1[pre]',
    '[sfx_d2][amb2]amix=inputs=2:duration=first:dropout_transition=0:normalize=0:weights=1 1[stem]'
  ].join(';');

  execFileSync(FFMPEG, [
    '-y', '-i', voMasterWav, '-i', tmpSfx, '-i', tmpAmb,
    '-filter_complex', fc,
    '-map', '[pre]', '-t', totalDur.toFixed(6), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpPre,
    '-map', '[stem]', '-t', totalDur.toFixed(6), '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', tmpStem
  ], { stdio: 'ignore' });

  const pass1 = spawnSync(FFMPEG, ['-hide_banner', '-i', tmpPre, '-af', 'loudnorm=I=-14.0:TP=-1.3:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' });
  const jm = (pass1.stderr || '').match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  const st = jm ? JSON.parse(jm[0]) : null;
  const lf = st
    ? `loudnorm=I=-14.0:TP=-1.3:LRA=11:measured_I=${st.input_i}:measured_TP=${st.input_tp}:measured_LRA=${st.input_lra}:measured_thresh=${st.input_thresh}:offset=${st.target_offset}:linear=true,aresample=48000,apad=whole_len=${totalSamples},atrim=end_sample=${totalSamples}`
    : `loudnorm=I=-14.0:TP=-1.3:LRA=11,aresample=48000,apad=whole_len=${totalSamples},atrim=end_sample=${totalSamples}`;

  const outMaster = path.join(renderDir, `audio_master_${cfg.compact}_14lufs.wav`);
  const outStem   = path.join(renderDir, `sfx_stem_${cfg.compact}.wav`);
  execFileSync(FFMPEG, ['-y', '-i', tmpPre, '-af', lf, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', outMaster], { stdio: 'ignore' });

  const linGain = st ? (-14.0 - parseFloat(st.input_i)) : 0;
  execFileSync(FFMPEG, ['-y', '-i', tmpStem, '-af', `volume=${linGain.toFixed(4)}dB,apad=whole_len=${totalSamples},atrim=end_sample=${totalSamples}`, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', outStem], { stdio: 'ignore' });

  fs.copyFileSync(outMaster, path.join(unitDir, `audio_master_${cfg.slug}_14lufs.wav`));
  fs.copyFileSync(outMaster, path.join(unitDir, `audio_master_${cfg.compact}_14lufs.wav`));
  fs.copyFileSync(outStem, path.join(unitDir, `sfx_stem_${cfg.compact}.wav`));

  for (const f of [tmpSfx, tmpAmb, tmpPre, tmpStem]) { try { fs.unlinkSync(f); } catch {} }

  const ebu = spawnSync(FFMPEG, ['-hide_banner', '-i', outMaster, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
  const sum = (ebu.stderr || '').split('\n').slice(-18).join('\n');
  const iLufs = (sum.match(/I:\s*([-\d.]+)\s*LUFS/) || ['', 'N/A'])[1];
  const tpDb  = (sum.match(/Peak:\s*([-\d.]+)\s*dBFS/) || ['', 'N/A'])[1];
  console.log(`[AUDIO MASTER READY] ${cfg.unit}: I=${iLufs} LUFS, TP=${tpDb} dBFS, cues=${cues.length}`);
}

// ============================================================================
// STEP 4: PARALLEL HEADLESS CHROME 1080p 30fps VIDEO RENDER + POST-RENDER QC
// ============================================================================
async function renderUnitMp4(cfg) {
  const t0 = Date.now();
  const unitDir = path.join(TC_ROOT, cfg.unit);
  const manifest = JSON.parse(fs.readFileSync(path.join(unitDir, `timeline_${cfg.slug}_manifest.json`), 'utf8'));
  const totalDur = Number(manifest.duration);
  const totalFrames = Number(manifest.totalFrames);
  const workersCount = 6;

  const framesDir = `/tmp/tc032_${cfg.slug}_frames_${process.pid}`;
  fs.mkdirSync(framesDir, { recursive: true });

  const engineUrl = `file://${encodeURI(path.join(unitDir, 'broll_engine.html'))}`;
  console.log(`[RENDER START] ${cfg.unit}: ${totalFrames} frames (${totalDur}s @ 30fps) across ${workersCount} Chrome workers...`);

  const createdWorkers = [];
  try {
    for (let idx = 0; idx < workersCount; idx++) {
      if (idx > 0) await new Promise((r) => setTimeout(r, 180));
      const ses = await openChromePage(engineUrl, 1920, 1080, `${cfg.slug}_w${idx}`);
      createdWorkers.push(ses);
      await ses.client.send('Runtime.evaluate', { expression: 'Promise.resolve(window.ready)', awaitPromise: true });
    }

    let nextChunkStart = 0;
    let doneFrames = 0;
    const CHUNK_SIZE = 240;
    await Promise.all(createdWorkers.map(async (w) => {
      while (true) {
        const cStart = nextChunkStart;
        if (cStart >= totalFrames) break;
        nextChunkStart += CHUNK_SIZE;
        const cEnd = Math.min(totalFrames, cStart + CHUNK_SIZE);

        const warmStart = Math.max(0, cStart - 16);
        if (warmStart < cStart) {
          await w.client.send('Runtime.evaluate', {
            expression: `(function(){ for(let wf=${warmStart}; wf<${cStart}; wf++){ window.renderAt((wf/${FPS}).toFixed(4)); } })()`
          }, 60000);
        }

        for (let f = cStart; f < cEnd; f++) {
          const t = (f / FPS).toFixed(4);
          await w.client.send('Runtime.evaluate', { expression: `window.renderAt(${t})` }, 60000);
          const shot = await w.client.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 }, 60000);
          fs.writeFileSync(path.join(framesDir, `f_${String(f).padStart(5, '0')}.jpg`), Buffer.from(shot.data, 'base64'));
          doneFrames++;
          if (doneFrames % 1000 === 0 || doneFrames === totalFrames) {
            console.log(`  [${cfg.unit}] ${doneFrames}/${totalFrames} frames (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
          }
        }
      }
    }));
  } finally {
    createdWorkers.forEach((w) => { try { w.close(); } catch {} });
  }

  const outMp4 = path.join(unitDir, `Video_Final_TC032_L3_${cfg.unit}_1080p.mp4`);
  const outMp4Alias = path.join(unitDir, `Video_Final_${cfg.unit}_1080p.mp4`);
  const audioMaster = path.join(unitDir, `audio_master_${cfg.slug}_14lufs.wav`);

  execFileSync(FFMPEG, [
    '-y',
    '-framerate', String(FPS),
    '-i', path.join(framesDir, 'f_%05d.jpg'),
    '-i', audioMaster,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-movflags', '+faststart',
    '-shortest',
    outMp4
  ], { stdio: 'ignore' });
  fs.copyFileSync(outMp4, outMp4Alias);
  try { fs.rmSync(framesDir, { recursive: true, force: true }); } catch {}

  if (fs.existsSync(ARTIFACT_DIR)) {
    fs.copyFileSync(outMp4, path.join(ARTIFACT_DIR, `Video_Final_TC032_L3_${cfg.unit}_1080p.mp4`));
    fs.copyFileSync(outMp4, path.join(ARTIFACT_DIR, `Video_Final_${cfg.unit}_1080p.mp4`));
  }

  // Register project in SOGTM Studio Development (:4173) with post-FFmpeg settle + retry
  if (fs.existsSync(SOGTM_CLI)) {
    let regOk = false;
    let lastErr = null;
    for (let attempt = 1; attempt <= 3 && !regOk; attempt++) {
      if (attempt > 1) await new Promise((r) => setTimeout(r, 400 * attempt));
      else await new Promise((r) => setTimeout(r, 300));
      try {
        const regOut = execFileSync(SOGTM_CLI, ['edit', unitDir], { encoding: 'utf8' });
        console.log(`  [STUDIO :4173] ${regOut.trim()}`);
        regOk = true;
      } catch (e) {
        lastErr = e;
      }
    }
    if (!regOk && lastErr) {
      throw new Error(`[STUDIO :4173 REGISTRATION FAILED] ${cfg.unit}: ${lastErr.message}`);
    }
  }

  // Post-Render MP4 Probe & EBU R128 Verification
  const probe = JSON.parse(execFileSync(FFPROBE, [
    '-v', 'error', '-show_entries', 'format=duration,size:stream=codec_name,width,height,nb_frames', '-of', 'json', outMp4
  ], { encoding: 'utf8' }));
  const ebu = spawnSync(FFMPEG, ['-hide_banner', '-i', outMp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
  const sum = (ebu.stderr || '').split('\n').slice(-16).join('\n');
  const iLufs = (sum.match(/I:\s*([-\d.]+)\s*LUFS/) || ['', 'N/A'])[1];
  const tpDb  = (sum.match(/Peak:\s*([-\d.]+)\s*dBFS/) || ['', 'N/A'])[1];

  console.log(`[MP4 VERIFIED] ${cfg.unit}: dur=${probe.format.duration}s, frames=${probe.streams[0].nb_frames}, size=${(Number(probe.format.size)/1048576).toFixed(1)}MB, I=${iLufs} LUFS, TP=${tpDb} dBTP (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

async function main() {
  const unitArg = process.argv[2] || 'KB1_LU1';
  const modeArg = process.argv[3] || 'all';
  const targets = unitArg === 'ALL_KB1' ? ['KB1_LU1', 'KB1_LU2', 'KB1_LU3'] : [unitArg];

  for (const uk of targets) {
    const cfg = UNITS[uk];
    if (!cfg) throw new Error(`Unknown unit: ${uk}`);
    if (modeArg === 'compile' || modeArg === 'all') await compileUnit(cfg);
    if (modeArg === 'qc'      || modeArg === 'all') await runStoryboardAndQC(cfg);
    if (modeArg === 'audio'   || modeArg === 'all') await buildUnitAudio(cfg);
    if (modeArg === 'render'  || modeArg === 'all') await renderUnitMp4(cfg);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
