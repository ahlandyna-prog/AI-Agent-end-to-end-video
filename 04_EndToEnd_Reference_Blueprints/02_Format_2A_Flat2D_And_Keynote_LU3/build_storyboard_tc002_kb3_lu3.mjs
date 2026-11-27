import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ENGINE_SRC_DIR = path.join(__dirname, '../CRM_Program_Interaksi_LU3');
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_PREVIEW_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 3/Storyboard_Preview';
const EXT_LU_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 3';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const snapDir = path.join(DIR, 'Storyboard_Preview');

fs.mkdirSync(snapDir, { recursive: true });
fs.mkdirSync(ART_DIR, { recursive: true });
fs.mkdirSync(EXT_PREVIEW_DIR, { recursive: true });

// 1. Re-assemble scenes_tahap2_tc002_kb3_lu3.js from _studio_flat2d_base.js + _scenes_tc002_kb3_lu3.js
const baseJs = fs.readFileSync(path.join(DIR, '_studio_flat2d_base.js'), 'utf8');
const scJs = fs.readFileSync(path.join(DIR, '_scenes_tc002_kb3_lu3.js'), 'utf8');
fs.writeFileSync(path.join(DIR, 'scenes_tahap2_tc002_kb3_lu3.js'), baseJs + '\n' + scJs, 'utf8');

// 2. Extract SVG Rig + Flat 2D Multiplane Engine from CRM_Program_Interaksi_LU3
const lu3Master = fs.readFileSync(path.join(ENGINE_SRC_DIR, 'generate_lu3_master.mjs'), 'utf8');
const lu3Lines = lu3Master.split('\n');

const engineHeader = lu3Lines
  .slice(0, 3882)
  .join('\n')
  .replace(
    'Pemanfaatan CRM untuk Program Interaksi Pelanggan — Master Storyboard & Animasi (LU 3 · 17 Scene Metafora Kapal Pesiar)',
    'TC-002 L3 KB3 LU3 — Merancang Kebutuhan Perbaikan yang Terukur (18 Blocks Full Animasi Storytelling)'
  )
  .replace('const W = 1920, H = 1080, DUR = 220.0;', 'const W = 1920, H = 1080, DUR = 270.0;')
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
    `const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q1', 'Q2', 'Q3', 'Q4', 'VP', 'CX', 'UI', '24/7', 'UKM', 'PESTEL', 'SOP', 'SDM', 'IT', 'AI']);`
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
const scenesCode = fs.readFileSync(path.join(DIR, 'scenes_tahap2_tc002_kb3_lu3.js'), 'utf8').replace(/`/g, "'");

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
    const isOts = st.id.indexOf('_ots') !== -1;
    const fFar = mkStageBlurFilter('dofFar', 4.8);
    const fMid = mkStageBlurFilter('dofMid', 2.6);
    const fBok = mkStageBlurFilter('dofBokeh', isOts ? 3.2 : 4.2);
    if (st.bgFar) st.bgFar.setAttribute('filter', 'url(#' + fFar.fid + ')');
    if (st.bgMid) st.bgMid.setAttribute('filter', 'url(#' + fMid.fid + ')');
    if (st.hero) st.hero.removeAttribute('filter');
    if (st.fgBokeh) {
      st.fgBokeh.setAttribute('filter', 'url(#' + fBok.fid + ')');
      st.fgBokeh.setAttribute('opacity', '0.94');
    }
  }
});

const CONSEC_ANIM_SLOTS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
const SLOT_VO_DUR = [14.5, 11.75, 7.44, 12.01, 11.30, 14.5, 11.44, 14.5, 6.89, 14.5, 11.54, 14.5, 14.5, 14.5, 14.5, 14.5, 10.07, 2.73];

window.__errs = [];
window.addEventListener('error', (e) => {
  window.__errs.push(String(e.message || e));
});

function renderAt(t) {
  t = Math.max(0, Math.min(DUR, t));
  window.__T = t;
  const activeSlot = Math.min(STAGES.length - 1, Math.max(0, Math.floor((t + 0.0005) / 15.0)));
  const curStage = STAGES[activeSlot];
  const curLt = Math.max(0, t - curStage.startT);
  const TRANS_DUR = 0.65;
  const inTrans = CONSEC_ANIM_SLOTS.has(activeSlot) && curLt < TRANS_DUR;
  const transU = inTrans ? easeInOutCubic(clamp01(curLt / TRANS_DUR)) : 1.0;
  const prevSlot = activeSlot > 0 ? activeSlot - 1 : 0;
  const prevStageObj = STAGES[prevSlot];
  const prevEvalT = prevSlot * 15.0 + (SLOT_VO_DUR[prevSlot] || 12.0) + curLt;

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
      const isPrevCh = inTrans && prevStageObj && ch.place && prevStageObj.root.contains(ch.place);
      evaluateCharAt(ch, isPrevCh ? prevEvalT : t);
    }
  }
  for (const f of ANIMS) {
    if (inTrans && f._stageIdx === prevSlot) f(prevEvalT);
    else f(t);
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
  onUpdate() { renderAt(proxy.t); }
}, 0);

window.seekTo = function(t) {
  tl.pause(t, false);
  proxy.t = t;
  renderAt(t);
  renderAt(t);
  return true;
};

window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t) { window.seekTo(t); },
  seekFrame(t) { window.seekTo(t); return Promise.resolve(); }
};

document.fonts.ready.then(() => {
  for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
    const it = REACT_TITLE_PILLS[i];
    it.props.charWidths = measureCumulativeCharWidths(it.props.text, it.props.fontSize, it.props.isAllCaps);
  }
  renderAt(0);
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

const BLOCKS = [
  { idx: 1,  code: 'B01', slotIdx: 0,  tA: 1.8,   tB: 8.5,   vStart: 0.00,   vEnd: 15.16,  dur: 15.16,  envName: 'Studio Maket Arsitektur · Denah, Ukuran & Anggaran', vo: 'Gambar rumah belum bisa dibangun sebelum ada denah, ukuran & anggaran (6 langkah kebutuhan terukur 1 halaman).' },
  { idx: 2,  code: 'B02', slotIdx: 1,  tA: 18.5,  tB: 22.8,  vStart: 15.16,  vEnd: 26.91,  dur: 11.75,  envName: 'Jembatan Lintas Fungsi · 2 Prioritas Teratas NusaNet', vo: 'Kasus Raka di NusaNet: perbaikan alur aktivasi (#1) dan pelatihan petugas (#2) menempati urutan teratas.' },
  { idx: 3,  code: 'B03', slotIdx: 2,  tA: 32.2,  tB: 35.2,  vStart: 26.91,  vEnd: 34.35,  dur: 7.44,   envName: 'Jembatan Lintas Fungsi · Penjualan-Operasi-Keuangan', vo: 'Raka menyelaraskan penjualan, operasi, dan keuangan sebelum anggaran diajukan.' },
  { idx: 4,  code: 'B04', slotIdx: 3,  tA: 48.5,  tB: 53.8,  vStart: 34.35,  vEnd: 46.36,  dur: 12.01,  envName: 'Studio Spesifikasi · Langkah 1: 5 Unsur Kebutuhan', vo: 'Langkah 1: Rumuskan kebutuhan terukur dengan 5 unsur (pihak, kebutuhan, tujuan, waktu, indikator-dasar-target).' },
  { idx: 5,  code: 'B05', slotIdx: 4,  tA: 62.5,  tB: 68.2,  vStart: 46.36,  vEnd: 57.66,  dur: 11.30,  envName: 'Studio Spesifikasi · Hasil Terukur vs Solusi Menyamar', vo: 'Aktivasi 6→3 hari dalam 2 kuartal. Hindari solusi menyamar: tulis hasil yang dibutuhkan, bukan alat.' },
  { idx: 6,  code: 'B06', slotIdx: 5,  tA: 79.5,  tB: 85.8,  vStart: 57.66,  vEnd: 72.55,  dur: 14.89,  envName: 'Atrium Milestone · Langkah 2: Target Bersama 4 Tahap', vo: 'Langkah 2: Tetapkan target bersama (usulan data, bahas pelaksana, selaraskan fungsi lain, tinjau atasan + alasan).' },
  { idx: 7,  code: 'B07', slotIdx: 6,  tA: 93.5,  tB: 99.2,  vStart: 72.55,  vEnd: 83.99,  dur: 11.44,  envName: 'Aula Neraca · Langkah 3: Timbang 5 Dimensi Keputusan', vo: 'Langkah 3: Timbang 5 hal (manfaat, biaya, risiko & cadangan, dampak jangka panjang & etika, batas wewenang).' },
  { idx: 8,  code: 'B08', slotIdx: 7,  tA: 107.8, tB: 117.2, vStart: 83.99,  vEnd: 100.23, dur: 16.24,  envName: 'Aula Neraca · Bukti Survei 39% AI & Biaya Tersembunyi', vo: 'Manfaat wajib dapat diuji (survei global 39% dampak AI ke laba) + hitung biaya tersembunyi (waktu pimpinan petugas).' },
  { idx: 9,  code: 'B09', slotIdx: 8,  tA: 122.5, tB: 125.6, vStart: 100.23, vEnd: 107.12, dur: 6.89,   envName: 'Arena Uji Coba · Langkah 4: 4 Unsur Rencana Uji Coba', vo: 'Langkah 4: Rencanakan uji coba dengan 4 unsur (cakupan, pembanding, ukuran, syarat lanjut).' },
  { idx: 10, code: 'B10', slotIdx: 9,  tA: 138.8, tB: 144.2, vStart: 107.12, vEnd: 121.64, dur: 14.52,  envName: 'Arena Uji Coba · 2 Kota × 6 Minggu (Syarat ≤ 4 Hari)', vo: 'Uji di 2 kota selama 6 minggu vs 6 minggu sebelumnya, syarat lanjut ≤ 4 hari kerja ditulis sebelum mulai.' },
  { idx: 11, code: 'B11', slotIdx: 10, tA: 154.0, tB: 159.4, vStart: 121.64, vEnd: 133.18, dur: 11.54,  envName: 'Arena Uji Coba · Peta Pengaruh × Minat Pihak Terkait', vo: 'Petakan keterlibatan pihak terkait: atasan sejak awal, operasi berunding, petugas masukan, keuangan ringkasan.' },
  { idx: 12, code: 'B12', slotIdx: 11, tA: 170.5, tB: 179.4, vStart: 133.18, vEnd: 150.46, dur: 17.28,  envName: 'Aula Dossier Eksekutif · Langkah 5: Usulan 1 Halaman', vo: 'Langkah 5: Susun usulan 1 halaman dengan 8 bagian inti termasuk batas wewenang mandiri & persetujuan atasan.' },
  { idx: 13, code: 'B13', slotIdx: 12, tA: 183.2, tB: 192.8, vStart: 150.46, vEnd: 167.56, dur: 17.10,  envName: 'Aula Dossier · Buka Keputusan & Serah Terima (Rule 6)', vo: 'Buka dengan keputusan yang diminta, rincian ke lampiran, serah terima fisik Dossier 1 Halaman (Rule 6 Raka → Nadia).' },
  { idx: 14, code: 'B14', slotIdx: 13, tA: 200.0, tB: 208.2, vStart: 167.56, vEnd: 192.02, dur: 24.46,  envName: 'Ruang Evaluasi · Langkah 6: Tinjau Berkala & Pemicu', vo: 'Langkah 6: Tinjau berkala (mingguan, kuartalan, tahunan) + pemicu luar jadwal (turun 3 periode berturut-turut).' },
  { idx: 15, code: 'B15', slotIdx: 14, tA: 214.5, tB: 222.4, vStart: 192.02, vEnd: 219.66, dur: 27.64,  envName: 'Ruang Rapat OTS · Kebiasaan Membantu vs Hindari', vo: 'Lakukan: tulis sebagai hasil & ambang di awal. Hindari: solusi menyamar alat & menggeser standar setelah hasil.' },
  { idx: 16, code: 'B16', slotIdx: 15, tA: 231.0, tB: 238.0, vStart: 219.66, vEnd: 247.42, dur: 27.76,  envName: 'Aula Dossier · Solusi 6 Kendala Umum Perancangan', vo: 'Solusi 6 kendala umum: tulis hasil, libatkan pelaksana, penyelarasan fungsi, angka teruji, area beragam & 1 halaman.' },
  { idx: 17, code: 'B17', slotIdx: 16, tA: 243.5, tB: 249.2, vStart: 247.42, vEnd: 257.49, dur: 10.07,  envName: 'Studio Maket · Rangkuman Utuh 6 Langkah Kebutuhan', vo: 'Menutup perjalanan dari membaca data dan mencari peluang hingga merancang kebutuhan terukur dalam 1 halaman.' },
  { idx: 18, code: 'B18', slotIdx: 17, tA: 255.8, tB: 256.8, vStart: 257.49, vEnd: 260.22, dur: 2.73,   envName: 'Plaza Arsitektur · Penutup Hangat (Sampai Jumpa!)', vo: 'Sampai jumpa di video lainnya.' }
];

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return String(m).padStart(2, '0') + ':' + s;
}

let _chromeSeq = 0;
async function openBrowser(url, w, h) {
  const udd = path.join(DIR, '.chrome_sb_lu3_' + (++_chromeSeq));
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
  for (let i = 0; i < 30; i++) {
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

const engineUrl = 'file://' + encodeURI(path.join(DIR, 'broll_engine.html').replace(/#/g, '%23'));
const b = await openBrowser(engineUrl, 1920, 1080);
for (let i = 0; i < 40; i++) {
  const r = await b.send('Runtime.evaluate', { expression: '!!(window.OPENER && window.OPENER.ready)', returnByValue: true });
  if (r.result?.result?.value) break;
  await new Promise((res) => setTimeout(res, 150));
}

for (const blk of BLOCKS) {
  const pad = String(blk.idx).padStart(2, '0');
  const code = blk.code.toLowerCase();

  const evA = await b.send('Runtime.evaluate', { expression: `window.seekTo(${blk.tA.toFixed(3)})` });
  if (evA.result?.exceptionDetails) {
    console.error('SEEK EXCEPTION AT', blk.code, 'tA:', JSON.stringify(evA.result.exceptionDetails));
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 80));
  const sA = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const bufA = Buffer.from(sA.result.data, 'base64');
  fs.writeFileSync(path.join(snapDir, `${code}_a.jpg`), bufA);

  const evB = await b.send('Runtime.evaluate', { expression: `window.seekTo(${blk.tB.toFixed(3)})` });
  if (evB.result?.exceptionDetails) {
    console.error('SEEK EXCEPTION AT', blk.code, 'tB:', JSON.stringify(evB.result.exceptionDetails));
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 80));
  const sB = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
  const bufB = Buffer.from(sB.result.data, 'base64');
  fs.writeFileSync(path.join(snapDir, `${code}_b.jpg`), bufB);
  fs.writeFileSync(path.join(snapDir, `${code}.jpg`), bufB);
  fs.writeFileSync(path.join(ART_DIR, `tc002_kb3_lu3_${code}.jpg`), bufB);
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

const masterCardsHtml = BLOCKS.map((blk) => {
  const pad = String(blk.idx).padStart(2, '0');
  const code = blk.code.toLowerCase();
  return `
    <div class="mcard">
      <div class="mhdr" style="background:#196C78;border-bottom:2px solid #5CE1E6;">
        <span class="mcode">BLOK ${pad} · ${blk.code}</span>
        <span class="mtime">${fmtTime(blk.vStart)} – ${fmtTime(blk.vEnd)} (${blk.dur.toFixed(2)}s)</span>
      </div>
      <div class="mimgs">
        <div class="mimgwrap"><img src="Storyboard_Preview/${code}_a.jpg"><span class="mtag">Awal</span></div>
        <div class="mimgwrap"><img src="Storyboard_Preview/${code}_b.jpg"><span class="mtag">Puncak</span></div>
      </div>
      <div class="mbody">
        <div class="menv">Full Animasi Storytelling · ${blk.envName}</div>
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
  .mbody { padding: 9px 12px; font-size: 12px; line-height: 1.4; }
  .menv { color: #5CE1E6; font-weight: 600; margin-bottom: 4px; font-size: 12px; }
  .mvo { color: #E8EEF5; font-style: italic; }
</style>
</head>
<body>
  <div class="top">
    <div>
      <h1>MASTER STORYBOARD SHEET — TC-002 LEVEL 3 KB 3 LU 3: MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR</h1>
      <p>Format: 100% Full Animasi Storytelling (18 Blok B01–B18) · Lemo-Opuscar World: white-model × halftone-dossier · 0% Stroke · Rule 6 Handover</p>
    </div>
    <div class="meta-pill">DURASI TOTAL: 04:20.22 (260.22s) · 18 BLOK FULL ANIMASI</div>
  </div>
  <div class="grid">
    ${masterCardsHtml}
  </div>
</body>
</html>`;

const sheetHtmlPath = path.join(DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.html');
fs.writeFileSync(sheetHtmlPath, masterSheetHtml, 'utf8');
const pb = await openBrowser('file://' + encodeURI(sheetHtmlPath.replace(/#/g, '%23')), 2640, 2260);
await new Promise((r) => setTimeout(r, 950));
const shot = await pb.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, captureBeyondViewport: true });
const sheetBuf = Buffer.from(shot.result.data, 'base64');
pb.close();

fs.writeFileSync(path.join(DIR, 'Storyboard_Master_Sheet.jpg'), sheetBuf);
fs.writeFileSync(path.join(snapDir, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg'), sheetBuf);
fs.writeFileSync(path.join(ART_DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg'), sheetBuf);
fs.writeFileSync(path.join(EXT_LU_DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg'), sheetBuf);
fs.writeFileSync(path.join(EXT_PREVIEW_DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg'), sheetBuf);

console.log('Rendered Storyboard_Master_Sheet_TC002_KB3_LU3.jpg successfully!');
process.exit(0);
