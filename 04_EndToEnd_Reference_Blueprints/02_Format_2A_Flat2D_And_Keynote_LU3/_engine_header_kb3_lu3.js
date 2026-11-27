/* ============================================================================
   TC-002 LEVEL 3 · KB 1 · LU 3 — DARI WAWASAN KE RANCANGAN KEBUTUHAN
   AUTHENTIC LU2 2D ANIMATION SOGTM STYLE ENGINE (S01 .. S19)
   - Exact Character Proportions & Rig of TC002_L3_KB1_LU2 (mkInsightChar / mkKurzChar /
     mkKurzSeatedActor: 192px legs, 144px torso, 66+58+26px seamless arms, 5-finger hands)
   - 100% Locked Head Scale 0.255 (#tpl-boy/girl-normal ONLY — 0.0px sudden head growth!)
   - 100% Pure Easy-Ease (easeInOutCubic ease-in / ease-out) on ALL character poses,
     walks, props, text capsules, mechanical metaphors, camera moves, & transitions
   - 1:1 Verbatim Sadaltager VO Sync (163.7 WPM / 230.865s / 6,926 frames @ 30fps)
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

// 1. Inject LU2 Atmospheric Gradients, Practical Halos & sRGB Blur Filters into #masterDefs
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
// Alias so any LU2 call pattern automatically uses pure Easy-Ease!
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

function drawPracticalSourceGlow(parent, stageStartT, kfs) {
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

// 5. Authentic LU2 Lineless Character Rig Helpers (0% Stroke, 0.255 Locked Head, 100% LU2 Proportions!)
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

// Raka's Signature LU2 Teal/Amber/Gold Jacket (Safe for both Standing & Seated rigs — NEVER covers front arms!)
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

// S01 Cold Open Doctor Coat + Stethoscope (100% LU2 Anatomy & Proportions, 0% Stroke!)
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
  // Teal clinical scrub V-neck + crisp sky-ivory medical blazer coat + stethoscope
  PA('M -28 -144 L 28 -144 L 26 12 L -26 12 Z', '#228B99', coatG);
  PA('M -18 -144 L 0 -114 L 18 -144 Z', '#176975', coatG);
  PA('M -18 -144 L -47 -144 C -59 -136 -63 -96 -68 -38 L -71 14 L -15 14 L -15 -86 Z', '#EAF4FA', coatG);
  PA('M 18 -144 L 47 -144 C 59 -136 63 -96 68 -38 L 71 14 L 15 14 L 15 -86 Z', '#EAF4FA', coatG);
  PA('M -18 -144 L -36 -108 L -24 -98 L -15 -68 Z', '#D3E5F2', coatG);
  PA('M 18 -144 L 36 -108 L 24 -98 L 15 -68 Z', '#D3E5F2', coatG);
  // Stethoscope draped smoothly around neck (marked keep-facial-detail so clean tubing renders)
  const stethG = G({ 'data-keep-facial-detail': '1' }, coatG);
  PA('M -24 -138 C -30 -96 -14 -74 0 -74 C 14 -74 30 -96 24 -138', 'none', stethG, {
    stroke: '#1F2855', 'stroke-width': '5.2', 'stroke-linecap': 'round'
  });
  PA('M 0 -74 L 0 -52', 'none', stethG, {
    stroke: '#1F2855', 'stroke-width': '4.6', 'stroke-linecap': 'round'
  });
  CI(0, -48, 9.5, KK.TEAL_BRIGHT, coatG);
  CI(0, -48, 4.5, KK.WHITE_PURE, coatG);

  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? '#D4E4F0' : '#EAF4FA';
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? '#D4E4F0' : '#EAF4FA';
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return coatG;
}

// S01 Cold Open Pegawai Laboratorium Scrub Tunic + Lab ID Lanyard (0% Stroke, 100% LU2 Proportions!)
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
  // Sterile clinical aqua-teal scrub tunic + crisp white undershirt V-neck + LAB lanyard badge
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#1D7F8F', tunicG);
  PA('M -20 -144 L 0 -112 L 20 -144 Z', '#EAF6FA', tunicG);
  PA('M -24 -144 L 0 -106 L 24 -144 L 18 -144 L 0 -114 L -18 -144 Z', '#135B68', tunicG);
  // Lanyard strap + ID Card
  const badgeG = G({ 'data-keep-facial-detail': '1' }, tunicG);
  PA('M -15 -142 L -2 -82 L 15 -142', 'none', badgeG, {
    stroke: KK.CYAN_NEON, 'stroke-width': '3.2', 'stroke-linecap': 'round'
  });
  R(-13, -84, 26, 34, '#F2FAFD', 5, tunicG);
  R(-13, -84, 26, 9, KK.MINT_DEEP, 4, tunicG);
  CI(0, -67, 4.5, '#1F2855', tunicG);
  R(-7, -58, 14, 4, '#228B99', 2, tunicG);
  // Breast pocket + clinical pen clip
  R(20, -96, 22, 24, '#156472', 5, tunicG);
  R(26, -103, 5, 10, KK.GOLD_WARM, 2.5, tunicG);

  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? '#166673' : '#218D9E';
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? '#166673' : '#218D9E';
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return tunicG;
}

// S02 Pegawai Kantoran Dress Shirt + Navy Tie & Vest (Distinct from Raka Main Character, 0% Stroke!)
function applyOfficeWorkerAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const offG = G({}, null);
  const firstArmOrHead = charObj.__isSeated
    ? findFirstArmInTorso(charObj, tEl)
    : findFirstArmInTorso(charObj, tEl);
  if (firstArmOrHead) {
    tEl.insertBefore(offG, firstArmOrHead);
  } else {
    tEl.appendChild(offG);
  }
  // Crisp corporate slate-blue vest over white dress shirt + navy tie
  PA('M -45 -143 C -57 -135 -61 -96 -64 -42 L -67 10 C -30 16 30 16 67 10 L 62 -42 C 59 -96 55 -135 44 -143 Z', '#2C4D7E', offG);
  PA('M -22 -144 L 0 -92 L 22 -144 Z', '#F4F9FD', offG);
  PA('M -6 -138 L 6 -138 L 9 -96 L 0 -84 L -9 -96 Z', '#172C54', offG);
  PA('M -24 -144 L -10 -122 L -2 -134 Z', '#DCE9F5', offG);
  PA('M 24 -144 L 10 -122 L 2 -134 Z', '#DCE9F5', offG);
  R(18, -88, 22, 6, '#DCE9F5', 3, offG);

  [charObj.Rarm, charObj.Larm].forEach((armPart, idx) => {
    if (!armPart || !armPart.el) return;
    const col = idx === 0 ? '#D4E4F2' : '#EAF3FA';
    armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (armPart === charObj.Rarm && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (armPart === charObj.Larm && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  [charObj.Rfore, charObj.Lfore].forEach((forePart, idx) => {
    if (!forePart || !forePart.el) return;
    const col = idx === 0 ? '#D4E4F2' : '#EAF3FA';
    forePart.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (forePart === charObj.Rfore && charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (forePart === charObj.Lfore && charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return offG;
}

function mkKurzChar(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const actualRole = (role === 'doctor' || role === 'office_worker') ? 'analyst_m' : (role === 'lab_tech' ? 'nadia' : role);
  const ch = mkInsightChar(parent, x, y, sc, actualRole, facing, {
    withTablet: !!opts.withTablet,
    withClipboard: !!opts.withClipboard,
    withPhone: !!opts.withPhone,
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia' || role === 'doctor'),
    ...opts
  });
  if (!ch || !ch.place) return ch;
  stripAllStrokes(ch.place);

  if (role === 'raka' && !opts.skipAutoAlpine) {
    applyAlpineJacket(ch, false);
  } else if (role === 'doctor') {
    applyDoctorCoat(ch);
  } else if (role === 'lab_tech') {
    applyLabTechTunic(ch);
  } else if (role === 'office_worker') {
    applyOfficeWorkerAttire(ch);
  }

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
  const actualRole = (role === 'doctor' || role === 'office_worker') ? 'analyst_m' : (role === 'lab_tech' ? 'nadia' : role);
  const unit = mkSeatedWorkstationActor(parent, seatX, floorY, sc, actualRole, facing, {
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia' || role === 'doctor'),
    ...opts
  });
  if (unit && unit.ch) {
    if (role === 'raka' && !opts.skipAutoAlpine) {
      applyAlpineJacket(unit.ch, false);
    } else if (role === 'doctor') {
      applyDoctorCoat(unit.ch);
    } else if (role === 'lab_tech') {
      applyLabTechTunic(unit.ch);
    } else if (role === 'office_worker') {
      applyOfficeWorkerAttire(unit.ch);
    }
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
    // Move holding arm after head.el so arm + hand + magnifier ALWAYS paint ON TOP OF head & hair!
    ch.torso.el.appendChild(armObj.el);
  }
  const mg = G({ transform: 'translate(2, 6) rotate(' + (side === 'L' ? '-125' : '125') + ')', 'data-keep-facial-detail': '1' }, handObj.el);
  R(-5.5, -26, 11, 42, KK.WOOD_WARM, 5.5, mg);
  R(-7, -29, 14, 9, KK.GOLD_WARM, 3.5, mg);
  CI(0, -66, 37, 'rgba(92, 225, 230, 0.22)', mg, { 'data-mag-lens': '1', stroke: KK.CYAN_NEON, 'stroke-width': '7.0' });
  CI(0, -66, 30, 'none', mg, { stroke: '#FFFFFF', 'stroke-width': '2.0', opacity: '0.45' });
  PA('M -18 -79 Q -7 -90 10 -80', 'none', mg, { stroke: '#FFFFFF', 'stroke-width': '3.6', 'stroke-linecap': 'round', opacity: '0.82' });
  // Gripping #FDFEFE fingers wrapping cleanly over the wooden handle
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

// Pure Easy-Ease Walk Segment: Smooth easeInOutCubic translation, leg swing ramp, AND seamless upper-body pose blend!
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
    const ramp = Math.min(0.38, walkDur * 0.28);
    const walkEnv = easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01(rem / ramp));
    const u = easeInOutCubic(clamp01(dt / walkDur));
    const curX = lerp(x0, x1, u);
    const stridePh = dt * 7.4;
    const bounceY = -Math.abs(Math.sin(stridePh)) * 6.2 * walkEnv;
    setCharPosAndOpacity(ch, curX, yFloor + bounceY, 1, sc);
    animateSceneActor(ch, t, poseList, isSpeaking, stageStartT);
    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
      const sw = Math.sin(stridePh) * 18.5 * walkEnv;
      ch.Lthigh.r = lerp(ch.Lthigh.r || 0, sw, walkEnv); ch.Lthigh.apply();
      ch.Rthigh.r = lerp(ch.Rthigh.r || 0, -sw, walkEnv); ch.Rthigh.apply();
      ch.Lshin.r = lerp(ch.Lshin.r || 0, Math.max(0, -sw * 0.60), walkEnv); ch.Lshin.apply();
      ch.Rshin.r = lerp(ch.Rshin.r || 0, Math.max(0, sw * 0.60), walkEnv); ch.Rshin.apply();
      if (ch.Lfoot) { ch.Lfoot.r = -(ch.Lthigh.r + ch.Lshin.r) * 0.32; ch.Lfoot.apply(); }
      if (ch.Rfoot) { ch.Rfoot.r = -(ch.Rthigh.r + ch.Rshin.r) * 0.32; ch.Rfoot.apply(); }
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

// Reusable 7-Block One-Page Requirements Charter (1 Halaman · 0% Text Overflow · Smooth Easy-Ease Highlights!)
function buildOnePageCharter(parent, x, y, sc = 1.0, opts = {}) {
  const defs = document.getElementById('masterDefs');
  const uid = 'charter_' + Math.random().toString(36).slice(2, 8);
  const wrap = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1', 'data-self-tf': '1' }, parent);
  const w = 650, h = 510;
  R(-w / 2, -h / 2, w, h, KK.CREAM_WARM, 22, wrap, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 58, KK.NAVY_CARD, 22, wrap);
  R(-w / 2, -h / 2 + 34, w, 24, KK.NAVY_CARD, 0, wrap);
  CI(-w / 2 + 34, -h / 2 + 29, 10, KK.GOLD_WARM, wrap);
  TX(0, -h / 2 + 36, opts.title || 'RANCANGAN KEBUTUHAN · 1 HALAMAN', 19, KK.WHITE_PURE, wrap, {
    weight: 600, 'letter-spacing': '0.055em'
  });

  const blockDefs = [
    { num: '1', label: 'Latar Wawasan', sub: '18% daring · 62% FCR · 3 hr tiket', x: -302, y: -178, bw: 292, bh: 92, col: '#1C3568' },
    { num: '2', label: 'Kebutuhan Prioritas', sub: 'Maks. 3 urut (Eskalasi #1)', x: 10, y: -178, bw: 292, bh: 92, col: '#17546B' },
    { num: '3', label: 'Tujuan & Ukuran', sub: 'Hasil: 1 hr · Proses: 50% agen', x: -302, y: -72, bw: 292, bh: 92, col: '#1C3568' },
    { num: '4', label: 'Sumber Daya', sub: '2 pelatih (2 gelombang) · Dana', x: 10, y: -72, bw: 292, bh: 92, col: '#1C3568' },
    { num: '5', label: 'Risiko Utama', sub: 'Kapasitas Operasi (1 hr / 2 hr)', x: -302, y: 34, bw: 292, bh: 92, col: '#4A2545' },
    { num: '6', label: 'Pemangku Kepentingan', sub: 'Operasi · Layanan · Penantang', x: 10, y: 34, bw: 292, bh: 92, col: '#1C3568' },
    { num: '7', label: 'Keputusan yang Diminta', sub: 'Setujui anggaran & jadwal 2 gelombang pelatihan', x: -302, y: 140, bw: 604, bh: 94, col: KK.MINT_DEEP }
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

// 6. Panoramic 3-Plane World Builder (Identical to TC002_L3_KB1_LU2!)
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
    [[-120, floorY, 1.10], [115, floorY, 0.98], [1820, floorY, 1.04], [2040, floorY, 0.92]].forEach(([px, py, ps]) => {
      const pg = G({ transform: 'translate(' + px + ',' + py + ') scale(' + ps + ')' }, bgMid);
      R(-8, -48, 16, 52, '#10253A', 5, pg);
      PA('M -44 -38 L 0 -142 L 44 -38 Z', '#1E6F72', pg);
      PA('M -34 -82 L 0 -168 L 34 -82 Z', '#29948E', pg);
    });
    fxAmbientMotes(bgMid, 14, KK.GOLD_WARM, '#DFFBFF');
  } else if (theme === 'daylight_office') {
    for (let wx = -420; wx <= 4480; wx += 490) {
      R(wx, 85, 380, 560, '#78B9CE', 18, bgFar, { opacity: '0.25' });
      R(wx + 18, 105, 344, 240, '#A6E1EE', 12, bgFar, { opacity: '0.19' });
      R(wx + 425, 55, 32, 780, '#1B3B59', 6, bgMid, { opacity: '0.42' });
    }
    R(-900, 375, 5800, 12, '#1F4466', 4, bgMid, { opacity: '0.36' });
    fxAmbientMotes(bgMid, 12, '#E8FCFF', KK.GOLD_WARM);
  } else if (theme === 'clinical_lab') {
    // 2.5D Sterile Clinical Laboratory Environment: Cleanroom Glass Bays, Medical Cross Emblem, LED Surgical Strips, & Reagent Flask Shelves!
    EL(540, 420, 720, 320, 'url(#kkHaloCyan)', bgFar, { opacity: '0.36' });
    EL(1480, 440, 680, 300, 'url(#kkHaloMint)', bgFar, { opacity: '0.28' });
    // Overhead sterile cleanroom ceiling beam + LED surgical light panels
    R(-900, 36, 5600, 26, '#0D2238', 0, bgMid, { opacity: '0.68' });
    for (let lx = 80; lx <= 2850; lx += 540) {
      R(lx, 58, 250, 14, '#CEFAFF', 7, bgMid, { opacity: '0.48' });
      PA('M ' + (lx + 15) + ' 72 L ' + (lx + 235) + ' 72 L ' + (lx + 295) + ' 420 L ' + (lx - 45) + ' 420 Z', 'url(#kkLampFadeMint)', bgFar, { opacity: '0.52' });
    }
    // Sterile glass observation bays + cleanroom pillars
    for (let wx = -320; wx <= 3200; wx += 520) {
      R(wx, 108, 410, 495, '#6AB8CF', 18, bgFar, { opacity: '0.18' });
      R(wx + 20, 128, 370, 185, '#B2ECF7', 12, bgFar, { opacity: '0.14' });
      R(wx + 20, 332, 370, 18, '#B2ECF7', 6, bgFar, { opacity: '0.16' });
      R(wx + 452, 52, 34, 795, '#13314D', 6, bgMid, { opacity: '0.52' });
    }
    // Subtle Clinical Lab Cross Emblems (+) on upper cleanroom glass bays
    [415, 1455].forEach((cx) => {
      const medCrossG = G({ transform: 'translate(' + cx + ', 198)', opacity: '0.34' }, bgMid);
      CI(0, 0, 42, '#143957', medCrossG);
      R(-9, -24, 18, 48, KK.MINT_VIVID, 5, medCrossG);
      R(-24, -9, 48, 18, KK.MINT_VIVID, 5, medCrossG);
    });
    // Recessed Wall Laboratory Reagent Shelving Cabinets across both Lab Bench & Doctor Desk zones
    [135, 790, 1195, 1975].forEach((sx, si) => {
      const cabG = G({ transform: 'translate(' + sx + ', 265)', opacity: '0.52' }, bgMid);
      R(-118, 0, 236, 210, '#102A44', 14, cabG);
      R(-106, 14, 212, 84, '#183E61', 8, cabG);
      R(-106, 112, 212, 84, '#183E61', 8, cabG);
      // Top shelf: Erlenmeyer conical flasks & reagent bottles
      PA('M -72 94 L -56 54 L -56 38 L -46 38 L -46 54 L -30 94 Z', '#8CECF5', cabG, { opacity: '0.65' });
      PA('M -67 94 L -35 94 L -42 74 L -60 74 Z', KK.CYAN_NEON, cabG, { opacity: '0.82' });
      R(-8, 42, 30, 52, '#9BE8D8', 8, cabG, { opacity: '0.58' });
      R(-5, 62, 24, 30, KK.MINT_VIVID, 5, cabG, { opacity: '0.80' });
      R(-1, 32, 16, 12, '#CBEFF5', 3, cabG);
      CI(58, 74, 20, '#8CECF5', cabG, { opacity: '0.58' });
      R(52, 42, 12, 18, '#8CECF5', 3, cabG, { opacity: '0.58' });
      PA('M 40 78 A 18 18 0 0 0 76 78 Z', si === 0 ? KK.GOLD_WARM : KK.CYAN_SOFT, cabG, { opacity: '0.82' });
      // Bottom shelf: Test-tube rack & specimen containers
      R(-82, 168, 92, 24, '#0D2238', 5, cabG);
      [-68, -48, -28, -8].forEach((tx, ti) => {
        R(tx, 134, 10, 52, '#BDEFF7', 5, cabG, { opacity: '0.55' });
        R(tx + 1, 154, 8, 30, [KK.CYAN_NEON, KK.MINT_VIVID, KK.GOLD_WARM, KK.TEAL_BRIGHT][ti], 4, cabG, { opacity: '0.85' });
      });
      R(32, 140, 44, 52, '#12314F', 8, cabG);
      R(38, 152, 32, 10, KK.CYAN_SOFT, 4, cabG, { opacity: '0.75' });
    });
    // Sterile hygienic wall wainscot trim across the laboratory
    R(-900, 625, 5600, 10, '#225978', 4, bgMid, { opacity: '0.45' });
    fxAmbientMotes(bgMid, 12, '#DFFBFF', KK.MINT_VIVID);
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

  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
  R(-1600, floorY, 7400, Math.max(720, 1850 - floorY), floorMap[theme] || floorMap.cyan_command, 0, floorG);
  const rimCol = theme === 'crisis_alert' ? KK.CORAL_CRISIS : (theme === 'warm_sunset' || theme === 'alpine_dawn' ? KK.GOLD_WARM : KK.CYAN_SOFT);
  if (!opts.noFloorRim) {
    R(-1600, floorY - 2, 7400, 5, rimCol, 0, floorG, { opacity: '0.60' });
    EL(960, floorY + 16, 820, 24, theme === 'crisis_alert' ? 'url(#kkHaloCoral)' : (theme === 'warm_sunset' ? 'url(#kkHaloGold)' : 'url(#kkHaloCyan)'), floorG);
  }

  if (theme !== 'alpine_dawn' && !opts.customFg) {
    PA('M -280 1160 C -210 860 -40 830 85 1160 Z', '#050B1D', fgBokeh, { opacity: '0.46', filter: 'url(#kkFgBlur)' });
    PA('M 1835 1160 C 1960 830 2130 860 2200 1160 Z', '#050B1D', fgBokeh, { opacity: '0.46', filter: 'url(#kkFgBlur)' });
    CI(-40, 120, 64, rimCol, fgBokeh, { opacity: '0.18', filter: 'url(#kkFgBlur)' });
    CI(1960, 135, 70, KK.CYAN_SOFT, fgBokeh, { opacity: '0.15', filter: 'url(#kkFgBlur)' });
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}
