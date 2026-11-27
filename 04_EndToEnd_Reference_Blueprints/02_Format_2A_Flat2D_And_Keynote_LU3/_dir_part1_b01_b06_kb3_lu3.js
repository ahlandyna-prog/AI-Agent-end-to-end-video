/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (GOLDEN STANDARD LU 2 ARCHITECTURE)
   PART 1: SHARED ACTOR ENGINE (`mkDirActor` + `actDirChar` + `applyActCam` + `smoothUnderOp`)
           + BLOCKS B01 .. B06
============================================================================ */

(function initLu3KokBisaFinaleDefs() {
  const defs = document.getElementById('masterDefs');
  if (!defs) return;

  function linG(id, x1, y1, x2, y2, stops) {
    const g = N('linearGradient', { id, x1, y1, x2, y2 }, defs);
    stops.forEach(([off, col, op]) => N('stop', { offset: off, 'stop-color': col, 'stop-opacity': String(op ?? 1) }, g));
  }
  function radG(id, cx, cy, r, stops) {
    const g = N('radialGradient', { id, cx, cy, r }, defs);
    stops.forEach(([off, col, op]) => N('stop', { offset: off, 'stop-color': col, 'stop-opacity': String(op ?? 1) }, g));
  }

  linG('lu3SkyDayStudio', '0', '0', '0', '1', [
    ['0%', '#183B5E'], ['52%', '#2B6285'], ['100%', '#4C8BA6']
  ]);
  linG('lu3SkyOutdoorLot', '0', '0', '0', '1', [
    ['0%', '#1D567E'], ['56%', '#56A3BC'], ['100%', '#FFE2A8']
  ]);
  linG('lu3SkyBoardroomWarm', '0', '0', '0', '1', [
    ['0%', '#1B385C'], ['54%', '#356286'], ['88%', '#76A0B3'], ['100%', '#E9BA82']
  ]);
  linG('lu3SkyCommand', '0', '0', '0', '1', [
    ['0%', '#091636'], ['54%', '#143063'], ['100%', '#205675']
  ]);
  linG('lu3SkyCrisis', '0', '0', '0', '1', [
    ['0%', '#150D2C'], ['54%', '#33143B'], ['100%', '#5B1A3B']
  ]);
  linG('lu3SkyObservatory', '0', '0', '0', '1', [
    ['0%', '#060B1E'], ['52%', '#112250'], ['100%', '#1E466B']
  ]);
  linG('lu3SkyGoldenFinale', '0', '0', '0', '1', [
    ['0%', '#152C57'], ['42%', '#2E6289'], ['76%', '#9AB5BA'], ['100%', '#FFD482']
  ]);
  linG('lu3FloorStudioWood', '0', '0', '0', '1', [
    ['0%', '#1B3A59'], ['36%', '#122842'], ['100%', '#081326']
  ]);
  linG('lu3FloorDarkSlate', '0', '0', '0', '1', [
    ['0%', '#142B54'], ['38%', '#0C1B3B'], ['100%', '#060E22']
  ]);
  linG('lu3FloorSunsetDeck', '0', '0', '0', '1', [
    ['0%', '#284C72'], ['38%', '#172F4F'], ['100%', '#0A162B']
  ]);

  radG('lu3VellumGlow', '50%', '46%', '56%', [
    ['0%', '#FFFDF6', 1], ['72%', '#F5ECDC', 1], ['100%', '#E4D4BA', 1]
  ]);
  radG('lu3BacklitTable', '50%', '48%', '58%', [
    ['0%', '#1E5685', 0.96], ['58%', '#12365E', 0.98], ['100%', '#091C38', 1.0]
  ]);
  linG('lu3AmberKeyCone', '0.5', '0', '0.5', '1', [
    ['0%', '#FFD166', 0.36], ['58%', '#FFAE42', 0.12], ['100%', '#FFAE42', 0.0]
  ]);
  linG('lu3CyanRimCone', '0.5', '0', '0.5', '1', [
    ['0%', '#5CE1E6', 0.32], ['58%', '#22A6B3', 0.10], ['100%', '#22A6B3', 0.0]
  ]);
  linG('lu3CrimsonCone', '0.5', '0', '0.5', '1', [
    ['0%', '#FF4D6D', 0.32], ['60%', '#6E1433', 0.10], ['100%', '#6E1433', 0.0]
  ]);
  radG('lu3LoupeLens', '44%', '42%', '54%', [
    ['0%', '#FFFFFF', 0.24], ['72%', '#5CE1E6', 0.12], ['92%', '#22A6B3', 0.30], ['100%', '#0E2248', 0.56]
  ]);

  // Touch 1 — Calm Anti-Slop Polish: Soft Optical Gaussian Blur (stdDeviation="2.2") ONLY for far background windows & outer-corner foreground framing
  const fCalmBgBokeh = N('filter', {
    id: 'lu3CalmBgBokeh22', x: '-15%', y: '-15%', width: '130%', height: '130%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '2.2' }, fCalmBgBokeh);
})();

// Touch 1 Helper: Adds subtle 3-layer depth (far architectural window bokeh 2.2px on st.bgFar + soft outer-corner foreground framing <= 12% edge, 0% overlap with characters/desks/cards)
function addCalmThreeLayerDepth(actEl, st) {
  if (!actEl) return null;

  // Soft outer-corner foreground framing vignettes (<= 9% extreme lower-left / lower-right corners even under 1.06x push-in, 100% clear of all characters y<=808, desks, and caption zone text)
  const fgCornerG = G({ filter: 'url(#lu3CalmBgBokeh22)', 'data-bg-fixed': '1', 'pointer-events': 'none' }, actEl);
  // Extreme Lower-Left Foreground Framing Sill (x = -24..168, y = 842..1088)
  PA('M -24 1088 L -24 854 Q 34 842 96 872 L 168 1088 Z', '#050C1D', fgCornerG, { opacity: '0.58' });
  PA('M -24 1088 L -24 884 Q 32 872 86 900 L 146 1088 Z', '#174663', fgCornerG, { opacity: '0.42' });
  PA('M -24 892 Q 30 880 82 908 L 92 932 Q 34 904 -24 916 Z', '#2EB3C0', fgCornerG, { opacity: '0.22' });
  // Extreme Lower-Right Foreground Framing Sill (x = 1752..1944, y = 842..1088)
  PA('M 1944 1088 L 1944 854 Q 1886 842 1824 872 L 1752 1088 Z', '#050C1D', fgCornerG, { opacity: '0.58' });
  PA('M 1944 1088 L 1944 884 Q 1888 872 1834 900 L 1774 1088 Z', '#174663', fgCornerG, { opacity: '0.42' });
  PA('M 1944 892 Q 1890 880 1838 908 L 1828 932 Q 1886 904 1944 916 Z', '#2EB3C0', fgCornerG, { opacity: '0.22' });

  return { fgCornerG };
}

function subEnv(lt, tIn, tOut, fIn = 0.46, fOut = 0.46) {
  const dIn = Math.max(0.44, fIn || 0.46);
  const dOut = Math.max(0.44, fOut || 0.46);
  const uIn = tIn <= 0.001 ? 1.0 : easeInOutCubic(clamp01((lt - (tIn - dIn * 0.42)) / dIn));
  const uOut = (tOut === null || tOut === undefined) ? 1.0 : (1.0 - easeInOutCubic(clamp01((lt - (tOut - dOut * 0.26)) / dOut)));
  return clamp01(Math.pow(clamp01(uIn * uOut), 0.78));
}

function smoothUnderOp(uUpper) {
  if (uUpper >= 0.23) return 0.0;
  return 1.0 - easeInOutCubic(clamp01(uUpper / 0.23));
}

function showAct(el, op) {
  if (!el) return;
  if (op <= 0.004) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
  } else {
    el.style.display = 'block';
    el.setAttribute('opacity', op >= 0.998 ? '1' : op.toFixed(4));
  }
}

function evalActCam(kfs, lt) {
  if (!kfs || !kfs.length) return { cx: 960, cy: 540, z: 1.0 };
  if (lt <= kfs[0][0]) return { cx: kfs[0][1], cy: kfs[0][2], z: kfs[0][3] };
  const last = kfs[kfs.length - 1];
  if (lt >= last[0]) return { cx: last[1], cy: last[2], z: last[3] };
  for (let i = 0; i < kfs.length - 1; i++) {
    const a = kfs[i], b = kfs[i + 1];
    if (lt >= a[0] && lt <= b[0]) {
      const u = easeInOutCubic(clamp01((lt - a[0]) / Math.max(0.001, b[0] - a[0])));
      return {
        cx: lerp(a[1], b[1], u),
        cy: lerp(a[2], b[2], u),
        z: lerp(a[3], b[3], u)
      };
    }
  }
  return { cx: last[1], cy: last[2], z: last[3] };
}

function applyActCam(el, kfs, lt) {
  if (!el) return;
  const c = evalActCam(kfs, lt);
  const tx = 960 - c.cx * c.z;
  const ty = 540 - c.cy * c.z;
  if (Math.abs(tx) < 0.02 && Math.abs(ty) < 0.02 && Math.abs(c.z - 1.0) < 0.0002) {
    el.removeAttribute('transform');
  } else {
    el.setAttribute('transform', 'translate(' + tx.toFixed(3) + ',' + ty.toFixed(3) + ') scale(' + c.z.toFixed(5) + ')');
  }
}

function revealSeqChildren(parentEl, lt, tStart, stagger = 0.15, dur = 0.34) {
  if (!parentEl || !parentEl.children) return;
  const kids = parentEl.children;
  for (let i = 0; i < kids.length; i++) {
    const ch = kids[i];
    if (ch.getAttribute('data-is-char') === '1' || ch.getAttribute('data-bg-fixed') === '1') continue;
    const ti = tStart + i * stagger;
    const u = easeOutCubic(clamp01((lt - ti) / dur));
    ch.setAttribute('opacity', u.toFixed(3));
  }
}

function drawStrokeProgress(el, totalLen, lt, t0, dur = 0.55) {
  if (!el) return;
  const u = easeInOutCubic(clamp01((lt - t0) / dur));
  el.setAttribute('stroke-dasharray', (totalLen * u).toFixed(2) + ' ' + (totalLen + 40));
  el.setAttribute('opacity', u > 0.01 ? '1' : '0');
}

function buildKokBisaWorld(st, theme = 'daylight_studio', opts = {}) {
  const floorY = opts.floorY ?? 808;
  const widthSpan = opts.widthSpan ?? 3200;

  const skyFill = {
    daylight_studio: 'url(#lu3SkyDayStudio)',
    boardroom_warm:  'url(#lu3SkyBoardroomWarm)',
    command_cyan:    'url(#lu3SkyCommand)',
    crisis_alert:    'url(#lu3SkyCrisis)',
    observatory:     'url(#lu3SkyObservatory)',
    golden_finale:   'url(#lu3SkyGoldenFinale)'
  }[theme] || 'url(#lu3SkyDayStudio)';

  const floorFill = {
    daylight_studio: 'url(#lu3FloorStudioWood)',
    boardroom_warm:  'url(#lu3FloorSunsetDeck)',
    command_cyan:    'url(#lu3FloorDarkSlate)',
    crisis_alert:    'url(#lu3FloorDarkSlate)',
    observatory:     'url(#lu3FloorDarkSlate)',
    golden_finale:   'url(#lu3FloorSunsetDeck)'
  }[theme] || 'url(#lu3FloorStudioWood)';

  R(-600, -300, widthSpan + 1200, 1560, skyFill, 0, st.bgFar);

  if (theme === 'daylight_studio' || theme === 'boardroom_warm') {
    const winBokehG = G({}, st.bgFar);
    st.__bgWinG = winBokehG;
    for (let wx = 120; wx <= widthSpan - 200; wx += 540) {
      R(wx, 182, 390, 446, '#8AD0E3', 18, winBokehG, { opacity: '0.18' });
      R(wx + 20, 200, 350, 185, '#C8F1FA', 12, winBokehG, { opacity: '0.13' });
      PA(`M ${wx + 40} 198 L ${wx + 340} 198 L ${wx + 470} ${floorY} L ${wx + 120} ${floorY} Z`, 'url(#lu3AmberKeyCone)', winBokehG, { opacity: '0.32' });
    }
    fxAmbientMotes(st.bgMid, 12, '#FFF3D6', '#A8F5FF');
  } else if (theme === 'observatory') {
    for (let i = 0; i < 42; i++) {
      CI(-200 + (i * 97) % (widthSpan + 400), 172 + (i * 53) % 360, 1.8 + (i % 3), '#E8FAFF', st.bgFar, { opacity: '0.45' });
    }
    EL(960, 440, 820, 340, 'url(#kkHaloCyan)', st.bgFar, { opacity: '0.38' });
    fxAmbientMotes(st.bgMid, 12, KK.CYAN_SOFT, KK.GOLD_WARM);
  } else if (theme === 'golden_finale') {
    EL(960, 520, 1080, 380, 'url(#kkHaloGold)', st.bgFar, { opacity: '0.72' });
    CI(1380, 250, 150, 'url(#kkHaloGold)', st.bgFar, { opacity: '0.68' });
    CI(1380, 250, 58, '#FFE8A3', st.bgFar, { opacity: '0.90' });
    PA('M -380 810 L 240 310 L 860 810 Z', '#21587A', st.bgFar, { opacity: '0.60' });
    PA('M 980 810 L 1620 285 L 2280 810 Z', '#296A8D', st.bgFar, { opacity: '0.58' });
    fxAmbientMotes(st.bgMid, 14, KK.GOLD_WARM, '#FFF6E0');
  } else {
    EL(960, 450, 840, 340, theme === 'crisis_alert' ? 'url(#kkHaloCoral)' : 'url(#kkHaloCyan)', st.bgFar, { opacity: '0.42' });
    for (let px = 110; px <= widthSpan - 200; px += 520) {
      R(px, 192, 165, floorY - 192, theme === 'crisis_alert' ? '#0E1A38' : '#102552', 14, st.bgFar, { opacity: '0.38' });
    }
    fxAmbientMotes(st.bgMid, 10, KK.CYAN_SOFT, KK.GOLD_WARM);
  }

  if (floorY !== null) {
    const trimCol = theme === 'crisis_alert' ? KK.CORAL_CRISIS : (theme === 'golden_finale' || theme === 'boardroom_warm' ? KK.GOLD_WARM : '#289BA8');
    R(-600, floorY - 10, widthSpan + 1200, 10, '#173861', 0, st.bgMid);
    R(-600, floorY, widthSpan + 1200, 420, floorFill, 0, st.bgMid);
    LN(`M -600 ${floorY} L ${widthSpan + 600} ${floorY}`, trimCol, 3, st.bgMid, { opacity: '0.65' });
  }
}

// Full-Front Executive/Workstation Desk Panel (Cleanly hides seated lower legs like LU 2!)
function drawFullFrontDesk(parent, cx, floorY, w = 490, h = 124, topCol = KK.WOOD_WARM, bodyCol = '#0F1E3D') {
  const g = G({ transform: `translate(${cx.toFixed(2)}, ${floorY.toFixed(2)})`, 'data-is-char': '1' }, parent);
  const hw = w / 2;
  R(-hw, -h, w, h, bodyCol, 10, g);
  R(-(hw + 10), -(h + 14), w + 20, 16, topCol, 6, g);
  R(-(hw - 12), -(h + 11), w - 24, 4, 'rgba(255,255,255,0.18)', 2, g);
  return g;
}

// 12 Distinct Non-Generic Asymmetric Facial Expression Presets (Rule 18 Humanist Asymmetric Grammar!)
const DIR_EXPR_PRESETS = {
  focused:   { lY:  1.5, lR:   4.8, rY:  0.9, rR:  -5.6, hood: 0.16, happy: 0.00, mMode: 'neutral', mAmt: 0.75 },
  curious:   { lY:  0.8, lR:   3.0, rY: -3.6, rR:  -8.5, hood: 0.00, happy: 0.00, mMode: 'gasp',    mAmt: 0.42 },
  impatient: { lY:  1.8, lR:   9.5, rY: -1.4, rR:  -5.5, hood: 0.60, happy: 0.00, mMode: 'frown',   mAmt: 0.90 },
  stressed:  { lY: -1.3, lR: -12.8, rY: -2.0, rR:  14.2, hood: 0.40, happy: 0.00, mMode: 'frown',   mAmt: 0.92 },
  worried:   { lY: -1.4, lR: -11.6, rY: -2.2, rR:  13.2, hood: 0.28, happy: 0.00, mMode: 'frown',   mAmt: 0.85 },
  skeptical: { lY:  2.0, lR:   7.5, rY: -3.8, rR:   9.0, hood: 0.46, happy: 0.00, mMode: 'frown',   mAmt: 0.82 },
  complain:  { lY:  1.2, lR:  -9.5, rY: -2.6, rR:  11.5, hood: 0.36, happy: 0.00, mMode: 'frown',   mAmt: 0.92 },
  serious:   { lY:  1.8, lR:   6.0, rY:  1.1, rR:  -4.8, hood: 0.22, happy: 0.00, mMode: 'neutral', mAmt: 0.92 },
  relieved:  { lY: -2.3, lR:  -4.0, rY: -2.9, rR:   5.2, hood: 0.00, happy: 0.52, mMode: 'smile',   mAmt: 0.00 },
  warmSmile: { lY: -1.5, lR:  -2.2, rY: -2.1, rR:   3.0, hood: 0.00, happy: 0.34, mMode: 'smile',   mAmt: 0.00 },
  happy:     { lY: -1.6, lR:  -2.1, rY: -2.2, rR:   3.1, hood: 0.00, happy: 0.32, mMode: 'smile',   mAmt: 0.00 },
  proud:     { lY: -2.1, lR:   2.2, rY: -2.8, rR:  -3.2, hood: 0.00, happy: 0.62, mMode: 'smile',   mAmt: 0.00 }
};

function lerpExprPreset(A, B, u) {
  const e = easeInOutCubic(clamp01(u));
  return {
    lY: lerp(A.lY, B.lY, e),
    lR: lerp(A.lR, B.lR, e),
    rY: lerp(A.rY, B.rY, e),
    rR: lerp(A.rR, B.rR, e),
    hood: lerp(A.hood, B.hood, e),
    happy: lerp(A.happy, B.happy, e),
    mMode: e < 0.5 ? A.mMode : B.mMode,
    mAmt: lerp(A.mAmt, B.mAmt, e)
  };
}

let __dirActorCounter = 0;

// Unified Fluid Biomechanical Character Builder (Exact LU 2 Golden Standard: 5-Finger Hands, Canonical ±25.5 / 3/4 Brows/Lids, 60Hz Lip-Sync)
function mkDirActor(parent, x, y, sc = 0.84, role = 'raka', facing = 1, opts = {}) {
  const mappedRole = role === 'boss_m' ? 'atasan' : (role === 'customer' || role === 'sales' ? 'customer_f' : role);
  const autoGaze = opts.gazeTarget || (opts.threeQuarter ? (facing >= 0 ? 'right_monitor' : 'left_audience') : null);
  const gDir = autoGaze === 'right_monitor' ? 1 : (autoGaze === 'left_audience' ? -1 : 0);
  const gazeGy = autoGaze === 'right_monitor' ? -2.6 : (autoGaze === 'left_audience' ? 0.4 : 0);

  const ch = mkInsightChar(parent, x, y, sc, mappedRole, facing, {
    frontGaze: !autoGaze,
    gazeTarget: autoGaze,
    glasses: opts.glasses !== undefined ? opts.glasses : (mappedRole === 'raka' || mappedRole === 'nadia')
  });
  if (!ch) return ch;
  ch.__origRole = role;
  if (role === 'raka') ch.__role = 'raka';

  // Unique phase offset per actor so two characters NEVER bob, blink, or gesture in robotic unison!
  const actorIdx = ++__dirActorCounter;
  if (ch.anim) {
    ch.anim.phaseOffset = opts.phaseOffset !== undefined ? opts.phaseOffset : ((actorIdx * 1.49) % 6.28);
  }

  if (opts.seated) {
    ch.__isSeated = true;
    if (ch.floorShadow) ch.floorShadow.setAttribute('display', 'none');
    [ch.Lthigh, ch.Rthigh, ch.Lshin, ch.Rshin, ch.Lfoot, ch.Rfoot].forEach((pt) => {
      if (pt && pt.el) pt.el.setAttribute('display', 'none');
    });
  }

  if ((opts.casualTheme || role === 'sales') && ch.torso && ch.torso.el) {
    const pal = opts.casualTheme === 'emerald'
      ? { main: '#1D8A73', shade: '#146654', inner: '#FDFEFE' }
      : { main: '#D95D4E', shade: '#B54639', inner: '#FFF8EE' };
    ch.torso.el.querySelectorAll('path').forEach((p) => {
      const fl = p.getAttribute('fill') || '';
      if (fl === '#F26B7A' || fl === '#228B99') p.setAttribute('fill', pal.main);
      if (fl === '#E25A69' || fl === '#1B7783') p.setAttribute('fill', pal.shade);
    });
    [ch.Rarm, ch.Larm, ch.Rfore, ch.Lfore].forEach((pt, idx) => {
      if (!pt || !pt.el) return;
      const c = idx % 2 === 0 ? pal.shade : pal.main;
      pt.el.querySelectorAll('path, circle').forEach((p) => {
        if ((ch.Lhand && ch.Lhand.el.contains(p)) || (ch.Rhand && ch.Rhand.el.contains(p))) return;
        const fl = p.getAttribute('fill') || '';
        if (fl !== '#FDFEFE' && !fl.startsWith('rgba')) p.setAttribute('fill', c);
      });
    });
  }

  const headTurnG = ch.__headTurnG || (ch.head && ch.head.el ? ch.head.el.firstChild : null);

  // Attach Articulated Parametric Eyebrows + White Eye Catchlights + Upper Eyelid Hoods + Lower Happy Smile Arcs!
  if (headTurnG) {
    headTurnG.setAttribute('data-char-head-box', '1');
    const eyeLX = gDir > 0 ? -9.5 : (gDir < 0 ? -36.5 : -25.5);
    const eyeRX = gDir > 0 ? 36.5 : (gDir < 0 ? 9.5 : 25.5);
    const eyeCY = -53.1 + gazeGy;
    const baseBrowY = (gDir !== 0 ? -70.6 : -71.2) + gazeGy;

    const exprG = G({ 'data-keep-facial-detail': '1' }, null);
    if (ch.lidHalfG && ch.lidHalfG.parentNode === headTurnG) {
      headTurnG.insertBefore(exprG, ch.lidHalfG);
    } else {
      headTurnG.appendChild(exprG);
    }
    // Cleanly mask static default eyebrows in tpl-normal (100% clear of hair bangs y <= -83 & glasses y >= -64!)
    R(eyeLX - 13.5, baseBrowY - 6.0, 27, 11.4, '#FDFEFE', 4, exprG);
    R(eyeRX - 13.5, baseBrowY - 6.0, 27, 11.4, '#FDFEFE', 4, exprG);

    // Lively Studio Eye Catchlight Sparkles
    CI(eyeLX + (gDir >= 0 ? 2.0 : -1.8), eyeCY - 3.4, 2.1, '#FFFFFF', exprG);
    CI(eyeRX + (gDir >= 0 ? 2.0 : -1.8), eyeCY - 3.4, 2.1, '#FFFFFF', exprG);

    const browL = G({ transform: `translate(${eyeLX}, ${baseBrowY})` }, exprG);
    PA('M -10.5 0.6 Q 0 -3.0 10.5 0.6 L 9.8 3.7 Q 0 0.5 -9.8 3.7 Z', '#1F2855', browL);
    const browR = G({ transform: `translate(${eyeRX}, ${baseBrowY})` }, exprG);
    PA('M -10.5 0.6 Q 0 -3.0 10.5 0.6 L 9.8 3.7 Q 0 0.5 -9.8 3.7 Z', '#1F2855', browR);

    // Subtle upper-lid focus/skepticism/fatigue hood
    const hoodG = G({ opacity: '0' }, exprG);
    PA(`M ${eyeLX - 10} ${eyeCY - 4.9} Q ${eyeLX} ${eyeCY - 11.9} ${eyeLX + 10} ${eyeCY - 4.9} L ${eyeLX + 10} ${eyeCY - 10.9} L ${eyeLX - 10} ${eyeCY - 10.9} Z`, '#FDFEFE', hoodG);
    PA(`M ${eyeRX - 10} ${eyeCY - 4.9} Q ${eyeRX} ${eyeCY - 11.9} ${eyeRX + 10} ${eyeCY - 4.9} L ${eyeRX + 10} ${eyeCY - 10.9} L ${eyeRX - 10} ${eyeCY - 10.9} Z`, '#FDFEFE', hoodG);
    LN(`M ${eyeLX - 9.5} ${eyeCY - 4.9} L ${eyeLX + 9.5} ${eyeCY - 4.9} M ${eyeRX - 9.5} ${eyeCY - 4.9} L ${eyeRX + 9.5} ${eyeCY - 4.9}`, '#1F2855', 2.4, hoodG);

    // Subtle lower-eye warm happy crescent
    const happyEyeG = G({ opacity: '0' }, exprG);
    PA(`M ${eyeLX - 9} ${eyeCY + 9.6} Q ${eyeLX} ${eyeCY + 4.6} ${eyeLX + 9} ${eyeCY + 9.6} L ${eyeLX + 9} ${eyeCY + 12.1} L ${eyeLX - 9} ${eyeCY + 12.1} Z`, '#FDFEFE', happyEyeG);
    PA(`M ${eyeRX - 9} ${eyeCY + 9.6} Q ${eyeRX} ${eyeCY + 4.6} ${eyeRX + 9} ${eyeCY + 9.6} L ${eyeRX + 9} ${eyeCY + 12.1} L ${eyeRX - 9} ${eyeCY + 12.1} Z`, '#FDFEFE', happyEyeG);

    ch.__exprRig = { browL, browR, hoodG, happyEyeG, eyeLX, eyeRX, baseBrowY };
  }

  // Field Technician Helmet
  if (role === 'teknisi' && headTurnG) {
    const helmG = G({ transform: `translate(${gDir * 4}, -148)` }, headTurnG);
    PA('M -84 12 C -84 -54 84 -54 84 12 Z', '#FFD166', helmG);
    R(-94, 6, 188, 12, '#E59A3C', 6, helmG);
  }

  // Architect Gold Lapel Pin
  if (opts.architect && ch.torso && ch.torso.el) {
    const pinG = G({}, ch.torso.el);
    R(22, -108, 18, 7, '#FFD166', 3, pinG);
    CI(27, -104.5, 2.5, '#15254E', pinG);
  }

  // Subtle Temple Sweat Drop for Stress/Obstacle Moments
  if (headTurnG) {
    const swDir = (facing >= 0 ? -1 : 1);
    const sweatEl = PA(
      `M ${swDir * 68} -92 C ${swDir * 62} -78 ${swDir * 62} -68 ${swDir * 68} -64 C ${swDir * 74} -68 ${swDir * 74} -78 ${swDir * 68} -92 Z`,
      '#7CE8FF',
      headTurnG,
      { opacity: '0' }
    );
    ch.__sweatEl = sweatEl;
  }

  // Lock customRig=true so global evaluateCharAt never double-evaluates or applies stateful jitter!
  ch.customRig = true;
  return ch;
}

function actDirChar(ch, t, stageStartT, poseOrTimeline = 'presentRight', exprOrTimeline = 'warmSmile', opts = {}) {
  if (!ch) return;
  const isSpk = Boolean(opts.isSpeaking);
  if (opts.walkEnv !== undefined) ch.__walkEnv = clamp01(opts.walkEnv);
  else ch.__walkEnv = 0;

  // 1. Evaluate Smooth Expression Timeline (Minimum duration >= 0.65s..0.85s for natural emotional transition)
  let exprState = DIR_EXPR_PRESETS.warmSmile;
  if (Array.isArray(exprOrTimeline) && exprOrTimeline.length > 0) {
    exprState = DIR_EXPR_PRESETS[exprOrTimeline[0].expr] || DIR_EXPR_PRESETS.warmSmile;
    for (let i = 1; i < exprOrTimeline.length; i++) {
      const seg = exprOrTimeline[i];
      if (t <= seg.t) break;
      const tgt = DIR_EXPR_PRESETS[seg.expr] || DIR_EXPR_PRESETS.warmSmile;
      const dur = Math.max(0.65, seg.dur || 0.85);
      exprState = t >= seg.t + dur ? tgt : lerpExprPreset(exprState, tgt, (t - seg.t) / dur);
    }
  } else {
    exprState = DIR_EXPR_PRESETS[String(exprOrTimeline || 'warmSmile')] || DIR_EXPR_PRESETS.warmSmile;
  }

  if (exprState.mMode === 'smile' || exprState.mAmt <= 0.02) {
    ch.__mouthGesture = null;
  } else {
    ch.__mouthGesture = { mode: exprState.mMode, amt: exprState.mAmt };
  }

  // 2. Enforce Creamy Easy-Ease Minimum Duration (>= 0.92s) on Body Pose Transitions at Continuous 30/60fps!
  let smoothTimeline = poseOrTimeline;
  let activePoseName = typeof poseOrTimeline === 'string' ? poseOrTimeline : 'presentRight';
  if (Array.isArray(poseOrTimeline)) {
    smoothTimeline = poseOrTimeline.map((seg, i) => {
      if (t >= seg.t) activePoseName = seg.pose;
      return i === 0 ? seg : { t: seg.t, dur: Math.max(0.92, seg.dur || 0.98), pose: seg.pose };
    });
  }

  animateSceneActor(ch, t, smoothTimeline, isSpk, stageStartT);

  const ph = (ch.anim && ch.anim.phaseOffset) || 0;

  // 2A. Refine 'wave' pose into a natural, fluid multi-joint bent-elbow human wave (with per-actor posture variation so 4 waving characters never look like identical clones!)
  if (activePoseName === 'wave' && ch.Rarm && ch.Rfore && ch.Rhand && !ch.__holdsPhoneR && !ch.__holdsPhoneShowR) {
    const wvFreq = opts.waveFreq || 3.45;
    const wv = Math.sin((t + ph) * wvFreq);
    const wvLag = Math.sin((t + ph - 0.16) * wvFreq);
    const wvWrist = Math.sin((t + ph - 0.28) * wvFreq);
    const baseArm  = opts.waveBaseArm  !== undefined ? opts.waveBaseArm  : (-76 - Math.sin(ph * 1.3) * 11.0);
    const baseFore = opts.waveBaseFore !== undefined ? opts.waveBaseFore : (-54 + Math.cos(ph * 1.3) * 10.0);
    ch.Rarm.r  = baseArm  + wv * 9.5;
    ch.Rfore.r = baseFore + wvLag * 22.0;
    ch.Rhand.r = -6 + wvWrist * 17.5;
    ch.Rarm.apply();
    ch.Rfore.apply();
    ch.Rhand.apply();
  }

  // 2B. Biomechanical Multi-Joint Walking Stride Overlay when walkEnv > 0.01 (Full-Cycle 4-Pose Contrapposto Front/3-4 Stride: Contact -> Down/Recoil -> Passing -> Up/High Point!)
  if (ch.__walkEnv > 0.01 && !ch.__isSeated) {
    const wEnv = clamp01(ch.__walkEnv);
    const wFreq = (typeof opts.walkFreq === 'number') ? opts.walkFreq : 3.6;
    const wPhase = (t - stageStartT) * wFreq + ph;
    const sVal = Math.sin(wPhase);
    const cVal = Math.cos(wPhase);
    const sLag = Math.sin(wPhase - 0.32);

    // Full-Cycle 4-Pose Contrapposto Front/3-4 Stride:
    // - Swing phase (sVal > 0 for L, sVal < 0 for R): knee drives up (-11px), shin folds (-24px), foot lifts (-12px) with foreshortened toe
    // - Stance phase (sVal < 0 for L, sVal > 0 for R): heel strike extends forward (+3.5px) at cVal > 0, then recedes (-5.5px) at rear push-off (cVal < 0)
    const liftL = Math.max(0, sVal);
    const liftR = Math.max(0, -sVal);
    const passL = Math.pow(liftL, 1.15);
    const passR = Math.pow(liftR, 1.15);
    const stanceL = Math.max(0, -sVal);
    const stanceR = Math.max(0,  sVal);

    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
      // Parallel sagittal stride in 3/4 direction (+X): legs stay in parallel lanes (rTh - lTh ~ 3.6 deg) so knees never knock or scissor!
      const lTh = (ch.Lthigh.r || -1.8) * (1 - wEnv) + (-1.8 - sVal * 4.5) * wEnv;
      const rTh = (ch.Rthigh.r ||  1.8) * (1 - wEnv) + ( 1.8 - sVal * 4.5) * wEnv;
      const lSh = (ch.Lshin.r  ||  1.2) * (1 - wEnv) + ( 1.2 + cVal * 3.2) * wEnv;
      const rSh = (ch.Rshin.r  || -1.2) * (1 - wEnv) + (-1.2 - cVal * 3.2) * wEnv;

      // IMPORTANT: J.apply() computes translate(tx + x, ty + y) where ty is ALREADY -192, 86, 84!
      ch.Lthigh.ty = -192; ch.Rthigh.ty = -192;
      ch.Lshin.ty  = 86;   ch.Rshin.ty  = 86;
      ch.Lfoot.ty  = 84;   ch.Rfoot.ty  = 84;

      const stanceDepthL = stanceL * (cVal * 3.5);
      const stanceDepthR = stanceR * (-cVal * 3.5);

      ch.Lthigh.y = (-passL * 10.5 + stanceDepthL * 0.4) * wEnv;
      ch.Rthigh.y = (-passR * 10.5 + stanceDepthR * 0.4) * wEnv;
      ch.Lshin.y  = (-passL * 23.5 + stanceDepthL * 1.1) * wEnv;
      ch.Rshin.y  = (-passR * 23.5 + stanceDepthR * 1.1) * wEnv;
      ch.Lfoot.y  = (-passL * 11.0 + stanceDepthL * 0.8) * wEnv;
      ch.Rfoot.y  = (-passR * 11.0 + stanceDepthR * 0.8) * wEnv;

      // Perspective heel-to-toe foot foreshortening during high-knee passing & heel strike
      ch.Lfoot.sy = 1.0 - (passL * 0.16 + Math.max(0,  cVal) * stanceL * 0.08) * wEnv;
      ch.Rfoot.sy = 1.0 - (passR * 0.16 + Math.max(0, -cVal) * stanceR * 0.08) * wEnv;

      ch.Lthigh.r = lTh; ch.Lthigh.apply();
      ch.Rthigh.r = rTh; ch.Rthigh.apply();
      ch.Lshin.r  = lSh; ch.Lshin.apply();
      ch.Rshin.r  = rSh; ch.Rshin.apply();
      ch.Lfoot.r  = -(lTh + lSh) * 0.36 + cVal * 6.0 * wEnv; ch.Lfoot.apply();
      ch.Rfoot.r  = -(rTh + rSh) * 0.36 - cVal * 6.0 * wEnv; ch.Rfoot.apply();
    }
    if (ch.root) {
      // Double-frequency vertical walk bounce (2 steps per cycle) + lateral pelvis weight shift over stance foot
      const bounceY = (-Math.abs(sVal) * 7.6 + Math.cos(wPhase * 2.0) * 2.2) * wEnv;
      const shiftX  = -sVal * 4.4 * wEnv;
      ch.root.y = (ch.root.y || 0) + bounceY;
      ch.root.x = (ch.root.x || 0) + shiftX;
      ch.root.apply();
    }
    if (ch.torso) {
      ch.torso.r = (ch.torso.r || 0) + (1.2 + sVal * 2.6) * wEnv;
      ch.torso.apply();
    }
    if (ch.head) {
      ch.head.r = (ch.head.r || 0) - sLag * 1.8 * wEnv;
      ch.head.apply();
    }
    if (opts.walkCounterArmL && ch.Larm && ch.Lfore && ch.Lhand) {
      // Left arm swings naturally beside torso with an organic inward elbow bend (never a stiff straight A-pose stick!)
      const cArm0  = opts.counterArmBase  !== undefined ? opts.counterArmBase  : 17.5;
      const cFore0 = opts.counterForeBase !== undefined ? opts.counterForeBase : -18.0;
      ch.Larm.r  = cArm0  - sVal * 13.5 * wEnv;
      ch.Lfore.r = cFore0 + sLag * 14.5 * wEnv;
      ch.Lhand.r = -3.0   + sLag *  9.0 * wEnv;
      ch.Larm.apply();
      ch.Lfore.apply();
      ch.Lhand.apply();
    }
  } else if (!ch.__isSeated && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    // Canonical full-length standing leg joints (.y = 0 so ty = -192, 86, 84 connects hip -> knee -> ankle -> shoe seamlessly!)
    // Plus subtle living contrapposto weight shift so standing characters never look like stiff mannequins!
    const standSway = Math.sin(t * 1.35 + ph);
    ch.Lthigh.ty = -192; ch.Rthigh.ty = -192;
    ch.Lshin.ty  = 86;   ch.Rshin.ty  = 86;
    ch.Lfoot.ty  = 84;   ch.Rfoot.ty  = 84;
    ch.Lthigh.y  = 0;    ch.Rthigh.y  = 0;
    ch.Lshin.y   = 0;    ch.Rshin.y   = 0;
    ch.Lfoot.y   = 0;    ch.Rfoot.y   = 0;
    ch.Lfoot.sy  = 1.0;  ch.Rfoot.sy  = 1.0;

    ch.Lthigh.r = (ch.Lthigh.r ?? -2.5) + standSway * 1.1;
    ch.Rthigh.r = (ch.Rthigh.r ??  2.5) + standSway * 1.1;
    ch.Lshin.r  = (ch.Lshin.r  ??  1.5) + Math.max(0, -standSway) * 2.2;
    ch.Rshin.r  = (ch.Rshin.r  ?? -1.5) - Math.max(0,  standSway) * 2.2;
    ch.Lfoot.r  = -(ch.Lthigh.r + ch.Lshin.r) * 0.35;
    ch.Rfoot.r  = -(ch.Rthigh.r + ch.Rshin.r) * 0.35;

    ch.Lthigh.apply();  ch.Rthigh.apply();
    ch.Lshin.apply();   ch.Rshin.apply();
    ch.Lfoot.apply();   ch.Rfoot.apply();
  }

  // 3. Apply Articulated Asymmetric Eyebrows & Eyelid Micro-Expressions (Rule 18 Humanist Asymmetry!)
  if (ch.__exprRig) {
    const { browL, browR, hoodG, happyEyeG, eyeLX, eyeRX, baseBrowY } = ch.__exprRig;
    const lx = eyeLX !== undefined ? eyeLX : -25.5;
    const rx = eyeRX !== undefined ? eyeRX : 25.5;
    const by = baseBrowY !== undefined ? baseBrowY : -71.2;
    const spkAccentL = (isSpk && ch.__role === 'raka') ? (-0.72 * (0.5 + 0.5 * Math.sin(t * 1.45 + ph))) : 0;
    const spkAccentR = (isSpk && ch.__role === 'raka') ? (-0.54 * (0.5 + 0.5 * Math.sin(t * 1.45 + ph + 0.35))) : 0;
    const microBrL = Math.sin(t * 0.85 + ph) * 0.24;
    const microBrR = Math.sin(t * 0.85 + ph + 0.65) * 0.20;
    browL.setAttribute(
      'transform',
      `translate(${lx}, ${(by + exprState.lY + spkAccentL + microBrL).toFixed(3)}) rotate(${exprState.lR.toFixed(3)})`
    );
    browR.setAttribute(
      'transform',
      `translate(${rx}, ${(by + exprState.rY + spkAccentR + microBrR).toFixed(3)}) rotate(${exprState.rR.toFixed(3)})`
    );
    hoodG.setAttribute('opacity', clamp01(exprState.hood).toFixed(3));
    happyEyeG.setAttribute('opacity', clamp01(exprState.happy).toFixed(3));
  }

  // 4. Smooth Director Posture Nuances (leanIn, nod, slump)
  if (ch.torso && ch.head && opts.posture) {
    const d = ch.__dir || 1;
    if (opts.posture === 'leanIn') {
      ch.torso.r += 2.2 * d;
      ch.head.r += 1.0 * d;
      ch.torso.apply();
      ch.head.apply();
    } else if (opts.posture === 'slump') {
      ch.torso.ty += 3.8;
      ch.torso.r -= 1.4 * d;
      ch.head.r += 2.6 * d;
      ch.torso.apply();
      ch.head.apply();
    } else if (opts.posture === 'nod') {
      ch.head.r += Math.sin(t * 1.45 + ph) * 1.15;
      ch.head.apply();
    }
  }

  if (ch.__sweatEl) {
    const swAmt = clamp01(opts.sweat || 0);
    if (swAmt > 0.02) {
      const cyc = (t * 0.72) % 1;
      const dropY = cyc * 9.0;
      const envOp = Math.sin(cyc * Math.PI);
      ch.__sweatEl.setAttribute('opacity', (swAmt * envOp).toFixed(3));
      ch.__sweatEl.setAttribute('transform', 'translate(0,' + dropY.toFixed(3) + ')');
    } else {
      ch.__sweatEl.setAttribute('opacity', '0');
    }
  }
}

/* ============================================================================
   SLOT 0 · B01 (17.200s) — CUT SINEMATIK 3-SHOT STUDIO ARSITEK & MEJA CETAK BIRU 90° + PAPAN 6 LANGKAH MORPH 1 HALAMAN
   - Act 1a (0.00..3.60s): Inside the Architecture Studio — Architect Raka (mkDirActor, full face & expressions)
     finishes drawing his house design on the architectural studio canvas easel, steps back, lowers his drafting
     pencil, and admires his completed house design with proud/warm facial expressions and hand gestures.
   - Act 1b (3.60..9.14s): 90° Top-Down Close-Up on the Walnut Drafting Table synced 1:1 to VO:
       * Left Card: Gambar Desain Final Rumah (2-story modern house facade render + status ribbon)
       * Center Card: Denah Rumah Detail (4 labeled rooms + door swing arcs) & Ukurannya (12,0m × 8,0m • 96 m²)
       * Right Card: Rincian-Rincian Anggaran / RAB (1. Pondasi Rp 165 Jt, 2. Dinding/Atap Rp 135 Jt, 3. Instalasi Rp 85 Jt, Total Rp 385 Jt ✓)
   - Act 1c (9.14..17.20s): Character scene (Raka & Nadia), camera zooms in to focus on the 6 Langkah Board,
     then the 6 Langkah Board motion-morphs smoothly into the Cetak Biru 1 Halaman!
============================================================================ */
(function buildB01() {
  const S = 0 * SLOT_STRIDE;
  const st = createStage('b01_arsitek_denah_enam_langkah', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 1A (0.00..3.60s): INTERIOR STUDIO ARSITEKTUR — ARSITEK SELESAI MENGGAMBAR & MEMANDANGI KANVAS RUMAH
  // =========================================================================
  const actStudio1a = G({}, st.hero);
  const winClipId = 'lu3_b01_studioWin';
  const defs = document.getElementById('masterDefs');
  if (defs) {
    const cp = N('clipPath', { id: winClipId }, defs);
    PA('M 140 58 L 1780 58 L 1825 568 L 95 568 Z', '#FFFFFF', cp);
  }
  const extWrap = G(defs ? { 'clip-path': 'url(#' + winClipId + ')' } : {}, actStudio1a);
  const lotWorld = G({}, extWrap);
  R(-300, 44, 2520, 390, 'url(#lu3SkyOutdoorLot)', 0, lotWorld);
  PA('M -200 434 Q 320 330 880 434 Q 1440 320 2120 434 Z', '#2A6B7C', lotWorld, { opacity: '0.62' });
  R(-300, 424, 2520, 180, '#1D594E', 0, lotWorld);

  // Studio Window Frame Mullions & Warm Interior Architecture Studio Wall
  PA('M -120 -80 L 2040 -80 L 2040 600 L -120 600 Z M 140 58 L 95 568 L 1825 568 L 1780 58 Z', '#0B1734', actStudio1a, { 'fill-rule': 'evenodd' });
  R(675, 56, 12, 514, '#0D1E42', 0, actStudio1a);
  R(1245, 56, 12, 514, '#0D1E42', 0, actStudio1a);
  R(70, 562, 1780, 18, KK.WOOD_WARM, 6, actStudio1a);
  R(-120, 580, 2160, 228, '#102246', 0, actStudio1a);
  R(-120, 796, 2160, 14, '#1B3A6E', 0, actStudio1a);

  // Studio Pendant Lamps & Volumetric Key Cones Illuminating the Architect & Canvas
  [540, 1140].forEach((lx) => {
    R(lx - 3, -40, 6, 112, '#1D335E', 2, actStudio1a);
    PA(`M ${lx - 44} 72 C ${lx - 36} 44 ${lx + 36} 44 ${lx + 44} 72 Z`, '#26457A', actStudio1a);
    EL(lx, 73, 30, 6, '#FFE082', actStudio1a);
    PA(`M ${lx - 38} 74 L ${lx + 38} 74 L ${lx + 240} 808 L ${lx - 240} 808 Z`, 'url(#lu3AmberKeyCone)', actStudio1a, { opacity: '0.44' });
  });

  // Left Architecture Studio Drafting Shelf & Blueprint Roll Rack (x = 185, y = 445..808)
  const leftShelfG = G({ transform: 'translate(185, 808)' }, actStudio1a);
  R(-95, -360, 190, 360, '#0D1E3F', 12, leftShelfG);
  R(-102, -366, 204, 14, KK.WOOD_WARM, 6, leftShelfG);
  [-250, -140].forEach((sy) => R(-86, sy, 172, 10, KK.WOOD_WARM, 4, leftShelfG));
  // Rolled blueprint tubes & T-square on shelf
  [[-56, -308, '#5CE1E6'], [-18, -314, '#FFFDF7'], [22, -304, '#FFD166'], [56, -310, '#5CE1E6']].forEach(([bx, by, col]) => {
    R(bx - 11, by, 22, 58, col, 6, leftShelfG);
    CI(bx, by + 6, 6, '#10254E', leftShelfG);
  });
  [[-60, -210, '#2796A3'], [-28, -216, '#E05A6D'], [6, -206, '#FFD166'], [42, -212, '#2EB3C0']].forEach(([bx, by, col]) => {
    R(bx - 12, by, 24, 66, col, 5, leftShelfG);
  });
  // Potted studio plant next to shelf (placed at x=332 so it stays 100% inside the frame during camera push-in!)
  drawOfficePlant(actStudio1a, 332, 792, 0.86);

  // Right Studio Architectural Scale Model Maquette Table & Drafting Tools (x = 1665, y = 808)
  const rightConsoleG = G({ transform: 'translate(1665, 808)' }, actStudio1a);
  EL(0, 6, 175, 16, 'rgba(5,10,25,0.42)', rightConsoleG);
  R(-155, -210, 310, 210, '#0F2248', 12, rightConsoleG);
  R(-168, -222, 336, 16, KK.WOOD_WARM, 7, rightConsoleG);
  // 3D Architectural Scale Maquette on Table
  drawIsoBox(rightConsoleG, -28, -228, -58, -46, 116, 92, 14, '#9DB4C8', '#6B8299', '#52687E');
  drawIsoBox(rightConsoleG, -28, -242, -46, -36, 92, 72, 58, '#FFF8EB', '#F2E5CE', '#DECBB0');
  PA('M -106 -298 L -28 -346 L 50 -298 L -28 -258 Z', '#2ED598', rightConsoleG);
  PA('M -28 -346 L 50 -298 L -28 -258 Z', '#178F68', rightConsoleG);
  drawMotifMug(rightConsoleG, 108, -242, 0.72, 'warmSteam', S);

  // =========================================================================
  // CENTER-RIGHT ARCHITECTURAL DRAWING CANVAS & WALNUT STUDIO EASEL (x = 1135, y = 472)
  // Shows the completed House Architectural Design that Architect Raka just finished drawing!
  // =========================================================================
  const easelG = G({ transform: 'translate(1135, 472)' }, actStudio1a);
  EL(0, 342, 290, 22, 'rgba(5, 10, 24, 0.48)', easelG);
  // Walnut Easel Legs & Mast
  PA('M -18 -295 L 18 -295 L 22 336 L -22 336 Z', '#6E4323', easelG);
  PA('M -195 336 L -68 -245 L -38 -245 L -158 336 Z', '#8A5630', easelG);
  PA('M 195 336 L 68 -245 L 38 -245 L 158 336 Z', '#8A5630', easelG);

  // Large Warm Vellum Architectural Drawing Canvas (720 x 456)
  R(-368, -238, 736, 472, 'rgba(8, 16, 36, 0.42)', 22, easelG, { transform: 'translate(8, 12)' });
  R(-360, -232, 720, 456, '#FAF3E3', 18, easelG);
  R(-342, -214, 684, 420, 'none', 12, easelG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '3.5' });
  R(-332, -204, 664, 400, 'none', 8, easelG, { 'data-keep-facial-detail': '1', stroke: '#8AA4C0', 'stroke-width': '1.5', 'stroke-dasharray': '8 6' });

  // Faint Architect Construction Grid Lines on Canvas
  [-210, -70, 70, 210].forEach((gx) => LN(`M ${gx} -198 L ${gx} 190`, '#E4DAC6', 1.5, easelG));
  [-90, 0, 90].forEach((gy) => LN(`M -326 ${gy} L 326 ${gy}`, '#E4DAC6', 1.5, easelG));

  // Canvas Header Badge
  R(-245, -198, 490, 34, '#15254E', 17, easelG);
  TX(0, -176, 'KANVAS DESAIN ARSITEKTUR • RUMAH IMPIAN', 14, '#FFD166', easelG, { weight: 700 });

  // Detailed 2-Story Architectural House Illustration Drawn on the Canvas (clean gap below header badge!)
  const canvasHouseG = G({ transform: 'translate(0, 148)' }, easelG);
  // Lawn & Stone Foundation Terrace
  R(-270, -14, 540, 16, '#178F68', 8, canvasHouseG);
  R(-210, -34, 420, 22, '#6A829C', 5, canvasHouseG);
  R(-218, -40, 436, 8, '#95ADC4', 4, canvasHouseG);
  // First Floor Warm Masonry Walls & Timber Wing
  R(-192, -146, 384, 106, '#FFFDF7', 4, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.8' });
  R(52, -146, 140, 106, '#EFE2CC', 2, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.8' });
  // Ground Floor Windows & Teak Entrance Door
  [[-156, -124, 74, 56], [84, -124, 76, 56]].forEach(([wx, wy, ww, wh]) => {
    R(wx, wy, ww, wh, '#8CE8FA', 4, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.6' });
    LN(`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh} M ${wx} ${wy + wh / 2} L ${wx + ww} ${wy + wh / 2}`, '#1B3564', 2.0, canvasHouseG);
  });
  R(-36, -122, 72, 82, '#8A5630', 4, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.6' });
  CI(22, -80, 3.5, '#FFD166', canvasHouseG);
  R(-58, -134, 116, 12, '#1D4E6B', 4, canvasHouseG);
  // Second Floor Mezzanine & Glass Balcony
  R(-168, -222, 336, 76, '#FFFDF7', 4, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.8' });
  [[-132, -206, 68, 44], [-26, -206, 56, 44], [68, -206, 68, 44]].forEach(([wx, wy, ww, wh]) => {
    R(wx, wy, ww, wh, '#FFE294', 4, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.4' });
    LN(`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh}`, '#1B3564', 2.0, canvasHouseG);
  });
  R(-182, -162, 364, 16, 'rgba(92, 225, 230, 0.32)', 3, canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.2' });
  // Pitched Emerald-Teal Architectural Roof
  PA('M -204 -220 L 0 -298 L 204 -220 Z', '#2ED598', canvasHouseG);
  PA('M 0 -298 L 204 -220 L 14 -220 Z', '#178F68', canvasHouseG);
  // Final Roof & Left-Facade Outline Strokes that Architect Raka Finishes Drawing at lt = 0.0..0.95s!
  const finishRoofStroke = PA('M -208 -218 L 0 -300 L 208 -218 Z', 'none', canvasHouseG, {
    'data-keep-facial-detail': '1', stroke: '#15254E', 'stroke-width': '4.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '0 960'
  });
  const finishFacadeStroke = PA('M -230 -40 L -192 -40 L -192 -146 L -182 -162 L -168 -162 L -168 -222', 'none', canvasHouseG, {
    'data-keep-facial-detail': '1', stroke: '#1B6CA8', 'stroke-width': '3.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '0 520'
  });
  CI(0, -250, 11, '#FFE294', canvasHouseG, { 'data-keep-facial-detail': '1', stroke: '#15254E', 'stroke-width': '2.8' });
  // Garden Shrubs
  [[-224, -22, 20], [-198, -18, 15], [198, -18, 15], [224, -22, 20]].forEach(([sx, sy, sr], idx) => {
    CI(sx, sy, sr, idx % 2 === 0 ? '#178F68' : '#2ED598', canvasHouseG);
  });

  // Wooden Easel Support Ledge & Paint/Pencil Tray
  R(-390, 218, 780, 22, KK.WOOD_WARM, 8, easelG);
  R(-370, 236, 740, 12, '#6E4323', 5, easelG);

  // Completion Badge on Canvas Corner (Pops at lt = 1.02s when Raka finishes drawing & steps back to admire it!)
  const canvasDoneBadge = G({ transform: 'translate(205, 174)', opacity: '0', 'data-self-tf': '1' }, easelG);
  R(-132, -20, 264, 40, '#178F68', 20, canvasDoneBadge);
  TX(0, 6, 'Desain Visual Selesai ✓', 14.5, '#FFD166', canvasDoneBadge, { weight: 700 });

  // =========================================================================
  // ARCHITECT RAKA (Canonical mkDirActor with 3/4 Canvas Gaze, Full Facial Expression & Gesture + Artist Brush in Right Hand!)
  // Starts at x=692 right beside the canvas easel while finishing his drawing, then steps back (1. Left foot steps back -> 2. Right foot closes together) to x=574 to admire it!
  // =========================================================================
  const raka1a = mkDirActor(actStudio1a, 692, 808, 0.88, 'raka', 1, {
    architect: true,
    threeQuarter: true,
    gazeTarget: 'right_monitor'
  });
  let penProp1a = null;
  // Attach Architect's Artist Brush on top of Raka's Right Hand with TIP pointing toward the Canvas (+X, -Y via rotate(142)) & Thumb Grip Clasp (Rule 6 Z-Order!)
  if (raka1a && raka1a.Rhand && raka1a.Rhand.el) {
    penProp1a = G({ transform: 'translate(2, 16) rotate(142)', 'data-is-char': '1' }, raka1a.Rhand.el);
    // Tapered wooden/navy artist brush handle (back end at y=+26 tucked in palm -> front collar at y=-44)
    PA('M -3.2 26 C -3.0 30 3.0 30 3.2 26 L 4.8 -44 L -4.8 -44 Z', '#1B6CA8', penProp1a);
    PA('M -1.6 24 L 1.6 24 L 2.4 -44 L -2.4 -44 Z', '#3B8ED0', penProp1a, { opacity: '0.55' });
    // Brass ferrule collar (y = -44..-58)
    R(-5.0, -58, 10.0, 14, '#FFD166', 2, penProp1a);
    R(-5.0, -49, 10.0, 3.5, '#D99B26', 1, penProp1a);
    // Tapered artist brush bristle head pointing toward canvas (y = -58..-86) + emerald-teal wet paint tip
    PA('M -4.8 -58 C -5.8 -68 -3.0 -79 0 -87 C 3.0 -79 5.8 -68 4.8 -58 Z', '#15254E', penProp1a);
    PA('M -3.1 -71 C -2.2 -78 -1.0 -83 0 -87 C 1.0 -83 2.2 -78 3.1 -71 Q 0 -68 -3.1 -71 Z', '#2ED598', penProp1a);
    // Rule 6 Thumb & Index Finger Grip Clasp wrapping over the brush handle so it sits naturally inside the hand
    CI(2.5, -10, 6.8, '#FDFEFE', penProp1a);
    CI(-3.8, -16, 6.0, '#FDFEFE', penProp1a);
  }

  // =========================================================================
  // ACT 1B (3.60..9.14s): 90° TOP-DOWN CLOSE-UP — DESAIN FINAL RUMAH, DENAH DETAIL & UKURAN, SERTA RINCIAN ANGGARAN (RAB)!
  // =========================================================================
  const actChartCU = G({ opacity: '0' }, st.hero);
  R(-400, -240, 2720, 1560, '#5E381D', 0, actChartCU);
  for (let p = 0; p < 8; p++) R(-400, p * 142, 2720, 4, 'rgba(32, 16, 5, 0.24)', 0, actChartCU);

  drawAppleKeynoteText(st.ui, 960, 82, {
    align: 'center', variant: 'riseBlur',
    title: 'Wajib Dilengkapi Denah Detail, Ukuran, dan Rincian Anggaran',
    titleSize: 27,
    highlights: ['Denah', 'Detail,', 'Ukuran,', 'Rincian', 'Anggaran'],
    tIn: 5.95,
    tOut: 8.62
  }, S);

  // Cream Architectural Parchment Sheet Centered on Walnut Table (x=960, y=504, 1420x684)
  const chartSheetG = G({ transform: 'translate(960, 504)' }, actChartCU);
  R(-722, -350, 1444, 704, 'rgba(18, 9, 3, 0.34)', 26, chartSheetG, { transform: 'translate(10, 14)' });
  R(-710, -342, 1420, 684, '#F5EEDB', 22, chartSheetG);
  R(-686, -318, 1372, 636, 'none', 14, chartSheetG, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '4' });
  R(-674, -306, 1348, 612, 'none', 10, chartSheetG, { 'data-keep-facial-detail': '1', stroke: '#8BA2BE', 'stroke-width': '1.6', 'stroke-dasharray': '10 6' });

  [-450, -225, 0, 225, 450].forEach((gx) => LN(`M ${gx} -300 L ${gx} 300`, '#DCD3BC', 1.6, chartSheetG));
  [-150, 0, 150].forEach((gy) => LN(`M -668 ${gy} L 668 ${gy}`, '#DCD3BC', 1.6, chartSheetG));

  // -------------------------------------------------------------------------
  // PANEL 1 (LEFT, x = -452, y = -48): GAMBAR DESAIN FINAL RUMAH (3.66..6.05s)
  // -------------------------------------------------------------------------
  const dreamSketchG = G({ transform: 'translate(-452, -48)', opacity: '0', 'data-self-tf': '1' }, chartSheetG);
  R(-194, -214, 388, 408, '#FFFDF7', 18, dreamSketchG, { 'data-keep-facial-detail': '1', stroke: '#C8BFA8', 'stroke-width': '2.5' });
  R(-178, -198, 356, 42, '#15254E', 12, dreamSketchG);
  TX(0, -171, '1. DESAIN FINAL RUMAH', 15, '#FFD166', dreamSketchG, { weight: 700 });

  // Detailed Finished 2-Story House Elevation Render inside Panel 1
  const miniHouse1b = G({ transform: 'translate(0, 56) scale(0.74)' }, dreamSketchG);
  R(-210, -12, 420, 14, '#178F68', 7, miniHouse1b);
  R(-175, -28, 350, 18, '#6B8299', 4, miniHouse1b);
  R(-162, -124, 324, 96, '#FAF3E3', 4, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '3' });
  R(42, -124, 120, 96, '#EADBC4', 2, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '3' });
  [[-132, -104, 62, 48], [68, -104, 64, 48]].forEach(([wx, wy, ww, wh]) => {
    R(wx, wy, ww, wh, '#8CE8FA', 4, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.5' });
  });
  R(-28, -102, 56, 74, '#8A5630', 4, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.5' });
  R(-142, -198, 284, 74, '#FFFDF7', 4, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '3' });
  [[-112, -182, 56, 40], [-22, -182, 44, 40], [56, -182, 56, 40]].forEach(([wx, wy, ww, wh]) => {
    R(wx, wy, ww, wh, '#FFE294', 3, miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#1B3564', 'stroke-width': '2.2' });
  });
  PA('M -178 -196 L 0 -276 L 178 -196 Z', '#2ED598', miniHouse1b);
  PA('M 0 -276 L 178 -196 L 12 -196 Z', '#178F68', miniHouse1b);
  PA('M -182 -194 L 0 -278 L 182 -194 Z', 'none', miniHouse1b, { 'data-keep-facial-detail': '1', stroke: '#15254E', 'stroke-width': '4' });
  CI(0, -228, 10, '#FFD166', miniHouse1b);

  TX(0, 94, 'Fasad Rumah 2 Lantai • Tipe 96', 14, '#15254E', dreamSketchG, { weight: 600 });
  const houseStatusBg1b = R(-168, 124, 336, 44, '#6E1433', 22, dreamSketchG);
  const houseStatusTx1b = TX(0, 152, 'Belum Siap Tanpa Rincian ✕', 14.5, '#FFD6E0', dreamSketchG, { weight: 700 });

  // -------------------------------------------------------------------------
  // PANEL 2 (CENTER, x = 0, y = -48): DENAH RUMAH DETAIL & UKURANNYA ("denah" @ 6.72s, "ukuran" @ 7.31s)
  // -------------------------------------------------------------------------
  const floorplanBoxG = G({ transform: 'translate(0, -48)' }, chartSheetG);
  R(-224, -214, 448, 408, '#0E274E', 18, floorplanBoxG);
  R(-206, -198, 412, 42, '#081733', 12, floorplanBoxG);
  TX(0, -171, '2. DENAH RUMAH DETAIL & UKURAN', 15, '#5CE1E6', floorplanBoxG, { weight: 700 });

  // Blueprint Floorplan Grid Drawn Progressively by Architect's Pencil
  const bpGridPath = PA(
    'M -184 -96 L 184 -96 L 184 108 L -184 108 Z M -14 -96 L -14 108 M -184 6 L 184 6 M -14 -24 A 24 24 0 0 1 10 0 M -44 6 A 22 22 0 0 0 -22 28',
    'none',
    floorplanBoxG,
    { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '4.5', 'stroke-linecap': 'round', 'stroke-dasharray': '0 1600' }
  );

  // Detailed Room Names & Individual Room Dimensions inside the Floorplan Grid
  const roomDetailsG = G({ opacity: '0' }, floorplanBoxG);
  TX(-99, -54, 'R. Tamu', 14, '#FFFFFF', roomDetailsG, { weight: 700 });
  TX(-99, -30, '4,5m × 4,0m', 12.5, '#8CE8FA', roomDetailsG, { weight: 600 });
  TX(85, -54, 'R. Keluarga', 14, '#FFFFFF', roomDetailsG, { weight: 700 });
  TX(85, -30, '7,5m × 4,0m', 12.5, '#8CE8FA', roomDetailsG, { weight: 600 });
  TX(-99, 48, 'K. Tidur Utama', 14, '#FFFFFF', roomDetailsG, { weight: 700 });
  TX(-99, 72, '4,5m × 4,0m', 12.5, '#2ED598', roomDetailsG, { weight: 600 });
  TX(85, 48, 'Dapur & Kerja', 14, '#FFFFFF', roomDetailsG, { weight: 700 });
  TX(85, 72, '7,5m × 4,0m', 12.5, '#2ED598', roomDetailsG, { weight: 600 });

  // Precision Dimension Calipers ("ukuran" @ 7.22s: 12,0m × 8,0m • Luas 96 m²)
  const caliperDimG = G({ opacity: '0' }, floorplanBoxG);
  LN('M -184 -126 L 184 -126 M -184 -134 L -184 -118 M 184 -134 L 184 -118', '#FFD166', 2.8, caliperDimG);
  R(-96, -142, 192, 28, '#15254E', 14, caliperDimG);
  TX(0, -123, 'Lebar: 12,0 Meter', 13.5, '#FFD166', caliperDimG, { weight: 700 });
  R(-190, 126, 380, 42, '#123D42', 14, caliperDimG);
  TX(0, 153, 'Ukuran Presisi: 12m × 8m (Luas 96 m²) ✓', 14, '#2ED598', caliperDimG, { weight: 700 });

  // -------------------------------------------------------------------------
  // PANEL 3 (RIGHT, x = 452, y = -48): RINCIAN-RINCIAN ANGGARAN / RAB ("dan anggaran" @ 7.71..8.80s)
  // -------------------------------------------------------------------------
  const budgetCard1b = G({ transform: 'translate(452, -48)', opacity: '0', 'data-self-tf': '1' }, chartSheetG);
  R(-194, -214, 388, 408, '#14264A', 18, budgetCard1b);
  R(-178, -198, 356, 42, '#4A3614', 12, budgetCard1b);
  TX(0, -171, '3. RINCIAN ANGGARAN (RAB)', 15, '#FFD166', budgetCard1b, { weight: 700 });

  const rabRowsG = G({}, budgetCard1b);
  [
    { y: -108, item: '1. Pondasi & Struktur', cost: 'Rp 165 Jt', col: '#5CE1E6' },
    { y: -34,  item: '2. Dinding & Atap',     cost: 'Rp 135 Jt', col: '#2ED598' },
    { y: 40,   item: '3. Instalasi & Akhir',  cost: 'Rp 85 Jt',  col: '#FFD166' }
  ].forEach((r) => {
    const rg = G({ opacity: '0' }, rabRowsG);
    R(-174, r.y - 28, 348, 56, '#0C1A38', 12, rg);
    TX(-52, r.y + 6, r.item, 14, '#FFFFFF', rg, { weight: 600 });
    R(68, r.y - 17, 96, 34, '#18325E', 10, rg);
    TX(116, r.y + 5, r.cost, 13.5, r.col, rg, { weight: 700 });
  });

  const rabTotalPill = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, budgetCard1b);
  R(-174, -22, 348, 44, '#178F68', 22, rabTotalPill);
  TX(0, 6, 'TOTAL RAB: Rp 385 Juta ✓', 15, '#FFD166', rabTotalPill, { weight: 700 });

  // 3 Sequential Summary Pills Across Bottom of Blueprint Sheet (y = 228)
  const pillDenahCU = G({ transform: 'translate(-452, 228)', opacity: '0', 'data-self-tf': '1' }, chartSheetG);
  R(-172, -32, 344, 64, '#15254E', 18, pillDenahCU);
  drawClearIcon(pillDenahCU, 'workflow_3step', -132, 0, 0.66, '#5CE1E6');
  TX(16, 6, '1. Denah Ruang Detail ✓', 15.5, '#5CE1E6', pillDenahCU, { weight: 700 });

  const pillUkuranCU = G({ transform: 'translate(0, 228)', opacity: '0', 'data-self-tf': '1' }, chartSheetG);
  R(-172, -32, 344, 64, '#144B48', 18, pillUkuranCU);
  drawClearIcon(pillUkuranCU, 'stopwatch', -132, 0, 0.66, '#2ED598');
  TX(16, 6, '2. Ukuran 12m × 8m ✓', 15.5, '#FFFFFF', pillUkuranCU, { weight: 700 });

  const pillAnggaranCU = G({ transform: 'translate(452, 228)', opacity: '0', 'data-self-tf': '1' }, chartSheetG);
  R(-172, -32, 344, 64, '#4A3614', 18, pillAnggaranCU);
  drawClearIcon(pillAnggaranCU, 'profit_coins', -132, 0, 0.66, '#FFD166');
  TX(16, 6, '3. RAB Rp 385 Juta ✓', 15.5, '#FFD166', pillAnggaranCU, { weight: 700 });

  // Brass Parallel Ruler on Lower-Left Steadied by Architect's Left Hand
  const rulerG = G({ transform: 'translate(-575, 165) rotate(-14)' }, chartSheetG);
  R(-110, -14, 220, 28, '#D99B26', 6, rulerG, { opacity: '0.90' });
  R(-98, -7, 196, 14, '#F5D487', 3, rulerG, { opacity: '0.55' });

  // Clean Architect Sleeves & Hands Anchored at Lower Corners (Long 980px off-screen sleeves so they NEVER appear cut off at any frame or zoom!)
  const leftHandG = G({ transform: 'translate(-692, 244) rotate(16)', 'data-is-char': '1' }, chartSheetG);
  PA('M -52 24 L 52 24 L 82 980 L -82 980 Z', '#182D5A', leftHandG);
  PA('M -18 24 L 46 24 L 72 980 L -8 980 Z', '#213B73', leftHandG, { opacity: '0.45' });
  R(-46, 8, 92, 26, '#E6F0FA', 8, leftHandG);
  CI(-28, 21, 3.5, '#FFD166', leftHandG);
  CI(0, -16, 46, '#FDFEFE', leftHandG);
  CI(34, -22, 16, '#FDFEFE', leftHandG);

  const penHandG = G({ transform: 'translate(758, 256) rotate(-14)', 'data-is-char': '1' }, chartSheetG);
  PA('M -32 -28 L -14 -92 L 4 -28 Z', '#D99B26', penHandG);
  PA('M -18 -76 L -14 -92 L -10 -76 Z', '#15254E', penHandG);
  CI(0, -16, 46, '#FDFEFE', penHandG);
  CI(-34, -22, 16, '#FDFEFE', penHandG);
  R(-46, 8, 92, 26, '#E6F0FA', 8, penHandG);
  CI(28, 21, 3.5, '#FFD166', penHandG);
  PA('M -52 24 L 52 24 L 82 980 L -82 980 Z', '#182D5A', penHandG);
  PA('M -46 24 L 18 24 L 8 980 L -72 980 Z', '#213B73', penHandG, { opacity: '0.45' });

  // =========================================================================
  // ACT 1C (9.14..17.20s): CHARACTER SCENE -> CAMERA ZOOM TO 6 LANGKAH -> MOTION MORPH INTO CETAK BIRU 1 HALAMAN!
  // =========================================================================
  const actRoadmap1c = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Enam Langkah Merancang Kebutuhan Terukur',
    titleSize: 27,
    highlights: ['Enam', 'Langkah', 'Kebutuhan', 'Terukur'],
    tIn: 10.30,
    tOut: 13.80
  }, S);

  // Morphing Center Stage Container at (960, 474)
  const morphCenter1c = G({ transform: 'translate(960, 474)' }, actRoadmap1c);
  const morphOuterFrame = R(-475, -258, 950, 516, '#0D2145', 24, morphCenter1c);
  const morphInnerFrame = R(-457, -240, 914, 480, '#132E5C', 18, morphCenter1c);

  // Connecting Golden Thread between the 6 Steps (strictly in inter-card gaps so it never shines through semi-transparent card backgrounds!)
  const threadPath1c = PA('M -165 -106 L -130 -106 M 130 -106 L 165 -106 M 295 -24 L 295 32 M 165 114 L 130 114 M -130 114 L -165 114', 'none', morphCenter1c, {
    'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '4.0', 'stroke-linecap': 'round', 'stroke-dasharray': '0 400'
  });

  // Top Header Bar inside the Morphing Board (Fades in as the board morphs into the 1-Page Master Blueprint Charter!)
  const onePageHdrG = G({ transform: 'translate(0, -194)', opacity: '0', 'data-self-tf': '1' }, morphCenter1c);
  R(-296, -23, 592, 46, '#15254E', 14, onePageHdrG);
  // 48-Vertex Morphing Emblem inside Left of Header Bar (compass -> doc, zero overlap with card text!)
  const morphEmblemWrap = G({ transform: 'translate(-262, 0) scale(0.24)' }, onePageHdrG);
  const morphShapeEl = PA(kkPtsToPath(KK_MORPH_SHAPES.compass), '#5CE1E6', morphEmblemWrap);
  TX(12, 6, 'CETAK BIRU KEBUTUHAN TERUKUR • SATU HALAMAN', 15, '#FFD166', onePageHdrG, { weight: 700 });

  // 6 Non-Intersecting In-Place Morphing Step Cards (3x2 Dark Roadmap Cards -> 2x3 Vellum Blueprint Sections, ZERO double-exposure!)
  const pinSteps = [
    { x: -295, y: -106, tx: -164, ty: -100, n: '01', t0: 10.53, col: '#5CE1E6', ic: 'workflow_3step', lbl: 'Pernyataan 5 Unsur', mN: '1', mCol: '#1B6CA8', mIcCol: '#5CE1E6', mIc: 'workflow_3step', mLbl: 'Pernyataan 5 Unsur' },
    { x: 0,    y: -106, tx:  164, ty: -100, n: '02', t0: 10.95, col: '#2ED598', ic: 'customer_happy', lbl: 'Target Bersama',     mN: '2', mCol: '#147A63', mIcCol: '#2ED598', mIc: 'customer_happy', mLbl: 'Target Bersama' },
    { x: 295,  y: -106, tx:  164, ty: -16,  n: '03', t0: 11.40, col: '#FFD166', ic: 'profit_coins',   lbl: 'Timbang 5 Hal',      mN: '4', mCol: '#1B6CA8', mIcCol: '#5CE1E6', mIc: 'globe_digital',  mLbl: 'Rencana Uji Coba' },
    { x: -295, y:  114, tx: -164, ty: -16,  n: '04', t0: 11.85, col: '#5CE1E6', ic: 'globe_digital',  lbl: 'Rencana Uji Coba',   mN: '3', mCol: '#8C5A1B', mIcCol: '#FFD166', mIc: 'profit_coins',   mLbl: 'Timbang 5 Hal' },
    { x: 0,    y:  114, tx: -164, ty:  68,  n: '05', t0: 12.35, col: '#2ED598', ic: 'doc_evidence',   lbl: 'Rangkum 1 Halaman',  mN: '5', mCol: '#147A63', mIcCol: '#2ED598', mIc: 'doc_evidence',   mLbl: 'Rangkum 1 Halaman' },
    { x: 295,  y:  114, tx:  164, ty:  68,  n: '06', t0: 12.86, col: '#FFD166', ic: 'stopwatch',      lbl: 'Tinjau Berkala',     mN: '6', mCol: '#8C5A1B', mIcCol: '#FFD166', mIc: 'stopwatch',      mLbl: 'Tinjau Berkala' }
  ].map((ps) => {
    const pg = G({ transform: `translate(${ps.x}, ${ps.y})`, opacity: '0.36', 'data-self-tf': '1' }, morphCenter1c);
    const cardRect = R(-130, -82, 260, 164, '#0B1B3B', 18, pg);
    const leftStripe = R(-152, -33, 10, 66, ps.mCol, 5, pg, { opacity: '0' });
    const pinDot = CI(0, -82, 7, '#FF6B8B', pg);
    const badgeG = G({ transform: 'translate(-91, -54)' }, pg);
    R(-21, -12, 42, 24, ps.col, 8, badgeG);
    TX(0, 5, ps.n, 13, '#0B1B3B', badgeG, { weight: 700 });
    const icOldG = G({ transform: 'translate(0, -14)' }, pg);
    CI(0, 0, 27, '#14305E', icOldG);
    drawClearIcon(icOldG, ps.ic, 0, 0, 0.76, ps.col);
    const icNewG = G({ transform: 'translate(-118, 0) scale(0.56)', opacity: '0' }, pg);
    CI(0, 0, 27, '#14305E', icNewG);
    drawClearIcon(icNewG, ps.mIc, 0, 0, 0.76, ps.mIcCol);
    const lblWrapG = G({ transform: 'translate(0, 48)' }, pg);
    const lblEl = TX(0, 0, ps.lbl, 15.5, '#FFFFFF', lblWrapG, { weight: 700 });
    return { ps, pg, cardRect, leftStripe, pinDot, badgeG, icOldG, icNewG, lblWrapG, lblEl };
  });

  const onePageSeal = G({ transform: 'translate(0, 174)', opacity: '0', 'data-self-tf': '1' }, morphCenter1c);
  R(-215, -24, 430, 48, '#178F68', 24, onePageSeal);
  TX(0, 7, 'Dirangkum Utuh dalam Satu Halaman ✓', 15.5, '#FFD166', onePageSeal, { weight: 700 });

  const raka1c  = mkDirActor(actRoadmap1c, 195,  808, 0.80, 'raka', 1, { architect: true });
  const nadia1c = mkDirActor(actRoadmap1c, 1725, 808, 0.78, 'nadia', -1);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo1b = easeInOutCubic(clamp01((lt - 3.35) / 0.50));
    const uTo1c = easeInOutCubic(clamp01((lt - 8.88) / 0.52));
    const op1a  = smoothUnderOp(Math.max(uTo1b, uTo1c));
    const op1b  = clamp01(uTo1b * smoothUnderOp(uTo1c));
    const op1c  = uTo1c;

    showAct(actStudio1a, op1a);
    showAct(actChartCU, op1b);
    showAct(actRoadmap1c, op1c);

    // ACT 1A: Architect Raka in Studio Finishing Drawing & Stepping Back (Left Foot Back -> Right Foot Closes Together, 0% Jump) to Admire His House Canvas
    if (op1a > 0.004) {
      applyActCam(actStudio1a, [
        [0.0,  935, 514, 1.00],
        [1.15, 965, 504, 1.04],
        [3.80, 995, 496, 1.12]
      ], lt);

      drawStrokeProgress(finishRoofStroke, 920, lt, 0.05, 0.90);
      drawStrokeProgress(finishFacadeStroke, 480, lt, 0.12, 0.82);
      popCardUniform(canvasDoneBadge, 205, 174, lt, 1.02, 0.40, 0.0);

      // 1. Evaluate Base Facial Expression Timeline (focused -> curious/admiring -> proud -> warmSmile) & Upper Body Pose (walkEnv: 0 so zero vertical hop!)
      actDirChar(raka1a, t, S, [
        { t: S + 0.0,  dur: 0,    pose: 'pointR' },
        { t: S + 0.95, dur: 0.95, pose: 'presentRight' },
        { t: S + 2.10, dur: 0.95, pose: 'confidentChest' }
      ], [
        { t: S + 0.0,  expr: 'focused' },
        { t: S + 0.92, dur: 0.65, expr: 'curious' },
        { t: S + 1.55, dur: 0.70, expr: 'proud' },
        { t: S + 2.35, dur: 0.75, expr: 'warmSmile' }
      ], { walkEnv: 0 });

      // 2. Biomechanical 2-Phase Backward Step-and-Close Kinematics (0% Jump / Zero Sliding):
      //    - Phase 0 (0.00..0.94s): Standing at x=692 painting final strokes on the canvas
      //    - Phase 1 (0.94..1.58s): LEFT FOOT (Kaki Kiri) steps backward (-X) while RIGHT FOOT stays planted at front (x~718); pelvis shifts 692 -> 638 and dips slightly (+5.6px) for split-stance ground contact
      //    - Phase 2 (1.58..2.22s): Weight transfers onto planted LEFT FOOT (x~545) while RIGHT FOOT draws backward so BOTH FEET CLOSE TOGETHER (Kedua Kaki Merapat) at x=574!
      const uStep1 = easeInOutCubic(clamp01((lt - 0.94) / 0.64));
      const uStep2 = easeInOutCubic(clamp01((lt - 1.58) / 0.64));
      const arc1 = (lt >= 0.94 && lt < 1.58) ? Math.sin(uStep1 * Math.PI) : 0.0;
      const arc2 = (lt >= 1.58 && lt < 2.22) ? Math.sin(uStep2 * Math.PI) : 0.0;

      raka1a.baseX = lt < 1.58
        ? lerp(692, 638, uStep1)
        : lerp(638, 574, uStep2);
      raka1a.place.setAttribute('transform', `translate(${raka1a.baseX.toFixed(2)}, 808) scale(0.88)`);

      if (raka1a.Lthigh && raka1a.Rthigh && raka1a.Lshin && raka1a.Rshin && raka1a.Lfoot && raka1a.Rfoot && raka1a.root) {
        const settleSway = lt >= 2.22 ? Math.sin((lt - 2.22) * 1.8) * 1.1 : 0.0;
        let lTh, lSh, lFt, lTy = 0, lSy = 0, lFy = 0;
        let rTh, rSh, rFt, rTy = 0, rSy = 0, rFy = 0;
        let rootDipY = 0;

        if (lt < 0.94) {
          // Phase 0: Both feet planted calmly at canvas
          lTh = -2.0; lSh = 1.5; lFt = 0.2;
          rTh =  2.0; rSh = -1.5; rFt = -0.2;
          rootDipY = 0.0;
        } else if (lt < 1.58) {
          // Phase 1: Left foot (Kaki Kiri) reaches backward (-X) in a low natural step arc while Right foot stays anchored at front
          lTh = lerp(-2.0, 22.5, uStep1) + 5.5 * arc1;
          lSh = lerp(1.5, 2.5, uStep1) + 21.0 * arc1;
          lFt = -(lTh + lSh) * 0.35 + 10.5 * arc1;
          lTy = -5.0 * arc1;
          lSy = -8.5 * arc1;
          lFy = -3.0 * arc1;

          rTh = lerp(2.0, -19.0, uStep1);
          rSh = lerp(-1.5, 3.5, uStep1);
          rFt = -(rTh + rSh) * 0.36;
          rootDipY = 5.6 * uStep1;
        } else if (lt < 2.22) {
          // Phase 2: Left foot planted at back while Right foot draws backward to close neatly beside Left foot (Kedua Kaki Merapat)
          lTh = lerp(22.5, -2.2, uStep2);
          lSh = lerp(2.5, 1.5, uStep2);
          lFt = -(lTh + lSh) * 0.35;

          rTh = lerp(-19.0, 2.2, uStep2);
          rSh = lerp(3.5, -1.5, uStep2) + 20.0 * arc2;
          rFt = -(rTh + rSh) * 0.35 + 8.5 * arc2;
          rTy = -4.5 * arc2;
          rSy = -8.0 * arc2;
          rFy = -2.5 * arc2;
          rootDipY = 5.6 * (1.0 - uStep2);
        } else {
          // Phase 3: Both feet closed together (merapat) with natural standing contrapposto weight shift
          lTh = -2.2 + settleSway * 0.8;
          lSh =  1.5 + Math.max(0, -settleSway) * 1.4;
          lFt = -(lTh + lSh) * 0.35;
          rTh =  2.2 + settleSway * 0.8;
          rSh = -1.5 - Math.max(0,  settleSway) * 1.4;
          rFt = -(rTh + rSh) * 0.35;
          rootDipY = 0.0;
        }

        raka1a.Lthigh.ty = -192; raka1a.Rthigh.ty = -192;
        raka1a.Lshin.ty  = 86;   raka1a.Rshin.ty  = 86;
        raka1a.Lfoot.ty  = 84;   raka1a.Rfoot.ty  = 84;
        raka1a.Lthigh.y  = lTy;  raka1a.Rthigh.y  = rTy;
        raka1a.Lshin.y   = lSy;  raka1a.Rshin.y   = rSy;
        raka1a.Lfoot.y   = lFy;  raka1a.Rfoot.y   = rFy;
        raka1a.Lfoot.sy  = 1.0 - arc1 * 0.10;
        raka1a.Rfoot.sy  = 1.0 - arc2 * 0.10;

        raka1a.Lthigh.r = lTh; raka1a.Lthigh.apply();
        raka1a.Lshin.r  = lSh; raka1a.Lshin.apply();
        raka1a.Lfoot.r  = lFt; raka1a.Lfoot.apply();
        raka1a.Rthigh.r = rTh; raka1a.Rthigh.apply();
        raka1a.Rshin.r  = rSh; raka1a.Rshin.apply();
        raka1a.Rfoot.r  = rFt; raka1a.Rfoot.apply();

        raka1a.root.x = (arc1 - arc2) * -2.2;
        raka1a.root.y = rootDipY;
        raka1a.root.apply();

        if (raka1a.floorShadow) {
          const strideSpread = (lt >= 0.94 && lt < 2.22) ? Math.sin(clamp01((lt - 0.94) / 1.28) * Math.PI) : 0.0;
          raka1a.floorShadow.setAttribute('cx', (raka1a.baseX + strideSpread * 6.0).toFixed(2));
          raka1a.floorShadow.setAttribute('rx', (81.0 + strideSpread * 26.0).toFixed(2));
        }
      }

      // 3. Expressive 3/4 Canvas-Looking Gaze, Head Tilt/Nod, & Dual-Arm Architect Painting -> Admiring Gesture
      if (raka1a.torso && raka1a.head && raka1a.Rarm && raka1a.Rfore && raka1a.Rhand && raka1a.Larm && raka1a.Lfore && raka1a.Lhand) {
        const drawEnv = 1.0 - easeInOutCubic(clamp01((lt - 0.82) / 0.22));
        const admireEnv = easeInOutCubic(clamp01((lt - 1.05) / 0.75));
        const proudEnv  = easeInOutCubic(clamp01((lt - 1.95) / 0.75));

        // Active brush strokes on canvas (0.00..0.94s) -> appreciative open brush presentation & proud chest/chin gesture (1.05..3.60s)
        const sketchWave = Math.sin(lt * 15.5) * 6.5 * drawEnv;
        const sketchLift = lerp(-10, 6, clamp01(lt / 0.90)) * drawEnv;
        const admireFloat = Math.sin((lt - 1.1) * 2.4) * admireEnv;
        const admireNod   = Math.sin((lt - 1.45) * 3.1) * 2.8 * admireEnv;

        raka1a.torso.r = lerp(3.8, -1.6, admireEnv) + proudEnv * 2.2 + admireFloat * 0.8;
        raka1a.torso.apply();

        raka1a.head.r = lerp(-2.2, -3.4, admireEnv) + proudEnv * 2.6 + admireNod;
        raka1a.head.tx = lerp(2.2, 3.0, admireEnv);
        raka1a.head.apply();

        // Keep 3/4 facial gaze & glasses focused directly on the house drawing on the canvas!
        if (raka1a.__headTurnG) {
          const scanX = 5.4 + Math.sin(lt * 2.1) * 1.4;
          const scanY = lerp(-2.4, -1.6, admireEnv) + Math.cos(lt * 2.4) * 0.9;
          raka1a.__headTurnG.setAttribute('transform', `translate(${scanX.toFixed(2)}, ${scanY.toFixed(2)})`);
        }

        // Right Arm & Hand holding the Artist Brush (tip always oriented toward the canvas!)
        raka1a.Rarm.r  = lerp(-74 + sketchLift, -52 + proudEnv * 6.0 + admireFloat * 3.2, admireEnv);
        raka1a.Rfore.r = lerp(-20 + sketchWave, -34 - proudEnv * 8.0 - admireFloat * 4.5, admireEnv);
        raka1a.Rhand.r = lerp(-4  + sketchWave * 0.5, -8 + admireFloat * 3.5, admireEnv);
        raka1a.Rarm.apply();
        raka1a.Rfore.apply();
        raka1a.Rhand.apply();

        if (penProp1a) {
          // Subtle artist brush wrist angle: 144 deg while painting on canvas -> 136 deg while admiring so tip always points toward canvas!
          const brushRot = lerp(144, 136, admireEnv) + sketchWave * 0.45 + admireFloat * 2.2;
          penProp1a.setAttribute('transform', `translate(2, 16) rotate(${brushRot.toFixed(2)})`);
        }

        // Left Arm & Hand: counter-balances step-back, then rises in a proud architect admiring gesture
        const stepCounterL = (arc1 * 14.0 - arc2 * 8.0);
        raka1a.Larm.r  = lerp(20, 32, admireEnv) - proudEnv * 48.0 + stepCounterL;
        raka1a.Lfore.r = lerp(12, 24, admireEnv) - proudEnv * 82.0 - admireFloat * 4.0;
        raka1a.Lhand.r = lerp(0, 8, admireEnv) + proudEnv * 6.0;
        raka1a.Larm.apply();
        raka1a.Lfore.apply();
        raka1a.Lhand.apply();
      }
    }

    // ACT 1B: 90° Top-Down Walnut Drafting Table (1. Desain Final Rumah -> 2. Denah Detail & Ukuran -> 3. Rincian Anggaran / RAB)
    if (op1b > 0.004) {
      applyActCam(actChartCU, [
        [3.35, 960, 500, 0.94],
        [4.20, 960, 500, 1.00],
        [8.30, 960, 500, 1.04],
        [9.05, 960, 500, 1.04]
      ], lt);

      // 1. Desain Final Rumah Card pops at 3.78s ("Gambar rumah yang indah belum dapat dibangun")
      popCardUniform(dreamSketchG, -452, -48, lt, 3.78, 0.42, 0.0);
      const isReadyHouse = lt >= 7.82;
      houseStatusBg1b.setAttribute('fill', isReadyHouse ? '#178F68' : '#6E1433');
      houseStatusTx1b.textContent = isReadyHouse ? 'Siap Dibangun Nyata ✓' : 'Belum Siap Tanpa Rincian ✕';
      houseStatusTx1b.setAttribute('fill', isReadyHouse ? '#FFFFFF' : '#FFD6E0');

      // 2. Denah Rumah Detail & Ukuran (drawn progressively at 6.35..7.35s while Architect's hands animate naturally at lower outer corners with 0% cut-off sleeve!)
      const uDrawGrid = easeInOutCubic(clamp01((lt - 6.38) / 0.88));
      const sketchEnv1b = (lt >= 6.15 && lt <= 7.45) ? Math.sin(clamp01((lt - 6.15) / 1.30) * Math.PI) : 0.0;
      const rabApproveEnv = (lt >= 7.45 && lt <= 8.45) ? Math.sin(clamp01((lt - 7.45) / 1.00) * Math.PI) : 0.0;
      const penSketchWiggle = Math.sin(lt * 13.5) * 4.2 * sketchEnv1b;
      const penX = 758 - sketchEnv1b * 24.0 - rabApproveEnv * 14.0 + penSketchWiggle * 0.6;
      const penY = 256 - sketchEnv1b * 22.0 - rabApproveEnv * 16.0 + Math.cos(lt * 11.0) * 3.0 * sketchEnv1b + Math.sin(lt * 2.1) * 2.5;
      const penRot = -14.0 - sketchEnv1b * 5.5 + penSketchWiggle * 0.7 - rabApproveEnv * 3.5;
      penHandG.setAttribute('transform', `translate(${penX.toFixed(1)}, ${penY.toFixed(1)}) rotate(${penRot.toFixed(2)})`);

      const leftSlideX = -692 + sketchEnv1b * 10.0 + Math.cos(lt * 1.9) * 2.0;
      const leftSlideY = 244 - sketchEnv1b * 8.0 + Math.sin(lt * 2.2) * 3.0;
      const leftRot = 16.0 + sketchEnv1b * 2.5;
      leftHandG.setAttribute('transform', `translate(${leftSlideX.toFixed(1)}, ${leftSlideY.toFixed(1)}) rotate(${leftRot.toFixed(2)})`);
      rulerG.setAttribute('transform', `translate(${(-575 + sketchEnv1b * 10.0).toFixed(1)}, ${(165 - sketchEnv1b * 8.0).toFixed(1)}) rotate(${(-14 + sketchEnv1b * 1.8).toFixed(2)})`);

      bpGridPath.setAttribute('stroke-dasharray', (uDrawGrid * 1500).toFixed(2) + ' 1600');
      roomDetailsG.setAttribute('opacity', easeOutCubic(clamp01((lt - 6.72) / 0.35)).toFixed(3));
      popCardUniform(pillDenahCU, -452, 228, lt, 6.68, 0.38, 0.0);

      caliperDimG.setAttribute('opacity', easeOutCubic(clamp01((lt - 7.22) / 0.34)).toFixed(3));
      popCardUniform(pillUkuranCU, 0, 228, lt, 7.25, 0.38, 0.0);

      // 3. Rincian-Rincian Anggaran (RAB) pops at 7.42s ("dan anggaran") so all 3 rows + Total RAB are 100% solid by 7.95s!
      popCardUniform(budgetCard1b, 452, -48, lt, 7.42, 0.34, 0.0);
      revealSeqChildren(rabRowsG, lt, 7.48, 0.08, 0.22);
      popCardUniform(rabTotalPill, 0, 146, lt, 7.72, 0.28, 0.0);
      popCardUniform(pillAnggaranCU, 452, 228, lt, 7.66, 0.32, 0.0);
    }

    // ACT 1C: Character Scene -> Smooth Camera Zoom-In to 6 Langkah Board -> Geometric Motion Morph into Cetak Biru 1 Halaman -> Smooth Slide Tilt-Up into B02!
    if (op1c > 0.004) {
      const camKfs1c = [
        [8.88,  960, 514, 1.00],
        [10.25, 960, 510, 1.02],
        [11.35, 960, 474, 1.32],
        [16.35, 960, 474, 1.32],
        [17.20, 960, 418, 1.18]
      ];
      applyActCam(actRoadmap1c, camKfs1c, lt);
      const curCam1c = evalActCam(camKfs1c, lt);
      // Fade morphCenter1c cleanly during final 0.55s slide tilt-up into B02 so no text drops into lower subtitle zone during transition
      const tiltFade1c = 1.0 - easeInOutCubic(clamp01((lt - 16.40) / 0.55));
      morphCenter1c.setAttribute('opacity', tiltFade1c.toFixed(3));

      // As camera zooms in to focus on the 6 Langkah Board (z -> 1.32), Raka & Nadia step outward and fade cleanly off-frame!
      const zoomOutShift1c = clamp01((curCam1c.z - 1.05) / 0.25) * 260;
      const charEdgeOp1c = clamp01(1.0 - (curCam1c.z - 1.07) / 0.13);

      const morphU = easeInOutCubic(clamp01((lt - 14.25) / 0.92));

      // Golden thread draws across the 6 step gaps (10.40..12.85s) and retracts cleanly at the start of the morph (14.25..14.55s)
      const threadInU = easeInOutCubic(clamp01((lt - 10.45) / 2.40));
      const threadOutU = clamp01(1.0 - morphU * 2.8);
      threadPath1c.setAttribute('stroke-dasharray', (360 * threadInU * threadOutU).toFixed(2) + ' 400');
      threadPath1c.setAttribute('opacity', (threadInU > 0.01 && threadOutU > 0.01) ? threadOutU.toFixed(3) : '0');

      // In-Place Non-Intersecting Card Morph (3x2 Roadmap -> 2x3 1-Page Blueprint Sections)
      pinSteps.forEach(({ ps, pg, cardRect, leftStripe, pinDot, badgeG, icOldG, icNewG, lblWrapG, lblEl }) => {
        if (morphU <= 0.001) {
          popCardUniform(pg, ps.x, ps.y, lt, ps.t0, 0.38, 0.36);
          cardRect.setAttribute('x', '-130');
          cardRect.setAttribute('y', '-82');
          cardRect.setAttribute('width', '260');
          cardRect.setAttribute('height', '164');
          cardRect.setAttribute('rx', '18');
          cardRect.setAttribute('fill', '#0B1B3B');
          leftStripe.setAttribute('opacity', '0');
          pinDot.setAttribute('opacity', '1');
          badgeG.setAttribute('opacity', '1');
          badgeG.setAttribute('transform', 'translate(-91, -54)');
          icOldG.setAttribute('opacity', '1');
          icOldG.setAttribute('transform', 'translate(0, -14) scale(1)');
          icNewG.setAttribute('opacity', '0');
          lblWrapG.setAttribute('opacity', '1');
          lblWrapG.setAttribute('transform', 'translate(0, 48)');
          lblEl.setAttribute('fill', '#FFFFFF');
          lblEl.textContent = ps.lbl;
        } else {
          // 1. Old 3x2 titles/icons/badges fade out completely during morphU = 0.00..0.16 while card height is still 164px (0% badge/text sticking outside borders!)
          const oldContentOp = 1.0 - easeInOutCubic(clamp01(morphU / 0.16));
          // 2. Card height shrinks (164 -> 66) & vertical rows separate into 3 distinct lanes (y = -100, -16, +68) first (0.14..0.31), then horizontal columns slide into x = ±164 (0.24..0.44) -> 0.0px box overlap at EVERY frame!
          const uH = easeInOutCubic(clamp01((morphU - 0.14) / 0.17));
          const uMoveY = easeInOutCubic(clamp01((morphU - 0.14) / 0.17));
          const uMoveX = easeInOutCubic(clamp01((morphU - 0.24) / 0.20));
          // 3. New 1-Page Blueprint row titles/icons/stripes fade in cleanly after cards lock into 2x3 slots (0.38..0.86)
          const newContentOp = easeOutCubic(clamp01((morphU - 0.38) / 0.48));

          const mx = lerp(ps.x, ps.tx, uMoveX);
          const my = lerp(ps.y, ps.ty, uMoveY);

          pg.setAttribute('opacity', '1');
          pg.setAttribute('transform', `translate(${mx.toFixed(2)}, ${my.toFixed(2)})`);

          const cw = lerp(260, 308, uMoveX);
          const ch = lerp(164, 66, uH);
          const colU = easeInOutCubic(clamp01((morphU - 0.14) / 0.42));
          cardRect.setAttribute('x', (-cw / 2).toFixed(2));
          cardRect.setAttribute('y', (-ch / 2).toFixed(2));
          cardRect.setAttribute('width', cw.toFixed(2));
          cardRect.setAttribute('height', ch.toFixed(2));
          cardRect.setAttribute('rx', lerp(18, 12, uH).toFixed(1));
          cardRect.setAttribute('fill', kkLerpColor('#0B1B3B', '#E8F0F8', colU));

          leftStripe.setAttribute('opacity', newContentOp.toFixed(3));
          pinDot.setAttribute('opacity', oldContentOp.toFixed(3));
          badgeG.setAttribute('opacity', oldContentOp.toFixed(3));
          badgeG.setAttribute('transform', `translate(-91, ${lerp(-54, -16, uH).toFixed(2)})`);
          icOldG.setAttribute('opacity', oldContentOp.toFixed(3));
          icOldG.setAttribute('transform', `translate(0, ${lerp(-14, 0, uH).toFixed(2)}) scale(1)`);
          icNewG.setAttribute('opacity', newContentOp.toFixed(3));

          if (morphU < 0.30) {
            lblWrapG.setAttribute('opacity', oldContentOp.toFixed(3));
            lblWrapG.setAttribute('transform', `translate(0, ${lerp(48, 16, uH).toFixed(2)})`);
            lblEl.setAttribute('fill', '#FFFFFF');
            lblEl.textContent = ps.lbl;
          } else {
            lblWrapG.setAttribute('opacity', newContentOp.toFixed(3));
            lblWrapG.setAttribute('transform', 'translate(14, 6)');
            lblEl.setAttribute('fill', '#15254E');
            lblEl.textContent = `${ps.mN}. ${ps.mLbl} ✓`;
          }
        }
      });

      // Outer & Inner Board Frame Morph Dimensions + Color from Wide Navy Board (950x516) to 1-Page Vellum Charter (712x508)
      const frameU = easeInOutCubic(clamp01(morphU / 0.65));
      const curW = lerp(950, 712, frameU);
      const curH = lerp(516, 508, frameU);
      morphOuterFrame.setAttribute('x', (-curW / 2).toFixed(2));
      morphOuterFrame.setAttribute('y', (-curH / 2).toFixed(2));
      morphOuterFrame.setAttribute('width', curW.toFixed(2));
      morphOuterFrame.setAttribute('height', curH.toFixed(2));
      morphOuterFrame.setAttribute('fill', kkLerpColor('#0D2145', '#15254E', frameU));

      const inW = curW - 34;
      const inH = curH - 34;
      morphInnerFrame.setAttribute('x', (-inW / 2).toFixed(2));
      morphInnerFrame.setAttribute('y', (-inH / 2).toFixed(2));
      morphInnerFrame.setAttribute('width', inW.toFixed(2));
      morphInnerFrame.setAttribute('height', inH.toFixed(2));
      morphInnerFrame.setAttribute('fill', kkLerpColor('#132E5C', '#FAF3E3', frameU));

      // Header Bar & 48-Vertex Shape Morph Emblem (compass -> doc)
      const hdrOp = easeOutCubic(clamp01((morphU - 0.18) / 0.65));
      onePageHdrG.setAttribute('opacity', hdrOp.toFixed(3));
      onePageHdrG.setAttribute('transform', `translate(0, ${lerp(-208, -192, hdrOp).toFixed(2)}) scale(${lerp(0.92, 1.0, hdrOp).toFixed(3)})`);
      const ptsA = KK_MORPH_SHAPES.compass;
      const ptsB = KK_MORPH_SHAPES.doc;
      const mixPts = ptsA.map((p, i) => [lerp(p[0], ptsB[i][0], morphU), lerp(p[1], ptsB[i][1], morphU)]);
      morphShapeEl.setAttribute('d', kkPtsToPath(mixPts));
      morphShapeEl.setAttribute('fill', kkLerpColor('#5CE1E6', '#FFD166', morphU));

      popCardUniform(onePageSeal, 0, 174, lt, 15.10, 0.38, 0.0);

      // Character Locomotion & Expressive Gestures in Act 1c
      const stepIn1c = easeInOutCubic(clamp01((lt - 9.18) / 0.88));
      const walkEnv1c = Math.sin(stepIn1c * Math.PI) * 0.55;
      raka1c.baseX = lerp(148, 192, stepIn1c) - zoomOutShift1c;
      raka1c.place.setAttribute('transform', `translate(${raka1c.baseX.toFixed(2)}, 808) scale(0.80)`);
      raka1c.place.setAttribute('opacity', charEdgeOp1c.toFixed(3));
      raka1c.place.style.display = charEdgeOp1c <= 0.01 ? 'none' : 'block';
      if (raka1c.floorShadow) raka1c.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp1c).toFixed(3));

      nadia1c.baseX = lerp(1772, 1728, stepIn1c) + zoomOutShift1c;
      nadia1c.place.setAttribute('transform', `translate(${nadia1c.baseX.toFixed(2)}, 808) scale(-0.78, 0.78)`);
      nadia1c.place.setAttribute('opacity', charEdgeOp1c.toFixed(3));
      nadia1c.place.style.display = charEdgeOp1c <= 0.01 ? 'none' : 'block';
      if (nadia1c.floorShadow) nadia1c.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp1c).toFixed(3));

      if (charEdgeOp1c > 0.01) {
        actDirChar(raka1c, t, S, [
          { t: S + 9.1,  dur: 0,    pose: 'presentRight' },
          { t: S + 10.3, dur: 0.95, pose: 'pointR' }
        ], [
          { t: S + 9.1,  expr: 'focused' },
          { t: S + 10.4, dur: 0.75, expr: 'proud' }
        ], { isSpeaking: lt >= 9.48 && lt <= 15.90, walkEnv: walkEnv1c, posture: 'leanIn' });

        actDirChar(nadia1c, t, S, [
          { t: S + 9.1,  dur: 0,    pose: 'presentLeft' },
          { t: S + 10.3, dur: 0.95, pose: 'pointL' }
        ], [
          { t: S + 9.1,  expr: 'curious' },
          { t: S + 10.4, dur: 0.75, expr: 'warmSmile' }
        ], { walkEnv: walkEnv1c, posture: 'nod' });
      }
    }
  });
})();

/* ============================================================================
   SLOT 1 · B02 (16.367s) — KASUS NUSANET:
   1. Act 2_Ext (0.00..2.25s): Exterior Establishing Shot Gedung Kantor NusaNet
      (Slide Tilt-Up Entry -> Camera Track-In Through Front Glass Lobby Window!)
   2. Act 2a (1.85..9.45s): Interior Lobby Kantor Perusahaan NusaNet with Main Character Raka
      & Teknisi in Lobby -> Top-2 Priorities Display Kiosks ("Alur Aktivasi 6H → 3H" @ 5.63s,
      "Pelatihan Petugas 3J → 10J" @ 6.80s, "URUTAN TERATAS ✓" @ 8.37s).
   3. Act 2b (9.45..16.367s): Cross-Functional Boardroom Alignment with Camera Track-In
      & Dynamic Optical Depth-of-Field Rack Focus across 3 Function Leads
      (1. PENJUALAN ✓ @ 11.54s, 2. OPERASI ✓ @ 12.29s, 3. KEUANGAN ✓ @ 13.13s).
============================================================================ */
(function buildB02() {
  const S = 1 * SLOT_STRIDE;
  const st = createStage('b02_nusanet_penyelarasan_fungsi', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 0, 0, 'Kasus NusaNet • Lintas Fungsi', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // Dedicated Dynamic Optical Rack-Focus Blur Filters for B02 Act 2b (Note #3)
  const defs = document.getElementById('masterDefs');
  function ensureB02BlurFilter(id) {
    if (!defs) return null;
    let f = document.getElementById(id);
    if (!f) {
      f = document.createElementNS(NS, 'filter');
      f.setAttribute('id', id);
      f.setAttribute('x', '-35%');
      f.setAttribute('y', '-35%');
      f.setAttribute('width', '170%');
      f.setAttribute('height', '170%');
      f.setAttribute('color-interpolation-filters', 'sRGB');
      const b = document.createElementNS(NS, 'feGaussianBlur');
      b.setAttribute('id', id + 'Blur');
      b.setAttribute('stdDeviation', '0');
      f.appendChild(b);
      defs.appendChild(f);
    }
    return document.getElementById(id + 'Blur');
  }
  const b02BgRackBlur    = ensureB02BlurFilter('lu3B02BgRack');
  const b02SalesRackBlur = ensureB02BlurFilter('lu3B02SalesRack');
  const b02OpsRackBlur   = ensureB02BlurFilter('lu3B02OpsRack');
  const b02FinRackBlur   = ensureB02BlurFilter('lu3B02FinRack');
  const b02RakaRackBlur  = ensureB02BlurFilter('lu3B02RakaRack');

  // =========================================================================
  // ACT 2_EXT (0.00..2.30s): EXTERIOR ESTABLISHING SHOT GEDUNG NUSANET -> TRACK-IN THROUGH WINDOW
  // =========================================================================
  const act2Ext = G({}, st.hero);
  R(-400, -240, 2720, 1080, 'url(#lu3SkyDayStudio)', 0, act2Ext);
  EL(960, 320, 920, 340, 'url(#kkHaloCyan)', act2Ext, { opacity: '0.45' });
  // Distant City Skyline Silhouettes
  [[-120, 360, 220, 460], [130, 310, 190, 510], [1580, 290, 210, 530], [1810, 350, 230, 470]].forEach(([bx, by, bw, bh]) => {
    R(bx, by, bw, bh, '#0F254A', 8, act2Ext, { opacity: '0.68' });
    for (let wy = by + 28; wy < by + bh - 40; wy += 42) {
      R(bx + 24, wy, bw - 48, 16, '#5CE1E6', 3, act2Ext, { opacity: '0.16' });
    }
  });
  // Forecourt Plaza & Driveway
  R(-400, 770, 2720, 380, '#0D1E3A', 0, act2Ext);
  R(-400, 762, 2720, 12, '#2796A3', 0, act2Ext);
  PA('M 540 774 L 1380 774 L 1540 1080 L 380 1080 Z', '#152C52', act2Ext);
  LN('M 960 784 L 960 1080', '#FFD166', 4, act2Ext, { 'stroke-dasharray': '18 14', opacity: '0.65' });

  // Grand Modern Glass-Curtain Headquarters: GEDUNG PUSAT NUSANET
  const bldgExtG = G({ transform: 'translate(960, 768)' }, act2Ext);
  // Side Wings
  R(-620, -520, 1240, 520, '#10274D', 16, bldgExtG);
  R(-604, -504, 1208, 488, '#163566', 12, bldgExtG);
  // Central High-Rise Tower
  R(-390, -650, 780, 650, '#0C1F40', 18, bldgExtG);
  R(-372, -632, 744, 616, '#143261', 14, bldgExtG);
  // Rooftop Crown & Glowing NUSANET HQ Signage
  R(-420, -674, 840, 28, '#2796A3', 10, bldgExtG);
  R(-290, -640, 580, 58, '#091833', 14, bldgExtG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '3' });
  CI(-242, -611, 16, '#2EB3C0', bldgExtG);
  drawClearIcon(bldgExtG, 'globe_digital', -242, -611, 0.56, '#FFFFFF');
  TX(24, -603, 'GEDUNG NUSANET • KANTOR PUSAT', 21, '#FFD166', bldgExtG, { weight: 700 });

  // Upper Floor Curtain-Wall Glass Windows (Rows 1..3)
  [-530, -430, -330].forEach((wy) => {
    [-550, -455, -330, -210, -90, 30, 150, 230, 370, 465].forEach((wx) => {
      if (wy === -530 && (wx < -350 || wx > 260)) return;
      R(wx, wy, 78, 72, '#24588A', 8, bldgExtG);
      R(wx + 6, wy + 6, 66, 26, '#7CE8FF', 5, bldgExtG, { opacity: '0.28' });
    });
  });

  // Central 2-Story Grand Glass Atrium Lobby Window (Camera Target at cx=960, cy=548 -> local (0, -220))
  const portalWinG = G({ transform: 'translate(0, -218)' }, bldgExtG);
  R(-256, -152, 512, 304, '#0A1A36', 14, portalWinG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '5' });
  // Warm Interior Lobby Glow Visible Through the Glass Window Before Camera Enters!
  R(-242, -138, 484, 276, '#193C6E', 10, portalWinG);
  PA('M -242 82 L 242 82 L 242 138 L -242 138 Z', '#6E4726', portalWinG);
  // Interior Reception Sign & Mini Silhouette of Raka Inside the Lobby Seen Through the Window
  R(-145, -104, 290, 44, '#0D2144', 10, portalWinG);
  TX(0, -76, 'LOBBY UTAMA NUSANET', 14.5, '#5CE1E6', portalWinG, { weight: 700 });
  R(-110, 16, 220, 66, '#0F2347', 8, portalWinG);
  R(-116, 10, 232, 10, '#C98A55', 4, portalWinG);
  // Subtle Glass Mullion Bars & Diagonal Window Sheen that Part as Camera Tracks Through
  LN('M -242 -22 L 242 -22 M -125 -138 L -125 138 M 125 -138 L 125 138', '#5CE1E6', 3.5, portalWinG, { opacity: '0.62' });
  PA('M -210 -132 L -130 -132 L -20 132 L -100 132 Z', '#FFFFFF', portalWinG, { opacity: '0.14' });
  PA('M 70 -132 L 130 -132 L 220 132 L 160 132 Z', '#FFFFFF', portalWinG, { opacity: '0.11' });

  // Exterior Entrance Canopy & Trees Flanking the Building
  R(-290, -378, 580, 18, '#2EB3C0', 8, bldgExtG);
  [-510, -430, 430, 510].forEach((tx) => {
    R(tx - 6, -42, 12, 42, '#6E4323', 3, bldgExtG);
    CI(tx, -64, 34, '#178F68', bldgExtG);
    CI(tx + 8, -72, 22, '#2ED598', bldgExtG, { opacity: '0.75' });
  });

  // =========================================================================
  // ACT 2A (1.80..9.45s): INTERIOR LOBBY KANTOR PERUSAHAAN NUSANET & 2 PODIUM PRIORITAS
  // =========================================================================
  const act2a = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 106, {
    align: 'center', variant: 'riseBlur',
    title: 'Prioritas Teratas: Alur Aktivasi & Pelatihan Petugas',
    titleSize: 27,
    highlights: ['Prioritas', 'Teratas:', 'Alur', 'Aktivasi', 'Pelatihan'],
    tIn: 5.45,
    tOut: 8.85
  }, S);

  // Architectural Interior of LOBBY KANTOR PERUSAHAAN NUSANET (Note #4 & #6)
  const lobbyBg2a = G({}, act2a);
  // Tall Atrium Glass Pillars & Ceiling Skylight Beams
  [-40, 440, 1480, 1960].forEach((px) => {
    R(px - 28, 140, 56, 668, '#10254A', 6, lobbyBg2a);
    R(px - 10, 140, 20, 668, '#1D3F73', 4, lobbyBg2a);
  });
  R(120, 152, 1680, 16, '#1C3D6E', 6, lobbyBg2a);

  // Center-Back NusaNet Corporate Lobby Feature Wall & Reception Desk
  const lobbyReceptionG = G({ transform: 'translate(960, 540)' }, lobbyBg2a);
  R(-390, -295, 780, 385, '#0D2145', 22, lobbyReceptionG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '3' });
  R(-366, -274, 732, 342, '#132E5C', 16, lobbyReceptionG);
  // Glowing NusaNet Brand Emblem Wall in Lobby
  R(-285, -242, 570, 84, '#091834', 18, lobbyReceptionG);
  CI(-224, -200, 24, '#2796A3', lobbyReceptionG);
  drawClearIcon(lobbyReceptionG, 'globe_digital', -224, -200, 0.78, '#5CE1E6');
  TX(26, -204, 'NUSANET • LAYANAN INTERNET', 20, '#FFD166', lobbyReceptionG, { weight: 700 });
  TX(26, -176, 'LOBBY UTAMA & PUSAT LAYANAN PELANGGAN', 13, '#BCEEFF', lobbyReceptionG, { weight: 600 });

  // Live Fiber Network Status Screen on Right of Lobby Wall & Receptionist Seated on Left (Zero head-text overlap!)
  const lobbyWallMonitorG = G({ transform: 'translate(92, -62)' }, lobbyReceptionG);
  R(-170, -68, 340, 124, '#0A1A36', 14, lobbyWallMonitorG, { 'data-keep-facial-detail': '1', stroke: '#2EB3C0', 'stroke-width': '2.5' });
  TX(0, -36, 'MONITOR LAYANAN NUSANET', 13, '#5CE1E6', lobbyWallMonitorG, { weight: 700 });
  R(-152, -14, 144, 52, '#122B54', 10, lobbyWallMonitorG);
  TX(-80, 6, 'Aktivasi Kini', 11.5, '#BCEEFF', lobbyWallMonitorG, { weight: 500 });
  TX(-80, 27, '6 Hari Kerja', 13.5, '#FF9F1C', lobbyWallMonitorG, { weight: 700 });
  R(8, -14, 144, 52, '#122B54', 10, lobbyWallMonitorG);
  TX(80, 6, 'Jam Pelatihan', 11.5, '#BCEEFF', lobbyWallMonitorG, { weight: 500 });
  TX(80, 27, '3 Jam Dasar', 13.5, '#5CE1E6', lobbyWallMonitorG, { weight: 700 });

  // Receptionist Seated on Left Side Behind the Lobby Reception Counter (100% clear of monitor text on right!)
  const recepUnderG = G({}, lobbyReceptionG);
  const lobbyReceptionist = mkDirActor(recepUnderG, -195, 178, 0.54, 'sales', 1, {
    seated: true,
    casualTheme: 'emerald',
    glasses: false,
    phaseOffset: 2.1
  });
  // Sleek Walnut & Navy Lobby Reception Counter at Floor Level (y = 540 + 268 = 808)
  R(-310, 124, 620, 144, '#0B1B3B', 14, lobbyReceptionG);
  R(-326, 110, 652, 20, KK.WOOD_WARM, 8, lobbyReceptionG);
  R(-290, 152, 580, 8, '#2EB3C0', 4, lobbyReceptionG, { opacity: '0.75' });
  R(-155, 176, 310, 44, '#132C58', 12, lobbyReceptionG);
  TX(0, 204, 'RESEPSIONIS • LOBBY NUSANET', 14, '#FFD166', lobbyReceptionG, { weight: 700 });

  // Indoor Lobby Planters Flanking the Reception Wall
  [-445, 445].forEach((px) => {
    R(px - 28, 208, 56, 60, '#8A5630', 10, lobbyReceptionG);
    PA(`M ${px} 210 C ${px - 38} 165 ${px - 32} 120 ${px - 8} 96 C ${px - 4} 135 ${px - 2} 175 ${px} 210 Z`, '#178F68', lobbyReceptionG);
    PA(`M ${px} 210 C ${px + 38} 165 ${px + 32} 120 ${px + 8} 96 C ${px + 4} 135 ${px + 2} 175 ${px} 210 Z`, '#2ED598', lobbyReceptionG);
    CI(px, 148, 24, '#1D8A73', lobbyReceptionG);
  });

  // Top-2 Priority Display Kiosks in the NusaNet Lobby (Pop at lt = 4.95s & 5.25s as narrator says "Perbaikan alur aktivasi dan pelatihan petugas menempati urutan teratas")
  const stActG = G({ transform: 'translate(650, 525)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-215, -195, 430, 310, '#102952', 22, stActG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.5' });
  R(-215, -195, 430, 12, '#2ED598', 6, stActG);
  TX(0, -148, 'PRIORITAS #1 • ALUR AKTIVASI', 16, '#2ED598', stActG, { weight: 700 });
  const rackIsoG = G({ opacity: '0' }, stActG);
  drawIsoBox(rackIsoG, 0, 34, -32, -28, 64, 56, 56, '#2ED598', '#17546B', '#10374A');
  TX(0, 86, 'Target: 6 Hari → 3 Hari Kerja', 15, '#BCEEFF', stActG, { weight: 600 });
  const badgeP1 = G({ transform: 'translate(0, -92)', opacity: '0', 'data-self-tf': '1' }, stActG);
  R(-142, -21, 284, 42, '#178F68', 21, badgeP1);
  TX(0, 6, 'URUTAN PRIORITAS #1 ✓', 15, '#FFD166', badgeP1, { weight: 700 });

  const stTrainG = G({ transform: 'translate(1270, 525)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-215, -195, 430, 310, '#102952', 22, stTrainG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  R(-215, -195, 430, 12, '#5CE1E6', 6, stTrainG);
  TX(0, -148, 'PRIORITAS #2 • PELATIHAN PETUGAS', 16, '#5CE1E6', stTrainG, { weight: 700 });
  const gradIcon2a = G({ opacity: '0' }, stTrainG);
  CI(0, 2, 42, '#0B1D3F', gradIcon2a);
  drawClearIcon(gradIcon2a, 'training_grad', 0, 2, 1.15, '#FFD166');
  TX(0, 86, 'Target: 3 Jam → 10 Jam Latih', 15, '#BCEEFF', stTrainG, { weight: 600 });
  const badgeP2 = G({ transform: 'translate(0, -92)', opacity: '0', 'data-self-tf': '1' }, stTrainG);
  R(-142, -21, 284, 42, '#1B6CA8', 21, badgeP2);
  TX(0, 6, 'URUTAN PRIORITAS #2 ✓', 15, '#FFFFFF', badgeP2, { weight: 700 });

  const topRankBanner2a = G({ transform: 'translate(960, 232)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-215, -24, 430, 48, '#178F68', 24, topRankBanner2a);
  TX(0, 7, 'MENEMPATI URUTAN TERATAS ✓', 16, '#FFD166', topRankBanner2a, { weight: 700 });

  const raka2a = mkDirActor(act2a, 540,  808, 0.82, 'raka', 1, { architect: true });
  const tech2a = mkDirActor(act2a, 1380, 808, 0.80, 'teknisi', -1);

  // =========================================================================
  // ACT 2B (9.45..16.367s): CROSS-FUNCTIONAL BOARDROOM ALIGNMENT (TRACK-IN + RACK FOCUS)
  // =========================================================================
  const act2b = G({ opacity: '0' }, st.hero);

  // Seated 3 Function Leads in Individual Rack-Focus Groups Behind Full-Front Mahogany Boardroom Table!
  const underBoardDesk = G({}, act2b);
  const salesFocusG = G({}, underBoardDesk);
  const opsFocusG   = G({}, underBoardDesk);
  const finFocusG   = G({}, underBoardDesk);
  const sales2b = mkDirActor(salesFocusG, 690,  754, 0.74, 'sales',   -1, { seated: true, glasses: false });
  const ops2b   = mkDirActor(opsFocusG,   1100, 754, 0.74, 'teknisi', -1, { seated: true });
  const fin2b   = mkDirActor(finFocusG,   1510, 754, 0.74, 'nadia',   -1, { seated: true });

  drawFullFrontDesk(act2b, 1100, 808, 1220, 128, KK.WOOD_WARM, '#0F1E3D');

  const deptCards = [
    { cx: 690,  t0: 11.40, col: '#FF9EBB', bg: '#4E1D34', lbl: '1. PENJUALAN ✓', sub: 'Janji layanan selaras', hostG: salesFocusG },
    { cx: 1100, t0: 12.18, col: '#2ED598', bg: '#134A42', lbl: '2. OPERASI ✓',   sub: 'Alur & jadwal siap',    hostG: opsFocusG },
    { cx: 1510, t0: 13.05, col: '#FFD166', bg: '#4A3614', lbl: '3. KEUANGAN ✓',  sub: 'Biaya & hasil terukur', hostG: finFocusG }
  ].map((dc) => {
    const dg = G({ transform: `translate(${dc.cx}, 352)`, opacity: '0', 'data-self-tf': '1' }, act2b);
    R(-162, -52, 324, 104, dc.bg, 18, dg);
    TX(0, -8, dc.lbl, 18.5, dc.col, dg, { weight: 700 });
    TX(0, 22, dc.sub, 14, '#FFFFFF', dg, { weight: 500 });
    return { dc, dg };
  });

  const budgetReady = G({ transform: 'translate(1100, 222)', opacity: '0', 'data-self-tf': '1' }, act2b);
  R(-255, -28, 510, 56, '#178F68', 28, budgetReady);
  TX(0, 7, 'TIGA FUNGSI SELARAS • SIAP AJUKAN ANGGARAN ✓', 15.5, '#FFD166', budgetReady, { weight: 700 });

  const rakaFocusG = G({}, act2b);
  const raka2b = mkDirActor(rakaFocusG, 230, 808, 0.84, 'raka', 1, { architect: true });
  addCalmThreeLayerDepth(act2b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo2a = easeInOutCubic(clamp01((lt - 1.78) / 0.52));
    const uTo2b = easeInOutCubic(clamp01((lt - 9.45) / 0.54));
    const opExt = smoothUnderOp(Math.max(uTo2a, uTo2b));
    const opA   = clamp01(uTo2a * smoothUnderOp(uTo2b));
    const opB   = uTo2b;
    showAct(act2Ext, opExt);
    showAct(act2a, opA);
    showAct(act2b, opB);

    // ACT 2_EXT (0.00..2.30s): Slide Tilt-Up Settle onto Exterior Building -> Track-In Through Glass Window!
    if (opExt > 0.004) {
      applyActCam(act2Ext, [
        [0.00, 960, 625, 0.96],
        [0.82, 960, 535, 1.02],
        [2.25, 960, 550, 2.55]
      ], lt);
    }

    // ACT 2A (1.80..9.45s): Main Character Raka Inside Lobby Kantor NusaNet -> Top-2 Priority Kiosks!
    if (opA > 0.004) {
      applyActCam(act2a, [
        [1.78, 960, 534, 1.14],
        [2.55, 960, 522, 1.00],
        [5.20, 960, 520, 1.00],
        [9.45, 960, 518, 1.02]
      ], lt);

      // Lobby Reception Wall fades out cleanly as the 2 foreground Priority Podiums pop in at lt = 4.95s (zero background/foreground text overlap!)
      const lobbyKioskDim = 1.0 - easeInOutCubic(clamp01((lt - 4.75) / 0.45));
      lobbyReceptionG.setAttribute('opacity', lobbyKioskDim.toFixed(3));
      lobbyReceptionG.style.display = lobbyKioskDim <= 0.01 ? 'none' : 'block';

      actDirChar(lobbyReceptionist, t, S, 'typingSeated', 'warmSmile', { posture: 'nod' });

      popCardUniform(stActG, 650, 525, lt, 4.95, 0.44, 0.0);
      popCardUniform(stTrainG, 1270, 525, lt, 5.25, 0.44, 0.0);
      rackIsoG.setAttribute('opacity', easeOutCubic(clamp01((lt - 5.30) / 0.40)).toFixed(3));
      popCardUniform(badgeP1, 0, -92, lt, 5.63, 0.40, 0.0);
      gradIcon2a.setAttribute('opacity', easeOutCubic(clamp01((lt - 6.40) / 0.40)).toFixed(3));
      popCardUniform(badgeP2, 0, -92, lt, 6.80, 0.40, 0.0);
      popCardUniform(topRankBanner2a, 960, 232, lt, 8.37, 0.40, 0.0);

      // Raka & Teknisi start conversing centrally inside the NusaNet Lobby (lt = 1.80..4.55s), then step outward to frame the 2 Priority Kiosks (lt = 4.55..5.45s)!
      const uLobbyEnter = easeInOutCubic(clamp01((lt - 1.85) / 0.95));
      const uStepToKiosk = easeInOutCubic(clamp01((lt - 4.50) / 0.92));
      const walkEnvR2a = Math.max(Math.sin(uLobbyEnter * Math.PI) * 0.58, Math.sin(uStepToKiosk * Math.PI) * 0.62);

      raka2a.baseX = lerp(lerp(460, 565, uLobbyEnter), 205, uStepToKiosk);
      raka2a.place.setAttribute('transform', `translate(${raka2a.baseX.toFixed(2)}, 808) scale(0.82)`);
      if (raka2a.floorShadow) raka2a.floorShadow.setAttribute('cx', raka2a.baseX.toFixed(2));

      tech2a.baseX = lerp(lerp(1460, 1355, uLobbyEnter), 1715, uStepToKiosk);
      tech2a.place.setAttribute('transform', `translate(${tech2a.baseX.toFixed(2)}, 808) scale(-0.80, 0.80)`);
      if (tech2a.floorShadow) tech2a.floorShadow.setAttribute('cx', tech2a.baseX.toFixed(2));

      actDirChar(raka2a, t, S, [
        { t: S + 1.8, dur: 0,    pose: 'presentRight' },
        { t: S + 3.2, dur: 0.95, pose: 'pointR' },
        { t: S + 5.5, dur: 0.95, pose: 'pointR' },
        { t: S + 8.2, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 1.8, expr: 'warmSmile' },
        { t: S + 3.2, dur: 0.70, expr: 'focused' },
        { t: S + 5.6, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 1.85 && lt <= 9.05, walkEnv: walkEnvR2a, posture: 'leanIn' });

      actDirChar(tech2a, t, S, [
        { t: S + 1.8, dur: 0,    pose: 'presentLeft' },
        { t: S + 3.4, dur: 0.95, pose: 'ponderChin' },
        { t: S + 6.5, dur: 0.95, pose: 'pointL' },
        { t: S + 8.3, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 1.8, expr: 'curious' },
        { t: S + 6.7, dur: 0.70, expr: 'relieved' },
        { t: S + 8.3, dur: 0.70, expr: 'proud' }
      ], { walkEnv: walkEnvR2a, posture: 'nod' });
    }

    // ACT 2B (9.45..16.367s): Camera Track-In Focused on Characters per Narrative Context + Dynamic DoF Rack Focus (Note #3)
    if (opB > 0.004) {
      applyActCam(act2b, [
        [9.45,  960,  522, 1.00],
        [10.85, 960,  520, 1.02],
        [11.55, 865,  532, 1.13],
        [12.02, 865,  532, 1.13],
        [12.42, 990,  532, 1.14],
        [12.88, 990,  532, 1.14],
        [13.32, 1085, 532, 1.13],
        [13.92, 1085, 532, 1.13],
        [14.55, 985,  516, 1.03],
        [16.36, 985,  516, 1.03]
      ], lt);

      // Dynamic Optical Depth-of-Field Rack Focus across Background & Character Stations:
      // - 9.45..11.00s: Establishing boardroom (bgBlur = 1.8px, all characters 0.0px sharp)
      // - 11.15..12.05s ("dengan penjualan"): Focus locked on Sales (0.0px) & Raka (0.0px); Ops (1.8px), Fin (2.5px), bgBlur (4.4px)
      // - 12.05..12.92s ("operasi"): Focus racks to Ops (0.0px); Sales (1.9px), Fin (1.9px), Raka (1.4px), bgBlur (4.5px)
      // - 12.92..14.05s ("dan keuangan"): Focus racks to Fin (0.0px); Ops (1.9px), Sales (2.6px), Raka (2.2px), bgBlur (4.5px)
      // - 14.15..16.37s (All 3 Functions Aligned): Focus racks back to full boardroom clarity (all characters 0.0px, bgBlur = 2.2px)
      const uTrackIn = easeInOutCubic(clamp01((lt - 11.00) / 0.55)) * (1.0 - easeInOutCubic(clamp01((lt - 14.00) / 0.55)));
      const wSales = easeInOutCubic(clamp01((lt - 11.00) / 0.45)) * (1.0 - easeInOutCubic(clamp01((lt - 12.02) / 0.38)));
      const wOps   = easeInOutCubic(clamp01((lt - 12.02) / 0.38)) * (1.0 - easeInOutCubic(clamp01((lt - 12.90) / 0.38)));
      const wFin   = easeInOutCubic(clamp01((lt - 12.90) / 0.38)) * (1.0 - easeInOutCubic(clamp01((lt - 14.02) / 0.48)));

      const bgBlur2b    = 1.8 + uTrackIn * 2.7;
      const salesBlur2b = uTrackIn * (wOps * 1.85 + wFin * 2.55);
      const opsBlur2b   = uTrackIn * (wSales * 1.85 + wFin * 1.85);
      const finBlur2b   = uTrackIn * (wSales * 2.55 + wOps * 1.85);
      const rakaBlur2b  = uTrackIn * (wOps * 1.35 + wFin * 2.15);

      if (st.bgFar && b02BgRackBlur) {
        st.bgFar.setAttribute('filter', 'url(#lu3B02BgRack)');
        b02BgRackBlur.setAttribute('stdDeviation', bgBlur2b.toFixed(2));
      }
      function applyGroupRack(gEl, blurNode, filterId, px) {
        if (!gEl || !blurNode) return;
        if (px > 0.14) {
          gEl.setAttribute('filter', `url(#${filterId})`);
          blurNode.setAttribute('stdDeviation', px.toFixed(2));
        } else {
          gEl.removeAttribute('filter');
          blurNode.setAttribute('stdDeviation', '0');
        }
      }
      applyGroupRack(salesFocusG, b02SalesRackBlur, 'lu3B02SalesRack', salesBlur2b);
      applyGroupRack(opsFocusG,   b02OpsRackBlur,   'lu3B02OpsRack',   opsBlur2b);
      applyGroupRack(finFocusG,   b02FinRackBlur,   'lu3B02FinRack',   finBlur2b);
      applyGroupRack(rakaFocusG,  b02RakaRackBlur,  'lu3B02RakaRack',  rakaBlur2b);

      deptCards.forEach(({ dc, dg }) => popCardUniform(dg, dc.cx, 352, lt, dc.t0, 0.42, 0.0));
      popCardUniform(budgetReady, 1100, 222, lt, 14.18, 0.44, 0.0);

      const step2b = easeInOutCubic(clamp01((lt - 9.65) / 0.85));
      const walk2b = Math.sin(step2b * Math.PI) * 0.5;
      raka2b.baseX = lerp(200, 232, step2b);
      raka2b.place.setAttribute('transform', `translate(${raka2b.baseX.toFixed(2)}, 808) scale(0.84)`);

      actDirChar(raka2b, t, S, [
        { t: S + 9.6,  dur: 0,    pose: 'presentRight' },
        { t: S + 11.4, dur: 0.95, pose: 'pointR' },
        { t: S + 14.1, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 9.75 && lt <= 15.80, walkEnv: walk2b, posture: 'leanIn' });

      actDirChar(sales2b, t, S, [
        { t: S + 9.6,  dur: 0,    pose: 'typingSeated' },
        { t: S + 11.3, dur: 0.95, pose: 'nodApproveSeated' }
      ], [{ t: S + 9.6, expr: 'curious' }, { t: S + 11.5, dur: 0.70, expr: 'warmSmile' }], { posture: 'nod' });

      actDirChar(ops2b, t, S, [
        { t: S + 9.6,  dur: 0,    pose: 'typingSeated' },
        { t: S + 12.1, dur: 0.95, pose: 'nodApproveSeated' }
      ], [{ t: S + 9.6, expr: 'focused' }, { t: S + 12.2, dur: 0.70, expr: 'relieved' }], { posture: 'nod' });

      actDirChar(fin2b, t, S, [
        { t: S + 9.6,  dur: 0,    pose: 'ponderChin' },
        { t: S + 12.9, dur: 0.95, pose: 'nodApproveSeated' }
      ], [{ t: S + 9.6, expr: 'serious' }, { t: S + 13.2, dur: 0.70, expr: 'proud' }], { posture: 'nod' });
    } else if (st.bgFar && st.__origBgFarFilter) {
      st.bgFar.setAttribute('filter', st.__origBgFarFilter);
    }
  });
})();

/* ============================================================================
   SLOT 2 · B03 (21.800s) — LANGKAH 1: MEJA KERJA 90° 5 UNSUR,
   AKTIVASI 6→3 HARI KERJA, & HINDARI SOLUSI TERSELUBUNG!
============================================================================ */
(function buildB03() {
  const S = 2 * SLOT_STRIDE;
  const st = createStage('b03_langkah1_pernyataan_lima_unsur', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 1, 0, 'Langkah 1 • Pernyataan Kebutuhan', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 3A (0.00..11.95s): 90° TOP-DOWN BLUEPRINT WORKSHEET WITH 5 UNSUR PILLARS
  // =========================================================================
  const act3a = G({}, st.hero);
  R(-280, -200, 2480, 1480, '#6E4626', 0, act3a);
  for (let i = 0; i < 8; i++) R(-280, i * 145, 2480, 4, 'rgba(36, 18, 6, 0.24)', 0, act3a);
  PA('M 310 -100 L 1460 -100 L 1820 1120 L 670 1120 Z', 'rgba(255, 232, 175, 0.14)', act3a);

  const sheet3a = G({ transform: 'translate(960, 438)', opacity: '0', 'data-self-tf': '1' }, act3a);
  R(-652, -286, 1304, 562, 'rgba(18, 9, 3, 0.30)', 24, sheet3a, { transform: 'translate(8, 12)' });
  R(-644, -280, 1288, 550, '#FFFDF7', 22, sheet3a);
  R(-614, -254, 1228, 52, '#15254E', 14, sheet3a);
  TX(0, -220, 'LANGKAH 1 · PERNYATAAN KEBUTUHAN LENGKAP DENGAN LIMA UNSUR', 18.5, '#FFFFFF', sheet3a, { weight: 700 });

  const fivePillars = [
    { x: -492, t0: 4.75, col: '#22A6B3', ic: 'customer_happy', n: '01', lbl: '1. Pihak',      sub: 'Pelanggan baru' },
    { x: -246, t0: 5.41, col: '#178F68', ic: 'router_wifi',    n: '02', lbl: '2. Kebutuhan',  sub: 'Aktivasi cepat' },
    { x: 0,    t0: 6.46, col: '#D98A26', ic: 'target_flag',    n: '03', lbl: '3. Tujuan',     sub: 'Cegah batal' },
    { x: 246,  t0: 7.41, col: '#1B6CA8', ic: 'stopwatch',      n: '04', lbl: '4. Waktu',      sub: '2 Kuartal' },
    { x: 492,  t0: 8.33, col: '#178F68', ic: 'doc_evidence',   n: '05', lbl: '5. Indikator',  sub: '6 hari → 3 hari' }
  ].map((b) => {
    const bg = G({ transform: `translate(${b.x}, 24)`, opacity: '0.20', 'data-self-tf': '1' }, sheet3a);
    R(-110, -142, 220, 272, '#EEF4FA', 16, bg);
    R(-110, -142, 220, 12, b.col, 6, bg);
    R(-94, -120, 38, 24, b.col, 8, bg);
    TX(-75, -103, b.n, 13, '#FFFFFF', bg, { weight: 700 });
    CI(0, -42, 35, '#15254E', bg);
    drawClearIcon(bg, b.ic, 0, -42, 0.90, '#FFD166');
    TX(0, 36, b.lbl, 18.5, '#15254E', bg, { weight: 700 });
    TX(0, 70, b.sub, 14, '#4A6285', bg, { weight: 600 });
    return { b, bg };
  });

  // Explicit 1:1 VO Badges for "garis dasar [9.37s], dan target [10.50s]" at bottom of worksheet!
  const pillBase3a = G({ transform: 'translate(-225, 214)', opacity: '0', 'data-self-tf': '1' }, sheet3a);
  R(-195, -24, 390, 48, '#6E1433', 24, pillBase3a);
  TX(0, 6, 'Garis Dasar Saat Ini: 6 Hari Kerja', 15, '#FFD6E0', pillBase3a, { weight: 700 });

  const pillTgt3a = G({ transform: 'translate(225, 214)', opacity: '0', 'data-self-tf': '1' }, sheet3a);
  R(-195, -24, 390, 48, '#178F68', 24, pillTgt3a);
  TX(0, 6, 'Target Perbaikan: 3 Hari Kerja ✓', 15, '#FFD166', pillTgt3a, { weight: 700 });

  const tdRaka3a  = drawTopDownActor(act3a, 960, 848, 1.00, 'raka', 0);
  const tdNadia3a = drawTopDownActor(act3a, 1735, 595, 0.86, 'nadia', -90);
  const tea3a = G({ transform: 'translate(1725, 285)' }, act3a);
  CI(0, 0, 56, '#FAF5EC', tea3a);
  CI(0, 0, 36, '#C87628', tea3a);
  fxSteamWisps(tea3a, 0, -10, S, S + 12, 'rgba(255,250,235,0.70)', 0.68);

  // =========================================================================
  // ACT 3B (11.95..16.89s): NUSANET BASELINE 6 DAYS vs TARGET 3 DAYS
  // =========================================================================
  const act3b = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Target NusaNet: Aktivasi 6 Hari Menjadi 3 Hari Kerja',
    titleSize: 27, highlights: ['6', 'Hari', '3', 'Hari', 'Kerja'],
    tIn: 12.15, tOut: 15.10
  }, S);

  const cardLeft3b = G({ transform: 'translate(568, 502)', opacity: '0', 'data-self-tf': '1' }, act3b);
  R(-238, -225, 476, 440, '#231333', 24, cardLeft3b);
  R(-238, -225, 476, 12, '#FF4D6D', 6, cardLeft3b);
  TX(0, -172, 'GARIS DASAR SAAT INI', 15.5, '#FF9EBB', cardLeft3b, { weight: 700 });
  const calWaitDays = [0, 1, 2, 3, 4, 5].map((d) => {
    const dx = -88 + (d % 3) * 88, dy = -88 + Math.floor(d / 3) * 74;
    const dg = G({ transform: `translate(${dx}, ${dy})`, opacity: '0', 'data-self-tf': '1' }, cardLeft3b);
    R(-35, -26, 70, 52, '#4A1530', 10, dg);
    TX(0, 7, 'H' + (d + 1), 16, '#FFD6E0', dg, { weight: 700 });
    return { dg, dx, dy, t0: 12.52 + d * 0.12 };
  });
  drawDirectorClock(cardLeft3b, 0, 66, 32, 'panic', S + 12.0);
  R(-202, 134, 404, 52, '#6E1433', 16, cardLeft3b);
  TX(0, 166, 'AKTIVASI: 6 HARI KERJA !', 17, '#FFD6E0', cardLeft3b, { weight: 700 });

  const q2Bridge3b = G({ transform: 'translate(960, 502)', opacity: '0', 'data-self-tf': '1' }, act3b);
  R(-104, -46, 208, 92, '#15254E', 22, q2Bridge3b);
  TX(0, -8, 'DALAM WAKTU', 13, '#5CE1E6', q2Bridge3b, { weight: 700 });
  TX(0, 20, '2 KUARTAL →', 17.5, '#FFD166', q2Bridge3b, { weight: 700 });

  const cardRight3b = G({ transform: 'translate(1352, 502)', opacity: '0', 'data-self-tf': '1' }, act3b);
  R(-238, -225, 476, 440, '#0E3538', 24, cardRight3b);
  R(-238, -225, 476, 12, '#2ED598', 6, cardRight3b);
  TX(0, -172, 'TARGET HASIL PERBAIKAN', 15.5, '#2ED598', cardRight3b, { weight: 700 });
  const calFastDays = [0, 1, 2].map((d) => {
    const dx = -88 + d * 88, dy = -52;
    const dg = G({ transform: `translate(${dx}, ${dy})`, opacity: '0', 'data-self-tf': '1' }, cardRight3b);
    R(-35, -26, 70, 52, '#178F68', 10, dg);
    TX(0, 7, 'H' + (d + 1), 16, '#FFFFFF', dg, { weight: 700 });
    return { dg, dx, dy, t0: 14.44 + d * 0.14 };
  });
  const routerFastG = G({ transform: 'translate(0, 56)' }, cardRight3b);
  drawClearIcon(routerFastG, 'router_wifi', 0, 0, 1.15, '#2ED598');
  const wifiPulseRing = CI(0, -12, 26, 'none', routerFastG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.8', opacity: '0' });
  R(-202, 134, 404, 52, '#178F68', 16, cardRight3b);
  TX(0, 166, 'TARGET: 3 HARI KERJA ✓', 17, '#FFD166', cardRight3b, { weight: 700 });

  const raka3b = mkDirActor(act3b, 232,  808, 0.78, 'raka', 1, { architect: true });
  const tech3b = mkDirActor(act3b, 1692, 808, 0.76, 'teknisi', -1);

  if (raka3b && raka3b.Lhand && raka3b.Lhand.el) {
    const clipProp3b = G({ transform: 'translate(-4, 16) rotate(12)', 'data-is-char': '1' }, raka3b.Lhand.el);
    R(-20, -28, 40, 52, '#15254E', 6, clipProp3b);
    R(-16, -22, 32, 40, '#FAF3E3', 4, clipProp3b);
    R(-10, -31, 20, 7, '#FFD166', 3, clipProp3b);
    R(-11, -12, 22, 5, '#057A7C', 2, clipProp3b);
    R(-11, -2,  18, 5, '#2796A3', 2, clipProp3b);
  }

  let techToolLed3b = null;
  if (tech3b && tech3b.Lhand && tech3b.Lhand.el) {
    const testerProp3b = G({ transform: 'translate(-4, 16) rotate(14)', 'data-is-char': '1' }, tech3b.Lhand.el);
    R(-16, -28, 32, 48, '#10254A', 7, testerProp3b);
    R(-12, -22, 24, 20, '#0B1730', 4, testerProp3b);
    techToolLed3b = CI(0, -12, 6.5, '#FF4D6D', testerProp3b);
    R(-3, -42, 6, 14, '#FFD166', 2, testerProp3b);
  }

  // =========================================================================
  // ACT 3C (16.89..21.80s): HINDARI SOLUSI TERSELUBUNG (HASIL vs ALAT)
  // =========================================================================
  const act3c = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Hindari Solusi Terselubung: Tulis Hasil, Bukan Alat',
    titleSize: 27, highlights: ['Hindari', 'Solusi', 'Terselubung:', 'Hasil,', 'Bukan', 'Alat'],
    tIn: 18.40, tOut: 20.85
  }, S);

  const crate3c = G({ transform: 'translate(615, 512)', opacity: '0', 'data-self-tf': '1' }, act3c);
  R(-255, -215, 510, 420, '#26142E', 24, crate3c);
  R(-255, -215, 510, 12, '#FF4D6D', 6, crate3c);
  CI(0, -86, 42, '#4A1530', crate3c);
  drawClearIcon(crate3c, 'cart_cross', 0, -86, 1.05, '#FF6B8B');
  TX(0, -4, '"Beli Aplikasi Baru" ✗', 21.5, '#FFD6E0', crate3c, { weight: 700 });
  TX(0, 32, 'Solusi terselubung (fokus membeli alat)', 15, '#FF9EBB', crate3c, { weight: 500 });
  R(-175, 96, 350, 44, '#6E1433', 22, crate3c);
  TX(0, 124, 'HINDARI TULIS ALAT ✗', 14.5, '#FFD166', crate3c, { weight: 700 });

  const outcomeWin3c = G({ transform: 'translate(1305, 512)', opacity: '0', 'data-self-tf': '1' }, act3c);
  R(-255, -215, 510, 420, '#0E363A', 24, outcomeWin3c);
  R(-255, -215, 510, 12, '#2ED598', 6, outcomeWin3c);
  CI(0, -86, 44, '#081C2E', outcomeWin3c);
  drawClearIcon(outcomeWin3c, 'target_flag', 0, -86, 1.12, '#2ED598');
  TX(0, -4, '"Aktivasi 6 → 3 Hari Kerja" ✓', 21.5, '#FFFFFF', outcomeWin3c, { weight: 700 });
  TX(0, 32, 'Hasil kinerja nyata yang dibutuhkan pelanggan', 15, '#BCEEFF', outcomeWin3c, { weight: 500 });
  R(-175, 96, 350, 44, '#178F68', 22, outcomeWin3c);
  TX(0, 124, 'TULIS HASIL YANG TERUKUR ✓', 14.5, '#FFD166', outcomeWin3c, { weight: 700 });

  const raka3c  = mkDirActor(act3c, 225,  808, 0.80, 'raka', 1, { architect: true });
  const nadia3c = mkDirActor(act3c, 1695, 808, 0.78, 'nadia', -1);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo3b = easeInOutCubic(clamp01((lt - 11.68) / 0.54));
    const uTo3c = easeInOutCubic(clamp01((lt - 16.62) / 0.54));
    const opA = smoothUnderOp(uTo3b);
    const opB = uTo3b * smoothUnderOp(uTo3c);
    const opC = uTo3c;
    showAct(act3a, opA);
    showAct(act3b, opB);
    showAct(act3c, opC);

    if (opA > 0.004) {
      applyActCam(act3a, [
        [0.0,   960, 495, 0.96],
        [1.10,  960, 468, 1.00],
        [11.60, 960, 468, 1.02],
        [12.22, 960, 445, 1.08]
      ], lt);
      popCardUniform(sheet3a, 960, 438, lt, 0.62, 0.44, 0.0);
      let activeIdx = 0;
      fivePillars.forEach(({ b, bg }, idx) => {
        if (lt >= b.t0) activeIdx = idx;
        popCardUniform(bg, b.x, 24, lt, b.t0, 0.42, 0.20);
      });
      popCardUniform(pillBase3a, -225, 214, lt, 9.28, 0.38, 0.0);
      popCardUniform(pillTgt3a,  225,  214, lt, 10.02, 0.38, 0.0);

      const aimDeg = (activeIdx - 2) * 7.5;
      tdRaka3a.setPose(960 + (activeIdx - 2) * 42, 848, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.28);
      tdNadia3a.setPose(1735, 595 - activeIdx * 18, -90 + Math.sin(lt * 1.6) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
    }

    if (opB > 0.004) {
      applyActCam(act3b, [
        [11.68, 960, 525, 0.99],
        [12.50, 960, 518, 1.00],
        [16.85, 960, 514, 1.02]
      ], lt);

      popCardUniform(cardLeft3b, 568, 502, lt, 11.95, 0.42, 0.0);
      calWaitDays.forEach(({ dg, dx, dy, t0 }) => popCardUniform(dg, dx, dy, lt, t0, 0.30, 0.0));
      popCardUniform(cardRight3b, 1352, 502, lt, 14.20, 0.42, 0.0);
      calFastDays.forEach(({ dg, dx, dy, t0 }) => popCardUniform(dg, dx, dy, lt, t0, 0.32, 0.0));
      popCardUniform(q2Bridge3b, 960, 502, lt, 15.52, 0.38, 0.0);

      const isFastActive = lt >= 14.44;
      if (techToolLed3b) techToolLed3b.setAttribute('fill', isFastActive ? '#2ED598' : '#FF4D6D');
      if (isFastActive) {
        const pCyc = ((lt - 14.44) * 1.6) % 1;
        wifiPulseRing.setAttribute('r', (18 + pCyc * 34).toFixed(1));
        wifiPulseRing.setAttribute('opacity', ((1 - pCyc) * 0.85).toFixed(3));
      } else {
        wifiPulseRing.setAttribute('opacity', '0');
      }

      const stepR3b = easeInOutCubic(clamp01((lt - 12.10) / 0.85));
      raka3b.baseX = lerp(210, 238, stepR3b);
      raka3b.place.setAttribute('transform', `translate(${raka3b.baseX.toFixed(2)}, 808) scale(0.78)`);

      const stepT3b = easeInOutCubic(clamp01((lt - 14.15) / 0.90));
      tech3b.baseX = lerp(1715, 1688, stepT3b);
      tech3b.place.setAttribute('transform', `translate(${tech3b.baseX.toFixed(2)}, 808) scale(-0.76, 0.76)`);

      actDirChar(raka3b, t, S, [
        { t: S + 11.9, dur: 0,    pose: 'checkWatch' },
        { t: S + 13.0, dur: 0.95, pose: 'pointR' },
        { t: S + 14.4, dur: 0.95, pose: 'pointR' },
        { t: S + 15.4, dur: 0.95, pose: 'confidentChest' }
      ], [
        { t: S + 11.9, expr: 'worried' },
        { t: S + 13.1, dur: 0.70, expr: 'focused' },
        { t: S + 14.4, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 12.15 && lt <= 16.25, walkEnv: Math.sin(stepR3b * Math.PI) * 0.55, posture: 'leanIn' });

      const sweat3b = clamp01((lt - 12.1) / 0.4) * (1 - clamp01((lt - 14.35) / 0.45)) * 0.75;
      actDirChar(tech3b, t, S, [
        { t: S + 11.9, dur: 0,    pose: 'confused' },
        { t: S + 13.2, dur: 0.95, pose: 'shrugQuestion' },
        { t: S + 14.4, dur: 0.95, pose: 'pointL' },
        { t: S + 15.5, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 11.9, expr: 'stressed' },
        { t: S + 14.4, dur: 0.70, expr: 'relieved' },
        { t: S + 15.5, dur: 0.70, expr: 'proud' }
      ], { sweat: sweat3b, walkEnv: Math.sin(stepT3b * Math.PI) * 0.60, posture: isFastActive ? 'nod' : 'slump' });
    }

    if (opC > 0.004) {
      applyActCam(act3c, [
        [16.62, 960, 524, 0.99],
        [17.40, 960, 518, 1.00],
        [21.80, 960, 516, 1.01]
      ], lt);

      popCardUniform(crate3c, 615, 512, lt, 17.09, 0.42, 0.0);
      popCardUniform(outcomeWin3c, 1305, 512, lt, 18.61, 0.44, 0.0);

      const step3c = easeInOutCubic(clamp01((lt - 16.85) / 0.85));
      const walk3c = Math.sin(step3c * Math.PI) * 0.55;
      raka3c.baseX = lerp(200, 228, step3c);
      raka3c.place.setAttribute('transform', `translate(${raka3c.baseX.toFixed(2)}, 808) scale(0.80)`);

      nadia3c.baseX = lerp(1720, 1692, step3c);
      nadia3c.place.setAttribute('transform', `translate(${nadia3c.baseX.toFixed(2)}, 808) scale(-0.78, 0.78)`);

      actDirChar(raka3c, t, S, [
        { t: S + 16.8, dur: 0,    pose: 'shrugQuestion' },
        { t: S + 18.5, dur: 0.95, pose: 'pointR' },
        { t: S + 19.8, dur: 0.95, pose: 'confidentChest' }
      ], [
        { t: S + 16.8, expr: 'skeptical' },
        { t: S + 18.6, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 17.05 && lt <= 20.65, walkEnv: walk3c, posture: 'leanIn' });

      actDirChar(nadia3c, t, S, [
        { t: S + 16.8, dur: 0,    pose: 'ponderChin' },
        { t: S + 18.6, dur: 0.95, pose: 'pointL' },
        { t: S + 19.8, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 16.8, expr: 'skeptical' },
        { t: S + 18.6, dur: 0.70, expr: 'warmSmile' }
      ], { walkEnv: walk3c, posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 3 · B04 (15.333s) — LANGKAH 2: ESTAFET TANGGA 4 TERAS
   & CATAT ALASAN DI BALIK TIAP TARGET!
============================================================================ */
(function buildB04() {
  const S = 3 * SLOT_STRIDE;
  const st = createStage('b04_langkah2_target_bersama', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 2, 1, 'Langkah 2 • Tetapkan Target Bersama', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 4A (0.00..12.32s): 4-STAGE TARGET RELAY TERRACES
  // =========================================================================
  const act4a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 2: Tetapkan Target Bersama Empat Tahap',
    titleSize: 27, highlights: ['Target', 'Bersama', 'Empat', 'Tahap'],
    tIn: 1.75, tOut: 6.15
  }, S);

  const relayBeam = PA('M 350 668 L 756 594 L 1164 520 L 1570 446', 'none', act4a, {
    'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '4.5', 'stroke-dasharray': '0 1500'
  });

  const terraces = [
    { x: 350,  y: 672, t0: 3.97,  role: 'raka',    facing:  1, col: '#5CE1E6', title: '1. Usulan Awal',     sub: 'Garis dasar & tren' },
    { x: 756,  y: 598, t0: 6.93,  role: 'teknisi', facing:  1, col: '#2ED598', title: '2. Bahas Pelaksana', sub: 'Uji realistis lapangan' },
    { x: 1164, y: 524, t0: 8.24,  role: 'nadia',   facing: -1, col: '#FFD166', title: '3. Fungsi Lain',     sub: 'Selaras lintas divisi' },
    { x: 1570, y: 450, t0: 10.50, role: 'boss_m',  facing: -1, col: '#FF9F1C', title: '4. Tinjau Atasan',   sub: 'Disepakati bersama ✓' }
  ].map((tr) => {
    const tg = G({ transform: `translate(${tr.x}, ${tr.y})`, opacity: '0', 'data-self-tf': '1' }, act4a);
    const legH = 808 - tr.y;
    R(-152, 0, 10, legH, '#254878', 4, tg);
    R(142,  0, 10, legH, '#254878', 4, tg);
    R(-168, -14, 336, 20, KK.WOOD_WARM, 7, tg);
    R(-162, 6, 324, 78, '#15254E', 14, tg);
    TX(0, 38, tr.title, 17, tr.col, tg, { weight: 700 });
    TX(0, 65, tr.sub, 13.5, '#FFFFFF', tg, { weight: 500 });

    const actor = mkDirActor(tg, 0, -14, 0.52, tr.role, tr.facing, {
      architect: tr.role === 'raka',
      glasses: tr.role === 'raka' || tr.role === 'nadia'
    });
    return { tr, tg, actor };
  });

  // =========================================================================
  // ACT 4B (12.32..15.333s): CATAT ALASAN & BUKTI DI BALIK TIAP TARGET
  // =========================================================================
  const act4b = G({ opacity: '0' }, st.hero);

  const logStage = G({ transform: 'translate(960, 486)', opacity: '0', 'data-self-tf': '1' }, act4b);
  R(-465, -225, 930, 412, 'url(#lu3BacklitTable)', 26, logStage);
  R(-425, -198, 850, 48, '#15254E', 14, logStage);
  TX(0, -168, 'CATAT ALASAN & BUKTI DI BALIK TIAP TARGET • NUSANET', 16, '#FFD166', logStage, { weight: 700 });

  const logRows = [
    { y: -88, t0: 12.58, col: '#5CE1E6', txt: '1. Garis Dasar Saat Ini: Aktivasi rata-rata 6 hari kerja' },
    { y: -14, t0: 13.16, col: '#2ED598', txt: '2. Bukti Uji Petugas Terlatih: Mampu memangkas 50% waktu tunggu' },
    { y: 60,  t0: 13.79, col: '#FFD166', txt: '3. Alasan Target 3 Hari: Realistis dicapai dalam 2 kuartal ✓' }
  ].map((lr) => {
    const rg = G({ transform: `translate(0, ${lr.y})`, opacity: '0', 'data-self-tf': '1' }, logStage);
    R(-395, -28, 790, 56, '#0E2348', 14, rg);
    TX(0, 7, lr.txt, 16.5, '#FFFFFF', rg, { weight: 600 });
    return { lr, rg };
  });

  const raka4b = mkDirActor(act4b, 240,  808, 0.84, 'raka',   1,  { architect: true });
  const boss4b = mkDirActor(act4b, 1680, 808, 0.82, 'boss_m', -1, { glasses: false });
  addCalmThreeLayerDepth(act4b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo4b = easeInOutCubic(clamp01((lt - 12.04) / 0.52));
    const opA = smoothUnderOp(uTo4b);
    const opB = uTo4b;
    showAct(act4a, opA);
    showAct(act4b, opB);
    if (st.bgFar && st.__bgWinG) {
      if (!st.__origBgFarFilter) st.__origBgFarFilter = st.bgFar.getAttribute('filter') || 'url(#dofFar)';
      if (opB > 0.05) {
        st.bgFar.setAttribute('filter', 'url(#lu3CalmBgBokeh22)');
        st.__bgWinG.removeAttribute('filter');
      } else {
        st.bgFar.setAttribute('filter', st.__origBgFarFilter);
        st.__bgWinG.removeAttribute('filter');
      }
    }

    if (opA > 0.004) {
      // Touch 2 — Single Continuous Unbroken Micro-Glide (~3.5 px/sec, easeInOutCubic, ZERO intermediate stops/jumps)
      applyActCam(act4a, [
        [0.0,   944, 548, 1.00],
        [12.32, 976, 520, 1.04]
      ], lt);
      drawStrokeProgress(relayBeam, 1450, lt, 3.97, 6.80);
      terraces.forEach(({ tr, tg, actor }) => {
        popCardUniform(tg, tr.x, tr.y, lt, tr.t0, 0.42, 0.0);
        const isSpkRaka = tr.role === 'raka' && lt >= 0.78 && lt <= 11.45;
        const pointPose = tr.facing > 0 ? 'pointR' : 'pointL';
        const presPose  = tr.facing > 0 ? 'presentRight' : 'presentLeft';
        actDirChar(actor, t, S, [
          { t: S + 0.0,         dur: 0,    pose: 'ponderChin' },
          { t: S + tr.t0 - 0.1, dur: 0.92, pose: pointPose },
          { t: S + tr.t0 + 1.1, dur: 0.95, pose: presPose }
        ], [
          { t: S + 0.0,         expr: 'focused' },
          { t: S + tr.t0 + 0.2, dur: 0.70, expr: tr.role === 'boss_m' ? 'proud' : 'warmSmile' }
        ], {
          isSpeaking: isSpkRaka,
          posture: 'nod'
        });
      });
    }

    if (opB > 0.004) {
      applyActCam(act4b, [
        [12.04, 960, 525, 0.99],
        [12.80, 960, 516, 1.00],
        [15.33, 960, 512, 1.02]
      ], lt);
      popCardUniform(logStage, 960, 486, lt, 12.22, 0.42, 0.0);
      logRows.forEach(({ lr, rg }) => popCardUniform(rg, 0, lr.y, lt, lr.t0, 0.38, 0.0));

      const step4b = easeInOutCubic(clamp01((lt - 12.20) / 0.80));
      const walk4b = Math.sin(step4b * Math.PI) * 0.5;
      raka4b.baseX = lerp(215, 242, step4b);
      raka4b.place.setAttribute('transform', `translate(${raka4b.baseX.toFixed(2)}, 808) scale(0.84)`);
      boss4b.baseX = lerp(1705, 1678, step4b);
      boss4b.place.setAttribute('transform', `translate(${boss4b.baseX.toFixed(2)}, 808) scale(-0.82, 0.82)`);

      actDirChar(raka4b, t, S, [
        { t: S + 12.2, dur: 0,    pose: 'presentRight' },
        { t: S + 13.1, dur: 0.95, pose: 'pointR' },
        { t: S + 14.0, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 12.45 && lt <= 14.20, walkEnv: walk4b, posture: 'leanIn' });

      actDirChar(boss4b, t, S, [
        { t: S + 12.2, dur: 0,    pose: 'ponderChin' },
        { t: S + 13.5, dur: 0.95, pose: 'presentLeft' }
      ], [{ t: S + 12.2, expr: 'serious' }, { t: S + 13.6, dur: 0.70, expr: 'proud' }], { walkEnv: walk4b, posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 4 · B05 (27.867s) — LANGKAH 3: NERACA 5 HAL,
   SURVEI AI 39% LABA OPERASIONAL, & BIAYA TERSEMBUNYI WAKTU PIMPINAN!
============================================================================ */
(function buildB05() {
  const S = 4 * SLOT_STRIDE;
  const st = createStage('b05_langkah3_timbang_lima_hal', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 3, 2, 'Langkah 3 • Timbang Jujur 5 Hal', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 5A (0.00..15.91s): 5-ELEMENT BALANCE SCALE
  // =========================================================================
  const actScale = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Kunci Manfaat dengan Angka Teruji & Sesuai Bukti',
    titleSize: 27, highlights: ['Angka', 'Teruji', 'Sesuai', 'Bukti'],
    tIn: 11.35, tOut: 15.05
  }, S);

  R(938, 395, 44, 413, '#8A5630', 12, actScale);
  R(810, 788, 300, 20, '#FFD166', 10, actScale);
  const beam5a = G({ transform: 'translate(960, 418)' }, actScale);
  R(-620, -10, 1240, 20, '#FFD166', 10, beam5a);
  CI(0, 0, 24, '#15254E', beam5a);

  const weights5a = [
    { x: -504, t0: 3.59, col: '#2ED598', ic: 'target_flag',   lbl: '1. Manfaat',        sub: 'Angka teruji bukti' },
    { x: -252, t0: 4.29, col: '#FFD166', ic: 'profit_coins',  lbl: '2. Biaya & SDM',    sub: 'Sumber daya nyata' },
    { x: 0,    t0: 6.72, col: '#FF6B8B', ic: 'scope_shield',  lbl: '3. Risiko',         sub: 'Mitigasi kendala' },
    { x: 252,  t0: 6.95, col: '#5CE1E6', ic: 'globe_digital', lbl: '4. Jangka & Etika', sub: 'Dampak berkelanjutan' },
    { x: 504,  t0: 9.79, col: '#FF9F1C', ic: 'wrench_manual', lbl: '5. Batas Wewenang', sub: 'Mandiri vs persetujuan' }
  ].map((w) => {
    const wg = G({ transform: `translate(${w.x}, 144)`, opacity: '0', 'data-self-tf': '1' }, beam5a);
    const uprightG = G({ 'data-self-tf': '1' }, wg);
    CI(0, -134, 7, '#15254E', uprightG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.5' });
    LN('M 0 -130 L 0 -58', '#FFD166', 3, uprightG);
    R(-108, -58, 216, 146, '#15254E', 18, uprightG);
    CI(0, -14, 25, '#081126', uprightG);
    drawClearIcon(uprightG, w.ic, 0, -14, 0.74, w.col);
    TX(0, 38, w.lbl, 16, '#FFFFFF', uprightG, { weight: 700 });
    TX(0, 64, w.sub, 12.5, '#BCEEFF', uprightG, { weight: 500 });
    return { w, wg, uprightG };
  });

  // Note #7: Harmoniously Proportioned Evidence Lock Console Card (660x98 at y=254) Anchored to the Scale Pillar with Typewriter Motion Text!
  const proofLock5a = G({ transform: 'translate(960, 254)', opacity: '0', 'data-self-tf': '1' }, actScale);
  LN('M 0 49 L 0 144', '#2ED598', 4, proofLock5a, { 'stroke-dasharray': '8 6' });
  CI(0, 142, 7, '#2ED598', proofLock5a);
  R(-330, -49, 660, 98, '#0D2347', 22, proofLock5a, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.5' });
  R(-330, -49, 660, 10, '#2ED598', 5, proofLock5a);
  R(-316, -34, 632, 70, '#13305C', 14, proofLock5a);
  CI(-268, 1, 25, '#178F68', proofLock5a);
  drawClearIcon(proofLock5a, 'doc_evidence', -268, 1, 0.76, '#FFD166');
  const proofLockFullStr1 = 'MANFAAT DIKUNCI ANGKA TERUJI';
  const proofLockTx1 = TX(-48, -6, proofLockFullStr1, 17, '#FFD166', proofLock5a, { weight: 700 });
  const proofLockTx2 = TX(-48, 20, 'Ditulis Sesuai Bukti Nyata • Bukan Klaim Sepihak', 13.5, '#BCEEFF', proofLock5a, { weight: 600 });
  const proofLockSealBadge = G({ transform: 'translate(226, 1)' }, proofLock5a);
  R(-78, -19, 156, 38, '#178F68', 19, proofLockSealBadge);
  TX(0, 6, 'SESUAI BUKTI ✓', 13.5, '#FFD166', proofLockSealBadge, { weight: 700 });

  const rakaDir5a  = mkDirActor(actScale, 155,  808, 0.80, 'raka', 1, { architect: true });
  const nadiaDir5a = mkDirActor(actScale, 1765, 808, 0.78, 'nadia', -1);

  // =========================================================================
  // ACT 5B (15.91..23.45s): AI HYPE BOX vs 39% TELEMETRY TANK
  // =========================================================================
  const actMirage39 = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Survei Global: Hanya 39% AI Berdampak pada Laba',
    titleSize: 27, highlights: ['Hanya', '39%', 'AI', 'Laba'],
    tIn: 17.45, tOut: 22.05
  }, S);

  const hypeMachine = G({ transform: 'translate(585, 524)', opacity: '0', 'data-self-tf': '1' }, actMirage39);
  R(-235, -185, 470, 368, '#2C1436', 24, hypeMachine);
  R(-235, -185, 470, 12, '#FF4D6D', 6, hypeMachine);
  fxSteamWisps(hypeMachine, -130, -190, S + 16.0, S + 23.3, 'rgba(255,180,205,0.65)', 0.72);
  fxSteamWisps(hypeMachine, 130, -190, S + 16.2, S + 23.3, 'rgba(255,180,205,0.65)', 0.72);
  CI(0, -64, 48, '#4A184B', hypeMachine);
  drawClearIcon(hypeMachine, 'ai_chip', 0, -64, 1.25, '#FF6B8B');
  TX(0, 34, 'KLAIM EFORIA AI TINGGI', 19.5, '#FFD6E0', hypeMachine, { weight: 700 });
  TX(0, 68, 'Sering dijanjikan melampaui bukti', 14.5, '#FF9EBB', hypeMachine, { weight: 500 });

  const tank39 = G({ transform: 'translate(1285, 524)', opacity: '0', 'data-self-tf': '1' }, actMirage39);
  R(-215, -185, 430, 368, '#0E294E', 24, tank39);
  R(-215, -185, 430, 12, '#2ED598', 6, tank39);
  R(-155, -128, 310, 212, '#081833', 16, tank39);
  const liq39Rect = R(-147, 76, 294, 0, '#2ED598', 12, tank39);
  TX(0, -82, '61% Belum Berdampak Laba', 14.5, '#98B8D8', tank39, { weight: 600 });
  const pct39Tx = TX(0, 38, '0%', 38, '#081833', tank39, { weight: 700 });
  TX(0, 128, 'DAMPAK NYATA LABA OPERASIONAL', 15, '#FFD166', tank39, { weight: 700 });

  const nadia5b = mkDirActor(actMirage39, 215,  808, 0.80, 'nadia', 1);
  const raka5b  = mkDirActor(actMirage39, 1705, 808, 0.82, 'raka', -1, { architect: true });

  // =========================================================================
  // ACT 5C (23.45..27.867s): DIRECT COST CARD vs HIDDEN COST COACHING CONSOLE
  // =========================================================================
  const actHiddenCost = G({ opacity: '0' }, st.hero);

  const visCostBox = G({ transform: 'translate(435, 504)', opacity: '0', 'data-self-tf': '1' }, actHiddenCost);
  R(-255, -215, 510, 428, '#102B52', 24, visCostBox);
  CI(0, -96, 42, '#091A36', visCostBox);
  drawClearIcon(visCostBox, 'doc_evidence', 0, -96, 1.12, '#5CE1E6');
  TX(0, -8, 'BIAYA TERLIHAT LANGSUNG', 18.5, '#5CE1E6', visCostBox, { weight: 700 });
  TX(0, 26, 'Modul & ruang pelatihan resmi', 14.5, '#FFFFFF', visCostBox, { weight: 500 });
  R(-175, 86, 350, 42, '#0B1D3D', 21, visCostBox);
  TX(0, 113, 'Mudah tercatat di anggaran awal', 13.5, '#BCEEFF', visCostBox, { weight: 600 });

  const hiddenRoom = G({ transform: 'translate(1290, 504)', opacity: '0', 'data-self-tf': '1' }, actHiddenCost);
  R(-495, -215, 990, 428, '#1B1638', 24, hiddenRoom);
  R(-495, -215, 990, 12, '#FFD166', 6, hiddenRoom);
  TX(-210, -148, 'BIAYA TERSEMBUNYI (WAJIB DIHITUNG!)', 15, '#FFD166', hiddenRoom, { weight: 700 });
  TX(-210, -104, 'Waktu Pimpinan Membimbing', 19.5, '#FFFFFF', hiddenRoom, { weight: 700 });
  TX(-210, -72, '& Meninjau Kerja Petugas', 19.5, '#5CE1E6', hiddenRoom, { weight: 700 });

  drawDirectorClock(hiddenRoom, -210, 58, 64, 'calm', S + 23.5);

  const underDesk5c = G({}, hiddenRoom);
  const tech5c = mkDirActor(underDesk5c, 115, 162, 0.58, 'teknisi', 1, { seated: true });
  drawFullFrontDesk(hiddenRoom, 165, 208, 250, 96, KK.WOOD_WARM, '#12264D');
  R(195, 58, 72, 52, '#0D2244', 7, hiddenRoom);
  R(201, 64, 60, 40, '#2ED598', 4, hiddenRoom, { opacity: '0.75' });
  const boss5c = mkDirActor(hiddenRoom, 365, 208, 0.62, 'boss_m', -1, { glasses: false });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo5b = easeInOutCubic(clamp01((lt - 15.64) / 0.54));
    const uTo5c = easeInOutCubic(clamp01((lt - 23.18) / 0.54));
    const opA = smoothUnderOp(uTo5b);
    const opB = uTo5b * smoothUnderOp(uTo5c);
    const opC = uTo5c;
    showAct(actScale, opA);
    showAct(actMirage39, opB);
    showAct(actHiddenCost, opC);

    if (opA > 0.004) {
      applyActCam(actScale, [
        [0.0,  960, 525, 0.99],
        [1.20, 960, 520, 1.00],
        [15.6, 960, 516, 1.02]
      ], lt);

      // Note #2: Physically Accurate Balance Scale Torque Physics!
      // In SVG, negative rotation (-deg) tilts the LEFT side (-X) DOWN (+Y) and the RIGHT side (+X) UP (-Y).
      // - Weight 1 (-504 @ 3.59s) & Weight 2 (-252 @ 4.29s) load on the LEFT -> scale tilts DOWN to the LEFT (-5.2 deg -> -8.2 deg)!
      // - Weight 3 (0 @ 6.72s) & Weight 4 (+252 @ 6.95s) add right counter-torque -> scale rises to -3.2 deg!
      // - Weight 5 (+504 @ 9.79s) completes symmetric balance -> scale settles smoothly to 0.0 deg level equilibrium!
      const uW1 = easeInOutCubic(clamp01((lt - 3.59) / 0.52));
      const uW2 = easeInOutCubic(clamp01((lt - 4.29) / 0.55));
      const uW4 = easeInOutCubic(clamp01((lt - 6.95) / 0.62));
      const uW5 = easeInOutCubic(clamp01((lt - 9.79) / 0.72));
      const settleDamp = Math.sin(clamp01((lt - 9.85) / 1.10) * Math.PI * 2) * 1.15 * (1.0 - clamp01((lt - 9.85) / 1.10));
      const tilt = (-5.0 * uW1) + (-3.2 * uW2) + (5.0 * uW4) + (3.2 * uW5) + settleDamp;

      beam5a.setAttribute('transform', `translate(960, 418) rotate(${tilt.toFixed(3)})`);
      weights5a.forEach(({ w, wg, uprightG }) => {
        popCardUniform(wg, w.x, 144, lt, w.t0, 0.42, 0.0);
        // Keep each hanging weight card & cord hanging vertically straight down under gravity around its hook at (0, -134)!
        if (uprightG) {
          uprightG.setAttribute('transform', `translate(0, -134) rotate(${(-tilt).toFixed(3)}) translate(0, 134)`);
        }
      });

      // Note #7: Smooth Pop + Typewriting Motion Text inside the Harmonious Evidence Lock Console Card (y=254)
      popCardUniform(proofLock5a, 960, 254, lt, 11.46, 0.44, 0.0);
      if (lt >= 11.46) {
        const uType5a = clamp01((lt - 11.58) / 0.82);
        const nChars5a = Math.max(1, Math.round(uType5a * proofLockFullStr1.length));
        proofLockTx1.textContent = uType5a < 0.995
          ? (proofLockFullStr1.slice(0, nChars5a) + ' |')
          : proofLockFullStr1;
        proofLockTx2.setAttribute('opacity', easeOutCubic(clamp01((lt - 12.10) / 0.42)).toFixed(3));
        const uSeal = backOutC(clamp01((lt - 12.28) / 0.36), 1.3);
        proofLockSealBadge.setAttribute('transform', `translate(226, 1) scale(${uSeal.toFixed(3)})`);
        proofLockSealBadge.setAttribute('opacity', clamp01((lt - 12.28) / 0.20).toFixed(3));
      }

      actDirChar(rakaDir5a, t, S, [
        { t: S + 0.0,  dur: 0,    pose: 'presentRight' },
        { t: S + 4.3,  dur: 0.95, pose: 'pointR' },
        { t: S + 6.7,  dur: 0.95, pose: 'ponderChin' },
        { t: S + 11.4, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 0.0,  expr: 'focused' },
        { t: S + 6.7,  dur: 0.70, expr: 'serious' },
        { t: S + 11.4, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 1.06 && lt <= 15.45, posture: 'leanIn' });

      actDirChar(nadiaDir5a, t, S, [
        { t: S + 0.0,  dur: 0,    pose: 'presentLeft' },
        { t: S + 6.7,  dur: 0.95, pose: 'pointL' },
        { t: S + 11.4, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 0.0,  expr: 'curious' },
        { t: S + 6.7,  dur: 0.70, expr: 'focused' },
        { t: S + 11.4, dur: 0.70, expr: 'warmSmile' }
      ], { posture: 'nod' });
    }

    if (opB > 0.004) {
      applyActCam(actMirage39, [
        [15.64, 960, 525, 0.99],
        [16.50, 960, 520, 1.00],
        [23.40, 960, 516, 1.02]
      ], lt);

      popCardUniform(hypeMachine, 585, 524, lt, 16.00, 0.44, 0.0);
      popCardUniform(tank39, 1285, 524, lt, 16.35, 0.44, 0.0);
      const fillU = easeInOutCubic(clamp01((lt - 17.59) / 1.45));
      const h39 = Math.round(88 * fillU);
      liq39Rect.setAttribute('y', String(76 - h39));
      liq39Rect.setAttribute('height', String(h39));
      pct39Tx.textContent = Math.round(39 * fillU) + '%';

      actDirChar(nadia5b, t, S, [
        { t: S + 15.8, dur: 0,    pose: 'shrugQuestion' },
        { t: S + 18.2, dur: 0.95, pose: 'pointR' }
      ], 'skeptical', { posture: 'nod' });

      actDirChar(raka5b, t, S, [
        { t: S + 15.8, dur: 0,    pose: 'presentLeft' },
        { t: S + 17.5, dur: 0.95, pose: 'pointL' },
        { t: S + 20.5, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 15.8, expr: 'serious' },
        { t: S + 20.5, dur: 0.70, expr: 'focused' }
      ], { isSpeaking: lt >= 15.97 && lt <= 22.30, posture: 'leanIn' });
    }

    if (opC > 0.004) {
      applyActCam(actHiddenCost, [
        [23.18, 960, 524, 0.99],
        [24.00, 960, 516, 1.00],
        [27.86, 960, 512, 1.02]
      ], lt);
      popCardUniform(visCostBox, 435, 504, lt, 23.76, 0.42, 0.0);
      popCardUniform(hiddenRoom, 1290, 504, lt, 24.33, 0.44, 0.0);

      const stepBoss5c = easeInOutCubic(clamp01((lt - 24.40) / 0.85));
      boss5c.baseX = lerp(395, 355, stepBoss5c);
      boss5c.place.setAttribute('transform', `translate(${boss5c.baseX.toFixed(2)}, 208) scale(-0.62, 0.62)`);

      actDirChar(tech5c, t, S, [
        { t: S + 23.6, dur: 0,    pose: 'typingSeated' },
        { t: S + 25.5, dur: 0.95, pose: 'nodApproveSeated' }
      ], [
        { t: S + 23.6, expr: 'focused' },
        { t: S + 25.6, dur: 0.70, expr: 'relieved' }
      ], { posture: 'leanIn' });

      actDirChar(boss5c, t, S, [
        { t: S + 23.6, dur: 0,    pose: 'presentLeft' },
        { t: S + 25.5, dur: 0.95, pose: 'pointL' }
      ], 'warmSmile', { walkEnv: Math.sin(stepBoss5c * Math.PI) * 0.5, posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 5 · B06 (34.500s) — LANGKAH 4: MEJA PETA UJI COBA 2 KOTA
   & GEDUNG 2 LANTAI 4 RUANG PEMANGKU KEPENTINGAN!
============================================================================ */
(function buildB06() {
  const S = 5 * SLOT_STRIDE;
  const st = createStage('b06_langkah4_ujicoba_pemangku', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 4, 3, 'Langkah 4 • Uji Coba & Pihak Terkait', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 6A (0.00..21.82s): 2-CITY TRIAL MAP TABLE
  // =========================================================================
  const actMap = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 100, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 4: Rencanakan Uji Coba Terkendali di Dua Kota',
    titleSize: 27, highlights: ['Uji', 'Coba', 'Terkendali', 'Dua', 'Kota'],
    tIn: 1.55, tOut: 6.35
  }, S);

  const mapBoard = G({ transform: 'translate(960, 502)', opacity: '0', 'data-self-tf': '1' }, actMap);
  R(-588, -248, 1176, 496, '#0E2046', 28, mapBoard);
  R(-564, -226, 1128, 452, '#163060', 20, mapBoard);

  const mapTerrainG = G({ 'data-bg-fixed': '1' }, mapBoard);
  PA('M -564 46 C -340 13 -180 120 24 70 C 215 24 390 -84 564 -44 L 564 20 C 390 -20 215 88 24 134 C -180 180 -340 76 -564 110 Z', '#1D597B', mapTerrainG);
  PA('M -564 46 C -340 13 -180 120 24 70 C 215 24 390 -84 564 -44', 'none', mapTerrainG, { stroke: 'rgba(140, 235, 255, 0.34)', 'stroke-width': '2.4' });

  [
    [-522, -138, 138, 66, '#203F79'], [-365, -142, 128, 64, '#244785'], [-218, -136, 116, 62, '#1E4670'],
    [-518, -56,  122, 72, '#23447E'], [-195, -58,  104, 68, '#203F79'], [-515, 118,  148, 72, '#1E4B68'],
    [76,   -138, 136, 66, '#1E5B55'], [232,  -142, 134, 64, '#23685F'], [386,  -136, 82,  60, '#1F4B6C'],
    [82,   -54,  112, 68, '#215E58'], [368,  -54,  136, 66, '#1E5852'], [96,   118,  156, 70, '#204E6B'],
    [282,  118,  176, 70, '#1E5B55']
  ].forEach(([bx, by, bw, bh, bc]) => R(bx, by, bw, bh, bc, 10, mapTerrainG));

  // Top 4 Trial Design Parameter Chips (3.57..5.95s — Exact 1:1 VO Sync!)
  const paramChips6a = [
    { x: -414, t0: 3.57, col: '#5CE1E6', lbl: '1. Cakupan: 2 Kota' },
    { x: -138, t0: 4.43, col: '#FFD166', lbl: '2. Pembanding: 6 Mgg' },
    { x: 138,  t0: 5.14, col: '#2ED598', lbl: '3. Ukuran: Waktu & Skor' },
    { x: 414,  t0: 5.95, col: '#FF9F1C', lbl: '4. Syarat: ≤ 4 Hari' }
  ].map((pc) => {
    const pg = G({ transform: `translate(${pc.x}, -192)`, opacity: '0', 'data-self-tf': '1' }, mapBoard);
    R(-128, -22, 256, 44, '#0B1A3A', 22, pg);
    TX(0, 6, pc.lbl, 14.5, pc.col, pg, { weight: 700 });
    return { pc, pg };
  });

  const routeD6a = 'M -465 4 C -405 4, -370 -30, -305 -30 C -145 -30, -60 42, 10 42 C 95 42, 165 -30, 285 -30 C 365 -30, 415 -2, 468 -2';
  PA(routeD6a, 'none', mapTerrainG, { stroke: '#0A1530', 'stroke-width': '26', 'stroke-linecap': 'round' });
  PA(routeD6a, 'none', mapTerrainG, { stroke: '#284C86', 'stroke-width': '18', 'stroke-linecap': 'round' });
  PA(routeD6a, 'none', mapTerrainG, { stroke: 'rgba(255,255,255,0.36)', 'stroke-width': '2.6', 'stroke-dasharray': '10 10', 'stroke-linecap': 'round' });

  const fiberLink6a = PA('M -305 -30 C -145 -30, -60 42, 10 42 C 95 42, 165 -30, 285 -30', 'none', mapBoard, {
    'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '7.5', 'stroke-linecap': 'round', 'stroke-dasharray': '0 720'
  });

  const zoneRingA = R(-506, -152, 402, 260, 'rgba(92, 225, 230, 0.08)', 20, mapTerrainG, {
    stroke: '#5CE1E6', 'stroke-width': '3.0', 'stroke-dasharray': '11 7', opacity: '0'
  });
  const zoneRingB = R(84, -152, 384, 260, 'rgba(46, 213, 152, 0.08)', 20, mapTerrainG, {
    stroke: '#2ED598', 'stroke-width': '3.0', 'stroke-dasharray': '11 7', opacity: '0'
  });

  const cityAG = G({ transform: 'translate(-305, -30)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  CI(0, 0, 24, 'rgba(92, 225, 230, 0.26)', cityAG);
  CI(0, 0, 11, '#FFFFFF', cityAG);
  PA('M 0 -4 C -20 -26 -18 -52 0 -52 C 18 -52 20 -26 0 -4 Z', '#5CE1E6', cityAG);
  CI(0, -35, 10, '#0E2046', cityAG);
  TX(0, -31, '01', 10, '#5CE1E6', cityAG, { weight: 700 });
  R(-162, -108, 324, 36, '#0D1F44', 18, cityAG);
  TX(0, -85, 'KOTA UJI A • PUSAT NIAGA', 13.8, '#5CE1E6', cityAG, { weight: 700 });

  const cmpAG = G({ transform: 'translate(-305, 46)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-188, -17, 376, 34, '#4E1A33', 17, cmpAG);
  TX(0, 5, 'Pembanding 6 Minggu Lalu: 6 Hari Kerja', 13, '#FFD6E0', cmpAG, { weight: 700 });

  const resActAG = G({ transform: 'translate(-396, 88)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-94, -17, 188, 34, '#178F68', 17, resActAG);
  TX(0, 5, 'Aktivasi: 3,4 Hari ✓', 13, '#FFD166', resActAG, { weight: 700 });

  const resSatAG = G({ transform: 'translate(-208, 88)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-84, -17, 168, 34, '#1B6CA8', 17, resSatAG);
  TX(0, 5, 'Kepuasan: 83 ✓', 13, '#FFFFFF', resSatAG, { weight: 700 });

  const cityBG = G({ transform: 'translate(276, -30)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  CI(0, 0, 24, 'rgba(46, 213, 152, 0.26)', cityBG);
  CI(0, 0, 11, '#FFFFFF', cityBG);
  PA('M 0 -4 C -20 -26 -18 -52 0 -52 C 18 -52 20 -26 0 -4 Z', '#FFD166', cityBG);
  CI(0, -35, 10, '#0E2046', cityBG);
  TX(0, -31, '02', 10, '#FFD166', cityBG, { weight: 700 });
  R(-162, -108, 324, 36, '#0D1F44', 18, cityBG);
  TX(0, -85, 'KOTA UJI B • AREA HUNIAN', 13.8, '#FFD166', cityBG, { weight: 700 });

  const cmpBG = G({ transform: 'translate(276, 46)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-188, -17, 376, 34, '#4E1A33', 17, cmpBG);
  TX(0, 5, 'Pembanding 6 Minggu Lalu: 6 Hari Kerja', 13, '#FFD6E0', cmpBG, { weight: 700 });

  const resActBG = G({ transform: 'translate(185, 88)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-94, -17, 188, 34, '#178F68', 17, resActBG);
  TX(0, 5, 'Aktivasi: 3,7 Hari ✓', 13, '#FFD166', resActBG, { weight: 700 });

  const resSatBG = G({ transform: 'translate(373, 88)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-84, -17, 168, 34, '#1B6CA8', 17, resSatBG);
  TX(0, 5, 'Kepuasan: 81 ✓', 13, '#FFFFFF', resSatBG, { weight: 700 });

  const durPill6a = G({ transform: 'translate(-12, -24)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-96, -16, 192, 32, '#15254E', 16, durPill6a);
  TX(0, 5, 'Uji Coba: 6 Minggu', 12.5, '#FFD166', durPill6a, { weight: 700 });

  const navPin6a = G({ transform: 'translate(-305, -30)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  CI(0, 0, 16, '#FFD166', navPin6a);
  CI(0, 0, 10, '#0E2046', navPin6a);
  PA('M -4.5 3.5 L 0 -5.5 L 4.5 3.5 L 0 1.2 Z', '#5CE1E6', navPin6a);

  const gateLock6a = G({ transform: 'translate(0, 174)', opacity: '0', 'data-self-tf': '1' }, mapBoard);
  R(-405, -33, 810, 66, '#144F44', 18, gateLock6a);
  drawClearIcon(gateLock6a, 'scope_shield', -348, 2, 0.86, '#FFD166');
  const gateHdr6a = TX(24, -5, 'SYARAT LANJUT UJI COBA:', 13.5, '#FFD166', gateLock6a, { weight: 700 });
  TX(24, 19, 'Diperluas Bila Aktivasi Paling Lama 4 Hari Kerja ✓', 15.5, '#FFFFFF', gateLock6a, { weight: 700 });

  const raka6a  = mkDirActor(actMap, 165,  808, 0.80, 'raka', 1, { architect: true });
  const nadia6a = mkDirActor(actMap, 1755, 808, 0.78, 'nadia', -1);

  // =========================================================================
  // ACT 6B (21.82..34.50s): 2-STORY BUILDING CUTAWAY (4 STAKEHOLDER ROOMS)
  // =========================================================================
  const actBuilding = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Libatkan Pihak Terkait Menurut Pengaruh & Minatnya',
    titleSize: 27, highlights: ['Pihak', 'Terkait', 'Pengaruh', 'Minatnya'],
    tIn: 22.10, tOut: 25.05
  }, S);

  R(185, 184, 1550, 622, '#0D2042', 20, actBuilding);
  R(165, 166, 1590, 24, '#2796A3', 10, actBuilding);
  R(942, 184, 36, 622, '#163461', 0, actBuilding);
  R(185, 488, 1550, 18, '#163461', 0, actBuilding);

  const roomSpecs = [
    { x: 562,  y: 338, t0: 25.48, role: 'boss_m',  facing:  1, col: '#FFD166', bg: '#1A2B56', tag: 'PENGARUH TINGGI • SEJAK AWAL', lbl: 'Atasan Langsung',     sub: 'Dilibatkan sejak awal rancangan ✓' },
    { x: 1358, y: 338, t0: 27.02, role: 'nadia',   facing: -1, col: '#5CE1E6', bg: '#133558', tag: 'OPERASIONAL • BERKALA',         lbl: 'Pengadaan & Operasi', sub: 'Koordinasi jadwal secara berkala ✓' },
    { x: 562,  y: 646, t0: 29.45, role: 'teknisi', facing:  1, col: '#2ED598', bg: '#133B46', tag: 'PELAKSANA • DIDENGAR MASUKAN',  lbl: 'Petugas Lapangan',    sub: 'Didengar kendala & sarannya ✓' },
    { x: 1358, y: 646, t0: 31.76, role: 'sales',   facing: -1, col: '#FFE099', bg: '#362818', tag: 'ANGGARAN • RINGKASAN PADAT',    lbl: 'Fungsi Keuangan',     sub: 'Cukup diberi ringkasan terukur ✓' }
  ].map((rm, idx) => {
    const rg = G({ transform: `translate(${rm.x}, ${rm.y})`, opacity: '0', 'data-self-tf': '1' }, actBuilding);
    R(-352, -132, 704, 264, rm.bg, 16, rg);

    const charX = rm.facing > 0 ? -215 : 215;
    const underDesk = G({}, rg);
    const ch = mkDirActor(underDesk, charX, 92, 0.54, rm.role, rm.facing, {
      seated: true,
      casualTheme: idx === 3 ? 'emerald' : undefined,
      glasses: rm.role === 'nadia'
    });
    drawFullFrontDesk(rg, charX + (rm.facing > 0 ? 22 : -22), 124, 195, 72, KK.WOOD_WARM, '#0B1836');

    const txtX = rm.facing > 0 ? 112 : -112;
    const txtBox = G({ opacity: '0' }, rg);
    R(txtX - 188, -92, 376, 30, 'rgba(8, 18, 42, 0.68)', 15, txtBox);
    TX(txtX, -72, rm.tag, 12, rm.col, txtBox, { weight: 700 });
    TX(txtX, -14, rm.lbl, 21, '#FFFFFF', txtBox, { weight: 700 });
    TX(txtX, 22, rm.sub, 14.5, '#DCEEFF', txtBox, { weight: 500 });
    return { rm, rg, ch, txtBox };
  });

  const matrixHub6b = G({ transform: 'translate(960, 497)', opacity: '0', 'data-self-tf': '1' }, actBuilding);
  R(-118, -16, 236, 32, '#15254E', 16, matrixHub6b);
  TX(0, 5, 'PENGARUH × MINAT', 12, '#FFD166', matrixHub6b, { weight: 700 });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo6b = easeInOutCubic(clamp01((lt - 21.54) / 0.56));
    const opA = smoothUnderOp(uTo6b);
    const opB = uTo6b;
    showAct(actMap, opA);
    showAct(actBuilding, opB);

    if (opA > 0.004) {
      const camKfs6a = [
        [0.0,   960, 518, 0.99],
        [3.35,  960, 516, 1.00],
        [8.00,  960, 502, 1.32],
        [21.40, 960, 502, 1.32]
      ];
      applyActCam(actMap, camKfs6a, lt);
      const curCam6a = evalActCam(camKfs6a, lt);
      const zoomShift6a = clamp01((curCam6a.z - 1.04) / 0.24) * 210;
      const charEdgeOp6a = clamp01(1.0 - (curCam6a.z - 1.07) / 0.12);

      raka6a.baseX = 165 - zoomShift6a;
      raka6a.place.setAttribute('transform', `translate(${raka6a.baseX.toFixed(2)}, 808) scale(0.80)`);
      raka6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      raka6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (raka6a.floorShadow) raka6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));

      nadia6a.baseX = 1755 + zoomShift6a;
      nadia6a.place.setAttribute('transform', `translate(${nadia6a.baseX.toFixed(2)}, 808) scale(-0.78, 0.78)`);
      nadia6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      nadia6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (nadia6a.floorShadow) nadia6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));

      popCardUniform(mapBoard, 960, 502, lt, 1.05, 0.48, 0.0);
      paramChips6a.forEach(({ pc, pg }) => popCardUniform(pg, pc.x, -192, lt, pc.t0, 0.36, 0.0));

      zoneRingA.setAttribute('opacity', easeOutCubic(clamp01((lt - 8.15) / 0.40)).toFixed(3));
      zoneRingB.setAttribute('opacity', easeOutCubic(clamp01((lt - 8.40) / 0.40)).toFixed(3));
      popCardUniform(cityAG, -305, -30, lt, 8.20, 0.40, 0.0);
      popCardUniform(cityBG, 276, -30, lt, 8.45, 0.40, 0.0);
      drawStrokeProgress(fiberLink6a, 660, lt, 8.85, 1.20);
      popCardUniform(durPill6a, -12, -24, lt, 8.88, 0.36, 0.0);

      const navOp = clamp01((lt - 8.80) / 0.25);
      const navU = easeInOutCubic(clamp01((lt - 8.85) / 1.20));
      let nx = -305, ny = -30;
      if (navU <= 0.5) {
        const u1 = navU * 2, m = 1 - u1;
        nx = m*m*m*(-305) + 3*m*m*u1*(-145) + 3*m*u1*u1*(-60) + u1*u1*u1*(10);
        ny = m*m*m*(-30)  + 3*m*m*u1*(-30)  + 3*m*u1*u1*(42)  + u1*u1*u1*(42);
      } else {
        const u2 = (navU - 0.5) * 2, m = 1 - u2;
        nx = m*m*m*(10) + 3*m*m*u2*(95) + 3*m*u2*u2*(165) + u2*u2*u2*(276);
        ny = m*m*m*(42) + 3*m*m*u2*(42) + 3*m*u2*u2*(-30) + u2*u2*u2*(-30);
      }
      navPin6a.setAttribute('opacity', navOp.toFixed(3));
      navPin6a.setAttribute('transform', `translate(${nx.toFixed(2)}, ${ny.toFixed(2)})`);

      popCardUniform(cmpAG, -305, 46, lt, 10.18, 0.38, 0.0);
      popCardUniform(cmpBG, 276,  46, lt, 10.55, 0.38, 0.0);
      popCardUniform(resActAG, -396, 88, lt, 12.88, 0.36, 0.0);
      popCardUniform(resActBG, 185,  88, lt, 13.15, 0.36, 0.0);
      popCardUniform(resSatAG, -208, 88, lt, 13.98, 0.36, 0.0);
      popCardUniform(resSatBG, 373,  88, lt, 14.22, 0.36, 0.0);

      popCardUniform(gateLock6a, 0, 174, lt, 15.42, 0.44, 0.0);
      gateHdr6a.textContent = lt >= 18.88
        ? 'AMBANG DIKUNCI SEBELUM UJI COBA DIMULAI 🔒:'
        : 'SYARAT LANJUT UJI COBA:';

      if (charEdgeOp6a > 0.01) {
        actDirChar(raka6a, t, S, [
          { t: S + 0.5, dur: 0,    pose: 'presentRight' },
          { t: S + 3.5, dur: 1.00, pose: 'pointR' }
        ], 'proud', { isSpeaking: lt >= 1.06 && lt <= 21.10, posture: 'leanIn' });
        actDirChar(nadia6a, t, S, [
          { t: S + 0.5, dur: 0,    pose: 'presentLeft' },
          { t: S + 4.4, dur: 1.00, pose: 'pointL' }
        ], 'warmSmile', { posture: 'nod' });
      }
    }

    if (opB > 0.004) {
      applyActCam(actBuilding, [
        [21.54, 960, 525, 0.99],
        [22.40, 960, 516, 1.00],
        [34.50, 960, 512, 1.02]
      ], lt);
      popCardUniform(matrixHub6b, 960, 497, lt, 23.45, 0.38, 0.0);
      roomSpecs.forEach(({ rm, rg, ch, txtBox }) => {
        popCardUniform(rg, rm.x, rm.y, lt, rm.t0 - 0.18, 0.42, 0.24);
        txtBox.setAttribute('opacity', easeOutCubic(clamp01((lt - rm.t0) / 0.34)).toFixed(3));
        actDirChar(ch, t, S, [
          { t: S + 22.0,        dur: 0,    pose: 'typingSeated' },
          { t: S + rm.t0 - 0.1, dur: 0.92, pose: 'nodApproveSeated' }
        ], [
          { t: S + 22.0, expr: 'focused' },
          { t: S + rm.t0, dur: 0.70, expr: 'proud' }
        ], { posture: 'nod' });
      });
    }
  });
})();
