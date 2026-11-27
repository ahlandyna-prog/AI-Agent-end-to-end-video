import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';

const ROOT = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3';
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const SNAP_DIR = path.join(ROOT, 'snapshots_kb3_lu3');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(SNAP_DIR, { recursive: true });

async function openBrowser(url, w, h) {
  const udd = path.join(ROOT, '.chrome_profile_motion_style');
  fs.rmSync(udd, { recursive: true, force: true });
  fs.mkdirSync(udd, { recursive: true });
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      '--no-sandbox',
      '--hide-scrollbars',
      '--mute-audio',
      '--allow-file-access-from-files',
      '--window-size=' + w + ',' + h,
      '--user-data-dir=' + udd,
      '--remote-debugging-port=0',
      url
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );
  const ws0 = await new Promise((res) => {
    let e = '';
    chrome.stderr.on('data', (c) => {
      e += c;
      const m = e.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) res(m[1]);
    });
  });
  const base = ws0.replace('ws://', 'http://').split('/devtools/')[0];
  let pt;
  for (let i = 0; i < 25; i++) {
    const l = await fetch(base + '/json/list').then((r) => r.json());
    pt = l.find((t) => t.type === 'page');
    if (pt) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const ws = new WebSocket(pt.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pend = new Map();
  ws.addEventListener('message', (e) => {
    const d = JSON.parse(e.data);
    if (d.id && pend.has(d.id)) {
      pend.get(d.id)(d);
      pend.delete(d.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = ++id;
      pend.set(i, res);
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: h,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise((r) => setTimeout(r, 1400));
  return {
    send,
    close() {
      try { chrome.kill('SIGKILL'); } catch (e) {}
      try { fs.rmSync(udd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch (e) {}
    }
  };
}

// 1. 4x3 Multi-Timestamp Character Motion Kinematics Sequences (/render-video --stills)
const MOTION_MOMENTS = [
  // Row 1: 8-Keyframe Classical Walk & Run Cycle (Contact -> Recoil -> Passing -> High Point)
  { id: 'm01', t: 1.05,  label: '8-KEY WALK [KF 1–2] — Heel Contact & Recoil Knee Cushion (1.05s)' },
  { id: 'm02', t: 1.85,  label: '8-KEY WALK [KF 3–4] — Passing 48° Knee Lift & Push-Off (1.85s)' },
  { id: 'm03', t: 2.95,  label: '8-KEY RUN [KF 5–8] — Forward Lean 14° & Flight Stride (2.95s)' },
  // Row 2: Solved Two-Handed Oar Grip, Dragon Galley Canal Voyage & Disembarkation Transition (Blok 06 · B04)
  { id: 'm04', t: 75.85, label: 'BOAT VOYAGE [1/3] — Oar Catch & Two-Handed Grip Sync (75.85s)' },
  { id: 'm05', t: 77.65, label: 'BOAT VOYAGE [2/3] — Mid-Canal Power Drive + SOP & Training UI (77.65s)' },
  { id: 'm06', t: 79.45, label: 'BOAT VOYAGE [3/3] — Dock at Right Quay & Raka Disembarks (79.45s)' },
  // Row 3: Wheel Turn, Windlass Crane & Overlapping Action Cascade (Blok 03 & 05)
  { id: 'm07', t: 33.40, label: 'MECHANISM [1/3] — Turn Astrolabe & Cross Rising Viaduct (33.40s)' },
  { id: 'm08', t: 62.60, label: 'MECHANISM [2/3] — Heave Windlass Crane + Omnichannel UI (62.60s)' },
  { id: 'm09', t: 69.80, label: 'MECHANISM [3/3] — Walk Across Aqueduct to Exit Portal (69.80s)' },
  // Row 4: Continuous Multi-Altar Quest Walk & Grand Viaduct Finale (Blok 10, 12 & 17)
  { id: 'm10', t: 139.20, label: 'QUEST [1/3] — Walk Altar 1→2→3 + Feasibility Cards (139.20s)' },
  { id: 'm11', t: 169.20, label: 'QUEST [2/3] — Escort Kak Sari Across Safe Viaduct (169.20s)' },
  { id: 'm12', t: 249.20, label: 'QUEST [3/3] — Cross 3-Pillar Grand Golden Viaduct (249.20s)' }
];

// 2. 5-Style Comparison Grid (/video-styles 5 presets across 3 key shots)
const STYLE_SHOTS = [
  { shotId: 's01', t: 5.85,   name: 'Blok 01 — Hook Chasm & Time-Stop Freeze' },
  { shotId: 's07', t: 93.80,  name: 'Blok 07 — Great Vault Lock & Arcane Blueprint' },
  { shotId: 's12', t: 174.60, name: 'Blok 12 — Architecturally Integrated Stone Bridge' }
];

const STYLE_PRESETS = [
  { key: 'emerald', name: '1. SOGTM EMERALD (ACTIVE MASTER)', cssFilter: 'none', badgeBg: '#106B6E', badgeInk: '#FDFEFE' },
  { key: 'ember',   name: '2. EMBER FORGE (WARM COPPER)',     cssFilter: 'sepia(0.28) hue-rotate(-18deg) saturate(1.28) contrast(1.04)', badgeBg: '#9A3412', badgeInk: '#FEF3C7' },
  { key: 'arctic',  name: '3. ARCTIC GLASS (ICE CYAN)',       cssFilter: 'hue-rotate(18deg) saturate(1.15) brightness(1.04) contrast(1.05)', badgeBg: '#0369A1', badgeInk: '#E0F2FE' },
  { key: 'sakura',  name: '4. SAKURA BLOOM (WARM ROSE)',      cssFilter: 'hue-rotate(95deg) saturate(0.95) brightness(1.03) contrast(1.02)', badgeBg: '#9D174D', badgeInk: '#FCE7F3' },
  { key: 'retro',   name: '5. RETRO PRINT (EDITORIAL GOLD)',  cssFilter: 'sepia(0.36) hue-rotate(-8deg) saturate(1.18) contrast(1.08)', badgeBg: '#854D0E', badgeInk: '#FEF9C3' }
];

const htmlUrl = 'file://' + path.join(ROOT, 'master_engine.html');
const br = await openBrowser(htmlUrl, 1920, 1080);

// Capture 12 Motion Kinematics Stills
for (const m of MOTION_MOMENTS) {
  const outPath = path.join(SNAP_DIR, `${m.id}.jpg`);
  const expr = `(() => {
    document.body.style.filter = 'none';
    const wrap = document.getElementById('canvas-wrap') || document.body;
    wrap.style.filter = 'none';
    window.seekTo(${m.t});
    let badge = document.getElementById('__qc_motion_badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = '__qc_motion_badge';
      document.body.appendChild(badge);
    }
    badge.style.cssText = 'position:fixed;bottom:18px;left:24px;z-index:99999;background:rgba(14,19,41,0.88);color:#5CE1E6;font-family:Poppins,sans-serif;font-size:22px;font-weight:600;padding:8px 18px;border-radius:10px;border:2px solid #5CE1E6;letter-spacing:0.04em;box-shadow:0 4px 12px rgba(0,0,0,0.45);';
    badge.textContent = ${JSON.stringify(m.label)};
    return true;
  })()`;
  await br.send('Runtime.evaluate', { expression: expr, awaitPromise: true });
  await new Promise(r => setTimeout(r, 40));
  const shot = await br.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  fs.writeFileSync(outPath, Buffer.from(shot.result.data, 'base64'));
}

// Capture 3x5 = 15 Style Comparison Stills
const stylePaths = [];
for (const shot of STYLE_SHOTS) {
  for (const preset of STYLE_PRESETS) {
    const outPath = path.join(SNAP_DIR, `style_${shot.shotId}_${preset.key}.jpg`);
    const expr = `(() => {
      window.seekTo(${shot.t});
      const wrap = document.getElementById('canvas-wrap') || document.body;
      wrap.style.filter = ${JSON.stringify(preset.cssFilter)};
      let badge = document.getElementById('__qc_motion_badge');
      if (!badge) {
        badge = document.createElement('div');
        badge.id = '__qc_motion_badge';
        document.body.appendChild(badge);
      }
      badge.style.cssText = 'position:fixed;top:22px;left:24px;z-index:99999;background:${preset.badgeBg};color:${preset.badgeInk};font-family:Poppins,sans-serif;font-size:24px;font-weight:600;padding:10px 22px;border-radius:12px;border:2.5px solid ${preset.badgeInk};letter-spacing:0.045em;box-shadow:0 6px 16px rgba(0,0,0,0.55);';
      badge.textContent = ${JSON.stringify(`${preset.name}  •  ${shot.name}`)};
      return true;
    })()`;
    await br.send('Runtime.evaluate', { expression: expr, awaitPromise: true });
    await new Promise(r => setTimeout(r, 40));
    const cap = await br.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    fs.writeFileSync(outPath, Buffer.from(cap.result.data, 'base64'));
    stylePaths.push(outPath);
  }
}

br.close();

// Build 3x4 Character Motion Kinematics Sheet (2880x1620)
const motionInputs = MOTION_MOMENTS.map(m => `-i "${path.join(SNAP_DIR, m.id + '.jpg')}"`).join(' ');
const motionSheetOut = path.join(ROOT, 'Character_Motion_Kinematics_Sheet_KB3_LU3.jpg');
execSync(
  `ffmpeg -y ${motionInputs} -filter_complex "xstack=inputs=12:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h3|w0_h0+h3|w0+w1_h0+h3|0_h0+h3+h6|w0_h0+h3+h6|w0+w1_h0+h3+h6,scale=2880:-1" -frames:v 1 -q:v 2 "${motionSheetOut}"`,
  { stdio: 'ignore' }
);
fs.copyFileSync(motionSheetOut, path.join(ARTIFACT_DIR, 'Character_Motion_Kinematics_Sheet_KB3_LU3.jpg'));

// Build 5x3 Style Comparison Grid (3200x1080)
const styleInputs = stylePaths.map(p => `-i "${p}"`).join(' ');
const styleSheetOut = path.join(ROOT, 'Style_Comparison_Grid_KB3_LU3.jpg');
execSync(
  `ffmpeg -y ${styleInputs} -filter_complex "xstack=inputs=15:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|w0+w1+w2+w3_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0|w0+w1+w2+w3_h0|0_h0+h5|w0_h0+h5|w0+w1_h0+h5|w0+w1+w2_h0+h5|w0+w1+w2+w3_h0+h5,scale=3200:-1" -frames:v 1 -q:v 2 "${styleSheetOut}"`,
  { stdio: 'ignore' }
);
fs.copyFileSync(styleSheetOut, path.join(ARTIFACT_DIR, 'Style_Comparison_Grid_KB3_LU3.jpg'));

console.log('Successfully generated Character_Motion_Kinematics_Sheet_KB3_LU3.jpg and Style_Comparison_Grid_KB3_LU3.jpg!');
