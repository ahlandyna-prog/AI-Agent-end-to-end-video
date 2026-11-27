/* ============================================================================
   TC-002 LEVEL 2 · KB 1 · LU 1 — MERUMUSKAN KEBUTUHAN SPESIFIK SUATU FUNGSI
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (TC-002 LEVEL 3 GOLDEN STANDARD)
   PART 1: SHARED ACTOR ENGINE (`mkDirActor` + `actDirChar` + `applyActCam` + `smoothUnderOp`)
           + BLOCKS B01 .. B05
   - Female Gemini TTS Voice: Leda -> Lead Lip-Sync Protagonist: Nadia (`role === 'nadia'`)
============================================================================ */

(function initLu1KokBisaFinaleDefs() {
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

  const fCalmBgBokeh = N('filter', {
    id: 'lu3CalmBgBokeh22', x: '-15%', y: '-15%', width: '130%', height: '130%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '2.2' }, fCalmBgBokeh);

  // 2.5D Foreground-vs-Background Character DoF Separation Filter (1.85px soft optical bokeh for background characters/desks)
  const fBgCharDof = N('filter', {
    id: 'lu1BgCharDof18', x: '-18%', y: '-18%', width: '136%', height: '136%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '1.85' }, fBgCharDof);
})();

function addCalmThreeLayerDepth(actEl, st) {
  if (!actEl) return null;
  const fgCornerG = G({ filter: 'url(#lu3CalmBgBokeh22)', 'data-bg-fixed': '1', 'pointer-events': 'none' }, actEl);
  PA('M -24 1088 L -24 854 Q 34 842 96 872 L 168 1088 Z', '#050C1D', fgCornerG, { opacity: '0.58' });
  PA('M -24 1088 L -24 884 Q 32 872 86 900 L 146 1088 Z', '#174663', fgCornerG, { opacity: '0.42' });
  PA('M -24 892 Q 30 880 82 908 L 92 932 Q 34 904 -24 916 Z', '#2EB3C0', fgCornerG, { opacity: '0.22' });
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

function drawFullFrontDesk(parent, cx, floorY, w = 490, h = 124, topCol = KK.WOOD_WARM, bodyCol = '#0F1E3D') {
  const g = G({ transform: `translate(${cx.toFixed(2)}, ${floorY.toFixed(2)})`, 'data-is-char': '1' }, parent);
  const hw = w / 2;
  R(-hw, -h, w, h, bodyCol, 10, g);
  R(-(hw + 10), -(h + 14), w + 20, 16, topCol, 6, g);
  R(-(hw - 12), -(h + 11), w - 24, 4, 'rgba(255,255,255,0.18)', 2, g);
  return g;
}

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

function mkDirActor(parent, x, y, sc = 0.84, role = 'nadia', facing = 1, opts = {}) {
  const mappedRole = role === 'boss_m' ? 'atasan' : (role === 'customer' || role === 'sales' ? 'customer_f' : role);
  const autoGaze = opts.gazeTarget || (opts.threeQuarter ? (facing >= 0 ? 'right_monitor' : 'left_audience') : null);
  const gDir = autoGaze === 'right_monitor' ? 1 : (autoGaze === 'left_audience' ? -1 : 0);
  const gazeGy = autoGaze === 'right_monitor' ? -2.6 : (autoGaze === 'left_audience' ? 0.4 : 0);

  const ch = mkInsightChar(parent, x, y, sc, mappedRole, facing, {
    frontGaze: !autoGaze,
    gazeTarget: autoGaze,
    withHeadset: opts.withHeadset,
    glasses: opts.glasses !== undefined ? opts.glasses : (mappedRole === 'raka' || mappedRole === 'nadia')
  });
  if (!ch) return ch;
  ch.__origRole = role;
  if (role === 'nadia') ch.__role = 'nadia';
  if (role === 'raka') ch.__role = 'raka';
  if (opts.allowQuoteSync) ch.__allowQuoteSync = true;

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
    R(eyeLX - 13.5, baseBrowY - 6.0, 27, 11.4, '#FDFEFE', 4, exprG);
    R(eyeRX - 13.5, baseBrowY - 6.0, 27, 11.4, '#FDFEFE', 4, exprG);

    CI(eyeLX + (gDir >= 0 ? 2.0 : -1.8), eyeCY - 3.4, 2.1, '#FFFFFF', exprG);
    CI(eyeRX + (gDir >= 0 ? 2.0 : -1.8), eyeCY - 3.4, 2.1, '#FFFFFF', exprG);

    const browL = G({ transform: `translate(${eyeLX}, ${baseBrowY})` }, exprG);
    PA('M -10.5 0.6 Q 0 -3.0 10.5 0.6 L 9.8 3.7 Q 0 0.5 -9.8 3.7 Z', '#1F2855', browL);
    const browR = G({ transform: `translate(${eyeRX}, ${baseBrowY})` }, exprG);
    PA('M -10.5 0.6 Q 0 -3.0 10.5 0.6 L 9.8 3.7 Q 0 0.5 -9.8 3.7 Z', '#1F2855', browR);

    const hoodG = G({ opacity: '0' }, exprG);
    PA(`M ${eyeLX - 10} ${eyeCY - 4.9} Q ${eyeLX} ${eyeCY - 11.9} ${eyeLX + 10} ${eyeCY - 4.9} L ${eyeLX + 10} ${eyeCY - 10.9} L ${eyeLX - 10} ${eyeCY - 10.9} Z`, '#FDFEFE', hoodG);
    PA(`M ${eyeRX - 10} ${eyeCY - 4.9} Q ${eyeRX} ${eyeCY - 11.9} ${eyeRX + 10} ${eyeCY - 4.9} L ${eyeRX + 10} ${eyeCY - 10.9} L ${eyeRX - 10} ${eyeCY - 10.9} Z`, '#FDFEFE', hoodG);
    LN(`M ${eyeLX - 9.5} ${eyeCY - 4.9} L ${eyeLX + 9.5} ${eyeCY - 4.9} M ${eyeRX - 9.5} ${eyeCY - 4.9} L ${eyeRX + 9.5} ${eyeCY - 4.9}`, '#1F2855', 2.4, hoodG);

    const happyEyeG = G({ opacity: '0' }, exprG);
    PA(`M ${eyeLX - 9} ${eyeCY + 9.6} Q ${eyeLX} ${eyeCY + 4.6} ${eyeLX + 9} ${eyeCY + 9.6} L ${eyeLX + 9} ${eyeCY + 12.1} L ${eyeLX - 9} ${eyeCY + 12.1} Z`, '#FDFEFE', happyEyeG);
    PA(`M ${eyeRX - 9} ${eyeCY + 9.6} Q ${eyeRX} ${eyeCY + 4.6} ${eyeRX + 9} ${eyeCY + 9.6} L ${eyeRX + 9} ${eyeCY + 12.1} L ${eyeRX - 9} ${eyeCY + 12.1} Z`, '#FDFEFE', happyEyeG);

    ch.__exprRig = { browL, browR, hoodG, happyEyeG, eyeLX, eyeRX, baseBrowY };
  }

  if (role === 'teknisi' && headTurnG && !opts.noHelmet) {
    const helmG = G({ transform: `translate(${gDir * 4}, -148)` }, headTurnG);
    PA('M -84 12 C -84 -54 84 -54 84 12 Z', '#FFD166', helmG);
    R(-94, 6, 188, 12, '#E59A3C', 6, helmG);
  }

  // Stage-0 Role-Matched Wardrobe Props:
  // 1) Indoor Office Function Staff (`officeLanyard: true` or `role === 'teknisi' && opts.noHelmet`) -> Corporate ID Lanyard Badge on Chest (ZERO yellow hardhat!)
  if ((opts.officeLanyard || (role === 'teknisi' && opts.noHelmet)) && ch.torso && ch.torso.el) {
    const lanG = G({ 'data-keep-facial-detail': '1' }, ch.torso.el);
    PA('M -18 -118 L -4 -74 L 4 -74 L 18 -118', 'none', lanG, { stroke: '#5CE1E6', 'stroke-width': '3.0', 'stroke-linecap': 'round' });
    R(-13, -76, 26, 34, '#FFFFFF', 4, lanG);
    R(-13, -76, 26, 9, '#057A7C', 3, lanG);
    CI(0, -60, 4.2, '#15254E', lanG);
    R(-8, -51, 16, 4, '#2796A3', 2, lanG);
  }

  // 2) IT Specialist (`role === 'raka'`) -> Smart-Tech TI Function Badge Pin on Lapel
  if (role === 'raka' && ch.torso && ch.torso.el) {
    const tiBadgeG = G({ 'data-keep-facial-detail': '1' }, ch.torso.el);
    R(18, -108, 24, 14, '#0E2348', 4, tiBadgeG, { stroke: '#5CE1E6', 'stroke-width': '1.5' });
    CI(24, -101, 2.6, '#5CE1E6', tiBadgeG);
    R(29, -103, 9, 4, '#FFD166', 1.5, tiBadgeG);
  }

  if ((opts.architect || role === 'nadia') && ch.torso && ch.torso.el) {
    const pinG = G({}, ch.torso.el);
    R(22, -108, 18, 7, '#FFD166', 3, pinG);
    CI(27, -104.5, 2.5, '#15254E', pinG);
  }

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

  ch.customRig = true;
  return ch;
}

function actDirChar(ch, t, stageStartT, poseOrTimeline = 'presentRight', exprOrTimeline = 'warmSmile', opts = {}) {
  if (!ch) return;
  const isSpk = Boolean(opts.isSpeaking);
  if (opts.walkEnv !== undefined) ch.__walkEnv = clamp01(opts.walkEnv);
  else ch.__walkEnv = 0;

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

  if (ch.__walkEnv > 0.01 && !ch.__isSeated) {
    const wEnv = clamp01(ch.__walkEnv);
    const wFreq = (typeof opts.walkFreq === 'number') ? opts.walkFreq : 3.6;
    const wPhase = (t - stageStartT) * wFreq + ph;
    const sVal = Math.sin(wPhase);
    const cVal = Math.cos(wPhase);
    const sLag = Math.sin(wPhase - 0.32);

    const liftL = Math.max(0, sVal);
    const liftR = Math.max(0, -sVal);
    const passL = Math.pow(liftL, 1.15);
    const passR = Math.pow(liftR, 1.15);
    const stanceL = Math.max(0, -sVal);
    const stanceR = Math.max(0,  sVal);

    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
      const lTh = (ch.Lthigh.r || -1.8) * (1 - wEnv) + (-1.8 - sVal * 4.5) * wEnv;
      const rTh = (ch.Rthigh.r ||  1.8) * (1 - wEnv) + ( 1.8 - sVal * 4.5) * wEnv;
      const lSh = (ch.Lshin.r  ||  1.2) * (1 - wEnv) + ( 1.2 + cVal * 3.2) * wEnv;
      const rSh = (ch.Rshin.r  || -1.2) * (1 - wEnv) + (-1.2 - cVal * 3.2) * wEnv;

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

  if (ch.__exprRig) {
    const { browL, browR, hoodG, happyEyeG, eyeLX, eyeRX, baseBrowY } = ch.__exprRig;
    const lx = eyeLX !== undefined ? eyeLX : -25.5;
    const rx = eyeRX !== undefined ? eyeRX : 25.5;
    const by = baseBrowY !== undefined ? baseBrowY : -71.2;
    const canSpk = isSpk && (ch.__role === 'nadia' || ch.__allowQuoteSync);
    const spkAccentL = canSpk ? (-0.72 * (0.5 + 0.5 * Math.sin(t * 1.45 + ph))) : 0;
    const spkAccentR = canSpk ? (-0.54 * (0.5 + 0.5 * Math.sin(t * 1.45 + ph + 0.35))) : 0;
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
   SLOT 0 · B01 (24.267s) — COLD OPEN STUDIO LAYANAN NUSANET:
   - Act 1a (0.00..7.12s): Interior Studio Layanan NusaNet — Petugas Fungsi (`teknisi`)
     stands beside an overflowing Complaint Ticket Console ("Antrean keluhan tidak pernah habis,
     kami butuh dukungan!") while Lead Business Partner Nadia (`nadia`, female lip-sync protagonist)
     observes with her consultation notepad & pen in hand, then steps back thoughtfully.
   - Act 1b (7.12..15.90s): 90° Top-Down Close-Up on the Walnut Consultation Table synced 1:1 to VO:
       * Panel 1 (Left): Keluhan Umum dari Fungsi ("Kami Butuh Dukungan!")
       * Panel 2 (Center): Mengapa Belum Bisa Ditindaklanjuti? (4 missing clarity boxes drawn progressively)
       * Panel 3 (Right): Dampak ke Fungsi Lain (Kebutuhan Masih Kabur • Tertunda ✕)
   - Act 1c (15.90..24.267s): Character Scene (Nadia & Raka) -> Smooth Camera Zoom-In to 4 Langkah Board ->
     In-Place Geometric Motion Morph into Pernyataan Kebutuhan Spesifik • Siap Ditinjau Atasan ✓!
============================================================================ */
(function buildB01() {
  const S = 0 * SLOT_STRIDE;
  const st = createStage('b01_keluhan_kabur_empat_langkah', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 1A (0.00..7.12s): INTERIOR STUDIO OPERASIONAL — ANTREAN KELUHAN TAK PERNAH HABIS
  // =========================================================================
  const actStudio1a = G({}, st.hero);
  const winClipId = 'lu1_b01_studioWin';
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

  PA('M -120 -80 L 2040 -80 L 2040 600 L -120 600 Z M 140 58 L 95 568 L 1825 568 L 1780 58 Z', '#0B1734', actStudio1a, { 'fill-rule': 'evenodd' });
  R(675, 56, 12, 514, '#0D1E42', 0, actStudio1a);
  R(1245, 56, 12, 514, '#0D1E42', 0, actStudio1a);
  R(70, 562, 1780, 18, KK.WOOD_WARM, 6, actStudio1a);
  R(-120, 580, 2160, 228, '#102246', 0, actStudio1a);
  R(-120, 796, 2160, 14, '#1B3A6E', 0, actStudio1a);

  [540, 1140].forEach((lx) => {
    R(lx - 3, -40, 6, 112, '#1D335E', 2, actStudio1a);
    PA(`M ${lx - 44} 72 C ${lx - 36} 44 ${lx + 36} 44 ${lx + 44} 72 Z`, '#26457A', actStudio1a);
    EL(lx, 73, 30, 6, '#FFE082', actStudio1a);
    PA(`M ${lx - 38} 74 L ${lx + 38} 74 L ${lx + 240} 808 L ${lx - 240} 808 Z`, 'url(#lu3AmberKeyCone)', actStudio1a, { opacity: '0.44' });
  });

  // =========================================================================
  // ACT 1A (0.00..7.12s): RUANG OPERASIONAL FUNGSI LAYANAN — MEJA KERJA PENUH MAP KELUHAN,
  // TELEPON BERDERING, & PAPAN ANTREAN KELUHAN (138 -> 142 TIKET MENUMPUK!)
  // =========================================================================
  // Left Reference Filing Cabinet & Office Plant (x = 155, y = 808)
  const leftShelfG = G({ transform: 'translate(155, 808)' }, actStudio1a);
  R(-82, -340, 164, 340, '#0D1E3F', 12, leftShelfG);
  R(-90, -346, 180, 14, KK.WOOD_WARM, 6, leftShelfG);
  [-235, -130].forEach((sy) => R(-74, sy, 148, 10, KK.WOOD_WARM, 4, leftShelfG));
  [[-46, -292, '#5CE1E6'], [-14, -298, '#FFFDF7'], [18, -288, '#FFD166'], [46, -294, '#FF6B8B']].forEach(([bx, by, col]) => {
    R(bx - 10, by, 20, 56, col, 5, leftShelfG);
    CI(bx, by + 6, 5, '#10254E', leftShelfG);
  });
  [[-48, -196, '#2796A3'], [-18, -202, '#E05A6D'], [14, -192, '#FFD166'], [44, -198, '#2EB3C0']].forEach(([bx, by, col]) => {
    R(bx - 11, by, 22, 64, col, 5, leftShelfG);
  });
  drawOfficePlant(actStudio1a, 285, 792, 0.84);

  // Wall-Mounted Queue Telemetry Board on Right-Center Wall (x = 1285, y = 412)
  const boardG = G({ transform: 'translate(1285, 412)' }, actStudio1a);
  R(-396, -214, 792, 412, 'rgba(8, 16, 36, 0.42)', 22, boardG, { transform: 'translate(8, 12)' });
  R(-388, -208, 776, 396, '#141E3C', 18, boardG);
  R(-370, -192, 740, 364, '#0D1630', 14, boardG, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '3.0' });

  R(-310, -174, 620, 36, '#6E1433', 18, boardG);
  CI(-278, -156, 7.5, '#FFD166', boardG);
  TX(10, -150, 'MONITOR OPERASIONAL FUNGSI • ANTREAN KELUHAN HARIAN', 13.5, '#FFD166', boardG, { weight: 700 });

  // Left Sub-Panel inside Board: 4 Incoming Complaint Tickets Accumulating 1-by-1 during Intro Pad (0.20..2.60s)
  const ticketRows1a = [
    { y: -102, t0: 0.25, code: '#T-139', txt: 'Laporan gangguan menumpuk di antrean !', col: '#FF9F1C' },
    { y: -44,  t0: 0.85, code: '#T-140', txt: 'Tiket pelanggan belum sempat diproses !', col: '#FF6B8B' },
    { y: 14,   t0: 1.45, code: '#T-141', txt: 'Waktu tunggu layanan makin memanjang !',  col: '#FF4D6D' },
    { y: 72,   t0: 2.05, code: '#T-142', txt: 'Tim operasional kewalahan menangani !',   col: '#FF4D6D' }
  ].map((tr) => {
    const rg = G({ transform: `translate(-104, ${tr.y})`, opacity: '0', 'data-self-tf': '1' }, boardG);
    R(-238, -22, 476, 44, '#1C1433', 11, rg, { 'data-keep-facial-detail': '1', stroke: tr.col, 'stroke-width': '1.8' });
    R(-226, -14, 68, 28, '#6E1433', 8, rg);
    TX(-192, 5, tr.code, 12.2, '#FFD166', rg, { weight: 700 });
    TX(32, 5, tr.txt, 13.2, '#FFFFFF', rg, { weight: 600 });
    return { tr, rg };
  });

  // Right Sub-Panel inside Board: Overflowing Counter Gauge & Panic Clock
  const counterBox1a = G({ transform: 'translate(244, -14)' }, boardG);
  R(-92, -110, 184, 220, '#24112E', 16, counterBox1a, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  TX(0, -80, 'TOTAL ANTREAN', 12, '#FF9EBB', counterBox1a, { weight: 700 });
  const ticketCountTx1a = TX(0, -34, '138', 35, '#FFD166', counterBox1a, { weight: 700 });
  TX(0, -6, 'Tiket Menumpuk !', 12, '#FFD6E0', counterBox1a, { weight: 600 });
  drawDirectorClock(counterBox1a, 0, 54, 33, 'panic', S);

  // Stressed Office Function Staff Damar (`teknisi` with `noHelmet: true, officeLanyard: true`, speaks opening quote at 3.60..6.65s) behind Workstation Desk & Lead Business Partner Nadia (`nadia`)
  const tech1a = mkDirActor(actStudio1a, 745, 792, 0.84, 'teknisi', -1, {
    threeQuarter: true,
    gazeTarget: 'left_audience',
    allowQuoteSync: true,
    noHelmet: true,
    officeLanyard: true
  });

  // Physical Service Workstation Desk in Front of Technician (x = 835, y = 808) with Overflowing Folder Stack & Ringing Phone!
  const serviceDesk1a = G({ transform: 'translate(835, 808)' }, actStudio1a);
  EL(0, 8, 250, 18, 'rgba(5, 10, 24, 0.45)', serviceDesk1a);
  R(-210, -144, 420, 144, '#102349', 12, serviceDesk1a);
  R(-224, -158, 448, 18, KK.WOOD_WARM, 7, serviceDesk1a);
  R(-190, -124, 380, 104, '#162F5E', 8, serviceDesk1a);
  // Stack of Overflowing Physical Complaint Folders on Desk Left
  [[-156, -172, '#E05A6D'], [-148, -184, '#FFD166'], [-154, -196, '#FF6B8B'], [-146, -208, '#5CE1E6'], [-152, -220, '#FF4D6D']].forEach(([fx, fy, fcol]) => {
    R(fx, fy, 88, 12, fcol, 3, serviceDesk1a);
    R(fx + 6, fy - 4, 28, 5, fcol, 2, serviceDesk1a);
  });
  R(-168, -166, 112, 10, '#8A5630', 3, serviceDesk1a);
  // Desktop Monitor on Service Desk Right
  R(56, -242, 118, 74, '#09152E', 8, serviceDesk1a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  R(105, -168, 20, 12, '#52687E', 2, serviceDesk1a);
  R(85, -160, 60, 6, '#8CA6C4', 3, serviceDesk1a);
  R(68, -226, 94, 14, '#FF4D6D', 4, serviceDesk1a);
  R(68, -204, 72, 10, '#FFD166', 3, serviceDesk1a);
  R(68, -186, 84, 10, '#5CE1E6', 3, serviceDesk1a);
  // Ringing Office Phone in Center of Desk with Animated Ring Waves
  const phoneDeskG = G({ transform: 'translate(-12, -166)' }, serviceDesk1a);
  R(-28, -14, 56, 16, '#15254E', 5, phoneDeskG);
  PA('M -32 -18 C -22 -30 22 -30 32 -18 L 24 -12 C 14 -20 -14 -20 -24 -12 Z', '#FF4D6D', phoneDeskG);
  const phoneRingWave1a = G({ opacity: '0' }, phoneDeskG);
  PA('M -38 -28 Q 0 -46 38 -28', 'none', phoneRingWave1a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.5', 'stroke-linecap': 'round' });
  PA('M -48 -38 Q 0 -60 48 -38', 'none', phoneRingWave1a, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.2', 'stroke-linecap': 'round' });

  // White Comic Speech Bubble Above Technician (Pops at lt = 3.58s when VO says "Antrean keluhan tidak pernah habis, kami butuh dukungan.")
  const quoteBanner1a = G({ transform: 'translate(615, 310)', opacity: '0', 'data-self-tf': '1' }, actStudio1a);
  R(-282, -46, 564, 92, 'rgba(8, 16, 36, 0.34)', 24, quoteBanner1a, { transform: 'translate(6, 8)' });
  R(-282, -46, 564, 92, '#FFFFFF', 24, quoteBanner1a);
  PA('M 64 44 L 106 88 L 116 44 Z', '#FFFFFF', quoteBanner1a);
  R(-264, -34, 184, 24, '#6E1433', 12, quoteBanner1a);
  TX(-172, -17, 'KELUHAN UMUM FUNGSI', 11.5, '#FFD166', quoteBanner1a, { weight: 700 });
  TX(0, 10, '"Antrean keluhan tidak pernah habis,', 16, '#15254E', quoteBanner1a, { weight: 700 });
  TX(0, 32, 'kami butuh dukungan!"', 16, '#6E1433', quoteBanner1a, { weight: 700 });

  const nadia1a = mkDirActor(actStudio1a, 395, 808, 0.86, 'nadia', 1, {
    architect: true,
    threeQuarter: true,
    gazeTarget: 'right_monitor'
  });
  // Attach Consultation Pen in Nadia's Right Hand with Thumb & Index Clasp (Rule 6 Z-Order!)
  if (nadia1a && nadia1a.Rhand && nadia1a.Rhand.el) {
    const penProp1a = G({ transform: 'translate(2, 16) rotate(142)', 'data-is-char': '1' }, nadia1a.Rhand.el);
    PA('M -3.2 26 C -3.0 30 3.0 30 3.2 26 L 4.6 -44 L -4.6 -44 Z', '#228B99', penProp1a);
    R(-4.8, -56, 9.6, 12, '#FFD166', 2, penProp1a);
    PA('M -4.4 -56 L 0 -76 L 4.4 -56 Z', '#15254E', penProp1a);
    CI(2.5, -10, 6.8, '#FDFEFE', penProp1a);
    CI(-3.8, -16, 6.0, '#FDFEFE', penProp1a);
  }

  // =========================================================================
  // ACT 1B (7.12..15.90s): 2-ROOM GLASS-PARTITION HANDOFF SCENE —
  // FUNGSI PEMOHON MENGIRIM KELUHAN KABUR -> FUNGSI LAIN BINGUNG MENINDAKLANJUTI!
  // =========================================================================
  const actChartCU = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 88, {
    align: 'center', variant: 'riseBlur',
    title: 'Fungsi Lain Belum Bisa Menindaklanjuti Karena Kebutuhan Masih Kabur',
    titleSize: 26.5,
    highlights: ['Fungsi', 'Lain', 'Belum', 'Bisa', 'Masih', 'Kabur'],
    tIn: 10.95,
    tOut: 15.35
  }, S);

  // Left Office Room: RUANG FUNGSI PEMOHON (x = 95..915)
  const leftRoom1b = G({}, actChartCU);
  R(95, 164, 820, 644, '#10244A', 22, leftRoom1b, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2' });
  R(125, 186, 760, 44, '#15254E', 14, leftRoom1b);
  TX(505, 214, '1. FUNGSI PEMOHON • MENYAMPAIKAN KELUHAN UMUM', 14.5, '#5CE1E6', leftRoom1b, { weight: 700 });

  // Vague Request Summary Card in Left Room (pops at 7.50s)
  const vagueCard1b = G({ transform: 'translate(505, 368)', opacity: '0', 'data-self-tf': '1' }, leftRoom1b);
  R(-335, -104, 670, 208, '#172E5C', 18, vagueCard1b, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.2' });
  CI(-245, -18, 42, '#6E1433', vagueCard1b);
  drawClearIcon(vagueCard1b, 'split_docs', -245, -18, 1.05, '#FFD166');
  TX(38, -52, 'PESAN KELUHAN YANG DIKIRIM KE FUNGSI LAIN:', 13, '#FF9EBB', vagueCard1b, { weight: 700 });
  R(-172, -32, 476, 64, '#0D1C3B', 12, vagueCard1b);
  TX(66, -4, '"Antrean keluhan tidak pernah habis,', 15.5, '#FFFFFF', vagueCard1b, { weight: 700 });
  TX(66, 20, 'kami butuh dukungan segera!"', 15.5, '#FFD166', vagueCard1b, { weight: 700 });
  R(-172, 46, 476, 40, '#6E1433', 20, vagueCard1b);
  TX(66, 71, 'Hanya Keluhan Umum • Tanpa Rincian Spesifik ✕', 14, '#FFD6E0', vagueCard1b, { weight: 700 });

  // Seated Office Function Sender Damar & Desk in Left Room (Corporate Office Shirt + ID Lanyard, no helmet!)
  const underLeftDesk1b = G({}, leftRoom1b);
  const sender1b = mkDirActor(underLeftDesk1b, 315, 764, 0.68, 'teknisi', 1, {
    seated: true,
    noHelmet: true,
    officeLanyard: true
  });
  drawFullFrontDesk(leftRoom1b, 335, 808, 250, 112, KK.WOOD_WARM, '#132A54');

  const pill1CU = G({ transform: 'translate(655, 738)', opacity: '0', 'data-self-tf': '1' }, leftRoom1b);
  R(-195, -26, 390, 52, '#15254E', 18, pill1CU);
  TX(0, 6, 'Sering Terdengar dari Suatu Fungsi', 14, '#5CE1E6', pill1CU, { weight: 700 });

  // Right Office Room: RUANG FUNGSI LAIN / PENERIMA (x = 1005..1825)
  const rightRoom1b = G({}, actChartCU);
  R(1005, 164, 820, 644, '#131F42', 22, rightRoom1b, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  R(1035, 186, 760, 44, '#4A1530', 14, rightRoom1b);
  TX(1415, 214, '2. FUNGSI LAIN • BELUM BISA MENINDAKLANJUTI (MASIH KABUR)', 14.5, '#FFD166', rightRoom1b, { weight: 700 });

  // Center Architectural Glass Partition & Pass-Through Tray (x = 960, rendered above both rooms!)
  const glassWall1b = G({}, actChartCU);
  R(946, 156, 28, 652, '#2796A3', 10, glassWall1b);
  R(952, 168, 16, 628, '#5CE1E6', 6, glassWall1b, { opacity: '0.45' });
  // Pass-Through Handoff Conduit (y = 532)
  R(835, 514, 250, 38, '#0A1733', 19, glassWall1b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  const slidingMemo1b = G({ transform: 'translate(875, 533)', opacity: '0' }, glassWall1b);
  R(-46, -14, 92, 28, '#6E1433', 8, slidingMemo1b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  TX(0, 5, 'MEMO ?', 11.5, '#FFD166', slidingMemo1b, { weight: 700 });

  // 4 Unanswered Questions Floating Above Receiving Function Desk (11.00..13.80s)
  const missingBoxG = G({ transform: 'translate(1415, 368)' }, rightRoom1b);
  R(-345, -104, 690, 208, '#0D1B3A', 18, missingBoxG);
  const bpGridPath1b = PA(
    'M -320 -82 L 320 -82 L 320 42 L -320 42 Z M 0 -82 L 0 42 M -320 -20 L 320 -20',
    'none',
    missingBoxG,
    { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '3.2', 'stroke-linecap': 'round', 'stroke-dasharray': '0 1800' }
  );
  const missingDetailsG = G({ opacity: '0' }, missingBoxG);
  TX(-160, -44, '1. Dukungan Apa? → Belum Jelas ?', 13.8, '#FF9EBB', missingDetailsG, { weight: 700 });
  TX(160,  -44, '2. Tujuan Apa? → Masih Kabur ?',   13.8, '#FF9EBB', missingDetailsG, { weight: 700 });
  TX(-160, 18,  '3. Kapan Perlu? → Tanpa Tenggat ?', 13.8, '#FFD166', missingDetailsG, { weight: 700 });
  TX(160,  18,  '4. Ukurannya? → 0% Indikator ?',    13.8, '#FFD166', missingDetailsG, { weight: 700 });

  const missingBannerG = G({ opacity: '0' }, missingBoxG);
  R(-285, 54, 570, 40, '#6E1433', 20, missingBannerG);
  TX(0, 79, 'KEBUTUHAN MASIH KABUR • TINDAK LANJUT TERTUNDA ✕', 14, '#FFD166', missingBannerG, { weight: 700 });

  // Seated Receiving Specialist (`raka`) Looking Confused at His Desk in Right Room
  const underRightDesk1b = G({}, rightRoom1b);
  const receiver1b = mkDirActor(underRightDesk1b, 1595, 764, 0.68, 'raka', -1, { seated: true, architect: true });
  drawFullFrontDesk(rightRoom1b, 1575, 808, 250, 112, KK.WOOD_WARM, '#162850');

  const pill3CU = G({ transform: 'translate(1245, 738)', opacity: '0', 'data-self-tf': '1' }, rightRoom1b);
  R(-205, -26, 410, 52, '#178F68', 18, pill3CU);
  TX(0, 6, 'Wajib Diubah Jadi Rumusan Spesifik ✓', 14, '#FFD166', pill3CU, { weight: 700 });

  // =========================================================================
  // ACT 1C (15.90..24.267s): CHARACTER SCENE -> CAMERA ZOOM TO 4 LANGKAH -> MOTION MORPH INTO PERNYATAAN KEBUTUHAN SPESIFIK!
  // =========================================================================
  const actRoadmap1c = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Empat Langkah Mengubah Keluhan Menjadi Kebutuhan Spesifik',
    titleSize: 27,
    highlights: ['Empat', 'Langkah', 'Kebutuhan', 'Spesifik'],
    tIn: 17.20,
    tOut: 21.80
  }, S);

  const morphCenter1c = G({ transform: 'translate(960, 474)' }, actRoadmap1c);
  const morphOuterFrame = R(-475, -258, 950, 516, '#0D2145', 24, morphCenter1c);
  const morphInnerFrame = R(-457, -240, 914, 480, '#132E5C', 18, morphCenter1c);

  const threadPath1c = PA('M -85 -106 L 85 -106 M 215 -24 L 215 32 M 85 114 L -85 114', 'none', morphCenter1c, {
    'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '4.0', 'stroke-linecap': 'round', 'stroke-dasharray': '0 450'
  });

  const onePageHdrG = G({ transform: 'translate(0, -194)', opacity: '0', 'data-self-tf': '1' }, morphCenter1c);
  R(-305, -23, 610, 46, '#15254E', 14, onePageHdrG);
  const morphEmblemWrap = G({ transform: 'translate(-270, 0) scale(0.24)' }, onePageHdrG);
  const morphShapeEl = PA(kkPtsToPath(KK_MORPH_SHAPES.compass), '#5CE1E6', morphEmblemWrap);
  TX(12, 6, 'PERNYATAAN KEBUTUHAN SPESIFIK • SIAP DITINJAU ATASAN', 14.5, '#FFD166', onePageHdrG, { weight: 700 });

  const pinSteps = [
    { x: -215, y: -106, tx: -170, ty: -64, n: '01', t0: 17.80, col: '#5CE1E6', ic: 'customer_happy', lbl: '1. Gali Percakapan',    mN: '1', mCol: '#1B6CA8', mIcCol: '#5CE1E6', mIc: 'customer_happy', mLbl: 'Gali Lewat Percakapan' },
    { x:  215, y: -106, tx:  170, ty: -64, n: '02', t0: 18.11, col: '#2ED598', ic: 'radar_eye',      lbl: '2. Pilah Gejala & Isu', mN: '2', mCol: '#147A63', mIcCol: '#2ED598', mIc: 'radar_eye',      mLbl: 'Pilah Gejala & Akar Isu' },
    { x: -215, y:  114, tx: -170, ty:  44, n: '03', t0: 18.60, col: '#FFD166', ic: 'workflow_3step', lbl: '3. Tulis Kerangka Baku', mN: '3', mCol: '#8C5A1B', mIcCol: '#FFD166', mIc: 'workflow_3step', mLbl: 'Tulis Kerangka Baku 80%' },
    { x:  215, y:  114, tx:  170, ty:  44, n: '04', t0: 19.11, col: '#5CE1E6', ic: 'scope_shield',   lbl: '4. Periksa & Tinjauan', mN: '4', mCol: '#147A63', mIcCol: '#2ED598', mIc: 'scope_shield',   mLbl: 'Checklist & Tinjau Atasan' }
  ].map((ps) => {
    const pg = G({ transform: `translate(${ps.x}, ${ps.y})`, opacity: '0.36', 'data-self-tf': '1' }, morphCenter1c);
    const cardRect = R(-145, -82, 290, 164, '#0B1B3B', 18, pg);
    const leftStripe = R(-158, -36, 10, 72, ps.mCol, 5, pg, { opacity: '0' });
    const pinDot = CI(0, -82, 7, '#FF6B8B', pg);
    const badgeG = G({ transform: 'translate(-102, -54)' }, pg);
    R(-21, -12, 42, 24, ps.col, 8, badgeG);
    TX(0, 5, ps.n, 13, '#0B1B3B', badgeG, { weight: 700 });
    const icOldG = G({ transform: 'translate(0, -14)' }, pg);
    CI(0, 0, 27, '#14305E', icOldG);
    drawClearIcon(icOldG, ps.ic, 0, 0, 0.76, ps.col);
    const icNewG = G({ transform: 'translate(-128, 0) scale(0.50)', opacity: '0' }, pg);
    CI(0, 0, 27, '#14305E', icNewG);
    drawClearIcon(icNewG, ps.mIc, 0, 0, 0.76, ps.mIcCol);
    const lblWrapG = G({ transform: 'translate(0, 48)' }, pg);
    const lblEl = TX(0, 0, ps.lbl, 15.5, '#FFFFFF', lblWrapG, { weight: 700 });
    return { ps, pg, cardRect, leftStripe, pinDot, badgeG, icOldG, icNewG, lblWrapG, lblEl };
  });

  const onePageSeal = G({ transform: 'translate(0, 174)', opacity: '0', 'data-self-tf': '1' }, morphCenter1c);
  R(-235, -24, 470, 48, '#178F68', 24, onePageSeal);
  TX(0, 7, 'Rumusan Spesifik • Siap Ditinjau Atasan ✓', 15.5, '#FFD166', onePageSeal, { weight: 700 });

  const nadia1c = mkDirActor(actRoadmap1c, 168,  808, 0.80, 'nadia', 1,  { architect: true });
  const raka1c  = mkDirActor(actRoadmap1c, 1752, 808, 0.80, 'raka',  -1, { architect: true });
  addCalmThreeLayerDepth(actRoadmap1c, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo1b = easeInOutCubic(clamp01((lt - 7.12) / 0.52));
    const uTo1c = easeInOutCubic(clamp01((lt - 15.90) / 0.52));
    const op1a = smoothUnderOp(Math.max(uTo1b, uTo1c));
    const op1b = clamp01(uTo1b * smoothUnderOp(uTo1c));
    const op1c = uTo1c;

    showAct(actStudio1a, op1a);
    showAct(actChartCU, op1b);
    showAct(actRoadmap1c, op1c);

    if (op1a > 0.004) {
      // Subject-Led Camera Follow -> Contextual Highlight Track-In toward Service Desk & 142-Ticket Monitor
      applyActCam(actStudio1a, [
        [0.0,  760, 522, 1.11],
        [2.2,  825, 514, 1.07],
        [3.6,  960, 504, 1.02],
        [5.8,  1005, 496, 1.08],
        [7.1,  1015, 494, 1.09]
      ], lt);

      ticketRows1a.forEach(({ tr, rg }) => popCardUniform(rg, -104, tr.y, lt, tr.t0, 0.36, 0.0));
      const curCnt = Math.min(142, 138 + Math.floor(clamp01(lt / 2.2) * 4));
      ticketCountTx1a.textContent = String(curCnt);
      popCardUniform(quoteBanner1a, 615, 310, lt, 3.65, 0.40, 0.0);

      // Ringing desk phone vibration & sound wave pulse
      const ringPulse = 0.5 + 0.5 * Math.sin(lt * 14.0);
      phoneRingWave1a.setAttribute('opacity', (0.35 + 0.60 * ringPulse).toFixed(2));
      phoneDeskG.setAttribute('transform', `translate(${(-12 + Math.sin(lt * 28.0) * 1.6).toFixed(2)}, -166)`);

      const stepBackN = easeInOutCubic(clamp01((lt - 1.85) / 1.25));
      const walkN1a = Math.sin(stepBackN * Math.PI) * 0.58;
      nadia1a.baseX = lerp(435, 345, stepBackN);
      nadia1a.place.setAttribute('transform', `translate(${nadia1a.baseX.toFixed(2)}, 848) scale(0.88)`);
      if (nadia1a.floorShadow) {
        nadia1a.floorShadow.setAttribute('cx', nadia1a.baseX.toFixed(2));
        nadia1a.floorShadow.setAttribute('cy', '849');
      }

      const swTech1a = clamp01((lt - 0.4) / 0.5) * 0.76;
      actDirChar(tech1a, t, S, [
        { t: S + 0.0, dur: 0,    pose: 'confused' },
        { t: S + 1.8, dur: 0.95, pose: 'pointL' },
        { t: S + 3.6, dur: 0.95, pose: 'shrugQuestion' },
        { t: S + 5.3, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 0.0, expr: 'stressed' },
        { t: S + 3.5, dur: 0.65, expr: 'complain' }
      ], {
        isSpeaking: lt >= 3.62 && lt <= 6.65,
        sweat: swTech1a,
        posture: 'slump'
      });

      actDirChar(nadia1a, t, S, [
        { t: S + 0.0, dur: 0,    pose: 'pointR' },
        { t: S + 2.6, dur: 0.95, pose: 'ponderChin' },
        { t: S + 5.2, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 0.0, expr: 'curious' },
        { t: S + 2.6, dur: 0.70, expr: 'focused' }
      ], {
        walkEnv: walkN1a,
        posture: 'nod'
      });
    }

    if (op1b > 0.004) {
      applyActCam(actChartCU, [
        [7.12,  945, 512, 0.99],
        [10.80, 960, 508, 1.00],
        [15.85, 975, 504, 1.02]
      ], lt);

      popCardUniform(vagueCard1b, 505, 368, lt, 7.61, 0.42, 0.0);
      popCardUniform(pill1CU, 655, 738, lt, 8.18, 0.38, 0.0);

      // Memo folder slides across the glass partition pass-through window (7.80..9.60s)
      const uMemoSlide = easeInOutCubic(clamp01((lt - 7.80) / 1.40));
      slidingMemo1b.setAttribute('opacity', clamp01((lt - 7.70) / 0.30).toFixed(3));
      slidingMemo1b.setAttribute('transform', `translate(${lerp(875, 1045, uMemoSlide).toFixed(1)}, 533)`);

      const uDrawGrid = easeInOutCubic(clamp01((lt - 11.02) / 1.05));
      bpGridPath1b.setAttribute('stroke-dasharray', (uDrawGrid * 1700).toFixed(2) + ' 1800');
      missingDetailsG.setAttribute('opacity', easeOutCubic(clamp01((lt - 11.49) / 0.40)).toFixed(3));
      missingBannerG.setAttribute('opacity', easeOutCubic(clamp01((lt - 13.57) / 0.38)).toFixed(3));
      popCardUniform(pill3CU, 1245, 738, lt, 14.57, 0.38, 0.0);

      actDirChar(sender1b, t, S, [
        { t: S + 7.2, dur: 0,    pose: 'presentRight' },
        { t: S + 8.5, dur: 0.95, pose: 'pointR' }
      ], 'complain', { posture: 'leanIn' });

      actDirChar(receiver1b, t, S, [
        { t: S + 7.2,  dur: 0,    pose: 'ponderChin' },
        { t: S + 11.0, dur: 0.95, pose: 'confused' },
        { t: S + 13.2, dur: 0.95, pose: 'shrugQuestion' }
      ], [
        { t: S + 7.2,  expr: 'curious' },
        { t: S + 11.0, dur: 0.65, expr: 'confused' }
      ], { manpu: lt >= 11.0 ? '?' : null, posture: 'slump' });
    }

    if (op1c > 0.004) {
      const camKfs1c = [
        [15.90, 960, 514, 1.00],
        [17.30, 960, 510, 1.02],
        [18.50, 960, 474, 1.28],
        [23.35, 960, 474, 1.28],
        [24.26, 960, 430, 1.16]
      ];
      applyActCam(actRoadmap1c, camKfs1c, lt);
      const curCam1c = evalActCam(camKfs1c, lt);
      const tiltFade1c = 1.0 - easeInOutCubic(clamp01((lt - 23.55) / 0.55));
      morphCenter1c.setAttribute('opacity', tiltFade1c.toFixed(3));

      const zoomOutShift1c = clamp01((curCam1c.z - 1.05) / 0.22) * 250;
      const charEdgeOp1c = clamp01(1.0 - (curCam1c.z - 1.07) / 0.13);

      const morphU = easeInOutCubic(clamp01((lt - 20.32) / 0.92));

      const threadInU = easeInOutCubic(clamp01((lt - 17.60) / 1.80));
      const threadOutU = clamp01(1.0 - morphU * 2.8);
      threadPath1c.setAttribute('stroke-dasharray', (420 * threadInU * threadOutU).toFixed(2) + ' 460');
      threadPath1c.setAttribute('opacity', (threadInU > 0.01 && threadOutU > 0.01) ? threadOutU.toFixed(3) : '0');

      pinSteps.forEach(({ ps, pg, cardRect, leftStripe, pinDot, badgeG, icOldG, icNewG, lblWrapG, lblEl }) => {
        if (morphU <= 0.001) {
          popCardUniform(pg, ps.x, ps.y, lt, ps.t0, 0.38, 0.36);
          cardRect.setAttribute('x', '-145');
          cardRect.setAttribute('y', '-82');
          cardRect.setAttribute('width', '290');
          cardRect.setAttribute('height', '164');
          cardRect.setAttribute('rx', '18');
          cardRect.setAttribute('fill', '#0B1B3B');
          leftStripe.setAttribute('opacity', '0');
          pinDot.setAttribute('opacity', '1');
          badgeG.setAttribute('opacity', '1');
          badgeG.setAttribute('transform', 'translate(-102, -54)');
          icOldG.setAttribute('opacity', '1');
          icOldG.setAttribute('transform', 'translate(0, -14) scale(1)');
          icNewG.setAttribute('opacity', '0');
          lblWrapG.setAttribute('opacity', '1');
          lblWrapG.setAttribute('transform', 'translate(0, 48)');
          lblEl.setAttribute('fill', '#FFFFFF');
          lblEl.textContent = ps.lbl;
        } else {
          const oldContentOp = 1.0 - easeInOutCubic(clamp01(morphU / 0.16));
          const uH = easeInOutCubic(clamp01((morphU - 0.14) / 0.17));
          const uMoveY = easeInOutCubic(clamp01((morphU - 0.14) / 0.17));
          const uMoveX = easeInOutCubic(clamp01((morphU - 0.24) / 0.20));
          const newContentOp = easeOutCubic(clamp01((morphU - 0.38) / 0.48));

          const mx = lerp(ps.x, ps.tx, uMoveX);
          const my = lerp(ps.y, ps.ty, uMoveY);

          pg.setAttribute('opacity', '1');
          pg.setAttribute('transform', `translate(${mx.toFixed(2)}, ${my.toFixed(2)})`);

          const cw = lerp(290, 324, uMoveX);
          const ch = lerp(164, 78, uH);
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
          icOldG.setAttribute('opacity', oldContentOp.toFixed(3));
          icNewG.setAttribute('opacity', newContentOp.toFixed(3));

          if (morphU < 0.30) {
            lblWrapG.setAttribute('opacity', oldContentOp.toFixed(3));
            lblWrapG.setAttribute('transform', `translate(0, ${lerp(48, 16, uH).toFixed(2)})`);
            lblEl.setAttribute('fill', '#FFFFFF');
            lblEl.setAttribute('font-size', '15.5');
            lblEl.textContent = ps.lbl;
          } else {
            lblWrapG.setAttribute('opacity', newContentOp.toFixed(3));
            lblWrapG.setAttribute('transform', 'translate(22, 6)');
            lblEl.setAttribute('fill', '#15254E');
            lblEl.setAttribute('font-size', '14.2');
            lblEl.textContent = `${ps.mN}. ${ps.mLbl} ✓`;
          }
        }
      });

      const frameU = easeInOutCubic(clamp01(morphU / 0.65));
      const curW = lerp(950, 748, frameU);
      const curH = lerp(516, 496, frameU);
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

      const hdrOp = easeOutCubic(clamp01((morphU - 0.18) / 0.65));
      onePageHdrG.setAttribute('opacity', hdrOp.toFixed(3));
      onePageHdrG.setAttribute('transform', `translate(0, ${lerp(-208, -190, hdrOp).toFixed(2)}) scale(${lerp(0.92, 1.0, hdrOp).toFixed(3)})`);
      const ptsA = KK_MORPH_SHAPES.compass;
      const ptsB = KK_MORPH_SHAPES.doc;
      const mixPts = ptsA.map((p, i) => [lerp(p[0], ptsB[i][0], morphU), lerp(p[1], ptsB[i][1], morphU)]);
      morphShapeEl.setAttribute('d', kkPtsToPath(mixPts));
      morphShapeEl.setAttribute('fill', kkLerpColor('#5CE1E6', '#FFD166', morphU));

      popCardUniform(onePageSeal, 0, 174, lt, 22.11, 0.38, 0.0);

      const stepIn1c = easeInOutCubic(clamp01((lt - 15.95) / 0.88));
      const walkEnv1c = Math.sin(stepIn1c * Math.PI) * 0.55;
      nadia1c.baseX = lerp(148, 192, stepIn1c) - zoomOutShift1c;
      nadia1c.place.setAttribute('transform', `translate(${nadia1c.baseX.toFixed(2)}, 808) scale(0.80)`);
      nadia1c.place.setAttribute('opacity', charEdgeOp1c.toFixed(3));
      nadia1c.place.style.display = charEdgeOp1c <= 0.01 ? 'none' : 'block';
      if (nadia1c.floorShadow) nadia1c.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp1c).toFixed(3));

      raka1c.baseX = lerp(1772, 1728, stepIn1c) + zoomOutShift1c;
      raka1c.place.setAttribute('transform', `translate(${raka1c.baseX.toFixed(2)}, 808) scale(-0.78, 0.78)`);
      raka1c.place.setAttribute('opacity', charEdgeOp1c.toFixed(3));
      raka1c.place.style.display = charEdgeOp1c <= 0.01 ? 'none' : 'block';
      if (raka1c.floorShadow) raka1c.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp1c).toFixed(3));

      if (charEdgeOp1c > 0.01) {
        actDirChar(nadia1c, t, S, [
          { t: S + 15.9, dur: 0,    pose: 'presentRight' },
          { t: S + 17.3, dur: 0.95, pose: 'pointR' }
        ], [
          { t: S + 15.9, expr: 'focused' },
          { t: S + 17.5, dur: 0.75, expr: 'proud' }
        ], { isSpeaking: lt >= 16.40 && lt <= 23.50, walkEnv: walkEnv1c, posture: 'leanIn' });

        actDirChar(raka1c, t, S, [
          { t: S + 15.9, dur: 0,    pose: 'presentLeft' },
          { t: S + 17.5, dur: 0.95, pose: 'pointL' }
        ], [
          { t: S + 15.9, expr: 'curious' },
          { t: S + 17.6, dur: 0.75, expr: 'warmSmile' }
        ], { walkEnv: walkEnv1c, posture: 'nod' });
      }
    }
  });
})();

/* ============================================================================
   SLOT 1 · B02 (21.967s) — ANALOGI TUKANG SERVIS AC (2a)
   & MEJA ARSITEK 90° LIMA PERTANYAAN KUNCI (2b)!
============================================================================ */
(function buildB02() {
  const S = 1 * SLOT_STRIDE;
  const st = createStage('b02_analogi_ac_lima_pertanyaan', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 0, 0, 'Mengapa Harus Spesifik • 5 Pertanyaan Kunci', S, 0.75, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 2A (0.00..12.04s): SITUATIONAL SCENE — RUANG KERJA PANAS DENGAN AC SPLIT BERMASALAH (31°C !),
  // STAF KEPANASAN DI MEJA, & TEKNISI SERVIS AC DENGAN TANGGA LIPAT + ALAT UKUR!
  // =========================================================================
  const act2a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Analogi Tukang Servis AC: Butuh Rincian yang Spesifik',
    titleSize: 27,
    highlights: ['Tukang', 'Servis', 'AC:', 'Rincian', 'Spesifik'],
    tIn: 1.45,
    tOut: 8.60
  }, S);

  // Wall-Mounted Split AC Unit on Upper Center Wall (x = 960, y = 236)
  const acStageG = G({ transform: 'translate(960, 236)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-330, -76, 660, 136, '#0D2145', 22, acStageG, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.4' });
  // White Split AC Indoor Unit Chassis
  R(-235, -52, 470, 88, '#F4F9FD', 16, acStageG);
  R(-216, 10, 432, 16, '#1E3C6E', 6, acStageG);
  R(-198, -32, 240, 8, '#BFD4E8', 4, acStageG);
  // Digital Temp Readout & Blinking Fault LED
  R(92, -38, 102, 34, '#091834', 8, acStageG);
  TX(132, -16, '31°C !', 15, '#FF4D6D', acStageG, { weight: 700 });
  const acFaultLed = CI(178, -21, 5.5, '#FF4D6D', acStageG);
  // Dripping condensation droplets & warm air waves
  CI(-145, 42, 4.5, '#5CE1E6', acStageG);
  CI(118,  46, 4.0, '#5CE1E6', acStageG);
  fxSteamWisps(acStageG, -90, 46, S + 0.3, S + 11.8, 'rgba(255, 165, 110, 0.76)', 0.65);
  fxSteamWisps(acStageG,  70, 46, S + 0.6, S + 11.8, 'rgba(255, 165, 110, 0.76)', 0.65);

  // 2.5D Background Layer: Overheated Office Staff Seated at Left Desk (`raka` at x = 375, y = 746, sc = 0.56, soft optical DoF 1.85px!)
  const bgStaffLayer2a = G({ filter: 'url(#lu1BgCharDof18)' }, act2a);
  const underAcDesk2a = G({}, bgStaffLayer2a);
  const staffHot2a = mkDirActor(underAcDesk2a, 375, 746, 0.56, 'raka', 1, { seated: true, glasses: true });
  drawFullFrontDesk(bgStaffLayer2a, 382, 778, 194, 92, KK.WOOD_WARM, '#152A54');

  const acComplaintBubble2a = G({ transform: 'translate(415, 362)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-195, -34, 390, 68, '#FFFFFF', 20, acComplaintBubble2a);
  PA('M -42 32 L -28 66 L -8 32 Z', '#FFFFFF', acComplaintBubble2a);
  TX(0, -5, '"AC rusak, tolong segera diperbaiki!"', 14.5, '#6E1433', acComplaintBubble2a, { weight: 700 });
  TX(0, 17, 'Keluhan Umum • Belum Ada Rincian ✕', 12, '#15254E', acComplaintBubble2a, { weight: 600 });

  // Right Side Midground: Aluminum A-Frame Step-Ladder & Red Technician Toolbag on Floor (x = 1585, y = 790)
  const ladderToolG2a = G({ transform: 'translate(1585, 790) scale(0.92)' }, act2a);
  EL(0, 6, 86, 12, 'rgba(5, 10, 24, 0.42)', ladderToolG2a);
  PA('M -52 0 L -14 -215 L -2 -215 L -38 0 Z', '#8CA6C4', ladderToolG2a);
  PA('M 40 0 L 2 -215 L -10 -215 L 26 0 Z', '#6B8299', ladderToolG2a);
  [-48, -96, -144, -188].forEach((ry) => R(-40, ry, 66, 8, '#DCE8F5', 3, ladderToolG2a));
  R(-22, -222, 32, 12, '#FF9F1C', 4, ladderToolG2a);
  // Red Technician Toolbag at Base of Ladder
  R(14, -46, 64, 46, '#8C1D2E', 8, ladderToolG2a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  PA('M 30 -46 C 30 -60 62 -60 62 -46', 'none', ladderToolG2a, { stroke: '#FFD166', 'stroke-width': '3' });
  R(38, -28, 16, 10, '#FFD166', 2, ladderToolG2a);

  // 3 Diagnostic Questions Asked by the AC Technician (Exact VO Word Lock: 4.93s, 6.51s, 7.55s!)
  const acQuestions = [
    { cx: 640,  t0: 4.93, col: '#5CE1E6', bg: '#102D54', ic: 'stopwatch',      num: 'PERTANYAAN #1', lbl: '1. Sejak Kapan?',        sub: 'Kronologi awal bermasalah' },
    { cx: 995,  t0: 6.51, col: '#FFD166', bg: '#3B2B14', ic: 'radar_eye',      num: 'PERTANYAAN #2', lbl: '2. Bunyinya Seperti Apa?', sub: 'Gejala fisik spesifik unit' },
    { cx: 1350, t0: 7.55, col: '#2ED598', bg: '#113D3C', ic: 'globe_digital',  num: 'PERTANYAAN #3', lbl: '3. Di Ruangan Mana?',    sub: 'Lokasi & unit terdampak' }
  ].map((aq) => {
    const qg = G({ transform: `translate(${aq.cx}, 538)`, opacity: '0', 'data-self-tf': '1' }, act2a);
    R(-162, -92, 324, 184, aq.bg, 18, qg, { 'data-keep-facial-detail': '1', stroke: aq.col, 'stroke-width': '2.2' });
    R(-162, -92, 324, 10, aq.col, 5, qg);
    R(-98, -72, 196, 26, 'rgba(8, 18, 42, 0.65)', 13, qg);
    TX(0, -54, aq.num, 11.5, aq.col, qg, { weight: 700 });
    CI(0, -12, 25, '#0A1936', qg);
    drawClearIcon(qg, aq.ic, 0, -12, 0.72, aq.col);
    TX(0, 40, aq.lbl, 15.2, '#FFFFFF', qg, { weight: 700 });
    TX(0, 66, aq.sub, 12.5, '#DCEEFF', qg, { weight: 500 });
    return { aq, qg };
  });

  const clarityBanner2a = G({ transform: 'translate(960, 694)', opacity: '0', 'data-self-tf': '1' }, act2a);
  R(-305, -24, 610, 48, '#178F68', 24, clarityBanner2a);
  TX(0, 7, 'FUNGSI LAIN PUN MEMBUTUHKAN KEJELASAN SERUPA ✓', 15.5, '#FFD166', clarityBanner2a, { weight: 700 });

  const tech2a  = mkDirActor(act2a, 1752, 796, 0.76, 'teknisi', -1);
  // 2.5D Foreground Protagonist: Nadia in Foreground Left (y = 862, sc = 0.86, 100% sharp, zero hand overlap with background staff!)
  const nadia2a = mkDirActor(act2a, 136,  862, 0.86, 'nadia',   1,  { architect: true });
  // Attach AC Diagnostic Pressure Gauge in Technician's Left Hand (Rule 6 Z-Order!)
  if (tech2a && tech2a.Lhand && tech2a.Lhand.el) {
    const gaugeProp = G({ transform: 'translate(-4, 16) rotate(12)', 'data-is-char': '1' }, tech2a.Lhand.el);
    R(-18, -24, 36, 46, '#15254E', 8, gaugeProp);
    CI(0, -4, 12, '#FAF3E3', gaugeProp);
    LN('M 0 -4 L 7 -11', '#FF4D6D', 2.5, gaugeProp);
    CI(-10, -2, 5.5, '#FDFEFE', gaugeProp);
  }

  // =========================================================================
  // ACT 2B (12.04..21.967s): 90° TOP-DOWN BLUEPRINT WORKSHEET WITH 5 QUESTIONS
  // =========================================================================
  const act2b = G({ opacity: '0' }, st.hero);
  R(-280, -200, 2480, 1480, '#6E4626', 0, act2b);
  for (let i = 0; i < 8; i++) R(-280, i * 145, 2480, 4, 'rgba(36, 18, 6, 0.24)', 0, act2b);
  PA('M 310 -100 L 1460 -100 L 1820 1120 L 670 1120 Z', 'rgba(255, 232, 175, 0.14)', act2b);

  const sheet2b = G({ transform: 'translate(960, 438)', opacity: '0', 'data-self-tf': '1' }, act2b);
  R(-652, -286, 1304, 562, 'rgba(18, 9, 3, 0.30)', 24, sheet2b, { transform: 'translate(8, 12)' });
  R(-644, -280, 1288, 550, '#FFFDF7', 22, sheet2b);
  R(-614, -254, 1228, 52, '#15254E', 14, sheet2b);
  TX(0, -220, 'RUMUSAN SPESIFIK: CUKUP MENJAWAB LIMA PERTANYAAN KUNCI', 18.5, '#FFFFFF', sheet2b, { weight: 700 });

  const fiveQuestions2b = [
    { x: -492, t0: 16.71, col: '#22A6B3', ic: 'customer_happy', n: '01', lbl: '1. Siapa',      sub: 'Fungsi yang butuh' },
    { x: -246, t0: 17.23, col: '#178F68', ic: 'workflow_3step', n: '02', lbl: '2. Apa',        sub: 'Dukungan diperlukan' },
    { x: 0,    t0: 17.64, col: '#D98A26', ic: 'target_flag',    n: '03', lbl: '3. Untuk Apa',  sub: 'Tujuan perbaikan' },
    { x: 246,  t0: 18.45, col: '#1B6CA8', ic: 'stopwatch',      n: '04', lbl: '4. Kapan',      sub: 'Batas waktu target' },
    { x: 492,  t0: 19.23, col: '#178F68', ic: 'doc_evidence',   n: '05', lbl: '5. Ukurannya',  sub: 'Cara mengukur hasil' }
  ].map((b) => {
    const bg = G({ transform: `translate(${b.x}, 24)`, opacity: '0.20', 'data-self-tf': '1' }, sheet2b);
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

  const pillShort2b = G({ transform: 'translate(-235, 214)', opacity: '0', 'data-self-tf': '1' }, sheet2b);
  R(-205, -24, 410, 48, '#15254E', 24, pillShort2b);
  TX(0, 6, 'Ringkas • Tidak Harus Panjang ✓', 15, '#5CE1E6', pillShort2b, { weight: 700 });

  const pillComplete2b = G({ transform: 'translate(235, 214)', opacity: '0', 'data-self-tf': '1' }, sheet2b);
  R(-205, -24, 410, 48, '#178F68', 24, pillComplete2b);
  TX(0, 6, 'Lima Pertanyaan Terjawab Jelas ✓', 15, '#FFD166', pillComplete2b, { weight: 700 });

  const tdNadia2b = drawTopDownActor(act2b, 960, 848, 1.00, 'nadia', 0);
  const tdRaka2b  = drawTopDownActor(act2b, 1735, 595, 0.86, 'raka', -90);
  const tea2b = G({ transform: 'translate(1725, 285)' }, act2b);
  CI(0, 0, 56, '#FAF5EC', tea2b);
  CI(0, 0, 36, '#C87628', tea2b);
  fxSteamWisps(tea2b, 0, -10, S + 12, S + 22, 'rgba(255,250,235,0.70)', 0.68);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo2b = easeInOutCubic(clamp01((lt - 11.98) / 0.52));
    const opA = smoothUnderOp(uTo2b);
    const opB = uTo2b;
    showAct(act2a, opA);
    showAct(act2b, opB);

    if (opA > 0.004) {
      // Calm Centered Camera Framing keeping Foreground Nadia & Right AC Technician 100% inside frame
      const camKfs2a = [
        [0.0,  960, 524, 0.99],
        [4.7,  960, 518, 1.00],
        [8.2,  960, 512, 1.02],
        [11.9, 960, 512, 1.03]
      ];
      applyActCam(act2a, camKfs2a, lt);

      popCardUniform(acStageG, 960, 236, lt, 0.45, 0.42, 0.0);
      popCardUniform(acComplaintBubble2a, 415, 362, lt, 1.48, 0.38, 0.0);
      if (lt >= 4.65) {
        const fadeBubble = 1.0 - easeInOutCubic(clamp01((lt - 4.65) / 0.35));
        acComplaintBubble2a.setAttribute('opacity', fadeBubble.toFixed(3));
      }
      acFaultLed.setAttribute('opacity', (0.45 + 0.55 * Math.sin(lt * 8.0)).toFixed(2));
      acQuestions.forEach(({ aq, qg }) => popCardUniform(qg, aq.cx, 538, lt, aq.t0, 0.40, 0.0));
      popCardUniform(clarityBanner2a, 960, 694, lt, 9.49, 0.42, 0.0);

      const stepN2a = easeInOutCubic(clamp01((lt - 0.85) / 0.85));
      nadia2a.baseX = lerp(142, 164, stepN2a);
      nadia2a.place.setAttribute('transform', `translate(${nadia2a.baseX.toFixed(2)}, 858) scale(0.84)`);
      if (nadia2a.floorShadow) {
        nadia2a.floorShadow.setAttribute('cx', nadia2a.baseX.toFixed(2));
        nadia2a.floorShadow.setAttribute('cy', '859');
      }

      const stepT2a = easeInOutCubic(clamp01((lt - 3.47) / 0.90));
      tech2a.baseX = lerp(1775, 1752, stepT2a);
      tech2a.place.setAttribute('transform', `translate(${tech2a.baseX.toFixed(2)}, 796) scale(-0.76, 0.76)`);
      if (tech2a.floorShadow) {
        tech2a.floorShadow.setAttribute('cx', tech2a.baseX.toFixed(2));
        tech2a.floorShadow.setAttribute('cy', '797');
      }

      actDirChar(staffHot2a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'confused' },
        { t: S + 1.6, dur: 0.90, pose: 'pointR' },
        { t: S + 4.8, dur: 0.95, pose: 'presentRight' }
      ], 'stressed', { sweat: 0.72, posture: 'slump' });

      actDirChar(nadia2a, t, S, [
        { t: S + 0.5, dur: 0,    pose: 'presentRight' },
        { t: S + 4.8, dur: 0.95, pose: 'pointR' },
        { t: S + 9.4, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 0.5, expr: 'curious' },
        { t: S + 4.8, dur: 0.70, expr: 'focused' },
        { t: S + 9.5, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 1.40 && lt <= 11.50, walkEnv: Math.sin(stepN2a * Math.PI) * 0.5, posture: 'leanIn' });

      actDirChar(tech2a, t, S, [
        { t: S + 0.5, dur: 0,    pose: 'ponderChin' },
        { t: S + 3.5, dur: 0.95, pose: 'pointL' },
        { t: S + 7.5, dur: 0.95, pose: 'presentLeft' }
      ], [
        { t: S + 0.5, expr: 'focused' },
        { t: S + 9.4, dur: 0.70, expr: 'warmSmile' }
      ], { walkEnv: Math.sin(stepT2a * Math.PI) * 0.55, posture: 'nod' });
    }

    if (opB > 0.004) {
      applyActCam(act2b, [
        [12.00, 960, 488, 0.97],
        [13.20, 960, 468, 1.00],
        [21.90, 960, 464, 1.05]
      ], lt);

      popCardUniform(sheet2b, 960, 438, lt, 12.18, 0.48, 0.0);
      if (lt >= 21.35) {
        const endFade2b = 1.0 - easeInOutCubic(clamp01((lt - 21.35) / 0.50));
        sheet2b.setAttribute('opacity', endFade2b.toFixed(3));
      }
      popCardUniform(pillShort2b, -235, 214, lt, 13.32, 0.40, 0.0);
      let activeIdx = 0;
      fiveQuestions2b.forEach(({ b, bg }, idx) => {
        if (lt >= b.t0) activeIdx = idx;
        popCardUniform(bg, b.x, 24, lt, b.t0, 0.38, 0.20);
      });
      popCardUniform(pillComplete2b, 235, 214, lt, 19.94, 0.40, 0.0);

      const aimDeg = (activeIdx - 2) * 8.0;
      tdNadia2b.setPose(960 + (activeIdx - 2) * 32, 848, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.25);
      tdRaka2b.setPose(1735, 595 - activeIdx * 16, -90 + Math.sin(lt * 1.6) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
    }
  });
})();

/* ============================================================================
   SLOT 2 · B03 (20.500s) — LANGKAH 1: GALI LEWAT PERCAKAPAN TATAP MUKA DI MEJA DISKUSI (3a)
   + POTONGAN 2 PERSPEKTIF: PANDANGAN DARI ATAS vs MEJA ANGGOTA TIM SEHARI-HARI (3b)!
============================================================================ */
(function buildB03() {
  const S = 2 * SLOT_STRIDE;
  const st = createStage('b03_langkah1_gali_percakapan_tim', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 1, 0, 'Langkah 1 • Gali Lewat Percakapan', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 3A (0.00..14.55s): TWO-SHOT FACE-TO-FACE CONSULTATION DESK —
  // NADIA MENDENGARKAN REKAN FUNGSI, MENGAJUKAN 4 PERTANYAAN TERBUKA, & MERANGKUM KONFIRMASI!
  // =========================================================================
  const act3a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 1: Dengarkan Dulu, Tanyakan 4 Hal, & Minta Konfirmasi',
    titleSize: 27, highlights: ['Dengarkan', 'Tanyakan', '4', 'Hal,', 'Konfirmasi'],
    tIn: 1.45, tOut: 6.15
  }, S);

  // Backlit Glass Consultation Board Above Table (x = 960, y = 392, width = 940 -> x = 490..1430)
  const glassConsult3a = G({ transform: 'translate(960, 392)' }, act3a);
  R(-470, -184, 940, 356, 'url(#lu3BacklitTable)', 24, glassConsult3a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.4' });

  const listenHeader3a = G({ transform: 'translate(0, -142)', opacity: '0', 'data-self-tf': '1' }, glassConsult3a);
  R(-285, -21, 570, 42, '#15254E', 21, listenHeader3a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(0, 6, '1. DENGARKAN DULU KELUHAN REKAN SAMPAI TUNTAS ✓', 14.5, '#5CE1E6', listenHeader3a, { weight: 700 });

  const confirmSeal3a = G({ transform: 'translate(0, -142)', opacity: '0', 'data-self-tf': '1' }, glassConsult3a);
  R(-305, -22, 610, 44, '#178F68', 22, confirmSeal3a);
  TX(0, 7, 'TUTUP DENGAN MERANGKUM PEMAHAMAN & MINTA KONFIRMASI ✓', 14.5, '#FFD166', confirmSeal3a, { weight: 700 });

  // 2x2 Open Probing Questions on Glass Consultation Board (Exact VO Word Lock: 5.65s, 6.61s, 7.93s, 8.70s)
  const probingCards3a = [
    { x: -222, y: -42, t0: 5.65, col: '#5CE1E6', ic: 'radar_eye',      title: '1. Apa yang Sebenarnya Terjadi?', sub: 'Perjelas situasi nyata di fungsi' },
    { x:  222, y: -42, t0: 6.61, col: '#2ED598', ic: 'customer_happy', title: '2. Siapa Saja yang Terdampak?',   sub: 'Tim pelaksana & layanan pelanggan' },
    { x: -222, y:  78, t0: 7.93, col: '#FFD166', ic: 'stopwatch',      title: '3. Sejak Kapan Berlangsung?',     sub: 'Kronologi & pola frekuensi kendala' },
    { x:  222, y:  78, t0: 8.70, col: '#FF9F1C', ic: 'target_flag',    title: '4. Hasil Apa yang Diharapkan?',   sub: 'Kondisi ideal setelah isu teratasi' }
  ].map((pc) => {
    const cg = G({ transform: `translate(${pc.x}, ${pc.y})`, opacity: '0', 'data-self-tf': '1' }, glassConsult3a);
    R(-212, -48, 424, 96, '#0E2348', 16, cg, { 'data-keep-facial-detail': '1', stroke: pc.col, 'stroke-width': '2' });
    CI(-166, 0, 24, '#091630', cg);
    drawClearIcon(cg, pc.ic, -166, 0, 0.68, pc.col);
    TX(22, -8, pc.title, 14.5, '#FFFFFF', cg, { weight: 700 });
    TX(22, 20, pc.sub, 12.2, '#BCEEFF', cg, { weight: 500 });
    return { pc, cg };
  });

  // Physical Face-to-Face Walnut Consultation Table & Seated Characters Flanking Table Ends (x = 255 & x = 1665, 0% overlap with board!)
  const underConsultTable3a = G({}, act3a);
  const rakaConsult3a  = mkDirActor(underConsultTable3a, 255,  768, 0.68, 'raka',  1,  { seated: true, architect: true });
  const nadiaConsult3a = mkDirActor(underConsultTable3a, 1665, 768, 0.70, 'nadia', -1, { seated: true, architect: true });

  const consultDeskG3a = G({ transform: 'translate(960, 808)' }, act3a);
  EL(0, 8, 760, 18, 'rgba(5, 10, 24, 0.45)', consultDeskG3a);
  R(-740, -112, 1480, 112, '#10244A', 12, consultDeskG3a);
  R(-764, -126, 1528, 18, KK.WOOD_WARM, 8, consultDeskG3a);
  R(-710, -94, 1420, 76, '#162F5E', 8, consultDeskG3a);
  // Open Consultation Notebook & Tea Mugs on Table Surface
  R(125, -138, 112, 14, '#FAF3E3', 4, consultDeskG3a);
  R(135, -142, 48, 6, '#2796A3', 2, consultDeskG3a);
  drawMotifMug(consultDeskG3a, -365, -126, 0.56, 'warmSteam', S);
  drawMotifMug(consultDeskG3a,  385, -126, 0.56, 'warmSteam', S + 0.8);

  // Shared Understanding Badge on Consultation Desk Front (pops at 11.55s)
  const deskConfirmBadge3a = G({ transform: 'translate(960, 748)', opacity: '0', 'data-self-tf': '1' }, act3a);
  R(-235, -22, 470, 44, '#178F68', 22, deskConfirmBadge3a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, 6, 'Rangkum Pemahaman & Konfirmasi Bersama ✓', 14.5, '#FFD166', deskConfirmBadge3a, { weight: 700 });

  // =========================================================================
  // ACT 3B (14.55..20.500s): 2-PERSPECTIVE ORGANIZATIONAL CUTAWAY —
  // PANDANGAN DARI ATAS (LAPORAN UMUM) vs MEJA ANGGOTA TIM SEHARI-HARI (RINCIAN LAPANGAN)!
  // =========================================================================
  const act3b = G({ opacity: '0' }, st.hero);
  const teamStage3b = G({ opacity: '0' }, act3b);

  // Left Zone: PANDANGAN DARI ATAS (x = 95..915)
  R(95, 176, 820, 632, '#161F42', 22, teamStage3b, { 'data-keep-facial-detail': '1', stroke: '#FF9F1C', 'stroke-width': '2' });
  R(125, 198, 760, 44, '#5C3B10', 14, teamStage3b);
  TX(505, 226, '1. DARI ATAS • HANYA TERLIHAT GEJALA UMUM', 14.5, '#FFD166', teamStage3b, { weight: 700 });

  const topViewCard3b = G({ transform: 'translate(585, 372)', opacity: '0', 'data-self-tf': '1' }, teamStage3b);
  R(-255, -104, 510, 208, '#0D1836', 18, topViewCard3b, { 'data-keep-facial-detail': '1', stroke: '#FF9F1C', 'stroke-width': '2' });
  CI(-185, -22, 34, '#3D2810', topViewCard3b);
  drawClearIcon(topViewCard3b, 'stopwatch', -185, -22, 0.88, '#FFD166');
  TX(34, -48, 'LAPORAN RINGKAS DI MEJA ATASAN:', 12.5, '#FFD166', topViewCard3b, { weight: 700 });
  R(-125, -28, 356, 52, '#1B1433', 12, topViewCard3b);
  TX(53, 4, '"Waktu penyelesaian tiket lambat ↘"', 14.5, '#FFFFFF', topViewCard3b, { weight: 700 });
  R(-185, 42, 416, 38, '#4A1530', 19, topViewCard3b);
  TX(23, 66, 'Rincian Kerja Harian Tidak Terlihat dari Atas ✕', 12.8, '#FFD6E0', topViewCard3b, { weight: 700 });

  const bgBoss3bG = G({ filter: 'url(#lu1BgCharDof18)' }, teamStage3b);
  const boss3b = mkDirActor(bgBoss3bG, 215, 786, 0.62, 'boss_m', 1, { glasses: false });

  // Center Brass Divider
  R(948, 168, 24, 640, '#2796A3', 12, teamStage3b);

  // Right Zone: MEJA ANGGOTA TIM PELAKSANA SEHARI-HARI (x = 1005..1825)
  R(1005, 176, 820, 632, '#0E3339', 22, teamStage3b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  R(1035, 198, 760, 44, '#178F68', 14, teamStage3b);
  TX(1415, 226, '2. LIBATKAN ANGGOTA TIM • TAHU RINCIAN SEHARI-HARI ✓', 14.5, '#FFFFFF', teamStage3b, { weight: 700 });

  const frontlineCard3b = G({ transform: 'translate(1315, 368)', opacity: '0', 'data-self-tf': '1' }, teamStage3b);
  R(-255, -104, 510, 208, '#092229', 18, frontlineCard3b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  // Dual Mini Screen Illustration Inside Frontline Card
  R(-226, -72, 108, 74, '#0D2D48', 10, frontlineCard3b, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(-172, -42, 'LAYAR A', 11.5, '#5CE1E6', frontlineCard3b, { weight: 700 });
  TX(-172, -20, 'Tiket Masuk', 10.5, '#FFFFFF', frontlineCard3b, { weight: 500 });
  R(-104, -72, 108, 74, '#2A1638', 10, frontlineCard3b, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '1.8' });
  TX(-50, -42, 'LAYAR B', 11.5, '#FF6B8B', frontlineCard3b, { weight: 700 });
  TX(-50, -20, 'Data Jaringan', 10.5, '#FFFFFF', frontlineCard3b, { weight: 500 });
  TX(126, -48, 'TEMUAN ANGGOTA TIM:', 12.5, '#2ED598', frontlineCard3b, { weight: 700 });
  TX(126, -20, '"Harus buka & salin manual', 13.5, '#FFFFFF', frontlineCard3b, { weight: 700 });
  TX(126, 4,   'di 2 sistem terpisah!"', 13.5, '#FFD166', frontlineCard3b, { weight: 700 });
  R(-226, 42, 452, 38, '#178F68', 19, frontlineCard3b);
  TX(0, 66, 'Rincian Operasional Terungkap Lewat Diskusi Tim ✓', 13, '#FFD166', frontlineCard3b, { weight: 700 });

  // 2.5D Background Seated Frontline Operator (soft optical DoF 1.85px) & Foreground Protagonist Nadia (100% sharp at y=864)
  const bgTech3bG = G({ filter: 'url(#lu1BgCharDof18)' }, teamStage3b);
  const underFrontDesk3b = G({}, bgTech3bG);
  const tech3b = mkDirActor(underFrontDesk3b, 1345, 766, 0.56, 'cs_agent', 1, { seated: true, withHeadset: true });
  drawFullFrontDesk(bgTech3bG, 1355, 792, 224, 96, KK.WOOD_WARM, '#123840');
  const nadia3b = mkDirActor(teamStage3b, 1765, 864, 0.86, 'nadia', -1, { architect: true });
  addCalmThreeLayerDepth(act3b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo3b = easeInOutCubic(clamp01((lt - 14.55) / 0.52));
    const opA = smoothUnderOp(uTo3b);
    const opB = uTo3b;
    showAct(act3a, opA);
    showAct(act3b, opB);

    if (opA > 0.004) {
      // Contextual Highlight Track-In toward the Backlit Glass Consultation Board as the 4 open questions pop
      applyActCam(act3a, [
        [0.0,   950, 524, 1.00],
        [4.30,  960, 514, 1.02],
        [9.10,  960, 488, 1.11],
        [14.50, 960, 486, 1.12]
      ], lt);

      popCardUniform(listenHeader3a, 0, -142, lt, 4.45, 0.38, 0.0);
      if (lt >= 11.10) {
        const fadeListen = 1.0 - easeInOutCubic(clamp01((lt - 11.10) / 0.32));
        listenHeader3a.setAttribute('opacity', fadeListen.toFixed(3));
      }
      probingCards3a.forEach(({ pc, cg }) => popCardUniform(cg, pc.x, pc.y, lt, pc.t0, 0.40, 0.0));
      popCardUniform(confirmSeal3a, 0, -142, lt, 11.48, 0.42, 0.0);
      popCardUniform(deskConfirmBadge3a, 960, 748, lt, 12.97, 0.40, 0.0);

      actDirChar(rakaConsult3a, t, S, [
        { t: S + 0.0,  dur: 0,    pose: 'presentRight' },
        { t: S + 4.4,  dur: 0.95, pose: 'pointR' },
        { t: S + 11.5, dur: 0.95, pose: 'nodApproveSeated' }
      ], [
        { t: S + 0.0,  expr: 'focused' },
        { t: S + 11.5, dur: 0.70, expr: 'warmSmile' }
      ], { posture: 'nod' });

      actDirChar(nadiaConsult3a, t, S, [
        { t: S + 0.0,  dur: 0,    pose: 'ponderChin' },
        { t: S + 5.6,  dur: 0.95, pose: 'pointL' },
        { t: S + 8.7,  dur: 0.95, pose: 'presentLeft' },
        { t: S + 11.5, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 0.0,  expr: 'curious' },
        { t: S + 5.6,  dur: 0.70, expr: 'focused' },
        { t: S + 11.5, dur: 0.70, expr: 'proud' }
      ], {
        isSpeaking: lt >= 1.40 && lt <= 14.20,
        posture: 'leanIn'
      });
    }

    if (opB > 0.004) {
      applyActCam(act3b, [
        [14.55, 960, 520, 0.99],
        [15.40, 960, 514, 1.00],
        [20.50, 960, 510, 1.02]
      ], lt);
      let stgOp3b = easeOutCubic(clamp01((lt - 14.60) / 0.38));
      if (lt >= 19.85) {
        stgOp3b *= 1.0 - easeInOutCubic(clamp01((lt - 19.85) / 0.50));
      }
      teamStage3b.setAttribute('opacity', stgOp3b.toFixed(3));

      // Exact VO Order: "Libatkan@15.28 juga anggota tim, sebab mereka sering tahu rincian@17.35 yang tidak@17.91 terlihat dari atas.@18.88"
      popCardUniform(frontlineCard3b, 1315, 368, lt, 15.28, 0.42, 0.0);
      popCardUniform(topViewCard3b, 585, 372, lt, 17.91, 0.40, 0.0);

      actDirChar(boss3b, t, S, [
        { t: S + 14.8, dur: 0,    pose: 'ponderChin' },
        { t: S + 15.6, dur: 0.95, pose: 'pointR' }
      ], 'focused', { posture: 'nod' });

      actDirChar(tech3b, t, S, [
        { t: S + 14.8, dur: 0,    pose: 'pointR' },
        { t: S + 16.5, dur: 0.95, pose: 'presentRight' }
      ], [{ t: S + 14.8, expr: 'focused' }, { t: S + 17.2, dur: 0.70, expr: 'relieved' }], { posture: 'nod' });

      actDirChar(nadia3b, t, S, [
        { t: S + 14.8, dur: 0,    pose: 'presentLeft' },
        { t: S + 16.4, dur: 0.95, pose: 'pointL' },
        { t: S + 18.0, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 15.00 && lt <= 19.60, posture: 'leanIn' });
    }
  });
})();

/* ============================================================================
   SLOT 3 · B04 (11.533s) — KASUS PUSAT BANTUAN NUSANET:
   - Act 4_Ext (0.00..2.20s): Exterior Establishing Shot Gedung Kantor NusaNet ->
     Camera Track-In Through Front Glass Atrium Window!
   - Act 4a (1.85..11.533s): Interior Ruang Operasional Pusat Bantuan NusaNet with
     2 Frontline Helpdesk Workstations & 2 Wall Command Displays ("Laporan Gangguan Naik +30%",
     "Waktu Penyelesaian 1 Hari → 3 Hari").
============================================================================ */
(function buildB04() {
  const S = 3 * SLOT_STRIDE;
  const st = createStage('b04_kasus_pusat_bantuan_nusanet', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 1, 0, 'Studi Kasus • Pusat Bantuan NusaNet', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'crisis_alert', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 4_EXT (0.00..2.25s): EXTERIOR ESTABLISHING SHOT GEDUNG NUSANET -> TRACK-IN THROUGH WINDOW
  // =========================================================================
  const act4Ext = G({}, st.hero);
  R(-400, -240, 2720, 1080, 'url(#lu3SkyDayStudio)', 0, act4Ext);
  EL(960, 320, 920, 340, 'url(#kkHaloCyan)', act4Ext, { opacity: '0.45' });
  [[-120, 360, 220, 460], [130, 310, 190, 510], [1580, 290, 210, 530], [1810, 350, 230, 470]].forEach(([bx, by, bw, bh]) => {
    R(bx, by, bw, bh, '#0F254A', 8, act4Ext, { opacity: '0.68' });
    for (let wy = by + 28; wy < by + bh - 40; wy += 42) {
      R(bx + 24, wy, bw - 48, 16, '#5CE1E6', 3, act4Ext, { opacity: '0.16' });
    }
  });
  R(-400, 770, 2720, 380, '#0D1E3A', 0, act4Ext);
  R(-400, 762, 2720, 12, '#2796A3', 0, act4Ext);
  PA('M 540 774 L 1380 774 L 1540 1080 L 380 1080 Z', '#152C52', act4Ext);
  LN('M 960 784 L 960 1080', '#FFD166', 4, act4Ext, { 'stroke-dasharray': '18 14', opacity: '0.65' });

  const bldgExtG = G({ transform: 'translate(960, 768)' }, act4Ext);
  R(-620, -520, 1240, 520, '#10274D', 16, bldgExtG);
  R(-604, -504, 1208, 488, '#163566', 12, bldgExtG);
  R(-390, -650, 780, 650, '#0C1F40', 18, bldgExtG);
  R(-372, -632, 744, 616, '#143261', 14, bldgExtG);
  R(-420, -674, 840, 28, '#2796A3', 10, bldgExtG);
  R(-310, -640, 620, 58, '#091833', 14, bldgExtG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '3' });
  CI(-262, -611, 16, '#2EB3C0', bldgExtG);
  drawClearIcon(bldgExtG, 'globe_digital', -262, -611, 0.56, '#FFFFFF');
  TX(20, -603, 'GEDUNG NUSANET • PUSAT BANTUAN', 20.5, '#FFD166', bldgExtG, { weight: 700 });

  [-530, -430, -330].forEach((wy) => {
    [-550, -455, -330, -210, -90, 30, 150, 230, 370, 465].forEach((wx) => {
      if (wy === -530 && (wx < -350 || wx > 260)) return;
      R(wx, wy, 78, 72, '#24588A', 8, bldgExtG);
      R(wx + 6, wy + 6, 66, 26, '#7CE8FF', 5, bldgExtG, { opacity: '0.28' });
    });
  });

  const portalWinG = G({ transform: 'translate(0, -218)' }, bldgExtG);
  R(-256, -152, 512, 304, '#0A1A36', 14, portalWinG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '5' });
  R(-242, -138, 484, 276, '#193C6E', 10, portalWinG);
  PA('M -242 82 L 242 82 L 242 138 L -242 138 Z', '#6E4726', portalWinG);
  R(-155, -104, 310, 44, '#0D2144', 10, portalWinG);
  TX(0, -76, 'PUSAT BANTUAN NUSANET', 14.5, '#5CE1E6', portalWinG, { weight: 700 });
  R(-110, 16, 220, 66, '#0F2347', 8, portalWinG);
  R(-116, 10, 232, 10, '#C98A55', 4, portalWinG);
  LN('M -242 -22 L 242 -22 M -125 -138 L -125 138 M 125 -138 L 125 138', '#5CE1E6', 3.5, portalWinG, { opacity: '0.62' });

  R(-290, -378, 580, 18, '#2EB3C0', 8, bldgExtG);
  [-510, -430, 430, 510].forEach((tx) => {
    R(tx - 6, -42, 12, 42, '#6E4323', 3, bldgExtG);
    CI(tx, -64, 34, '#178F68', bldgExtG);
    CI(tx + 8, -72, 22, '#2ED598', bldgExtG, { opacity: '0.75' });
  });

  // =========================================================================
  // ACT 4A (1.80..11.533s): INTERIOR RUANG OPERASIONAL PUSAT BANTUAN NUSANET
  // WITH SELECTIVE CONTEXTUAL FOREGROUND POP-IN (BOTTOM-LEFT) + 3-PHASE OPTICAL DOF RACK FOCUS!
  // =========================================================================
  const act4a = G({ opacity: '0' }, st.hero);
  const defs4a = document.getElementById('masterDefs');
  let b04BgRackBlurEl = null;
  if (defs4a) {
    const fB04Bg = N('filter', {
      id: 'lu1B04BgRackFilter', x: '-15%', y: '-15%', width: '130%', height: '130%',
      'color-interpolation-filters': 'sRGB'
    }, defs4a);
    b04BgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fB04Bg);
  }
  const bgTelemetryStage4a = G({}, act4a);

  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Kasus Pusat Bantuan: Gangguan Naik 30% & Penyelesaian 3 Hari',
    titleSize: 27,
    highlights: ['Pusat', 'Bantuan:', 'Naik', '30%', '3', 'Hari'],
    tIn: 3.45,
    tOut: 9.85
  }, S);

  // Helpdesk Operations Floor Background Desks & Cubicle Console (y = 808)
  const opsConsole4a = G({ transform: 'translate(960, 808)' }, bgTelemetryStage4a);
  R(-580, -96, 1160, 96, '#141B3D', 14, opsConsole4a);
  R(-596, -110, 1192, 16, KK.WOOD_WARM, 6, opsConsole4a);
  [-350, 0, 350].forEach((dx) => {
    R(dx - 58, -162, 116, 52, '#0A132C', 8, opsConsole4a, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '1.8' });
    R(dx - 12, -110, 24, 8, '#6B8299', 2, opsConsole4a);
    CI(dx + 42, -148, 4.5, '#FF4D6D', opsConsole4a);
  });

  // Left Wall Command Screen: Laporan Gangguan Naik +30% (x = 610, y = 438)
  const podSpikeG = G({ transform: 'translate(610, 438)', opacity: '0', 'data-self-tf': '1' }, bgTelemetryStage4a);
  R(-228, -192, 456, 372, '#241234', 22, podSpikeG, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2.5' });
  R(-228, -192, 456, 12, '#FF4D6D', 6, podSpikeG);
  TX(0, -148, '1. LAPORAN GANGGUAN PELANGGAN', 15.5, '#FF9EBB', podSpikeG, { weight: 700 });
  R(-170, -112, 340, 164, '#140921', 14, podSpikeG);
  R(-110, -20, 72, 58, '#2B5B84', 8, podSpikeG);
  TX(-74, -32, 'Normal', 12, '#BCEEFF', podSpikeG, { weight: 600 });
  const barSpikeRect = R(38, 38, 72, 0, '#FF4D6D', 8, podSpikeG);
  const barSpikePctTx = TX(74, -78, '+30% ↗', 22, '#FFD166', podSpikeG, { weight: 700 });
  R(-188, 82, 376, 48, '#6E1433', 16, podSpikeG);
  TX(0, 112, 'LAPORAN NAIK SEKITAR 30% !', 16, '#FFD166', podSpikeG, { weight: 700 });

  // Right Wall Command Screen: Waktu Penyelesaian Memanjang 1 Hari -> 3 Hari (x = 1310, y = 438)
  const podDelayG = G({ transform: 'translate(1310, 438)', opacity: '0', 'data-self-tf': '1' }, bgTelemetryStage4a);
  R(-228, -192, 456, 372, '#241234', 22, podDelayG, { 'data-keep-facial-detail': '1', stroke: '#FF9F1C', 'stroke-width': '2.5' });
  R(-228, -192, 456, 12, '#FF9F1C', 6, podDelayG);
  TX(0, -148, '2. WAKTU PENYELESAIAN TIKET', 15.5, '#FFD166', podDelayG, { weight: 700 });

  const calDay1G = G({ transform: 'translate(-125, -72)', opacity: '0', 'data-self-tf': '1' }, podDelayG);
  R(-62, -30, 124, 60, '#178F68', 12, calDay1G);
  TX(0, -5, 'AWAL', 11.5, '#BCEEFF', calDay1G, { weight: 700 });
  TX(0, 17, '1 HARI', 16, '#FFFFFF', calDay1G, { weight: 700 });

  const calArrowG = G({ transform: 'translate(0, -72)', opacity: '0' }, podDelayG);
  TX(0, 8, '━━▸', 22, '#FFD166', calArrowG, { weight: 700 });

  const calDay3G = G({ transform: 'translate(125, -72)', opacity: '0', 'data-self-tf': '1' }, podDelayG);
  R(-68, -30, 136, 60, '#6E1433', 12, calDay3G, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2' });
  TX(0, -5, 'MEMANJANG', 11.5, '#FFD6E0', calDay3G, { weight: 700 });
  TX(0, 17, '3 HARI !', 16, '#FFD166', calDay3G, { weight: 700 });

  drawDirectorClock(podDelayG, 0, 22, 34, 'panic', S + 2.0);
  R(-188, 82, 376, 48, '#6E1433', 16, podDelayG);
  TX(0, 112, 'MEMANJANG: 1 HARI → 3 HARI !', 16, '#FFD6E0', podDelayG, { weight: 700 });

  const agent4a = mkDirActor(bgTelemetryStage4a, 1735, 808, 0.80, 'cs_agent', -1, { withHeadset: true });
  const nadia4a = mkDirActor(act4a, 185,  808, 0.82, 'nadia',    1,  { architect: true });
  addCalmThreeLayerDepth(act4a, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo4a = easeInOutCubic(clamp01((lt - 1.72) / 0.50));
    const opExt = smoothUnderOp(uTo4a);
    const opA   = uTo4a;
    showAct(act4Ext, opExt);
    showAct(act4a, opA);

    if (opExt > 0.004) {
      applyActCam(act4Ext, [
        [0.00, 960, 610, 0.96],
        [0.75, 960, 535, 1.02],
        [2.20, 960, 550, 2.55]
      ], lt);
    }

    if (opA > 0.004) {
      applyActCam(act4a, [
        [1.72,  880, 540, 1.12],
        [2.75,  960, 520, 1.00],
        [11.50, 960, 514, 1.03]
      ], lt);

      // 3-Phase Optical DoF Rack Focus on Background Helpdesk Telemetry Stage:
      // Phase 1 (1.72..2.65s): Background softly defocused (3.6px) while Nadia pops in from bottom-left foreground
      // Phase 2 (2.65..3.40s): Lens racks focus sharply to the background (3.6px -> 0.0px) as Nadia turns & points to +30% screen
      const uRack4a = easeInOutCubic(clamp01((lt - 2.60) / 0.80));
      const bgBlur4a = (1.0 - uRack4a) * 3.6;
      if (b04BgRackBlurEl) {
        if (bgBlur4a > 0.12) {
          bgTelemetryStage4a.setAttribute('filter', 'url(#lu1B04BgRackFilter)');
          b04BgRackBlurEl.setAttribute('stdDeviation', bgBlur4a.toFixed(2));
        } else {
          bgTelemetryStage4a.removeAttribute('filter');
          b04BgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }

      popCardUniform(podSpikeG, 610, 438, lt, 3.63, 0.42, 0.0);
      const uSpike = easeOutCubic(clamp01((lt - 4.64) / 0.95));
      const hSpike = Math.round(106 * uSpike);
      barSpikeRect.setAttribute('y', String(38 - hSpike));
      barSpikeRect.setAttribute('height', String(hSpike));
      barSpikePctTx.setAttribute('opacity', uSpike.toFixed(3));

      popCardUniform(podDelayG, 1310, 438, lt, 6.24, 0.42, 0.0);
      popCardUniform(calDay1G, -125, -72, lt, 7.69, 0.36, 0.0);
      calArrowG.setAttribute('opacity', easeOutCubic(clamp01((lt - 8.14) / 0.30)).toFixed(3));
      popCardUniform(calDay3G, 125, -72, lt, 8.59, 0.38, 0.0);

      // Selective Contextual Bottom-Left Pop-In for Nadia (1.75..2.55s) before settling at x=192, y=808
      const uPopN4a = backOutC(clamp01((lt - 1.75) / 0.72), 1.15);
      const uSettleN4a = easeInOutCubic(clamp01((lt - 2.45) / 0.70));
      nadia4a.baseX = lerp(295, 192, uSettleN4a);
      const nadiaY4a = lerp(1095, 808, uPopN4a);
      const nadiaSc4a = lerp(0.92, 0.82, uSettleN4a);
      nadia4a.place.setAttribute('transform', `translate(${nadia4a.baseX.toFixed(2)}, ${nadiaY4a.toFixed(2)}) scale(${nadiaSc4a.toFixed(3)})`);
      if (nadia4a.floorShadow) {
        nadia4a.floorShadow.setAttribute('cx', nadia4a.baseX.toFixed(2));
        nadia4a.floorShadow.setAttribute('opacity', (0.36 * clamp01(uPopN4a)).toFixed(3));
      }

      const step4a = easeInOutCubic(clamp01((lt - 1.95) / 0.85));
      agent4a.baseX = lerp(1755, 1728, step4a);
      agent4a.place.setAttribute('transform', `translate(${agent4a.baseX.toFixed(2)}, 808) scale(-0.80, 0.80)`);

      actDirChar(nadia4a, t, S, [
        { t: S + 1.8, dur: 0,    pose: 'presentRight' },
        { t: S + 3.6, dur: 0.95, pose: 'pointR' },
        { t: S + 6.3, dur: 0.95, pose: 'pointR' },
        { t: S + 9.2, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 1.8, expr: 'focused' },
        { t: S + 4.5, dur: 0.70, expr: 'serious' }
      ], { isSpeaking: lt >= 1.80 && lt <= 10.85, walkEnv: Math.sin(step4a * Math.PI) * 0.5, posture: 'leanIn' });

      const sw4a = clamp01((lt - 3.6) / 0.5) * 0.78;
      actDirChar(agent4a, t, S, [
        { t: S + 1.8, dur: 0,    pose: 'checkWatch' },
        { t: S + 4.6, dur: 0.95, pose: 'confused' },
        { t: S + 7.5, dur: 0.95, pose: 'shrugQuestion' }
      ], 'stressed', { sweat: sw4a, walkEnv: Math.sin(step4a * Math.PI) * 0.5, posture: 'slump' });
    }
  });
})();

/* ============================================================================
   SLOT 4 · B05 (19.200s) — LANGKAH 2: PILAH GEJALA, ISU, DAN KEBUTUHAN DENGAN
   DIAGRAM VISUAL 3-LAPIS (5a) + TANGGA EKSKAVASI "MENGAPA?" & LUP KUNINGAN (5b)!
============================================================================ */
(function buildB05() {
  const S = 4 * SLOT_STRIDE;
  const st = createStage('b05_langkah2_pilah_gejala_isu_kebutuhan', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 2, 1, 'Langkah 2 • Pilah Gejala, Isu & Kebutuhan', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 5A (0.00..14.13s): 3-STATION VISUAL DIAGNOSTIC CROSS-SECTION
  // =========================================================================
  const act5a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 102, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 2: Pilah Gejala, Isu Penyebab, dan Kebutuhan',
    titleSize: 27, highlights: ['Pilah', 'Gejala,', 'Isu', 'Penyebab,', 'Kebutuhan'],
    tIn: 1.40, tOut: 5.40
  }, S);

  const diagCards5a = [
    {
      cx: 485, tHead: 2.65, tBody: 5.66, col: '#FF6B8B', bg: '#26122C', hdrBg: '#6E1433', mode: 'gejala',
      hdr: '1. GEJALA • YANG TERLIHAT',
      title: 'Tampak di Permukaan',
      sub1: '• Laporan gangguan naik +30%',
      sub2: '• Waktu tiket memanjang 1 → 3 hari',
      badge: 'Bukan Akar Masalah !', badgeBg: '#4A1530'
    },
    {
      cx: 960, tHead: 3.37, tBody: 7.84, col: '#FFD166', bg: '#2B2112', hdrBg: '#8C5A1B', mode: 'isu',
      hdr: '2. ISU • HAMBATAN PENYEBAB',
      title: 'Hambatan di Balik Layar',
      sub1: '• Mengapa penyelesaian tiket lambat?',
      sub2: '• Alur data terputus di antara 2 sistem',
      badge: 'Hambatan Penyebab Gejala 🔍', badgeBg: '#5C3B10'
    },
    {
      cx: 1435, tHead: 3.92, tBody: 10.85, col: '#2ED598', bg: '#0E3339', hdrBg: '#178F68', mode: 'kebutuhan',
      hdr: '3. KEBUTUHAN • PENGATASI ISU',
      title: 'Apa yang Diperlukan Agar Tuntas',
      sub1: '• Penghubung otomatis kedua sistem',
      sub2: '• Membuat alur kerja kembali lancar',
      badge: 'Agar Isu Teratasi Tuntas ✓', badgeBg: '#134E3E'
    }
  ].map((dc) => {
    const cg = G({ transform: `translate(${dc.cx}, 498)`, opacity: '0', 'data-self-tf': '1' }, act5a);
    R(-215, -220, 430, 436, dc.bg, 22, cg, { 'data-keep-facial-detail': '1', stroke: dc.col, 'stroke-width': '2.2' });
    R(-215, -220, 430, 48, dc.hdrBg, 16, cg);
    TX(0, -190, dc.hdr, 14.5, '#FFD166', cg, { weight: 700 });

    // Custom Visual Metaphor Illustration Box inside Top Half of Each Station!
    const illustG = G({ transform: 'translate(0, -104)' }, cg);
    R(-178, -46, 356, 92, 'rgba(8, 16, 36, 0.58)', 14, illustG);
    if (dc.mode === 'gejala') {
      // Surface Alarm & Mini Bar Spike Illustration
      R(-135, -6, 34, 34, '#2B5B84', 5, illustG);
      R(-88, -32, 34, 60, '#FF4D6D', 5, illustG);
      TX(-22, -6, '+30% ↗', 16, '#FFD166', illustG, { weight: 700 });
      R(48, -22, 96, 44, '#6E1433', 10, illustG, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '1.8' });
      TX(96, 5, '1H → 3H !', 13.5, '#FFFFFF', illustG, { weight: 700 });
    } else if (dc.mode === 'isu') {
      // Disconnected Conduit & Red Bottleneck Lock Illustration
      R(-142, -22, 86, 44, '#142E58', 8, illustG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
      TX(-99, 5, 'SISTEM A', 11.5, '#5CE1E6', illustG, { weight: 700 });
      CI(0, 0, 24, '#6E1433', illustG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
      TX(0, 6, '✕', 18, '#FFD166', illustG, { weight: 700 });
      R(56, -22, 86, 44, '#142E58', 8, illustG, { 'data-keep-facial-detail': '1', stroke: '#FF9F1C', 'stroke-width': '1.8' });
      TX(99, 5, 'SISTEM B', 11.5, '#FFD166', illustG, { weight: 700 });
    } else {
      // Connected Automated Bridge Module Illustration
      R(-142, -22, 86, 44, '#143E46', 8, illustG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.8' });
      TX(-99, 5, 'SISTEM A', 11.5, '#5CE1E6', illustG, { weight: 700 });
      R(-48, -12, 96, 24, '#178F68', 12, illustG);
      TX(0, 4, '⇄ TERPADU ✓', 11, '#FFD166', illustG, { weight: 700 });
      R(56, -22, 86, 44, '#143E46', 8, illustG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.8' });
      TX(99, 5, 'SISTEM B', 11.5, '#2ED598', illustG, { weight: 700 });
    }

    const bodyG = G({ opacity: '0' }, cg);
    TX(0, -22, dc.title, 17, '#FFFFFF', bodyG, { weight: 700 });
    R(-190, 4, 380, 102, 'rgba(8, 16, 36, 0.52)', 14, bodyG);
    TX(0, 40, dc.sub1, 14, '#DCEEFF', bodyG, { weight: 600 });
    TX(0, 76, dc.sub2, 14, dc.col, bodyG, { weight: 600 });
    R(-178, 134, 356, 46, dc.badgeBg, 23, bodyG);
    TX(0, 163, dc.badge, 14.5, '#FFFFFF', bodyG, { weight: 700 });
    return { dc, cg, bodyG };
  });

  // Varied Blocking: Right-Third Counter-Lead (Nadia on Right x=1778 facing Left -1, Raka on Left x=142 facing Right 1)
  const raka5a  = mkDirActor(act5a, 142,  808, 0.78, 'raka',  1,  { architect: true });
  const nadia5a = mkDirActor(act5a, 1778, 808, 0.78, 'nadia', -1, { architect: true });

  // =========================================================================
  // ACT 5B (14.13..19.200s): STEPPED 3-TIER "MENGAPA?" ROOT-CAUSE EXCAVATION & BRASS LOUPE
  // =========================================================================
  const act5b = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 102, {
    align: 'center', variant: 'riseBlur',
    title: 'Ajukan Pertanyaan "Mengapa?" Berulang Hingga Akar Hambatan',
    titleSize: 27, highlights: ['"Mengapa?"', 'Berulang', 'Akar', 'Hambatan'],
    tIn: 14.60, tOut: 18.40
  }, S);

  const whyBoard5b = G({ transform: 'translate(960, 486)', opacity: '0', 'data-self-tf': '1' }, act5b);
  R(-510, -236, 1020, 468, 'url(#lu3BacklitTable)', 26, whyBoard5b);
  R(-470, -210, 940, 48, '#15254E', 14, whyBoard5b);
  TX(0, -180, 'EKSKAVASI AKAR MASALAH • PERTANYAAN "MENGAPA?" BERULANG', 15.5, '#FFD166', whyBoard5b, { weight: 700 });

  // Stepped Indentation (x = -32, 0, +32) Showing Deeper Excavation Levels (Exact VO Word Lock: 14.71s, 15.37s, 16.07s!)
  const whySteps5b = [
    { x: -32, y: -102, t0: 14.71, bg: '#3B1833', col: '#FF6B8B', tag: 'LAPIS 1 • GEJALA', txt: 'Mengapa memanjang 3 hari? → Tiket antre lama di meja petugas' },
    { x:   0, y: -14,  t0: 15.37, bg: '#3D2B14', col: '#FFD166', tag: 'LAPIS 2 • PROSES', txt: 'Mengapa 1 tiket makan waktu lama? → Petugas input data dua kali' },
    { x:  32, y: 74,   t0: 16.07, bg: '#0E3D3E', col: '#2ED598', tag: 'LAPIS 3 • AKAR ISU ✓', txt: 'Hambatan Tertindaklanjuti: 2 Sistem Belum Terhubung (Salin Manual) ✓' }
  ].map((ws) => {
    const wg = G({ transform: `translate(${ws.x}, ${ws.y})`, opacity: '0', 'data-self-tf': '1' }, whyBoard5b);
    R(-436, -32, 872, 64, ws.bg, 16, wg, { 'data-keep-facial-detail': '1', stroke: ws.col, 'stroke-width': '2' });
    R(-418, -20, 174, 40, '#0A1630', 12, wg);
    TX(-331, 6, ws.tag, 13, ws.col, wg, { weight: 700 });
    TX(80, 6, ws.txt, 14.8, '#FFFFFF', wg, { weight: 600 });
    return { ws, wg };
  });

  const actionSeal5b = G({ transform: 'translate(0, 168)', opacity: '0', 'data-self-tf': '1' }, whyBoard5b);
  R(-255, -22, 510, 44, '#178F68', 22, actionSeal5b);
  TX(0, 6, 'Hambatan Spesifik Dapat Ditindaklanjuti ✓', 15, '#FFD166', actionSeal5b, { weight: 700 });

  const brassLoupe5b = G({ transform: 'translate(220, -90)', opacity: '0' }, whyBoard5b);
  R(54, 50, 96, 16, '#8A5630', 8, brassLoupe5b, { transform: 'rotate(34 54 50)' });
  CI(0, 0, 74, 'url(#lu3LoupeLens)', brassLoupe5b);
  CI(0, 0, 74, 'none', brassLoupe5b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '7.5' });

  const nadia5b = mkDirActor(act5b, 195,  808, 0.82, 'nadia', 1,  { architect: true });
  const raka5b  = mkDirActor(act5b, 1725, 808, 0.80, 'raka',  -1, { architect: true });
  addCalmThreeLayerDepth(act5b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo5b = easeInOutCubic(clamp01((lt - 13.95) / 0.52));
    const opA = smoothUnderOp(uTo5b);
    const opB = uTo5b;
    showAct(act5a, opA);
    showAct(act5b, opB);

    if (opA > 0.004) {
      // Subject-Led Camera Pan from Nadia (Right-Third Counter-Lead) across the 3 Diagnostic Stations
      applyActCam(act5a, [
        [0.0,  1005, 524, 1.05],
        [2.3,   960, 516, 1.00],
        [13.9,  960, 512, 1.02]
      ], lt);

      diagCards5a.forEach(({ dc, cg, bodyG }) => {
        popCardUniform(cg, dc.cx, 498, lt, dc.tHead, 0.42, 0.0);
        bodyG.setAttribute('opacity', easeOutCubic(clamp01((lt - dc.tBody) / 0.40)).toFixed(3));
      });

      actDirChar(nadia5a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'presentLeft' },
        { t: S + 5.6,  dur: 0.95, pose: 'pointL' },
        { t: S + 10.8, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 0.4, expr: 'focused' },
        { t: S + 10.8, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 1.40 && lt <= 13.65, posture: 'leanIn' });

      actDirChar(raka5a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'ponderChin' },
        { t: S + 7.8,  dur: 0.95, pose: 'pointR' },
        { t: S + 10.8, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 0.4, expr: 'curious' },
        { t: S + 10.8, dur: 0.70, expr: 'warmSmile' }
      ], { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Contextual Highlight Camera Track-In to the 3-Tier "Mengapa?" Root-Cause Excavation Board
      const camKfs5b = [
        [13.95, 960, 524, 0.99],
        [15.00, 960, 514, 1.01],
        [16.80, 960, 488, 1.18],
        [19.20, 960, 488, 1.20]
      ];
      applyActCam(act5b, camKfs5b, lt);
      const curCam5b = evalActCam(camKfs5b, lt);
      const zoomOutShift5b = clamp01((curCam5b.z - 1.04) / 0.14) * 190;
      const charEdgeOp5b = clamp01(1.0 - (curCam5b.z - 1.06) / 0.12);

      popCardUniform(whyBoard5b, 960, 486, lt, 14.30, 0.44, 0.0);
      whySteps5b.forEach(({ ws, wg }) => popCardUniform(wg, ws.x, ws.y, lt, ws.t0, 0.38, 0.0));
      popCardUniform(actionSeal5b, 0, 168, lt, 17.13, 0.40, 0.0);

      const uLoupe = easeInOutCubic(clamp01((lt - 14.80) / 1.85));
      brassLoupe5b.setAttribute('opacity', clamp01((lt - 14.70) / 0.35).toFixed(3));
      brassLoupe5b.setAttribute('transform', `translate(${lerp(280, 355, uLoupe).toFixed(1)}, ${lerp(-102, 74, uLoupe).toFixed(1)})`);

      nadia5b.place.setAttribute('transform', `translate(${(195 - zoomOutShift5b).toFixed(2)}, 808) scale(0.82)`);
      nadia5b.place.setAttribute('opacity', charEdgeOp5b.toFixed(3));
      nadia5b.place.style.display = charEdgeOp5b <= 0.01 ? 'none' : 'block';
      if (nadia5b.floorShadow) nadia5b.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp5b).toFixed(3));

      raka5b.place.setAttribute('transform', `translate(${(1725 + zoomOutShift5b).toFixed(2)}, 808) scale(-0.80, 0.80)`);
      raka5b.place.setAttribute('opacity', charEdgeOp5b.toFixed(3));
      raka5b.place.style.display = charEdgeOp5b <= 0.01 ? 'none' : 'block';
      if (raka5b.floorShadow) raka5b.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp5b).toFixed(3));

      if (charEdgeOp5b > 0.01) {
        actDirChar(nadia5b, t, S, [
          { t: S + 14.2, dur: 0,    pose: 'presentRight' },
          { t: S + 16.0, dur: 0.95, pose: 'pointR' }
        ], 'proud', { isSpeaking: lt >= 14.60 && lt <= 18.50, posture: 'leanIn' });

        actDirChar(raka5b, t, S, [
          { t: S + 14.2, dur: 0,    pose: 'ponderChin' },
          { t: S + 16.4, dur: 0.95, pose: 'presentLeft' }
        ], 'relieved', { posture: 'nod' });
      }
    }
  });
})();
