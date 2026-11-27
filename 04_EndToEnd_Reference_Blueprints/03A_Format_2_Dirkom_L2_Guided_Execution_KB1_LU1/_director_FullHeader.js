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


function drawFourSteppingStones(uiParent, activeStep = 0, doneThrough = 0, labelTxt = "", stageB = null, tInLocal = 0.75, tOutLocal = 4.10) {
  const wrap = G({
    transform: "translate(58, 46)",
    opacity: stageB !== null ? "0" : "1",
    "data-self-tf": "1",
    "data-is-char": "1"
  }, uiParent);
  R(-22, -22, 198, 44, "rgba(10, 20, 46, 0.78)", 22, wrap);
  for (let i = 1; i <= 4; i++) {
    const cx = (i - 1) * 44 + 10;
    const isAct = i === activeStep;
    const isDone = i <= doneThrough && !isAct;
    const col = isAct ? KK.GOLD_WARM : (isDone ? KK.MINT_VIVID : "rgba(255,255,255,0.20)");
    if (i < 4) {
      R(cx + 12, -2, 20, 4, i <= doneThrough ? KK.MINT_VIVID : "rgba(255,255,255,0.14)", 2, wrap);
    }
    R(cx - 13, -12, 26, 24, col, 9, wrap);
    TX(cx, 6, String(i), 13.5, isAct || isDone ? "#0D1B3E" : "#DCE8F8", wrap, { weight: 700 });
  }
  if (labelTxt) {
    TX(-10, 38, labelTxt, 13.5, KK.GOLD_WARM, wrap, { weight: 600, anchor: "start" });
  }
  if (stageB !== null) {
    ANIM((t) => {
      const lt = t - stageB;
      if (lt < tInLocal - 0.05 || lt > tOutLocal + 0.45) {
        wrap.setAttribute("opacity", "0");
        return;
      }
      const uIn = appleSCurve((lt - tInLocal) / 0.42);
      const uOut = lt > tOutLocal ? easeInOutCubic(clamp01((lt - tOutLocal) / 0.38)) : 0;
      const op = clamp01(uIn * (1 - uOut));
      const dy = (1 - uIn) * -16 - uOut * 14;
      const sc = (0.94 + 0.06 * uIn) * (1 - 0.04 * uOut);
      wrap.setAttribute("opacity", op.toFixed(4));
      wrap.setAttribute("transform", "translate(58," + (46 + dy).toFixed(3) + ") scale(" + sc.toFixed(4) + ")");
    });
  }
  return wrap;
}
