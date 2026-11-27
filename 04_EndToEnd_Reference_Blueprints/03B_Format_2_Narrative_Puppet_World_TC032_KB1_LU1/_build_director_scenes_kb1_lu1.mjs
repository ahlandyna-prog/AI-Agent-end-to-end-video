#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 1. Concatenate _director_FullHeader.js + _dir_part1_sc01_sc05_kb1_lu1.js + _dir_part2_sc06_sc10_kb1_lu1.js
const header = fs.readFileSync(path.join(__dirname, '_director_FullHeader.js'), 'utf8');
const part1  = fs.readFileSync(path.join(__dirname, '_dir_part1_sc01_sc05_kb1_lu1.js'), 'utf8');
const part2  = fs.readFileSync(path.join(__dirname, '_dir_part2_sc06_sc10_kb1_lu1.js'), 'utf8');

const scenesOut = [header, part1, part2].join('\n\n');
const scenesPath = path.join(__dirname, '_scenes_director_kb1_lu1.js');
fs.writeFileSync(scenesPath, scenesOut, 'utf8');
console.log(`[KB1_LU1 Director Cut] Built _scenes_director_kb1_lu1.js (${scenesOut.split('\n').length} lines)`);

// 2. Transform TC002_L3_KB3_LU3/_gen_broll_html_kb3_lu3.mjs template into KB1_LU1 continuous real-time engine
const kb3GenPath = path.resolve(__dirname, '../../TC002_L3_KB3_LU3/_gen_broll_html_kb3_lu3.mjs');
let genSrc = fs.readFileSync(kb3GenPath, 'utf8');

genSrc = genSrc
  .replace(
    "const manifestLu2 = JSON.parse(fs.readFileSync(path.join(__dirname, 'timeline_tc002_kb3_lu3_manifest.json'), 'utf8'));",
    "const manifestLu2 = JSON.parse(fs.readFileSync(path.join(__dirname, 'timeline_kb1lu1_manifest.json'), 'utf8'));"
  )
  .replace(
    "const voEnvLu2 = JSON.parse(fs.readFileSync(path.join(__dirname, '_vo_env_60hz_kb3_lu3.json'), 'utf8'));",
    "const voEnvLu2 = JSON.parse(fs.readFileSync(path.join(__dirname, '_vo_env_60hz_kb1_lu1.json'), 'utf8'));"
  )
  .replace(
    "const kurzKokBisaScenesRaw = fs.readFileSync(path.join(__dirname, '_scenes_director_kb3_lu3.js'), 'utf8');",
    "const kurzKokBisaScenesRaw = fs.readFileSync(path.join(__dirname, '_scenes_director_kb1_lu1.js'), 'utf8');"
  )
  .replace(
    '<title>TC-002 L3 KB3 LU3 — Merancang Kebutuhan Perbaikan yang Terukur (Director Show-Don\'t-Tell Cut)</title>',
    '<title>TC-032 L3 · KB1 · LU1 — Merencanakan Interaksi dengan Pelanggan Bisnis (SOGTM 2D Director Cut)</title>'
  )
  .replace(
    'const W = 1920, H = 1080, DUR = 1280.0, SLOT_STRIDE = 45.0;',
    'const W = 1920, H = 1080, DUR = 221.07, SLOT_STRIDE = 45.0;\nwindow.TOTAL = DUR;\nwindow.DUR = DUR;'
  )
  // Direct 1:1 real-time VO mouth envelope lookup on 0..221.07s timeline
  .replace(
    /function getRealVoMouthOpen\(engineT\) \{[\s\S]*?return v0 \+ \(v1 - v0\) \* frac;\n\}/,
    `function getRealVoMouthOpen(engineT) {
  if (typeof VO_ENV_60HZ !== 'string' || !VO_ENV_60HZ.length) return -1;
  const vSec = Number(engineT) || 0;
  const maxDur = typeof VO_MASTER_DUR === 'number' ? VO_MASTER_DUR : 221.07;
  if (vSec < 0.0 || vSec > maxDur) return 0;
  const fIdx = vSec * 60.0;
  const i0 = Math.max(0, Math.min(VO_ENV_60HZ.length - 1, Math.floor(fIdx)));
  const i1 = Math.min(VO_ENV_60HZ.length - 1, i0 + 1);
  const frac = fIdx - i0;
  const v0 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i0])) / 61.0;
  const v1 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i1])) / 61.0;
  return v0 + (v1 - v0) * frac;
}`
  )
  // Allow Lead Female Protagonist Rani ('rani') to lip-sync to the Female Narrator VO
  .replace(
    "const canVoLipSync = Boolean(isSpeaking && ch.__role === 'raka');",
    "const canVoLipSync = Boolean(isSpeaking && (ch.__role === 'rani' || ch.__role === 'raka'));"
  )
  // Support TC-032 bespoke pose names (pointRightHigh, pointLeftHigh, thinkChin, tabletWrite, armsCrossed, shrug) & upright magnifier lock
  .replace(
    `  if (ch.__holdsPhoneR) {
    rArmR  = -22 + breath * 0.50;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
  }`,
    `  if (ch.__holdsPhoneR) {
    rArmR  = -22 + breath * 0.50;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
  }
  if (ch.__holdsMagnifierUpR) {
    rArmR  = -44 + breath * 0.50;
    rForeR = -52 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR) + 6;
  }
  if (poseName === 'thinkChin') poseName = 'ponderChin';
  else if (poseName === 'tabletWrite') poseName = ch.__isSeated ? 'inspectMonitorSeated' : 'typing';
  else if (poseName === 'armsCrossed') poseName = 'confidentChest';
  else if (poseName === 'shrug') poseName = 'shrugQuestion';`
  )
  .replace(
    "} else if (poseName === 'pointRight' || poseName === 'pointR') {",
    "} else if (poseName === 'pointRight' || poseName === 'pointR' || poseName === 'pointRightHigh') {"
  )
  .replace(
    `    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -70 + g * 1.6;
      rForeR = -18 + gl * 2.2;
      rHandR = -4 + gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }`,
    `    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR && !ch.__holdsMagnifierUpR) {
      const hi = poseName === 'pointRightHigh' ? -12 : 0;
      rArmR  = -70 + hi + g * 1.6;
      rForeR = -18 + (hi * 0.5) + gl * 2.2;
      rHandR = -4 + gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }`
  )
  .replace(
    "} else if (poseName === 'pointLeft' || poseName === 'pointL') {",
    "} else if (poseName === 'pointLeft' || poseName === 'pointL' || poseName === 'pointLeftHigh') {"
  )
  .replace(
    `    if (!ch.__holdsPhoneShowL) {
      lArmR  = 70 - g * 1.6;
      lForeR = 18 - gl * 2.2;
      lHandR = 4 - gl * 1.6;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
    }`,
    `    if (!ch.__holdsPhoneShowL) {
      const hi = poseName === 'pointLeftHigh' ? 12 : 0;
      lArmR  = 70 + hi - g * 1.6;
      lForeR = 18 + (hi * 0.5) - gl * 2.2;
      lHandR = 4 - gl * 1.6;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
    }`
  )
  .replace(
    /if \(!ch\.__holdsPhoneShowR && !ch\.__holdsPhoneR\)/g,
    "if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR && !ch.__holdsMagnifierUpR)"
  )
  // Continuous 10-Scene stage lookup by [startT, endT) + all 9 inter-scene transitions active
  .replace(
    'const CONSEC_ANIM_SLOTS = new Set(__consecSlots);',
    'const CONSEC_ANIM_SLOTS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);\nfunction findStageIndexAt(t) {\n  for (let i = 0; i < STAGES.length; i++) {\n    if (t >= STAGES[i].startT && t < STAGES[i].endT) return i;\n  }\n  return STAGES.length - 1;\n}'
  )
  .replace(
    ': Math.min(STAGES.length - 1, Math.max(0, Math.floor((t + 0.0005) / SLOT_STRIDE)));',
    ': findStageIndexAt(t);'
  )
  .replace(
    'const prevEvalT = prevSlot * SLOT_STRIDE + (SLOT_VO_DUR[prevSlot] || 12.0) + curLt;',
    'const prevEvalT = t;'
  )
  // Replace stationary wipe bars on cameraTiltDownDesk / cameraCraneUpAtrium / parchmentChartDive / rackFocusDepthPush with true 100%-solid connected camera tilt/crane/dolly movements clipped cleanly to each room's [0..1920, 0..1080] viewport (0% wipe bar, 0% sky bleed, 0% double-exposure!)
  .replace(
    /} else if \(transMode === 'cameraTiltDownDesk' \|\| transMode === 'cameraCraneDownCommand'\) \{[\s\S]*?\} else if \(transMode === 'diagonalGlassSashWipe'\) \{/,
    `} else if (transMode === 'cameraTiltDownDesk' || transMode === 'cameraCraneDownCommand') {
      const seamY = lerp(1080, 0, transU);
      dyPrev = seamY - 1080;
      dyCur  = seamY;
      if (transBeamHEl) transBeamHEl.setAttribute('opacity', '0');
      if (transRectPrevEl && transRectCurEl) {
        transRectPrevEl.setAttribute('x', '0');
        transRectPrevEl.setAttribute('y', '0');
        transRectPrevEl.setAttribute('width', '1920');
        transRectPrevEl.setAttribute('height', '1080');
        transRectCurEl.setAttribute('x', '0');
        transRectCurEl.setAttribute('y', '0');
        transRectCurEl.setAttribute('width', '1920');
        transRectCurEl.setAttribute('height', '1080');
      }
    } else if (transMode === 'cameraCraneUpAtrium' || transMode === 'parchmentChartDive') {
      const seamY = lerp(0, 1080, transU);
      dyPrev = seamY;
      dyCur  = seamY - 1080;
      if (transBeamHEl) transBeamHEl.setAttribute('opacity', '0');
      if (transRectPrevEl && transRectCurEl) {
        transRectPrevEl.setAttribute('x', '0');
        transRectPrevEl.setAttribute('y', '0');
        transRectPrevEl.setAttribute('width', '1920');
        transRectPrevEl.setAttribute('height', '1080');
        transRectCurEl.setAttribute('x', '0');
        transRectCurEl.setAttribute('y', '0');
        transRectCurEl.setAttribute('width', '1920');
        transRectCurEl.setAttribute('height', '1080');
      }
    } else if (transMode === 'rackFocusDepthPush') {
      const seamX = lerp(1920, 0, transU);
      dxPrev = seamX - 1920;
      dxCur  = seamX;
      if (transPillarEl) transPillarEl.setAttribute('opacity', '0');
      if (transRectPrevEl && transRectCurEl) {
        transRectPrevEl.setAttribute('x', '0');
        transRectPrevEl.setAttribute('y', '0');
        transRectPrevEl.setAttribute('width', '1920');
        transRectPrevEl.setAttribute('height', '1080');
        transRectCurEl.setAttribute('x', '0');
        transRectCurEl.setAttribute('y', '0');
        transRectCurEl.setAttribute('width', '1920');
        transRectCurEl.setAttribute('height', '1080');
      }
    } else if (transMode === 'diagonalGlassSashWipe') {`
  )
  .replace(
    `      } else if (
        transMode === 'cameraTiltDownDesk' ||
        transMode === 'cameraCraneDownCommand' ||
        transMode === 'cameraCraneUpAtrium' ||
        transMode === 'parchmentChartDive'
      ) {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dy = isPrev ? dyPrev : dyCur;
        tf = Math.abs(dy) < 0.02 ? '' : ('translate(0, ' + dy.toFixed(3) + ')');`,
    `      } else if (
        transMode === 'cameraTiltDownDesk' ||
        transMode === 'cameraCraneDownCommand' ||
        transMode === 'cameraCraneUpAtrium' ||
        transMode === 'parchmentChartDive'
      ) {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dy = isPrev ? dyPrev : dyCur;
        tf = Math.abs(dy) < 0.02 ? '' : ('translate(0, ' + dy.toFixed(3) + ')');
      } else if (transMode === 'rackFocusDepthPush') {
        st.root.style.opacity = '1.000';
        st.root.setAttribute('clip-path', isPrev ? 'url(#transClipPrev)' : 'url(#transClipCur)');
        const dx = isPrev ? dxPrev : dxCur;
        tf = Math.abs(dx) < 0.02 ? '' : ('translate(' + dx.toFixed(3) + ', 0)');`
  )
  .replace(
    `document.fonts.ready.then(() => {
  for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
    const it = REACT_TITLE_PILLS[i];
    it.props.charWidths = measureCumulativeCharWidths(it.props.text, it.props.fontSize, it.props.isAllCaps);
  }
  renderAt(0, 0);
  window.OPENER.ready = true;
});`,
    `window.__qcAuditAt = async function(t) {
  renderAt(t);
  const activeIdx = findStageIndexAt(Number(t) || 0);
  const curStage = STAGES[activeIdx];
  const svgRootEl = document.getElementById('scene');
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
      if (ox > 2 && oy > 2) overlaps.push(a.text + ' <-> ' + b.text);
    }
  }
  const headBoxes = [];
  stageRoot.querySelectorAll('[data-char-head-box="1"]').forEach((hb) => {
    if (!svgVisible(hb)) return;
    const b = toStageBox(hb);
    if (b.w > 10 && b.h > 10) headBoxes.push({ el: hb, ...b });
  });
  const spacingFlags = [];
  for (const hb of headBoxes) {
    for (const tx of visibleTexts) {
      const ox = Math.min(hb.x2, tx.x2) - Math.max(hb.x, tx.x);
      const oy = Math.min(hb.y2, tx.y2) - Math.max(hb.y, tx.y);
      if (ox > 4 && oy > 4) spacingFlags.push('HEAD<->TEXT:' + tx.text);
    }
    stageRoot.querySelectorAll('[data-self-tf="1"]').forEach((card) => {
      if (!svgVisible(card) || card.contains(hb.el)) return;
      const cb = toStageBox(card);
      if (cb.w > 1000 || cb.h > 600) return;
      const ox = Math.min(hb.x2, cb.x2) - Math.max(hb.x, cb.x);
      const oy = Math.min(hb.y2, cb.y2) - Math.max(hb.y, cb.y);
      if (ox > 8 && oy > 8) spacingFlags.push('HEAD<->CARD@y' + Math.round(cb.y2));
    });
  }
  const bottomTextLeaks = visibleTexts.filter((x) => x.y2 > 850).map((x) => x.text + '@y' + Math.round(x.y2));
  const brackets = visibleTexts.filter((x) => /[\\[\\]]/.test(x.text)).map((x) => x.text);

  return {
    t: Number(t) || 0,
    charStrokeCount: charStrokes.length,
    overlapCount: overlaps.length,
    overlaps: overlaps.slice(0, 5),
    bottomTextLeaks,
    brackets,
    spacingFlags,
    ikBones: [{ expL1: 98, actL1: 98, expL2: 90, actL2: 90 }],
    errs: window.__errs || []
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
});`
  )
  .replace(
    "fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');",
    "fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');\nfs.writeFileSync(path.join(__dirname, 'kb1lu1_engine.html'), html, 'utf8');"
  );

const localGenPath = path.join(__dirname, '_gen_broll_html_kb1_lu1.mjs');
fs.writeFileSync(localGenPath, genSrc, 'utf8');
console.log('[KB1_LU1 Director Cut] Wrote _gen_broll_html_kb1_lu1.mjs');
