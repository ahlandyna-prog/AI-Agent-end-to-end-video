/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU3 2D ANIMATION SOGTM STYLE ENGINE (SC01 .. SC10)
   - Exact Character Proportions & Rig of TC002_L3_KB1_LU3 (mkInsightChar / mkKurzChar /
     mkKurzSeatedActor: 192px legs, 144px torso, 66+58+26px seamless arms, 5-finger hands,
     native Lthigh/Rthigh hip sockets at sx=-33/+33 tucked 49px inside torso hem -> 0% body/leg separation!)
   - 100% Locked Head Scale 0.255 (#tpl-boy/girl-normal ONLY — 0.0px sudden head growth!)
   - 100% Pure Easy-Ease (easeInOutCubic ease-in / ease-out) on ALL character poses,
     walks (sub-pixel .toFixed(2) translation + contrapposto arm/leg ramp), props, text capsules,
     mechanical metaphors, camera moves, & transitions
   - 1:1 Verbatim Female VO Sync (221.07s / 6,632 frames @ 30fps)
   - 0% Stroke on Characters & Solid Capsules, 0% Overlap, y < 850 LMS Safe Area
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

// 1. Inject TC002_L3_KB1_LU3 Atmospheric Gradients, Practical Halos & sRGB Blur Filters into #masterDefs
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
  addLinGrad('kkSkyLab', '0', '0', '0', '1', [
    ['0%', '#0F2840'],
    ['50%', '#1B4666'],
    ['100%', '#2B6B88']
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
  addLinGrad('kkFloorLab', '0', '0', '0', '1', [
    ['0%', '#173C59'],
    ['38%', '#0F2940'],
    ['100%', '#081728']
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
    ['0%', '#00F0FF', 0.44],
    ['52%', '#22A6B3', 0.16],
    ['100%', '#081029', 0]
  ]);
  addRadGrad('kkHaloGold', '50%', '50%', '50%', [
    ['0%', '#FFE082', 0.50],
    ['50%', '#FF9F1C', 0.18],
    ['100%', '#101B42', 0]
  ]);
  addRadGrad('kkHaloCoral', '50%', '50%', '50%', [
    ['0%', '#FF5D7A', 0.46],
    ['52%', '#9E1946', 0.18],
    ['100%', '#140B29', 0]
  ]);
  addRadGrad('kkHaloMint', '50%', '50%', '50%', [
    ['0%', '#2ED598', 0.44],
    ['55%', '#178F68', 0.16],
    ['100%', '#081029', 0]
  ]);

  const bloom = N('filter', {
    id: 'kkSoftBloom', x: '-40%', y: '-40%', width: '180%', height: '180%',
    'color-interpolation-filters': 'sRGB'
  }, defs);
  N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '4.5', result: 'b' }, bloom);
  const mg = N('feMerge', {}, bloom);
  N('feMergeNode', { in: 'b' }, mg);
  N('feMergeNode', { in: 'SourceGraphic' }, mg);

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

// 2. Math & Color Helpers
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

function mkTrackMatte(defsParent, clipId, x, y, w, h, rx = 18, hostParent = null) {
  const cp = N('clipPath', { id: clipId }, defsParent);
  N('rect', { x: String(x), y: String(y), width: String(w), height: String(h), rx: String(rx) }, cp);
  const matteG = hostParent ? G({ 'clip-path': 'url(#' + clipId + ')', 'data-is-char': '1' }, hostParent) : null;
  return { clipPathEl: cp, matteG, bounds: { x, y, w, h, rx } };
}

// 3. Pure Easy-Ease (easeInOutCubic) Prop & Solid Text Capsule Animators (ZERO Overshoot Snap, ZERO Skew!)
function animateEasyProp(el, baseX, baseY, t0, opts = {}) {
  const dx0 = opts.dx !== undefined ? opts.dx : 0;
  const dy0 = opts.dy !== undefined ? opts.dy : (opts.dropH !== undefined ? -Math.min(36, opts.dropH * 0.45) : 22);
  const dur = opts.dur || 0.56;
  const tExit = opts.tExit || null;
  const sc0 = opts.scale || 1.0;
  el.setAttribute('data-self-tf', '1');
  ANIM((t) => {
    if (t < t0) { el.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.40) { el.setAttribute('opacity', '0'); return; }
    const uIn = easeInOutCubic(clamp01((t - t0) / dur));
    const uOut = tExit ? easeInOutCubic(clamp01((t - tExit) / 0.36)) : 0;
    const idleDy = (uIn >= 1 && opts.idleBob) ? Math.sin(t * 1.9 + baseX * 0.01) * 2.2 : 0;
    const tx = baseX + dx0 * (1 - uIn);
    const ty = baseY + dy0 * (1 - uIn) + idleDy - uOut * 12;
    const sc = sc0 * lerp(0.94, 1.00, uIn) * lerp(1.00, 0.94, uOut);
    const op = easeInOutCubic(clamp01((t - t0) / (dur * 0.72))) * (1 - uOut);
    el.setAttribute('opacity', op.toFixed(3));
    el.setAttribute('transform', 'translate(' + tx.toFixed(1) + ',' + ty.toFixed(1) + ') scale(' + sc.toFixed(4) + ')');
  });
  return el;
}
const animateSquashBounceProp = animateEasyProp;

function drawSolidPill(parent, x, y, textStr, bgCol, txtCol, t0, opts = {}) {
  const fontSize = opts.size || 20;
  const h = opts.h || Math.round(fontSize * 2.30);
  const padX = opts.padX || 26;
  const iconType = opts.icon || null;
  const extraIconW = iconType ? 36 : 0;
  const w = opts.w || Math.max(126, Math.round(textStr.length * (fontSize * 0.61) + padX * 2 + extraIconW));
  const rx = opts.rx !== undefined ? opts.rx : Math.round(h * 0.46);
  const tExit = opts.tExit || null;
  const dur = opts.dur || 0.50;

  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const cardG = G({}, wrap);
  R(-w / 2, -h / 2, w, h, bgCol, rx, cardG, { filter: 'url(#propRimShadow)' });
  const textX = iconType ? -16 : 0;
  TX(textX, Math.round(fontSize * 0.35), textStr, fontSize, txtCol, cardG, {
    weight: 600,
    'letter-spacing': opts.allCaps ? '0.065em' : '0.038em'
  });

  if (iconType === 'check') {
    drawAnimCheck(cardG, w / 2 - 25, 0, t0 + 0.18, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (iconType === 'cross') {
    drawAnimCross(cardG, w / 2 - 25, 0, t0 + 0.18, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }

  ANIM((t) => {
    if (t < t0) { wrap.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.38) { wrap.setAttribute('opacity', '0'); return; }
    const uIn = easeInOutCubic(clamp01((t - t0) / dur));
    const uOut = tExit ? easeInOutCubic(clamp01((t - tExit) / 0.34)) : 0;
    const op = easeInOutCubic(clamp01((t - t0) / (dur * 0.78))) * (1 - uOut);
    const U = lerp(0.93, 1.00, uIn) * lerp(1.00, 0.94, uOut);
    const liftY = (1 - uIn) * 16 - uOut * 10;
    wrap.setAttribute('opacity', op.toFixed(3));
    wrap.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + (y + liftY).toFixed(1) + ') scale(' + Math.max(0.01, U).toFixed(4) + ')');
  });
  return wrap;
}

function drawKineticStat(parent, x, y, targetVal, suffix, labelStr, numCol, pillBg, t0, opts = {}) {
  const numSize = opts.numSize || 50;
  const countDur = opts.countDur || 0.78;
  const tExit = opts.tExit || null;
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const numEl = TX(0, 0, '0' + suffix, numSize, numCol, wrap, {
    weight: 600,
    'letter-spacing': '0.036em'
  });
  if (labelStr) {
    drawSolidPill(wrap, 0, 44, labelStr, pillBg || KK.NAVY_CARD, KK.WHITE_PURE, t0 + 0.14, {
      size: opts.labelSize || 17,
      icon: opts.icon || null,
      tExit
    });
  }
  ANIM((t) => {
    if (t < t0) { wrap.setAttribute('opacity', '0'); return; }
    if (tExit && t > tExit + 0.36) { wrap.setAttribute('opacity', '0'); return; }
    const uIn = easeInOutCubic(clamp01((t - t0) / 0.46));
    const uOut = tExit ? easeInOutCubic(clamp01((t - tExit) / 0.32)) : 0;
    const cU = easeInOutCubic(clamp01((t - t0) / countDur));
    const curVal = Math.round(targetVal * cU);
    numEl.textContent = (opts.prefix || '') + curVal + suffix;
    const U = lerp(0.93, 1.00, uIn) * lerp(1.00, 0.94, uOut);
    wrap.setAttribute('opacity', (uIn * (1 - uOut)).toFixed(3));
    wrap.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(' + Math.max(0.01, U).toFixed(4) + ')');
  });
  return wrap;
}

// 4. Subtle Atmospheric Effects & Lighting (Smooth Easy-Ease, Zero Harsh Flash)
function fxSteamWisps(parent, x, y, tStart, tEnd, col = 'rgba(232,250,255,0.62)', sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const wisps = [-14, 0, 14].map((ox, idx) => {
    const p = PA('M 0 0 C -8 -16 8 -32 0 -48 C -6 -62 6 -74 0 -86', 'none', g, {
      'data-keep-facial-detail': '1', stroke: col, 'stroke-width': 4.4, 'stroke-linecap': 'round'
    });
    return { p, ox, phase: idx * 0.36 };
  });
  ANIM((t) => {
    if (t < tStart || (tEnd && t > tEnd)) { g.setAttribute('opacity', '0'); return; }
    const env = easeInOutCubic(clamp01((t - tStart) / 0.45)) * (tEnd ? easeInOutCubic(clamp01((tEnd - t) / 0.45)) : 1);
    g.setAttribute('opacity', env.toFixed(3));
    for (const w of wisps) {
      const cyc = (t * 0.85 + w.phase) % 1;
      const lift = -cyc * 40;
      const sway = Math.sin((t * 2.8) + w.phase * 5) * 4.5;
      const wOp = Math.sin(cyc * Math.PI);
      w.p.setAttribute('opacity', wOp.toFixed(2));
      w.p.setAttribute('transform', 'translate(' + (w.ox + sway).toFixed(1) + ',' + lift.toFixed(1) + ')');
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
    const r = 2.2 + (i % 4) * 1.2;
    const c = CI(bx, by, r, i % 2 === 0 ? colA : colB, g, { opacity: '0.26' });
    motes.push({ c, bx, by, sp: 0.65 + (i % 5) * 0.18, ph: i * 1.17 });
  }
  ANIM((t) => {
    for (const m of motes) {
      const dx = Math.sin(t * m.sp + m.ph) * 16;
      const dy = Math.cos(t * m.sp * 0.8 + m.ph) * 12;
      const op = 0.14 + 0.20 * (0.5 + 0.5 * Math.sin(t * 1.5 + m.ph));
      m.c.setAttribute('cx', (m.bx + dx).toFixed(1));
      m.c.setAttribute('cy', (m.by + dy).toFixed(1));
      m.c.setAttribute('opacity', op.toFixed(2));
    }
  });
  return g;
}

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
    opacity: String(kfs[0].op !== undefined ? kfs[0].op : 0.38),
    'data-is-char': '1',
    'pointer-events': 'none'
  });
  ANIM((t) => {
    const lt = Math.max(0, t - stageStartT);
    let x = kfs[0].x, y = kfs[0].y;
    let rx = kfs[0].rx || 260, ry = kfs[0].ry || 180;
    let op = kfs[0].op !== undefined ? kfs[0].op : 0.38;
    let grad = kfs[0].grad || 'url(#kkHaloCyan)';
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (lt >= a.lt && lt <= b.lt) {
        const u = easeInOutCubic((lt - a.lt) / Math.max(0.05, b.lt - a.lt));
        x = lerp(a.x, b.x, u);
        y = lerp(a.y, b.y, u);
        rx = lerp(a.rx || 260, b.rx || 260, u);
        ry = lerp(a.ry || 180, b.ry || 180, u);
        op = lerp(a.op !== undefined ? a.op : 0.38, b.op !== undefined ? b.op : 0.38, u);
        grad = u < 0.5 ? (a.grad || grad) : (b.grad || grad);
        break;
      } else if (lt > b.lt) {
        x = b.x; y = b.y;
        rx = b.rx || 260; ry = b.ry || 180;
        op = b.op !== undefined ? b.op : 0.38;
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

// 5. Authentic TC002_L3_KB1_LU3 Lineless Character Rig Helpers (0% Stroke, 0.255 Locked Head, 100% Unified Body & Legs!)
function stripAllStrokes(el) {
  if (!el) return;
  el.querySelectorAll('rect, circle, ellipse, path, line, polyline, polygon').forEach((n) => {
    if (n.closest && n.closest('[data-keep-facial-detail="1"]')) return;
    n.removeAttribute('stroke');
    n.removeAttribute('stroke-width');
  });
}

function findFirstArmInTorso(charObj, tEl) {
  const candidates = [
    charObj.Rarm && charObj.Rarm.el,
    charObj.Larm && charObj.Larm.el,
    charObj.head && charObj.head.el
  ].filter((n) => n && n.parentNode === tEl);
  if (!candidates.length) return null;
  const children = Array.from(tEl.children);
  candidates.sort((a, b) => children.indexOf(a) - children.indexOf(b));
  return candidates[0];
}

function findGarmentInsertRef(charObj, tEl) {
  if (!charObj.__isSeated && charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl) {
    return charObj.Larm.el;
  }
  if (!charObj.__isSeated && charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) {
    return charObj.head.el;
  }
  return findFirstArmInTorso(charObj, tEl);
}

// Mas Joko / Raka's Signature TC002_L3_KB1_LU3 Teal/Amber/Gold Jacket (Safe for both Standing & Seated rigs — NEVER covers front arms!)
function applyAlpineJacket(charObj, withPack = false) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const jacketFrontG = G({}, null);
  const firstArmOrHead = charObj.__isSeated
    ? findFirstArmInTorso(charObj, tEl)
    : ((charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
        ? charObj.Larm.el
        : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null));
  if (firstArmOrHead) {
    tEl.insertBefore(jacketFrontG, firstArmOrHead);
  } else {
    tEl.appendChild(jacketFrontG);
  }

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
    if (idx === 1 && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.parentNode === forePart.el) {
      const cuffBand = R(-18, 42, 36, 9, KK.GOLD_WARM, 4, null);
      forePart.el.insertBefore(cuffBand, charObj.Lhand.el);
    }
  });
  return jacketFrontG;
}

function applyDoctorCoat(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const coatG = G({}, null);
  const firstArmOrHead = findGarmentInsertRef(charObj, tEl);
  if (firstArmOrHead) {
    tEl.insertBefore(coatG, firstArmOrHead);
  } else {
    tEl.appendChild(coatG);
  }
  PA('M -28 -144 L 28 -144 L 26 12 L -26 12 Z', '#228B99', coatG);
  PA('M -18 -144 L 0 -114 L 18 -144 Z', '#176975', coatG);
  PA('M -18 -144 L -47 -144 C -59 -136 -63 -96 -68 -38 L -71 14 L -15 14 L -15 -86 Z', '#EAF4FA', coatG);
  PA('M 18 -144 L 47 -144 C 59 -136 63 -96 68 -38 L 71 14 L 15 14 L 15 -86 Z', '#EAF4FA', coatG);
  PA('M -18 -144 L -36 -108 L -24 -98 L -15 -68 Z', '#D3E5F2', coatG);
  PA('M 18 -144 L 36 -108 L 24 -98 L 15 -68 Z', '#D3E5F2', coatG);
  const stethG = G({ 'data-keep-facial-detail': '1' }, coatG);
  PA('M -24 -138 C -30 -96 -14 -74 0 -74 C 14 -74 30 -96 24 -138', 'none', stethG, {
    stroke: '#1F2855', 'stroke-width': '5.2', 'stroke-linecap': 'round'
  });
  PA('M 0 -74 L 0 -52', 'none', stethG, {
    stroke: '#1F2855', 'stroke-width': '4.6', 'stroke-linecap': 'round'
  });
  CI(0, -48, 9.5, KK.TEAL_BRIGHT, coatG);
  CI(0, -48, 4.5, KK.WHITE_PURE, coatG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#D4E4F0' : '#EAF4FA';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if ((charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) ||
          (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p))) return;
      p.setAttribute('fill', col);
    });
  });
  return coatG;
}

// Bu Wulan / Specialist Tunic + Lanyard ID (Exact TC002_L3_KB1_LU3 Proportions, 0% Stroke!)
function applyLabTechTunic(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const tunicG = G({}, null);
  const firstArmOrHead = findGarmentInsertRef(charObj, tEl);
  if (firstArmOrHead) {
    tEl.insertBefore(tunicG, firstArmOrHead);
  } else {
    tEl.appendChild(tunicG);
  }
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#1D7F8F', tunicG);
  PA('M -20 -144 L 0 -112 L 20 -144 Z', '#EAF6FA', tunicG);
  PA('M -24 -144 L 0 -106 L 24 -144 L 18 -144 L 0 -114 L -18 -144 Z', '#135B68', tunicG);
  const badgeG = G({ 'data-keep-facial-detail': '1' }, tunicG);
  PA('M -15 -142 L -2 -82 L 15 -142', 'none', badgeG, {
    stroke: KK.CYAN_NEON, 'stroke-width': '3.2', 'stroke-linecap': 'round'
  });
  R(-13, -84, 26, 34, '#F2FAFD', 5, tunicG);
  R(-13, -84, 26, 9, KK.MINT_DEEP, 4, tunicG);
  CI(0, -67, 4.5, '#1F2855', tunicG);
  R(-7, -58, 14, 4, '#228B99', 2, tunicG);
  R(20, -96, 22, 24, '#156472', 5, tunicG);
  R(26, -103, 5, 10, KK.GOLD_WARM, 2.5, tunicG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#166673' : '#218D9E';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if ((charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) ||
          (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p))) return;
      p.setAttribute('fill', col);
    });
  });
  return tunicG;
}

// Pegawai Kantoran Dress Shirt + Navy Tie & Vest (Exact TC002_L3_KB1_LU3 Proportions, 0% Stroke!)
function applyOfficeWorkerAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const offG = G({}, null);
  const firstArmOrHead = findFirstArmInTorso(charObj, tEl);
  if (firstArmOrHead) {
    tEl.insertBefore(offG, firstArmOrHead);
  } else {
    tEl.appendChild(offG);
  }
  PA('M -45 -143 C -57 -135 -61 -96 -64 -42 L -67 10 C -30 16 30 16 67 10 L 62 -42 C 59 -96 55 -135 44 -143 Z', '#2C4D7E', offG);
  PA('M -22 -144 L 0 -92 L 22 -144 Z', '#F4F9FD', offG);
  PA('M -6 -138 L 6 -138 L 9 -96 L 0 -84 L -9 -96 Z', '#172C54', offG);
  PA('M -24 -144 L -10 -122 L -2 -134 Z', '#DCE9F5', offG);
  PA('M 24 -144 L 10 -122 L 2 -134 Z', '#DCE9F5', offG);
  R(18, -88, 22, 6, '#DCE9F5', 3, offG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#D4E4F2' : '#EAF3FA';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if ((charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) ||
          (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p))) return;
      p.setAttribute('fill', col);
    });
  });
  return offG;
}

// Senior Team Lead Nadia: Royal Navy Cardigan/Blazer (#1D356B) + Cyan Collar (#5CE1E6) (100% TC002_L3_KB1_LU3 Proportions, distinct from Rani's Teal Cardigan!)
function applyNadiaTeamLeadAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const nadG = G({}, null);
  const firstArmOrHead = findGarmentInsertRef(charObj, tEl);
  if (firstArmOrHead) {
    tEl.insertBefore(nadG, firstArmOrHead);
  } else {
    tEl.appendChild(nadG);
  }
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#1D356B', nadG);
  PA('M -22 -144 L 0 -104 L 22 -144 Z', '#F4FAFD', nadG);
  PA('M -26 -144 L 0 -98 L 26 -144 L 18 -144 L 0 -106 L -18 -144 Z', '#5CE1E6', nadG);
  R(18, -96, 22, 7, KK.GOLD_WARM, 3.5, nadG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#152852' : '#264587';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if ((charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) ||
          (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p))) return;
      p.setAttribute('fill', col);
    });
  });
  return nadG;
}

function resolveLu3BaseRole(role) {
  if (role === 'rani' || role === 'nadia' || role === 'wulan' || role === 'lab_tech') return 'nadia';
  if (role === 'darma' || role === 'stakeholder' || role === 'atasan') return 'stakeholder';
  if (role === 'joko' || role === 'raka') return 'raka';
  if (role === 'doctor' || role === 'office_worker' || role === 'staff_manual') return 'analyst_m';
  return role;
}

function applyLu3RoleGarment(ch, role, opts = {}) {
  if (!ch) return;
  if ((role === 'raka' || role === 'joko') && !opts.skipAutoAlpine) {
    applyAlpineJacket(ch, false);
  } else if (role === 'doctor') {
    applyDoctorCoat(ch);
  } else if (role === 'lab_tech' || role === 'wulan') {
    applyLabTechTunic(ch);
  } else if (role === 'office_worker' || role === 'staff_manual') {
    applyOfficeWorkerAttire(ch);
  } else if (role === 'nadia') {
    applyNadiaTeamLeadAttire(ch);
  }
  // Note: role === 'rani' keeps mkInsightChar's native 'nadia' teal cardigan (#228B99) + #F9FCFE shirt + #364B88 glasses!
  // Note: role === 'darma' keeps mkInsightChar's native 'stakeholder' navy executive suit (#283B72) + #FFD166 gold tie!
}

function mkKurzChar(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const actualRole = resolveLu3BaseRole(role);
  const defaultGlasses = (role === 'rani' || role === 'darma' || role === 'raka' || role === 'doctor');
  const ch = mkInsightChar(parent, x, y, sc, actualRole, facing, {
    withTablet: !!opts.withTablet,
    withClipboard: !!opts.withClipboard,
    withPhone: !!opts.withPhone,
    glasses: opts.glasses !== undefined ? opts.glasses : defaultGlasses,
    ...opts
  });
  if (!ch || !ch.place) return ch;
  ch.__role = (role === 'rani') ? 'rani' : role;
  stripAllStrokes(ch.place);

  applyLu3RoleGarment(ch, role, opts);

  // Strictly lock head to 0.255 'normal' template at creation!
  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  if (ch.head && ch.head.el) {
    const sweatG = G({ opacity: '0', transform: 'translate(44, -92)' }, ch.head.el);
    PA('M 0 -14 C 8 -2 10 8 0 13 C -10 8 -8 -2 0 -14 Z', KK.CYAN_NEON, sweatG);
    CI(-2.5, 3, 2.5, KK.WHITE_PURE, sweatG, { opacity: '0.72' });
    ch.__sweatG = sweatG;
  }
  return ch;
}

function mkKurzSeatedActor(parent, seatX, floorY, sc, role = 'raka', facing = 1, opts = {}) {
  const actualRole = resolveLu3BaseRole(role);
  const defaultGlasses = (role === 'rani' || role === 'darma' || role === 'raka' || role === 'doctor');
  const unit = mkSeatedWorkstationActor(parent, seatX, floorY, sc, actualRole, facing, {
    glasses: opts.glasses !== undefined ? opts.glasses : defaultGlasses,
    ...opts
  });
  if (unit && unit.ch) {
    unit.ch.__role = (role === 'rani') ? 'rani' : role;
    applyLu3RoleGarment(unit.ch, role, opts);
    if (unit.ch.faces) {
      for (const k in unit.ch.faces) {
        unit.ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
      }
    }
    if (unit.ch.head && unit.ch.head.el) {
      const sweatG = G({ opacity: '0', transform: 'translate(44, -92)' }, unit.ch.head.el);
      PA('M 0 -14 C 8 -2 10 8 0 13 C -10 8 -8 -2 0 -14 Z', KK.CYAN_NEON, sweatG);
      CI(-2.5, 3, 2.5, KK.WHITE_PURE, sweatG, { opacity: '0.72' });
      unit.ch.__sweatG = sweatG;
    }
  }
  if (unit && unit.unitG) stripAllStrokes(unit.unitG);
  return unit;
}

// Attach Inspection Magnifying Glass directly INSIDE character's hand & promote holding arm ABOVE head/hair (Topmost Z-Order, Rule 6 — ZERO floating prop!)
function attachMagnifierProp(ch, side = 'L') {
  const handObj = side === 'L' ? (ch && ch.Lhand) : (ch && ch.Rhand);
  if (!handObj || !handObj.el) return null;
  const armObj = side === 'L' ? (ch && ch.Larm) : (ch && ch.Rarm);
  if (armObj && armObj.el && ch.torso && ch.torso.el && armObj.el.parentNode === ch.torso.el) {
    ch.torso.el.appendChild(armObj.el);
  }
  const mg = G({ transform: 'translate(2, 6) rotate(' + (side === 'L' ? '-125' : '125') + ')', 'data-keep-facial-detail': '1' }, handObj.el);
  R(-5.5, -26, 11, 42, KK.WOOD_WARM, 5.5, mg);
  R(-7, -29, 14, 9, KK.GOLD_WARM, 3.5, mg);
  CI(0, -66, 37, 'rgba(92, 225, 230, 0.22)', mg, { 'data-mag-lens': '1', stroke: KK.CYAN_NEON, 'stroke-width': '7.0' });
  CI(0, -66, 30, 'none', mg, { stroke: '#FFFFFF', 'stroke-width': '2.0', opacity: '0.45' });
  PA('M -18 -79 Q -7 -90 10 -80', 'none', mg, { stroke: '#FFFFFF', 'stroke-width': '3.6', 'stroke-linecap': 'round', opacity: '0.82' });
  R(-8.5, -15, 15, 6.8, '#FDFEFE', 3.4, mg);
  R(-8.5, -6.5, 15, 6.8, '#FDFEFE', 3.4, mg);
  R(-7.5, 2, 14, 6.4, '#FDFEFE', 3.2, mg);
  ch.__magnifierG = mg;
  return mg;
}

// Consistent 0.255 head scale: NEVER switch away from 'normal' head template!
function setCharMoodFace(ch, mood = 'normal') {
  if (!ch) return;
  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  if (mood === 'sad' || mood === 'angry') {
    ch.__mouthGesture = { mode: 'frown', amt: 0.82 };
  } else if (mood === 'surprised') {
    ch.__mouthGesture = { mode: 'gasp', amt: 0.82 };
  } else {
    ch.__mouthGesture = null;
  }
}

// Sub-Pixel Precision Character Placement (Overrides integer Math.round snapping for silky-smooth Easy-Ease motion!)
function setCharPosAndOpacity(ch, x, y, op = 1, customScale) {
  if (!ch) return;
  if (typeof x === 'number') ch.baseX = x;
  if (typeof y === 'number') ch.baseY = y;
  if (typeof customScale === 'number') ch.scale = +customScale.toFixed(4);
  const opStr = clamp01(op).toFixed(3);
  if (ch.unitG) {
    ch.unitG.setAttribute('opacity', opStr);
  }
  if (ch.place) {
    ch.place.setAttribute('transform', 'translate(' + ch.baseX.toFixed(2) + ',' + ch.baseY.toFixed(2) + ') scale(' + ch.scale + ')');
    ch.place.setAttribute('opacity', opStr);
  }
  if (ch.root && ch.root.el) ch.root.el.setAttribute('opacity', opStr);
  if (ch.backHalo) {
    ch.backHalo.setAttribute('opacity', opStr);
    ch.backHalo.setAttribute('cx', ch.baseX.toFixed(2));
    ch.backHalo.setAttribute('cy', (ch.baseY - 210 * ch.scale).toFixed(2));
  }
  if (ch.floorShadow) {
    ch.floorShadow.setAttribute('opacity', (0.88 * clamp01(op)).toFixed(3));
    ch.floorShadow.setAttribute('cx', ch.baseX.toFixed(2));
    ch.floorShadow.setAttribute('cy', (ch.baseY + 7).toFixed(2));
  }
}

// Pure Easy-Ease Walk Segment: Smooth sub-pixel easeInOutCubic translation, contrapposto leg/arm swing ramp, AND seamless upper-body pose blend!
function animateCharWalkSegment(ch, t, x0, x1, yFloor, sc, tStart, walkDur, poseBefore, poseAfter, isSpeaking, stageStartT) {
  if (!ch) return;
  const poseList = (poseBefore === poseAfter)
    ? [{ t: stageStartT, dur: 0, pose: poseBefore }]
    : [
        { t: stageStartT, dur: 0, pose: poseBefore },
        { t: tStart + walkDur * 0.14, dur: Math.max(0.65, walkDur * 0.72), pose: poseAfter }
      ];

  if (t <= tStart) {
    setCharPosAndOpacity(ch, x0, yFloor, 1, sc);
    animateSceneActor(ch, t, poseList, isSpeaking, stageStartT);
  } else if (t < tStart + walkDur) {
    const dt = t - tStart;
    const rem = (tStart + walkDur) - t;
    const ramp = Math.min(0.44, walkDur * 0.32);
    const walkEnv = easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01(rem / ramp));
    const u = easeInOutCubic(clamp01(dt / walkDur));
    const curX = lerp(x0, x1, u);
    const stridePh = dt * 6.8;
    const cyc = Math.sin(stridePh);
    const cycCos = Math.cos(stridePh);
    const bounceY = -Math.abs(cyc) * 5.6 * walkEnv;
    setCharPosAndOpacity(ch, curX, yFloor + bounceY, 1, sc);
    animateSceneActor(ch, t, poseList, isSpeaking, stageStartT);
    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
      const sw = cyc * 18.0 * walkEnv;
      ch.Lthigh.r = lerp(ch.Lthigh.r || -2.0, sw, walkEnv); ch.Lthigh.apply();
      ch.Rthigh.r = lerp(ch.Rthigh.r ||  2.0, -sw, walkEnv); ch.Rthigh.apply();
      ch.Lshin.r  = lerp(ch.Lshin.r  ||  1.2, Math.max(0, -cycCos) * 20.0 * walkEnv, walkEnv); ch.Lshin.apply();
      ch.Rshin.r  = lerp(ch.Rshin.r  || -1.2, Math.max(0,  cycCos) * 20.0 * walkEnv, walkEnv); ch.Rshin.apply();
      if (ch.Lfoot) { ch.Lfoot.r = -(ch.Lthigh.r + ch.Lshin.r) * 0.32; ch.Lfoot.apply(); }
      if (ch.Rfoot) { ch.Rfoot.r = -(ch.Rthigh.r + ch.Rshin.r) * 0.32; ch.Rfoot.apply(); }
    }
    if (ch.Larm && ch.Rarm && ch.Lfore && ch.Rfore && !ch.__holdsPhoneR && !ch.__holdsPhoneShowL && !ch.__holdsPhoneShowR) {
      const armLag = Math.sin(stridePh - 0.22);
      ch.Larm.r  = lerp(ch.Larm.r,  16 - cyc * 15.0, walkEnv * 0.82); ch.Larm.apply();
      ch.Lfore.r = lerp(ch.Lfore.r, -14 + armLag * 9.0, walkEnv * 0.82); ch.Lfore.apply();
      ch.Rarm.r  = lerp(ch.Rarm.r, -16 + cyc * 15.0, walkEnv * 0.82); ch.Rarm.apply();
      ch.Rfore.r = lerp(ch.Rfore.r,  14 - armLag * 9.0, walkEnv * 0.82); ch.Rfore.apply();
    }
  } else {
    setCharPosAndOpacity(ch, x1, yFloor, 1, sc);
    animateSceneActor(ch, t, poseList, isSpeaking, stageStartT);
  }
}

function drawEnvTable(parent, x, floorY, w = 280, h = 136, topCol = KK.WOOD_WARM, bodyCol = KK.SLATE_DESK) {
  const g = G({ transform: 'translate(' + x + ',' + (floorY - h) + ')', 'data-is-char': '1' }, parent);
  const hw = w / 2;
  EL(0, h, hw * 0.92, 10, 'rgba(6,12,28,0.32)', g);
  R(-hw + 20, 18, 18, h - 18, '#0F1B3D', 5, g);
  R(hw - 38, 18, 18, h - 18, '#0F1B3D', 5, g);
  R(-hw + 32, 22, w - 64, h - 48, bodyCol, 12, g);
  R(-hw, 0, w, 22, topCol, 9, g);
  R(-hw + 8, 4, w - 16, 5, 'rgba(255,255,255,0.16)', 3, g);
  return { g, topY: floorY - h };
}

function drawCoffeeMugProp(parent, x, y, mugCol = KK.AMBER_HOT, tStart = 0, tEnd = 999) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', 'data-is-char': '1' }, parent);
  EL(0, 2, 18, 4, 'rgba(6,12,28,0.26)', g);
  R(-13, -28, 26, 28, mugCol, 6, g);
  R(10, -22, 9, 14, mugCol, 4, g);
  R(12, -19, 5, 8, KK.NAVY_DEEP, 2, g);
  R(-11, -26, 22, 4, '#FFF3D6', 2, g);
  fxSteamWisps(parent, x, y - 30, tStart, tEnd, 'rgba(255,244,214,0.58)', 0.52);
  return g;
}

function drawStackOfFolders(parent, x, y, count = 3, colA = KK.TEAL_BRIGHT, colB = KK.GOLD_WARM) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', 'data-is-char': '1' }, parent);
  for (let i = 0; i < count; i++) {
    const oy = -i * 15;
    const ox = ((i % 3) - 1) * 4;
    R(-48 + ox, oy - 14, 96, 14, i % 2 === 0 ? colA : colB, 4, g);
    R(-34 + ox, oy - 11, 52, 3.5, '#FFF8E8', 1.5, g);
  }
  return g;
}

// Reusable 7-Block One-Page Interaction Plan Charter (1 Halaman · 0% Text Overflow · Smooth Easy-Ease Highlights!)
function buildOnePageCharter(parent, x, y, sc = 1.0, opts = {}) {
  const defs = document.getElementById('masterDefs');
  const uid = 'charter_' + Math.random().toString(36).slice(2, 8);
  const wrap = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1', 'data-self-tf': '1' }, parent);
  const w = 650, h = 510;
  R(-w / 2, -h / 2, w, h, KK.CREAM_WARM, 22, wrap, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 58, KK.NAVY_CARD, 22, wrap);
  R(-w / 2, -h / 2 + 34, w, 24, KK.NAVY_CARD, 0, wrap);
  CI(-w / 2 + 34, -h / 2 + 29, 10, KK.GOLD_WARM, wrap);
  TX(0, -h / 2 + 36, opts.title || 'RENCANA INTERAKSI · 1 HALAMAN', 19, KK.WHITE_PURE, wrap, {
    weight: 600, 'letter-spacing': '0.055em'
  });

  const blockDefs = opts.blockDefs || [
    { num: '1', label: 'Nama & Peran Pihak', sub: 'Pak Darma (Penentu) · Bu Wulan · Mas Joko', x: -302, y: -178, bw: 292, bh: 92, col: '#1C3568' },
    { num: '2', label: 'Kekuatan Hubungan', sub: 'Skor 0 (Netral) · Skor +2 (Champion)', x: 10, y: -178, bw: 292, bh: 92, col: '#17546B' },
    { num: '3', label: 'Tujuan & Target', sub: 'Naikkan Skor 0 ke +1 dalam 1 Periode', x: -302, y: -72, bw: 292, bh: 92, col: '#1C3568' },
    { num: '4', label: 'Pesan Utama Relevan', sub: 'Simulasi SLA Gudang Turun -28%', x: 10, y: -72, bw: 292, bh: 92, col: '#1C3568' },
    { num: '5', label: 'Saluran & Frekuensi', sub: 'Pak Darma 3x/Bln · Mas Joko 1x/Bln', x: -302, y: 34, bw: 292, bh: 92, col: '#4A2545' },
    { num: '6', label: 'Jadwal & Tindak Lanjut', sub: 'Rapat Selasa · Tinjau Berkala', x: 10, y: 34, bw: 292, bh: 92, col: '#1C3568' },
    { num: '7', label: 'PJ Utama & PJ Cadangan', sub: 'PJ Utama: Rani · PJ Cadangan: Nadia', x: -302, y: 140, bw: 604, bh: 94, col: KK.MINT_DEEP }
  ];

  const blocks = blockDefs.map((bd, idx) => {
    const cid = uid + '_b' + idx;
    if (defs) {
      const cp = N('clipPath', { id: cid }, defs);
      N('rect', { x: String(bd.x), y: String(bd.y), width: String(bd.bw), height: String(bd.bh), rx: '14' }, cp);
    }
    const bgG = G({ 'clip-path': defs ? 'url(#' + cid + ')' : '' }, wrap);
    const box = R(bd.x, bd.y, bd.bw, bd.bh, bd.col, 14, bgG);
    const hiBorder = R(bd.x, bd.y, bd.bw, 8, idx === 6 ? KK.GOLD_WARM : KK.CYAN_SOFT, 0, bgG, { opacity: '0.85' });
    CI(bd.x + 26, bd.y + 32, 14, idx === 6 ? KK.GOLD_WARM : KK.CYAN_SOFT, bgG);
    TX(bd.x + 26, bd.y + 37, bd.num, 14, KK.INK_DARK, bgG, { weight: 600 });
    TX(bd.x + 48, bd.y + 37, bd.label, 16.5, KK.WHITE_PURE, bgG, { anchor: 'start', weight: 600, 'letter-spacing': '0.032em' });
    TX(bd.x + 22, bd.y + 70, bd.sub, 13.5, 'rgba(255,255,255,0.86)', bgG, { anchor: 'start', weight: 400, 'letter-spacing': '0.028em' });
    return { g: bgG, box, hiBorder, def: bd };
  });

  return { wrap, blocks, w, h };
}

// 6. Panoramic 3-Plane World Builder (Identical to TC002_L3_KB1_LU3!)
function buildKurzKokBisaWorld(stage, theme = 'cyan_command', opts = {}) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const floorY = opts.horizonY !== undefined ? opts.horizonY : 845;

  Array.from(stage.root.children).forEach((ch) => {
    if (ch.tagName && (ch.tagName.toLowerCase() === 'rect' || ch.tagName.toLowerCase() === 'ellipse')) {
      ch.setAttribute('display', 'none');
    }
  });
  Array.from(bgMid.children).forEach((ch) => ch.setAttribute('display', 'none'));

  const skyMap = {
    alpine_dawn: 'url(#kkSkyAlpine)',
    daylight_office: 'url(#kkSkyDaylight)',
    clinical_lab: 'url(#kkSkyLab)',
    boardroom_daylight: 'url(#kkSkyBoardroom)',
    cyan_command: 'url(#kkSkyCyan)',
    crisis_alert: 'url(#kkSkyCrisis)',
    night_radar: 'url(#kkSkyRadar)',
    warm_sunset: 'url(#kkSkySunset)'
  };
  const floorMap = {
    alpine_dawn: 'url(#kkFloorAlpine)',
    daylight_office: 'url(#kkFloorDaylight)',
    clinical_lab: 'url(#kkFloorLab)',
    boardroom_daylight: 'url(#kkFloorSunset)',
    cyan_command: 'url(#kkFloorCyan)',
    crisis_alert: 'url(#kkFloorCrisis)',
    night_radar: 'url(#kkFloorCyan)',
    warm_sunset: 'url(#kkFloorSunset)'
  };

  R(-1600, opts.tallSky ? -2100 : -900, 7400, opts.tallSky ? 3800 : 2600, skyMap[theme] || skyMap.cyan_command, 0, bgFar);

  if (theme === 'alpine_dawn') {
    EL(1480, 720, 1080, 380, 'url(#kkHaloGold)', bgFar, { opacity: '0.68' });
    CI(1580, 210, 165, 'url(#kkHaloGold)', bgFar, { opacity: '0.66' });
    CI(1580, 210, 64, '#FFE8A3', bgFar, { opacity: '0.88' });
    PA('M -820 805 L 120 235 L 780 805 Z', '#1D4C6D', bgFar);
    PA('M 120 235 L 780 805 L 480 805 Z', '#296A8B', bgFar);
    PA('M 460 805 L 1140 185 L 1860 805 Z', '#21597C', bgFar);
    PA('M 1140 185 L 1860 805 L 1450 805 Z', '#32829A', bgFar);
    PA('M 1420 805 L 2080 245 L 2740 805 Z', '#1B4968', bgFar);
    PA('M 1030 282 L 1140 185 L 1250 282 L 1185 314 L 1095 296 Z', '#FFF3D6', bgFar, { opacity: '0.84' });
    fxAmbientMotes(bgMid, 14, KK.GOLD_WARM, '#DFFBFF');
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
    EL(1460, 650, 860, 290, 'url(#kkHaloGold)', bgFar, { opacity: '0.44' });
    fxAmbientMotes(bgMid, 10, KK.GOLD_WARM, '#E8FAFF');
  } else if (theme === 'crisis_alert') {
    EL(960, 430, 860, 360, 'url(#kkHaloCoral)', bgFar, { opacity: '0.58' });
    EL(2700, 430, 860, 360, 'url(#kkHaloCyan)', bgFar, { opacity: '0.38' });
    for (let i = -2; i <= 15; i++) {
      const bx = -140 + i * 305;
      R(bx, 130 + (Math.abs(i) % 2) * 56, 156, 720, '#260E2E', 16, bgFar, { opacity: '0.52' });
      R(bx + 26, 182 + (Math.abs(i) % 2) * 56, 104, 12, i > 5 ? KK.CYAN_SOFT : KK.CORAL_CRISIS, 6, bgMid, { opacity: '0.22' });
    }
    for (let cx = 80; cx <= 4280; cx += 580) {
      R(cx - 26, 60, 52, 795, '#1D0C26', 8, bgMid, { opacity: '0.46' });
    }
    fxAmbientMotes(bgMid, 12, KK.CORAL_CRISIS, KK.AMBER_HOT);
  } else if (theme === 'night_radar') {
    EL(960, 460, 920, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.42' });
    for (let i = 0; i < 56; i++) {
      CI(-360 + (i * 97) % 4800, 40 + (i * 53) % 460, 2 + (i % 3), '#E8FAFF', bgFar, { opacity: '0.48' });
    }
    for (let rx = -320; rx <= 4320; rx += 500) {
      R(rx - 14, 520, 28, 345, '#0B1C42', 8, bgMid, { opacity: '0.48' });
    }
    R(-900, 520, 5800, 10, '#143063', 5, bgMid, { opacity: '0.46' });
    fxAmbientMotes(bgMid, 12, KK.CYAN_NEON, KK.WHITE_PURE);
  } else if (theme === 'warm_sunset') {
    EL(960, 650, 1180, 410, 'url(#kkHaloGold)', bgFar, { opacity: '0.74' });
    CI(1480, 235, 160, 'url(#kkHaloGold)', bgFar, { opacity: '0.68' });
    CI(1480, 235, 60, '#FFE8A3', bgFar, { opacity: '0.88' });
    PA('M -320 860 L 280 340 L 880 860 Z', '#21597C', bgFar, { opacity: '0.66' });
    PA('M 1040 860 L 1620 310 L 2240 860 Z', '#296A8B', bgFar, { opacity: '0.66' });
    [[-80, 420, 145], [140, 370, 140], [340, 330, 155], [1390, 350, 155], [1615, 390, 145], [1840, 360, 160]].forEach(([bx, by, bw]) => {
      R(bx, by, bw, 860 - by, '#1D4B68', 12, bgFar, { opacity: '0.50' });
    });
    fxAmbientMotes(bgMid, 14, KK.GOLD_WARM, '#FFF3D6');
  } else {
    EL(960, 450, 960, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.48' });
    EL(2640, 450, 960, 380, 'url(#kkHaloCyan)', bgFar, { opacity: '0.40' });
    for (let i = -2; i <= 16; i++) {
      const bx = -140 + i * 285;
      const by = 175 + (Math.abs(i) % 3) * 28;
      const bw = 142;
      R(bx, by, bw, 850 - by, '#112757', 14, bgFar, { opacity: '0.50' });
      R(bx + 24, by + 34, bw - 48, 10, i % 2 ? KK.CYAN_SOFT : KK.GOLD_WARM, 5, bgMid, { opacity: '0.22' });
    }
    for (let px = 70; px <= 4390; px += 540) {
      R(px - 20, 65, 40, 795, '#0D1E45', 8, bgMid, { opacity: '0.44' });
      R(px - 4, 110, 8, 680, KK.CYAN_SOFT, 4, bgMid, { opacity: '0.14' });
    }
    fxAmbientMotes(bgMid, 12, KK.CYAN_NEON, KK.MINT_VIVID);
  }

  let floorG = null;
  if (floorY !== null) {
    floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
    R(-1600, floorY, 7400, Math.max(720, 1850 - floorY), floorMap[theme] || floorMap.cyan_command, 0, floorG);
    const rimCol = theme === 'crisis_alert' ? KK.CORAL_CRISIS : (theme === 'warm_sunset' || theme === 'alpine_dawn' ? KK.GOLD_WARM : KK.CYAN_SOFT);
    if (!opts.noFloorRim) {
      R(-1600, floorY - 2, 7400, 5, rimCol, 0, floorG, { opacity: '0.60' });
      EL(960, floorY + 16, 820, 24, theme === 'crisis_alert' ? 'url(#kkHaloCoral)' : (theme === 'warm_sunset' ? 'url(#kkHaloGold)' : 'url(#kkHaloCyan)'), floorG);
    }
  }

  const rimCol = theme === 'crisis_alert' ? KK.CORAL_CRISIS : (theme === 'warm_sunset' || theme === 'alpine_dawn' ? KK.GOLD_WARM : KK.CYAN_SOFT);
  if (theme !== 'alpine_dawn' && !opts.customFg) {
    PA('M -280 1160 C -210 860 -40 830 85 1160 Z', '#050B1D', fgBokeh, { opacity: '0.46', filter: 'url(#kkFgBlur)' });
    PA('M 1835 1160 C 1960 830 2130 860 2200 1160 Z', '#050B1D', fgBokeh, { opacity: '0.46', filter: 'url(#kkFgBlur)' });
    CI(-40, 120, 64, rimCol, fgBokeh, { opacity: '0.18', filter: 'url(#kkFgBlur)' });
    CI(1960, 135, 70, KK.CYAN_SOFT, fgBokeh, { opacity: '0.15', filter: 'url(#kkFgBlur)' });
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

// 7. Word-Level VO Lookup, Pop Card Helpers, Bubble Chat & Per-Act Camera Helpers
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

function popCardUniform(el, cx, cy, lt, t0, dur = 0.48, baseOp = 0.0) {
  if (!el) return;
  const w = clamp01((lt - t0) / dur);
  if (w <= 0.001) {
    el.setAttribute('opacity', baseOp.toFixed(4));
    if (baseOp <= 0.01) {
      el.setAttribute('transform', 'translate(' + cx.toFixed(2) + ',' + (cy + 14).toFixed(2) + ') scale(0.93)');
    } else {
      el.setAttribute('transform', 'translate(' + cx.toFixed(2) + ',' + cy.toFixed(2) + ') scale(1)');
    }
    return;
  }
  if (w >= 0.999) {
    el.setAttribute('opacity', '1');
    el.setAttribute('transform', 'translate(' + cx.toFixed(2) + ',' + cy.toFixed(2) + ') scale(1)');
    return;
  }
  // 100% Pure Easy-Ease (easeInOutCubic) reveal matching TC002_L3_KB1_LU3!
  const ez = easeInOutCubic(w);
  const sc = lerp(baseOp > 0.05 ? 0.96 : 0.92, 1.0, ez);
  const dy = lerp(baseOp > 0.05 ? 6 : 16, 0, ez);
  const op = lerp(baseOp, 1.0, easeInOutCubic(Math.min(1, w * 1.35)));
  el.setAttribute('opacity', op.toFixed(4));
  el.setAttribute('transform', 'translate(' + cx.toFixed(2) + ',' + (cy + dy).toFixed(2) + ') scale(' + sc.toFixed(4) + ')');
}

function evalSpotlightDim(lt, t0, nextT0 = null, tSummary = null, dimOp = 0.78) {
  if (lt < t0) return 1.0;
  let mul = 1.0;
  if (nextT0 !== null && nextT0 !== undefined && lt > nextT0) {
    const uDim = easeInOutCubic(clamp01((lt - nextT0) / 0.42));
    mul = lerp(1.0, dimOp, uDim);
  }
  if (tSummary !== null && tSummary !== undefined && lt > tSummary) {
    const uSum = easeInOutCubic(clamp01((lt - tSummary) / 0.45));
    mul = lerp(mul, 1.0, uSum);
  }
  return mul;
}

function applySpotlightPop(el, cx, cy, lt, t0, dur = 0.48, baseOp = 0.0, nextT0 = null, tSummary = null, dimOp = 0.78) {
  if (!el) return;
  popCardUniform(el, cx, cy, lt, t0, dur, baseOp);
  if (lt >= t0 + dur * 0.65 && (nextT0 !== null || tSummary !== null)) {
    const curOp = parseFloat(el.getAttribute('opacity') || '1');
    const spotMul = evalSpotlightDim(lt, t0, nextT0, tSummary, dimOp);
    el.setAttribute('opacity', (curOp * spotMul).toFixed(4));
  }
}

// Rounded White Comic Speech Bubble (#FFFFFF, 0% Stroke, Auto-Padded Width, Curved Tail)
function drawKokBisaBubbleChat(parent, cx, cy, line1, line2, tailSide = 'downLeft', opts = {}) {
  const estW1 = String(line1 || '').length * (opts.fs1 || 14.5) * 0.62 + 58;
  const estW2 = line2 ? (String(line2).length * (opts.fs2 || 13.0) * 0.60 + 58) : 0;
  const w = Math.max(opts.w || 280, Math.ceil(Math.max(estW1, estW2)));
  const h = opts.h || (line2 ? 72 : 52);
  const hw = w / 2;
  const hh = h / 2;
  const bgCol = opts.bg || '#FFFFFF';
  const txtCol = opts.col1 || '#15254E';
  const subCol = opts.col2 || '#057A7C';

  const g = G({ opacity: '0', 'data-self-tf': '1' }, parent);
  R(-hw + 4, -hh + 6, w, h, 'rgba(6, 13, 30, 0.28)', hh, g);
  if (tailSide === 'downLeft') {
    PA(`M -32 ${hh - 3} C -36 ${hh + 9} -46 ${hh + 14} -56 ${hh + 15} C -40 ${hh + 10} -24 ${hh + 5} -12 ${hh - 3} Z`, bgCol, g);
  } else if (tailSide === 'downRight') {
    PA(`M 32 ${hh - 3} C 36 ${hh + 9} 46 ${hh + 14} 56 ${hh + 15} C 40 ${hh + 10} 24 ${hh + 5} 12 ${hh - 3} Z`, bgCol, g);
  } else if (tailSide === 'downCenter') {
    PA(`M -12 ${hh - 3} C -6 ${hh + 9} -3 ${hh + 14} 0 ${hh + 15} C 5 ${hh + 11} 10 ${hh + 5} 14 ${hh - 3} Z`, bgCol, g);
  }
  R(-hw, -hh, w, h, bgCol, hh, g);
  CI(-hw + 22, line2 ? -9 : 0, 5.2, subCol, g);
  if (line2) {
    TX(6, -7, line1, opts.fs1 || 14.2, txtCol, g, { weight: 600 });
    TX(6, 16, line2, opts.fs2 || 12.6, subCol, g, { weight: 600 });
  } else {
    TX(6, 5, line1, opts.fs1 || 14.5, txtCol, g, { weight: 600 });
  }
  return { el: g, cx, cy };
}

function subEnv(lt, tIn, tOut, fIn = 0.56, fOut = 0.56) {
  const dIn = Math.max(0.50, fIn || 0.56);
  const dOut = Math.max(0.50, fOut || 0.56);
  const uIn = tIn <= 0.001 ? 1.0 : easeInOutCubic(clamp01((lt - (tIn - dIn * 0.50)) / dIn));
  const uOut = (tOut === null || tOut === undefined) ? 1.0 : (1.0 - easeInOutCubic(clamp01((lt - (tOut - dOut * 0.50)) / dOut)));
  return clamp01(uIn * uOut);
}

function smoothUnderOp(uUpper) {
  return clamp01(1.0 - clamp01(uUpper));
}

let __subActClipSeq = 0;
function ensureSubActClipRect(el) {
  if (el.__subClipRect) return el.__subClipRect;
  const defs = document.getElementById('masterDefs');
  if (!defs) return null;
  const cid = 'tc032_subActClip_' + (++__subActClipSeq);
  const cp = N('clipPath', { id: cid }, defs);
  const rect = N('rect', { x: '-240', y: '-240', width: '2400', height: '1560' }, cp);
  el.__subClipId = cid;
  el.__subClipRect = rect;
  return rect;
}

function showAct(el, op) {
  if (!el) return;
  el.__rawOp = op;
  if (op <= 0.01) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
    el.removeAttribute('clip-path');
  } else {
    el.style.display = 'block';
    el.setAttribute('opacity', '1');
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

const CONNECTED_SUBACT_MODES = [
  'dollyPanRight',
  'tiltDownToDesk',
  'craneUpToFloor',
  'dollyPanLeft'
];

function applyActCam(el, kfs, lt) {
  if (!el) return;
  const c = evalActCam(kfs, lt);
  let zFinal = c.z;
  let dxTrans = 0;
  let dyTrans = 0;
  let clipS = null;

  const heroParent = el.parentNode;
  if (heroParent && heroParent.children) {
    const activeActs = [];
    for (let i = 0; i < heroParent.children.length; i++) {
      const ch = heroParent.children[i];
      if (typeof ch.__rawOp === 'number' && ch.__rawOp > 0.01) {
        activeActs.push({ el: ch, idx: i });
      }
    }
    if (activeActs.length >= 2) {
      const actOut = activeActs[0].el;
      const actIn = activeActs[activeActs.length - 1].el;
      const inIdx = activeActs[activeActs.length - 1].idx;
      const uTrans = easeInOutCubic(clamp01(actIn.__rawOp));
      let stageHash = 0;
      const stId = (heroParent.parentNode && heroParent.parentNode.id) || '';
      for (let k = 0; k < stId.length; k++) stageHash = (stageHash + stId.charCodeAt(k)) % 4;
      const mode = actIn.__subTransMode || CONNECTED_SUBACT_MODES[(stageHash + inIdx) % CONNECTED_SUBACT_MODES.length];
      const isOut = (el === actOut);

      if (mode === 'dollyPanRight') {
        const seamX = lerp(1920, 0, uTrans);
        dxTrans = isOut ? (seamX - 1920) : seamX;
        clipS = isOut ? { x0: -240, x1: seamX, y0: -240, y1: 1320 } : { x0: seamX, x1: 2160, y0: -240, y1: 1320 };
      } else if (mode === 'dollyPanLeft') {
        const seamX = lerp(0, 1920, uTrans);
        dxTrans = isOut ? seamX : (seamX - 1920);
        clipS = isOut ? { x0: seamX, x1: 2160, y0: -240, y1: 1320 } : { x0: -240, x1: seamX, y0: -240, y1: 1320 };
      } else if (mode === 'tiltDownToDesk') {
        const seamY = lerp(1080, 0, uTrans);
        dyTrans = isOut ? (seamY - 1080) : seamY;
        clipS = isOut ? { x0: -240, x1: 2160, y0: -240, y1: seamY } : { x0: -240, x1: 2160, y0: seamY, y1: 1320 };
      } else if (mode === 'craneUpToFloor') {
        const seamY = lerp(0, 1080, uTrans);
        dyTrans = isOut ? seamY : (seamY - 1080);
        clipS = isOut ? { x0: -240, x1: 2160, y0: seamY, y1: 1320 } : { x0: -240, x1: 2160, y0: -240, y1: seamY };
      }
    }
  }

  const tx = 960 - c.cx * zFinal + dxTrans;
  const ty = 540 - c.cy * zFinal + dyTrans;
  if (Math.abs(tx) < 0.02 && Math.abs(ty) < 0.02 && Math.abs(zFinal - 1.0) < 0.0002) {
    el.removeAttribute('transform');
  } else {
    el.setAttribute('transform', 'translate(' + tx.toFixed(3) + ',' + ty.toFixed(3) + ') scale(' + zFinal.toFixed(5) + ')');
  }

  if (clipS) {
    const rect = ensureSubActClipRect(el);
    if (rect) {
      const locX = (clipS.x0 - tx) / zFinal;
      const locW = Math.max(0, (clipS.x1 - clipS.x0) / zFinal);
      const locY = (clipS.y0 - ty) / zFinal;
      const locH = Math.max(0, (clipS.y1 - clipS.y0) / zFinal);
      rect.setAttribute('x', locX.toFixed(2));
      rect.setAttribute('y', locY.toFixed(2));
      rect.setAttribute('width', locW.toFixed(2));
      rect.setAttribute('height', locH.toFixed(2));
      el.setAttribute('clip-path', 'url(#' + el.__subClipId + ')');
    }
  } else {
    el.removeAttribute('clip-path');
  }
}

function revealSeqChildren(parentEl, lt, tStart, stagger = 0.15, dur = 0.34) {
  if (!parentEl || !parentEl.children) return;
  const kids = parentEl.children;
  for (let i = 0; i < kids.length; i++) {
    const ch = kids[i];
    if (ch.getAttribute('data-is-char') === '1' || ch.getAttribute('data-bg-fixed') === '1') continue;
    const ti = tStart + i * stagger;
    const u = easeInOutCubic(clamp01((lt - ti) / dur));
    ch.setAttribute('opacity', u.toFixed(3));
  }
}

function drawStrokeProgress(el, totalLen, lt, t0, dur = 0.55) {
  if (!el) return;
  const u = easeInOutCubic(clamp01((lt - t0) / dur));
  el.setAttribute('stroke-dasharray', (totalLen * u).toFixed(2) + ' ' + (totalLen + 40));
  el.setAttribute('opacity', u > 0.01 ? '1' : '0');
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


/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU3 CHARACTER-DRIVEN NARRATIVE STORYTELLING ("SHOW, DON'T TELL")
   PART 1: SCENES SC01 .. SC05 (00:00.00 – 01:33.60)
   - 100% TC002_L3_KB1_LU3 Character Proportions (mkKurzChar + mkKurzSeatedActor + animateCharWalkSegment)
   - Grounded Real-World Workplace Dioramas on the Room Floor (0% Giant Slide-Board Containers!)
============================================================================ */

const CUSTOM_TRANS_MODES = {
  1: 'focusDepthDissolve',
  2: 'cameraTiltDownDesk',
  3: 'rackFocusDepthPush',
  4: 'cameraCraneDownCommand',
  5: 'cameraCraneUpAtrium',
  6: 'parchmentChartDive',
  7: 'focusDepthDissolve',
  8: 'cameraTiltDownDesk',
  9: 'rackFocusDepthPush'
};

// Helper: Clean Grounded Architectural Podium / Pedestal Card rising from the floor (Modeled on S12 of TC002_L3_KB1_LU3)
function drawFloorPodiumCard(parent, cx, floorY, w, h, badgeStr, titleStr, subStr, accentCol, t0, opts = {}) {
  const cardCY = opts.cardCY || (floorY - h / 2 - 126);
  const g = G({ opacity: '0', 'data-self-tf': '1' }, parent);

  // Pedestal base & vertical column anchored to floorY
  const colH = Math.max(36, (floorY - (cardCY + h / 2)));
  EL(0, h / 2 + colH, w * 0.42, 10, 'rgba(5, 10, 25, 0.36)', g);
  R(-36, h / 2, 72, colH, '#122652', 6, g);
  R(-10, h / 2, 20, colH, accentCol, 4, g, { opacity: '0.38' });
  R(-62, h / 2 + colH - 16, 124, 16, '#1B3770', 6, g);
  R(-50, h / 2 + colH - 22, 100, 8, accentCol, 4, g);

  // Upper plaque card
  R(-w / 2, -h / 2, w, h, opts.bgCol || KK.NAVY_CARD, 20, g, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 44, accentCol, 18, g);
  TX(0, -h / 2 + 29, badgeStr, opts.badgeSize || 15.5, opts.badgeInk || KK.INK_DARK, g, {
    weight: 700, 'letter-spacing': '0.045em'
  });

  TX(0, 6, titleStr, opts.titleSize || 18.5, KK.WHITE_PURE, g, { weight: 600 });
  if (subStr) {
    TX(0, 38, subStr, opts.subSize || 14.5, opts.subCol || '#B8E9F2', g, { weight: 500 });
  }
  if (opts.pillStr) {
    R(-(w - 36) / 2, h / 2 - 44, w - 36, 30, '#0D1C3E', 15, g);
    TX(0, h / 2 - 24, opts.pillStr, 13.5, accentCol, g, { weight: 600 });
  }
  if (opts.icon === 'check') {
    drawAnimCheck(g, w / 2 - 26, h / 2 - 28, t0 + 0.25, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (opts.icon === 'cross') {
    drawAnimCross(g, w / 2 - 26, h / 2 - 28, t0 + 0.25, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }

  animateEasyProp(g, cx, cardCY, t0, { dy: 24, dur: opts.dur || 0.54 });
  return { g, cx, cy: cardCY };
}

// Helper: Floating Structured Dossier / Info Card above a Workstation (Modeled on S05 & S17 of TC002_L3_KB1_LU3)
function drawWorkstationPlaque(parent, cx, cy, w, h, headerStr, line1Str, line2Str, accentCol, t0, opts = {}) {
  const g = G({ opacity: '0', 'data-self-tf': '1' }, parent);
  R(-w / 2, -h / 2, w, h, opts.bgCol || KK.NAVY_CARD, 18, g, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 40, accentCol, 16, g);
  TX(0, -h / 2 + 26, headerStr, opts.headerSize || 15.0, opts.headerInk || KK.INK_DARK, g, {
    weight: 700, 'letter-spacing': '0.042em'
  });
  TX(0, 6, line1Str, opts.line1Size || 17.5, KK.WHITE_PURE, g, { weight: 600 });
  if (line2Str) {
    TX(0, 34, line2Str, opts.line2Size || 14.5, opts.line2Col || KK.GOLD_WARM, g, { weight: 600 });
  }
  if (opts.icon === 'check') {
    drawAnimCheck(g, w / 2 - 26, 16, t0 + 0.22, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (opts.icon === 'cross') {
    drawAnimCross(g, w / 2 - 26, 16, t0 + 0.22, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }
  animateEasyProp(g, cx, cy, t0, { dy: 20, dur: opts.dur || 0.50 });
  return g;
}

/* ============================================================================
   SCENE 01 (00:00.00 – 00:16.55 · Shots 01A, 02A, 02B, 02C)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S01 & S05 of TC002_L3_KB1_LU3):
   - Act 1a (0.00..8.20s): Open Account Management Office (floorY = 845).
     Rani walks smoothly with Easy-Ease (x: 215 -> 430) toward her oak side table
     (steaming coffee mug + PT Mitra Logistik client folders) beside seated Nadia
     (mkKurzSeatedActor typing at her workstation). On the right, 3 floating schedule
     plaques pop in one by one ("Minggu ke-2 · PT Mitra Logistik", "14 Panggilan & 8 Rapat",
     "Belum Mengarah ke Keputusan Tepat?").
   - Act 1b (8.20..16.55s): 2-Zone Real Workplace Diorama at PT Mitra Logistik (floorY = 845):
     Left: Frosted glass executive office where Pak Darma (Kepala Operasional, Penentu Keputusan)
     sits at his workstation ignoring 3 unopened messages ("Belum Pernah Membalas Pesan ✗").
     Right: Warehouse dispatch floor where Mas Joko (Koordinator Gudang) sits at his desk
     calling Rani on his smartphone ("Menelpon Hampir Setiap Hari · 5x/Minggu ✓").
============================================================================ */
(function buildScene01() {
  const B = 0.00, E = 16.55;
  const s = createStage('sc01_kasus_mitra_logistik', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tJudul   = B + wordLt('01A', 'merencanakan', 0.20);
  const tDuaMgg  = B + wordLt('02A', 'dua', 2.40);
  const tMitra   = B + wordLt('02A', 'mitra', 4.30);
  const tKalend  = B + wordLt('02B', 'kalender', 5.40);
  const tRapat   = B + wordLt('02B', 'rapat', 6.95);
  const tYakin   = B + wordLt('02B', 'yakin', 8.05);
  const tAct1b   = 8.35;
  const tKaOps   = B + wordLt('02C', 'operasional', 9.95);
  const tBalas   = B + wordLt('02C', 'membalas', 11.75);
  const tGudang  = B + wordLt('02C', 'gudang', 13.45);
  const tHari    = B + wordLt('02C', 'hari', 15.10);

  // ---------------- ACT 1A (0.00..8.35s): RANI'S ACCOUNT WORKSPACE ----------------
  const act1a = G({}, s.hero);
  drawPracticalSourceGlow(act1a, B, [
    { lt: 0.0, x: 440, y: 540, rx: 340, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.34 },
    { lt: 5.2, x: 1180, y: 460, rx: 460, ry: 260, grad: 'url(#kkHaloGold)', op: 0.38 }
  ]);

  // Top Title Pill
  drawSolidPill(act1a, 960, 74, 'MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, tJudul, {
    size: 21, allCaps: true
  });

  // Oak side table with steaming coffee mug & PT Mitra Logistik client folders (present from 0.00s!)
  drawEnvTable(act1a, 635, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(act1a, 590, 717, 4, KK.TEAL_BRIGHT, KK.GOLD_WARM);
  drawCoffeeMugProp(act1a, 690, 717, KK.AMBER_HOT, B + 0.10, B + 8.60);

  // Seated Team Lead Nadia actively working at her workstation desk (x = 920, y = 845)
  const nadia1a = mkKurzSeatedActor(act1a, 920, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 215
  });

  // Protagonist Rani walking smoothly into her office (x: 215 -> 425, 100% TC002_L3_KB1_LU3 proportions & Easy-Ease!)
  const rani1a = mkKurzChar(act1a, 215, 845, 0.80, 'rani', 1, { withClipboard: true });

  // Rani's comic speech bubble above her head (0% overlap!)
  const bubRani1a = drawKokBisaBubbleChat(
    act1a, 425, 365,
    'Kalender penuh panggilan & rapat...',
    'Tapi apakah mengarah ke keputusan tepat?',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubRani1a.el, 425, 365, tYakin - 0.35, { dy: 16, dur: 0.46 });

  // 3 Grounded Floating Schedule Plaques on the Right (x = 1495, y = 240, 415, 590 — 100% clear of Nadia's monitor!)
  drawWorkstationPlaque(
    act1a, 1495, 240, 560, 128,
    'MINGGU KE-2 · AKUN PELANGGAN BISNIS BESAR',
    'PT Mitra Logistik (Akun Strategis B2B)',
    'Target: Pembaruan Kontrak Layanan Logistik',
    KK.CYAN_SOFT, tDuaMgg
  );
  drawWorkstationPlaque(
    act1a, 1495, 415, 560, 128,
    'KALENDER KERJA PENUH AKTIVITAS',
    '14 Panggilan Masuk & 8 Rapat Mingguan',
    'Seluruh Slot Jadwal Terisi Penuh',
    KK.GOLD_WARM, tKalend
  );
  drawWorkstationPlaque(
    act1a, 1495, 590, 560, 128,
    'MASALAH UTAMA PENGELOLA AKUN',
    'Belum Yakin Mengarah ke Keputusan Tepat',
    'Sibuk Beraktivitas Tanpa Arah Strategis ✗',
    KK.CORAL_CRISIS, tRapat,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  drawSolidPill(act1a, 960, 778, 'Minggu ke-2 Menangani PT Mitra Logistik: Kalender Penuh, Arah Keputusan Belum Jelas', KK.NAVY_CARD, KK.WHITE_PURE, tMitra, {
    size: 18.5
  });

  // ---------------- ACT 1B (8.35..16.55s): 2-ZONE WORKPLACE DIORAMA (PAK DARMA vs MAS JOKO) ----------------
  const act1b = G({ opacity: '0' }, s.hero);
  act1b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act1b, 960, 72, 'KONTRAS RESPONS DUA PIHAK DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct1b + 0.12, {
    size: 20, allCaps: true
  });

  // Center Architectural Partition Pillar separating Executive Suite (Left) and Warehouse Floor (Right)
  R(944, 145, 32, 700, '#10234A', 8, act1b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act1b, { opacity: '0.55' });

  // LEFT ZONE (x = 120..910): Ruang Kepala Operasional (Pak Darma — Penentu Keputusan)
  const leftRoomG = G({}, act1b);
  // Frosted glass executive office booth on floor (y = 845)
  R(170, 355, 220, 490, '#132852', 14, leftRoomG);
  R(186, 375, 188, 250, 'rgba(255, 77, 109, 0.14)', 10, leftRoomG);
  R(186, 475, 188, 36, KK.CORAL_CRISIS, 8, leftRoomG);
  TX(280, 499, '0 BALASAN PESAN ✗', 13.5, KK.WHITE_PURE, leftRoomG, { weight: 700 });

  // Unopened message envelopes stacked on Pak Darma's side table
  drawEnvTable(leftRoomG, 365, 845, 140, 118, KK.WOOD_DARK, '#14244B');
  drawStackOfFolders(leftRoomG, 365, 727, 3, KK.CORAL_CRISIS, KK.GOLD_WARM);

  // Seated Pak Darma at his executive workstation (x = 555, y = 845)
  const darma1b = mkKurzSeatedActor(leftRoomG, 555, 845, 0.78, 'darma', 1, {
    monCol: KK.CORAL_CRISIS,
    deskW: 230
  });
  setCharMoodFace(darma1b.ch, 'sad');

  drawWorkstationPlaque(
    leftRoomG, 535, 225, 680, 134,
    'KEPALA OPERASIONAL · PENENTU KEPUTUSAN UTAMA',
    'Pak Darma · Belum Pernah Membalas Pesanmu',
    'Pintu Akses Tertutup · 0 Respons Strategis ✗',
    KK.CORAL_CRISIS, tKaOps,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // RIGHT ZONE (x = 1010..1800): Area Gudang (Mas Joko — Koordinator Gudang)
  const rightRoomG = G({}, act1b);
  // Warehouse pallet rack on floor (x = 1155, y = 845)
  R(1070, 390, 175, 455, '#133059', 10, rightRoomG);
  [465, 595, 725].forEach((sy) => {
    R(1082, sy, 151, 10, KK.AMBER_HOT, 4, rightRoomG);
    R(1098, sy - 54, 54, 54, '#C98A55', 6, rightRoomG);
    R(1162, sy - 54, 54, 54, '#228B99', 6, rightRoomG);
  });

  // Seated Mas Joko at his warehouse desk actively calling on his smartphone (x = 1445, y = 845)
  const joko1b = mkKurzSeatedActor(rightRoomG, 1445, 845, 0.78, 'joko', 1, {
    withPhone: true,
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  const bubJoko1b = drawKokBisaBubbleChat(
    rightRoomG, 1465, 390,
    'Halo Mbak Rani! Menelpon tiap hari nih,',
    'bantu cek kendala teknis di gudang ya!',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubJoko1b.el, 1465, 390, tGudang + 0.25, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    rightRoomG, 1435, 225, 680, 134,
    'KOORDINATOR GUDANG · PENGGUNA HARIAN',
    'Mas Joko · Menelpon Hampir Setiap Hari (5x/Minggu)',
    'Meminta Bantuan Teknis Operasional Gudang ✓',
    KK.MINT_VIVID, tGudang,
    { icon: 'check' }
  );

  drawSolidPill(act1b, 960, 778, 'Penentu Keputusan Belum Terjangkau (0 Balasan), Sementara Gudang Menelpon Setiap Hari', KK.NAVY_CARD, KK.WHITE_PURE, tBalas, {
    size: 18.5
  });

  const KFS_1A = [
    [0.00, 960, 540, 1.00],
    [4.20, 975, 536, 1.03],
    [8.35, 985, 534, 1.04]
  ];
  const KFS_1B = [
    [8.35, 960, 540, 1.00],
    [12.50, 975, 536, 1.03],
    [16.55, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u1b = subEnv(lt, tAct1b, null, 0.60, 0.55);
    const u1a = smoothUnderOp(u1b);

    showAct(act1a, u1a);
    showAct(act1b, u1b);
    applyActCam(act1a, KFS_1A, lt);
    applyActCam(act1b, KFS_1B, lt);

    if (u1a > 0.01) {
      animateCharWalkSegment(rani1a, t, 215, 425, 845, 0.80, B + 0.00, 2.55, 'presentRight', 'presentRight', true, B);
      animateSceneActor(nadia1a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 4.40, dur: 0.90, pose: 'inspectMonitorSeated' },
        { t: B + 6.40, dur: 0.90, pose: 'typingSeated' }
      ], false, B);
    }
    if (u1b > 0.01) {
      animateSceneActor(darma1b.ch, t, [
        { t: B + tAct1b, dur: 0.00, pose: 'idleWaitSeated' },
        { t: tBalas,     dur: 0.85, pose: 'inspectMonitorSeated' }
      ], false, B);
      animateSceneActor(joko1b.ch, t, [
        { t: B + tAct1b, dur: 0.00, pose: 'usePhone' },
        { t: tHari,      dur: 0.85, pose: 'presentRight' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 02 (00:16.55 – 00:28.60 · Shots 02D, 02E)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S02 & S12 of TC002_L3_KB1_LU3):
   - Act 2a (0.00..5.55s local): Modeled directly on S02 of TC002_L3_KB1_LU3 (floorY = 845).
     Rani walks (x: 215 -> 365) beside her oak table stacked with chaotic red call logs
     ("Sebelum: Interaksi Tanpa Rencana ✗") while seated Nadia types at her workstation,
     transforming raw logs into the structured 1-Page Interaction Charter on the right
     ("Sesudah: Rencana Interaksi Terarah ✓").
   - Act 2b (5.55..12.05s local): Modeled directly on S12 of TC002_L3_KB1_LU3 (floorY = 855).
     Rani (left) and Nadia (right) flank 3 Grounded Architectural Compass Podiums rising
     from the room floor:
       1. Siapa yang Perlu Dihubungi
       2. Menilai Kekuatan Hubungan Saat Ini
       3. Menjaga Hubungan Sesuai Etika
============================================================================ */
(function buildScene02() {
  const B = 16.55, E = 28.60;
  const s = createStage('sc02_tiga_pilar_rencana', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTanpa    = B + wordLt('02D', 'tanpa', 1.85);
  const tTerarah  = B + wordLt('02E', 'terarah', 3.90);
  const tAct2b    = 5.45;
  const tSiapa    = B + wordLt('02E', 'siapa', 6.10);
  const tKekuatan = B + wordLt('02E', 'kekuatan', 8.35);
  const tEtika    = B + wordLt('02E', 'etika', 10.65);

  // ---------------- ACT 2A (0.00..5.45s local): RAW LOGS -> 1-PAGE INTERACTION CHARTER ----------------
  const act2a = G({}, s.hero);
  drawSolidPill(act2a, 960, 72, 'TRANSFORMASI: DARI AKTIVITAS ACAK KE RENCANA INTERAKSI TERARAH', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19.5, allCaps: true
  });

  // Oak table with chaotic call folders + coffee mug
  drawEnvTable(act2a, 605, 845, 225, 130, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(act2a, 575, 715, 5, KK.CORAL_CRISIS, KK.GOLD_WARM);
  drawCoffeeMugProp(act2a, 665, 715, KK.TEAL_BRIGHT, B + 0.10, B + 5.60);

  drawWorkstationPlaque(
    act2a, 585, 255, 470, 122,
    'SEBELUM: TANPA RENCANA INTERAKSI',
    'Panggilan & Rapat Berjalan Acak',
    'Sibuk Tanpa Sasaran Keputusan ✗',
    KK.CORAL_CRISIS, B + 0.25,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // Seated Nadia at her workstation (x = 915, y = 845)
  const nadia2a = mkKurzSeatedActor(act2a, 915, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Protagonist Rani walking in on the left (x: 210 -> 360)
  const rani2a = mkKurzChar(act2a, 210, 845, 0.80, 'rani', 1);

  // Structured 1-Page Interaction Charter on the Right (x = 1510, y = 450, sc = 0.72 — modeled on S02 of TC002_L3_KB1_LU3!)
  const charter2a = buildOnePageCharter(act2a, 1510, 450, 0.72, {
    title: 'RENCANA INTERAKSI · 1 HALAMAN'
  });
  animateEasyProp(charter2a.wrap, 1510, 450, tTerarah - 0.55, { dx: 24, dy: 0, scale: 0.72, dur: 0.56 });

  drawSolidPill(act2a, 1510, 685, 'Sesudah: Rencana Interaksi Terarah ✓', KK.MINT_DEEP, KK.WHITE_PURE, tTerarah, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 2B (5.45..12.05s local): 3 GROUNDED ARCHITECTURAL COMPASS PODIUMS ----------------
  const act2b = G({ opacity: '0' }, s.hero);
  act2b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act2b, 960, 72, 'TIGA PILAR PERENCANAAN INTERAKSI PELANGGAN BISNIS', KK.NAVY_CARD, KK.CYAN_SOFT, B + tAct2b + 0.12, {
    size: 20, allCaps: true
  });

  // Rani (Left) & Nadia (Right) flanking the 3 floor podiums (Modeled directly on S12 of TC002_L3_KB1_LU3!)
  const rani2b  = mkKurzChar(act2b, 215, 845, 0.80, 'rani', 1);
  const nadia2b = mkKurzChar(act2b, 1715, 845, 0.78, 'nadia', -1);

  drawFloorPodiumCard(
    act2b, 595, 845, 325, 255,
    'PILAR 1 · PEMETAAN PIHAK',
    'Siapa yang Dihubungi',
    '5 Peran Buying Center & Champion',
    KK.CYAN_SOFT, tSiapa,
    { cardCY: 455, pillStr: 'Kenali Pengambil Keputusan ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act2b, 960, 845, 325, 255,
    'PILAR 2 · DIAGNOSA SKOR',
    'Kekuatan Hubungan',
    'Skala -3 s.d. +3 & Bukti Perilaku',
    KK.GOLD_WARM, tKekuatan,
    { cardCY: 425, pillStr: 'Ukur Fakta, Bukan Asumsi ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act2b, 1325, 845, 325, 255,
    'PILAR 3 · TATA KELOLA',
    'Dijaga Sesuai Etika',
    'Sistem Resmi CRM & Patuh UU PDP',
    KK.MINT_VIVID, tEtika,
    { cardCY: 395, pillStr: 'Anti-Gratifikasi & Audit ✓', icon: 'check' }
  );

  drawSolidPill(act2b, 960, 778, '1. Siapa yang Dihubungi → 2. Kekuatan Hubungan → 3. Dijaga Sesuai Etika', KK.NAVY_CARD, KK.WHITE_PURE, tKekuatan + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_2A = [
    [0.00, 960, 540, 1.00],
    [2.80, 975, 536, 1.03],
    [5.45, 985, 534, 1.04]
  ];
  const KFS_2B = [
    [5.45, 960, 540, 1.00],
    [8.80, 960, 535, 1.03],
    [12.05, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u2b = subEnv(lt, tAct2b, null, 0.58, 0.55);
    const u2a = smoothUnderOp(u2b);

    showAct(act2a, u2a);
    showAct(act2b, u2b);
    applyActCam(act2a, KFS_2A, lt);
    applyActCam(act2b, KFS_2B, lt);

    if (u2a > 0.01) {
      animateCharWalkSegment(rani2a, t, 210, 360, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia2a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tTanpa,   dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tTerarah, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u2b > 0.01) {
      animateSceneActor(rani2b, t, [
        { t: B + tAct2b, dur: 0.00, pose: 'presentRight' },
        { t: tKekuatan,  dur: 0.85, pose: 'pointRight' },
        { t: tEtika,     dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia2b, t, [
        { t: B + tAct2b, dur: 0.00, pose: 'presentLeft' },
        { t: tEtika,     dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 03 (00:28.60 – 00:40.25 · Shots 03A, 03B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S04 & S11 of TC002_L3_KB1_LU3):
   - All 3 stakeholders of PT Mitra Logistik sit in their ergonomic swivel chairs at their
     open-knee-well workstations on the office floor (floorY = 845):
       * Left (x = 405): Pak Darma (Kepala Operasional)
       * Center (x = 955): Bu Wulan (Manajer Pengadaan)
       * Right (x = 1505): Mas Joko (Koordinator Gudang)
   - An overhead Golden-Cyan Trust Relay Conduit links all 3 workstations ("Kepercayaan
     Dibangun dari Rangkaian Interaksi Konsisten di Banyak Pihak ✓"), contrasted with
     "Bukan dari Satu Pertemuan Sesaat yang Terputus ✗".
============================================================================ */
(function buildScene03() {
  const B = 28.60, E = 40.25;
  const s = createStage('sc03_estafet_kepercayaan_b2b', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  const tPenting    = B + wordLt('03A', 'penting', 1.40);
  const tPercaya    = B + wordLt('03B', 'kepercayaan', 3.40);
  const tRangkaian  = B + wordLt('03B', 'rangkaian', 4.85);
  const tKonsisten  = B + wordLt('03B', 'konsisten', 6.35);
  const tBanyak     = B + wordLt('03B', 'banyak', 7.35);
  const tSesaat     = B + wordLt('03B', 'sesaat', 9.95);

  const act3 = G({}, s.hero);
  drawPracticalSourceGlow(act3, B, [
    { lt: 0.0, x: 405,  y: 520, rx: 340, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.34 },
    { lt: 4.5, x: 955,  y: 500, rx: 480, ry: 250, grad: 'url(#kkHaloGold)', op: 0.40 },
    { lt: 7.5, x: 1505, y: 520, rx: 380, ry: 220, grad: 'url(#kkHaloMint)', op: 0.38 }
  ]);

  drawSolidPill(act3, 960, 72, 'MENGAPA RENCANA INTERAKSI PENTING BAGI PELANGGAN BISNIS?', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 20, allCaps: true
  });

  // Overhead Trust Relay Conduit connecting all 3 stakeholder workstations (x = 405 -> 955 -> 1505, y = 395)
  const relayLine1 = LN('M 405 395 L 955 395', KK.CYAN_NEON, 8, act3, { opacity: '0', 'data-keep-facial-detail': '1' });
  const relayLine2 = LN('M 955 395 L 1505 395', KK.GOLD_WARM, 8, act3, { opacity: '0', 'data-keep-facial-detail': '1' });

  // 3 Stakeholder Workstations on the Floor (y = 845)
  const darma3 = mkKurzSeatedActor(act3, 405, 845, 0.76, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 225
  });
  const wulan3 = mkKurzSeatedActor(act3, 955, 845, 0.76, 'wulan', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 225
  });
  const joko3  = mkKurzSeatedActor(act3, 1505, 845, 0.76, 'joko', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 225
  });

  // 3 Plaques above each workstation
  drawWorkstationPlaque(
    act3, 405, 290, 460, 122,
    'PIHAK 1 · OPERASIONAL & SLA',
    'Pak Darma · Kepala Operasional',
    'Bukti Keandalan Layanan & Operasi ✓',
    KK.GOLD_WARM, tPenting,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act3, 955, 290, 460, 122,
    'PIHAK 2 · PENGADAAN & KONTRAK',
    'Bu Wulan · Manajer Pengadaan',
    'Kepatuhan Dokumen & Nilai Komersial ✓',
    KK.CYAN_SOFT, tPercaya,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act3, 1505, 290, 460, 122,
    'PIHAK 3 · PENGGUNA LAPANGAN',
    'Mas Joko · Koordinator Gudang',
    'Kelancaran Pemakaian Harian di Gudang ✓',
    KK.MINT_VIVID, tRangkaian,
    { icon: 'check' }
  );

  // Contrast Pills (Top warning vs Bottom takeaway)
  drawSolidPill(act3, 960, 155, 'Bukan dari Satu Pertemuan Sesaat yang Terputus ✗', KK.CRIMSON_DEEP, KK.WHITE_PURE, tSesaat - 0.35, {
    size: 18, icon: 'cross'
  });
  drawSolidPill(act3, 960, 778, 'Kepercayaan B2B Dibangun dari Rangkaian Interaksi Konsisten di Banyak Pihak ✓', KK.MINT_DEEP, KK.WHITE_PURE, tKonsisten, {
    size: 19, icon: 'check'
  });

  const KFS_3 = [
    [0.00,  945, 540, 1.00],
    [5.80,  960, 535, 1.03],
    [11.65, 975, 538, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    applyActCam(act3, KFS_3, lt);

    drawStrokeProgress(relayLine1, 550, t, tRangkaian, 0.70);
    drawStrokeProgress(relayLine2, 550, t, tBanyak - 0.30, 0.70);

    animateSceneActor(darma3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'typingSeated' },
      { t: tPenting,   dur: 0.85, pose: 'inspectMonitorSeated' },
      { t: tKonsisten, dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
    animateSceneActor(wulan3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'inspectMonitorSeated' },
      { t: tPercaya,   dur: 0.85, pose: 'typingSeated' },
      { t: tBanyak,    dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
    animateSceneActor(joko3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'typingSeated' },
      { t: tRangkaian, dur: 0.85, pose: 'presentLeft' },
      { t: tKonsisten, dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
  });
})();

/* ============================================================================
   SCENE 04 (00:40.25 – 01:01.95 · Shots 03C, 03D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S07 & S08 of TC002_L3_KB1_LU3):
   - Act 4a (0.00..9.50s local): Two Real Workplace Traps on the Floor (floorY = 845):
     Left: Jebakan 1 — Seated rep waiting passively beside a silent red telephone
     ("Hanya Menunggu Pelanggan Menghubungi Lebih Dulu ✗").
     Right: Jebakan 2 — Locked executive booth ("PENENTU KEPUTUSAN TERABAIKAN · 0 KONTAK")
     next to Mas Joko's busy warehouse desk ("Terlalu Sering ke Pihak Mudah Dijangkau ✗").
   - Act 4b (9.50..21.70s local): Modeled on S08 of TC002_L3_KB1_LU3 (floorY = 855).
     Framed by two gold Pilar Batas Kewenangan Perusahaan, Rani walks in with Easy-Ease
     and locks 4 Grounded Decision Podiums:
       1. SIAPA yang Dihubungi
       2. KAPAN Waktunya
       3. SALURAN Komunikasi Apa
       4. TUJUAN Setiap Interaksi
============================================================================ */
(function buildScene04() {
  const B = 40.25, E = 61.95;
  const s = createStage('sc04_jebakan_dan_kewenangan', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 845 });

  const tJebakan  = B + wordLt('03C', 'jebakan', 2.05);
  const tMenunggu = B + wordLt('03C', 'menunggu', 3.75);
  const tMudah    = B + wordLt('03C', 'mudah', 6.70);
  const tAbai     = B + wordLt('03C', 'terabaikan', 10.10);
  const tAct4b    = 10.65;
  const tWenang   = B + wordLt('03D', 'kewenangan', 11.40);
  const tSiapa    = B + 14.30;
  const tKapan    = B + 15.65;
  const tSaluran  = B + 16.95;
  const tTujuan   = B + 18.20;

  // ---------------- ACT 4A (0.00..10.65s local): TWO WORKPLACE TRAPS ----------------
  const act4a = G({}, s.hero);
  drawSolidPill(act4a, 960, 72, 'DUA JEBAKAN INTERAKSI TANPA RENCANA', KK.CRIMSON_DEEP, KK.GOLD_WARM, B + 0.12, {
    size: 20, allCaps: true
  });

  // Center Divider Pillar
  R(944, 145, 32, 700, '#2A1233', 8, act4a);
  R(956, 165, 8, 660, KK.CORAL_CRISIS, 4, act4a, { opacity: '0.65' });

  // LEFT ZONE: Jebakan 1 — Menunggu Pelanggan Menghubungi Lebih Dulu
  const trap1G = G({}, act4a);
  const repWait = mkKurzSeatedActor(trap1G, 415, 845, 0.78, 'staff_manual', 1, {
    monCol: KK.CORAL_CRISIS,
    deskW: 225
  });
  setCharMoodFace(repWait.ch, 'sad');

  // Side table with silent red rotary/desk phone ("0 Panggilan Masuk")
  drawEnvTable(trap1G, 725, 845, 165, 122, KK.WOOD_DARK, '#24122E');
  R(695, 695, 60, 28, KK.CORAL_CRISIS, 8, trap1G);
  R(685, 683, 80, 14, '#FF6B8B', 7, trap1G);

  const bubTrap1 = drawKokBisaBubbleChat(
    trap1G, 415, 390,
    'Tunggu pelanggan menelpon duluan saja...',
    'Kok belum ada kabar sama sekali ya?',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubTrap1.el, 415, 390, tMenunggu, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    trap1G, 520, 225, 690, 132,
    'JEBAKAN 1 · PASIF & REAKTIF',
    'Hanya Menunggu Pelanggan Menghubungi Lebih Dulu',
    'Tidak Ada Inisiatif Strategis dari Pengelola Akun ✗',
    KK.CORAL_CRISIS, tJebakan,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // RIGHT ZONE: Jebakan 2 — Terlalu Sering ke Pihak Mudah, Penentu Keputusan Terabaikan
  const trap2G = G({}, act4a);
  // Locked glass booth for Pengambil Keputusan Utama (x = 1155, y = 845)
  R(1055, 365, 220, 480, '#1C102B', 14, trap2G);
  R(1073, 385, 184, 235, 'rgba(255, 77, 109, 0.14)', 10, trap2G);
  R(1073, 470, 184, 38, KK.CRIMSON_DEEP, 8, trap2G);
  TX(1165, 494, 'PENENTU: 0 KONTAK ✗', 13.5, KK.WHITE_PURE, trap2G, { weight: 700 });

  // Mas Joko seated at warehouse desk on far right (x = 1525, y = 845)
  const joko4a = mkKurzSeatedActor(trap2G, 1525, 845, 0.76, 'joko', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 215
  });

  drawWorkstationPlaque(
    trap2G, 1430, 225, 690, 132,
    'JEBAKAN 2 · SALAH SASARAN PRIORITAS',
    'Terlalu Sering ke Pihak yang Mudah Dijangkau',
    'Pengambil Keputusan Utama Justru Terabaikan ✗',
    KK.AMBER_HOT, tMudah,
    { icon: 'cross' }
  );

  drawSolidPill(act4a, 960, 778, 'Tanpa Rencana: Reaktif Menunggu ATAU Sibuk di Pihak Mudah Sementara Penentu Terabaikan ✗', KK.NAVY_CARD, KK.WHITE_PURE, tAbai - 0.35, {
    size: 18, icon: 'cross'
  });

  // ---------------- ACT 4B (10.65..21.70s local): 4 DECISIONS WITHIN AUTHORITY CORRIDOR ----------------
  const act4b = G({ opacity: '0' }, s.hero);
  act4b.__subTransMode = 'dollyPanRight';

  // Calm Command Backdrop for Act 4b so authority corridor feels empowering & clear
  R(-400, -240, 2720, 1085, 'url(#kkSkyCyan)', 0, act4b, { 'data-bg-fixed': '1' });
  R(-400, 845, 2720, 420, 'url(#kkFloorCyan)', 0, act4b, { 'data-bg-fixed': '1' });
  R(-400, 843, 2720, 5, KK.GOLD_WARM, 0, act4b, { opacity: '0.65', 'data-bg-fixed': '1' });

  drawSolidPill(act4b, 960, 72, 'EMPAT KEPUTUSAN MANDIRI DALAM BATAS KEWENANGAN PERUSAHAAN', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct4b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Left & Right Architectural Authority Pillars ("BATAS KEWENANGAN PERUSAHAAN" — Modeled on S08 of TC002_L3_KB1_LU3)
  [445, 1815].forEach((px) => {
    R(px - 18, 155, 36, 690, '#142B5E', 8, act4b);
    R(px - 5, 175, 10, 650, KK.GOLD_WARM, 4, act4b, { opacity: '0.75' });
  });

  // Rani walking smoothly into the authority zone on the left (x: 175 -> 295, y = 845)
  const rani4b = mkKurzChar(act4b, 175, 845, 0.80, 'rani', 1);

  // 4 Grounded Decision Podiums inside the Authority Corridor (x = 615, 925, 1235, 1545)
  drawFloorPodiumCard(
    act4b, 615, 845, 278, 250,
    'KEPUTUSAN 1 · SASARAN',
    'SIAPA Dihubungi',
    'Prioritas Peran & Penentu',
    KK.CYAN_SOFT, tSiapa,
    { cardCY: 455, titleSize: 18, subSize: 13.5, pillStr: 'Pak Darma · Bu Wulan ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 925, 845, 278, 250,
    'KEPUTUSAN 2 · WAKTU',
    'KAPAN Waktunya',
    'Momentum & Siklus Tinjauan',
    KK.GOLD_WARM, tKapan,
    { cardCY: 435, titleSize: 18, subSize: 13.5, pillStr: 'Jadwal Terencana ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 1235, 845, 278, 250,
    'KEPUTUSAN 3 · MEDIA',
    'SALURAN Apa',
    'Rapat Resmi · Dokumen · Telp',
    KK.TEAL_BRIGHT, tSaluran,
    { cardCY: 415, titleSize: 18, subSize: 13.5, badgeInk: KK.WHITE_PURE, pillStr: 'Saluran Efektif ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 1545, 845, 278, 250,
    'KEPUTUSAN 4 · TARGET',
    'TUJUAN Interaksi',
    'Hasil Spesifik Tiap Kontak',
    KK.MINT_VIVID, tTujuan,
    { cardCY: 395, titleSize: 18, subSize: 13.5, pillStr: 'Target Keputusan Jelas ✓', icon: 'check' }
  );

  drawSolidPill(act4b, 1130, 778, 'Diputuskan Sendiri oleh Pengelola Akun dalam Batas Kewenangan Perusahaan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tWenang + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_4A = [
    [0.00,  950, 540, 1.00],
    [5.20,  965, 536, 1.03],
    [10.65, 975, 536, 1.03]
  ];
  const KFS_4B = [
    [10.65, 960, 540, 1.00],
    [16.20, 975, 536, 1.03],
    [21.70, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u4b = subEnv(lt, tAct4b, null, 0.60, 0.55);
    const u4a = smoothUnderOp(u4b);

    showAct(act4a, u4a);
    showAct(act4b, u4b);
    applyActCam(act4a, KFS_4A, lt);
    applyActCam(act4b, KFS_4B, lt);

    if (u4a > 0.01) {
      animateSceneActor(repWait.ch, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'idleWaitSeated' },
        { t: tMenunggu, dur: 0.85, pose: 'checkWatch' }
      ], false, B);
      animateSceneActor(joko4a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tMudah,   dur: 0.85, pose: 'presentRight' }
      ], false, B);
    }
    if (u4b > 0.01) {
      animateCharWalkSegment(rani4b, t, 175, 295, 845, 0.80, B + tAct4b, 1.75, 'presentRight', 'pointRight', true, B);
    }
  });
})();

/* ============================================================================
   SCENE 05 (01:01.95 – 01:33.60 · Shots 04A, 04B, 04C, 04D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S05 & S16 of TC002_L3_KB1_LU3):
   - Act 5a (0.00..13.85s local): 5 Grounded Buying Center Podiums across the Office Floor (floorY = 845):
     Rani & Nadia map the 5 decision roles in a business customer organization:
       1. Pengguna Sehari-hari
       2. Pemberi Pengaruh Teknis
       3. Pembeli (Pengadaan)
       4. Pengambil Keputusan Akhir
       5. Penjaga Akses Informasi
   - Act 5b (13.85..22.75s local): Inside PT Mitra Logistik's Internal Conference Room (without Rani!):
     Mas Joko (Champion Internal) walks up to the presentation screen ("WAKTU TUNGGU GUDANG -28%")
     and actively advocates Rani's solution in front of seated Pak Darma and Bu Wulan!
   - Act 5c (22.75..31.65s local): Real 3-Workstation Mapping at PT Mitra Logistik (floorY = 845):
     Pak Darma (Pengambil Keputusan), Bu Wulan (Pembeli / Pengadaan), Mas Joko (Pengguna & Champion Internal).
============================================================================ */
(function buildScene05() {
  const B = 61.95, E = 93.60;
  const s = createStage('sc05_lima_peran_dan_champion', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tLima      = B + wordLt('04B', 'lima', 4.65);
  const tPengguna  = B + wordLt('04B', 'pengguna', 6.15);
  const tPengaruh  = B + wordLt('04B', 'pengaruh', 7.45);
  const tPembeli   = B + wordLt('04B', 'pembeli', 9.05);
  const tKeputusan = B + wordLt('04B', 'keputusan', 10.80);
  const tPenjaga   = B + wordLt('04B', 'penjaga', 12.15);

  const tAct5b     = 13.85;
  const tChampion  = B + wordLt('04C', 'champion', 16.95);
  const tManfaat   = B + wordLt('04C', 'manfaat', 18.85);
  const tRapatInt  = B + wordLt('04C', 'rapat', 21.85);

  const tAct5c     = 22.85;
  const tDarma     = B + wordLt('04D', 'darma', 24.30);
  const tWulan     = B + wordLt('04D', 'wulan', 26.25);
  const tJoko      = B + wordLt('04D', 'joko', 28.45);

  // ---------------- ACT 5A (0.00..13.85s local): 5 BUYING CENTER PODIUMS ON THE FLOOR ----------------
  const act5a = G({}, s.hero);
  drawFiveSteppingStones(act5a, 1, 0);
  drawSolidPill(act5a, 1020, 72, 'LANGKAH 1 · MENGENALI 5 PERAN DI SISI PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19.5, allCaps: true
  });

  // Nadia & Rani on the left floor (x = 125 & x = 235 -> 325)
  const nadia5a = mkKurzChar(act5a, 125, 845, 0.76, 'nadia', 1);
  const rani5a  = mkKurzChar(act5a, 225, 845, 0.80, 'rani', 1);

  const ROLE_PODIUMS = [
    { cx: 560,  cy: 470, badge: 'PERAN 1', title: 'Pengguna Harian',   sub: 'Operasional Lapangan', pill: 'Pemakai Langsung', col: KK.CYAN_SOFT,   t0: tPengguna },
    { cx: 830,  cy: 450, badge: 'PERAN 2', title: 'Pemberi Pengaruh',  sub: 'Kajian Spesifikasi',   pill: 'Penilai Teknis',   col: KK.TEAL_BRIGHT, t0: tPengaruh, badgeInk: KK.WHITE_PURE },
    { cx: 1100, cy: 430, badge: 'PERAN 3', title: 'Pembeli Resmi',     sub: 'Bagian Pengadaan',     pill: 'Kontrak & Harga',  col: KK.GOLD_WARM,   t0: tPembeli },
    { cx: 1370, cy: 410, badge: 'PERAN 4', title: 'Penentu Keputusan', sub: 'Otoritas Akhir',       pill: 'Persetujuan Final',col: KK.MINT_VIVID,  t0: tKeputusan },
    { cx: 1640, cy: 390, badge: 'PERAN 5', title: 'Penjaga Akses',     sub: 'Pengatur Informasi',   pill: 'Gerbang Komunikasi',col: KK.AMBER_HOT,  t0: tPenjaga }
  ];

  ROLE_PODIUMS.forEach((rp) => {
    drawFloorPodiumCard(
      act5a, rp.cx, 845, 246, 238,
      rp.badge, rp.title, rp.sub, rp.col, rp.t0,
      { cardCY: rp.cy, titleSize: 17.5, subSize: 13.5, badgeInk: rp.badgeInk || KK.INK_DARK, pillStr: rp.pill, icon: 'check' }
    );
  });

  drawSolidPill(act5a, 1060, 778, 'Keputusan Bisnis Melibatkan 5 Peran: Pengguna, Pengaruh, Pembeli, Penentu, & Penjaga Akses', KK.NAVY_CARD, KK.WHITE_PURE, tLima, {
    size: 18
  });

  // ---------------- ACT 5B (13.85..22.85s local): CHAMPION INTERNAL IN INTERNAL MEETING (SHOW, DON'T TELL!) ----------------
  const act5b = G({ opacity: '0' }, s.hero);
  act5b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act5b, 960, 72, 'PERAN PENDUKUNG INTERNAL (CHAMPION) DI RUANG RAPAT PELANGGAN', KK.NAVY_CARD, KK.MINT_VIVID, B + tAct5b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Floor-standing Presentation Easel / Monitor on Left of PT Mitra Logistik's Conference Room (x = 420, y = 845)
  const screenG = G({}, act5b);
  R(395, 560, 26, 285, '#132852', 6, screenG);
  R(330, 828, 156, 17, '#1B3770', 6, screenG);
  R(150, 225, 535, 345, KK.NAVY_CARD, 20, screenG, { filter: 'url(#propRimShadow)' });
  R(150, 225, 535, 48, KK.MINT_VIVID, 18, screenG);
  TX(417, 256, 'SIMULASI MANFAAT SOLUSI · DATA GUDANG', 15.5, KK.INK_DARK, screenG, { weight: 700, 'letter-spacing': '0.04em' });
  TX(417, 325, 'Waktu Tunggu Bongkar-Muat Turun -28%', 20, KK.WHITE_PURE, screenG, { weight: 600 });
  // Before vs After bar visual inside screen
  R(210, 365, 380, 34, '#3B1C38', 8, screenG);
  TX(400, 388, 'Sebelum: Antrean Gudang 4,2 Jam ✗', 14.5, '#FFD1DC', screenG, { weight: 600 });
  R(210, 415, 270, 34, KK.MINT_DEEP, 8, screenG);
  TX(345, 438, 'Sesudah Solusi: 3,0 Jam (-28%) ✓', 14.5, KK.WHITE_PURE, screenG, { weight: 600 });
  R(190, 480, 455, 56, '#0E1F46', 14, screenG);
  TX(417, 514, 'Merasakan Langsung Manfaat Solusi Kita ✓', 16, KK.GOLD_WARM, screenG, { weight: 600 });

  // Mas Joko (Champion Internal) walking up in the center (x: 785 -> 915, y = 845) presenting to Pak Darma & Bu Wulan!
  const joko5b = mkKurzChar(act5b, 785, 845, 0.80, 'joko', 1);

  const bubJoko5b = drawKokBisaBubbleChat(
    act5b, 915, 370,
    'Pak Darma, Bu Wulan, solusi ini terbukti',
    'memangkas waktu tunggu gudang kami 28%!',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubJoko5b.el, 915, 370, tChampion, { dy: 16, dur: 0.48 });

  // Seated Pak Darma (x = 1315) & Seated Bu Wulan (x = 1655) listening & nodding in their internal meeting
  const darma5b = mkKurzSeatedActor(act5b, 1315, 845, 0.76, 'darma', -1, {
    monCol: KK.GOLD_WARM,
    deskW: 215
  });
  const wulan5b = mkKurzSeatedActor(act5b, 1655, 845, 0.76, 'wulan', -1, {
    monCol: KK.CYAN_SOFT,
    deskW: 215
  });

  drawWorkstationPlaque(
    act5b, 1485, 235, 620, 128,
    'CHAMPION INTERNAL (PENDUKUNG DI DALAM PELANGGAN)',
    'Ikut Memperjuangkan Solusimu di Rapat Internal Mereka',
    'Mendorong Persetujuan Saat Kamu Tidak di Ruangan ✓',
    KK.GOLD_WARM, tManfaat,
    { icon: 'check' }
  );

  drawSolidPill(act5b, 960, 778, 'Champion Internal: Merasakan Manfaat Solusi & Memperjuangkannya di Rapat Internal ✓', KK.MINT_DEEP, KK.WHITE_PURE, tRapatInt - 0.35, {
    size: 18.5, icon: 'check'
  });

  // ---------------- ACT 5C (22.85..31.65s local): PT MITRA LOGISTIK 3-ROLE MAPPING ----------------
  const act5c = G({ opacity: '0' }, s.hero);
  act5c.__subTransMode = 'dollyPanRight';

  drawSolidPill(act5c, 960, 72, 'PEMETAAN PERAN NYATA DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct5c + 0.12, {
    size: 20, allCaps: true
  });

  const darma5c = mkKurzSeatedActor(act5c, 405, 845, 0.78, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 230
  });
  const wulan5c = mkKurzSeatedActor(act5c, 955, 845, 0.78, 'wulan', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 230
  });
  const joko5c  = mkKurzSeatedActor(act5c, 1505, 845, 0.78, 'joko', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  drawWorkstationPlaque(
    act5c, 405, 255, 510, 148,
    '1. PAK DARMA · KEPALA OPERASIONAL',
    'Peran: PENGAMBIL KEPUTUSAN',
    'Otoritas Penentu Persetujuan Akhir ✓',
    KK.GOLD_WARM, tDarma,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act5c, 955, 255, 510, 148,
    '2. BU WULAN · BAGIAN PENGADAAN',
    'Peran: PEMBELI RESMI',
    'Mengurus Proses Pengadaan & Kontrak ✓',
    KK.CYAN_SOFT, tWulan,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act5c, 1505, 255, 510, 148,
    '3. MAS JOKO · KOORDINATOR GUDANG',
    'Peran: PENGGUNA & CHAMPION',
    'Pendukung Internal di Lapangan ✓',
    KK.MINT_VIVID, tJoko,
    { icon: 'check' }
  );

  drawSolidPill(act5c, 960, 778, 'PT Mitra Logistik: Pak Darma (Penentu) · Bu Wulan (Pembeli) · Mas Joko (Champion) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tJoko + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_5A = [
    [0.00,  945, 540, 1.00],
    [7.20,  970, 536, 1.03],
    [13.85, 980, 536, 1.03]
  ];
  const KFS_5B = [
    [13.85, 950, 540, 1.00],
    [18.50, 970, 536, 1.03],
    [22.85, 975, 536, 1.03]
  ];
  const KFS_5C = [
    [22.85, 950, 540, 1.00],
    [27.20, 965, 536, 1.03],
    [31.65, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u5bRaw = subEnv(lt, tAct5b, tAct5c, 0.58, 0.58);
    const u5c    = subEnv(lt, tAct5c, null, 0.58, 0.55);
    const u5b    = clamp01(u5bRaw * smoothUnderOp(u5c));
    const u5a    = clamp01(smoothUnderOp(subEnv(lt, tAct5b, null, 0.58, 0.55)));

    showAct(act5a, u5a);
    showAct(act5b, u5b);
    showAct(act5c, u5c);
    applyActCam(act5a, KFS_5A, lt);
    applyActCam(act5b, KFS_5B, lt);
    applyActCam(act5c, KFS_5C, lt);

    if (u5a > 0.01) {
      animateCharWalkSegment(rani5a, t, 225, 325, 845, 0.80, B + 0.00, 1.75, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia5a, t, [
        { t: B + 0.00,   dur: 0.00, pose: 'presentRight' },
        { t: tPembeli,   dur: 0.85, pose: 'pointRight' }
      ], false, B);
    }
    if (u5b > 0.01) {
      animateCharWalkSegment(joko5b, t, 785, 915, 845, 0.80, B + tAct5b, 1.65, 'presentRight', 'presentBoth', false, B);
      animateSceneActor(darma5b.ch, t, [
        { t: B + tAct5b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tManfaat,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(wulan5b.ch, t, [
        { t: B + tAct5b, dur: 0.00, pose: 'typingSeated' },
        { t: tRapatInt,  dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u5c > 0.01) {
      animateSceneActor(darma5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tDarma,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(wulan5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'typingSeated' },
        { t: tWulan,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(joko5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'presentLeft' },
        { t: tJoko,      dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();


/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU3 CHARACTER-DRIVEN NARRATIVE STORYTELLING ("SHOW, DON'T TELL")
   PART 2: SCENES SC06 .. SC10 (01:33.60 – 03:41.07)
   - 100% TC002_L3_KB1_LU3 Character Proportions (mkKurzChar + mkKurzSeatedActor + animateCharWalkSegment)
   - Grounded Real-World Workplace Dioramas on the Room Floor (0% Giant Slide-Board Containers!)
============================================================================ */

/* ============================================================================
   SCENE 06 (01:33.60 – 02:10.20 · Shots 05A, 05B, 05C, 05D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S06, S12, & S17 of TC002_L3_KB1_LU3):
   - Act 6a (0.00..9.00s local): 7 Rising Floor Gauge Podiums (-3 to +3) + Frosted Glass Booth
     for "KODE U · BELUM DIKENAL" on the right floor (floorY = 845).
   - Act 6b (9.00..22.30s local): Modeled directly on S06 (s06_step1_balance_scale) of TC002_L3_KB1_LU3.
     Rani operates the Giant Brass Balance Scale on the floor (x = 1090, y = 845):
       * Left Pan: Pink feather weight "Keramahan Bukanlah Bukti ✗"
       * Right Pan: 3 Heavy Solid Behavioral Evidence Plaques ("1. Rutin Memulai Kontak ✓",
         "2. Terbuka Berbagi Informasi ✓", "3. Sebutan Positif Perusahaan ✓") tipping the beam +13.5°!
   - Act 6c (22.30..36.60s local): Modeled on S17 of TC002_L3_KB1_LU3.
     Rani stands beside seated Nadia as Nadia types the 2 verified dated dossiers:
       * Pak Darma: Skor 0 (Netral) · 14 Okt 2026 · Belum Pernah Membalas Pesan
       * Mas Joko: Skor +2 (Pendukung) · 14 Okt 2026 · Menelpon 5x/Minggu & Berbagi Data Gudang ✓
============================================================================ */
(function buildScene06() {
  const B = 93.60, E = 130.20;
  const s = createStage('sc06_skala_dan_timbangan_bukti', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 845 });

  const tSkala    = B + wordLt('05A', 'skala', 2.85);
  const tMinus3   = B + wordLt('05A', 'minus', 3.70);
  const tPlus3    = B + wordLt('05A', 'plus', 5.30);
  const tBelum    = B + wordLt('05A', 'belum', 7.35);
  const tKodeU    = B + wordLt('05A', 'kode', 9.05);

  const tAct6b    = 9.65;
  const tRamah    = B + wordLt('05B', 'keramahan', 12.15);
  const tPerilaku = B + wordLt('05B', 'perilaku', 14.95);
  const tKontak   = B + wordLt('05C', 'kontak', 17.55);
  const tBerbagi  = B + wordLt('05C', 'berbagi', 19.65);
  const tSebutan  = B + wordLt('05C', 'sebutan', 22.10);

  const tAct6c    = 23.20;
  const tTanggal  = B + wordLt('05C', 'tanggal', 24.15);
  const tDarma0   = B + wordLt('05D', 'darma', 26.85);
  const tNol      = B + wordLt('05D', 'nol', 28.45);
  const tJoko2    = B + wordLt('05D', 'joko', 32.05);
  const tPlus2    = B + wordLt('05D', 'dua', 33.85);

  // ---------------- ACT 6A (0.00..9.65s local): 7 RISING FLOOR GAUGE PODIUMS (-3..+3) & KODE U BOOTH ----------------
  const act6a = G({}, s.hero);
  drawFiveSteppingStones(act6a, 2, 1);
  drawSolidPill(act6a, 1020, 72, 'LANGKAH 2 · MENILAI KEKUATAN HUBUNGAN (SKALA -3 S.D. +3 & KODE U)', KK.NAVY_CARD, KK.CYAN_SOFT, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani walking smoothly in on the left (x: 135 -> 235, y = 845)
  const rani6a = mkKurzChar(act6a, 135, 845, 0.80, 'rani', 1);

  const SCALE_STEPS = [
    { x: 430,  val: '-3', lbl: 'Menolak',   col: KK.CRIMSON_DEEP, h: 170, t0: tSkala },
    { x: 580,  val: '-2', lbl: 'Menghambat',col: KK.CORAL_CRISIS, h: 205, t0: tMinus3 },
    { x: 730,  val: '-1', lbl: 'Ragu-ragu', col: '#D96B43',       h: 240, t0: tMinus3 + 0.25 },
    { x: 880,  val: '0',  lbl: 'Netral',    col: KK.GOLD_WARM,    h: 275, t0: tMinus3 + 0.50 },
    { x: 1030, val: '+1', lbl: 'Terbuka',   col: KK.CYAN_SOFT,    h: 310, t0: tPlus3 - 0.35 },
    { x: 1180, val: '+2', lbl: 'Pendukung', col: KK.TEAL_BRIGHT,  h: 345, t0: tPlus3 - 0.10 },
    { x: 1330, val: '+3', lbl: 'Champion',  col: KK.MINT_VIVID,   h: 380, t0: tPlus3 + 0.15 }
  ];

  SCALE_STEPS.forEach((st) => {
    const podG = G({ opacity: '0', 'data-self-tf': '1' }, act6a);
    const cy = 845 - st.h / 2;
    EL(0, st.h / 2, 58, 9, 'rgba(5, 10, 25, 0.35)', podG);
    R(-56, -st.h / 2, 112, st.h, KK.NAVY_CARD, 16, podG, { filter: 'url(#propRimShadow)' });
    R(-56, -st.h / 2, 112, 54, st.col, 16, podG);
    TX(0, -st.h / 2 + 37, st.val, 25, (st.val === '0' || st.val === '+1' || st.val === '+3') ? KK.INK_DARK : KK.WHITE_PURE, podG, { weight: 700 });
    TX(0, -st.h / 2 + 88, st.lbl, 14.5, KK.WHITE_PURE, podG, { weight: 600 });
    R(-42, st.h / 2 - 22, 84, 8, st.col, 4, podG, { opacity: '0.65' });
    animateEasyProp(podG, st.x, cy, st.t0, { dy: 22, dur: 0.48 });
  });

  // Frosted Glass Booth on the Right Floor for KODE U (Belum Dikenal Sama Sekali — x = 1645, y = 845)
  const kodeUG = G({ opacity: '0', 'data-self-tf': '1' }, act6a);
  EL(0, 215, 165, 12, 'rgba(5, 10, 25, 0.38)', kodeUG);
  R(-175, -215, 350, 430, KK.NAVY_CARD, 22, kodeUG, { filter: 'url(#propRimShadow)' });
  R(-175, -215, 350, 52, KK.AMBER_HOT, 20, kodeUG);
  TX(0, -181, 'KODE U · BELUM DIKENAL', 17, KK.INK_DARK, kodeUG, { weight: 700, 'letter-spacing': '0.045em' });
  CI(0, -68, 56, '#1B366B', kodeUG);
  TX(0, -46, 'U', 64, KK.GOLD_WARM, kodeUG, { weight: 700 });
  TX(0, 32, 'Pihak Baru / Belum Ada Kontak', 16.5, KK.WHITE_PURE, kodeUG, { weight: 600 });
  TX(0, 64, 'Jangan Diberi Skor Tebakan!', 14.5, KK.CYAN_SOFT, kodeUG, { weight: 600 });
  R(-145, 105, 290, 42, '#0E1F46', 14, kodeUG);
  TX(0, 132, 'Tandai dengan Kode U ✓', 15.5, KK.GOLD_WARM, kodeUG, { weight: 600 });
  animateEasyProp(kodeUG, 1645, 630, tBelum, { dy: 24, dur: 0.54 });

  drawSolidPill(act6a, 960, 778, 'Skala Kekuatan Hubungan: -3 (Menolak) s.d. +3 (Pendukung Kuat) · Kode U bila Belum Dikenal', KK.NAVY_CARD, KK.WHITE_PURE, tKodeU - 0.35, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 6B (9.65..23.20s local): GIANT BRASS BALANCE SCALE (MODELED DIRECTLY ON S06 OF TC002_L3_KB1_LU3!) ----------------
  const act6b = G({ opacity: '0' }, s.hero);
  act6b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act6b, 960, 72, 'TIMBANGAN PENILAIAN: KERAMAHAN SEMU VS 3 BUKTI PERILAKU NYATA', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct6b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani6b = mkKurzChar(act6b, 235, 845, 0.80, 'rani', 1);

  // Giant Brass Balance Scale anchored at x = 1090, y = 845 (Identical mechanics to S06 of TC002_L3_KB1_LU3!)
  const scaleOriginX = 1090;
  const scalePivotY  = 350;
  const armSpan      = 385;

  const pillarG = G({ transform: 'translate(' + scaleOriginX + ', 0)' }, act6b);
  EL(0, 845, 215, 15, 'rgba(5, 10, 24, 0.50)', pillarG);
  PA('M -150 845 L -112 806 L 112 806 L 150 845 Z', '#1D3366', pillarG);
  R(-96, 796, 192, 14, KK.GOLD_WARM, 6, pillarG);
  R(-20, scalePivotY, 40, 450, '#1B3163', 10, pillarG);
  R(-7, scalePivotY + 18, 14, 415, KK.CYAN_SOFT, 6, pillarG, { opacity: '0.40' });
  CI(0, scalePivotY, 34, KK.NAVY_CARD, pillarG);
  CI(0, scalePivotY, 17, KK.GOLD_WARM, pillarG);

  const beamG = G({ transform: 'translate(' + scaleOriginX + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  R(-armSpan - 22, -10, (armSpan + 22) * 2, 20, KK.GOLD_WARM, 10, beamG);
  CI(-armSpan, 0, 12, KK.NAVY_CARD, beamG);
  CI(armSpan,  0, 12, KK.NAVY_CARD, beamG);
  PA('M -10 -10 L 0 -58 L 10 -10 Z', KK.CYAN_NEON, beamG);

  // Left Pan: "Keramahan Bukanlah Bukti ✗"
  const leftPanG = G({ transform: 'translate(' + (scaleOriginX - armSpan) + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  LN('M 0 0 L -88 190', '#96B3D2', 3.5, leftPanG, { 'data-keep-facial-detail': '1' });
  LN('M 0 0 L 88 190',  '#96B3D2', 3.5, leftPanG, { 'data-keep-facial-detail': '1' });
  PA('M -135 190 L 135 190 L 112 212 L -112 212 Z', '#2B4278', leftPanG);
  R(-122, 184, 244, 8, KK.CORAL_CRISIS, 4, leftPanG);

  const ramahCard = G({ opacity: '0', 'data-self-tf': '1' }, leftPanG);
  R(-188, 56, 376, 122, '#3D1E36', 18, ramahCard, { filter: 'url(#propRimShadow)' });
  R(-188, 56, 376, 38, KK.PINK_WEAK, 16, ramahCard);
  TX(0, 81, 'ASUMSI SUBJEKTIF ✗', 14.5, KK.INK_DARK, ramahCard, { weight: 700, 'letter-spacing': '0.04em' });
  TX(-14, 118, 'Keramahan Bukanlah Bukti', 17.5, KK.WHITE_PURE, ramahCard, { weight: 600 });
  TX(-14, 148, 'Sopan Belum Tentu Mendukung ✗', 13.8, '#FFD0DC', ramahCard, { weight: 500 });
  drawAnimCross(ramahCard, 158, 128, tRamah + 0.25, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  animateEasyProp(ramahCard, 0, 0, tRamah - 0.20, { dy: -22, dur: 0.48 });

  // Right Pan: 3 Heavy Solid Behavioral Evidence Plaques
  const rightPanG = G({ transform: 'translate(' + (scaleOriginX + armSpan) + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  LN('M 0 0 L -88 190', '#96B3D2', 3.5, rightPanG, { 'data-keep-facial-detail': '1' });
  LN('M 0 0 L 88 190',  '#96B3D2', 3.5, rightPanG, { 'data-keep-facial-detail': '1' });
  PA('M -150 190 L 150 190 L 124 214 L -124 214 Z', '#1D4E6B', rightPanG);
  R(-136, 184, 272, 8, KK.MINT_VIVID, 4, rightPanG);

  const EV_BLOCKS = [
    { yTop: 120, col: KK.TEAL_BRIGHT, txt: '1. Rutin Memulai Kontak ✓',      t0: tKontak,  ink: KK.WHITE_PURE },
    { yTop: 52,  col: KK.CYAN_SOFT,   txt: '2. Terbuka Berbagi Informasi ✓', t0: tBerbagi, ink: KK.INK_DARK },
    { yTop: -16, col: KK.MINT_VIVID,  txt: '3. Sebutan Positif Perusahaan ✓',t0: tSebutan, ink: KK.INK_DARK }
  ];
  EV_BLOCKS.forEach((eb) => {
    const bG = G({ opacity: '0', 'data-self-tf': '1' }, rightPanG);
    R(-175, eb.yTop, 350, 58, eb.col, 14, bG, { filter: 'url(#propRimShadow)' });
    TX(0, eb.yTop + 36, eb.txt, 17, eb.ink, bG, { weight: 600 });
    animateEasyProp(bG, 0, 0, eb.t0 - 0.15, { dy: -24, dur: 0.48 });
  });

  drawSolidPill(act6b, 960, 778, 'Penilaian Skor Wajib Didasarkan pada Bukti Perilaku Nyata, Bukan Sekadar Keramahan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tPerilaku, {
    size: 18.5, icon: 'check'
  });

  // ---------------- ACT 6C (23.20..36.60s local): DATED EVIDENCE DOSSIERS (PAK DARMA 0 vs MAS JOKO +2) ----------------
  const act6c = G({ opacity: '0' }, s.hero);
  act6c.__subTransMode = 'dollyPanRight';

  drawSolidPill(act6c, 960, 72, 'CATATAN BUKTI PERILAKU BERTANGGAL DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct6c + 0.12, {
    size: 19.5, allCaps: true
  });

  // Rani standing on left (x = 205) beside seated Nadia typing at her CRM workstation (x = 495, y = 845)
  const rani6c  = mkKurzChar(act6c, 205, 845, 0.80, 'rani', 1);
  const nadia6c = mkKurzSeatedActor(act6c, 495, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Dossier 1: Pak Darma (Skor 0 · Netral) at x = 1045, y = 435
  const dosDarma = G({ opacity: '0', 'data-self-tf': '1' }, act6c);
  R(-235, -210, 470, 420, KK.NAVY_CARD, 22, dosDarma, { filter: 'url(#propRimShadow)' });
  R(-235, -210, 470, 54, KK.GOLD_WARM, 20, dosDarma);
  TX(0, -176, 'PAK DARMA · KEPALA OPERASIONAL', 16.5, KK.INK_DARK, dosDarma, { weight: 700, 'letter-spacing': '0.04em' });
  R(-185, -134, 370, 34, '#10224A', 10, dosDarma);
  TX(0, -112, 'Tanggal Catatan: 14 Oktober 2026', 14.5, KK.CYAN_SOFT, dosDarma, { weight: 600 });
  CI(0, -28, 56, '#1E356B', dosDarma);
  TX(0, -8, '0', 56, KK.GOLD_WARM, dosDarma, { weight: 700 });
  TX(0, 56, 'Status: NETRAL (Skor 0)', 18.5, KK.WHITE_PURE, dosDarma, { weight: 600 });
  R(-205, 84, 410, 96, '#0E1D42', 14, dosDarma);
  TX(0, 120, 'Bukti Perilaku Tercatat:', 14.5, KK.GOLD_WARM, dosDarma, { weight: 600 });
  TX(0, 152, 'Belum Pernah Membalas Pesan', 16.5, KK.WHITE_PURE, dosDarma, { weight: 600 });
  animateEasyProp(dosDarma, 1045, 435, tDarma0 - 0.30, { dy: 24, dur: 0.54 });

  // Dossier 2: Mas Joko (Skor +2 · Pendukung) at x = 1575, y = 435
  const dosJoko = G({ opacity: '0', 'data-self-tf': '1' }, act6c);
  R(-235, -210, 470, 420, KK.NAVY_CARD, 22, dosJoko, { filter: 'url(#propRimShadow)' });
  R(-235, -210, 470, 54, KK.MINT_VIVID, 20, dosJoko);
  TX(0, -176, 'MAS JOKO · KOORDINATOR GUDANG', 16.5, KK.INK_DARK, dosJoko, { weight: 700, 'letter-spacing': '0.04em' });
  R(-185, -134, 370, 34, '#10224A', 10, dosJoko);
  TX(0, -112, 'Tanggal Catatan: 14 Oktober 2026', 14.5, KK.CYAN_SOFT, dosJoko, { weight: 600 });
  CI(0, -28, 56, KK.MINT_DEEP, dosJoko);
  TX(0, -8, '+2', 52, KK.WHITE_PURE, dosJoko, { weight: 700 });
  TX(0, 56, 'Status: PENDUKUNG AKTIF (+2)', 18.5, KK.MINT_VIVID, dosJoko, { weight: 600 });
  R(-205, 84, 410, 96, '#0E1D42', 14, dosJoko);
  TX(0, 120, 'Bukti Perilaku Tercatat:', 14.5, KK.MINT_VIVID, dosJoko, { weight: 600 });
  TX(0, 152, 'Rutin Menelpon & Berbagi Data ✓', 16.5, KK.WHITE_PURE, dosJoko, { weight: 600 });
  drawAnimCheck(dosJoko, 195, -28, tPlus2 + 0.25, 16, KK.WHITE_PURE, KK.MINT_VIVID);
  animateEasyProp(dosJoko, 1575, 435, tJoko2 - 0.30, { dy: 24, dur: 0.54 });

  drawSolidPill(act6c, 960, 778, 'Catat Bukti Perilaku & Tanggalnya: Pak Darma Skor 0 (Netral) · Mas Joko Skor +2 (Pendukung) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tTanggal, {
    size: 18, icon: 'check'
  });

  const KFS_6A = [
    [0.00, 950, 540, 1.00],
    [4.80, 970, 536, 1.03],
    [9.65, 980, 536, 1.03]
  ];
  const KFS_6B = [
    [9.65,  960, 540, 1.00],
    [16.50, 975, 535, 1.03],
    [23.20, 965, 538, 1.01]
  ];
  const KFS_6C = [
    [23.20, 950, 540, 1.00],
    [30.00, 975, 536, 1.03],
    [36.60, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u6bRaw = subEnv(lt, tAct6b, tAct6c, 0.58, 0.58);
    const u6c    = subEnv(lt, tAct6c, null, 0.58, 0.55);
    const u6b    = clamp01(u6bRaw * smoothUnderOp(u6c));
    const u6a    = clamp01(smoothUnderOp(subEnv(lt, tAct6b, null, 0.58, 0.55)));

    showAct(act6a, u6a);
    showAct(act6b, u6b);
    showAct(act6c, u6c);
    applyActCam(act6a, KFS_6A, lt);
    applyActCam(act6b, KFS_6B, lt);
    applyActCam(act6c, KFS_6C, lt);

    if (u6a > 0.01) {
      animateCharWalkSegment(rani6a, t, 135, 235, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
    }
    if (u6b > 0.01) {
      // Pure Easy-Ease Balance Scale Beam Physics (Identical to S06 of TC002_L3_KB1_LU3!)
      const wLeft  = easeInOutCubic(clamp01((t - tRamah) / 0.80));
      const wEv1   = easeInOutCubic(clamp01((t - tKontak) / 0.75));
      const wEv2   = easeInOutCubic(clamp01((t - tBerbagi) / 0.75));
      const wEv3   = easeInOutCubic(clamp01((t - tSebutan) / 0.75));
      const deg = -10.0 * wLeft + 9.0 * wEv1 + 7.5 * wEv2 + 7.0 * wEv3;
      const rad = deg * Math.PI / 180;
      beamG.setAttribute('transform', 'translate(' + scaleOriginX + ',' + scalePivotY + ') rotate(' + deg.toFixed(2) + ')');
      const lx = scaleOriginX - Math.cos(rad) * armSpan;
      const ly = scalePivotY  - Math.sin(rad) * armSpan;
      const rx = scaleOriginX + Math.cos(rad) * armSpan;
      const ry = scalePivotY  + Math.sin(rad) * armSpan;
      leftPanG.setAttribute('transform',  'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')');
      rightPanG.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ')');

      animateSceneActor(rani6b, t, [
        { t: B + tAct6b, dur: 0.00, pose: 'presentRight' },
        { t: tKontak,    dur: 0.85, pose: 'pointRight' },
        { t: tSebutan,   dur: 0.85, pose: 'presentBoth' }
      ], true, B);
    }
    if (u6c > 0.01) {
      animateSceneActor(rani6c, t, [
        { t: B + tAct6c, dur: 0.00, pose: 'presentRight' },
        { t: tNol,       dur: 0.85, pose: 'pointRight' },
        { t: tPlus2,     dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia6c.ch, t, [
        { t: B + tAct6c, dur: 0.00, pose: 'typingSeated' },
        { t: tDarma0,    dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tPlus2,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 07 (02:10.20 – 02:28.85 · Shots 06A, 06B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S15 & S10 of TC002_L3_KB1_LU3):
   - Act 7a (0.00..10.20s local): Target Perubahan Terukur + PJ Utama & PJ Cadangan (floorY = 845).
     Rani (PJ Utama, left) and Nadia (PJ Cadangan, right) flank the physical Milestone Target
     Pedestal Table showing Pak Darma's score target: Skor 0 (Netral) -> Target +1 (Terbuka)
     within 1 Review Period, with locked ownership plaques for PJ Utama & PJ Cadangan.
   - Act 7b (10.20..18.65s local): Real 2-Workstation Frequency Allocation on the Floor (floorY = 845):
     Rani allocates monthly contact frequency based on decision role & relationship gap:
       * Seated Pak Darma (Penentu Keputusan & Skor Masih 0) -> Dihubungi Lebih Sering: 3x / Bulan ✓
       * Seated Mas Joko (Hubungan Sudah Kuat +2) -> Cukup Dijaga Berkala: 1x / Bulan ✓
============================================================================ */
(function buildScene07() {
  const B = 130.20, E = 148.85;
  const s = createStage('sc07_target_dan_prioritas_frekuensi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTarget    = B + wordLt('06A', 'target', 1.25);
  const tNolKe1    = B + wordLt('06A', 'nol', 3.70);
  const tPeriode   = B + wordLt('06A', 'periode', 5.35);
  const tPjUtama   = B + wordLt('06A', 'penanggung', 6.95);
  const tCadangan  = B + wordLt('06A', 'cadangan', 8.40);

  const tAct7b     = 10.20;
  const tFrekuensi = B + wordLt('06B', 'frekuensi', 11.05);
  const tSering    = B + wordLt('06B', 'sering', 12.60);
  const tKuat      = B + wordLt('06B', 'kuat', 16.35);
  const tBerkala   = B + wordLt('06B', 'berkala', 17.75);

  // ---------------- ACT 7A (0.00..10.20s local): TARGET SKOR 0 -> +1 & PJ UTAMA + PJ CADANGAN ----------------
  const act7a = G({}, s.hero);
  drawFiveSteppingStones(act7a, 3, 2);
  drawSolidPill(act7a, 1020, 72, 'LANGKAH 3 · MENETAPKAN TARGET PERUBAHAN & PENANGGUNG JAWAB', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani (PJ Utama, Left) & Nadia (PJ Cadangan, Right) on the floor (y = 845)
  const rani7a  = mkKurzChar(act7a, 165, 845, 0.80, 'rani', 1);
  const nadia7a = mkKurzChar(act7a, 1685, 845, 0.78, 'nadia', -1);

  // Center Milestone Target Pedestal Table anchored to floor (x = 960, y = 845)
  drawEnvTable(act7a, 960, 845, 420, 126, KK.WOOD_WARM, KK.SLATE_DESK);

  const targetBoardG = G({ opacity: '0', 'data-self-tf': '1' }, act7a);
  R(-430, -185, 860, 290, KK.NAVY_CARD, 22, targetBoardG, { filter: 'url(#propRimShadow)' });
  R(-430, -185, 860, 52, KK.CYAN_SOFT, 20, targetBoardG);
  TX(0, -151, 'SASARAN PERUBAHAN SKOR · PAK DARMA (KEPALA OPERASIONAL)', 16.5, KK.INK_DARK, targetBoardG, { weight: 700, 'letter-spacing': '0.04em' });

  // From Score 0 -> Target Score +1
  R(-375, -108, 300, 130, '#1B3163', 16, targetBoardG);
  TX(-225, -62, 'SKOR SAAT INI: 0', 22, KK.GOLD_WARM, targetBoardG, { weight: 700 });
  TX(-225, -24, 'Netral · Belum Membalas', 15, KK.WHITE_PURE, targetBoardG, { weight: 500 });

  PA('M -45 -52 L 25 -52 L 25 -68 L 62 -42 L 25 -16 L 25 -32 L -45 -32 Z', KK.GOLD_WARM, targetBoardG);

  R(85, -108, 300, 130, KK.MINT_DEEP, 16, targetBoardG);
  TX(235, -62, 'TARGET: SKOR +1 ✓', 22, KK.WHITE_PURE, targetBoardG, { weight: 700 });
  TX(235, -24, 'Terbuka Berdiskusi Resmi', 15, '#DFFCEF', targetBoardG, { weight: 600 });

  R(-280, 44, 560, 42, '#0E1F46', 14, targetBoardG);
  TX(0, 71, 'Batas Waktu: Dalam 1 Periode Tinjauan Berikutnya ✓', 16, KK.GOLD_WARM, targetBoardG, { weight: 600 });
  animateEasyProp(targetBoardG, 960, 325, tTarget, { dy: 22, dur: 0.54 });

  // PJ Utama & PJ Cadangan Ownership Plaques on Left & Right of the Pedestal Table
  drawWorkstationPlaque(
    act7a, 665, 605, 430, 118,
    'PENANGGUNG JAWAB UTAMA (PJ UTAMA)',
    'Rani · Pengelola Akun Utama',
    'Memimpin Eksekusi Interaksi ✓',
    KK.CYAN_SOFT, tPjUtama,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act7a, 1255, 605, 430, 118,
    'PENANGGUNG JAWAB CADANGAN',
    'Nadia · Ketua Tim Pendamping',
    'Menjaga Kontinuitas Saat PJ Berhalangan ✓',
    KK.MINT_VIVID, tCadangan,
    { icon: 'check' }
  );

  drawSolidPill(act7a, 960, 778, 'Target Terukur: Naikkan Skor Pak Darma 0 → +1 dalam 1 Periode (PJ Utama & PJ Cadangan) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tPeriode, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 7B (10.20..18.65s local): FREQUENCY ALLOCATION (PAK DARMA 3x/BLN vs MAS JOKO 1x/BLN) ----------------
  const act7b = G({ opacity: '0' }, s.hero);
  act7b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act7b, 960, 72, 'ALOKASI FREKUENSI KONTAK BERDASARKAN PERAN & SKOR HUBUNGAN', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct7b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani7b  = mkKurzChar(act7b, 205, 845, 0.80, 'rani', 1);
  const darma7b = mkKurzSeatedActor(act7b, 745, 845, 0.78, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 230
  });
  const joko7b  = mkKurzSeatedActor(act7b, 1435, 845, 0.78, 'joko', 1, {
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  drawWorkstationPlaque(
    act7b, 745, 255, 580, 156,
    'PRIORITAS UTAMA · PENENTU KEPUTUSAN (SKOR 0)',
    'Pak Darma · Dihubungi Lebih Sering (3x / Bulan)',
    'Fokus Membangun Kepercayaan & Membuka Akses ✓',
    KK.GOLD_WARM, tSering,
    { line2Col: KK.CYAN_SOFT, icon: 'check' }
  );
  drawWorkstationPlaque(
    act7b, 1435, 255, 580, 156,
    'PEMELIHARAAN · HUBUNGAN SUDAH KUAT (SKOR +2)',
    'Mas Joko · Cukup Dijaga Berkala (1x / Bulan)',
    'Hemat Waktu Tim agar Tidak Habis di Satu Titik ✓',
    KK.MINT_VIVID, tKuat,
    { line2Col: KK.GOLD_WARM, icon: 'check' }
  );

  drawSolidPill(act7b, 960, 778, 'Prioritas Frekuensi: Lebih Sering ke Penentu Keputusan (Skor 0), Berkala ke Pendukung (+2) ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBerkala - 0.35, {
    size: 18, icon: 'check'
  });

  const KFS_7A = [
    [0.00,  950, 540, 1.00],
    [5.20,  965, 536, 1.03],
    [10.20, 975, 536, 1.03]
  ];
  const KFS_7B = [
    [10.20, 950, 540, 1.00],
    [14.50, 970, 536, 1.03],
    [18.65, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u7b = subEnv(lt, tAct7b, null, 0.58, 0.55);
    const u7a = smoothUnderOp(u7b);

    showAct(act7a, u7a);
    showAct(act7b, u7b);
    applyActCam(act7a, KFS_7A, lt);
    applyActCam(act7b, KFS_7B, lt);

    if (u7a > 0.01) {
      animateCharWalkSegment(rani7a, t, 165, 275, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia7a, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'presentLeft' },
        { t: tCadangan, dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
    if (u7b > 0.01) {
      animateSceneActor(rani7b, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'presentRight' },
        { t: tSering,    dur: 0.85, pose: 'pointRight' },
        { t: tKuat,      dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(darma7b.ch, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tSering,    dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(joko7b.ch, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'typingSeated' },
        { t: tBerkala,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 08 (02:28.85 – 02:48.00 · Shots 07A, 07B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S14 & S16 of TC002_L3_KB1_LU3):
   - Act 8a (0.00..13.50s local): Modeled directly on S14 (s14_step6_seven_block_charter) of TC002_L3_KB1_LU3.
     Seated Nadia (left) and standing Rani (right) assemble the cream vellum 7-Block One-Page
     Interaction Charter (buildOnePageCharter at x = 925, y = 445) as all 7 blocks pop in one by one!
   - Act 8b (13.50..19.15s local): Modeled directly on S16 (s16_boardroom_binder_handover) of TC002_L3_KB1_LU3:
     * Left Floor Zone: Rani walks up and hands over the physical "SIMULASI SLA -28%" binder
       (Rule 6 gripping fingers!) across the oak table to seated Pak Darma ("Pesan Berguna & Relevan ✓").
     * Right Floor Zone: An unprepared rep stands empty-handed before a locked executive door
       ("Bukan Sekadar Meminta Waktu Bertemu Tanpa Solusi ✗").
============================================================================ */
(function buildScene08() {
  const B = 148.85, E = 168.00;
  const s = createStage('sc08_rencana_satu_halaman_dan_solusi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  const tRencana   = B + wordLt('07A', 'rencana', 1.35);
  const tB1_Nama   = B + wordLt('07A', 'nama', 4.53);
  const tB2_Skor   = B + wordLt('07A', 'kekuatan', 6.10);
  const tB3_Tujuan = B + wordLt('07A', 'tujuan', 7.35);
  const tB4_Pesan  = B + wordLt('07A', 'pesan', 8.15);
  const tB5_Salur  = B + wordLt('07A', 'saluran', 8.95);
  const tB6_Jadwal = B + wordLt('07A', 'jadwal', 10.60);
  const tB7_Pj     = B + wordLt('07A', 'penanggung', 11.75);

  const tAct8b     = 13.45;
  const tBerguna   = B + wordLt('07B', 'berguna', 15.10);
  const tSekadar   = B + wordLt('07B', 'sekadar', 17.15);

  // ---------------- ACT 8A (0.00..13.45s local): 7-BLOCK ONE-PAGE INTERACTION CHARTER (S14 PARITY!) ----------------
  const act8a = G({}, s.hero);
  drawFiveSteppingStones(act8a, 4, 3);
  drawSolidPill(act8a, 1020, 72, 'LANGKAH 4 · MENYUSUN RENCANA INTERAKSI RINGKAS (7 KOMPONEN)', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Seated Nadia on Left (x = 265, y = 845) & Standing Rani on Right (x = 1585, y = 845, facing = -1)
  const nadia8a = mkKurzSeatedActor(act8a, 265, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 210
  });
  const rani8a  = mkKurzChar(act8a, 1585, 845, 0.80, 'rani', -1);

  const charter8a = buildOnePageCharter(act8a, 945, 445, 1.00, {
    title: 'RENCANA INTERAKSI PELANGGAN BISNIS · 1 HALAMAN'
  });
  animateEasyProp(charter8a.wrap, 945, 445, tRencana - 0.45, { dy: 20, scale: 1.00, dur: 0.52 });

  const blockTimes = [tB1_Nama, tB2_Skor, tB3_Tujuan, tB4_Pesan, tB5_Salur, tB6_Jadwal, tB7_Pj];

  drawSolidPill(act8a, 960, 778, '7 Komponen Rencana Interaksi: Pihak · Skor · Tujuan · Pesan · Saluran & Frekuensi · Jadwal · PJ ✓', KK.NAVY_CARD, KK.WHITE_PURE, tB5_Salur, {
    size: 17.5, icon: 'check'
  });

  // ---------------- ACT 8B (13.45..19.15s local): VALUE BINDER HANDOVER vs EMPTY-HANDED MEETING REQUEST (S16 PARITY!) ----------------
  const act8b = G({ opacity: '0' }, s.hero);
  act8b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act8b, 960, 72, 'PRINSIP PESAN UTAMA: BAWA SOLUSI BERGUNA VS SEKADAR MINTA WAKTU', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct8b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Center Divider Pillar
  R(944, 145, 32, 700, '#122652', 8, act8b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act8b, { opacity: '0.60' });

  // LEFT ZONE (x = 120..910): Rani handing over physical "SIMULASI SLA -28%" binder across oak table to seated Pak Darma
  const leftValG = G({}, act8b);
  drawEnvTable(leftValG, 495, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const rani8b  = mkKurzChar(leftValG, 185, 845, 0.78, 'rani', 1);
  const darma8b = mkKurzSeatedActor(leftValG, 695, 845, 0.76, 'darma', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 210
  });

  // Physical Value Binder with Bezel-Gripping Fingers (Rule 6 — drawHandoverMapBinderLU2!)
  const binder8b = drawHandoverMapBinderLU2(leftValG, 485, 625, 'SOLUSI SLA -28%', tBerguna);
  animateEasyProp(binder8b.wrap, 485, 625, B + tAct8b + 0.25, { dx: -36, dy: 14, scale: 0.78, dur: 0.55 });

  const bubDarma8b = drawKokBisaBubbleChat(
    leftValG, 695, 390,
    'Simulasi penghematan waktu 28% ini relevan!',
    'Mari kita bahas jadwal penerapannya.',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubDarma8b.el, 695, 390, tBerguna + 0.20, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    leftValG, 520, 225, 680, 130,
    'LAKUKAN · PESAN BERGUNA & RELEVAN BAGI PELANGGAN',
    'Bawa Bukti Simulasi Efisiensi Gudang (-28%)',
    'Menjawab Masalah Operasi Nyata Pelanggan ✓',
    KK.MINT_VIVID, B + tAct8b + 0.20,
    { icon: 'check' }
  );

  // RIGHT ZONE (x = 1010..1800): Unprepared rep standing empty-handed before a locked executive door
  const rightEmptyG = G({}, act8b);
  const repEmpty = mkKurzChar(rightEmptyG, 1225, 845, 0.78, 'staff_manual', 1);
  setCharMoodFace(repEmpty, 'sad');

  // Locked Executive Door on the Right Floor (x = 1585, y = 845)
  R(1455, 355, 250, 490, '#241430', 14, rightEmptyG);
  R(1475, 375, 210, 240, 'rgba(255, 77, 109, 0.15)', 10, rightEmptyG);
  R(1475, 465, 210, 40, KK.CORAL_CRISIS, 8, rightEmptyG);
  TX(1580, 491, 'DITOLAK · TANPA AGENDA ✗', 13, KK.WHITE_PURE, rightEmptyG, { weight: 700 });

  const bubEmpty = drawKokBisaBubbleChat(
    rightEmptyG, 1225, 390,
    'Pak, minta waktu bertemu sebentar saja...',
    'Belum ada agenda solusi khusus sih.',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubEmpty.el, 1225, 390, tSekadar - 0.20, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    rightEmptyG, 1435, 225, 680, 130,
    'HINDARI · SEKADAR MEMINTA WAKTU BERTEMU',
    'Datang Tanpa Membawa Nilai atau Solusi',
    'Dianggap Mengganggu Waktu Pelanggan ✗',
    KK.CORAL_CRISIS, tSekadar - 0.35,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  drawSolidPill(act8b, 960, 778, 'Setiap Interaksi Wajib Membawa Pesan Berguna bagi Pelanggan, Bukan Sekadar Minta Waktu ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBerguna, {
    size: 18, icon: 'check'
  });

  const KFS_8A = [
    [0.00,  945, 540, 1.00],
    [6.80,  960, 535, 1.03],
    [13.45, 965, 536, 1.02]
  ];
  const KFS_8B = [
    [13.45, 950, 540, 1.00],
    [16.30, 965, 536, 1.03],
    [19.15, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u8b = subEnv(lt, tAct8b, null, 0.56, 0.55);
    const u8a = smoothUnderOp(u8b);

    showAct(act8a, u8a);
    showAct(act8b, u8b);
    applyActCam(act8a, KFS_8A, lt);
    applyActCam(act8b, KFS_8B, lt);

    if (u8a > 0.01) {
      // Progressive highlight of the 7 blocks on the 1-Page Charter as each component is spoken!
      charter8a.blocks.forEach((blk, idx) => {
        const tb = blockTimes[idx];
        const uBlk = easeInOutCubic(clamp01((t - (tb - 0.20)) / 0.42));
        blk.g.setAttribute('opacity', (0.32 + 0.68 * uBlk).toFixed(3));
        blk.hiBorder.setAttribute('opacity', uBlk.toFixed(3));
      });
      animateSceneActor(nadia8a.ch, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: tB3_Tujuan,dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tB7_Pj,    dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(rani8a, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'presentLeft' },
        { t: tB2_Skor,  dur: 0.85, pose: 'pointLeft' },
        { t: tB6_Jadwal,dur: 0.85, pose: 'presentBoth' }
      ], true, B);
    }
    if (u8b > 0.01) {
      animateCharWalkSegment(rani8b, t, 185, 315, 845, 0.78, B + tAct8b, 1.35, 'presentRight', 'presentRight', true, B);
      if (binder8b && binder8b.rightGrip) {
        const gripOp = easeInOutCubic(clamp01((t - tBerguna) / 0.45));
        binder8b.rightGrip.setAttribute('opacity', gripOp.toFixed(3));
      }
      animateSceneActor(darma8b.ch, t, [
        { t: B + tAct8b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tBerguna,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(repEmpty, t, [
        { t: B + tAct8b, dur: 0.00, pose: 'shrugQuestion' },
        { t: tSekadar,   dur: 0.85, pose: 'confused' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 09 (02:48.00 – 03:08.25 · Shots 08A, 08B, 08C)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S11 of TC002_L3_KB1_LU3):
   - Act 9a (0.00..10.30s local): Floor-Standing Official CRM Vault & UU PDP Compliance (floorY = 845).
     Rani walks in beside seated Nadia as 2 official work data plaques ("1. Data Jabatan & Peran Kerja ✓",
     "2. Catatan & Bukti Interaksi Resmi ✓") lock into the Brankas Sistem Resmi CRM & the brass
     vault wheel rotates locked ("Patuh UU Perlindungan Data Pribadi / UU PDP ✓").
   - Act 9b (10.30..20.25s local): 2-Zone Ethical Governance Diorama on the Floor (floorY = 845):
     * Left Floor Zone: Rani feeds 3 prohibited personal data slips ("Keyakinan Pribadi ✗",
       "Kondisi Keluarga Tidak Resmi ✗", "Opini Pribadi ✗") into the floor-standing Compliance Shredder!
     * Right Floor Zone: Nadia stands at an oak reception table declining a vendor gift parcel
       from a courier under "Mengikuti Kebijakan Anti-Gratifikasi Perusahaan ✓".
============================================================================ */
(function buildScene09() {
  const B = 168.00, E = 188.25;
  const s = createStage('sc09_etika_uupdp_antigratifikasi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 845 });

  const tSistem    = B + wordLt('08A', 'sistem', 1.85);
  const tUuPdp     = B + wordLt('08A', 'undang', 4.35);
  const tJabatan   = B + wordLt('08B', 'jabatan', 6.45);
  const tCatatan   = B + wordLt('08B', 'catatan', 8.15);

  const tAct9b     = 10.10;
  const tKeyakinan = B + wordLt('08B', 'keyakinan', 10.95);
  const tKeluarga  = B + wordLt('08B', 'keluarga', 12.25);
  const tOpini     = B + wordLt('08B', 'opini', 14.80);
  const tGratifik  = B + wordLt('08C', 'gratifikasi', 18.25);

  // ---------------- ACT 9A (0.00..10.10s local): BRANKAS SISTEM RESMI CRM & KEPATUHAN UU PDP ----------------
  const act9a = G({}, s.hero);
  drawFiveSteppingStones(act9a, 5, 4);
  drawSolidPill(act9a, 1020, 72, 'LANGKAH 5 · PENCATATAN SISTEM RESMI & KEPATUHAN UU PDP', KK.NAVY_CARD, KK.CYAN_SOFT, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani walking in on left (x: 175 -> 295) beside seated Nadia typing at official CRM terminal (x = 575, y = 845)
  const rani9a  = mkKurzChar(act9a, 175, 845, 0.80, 'rani', 1);
  const nadia9a = mkKurzSeatedActor(act9a, 575, 845, 0.76, 'nadia', 1, {
    monCol: KK.MINT_VIVID,
    deskW: 220
  });

  // 2 Permitted Work Data Plaques in center (x = 1035, y = 310 & 500)
  drawWorkstationPlaque(
    act9a, 1035, 310, 480, 134,
    'DATA RESMI 1 · RELEVAN DENGAN PEKERJAAN',
    'Jabatan, Peran & Tanggung Jawab Kerja',
    'Kontak Korporat Resmi Pelanggan Bisnis ✓',
    KK.CYAN_SOFT, tJabatan,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act9a, 1035, 500, 480, 134,
    'DATA RESMI 2 · RIWAYAT PROFESIONAL',
    'Catatan & Bukti Interaksi Bisnis Resmi',
    'Notulen Rapat, Tanggal & Tindak Lanjut ✓',
    KK.MINT_VIVID, tCatatan,
    { icon: 'check' }
  );

  // Floor-standing Brankas CRM Sistem Resmi UU PDP on Right Floor (x = 1565, y = 845)
  const vaultG = G({ transform: 'translate(1565, 845)' }, act9a);
  EL(0, 0, 210, 14, 'rgba(5, 10, 25, 0.46)', vaultG);
  R(-195, -540, 390, 540, '#132854', 24, vaultG, { filter: 'url(#propRimShadow)' });
  R(-175, -520, 350, 500, KK.NAVY_CARD, 18, vaultG);
  R(-175, -520, 350, 54, KK.GOLD_WARM, 16, vaultG);
  TX(0, -486, 'SISTEM RESMI CRM · UU PDP', 16.5, KK.INK_DARK, vaultG, { weight: 700, 'letter-spacing': '0.045em' });

  // Rotating Brass Vault Wheel
  const wheelG = G({ transform: 'translate(0, -305)', 'data-self-tf': '1' }, vaultG);
  CI(0, 0, 84, '#0E1D40', wheelG);
  CI(0, 0, 68, '#1D3975', wheelG);
  for (let i = 0; i < 6; i++) {
    const a = (i * 60) * Math.PI / 180;
    LN(`M 0 0 L ${(Math.cos(a) * 62).toFixed(1)} ${(Math.sin(a) * 62).toFixed(1)}`, KK.GOLD_WARM, 7, wheelG, { 'data-keep-facial-detail': '1' });
  }
  CI(0, 0, 22, KK.GOLD_WARM, wheelG);
  CI(0, 0, 9, KK.MINT_VIVID, wheelG);

  R(-145, -182, 290, 66, KK.MINT_DEEP, 14, vaultG);
  TX(0, -152, 'PATUH UU PDP ✓', 17.5, KK.WHITE_PURE, vaultG, { weight: 700 });
  TX(0, -127, 'Perlindungan Data Pribadi', 14, '#DFFCEF', vaultG, { weight: 500 });

  drawSolidPill(act9a, 780, 778, 'Simpan Hanya Data Terkait Pekerjaan di Sistem Resmi Sesuai UU PDP ✓', KK.MINT_DEEP, KK.WHITE_PURE, tUuPdp, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 9B (10.10..20.25s local): SHREDDING PROHIBITED PERSONAL DATA & ANTI-GRATIFICATION ----------------
  const act9b = G({ opacity: '0' }, s.hero);
  act9b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act9b, 960, 72, 'LARANGAN DATA PRIBADI NON-RELEVAN & KEBIJAKAN ANTI-GRATIFIKASI', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct9b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Center Partition Pillar
  R(944, 145, 32, 700, '#10234A', 8, act9b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act9b, { opacity: '0.55' });

  // LEFT ZONE (x = 120..910): Rani shredding 3 prohibited personal data slips into the floor-standing Compliance Shredder
  const shredZoneG = G({}, act9b);
  const rani9b = mkKurzChar(shredZoneG, 215, 845, 0.80, 'rani', 1);

  // Floor-standing Compliance Shredder at x = 625, y = 845
  const shredderG = G({ transform: 'translate(625, 845)' }, shredZoneG);
  EL(0, 0, 185, 12, 'rgba(5, 10, 25, 0.42)', shredderG);
  R(-165, -245, 330, 245, '#162852', 18, shredderG, { filter: 'url(#propRimShadow)' });
  R(-165, -245, 330, 44, KK.CORAL_CRISIS, 14, shredderG);
  TX(0, -217, 'FILTER KEPATUHAN UU PDP · TOLAK ✗', 14.5, KK.WHITE_PURE, shredderG, { weight: 700 });
  R(-125, -175, 250, 140, '#0B1633', 10, shredderG);
  for (let sx = -95; sx <= 95; sx += 38) {
    R(sx - 4, -155, 8, 105, 'rgba(255, 77, 109, 0.35)', 4, shredderG);
  }

  // 3 Prohibited Data Slips above the shredder (x = 625, y = 225, 345, 465)
  const BAD_SLIPS = [
    { cy: 225, badge: 'DILARANG DICATAT 1', txt: 'Keyakinan / Agama Pribadi ✗',       t0: tKeyakinan },
    { cy: 350, badge: 'DILARANG DICATAT 2', txt: 'Kondisi Keluarga Tidak Resmi ✗',    t0: tKeluarga },
    { cy: 475, badge: 'DILARANG DICATAT 3', txt: 'Opini Pribadi Tanpa Bukti Kerja ✗', t0: tOpini }
  ];
  BAD_SLIPS.forEach((bs) => {
    const slG = G({ opacity: '0', 'data-self-tf': '1' }, shredZoneG);
    R(-215, -48, 430, 96, '#3B1833', 16, slG, { filter: 'url(#propRimShadow)' });
    R(-215, -48, 430, 32, KK.CORAL_CRISIS, 14, slG);
    TX(0, -27, bs.badge, 13, KK.WHITE_PURE, slG, { weight: 700, 'letter-spacing': '0.04em' });
    TX(-10, 18, bs.txt, 17, '#FFE0E8', slG, { weight: 600 });
    drawAnimCross(slG, 182, 14, bs.t0 + 0.20, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
    animateEasyProp(slG, 625, bs.cy, bs.t0 - 0.20, { dy: -20, dur: 0.48 });
  });

  // RIGHT ZONE (x = 1010..1800): Nadia declining a gift parcel on the reception table from a vendor courier
  const gratZoneG = G({}, act9b);
  const nadia9b   = mkKurzChar(gratZoneG, 1185, 845, 0.78, 'nadia', 1);
  const courier9b = mkKurzChar(gratZoneG, 1695, 845, 0.76, 'staff_manual', -1);

  // Oak table in between Nadia & Courier with crossed-out Gift Parcel
  drawEnvTable(gratZoneG, 1445, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const giftG = G({ transform: 'translate(1445, 717)' }, gratZoneG);
  R(-46, -64, 92, 64, KK.CORAL_CRISIS, 10, giftG);
  R(-8, -64, 16, 64, KK.GOLD_WARM, 2, giftG);
  R(-46, -38, 92, 14, KK.GOLD_WARM, 2, giftG);
  CI(0, -64, 24, 'rgba(15, 25, 55, 0.85)', giftG);
  drawAnimCross(giftG, 0, -64, tGratifik + 0.15, 16, KK.WHITE_PURE, KK.CORAL_CRISIS);

  const bubNadia9b = drawKokBisaBubbleChat(
    gratZoneG, 1245, 390,
    'Terima kasih, namun sesuai etika & kebijakan',
    'anti-gratifikasi, bingkisan tidak dapat diterima.',
    'downLeft',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubNadia9b.el, 1245, 390, tGratifik - 0.35, { dy: 16, dur: 0.48 });

  drawWorkstationPlaque(
    gratZoneG, 1445, 235, 680, 134,
    'ETIKA INTERAKSI · KEBIJAKAN ANTI-GRATIFIKASI',
    'Menolak Pemberian / Janji di Luar Ketentuan Resmi',
    'Menjaga Integritas & Kepercayaan Jangka Panjang ✓',
    KK.MINT_VIVID, tGratifik - 0.50,
    { icon: 'check' }
  );

  drawSolidPill(act9b, 960, 778, 'Jangan Catat Hal Pribadi Non-Relevan & Patuhi Kebijakan Anti-Gratifikasi Perusahaan ✓', KK.NAVY_CARD, KK.WHITE_PURE, tOpini + 0.25, {
    size: 18, icon: 'check'
  });

  const KFS_9A = [
    [0.00,  950, 540, 1.00],
    [5.20,  970, 536, 1.03],
    [10.10, 975, 536, 1.03]
  ];
  const KFS_9B = [
    [10.10, 950, 540, 1.00],
    [15.20, 970, 536, 1.03],
    [20.25, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u9b = subEnv(lt, tAct9b, null, 0.58, 0.55);
    const u9a = smoothUnderOp(u9b);

    showAct(act9a, u9a);
    showAct(act9b, u9b);
    applyActCam(act9a, KFS_9A, lt);
    applyActCam(act9b, KFS_9B, lt);

    if (u9a > 0.01) {
      animateCharWalkSegment(rani9a, t, 175, 295, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      const wRot = easeInOutCubic(clamp01((t - tSistem) / 1.85)) * 180;
      wheelG.setAttribute('transform', `translate(0, -305) rotate(${wRot.toFixed(1)})`);
      animateSceneActor(nadia9a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tJabatan, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tCatatan, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u9b > 0.01) {
      animateSceneActor(rani9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentRight' },
        { t: tKeluarga,  dur: 0.85, pose: 'pointRight' }
      ], true, B);
      animateSceneActor(nadia9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentRight' },
        { t: tGratifik - 0.4, dur: 0.85, pose: 'confidentChest' }
      ], false, B);
      animateSceneActor(courier9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentLeft' },
        { t: tGratifik,  dur: 0.85, pose: 'calmFront' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 10 (03:08.25 – 03:41.07 · Shots 09A, 09B, 10A, 10B, 10C, 10D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S13, S12, & S19 of TC002_L3_KB1_LU3):
   - Act 10a (0.00..13.35s local): Modeled directly on S13 (attachMagnifierProp) of TC002_L3_KB1_LU3.
     Rani (holding topmost magnifying glass attachMagnifierProp(rani10a, 'R')!) and seated Nadia
     diagnose why Pak Darma's score remained 0:
       * Ubah Isi & Cara Interaksi ✓ vs Bukan Sekadar Tambah Frekuensi ✗
       * Diagnosa Akar Penyebab: Libatkan Mas Joko Bawa Bukti Simulasi Data Operasi (-28%) ✓
   - Act 10b (13.35..27.30s local): Modeled on S12 & S19 Act 1 of TC002_L3_KB1_LU3.
     Rani & Nadia flank 4 Grounded Architectural Summary Podiums rising from the floor:
       1. Pemetaan Pihak
       2. Bukti Perilaku
       3. Tujuan Jelas
       4. Pencatatan Etis
     linked by a golden traceability bridge ("Setiap Panggilan dan Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓").
   - Act 10c (27.30..32.82s local): Modeled directly on S19 Act 2 of TC002_L3_KB1_LU3 (warm_sunset, floorY = 845).
     Mas Joko, Rani, Nadia, and Pak Darma stand together on the sunset terrace waving warmly
     under the approved PT Mitra Logistik partnership banner and the solid capsule "Sampai Jumpa!"!
============================================================================ */
(function buildScene10() {
  const B = 188.25, E = 221.07;
  const s = createStage('sc10_tinjau_berkala_dan_outro', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTinjau    = B + wordLt('09A', 'tinjau', 1.25);
  const tBergerak  = B + wordLt('09A', 'bergerak', 2.95);
  const tIsiCara   = B + wordLt('09A', 'isi', 5.25);
  const tFrekuensi = B + wordLt('09A', 'frekuensi', 7.15);
  const tJokoSim   = B + wordLt('09B', 'joko', 10.65);

  const tAct10b    = 13.50;
  const tP1_Peta   = B + wordLt('10A', 'pemetaan', 16.85);
  const tP2_Bukti  = B + wordLt('10A', 'bukti', 18.30);
  const tP3_Tujuan = B + wordLt('10A', 'tujuan', 19.65);
  const tP4_Catat  = B + wordLt('10A', 'pencatatan', 20.85);
  const tArah      = B + wordLt('10B', 'arah', 23.60);

  const tAct10c    = 27.30;
  const tJumpa     = B + wordLt('10C', 'sampai', 28.00);

  // ---------------- ACT 10A (0.00..13.50s local): PERIODIC REVIEW & MAGNIFYING GLASS ROOT-CAUSE DIAGNOSIS ----------------
  const act10a = G({}, s.hero);
  drawSolidPill(act10a, 960, 72, 'TINJAU BERKALA · EVALUASI ISI & CARA INTERAKSI (BUKAN SEKADAR FREKUENSI)', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Cyan inspection beam from Rani's magnifying glass to the Root-Cause Solution card
  const magBeam = PA('M 340 535 L 615 545 L 615 695 L 340 585 Z', 'url(#kkLampFadeMint)', act10a, { opacity: '0' });

  // Rani on Left holding Topmost Magnifying Glass (Rule 6: attachMagnifierProp!)
  const rani10a = mkKurzChar(act10a, 255, 845, 0.80, 'rani', 1);
  attachMagnifierProp(rani10a, 'R');

  // Seated Nadia on Right at her evaluation desk (x = 1625, y = 845, facing = -1)
  const nadia10a = mkKurzSeatedActor(act10a, 1625, 845, 0.76, 'nadia', -1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Top Symptom Plaque (x = 925, y = 210)
  drawWorkstationPlaque(
    act10a, 925, 210, 760, 118,
    'TEMUAN TINJAUAN BERKALA · SKOR TIDAK BERGERAK',
    'Skor Hubungan Pak Darma Masih Tetap 0 (Netral)',
    'Pesan Umum Belum Menarik Perhatian Kepala Operasional',
    KK.GOLD_WARM, tTinjau
  );

  // Center Contrast Cards: Ubah Isi & Cara (Green) vs Sekadar Tambah Frekuensi (Red)
  drawWorkstationPlaque(
    act10a, 665, 395, 485, 134,
    'TINDAKAN TEPAT · EVALUASI KUALITAS',
    'Ubah Isi & Cara Interaksi ✓',
    'Sesuaikan Bukti dengan Kebutuhan Operasi',
    KK.MINT_VIVID, tIsiCara,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act10a, 1185, 395, 485, 134,
    'HINDARI · REAKSI MEKANIS',
    'Bukan Sekadar Tambah Frekuensi ✗',
    'Mengirim Pesan Sama Berulang Kali Tidak Efektif',
    KK.CORAL_CRISIS, tFrekuensi,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // Bottom Root-Cause Breakthrough Plaque (x = 925, y = 600)
  drawWorkstationPlaque(
    act10a, 925, 600, 860, 142,
    'SOLUSI TEROBOSAN · LIBATKAN CHAMPION INTERNAL & DATA OPERASI',
    'Ajak Mas Joko Membawa Simulasi Data Operasi (-28% Waktu Tunggu)',
    'Membuka Pintu Diskusi Resmi dengan Pak Darma ✓',
    KK.CYAN_SOFT, tJokoSim - 0.45,
    { line2Col: KK.MINT_VIVID, icon: 'check' }
  );

  drawSolidPill(act10a, 960, 778, 'Bila Skor Tidak Bergerak: Evaluasi Isi & Cara Interaksi, Libatkan Mas Joko Bawa Data Simulasi ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBergerak, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 10B (13.50..27.30s local): 4 GROUNDED SUMMARY PODIUMS & TRACEABILITY BRIDGE ----------------
  const act10b = G({ opacity: '0' }, s.hero);
  act10b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act10b, 960, 72, 'EMPAT FONDASI KEBERHASILAN RENCANA INTERAKSI PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct10b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani10b  = mkKurzChar(act10b, 185, 845, 0.80, 'rani', 1);
  const nadia10b = mkKurzChar(act10b, 1735, 845, 0.78, 'nadia', -1);

  const traceArc = PA('M 510 350 Q 960 225 1410 350', 'none', act10b, {
    stroke: KK.GOLD_WARM, 'stroke-width': '7', 'stroke-linecap': 'round', opacity: '0', 'data-keep-facial-detail': '1'
  });

  drawFloorPodiumCard(
    act10b, 510, 845, 272, 248,
    'FONDASI 1 · PIHAK',
    'Pemetaan Pihak',
    '5 Peran & Champion',
    KK.CYAN_SOFT, tP1_Peta,
    { cardCY: 455, titleSize: 18, subSize: 13.5, pillStr: 'Sasaran Tepat ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 810, 845, 272, 248,
    'FONDASI 2 · FAKTA',
    'Bukti Perilaku',
    'Skala -3..+3 & Kode U',
    KK.GOLD_WARM, tP2_Bukti,
    { cardCY: 430, titleSize: 18, subSize: 13.5, pillStr: 'Objektif & Jujur ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 1110, 845, 272, 248,
    'FONDASI 3 · TARGET',
    'Tujuan Jelas',
    'Rencana 1 Halaman',
    KK.TEAL_BRIGHT, tP3_Tujuan,
    { cardCY: 405, titleSize: 18, subSize: 13.5, badgeInk: KK.WHITE_PURE, pillStr: 'Pesan Bernilai ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 1410, 845, 272, 248,
    'FONDASI 4 · ETIKA',
    'Pencatatan Etis',
    'Sistem Resmi & UU PDP',
    KK.MINT_VIVID, tP4_Catat,
    { cardCY: 380, titleSize: 18, subSize: 13.5, pillStr: 'Anti-Gratifikasi ✓', icon: 'check' }
  );

  drawSolidPill(act10b, 960, 215, 'Setiap Panggilan dan Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tArah - 0.35, {
    size: 19, icon: 'check'
  });
  drawSolidPill(act10b, 960, 778, 'Keberhasilan Bertumpu pada: Pemetaan Pihak · Bukti Perilaku · Tujuan Jelas · Pencatatan Etis ✓', KK.NAVY_CARD, KK.WHITE_PURE, tP4_Catat + 0.30, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 10C (27.30..32.82s local): WARM SUNSET TERRACE OUTRO ("SAMPAI JUMPA!" — MODELED ON S19 ACT 2 OF TC002_L3_KB1_LU3!) ----------------
  const act10c = G({ opacity: '0' }, s.hero);
  act10c.__subTransMode = 'dollyPanRight';

  // Golden Sunset Terrace Backdrop inside act10c
  R(-400, -240, 2720, 1085, 'url(#kkSkySunset)', 0, act10c, { 'data-bg-fixed': '1' });
  EL(960, 620, 1100, 380, 'url(#kkHaloGold)', act10c, { opacity: '0.72', 'data-bg-fixed': '1' });
  CI(1460, 240, 140, 'url(#kkHaloGold)', act10c, { opacity: '0.68', 'data-bg-fixed': '1' });
  CI(1460, 240, 56, '#FFE8A3', act10c, { opacity: '0.90', 'data-bg-fixed': '1' });
  R(-400, 845, 2720, 420, 'url(#kkFloorSunset)', 0, act10c, { 'data-bg-fixed': '1' });
  R(-400, 843, 2720, 5, KK.GOLD_WARM, 0, act10c, { opacity: '0.72', 'data-bg-fixed': '1' });

  // Approved Partnership Banner above the team
  drawWorkstationPlaque(
    act10c, 960, 215, 860, 126,
    'HASIL RENCANA INTERAKSI TERARAH · PT MITRA LOGISTIK',
    'Pak Darma & Bu Wulan Menyetujui Rapat Evaluasi Solusi Resmi',
    'Skor Hubungan Pak Darma Naik 0 → +1 · Kepercayaan Terbangun ✓',
    KK.MINT_VIVID, B + tAct10c + 0.15,
    { icon: 'check' }
  );

  // All 4 Characters Standing Together on the Sunset Terrace Waving Warmly (y = 845)
  const joko10c  = mkKurzChar(act10c, 480,  845, 0.80, 'joko',  1);
  const rani10c  = mkKurzChar(act10c, 800,  845, 0.82, 'rani',  1);
  const nadia10c = mkKurzChar(act10c, 1120, 845, 0.80, 'nadia', -1);
  const darma10c = mkKurzChar(act10c, 1440, 845, 0.80, 'darma', -1);

  // Iconic Solid Capsule "Sampai Jumpa!" (Rule 4 & Rule 9)
  drawSolidPill(act10c, 960, 365, 'Sampai Jumpa!', KK.GOLD_WARM, KK.INK_DARK, tJumpa - 0.15, {
    size: 30, padX: 44
  });
  drawSolidPill(act10c, 960, 778, 'Selamat Menerapkan Perencanaan Interaksi Pelanggan Bisnis yang Terarah & Beretika! ✓', KK.NAVY_CARD, KK.WHITE_PURE, B + tAct10c + 0.25, {
    size: 18.5, icon: 'check'
  });

  const KFS_10A = [
    [0.00,  950, 540, 1.00],
    [6.80,  965, 536, 1.03],
    [13.50, 975, 536, 1.03]
  ];
  const KFS_10B = [
    [13.50, 950, 540, 1.00],
    [20.50, 965, 536, 1.03],
    [27.30, 960, 538, 1.02]
  ];
  const KFS_10C = [
    [27.30, 960, 532, 1.04],
    [29.80, 960, 538, 1.01],
    [32.82, 960, 540, 1.00]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u10bRaw = subEnv(lt, tAct10b, tAct10c, 0.58, 0.58);
    const u10c    = subEnv(lt, tAct10c, null, 0.58, 0.55);
    const u10b    = clamp01(u10bRaw * smoothUnderOp(u10c));
    const u10a    = clamp01(smoothUnderOp(subEnv(lt, tAct10b, null, 0.58, 0.55)));

    showAct(act10a, u10a);
    showAct(act10b, u10b);
    showAct(act10c, u10c);
    applyActCam(act10a, KFS_10A, lt);
    applyActCam(act10b, KFS_10B, lt);
    applyActCam(act10c, KFS_10C, lt);

    if (u10a > 0.01) {
      const beamOp = easeInOutCubic(clamp01((t - (tJokoSim - 0.45)) / 0.55)) * 0.75;
      magBeam.setAttribute('opacity', beamOp.toFixed(3));
      animateSceneActor(rani10a, t, [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: tIsiCara, dur: 0.85, pose: 'pointRight' },
        { t: tJokoSim, dur: 0.85, pose: 'presentRight' }
      ], true, B);
      animateSceneActor(nadia10a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tIsiCara, dur: 0.85, pose: 'typingSeated' },
        { t: tJokoSim, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u10b > 0.01) {
      drawStrokeProgress(traceArc, 980, t, tArah - 0.30, 0.90);
      animateSceneActor(rani10b, t, [
        { t: B + tAct10b, dur: 0.00, pose: 'presentRight' },
        { t: tP2_Bukti,   dur: 0.85, pose: 'pointRight' },
        { t: tArah,       dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia10b, t, [
        { t: B + tAct10b, dur: 0.00, pose: 'presentLeft' },
        { t: tP4_Catat,   dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
    if (u10c > 0.01) {
      const isSpkOutro = t < B + 29.05;
      animateSceneActor(joko10c,  t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
      animateSceneActor(rani10c,  t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], isSpkOutro, B);
      animateSceneActor(nadia10c, t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
      animateSceneActor(darma10c, t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
    }
  });
})();
