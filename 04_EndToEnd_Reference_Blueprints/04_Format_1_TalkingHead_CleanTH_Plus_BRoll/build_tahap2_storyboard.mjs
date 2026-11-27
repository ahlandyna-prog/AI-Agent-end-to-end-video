import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LU3_DIR = path.join(__dirname, '../CRM_Program_Interaksi_LU3');
const OUT_DIR = path.join(__dirname, 'snapshots_tahap2');
const RAW_TH_DIR = path.join(OUT_DIR, 'raw_th');
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. Extract the SVG Character Rig + Grainy-Gradient Engine from LU3 (lines 1..3882)
const lu3Master = fs.readFileSync(path.join(LU3_DIR, 'generate_lu3_master.mjs'), 'utf8');
const lu3Lines = lu3Master.split('\n');

const engineHeader = lu3Lines
  .slice(0, 3882)
  .join('\n')
  .replace(
    'Pemanfaatan CRM untuk Program Interaksi Pelanggan — Master Storyboard & Animasi (LU 3 · 17 Scene Metafora Kapal Pesiar)',
    'TC-271 L3 KB1 LU1 — Dari Analisis Kebutuhan Pelanggan Menuju Requirement Solusi CRM (Tahap 2 Corporate Office + SaaS-UI-Tour Engine)'
  )
  .replace('const W = 1920, H = 1080, DUR = 220.0;', 'const W = 1920, H = 1080, DUR = 160.0;');

const motionHelpers = lu3Lines.slice(8316, 8499).join('\n');
const scenesCode = fs.readFileSync(path.join(__dirname, 'scenes_tahap2_lu1.js'), 'utf8').replace(/`/g, "'");

const engineFooter = `
${motionHelpers}

/* ---------- Master Render Loop for Tahap 2 B-Roll Scenes ---------- */
function renderAt(t) {
  t = Math.max(0, Math.min(DUR, t));
  window.__T = t;
  const gk = Math.floor(t * 12);
  if (grainEl) {
    grainEl.style.transform = 'translate(' + ((gk * 37) % 40 - 20) + 'px, ' + ((gk * 61) % 40 - 20) + 'px)';
  }

  STAGES.forEach((st) => {
    const active = t >= st.startT - 0.05 && t < st.endT + 0.05;
    st.root.style.display = active ? 'block' : 'none';
    if (!active) return;
    const lt = t - st.startT;
    // Gentle cinematic dolly-in (1.00x -> 1.035x) across each 10s slot
    st.cam.x = 960;
    st.cam.y = 540;
    st.cam.z = 1.00 + clamp01(lt / 10.0) * 0.035;
    st.cam.ox = 0;
    st.cam.oy = 0;
    st.applyCam();
    if (st.tick) st.tick(t);
    updateReactTitlePills(t);
    updateCinematicLighting(t);
  });

  for (const rv of REVEALS) { revApply(rv, t); }
  for (const sw of TSWAPS) {
    let txt = sw.list[0][1];
    for (const e of sw.list) { if (t >= e[0]) txt = e[1]; }
    if (sw.el.textContent !== txt) sw.el.textContent = txt;
  }
  for (const ch of ALL_CHARS) { evaluateCharAt(ch, t); }
  for (const f of ANIMS) { f(t); }
  for (const grp of ALL_SILHOUETTES) {
    for (const it of grp.items) {
      const by = it.baseY + Math.sin(t * 2.6 + it.phase) * 4.5;
      const rot = Math.cos(t * 1.9 + it.phase) * 1.8;
      it.el.setAttribute('transform', 'translate(' + it.baseX.toFixed(1) + ',' + by.toFixed(1) + ') rotate(' + rot.toFixed(2) + ') scale(' + it.sc + ')');
    }
  }
}

const tl = gsap.timeline({ paused: true });
const proxy = { t: 0 };
tl.to(proxy, {
  t: DUR,
  duration: DUR,
  ease: 'none',
  onUpdate() { renderAt(proxy.t); }
}, 0);

window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t) {
    tl.pause(t, false);
    proxy.t = t;
    renderAt(t);
  },
  seekFrame(t) {
    this.seek(t);
    return Promise.resolve();
  }
};

document.fonts.ready.then(() => {
  renderAt(0);
  window.OPENER.ready = true;
});
</script>
</body>
</html>\`;

fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');
console.log('Generated broll_engine.html (' + html.length + ' bytes)');
`;

const genScriptPath = path.join(__dirname, '_gen_broll_html.mjs');
fs.writeFileSync(genScriptPath, engineHeader + '\n' + scenesCode + '\n' + engineFooter, 'utf8');
execFileSync('node', [genScriptPath], { stdio: 'inherit' });

async function openBrowser(url, w, h) {
  const udd = path.join(__dirname, '.chrome_profile_lu1');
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
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: h,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise((r) => setTimeout(r, 1200));
  return {
    send,
    close() {
      try {
        chrome.kill('SIGKILL');
      } catch (e) {}
      try {
        fs.rmSync(udd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      } catch (e) {}
    }
  };
}

// 2. Capture all 32 B-Roll Keyframes (B01..B16) unless --th-only is passed
if (!process.argv.includes('--th-only')) {
  const b = await openBrowser('file://' + encodeURI(path.join(__dirname, 'broll_engine.html')) + '?clean=1', 1920, 1080);

  const errRes = await b.send('Runtime.evaluate', { expression: 'JSON.stringify(window.__errs || [])', returnByValue: true });
  console.log('Runtime errors:', errRes.result.value);

  async function grab(t, file) {
    await b.send('Runtime.evaluate', { expression: 'window.OPENER.seekFrame(' + t + ')', awaitPromise: true });
    await new Promise((r) => setTimeout(r, 90));
    const shot = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    const buf = Buffer.from(shot.result.data, 'base64');
    fs.writeFileSync(path.join(OUT_DIR, file), buf);
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'lu1_' + file), buf);
  }

  const scenesArg = process.argv.find((a) => a.startsWith('--scenes='));
  const onlyScenes = scenesArg ? scenesArg.split('=')[1].split(',') : null;

  for (let idx = 0; idx < 16; idx++) {
    const code = 'B' + String(idx + 1).padStart(2, '0');
    if (onlyScenes && !onlyScenes.includes(code)) continue;
    const fnCode = code.toLowerCase();
    const tA = (idx * 10 + 2.2).toFixed(2);
    const tB = (idx * 10 + 7.5).toFixed(2);
    await grab(tA, fnCode + '_a.jpg');
    await grab(tB, fnCode + '_b.jpg');
    console.log('Captured', code, 'at tA=' + tA + 's, tB=' + tB + 's');
  }

  b.close();
}

// 2B. Render Talking Head Composite Keyframes:
// - Mode 'center-stabilo': Centered in frame over Talking Head subject with natural DoF + Typewriter Gaussian Blur + Stabilo/Text-BG (Hook Milestones)
// - Mode 'right-glow': Right side of frame with natural DoF + Typewriter Gaussian Blur + Color & Shadow/Glow contrast (Section Anchors)
// - Mode 'clean': Natural Talking Head presenter frame (no overlay text so the audience isn't forced to read text on every block)
const TH_OVERLAYS = [
  {
    code: 'th01',
    mode: 'center-stabilo',
    line1: 'Bukan kurang teknologi,',
    line2: 'tapi pemahaman pelanggan.',
    line2SharpLen: 11
  },
  {
    code: 'th02',
    mode: 'clean'
  },
  {
    code: 'th03',
    mode: 'center-stabilo',
    line1: 'Dari analisis kebutuhan',
    line2: 'menuju requirement CRM.',
    line2SharpLen: 11
  },
  {
    code: 'th04',
    mode: 'clean'
  },
  {
    code: 'th06',
    mode: 'right-glow',
    line1: 'Penggalian',
    line2: 'kebutuhan yang',
    line3: 'terstruktur.',
    line2SharpLen: 9
  },
  {
    code: 'th08',
    mode: 'clean'
  },
  {
    code: 'th13',
    mode: 'clean'
  },
  {
    code: 'th16',
    mode: 'right-glow',
    line1: 'Dari analisis gap',
    line2: 'menuju kebutuhan',
    line3: 'bisnis yang jelas.',
    line2SharpLen: 10
  },
  {
    code: 'th19',
    mode: 'clean'
  },
  {
    code: 'th22',
    mode: 'clean'
  },
  {
    code: 'th25',
    mode: 'center-stabilo',
    line1: 'Memberikan nilai nyata',
    line2: 'bagi pelanggan & organisasi.',
    line2SharpLen: 12
  }
];

function buildTypewriterChars(text, sharpLen, phase, isRightGlow = false) {
  if (phase === 'B') {
    return `<span class="tw-done">${text}</span>`;
  }
  const chars = [...text];
  let out = '';
  const limit = Math.min(chars.length, sharpLen + 3);
  for (let i = 0; i < limit; i++) {
    const ch = chars[i] === ' ' ? '&nbsp;' : chars[i];
    if (i < sharpLen) {
      out += `<span class="ch-sharp">${ch}</span>`;
    } else if (i === sharpLen) {
      out += `<span class="ch-blur1">${ch}</span>`;
    } else if (i === sharpLen + 1) {
      out += `<span class="ch-blur2">${ch}</span>`;
    } else if (i === sharpLen + 2) {
      out += `<span class="ch-blur3">${ch}</span>`;
    }
  }
  out += `<span class="tw-caret">|</span>`;
  return out;
}

const thOverlayHtml = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<style>
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Medium.ttf');font-weight:500}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-ExtraBold.ttf');font-weight:800}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1920px;height:1080px;overflow:hidden;background:#0E1329;font-family:'Poppins',sans-serif}
#frame{position:relative;width:1920px;height:1080px;overflow:hidden}

/* Base Talking Head Video */
.vid-sharp{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;transform-origin:50% 42%}
.vid-sharp.phase-a{transform:scale(1.00)}
.vid-sharp.phase-b{transform:scale(1.035)}

/* Mode 1: Center-Stabilo Natural Shallow DoF over Subject */
.vid-center-dof{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;transform-origin:50% 42%}
.vid-center-dof.phase-a{filter:blur(3.2px) brightness(0.88) contrast(1.02);transform:scale(1.01)}
.vid-center-dof.phase-b{filter:blur(4.8px) brightness(0.84) contrast(1.04);transform:scale(1.038)}
.center-vignette{position:absolute;inset:0;background:radial-gradient(ellipse 52% 26% at 50% 50%, rgba(20,27,61,0.22) 0%, rgba(20,27,61,0) 100%);pointer-events:none}

.center-stage{position:absolute;left:50%;top:50%;transform:translate(-50%, -50%);width:1560px;text-align:center;z-index:10}
.headline-stack{display:inline-flex;flex-direction:column;align-items:center;gap:14px}
.line1-pill{display:inline-block;padding:6px 26px;border-radius:10px;background:rgba(31,40,85,0.82);box-shadow:0 10px 28px rgba(14,19,41,0.32);font-size:52px;font-weight:700;line-height:1.18;letter-spacing:-0.018em;color:#FDFEFE}
.stabilo-box{display:inline-block;padding:6px 28px;border-radius:10px;background:linear-gradient(90deg, rgba(39,150,163,0.94) 0%, rgba(52,175,188,0.92) 100%);box-shadow:0 12px 30px rgba(20,27,61,0.36);font-size:56px;font-weight:800;line-height:1.18;letter-spacing:-0.02em;color:#FDFEFE}

/* Mode 2: Right-Side Natural Typewriter + Color & Shadow/Glow Contrast (No dark wall, no extra texts/bars) */
.vid-right-dof{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;transform-origin:50% 42%;-webkit-mask-image:linear-gradient(270deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.75) 28%, rgba(0,0,0,0) 46%)}
.vid-right-dof.phase-a{filter:blur(4.5px) brightness(0.86);transform:scale(1.01)}
.vid-right-dof.phase-b{filter:blur(7.0px) brightness(0.82);transform:scale(1.04)}

.right-stage{position:absolute;left:1185px;top:50%;transform:translateY(-50%);width:650px;text-align:left;z-index:10}
.right-stack{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.rg-line1{font-size:54px;font-weight:800;line-height:1.08;letter-spacing:-0.02em;color:#FDFEFE;text-shadow:0 4px 18px rgba(20,27,61,0.92), 0 2px 6px rgba(20,27,61,0.85), 0 0 28px rgba(31,40,85,0.75)}
.rg-line2{display:inline-block;padding:4px 20px;border-radius:9px;background:rgba(31,40,85,0.84);border-left:5px solid #5CE1E6;box-shadow:0 10px 26px rgba(20,27,61,0.52), 0 0 24px rgba(92,225,230,0.28);font-size:52px;font-style:italic;font-weight:700;line-height:1.14;letter-spacing:-0.015em;color:#5CE1E6}
.rg-line3{font-size:54px;font-weight:800;line-height:1.08;letter-spacing:-0.02em;color:#FDFEFE;text-shadow:0 4px 18px rgba(20,27,61,0.92), 0 2px 6px rgba(20,27,61,0.85), 0 0 28px rgba(31,40,85,0.75)}
.rg-line3.phase-a{filter:blur(6.5px);opacity:0.32;transform:translateY(6px)}
.rg-line3.phase-b{filter:blur(0px);opacity:1;transform:translateY(0)}

/* Typewriter + Gaussian Blur Character States */
.ch-sharp{display:inline-block;filter:blur(0px);opacity:1}
.ch-blur1{display:inline-block;filter:blur(2.2px);opacity:0.92;transform:translateY(2px)}
.ch-blur2{display:inline-block;filter:blur(5.0px);opacity:0.68;transform:translateY(4px) scale(1.04)}
.ch-blur3{display:inline-block;filter:blur(8.5px);opacity:0.42;transform:translateY(7px) scale(1.08)}
.tw-caret{display:inline-block;font-style:normal;font-weight:400;color:#FDFEFE;margin-left:3px;text-shadow:0 0 12px #5CE1E6}
.tw-done{filter:blur(0px)}
</style>
</head>
<body>
<div id="frame"></div>
<script>
window.renderTH = function(cfg, phase) {
  const phCls = phase === 'A' ? 'phase-a' : 'phase-b';
  const imgSrc = 'snapshots_tahap2/raw_th/' + cfg.code + '_' + phase.toLowerCase() + '.jpg';
  let html = '';

  if (cfg.mode === 'clean') {
    html = \`
      <img class="vid-sharp \${phCls}" src="\${imgSrc}">
    \`;
  } else if (cfg.mode === 'right-glow') {
    html = \`
      <img class="vid-sharp \${phCls}" src="\${imgSrc}">
      <img class="vid-right-dof \${phCls}" src="\${imgSrc}">
      <div class="right-stage">
        <div class="right-stack">
          <div class="rg-line1">\${cfg.line1}</div>
          <div class="rg-line2">\${cfg.line2Html}</div>
          <div class="rg-line3 \${phCls}">\${cfg.line3}</div>
        </div>
      </div>
    \`;
  } else {
    html = \`
      <img class="vid-center-dof \${phCls}" src="\${imgSrc}">
      <div class="center-vignette"></div>
      <div class="center-stage">
        <div class="headline-stack">
          <div class="line1-pill \${phCls}">\${cfg.line1}</div>
          <div class="stabilo-box">\${cfg.line2Html}</div>
        </div>
      </div>
    \`;
  }
  document.getElementById('frame').innerHTML = html;
  const imgs = [...document.querySelectorAll('img')];
  return Promise.all(imgs.map(im => im.complete ? Promise.resolve() : new Promise(r => { im.onload = r; im.onerror = r; })));
};
</script>
</body>
</html>`;

const thEnginePath = path.join(__dirname, '_th_overlay_engine.html');
fs.writeFileSync(thEnginePath, thOverlayHtml, 'utf8');

const tb = await openBrowser('file://' + encodeURI(thEnginePath), 1920, 1080);
for (const item of TH_OVERLAYS) {
  for (const phase of ['A', 'B']) {
    const payload = {
      ...item,
      line2Html: item.line2 ? buildTypewriterChars(item.line2, item.line2SharpLen, phase, item.mode === 'right-glow') : ''
    };
    await tb.send('Runtime.evaluate', {
      expression: `window.renderTH(${JSON.stringify(payload)}, ${JSON.stringify(phase)})`,
      awaitPromise: true
    });
    await new Promise((r) => setTimeout(r, 90));
    const shot = await tb.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    const buf = Buffer.from(shot.result.data, 'base64');
    const file = `${item.code}_${phase.toLowerCase()}.jpg`;
    fs.writeFileSync(path.join(OUT_DIR, file), buf);
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'lu1_' + file), buf);
  }
  console.log('Rendered Talking Head + Vintage-Sketch Poppins + DoF Overlay:', item.code.toUpperCase());
}
tb.close();

// 3. Full 27-Block Final Video Master Timeline (Interleaving Talking Head + Office Animation + Stock Footage)
const FULL_BLOCKS = [
  {
    blockNo: 'BLOK 01',
    code: 'TH01',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:00.00 – 00:06.15 (6,15 dtk)',
    context: 'Pembuka utama video (Hook): Avatar presenter berbicara sinkron 100% ditemani overlay teks gaya Vintage-Sketch (font Poppins) di sisi kiri dengan efek Typewriter + Gaussian Blur & Depth of Field (DoF).',
    title: 'Pembuka: Tantangan Organisasi — "Bukan Kurang Teknologi, Tapi Pemahaman"',
    vo: '"Dalam banyak organisasi, tantangan terbesar dalam mengelola pelanggan bukanlah kurangnya teknologi, melainkan kurangnya pemahaman yang jelas tentang apa yang sebenarnya dibutuhkan pelanggan."',
    story: 'Presenter menyapa audiens di tengah frame (fokus tajam). Di sisi kiri, latar belakang kantor dibuat shallow Depth-of-Field (blur lembut) dengan watermark DoF "01" dan tipografi Vintage-Sketch ber-font Poppins ("BAB I · AKAR TANTANGAN CRM / Bukan kurang teknologi, tapi pemahaman") yang muncul dengan perpaduan Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF & Slow Push-In (1.00x → 1.038x) menjaga safe margin bawah (y=850..1080) bersih untuk caption.'
  },
  {
    blockNo: 'BLOK 02',
    code: 'TH02',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:06.15 – 00:10.50 (4,35 dtk)',
    context: 'Menampilkan paruh pertama Shot 2 saat artikulasi bibir presenter sangat sinkron sebelum jeda napas di detik 00:10.50, diperkuat motion teks Vintage-Sketch Poppins di sisi kanan.',
    title: 'Pertanyaan Kunci: Menerjemahkan Karakter, Perilaku & Preferensi Pelanggan',
    vo: '"Pelanggan memiliki karakter, perilaku, dan preferensi yang beragam serta terus berkembang. Pertanyaannya adalah: bagaimana kita menerjemahkan pemahaman tersebut..."',
    story: 'Di sisi kanan presenter, bidang Depth-of-Field menampilkan tipografi Vintage-Sketch Poppins ("PERTANYAAN KUNCI · LU 01 / Karakter, perilaku & preferensi") dengan efek ketikan Typewriter yang bertransisi dari Gaussian Blur menjadi fokus tajam.',
    cam: 'Rack-Focus DoF di sisi kanan & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 03',
    code: 'B01',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '00:10.50 – 00:15.28 (4,78 dtk)',
    context: 'Masuk tepat di 00:10.50 untuk mengakali jeda bibir Shot 2 (00:10.50–00:15.28) dengan metafora cerita aktivitas perkantoran (tanpa infografis data).',
    title: 'Metafora Kantor (Open Workspace): Meja Kerja Kewalahan Fitur Pasar vs Blueprint Solusi Tepat Guna',
    vo: '"...menjadi solusi CRM yang benar-benar sesuai dengan kebutuhan organisasi, bukan sekadar mengikuti fitur yang sedang populer di pasar?"',
    story: 'Di Open Workspace kantor (rekan-rekan kerja aktif di meja belakang), staf di kiri tampak kewalahan tertimbun tumpukan kotak "Fitur Populer Pasar (Ikut Tren)" yang rumit, sementara di kanan Host Utama Raka bersama rekan analis mengaktifkan meja kerja "Solusi CRM Sesuai Kebutuhan" dengan highlight tombol aktif (tanpa efek wave kursor).',
    cam: 'Dolly-in halus (1.00x → 1.035x) dengan safe margin bawah (y=850..1080) bersih untuk caption.'
  },
  {
    blockNo: 'BLOK 04',
    code: 'TH03',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:15.28 – 00:22.65 (7,37 dtk)',
    context: 'Kembali ke presenter pada awal kalimat baru ("Pada bagian ini...") dengan lip-sync presisi dan motion teks Vintage-Sketch Poppins di sisi kiri.',
    title: 'Tujuan Pembelajaran: Dari Analisis Kebutuhan Menuju Rumusan Requirement CRM',
    vo: '"Pada bagian ini, kita akan mempelajari bagaimana analisis kebutuhan pelanggan menjadi dasar dalam merumuskan requirement solusi CRM."',
    story: 'Presenter menjelaskan tujuan modul ditemani overlay Vintage-Sketch ber-font Poppins ("TUJUAN MODUL · TC-271 LEVEL 3 / Dari analisis menuju rumusan requirement") yang mengetik dengan efek Gaussian Blur di atas bokeh Depth-of-Field.',
    cam: 'Rack-Focus DoF di sisi kiri & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 05',
    code: 'TH04',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:22.65 – 00:27.00 (4,35 dtk)',
    context: 'Menampilkan bagian aktif Shot 4 (00:22.65–00:27.00) sebelum bibir avatar berhenti berbicara di 00:27.00, disertai tipografi 3 dimensi pemahaman pelanggan.',
    title: 'Langkah Awal: Pola Interaksi, Pilihan Kanal & Ekspektasi Layanan',
    vo: '"Langkah pertama dalam merancang solusi CRM adalah memahami pelanggan secara menyeluruh. Hal ini mencakup bagaimana pelanggan berinteraksi dengan organisasi, kanal komunikasi apa yang mereka pilih, serta ekspektasi mereka terhadap kualitas layanan."',
    story: 'Sisi kanan frame menampilkan layer Depth-of-Field dengan watermark "360°" dan teks Vintage-Sketch Poppins ("Pola interaksi, pilihan kanal & ekspektasi") yang muncul bertahap melalui Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kanan & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 06',
    code: 'B02',
    type: 'STOCK FOOTAGE #1 + INFOGRAFIS DATA (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '00:27.00 – 00:30.52 (3,52 dtk)',
    context: 'Masuk tepat di 00:27.00 untuk menutupi ekor Shot 4 sekaligus menampilkan Infografis Data #1 karena narasi secara eksplisit membahas validasi berbasis data.',
    title: 'Stock Footage Perkantoran #1 + Infografis Data SaaS-UI-Tour: Validasi Berbasis Data (98.4%) vs Asumsi',
    vo: '"Pemahaman ini harus berbasis data dan divalidasi secara sistematis, bukan sekadar asumsi internal."',
    story: 'Live-action footage analis data di kantor modern dipadukan dengan infografis data SaaS-UI-Tour "Indeks Validasi Kebutuhan Berbasis Data 98.4% ▲ Teruji Data" di kiri dan panel perbandingan "Berbasis Fakta Data vs Asumsi Internal" di kanan (dengan highlight tombol aktif tanpa wave kursor).',
    cam: 'Ken Burns pan-zoom lembut (1.01x → 1.06x) dengan safe margin bawah bersih.'
  },
  {
    blockNo: 'BLOK 07',
    code: 'B03',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '00:30.52 – 00:46.84 (16,32 dtk)',
    context: 'Menjembatani alur cerita antara Shot 4 menuju Shot 6 dengan metafora aktivitas di Ruang Rapat Strategi Kantor (War-Room).',
    title: 'Metafora Kantor (Strategy War-Room): Bengkel Translasi Wawasan Pelanggan Menjadi Blueprint Sistem CRM',
    vo: '"Namun, memahami kebutuhan pelanggan saja belum cukup. Temuan dari analisis perilaku dan preferensi pelanggan perlu diterjemahkan menjadi kebutuhan bisnis dan sistem yang jelas, agar solusi CRM yang dirancang benar-benar relevan dan dapat diimplementasikan."',
    story: 'Di Strategy War-Room kantor, rekan analis di kiri mengumpulkan catatan perilaku & suara pelanggan di papan kaca, lalu Host Utama Raka di tengah mengoperasikan "Meja Arsitek Translasi Bisnis & Sistem" hingga rekan produk di kanan memegang Blueprint Solusi CRM Siap Implementasi.',
    cam: 'Dolly-in terukur menyusuri alur kerja 3 karakter di ruang strategi kantor.'
  },
  {
    blockNo: 'BLOK 08',
    code: 'TH06',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:46.84 – 00:57.12 (10,28 dtk)',
    context: 'Kembali ke presenter untuk menjelaskan pentingnya proses penggalian kebutuhan (requirement elicitation) dengan overlay Vintage-Sketch Poppins.',
    title: 'Pentingnya Proses Penggalian Kebutuhan (Requirement Elicitation) Secara Terstruktur',
    vo: '"Untuk menerjemahkan wawasan pelanggan menjadi kebutuhan yang terstruktur, organisasi perlu melakukan proses penggalian kebutuhan secara tepat."',
    story: 'Presenter berbicara di ruang kantor dengan layer Depth-of-Field di sisi kanan yang menampilkan watermark "VOC" dan tipografi Vintage-Sketch Poppins ("Wawasan jadi kebutuhan yang terstruktur") beranimasi Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kanan & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 09',
    code: 'TH08',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '00:57.12 – 01:00.85 (3,73 dtk)',
    context: 'Menampilkan pengantar Shot 8 sebelum dipotong ke animasi di 01:00.85 guna menghindari pengulangan gerak bibir avatar.',
    title: 'Prinsip Kerja: Penggalian Kebutuhan Tidak Bisa Dilakukan Secara Acak',
    vo: '"Dalam praktiknya, penggalian kebutuhan tidak bisa dilakukan secara acak..."',
    story: 'Di sisi kiri presenter, overlay Vintage-Sketch Poppins ("PRINSIP KERJA · ANTI-ACAK / Tidak bisa dilakukan secara acak") muncul dengan efek Typewriter + Gaussian Blur di atas bidang bokeh Depth-of-Field.',
    cam: 'Rack-Focus DoF di sisi kiri & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 10',
    code: 'B04',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '01:00.85 – 01:10.40 (9,55 dtk)',
    context: 'Menutupi paruh kedua Shot 8 sekaligus memvisualisasikan 3 Teknik Penggalian Kebutuhan melalui 3 zona ruangan kantor yang aktif.',
    title: 'Metafora Kantor (3 Ruangan Divisi): Ruang Wawancara, Lantai Observasi Layanan & Studio Journey',
    vo: '"...organisasi perlu melakukan penggalian kebutuhan secara sistematis. Beberapa teknik yang umum digunakan antara lain wawancara stakeholder, observasi proses layanan, serta pemetaan perjalanan pelanggan."',
    story: 'Layar menampilkan 3 zona ruangan kantor yang hidup secara berurutan: (01) Ruang Rapat Wawancara Stakeholder tempat dua karakter berdiskusi, (02) Lantai Observasi Layanan tempat Host Utama Raka mengamati agen CS ber-headset, dan (03) Studio Pemetaan Customer Journey.',
    cam: 'Dolly-in halus menyorot aktivitas 3 ruangan kantor dari kiri ke kanan.'
  },
  {
    blockNo: 'BLOK 11',
    code: 'B05',
    type: 'STOCK FOOTAGE + MOTION VISUAL (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '01:10.40 – 01:18.60 (8,20 dtk)',
    context: 'Memvisualisasikan secara nyata aktivitas Teknik 01 (Wawancara Stakeholder) di ruang rapat kantor dengan metafora catatan suara lapangan (tanpa grafik angka).',
    title: 'Stock Footage Perkantoran #2 + Papan Catatan Wawancara Tim Sales, CS & Operasional',
    vo: '"Melalui wawancara dengan tim sales, customer service, dan operasional, kita dapat memahami kendala nyata dalam melayani pelanggan."',
    story: 'Footage diskusi lintas divisi di kantor dipadukan dengan papan visual SaaS-UI-Tour berisi 3 kartu kutipan kendala nyata dari Tim Sales, Tim Customer Service, dan Tim Operasional yang terhubung ke titik temu "Akar Kendala Layanan Teridentifikasi".',
    cam: 'Ken Burns zoom-in lembut pada diskusi tim kantor.'
  },
  {
    blockNo: 'BLOK 12',
    code: 'B06',
    type: 'ANIMASI KANTOR · RAKA + KACA PEMBESAR (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '01:18.60 – 01:25.25 (6,65 dtk)',
    context: 'Memvisualisasikan Teknik 02 & 03 di lantai CX Command Center kantor, di mana kaca pembesar ter-parent langsung pada tangan kanan Host Utama Raka.',
    title: 'Metafora Kantor (CX Command Floor): Raka Memegang Kaca Pembesar Menemukan Simpul Antrean Layanan',
    vo: '"Sementara itu, observasi proses dan pemetaan customer journey membantu mengidentifikasi titik friksi yang berdampak langsung pada pengalaman pelanggan."',
    story: 'Di lantai kantor CX Command Center, Host Utama Raka memegang kaca pembesar (ter-parent langsung di telapak tangan kanan Raka) mengamati meja agen CS yang kewalahan oleh tumpukan tiket merah dan memeriksa Peta Customer Journey hingga titik friksi pada tahap "03 Keluhan & Tiket" terdeteksi jelas.',
    cam: 'Dolly-in fokus ke tangan Raka yang memegang kaca pembesar & titik friksi Customer Journey.'
  },
  {
    blockNo: 'BLOK 13',
    code: 'B07',
    type: 'STOCK FOOTAGE + MOTION VISUAL (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '01:25.25 – 01:32.33 (7,08 dtk)',
    context: 'Menutup rangkaian 3 teknik penggalian kebutuhan dengan metafora penyatuan sudut pandang lintas ruangan kantor.',
    title: 'Stock Footage Perkantoran #3 + Metafora Penyatuan Perspektif Lintas Divisi (Bukan Silo Sempit)',
    vo: '"Pendekatan ini memastikan bahwa kebutuhan yang dirumuskan mencerminkan kondisi aktual di lapangan, bukan hanya perspektif satu bagian organisasi."',
    story: 'Footage kolaborasi di kantor dengan visual perbandingan "Kacamata Silo Sempit (1 Bagian Saja)" vs "Lensa Panorama Lintas Ruang Kantor (Sales + CS + Operasional + IT Menyatu)" yang menghasilkan rumusan kondisi aktual lapangan.',
    cam: 'Ken Burns tracking halus dari kiri ke kanan.'
  },
  {
    blockNo: 'BLOK 14',
    code: 'TH13',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '01:32.33 – 01:37.54 (5,21 dtk)',
    context: 'Presenter mengantarkan masuknya pembahasan studi kasus konkret dengan overlay teks Vintage-Sketch Poppins di sisi kiri.',
    title: 'Pengantar Studi Kasus: Simulasi Nyata Translasi Analisis Menjadi Kebutuhan Bisnis',
    vo: '"Untuk memahami bagaimana proses ini bekerja secara nyata, mari kita lihat sebuah contoh sederhana."',
    story: 'Presenter mengajak audiens menyimak contoh kasus ditemani bidang Depth-of-Field di kiri yang menampilkan watermark "CASE" dan tipografi Vintage-Sketch Poppins ("Studi kasus: translasi nyata di lapangan") beranimasi Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kiri & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 15',
    code: 'B08',
    type: 'ANIMASI KANTOR · SCENE B08 DIPERTAHANKAN (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '01:37.54 – 01:44.50 (6,96 dtk)',
    context: 'Mempertahankan 100% tata letak & aset Scene B08 Keyframe B sesuai instruksi user (merupakan scene data preferensi kanal), hanya mengubah latar belakang menjadi lingkungan perkantoran.',
    title: 'Studi Kasus Bagian 1 (Dipertahankan di Lingkungan Kantor): Preferensi WhatsApp 78% & Balasan < 1 Menit',
    vo: '"Misalnya, hasil analisis menunjukkan pelanggan menginginkan komunikasi yang lebih cepat dan relevan, dengan preferensi tinggi terhadap kanal pesan singkat seperti WhatsApp."',
    story: 'Berlatar Open Workspace perkantoran modern dengan rekan-rekan kerja aktif, komposisi ikonik Scene B08 dipertahankan utuh: kartu kiri "TEMUAN ANALISIS PREFERENSI KANAL (WhatsApp 78%, Email 14%, Telepon 8%)", karakter pelanggan memegang smartphone di tengah bersama Host Utama Raka, serta kartu simulasi chat "PREFERENSI UTAMA: WHATSAPP (< 1 Menit)" di kanan.',
    cam: 'Medium-Wide Shot dengan reveal kartu simulasi chat WhatsApp di kanan & safe margin bawah bersih.'
  },
  {
    blockNo: 'BLOK 16',
    code: 'B09',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '01:44.50 – 01:52.71 (8,21 dtk)',
    context: 'Melanjutkan studi kasus ke tahap Analisis Gap dengan metafora cerita antara Meja Kerja Manual (As-Is) dan Meja Terintegrasi (To-Be) di kantor.',
    title: 'Studi Kasus Bagian 2: Metafora Jurang Meja Kerja Manual (As-Is) vs Jembatan Analisis Gap Menuju To-Be',
    vo: '"Langkah berikutnya adalah mengidentifikasi gap antara kebutuhan tersebut dan kondisi saat ini, misalnya sistem belum terintegrasi dengan kanal pesan atau proses tindak lanjut masih manual."',
    story: 'Di ruang kerja strategi kantor, staf di meja kiri (As-Is) tampak kerepotan dengan kabel pesan terputus & map kertas manual, sedangkan staf di meja kanan (To-Be) melayani chat WhatsApp secara instan. Pada Keyframe B, Host Utama Raka memasang "Jembatan Analisis Gap" yang menghubungkan kedua sisi.',
    cam: 'Dolly-in simetris menyorot pemasangan jembatan Analisis Gap di tengah ruangan kantor.'
  },
  {
    blockNo: 'BLOK 17',
    code: 'TH16',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '01:52.71 – 01:58.24 (5,53 dtk)',
    context: 'Presenter menjelaskan bagaimana temuan dan gap dirumuskan menjadi kebutuhan bisnis dengan overlay Vintage-Sketch Poppins di sisi kanan.',
    title: 'Merumuskan Kebutuhan Bisnis yang Jelas dari Hasil Analisis Gap',
    vo: '"Dari temuan dan gap ini, organisasi kemudian dapat merumuskan kebutuhan bisnis yang jelas,"',
    story: 'Presenter berbicara di depan ruang kaca kantor sementara sisi kanan menampilkan efek Depth-of-Field dengan watermark "GAP" dan tipografi Vintage-Sketch Poppins ("Dari gap menuju kebutuhan bisnis yang jelas") yang mengetik melalui Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kanan & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 18',
    code: 'B10',
    type: 'STOCK FOOTAGE + MOTION VISUAL (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '01:58.24 – 02:02.40 (4,16 dtk)',
    context: 'Memvisualisasikan kebutuhan bisnis pertama dengan metafora penyatuan aliran pesan berbagai kanal ke satu layar kerja kantor.',
    title: 'Stock Footage Perkantoran #4 + Metafora Corong Penyatuan Kanal Komunikasi ke Satu Layar CRM',
    vo: '"seperti integrasi kanal komunikasi pelanggan ke dalam satu platform CRM,"',
    story: 'Footage ruang kerja tim IT/operasional kantor dipadukan dengan metafora visual corong konvergensi yang menyatukan aliran pesan WhatsApp, Email, Call Center, dan Aplikasi ke dalam satu Workspace CRM Terpadu di meja agen.',
    cam: 'Ken Burns zoom-in lembut.'
  },
  {
    blockNo: 'BLOK 19',
    code: 'B11',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '02:02.40 – 02:10.33 (7,93 dtk)',
    context: 'Memvisualisasikan kebutuhan bisnis kedua & ketiga melalui aktivitas nyata agen layanan dan Host Utama Raka di lantai kantor CX.',
    title: 'Metafora Kantor (CX Command Floor): Pencatatan Riwayat Otomatis & Kemudahan Akses Agen Layanan',
    vo: '"pencatatan otomatis riwayat interaksi, serta kemudahan akses informasi pelanggan oleh tim layanan. Dengan cara ini, wawasan pelanggan berubah menjadi arah pengembangan yang konkret."',
    story: 'Di lantai kerja CX kantor, agen CS ber-headset melayani pelanggan dengan tenang karena setiap percakapan otomatis tersusun ke dalam Laci Digital Timeline Riwayat, sementara Host Utama Raka di kanan mengaktifkan layar profil 360° yang mudah diakses dalam satu klik (dengan highlight tombol aktif tanpa wave kursor).',
    cam: 'Dolly-in halus menyusuri kolaborasi agen layanan & Host Utama Raka.'
  },
  {
    blockNo: 'BLOK 20',
    code: 'TH19',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '02:10.33 – 02:16.70 (6,37 dtk)',
    context: 'Presenter memperkenalkan 2 kategori utama requirement CRM dengan overlay teks Vintage-Sketch Poppins di sisi kiri.',
    title: 'Dua Kategori Utama Requirement CRM: Functional & Non-Functional Requirement',
    vo: '"Dalam perancangan solusi CRM, kebutuhan yang telah dirumuskan biasanya dibagi menjadi dua kategori utama, yaitu functional requirement dan non-functional requirement."',
    story: 'Di sisi kiri presenter, layer Depth-of-Field menampilkan watermark "2X" dan tipografi Vintage-Sketch Poppins ("Functional & non-functional requirement") yang muncul dengan efek Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kiri & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 21',
    code: 'B12',
    type: 'ANIMASI KANTOR + INFOGRAFIS DATA FUNGSI (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '02:16.70 – 02:23.59 (6,89 dtk)',
    context: 'Memvisualisasikan Kategori 01 (Functional Requirement) di ruang arsitektur kantor bersama Host Utama Raka dan matriks 4 modul fungsi sistem.',
    title: 'Metafora Kantor & Infografis Spesifikasi: 4 Modul Inti Functional Requirement CRM',
    vo: '"Functional requirement menjelaskan fitur atau fungsi spesifik yang harus dimiliki sistem, seperti manajemen data pelanggan, integrasi omnichannel, otomatisasi kampanye, atau pelaporan kinerja."',
    story: 'Di ruang kerja arsitektur sistem kantor (dengan staf pengembang aktif di latar belakang), Host Utama Raka menyalakan konsol spesifikasi "Functional Requirement" di kiri (Keyframe A), lalu menampilkan matriks 4 modul fungsi inti CRM di kanan: Manajemen Data, Integrasi Omnichannel, Otomatisasi Kampanye, dan Pelaporan Kinerja (Keyframe B).',
    cam: 'Wide-Medium Shot dengan pop-up berurutan 4 modul fungsional.'
  },
  {
    blockNo: 'BLOK 22',
    code: 'B13',
    type: 'STOCK FOOTAGE + MOTION VISUAL (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '02:23.59 – 02:27.20 (3,61 dtk)',
    context: 'Transisi sinematik menuju Kategori 02 (Non-Functional Requirement) dengan metafora fondasi penopang gedung operasional kantor.',
    title: 'Stock Footage Perkantoran #5 + Metafora Fondasi Kualitas Operasional Sistem (Non-Functional)',
    vo: '"Sementara itu, non-functional requirement berkaitan dengan kualitas operasional sistem,"',
    story: 'Footage ruang pemantauan server/operasional kantor dipadukan dengan visual metafora Pilar Penopang Operasional Sistem yang menjaga seluruh aktivitas layanan harian tetap stabil, cepat, dan aman.',
    cam: 'Ken Burns pan-zoom pada layar operasional kantor.'
  },
  {
    blockNo: 'BLOK 23',
    code: 'B14',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '02:27.20 – 02:30.82 (3,62 dtk)',
    context: 'Merinci 4 kualitas Non-Functional Requirement melalui aktivitas nyata 4 stasiun kerja di Ruang IT & Operasional Kantor.',
    title: 'Metafora Kantor (IT Architecture Lab): Perisai Keamanan, Kecepatan Akses, UX Ramah & Konektor API',
    vo: '"seperti keamanan data, kecepatan akses, kemudahan penggunaan, dan kemampuan integrasi dengan sistem lain."',
    story: 'Di IT Architecture Lab kantor, Host Utama Raka memandu 4 visual metafora operasional yang sedang bekerja: (01) Brankas Perisai Keamanan Data Pelanggan, (02) Jalur Kilat Kecepatan Akses Agen, (03) Antarmuka Ramah yang Mudah Digunakan Staf, dan (04) Jembatan Konektor Integrasi Antar-Sistem.',
    cam: 'Dolly-in simetris menyorot keempat stasiun kerja kualitas sistem di kantor.'
  },
  {
    blockNo: 'BLOK 24',
    code: 'TH22',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '02:30.82 – 02:33.75 (2,93 dtk)',
    context: 'Menampilkan kalimat pertama Shot 22 yang lip-sync-nya sangat presisi ("Kedua kategori ini sama pentingnya.") dengan overlay Vintage-Sketch Poppins di kanan.',
    title: 'Penegasan Eksekutif: Kesetaraan Pentingnya Functional & Non-Functional Requirement',
    vo: '"Kedua kategori ini sama pentingnya."',
    story: 'Presenter menegaskan kesetaraan kedua pilar ditemani efek Depth-of-Field di sisi kanan dengan watermark "50:50" dan tipografi Vintage-Sketch Poppins ("Kedua kategori sama-sama pentingnya") beranimasi Typewriter + Gaussian Blur.',
    cam: 'Rack-Focus DoF di sisi kanan & Push-In halus (1.00x → 1.038x).'
  },
  {
    blockNo: 'BLOK 25',
    code: 'B15',
    type: 'ANIMASI KANTOR · VISUAL CERITA (40%)',
    badgeCol: '#2796A3',
    badgeBorder: '#FDFEFE',
    time: '02:33.75 – 02:44.47 (10,72 dtk)',
    context: 'Masuk tepat di 02:33.75 untuk menutupi selip kalimat kedua pada bibir Shot 22 sekaligus menampilkan metafora Neraca Keseimbangan di ruang rapat kantor.',
    title: 'Metafora Kantor (Strategy War-Room): Neraca Keseimbangan Kelengkapan Fitur vs Kualitas Sistem & Informasi',
    vo: '"Kesuksesan implementasi CRM tidak hanya ditentukan oleh kelengkapan fitur, tetapi juga oleh kualitas sistem dan informasi yang menopang penggunaannya sehari-hari."',
    story: 'Di ruang rapat strategi kantor, Host Utama Raka bersama rekan kerja dari tim Bisnis (kiri) dan tim IT (kanan) menyeimbangkan Neraca Arsitektur CRM: lengan kiri menopang "Kelengkapan Fitur (Functional)" dan lengan kanan menopang "Kualitas Sistem & Informasi (Non-Functional)" hingga terkunci seimbang.',
    cam: 'Dolly-in fokus ke neraca keseimbangan di tengah ruang rapat kantor.'
  },
  {
    blockNo: 'BLOK 26',
    code: 'B16',
    type: 'STOCK FOOTAGE + MOTION VISUAL (20%)',
    badgeCol: '#2B376E',
    badgeBorder: '#5CE1E6',
    time: '02:44.47 – 02:56.40 (11,93 dtk)',
    context: 'Rangkuman visual perjalanan end-to-end di kantor sebelum video ditutup secara hangat oleh presenter pada Blok 27.',
    title: 'Stock Footage Perkantoran #6 + Metafora Peta Jalan End-to-End Menuju Solusi CRM Siap Implementasi',
    vo: '"Melalui proses yang terstruktur dari analisis pelanggan hingga perumusan requirement, organisasi memiliki dasar yang kuat untuk merancang solusi CRM yang tepat sasaran dan siap diimplementasikan."',
    story: 'Footage tim eksekutif di ruang rapat kantor menyepakati cetak biru strategi, dilengkapi visual Peta Jalan 3 Tonggak ("1. Analisis Perilaku & Kebutuhan → 2. Penggalian & Analisis Gap → 3. Rumusan Requirement Solusi CRM Siap Implementasi").',
    cam: 'Ken Burns zoom-in sinematik menuju penutupan Talking Head.'
  },
  {
    blockNo: 'BLOK 27',
    code: 'TH25',
    type: 'TALKING HEAD + VINTAGE-SKETCH DOF (40%)',
    badgeCol: '#1F2855',
    badgeBorder: '#5CE1E6',
    time: '02:56.40 – 03:00.12 (3,72 dtk)',
    context: 'Penutupan resmi video pembelajaran oleh presenter dengan lip-sync natural hingga akhir durasi 03:00.12 dan overlay Vintage-Sketch Poppins di sisi kiri.',
    title: 'Penutup Pembelajaran: Solusi CRM yang Memberikan Nilai Nyata bagi Pelanggan & Organisasi',
    vo: '"Dengan demikian, solusi CRM yang dibangun benar-benar mampu memberikan nilai nyata bagi pelanggan maupun organisasi."',
    story: 'Presenter menutup materi pembelajaran dengan senyum profesional di ruang kantor sementara sisi kiri menampilkan bidang Depth-of-Field dengan watermark "VALUE" dan teks Vintage-Sketch Poppins ("Memberikan nilai nyata bagi organisasi") yang bertransisi dari Typewriter + Gaussian Blur menjadi fokus tajam.',
    cam: 'Rack-Focus DoF di sisi kiri & Push-In halus (1.00x → 1.038x) hingga fade-out akhir.'
  }
];

// 4. Render the 4 Master Full-Timeline Storyboard Sheets (All 27 Blocks: Talking Head + Office Animation + Stock B-Roll)
const css = `
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
body{width:2400px;background:#141B3D;color:#FDFEFE;font-family:'Poppins',sans-serif;padding:34px 42px}
h1{font-size:30px;font-weight:700;color:#FDFEFE}
.sub{font-size:16px;color:#8CE8F2;margin:6px 0 20px;font-weight:600}
.row{display:grid;grid-template-columns:640px 640px 1fr;gap:20px;margin-bottom:18px;background:#1F2855;border-radius:18px;padding:14px;border:2px solid rgba(150,151,153,.32)}
.th{position:relative;width:640px;height:360px;border-radius:12px;overflow:hidden;background:#000;border:1.5px solid rgba(253,254,254,0.22)}
.th img{width:100%;height:100%;display:block}
.tag{position:absolute;left:10px;bottom:8px;border-radius:7px;padding:4px 12px;font-weight:700;font-size:13.5px;color:#FDFEFE;box-shadow:0 4px 10px rgba(0,0,0,0.4);border:1.5px solid #5CE1E6}
.tag2{position:absolute;right:10px;bottom:8px;background:rgba(20,27,61,.92);border-radius:7px;padding:4px 10px;font-weight:600;font-size:12.5px;color:#8CE8F2;border:1px solid rgba(140,232,242,0.45)}
.nt{padding:2px 8px}
.nt .no{font-size:14.5px;color:#5CE1E6;font-weight:700;letter-spacing:0.03em}
.nt h2{font-size:21.5px;line-height:1.25;margin:4px 0 8px;color:#FDFEFE}
.nt p{font-size:15px;line-height:1.38;color:#E2F1F8;margin-bottom:6px}
.nt b{color:#8CE8F2;font-weight:600}
`;

async function shotPage(names, html, h) {
  const primaryName = names[0];
  const file = path.join(__dirname, primaryName + '.html');
  fs.writeFileSync(file, '<!doctype html><meta charset="utf-8"><style>' + css + '</style><body>' + html + '</body>');
  const pb = await openBrowser('file://' + encodeURI(file), 2400, h);
  await new Promise((r) => setTimeout(r, 850));
  const shot = await pb.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const buf = Buffer.from(shot.result.data, 'base64');
  for (const nm of names) {
    fs.writeFileSync(path.join(OUT_DIR, nm + '.jpg'), buf);
    fs.writeFileSync(path.join(ARTIFACT_DIR, nm + '.jpg'), buf);
  }
  pb.close();
  console.log('Rendered Storyboard Sheet:', names.join(' & '));
}

const rowHtml = (s) => {
  const fnCode = s.code.toLowerCase();
  return (
    '<div class="row">' +
    '<div class="th"><img src="snapshots_tahap2/' + fnCode + '_a.jpg">' +
    '<span class="tag" style="background:' + s.badgeCol + ';border-color:' + s.badgeBorder + '">' + s.blockNo + ' (' + s.code + ') · Keyframe A</span>' +
    '<span class="tag2">' + s.time + '</span></div>' +
    '<div class="th"><img src="snapshots_tahap2/' + fnCode + '_b.jpg">' +
    '<span class="tag" style="background:' + s.badgeCol + ';border-color:' + s.badgeBorder + '">' + s.blockNo + ' (' + s.code + ') · Keyframe B</span>' +
    '<span class="tag2">' + s.type + '</span></div>' +
    '<div class="nt">' +
    '<div class="no">' + s.blockNo + ' · ' + s.code + ' · ' + s.type + ' · ' + s.time + '</div>' +
    '<h2>' + s.title + '</h2>' +
    '<p><b>Konteks Alur & Sinkronisasi Lip-Sync:</b> ' + s.context + '</p>' +
    '<p><b>Kutipan Voice Over (VO):</b> <i>' + s.vo + '</i></p>' +
    '<p><b>Storytelling, Metafora Kantor & Visual:</b> ' + s.story + '</p>' +
    '<p><b>Kamera & Safe Margin:</b> ' + s.cam + '</p>' +
    '</div></div>'
  );
};

await shotPage(
  ['lu1_full_sheet_1', 'lu1_tahap2_sheet_1'],
  '<h1>Full Preview Storyboard Final Video (TC-271 L3 KB1 LU1) — Lembar 1/4: Blok 01 s.d. Blok 07 (00:00.00 – 00:46.84)</h1>' +
    '<div class="sub">Talking Head + Vintage-Sketch Poppins (Typewriter + Gaussian Blur & Depth of Field) · Metafora Aktivitas Kantor Bersama Host Utama Raka · Infografis Hanya pada Data · Safe Margin Bawah Bersih</div>' +
    FULL_BLOCKS.slice(0, 7).map(rowHtml).join(''),
  3040
);

await shotPage(
  ['lu1_full_sheet_2', 'lu1_tahap2_sheet_2'],
  '<h1>Full Preview Storyboard Final Video (TC-271 L3 KB1 LU1) — Lembar 2/4: Blok 08 s.d. Blok 14 (00:46.84 – 01:37.54)</h1>' +
    '<div class="sub">Penggalian Kebutuhan Sistematis: Talking Head + Vintage-Sketch DoF (TH06, TH08, TH13) · 3 Ruangan Kantor (B04) · Wawancara Tim (B05) · Raka Memegang Kaca Pembesar (B06) · Lintas Ruang (B07)</div>' +
    FULL_BLOCKS.slice(7, 14).map(rowHtml).join(''),
  3040
);

await shotPage(
  ['lu1_full_sheet_3', 'lu1_tahap2_sheet_3'],
  '<h1>Full Preview Storyboard Final Video (TC-271 L3 KB1 LU1) — Lembar 3/4: Blok 15 s.d. Blok 20 (01:37.54 – 02:16.70)</h1>' +
    '<div class="sub">Studi Kasus & Kebutuhan Bisnis: Scene B08 Dipertahankan di Lingkungan Kantor (WhatsApp 78%) · Jembatan Gap Meja Kerja (B09) · TH16 & TH19 Vintage-Sketch DoF · Konvergensi Kanal (B10) & Agen CX (B11)</div>' +
    FULL_BLOCKS.slice(14, 20).map(rowHtml).join(''),
  2620
);

await shotPage(
  ['lu1_full_sheet_4', 'lu1_tahap2_sheet_4'],
  '<h1>Full Preview Storyboard Final Video (TC-271 L3 KB1 LU1) — Lembar 4/4: Blok 21 s.d. Blok 27 (02:16.70 – 03:00.12)</h1>' +
    '<div class="sub">Spesifikasi Requirement & Penutup: 4 Modul Functional (B12) · Pilar Operasional (B13) · Lab Arsitektur IT (B14) · TH22 & TH25 Vintage-Sketch DoF · Neraca Rapat 50:50 (B15) · Peta Jalan Eksekutif (B16)</div>' +
    FULL_BLOCKS.slice(20, 27).map(rowHtml).join(''),
  3040
);

console.log('All 27 Full-Video Blocks & 4 Master Storyboard Preview Sheets generated successfully.');
process.exit(0);
