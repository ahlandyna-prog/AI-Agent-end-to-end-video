/* ============================================================================
   TC-002 LEVEL 3 · KB 1 · LU 2 — MENILAI DAYA SAING DAN TREN FUNGSI
   DIRECTOR'S EDITION: CINEMATIC 2D VISUAL STORYTELLING ENGINE (B01 .. B18)
   - 6 Director & 2D Animator Pillars ("Show, Don't Tell"):
       1. Emotional Goal, Narrative Change & Subtext per Scene
       2. Rich Environmental Storytelling (Interactive Desks, Trailhead Table,
          VRIO Corridor Gates, Jammed Gate [O] Machine, Pneumatic Ticket Chute
          & Coffee-Sipping Ops Backlog, Observatory Telescope, Balance Scale,
          Illuminated 2x2 Strategy Table, QC Conveyor, Executive Boardroom)
       3. Real Shot-Size Contrast (MCU z=1.30..1.35 <-> Wide z=1.00..1.05) +
          340..690px Horizontal Parallax Trucks (2-3 clean camNull keyframes,
          locked constant 'cy' on lateral trucks, 0 sinusoidal camera wobble) +
          Lush Blurred Foreground Framing Silhouettes in fgBokeh (1.45x parallax)
       4. Character Acting & Secondary Business (Clipboard Jotting, Tablet Check,
          Coffee Sipping, Frantic Typing, Stopwatch Timing, Physical Handover)
       5. Expressive Timing, Spacing, Squash-Bounce & 48-Vertex Shape Morphing
       6. Dynamic Moving Director Spotlight & Mood-Driven Color Script
   - 1:1 Sadaltager Male VO Word Sync (8,430 frames / 281.000s / 04:41.00)
   - 0% Stroke on Characters & Solid Capsules, 0% Overlap, y < 840 Safe Area
============================================================================ */

const KK = {
  NAVY_VOID: '#070D22',
  NAVY_DEEP: '#0E1A3D',
  NAVY_CARD: '#15254E',
  PINK_WEAK: '#FF6B8B',
  CYAN_NEON: '#00E5FF',
  CYAN_SOFT: '#5CE1E6',
  TEAL_BRIGHT: '#22A6B3',
  MINT_VIVID: '#2ED598',
  MINT_DEEP: '#178F68',
  GOLD_WARM: '#FFD166',
  AMBER_HOT: '#FF9F1C',
  CORAL_CRISIS: '#FF4D6D',
  CRIMSON_DEEP: '#6E1433',
  PLUM_DARK: '#1B0E30',
  VIOLET_GLOW: '#8B5CF6',
  CREAM_WARM: '#FFF9F0',
  WHITE_PURE: '#FFFFFF',
  INK_DARK: '#101D42',
  WOOD_WARM: '#C98A55',
  WOOD_DARK: '#8A5630',
  SLATE_DESK: '#1B2D5E'
};

// 1. Inject Atmospheric Gradients, Volumetric Cones & Soft Bloom into #masterDefs
(function initKurzKokBisaDefs() {
  const defs = document.getElementById('masterDefs');
  if (!defs) return;

  function addLinGrad(id, x1, y1, x2, y2, stops) {
    const lg = N('linearGradient', { id, x1, y1, x2, y2 }, defs);
    for (const [off, col, op] of stops) {
      N('stop', { offset: off, 'stop-color': col, 'stop-opacity': op === undefined ? '1' : String(op) }, lg);
    }
  }
  function addRadGrad(id, cx, cy, r, stops) {
    const rg = N('radialGradient', { id, cx, cy, r }, defs);
    for (const [off, col, op] of stops) {
      N('stop', { offset: off, 'stop-color': col, 'stop-opacity': op === undefined ? '1' : String(op) }, rg);
    }
  }

  addLinGrad('kkSkyAlpine', '0', '0', '0', '1', [
    ['0%', '#163A5C'],
    ['46%', '#2B6D88'],
    ['80%', '#62AEB6'],
    ['100%', '#FFD58A']
  ]);
  addLinGrad('kkSkyDaylight', '0', '0', '0', '1', [
    ['0%', '#214869'],
    ['52%', '#346B88'],
    ['100%', '#4E8CA4']
  ]);
  addLinGrad('kkSkyBoardroom', '0', '0', '0', '1', [
    ['0%', '#1F3D63'],
    ['52%', '#386487'],
    ['84%', '#6C98AF'],
    ['100%', '#E5B480']
  ]);
  addLinGrad('kkSkyCyan', '0', '0', '0', '1', [
    ['0%', '#0B193D'],
    ['54%', '#17366B'],
    ['100%', '#236380']
  ]);
  addLinGrad('kkSkyCrisis', '0', '0', '0', '1', [
    ['0%', '#140C2B'],
    ['54%', '#311338'],
    ['100%', '#5E1B3B']
  ]);
  addLinGrad('kkSkyRadar', '0', '0', '0', '1', [
    ['0%', '#050A1C'],
    ['55%', '#0D1F49'],
    ['100%', '#184A68']
  ]);
  addLinGrad('kkSkySunset', '0', '0', '0', '1', [
    ['0%', '#182D57'],
    ['48%', '#335E82'],
    ['82%', '#789EA8'],
    ['100%', '#FFC478']
  ]);
  addLinGrad('kkFloorDaylight', '0', '0', '0', '1', [
    ['0%', '#1E4161'],
    ['38%', '#15304A'],
    ['100%', '#0D2035']
  ]);
  addLinGrad('kkFloorCyan', '0', '0', '0', '1', [
    ['0%', '#163066'],
    ['35%', '#0F224C'],
    ['100%', '#08122E']
  ]);
  addLinGrad('kkFloorCrisis', '0', '0', '0', '1', [
    ['0%', '#361539'],
    ['38%', '#220E2B'],
    ['100%', '#12071A']
  ]);
  addLinGrad('kkFloorAlpine', '0', '0', '0', '1', [
    ['0%', '#255F6B'],
    ['38%', '#194353'],
    ['100%', '#0E2638']
  ]);
  addLinGrad('kkFloorSunset', '0', '0', '0', '1', [
    ['0%', '#264B73'],
    ['40%', '#183256'],
    ['100%', '#0C1A36']
  ]);
  addLinGrad('kkLampFadeCoral', '0', '0', '0', '1', [
    ['0%', '#FF5D7A', 0.24],
    ['58%', '#FF5D7A', 0.09],
    ['100%', '#FF5D7A', 0]
  ]);
  addLinGrad('kkLampFadeMint', '0', '0', '0', '1', [
    ['0%', '#2ED598', 0.23],
    ['58%', '#2ED598', 0.09],
    ['100%', '#2ED598', 0]
  ]);
  addLinGrad('kkLampFadeGold', '0', '0', '0', '1', [
    ['0%', '#FFD166', 0.22],
    ['58%', '#FFD166', 0.08],
    ['100%', '#FFD166', 0]
  ]);

  addRadGrad('kkHaloCyan', '50%', '50%', '50%', [
    ['0%', '#00F0FF', 0.48],
    ['52%', '#22A6B3', 0.18],
    ['100%', '#081029', 0]
  ]);
  addRadGrad('kkHaloGold', '50%', '50%', '50%', [
    ['0%', '#FFE082', 0.56],
    ['50%', '#FF9F1C', 0.20],
    ['100%', '#101B42', 0]
  ]);
  addRadGrad('kkHaloCoral', '50%', '50%', '50%', [
    ['0%', '#FF5D7A', 0.52],
    ['52%', '#9E1946', 0.20],
    ['100%', '#140B29', 0]
  ]);
  addRadGrad('kkHaloMint', '50%', '50%', '50%', [
    ['0%', '#2ED598', 0.48],
    ['55%', '#178F68', 0.18],
    ['100%', '#081029', 0]
  ]);

  const bloom = N('filter', {
    id: 'kkSoftBloom', x: '-45%', y: '-45%', width: '190%', height: '190%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '6.0', result: 'b' }, bloom);
  const mg = N('feMerge', {}, bloom);
  N('feMergeNode', { in: 'b' }, mg);
  N('feMergeNode', { in: 'SourceGraphic' }, mg);

  // Kurzgesagt / Kok Bisa 3-Layer Depth Foreground Gaussian Blur Filters (sRGB isolated)
  const fgBlur = N('filter', {
    id: 'kkFgBlur', x: '-25%', y: '-25%', width: '150%', height: '150%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '4.8' }, fgBlur);

  const fgHeavyBlur = N('filter', {
    id: 'kkFgHeavyBlur', x: '-30%', y: '-30%', width: '160%', height: '160%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '7.8' }, fgHeavyBlur);

  const fgOtsSoftBlur = N('filter', {
    id: 'kkFgOtsSoftBlur', x: '-25%', y: '-25%', width: '150%', height: '150%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '1.55' }, fgOtsSoftBlur);
})();

// 2. Math, Color Interpolation & 48-Vertex Shape Morphing Engine
function kkHexToRgb(hex) {
  const h = (hex || '#00E5FF').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function kkLerpColor(cA, cB, u) {
  const a = kkHexToRgb(cA), b = kkHexToRgb(cB);
  const t = clamp01(u);
  return 'rgb(' +
    Math.round(a[0] + (b[0] - a[0]) * t) + ',' +
    Math.round(a[1] + (b[1] - a[1]) * t) + ',' +
    Math.round(a[2] + (b[2] - a[2]) * t) + ')';
}
function kkQuadBezier(x0, y0, cx, cy, x1, y1, u) {
  const t = clamp01(u), mt = 1 - t;
  const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
  const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
  const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
  const dy = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
  return { x, y, deg: Math.atan2(dy, dx) * 180 / Math.PI };
}

function kkSamplePoly48(pts, scaleR = 1.0) {
  const N_PTS = 48;
  const closed = pts.slice();
  const segLens = [];
  let totalLen = 0;
  for (let i = 0; i < closed.length; i++) {
    const a = closed[i], b = closed[(i + 1) % closed.length];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segLens.push(d);
    totalLen += d;
  }
  const out = [];
  for (let k = 0; k < N_PTS; k++) {
    let target = (k / N_PTS) * totalLen;
    let idx = 0;
    while (idx < segLens.length - 1 && target > segLens[idx]) {
      target -= segLens[idx];
      idx++;
    }
    const a = closed[idx], b = closed[(idx + 1) % closed.length];
    const u = segLens[idx] > 1e-5 ? target / segLens[idx] : 0;
    out.push([(a[0] + (b[0] - a[0]) * u) * scaleR, (a[1] + (b[1] - a[1]) * u) * scaleR]);
  }
  return out;
}

const KK_MORPH_SHAPES = (function buildMorphLibrary() {
  const circlePts = [];
  for (let i = 0; i < 48; i++) {
    const a = -Math.PI / 2 + (i / 48) * Math.PI * 2;
    circlePts.push([Math.cos(a) * 60, Math.sin(a) * 60]);
  }
  const starPts = [];
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 70 : 32;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const gearPts = [];
  for (let i = 0; i < 24; i++) {
    const a = -Math.PI / 2 + (i / 24) * Math.PI * 2;
    const r = (i % 3 === 0 || i % 3 === 1) ? 64 : 45;
    gearPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return {
    orb: circlePts,
    compass: kkSamplePoly48([[0, -72], [20, -20], [72, 0], [20, 20], [0, 72], [-20, 20], [-72, 0], [-20, -20]]),
    shield: kkSamplePoly48([[0, -70], [58, -48], [54, 12], [30, 50], [0, 74], [-30, 50], [-54, 12], [-58, -48]]),
    arrowRight: kkSamplePoly48([[-68, -24], [8, -24], [8, -58], [74, 0], [8, 58], [8, 24], [-68, 24]]),
    arrowTrend: kkSamplePoly48([[-64, 40], [-16, -4], [8, 15], [40, -30], [18, -44], [70, -52], [60, -2], [44, -15], [8, 40], [-16, 22], [-46, 56]]),
    crown: kkSamplePoly48([[-62, 44], [-70, -30], [-32, 4], [0, -54], [32, 4], [70, -30], [62, 44]]),
    bars3: kkSamplePoly48([[-62, 58], [-62, 8], [-28, 8], [-28, 58], [-16, 58], [-16, -24], [16, -24], [16, 58], [28, 58], [28, -60], [62, -60], [62, 58]]),
    chat: kkSamplePoly48([[-64, -44], [64, -44], [64, 26], [15, 26], [-16, 60], [-10, 26], [-64, 26]]),
    bootOld: kkSamplePoly48([[-44, -52], [4, -52], [10, 4], [64, 16], [68, 44], [16, 52], [-48, 44]]),
    bootStrong: kkSamplePoly48([[-44, -60], [14, -60], [20, 2], [70, 15], [70, 48], [-46, 48]]),
    cloud: kkSamplePoly48([[-62, 22], [-70, -8], [-40, -36], [-8, -52], [32, -40], [64, -14], [68, 22], [36, 40], [-36, 40]]),
    diamond: kkSamplePoly48([[0, -70], [64, 0], [0, 70], [-64, 0]]),
    doc: kkSamplePoly48([[-48, -66], [26, -66], [50, -40], [50, 66], [-48, 66]]),
    star: kkSamplePoly48(starPts),
    gear: kkSamplePoly48(gearPts)
  };
})();

function kkPtsToPath(pts) {
  let d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
  for (let i = 1; i < pts.length; i++) {
    d += ' L ' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
  }
  return d + ' Z';
}

function drawMorphActor(parent, x, y, stages, opts = {}) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const halo = CI(0, 0, 84, opts.haloGrad || 'url(#kkHaloCyan)', wrap, { opacity: '0.72' });
  const bodyG = G({}, wrap);
  const pathEl = PA(kkPtsToPath(KK_MORPH_SHAPES[stages[0].shape] || KK_MORPH_SHAPES.orb), stages[0].col, bodyG, {
    filter: 'url(#kkSoftBloom)'
  });
  const innerShine = CI(-16, -20, 10, 'rgba(255,255,255,0.28)', bodyG);
  const morphDur = opts.morphDur || 0.58;
  const tExit = opts.tExit || null;

  ANIM((t) => {
    const t0 = stages[0].t;
    if (t < t0) { wrap.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.34) { wrap.setAttribute('opacity', '0'); return; }
    const inW = clamp01((t - t0) / 0.38);
    const outW = tExit ? clamp01((t - tExit) / 0.28) : 0;
    const op = easeOutCubic(inW) * (1 - outW * outW);
    wrap.setAttribute('opacity', op.toFixed(3));

    let cur = stages[0], nxt = null, mU = 0;
    for (let i = 1; i < stages.length; i++) {
      if (t >= stages[i].t) {
        if (t < stages[i].t + morphDur) {
          cur = stages[i - 1];
          nxt = stages[i];
          mU = clamp01((t - stages[i].t) / morphDur);
          break;
        }
        cur = stages[i];
      }
    }

    const ptsA = KK_MORPH_SHAPES[cur.shape] || KK_MORPH_SHAPES.orb;
    let scBase = cur.scale || 1.0;
    let sx = 1.0, sy = 1.0, rot = 0;

    if (nxt) {
      const ptsB = KK_MORPH_SHAPES[nxt.shape] || KK_MORPH_SHAPES.orb;
      const e = backOutC(mU, 1.42);
      const ptsMix = new Array(48);
      for (let k = 0; k < 48; k++) {
        ptsMix[k] = [
          ptsA[k][0] + (ptsB[k][0] - ptsA[k][0]) * e,
          ptsA[k][1] + (ptsB[k][1] - ptsA[k][1]) * e
        ];
      }
      pathEl.setAttribute('d', kkPtsToPath(ptsMix));
      pathEl.setAttribute('fill', kkLerpColor(cur.col, nxt.col, clamp01(mU * 1.15)));
      scBase = lerp(cur.scale || 1.0, nxt.scale || 1.0, clamp01(mU));
      const squashWave = Math.sin(mU * Math.PI * 2) * (1 - mU) * 0.22;
      sx = 1 + squashWave;
      sy = 1 / sx;
      rot = Math.sin(mU * Math.PI) * 7;
    } else {
      pathEl.setAttribute('d', kkPtsToPath(ptsA));
      pathEl.setAttribute('fill', cur.col);
    }

    const popSc = inW < 1 ? backOutC(inW, 1.50) : 1.0;
    const exitSc = outW > 0 ? (1 - 0.35 * outW * outW) : 1.0;
    const bob = opts.noBob ? 0 : Math.sin(t * 2.3 + x * 0.01) * 3.5;
    halo.setAttribute('r', (82 * scBase * (1 + Math.sin(t * 3.0) * 0.03)).toFixed(1));
    wrap.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + (y + bob).toFixed(1) + ')');
    bodyG.setAttribute(
      'transform',
      'rotate(' + rot.toFixed(2) + ') scale(' + (scBase * popSc * exitSc * sx).toFixed(3) + ',' + (scBase * popSc * exitSc * sy).toFixed(3) + ')'
    );
    innerShine.setAttribute('opacity', (0.26 * op).toFixed(2));
  });

  return { wrap, bodyG, pathEl, halo };
}

// 3. Prop Squash-Bounce & 100% Orthogonal Solid Text Capsule ('stroke: none', Uniform scale(U))
function animateSquashBounceProp(el, baseX, baseY, t0, opts = {}) {
  const dropH = opts.dropH !== undefined ? opts.dropH : 96;
  const squash = opts.squash || 0.22;
  const tExit = opts.tExit || null;
  const sc0 = opts.scale || 1.0;
  el.setAttribute('data-self-tf', '1');
  ANIM((t) => {
    if (t < t0) { el.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.30) { el.setAttribute('opacity', '0'); return; }
    const dt = t - t0;
    const outU = tExit ? clamp01((t - tExit) / 0.26) : 0;
    let dy = 0, sx = 1, sy = 1, op = 1;
    if (dt < 0.20) {
      const u = dt / 0.20;
      op = clamp01(u * 2.4);
      dy = -dropH * (1 - u * u);
      sx = 0.88; sy = 1.14;
    } else if (dt < 0.34) {
      const u = (dt - 0.20) / 0.14;
      const sq = Math.sin(u * Math.PI) * squash;
      sx = 1 + sq;
      sy = 1 / sx;
      dy = sq * 10;
    } else if (dt < 0.64) {
      const u = (dt - 0.34) / 0.30;
      const reb = Math.sin(u * Math.PI * 2) * (1 - u) * 0.09;
      sx = 1 - reb;
      sy = 1 / sx;
      dy = -Math.sin(u * Math.PI) * 14 * (1 - u);
    } else if (opts.idleBob === true) {
      dy = Math.sin(t * 2.1 + baseX * 0.01) * 2.5;
    }
    const eSc = sc0 * (1 - 0.28 * outU * outU);
    el.setAttribute('opacity', (op * (1 - outU)).toFixed(3));
    el.setAttribute(
      'transform',
      'translate(' + baseX.toFixed(1) + ',' + (baseY + dy).toFixed(1) + ') scale(' + (sx * eSc).toFixed(3) + ',' + (sy * eSc).toFixed(3) + ')'
    );
  });
}

function drawSolidPill(parent, x, y, textStr, bgCol, txtCol, t0, opts = {}) {
  const fontSize = opts.size || 18;
  const h = opts.h || Math.round(fontSize * 2.32);
  const padX = opts.padX || 24;
  const iconType = opts.icon || null;
  const extraIconW = iconType ? 34 : 0;
  const w = opts.w || Math.max(122, Math.round(textStr.length * (fontSize * 0.62) + padX * 2 + extraIconW));
  const rx = opts.rx !== undefined ? opts.rx : Math.round(h * 0.46);
  const tExit = opts.tExit || null;

  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const cardG = G({}, wrap);
  R(-w / 2, -h / 2, w, h, bgCol, rx, cardG, { filter: 'url(#cardShadow)' });
  const textX = iconType ? -15 : 0;
  TX(textX, Math.round(fontSize * 0.35), textStr, fontSize, txtCol, cardG, {
    weight: 600,
    'letter-spacing': opts.allCaps ? '0.065em' : '0.038em'
  });

  if (iconType === 'check') {
    drawAnimCheck(cardG, w / 2 - 24, 0, t0 + 0.20, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (iconType === 'cross') {
    drawAnimCross(cardG, w / 2 - 24, 0, t0 + 0.20, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }

  ANIM((t) => {
    if (t < t0) { wrap.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.28) { wrap.setAttribute('opacity', '0'); return; }
    const wIn = clamp01((t - t0) / 0.36);
    const wOut = tExit ? clamp01((t - tExit) / 0.24) : 0;
    const op = easeOutCubic(wIn) * (1 - wOut * wOut);
    const U = (wIn < 1 ? backOutC(wIn, 1.35) : 1.0) * (1 - 0.14 * wOut * wOut);
    const liftY = (1 - easeOutCubic(wIn)) * 14 - wOut * 8;
    wrap.setAttribute('opacity', op.toFixed(3));
    wrap.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + (y + liftY).toFixed(1) + ') scale(' + Math.max(0.01, U).toFixed(4) + ')');
  });
  return wrap;
}

function drawKineticStat(parent, x, y, targetVal, suffix, labelStr, numCol, pillBg, t0, opts = {}) {
  const numSize = opts.numSize || 52;
  const countDur = opts.countDur || 0.70;
  const tExit = opts.tExit || null;
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const numEl = TX(0, 0, '0' + suffix, numSize, numCol, wrap, {
    weight: 600,
    'letter-spacing': '0.036em',
    filter: 'url(#kkSoftBloom)'
  });
  if (labelStr) {
    drawSolidPill(wrap, 0, 42, labelStr, pillBg || KK.NAVY_CARD, KK.WHITE_PURE, t0 + 0.12, {
      size: opts.labelSize || 16,
      icon: opts.icon || null,
      tExit
    });
  }
  ANIM((t) => {
    if (t < t0) { wrap.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.28) { wrap.setAttribute('opacity', '0'); return; }
    const wIn = clamp01((t - t0) / 0.34);
    const wOut = tExit ? clamp01((t - tExit) / 0.24) : 0;
    const cU = easeOutCubic(clamp01((t - t0) / countDur));
    const curVal = Math.round(targetVal * cU);
    numEl.textContent = (opts.prefix || '') + curVal + suffix;
    const U = (wIn < 1 ? backOutC(wIn, 1.35) : 1.0) * (1 - 0.14 * wOut);
    wrap.setAttribute('opacity', (easeOutCubic(wIn) * (1 - wOut)).toFixed(3));
    wrap.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(' + Math.max(0.01, U).toFixed(4) + ')');
  });
  return wrap;
}

// 4. Frame-by-Frame Style 2D Vector Special Effects
function fxSmokePoof(parent, x, y, t0, col = '#E6FAFD', maxR = 68) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const puffs = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.22;
    const c = CI(0, 0, 20, col, g);
    puffs.push({ c, a, rBase: 16 + (i % 3) * 5, dist: maxR * (0.72 + (i % 2) * 0.28) });
  }
  ANIM((t) => {
    const u = (t - t0) / 0.62;
    if (u <= 0 || u >= 1) { g.setAttribute('opacity', '0'); return; }
    const e = 1 - Math.pow(1 - u, 3);
    const op = u < 0.25 ? (u / 0.25) : (1 - (u - 0.25) / 0.75);
    g.setAttribute('opacity', (op * 0.90).toFixed(3));
    for (const p of puffs) {
      const d = e * p.dist;
      const rr = p.rBase * Math.sin(Math.PI * Math.pow(u, 0.58));
      p.c.setAttribute('cx', (Math.cos(p.a) * d).toFixed(1));
      p.c.setAttribute('cy', (Math.sin(p.a) * d - e * 14).toFixed(1));
      p.c.setAttribute('r', Math.max(0.5, rr).toFixed(1));
    }
  });
  return g;
}

function fxSteamWisps(parent, x, y, tStart, tEnd, col = 'rgba(232,250,255,0.68)', sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const wisps = [-16, 0, 16].map((ox, idx) => {
    const p = PA('M 0 0 C -8 -16 8 -32 0 -48 C -6 -62 6 -74 0 -86', 'none', g, {
      stroke: col, 'stroke-width': 4.8, 'stroke-linecap': 'round'
    });
    return { p, ox, phase: idx * 0.36 };
  });
  ANIM((t) => {
    if (t < tStart || (tEnd && t > tEnd)) { g.setAttribute('opacity', '0'); return; }
    const env = clamp01((t - tStart) / 0.35) * (tEnd ? clamp01((tEnd - t) / 0.35) : 1);
    g.setAttribute('opacity', env.toFixed(3));
    for (const w of wisps) {
      const cyc = (t * 0.95 + w.phase) % 1;
      const lift = -cyc * 42;
      const sway = Math.sin((t * 3.4) + w.phase * 5) * 5;
      const wOp = Math.sin(cyc * Math.PI);
      w.p.setAttribute('opacity', wOp.toFixed(2));
      w.p.setAttribute('transform', 'translate(' + (w.ox + sway).toFixed(1) + ',' + lift.toFixed(1) + ')');
    }
  });
  return g;
}

function fxElectricSparks(parent, x, y, t0, col = KK.GOLD_WARM, maxR = 72) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const bolts = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.15;
    const shard = PA('M 0 -5 L 18 -2 L 8 2 L 24 0 L 4 6 Z', i % 2 ? col : KK.CYAN_NEON, g);
    bolts.push({ shard, a, dist: maxR * (0.75 + (i % 3) * 0.18) });
  }
  ANIM((t) => {
    const u = (t - t0) / 0.46;
    if (u <= 0 || u >= 1) { g.setAttribute('opacity', '0'); return; }
    const e = 1 - Math.pow(1 - u, 3);
    g.setAttribute('opacity', (1 - u).toFixed(3));
    for (const b of bolts) {
      const d = 12 + e * b.dist;
      const sc = Math.max(0.15, 1.12 - u * 0.82);
      const deg = b.a * 180 / Math.PI;
      b.shard.setAttribute(
        'transform',
        'translate(' + (Math.cos(b.a) * d).toFixed(1) + ',' + (Math.sin(b.a) * d).toFixed(1) + ') rotate(' + deg.toFixed(1) + ') scale(' + sc.toFixed(2) + ')'
      );
    }
  });
  return g;
}

function fxEnergySplash(parent, x, y, t0, col = KK.CYAN_NEON) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const ring = CI(0, 0, 12, 'none', g, { stroke: col, 'stroke-width': 5 });
  const drops = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI * (0.12 + (i / 9) * 0.76);
    const d = CI(0, 0, 5.0 - (i % 2) * 1.4, i % 2 ? col : KK.GOLD_WARM, g);
    drops.push({ d, vx: Math.cos(a) * (70 + (i % 3) * 26), vy: Math.sin(a) * (82 + (i % 2) * 22) });
  }
  ANIM((t) => {
    const u = (t - t0) / 0.60;
    if (u <= 0 || u >= 1) { g.setAttribute('opacity', '0'); return; }
    const e = 1 - Math.pow(1 - u, 3);
    g.setAttribute('opacity', (1 - u * u).toFixed(3));
    ring.setAttribute('r', (14 + e * 70).toFixed(1));
    ring.setAttribute('stroke-width', (5.2 * (1 - u)).toFixed(2));
    for (const dr of drops) {
      dr.d.setAttribute('cx', (dr.vx * u).toFixed(1));
      dr.d.setAttribute('cy', (dr.vy * u + 155 * u * u).toFixed(1));
    }
  });
  return g;
}

function fxAmbientMotes(parent, count, colA = KK.CYAN_SOFT, colB = KK.GOLD_WARM) {
  const g = G({ 'data-is-char': '1' }, parent);
  const motes = [];
  for (let i = 0; i < count; i++) {
    const bx = -180 + ((i * 223) % 2280);
    const by = 90 + ((i * 131) % 620);
    const r = 2.4 + (i % 4) * 1.3;
    const c = CI(bx, by, r, i % 2 === 0 ? colA : colB, g, { opacity: '0.30' });
    motes.push({ c, bx, by, sp: 0.7 + (i % 5) * 0.20, ph: i * 1.17 });
  }
  ANIM((t) => {
    for (const m of motes) {
      const dx = Math.sin(t * m.sp + m.ph) * 18;
      const dy = Math.cos(t * m.sp * 0.8 + m.ph) * 14;
      const op = 0.15 + 0.24 * (0.5 + 0.5 * Math.sin(t * 1.7 + m.ph));
      m.c.setAttribute('cx', (m.bx + dx).toFixed(1));
      m.c.setAttribute('cy', (m.by + dy).toFixed(1));
      m.c.setAttribute('opacity', op.toFixed(2));
    }
  });
  return g;
}

// 5A. Contextual Practical Source Glow (Screen, Holo-Table, Matrix Quadrant, Firefly, Beacon — ZERO Overhead Cone!)
function drawPracticalSourceGlow(parent, stageStartT, kfs) {
  // kfs = [{ lt: 0.0, x: 960, y: 500, rx: 280, ry: 190, grad: 'url(#kkHaloCyan)', op: 0.45 }, ...]
  const glowEl = EL(kfs[0].x, kfs[0].y, kfs[0].rx || 260, kfs[0].ry || 180, kfs[0].grad || 'url(#kkHaloCyan)', parent, {
    opacity: String(kfs[0].op !== undefined ? kfs[0].op : 0.42),
    'data-is-char': '1',
    'pointer-events': 'none'
  });

  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    let x = kfs[0].x, y = kfs[0].y;
    let rx = kfs[0].rx || 260, ry = kfs[0].ry || 180;
    let op = kfs[0].op !== undefined ? kfs[0].op : 0.42;
    let grad = kfs[0].grad || 'url(#kkHaloCyan)';

    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (lt >= a.lt && lt <= b.lt) {
        const u = easeInOutCubic((lt - a.lt) / Math.max(0.05, b.lt - a.lt));
        x = lerp(a.x, b.x, u);
        y = lerp(a.y, b.y, u);
        rx = lerp(a.rx || 260, b.rx || 260, u);
        ry = lerp(a.ry || 180, b.ry || 180, u);
        op = lerp(a.op !== undefined ? a.op : 0.42, b.op !== undefined ? b.op : 0.42, u);
        grad = u < 0.5 ? (a.grad || grad) : (b.grad || grad);
        break;
      } else if (lt > b.lt) {
        x = b.x; y = b.y;
        rx = b.rx || 260; ry = b.ry || 180;
        op = b.op !== undefined ? b.op : 0.42;
        grad = b.grad || grad;
      }
    }
    glowEl.setAttribute('cx', x.toFixed(1));
    glowEl.setAttribute('cy', y.toFixed(1));
    glowEl.setAttribute('rx', rx.toFixed(1));
    glowEl.setAttribute('ry', ry.toFixed(1));
    glowEl.setAttribute('fill', grad);
    glowEl.setAttribute('opacity', op.toFixed(3));
  });
  return glowEl;
}

// 5B. Physical Pendant Inspection Work-Lamp (Smooth 3-Layer Cone Cross-Fade — ZERO Color Jump!)
function drawPhysicalInspectionLamp(env, stageStartT, lampX, kfs, lampY = 58) {
  const lampWrap = G({ transform: 'translate(' + lampX + ', 0)', 'data-is-char': '1', 'pointer-events': 'none' }, env.bgMid);
  const coneD = 'M -54 ' + lampY + ' L 54 ' + lampY + ' L 285 785 L -285 785 Z';
  const coneCoral = PA(coneD, 'url(#kkLampFadeCoral)', lampWrap, { opacity: '0' });
  const coneMint  = PA(coneD, 'url(#kkLampFadeMint)',  lampWrap, { opacity: '0' });
  const coneGold  = PA(coneD, 'url(#kkLampFadeGold)',  lampWrap, { opacity: '0' });
  R(-4, -380, 8, 380 + lampY - 20, '#1B294F', 3, lampWrap);
  PA('M -58 ' + lampY + ' C -50 ' + (lampY - 34) + ' 50 ' + (lampY - 34) + ' 58 ' + lampY + ' Z', '#24386B', lampWrap);
  R(-62, lampY - 4, 124, 8, '#334E8F', 4, lampWrap);
  const bulb = EL(0, lampY + 2, 38, 7, KK.CORAL_CRISIS, lampWrap, { opacity: '0.55' });
  const deskPool = EL(lampX, 806, 220, 18, KK.CORAL_CRISIS, env.floorG, { opacity: '0' });

  function gradWeights(fg) {
    const s = String(fg || '');
    if (s.indexOf('Mint') !== -1) return [0, 1, 0];
    if (s.indexOf('Gold') !== -1) return [0, 0, 1];
    return [1, 0, 0];
  }

  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    let col = kfs[0].col || KK.CORAL_CRISIS;
    let op = kfs[0].op !== undefined ? kfs[0].op : 0.85;
    let wts = gradWeights(kfs[0].fadeGrad);

    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (lt >= a.lt && lt <= b.lt) {
        const u = easeInOutCubic((lt - a.lt) / Math.max(0.05, b.lt - a.lt));
        col = kkLerpColor(a.col, b.col, u);
        op = lerp(a.op !== undefined ? a.op : 0.85, b.op !== undefined ? b.op : 0.85, u);
        const wA = gradWeights(a.fadeGrad), wB = gradWeights(b.fadeGrad);
        wts = [lerp(wA[0], wB[0], u), lerp(wA[1], wB[1], u), lerp(wA[2], wB[2], u)];
        break;
      } else if (lt > b.lt) {
        col = b.col;
        op = b.op !== undefined ? b.op : 0.85;
        wts = gradWeights(b.fadeGrad);
      }
    }
    coneCoral.setAttribute('opacity', (op * wts[0]).toFixed(3));
    coneMint.setAttribute('opacity',  (op * wts[1]).toFixed(3));
    coneGold.setAttribute('opacity',  (op * wts[2]).toFixed(3));
    bulb.setAttribute('fill', col);
    bulb.setAttribute('opacity', (0.30 + 0.65 * op).toFixed(2));
    deskPool.setAttribute('fill', col);
    deskPool.setAttribute('opacity', (0.18 * op).toFixed(3));
  });
  return { lampWrap, coneCoral, coneMint, coneGold, bulb, deskPool };
}

// 6. Lineless Character Helpers + Multi-Angle Fake-3D / Top-Down / OTS Builders (0% Body Stroke!)
function stripAllStrokes(el) {
  if (!el) return;
  el.querySelectorAll('rect, circle, ellipse, path, line, polyline, polygon').forEach((n) => {
    if (n.closest && n.closest('[data-keep-facial-detail="1"]')) return;
    n.removeAttribute('stroke');
    n.removeAttribute('stroke-width');
  });
}

// Over-the-Shoulder (OTS) Gently Animated Studio-Style Rear-3/4 Character (Matches Turnaround Sheet: #FDFEFE Chibi Skin + #1F2855 Sculpted Hair + Gentle Breathing/Nod/Arm Rig!)
function drawOTSForegroundActor(parent, x, y, sc = 1.0, role = 'boss', side = 'left') {
  const flip = side === 'right' ? -1 : 1;
  const placeG = G({
    transform: 'translate(' + x + ',' + y + ') scale(' + (sc * flip).toFixed(3) + ',' + sc.toFixed(3) + ')',
    filter: 'url(#kkFgOtsSoftBlur)',
    'data-is-char': '1',
    'data-self-tf': '1',
    'pointer-events': 'none'
  }, parent);

  const sweaterCol = role === 'ops' ? '#1E6178' : (role === 'nadia' ? '#248E9C' : '#1F2855');
  const shoulderShade = role === 'ops' ? '#164A5C' : (role === 'nadia' ? '#1B707C' : '#161E42');
  const cuffCol = role === 'ops' ? '#132552' : (role === 'nadia' ? '#1F2855' : '#2796A3');
  const rimCol = role === 'ops' ? KK.CORAL_CRISIS : KK.CYAN_SOFT;

  const bodyG = G({}, placeG);

  // 1. Articulated Screen-Facing Forearm & Two-Pronged Chibi Hand (#FDFEFE) resting/gesturing gently toward desk/monitor
  const armR = G({ transform: 'translate(64, -56) rotate(-36)' }, bodyG);
  CI(0, 0, 21, sweaterCol, armR);
  PA('M -19 0 L 19 0 L 18 76 L -18 76 Z', sweaterCol, armR);
  R(-25, 70, 50, 20, cuffCol, 9.5, armR);
  PA('M 14 88 L 20 124 C 21 131 12 133 8 126 L -2 106 L -9 115 C -13 120 -20 116 -17 108 L -13 88 Z', '#FDFEFE', armR);

  // 2. Back-3/4 Studio Torso & Tailored Collar (Exact mkCharBackView lineless proportions, zero stroke!)
  PA('M -108 185 C -102 42 -84 -52 -58 -76 C -24 -90 28 -90 64 -74 C 88 -52 104 42 110 185 Z', sweaterCol, bodyG);
  PA('M -108 185 C -102 42 -84 -52 -58 -76 L -16 -84 L -26 185 Z', shoulderShade, bodyG, { opacity: '0.52' });
  PA('M 22 -82 C 46 -80 68 -68 82 -44 L 68 -24 C 54 -46 34 -56 12 -60 Z', rimCol, bodyG, { opacity: '0.30' });
  // Crisp white inner shirt collar sliver + studio sweater/blazer collar rim
  PA('M -24 -88 C -12 -98 16 -98 28 -88 L 24 -76 L -20 -76 Z', '#FDFEFE', bodyG);
  PA('M -32 -82 C -14 -92 18 -92 36 -82 L 32 -68 C 14 -76 -12 -76 -28 -68 Z', cuffCol, bodyG);

  // 3. Articulated Rear-3/4 Studio Chibi Head (Compact chibi nape right above collar -> 0% giraffe neck!)
  const headG = G({ transform: 'translate(2, -52)' }, bodyG);
  // Compact chibi neck tucked cleanly above collar + visible 3/4 lower-cheek & jawline crescent
  R(-18, -58, 36, 26, '#FDFEFE', 10, headG);
  PA('M -58 -96 C -46 -62 -20 -44 10 -42 C 44 -40 72 -58 80 -98 L 58 -132 L -48 -124 Z', '#FDFEFE', headG);
  // Screen-facing rounded chibi ear + subtle inner ear contour
  CI(68, -98, 15.5, '#FDFEFE', headG);
  CI(67, -98, 6.2, '#CFDCEB', headG);

  if (role === 'nadia') {
    // Nadia's iconic wide flat-bottomed A-line bob (#1F2855)
    PA('M -2 -218 C -18 -224 -62 -218 -84 -180 C -104 -146 -110 -94 -104 -50 C -102 -42 -94 -40 -82 -42 C -36 -47 36 -47 74 -43 C 84 -42 90 -45 91 -54 C 94 -98 88 -148 68 -180 C 46 -218 10 -224 -2 -218 Z', '#1F2855', headG);
  } else {
    // Raka / Male Studio Rounded Mushroom-Bob Navy Hair (#1F2855) with signature crown dip & nape notch!
    PA('M -12 -214 C -58 -222 -98 -186 -98 -128 C -98 -88 -72 -60 -18 -50 L -13 -62 L -4 -47 C 44 -52 86 -84 86 -132 C 86 -192 44 -230 -12 -214 Z', '#1F2855', headG);
    PA('M -68 -182 C -40 -212 20 -216 56 -186 C 22 -198 -34 -196 -68 -182 Z', '#2C3D7A', headG, { opacity: '0.52' });
    // Subtle eyeglasses temple arm resting on ear for analytical look
    R(56, -110, 24, 5, '#2796A3', 2.5, headG);
  }

  let micTip = null;
  if (role === 'ops') {
    // Crisp Studio Operations Headset Band + Cyan Earcup + Pulsing Coral/Mint Mic Boom
    PA('M -76 -142 C -74 -218 58 -222 64 -136', 'none', headG, {
      'data-keep-facial-detail': '1', stroke: '#132552', 'stroke-width': '8.5', 'stroke-linecap': 'round'
    });
    PA('M -28 -204 Q 0 -210 26 -203', 'none', headG, {
      'data-keep-facial-detail': '1', stroke: KK.TEAL_BRIGHT, 'stroke-width': '10', 'stroke-linecap': 'round'
    });
    R(54, -118, 20, 42, '#132552', 10, headG);
    R(58, -113, 12, 32, '#5CE1E6', 6, headG);
    PA('M 68 -80 C 82 -60 92 -52 104 -50', 'none', headG, {
      'data-keep-facial-detail': '1', stroke: '#132552', 'stroke-width': '5', 'stroke-linecap': 'round'
    });
    micTip = CI(106, -50, 7.5, KK.CORAL_CRISIS, headG);
  }

  const ph = role === 'ops' ? 0.45 : 1.35;
  ANIM((t) => {
    const breath = Math.sin(t * 1.85 + ph);
    const breathLag = Math.sin(t * 1.85 + ph - 0.24);
    const sway = Math.cos(t * 1.15 + ph);
    const nod = Math.sin(t * 2.35 + ph) * 2.1 + Math.cos(t * 1.30 + ph) * 1.2;
    const armGest = Math.sin(t * 1.95 + ph - 0.18) * 4.8;

    bodyG.setAttribute('transform', 'translate(' + (sway * 2.4).toFixed(2) + ',' + (-breath * 2.8).toFixed(2) + ') rotate(' + (sway * 1.15).toFixed(2) + ')');
    headG.setAttribute('transform', 'translate(' + (2 + sway * 1.6).toFixed(2) + ',' + (-52 - breathLag * 1.8).toFixed(2) + ') rotate(' + (nod - breathLag * 0.9).toFixed(2) + ')');
    armR.setAttribute('transform', 'translate(64, -56) rotate(' + (-36 + armGest).toFixed(2) + ')');
    if (micTip) {
      micTip.setAttribute('opacity', (0.68 + 0.32 * (0.5 + 0.5 * Math.sin(t * 4.6))).toFixed(2));
    }
  });

  return placeG;
}

// Pure 90-Degree Studio Side-Profile Turnaround Rig (Matches 5-Angle Turnaround & Side Walk Cycle: Swept Hair + Ear + Protruding Chibi Nose + Side Glasses + Narrow 70px Torso + Overlapping Profile Legs & Side Shoes — ZERO 1-Eye-on-Front-Head Slop!)
function mkSideProfileStudioChar(parent, x, y, sc = 1.0, role = 'raka', facing = 1, opts = {}) {
  const dir = facing >= 0 ? 1 : -1;
  const isNadia = role === 'nadia' || role === 'customer_f';
  const wearingGlasses = opts.glasses !== undefined ? !!opts.glasses : (role === 'raka' || role === 'nadia' || role === 'analyst_m');

  const PAL = {
    raka:         { torso: '#17546B', torsoBack: '#124254', sleeveNear: '#267F9E', sleeveFar: '#124254', collar: KK.AMBER_HOT, zip: KK.GOLD_WARM, cuff: KK.GOLD_WARM, pantsNear: '#192754', pantsFar: '#101A3B', shoeNear: '#10203F', shoeFar: '#0A142B', sole: '#DCE8F5', gl: '#2796A3' },
    nadia:        { torso: '#228B99', torsoBack: '#196E79', sleeveNear: '#2AA3B2', sleeveFar: '#17636D', collar: '#F9FCFE', zip: '#F9FCFE', cuff: null, pantsNear: '#1A2754', pantsFar: '#111A3C', shoeNear: '#0F1734', shoeFar: '#0A1026', sole: '#DCE8F5', gl: '#364B88' },
    staff_manual: { torso: '#5D708A', torsoBack: '#495A70', sleeveNear: '#6F84A1', sleeveFar: '#435368', collar: '#E8EEF5', zip: null, cuff: null, pantsNear: '#1F2A4A', pantsFar: '#141C34', shoeNear: '#10172E', shoeFar: '#0A0F20', sole: '#CBD8E6', gl: '#364B88' },
    default:      { torso: '#2B5B9C', torsoBack: '#1E4375', sleeveNear: '#386EB5', sleeveFar: '#1B3C69', collar: '#FFFFFF', zip: null, cuff: null, pantsNear: '#1C2854', pantsFar: '#121B3B', shoeNear: '#0E1634', shoeFar: '#090F24', sole: '#DCE8F5', gl: '#2796A3' }
  };
  const pal = PAL[role] || PAL.default;

  const floorShadow = EL(x, y + 6, Math.round(46 * sc), Math.round(9 * sc), 'rgba(6, 12, 28, 0.36)', parent, { 'data-is-char': '1' });
  const place = G({
    transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')',
    'data-is-char': '1'
  }, parent);
  const flipG = G({ transform: dir < 0 ? 'scale(-1, 1)' : 'scale(1, 1)' }, place);
  const rootEl = G({}, flipG);
  const root = J(rootEl, 0, 0);

  function buildSideLeg(hipX, pCol, sCol, isNear) {
    const tEl = G({}, rootEl);
    const thigh = J(tEl, hipX, -188);
    PA('M -16 -10 C -16 -24 16 -24 16 -10 L 15 84 C 15 98 -15 98 -15 84 Z', pCol, tEl);

    const sEl = G({}, tEl);
    const shin = J(sEl, 0, 84);
    CI(0, 0, 14.5, pCol, sEl);
    PA('M -14.5 0 L 14.5 0 L 13.5 82 L -13.5 82 Z', pCol, sEl);

    const fEl = G({}, sEl);
    const foot = J(fEl, 0, 82);
    // Authentic side-silhouette shoe pointing forward (+X) with rounded toe box & clean sole strip
    PA('M -15 -4 L 14 -4 C 28 -2 35 6 33 15 L -16 15 C -19 15 -18 3 -15 -4 Z', sCol, fEl);
    if (role === 'raka' && isNear) {
      PA('M 8 0 C 20 1 28 6 29 12 L 10 12 Z', '#1D6B78', fEl);
    }
    R(-16, 13, 49, 4.2, pal.sole, 2, fEl, { opacity: isNear ? '0.92' : '0.68' });
    return { thigh, shin, foot };
  }

  // 1. Overlapping Side-Profile Legs (Far leg behind at x=+3, Near leg in front at x=-3 — NEVER wide front stance!)
  const farLeg = buildSideLeg(3, pal.pantsFar, pal.shoeFar, false);
  const nearLeg = buildSideLeg(-3, pal.pantsNear, pal.shoeNear, true);

  // 2. Narrow Side-Profile Torso Container (Pelvis pivot at 0, -188)
  const tEl = G({}, rootEl);
  const torso = J(tEl, 0, -188);

  function buildSideArm(shX, shY, slvCol, cuffCol, isNear) {
    const aEl = G({}, tEl);
    const arm = J(aEl, shX, shY);
    CI(0, 0, 16.5, slvCol, aEl);
    PA('M -16.5 0 L 16.5 0 L 15 64 L -15 64 Z', slvCol, aEl);
    CI(0, 64, 15, slvCol, aEl);

    const fEl = G({}, aEl);
    const fore = J(fEl, 0, 64);
    CI(0, 0, 15, slvCol, fEl);
    PA('M -15 0 L 15 0 L 12.5 54 L -12.5 54 Z', slvCol, fEl);
    if (cuffCol) {
      R(-14, 46, 28, 7.5, cuffCol, 3.5, fEl);
    }

    const hEl = G({}, fEl);
    const hand = J(hEl, 0, 54);
    // Clean side-profile chibi hand (#FDFEFE) with forward-pointing thumb
    PA('M -10 -4 L 10 -4 C 13 4 13 17 7 23 C 1 27 -8 25 -11 18 C -13 11 -12 2 -10 -4 Z', '#FDFEFE', hEl);
    PA('M 6 1 C 15 2 19 8 15 13 C 12 16 7 13 5 9 Z', '#FDFEFE', hEl);
    if (!isNear) aEl.setAttribute('opacity', '0.94');
    return { arm, fore, hand, aEl };
  }

  // Far arm behind torso
  const rArmPack = buildSideArm(8, -124, pal.sleeveFar, null, false);

  // Side-Profile Narrow Torso Silhouette (~68px wide: back spine at x=-34, chest front at x=+34)
  const torsoBodyG = G({}, tEl);
  PA('M -24 -138 C -34 -128 -36 -86 -34 -34 L -32 10 C -10 16 14 16 34 10 L 35 -38 C 36 -88 31 -128 20 -138 Z', pal.torso, torsoBodyG);
  // Subtle dorsal back-half shading for volume (matching reference walk cycle!)
  PA('M -24 -138 C -34 -128 -36 -86 -34 -34 L -32 10 L -8 12 L -10 -138 Z', pal.torsoBack, torsoBodyG, { opacity: '0.58' });
  if (pal.zip) {
    // Front-contour zipper/placket along the chest edge (x = +29..+35), NEVER centered on side ribcage!
    PA('M 28 -136 L 34 -136 L 35 10 L 29 10 Z', pal.zip, torsoBodyG);
    PA('M -18 -144 L 25 -144 L 29 -122 L -16 -124 Z', pal.collar, torsoBodyG);
  } else {
    PA('M -18 -140 C -4 -132 14 -132 23 -139 L 21 -129 C 10 -123 -6 -123 -17 -130 Z', pal.collar, torsoBodyG);
  }

  // 3. True 90-Degree Side-Profile Chibi Head (Protruding chibi nose + swept hair + sideburn + ear + 1 side eye + temple glasses)
  const hEl = G({}, tEl);
  const head = J(hEl, -2, -142);
  const headTurnG = G({ 'data-keep-facial-detail': '1' }, hEl);

  // Side neck tucked cleanly into collar + subtle under-chin shadow
  R(-15, -30, 26, 28, '#FDFEFE', 9, headTurnG);
  PA('M -14 -18 Q 2 -12 11 -18 L 11 -10 Q 0 -6 -14 -11 Z', '#CFDCEB', headTurnG, { opacity: '0.65' });

  // Back hair underlayer behind cranium
  if (isNadia) {
    PA('M -68 -138 C -82 -106 -84 -54 -76 -14 C -58 -8 -18 -8 8 -14 L 12 -98 Z', '#161E42', headTurnG);
  }

  // True 90° Side Face Silhouette (#FDFEFE) with smooth forehead, cute rounded protruding chibi nose on +X contour, & rounded chin!
  PA(
    'M -38 -118 C -10 -132 34 -126 45 -90 ' +
    'L 46 -64 ' +
    'C 52 -61 59 -56 59 -50 C 59 -44 52 -42 46 -41 ' +
    'C 47 -28 41 -16 24 -14 ' +
    'C 0 -12 -24 -18 -34 -44 Z',
    '#FDFEFE',
    headTurnG
  );

  // Sculpted Studio Side-Sweep Hair (#1F2855 — Seamless back skull cap + forward-swept pointed fringe past forehead + neat sideburn, ZERO boxy gap around ear!)
  if (isNadia) {
    PA(
      'M -68 -96 C -72 -144 -30 -162 14 -156 C 46 -152 64 -128 66 -96 ' +
      'C 54 -88 38 -84 14 -86 L 12 -24 C -16 -12 -58 -14 -74 -30 C -78 -56 -74 -76 -68 -96 Z',
      '#1F2855',
      headTurnG
    );
    // Seamless cheek-to-ear skin bridge + rounded ear + pointed sideburn lock
    PA('M -6 -70 L 18 -70 L 18 -26 L -6 -32 Z', '#FDFEFE', headTurnG);
    PA('M 3 -82 L 13 -82 L 10 -48 L 4 -50 Z', '#1F2855', headTurnG);
  } else {
    PA(
      'M -64 -92 C -68 -142 -24 -160 18 -153 C 48 -148 64 -126 71 -96 ' +
      'C 60 -85 46 -80 12 -82 ' +
      'L 10 -52 L -14 -20 ' +
      'C -42 -20 -62 -46 -64 -92 Z',
      '#1F2855',
      headTurnG
    );
    // Cheek-to-ear skin bridge + neat pointed sideburn lock in front of ear (matches Image 2 & Image 4!)
    PA('M -6 -72 L 18 -72 L 18 -26 L -8 -30 Z', '#FDFEFE', headTurnG);
    PA('M 1 -82 L 12 -82 L 9 -47 L 2 -50 Z', '#1F2855', headTurnG);
    // Studio hair crown sheen highlight
    PA('M -44 -128 C -16 -144 24 -142 48 -120 C 20 -132 -18 -132 -44 -128 Z', '#2C3D7A', headTurnG, { opacity: '0.52' });
  }

  // Side Chibi Ear nestled cleanly against hair back (#FDFEFE + inner contour)
  EL(-7, -54, 11.5, 14, '#FDFEFE', headTurnG);
  PA('M -10 -60 C -4 -60 -3 -48 -10 -48', 'none', headTurnG, {
    'data-keep-facial-detail': '1', stroke: '#C5D5E6', 'stroke-width': '2.4', 'stroke-linecap': 'round'
  });

  // Side-Profile Eye + Specular Highlight + Fill-Based Eyebrow positioned near front bridge (x = +30)
  const eyeX = 30.5, eyeY = -56.0;
  EL(eyeX, eyeY, 6.0, 10.4, '#1F2855', headTurnG);
  CI(eyeX + 2.2, eyeY - 3.4, 2.2, '#FFFFFF', headTurnG);
  PA('M 20 -70 Q 31 -76 41 -69 L 40 -65.5 Q 31 -71.5 21 -66.5 Z', '#1F2855', headTurnG);

  // 2-Stage Blinking Eyelids aligned to the side eye
  const lidHalfG = G({ opacity: '0', 'data-keep-facial-detail': '1' }, headTurnG);
  PA('M 22 -58 Q 30.5 -68 39 -58 Z', '#FDFEFE', lidHalfG);
  PA('M 22.5 -57.5 Q 30.5 -55 38.5 -57.5', 'none', lidHalfG, { stroke: '#1F2855', 'stroke-width': '3.0', 'stroke-linecap': 'round' });

  const lidG = G({ opacity: '0', 'data-keep-facial-detail': '1' }, headTurnG);
  EL(eyeX, eyeY, 8.5, 12.2, '#FDFEFE', lidG);
  PA('M 22.5 -56 L 38.5 -56', 'none', lidG, { stroke: '#1F2855', 'stroke-width': '3.4', 'stroke-linecap': 'round' });

  // Authentic Side-Profile Eyeglasses (Foreshortened front lens + straight temple arm resting onto ear!)
  if (wearingGlasses) {
    const glG = G({ 'data-keep-facial-detail': '1' }, headTurnG);
    R(20.5, -66.5, 23.5, 18.5, 'rgba(92,225,230,0.15)', 4.5, glG, { stroke: pal.gl, 'stroke-width': '2.6' });
    PA('M 44 -58.5 L 48.5 -56.5', 'none', glG, { stroke: pal.gl, 'stroke-width': '2.4', 'stroke-linecap': 'round' });
    PA('M 20.5 -57.5 L -9.5 -59.5', 'none', glG, { stroke: pal.gl, 'stroke-width': '2.5', 'stroke-linecap': 'round' });
  }

  // Side-Profile Mouth near front lower contour (supports Smile, Frown, Surprised Gasp, & 60Hz VO Talk!)
  const mouthG = G({ transform: 'translate(35.5, -30.5)', 'data-keep-facial-detail': '1' }, headTurnG);
  const smilePath = PA('M -8.5 -2.2 Q -1.0 3.5 6.8 -0.6 C 7.4 0.9 6.3 2.4 4.8 2.9 Q -1.5 5.6 -7.4 1.5 C -8.8 0.6 -9.2 -1.0 -8.5 -2.2 Z', '#1F2855', mouthG);
  const frownPath = PA('M -7.8 3.2 Q -0.5 -2.0 6.5 2.4 C 7.0 3.7 5.8 4.8 4.4 4.2 Q -0.8 1.2 -6.2 4.6 C -7.5 5.1 -8.4 4.2 -7.8 3.2 Z', '#1F2855', mouthG, { opacity: '0' });
  const gaspMouth = EL(2.0, 1.0, 4.2, 5.2, '#1F2855', mouthG, { opacity: '0' });
  const talkMouth = EL(1.8, 1.0, 5.6, 2.4, '#1F2855', mouthG, { opacity: '0' });
  const talkTongue = EL(1.6, 2.7, 3.4, 1.5, KK.CORAL_CRISIS, mouthG, { opacity: '0' });

  // Sweat drop group on side temple
  const sweatG = G({ opacity: '0', transform: 'translate(-2, -96)' }, headTurnG);
  PA('M 0 -14 C 8 -2 10 8 0 13 C -10 8 -8 -2 0 -14 Z', KK.CYAN_NEON, sweatG);
  CI(-2.5, 3, 2.5, KK.WHITE_PURE, sweatG, { opacity: '0.72' });

  // 4. Near Arm in front of torso, centered on side shoulder (x = -3, y = -124 — matching Image 4!)
  const lArmPack = buildSideArm(-3, -124, pal.sleeveNear, pal.cuff, true);

  const ch = {
    role,
    __role: role,
    __dir: dir,
    __isSideProfile: true,
    customRig: true,
    place,
    root,
    floorShadow,
    baseX: x,
    baseY: y,
    scale: sc,
    facing: dir,
    torso,
    head,
    faces: null,
    lidG,
    lidHalfG,
    __headTurnG: null,
    __mouth: { smilePath, frownPath, gaspMouth, talkMouth, talkTongue },
    __sweatG: sweatG,
    Larm: lArmPack.arm, Lfore: lArmPack.fore, Lhand: lArmPack.hand,
    Rarm: rArmPack.arm, Rfore: rArmPack.fore, Rhand: rArmPack.hand,
    Lthigh: nearLeg.thigh, Lshin: nearLeg.shin, Lfoot: nearLeg.foot,
    Rthigh: farLeg.thigh, Rshin: farLeg.shin, Rfoot: farLeg.foot,
    anim: { mode: 'idle', expr: 'normal', phaseOffset: role === 'raka' ? 0.0 : 1.35 }
  };
  return ch;
}

function animateSideProfileActor(ch, t, poseName = 'idle', isSpeaking = false) {
  if (!ch || !ch.__isSideProfile) return;
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const breath = Math.sin((t + ph) * 1.85);
  const sway = Math.cos((t + ph) * 1.15);

  let torsoTy = -188 - breath * 1.1;
  let torsoR = 1.2 + sway * 0.5;
  let headR = sway * 0.8 - breath * 0.4;
  // Note: in canonical +X-forward SVG (+Y down), negative arm/fore angle swings FORWARD (+X)!
  let lArmR = 8 + breath * 1.2, lForeR = -22 - breath * 1.4, lHandR = 0;
  let rArmR = -8 - breath * 1.2, rForeR = -18 + breath * 1.2, rHandR = 0;
  let lThighR = -2.0, lShinR = 2.0, rThighR = 2.5, rShinR = 1.5;

  if (poseName === 'pushCart') {
    torsoR = 5.5 + breath * 0.6;
    headR = -2.5 + sway * 0.7;
    lArmR = -40 + breath * 1.1;
    lForeR = -46 - breath * 1.2;
    rArmR = -48 - breath * 1.0;
    rForeR = -40 + breath * 1.1;
  } else if (poseName === 'walkSide') {
    // Classic opposite-phase 2D side walk arm swing (like Image 4!)
    const wSw = Math.sin((t + ph) * 7.8);
    torsoR = 2.8 + breath * 0.5;
    headR = -1.0 + sway * 0.6;
    lArmR = wSw * 28;
    lForeR = -26 + Math.min(0, wSw) * 14;
    rArmR = -wSw * 28;
    rForeR = -26 + Math.min(0, -wSw) * 14;
  } else if (poseName === 'pointRight' || poseName === 'pointLeft' || poseName === 'pointForward') {
    const g = Math.sin((t + ph) * 1.85);
    torsoR = 2.4 + breath * 0.5;
    headR = 1.4 + g * 0.8;
    lArmR = -62 + g * 1.8;
    lForeR = -18 + g * 2.0;
    rArmR = 12 - breath * 1.0;
    rForeR = -20;
  } else if (poseName === 'presentRight' || poseName === 'presentLeft' || poseName === 'presentForward') {
    const g = Math.sin((t + ph) * 1.75);
    torsoR = 2.0 + breath * 0.5;
    headR = 1.2 + g * 0.8;
    lArmR = -46 + g * 2.0;
    lForeR = -32 + g * 2.4;
    rArmR = -26 - g * 1.4;
    rForeR = -28;
  } else if (poseName === 'confused') {
    const scr = Math.sin((t + ph) * 2.2);
    torsoR = -2.2 + breath * 0.6;
    headR = -4.2 + scr * 1.5;
    // Near hand raises cleanly in side profile toward chin/temple in surprise!
    lArmR = -92 + scr * 2.2;
    lForeR = -68 - scr * 2.8;
    rArmR = 14;
    rForeR = -22;
  }

  ch.root.x = sway * 0.8; ch.root.y = 0; ch.root.apply();
  ch.Lthigh.r = lThighR; ch.Lthigh.apply();
  ch.Lshin.r = lShinR; ch.Lshin.apply();
  ch.Lfoot.r = -(lThighR + lShinR) * 0.35; ch.Lfoot.apply();
  ch.Rthigh.r = rThighR; ch.Rthigh.apply();
  ch.Rshin.r = rShinR; ch.Rshin.apply();
  ch.Rfoot.r = -(rThighR + rShinR) * 0.35; ch.Rfoot.apply();

  ch.torso.tx = 0; ch.torso.ty = torsoTy; ch.torso.r = torsoR; ch.torso.apply();
  ch.head.tx = -2; ch.head.ty = -142; ch.head.r = headR; ch.head.apply();

  ch.Larm.r = lArmR; ch.Larm.apply();
  ch.Lfore.r = lForeR; ch.Lfore.apply();
  ch.Lhand.r = lHandR; ch.Lhand.apply();
  ch.Rarm.r = rArmR; ch.Rarm.apply();
  ch.Rfore.r = rForeR; ch.Rfore.apply();
  ch.Rhand.r = rHandR; ch.Rhand.apply();

  const blinkCyc = (t + 0.65 + ph * 1.7) % 4.0;
  const isFullBlink = blinkCyc >= 3.80 && blinkCyc <= 3.88;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.76 && blinkCyc < 3.80) || (blinkCyc > 3.88 && blinkCyc <= 3.92));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// Pure 90-Degree Top-Down / Bird's-Eye Character Rig (Hair Crown, Shoulders, Open Pointing Hands, Long Floor Shadow — zero non-contextual devices!)
function drawTopDownActor(parent, x, y, sc = 1.0, role = 'raka', rotDeg = 0) {
  const wrap = G({
    transform: 'translate(' + x + ',' + y + ') rotate(' + rotDeg + ') scale(' + sc + ')',
    'data-is-char': '1',
    'data-self-tf': '1'
  }, parent);
  // Long 45-degree Kurzgesagt floor cast shadow
  EL(26, 32, 68, 44, 'rgba(4, 9, 24, 0.48)', wrap);
  const bodyCol = role === 'nadia' ? '#228B99' : '#1D627A';
  const sleeveCol = role === 'nadia' ? '#1B7783' : '#164D61';
  // Left & right arms viewed from ceiling (pure chibi #FDFEFE hands, zero generic clipboard/tablet)
  const lArmG = G({ transform: 'translate(-48, -4) rotate(-18)' }, wrap);
  R(-14, -46, 26, 54, sleeveCol, 13, lArmG);
  CI(-1, -50, 11, '#FDFEFE', lArmG);
  const rArmG = G({ transform: 'translate(48, -4) rotate(18)' }, wrap);
  R(-12, -52, 26, 58, sleeveCol, 13, rArmG);
  CI(1, -56, 11, '#FDFEFE', rArmG);
  // Broad top-down shoulders & collar V-neck
  R(-58, -28, 116, 56, bodyCol, 28, wrap);
  PA('M -22 -26 L 22 -26 L 0 -4 Z', role === 'raka' ? '#FFD166' : '#EFF8FB', wrap);
  // Top of head & sculpted hair crown + subtle eyewear bridge peeking forward
  if (role === 'raka') {
    R(-28, -44, 56, 8, '#2796A3', 4, wrap);
  } else {
    EL(0, 18, 36, 26, '#0C1633', wrap); // Nadia's back hair bun/flow
  }
  CI(0, -4, 36, '#0E1938', wrap);
  PA('M -26 -18 C -12 -32 16 -32 28 -16 C 14 -22 -12 -22 -26 -18 Z', '#1D3368', wrap, { opacity: '0.65' });
  return {
    wrap, lArmG, rArmG,
    setPose(nx, ny, deg, rPoint = 0, walkBob = 0) {
      const s = sc * (1 + walkBob * 0.03);
      wrap.setAttribute('transform', 'translate(' + nx.toFixed(1) + ',' + ny.toFixed(1) + ') rotate(' + deg.toFixed(1) + ') scale(' + s.toFixed(3) + ')');
      rArmG.setAttribute('transform', 'translate(48, -4) rotate(' + (16 - rPoint * 28).toFixed(1) + ') translate(0,' + (-rPoint * 12).toFixed(1) + ')');
    }
  };
}

// True 30-Degree Isometric 3D Extruded Block Helper (Top, Left, Right Shaded Faces — 0% Stroke!)
function isoPt(u, v, ox = 960, oy = 520, z = 0) {
  return [ox + (u - v) * 0.866, oy + (u + v) * 0.50 - z];
}
function drawIsoBox(parent, ox, oy, u0, v0, du, dv, h, topCol, leftCol, rightCol) {
  const g = G({ 'data-is-char': '1' }, parent);
  const p00 = isoPt(u0, v0, ox, oy, 0);
  const p10 = isoPt(u0 + du, v0, ox, oy, 0);
  const p11 = isoPt(u0 + du, v0 + dv, ox, oy, 0);
  const p01 = isoPt(u0, v0 + dv, ox, oy, 0);
  const t00 = isoPt(u0, v0, ox, oy, h);
  const t10 = isoPt(u0 + du, v0, ox, oy, h);
  const t11 = isoPt(u0 + du, v0 + dv, ox, oy, h);
  const t01 = isoPt(u0, v0 + dv, ox, oy, h);
  // Left-front face (u0..u0+du at v0+dv? In screen space, bottom-most vertex is p11!)
  PA(`M ${t01[0].toFixed(1)} ${t01[1].toFixed(1)} L ${t11[0].toFixed(1)} ${t11[1].toFixed(1)} L ${p11[0].toFixed(1)} ${p11[1].toFixed(1)} L ${p01[0].toFixed(1)} ${p01[1].toFixed(1)} Z`, leftCol, g);
  PA(`M ${t11[0].toFixed(1)} ${t11[1].toFixed(1)} L ${t10[0].toFixed(1)} ${t10[1].toFixed(1)} L ${p10[0].toFixed(1)} ${p10[1].toFixed(1)} L ${p11[0].toFixed(1)} ${p11[1].toFixed(1)} Z`, rightCol, g);
  PA(`M ${t00[0].toFixed(1)} ${t00[1].toFixed(1)} L ${t10[0].toFixed(1)} ${t10[1].toFixed(1)} L ${t11[0].toFixed(1)} ${t11[1].toFixed(1)} L ${t01[0].toFixed(1)} ${t01[1].toFixed(1)} Z`, topCol, g);
  return { g, centerTop: isoPt(u0 + du * 0.5, v0 + dv * 0.5, ox, oy, h) };
}

