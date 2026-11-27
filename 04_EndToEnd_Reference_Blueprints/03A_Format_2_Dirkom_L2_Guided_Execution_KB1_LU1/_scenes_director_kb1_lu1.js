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


/* ============================================================================
   TC-002 LEVEL 2 · KB 1 · LU 1 — MERUMUSKAN KEBUTUHAN SPESIFIK SUATU FUNGSI
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (TC-002 LEVEL 3 GOLDEN STANDARD)
   PART 2: BLOCKS B06 .. B10 + CUSTOM_TRANS_MODES + SMOOTH 2-KEYFRAME STAGE KEYS
============================================================================ */

/* ============================================================================
   SLOT 5 · B06 (13.733s) — TEMUAN LAPANGAN: PETUGAS MENYALIN DATA MANUAL DI ANTARA 2 SISTEM (6a)
   vs MENAMBAH PETUGAS HANYA SEMENTARA • LIBATKAN TEKNOLOGI INFORMASI (6b)!
============================================================================ */
(function buildB06() {
  const S = 5 * SLOT_STRIDE;
  const st = createStage('b06_salin_manual_dua_sistem_ti', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 2, 1, 'Langkah 2 • Temuan Akar Masalah & Fungsi Terkait', S, 0.55, 4.00);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 6A (0.00..7.43s): PETUGAS MENYALIN DATA MANUAL DI ANTARA DUA SISTEM BELUM TERHUBUNG
  // =========================================================================
  const act6a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 102, {
    align: 'center', variant: 'riseBlur',
    title: 'Akar Isu: Petugas Menyalin Manual di Antara Dua Sistem',
    titleSize: 27, highlights: ['Akar', 'Isu:', 'Menyalin', 'Manual', 'Dua', 'Sistem'],
    tIn: 1.45, tOut: 6.45
  }, S);

  const dualDeskStage = G({ transform: 'translate(960, 514)', opacity: '0', 'data-self-tf': '1' }, act6a);
  R(-510, -242, 1020, 488, '#0D2044', 26, dualDeskStage, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-470, -218, 940, 46, '#15254E', 14, dualDeskStage);
  TX(0, -189, 'OBSERVASI MEJA PETUGAS • DUA SISTEM BELUM TERHUBUNG', 15.5, '#FFD166', dualDeskStage, { weight: 700 });

  // Left Monitor A: Sistem Tiket Keluhan (x = -295, y = -36) — 100% clear of seated officer head at x = 0!
  const monAG = G({ transform: 'translate(-295, -36)' }, dualDeskStage);
  R(-172, -108, 344, 186, '#102952', 16, monAG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  R(-156, -92, 312, 32, '#091834', 8, monAG);
  TX(0, -71, 'SISTEM A • TIKET KELUHAN', 13.5, '#5CE1E6', monAG, { weight: 700 });
  R(-152, -46, 304, 24, '#163868', 6, monAG);
  TX(-14, -29, 'ID Pelanggan: PLG-88412', 12.5, '#FFFFFF', monAG, { weight: 600 });
  R(-152, -12, 304, 24, '#163868', 6, monAG);
  TX(-18, 5, 'Status: Salin Data (Ctrl+C)', 12.5, '#FFD166', monAG, { weight: 700 });
  R(-36, 78, 72, 22, '#6E87A2', 4, monAG);

  // Right Monitor B: Sistem Data Pelanggan (x = +295, y = -36) — 100% clear of seated officer head at x = 0!
  const monBG = G({ transform: 'translate(295, -36)' }, dualDeskStage);
  R(-172, -108, 344, 186, '#261332', 16, monBG, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.5' });
  R(-156, -92, 312, 32, '#14091E', 8, monBG);
  TX(0, -71, 'SISTEM B • DATA JARINGAN', 13.5, '#FF9EBB', monBG, { weight: 700 });
  R(-152, -46, 304, 24, '#3B1836', 6, monBG);
  TX(-14, -29, 'Tempel Manual: PLG-88412', 12.5, '#FFFFFF', monBG, { weight: 600 });
  R(-152, -12, 304, 24, '#3B1836', 6, monBG);
  TX(-18, 5, 'Input Ulang (Ctrl+V) !', 12.5, '#FFD166', monBG, { weight: 700 });
  R(-36, 78, 72, 22, '#6E87A2', 4, monBG);

  // Top Disconnected Cable Badge Between Monitor A & Monitor B (y = -132, well above officer head!)
  const gapBadge6a = G({ transform: 'translate(0, -132)', opacity: '0', 'data-self-tf': '1' }, dualDeskStage);
  LN('M -122 0 L -74 0 M 74 0 L 122 0', '#FF4D6D', 4, gapBadge6a, { 'stroke-dasharray': '8 6' });
  R(-78, -18, 156, 36, '#6E1433', 18, gapBadge6a, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2' });
  TX(0, 5, 'BELUM TERHUBUNG ✕', 11.5, '#FFD166', gapBadge6a, { weight: 700 });

  // Seated Frontline Officer in the Center Turning Left <-> Right Between Monitor A & Monitor B
  const underOfficerDesk6a = G({}, dualDeskStage);
  const officer6a = mkDirActor(underOfficerDesk6a, 0, 206, 0.64, 'teknisi', 1, {
    seated: true,
    noHelmet: true,
    officeLanyard: true
  });
  drawFullFrontDesk(dualDeskStage, 0, 244, 920, 110, KK.WOOD_WARM, '#0A1733');

  // Bottom Status Pill on the Desk Front
  const manualBanner6a = G({ transform: 'translate(0, 188)', opacity: '0', 'data-self-tf': '1' }, dualDeskStage);
  R(-295, -24, 590, 48, '#6E1433', 24, manualBanner6a);
  TX(0, 6, 'PETUGAS MENYALIN DATA MANUAL ANTAR-SISTEM (CTRL+C ⇄ CTRL+V) !', 14.5, '#FFD166', manualBanner6a, { weight: 700 });

  const bgRaka6aG = G({ filter: 'url(#lu1BgCharDof18)' }, act6a);
  const raka6a  = mkDirActor(bgRaka6aG, 1765, 788, 0.72, 'raka',  -1, { architect: true });
  // 2.5D Foreground Protagonist: Nadia in Foreground Left (y = 862, sc = 0.86, 100% sharp)
  const nadia6a = mkDirActor(act6a, 152,  862, 0.86, 'nadia', 1,  { architect: true });

  // =========================================================================
  // ACT 6B (7.43..13.733s): CENTER PROTAGONIST ANCHOR STAGE (Nadia at x = 960!) —
  // TAMBAH PETUGAS (LEFT cx = 415) vs LIBATKAN TI (RIGHT cx = 1505) FLANKING NADIA IN THE CENTER!
  // =========================================================================
  const act6b = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 100, {
    align: 'center', variant: 'riseBlur',
    title: 'Solusi Akar Masalah: Libatkan Fungsi Teknologi Informasi',
    titleSize: 27, highlights: ['Solusi', 'Akar', 'Masalah:', 'Teknologi', 'Informasi'],
    tIn: 7.95, tOut: 12.60
  }, S);

  // Left Workstation Card: Menambah Jumlah Petugas (Meredakan Gejala Sementara, cx = 415)
  const cardTemp6b = G({ transform: 'translate(415, 504)', opacity: '0', 'data-self-tf': '1' }, act6b);
  R(-255, -216, 510, 424, '#241230', 24, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2.5' });
  R(-255, -216, 510, 12, '#FF4D6D', 6, cardTemp6b);
  TX(0, -168, '✗ MENAMBAH PETUGAS • HANYA SEMENTARA', 15, '#FF9EBB', cardTemp6b, { weight: 700 });
  // Mini Dual-Screen Unlinked Desk Diagram inside Left Card
  R(-215, -134, 430, 118, '#14091E', 14, cardTemp6b);
  R(-188, -112, 134, 68, '#163868', 8, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(-121, -82, 'SISTEM A', 12, '#5CE1E6', cardTemp6b, { weight: 700 });
  TX(-121, -60, 'Salin Manual', 11, '#FFFFFF', cardTemp6b, { weight: 500 });
  CI(0, -78, 22, '#6E1433', cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2' });
  TX(0, -72, '✕', 16, '#FFD166', cardTemp6b, { weight: 700 });
  R(54, -112, 134, 68, '#3B1836', 8, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '1.8' });
  TX(121, -82, 'SISTEM B', 12, '#FF9EBB', cardTemp6b, { weight: 700 });
  TX(121, -60, 'Input Ulang !', 11, '#FFD166', cardTemp6b, { weight: 600 });
  TX(0, 22, 'Menambah Jumlah Petugas Baru', 19, '#FFFFFF', cardTemp6b, { weight: 700 });
  TX(0, 54, 'Petugas baru tetap terjebak salin manual 2 sistem', 14, '#FFD6E0', cardTemp6b, { weight: 500 });
  R(-212, 118, 424, 50, '#6E1433', 25, cardTemp6b);
  TX(0, 149, 'HANYA MEREDAKAN GEJALA SEMENTARA ✕', 14.5, '#FFD166', cardTemp6b, { weight: 700 });

  // Right Workstation Card: Hubungkan Kedua Sistem -> Libatkan Fungsi TI (cx = 1505)
  const cardTi6b = G({ transform: 'translate(1505, 504)', opacity: '0', 'data-self-tf': '1' }, act6b);
  R(-255, -216, 510, 424, '#0E3339', 24, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.5' });
  R(-255, -216, 510, 12, '#2ED598', 6, cardTi6b);
  TX(0, -168, '✓ HUBUNGKAN 2 SISTEM • SOLUSI AKAR ISU', 15, '#2ED598', cardTi6b, { weight: 700 });
  // Mini Dual-Screen Connected Automated Bridge Diagram inside Right Card
  R(-215, -134, 430, 118, '#081D24', 14, cardTi6b);
  R(-192, -112, 126, 68, '#103642', 8, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(-129, -82, 'SISTEM A', 12, '#5CE1E6', cardTi6b, { weight: 700 });
  TX(-129, -60, 'Tiket Masuk', 11, '#FFFFFF', cardTi6b, { weight: 500 });
  R(-54, -96, 108, 36, '#178F68', 18, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -73, '⇄ OTOMATIS ✓', 11.5, '#FFD166', cardTi6b, { weight: 700 });
  R(66, -112, 126, 68, '#103642', 8, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.8' });
  TX(129, -82, 'SISTEM B', 12, '#2ED598', cardTi6b, { weight: 700 });
  TX(129, -60, 'Sinkron Langsung', 11, '#BCEEFF', cardTi6b, { weight: 600 });
  TX(0, 22, 'Hubungkan Kedua Sistem Layanan', 19, '#FFFFFF', cardTi6b, { weight: 700 });
  TX(0, 54, 'Hapus beban salin manual di meja pusat bantuan', 14, '#BCEEFF', cardTi6b, { weight: 500 });
  R(-212, 118, 424, 50, '#178F68', 25, cardTi6b);
  TX(0, 149, 'LIBATKAN FUNGSI TEKNOLOGI INFORMASI (TI) ✓', 14.5, '#FFD166', cardTi6b, { weight: 700 });

  // Center Protagonist Anchor: Nadia stands in the CENTER of the frame (x = 960) between the two contrasting options!
  const nadia6b = mkDirActor(act6b, 960, 808, 0.82, 'nadia', 1, { architect: true });
  addCalmThreeLayerDepth(act6b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo6b = easeInOutCubic(clamp01((lt - 7.30) / 0.52));
    const opA = smoothUnderOp(uTo6b);
    const opB = uTo6b;
    showAct(act6a, opA);
    showAct(act6b, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Zoom / Track-In to Center Workstation (Gambar 5 Request: zoom in to center as VO explains manual copy-paste!)
      const camKfs6a = [
        [0.0,  960, 524, 1.00],
        [2.4,  960, 518, 1.02],
        [4.2,  960, 510, 1.32],
        [7.25, 960, 510, 1.34]
      ];
      applyActCam(act6a, camKfs6a, lt);
      const curCam6a = evalActCam(camKfs6a, lt);
      const zoomOutShift6a = clamp01((curCam6a.z - 1.04) / 0.24) * 260;
      const charEdgeOp6a = clamp01(1.0 - (curCam6a.z - 1.06) / 0.16);

      popCardUniform(dualDeskStage, 960, 514, lt, 0.45, 0.44, 0.0);
      // Exact VO Order: "menyalin@3.63 data secara manual di antara dua sistem yang belum@6.07 terhubung"
      popCardUniform(manualBanner6a, 0, 188, lt, 3.63, 0.40, 0.0);
      popCardUniform(gapBadge6a, 0, -132, lt, 5.84, 0.38, 0.0);

      // Seated officer turns head & torso left <-> right between Monitor A and Monitor B while typing manually
      const sw6a = clamp01((lt - 1.5) / 0.5) * 0.76;
      actDirChar(officer6a, t, S, 'typingSeated', 'stressed', { sweat: sw6a });
      if (officer6a.head && officer6a.torso) {
        const turnOsc = Math.sin(lt * 3.2);
        officer6a.head.r = turnOsc * 11.0;
        officer6a.head.tx = turnOsc * 8.5;
        officer6a.torso.r = turnOsc * 4.5;
        officer6a.head.apply();
        officer6a.torso.apply();
      }

      nadia6a.place.setAttribute('transform', `translate(${(152 - zoomOutShift6a).toFixed(2)}, 862) scale(0.86)`);
      nadia6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      nadia6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (nadia6a.floorShadow) {
        nadia6a.floorShadow.setAttribute('cx', (152 - zoomOutShift6a).toFixed(2));
        nadia6a.floorShadow.setAttribute('cy', '863');
        nadia6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));
      }

      raka6a.place.setAttribute('transform', `translate(${(1765 + zoomOutShift6a).toFixed(2)}, 788) scale(-0.72, 0.72)`);
      raka6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      raka6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (raka6a.floorShadow) {
        raka6a.floorShadow.setAttribute('cx', (1765 + zoomOutShift6a).toFixed(2));
        raka6a.floorShadow.setAttribute('cy', '789');
        raka6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));
      }

      if (charEdgeOp6a > 0.01) {
        actDirChar(nadia6a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'presentRight' },
          { t: S + 2.8, dur: 0.95, pose: 'pointR' }
        ], [
          { t: S + 0.4, expr: 'focused' },
          { t: S + 2.8, dur: 0.70, expr: 'serious' }
        ], { isSpeaking: lt >= 1.40 && lt <= 7.05, posture: 'leanIn' });

        actDirChar(raka6a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
          { t: S + 3.0, dur: 0.95, pose: 'pointL' }
        ], 'worried', { posture: 'nod' });
      }
    }

    if (opB > 0.004) {
      // Subject-Led Camera: starts framed closer on Nadia in the Center (z=1.10), then pulls back to reveal both cards
      applyActCam(act6b, [
        [7.30,  960, 548, 1.10],
        [8.20,  960, 516, 1.00],
        [13.73, 960, 512, 1.02]
      ], lt);

      popCardUniform(cardTemp6b, 415, 504, lt, 8.00, 0.42, 0.0);
      popCardUniform(cardTi6b, 1505, 504, lt, 10.54, 0.44, 0.0);

      actDirChar(nadia6b, t, S, [
        { t: S + 7.5,  dur: 0,    pose: 'pointL' },
        { t: S + 8.8,  dur: 0.95, pose: 'shrugQuestion' },
        { t: S + 10.5, dur: 0.95, pose: 'pointR' },
        { t: S + 11.8, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 7.5,  expr: 'skeptical' },
        { t: S + 10.5, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 7.85 && lt <= 13.05, posture: 'leanIn' });
    }
  });
})();

/* ============================================================================
   SLOT 6 · B07 (25.867s) — LANGKAH 3: MEJA ARSITEK TOP-DOWN KERANGKA BAKU & TARGET ≥ 80% (7a)
   + LUP KATA NETRAL TANPA MENYALAHKAN & UJI KEJELASAN FUNGSI LAIN (7b)!
============================================================================ */
(function buildB07() {
  const S = 6 * SLOT_STRIDE;
  const st = createStage('b07_langkah3_kerangka_baku_80persen', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 3, 2, 'Langkah 3 • Tulis Kerangka Baku & Ukuran 80%', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 7A (0.00..16.34s): 90° TOP-DOWN ARCHITECT DESK — KERANGKA BAKU & TARGET ≥ 80%
  // =========================================================================
  const actDesk7a = G({}, st.hero);
  R(-320, -220, 2560, 1520, '#6B4224', 0, actDesk7a);
  for (let i = 0; i < 10; i++) R(-320, i * 132, 2560, 4, 'rgba(35, 18, 6, 0.24)', 0, actDesk7a);
  PA('M 220 -120 L 1540 -120 L 1900 1140 L 580 1140 Z', 'rgba(255, 232, 175, 0.16)', actDesk7a);
  PA('M -80 -120 L 110 -120 L 420 1140 L 230 1140 Z', 'rgba(255, 232, 175, 0.08)', actDesk7a);

  const tSquare = G({ transform: 'translate(148, 455)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  R(-22, -225, 44, 450, '#C98A55', 10, tSquare);
  R(22, -16, 108, 32, '#FFD166', 6, tSquare);

  const mug7 = G({ transform: 'translate(1735, 335)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  CI(8, 12, 56, 'rgba(20, 10, 4, 0.30)', mug7);
  CI(0, 0, 52, '#FAF5EC', mug7);
  CI(0, 0, 34, '#B86824', mug7);
  fxSteamWisps(mug7, 0, -10, S + 0.5, S + 16.2, 'rgba(255,250,235,0.72)', 0.68);

  const masterPage = G({ transform: 'translate(960, 446)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  R(-546, -306, 1092, 612, 'rgba(15, 25, 48, 0.32)', 26, masterPage);
  R(-538, -314, 1076, 608, 'url(#lu3VellumGlow)', 24, masterPage);

  const pageHeader = G({ opacity: '0' }, masterPage);
  R(-510, -288, 1020, 52, '#122248', 14, pageHeader);
  CI(-474, -262, 9, '#FFD166', pageHeader);
  CI(-448, -262, 9, '#2ED598', pageHeader);
  TX(16, -255, 'LANGKAH 3 • PERNYATAAN KEBUTUHAN DENGAN KERANGKA BAKU & UKURAN 80%', 17, '#FFFFFF', pageHeader, { weight: 700 });

  const tileSpecs7a = [
    { colIdx: 0, rowIdx: 0, n: '01', t0: 4.81,  col: '#22A6B3', ic: 'workflow_3step', lbl: 'Membutuhkan Apa',   sub: 'Penghubung otomatis 2 sistem' },
    { colIdx: 1, rowIdx: 0, n: '02', t0: 6.39,  col: '#178F68', ic: 'target_flag',    lbl: 'Agar Tujuan Apa',   sub: 'Penyelesaian tiket 3H → 1H' },
    { colIdx: 2, rowIdx: 0, n: '03', t0: 7.32,  col: '#1B6CA8', ic: 'stopwatch',      lbl: 'Paling Lambat Kapan', sub: 'Target akhir Kuartal 2 (Q2)' },
    { colIdx: 0, rowIdx: 1, n: '04', t0: 8.55,  col: '#D98A26', ic: 'split_docs',     lbl: 'Karena Isu Apa',    sub: 'Salin manual di 2 sistem' },
    { colIdx: 1, rowIdx: 1, n: '05', t0: 10.67, col: '#22A6B3', ic: 'doc_evidence',   lbl: 'Ukuran Berhasil',   sub: 'Indikator objektif & terukur' },
    { colIdx: 2, rowIdx: 1, n: '06', t0: 13.26, col: '#178F68', ic: 'scope_shield',   lbl: 'Target ≥ 80% Tiket', sub: 'Tercatat tanpa salin manual ✓' }
  ].map((ts) => {
    const tx = -336 + ts.colIdx * 336;
    const ty = -104 + ts.rowIdx * 228;
    const startX = tx + (ts.colIdx < 1 ? -65 : 65);
    const startY = ty + (ts.rowIdx === 0 ? -44 : 44);
    const tg = G({ transform: `translate(${startX},${startY})`, opacity: '0' }, masterPage);
    R(-152, -94, 304, 188, '#EEF4FA', 16, tg, { 'data-bg-fixed': '1' });

    const innerSeq = G({}, tg);
    const badgeG = G({ opacity: '0' }, innerSeq);
    R(-134, -74, 42, 25, ts.col, 8, badgeG);
    TX(-113, -56, ts.n, 13.5, '#FFFFFF', badgeG, { weight: 700 });
    const iconG = G({ opacity: '0' }, innerSeq);
    CI(0, -22, 32, '#122248', iconG);
    drawClearIcon(iconG, ts.ic, 0, -22, 0.86, '#FFD166');
    const titleG = G({ opacity: '0' }, innerSeq);
    TX(0, 40, ts.lbl, 17.5, '#122248', titleG, { weight: 700 });
    const subG = G({ opacity: '0' }, innerSeq);
    TX(0, 68, ts.sub, 13.5, '#4A6285', subG, { weight: 600 });

    return { ts, tg, innerSeq, tx, ty, startX, startY };
  });

  const tdNadia7 = drawTopDownActor(actDesk7a, 960, 856, 0.96, 'nadia', 0);
  const tdRaka7  = drawTopDownActor(actDesk7a, 1735, 625, 0.86, 'raka', -90);

  // =========================================================================
  // ACT 7B (16.34..25.867s): KALIMAT NETRAL TANPA MENYALAHKAN + LUP UJI KEJELASAN FUNGSI LAIN
  // =========================================================================
  const actLoupe7b = G({ opacity: '0' }, st.hero);

  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Gunakan Kata Netral & Uji Kejelasan dengan Fungsi Lain',
    titleSize: 27, highlights: ['Kata', 'Netral', 'Uji', 'Kejelasan', 'Spesifik'],
    tIn: 16.85, tOut: 24.40
  }, S);

  const doc7b = G({ transform: 'translate(960, 468)', opacity: '0', 'data-self-tf': '1' }, actLoupe7b);
  R(-510, -246, 1020, 492, 'url(#lu3VellumGlow)', 26, doc7b);

  const loupeFocus = G({ transform: 'translate(0, -60)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  R(-476, -142, 952, 224, '#0E3D3E', 22, loupeFocus);

  const lineHdr7b = G({ opacity: '0' }, loupeFocus);
  TX(-65, -96, 'RUMUSAN NETRAL & SPESIFIK • KERANGKA BAKU + TARGET 80% ✓', 14.5, '#FFD166', lineHdr7b, { weight: 700 });

  const str7bLine1Full = '"Pusat Bantuan membutuhkan integrasi otomatis 2 sistem layanan';
  const str7bLine2Full = 'pada Q2 agar ≥ 80% tiket tercatat tanpa salinan manual."';
  const line1_7b = G({ opacity: '0' }, loupeFocus);
  const tx1_7b = TX(-65, -44, str7bLine1Full, 17.2, '#FFFFFF', line1_7b, { weight: 700 });
  const line2_7b = G({ opacity: '0' }, loupeFocus);
  const tx2_7b = TX(-65, -10, str7bLine2Full, 17.2, '#5CE1E6', line2_7b, { weight: 700 });

  const okPill7b = G({ transform: 'translate(-65, 42)', opacity: '0', 'data-self-tf': '1' }, loupeFocus);
  R(-235, -20, 470, 40, '#178F68', 20, okPill7b);
  TX(0, 6, 'Lolos Uji: Fungsi Lain Langsung Paham ✓', 14.5, '#FFFFFF', okPill7b, { weight: 700 });

  const seal7b = G({ opacity: '0' }, loupeFocus);
  CI(364, -28, 56, '#178F68', seal7b);
  drawClearIcon(seal7b, 'scope_shield', 364, -40, 0.92, '#FFD166');
  TX(364, 16, '80% TERUKUR', 11.5, '#FFD166', seal7b, { weight: 700 });

  const badNote7b = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  R(-465, -42, 930, 84, '#EAE2D3', 14, badNote7b);
  TX(0, -9, '✗ Hindari kalimat menyalahkan / kabur: "Sistem TI lambat membuat tim kami kewalahan!"', 14.5, '#8C4A5B', badNote7b, { weight: 600 });
  TX(0, 19, 'Bila fungsi lain masih perlu bertanya "Maksudnya apa?", rumusan belum cukup spesifik', 13, '#7A6F64', badNote7b, { weight: 500 });

  const brassLoupe = G({ transform: 'translate(180, -45)', opacity: '0' }, doc7b);
  R(64, 60, 114, 18, '#8A5630', 9, brassLoupe, { transform: 'rotate(34 64 60)' });
  CI(0, 0, 88, 'url(#lu3LoupeLens)', brassLoupe);
  CI(0, 0, 88, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '8.5' });
  CI(0, 0, 80, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#122248', 'stroke-width': '3' });

  const nadia7b = mkDirActor(actLoupe7b, 185,  808, 0.80, 'nadia', 1,  { architect: true });
  const raka7b  = mkDirActor(actLoupe7b, 1735, 808, 0.80, 'raka',  -1, { architect: true });
  addCalmThreeLayerDepth(actLoupe7b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo7b = easeInOutCubic(clamp01((lt - 16.15) / 0.52));
    const opA = smoothUnderOp(uTo7b);
    const opB = uTo7b;
    showAct(actDesk7a, opA);
    showAct(actLoupe7b, opB);

    if (opA > 0.004) {
      applyActCam(actDesk7a, [
        [0.0,  960, 495, 0.96],
        [1.1,  960, 468, 1.00],
        [16.2, 960, 468, 1.07]
      ], lt);

      popCardUniform(tSquare, 148, 455, lt, 0.25, 0.42, 0.0);
      popCardUniform(mug7, 1735, 335, lt, 0.35, 0.42, 0.0);
      popCardUniform(masterPage, 960, 446, lt, 0.38, 0.52, 0.0);
      pageHeader.setAttribute('opacity', easeOutCubic(clamp01((lt - 0.58) / 0.32)).toFixed(3));

      let activeCol = 1.0;
      tileSpecs7a.forEach(({ ts, tg, innerSeq, tx, ty, startX, startY }) => {
        if (lt >= ts.t0) activeCol = ts.colIdx;
        const u = easeInOutCubic(clamp01((lt - ts.t0) / 0.54));
        const baseOp = clamp01((lt - ts.t0) / 0.24);
        tg.setAttribute('opacity', baseOp.toFixed(3));
        tg.setAttribute('transform', `translate(${lerp(startX, tx, u).toFixed(2)},${lerp(startY, ty, u).toFixed(2)}) scale(${lerp(0.88, 1.0, u).toFixed(4)})`);
        revealSeqChildren(innerSeq, lt, ts.t0 + 0.08, 0.11, 0.28);
      });

      const aimDeg = (activeCol - 1.0) * 10.5;
      tdNadia7.setPose(960 + (activeCol - 1.0) * 42, 856, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.25);
      tdRaka7.setPose(1735, 625, -90 + Math.sin(lt * 1.9) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
    }

    if (opB > 0.004) {
      const camKfs7b = [
        [16.34, 960, 512, 1.00],
        [17.20, 960, 496, 1.04],
        [25.86, 960, 494, 1.05]
      ];
      applyActCam(actLoupe7b, camKfs7b, lt);

      nadia7b.place.setAttribute('transform', 'translate(165, 808) scale(0.80)');
      nadia7b.place.setAttribute('opacity', '1');
      nadia7b.place.style.display = 'block';
      if (nadia7b.floorShadow) nadia7b.floorShadow.setAttribute('opacity', '0.35');

      // Selective Contextual Diagonal Pop-In of Raka (Fungsi TI) at lt = 20.50s ("Ujinya@20.50 sederhana") for "Uji Cepat Fungsi Lain"!
      if (lt < 20.45) {
        raka7b.place.setAttribute('opacity', '0');
        raka7b.place.style.display = 'none';
        if (raka7b.floorShadow) raka7b.floorShadow.setAttribute('opacity', '0');
      } else {
        const uPopRaka7b = backOutC(clamp01((lt - 20.45) / 0.58), 1.18);
        const opRaka7b = clamp01((lt - 20.45) / 0.24);
        const rx7b = lerp(1930, 1755, uPopRaka7b);
        const ry7b = lerp(1095, 808, uPopRaka7b);
        raka7b.place.style.display = 'block';
        raka7b.place.setAttribute('opacity', opRaka7b.toFixed(3));
        raka7b.place.setAttribute('transform', `translate(${rx7b.toFixed(2)}, ${ry7b.toFixed(2)}) scale(-0.80, 0.80)`);
        if (raka7b.floorShadow) {
          raka7b.floorShadow.setAttribute('cx', rx7b.toFixed(2));
          raka7b.floorShadow.setAttribute('opacity', (0.35 * opRaka7b).toFixed(3));
        }
      }

      popCardUniform(doc7b, 960, 468, lt, 16.40, 0.48, 0.0);
      popCardUniform(loupeFocus, 0, -60, lt, 16.70, 0.42, 0.0);
      lineHdr7b.setAttribute('opacity', easeOutCubic(clamp01((lt - 16.85) / 0.28)).toFixed(3));

      const uTypeL1 = clamp01((lt - 16.91) / 0.90);
      const uTypeL2 = clamp01((lt - 17.85) / 0.85);
      line1_7b.setAttribute('opacity', lt >= 16.88 ? '1' : '0');
      line2_7b.setAttribute('opacity', lt >= 17.82 ? '1' : '0');

      const nChars1 = Math.max(1, Math.round(uTypeL1 * str7bLine1Full.length));
      tx1_7b.textContent = (uTypeL1 < 0.995)
        ? (str7bLine1Full.slice(0, nChars1) + ' |')
        : str7bLine1Full;

      if (lt >= 17.82) {
        const nChars2 = Math.max(1, Math.round(uTypeL2 * str7bLine2Full.length));
        tx2_7b.textContent = (uTypeL2 < 0.995)
          ? (str7bLine2Full.slice(0, nChars2) + ' |')
          : str7bLine2Full;
      } else {
        tx2_7b.textContent = '';
      }

      popCardUniform(badNote7b, 0, 146, lt, 17.68, 0.42, 0.0);
      popCardUniform(okPill7b, -65, 42, lt, 21.57, 0.38, 0.0);
      seal7b.setAttribute('opacity', easeOutCubic(clamp01((lt - 21.45) / 0.35)).toFixed(3));

      const lU = easeInOutCubic(clamp01((lt - 20.50) / 1.10));
      brassLoupe.setAttribute('opacity', clamp01((lt - 17.20) / 0.35).toFixed(3));
      brassLoupe.setAttribute('transform', `translate(${lerp(245, 364, lU).toFixed(2)},${lerp(-45, -86, lU).toFixed(2)})`);

      actDirChar(nadia7b, t, S, [
        { t: S + 16.4, dur: 0,    pose: 'presentRight' },
        { t: S + 20.4, dur: 1.00, pose: 'pointR' }
      ], 'proud', { isSpeaking: lt >= 16.85 && lt <= 25.05, posture: 'leanIn' });

      actDirChar(raka7b, t, S, [
        { t: S + 16.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 20.5, dur: 1.00, pose: 'presentLeft' }
      ], 'warmSmile', { posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 7 · B08 (17.233s) — LANGKAH 4: MEJA VERIFIKASI DOKUMEN & DAFTAR PERIKSA 4 BUTIR
   BERSAMA ATASAN SEBELUM DIBAWA KE FUNGSI LAIN!
============================================================================ */
(function buildB08() {
  const S = 7 * SLOT_STRIDE;
  const st = createStage('b08_langkah4_checklist_tinjauan', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 4, 3, 'Langkah 4 • Periksa Checklist & Tinjauan Atasan', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  const act8a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 4: Periksa dengan Checklist Sebelum ke Fungsi Lain',
    titleSize: 27, highlights: ['Langkah', '4:', 'Checklist', 'Sebelum', 'Fungsi', 'Lain'],
    tIn: 1.50, tOut: 6.50
  }, S);

  // Left-Center Physical Document Preview Easel (x = 505, y = 488)
  const docEasel8a = G({ transform: 'translate(505, 488)', opacity: '0', 'data-self-tf': '1' }, act8a);
  R(-205, -236, 410, 472, '#13264E', 22, docEasel8a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
  R(-185, -214, 370, 428, '#FAF3E3', 16, docEasel8a);
  R(-168, -196, 336, 38, '#15254E', 10, docEasel8a);
  TX(0, -171, 'DOKUMEN RUMUSAN KEBUTUHAN', 13, '#FFD166', docEasel8a, { weight: 700 });
  // 4 Document Clauses Highlighting in Sync with Checklist Items (Exact VO Word Lock: 7.95s, 9.94s, 12.51s, 13.73s)
  const docClauses8a = [
    { y: -116, t0: 7.95,  col: '#1B6CA8', lbl: '1. Pihak: Pusat Bantuan → Integrasi' },
    { y: -48,  t0: 9.94,  col: '#178F68', lbl: '2. Tujuan: 1 Hari • Tenggat: Akhir Q2' },
    { y: 20,   t0: 12.51, col: '#D98A26', lbl: '3. Akar Isu: Salin Manual 2 Sistem' },
    { y: 88,   t0: 13.73, col: '#178F68', lbl: '4. Fungsi Terkait: Teknologi Informasi' }
  ].map((dc) => {
    const dg = G({ transform: `translate(0, ${dc.y})` }, docEasel8a);
    R(-162, -24, 324, 48, '#E6EEF8', 10, dg, { 'data-keep-facial-detail': '1', stroke: dc.col, 'stroke-width': '1.8' });
    TX(0, 6, dc.lbl, 13, '#15254E', dg, { weight: 700 });
    return { dc, dg };
  });
  const docStamp8a = G({ transform: 'translate(0, 166)', opacity: '0', 'data-self-tf': '1' }, docEasel8a);
  R(-148, -20, 296, 40, '#178F68', 20, docStamp8a);
  TX(0, 6, 'TERVERIFIKASI LENGKAP ✓', 13, '#FFD166', docStamp8a, { weight: 700 });

  // Right-Center 4-Row Interactive Checklist Verification Console (x = 1175, y = 488)
  const checkBoard = G({ transform: 'translate(1175, 488)', opacity: '0', 'data-self-tf': '1' }, act8a);
  R(-395, -236, 790, 472, 'url(#lu3BacklitTable)', 24, checkBoard, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-365, -212, 730, 44, '#15254E', 14, checkBoard);
  TX(0, -184, 'DAFTAR PERIKSA (CHECKLIST) 4 BUTIR VERIFIKASI', 15.5, '#FFD166', checkBoard, { weight: 700 });

  const checkItems = [
    { x: -182, y: -74, t0: 7.95,  num: '01', col: '#5CE1E6', title: '1. Pihak & Kebutuhan Jelas ✓',    sub: 'Siapa yang butuh & dukungan spesifik' },
    { x:  182, y: -74, t0: 9.94,  num: '02', col: '#2ED598', title: '2. Tujuan & Waktu Masuk Akal ✓',  sub: 'Sasaran & tenggat realistis dicapai' },
    { x: -182, y:  58, t0: 12.51, num: '03', col: '#FFD166', title: '3. Berangkat dari Akar Isu ✓',    sub: 'Menjawab hambatan, bukan gejala' },
    { x:  182, y:  58, t0: 13.73, num: '04', col: '#2ED598', title: '4. Fungsi Terdampak Terdata ✓',   sub: 'Teknologi Informasi teridentifikasi' }
  ].map((ci) => {
    const cg = G({ transform: `translate(${ci.x}, ${ci.y})`, opacity: '0', 'data-self-tf': '1' }, checkBoard);
    R(-172, -52, 344, 104, '#0E244A', 16, cg, { 'data-keep-facial-detail': '1', stroke: ci.col, 'stroke-width': '2' });
    const chkBox = G({ transform: 'translate(-132, 0)' }, cg);
    R(-22, -22, 44, 44, '#178F68', 12, chkBox);
    PA('M -10 2 L -2 10 L 12 -8', 'none', chkBox, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    TX(22, -7, ci.title, 14.2, '#FFFFFF', cg, { weight: 700 });
    TX(22, 20, ci.sub, 11.8, '#BCEEFF', cg, { weight: 500 });
    return { ci, cg };
  });

  const readyBanner8a = G({ transform: 'translate(0, 174)', opacity: '0', 'data-self-tf': '1' }, checkBoard);
  R(-295, -23, 590, 46, '#178F68', 23, readyBanner8a);
  TX(0, 6, 'KEEMPAT BUTIR CHECKLIST TERPENUHI • SIAP DITINJAU ATASAN ✓', 14.2, '#FFD166', readyBanner8a, { weight: 700 });

  const nadia8a = mkDirActor(act8a, 158,  808, 0.80, 'nadia',  1,  { architect: true });
  const boss8a  = mkDirActor(act8a, 1755, 808, 0.80, 'boss_m', -1, { glasses: false });
  addCalmThreeLayerDepth(act8a, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    // Subject-Led Camera Follow -> Contextual Highlight Track-In toward Document Easel & 4-Point Checklist Board
    const camKfs8a = [
      [0.0,   835, 526, 1.07],
      [1.55,  960, 516, 1.00],
      [7.80,  960, 514, 1.01],
      [14.20, 955, 492, 1.12],
      [17.20, 955, 492, 1.12]
    ];
    applyActCam(act8a, camKfs8a, lt);
    const curCam8a = evalActCam(camKfs8a, lt);
    const zoomOutShift8a = clamp01((curCam8a.z - 1.02) / 0.12) * 110;

    popCardUniform(docEasel8a, 505, 488, lt, 1.57, 0.44, 0.0);
    popCardUniform(checkBoard, 1175, 488, lt, 2.54, 0.46, 0.0);
    if (lt >= 16.65) {
      const endFade8a = 1.0 - easeInOutCubic(clamp01((lt - 16.65) / 0.48));
      docEasel8a.setAttribute('opacity', endFade8a.toFixed(3));
      checkBoard.setAttribute('opacity', endFade8a.toFixed(3));
    }
    docClauses8a.forEach(({ dc, dg }) => {
      const activeOp = lt >= dc.t0 ? 1.0 : 0.38;
      dg.setAttribute('opacity', activeOp.toFixed(2));
    });
    checkItems.forEach(({ ci, cg }) => popCardUniform(cg, ci.x, ci.y, lt, ci.t0, 0.40, 0.0));
    popCardUniform(docStamp8a, 0, 166, lt, 14.56, 0.38, 0.0);
    popCardUniform(readyBanner8a, 0, 174, lt, 14.88, 0.42, 0.0);

    const step8a = easeInOutCubic(clamp01((lt - 0.10) / 1.15));
    nadia8a.baseX = lerp(335, 160, step8a) - zoomOutShift8a;
    nadia8a.place.setAttribute('transform', `translate(${nadia8a.baseX.toFixed(2)}, 808) scale(0.80)`);
    if (nadia8a.floorShadow) nadia8a.floorShadow.setAttribute('cx', nadia8a.baseX.toFixed(2));
    boss8a.baseX = lerp(1775, 1748, step8a) + zoomOutShift8a;
    boss8a.place.setAttribute('transform', `translate(${boss8a.baseX.toFixed(2)}, 808) scale(-0.80, 0.80)`);
    if (boss8a.floorShadow) boss8a.floorShadow.setAttribute('cx', boss8a.baseX.toFixed(2));

    actDirChar(nadia8a, t, S, [
      { t: S + 0.5,  dur: 0,    pose: 'presentRight' },
      { t: S + 6.8,  dur: 0.95, pose: 'pointR' },
      { t: S + 12.4, dur: 0.95, pose: 'pointR' },
      { t: S + 14.8, dur: 0.95, pose: 'presentBoth' }
    ], [
      { t: S + 0.5,  expr: 'focused' },
      { t: S + 14.8, dur: 0.70, expr: 'proud' }
    ], { isSpeaking: lt >= 1.50 && lt <= 16.30, walkEnv: Math.sin(step8a * Math.PI) * 0.5, posture: 'leanIn' });

    actDirChar(boss8a, t, S, [
      { t: S + 0.5,  dur: 0,    pose: 'ponderChin' },
      { t: S + 8.0,  dur: 0.95, pose: 'pointL' },
      { t: S + 14.8, dur: 0.95, pose: 'presentLeft' }
    ], [
      { t: S + 0.5,  expr: 'serious' },
      { t: S + 14.8, dur: 0.70, expr: 'proud' }
    ], { walkEnv: Math.sin(step8a * Math.PI) * 0.5, posture: 'nod' });
  });
})();

/* ============================================================================
   SLOT 8 · B09 (17.233s) — MEJA TINJAUAN ATASAN & KALENDER KONFIRMASI TI (9a)
   & KORIDOR 2 RUANG PEMBAGIAN PERAN LEVEL 2 vs ATASAN (9b)!
============================================================================ */
(function buildB09() {
  const S = 8 * SLOT_STRIDE;
  const st = createStage('b09_tinjauan_atasan_pembagian_peran', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 4, 3, 'Langkah 4 • Saran Atasan & Pembagian Peran', S, 0.45, 3.85);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 9A (0.00..9.99s): MEJA EKSEKUTIF ATASAN + KONFIRMASI KALENDER Q2 KE FUNGSI TI
  // =========================================================================
  const act9a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Saran Atasan: Konfirmasi Batas Waktu Lebih Dulu ke TI',
    titleSize: 27, highlights: ['Saran', 'Atasan:', 'Konfirmasi', 'Batas', 'Waktu', 'TI'],
    tIn: 1.15, tOut: 8.65
  }, S);

  // 2.5D Background Layer: Seated Supervisor (`boss_m` at x = 395, y = 746, sc = 0.58) & TI Representative (`raka` at x = 1765, y = 786, sc = 0.70) with soft optical DoF 1.85px!
  const bgChars9aG = G({ filter: 'url(#lu1BgCharDof18)' }, act9a);
  const underExecDesk9a = G({}, bgChars9aG);
  const boss9a = mkDirActor(underExecDesk9a, 395, 746, 0.58, 'boss_m', 1, { seated: true, glasses: false });
  drawFullFrontDesk(bgChars9aG, 402, 778, 206, 94, KK.WOOD_WARM, '#162A54');
  const tiRep9a = mkDirActor(bgChars9aG, 1765, 786, 0.70, 'raka', -1, { architect: true });

  // Center-Right Cross-Functional Schedule & Capacity Console (x = 1055, y = 468)
  const adviceBoard9a = G({ transform: 'translate(1055, 468)', opacity: '0', 'data-self-tf': '1' }, act9a);
  R(-465, -222, 930, 444, '#0D2145', 26, adviceBoard9a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.5' });
  R(-430, -196, 860, 46, '#15254E', 14, adviceBoard9a);
  TX(0, -167, 'TINJAUAN ATASAN • KONFIRMASI JADWAL Q2 BERSAMA FUNGSI TI', 15, '#FFD166', adviceBoard9a, { weight: 700 });

  // Left Panel: Kalender Kapasitas Fungsi TI Kuartal II (2.74s)
  const tiConfirmBox = G({ transform: 'translate(-218, 12)', opacity: '0', 'data-self-tf': '1' }, adviceBoard9a);
  R(-206, -142, 412, 284, '#0E3339', 18, tiConfirmBox, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  // Visual Q1-Q2 Schedule Grid inside Left Panel
  R(-176, -116, 352, 74, '#081E24', 12, tiConfirmBox);
  R(-158, -100, 152, 42, '#143E46', 8, tiConfirmBox);
  TX(-82, -74, 'Q1: Persiapan Data', 12.5, '#BCEEFF', tiConfirmBox, { weight: 600 });
  R(6, -100, 152, 42, '#178F68', 8, tiConfirmBox, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  TX(82, -74, 'Q2: Integrasi TI ✓', 12.5, '#FFD166', tiConfirmBox, { weight: 700 });
  TX(0, 4, '1. Konfirmasi Dulu ke Fungsi TI ✓', 16, '#FFFFFF', tiConfirmBox, { weight: 700 });
  TX(0, 34, 'Pastikan jadwal & kapasitas tim TI siap', 13, '#BCEEFF', tiConfirmBox, { weight: 500 });
  R(-172, 68, 344, 38, '#178F68', 19, tiConfirmBox);
  TX(0, 92, 'Tenggat Q2 Realistis & Disepakati ✓', 13, '#FFD166', tiConfirmBox, { weight: 700 });

  // Right Panel: Cegah Janji Tenggat Sepihak (6.77s)
  const noPromiseBox = G({ transform: 'translate(218, 12)', opacity: '0', 'data-self-tf': '1' }, adviceBoard9a);
  R(-206, -142, 412, 284, '#26122E', 18, noPromiseBox, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  R(-176, -116, 352, 74, '#15081B', 12, noPromiseBox);
  CI(0, -79, 26, '#6E1433', noPromiseBox);
  drawClearIcon(noPromiseBox, 'stopwatch', 0, -79, 0.74, '#FFD166');
  TX(0, 4, '2. Hindari Janji Tenggat Sepihak ✕', 16, '#FFFFFF', noPromiseBox, { weight: 700 });
  TX(0, 34, 'Jangan mematok batas waktu tanpa cek TI', 13, '#FFD6E0', noPromiseBox, { weight: 500 });
  R(-172, 68, 344, 38, '#6E1433', 19, noPromiseBox);
  TX(0, 92, 'Cegah Tenggat Gagal Terpenuhi ✓', 13, '#FFD166', noPromiseBox, { weight: 700 });

  // 2.5D Foreground Protagonist: Nadia in Foreground Left (x = 136, y = 864, sc = 0.86, 100% sharp, clear of seated background supervisor!)
  const nadia9a = mkDirActor(act9a, 136, 864, 0.86, 'nadia', 1, { architect: true });

  // =========================================================================
  // ACT 9B (9.99..17.233s): TWO-ZONE AUTHORITY SPLIT (PERAN KAMU vs PERAN ATASAN)
  // =========================================================================
  const actSplit9b = G({ opacity: '0' }, st.hero);

  // Left Room: Ruang Peran Kamu (x = 95..915)
  R(95, 178, 820, 630, '#0E3339', 24, actSplit9b);
  const leftHdr9b = G({ transform: 'translate(505, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit9b);
  R(-310, -21, 620, 42, '#178F68', 21, leftHdr9b);
  TX(0, 6, 'PERAN KAMU • MENGGALI, MEMILAH & MERUMUSKAN ✓', 15, '#FFFFFF', leftHdr9b, { weight: 700 });

  const selfCard1 = G({ transform: 'translate(505, 288)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard1);
  drawClearIcon(selfCard1, 'customer_happy', -190, 0, 0.72, '#5CE1E6');
  TX(18, -5, '1. Menggali Lewat Percakapan ✓', 16.5, '#FFFFFF', selfCard1, { weight: 700 });
  TX(18, 18, 'Dengarkan keluhan & libatkan anggota tim', 12.5, '#BCEEFF', selfCard1, { weight: 500 });

  const selfCard2 = G({ transform: 'translate(505, 368)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard2);
  drawClearIcon(selfCard2, 'radar_eye', -190, 0, 0.72, '#2ED598');
  TX(18, -5, '2. Memilah Gejala & Akar Isu ✓', 16.5, '#FFFFFF', selfCard2, { weight: 700 });
  TX(18, 18, 'Temukan hambatan nyata (salin manual 2 sistem)', 12.5, '#BCEEFF', selfCard2, { weight: 500 });

  const selfCard3 = G({ transform: 'translate(505, 448)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard3);
  drawClearIcon(selfCard3, 'workflow_3step', -190, 0, 0.72, '#FFD166');
  TX(18, -5, '3. Merumuskan Pernyataan Baku ✓', 16.5, '#FFFFFF', selfCard3, { weight: 700 });
  TX(18, 18, 'Tulis kerangka baku & target terukur ≥ 80%', 12.5, '#BCEEFF', selfCard3, { weight: 500 });

  const selfStamp = G({ transform: 'translate(505, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-175, -18, 350, 36, '#178F68', 18, selfStamp);
  TX(0, 6, 'PERAN UTAMA KAMU (LEVEL 2) ✓', 13, '#FFD166', selfStamp, { weight: 700 });

  const nadia9b = mkDirActor(actSplit9b, 225, 808, 0.66, 'nadia',   1,  { architect: true });
  const tech9b  = mkDirActor(actSplit9b, 805, 814, 0.64, 'teknisi', -1, { noHelmet: true, officeLanyard: true });

  // Center Brass Partition Pillar
  R(948, 168, 24, 640, '#FFD166', 12, actSplit9b);

  // Right Room: Ruang Peran Atasan (x = 1005..1825)
  R(1005, 178, 820, 630, '#1A2246', 24, actSplit9b);
  const rightHdr9b = G({ transform: 'translate(1415, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit9b);
  R(-310, -21, 620, 42, '#8C5A1B', 21, rightHdr9b);
  TX(0, 6, 'PERAN ATASAN • MENINJAU & MEMBERI PANDANGAN', 15, '#FFE8B3', rightHdr9b, { weight: 700 });

  const askCard1 = G({ transform: 'translate(1415, 304)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -39, 490, 78, '#25305E', 16, askCard1);
  drawClearIcon(askCard1, 'scope_shield', -190, 0, 0.78, '#FFD166');
  TX(18, -6, '1. Meninjau Kelengkapan Rumusan ✓', 17, '#FFFFFF', askCard1, { weight: 700 });
  TX(18, 19, 'Memeriksa ketajaman isu & kesiapan checklist', 13, '#DCE8FF', askCard1, { weight: 500 });

  const askCard2 = G({ transform: 'translate(1415, 404)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -39, 490, 78, '#25305E', 16, askCard2);
  drawClearIcon(askCard2, 'globe_digital', -190, 0, 0.78, '#5CE1E6');
  TX(18, -6, '2. Memberi Pandangan Lintas Fungsi ✓', 17, '#FFFFFF', askCard2, { weight: 700 });
  TX(18, 19, 'Mengarahkan konfirmasi tenggat ke fungsi TI', 13, '#DCE8FF', askCard2, { weight: 500 });

  const askStamp = G({ transform: 'translate(1415, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-175, -18, 350, 36, '#8C5A1B', 18, askStamp);
  TX(0, 6, 'TINJAUAN & PANDANGAN ATASAN ✓', 13, '#FFE8B3', askStamp, { weight: 700 });

  const raka9b = mkDirActor(actSplit9b, 1135, 808, 0.66, 'raka', 1, { architect: true });
  const underBossDesk9b = G({}, actSplit9b);
  const bossSeat9b = mkDirActor(underBossDesk9b, 1685, 764, 0.66, 'boss_m', -1, { seated: true, glasses: false });
  drawFullFrontDesk(actSplit9b, 1665, 808, 240, 112, KK.WOOD_WARM, '#122248');

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo9b = easeInOutCubic(clamp01((lt - 9.85) / 0.52));
    const opA = smoothUnderOp(uTo9b);
    const opB = uTo9b;
    showAct(act9a, opA);
    showAct(actSplit9b, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Track-In toward the Q2 Schedule Confirmation Console
      const camKfs9a = [
        [0.0,  930, 526, 1.00],
        [2.6,  960, 516, 1.02],
        [6.8, 1055, 474, 1.18],
        [9.8, 1055, 474, 1.20]
      ];
      applyActCam(act9a, camKfs9a, lt);
      const curCam9a = evalActCam(camKfs9a, lt);
      const zoomOutShift9a = clamp01((curCam9a.z - 1.04) / 0.16) * 210;
      const charEdgeOp9a = clamp01(1.0 - (curCam9a.z - 1.05) / 0.13);

      popCardUniform(adviceBoard9a, 1055, 468, lt, 1.50, 0.44, 0.0);
      popCardUniform(tiConfirmBox, -218, 12, lt, 2.74, 0.42, 0.0);
      popCardUniform(noPromiseBox, 218, 12, lt, 6.77, 0.42, 0.0);

      nadia9a.place.setAttribute('transform', `translate(${(136 - zoomOutShift9a).toFixed(2)}, 864) scale(0.86)`);
      nadia9a.place.setAttribute('opacity', charEdgeOp9a.toFixed(3));
      nadia9a.place.style.display = charEdgeOp9a <= 0.01 ? 'none' : 'block';
      if (nadia9a.floorShadow) {
        nadia9a.floorShadow.setAttribute('cx', (136 - zoomOutShift9a).toFixed(2));
        nadia9a.floorShadow.setAttribute('cy', '865');
        nadia9a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp9a).toFixed(3));
      }

      bgChars9aG.setAttribute('opacity', charEdgeOp9a.toFixed(3));
      bgChars9aG.style.display = charEdgeOp9a <= 0.01 ? 'none' : 'block';

      if (charEdgeOp9a > 0.01) {
        actDirChar(nadia9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'presentRight' },
          { t: S + 2.8, dur: 0.95, pose: 'pointR' },
          { t: S + 6.7, dur: 0.95, pose: 'presentBoth' }
        ], 'focused', { isSpeaking: lt >= 1.15 && lt <= 9.50, posture: 'leanIn' });

        actDirChar(boss9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'pointR' },
          { t: S + 4.5, dur: 0.95, pose: 'nodApproveSeated' }
        ], 'proud', { posture: 'nod' });

        actDirChar(tiRep9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
          { t: S + 2.9, dur: 0.95, pose: 'pointL' },
          { t: S + 6.7, dur: 0.95, pose: 'presentLeft' }
        ], 'warmSmile', { posture: 'nod' });
      }
    }

    if (opB > 0.004) {
      applyActCam(actSplit9b, [
        [9.85,  960, 520, 0.99],
        [10.80, 960, 516, 1.00],
        [17.20, 960, 514, 1.02]
      ], lt);

      popCardUniform(leftHdr9b, 505, 214, lt, 10.53, 0.36, 0.20);
      popCardUniform(selfCard1, 505, 288, lt, 11.81, 0.40, 0.0);
      popCardUniform(selfCard2, 505, 368, lt, 12.66, 0.40, 0.0);
      popCardUniform(selfCard3, 505, 448, lt, 13.39, 0.40, 0.0);
      popCardUniform(selfStamp, 505, 650, lt, 13.90, 0.38, 0.0);

      popCardUniform(rightHdr9b, 1415, 214, lt, 14.40, 0.36, 0.20);
      popCardUniform(askCard1, 1415, 304, lt, 14.80, 0.40, 0.0);
      popCardUniform(askCard2, 1415, 404, lt, 15.38, 0.40, 0.0);
      popCardUniform(askStamp, 1415, 650, lt, 15.92, 0.38, 0.0);

      actDirChar(nadia9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'presentRight' },
        { t: S + 11.8, dur: 0.95, pose: 'pointR' },
        { t: S + 13.4, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 10.45 && lt <= 16.50, posture: 'leanIn' });

      actDirChar(tech9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'ponderChin' },
        { t: S + 12.6, dur: 0.95, pose: 'presentLeft' }
      ], 'relieved', { posture: 'nod' });

      actDirChar(raka9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'presentRight' },
        { t: S + 14.6, dur: 0.95, pose: 'pointR' }
      ], 'warmSmile', { posture: 'nod' });

      actDirChar(bossSeat9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'ponderChin' },
        { t: S + 14.7, dur: 0.95, pose: 'nodApproveSeated' }
      ], 'proud', { posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 9 · B10 (22.267s) — GRANDE FINALE PENUTUP TC-002 LEVEL 2 KB 1 LU 1:
   - Act 10a (0.00..13.69s): 4 Steps + Titik Temu Assembling 1 Complete Requirement Home
     above sharp mkDirActor Nadia (x=148, sc=0.72) & Raka (x=1772, sc=0.70).
   - Act 10b (13.69..22.267s):
     * Shot 1 (13.69..15.65s, during narration pause): Medium Shot (MS) on Tukang Bakso & Buyer
       as seller ladles & hands a steaming bowl of bakso across the counter to the buyer.
     * Shot 2 (15.65..17.20s): Camera Track-Out + Optical Depth-of-Field Rack Focus shifting
       from the night neighborhood background to the 4 foreground NusaNet characters walking & waving.
     * "Sampai Jumpa!" Slide-Wipe Reveal from Behind Background Houses (17.15..22.267s, synced to VO @ 17.28s).
============================================================================ */
(function buildB10() {
  const S = 9 * SLOT_STRIDE;
  const st = createStage('b10_rumah_kebutuhan_dan_penutup', S, S + 44, 'dark');
  buildKokBisaWorld(st, 'golden_finale', { floorY: 808, widthSpan: 2400 });

  const defs = document.getElementById('masterDefs');
  let bgRackBlurEl = null;
  let fgRackBlurEl = null;
  let byeWipeRectEl = null;
  if (defs) {
    const fBg = N('filter', {
      id: 'lu1B10BgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    bgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fBg);

    const fFg = N('filter', {
      id: 'lu1B10FgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    fgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fFg);

    const cpBehindHouses = N('clipPath', { id: 'lu1B10BehindHousesClip' }, defs);
    N('path', {
      d: 'M -200 -220 L 2120 -220 L 2120 236 L 1760 236 L 1760 218 L 1310 218 L 1310 198 L 610 198 L 610 218 L 160 218 L 160 236 L -200 236 Z'
    }, cpBehindHouses);

    const cpTextWipe = N('clipPath', { id: 'lu1B10TextBottomWipeClip' }, defs);
    byeWipeRectEl = N('rect', {
      id: 'lu1B10TextWipeRect', x: '-340', y: '48', width: '680', height: '0'
    }, cpTextWipe);
  }

  // ==========================================================================
  // ACT 10A (0.00..13.69s): 4 STEPS BUILDING THE CROSS-FUNCTIONAL ALIGNMENT BRIDGE & HUB
  // (JEMBATAN TITIK TEMU LINTAS FUNGSI: PUSAT BANTUAN ⇄ TEKNOLOGI INFORMASI)
  // ==========================================================================
  const actBloom = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 78, {
    align: 'center', variant: 'riseBlur',
    title: 'Empat Langkah Membangun Rumusan Matang & Titik Temu',
    titleSize: 27, highlights: ['Empat', 'Langkah', 'Rumusan', 'Matang', 'Titik', 'Temu'],
    tIn: 1.35, tOut: 8.60
  }, S);

  const plotBase = G({ 'data-bg-fixed': '1' }, actBloom);
  PA('M 265 738 L 1655 738 L 1735 782 L 185 782 Z', '#123D48', plotBase);
  PA('M 265 738 L 1655 738', 'none', plotBase, { stroke: '#2ED598', 'stroke-width': '3.5', opacity: '0.78' });
  PA('M 825 738 L 1095 738 L 1135 782 L 785 782 Z', '#1D4E6B', plotBase);

  const houseScaleWrap = G({ transform: 'translate(960, 738) scale(1.12)' }, actBloom);
  const houseRoot = G({}, houseScaleWrap);

  // Layer 1 (1.45s): Dual Function Foundation Plinths (Pusat Bantuan Left <-> Fungsi TI Right)
  const layer1G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-320, -42, 640, 42, '#1A365D', 10, layer1G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  R(-305, -32, 220, 24, '#0E2348', 6, layer1G);
  TX(-195, -15, 'FUNGSI PUSAT BANTUAN', 11, '#5CE1E6', layer1G, { weight: 700 });
  R(85, -32, 220, 24, '#0E2348', 6, layer1G);
  TX(195, -15, 'FUNGSI TEKNOLOGI INFORMASI', 11, '#2ED598', layer1G, { weight: 700 });

  // Layer 2 (3.10s): Twin Diagnostic Support Towers (Left Helpdesk Pier & Right IT Pier)
  const layer2G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-286, -210, 146, 168, '#132B52', 10, layer2G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  R(-268, -190, 110, 56, '#091834', 8, layer2G);
  TX(-213, -166, 'SISTEM A', 12, '#5CE1E6', layer2G, { weight: 700 });
  TX(-213, -146, 'Tiket Layanan', 10.5, '#FFFFFF', layer2G, { weight: 500 });
  R(140, -210, 146, 168, '#10343E', 10, layer2G, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  R(158, -190, 110, 56, '#071B22', 8, layer2G);
  TX(213, -166, 'SISTEM B', 12, '#2ED598', layer2G, { weight: 700 });
  TX(213, -146, 'Data Jaringan', 10.5, '#FFFFFF', layer2G, { weight: 500 });

  // Layer 3 (5.65s): Illuminated Cross-Functional Bridge Deck & >=80% Automated Data Conduit
  const layer3G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-296, -236, 592, 28, '#C98A55', 8, layer3G);
  R(-140, -206, 280, 164, '#163564', 12, layer3G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
  R(-118, -184, 236, 48, '#0B1D3D', 10, layer3G);
  TX(0, -164, 'JEMBATAN KERANGKA BAKU', 11.5, '#FFD166', layer3G, { weight: 700 });
  TX(0, -146, 'Target ≥ 80% Tanpa Salin Manual ✓', 10.5, '#5CE1E6', layer3G, { weight: 600 });

  // Layer 4 (7.55s): Verification Arch & Supervisor Review Gateway
  const layer4G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-96, -124, 192, 82, '#178F68', 12, layer4G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -92, 'CHECKLIST & TINJAUAN ✓', 11.5, '#FFD166', layer4G, { weight: 700 });
  TX(0, -70, 'Jadwal Q2 Disepakati Bersama', 10.5, '#FFFFFF', layer4G, { weight: 600 });
  [[-268, -46], [268, -46]].forEach(([bx, by], bi) => {
    CI(bx, by - 12, 20, bi % 2 === 0 ? '#178F68' : '#2ED598', layer4G);
  });

  // Layer 5 (10.00s): Upper Convergence Pavilion (Rumusan Kebutuhan yang Matang)
  const layer5G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-226, -342, 452, 106, '#0F274E', 12, layer5G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.2' });
  R(-196, -322, 392, 66, '#091834', 10, layer5G);
  TX(0, -296, 'PERNYATAAN KEBUTUHAN MATANG & JELAS', 13, '#FFD166', layer5G, { weight: 700 });
  TX(0, -272, 'Sistem A ⇄ Sistem B Terhubung • Waktu Kembali 1 Hari ✓', 11.5, '#2ED598', layer5G, { weight: 600 });

  // Layer 6 (11.45s): Golden-Teal Cross-Functional Alignment Canopy Roof (Titik Temu Fungsi Lain)
  const layer6G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  PA('M -262 -338 L 0 -448 L 262 -338 Z', '#178F68', layer6G);
  PA('M -262 -338 L 0 -448 L 18 -338 Z', '#2ED598', layer6G);
  PA('M -270 -334 L 0 -450 L 270 -334', 'none', layer6G, { stroke: '#FFD166', 'stroke-width': '6.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  R(-112, -384, 224, 34, '#15254E', 17, layer6G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -362, 'TITIK TEMU FUNGSI LAIN ✓', 12, '#FFD166', layer6G, { weight: 700 });

  const crownHouse10a = G({ transform: 'translate(960, 168)', opacity: '0', 'data-self-tf': '1' }, actBloom);
  R(-245, -26, 490, 52, '#178F68', 26, crownHouse10a);
  TX(0, 6, 'RUMUSAN MATANG • BAHAN TITIK TEMU FUNGSI LAIN ✓', 15, '#FFD166', crownHouse10a, { weight: 700 });

  // Exact VO Word Lock in B10 Act 10a:
  // "Keluhan@1.39 ... kebutuhan@3.08 ... menggali,@5.72 memilah,@6.22 menulis,@6.86 dan meminta@7.70 tinjauan.@8.20 Rumusan@10.03 yang matang ... titik@11.74 temu"
  const houseLayerSpecs = [
    { side: 'L', cx: 382,  cy: 678, col: '#2ED598', t0: 1.39,  bT0: 5.72,  gEl: layer1G, riseY:  24, lbl: '1. Menggali Percakapan', sub: 'Pondasi Fakta Lapangan' },
    { side: 'R', cx: 1538, cy: 616, col: '#5CE1E6', t0: 3.08,  bT0: 6.22,  gEl: layer2G, riseY:  28, lbl: '2. Memilah Gejala & Isu', sub: 'Tiang Akar Hambatan' },
    { side: 'L', cx: 382,  cy: 550, col: '#FFD166', t0: 6.86,  bT0: 6.86,  gEl: layer3G, riseY:  24, lbl: '3. Menulis Kerangka Baku', sub: 'Jembatan Target ≥ 80%' },
    { side: 'R', cx: 1538, cy: 488, col: '#2ED598', t0: 7.70,  bT0: 7.70,  gEl: layer4G, riseY:  20, lbl: '4. Meminta Tinjauan',     sub: 'Verifikasi Checklist & Atasan' },
    { side: 'L', cx: 382,  cy: 422, col: '#FFD166', t0: 10.03, bT0: 10.03, gEl: layer5G, riseY:  26, lbl: '5. Rumusan yang Matang',  sub: 'Pernyataan Kebutuhan Jelas' },
    { side: 'R', cx: 1538, cy: 360, col: '#5CE1E6', t0: 11.74, bT0: 11.74, gEl: layer6G, riseY: -26, lbl: '6. Titik Temu Fungsi Lain', sub: 'Kolaborasi Lintas Fungsi ✓' }
  ].map((ls) => {
    const badge = G({ transform: `translate(${ls.cx}, ${ls.cy})`, opacity: '0', 'data-self-tf': '1' }, actBloom);
    R(-158, -28, 316, 56, '#14264F', 16, badge);
    TX(0, -3, ls.lbl, 14.5, '#FFFFFF', badge, { weight: 700 });
    TX(0, 17, ls.sub, 11.5, ls.col, badge, { weight: 600 });
    return { ls, badge };
  });

  const nadia10a = mkDirActor(actBloom, 148,  808, 0.72, 'nadia', 1,  { architect: true });
  const raka10a  = mkDirActor(actBloom, 1772, 808, 0.70, 'raka',  -1, { architect: true });

  // ==========================================================================
  // ACT 10B (13.69..22.267s): GEDUNG KANTOR NUSANET & PELATARAN PLAZA KANTOR OUTRO WITH DOF RACK FOCUS!
  // (100% Modern Multi-Story Corporate Office Building & Granite Forecourt Plaza — Zero Residential Houses/Street!)
  // ==========================================================================
  const actFinale = G({ opacity: '0' }, st.hero);

  const bgNightLifeG = G(defs ? { filter: 'url(#lu1B10BgRackFilter)' } : {}, actFinale);
  const estateBg = G({ 'data-bg-fixed': '1' }, bgNightLifeG);

  R(-360, -240, 2640, 900, 'url(#lu3SkyGoldenFinale)', 0, estateBg);
  EL(960, 460, 1120, 360, 'url(#kkHaloGold)', estateBg, { opacity: '0.54' });
  EL(960, 340, 960, 300, 'url(#kkHaloCyan)', estateBg, { opacity: '0.32' });
  CI(1460, 224, 124, 'url(#kkHaloGold)', estateBg, { opacity: '0.62' });
  CI(1460, 224, 46, '#FFE8A3', estateBg, { opacity: '0.88' });

  // Distant CBD Corporate High-Rise Skyline Silhouette (Kawasan Perkantoran)
  [
    [-180, 310, 210, 350], [45, 275, 165, 385],
    [1720, 270, 175, 390], [1910, 315, 210, 345]
  ].forEach(([bx, by, bw, bh]) => {
    R(bx, by, bw, bh, '#0E2448', 8, estateBg, { opacity: '0.74' });
    R(bx + 10, by + 10, bw - 20, bh - 16, '#132E58', 6, estateBg, { opacity: '0.66' });
    for (let wy = by + 28; wy < by + bh - 36; wy += 34) {
      R(bx + 22, wy, bw - 44, 14, '#5CE1E6', 3, estateBg, { opacity: '0.20' });
    }
  });

  // Paved Granite Corporate Forecourt & Pedestrian Office Plaza (Zero Asphalt Road / Zero Street Lines!)
  R(-320, 646, 2560, 14, '#2796A3', 0, estateBg);
  R(-320, 658, 2560, 92, '#102446', 0, estateBg);
  R(-320, 662, 2560, 26, '#16315B', 0, estateBg);
  R(-320, 716, 2560, 30, '#0D1E3C', 0, estateBg);
  // Central Granite Lobby Forecourt Carpet Path
  PA('M 730 658 L 1190 658 L 1280 748 L 640 748 Z', '#1A3A68', estateBg);
  LN('M 730 658 L 640 748 M 1190 658 L 1280 748', '#5CE1E6', 2.2, estateBg, { opacity: '0.45' });
  // Architectural Granite Plaza Tile Grid Lines
  for (let gx = -240; gx <= 2160; gx += 160) {
    LN(`M ${gx} 658 L ${gx - 48} 748`, '#2796A3', 1.4, estateBg, { opacity: '0.26' });
  }
  LN('M -320 688 L 2240 688 M -320 718 L 2240 718', '#5CE1E6', 1.4, estateBg, { opacity: '0.22' });

  const winSilhouetteActors = [];

  // Helper: Sleek Corporate Curtain-Wall Glass Office Bay (Panoramic Multi-Desk Office Window — NOT a square house window!)
  function drawCorporateCurtainWallBay(parent, wx, wy, ww, wh, desksCount, phBase) {
    // Deep Aluminum Curtain-Wall Mullion Frame
    R(wx - 4, wy - 4, ww + 8, wh + 8, '#0A1A36', 6, parent, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.8' });
    // Cool Daylight-Teal & Warm Interior Office Ceiling Glow Glass Pane
    R(wx, wy, ww, wh, '#183E6E', 4, parent);
    R(wx + 2, wy + 2, ww - 4, wh * 0.34, '#3A7CA5', 3, parent, { opacity: '0.52' });
    // Interior Ceiling LED Strip Lights
    const stripStep = ww / desksCount;
    for (let i = 0; i < desksCount; i++) {
      const sx = wx + i * stripStep + 14;
      R(sx, wy + 7, stripStep - 28, 3.5, '#FFE8A3', 1.5, parent, { opacity: '0.86' });
    }
    // Continuous Office Workstation Desk Counter inside Window
    R(wx + 6, wy + wh - 16, ww - 12, 16, '#0E2242', 2, parent);
    R(wx + 6, wy + wh - 18, ww - 12, 3, '#C98A55', 1, parent);

    // Office Staff Silhouettes Working at Dual-Monitor Desks Inside the Corporate Building
    for (let i = 0; i < desksCount; i++) {
      const dx = wx + (i + 0.5) * stripStep;
      const dy = wy + wh - 16;
      const silG = G({ transform: `translate(${dx.toFixed(1)}, ${dy.toFixed(1)})` }, parent);
      const bodySil = G({}, silG);
      PA('M -11 0 C -11 -17 11 -17 11 0 Z', '#08152B', bodySil);
      CI(-1, -22, 6.2, '#08152B', bodySil);
      // Dual Office Monitors on Desk
      R(-18, -14, 15, 11, '#0A1933', 1.5, silG);
      R(-16.5, -12.5, 12, 8, '#5CE1E6', 1, silG, { opacity: '0.90' });
      R(2, -14, 15, 11, '#0A1933', 1.5, silG);
      R(3.5, -12.5, 12, 8, i % 2 === 0 ? '#2ED598' : '#5CE1E6', 1, silG, { opacity: '0.85' });
      winSilhouetteActors.push({ el: bodySil, mode: i % 2 === 0 ? 'laptop' : 'architect', ph: phBase + i * 1.1 });
    }

    // Vertical Architectural Glass Mullion Dividers & Upper Transom Bar
    for (let i = 1; i < desksCount; i++) {
      const mx = wx + i * stripStep;
      LN(`M ${mx.toFixed(1)} ${wy} L ${mx.toFixed(1)} ${wy + wh}`, '#0A1A36', 2.6, parent);
    }
    LN(`M ${wx} ${(wy + wh * 0.30).toFixed(1)} L ${wx + ww} ${(wy + wh * 0.30).toFixed(1)}`, '#2796A3', 1.5, parent, { opacity: '0.55' });
    // Diagonal Architectural Glass Reflection Sheen
    PA(`M ${wx + 12} ${wy + wh - 4} L ${wx + 38} ${wy + 4} L ${wx + 54} ${wy + 4} L ${wx + 28} ${wy + wh - 4} Z`, '#7CE8FF', parent, { opacity: '0.16' });
  }

  // ==========================================================================
  // UNIFIED MODERN CORPORATE OFFICE BUILDING COMPLEX: GEDUNG KANTOR NUSANET
  // Spanning x = 160..1760, y = 198..656 (Left Wing + Central Atrium Tower + Right Wing)
  // ==========================================================================
  const corpOfficeG = G({}, estateBg);

  // 1. LEFT CORPORATE OFFICE WING (x = 160..610, y = 218..656): SAYAP OPERASIONAL • PUSAT BANTUAN
  R(160, 218, 452, 438, '#10264A', 10, corpOfficeG);
  R(170, 228, 432, 428, '#163462', 8, corpOfficeG);
  // Roof Parapet & Wing Fascia Band
  R(152, 212, 464, 14, '#2796A3', 5, corpOfficeG);
  R(176, 232, 416, 26, '#0B1B38', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.6' });
  CI(198, 245, 5.5, '#5CE1E6', corpOfficeG);
  TX(392, 250, 'GEDUNG NUSANET • SAYAP PUSAT BANTUAN', 10.5, '#FFD166', corpOfficeG, { weight: 700 });
  // Vertical Steel Architectural Columns / Pilasters & Floor Spandrel Beams
  [170, 382, 594].forEach((px) => R(px, 258, 12, 398, '#0D2040', 0, corpOfficeG));
  [370, 488].forEach((sy) => {
    R(170, sy, 432, 16, '#0E2244', 0, corpOfficeG);
    LN(`M 170 ${sy + 8} L 602 ${sy + 8}`, '#2796A3', 2.0, corpOfficeG, { opacity: '0.70' });
  });
  // Left Curtain-Wall Office Column (x = 192..372): 3 Floors of Panoramic Corporate Office Windows
  drawCorporateCurtainWallBay(corpOfficeG, 192, 274, 178, 86, 2, 0.4);
  drawCorporateCurtainWallBay(corpOfficeG, 192, 394, 178, 84, 2, 1.8);
  drawCorporateCurtainWallBay(corpOfficeG, 192, 512, 178, 88, 2, 3.1);
  // Right Column of Left Wing (x = 398..586):
  // Top Floor (y = 274..360): Panoramic Office Window Bay directly above the Exterior HVAC Service Bay
  drawCorporateCurtainWallBay(corpOfficeG, 398, 274, 186, 86, 2, 0.9);
  // Mid & Ground Floor (x = 398..586, y = 394..650): Architectural Exterior Utility & HVAC Wall Pier of Gedung Kantor
  // (Solid granite-steel office facade bay where the Outdoor Split AC Condenser Unit is mounted!)
  R(396, 392, 190, 256, '#132D56', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.8' });
  R(406, 402, 170, 236, '#183766', 5, corpOfficeG);
  // Architectural Horizontal Cladding Seam Lines on the Office Facade Pier
  [432, 466, 500, 534, 568, 602].forEach((ly) => {
    LN(`M 408 ${ly} L 574 ${ly}`, '#0E2244', 1.6, corpOfficeG, { opacity: '0.75' });
  });
  // Vertical Galvanized HVAC Conduit Duct running up into the Office Ceiling Plenum
  R(512, 362, 14, 132, '#526E8A', 3, corpOfficeG);
  R(515, 362, 5, 132, '#8CA6C4', 2, corpOfficeG);
  // Corporate Building Wall Plaque above Ladder
  R(414, 404, 154, 20, '#0A1934', 5, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.2' });
  TX(491, 418, 'FASILITAS HVAC • GEDUNG KANTOR', 7.2, '#5CE1E6', corpOfficeG, { weight: 700 });
  // Lower Louvered Building Ventilation Grille & Service Door on the Office Wall Pier
  R(416, 564, 92, 68, '#0D2142', 4, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.4' });
  [576, 588, 600, 612, 622].forEach((gy) => LN(`M 424 ${gy} L 500 ${gy}`, '#2796A3', 2.2, corpOfficeG));

  // 2. RIGHT CORPORATE OFFICE WING (x = 1310..1760, y = 218..656): SAYAP TEKNOLOGI INFORMASI (TI)
  R(1308, 218, 452, 438, '#10264A', 10, corpOfficeG);
  R(1318, 228, 432, 428, '#163462', 8, corpOfficeG);
  R(1304, 212, 464, 14, '#2796A3', 5, corpOfficeG);
  R(1328, 232, 416, 26, '#0B1B38', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.6' });
  CI(1350, 245, 5.5, '#2ED598', corpOfficeG);
  TX(1544, 250, 'GEDUNG NUSANET • SAYAP TEKNOLOGI (TI)', 10.5, '#FFD166', corpOfficeG, { weight: 700 });
  [1318, 1528, 1738].forEach((px) => R(px, 258, 12, 398, '#0D2040', 0, corpOfficeG));
  [370, 488].forEach((sy) => {
    R(1318, sy, 432, 16, '#0E2244', 0, corpOfficeG);
    LN(`M 1318 ${sy + 8} L 1750 ${sy + 8}`, '#2796A3', 2.0, corpOfficeG, { opacity: '0.70' });
  });
  // 3 Floors x 2 Wide Columns of Panoramic Curtain-Wall Office Windows
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 274, 184, 86, 2, 1.2);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 274, 184, 86, 2, 2.4);
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 394, 184, 84, 2, 3.6);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 394, 184, 84, 2, 4.8);
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 512, 184, 88, 2, 0.7);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 512, 184, 88, 2, 1.9);

  // 3. CENTRAL CORPORATE ATRIUM TOWER (x = 602..1318, y = 198..656): GEDUNG KANTOR NUSANET • LOBI UTAMA
  R(602, 198, 716, 458, '#0C1F40', 12, corpOfficeG);
  R(614, 208, 692, 448, '#143261', 10, corpOfficeG);
  // Tower Crown Cornice & Illuminated Corporate Headquarters Signboard
  R(592, 192, 736, 16, '#2EB3C0', 6, corpOfficeG);
  R(660, 210, 600, 40, '#091833', 10, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.4' });
  CI(694, 230, 12, '#2EB3C0', corpOfficeG);
  drawClearIcon(corpOfficeG, 'globe_digital', 694, 230, 0.42, '#FFFFFF');
  TX(976, 236, 'GEDUNG KANTOR NUSANET • PUSAT BANTUAN & TI', 14.5, '#FFD166', corpOfficeG, { weight: 700 });
  // Vertical Tower Curtain-Wall Mullion Columns & Spandrels
  [614, 842, 1078, 1294].forEach((px) => R(px, 254, 12, 402, '#0A1B38', 0, corpOfficeG));
  [364, 476].forEach((sy) => {
    R(614, sy, 692, 14, '#0D2144', 0, corpOfficeG);
    LN(`M 614 ${sy + 7} L 1306 ${sy + 7}`, '#5CE1E6', 2.0, corpOfficeG, { opacity: '0.65' });
  });
  // Upper Floors of Central Atrium Tower (3 Wide Curtain-Wall Glass Bays per Floor)
  drawCorporateCurtainWallBay(corpOfficeG, 634,  268, 200, 86, 2, 0.2);
  drawCorporateCurtainWallBay(corpOfficeG, 862,  268, 196, 86, 2, 1.5);
  drawCorporateCurtainWallBay(corpOfficeG, 1086, 268, 200, 86, 2, 2.8);
  drawCorporateCurtainWallBay(corpOfficeG, 634,  384, 200, 84, 2, 3.4);
  drawCorporateCurtainWallBay(corpOfficeG, 862,  384, 196, 84, 2, 4.1);
  drawCorporateCurtainWallBay(corpOfficeG, 1086, 384, 200, 84, 2, 5.2);

  // Ground-Floor Grand Corporate Glass Lobby Atrium & Cantilevered Canopy (x = 634..1286, y = 494..656)
  drawCorporateCurtainWallBay(corpOfficeG, 634,  510, 136, 92, 1, 2.1);
  drawCorporateCurtainWallBay(corpOfficeG, 1150, 510, 136, 92, 1, 3.9);
  // Central Double-Height Glass Lobby Entrance Portal (x = 784..1136, y = 502..656)
  R(784, 502, 352, 154, '#091936', 8, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.6' });
  R(794, 512, 332, 144, '#1B457A', 6, corpOfficeG);
  // Warm Illuminated Lobby Ceiling & Reception Desk Inside Glass Doors
  R(812, 518, 296, 12, '#FFE8A3', 4, corpOfficeG, { opacity: '0.78' });
  R(890, 608, 140, 36, '#0E2347', 4, corpOfficeG);
  R(884, 604, 152, 7, '#C98A55', 3, corpOfficeG);
  // Automatic Sliding Glass Entrance Doors & Stainless Frames
  R(876, 548, 82, 108, '#235B96', 3, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#7CE8FF', 'stroke-width': '2.0' });
  R(962, 548, 82, 108, '#235B96', 3, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#7CE8FF', 'stroke-width': '2.0' });
  LN('M 917 592 L 917 616 M 1003 592 L 1003 616', '#FFD166', 3.0, corpOfficeG, { 'stroke-linecap': 'round' });
  // Cantilevered Corporate Entrance Canopy & Fascia
  R(780, 488, 360, 22, '#0D2246', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2EB3C0', 'stroke-width': '2.0' });
  TX(960, 503, 'LOBI UTAMA', 9.8, '#5CE1E6', corpOfficeG, { weight: 700 });

  // Modern Rectangular Stone Corporate Plaza Planters & Architectural Bollard Lights (No Picket Fences / No Street!)
  [260, 620, 1300, 1650].forEach((px) => {
    R(px - 38, 636, 76, 22, '#1A3864', 5, estateBg, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.5' });
    CI(px - 16, 628, 16, '#178F68', estateBg);
    CI(px + 14, 630, 14, '#2ED598', estateBg, { opacity: '0.88' });
    CI(px, 622, 18, '#1D9E74', estateBg);
  });
  [736, 1184, 1490].forEach((lx) => {
    R(lx - 5, 616, 10, 44, '#16325C', 3, estateBg, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.2' });
    CI(lx, 620, 18, 'url(#kkHaloGold)', estateBg, { opacity: '0.68' });
    R(lx - 3, 618, 6, 8, '#FFE8A3', 2, estateBg);
  });

  // Story-Bookend Callback Mounted Directly on the Left Corporate Office Wing HVAC Wall Pier (Act 10b):
  // Pak Bima (Tukang Servis AC with Yellow Cap) atop an Aluminum Step-Ladder on the Office Plaza repairing the Outdoor AC Unit ("22°C SEJUK ✓")!
  // During the Camera Jimmy Jib Out (15.42s), he suddenly notices the camera, turns his head surprised ("!"), then smiles & waves!
  const baksoStallG = G({ transform: 'translate(504, 656) scale(0.92)' }, bgNightLifeG);
  EL(12, 6, 96, 9, 'rgba(4, 9, 22, 0.50)', baksoStallG);

  // 1. Wall-Mounted Outdoor Split AC Condenser Unit Bolted to the Gedung Kantor Wall Pier (x = -52, y = -172 -> world x ≈ 456, y ≈ 498)
  const outdoorAcUnitG = G({ transform: 'translate(-52, -172)' }, baksoStallG);
  // Heavy Steel Wall Brackets Anchored to the Office Facade Pier
  PA('M -48 34 L -48 54 L -28 34 Z M 36 34 L 36 54 L 16 34 Z', '#6B8299', outdoorAcUnitG);
  // Copper Refrigerant Pipes Entering the Office Building Wall Conduit Flange
  R(56, -20, 14, 46, '#0D2142', 3, outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.2' });
  PA('M 52 -12 L 64 -12 L 64 14 M 52 4 L 60 4 L 60 22', 'none', outdoorAcUnitG, { stroke: '#D98A26', 'stroke-width': '3.5', 'stroke-linecap': 'round' });
  // Condenser Metal Chassis
  R(-62, -40, 114, 74, '#E8F2FA', 10, outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.2' });
  R(-58, -36, 106, 10, '#15254E', 4, outdoorAcUnitG);
  TX(-5, -28, 'OUTDOOR AC • GEDUNG KANTOR', 5.8, '#FFD166', outdoorAcUnitG, { weight: 700 });
  // Circular Condenser Fan Grille & Spinning Fan Rotor
  CI(-22, 4, 24, '#0B1933', outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  const acFanRotor10b = G({ transform: 'translate(-22, 4)' }, outdoorAcUnitG);
  PA('M -3 -20 C 5 -18 7 -5 0 0 C -7 -5 -5 -18 -3 -20 Z', '#5CE1E6', acFanRotor10b);
  PA('M 3 20 C -5 18 -7 5 0 0 C 7 5 5 18 3 20 Z', '#5CE1E6', acFanRotor10b);
  PA('M -20 3 C -18 -5 -5 -7 0 0 C -5 7 -18 5 -20 3 Z', '#2EB3C0', acFanRotor10b);
  PA('M 20 -3 C 18 5 5 7 0 0 C 5 -7 18 -5 20 -3 Z', '#2EB3C0', acFanRotor10b);
  CI(0, 0, 5.5, '#FFD166', acFanRotor10b);
  // Right Service Panel & Digital 22°C Status Readout
  R(12, -18, 34, 44, '#102448', 5, outdoorAcUnitG);
  R(15, -13, 28, 16, '#07142B', 3, outdoorAcUnitG);
  TX(29, -2, '22°C ✓', 6.8, '#2ED598', outdoorAcUnitG, { weight: 700 });
  R(16, 8, 26, 5, '#178F68', 2.5, outdoorAcUnitG);
  R(16, 16, 20, 4, '#5CE1E6', 2, outdoorAcUnitG);
  // Cool Cyan Airflow Waves & Top Status Pill
  fxSteamWisps(outdoorAcUnitG, -22, -6, S + 13.5, S + 22.3, 'rgba(92, 225, 230, 0.82)', 0.34);
  const acFixedPill10b = G({ transform: 'translate(-5, -54)' }, outdoorAcUnitG);
  R(-58, -11, 116, 22, '#178F68', 11, acFixedPill10b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.5' });
  TX(0, 4, 'AC KANTOR 22°C SEJUK ✓', 6.8, '#FFD166', acFixedPill10b, { weight: 700 });

  // 2. Tall Aluminum A-Frame Step-Ladder & Red Toolbag Planted on the Granite Office Plaza Terrace (x = 58, y = 0)
  const ladder10bG = G({ transform: 'translate(58, 0)' }, baksoStallG);
  PA('M -34 2 L -8 -146 L 0 -146 L -24 2 Z', '#8CA6C4', ladder10bG);
  PA('M 28 2 L 2 -146 L -6 -146 L 18 2 Z', '#6B8299', ladder10bG);
  [-28, -56, -84, -112, -136].forEach((ry) => R(-26, ry, 46, 5.5, '#DCE8F5', 2.5, ladder10bG));
  R(-14, -152, 22, 8, '#FF9F1C', 3, ladder10bG);
  // Red Technician Toolbag at Base of Ladder on Office Terrace
  R(18, -28, 38, 28, '#8C1D2E', 5, ladder10bG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.4' });
  PA('M 28 -28 C 28 -36 46 -36 46 -28', 'none', ladder10bG, { stroke: '#FFD166', 'stroke-width': '2.2' });

  // 3. Pak Bima (Tukang Servis AC with Yellow Cap!) Standing High on the Ladder Repairing the Outdoor AC -> Surprised Turn & Wave!
  const acTech10b = mkDirActor(baksoStallG, 52, -84, 0.28, 'teknisi', -1, {
    glasses: false,
    phaseOffset: 0.35
  });
  // Attach Silver Service Wrench in AC Technician's Left Hand (facing Outdoor AC on his left)
  let acWrenchProp10b = null;
  if (acTech10b && acTech10b.Lhand && acTech10b.Lhand.el) {
    acWrenchProp10b = G({ transform: 'translate(-4, 14) rotate(28)', 'data-is-char': '1' }, acTech10b.Lhand.el);
    R(-4, -34, 8, 38, '#DCE8F5', 3, acWrenchProp10b);
    CI(0, -36, 9, '#8CA6C4', acWrenchProp10b);
    CI(0, -38, 4, '#0D1E3A', acWrenchProp10b);
  }
  // Comic Surprise Burst ("! Kaget") Above & Right of AC Technician's Yellow Cap (100% clear of face!) When Camera Jimmy Jib Outs at 15.44s!
  const acSurpriseMark10b = G({ transform: 'translate(82, -214) scale(0)', opacity: '0', 'data-self-tf': '1' }, baksoStallG);
  CI(0, 0, 11, '#FF4D6D', acSurpriseMark10b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.0' });
  TX(0, 4.2, '!', 12.5, '#FFD166', acSurpriseMark10b, { weight: 700 });
  PA('M -14 -8 L -21 -15 M 0 -14 L 0 -22 M 14 -8 L 21 -15', 'none', acSurpriseMark10b, { stroke: '#FFD166', 'stroke-width': '2.0', 'stroke-linecap': 'round' });

  // Office Colleagues Walking Across the Granite Corporate Courtyard Plaza (Zero Street / Zero Cars / Zero Motorcycles!)
  const pedWalk1 = mkSideActor(bgNightLifeG, 185,  664, 0.25, 'raka',         1,  { glasses: false, phaseOffset: 0.11 });
  const pedWalk2 = mkSideActor(bgNightLifeG, 910,  664, 0.25, 'nadia',        1,  { glasses: false, phaseOffset: 0.42 });
  const pedWalk3 = mkSideActor(bgNightLifeG, 1565, 664, 0.26, 'staff_manual', -1, { glasses: false, phaseOffset: 0.64 });

  const byeBehindHousesLayer = G(defs ? { 'clip-path': 'url(#lu1B10BehindHousesClip)' } : {}, actFinale);
  const byePill = G({ transform: 'translate(960, 256)', opacity: '0', 'data-self-tf': '1' }, byeBehindHousesLayer);
  R(-258, -42, 516, 84, '#15254E', 42, byePill);
  R(-248, -33, 496, 66, '#0E1C3D', 33, byePill);
  CI(-212, 0, 7.5, '#2EB3C0', byePill);
  CI(212,  0, 7.5, '#5CE1E6', byePill);
  const byeTextClipHost = G(defs ? { 'clip-path': 'url(#lu1B10TextBottomWipeClip)' } : {}, byePill);
  const byeTextInnerG = G({ 'data-self-tf': '1' }, byeTextClipHost);
  TX(0, 12, 'Sampai Jumpa!', 34, '#FFD166', byeTextInnerG, { weight: 700, 'letter-spacing': '0.04em' });

  const fgTeamWaveG = G(defs ? { filter: 'url(#lu1B10FgRackFilter)' } : {}, actFinale);

  R(-320, 746, 2560, 10, '#2796A3', 0, fgTeamWaveG);
  R(-320, 756, 2560, 340, '#0C1C3A', 0, fgTeamWaveG);
  R(-320, 858, 2560, 76, '#142A52', 0, fgTeamWaveG, { opacity: '0.72' });
  LN('M -320 858 L 2240 858', '#2796A3', 2, fgTeamWaveG, { opacity: '0.32' });
  EL(960, 888, 720, 48, 'url(#kkHaloCyan)', fgTeamWaveG, { opacity: '0.22' });

  const tech10b  = mkDirActor(fgTeamWaveG, 605,  884, 0.56, 'teknisi', 1, { phaseOffset: 0.20, noHelmet: true, officeLanyard: true });
  const nadia10b = mkDirActor(fgTeamWaveG, 830,  884, 0.58, 'nadia',   1, { architect: true, phaseOffset: 1.75 });
  const raka10b  = mkDirActor(fgTeamWaveG, 1055, 884, 0.56, 'raka',    1, { architect: true, phaseOffset: 3.30 });
  const boss10b  = mkDirActor(fgTeamWaveG, 1280, 884, 0.56, 'boss_m',  1, { glasses: false, phaseOffset: 4.85 });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo10b = easeInOutCubic(clamp01((lt - 13.69) / 0.40));
    const opA = smoothUnderOp(uTo10b);
    const opB = uTo10b;
    showAct(actBloom, opA);
    showAct(actFinale, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Track-In toward the Cross-Functional Titik Temu Hub
      applyActCam(actBloom, [
        [0.0,   960, 534, 1.00],
        [8.4,   960, 514, 1.02],
        [11.7,  960, 476, 1.15],
        [13.65, 960, 476, 1.16]
      ], lt);

      houseLayerSpecs.forEach(({ ls, badge }) => {
        if (lt < ls.t0) {
          ls.gEl.setAttribute('opacity', '0');
        } else {
          const u = backOutC(clamp01((lt - ls.t0) / 0.50), 1.18);
          const op = clamp01((lt - ls.t0) / 0.24);
          ls.gEl.setAttribute('opacity', op.toFixed(3));
          ls.gEl.setAttribute('transform', `translate(0, ${((1 - u) * ls.riseY).toFixed(2)})`);
        }
        const badgeT0 = ls.bT0 !== undefined ? ls.bT0 : (ls.t0 + 0.06);
        popCardUniform(badge, ls.cx, ls.cy, lt, badgeT0, 0.40, 0.0);
      });
      popCardUniform(crownHouse10a, 960, 168, lt, 11.74, 0.38, 0.0);

      actDirChar(nadia10a, t, S, [
        { t: S + 0.3,  dur: 0,    pose: 'presentRight' },
        { t: S + 5.7,  dur: 1.00, pose: 'pointR' },
        { t: S + 11.7, dur: 1.00, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 1.35 && lt <= 13.30, posture: 'leanIn' });

      actDirChar(raka10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 7.7, dur: 1.00, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Shot 1 (13.69..15.42s): High Close-Medium Shot on Pak Bima (Tukang AC) on Ladder Repairing Outdoor AC Unit (cx=506, cy=508, z=2.54)
      // Shot 2 (15.42..17.10s): Smooth Camera Jimmy Jib Out / Crane Down-and-Back (z: 2.46 -> 1.00) as Pak Bima turns surprised & waves!
      applyActCam(actFinale, [
        [13.69, 506, 508, 2.54],
        [15.42, 514, 510, 2.46],
        [17.08, 960, 506, 1.00],
        [22.26, 960, 508, 1.02]
      ], lt);

      const fgRevealOp = easeInOutCubic(clamp01((lt - 15.37) / 0.56));
      fgTeamWaveG.setAttribute('opacity', fgRevealOp.toFixed(3));
      fgTeamWaveG.style.display = fgRevealOp <= 0.005 ? 'none' : 'block';

      const uRackToFg = easeInOutCubic(clamp01((lt - 15.47) / 1.30));
      const uBgBloom  = easeInOutCubic(clamp01((lt - 15.62) / 1.40));
      const uBgSettle = easeInOutCubic(clamp01((lt - 17.67) / 2.40));
      const fgBlurPx  = (1.0 - uRackToFg) * 5.2;
      const bgBlurPx  = lerp(0.0, 3.0, uBgBloom) - 1.10 * uBgSettle;

      if (fgRackBlurEl) {
        if (fgBlurPx > 0.12) {
          fgTeamWaveG.setAttribute('filter', 'url(#lu1B10FgRackFilter)');
          fgRackBlurEl.setAttribute('stdDeviation', fgBlurPx.toFixed(2));
        } else {
          fgTeamWaveG.removeAttribute('filter');
          fgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }
      if (bgRackBlurEl) {
        if (bgBlurPx > 0.12) {
          bgNightLifeG.setAttribute('filter', 'url(#lu1B10BgRackFilter)');
          bgRackBlurEl.setAttribute('stdDeviation', bgBlurPx.toFixed(2));
        } else {
          bgNightLifeG.removeAttribute('filter');
          bgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }

      winSilhouetteActors.forEach((w) => {
        const bob = Math.sin(lt * 2.8 + w.ph) * 1.6;
        const tilt = Math.cos(lt * 2.2 + w.ph) * 3.8;
        w.el.setAttribute('transform', `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });

      // Outdoor AC Condenser Fan Spinning Smoothly (Fixed 22°C Cool Airflow!)
      acFanRotor10b.setAttribute('transform', `translate(-22, 4) rotate(${((lt * 240) % 360).toFixed(1)})`);

      // Pak Bima (Tukang Servis AC on Ladder) Acting:
      // Phase 1 (13.69..15.42s): Facing Left (-1) repairing Outdoor AC with wrench ratcheting motion
      // Phase 2 (15.42..16.18s): Camera Jimmy Jib Outs -> He suddenly turns toward camera surprised (expr: 'curious'/gasp + "!" pop!)
      // Phase 3 (16.18..22.267s): Smiles happily & waves enthusiastically from the top of the ladder!
      const isTurnedToCam = lt >= 15.44;
      const uTurnFlip = easeInOutCubic(clamp01((lt - 15.38) / 0.22));
      const scaleXTech = lerp(-0.28, 0.28, uTurnFlip);
      const jumpSurpriseY = (lt >= 15.42 && lt <= 15.92) ? (-Math.sin(((lt - 15.42) / 0.50) * Math.PI) * 5.5) : 0;
      acTech10b.place.setAttribute('transform', `translate(52, ${(-84 + jumpSurpriseY).toFixed(2)}) scale(${scaleXTech.toFixed(4)}, 0.2800)`);

      // Surprise "!" Burst above & right of yellow technician cap (15.45..16.32s, 100% clear of face!)
      if (lt >= 15.44 && lt <= 16.38) {
        const uSurpIn = backOutC(clamp01((lt - 15.44) / 0.24), 1.45);
        const uSurpOut = 1.0 - easeInOutCubic(clamp01((lt - 16.12) / 0.24));
        const surpSc = Math.max(0, uSurpIn * uSurpOut);
        acSurpriseMark10b.setAttribute('opacity', clamp01(surpSc * 1.2).toFixed(3));
        acSurpriseMark10b.setAttribute('transform', `translate(82, ${(-214 + jumpSurpriseY).toFixed(2)}) scale(${surpSc.toFixed(3)})`);
      } else {
        acSurpriseMark10b.setAttribute('opacity', '0');
      }

      actDirChar(acTech10b, t, S, [
        { t: S + 13.7,  dur: 0,    pose: 'pointL' },
        { t: S + 15.45, dur: 0.35, pose: 'shrugQuestion' },
        { t: S + 16.05, dur: 0.55, pose: 'wave' }
      ], [
        { t: S + 13.7,  expr: 'focused' },
        { t: S + 15.44, dur: 0.20, expr: 'curious' },
        { t: S + 16.10, dur: 0.45, expr: 'happy' }
      ], {
        posture: isTurnedToCam ? 'nod' : 'leanIn',
        waveBaseArm: -84,
        waveBaseFore: -52,
        waveFreq: 4.10
      });

      // Wrench ratcheting motion during Phase 1 repair (13.69..15.42s)
      if (!isTurnedToCam && acTech10b.Larm && acTech10b.Lfore) {
        const rOsc = Math.sin(lt * 8.5);
        acTech10b.Larm.r  = 46.0 + rOsc * 8.0;
        acTech10b.Lfore.r = 28.0 - rOsc * 14.0;
        acTech10b.Larm.apply();
        acTech10b.Lfore.apply();
      }

      const pedDt = Math.max(0, lt - 13.69);

      const p1x = 185 + pedDt * 18.5;
      const cyc1 = (pedDt * 0.88 + 0.11) % 1.0;
      animateSideProfileActor(pedWalk1, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk1, cyc1, 1.0);
      pedWalk1.place.setAttribute('transform', `translate(${p1x.toFixed(2)}, 664.00) scale(0.25)`);
      if (pedWalk1.floorShadow) {
        pedWalk1.floorShadow.setAttribute('cx', p1x.toFixed(2));
        pedWalk1.floorShadow.setAttribute('cy', '664.5');
      }

      const p2x = 910 + pedDt * 17.5;
      const cyc2 = (pedDt * 0.84 + 0.42) % 1.0;
      animateSideProfileActor(pedWalk2, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk2, cyc2, 1.0);
      pedWalk2.place.setAttribute('transform', `translate(${p2x.toFixed(2)}, 664.00) scale(0.25)`);
      if (pedWalk2.floorShadow) {
        pedWalk2.floorShadow.setAttribute('cx', p2x.toFixed(2));
        pedWalk2.floorShadow.setAttribute('cy', '664.5');
      }

      const p3x = 1565 - pedDt * 20.0;
      const cyc3 = (pedDt * 0.90 + 0.64) % 1.0;
      animateSideProfileActor(pedWalk3, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk3, cyc3, 1.0);
      pedWalk3.place.setAttribute('transform', `translate(${p3x.toFixed(2)}, 664.00) scale(0.26)`);
      if (pedWalk3.floorShadow) {
        pedWalk3.floorShadow.setAttribute('cx', p3x.toFixed(2));
        pedWalk3.floorShadow.setAttribute('cy', '664.5');
      }

      if (lt < 16.95) {
        byePill.setAttribute('opacity', '0');
      } else {
        const uRise = easeOutCubic(clamp01((lt - 16.98) / 0.96));
        const uWipe = easeOutCubic(clamp01((lt - 17.02) / 0.88));
        const curByeY = lerp(256, 126, uRise);
        const curByeOp = clamp01((lt - 16.98) / 0.16);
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

      const uStroll = clamp01((lt - 15.42) / 6.85);
      const strollDx = lerp(-32, 34, uStroll);
      const strollDy = lerp(-6, 8, uStroll);
      const strollScDelta = lerp(-0.012, 0.016, uStroll);

      const t10x = 605 + strollDx;
      const t10y = 884 + strollDy;
      const t10sc = 0.56 + strollScDelta;
      tech10b.place.setAttribute('transform', `translate(${t10x.toFixed(2)}, ${t10y.toFixed(2)}) scale(${t10sc.toFixed(4)})`);
      if (tech10b.floorShadow) {
        tech10b.floorShadow.setAttribute('cx', t10x.toFixed(2));
        tech10b.floorShadow.setAttribute('cy', t10y.toFixed(2));
      }

      const n10x = 830 + strollDx;
      const n10y = 884 + strollDy;
      const n10sc = 0.58 + strollScDelta;
      nadia10b.place.setAttribute('transform', `translate(${n10x.toFixed(2)}, ${n10y.toFixed(2)}) scale(${n10sc.toFixed(4)})`);
      if (nadia10b.floorShadow) {
        nadia10b.floorShadow.setAttribute('cx', n10x.toFixed(2));
        nadia10b.floorShadow.setAttribute('cy', n10y.toFixed(2));
      }

      const r10x = 1055 + strollDx;
      const r10y = 884 + strollDy;
      const r10sc = 0.56 + strollScDelta;
      raka10b.place.setAttribute('transform', `translate(${r10x.toFixed(2)}, ${r10y.toFixed(2)}) scale(${r10sc.toFixed(4)})`);
      if (raka10b.floorShadow) {
        raka10b.floorShadow.setAttribute('cx', r10x.toFixed(2));
        raka10b.floorShadow.setAttribute('cy', r10y.toFixed(2));
      }

      const b10x = 1280 + strollDx;
      const b10y = 884 + strollDy;
      const b10sc = 0.56 + strollScDelta;
      boss10b.place.setAttribute('transform', `translate(${b10x.toFixed(2)}, ${b10y.toFixed(2)}) scale(${b10sc.toFixed(4)})`);
      if (boss10b.floorShadow) {
        boss10b.floorShadow.setAttribute('cx', b10x.toFixed(2));
        boss10b.floorShadow.setAttribute('cy', b10y.toFixed(2));
      }

      const spkFarewell = lt >= 17.20 && lt <= 18.65;
      const slowWalkOpts = {
        walkEnv: 0.86,
        walkFreq: 3.55,
        strideDeg: 21,
        walkCounterArmL: true
      };

      actDirChar(tech10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.6, dur: 1.00, pose: 'wave' }
      ], 'relieved', {
        ...slowWalkOpts,
        waveBaseArm: -90,
        waveBaseFore: -44,
        waveFreq: 3.50,
        counterArmBase: 16.0,
        counterForeBase: -18.0
      });

      actDirChar(nadia10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentBoth' },
        { t: S + 15.5, dur: 1.00, pose: 'wave' }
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

      actDirChar(raka10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.6, dur: 1.00, pose: 'wave' }
      ], 'warmSmile', {
        ...slowWalkOpts,
        waveBaseArm: -70,
        waveBaseFore: -66,
        waveFreq: 3.60,
        counterArmBase: 15.0,
        counterForeBase: -24.0
      });

      actDirChar(boss10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.7, dur: 1.00, pose: 'wave' }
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
   - Matches TC-002 Level 3 Golden Standard: ZERO mid-scene camera resets in KEYS!
============================================================================ */
const CUSTOM_TRANS_MODES = {
  1: 'cameraCraneUpAtrium',
  2: 'cameraTiltDownDesk',
  3: 'diagonalGlassSashWipe',
  4: 'cameraCraneUpAtrium',
  5: 'signalConduitWipeRight',
  6: 'compassIrisExpand',
  7: 'harborLockGateWipeLeft',
  8: 'authorityGoldSplit',
  9: 'parchmentChartDive'
};

const KEYS = {
  b01_keluhan_kabur_empat_langkah: [
    [0.0,  960, 540, 1.00],
    [24.3, 960, 540, 1.00]
  ],
  b02_analogi_ac_lima_pertanyaan: [
    [0.0,  960, 540, 1.00],
    [22.0, 960, 540, 1.00]
  ],
  b03_langkah1_gali_percakapan_tim: [
    [0.0,  960, 520, 1.00],
    [20.5, 960, 518, 1.02]
  ],
  b04_kasus_pusat_bantuan_nusanet: [
    [0.0,  960, 520, 1.00],
    [11.6, 960, 518, 1.02]
  ],
  b05_langkah2_pilah_gejala_isu_kebutuhan: [
    [0.0,  960, 520, 1.00],
    [19.2, 960, 518, 1.02]
  ],
  b06_salin_manual_dua_sistem_ti: [
    [0.0,  960, 520, 1.00],
    [13.8, 960, 518, 1.02]
  ],
  b07_langkah3_kerangka_baku_80persen: [
    [0.0,  960, 540, 1.00],
    [25.9, 960, 540, 1.00]
  ],
  b08_langkah4_checklist_tinjauan: [
    [0.0,  960, 520, 1.00],
    [17.3, 960, 518, 1.02]
  ],
  b09_tinjauan_atasan_pembagian_peran: [
    [0.0,  960, 520, 1.00],
    [17.3, 960, 518, 1.02]
  ],
  b10_rumah_kebutuhan_dan_penutup: [
    [0.0,  960, 520, 1.00],
    [22.3, 960, 518, 1.02]
  ]
};
