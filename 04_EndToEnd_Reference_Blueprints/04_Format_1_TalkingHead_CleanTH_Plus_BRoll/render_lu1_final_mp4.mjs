import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LU3_DIR = path.join(__dirname, '../CRM_Program_Interaksi_LU3');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const ARTIFACT_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92';

const FPS = 30;
const WORKERS = 6;

const FRAMES_ROOT = path.join(__dirname, '.frames_tahap3');
const BLOCKS_OUT_DIR = path.join(__dirname, 'blocks_tahap3');
fs.mkdirSync(FRAMES_ROOT, { recursive: true });
fs.mkdirSync(BLOCKS_OUT_DIR, { recursive: true });

const MASTER_VO = path.join(__dirname, 'vo_master_180s.wav');
const FINAL_AUDIO_WITH_TH = path.join(__dirname, 'vo_master_with_sfx_180s.wav');
const FINAL_AUDIO_CLEAN_TH = path.join(__dirname, 'vo_master_with_sfx_clean_th_180s.wav');

// Output Video 1: DENGAN Motion Text pada Talking Head
const OUT_1080P_WITH_TH = path.join(__dirname, 'Video_Final_TC271_L3_KB1_LU1_1080p_WithTHText.mp4');
const OUT_1080P_LEGACY  = path.join(__dirname, 'Video_Final_TC271_L3_KB1_LU1_1080p_NoCaption.mp4');
const OUT_720P_WITH_TH  = path.join(ARTIFACT_DIR, 'preview_Final_TC271_L3_KB1_LU1_WithTHText_720p.mp4');
const OUT_720P_LEGACY   = path.join(ARTIFACT_DIR, 'preview_Final_TC271_L3_KB1_LU1_720p.mp4');

// Output Video 2: TANPA Motion Text pada Talking Head (Clean Talking Head)
const OUT_1080P_CLEAN_TH = path.join(__dirname, 'Video_Final_TC271_L3_KB1_LU1_1080p_CleanTH.mp4');
const OUT_720P_CLEAN_TH  = path.join(ARTIFACT_DIR, 'preview_Final_TC271_L3_KB1_LU1_CleanTH_720p.mp4');

// 1. Rebuild broll_engine.html from latest scenes_tahap2_lu1.js with Hermite Camera Choreography (KEYS/camAt/camArc)
console.log('1. Rebuilding broll_engine.html with Motion Engine v7.0, Hermite Camera Choreography (KEYS/camAt), & Scene B03B (00:40-00:50)...');
const lu3Master = fs.readFileSync(path.join(LU3_DIR, 'generate_lu3_master.mjs'), 'utf8');
const lu3Lines = lu3Master.split('\n');
const engineHeader = lu3Lines
  .slice(0, 3882)
  .join('\n')
  .replace(
    'Pemanfaatan CRM untuk Program Interaksi Pelanggan — Master Storyboard & Animasi (LU 3 · 17 Scene Metafora Kapal Pesiar)',
    'TC-271 L3 KB1 LU1 — Dari Analisis Kebutuhan Pelanggan Menuju Requirement Solusi CRM'
  )
  .replace('const W = 1920, H = 1080, DUR = 220.0;', 'const W = 1920, H = 1080, DUR = 260.0;')
  // 1) Reduce excessive SVG drop-shadows (#propRimShadow & #collageCutoutShadow) to clean, subtle elevation
  .replace(
    `<feDropShadow dx="-2" dy="-2" stdDeviation="4.5" flood-color="#5CE1E6" flood-opacity="0.36" />\n        <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#090E24" flood-opacity="0.32" />\n        <feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#090E24" flood-opacity="0.15" />`,
    `<feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#0E1535" flood-opacity="0.13" />`
  )
  .replace(
    `<feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#1F2855" flood-opacity="0.22" />\n        <feDropShadow dx="0" dy="5" stdDeviation="9" flood-color="#1F2855" flood-opacity="0.12" />`,
    `<feDropShadow dx="0" dy="5" stdDeviation="8" flood-color="#1F2855" flood-opacity="0.12" />`
  )
  // 2) Fix SVG TX() kerning & tracking (positive 0.036em tracking, normal optical kerning, cap weight <= 700, zero touching/overlapping)
  .replace(
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': a.weight || 700, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...a }, p);\n  t.textContent = text;\n  return t;\n};`,
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const safeWeight = Math.min(700, a.weight || 600);\n  const safeTrack = a['letter-spacing'] || '0.036em';\n  const rest = Object.assign({}, a);\n  delete rest.weight;\n  delete rest.anchor;\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': safeWeight, 'letter-spacing': safeTrack, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'font-kerning:normal;transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...rest }, p);\n  t.textContent = text;\n  return t;\n};`
  )
  // 3) Fix formatSmartTypography \b escaping inside template literal so \bCrm\b stays real word-boundary \b (never ASCII 0x08 backspace!)
  .replace(/[\x08](Crm|Vip|Wa|Csat|Sla|H-3|Whatsapp)[\x08]/g, '\\\\b$1\\\\b')
  // 4) Soften TypewriterTitlePill shadow and give comfortable positive tracking (0.048em / 0.068em)
  .replace(
    `boxShadow: '0 6px 18px rgba(20, 29, 66, 0.22), 0 2px 6px rgba(39, 150, 163, 0.16)',`,
    `boxShadow: '0 3px 10px rgba(20, 29, 66, 0.12)',`
  )
  .replace(
    `letterSpacing: isAllCaps ? '0.06em' : '0.04em',`,
    `letterSpacing: isAllCaps ? '0.068em' : '0.048em',`
  )
  .replace(
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.06em' : '0.04em';`,
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.068em' : '0.048em';`
  )
  // 5) Place tech_youth smartphone ABOVE the hand layer (no insertBefore under palm, hide spread fingers!) with clean thumb & 4 fingertip bezel grip
  .replace(
    `      if (ch.Lhand && ch.Lhand.el) {\n        const hEl = ch.Lhand.el;\n        const phoneG = G({ transform: 'translate(-10, 16) rotate(-72)' }, hEl);\n        if (hEl.firstChild && hEl.firstChild !== phoneG) {\n          hEl.insertBefore(phoneG, hEl.firstChild);\n        }\n        R(-22, -40, 44, 78, '#141D42', 10, phoneG, { stroke: '#5CE1E6', 'stroke-width': 3 });\n        R(-17, -31, 34, 60, '#5CE1E6', 6, phoneG);\n        CI(0, -2, 11, '#25D366', phoneG, { stroke: WHITE, 'stroke-width': 2.2 });\n        PA('M -4 -3 L -1 1 L 5 -5', 'none', phoneG, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });\n      }`,
    `      if (ch.Lhand && ch.Lhand.el) {\n        const hEl = ch.Lhand.el;\n        if (ch.Lhand.rig) {\n          if (ch.Lhand.rig.thumbG) ch.Lhand.rig.thumbG.setAttribute('display', 'none');\n          (ch.Lhand.rig.fingers || []).forEach((f) => { if (f.g) f.g.setAttribute('display', 'none'); });\n        }\n        const phoneG = G({ transform: 'translate(-5, 14) rotate(-64)' }, hEl);\n        R(-22, -40, 44, 78, '#141D42', 10, phoneG, { stroke: '#5CE1E6', 'stroke-width': 3 });\n        R(-17, -31, 34, 60, '#5CE1E6', 6, phoneG);\n        CI(0, -2, 11, '#25D366', phoneG, { stroke: WHITE, 'stroke-width': 2.2 });\n        PA('M -4 -3 L -1 1 L 5 -5', 'none', phoneG, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });\n        // Curled thumb & 4 fingertips gripping the outer bezels so the phone sits cleanly ABOVE the right-hand palm layer\n        R(15, -6, 12, 8.5, WHITE, 4.2, phoneG, { transform: 'rotate(-18 21 -2)' });\n        [-19, -8, 3, 14].forEach((fy) => R(-26, fy, 9, 6.8, WHITE, 3.4, phoneG));\n      }`
  );

const motionHelpers = lu3Lines.slice(8316, 8499).join('\n');
const scenesCode = fs.readFileSync(path.join(__dirname, 'scenes_tahap2_lu1.js'), 'utf8').replace(/`/g, "'");
const engineFooter = `
${motionHelpers}
// Override revApply so ALL motion/infographic reveals use 100% ORTHOGONAL UNIFORM SCALE + SMOOTH SLIDE (ZERO SKEW / ZERO SHEAR!)
function revApply(rv, t) {
  if (!REV_READY) revInit();
  const t0e = rv.t0 + (rv.stag || 0);
  const dur = 0.56, SPAN = 1.15;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? clamp01((t - rv.t1) / 0.4) : 0;
  if (w <= 0 || outU >= 1) {
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) rv.spark.g.setAttribute('opacity', '0');
    return;
  }
  if (!rv.bb) revBBox(rv);
  if (rv.bb && !rv.sparkTried && w > 0) revMakeSpark(rv);
  const op = clamp01(w / 0.28) * (1 - outU);
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= SPAN && outU === 0) {
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) revSparkUpdate(rv, t0e, t);
    return;
  }
  const p = backOutC(clamp01(w), 1.32);
  const tx = (rv.dx || 0) * (1 - p);
  const ty = (rv.dy || 0) * (1 - p);
  const U = (0.88 + 0.12 * p) * (1 - 0.04 * sineIO(outU));
  const cx = rv.bb ? rv.bb.cx : 960, cy = rv.bb ? rv.bb.cy : 540;
  rv.g.setAttribute(
    'transform',
    'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + U.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
  );
  if (rv.spark) revSparkUpdate(rv, t0e, t);
}

// Override camAt with 100% LINEAR SPATIAL INTERPOLATION + CONSISTENT EASY-EASE TEMPORAL INTERPOLATION (Zero auto-bezier overshoot!)
function easeInOutCubicCam(u) {
  u = clamp01(u);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}
function camAt(keys, t) {
  const n = keys.length;
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2], keys[0][3]];
  if (t >= keys[n - 1][0]) return [keys[n - 1][1], keys[n - 1][2], keys[n - 1][3]];
  let i = 0;
  while (i < n - 2 && t >= keys[i + 1][0]) i++;
  const k0 = keys[i], k1 = keys[i + 1];
  const h = Math.max(0.0001, k1[0] - k0[0]);
  const u = clamp01((t - k0[0]) / h);
  // If keyframe span is a full-scene slow linear dolly (h >= 8.0s), use linear temporal; otherwise use consistent Easy-Ease (easeInOutCubic)
  const e = h >= 8.0 ? u : easeInOutCubicCam(u);
  // Spatial Interpolation = 100% LINEAR straight line between k0 and k1!
  return [
    k0[1] + (k1[1] - k0[1]) * e,
    k0[2] + (k1[2] - k0[2]) * e,
    k0[3] + (k1[3] - k0[3]) * e
  ];
}

// Digital Camera Null Object Controller (Parenting + Lock to Target / Point of Interest)
const camNull = { x: 960, y: 540, z: 1.00 };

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
    const kList = (typeof KEYS !== 'undefined' && KEYS[st.id]) ? KEYS[st.id] : [[0, 960, 540, 1.00], [10, 960, 540, 1.00]];
    const c = camAt(kList, lt);
    // Lock Null Object directly to Point of Interest (ZERO camArc curve, ZERO sinusoidal drift/wiggle, ZERO speed-ramp spike!)
    camNull.x = c[0];
    camNull.y = c[1];
    camNull.z = c[2];
    st.cam.x = camNull.x;
    st.cam.y = camNull.y;
    st.cam.z = camNull.z;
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
tl.to(proxy, { t: DUR, duration: DUR, ease: 'none', onUpdate() { renderAt(proxy.t); } }, 0);
window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t) { tl.pause(t, false); proxy.t = t; renderAt(t); },
  seekFrame(t) { this.seek(t); return Promise.resolve(); }
};
document.fonts.ready.then(() => { renderAt(0); window.OPENER.ready = true; });
</script>
</body>
</html>\`;
fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');
`;
const genScriptPath = path.join(__dirname, '_gen_broll_html.mjs');
fs.writeFileSync(genScriptPath, engineHeader + '\n' + scenesCode + '\n' + engineFooter, 'utf8');
execFileSync('node', [genScriptPath], { stdio: 'inherit' });

// 2. Build Transparent Talking Head Typewriter + Gaussian Blur + 2.5D Parallax + Rack-Focus Overlay Engine (_th_alpha_engine.html)
//    USING POPPINS REGULAR (400), SEMIBOLD (600), AND ITALIC (400i / 600i) + EXACT VO TIMING!
const thAlphaHtml = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<style>
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400;font-style:normal}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Medium.ttf');font-weight:500;font-style:normal}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600;font-style:normal}
@font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1920px;height:1080px;overflow:hidden;background:transparent;font-family:'Poppins',sans-serif;font-kerning:normal;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
#frame{position:relative;width:1920px;height:1080px;overflow:hidden;background:transparent;perspective:1100px}
.center-stage{position:absolute;left:50%;top:57%;width:1620px;text-align:center;will-change:transform,filter,opacity}
.headline-stack{display:inline-flex;flex-direction:column;align-items:center;gap:14px}
.line1-pill{display:inline-block;padding:8px 30px;border-radius:12px;background:rgba(31,40,85,0.86);border:1.5px solid rgba(92,225,230,0.30);box-shadow:0 4px 12px rgba(14,19,41,0.16);text-shadow:none;font-size:44px;font-weight:400;line-height:1.22;letter-spacing:0.034em;font-kerning:normal;color:#FDFEFE;will-change:transform}
.stabilo-box{display:inline-block;padding:8px 32px;border-radius:12px;background:linear-gradient(90deg, rgba(39,150,163,0.95) 0%, rgba(52,175,188,0.93) 100%);box-shadow:0 4px 12px rgba(14,19,41,0.16);text-shadow:none;font-size:47px;font-weight:400;line-height:1.22;letter-spacing:0.034em;font-kerning:normal;color:#FDFEFE;will-change:transform}
.right-stage{position:absolute;left:1135px;top:49%;width:710px;text-align:left;will-change:transform,filter,opacity}
.right-stack{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.rg-line1{font-size:47px;font-weight:400;line-height:1.18;letter-spacing:0.034em;font-kerning:normal;color:#FDFEFE;text-shadow:0 2px 6px rgba(14,19,41,0.34);will-change:transform}
.rg-line2{display:inline-block;padding:6px 24px;border-radius:10px;background:rgba(31,40,85,0.88);border-left:5px solid #5CE1E6;box-shadow:0 4px 12px rgba(14,19,41,0.18);text-shadow:none;font-size:45px;font-weight:400;line-height:1.20;letter-spacing:0.034em;font-kerning:normal;color:#5CE1E6;will-change:transform}
.rg-line3{font-size:47px;font-weight:400;line-height:1.18;letter-spacing:0.034em;font-kerning:normal;color:#FDFEFE;text-shadow:0 2px 6px rgba(14,19,41,0.34);will-change:transform}
.ch{display:inline-block;margin-right:0.018em}
.ch-space{display:inline-block;width:0.34em}
.fw-reg{font-weight:400;font-style:normal}
.fw-sb{font-weight:600;font-style:normal}
.fw-reg-it{font-weight:400;font-style:italic;padding-right:0.022em}
.fw-sb-it{font-weight:600;font-style:italic;padding-right:0.024em}
.tw-caret{display:inline-block;font-style:normal;font-weight:400;color:#FDFEFE;margin-left:4px;text-shadow:none}
</style>
</head>
<body>
<div id="frame"></div>
<script>
function clamp01(v){return Math.max(0,Math.min(1,v))}
function smoothstep(a,b,x){const t=clamp01((x-a)/(b-a));return t*t*(3-2*t);}

// Renders an array of styled segments [{ text, cls: 'fw-reg' | 'fw-sb' | 'fw-reg-it' | 'fw-sb-it' }]
// character by character with per-character Gaussian blur + typewriter reveal + clean tracking (zero touching/overlapping)!
function renderTypedSpans(segments, prog) {
  const flatChars = [];
  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    const arr = [...seg.text];
    for (let k = 0; k < arr.length; k++) {
      flatChars.push({ ch: arr[k], cls: seg.cls || 'fw-reg' });
    }
  }
  const total = flatChars.length;
  const exactIdx = prog * (total + 3.2);
  const limit = Math.min(total, Math.ceil(exactIdx));
  let out = '';
  for (let i = 0; i < limit; i++) {
    const item = flatChars[i];
    if (item.ch === ' ') {
      out += '<span class="ch-space">&nbsp;</span>';
      continue;
    }
    const age = exactIdx - i; // 0 = newly typed (gaussian blur), >= 3.2 = sharp
    const blurPx = Math.max(0, (1 - clamp01(age / 3.2)) * 9.5).toFixed(2);
    const op = clamp01(0.22 + (age / 2.6) * 0.78).toFixed(3);
    const ty = Math.max(0, (1 - clamp01(age / 3.0)) * 7.5).toFixed(1);
    out += '<span class="ch ' + item.cls + '" style="filter:blur(' + blurPx + 'px);opacity:' + op + ';transform:translateY(' + ty + 'px)">' + item.ch + '</span>';
  }
  if (prog > 0.02 && prog < 0.98) {
    out += '<span class="tw-caret">|</span>';
  }
  return out;
}

window.seekTHOverlay = function(cfg, t, dur) {
  const tStart1 = cfg.tStartL1 !== undefined ? cfg.tStartL1 : 0.28;
  const tStart2 = cfg.tStartL2 !== undefined ? cfg.tStartL2 : 1.45;
  const tStart3 = cfg.tStartL3 !== undefined ? cfg.tStartL3 : 2.65;
  const activeEnd = cfg.tExit !== undefined ? cfg.tExit : Math.min(dur - 0.18, Math.max(3.45, dur * 0.78));

  const enterP = smoothstep(Math.max(0.05, tStart1 - 0.12), tStart1 + 0.42, t);
  const exitP = 1 - smoothstep(activeEnd - 0.65, activeEnd, t);
  const masterAlpha = Math.min(enterP, exitP);

  if (masterAlpha <= 0.01) {
    document.getElementById('frame').innerHTML = '';
    return Promise.resolve();
  }

  // Rack-Focus Blur on Foreground Text:
  const entryFocusBlur = (1 - smoothstep(Math.max(0.05, tStart1 - 0.12), tStart1 + 0.48, t)) * 8.0;
  const pullBackToSubjBlur = smoothstep(activeEnd - 0.90, activeEnd, t) * 7.5;
  const stageBlurPx = (entryFocusBlur + pullBackToSubjBlur).toFixed(2);

  // 2.5D Parallax Counter-Movement (Pure Linear Horizontal Track with locked Y = 0, ZERO sinusoidal wobble!)
  const normT = t / Math.max(1, dur);
  const parX = (14 - 28 * normT).toFixed(2);
  const parY = '0.00';
  const parScale = (1.04 - 0.04 * smoothstep(tStart1 - 0.10, tStart1 + 0.55, t) + 0.03 * smoothstep(activeEnd - 0.80, activeEnd, t)).toFixed(4);

  const l1ShiftX = ( (0.5 - normT) * 8 ).toFixed(2);
  const l2ShiftX = ( (normT - 0.5) * 12 ).toFixed(2);
  const l3ShiftX = ( (0.5 - normT) * 6 ).toFixed(2);

  const d1 = cfg.durL1 || 1.15;
  const d2 = cfg.durL2 || 1.35;
  const d3 = cfg.durL3 || 1.05;

  const typeL1 = clamp01((t - tStart1) / d1);
  const typeL2 = clamp01((t - tStart2) / d2);
  const typeL3 = clamp01((t - tStart3) / d3);

  if (cfg.mode === 'center-stabilo') {
    const l1Html = renderTypedSpans(cfg.line1Spans, typeL1);
    const l2Html = typeL2 > 0.01 ? renderTypedSpans(cfg.line2Spans, typeL2) : '';
    const l2Op = typeL2 > 0.01 ? clamp01(typeL2 * 4).toFixed(3) : '0';
    document.getElementById('frame').innerHTML = \`
      <div class="center-stage" style="opacity:\${masterAlpha.toFixed(3)};filter:blur(\${stageBlurPx}px);transform:translate3d(calc(-50% + \${parX}px), calc(-50% + \${parY}px), 0) scale(\${parScale})">
        <div class="headline-stack">
          <div class="line1-pill" style="transform:translateX(\${l1ShiftX}px)">\${l1Html}</div>
          <div class="stabilo-box" style="opacity:\${l2Op};transform:translateX(\${l2ShiftX}px)">\${l2Html}</div>
        </div>
      </div>
    \`;
  } else if (cfg.mode === 'right-glow') {
    const l1Html = renderTypedSpans(cfg.line1Spans, typeL1);
    const l2Html = typeL2 > 0.01 ? renderTypedSpans(cfg.line2Spans, typeL2) : '';
    const l3Html = typeL3 > 0.01 ? renderTypedSpans(cfg.line3Spans, typeL3) : '';
    const l2Op = typeL2 > 0.01 ? clamp01(typeL2 * 4).toFixed(3) : '0';
    const l3Op = typeL3 > 0.01 ? clamp01(typeL3 * 4).toFixed(3) : '0';
    document.getElementById('frame').innerHTML = \`
      <div class="right-stage" style="opacity:\${masterAlpha.toFixed(3)};filter:blur(\${stageBlurPx}px);transform:translate3d(\${parX}px, calc(-50% + \${parY}px), 0) scale(\${parScale})">
        <div class="right-stack">
          <div class="rg-line1" style="transform:translateX(\${l1ShiftX}px)">\${l1Html}</div>
          <div class="rg-line2" style="opacity:\${l2Op};transform:translateX(\${l2ShiftX}px)">\${l2Html}</div>
          <div class="rg-line3" style="opacity:\${l3Op};transform:translateX(\${l3ShiftX}px)">\${l3Html}</div>
        </div>
      </div>
    \`;
  }
  return Promise.resolve();
};
</script>
</body>
</html>`;
const thAlphaPath = path.join(__dirname, '_th_alpha_engine.html');
fs.writeFileSync(thAlphaPath, thAlphaHtml, 'utf8');

// 3. Complete 28-Block Master Timeline (100.0% Lip-Synced to vo_master_180s.wav = 180.12s)
//    - Includes Scene B03 (30.52s - 39.95s) AND Dedicated Storytelling Scene B03B (39.95s - 48.65s / 00:40 - 00:50)!
//    - Talking Head Motion Text uses Poppins Regular (400), SemiBold (600), and Italic synced to exact VO word timings!
const MASTER_BLOCKS = [
  // BLOK 01: 0.00 -> 6.15s (6.15s) — TH01 Hook Center-Stabilo
  // VO: "Data(0.32) segmentasi,(0.33) persona,(1.33) dan(2.06) riwayat(2.31) interaksi(2.88) pelanggan(3.62) sudah(4.44) ada(4.79) di(5.00) tangan.(5.14)"
  {
    idx: 1, code: 'TH01', kind: 'th_hook',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg01_shot01.mp4'),
    ss: 0.00, dur: 6.15,
    thCfg: {
      mode: 'center-stabilo',
      tStartL1: 0.30, durL1: 1.35,
      tStartL2: 2.05, durL2: 1.65,
      tExit: 5.45,
      line1Spans: [
        { text: 'Data ', cls: 'fw-reg' },
        { text: 'segmentasi', cls: 'fw-sb' },
        { text: ' & ', cls: 'fw-reg' },
        { text: 'persona,', cls: 'fw-sb-it' }
      ],
      line2Spans: [
        { text: 'riwayat ', cls: 'fw-reg' },
        { text: 'interaksi pelanggan', cls: 'fw-sb-it' },
        { text: ' di tangan.', cls: 'fw-reg' }
      ]
    }
  },
  // BLOK 02: 6.15 -> 10.50s (4.35s) — TH02 Clean Talking Head
  {
    idx: 2, code: 'TH02', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg02_shot02.mp4'),
    ss: 0.00, dur: 4.35
  },
  // BLOK 03: 10.50 -> 15.28s (4.78s) — Scene B01 Office Animation
  {
    idx: 3, code: 'B01', kind: 'broll_anim',
    slotIdx: 0, dur: 4.78
  },
  // BLOK 04: 15.28 -> 22.65s (7.37s) — TH03 Hook Center-Stabilo
  // VO: "bukan(0.28s) sekedar mengikuti fitur(1.05s) yang sedang populer(2.01s) di pasar?(2.59s) Di video ini(4.02s), kita akan bahas caranya(5.53s)."
  {
    idx: 4, code: 'TH03', kind: 'th_hook',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg03_shot03.mp4'),
    ss: 0.00, dur: 7.37,
    thCfg: {
      mode: 'center-stabilo',
      tStartL1: 0.28, durL1: 1.25,
      tStartL2: 1.65, durL2: 1.55,
      tExit: 5.95,
      line1Spans: [
        { text: 'Dari ', cls: 'fw-reg' },
        { text: 'analisis kebutuhan', cls: 'fw-sb' }
      ],
      line2Spans: [
        { text: 'menuju ', cls: 'fw-reg-it' },
        { text: 'requirement solusi CRM.', cls: 'fw-sb-it' }
      ]
    }
  },
  // BLOK 05: 22.65 -> 27.00s (4.35s) — TH04 Clean Talking Head
  {
    idx: 5, code: 'TH04', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg04_shot04.mp4'),
    ss: 0.00, dur: 4.35
  },
  // BLOK 06: 27.00 -> 30.52s (3.52s) — Scene B02 Stock Footage #1 + Data Validation 98.4%
  {
    idx: 6, code: 'B02', kind: 'broll_stock',
    slotIdx: 1, dur: 3.52,
    stockMp4: path.join(__dirname, 'assets/stock/stock_01_data_validation.mp4')
  },
  // BLOK 07: 30.52 -> 39.95s (9.43s) — Scene B03 Office Animation (Jembatan Bukti Empiris Segmentasi & Persona)
  {
    idx: 7, code: 'B03', kind: 'broll_anim',
    slotIdx: 2, dur: 9.43
  },
  // BLOK 08: 39.95 -> 48.65s (8.70s) [00:40 – 00:50] — Scene B03B Dedicated Storytelling Customer Journey & VoC -> Dukungan Solusi CRM Terbesar!
  {
    idx: 8, code: 'B03B', kind: 'broll_anim',
    slotIdx: 16, dur: 8.70
  },
  // BLOK 09: 48.65 -> 57.12s (8.47s) — TH06 Hook Right-Glow
  // VO: "Tugas kita adalah menerjemahkan(0.88s) bukti-bukti tersebut(2.43s) menjadi kebutuhan(3.44s) yang jelas(4.30s) dan dapat ditindaklanjuti(5.15s) dalam perancangan solusi(7.20s)."
  {
    idx: 9, code: 'TH06', kind: 'th_hook',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg07_shot07.mp4'),
    ss: 0.00, dur: 8.47,
    thCfg: {
      mode: 'right-glow',
      tStartL1: 0.85, durL1: 1.25,
      tStartL2: 2.95, durL2: 1.35,
      tStartL3: 4.85, durL3: 1.25,
      tExit: 7.45,
      line1Spans: [
        { text: 'Menerjemahkan ', cls: 'fw-reg' },
        { text: 'bukti', cls: 'fw-sb' }
      ],
      line2Spans: [
        { text: 'menjadi ', cls: 'fw-reg-it' },
        { text: 'kebutuhan jelas', cls: 'fw-sb-it' }
      ],
      line3Spans: [
        { text: '& ', cls: 'fw-reg' },
        { text: 'dapat ditindaklanjuti.', cls: 'fw-sb' }
      ]
    }
  },
  // BLOK 10: 57.12 -> 60.85s (3.73s) — TH08 Clean Talking Head
  {
    idx: 10, code: 'TH08', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg08_shot08.mp4'),
    ss: 0.00, dur: 3.73
  },
  // BLOK 11: 60.85 -> 69.49s (8.64s) — Scene B04 Office Animation (Penggalian Sistematis vs Data Historis -> 3 Teknik)
  {
    idx: 11, code: 'B04', kind: 'broll_anim',
    slotIdx: 3, dur: 8.64
  },
  // BLOK 12: 69.49 -> 81.15s (11.66s) — Scene B05 Stock Footage #2 (01 Wawancara Stakeholder: Tim Layanan, Pemasaran, Wakil Pelanggan)
  {
    idx: 12, code: 'B05', kind: 'broll_stock',
    slotIdx: 4, dur: 11.66,
    stockMp4: path.join(__dirname, 'assets/stock/stock_02_stakeholder_interview.mp4')
  },
  // BLOK 13: 81.15 -> 88.11s (6.96s) — Scene B06 Office Animation (02 Pemetaan Proses Bisnis -> Alur Kerja Aktual -> Baru Solusi Dirancang)
  {
    idx: 13, code: 'B06', kind: 'broll_anim',
    slotIdx: 5, dur: 6.96
  },
  // BLOK 14: 88.11 -> 94.72s (6.61s) — Scene B07 Stock Footage #3 (Alur Penanganan Tiket: Kontak Awal -> Penanganan -> Penutupan)
  {
    idx: 14, code: 'B07', kind: 'broll_stock',
    slotIdx: 6, dur: 6.61,
    stockMp4: path.join(__dirname, 'assets/stock/stock_03_process_mapping.mp4')
  },
  // BLOK 15: 94.72 -> 102.90s (8.18s) — TH13 Clean Talking Head
  {
    idx: 15, code: 'TH13', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg10_shot13.mp4'),
    ss: 0.00, dur: 8.18
  },
  // BLOK 16: 102.90 -> 108.06s (5.16s) — Scene B08 Office Animation (Sistem Lama ✕ Tidak Mendukung -> Integrasi WhatsApp + HP Digenggam Tangan)
  {
    idx: 16, code: 'B08', kind: 'broll_anim',
    slotIdx: 7, dur: 5.16
  },
  // BLOK 17: 108.06 -> 113.16s (5.10s) — Scene B09 Office Animation (Lemahnya Penggalian Tahap Awal -> Penyebab Utama Gagal)
  {
    idx: 17, code: 'B09', kind: 'broll_anim',
    slotIdx: 8, dur: 5.10
  },
  // BLOK 18: 113.16 -> 119.52s (6.36s) — Scene B10 Stock Footage #4 (✕ Minim Nilai Bisnis ≠ ☑ Teknis Berhasil)
  {
    idx: 18, code: 'B10', kind: 'broll_stock',
    slotIdx: 9, dur: 6.36,
    stockMp4: path.join(__dirname, 'assets/stock/stock_04_it_implementation.mp4')
  },
  // BLOK 19: 119.52 -> 125.70s (6.18s) — TH16 Hook Right-Glow
  // VO: "Setelah(0.19s) kebutuhan tergali(1.03s), langkah berikutnya(2.10s) adalah menyusunnya(3.18s) ke dalam dua(4.36s) kategori kriteria(5.19s)."
  {
    idx: 19, code: 'TH16', kind: 'th_hook',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg12_shot17.mp4'),
    ss: 0.00, dur: 6.18,
    thCfg: {
      mode: 'right-glow',
      tStartL1: 0.25, durL1: 1.15,
      tStartL2: 2.10, durL2: 1.25,
      tStartL3: 3.90, durL3: 1.05,
      tExit: 5.55,
      line1Spans: [
        { text: 'Kebutuhan ', cls: 'fw-reg' },
        { text: 'tergali,', cls: 'fw-sb' }
      ],
      line2Spans: [
        { text: 'disusun ke ', cls: 'fw-reg-it' },
        { text: 'dua kategori', cls: 'fw-sb-it' }
      ],
      line3Spans: [
        { text: 'kriteria ', cls: 'fw-sb' },
        { text: 'solusi.', cls: 'fw-reg' }
      ]
    }
  },
  // BLOK 20: 125.70 -> 130.86s (5.16s) — Scene B11 Office Animation (Toples Kebutuhan Fungsional: Fitur & Kemampuan Wajib Dimiliki Solusi)
  {
    idx: 20, code: 'B11', kind: 'broll_anim',
    slotIdx: 10, dur: 5.16
  },
  // BLOK 21: 130.86 -> 137.36s (6.50s) — Scene B12 Office Animation (Catat Riwayat Lintas Kanal [0..3.1s] -> Tiket Otomatis [3.32..6.5s])
  {
    idx: 21, code: 'B12', kind: 'broll_anim',
    slotIdx: 11, dur: 6.50
  },
  // BLOK 22: 137.36 -> 142.06s (4.70s) — Scene B13 Stock Footage #5 (Pohon CRM: Akar Non-Fungsional -> Kualitas Sistem -> Batasan Operasional)
  {
    idx: 22, code: 'B13', kind: 'broll_stock',
    slotIdx: 12, dur: 4.70,
    stockMp4: path.join(__dirname, 'assets/stock/stock_05_system_security_speed.mp4')
  },
  // BLOK 23: 142.06 -> 150.82s (8.76s) — Scene B14 Office Animation (Skalabilitas -> Mudah Dipelihara -> Keamanan Data -> Respon Cepat)
  {
    idx: 23, code: 'B14', kind: 'broll_anim',
    slotIdx: 13, dur: 8.76
  },
  // BLOK 24: 150.82 -> 153.75s (2.93s) — TH22 Clean Talking Head ("Kedua kategori ini sama pentingnya.")
  {
    idx: 24, code: 'TH22', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg14_shot22.mp4'),
    ss: 0.00, dur: 2.93
  },
  // BLOK 25: 153.75 -> 164.81s (11.06s) — Scene B15 Office Animation (Neraca Keseimbangan Kualitas Sistem & Info = Kelengkapan Fitur)
  {
    idx: 25, code: 'B15', kind: 'broll_anim',
    slotIdx: 14, dur: 11.06
  },
  // BLOK 26: 164.81 -> 171.47s (6.66s) — Scene B16 Stock Footage #6 (Puncak Pendakian Requirement Solid <- Penerjemahan Data <- Data Tervalidasi)
  {
    idx: 26, code: 'B16', kind: 'broll_stock',
    slotIdx: 15, dur: 6.66,
    stockMp4: path.join(__dirname, 'assets/stock/stock_06_requirement_blueprint_team.mp4')
  },
  // BLOK 27: 171.47 -> 176.40s (4.93s) — TH19 Clean Closing Summary Part 1
  {
    idx: 27, code: 'TH19', kind: 'th_clean',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg16_shot26.mp4'),
    ss: 0.00, dur: 4.93
  },
  // BLOK 28: 176.40 -> 180.12s (3.72s) — TH25 Hook Center-Stabilo Closing Part 2
  {
    idx: 28, code: 'TH25', kind: 'th_hook',
    srcMp4: path.join(__dirname, 'segments_tahap1/seg16_shot26.mp4'),
    ss: 4.93, dur: 3.72,
    thCfg: {
      mode: 'center-stabilo',
      tStartL1: 0.22, durL1: 1.05,
      tStartL2: 1.25, durL2: 1.25,
      tExit: 3.25,
      line1Spans: [
        { text: 'Memberikan ', cls: 'fw-reg' },
        { text: 'nilai nyata', cls: 'fw-sb' }
      ],
      line2Spans: [
        { text: 'bagi ', cls: 'fw-reg-it' },
        { text: 'pelanggan & organisasi.', cls: 'fw-sb-it' }
      ]
    }
  }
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
        close() {
          try { ws.close(); } catch {}
        }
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

async function launchWorkerChrome(workerIdx, url, transparent = false) {
  for (let retry = 0; retry < 5; retry++) {
    const userDataDir = path.join(__dirname, `.chrome_w${workerIdx}`);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    fs.mkdirSync(userDataDir, { recursive: true });

    let chrome = null;
    try {
      chrome = spawn(CHROME_PATH, [
        '--headless=new',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-ipc-flooding-protection',
        '--enable-gpu-rasterization',
        '--enable-zero-copy',
        '--ignore-gpu-blocklist',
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
        const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS')), 35000);
        chrome.stderr.on('data', (chunk) => {
          stderr += chunk.toString();
          const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
          if (match) {
            clearTimeout(timer);
            resolve(match[1]);
          }
        });
        chrome.on('exit', (code) => {
          clearTimeout(timer);
          reject(new Error(`Chrome exited early with code ${code}`));
        });
      });

      const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
      let pageTarget = null;
      for (let attempt = 0; attempt < 35; attempt++) {
        const targets = await fetch(`${httpBase}/json/list`).then(r => r.json()).catch(() => []);
        pageTarget = targets.find(t => t.type === 'page');
        if (pageTarget) break;
        await new Promise(r => setTimeout(r, 150));
      }
      if (!pageTarget) throw new Error('No page target found');

      const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
      await client.send('Page.enable');
      await client.send('Runtime.enable');
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: 1920,
        height: 1080,
        deviceScaleFactor: 1,
        mobile: false
      });
      if (transparent) {
        await client.send('Emulation.setDefaultBackgroundColorOverride', {
          color: { r: 0, g: 0, b: 0, a: 0 }
        });
      }
      await new Promise(r => setTimeout(r, 600));
      await client.send('Runtime.evaluate', {
        expression: `document.fonts.ready.then(() => true)`,
        awaitPromise: true
      });

      return {
        chrome,
        client,
        cleanup() {
          client.close();
          try { chrome.kill('SIGKILL'); } catch {}
          try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
        }
      };
    } catch (err) {
      if (chrome) {
        try { chrome.kill('SIGKILL'); } catch {}
      }
      if (retry === 4) throw err;
      await new Promise(r => setTimeout(r, 600 * (retry + 1)));
    }
  }
}

// Build batch of frame tasks across all blocks that need Chrome rendering
async function renderAllChromeFrames() {
  const brollOpaqueUrl = `file://${encodeURI(path.join(__dirname, 'broll_engine.html'))}?clean=1`;
  const brollTransUrl = `file://${encodeURI(path.join(__dirname, 'broll_engine.html'))}?clean=1&transparent=1`;
  const thTransUrl = `file://${encodeURI(thAlphaPath)}`;

  const opaqueJobs = [];
  const stockHudJobs = [];
  const thOverlayJobs = [];

  for (const blk of MASTER_BLOCKS) {
    const numFrames = Math.round(blk.dur * FPS);
    const blkDir = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`);
    fs.mkdirSync(blkDir, { recursive: true });
    blk.blkDir = blkDir;
    blk.numFrames = numFrames;

    if (blk.kind === 'broll_anim') {
      for (let f = 0; f < numFrames; f++) {
        const outFile = path.join(blkDir, `f_${String(f).padStart(5, '0')}.jpg`);
        if (fs.existsSync(outFile) && fs.statSync(outFile).size > 2000) continue;
        // 1:1 Real-Time 15.0s Slot Mapping (ZERO time-stretching: 1.00s engine = 1.00s real VO!)
        const localT = f / FPS;
        const engineT = (blk.slotIdx * 15.0 + localT).toFixed(4);
        opaqueJobs.push({ engineT, outFile });
      }
    } else if (blk.kind === 'broll_stock') {
      for (let f = 0; f < numFrames; f++) {
        const outFile = path.join(blkDir, `f_${String(f).padStart(5, '0')}.png`);
        if (fs.existsSync(outFile) && fs.statSync(outFile).size > 500) continue;
        // 1:1 Real-Time 15.0s Slot Mapping (ZERO time-stretching: 1.00s engine = 1.00s real VO!)
        const localT = f / FPS;
        const engineT = (blk.slotIdx * 15.0 + localT).toFixed(4);
        stockHudJobs.push({ engineT, outFile });
      }
    }
    // th_hook overlay rendering skipped: delivering CleanTH.mp4 ONLY per user instruction
  }

  async function runPool(jobs, url, transparent, evalFn, fmt) {
    if (jobs.length === 0) return;
    console.log(`Rendering ${jobs.length} frames (${fmt.toUpperCase()}) across ${WORKERS} Chrome GPU workers...`);
    let qIdx = 0;
    let done = 0;
    const t0 = Date.now();
    const workers = Array.from({ length: Math.min(WORKERS, jobs.length) }, (_, w) => (async () => {
      let sess = await launchWorkerChrome(w, url, transparent);
      while (qIdx < jobs.length) {
        const job = jobs[qIdx++];
        try {
          await sess.client.send('Runtime.evaluate', {
            expression: evalFn(job),
            awaitPromise: true
          });
          const shot = await sess.client.send('Page.captureScreenshot', {
            format: fmt,
            quality: fmt === 'jpeg' ? 92 : undefined,
            omitBackground: transparent,
            optimizeForSpeed: true
          });
          fs.writeFileSync(job.outFile, Buffer.from(shot.data, 'base64'));
          done++;
          if (done % 250 === 0 || done === jobs.length) {
            const sec = ((Date.now() - t0) / 1000).toFixed(1);
            console.log(`  [${fmt.toUpperCase()}] ${done}/${jobs.length} frames (${((done / jobs.length) * 100).toFixed(1)}%) in ${sec}s`);
          }
        } catch (e) {
          sess.cleanup();
          sess = await launchWorkerChrome(w, url, transparent);
          await sess.client.send('Runtime.evaluate', {
            expression: evalFn(job),
            awaitPromise: true
          });
          const shot = await sess.client.send('Page.captureScreenshot', {
            format: fmt,
            quality: fmt === 'jpeg' ? 92 : undefined,
            omitBackground: transparent,
            optimizeForSpeed: true
          });
          fs.writeFileSync(job.outFile, Buffer.from(shot.data, 'base64'));
          done++;
        }
      }
      sess.cleanup();
    })());
    await Promise.all(workers);
  }

  await runPool(
    opaqueJobs,
    brollOpaqueUrl,
    false,
    (job) => `window.OPENER.seekFrame(${job.engineT})`,
    'jpeg'
  );

  await runPool(
    stockHudJobs,
    brollTransUrl,
    true,
    (job) => `window.OPENER.seekFrame(${job.engineT})`,
    'png'
  );

  await runPool(
    thOverlayJobs,
    thTransUrl,
    true,
    (job) => `window.seekTHOverlay(${JSON.stringify(job.cfg)}, ${job.t}, ${job.dur})`,
    'png'
  );
}

// 4. Encode all 28 blocks into frame-accurate 30fps 1080p MP4 clips (Clean-TH version!)
function encodeAllBlockSegments() {
  console.log('4. Encoding 28 block segments at 30 FPS (1920x1080) for Clean-TH output...');
  const segmentFilesCleanTH = [];

  for (const blk of MASTER_BLOCKS) {
    const outSeg = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    const outSegClean = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}_clean.mp4`);

    if (blk.kind === 'th_hook') {
      if (fs.existsSync(outSegClean) && fs.statSync(outSegClean).size > 5000) {
        segmentFilesCleanTH.push(outSegClean);
        continue;
      }
    } else if (fs.existsSync(outSeg) && fs.statSync(outSeg).size > 5000) {
      segmentFilesCleanTH.push(outSeg);
      continue;
    }

    if (blk.kind === 'th_clean') {
      execFileSync(FFMPEG, [
        '-y',
        '-ss', blk.ss.toFixed(3),
        '-t', blk.dur.toFixed(3),
        '-i', blk.srcMp4,
        '-vf', `fps=${FPS},scale=2020:1136:flags=lanczos,crop=1920:1080:x='30+40*(t/${blk.dur.toFixed(2)})':y='28'`,
        '-frames:v', String(blk.numFrames),
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '15',
        '-pix_fmt', 'yuv420p',
        '-an',
        outSeg
      ], { stdio: 'ignore' });
      segmentFilesCleanTH.push(outSeg);
    } else if (blk.kind === 'th_hook') {
      // Clean Talking Head WITHOUT Motion Text — sharp presenter with pure linear horizontal track
      execFileSync(FFMPEG, [
        '-y',
        '-ss', blk.ss.toFixed(3),
        '-t', blk.dur.toFixed(3),
        '-i', blk.srcMp4,
        '-vf', `fps=${FPS},scale=2020:1136:flags=lanczos,crop=1920:1080:x='30+40*(t/${blk.dur.toFixed(2)})':y='28'`,
        '-frames:v', String(blk.numFrames),
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '15',
        '-pix_fmt', 'yuv420p',
        '-an',
        outSegClean
      ], { stdio: 'ignore' });
      segmentFilesCleanTH.push(outSegClean);
    } else if (blk.kind === 'broll_anim') {
      execFileSync(FFMPEG, [
        '-y',
        '-framerate', String(FPS),
        '-i', path.join(blk.blkDir, 'f_%05d.jpg'),
        '-frames:v', String(blk.numFrames),
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '15',
        '-pix_fmt', 'yuv420p',
        '-an',
        outSeg
      ], { stdio: 'ignore' });
      segmentFilesCleanTH.push(outSeg);
    } else if (blk.kind === 'broll_stock') {
      const filter = `[0:v]fps=${FPS},scale=1980:1114:flags=lanczos,crop=1920:1080:30:17,eq=brightness=-0.08:saturation=0.88:contrast=1.05,drawbox=x=0:y=0:w=1920:h=1080:color=#1F2855@0.26:t=fill,drawbox=x=0:y=850:w=1920:h=230:color=#141B3D@0.62:t=fill[bg];[1:v]fps=${FPS}[hud];[bg][hud]overlay=0:0:shortest=1`;
      execFileSync(FFMPEG, [
        '-y',
        '-stream_loop', '-1',
        '-t', blk.dur.toFixed(3),
        '-i', blk.stockMp4,
        '-framerate', String(FPS),
        '-i', path.join(blk.blkDir, 'f_%05d.png'),
        '-filter_complex', filter,
        '-frames:v', String(blk.numFrames),
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '15',
        '-pix_fmt', 'yuv420p',
        '-an',
        outSeg
      ], { stdio: 'ignore' });
      segmentFilesCleanTH.push(outSeg);
    }
    console.log(`  Encoded Block ${String(blk.idx).padStart(2, '0')} (${blk.code} · ${blk.kind} · ${blk.dur.toFixed(2)}s)`);
  }

  return { segmentFilesCleanTH };
}

// 5. Broadcast-Standard SFX Synthesis + Audio Ducking + -14 LUFS Loudness Mastering
//    - Dialog / Voice Over: -12 dB to -6 dB FS (Peak ~ -8.5 dB FS) -> Dialog is King!
//    - SFX Sedang / Aksi / UI (Whoosh, Pop, Click, Checkmark Ding, Cross Buzzer, Typewriter, Footsteps): -18 dB to -10 dB FS
//    - Foley / Atmosfer / Corporate Studio Ambience: -30 dB to -20 dB FS (~ -26 dB FS)
//    - Automatic Sidechain Audio Ducking under active VO + -14 LUFS (-1.0 dBTP) EBU/YouTube Loudness Normalization!
function buildMasterAudioWithSfx(includeTHTypewriterSfx, outWavPath) {
  console.log(`5. Synthesizing Broadcast-Standard SFX + Ambience + Audio Ducking + -14 LUFS Mastering -> ${path.basename(outWavPath)}...`);
  const sampleRate = 48000;
  const totalSamples = Math.ceil(180.12 * sampleRate);
  const sfxBuf = new Float32Array(totalSamples);

  // Convert dB FS to linear amplitude: 10^(dB / 20)
  // -12 dB = 0.251, -14 dB = 0.200, -16 dB = 0.158, -18 dB = 0.126, -26 dB = 0.050
  const dbToAmp = (db) => Math.pow(10, db / 20);

  // 1) Subtle Corporate Studio Room Ambience (-27 dB FS, inside -30 dB .. -20 dB FS range)
  let ambLP1 = 0, ambLP2 = 0;
  const ambAmp = dbToAmp(-27.5);
  for (let i = 0; i < totalSamples; i++) {
    const white = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    ambLP1 = ambLP1 * 0.992 + (white - 0.5) * 0.008;
    ambLP2 = ambLP2 * 0.985 + ambLP1 * 0.015;
    sfxBuf[i] += ambLP2 * ambAmp;
  }

  // 2) SFX Sedang / Aksi: Cinematic Transition & Camera Pan Whoosh (-14.5 dB FS, inside -18 .. -10 dB FS)
  function addWhoosh(atSec, dur = 0.34, peakDb = -14.5) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(dur * sampleRate);
    let lp = 0, bp = 0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const p = i / len;
      const env = Math.sin(Math.PI * Math.pow(p, 0.85));
      const white = Math.random() * 2 - 1;
      const cutoff = 0.04 + 0.10 * Math.sin(Math.PI * p);
      lp = lp * (1 - cutoff) + white * cutoff;
      bp = bp * 0.88 + (white - lp) * 0.12;
      sfxBuf[start + i] += (lp * 1.6 + bp * 0.8) * env * amp;
    }
  }

  // 3) SFX Sedang / Aksi: Card/Pill Reveal Pop (-13.5 dB FS, inside -18 .. -10 dB FS)
  function addPop(atSec, freqStart = 380, freqEnd = 740, dur = 0.095, peakDb = -13.5) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(dur * sampleRate);
    let phase = 0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const p = i / len;
      const env = Math.sin(Math.PI * p) * Math.exp(-p * 2.8);
      const freq = freqStart + (freqEnd - freqStart) * Math.pow(p, 0.7);
      phase += (2 * Math.PI * freq) / sampleRate;
      sfxBuf[start + i] += (Math.sin(phase) * 0.8 + Math.sin(phase * 2) * 0.2) * env * amp;
    }
  }

  // 4) SFX Sedang / Aksi: SaaS Cursor Click (-12.5 dB FS, inside -18 .. -10 dB FS)
  function addClick(atSec, peakDb = -12.5) {
    addPop(atSec, 1250, 640, 0.028, peakDb);
    addPop(atSec + 0.036, 1620, 980, 0.024, peakDb - 2.0);
  }

  // 5) SFX Sedang / Aksi: Checkmark / Verification Harmonic Chime (-13.0 dB FS, inside -18 .. -10 dB FS)
  function addCheckChime(atSec, peakDb = -13.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.24 * sampleRate);
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 14.0);
      const sig = Math.sin(2 * Math.PI * 880 * t) * 0.65 + Math.sin(2 * Math.PI * 1318.5 * t) * 0.35;
      sfxBuf[start + i] += sig * env * amp;
    }
  }

  // 6) SFX Sedang / Aksi: Warning Cross / Soft Error Thud (-13.0 dB FS, inside -18 .. -10 dB FS)
  function addCrossAlert(atSec, peakDb = -13.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.20 * sampleRate);
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.01) * Math.exp(-t * 13.0);
      const sig = Math.sin(2 * Math.PI * 240 * t) * 0.65 + Math.sin(2 * Math.PI * 180 * t) * 0.35;
      sfxBuf[start + i] += sig * env * amp;
    }
  }

  // 7) SFX Sedang / Foley: Soft Character Footsteps & Authentic Tactile Mechanical Keyboard Typewriting SFX (-13.5 dB FS)
  function addFootsteps(atSec, count = 4, stepInterval = 0.24, peakDb = -16.5) {
    for (let k = 0; k < count; k++) {
      addPop(atSec + k * stepInterval, 165, 95, 0.055, peakDb);
    }
  }

  // Synthesizes a single realistic tactile mechanical keyboard keystroke:
  // Layer A: 3.2ms crisp switch click transient (2.5 - 3.6 kHz)
  // Layer B: 18ms damped keycap bottom-out housing "thock" (420 -> 205 Hz + 860 Hz woody plate)
  // Spacebar keys produce a slightly deeper, warmer stabilizer thock.
  function addSingleKeystroke(atSec, isSpace = false, pitchMul = 1.0, peakDb = -13.5) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const durSec = isSpace ? 0.026 : 0.020;
    const len = Math.floor(durSec * sampleRate);
    let prevNoise = 0;
    let bodyPhase1 = 0;
    let bodyPhase2 = 0;
    const baseF1 = (isSpace ? 320 : 415) * pitchMul;
    const endF1  = (isSpace ? 155 : 205) * pitchMul;
    const bodyF2 = (isSpace ? 640 : 880) * pitchMul;
    const clickFreq = (isSpace ? 2250 : 3050) * pitchMul;

    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const attack = Math.min(1, t / 0.00045);

      // Layer A: Switch actuation click transient (0..3.5ms)
      const white = (Math.sin((i + start) * 19.193) * 43758.5453) % 1 * 2 - 1;
      const hpNoise = white - prevNoise * 0.72;
      prevNoise = white;
      const clickEnv = attack * Math.exp(-t * (isSpace ? 780 : 1050));
      const clickTone = Math.sin(2 * Math.PI * clickFreq * t) * 0.45 + hpNoise * 0.55;

      // Layer B: Keycap housing & plate "thock" (0..20ms)
      const sweepF1 = endF1 + (baseF1 - endF1) * Math.exp(-t * 280);
      bodyPhase1 += (2 * Math.PI * sweepF1) / sampleRate;
      bodyPhase2 += (2 * Math.PI * bodyF2) / sampleRate;
      const thockEnv = attack * Math.exp(-t * (isSpace ? 175 : 225));
      const plateEnv = attack * Math.exp(-t * 380);
      const thockSig = Math.sin(bodyPhase1) * thockEnv * (isSpace ? 0.68 : 0.52) + Math.sin(bodyPhase2) * plateEnv * 0.24;

      // Secondary keycap upstroke micro-tick (~11ms after downstroke)
      let upTick = 0;
      if (t > 0.010 && t < 0.015) {
        const ut = t - 0.010;
        upTick = hpNoise * Math.exp(-ut * 1300) * 0.16;
      }

      const sample = (clickTone * clickEnv * (isSpace ? 0.50 : 0.68)) + thockSig + upTick;
      sfxBuf[start + i] += sample * amp;
    }
  }

  function addKeyboardTypewriterSFX(atSec, dur = 1.10, textStr = '', peakDb = -13.5) {
    const chars = [...String(textStr || 'Ketik teks')];
    const total = Math.max(1, chars.length);
    // Avoid ultra-dense machine-gun overlap if text is very long in a tiny window; cap cadence to ~24 keys/sec max
    const minStep = 0.042;
    const rawStep = dur / (total + 2.0);
    const step = Math.max(minStep, rawStep);
    const count = Math.min(total, Math.max(2, Math.floor(dur / step)));

    for (let k = 0; k < count; k++) {
      const chIdx = Math.min(total - 1, Math.round((k / Math.max(1, count - 1)) * (total - 1)));
      const ch = chars[chIdx];
      const isSpace = ch === ' ';
      const code = ch.charCodeAt(0) || 65;
      const pitchMul = 0.94 + ((code * 17 + k * 7) % 13) * 0.01;
      const humanJitter = Math.sin(k * 5.7 + code) * 0.0045;
      const velDb = peakDb - ((k * 3 + code) % 3) * 0.7 - (isSpace ? 0.5 : 0);
      addSingleKeystroke(atSec + k * step + humanJitter, isSpace, pitchMul, velDb);
    }
  }

  const spansToText = (spans) => (spans || []).map((s) => s.text || '').join('');

  // Exact B-Roll TypewriterTitlePill (pill()) schedule in 1:1 REAL block-local seconds [localStartSec, typingDurSec, text]
  const BROLL_PILL_TYPING = {
    B01:  [[0.54, 0.64, 'Rancangan Solusi CRM']],
    B03:  [[0.99, 0.54, 'Bukan Tebakan Tim'], [4.59, 0.61, 'Bukti Empiris Nyata'], [7.29, 0.64, 'Sasaran Solusi Tepat']],
    B03B: [[0.59, 0.58, 'Perjalanan & Suara'], [4.14, 0.45, 'Celah Hambatan'], [5.29, 0.61, 'Penopang Solusi CRM']],
    B05:  [[0.57, 0.77, '01 Wawancara Stakeholder']],
    B06:  [[0.52, 0.78, '02 Pemetaan Proses Bisnis']],
    B07:  [[0.59, 0.67, 'Alur Penanganan Tiket']],
    B08:  [[3.64, 0.58, 'Integrasi WhatsApp']],
    B09:  [[1.17, 0.58, 'Pondasi Tahap Awal']],
    B11:  [[0.46, 0.64, 'Kebutuhan Fungsional']],
    B13:  [[0.57, 0.64, 'Akar: Non-Fungsional'], [1.94, 0.48, 'Kualitas Sistem'], [2.84, 0.61, 'Batasan Operasional']],
    B16:  [[3.44, 0.54, 'Penerjemahan Data'], [4.74, 0.51, 'Data Tervalidasi']]
  };

  // Exact 1:1 real-second SFX cues per B-Roll scene matching word-level VO reveals & camera movements
  const SCENE_SFX_CUES = {
    B01:  { pops: [0.85, 1.55, 2.15, 2.75], checks: [3.05], whooshes: [2.50] },
    B02:  { pops: [0.30, 1.05, 1.38], checks: [1.55] },
    B03:  { pops: [2.55, 6.00], crosses: [0.55], checks: [7.10], whooshes: [2.05, 5.55] },
    B03B: { pops: [1.85, 3.25, 4.95], checks: [6.50], whooshes: [2.75, 4.75] },
    B04:  { pops: [2.55, 5.95, 6.45, 6.95], checks: [1.15, 6.50, 7.00, 7.50], crosses: [3.85], whooshes: [5.75] },
    B05:  { pops: [1.65, 3.40, 4.40, 5.60, 8.55], checks: [9.20] },
    B06:  { pops: [2.55, 4.70], checks: [3.85], whooshes: [4.35] },
    B07:  { pops: [2.00, 3.85, 4.45, 4.95], checks: [5.15] },
    B08:  { pops: [0.35, 2.95], crosses: [2.20], whooshes: [2.65] },
    B09:  { pops: [2.88], crosses: [1.15], whooshes: [2.65] },
    B10:  { pops: [0.25, 3.20, 3.60], crosses: [1.55], checks: [4.85] },
    B11:  { pops: [1.68, 2.28, 3.40], checks: [3.65], whooshes: [1.75] },
    B12:  { pops: [0.80, 1.35, 1.95, 3.32, 3.95], checks: [2.35, 4.80], clicks: [3.95], whooshes: [3.15] },
    B13:  { pops: [1.70, 2.85] },
    B14:  { pops: [0.30, 3.35, 4.95, 6.35], checks: [0.85, 3.90, 5.50, 6.90] },
    B15:  { pops: [0.35, 4.05, 5.95], checks: [8.55], whooshes: [5.90] },
    B16:  { pops: [0.80, 3.00, 4.25], checks: [1.85] }
  };

  // Populate timeline-accurate SFX across all 28 blocks
  let curT = 0;
  for (const blk of MASTER_BLOCKS) {
    if (blk.kind === 'broll_anim' || blk.kind === 'broll_stock') {
      // Scene entry transition whoosh + primary card pop
      addWhoosh(Math.max(0, curT - 0.08), 0.34, -14.0);
      addPop(curT + 0.16, 420, 760, 0.09, -13.5);

      if (blk.kind === 'broll_anim' && ['B03', 'B03B'].includes(blk.code)) {
        // Character entrance footsteps in walking storytelling scenes
        addFootsteps(curT + 0.12, 4, 0.23, -16.5);
      }

      // Keyboard Typewriting SFX on B-Roll TypewriterTitlePill reveals (1:1 exact real seconds!)
      const pillList = BROLL_PILL_TYPING[blk.code];
      if (pillList) {
        for (const [localStart, typingDur, pillTxt] of pillList) {
          if (localStart < blk.dur - 0.10) {
            addKeyboardTypewriterSFX(curT + localStart, Math.min(typingDur, blk.dur - localStart), pillTxt, -13.8);
          }
        }
      }

      // Exact 1:1 scene visual cues (pops, whooshes, checkmarks, crosses, clicks)
      const cues = SCENE_SFX_CUES[blk.code];
      if (cues) {
        (cues.whooshes || []).forEach((dt) => { if (dt < blk.dur) addWhoosh(curT + dt, 0.30, -15.0); });
        (cues.pops || []).forEach((dt) => { if (dt < blk.dur) addPop(curT + dt, 460, 820, 0.088, -13.8); });
        (cues.clicks || []).forEach((dt) => { if (dt < blk.dur) addClick(curT + dt, -12.8); });
        (cues.checks || []).forEach((dt) => { if (dt < blk.dur) addCheckChime(curT + dt, -13.2); });
        (cues.crosses || []).forEach((dt) => { if (dt < blk.dur) addCrossAlert(curT + dt, -13.5); });
      }
    } else if (blk.kind === 'th_hook' && includeTHTypewriterSfx) {
      const t1 = curT + (blk.thCfg.tStartL1 || 0.28);
      const t2 = curT + (blk.thCfg.tStartL2 || 1.50);
      addPop(t1, 520, 840, 0.070, -15.0);
      addKeyboardTypewriterSFX(t1 + 0.03, blk.thCfg.durL1 || 1.15, spansToText(blk.thCfg.line1Spans), -13.2);
      addPop(t2, 560, 880, 0.070, -15.0);
      addKeyboardTypewriterSFX(t2 + 0.03, blk.thCfg.durL2 || 1.25, spansToText(blk.thCfg.line2Spans), -13.2);
      if (blk.thCfg.tStartL3) {
        const t3 = curT + blk.thCfg.tStartL3;
        addPop(t3, 600, 920, 0.070, -15.0);
        addKeyboardTypewriterSFX(t3 + 0.03, blk.thCfg.durL3 || 1.05, spansToText(blk.thCfg.line3Spans), -13.2);
      }
    }
    curT += blk.dur;
  }

  // Write raw SFX & Ambience mono WAV
  const sfxWavPath = path.join(__dirname, `_sfx_bed_${includeTHTypewriterSfx ? 'with_th' : 'clean_th'}.wav`);
  const wavBuffer = Buffer.alloc(44 + totalSamples * 2);
  wavBuffer.write('RIFF', 0);
  wavBuffer.writeUInt32LE(36 + totalSamples * 2, 4);
  wavBuffer.write('WAVEfmt ', 8);
  wavBuffer.writeUInt32LE(16, 16);
  wavBuffer.writeUInt16LE(1, 20);
  wavBuffer.writeUInt16LE(1, 22);
  wavBuffer.writeUInt32LE(sampleRate, 24);
  wavBuffer.writeUInt32LE(sampleRate * 2, 28);
  wavBuffer.writeUInt16LE(2, 32);
  wavBuffer.writeUInt16LE(16, 34);
  wavBuffer.write('data', 36);
  wavBuffer.writeUInt32LE(totalSamples * 2, 40);
  for (let i = 0; i < totalSamples; i++) {
    const s = Math.max(-0.98, Math.min(0.98, sfxBuf[i]));
    wavBuffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(sfxWavPath, wavBuffer);

  // Mix Dialog VO (-9 dB FS peak priority) + Sidechain-Ducked SFX & Ambience + Final -14 LUFS (-1.0 dBTP) Loudnorm!
  const filterComplex = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=75,alimiter=level_in=1.0:level_out=0.38:limit=0.85,asplit=2[vo_main][vo_sc]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo[sfx_raw]',
    '[sfx_raw][vo_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=25:release=220:makeup=1.0[sfx_ducked]',
    '[vo_main][sfx_ducked]amix=inputs=2:duration=first:dropout_transition=0:weights=1.0 0.95,loudnorm=I=-14:TP=-1.0:LRA=11[aout]'
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', MASTER_VO,
    '-i', sfxWavPath,
    '-filter_complex', filterComplex,
    '-map', '[aout]',
    '-c:a', 'pcm_s16le',
    outWavPath
  ], { stdio: 'ignore' });
}

function stitchAndEncodeFinalVideo(segFiles, audioWavPath, out1080pPath, out720pPath, label) {
  const concatListPath = path.join(__dirname, `concat_tahap3_${label}.txt`);
  fs.writeFileSync(
    concatListPath,
    segFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8'
  );

  console.log(`6. Stitching 28 blocks + Master Audio (-14 LUFS) into 1080p MP4 (${label})...`);
  execFileSync(FFMPEG, [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concatListPath,
    '-i', audioWavPath,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '16',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    out1080pPath
  ], { stdio: 'inherit' });

  console.log(`7. Encoding 720p Preview MP4 into Artifact Directory (${label})...`);
  execFileSync(FFMPEG, [
    '-y',
    '-i', out1080pPath,
    '-vf', 'scale=1280:720',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '20',
    '-c:a', 'copy',
    '-movflags', '+faststart',
    out720pPath
  ], { stdio: 'inherit' });
}

async function main() {
  const tStart = Date.now();
  await renderAllChromeFrames();
  const { segmentFilesCleanTH } = encodeAllBlockSegments();

  // Build mastered CleanTH audio track (-14 LUFS, -1.0 dBTP, with Sidechain Audio Ducking)
  buildMasterAudioWithSfx(false, FINAL_AUDIO_CLEAN_TH);

  // Output: Video TANPA Motion Text pada Talking Head (CleanTH.mp4 ONLY per user request)
  stitchAndEncodeFinalVideo(
    segmentFilesCleanTH,
    FINAL_AUDIO_CLEAN_TH,
    OUT_1080P_CLEAN_TH,
    OUT_720P_CLEAN_TH,
    'clean_th'
  );

  const elapsed = ((Date.now() - tStart) / 1000).toFixed(1);
  console.log(`ALL DONE in ${elapsed}s!`);
  console.log(`  [VIDEO FINAL - CLEAN TALKING HEAD (CleanTH.mp4)]:`);
  console.log(`    Master 1080p: ${OUT_1080P_CLEAN_TH}`);
  console.log(`    Preview 720p: ${OUT_720P_CLEAN_TH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
