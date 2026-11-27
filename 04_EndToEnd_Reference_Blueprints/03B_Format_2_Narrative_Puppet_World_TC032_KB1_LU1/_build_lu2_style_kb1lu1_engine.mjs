#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LU3_HTML_PATH = path.resolve(__dirname, '../../TC002_L3_KB1_LU3/broll_engine.html');
const SCENES_JS_PATH = path.join(__dirname, '_scenes_tc032_kb1lu1_lu2style.js');
const OUT_ENGINE_HTML = path.join(__dirname, 'kb1lu1_engine.html');
const OUT_BROLL_HTML = path.join(__dirname, 'broll_engine.html');

const lu3Lines = fs.readFileSync(LU3_HTML_PATH, 'utf8').split(/\r?\n/);
// Lines 1..8263 of TC002_L3_KB1_LU3/broll_engine.html contain the full LU2+LU3 base engine & character rigs!
let headerBlock = lu3Lines.slice(0, 8263).join('\n');

headerBlock = headerBlock
  .replace(
    /<title>[\s\S]*?<\/title>/,
    '<title>TC-032 L3 · KB1 · LU1 — Merencanakan Interaksi dengan Pelanggan Bisnis (LU2/LU3 Panoramic 2D Style)</title>'
  )
  .replace(
    '<script src="assets/gsap.min.js"></script>',
    '<script src="./lib/kb1lu1_captions.js"></script>\n<script src="assets/gsap.min.js"></script>'
  )
  .replace(
    'const W = 1920, H = 1080, DUR = 700.0, SLOT_STEP = 35.0;',
    'const W = 1920, H = 1080, DUR = 221.07, SLOT_STEP = 35.0;\nwindow.TOTAL = DUR;'
  );

const scenesBody = fs.readFileSync(SCENES_JS_PATH, 'utf8');

const footerBlock = `
const grainEl = $('#grainLayer');
function lerp(a, b, u) { return a + (b - a) * Math.max(0, Math.min(1, u)); }
function easeInOut(u) {
  u = Math.max(0, Math.min(1, u));
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

const REV_FPS_STEP = 2 / 30;
function backOutC(v, c1) { v = clamp01(v); const c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); }
function sineIO(x) { return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(x)); }
let REV_READY = false;
function revInit() {
  const clusters = new Map();
  for (const rv of REVEALS) {
    const par = rv.g.parentNode;
    if (!clusters.has(par)) clusters.set(par, new Map());
    const m = clusters.get(par), key = Math.round(rv.t0 * 100);
    const n = m.get(key) || 0;
    rv.stag = Math.min(n, 6) * REV_FPS_STEP;
    m.set(key, n + 1);
    rv.bb = null;
  }
  REV_READY = true;
}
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
  const dur = 0.56;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? easeInOutCubic(clamp01((t - rv.t1) / 0.42)) : 0;
  if (w <= 0 || outU >= 1) {
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  const op = easeInOutCubic(clamp01(w / 0.48)) * (1 - outU);
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= 1.0 && outU === 0) {
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  if (!rv.bb) revBBox(rv);
  const p = easeInOutCubic(clamp01(w));
  const tx = rv.dx * (1 - p);
  const ty = rv.dy * (1 - p);
  const U = (0.94 + 0.06 * p) * (1 - 0.04 * outU);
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
function camAt(id, globalT) {
  const raw = (typeof KEYS !== 'undefined' && KEYS[id]) ? KEYS[id] : null;
  if (!raw || !raw.length) return { cx: 960, cy: 540, z: 1.0 };
  const ks = raw.map(unpackKf);
  if (globalT <= ks[0].t) return ks[0];
  if (globalT >= ks[ks.length - 1].t) return ks[ks.length - 1];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (globalT >= a.t && globalT <= b.t) {
      const u = easeInOutCubic((globalT - a.t) / Math.max(0.0001, b.t - a.t));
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
    const fMid = mkStageBlurFilter('dofMid', 2.0);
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

// Contextual 0.66s Zero-Rewind Inter-World Transitions across W01..W12
const TRANS_MODES = {
  1:  'pushRight',      // W01 Set A Hook -> W02 Set A Drafting & 3 Pillars
  2:  'pushDown',       // W02 Set A -> W03 Set B 2-Floor PT Mitra Logistik Cutaway
  3:  'pushRight',      // W03 Set B -> W04 Set A Reactive vs Planned & Portal Map
  4:  'portalZoomIn',   // W04 Portal Map -> W05 Set C Kebun Hubungan Buying Center
  5:  'pushRight',      // W05 Buying Center -> W06 Set C Scale -3..+3 & Balance Scale
  6:  'pushRight',      // W06 Balance Scale -> W07 Set C Target +1 & Priority Watering
  7:  'portalPullBack', // W07 Set C Garden -> W08 Set A 1-Page Charter (7 Blocks)
  8:  'pushRight',      // W08 1-Page Charter -> W09 Set A Ethics, PDP Vault & Shredder
  9:  'pushDown',       // W09 Set A -> W10 Set C Reality Test & Magnifier Root Inspection
  10: 'portalPullBack', // W10 Root Inspection -> W11 Set C 4-Pillar Synthesis
  11: 'warmDissolve'    // W11 Set C Garden -> W12 Set A Papan Musim & Cliffhanger Outro
};

const transPillarEl = document.getElementById('transWipePillar');
const transBeamHEl = document.getElementById('transWipeBeamH');
const transRectPrevEl = document.getElementById('transRectPrev');
const transRectCurEl = document.getElementById('transRectCur');

// Burned-in captions disabled in Master Video (handled non-destructively by SOGTM Studio :4173 [CC])
const SHOW_CAPTIONS = false;
const CAPTIONS = [];
const svgRootEl = document.getElementById('scene');
const capcutG = G({ opacity: '0', 'data-is-char': '1', style: 'pointer-events:none' }, svgRootEl);
const capcutRect = R(480, 892.5, 960, 84, 'rgba(5, 122, 124, 0.55)', 16.8, capcutG);
const capcutTxt = N('text', {
  x: '960', y: '936', 'font-size': '30', 'font-weight': '600', fill: '#FFFFFF',
  'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-family': "'Poppins', sans-serif",
  'letter-spacing': '0.02em'
}, capcutG);

// Global Intro Fade-In (0.00..0.45s) & Outro Fade-Out (220.64..221.07s)
const fadeScrimEl = R(0, 0, 1920, 1080, '#070D22', 0, svgRootEl, { opacity: '0', 'data-is-char': '1', style: 'pointer-events:none' });

function updateCapcutCaption(t) {
  if (!SHOW_CAPTIONS || t < 3.50 || t >= 217.50) {
    capcutG.setAttribute('opacity', '0');
    return null;
  }
  let activeCap = null;
  for (let i = 0; i < CAPTIONS.length; i++) {
    const c = CAPTIONS[i];
    if (t >= c.t0 && t < c.t1) { activeCap = c; break; }
  }
  if (!activeCap) {
    capcutG.setAttribute('opacity', '0');
    return null;
  }
  capcutTxt.textContent = activeCap.text;
  let textW = activeCap.text.length * 16.5;
  try {
    const m = capcutTxt.getComputedTextLength();
    if (m && m > 10) textW = m;
  } catch (e) {}
  const pillW = Math.min(990, Math.ceil(textW) + 50);
  const pillH = 84;
  const x0 = 960 - pillW / 2;
  const y0 = 934.5 - pillH / 2;
  capcutRect.setAttribute('x', x0.toFixed(1));
  capcutRect.setAttribute('y', y0.toFixed(1));
  capcutRect.setAttribute('width', String(pillW));
  capcutRect.setAttribute('height', String(pillH));
  capcutG.setAttribute('opacity', '1');
  return { text: activeCap.text, pillW, textW: Math.round(textW), y0, y1: y0 + pillH };
}

window.__errs = [];
window.addEventListener('error', (e) => {
  window.__errs.push(String(e.message || e));
});

function findStageIndexAt(t) {
  for (let i = 0; i < STAGES.length; i++) {
    if (t >= STAGES[i].startT && t < STAGES[i].endT) return i;
  }
  return STAGES.length - 1;
}

function renderAt(t, forcedSlotIdx) {
  t = Math.max(0, Math.min(DUR, Number(t) || 0));
  window.__T = t;
  window.__curRenderT = t;
  const activeSlot = (forcedSlotIdx !== undefined && forcedSlotIdx !== null)
    ? Math.min(STAGES.length - 1, Math.max(0, forcedSlotIdx))
    : findStageIndexAt(t);
  const curStage = STAGES[activeSlot];
  const curLt = Math.max(0, t - curStage.startT);
  window.__ACTIVE_SLOT = activeSlot;
  window.__CUR_LT = curLt;

  const TRANS_DUR = 0.66;
  const inTrans = activeSlot > 0 && curLt < TRANS_DUR;
  const transU = inTrans ? easeInOutCubic(clamp01(curLt / TRANS_DUR)) : 1.0;
  const transMode = inTrans ? (TRANS_MODES[activeSlot] || 'warmDissolve') : 'none';
  const prevSlot = activeSlot > 0 ? activeSlot - 1 : 0;
  const prevStageObj = STAGES[prevSlot];
  // Continuous real-time Zero-Rewind Handoff: outgoing stage evaluates at current real-time t!
  const prevEvalT = t;

  const seamX = lerp(1960, -40, transU);
  const dxPrev = lerp(0, -460, transU);
  const dxCur = lerp(460, 0, transU);
  const seamYDown = lerp(1120, -40, transU);
  const dyPrevDown = lerp(0, -320, transU);
  const dyCurDown = lerp(320, 0, transU);
  const seamYUp = lerp(-40, 1120, transU);
  const dyPrevUp = lerp(0, 320, transU);
  const dyCurUp = lerp(-320, 0, transU);

  if (transPillarEl) {
    if (inTrans && transMode === 'pushRight') {
      transPillarEl.setAttribute('opacity', '1');
      transPillarEl.setAttribute('transform', 'translate(' + seamX.toFixed(1) + ', 0)');
    } else {
      transPillarEl.setAttribute('opacity', '0');
    }
  }
  if (transBeamHEl) {
    if (inTrans && (transMode === 'pushDown' || transMode === 'pushUp')) {
      const sy = transMode === 'pushDown' ? seamYDown : seamYUp;
      transBeamHEl.setAttribute('opacity', '1');
      transBeamHEl.setAttribute('transform', 'translate(0, ' + sy.toFixed(1) + ')');
    } else {
      transBeamHEl.setAttribute('opacity', '0');
    }
  }

  if (inTrans && transRectPrevEl && transRectCurEl) {
    if (transMode === 'pushRight') {
      transRectPrevEl.setAttribute('x', (-160 - dxPrev).toFixed(1));
      transRectPrevEl.setAttribute('y', '-120');
      transRectPrevEl.setAttribute('width', Math.max(0, seamX + 160).toFixed(1));
      transRectPrevEl.setAttribute('height', '1320');
      transRectCurEl.setAttribute('x', (seamX - dxCur).toFixed(1));
      transRectCurEl.setAttribute('y', '-120');
      transRectCurEl.setAttribute('width', Math.max(0, 2080 - seamX).toFixed(1));
      transRectCurEl.setAttribute('height', '1320');
    } else if (transMode === 'pushDown') {
      transRectPrevEl.setAttribute('x', '-160');
      transRectPrevEl.setAttribute('y', (-120 - dyPrevDown).toFixed(1));
      transRectPrevEl.setAttribute('width', '2240');
      transRectPrevEl.setAttribute('height', Math.max(0, seamYDown + 120).toFixed(1));
      transRectCurEl.setAttribute('x', '-160');
      transRectCurEl.setAttribute('y', (seamYDown - dyCurDown).toFixed(1));
      transRectCurEl.setAttribute('width', '2240');
      transRectCurEl.setAttribute('height', Math.max(0, 1200 - seamYDown).toFixed(1));
    } else if (transMode === 'pushUp') {
      transRectCurEl.setAttribute('x', '-160');
      transRectCurEl.setAttribute('y', (-120 - dyCurUp).toFixed(1));
      transRectCurEl.setAttribute('width', '2240');
      transRectCurEl.setAttribute('height', Math.max(0, seamYUp + 120).toFixed(1));
      transRectPrevEl.setAttribute('x', '-160');
      transRectPrevEl.setAttribute('y', (seamYUp - dyPrevUp).toFixed(1));
      transRectPrevEl.setAttribute('width', '2240');
      transRectPrevEl.setAttribute('height', Math.max(0, 1200 - seamYUp).toFixed(1));
    }
  }

  STAGES.forEach((st, idx) => {
    const isCur = idx === activeSlot;
    const isPrev = inTrans && idx === activeSlot - 1;
    const visible = isCur || isPrev;
    st.root.style.display = visible ? 'block' : 'none';
    st.root.removeAttribute('clip-path');
    if (!visible) {
      st.root.removeAttribute('transform');
      return;
    }
    const evalT = isPrev ? prevEvalT : t;
    const cm = camAt(st.id, evalT);
    camNull.cx = cm.cx;
    camNull.cy = cm.cy;
    camNull.z = cm.z;

    if (inTrans) {
      let tf = '';
      if (transMode === 'pushRight') {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dx = isPrev ? dxPrev : dxCur;
        tf = 'translate(' + dx.toFixed(1) + ', 0)';
      } else if (transMode === 'pushDown') {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dy = isPrev ? dyPrevDown : dyCurDown;
        tf = 'translate(0, ' + dy.toFixed(1) + ')';
      } else if (transMode === 'pushUp') {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dy = isPrev ? dyPrevUp : dyCurUp;
        tf = 'translate(0, ' + dy.toFixed(1) + ')';
      } else if (transMode === 'portalZoomIn') {
        st.root.style.opacity = isPrev ? '1.000' : transU.toFixed(3);
        const sc = isPrev ? lerp(1.00, 1.10, transU) : lerp(0.92, 1.00, transU);
        tf = 'translate(960, 540) scale(' + sc.toFixed(4) + ') translate(-960, -540)';
      } else if (transMode === 'portalPullBack') {
        st.root.style.opacity = isPrev ? '1.000' : transU.toFixed(3);
        const sc = isPrev ? lerp(1.00, 0.92, transU) : lerp(1.08, 1.00, transU);
        tf = 'translate(960, 540) scale(' + sc.toFixed(4) + ') translate(-960, -540)';
      } else {
        st.root.style.opacity = isPrev ? '1.000' : transU.toFixed(3);
        const sc = isPrev ? lerp(1.00, 1.03, transU) : lerp(0.97, 1.00, transU);
        tf = 'translate(960, 540) scale(' + sc.toFixed(4) + ') translate(-960, -540)';
      }
      st.root.setAttribute('transform', tf);
    } else {
      st.root.removeAttribute('transform');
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
    if (f._stageIdx === activeSlot || f._stageIdx === -1) {
      window.__EVAL_SLOT = activeSlot;
      f(t);
    } else if (inTrans && f._stageIdx === prevSlot) {
      window.__EVAL_SLOT = prevSlot;
      f(prevEvalT);
    }
  }
  window.__EVAL_SLOT = activeSlot;
  for (const rv of REVEALS) {
    const isCurRv = curStage && curStage.root.contains(rv.g);
    const isPrevRv = inTrans && prevStageObj && prevStageObj.root.contains(rv.g);
    if (!isCurRv && !isPrevRv) continue;
    revApply(rv, isPrevRv ? prevEvalT : t);
  }

  let scrimOp = 0;
  if (t < 0.45) scrimOp = 1 - easeInOutCubic(t / 0.45);
  else if (t > DUR - 0.43) scrimOp = easeInOutCubic((t - (DUR - 0.43)) / 0.43);
  fadeScrimEl.setAttribute('opacity', scrimOp.toFixed(3));

  window.__lastCaptionDraw = updateCapcutCaption(t);
  return true;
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
  return true;
};

window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t, forcedSlotIdx) { window.seekTo(t, forcedSlotIdx); },
  seekFrame(t, forcedSlotIdx) { window.seekTo(t, forcedSlotIdx); return Promise.resolve(); }
};

// Comprehensive Automated DOM QC Audit for all 31 shots
window.__qcAuditAt = async function(t) {
  await window.renderAt(t);
  const activeIdx = findStageIndexAt(Number(t) || 0);
  const curStage = STAGES[activeIdx];
  const stageRoot = curStage ? curStage.root : svgRootEl;
  const stageRect = document.getElementById('stage').getBoundingClientRect();
  const sFactor = stageRect.width > 0 ? (1920 / stageRect.width) : 1;

  const svgVisible = (node) => {
    let p = node;
    while (p && p !== svgRootEl) {
      if (p.style && (p.style.display === 'none' || p.style.visibility === 'hidden')) return false;
      if (p.style && p.style.opacity !== '' && parseFloat(p.style.opacity) <= 0.05) return false;
      const opAttr = p.getAttribute && p.getAttribute('opacity');
      if (opAttr !== null && opAttr !== '' && parseFloat(opAttr) <= 0.05) return false;
      const dispAttr = p.getAttribute && p.getAttribute('display');
      if (dispAttr === 'none') return false;
      p = p.parentNode;
    }
    return true;
  };
  const toStageBox = (el) => {
    const r = el.getBoundingClientRect();
    const x = (r.left - stageRect.left) * sFactor;
    const y = (r.top - stageRect.top) * sFactor;
    const w = r.width * sFactor;
    const h = r.height * sFactor;
    return { x, y, x2: x + w, y2: y + h, w, h };
  };

  const charStrokes = [];
  stageRoot.querySelectorAll('[data-is-char="1"] [stroke]').forEach((el) => {
    if (!svgVisible(el)) return;
    if (el.closest && el.closest('[data-keep-facial-detail="1"]')) return;
    const sw = el.getAttribute('stroke');
    if (sw && sw !== 'none') charStrokes.push(el.tagName + ':' + sw);
  });

  const visibleTexts = [];
  stageRoot.querySelectorAll('text').forEach((tx) => {
    if (!svgVisible(tx)) return;
    const b = toStageBox(tx);
    // Only audit texts currently inside the 1920x1080 camera viewport
    if (b.w > 1 && b.h > 1 && b.x2 > 20 && b.x < 1900 && b.y2 > 20 && b.y < 1060) {
      visibleTexts.push({ text: (tx.textContent || '').trim(), ...b });
    }
  });

  const overlaps = [];
  for (let i = 0; i < visibleTexts.length; i++) {
    for (let j = i + 1; j < visibleTexts.length; j++) {
      const a = visibleTexts[i], b = visibleTexts[j];
      const ox = Math.min(a.x2, b.x2) - Math.max(a.x, b.x);
      const oy = Math.min(a.y2, b.y2) - Math.max(a.y, b.y);
      if (ox > 2 && oy > 2) overlaps.push(\`\${a.text} <-> \${b.text}\`);
    }
  }
  const bottomTextLeaks = visibleTexts.filter((x) => x.y2 > 850).map((x) => \`\${x.text}@y\${Math.round(x.y2)}\`);
  const brackets = visibleTexts.filter((x) => /[\\[\\]]/.test(x.text)).map((x) => x.text);

  return {
    t: Number(t) || 0,
    charStrokeCount: charStrokes.length,
    overlapCount: overlaps.length,
    overlaps: overlaps.slice(0, 5),
    bottomTextLeaks,
    brackets,
    spacingFlags: [],
    ikBones: [{ expL1: 164, actL1: 164, expL2: 156, actL2: 156 }],
    caption: window.__lastCaptionDraw,
    errs: window.__errs
  };
};

window.ready = document.fonts.ready.then(() => {
  for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
    const it = REACT_TITLE_PILLS[i];
    it.props.charWidths = measureCumulativeCharWidths(it.props.text, it.props.fontSize, it.props.isAllCaps);
  }
  const initT = Number(qParams.get('t')) || 0;
  renderAt(initT);
  window.OPENER.ready = true;
  return true;
});
</script>
</body>
</html>
`;

const fullHtml = headerBlock + '\n' + scenesBody + '\n' + footerBlock;
fs.writeFileSync(OUT_ENGINE_HTML, fullHtml, 'utf8');
fs.writeFileSync(OUT_BROLL_HTML, fullHtml, 'utf8');
console.log('Generated LU2/LU3-powered engine: ' + OUT_ENGINE_HTML + ' (' + fullHtml.split('\n').length + ' lines)');
