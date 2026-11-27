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
      const cyc = (t * 0.88 + w.phase) % 1;
      const lift = -cyc * 42;
      const sway = Math.sin((t * 1.85) + w.phase * 5) * 3.2;
      const wOp = Math.sin(cyc * Math.PI);
      w.p.setAttribute('opacity', wOp.toFixed(3));
      w.p.setAttribute('transform', 'translate(' + (w.ox + sway).toFixed(3) + ',' + lift.toFixed(3) + ')');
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

// 5A. Contextual Practical Source Glow (Supports both Keyframe Array & Static World-Fixed (parent, x, y, r, colHex, op) calls!)
function drawPracticalSourceGlow(parent, arg1, arg2, arg3, arg4, arg5) {
  if (!Array.isArray(arg2)) {
    const cx = Number(arg1) || 960;
    const cy = Number(arg2) || 480;
    const rx = Number(arg3) || 280;
    const ry = rx * 0.68;
    const col = String(arg4 || '#5CE1E6');
    const op = arg5 !== undefined ? Number(arg5) : 0.22;
    const grad = col.indexOf('FFD') !== -1 ? 'url(#kkHaloGold)' : (col.indexOf('FF4') !== -1 ? 'url(#kkHaloCoral)' : 'url(#kkHaloCyan)');
    return EL(cx, cy, rx, ry, grad, parent, {
      opacity: String(op),
      'data-is-char': '1',
      'pointer-events': 'none'
    });
  }
  const stageStartT = arg1;
  const kfs = arg2;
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

// 5B. Physical Pendant Inspection Work-Lamp (Supports both Keyframe Array & World-Fixed (parent, x, y, scale, colHex) calls!)
function drawPhysicalInspectionLamp(envOrParent, arg1, arg2, arg3, arg4 = 58) {
  if (!Array.isArray(arg3)) {
    const parent = (envOrParent && envOrParent.bgMid) ? envOrParent.bgMid : envOrParent;
    const lx = Number(arg1) || 960;
    const ly = Number(arg2) || 0;
    const sc = Number(arg3) || 0.85;
    const col = String(arg4 || '#5CE1E6');
    const lampY = 58;
    const lampWrap = G({ transform: `translate(${lx}, ${ly}) scale(${sc})`, 'data-is-char': '1', 'pointer-events': 'none' }, parent);
    const coneD = 'M -54 ' + lampY + ' L 54 ' + lampY + ' L 285 785 L -285 785 Z';
    const isCoral = col.indexOf('FF4') !== -1 || col.indexOf('E05') !== -1;
    const isGold = col.indexOf('FFD') !== -1;
    const coneGrad = isCoral ? 'url(#kkLampFadeCoral)' : (isGold ? 'url(#kkLampFadeGold)' : 'url(#kkLampFadeMint)');
    const coneEl = PA(coneD, coneGrad, lampWrap, { opacity: '0.68' });
    R(-4, -380, 8, 380 + lampY - 20, '#1B294F', 3, lampWrap);
    PA('M -58 ' + lampY + ' C -50 ' + (lampY - 34) + ' 50 ' + (lampY - 34) + ' 58 ' + lampY + ' Z', '#24386B', lampWrap);
    R(-62, lampY - 4, 124, 8, '#334E8F', 4, lampWrap);
    const bulbEl = EL(0, lampY + 2, 38, 7, col, lampWrap, { opacity: '0.85' });
    return { lampWrap, coneEl, bulbEl, bulb: bulbEl };
  }
  const env = envOrParent;
  const stageStartT = arg1;
  const lampX = arg2;
  const kfs = arg3;
  const lampY = arg4;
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
  return { lampWrap, coneCoral, coneMint, coneGold, bulb, bulbEl: bulb, deskPool };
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

// Over-the-Shoulder (OTS) Gently Animated Studio-Style Rear-3/4 Character (Matches Turnaround Sheet: #FDFEFE Chibi Skin + #1F2855 Sculpted Hair + Proper Ear/Hair Z-Order + Dynamic 2-Way Rack-Focus!)
let __otsFilterSeq = 0;
function drawOTSForegroundActor(parent, x, y, sc = 1.0, role = 'boss', side = 'left') {
  const flip = side === 'right' ? -1 : 1;
  const defs = document.getElementById('masterDefs');
  const fid = 'kkFgOtsDynBlur_' + (++__otsFilterSeq);
  let blurNode = null;
  if (defs) {
    const flt = N('filter', {
      id: fid, x: '-25%', y: '-25%', width: '150%', height: '150%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    blurNode = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '1.55' }, flt);
  }
  const placeG = G({
    transform: 'translate(' + x + ',' + y + ') scale(' + (sc * flip).toFixed(3) + ',' + sc.toFixed(3) + ')',
    filter: defs ? 'url(#' + fid + ')' : 'url(#kkFgOtsSoftBlur)',
    'data-is-char': '1',
    'data-self-tf': '1',
    'pointer-events': 'none'
  }, parent);

  placeG.setRackBlur = function(px) {
    if (blurNode) blurNode.setAttribute('stdDeviation', Math.max(0.2, px).toFixed(2));
  };

  const sweaterCol = role === 'ops' ? '#1E6178' : (role === 'nadia' ? '#248E9C' : (role === 'raka' ? '#2796A3' : '#1F2855'));
  const shoulderShade = role === 'ops' ? '#164A5C' : (role === 'nadia' ? '#1B707C' : (role === 'raka' ? '#1C717B' : '#161E42'));
  const cuffCol = role === 'ops' ? '#132552' : (role === 'nadia' ? '#1F2855' : (role === 'raka' ? '#1F2855' : '#2796A3'));
  const rimCol = role === 'ops' ? KK.CORAL_CRISIS : KK.CYAN_SOFT;

  const bodyG = G({}, placeG);

  // 1. Articulated Screen-Facing Forearm & Rounded Mitten Chibi Hand (#FDFEFE) gesturing forward/upward toward the scene
  const armR = G({ transform: 'translate(74, -26) rotate(-112)' }, bodyG);
  CI(0, 0, 20, sweaterCol, armR);
  PA('M -18 0 L 18 0 L 17 58 L -17 58 Z', sweaterCol, armR);
  R(-22, 52, 44, 18, cuffCol, 8.5, armR);
  PA('M -11 68 C -13 88 -4 100 6 100 C 16 100 20 88 16 68 Z', '#FDFEFE', armR);
  CI(-11, 78, 5.5, '#FDFEFE', armR);

  // 2. Back-3/4 Studio Torso & Tailored Rear Collar (Exact mkCharBackView lineless proportions, zero stroke!)
  PA('M -108 185 C -102 42 -84 -52 -58 -76 C -24 -90 28 -90 64 -74 C 88 -52 104 42 110 185 Z', sweaterCol, bodyG);
  PA('M -108 185 C -102 42 -84 -52 -58 -76 L -16 -84 L -26 185 Z', shoulderShade, bodyG, { opacity: '0.52' });
  PA('M 22 -82 C 46 -80 68 -68 82 -44 L 68 -24 C 54 -46 34 -56 12 -60 Z', rimCol, bodyG, { opacity: '0.30' });
  PA('M -32 -82 C -14 -92 18 -92 36 -82 L 32 -68 C 14 -76 -12 -76 -28 -68 Z', cuffCol, bodyG);

  // 3. Articulated Rear-3/4 Studio Chibi Head (Proper Ear/Hair Z-Order: Far-right 3/4 cheek crescent + full back hair dome covering nape + outer-profile C-ear!)
  const headG = G({ transform: 'translate(2, -52)' }, bodyG);
  // Subtle far-right 3/4 cheek & temple crescent peeking on the screen-facing side (+X) only
  PA('M 36 -144 C 74 -140 88 -114 86 -82 C 84 -56 66 -46 42 -48 Z', '#FDFEFE', headG);
  // Outer-profile C-shaped ear nestled at the right boundary of the head (x = 74..92)
  EL(78, -96, 12.5, 15.5, '#FDFEFE', headG);
  PA('M 76 -103 C 82 -101 83 -91 76 -89', 'none', headG, {
    'data-keep-facial-detail': '1', stroke: '#B8CBE0', 'stroke-width': '2.4', 'stroke-linecap': 'round'
  });
  if (role === 'raka') {
    PA('M 72 -106 L 91 -110', 'none', headG, {
      'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '4.2', 'stroke-linecap': 'round'
    });
  }

  if (role === 'nadia') {
    // Nadia's iconic wide flat-bottomed A-line bob (#1F2855) covering the back of the head & neck
    PA('M -2 -218 C -18 -224 -62 -218 -84 -180 C -104 -146 -110 -94 -104 -46 C -102 -38 -94 -36 -82 -38 C -36 -43 32 -43 68 -39 C 76 -38 80 -42 81 -52 C 83 -96 78 -148 64 -180 C 44 -218 10 -224 -2 -218 Z', '#1F2855', headG);
  } else {
    // Raka / Male Studio Rounded Back-of-Head Navy Hair Dome (#1F2855) seamlessly covering the nape (zero white notch!)
    PA('M -10 -216 C -62 -222 -98 -184 -98 -124 C -98 -74 -68 -40 -6 -38 C 46 -38 76 -66 78 -120 C 80 -182 44 -226 -10 -216 Z', '#1F2855', headG);
    PA('M -68 -182 C -40 -212 20 -216 54 -186 C 20 -198 -34 -196 -68 -182 Z', '#2C3D7A', headG, { opacity: '0.52' });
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
    const armGest = Math.sin(t * 1.95 + ph - 0.18) * 4.2;

    bodyG.setAttribute('transform', 'translate(' + (sway * 2.4).toFixed(2) + ',' + (-breath * 2.8).toFixed(2) + ') rotate(' + (sway * 1.15).toFixed(2) + ')');
    headG.setAttribute('transform', 'translate(' + (2 + sway * 1.6).toFixed(2) + ',' + (-52 - breathLag * 1.8).toFixed(2) + ') rotate(' + (nod - breathLag * 0.9).toFixed(2) + ')');
    armR.setAttribute('transform', 'translate(74, -26) rotate(' + (-112 + armGest).toFixed(2) + ')');
    if (micTip) {
      micTip.setAttribute('opacity', (0.68 + 0.32 * (0.5 + 0.5 * Math.sin(t * 4.6))).toFixed(2));
    }
  });

  return placeG;
}

// ============================================================================
// CANON CHARACTER SHEET ±90° SIDE-PROFILE RIG (`mkSideActor` / `mkSideProfileStudioChar`)
// Sub-Pixel 1:1 Cubic-Bezier Vector Match to Official HPL Turnaround `media_1795415033889_74e6a96e.jpg`
// + `design-01.svg` (Nadia) & `design-02.svg` (Raka):
// - Spherical Back Hair Dome + Far-Side Front Bang Arch + Pointed Temple Sideburn + Pointed Nape Tuft
// - Rounded C-Shaped Porcelain Ear Nestled in Hair + Seamless Neck into Sloped Collar
// - Smooth Forehead + Cute Rounded Button Nose Tip + Subtle Lower-Cheek Contour
// - Bell-Shaped A-Line Side Sweater/Blazer + Contoured Side Sleeve + Thick Rolled Cuff (22px above hem)
// - Two-Part Mitten Palm + Forward-Pointing Thumb with Thumb Crease (`media_1795415033889_74e6a96e.jpg`)
// - Lineless Wide Side Trousers with Angled Bottom Cuff + Rounded-Toe Side Shoe
// ============================================================================
const CANON_SIDE_HAIR_BOY_D = "M -8.6 -166.5 C -10.9 -166.5 -13.2 -165.8 -15.5 -165.5 C -17.8 -165.1 -20.1 -164.8 -22.4 -164.3 C -24.6 -163.9 -26.8 -163.2 -29.0 -162.5 C -31.1 -161.8 -33.3 -161.1 -35.4 -160.4 C -37.6 -159.6 -39.7 -158.8 -41.8 -157.9 C -43.9 -156.9 -45.9 -155.7 -47.9 -154.7 C -49.9 -153.6 -52.0 -152.6 -53.9 -151.4 C -55.9 -150.1 -57.7 -148.6 -59.5 -147.1 C -61.2 -145.6 -62.7 -144.0 -64.4 -142.4 C -66.1 -140.9 -68.1 -139.6 -69.7 -137.9 C -71.4 -136.3 -72.8 -134.3 -74.2 -132.4 C -75.5 -130.5 -76.6 -128.5 -77.8 -126.6 C -79.1 -124.6 -80.4 -122.7 -81.5 -120.7 C -82.6 -118.7 -83.6 -116.7 -84.5 -114.5 C -85.3 -112.4 -86.0 -110.2 -86.6 -108.1 C -87.3 -105.9 -87.8 -103.6 -88.2 -101.4 C -88.7 -99.1 -89.0 -96.8 -89.4 -94.5 C -89.8 -92.2 -90.2 -90.0 -90.4 -87.6 C -90.6 -85.3 -90.4 -82.8 -90.4 -80.4 C -90.4 -78.0 -90.6 -75.5 -90.4 -73.1 C -90.2 -70.8 -89.7 -68.5 -89.2 -66.3 C -88.6 -64.1 -87.8 -62.0 -87.2 -59.8 C -86.6 -57.6 -86.4 -55.2 -85.7 -53.0 C -84.9 -50.9 -83.8 -48.9 -82.8 -46.8 C -81.9 -44.8 -80.8 -42.7 -79.8 -40.7 C -78.8 -38.6 -78.0 -36.5 -76.9 -34.5 C -75.8 -32.5 -74.5 -30.6 -73.0 -28.7 C -71.6 -26.9 -69.8 -25.1 -68.1 -23.5 C -66.3 -21.9 -64.4 -20.5 -62.6 -19.1 C -60.7 -17.7 -58.9 -16.2 -56.9 -15.0 C -55.0 -13.8 -52.9 -12.8 -50.9 -11.7 C -48.9 -10.6 -47.0 -9.4 -44.9 -8.5 C -42.8 -7.5 -40.6 -7.0 -38.6 -5.9 C -36.6 -4.8 -34.9 -2.8 -32.8 -2.0 C -30.7 -1.2 -28.0 -0.6 -26.0 -0.9 C -23.9 -1.3 -22.1 -4.5 -20.6 -4.1 C -19.0 -3.8 -17.7 0.0 -16.8 1.0 C -15.8 1.9 -15.5 2.2 -14.9 1.5 C -14.3 0.9 -14.1 -1.5 -13.0 -3.1 C -11.9 -4.7 -9.6 -6.1 -8.3 -7.8 C -6.9 -9.6 -5.9 -11.8 -4.9 -13.8 C -3.9 -15.9 -3.1 -18.0 -2.4 -20.2 C -1.6 -22.3 -0.6 -24.5 -0.2 -26.7 C 0.2 -28.9 0.9 -31.7 -0.1 -33.4 C -1.1 -35.0 -4.3 -35.1 -6.2 -36.3 C -8.1 -37.6 -10.0 -39.2 -11.4 -40.9 C -12.8 -42.7 -13.9 -44.8 -14.6 -47.0 C -15.3 -49.1 -15.8 -51.6 -15.7 -53.8 C -15.6 -56.1 -15.1 -58.6 -14.1 -60.5 C -13.0 -62.4 -11.2 -64.2 -9.3 -65.2 C -7.4 -66.3 -4.9 -66.8 -2.8 -66.5 C -0.7 -66.2 1.7 -65.0 3.3 -63.6 C 5.0 -62.1 6.0 -59.7 7.0 -57.7 C 8.0 -55.7 8.0 -52.4 9.5 -51.8 C 10.9 -51.2 13.8 -53.2 15.9 -54.0 C 18.1 -54.8 20.2 -55.6 22.2 -56.7 C 24.2 -57.7 26.1 -59.1 28.1 -60.3 C 30.0 -61.6 32.0 -62.7 33.9 -64.0 C 35.8 -65.4 37.6 -66.9 39.4 -68.5 C 41.2 -70.0 42.8 -71.9 44.5 -73.6 C 46.2 -75.3 48.2 -76.9 49.7 -78.7 C 51.1 -80.5 52.1 -82.6 53.3 -84.6 C 54.5 -86.5 55.8 -88.5 56.8 -90.5 C 57.8 -92.6 58.5 -94.8 59.2 -96.9 C 59.9 -99.1 60.4 -101.8 61.1 -103.5 C 61.8 -105.1 62.6 -107.4 63.3 -106.8 C 64.1 -106.3 64.8 -102.5 65.5 -100.4 C 66.2 -98.2 67.1 -96.1 67.7 -93.9 C 68.2 -91.7 68.4 -89.3 68.7 -87.0 C 69.1 -84.7 69.7 -82.5 69.8 -80.2 C 69.8 -77.8 68.9 -75.3 69.0 -73.2 C 69.2 -71.0 69.6 -67.3 70.6 -67.3 C 71.6 -67.2 73.8 -70.8 75.0 -72.7 C 76.2 -74.7 77.0 -76.8 78.0 -78.9 C 78.9 -81.0 79.8 -83.0 80.6 -85.2 C 81.4 -87.3 82.2 -89.4 82.8 -91.6 C 83.3 -93.9 83.7 -96.2 83.9 -98.5 C 84.1 -100.9 84.1 -103.4 83.9 -105.8 C 83.7 -108.1 83.2 -110.4 82.8 -112.6 C 82.4 -114.9 82.2 -117.3 81.6 -119.5 C 81.1 -121.7 80.3 -123.9 79.5 -126.0 C 78.7 -128.1 77.7 -130.2 76.6 -132.2 C 75.5 -134.2 74.2 -136.2 72.9 -138.0 C 71.6 -139.8 70.3 -141.5 68.7 -143.1 C 67.1 -144.6 65.2 -146.1 63.4 -147.5 C 61.6 -149.0 59.9 -150.8 57.9 -151.9 C 55.9 -153.1 53.7 -153.8 51.6 -154.6 C 49.5 -155.4 47.3 -156.3 45.1 -156.8 C 42.9 -157.3 40.6 -157.7 38.3 -157.9 C 35.9 -158.0 33.4 -157.5 31.1 -157.6 C 28.8 -157.6 26.7 -157.6 24.6 -158.2 C 22.5 -158.8 20.5 -160.3 18.4 -161.1 C 16.3 -162.0 14.2 -162.7 12.0 -163.3 C 9.7 -163.9 7.5 -164.3 5.2 -164.6 C 2.9 -165.0 0.5 -165.1 -1.8 -165.5 C -4.1 -165.8 -6.4 -166.5 -8.6 -166.5 Z";
const CANON_SIDE_FACE_D     = "M 56.2 -104.1 C 57.4 -104.5 57.8 -103.4 57.9 -102.0 C 58.0 -100.6 57.3 -97.6 56.7 -95.6 C 56.1 -93.5 54.1 -90.8 54.1 -89.7 C 54.1 -88.6 55.8 -88.1 56.6 -88.9 C 57.4 -89.8 58.2 -93.0 59.0 -95.0 C 59.7 -97.0 60.4 -99.1 61.1 -101.1 C 61.8 -103.0 62.3 -106.7 63.0 -106.6 C 63.8 -106.6 64.9 -102.7 65.5 -100.6 C 66.0 -98.5 66.2 -96.3 66.6 -94.2 C 67.0 -92.0 67.6 -89.9 68.0 -87.8 C 68.3 -85.6 68.6 -83.5 68.7 -81.2 C 68.9 -79.0 68.7 -76.7 68.7 -74.4 C 68.7 -72.1 68.7 -69.7 68.7 -67.6 C 68.7 -65.4 68.6 -63.5 68.7 -61.4 C 68.8 -59.3 68.9 -56.9 69.5 -54.8 C 70.0 -52.8 71.0 -50.7 72.2 -49.0 C 73.4 -47.2 76.2 -46.1 76.6 -44.5 C 77.1 -42.8 75.6 -40.6 74.7 -38.8 C 73.8 -37.1 71.8 -35.8 71.0 -33.9 C 70.2 -32.1 70.4 -29.6 69.8 -27.5 C 69.3 -25.4 68.5 -23.4 67.7 -21.4 C 66.8 -19.4 65.8 -17.5 64.6 -15.7 C 63.4 -13.9 62.0 -12.1 60.5 -10.5 C 58.9 -8.9 57.1 -7.5 55.3 -6.3 C 53.5 -5.1 51.6 -4.0 49.7 -3.1 C 47.7 -2.2 45.6 -1.5 43.6 -0.9 C 41.5 -0.3 39.5 0.4 37.3 0.7 C 35.1 1.1 32.8 1.0 30.6 1.2 C 28.5 1.5 26.4 2.1 24.2 2.3 C 22.0 2.5 19.1 1.7 17.4 2.3 C 15.6 3.0 14.4 4.8 13.5 6.4 C 12.6 8.0 13.3 11.4 12.0 12.0 C 10.7 12.6 8.0 10.5 5.9 9.9 C 3.8 9.3 1.7 8.9 -0.4 8.4 C -2.5 7.8 -4.6 7.3 -6.7 6.6 C -8.7 6.0 -11.5 5.8 -12.8 4.5 C -14.1 3.2 -15.1 0.7 -14.6 -0.9 C -14.1 -2.6 -11.2 -3.6 -9.8 -5.2 C -8.3 -6.9 -7.1 -8.8 -6.0 -10.6 C -4.8 -12.5 -3.8 -14.5 -2.9 -16.4 C -2.1 -18.4 -1.2 -20.4 -0.6 -22.5 C 0.0 -24.5 0.6 -27.0 0.5 -28.9 C 0.5 -30.9 0.5 -32.7 -0.7 -34.0 C -1.8 -35.3 -4.8 -35.4 -6.5 -36.7 C -8.3 -37.9 -10.0 -39.8 -11.4 -41.5 C -12.7 -43.3 -13.9 -45.2 -14.6 -47.2 C -15.3 -49.2 -15.6 -51.5 -15.5 -53.6 C -15.3 -55.7 -14.7 -58.0 -13.7 -59.8 C -12.7 -61.7 -11.2 -63.8 -9.4 -64.8 C -7.6 -65.8 -5.0 -66.2 -2.9 -65.9 C -0.9 -65.6 1.3 -64.4 2.8 -63.0 C 4.4 -61.6 5.2 -59.3 6.3 -57.5 C 7.3 -55.6 7.5 -52.6 9.0 -51.8 C 10.5 -51.1 13.3 -52.4 15.4 -53.1 C 17.4 -53.8 19.2 -55.1 21.2 -56.1 C 23.1 -57.1 25.1 -58.1 26.9 -59.2 C 28.8 -60.3 32.2 -62.1 32.5 -62.6 C 32.8 -63.2 30.5 -63.1 28.9 -62.7 C 27.3 -62.2 25.0 -60.7 23.1 -59.7 C 21.2 -58.8 19.2 -58.0 17.2 -57.1 C 15.3 -56.2 12.8 -54.2 11.3 -54.5 C 9.9 -54.7 8.7 -57.0 8.4 -58.6 C 8.1 -60.2 8.5 -62.4 9.6 -64.1 C 10.6 -65.8 13.0 -67.1 14.7 -68.6 C 16.4 -70.1 18.2 -71.5 19.9 -73.0 C 21.6 -74.5 23.4 -76.0 25.1 -77.4 C 26.8 -78.9 28.5 -80.4 30.3 -81.9 C 32.0 -83.4 33.7 -84.8 35.5 -86.3 C 37.2 -87.8 38.9 -89.3 40.6 -90.8 C 42.4 -92.2 44.1 -93.7 45.8 -95.2 C 47.6 -96.7 49.3 -98.2 51.0 -99.6 C 52.7 -101.1 55.1 -103.7 56.2 -104.1 Z";
const CANON_SIDE_BROW_REL_D = "M 1.1 -1.7 C 0.6 -1.5 0.4 -0.8 -0.1 -0.6 C -0.6 -0.4 -1.3 -0.8 -1.8 -0.6 C -2.3 -0.4 -2.6 0.1 -3.1 0.3 C -3.5 0.5 -4.1 0.5 -4.6 0.7 C -5.0 1.0 -5.7 1.5 -5.7 1.9 C -5.8 2.3 -5.2 2.9 -4.9 3.1 C -4.6 3.3 -4.1 3.2 -3.7 3.1 C -3.3 3.0 -2.7 2.9 -2.2 2.6 C -1.8 2.4 -1.5 1.7 -1.0 1.6 C -0.5 1.4 0.1 1.6 0.7 1.6 C 1.2 1.6 1.8 1.6 2.3 1.6 C 2.9 1.6 3.6 1.7 4.0 1.5 C 4.4 1.4 4.9 0.9 4.9 0.5 C 4.9 0.1 4.5 -0.5 4.1 -0.9 C 3.8 -1.2 3.3 -1.6 2.8 -1.7 C 2.3 -1.8 1.6 -1.9 1.1 -1.7 Z";
const CANON_SIDE_EYE_D      = "M 54.1 -66.9 C 53.5 -66.7 53.0 -65.8 52.4 -65.3 C 51.9 -64.7 51.1 -64.2 50.8 -63.6 C 50.4 -63.0 50.6 -62.1 50.3 -61.4 C 50.1 -60.7 49.4 -60.2 49.3 -59.5 C 49.1 -58.8 49.1 -57.8 49.3 -57.1 C 49.4 -56.4 50.1 -55.9 50.3 -55.2 C 50.6 -54.5 50.5 -53.7 50.8 -53.0 C 51.0 -52.3 51.2 -51.6 51.7 -51.0 C 52.1 -50.4 52.8 -49.9 53.5 -49.6 C 54.2 -49.4 55.1 -49.5 55.8 -49.6 C 56.6 -49.7 57.4 -49.8 58.0 -50.2 C 58.5 -50.7 58.7 -51.5 59.0 -52.2 C 59.4 -52.8 59.9 -53.4 60.1 -54.1 C 60.3 -54.8 60.1 -55.7 60.1 -56.5 C 60.1 -57.3 60.1 -58.0 60.1 -58.8 C 60.1 -59.6 60.3 -60.5 60.1 -61.2 C 59.9 -61.9 59.4 -62.5 59.0 -63.1 C 58.7 -63.8 58.5 -64.5 58.1 -65.1 C 57.7 -65.7 57.1 -66.5 56.4 -66.8 C 55.8 -67.1 54.8 -67.2 54.1 -66.9 Z";
const CANON_SIDE_TORSO_D    = "M -20.5 -122.3 C -23.0 -120.9 -24.2 -117.1 -25.7 -114.2 C -27.2 -111.4 -28.6 -108.4 -29.6 -105.4 C -30.7 -102.4 -31.3 -99.2 -31.9 -96.1 C -32.6 -93.0 -33.3 -89.8 -33.6 -86.6 C -34.0 -83.5 -33.8 -80.1 -34.1 -76.9 C -34.4 -73.7 -34.9 -70.6 -35.2 -67.4 C -35.4 -64.1 -35.5 -60.9 -35.6 -57.6 C -35.8 -54.4 -36.0 -51.2 -36.3 -48.0 C -36.5 -44.8 -37.0 -41.6 -37.3 -38.4 C -37.7 -35.2 -38.0 -32.0 -38.4 -28.8 C -38.9 -25.6 -39.6 -22.5 -40.2 -19.4 C -40.8 -16.3 -41.9 -13.1 -42.2 -10.0 C -42.4 -6.9 -43.4 -2.9 -41.9 -0.9 C -40.3 1.1 -35.9 1.4 -32.8 2.0 C -29.7 2.7 -26.3 3.0 -23.2 3.1 C -20.2 3.2 -17.1 2.5 -14.5 2.7 C -11.9 2.9 -10.4 3.9 -7.6 4.2 C -4.9 4.4 -1.1 4.2 2.2 4.2 C 5.4 4.2 8.7 4.2 12.0 4.2 C 15.3 4.2 18.5 4.2 21.8 4.2 C 25.1 4.2 28.3 4.2 31.6 4.2 C 34.9 4.2 38.4 4.9 41.4 4.1 C 44.4 3.4 48.4 2.2 49.8 -0.1 C 51.1 -2.4 49.7 -6.4 49.4 -9.6 C 49.1 -12.7 48.6 -16.0 48.2 -19.1 C 47.8 -22.3 47.5 -25.5 47.1 -28.7 C 46.7 -31.9 46.4 -35.1 45.9 -38.3 C 45.4 -41.4 44.5 -44.5 44.0 -47.7 C 43.4 -50.8 43.3 -54.1 42.7 -57.2 C 42.2 -60.4 41.2 -63.4 40.6 -66.6 C 40.1 -69.7 40.1 -73.0 39.4 -76.1 C 38.7 -79.2 37.5 -82.2 36.4 -85.3 C 35.4 -88.3 34.4 -91.4 33.1 -94.3 C 31.8 -97.2 30.1 -99.9 28.4 -102.7 C 26.8 -105.4 25.2 -108.3 23.2 -110.8 C 21.2 -113.2 18.7 -116.0 16.2 -117.4 C 13.6 -118.8 10.6 -118.5 7.7 -119.2 C 4.8 -119.9 2.0 -121.0 -1.1 -121.6 C -4.1 -122.1 -7.4 -122.3 -10.7 -122.5 C -13.9 -122.6 -18.0 -123.7 -20.5 -122.3 Z";
const CANON_SIDE_HAND_D     = "M -0.2 4.4 C -1.4 4.6 -2.3 5.3 -3.5 5.5 C -4.7 5.6 -6.2 5.1 -7.2 5.5 C -8.1 5.9 -8.9 6.9 -9.4 7.8 C -10.0 8.8 -10.3 9.9 -10.5 11.1 C -10.7 12.2 -10.5 13.5 -10.5 14.7 C -10.5 16.0 -10.4 17.2 -10.5 18.4 C -10.7 19.5 -11.5 20.5 -11.6 21.7 C -11.7 22.8 -11.1 23.9 -11.0 25.1 C -10.8 26.2 -10.6 27.4 -10.5 28.6 C -10.5 29.8 -10.7 31.1 -10.5 32.2 C -10.4 33.4 -9.8 34.4 -9.5 35.5 C -9.1 36.6 -8.8 37.7 -8.4 38.8 C -8.0 39.9 -7.8 41.0 -7.3 42.0 C -6.8 43.0 -6.0 44.0 -5.2 44.9 C -4.4 45.8 -3.6 46.8 -2.6 47.4 C -1.7 48.1 -0.5 48.4 0.6 48.7 C 1.6 49.1 2.8 49.6 3.9 49.6 C 5.0 49.6 6.1 49.2 7.1 48.8 C 8.1 48.3 9.2 47.8 10.1 47.1 C 10.9 46.3 11.7 45.3 12.2 44.3 C 12.7 43.3 12.9 42.1 13.3 41.0 C 13.6 39.9 14.2 38.9 14.4 37.8 C 14.5 36.6 14.2 35.3 14.4 34.1 C 14.6 32.9 15.3 32.0 15.4 30.8 C 15.6 29.7 15.4 28.4 15.4 27.2 C 15.4 26.0 15.1 24.3 15.5 23.5 C 15.8 22.8 16.5 22.7 17.3 22.8 C 18.2 22.8 19.5 23.5 20.6 23.9 C 21.7 24.2 22.9 25.1 23.9 24.9 C 24.8 24.7 26.0 23.6 26.2 22.7 C 26.5 21.8 25.7 20.4 25.2 19.4 C 24.6 18.4 23.6 17.6 22.9 16.7 C 22.2 15.8 21.5 15.0 20.9 14.1 C 20.2 13.3 19.6 12.4 18.8 11.5 C 18.0 10.7 17.1 9.8 16.2 8.9 C 15.4 8.1 14.6 6.9 13.6 6.4 C 12.7 5.8 11.4 5.8 10.3 5.4 C 9.2 5.1 8.2 4.6 7.1 4.4 C 5.9 4.2 4.6 4.4 3.4 4.4 C 2.2 4.4 0.9 4.2 -0.2 4.4 Z";
const CANON_SIDE_SHOE_D     = "M 27.1 -6.6 C 25.1 -6.5 23.2 -4.8 21.2 -4.1 C 19.3 -3.4 17.2 -3.0 15.1 -2.4 C 13.1 -1.7 11.2 -0.8 9.1 -0.2 C 7.1 0.3 5.0 0.6 2.8 0.8 C 0.7 1.1 -1.5 1.2 -3.7 1.3 C -5.8 1.5 -7.9 1.9 -10.1 2.0 C -12.3 2.1 -14.6 2.0 -16.8 2.0 C -19.0 2.0 -21.8 1.3 -23.4 2.0 C -25.0 2.6 -26.2 4.2 -26.5 6.0 C -26.9 7.7 -26.1 10.3 -25.5 12.3 C -24.9 14.3 -24.4 16.8 -22.9 17.9 C -21.5 19.1 -18.8 18.9 -16.7 19.3 C -14.6 19.7 -12.5 20.0 -10.4 20.4 C -8.3 20.7 -6.2 21.2 -4.1 21.4 C -1.9 21.6 0.4 21.3 2.6 21.5 C 4.7 21.7 6.7 22.4 8.9 22.5 C 11.0 22.7 13.3 22.5 15.5 22.5 C 17.7 22.5 20.0 22.5 22.2 22.5 C 24.4 22.5 26.6 22.5 28.8 22.5 C 31.0 22.5 33.3 22.7 35.5 22.5 C 37.6 22.4 39.8 22.1 41.8 21.5 C 43.8 20.8 45.9 19.9 47.4 18.5 C 48.8 17.1 50.1 14.8 50.3 12.9 C 50.4 11.0 49.3 8.7 48.2 6.9 C 47.2 5.1 45.7 3.4 44.1 2.0 C 42.5 0.6 40.6 -0.4 38.8 -1.5 C 36.9 -2.6 35.0 -3.7 33.1 -4.5 C 31.1 -5.4 29.1 -6.7 27.1 -6.6 Z";

let __sideActorSeq = 0;

function mkSideActor(parent, x, y, sc = 0.82, role = 'raka', facing = 1, opts = {}) {
  const dir = facing < 0 ? -1 : 1;
  const isNadia = role === 'nadia' || role === 'sales' || role === 'customer_f';
  const isTech = role === 'teknisi';
  const rawCanon = !!opts.rawCanon;
  const wearingGlasses = opts.glasses !== undefined ? !!opts.glasses : (!rawCanon && (role === 'raka' || role === 'nadia'));

  const SIDE_WD = {
    raka:         { style: 'blazer',   main: '#22366E', shade: '#192854', farArm: '#162349', cuff: '#1B2B59', cuffStroke: '#101B3B', inner: '#EFF8FB', lapel: '#2D468A', pantsNear: '#233872', pantsFar: '#14224A', shoeNear: '#0E1736', shoeFar: '#090F24', gl: '#2796A3' },
    urban:        { style: 'cardigan', main: '#1E7387', shade: '#165666', farArm: '#144E5D', cuff: '#175B6B', cuffStroke: '#0F3C47', inner: '#F4FAFC', lapel: null,      pantsNear: '#253C78', pantsFar: '#15234B', shoeNear: '#0F1838', shoeFar: '#090F24', gl: '#2796A3' },
    nadia:        { style: 'cardigan', main: '#228B99', shade: '#196E79', farArm: '#155E68', cuff: '#1B7783', cuffStroke: '#114E57', inner: '#F9FCFE', lapel: null,      pantsNear: '#243A74', pantsFar: '#152248', shoeNear: '#0E1736', shoeFar: '#090F24', gl: '#364B88' },
    sales:        { style: 'cardigan', main: '#D95D4E', shade: '#B54639', farArm: '#9C3B30', cuff: '#B54639', cuffStroke: '#7D2D24', inner: '#FFF7EB', lapel: null,      pantsNear: '#28427A', pantsFar: '#1B2E55', shoeNear: '#142246', shoeFar: '#0D1630', gl: '#364B88' },
    teknisi:      { style: 'polo',     main: '#1E5F78', shade: '#16495D', farArm: '#123B4C', cuff: '#174D62', cuffStroke: '#0E3342', inner: '#FFFFFF', collar: '#FFD166', pantsNear: '#243B6E', pantsFar: '#152347', shoeNear: '#0E1734', shoeFar: '#090F22', gl: '#2796A3' },
    boss_m:       { style: 'suit',     main: '#283B72', shade: '#1D2C57', farArm: '#172347', cuff: '#1F2E5C', cuffStroke: '#121C3B', inner: '#FFFFFF', tie: '#2796A3',   lapel: '#354D91', pantsNear: '#233870', pantsFar: '#142148', shoeNear: '#0D1532', shoeFar: '#080D20', gl: '#2796A3' },
    atasan:       { style: 'suit',     main: '#283B72', shade: '#1D2C57', farArm: '#172347', cuff: '#1F2E5C', cuffStroke: '#121C3B', inner: '#FFFFFF', tie: '#2796A3',   lapel: '#354D91', pantsNear: '#233870', pantsFar: '#142148', shoeNear: '#0D1532', shoeFar: '#080D20', gl: '#2796A3' },
    staff_manual: { style: 'casual',   main: '#5D708A', shade: '#49596E', farArm: '#3E4C5E', cuff: '#4D5F77', cuffStroke: '#334052', inner: '#E8EEF5', collar: '#E8EEF5', pantsNear: '#263968', pantsFar: '#172344', shoeNear: '#0F1732', shoeFar: '#090E20', gl: '#364B88' },
    raw_hpl:      { style: 'raw',      main: '#222C51', shade: '#182042', farArm: '#182042', cuff: '#222C51', cuffStroke: '#151C3A', inner: '#FDFEFE', collar: null,      pantsNear: '#FDFEFE', pantsFar: '#EDF2F7', shoeNear: '#222C51', shoeFar: '#182042', gl: '#2796A3' }
  };
  const wdKey = rawCanon ? 'raw_hpl' : (opts.casualTheme && SIDE_WD[opts.casualTheme] ? opts.casualTheme : role);
  const wd = SIDE_WD[wdKey] || SIDE_WD.raka;
  const hairCol = rawCanon ? '#222C51' : '#1F2855';
  const outlineCol = rawCanon ? '#222C51' : '#1F2855';

  const floorShadow = rawCanon ? null : EL(x, y + 1, Math.round(58 * sc), Math.round(10 * sc), 'rgba(5, 10, 24, 0.44)', parent, { 'data-is-char': '1' });
  const place = G({
    transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')',
    'data-is-char': '1'
  }, parent);
  const flipG = G({ transform: dir < 0 ? 'scale(-1, 1)' : 'scale(1, 1)' }, place);
  const rootEl = G({}, flipG);
  const root = J(rootEl, 0, 0);

  // 1. Lineless Wide Side Trousers with Angled Bottom Cuff + Rounded-Toe Side Shoe (`media_1795415033889_74e6a96e.jpg` 1:1!)
  function buildCanonSideLeg(hipX, pCol, sCol, isNear) {
    const tEl = G({}, rootEl);
    const thigh = J(tEl, hipX, -192);
    PA('M -30.5 -4 L 35.5 -4 L 31.8 88 L -27.2 88 Z', pCol, tEl);
    if (!rawCanon && isNear) {
      PA('M -30.5 -4 L -12 -4 L -13 88 L -27.2 88 Z', wd.pantsFar, tEl, { opacity: '0.45' });
    }

    const sEl = G({}, tEl);
    const shin = J(sEl, 0, 86);
    CI(2.0, 0, 28.5, pCol, sEl);

    // Exact Traced Rounded-Toe Side Shoe (`CANON_SIDE_SHOE_D`, drawn UNDER trouser cuff just like `media_1795415033889_74e6a96e.jpg`!)
    const fEl = G({}, sEl);
    const foot = J(fEl, 0, 84);
    PA(CANON_SIDE_SHOE_D, sCol, fEl);
    if (!rawCanon) {
      PA('M -22.5 18.8 C -6 21.8 26 22.4 44.5 20.5', 'none', fEl, {
        'data-keep-facial-detail': '1',
        stroke: isNear ? 'rgba(130, 198, 230, 0.36)' : 'rgba(100, 160, 200, 0.22)',
        'stroke-width': '2.2',
        'stroke-linecap': 'round'
      });
    }

    // Lower trouser leg with exact angled bottom cuff (`-20.6` at back heel to `-30.3` at front shin, ZERO vertical outline stroke!)
    PA(
      'M -27.2 -2 L 31.8 -2 L 29.8 66.5 C 28.9 70.9 27.5 75.7 24.3 78.4 ' +
      'C 21.2 81.1 15.4 81.6 10.8 82.7 C 6.2 83.8 1.5 84.3 -3.2 84.9 ' +
      'C -8.0 85.4 -13.1 86.4 -17.5 86.0 C -22.0 85.6 -27.6 85.5 -29.9 82.5 ' +
      'C -31.2 80.2 -31.0 74.0 -30.9 68.3 Z',
      pCol,
      sEl
    );
    if (!rawCanon && isNear) {
      PA('M -27.2 -2 L -12 -2 L -13 85.8 L -29.9 82.5 L -30.9 68.3 Z', wd.pantsFar, sEl, { opacity: '0.45' });
    }
    if (rawCanon && !isNear) {
      tEl.setAttribute('display', 'none');
    }
    return { thigh, shin, foot };
  }

  const farLeg  = buildCanonSideLeg(rawCanon ? 0 : 3,  wd.pantsFar,  wd.shoeFar,  false);
  const nearLeg = buildCanonSideLeg(rawCanon ? 0 : -2, wd.pantsNear, wd.shoeNear, true);

  // 2. Side Torso Container (Pelvis pivot at 0, -192)
  const tEl = G({}, rootEl);
  const torso = J(tEl, 0, -192);

  // Canon Side Arm + Sleeve + Rolled Cuff (`22px` above sweater hem) + Two-Part Mitten Palm & Forward Thumb (`media_1795415033889_74e6a96e.jpg` 1:1!)
  function buildCanonSideArm(shX, shY, slvCol, cuffCol, isNear) {
    const aEl = G({}, tEl);
    const arm = J(aEl, shX, shY);

    const fEl = G({}, aEl);
    const fore = J(fEl, 0, 50);

    // Hand Group drawn BEFORE Rolled Cuff so wrist tucks cleanly into the cuff (`media_1795415033889_74e6a96e.jpg`!)
    const hEl = G({}, fEl);
    const hand = J(hEl, 0, 40);
    const handStroke = rawCanon ? outlineCol : '#8EA4BE';
    const handSw = rawCanon ? '2.1' : '1.3';
    PA(CANON_SIDE_HAND_D, '#FDFEFE', hEl, { stroke: handStroke, 'stroke-width': handSw, 'stroke-linejoin': 'round' });
    PA('M 15.5 23.8 L 13.2 16.5', 'none', hEl, { stroke: handStroke, 'stroke-width': rawCanon ? '2.0' : '1.2', 'stroke-linecap': 'round' });
    if (!rawCanon) {
      PA('M -10.2 8.0 L -3.5 8.0 L -3.5 45.0 C -8.0 43.5 -10.2 38.0 -10.2 30.0 Z', '#DCE7F3', hEl, { opacity: '0.75' });
    }

    // Upper Arm Sleeve (`y = 0..52`) + Forearm Sleeve (`y = 0..26`)
    CI(1.0, 0, 16.5, slvCol, aEl);
    PA('M -15.5 0 L 17.5 0 L 17.5 52 L -15.5 52 Z', slvCol, aEl);
    if (rawCanon && isNear) {
      LN('M -15.5 -2 L -15.5 52 M 17.5 -2 L 17.5 52', wd.cuffStroke, 2.0, aEl);
    } else if (!rawCanon && isNear) {
      PA('M -15.5 0 L -4.5 0 L -4.5 52 L -15.5 52 Z', wd.shade, aEl, { opacity: '0.45' });
      PA('M 11.5 2 L 16.5 2 L 16.5 50 L 11.5 50 Z', 'rgba(255,255,255,0.12)', aEl);
    }
    CI(1.0, 0, 16.5, slvCol, fEl);
    PA('M -15.5 0 L 17.5 0 L 17.5 26 L -15.5 26 Z', slvCol, fEl);
    if (rawCanon && isNear) {
      LN('M -15.5 0 L -15.5 24 M 17.5 0 L 17.5 24', wd.cuffStroke, 2.0, fEl);
    } else if (!rawCanon && isNear) {
      PA('M -15.5 0 L -4.5 0 L -4.5 26 L -15.5 26 Z', wd.shade, fEl, { opacity: '0.45' });
    }

    // Thick Rounded Rolled Cuff at Wrist (`R(-22, 22, 45, 22, rx=7.5)`) — sits 22px ABOVE Sweater Hem just like `media_1795415033889_74e6a96e.jpg`!
    R(-22, 22, 45, 22, cuffCol, 7.5, fEl, { stroke: wd.cuffStroke, 'stroke-width': rawCanon ? '2.1' : '1.3' });
    if (!rawCanon) {
      R(-20, 23, 41, 4, 'rgba(255,255,255,0.16)', 2, fEl);
      R(-20, 38, 41, 5, 'rgba(8,14,34,0.28)', 2.5, fEl);
    }

    if (rawCanon && !isNear) {
      aEl.setAttribute('display', 'none');
    } else if (!isNear) {
      aEl.setAttribute('opacity', '0.94');
    }
    return { arm, fore, hand, aEl };
  }

  const rArmPack = buildCanonSideArm(rawCanon ? 8 : 16, -114, wd.farArm, wd.cuff, false);

  // 3. Canon Side-Profile Chibi Head (Inserted BEFORE `torsoBodyG` so neck tucks seamlessly behind the sloped top collar of `CANON_SIDE_TORSO_D`!)
  const hEl = G({ 'data-char-head-box': '1' }, tEl);
  const head = J(hEl, 0, -130);
  const headTurnG = G({ 'data-keep-facial-detail': '1' }, hEl);

  // Back hair underlayer for Nadia (sleek A-line bob behind neck/cranium)
  if (isNadia) {
    PA('M -92 2 C -104 -56 -88 -172 -14 -188 C 40 -190 78 -148 82 -82 L 22 2 Z', '#161E42', headTurnG);
  }

  // Exact Traced Side Face, Forehead, Cute Rounded Button Nose Tip, Rounded Cheek, C-Ear & Neck (`CANON_SIDE_FACE_D` from `media_1795415033889_74e6a96e.jpg` 1:1!)
  PA(CANON_SIDE_FACE_D, '#FDFEFE', headTurnG);
  if (!rawCanon) {
    PA('M -14 0 Q 2 -1 16 0 L 15 6 Q 0 9 -14 5 Z', '#C5D5E6', headTurnG, { opacity: '0.82' });
    PA('M -2 -56 C -9 -58 -13 -51 -12 -44 C -11 -39 -6 -37 -2 -39 Z', '#CFDCEB', headTurnG, { opacity: '0.72' });
  }

  // Exact Traced Vertical Dark Navy Oval Eye + Curved Eyebrow (`CANON_SIDE_EYE_D` & `CANON_SIDE_BROW_REL_D` from `media_1795415033889_74e6a96e.jpg` 1:1!)
  const eyeX = 54.8, eyeY = -58.0;
  PA(CANON_SIDE_EYE_D, hairCol, headTurnG);
  if (!rawCanon) {
    CI(eyeX + 1.6, eyeY - 3.4, 2.0, '#FFFFFF', headTurnG);
  }
  const browG = G({ transform: 'translate(53.0, -75.0)' }, headTurnG);
  PA(CANON_SIDE_BROW_REL_D, hairCol, browG);

  // 2-Stage Blinking Eyelids
  const lidHalfG = G({ opacity: '0', 'data-keep-facial-detail': '1' }, headTurnG);
  PA(`M ${eyeX - 7} ${eyeY - 2} Q ${eyeX} ${eyeY - 11} ${eyeX + 7} ${eyeY - 2} Z`, '#FDFEFE', lidHalfG);
  PA(`M ${eyeX - 6.5} ${eyeY - 1.5} Q ${eyeX} ${eyeY + 1} ${eyeX + 6.5} ${eyeY - 1.5}`, 'none', lidHalfG, { stroke: hairCol, 'stroke-width': '2.6', 'stroke-linecap': 'round' });

  const lidG = G({ opacity: '0', 'data-keep-facial-detail': '1' }, headTurnG);
  EL(eyeX, eyeY, 7.2, 11.2, '#FDFEFE', lidG);
  PA(`M ${eyeX - 6.5} ${eyeY} L ${eyeX + 6.5} ${eyeY}`, 'none', lidG, { stroke: hairCol, 'stroke-width': '3.0', 'stroke-linecap': 'round' });

  // Canon Side Hair Mass (`CANON_SIDE_HAIR_BOY_D` 1:1 from `media_1795415033889_74e6a96e.jpg`, and sleek A-Line Bob sculpted cleanly around the C-ear for Girl!)
  const hairMassG = G({}, headTurnG);
  if (isNadia) {
    PA(
      'M -94 2 C -104 -54 -88 -172 -14 -188 C 0 -183 12 -188 26 -188 ' +
      'C 68 -182 84 -132 84.2 -98 C 84.2 -84 78 -72 70.6 -67.3 ' +
      'C 69.5 -70 69.5 -84 65.5 -100.4 C 63.3 -106.8 61.5 -104 59.2 -96.9 ' +
      'C 54 -84 36 -66 15.9 -54.0 C 12 -52 9.5 -51.8 7.0 -57.7 ' +
      'C 3.3 -65 -6 -68 -12.5 -62.5 C -16.5 -57 -16.2 -44 -9.5 -37.5 ' +
      'C -3 -34 -1 -24 -4 2 Q -48 5 -94 2 Z',
      hairCol,
      hairMassG
    );
    if (!rawCanon) {
      PA('M -68 -154 C -36 -178 18 -178 52 -148 C 16 -164 -34 -164 -68 -154 Z', '#2E4382', hairMassG, { opacity: '0.52' });
      PA('M -94 2 C -96 -28 -92 -64 -82 -96 L -38 2 Q -66 3 -94 2 Z', '#141B3A', hairMassG, { opacity: '0.46' });
    }
  } else {
    PA(CANON_SIDE_HAIR_BOY_D, hairCol, hairMassG);
    if (!rawCanon) {
      PA('M -62 -138 C -30 -158 22 -156 54 -132 C 18 -144 -28 -144 -62 -138 Z', '#2E4382', hairMassG, { opacity: '0.52' });
      PA('M -88 -82 C -86 -48 -68 -22 -36 -6 L -16 1 L -8 -26 C -44 -32 -72 -54 -88 -82 Z', '#141B3A', hairMassG, { opacity: '0.44' });
    }
  }

  // Canon Foreshortened Side Eyeglasses (`Raka` / `Nadia` in colored scene mode)
  if (wearingGlasses) {
    const glG = G({ 'data-keep-facial-detail': '1' }, headTurnG);
    R(43.0, -66.5, 22.5, 16.5, 'rgba(92,225,230,0.12)', 4.8, glG, { stroke: wd.gl, 'stroke-width': '2.5' });
    PA('M 65.5 -58.5 L 69.5 -57.0', 'none', glG, { stroke: wd.gl, 'stroke-width': '2.3', 'stroke-linecap': 'round' });
    PA('M 43.0 -58.0 L 2.0 -55.0', 'none', glG, { stroke: wd.gl, 'stroke-width': '2.4', 'stroke-linecap': 'round' });
  }

  // Teknisi Safety Hardhat
  if (isTech && !rawCanon) {
    const hCap = G({ transform: 'translate(-2, -142)' }, headTurnG);
    PA('M -86 16 C -86 -48 84 -48 88 16 Z', '#FFD166', hCap);
    PA('M -86 16 C -86 -36 -20 -44 12 -42 C -32 -34 -64 -10 -68 16 Z', '#E59A3C', hCap, { opacity: '0.45' });
    R(-92, 10, 190, 12, '#E59A3C', 6, hCap);
  }

  // Subtle Side Mouth (`translate(57.5, -21.0)` — 100% MOUTHLESS in rawCanon HPL reference sheet mode!)
  const mouthG = G({ transform: 'translate(57.5, -21.0)', 'data-keep-facial-detail': '1' }, headTurnG);
  if (rawCanon) mouthG.setAttribute('display', 'none');
  const smilePath  = PA('M -4.6 -1.1 Q 0.4 2.1 4.8 -0.3 C 5.1 0.6 4.3 1.6 3.1 1.9 Q -0.4 3.5 -4.1 0.9 C -5.0 0.3 -5.1 -0.5 -4.6 -1.1 Z', hairCol, mouthG, { opacity: rawCanon ? '0' : '0.82' });
  const frownPath  = PA('M -5.4 2.4 Q 0.0 -1.6 5.2 1.8 C 5.6 2.8 4.6 3.8 3.5 3.4 Q -0.4 0.8 -4.5 3.5 C -5.5 3.9 -6.0 3.2 -5.4 2.4 Z', hairCol, mouthG, { opacity: '0' });
  const gaspMouth  = EL(1.2, 0.8, 3.5, 4.2, hairCol, mouthG, { opacity: '0' });
  const talkMouth  = EL(1.0, 0.8, 4.4, 2.0, hairCol, mouthG, { opacity: '0' });
  const talkTongue = EL(0.9, 2.1, 2.7, 1.2, KK.CORAL_CRISIS, mouthG, { opacity: '0' });

  const sweatG = G({ opacity: '0', transform: 'translate(-12, -92)' }, headTurnG);
  PA('M 0 -13 C 7 -2 9 7 0 12 C -9 7 -7 -2 0 -13 Z', KK.CYAN_NEON, sweatG);

  // 4. Bell-Shaped A-Line Side Sweater Torso (`CANON_SIDE_TORSO_D` from `media_1795415033889_74e6a96e.jpg` 1:1, drawn over bottom of neck!)
  const torsoBodyG = G({}, tEl);
  PA(CANON_SIDE_TORSO_D, wd.main, torsoBodyG);
  if (!rawCanon) {
    // Crisp Cel-Shaded Dorsal Volume Shadow + Front Key-Light Rim (Minimal-Stroke 3D Volume!)
    PA('M -20.5 -122.3 C -31 -102 -36 -54 -42.2 -0.9 C -38 2 -24 3 -10 4 L -10 -122.4 Z', wd.shade, torsoBodyG, { opacity: '0.52' });
    PA('M 16.2 -117.4 C 31 -98 43 -50 49.8 -0.1 L 44.0 3.4 C 38 -48 27 -96 12 -118.5 Z', 'rgba(255,255,255,0.14)', torsoBodyG);

    if (wd.style === 'blazer') {
      PA('M 14 -118 L 22 -114 C 35 -90 43 -48 48 0 L 36 3 Z', wd.inner, torsoBodyG);
      PA('M 8 -120 L 18 -116 L 28 -72 L 16 -56 Z', wd.lapel, torsoBodyG);
      CI(14, -84, 3.4, '#FFD166', torsoBodyG);
    } else if (wd.style === 'cardigan') {
      PA('M 15 -118 L 22 -114 C 35 -90 43 -48 48 0 L 37 3 Z', wd.inner, torsoBodyG);
    } else if (wd.style === 'suit') {
      PA('M 12 -119 L 22 -114 L 30 -68 L 16 -118 Z', wd.inner, torsoBodyG);
      PA('M 17 -114 L 24 -110 L 30 -70 L 24 -60 L 19 -72 Z', wd.tie, torsoBodyG);
      PA('M 8 -120 L 18 -116 L 25 -72 L 15 -56 Z', wd.lapel, torsoBodyG);
    } else if (wd.style === 'polo') {
      PA('M -14 -125 L 19 -121 L 24 -108 L -12 -112 Z', wd.collar, torsoBodyG);
      R(23, -116, 6.5, 32, wd.collar, 3.2, torsoBodyG);
    }
  }

  // 5. Near Arm Centered on Side Shoulder (`(-3, -114)` — hangs straight down in turnaround like `media_1795415033889_74e6a96e.jpg`!)
  const lArmPack = buildCanonSideArm(-3, -114, wd.main, wd.cuff, true);

  const actorIdx = ++__sideActorSeq;
  return {
    role,
    __role: role,
    __dir: dir,
    __isSideProfile: true,
    __canonSideBrow: browG,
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
    __mouth: rawCanon ? null : { smilePath, frownPath, gaspMouth, talkMouth, talkTongue },
    __sweatG: sweatG,
    Larm: lArmPack.arm, Lfore: lArmPack.fore, Lhand: lArmPack.hand,
    Rarm: rArmPack.arm, Rfore: rArmPack.fore, Rhand: rArmPack.hand,
    Lthigh: nearLeg.thigh, Lshin: nearLeg.shin, Lfoot: nearLeg.foot,
    Rthigh: farLeg.thigh, Rshin: farLeg.shin, Rfoot: farLeg.foot,
    anim: {
      mode: 'idle',
      expr: 'normal',
      phaseOffset: opts.phaseOffset !== undefined ? opts.phaseOffset : ((actorIdx * 1.37) % 6.28)
    }
  };
}

// Backwards-compatible alias so all existing callers automatically get the 1:1 HPL Canon Side-Turnaround Rig!
const mkSideProfileStudioChar = mkSideActor;

// ============================================================================
// BIOMECHANICAL 4-POSE SIDE WALK CYCLE ENGINE (`applySideWalkCycle4Pose`)
// Matches Richard Williams / Kok Bisa / Duik Angela 4-Pose Contrapposto Walk Cycle:
//   1. CONTACT (0.000): Front heel strike (-12° world foot), rear toe push-off (+25°), wide opposite arm swing
//   2. DOWN / RECOIL (0.125): Pelvis drops (+6.8px), front knee bends (+26°) to absorb weight, rear knee lifts (+44°)
//   3. PASSING (0.250): Stance leg straightens under hip, swing knee drives forward (-19°) with folded shin (+48°)
//   4. UP / HIGH POINT (0.375): Stance ankle pushes body to peak (-5.8px), swing leg extends forward (-26°)
// ============================================================================
function applySideWalkCycle4Pose(ch, cycPhase, wEnv = 1.0) {
  if (!ch || !ch.Lthigh || !ch.Rthigh) return 0;
  const env = clamp01(wEnv);
  const u = ((cycPhase % 1.0) + 1.0) % 1.0;

  // 8 Half-Step Keyframes for 1 Leg around the normalized walk cycle [0..1):
  // [thighDeg, shinDeg (>=0 anatomical backward knee bend), footRelDeg]
  const LEG_KEYS = [
    [-23.5,  5.0,   6.5], // 0.000: 1 · Contact (Front Heel Strike, toe tilted up -12°)
    [-14.0, 26.5, -12.5], // 0.125: 2 · Down / Recoil (Front knee absorbs weight, foot flat 0°)
    [  0.5,  5.0,  -5.5], // 0.250: 3 · Passing (Stance vertical support, foot flat 0°)
    [ 13.5,  8.0,  -8.5], // 0.375: 4 · Up / High Point (Stance push-off, heel begins lifting +13°)
    [ 21.0, 17.5, -14.5], // 0.500: 5 · Rear Contact / Toe Push-Off (Rear leg extended, toe push +24°)
    [  6.5, 44.0, -16.0], // 0.625: 6 · Rear Down / Swing Lift-Off (Rear knee bends deeply to lift foot)
    [-20.5, 49.5, -14.0], // 0.750: 7 · Swing Passing (High knee forward, shin folded back +49.5° clearing ground)
    [-26.5, 16.0,   2.5]  // 0.875: 8 · Swing High Point (Swing leg reaches forward preparing for heel strike)
  ];

  function sampleLegAt(phaseU) {
    const p = ((phaseU % 1.0) + 1.0) % 1.0;
    const scaled = p * 8.0;
    const i0 = Math.floor(scaled) % 8;
    const i1 = (i0 + 1) % 8;
    const f = scaled - Math.floor(scaled);
    const s = f * f * (3.0 - 2.0 * f); // smoothstep C1 interpolation
    const A = LEG_KEYS[i0], B = LEG_KEYS[i1];
    return {
      thigh: lerp(A[0], B[0], s),
      shin:  lerp(A[1], B[1], s),
      foot:  lerp(A[2], B[2], s)
    };
  }

  // Exact Forward-Kinematic Ground-Contact Solver: computes the lowest Y point of the shoe sole in character coords
  // so ch.root.y clamps the stance foot 100% flush to ground y = 0.0 (0.0px mid-air floating, 0.0px ground sinking!)
  function shoeLowestY(thighDeg, shinDeg, footDeg) {
    const r1 = thighDeg * Math.PI / 180.0;
    const r2 = (thighDeg + shinDeg) * Math.PI / 180.0;
    const r3 = (thighDeg + shinDeg + footDeg) * Math.PI / 180.0;
    const ay = -192.0 + 86.0 * Math.cos(r1) + 84.0 * Math.cos(r2);
    const heelY = ay - 22.0 * Math.sin(r3) + 20.5 * Math.cos(r3);
    const midY  = ay +  8.0 * Math.sin(r3) + 22.5 * Math.cos(r3);
    const toeY  = ay + 42.0 * Math.sin(r3) + 21.5 * Math.cos(r3);
    return Math.max(heelY, midY, toeY);
  }

  const nearPose = sampleLegAt(u);
  const farPose  = sampleLegAt(u + 0.5);

  const lTh = lerp(ch.Lthigh.r || -1.0, nearPose.thigh, env);
  const lSh = lerp(ch.Lshin.r  ||  1.0, nearPose.shin,  env);
  const lFt = lerp(ch.Lfoot.r  ||  0.0, nearPose.foot,  env);

  const rTh = lerp(ch.Rthigh.r ||  1.2, farPose.thigh,  env);
  const rSh = lerp(ch.Rshin.r  ||  0.8, farPose.shin,   env);
  const rFt = lerp(ch.Rfoot.r  ||  0.0, farPose.foot,   env);

  ch.Lthigh.r = lTh; ch.Lthigh.apply();
  ch.Lshin.r  = lSh; ch.Lshin.apply();
  ch.Lfoot.r  = lFt; ch.Lfoot.apply();

  ch.Rthigh.r = rTh; ch.Rthigh.apply();
  ch.Rshin.r  = rSh; ch.Rshin.apply();
  ch.Rfoot.r  = rFt; ch.Rfoot.apply();

  // Contrapposto 3-Joint Arm Swing:
  // - When Near Leg is Forward (u=0), Near Arm swings Back (+24°) & Far Arm swings Forward (-35° with -40° forearm so far sleeve & cuff emerge clearly in front of the chest!)
  // - When Near Leg is Back (u=0.5), Near Arm swings Forward (-28° with -34° forearm) & Far Arm tucks Back (+18°)
  const ang = u * Math.PI * 2.0;
  const angForeLag = (u - 0.065) * Math.PI * 2.0;
  const angHandLag = (u - 0.125) * Math.PI * 2.0;

  const nearArmSw  = Math.cos(ang);        // +1 at u=0 (back), -1 at u=0.5 (forward)
  const nearForeSw = Math.cos(angForeLag);
  const nearHandSw = Math.cos(angHandLag);

  const lArmWalk  = nearArmSw >= 0 ? (nearArmSw * 23.0) : (nearArmSw * 28.0);
  const lForeWalk = -12.0 + Math.min(0, nearForeSw) * 22.0;
  const lHandWalk = nearHandSw * 10.0;

  const farArmSw  = -nearArmSw;            // -1 at u=0 (forward), +1 at u=0.5 (back)
  const farForeSw = -nearForeSw;
  const farHandSw = -nearHandSw;

  const rArmWalk  = farArmSw < 0 ? (farArmSw * 35.0) : (farArmSw * 18.0);
  const rForeWalk = -14.0 + Math.min(0, farForeSw) * 26.0;
  const rHandWalk = farHandSw * 10.0;

  if (ch.Larm && ch.Lfore && ch.Lhand) {
    ch.Larm.r  = lerp(ch.Larm.r  || 2.0,  lArmWalk,  env); ch.Larm.apply();
    ch.Lfore.r = lerp(ch.Lfore.r || -6.0, lForeWalk, env); ch.Lfore.apply();
    ch.Lhand.r = lerp(ch.Lhand.r || 0.0,  lHandWalk, env); ch.Lhand.apply();
  }
  if (ch.Rarm && ch.Rfore && ch.Rhand) {
    ch.Rarm.r  = lerp(ch.Rarm.r  || -2.0, rArmWalk,  env); ch.Rarm.apply();
    ch.Rfore.r = lerp(ch.Rfore.r || -6.0, rForeWalk, env); ch.Rfore.apply();
    ch.Rhand.r = lerp(ch.Rhand.r || 0.0,  rHandWalk, env); ch.Rhand.apply();
  }

  const lowestShoeY = Math.max(shoeLowestY(lTh, lSh, lFt), shoeLowestY(rTh, rSh, rFt));
  const dy = (0.5 - lowestShoeY) * env;
  const surgeX = Math.sin(ang * 2.0) * 1.4 * env;
  if (ch.root) {
    ch.root.x = surgeX;
    ch.root.y = dy;
    ch.root.apply();
  }
  if (ch.torso) {
    ch.torso.r = lerp(ch.torso.r || 0.8, 3.0 + Math.sin(ang * 2.0) * 1.2, env);
    ch.torso.ty = -192;
    ch.torso.apply();
  }
  if (ch.head) {
    ch.head.r = lerp(ch.head.r || 0.0, -1.2 - Math.cos(angForeLag * 2.0) * 1.4, env);
    ch.head.apply();
  }
  return dy;
}

function animateSideProfileActor(ch, t, poseName = 'idle', isSpeaking = false) {
  if (!ch || !ch.__isSideProfile) return;
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  // Pillar 3: Phase-Lagged Follow-Through & Overlapping Action (Torso -> Head -0.08s -> Arm -0.06s -> Forearm/Cuff -0.15s -> Hand -0.22s)
  const breath = poseName === 'turnaround' ? 0 : Math.sin((t + ph) * 1.85);
  const sway = poseName === 'turnaround' ? 0 : Math.cos((t + ph) * 1.15);
  const lagHead = poseName === 'turnaround' ? 0 : Math.sin((t + ph - 0.08) * 1.85);
  const lagFore = poseName === 'turnaround' ? 0 : Math.sin((t + ph - 0.15) * 1.85);
  const lagHand = poseName === 'turnaround' ? 0 : Math.sin((t + ph - 0.22) * 1.85);

  let torsoTy = -192 - breath * 1.1;
  let torsoR = poseName === 'turnaround' ? 0 : (0.8 + sway * 0.4);
  let headR = poseName === 'turnaround' ? 0 : (sway * 0.7 - lagHead * 0.45);
  let lArmR = poseName === 'turnaround' ? 0 : (2 + breath * 1.0);
  let lForeR = poseName === 'turnaround' ? 0 : (-4 - lagFore * 1.3);
  let lHandR = poseName === 'turnaround' ? 0 : (-lagHand * 1.6);
  let rArmR = poseName === 'turnaround' ? 0 : (-2 - breath * 1.0);
  let rForeR = poseName === 'turnaround' ? 0 : (-4 + lagFore * 1.2);
  let rHandR = poseName === 'turnaround' ? 0 : (lagHand * 1.4);
  let lThighR = poseName === 'turnaround' ? 0 : (-2.0 + sway * 1.2);
  let lShinR = poseName === 'turnaround' ? 0 : (2.2 + Math.max(0, -sway) * 2.4);
  let rThighR = poseName === 'turnaround' ? 0 : (2.4 - sway * 1.2);
  let rShinR = poseName === 'turnaround' ? 0 : (1.5 + Math.max(0, sway) * 2.4);
  let smearSy = 1.0;

  if (poseName === 'pushCart') {
    torsoR = 8.5 + breath * 0.6;
    headR = -3.2 + lagHead * 0.7;
    lArmR = -48 + breath * 1.1;
    lForeR = -38 - lagFore * 1.5;
    lHandR = 8 - lagHand * 1.8;
    rArmR = -54 - breath * 1.0;
    rForeR = -34 + lagFore * 1.4;
  } else if (poseName === 'pullLever') {
    torsoR = -5.2 + breath * 0.5;
    headR = 2.4 + lagHead * 0.6;
    lArmR = -58 + breath * 1.2;
    lForeR = -28 - lagFore * 1.6;
    lHandR = -6 + lagHand * 2.0;
    rArmR = -44 - breath * 1.0;
    rForeR = -24;
  } else if (poseName === 'pointRight' || poseName === 'pointLeft' || poseName === 'pointForward') {
    const g = Math.sin((t + ph) * 1.85);
    const gLag = Math.sin((t + ph - 0.16) * 1.85);
    torsoR = 2.4 + breath * 0.5;
    headR = 1.2 + gLag * 0.85;
    lArmR = -62 + g * 1.8;
    lForeR = -18 + gLag * 2.4;
    lHandR = gLag * 2.8;
    rArmR = 8 - breath * 1.0;
    rForeR = -12;
  } else if (poseName === 'presentRight' || poseName === 'presentLeft' || poseName === 'presentForward') {
    const g = Math.sin((t + ph) * 1.75);
    const gLag = Math.sin((t + ph - 0.16) * 1.75);
    torsoR = 2.0 + breath * 0.5;
    headR = 1.0 + gLag * 0.85;
    lArmR = -46 + g * 2.0;
    lForeR = -30 + gLag * 2.6;
    lHandR = gLag * 3.0;
    rArmR = -24 - g * 1.4;
    rForeR = -24;
  } else if (poseName === 'confused') {
    const scr = Math.sin((t + ph) * 2.2);
    const scrLag = Math.sin((t + ph - 0.15) * 2.2);
    torsoR = -2.4 + breath * 0.6;
    headR = -4.2 + scrLag * 1.5;
    lArmR = -92 + scr * 2.2;
    lForeR = -68 - scrLag * 3.2;
    lHandR = scrLag * 3.5;
    rArmR = 10;
    rForeR = -14;
  }

  ch.root.x = sway * 0.8; ch.root.y = 0; ch.root.apply();
  ch.Lthigh.r = lThighR; ch.Lthigh.apply();
  ch.Lshin.r = lShinR; ch.Lshin.apply();
  ch.Lfoot.r = -(lThighR + lShinR) * 0.35; ch.Lfoot.apply();
  ch.Rthigh.r = rThighR; ch.Rthigh.apply();
  ch.Rshin.r = rShinR; ch.Rshin.apply();
  ch.Rfoot.r = -(rThighR + rShinR) * 0.35; ch.Rfoot.apply();

  ch.torso.tx = 0; ch.torso.ty = torsoTy; ch.torso.r = torsoR; ch.torso.apply();
  ch.head.tx = 0; ch.head.ty = -130; ch.head.r = headR; ch.head.apply();

  ch.Larm.r = lArmR; ch.Larm.apply();
  ch.Lfore.r = lForeR; ch.Lfore.sy = smearSy; ch.Lfore.apply();
  ch.Lhand.r = lHandR; ch.Lhand.apply();
  ch.Rarm.r = rArmR; ch.Rarm.apply();
  ch.Rfore.r = rForeR; ch.Rfore.sy = smearSy; ch.Rfore.apply();
  ch.Rhand.r = rHandR; ch.Rhand.apply();

  if (poseName === 'walkSide') {
    const walkFreqHz = 0.92;
    const cycU = ((t * walkFreqHz + ph * 0.25) % 1.0 + 1.0) % 1.0;
    applySideWalkCycle4Pose(ch, cycU, 1.0);
  }

  const blinkCyc = (t + 0.65 + ph * 1.7) % 4.0;
  const isFullBlink = blinkCyc >= 3.80 && blinkCyc <= 3.88;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.76 && blinkCyc < 3.80) || (blinkCyc > 3.88 && blinkCyc <= 3.92));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// ============================================================================
// [MEM-032] 90° TOP-DOWN CHIBI 2-BONE IK PROPORTIONAL CHARACTER RIG
// - Strict constant bone lengths (L1, L2) with 0% stretch + elbow joint + shirt cuff + chibi hand
// - Shoulders + sculpted hair crown (#1F2855) + eyeglasses bridge (#2796A3) entering from desk edge
// ============================================================================
function solveTwoBoneIK(sx, sy, tx, ty, L1, L2, bendSign = 1) {
  const dx = tx - sx;
  const dy = ty - sy;
  const rawD = Math.hypot(dx, dy);
  const maxD = (L1 + L2) * 0.992;
  const minD = Math.abs(L1 - L2) + 10;
  const d = Math.max(minD, Math.min(maxD, rawD));
  const baseAng = Math.atan2(dy, dx);
  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / Math.max(1e-6, 2 * L1 * d)));
  const alpha = Math.acos(cosA);
  const armAng = baseAng + bendSign * alpha;
  const ex = sx + Math.cos(armAng) * L1;
  const ey = sy + Math.sin(armAng) * L1;
  const clampedTx = sx + Math.cos(baseAng) * d;
  const clampedTy = sy + Math.sin(baseAng) * d;
  const foreAng = Math.atan2(clampedTy - ey, clampedTx - ex);
  const fx = ex + Math.cos(foreAng) * L2;
  const fy = ey + Math.sin(foreAng) * L2;
  return {
    sx, sy, ex, ey, fx, fy, L1, L2,
    armDeg: (armAng * 180) / Math.PI,
    foreDeg: (foreAng * 180) / Math.PI
  };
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
    root: wrap, L: lArmG, R: rArmG,
    setPose(nx, ny, deg, rPoint = 0, walkBob = 0) {
      const s = sc * (1 + walkBob * 0.03);
      wrap.setAttribute('transform', 'translate(' + nx.toFixed(1) + ',' + ny.toFixed(1) + ') rotate(' + deg.toFixed(1) + ') scale(' + s.toFixed(3) + ')');
      rArmG.setAttribute('transform', 'translate(48, -4) rotate(' + (16 - rPoint * 28).toFixed(1) + ') translate(0,' + (-rPoint * 12).toFixed(1) + ')');
      lArmG.setAttribute('transform', 'translate(-48, -4) rotate(' + (-16 + rPoint * 14).toFixed(1) + ')');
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
   7. APPLE KEYNOTE TEXT ANIMATION ENGINE (`drawAppleKeynoteText`) + HYBRID STOCK STAGE
   - Three Core Principles:
       1. Landing: Silky quintic S-curve deceleration (`appleSCurve`), 0% overshoot/bounce
       2. Distance: Short +18..20px travel inside invisible micro-mask + 4.8px -> 0.0px Gaussian blur settle + 0.96 -> 1.00 scale settle
       3. Timing: Word-by-word stagger locked 1:1 to spoken Voice Over timestamps
   - Pure Background-Free Typography: 0% pill box, 0% border stroke, subtle optical shadow
============================================================================ */
let __apMeasureCanvas = null;
function measureAppleTextPx(str, fontSize, isAllCaps = false, fontWeight = 600) {
  if (!str) return 0;
  let px = str.length * fontSize * (isAllCaps ? 0.66 : 0.56);
  if (typeof document !== 'undefined') {
    if (!__apMeasureCanvas) __apMeasureCanvas = document.createElement('canvas');
    const ctx = __apMeasureCanvas.getContext('2d');
    if (ctx) {
      ctx.font = `${fontWeight} ${fontSize}px Poppins, -apple-system, BlinkMacSystemFont, sans-serif`;
      const m = ctx.measureText(str);
      const trackPx = str.length * fontSize * (isAllCaps ? 0.095 : 0.024);
      px = Math.max(px * 0.84, m.width + trackPx);
    }
  }
  return Math.ceil(px);
}

function appleSCurve(x) {
  const u = clamp01(x);
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const sIn = u * u * (3 - 2 * u);
  const longTail = 1 - Math.pow(1 - u, 4.2);
  return 0.22 * sIn + 0.78 * longTail;
}

function lerpHexColor(hexA, hexB, t) {
  const u = clamp01(t);
  const pa = parseInt(String(hexA || '#FFFFFF').replace('#', ''), 16) || 0;
  const pb = parseInt(String(hexB || '#FFFFFF').replace('#', ''), 16) || 0;
  const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * u);
  const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * u);
  const b = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * u);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

let __appleFltSeq = 0;
function ensureAppleTextShadowFilter() {
  const defs = document.getElementById('masterDefs') || document.querySelector('#stage defs');
  if (!defs) return null;
  if (!document.getElementById('appleTextContrastGlow')) {
    const flt = N('filter', {
      id: 'appleTextContrastGlow',
      x: '-25%', y: '-35%', width: '150%', height: '175%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    N('feDropShadow', { dx: '0', dy: '2', stdDeviation: '4.2', 'flood-color': '#09122B', 'flood-opacity': '0.90' }, flt);
    N('feDropShadow', { dx: '0', dy: '6', stdDeviation: '13',  'flood-color': '#060C1E', 'flood-opacity': '0.62' }, flt);
  }
  return 'url(#appleTextContrastGlow)';
}

function drawAppleKeynoteText(parent, x, y, spec, stageB = 0) {
  // STRICT GLOBAL STUDIO RULE (Notes #4, #5, & #12):
  // 1. Single Headline ONLY (ZERO kicker above, ZERO sub below across every Apple Text scene!).
  // 2. Cohesive Brand Identity Palette ONLY (#FDFEFE Pure White, #4EC6D4 / #2796A3 Brand Teal, #D2DFEC Cool Slate — never garish rainbow!).
  // 3. Single-Font Poppins Typographic Hierarchy: Regular (400) on light connectors + SemiBold (600) on core terms + Bold (700) & Italic accents!
  const align = spec.align || 'left'; // 'left' | 'center' | 'right'
  const variant = spec.variant || 'riseBlur'; // 'riseBlur' | 'trackSweep' | 'irisFocusScale'
  const titleSize = spec.titleSize || 34;
  const brandTealHex = '#52C7D4';   // Luminous tint of Brand Teal #2796A3 for dark #1F2855 stage readability
  const baseTitleHex = '#FDFEFE';   // Brand Pure White
  const lightWordHex = '#D4E1EE';   // Soft Brand Slate-White for Regular 400 connectors
  const useStabilo = !!spec.stabilo;
  const stabiloHex = spec.stabiloHex || '#52C7D4';
  const stabiloInkHex = spec.stabiloInkHex || '#0D1A3A';
  const wordStabiloTimes = spec.wordStabiloTimes || null;
  const highlightSet = new Set((spec.highlights || []).map((w) => String(w).toLowerCase().replace(/[.,:;!?()"'«»“”‘’]/g, '')));
  const italicSet = new Set((spec.italics || []).map((w) => String(w).toLowerCase().replace(/[.,:;!?()"'«»“”‘’]/g, '')));
  const LIGHT_CONNECTORS = new Set([
    'apakah', 'ada', 'dan', 'di', 'ke', 'ini', 'itu', 'yang', 'dari', 'bagi',
    'atau', 'sebagai', 'dengan', 'juga', 'hanya', 'mana', 'seberapa', 'kita', 'apa', 'pada', 'setiap', 'sambil'
  ]);
  const tIn = stageB + (spec.tIn !== undefined ? spec.tIn : 0.35);
  const tOut = spec.tOut !== undefined && spec.tOut !== null ? (stageB + spec.tOut) : null;
  const defs = document.getElementById('masterDefs') || document.querySelector('#stage defs');
  const shadowRef = ensureAppleTextShadowFilter();

  const rootG = G({
    transform: 'translate(' + x.toFixed(3) + ',' + y.toFixed(3) + ')',
    opacity: '0',
    'data-self-tf': '1',
    'data-is-char': '1'
  }, parent);

  const animatedWords = [];
  const lineLayouts = [];
  const mkBlurFilter = () => {
    if (!defs) return null;
    const fid = 'apWordBlur_' + (++__appleFltSeq);
    const flt = N('filter', { id: fid, x: '-25%', y: '-35%', width: '150%', height: '175%', 'color-interpolation-filters': 'sRGB' }, defs);
    const gb = N('feGaussianBlur', { stdDeviation: '0' }, flt);
    return { fid, gb };
  };

  function buildWordLine(lineStr, yBase, fSize, startDelay, staggerSec, lineStabLocalT = null) {
    if (!lineStr) return 0;
    const clipId = 'apLineClip_' + (++__appleFltSeq);
    if (defs) {
      const cp = N('clipPath', { id: clipId }, defs);
      const clipX = align === 'center' ? -940 : (align === 'right' ? -1700 : -48);
      N('rect', { x: clipX, y: yBase - fSize * 1.18, width: 1880, height: fSize * 1.82 }, cp);
    }
    const lineMaskG = G(defs ? { 'clip-path': 'url(#' + clipId + ')', 'data-self-tf': '1' } : { 'data-self-tf': '1' }, rootG);
    const tokens = String(lineStr).trim().split(/\s+/).filter(Boolean);
    const spacePx = Math.max(useStabilo ? 12 : 9, Math.round(fSize * (useStabilo ? 0.40 : 0.34)));

    let hiSeen = 0;
    const wordStyles = tokens.map((tk, idx) => {
      const cleanToken = tk.replace(/[.,:;!?()"'«»“”‘’]/g, '').toLowerCase();
      const isHi = highlightSet.has(cleanToken) || highlightSet.has(tk.toLowerCase());
      const explicitIt = italicSet.has(cleanToken);
      const isConn = !isHi && !explicitIt && LIGHT_CONNECTORS.has(cleanToken);
      if (isHi) hiSeen++;
      // Elegant single-font Poppins mix: Regular 400 (connectors), SemiBold 600 (nouns/verbs), Bold 700 (primary highlight), SemiBold Italic (secondary highlight / closing question word!)
      const isIt = explicitIt || (!isHi && idx === tokens.length - 1 && /[?]/.test(tk)) || (!useStabilo && isHi && hiSeen >= 2 && idx === tokens.length - 1);
      const wgt = isHi ? (isIt ? 600 : 700) : (isConn ? 400 : 600);
      const startHex = isConn ? lightWordHex : baseTitleHex;
      const tgtHex = (isHi && !useStabilo) ? brandTealHex : (isConn ? lightWordHex : baseTitleHex);
      return { tk, cleanToken, isHi, isIt, wgt, startHex, tgtHex };
    });

    const widths = wordStyles.map((ws) => Math.ceil(measureAppleTextPx(ws.tk, fSize, false, ws.wgt) * 1.06) + (ws.isIt ? 5 : 0));
    const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, tokens.length - 1) * spacePx;
    let curX = align === 'center' ? -totalW / 2 : (align === 'right' ? -totalW : 0);
    const lineEntries = [];
    let hiChainIdx = 0;

    wordStyles.forEach((ws, idx) => {
      const wPx = widths[idx];
      const cx = curX + wPx / 2;
      const bf = mkBlurFilter();
      const wg = G({
        transform: 'translate(' + cx.toFixed(3) + ',' + yBase.toFixed(3) + ')',
        opacity: '0',
        'data-self-tf': '1'
      }, lineMaskG);
      const letterSp = ws.wgt >= 700 ? '0.026em' : '0.032em';
      const tel = TX(0, 0, ws.tk, fSize, ws.startHex, wg, {
        weight: ws.wgt,
        italic: ws.isIt,
        'letter-spacing': letterSp,
        style: 'text-shadow: 0 2px 8px rgba(6, 12, 30, 0.72);'
      });

      const tWord = tIn + startDelay + idx * staggerSec;
      let stabObj = null;
      if (useStabilo && ws.isHi && defs) {
        const prevIsHi = idx > 0 && wordStyles[idx - 1].isHi;
        const nextIsHi = idx < wordStyles.length - 1 && wordStyles[idx + 1].isHi;
        if (!prevIsHi) hiChainIdx = 0;
        else hiChainIdx++;

        const padL = prevIsHi ? Math.ceil(spacePx * 0.68) + 3 : 10;
        const padR = nextIsHi ? Math.ceil(spacePx * 0.68) + 3 : 10;
        const yTop = -Math.round(fSize * 0.80);
        const hBar = Math.round(fSize * 1.06);
        const stabClipId = 'apStabClip_' + (++__appleFltSeq);
        const scp = N('clipPath', { id: stabClipId }, defs);
        const stabClipRect = N('rect', {
          x: String(-wPx / 2 - padL - 12),
          y: String(yTop - 8),
          width: '0',
          height: String(hBar + 16)
        }, scp);

        const stabWrapG = G({ 'clip-path': 'url(#' + stabClipId + ')' }, null);
        wg.insertBefore(stabWrapG, tel);
        const barRx = (prevIsHi && nextIsHi) ? 0 : ((prevIsHi || nextIsHi) ? 3 : 6);
        const stabBar = R(-wPx / 2 - padL, yTop, wPx + padL + padR, hBar, stabiloHex, barRx, stabWrapG, {
          opacity: '1',
          transform: 'skewX(-6)'
        });

        let tSweep = tWord + 0.16 + hiChainIdx * 0.12;
        if (wordStabiloTimes && wordStabiloTimes[ws.cleanToken] !== undefined) {
          tSweep = stageB + wordStabiloTimes[ws.cleanToken];
        } else if (lineStabLocalT !== null && lineStabLocalT !== undefined) {
          tSweep = stageB + lineStabLocalT + hiChainIdx * 0.16;
        }
        stabObj = {
          clipRect: stabClipRect,
          bar: stabBar,
          inkHex: stabiloInkHex,
          padL,
          padR,
          fullClipW: wPx + padL + padR + 20,
          tSweep
        };
      }

      const entry = {
        wg,
        tel,
        fid: bf ? bf.fid : null,
        gb: bf ? bf.gb : null,
        fltActive: false,
        cx,
        extraPad: ws.isIt ? 5 : 0,
        yBase,
        tWord,
        baseHex: ws.startHex,
        targetHex: ws.tgtHex,
        isHi: ws.isHi,
        stabObj
      };
      animatedWords.push(entry);
      lineEntries.push(entry);
      curX += wPx + spacePx;
    });

    lineLayouts.push({ entries: lineEntries, spacePx, align, measured: false });
    return tokens.length;
  }

  const baseStag = spec.staggerSec || (variant === 'trackSweep' ? 0.082 : (variant === 'irisFocusScale' ? 0.078 : 0.070));
  // Pure single headline at yBase = titleSize * 0.82 (no kicker above, no sub below!)
  const titleY = Math.round(titleSize * 0.82);
  const nTitle1 = buildWordLine(spec.title, titleY, titleSize, 0.00, baseStag, spec.tStabilo !== undefined ? spec.tStabilo : null);

  if (spec.title2) {
    const title2Y = titleY + Math.round(titleSize * (useStabilo ? 1.40 : 1.32));
    const delay2 = spec.title2Delay !== undefined ? spec.title2Delay : (nTitle1 * baseStag + 0.08);
    buildWordLine(spec.title2, title2Y, titleSize, delay2, baseStag, spec.tStabilo2 !== undefined ? spec.tStabilo2 : null);
  }

  const sweepRule = null;

  ANIM((t) => {
    for (let li = 0; li < lineLayouts.length; li++) {
      const ll = lineLayouts[li];
      if (!ll.measured && ll.entries.length > 0) {
        const liveW = ll.entries.map((e) => {
          const v = (e.tel && e.tel.getComputedTextLength) ? e.tel.getComputedTextLength() : 0;
          return v > 1 ? v + (e.extraPad || 0) : 0;
        });
        if (liveW.every((v) => v > 1)) {
          const tot = liveW.reduce((a, b) => a + b, 0) + Math.max(0, liveW.length - 1) * ll.spacePx;
          let xCursor = ll.align === 'center' ? -tot / 2 : (ll.align === 'right' ? -tot : 0);
          for (let k = 0; k < ll.entries.length; k++) {
            const ent = ll.entries[k];
            const wLive = liveW[k];
            ent.cx = xCursor + wLive / 2;
            if (ent.stabObj) {
              const so = ent.stabObj;
              so.bar.setAttribute('x', (-wLive / 2 - so.padL).toFixed(1));
              so.bar.setAttribute('width', (wLive + so.padL + so.padR).toFixed(1));
              so.clipRect.setAttribute('x', (-wLive / 2 - so.padL - 10).toFixed(1));
              so.fullClipW = wLive + so.padL + so.padR + 20;
            }
            xCursor += wLive + ll.spacePx;
          }
          ll.measured = true;
        }
      }
    }
    const outStag = animatedWords.length > 1 ? Math.min(0.036, 0.22 / (animatedWords.length - 1)) : 0;
    const outWordDur = 0.36;
    const outTotalSpan = (Math.max(0, animatedWords.length - 1) * outStag) + outWordDur + 0.06;

    if (t < tIn - 0.08) {
      rootG.setAttribute('opacity', '0');
      return;
    }
    if (tOut !== null && t > tOut + outTotalSpan) {
      rootG.setAttribute('opacity', '0');
      return;
    }
    rootG.setAttribute('opacity', '1');
    rootG.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')');
    if (sweepRule) {
      sweepRule.setAttribute('stroke-dashoffset', (1 - appleSCurve((t - (tIn + 0.05)) / 0.66)).toFixed(3));
    }

    for (let i = 0; i < animatedWords.length; i++) {
      const aw = animatedWords[i];
      const dt = t - aw.tWord;
      if (dt <= 0) {
        aw.wg.setAttribute('opacity', '0');
        if (aw.stabObj) aw.stabObj.clipRect.setAttribute('width', '0');
        continue;
      }

      // Word-by-word staggered OUT animation (glides up into micro-mask + optical blur release)
      let outMulOp = 1.0;
      let outAddDx = 0.0;
      let outAddDy = 0.0;
      let outMulSc = 1.0;
      let outAddBlur = 0.0;
      if (tOut !== null) {
        const dtOut = t - (tOut + i * outStag);
        if (dtOut >= outWordDur) {
          aw.wg.setAttribute('opacity', '0');
          continue;
        }
        if (dtOut > 0) {
          const uOut = clamp01(dtOut / outWordDur);
          const eOutMove = uOut * uOut * (2.2 - 1.2 * uOut);
          const eOutOp = easeInOutCubic(uOut);
          outMulOp = 1.0 - eOutOp;
          if (variant === 'trackSweep') outAddDx = 20.0 * eOutMove;
          else outAddDy = -20.0 * eOutMove;
          outMulSc = 1.0 - 0.035 * eOutMove;
          outAddBlur = 4.6 * eOutMove;
        }
      }

      let uStab = 0;
      if (aw.stabObj) {
        uStab = appleSCurve((t - aw.stabObj.tSweep) / 0.38);
        aw.stabObj.clipRect.setAttribute('width', (aw.stabObj.fullClipW * uStab).toFixed(1));
      }
      const applyOpticalBlur = (blurPx) => {
        if (!aw.gb || !aw.fid) return;
        if (blurPx >= 0.14) {
          if (!aw.fltActive) {
            aw.wg.setAttribute('filter', 'url(#' + aw.fid + ')');
            aw.fltActive = true;
          }
          aw.gb.setAttribute('stdDeviation', blurPx.toFixed(2));
        } else if (aw.fltActive) {
          aw.wg.removeAttribute('filter');
          aw.gb.setAttribute('stdDeviation', '0');
          aw.fltActive = false;
        }
      };

      if (variant === 'trackSweep') {
        const uMove = appleSCurve(dt / 0.56);
        const uOp = easeOutCubic(clamp01(dt / 0.30)) * outMulOp;
        const uBlur = appleSCurve(dt / 0.40);
        const dx = (1 - uMove) * 24.0 + outAddDx;
        const sc = (1.05 - 0.05 * uMove) * outMulSc;
        aw.wg.setAttribute('opacity', uOp.toFixed(4));
        aw.wg.setAttribute('transform', 'translate(' + (aw.cx + dx).toFixed(3) + ',' + (aw.yBase + outAddDy).toFixed(3) + ') scale(' + sc.toFixed(5) + ')');
        applyOpticalBlur((1 - uBlur) * 4.6 + outAddBlur);
        const uCol = easeInOutCubic(clamp01(dt / 0.46));
        const baseCol = lerpHexColor('#9CB3C9', aw.isHi ? aw.targetHex : aw.baseHex, uCol);
        aw.tel.setAttribute('fill', aw.stabObj ? lerpHexColor(aw.baseHex, aw.stabObj.inkHex, uStab) : baseCol);
        aw.tel.style.textShadow = (aw.stabObj && uStab > 0.35) ? 'none' : '0 2px 8px rgba(6, 12, 30, 0.72)';
      } else if (variant === 'irisFocusScale') {
        const uMove = appleSCurve(dt / 0.58);
        const uOp = easeOutCubic(clamp01(dt / 0.32)) * outMulOp;
        const uBlur = appleSCurve(dt / 0.44);
        const dy = -(1 - uMove) * 16.0 + outAddDy;
        const sc = (1.12 - 0.12 * uMove) * outMulSc;
        aw.wg.setAttribute('opacity', uOp.toFixed(4));
        aw.wg.setAttribute('transform', 'translate(' + (aw.cx + outAddDx).toFixed(3) + ',' + (aw.yBase + dy).toFixed(3) + ') scale(' + sc.toFixed(5) + ')');
        applyOpticalBlur((1 - uBlur) * 6.8 + outAddBlur);
        if (aw.stabObj) {
          aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.stabObj.inkHex, uStab));
          aw.tel.style.textShadow = uStab > 0.35 ? 'none' : '0 2px 8px rgba(6, 12, 30, 0.72)';
        } else if (aw.isHi) {
          const uCol = easeInOutCubic(clamp01((dt - 0.08) / 0.44));
          aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.targetHex, uCol));
        }
      } else {
        // Pure Apple Keynote 'riseBlur': +20px micro-rise IN + staggered -20px OUT + 100% un-rasterized GPU vector hold!
        const uMove = appleSCurve(dt / 0.52);
        const uOp = easeOutCubic(clamp01(dt / 0.28)) * outMulOp;
        const uBlur = appleSCurve(dt / 0.38);
        const dy = (1 - uMove) * 20.0 + outAddDy;
        const sc = (0.96 + 0.04 * uMove) * outMulSc;
        aw.wg.setAttribute('opacity', uOp.toFixed(4));
        aw.wg.setAttribute('transform', 'translate(' + aw.cx.toFixed(3) + ',' + (aw.yBase + dy).toFixed(3) + ') scale(' + sc.toFixed(5) + ')');
        applyOpticalBlur((1 - uBlur) * 4.4 + outAddBlur);
        if (aw.stabObj) {
          aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.stabObj.inkHex, uStab));
          aw.tel.style.textShadow = uStab > 0.35 ? 'none' : '0 2px 8px rgba(6, 12, 30, 0.72)';
        } else if (aw.isHi) {
          const uCol = easeInOutCubic(clamp01((dt - 0.10) / 0.42));
          aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.targetHex, uCol));
        }
      }
    }
  });

  return rootG;
}

// ============================================================================
// [MEM-009] & [MEM-040] LAW #5: SPOTLIGHT DIMMING (One Saturated Focal Point!)
// Returns a multiplicative opacity factor (1.00 when active, 0.72 after next card starts, 1.00 on summary)
// ============================================================================
function evalSpotlightDim(lt, t0, nextT0 = null, tSummary = null, dimOp = 0.72) {
  if (lt < t0) return 1.0;
  let mul = 1.0;
  if (nextT0 !== null && nextT0 !== undefined && lt > nextT0) {
    const uDim = easeInOutCubic(clamp01((lt - nextT0) / 0.36));
    mul = lerp(1.0, dimOp, uDim);
  }
  if (tSummary !== null && tSummary !== undefined && lt > tSummary) {
    const uSum = easeInOutCubic(clamp01((lt - tSummary) / 0.40));
    mul = lerp(mul, 1.0, uSum);
  }
  return mul;
}

function applySpotlightPop(el, cx, cy, lt, t0, dur = 0.42, baseOp = 0.0, nextT0 = null, tSummary = null, dimOp = 0.72) {
  if (!el) return;
  popCardUniform(el, cx, cy, lt, t0, dur, baseOp);
  if (lt >= t0 + dur * 0.65 && (nextT0 !== null || tSummary !== null)) {
    const curOp = parseFloat(el.getAttribute('opacity') || '1');
    const spotMul = evalSpotlightDim(lt, t0, nextT0, tSummary, dimOp);
    el.setAttribute('opacity', (curOp * spotMul).toFixed(4));
  }
}

// ============================================================================
// KINETIC TYPOGRAPHY v3.3.0: TABULAR VERTICAL ODOMETER DRUM (KT05 / KT09)
// Single <text> node rolling vertically inside a <clipPath> drum window (0 duplicate DOM <text> nodes!)
// ============================================================================
let __odoClipSeq = 0;
function drawVerticalOdometerDrum(parent, x, y, w, h, initText, size, initCol, opts = {}) {
  const defs = document.getElementById('masterDefs');
  const cid = 'lu3OdoClip_' + (++__odoClipSeq);
  if (defs) {
    const cp = N('clipPath', { id: cid }, defs);
    N('rect', { x: String(-w / 2), y: String(-h / 2), width: String(w), height: String(h), rx: String(opts.rx || 12) }, cp);
  }
  const hostG = G({
    transform: `translate(${x.toFixed(2)}, ${y.toFixed(2)})`,
    'data-self-tf': '1',
    'data-is-char': '1'
  }, parent);
  if (opts.bgFill) {
    R(-w / 2, -h / 2, w, h, opts.bgFill, opts.rx || 12, hostG);
  }
  const maskG = G(defs ? { 'clip-path': 'url(#' + cid + ')' } : {}, hostG);
  const rollG = G({ 'data-self-tf': '1' }, maskG);
  const txEl = TX(0, Math.round(size * 0.34), initText, size, initCol, rollG, {
    weight: opts.weight || 700,
    'letter-spacing': opts.track || '0.036em'
  });

  return {
    hostG, rollG, txEl,
    setValue(newText, rollVel = 0, newCol = null) {
      const s = String(newText);
      if (txEl.textContent !== s) {
        txEl.textContent = s;
      }
      if (newCol) {
        txEl.setAttribute('fill', newCol);
      }
      const env = clamp01(Math.abs(rollVel));
      const dy = Math.sin(rollVel * Math.PI * 6.0) * (h * 0.28) * env;
      if (Math.abs(dy) > 0.35 && env > 0.04) {
        rollG.setAttribute('transform', `translate(0, ${dy.toFixed(2)})`);
        if (Math.abs(dy) > 2.0) rollG.setAttribute('filter', 'url(#kbV1)');
        else rollG.removeAttribute('filter');
      } else {
        rollG.removeAttribute('transform');
        rollG.removeAttribute('filter');
      }
    },
    updateRoll(lt, tStart, dur, steps) {
      if (!steps || !steps.length) return;
      if (lt <= tStart) {
        txEl.textContent = steps[0].text;
        if (steps[0].col) txEl.setAttribute('fill', steps[0].col);
        rollG.removeAttribute('transform');
        rollG.removeAttribute('filter');
        return;
      }
      const u = clamp01((lt - tStart) / Math.max(0.05, dur));
      if (u >= 1.0) {
        const last = steps[steps.length - 1];
        txEl.textContent = last.text;
        if (last.col) txEl.setAttribute('fill', last.col);
        rollG.removeAttribute('transform');
        rollG.removeAttribute('filter');
        return;
      }
      const nSegs = steps.length - 1;
      const e = appleSCurve(u);
      const pos = e * nSegs;
      const idx = Math.min(nSegs - 1, Math.floor(pos));
      const frac = pos - idx;
      const curStep = frac < 0.5 ? steps[idx] : steps[idx + 1];
      txEl.textContent = curStep.text;
      if (curStep.col) txEl.setAttribute('fill', curStep.col);
      // Drum vertical flip displacement: slides up (-h*0.42) then drops in from top (+h*0.42 -> 0)
      const dy = frac < 0.5 ? (-frac * 2 * (h * 0.42)) : ((1 - frac) * 2 * (h * 0.42));
      rollG.setAttribute('transform', `translate(0, ${dy.toFixed(2)})`);
      if (u > 0.04 && u < 0.92 && Math.abs(dy) > 3.5) {
        rollG.setAttribute('filter', 'url(#kbV1)');
      } else {
        rollG.removeAttribute('filter');
      }
    }
  };
}

function buildHybridStockStage(slotIdx, stageId, previewJpg, hudSpecs) {
  const S = slotIdx * SLOT_STRIDE;
  const st = createStage(stageId, S, S + 40, 'stock');
  const isTrans = typeof location !== 'undefined' && location.search.includes('transparent=1');
  const defs = document.getElementById('masterDefs') || document.querySelector('#stage defs');
  const hasBottomLeftHud = Array.isArray(hudSpecs) && hudSpecs.some((hs) => (hs.y !== undefined ? hs.y : 168) >= 520);

  if (!isTrans && previewJpg) {
    st.bgFar.removeAttribute('filter');
    IMG(previewJpg, -60, -34, 2040, 1148, st.bgFar, { preserveAspectRatio: 'xMidYMid slice' });
  }

  const scrimId = stageId + '_apScrim';
  if (defs && !document.getElementById(scrimId)) {
    const lg = N('linearGradient', { id: scrimId, x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    if (hasBottomLeftHud) {
      N('stop', { offset: '0%',   'stop-color': '#09142E', 'stop-opacity': '0.18' }, lg);
      N('stop', { offset: '44%',  'stop-color': '#09142E', 'stop-opacity': '0.26' }, lg);
      N('stop', { offset: '66%',  'stop-color': '#081229', 'stop-opacity': '0.72' }, lg);
      N('stop', { offset: '100%', 'stop-color': '#050B1C', 'stop-opacity': '0.88' }, lg);
    } else {
      N('stop', { offset: '0%',   'stop-color': '#09142E', 'stop-opacity': '0.46' }, lg);
      N('stop', { offset: '46%',  'stop-color': '#09142E', 'stop-opacity': '0.24' }, lg);
      N('stop', { offset: '78%',  'stop-color': '#09142E', 'stop-opacity': '0.62' }, lg);
      N('stop', { offset: '100%', 'stop-color': '#060D20', 'stop-opacity': '0.80' }, lg);
    }
  }
  R(0, 0, 1920, 1080, 'url(#' + scrimId + ')', 0, st.ui);

  hudSpecs.forEach((hs) => {
    drawAppleKeynoteText(st.ui, hs.x !== undefined ? hs.x : 196, hs.y !== undefined ? hs.y : 168, hs, S);
  });
  return st;
}

function wordLt(code, substr, fallbackSec = 0.5, occurrence = 1) {
  if (typeof BLOCK_META === 'undefined') return fallbackSec;
  const arr = Array.isArray(BLOCK_META) ? BLOCK_META : (BLOCK_META.blocks || []);
  const blk = arr.find((b) => b.code === code);
  if (!blk || !Array.isArray(blk.words)) return fallbackSec;
  const target = String(substr || '').toLowerCase();
  if (occurrence > 1) {
    let seen = 0;
    for (let i = 0; i < blk.words.length; i++) {
      const clean = String(blk.words[i].w || '').toLowerCase().replace(/[.,:;!?()"'«»]/g, '');
      if (clean === target || clean.includes(target)) {
        seen++;
        if (seen >= occurrence) {
          return Math.max(0.08, (blk.words[i].ltStart || fallbackSec) - 0.06);
        }
      }
    }
  }
  let bestT = null;
  let bestDist = 1.65;
  for (let i = 0; i < blk.words.length; i++) {
    const clean = String(blk.words[i].w || '').toLowerCase().replace(/[.,:;!?()"'«»]/g, '');
    if (clean === target || clean.includes(target)) {
      const wt = blk.words[i].ltStart;
      if (typeof wt === 'number') {
        const dist = Math.abs(wt - fallbackSec);
        if (dist < bestDist) {
          bestDist = dist;
          bestT = wt;
        }
      }
    }
  }
  return bestT !== null ? Math.max(0.08, bestT - 0.04) : fallbackSec;
}
function slotForCode(code, fallbackSlot = 0) {
  if (typeof BLOCK_META === 'undefined') return fallbackSlot;
  const arr = Array.isArray(BLOCK_META) ? BLOCK_META : (BLOCK_META.blocks || []);
  const blk = arr.find((b) => b.code === code);
  return (blk && blk.slotIdx !== undefined && blk.slotIdx !== null) ? blk.slotIdx : fallbackSlot;
}





(function injectDirectorGradients() {
  const defs = document.getElementById('masterDefs');
  if (!defs) return;
  const addLG = (id, x1, y1, x2, y2, stops) => {
    const g = N('linearGradient', { id, x1, y1, x2, y2 }, defs);
    for (const [o, c, op] of stops) {
      N('stop', { offset: o, 'stop-color': c, 'stop-opacity': op === undefined ? '1' : String(op) }, g);
    }
  };
  const addRG = (id, cx, cy, r, stops) => {
    const g = N('radialGradient', { id, cx, cy, r }, defs);
    for (const [o, c, op] of stops) {
      N('stop', { offset: o, 'stop-color': c, 'stop-opacity': op === undefined ? '1' : String(op) }, g);
    }
  };

  addLG('dirSkyMonsoonDawn', '0', '0', '1', '0.35', [
    ['0%', '#F7CE86'],
    ['32%', '#B99C7B'],
    ['62%', '#384E78'],
    ['100%', '#111D3B']
  ]);
  addLG('dirSkyDuskWindow', '0', '0', '0', '1', [
    ['0%', '#182B4D'],
    ['56%', '#325377'],
    ['100%', '#C89267']
  ]);
  addLG('dirSkyColdPanic', '0', '0', '0', '1', [
    ['0%', '#060E24'],
    ['55%', '#0D1E42'],
    ['100%', '#162F5C']
  ]);
  addLG('dirSkyRainNight', '0', '0', '0', '1', [
    ['0%', '#070D20'],
    ['55%', '#101B3B'],
    ['100%', '#1B2952']
  ]);
  addLG('dirSkyClearMorning', '0', '0', '0', '1', [
    ['0%', '#18375B'],
    ['55%', '#2B5B7D'],
    ['100%', '#6EA8B8']
  ]);
  addLG('dirSkyGoldenFinale', '0', '0', '0', '1', [
    ['0%', '#1B3560'],
    ['48%', '#446E91'],
    ['82%', '#DF9F6C'],
    ['100%', '#FFE099']
  ]);
  addLG('dirCanalWaterGrad', '0', '0', '0', '1', [
    ['0%', '#1E92A8'],
    ['45%', '#32C5D6'],
    ['100%', '#18778C']
  ]);
  addLG('dirAmberLampCone', '0', '0', '0', '1', [
    ['0%', '#FFCF70', 0.50],
    ['55%', '#FFA73B', 0.19],
    ['100%', '#FFA73B', 0.0]
  ]);
  addRG('dirWarmPool', '50%', '50%', '50%', [
    ['0%', '#FFD57E', 0.55],
    ['55%', '#FF9F1C', 0.18],
    ['100%', '#0B142E', 0.0]
  ]);
  addRG('dirNeonOrangeGlow', '50%', '50%', '50%', [
    ['0%', '#FF6B2B', 0.62],
    ['50%', '#FF3B1F', 0.22],
    ['100%', '#09132C', 0.0]
  ]);

  if (!document.getElementById('s07CharDofBlur')) {
    const flt = N('filter', {
      id: 's07CharDofBlur',
      x: '-35%', y: '-35%', width: '170%', height: '170%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '5.8' }, flt);
  }
  if (!document.getElementById('s07FocusCharDyn')) {
    const fltC = N('filter', {
      id: 's07FocusCharDyn',
      x: '-35%', y: '-35%', width: '170%', height: '170%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    N('feGaussianBlur', { id: 's07FocusCharBlurNode', in: 'SourceGraphic', stdDeviation: '0' }, fltC);
  }
  if (!document.getElementById('s07FocusExtDyn')) {
    const fltE = N('filter', {
      id: 's07FocusExtDyn',
      x: '-35%', y: '-35%', width: '170%', height: '170%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    N('feGaussianBlur', { id: 's07FocusExtBlurNode', in: 'SourceGraphic', stdDeviation: '5.2' }, fltE);
  }
})();

/* ============================================================================
   UNMISTAKABLE VECTOR ICON LIBRARY & UNIFORM CARD POP HELPER (0% Ambiguity!)
============================================================================ */
function popCardUniform(el, cx, cy, lt, t0, dur = 0.42, baseOp = 0.0) {
  if (!el) return;
  const w = clamp01((lt - t0) / dur);
  if (w <= 0.001) {
    el.setAttribute('opacity', baseOp.toFixed(4));
    if (baseOp <= 0.01) {
      el.setAttribute('transform', 'translate(' + cx.toFixed(3) + ',' + (cy + 14).toFixed(3) + ') scale(0.88)');
    } else {
      el.setAttribute('transform', 'translate(' + cx.toFixed(3) + ',' + cy.toFixed(3) + ') scale(1)');
    }
    return;
  }
  if (w >= 0.999) {
    el.setAttribute('opacity', '1');
    el.setAttribute('transform', 'translate(' + cx.toFixed(3) + ',' + cy.toFixed(3) + ') scale(1)');
    return;
  }
  const ez = backOutC(w, 1.28);
  const sc = lerp(baseOp > 0.05 ? 0.95 : 0.84, 1.0, ez);
  const dy = lerp(baseOp > 0.05 ? 6 : 16, 0, ez);
  const op = lerp(baseOp, 1.0, easeOutCubic(Math.min(1, w * 1.45)));
  el.setAttribute('opacity', op.toFixed(4));
  el.setAttribute('transform', 'translate(' + cx.toFixed(3) + ',' + (cy + dy).toFixed(3) + ') scale(' + sc.toFixed(4) + ')');
}

function drawClearIcon(parent, kind, x, y, sc = 1.0, accent = '#5CE1E6') {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1' }, parent);
  const S_ATTR = { 'data-keep-facial-detail': '1', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };

  if (kind === 'router_wifi') {
    // Dual antennas + router body + LED lights + 3 concentric Wi-Fi waves
    LN('M -18 -2 L -24 -22 M 18 -2 L 24 -22', '#90E0EF', 3.6, g, S_ATTR);
    R(-28, -2, 56, 20, '#1B3668', 6, g);
    CI(-16, 8, 3.5, '#2ED598', g);
    CI(-6, 8, 3.5, '#5CE1E6', g);
    R(8, 6, 12, 4, '#FFD166', 2, g);
    PA('M -10 -12 Q 0 -21 10 -12', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.4' });
    PA('M -18 -19 Q 0 -33 18 -19', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.4' });
    CI(0, -6, 3.2, '#FFFFFF', g);
  } else if (kind === 'stopwatch') {
    R(-6, -31, 12, 5, '#FFD166', 2.5, g);
    LN('M 0 -26 L 0 -21 M 16 -19 L 21 -24', '#FFD166', 3.4, g, S_ATTR);
    CI(0, 3, 23, '#0E2045', g);
    CI(0, 3, 23, 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '4' });
    PA('M 0 3 L 0 -14 A 17 17 0 0 1 15 11 Z', accent, g, { opacity: '0.35' });
    LN('M 0 3 L 0 -11 M 0 3 L 11 8', '#FFFFFF', 3.4, g, S_ATTR);
    CI(0, 3, 3.5, '#FFD166', g);
  } else if (kind === 'customer_happy') {
    CI(-6, -9, 12, '#FDFEFE', g);
    CI(-10, -11, 2.0, '#15254E', g);
    CI(-2, -11, 2.0, '#15254E', g);
    PA('M -10 -5 Q -6 -1 -2 -5', 'none', g, { ...S_ATTR, stroke: '#15254E', 'stroke-width': '2.4' });
    PA('M -23 20 C -23 6 11 6 11 20 Z', accent, g);
    // 5-point satisfaction star on upper-right
    PA('M 17 -22 L 20 -15 L 28 -15 L 22 -10 L 24 -2 L 17 -7 L 10 -2 L 12 -10 L 6 -15 L 14 -15 Z', '#FFD166', g);
  } else if (kind === 'training_grad') {
    // Open book + Mortarboard graduation cap above
    PA('M -24 6 Q -12 2 0 8 Q 12 2 24 6 L 24 23 Q 12 19 0 25 Q -12 19 -24 23 Z', '#FDFEFE', g);
    LN('M 0 8 L 0 25', '#15254E', 2.6, g, S_ATTR);
    PA('M 0 -25 L 25 -14 L 0 -3 L -25 -14 Z', accent, g);
    PA('M -13 -10 L -13 -2 C -13 3 13 3 13 -2 L 13 -10', '#1E466E', g);
    LN('M 22 -13 L 22 -2', '#FFD166', 2.8, g, S_ATTR);
    CI(22, 0, 3.2, '#FFD166', g);
  } else if (kind === 'ai_chip') {
    // 12 gold/cyan pins around processor + dark silicon core + bold 'AI'
    [-12, 0, 12].forEach((p) => {
      LN('M ' + p + ' -28 L ' + p + ' -20 M ' + p + ' 20 L ' + p + ' 28', accent, 3.4, g, S_ATTR);
      LN('M -28 ' + p + ' L -20 ' + p + ' M 20 ' + p + ' L 28 ' + p, accent, 3.4, g, S_ATTR);
    });
    R(-20, -20, 40, 40, '#0B1D40', 8, g);
    R(-20, -20, 40, 40, 'none', 8, g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.5' });
    TX(0, 7, 'AI', 19, '#FFFFFF', g, { weight: 600, 'letter-spacing': '0.04em' });
    PA('M 20 -26 L 22 -20 L 28 -18 L 22 -16 L 20 -10 L 18 -16 L 12 -18 L 18 -20 Z', '#FFD166', g);
  } else if (kind === 'globe_digital') {
    CI(0, 2, 21, '#0E2752', g);
    CI(0, 2, 21, 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.4' });
    EL(0, 2, 10, 21, 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '2.6' });
    LN('M -20 2 L 20 2 M -17 -8 L 17 -8 M -17 12 L 17 12', accent, 2.2, g, S_ATTR);
    PA('M -13 -24 Q 0 -33 13 -24', 'none', g, { ...S_ATTR, stroke: '#FFD166', 'stroke-width': '3.2' });
    CI(0, -28, 3.2, '#FFD166', g);
  } else if (kind === 'robot_arm') {
    R(-22, 18, 44, 8, '#6C84A6', 4, g);
    PA('M -12 18 L -6 4 L 8 4 L 12 18 Z', accent, g);
    LN('M 0 4 L -12 -12 L 10 -20', '#FDFEFE', 6.5, g, S_ATTR);
    CI(0, 4, 5.5, '#FFD166', g);
    CI(-12, -12, 5.5, '#FFD166', g);
    // Precision pincer claw
    PA('M 10 -20 L 22 -26 M 10 -20 L 22 -13', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '4' });
  } else if (kind === 'cost_living') {
    // Stacked coins + rising Coral/Gold arrow + Rp badge
    EL(-10, 18, 13, 5, '#D99B26', g);
    R(-23, 10, 26, 8, '#EAB338', 2, g);
    EL(-10, 10, 13, 5, '#FFD166', g);
    R(-23, 2, 26, 8, '#EAB338', 2, g);
    EL(-10, 2, 13, 5, '#FFE599', g);
    PA('M -4 8 L 8 -8 L 15 -2 L 24 -20', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '4.5' });
    PA('M 15 -21 L 26 -22 L 25 -11 Z', accent, g);
  } else if (kind === 'wrench_manual') {
    G({ transform: 'rotate(-35)' }, g);
    R(-6, -20, 12, 40, '#9FB3C8', 4, g);
    CI(0, -21, 12, '#9FB3C8', g);
    R(-5, -29, 10, 10, '#112347', 2, g);
    CI(0, 21, 10, '#9FB3C8', g);
    CI(0, 21, 4, '#112347', g);
  } else if (kind === 'laptop_smart') {
    R(-22, -18, 44, 28, '#0D264C', 4, g);
    R(-22, -18, 44, 28, 'none', 4, g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.2' });
    PA('M -13 1 L -5 -6 L 3 -1 L 13 -11', 'none', g, { ...S_ATTR, stroke: '#2ED598', 'stroke-width': '3.6' });
    PA('M -28 11 L 28 11 L 23 18 L -23 18 Z', '#89A7C7', g);
  } else if (kind === 'workflow_3step') {
    R(-30, -10, 16, 20, '#5CE1E6', 4, g);
    R(-8, -10, 16, 20, '#FFD166', 4, g);
    R(14, -10, 16, 20, '#2ED598', 4, g);
    LN('M -13 0 L -9 0 M 9 0 L 13 0', '#FFFFFF', 3, g, S_ATTR);
    PA('M 18 0 L 21 3 L 26 -3', 'none', g, { ...S_ATTR, stroke: '#0D1E3F', 'stroke-width': '2.6' });
  } else if (kind === 'profit_coins') {
    EL(-11, 16, 12, 4.5, '#D99B26', g);
    R(-23, 8, 24, 8, '#EAB338', 2, g);
    EL(-11, 8, 12, 4.5, '#FFD166', g);
    PA('M 2 16 L 2 -4 M 12 16 L 12 -14 M 22 16 L 22 -22', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '5' });
  } else if (kind === 'funnel_4tier') {
    PA('M -24 -22 L 24 -22 L 8 2 L 8 18 L -8 18 L -8 2 Z', '#1A3A6E', g);
    PA('M -24 -22 L 24 -22 L 8 2 L 8 18 L -8 18 L -8 2 Z', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.2' });
    LN('M -18 -14 L 18 -14 M -12 -6 L 12 -6', '#FFD166', 2.8, g, S_ATTR);
    CI(0, 26, 5.5, '#2ED598', g);
  } else if (kind === 'doc_evidence') {
    // Document shifted slightly right (+4) + Magnifying glass placed cleanly on the LEFT (-16, 12) so it never crowds right-hand text!
    R(-12, -23, 34, 44, '#FDFEFE', 5, g);
    R(-5, 4, 6, 11, '#5CE1E6', 2, g);
    R(4, -3, 6, 18, '#22A6B3', 2, g);
    R(13, -11, 6, 26, '#2ED598', 2, g);
    CI(-16, 12, 10.5, '#15254E', g);
    CI(-16, 12, 10.5, 'none', g, { ...S_ATTR, stroke: '#FFD166', 'stroke-width': '3.2' });
    LN('M -23 19 L -30 26', '#FFD166', 3.8, g, S_ATTR);
  } else if (kind === 'db_single') {
    [-12, 0, 12].forEach((dy) => {
      R(-18, dy - 4, 36, 10, '#1B3F73', 3, g);
      EL(0, dy - 4, 18, 5, accent, g);
    });
    CI(16, 14, 10, '#FFD166', g);
    TX(16, 19, '1', 14, '#0E1C3D', g, { weight: 600 });
  } else if (kind === 'target_flag') {
    PA('M -22 14 A 20 20 0 0 1 18 14', 'none', g, { ...S_ATTR, stroke: '#5CE1E6', 'stroke-width': '4.5' });
    LN('M -2 14 L 8 0', '#FFD166', 3.5, g, S_ATTR);
    LN('M 14 16 L 14 -22', '#2ED598', 3.6, g, S_ATTR);
    PA('M 14 -22 L 30 -15 L 14 -8 Z', '#2ED598', g);
  } else if (kind === 'cart_cross') {
    R(-20, -14, 40, 28, '#344973', 6, g);
    PA('M -9 -14 C -9 -24 9 -24 9 -14', 'none', g, { ...S_ATTR, stroke: '#9BB4D6', 'stroke-width': '3.4' });
    LN('M -24 -18 L 24 18 M 24 -18 L -24 18', '#FF4D6D', 4.8, g, S_ATTR);
  } else if (kind === 'radar_eye') {
    PA('M -25 0 Q 0 -18 25 0 Q 0 18 -25 0 Z', '#0E244D', g);
    PA('M -25 0 Q 0 -18 25 0 Q 0 18 -25 0 Z', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.4' });
    CI(0, 0, 8.5, accent, g);
    CI(0, 0, 3.5, '#091530', g);
  } else if (kind === 'split_docs') {
    R(-25, -20, 22, 30, '#FF6B8B', 4, g, { transform: 'rotate(-10 -14 -5)' });
    R(3, -16, 22, 30, '#FFD166', 4, g, { transform: 'rotate(10 14 -1)' });
    TX(-14, 0, 'A', 13, '#0E1C3D', g, { weight: 600 });
    TX(14, 4, 'B', 13, '#0E1C3D', g, { weight: 600 });
    LN('M -6 18 L 6 -16', '#FFFFFF', 2.8, g, S_ATTR);
  } else if (kind === 'scope_shield') {
    PA('M 0 -24 L 21 -15 L 21 2 C 21 15 11 22 0 26 C -11 22 -21 15 -21 2 L -21 -15 Z', '#17376B', g);
    PA('M 0 -24 L 21 -15 L 21 2 C 21 15 11 22 0 26 C -11 22 -21 15 -21 2 L -21 -15 Z', 'none', g, { ...S_ATTR, stroke: accent, 'stroke-width': '3.4' });
    PA('M -7 1 L -2 6 L 9 -6', 'none', g, { ...S_ATTR, stroke: '#FFD166', 'stroke-width': '3.8' });
  }
  return g;
}

function applyAlpineJacket(charObj, withPack = false) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const jacketFrontG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) tEl.insertBefore(jacketFrontG, frontRef);
  else tEl.appendChild(jacketFrontG);

  PA('M -46 -142 C -58 -134 -62 -96 -65 -44 L -68 6 C -32 15 32 15 68 6 L 62 -44 C 59 -96 55 -134 44 -142 Z', '#17546B', jacketFrontG);
  PA('M -22 -146 L 26 -146 L 30 -122 L -18 -122 Z', KK.AMBER_HOT, jacketFrontG);
  R(4, -142, 8, 148, KK.GOLD_WARM, 4, jacketFrontG);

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
  });
  return { jacketFrontG };
}

function drawFiveSteppingStones(uiParent, activeStep = 0, doneThrough = 0) {
  const wrap = G({ transform: 'translate(68, 48)', 'data-is-char': '1' }, uiParent);
  R(-16, -20, 226, 40, 'rgba(10, 20, 46, 0.62)', 20, wrap);
  for (let i = 1; i <= 5; i++) {
    const cx = (i - 1) * 44 + 10;
    const isAct = i === activeStep;
    const isDone = i <= doneThrough && !isAct;
    const col = isAct ? KK.GOLD_WARM : (isDone ? KK.MINT_VIVID : 'rgba(255,255,255,0.22)');
    if (i < 5) {
      R(cx + 12, -2, 20, 4, i <= doneThrough ? KK.MINT_VIVID : 'rgba(255,255,255,0.15)', 2, wrap);
    }
    R(cx - 13, -11, 26, 22, col, 9, wrap);
    TX(cx, 5, String(i), 13, isAct || isDone ? '#0D1B3E' : '#DCE8F8', wrap, { weight: 600 });
  }
  return wrap;
}

function drawMotifMug(parent, x, y, sc = 1.0, mode = 'warmSteam', stageStartT = 0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1' }, parent);
  EL(0, 22, 28, 7, 'rgba(5,10,25,0.34)', g);
  PA('M 18 -4 C 31 -4 31 16 18 16', 'none', g, { 'data-keep-facial-detail': '1', stroke: mode === 'coldDead' ? '#6D7A96' : '#F6F1E7', 'stroke-width': '5.5', 'stroke-linecap': 'round' });
  R(-21, -14, 42, 34, mode === 'coldDead' ? '#7B88A3' : '#FAF5EC', 8, g);
  R(-21, 8, 42, 12, mode === 'coldDead' ? '#5B6782' : '#D99B5E', 5, g);
  EL(0, -12, 17, 5, mode === 'freshTea' ? '#C97A2B' : '#3A2316', g);

  if (mode === 'warmSteam' || mode === 'freshTea') {
    fxSteamWisps(g, 0, -20, stageStartT, stageStartT + 38.0, 'rgba(255,248,230,0.68)', 0.58);
  } else if (mode === 'tremble') {
    const r1 = EL(0, -12, 8, 2.4, 'none', g, { 'data-keep-facial-detail': '1', stroke: '#FF9F68', 'stroke-width': '1.8' });
    const r2 = EL(0, -12, 13, 3.8, 'none', g, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.4' });
    ANIM((t) => {
      const cyc = ((t - stageStartT) * 3.2) % 1;
      r1.setAttribute('rx', (4 + cyc * 11).toFixed(1));
      r1.setAttribute('opacity', (1 - cyc).toFixed(2));
      const cyc2 = ((t - stageStartT) * 3.2 + 0.5) % 1;
      r2.setAttribute('rx', (4 + cyc2 * 12).toFixed(1));
      r2.setAttribute('opacity', (0.85 * (1 - cyc2)).toFixed(2));
    });
  }
  return g;
}

function drawDirectorClock(parent, x, y, r, mode = 'panic', stageStartT = 0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', 'data-is-char': '1' }, parent);
  CI(0, 6, r + 4, 'rgba(4,9,24,0.38)', g);
  CI(0, 0, r, mode === 'panic' ? '#132347' : '#1E355E', g);
  CI(0, 0, r - 7, '#F5F7FB', g);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = Math.cos(a) * (r - 16), y1 = Math.sin(a) * (r - 16);
    const x2 = Math.cos(a) * (r - 10), y2 = Math.sin(a) * (r - 10);
    LN('M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1), '#1F2855', i % 3 === 0 ? 3.2 : 1.8, g);
  }
  const hourH = G({}, g);
  R(-2.8, -(r * 0.44), 5.6, r * 0.44, '#1F2855', 2.8, hourH);
  const minH = G({}, g);
  R(-2.2, -(r * 0.66), 4.4, r * 0.66, '#2796A3', 2.2, minH);
  const secH = G({}, g);
  R(-1.6, -(r * 0.74), 3.2, r * 0.84, mode === 'panic' ? KK.CORAL_CRISIS : KK.GOLD_WARM, 1.6, secH);
  CI(0, 0, 5, mode === 'panic' ? KK.CORAL_CRISIS : '#1F2855', g);

  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    const sp = mode === 'panic' ? 210 : 30;
    hourH.setAttribute('transform', 'rotate(' + (305 + lt * 2).toFixed(1) + ')');
    minH.setAttribute('transform', 'rotate(' + (52 + lt * (sp * 0.08)).toFixed(1) + ')');
    secH.setAttribute('transform', 'rotate(' + (lt * sp).toFixed(1) + ')');
  });
  return g;
}

function drawRainStreaks(parent, x, y, w, h, count, stageStartT) {
  const cpId = 'rainClip_' + Math.round(x) + '_' + Math.round(stageStartT);
  const defs = document.getElementById('masterDefs');
  if (defs) {
    const cp = N('clipPath', { id: cpId }, defs);
    N('rect', { x: String(x), y: String(y), width: String(w), height: String(h), rx: '12' }, cp);
  }
  const host = G(defs ? { 'clip-path': 'url(#' + cpId + ')', 'data-is-char': '1' } : { 'data-is-char': '1' }, parent);
  const drops = [];
  for (let i = 0; i < count; i++) {
    const bx = x + ((i * 97) % w);
    const by = y + ((i * 61) % h);
    const len = 26 + (i % 4) * 14;
    const ln = LN('M 0 0 L -9 ' + len, 'rgba(165, 216, 255, 0.34)', 2.0, host);
    drops.push({ ln, bx, by, sp: 240 + (i % 5) * 45 });
  }
  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    for (const d of drops) {
      const cy = y + ((d.by - y + lt * d.sp) % (h + 50)) - 25;
      const cx = d.bx - ((cy - y) * 0.16);
      d.ln.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ')');
    }
  });
  return host;
}


function applySogtmHikerOutfit(charObj, palette = 'raka', withPack = true) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return;
  const tEl = charObj.torso.el;
  const PALS = {
    raka:  { jMain: '#17546B', jRear: '#124254', jFront: '#267F9E', collar: KK.AMBER_HOT, zip: KK.GOLD_WARM, pack: '#C93B4B', packTop: '#22A6B3', boot: '#142645' },
    nadia: { jMain: '#1D7874', jRear: '#145956', jFront: '#289691', collar: '#FF7B54',    zip: '#FFE099',    pack: '#E06D53', packTop: '#FFD166', boot: '#162947' },
    boss:  { jMain: '#233D6B', jRear: '#182B4D', jFront: '#31528C', collar: KK.GOLD_WARM, zip: '#5CE1E6',    pack: '#2A7B6F', packTop: '#E5A458', boot: '#12203B' }
  };
  const pal = PALS[palette] || PALS.raka;

  if (withPack) {
    const packBackG = G({ transform: 'translate(-54, -138)' }, null);
    tEl.insertBefore(packBackG, tEl.firstChild);
    R(-28, -24, 68, 22, pal.packTop, 11, packBackG);
    CI(-24, -13, 8, '#FFF3B0', packBackG);
    R(-35, -5, 80, 120, pal.pack, 20, packBackG);
    PA('M -35 14 C -35 -18 45 -18 45 14 L 41 26 L -31 26 Z', KK.GOLD_WARM, packBackG);
    const packRightPeek = G({ transform: 'translate(48, -132)' }, null);
    tEl.insertBefore(packRightPeek, tEl.firstChild);
    R(-12, -4, 32, 106, pal.pack, 14, packRightPeek);
  }

  const jacketG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) tEl.insertBefore(jacketG, frontRef);
  else tEl.appendChild(jacketG);

  PA('M -46 -144 C -58 -136 -62 -98 -68 -46 L -76 8 C -36 18 36 18 76 8 L 68 -46 C 62 -98 58 -136 46 -144 Z', pal.jMain, jacketG);
  PA('M -24 -146 L 26 -146 L 30 -122 L -20 -122 Z', pal.collar, jacketG);
  R(-3, -142, 7, 148, pal.zip, 3.5, jacketG);
  if (withPack) {
    PA('M -36 -140 L -21 -140 L -15 -24 L -30 -24 Z', '#0E1C3D', jacketG);
    PA('M 21 -140 L 36 -140 L 30 -24 L 15 -24 Z', '#0E1C3D', jacketG);
    R(-24, -84, 48, 9, '#0E1C3D', 4, jacketG);
    R(-6, -86, 12, 13, KK.GOLD_WARM, 3, jacketG);
  }

  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? pal.jRear : pal.jFront;
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? pal.jRear : pal.jFront;
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
    const hNode = idx === 0 ? (charObj.Rhand && charObj.Rhand.el) : (charObj.Lhand && charObj.Lhand.el);
    const cuffR = N('rect', { x: '-21', y: '39', width: '42', height: '14', rx: '7', fill: pal.collar }, null);
    if (hNode && hNode.parentNode === forePart.el) forePart.el.insertBefore(cuffR, hNode);
  });

  [charObj.Rfoot, charObj.Lfoot].forEach((ft) => {
    if (!ft || !ft.el) return;
    ft.el.querySelectorAll('path').forEach((p) => p.setAttribute('fill', pal.boot));
    R(-30, 8, 60, 6, pal.collar, 3, ft.el);
  });
}

function drawOperatorStation(parent, x, y, sc, state = 'stressed', stageStartT = 0, gender = 'm', exprOverride = null) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1' }, parent);
  if (state === 'engaged') {
    EL(0, -135, 175, 135, 'url(#dirWarmPool)', g);
  }
  R(-62, -235, 124, 155, state === 'engaged' ? '#1E4E68' : '#15203D', 24, g);

  // Layer 1 (STRICTLY UNDERNEATH Desk): Genuine SOGTM Character legs tucked 100% behind full-height desk!
  const charUnderDeskLayer = G({}, g);
  const roleName = gender === 'f' ? 'nadia' : 'raka';
  const targetExpr = exprOverride || (state === 'engaged' ? 'happy' : (state === 'stressed' ? 'sad' : 'poker'));
  const staff = mkChar(charUnderDeskLayer, 0, 58, 0.72, roleName, state === 'engaged' ? 1 : (gender === 'f' ? 1 : -1), 'idle', targetExpr, false);
  staff.customRig = true;
  if (staff.floorShadow) staff.floorShadow.setAttribute('display', 'none');
  [staff.Lthigh, staff.Rthigh].forEach((th) => {
    if (th) { th.sy = 0.52; th.apply(); }
  });

  if (staff.faces) {
    ['normal', 'happy', 'poker', 'sad', 'angry'].forEach((k) => {
      if (staff.faces[k]) staff.faces[k].setAttribute('opacity', k === targetExpr ? '1' : '0');
    });
  }

  const swMain = state === 'engaged' ? '#1D8A7E' : (state === 'stressed' ? '#3B4D75' : '#263659');
  const swDark = state === 'engaged' ? '#156960' : (state === 'stressed' ? '#2B3959' : '#1C2844');
  const tEl = staff.torso.el;
  const swOverlay = G({}, null);
  const fRef = (staff.Larm && staff.Larm.el && staff.Larm.el.parentNode === tEl) ? staff.Larm.el : staff.head.el;
  if (fRef) tEl.insertBefore(swOverlay, fRef);
  PA('M -46 -144 C -58 -136 -62 -98 -68 -46 L -76 8 C -36 18 36 18 76 8 L 68 -46 C 62 -98 58 -136 46 -144 Z', swMain, swOverlay);
  PA('M -16 -144 L 16 -144 C 8 -126 -8 -126 -16 -144 Z', '#FDFEFE', swOverlay);

  [staff.Rarm, staff.Larm, staff.Rfore, staff.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const c = (idx % 2 === 0) ? swDark : swMain;
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if ((staff.Lhand && staff.Lhand.el.contains(p)) || (staff.Rhand && staff.Rhand.el.contains(p))) return;
      p.setAttribute('fill', c);
    });
    if (idx >= 2) {
      const hNode = idx === 2 ? (staff.Rhand && staff.Rhand.el) : (staff.Lhand && staff.Lhand.el);
      const cuffR = N('rect', { x: '-21', y: '39', width: '42', height: '14', rx: '7', fill: swDark }, null);
      if (hNode && hNode.parentNode === part.el) part.el.insertBefore(cuffR, hNode);
    }
  });

  // Layer 2 (ABOVE Operator Legs): Floor-length office desk panel completely covering all seated legs!
  const deskFrontLayer = G({}, g);
  EL(0, 92, 126, 13, 'rgba(3, 7, 18, 0.62)', deskFrontLayer);
  R(-110, -80, 220, 172, '#121E3D', 6, deskFrontLayer);
  R(-114, -80, 14, 174, '#1B2D57', 4, deskFrontLayer);
  R(100, -80, 14, 174, '#1B2D57', 4, deskFrontLayer);
  R(-120, -96, 240, 16, '#283F70', 6, deskFrontLayer);

  const monX = 58;
  R(monX - 34, -162, 68, 52, state === 'engaged' ? '#2ED598' : (state === 'stressed' ? '#FF4D6D' : '#2C3F66'), 7, deskFrontLayer);
  R(monX - 6, -110, 12, 14, '#1B2C52', 2, deskFrontLayer);

  if (state === 'stressed') {
    for (let k = 0; k < 5; k++) {
      R(-100 + (k % 2) * 3, -106 - k * 8, 38, 6, k % 2 === 0 ? '#FF6B8B' : '#FFD166', 2, deskFrontLayer);
    }
    drawMotifMug(deskFrontLayer, -38, -110, 0.58, 'coldDead', stageStartT);
  } else if (state === 'engaged') {
    drawMotifMug(deskFrontLayer, -56, -110, 0.58, 'warmSteam', stageStartT);
  }

  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    const br = Math.sin(lt * 1.35 + x * 0.01);
    if (state === 'engaged') {
      staff.root.y = 0; staff.root.apply();
      staff.torso.ty = -192 - br * 1.2; staff.torso.r = 1.5; staff.torso.apply();
      staff.head.r = -1.2 + br * 0.8; staff.head.apply();
      staff.Larm.r = -32 + Math.sin(lt * 2.6) * 2.8; staff.Larm.apply();
      staff.Lfore.r = -44; staff.Lfore.apply();
      staff.Rarm.r = -24 - Math.sin(lt * 2.6) * 2.8; staff.Rarm.apply();
      staff.Rfore.r = -38; staff.Rfore.apply();
    } else if (state === 'stressed') {
      staff.root.y = 14 + br * 1.2; staff.root.apply();
      staff.torso.ty = -192; staff.torso.r = 3.5 + br * 0.6; staff.torso.apply();
      staff.head.r = 4.2 + br * 0.8; staff.head.apply();
      staff.Larm.r = -118 + br * 1.4; staff.Larm.apply();
      staff.Lfore.r = -76; staff.Lfore.apply();
      staff.Rarm.r = 16; staff.Rarm.apply();
      staff.Rfore.r = -20; staff.Rfore.apply();
    } else {
      staff.root.y = 8; staff.root.apply();
      staff.torso.ty = -192; staff.torso.r = 2; staff.torso.apply();
      staff.head.r = 3; staff.head.apply();
      staff.Larm.r = 14; staff.Larm.apply();
      staff.Lfore.r = -18; staff.Lfore.apply();
      staff.Rarm.r = -14; staff.Rarm.apply();
      staff.Rfore.r = -18; staff.Rfore.apply();
    }
  });
  return g;
}


function drawBroadsheetNewspaper(parent, sc = 1.0, showBackSheet = true) {
  const g = G({ transform: 'scale(' + sc + ')', 'data-is-char': '1' }, parent);
  if (showBackSheet) {
    R(-70, -49, 138, 98, '#DED5C3', 6, g, { transform: 'translate(-5, 4) rotate(-5)' });
  }
  // Crisp ivory newsprint front page (0% harsh stroke!)
  R(-68, -48, 136, 96, '#FAF6ED', 6, g);
  // Classic top masthead bar
  R(-62, -42, 124, 17, '#15254E', 3.5, g);
  CI(-52, -33.5, 3.6, '#FF5D3B', g);
  TX(5, -29.5, 'SURAT KABAR PASAR', 9.2, '#FFFFFF', g, { weight: 600, 'letter-spacing': '0.05em' });
  // Breaking headline strip
  R(-62, -21, 124, 18, '#FFE8D6', 3, g);
  TX(0, -8, 'AKTIVASI 24 JAM!', 12.2, '#D9381E', g, { weight: 600, 'letter-spacing': '0.03em' });
  // Left column photo box with Wi-Fi router & lightning bolt
  R(-62, 1, 52, 40, '#17366B', 4, g);
  LN('M -46 24 L -50 12 M -26 24 L -22 12', '#90E0EF', 2.0, g);
  R(-52, 24, 32, 11, '#22A6B3', 3, g);
  CI(-44, 29.5, 2.0, '#2ED598', g);
  CI(-37, 29.5, 2.0, '#FFD166', g);
  PA('M -34 6 L -41 17 L -35 17 L -39 26 L -29 14 L -35 14 Z', '#FFD166', g);
  // Right column newsprint article lines
  R(-4, 2, 66, 6, '#283B66', 2, g);
  R(-4, 12, 62, 4.5, '#8C9AB0', 2, g);
  R(-4, 20, 66, 4.5, '#8C9AB0', 2, g);
  R(-4, 28, 56, 4.5, '#8C9AB0', 2, g);
  R(-4, 36, 48, 4.5, '#A5B2C4', 2, g);
  return g;
}

function applyCasualUserOutfit(charObj, theme = 'coral') {
  if (!charObj || !charObj.torso || !charObj.torso.el) return;
  const PALS = {
    coral:   { main: '#D95D4E', rear: '#B54639', front: '#E67365', collar: '#FFF8EE', cuff: '#1F2855' },
    urban:   { main: '#1E6F8C', rear: '#155269', front: '#2987A8', collar: '#FFD166', cuff: '#15254E' },
    emerald: { main: '#1D8A73', rear: '#146654', front: '#26A389', collar: '#FDFEFE', cuff: '#15254E' }
  };
  const pal = PALS[theme] || PALS.coral;
  const tEl = charObj.torso.el;
  const topG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) tEl.insertBefore(topG, frontRef);
  else tEl.appendChild(topG);

  PA('M -46 -144 C -58 -136 -62 -98 -68 -46 L -76 8 C -36 18 36 18 76 8 L 68 -46 C 62 -98 58 -136 46 -144 Z', pal.main, topG);
  PA('M -18 -144 L 18 -144 L 0 -118 Z', pal.collar, topG);

  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? pal.rear : pal.front;
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? pal.rear : pal.front;
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
    const hNode = idx === 0 ? (charObj.Rhand && charObj.Rhand.el) : (charObj.Lhand && charObj.Lhand.el);
    const cuffR = N('rect', { x: '-21', y: '39', width: '42', height: '13', rx: '6.5', fill: pal.cuff }, null);
    if (hNode && hNode.parentNode === forePart.el) forePart.el.insertBefore(cuffR, hNode);
  });
}


function drawSixSteppingStones(uiParent, activeStep = 0, doneThrough = 0, labelTxt = '', stageB = null, tInLocal = 0.75, tOutLocal = 4.10) {
  const wrap = G({
    transform: 'translate(58, 46)',
    opacity: stageB !== null ? '0' : '1',
    'data-self-tf': '1',
    'data-is-char': '1'
  }, uiParent);
  R(-22, -22, 286, 44, 'rgba(10, 20, 46, 0.78)', 22, wrap);
  for (let i = 1; i <= 6; i++) {
    const cx = (i - 1) * 44 + 10;
    const isAct = i === activeStep;
    const isDone = i <= doneThrough && !isAct;
    const col = isAct ? KK.GOLD_WARM : (isDone ? KK.MINT_VIVID : 'rgba(255,255,255,0.20)');
    if (i < 6) {
      R(cx + 12, -2, 20, 4, i <= doneThrough ? KK.MINT_VIVID : 'rgba(255,255,255,0.14)', 2, wrap);
    }
    R(cx - 13, -12, 26, 24, col, 9, wrap);
    TX(cx, 6, String(i), 13.5, isAct || isDone ? '#0D1B3E' : '#DCE8F8', wrap, { weight: 700 });
  }
  if (labelTxt) {
    TX(-10, 38, labelTxt, 13.5, KK.GOLD_WARM, wrap, { weight: 600, anchor: 'start' });
  }
  if (stageB !== null) {
    ANIM((t) => {
      const lt = t - stageB;
      if (lt < tInLocal - 0.05 || lt > tOutLocal + 0.45) {
        wrap.setAttribute('opacity', '0');
        return;
      }
      const uIn = appleSCurve((lt - tInLocal) / 0.42);
      const uOut = lt > tOutLocal ? easeInOutCubic(clamp01((lt - tOutLocal) / 0.38)) : 0;
      const op = clamp01(uIn * (1 - uOut));
      const dy = (1 - uIn) * -16 - uOut * 14;
      const sc = (0.94 + 0.06 * uIn) * (1 - 0.04 * uOut);
      wrap.setAttribute('opacity', op.toFixed(4));
      wrap.setAttribute('transform', 'translate(58,' + (46 + dy).toFixed(3) + ') scale(' + sc.toFixed(4) + ')');
    });
  }
  return wrap;
}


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


/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (GOLDEN STANDARD LU 2 ARCHITECTURE)
   PART 2: BLOCKS B07 .. B12 + CUSTOM_TRANS_MODES + SMOOTH 2-KEYFRAME STAGE KEYS
============================================================================ */

/* ============================================================================
   SLOT 6 · B07 (16.667s) — LANGKAH 5: MEJA ARSITEK TOP-DOWN 1 HALAMAN (8 BAGIAN)
============================================================================ */
(function buildB07() {
  const S = 6 * SLOT_STRIDE;
  const st = createStage('b07_langkah5_satu_halaman_delapan', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 5, 4, 'Langkah 5 • Rangkuman 1 Halaman', S, 0.72, 4.10);

  const actDesk = G({}, st.hero);
  R(-320, -220, 2560, 1520, '#6B4224', 0, actDesk);
  for (let i = 0; i < 10; i++) R(-320, i * 132, 2560, 4, 'rgba(35, 18, 6, 0.24)', 0, actDesk);
  PA('M 220 -120 L 1540 -120 L 1900 1140 L 580 1140 Z', 'rgba(255, 232, 175, 0.16)', actDesk);
  PA('M -80 -120 L 110 -120 L 420 1140 L 230 1140 Z', 'rgba(255, 232, 175, 0.08)', actDesk);

  const tSquare = G({ transform: 'translate(148, 455)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  R(-22, -225, 44, 450, '#C98A55', 10, tSquare);
  R(22, -16, 108, 32, '#FFD166', 6, tSquare);

  const mug7 = G({ transform: 'translate(1735, 335)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  CI(8, 12, 56, 'rgba(20, 10, 4, 0.30)', mug7);
  CI(0, 0, 52, '#FAF5EC', mug7);
  CI(0, 0, 34, '#B86824', mug7);
  fxSteamWisps(mug7, 0, -10, S + 0.5, S + 16.8, 'rgba(255,250,235,0.72)', 0.68);

  const masterPage = G({ transform: 'translate(960, 446)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  R(-546, -306, 1092, 612, 'rgba(15, 25, 48, 0.32)', 26, masterPage);
  R(-538, -314, 1076, 608, 'url(#lu3VellumGlow)', 24, masterPage);

  const pageHeader = G({ opacity: '0' }, masterPage);
  R(-510, -288, 1020, 52, '#122248', 14, pageHeader);
  CI(-474, -262, 9, '#FFD166', pageHeader);
  CI(-448, -262, 9, '#2ED598', pageHeader);
  TX(16, -255, 'CETAK BIRU KEBUTUHAN PERBAIKAN • RANGKUMAN 1 HALAMAN (8 BAGIAN)', 17.5, '#FFFFFF', pageHeader, { weight: 700 });

  const tileSpecs = [
    { colIdx: 0, rowIdx: 0, n: '01', t0: 2.15,  col: '#22A6B3', ic: 'radar_eye',      lbl: 'Tren & Alasan',      sub: 'Latar bukti awal' },
    { colIdx: 1, rowIdx: 0, n: '02', t0: 3.85,  col: '#FF6B8B', ic: 'split_docs',     lbl: 'Kesenjangan',        sub: 'Selisih 3 sisi' },
    { colIdx: 2, rowIdx: 0, n: '03', t0: 5.45,  col: '#178F68', ic: 'workflow_3step', lbl: 'Kebutuhan',          sub: 'Rumus 5 unsur hasil' },
    { colIdx: 3, rowIdx: 0, n: '04', t0: 7.10,  col: '#1B6CA8', ic: 'target_flag',    lbl: 'Indikator & Target', sub: '6 hari → 3 hari' },
    { colIdx: 0, rowIdx: 1, n: '05', t0: 8.75,  col: '#D98A26', ic: 'globe_digital',  lbl: 'Uji Coba',           sub: '2 kota • ambang ≤4h' },
    { colIdx: 1, rowIdx: 1, n: '06', t0: 10.40, col: '#22A6B3', ic: 'scope_shield',   lbl: 'Risiko & Pihak',     sub: 'Mitigasi & kuadran' },
    { colIdx: 2, rowIdx: 1, n: '07', t0: 12.05, col: '#178F68', ic: 'wrench_manual',  lbl: 'Keputusan Sendiri',  sub: 'Dalam kendali tim' },
    { colIdx: 3, rowIdx: 1, n: '08', t0: 13.65, col: '#B85D1E', ic: 'doc_evidence',   lbl: 'Persetujuan Atasan', sub: 'Anggaran & jam latih' }
  ].map((ts) => {
    const tx = -381 + ts.colIdx * 254;
    const ty = -104 + ts.rowIdx * 228;
    const startX = tx + (ts.colIdx < 2 ? -65 : 65);
    const startY = ty + (ts.rowIdx === 0 ? -44 : 44);
    const tg = G({ transform: `translate(${startX},${startY})`, opacity: '0' }, masterPage);
    R(-115, -94, 230, 188, '#EEF4FA', 16, tg, { 'data-bg-fixed': '1' });

    const innerSeq = G({}, tg);
    const badgeG = G({ opacity: '0' }, innerSeq);
    R(-98, -74, 40, 25, ts.col, 8, badgeG);
    TX(-78, -56, ts.n, 13.5, '#FFFFFF', badgeG, { weight: 700 });
    const iconG = G({ opacity: '0' }, innerSeq);
    CI(0, -22, 32, '#122248', iconG);
    drawClearIcon(iconG, ts.ic, 0, -22, 0.86, '#FFD166');
    const titleG = G({ opacity: '0' }, innerSeq);
    TX(0, 40, ts.lbl, 17, '#122248', titleG, { weight: 700 });
    const subG = G({ opacity: '0' }, innerSeq);
    TX(0, 68, ts.sub, 13, '#4A6285', subG, { weight: 500 });

    return { ts, tg, innerSeq, tx, ty, startX, startY };
  });

  const tdRaka7  = drawTopDownActor(actDesk, 960, 856, 0.96, 'raka', 0);
  const tdNadia7 = drawTopDownActor(actDesk, 1735, 625, 0.86, 'nadia', -90);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    applyActCam(actDesk, [
      [0.0,  960, 495, 0.96],
      [1.1,  960, 468, 1.00],
      [16.5, 960, 468, 1.08]
    ], lt, 1);

    popCardUniform(tSquare, 148, 455, lt, 0.25, 0.42, 0.0);
    popCardUniform(mug7, 1735, 335, lt, 0.35, 0.42, 0.0);
    popCardUniform(masterPage, 960, 446, lt, 0.38, 0.52, 0.0);
    pageHeader.setAttribute('opacity', easeOutCubic(clamp01((lt - 0.58) / 0.32)).toFixed(3));

    let activeCol = 1.5;
    tileSpecs.forEach(({ ts, tg, innerSeq, tx, ty, startX, startY }) => {
      if (lt >= ts.t0) activeCol = ts.colIdx;
      const u = easeInOutCubic(clamp01((lt - ts.t0) / 0.54));
      const baseOp = clamp01((lt - ts.t0) / 0.24);
      tg.setAttribute('opacity', baseOp.toFixed(3));
      tg.setAttribute('transform', `translate(${lerp(startX, tx, u).toFixed(2)},${lerp(startY, ty, u).toFixed(2)}) scale(${lerp(0.88, 1.0, u).toFixed(4)})`);
      revealSeqChildren(innerSeq, lt, ts.t0 + 0.08, 0.11, 0.28);
    });

    const aimDeg = (activeCol - 1.5) * 8.5;
    tdRaka7.setPose(960 + (activeCol - 1.5) * 34, 856, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.25);
    tdNadia7.setPose(1735, 625, -90 + Math.sin(lt * 1.9) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
  });
})();

/* ============================================================================
   SLOT 7 · B08 (14.767s) — KORIDOR 2 RUANG KERJA WEWENANG & LUP KALIMAT PEMBUKA
============================================================================ */
(function buildB08() {
  const S = 7 * SLOT_STRIDE;
  const st = createStage('b08_keputusan_dan_kalimat_pembuka', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 5, 4, 'Langkah 5 • Pemisahan & Kalimat Keputusan', S, 0.45, 3.65);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 8A (0.00..10.28s): TWO-ZONE AUTHORITY SPLIT
  // =========================================================================
  const actSplit = G({}, st.hero);

  // Left Room: Ruang Kerja Tim (x = 95..915)
  R(95, 178, 820, 630, '#0E3339', 24, actSplit);
  const leftHdr8a = G({ transform: 'translate(505, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit);
  R(-310, -21, 620, 42, '#178F68', 21, leftHdr8a);
  TX(0, 6, 'RUANG TIM • PUTUSKAN SENDIRI ✓', 15.5, '#FFFFFF', leftHdr8a, { weight: 700 });

  const selfCard1 = G({ transform: 'translate(505, 292)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#13444A', 16, selfCard1, { 'data-bg-fixed': '1' });
  const selfSeq1 = G({}, selfCard1);
  const s1Ic = G({ opacity: '0' }, selfSeq1);
  drawClearIcon(s1Ic, 'training_grad', -176, 0, 0.78, '#2ED598');
  const s1Tx = G({ opacity: '0' }, selfSeq1);
  TX(20, -6, '1. Urutan Materi Pelatihan ✓', 17.5, '#FFFFFF', s1Tx, { weight: 700 });
  TX(20, 19, 'Diatur langsung oleh tim fungsi', 13, '#BCEEFF', s1Tx, { weight: 500 });

  const selfCard2 = G({ transform: 'translate(505, 384)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#13444A', 16, selfCard2, { 'data-bg-fixed': '1' });
  const selfSeq2 = G({}, selfCard2);
  const s2Ic = G({ opacity: '0' }, selfSeq2);
  drawClearIcon(s2Ic, 'stopwatch', -176, 0, 0.78, '#5CE1E6');
  const s2Tx = G({ opacity: '0' }, selfSeq2);
  TX(20, -6, '2. Jadwal Pelaksanaan Uji Coba ✓', 17.5, '#FFFFFF', s2Tx, { weight: 700 });
  TX(20, 19, 'Langsung jalan tanpa rapat direksi', 13, '#BCEEFF', s2Tx, { weight: 500 });

  const selfStamp = G({ transform: 'translate(505, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-155, -18, 310, 36, '#178F68', 18, selfStamp);
  TX(0, 6, 'WEWENANG PENUH TIM ✓', 13, '#FFD166', selfStamp, { weight: 700 });

  const raka8a = mkDirActor(actSplit, 225, 808, 0.66, 'raka',    1,  { architect: true });
  const tech8a = mkDirActor(actSplit, 805, 814, 0.64, 'teknisi', -1);

  // Center Brass Partition Pillar
  R(948, 168, 24, 640, '#FFD166', 12, actSplit);

  // Right Room: Ruang Pimpinan (x = 1005..1825)
  R(1005, 178, 820, 630, '#1A2246', 24, actSplit);
  const rightHdr8a = G({ transform: 'translate(1415, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit);
  R(-310, -21, 620, 42, '#8C5A1B', 21, rightHdr8a);
  TX(0, 6, 'RUANG PIMPINAN • PERLU PERSETUJUAN', 15.5, '#FFE8B3', rightHdr8a, { weight: 700 });

  const askCard1 = G({ transform: 'translate(1415, 292)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#25305E', 16, askCard1, { 'data-bg-fixed': '1' });
  const askSeq1 = G({}, askCard1);
  const a1Ic = G({ opacity: '0' }, askSeq1);
  drawClearIcon(a1Ic, 'ai_chip', -176, 0, 0.78, '#FFD166');
  const a1Tx = G({ opacity: '0' }, askSeq1);
  TX(20, -6, '1. Anggaran Asisten Virtual', 17.5, '#FFFFFF', a1Tx, { weight: 700 });
  TX(20, 19, 'Investasi lintas fungsi & sistem baru', 13, '#DCE8FF', a1Tx, { weight: 500 });

  const askCard2 = G({ transform: 'translate(1415, 384)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#25305E', 16, askCard2, { 'data-bg-fixed': '1' });
  const askSeq2 = G({}, askCard2);
  const a2Ic = G({ opacity: '0' }, askSeq2);
  drawClearIcon(a2Ic, 'profit_coins', -176, 0, 0.78, '#FFD166');
  const a2Tx = G({ opacity: '0' }, askSeq2);
  TX(20, -6, '2. Tambahan Jam Pelatihan', 17.5, '#FFFFFF', a2Tx, { weight: 700 });
  TX(20, 19, 'Alokasi jam kerja lintas departemen', 13, '#DCE8FF', a2Tx, { weight: 500 });

  const askStamp = G({ transform: 'translate(1415, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-162, -18, 324, 36, '#8C5A1B', 18, askStamp);
  TX(0, 6, 'AJUKAN PERSETUJUAN ATASAN ✓', 13, '#FFE8B3', askStamp, { weight: 700 });

  const nadia8a = mkDirActor(actSplit, 1135, 808, 0.66, 'nadia', 1);
  const underBossDesk8a = G({}, actSplit);
  const bossSeat8a = mkDirActor(underBossDesk8a, 1685, 764, 0.66, 'boss_m', -1, { seated: true, glasses: false });
  drawFullFrontDesk(actSplit, 1665, 808, 240, 112, KK.WOOD_WARM, '#122248');

  // =========================================================================
  // ACT 8B (10.28..14.767s): TOP-OF-PAGE DECISION SENTENCE + MAGNIFYING LOUPE
  // =========================================================================
  const actLoupe = G({ opacity: '0' }, st.hero);

  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Buka Langsung dengan Keputusan yang Diminta',
    titleSize: 27, highlights: ['Keputusan', 'Diminta'],
    tIn: wordLt('B08', 'buka', 11.45), tOut: wordLt('B08', 'menebak', 14.10)
  }, S);

  const doc8b = G({ transform: 'translate(960, 468)', opacity: '0', 'data-self-tf': '1' }, actLoupe);
  R(-500, -242, 1000, 484, 'url(#lu3VellumGlow)', 26, doc8b);

  const loupeFocus = G({ transform: 'translate(0, -60)', opacity: '0', 'data-self-tf': '1' }, doc8b);
  R(-468, -142, 936, 224, '#0E3D3E', 22, loupeFocus);

  const lineHdr8b = G({ opacity: '0' }, loupeFocus);
  TX(-65, -96, 'BARIS PEMBUKA HALAMAN • KEPUTUSAN YANG DIMINTA ✓', 14.5, '#FFD166', lineHdr8b, { weight: 700 });

  const str8bLine1Full = '"Mohon persetujuan 7 jam pelatihan tambahan & uji coba';
  const str8bLine2Full = '2 kota (6 minggu) guna memangkas aktivasi ke 3 hari."';
  const line1_8b = G({ opacity: '0' }, loupeFocus);
  const tx1_8b = TX(-65, -44, str8bLine1Full, 17.5, '#FFFFFF', line1_8b, { weight: 700 });
  const line2_8b = G({ opacity: '0' }, loupeFocus);
  const tx2_8b = TX(-65, -10, str8bLine2Full, 17.5, '#5CE1E6', line2_8b, { weight: 700 });

  const okPill8b = G({ transform: 'translate(-65, 42)', opacity: '0', 'data-self-tf': '1' }, loupeFocus);
  R(-202, -20, 404, 40, '#178F68', 20, okPill8b);
  TX(0, 6, 'Kalimat Lengkap • Siap Diputuskan ✓', 14.5, '#FFFFFF', okPill8b, { weight: 700 });

  const seal8b = G({ opacity: '0' }, loupeFocus);
  CI(358, -28, 56, '#178F68', seal8b);
  drawClearIcon(seal8b, 'scope_shield', 358, -40, 0.92, '#FFD166');
  TX(358, 16, 'INTI AWAL', 12, '#FFD166', seal8b, { weight: 700 });

  const badNote8b = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, doc8b);
  R(-455, -40, 910, 80, '#EAE2D3', 14, badNote8b);
  TX(0, -8, '✗ Hindari potongan kata kabur: "Tambahan pelatihan — uji coba — mohon arahan"', 14.5, '#8C4A5B', badNote8b, { weight: 600 });
  TX(0, 20, 'Membuat pengambil keputusan harus menebak keputusan yang diminta', 13, '#7A6F64', badNote8b, { weight: 500 });

  const brassLoupe = G({ transform: 'translate(180, -45)', opacity: '0' }, doc8b);
  R(64, 60, 114, 18, '#8A5630', 9, brassLoupe, { transform: 'rotate(34 64 60)' });
  CI(0, 0, 88, 'url(#lu3LoupeLens)', brassLoupe);
  CI(0, 0, 88, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '8.5' });
  CI(0, 0, 80, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#122248', 'stroke-width': '3' });

  const boss8b = mkDirActor(actLoupe, 185,  808, 0.80, 'boss_m', 1,  { glasses: false });
  const raka8b = mkDirActor(actLoupe, 1735, 808, 0.80, 'raka',   -1, { architect: true });
  addCalmThreeLayerDepth(actLoupe, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo8b = easeInOutCubic(clamp01((lt - 10.02) / 0.52));
    const opA = smoothUnderOp(uTo8b);
    const opB = uTo8b;
    showAct(actSplit, opA);
    showAct(actLoupe, opB);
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
      applyActCam(actSplit, [
        [0.0,  960, 520, 0.99],
        [1.2,  960, 516, 1.00],
        [10.0, 960, 514, 1.02]
      ], lt, opA);
      const transDoneOp8a = lerp(0.20, 1.0, clamp01((lt - 0.55) / 0.25));
      tech8a.place.setAttribute('opacity', transDoneOp8a.toFixed(3));
      nadia8a.place.setAttribute('opacity', transDoneOp8a.toFixed(3));
      if (tech8a.floorShadow) tech8a.floorShadow.setAttribute('opacity', (0.35 * transDoneOp8a).toFixed(3));
      if (nadia8a.floorShadow) nadia8a.floorShadow.setAttribute('opacity', (0.35 * transDoneOp8a).toFixed(3));

      popCardUniform(leftHdr8a, 505, 214, lt, 0.72, 0.36, 0.20);
      popCardUniform(selfCard1, 505, 292, lt, 1.31, 0.42, 0.0);
      revealSeqChildren(selfSeq1, lt, 1.44, 0.16, 0.30);
      popCardUniform(selfCard2, 505, 384, lt, 2.55, 0.42, 0.0);
      revealSeqChildren(selfSeq2, lt, 2.68, 0.16, 0.30);
      popCardUniform(selfStamp, 505, 650, lt, 3.74, 0.40, 0.0);

      popCardUniform(rightHdr8a, 1415, 214, lt, 4.95, 0.38, 0.20);
      popCardUniform(askCard1, 1415, 292, lt, 5.56, 0.42, 0.0);
      revealSeqChildren(askSeq1, lt, 5.70, 0.16, 0.30);
      popCardUniform(askCard2, 1415, 384, lt, 7.45, 0.42, 0.0);
      revealSeqChildren(askSeq2, lt, 7.58, 0.16, 0.30);
      popCardUniform(askStamp, 1415, 650, lt, 7.75, 0.40, 0.0);

      const stepN8a = easeInOutCubic(clamp01((lt - 5.30) / 0.85));
      nadia8a.baseX = lerp(1115, 1145, stepN8a);
      nadia8a.place.setAttribute('transform', `translate(${nadia8a.baseX.toFixed(2)}, 808) scale(0.66)`);

      actDirChar(raka8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'presentRight' },
        { t: S + 2.5, dur: 0.95, pose: 'pointR' },
        { t: S + 3.7, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.69 && lt <= 9.35, posture: 'leanIn' });

      actDirChar(tech8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 2.5, dur: 0.95, pose: 'presentLeft' }
      ], 'relieved', { posture: 'nod' });

      actDirChar(nadia8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'presentRight' },
        { t: S + 5.5, dur: 0.95, pose: 'pointR' },
        { t: S + 7.4, dur: 0.95, pose: 'presentRight' }
      ], 'warmSmile', { walkEnv: Math.sin(stepN8a * Math.PI) * 0.5, posture: 'nod' });

      actDirChar(bossSeat8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 7.4, dur: 0.95, pose: 'nodApproveSeated' }
      ], [{ t: S + 0.4, expr: 'serious' }, { t: S + 8.4, dur: 0.70, expr: 'proud' }], { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Note #8: Close-Up Camera Focus on the Opening Decision Box + Character-by-Character Typewriting Effect!
      const camKfs8b = [
        [10.28, 960, 520, 1.00],
        [10.95, 960, 424, 1.38],
        [13.85, 960, 432, 1.38],
        [14.77, 960, 466, 1.18]
      ];
      applyActCam(actLoupe, camKfs8b, lt, opB);
      const curCam8b = evalActCam(camKfs8b, lt);

      // As camera pushes into Close-Up (z -> 1.38), Boss & Raka step outward cleanly off-frame so the close-up centers purely on the document!
      const zoomOutShift8b = clamp01((curCam8b.z - 1.05) / 0.28) * 250;
      const charEdgeOp8b   = clamp01(1.0 - (curCam8b.z - 1.08) / 0.16);
      boss8b.place.setAttribute('transform', `translate(${(185 - zoomOutShift8b).toFixed(2)}, 808) scale(0.80)`);
      boss8b.place.setAttribute('opacity', charEdgeOp8b.toFixed(3));
      boss8b.place.style.display = charEdgeOp8b <= 0.01 ? 'none' : 'block';
      if (boss8b.floorShadow) boss8b.floorShadow.setAttribute('opacity', (0.35 * charEdgeOp8b).toFixed(3));

      raka8b.place.setAttribute('transform', `translate(${(1735 + zoomOutShift8b).toFixed(2)}, 808) scale(-0.80, 0.80)`);
      raka8b.place.setAttribute('opacity', charEdgeOp8b.toFixed(3));
      raka8b.place.style.display = charEdgeOp8b <= 0.01 ? 'none' : 'block';
      if (raka8b.floorShadow) raka8b.floorShadow.setAttribute('opacity', (0.35 * charEdgeOp8b).toFixed(3));

      popCardUniform(doc8b, 960, 468, lt, 10.22, 0.48, 0.0);
      popCardUniform(loupeFocus, 0, -60, lt, 10.55, 0.42, 0.0);
      lineHdr8b.setAttribute('opacity', easeOutCubic(clamp01((lt - 10.72) / 0.28)).toFixed(3));

      // Character-by-Character Typewriting Effect on Line 1 (10.85..11.68s) & Line 2 (11.68..12.48s) with Leading Single Caret |
      const uTypeL1 = clamp01((lt - 10.85) / 0.83);
      const uTypeL2 = clamp01((lt - 11.68) / 0.80);
      line1_8b.setAttribute('opacity', lt >= 10.82 ? '1' : '0');
      line2_8b.setAttribute('opacity', lt >= 11.66 ? '1' : '0');

      const nChars1 = Math.max(1, Math.round(uTypeL1 * str8bLine1Full.length));
      tx1_8b.textContent = (uTypeL1 < 0.995)
        ? (str8bLine1Full.slice(0, nChars1) + ' |')
        : str8bLine1Full;

      if (lt >= 11.66) {
        const nChars2 = Math.max(1, Math.round(uTypeL2 * str8bLine2Full.length));
        tx2_8b.textContent = (uTypeL2 < 0.995)
          ? (str8bLine2Full.slice(0, nChars2) + ' |')
          : str8bLine2Full;
      } else {
        tx2_8b.textContent = '';
      }

      popCardUniform(okPill8b, -65, 42, lt, 12.50, 0.38, 0.0);
      seal8b.setAttribute('opacity', easeOutCubic(clamp01((lt - 12.42) / 0.35)).toFixed(3));

      const lU = easeInOutCubic(clamp01((lt - 10.55) / 0.85));
      brassLoupe.setAttribute('opacity', clamp01((lt - 10.50) / 0.30).toFixed(3));
      brassLoupe.setAttribute('transform', `translate(${lerp(250, 358, lU).toFixed(2)},${lerp(-45, -88, lU).toFixed(2)})`);
      popCardUniform(badNote8b, 0, 146, lt, 12.82, 0.42, 0.0);

      if (charEdgeOp8b > 0.01) {
        actDirChar(boss8b, t, S, [
          { t: S + 10.3, dur: 0,    pose: 'ponderChin' },
          { t: S + 12.0, dur: 1.00, pose: 'presentRight' }
        ], [{ t: S + 10.3, expr: 'serious' }, { t: S + 12.2, dur: 0.70, expr: 'proud' }], { posture: 'nod' });

        actDirChar(raka8b, t, S, [
          { t: S + 10.3, dur: 0,    pose: 'presentLeft' },
          { t: S + 11.8, dur: 1.00, pose: 'pointL' }
        ], 'proud', { isSpeaking: lt >= 10.49 && lt <= 13.55, posture: 'leanIn' });
      }
    }
  });
})();

/* ============================================================================
   SLOT 8 · B09 (21.567s) — LANGKAH 6: KONSOL 3 IRAMA TINJAUAN BERKALA & TUAS PEMICU 3 PERIODE
============================================================================ */
(function buildB09() {
  const S = 8 * SLOT_STRIDE;
  const st = createStage('b09_langkah6_tinjau_berkala_pemicu', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 6, 5, 'Langkah 6 • Tinjau Berkala & Pemicu', S, 0.45, 3.85);
  buildKokBisaWorld(st, 'observatory', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 9A (0.00..15.23s): 3-RING REVIEW CADENCE CONSOLE & 3 VERDICTS
  // =========================================================================
  const actOrrery = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 6: Tiga Irama Tinjauan Berkala Rancangan',
    titleSize: 27, highlights: ['Tiga', 'Irama', 'Tinjauan', 'Berkala'],
    tIn: wordLt('B09', 'keenam', 1.45), tOut: wordLt('B09', 'indikator', 5.35)
  }, S);

  const orreryCenter = G({ transform: 'translate(960, 448)' }, actOrrery);
  const ringOuter = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 224, 'none', ringOuter, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '3.5', 'stroke-dasharray': '18 10' });
  CI(0, -224, 9, '#FFD166', ringOuter);
  const ringMid = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 156, 'none', ringMid, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '3.5', 'stroke-dasharray': '14 8' });
  CI(156, 0, 8, '#2ED598', ringMid);
  const ringInner = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 90, 'none', ringInner, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '3.5', 'stroke-dasharray': '10 6' });
  CI(-90, 0, 7, '#5CE1E6', ringInner);
  const coreDial = G({ transform: 'translate(0,0)', opacity: '0', 'data-self-tf': '1' }, orreryCenter);
  CI(0, 0, 40, '#14264F', coreDial);
  drawClearIcon(coreDial, 'stopwatch', 0, 0, 0.96, '#FFD166');

  const cadenceCards = [
    { x: 412,  y: 346, t0: 2.88,  col: '#5CE1E6', bg: '#12325B', title: 'MINGGUAN / 2 MINGGUAN', sub: 'Baca arah pergerakan indikator' },
    { x: 1508, y: 346, t0: 6.30,  col: '#2ED598', bg: '#133D43', title: 'KUARTALAN',              sub: 'Perbarui tren, garis dasar & target' },
    { x: 960,  y: 216, t0: 10.18, col: '#FFD166', bg: '#3B2D18', title: 'TAHUNAN • EVALUASI PENUH', sub: 'Tinjau keutuhan seluruh rancangan' }
  ].map((cc) => {
    const cg = G({ transform: `translate(${cc.x},${cc.y})`, opacity: '0', 'data-self-tf': '1' }, actOrrery);
    R(-218, -46, 436, 92, cc.bg, 16, cg, { 'data-bg-fixed': '1' });
    const seq = G({}, cg);
    const tEl = G({ opacity: '0' }, seq);
    TX(0, -8, cc.title, 15.5, cc.col, tEl, { weight: 700 });
    const sEl = G({ opacity: '0' }, seq);
    TX(0, 20, cc.sub, 14, '#FFFFFF', sEl, { weight: 500 });
    return { cc, cg, seq };
  });

  // Note #9: Unified, Interconnected 3-Stage Decision Console Bar (Menyatu Menjadi Satu Rangkaian!)
  const verdictConsole9a = G({ transform: 'translate(960, 718)', opacity: '0', 'data-self-tf': '1' }, actOrrery);
  // Vertical Conduit Trunk Connecting Orrery Dial (y=448) Directly to the Unified Decision Console (y=718)
  LN('M 0 -230 L 0 -42', '#2796A3', 4, verdictConsole9a, { 'stroke-dasharray': '8 6', opacity: '0.75' });
  R(-516, -42, 1032, 84, '#0B1D3E', 42, verdictConsole9a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '3' });
  R(-502, -32, 1004, 64, '#112954', 32, verdictConsole9a);
  R(-188, -56, 376, 24, '#15254E', 12, verdictConsole9a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(0, -40, 'RANGKAIAN KEPUTUSAN TINJAUAN BERKALA', 11.5, '#FFD166', verdictConsole9a, { weight: 700 });
  // Continuous Interlocking Horizontal Track Rail Linking All 3 Verdicts into One Series
  R(-460, -7, 920, 14, '#08152E', 7, verdictConsole9a);
  const verdictRailFill9a = R(-460, -4, 0, 8, '#FFD166', 4, verdictConsole9a);

  const verdictBtns = [
    { x: -325, y: 0, t0: 12.68, bg: '#178F68', txCol: '#FFFFFF', lbl: '1. LANJUTKAN ↗' },
    { x: 0,    y: 0, t0: 13.30, bg: '#D98A26', txCol: '#0D1830', lbl: '2. UBAH HALUAN ⇄' },
    { x: 325,  y: 0, t0: 14.00, bg: '#6E1433', txCol: '#FFD6E0', lbl: '3. HENTIKAN ■' }
  ].map((vb) => {
    const g = G({ transform: `translate(${vb.x},${vb.y})`, opacity: '0.25', 'data-self-tf': '1' }, verdictConsole9a);
    R(-146, -24, 292, 48, vb.bg, 24, g, { 'data-keep-facial-detail': '1', stroke: '#FFFFFF', 'stroke-width': '1.6', 'stroke-opacity': '0.35' });
    TX(0, 6, vb.lbl, 15.5, vb.txCol, g, { weight: 700 });
    return { vb, g };
  });

  // Interlocking Series Connector Nodes Between Capsule 1->2 and Capsule 2->3
  [-162, 162].forEach((cx) => {
    const jg = G({ transform: `translate(${cx}, 0)` }, verdictConsole9a);
    R(-22, -13, 44, 26, '#15254E', 13, jg, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
    TX(0, 5, '━━▸', 11, '#FFD166', jg, { weight: 700 });
  });

  const rakaDir9a  = mkDirActor(actOrrery, 150,  808, 0.72, 'raka', 1, { architect: true });
  const nadiaDir9a = mkDirActor(actOrrery, 1770, 808, 0.70, 'nadia', -1);

  // =========================================================================
  // ACT 9B (15.23..21.567s): 3-PERIOD DROP MONITOR & MANUAL OVERRIDE LEVER
  // =========================================================================
  const actTrigger = G({ opacity: '0' }, st.hero);
  PA('M 840 -20 L 340 808 L 1460 808 Z', 'url(#lu3CrimsonCone)', actTrigger);

  drawAppleKeynoteText(st.ui, 960, 148, {
    align: 'center', variant: 'riseBlur',
    title: 'Pemicu Luar Jadwal: Indikator Turun 3 Periode',
    titleSize: 27, highlights: ['Indikator', 'Turun', '3', 'Periode'],
    tIn: wordLt('B09', 'pemicu', 16.20), tOut: wordLt('B09', 'berturut', 19.70)
  }, S);

  const tech9b = mkDirActor(actTrigger, 145, 808, 0.72, 'teknisi', 1);

  const seismoBox = G({ transform: 'translate(792, 472)', opacity: '0', 'data-self-tf': '1' }, actTrigger);
  R(-432, -220, 864, 440, '#140B29', 22, seismoBox);
  LN('M -372 -92 L 368 -92', 'rgba(255,255,255,0.24)', 2.5, seismoBox, { 'stroke-dasharray': '10 8' });
  TX(238, -110, 'GARIS AMAN INDIKATOR', 12, '#BCEEFF', seismoBox, { weight: 600 });

  fxSteamWisps(seismoBox, 320, -235, S + 18.0, S + 19.8, 'rgba(255,140,165,0.75)', 0.78);

  const segDrop1 = LN('M -337 -92 L -117 -27', '#FFD166', 6.5, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segDrop2 = LN('M -117 -27 L 103 40', '#FF9F1C', 6.5, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segDrop3 = LN('M 103 40 L 303 104', '#FF4D6D', 7.0, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segRecover = PA('M 303 104 Q 343 -27 383 -107', 'none', seismoBox, {
    'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '6.5', 'stroke-dasharray': '0 320', opacity: '0'
  });

  const dropNodes = [
    { x: -337, y: -92, t0: 17.45, lbl: 'Awal',      col: '#5CE1E6' },
    { x: -117, y: -27, t0: 18.00, lbl: 'Turun 1 ↘', col: '#FFD166' },
    { x: 103,  y: 40,  t0: 18.50, lbl: 'Turun 2 ↘', col: '#FF9F1C' },
    { x: 303,  y: 104, t0: 18.95, lbl: 'Turun 3 !', col: '#FF4D6D' }
  ].map((nd) => {
    const ng = G({ transform: `translate(${nd.x},${nd.y})`, opacity: '0', 'data-self-tf': '1' }, seismoBox);
    CI(0, 0, 12, nd.col, ng);
    R(-54, -44, 108, 26, '#081021', 13, ng);
    TX(0, -26, nd.lbl, 12.5, nd.col, ng, { weight: 700 });
    return { nd, ng };
  });

  const tripBanner = G({ transform: 'translate(0, 168)', opacity: '0', 'data-self-tf': '1' }, seismoBox);
  R(-338, -24, 676, 48, '#178F68', 24, tripBanner);
  TX(0, 6, 'PEMICU AKTIF • KOREKSI SAAT ITU JUGA TANPA TUNGGU TAHUNAN ✓', 14.5, '#FFFFFF', tripBanner, { weight: 700 });

  const leverPedestal = G({ transform: 'translate(1335, 646)', opacity: '0', 'data-self-tf': '1' }, actTrigger);
  R(-88, -28, 176, 178, '#14264A', 16, leverPedestal);
  R(-98, 144, 196, 18, '#22A6B3', 8, leverPedestal);
  R(-36, -48, 72, 26, '#233B6E', 10, leverPedestal);
  const leverLamp = CI(0, -33, 9, '#FF4D6D', leverPedestal);
  TX(0, 26, 'TUAS PEMICU', 13.5, '#FFD166', leverPedestal, { weight: 700 });
  TX(0, 50, 'Koreksi Cepat', 13, '#BCEEFF', leverPedestal, { weight: 500 });
  const leverArm = G({ transform: 'translate(0, -22) rotate(30)' }, leverPedestal);
  R(-6, -88, 12, 88, '#FFD166', 6, leverArm);
  CI(0, -92, 17, '#FF4D6D', leverArm);

  const raka9b = mkDirActor(actTrigger, 1565, 808, 0.74, 'raka', -1, { architect: true });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo9b = easeInOutCubic(clamp01((lt - 14.96) / 0.52));
    const opA = smoothUnderOp(uTo9b);
    const opB = uTo9b;
    showAct(actOrrery, opA);
    showAct(actTrigger, opB);

    if (opA > 0.004) {
      // Note #10: Smooth Camera Movement Focused on Each Narrative Cadence Card & the Unified 3-Stage Decision Console (Zero edge-clipping!)
      applyActCam(actOrrery, [
        [0.00,  960,  516, 1.00],
        [2.60,  960,  510, 1.02],
        [3.45,  845,  450, 1.12],
        [5.65,  845,  450, 1.12],
        [6.45,  1075, 450, 1.12],
        [9.45,  1075, 450, 1.12],
        [10.25, 960,  420, 1.13],
        [12.00, 960,  420, 1.13],
        [12.70, 960,  560, 1.10],
        [15.05, 960,  560, 1.10]
      ], lt, opA);

      popCardUniform(coreDial, 0, 0, lt, 0.85, 0.42, 0.0);
      ringInner.setAttribute('opacity', (0.76 * clamp01((lt - 1.25) / 0.45)).toFixed(3));
      ringMid.setAttribute('opacity', (0.68 * clamp01((lt - 5.95) / 0.45)).toFixed(3));
      ringOuter.setAttribute('opacity', (0.58 * clamp01((lt - 10.00) / 0.45)).toFixed(3));

      ringInner.setAttribute('transform', `rotate(${(lt * 32).toFixed(2)})`);
      ringMid.setAttribute('transform', `rotate(${(-lt * 17).toFixed(2)})`);
      ringOuter.setAttribute('transform', `rotate(${(lt * 8).toFixed(2)})`);

      cadenceCards.forEach(({ cc, cg, seq }) => {
        popCardUniform(cg, cc.x, cc.y, lt, cc.t0, 0.42, 0.0);
        revealSeqChildren(seq, lt, cc.t0 + 0.12, 0.14, 0.28);
      });

      // Note #9: Pop Unified Decision Console & Progressively Fill Connecting Track Rail Across the 3 Linked Stages
      popCardUniform(verdictConsole9a, 960, 718, lt, 12.35, 0.42, 0.15);
      const uRail9a = easeInOutCubic(clamp01((lt - 12.65) / 1.55));
      verdictRailFill9a.setAttribute('width', (920 * uRail9a).toFixed(1));
      verdictBtns.forEach(({ vb, g }) => popCardUniform(g, vb.x, vb.y, lt, vb.t0, 0.36, 0.28));

      actDirChar(rakaDir9a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'presentRight' },
        { t: S + 6.2,  dur: 0.95, pose: 'pointR' },
        { t: S + 12.6, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.49 && lt <= 14.50, posture: 'leanIn' });
      actDirChar(nadiaDir9a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'presentLeft' },
        { t: S + 10.1, dur: 0.95, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Note #12: Smooth Camera Focus Movement per Narrative Context (3-Period Drop Monitor -> Raka Pulling Override Lever -> Pulled Lever & Recovery Banner)
      applyActCam(actTrigger, [
        [15.23, 960,  516, 1.02],
        [16.05, 865,  485, 1.14],
        [18.80, 885,  488, 1.14],
        [19.45, 1085, 535, 1.14],
        [20.20, 1085, 535, 1.14],
        [20.80, 980,  516, 1.08],
        [21.57, 980,  516, 1.08]
      ], lt, opB);

      popCardUniform(seismoBox, 792, 472, lt, 15.45, 0.44, 0.0);
      popCardUniform(leverPedestal, 1335, 646, lt, 15.75, 0.44, 0.0);

      dropNodes.forEach(({ nd, ng }) => popCardUniform(ng, nd.x, nd.y, lt, nd.t0, 0.34, 0.0));
      drawStrokeProgress(segDrop1, 240, lt, 17.65, 0.38);
      drawStrokeProgress(segDrop2, 240, lt, 18.18, 0.38);
      drawStrokeProgress(segDrop3, 230, lt, 18.68, 0.38);

      // Note #11: Realistic Hand-to-Lever Kinematic Lock at Chest Height:
      // In scale(-0.74, 0.74), Rarm (local tx=+50 -> world baseX - 37) is Raka's SCREEN-LEFT front arm facing the lever!
      // Raka stands cleanly to the right of leverPedestal (x=1512 -> 1468, zero overlap with "TUAS PEMICU" box at x=1247..1423!)
      // and reaches out with his screen-left hand (Rarm -> Rfore -> Rhand) to grip the chest-height red lever knob (pivot (1335, 624), radius 92px)
      // and pull/push it from +30 deg to -14 deg while his screen-right back arm (Larm) rests naturally at his side!
      const reachU = easeInOutCubic(clamp01((lt - 18.75) / 0.60));
      const pullU  = easeInOutCubic(clamp01((lt - 19.38) / 0.72));
      const leverDeg = lerp(30, -14, pullU);
      leverArm.setAttribute('transform', `translate(0, -22) rotate(${leverDeg.toFixed(2)})`);
      leverLamp.setAttribute('fill', pullU > 0.55 ? '#2ED598' : '#FF4D6D');
      drawStrokeProgress(segRecover, 220, lt, 19.85, 0.55);
      popCardUniform(tripBanner, 0, 168, lt, 20.15, 0.42, 0.0);

      raka9b.baseX = lerp(lerp(1565, 1512, reachU), 1468, pullU);
      raka9b.place.setAttribute('transform', `translate(${raka9b.baseX.toFixed(2)}, 808) scale(-0.74, 0.74)`);
      if (raka9b.floorShadow) raka9b.floorShadow.setAttribute('cx', raka9b.baseX.toFixed(2));

      const sw9b = clamp01((lt - 17.8) / 0.4) * (1 - pullU) * 0.65;
      actDirChar(tech9b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'checkWatch' },
        { t: S + 17.8, dur: 0.92, pose: 'confused' },
        { t: S + 19.6, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 15.3, expr: 'worried' },
        { t: S + 18.0, dur: 0.70, expr: 'stressed' },
        { t: S + 19.8, dur: 0.70, expr: 'relieved' }
      ], { sweat: sw9b, posture: 'nod' });

      const walkEnv9b = Math.max(Math.sin(reachU * Math.PI) * 0.58, Math.sin(pullU * Math.PI) * 0.42);
      actDirChar(raka9b, t, S, [
        { t: S + 15.3, dur: 0, pose: 'presentLeft' }
      ], [
        { t: S + 15.3, expr: 'serious' },
        { t: S + 19.6, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 15.42 && lt <= 20.15, walkEnv: walkEnv9b, posture: 'leanIn' });

      // 2-Bone Exact Inverse Kinematics Locking Raka's Screen-Left Reaching Hand (Rarm -> Rfore -> Rhand) onto the Chest-Height Lever Knob!
      if (reachU > 0.01 && raka9b.torso && raka9b.Rarm && raka9b.Rfore && raka9b.Rhand && raka9b.Larm && raka9b.Lfore) {
        const torsoLeanDeg = lerp(2.5, 9.0, pullU) * reachU;
        raka9b.torso.r = torsoLeanDeg;
        raka9b.torso.apply();

        // World coordinates of lever knob (pivot at (1335, 624), arm radius 92px -> knobWY ~ 534..544, right at chest level!)
        const radLever = leverDeg * Math.PI / 180;
        const knobWX = 1335 + 92 * Math.sin(radLever);
        const knobWY = 624  - 92 * Math.cos(radLever);

        // Convert world (knobWX, knobWY) into raka9b local unflipped space (origin at (raka9b.baseX, 808), scale(-0.74, 0.74))
        const rootY = (raka9b.root && raka9b.root.y) || 0;
        const rootX = (raka9b.root && raka9b.root.x) || 0;
        const targetLX = (raka9b.baseX - knobWX) / 0.74 - rootX;
        const targetLY = (knobWY - 808) / 0.74 - rootY;

        // Rarm shoulder in local space is at (+50, -132) relative to torso pivot (0, -190)
        const tRad = torsoLeanDeg * Math.PI / 180;
        const shX = 50 * Math.cos(tRad) - (-132) * Math.sin(tRad);
        const shY = -190 + 50 * Math.sin(tRad) + (-132) * Math.cos(tRad);

        const dx = targetLX - shX;
        const dy = targetLY - shY;
        const L1 = 76.0;
        const L2 = 82.0;
        const dist = Math.max(24.0, Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)));
        const aimRad = Math.atan2(-dx, dy);
        const cosSh  = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
        const cosEl  = Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - dist * dist) / (2 * L1 * L2)));

        // Natural elbow-down reach: upper arm swings forward with forearm bending slightly upward to chest-height knob
        const ikArmDeg  = ((aimRad + Math.acos(cosSh)) * 180 / Math.PI) - torsoLeanDeg;
        const ikForeDeg = -((Math.PI - Math.acos(cosEl)) * 180 / Math.PI);
        const ikHandDeg = -6.0 - pullU * 10.0;

        raka9b.Rarm.r  = lerp(raka9b.Rarm.r,  ikArmDeg,  reachU);
        raka9b.Rfore.r = lerp(raka9b.Rfore.r, ikForeDeg, reachU);
        raka9b.Rhand.r = lerp(raka9b.Rhand.r, ikHandDeg, reachU);
        raka9b.Rarm.apply();
        raka9b.Rfore.apply();
        raka9b.Rhand.apply();

        // Keep screen-right back arm (Larm) relaxed naturally at Raka's right side!
        raka9b.Larm.r  = lerp(raka9b.Larm.r,  20.0, reachU);
        raka9b.Lfore.r = lerp(raka9b.Lfore.r, 12.0, reachU);
        if (raka9b.Lhand) { raka9b.Lhand.r = 0.0; raka9b.Lhand.apply(); }
        raka9b.Larm.apply();
        raka9b.Lfore.apply();
      }
    }
  });
})();

/* ============================================================================
   SLOT 9 · B10 (22.800s) — SYARAT LANJUT ≤ 4 HARI (10a), 3 DISIPLIN LAKUKAN (10b), & 3 JEBAKAN HINDARI (10c)
============================================================================ */
(function buildB10() {
  const S = 9 * SLOT_STRIDE;
  const st = createStage('b10_disiplin_lakukan_hindari', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // Note #13: Dedicated <clipPath> Mask for the NusaNet Service Van Body so NO text, stripe, or asset EVER overflows or collides with the wheels!
  const defs = document.getElementById('masterDefs');
  if (defs && !document.getElementById('lu3B10VanBodyClip')) {
    const cpVan = N('clipPath', { id: 'lu3B10VanBodyClip' }, defs);
    N('path', {
      d: 'M -136 30 L -136 -56 Q -136 -74 -118 -74 L 46 -74 Q 60 -74 68 -60 L 116 -14 Q 128 -4 128 10 L 128 30 Z'
    }, cpVan);
  }

  // =========================================================================
  // ACT 10A (0.00..5.57s): REAL-WORLD NUSANET FIELD DISPATCH YARD, AUTOMATED BARRIER GATE,
  // <clipPath>-MASKED FIBER SERVICE VAN, & THRESHOLD LOCK CONSOLE (Notes #13 & #14)
  // =========================================================================
  const actGate10a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Kunci Syarat Lanjut Sebelum Uji Coba Dimulai',
    titleSize: 27, highlights: ['Kunci', 'Syarat', 'Lanjut', 'Sebelum'],
    tIn: wordLt('B10', 'syarat', 2.40), tOut: wordLt('B10', 'dimulai', 5.05)
  }, S);

  // Real-World NusaNet Field Operations Dispatch Yard Backdrop & Starting Lane
  const dispatchYardG = G({}, actGate10a);
  // Left Dispatch Garage Bay Archway & Fiber Cable Rack (Header placed at y=336 well above tech10a helmet at y=422!)
  R(76, 304, 290, 504, '#0D2144', 16, dispatchYardG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(96, 322, 250, 42, '#152F5E', 10, dispatchYardG);
  TX(221, 348, 'DEPO ARMADA UJI COBA', 13.5, '#5CE1E6', dispatchYardG, { weight: 700 });
  R(104, 380, 234, 428, '#08152E', 10, dispatchYardG);
  for (let sy = 416; sy <= 720; sy += 52) {
    LN(`M 116 ${sy} L 326 ${sy}`, '#163566', 3, dispatchYardG);
  }

  // Asphalt Dispatch Roadway, Yellow-Navy Safety Curbing, & Checkered Starting Line ("GARIS MULAI")
  R(80, 748, 1680, 60, '#0C1B36', 8, dispatchYardG);
  R(80, 742, 1680, 8, '#2796A3', 4, dispatchYardG);
  LN('M 140 778 L 1460 778', '#5CE1E6', 3, dispatchYardG, { 'stroke-dasharray': '18 14', opacity: '0.75' });
  // Checkered Starting Line on the Dispatch Asphalt at x = 640 (100% clear of gatePillarG at x = 748!)
  const startLineG = G({ transform: 'translate(640, 748)' }, dispatchYardG);
  for (let row = 0; row < 4; row++) {
    R(-10, row * 15, 10, 15, row % 2 === 0 ? '#FFD166' : '#15254E', 1, startLineG);
    R(0,   row * 15, 10, 15, row % 2 === 0 ? '#15254E' : '#FFD166', 1, startLineG);
  }
  R(-58, 16, 116, 26, '#15254E', 13, startLineG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  TX(0, 33, 'GARIS MULAI', 11.5, '#FFD166', startLineG, { weight: 700 });

  // Overhead Operations Gantry Arch & Automated Barrier Gate Pillar at x = 748
  const gatePillarG = G({ transform: 'translate(748, 748)' }, actGate10a);
  // Gantry Column Connecting up to the Threshold Display Board (preArch10a)
  R(182, -490, 22, 490, '#10274D', 6, gatePillarG);
  R(187, -490, 12, 490, '#1E437A', 4, gatePillarG);
  LN('M 0 -96 L 182 -96', '#2796A3', 5, gatePillarG);
  // Automated Barrier Gate Pedestal Housing
  R(-28, -132, 56, 132, '#132D59', 12, gatePillarG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  R(-20, -104, 40, 62, '#0A1833', 8, gatePillarG);
  const gateBeacon10a = CI(0, -146, 13, '#FF9F1C', gatePillarG);
  CI(0, -82, 14, '#1B3F73', gatePillarG);
  // Articulated Barrier Boom Arm (lowers & locks at 0 deg horizontally across the lane to hold the van until threshold is locked!)
  const gateBoomArm10a = G({ transform: 'translate(0, -82) rotate(-32)' }, gatePillarG);
  R(-152, -8, 152, 16, '#FFD166', 8, gateBoomArm10a);
  [-136, -100, -64, -28].forEach((sx) => R(sx, -8, 20, 16, '#6E1433', 2, gateBoomArm10a));
  const boomTag10a = G({ opacity: '0' }, gateBoomArm10a);
  R(-144, -36, 122, 22, '#15254E', 11, boomTag10a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.6' });
  TX(-83, -21, 'TAHAN: KUNCI SYARAT', 10, '#FFD166', boomTag10a, { weight: 700 });

  // Note #13: Clean <clipPath>-Masked NusaNet Fiber Service Van (0.0px overlap between wheels and text!)
  const serviceVan = G({ transform: 'translate(285, 704)', opacity: '1', 'data-self-tf': '1' }, actGate10a);
  // Top Roof Ladder Rack & Amber Beacon (outside body clip)
  R(-114, -84, 152, 10, '#FFD166', 5, serviceVan);
  R(-96,  -75, 8,   6,  '#8CA6C4', 2, serviceVan);
  R(12,   -75, 8,   6,  '#8CA6C4', 2, serviceVan);
  CI(34,  -81, 7,   '#2ED598', serviceVan);
  // Clipped Van Body Shell & Upper Side-Panel Graphics (100% clipped inside #lu3B10VanBodyClip!)
  const vanBodyMaskedG = G(defs ? { 'clip-path': 'url(#lu3B10VanBodyClip)' } : {}, serviceVan);
  R(-140, -78, 272, 112, '#1B828E', 0, vanBodyMaskedG);
  PA('M 42 -78 L 132 -78 L 132 34 L 42 34 Z', '#22A6B3', vanBodyMaskedG);
  R(-140, 8, 272, 24, '#0E4F57', 0, vanBodyMaskedG);
  R(-140, 4, 272, 5, '#FFD166', 0, vanBodyMaskedG);
  // Front Cabin Windshield & Side Window
  PA('M 54 -56 L 94 -56 L 118 -14 L 54 -14 Z', '#BCEEFF', vanBodyMaskedG);
  // Upper-Left Cargo Side Signboard (y = -64..-12 -> 24px above wheel tops at y = +12! Zero wheel collision!)
  R(-124, -64, 156, 52, '#0B1D3E', 10, vanBodyMaskedG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  TX(-46, -42, 'TIM UJI COBA', 13.5, '#FFD166', vanBodyMaskedG, { weight: 700 });
  TX(-46, -22, 'Armada Fiber NusaNet', 11.5, '#FFFFFF', vanBodyMaskedG, { weight: 600 });
  // Headlight & Tail-Light inside body mask
  R(118, 6, 10, 12, '#FFE082', 3, vanBodyMaskedG);
  R(-136, 4, 8, 14, '#FF4D6D', 2, vanBodyMaskedG);
  // Dark Wheel Well Cutout Arches & Crisp Wheels Sitting cleanly at y = +32 (well below text panel y = -12!)
  CI(-76, 32, 25, '#071022', serviceVan);
  CI(-76, 32, 21, '#0D1B36', serviceVan, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2' });
  CI(-76, 32, 9,  '#9DB4C8', serviceVan);
  CI(82,  32, 25, '#071022', serviceVan);
  CI(82,  32, 21, '#0D1B36', serviceVan, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2' });
  CI(82,  32, 9,  '#9DB4C8', serviceVan);

  // Note #14: Real Operations Gantry Threshold Lock Board (x=1095, y=462) with Visual 1H..6H Pass/Fail Gauge!
  const preArch10a = G({ transform: 'translate(1095, 462)', opacity: '0', 'data-self-tf': '1' }, actGate10a);
  R(-285, -172, 570, 336, '#0C2438', 24, preArch10a, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '3' });
  R(-285, -172, 570, 46, '#144B48', 16, preArch10a);
  TX(0, -143, 'PAPAN GERBANG UJI COBA • KUNCI SYARAT LULUS', 15, '#FFD166', preArch10a, { weight: 700 });

  // Visual 6-Day Activation Threshold Bar Gauge inside preArch10a
  const gaugeBar10a = G({ transform: 'translate(0, -54)' }, preArch10a);
  R(-248, -38, 332, 64, '#113B38', 12, gaugeBar10a, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  TX(-82, -12, 'ZONA LULUS UJI COBA ✓', 13, '#2ED598', gaugeBar10a, { weight: 700 });
  TX(-82, 12, '1 Hari  •  2 Hari  •  3 Hari  •  4 Hari', 12.5, '#FFFFFF', gaugeBar10a, { weight: 600 });
  R(96, -38, 152, 64, '#4A182E', 12, gaugeBar10a, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  TX(172, -12, 'GAGAL ✗', 13, '#FF6B8B', gaugeBar10a, { weight: 700 });
  TX(172, 12, '> 4 Hari (5–6H)', 12, '#FFD6E0', gaugeBar10a, { weight: 600 });

  const archSeal10a = G({ transform: 'translate(88, -6)', opacity: '0', 'data-self-tf': '1' }, gaugeBar10a);
  LN('M 0 -42 L 0 42', '#FFD166', 4.5, archSeal10a);
  CI(0, 0, 26, '#FFD166', archSeal10a);
  drawClearIcon(archSeal10a, 'scope_shield', 0, 0, 0.72, '#122248');

  const archText10a = G({ opacity: '0' }, preArch10a);
  TX(0, 42, 'SYARAT LANJUT: AKTIVASI ≤ 4 HARI KERJA ✓', 19.5, '#FFFFFF', archText10a, { weight: 700 });
  TX(0, 74, 'Dikunci bersama di konsol gerbang sebelum armada berangkat!', 14, '#FFD166', archText10a, { weight: 600 });
  const readyPill10a = G({ transform: 'translate(0, 122)', opacity: '0', 'data-self-tf': '1' }, preArch10a);
  R(-185, -20, 370, 40, '#178F68', 20, readyPill10a);
  TX(0, 6, 'SYARAT TERKUNCI • GERBANG SIAP DIBUKA ✓', 13.5, '#FFFFFF', readyPill10a, { weight: 700 });

  // Physical Dispatch Threshold Control Console Operated by Nadia & Raka on the Right (x=1595, y=808)
  // Screen mounted on raised stand (y=-258..-198) so Raka & Nadia's hands at y=-168 NEVER cover the text!
  const dispatchConsole10a = G({ transform: 'translate(1595, 808)', opacity: '0', 'data-self-tf': '1' }, actGate10a);
  LN('M -430 -150 L 0 -150', '#2ED598', 3.5, dispatchConsole10a, { 'stroke-dasharray': '10 6' });
  R(-95, -146, 190, 146, '#10254A', 14, dispatchConsole10a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-106, -158, 212, 18, KK.WOOD_WARM, 7, dispatchConsole10a);
  R(-10, -200, 20, 44, '#1B3F73', 4, dispatchConsole10a);
  R(-74, -258, 148, 58, '#0A1A36', 10, dispatchConsole10a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  TX(0, -234, 'KUNCI AMBANG', 11.5, '#5CE1E6', dispatchConsole10a, { weight: 700 });
  const consoleLockTx10a = TX(0, -212, '≤ 4 HARI 🔒', 13.5, '#FFD166', dispatchConsole10a, { weight: 700 });
  TX(0, -82, 'KONSOL GERBANG', 12.5, '#FFD166', dispatchConsole10a, { weight: 700 });
  TX(0, -58, 'Uji Coba Lapangan', 11.5, '#BCEEFF', dispatchConsole10a, { weight: 500 });

  const tech10a  = mkDirActor(actGate10a, 168,  808, 0.78, 'teknisi', 1);
  const nadia10a = mkDirActor(actGate10a, 1465, 808, 0.76, 'nadia',   1);
  const raka10a  = mkDirActor(actGate10a, 1745, 808, 0.80, 'raka',    -1, { architect: true });

  // =========================================================================
  // ACT 10B (5.57..14.57s): 3 REAL-WORLD WORKPLACE/FIELD STATIONS — 3 DISIPLIN LAKUKAN (Note #15)
  // =========================================================================
  const actPillars10b = G({ opacity: '0' }, st.hero);

  function drawRealVignette10b(parent, idx) {
    // Positioned at x=88 (width 312 -> x=-68..+244) so it stays 100% clear of seated character head at x=-152 (x=-210..-94)!
    const vg = G({ transform: 'translate(88, 396)' }, parent);
    R(-156, -86, 312, 172, '#0A2229', 14, vg, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -58, '✗ BUKAN BELI ALAT → ✓ HASIL', 11.5, '#FFD166', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#0F3834', 10, vg);
      R(-44, -22, 88, 18, '#15254E', 5, vg);
      LN('M -30 -22 L -30 -34 M 30 -22 L 30 -34', '#5CE1E6', 2.5, vg);
      CI(-16, -13, 3, '#2ED598', vg); CI(0, -13, 3, '#2ED598', vg); CI(16, -13, 3, '#FFD166', vg);
      TX(0, 14, 'Aktivasi Wi-Fi: 6H → 3H ✓', 13, '#2ED598', vg, { weight: 700 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Pelanggan Aktif 3 Hari Kerja ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -58, 'REMBUK TIM TEKNIS LAPANGAN', 11.5, '#5CE1E6', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#0F2E4C', 10, vg);
      LN('M -104 6 L -42 -6 L 24 -18 L 96 -22', '#2ED598', 3.5, vg);
      CI(-104, 6, 4.5, '#FF9F1C', vg);
      CI(96, -22, 5.5, '#2ED598', vg);
      TX(0, 16, 'Target 6H → 3H Realistis ✓', 12.5, '#FFD166', vg, { weight: 700 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Disepakati Pelaksana & Fungsi ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else {
      TX(0, -58, 'PISAHKAN 2 JALUR WEWENANG', 11.5, '#FFD166', vg, { weight: 700 });
      R(-138, -38, 130, 64, '#103B38', 10, vg);
      TX(-73, -14, '1. TIM ✓', 12, '#2ED598', vg, { weight: 700 });
      TX(-73, 10, 'Alur & Jadwal', 11, '#FFFFFF', vg, { weight: 600 });
      R(8, -38, 130, 64, '#3B2B14', 10, vg);
      TX(73, -14, '2. ATASAN 📋', 12, '#FFD166', vg, { weight: 700 });
      TX(73, 10, '+7J & Uji 2 Kota', 11, '#FFFFFF', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Mandiri vs Izin Direksi Jelas ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    }
    return vg;
  }

  const doScenes = [
    { cx: 345,  t0: 5.85,  role: 'raka',    expr: 'proud',     col: '#2ED598', lbl: '1. Kebutuhan = Hasil',        sub: 'Tulis capaian kinerja, bukan alat' },
    { cx: 960,  t0: 8.85,  role: 'teknisi', expr: 'relieved',  col: '#2ED598', lbl: '2. Target Bersama Pelaksana', sub: 'Disepakati tim lapangan & fungsi' },
    { cx: 1575, t0: 11.10, role: 'nadia',   expr: 'warmSmile', col: '#2ED598', lbl: '3. Pisahkan Keputusan',       sub: 'Kendali sendiri vs konsultasi atasan' }
  ].map((dc, idx) => {
    const stationG = G({ transform: `translate(${dc.cx}, 0)`, opacity: '0', 'data-self-tf': '1' }, actPillars10b);
    R(-275, 230, 550, 535, '#0E3339', 18, stationG, { 'data-keep-facial-detail': '1', stroke: '#178F68', 'stroke-width': '2' });
    R(-275, 230, 550, 48, '#178F68', 14, stationG);
    TX(0, 260, 'DISIPLIN #0' + (idx + 1) + ' • LAKUKAN ✓', 15, '#FFD166', stationG, { weight: 700 });

    drawRealVignette10b(stationG, idx);

    const underDesk = G({}, stationG);
    const ch = mkDirActor(underDesk, -152, 675, 0.68, dc.role, 1, {
      seated: true,
      architect: dc.role === 'raka',
      glasses: dc.role === 'raka' || dc.role === 'nadia'
    });
    R(-252, 556, 504, 118, '#0B1A34', 10, stationG);
    R(-258, 548, 516, 15, '#C88D55', 7, stationG);
    // Concrete Real-World Desk Props in front of each character!
    if (idx === 0) {
      R(32, 514, 146, 34, '#F5EEDB', 6, stationG);
      TX(105, 536, 'KPI: 6H → 3H ✓', 12, '#15254E', stationG, { weight: 700 });
    } else if (idx === 1) {
      R(28, 516, 112, 32, '#15254E', 6, stationG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
      LN('M 46 516 L 46 496 M 120 516 L 120 496', '#5CE1E6', 3, stationG);
      CI(64, 532, 4, '#2ED598', stationG); CI(84, 532, 4, '#2ED598', stationG); CI(104, 532, 4, '#FFD166', stationG);
    } else {
      R(18, 518, 92, 30, '#178F68', 6, stationG);
      TX(64, 538, 'TIM ✓', 11.5, '#FFFFFF', stationG, { weight: 700 });
      R(120, 518, 102, 30, '#8C5A1B', 6, stationG);
      TX(171, 538, 'DIREKSI 📋', 11.5, '#FFD166', stationG, { weight: 700 });
    }

    R(-250, 685, 500, 64, '#178F68', 14, stationG);
    TX(0, 711, dc.lbl, 18.5, '#FFFFFF', stationG, { weight: 700 });
    TX(0, 735, dc.sub, 13.5, '#D4F5E9', stationG, { weight: 500 });

    return { dc, stationG, ch };
  });

  // =========================================================================
  // ACT 10C (14.57..22.80s): 3 REAL-WORLD FIELD TRAP VIGNETTES — 3 JEBAKAN HINDARI (Note #15)
  // =========================================================================
  const actTraps10c = G({ opacity: '0' }, st.hero);

  function drawRealVignette10c(parent, idx) {
    // Positioned at x=88 (width 312 -> x=-68..+244) so it stays 100% clear of seated character head at x=-152 (x=-210..-94)!
    const vg = G({ transform: 'translate(88, 396)' }, parent);
    R(-156, -86, 312, 172, '#260E21', 14, vg, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -58, 'INSTRUKSI SEPIHAK TANPA DIALOG !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, '"Pokoknya Target 1 Hari!"', 13, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Alat & Teknisi Kewalahan ✗', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Ditolak Pelaksana Lapangan ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -58, 'KLAIM MULUK TANPA DATA UJI !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, 'Janji Laba +200% Tanpa Bukti ?', 12.5, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Map Bukti Uji Coba: 0% Data ✗', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Hilang Kepercayaan Direksi ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else {
      TX(0, -58, 'GESER GAWANG USAI HASIL !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, 'Hasil 5,5H → Ubah Syarat ≤ 6H ✗', 12.5, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Menurunkan Standar Agar Lulus', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Masalah Lapangan Tetap Gagal ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    }
    return vg;
  }

  const trapSpecs = [
    { cx: 345,  t0: 14.85, role: 'teknisi', p0: 'confused',      p1: 'shrugQuestion', ex0: 'worried',   ex1: 'stressed',  lbl: 'Target Dipatok Sepihak ✗',  sub: 'Tanpa dialog pelaksana lapangan' },
    { cx: 960,  t0: 16.62, role: 'nadia',   p0: 'shrugQuestion', p1: 'pointR',        ex0: 'skeptical', ex1: 'skeptical', lbl: 'Manfaat Melampaui Bukti ✗', sub: 'Klaim berlebih tanpa data uji' },
    { cx: 1575, t0: 19.10, role: 'raka',    p0: 'ponderChin',    p1: 'pointR',        ex0: 'impatient', ex1: 'complain',  lbl: 'Ubah Standar Usai Hasil ✗', sub: 'Menurunkan ambang agar lolos' }
  ].map((tr, idx) => {
    const stationG = G({ transform: `translate(${tr.cx}, 0)`, opacity: '0', 'data-self-tf': '1' }, actTraps10c);
    R(-275, 230, 550, 535, '#1F102B', 18, stationG, { 'data-keep-facial-detail': '1', stroke: '#6E1433', 'stroke-width': '2' });
    R(-275, 230, 550, 48, '#6E1433', 14, stationG);
    TX(0, 260, 'JEBAKAN #0' + (idx + 1) + ' • HINDARI ✗', 15, '#FFD166', stationG, { weight: 700 });

    drawRealVignette10c(stationG, idx);

    const underDesk = G({}, stationG);
    const ch = mkDirActor(underDesk, -152, 675, 0.68, tr.role, 1, {
      seated: true,
      architect: tr.role === 'raka',
      glasses: tr.role === 'raka' || tr.role === 'nadia'
    });
    R(-252, 556, 504, 118, '#140B29', 10, stationG);
    R(-258, 548, 516, 15, '#C88D55', 7, stationG);
    // Real-World Warning Desk Props on Each Trap Desk
    R(24, 516, 156, 32, '#4A152B', 6, stationG, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '1.8' });
    TX(102, 537, idx === 0 ? 'BEBAN OVERLOAD !' : (idx === 1 ? 'DATA KOSONG !' : 'STANDAR DIGESER !'), 11.5, '#FFD166', stationG, { weight: 700 });

    R(-250, 685, 500, 64, '#6E1433', 14, stationG);
    TX(0, 711, tr.lbl, 18.5, '#FFFFFF', stationG, { weight: 700 });
    TX(0, 735, tr.sub, 13.5, '#F8C7D8', stationG, { weight: 500 });

    return { tr, stationG, ch, idx };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo10b = easeInOutCubic(clamp01((lt - 5.30) / 0.52));
    const uTo10c = easeInOutCubic(clamp01((lt - 14.30) / 0.52));
    const opA = smoothUnderOp(uTo10b);
    const opB = uTo10b * smoothUnderOp(uTo10c);
    const opC = uTo10c;
    showAct(actGate10a, opA);
    showAct(actPillars10b, opB);
    showAct(actTraps10c, opC);

    if (opA > 0.004) {
      applyActCam(actGate10a, [
        [0.0,  940, 535, 1.00],
        [1.4,  960, 520, 1.02],
        [3.2,  990, 515, 1.05],
        [5.5,  960, 516, 1.02]
      ], lt, opA);

      // Service Van drives smoothly up to the Checkered Starting Line (x=640) and stops cleanly at x=455 (front bumper at 583, 100% clear of boomTag10a at x=604..726!)
      const uDrive = easeOutCubic(clamp01((lt - 0.15) / 2.25));
      const vanX = lerp(285, 455, uDrive);
      serviceVan.setAttribute('transform', `translate(${vanX.toFixed(2)}, 704)`);

      // Barrier Gate Boom Arm lowers & locks horizontally (0 deg) at lt = 2.40..2.95s when Raka & Nadia lock the threshold!
      const uLockGate = easeInOutCubic(clamp01((lt - 2.35) / 0.60));
      const boomDeg = lerp(-32, 0, uLockGate);
      gateBoomArm10a.setAttribute('transform', `translate(0, -82) rotate(${boomDeg.toFixed(2)})`);
      boomTag10a.setAttribute('opacity', easeOutCubic(clamp01((lt - 2.65) / 0.30)).toFixed(3));
      gateBeacon10a.setAttribute('fill', uLockGate > 0.7 ? '#2ED598' : '#FF9F1C');
      consoleLockTx10a.setAttribute('fill', uLockGate > 0.7 ? '#2ED598' : '#FFD166');
      popCardUniform(dispatchConsole10a, 1595, 808, lt, 0.85, 0.40, 0.0);

      popCardUniform(preArch10a, 1095, 462, lt, 1.25, 0.46, 0.0);
      popCardUniform(archSeal10a, 88, -6, lt, 2.65, 0.42, 0.0);
      archText10a.setAttribute('opacity', easeOutCubic(clamp01((lt - 2.80) / 0.35)).toFixed(3));
      popCardUniform(readyPill10a, 0, 122, lt, 3.95, 0.40, 0.0);

      actDirChar(tech10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'checkWatch' },
        { t: S + 2.5, dur: 0.95, pose: 'pointR' },
        { t: S + 3.8, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 0.3, expr: 'focused' },
        { t: S + 2.7, dur: 0.70, expr: 'relieved' }
      ], { posture: 'nod' });
      actDirChar(raka10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 2.4, dur: 0.95, pose: 'pointL' },
        { t: S + 3.9, dur: 0.95, pose: 'confidentChest' }
      ], 'proud', { isSpeaking: lt >= 0.75 && lt <= 5.20, posture: 'leanIn' });
      actDirChar(nadia10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentRight' },
        { t: S + 2.3, dur: 0.95, pose: 'pointR' },
        { t: S + 3.8, dur: 0.95, pose: 'presentLeft' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Smooth Camera Focus Drift across the 3 Real-World Discipline Stations (Zero edge clipping!)
      applyActCam(actPillars10b, [
        [5.30,  960,  520, 1.00],
        [6.30,  925,  515, 1.03],
        [8.40,  925,  515, 1.03],
        [9.35,  960,  515, 1.04],
        [10.85, 960,  515, 1.04],
        [11.65, 995,  515, 1.03],
        [13.45, 995,  515, 1.03],
        [14.35, 960,  515, 1.02]
      ], lt, opB);
      doScenes.forEach(({ dc, stationG, ch }) => {
        popCardUniform(stationG, dc.cx, 0, lt, dc.t0, 0.44, 0.0);
        actDirChar(ch, t, S, [
          { t: S + 5.6,         dur: 0,    pose: 'typingSeated' },
          { t: S + dc.t0 + 0.4, dur: 0.95, pose: 'pointR' },
          { t: S + dc.t0 + 1.5, dur: 0.95, pose: 'nodApproveSeated' }
        ], dc.expr, { isSpeaking: dc.role === 'raka' && lt >= 5.57 && lt <= 13.50, posture: 'leanIn' });
      });
    }

    if (opC > 0.004) {
      // Smooth Camera Focus Drift across the 3 Real-World Trap Stations (Zero edge clipping!)
      applyActCam(actTraps10c, [
        [14.30, 960,  520, 1.00],
        [15.25, 925,  515, 1.03],
        [16.40, 925,  515, 1.03],
        [17.15, 960,  515, 1.04],
        [18.85, 960,  515, 1.04],
        [19.65, 995,  515, 1.03],
        [21.65, 995,  515, 1.03],
        [22.65, 960,  515, 1.02]
      ], lt, opC);
      trapSpecs.forEach(({ tr, stationG, ch, idx }) => {
        popCardUniform(stationG, tr.cx, 0, lt, tr.t0, 0.44, 0.0);
        actDirChar(ch, t, S, [
          { t: S + 14.6,        dur: 0,    pose: tr.p0 },
          { t: S + tr.t0 + 0.7, dur: 0.95, pose: tr.p1 }
        ], [
          { t: S + 14.6,        expr: tr.ex0 },
          { t: S + tr.t0 + 0.4, dur: 0.70, expr: tr.ex1 }
        ], { isSpeaking: tr.role === 'raka' && lt >= 14.77 && lt <= 21.40, sweat: idx === 0 ? 0.65 : 0.30, posture: 'slump' });
      });
    }
  });
})();

/* ============================================================================
   SLOT 10 · B11 (23.900s) — 6 KENDALA UMUM & SOLUSI PRAKTIS LAPANGAN (Note #15)
============================================================================ */
(function buildB11() {
  const S = 10 * SLOT_STRIDE;
  const st = createStage('b11_enam_kendala_solusi', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'observatory', { floorY: 814, widthSpan: 4200 });

  const hudDots11 = G({ transform: 'translate(960, 108)' }, st.ui);
  const dots11 = [0, 1, 2, 3, 4, 5].map((i) => {
    const bx = -225 + i * 90;
    if (i < 5) LN(`M ${bx + 18} 0 L ${bx + 72} 0`, '#27467A', 3, hudDots11);
    const c = CI(bx, 0, 15, '#15254E', hudDots11);
    TX(bx, 5, String(i + 1), 12.5, '#FFFFFF', hudDots11, { weight: 700 });
    return c;
  });

  const strip11 = G({}, st.hero);

  // Note #15: Real-World Problem -> Field Solution Visual Vignettes for All 6 Obstacles (#01..#06)
  function drawRealProblemVignette11(parent, idx) {
    R(-156, -78, 312, 156, '#361226', 14, parent, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -50, 'PROPOSAL BELI ALAT ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, '"Beli Aplikasi CRM Baru"', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Dampak ke Pelanggan: ?', 11.5, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Solusi Terselubung Tanpa Hasil', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 1) {
      TX(0, -50, 'INSTRUKSI TANPA DIALOG ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, 'Target Turun dari Atas !', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Kapasitas Tim Teknis Diabaikan', 11.5, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Pelaksana Lapangan Menolak', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 2) {
      TX(0, -50, 'TARIK-MENARIK DIVISI ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-132, -28, 118, 48, '#4E182E', 8, parent);
      TX(-73, -8, 'PENJUALAN', 11, '#FFD166', parent, { weight: 700 });
      TX(-73, 10, 'Janji 1 Hari', 11, '#FFFFFF', parent, { weight: 600 });
      TX(0, -4, '⚡', 18, '#FF4D6D', parent, { weight: 700 });
      R(14, -28, 118, 48, '#4E182E', 8, parent);
      TX(73, -8, 'OPERASI', 11, '#5CE1E6', parent, { weight: 700 });
      TX(73, 10, 'Butuh 6 Hari', 11, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Jadwal & Sasaran Saling Bentrok', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 3) {
      TX(0, -50, 'GRAFIK TANPA BUKTI UJI ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      LN('M -96 10 L -32 4 L 36 -22 L 96 -26', '#FF4D6D', 4, parent, { 'stroke-dasharray': '6 4' });
      TX(0, 0, 'Klaim Laba +200% Tanpa Data ?', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 52, 'Dianggap Muluk oleh Direksi', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 4) {
      TX(0, -50, 'UJI COBA 1 AREA MUDAH ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, 'Hanya Diuji di 1 Kota Sepi', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Gagal Saat Masuk Area Bisnis Padat', 11, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Sampel Uji Tidak Mewakili Lapangan', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else {
      TX(0, -50, 'LAPORAN TEBAL 25 HALAMAN ✗', 12, '#FF6B8B', parent, { weight: 700 });
      [-18, -10, -2, 6].forEach((by, bi) => {
        R(-104 + bi * 4, by - 10, 208, 12, bi % 2 === 0 ? '#5E1932' : '#7A2442', 3, parent);
      });
      TX(0, 32, 'Inti Keputusan Tenggelam', 12, '#FFD166', parent, { weight: 700 });
      TX(0, 54, 'Pimpinan Sulit Mengambil Keputusan', 11.5, '#FF9EBB', parent, { weight: 600 });
    }
  }

  function drawRealFixVignette11(parent, idx) {
    R(-156, -78, 312, 156, '#0E3834', 14, parent, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.2' });
    if (idx === 0) {
      TX(0, -50, 'SASARAN HASIL KINERJA ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Aktivasi Wi-Fi: 6 Hari → 3 Hari ✓', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Ukuran Keberhasilan Pelanggan Nyata', 11.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Fokus pada Dampak Terukur ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -50, 'REMBUK TIM LAPANGAN ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Tim Teknis + Perencana Sepakat', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Target 3 Hari + +7 Jam Latih ✓', 12, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Pelaksana Mendukung Penuh ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 2) {
      TX(0, -50, 'MEJA PENYELARASAN 3 FUNGSI ✓', 12, '#2ED598', parent, { weight: 700 });
      [-86, 0, 86].forEach((cx, ci) => {
        R(cx - 40, -28, 80, 46, '#144B48', 8, parent);
        TX(cx, -8, ['SALES', 'OPS', 'FIN'][ci], 11, '#FFD166', parent, { weight: 700 });
        TX(cx, 10, 'Selaras ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      });
      TX(0, 52, 'Satu Jadwal & Satu Target Bersama ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 3) {
      TX(0, -50, 'DATA TERUJI UJI COBA ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Bukti Pilot: -50% Waktu Tunggu', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Catatan Garis Dasar 6H → 3H Valid', 11.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Kredibel di Hadapan Direksi ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 4) {
      TX(0, -50, '2 AREA UJI BERAGAM ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-132, -28, 122, 48, '#123D42', 8, parent);
      TX(-71, -8, 'KOTA A • BISNIS', 10.5, '#5CE1E6', parent, { weight: 700 });
      TX(-71, 10, 'Trafik Padat ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      R(10, -28, 122, 48, '#123D42', 8, parent);
      TX(71, -8, 'KOTA B • RUMAH', 10.5, '#FFD166', parent, { weight: 700 });
      TX(71, 10, 'Area Hunian ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Siap Diperluas ke Seluruh Area ✓', 12, '#2ED598', parent, { weight: 700 });
    } else {
      TX(0, -50, '1 HALAMAN INTI + LAMPIRAN ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-132, -28, 132, 50, '#FAF3E3', 8, parent);
      TX(-66, -8, '1 HALAMAN INTI', 11, '#15254E', parent, { weight: 700 });
      TX(-66, 10, '8 Bagian Utama ✓', 10.5, '#178F68', parent, { weight: 700 });
      R(12, -28, 120, 50, '#14385C', 8, parent);
      TX(72, -8, 'MAP LAMPIRAN', 11, '#FFD166', parent, { weight: 700 });
      TX(72, 10, 'Data Teknis 📋', 10.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Ringkas & Langsung Diputuskan ✓', 12, '#2ED598', parent, { weight: 700 });
    }
  }

  const specs11 = [
    { idx: 0, bx: 0,    cx: 345,  num: '01', role: 'raka',    tProb: 1.78,  tFix: 4.19,  pPose: 'ponderChin',    pExpr: 'curious',   fExpr: 'proud',     prob: 'Terdengar Beli Alat',        fix: 'Tulis Sebagai Hasil Kinerja ✓' },
    { idx: 1, bx: 0,    cx: 960,  num: '02', role: 'teknisi', tProb: 5.88,  tFix: 6.55,  pPose: 'confused',      pExpr: 'stressed',  fExpr: 'relieved',  prob: 'Target Ditolak Lapangan',    fix: 'Libatkan Pelaksana Sejak Awal ✓' },
    { idx: 2, bx: 0,    cx: 1575, num: '03', role: 'nadia',   tProb: 8.32,  tFix: 9.94,  pPose: 'shrugQuestion', pExpr: 'worried',   fExpr: 'warmSmile', prob: 'Target Bentrok Antarfungsi', fix: 'Adakan Meja Penyelarasan ✓' },
    { idx: 3, bx: 2040, cx: 345,  num: '04', role: 'boss_m',  tProb: 11.90, tFix: 13.31, pPose: 'ponderChin',    pExpr: 'skeptical', fExpr: 'proud',     prob: 'Manfaat Dianggap Muluk',     fix: 'Pakai Angka Teruji Bukti ✓' },
    { idx: 4, bx: 2040, cx: 960,  num: '05', role: 'sales',   tProb: 15.41, tFix: 17.28, pPose: 'confused',      pExpr: 'impatient', fExpr: 'relieved',  prob: 'Uji Coba Gagal Diperluas',   fix: 'Pilih Area Uji yang Beragam ✓' },
    { idx: 5, bx: 2040, cx: 1575, num: '06', role: 'raka',    tProb: 19.46, tFix: 20.79, pPose: 'shrugQuestion', pExpr: 'stressed',  fExpr: 'proud',     prob: 'Melebihi Satu Halaman',      fix: 'Pindahkan Rincian ke Lampiran ✓' }
  ];

  const cards11 = specs11.map((sp) => {
    const ox = sp.bx + sp.cx;
    const host = G({ opacity: '1' }, strip11);
    const bgCard = R(ox - 275, 200, 550, 565, '#1F102B', 18, host);
    const topBar = R(ox - 275, 200, 550, 50, '#6E1433', 14, host);
    TX(ox - 175, 231, 'KENDALA #' + sp.num, 15, '#FFD166', host, { weight: 700 });
    const stChip = G({ transform: `translate(${ox + 172}, 225)` }, host);
    const stRect = R(-84, -15, 168, 30, '#3D0F24', 15, stChip);
    const stTx   = TX(0, 5, 'KENDALA !', 11.5, '#FFD6E0', stChip, { weight: 700 });

    const propProbG = G({ transform: `translate(${ox + 88}, 362)` }, host);
    drawRealProblemVignette11(propProbG, sp.idx);

    const propFixG = G({ transform: `translate(${ox + 88}, 362)`, opacity: '0' }, host);
    drawRealFixVignette11(propFixG, sp.idx);

    const underDesk = G({}, host);
    const ch = mkDirActor(underDesk, ox - 148, 650, 0.70, sp.role, 1, {
      seated: true,
      architect: sp.role === 'raka',
      glasses: sp.role === 'raka' || sp.role === 'nadia'
    });
    CI(ox - 215, 521, 10, '#F7B731', host);
    R(ox + 25, 510, 96, 18, '#1E3563', 5, host);
    R(ox - 252, 536, 504, 116, '#0B1A34', 10, host);
    R(ox - 258, 528, 516, 15, '#C88D55', 7, host);

    const probBanner = G({ transform: `translate(${ox}, 704)` }, host);
    R(-250, -39, 500, 78, '#6E1433', 14, probBanner);
    TX(0, -8, sp.prob, 18, '#FFFFFF', probBanner, { weight: 700 });
    TX(0, 20, 'Menghambat persetujuan & eksekusi lapangan', 13.5, '#F8C7D8', probBanner, { weight: 500 });

    const fixBanner = G({ transform: `translate(${ox}, 704)`, opacity: '0' }, host);
    R(-250, -39, 500, 78, '#178F68', 14, fixBanner);
    TX(0, -8, sp.fix, 18, '#FFFFFF', fixBanner, { weight: 700 });
    TX(0, 20, 'Solusi praktis diterapkan nyata di lapangan ✓', 13.5, '#D4F5E9', fixBanner, { weight: 500 });

    return { sp, ox, host, bgCard, topBar, stRect, stTx, propProbG, propFixG, ch, probBanner, fixBanner };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const slideU = easeInOutCubic(clamp01((lt - 10.90) / 0.88));

    // Smooth Camera Focus Movement Following Active Card #01 -> #02 -> #03 (Page 1) and #04 -> #05 -> #06 (Page 2) with Zero Edge Clipping!
    const camKfs11 = [
      [0.00,  960,  535, 1.00],
      [1.70,  932,  530, 1.02],
      [4.95,  932,  530, 1.02],
      [5.75,  960,  528, 1.03],
      [7.75,  960,  528, 1.03],
      [8.45,  988,  530, 1.02],
      [10.55, 988,  530, 1.02],
      [11.35, 960,  535, 1.00],
      [12.00, 932,  530, 1.02],
      [14.70, 932,  530, 1.02],
      [15.45, 960,  528, 1.03],
      [18.60, 960,  528, 1.03],
      [19.45, 988,  530, 1.02],
      [22.40, 988,  530, 1.02],
      [23.50, 960,  532, 1.01]
    ];
    const cm11 = evalActCam(camKfs11, lt);
    const pageShiftX = -2040 * slideU;
    strip11.setAttribute(
      'transform',
      `translate(960, 540) scale(${cm11.z.toFixed(4)}) translate(${(-cm11.cx + pageShiftX).toFixed(2)}, ${(-cm11.cy).toFixed(2)})`
    );

    cards11.forEach((c, i) => {
      const { sp, ox, host, bgCard, topBar, stRect, stTx, propProbG, propFixG, ch, probBanner, fixBanner } = c;

      if (sp.bx === 0 && slideU > 0.01) {
        const visOp = clamp01(1.0 - slideU * 3.4);
        host.setAttribute('opacity', visOp.toFixed(3));
        host.style.display = visOp <= 0.008 ? 'none' : 'block';
      } else if (sp.bx > 0 && slideU < 0.99) {
        const visOp = clamp01((slideU - 0.70) * 3.4);
        host.setAttribute('opacity', visOp.toFixed(3));
        host.style.display = visOp <= 0.008 ? 'none' : 'block';
      } else {
        host.setAttribute('opacity', '1');
        host.style.display = 'block';
      }

      const probInU = easeOutCubic(clamp01((lt - 0.65) / 0.30));
      const fixU = easeInOutCubic(clamp01((lt - sp.tFix) / 0.60));
      const solved = fixU > 0.5;
      const outOp = clamp01(1.0 - fixU * 2.28);
      const inOp  = clamp01((fixU - 0.52) * 2.10);

      propProbG.setAttribute('opacity', (probInU * outOp).toFixed(3));
      propProbG.setAttribute('transform', `translate(${ox + 88}, 362) scale(${(1 - fixU * 0.18).toFixed(4)})`);
      propFixG.setAttribute('opacity', inOp.toFixed(3));
      propFixG.setAttribute('transform', `translate(${ox + 88}, 362) scale(${lerp(0.75, 1.0, backOutC(inOp, 1.22)).toFixed(4)})`);

      probBanner.setAttribute('opacity', (probInU * outOp).toFixed(3));
      fixBanner.setAttribute('opacity', inOp.toFixed(3));
      bgCard.setAttribute('fill', kkLerpColor('#1F102B', '#0E3339', fixU));
      topBar.setAttribute('fill', kkLerpColor('#6E1433', '#178F68', fixU));
      stRect.setAttribute('fill', kkLerpColor('#3D0F24', '#0D4A38', fixU));
      stTx.textContent = solved ? 'TERATASI ✓' : 'KENDALA !';
      stTx.setAttribute('fill', kkLerpColor('#FFD6E0', '#FFD166', fixU));

      if (dots11[i]) {
        const probU = clamp01((lt - sp.tProb) / 0.32);
        const dotBase = probU > 0 ? kkLerpColor('#15254E', '#FF6B8B', probU) : '#15254E';
        dots11[i].setAttribute('fill', fixU > 0 ? kkLerpColor('#FF6B8B', '#2ED598', fixU) : dotBase);
      }

      const spkRaka11 = sp.role === 'raka' && (
        (sp.idx === 0 && lt >= 0.88 && lt <= 5.65) ||
        (sp.idx === 5 && lt >= 19.40 && lt <= 22.40)
      );
      const sweatFade = clamp01((lt - sp.tProb) / 0.45) * (1 - fixU) * 0.70;

      actDirChar(ch, t, S, [
        { t: S + sp.tProb - 0.2, dur: 0,    pose: sp.pPose },
        { t: S + sp.tFix - 0.3,  dur: 0.98, pose: 'pointR' },
        { t: S + sp.tFix + 0.7,  dur: 1.02, pose: 'presentRight' }
      ], [
        { t: S + 0.0,           expr: sp.pExpr },
        { t: S + sp.tFix - 0.1, dur: 0.70, expr: sp.fExpr }
      ], { isSpeaking: spkRaka11, sweat: sweatFade, posture: solved ? 'nod' : undefined });
    });
  });
})();

/* ============================================================================
   SLOT 11 · B12 (16.733s) — GRANDE FINALE PENUTUP TC-002:
   - Act 12a (0.00..8.12s): 6 Architectural Layers Building 1 Complete Performance Home (0.64s..6.85s)
     scaled grandly above sharp mkDirActor Raka (x=148, sc=0.72) & Nadia (x=1772, sc=0.70), followed by
     a natural narration breathing pause before the closing farewell.
   - Act 12b (8.12..16.733s):
     * Shot 1 (8.12..9.95s, during narration pause): Medium Shot (MS) on Tukang Bakso & Character Buying Bakso
       as seller actively hands a steaming bowl of bakso across the counter to the buyer.
     * Shot 2 (9.95..11.45s): Camera Track-Out (Dolly Out backward) + Optical Depth-of-Field Rack Focus shifting
       from the night neighborhood background to the 4 foreground NusaNet characters walking slowly while waving.
     * "Sampai Jumpa!" Slide-Wipe Reveal from Behind Background Houses (11.20..16.733s, synced to VO @ 11.584s):
       Emerges upward from behind the pitched roofs of the background houses with a bottom slide-wipe text animation.
============================================================================ */
(function buildB12() {
  const S = 11 * SLOT_STRIDE;
  const st = createStage('b12_kota_cahaya_dan_penutup', S, S + 44, 'dark');
  buildKokBisaWorld(st, 'golden_finale', { floorY: 808, widthSpan: 2400 });

  const defs = document.getElementById('masterDefs');
  let bgRackBlurEl = null;
  let fgRackBlurEl = null;
  let byeWipeRectEl = null;
  if (defs) {
    const fBg = N('filter', {
      id: 'lu3B12BgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    bgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fBg);

    const fFg = N('filter', {
      id: 'lu3B12FgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    fgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fFg);

    // Exact Roofline Horizon <clipPath> so "Sampai Jumpa!" literally emerges from behind the background houses!
    const cpBehindHouses = N('clipPath', { id: 'lu3B12BehindHousesClip' }, defs);
    N('path', {
      d: 'M -200 -220 L 2120 -220 L 2120 212 L 1785 212 L 1645 199 L 1505 212 L 1328 212 L 1188 199 L 1048 212 L 872 212 L 732 199 L 592 212 L 415 212 L 275 199 L 135 212 L -200 212 Z'
    }, cpBehindHouses);

    // Bottom-Up Slide-Wipe <clipPath> for the "Sampai Jumpa!" typography
    const cpTextWipe = N('clipPath', { id: 'lu3B12TextBottomWipeClip' }, defs);
    byeWipeRectEl = N('rect', {
      id: 'lu3B12TextWipeRect', x: '-340', y: '48', width: '680', height: '0'
    }, cpTextWipe);
  }

  // ==========================================================================
  // ACT 12A (0.00..8.12s): 6 ARCHITECTURAL LAYERS ASSEMBLING 1 COMPLETE HOME
  // ==========================================================================
  const actBloom = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 78, {
    align: 'center', variant: 'riseBlur',
    title: 'Enam Langkah Membangun Rumah Kinerja yang Utuh',
    titleSize: 27, highlights: ['Enam', 'Langkah', 'Rumah', 'Kinerja', 'Utuh'],
    tIn: wordLt('B12', 'enam', 0.55), tOut: wordLt('B12', 'utuh', 4.10)
  }, S);

  const plotBase = G({ 'data-bg-fixed': '1' }, actBloom);
  PA('M 265 738 L 1655 738 L 1735 782 L 185 782 Z', '#1D5E53', plotBase);
  PA('M 265 738 L 1655 738', 'none', plotBase, { stroke: '#2ED598', 'stroke-width': '3.5', opacity: '0.78' });
  PA('M 895 738 L 1025 738 L 1055 782 L 865 782 Z', '#CBD8E6', plotBase);

  const houseScaleWrap = G({ transform: 'translate(960, 738) scale(1.15)' }, actBloom);
  const houseRoot = G({}, houseScaleWrap);

  // LAYER 1: Solid Stone Plinth & Reinforced Concrete Slab Foundation
  const layer1G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-290, -38, 580, 38, '#536B88', 8, layer1G);
  R(-298, -46, 596, 12, '#8CA6C4', 5, layer1G);
  [-220, -110, 0, 110, 220].forEach((sx) => LN(`M ${sx} -34 L ${sx} -4`, '#3D526B', 2.5, layer1G));

  // LAYER 2: Timber Deck & 4 Structural Columns
  const layer2G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-276, -58, 552, 14, '#C98A55', 4, layer2G);
  [-248, -96, 96, 248].forEach((px) => {
    R(px - 11, -212, 22, 154, '#DCE8F5', 4, layer2G);
    R(px - 15, -216, 30, 8, '#9FB7D1', 3, layer2G);
  });
  R(-264, -220, 528, 12, '#7B96B5', 4, layer2G);

  // LAYER 3: Warm Cream Masonry Facade Walls & Lit Panoramic Windows
  const layer3G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-242, -208, 484, 150, '#FFF8EB', 4, layer3G);
  R(88,   -208, 154, 150, '#F0E2CA', 2, layer3G);
  [[-198, -178, 92, 76], [116, -178, 94, 76]].forEach(([wx, wy, ww, wh]) => {
    R(wx - 5, wy - 5, ww + 10, wh + 10, '#1B355E', 6, layer3G);
    R(wx, wy, ww, wh, '#FFE294', 4, layer3G);
    LN(`M ${wx + ww/2} ${wy} L ${wx + ww/2} ${wy + wh} M ${wx} ${wy + wh/2} L ${wx + ww} ${wy + wh/2}`, '#1B355E', 3, layer3G);
    R(wx - 8, wy + wh + 3, ww + 16, 7, '#C98A55', 3, layer3G);
  });

  // LAYER 4: Teak Double Entrance Door, Cantilevered Porch Canopy, & Front Shrubs
  const layer4G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-58, -176, 116, 118, '#7A4622', 6, layer4G);
  R(-50, -168, 46, 110, '#9E5E2E', 4, layer4G);
  R(4,   -168, 46, 110, '#9E5E2E', 4, layer4G);
  CI(-10, -112, 4, '#FFD166', layer4G);
  CI(10,  -112, 4, '#FFD166', layer4G);
  R(-88, -194, 176, 16, '#1D4E6B', 6, layer4G);
  R(-88, -194, 176, 5, '#5CE1E6', 2.5, layer4G);
  [[-268, -46], [-234, -44], [234, -44], [268, -46]].forEach(([bx, by], bi) => {
    CI(bx, by - 12, bi % 2 === 0 ? 22 : 18, bi % 2 === 0 ? '#178F68' : '#2ED598', layer4G);
  });
  R(-68, -46, 136, 12, '#B6C7D9', 4, layer4G);
  R(-78, -34, 156, 12, '#9EB3CA', 4, layer4G);

  // LAYER 5: Second-Story Mezzanine Walls, Upper Windows, & Glass Balcony
  const layer5G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-216, -334, 432, 116, '#FFFDF7', 4, layer5G);
  R(68,   -334, 148, 116, '#F4E8D4', 2, layer5G);
  [[-168, -308, 86, 62], [-28, -308, 72, 62], [102, -308, 80, 62]].forEach(([wx, wy, ww, wh], wi) => {
    R(wx - 4, wy - 4, ww + 8, wh + 8, '#1B355E', 5, layer5G);
    R(wx, wy, ww, wh, wi === 1 ? '#8CE8FA' : '#FFE294', 3, layer5G);
    LN(`M ${wx + ww/2} ${wy} L ${wx + ww/2} ${wy + wh}`, '#1B355E', 2.6, layer5G);
  });
  R(-232, -248, 464, 24, 'rgba(124, 232, 255, 0.28)', 4, layer5G);
  LN('M -232 -248 L 232 -248', '#DCE8F5', 4, layer5G);
  [-230, -115, 0, 115, 230].forEach((rx) => LN(`M ${rx} -248 L ${rx} -222`, '#DCE8F5', 3, layer5G));

  // LAYER 6: Complete Pitched Gable Roof & Dormer Skylight
  const layer6G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(132, -432, 34, 68, '#8A5630', 4, layer6G);
  R(126, -438, 46, 10, '#DCE8F5', 3, layer6G);
  PA('M -258 -330 L 0 -452 L 258 -330 Z', '#178F68', layer6G);
  PA('M -258 -330 L 0 -452 L 18 -330 Z', '#2ED598', layer6G);
  PA('M -266 -326 L 0 -454 L 266 -326', 'none', layer6G, { stroke: '#FFD166', 'stroke-width': '7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M -52 -346 L 0 -386 L 52 -346 Z', '#FFFDF7', layer6G);
  CI(0, -360, 13, '#FFE294', layer6G, { stroke: '#1B355E', 'stroke-width': '3.5' });

  const crownHouse12a = G({ transform: 'translate(960, 168)', opacity: '0', 'data-self-tf': '1' }, actBloom);
  R(-195, -26, 390, 52, '#178F68', 26, crownHouse12a);
  TX(0, 6, 'RUMAH KINERJA TERBANGUN UTUH ✓', 15, '#FFD166', crownHouse12a, { weight: 700 });

  const houseLayerSpecs = [
    { side: 'L', cx: 382,  cy: 678, col: '#2ED598', t0: 0.64, gEl: layer1G, riseY:  24, lbl: '1. Tulis Sebagai Hasil',  sub: 'Pondasi Sasaran' },
    { side: 'R', cx: 1538, cy: 616, col: '#5CE1E6', t0: 1.95, gEl: layer2G, riseY:  28, lbl: '2. Sepakati Target',      sub: 'Tiang & Lantai' },
    { side: 'L', cx: 382,  cy: 550, col: '#FFD166', t0: 2.86, gEl: layer3G, riseY:  24, lbl: '3. Timbang dengan Jujur', sub: 'Dinding & Jendela' },
    { side: 'R', cx: 1538, cy: 488, col: '#2ED598', t0: 4.32, gEl: layer4G, riseY:  20, lbl: '4. Uji Terkendali',       sub: 'Pintu & Teras' },
    { side: 'L', cx: 382,  cy: 422, col: '#FFD166', t0: 5.03, gEl: layer5G, riseY:  26, lbl: '5. Rangkum 1 Halaman',    sub: 'Lantai Atas' },
    { side: 'R', cx: 1538, cy: 360, col: '#5CE1E6', t0: 5.88, gEl: layer6G, riseY: -26, lbl: '6. Tinjau Berkala',       sub: 'Atap Pelindung' }
  ].map((ls) => {
    const badge = G({ transform: `translate(${ls.cx}, ${ls.cy})`, opacity: '0', 'data-self-tf': '1' }, actBloom);
    R(-154, -28, 308, 56, '#14264F', 16, badge);
    TX(0, -3, ls.lbl, 14.5, '#FFFFFF', badge, { weight: 700 });
    TX(0, 17, ls.sub, 11.5, ls.col, badge, { weight: 600 });
    return { ls, badge };
  });

  const raka12a  = mkDirActor(actBloom, 148,  808, 0.72, 'raka', 1, { architect: true });
  const nadia12a = mkDirActor(actBloom, 1772, 808, 0.70, 'nadia', -1);

  // ==========================================================================
  // ACT 12B (8.12..16.733s): LIVELY NIGHT NEIGHBORHOOD OUTRO WITH DOF RACK FOCUS!
  // ==========================================================================
  const actFinale = G({ opacity: '0' }, st.hero);

  // PLANE 1: BACKGROUND & MIDGROUND NIGHT NEIGHBORHOOD LIFE (Receives Dynamic Rack Focus Blur!)
  const bgNightLifeG = G(defs ? { filter: 'url(#lu3B12BgRackFilter)' } : {}, actFinale);
  const estateBg = G({ 'data-bg-fixed': '1' }, bgNightLifeG);

  R(-360, -240, 2640, 900, 'url(#lu3SkyGoldenFinale)', 0, estateBg);
  EL(960, 500, 1080, 360, 'url(#kkHaloGold)', estateBg, { opacity: '0.62' });
  CI(1380, 236, 136, 'url(#kkHaloGold)', estateBg, { opacity: '0.68' });
  CI(1380, 236, 52, '#FFE8A3', estateBg, { opacity: '0.92' });
  PA('M -320 660 Q 280 500 920 602 Q 1520 495 2240 660 Z', '#153F4B', estateBg, { opacity: '0.82' });
  R(-320, 628, 2560, 22, '#154640', 0, estateBg);
  R(-320, 646, 2560, 18, '#294D73', 0, estateBg);
  R(-320, 664, 2560, 82, '#0F203C', 0, estateBg);
  LN('M -280 704 L 2200 704', 'rgba(255, 225, 148, 0.38)', 3.2, estateBg, { 'stroke-dasharray': '22 18' });

  const winSilhouetteActors = [];

  function drawGrandNightHouseWithSilhouettes(parent, cx, groundY, sc, cfg) {
    const hg = G({ transform: `translate(${cx}, ${groundY}) scale(${sc})` }, parent);
    R(-136, -32, 272, 6, '#23486E', 3, hg, { opacity: '0.85' });
    for (let fx = -132; fx <= 132; fx += 24) R(fx - 2.5, -38, 5, 38, '#1B3958', 2, hg, { opacity: '0.85' });
    R(-122, -14, 244, 14, '#365173', 3, hg);
    R(-114, -128, 228, 114, cfg.wall, 4, hg);
    R(26,   -128, 88,  114, cfg.wallShade, 2, hg);

    function drawLitWindowWithWorker(wx, wy, ww, wh, workerMode, phOff) {
      R(wx - 3.5, wy - 3.5, ww + 7, wh + 7, '#0D1E38', 4, hg);
      R(wx, wy, ww, wh, '#F4B942', 3, hg);
      R(wx + 2, wy + 2, ww - 4, wh * 0.35, '#FFE396', 2, hg, { opacity: '0.68' });

      const silG = G({ transform: `translate(${(wx + ww * 0.5).toFixed(1)}, ${(wy + wh).toFixed(1)})` }, hg);
      if (workerMode === 'laptop') {
        R(-ww * 0.44, -10, ww * 0.88, 10, '#102240', 1, silG);
        const bodySil = G({}, silG);
        PA('M -12.5 -10 C -12.5 -24 11.5 -24 11.5 -10 Z', '#081326', bodySil);
        CI(-2.5, -28.5, 6.8, '#081326', bodySil);
        PA('M 3 -10 L 14 -10 L 16 -20 L 5 -20 Z', '#081326', silG);
        PA('M 5 -19 L 14 -19 L 12.5 -11.5 L 4 -11.5 Z', '#5CE1E6', silG, { opacity: '0.88' });
        winSilhouetteActors.push({ el: bodySil, mode: 'laptop', ph: phOff });
      } else if (workerMode === 'architect') {
        R(2, -30, 15, 20, '#0E2242', 1.5, silG);
        R(4, -28, 11, 15, '#5CE1E6', 1, silG, { opacity: '0.68' });
        const bodySil = G({}, silG);
        PA('M -14 -4 C -14 -23 3.5 -23 3.5 -4 Z', '#081326', bodySil);
        CI(-5.5, -28.5, 6.4, '#081326', bodySil);
        LN('M -2 -17 L 7 -22', '#081326', 3.4, bodySil, { 'stroke-linecap': 'round' });
        winSilhouetteActors.push({ el: bodySil, mode: 'architect', ph: phOff });
      }
      LN(`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh} M ${wx} ${wy + wh * 0.52} L ${wx + ww} ${wy + wh * 0.52}`, '#0D1E38', 2.2, hg);
    }

    let roofBaseY = -126;
    if (cfg.twoStory) {
      R(-100, -218, 200, 92, cfg.wall, 4, hg);
      R(20,   -218, 80,  92, cfg.wallShade, 2, hg);
      drawLitWindowWithWorker(-74, -196, 50, 44, cfg.wTopL || 'laptop', cx * 0.01);
      drawLitWindowWithWorker(24,  -196, 50, 44, cfg.wTopR || 'architect', cx * 0.01 + 1.5);
      R(-108, -142, 216, 16, 'rgba(62,158,190,0.28)', 3, hg);
      LN('M -108 -142 L 108 -142', '#2B5B84', 3, hg);
      roofBaseY = -216;
    }

    drawLitWindowWithWorker(-88, -98, 52, 48, cfg.wBotL || 'architect', cx * 0.01 + 0.8);
    drawLitWindowWithWorker(36,  -98, 52, 48, cfg.wBotR || 'laptop', cx * 0.01 + 2.2);

    R(-19, -90, 38, 76, '#7E4924', 4, hg);
    CI(11, -50, 3, '#FFD166', hg);
    R(-34, -102, 68, 10, '#163D57', 4, hg);

    R(58, roofBaseY - 64, 22, 44, '#6E4324', 3, hg);
    PA(`M -134 ${roofBaseY + 2} L 0 ${roofBaseY - 84} L 134 ${roofBaseY + 2} Z`, cfg.roofShade, hg);
    PA(`M -134 ${roofBaseY + 2} L 0 ${roofBaseY - 84} L 14 ${roofBaseY + 2} Z`, cfg.roof, hg);
    PA(`M -136 ${roofBaseY + 4} L 0 ${roofBaseY - 86} L 136 ${roofBaseY + 4}`, 'none', hg, {
      stroke: cfg.trim, 'stroke-width': '4.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    });
    CI(0, roofBaseY - 32, 10, '#FFE294', hg, { stroke: '#0F223D', 'stroke-width': '2.8' });

    CI(-116, -14, 15, '#146E52', hg);
    CI(116,  -14, 15, '#1D8A68', hg);
  }

  drawGrandNightHouseWithSilhouettes(estateBg, 275,  634, 1.44, {
    twoStory: true, wall: '#1B365D', wallShade: '#122645', roof: '#1F8391', roofShade: '#15606B', trim: '#D9A441',
    wTopL: 'laptop', wTopR: 'architect', wBotL: 'architect', wBotR: 'laptop'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 732,  634, 1.44, {
    twoStory: true, wall: '#173257', wallShade: '#102340', roof: '#B86E18', roofShade: '#8F5310', trim: '#D9A441',
    wTopL: 'architect', wTopR: 'laptop', wBotL: 'laptop', wBotR: 'architect'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 1188, 634, 1.44, {
    twoStory: true, wall: '#173257', wallShade: '#102340', roof: '#1D8A68', roofShade: '#13634B', trim: '#D9A441',
    wTopL: 'laptop', wTopR: 'architect', wBotL: 'architect', wBotR: 'laptop'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 1645, 634, 1.44, {
    twoStory: true, wall: '#1B365D', wallShade: '#122645', roof: '#246694', roofShade: '#1A4B6E', trim: '#5CE1E6',
    wTopL: 'architect', wTopR: 'laptop', wBotL: 'laptop', wBotR: 'architect'
  });

  [436, 960, 1416].forEach((lx) => {
    const armDir = 1;
    R(lx - 3.5, 446, 7, 210, '#162C4E', 3, estateBg);
    PA(`M ${lx} 449 Q ${lx + armDir * 22} 431 ${lx + armDir * 34} 447`, 'none', estateBg, { stroke: '#162C4E', 'stroke-width': '5', 'stroke-linecap': 'round' });
    PA(`M ${lx + armDir * 26} 453 L ${lx + armDir * 42} 453 L ${lx + armDir * 125} 662 L ${lx - armDir * 55} 662 Z`, 'url(#lu3AmberKeyCone)', estateBg, { opacity: '0.36' });
    CI(lx + armDir * 34, 453, 24, 'url(#kkHaloGold)', estateBg, { opacity: '0.72' });
    CI(lx + armDir * 34, 453, 8, '#FFE082', estateBg);
  });

  const baksoStallG = G({ transform: 'translate(504, 656) scale(0.84)' }, bgNightLifeG);
  EL(-4, 6, 94, 9, 'rgba(4, 9, 22, 0.50)', baksoStallG);
  const baksoSeller = mkDirActor(baksoStallG, -23, 2, 0.25, 'raka', 1, {
    casualTheme: 'emerald',
    glasses: false,
    gazeTarget: 'right_monitor',
    phaseOffset: 0.25
  });
  const baksoBuyer  = mkDirActor(baksoStallG, 66,  4, 0.25, 'sales', -1, {
    glasses: false,
    gazeTarget: 'left_audience',
    phaseOffset: 1.65
  });

  const cartBodyG = G({}, baksoStallG);
  R(-74, -20, 6, 22, '#6E4323', 3, cartBodyG);
  R(34,  -20, 6, 22, '#6E4323', 3, cartBodyG);
  R(-94, -48, 22, 6, '#8A5630', 3, cartBodyG);
  R(-76, -50, 118, 38, '#1B6CA8', 7, cartBodyG);
  R(-71, -46, 108, 30, '#C98A55', 5, cartBodyG);
  R(-66, -42, 98,  19, '#15254E', 4, cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.5' });
  TX(-17, -29, 'BAKSO & MIE AYAM', 8.2, '#FFD166', cartBodyG, { weight: 700 });
  R(-76, -118, 5.5, 68, '#8A5630', 2, cartBodyG);
  R(36,  -118, 5.5, 68, '#8A5630', 2, cartBodyG);
  R(-72, -114, 108, 64, 'rgba(188, 238, 255, 0.14)', 6, cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#C98A55', 'stroke-width': '2.2' });
  R(-70, -66, 24, 16, '#B8C7D9', 3.5, cartBodyG);
  R(-70, -66, 7.5, 16, '#9EB2C8', 3, cartBodyG);
  EL(-58.0, -66, 12.8, 3.2, '#DCE8F5', cartBodyG);
  const baksoLadleG = G({ transform: 'translate(-58.0, -66) rotate(8)', 'data-self-tf': '1' }, cartBodyG);
  LN('M 0 1.5 L -1.2 -10.5', '#DCE8F5', 2.3, baksoLadleG, { 'stroke-linecap': 'round' });
  CI(-1.3, -11.2, 2.2, '#FFD166', baksoLadleG);
  EL(0.5, 1.8, 4.6, 2.1, '#95ADC4', baksoLadleG);
  fxSteamWisps(cartBodyG, -58.0, -72, S + 8.0, S + 16.8, 'rgba(255, 248, 230, 0.78)', 0.36);
  const servedBowlG = G({ transform: 'translate(18, -57)', 'data-self-tf': '1' }, cartBodyG);
  PA('M -10 -4 C -10 5.5 10 5.5 10 -4 Z', '#FFFDF7', servedBowlG);
  R(-10.5, -5.6, 21, 2.1, '#2EB3C0', 1.0, servedBowlG);
  CI(-4.0, -6.0, 2.9, '#9E7350', servedBowlG);
  CI(0.5,  -7.0, 3.2, '#B58963', servedBowlG);
  CI(4.6,  -5.8, 2.8, '#A67C58', servedBowlG);
  CI(-1.8, -7.5, 1.6, '#2EB3C0', servedBowlG);
  CI(2.8,  -7.3, 1.5, '#FF4D6D', servedBowlG);
  fxSteamWisps(servedBowlG, 0, -10, S + 8.0, S + 16.8, 'rgba(255, 248, 230, 0.85)', 0.28);
  LN('M 8 -116 L 8 -104', '#15254E', 1.8, cartBodyG);
  CI(8, -101, 15, 'url(#kkHaloGold)', cartBodyG, { opacity: '0.85' });
  CI(8, -101, 4.5, '#FFE082', cartBodyG);
  PA('M -84 -116 L 48 -116 L 38 -132 L -74 -132 Z', '#8C1D2E', cartBodyG);
  R(-78, -119, 120, 4.5, '#FFD166', 2.2, cartBodyG);
  CI(-16, -12, 14, '#101D3B', cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#C98A55', 'stroke-width': '3.5' });
  CI(-16, -12, 3.8, '#FFD166', cartBodyG);

  const pedWalk1 = mkSideActor(bgNightLifeG, 165,  656, 0.25, 'raka',         1,  { glasses: false, casualTheme: 'urban', phaseOffset: 0.11 });
  const pedWalk2 = mkSideActor(bgNightLifeG, 888,  656, 0.25, 'nadia',        1,  { glasses: false, phaseOffset: 0.42 });
  const pedWalk3 = mkSideActor(bgNightLifeG, 1565, 656, 0.26, 'staff_manual', -1, { glasses: false, phaseOffset: 0.64 });

  const nightCarG = G({ transform: 'translate(125, 690) scale(1.16)' }, bgNightLifeG);
  PA('M 84 -12 L 265 -34 L 265 18 L 84 4 Z', 'url(#lu3AmberKeyCone)', nightCarG, { opacity: '0.62' });
  EL(0, 12, 86, 9, 'rgba(4, 8, 20, 0.55)', nightCarG);
  PA('M -78 4 L -78 -16 L -48 -20 L -24 -42 L 32 -42 L 56 -20 L 84 -14 L 84 4 Z', '#1D7888', nightCarG);
  PA('M -20 -38 L 8 -38 L 8 -20 L -38 -20 Z', '#8CE8FA', nightCarG, { opacity: '0.76' });
  PA('M 14 -38 L 30 -38 L 48 -20 L 14 -20 Z', '#8CE8FA', nightCarG, { opacity: '0.76' });
  CI(24, -29, 5.5, '#0D1B36', nightCarG);
  R(78, -12, 8, 7, '#FFE082', 3, nightCarG);
  R(-80, -13, 6, 7, '#FF4D6D', 2, nightCarG);
  CI(-46, 4, 15, '#0B152C', nightCarG);
  CI(-46, 4, 7, '#9DB4C8', nightCarG);
  CI(48, 4, 15, '#0B152C', nightCarG);
  CI(48, 4, 7, '#9DB4C8', nightCarG);

  const nightMotoG = G({ transform: 'translate(1785, 724) scale(1.14)' }, bgNightLifeG);
  PA('M -38 -14 L -185 -30 L -185 12 L -38 0 Z', 'url(#lu3AmberKeyCone)', nightMotoG, { opacity: '0.58' });
  EL(0, 10, 44, 7, 'rgba(4, 8, 20, 0.52)', nightMotoG);
  CI(-26, 2, 12, '#0B152C', nightMotoG);
  CI(-26, 2, 5.5, '#9DB4C8', nightMotoG);
  CI(26, 2, 12, '#0B152C', nightMotoG);
  CI(26, 2, 5.5, '#9DB4C8', nightMotoG);
  PA('M -28 -2 L -18 -24 L -8 -24 L -12 -6 L 12 -6 L 20 -20 L 34 -18 L 28 -2 Z', '#E05A6D', nightMotoG);
  PA('M -4 -22 L 10 -42 L 22 -38 L 14 -18 Z', '#1D6B78', nightMotoG);
  LN('M 6 -38 L -14 -24', '#268C9E', 4.5, nightMotoG, { 'stroke-linecap': 'round' });
  CI(11, -48, 8.5, '#FFD166', nightMotoG);
  CI(-22, -16, 4.5, '#FFE082', nightMotoG);

  const byeBehindHousesLayer = G(defs ? { 'clip-path': 'url(#lu3B12BehindHousesClip)' } : {}, actFinale);
  const byePill = G({ transform: 'translate(960, 256)', opacity: '0', 'data-self-tf': '1' }, byeBehindHousesLayer);
  R(-258, -42, 516, 84, '#15254E', 42, byePill);
  R(-248, -33, 496, 66, '#0E1C3D', 33, byePill);
  CI(-212, 0, 7.5, '#2EB3C0', byePill);
  CI(212,  0, 7.5, '#5CE1E6', byePill);
  const byeTextClipHost = G(defs ? { 'clip-path': 'url(#lu3B12TextBottomWipeClip)' } : {}, byePill);
  const byeTextInnerG = G({ 'data-self-tf': '1' }, byeTextClipHost);
  TX(0, 12, 'Sampai Jumpa!', 34, '#FFD166', byeTextInnerG, { weight: 700, 'letter-spacing': '0.04em' });

  const fgTeamWaveG = G(defs ? { filter: 'url(#lu3B12FgRackFilter)' } : {}, actFinale);

  R(-320, 746, 2560, 10, '#2796A3', 0, fgTeamWaveG);
  R(-320, 756, 2560, 340, '#0C1C3A', 0, fgTeamWaveG);
  R(-320, 858, 2560, 76, '#142A52', 0, fgTeamWaveG, { opacity: '0.72' });
  LN('M -320 858 L 2240 858', '#2796A3', 2, fgTeamWaveG, { opacity: '0.32' });
  EL(960, 888, 720, 48, 'url(#kkHaloCyan)', fgTeamWaveG, { opacity: '0.22' });

  const tech12b  = mkDirActor(fgTeamWaveG, 605,  884, 0.56, 'teknisi', 1, { phaseOffset: 0.20 });
  const raka12b  = mkDirActor(fgTeamWaveG, 830,  884, 0.58, 'raka',    1, { architect: true, phaseOffset: 1.75 });
  const nadia12b = mkDirActor(fgTeamWaveG, 1055, 884, 0.56, 'nadia',   1, { phaseOffset: 3.30 });
  const boss12b  = mkDirActor(fgTeamWaveG, 1280, 884, 0.56, 'boss_m',  1, { glasses: false, phaseOffset: 4.85 });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo12b = easeInOutCubic(clamp01((lt - 8.12) / 0.40));
    const opA = smoothUnderOp(uTo12b);
    const opB = uTo12b;
    showAct(actBloom, opA);
    showAct(actFinale, opB);

    if (opA > 0.004) {
      // Touch 2 — Single Continuous Unbroken Pedestal-Rise Micro-Glide (~3.4 px/sec, easeInOutCubic, ZERO intermediate stops/jumps)
      applyActCam(actBloom, [
        [0.0,  960, 534, 1.00],
        [8.26, 960, 506, 1.05]
      ], lt, opA);

      houseLayerSpecs.forEach(({ ls, badge }) => {
        if (lt < ls.t0) {
          ls.gEl.setAttribute('opacity', '0');
          badge.setAttribute('opacity', '0');
          return;
        }
        const u = backOutC(clamp01((lt - ls.t0) / 0.50), 1.18);
        const op = clamp01((lt - ls.t0) / 0.24);
        ls.gEl.setAttribute('opacity', op.toFixed(3));
        ls.gEl.setAttribute('transform', `translate(0, ${((1 - u) * ls.riseY).toFixed(2)})`);
        popCardUniform(badge, ls.cx, ls.cy, lt, ls.t0 + 0.06, 0.40, 0.0);
      });
      popCardUniform(crownHouse12a, 960, 168, lt, 6.08, 0.38, 0.0);

      actDirChar(raka12a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentRight' },
        { t: S + 2.8, dur: 1.00, pose: 'pointR' },
        { t: S + 6.8, dur: 1.00, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.60 && lt <= 8.04, posture: 'leanIn' });

      actDirChar(nadia12a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 4.3, dur: 1.00, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      applyActCam(actFinale, [
        [8.12,  506, 594, 2.56],
        [9.92,  514, 590, 2.46],
        [11.45, 960, 506, 1.00],
        [16.73, 960, 508, 1.02]
      ], lt, opB);

      // Foreground Promenade Reveal & 3-Phase Optical Depth-of-Field Rack Focus:
      // - During Medium Shot on Tukang Bakso (8.12..9.80s): bgBlur=0.0px (100% tack-sharp!), fgTeamWaveG is behind the lens (opacity=0 -> fades in smoothly 9.80..10.38s as camera tracks out!)
      // - During Camera Track-Out (9.90..11.45s): Focus racks from Background (bgBlur: 0.0 -> 3.4px) to Foreground Waving Team (fgBlur: 5.2 -> 0.0px)!
      // - During Farewell & Post-VO Hold (11.45..16.73s): Foreground 100% sharp (0.0px), Background settles to 2.3px creamy night bokeh.
      const fgRevealOp = easeInOutCubic(clamp01((lt - 9.80) / 0.56));
      fgTeamWaveG.setAttribute('opacity', fgRevealOp.toFixed(3));
      fgTeamWaveG.style.display = fgRevealOp <= 0.005 ? 'none' : 'block';

      const uRackToFg = easeInOutCubic(clamp01((lt - 9.90) / 1.30));
      const uBgBloom  = easeInOutCubic(clamp01((lt - 10.05) / 1.40));
      const uBgSettle = easeInOutCubic(clamp01((lt - 12.10) / 2.40));
      const fgBlurPx  = (1.0 - uRackToFg) * 5.2;
      const bgBlurPx  = lerp(0.0, 3.4, uBgBloom) - 1.10 * uBgSettle;

      if (fgRackBlurEl) {
        if (fgBlurPx > 0.12) {
          fgTeamWaveG.setAttribute('filter', 'url(#lu3B12FgRackFilter)');
          fgRackBlurEl.setAttribute('stdDeviation', fgBlurPx.toFixed(2));
        } else {
          fgTeamWaveG.removeAttribute('filter');
          fgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }
      if (bgRackBlurEl) {
        if (bgBlurPx > 0.12) {
          bgNightLifeG.setAttribute('filter', 'url(#lu3B12BgRackFilter)');
          bgRackBlurEl.setAttribute('stdDeviation', bgBlurPx.toFixed(2));
        } else {
          bgNightLifeG.removeAttribute('filter');
          bgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }

      // 1. Animate Working Silhouettes inside the 16 Lit House Windows
      winSilhouetteActors.forEach((w) => {
        const bob = Math.sin(lt * 2.8 + w.ph) * 1.6;
        const tilt = Math.cos(lt * 2.2 + w.ph) * 3.8;
        w.el.setAttribute('transform', `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });

      // 2. Animate Tukang Bakso & Customer Buying Bakso (Fluid Ladling with Left Hand & Steaming Bowl Hand-Off across Open Right Counter!)
      const uLadleDip  = easeInOutCubic(clamp01((lt - 8.12) / 0.45));
      const uServeBowl = easeInOutCubic(clamp01((lt - 8.42) / 1.18));
      const sBr  = Math.sin(lt * 2.4 + 0.25);
      const sLag = Math.sin(lt * 2.4 - 0.15);
      const ladleRot = lerp(-10, 12, uLadleDip) + sLag * 7.5;
      const ladleY   = -66.0 + Math.sin(uLadleDip * Math.PI) * 2.0 - sBr * 1.0;
      baksoLadleG.setAttribute('transform', `translate(-58.0, ${ladleY.toFixed(2)}) rotate(${ladleRot.toFixed(2)})`);

      const bowlX = lerp(12.0, 19.5, uServeBowl);
      const bowlY = lerp(-57.5, -56.5, uServeBowl) - Math.sin(uServeBowl * Math.PI) * 2.4;
      servedBowlG.setAttribute('transform', `translate(${bowlX.toFixed(2)}, ${bowlY.toFixed(2)})`);

      actDirChar(baksoSeller, t, S, [
        { t: S + 8.1, dur: 0,    pose: 'presentRight' },
        { t: S + 8.5, dur: 0.95, pose: 'pointR' },
        { t: S + 9.6, dur: 0.95, pose: 'presentRight' }
      ], 'happy', { posture: 'leanIn' });

      // Articulate Tukang Bakso's arms so his left hand (above y=-66 cauldron rim at x=-59, y=-76) physically grips & stirs the cauldron ladle and his right hand presents the steaming bowl across the open counter!
      if (baksoSeller.torso && baksoSeller.head && baksoSeller.Larm && baksoSeller.Lfore && baksoSeller.Rarm && baksoSeller.Rfore) {
        baksoSeller.torso.r = 2.6 + uServeBowl * 2.4 + sBr * 0.9;
        baksoSeller.torso.apply();
        baksoSeller.head.r = 2.2 + uServeBowl * 1.6 + Math.sin(lt * 3.1) * 1.8;
        baksoSeller.head.apply();
        // Screen-left arm reaches above cauldron rim (elbow y=-67.8, wrist y=-76.0 -> 100% visible above cauldron y=-66!)
        baksoSeller.Larm.r  = 54.0 + sBr * 3.8;
        baksoSeller.Lfore.r = 72.0 - sLag * 6.5;
        if (baksoSeller.Lhand) { baksoSeller.Lhand.r = -18.0 + sLag * 5.0; baksoSeller.Lhand.apply(); }
        baksoSeller.Larm.apply();
        baksoSeller.Lfore.apply();
        // Screen-right arm extends unimpeded across the open counter to present the steaming bakso bowl
        baksoSeller.Rarm.r  = lerp(-36.0, -52.0, uServeBowl) + sBr * 3.5;
        baksoSeller.Rfore.r = lerp(-26.0, -18.0, uServeBowl) + sLag * 4.5;
        if (baksoSeller.Rhand) { baksoSeller.Rhand.r = 10.0 + sLag * 3.5; baksoSeller.Rhand.apply(); }
        baksoSeller.Rarm.apply();
        baksoSeller.Rfore.apply();
      }

      actDirChar(baksoBuyer, t, S, [
        { t: S + 8.1, dur: 0, pose: 'presentLeft' }
      ], [
        { t: S + 8.1, expr: 'curious' },
        { t: S + 8.75, dur: 0.70, expr: 'warmSmile' }
      ], { posture: 'nod' });

      // Articulate Customer's contrapposto legs, torso lean-in, receiving left hand at right rim of bowl (+30, -58), & visible inward-bent right forearm!
      if (baksoBuyer.root && baksoBuyer.torso && baksoBuyer.head && baksoBuyer.Larm && baksoBuyer.Lfore && baksoBuyer.Rarm && baksoBuyer.Rfore) {
        const bSw  = Math.cos(lt * 1.65 + 1.65);
        const bBr  = Math.sin(lt * 2.20 + 1.65);
        const bLag = Math.sin(lt * 2.20 + 1.45);
        baksoBuyer.root.x = -2.0 - uServeBowl * 1.6 + bSw * 1.4;
        baksoBuyer.root.y = -Math.abs(bSw) * 1.4;
        baksoBuyer.root.apply();
        if (baksoBuyer.Lthigh && baksoBuyer.Rthigh && baksoBuyer.Lshin && baksoBuyer.Rshin && baksoBuyer.Lfoot && baksoBuyer.Rfoot) {
          baksoBuyer.Lthigh.r = -6.2 - uServeBowl * 1.8 + bSw * 1.5;
          baksoBuyer.Lshin.r  =  9.2 + uServeBowl * 2.2;
          baksoBuyer.Rthigh.r =  5.4 + bSw * 1.2;
          baksoBuyer.Rshin.r  =  2.4 + Math.max(0, bSw) * 2.6;
          baksoBuyer.Lfoot.r  = -(baksoBuyer.Lthigh.r + baksoBuyer.Lshin.r) * 0.35;
          baksoBuyer.Rfoot.r  = -(baksoBuyer.Rthigh.r + baksoBuyer.Rshin.r) * 0.35;
          baksoBuyer.Lthigh.apply(); baksoBuyer.Rthigh.apply();
          baksoBuyer.Lshin.apply();  baksoBuyer.Rshin.apply();
          baksoBuyer.Lfoot.apply();  baksoBuyer.Rfoot.apply();
        }
        baksoBuyer.torso.r = -3.6 - uServeBowl * 1.8 - bBr * 0.8;
        baksoBuyer.torso.apply();
        baksoBuyer.head.r = -2.6 - uServeBowl * 1.0 + Math.sin(lt * 3.0 + 0.8) * 2.0;
        baksoBuyer.head.apply();
        // Front screen-left arm reaches to right rim of servedBowlG (x=+30, y=-58 -> 0% finger-meatball overlap!)
        baksoBuyer.Larm.r  = lerp(32.0, 41.0, uServeBowl) + bBr * 2.8;
        baksoBuyer.Lfore.r = lerp(20.0, 28.0, uServeBowl) + bLag * 3.8;
        if (baksoBuyer.Lhand) { baksoBuyer.Lhand.r = 6.0 + bLag * 3.2; baksoBuyer.Lhand.apply(); }
        baksoBuyer.Larm.apply();
        baksoBuyer.Lfore.apply();
        // Outer screen-right arm bends naturally inward in front of cardigan waist (100% visible 5-finger right hand!)
        baksoBuyer.Rarm.r  = -18.0 - bBr * 1.8;
        baksoBuyer.Rfore.r =  22.0 + bLag * 3.0;
        if (baksoBuyer.Rhand) { baksoBuyer.Rhand.r = 5.0 + bLag * 2.4; baksoBuyer.Rhand.apply(); }
        baksoBuyer.Rarm.apply();
        baksoBuyer.Rfore.apply();
      }

      // 3. Animate 3 Strolling Night Pedestrians with Ground-Clamped 4-Pose Contrapposto Walk Cycle (`applySideWalkCycle4Pose`)
      const pedDt = Math.max(0, lt - 8.12);

      const p1x = 226 + pedDt * 19.5;
      const cyc1 = (pedDt * 0.88 + 0.11) % 1.0;
      animateSideProfileActor(pedWalk1, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk1, cyc1, 1.0);
      pedWalk1.place.setAttribute('transform', `translate(${p1x.toFixed(2)}, 656.00) scale(0.25)`);
      if (pedWalk1.floorShadow) {
        pedWalk1.floorShadow.setAttribute('cx', p1x.toFixed(2));
        pedWalk1.floorShadow.setAttribute('cy', '656.5');
      }

      const p2x = 928 + pedDt * 18.0;
      const cyc2 = (pedDt * 0.84 + 0.42) % 1.0;
      animateSideProfileActor(pedWalk2, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk2, cyc2, 1.0);
      pedWalk2.place.setAttribute('transform', `translate(${p2x.toFixed(2)}, 656.00) scale(0.25)`);
      if (pedWalk2.floorShadow) {
        pedWalk2.floorShadow.setAttribute('cx', p2x.toFixed(2));
        pedWalk2.floorShadow.setAttribute('cy', '656.5');
      }

      const p3x = 1565 - pedDt * 21.0;
      const cyc3 = (pedDt * 0.90 + 0.64) % 1.0;
      animateSideProfileActor(pedWalk3, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk3, cyc3, 1.0);
      pedWalk3.place.setAttribute('transform', `translate(${p3x.toFixed(2)}, 656.00) scale(0.26)`);
      if (pedWalk3.floorShadow) {
        pedWalk3.floorShadow.setAttribute('cx', p3x.toFixed(2));
        pedWalk3.floorShadow.setAttribute('cy', '656.5');
      }

      // 4. Animate Properly Scaled Passing Night Car & Motorcycle in Open Road Corridors (100% clear of sidewalk feet!)
      const carX = 72 + pedDt * 48;
      nightCarG.setAttribute('transform', `translate(${carX.toFixed(1)}, 700) scale(1.12)`);
      const motoX = 1810 - pedDt * 54;
      nightMotoG.setAttribute('transform', `translate(${motoX.toFixed(1)}, 726) scale(1.14)`);

      // 5. "Sampai Jumpa!" Emerging from Behind Background Houses with Bottom Slide-Wipe Animation (11.38..12.34s, synced to VO @ 11.584s!)
      if (lt < 11.36) {
        byePill.setAttribute('opacity', '0');
      } else {
        const uRise = easeOutCubic(clamp01((lt - 11.38) / 0.96));
        const uWipe = easeOutCubic(clamp01((lt - 11.42) / 0.88));
        const curByeY = lerp(256, 126, uRise);
        const curByeOp = clamp01((lt - 11.38) / 0.16);
        byePill.setAttribute('opacity', curByeOp.toFixed(3));
        byePill.setAttribute('transform', `translate(960, ${curByeY.toFixed(2)})`);
        if (byeWipeRectEl) {
          const wipeH = lerp(0, 102, uWipe);
          const wipeY = 48 - wipeH;
          byeWipeRectEl.setAttribute('y', wipeY.toFixed(2));
          byeWipeRectEl.setAttribute('height', wipeH.toFixed(2));
        }
        byeTextInnerG.setAttribute('transform', `translate(0, ${((1 - uWipe) * 36).toFixed(2)})`);
      }

      // 6. Foreground Waving NusaNet Team Walking Slowly Along Promenade While Waving Hands (9.80..16.73s!)
      const uStroll = clamp01((lt - 9.85) / 6.85);
      const strollDx = lerp(-32, 34, uStroll);
      const strollDy = lerp(-6, 8, uStroll);
      const strollScDelta = lerp(-0.012, 0.016, uStroll);

      const t12x = 605 + strollDx;
      const t12y = 884 + strollDy;
      const t12sc = 0.56 + strollScDelta;
      tech12b.place.setAttribute('transform', `translate(${t12x.toFixed(2)}, ${t12y.toFixed(2)}) scale(${t12sc.toFixed(4)})`);
      if (tech12b.floorShadow) {
        tech12b.floorShadow.setAttribute('cx', t12x.toFixed(2));
        tech12b.floorShadow.setAttribute('cy', t12y.toFixed(2));
      }

      const r12x = 830 + strollDx;
      const r12y = 884 + strollDy;
      const r12sc = 0.58 + strollScDelta;
      raka12b.place.setAttribute('transform', `translate(${r12x.toFixed(2)}, ${r12y.toFixed(2)}) scale(${r12sc.toFixed(4)})`);
      if (raka12b.floorShadow) {
        raka12b.floorShadow.setAttribute('cx', r12x.toFixed(2));
        raka12b.floorShadow.setAttribute('cy', r12y.toFixed(2));
      }

      const n12x = 1055 + strollDx;
      const n12y = 884 + strollDy;
      const n12sc = 0.56 + strollScDelta;
      nadia12b.place.setAttribute('transform', `translate(${n12x.toFixed(2)}, ${n12y.toFixed(2)}) scale(${n12sc.toFixed(4)})`);
      if (nadia12b.floorShadow) {
        nadia12b.floorShadow.setAttribute('cx', n12x.toFixed(2));
        nadia12b.floorShadow.setAttribute('cy', n12y.toFixed(2));
      }

      const b12x = 1280 + strollDx;
      const b12y = 884 + strollDy;
      const b12sc = 0.56 + strollScDelta;
      boss12b.place.setAttribute('transform', `translate(${b12x.toFixed(2)}, ${b12y.toFixed(2)}) scale(${b12sc.toFixed(4)})`);
      if (boss12b.floorShadow) {
        boss12b.floorShadow.setAttribute('cx', b12x.toFixed(2));
        boss12b.floorShadow.setAttribute('cy', b12y.toFixed(2));
      }

      const spkFarewell = lt >= 11.55 && lt <= 12.98;
      const slowWalkOpts = {
        walkEnv: 0.86,
        walkFreq: 3.55,
        strideDeg: 21,
        walkCounterArmL: true
      };

      actDirChar(tech12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.0, dur: 1.00, pose: 'wave' }
      ], 'relieved', {
        ...slowWalkOpts,
        waveBaseArm: -90,
        waveBaseFore: -44,
        waveFreq: 3.50,
        counterArmBase: 16.0,
        counterForeBase: -18.0
      });

      actDirChar(raka12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentBoth' },
        { t: S + 9.95, dur: 1.00, pose: 'wave' }
      ], 'proud', {
        ...slowWalkOpts,
        isSpeaking: spkFarewell,
        posture: 'nod',
        waveBaseArm: -78,
        waveBaseFore: -56,
        waveFreq: 3.35,
        counterArmBase: 19.0,
        counterForeBase: -22.0
      });

      actDirChar(nadia12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.05, dur: 1.00, pose: 'wave' }
      ], 'warmSmile', {
        ...slowWalkOpts,
        waveBaseArm: -70,
        waveBaseFore: -66,
        waveFreq: 3.60,
        counterArmBase: 15.0,
        counterForeBase: -24.0
      });

      actDirChar(boss12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.15, dur: 1.00, pose: 'wave' }
      ], 'proud', {
        ...slowWalkOpts,
        posture: 'nod',
        waveBaseArm: -84,
        waveBaseFore: -50,
        waveFreq: 3.25,
        counterArmBase: 18.0,
        counterForeBase: -16.0
      });
    }
  });
})();

/* ============================================================================
   100%-OPAQUE <clipPath> PARTITION WIPE TRANSITIONS & SMOOTH 2-KEYFRAME STAGE CAMERAS
   - Matches KB 3 · LU 2 Golden Standard: ZERO mid-scene camera resets in KEYS!
============================================================================ */
const CUSTOM_TRANS_MODES = {
  1:  'cameraCraneUpAtrium',
  2:  'cameraTiltDownDesk',
  3:  'diagonalGlassSashWipe',
  4:  'cameraCraneUpAtrium',
  5:  'signalConduitWipeRight',
  6:  'compassIrisExpand',
  7:  'harborLockGateWipeLeft',
  8:  'authorityGoldSplit',
  9:  'cameraWhipTrackRight',
  10: 'cameraCraneDownCommand',
  11: 'parchmentChartDive'
};

const KEYS = {
  b01_arsitek_denah_enam_langkah: [
    [0.0,  960, 540, 1.00],
    [17.2, 960, 540, 1.00]
  ],
  b02_nusanet_penyelarasan_fungsi: [
    [0.0,  960, 520, 1.00],
    [16.4, 960, 518, 1.02]
  ],
  b03_langkah1_pernyataan_lima_unsur: [
    [0.0,  960, 540, 1.00],
    [21.8, 960, 540, 1.00]
  ],
  b04_langkah2_target_bersama: [
    [0.0,  960, 520, 1.00],
    [15.4, 960, 518, 1.02]
  ],
  b05_langkah3_timbang_lima_hal: [
    [0.0,  960, 520, 1.00],
    [27.9, 960, 518, 1.02]
  ],
  b06_langkah4_ujicoba_pemangku: [
    [0.0,  960, 520, 1.00],
    [34.5, 960, 518, 1.02]
  ],
  b07_langkah5_satu_halaman_delapan: [
    [0.0,  960, 540, 1.00],
    [16.7, 960, 540, 1.00]
  ],
  b08_keputusan_dan_kalimat_pembuka: [
    [0.0,  960, 520, 1.00],
    [14.8, 960, 518, 1.02]
  ],
  b09_langkah6_tinjau_berkala_pemicu: [
    [0.0,  960, 520, 1.00],
    [21.6, 960, 518, 1.02]
  ],
  b10_disiplin_lakukan_hindari: [
    [0.0,  960, 520, 1.00],
    [22.8, 960, 518, 1.02]
  ],
  b11_enam_kendala_solusi: [
    [0.0,  960, 515, 1.00],
    [23.9, 960, 515, 1.01]
  ],
  b12_kota_cahaya_dan_penutup: [
    [0.0,  960, 520, 1.00],
    [16.8, 960, 518, 1.02]
  ]
};
