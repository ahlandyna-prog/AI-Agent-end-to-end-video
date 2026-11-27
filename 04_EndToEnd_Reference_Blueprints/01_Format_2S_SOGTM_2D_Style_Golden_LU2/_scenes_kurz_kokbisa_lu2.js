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



/* ============================================================================
   4 ANTI-OVERLAPPING SPATIAL MANAGEMENT HELPERS
   1. Parenting & Null Objects (mkNullRig)
   2. Dynamic Spacing via Expressions (measurePillSpan, stackDynamicY, flowDynamicX)
   3. Track Matte & Masking (mkTrackMatte -> SVG <clipPath> Set Matte)
   4. Z-Space & Depth Sorting (mkZDepthRig -> Explicit Multiplane Parallax)
============================================================================ */
function mkNullRig(parent, x = 0, y = 0, sc = 1, rot = 0) {
  const g = G({ 'data-is-char': '1' }, parent);
  const rig = {
    el: g, x, y, sc, rot,
    set(nx, ny, nsc = rig.sc, nrot = rig.rot) {
      rig.x = nx; rig.y = ny; rig.sc = nsc; rig.rot = nrot;
      const rotPart = Math.abs(nrot) > 0.01 ? ' rotate(' + nrot.toFixed(2) + ')' : '';
      const scPart = Math.abs(nsc - 1) > 0.001 ? ' scale(' + nsc.toFixed(4) + ')' : '';
      g.setAttribute('transform', 'translate(' + nx.toFixed(1) + ',' + ny.toFixed(1) + ')' + rotPart + scPart);
      return rig;
    }
  };
  return rig.set(x, y, sc, rot);
}

function measurePillSpan(text, size = 24, padX = 24, hasIcon = false) {
  const str = String(text || '');
  const charFactor = size * 0.56;
  const iconExtra = hasIcon ? (size * 1.35 + 14) : 0;
  return Math.ceil(str.length * charFactor + padX * 2 + iconExtra);
}

// Dynamic vertical spacing expression: computes non-overlapping center Y for stacked items
function stackDynamicY(items, anchorBottomY, gap = 14) {
  let cursorBottom = anchorBottomY;
  return items.map((it) => {
    const h = it.h || 54;
    const cy = cursorBottom - h / 2;
    const topY = cursorBottom - h;
    cursorBottom = topY - gap;
    return { ...it, cy, topY, bottomY: topY + h, h };
  });
}

// Dynamic horizontal spacing expression: computes non-overlapping center X for side-by-side items
function flowDynamicX(items, startLeftX, gap = 18) {
  let cursorLeft = startLeftX;
  return items.map((it) => {
    const w = it.w || measurePillSpan(it.text || '', it.size || 24, it.padX || 24, !!it.icon);
    const cx = cursorLeft + w / 2;
    const rightX = cursorLeft + w;
    cursorLeft = rightX + gap;
    return { ...it, cx, leftX: cx - w / 2, rightX, w };
  });
}

function mkTrackMatte(defsParent, clipId, x, y, w, h, rx = 18, hostParent = null) {
  const cp = N('clipPath', { id: clipId }, defsParent);
  N('rect', { x: String(x), y: String(y), width: String(w), height: String(h), rx: String(rx) }, cp);
  const matteG = hostParent ? G({ 'clip-path': 'url(#' + clipId + ')', 'data-is-char': '1' }, hostParent) : null;
  return { clipPathEl: cp, matteG, bounds: { x, y, w, h, rx } };
}

function mkZDepthRig(parent, planeDefs = [
  { key: 'zSkyFar', factor: -0.10 },
  { key: 'zCityMid', factor: -0.05 },
  { key: 'zStreetBack', factor: -0.02 },
  { key: 'zActorHero', factor: 0.00 },
  { key: 'zUiOverlay', factor: 0.025 },
  { key: 'zGlassFg', factor: 0.05 }
]) {
  const planes = {};
  for (const pd of planeDefs) {
    planes[pd.key] = { el: G({ 'data-is-char': '1', 'data-z-factor': String(pd.factor) }, parent), factor: pd.factor };
  }
  return {
    planes,
    applyParallax(camOffsetX = 0, camOffsetY = 0) {
      for (const k in planes) {
        const pl = planes[k];
        if (Math.abs(pl.factor) < 0.0005) continue;
        const dx = camOffsetX * pl.factor;
        const dy = camOffsetY * pl.factor * 0.45;
        pl.el.setAttribute('transform', 'translate(' + dx.toFixed(2) + ',' + dy.toFixed(2) + ')');
      }
    }
  };
}

// Global Alpine Expedition Jacket Helper for Raka Continuity Across B01..B17
function applyAlpineJacket(charObj, withPack = false) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  let rationGlow = null;
  let packBackG = null;
  let packStrapsG = null;
  if (withPack) {
    packBackG = G({ transform: 'translate(-56, -138)' }, null);
    tEl.insertBefore(packBackG, tEl.firstChild);
    R(-28, -22, 68, 22, '#22A6B3', 11, packBackG);
    CI(-24, -11, 8, '#14626D', packBackG);
    R(-36, -6, 82, 122, '#C93B4B', 22, packBackG);
    R(-44, 24, 16, 68, '#9E2836', 8, packBackG);
    PA('M -36 14 C -36 -22 46 -22 46 14 L 42 28 L -32 28 Z', KK.GOLD_WARM, packBackG);
    R(-26, 36, 56, 58, '#102048', 12, packBackG);
    rationGlow = G({ opacity: '0' }, packBackG);
    CI(2, 64, 48, 'url(#kkHaloGold)', rationGlow);
    R(-19, 48, 11, 32, KK.MINT_VIVID, 4, rationGlow);
    R(-4, 48, 11, 32, KK.CYAN_NEON, 4, rationGlow);
    R(11, 48, 11, 32, KK.GOLD_WARM, 4, rationGlow);
    CI(2, 22, 18, KK.MINT_DEEP, rationGlow);
    PA('M -6 22 L -1 28 L 11 15', 'none', rationGlow, { 'data-keep-facial-detail': '1', stroke: '#FFFFFF', 'stroke-width': '4.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  }

  // Insert jacketFrontG BEFORE front arm (Larm.el) and head.el so Raka's front arm & hand are NEVER covered by his jacket!
  const jacketFrontG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) {
    tEl.insertBefore(jacketFrontG, frontRef);
    if ((charObj.__holdsPhoneShowR || charObj.__holdsPhoneR) && charObj.Rarm && charObj.Rarm.el && charObj.Rarm.el.parentNode === tEl && charObj.head && charObj.head.el) {
      tEl.insertBefore(charObj.Rarm.el, charObj.head.el);
    }
  } else {
    tEl.appendChild(jacketFrontG);
  }

  PA('M -46 -142 C -58 -134 -62 -96 -65 -44 L -68 6 C -32 15 32 15 68 6 L 62 -44 C 59 -96 55 -134 44 -142 Z', '#17546B', jacketFrontG);
  PA('M -22 -146 L 26 -146 L 30 -122 L -18 -122 Z', KK.AMBER_HOT, jacketFrontG);
  R(4, -142, 8, 148, KK.GOLD_WARM, 4, jacketFrontG);
  if (withPack) {
    packStrapsG = G({}, jacketFrontG);
    PA('M -34 -140 L -18 -140 L -10 -22 L -26 -22 Z', '#0E1C3D', packStrapsG);
    PA('M 24 -140 L 38 -140 L 34 -22 L 20 -22 Z', '#0E1C3D', packStrapsG);
    R(-22, -84, 54, 10, '#0E1C3D', 4, packStrapsG);
    R(0, -86, 14, 14, KK.GOLD_WARM, 4, packStrapsG);
  }
  // Distinct dark rear sleeve (#124254) vs crisp lighter front sleeve (#267F9E) for unmistakable arm depth separation!
  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? '#124254' : '#267F9E';
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? '#124254' : '#267F9E';
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
    if (idx === 1 && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.parentNode === forePart.el) {
      const cuffBand = R(-18, 42, 36, 9, KK.GOLD_WARM, 4, null);
      forePart.el.insertBefore(cuffBand, charObj.Lhand.el);
    }
  });
  charObj.__packParts = { packBackG, packStrapsG, rationGlow };
  return rationGlow;
}

// Authentic Studio Chibi 3/4 Turnaround Rig Modifier (100% Main Character Design DNA: #tpl-boy/girl-normal head, 2 foreshortened 3/4 eyes, noseless mochi face, 3/4 foreshortened torso & shifted zipper/collar, overlapping 3/4 flared legs & directional chunky pod shoes!)
function applyStudioThreeQuarterTurnaround(ch, role = 'raka', facing = 1) {
  if (!ch || !ch.torso || !ch.torso.el || !ch.root || !ch.root.el) return ch;
  const dir = facing >= 0 ? 1 : -1;
  const rootEl = ch.root.el;
  const tEl = ch.torso.el;
  ch.__isThreeQuarter = true;
  ch.__tqDir = dir;

  // 1. Overlap flared chibi legs in 3/4 depth (near leg in front at -13*dir, far leg behind at +14*dir) + directional chunky pod shoes
  const nearThigh = dir >= 0 ? ch.Lthigh : ch.Rthigh;
  const farThigh  = dir >= 0 ? ch.Rthigh : ch.Lthigh;
  const nearFoot  = dir >= 0 ? ch.Lfoot  : ch.Rfoot;
  const farFoot   = dir >= 0 ? ch.Rfoot  : ch.Lfoot;

  if (farThigh && nearThigh && farThigh.el && nearThigh.el && farThigh.el.parentNode === rootEl) {
    farThigh.bx = 14 * dir; farThigh.apply();
    nearThigh.bx = -13 * dir; nearThigh.apply();
    // Ensure far leg renders behind near leg, and both stay behind torso
    rootEl.insertBefore(farThigh.el, tEl);
    rootEl.insertBefore(nearThigh.el, tEl);
  }
  [farFoot, nearFoot].forEach((ft, idx) => {
    if (!ft || !ft.el) return;
    const shoeCol = idx === 0 ? '#080E22' : '#0E1632';
    while (ft.el.firstChild) ft.el.removeChild(ft.el.firstChild);
    // Authentic studio chunky rounded chibi pod shoe shifted slightly toward facing direction (+dir)
    const toeX = 36 * dir, heelX = -27 * dir;
    const minX = Math.min(toeX, heelX), maxX = Math.max(toeX, heelX);
    PA(
      'M ' + minX + ' -17 L ' + maxX + ' -17 C ' + (maxX + 4) + ' 8 ' + (maxX - 6) + ' 29 ' + ((minX + maxX) * 0.5 + 4 * dir) + ' 29 C ' + (minX + 6) + ' 29 ' + (minX - 4) + ' 8 ' + minX + ' -17 Z',
      shoeCol,
      ft.el
    );
  });

  // 2. Foreshorten Studio Chibi Torso to 3/4 width (-46..+54 * dir) & shift collar/zipper +15px toward facing direction!
  // Hide wide 0° front torso shapes while keeping arms & head intact
  const keepNodes = new Set([
    ch.Larm && ch.Larm.el,
    ch.Rarm && ch.Rarm.el,
    ch.head && ch.head.el
  ]);
  Array.from(tEl.children).forEach((node) => {
    if (!keepNodes.has(node)) node.setAttribute('display', 'none');
  });

  const nearArm = dir >= 0 ? ch.Larm : ch.Rarm;
  const farArm  = dir >= 0 ? ch.Rarm : ch.Larm;
  const nearFore = dir >= 0 ? ch.Lfore : ch.Rfore;
  const farFore  = dir >= 0 ? ch.Rfore : ch.Lfore;
  const nearHand = dir >= 0 ? ch.Lhand : ch.Rhand;

  // Position far arm BEHIND 3/4 torso (+22*dir) and near arm IN FRONT of 3/4 torso (-22*dir)
  if (farArm && farArm.el) {
    farArm.bx = 22 * dir; farArm.by = -126; farArm.apply();
    tEl.insertBefore(farArm.el, tEl.firstChild);
  }
  const tqBodyG = G({}, null);
  if (nearArm && nearArm.el && nearArm.el.parentNode === tEl) {
    nearArm.bx = -22 * dir; nearArm.by = -126; nearArm.apply();
    tEl.insertBefore(tqBodyG, nearArm.el);
  } else {
    tEl.appendChild(tqBodyG);
  }

  // Build 3/4 foreshortened studio garment inside tqBodyG (mirrored cleanly by dir)
  const bodyFlipG = G({ transform: dir < 0 ? 'scale(-1, 1)' : 'scale(1, 1)' }, tqBodyG);
  if (role === 'raka') {
    // Raka's signature Teal/Amber/Gold Alpine Jacket in authentic 3/4 studio chibi proportion!
    PA('M -38 -142 C -48 -134 -52 -96 -54 -44 L -56 6 C -22 15 28 15 56 6 L 54 -44 C 52 -96 47 -134 36 -142 Z', '#17546B', bodyFlipG);
    PA('M -38 -142 C -48 -134 -52 -96 -54 -44 L -56 6 L -22 10 L -20 -142 Z', '#124254', bodyFlipG, { opacity: '0.55' });
    // Amber stand collar & gold zipper shifted +16px toward facing side (+X)!
    PA('M -6 -146 L 36 -146 L 40 -122 L -2 -122 Z', KK.AMBER_HOT, bodyFlipG);
    R(15, -142, 8, 148, KK.GOLD_WARM, 4, bodyFlipG);
    // Sleeve color & gold cuff continuity with B01..B17
    [farArm, nearArm].forEach((ap, idx) => {
      if (!ap || !ap.el) return;
      const col = idx === 0 ? '#124254' : '#267F9E';
      ap.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if ((ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) || (ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p))) return;
        p.setAttribute('fill', col);
      });
    });
    if (nearFore && nearFore.el && nearHand && nearHand.el && nearHand.el.parentNode === nearFore.el) {
      const cuffBand = R(-18, 42, 36, 9, KK.GOLD_WARM, 4, null);
      nearFore.el.insertBefore(cuffBand, nearHand.el);
    }
  } else {
    // Staff / Rival's Slate Studio Sweater in authentic 3/4 studio chibi proportion!
    const mainCol = role === 'nadia' ? '#228B99' : '#5D708A';
    const backCol = role === 'nadia' ? '#196E79' : '#495A70';
    PA('M -38 -142 C -48 -134 -52 -96 -54 -42 L -56 8 C -22 17 28 17 56 8 L 54 -42 C 52 -96 47 -134 36 -142 Z', mainCol, bodyFlipG);
    PA('M -38 -142 C -48 -134 -52 -96 -54 -42 L -56 8 L -22 11 L -20 -142 Z', backCol, bodyFlipG, { opacity: '0.52' });
    // Soft V/Crew inner shirt collar shifted +14px toward facing side (+X)
    PA('M -2 -143 C 8 -127 24 -127 32 -143 Z', '#E8EEF5', bodyFlipG);
    [farArm, nearArm].forEach((ap, idx) => {
      if (!ap || !ap.el) return;
      const col = idx === 0 ? backCol : mainCol;
      ap.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if ((ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) || (ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p))) return;
        p.setAttribute('fill', col);
      });
    });
  }

  // 3. Keep authentic #tpl-boy/girl-normal Studio Head on top (pure rounded mushroom hair silhouette matching B01..B17!)
  if (ch.head && ch.head.el) {
    tEl.appendChild(ch.head.el);
    ch.head.bx = 4 * dir; ch.head.by = -142; ch.head.apply();
  }
  return ch;
}

function animateThreeQuarterActor(ch, t, poseName = 'idle', isSpeaking = false, stageStartT = 0) {
  if (!ch || !ch.__isThreeQuarter) return;
  const dir = ch.__tqDir || 1;
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const breath = Math.sin((t + ph) * 1.75);
  const sway = Math.cos((t + ph) * 1.10);

  if (poseName === 'pushCart') {
    // Both near & far studio chibi arms reach forward (+dir) cleanly to grip the cart push-bar!
    ch.root.x = sway * 0.6; ch.root.y = 0; ch.root.apply();
    ch.torso.tx = 0; ch.torso.ty = -192 - breath * 1.0; ch.torso.r = 4.2 * dir + breath * 0.45; ch.torso.apply();
    ch.head.tx = 4 * dir; ch.head.ty = -142; ch.head.r = -1.8 * dir + sway * 0.6; ch.head.apply();
    if (ch.__headTurnG) {
      ch.__headTurnG.setAttribute('transform', 'translate(' + ((ch.__baseGazeX || 0) + 1.5 * dir).toFixed(2) + ', -1.2)');
    }
    const nearArm  = dir >= 0 ? ch.Larm  : ch.Rarm;
    const nearFore = dir >= 0 ? ch.Lfore : ch.Rfore;
    const nearHand = dir >= 0 ? ch.Lhand : ch.Rhand;
    const farArm   = dir >= 0 ? ch.Rarm  : ch.Larm;
    const farFore  = dir >= 0 ? ch.Rfore : ch.Lfore;
    const farHand  = dir >= 0 ? ch.Rhand : ch.Lhand;

    // Note: in SVG (+Y down), negative rotation swings arm RIGHT (+X), positive swings arm LEFT (-X)!
    const swingFwd = -dir;
    nearArm.r  = swingFwd * 44 + breath * 1.0; nearArm.apply();
    nearFore.r = swingFwd * 44 - breath * 1.2; nearFore.apply();
    nearHand.r = 0; nearHand.apply();
    farArm.r   = swingFwd * 24 - breath * 1.0; farArm.apply();
    farFore.r  = swingFwd * 40 + breath * 1.1; farFore.apply();
    farHand.r  = 0; farHand.apply();

    const blinkCyc = (t + 0.65 + ph * 1.7) % 4.0;
    const isFullBlink = blinkCyc >= 3.80 && blinkCyc <= 3.88;
    const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.76 && blinkCyc < 3.80) || (blinkCyc > 3.88 && blinkCyc <= 3.92));
    if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
    if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');
    updateCharSpeech(ch, t, isSpeaking);
    return;
  }

  // Delegate standard poses (pointRight, presentRight, confused, idle) to main studio rig!
  animateSceneActor(ch, t, poseName, isSpeaking, stageStartT);
}

function mkKurzChar(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const isTqProfile = !!(opts && (opts.viewAngle === 'profile' || opts.viewAngle === 'three_quarter'));
  const effOpts = isTqProfile
    ? { ...opts, viewAngle: 'three_quarter', gazeTarget: facing >= 0 ? 'right_monitor' : 'left_audience', skipAutoAlpine: true }
    : opts;
  const ch = mkInsightChar(parent, x, y, sc, role, facing, {
    withTablet: !!effOpts.withTablet,
    withClipboard: !!effOpts.withClipboard,
    withPhone: !!effOpts.withPhone,
    glasses: effOpts.glasses !== undefined ? effOpts.glasses : (role === 'raka' || role === 'nadia'),
    ...effOpts
  });
  if (!ch || !ch.place) return ch;
  stripAllStrokes(ch.place);

  if (isTqProfile) {
    applyStudioThreeQuarterTurnaround(ch, role, facing);
  } else if (role === 'raka' && !opts.skipAutoAlpine) {
    ch.__packRationGlow = applyAlpineJacket(ch, !!opts.withPack);
  }

  if (ch.head && ch.head.el) {
    const sweatG = G({ opacity: '0', transform: 'translate(44, -92)' }, ch.head.el);
    PA('M 0 -14 C 8 -2 10 8 0 13 C -10 8 -8 -2 0 -14 Z', KK.CYAN_NEON, sweatG);
    CI(-2.5, 3, 2.5, KK.WHITE_PURE, sweatG, { opacity: '0.72' });
    ch.__sweatG = sweatG;
  }
  return ch;
}

function mkKurzSeatedActor(parent, seatX, floorY, sc, role, facing = 1, opts = {}) {
  const unit = mkSeatedWorkstationActor(parent, seatX, floorY, sc, role, facing, opts);
  if (unit && unit.unitG) stripAllStrokes(unit.unitG);
  if (unit && unit.ch && unit.ch.head && unit.ch.head.el) {
    const sweatG = G({ opacity: '0', transform: 'translate(44, -92)' }, unit.ch.head.el);
    PA('M 0 -14 C 8 -2 10 8 0 13 C -10 8 -8 -2 0 -14 Z', KK.CYAN_NEON, sweatG);
    CI(-2.5, 3, 2.5, KK.WHITE_PURE, sweatG, { opacity: '0.72' });
    unit.ch.__sweatG = sweatG;
  }
  return unit;
}

//Consistent 0.255 head scale: never switch to 0.270 alternate head templates (zero head-size pop!)
function setCharMoodFace(ch, mood = 'normal') {
  if (!ch) return;
  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  if (mood === 'sad' || mood === 'angry') {
    ch.__mouthGesture = { mode: 'frown', amt: 0.84 };
  } else if (mood === 'surprised') {
    ch.__mouthGesture = { mode: 'gasp', amt: 0.85 };
  } else {
    ch.__mouthGesture = null;
  }
}

function setCharSweatAndWobble(ch, lt, tStart, tEnd, baseX, baseY, sc) {
  if (!ch) return;
  const active = lt >= tStart && lt <= tEnd;
  if (ch.__sweatG) {
    if (!active) {
      ch.__sweatG.setAttribute('opacity', '0');
    } else {
      const cyc = ((lt - tStart) * 1.65) % 1;
      ch.__sweatG.setAttribute('opacity', Math.sin(cyc * Math.PI).toFixed(2));
      ch.__sweatG.setAttribute('transform', 'translate(46,' + (-98 + cyc * 24).toFixed(1) + ')');
    }
  }
  if (active && ch.place && baseX !== undefined) {
    const env = Math.sin(clamp01((lt - tStart) / Math.max(0.2, tEnd - tStart)) * Math.PI);
    const wobX = Math.sin(lt * 16) * 2.0 * env;
    const crouchY = 5 * env;
    setCharPosAndOpacity(ch, baseX + wobX, baseY + crouchY, 1, sc);
  } else if (ch.place && baseX !== undefined) {
    setCharPosAndOpacity(ch, baseX, baseY, 1, sc);
  }
}

// Smoothly damped walk cycle: supports both Front/3-4 rig AND True 90° Side-Profile Walk Cycle (Image 4 style)!
function animateCharWalkSegment(ch, t, x0, x1, yFloor, sc, tStart, walkDur, poseBefore, poseAfter, isSpeaking, stageStartT) {
  if (!ch) return;
  const evalActor = (pose) => {
    if (ch.__isThreeQuarter) animateThreeQuarterActor(ch, t, pose, isSpeaking, stageStartT);
    else if (ch.__isSideProfile) animateSideProfileActor(ch, t, pose, isSpeaking);
    else animateSceneActor(ch, t, pose, isSpeaking, stageStartT);
  };
  if (t <= tStart) {
    setCharPosAndOpacity(ch, x0, yFloor, 1, sc);
    evalActor(poseBefore);
  } else if (t < tStart + walkDur) {
    const dt = t - tStart;
    const rem = (tStart + walkDur) - t;
    const ramp = Math.min(0.32, walkDur * 0.25);
    const walkEnv = easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01(rem / ramp));
    const u = easeInOutCubic(clamp01(dt / walkDur));
    const curX = lerp(x0, x1, u);
    const stridePh = dt * 7.8;
    const bounceY = -Math.abs(Math.sin(stridePh)) * 7.0 * walkEnv;
    setCharPosAndOpacity(ch, curX, yFloor + bounceY, 1, sc);
    evalActor(u < 0.5 ? poseBefore : poseAfter);
    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
      const sw = Math.sin(stridePh) * (ch.__isSideProfile ? 23.0 : 19.5) * walkEnv;
      ch.Lthigh.r = lerp(ch.Lthigh.r || 0, sw, walkEnv); ch.Lthigh.apply();
      ch.Rthigh.r = lerp(ch.Rthigh.r || 0, -sw, walkEnv); ch.Rthigh.apply();
      // In side profile (+X forward), positive shin rotation bends knee naturally BACKWARD (-X heel lift)!
      if (ch.__isThreeQuarter) {
        const d = ch.__tqDir || 1;
        // Knee bends naturally backward (away from walking direction d): + angle when walking right (d=+1), - angle when walking left (d=-1)!
        const lKnee = d * Math.max(2, sw * d * 0.65 + (1 - Math.cos(stridePh)) * 4.5) * walkEnv;
        const rKnee = d * Math.max(2, -sw * d * 0.65 + (1 + Math.cos(stridePh)) * 4.5) * walkEnv;
        ch.Lshin.r = lerp(ch.Lshin.r || 0, lKnee, walkEnv); ch.Lshin.apply();
        ch.Rshin.r = lerp(ch.Rshin.r || 0, rKnee, walkEnv); ch.Rshin.apply();
        if (ch.Lfoot) { ch.Lfoot.r = -(ch.Lthigh.r + ch.Lshin.r) * 0.30; ch.Lfoot.apply(); }
        if (ch.Rfoot) { ch.Rfoot.r = -(ch.Rthigh.r + ch.Rshin.r) * 0.30; ch.Rfoot.apply(); }
      } else if (ch.__isSideProfile) {
        const lKnee = Math.max(2, sw * 0.72 + (1 - Math.cos(stridePh)) * 5.0) * walkEnv;
        const rKnee = Math.max(2, -sw * 0.72 + (1 + Math.cos(stridePh)) * 5.0) * walkEnv;
        ch.Lshin.r = lerp(ch.Lshin.r || 0, lKnee, walkEnv); ch.Lshin.apply();
        ch.Rshin.r = lerp(ch.Rshin.r || 0, rKnee, walkEnv); ch.Rshin.apply();
        if (ch.Lfoot) { ch.Lfoot.r = -(ch.Lthigh.r + ch.Lshin.r) * 0.32; ch.Lfoot.apply(); }
        if (ch.Rfoot) { ch.Rfoot.r = -(ch.Rthigh.r + ch.Rshin.r) * 0.32; ch.Rfoot.apply(); }
      } else {
        ch.Lshin.r = lerp(ch.Lshin.r || 0, Math.max(0, -sw * 0.62), walkEnv); ch.Lshin.apply();
        ch.Rshin.r = lerp(ch.Rshin.r || 0, Math.max(0, sw * 0.62), walkEnv); ch.Rshin.apply();
      }
    }
  } else {
    setCharPosAndOpacity(ch, x1, yFloor, 1, sc);
    evalActor(poseAfter);
  }
}

function drawEnvTable(parent, x, floorY, w = 280, h = 136, topCol = KK.WOOD_WARM, bodyCol = KK.SLATE_DESK) {
  const g = G({ transform: 'translate(' + x + ',' + (floorY - h) + ')', 'data-is-char': '1' }, parent);
  const hw = w / 2;
  EL(0, h, hw * 0.92, 10, 'rgba(6,12,28,0.34)', g);
  R(-hw + 20, 18, 18, h - 18, '#0F1B3D', 5, g);
  R(hw - 38, 18, 18, h - 18, '#0F1B3D', 5, g);
  R(-hw + 32, 22, w - 64, h - 48, bodyCol, 12, g);
  R(-hw, 0, w, 22, topCol, 9, g);
  R(-hw + 8, 4, w - 16, 5, 'rgba(255,255,255,0.16)', 3, g);
  return { g, topY: floorY - h };
}

function drawCoffeeMugProp(parent, x, y, mugCol = KK.AMBER_HOT, tStart = 0, tEnd = 999) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', 'data-is-char': '1' }, parent);
  EL(0, 2, 18, 4, 'rgba(6,12,28,0.28)', g);
  R(-13, -28, 26, 28, mugCol, 6, g);
  R(10, -22, 9, 14, mugCol, 4, g);
  R(12, -19, 5, 8, KK.NAVY_DEEP, 2, g);
  R(-11, -26, 22, 4, '#FFF3D6', 2, g);
  fxSteamWisps(parent, x, y - 30, tStart, tEnd, 'rgba(255,244,214,0.62)', 0.55);
  return g;
}

function drawStackOfFolders(parent, x, y, count = 5, colA = KK.CORAL_CRISIS, colB = '#D93B5A') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', 'data-is-char': '1' }, parent);
  for (let i = 0; i < count; i++) {
    const oy = -i * 13;
    const ox = ((i % 3) - 1) * 5;
    R(-42 + ox, oy - 12, 84, 12, i % 2 === 0 ? colA : colB, 4, g);
    R(-30 + ox, oy - 10, 46, 3, '#FFE3E8', 1.5, g);
  }
  return g;
}

// Panoramic 3-Plane World Builder (covers x = -1600 .. 5800 seamlessly with zero hard wall seams!)
function buildKurzKokBisaWorld(stage, theme = 'cyan_command', opts = {}) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const floorY = opts.horizonY !== undefined ? opts.horizonY : 796;

  Array.from(stage.root.children).forEach((ch) => {
    if (ch.tagName && (ch.tagName.toLowerCase() === 'rect' || ch.tagName.toLowerCase() === 'ellipse')) {
      ch.setAttribute('display', 'none');
    }
  });
  Array.from(bgMid.children).forEach((ch) => ch.setAttribute('display', 'none'));

  const skyMap = {
    alpine_dawn: 'url(#kkSkyAlpine)',
    daylight_office: 'url(#kkSkyDaylight)',
    boardroom_daylight: 'url(#kkSkyBoardroom)',
    cyan_command: 'url(#kkSkyCyan)',
    crisis_alert: 'url(#kkSkyCrisis)',
    night_radar: 'url(#kkSkyRadar)',
    warm_sunset: 'url(#kkSkyAlpine)'
  };
  const floorMap = {
    alpine_dawn: 'url(#kkFloorAlpine)',
    daylight_office: 'url(#kkFloorDaylight)',
    boardroom_daylight: 'url(#kkFloorSunset)',
    cyan_command: 'url(#kkFloorCyan)',
    crisis_alert: 'url(#kkFloorCrisis)',
    night_radar: 'url(#kkFloorCyan)',
    warm_sunset: 'url(#kkFloorAlpine)'
  };

  R(-1600, opts.tallSky ? -2100 : -900, 7400, opts.tallSky ? 3800 : 2600, skyMap[theme] || skyMap.cyan_command, 0, bgFar);

  if (theme === 'alpine_dawn') {
    EL(1480, 720, 1080, 380, 'url(#kkHaloGold)', bgFar, { opacity: '0.72' });
    EL(2960, 690, 1180, 380, 'url(#kkHaloGold)', bgFar, { opacity: '0.70' });
    CI(1620, 205, 175, 'url(#kkHaloGold)', bgFar, { opacity: '0.70' });
    CI(1620, 205, 68, '#FFE8A3', bgFar, { opacity: '0.90' });
    CI(3180, 200, 175, 'url(#kkHaloGold)', bgFar, { opacity: '0.68' });
    CI(3180, 200, 66, '#FFE8A3', bgFar, { opacity: '0.88' });
    PA('M -820 805 L 120 235 L 780 805 Z', '#1D4C6D', bgFar);
    PA('M 120 235 L 780 805 L 480 805 Z', '#296A8B', bgFar);
    PA('M 460 805 L 1140 185 L 1860 805 Z', '#21597C', bgFar);
    PA('M 1140 185 L 1860 805 L 1450 805 Z', '#32829A', bgFar);
    PA('M 1420 805 L 2080 245 L 2740 805 Z', '#1B4968', bgFar);
    PA('M 2080 245 L 2740 805 L 2390 805 Z', '#2D758F', bgFar);
    PA('M 2360 805 L 3040 215 L 3760 805 Z', '#1E5273', bgFar);
    PA('M 3040 215 L 3760 805 L 3390 805 Z', '#2E7791', bgFar);
    PA('M 3320 805 L 3960 250 L 4620 805 Z', '#1A4867', bgFar);
    PA('M 1030 282 L 1140 185 L 1250 282 L 1185 314 L 1095 296 Z', '#FFF3D6', bgFar, { opacity: '0.86' });
    PA('M 2935 305 L 3040 215 L 3145 305 L 3085 332 L 2995 318 Z', '#FFF3D6', bgFar, { opacity: '0.82' });
    [[-120, 796, 1.15], [105, 796, 1.02], [2280, 796, 1.05], [2510, 796, 0.90], [3440, 796, 1.14], [3680, 796, 0.96]].forEach(([px, py, ps]) => {
      const pg = G({ transform: 'translate(' + px + ',' + py + ') scale(' + ps + ')' }, bgMid);
      R(-8, -48, 16, 52, '#10253A', 5, pg);
      PA('M -44 -38 L 0 -142 L 44 -38 Z', '#1E6F72', pg);
      PA('M -34 -82 L 0 -168 L 34 -82 Z', '#29948E', pg);
    });
    fxAmbientMotes(bgMid, 16, KK.GOLD_WARM, '#DFFBFF');
  } else if (theme === 'daylight_office') {
    for (let wx = -420; wx <= 4480; wx += 490) {
      R(wx, 85, 380, 560, '#78B9CE', 18, bgFar, { opacity: '0.25' });
      R(wx + 18, 105, 344, 240, '#A6E1EE', 12, bgFar, { opacity: '0.19' });
      R(wx + 425, 55, 32, 780, '#1B3B59', 6, bgMid, { opacity: '0.42' });
    }
    R(-900, 375, 5800, 12, '#1F4466', 4, bgMid, { opacity: '0.36' });
    fxAmbientMotes(bgMid, 12, '#E8FCFF', KK.GOLD_WARM);
  } else if (theme === 'boardroom_daylight') {
    for (let wx = -400; wx <= 4370; wx += 530) {
      R(wx, 80, 430, 590, '#8AC2D4', 18, bgFar, { opacity: '0.24' });
      R(wx + 40, 320, 110, 350, '#23476B', 8, bgFar, { opacity: '0.24' });
      R(wx + 185, 260, 130, 410, '#2B567E', 8, bgFar, { opacity: '0.21' });
      R(wx + 465, 50, 36, 790, '#1A3554', 6, bgMid, { opacity: '0.46' });
    }
    EL(1460, 650, 860, 290, 'url(#kkHaloGold)', bgFar, { opacity: '0.46' });
    fxAmbientMotes(bgMid, 10, KK.GOLD_WARM, '#E8FAFF');
  } else if (theme === 'crisis_alert') {
    EL(960, 430, 860, 360, 'url(#kkHaloCoral)', bgFar, { opacity: '0.64' });
    EL(2700, 430, 860, 360, 'url(#kkHaloCyan)', bgFar, { opacity: '0.40' });
    for (let i = -2; i <= 15; i++) {
      const bx = -140 + i * 305;
      R(bx, 130 + (Math.abs(i) % 2) * 56, 156, 720, '#260E2E', 16, bgFar, { opacity: '0.54' });
      R(bx + 26, 182 + (Math.abs(i) % 2) * 56, 104, 12, i > 6 ? KK.CYAN_SOFT : KK.CORAL_CRISIS, 6, bgMid, { opacity: '0.22' });
    }
    for (let cx = 80; cx <= 4280; cx += 580) {
      R(cx - 26, 60, 52, 795, '#1D0C26', 8, bgMid, { opacity: '0.48' });
    }
    fxAmbientMotes(bgMid, 12, KK.CORAL_CRISIS, KK.AMBER_HOT);
  } else if (theme === 'night_radar') {
    EL(960, 460, 920, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.44' });
    EL(2560, 460, 920, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.38' });
    for (let i = 0; i < 64; i++) {
      CI(-360 + (i * 97) % 4800, 40 + (i * 53) % 460, 2 + (i % 3), '#E8FAFF', bgFar, { opacity: '0.50' });
    }
    for (let rx = -320; rx <= 4320; rx += 500) {
      R(rx - 14, 520, 28, 345, '#0B1C42', 8, bgMid, { opacity: '0.50' });
    }
    R(-900, 520, 5800, 10, '#143063', 5, bgMid, { opacity: '0.48' });
    fxAmbientMotes(bgMid, 14, KK.CYAN_NEON, KK.WHITE_PURE);
  } else if (theme === 'warm_sunset') {
    EL(960, 650, 1180, 410, 'url(#kkHaloGold)', bgFar, { opacity: '0.78' });
    CI(1480, 235, 165, 'url(#kkHaloGold)', bgFar, { opacity: '0.72' });
    CI(1480, 235, 62, '#FFE8A3', bgFar, { opacity: '0.90' });
    PA('M -320 820 L 280 340 L 880 820 Z', '#21597C', bgFar, { opacity: '0.68' });
    PA('M 1040 820 L 1620 310 L 2240 820 Z', '#296A8B', bgFar, { opacity: '0.68' });
    [[-80, 420, 145], [140, 370, 140], [340, 330, 155], [1390, 350, 155], [1615, 390, 145], [1840, 360, 160]].forEach(([bx, by, bw]) => {
      R(bx, by, bw, 820 - by, '#1D4B68', 12, bgFar, { opacity: '0.52' });
    });
    fxAmbientMotes(bgMid, 14, KK.GOLD_WARM, '#FFF3D6');
  } else {
    EL(960, 450, 960, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.52' });
    EL(2640, 450, 960, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.42' });
    for (let i = -2; i <= 16; i++) {
      const bx = -140 + i * 285;
      const by = 175 + (Math.abs(i) % 3) * 28;
      const bw = 142;
      R(bx, by, bw, 850 - by, '#112757', 14, bgFar, { opacity: '0.52' });
      R(bx + 24, by + 34, bw - 48, 10, i % 2 ? KK.CYAN_SOFT : KK.GOLD_WARM, 5, bgMid, { opacity: '0.22' });
    }
    for (let px = 70; px <= 4390; px += 540) {
      R(px - 20, 65, 40, 795, '#0D1E45', 8, bgMid, { opacity: '0.44' });
      R(px - 4, 110, 8, 680, KK.CYAN_SOFT, 4, bgMid, { opacity: '0.14' });
    }
    fxAmbientMotes(bgMid, 12, KK.CYAN_NEON, KK.MINT_VIVID);
  }

  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
  R(-1600, floorY, 7400, Math.max(720, 1850 - floorY), floorMap[theme] || floorMap.cyan_command, 0, floorG);
  const rimCol = theme === 'crisis_alert' ? KK.CORAL_CRISIS : (theme === 'warm_sunset' || theme === 'alpine_dawn' ? KK.GOLD_WARM : KK.CYAN_SOFT);
  if (!opts.noFloorRim) {
    R(-1600, floorY - 2, 7400, 5, rimCol, 0, floorG, { opacity: '0.62' });
    EL(960, floorY + 16, 820, 24, theme === 'crisis_alert' ? 'url(#kkHaloCoral)' : (theme === 'warm_sunset' ? 'url(#kkHaloGold)' : 'url(#kkHaloCyan)'), floorG);
  }

  if (theme !== 'alpine_dawn' && !opts.customFg) {
    PA('M -280 1160 C -210 860 -40 830 85 1160 Z', '#050B1D', fgBokeh, { opacity: '0.50', filter: 'url(#kkFgBlur)' });
    PA('M 1835 1160 C 1960 830 2130 860 2200 1160 Z', '#050B1D', fgBokeh, { opacity: '0.50', filter: 'url(#kkFgBlur)' });
    CI(-40, 120, 68, rimCol, fgBokeh, { opacity: '0.20', filter: 'url(#kkFgBlur)' });
    CI(1960, 135, 74, KK.CYAN_SOFT, fgBokeh, { opacity: '0.16', filter: 'url(#kkFgBlur)' });
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

/* ============================================================================
   B01 · 00:00.00–00:23.70 · Opening: Cek ransel pendaki (3.50s Dramatic Intro Hook!)
   - 3.50s silent dramatic mountain-climbing visual hook BEFORE Opening VO begins
     (mouth 100% closed during lt < 3.50s), open backpack ration check icon,
     smooth slip & crampon boot morph (zero 1-frame position jump), ridge wipe ->
     Summit Overlook where ONE continuous Raka & ONE continuous Nadia look inward
     at open backpack ("menoleh ke dalam") then peer forward with binoculars
     ("menoleh ke depan"), and 6 stepping stones form the corner Stepper!
============================================================================ */
{
  const B = 0.0;
  const P = 3.50;
  const V = B + P;
  const s = createStage('b01_alpine_expedition_morph', B, B + 30.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn');

  PA('M -320 1180 L -160 885 L -25 940 L 95 1180 Z', '#050E1E', env.fgBokeh, { opacity: '0.52' });
  // Foreground pine-ridge silhouette wipe between Cliff (Act 1) & Summit Overlook (Act 2)
  PA('M 1135 1220 L 1195 180 L 1265 180 L 1325 1220 Z', '#040C1A', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1085 680 L 1230 120 L 1375 680 Z', '#061528', env.fgBokeh, { opacity: '0.62', filter: 'url(#kkFgHeavyBlur)' });
  CI(-40, 120, 68, KK.GOLD_WARM, env.fgBokeh, { opacity: '0.20' });

  const cliffWorldG = G({ 'data-is-char': '1' }, env.hero);
  R(-1360, 775, 2940, 680, '#07192C', 0, cliffWorldG);
  EL(340, 910, 960, 165, 'url(#kkHaloCyan)', cliffWorldG, { opacity: '0.34' });
  EL(940, 880, 760, 150, 'url(#kkHaloGold)', cliffWorldG, { opacity: '0.38' });

  const mistBands = [
    { bx: 80, by: 865, rx: 340, ry: 48, col: '#1A4B6A', op: 0.62, sp: 22, ph: 0.2 },
    { bx: 480, by: 910, rx: 410, ry: 56, col: '#286986', op: 0.50, sp: -26, ph: 1.4 },
    { bx: 230, by: 838, rx: 280, ry: 34, col: '#C4F3FF', op: 0.22, sp: 32, ph: 2.5 },
    { bx: 780, by: 855, rx: 330, ry: 38, col: '#FFF2D6', op: 0.22, sp: -24, ph: 0.9 }
  ].map((m) => ({ ...m, el: EL(m.bx, m.by, m.rx, m.ry, m.col, cliffWorldG, { opacity: String(m.op) }) }));

  // Wide Rest-Stop Trail Terrace at y = 590 (x = 556..920) so Raka can sit comfortably, set his pack down, and lift his front boot with 0% overlap!
  PA('M -420 1320 L -420 980 L -60 895 L 115 832 L 215 782 L 342 782 L 398 696 L 526 696 L 556 590 L 920 590 L 972 482 L 1078 482 L 1138 368 L 1485 368 L 1485 1320 Z', '#102C43', cliffWorldG);
  PA('M 215 782 L 342 782 L 245 965 L 45 1180 L -95 1180 L 115 832 Z', '#1D4D6E', cliffWorldG);
  PA('M 398 696 L 526 696 L 420 920 L 230 1180 L 75 1180 L 342 782 Z', '#245E82', cliffWorldG);
  PA('M 556 590 L 920 590 L 785 865 L 410 1180 L 245 1180 L 526 696 Z', '#1A4563', cliffWorldG);
  PA('M 972 482 L 1078 482 L 965 795 L 680 1180 L 510 1180 L 920 590 Z', '#28688D', cliffWorldG);
  PA('M 1138 368 L 1465 368 L 1365 760 L 1120 1180 L 720 1180 L 1078 482 Z', '#183F5C', cliffWorldG);
  [
    ['M 210 782 L 346 782 L 332 797 L 235 794 Z', '#4394AD', 222, 779, 86],
    ['M 392 696 L 530 696 L 512 712 L 414 709 Z', '#4AA0B8', 406, 693, 92],
    ['M 552 590 L 925 590 L 905 608 L 570 605 Z', '#4394AD', 568, 587, 322],
    ['M 966 482 L 1082 482 L 1064 499 L 980 496 Z', '#4EA5BD', 976, 479, 82],
    ['M 1132 368 L 1455 368 L 1432 387 L 1152 384 Z', '#53ACC4', 1148, 365, 195]
  ].forEach(([dStr, rockCol, sx, sy, sw]) => {
    PA(dStr, rockCol, cliffWorldG);
    R(sx, sy, sw, 6, '#F4FCFF', 3, cliffWorldG, { opacity: '0.90' });
  });

  // Wide Flat-Topped 3/4 Trailside Resting Boulder Bench on Terrace (x = 576..732, top plane y = 512..538, floor y = 590)
  // Raka's glutes & horizontal thighs rest at y = 530 RIGHT IN THE MIDDLE of the 512..538 top plane (100% grounded, 0px floating!)
  const restBoulderG = G({ 'data-is-char': '1' }, cliffWorldG);
  EL(654, 590, 86, 11, 'rgba(5,14,30,0.48)', restBoulderG);
  // Main 3D faceted granite boulder body grounded on y = 590
  PA('M 574 590 L 584 534 C 588 516 608 512 654 512 C 700 512 718 516 724 534 L 732 590 Z', '#265D7A', restBoulderG);
  PA('M 574 590 L 584 534 L 628 538 L 618 590 Z', '#1D4962', restBoulderG, { opacity: '0.72' });
  // Wide 3/4 Top Plane of the Boulder (y = 512 back edge -> y = 538 front bevel)
  PA('M 584 532 C 592 512 714 512 724 532 C 722 539 706 541 654 541 C 602 541 586 539 584 532 Z', '#54B0C7', restBoulderG);
  // Plush Alpine Moss Cushion spanning the center of the top plane (y = 518..535) right under Raka's seat!
  EL(654, 526, 60, 9.5, '#24967B', restBoulderG);
  EL(654, 524, 54, 7.5, '#2ED598', restBoulderG, { opacity: '0.45' });
  const seatContactShadow = EL(658, 530, 48, 6.5, 'rgba(6,16,34,0.65)', restBoulderG, { opacity: '0' });

  R(1242, 310, 6, 58, '#FFE5A3', 3, cliffWorldG);
  const crestFlag = PA('M 1248 312 L 1296 325 L 1248 338 Z', KK.AMBER_HOT, cliffWorldG);

  const windG = G({ 'data-is-char': '1', 'pointer-events': 'none' }, env.hero);
  const windLines = Array.from({ length: 10 }, (_, i) => {
    const len = 120 + (i % 3) * 52;
    const p = PA('M 0 0 Q ' + (-len * 0.5).toFixed(0) + ' ' + (len * 0.16).toFixed(0) + ' ' + (-len).toFixed(0) + ' ' + (len * 0.35).toFixed(0), 'none', windG, {
      stroke: i % 3 === 0 ? '#FFF6DD' : '#CEFAFF', 'stroke-width': i % 2 === 0 ? '3.2' : '2.2', 'stroke-linecap': 'round', opacity: '0'
    });
    return { p, x0: 1180 + (i % 4) * 145, y0: 140 + i * 54, dx: -940 - (i % 3) * 160, dy: 320 + (i % 3) * 55, sp: 0.80 + (i % 4) * 0.16, ph: i * 0.21 };
  });

  function fxCliffPebbleFall(parent, x, y, t0) {
    const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
    const stones = Array.from({ length: 6 }, (_, i) => ({
      st: CI(0, 0, 4.2 + (i % 3) * 2.1, i % 2 ? '#4D9EB5' : '#1E4E6D', g),
      vx: -28 - i * 16, vy: -34 - (i % 3) * 18
    }));
    ANIM((t) => {
      const dt = t - t0;
      if (dt <= 0 || dt >= 0.95) { g.setAttribute('opacity', '0'); return; }
      const u = dt / 0.95;
      g.setAttribute('opacity', (1 - u * u).toFixed(3));
      for (const sObj of stones) {
        sObj.st.setAttribute('cx', (sObj.vx * dt).toFixed(1));
        sObj.st.setAttribute('cy', (sObj.vy * dt + 420 * dt * dt).toFixed(1));
      }
    });
  }
  // Intro visual hook FX (0.00..3.50s) + pole-plant snow sparks + rest-stop step FX
  fxCliffPebbleFall(env.hero, 285, 815, B + 0.55);
  fxCliffPebbleFall(env.hero, 395, 735, B + 2.25);
  fxSmokePoof(env.hero, 336, 779, B + 0.36, '#E8FBFF', 28); // Pole-plant snow spark on Ledge 1!
  fxSmokePoof(env.hero, 330, 782, B + 1.42, '#DDF8FF', 40);
  fxSmokePoof(env.hero, 464, 693, B + 1.98, '#E8FBFF', 30); // Pole-plant snow spark on Ledge 2!
  fxSmokePoof(env.hero, 455, 696, B + 3.05, '#DDF8FF', 44);
  fxSmokePoof(env.hero, 626, 587, B + 6.96, '#E8FBFF', 28); // Pole-plant snow spark on Terrace!
  fxSmokePoof(env.hero, 804, 588, B + 7.68, '#DDF8FF', 36); // Soft dust puff when setting backpack down right beside Raka!

  // Resting Trekking Pole leaned against left side of boulder while Raka sits (lt = 7.40..15.65s)
  const restedPoleG = G({ transform: 'translate(566, 590) rotate(-14)', opacity: '0', 'data-is-char': '1' }, env.hero);
  R(-3.5, -152, 7, 152, '#DCEFF7', 3.5, restedPoleG);
  R(-5, -72, 10, 8, KK.CYAN_NEON, 3, restedPoleG);
  R(-11, -14, 22, 5, '#15254E', 2.5, restedPoleG);
  R(-6, -158, 12, 28, KK.GOLD_WARM, 5, restedPoleG);

  // LAYER A (BEHIND Raka's reaching front hand): Wide 3/4 Open Backpack Collar, Deep Dark Mouth, Hinged Lid, & 3 Clear Expedition Supplies!
  // Positioned right beside seated Raka's boot (x=804, y=588, scale=1.30): 0% boot overlap, hand plunges INSIDE on left while 3 supplies shine clearly!
  const groundPackBackG = G({ transform: 'translate(782, 588) scale(1.30)', opacity: '0', 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  EL(0, 4, 54, 9, 'rgba(5,14,30,0.44)', groundPackBackG);
  R(-50, -72, 16, 56, '#8F2130', 7, groundPackBackG);
  R(34, -72, 16, 56, '#8F2130', 7, groundPackBackG);
  // Wide 3/4 arched back rim + deep dark interior cavity so viewer sees straight INSIDE the bag!
  PA('M -44 -94 C -44 -122 44 -122 44 -94 L 42 -68 L -42 -68 Z', '#7D1928', groundPackBackG);
  PA('M -39 -94 C -39 -115 39 -115 39 -94 L 37 -68 L -37 -68 Z', '#12081C', groundPackBackG);
  // 3 Unmistakable Expedition Supplies ("isi bekal ransel") arranged neatly inside open mouth:
  //   1) Warm Golden Bento / Energy Ration Pack (center-left, with orange strap & energy leaf)
  //   2) Bright Cyan Insulated Water Flask / Thermos (center-right, with navy neck & white cap)
  //   3) Crisp White First-Aid Pouch / Kotak P3K with Emerald Cross (right side)
  // Left slot (x = -36..-16) stays open for Raka's white front hand to plunge down INSIDE beside them!
  const packSuppliesG = G({ transform: 'translate(0, 8)', opacity: '0' }, groundPackBackG);
  CI(8, -104, 48, 'url(#kkHaloGold)', packSuppliesG);
  // (1) Energy Ration Box / Bekal Makanan (shifted +5px right so left slot x=-38..-12 welcomes Raka's hand!)
  const itemRationG = G({ transform: 'translate(-1, -95) rotate(-4)' }, packSuppliesG);
  R(-12, -24, 24, 34, KK.GOLD_WARM, 5, itemRationG);
  R(-12, -13, 24, 6, KK.AMBER_HOT, 0, itemRationG);
  CI(0, -10, 4.2, '#FFFDF7', itemRationG);
  // (2) Insulated Cyan Water Bottle / Botol Air Minum
  const itemBottleG = G({ transform: 'translate(18, -100) rotate(3)' }, packSuppliesG);
  R(-9.5, -28, 19, 40, '#00CFE8', 6, itemBottleG);
  R(-5.5, -24, 4, 28, '#9CF6FF', 2, itemBottleG, { opacity: '0.75' });
  R(-6.5, -33, 13, 6, '#15254E', 2.5, itemBottleG);
  R(-5.5, -39, 11, 7, '#FDFEFE', 3, itemBottleG);
  // (3) White First-Aid Kit / Kotak P3K Darurat
  const itemMedkitG = G({ transform: 'translate(33, -91) rotate(9)' }, packSuppliesG);
  R(-9.5, -20, 19, 25, '#FDFEFE', 5, itemMedkitG);
  R(-2.2, -13.5, 4.4, 12, '#178F68', 1.2, itemMedkitG);
  R(-6, -9.7, 12, 4.4, '#178F68', 1.2, itemMedkitG);
  // Articulated Top Flap Lid pivoting around right hinge (42, -102) — swings WIDE OPEN (+124 deg) clear to the right!
  const packLidPivotG = G({ transform: 'translate(42, -102)' }, groundPackBackG);
  PA('M -84 0 C -84 -30 2 -30 2 0 L -2 14 L -80 14 Z', KK.GOLD_WARM, packLidPivotG);
  R(-50, -21, 20, 6, '#15254E', 3, packLidPivotG);

  const rakaClimber = mkKurzChar(env.hero, 235, 825, 0.88, 'raka', 1, { gazeTarget: 'right_monitor', withClipboard: false, withTablet: false, glasses: false, withPack: true });
  const packParts = rakaClimber.__packParts || {};

  const wornBoots = [], strongBoots = [];
  for (const footObj of [rakaClimber.Lfoot, rakaClimber.Rfoot]) {
    if (!footObj || !footObj.el) continue;
    // Hide underlying default #0C122A pod shoe path so ONLY flat-soled alpine hiking boots render (0px dark semicircle below snow floor!)
    Array.from(footObj.el.children).forEach((chEl) => chEl.setAttribute('display', 'none'));
    const wb = G({}, footObj.el);
    PA('M -28 -16 L 22 -16 L 36 4 L 34 16 L -30 16 Z', '#6E4753', wb);
    R(-30, 12, 66, 6, '#9E6B75', 3, wb);
    wornBoots.push(wb);
    const sb = G({ opacity: '0' }, footObj.el);
    PA('M -30 -24 L 24 -24 L 40 2 L 40 16 L -32 16 Z', '#178F68', sb);
    R(-28, -26, 48, 9, KK.GOLD_WARM, 4, sb);
    PA('M 18 -4 L 40 2 L 40 16 L 16 16 Z', KK.GOLD_WARM, sb);
    R(-32, 12, 74, 7, KK.MINT_VIVID, 3, sb);
    [-22, -6, 10, 26].forEach((tx) => PA('M ' + tx + ' 19 L ' + (tx + 5) + ' 26 L ' + (tx + 10) + ' 19 Z', '#FFF6D6', sb));
    strongBoots.push(sb);
  }

  // Dedicated Anatomical Seated Boulder Pelvis & Legs Rig (Active while Raka sits on the boulder so his glutes & horizontal thighs rest 100% flush on y=530 moss cushion even when leaning forward!)
  const seatedBoulderRigG = G({ opacity: '0' }, rakaClimber.root.el);
  if (rakaClimber.torso && rakaClimber.torso.el && rakaClimber.torso.el.parentNode === rakaClimber.root.el) {
    rakaClimber.root.el.insertBefore(seatedBoulderRigG, rakaClimber.torso.el);
  }
  // In rakaClimber local root coords (at cx=646, cy=664, sc=0.88):
  //   Boulder moss seat y=530 -> local y = (530 - 664)/0.88 = -152.3!
  //   Terrace snow floor y=590 -> local y = (590 - 664)/0.88 = -84.1!
  // 1. Far Seated Leg (#111A3B — horizontal thigh resting on y=-152 boulder top + vertical shin + flat boot on y=-84 floor)
  PA('M -24 -190 L 76 -188 C 94 -188 94 -152 76 -152 L -24 -152 Z', '#111A3B', seatedBoulderRigG);
  CI(76, -170, 18, '#111A3B', seatedBoulderRigG);
  R(57, -170, 38, 72, '#111A3B', 14, seatedBoulderRigG);
  const farSitBootWorn = G({ transform: 'translate(76, -100)' }, seatedBoulderRigG);
  PA('M -28 -16 L 22 -16 L 36 4 L 34 16 L -30 16 Z', '#593843', farSitBootWorn);
  R(-30, 12, 66, 5, '#875963', 2.5, farSitBootWorn);
  const farSitBootStrong = G({ transform: 'translate(76, -100)', opacity: '0' }, seatedBoulderRigG);
  PA('M -30 -24 L 24 -24 L 40 2 L 40 16 L -32 16 Z', '#127051', farSitBootStrong);
  R(-28, -26, 48, 9, KK.GOLD_WARM, 4, farSitBootStrong);
  R(-32, 12, 74, 6, KK.MINT_VIVID, 3, farSitBootStrong);

  // 2. Seated Pelvis / Glute Cushion (#17224A) + Lower Jacket Skirt Bridge so leaning forward NEVER opens an air gap behind Raka's waist!
  PA('M -44 -196 C -48 -166 -38 -151 -12 -151 L 64 -151 C 84 -151 84 -187 64 -187 L 12 -196 Z', '#17224A', seatedBoulderRigG);
  PA('M -46 -208 L 28 -204 L 24 -176 C -2 -172 -32 -172 -45 -180 Z', '#17546B', seatedBoulderRigG);

  // 3. Near Seated Leg (pivots at knee (64, -169) when Raka lifts his front boot to inspect crampons!)
  const nearSitKneePivot = G({ transform: 'translate(64, -169)' }, seatedBoulderRigG);
  PA('M -88 -19 L 0 -18 C 19 -18 19 18 0 18 L -88 18 Z', '#192754', nearSitKneePivot);
  CI(0, 0, 19, '#192754', nearSitKneePivot);
  const nearSitShinG = G({}, nearSitKneePivot);
  R(-20, 0, 40, 71, '#192754', 15, nearSitShinG);
  const nearSitBootG = G({ transform: 'translate(0, 69)' }, nearSitShinG);
  const nearSitBootWorn = G({}, nearSitBootG);
  PA('M -28 -16 L 22 -16 L 36 4 L 34 16 L -30 16 Z', '#6E4753', nearSitBootWorn);
  R(-30, 12, 66, 5, '#9E6B75', 2.5, nearSitBootWorn);
  const nearSitBootStrong = G({ opacity: '0' }, nearSitBootG);
  PA('M -30 -24 L 24 -24 L 40 2 L 40 16 L -32 16 Z', '#178F68', nearSitBootStrong);
  R(-28, -26, 48, 9, KK.GOLD_WARM, 4, nearSitBootStrong);
  PA('M 18 -4 L 40 2 L 40 16 L 16 16 Z', KK.GOLD_WARM, nearSitBootStrong);
  R(-32, 12, 74, 6, KK.MINT_VIVID, 3, nearSitBootStrong);
  [-22, -6, 10, 26].forEach((tx) => PA('M ' + tx + ' 18 L ' + (tx + 5) + ' 24 L ' + (tx + 10) + ' 18 Z', '#FFF6D6', nearSitBootStrong));
  wornBoots.push(farSitBootWorn, nearSitBootWorn);
  strongBoots.push(farSitBootStrong, nearSitBootStrong);
  fxSmokePoof(env.hero, 718, 548, B + 14.55, '#D8FFF0', 68);
  fxElectricSparks(env.hero, 718, 548, B + 14.58, KK.GOLD_WARM, 72);

  // Authentic Alpine Trekking Pole in Raka's BACK/LEFT-SIDE hand (Rhand.el) — plants onto each rock ledge as a real pijakan!
  let handPoleG = null;
  if (rakaClimber && rakaClimber.Rhand && rakaClimber.Rhand.el) {
    handPoleG = G({ transform: 'translate(3, 8)' }, rakaClimber.Rhand.el);
    // Upper & lower telescoping aluminum shaft + cyan twist-lock + trail snow basket + golden carbide tip at (0, +196)
    R(-4.2, -8, 8.4, 112, '#E3F4FA', 4, handPoleG);
    R(-3.2, 98, 6.4, 88, '#B8DFEE', 3, handPoleG);
    R(-5.8, 95, 11.6, 9, KK.CYAN_NEON, 3, handPoleG);
    R(-12, 176, 24, 5.5, '#15254E', 2.7, handPoleG);
    PA('M -3.6 181 L 3.6 181 L 1.6 196 L -1.6 196 Z', KK.GOLD_WARM, handPoleG);
    // Ergonomic cork-gold handle + dark pommel cap + gripping fingers (zero stray triangle!)
    R(-6.8, -32, 13.6, 34, KK.GOLD_WARM, 6, handPoleG);
    CI(0, -32, 7.2, '#15254E', handPoleG);
    CI(5.5, -16, 5.0, '#FDFEFE', handPoleG);
    CI(6.0, -7, 5.0, '#FDFEFE', handPoleG);
    CI(5.2, 2, 4.8, '#FDFEFE', handPoleG);
  }

  // Folded Trail Map attached DIRECTLY to Raka's FRONT hand (Lhand.el — 40px+ clear below chin & 100% ABOVE jacketFrontG!)
  let handMapPropG = null;
  if (rakaClimber && rakaClimber.Lhand && rakaClimber.Lhand.el) {
    handMapPropG = G({ transform: 'translate(24, 14) rotate(22)', opacity: '0' }, rakaClimber.Lhand.el);
    R(-14, -56, 104, 70, KK.CREAM_WARM, 10, handMapPropG, { filter: 'url(#cardShadow)' });
    R(-7, -49, 90, 56, '#14305A', 7, handMapPropG);
    // Crease lines of a real folded trail & weather map
    R(23, -49, 2, 56, 'rgba(255,255,255,0.16)', 0, handMapPropG);
    R(53, -49, 2, 56, 'rgba(255,255,255,0.16)', 0, handMapPropG);
    CI(13, -31, 8.8, KK.GOLD_WARM, handMapPropG);
    PA('M 15 -22 C 8 -22 7 -28 12 -30 C 15 -35 24 -34 27 -28 C 32 -28 32 -22 26 -22 Z', KK.WHITE_PURE, handMapPropG);
    PA('M 32 -10 Q 50 -31 70 -38', 'none', handMapPropG, { 'data-keep-facial-detail': '1', stroke: KK.MINT_VIVID, 'stroke-width': '3.6', 'stroke-dasharray': '6 4', 'stroke-linecap': 'round' });
    CI(70, -38, 4.8, KK.AMBER_HOT, handMapPropG);
    // Anatomical gripping thumb & fingers OVER the lower-left bezel of the map!
    R(-18, -22, 13, 8, '#FDFEFE', 4, handMapPropG);
    R(-18, -11, 14, 8, '#FDFEFE', 4, handMapPropG);
    PA('M -6 8 C -6 -5 8 -9 16 -3 C 20 1 16 10 4 10 Z', '#FDFEFE', handMapPropG);
  }

  // LAYER B (IN FRONT OF Raka's reaching front hand!): Deep U-Scooped Crimson Front Shell so ALL 3 supplies inside are clearly visible while Raka's left hand dips inside!
  const groundPackFrontG = G({ transform: 'translate(782, 588) scale(1.30)', opacity: '0', 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  PA('M -44 -94 C -24 -75 24 -75 44 -94 L 42 -16 C 42 -6 33 0 21 0 L -21 0 C -33 0 -42 -6 -42 -16 Z', '#C93B4B', groundPackFrontG);
  R(-27, -56, 54, 42, '#15254E', 10, groundPackFrontG);
  R(-6, -60, 12, 18, KK.GOLD_WARM, 4, groundPackFrontG);
  fxEnergySplash(env.hero, 804, 456, B + 10.15, KK.MINT_VIVID);

  // Clean Sequential Gear Check Pills above Backpack (never simultaneous -> 0% clutter & >75px clear of Raka's hair!)
  const gearPillNull = mkNullRig(env.hero, 0, 0, 1);
  drawSolidPill(gearPillNull.el, 1048, 252, 'Cek Bekal Ransel', KK.MINT_DEEP, KK.WHITE_PURE, B + 10.15, { size: 26, h: 60, padX: 26, icon: 'check', tExit: B + 13.05 });
  drawSolidPill(gearPillNull.el, 1048, 252, 'Sepatu Crampon', KK.NAVY_CARD, KK.GOLD_WARM, B + 14.60, { size: 26, h: 60, padX: 26, icon: 'check', tExit: B + 16.15 });

  // ---------------- SCENE 1B: SUMMIT OVERLOOK (x = 2050 .. 3760) ----------------
  R(2020, 784, 1780, 18, '#357991', 6, env.hero);
  R(2060, 718, 1680, 10, '#275E75', 5, env.hero, { opacity: '0.52' });

  // Open Expedition Backpack resting beside Raka & Nadia on Summit Stone Pedestal
  const summitPackG = G({ transform: 'translate(2635, 784)', 'data-is-char': '1' }, env.hero);
  R(-58, -34, 116, 34, '#24586E', 8, summitPackG);
  R(-38, -126, 76, 96, '#C93B4B', 18, summitPackG);
  PA('M -38 -108 C -38 -138 38 -138 38 -108 L 32 -92 L -32 -92 Z', KK.GOLD_WARM, summitPackG);
  R(-24, -84, 48, 44, '#15254E', 10, summitPackG);
  CI(0, -62, 13, KK.MINT_VIVID, summitPackG);

  // ONE continuous Nadia rig + ONE continuous Raka rig (75px+ clear arm spacing, ZERO floating disembodied props!)
  const nadiaSummit = mkKurzChar(env.hero, 2080, 796, 0.90, 'nadia', 1, { withTablet: false });
  const rakaSummit = mkKurzChar(env.hero, 2365, 796, 0.92, 'raka', 1, { withClipboard: false });

  // Cue "menoleh ke dalam" (x = 2635 above backpack, lt = 17.25..19.15s)
  drawMorphActor(env.hero, 2635, 420, [
    { t: B + 17.25, shape: 'compass', col: KK.GOLD_WARM, scale: 0.95 },
    { t: B + 19.15, shape: 'shield', col: KK.MINT_VIVID, scale: 1.12 }
  ], { haloGrad: 'url(#kkHaloMint)', morphDur: 0.55 });
  fxEnergySplash(env.hero, 2635, 420, B + 19.20, KK.MINT_VIVID);
  drawSolidPill(env.hero, 2635, 225, 'Menoleh ke Dalam · Daya Saing', KK.MINT_DEEP, KK.WHITE_PURE, B + 19.05, { size: 32, h: 72, padX: 30, icon: 'check' });

  // Cue "menoleh ke depan" (x = 3340 on forward horizon, lt = 22.20..22.65s)
  drawMorphActor(env.hero, 3340, 405, [
    { t: B + 22.20, shape: 'orb', col: KK.GOLD_WARM, scale: 0.80 },
    { t: B + 22.58, shape: 'arrowTrend', col: KK.CYAN_NEON, scale: 1.16 }
  ], { haloGrad: 'url(#kkHaloCyan)', morphDur: 0.50 });
  fxElectricSparks(env.hero, 3340, 405, B + 22.62, KK.CYAN_NEON, 78);
  drawSolidPill(env.hero, 3340, 225, 'Menoleh ke Depan · Baca Tren', KK.NAVY_CARD, KK.CYAN_NEON, B + 22.65, { size: 32, h: 72, padX: 30, icon: 'check' });

  // 6 Summit Stepping Stones ("enam langkah", lt = 24.83s -> glide into corner Stepper at lt = 26.65s)
  const summitStones = [];
  for (let i = 0; i < 6; i++) {
    const sx = 2830 + i * 104;
    const sy = 736 - Math.sin((i / 5) * Math.PI) * 28;
    const stG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    EL(0, 7, 42, 18, KK.MINT_DEEP, stG);
    EL(0, 0, 42, 18, i === 0 ? KK.GOLD_WARM : KK.MINT_VIVID, stG);
    TX(0, 6, String(i + 1), 18, KK.INK_DARK, stG, { weight: 600 });
    summitStones.push({ stG, sx, sy, t0: B + 24.83 + i * 0.11 });
  }
  drawSolidPill(env.hero, 3090, 575, '6 Langkah Mandiri', KK.NAVY_CARD, KK.GOLD_WARM, B + 25.55, { size: 35, h: 76, padX: 36, icon: 'check' });

  // Foreground Granite Ridge Wipe (x = 1515..1965)
  const ridgeWipeG = G({ 'data-is-char': '1', 'pointer-events': 'none' }, env.hero);
  PA('M 1515 1440 L 1545 890 L 1525 560 L 1575 210 L 1548 -180 L 1605 -560 L 1895 -560 L 1945 -140 L 1912 245 L 1962 615 L 1932 940 L 1965 1440 Z', '#07172A', ridgeWipeG);
  PA('M 1595 1440 L 1635 820 L 1608 465 L 1668 125 L 1645 -560 L 1835 -560 L 1835 165 L 1842 520 L 1885 885 L 1855 1440 Z', '#102C46', ridgeWipeG);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const wipeVis = clamp01((lt - 16.15) / 0.28) * clamp01((17.85 - lt) / 0.28);
    ridgeWipeG.setAttribute('opacity', wipeVis.toFixed(3));

    for (const m of mistBands) {
      const ox = Math.sin(lt * 0.45 + m.ph) * 42 + ((lt * m.sp) % 180);
      m.el.setAttribute('cx', (m.bx + ox).toFixed(1));
    }
    crestFlag.setAttribute('d', 'M 1248 312 L 1296 ' + (325 + Math.sin(lt * 9.5) * 4.5).toFixed(1) + ' L 1248 338 Z');

    const windEnv = clamp01(1 - (lt - 16.45) / 0.7);
    for (const wl of windLines) {
      if (windEnv <= 0.01) { wl.p.setAttribute('opacity', '0'); continue; }
      const u = (lt * wl.sp + wl.ph) % 1;
      wl.p.setAttribute('opacity', (Math.sin(u * Math.PI) * 0.44 * windEnv).toFixed(3));
      wl.p.setAttribute('transform', 'translate(' + (wl.x0 + wl.dx * u).toFixed(1) + ',' + (wl.y0 + wl.dy * u).toFixed(1) + ')');
    }

    // Climber Raka in Scene 1A:
    // - 0.00..3.50s: Silent climb hook holding map in FRONT hand (Lhand) & pole in BACK hand (Rhand)
    // - 3.50..6.78s: VO Slice 1 ("Pendaki yang sudah membaca ramalan cuaca dan peta jalur")
    // - 6.78..8.58s: Walks onto Rest-Stop Terrace, sits on mossy boulder, sets backpack down beside him!
    // - 8.58..13.29s: VO Slice 2 ("masih harus memeriksa ranselnya: cukupkah bekal,") + opens backpack flap!
    // - 13.29..16.70s: VO Slice 3 ("dan kuatkah sepatunya?") + lifts knee & reaches down to check boot -> crampon upgrade -> stands up & hikes on!
    if (rakaClimber && rakaClimber.place) {
      if (lt > 17.25) {
        rakaClimber.place.setAttribute('opacity', '0');
        if (rakaClimber.floorShadow) rakaClimber.floorShadow.setAttribute('opacity', '0');
        groundPackBackG.setAttribute('opacity', '0');
        groundPackFrontG.setAttribute('opacity', '0');
        restedPoleG.setAttribute('opacity', '0');
      } else {
        rakaClimber.place.setAttribute('opacity', '1');
        // Lip-sync ONLY during active VO slices: [3.50..6.78], [8.58..12.09], [13.29..14.90]
        const climberSpeak = (lt >= 3.50 && lt <= 6.78) || (lt >= 8.58 && lt <= 12.09) || (lt >= 13.29 && lt <= 14.90);
        animateSceneActor(rakaClimber, t, 'presentRight', climberSpeak, B);

        const breath = Math.sin(lt * 2.1);
        let cx = 235, cy = 825, torsoR = 8, headR = 1.5;
        let lThigh = 12, lShin = 12, lFootR = 0, rThigh = -26, rShin = 26, rFootR = 0;
        // Front arm (Larm/Lfore) holds map 40px+ clear below chin; Back arm (Rarm/Rfore) drives pole-plant foothold IK!
        let lArm = -22 + breath * 1.4, lFore = -28 + Math.sin(lt * 3.2) * 1.8, lHandR = -4;
        let rArm = -22, rFore = 14, rHandR = 0;

        // Deterministic 2-Circle + 2-Bone IK Solver so Raka's left/back arm plants the pole tip ONTO each rock ledge as a real foothold!
        const solvePolePlantIK = (charX, charY, tRotDeg, tipX, tipY) => {
          const sc = 0.88;
          const tRad = (tRotDeg * Math.PI) / 180;
          const shOx = 46 * Math.cos(tRad) - (-126) * Math.sin(tRad);
          const shOy = 46 * Math.sin(tRad) + (-126) * Math.cos(tRad);
          const sx = charX + shOx * sc;
          const sy = (charY - 192 * sc) + shOy * sc;

          const L1 = 66 * sc; // 58.08 px
          const L2 = 54 * sc; // 47.52 px
          const poleLen = 204 * sc; // 179.52 px (from wrist/palm to carbide tip y=+196)

          const dxST = tipX - sx;
          const dyST = tipY - sy;
          const distST = Math.max(20, Math.hypot(dxST, dyST));
          const minArm = Math.max(44, Math.abs(distST - poleLen) + 6);
          const maxArm = Math.min(L1 + L2 - 1.5, distST + poleLen - 6);
          const dArm = Math.min(maxArm, Math.max(minArm, 80));

          // Circle-circle intersection: wrist W at distance dArm from shoulder S and poleLen from rock tip T
          const dClamp = Math.min(dArm + poleLen - 0.5, Math.max(Math.abs(dArm - poleLen) + 0.5, distST));
          const aProj = (dArm * dArm - poleLen * poleLen + dClamp * dClamp) / (2 * dClamp);
          const hPerp = Math.sqrt(Math.max(0, dArm * dArm - aProj * aProj));
          const ux = dxST / distST;
          const uy = dyST / distST;
          // Forward-right normal (+uy, -ux) places Raka's hand comfortably ahead of his torso!
          const wx = sx + aProj * ux + hPerp * uy;
          const wy = sy + aProj * uy - hPerp * ux;

          const dxSW = wx - sx;
          const dySW = wy - sy;
          const dSW = Math.min(L1 + L2 - 0.5, Math.max(Math.abs(L1 - L2) + 0.5, Math.hypot(dxSW, dySW)));
          const thSW = Math.atan2(-dxSW, dySW);
          const cosAlpha = Math.max(-1, Math.min(1, (L1 * L1 + dSW * dSW - L2 * L2) / (2 * L1 * dSW)));
          const th1 = thSW + Math.acos(cosAlpha); // Natural human elbow-down/back bend!
          const ex = sx - L1 * Math.sin(th1);
          const ey = sy + L1 * Math.cos(th1);
          const th2 = Math.atan2(-(wx - ex), wy - ey);
          const thPole = Math.atan2(-(tipX - wx), tipY - wy);

          const th1Deg = (th1 * 180) / Math.PI;
          const th2Deg = (th2 * 180) / Math.PI;
          const thPoleDeg = (thPole * 180) / Math.PI;
          return {
            rArm: th1Deg - tRotDeg,
            rFore: th2Deg - th1Deg,
            rHandR: thPoleDeg - th2Deg
          };
        };

        if (lt < 1.65) {
          // Step 1 (0.00..1.65s): Climb from (235, 825) onto Ledge 1 (330, 782) using pole planted firmly on Ledge 1 (336, 779)!
          const uBody = easeInOutCubic(clamp01((lt - 0.18) / 1.32));
          const stepPh = uBody * Math.PI * 2;
          const envS = Math.sin(uBody * Math.PI);
          cx = lerp(235, 330, uBody);
          cy = lerp(825, 782, uBody) - Math.abs(Math.sin(stepPh)) * 13 * envS;
          const sw = Math.sin(stepPh) * envS;
          lThigh = sw * 30 - 8; lShin = Math.max(6, 24 - sw * 13);
          rThigh = -sw * 30 - 10; rShin = Math.max(6, 24 + sw * 13);
          torsoR = 9 + envS * 3.5;

          // Pole Tip Trajectory: lifts forward (0.00..0.36s) -> LOCKED on Ledge 1 (336, 779) during push-off (0.36..1.38s) -> lifts for Ledge 2 (1.38..1.65s)!
          let tipX = 336, tipY = 779;
          if (lt < 0.36) {
            const uP = easeInOutCubic(clamp01(lt / 0.36));
            tipX = lerp(278, 336, uP);
            tipY = lerp(816, 779, uP) - Math.sin(uP * Math.PI) * 26;
          } else if (lt > 1.38) {
            const uL = easeInOutCubic(clamp01((lt - 1.38) / 0.27));
            tipX = lerp(336, 396, uL);
            tipY = lerp(779, 736, uL) - Math.sin(uL * 0.5 * Math.PI) * 20;
          }
          const ik = solvePolePlantIK(cx, cy, torsoR, tipX, tipY);
          rArm = ik.rArm; rFore = ik.rFore; rHandR = ik.rHandR;
        } else if (lt < 3.50) {
          // Step 2 (1.65..3.50s): Climb from Ledge 1 (330, 782) onto Ledge 2 (455, 696) using pole planted firmly on Ledge 2 (464, 693)!
          const uBody = easeInOutCubic(clamp01((lt - 1.82) / 1.38));
          const stepPh = uBody * Math.PI * 2;
          const envS = Math.sin(uBody * Math.PI);
          cx = lerp(330, 455, uBody);
          cy = lerp(782, 696, uBody) - Math.abs(Math.sin(stepPh)) * 14 * envS;
          const sw = Math.sin(stepPh) * envS;
          lThigh = sw * 28 - 8; lShin = Math.max(6, 22 - sw * 12);
          rThigh = -sw * 28 - 10; rShin = Math.max(6, 22 + sw * 12);
          torsoR = lerp(10, 7, uBody) + envS * 3.2;

          let tipX = 464, tipY = 693;
          if (lt < 1.98) {
            const uP = easeInOutCubic(clamp01((lt - 1.65) / 0.33));
            tipX = lerp(396, 464, uP);
            tipY = lerp(736, 693, uP) - Math.sin(uP * Math.PI) * 24;
          } else if (lt > 3.12) {
            const uRest = easeInOutCubic(clamp01((lt - 3.12) / 0.34));
            tipX = lerp(464, 496, uRest);
            tipY = 693 - Math.sin(uRest * Math.PI) * 10;
          }
          const ik = solvePolePlantIK(cx, cy, torsoR, tipX, tipY);
          rArm = ik.rArm; rFore = ik.rFore; rHandR = ik.rHandR;
        } else if (lt < 6.78) {
          // Reading weather & trail map calmly on Ledge 2 with pole planted steadily at (496, 693)
          const foldAway = easeInOutCubic(clamp01((lt - 6.25) / 0.48));
          cx = 455; cy = 696;
          torsoR = lerp(7, 4, foldAway);
          headR = lerp(3, 0, foldAway) + Math.sin(lt * 2.8) * 1.0;
          lArm = lerp(-22, 12, foldAway);
          lFore = lerp(-28, -18, foldAway);
          lThigh = -4; lShin = 4; rThigh = 6; rShin = 2;
          const ik = solvePolePlantIK(cx, cy, torsoR, lerp(496, 512, foldAway), 693);
          rArm = ik.rArm; rFore = ik.rFore; rHandR = ik.rHandR;
        } else if (lt < 7.45) {
          seatedBoulderRigG.setAttribute('opacity', '0');
          rakaClimber.Lthigh.el.setAttribute('opacity', '1');
          rakaClimber.Rthigh.el.setAttribute('opacity', '1');
          // Step 3 (6.78..7.45s): Climb onto Rest-Stop Terrace (455,696 -> 646,590) planting pole on Terrace (626, 587)!
          const u = easeInOutCubic(clamp01((lt - 6.78) / 0.67));
          const stepPh = u * Math.PI * 2;
          const envS = Math.sin(u * Math.PI);
          cx = lerp(455, 646, u);
          cy = lerp(696, 590, u) - Math.abs(Math.sin(stepPh)) * 15 * envS;
          const sw = Math.sin(stepPh) * envS;
          lThigh = sw * 28 - 6; lShin = Math.max(4, 24 - sw * 12);
          rThigh = -sw * 28 - 6; rShin = Math.max(4, 24 + sw * 12);
          torsoR = lerp(9, 5, u); headR = 0;
          lArm = 14 - sw * 18; lFore = -16;
          const uPole = easeInOutCubic(clamp01((lt - 6.78) / 0.22));
          const tipX = lerp(512, 626, uPole);
          const tipY = lerp(693, 587, uPole) - Math.sin(uPole * Math.PI) * 26;
          const ik = solvePolePlantIK(cx, cy, torsoR, tipX, tipY);
          rArm = ik.rArm; rFore = ik.rFore; rHandR = ik.rHandR;
        } else if (lt < 15.95) {
          // Seated Rest-Stop Choreography 100% GROUNDED on Mossy Boulder Bench (cx = 646, seat y = 530, boots flush on y = 590!):
          const uSitIn = easeInOutCubic(clamp01((lt - 7.45) / 0.52));
          const uStandOut = easeInOutCubic(clamp01((lt - 15.38) / 0.52));
          const uSit = uSitIn * (1 - uStandOut);

          const reachPackEnv = easeInOutCubic(clamp01((lt - 8.65) / 0.50)) * (1 - easeInOutCubic(clamp01((lt - 12.60) / 0.42)));
          const plungeInEnv = easeInOutCubic(clamp01((lt - 9.45) / 0.48)) * (1 - easeInOutCubic(clamp01((lt - 12.40) / 0.38)));
          const checkBootEnv = easeInOutCubic(clamp01((lt - 13.25) / 0.52)) * (1 - easeInOutCubic(clamp01((lt - 15.05) / 0.35)));

          cx = 646 + uStandOut * 18;
          cy = lerp(590, 664, uSit);
          seatContactShadow.setAttribute('opacity', (0.92 * uSit).toFixed(2));

          // Smooth cross-swap at uSit >= 0.45 to dedicated horizontal-thigh boulder seat rig (0px floating gap!)
          const isSeatedPose = uSit >= 0.42;
          seatedBoulderRigG.setAttribute('opacity', isSeatedPose ? '1' : '0');
          rakaClimber.Lthigh.el.setAttribute('opacity', isSeatedPose ? '0' : '1');
          rakaClimber.Rthigh.el.setAttribute('opacity', isSeatedPose ? '0' : '1');

          // Animate near seated leg lift during crampon boot check ("dan kuatkah sepatunya?")
          nearSitKneePivot.setAttribute(
            'transform',
            'translate(64,' + (-169 - checkBootEnv * 14).toFixed(1) + ') rotate(' + (-checkBootEnv * 12).toFixed(1) + ')'
          );
          nearSitShinG.setAttribute('transform', 'rotate(' + (-checkBootEnv * 36).toFixed(1) + ')');
          nearSitBootG.setAttribute('transform', 'translate(0, 69) rotate(' + (-checkBootEnv * 14).toFixed(1) + ')');

          lThigh = lerp(-4, -72, uSit);
          lShin = lerp(4, 72, uSit);
          rThigh = lerp(6, -75, uSit);
          rShin = lerp(2, 75, uSit);

          // Torso pivots cleanly from the seated waist right above the planted pelvis cushion!
          rakaClimber.torso.tx = reachPackEnv * 18 + checkBootEnv * 6;
          rakaClimber.torso.ty = -192 + uSit * 3 + reachPackEnv * 6;

          torsoR = lerp(4, 5, uSit) + reachPackEnv * 22.0 + checkBootEnv * 8.0 + breath * 0.6;
          headR = reachPackEnv * 6.0 + checkBootEnv * 4.5 + Math.sin(lt * 2.4) * 0.9;

          if (checkBootEnv > 0.01) {
            lArm = lerp(8, -34, checkBootEnv) + Math.sin(lt * 5.0) * 2.2 * checkBootEnv;
            lFore = lerp(-24, 12, checkBootEnv);
            rArm = lerp(-12, -26, checkBootEnv);
            rFore = lerp(-18, -6, checkBootEnv);
          } else {
            // Exact reach from centered boulder seat (cx=646) into close backpack left slot (packX=774)!
            const rummage = (0.5 + 0.5 * Math.sin(lt * 6.2)) * plungeInEnv;
            const reachArmTarget = lerp(-78, -65 + rummage * 3.5, plungeInEnv);
            const reachForeTarget = lerp(-16, -2 + rummage * 5.0, plungeInEnv);
            lArm = lerp(10, reachArmTarget, reachPackEnv);
            lFore = lerp(-24, reachForeTarget, reachPackEnv);
            lHandR = lerp(-4, 8, plungeInEnv);
            rArm = lerp(-10, 18, reachPackEnv);
            rFore = lerp(-20, -8, reachPackEnv);
          }
        } else {
          seatedBoulderRigG.setAttribute('opacity', '0');
          rakaClimber.Lthigh.el.setAttribute('opacity', '1');
          rakaClimber.Rthigh.el.setAttribute('opacity', '1');
          seatContactShadow.setAttribute('opacity', '0');
          rakaClimber.torso.tx = 0;
          rakaClimber.torso.ty = -192;
          // 15.95..17.25s: Energized stride up from Terrace (664,590) past Ledge 4 (995,479) toward Summit Ridge!
          const u = easeInOutCubic(clamp01((lt - 15.95) / 1.25));
          const stride = Math.sin(u * Math.PI * 4);
          const envS = Math.sin(u * Math.PI);
          cx = lerp(664, 1145, u);
          cy = lerp(590, 382, u) - Math.abs(stride) * 14 * envS;
          torsoR = 12; headR = -4;
          lThigh = stride * 30 * envS - 8; lShin = Math.max(6, 20 - stride * 12);
          rThigh = -stride * 30 * envS - 8; rShin = Math.max(6, 20 + stride * 12);
          lArm = 16 - stride * 22 * envS; lFore = -22;
          const tipX = u < 0.52 ? lerp(735, 995, easeInOutCubic(u / 0.52)) : lerp(995, 1185, easeInOutCubic((u - 0.52) / 0.48));
          const tipY = u < 0.52 ? lerp(587, 479, easeInOutCubic(u / 0.52)) : lerp(479, 365, easeInOutCubic((u - 0.52) / 0.48));
          const ik = solvePolePlantIK(cx, cy, torsoR, tipX, tipY);
          rArm = ik.rArm; rFore = ik.rFore; rHandR = ik.rHandR;
        }

        rakaClimber.place.setAttribute('transform', 'translate(' + cx.toFixed(2) + ',' + cy.toFixed(2) + ') scale(0.880)');
        if (rakaClimber.floorShadow) {
          rakaClimber.floorShadow.setAttribute('cx', cx.toFixed(1));
          rakaClimber.floorShadow.setAttribute('cy', (lt >= 7.45 && lt < 15.95 ? 594 : cy + 6).toFixed(1));
        }
        rakaClimber.torso.r = torsoR; rakaClimber.torso.apply();
        rakaClimber.head.r = headR; rakaClimber.head.apply();
        rakaClimber.Lthigh.r = lThigh; rakaClimber.Lthigh.apply();
        rakaClimber.Lshin.r = lShin; rakaClimber.Lshin.apply();
        if (rakaClimber.Lfoot) { rakaClimber.Lfoot.r = lFootR; rakaClimber.Lfoot.apply(); }
        rakaClimber.Rthigh.r = rThigh; rakaClimber.Rthigh.apply();
        rakaClimber.Rshin.r = rShin; rakaClimber.Rshin.apply();
        if (rakaClimber.Rfoot) { rakaClimber.Rfoot.r = rFootR; rakaClimber.Rfoot.apply(); }
        rakaClimber.Larm.r = lArm; rakaClimber.Larm.apply();
        rakaClimber.Lfore.r = lFore; rakaClimber.Lfore.apply();
        if (rakaClimber.Lhand) { rakaClimber.Lhand.r = lHandR; rakaClimber.Lhand.apply(); }
        rakaClimber.Rarm.r = rArm; rakaClimber.Rarm.apply();
        rakaClimber.Rfore.r = rFore; rakaClimber.Rfore.apply();
        if (rakaClimber.Rhand) { rakaClimber.Rhand.r = rHandR; rakaClimber.Rhand.apply(); }

        // Front-hand Trail Map visibility (0.35..6.65s)
        if (handMapPropG) {
          const mapOp = clamp01((lt - 0.35) / 0.30) * clamp01((6.65 - lt) / 0.28);
          handMapPropG.setAttribute('opacity', mapOp.toFixed(3));
        }

        // Swap worn backpack + handheld pole <-> rested ground backpack + leaned pole while seated (7.55..15.55s)
        const packOffEnv = easeInOutCubic(clamp01((lt - 7.50) / 0.32)) * (1 - easeInOutCubic(clamp01((lt - 15.45) / 0.32)));
        const wornOp = (1 - packOffEnv).toFixed(3);
        if (packParts.packBackG) packParts.packBackG.setAttribute('opacity', wornOp);
        if (packParts.packStrapsG) packParts.packStrapsG.setAttribute('opacity', wornOp);
        if (handPoleG) handPoleG.setAttribute('opacity', wornOp);
        restedPoleG.setAttribute('opacity', packOffEnv.toFixed(3));

        // Backpack sits right beside Raka's seated leg (x=774 -> 846, y=588) so his hand plunges INSIDE on the left while all 3 supplies are 100% visible!
        const slideAsideU = easeInOutCubic(clamp01((lt - 12.72) / 0.44));
        const packX = lerp(774, 846, slideAsideU);
        const packY = 588;
        const packSc = lerp(1.30, 1.18, slideAsideU);
        const packTf = 'translate(' + packX.toFixed(1) + ',' + packY.toFixed(1) + ') scale(' + packSc.toFixed(3) + ')';
        groundPackBackG.setAttribute('opacity', packOffEnv.toFixed(3));
        groundPackFrontG.setAttribute('opacity', packOffEnv.toFixed(3));
        groundPackBackG.setAttribute('transform', packTf);
        groundPackFrontG.setAttribute('transform', packTf);

        const lidOpenEnv = easeInOutCubic(clamp01((lt - 9.10) / 0.50)) * (1 - easeInOutCubic(clamp01((lt - 12.55) / 0.42)));
        packLidPivotG.setAttribute('transform', 'translate(42, -102) rotate(' + (lidOpenEnv * 124).toFixed(1) + ')');
        const supVis = clamp01((lt - 9.35) / 0.32) * (1 - clamp01((lt - 12.55) / 0.35));
        packSuppliesG.setAttribute('opacity', supVis.toFixed(3));
        packSuppliesG.setAttribute('transform', 'translate(0,' + lerp(10, 0, supVis).toFixed(1) + ')');
        // Staggered gentle inspection lift on each item inside the bag as Raka checks them!
        itemRationG.setAttribute('transform', 'translate(-1,' + (-95 - Math.max(0, Math.sin((lt - 9.6) * 5.2)) * 5.5 * supVis).toFixed(1) + ') rotate(-4)');
        itemBottleG.setAttribute('transform', 'translate(18,' + (-100 - Math.max(0, Math.sin((lt - 10.1) * 5.2)) * 5.5 * supVis).toFixed(1) + ') rotate(3)');
        itemMedkitG.setAttribute('transform', 'translate(33,' + (-91 - Math.max(0, Math.sin((lt - 10.6) * 5.2)) * 5.0 * supVis).toFixed(1) + ') rotate(9)');

        // Boot upgrade to sturdy crampons at lt = 14.55s
        const bootUp = clamp01((lt - 14.55) / 0.24);
        wornBoots.forEach((wb) => wb.setAttribute('opacity', (1 - bootUp).toFixed(2)));
        strongBoots.forEach((sb) => sb.setAttribute('opacity', bootUp.toFixed(2)));
      }
    }

    // Summit Acting (VO Slice 4: 16.70..28.10s — 100% clean natural studio hands, 75px+ clear spacing, ZERO floating AI-slop prop!)
    const rakaSpeakB = lt >= 16.70 && lt <= 28.05;
    setCharPosAndOpacity(rakaSummit, 2365, 796, 1, 0.92);
    animateSceneActor(rakaSummit, t, [
      { t: B + 0.0, dur: 0.35, pose: 'presentRight' },
      { t: B + 22.00, dur: 0.45, pose: 'pointRight' },
      { t: B + 24.80, dur: 0.45, pose: 'presentRight' }
    ], rakaSpeakB, B);

    const gazeUpU = easeInOutCubic(clamp01((lt - 21.80) / 0.48));
    const gazeSettleU = easeInOutCubic(clamp01((lt - 24.70) / 0.45));
    const rakaHeadTilt = lerp(lerp(6, -6, gazeUpU), 0, gazeSettleU);
    if (rakaSummit.head) { rakaSummit.head.r = rakaHeadTilt; rakaSummit.head.apply(); }

    setCharPosAndOpacity(nadiaSummit, 2080, 796, 1, 0.90);
    animateSceneActor(nadiaSummit, t, [
      { t: B + 0.0, dur: 0.35, pose: 'idle' },
      { t: B + 22.00, dur: 0.45, pose: 'presentRight' },
      { t: B + 24.80, dur: 0.45, pose: 'idle' }
    ], false, B);
    if (nadiaSummit.head) {
      nadiaSummit.head.r = lerp(lerp(4, -5, gazeUpU), 0, gazeSettleU);
      nadiaSummit.head.apply();
    }

    const shrinkOut = easeInOutCubic(clamp01((lt - 26.65) / 0.65));
    summitStones.forEach((stItem) => {
      if (t < stItem.t0) { stItem.stG.setAttribute('opacity', '0'); return; }
      const wIn = clamp01((t - stItem.t0) / 0.34);
      const sc = backOutC(wIn, 1.45) * (1 - 0.65 * shrinkOut);
      const liftY = shrinkOut * -180;
      stItem.stG.setAttribute('opacity', (easeOutCubic(wIn) * (1 - shrinkOut)).toFixed(3));
      stItem.stG.setAttribute('transform', 'translate(' + stItem.sx.toFixed(1) + ',' + (stItem.sy + liftY).toFixed(1) + ') scale(' + Math.max(0.05, sc).toFixed(3) + ')');
    });
  });
}

/* ============================================================================
   B02 · 00:21.40–00:49.00 · Kasus NusaNet dan data ilustrasi
   - Continuous Glass Briefing Mezzanine -> Grounded 2-Tier 2.5D NOC Command Floor!
   - ALL 6 NOC Operators have IDENTICAL PROPORTIONS (sc = 0.72) on grounded floor!
   - Smooth camera zoom + track-in (camNull 0.94x -> 2.04x) onto Front-Right
     Operator #6 (Chat Daring 18%) as our close-up illustration!
============================================================================ */
{
  const B = 15.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b02_nusanet_command_5stations_gag', B, B + 29.6, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 710, customFg: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 740, y: 520, rx: 360, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.30 },
    { lt: P + 10.2, x: 2680, y: 460, rx: 640, ry: 320, grad: 'url(#kkHaloCyan)', op: 0.42 },
    { lt: P + 21.4, x: 3240, y: 720, rx: 320, ry: 220, grad: 'url(#kkHaloCoral)', op: 0.72 }
  ]);

  // Act 1 (x = -300..1580): Executive Glass Briefing Suite
  const act1G = G({ 'data-is-char': '1' }, env.hero);
  R(-420, 60, 1980, 650, '#163552', 0, act1G, { opacity: '0.88' });
  [110, 550, 990].forEach((wx) => R(wx, 125, 340, 440, '#6FB4CA', 16, act1G, { opacity: '0.26' }));
  R(-420, 665, 1980, 520, '#10263E', 0, act1G);
  // Architectural Glass Partition Column between Briefing Suite & NOC Hall + Blurred Foreground Wipe Mullion
  R(1545, 30, 58, 1140, '#1B3E62', 8, act1G);
  R(1568, 60, 12, 1080, KK.CYAN_SOFT, 6, act1G, { opacity: '0.32' });
  R(1185, -80, 96, 1260, '#07142B', 12, env.fgBokeh, { opacity: '0.58', filter: 'url(#kkFgHeavyBlur)' });

  const rakaBrief = mkKurzChar(env.hero, 785, 1015, 1.06, 'raka', -1, { withClipboard: false });
  const nadiaBrief = mkKurzChar(env.hero, 1085, 1015, 1.04, 'nadia', -1, { withTablet: false });

  const otsDeskG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 90 1120 L 420 755 L 1240 755 L 1450 1120 Z', '#8A5630', otsDeskG);
  PA('M 115 1095 L 435 765 L 1225 765 L 1425 1095 Z', KK.WOOD_WARM, otsDeskG);
  drawCoffeeMugProp(otsDeskG, 475, 835, KK.GOLD_WARM, B + 0.1, V + 9.9);

  const dossierG = G({ 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  PA('M -150 -46 L 140 -54 L 168 38 L -132 48 Z', KK.CREAM_WARM, dossierG, { filter: 'url(#cardShadow)' });
  PA('M -138 -36 L 128 -42 L 134 -14 L -130 -8 Z', KK.NAVY_CARD, dossierG);
  TX(0, -18, 'BERKAS MISI NUSANET', 14, KK.GOLD_WARM, dossierG, { weight: 600, 'letter-spacing': '0.06em' });
  TX(6, 16, '2 Tugas: Daya Saing + 3 Tren', 17, KK.INK_DARK, dossierG, { weight: 600 });

  drawSolidPill(env.hero, 735, 172, 'Kasus NusaNet', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.65, { size: 36, h: 78, padX: 36, tExit: V + 9.95 });
  drawSolidPill(env.hero, 735, 285, '2 Tugas: Daya Saing + 3 Tren Prioritas', KK.CREAM_WARM, KK.INK_DARK, V + 4.80, { size: 35, h: 78, padX: 36, tExit: V + 9.95 });

  drawOTSForegroundActor(env.hero, 235, 955, 1.18, 'boss', 'left');

  // Act 2 & 3 (x = 1603..3980): Grounded 2-Tier 2.5D NOC Command Center!
  const nocHallG = G({ 'data-is-char': '1' }, env.hero);
  // Acoustic architectural NOC back wall with glass bays & ambient strip
  R(1603, 25, 2380, 465, '#11274E', 0, nocHallG, { opacity: '0.90' });
  for (let sx = 1680; sx <= 3820; sx += 260) {
    R(sx, 55, 200, 415, '#163262', 14, nocHallG, { opacity: '0.52' });
  }
  R(1603, 42, 2380, 5, KK.CYAN_SOFT, 0, nocHallG, { opacity: '0.42' });

  // Tier 1 Raised Rear Mezzanine (y = 485..604) + Glowing Step Riser + Tier 2 Front Floor (y = 614..1180)
  R(1603, 485, 2380, 119, '#0F2347', 0, nocHallG);
  R(1603, 485, 2380, 4, 'rgba(92,225,230,0.38)', 0, nocHallG);
  R(1603, 604, 2380, 10, '#1D4673', 0, nocHallG);
  R(1603, 604, 2380, 3, KK.CYAN_NEON, 0, nocHallG, { opacity: '0.55' });
  R(1603, 614, 2380, 566, '#0A1936', 0, nocHallG);
  // Subtle perspective floor tile lines so the NOC room feels solidly grounded in 2.5D!
  for (let fx = 1760; fx <= 3820; fx += 250) {
    const dx = (fx - 2730) * 0.28;
    PA('M ' + fx + ' 485 L ' + (fx + dx).toFixed(0) + ' 1160', 'none', nocHallG, {
      'data-keep-facial-detail': '1', stroke: 'rgba(92,225,230,0.10)', 'stroke-width': '2'
    });
  }
  R(1603, 938, 2380, 2, 'rgba(92,225,230,0.12)', 0, nocHallG);

  // Curved NOC Master Video Wall (x = 1785..3675, y = 62..254) holding ALL 5 Data Cards!
  PA('M 1785 72 Q 2730 36 3675 72 L 3675 256 Q 2730 224 1785 256 Z', '#16356B', nocHallG, { filter: 'url(#cardShadow)' });
  PA('M 1805 86 Q 2730 52 3655 86 L 3655 242 Q 2730 212 1805 242 Z', '#091634', nocHallG);

  const nocCards = [
    { x: 1990, y: 162, title: '80 Agen', sub: 'Berpengalaman', bg: KK.MINT_DEEP, fg: KK.WHITE_PURE, t0: 12.66 },
    { x: 2360, y: 158, title: 'Riwayat Terpusat', sub: 'Data Pelanggan', bg: '#1A3B6E', fg: KK.CYAN_NEON, t0: 14.26 },
    { x: 2730, y: 156, title: 'Bantuan 24 Jam', sub: 'Siaga Penuh', bg: '#1A3B6E', fg: KK.GOLD_WARM, t0: 16.24 },
    { x: 3100, y: 158, title: 'FCR 62%', sub: 'Kontak Pertama', bg: '#263B70', fg: KK.GOLD_WARM, t0: 18.33 },
    { x: 3470, y: 162, title: 'Chat Daring 18%', sub: 'Kapasitas Rendah !', bg: KK.CRIMSON_DEEP, fg: KK.GOLD_WARM, t0: 21.75 }
  ];
  nocCards.forEach((cd) => {
    const cg = G({ opacity: '0' }, env.hero);
    R(-152, -46, 304, 92, cd.bg, 16, cg, { filter: 'url(#cardShadow)' });
    TX(0, -5, cd.title, 24, cd.fg, cg, { weight: 600 });
    TX(0, 24, cd.sub, 17, 'rgba(255,255,255,0.88)', cg, { weight: 500 });
    animateSquashBounceProp(cg, cd.x, cd.y, V + cd.t0, { dropH: 38, squash: 0.15 });
  });

  // ALL 6 NOC Seated Operators built at IDENTICAL PROPORTION (sc = 0.72) AND IDENTICAL POSITION/ORIENTATION (facing = 1, 2x3 grid)!
  // Rear Mezzanine Row (floorY = 598, sc = 0.72, facing = 1)
  const rearOps = [
    [2080, 598, 'cs_agent', 1],
    [2650, 598, 'analyst_m', 1],
    [3220, 598, 'cs_agent', 1]
  ].map(([ox, oy, rl, fc]) => mkKurzSeatedActor(env.hero, ox, oy, 0.72, rl, fc, {
    monCol: KK.TEAL_BRIGHT, monScreen: '#13325C', deskTop: '#23477A'
  }));

  // Front Main Row (floorY = 965, sc = 0.72, facing = 1): equal 570px column spacing (2160, 2730, 3300)!
  const frontOps = [
    [2160, 965, 'analyst_m', 1],
    [2730, 965, 'cs_agent', 1]
  ].map(([ox, oy, rl, fc]) => mkKurzSeatedActor(env.hero, ox, oy, 0.72, rl, fc, {
    monCol: KK.TEAL_BRIGHT, monScreen: '#13325C', deskTop: '#23477A'
  }));

  // Station #6 (3300, 965, sc = 0.72, facing = 1): Exact same orientation, row alignment & size as all other operators!
  const chatCrisisUnit = mkKurzSeatedActor(env.hero, 3300, 965, 0.72, 'cs_agent', 1, {
    monCol: KK.CORAL_CRISIS, monScreen: '#421129', deskTop: '#2E2240'
  });

  // Clean Close-Up Callout & Incoming Chat Pills framed cleanly to the RIGHT of Station #6's monitor (0% hair/monitor overlap!)
  const closeCalloutG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-156, -36, 312, 72, KK.CRIMSON_DEEP, 16, closeCalloutG, { filter: 'url(#cardShadow)' });
  TX(0, -4, 'Chat Daring · Baru 18%', 20, KK.WHITE_PURE, closeCalloutG, { weight: 600 });
  TX(0, 21, 'Antrean Pesan Menumpuk !', 15, KK.GOLD_WARM, closeCalloutG, { weight: 600 });

  const redBubbles = [
    [3660, 814, 'Chat Masuk +12 !', 0.00],
    [3660, 864, 'Tunggu > 10 mnt', 0.24],
    [3660, 914, 'Chat Baru +8 !', 0.48]
  ].map(([bx, by, txt, off]) => {
    const bg = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    R(-78, -19, 156, 38, KK.CORAL_CRISIS, 13, bg, { filter: 'url(#cardShadow)' });
    TX(0, 6, txt, 15, KK.WHITE_PURE, bg, { weight: 600 });
    return { bg, bx, by, off };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const dosU = easeOutCubic(clamp01(lt / 0.95));
    dossierG.setAttribute('opacity', clamp01((10.9 - lt) / 0.4).toFixed(2));
    dossierG.setAttribute('transform', 'translate(' + lerp(475, 765, dosU).toFixed(1) + ',' + lerp(885, 835, dosU).toFixed(1) + ')');

    animateSceneActor(rakaBrief, t, 'presentLeft', lt >= P && vlt <= 10.0, B);
    animateSceneActor(nadiaBrief, t, 'calmFront', false, B);

    // Subtle living keyboard activity on the other 5 NOC operators so NO character looks frozen!
    rearOps.concat(frontOps).forEach((u, idx) => {
      animateSceneActor(u.ch, t + idx * 0.37, idx % 2 === 0 ? 'typeSeated' : 'idleWaitSeated', false, B);
    });

    if (vlt >= 22.05) {
      animateSceneActor(chatCrisisUnit.ch, t, 'typeFastSeated', false, B);
      setCharMoodFace(chatCrisisUnit.ch, 'sad');
      setCharSweatAndWobble(chatCrisisUnit.ch, vlt, 22.1, 27.2, undefined, undefined, 0.72);

      const callU = clamp01((vlt - 23.45) / 0.36);
      closeCalloutG.setAttribute('opacity', easeOutCubic(callU).toFixed(3));
      closeCalloutG.setAttribute('transform', 'translate(3660, 748) scale(' + (0.76 * Math.max(0.05, backOutC(callU, 1.32))).toFixed(3) + ')');

      redBubbles.forEach((rb) => {
        const bu = clamp01((vlt - (23.65 + rb.off)) / 0.32);
        const bob = Math.sin(lt * 5.2 + rb.off * 5) * 3.5;
        rb.bg.setAttribute('opacity', easeOutCubic(bu).toFixed(2));
        rb.bg.setAttribute('transform', 'translate(' + rb.bx.toFixed(1) + ',' + (rb.by + bob).toFixed(1) + ') scale(' + (0.80 * Math.max(0.05, backOutC(bu, 1.35))).toFixed(3) + ')');
      });
    } else {
      animateSceneActor(chatCrisisUnit.ch, t, 'typeSeated', false, B);
      setCharMoodFace(chatCrisisUnit.ch, 'normal');
      closeCalloutG.setAttribute('opacity', '0');
      redBubbles.forEach((rb) => rb.bg.setAttribute('opacity', '0'));
    }
  });
}

/* ============================================================================
   B03 · 00:49.00–01:10.20 · Langkah 1: Sumber daya dan kapabilitas
   - ONE continuous room floor (floorY = 855) & ONE SINGLE CONTINUOUS Raka rig!
   - Raka presents the 3 solid owned-asset cubes (x = 245), then WALKS SMOOTHLY
     (x = 245 -> 1165) with the horizontal camera pan to present the Service Counter
     & "5 Butir Utama + Sumber Data" board alongside Nadia (zero character cut!).
============================================================================ */
{
  const B = 30.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b03_step1_resources_morph_capabilities', B, B + 23.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 855, customFg: true });

  // Left Zone (x = 120..1040): Architectural Asset Vault + Blurred Foreground Column Wipe between Vault & Counter
  R(1095, -80, 92, 1260, '#07142B', 12, env.fgBokeh, { opacity: '0.52', filter: 'url(#kkFgHeavyBlur)' });
  R(340, 210, 680, 495, '#132D52', 24, env.hero, { filter: 'url(#cardShadow)' });
  R(362, 232, 636, 451, '#0D2140', 18, env.hero);
  const vaultDoor = R(362, 232, 636, 451, KK.TEAL_BRIGHT, 18, env.hero, { 'data-self-tf': '1', opacity: '0.88' });

  drawSolidPill(env.hero, 680, 138, 'Sumber Daya · Dimiliki', KK.NAVY_CARD, KK.GOLD_WARM, V + 4.42, { size: 35, h: 76, padX: 36 });

  const ownedItems = [
    { x: 485, y: 462, lbl: 'Karyawan', t0: 7.13, type: 'person' },
    { x: 680, y: 462, lbl: 'Peralatan', t0: 7.87, type: 'gearbox' },
    { x: 875, y: 462, lbl: 'Kas', t0: 8.93, type: 'cash' }
  ];
  ownedItems.forEach((it) => {
    const boxG = G({ opacity: '0' }, env.hero);
    R(-78, -88, 156, 156, KK.NAVY_CARD, 18, boxG, { filter: 'url(#cardShadow)' });
    R(-66, -76, 132, 98, '#1F3A75', 12, boxG);
    R(-66, -76, 132, 12, KK.GOLD_WARM, 6, boxG);
    if (it.type === 'person') {
      CI(0, -38, 18, KK.GOLD_WARM, boxG);
      PA('M -32 14 C -32 -12 32 -12 32 14 Z', KK.MINT_VIVID, boxG);
    } else if (it.type === 'gearbox') {
      R(-32, -48, 64, 42, KK.CYAN_SOFT, 8, boxG);
      R(-22, -38, 44, 22, KK.NAVY_CARD, 4, boxG);
      R(-14, -4, 28, 14, KK.GOLD_WARM, 3, boxG);
    } else {
      EL(0, -14, 34, 12, KK.GOLD_WARM, boxG);
      R(-34, -32, 68, 18, '#E6B038', 6, boxG);
      EL(0, -32, 34, 12, '#FFE48F', boxG);
    }
    TX(0, 50, it.lbl, 24, KK.WHITE_PURE, boxG, { weight: 600 });
    animateSquashBounceProp(boxG, it.x, it.y, V + it.t0, { dropH: 52, squash: 0.17 });
  });

  // Right Zone (x = 1360..2860): Grounded Service Counter + Pulsing Action Shield + 5-Item Evidence Board!
  const csAct = mkKurzChar(env.hero, 1745, 855, 0.94, 'cs_agent', 1);
  const custAct = mkKurzChar(env.hero, 1965, 855, 0.94, 'customer_f', -1);
  drawEnvTable(env.hero, 1855, 855, 320, 128, KK.TEAL_BRIGHT, '#142959');

  const actionShieldG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  const pulseRing = CI(0, 0, 74, 'none', actionShieldG, { 'data-keep-facial-detail': '1', stroke: KK.MINT_VIVID, 'stroke-width': '5', opacity: '0.6' });
  PA('M 0 -62 L 52 -42 L 46 14 L 0 64 L -46 14 L -52 -42 Z', KK.MINT_DEEP, actionShieldG, { filter: 'url(#kkSoftBloom)' });
  PA('M 6 -32 L -15 4 L 4 4 L -8 34 L 20 -6 L 2 -6 Z', KK.GOLD_WARM, actionShieldG);
  drawSolidPill(env.hero, 1855, 138, 'Kapabilitas · Mampu Dilakukan', KK.MINT_DEEP, KK.WHITE_PURE, V + 10.30, { size: 34, h: 76, padX: 34, icon: 'check' });

  const sheetG = G({ opacity: '0' }, env.hero);
  R(-225, -148, 450, 296, KK.CREAM_WARM, 22, sheetG, { filter: 'url(#cardShadow)' });
  R(-225, -148, 450, 58, KK.NAVY_CARD, 22, sheetG);
  TX(0, -110, '5 BUTIR UTAMA + SUMBER DATA', 22, KK.GOLD_WARM, sheetG, { weight: 600, 'letter-spacing': '0.04em' });
  TX(0, -64, 'Butir  ·  Angka  ·  Sumber', 19, '#32508C', sheetG, { weight: 600 });
  [
    ['1. Agen Ahli', '80', 'Data SDM'],
    ['2. FCR Kontak 1', '62%', 'Log Tiket'],
    ['3. Chat Daring', '18%', 'Audit QA']
  ].forEach(([bName, bNum, bSrc], idx) => {
    const ry = -18 + idx * 52;
    R(-202, ry - 20, 404, 42, idx % 2 === 0 ? '#EBF3FA' : '#DFECF7', 10, sheetG);
    TX(-102, ry + 8, bName, 20, KK.INK_DARK, sheetG, { weight: 600 });
    R(14, ry - 14, 68, 30, KK.MINT_DEEP, 8, sheetG);
    TX(48, ry + 7, bNum, 19, KK.WHITE_PURE, sheetG, { weight: 600 });
    TX(142, ry + 8, bSrc, 19, '#1F4B7A', sheetG, { weight: 600 });
  });
  TX(0, 130, '+ 2 butir lainnya terverifikasi ✓', 18, KK.MINT_DEEP, sheetG, { weight: 600 });
  animateSquashBounceProp(sheetG, 2395, 435, V + 15.50, { dropH: 58, squash: 0.16 });

  const nadiaCounter = mkKurzChar(env.hero, 2745, 855, 0.96, 'nadia', -1, { withTablet: false });
  // ONE SINGLE CONTINUOUS RAKA RIG walking seamlessly from Vault (215) to Counter (1455)!
  const rakaMain = mkKurzChar(env.hero, 215, 855, 0.98, 'raka', 1, { withClipboard: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const doorU = easeInOutCubic(clamp01(lt / 0.90));
    vaultDoor.setAttribute('height', Math.max(16, 451 * (1 - doorU * 0.94)).toFixed(1));
    vaultDoor.setAttribute('opacity', (0.88 - doorU * 0.65).toFixed(2));

    if (vlt < 10.25) {
      actionShieldG.setAttribute('opacity', '0');
    } else {
      const wIn = clamp01((vlt - 10.25) / 0.36);
      const beat = 1 + 0.06 * Math.sin(lt * 5.8);
      const rPulse = 64 + ((lt * 44) % 34);
      actionShieldG.setAttribute('opacity', easeOutCubic(wIn).toFixed(3));
      actionShieldG.setAttribute('transform', 'translate(1855, 325) scale(' + (backOutC(wIn, 1.4) * beat).toFixed(3) + ')');
      pulseRing.setAttribute('r', rPulse.toFixed(1));
      pulseRing.setAttribute('opacity', (0.62 * (1 - (rPulse - 64) / 34)).toFixed(2));
    }

    const rakaSpeaking = lt >= P && vlt <= 19.6;
    animateCharWalkSegment(rakaMain, t, 215, 1455, 855, 0.98, B + 10.15, 2.40, 'pointRight', 'presentRight', rakaSpeaking, B);
    animateSceneActor(csAct, t, vlt >= 10.2 ? 'presentRight' : 'calmFront', false, B);
    animateSceneActor(custAct, t, vlt >= 12.0 ? 'confidentChest' : 'calmFront', false, B);
    animateSceneActor(nadiaCounter, t, vlt >= 15.3 ? 'pointLeft' : 'calmFront', false, B);
  });
}

/* ============================================================================
   B04 · 01:10.20–01:27.60 · Langkah 2: Uji VRIO
   - Isometric 35° S-curve with grounded 3D plinths under Raka & Nadia,
     4 scanner gates displaying full questions, and Crown pedestal!
============================================================================ */
{
  const B = 45.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b04_step2_vrio_leaping_orb_gates', B, B + 19.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 165, noFloorRim: true, customFg: true });

  const isoGridG = G({ 'data-is-char': '1', opacity: '0.24' }, env.hero);
  for (let i = -8; i <= 12; i++) {
    const a1 = isoPt(i * 110, -500, 960, 560), a2 = isoPt(i * 110, 700, 960, 560);
    PA(`M ${a1[0].toFixed(0)} ${a1[1].toFixed(0)} L ${a2[0].toFixed(0)} ${a2[1].toFixed(0)} L ${(a2[0] + 3).toFixed(0)} ${a2[1].toFixed(0)} L ${(a1[0] + 3).toFixed(0)} ${a1[1].toFixed(0)} Z`, KK.CYAN_SOFT, isoGridG);
    const b1 = isoPt(-700, i * 110, 960, 560), b2 = isoPt(700, i * 110, 960, 560);
    PA(`M ${b1[0].toFixed(0)} ${b1[1].toFixed(0)} L ${b2[0].toFixed(0)} ${b2[1].toFixed(0)} L ${b2[0].toFixed(0)} ${(b2[1] + 3).toFixed(0)} L ${b1[0].toFixed(0)} ${(b1[1] + 3).toFixed(0)} Z`, KK.CYAN_SOFT, isoGridG);
  }

  // Grounded 3D Isometric Presenter Plinths under Raka & Nadia (zero floating characters!)
  drawIsoBox(env.hero, 215, 862, -62, -62, 124, 124, 24, '#1E427A', '#142C54', '#0C1B38');
  drawIsoBox(env.hero, 1815, 672, -62, -62, 124, 124, 24, '#1E427A', '#142C54', '#0C1B38');

  const sPathD = 'M 285 805 C 520 820 480 595 695 620 C 915 645 875 430 1085 460 C 1285 485 1285 320 1625 335';
  PA(sPathD + ' L 1625 375 C 1285 360 1285 525 1085 500 C 875 470 915 685 695 660 C 480 635 520 860 285 845 Z', '#10295A', env.hero);
  PA(sPathD, 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '9', 'stroke-dasharray': '18 12', 'stroke-linecap': 'round', opacity: '0.68' });

  const isoGates = [
    { code: 'V', qText: '[V] Bernilai?', x: 485, y: 705, px: 485, py: 792, qT: 5.00, hitT: 5.08 },
    { code: 'R', qText: '[R] Jarang dimiliki pesaing?', x: 775, y: 585, px: 785, py: 678, qT: 5.76, hitT: 6.10 },
    { code: 'I', qText: '[I] Sulit ditiru?', x: 1065, y: 470, px: 1075, py: 562, qT: 7.64, hitT: 8.05 },
    { code: 'O', qText: '[O] Organisasi siap menangkap nilai?', x: 1355, y: 365, px: 1345, py: 458, qT: 9.07, hitT: 9.65 }
  ];

  const isoGateRefs = isoGates.map((g) => {
    const gg = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    EL(g.x + 36, g.y + 18, 72, 24, 'rgba(4,9,24,0.48)', gg);
    drawIsoBox(gg, g.x - 42, g.y + 14, -18, -18, 36, 36, 128, '#2B5B9C', '#1A386B', '#11254A');
    drawIsoBox(gg, g.x + 42, g.y - 14, -18, -18, 36, 36, 128, '#2B5B9C', '#1A386B', '#11254A');
    const roof = drawIsoBox(gg, g.x, g.y, -68, -22, 136, 44, 28, KK.CYAN_SOFT, '#1B7B94', '#135369');
    roof.g.setAttribute('transform', 'translate(0, -114)');
    const badge = CI(g.x, g.y - 144, 24, KK.NAVY_CARD, gg);
    TX(g.x, g.y - 136, g.code, 21, KK.GOLD_WARM, gg, { weight: 600 });
    drawSolidPill(env.hero, g.px, g.py, g.qText, KK.NAVY_CARD, KK.WHITE_PURE, V + g.qT, { size: 24, padX: 26 });
    fxElectricSparks(env.hero, g.x, g.y - 76, V + g.hitT, KK.MINT_VIVID, 62);
    return { gg, badge, g };
  });

  drawIsoBox(env.hero, 1635, 355, -62, -62, 124, 124, 26, '#23447A', '#162C54', '#0E1D3B');
  drawIsoBox(env.hero, 1635, 329, -44, -44, 88, 88, 28, KK.GOLD_WARM, '#D99B26', '#A67214');

  drawMorphActor(env.hero, 1635, 225, [
    { t: V + 12.10, shape: 'orb', col: KK.MINT_VIVID, scale: 0.72 },
    { t: V + 12.65, shape: 'crown', col: KK.GOLD_WARM, scale: 1.08 }
  ], { haloGrad: 'url(#kkHaloGold)' });
  fxEnergySplash(env.hero, 1635, 225, V + 12.70, KK.GOLD_WARM);

  drawSolidPill(env.hero, 960, 118, 'V + R + I + O = ya semua → dasar keunggulan', KK.MINT_DEEP, KK.WHITE_PURE, V + 12.85, { size: 35, h: 78, padX: 36, icon: 'check' });

  const rakaIso = mkKurzChar(env.hero, 215, 838, 0.92, 'raka', 1, { withClipboard: false });
  const nadiaIso = mkKurzChar(env.hero, 1815, 648, 0.90, 'nadia', -1, { withTablet: false });

  const heroOrb = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 42, 'url(#kkHaloGold)', heroOrb);
  CI(0, 0, 21, KK.GOLD_WARM, heroOrb);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    isoGateRefs.forEach((gr, idx) => {
      const wIn = clamp01((lt - (0.18 + idx * 0.18)) / 0.42);
      gr.gg.setAttribute('opacity', easeOutCubic(wIn).toFixed(3));
      gr.badge.setAttribute('fill', lt >= P + gr.g.hitT ? KK.MINT_DEEP : KK.NAVY_CARD);
    });
    const vlt = lt - P;
    if (vlt < 4.45 || vlt > 12.25) {
      heroOrb.setAttribute('opacity', '0');
    } else {
      heroOrb.setAttribute('opacity', '1');
      const hops = [
        [4.45, 5.08, 305, 765, 395, 610, 485, 650],
        [5.08, 6.10, 485, 650, 630, 480, 775, 530],
        [6.10, 8.05, 775, 530, 920, 370, 1065, 415],
        [8.05, 9.65, 1065, 415, 1210, 275, 1355, 310],
        [9.65, 12.10, 1355, 310, 1495, 175, 1635, 225]
      ];
      let px = 305, py = 765, sx = 1, sy = 1;
      for (const [tA, tB, x0, y0, cx, cy, x1, y1] of hops) {
        if (vlt >= tA && vlt <= tB) {
          const u = clamp01((vlt - tA) / (tB - tA));
          const p = kkQuadBezier(x0, y0, cx, cy, x1, y1, u);
          px = p.x; py = p.y;
          const stretch = Math.sin(u * Math.PI) * 0.16;
          sx = 1 + stretch; sy = 1 / sx;
          break;
        } else if (vlt > tB) { px = x1; py = y1; }
      }
      heroOrb.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sx.toFixed(2) + ',' + sy.toFixed(2) + ')');
    }
    animateSceneActor(rakaIso, t, 'pointRight', lt >= P && vlt <= 15.7, B);
    animateSceneActor(nadiaIso, t, vlt >= 12.1 ? 'presentLeft' : 'calmFront', false, B);
  });
}

/* ============================================================================
   B05 · 01:27.60–01:36.40 · VRIO: agen lulus, dua sumber daya setara pesaing
   - Raka & Rival physically walk forward pushing their wheeled resource carts
     up to Gate [R] (carts stay cleanly in front of hands, zero body pass-through!).
============================================================================ */
{
  const B = 60.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b05_vrio_race_parity_clone_gag', B, B + 11.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 855 });

  PA('M 250 255 L 1660 198 L 1660 218 L 250 275 Z', '#183670', env.hero);
  ['V', 'R', 'I', 'O'].forEach((c, i) => {
    const gx = 480 + i * 245, gy = lerp(252, 210, i / 3);
    CI(gx, gy, 24, KK.MINT_VIVID, env.hero);
    TX(gx, gy + 8, c, 18, KK.INK_DARK, env.hero, { weight: 600 });
  });
  const topRunner = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-108, -26, 216, 52, KK.MINT_DEEP, 26, topRunner);
  TX(0, 8, '80 Agen Ahli', 22, KK.WHITE_PURE, topRunner, { weight: 600 });

  drawSolidPill(env.hero, 1585, 205, 'Lulus', KK.GOLD_WARM, KK.INK_DARK, V + 2.05, { size: 28, icon: 'check' });
  drawSolidPill(env.hero, 960, 118, 'Agen berpengalaman: V·R·I·O ✓', KK.MINT_DEEP, KK.WHITE_PURE, V + 2.15, { size: 35, h: 76, padX: 36 });

  // Gate [R] Barrier grounded cleanly on floorY = 855
  R(930, 470, 60, 385, KK.CORAL_CRISIS, 18, env.hero);
  CI(960, 520, 30, KK.NAVY_CARD, env.hero);
  TX(960, 529, 'R', 24, KK.GOLD_WARM, env.hero, { weight: 600 });

  const rakaProf = mkKurzChar(env.hero, 335, 855, 0.96, 'raka', 1, { viewAngle: 'profile', withClipboard: false });
  const rivalProf = mkKurzChar(env.hero, 1585, 855, 0.96, 'staff_manual', -1, { viewAngle: 'profile' });

  function buildWheeledCart(bgCol, txtCol, pushSide = -1) {
    const cg = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    // Ergonomic trolley push-handle aligned 1:1 with character hands at y = -236!
    const hx = pushSide * 130;
    PA('M ' + hx + ' -24 L ' + (hx + pushSide * 22) + ' -222 C ' + (hx + pushSide * 23) + ' -234 ' + (hx + pushSide * 10) + ' -238 ' + (hx - pushSide * 4) + ' -236', 'none', cg, {
      'data-keep-facial-detail': '1', stroke: KK.CYAN_SOFT, 'stroke-width': '7.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    });
    CI(hx - pushSide * 4, -236, 8.5, KK.GOLD_WARM, cg);
    R(-128, -118, 256, 98, bgCol, 18, cg, { filter: 'url(#cardShadow)' });
    R(-134, -22, 268, 12, KK.CYAN_SOFT, 6, cg);
    CI(-82, -2, 16, '#0E1C3D', cg); CI(-82, -2, 7, KK.GOLD_WARM, cg);
    CI(82, -2, 16, '#0E1C3D', cg); CI(82, -2, 7, KK.GOLD_WARM, cg);
    TX(0, -78, 'Riwayat Terpusat', 21, txtCol, cg, { weight: 600 });
    TX(0, -46, '+ Bantuan 24 Jam', 20, KK.GOLD_WARM, cg, { weight: 600 });
    return cg;
  }
  const ourCart = buildWheeledCart(KK.NAVY_CARD, KK.CYAN_NEON, -1);
  const rivalCart = buildWheeledCart('#2B1544', KK.AMBER_HOT, 1);

  fxSmokePoof(env.hero, 960, 745, V + 5.05, '#FFD0DC', 76);
  drawSolidPill(env.hero, 960, 615, '= Pesaing', KK.GOLD_WARM, KK.INK_DARK, V + 5.15, { size: 34, h: 72, padX: 30 });
  drawSolidPill(env.hero, 960, 330, 'Riwayat & Bantuan 24 jam: setara pesaing (gugur di R)', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 5.55, { size: 31, h: 72, padX: 32, icon: 'cross' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const u1 = easeOutCubic(clamp01((lt - 0.15) / 2.35));
    topRunner.setAttribute('opacity', '1');
    topRunner.setAttribute('transform', 'translate(' + lerp(360, 1365, u1).toFixed(1) + ',' + lerp(204, 158, u1).toFixed(1) + ') rotate(-2.5)');

    const vlt = lt - P;
    const rakaSpeak = lt >= P && vlt <= 7.15;
    const rakaPrePose = vlt >= 3.05 ? 'pushCart' : 'pointRight';
    const rivalPrePose = vlt >= 3.35 ? 'pushCart' : 'idle';
    const rakaEndPose = vlt >= 5.05 ? 'presentRight' : 'pushCart';
    const rivalEndPose = vlt >= 5.00 ? 'confused' : 'pushCart';
    animateCharWalkSegment(rakaProf, t, 358, 568, 855, 0.96, V + 3.15, 1.75, rakaPrePose, rakaEndPose, rakaSpeak, B);
    animateCharWalkSegment(rivalProf, t, 1562, 1352, 855, 0.96, V + 3.45, 1.45, rivalPrePose, rivalEndPose, false, B);
    setCharMoodFace(rivalProf, vlt >= 4.95 ? 'surprised' : 'normal');
    if (rivalProf.__sweatG) {
      const swEnv = (vlt >= 5.05 && vlt <= 8.50) ? Math.sin((((vlt - 5.05) * 1.6) % 1) * Math.PI) : 0;
      rivalProf.__sweatG.setAttribute('opacity', swEnv.toFixed(2));
    }

    if (vlt >= 3.05) {
      const wIn = clamp01((vlt - 3.05) / 0.28);
      const uOur = easeInOutCubic(clamp01((vlt - 3.15) / 1.75));
      const uRiv = easeInOutCubic(clamp01((vlt - 3.45) / 1.45));
      const bump = (vlt >= 4.92 && vlt <= 5.55) ? Math.sin(((vlt - 4.92) / 0.63) * Math.PI) * 18 : 0;
      ourCart.setAttribute('opacity', wIn.toFixed(2));
      ourCart.setAttribute('transform', 'translate(' + (lerp(555, 765, uOur) - bump).toFixed(1) + ', 852)');
      rivalCart.setAttribute('opacity', clamp01((vlt - 3.40) / 0.28).toFixed(2));
      rivalCart.setAttribute('transform', 'translate(' + (lerp(1365, 1155, uRiv) + bump).toFixed(1) + ', 852)');
    } else {
      ourCart.setAttribute('opacity', '0');
      rivalCart.setAttribute('opacity', '0');
    }
  });
}

/* ============================================================================
   B06 · 01:36.40–01:49.60 · FCR lolos V-R-I, tersandung di O
   - Smooth cross-fading inspection lamp, grounded characters, V-R-I light one by one,
     [O] jam fixed by "Perbaiki Organisasi ✓", and "Rekrut Baru" visibly crossed out!
============================================================================ */
{
  const B = 75.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b06_gate_o_jammed_machine_morph', B, B + 15.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 875, customFg: true });

  PA('M -80 1080 L 340 -60 L 420 -60 L 80 1080 Z', '#1A0B24', env.bgMid, { opacity: '0.65' });
  PA('M 1840 1080 L 1500 -60 L 1580 -60 L 2000 1080 Z', '#1A0B24', env.bgMid, { opacity: '0.65' });

  const workLamp = drawPhysicalInspectionLamp(env, B, 960, [
    { lt: 0.0, col: KK.GOLD_WARM, fadeGrad: 'url(#kkLampFadeGold)', op: 0.45 },
    { lt: P + 4.5, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.90 },
    { lt: P + 8.8, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.88 }
  ], 88);

  const towerG = G({ 'data-self-tf': '1' }, env.hero);
  PA('M 715 875 L 795 225 L 1125 225 L 1205 875 Z', '#2F122E', towerG);
  PA('M 750 875 L 820 252 L 1100 252 L 1170 875 Z', '#1B0A20', towerG);

  R(835, 148, 250, 68, KK.NAVY_CARD, 18, towerG, { filter: 'url(#cardShadow)' });
  TX(960, 192, 'FCR 62%', 34, KK.GOLD_WARM, towerG, { weight: 600 });

  const vriBadges = ['V', 'R', 'I'].map((c, idx) => {
    const lx = 865 + idx * 95;
    const bg = CI(lx, 315, 28, '#2A1D3D', towerG);
    const tx = TX(lx, 324, c, 22, KK.WHITE_PURE, towerG, { weight: 600 });
    return { bg, tx, trigVlt: [1.89, 2.58, 3.57][idx] };
  });

  const oCoreBadge = CI(960, 430, 38, KK.CORAL_CRISIS, towerG);
  TX(960, 440, 'O', 28, KK.WHITE_PURE, towerG, { weight: 600 });

  fxSteamWisps(env.hero, 960, 400, V + 4.60, V + 8.60, 'rgba(255,107,139,0.85)', 1.05);
  fxSmokePoof(env.hero, 960, 455, V + 4.80, '#FFB8CC', 84);

  const orgModG = G({ opacity: '0' }, env.hero);
  R(-225, -46, 450, 92, KK.MINT_DEEP, 22, orgModG, { filter: 'url(#cardShadow)' });
  TX(0, 12, 'Perbaiki Organisasi ✓', 35, KK.WHITE_PURE, orgModG, { weight: 600 });
  animateSquashBounceProp(orgModG, 960, 575, V + 8.85, { dropH: 54, squash: 0.17 });
  fxEnergySplash(env.hero, 960, 575, V + 8.95, KK.MINT_VIVID);

  const hireCardG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-170, -46, 340, 92, '#2B1538', 20, hireCardG, { filter: 'url(#cardShadow)' });
  TX(0, 10, 'Rekrut Baru', 32, '#FFD6E3', hireCardG, { weight: 600 });
  const strikeSlashA = PA('M -140 -30 L 140 30', 'none', hireCardG, { 'data-keep-facial-detail': '1', stroke: KK.CORAL_CRISIS, 'stroke-width': '9', 'stroke-linecap': 'round', opacity: '0' });
  const strikeSlashB = PA('M -140 30 L 140 -30', 'none', hireCardG, { 'data-keep-facial-detail': '1', stroke: KK.CORAL_CRISIS, 'stroke-width': '9', 'stroke-linecap': 'round', opacity: '0' });

  const rakaLow = mkKurzChar(env.hero, 395, 875, 0.98, 'raka', 1, { withClipboard: false });
  const nadiaLow = mkKurzChar(env.hero, 1545, 875, 0.96, 'nadia', -1, { withTablet: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    if (workLamp && workLamp.lampWrap) {
      workLamp.lampWrap.setAttribute('transform', 'translate(960, 0) rotate(' + (Math.sin(lt * 1.6) * 2.8).toFixed(2) + ')');
    }
    vriBadges.forEach((vb) => {
      const lit = vlt >= vb.trigVlt;
      vb.bg.setAttribute('fill', lit ? KK.MINT_VIVID : '#2A1D3D');
      vb.tx.setAttribute('fill', lit ? KK.INK_DARK : KK.WHITE_PURE);
    });
    if (vlt >= 4.65 && vlt < 8.80) {
      towerG.setAttribute('transform', 'translate(' + (Math.sin(lt * 26) * 4.2).toFixed(1) + ', 0)');
      oCoreBadge.setAttribute('fill', KK.CORAL_CRISIS);
    } else if (vlt >= 8.80) {
      towerG.setAttribute('transform', 'translate(0, 0)');
      oCoreBadge.setAttribute('fill', KK.MINT_VIVID);
    }
    if (vlt < 9.25) {
      hireCardG.setAttribute('opacity', '0');
    } else {
      const wIn = clamp01((vlt - 9.25) / 0.28);
      const xSlash = clamp01((vlt - 9.55) / 0.22);
      hireCardG.setAttribute('opacity', easeOutCubic(wIn).toFixed(3));
      hireCardG.setAttribute('transform', 'translate(1415, 355) scale(' + backOutC(wIn, 1.35).toFixed(3) + ')');
      strikeSlashA.setAttribute('opacity', xSlash.toFixed(2));
      strikeSlashB.setAttribute('opacity', xSlash.toFixed(2));
    }
    animateSceneActor(rakaLow, t, vlt >= 8.8 ? 'confidentChest' : (vlt >= 4.6 ? 'confused' : 'pointRight'), lt >= P && vlt <= 11.4, B);
    animateSceneActor(nadiaLow, t, vlt >= 8.6 ? 'presentLeft' : 'calmFront', false, B);
  });
}

/* ============================================================================
   B07 · 01:49.60–02:03.00 · Langkah 3: Rantai nilai (Potongan Melintang 2 Lantai)
   - Upper Floor: Customer Touchpoints (Lebih Baik ✓ vs Lebih Buruk ✕)
   - Lower Floor: 3 Living Backend Support Rooms (Ruang Server Sistem IT,
     Meja Koordinasi Alur SOP, & Ruang Pelatihan Agen) sending light pulses up!
============================================================================ */
{
  const B = 90.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b07_step3_value_chain_synapse', B, B + 15.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 485, noFloorRim: true, customFg: true });

  // Reinforced Cross-Section Structural Slab separating Frontline Floor (above) & Backend Operations Floor (below)
  R(-400, 484, 2720, 32, '#24496E', 0, env.hero);
  for (let gx = -320; gx <= 2200; gx += 120) {
    R(gx, 493, 56, 8, '#376996', 4, env.hero, { opacity: '0.55' });
  }
  R(-400, 516, 2720, 560, '#08142E', 0, env.hero);
  R(-400, 832, 2720, 12, '#1A3A6E', 0, env.hero);
  R(-400, 832, 2720, 4, KK.CYAN_SOFT, 0, env.hero, { opacity: '0.45' });

  // Upper Floor: Customer-Facing Activities
  drawSolidPill(env.hero, 960, 68, 'Aktivitas yang dirasakan pelanggan', KK.NAVY_CARD, KK.GOLD_WARM, V + 3.25, { size: 35, h: 74, padX: 36 });
  drawEnvTable(env.hero, 675, 485, 220, 96, KK.TEAL_BRIGHT, '#152A5C');
  const csRep = mkKurzChar(env.hero, 575, 485, 0.70, 'cs_agent', 1);
  const custGood = mkKurzChar(env.hero, 795, 485, 0.70, 'customer_f', -1);
  const custBad = mkKurzChar(env.hero, 1085, 485, 0.70, 'customer_m', -1);
  const rakaUpper = mkKurzChar(env.hero, 1325, 485, 0.78, 'raka', -1, { withClipboard: false });

  drawSolidPill(env.hero, 325, 280, 'Lebih Baik', KK.MINT_DEEP, KK.WHITE_PURE, V + 5.25, { size: 31, h: 66, padX: 28, icon: 'check' });
  drawSolidPill(env.hero, 1615, 280, 'Lebih Buruk', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 6.25, { size: 31, h: 66, padX: 28, icon: 'cross' });

  // Lower Floor: Backend Support Operations + Nadia on Left Walkway (zero overlap with Bay 1, zero non-contextual devices!)
  const nadiaSub = mkKurzChar(env.hero, 165, 832, 0.68, 'nadia', 1, { withTablet: false });

  // ---------------- BACKEND BAY 1: RUANG SISTEM IT & SERVER CRM (x = 316..712, y = 584..832) ----------------
  const bayItG = G({ opacity: '0', 'data-is-char': '1' }, env.hero);
  R(316, 584, 396, 248, '#0F234C', 16, bayItG, { filter: 'url(#cardShadow)' });
  R(328, 592, 372, 232, '#0A1838', 12, bayItG);
  R(360, 592, 308, 6, KK.CYAN_NEON, 3, bayItG, { opacity: '0.45' });
  // Dual High-Density Server Racks with Blinking LEDs
  const serverLeds = [];
  [344, 422].forEach((rx, rIdx) => {
    R(rx, 610, 66, 148, '#132B59', 8, bayItG);
    R(rx + 6, 618, 54, 132, '#07122B', 5, bayItG);
    for (let row = 0; row < 5; row++) {
      const sy = 626 + row * 24;
      R(rx + 10, sy, 46, 16, '#16346B', 3, bayItG);
      R(rx + 14, sy + 6, 22, 4, '#3B6EA5', 2, bayItG);
      const led = CI(rx + 46, sy + 8, 3.4, (row + rIdx) % 2 === 0 ? KK.CYAN_NEON : KK.MINT_VIVID, bayItG);
      serverLeds.push({ led, ph: rIdx * 1.7 + row * 0.9 });
    }
  });
  // CRM Database Terminal Desk + Live Screen + Backend IT Engineer
  R(506, 720, 128, 12, KK.WOOD_WARM, 4, bayItG);
  R(518, 732, 104, 92, '#152A5C', 6, bayItG);
  R(518, 650, 96, 62, '#163870', 8, bayItG);
  R(524, 656, 84, 50, '#081736', 5, bayItG);
  R(532, 665, 48, 7, KK.CYAN_NEON, 3, bayItG);
  R(532, 678, 66, 6, KK.MINT_VIVID, 3, bayItG);
  R(532, 690, 54, 6, KK.GOLD_WARM, 3, bayItG);
  R(560, 712, 12, 10, '#274E82', 2, bayItG);
  const itEng = mkKurzChar(bayItG, 652, 830, 0.50, 'analyst_m', -1, { glasses: true });
  R(340, 772, 184, 44, '#15254E', 14, bayItG, { filter: 'url(#cardShadow)' });
  TX(432, 801, 'Sistem IT', 23, KK.CYAN_NEON, bayItG, { weight: 600 });

  // ---------------- BACKEND BAY 2: MEJA KOORDINASI ALUR SOP (x = 762..1158, y = 584..832) ----------------
  const baySopG = G({ opacity: '0', 'data-is-char': '1' }, env.hero);
  R(762, 584, 396, 248, '#0F234C', 16, baySopG, { filter: 'url(#cardShadow)' });
  R(774, 592, 372, 232, '#0A1838', 12, baySopG);
  R(806, 592, 308, 6, KK.MINT_VIVID, 3, baySopG, { opacity: '0.45' });
  // Illuminated 3-Stage SOP Workflow Routing Board
  R(788, 610, 244, 138, '#143265', 12, baySopG);
  R(796, 618, 228, 122, '#081838', 8, baySopG);
  TX(910, 640, 'ALUR TIKET SOP', 13, KK.MINT_VIVID, baySopG, { weight: 600, 'letter-spacing': '0.06em' });
  PA('M 832 686 L 988 686', 'none', baySopG, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_SOFT, 'stroke-width': '4', 'stroke-dasharray': '8 6' });
  [
    [832, '1', KK.CYAN_NEON, 'Terima'],
    [910, '2', KK.GOLD_WARM, 'Proses'],
    [988, '3', KK.MINT_VIVID, 'Tuntas']
  ].forEach(([nx, num, col, sub]) => {
    CI(nx, 686, 17, col, baySopG);
    TX(nx, 692, num, 14, KK.INK_DARK, baySopG, { weight: 600 });
    TX(nx, 724, sub, 12, KK.WHITE_PURE, baySopG, { weight: 600 });
  });
  const sopTicketDot = CI(832, 660, 6.5, KK.GOLD_WARM, baySopG, { filter: 'url(#kkSoftBloom)' });
  const sopCoord = mkKurzChar(baySopG, 1096, 830, 0.50, 'cs_agent', -1);
  R(812, 772, 188, 44, '#15254E', 14, baySopG, { filter: 'url(#cardShadow)' });
  TX(906, 801, 'Alur SOP', 23, KK.MINT_VIVID, baySopG, { weight: 600 });

  // ---------------- BACKEND BAY 3: RUANG PELATIHAN AGEN (x = 1208..1604, y = 584..832) ----------------
  const bayTrainG = G({ opacity: '0', 'data-is-char': '1' }, env.hero);
  R(1208, 584, 396, 248, '#0F234C', 16, bayTrainG, { filter: 'url(#cardShadow)' });
  R(1220, 592, 372, 232, '#0A1838', 12, bayTrainG);
  R(1252, 592, 308, 6, KK.GOLD_WARM, 3, bayTrainG, { opacity: '0.45' });
  // Interactive Academy Presentation Board + Skill Progress Bar
  R(1232, 610, 188, 138, '#1A3668', 12, bayTrainG);
  R(1240, 618, 172, 122, '#0B1B3D', 8, bayTrainG);
  TX(1326, 642, 'MODUL AGEN', 13, KK.GOLD_WARM, bayTrainG, { weight: 600, 'letter-spacing': '0.06em' });
  R(1258, 660, 136, 14, '#183366', 7, bayTrainG);
  const trainSkillBar = R(1258, 660, 108, 14, KK.MINT_VIVID, 7, bayTrainG);
  R(1258, 686, 136, 14, '#183366', 7, bayTrainG);
  const trainSkillBar2 = R(1258, 686, 92, 14, KK.GOLD_WARM, 7, bayTrainG);
  CI(1326, 718, 11, KK.MINT_DEEP, bayTrainG);
  TX(1326, 723, '✓', 13, KK.WHITE_PURE, bayTrainG, { weight: 600 });
  const trainCoach = mkKurzChar(bayTrainG, 1462, 830, 0.49, 'assumption_exec', 1);
  const trainAgent = mkKurzChar(bayTrainG, 1548, 830, 0.49, 'cs_agent', -1);
  R(1232, 772, 188, 44, '#15254E', 14, bayTrainG, { filter: 'url(#cardShadow)' });
  TX(1326, 801, 'Pelatihan', 23, KK.GOLD_WARM, bayTrainG, { weight: 600 });

  // 3 Vertical Backend-to-Frontline Connection Conduits rising straight through the floor slab!
  const backendBays = [
    { g: bayItG, x: 514, col: KK.CYAN_NEON, t0: 8.12 },
    { g: baySopG, x: 960, col: KK.MINT_VIVID, t0: 8.30 },
    { g: bayTrainG, x: 1406, col: KK.GOLD_WARM, t0: 8.48 }
  ].map((b) => {
    const shaft = R(b.x - 10, 484, 20, 100, '#102952', 6, env.hero, { opacity: '0' });
    const pipe = PA('M ' + b.x + ' 584 L ' + b.x + ' 485', 'none', env.hero, {
      'data-keep-facial-detail': '1', stroke: b.col, 'stroke-width': '7', 'stroke-dasharray': '12 8', opacity: '0'
    });
    const pulse = CI(b.x, 584, 10.5, b.col, env.hero, { opacity: '0', filter: 'url(#kkSoftBloom)' });
    return { ...b, shaft, pipe, pulse };
  });
  // Render solid header pill ABOVE conduits so center dashed line never crosses over text!
  drawSolidPill(env.hero, 960, 546, 'Aktivitas pendukung', KK.NAVY_CARD, KK.CYAN_NEON, V + 8.05, { size: 28, h: 54, padX: 30 });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;

    backendBays.forEach((b, idx) => {
      const wIn = easeOutCubic(clamp01((vlt - b.t0) / 0.40));
      b.g.setAttribute('opacity', wIn.toFixed(3));
      b.g.setAttribute('transform', 'translate(0,' + ((1 - wIn) * 18).toFixed(1) + ')');
      const pOp = clamp01((vlt - (b.t0 + 0.16)) / 0.32);
      b.shaft.setAttribute('opacity', (pOp * 0.72).toFixed(2));
      b.pipe.setAttribute('opacity', pOp.toFixed(2));
      b.pulse.setAttribute('opacity', pOp.toFixed(2));
      if (pOp > 0) {
        const u = ((lt * 1.15) + idx * 0.33) % 1;
        b.pulse.setAttribute('cy', lerp(580, 488, u).toFixed(1));
      }
    });

    // Living micro-animations inside all 3 Backend Bays!
    serverLeds.forEach(({ led, ph }) => {
      led.setAttribute('opacity', (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(lt * 7.2 + ph))).toFixed(2));
    });
    const sopU = (lt * 0.75) % 1;
    sopTicketDot.setAttribute('cx', lerp(832, 988, easeInOutCubic(sopU)).toFixed(1));
    const barFill = 64 + 66 * (0.5 + 0.5 * Math.sin(lt * 1.8));
    trainSkillBar.setAttribute('width', barFill.toFixed(1));
    trainSkillBar2.setAttribute('width', (52 + 64 * (0.5 + 0.5 * Math.cos(lt * 1.5))).toFixed(1));

    animateSceneActor(itEng, t, 'pointLeft', false, B);
    animateSceneActor(sopCoord, t, 'presentLeft', false, B);
    animateSceneActor(trainCoach, t, 'presentRight', false, B);
    animateSceneActor(trainAgent, t, 'calmFront', false, B);

    animateSceneActor(csRep, t, 'presentRight', false, B);
    animateSceneActor(custGood, t, 'confidentChest', false, B);
    setCharMoodFace(custGood, 'happy');
    animateSceneActor(custBad, t, 'ponderChin', false, B);
    setCharMoodFace(custBad, vlt >= 6.0 ? 'sad' : 'normal');
    animateSceneActor(rakaUpper, t, 'pointLeft', lt >= P && vlt <= 11.6, B);
    animateSceneActor(nadiaSub, t, 'presentRight', false, B);
  });
}

/* ============================================================================
   B08 · 02:03.00–02:19.40 · Hambatan: tiket Operasi tertahan 3 hari
   - Studio-Style Gently Animated Over-The-Shoulder Ops Coordinator in bottom-left
     foreground (clear 0% overlap with Backlog Monitor!) + ONE continuous Raka rig!
============================================================================ */
{
  const B = 105.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b08_3day_backlog_gag_magnifier_trace', B, B + 18.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 855, customFg: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1060, y: 445, rx: 420, ry: 280, grad: 'url(#kkHaloCoral)', op: 0.68 },
    { lt: P + 9.9, x: 2700, y: 500, rx: 480, ry: 280, grad: 'url(#kkHaloCyan)', op: 0.56 }
  ]);

  const monG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 540 135 L 1545 92 L 1545 765 L 540 720 Z', '#1D0C29', monG, { filter: 'url(#cardShadow)' });
  PA('M 568 162 L 1512 124 L 1512 732 L 568 692 Z', '#2D0E26', monG);
  R(995, 738, 92, 117, '#190B24', 10, monG);

  const pipG = G({ opacity: '0' }, env.hero);
  R(-160, -56, 320, 112, '#0E333C', 18, pipG, { filter: 'url(#cardShadow)' });
  CI(-108, 0, 26, KK.MINT_VIVID, pipG);
  TX(-108, 8, 'CS', 18, KK.INK_DARK, pipG, { weight: 600 });
  TX(24, -8, 'Agen CS Sigap ✓', 23, KK.WHITE_PURE, pipG, { weight: 600 });
  TX(24, 24, 'Teruskan Cepat', 18, KK.MINT_VIVID, pipG, { weight: 600 });
  animateSquashBounceProp(pipG, 760, 255, V + 2.95, { dropH: 38, squash: 0.16 });

  const fcrLowG = G({ opacity: '0' }, env.hero);
  R(-160, -56, 320, 112, KK.CRIMSON_DEEP, 18, fcrLowG, { filter: 'url(#cardShadow)' });
  TX(0, -6, 'FCR 62% ↓', 33, KK.GOLD_WARM, fcrLowG, { weight: 600 });
  TX(0, 28, 'Penyelesaian Rendah', 19, KK.WHITE_PURE, fcrLowG, { weight: 600 });
  animateSquashBounceProp(fcrLowG, 760, 445, V + 1.45, { dropH: 42, squash: 0.18 });

  const redBarG = G({ opacity: '0' }, env.hero);
  R(-275, -46, 550, 92, KK.CORAL_CRISIS, 18, redBarG, { filter: 'url(#cardShadow)' });
  TX(0, -6, 'TIKET OPERASI TERTAHAN', 25, KK.WHITE_PURE, redBarG, { weight: 600 });
  TX(0, 26, 'RATA-RATA 3 HARI !', 24, KK.GOLD_WARM, redBarG, { weight: 600 });
  animateSquashBounceProp(redBarG, 1220, 255, V + 5.95, { dropH: 44, squash: 0.19 });

  for (let i = 0; i < 3; i++) {
    const card = G({ opacity: '0' }, env.hero);
    R(-225, -26, 450, 52, i % 2 === 0 ? '#9E1B42' : '#7A1533', 14, card);
    TX(0, 8, 'Antrean Operasi #' + (401 + i) + ' · Hari ke-3', 20, '#FFE3EC', card, { weight: 600 });
    animateSquashBounceProp(card, 1220, 362 + i * 72, V + 6.45 + i * 0.20, { dropH: 18 });
  }

  PA('M -80 1120 L 260 832 L 860 855 L 900 1120 Z', '#211332', env.hero);
  drawCoffeeMugProp(env.hero, 545, 855, KK.AMBER_HOT, B + 0.05, V + 9.9);
  const otsOpsFg = drawOTSForegroundActor(env.hero, 295, 925, 1.12, 'ops', 'left');

  // Act 2 (x = 2050..3480): Seamless 4-Node Case-Trace Board in the SAME room + Foreground Pillar Wipe!
  R(1565, -80, 96, 1260, '#0C0616', 12, env.fgBokeh, { opacity: '0.56', filter: 'url(#kkFgHeavyBlur)' });
  R(2115, 285, 1170, 455, '#132B59', 26, env.hero, { filter: 'url(#cardShadow)' });
  drawSolidPill(env.hero, 2700, 178, 'Telusuri 1 Kasus Nyata', KK.NAVY_CARD, KK.GOLD_WARM, V + 10.15, { size: 35, h: 76, padX: 36, icon: 'check' });

  PA('M 2260 505 L 3140 505', 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_SOFT, 'stroke-width': '7', 'stroke-dasharray': '16 10' });
  const traceNodes = [
    { x: 2260, lbl: 'Pelanggan', time: '00:00', col: KK.CYAN_NEON },
    { x: 2550, lbl: 'Agen', time: '2 mnt ✓', col: KK.MINT_VIVID },
    { x: 2850, lbl: 'Operasi', time: '3 Hari !', col: KK.CORAL_CRISIS },
    { x: 3140, lbl: 'Selesai', time: 'Tuntas', col: KK.GOLD_WARM }
  ];
  let opsAlertRing = null;
  traceNodes.forEach((nd, i) => {
    if (i === 2) {
      opsAlertRing = CI(nd.x, 505, 56, 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CORAL_CRISIS, 'stroke-width': '7', opacity: '0' });
    }
    CI(nd.x, 505, 35, nd.col, env.hero);
    TX(nd.x, 514, String(i + 1), 22, i === 2 ? KK.WHITE_PURE : KK.INK_DARK, env.hero, { weight: 600 });
    TX(nd.x, 582, nd.lbl, 24, KK.WHITE_PURE, env.hero, { weight: 600 });
    R(nd.x - 66, 610, 132, 38, i === 2 ? KK.CRIMSON_DEEP : KK.NAVY_CARD, 12, env.hero);
    TX(nd.x, 636, nd.time, 19, i === 2 ? KK.GOLD_WARM : KK.CYAN_SOFT, env.hero, { weight: 600 });
  });

  const movingTicketG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-62, -30, 124, 60, KK.CREAM_WARM, 12, movingTicketG, { filter: 'url(#cardShadow)' });
  TX(0, 7, 'TIKET #1', 19, KK.INK_DARK, movingTicketG, { weight: 600 });

  const magLens = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 72, 'rgba(0,229,255,0.18)', magLens);
  PA('M -58 0 A 58 58 0 1 0 58 0 A 58 58 0 1 0 -58 0 M -72 0 A 72 72 0 1 1 72 0 A 72 72 0 1 1 -72 0 Z', KK.CYAN_NEON, magLens);
  R(42, 42, 18, 60, KK.GOLD_WARM, 8, magLens, { transform: 'rotate(-45 42 42)' });

  const nadiaTrace = mkKurzChar(env.hero, 3455, 855, 0.96, 'nadia', -1, { withTablet: false });
  // ONE continuous Raka rig across Zone 1 & Zone 2!
  const rakaTrace = mkKurzChar(env.hero, 1695, 855, 0.98, 'raka', 1, { withClipboard: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const otsShift = (camNull.cx - 945) * -0.09;
    otsOpsFg.setAttribute('transform', 'translate(' + (295 + otsShift).toFixed(1) + ', 925) scale(1.12)');

    if (vlt < 10.05) {
      movingTicketG.setAttribute('opacity', '0');
      magLens.setAttribute('opacity', '0');
      if (opsAlertRing) opsAlertRing.setAttribute('opacity', '0');
    } else {
      const op = clamp01((vlt - 10.05) / 0.30);
      let tx = 2260;
      if (vlt < 11.20) tx = lerp(2260, 2550, easeInOutCubic(clamp01((vlt - 10.15) / 0.95)));
      else if (vlt < 12.10) tx = lerp(2550, 2850, easeInOutCubic(clamp01((vlt - 11.20) / 0.85)));
      else if (vlt < 13.75) tx = 2850;
      else tx = lerp(2850, 3140, easeInOutCubic(clamp01((vlt - 13.75) / 0.95)));

      movingTicketG.setAttribute('opacity', op.toFixed(2));
      movingTicketG.setAttribute('transform', 'translate(' + tx.toFixed(1) + ', 418)');
      magLens.setAttribute('opacity', op.toFixed(2));
      magLens.setAttribute('transform', 'translate(' + tx.toFixed(1) + ', 496)');
      if (opsAlertRing) {
        const blink = vlt >= 12.0 ? (0.35 + 0.65 * Math.abs(Math.sin(lt * 8.5))) : 0;
        opsAlertRing.setAttribute('opacity', blink.toFixed(2));
        opsAlertRing.setAttribute('r', (50 + blink * 13).toFixed(1));
      }
    }
    const rakaSpeak = lt >= P && vlt <= 14.9;
    animateCharWalkSegment(rakaTrace, t, 1695, 1925, 855, 0.98, B + 10.20, 1.75, 'presentLeft', 'pointRight', rakaSpeak, B);
    animateSceneActor(nadiaTrace, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   B09 · 02:21.70–02:53.30 · Langkah 4: SWOT dalam satu ruang berkesinambungan
   - Continuous 1-room 3-zone scene:
     Zone 1: Evidence Desk + SWOT Wall (S & W)
     Zone 2: 16:9 Panoramic Sunset Window with Track Matte (<clipPath>), Z-Space
             6-Layer Depth Rig, Null Parenting, & Dynamic Spacing — Camera zooms IN
             (z = 2.25x) right INTO the living UKM street scene (Kedai UKM chat app
             vs Pesaing Mandiri 24/7 kiosk)!
     Zone 3: Camera pulls back & glides past blurred column to CS Agent Training Desk!
============================================================================ */
{
  const B = 120.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b09_step4_swot_unified_story', B, B + 33.8, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 855, customFg: true });

  const roomArchG = G({ 'data-is-char': '1' }, env.hero);
  const sunsetWinDefs = N('defs', {}, roomArchG);
  const sunsetWinGrad = N('linearGradient', { id: 'b09SunsetWinGrad', x1: '0', y1: '0', x2: '0', y2: '1' }, sunsetWinDefs);
  N('stop', { offset: '0%', 'stop-color': '#182C59' }, sunsetWinGrad);
  N('stop', { offset: '44%', 'stop-color': '#495584' }, sunsetWinGrad);
  N('stop', { offset: '76%', 'stop-color': '#DE8856' }, sunsetWinGrad);
  N('stop', { offset: '100%', 'stop-color': '#FFD27D' }, sunsetWinGrad);

  R(-320, 40, 5200, 815, '#0D1E42', 0, roomArchG);
  R(-320, 82, 5200, 8, 'rgba(92,225,230,0.28)', 0, roomArchG);
  for (let wx = 120; wx <= 4680; wx += 420) R(wx, 118, 360, 695, '#10244E', 16, roomArchG, { opacity: '0.52' });
  PA('M 1820 205 L 2780 205 L 3660 855 L 2380 855 Z', 'url(#kkLampFadeGold)', roomArchG, { opacity: '0.44' });
  R(-320, 838, 5200, 18, KK.WOOD_DARK, 0, roomArchG);
  R(-320, 855, 5200, 360, '#091530', 0, roomArchG);

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1320, y: 455, rx: 450, ry: 255, grad: 'url(#kkHaloCyan)', op: 0.44 },
    { lt: P + 11.4, x: 1140, y: 395, rx: 350, ry: 215, grad: 'url(#kkHaloGold)', op: 0.60 },
    { lt: P + 15.0, x: 1140, y: 590, rx: 350, ry: 215, grad: 'url(#kkHaloCoral)', op: 0.56 },
    { lt: P + 19.3, x: 2300, y: 450, rx: 520, ry: 290, grad: 'url(#kkHaloGold)', op: 0.58 },
    { lt: P + 26.5, x: 3515, y: 545, rx: 470, ry: 285, grad: 'url(#kkHaloGold)', op: 0.68 }
  ]);

  // Zone 1: Evidence Desk (x = 675) + SWOT Wall (x = 945..1685)
  drawEnvTable(env.hero, 675, 855, 250, 138, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(env.hero, 595, 715, 3, KK.TEAL_BRIGHT, '#197D8A');
  R(655, 704, 115, 13, KK.CYAN_NEON, 6, env.hero, { opacity: '0.86' });
  const scanBeam = PA('M 770 710 L 902 710 L 902 465 L 948 465', 'none', env.hero, {
    'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '5', 'stroke-dasharray': '12 8', opacity: '0.28'
  });

  const dossierCardG = G({ opacity: '0' }, env.hero);
  R(-90, -80, 180, 160, KK.CREAM_WARM, 18, dossierCardG, { filter: 'url(#cardShadow)' });
  R(-60, -22, 22, 46, KK.TEAL_BRIGHT, 4, dossierCardG);
  R(-28, -44, 22, 68, KK.MINT_VIVID, 4, dossierCardG);
  R(4, -60, 22, 84, KK.CYAN_NEON, 4, dossierCardG);
  CI(42, -16, 21, KK.GOLD_WARM, dossierCardG);
  CI(42, -16, 12, '#143D59', dossierCardG);
  TX(0, 54, 'Hasil Analisis ✓', 21, KK.MINT_DEEP, dossierCardG, { weight: 600 });
  animateSquashBounceProp(dossierCardG, 685, 575, V + 8.32, { dropH: 48, squash: 0.16, tExit: V + 11.40 });

  const kesanNoteG = G({ opacity: '0' }, env.hero);
  const kesanTilt = G({ transform: 'rotate(-7)' }, kesanNoteG);
  R(-76, -54, 152, 108, KK.PINK_WEAK, 16, kesanTilt, { filter: 'url(#cardShadow)' });
  TX(0, 10, 'Kesan ?', 27, KK.CRIMSON_DEEP, kesanTilt, { weight: 600 });
  animateSquashBounceProp(kesanNoteG, 685, 345, V + 9.68, { dropH: 38, squash: 0.18, tExit: V + 10.62 });
  fxSmokePoof(env.hero, 685, 345, V + 10.60, '#FFD6E3', 80);

  const swotWallNull = mkNullRig(env.hero, 0, 0, 1);
  const swotWallG = swotWallNull.el;
  R(945, 210, 740, 506, KK.NAVY_CARD, 24, swotWallG, { filter: 'url(#cardShadow)' });
  R(957, 222, 716, 482, '#0A1736', 18, swotWallG);
  const qSBox = R(969, 294, 336, 192, '#1E2538', 16, swotWallG);
  const qWBox = R(969, 500, 336, 192, '#2A152C', 16, swotWallG);
  const qOBox = R(1325, 294, 336, 192, '#112948', 16, swotWallG);
  const qTBox = R(1325, 500, 336, 192, '#291D24', 16, swotWallG);

  [
    [1005, 332, 'S', KK.GOLD_WARM, KK.INK_DARK],
    [1005, 538, 'W', KK.PINK_WEAK, KK.CRIMSON_DEEP],
    [1361, 332, 'O', KK.MINT_DEEP, KK.WHITE_PURE],
    [1361, 538, 'T', KK.CRIMSON_DEEP, KK.WHITE_PURE]
  ].forEach(([bx, by, ltr, bg, fg]) => {
    R(bx - 22, by - 22, 44, 44, bg, 12, swotWallG);
    TX(bx, by + 9, ltr, 25, fg, swotWallG, { weight: 600 });
  });

  drawSolidPill(swotWallG, 1315, 132, 'Langkah 4 · Matriks SWOT', KK.NAVY_CARD, KK.GOLD_WARM, V + 0.36, { size: 35, h: 76, padX: 36, tExit: B + 19.65 });
  drawSolidPill(swotWallG, 1137, 254, 'Dalam (S, W)', KK.MINT_DEEP, KK.WHITE_PURE, V + 3.32, { size: 25, w: 268 });
  drawSolidPill(swotWallG, 1493, 254, 'Luar (O, T)', '#1F356E', KK.GOLD_WARM, V + 5.55, { size: 25, w: 268 });

  drawSolidPill(swotWallG, 1142, 405, '80 Agen Ahli ✓', KK.GOLD_WARM, KK.INK_DARK, V + 11.45, { size: 25, w: 288 });
  drawSolidPill(swotWallG, 1142, 610, '18% Chat Daring ✕', KK.PINK_WEAK, KK.CRIMSON_DEEP, V + 15.05, { size: 24, w: 302 });
  drawSolidPill(swotWallG, 1498, 405, 'Aplikasi Pesan UKM ✓', KK.MINT_DEEP, KK.WHITE_PURE, B + 20.55, { size: 22, w: 312 });
  drawSolidPill(swotWallG, 1498, 610, 'Layanan Mandiri Pesaing ✕', KK.CRIMSON_DEEP, KK.WHITE_PURE, B + 24.45, { size: 20, w: 318 });

  // =========================================================================
  // Zone 2 (x = 1800..2800): 16:9 Panoramic Sunset Window + Portal Zoom-In
  // Protected by Track Matte (<clipPath id="b09UkmWindowMatte">), Z-Space
  // 6-Plane Depth Sorting, Parenting Nulls, & Dynamic Spacing Expressions!
  // =========================================================================
  const winOuterNull = mkNullRig(env.hero, 0, 0, 1);
  R(1800, 160, 1000, 580, '#122752', 26, winOuterNull.el, { filter: 'url(#cardShadow)' });
  R(1812, 172, 976, 556, '#0B1A3B', 22, winOuterNull.el);

  const winMatte = mkTrackMatte(sunsetWinDefs, 'b09UkmWindowMatte', 1820, 180, 960, 540, 18, winOuterNull.el);
  const ukmZ = mkZDepthRig(winMatte.matteG, [
    { key: 'zSkyFar', factor: -0.08 },
    { key: 'zCityMid', factor: -0.04 },
    { key: 'zStreetBack', factor: -0.015 },
    { key: 'zActorHero', factor: 0.00 },
    { key: 'zUiOverlay', factor: 0.018 },
    { key: 'zGlassFg', factor: 0.035 }
  ]);

  // Z-Layer 1: Far Sunset Sky, Sun Orb & Drifting Twilight Clouds
  R(1720, 130, 1160, 640, 'url(#b09SunsetWinGrad)', 0, ukmZ.planes.zSkyFar.el);
  CI(2485, 258, 92, 'url(#kkHaloGold)', ukmZ.planes.zSkyFar.el, { opacity: '0.72' });
  CI(2485, 258, 38, '#FFEAA3', ukmZ.planes.zSkyFar.el, { opacity: '0.92' });
  PA('M 1885 256 C 1885 242 1906 238 1916 246 C 1928 232 1956 234 1965 248 C 1982 248 1984 266 1966 266 L 1894 266 C 1882 266 1882 258 1885 256 Z', '#FFF3D6', ukmZ.planes.zSkyFar.el, { opacity: '0.36' });
  PA('M 2275 232 C 2275 220 2294 216 2304 223 C 2314 211 2338 213 2346 225 C 2360 225 2362 240 2346 240 L 2284 240 Z', '#FFF3D6', ukmZ.planes.zSkyFar.el, { opacity: '0.30' });

  // Z-Layer 2: Midground Shophouse Silhouettes & Neighborhood Street Sidewalk
  [
    [1830, 392, 92, 205, '#273D68'],
    [1932, 356, 108, 241, '#203358'],
    [2052, 378, 96, 219, '#28406B'],
    [2210, 368, 104, 229, '#22365C'],
    [2332, 348, 114, 249, '#1E3052'],
    [2462, 382, 98, 215, '#273D68'],
    [2574, 360, 116, 237, '#203358'],
    [2700, 396, 88, 201, '#273D68']
  ].forEach(([bx, by, bw, bh, col], bi) => {
    R(bx, by, bw, bh, col, 8, ukmZ.planes.zCityMid.el, { opacity: '0.72' });
    for (let wy = by + 22; wy < by + bh - 36; wy += 32) {
      R(bx + 16, wy, 18, 14, bi % 2 === 0 ? '#FFE29A' : '#8BE9F5', 3, ukmZ.planes.zCityMid.el, { opacity: '0.28' });
      if (bw > 94) R(bx + bw - 34, wy, 18, 14, '#FFE29A', 3, ukmZ.planes.zCityMid.el, { opacity: '0.22' });
    }
  });
  R(1740, 586, 1120, 72, '#1A3459', 0, ukmZ.planes.zCityMid.el);
  R(1740, 586, 1120, 7, '#35618F', 0, ukmZ.planes.zCityMid.el);
  R(1740, 656, 1120, 84, '#0E1E3B', 0, ukmZ.planes.zCityMid.el);
  for (let rx = 1810; rx <= 2760; rx += 92) {
    R(rx, 690, 48, 6, '#3B5C85', 3, ukmZ.planes.zCityMid.el, { opacity: '0.62' });
  }

  // Z-Layer 3: Street Architecture Parented to 3 Spatial Null Objects (Zero Collision!)
  // 3A. Left Null: Kedai UKM Maju Storefront (x = 2065, y = 626)
  const ukmShopNull = mkNullRig(ukmZ.planes.zStreetBack.el, 2065, 626, 1);
  EL(0, 8, 152, 12, 'rgba(6,12,28,0.36)', ukmShopNull.el);
  R(-138, -148, 276, 148, '#1D4970', 14, ukmShopNull.el);
  R(-120, -108, 158, 72, '#FFE6A8', 10, ukmShopNull.el);
  // Warm interior display & neatly stacked UKM order boxes
  R(-104, -68, 32, 26, '#D9823B', 5, ukmShopNull.el);
  R(-66, -76, 34, 34, '#22A6B3', 5, ukmShopNull.el);
  R(-26, -64, 28, 22, '#2ED598', 5, ukmShopNull.el);
  R(-126, -38, 172, 12, KK.WOOD_WARM, 5, ukmShopNull.el);
  // Shop Doorway on right side
  R(52, -108, 64, 108, '#122D4D', 8, ukmShopNull.el);
  R(64, -84, 40, 22, KK.MINT_DEEP, 6, ukmShopNull.el);
  TX(84, -68, 'BUKA', 10, KK.WHITE_PURE, ukmShopNull.el, { weight: 600 });
  // Striped Terracotta-Gold Awning + Signboard (top at 626 - 204 = y = 422 -> huge sky headroom above!)
  PA('M -152 -146 L -128 -180 L 128 -180 L 152 -146 Z', KK.AMBER_HOT, ukmShopNull.el);
  [-108, -54, 0, 54, 108].forEach((sx) => {
    PA('M ' + (sx - 16) + ' -146 L ' + (sx - 12) + ' -180 L ' + (sx + 12) + ' -180 L ' + (sx + 16) + ' -146 Z', '#FFF3D6', ukmShopNull.el, { opacity: '0.82' });
  });
  R(-96, -208, 192, 28, '#15254E', 9, ukmShopNull.el);
  TX(0, -189, 'KEDAI UKM MAJU', 14, KK.GOLD_WARM, ukmShopNull.el, { weight: 600 });

  // 3B. Center Street Plaza Null: Streetlamp & Greenery Buffer (x = 2308, y = 626)
  const plazaMidNull = mkNullRig(ukmZ.planes.zStreetBack.el, 2308, 626, 1);
  R(-4, -172, 8, 172, '#274972', 3, plazaMidNull.el);
  R(-16, -6, 32, 8, '#1B3557', 4, plazaMidNull.el);
  CI(0, -180, 42, 'url(#kkHaloGold)', plazaMidNull.el, { opacity: '0.78' });
  CI(0, -180, 12, '#FFEAA3', plazaMidNull.el);
  CI(26, -28, 20, '#1E826C', plazaMidNull.el);
  CI(14, -22, 15, '#29A385', plazaMidNull.el);
  R(12, -12, 24, 14, '#9E5B36', 4, plazaMidNull.el);

  // 3C. Right Null: Competitor 24/7 Self-Service Kiosk (x = 2525, y = 626)
  const rivalKioskNull = mkNullRig(ukmZ.planes.zStreetBack.el, 2525, 626, 1);
  EL(0, 8, 108, 11, 'rgba(6,12,28,0.38)', rivalKioskNull.el);
  R(-88, -182, 176, 182, KK.CRIMSON_DEEP, 20, rivalKioskNull.el, { filter: 'url(#cardShadow)' });
  R(-74, -170, 148, 26, '#420A1E', 8, rivalKioskNull.el);
  TX(0, -152, 'MANDIRI 24/7', 13, KK.PINK_WEAK, rivalKioskNull.el, { weight: 600 });
  R(-64, -134, 128, 80, '#180D2C', 10, rivalKioskNull.el);
  R(-48, -120, 74, 10, KK.CORAL_CRISIS, 4, rivalKioskNull.el);
  R(-48, -103, 96, 8, '#FFE3E8', 4, rivalKioskNull.el, { opacity: '0.85' });
  const rivalBtnBar = R(-48, -86, 68, 18, KK.GOLD_WARM, 6, rivalKioskNull.el);
  TX(-14, -73, 'AKTIF', 10, KK.INK_DARK, rivalKioskNull.el, { weight: 600 });
  const rivalTouchRipple = CI(-14, -77, 12, 'none', rivalKioskNull.el, {
    'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '3', opacity: '0'
  });
  R(-36, -36, 72, 10, KK.GOLD_WARM, 5, rivalKioskNull.el);

  // Wooden UKM Order Pickup Counter with 2 Crisp Kraft Parcels between UKM Owner & Customer!
  const ukmCounterG = G({ transform: 'translate(2078, 678)', 'data-is-char': '1' }, ukmZ.planes.zActorHero.el);
  EL(0, 3, 52, 6, 'rgba(6,12,28,0.34)', ukmCounterG);
  R(-40, -48, 10, 48, '#14294A', 3, ukmCounterG);
  R(30, -48, 10, 48, '#14294A', 3, ukmCounterG);
  R(-34, -44, 68, 36, '#1B3A63', 6, ukmCounterG);
  R(-48, -54, 96, 11, KK.WOOD_WARM, 5, ukmCounterG);
  // 2 Ready-to-Ship UKM Parcels on top of counter
  R(-34, -80, 30, 26, '#D98A3C', 4, ukmCounterG);
  R(-21, -80, 4, 26, KK.MINT_VIVID, 1, ukmCounterG);
  R(-30, -72, 10, 6, '#FFF8EB', 1.5, ukmCounterG);
  R(2, -76, 26, 22, '#C97B32', 4, ukmCounterG);
  R(13, -76, 4, 22, KK.CYAN_NEON, 1, ukmCounterG);
  R(5, -69, 8, 5, '#FFF8EB', 1.5, ukmCounterG);

  // Z-Layer 4: Living Street Characters with Native Studio Upright Smartphones (withPhone: true -> 0% AI Slop!)
  const ukmOwner = mkKurzChar(ukmZ.planes.zActorHero.el, 1978, 678, 0.43, 'customer_m', 1, { withPhone: true, glasses: false });
  const ukmBuyer = mkKurzChar(ukmZ.planes.zActorHero.el, 2178, 678, 0.43, 'customer_f', -1, { withPhone: true, glasses: false });
  const rivalUser = mkKurzChar(ukmZ.planes.zActorHero.el, 2635, 678, 0.43, 'analyst_m', -1, { glasses: true });

  // Z-Layer 5: Dynamic-Spaced UI Chat Bubbles & O/T Badges (stackDynamicY -> 0% Overlap with signboard AND top-left Stepper!)
  const ukmUiNull = mkNullRig(ukmZ.planes.zUiOverlay.el, 0, 0, 1);
  const ukmStack = stackDynamicY([
    { key: 'chatAsk', h: 36 },
    { key: 'chatReply', h: 36 },
    { key: 'oBadge', h: 44 }
  ], 404, 9);
  drawSolidPill(ukmUiNull.el, 2085, ukmStack[0].cy, 'Pesan 20 Paket Hari Ini', KK.CREAM_WARM, KK.INK_DARK, B + 21.30, { size: 14, h: 36, padX: 15 });
  drawSolidPill(ukmUiNull.el, 2085, ukmStack[1].cy, 'Stok Siap · Kirim Instan ✓', KK.MINT_VIVID, KK.INK_DARK, B + 21.85, { size: 14, h: 36, padX: 15 });
  drawSolidPill(ukmUiNull.el, 2085, ukmStack[2].cy, 'O · Aplikasi Pesan UKM', KK.MINT_DEEP, KK.WHITE_PURE, B + 22.30, { size: 16, h: 44, padX: 18, icon: 'check' });
  fxEnergySplash(ukmUiNull.el, 2085, ukmStack[1].cy, B + 21.90, KK.MINT_VIVID);

  const rivalUiNull = mkNullRig(ukmZ.planes.zUiOverlay.el, 0, 0, 1);
  const rivalStack = stackDynamicY([
    { key: 'selfTag', h: 38 },
    { key: 'tBadge', h: 44 }
  ], 418, 10);
  drawSolidPill(rivalUiNull.el, 2525, rivalStack[0].cy, 'Ubah Paket Otomatis 24 Jam', '#3D1028', KK.GOLD_WARM, B + 23.90, { size: 14, h: 38, padX: 15 });
  drawSolidPill(rivalUiNull.el, 2525, rivalStack[1].cy, 'T · Layanan Mandiri Pesaing', KK.CRIMSON_DEEP, KK.WHITE_PURE, B + 24.40, { size: 16, h: 44, padX: 18, icon: 'cross' });
  fxElectricSparks(rivalUiNull.el, 2525, 505, B + 24.05, KK.CORAL_CRISIS, 44);

  // Z-Layer 6: Subtle Window Glass Sheen (fades cleanly as camera dives through glass!)
  const winGlassSheen = PA('M 1850 180 L 1965 180 L 1840 720 L 1780 720 Z', '#FFFFFF', ukmZ.planes.zGlassFg.el, { opacity: '0.16' });

  const arcO = PA('M 1925 335 Q 1775 288 1655 368', 'none', env.hero, {
    'data-keep-facial-detail': '1', stroke: KK.MINT_VIVID, 'stroke-width': '5', 'stroke-dasharray': '12 8', opacity: '0'
  });
  const arcT = PA('M 2435 510 Q 2045 620 1655 595', 'none', env.hero, {
    'data-keep-facial-detail': '1', stroke: KK.CORAL_CRISIS, 'stroke-width': '5', 'stroke-dasharray': '12 8', opacity: '0'
  });

  // Zone 3 (x = 3180..4060): True-Room Architectural Pillar at x = 3015 (zero parallax overlap across window!) + CS Agent Workstation
  R(3015, 40, 86, 815, '#07132E', 10, roomArchG, { opacity: '0.88', filter: 'url(#kkFgBlur)' });
  const trainZoneNull = mkNullRig(env.hero, 0, 0, 1);
  const trainUnit = mkKurzSeatedActor(trainZoneNull.el, 3635, 855, 0.94, 'cs_agent', -1, {
    monCol: KK.GOLD_WARM, monScreen: '#1A355B', deskTop: KK.WOOD_WARM
  });

  const bridgeProp = G({ opacity: '0' }, trainZoneNull.el);
  PA('M -135 28 Q 0 -58 135 28 L 112 52 Q 0 -18 -112 52 Z', KK.GOLD_WARM, bridgeProp, { filter: 'url(#kkSoftBloom)' });
  animateSquashBounceProp(bridgeProp, 3515, 372, V + 27.05, { dropH: 44, squash: 0.16 });

  const trainStack = stackDynamicY([
    { key: 'capTrain', h: 64 },
    { key: 'notFault', h: 78 }
  ], 324, 32);
  drawSolidPill(trainZoneNull.el, 3515, trainStack[0].cy, 'Pelatihan Kapabilitas', KK.GOLD_WARM, KK.INK_DARK, V + 27.25, { size: 28, h: 64, padX: 28 });
  drawSolidPill(trainZoneNull.el, 3515, trainStack[1].cy, 'Kesenjangan ≠ Kesalahan', KK.NAVY_CARD, KK.WHITE_PURE, V + 28.25, { size: 35, h: 78, padX: 36, icon: 'check' });
  fxElectricSparks(trainZoneNull.el, 3515, 376, V + 28.30, KK.GOLD_WARM, 66);

  const nadiaSwotLeft = mkKurzChar(env.hero, 415, 855, 0.96, 'nadia', 1, { withTablet: false });
  const nadiaSwotRight = mkKurzChar(env.hero, 3915, 855, 0.96, 'nadia', -1, { withTablet: false });
  // ONE continuous Raka rig positioned cleanly outside window right bezel (1765 -> 2935 -> 3235)!
  const rakaSwot = mkKurzChar(env.hero, 1765, 855, 0.98, 'raka', -1);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const scanFadeOut = clamp01((19.8 - lt) / 0.65);
    scanBeam.setAttribute('opacity', ((vlt >= 8.32 ? 0.85 : 0.24) * scanFadeOut).toFixed(2));
    qSBox.setAttribute('fill', vlt >= 11.45 ? '#4A3912' : '#1E2538');
    qWBox.setAttribute('fill', vlt >= 15.05 ? '#521731' : '#2A152C');
    qOBox.setAttribute('fill', lt >= 20.45 ? '#134D4B' : '#112948');
    qTBox.setAttribute('fill', lt >= 24.35 ? '#4B1B2E' : '#291D24');

    // Fade dashed connector arcs gently when camera dives deep inside window so street view is 100% pure!
    const diveDepth = clamp01((camNull.z - 1.25) / 0.75);
    arcO.setAttribute('opacity', (clamp01((lt - 20.35) / 0.35) * (1 - diveDepth * 0.92)).toFixed(2));
    arcT.setAttribute('opacity', (clamp01((lt - 24.35) / 0.35) * (1 - diveDepth * 0.92)).toFixed(2));
    winGlassSheen.setAttribute('opacity', (0.16 * (1 - diveDepth * 0.82)).toFixed(3));

    // Apply subtle internal Z-Space multiplane parallax inside the Panoramic Window!
    ukmZ.applyParallax(camNull.cx - 2300, camNull.cy - 450);

    // Animate street characters inside the UKM diorama (upright smartphones locked via __holdsPhoneR!)
    animateSceneActor(ukmOwner, t, 'presentRight', false, B);
    animateSceneActor(ukmBuyer, t, 'presentLeft', false, B);
    animateSceneActor(rivalUser, t, lt >= 23.65 ? 'pointLeft' : 'calmFront', false, B);
    rivalBtnBar.setAttribute('fill', lt >= 23.95 ? KK.MINT_VIVID : KK.GOLD_WARM);
    if (lt >= 23.90 && lt <= 25.80) {
      const rp = ((lt - 23.90) * 1.6) % 1;
      rivalTouchRipple.setAttribute('r', (8 + rp * 20).toFixed(1));
      rivalTouchRipple.setAttribute('opacity', ((1 - rp) * 0.85).toFixed(2));
    } else {
      rivalTouchRipple.setAttribute('opacity', '0');
    }

    if (vlt < 27.65) {
      animateSceneActor(trainUnit.ch, t, 'idleWaitSeated', false, B);
      setCharMoodFace(trainUnit.ch, 'sad');
    } else {
      animateSceneActor(trainUnit.ch, t, 'nodApproveSeated', false, B);
      setCharMoodFace(trainUnit.ch, 'happy');
    }

    animateSceneActor(nadiaSwotLeft, t, 'pointRight', false, B);
    animateSceneActor(nadiaSwotRight, t, 'presentLeft', false, B);

    const rakaSpeaking = lt >= P && vlt <= 29.85;
    if (lt < 25.75) {
      animateCharWalkSegment(rakaSwot, t, 1765, 2975, 855, 0.98, B + 19.05, 2.05, 'pointLeft', 'pointLeft', rakaSpeaking, B);
    } else {
      animateCharWalkSegment(rakaSwot, t, 2975, 3235, 855, 0.98, B + 25.75, 1.65, 'pointLeft', 'presentRight', rakaSpeaking, B);
    }
    if (rakaSwot && rakaSwot.place) {
      rakaSwot.place.setAttribute('opacity', (1 - clamp01((camNull.z - 1.55) / 0.35)).toFixed(3));
    }
  });
}

/* ============================================================================
   B10 · 02:58.10–03:16.60 · Langkah 5: Sinyal dan tren (3-Shot Cinematic Sequence)
   - Shot 1 (0.00..4.05s): Raka actively peers through a full-height Brass & Cyan
     Observatory Telescope on the dome deck!
   - Shot 2 (4.05..11.15s): Camera tilts & zooms UP into a 100% Full-Screen Starry
     Night Sky where 1 Signal pulses & 5 Signals align into a blazing Trend Comet!
   - Shot 3 (11.15..18.50s): Camera cranes down to the 4-Lens Optical Wheel!
============================================================================ */
{
  const B = 135.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b11_step5_signal_firefly_morph_trend_comet', B, B + 20.8, 'dark');
  const env = buildKurzKokBisaWorld(s, 'night_radar', { horizonY: 865, customFg: true, tallSky: true });

  // Circular Telescope Ocular Lens ClipPath centered at (980, 480) — expands smoothly from r=25 to r=820 so camera zooms STRAIGHT INTO the telescope!
  const b10Defs = document.getElementById('masterDefs') || N('defs', {}, s);
  const b10LensClip = N('clipPath', { id: 'b10ScopeLensClip' }, b10Defs);
  const b10LensClipCircle = N('circle', { cx: '980', cy: '480', r: '25' }, b10LensClip);

  // ---------------- SHOT 1: REAR-VIEW RAKA (TAMPAK BELAKANG) OBSERVING THROUGH TELESCOPE ----------------
  const shot1PortalG = G({ 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  // Open Observatory Dome Archway & Deck Railing ahead of Raka
  PA('M 140 865 Q 960 -220 1780 865 L 1690 865 Q 960 -115 230 865 Z', '#0E2452', shot1PortalG, { opacity: '0.74' });
  R(120, 700, 1680, 8, '#1B3A6E', 4, shot1PortalG, { opacity: '0.68' });
  for (let rx = 240; rx <= 1680; rx += 180) {
    R(rx, 700, 8, 165, '#142C57', 3, shot1PortalG, { opacity: '0.56' });
  }

  // Foreshortened 3D Observatory Telescope aimed AWAY into the starry night sky (Eyepiece facing camera at (980, 480))
  const scopeRearMountG = G({ transform: 'translate(980, 865)' }, shot1PortalG);
  EL(0, 4, 108, 13, 'rgba(4,9,24,0.50)', scopeRearMountG);
  // Sturdy 3-legged dark-navy & gold tripod rising to equatorial yoke at y = 515
  PA('M -18 -330 L -102 0 L -76 0 L -5 -300 Z', '#163160', scopeRearMountG);
  PA('M 18 -330 L 102 0 L 76 0 L 5 -300 Z', '#163160', scopeRearMountG);
  R(-9, -352, 18, 352, '#21457E', 6, scopeRearMountG);
  R(-62, -172, 124, 11, '#2B5696', 5, scopeRearMountG);
  R(-26, -396, 52, 64, '#122850', 12, scopeRearMountG);
  CI(0, -392, 24, KK.GOLD_WARM, scopeRearMountG);

  // Foreshortened Optical Barrel tapering forward-up-right from Eyepiece (980, 480) toward Objective Hood (1096, 332)
  const scopePerspG = G({}, shot1PortalG);
  // Starlight cone entering front objective hood from deep dome sky
  PA('M 1096 332 L 1265 125 L 1355 198 Z', 'url(#kkHaloCyan)', scopePerspG, { opacity: '0.34' });
  // Front objective dew shield & glowing cyan objective lens rim
  PA('M 1068 312 L 1112 258 L 1146 286 L 1102 340 Z', '#143366', scopePerspG);
  EL(1129, 272, 22, 13, KK.CYAN_NEON, scopePerspG, { transform: 'rotate(39 1129 272)', opacity: '0.84' });
  // Main tapering teal-cyan optical tube + top highlight + 2 perspective brass mounting rings
  PA('M 946 452 L 1068 312 L 1104 342 L 1012 506 Z', KK.TEAL_BRIGHT, scopePerspG);
  PA('M 952 456 L 1072 316 L 1084 326 L 968 470 Z', '#55E4EE', scopePerspG, { opacity: '0.38' });
  PA('M 1026 360 L 1038 346 L 1076 378 L 1064 392 Z', KK.GOLD_WARM, scopePerspG);
  PA('M 982 410 L 994 396 L 1038 432 L 1026 446 Z', KK.GOLD_WARM, scopePerspG);
  // Top finder scope angled parallel to barrel
  PA('M 976 418 L 1044 338 L 1054 346 L 986 426 Z', '#15254E', scopePerspG);
  CI(978, 422, 7.5, KK.GOLD_WARM, scopePerspG);
  // Brass Focuser Housing & Dual Side Focus Knobs around (980, 480)
  CI(980, 480, 42, '#132852', scopePerspG);
  R(928, 474, 18, 12, KK.GOLD_WARM, 4, scopePerspG);
  CI(926, 480, 9.5, '#FFF0B8', scopePerspG);
  R(1014, 474, 18, 12, KK.GOLD_WARM, 4, scopePerspG);
  CI(1034, 480, 9.5, '#FFF0B8', scopePerspG);

  // ---------------- SHOT 2: INSIDE-TELESCOPE FULL-SCREEN NIGHT SKY (Clipped by expanding Ocular Lens!) ----------------
  // At cam = (980, 480, s=1.85), local 0..1920 x 0..1080 inside skyFullG maps 1:1 to full 1920x1080 screen!
  const skyLensWrapG = G({ 'clip-path': 'url(#b10ScopeLensClip)', 'data-is-char': '1' }, env.hero);
  CI(980, 480, 920, '#06112E', skyLensWrapG);
  const skyFullG = G({ transform: 'translate(980, 480) scale(0.54054) translate(-960, -540)', 'data-is-char': '1' }, skyLensWrapG);
  R(-80, -80, 2080, 1240, 'url(#kkSkyNight)', skyFullG);
  EL(610, 465, 430, 215, 'url(#kkHaloCyan)', skyFullG, { opacity: '0.28' });
  EL(1295, 495, 480, 235, 'url(#kkHaloMint)', skyFullG, { opacity: '0.25' });
  // Subtle optical telescope reticle rings & cardinal ticks
  CI(960, 520, 395, 'none', skyFullG, { 'data-keep-facial-detail': '1', stroke: 'rgba(92,225,230,0.15)', 'stroke-width': '2.5', 'stroke-dasharray': '12 14' });
  CI(960, 520, 255, 'none', skyFullG, { 'data-keep-facial-detail': '1', stroke: 'rgba(255,209,102,0.11)', 'stroke-width': '2', 'stroke-dasharray': '6 12' });

  const bgSkyStars = [];
  for (let si = 0; si < 34; si++) {
    const sx = 120 + ((si * 173) % 1680);
    const sy = 95 + ((si * 137) % 830);
    const sr = 1.9 + (si % 4) * 0.95;
    const stCol = si % 3 === 0 ? '#FFE8A3' : (si % 2 === 0 ? '#BFF8FF' : '#FFFFFF');
    const c = CI(sx, sy, sr, stCol, skyFullG, { opacity: '0.48' });
    bgSkyStars.push({ c, ph: si * 0.83 });
  }

  // Single Observed Signal Star + Expanding Sonar Ring (Left side of Full-Screen Telescope Sky)
  const star1 = G({ opacity: '0', 'data-self-tf': '1' }, skyFullG);
  CI(0, 0, 66, 'url(#kkHaloGold)', star1);
  const star1PulseRing = CI(0, 0, 24, 'none', star1, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '3.5', opacity: '0.75' });
  PA('M 0 -30 L 6 -6 L 30 0 L 6 6 L 0 30 L -6 6 L -30 0 L -6 -6 Z', '#FFF3C4', star1);
  CI(0, 0, 14, KK.GOLD_WARM, star1);
  drawSolidPill(skyFullG, 555, 675, '1 Sinyal · Satu Kejadian', KK.NAVY_CARD, KK.GOLD_WARM, B + 5.05, { size: 30, h: 68, padX: 28 });

  // Multiple Signals Aligning into a Blazing Directional Trend Comet (Right/Center of Full-Screen Telescope Sky)
  const cometGlow = PA('M 885 578 L 1455 374 L 1472 434 Z', 'rgba(46,213,152,0.25)', skyFullG, { opacity: '0' });
  const cometTail = PA('M 905 572 L 1455 386 L 1466 422 Z', 'rgba(0,229,255,0.54)', skyFullG, { opacity: '0' });
  const cometHead = PA('M 1432 364 L 1518 386 L 1456 446 Z', KK.CYAN_NEON, skyFullG, { opacity: '0', filter: 'url(#kkSoftBloom)' });
  const multiDots = [
    { sx: 875, sy: 385, tx: 925, ty: 564 },
    { sx: 1005, sy: 615, tx: 1045, ty: 526 },
    { sx: 1135, sy: 345, tx: 1165, ty: 488 },
    { sx: 1275, sy: 585, tx: 1285, ty: 450 },
    { sx: 1405, sy: 335, tx: 1405, ty: 412 }
  ].map((d) => ({
    ...d,
    halo: CI(d.sx, d.sy, 24, 'url(#kkHaloCyan)', skyFullG, { opacity: '0' }),
    el: CI(d.sx, d.sy, 11.5, KK.CYAN_NEON, skyFullG, { opacity: '0', filter: 'url(#kkSoftBloom)' })
  }));

  fxElectricSparks(skyFullG, 1468, 396, B + 8.95, KK.CYAN_NEON, 92);
  drawSolidPill(skyFullG, 1240, 680, 'Tren · Pola Searah', KK.MINT_DEEP, KK.WHITE_PURE, B + 8.95, { size: 32, h: 72, padX: 32, icon: 'check' });

  // Circular Brass & Cyan Telescope Eyepiece Rim that expands past the screen corners as the camera enters the telescope!
  const eyepieceRingPortalG = G({ transform: 'translate(980, 480)', 'data-is-char': '1', 'data-self-tf': '1', 'pointer-events': 'none' }, env.hero);
  CI(0, 0, 31, 'none', eyepieceRingPortalG, { 'data-keep-facial-detail': '1', stroke: '#091530', 'stroke-width': '11' });
  CI(0, 0, 26, 'none', eyepieceRingPortalG, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '4.2' });
  PA('M -18 -14 A 22 22 0 0 1 14 -18', 'none', eyepieceRingPortalG, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0.72' });

  // Foreground Rear-View Raka (Tampak Belakang, closest to camera -> sweeps naturally past left edge as camera zooms INTO the eyepiece!)
  const rakaRearWrapG = G({ 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  const rakaRearG = G({ transform: 'translate(848, 882)' }, rakaRearWrapG);
  EL(0, 4, 68, 11, 'rgba(4,9,24,0.48)', rakaRearG);
  // Rear Trousers & Boots
  R(-42, -166, 36, 146, '#141E42', 14, rakaRearG);
  R(6, -166, 36, 146, '#141E42', 14, rakaRearG);
  PA('M -46 -28 C -46 -40 -4 -40 -4 -28 L -4 -4 C -4 4 -46 4 -46 -4 Z', '#0B122B', rakaRearG);
  PA('M 4 -28 C 4 -40 46 -40 46 -28 L 46 -4 C 46 4 4 4 4 -4 Z', '#0B122B', rakaRearG);
  // Left Arm relaxed naturally at side
  const rakaRearLeftArmG = G({ transform: 'translate(-56, -284) rotate(10)' }, rakaRearG);
  R(-13, 0, 26, 98, '#0F485B', 13, rakaRearLeftArmG);
  R(-13, 88, 26, 8, KK.GOLD_WARM, 4, rakaRearLeftArmG);
  CI(0, 106, 12.5, '#FDFEFE', rakaRearLeftArmG);
  // Right Arm reaching cleanly up-right to hold & turn the left brass focuser knob (928, 480) without blocking the circular lens!
  const rakaRearRightArmG = G({ transform: 'translate(54, -284)' }, rakaRearG);
  const rakaRearRightForePath = PA('M -12 2 L 14 -106 L 36 -98 L 12 8 Z', '#176980', rakaRearRightArmG);
  const rakaRearRightCuff = CI(24, -102, 11, KK.GOLD_WARM, rakaRearRightArmG);
  const rakaRearRightHand = CI(28, -112, 13.5, '#FDFEFE', rakaRearRightArmG);
  // Rear Torso Jacket (#145A6E teal-navy with #15254E hem, back seam, & Raka's signature #FF9F1C collar back!)
  PA('M -56 -296 C -64 -260 -68 -206 -70 -158 C -36 -148 36 -148 70 -158 C 68 -206 64 -260 56 -296 Z', '#145A6E', rakaRearG);
  PA('M -56 -296 C -64 -260 -68 -206 -70 -158 L -22 -154 L -18 -296 Z', '#0E4355', rakaRearG, { opacity: '0.58' });
  PA('M -70 -170 C -36 -162 36 -162 70 -170 L 70 -154 C 36 -146 -36 -146 -70 -154 Z', '#15254E', rakaRearG);
  R(-2.5, -288, 5, 132, '#1F7A94', 2.5, rakaRearG, { opacity: '0.65' });
  R(-28, -308, 56, 18, '#FF9F1C', 7, rakaRearG);
  // Articulated Rear Studio Chibi Head (#1F2855 sculpted hair back, seamless neck tucked inside orange collar, ears & subtle teal glasses temple tips — ZERO face!)
  const rakaRearHeadG = G({ transform: 'translate(0, -304)' }, rakaRearG);
  R(-17, -26, 34, 30, '#FDFEFE', 8, rakaRearHeadG);
  CI(-82, -78, 14.5, '#FDFEFE', rakaRearHeadG);
  CI(82, -78, 14.5, '#FDFEFE', rakaRearHeadG);
  R(-88, -88, 16, 5, '#2796A3', 2.5, rakaRearHeadG);
  R(72, -88, 16, 5, '#2796A3', 2.5, rakaRearHeadG);
  PA('M 0 -188 C -56 -194 -94 -156 -94 -98 C -94 -52 -64 -22 -14 -16 L 0 -22 L 14 -16 C 64 -22 94 -52 94 -98 C 94 -156 56 -194 0 -188 Z', '#1F2855', rakaRearHeadG);
  PA('M -58 -156 C -26 -180 28 -180 58 -156 C 24 -168 -24 -168 -58 -156 Z', '#2C3D7A', rakaRearHeadG, { opacity: '0.54' });
  // Collar front/top lip overlaps base of rear neck so there is zero dark gap when head tilts!
  R(-28, -308, 56, 18, '#FF9F1C', 7, rakaRearG);

  // ---------------- SHOT 3: 4-LENS OPTICAL WHEEL DECK (x = 1850..3150, zero dark pillar bar!) ----------------
  const wheelCenter = G({ transform: 'translate(2480, 485)', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 235, '#102452', wheelCenter);
  CI(0, 0, 196, '#091636', wheelCenter);
  CI(0, 0, 50, KK.GOLD_WARM, wheelCenter);
  for (let k = 0; k < 4; k++) {
    const arm = G({ transform: 'rotate(' + (k * 90) + ')' }, wheelCenter);
    R(-12, -196, 24, 148, '#1D3E7A', 8, arm);
    CI(0, -134, 54, '#17366E', arm);
    CI(0, -134, 40, k === 3 ? KK.MINT_VIVID : KK.CYAN_NEON, arm, { opacity: '0.56' });
  }

  [
    { label: '1 Ruang Lingkup', x: 2195, y: 185, t0: 11.70, col: KK.NAVY_CARD, txt: KK.CYAN_SOFT },
    { label: '2 Pindai Luas', x: 2765, y: 185, t0: 13.15, col: KK.NAVY_CARD, txt: KK.WHITE_PURE },
    { label: '3 Saring & Maknai', x: 2195, y: 765, t0: 14.28, col: KK.NAVY_CARD, txt: KK.GOLD_WARM },
    { label: '4 Prioritaskan', x: 2765, y: 765, t0: 15.18, col: KK.MINT_DEEP, txt: KK.WHITE_PURE, icon: 'check' }
  ].forEach((stItem) => {
    drawSolidPill(env.hero, stItem.x, stItem.y, stItem.label, stItem.col, stItem.txt, V + stItem.t0, { size: 28, w: 330, icon: stItem.icon || null });
  });

  const rakaWheel = mkKurzChar(env.hero, 1865, 865, 0.98, 'raka', 1, { withClipboard: false });
  const nadiaEcuSide = mkKurzChar(env.hero, 3085, 865, 0.96, 'nadia', -1, { withTablet: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;

    // Shot 1 (0.00..2.80s): Rear-view Raka leans gently toward eyepiece & turns brass focuser knob;
    // Portal Zoom-In (2.80..4.55s): Camera zooms straight INTO the circular telescope eyepiece (980, 480) to enter the night sky!
    const peerEnv = easeInOutCubic(clamp01((lt - 0.95) / 0.85));
    const zoomPortalU = easeInOutCubic(clamp01((lt - 2.80) / 1.72));
    const portalPow = Math.pow(zoomPortalU, 2.25);
    const deckScale = 1 + 26 * portalPow;
    const lensRadius = lerp(25, 820, portalPow);

    const rakaX = lerp(826, 848, peerEnv);
    const breathY = Math.sin(lt * 2.2) * 1.8;
    rakaRearG.setAttribute('transform', 'translate(' + rakaX.toFixed(1) + ',' + (882 + breathY).toFixed(1) + ')');
    rakaRearHeadG.setAttribute('transform', 'translate(' + lerp(0, 7, peerEnv).toFixed(1) + ', -304) rotate(' + lerp(0, 5.2, peerEnv).toFixed(2) + ')');
    const knobTurn = Math.sin(lt * 4.2) * 3.5 * peerEnv;
    rakaRearRightArmG.setAttribute('transform', 'translate(54, -284) rotate(' + (lerp(10, -2, peerEnv) + knobTurn * 0.4).toFixed(2) + ')');
    rakaRearRightForePath.setAttribute('opacity', '1');
    rakaRearRightCuff.setAttribute('cy', (-102 + knobTurn * 0.3).toFixed(1));
    rakaRearRightHand.setAttribute('cy', (-112 + knobTurn * 0.3).toFixed(1));

    const deckOp = clamp01(1 - (lt - 4.10) / 0.42);
    shot1PortalG.setAttribute('opacity', deckOp.toFixed(3));
    shot1PortalG.setAttribute('transform', 'translate(980, 480) scale(' + deckScale.toFixed(3) + ') translate(-980, -480)');
    rakaRearWrapG.setAttribute('opacity', deckOp.toFixed(3));
    rakaRearWrapG.setAttribute('transform', 'translate(980, 480) scale(' + deckScale.toFixed(3) + ') translate(-980, -480)');

    b10LensClipCircle.setAttribute('r', lensRadius.toFixed(1));
    const ringScale = lensRadius / 26;
    const ringOp = clamp01(1 - (lt - 4.25) / 0.35) * clamp01(1 - (lt - 10.95) / 0.45);
    eyepieceRingPortalG.setAttribute('opacity', ringOp.toFixed(3));
    eyepieceRingPortalG.setAttribute('transform', 'translate(980, 480) scale(' + ringScale.toFixed(3) + ')');

    const skyWrapOp = clamp01(1 - (lt - 10.95) / 0.65);
    skyLensWrapG.setAttribute('opacity', skyWrapOp.toFixed(3));

    // Shot 2: Twinkling full-screen starfield + Single Signal Star + Aligning Trend Comet inside Telescope View!
    bgSkyStars.forEach((bs) => {
      bs.c.setAttribute('opacity', (0.28 + 0.55 * (0.5 + 0.5 * Math.sin(lt * 2.7 + bs.ph))).toFixed(2));
    });
    if (lt >= 4.55) {
      const sOp = clamp01((lt - 4.55) / 0.42);
      star1.setAttribute('opacity', sOp.toFixed(2));
      star1.setAttribute('transform', 'translate(' + (555 + Math.sin(lt * 2.2) * 5).toFixed(1) + ',' + (485 + Math.cos(lt * 1.8) * 4).toFixed(1) + ')');
      const pr = ((lt - 4.55) * 0.95) % 1;
      star1PulseRing.setAttribute('r', (18 + pr * 46).toFixed(1));
      star1PulseRing.setAttribute('opacity', ((1 - pr) * 0.78).toFixed(2));
    } else {
      star1.setAttribute('opacity', '0');
    }

    const dotsIn = clamp01((lt - 7.55) / 0.42);
    const alignU = easeInOutCubic(clamp01((lt - 8.30) / 0.62));
    multiDots.forEach((d) => {
      const cx = lerp(d.sx, d.tx, alignU).toFixed(1);
      const cy = lerp(d.sy, d.ty, alignU).toFixed(1);
      d.el.setAttribute('opacity', dotsIn.toFixed(2));
      d.el.setAttribute('cx', cx);
      d.el.setAttribute('cy', cy);
      d.halo.setAttribute('opacity', (dotsIn * 0.55).toFixed(2));
      d.halo.setAttribute('cx', cx);
      d.halo.setAttribute('cy', cy);
    });
    const cOp = clamp01((lt - 8.85) / 0.35);
    cometGlow.setAttribute('opacity', cOp.toFixed(2));
    cometTail.setAttribute('opacity', cOp.toFixed(2));
    cometHead.setAttribute('opacity', cOp.toFixed(2));

    // Shot 3: 4-Lens Optical Wheel & Analysts
    let wRot = 0;
    if (vlt >= 11.60) wRot = 90 * easeInOutCubic(clamp01((vlt - 11.60) / 0.55));
    if (vlt >= 13.05) wRot = 90 + 90 * easeInOutCubic(clamp01((vlt - 13.05) / 0.55));
    if (vlt >= 14.18) wRot = 180 + 90 * easeInOutCubic(clamp01((vlt - 14.18) / 0.55));
    if (vlt >= 15.60) wRot = 270 + 90 * easeInOutCubic(clamp01((vlt - 15.60) / 0.55));
    wheelCenter.setAttribute('transform', 'translate(2480, 485) rotate(' + wRot.toFixed(1) + ')');

    const rakaWheelSpeak = lt >= 11.30 && vlt <= 16.95;
    setCharPosAndOpacity(rakaWheel, 1865, 865, lt >= 10.60 ? 1 : 0, 0.98);
    animateSceneActor(rakaWheel, t, 'presentRight', rakaWheelSpeak, B);
    animateSceneActor(nadiaEcuSide, t, 'pointLeft', false, B);
  });
}

/* ============================================================================
   B11 · 03:09.50–03:22.60 · Dua tren NusaNet dan jebakan tren global
   - Raka starts on left (x = 175) presenting the 3 fusing signals, then walks
     smoothly (175 -> 915) to present the Golden Balance Scale alongside Nadia!
============================================================================ */
{
  const B = 150.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b12_signal_fusion_global_boulder_scale_gag', B, B + 15.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'night_radar', { horizonY: 865 });

  drawSolidPill(env.hero, 535, 138, '3 sinyal → 1 tren', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.35, { size: 26 });
  const sig3 = [
    { x0: 335, lbl: 'Chat', col: KK.CYAN_NEON },
    { x0: 535, lbl: 'Aplikasi', col: KK.MINT_VIVID },
    { x0: 735, lbl: 'Swalayan', col: KK.GOLD_WARM }
  ].map((sg) => {
    const g = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    R(-76, -28, 152, 56, '#17346E', 28, g, { filter: 'url(#cardShadow)' });
    CI(-44, 0, 12, sg.col, g);
    TX(14, 8, sg.lbl, 21, KK.WHITE_PURE, g, { weight: 600 });
    return { ...sg, g };
  });
  drawSolidPill(env.hero, 535, 340, 'Pergeseran Saluran', KK.MINT_DEEP, KK.WHITE_PURE, V + 2.10, { size: 35, h: 76, padX: 34, icon: 'check' });
  fxEnergySplash(env.hero, 535, 255, V + 2.05, KK.MINT_VIVID);

  drawSolidPill(env.hero, 535, 478, '1 kelompok sinyal → 1 tren', KK.NAVY_CARD, KK.GOLD_WARM, V + 3.65, { size: 25 });
  drawSolidPill(env.hero, 535, 568, 'Pertanyaan Tagihan ↑', '#283F78', KK.GOLD_WARM, V + 3.85, { size: 26, tExit: V + 5.35 });
  drawSolidPill(env.hero, 535, 668, 'Sensitivitas Biaya', KK.MINT_DEEP, KK.WHITE_PURE, V + 5.45, { size: 35, h: 76, padX: 34, icon: 'check' });

  // Right (x = 1365): Golden Balance Scale grounded on floorY = 865
  PA('M 1275 865 L 1335 405 L 1395 405 L 1455 865 Z', '#213E75', env.hero);
  R(1348, 385, 34, 480, KK.GOLD_WARM, 10, env.hero);
  CI(1365, 385, 24, KK.WHITE_PURE, env.hero);

  const beamG = G({ transform: 'translate(1365, 385)', 'data-self-tf': '1' }, env.hero);
  R(-235, -9, 470, 18, KK.CYAN_SOFT, 9, beamG);
  const boulderG = G({ opacity: '0', transform: 'translate(-180, -76)' }, beamG);
  PA('M -78 26 L -66 -46 L -14 -72 L 54 -56 L 76 20 L 32 56 L -48 52 Z', KK.CRIMSON_DEEP, boulderG);
  TX(0, 8, 'GLOBAL', 24, KK.WHITE_PURE, boulderG, { weight: 600 });

  const relGemG = G({ opacity: '0', transform: 'translate(180, -72)' }, beamG);
  PA('M 0 -66 L 78 0 L 0 66 L -78 0 Z', KK.MINT_VIVID, relGemG);
  TX(0, -4, 'FUNGSI', 20, KK.INK_DARK, relGemG, { weight: 600 });
  TX(0, 20, 'Relevansi', 17, KK.INK_DARK, relGemG, { weight: 600 });

  fxSmokePoof(env.hero, 1185, 335, V + 7.72, '#FFC4D4', 74);
  fxElectricSparks(env.hero, 1545, 320, V + 9.56, KK.MINT_VIVID, 70);
  drawSolidPill(env.hero, 1365, 152, 'FUNGSI · Timbang Relevansi', KK.MINT_DEEP, KK.WHITE_PURE, V + 9.60, { size: 35, h: 76, padX: 34, icon: 'check' });

  const nadiaScale = mkKurzChar(env.hero, 1765, 865, 0.96, 'nadia', -1, { withTablet: false });
  const rakaScale = mkKurzChar(env.hero, 165, 865, 0.98, 'raka', 1, { withClipboard: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const fuseU = easeInOutCubic(clamp01((vlt - 1.35) / 0.72));
    const fadeOut = clamp01(1 - (vlt - 2.05) / 0.25);
    sig3.forEach((sg) => {
      const wIn = clamp01((lt - 0.18) / 0.35);
      sg.g.setAttribute('opacity', (wIn * fadeOut).toFixed(2));
      sg.g.setAttribute('transform', 'translate(' + lerp(sg.x0, 535, fuseU).toFixed(1) + ',' + lerp(240, 310, fuseU).toFixed(1) + ') scale(' + lerp(1, 0.65, fuseU).toFixed(2) + ')');
    });

    boulderG.setAttribute('opacity', clamp01((vlt - 7.65) / 0.25).toFixed(2));
    relGemG.setAttribute('opacity', clamp01((vlt - 9.50) / 0.28).toFixed(2));
    let tilt = 0;
    if (vlt >= 7.65 && vlt < 9.54) tilt = -18 * backOutC(clamp01((vlt - 7.65) / 0.42), 1.5);
    else if (vlt >= 9.54) tilt = lerp(-18, 0, backOutC(clamp01((vlt - 9.54) / 0.55), 1.4));
    beamG.setAttribute('transform', 'translate(1365, 385) rotate(' + tilt.toFixed(2) + ')');

    const rakaSpeak = lt >= P && vlt <= 11.6;
    animateCharWalkSegment(rakaScale, t, 165, 925, 865, 0.98, B + 6.15, 2.05, 'pointRight', 'pointRight', rakaSpeak, B);
    animateSceneActor(nadiaScale, t, vlt >= 7.6 ? 'presentLeft' : 'calmFront', false, B);
  });
}

/* ============================================================================
   B12 · 03:22.60–03:38.80 · Langkah 6: Matriks dampak dan kemungkinan (1)
============================================================================ */
{
  const B = 165.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b13_step6_matrix_top_quadrants', B, B + 18.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: -860, noFloorRim: true, customFg: true });

  const ceilFloorG = G({ 'data-is-char': '1' }, env.hero);
  R(-400, -240, 2720, 1560, '#091532', 0, ceilFloorG);
  for (let gx = 120; gx <= 1800; gx += 120) R(gx, -120, 2, 1320, 'rgba(92,225,230,0.08)', 0, ceilFloorG);
  for (let gy = 60; gy <= 980; gy += 120) R(-120, gy, 2160, 2, 'rgba(92,225,230,0.08)', 0, ceilFloorG);

  const qTL = R(340, 128, 604, 282, '#1B2F63', 24, env.hero, { opacity: '0.32' });
  const qTR = R(976, 128, 604, 282, '#104448', 24, env.hero, { opacity: '0.32' });
  const qBL = R(340, 434, 604, 282, '#101F46', 24, env.hero, { opacity: '0.28' });
  const qBR = R(976, 434, 604, 282, '#142958', 24, env.hero, { opacity: '0.28' });

  TX(960, 754, '← Rendah     KEMUNGKINAN     Tinggi →', 24, KK.CYAN_NEON, env.hero, { weight: 600, 'letter-spacing': '0.06em' });
  const vAxis12 = G({ transform: 'translate(292, 422) rotate(-90)' }, env.hero);
  TX(0, 0, '← Rendah     DAMPAK     Tinggi →', 24, KK.GOLD_WARM, vAxis12, { weight: 600, 'letter-spacing': '0.06em' });

  drawMorphActor(env.hero, 1482, 282, [
    { t: V + 4.95, shape: 'orb', col: KK.MINT_VIVID, scale: 0.72 },
    { t: V + 6.55, shape: 'arrowTrend', col: KK.GOLD_WARM, scale: 0.92 }
  ], { haloGrad: 'url(#kkHaloMint)', noBob: true });
  drawSolidPill(env.hero, 1278, 172, 'Rancang Sekarang', KK.MINT_DEEP, KK.WHITE_PURE, V + 6.60, { size: 34, h: 68, padX: 30, icon: 'check' });
  drawSolidPill(env.hero, 1278, 374, 'Pergeseran Saluran Digital', KK.NAVY_CARD, KK.CYAN_NEON, V + 8.15, { size: 24 });

  drawMorphActor(env.hero, 438, 282, [
    { t: V + 10.50, shape: 'orb', col: KK.AMBER_HOT, scale: 0.72 },
    { t: V + 12.60, shape: 'shield', col: KK.GOLD_WARM, scale: 0.92 }
  ], { haloGrad: 'url(#kkHaloGold)', noBob: true });
  drawSolidPill(env.hero, 642, 172, 'Rencana Cadangan', '#263F7D', KK.GOLD_WARM, V + 12.68, { size: 34, h: 68, padX: 30 });
  drawSolidPill(env.hero, 642, 374, 'Pantau Indikator', KK.NAVY_CARD, KK.WHITE_PURE, V + 13.85, { size: 24 });

  const rakaSpeakRip = CI(1055, 286, 56, 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '3', opacity: '0' });
  const rakaTD = drawTopDownActor(env.hero, 960, 495, 0.88, 'raka', 35);
  const nadiaTD = drawTopDownActor(env.hero, 1140, 515, 0.84, 'nadia', -25);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    let rx = 1050, ry = 282, rDeg = 82, nx = 1175, ny = 286, nDeg = 80;
    if (lt < 1.25) {
      const u = easeInOutCubic(clamp01(lt / 1.25));
      rx = lerp(940, 1050, u); ry = lerp(495, 282, u); rDeg = lerp(18, 82, u);
      nx = lerp(1125, 1175, u); ny = lerp(515, 286, u); nDeg = lerp(-10, 80, u);
    } else if (vlt >= 10.20) {
      const u2 = easeInOutCubic(clamp01((vlt - 10.20) / 1.45));
      rx = lerp(1050, 865, u2); ry = lerp(282, 282, u2); rDeg = lerp(82, -82, u2);
      nx = lerp(1175, 745, u2); ny = lerp(286, 286, u2); nDeg = lerp(80, -80, u2);
    }
    const strideEnv = (lt < 1.25) ? Math.sin((lt / 1.25) * Math.PI) : ((vlt >= 10.2 && vlt <= 11.65) ? Math.sin(((vlt - 10.2) / 1.45) * Math.PI) : 0);
    rakaTD.setPose(rx, ry, rDeg, 0.5 + 0.5 * Math.sin(lt * 3.0), Math.sin(lt * 7.0) * strideEnv);
    nadiaTD.setPose(nx, ny, nDeg, 0.3, Math.sin(lt * 7.0 + 1.2) * strideEnv * 0.6);

    if (lt >= P && vlt <= 14.5) {
      const pCyc = (lt * 1.8) % 1;
      rakaSpeakRip.setAttribute('cx', rx.toFixed(1));
      rakaSpeakRip.setAttribute('cy', ry.toFixed(1));
      rakaSpeakRip.setAttribute('r', (44 + pCyc * 28).toFixed(1));
      rakaSpeakRip.setAttribute('opacity', ((1 - pCyc) * 0.42).toFixed(2));
    } else {
      rakaSpeakRip.setAttribute('opacity', '0');
    }

    qTR.setAttribute('opacity', vlt >= 4.8 ? (vlt >= 10.4 ? '0.68' : '1.00') : '0.32');
    qTR.setAttribute('fill', vlt >= 4.8 ? '#156066' : '#104448');
    qTL.setAttribute('opacity', vlt >= 10.4 ? '1.00' : '0.32');
    qTL.setAttribute('fill', vlt >= 10.4 ? '#2B488C' : '#1B2F63');
    qBL.setAttribute('opacity', '0.26');
    qBR.setAttribute('opacity', '0.26');
  });
}

/* ============================================================================
   B13 · 03:38.80–03:50.90 · Matriks (2) dan kebiasaan meninjau
   - Identical axis orientation as B12, grounded presenter plinths, ALASAN stamp, Q1–Q4!
============================================================================ */
{
  const B = 180.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b14_matrix_bottom_quarterly_orbit', B, B + 14.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 855 });

  function drawTiltedSlab(x, y, w, h, depth, topCol, frontCol) {
    const g = G({ 'data-is-char': '1' }, env.hero);
    R(x, y + h, w, depth, frontCol, 10, g);
    R(x, y, w, h, topCol, 16, g);
    return g;
  }
  const slabTL = drawTiltedSlab(430, 240, 510, 170, 24, '#1C3163', '#111F42');
  slabTL.setAttribute('opacity', '0.52');
  TX(685, 334, 'Rencana Cadangan', 22, 'rgba(255,255,255,0.62)', slabTL, { weight: 600 });

  const slabTR = drawTiltedSlab(980, 240, 510, 170, 24, '#12494E', '#0B2F33');
  slabTR.setAttribute('opacity', '0.52');
  TX(1235, 334, 'Rancang Sekarang', 22, 'rgba(255,255,255,0.62)', slabTR, { weight: 600 });

  const slabBL = drawTiltedSlab(430, 445, 510, 200, 30, '#172C5C', '#0E1B3B');
  const slabBLTop = slabBL.lastChild;
  const slabBR = drawTiltedSlab(980, 445, 510, 200, 30, '#1E3D7A', '#12264F');
  const slabBRTop = slabBR.lastChild;

  TX(960, 718, '← Rendah     KEMUNGKINAN     Tinggi →', 22, KK.CYAN_NEON, env.hero, { weight: 600, 'letter-spacing': '0.05em' });
  const vAxis13 = G({ transform: 'translate(410, 455) rotate(-90)' }, env.hero);
  TX(0, 0, '← Rendah · DAMPAK · Tinggi →', 18, KK.GOLD_WARM, vAxis13, { weight: 600, 'letter-spacing': '0.02em' });

  const orbitRingG = G({ transform: 'translate(960, 478)', opacity: '0', 'data-self-tf': '1' }, env.hero);
  EL(0, 0, 648, 306, 'none', orbitRingG, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '6', 'stroke-dasharray': '18 12', opacity: '0.75' });
  [[-648, 0, 'Q1'], [0, -306, 'Q2'], [648, 0, 'Q3'], [0, 306, 'Q4']].forEach(([qx, qy, ql]) => {
    R(qx - 34, qy - 26, 68, 52, KK.GOLD_WARM, 14, orbitRingG);
    R(qx - 34, qy - 26, 68, 14, KK.AMBER_HOT, 6, orbitRingG);
    TX(qx, qy + 12, ql, 20, KK.INK_DARK, orbitRingG, { weight: 600 });
  });

  drawMorphActor(env.hero, 1235, 508, [
    { t: V + 0.50, shape: 'gear', col: KK.CYAN_NEON, scale: 0.72 }
  ], { haloGrad: 'url(#kkHaloCyan)', noBob: true });
  drawSolidPill(env.hero, 1235, 608, 'Pekerjaan Rutin', KK.NAVY_CARD, KK.CYAN_NEON, V + 2.55, { size: 34, h: 70, padX: 30, icon: 'check' });

  const cardLowG = G({ opacity: '0' }, env.hero);
  R(-34, -40, 68, 80, KK.CREAM_WARM, 12, cardLowG, { filter: 'url(#cardShadow)' });
  R(-20, -20, 40, 8, KK.TEAL_BRIGHT, 4, cardLowG);
  R(-20, -2, 32, 8, KK.GOLD_WARM, 4, cardLowG);
  R(-20, 16, 36, 8, KK.MINT_DEEP, 4, cardLowG);
  animateSquashBounceProp(cardLowG, 685, 508, V + 4.15, { dropH: 44 });
  drawSolidPill(env.hero, 685, 608, 'Catat & Tinjau Berkala', '#1E356E', KK.WHITE_PURE, V + 5.25, { size: 34, h: 70, padX: 28 });

  const stampG = G({ opacity: '0' }, env.hero);
  CI(0, 0, 60, KK.NAVY_CARD, stampG, { filter: 'url(#cardShadow)' });
  CI(0, 0, 48, KK.GOLD_WARM, stampG);
  R(-8, -35, 16, 21, KK.INK_DARK, 5, stampG);
  TX(0, 14, 'ALASAN', 20, KK.INK_DARK, stampG, { weight: 600 });
  animateSquashBounceProp(stampG, 960, 438, V + 7.50, { dropH: 76, squash: 0.22 });

  const rakaArena = mkKurzChar(env.hero, 165, 855, 0.94, 'raka', 1, { withClipboard: false });
  const nadiaArena = mkKurzChar(env.hero, 1755, 855, 0.92, 'nadia', -1, { withTablet: false });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    slabBRTop.setAttribute('fill', vlt >= 0.45 ? '#21588E' : '#162C5A');
    slabBLTop.setAttribute('fill', vlt >= 4.10 ? '#284588' : '#14244D');
    orbitRingG.setAttribute('opacity', clamp01((vlt - 8.75) / 0.45).toFixed(2));
    animateSceneActor(rakaArena, t, 'pointRight', lt >= P && vlt <= 10.6, B);
    animateSceneActor(nadiaArena, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   B14 · 03:50.90–04:21.80 · Lima masalah umum sebelum menyerahkan hasil
   - Smooth cross-fading inspection lamp, grounded characters, 5 uniform Bila → Maka cards!
============================================================================ */
{
  const B = 195.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b15_5_mythbuster_visual_gags', B, B + 33.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 865, customFg: true });

  drawPhysicalInspectionLamp(env, B, 835, [
    { lt: 0.0, col: KK.GOLD_WARM, fadeGrad: 'url(#kkLampFadeGold)', op: 0.48 },
    { lt: P + 3.8, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 6.4, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.86 },
    { lt: P + 8.6, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 10.9, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.86 },
    { lt: P + 13.8, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 15.6, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.86 },
    { lt: P + 19.0, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 21.0, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.86 },
    { lt: P + 24.1, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 26.7, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.88 }
  ], 72);

  // Conveyor centered cleanly under card (x = 435..1235, y = 685..865) — 100px+ clear of both Raka (205) & Nadia (1435)!
  const convG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 435 865 L 545 685 L 1125 685 L 1235 865 Z', '#172856', convG);
  PA('M 465 848 L 565 698 L 1105 698 L 1205 848 Z', '#243D78', convG);
  const rollers = [0.22, 0.48, 0.74].map((u) => R(lerp(495, 575, u), lerp(825, 716, u), lerp(680, 520, u), 8, KK.CYAN_SOFT, 4, convG, { opacity: '0.45' }));

  // LOLOS QC Rack at x = 1715 (spans 1603..1827 -> 102px clear of Nadia's hair & >90px inside 1920 safe zone!)
  const qcRackG = G({ transform: 'translate(1715, 435)', 'data-is-char': '1' }, env.hero);
  R(-112, -210, 224, 410, KK.NAVY_CARD, 22, qcRackG, { filter: 'url(#cardShadow)' });
  R(-112, -210, 224, 56, KK.MINT_DEEP, 22, qcRackG);
  TX(0, -174, 'LOLOS QC', 23, KK.WHITE_PURE, qcRackG, { weight: 600, 'letter-spacing': '0.05em' });
  const rackSlots = Array.from({ length: 5 }, (_, i) => {
    const sy = -118 + i * 65;
    const sl = R(-92, sy, 184, 48, '#0D1B3E', 12, qcRackG);
    const tx = TX(0, sy + 30, (i + 1) + '/5 Tersimpan ✓', 18, 'rgba(255,255,255,0.22)', qcRackG, { weight: 600, 'letter-spacing': '0.032em' });
    return { sl, tx };
  });

  // Raka (x=200) & Nadia (x=1435) positioned with 60..110px pure open air around the central QC Card (x=410..1260)!
  const nadiaQc = mkKurzChar(env.hero, 1435, 865, 0.88, 'nadia', -1, { withTablet: false });
  const rakaQc = mkKurzChar(env.hero, 200, 865, 0.94, 'raka', 1, { withClipboard: false });

  // Background accent spark layer BEHIND cards (ZERO particles ever cross in front of card typography!)
  const qcBgFxLayer = G({ 'data-is-char': '1' }, env.hero);

  // Track Matte ClipPaths for BILA & MAKA inner panels so text never bleeds outside rounded borders
  const b14Defs = document.getElementById('masterDefs') || N('defs', {}, s);
  if (!document.getElementById('b14LeftBoxClip')) {
    const clL = N('clipPath', { id: 'b14LeftBoxClip' }, b14Defs);
    N('rect', { x: '-401', y: '-84', width: '371', height: '226', rx: '18' }, clL);
    const clR = N('clipPath', { id: 'b14RightBoxClip' }, b14Defs);
    N('rect', { x: '30', y: '-84', width: '371', height: '226', rx: '18' }, clR);
  }

  const qcCycles = [
    { idx: 1, tIn: 3.81, tFix: 6.44, tOut: 8.25, bila1: 'Semua sumber daya', bila2: 'lulus VRIO', maka1: 'Bandingkan dengan', maka2: 'pesaing nyata ✓' },
    { idx: 2, tIn: 8.58, tFix: 10.94, tOut: 13.42, bila1: 'SWOT berisi', bila2: 'pernyataan umum', maka1: 'Rujuk tiap butir ke', maka2: 'temuan awal ✓' },
    { idx: 3, tIn: 13.78, tFix: 15.56, tOut: 18.68, bila1: 'Sinyal masih', bila2: 'terlalu sedikit', maka1: 'Cari sumber lain atau', maka2: 'catat sinyal lemah ✓' },
    { idx: 4, tIn: 19.02, tFix: 20.96, tOut: 23.82, bila1: 'Tren global', bila2: 'tidak cocok', maka1: 'Ubah jadi pertanyaan', maka2: 'atau singkirkan ✓' },
    { idx: 5, tIn: 24.06, tFix: 26.74, tOut: 29.55, bila1: 'Semua tren', bila2: 'berdampak tinggi', maka1: 'Urutkan & batasi', maka2: 'tiga prioritas ✓' }
  ];

  const cardObjs = qcCycles.map((c) => {
    const cg = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    // Card shell: 850 x 328 centered at (835, 368) -> spans x = 410..1260, y = 204..532 (109px clear of Nadia!)
    R(-425, -164, 850, 328, KK.CREAM_WARM, 24, cg, { filter: 'url(#cardShadow)' });
    R(-425, -164, 850, 58, KK.NAVY_CARD, 24, cg);
    R(-425, -130, 850, 24, KK.NAVY_CARD, 0, cg); // Crisp flat bottom edge of top header bar
    TX(-396, -128, 'KARTU PERIKSA MUTU  ·  BILA → MAKA', 20, KK.GOLD_WARM, cg, {
      weight: 600,
      anchor: 'start',
      'text-anchor': 'start',
      'letter-spacing': '0.045em'
    });
    R(312, -153, 88, 36, KK.GOLD_WARM, 12, cg);
    TX(356, -128, c.idx + '/5', 21, KK.INK_DARK, cg, { weight: 600, 'letter-spacing': '0.03em' });

    // Left Panel: BILA (MASALAH) — x = -401..-30 (w=371, center cx=-215.5, 8px clear gap before center badge!)
    const leftBox = R(-401, -84, 371, 226, KK.CRIMSON_DEEP, 18, cg);
    const leftInnerG = G({ 'clip-path': 'url(#b14LeftBoxClip)' }, cg);
    TX(-215.5, -44, 'BILA  ·  MASALAH', 16, KK.PINK_WEAK, leftInnerG, { weight: 600, 'letter-spacing': '0.068em' });
    R(-364, -27, 297, 1.8, 'rgba(255,255,255,0.16)', 1, leftInnerG);
    TX(-215.5, 28, c.bila1, 25, KK.WHITE_PURE, leftInnerG, { weight: 600, 'letter-spacing': '0.034em' });
    TX(-215.5, 72, c.bila2, 25, KK.GOLD_WARM, leftInnerG, { weight: 600, 'letter-spacing': '0.034em' });

    // Center Arrow Connector Badge — r = 21 (x = -21..+21 -> 9px clear cream margin on BOTH left & right!)
    CI(0, 29, 21, KK.NAVY_CARD, cg);
    PA('M -8 29 L 6 29 M 1 23 L 8 29 L 1 35', 'none', cg, {
      'data-keep-facial-detail': '1',
      stroke: KK.GOLD_WARM,
      'stroke-width': '3.2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    });

    // Right Panel: MAKA (PERBAIKAN) — x = +30..+401 (w=371, center cx=+215.5, 42px+ side padding on longest 20-char line!)
    const rightG = G({ opacity: '0.22' }, cg);
    R(30, -84, 371, 226, KK.MINT_DEEP, 18, rightG);
    const rightInnerG = G({ 'clip-path': 'url(#b14RightBoxClip)' }, rightG);
    TX(215.5, -44, 'MAKA  ·  PERBAIKAN', 16, '#BFFFEA', rightInnerG, { weight: 600, 'letter-spacing': '0.068em' });
    R(67, -27, 297, 1.8, 'rgba(255,255,255,0.20)', 1, rightInnerG);
    TX(215.5, 28, c.maka1, 25, KK.WHITE_PURE, rightInnerG, { weight: 600, 'letter-spacing': '0.034em' });
    TX(215.5, 72, c.maka2, 25, KK.GOLD_WARM, rightInnerG, { weight: 600, 'letter-spacing': '0.034em' });

    // Exact Slot-Matching Emerald Filing Pill (184x48) that arcs HIGH ABOVE Nadia's head (y=155) and locks 1:1 into LOLOS QC slot!
    const dockPillG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    R(-92, -24, 184, 48, KK.MINT_DEEP, 12, dockPillG, { filter: 'url(#cardShadow)' });
    TX(0, 6, c.idx + '/5 Tersimpan ✓', 18, KK.WHITE_PURE, dockPillG, { weight: 600, 'letter-spacing': '0.032em' });

    // Subtle celebration sparks BEHIND card outer rim only (ZERO smoke or dots over text!)
    fxElectricSparks(qcBgFxLayer, 1255, 368, V + c.tFix + 0.06, KK.MINT_VIVID, 64);
    return { c, cg, leftBox, rightG, dockPillG };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    rollers.forEach((rl, i) => rl.setAttribute('opacity', (0.28 + 0.35 * (0.5 + 0.5 * Math.sin(lt * 5.2 - i * 1.1))).toFixed(2)));

    cardObjs.forEach(({ c, cg, leftBox, rightG, dockPillG }, idx) => {
      if (vlt < c.tIn - 0.15 || vlt > c.tOut + 0.34) {
        cg.setAttribute('opacity', '0');
      } else {
        const wIn = clamp01((vlt - (c.tIn - 0.15)) / 0.38);
        const fixU = clamp01((vlt - c.tFix) / 0.32);
        const wOut = clamp01((vlt - c.tOut) / 0.30);
        // Card stays cleanly in its own center lane (x=835) as it scales down — NEVER crosses over Nadia!
        const cx = lerp(745, 835, easeOutCubic(wIn));
        const cy = lerp(368, 336, easeInOutCubic(wOut));
        const sc = (wIn < 1 ? backOutC(wIn, 1.16) : 1.0) * lerp(1.0, 0.82, easeInOutCubic(wOut));
        cg.setAttribute('opacity', (easeOutCubic(wIn) * (1 - easeInOutCubic(wOut))).toFixed(3));
        cg.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + Math.max(0.05, sc).toFixed(3) + ')');
        leftBox.setAttribute('fill', fixU > 0.35 ? '#351428' : KK.CRIMSON_DEEP);
        rightG.setAttribute('opacity', lerp(0.24, 1.0, fixU).toFixed(2));
      }

      // High-arc slot pill glides HIGH ABOVE Nadia's head (peak y=148, >290px above her hair!) and snaps 1:1 into LOLOS QC slot at vlt = c.tOut + 0.38!
      const flyDur = 0.38;
      const inFlight = vlt >= c.tOut && vlt < c.tOut + flyDur;
      if (inFlight) {
        const rawU = clamp01((vlt - c.tOut) / flyDur);
        const uFly = easeInOutCubic(rawU);
        const slotWorldY = 435 - 94 + idx * 65;
        const fx = lerp(1045, 1715, uFly);
        const fy = lerp(235, slotWorldY, uFly) - Math.sin(uFly * Math.PI) * 145;
        dockPillG.setAttribute('opacity', clamp01(rawU / 0.14).toFixed(3));
        dockPillG.setAttribute('transform', 'translate(' + fx.toFixed(1) + ',' + fy.toFixed(1) + ')');
      } else {
        dockPillG.setAttribute('opacity', '0');
      }

      const stored = vlt >= c.tOut + flyDur;
      const approachingSlot = inFlight && (vlt - c.tOut) > flyDur * 0.62;
      rackSlots[idx].sl.setAttribute('fill', stored ? KK.MINT_DEEP : '#0D1B3E');
      rackSlots[idx].tx.setAttribute('fill', stored ? KK.WHITE_PURE : (approachingSlot ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.22)'));
    });

    animateSceneActor(rakaQc, t, 'pointRight', lt >= P && vlt <= 29.2, B);
    animateSceneActor(nadiaQc, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   B15 · 04:21.80–04:44.80 · Template satu lembar & Serah Terima Map
   - ONE unified continuous Boardroom (zero wall seam, zero duplicate Raka/Boss!):
     Nadia (285) + 5-row "Template Ringkasan 1 Lembar" (865) + ONE Raka (1435) +
     Executive Table (1765) + Atasan (1985).
   - At vlt = 17.4s, camera smoothly zooms & tracks in onto the executive table
     as THAT SAME Raka steps forward (1435 -> 1565) and hands the emerald binder
     directly into Atasan's receiving hand!
============================================================================ */
{
  const B = 210.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b16_one_page_blueprint_handover_rule6', B, B + 25.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 855, customFg: true });

  const boardG = G({ opacity: '0' }, env.hero);
  R(-405, -242, 810, 484, KK.CREAM_WARM, 26, boardG, { filter: 'url(#cardShadow)' });
  R(-405, -242, 810, 66, KK.NAVY_CARD, 26, boardG);
  TX(0, -199, 'TEMPLATE RINGKASAN 1 LEMBAR', 25, KK.GOLD_WARM, boardG, { weight: 600, 'letter-spacing': '0.05em' });
  animateSquashBounceProp(boardG, 865, 395, B + 0.30, { dropH: 52, squash: 0.14 });

  const rows5 = [
    { txt: '(1) VRIO 5 Sumber Daya', t0: 3.28, bg: '#1A336B', col: KK.CYAN_NEON },
    { txt: '(2) Hambatan Rantai Nilai', t0: 6.08, bg: '#1A336B', col: KK.WHITE_PURE },
    { txt: '(3) SWOT 1–2 butir/kuadran', t0: 7.70, bg: '#1A336B', col: KK.GOLD_WARM },
    { txt: '(4) Maks. 3 Tren + Alasan', t0: 10.81, bg: '#1A336B', col: KK.CYAN_SOFT },
    { txt: '(5) Kelemahan & Ancaman Paling Menekan', t0: 13.76, bg: KK.MINT_DEEP, col: KK.WHITE_PURE, icon: 'check' }
  ];
  const rowRefs = rows5.map((rw, i) => drawSolidPill(env.hero, 865, 248 + i * 71, rw.txt, rw.bg, rw.col, V + rw.t0, {
    size: 24, w: 725, h: 55, icon: rw.icon || null
  }));

  const exRow5G = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-348, -25, 328, 50, KK.GOLD_WARM, 16, exRow5G);
  TX(-184, 7, 'Keterampilan Chat Daring', 20, KK.INK_DARK, exRow5G, { weight: 600 });
  R(20, -25, 328, 50, KK.GOLD_WARM, 16, exRow5G);
  TX(184, 7, 'Alur Tiket Operasi', 20, KK.INK_DARK, exRow5G, { weight: 600 });

  // Blurred Foreground Boardroom Mullion Wipe between Summary Board (Act 1) & Handover Table (Act 2)
  R(1265, -80, 92, 1260, '#0D223B', 12, env.fgBokeh, { opacity: '0.52', filter: 'url(#kkFgHeavyBlur)' });

  // Executive Table FIRST, then Emerald Binder, then Raka & Atasan so their REAL inner arms & hands clasp the left & right edges naturally!
  drawEnvTable(env.hero, 2010, 855, 240, 134, KK.WOOD_WARM, KK.SLATE_DESK);

  // Realistic 3/4 Emerald Report Binder (ZERO disembodied white dots — held directly by Raka's Rarm & Atasan's Larm!)
  const binderG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-56, -62, 116, 126, '#EAEFF7', 12, binderG); // Crisp inner white page block edge on right
  R(-60, -64, 114, 126, KK.MINT_VIVID, 13, binderG, { filter: 'url(#cardShadow)' });
  R(-60, -64, 20, 126, KK.MINT_DEEP, 8, binderG);
  R(-28, -38, 60, 12, KK.WHITE_PURE, 5, binderG);
  R(-28, -16, 46, 10, KK.GOLD_WARM, 4, binderG);
  R(-28, 14, 52, 6, 'rgba(255,255,255,0.55)', 3, binderG);

  const nadiaBr = mkKurzChar(env.hero, 225, 855, 0.95, 'nadia', 1, { withTablet: false });
  // ONE continuous Raka rig (walks 1495 -> 1840) + ONE continuous Atasan rig (2180) rendered above binderG!
  const rakaBr = mkKurzChar(env.hero, 1495, 855, 0.98, 'raka', 1);
  const bossHand = mkKurzChar(env.hero, 2180, 855, 0.98, 'assumption_exec', -1);

  drawSolidPill(env.hero, 2010, 325, 'Keterampilan Chat Daring  ·  Alur Tiket', KK.NAVY_CARD, KK.GOLD_WARM, V + 18.30, { size: 31, h: 72, padX: 34, icon: 'check' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;

    if (vlt >= 15.80) {
      const pulse = 0.78 + 0.22 * Math.sin(lt * 7.5);
      rowRefs[4].setAttribute('opacity', pulse.toFixed(2));
      exRow5G.setAttribute('opacity', clamp01((vlt - 15.85) / 0.30).toFixed(2));
      exRow5G.setAttribute('transform', 'translate(865, 672)');
    } else {
      exRow5G.setAttribute('opacity', '0');
    }

    const rakaSpeak = lt >= P && vlt <= 21.3;
    animateSceneActor(nadiaBr, t, 'presentRight', false, B);
    animateCharWalkSegment(rakaBr, t, 1495, 1840, 855, 0.98, B + 17.35, 1.45, 'presentLeft', 'calmFront', rakaSpeak, B);
    animateSceneActor(bossHand, t, 'calmFront', false, B);

    // Symmetrical Connected-Arm Handover Rig:
    // - Raka (x=1840) extends his INNER RIGHT ARM (Rarm) across open air to grip the LEFT SPINE of binderG!
    // - Atasan (x=2180) extends his INNER LEFT ARM (Larm) across open air to grip the RIGHT EDGE of binderG!
    // - Both outer arms (Raka.Larm & Atasan.Rarm) stay relaxed down at their outer hips!
    const handReachRaka = easeInOutCubic(clamp01((lt - 18.20) / 0.65));
    const handPassU = easeInOutCubic(clamp01((vlt - 17.85) / 1.15));
    const bossReachU = easeInOutCubic(clamp01((vlt - 17.55) / 0.85));

    if (handReachRaka > 0.01 && rakaBr.Larm && rakaBr.Lfore && rakaBr.Rarm && rakaBr.Rfore && rakaBr.Rhand) {
      const rTargetArm = lerp(-26, -33, handPassU);
      const rTargetFore = lerp(-18, -21, handPassU);
      rakaBr.Rarm.r = lerp(rakaBr.Rarm.r || -16, rTargetArm, handReachRaka); rakaBr.Rarm.apply();
      rakaBr.Rfore.r = lerp(rakaBr.Rfore.r || -10, rTargetFore, handReachRaka); rakaBr.Rfore.apply();
      rakaBr.Rhand.r = lerp(rakaBr.Rhand.r || 0, -8, handReachRaka); rakaBr.Rhand.apply();
      // Outer left arm hangs cleanly relaxed at Raka's left side
      rakaBr.Larm.r = lerp(rakaBr.Larm.r || 16, 12, handReachRaka); rakaBr.Larm.apply();
      rakaBr.Lfore.r = lerp(rakaBr.Lfore.r || 12, 8, handReachRaka); rakaBr.Lfore.apply();
    }

    if (bossReachU > 0.01 && bossHand.Larm && bossHand.Lfore && bossHand.Lhand && bossHand.Rarm && bossHand.Rfore) {
      bossHand.Larm.r = lerp(bossHand.Larm.r || 14, 33, bossReachU); bossHand.Larm.apply();
      bossHand.Lfore.r = lerp(bossHand.Lfore.r || 10, 21, bossReachU); bossHand.Lfore.apply();
      bossHand.Lhand.r = lerp(bossHand.Lhand.r || 0, 8, bossReachU); bossHand.Lhand.apply();
      // Outer right arm hangs cleanly relaxed at Atasan's right side
      bossHand.Rarm.r = lerp(bossHand.Rarm.r || -14, -12, bossReachU); bossHand.Rarm.apply();
      bossHand.Rfore.r = lerp(bossHand.Rfore.r || -10, -8, bossReachU); bossHand.Rfore.apply();
      if (bossHand.head && handPassU > 0.5) {
        bossHand.head.r = Math.sin((vlt - 18.4) * 4.2) * 2.4 * clamp01((handPassU - 0.5) * 2);
        bossHand.head.apply();
      }
    }

    if (lt >= 18.20) {
      const op = clamp01((lt - 18.20) / 0.28);
      const curRakaX = rakaBr.baseX || 1840;
      const startBinderX = curRakaX + 124;
      const bx = lerp(startBinderX, 2010, handPassU);
      const by = lerp(626, 622, Math.sin(handPassU * Math.PI));
      binderG.setAttribute('opacity', op.toFixed(2));
      binderG.setAttribute('transform', 'translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')');
    } else {
      binderG.setAttribute('opacity', '0');
    }
  });
}

/* ============================================================================
   B16 · 04:44.80–04:58.80 · Closing: jembatan menuju kesenjangan
============================================================================ */
{
  const B = 225.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b17_canyon_bridge_synthesis_walk', B, B + 16.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 625, noFloorRim: true, customFg: true });

  PA('M -240 1160 L -80 560 L 95 720 L 185 1160 Z', '#040C1A', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1735 1160 L 1850 680 L 2040 520 L 2160 1160 Z', '#040C1A', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });

  R(-400, 600, 2720, 620, '#061325', 0, env.hero);
  EL(960, 865, 860, 145, 'url(#kkHaloCyan)', env.hero, { opacity: '0.35' });
  PA('M -220 625 L 470 625 L 395 1160 L -220 1160 Z', '#12364E', env.hero);
  PA('M 1450 625 L 2140 625 L 2140 1160 L 1525 1160 Z', '#12364E', env.hero);

  const pierXs = [545, 710, 875, 1045, 1210, 1375];
  pierXs.forEach((px, idx) => {
    const pG = G({ opacity: '0' }, env.hero);
    R(-20, 22, 40, 340, '#16465C', 8, pG);
    R(-8, 22, 16, 340, KK.MINT_DEEP, 4, pG, { opacity: '0.65' });
    EL(0, 18, 48, 22, KK.MINT_DEEP, pG);
    EL(0, 8, 48, 22, KK.GOLD_WARM, pG);
    TX(0, 15, String(idx + 1), 21, KK.INK_DARK, pG, { weight: 600 });
    animateSquashBounceProp(pG, px, 666, B + 0.18 + idx * 0.09, { dropH: 60, squash: 0.16 });
  });

  R(435, 385, 28, 250, KK.TEAL_BRIGHT, 8, env.hero);
  R(1455, 385, 28, 250, KK.GOLD_WARM, 8, env.hero);
  PA('M 449 398 Q 960 595 1469 398', 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_SOFT, 'stroke-width': '4', opacity: '0.55' });

  const spans = [
    { x: 635, pillX: 605, txt: 'Analisis Data', t0: 0.35, col: KK.MINT_VIVID },
    { x: 960, pillX: 960, txt: 'Prioritas Dampak', t0: 3.85, col: KK.CYAN_NEON },
    { x: 1285, pillX: 1315, txt: 'Tekanan Utama', t0: 7.62, col: KK.GOLD_WARM }
  ];
  spans.forEach((sp, i) => {
    const bSeg = G({ opacity: '0' }, env.hero);
    R(-158, -14, 316, 28, sp.col, 8, bSeg);
    R(-148, 14, 296, 14, '#14324E', 5, bSeg);
    animateSquashBounceProp(bSeg, sp.x, 622, i === 0 ? (B + 0.45) : (V + sp.t0), { dropH: 75, squash: 0.20 });
    drawSolidPill(env.hero, sp.pillX, 185, sp.txt, KK.NAVY_CARD, sp.col, i === 0 ? (V + 0.50) : (V + sp.t0 + 0.15), { size: 30, h: 68, padX: 30 });
  });

  PA('M 1565 625 L 1585 375 L 1695 375 L 1715 625 Z', '#214A63', env.hero);
  drawMorphActor(env.hero, 1640, 465, [
    { t: V + 9.80, shape: 'orb', col: KK.GOLD_WARM, scale: 0.78 },
    { t: V + 10.85, shape: 'star', col: KK.GOLD_WARM, scale: 1.08 }
  ], { haloGrad: 'url(#kkHaloGold)' });
  fxElectricSparks(env.hero, 1640, 465, V + 10.90, KK.GOLD_WARM, 76);
  drawSolidPill(env.hero, 1525, 295, 'Temukan Kesenjangan', KK.MINT_DEEP, KK.WHITE_PURE, V + 10.95, { size: 35, h: 76, padX: 34, icon: 'check' });

  const rakaTiny = mkKurzChar(env.hero, 320, 610, 0.42, 'raka', 1);
  const nadiaTiny = mkKurzChar(env.hero, 235, 610, 0.40, 'nadia', 1);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    animateCharWalkSegment(rakaTiny, t, 320, 1485, 610, 0.42, V + 7.65, 4.65, 'presentRight', 'confidentChest', lt >= P && lt <= P + 12.2, B);
    animateCharWalkSegment(nadiaTiny, t, 235, 1385, 610, 0.40, V + 7.80, 4.65, 'presentRight', 'presentRight', false, B);
  });
}

/* ============================================================================
   B17 · 05:01.10–05:07.73 · Salam penutup (Fokus Penuh Karakter + 3.50s Outro Hold!)
============================================================================ */
{
  const B = 240.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b18_warm_sunset_character_outro', B, B + 8.6, 'dark');
  const env = buildKurzKokBisaWorld(s, 'warm_sunset', { horizonY: 915, customFg: true });

  PA('M -220 1160 C -140 780 45 790 165 1160 Z', '#14384E', env.fgBokeh, { opacity: '0.60', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1755 1160 C 1875 790 2060 780 2140 1160 Z', '#14384E', env.fgBokeh, { opacity: '0.60', filter: 'url(#kkFgHeavyBlur)' });
  CI(110, 210, 78, KK.GOLD_WARM, env.fgBokeh, { opacity: '0.32', filter: 'url(#kkFgHeavyBlur)' });
  CI(1810, 195, 88, KK.GOLD_WARM, env.fgBokeh, { opacity: '0.28', filter: 'url(#kkFgHeavyBlur)' });

  R(180, 835, 1560, 14, '#2E7791', 7, env.hero, { opacity: '0.60' });

  const outroCastNull = mkNullRig(env.hero, 0, 0, 1);
  const bossOut = mkKurzChar(outroCastNull.el, 435, 1045, 1.12, 'assumption_exec', 1);
  const rakaOut = mkKurzChar(outroCastNull.el, 815, 1055, 1.16, 'raka', -1);
  const nadiaOut = mkKurzChar(outroCastNull.el, 1185, 1045, 1.12, 'nadia', -1);

  drawSolidPill(outroCastNull.el, 1545, 425, 'Sampai Jumpa!', '#15254E', KK.WHITE_PURE, V + 0.12, {
    size: 38, h: 92, padX: 46, rx: 46
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    animateSceneActor(bossOut, t, 'wave', false, B);
    // VO ends at lt ~ 3.12s -> 3.50s+ warm silent waving hold with mouth closed!
    animateSceneActor(rakaOut, t, 'wave', lt >= P && lt <= P + 2.02, B);
    animateSceneActor(nadiaOut, t, 'wave', false, B);
  });
}

/* ============================================================================
   CLEAN STUDIO SCREEN-SPACE STEPPER THREAD (#v2HudRoot, 1920x1080)
   - Strictly NO burn-in captions / subtitles (y = 850..1080 100% clean for LMS!).
   - Zero bottom-corner sticker clutter.
   - Compact 6-Stone Stepper at top-left (x=44, y=38) + B01 Chapter Title pill!
============================================================================ */
(function initCleanStudioStepperHud() {
  const hudRoot = document.getElementById('v2HudRoot') || worldRoot;

  // Compact 6-Stone Stepper (Top-Left: x=44, y=38, width=168px, height=44px)
  const stepperG = G({ transform: 'translate(44, 38)', opacity: '0' }, hudRoot);
  R(0, 0, 168, 44, '#15254E', 22, stepperG, { opacity: '0.92', filter: 'url(#cardShadow)' });
  const stoneEls = Array.from({ length: 6 }, (_, i) => {
    const sx = 20 + i * 25.5;
    const g = G({ transform: 'translate(' + sx.toFixed(1) + ', 22)' }, stepperG);
    const halo = CI(0, 0, 16, KK.GOLD_WARM, g, { opacity: '0' });
    const stone = EL(0, 0, 10.5, 8.5, '#2A4073', g);
    const num = TX(0, 4.5, String(i + 1), 12, '#FFFFFF', g, { weight: 600 });
    return { g, halo, stone, num, sx };
  });

  // B01 Clean Chapter Title Pill at End of Sentence 1 (lt = 10.35 .. 12.35s)
  const chTitleG = G({ transform: 'translate(535, 102)', opacity: '0' }, hudRoot);
  R(-445, -42, 890, 84, '#15254E', 26, chTitleG, { filter: 'url(#cardShadow)' });
  R(-445, -42, 14, 84, KK.GOLD_WARM, 7, chTitleG);
  TX(8, 12, 'Menilai Daya Saing dan Tren Fungsi', 35, KK.WHITE_PURE, chTitleG, { weight: 600 });

  const STEP_MAP = {
    0:  { active: 0, done: 0, dimmed: true },
    1:  { active: 0, done: 0, dimmed: true },
    2:  { active: 1, done: 0, pulseAt: 1.30 },
    3:  { active: 2, done: 1, pulseAt: 1.21 },
    4:  { active: 2, done: 1 },
    5:  { active: 2, done: 1 },
    6:  { active: 3, done: 2, pulseAt: 1.28 },
    7:  { active: 3, done: 2 },
    8:  { active: 4, done: 3, pulseAt: 1.36 },
    9:  { active: 5, done: 4, pulseAt: 1.19 },
    10: { active: 5, done: 4 },
    11: { active: 6, done: 5, pulseAt: 1.53 },
    12: { active: 6, done: 5 },
    13: { active: 6, done: 5 },
    14: { active: 0, done: 6, pulseAt: 1.26 },
    15: { active: 0, done: 6, mergeBridge: true },
    16: { active: 0, done: 6, dimmed: true }
  };

  const hudFn = (t) => {
    const slot = (window.__ACTIVE_SLOT !== undefined) ? window.__ACTIVE_SLOT : Math.min(16, Math.max(0, Math.floor((t + 0.0005) / 15.0)));
    const lt = (window.__CUR_LT !== undefined) ? window.__CUR_LT : Math.max(0, t - slot * 15.0);

    const stCfg = STEP_MAP[slot] || STEP_MAP[0];
    let stepOp = 1.0, stepX = 44, stepY = 38, stepSc = 1.0;
    if (slot === 0) {
      if (lt < 26.55) {
        stepOp = 0;
      } else {
        const u = easeInOutCubic(clamp01((lt - 26.55) / 0.85));
        stepOp = clamp01((lt - 26.55) / 0.28) * 0.72;
        stepX = lerp(780, 44, u);
        stepY = lerp(650, 38, u);
        stepSc = lerp(1.75, 1.0, u);
      }
    } else if (slot === 16) {
      stepOp = 0; // Keep B17 outro 100% pure character focus!
    } else if (stCfg.mergeBridge) {
      const u = easeInOutCubic(clamp01(lt / 0.90));
      stepOp = (1 - u) * 0.78;
      stepX = lerp(44, 680, u);
      stepY = lerp(38, 620, u);
      stepSc = lerp(1.0, 1.35, u);
    } else if (stCfg.dimmed) {
      stepOp = 0.56;
    }
    stepperG.setAttribute('opacity', stepOp.toFixed(3));
    stepperG.setAttribute('transform', 'translate(' + stepX.toFixed(1) + ',' + stepY.toFixed(1) + ') scale(' + stepSc.toFixed(3) + ')');

    for (let i = 0; i < 6; i++) {
      const idx1 = i + 1;
      const se = stoneEls[i];
      let sCol = '#2A4073', tCol = 'rgba(255,255,255,0.65)', sc = 1.0, haloOp = 0;
      if (idx1 <= stCfg.done) {
        sCol = KK.MINT_VIVID;
        tCol = KK.INK_DARK;
      } else if (idx1 === stCfg.active) {
        sCol = KK.GOLD_WARM;
        tCol = KK.INK_DARK;
        if (stCfg.pulseAt !== undefined && lt >= stCfg.pulseAt && lt <= stCfg.pulseAt + 0.75) {
          const pu = (lt - stCfg.pulseAt) / 0.75;
          sc = 1 + Math.sin(pu * Math.PI) * 0.42;
          haloOp = Math.sin(pu * Math.PI) * 0.75;
        }
      }
      se.stone.setAttribute('fill', sCol);
      se.num.setAttribute('fill', tCol);
      se.halo.setAttribute('opacity', haloOp.toFixed(2));
      se.g.setAttribute('transform', 'translate(' + se.sx.toFixed(1) + ', 22) scale(' + sc.toFixed(3) + ')');
    }

    if (slot === 0 && lt >= 16.95 && lt <= 18.85) {
      const wIn = clamp01((lt - 16.95) / 0.35);
      const wOut = clamp01((lt - 18.52) / 0.30);
      const sc = (wIn < 1 ? backOutC(wIn, 1.3) : 1.0) * (1 - 0.12 * wOut);
      chTitleG.setAttribute('opacity', (easeOutCubic(wIn) * (1 - wOut)).toFixed(3));
      chTitleG.setAttribute('transform', 'translate(535, 102) scale(' + sc.toFixed(3) + ')');
    } else {
      chTitleG.setAttribute('opacity', '0');
    }
  };
  ANIMS.push(hudFn);
  hudFn._stageIdx = -1;
})();

/* ============================================================================
   MULTI-ANGLE CINEMATIC CAMERA KEYFRAMES (KEYS[st.id] + camNull)
   - Less is More (2–4 keyframes), Pure Linear Spatial + easeInOutCubic Temporal,
     cy locked constant on horizontal tracks!
============================================================================ */
const KEYS = {
  b01_alpine_expedition_morph: [
    [0.0, 355, 635, 1.38],
    [3.50, 465, 575, 1.36],
    [7.35, 655, 515, 1.36],
    [8.45, 725, 488, 1.72],
    [14.95, 735, 492, 1.74],
    [16.10, 825, 465, 1.18],
    [17.35, 2465, 545, 1.16],
    [22.20, 2745, 515, 1.02],
    [25.05, 2865, 515, 0.95],
    [28.50, 2865, 515, 0.95]
  ],
  b02_nusanet_command_5stations_gag: [
    [0.0, 705, 555, 1.05],
    [10.55, 745, 535, 1.16],
    [12.25, 2690, 525, 0.90],
    [23.05, 2755, 525, 0.92],
    [24.75, 3485, 868, 2.16],
    [28.50, 3495, 868, 2.18]
  ],
  b03_step1_resources_morph_capabilities: [
    [0.0, 545, 525, 1.14],
    [9.95, 595, 515, 1.04],
    [12.45, 1845, 515, 1.10],
    [15.40, 1855, 515, 1.10],
    [17.25, 2115, 515, 1.00],
    [22.50, 2125, 515, 1.00]
  ],
  b04_step2_vrio_leaping_orb_gates: [
    [0.0, 545, 625, 1.22],
    [5.20, 645, 585, 1.18],
    [11.60, 1335, 375, 1.20],
    [13.90, 985, 485, 0.98],
    [18.50, 985, 485, 0.96]
  ],
  b05_vrio_race_parity_clone_gag: [
    [0.0, 780, 365, 1.20],
    [2.85, 1140, 345, 1.16],
    [4.55, 960, 545, 1.08],
    [6.40, 960, 512, 1.02],
    [10.00, 960, 512, 1.00]
  ],
  b06_gate_o_jammed_machine_morph: [
    [0.0, 835, 500, 1.08],
    [5.75, 960, 448, 1.30],
    [8.65, 960, 465, 1.24],
    [10.45, 1025, 510, 1.02],
    [14.50, 1015, 510, 1.00]
  ],
  b07_step3_value_chain_synapse: [
    [0.0, 745, 315, 1.30],
    [6.75, 1075, 315, 1.24],
    [9.45, 960, 492, 0.96],
    [14.50, 960, 492, 0.96]
  ],
  b08_3day_backlog_gag_magnifier_trace: [
    [0.0, 925, 535, 1.00],
    [7.60, 965, 520, 1.06],
    [10.10, 980, 520, 1.05],
    [11.95, 2675, 515, 0.98],
    [17.50, 2710, 515, 0.96]
  ],
  b09_step4_swot_unified_story: [
    [0.0, 925, 520, 1.12],
    [10.60, 1185, 505, 1.06],
    [18.95, 1225, 505, 1.06],
    [20.35, 1915, 485, 0.96],
    [21.75, 2248, 456, 2.25],
    [23.25, 2254, 456, 2.25],
    [24.45, 2345, 456, 2.25],
    [25.65, 2345, 456, 2.25],
    [27.65, 3575, 505, 1.06],
    [32.80, 3575, 505, 1.08]
  ],
  b11_step5_signal_firefly_morph_trend_comet: [
    [0.0, 945, 520, 1.06],
    [2.75, 955, 505, 1.12],
    [4.55, 980, 480, 1.85],
    [10.85, 980, 480, 1.85],
    [12.35, 2480, 495, 1.02],
    [19.80, 2480, 495, 1.05]
  ],
  b12_signal_fusion_global_boulder_scale_gag: [
    [0.0, 525, 490, 1.14],
    [6.05, 555, 505, 1.08],
    [8.15, 1335, 505, 1.12],
    [11.85, 1085, 505, 0.98],
    [14.50, 1085, 505, 0.98]
  ],
  b13_step6_matrix_top_quadrants: [
    [0.0, 960, 465, 0.98],
    [5.80, 1215, 286, 1.30],
    [9.85, 1215, 286, 1.30],
    [11.85, 705, 286, 1.30],
    [14.85, 960, 465, 1.00],
    [17.50, 960, 465, 1.00]
  ],
  b14_matrix_bottom_quarterly_orbit: [
    [0.0, 1135, 515, 1.14],
    [4.65, 785, 515, 1.14],
    [7.75, 960, 475, 1.06],
    [9.65, 960, 475, 0.96],
    [13.50, 960, 475, 0.96]
  ],
  b15_5_mythbuster_visual_gags: [
    [0.0, 935, 485, 0.98],
    [4.20, 965, 480, 0.96],
    [29.60, 985, 480, 0.96],
    [30.90, 995, 480, 0.97]
  ],
  b16_one_page_blueprint_handover_rule6: [
    [0.0, 865, 505, 0.96],
    [15.65, 895, 535, 1.06],
    [17.25, 915, 535, 1.06],
    [18.85, 2010, 580, 1.38],
    [24.20, 2010, 575, 1.42]
  ],
  b17_canyon_bridge_synthesis_walk: [
    [0.0, 745, 545, 1.12],
    [7.80, 960, 535, 0.98],
    [12.65, 1445, 485, 1.24],
    [15.20, 1465, 485, 1.26]
  ],
  b18_warm_sunset_character_outro: [
    [0.0, 920, 560, 1.15],
    [3.40, 960, 540, 1.02],
    [6.70, 960, 536, 0.96]
  ]
};
