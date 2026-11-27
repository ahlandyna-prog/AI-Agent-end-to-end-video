import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ENGINE_SRC_DIR = path.join(__dirname, '../CRM_Program_Interaksi_LU3');
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_PREVIEW_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 2/Storyboard_Preview';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const snapDir = path.join(DIR, 'snapshots_kb1_lu2');

fs.mkdirSync(snapDir, { recursive: true });
fs.mkdirSync(ART_DIR, { recursive: true });
fs.mkdirSync(EXT_PREVIEW_DIR, { recursive: true });

// 1. Re-assemble scenes_tahap2_tc002_kb1_lu2.js from _studio_flat2d_base.js + _scenes_tc002_kb1_lu2.js
const baseJs = fs.readFileSync(path.join(DIR, '_studio_flat2d_base.js'), 'utf8');
const scJs = fs.readFileSync(path.join(DIR, '_scenes_tc002_kb1_lu2.js'), 'utf8');
fs.writeFileSync(path.join(DIR, 'scenes_tahap2_tc002_kb1_lu2.js'), baseJs + '\n' + scJs, 'utf8');

// 2. Extract SVG Rig + Flat 2D Multiplane Engine from CRM_Program_Interaksi_LU3
const lu3Master = fs.readFileSync(path.join(ENGINE_SRC_DIR, 'generate_lu3_master.mjs'), 'utf8');
const lu3Lines = lu3Master.split('\n');

const engineHeader = lu3Lines
  .slice(0, 3882)
  .join('\n')
  .replace(
    'Pemanfaatan CRM untuk Program Interaksi Pelanggan — Master Storyboard & Animasi (LU 3 · 17 Scene Metafora Kapal Pesiar)',
    'TC-002 L3 KB1 LU2 — Menilai Daya Saing dan Tren Fungsi (18 Full Animasi Storytelling Worlds)'
  )
  .replace('const W = 1920, H = 1080, DUR = 220.0;', 'const W = 1920, H = 1080, DUR = 350.0;')
  .replace('<g id="worldRoot" filter="url(#whipTransitionBlur)"></g>', '<g id="worldRoot"></g>')
  .replace(
    'background: radial-gradient(78% 74% at 50% 50%, transparent 60%, rgba(15, 20, 48, 0.42) 100%);',
    'display: none !important; opacity: 0 !important;'
  )
  .replace(
    `<div id="cinematicLightLayer" style="position:absolute;inset:0;pointer-events:none;z-index:39;mix-blend-mode:screen;opacity:0.65;"></div>\n  <div id="grainyGradientMesh"></div>\n  <div id="grainLayer"></div>\n  <div id="grainFineLayer"></div>\n  <div id="vignetteLayer"></div>`,
    `<div id="cinematicLightLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainyGradientMesh" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainFineLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="vignetteLayer" style="display:none!important;opacity:0!important;"></div>`
  )
  .replace(
    `const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'url(#charBackHalo)', parent);`,
    `const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'none', parent, { display: 'none', opacity: 0 });`
  )
  .replace(
    `<feFlood flood-color="#8CF1F4" flood-opacity="0.6" result="rimCol" />`,
    `<feFlood flood-color="#8CF1F4" flood-opacity="0" result="rimCol" />`
  )
  .replace('--bg-deep: #151C3E;', '--bg-deep: #E6F2FA;')
  .replace('background: #0D122A;', 'background: #E6F2FA;')
  .replace(
    `<filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%">`,
    `<filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">`
  )
  .replace(
    `<filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%">`,
    `<filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">`
  )
  .replace(
    `<filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%">\n        <feGaussianBlur stdDeviation="10.0" />\n      </filter>`,
    `<clipPath id="stageViewportClip"><rect x="0" y="0" width="1920" height="1080" /></clipPath>\n      <filter id="dofQuestionBlur" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="4.8" />\n      </filter>\n      <filter id="dofHero" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="0" />\n      </filter>\n      <filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="0" />\n      </filter>`
  )
  .replace(
    `PA('M -200 960 L 300 785 L 1620 785 L 2120 960 L 2120 1180 L -200 1180 Z', 'url(#coolFloorGrad)', bgMid);`,
    `/* 2D Flat Animation: legacy trapezoid floor removed */`
  )
  .replace(
    `PA('M -200 960 L 300 785 L 1620 785 L 2120 960 L 2120 1180 L -200 1180 Z', '#171C3A', bgMid);`,
    `/* 2D Flat Animation: legacy dark trapezoid floor removed */`
  )
  .replace(
    `<feDropShadow dx="-2" dy="-2" stdDeviation="4.5" flood-color="#5CE1E6" flood-opacity="0.36" />\n        <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#090E24" flood-opacity="0.32" />\n        <feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#090E24" flood-opacity="0.15" />`,
    `<feDropShadow dx="4" dy="6" stdDeviation="5" flood-color="#0E1838" flood-opacity="0.15" />`
  )
  .replace(
    `<feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#1F2855" flood-opacity="0.22" />\n        <feDropShadow dx="0" dy="5" stdDeviation="9" flood-color="#1F2855" flood-opacity="0.12" />`,
    `<feDropShadow dx="4" dy="6" stdDeviation="5" flood-color="#0E1838" flood-opacity="0.14" />`
  )
  .replace(
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': a.weight || 700, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...a }, p);\n  t.textContent = text;\n  return t;\n};`,
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const safeWeight = Math.min(600, a.weight || 600);\n  const safeTrack = a['letter-spacing'] || '0.036em';\n  const rest = Object.assign({}, a); delete rest.weight; delete rest.anchor;\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': safeWeight, 'letter-spacing': safeTrack, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'font-kerning:normal;transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...rest }, p);\n  t.textContent = text;\n  return t;\n};`
  )
  .replace(
    `const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q4', 'VP', 'CX', 'UI', '24/7']);`,
    `const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q1', 'Q2', 'Q3', 'Q4', 'VP', 'CX', 'UI', '24/7', 'UKM', 'PESTEL', 'SOP', 'SDM', 'IT', 'AI', 'VRIO', 'SWOT', 'FAQ', 'FCR', 'CS']);`
  )
  .replace(
    `function ANIM(fn) { ANIMS.push(fn); }`,
    `function ANIM(fn) { fn._stageIdx = STAGES.length > 0 ? STAGES.length - 1 : -1; ANIMS.push(fn); }`
  )
  .replace(
    `function REV(parent, t0, dx, dy, t1, noSpark) {\n  const g = G({ opacity: 0 }, parent);\n  REVEALS.push({ g, t0, dx: dx || 0, dy: dy === undefined ? 36 : dy, dur: 0.55, t1, noSpark: !!noSpark });\n  return g;\n}`,
    `function REV(parent, t0, dx, dy, t1, noSpark) {\n  let g;\n  if (parent && parent.childNodes && parent.childNodes.length > 0) {\n    g = G({ opacity: 0 });\n    while (parent.firstChild) g.appendChild(parent.firstChild);\n    parent.appendChild(g);\n  } else {\n    g = G({ opacity: 0 }, parent);\n  }\n  REVEALS.push({ g, t0, dx: dx || 0, dy: dy === undefined ? 36 : dy, dur: 0.55, t1, noSpark: !!noSpark });\n  return g;\n}`
  )
  .replace(/[\x08](Crm|Vip|Wa|Csat|Sla|H-3|Whatsapp)[\x08]/g, '\\\\b$1\\\\b')
  .replace(
    `boxShadow: '0 6px 18px rgba(20, 29, 66, 0.22), 0 2px 6px rgba(39, 150, 163, 0.16)',`,
    `boxShadow: '0 3px 10px rgba(20, 29, 66, 0.13)',`
  )
  .replace(/border:\s*`[^`]+`,/g, `border: 'none',`)
  .replace(
    `letterSpacing: isAllCaps ? '0.06em' : '0.04em',`,
    `letterSpacing: isAllCaps ? '0.068em' : '0.048em',`
  )
  .replace(
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.06em' : '0.04em';`,
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.068em' : '0.048em';`
  )
  .replace(
    `  const isFullBlink = blinkCyc >= 3.51 && blinkCyc <= 3.59;\n  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));\n  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');\n  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');`,
    `  const _canBlink = ch.anim.expr === 'normal';\n  const isFullBlink = _canBlink && blinkCyc >= 3.51 && blinkCyc <= 3.59;\n  const isHalfBlink = _canBlink && !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));\n  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');\n  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');`
  )
  .replace(
    `  const rawBoxW = Math.round(smoothTextW + iPadX * 2);\n  const autoBoxWidth = rawBoxW + (rawBoxW % 2);\n\n  return React.createElement(\n    'div',\n    {\n      className: 'react-typewriter-title-pill',\n      'data-typing': isTyping ? 'true' : 'false',\n      style: {\n        display: 'inline-block',`,
    `  const rawBoxW = Math.round(smoothTextW + iPadX * 2);\n  const autoBoxWidth = rawBoxW + (rawBoxW % 2);\n  const pillAppearOp = currentTime < startTime - 0.005 ? 0 : Math.min(1, Math.max(0, (currentTime - (startTime - 0.005)) / 0.11));\n\n  return React.createElement(\n    'div',\n    {\n      className: 'react-typewriter-title-pill',\n      'data-typing': isTyping ? 'true' : 'false',\n      style: {\n        display: 'inline-block',\n        opacity: pillAppearOp.toFixed(3),`
  );

const motionHelpers = lu3Lines.slice(8344, 8481).join('\n');
const scenesCode = fs.readFileSync(path.join(DIR, 'scenes_tahap2_tc002_kb1_lu2.js'), 'utf8').replace(/`/g, "'");

const engineFooter = `
${motionHelpers}

function revMakeSpark(rv) { rv.sparkTried = true; }
function updateCinematicLighting() {}

function revBBox(rv) {
  if (rv.bb) return rv.bb;
  if (rv.g && rv.g.querySelector && rv.g.querySelector('clipPath')) {
    rv.bb = { cx: 0, cy: 0, w: 160, h: 160 };
    return rv.bb;
  }
  const parTf = (rv.g && rv.g.parentNode && rv.g.parentNode.getAttribute && rv.g.parentNode.getAttribute('transform')) || '';
  if (parTf.indexOf('translate(') !== -1) {
    rv.bb = { cx: 0, cy: 0, w: 200, h: 100 };
    return rv.bb;
  }
  try {
    const b = rv.g.getBBox();
    if (b.width > 0.5 || b.height > 0.5) {
      rv.bb = { cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height };
    }
  } catch (e) {}
  return rv.bb;
}

function revApply(rv, t) {
  if (!REV_READY) revInit();
  const t0e = rv.t0 + (rv.stag || 0);
  const dur = 0.50;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? clamp01((t - rv.t1) / 0.4) : 0;
  if (w <= 0 || outU >= 1) {
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  const op = easeOutCubic(clamp01(w / 0.36)) * (1 - outU);
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= 1.0 && outU === 0) {
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  if (!rv.bb) revBBox(rv);
  const p = easeOutCubic(clamp01(w));
  const tx = rv.dx * (1 - p);
  const ty = rv.dy * (1 - p);
  const U = (0.95 + 0.05 * p) * (1 - 0.03 * sineIO(outU));
  const cx = rv.bb ? rv.bb.cx : 0, cy = rv.bb ? rv.bb.cy : 0;
  if (Math.abs(cx) < 0.1 && Math.abs(cy) < 0.1) {
    rv.g.setAttribute('transform', 'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') scale(' + U.toFixed(4) + ')');
  } else {
    rv.g.setAttribute(
      'transform',
      'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + U.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
    );
  }
}

const camNull = { cx: 960, cy: 540, z: 1.0 };
function unpackKf(k) {
  return Array.isArray(k) ? { t: k[0], cx: k[1], cy: k[2], z: k[3] } : k;
}
function camAt(id, lt) {
  const raw = (typeof KEYS !== 'undefined' && KEYS[id]) ? KEYS[id] : null;
  if (!raw || !raw.length) return { cx: 960, cy: 540, z: 1.0 };
  const ks = raw.map(unpackKf);
  if (lt <= ks[0].t) return ks[0];
  if (lt >= ks[ks.length - 1].t) return ks[ks.length - 1];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (lt >= a.t && lt <= b.t) {
      const u = easeInOutCubic((lt - a.t) / Math.max(0.0001, b.t - a.t));
      return { cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), z: lerp(a.z, b.z, u) };
    }
  }
  return ks[ks.length - 1];
}

// Per-stage isolated sRGB DoF filters
const masterDefsEl = document.getElementById('masterDefs');
STAGES.forEach((st, idx) => {
  if (masterDefsEl) {
    const mkStageBlurFilter = (prefix, initStd) => {
      const fid = prefix + '_st' + idx;
      const fEl = N('filter', {
        id: fid, x: '-45%', y: '-45%', width: '190%', height: '190%',
        'color-interpolation-filters': 'sRGB'
      }, masterDefsEl);
      const bEl = N('feGaussianBlur', { stdDeviation: String(initStd) }, fEl);
      return { fid, bEl };
    };
    const fFar = mkStageBlurFilter('dofFar', 4.8);
    const fMid = mkStageBlurFilter('dofMid', 2.6);
    const fBok = mkStageBlurFilter('dofBokeh', 4.2);
    if (st.bgFar) st.bgFar.setAttribute('filter', 'url(#' + fFar.fid + ')');
    if (st.bgMid) st.bgMid.setAttribute('filter', 'url(#' + fMid.fid + ')');
    if (st.hero) st.hero.removeAttribute('filter');
    if (st.fgBokeh) {
      st.fgBokeh.setAttribute('filter', 'url(#' + fBok.fid + ')');
      st.fgBokeh.setAttribute('opacity', '0.94');
    }
  }
});

// Consecutive 18 Full Animasi Storytelling slots that dissolve smoothly
const CONSEC_ANIM_SLOTS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
const SLOT_VO_DUR = [22.10, 29.00, 22.30, 16.70, 8.90, 13.40, 13.50, 18.60, 19.90, 12.50, 18.90, 14.30, 17.60, 12.40, 31.30, 24.20, 13.20, 4.20];

window.__errs = [];
window.addEventListener('error', (e) => {
  window.__errs.push(String(e.message || e));
});

function renderAt(t, forcedSlotIdx) {
  t = Math.max(0, Math.min(DUR, t));
  window.__T = t;
  const activeSlot = (forcedSlotIdx !== undefined && forcedSlotIdx !== null)
    ? Math.min(STAGES.length - 1, Math.max(0, forcedSlotIdx))
    : Math.min(STAGES.length - 1, Math.max(0, Math.floor((t + 0.0005) / 15.0)));
  const curStage = STAGES[activeSlot];
  const curLt = Math.max(0, t - curStage.startT);
  const TRANS_DUR = 0.65;
  const inTrans = CONSEC_ANIM_SLOTS.has(activeSlot) && curLt < TRANS_DUR;
  const transU = inTrans ? easeInOutCubic(clamp01(curLt / TRANS_DUR)) : 1.0;
  const prevSlot = activeSlot > 0 ? activeSlot - 1 : 0;
  const prevStageObj = STAGES[prevSlot];
  const prevEvalT = prevSlot * 15.0 + Math.max(0.5, (SLOT_VO_DUR[prevSlot] || 12.0) - TRANS_DUR) + curLt;

  STAGES.forEach((st, idx) => {
    const isCur = idx === activeSlot;
    const isPrev = inTrans && idx === activeSlot - 1;
    const visible = isCur || isPrev;
    st.root.style.display = visible ? 'block' : 'none';
    st.root.removeAttribute('transform');
    if (!visible) {
      st.root.removeAttribute('clip-path');
      return;
    }
    const evalT = isPrev ? prevEvalT : t;
    const lt = Math.max(0, evalT - st.startT);
    const cm = camAt(st.id, lt);
    camNull.cx = cm.cx;
    camNull.cy = cm.cy;
    camNull.z = cm.z;

    if (inTrans) {
      st.root.setAttribute('clip-path', 'url(#stageViewportClip)');
      st.root.style.opacity = isPrev ? '1.000' : transU.toFixed(3);
    } else {
      st.root.removeAttribute('clip-path');
      st.root.style.opacity = '1.000';
    }

    st.cam.x = cm.cx;
    st.cam.y = cm.cy;
    st.cam.z = Math.max(0.85, cm.z);
    st.cam.ox = 0;
    st.cam.oy = 0;
    st.applyCam();
    if (st.tick) st.tick(evalT);
    if (isCur) updateReactTitlePills(t);
  });

  for (const sw of TSWAPS) {
    let txt = sw.list[0][1];
    for (const e of sw.list) { if (t >= e[0]) txt = e[1]; }
    if (sw.el.textContent !== txt) sw.el.textContent = txt;
  }
  for (const ch of ALL_CHARS) {
    if (!ch.customRig) {
      const isCurCh = curStage && ch.place && curStage.root.contains(ch.place);
      const isPrevCh = inTrans && prevStageObj && ch.place && prevStageObj.root.contains(ch.place);
      if (!isCurCh && !isPrevCh) continue;
      evaluateCharAt(ch, isPrevCh ? prevEvalT : t);
    }
  }
  for (const f of ANIMS) {
    if (f._stageIdx === activeSlot || f._stageIdx === -1) f(t);
    else if (inTrans && f._stageIdx === prevSlot) f(prevEvalT);
  }
  for (const rv of REVEALS) {
    const isCurRv = curStage && curStage.root.contains(rv.g);
    const isPrevRv = inTrans && prevStageObj && prevStageObj.root.contains(rv.g);
    if (!isCurRv && !isPrevRv) continue;
    revApply(rv, isPrevRv ? prevEvalT : t);
  }
}

const tl = gsap.timeline({ paused: true });
const proxy = { t: 0 };
tl.to(proxy, {
  t: DUR,
  duration: DUR,
  ease: 'none',
  onUpdate() { renderAt(proxy.t, window.__FORCED_SLOT); }
}, 0);

window.seekTo = function(t, forcedSlotIdx) {
  window.__FORCED_SLOT = forcedSlotIdx;
  tl.pause(t, false);
  proxy.t = t;
  renderAt(t, forcedSlotIdx);
  renderAt(t, forcedSlotIdx);
  return true;
};

window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t, forcedSlotIdx) { window.seekTo(t, forcedSlotIdx); },
  seekFrame(t, forcedSlotIdx) { window.seekTo(t, forcedSlotIdx); return Promise.resolve(); }
};

document.fonts.ready.then(() => {
  for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
    const it = REACT_TITLE_PILLS[i];
    it.props.charWidths = measureCumulativeCharWidths(it.props.text, it.props.fontSize, it.props.isAllCaps);
  }
  renderAt(0, 0);
  window.OPENER.ready = true;
});
</script>
</body>
</html>\`;

fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');
console.log('Generated broll_engine.html (' + html.length + ' bytes)');
`;

const genScriptPath = path.join(DIR, '_gen_broll_html.mjs');
fs.writeFileSync(genScriptPath, engineHeader + '\n' + scenesCode + '\n' + engineFooter, 'utf8');
execFileSync('node', [genScriptPath], { stdio: 'inherit' });

// 3. Full 18-Block 100% Full Animasi Storytelling Master Timeline (00:00.00 – 05:13.00 = 313.00s)
const RAW_BLOCKS = [
  {
    code: 'B01', kind: 'broll_anim', type: 'Full Animasi Storytelling (isometric-picture-book)', frames: 663,
    slotIdx: 0, tA: 3.80, tB: 18.20,
    voPart: 'VO_1', voSlice: [0.000, 21.300], prePadSec: 0.800, continuousGroup: 'V1',
    envName: 'Punggung Bukit Alpen · Ekspedisi 2 Pendaki (Ransel Sama, Isi Berbeda)',
    label: 'Ransel Serupa, Isi Berbeda · 01 Bekal Penuh ✓ · 02 Tanpa Peta ✕ · Nilai Daya Saing & Tren ✓',
    camDesc: 'camNull Outdoor Pan (cx: 925 -> 995 -> 960, cy: 535 konstan)',
    vo: 'Dua pendaki bisa tampak membawa ransel yang sama dari luar, tetapi ketika tanjakan mulai curam, isi ransel menentukan siapa yang sampai ke puncak. Di video ini, kamu akan menilai daya saing fungsi dan memindai tren yang memengaruhinya sehingga posisi fungsi terlihat jujur sebelum merancang kebutuhan.',
    visual: 'Dua pendaki di kaki gunung Alpen: Ransel Pendaki A berisi kompas, tali, dan bekal lengkap (✓), sedangkan Ransel Pendaki B kosong tanpa peta (✕), dilanjutkan peta misi Menilai Daya Saing & Tren Fungsi.'
  },
  {
    code: 'B02', kind: 'broll_anim', type: 'Full Animasi Storytelling (nusanet_basecamp)', frames: 870,
    slotIdx: 1, tA: 29.50, tB: 41.50,
    voPart: 'VO_1', voSlice: [21.300, 50.300], continuousGroup: 'V1',
    envName: 'Basecamp Layanan Pelanggan NusaNet · Papan 5 Data Ilustrasi Internal',
    label: '80 Agen Terlatih · Riwayat 5 Thn + 200 FAQ · 24 Jam (Tunggu 8m) · FCR 62% · 18% Agen Chat',
    camDesc: 'camNull Horizontal Track (cx: 930 -> 990 -> 960, cy: 535 konstan)',
    vo: 'Mari kembali ke fungsi Layanan Pelanggan di NusaNet. Kamu sudah memegang peta lingkungan industri. Sekarang kamu memeriksa kondisi di dalam fungsi. Sebagai ilustrasi, fungsi memiliki delapan puluh agen terlatih, basis data riwayat gangguan lima tahun dan dua ratus jawaban siap pakai, saluran telepon dua puluh empat jam, waktu tunggu rata-rata delapan menit, penyelesaian kontak pertama enam puluh dua persen, serta baru delapan belas persen agen yang terbiasa menangani keluhan lewat obrolan daring.',
    visual: 'Raka dan Nadia di Basecamp NusaNet memeriksa 5 kartu data ilustrasi fungsi Layanan Pelanggan yang muncul berurutan tepat mengikuti angka yang disebutkan narator.'
  },
  {
    code: 'B03', kind: 'broll_anim', type: 'Full Animasi Storytelling (nusanet_basecamp)', frames: 669,
    slotIdx: 2, tA: 34.50, tB: 47.00,
    voPart: 'VO_1', voSlice: [50.300, 72.170], postPadSec: 0.430, continuousGroup: 'V1',
    envName: 'Langkah 1 · Inventarisasi Sumber Daya (Dimiliki) vs Kapabilitas (Dikerjakan)',
    label: 'Sumber Daya (80 Agen + Riwayat 5 Thn) · VS · Kapabilitas (Selesaikan 12 Jam) · 5 Butir Utama ✓',
    camDesc: 'camNull Split Pan (cx: 920 -> 1000 -> 960, cy: 535 konstan)',
    vo: 'Langkah pertama, catat sumber daya dan kapabilitas fungsi. Bedakan apa yang dimiliki, seperti jumlah agen dan basis data, dari apa yang mampu dikerjakan secara berulang, seperti menyelesaikan gangguan pelanggan usaha kecil dalam dua belas jam. Batasi daftar pada lima sampai sepuluh butir utama yang bersumber dari laporan kinerja, wawancara singkat, dan pengamatan langsung.',
    visual: 'Perbandingan dua pilar inventarisasi: Sumber Daya (Apa yang Dimiliki) di kiri vs Kapabilitas (Apa yang Dikerjakan Berulang dalam 12 Jam) di kanan, dikunci dengan 5–10 Butir Utama dari Laporan, Wawancara, & Pengamatan.'
  },
  {
    code: 'B04', kind: 'broll_anim', type: 'Full Animasi Storytelling (vrio_fortress)', frames: 501,
    slotIdx: 3, tA: 49.00, tB: 58.50,
    voPart: 'VO_2', voSlice: [0.000, 16.700], continuousGroup: 'V2',
    envName: 'Langkah 2 · Benteng 4 Gerbang Uji VRIO (Bernilai, Langka, Sulit Ditiru, Terkelola)',
    label: 'Gerbang V (Bernilai) · Gerbang R (Langka) · Gerbang I (Sulit Ditiru) · Gerbang O (Terkelola) ✓',
    camDesc: 'camNull Fortress Track (cx: 915 -> 1005 -> 960, cy: 535 konstan)',
    vo: 'Langkah kedua, uji setiap butir dengan empat pertanyaan VRIO: apakah bernilai bagi pelanggan, apakah langka dibanding pesaing, apakah sulit ditiru dalam waktu dekat, dan apakah organisasi sudah menata proses serta kewenangan agar kemampuan itu benar-benar terpakai.',
    visual: 'Raka dan Nadia memandu 4 Gerbang Benteng VRIO yang menyala satu per satu: V (Bernilai), R (Langka), I (Sulit Ditiru), dan O (Terkelola oleh Organisasi).'
  },
  {
    code: 'B05', kind: 'broll_anim', type: 'Full Animasi Storytelling (vrio_fortress)', frames: 267,
    slotIdx: 4, tA: 63.00, tB: 67.20,
    voPart: 'VO_2', voSlice: [16.700, 25.600], continuousGroup: 'V2',
    envName: 'Benteng VRIO · Hasil Uji 80 Agen vs Riwayat Gangguan & Telepon 24 Jam',
    label: '80 Agen Terlatih: Lulus 4 Gerbang ✓ · Riwayat & 24 Jam: Setara Pesaing (Bukan Keunggulan) ✕',
    camDesc: 'camNull Contrast Pan (cx: 935 -> 985 -> 960, cy: 535 konstan)',
    vo: 'Pada kasus NusaNet, delapan puluh agen terlatih lulus keempat pertanyaan sehingga menjadi kekuatan nyata. Sebaliknya, basis data riwayat gangguan dan saluran dua puluh empat jam hanya membuat fungsi setara dengan pesaing.',
    visual: 'Komparasi hasil uji VRIO: 80 Agen Terlatih melintasi keempat gerbang menjadi Kekuatan Nyata (✓), sedangkan Riwayat Gangguan & Saluran 24 Jam berhenti di gerbang awal karena Setara Pesaing (✕).'
  },
  {
    code: 'B06', kind: 'broll_anim', type: 'Full Animasi Storytelling (vrio_fortress)', frames: 402,
    slotIdx: 5, tA: 78.20, tB: 85.80,
    voPart: 'VO_2', voSlice: [25.600, 39.000], continuousGroup: 'V2',
    envName: 'Gerbang ke-4 VRIO (Organisasi) · Kemampuan Kontak Pertama Tertahan di Gerbang O',
    label: 'Bernilai & Langka ✓ · Tertahan di Gerbang O ✕ · Solusi: Perbaikan Organisasi, Bukan Perekrutan ✓',
    camDesc: 'camNull Focus Push (cx: 950 -> 980 -> 960, z: 1.00 -> 1.03 -> 1.00)',
    vo: 'Kemampuan menyelesaikan keluhan pada kontak pertama sebenarnya bernilai dan cukup langka, tetapi belum terkelola karena alur eskalasi masih berlapis. Artinya, kemampuan itu tertahan di pertanyaan keempat dan menjadi calon perbaikan organisasi, bukan masalah perekrutan.',
    visual: 'Kemampuan Kontak Pertama lulus Gerbang V & R namun tertahan palang merah di Gerbang O karena Alur Eskalasi Berlapis, menghasilkan kesimpulan tajam: Perbaikan Organisasi, Bukan Perekrutan.'
  },
  {
    code: 'B07', kind: 'broll_anim', type: 'Full Animasi Storytelling (transit_map)', frames: 405,
    slotIdx: 6, tA: 93.20, tB: 100.80,
    voPart: 'VO_2', voSlice: [39.000, 52.500], continuousGroup: 'V2',
    envName: 'Langkah 3 · Peta Transit Rantai Nilai 5 Stasiun Utama & Aktivitas Pendukung',
    label: '01 Terima -> 02 Kelompokkan -> 03 Tangani Awal -> 04 Eskalasi -> 05 Tutup & Umpan Balik · Pendukung ✓',
    camDesc: 'camNull Transit Line Track (cx: 910 -> 1010 -> 960, cy: 535 konstan)',
    vo: 'Langkah ketiga, telusuri rantai nilai fungsi dari awal sampai akhir. Di pusat bantuan NusaNet, alur utamanya adalah menerima keluhan, mengelompokkan masalah, menangani tahap awal, mengeskalasi ke tim teknis bila perlu, lalu menutup tiket dan meminta umpan balik. Aktivitas pendukungnya meliputi pelatihan agen, pengelolaan pengetahuan, dan jadwal kerja.',
    visual: 'Peta Transit 5 Stasiun Rantai Nilai membentang horizontal dari Stasiun 01 hingga Stasiun 05 dengan rel aktivitas pendukung (Pelatihan Agen, Pengetahuan, Jadwal Kerja) di bawahnya.'
  },
  {
    code: 'B08', kind: 'broll_anim', type: 'Full Animasi Storytelling (transit_map)', frames: 558,
    slotIdx: 7, tA: 108.50, tB: 120.20,
    voPart: 'VO_2', voSlice: [52.500, 71.100], continuousGroup: 'V2',
    envName: 'Inspeksi Stasiun 4 (Eskalasi Teknis) · Titik Hambat Tiket Lapangan 3 Hari vs 1 Hari',
    label: 'Hambatan Stasiun 04: Eskalasi ✕ · NusaNet: 3 Hari ✕ · Pesaing: 1 Hari ✓ · FCR Turun 15%',
    camDesc: 'camNull Bottleneck Zoom (cx: 960 -> 995 -> 960, z: 1.00 -> 1.04 -> 1.00)',
    vo: 'Untuk tiap tahap, periksa nilai tambah bagi pelanggan, waktu dan biaya yang terserap, serta titik hambatnya. Di sini terlihat bahwa eskalasi ke tim operasi memakan waktu rata-rata tiga hari, padahal pesaing menyelesaikannya dalam satu hari. Temuan rantai nilai seperti ini langsung menunjuk lokasi masalah tanpa menebak-nebak.',
    visual: 'Stasiun 04 menyala merah memperlihatkan kontras waktu tunggu eskalasi NusaNet (3 Hari ✕) vs Pesaing (1 Hari ✓) yang menurunkan penyelesaian kontak pertama.'
  },
  {
    code: 'B09', kind: 'broll_anim', type: 'Full Animasi Storytelling (swot_observatory)', frames: 597,
    slotIdx: 8, tA: 124.00, tB: 136.50,
    voPart: 'VO_2', voSlice: [71.100, 91.000], continuousGroup: 'V2',
    envName: 'Langkah 4 · Observatorium Kompas SWOT (Memasangkan Bukti Internal VRIO + Rantai Nilai)',
    label: 'S · Kekuatan: 80 Agen Terlatih ✓ · W · Kelemahan: Eskalasi 3 Hari & Baru 18% Agen Chat ✕',
    camDesc: 'camNull Observatory Pan (cx: 930 -> 990 -> 960, cy: 535 konstan)',
    vo: 'Langkah keempat, rangkum posisi daya saing ke dalam SWOT yang berbasis bukti, bukan daftar opini. Kekuatan dan kelemahan diambil dari hasil VRIO dan rantai nilai, misalnya kekuatan delapan puluh agen terlatih serta kelemahan eskalasi tiga hari dan minimnya agen yang siap di saluran obrolan.',
    visual: 'Raka dan Nadia menyusun bagian atas Kompas SWOT Berbasis Bukti: Kuadran S (Kekuatan: 80 Agen Terlatih ✓) dan Kuadran W (Kelemahan: Eskalasi 3 Hari & 18% Agen Chat ✕).'
  },
  {
    code: 'B10', kind: 'broll_anim', type: 'Full Animasi Storytelling (swot_observatory)', frames: 375,
    slotIdx: 9, tA: 138.20, tB: 145.20,
    voPart: 'VO_2', voSlice: [91.000, 103.074], postPadSec: 0.426, continuousGroup: 'V2',
    envName: 'Kompas SWOT Lengkap · Peluang & Ancaman Eksternal + Kesenjangan != Kesalahan',
    label: 'O · Peluang: Kanal Pesan UKM ✓ · T · Ancaman: Layanan Mandiri Pesaing ✕ · Fokus Bukti, Bukan Menyalahkan ✓',
    camDesc: 'camNull Wide Pullback (cx: 960, cy: 535, z: 1.03 -> 1.00)',
    vo: 'Peluang dan ancaman diambil dari peta lingkungan industri sebelumnya, seperti tumbuhnya penggunaan aplikasi pesan oleh pelanggan usaha kecil dan hadirnya layanan mandiri pesaing. Ingat, menemukan kesenjangan fungsi bukan berarti menyalahkan tim yang ada.',
    visual: 'Empat kuadran SWOT lengkap tersambung dengan lencana penegas di atas meja: Menemukan Kesenjangan != Menyalahkan Tim (Fokus Bukti Objektif ✓).'
  },
  {
    code: 'B11', kind: 'broll_anim', type: 'Full Animasi Storytelling (radar_tower)', frames: 567,
    slotIdx: 10, tA: 153.50, tB: 165.80,
    voPart: 'VO_3', voSlice: [0.000, 18.900], continuousGroup: 'V3',
    envName: 'Langkah 5 · Menara Radar Pemindaian Sinyal Awal vs Tren Terverifikasi',
    label: 'Sinyal Awal (1 Keluhan) -> Tren Terbukti (Pola Berulang) ✓ · 4 Tahap: Amati -> Pilah -> Dampak -> Prioritas',
    camDesc: 'camNull Radar Sweep Pan (cx: 925 -> 995 -> 960, cy: 535 konstan)',
    vo: 'Langkah kelima, pindai tren yang memengaruhi fungsi dalam dua belas sampai tiga puluh enam bulan ke depan. Bedakan sinyal awal, yaitu tanda perubahan yang masih lemah seperti satu dua keluhan baru, dari tren, yaitu pola perubahan yang konsisten dan didukung data. Gunakan empat tahap: amati sumber informasi, pilah mana tren dan mana sekadar ramai sesaat, nilai dampaknya pada fungsi, lalu tentukan prioritas.',
    visual: 'Menara Radar menyaring Sinyal Awal yang masih lemah menjadi Tren Terbukti (12–36 Bulan) melalui 4 tahap berurutan: 01 Amati Sumber -> 02 Pilah Tren -> 03 Nilai Dampak -> 04 Prioritas.'
  },
  {
    code: 'B12', kind: 'broll_anim', type: 'Full Animasi Storytelling (radar_tower)', frames: 429,
    slotIdx: 11, tA: 168.40, tB: 177.20,
    voPart: 'VO_3', voSlice: [18.900, 33.200], continuousGroup: 'V3',
    envName: 'Layar 3 Horison Tren · Teknologi (Chat 44%->62%), Bisnis, & Cara Kerja AI 2 Tahun',
    label: '01 Teknologi: Chat 44% -> 62% ✓ · 02 Bisnis: Sensitif Biaya & Tagihan · 03 Cara Kerja: AI Diagnostik (2 Thn)',
    camDesc: 'camNull Horizon Track (cx: 920 -> 1000 -> 960, cy: 535 konstan)',
    vo: 'Kelompokkan ke dalam tren teknologi, bisnis, dan cara kerja. Misalnya, proporsi keluhan lewat aplikasi pesan naik dari empat puluh empat menjadi enam puluh dua persen dalam setahun, pelanggan usaha kecil makin sensitif terhadap biaya dan menuntut kejelasan tagihan, serta alat bantu kecerdasan buatan mulai dipakai untuk diagnosis awal gangguan. Tidak semua tren global relevan, jadi ukurlah dampaknya pada konteks lokal fungsi.',
    visual: 'Tiga kolom tren masa depan: 01 Tren Teknologi (Chat naik 44% -> 62% ✓), 02 Tren Bisnis (Sensitif Biaya & Tagihan), dan 03 Tren Cara Kerja (AI Diagnostik Awal), diakhiri kapsul Uji Konteks Lokal Fungsi.'
  },
  {
    code: 'B13', kind: 'broll_anim', type: 'Full Animasi Storytelling (matrix_board · video-shotcraft 4x)', frames: 528,
    slotIdx: 12, tA: 183.50, tB: 194.80,
    voPart: 'VO_3', voSlice: [33.200, 50.800], continuousGroup: 'V3',
    envName: 'Langkah 6 · Papan Matriks 2×2 Dampak × Kemungkinan (Kuadran Prioritas Utama)',
    label: 'Tinggi-Tinggi (Prioritas Utama): Chat 62% & Eskalasi 3 Hari ✓ · Tinggi-Rendah: Rencana Cadangan',
    camDesc: 'camNull Matrix Focus Push (cx: 950 -> 985 -> 960, z: 1.00 -> 1.03 -> 1.00)',
    vo: 'Langkah keenam, petakan temuan ke matriks dampak dan kemungkinan. Sumbu mendatar menunjukkan kemungkinan terjadi dalam satu sampai tiga tahun, sedangkan sumbu tegak menunjukkan besarnya dampak pada kinerja fungsi. Temuan berdampak tinggi dan berkemungkinan tinggi, seperti peralihan pelanggan ke aplikasi pesan dan lambatnya eskalasi tiga hari, masuk prioritas utama. Temuan berdampak tinggi tetapi berkemungkinan rendah disiapkan sebagai rencana cadangan.',
    visual: 'Papan Matriks 2×2 tajam memetakan Sumbu Kemungkinan (1–3 Thn) × Sumbu Dampak: Kuadran Tinggi-Tinggi (Prioritas Utama: Chat 62% & Eskalasi 3 Hari ✓) dan Kuadran Tinggi-Rendah (Rencana Cadangan).'
  },
  {
    code: 'B14', kind: 'broll_anim', type: 'Full Animasi Storytelling (matrix_board)', frames: 372,
    slotIdx: 13, tA: 198.20, tB: 205.50,
    voPart: 'VO_3', voSlice: [50.800, 63.200], continuousGroup: 'V3',
    envName: 'Matriks 2×2 Lengkap · Kuadran Rutin, Pantau Berkala, & Tinjauan Tiap Kuartal',
    label: 'Rendah-Tinggi: Pekerjaan Rutin · Rendah-Rendah: Pantau Berkala · Tulis Alasan & Tinjau Tiap Kuartal ✓',
    camDesc: 'camNull Matrix Pan (cx: 940 -> 980 -> 960, cy: 535 konstan)',
    vo: 'Temuan berdampak rendah dan berkemungkinan tinggi ditangani lewat perbaikan pekerjaan rutin, sedangkan yang rendah pada keduanya cukup dicatat untuk dipantau berkala. Tuliskan alasan penempatan tiap butir dalam satu kalimat dan tinjau kembali setiap kuartal.',
    visual: 'Empat kuadran matriks lengkap terisi (Prioritas Utama, Rencana Cadangan, Pekerjaan Rutin, Pantau Berkala) dengan kartu catatan alasan 1 kalimat & jadwal tinjauan kuartalan (✓).'
  },
  {
    code: 'B15', kind: 'broll_anim', type: 'Full Animasi Storytelling (nusanet_basecamp)', frames: 939,
    slotIdx: 14, tA: 214.00, tB: 236.00,
    voPart: 'VO_3', voSlice: [63.200, 94.500], continuousGroup: 'V3',
    envName: 'Pos Pemeriksaan Kualitas · Daftar Periksa 5 Masalah Umum Sebelum Serah Terima',
    label: '01 Uji VRIO Jujur ✓ · 02 Rantai Nilai Nyata ✓ · 03 SWOT Berbasis Bukti ✓ · 04 Saring Tren ✓ · 05 Fokus 3–5 Prioritas ✓',
    camDesc: 'camNull Checklist Track (cx: 920 -> 1000 -> 960, cy: 535 konstan)',
    vo: 'Sebelum menyerahkan hasil, periksa lima masalah umum: menganggap semua hal yang dimiliki sebagai keunggulan tanpa diuji VRIO, menyalin rantai nilai umum dari buku teks tanpa mencocokkannya dengan alur kerja nyata, mengisi SWOT dengan opini tanpa kaitan ke temuan sebelumnya, mengejar kabar terbaru yang ramai dibicarakan padahal belum tentu berdampak pada fungsi, serta memasukkan semua tren sebagai prioritas tinggi sehingga tim kehilangan fokus.',
    visual: 'Raka dan Nadia melakukan audit mutu melewati 5 Kartu Pemeriksaan Masalah Umum yang berubah dari peringatan ke centang hijau satu per satu mengikuti kalimat narator.'
  },
  {
    code: 'B16', kind: 'broll_anim', type: 'Full Animasi Storytelling (Rule 6 Physical Folder Handover)', frames: 726,
    slotIdx: 15, tA: 229.00, tB: 244.00,
    voPart: 'VO_3', voSlice: [94.500, 118.700], continuousGroup: 'V3',
    envName: 'Serah Terima Fisik Template 1 Lembar Penilaian Daya Saing & Tren Fungsi (Rule 6)',
    label: '01 Ringkasan · 02 Tabel VRIO · 03 Rantai Nilai · 04 SWOT · 05 Peta Tren · 06 Matriks 2×2 · Serah Terima ✓',
    camDesc: 'camNull Handover Push (cx: 940 -> 975 -> 960, z: 1.00 -> 1.03 -> 1.00)',
    vo: 'Seluruh hasil ini kamu rangkum dalam satu lembar penilaian daya saing dan tren fungsi yang memuat enam bagian: ringkasan posisi fungsi, tabel VRIO, temuan rantai nilai dan titik hambat, SWOT terhubung, daftar tren beserta horison waktunya, serta matriks dampak dan kemungkinan dengan tiga sampai lima prioritas utama.',
    visual: 'Raka menyerahkan fisik Map Dokumen 1 Lembar Penilaian Daya Saing & Tren (di atas telapak tangan dengan jari menggenggam bezel sesuai Rule 6) kepada Nadia, dikelilingi 6 bagian isi template.'
  },
  {
    code: 'B17', kind: 'broll_anim', type: 'Full Animasi Storytelling (nusanet_basecamp)', frames: 396,
    slotIdx: 16, tA: 244.00, tB: 251.00,
    voPart: 'VO_3', voSlice: [118.700, 131.900], continuousGroup: 'V3',
    envName: 'Jembatan Sintesis · Peta Eksternal (Video 1) + Daya Saing & Tren (Video 2) -> Rancangan Kebutuhan',
    label: '01 Peta Eksternal (Video 1) ✓ + 02 Daya Saing & Tren (Video 2) ✓ -> 03 Rancang Kebutuhan (Video 3) ✓',
    camDesc: 'camNull Synthesis Pan (cx: 930 -> 990 -> 960, cy: 535 konstan)',
    vo: 'Dengan menggabungkan peta lingkungan eksternal dari video sebelumnya dan penilaian daya saing serta tren dari video ini, kamu kini memiliki bahan lengkap untuk menemukan kesenjangan dan merancang kebutuhan fungsi pada video berikutnya.',
    visual: 'Dua pilar wawasan (Peta Lingkungan Eksternal + Penilaian Daya Saing & Tren) menyatu menjadi fondasi kokoh menuju Video 3: Menemukan Kesenjangan & Merancang Kebutuhan Fungsi.'
  },
  {
    code: 'B18', kind: 'broll_anim', type: 'Full Animasi Storytelling (Warm Character Outro)', frames: 126,
    slotIdx: 17, tA: 255.80, tB: 258.20,
    voPart: 'VO_3', voSlice: [131.900, 134.642], postPadSec: 1.458, continuousGroup: 'V3',
    envName: 'Plaza Utama NusaNet · Raka & Nadia Melambai Hangat (Sampai Jumpa!)',
    label: 'Sampai Jumpa!',
    camDesc: 'camNull Steady Medium-Wide (cx: 960, cy: 535, z: 1.00)',
    vo: 'Sampai jumpa di video selanjutnya.',
    visual: 'Adegan penutup hangat dan bersih tanpa distraksi: Raka dan Nadia tersenyum melambaikan tangan bersama satu kapsul solid "Sampai Jumpa!" (stroke: none, manpu: null).'
  }
];

let accFrames = 0;
const BLOCKS = RAW_BLOCKS.map((b, i) => {
  const vStart = accFrames / 30.0;
  const dur = b.frames / 30.0;
  accFrames += b.frames;
  const vEnd = accFrames / 30.0;
  return { ...b, idx: i + 1, vStart, vEnd, dur };
});

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

fs.writeFileSync(path.join(DIR, 'timeline_tc002_kb1_lu2_manifest.json'), JSON.stringify(BLOCKS, null, 2), 'utf8');

async function openBrowser(url, w = 1920, h = 1080) {
  const port = 9460 + Math.floor(Math.random() * 300);
  const udd = `/tmp/chr_lu2_${port}_${Date.now()}`;
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--window-size=${w},${h}`,
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${udd}`,
      url
    ],
    { stdio: 'ignore' }
  );
  const base = `http://127.0.0.1:${port}`;
  let pt = null;
  for (let i = 0; i < 80; i++) {
    try {
      const l = await fetch(base + '/json/list').then((r) => r.json());
      pt = l.find((t) => t.type === 'page');
      if (pt) break;
    } catch (e) {}
    await new Promise((r) => setTimeout(r, 150));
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
    width: w, height: h, deviceScaleFactor: 1, mobile: false
  });
  return {
    send,
    close: () => {
      try { ws.close(); } catch (e) {}
      try { chrome.kill(); } catch (e) {}
      setTimeout(() => {
        try { fs.rmSync(udd, { recursive: true, force: true }); } catch (e) {}
      }, 250);
    }
  };
}

// 4. Capture all 18 blocks (Early _a.jpg & Peak _b.jpg) at 1920x1080
const engineUrl = 'file://' + encodeURI(path.join(DIR, 'broll_engine.html'));
const b = await openBrowser(engineUrl, 1920, 1080);
for (let i = 0; i < 40; i++) {
  const r = await b.send('Runtime.evaluate', { expression: '!!(window.OPENER && window.OPENER.ready)', returnByValue: true });
  if (r.result?.result?.value) break;
  await new Promise((res) => setTimeout(res, 150));
}

for (const blk of BLOCKS) {
  const pad = String(blk.idx).padStart(2, '0');
  const evA = await b.send('Runtime.evaluate', { expression: `window.seekTo(${blk.tA.toFixed(3)}, ${blk.slotIdx})` });
  if (evA.result?.exceptionDetails) {
    console.error('SEEK EXCEPTION AT', blk.code, 'tA:', JSON.stringify(evA.result.exceptionDetails));
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 90));
  const sA = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const bufA = Buffer.from(sA.result.data, 'base64');
  fs.writeFileSync(path.join(snapDir, `blk${pad}_a.jpg`), bufA);
  fs.writeFileSync(path.join(snapDir, `${blk.code.toLowerCase()}_a.jpg`), bufA);

  const evB = await b.send('Runtime.evaluate', { expression: `window.seekTo(${blk.tB.toFixed(3)}, ${blk.slotIdx})` });
  if (evB.result?.exceptionDetails) {
    console.error('SEEK EXCEPTION AT', blk.code, 'tB:', JSON.stringify(evB.result.exceptionDetails));
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 90));
  const sB = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
  const bufB = Buffer.from(sB.result.data, 'base64');
  fs.writeFileSync(path.join(snapDir, `blk${pad}_b.jpg`), bufB);
  fs.writeFileSync(path.join(snapDir, `${blk.code.toLowerCase()}.jpg`), bufB);
  fs.writeFileSync(path.join(ART_DIR, `tc002_kb1_lu2_${blk.code.toLowerCase()}.jpg`), bufB);
  fs.writeFileSync(path.join(EXT_PREVIEW_DIR, `${pad}_${blk.code}.jpg`), bufB);
  console.log(`Captured ${blk.code} (Blok ${pad}) @ ${blk.tA}s & ${blk.tB}s`);
}

const errCheck = await b.send('Runtime.evaluate', {
  expression: 'JSON.stringify(window.__errs || [])',
  returnByValue: true
});
const errs = JSON.parse(errCheck.result?.result?.value || '[]');
b.close();
if (errs.length > 0) {
  console.error('RUNTIME ERRORS IN BROLL ENGINE:', errs);
  process.exit(1);
}

async function shotSheetPage(fileName, htmlContent, w, h) {
  const htmlPath = path.join(DIR, fileName + '.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  const pb = await openBrowser('file://' + encodeURI(htmlPath), w, h);
  await new Promise((r) => setTimeout(r, 950));
  const shot = await pb.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, captureBeyondViewport: true });
  const buf = Buffer.from(shot.result.data, 'base64');
  fs.writeFileSync(path.join(DIR, fileName + '.jpg'), buf);
  fs.writeFileSync(path.join(ART_DIR, fileName + '.jpg'), buf);
  fs.writeFileSync(path.join(EXT_PREVIEW_DIR, fileName + '.jpg'), buf);
  pb.close();
  console.log('Rendered Storyboard Sheet:', fileName + '.jpg');
}

const masterCardsHtml = BLOCKS.map((blk) => {
  const pad = String(blk.idx).padStart(2, '0');
  return `
    <div class="mcard">
      <div class="mhdr" style="background:#196C78;border-bottom:2px solid #5CE1E6;">
        <span class="mcode">BLOK ${pad} · ${blk.code}</span>
        <span class="mtime">${fmtTime(blk.vStart)} – ${fmtTime(blk.vEnd)} (${blk.dur.toFixed(2)}s)</span>
      </div>
      <div class="mimgs">
        <div class="mimgwrap"><img src="snapshots_kb1_lu2/blk${pad}_a.jpg"><span class="mtag">Awal</span></div>
        <div class="mimgwrap"><img src="snapshots_kb1_lu2/blk${pad}_b.jpg"><span class="mtag">Puncak</span></div>
      </div>
      <div class="mbody">
        <div class="menv">${blk.type} · ${blk.envName}</div>
        <div class="mvo">"${blk.vo}"</div>
      </div>
    </div>
  `;
}).join('\n');

const masterSheetHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700}
  body {
    margin: 0; padding: 28px 34px;
    width: 2640px; box-sizing: border-box;
    background: #0A1024; color: #FDFEFE;
    font-family: 'Poppins', sans-serif;
  }
  .top {
    display: flex; justify-content: space-between; align-items: center;
    background: linear-gradient(90deg, #131F4C, #1D6E7A);
    padding: 20px 28px; border-radius: 18px;
    border: 2px solid #5CE1E6; margin-bottom: 22px;
  }
  .top h1 { margin: 0; font-size: 25px; letter-spacing: 0.03em; }
  .top p { margin: 6px 0 0; font-size: 14.5px; color: #D6F6F8; letter-spacing: 0.02em; }
  .meta-pill {
    background: #0E1530; border: 2px solid #FFD56B; color: #FFD56B;
    padding: 10px 22px; border-radius: 999px; font-weight: 600; font-size: 15px; letter-spacing: 0.03em;
    white-space: nowrap;
  }
  .grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
  }
  .mcard {
    background: #131C3E; border: 1.5px solid rgba(92,225,230,0.38);
    border-radius: 14px; overflow: hidden; display: flex; flex-direction: column;
  }
  .mhdr {
    padding: 8px 14px; display: flex; justify-content: space-between; align-items: center;
    font-size: 13px; font-weight: 600;
  }
  .mcode { color: #FFD56B; letter-spacing: 0.04em; }
  .mtime { color: #FDFEFE; background: rgba(0,0,0,0.35); padding: 2px 9px; border-radius: 99px; }
  .mimgs { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; padding: 6px; background: #090E22; }
  .mimgwrap { position: relative; aspect-ratio: 16/9; overflow: hidden; border-radius: 6px; }
  .mimgwrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .mtag {
    position: absolute; bottom: 4px; right: 6px;
    background: rgba(10,16,36,0.82); color: #5CE1E6;
    font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px;
  }
  .mbody { padding: 9px 12px; font-size: 11.6px; line-height: 1.4; }
  .menv { color: #5CE1E6; font-weight: 600; margin-bottom: 4px; font-size: 11.4px; }
  .mvo { color: #E8EEF5; font-style: italic; }
</style>
</head>
<body>
  <div class="top">
    <div>
      <h1>MASTER STORYBOARD SHEET — TC-002 LEVEL 3 KB 1 LU 2: MENILAI DAYA SAING DAN TREN FUNGSI</h1>
      <p>Format: 100% Full Animasi Storytelling (isometric-picture-book × transit-map · 18 Babak B01–B18: Ekspedisi Pendaki, Benteng 4 Gerbang VRIO, Peta Rantai Nilai 5 Stasiun, Kompas SWOT, Menara Radar Tren, Matriks 2×2 & Serah Terima Rule 6)</p>
    </div>
    <div class="meta-pill">DURASI TOTAL: ${fmtTime(accFrames / 30.0)} (${(accFrames / 30.0).toFixed(2)}s) · 18 BLOK UTUH</div>
  </div>
  <div class="grid">
    ${masterCardsHtml}
  </div>
</body>
</html>`;

await shotSheetPage('Storyboard_Master_Sheet_TC002_KB1_LU2', masterSheetHtml, 2640, 2420);

console.log('ALL 18 BLOCKS & MASTER STORYBOARD SHEET FOR LU 2 GENERATED SUCCESSFULLY!');
process.exit(0);
