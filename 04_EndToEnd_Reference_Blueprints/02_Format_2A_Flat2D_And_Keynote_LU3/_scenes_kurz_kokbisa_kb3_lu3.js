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


/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   PART 1: SHARED HELPERS + BLOCKS B01..B06 (SLOT_STRIDE = 45.0s)
   - Bespoke Architectural Studio & Blueprint Metaphor ("Gambar Rumah Indah -> Denah, Ukuran, Anggaran")
   - NusaNet Priority Follow-Through (#1 Alur Aktivasi & #2 Pelatihan Petugas -> Penjualan, Operasi, Keuangan)
   - Multi-Angle Cinematography (OTS Architect Easel & Blueprint Table, Courtyard 6 Foundation Pillars,
     Top-Down 5-Element Blueprint + Zoom-In, 4-Stage Collaborative Target Relay,
     5-Factor Precision Balance + 39% Global AI Survey + Sub-Floor X-Ray Hidden Cost,
     2-City Pilot Testbed + 4-Quadrant Stakeholder Map)
============================================================================ */

const rootSvg = document.getElementById('v2HudRoot') || document.getElementById('scene') || worldRoot;
const masterDefsGlobal = document.getElementById('masterDefs') || rootSvg;
const SLOT_STRIDE = 45.0;

const _origTX = TX;
const TX_Compat = function(x, y, text, size, a5, a6, a7, a8, a9) {
  if (typeof a5 === 'number') {
    const weight = a5;
    const fill = a6;
    const parent = a7 || worldRoot;
    const anchor = typeof a8 === 'string' ? a8 : 'middle';
    const extra = (a9 && typeof a9 === 'object') ? a9 : ((a8 && typeof a8 === 'object') ? a8 : {});
    return _origTX(x, y, text, size, fill, parent, { weight, anchor, ...extra });
  }
  return _origTX(x, y, text, size, a5, a6 || worldRoot, a7 || {});
};

const _origDrawSolidPill = drawSolidPill;
drawSolidPill = function(parent, x, y, textStr, bgCol, txtCol, arg7, arg8, arg9, arg10) {
  if (typeof arg8 === 'number') {
    return _origDrawSolidPill(parent, x, y, textStr, bgCol, txtCol, arg8, { size: arg7 || 20, tExit: arg9 || null, padX: arg10 || 24 });
  }
  return _origDrawSolidPill(parent, x, y, textStr, bgCol, txtCol, arg7, arg8 || {});
};

const _origDrawAnimCheck = drawAnimCheck;
drawAnimCheck = function(parent, x, y, a4, a5, a6, a7) {
  if (typeof a6 === 'number') {
    return _origDrawAnimCheck(parent, x, y, a6, a4 || 20, a5 || '#FFFFFF', KK.MINT_VIVID);
  }
  return _origDrawAnimCheck(parent, x, y, a4, a5, a6, a7);
};

function subSceneEnv(lt, tIn, tOut, fadeIn = 0.28, fadeOut = 0.26) {
  const uIn = tIn <= 0.001 ? 1.0 : easeInOutCubic(clamp01((lt - tIn) / fadeIn));
  const uOut = tOut === null || tOut === undefined ? 1.0 : (1.0 - easeInOutCubic(clamp01((lt - tOut) / fadeOut)));
  return clamp01(uIn * uOut);
}

function setActVis(el, op, cx = 960, cy = 515, zoomDelta = 0.025) {
  if (!el) return;
  if (op <= 0.012) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';
  el.setAttribute('opacity', op.toFixed(3));
  if (zoomDelta > 0 && op < 0.999) {
    const sc = lerp(1.0 - zoomDelta, 1.0, op);
    el.setAttribute('transform', 'translate(' + cx + ',' + cy + ') scale(' + sc.toFixed(4) + ') translate(' + (-cx) + ',' + (-cy) + ')');
  } else {
    el.removeAttribute('transform');
  }
}

function animPop(el, cx, cy, lt, t0, dur = 0.34, liftY = 14) {
  if (!el) return;
  if (lt < t0) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';
  const w = clamp01((lt - t0) / dur);
  if (w >= 1.0) {
    el.setAttribute('opacity', '1');
    el.removeAttribute('transform');
    return;
  }
  const sc = Math.max(0.01, lerp(0.56, 1.0, backOutC(w, 1.32)));
  const dy = lerp(liftY, 0, backOutC(w, 1.22));
  el.setAttribute('opacity', easeOutCubic(Math.min(1, w * 1.5)).toFixed(3));
  el.setAttribute(
    'transform',
    'translate(' + cx.toFixed(1) + ',' + (cy + dy).toFixed(1) + ') scale(' + sc.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
  );
}

function applyTeknisiSafetyGear(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return;
  const tEl = charObj.torso.el;
  const vestG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) tEl.insertBefore(vestG, frontRef);
  else tEl.appendChild(vestG);
  PA('M -46 -140 L -18 -140 L -14 8 L -58 8 L -54 -96 Z', '#FF9F43', vestG);
  PA('M 18 -140 L 46 -140 L 54 -96 L 58 8 L 14 8 Z', '#FF9F43', vestG);
  R(-55, -52, 40, 10, KK.GOLD_WARM, 4, vestG);
  R(15, -52, 40, 10, KK.GOLD_WARM, 4, vestG);
  if (charObj.head && charObj.head.el) {
    const hatG = G({ transform: 'translate(0, -118)' }, charObj.head.el);
    PA('M -68 8 C -66 -46 66 -46 68 8 Z', KK.GOLD_WARM, hatG);
    R(-16, -40, 32, 44, '#FFE599', 10, hatG);
    R(-78, 4, 156, 12, '#F0A500', 6, hatG);
  }
}

function mkLu3Actor(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const ch = mkInsightChar(parent, x, y, sc, role, facing, {
    ...opts,
    withTablet: false,
    withClipboard: false,
    withPhone: false,
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia')
  });
  if (!ch || !ch.place) return ch;
  ch.place.setAttribute('data-actor-box', '1');
  stripAllStrokes(ch.place);
  if (role === 'teknisi' && opts.helmet === true) {
    applyTeknisiSafetyGear(ch);
  }

  const browHost = ch.__headTurnG || (ch.head && ch.head.el);
  if (browHost) {
    const lx = -25.5, rx = 25.5, by = -69.5;
    const browWrap = G({ opacity: '0', 'data-keep-facial-detail': '1' }, browHost);
    if (ch.lidHalfG && ch.lidHalfG.parentNode === browHost) {
      browHost.insertBefore(browWrap, ch.lidHalfG);
    }
    R(lx - 13, by - 6.5, (rx - lx) + 26, 10.5, '#FDFEFE', 4, browWrap);
    const bWorried = G({ opacity: '0' }, browWrap);
    PA('M ' + (lx - 11) + ' ' + (by + 2.2) + ' L ' + (lx + 10) + ' ' + (by - 3.8) + ' L ' + (lx + 10) + ' ' + (by - 0.2) + ' L ' + (lx - 11) + ' ' + (by + 5.2) + ' Z', '#1F2855', bWorried);
    PA('M ' + (rx - 10) + ' ' + (by - 3.8) + ' L ' + (rx + 11) + ' ' + (by + 2.2) + ' L ' + (rx + 11) + ' ' + (by + 5.2) + ' L ' + (rx - 10) + ' ' + (by - 0.2) + ' Z', '#1F2855', bWorried);
    const bHappy = G({ opacity: '0' }, browWrap);
    PA('M ' + (lx - 11) + ' ' + (by + 0.5) + ' Q ' + lx + ' ' + (by - 6.8) + ' ' + (lx + 10) + ' ' + (by + 0.5) + ' L ' + (lx + 9.5) + ' ' + (by + 3.6) + ' Q ' + lx + ' ' + (by - 3.2) + ' ' + (lx - 10.5) + ' ' + (by + 3.6) + ' Z', '#1F2855', bHappy);
    PA('M ' + (rx - 10) + ' ' + (by + 0.5) + ' Q ' + rx + ' ' + (by - 6.8) + ' ' + (rx + 11) + ' ' + (by + 0.5) + ' L ' + (rx + 10.5) + ' ' + (by + 3.6) + ' Q ' + rx + ' ' + (by - 3.2) + ' ' + (rx - 9.5) + ' ' + (by + 3.6) + ' Z', '#1F2855', bHappy);
    ch.__brows = { wrap: browWrap, worried: bWorried, happy: bHappy };
  }
  return ch;
}

function lockMouthIfSilent(ch, isSpeaking) {
  if (!ch) return;
  ch.__mouthGesture = isSpeaking ? null : { mode: 'closed', amt: 0 };
}

function applyActorMood(ch, t, mood = 'neutral', opts = {}) {
  if (!ch) return;
  const isVoSpeaker = Boolean(opts.isSpeaking && ch.__role === 'raka');
  const b = ch.__brows;
  if (b) {
    if (mood === 'neutral' || mood === 'focused') {
      b.wrap.setAttribute('opacity', '0');
    } else {
      b.wrap.setAttribute('opacity', '1');
      b.worried.setAttribute('opacity', (mood === 'worried' || mood === 'skeptical') ? '1' : '0');
      b.happy.setAttribute('opacity', (mood === 'happy' || mood === 'proud' || mood === 'relieved') ? '1' : '0');
    }
  }
  if (!isVoSpeaker) {
    if (mood === 'worried' || mood === 'skeptical') ch.__mouthGesture = { mode: 'frown', amt: 0.72 };
    else if (mood === 'happy' || mood === 'proud' || mood === 'relieved') ch.__mouthGesture = { mode: 'smile', amt: 0.78 };
    else ch.__mouthGesture = { mode: 'closed', amt: 0 };
  } else {
    ch.__mouthGesture = null;
  }
}

function animateWalkClean(ch, t, x0, x1, yFloor, sc, tStart, walkDur, walkPose, endPose, isSpeaking, stageStartT, opacityVal = 1.0) {
  if (!ch) return;
  lockMouthIfSilent(ch, isSpeaking);
  const dt = t - tStart;
  const walkEnv = clamp01(dt / 0.22) * clamp01((walkDur - dt) / 0.24);
  const poseTimeline = [
    { t: stageStartT, dur: 0, pose: walkPose || 'neutral' },
    { t: tStart + walkDur - 0.16, dur: 0.34, pose: endPose || 'presentRight' }
  ];
  const resetLegs = () => {
    ['Lthigh', 'Rthigh', 'Lshin', 'Rshin'].forEach((k) => {
      if (ch[k]) { ch[k].r = 0; ch[k].apply(); }
    });
  };
  if (dt <= 0) {
    setCharPosAndOpacity(ch, x0, yFloor, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    resetLegs();
  } else if (dt < walkDur) {
    const u = easeInOutCubic(clamp01(dt / walkDur));
    const curX = lerp(x0, x1, u);
    const stridePh = dt * 7.4;
    const bounceY = -Math.abs(Math.sin(stridePh)) * 6.4 * walkEnv;
    setCharPosAndOpacity(ch, curX, yFloor + bounceY, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
      const sw = Math.sin(stridePh) * 18.0 * walkEnv;
      ch.Lthigh.r = sw; ch.Lthigh.apply();
      ch.Rthigh.r = -sw; ch.Rthigh.apply();
      ch.Lshin.r = Math.max(0, -sw * 0.58); ch.Lshin.apply();
      ch.Rshin.r = Math.max(0, sw * 0.58); ch.Rshin.apply();
    }
  } else {
    setCharPosAndOpacity(ch, x1, yFloor, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    resetLegs();
  }
}

function drawSubLampClean(parent, lampX, mode = 'cyan', lampY = 98) {
  const lampWrap = G({ transform: 'translate(' + lampX + ', 0)', 'pointer-events': 'none' }, parent);
  const grad = mode === 'coral' ? 'url(#kkLampFadeCoral)' : (mode === 'gold' ? 'url(#kkLampFadeGold)' : 'url(#kkLampFadeMint)');
  const bCol = mode === 'coral' ? KK.CORAL_CRISIS : (mode === 'gold' ? KK.GOLD_WARM : KK.MINT_VIVID);
  PA('M -54 ' + lampY + ' L 54 ' + lampY + ' L 285 825 L -285 825 Z', grad, lampWrap, { opacity: '0.74' });
  R(-4, -180, 8, 180 + lampY - 20, '#1B294F', 3, lampWrap);
  PA('M -58 ' + lampY + ' C -50 ' + (lampY - 34) + ' 50 ' + (lampY - 34) + ' 58 ' + lampY + ' Z', '#24386B', lampWrap);
  EL(0, lampY + 2, 38, 7, bCol, lampWrap, { opacity: '0.88' });
  return lampWrap;
}

// Reusable Modern Architectural House/Hub Building (Lineless 0% stroke, warm windows, clean roof!)
function drawModernHouseModel(parent, cx, floorY, sc = 1.0, opts = {}) {
  const g = G({ transform: 'translate(' + cx + ',' + floorY + ') scale(' + sc + ')' }, parent);
  EL(0, 8, 250, 14, 'rgba(6,14,32,0.34)', g);
  // Concrete terrace base
  R(-235, -24, 470, 26, '#284570', 8, g);
  // Main 2-wing modern facade
  R(-195, -225, 255, 202, opts.wireframe ? '#13325C' : '#FDFEFE', 10, g);
  R(40, -175, 155, 152, opts.wireframe ? '#0F284A' : '#DCEAF7', 10, g);
  // Pitched warm slate/teal architectural roof + overhang
  PA('M -222 -218 L -68 -318 L 88 -218 Z', opts.wireframe ? '#1E5478' : '#1E6E85', g);
  R(28, -188, 182, 20, KK.GOLD_WARM, 6, g);
  // Warm glowing windows & entrance door
  const winCol = opts.wireframe ? '#2796A3' : KK.GOLD_WARM;
  R(-152, -182, 68, 56, winCol, 8, g);
  R(-62, -182, 68, 56, winCol, 8, g);
  R(76, -138, 84, 54, winCol, 8, g);
  R(-98, -98, 62, 75, '#152B56', 8, g);
  CI(-48, -58, 4.5, KK.GOLD_WARM, g);
  // Garden shrubs
  CI(-205, -36, 22, KK.MINT_DEEP, g);
  CI(205, -36, 22, KK.MINT_DEEP, g);
  return g;
}

/* ============================================================================
   B01 (Slot 0, B = 0.0, dur = 16.700s) — Cold Open Studio Arsitek: Gambar Rumah vs Denah, Ukuran & Anggaran
   - 1a (0.00..3.60s): 3.50s Silent Intro — OTS Architect Raka viewing Framed Dream House Painting vs Empty Lot
   - 1b (3.60..8.74s): Unrolling Blueprint (Denah @ 6.55s), Brass Ruler (Ukuran @ 6.97s), Budget Ledger (Anggaran @ 7.63s)
   - 1c (8.74..16.70s): Wide Architectural Courtyard — 6 Foundation Pillars rise -> Morph into Top-Left HUD!
============================================================================ */
{
  const B = 0 * SLOT_STRIDE;
  const s = createStage('b01_arsitek_denah_rumah', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 825, customFg: true });

  // Act 1a + 1b: Architect's Studio Interior (OTS POV)
  const actStudio = G({}, env.hero);
  R(-220, -120, 2360, 1320, '#09152E', 0, actStudio);

  // Studio Panorama Window looking out at Empty Staked Lot ("Belum Dapat Dibangun")
  const stWinId = 'kb3_lu3_archWinClip';
  const stWinCp = N('clipPath', { id: stWinId }, masterDefsGlobal);
  R(785, 86, 995, 412, '#FFFFFF', 22, stWinCp);

  const lotViewG = G({ 'clip-path': 'url(#' + stWinId + ')' }, actStudio);
  R(760, 75, 1040, 285, 'url(#kkSkyAlpine)', 0, lotViewG);
  PA('M 760 360 L 1030 235 L 1310 360 Z', '#1E466E', lotViewG);
  PA('M 1180 360 L 1510 205 L 1820 360 Z', '#163859', lotViewG);
  CI(1625, 168, 42, '#FFE8A3', lotViewG);
  R(760, 352, 1040, 160, '#13334F', 0, lotViewG);
  // Empty staked construction plot markers
  R(1055, 388, 450, 72, '#1A4363', 12, lotViewG);
  R(1070, 362, 10, 44, KK.GOLD_WARM, 3, lotViewG);
  R(1485, 362, 10, 44, KK.GOLD_WARM, 3, lotViewG);
  const lotStatusPill = G({}, lotViewG);
  R(1115, 118, 340, 44, '#13264F', 22, lotStatusPill);
  const lotStatusTx = TX_Compat(1285, 147, 'LAHAN MASIH KOSONG', 16.5, 700, KK.GOLD_WARM, lotStatusPill, 'middle');
  R(785, 86, 995, 412, 'none', 22, actStudio, { stroke: '#1F3A6E', 'stroke-width': '12' });

  // Left Framed Painting on Wooden Easel: "GAMBAR RUMAH INDAH"
  const easelG = G({ transform: 'translate(495, 295)' }, actStudio);
  PA('M -95 235 L -24 -195 L 24 -195 L 95 235 L 72 235 L 0 -145 L -72 235 Z', '#9E6B43', easelG);
  R(-215, -165, 430, 295, KK.WOOD_WARM, 20, easelG, { filter: 'url(#propRimShadow)' });
  R(-195, -145, 390, 255, '#DDF6FF', 14, easelG);
  R(-195, 44, 390, 66, '#7ED9B4', 10, easelG);
  drawModernHouseModel(easelG, 0, 62, 0.56);
  R(-150, -132, 300, 36, '#152B56', 18, easelG);
  TX_Compat(0, -108, 'GAMBAR RUMAH INDAH', 15, 700, KK.GOLD_WARM, easelG, 'middle');

  // Wide Mahogany Drafting Desk across Foreground (y = 532..1080)
  R(-120, 532, 2160, 560, '#0D1D40', 0, actStudio);
  R(60, 526, 1800, 18, KK.WOOD_WARM, 8, actStudio);

  // 1) Unrolling Cyan Architectural Blueprint ("DENAH" @ 6.55s)
  const denahCardG = G({ opacity: '0' }, actStudio);
  R(685, 566, 390, 245, '#0E3B66', 20, denahCardG, { filter: 'url(#propRimShadow)' });
  R(701, 582, 358, 213, '#134E80', 14, denahCardG);
  PA('M 745 635 L 1015 635 L 1015 755 L 745 755 Z M 875 635 L 875 755 M 745 695 L 875 695', 'none', denahCardG, {
    stroke: '#8CF0FF', 'stroke-width': '4'
  });
  R(795, 594, 170, 34, '#092647', 17, denahCardG);
  TX_Compat(880, 617, '1. DENAH ✓', 16.5, 700, KK.CYAN_NEON, denahCardG, 'middle');

  // 2) Brass Architectural Scale Ruler & Caliper ("UKURAN" @ 6.97s)
  const ukuranCardG = G({ opacity: '0' }, actStudio);
  R(1105, 566, 330, 245, '#16315E', 20, ukuranCardG, { filter: 'url(#propRimShadow)' });
  R(1145, 668, 250, 38, KK.GOLD_WARM, 8, ukuranCardG);
  for (let ti = 0; ti < 9; ti++) {
    R(1162 + ti * 26, 668, 4, ti % 2 === 0 ? 20 : 12, '#15254E', 1, ukuranCardG);
  }
  TX_Compat(1270, 748, '12m × 8m • Presisi', 18, 700, '#FFFFFF', ukuranCardG, 'middle');
  R(1185, 594, 170, 34, '#0B1D3D', 17, ukuranCardG);
  TX_Compat(1270, 617, '2. UKURAN ✓', 16.5, 700, KK.GOLD_WARM, ukuranCardG, 'middle');

  // 3) Emerald Approved Budget Ledger ("ANGGARAN" @ 7.63s)
  const anggaranCardG = G({ opacity: '0' }, actStudio);
  R(1465, 566, 335, 245, '#0F3B3E', 20, anggaranCardG, { filter: 'url(#propRimShadow)' });
  R(1505, 654, 255, 58, KK.MINT_DEEP, 14, anggaranCardG);
  TX_Compat(1632, 691, 'Rp Terukur ✓', 22, 700, '#FFFFFF', anggaranCardG, 'middle');
  TX_Compat(1632, 752, 'Siap Dibangun', 17.5, 600, KK.GOLD_WARM, anggaranCardG, 'middle');
  R(1532, 594, 200, 34, '#082629', 17, anggaranCardG);
  TX_Compat(1632, 617, '3. ANGGARAN ✓', 16.5, 700, KK.MINT_VIVID, anggaranCardG, 'middle');

  // Foreground OTS Architect Raka (Left Shoulder & Head, Seamless Neck, Right Hand reaching table!)
  const otsArchG = G({}, actStudio);
  const archRightArm = PA('', '#24356E', otsArchG);
  const archRightHand = G({}, otsArchG);
  CI(0, 0, 21, '#FDFEFE', archRightHand);

  const archBody = G({}, otsArchG);
  R(274, 464, 68, 86, '#E8EEF7', 24, archBody);
  PA('M 42 1120 L 86 642 C 102 574 166 538 262 538 L 356 538 C 442 538 496 576 510 648 L 550 1120 Z', '#1F2E60', archBody);
  PA('M 42 1120 L 86 642 C 102 574 166 538 262 538 L 292 538 L 272 1120 Z', '#162147', archBody);
  PA('M 222 542 C 264 520 344 520 386 542 L 372 564 C 334 548 272 548 236 564 Z', '#FDFEFE', archBody);

  const archHeadG = G({ transform: 'translate(308, 392)' }, otsArchG);
  PA('M 68 -48 C 108 -34 118 22 92 64 C 78 84 52 92 32 90 Z', '#FDFEFE', archHeadG);
  CI(78, 22, 18, '#FDFEFE', archHeadG);
  R(72, -16, 38, 6, '#2796A3', 3, archHeadG);
  PA('M -112 12 C -122 -76 -64 -138 14 -138 C 86 -138 122 -84 106 -14 C 98 18 76 18 68 38 C 56 68 34 88 -12 88 C -68 88 -104 58 -112 12 Z', '#1F2855', archHeadG);

  // Act 1c (8.74..16.70s): Wide Architectural Courtyard + 6 Foundation Pillars + One-Page Summary Icon!
  const actSite1c = G({}, env.hero);
  R(-420, 745, 2760, 380, '#102A4A', 0, actSite1c);
  R(180, 726, 1560, 34, '#1B426B', 12, actSite1c);
  const wireHouse1c = drawModernHouseModel(actSite1c, 1525, 728, 0.72, { wireframe: true });

  const sitePillars1c = Array.from({ length: 6 }, (_, pi) => {
    const px = 345 + pi * 165;
    const wrap = G({ opacity: '0' }, actSite1c);
    const pg = G({ transform: 'translate(' + px + ', 726)' }, wrap);
    R(-34, -88, 68, 88, pi === 0 ? KK.GOLD_WARM : '#2796A3', 12, pg);
    R(-42, -98, 84, 16, '#FDFEFE', 6, pg);
    TX_Compat(0, -40, String(pi + 1), 24, 700, '#0D1D40', pg, 'middle');
    return { g: wrap, px, t0: 10.05 + pi * 0.16 };
  });

  const onePageBadge1c = G({ opacity: '0' }, actSite1c);
  R(620, 255, 680, 92, '#152B56', 24, onePageBadge1c, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 310, 'Kebutuhan Terukur • Dirangkum 1 Halaman ✓', 24, 700, KK.GOLD_WARM, onePageBadge1c, 'middle');

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const opStudio = subSceneEnv(lt, 0.0, 8.68, 0.01, 0.25);
    const opSite = subSceneEnv(lt, 8.76, null, 0.25, 0.25);
    setActVis(actStudio, opStudio, 960, 530, 0.02);
    setActVis(actSite1c, opSite, 960, 520, 0.02);

    if (opStudio > 0.01) {
      animPop(denahCardG, 880, 688, lt, 6.45, 0.34, 16);
      animPop(ukuranCardG, 1270, 688, lt, 6.92, 0.34, 16);
      animPop(anggaranCardG, 1632, 688, lt, 7.55, 0.34, 16);

      if (lt < 6.45) {
        lotStatusTx.textContent = 'BELUM ADA DENAH & UKURAN';
        lotStatusTx.setAttribute('fill', KK.GOLD_WARM);
      } else {
        lotStatusTx.textContent = 'DENAH, UKURAN & ANGGARAN SIAP ✓';
        lotStatusTx.setAttribute('fill', KK.MINT_VIVID);
      }

      const reachU = easeInOutCubic(clamp01((lt - 6.25) / 1.45));
      const rhX = lerp(615, 1185, reachU);
      const rhY = lerp(685, 665, reachU);
      archRightHand.setAttribute('transform', 'translate(' + rhX.toFixed(1) + ',' + rhY.toFixed(1) + ')');
      archRightArm.setAttribute(
        'd',
        'M 456 648 Q 585 735 ' + rhX.toFixed(1) + ' ' + (rhY - 14).toFixed(1) +
        ' L ' + rhX.toFixed(1) + ' ' + (rhY + 18).toFixed(1) +
        ' Q 575 782 442 718 Z'
      );
      archHeadG.setAttribute('transform', 'translate(308, 392) rotate(' + lerp(1.0, 5.5, reachU).toFixed(2) + ')');
    }

    if (opSite > 0.01) {
      sitePillars1c.forEach((sp) => animPop(sp.g, sp.px, 680, lt, sp.t0, 0.32, 20));
      animPop(onePageBadge1c, 960, 301, lt, 13.20, 0.38, 16);
      wireHouse1c.setAttribute('opacity', clamp01((lt - 9.10) / 0.50).toFixed(2));
    }
  };
}

/* ============================================================================
   B02 (Slot 1, B = 45.0, dur = 16.433s) — Kasus NusaNet: Urutan Teratas & Meja Lintas Fungsi
   - 2a (0.00..9.73s): Raka walks into NusaNet Design Room + Top-2 Priority Blueprint (#1 Aktivasi, #2 Pelatihan)
   - 2b (9.73..16.43s): Cross-Functional Review with Penjualan, Operasi, & Keuangan before Budget Submission!
============================================================================ */
{
  const B = 1 * SLOT_STRIDE;
  const s = createStage('b02_nusanet_lintas_fungsi', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 2a: Top-2 Priorities from LU2 (#1 Perbaikan Alur Aktivasi & #2 Pelatihan Petugas)
  const act2a = G({}, env.hero);
  const board2a = G({}, act2a);
  R(620, 195, 980, 445, '#10244A', 26, board2a, { filter: 'url(#propRimShadow)' });
  TX_Compat(1110, 254, 'PRIORITAS TERATAS NUSANET • DARI LU SEBELUMNYA', 19.5, 700, KK.CYAN_NEON, board2a, 'middle');

  const prio1G = G({}, board2a);
  R(675, 295, 870, 132, KK.MINT_DEEP, 22, prio1G);
  CI(748, 361, 38, KK.GOLD_WARM, prio1G);
  TX_Compat(748, 370, '#1', 24, 700, '#0E1C3D', prio1G, 'middle');
  TX_Compat(822, 370, 'Perbaikan Alur Aktivasi', 25, 700, '#FFFFFF', prio1G, 'start');

  const prio2G = G({}, board2a);
  R(675, 455, 870, 132, '#1A5276', 22, prio2G);
  CI(748, 521, 38, KK.CYAN_NEON, prio2G);
  TX_Compat(748, 530, '#2', 24, 700, '#0E1C3D', prio2G, 'middle');
  TX_Compat(822, 530, 'Pelatihan Petugas', 25, 700, '#FFFFFF', prio2G, 'start');

  const raka2a = mkLu3Actor(act2a, 240, 825, 0.80, 'raka', 1);

  // 2b: Cross-Functional Alignment Table (Penjualan, Operasi, Keuangan)
  const act2b = G({}, env.hero);
  drawSolidPill(act2b, 960, 168, 'Dibahas Lintas Fungsi Sebelum Anggaran Diajukan', '#15254E', KK.GOLD_WARM, 22, B + 10.10, null, 28);

  const fnSpecs2b = [
    { x: 435, title: 'PENJUALAN', sub: 'Janji Waktu ke Pelanggan', col: '#1C5B7E', t0: 11.35 },
    { x: 960, title: 'OPERASI', sub: 'Kapasitas Tim Lapangan', col: KK.MINT_DEEP, t0: 12.15 },
    { x: 1485, title: 'KEUANGAN', sub: 'Kelayakan Anggaran', col: '#283F73', t0: 13.00 }
  ];
  const fnCards2b = fnSpecs2b.map((fn) => {
    const cg = G({}, act2b);
    R(fn.x - 225, 248, 450, 235, '#0F2248', 24, cg, { filter: 'url(#propRimShadow)' });
    R(fn.x - 195, 280, 390, 62, fn.col, 16, cg);
    TX_Compat(fn.x, 320, fn.title, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(fn.x, 405, fn.sub, 19.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...fn };
  });

  drawEnvTable(act2b, 960, 825, 920, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const raka2b = mkLu3Actor(act2b, 275, 825, 0.78, 'raka', 1);
  const nadia2b = mkLu3Actor(act2b, 755, 825, 0.75, 'nadia', 1);
  const tek2b = mkLu3Actor(act2b, 1165, 825, 0.75, 'teknisi', -1, { helmet: true });
  const atas2b = mkLu3Actor(act2b, 1645, 825, 0.76, 'atasan', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak2a = lt >= 1.10 && lt <= 8.80;
    const speak2b = lt >= 10.10 && lt <= 15.10;
    const op2a = subSceneEnv(lt, 0.0, 9.68, 0.01, 0.25);
    const op2b = subSceneEnv(lt, 9.76, null, 0.25, 0.25);
    setActVis(act2a, op2a, 960, 520, 0.02);
    setActVis(act2b, op2b, 960, 520, 0.02);

    if (op2a > 0.01) {
      animateWalkClean(raka2a, t, 195, 435, 825, 0.80, B + 0.35, 3.80, 'presentRight', 'pointR', speak2a, B, op2a);
      animPop(prio1G, 1110, 361, lt, 5.45, 0.36, 16);
      animPop(prio2G, 1110, 521, lt, 6.45, 0.36, 16);
    }
    if (op2b > 0.01) {
      fnCards2b.forEach((fc) => animPop(fc.el, fc.x, 365, lt, fc.t0, 0.35, 16));
      lockMouthIfSilent(raka2b, speak2b);
      setCharPosAndOpacity(raka2b, 275, 825, op2b, 0.78);
      setCharPosAndOpacity(nadia2b, 755, 825, op2b, 0.75);
      setCharPosAndOpacity(tek2b, 1165, 825, op2b, 0.75);
      setCharPosAndOpacity(atas2b, 1645, 825, op2b, 0.76);
      animateSceneActor(raka2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentRight' }], speak2b, B);
      animateSceneActor(nadia2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentRight' }], false, B);
      animateSceneActor(tek2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentLeft' }], false, B);
      animateSceneActor(atas2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}

/* ============================================================================
   B03 (Slot 2, B = 90.0, dur = 21.667s) — Langkah 1: Pernyataan Kebutuhan 5 Unsur & Hasil Bukan Alat
   - 3a (0.00..11.78s): Top-Down Blueprint Table + Camera Zoom-In onto 5 Requirement Elements!
   - 3b (11.78..16.65s): NusaNet Concrete Gauge (Waktu Aktivasi 6 Hari Kerja -> 3 Hari dalam 2 Kuartal)
   - 3c (16.65..21.67s): Physical Contrast — Solusi Terselubung/Alat ✗ vs Hasil yang Dibutuhkan ✓
============================================================================ */
{
  const B = 2 * SLOT_STRIDE;
  const s = createStage('b03_langkah1_lima_unsur', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 3a: 5 Structural Blueprint Cards on Drafting Table + Camera Zoom-In!
  const act3a = G({}, env.hero);
  drawEnvTable(act3a, 960, 825, 1360, 138, KK.WOOD_WARM, KK.SLATE_DESK);
  drawSolidPill(act3a, 960, 195, 'Langkah 1 • Pernyataan Kebutuhan 5 Unsur', '#15254E', KK.GOLD_WARM, 22, B + 0.95, B + 4.95, 28);

  const el5Specs = [
    { x: 350, lbl: '1. Pihak', sub: 'Tim Aktivasi', col: '#184A78', t0: 5.48 },
    { x: 655, lbl: '2. Kebutuhan', sub: 'Pangkas Waktu', col: '#1B618C', t0: 6.12 },
    { x: 960, lbl: '3. Tujuan', sub: 'Cegah Batal', col: '#1E788F', t0: 6.94 },
    { x: 1265, lbl: '4. Waktu', sub: '2 Kuartal', col: '#196F65', t0: 7.58 },
    { x: 1570, lbl: '5. Indikator', sub: 'Dasar & Target', col: KK.MINT_DEEP, t0: 8.54 }
  ];
  const el5Cards = el5Specs.map((es) => {
    const cg = G({}, act3a);
    R(es.x - 138, 495, 276, 178, es.col, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(es.x, 566, es.lbl, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(es.x, 616, es.sub, 17.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...es };
  });

  // 3b: Concrete NusaNet Target Gauge (6 Hari Kerja -> 3 Hari Kerja dalam 2 Kuartal!)
  const act3b = G({}, env.hero);
  const gaugeBox3b = G({}, act3b);
  R(410, 215, 1100, 465, '#0E244D', 28, gaugeBox3b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 282, 'CONTOH PERNYATAAN KEBUTUHAN NUSANET', 21, 700, KK.CYAN_NEON, gaugeBox3b, 'middle');

  R(495, 342, 355, 165, '#3E1A33', 22, gaugeBox3b);
  TX_Compat(672, 405, 'Garis Dasar', 19, 600, KK.CORAL_CRISIS, gaugeBox3b, 'middle');
  TX_Compat(672, 462, '6 Hari Kerja', 34, 700, '#FFFFFF', gaugeBox3b, 'middle');

  PA('M 885 425 L 1025 425', 'none', gaugeBox3b, { stroke: KK.GOLD_WARM, 'stroke-width': '10', 'stroke-linecap': 'round' });
  PA('M 1005 403 L 1042 425 L 1005 447 Z', KK.GOLD_WARM, gaugeBox3b);

  const tgt3bCard = G({}, gaugeBox3b);
  R(1070, 342, 355, 165, KK.MINT_DEEP, 22, tgt3bCard);
  TX_Compat(1247, 405, 'Target Terukur', 19, 600, KK.GOLD_WARM, tgt3bCard, 'middle');
  TX_Compat(1247, 462, '3 Hari Kerja ✓', 34, 700, '#FFFFFF', tgt3bCard, 'middle');

  const qPill3b = G({}, gaugeBox3b);
  R(735, 556, 450, 64, '#163B6E', 32, qPill3b);
  TX_Compat(960, 597, 'Batas Waktu • Dalam 2 Kuartal', 22, 700, KK.GOLD_WARM, qPill3b, 'middle');
  const raka3b = mkLu3Actor(act3b, 235, 825, 0.78, 'raka', 1);

  // 3c: Solusi Terselubung (Alat ✗) vs Hasil yang Dibutuhkan ✓
  const act3c = G({}, env.hero);
  const wrongToolG = G({}, act3c);
  R(165, 225, 735, 510, '#221536', 26, wrongToolG, { filter: 'url(#propRimShadow)' });
  R(335, 258, 395, 50, KK.CORAL_CRISIS, 25, wrongToolG);
  TX_Compat(532, 291, 'SOLUSI TERSELUBUNG (ALAT) ✗', 19.5, 700, '#FFFFFF', wrongToolG, 'middle');
  R(245, 378, 575, 132, '#3D1933', 20, wrongToolG);
  TX_Compat(532, 456, '"Beli Aplikasi Baru"', 28, 700, '#FFD4DC', wrongToolG, 'middle');
  TX_Compat(532, 618, 'Mengunci Alat Sebelum Diuji ✗', 20, 600, KK.CORAL_CRISIS, wrongToolG, 'middle');

  const rightOutcomeG = G({}, act3c);
  R(1020, 225, 735, 510, '#0D2B42', 26, rightOutcomeG, { filter: 'url(#propRimShadow)' });
  R(1190, 258, 395, 50, KK.MINT_DEEP, 25, rightOutcomeG);
  TX_Compat(1387, 291, 'HASIL YANG DIBUTUHKAN ✓', 19.5, 700, '#FFFFFF', rightOutcomeG, 'middle');
  R(1100, 378, 575, 132, '#14524F', 20, rightOutcomeG);
  TX_Compat(1387, 456, '"Aktivasi <= 3 Hari Kerja"', 28, 700, '#FFFFFF', rightOutcomeG, 'middle');
  TX_Compat(1387, 618, 'Fokus pada Hasil Kinerja Nyata ✓', 20, 600, KK.GOLD_WARM, rightOutcomeG, 'middle');
  const raka3c = mkLu3Actor(act3c, 960, 825, 0.74, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak3b = lt >= 12.10 && lt <= 16.05;
    const speak3c = lt >= 16.95 && lt <= 20.80;
    const op3a = subSceneEnv(lt, 0.0, 11.72, 0.01, 0.25);
    const op3b = subSceneEnv(lt, 11.80, 16.59, 0.24, 0.24);
    const op3c = subSceneEnv(lt, 16.68, null, 0.24, 0.25);
    setActVis(act3a, op3a, 960, 540, 0.02);
    setActVis(act3b, op3b, 960, 515, 0.02);
    setActVis(act3c, op3c, 960, 515, 0.02);

    if (op3a > 0.01) {
      el5Cards.forEach((ec) => animPop(ec.el, ec.x, 584, lt, ec.t0, 0.34, 18));
    }
    if (op3b > 0.01) {
      animPop(tgt3bCard, 1247, 424, lt, 14.45, 0.36, 16);
      animPop(qPill3b, 960, 588, lt, 15.15, 0.34, 14);
      lockMouthIfSilent(raka3b, speak3b);
      setCharPosAndOpacity(raka3b, 235, 825, op3b, 0.78);
      animateSceneActor(raka3b, t, [{ t: B + 11.8, dur: 0, pose: 'presentRight' }], speak3b, B);
    }
    if (op3c > 0.01) {
      animPop(wrongToolG, 532, 480, lt, 17.00, 0.36, 18);
      animPop(rightOutcomeG, 1387, 480, lt, 18.50, 0.36, 18);
      lockMouthIfSilent(raka3c, speak3c);
      setCharPosAndOpacity(raka3c, 960, 825, op3c, 0.74);
      animateSceneActor(raka3c, t, [{ t: B + 16.8, dur: 0, pose: 'pointR' }], speak3c, B);
    }
  };
}

/* ============================================================================
   B04 (Slot 3, B = 135.0, dur = 14.333s) — Langkah 2: Tetapkan Target Bersama 4 Tahap & Catat Alasan
   - 4a (0.00..11.27s): 4-Station Collaborative Alignment Relay (Usulan -> Pelaksana -> Fungsi Lain -> Atasan)
   - 4b (11.27..14.33s): Target Rationale Plaque Locked ("Alasan di Balik Tiap Target Tercatat ✓")
============================================================================ */
{
  const B = 3 * SLOT_STRIDE;
  const s = createStage('b04_langkah2_target_bersama', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  const act4a = G({}, env.hero);
  drawSolidPill(act4a, 960, 165, 'Langkah 2 • Tetapkan Target Bersama (4 Tahap)', '#15254E', KK.CYAN_NEON, 22, B + 0.65, B + 11.15, 28);

  const st4Specs = [
    { x: 335, lbl: '1. Siapkan Usulan', sub: 'Garis Dasar & Tren', col: '#184A78', t0: 3.97 },
    { x: 750, lbl: '2. Bahas Pelaksana', sub: 'Realistis di Lapangan', col: '#1D6A8A', t0: 6.05 },
    { x: 1165, lbl: '3. Fungsi Lain', sub: 'Selaras Antarunit', col: '#1B7B74', t0: 7.53 },
    { x: 1580, lbl: '4. Tinjau Atasan', sub: 'Target Disepakati ✓', col: KK.MINT_DEEP, t0: 9.54 }
  ];
  const st4Cards = st4Specs.map((st, idx) => {
    if (idx > 0) {
      LN('M ' + (st4Specs[idx - 1].x + 165) + ' 395 L ' + (st.x - 165) + ' 395', KK.GOLD_WARM, 6, act4a, { opacity: '0.65' });
    }
    const cg = G({}, act4a);
    R(st.x - 175, 295, 350, 200, st.col, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(st.x, 378, st.lbl, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(st.x, 434, st.sub, 17.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...st };
  });

  const raka4a = mkLu3Actor(act4a, 335, 825, 0.72, 'raka', 1);
  const tek4a = mkLu3Actor(act4a, 750, 825, 0.72, 'teknisi', 1, { helmet: true });
  const nad4a = mkLu3Actor(act4a, 1165, 825, 0.72, 'nadia', -1);
  const atas4a = mkLu3Actor(act4a, 1580, 825, 0.72, 'atasan', -1);

  // 4b: Rationale Card Locked beneath Target
  const act4b = G({}, env.hero);
  const ratCard4b = G({}, act4b);
  R(440, 235, 1040, 435, '#0F254E', 28, ratCard4b, { filter: 'url(#propRimShadow)' });
  R(560, 292, 800, 118, KK.MINT_DEEP, 22, ratCard4b);
  TX_Compat(960, 364, 'Target Aktivasi: 6 Hari -> 3 Hari Kerja', 27, 700, '#FFFFFF', ratCard4b, 'middle');
  const reasonPlaque4b = G({}, ratCard4b);
  R(520, 455, 880, 152, '#173A6E', 22, reasonPlaque4b);
  TX_Compat(960, 516, 'ALASAN DI BALIK TARGET TERCATAT ✓', 21, 700, KK.GOLD_WARM, reasonPlaque4b, 'middle');
  TX_Compat(960, 568, 'Verifikasi digital memangkas 2 hari + pelatihan 1 hari', 19.5, 600, '#FFFFFF', reasonPlaque4b, 'middle');
  const raka4b = mkLu3Actor(act4b, 255, 825, 0.78, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak4a = lt >= 0.60 && lt <= 10.75;
    const speak4b = lt >= 11.50 && lt <= 13.45;
    const op4a = subSceneEnv(lt, 0.0, 11.21, 0.01, 0.24);
    const op4b = subSceneEnv(lt, 11.30, null, 0.24, 0.25);
    setActVis(act4a, op4a, 960, 520, 0.02);
    setActVis(act4b, op4b, 960, 515, 0.02);

    if (op4a > 0.01) {
      st4Cards.forEach((sc) => animPop(sc.el, sc.x, 395, lt, sc.t0, 0.34, 16));
      lockMouthIfSilent(raka4a, speak4a);
      setCharPosAndOpacity(raka4a, 335, 825, op4a, 0.72);
      setCharPosAndOpacity(tek4a, 750, 825, op4a, 0.72);
      setCharPosAndOpacity(nad4a, 1165, 825, op4a, 0.72);
      setCharPosAndOpacity(atas4a, 1580, 825, op4a, 0.72);
      animateSceneActor(raka4a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak4a, B);
      animateSceneActor(tek4a, t, [{ t: B, dur: 0, pose: 'presentRight' }], false, B);
      animateSceneActor(nad4a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
      animateSceneActor(atas4a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
    }
    if (op4b > 0.01) {
      animPop(reasonPlaque4b, 960, 531, lt, 11.65, 0.36, 16);
      lockMouthIfSilent(raka4b, speak4b);
      setCharPosAndOpacity(raka4b, 255, 825, op4b, 0.78);
      animateSceneActor(raka4b, t, [{ t: B + 11.3, dur: 0, pose: 'pointR' }], speak4b, B);
    }
  };
}

/* ============================================================================
   B05 (Slot 4, B = 180.0, dur = 25.600s) — Langkah 3: Timbang 5 Hal, Survei 39% AI, & Biaya Tersembunyi
   - 5a (0.00..14.09s): 5-Factor Balance Cards + "Angka Dapat Diuji • Jangan Melampaui Bukti ✓"
   - 5b (14.09..21.18s): Global Survey Reality Gauge — Hanya 39% Responden Melihat Dampak AI pada Laba
   - 5c (21.18..25.60s): Sub-Floor X-Ray Reveal — Biaya Tersembunyi: Waktu Pimpinan Petugas!
============================================================================ */
{
  const B = 4 * SLOT_STRIDE;
  const s = createStage('b05_langkah3_timbang_lima', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 5a: 5 Factors Weighed Honestly
  const act5a = G({}, env.hero);
  drawSolidPill(act5a, 960, 158, 'Langkah 3 • Timbang 5 Hal Secara Jujur', '#15254E', KK.GOLD_WARM, 22, B + 0.95, B + 13.95, 28);

  const w5Specs = [
    { x: 350, lbl: '1. Manfaat', sub: 'Angka Teruji', t0: 3.21 },
    { x: 655, lbl: '2. Biaya', sub: '& Sumber Daya', t0: 3.82 },
    { x: 960, lbl: '3. Risiko', sub: 'Mitigasi Awal', t0: 5.41 },
    { x: 1265, lbl: '4. Jangka Panjang', sub: '& Etika', t0: 6.48 },
    { x: 1570, lbl: '5. Wewenang', sub: 'Batas Keputusan', t0: 8.61 }
  ];
  const w5Cards = w5Specs.map((ws) => {
    const cg = G({}, act5a);
    R(ws.x - 138, 280, 276, 185, '#153966', 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ws.x, 358, ws.lbl, 21.5, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(ws.x, 412, ws.sub, 17.5, 600, KK.CYAN_NEON, cg, 'middle');
    return { el: cg, ...ws };
  });

  const proofBanner5a = G({}, act5a);
  R(480, 545, 960, 86, KK.MINT_DEEP, 24, proofBanner5a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 598, 'Tulis Manfaat dengan Angka Teruji • Jangan Melampaui Bukti ✓', 22.5, 700, '#FFFFFF', proofBanner5a, 'middle');

  // 5b: Global AI Survey Reality Check (39% Impact on Operating Profit)
  const act5b = G({}, env.hero);
  const aiCard5b = G({}, act5b);
  R(390, 195, 1140, 510, '#0E224A', 28, aiCard5b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 265, 'GAMBARAN SURVEI GLOBAL • DAMPAK AI PADA LABA OPERASIONAL', 20, 700, KK.CYAN_NEON, aiCard5b, 'middle');

  // Large proportional progress bar: 39% Gold/Mint vs 61% Dark Muted
  R(490, 355, 940, 110, '#1B2D52', 24, aiCard5b);
  const bar39Fill = R(490, 355, 366, 110, KK.GOLD_WARM, 24, aiCard5b);
  TX_Compat(673, 424, 'Hanya 39%', 38, 700, '#0E1C3D', aiCard5b, 'middle');
  TX_Compat(1145, 420, '61% Belum Terbukti di Laba', 22, 600, '#9BB4E2', aiCard5b, 'middle');

  R(580, 545, 760, 68, '#163B66', 34, aiCard5b);
  TX_Compat(960, 588, 'Klaim Manfaat Harus Realistis & Sesuai Bukti ✓', 21.5, 700, KK.MINT_VIVID, aiCard5b, 'middle');
  const raka5b = mkLu3Actor(act5b, 225, 825, 0.78, 'raka', 1);

  // 5c: Architectural Sub-Floor X-Ray — Biaya Tersembunyi (Waktu Pimpinan Petugas!)
  const act5c = G({}, env.hero);
  drawSubLampClean(act5c, 960, 'gold', 96);
  R(430, 235, 1060, 165, '#163863', 24, act5c, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 302, 'BIAYA TERLIHAT DI PERMUKAAN', 18, 700, KK.CYAN_SOFT, act5c, 'middle');
  TX_Compat(960, 358, 'Modul & Materi Pelatihan', 25, 700, '#FFFFFF', act5c, 'middle');

  LN('M 340 442 L 1580 442', KK.GOLD_WARM, 5, act5c, { 'stroke-dasharray': '14 10' });

  const hiddenCostBox = G({}, act5c);
  R(430, 482, 1060, 215, '#381E38', 26, hiddenCostBox, { filter: 'url(#propRimShadow)' });
  R(700, 508, 520, 46, KK.GOLD_WARM, 23, hiddenCostBox);
  TX_Compat(960, 539, 'BIAYA TERSEMBUNYI • WAJIB DICATAT !', 18.5, 700, '#0E1C3D', hiddenCostBox, 'middle');
  TX_Compat(960, 628, 'Waktu Pimpinan Petugas Mendampingi Tim', 26, 700, '#FFFFFF', hiddenCostBox, 'middle');

  const raka5c = mkLu3Actor(act5c, 235, 825, 0.78, 'raka', 1);
  const atas5c = mkLu3Actor(act5c, 1685, 825, 0.76, 'atasan', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak5b = lt >= 14.10 && lt <= 20.30;
    const speak5c = lt >= 21.40 && lt <= 24.40;
    const op5a = subSceneEnv(lt, 0.0, 14.02, 0.01, 0.25);
    const op5b = subSceneEnv(lt, 14.10, 21.12, 0.24, 0.24);
    const op5c = subSceneEnv(lt, 21.20, null, 0.24, 0.25);
    setActVis(act5a, op5a, 960, 515, 0.02);
    setActVis(act5b, op5b, 960, 515, 0.02);
    setActVis(act5c, op5c, 960, 515, 0.02);

    if (op5a > 0.01) {
      w5Cards.forEach((wc) => animPop(wc.el, wc.x, 372, lt, wc.t0, 0.34, 16));
      animPop(proofBanner5a, 960, 588, lt, 10.70, 0.38, 16);
    }
    if (op5b > 0.01) {
      const u39 = easeOutCubic(clamp01((lt - 15.45) / 0.85));
      bar39Fill.setAttribute('width', Math.max(24, Math.round(366 * u39)));
      lockMouthIfSilent(raka5b, speak5b);
      setCharPosAndOpacity(raka5b, 225, 825, op5b, 0.78);
      animateSceneActor(raka5b, t, [{ t: B + 14.1, dur: 0, pose: 'presentRight' }], speak5b, B);
    }
    if (op5c > 0.01) {
      animPop(hiddenCostBox, 960, 589, lt, 21.85, 0.38, 18);
      lockMouthIfSilent(raka5c, speak5c);
      setCharPosAndOpacity(raka5c, 235, 825, op5c, 0.78);
      setCharPosAndOpacity(atas5c, 1685, 825, op5c, 0.76);
      animateSceneActor(raka5c, t, [{ t: B + 21.3, dur: 0, pose: 'pointR' }], speak5c, B);
      animateSceneActor(atas5c, t, [{ t: B + 21.3, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}

/* ============================================================================
   B06 (Slot 5, B = 225.0, dur = 31.767s) — Langkah 4: Rencana Uji Coba & Peta Pemangku Kepentingan
   - 6a (0.00..20.30s): 4-Element Pilot Blueprint (2 Kota 6 Minggu, Pembanding, Ukuran, Syarat <= 4 Hari di Awal!)
   - 6b (20.30..31.77s): 4-Quadrant Influence × Interest Stakeholder Engagement Grid!
============================================================================ */
{
  const B = 5 * SLOT_STRIDE;
  const s = createStage('b06_langkah4_ujicoba_pihak', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 6a: NusaNet 2-City Pilot Blueprint
  const act6a = G({}, env.hero);
  drawSolidPill(act6a, 960, 154, 'Langkah 4 • Rencana Uji Coba Terukur (Kasus NusaNet)', '#15254E', KK.CYAN_NEON, 22, B + 0.95, B + 20.15, 28);

  const pilSpecs6a = [
    { x: 560, y: 235, title: '1. CAKUPAN UJI COBA', val: '2 Kota • Selama 6 Minggu', col: '#163E6C', t0: 7.55 },
    { x: 1360, y: 235, title: '2. PEMBANDING', val: '6 Minggu Sebelumnya', col: '#1A4E7A', t0: 9.05 },
    { x: 560, y: 445, title: '3. UKURAN KEBERHASILAN', val: 'Waktu Aktivasi & Kepuasan', col: '#1B6678', t0: 12.05 },
    { x: 1360, y: 445, title: '4. SYARAT LANJUT (DI AWAL !)', val: 'Aktivasi <= 4 Hari Kerja ✓', col: KK.MINT_DEEP, t0: 15.20 }
  ];
  const pilCards6a = pilSpecs6a.map((ps) => {
    const cg = G({}, act6a);
    R(ps.x - 355, ps.y, 710, 175, ps.col, 24, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ps.x, ps.y + 62, ps.title, 19, 700, KK.GOLD_WARM, cg, 'middle');
    TX_Compat(ps.x, ps.y + 124, ps.val, 26, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...ps };
  });

  const preLockPill6a = G({}, act6a);
  R(555, 668, 810, 66, '#152B56', 33, preLockPill6a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 710, 'Tulis Ambang Syarat Lanjut Sebelum Uji Coba Dimulai ✓', 21.5, 700, KK.GOLD_WARM, preLockPill6a, 'middle');

  // 6b: 4-Quadrant Influence × Interest Stakeholder Grid
  const act6b = G({}, env.hero);
  drawSolidPill(act6b, 960, 154, 'Libatkan Pihak Terkait Menurut Pengaruh & Minat', '#15254E', KK.GOLD_WARM, 22, B + 20.55, null, 28);

  const stkSpecs6b = [
    { x: 605, y: 245, role: 'ATASAN', act: 'Libatkan Sejak Awal ✓', col: KK.MINT_DEEP, t0: 23.15 },
    { x: 1315, y: 245, role: 'PENGADAAN & OPERASI', act: 'Koordinasi Secara Berkala', col: '#1B6185', t0: 24.02 },
    { x: 605, y: 465, role: 'PETUGAS LAPANGAN', act: 'Didengar Masukannya', col: '#1D4E78', t0: 26.59 },
    { x: 1315, y: 465, role: 'KEUANGAN', act: 'Cukup Diberi Ringkasan', col: '#283C6E', t0: 28.96 }
  ];
  const stkCards6b = stkSpecs6b.map((sk) => {
    const cg = G({}, act6b);
    R(sk.x - 315, sk.y, 630, 185, sk.col, 24, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(sk.x, sk.y + 68, sk.role, 21, 700, KK.GOLD_WARM, cg, 'middle');
    TX_Compat(sk.x, sk.y + 128, sk.act, 24, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sk };
  });
  const raka6b = mkLu3Actor(act6b, 155, 825, 0.74, 'raka', 1);
  const nad6b = mkLu3Actor(act6b, 1765, 825, 0.74, 'nadia', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak6b = lt >= 20.55 && lt <= 30.30;
    const op6a = subSceneEnv(lt, 0.0, 20.24, 0.01, 0.25);
    const op6b = subSceneEnv(lt, 20.32, null, 0.25, 0.25);
    setActVis(act6a, op6a, 960, 520, 0.02);
    setActVis(act6b, op6b, 960, 520, 0.02);

    if (op6a > 0.01) {
      pilCards6a.forEach((pc) => animPop(pc.el, pc.x, pc.y + 87, lt, pc.t0, 0.35, 16));
      animPop(preLockPill6a, 960, 701, lt, 17.85, 0.36, 16);
    }
    if (op6b > 0.01) {
      stkCards6b.forEach((sc) => animPop(sc.el, sc.x, sc.y + 92, lt, sc.t0, 0.35, 16));
      lockMouthIfSilent(raka6b, speak6b);
      setCharPosAndOpacity(raka6b, 155, 825, op6b, 0.74);
      setCharPosAndOpacity(nad6b, 1765, 825, op6b, 0.74);
      animateSceneActor(raka6b, t, [{ t: B + 20.4, dur: 0, pose: 'presentRight' }], speak6b, B);
      animateSceneActor(nad6b, t, [{ t: B + 20.4, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}


/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   PART 2: BLOCKS B07..B12 + PERSISTENT TOP-LEFT STEPPER HUD + CAMERA KEYS
============================================================================ */

/* ============================================================================
   B07 (Slot 6, B = 270.0, dur = 16.800s) — Langkah 5a: Denah Satu Halaman 8 Bagian
============================================================================ */
{
  const B = 6 * SLOT_STRIDE;
  const s = createStage('b07_langkah5_delapan_bagian', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  const act7a = G({}, env.hero);
  R(460, 142, 1000, 628, KK.CREAM_WARM, 26, act7a, { filter: 'url(#propRimShadow)' });
  R(460, 142, 1000, 72, '#15254E', 26, act7a);
  TX_Compat(960, 187, 'LANGKAH 5 • RINGKASAN SATU HALAMAN (8 BAGIAN)', 21.5, 700, KK.GOLD_WARM, act7a, 'middle');

  const sec8Specs = [
    { x: 720, y: 238, lbl: '1. Tren & Alasan', t0: 5.01, col: '#163560' },
    { x: 1200, y: 238, lbl: '2. Kesenjangan', t0: 5.91, col: '#163560' },
    { x: 720, y: 364, lbl: '3. Kebutuhan (Hasil)', t0: 6.91, col: '#184A73' },
    { x: 1200, y: 364, lbl: '4. Indikator & Target', t0: 7.76, col: '#184A73' },
    { x: 720, y: 490, lbl: '5. Rencana Uji Coba', t0: 9.43, col: '#1B617A' },
    { x: 1200, y: 490, lbl: '6. Risiko & Pihak', t0: 10.10, col: '#1B617A' },
    { x: 720, y: 616, lbl: '7. Keputusan Sendiri ✓', t0: 11.87, col: KK.MINT_DEEP },
    { x: 1200, y: 616, lbl: '8. Persetujuan Atasan', t0: 14.27, col: '#2D3A73' }
  ];
  const sec8Cells = sec8Specs.map((sc) => {
    const cg = G({}, act7a);
    R(sc.x - 215, sc.y, 430, 104, sc.col, 18, cg);
    TX_Compat(sc.x, sc.y + 61, sc.lbl, 20.5, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sc };
  });

  const raka7a = mkLu3Actor(act7a, 240, 825, 0.78, 'raka', 1);
  const nad7a = mkLu3Actor(act7a, 1680, 825, 0.76, 'nadia', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak7a = lt >= 0.70 && lt <= 15.40;
    sec8Cells.forEach((sc) => animPop(sc.el, sc.x, sc.y + 52, lt, sc.t0, 0.34, 15));
    lockMouthIfSilent(raka7a, speak7a);
    setCharPosAndOpacity(raka7a, 240, 825, 1.0, 0.78);
    setCharPosAndOpacity(nad7a, 1680, 825, 1.0, 0.76);
    animateSceneActor(raka7a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak7a, B);
    animateSceneActor(nad7a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
  };
}

/* ============================================================================
   B08 (Slot 7, B = 315.0, dur = 14.800s) — Langkah 5b: Wewenang NusaNet & Buka dengan Keputusan
   - 8a (0.00..10.28s): Split 2-Room Office (Keputusan Sendiri vs Perlu Persetujuan Atasan)
   - 8b (10.28..14.80s): Top Header Callout — Kalimat Lengkap & Buka dengan Keputusan yang Diminta!
============================================================================ */
{
  const B = 7 * SLOT_STRIDE;
  const s = createStage('b08_wewenang_dan_pembuka', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 8a: Split 2-Room Office
  const act8a = G({}, env.hero);
  R(105, 138, 845, 687, '#13274E', 18, act8a, { opacity: '0.88' });
  R(970, 138, 845, 687, '#1B2447', 18, act8a, { opacity: '0.88' });
  R(950, 120, 20, 705, '#09142B', 6, act8a);
  drawSubLampClean(act8a, 525, 'cyan', 146);
  drawSubLampClean(act8a, 1395, 'gold', 146);

  R(315, 162, 420, 44, '#0D1E40', 22, act8a);
  TX_Compat(525, 191, 'KEPUTUSAN SENDIRI ✓', 17, 700, KK.CYAN_NEON, act8a, 'middle');
  R(1185, 162, 420, 44, '#2A1D3D', 22, act8a);
  TX_Compat(1395, 191, 'PERLU PERSETUJUAN ATASAN', 17, 700, KK.GOLD_WARM, act8a, 'middle');

  R(390, 232, 495, 290, '#0D1D3D', 22, act8a, { filter: 'url(#propRimShadow)' });
  const own1G = G({}, act8a);
  R(418, 275, 438, 92, '#163D66', 16, own1G);
  TX_Compat(618, 330, 'Urutan Pelatihan', 21.5, 700, '#FFFFFF', own1G, 'middle');
  drawAnimCheck(own1G, 818, 321, 18, '#FFFFFF', B + 1.45);

  const own2G = G({}, act8a);
  R(418, 392, 438, 92, '#163D66', 16, own2G);
  TX_Compat(618, 447, 'Jadwal Uji Coba', 21.5, 700, '#FFFFFF', own2G, 'middle');
  drawAnimCheck(own2G, 818, 438, 18, '#FFFFFF', B + 2.75);

  R(1025, 232, 495, 290, '#141E3D', 22, act8a, { filter: 'url(#propRimShadow)' });
  const ask1G = G({}, act8a);
  R(1053, 275, 438, 92, '#2B3A6E', 16, ask1G);
  TX_Compat(1272, 330, 'Anggaran Asisten Virtual', 20.5, 700, '#FFFFFF', ask1G, 'middle');

  const ask2G = G({}, act8a);
  R(1053, 392, 438, 92, '#2B3A6E', 16, ask2G);
  TX_Compat(1272, 447, 'Tambahan Jam Pelatihan', 20.5, 700, '#FFFFFF', ask2G, 'middle');

  const raka8a = mkLu3Actor(act8a, 245, 825, 0.78, 'raka', 1);
  const atas8a = mkLu3Actor(act8a, 1665, 825, 0.76, 'atasan', -1);

  // 8b: One-Page Top Opening Rule ("Kalimat Lengkap & Buka dengan Keputusan yang Diminta!")
  const act8b = G({}, env.hero);
  const docCard8b = G({}, act8b);
  R(420, 195, 1080, 520, KK.CREAM_WARM, 28, docCard8b, { filter: 'url(#propRimShadow)' });
  R(420, 195, 1080, 74, '#15254E', 28, docCard8b);
  TX_Compat(960, 242, 'STRUKTUR PEMBUKA DOKUMEN SATU HALAMAN', 21, 700, KK.CYAN_NEON, docCard8b, 'middle');

  const topDecisionG = G({}, docCard8b);
  R(480, 308, 960, 148, KK.MINT_DEEP, 22, topDecisionG);
  TX_Compat(960, 366, 'PARAGRAF PERTAMA: KEPUTUSAN YANG DIMINTA ✓', 21, 700, KK.GOLD_WARM, topDecisionG, 'middle');
  TX_Compat(960, 418, '"Mohon persetujuan anggaran asisten virtual & 7 jam pelatihan."', 20.5, 600, '#FFFFFF', topDecisionG, 'middle');

  const fullSentG = G({}, docCard8b);
  R(540, 505, 840, 132, '#163560', 22, fullSentG);
  TX_Compat(960, 560, 'Tulis dalam Kalimat Lengkap & Jelas', 23, 700, '#FFFFFF', fullSentG, 'middle');
  TX_Compat(960, 606, 'Mudah Dipahami Lintas Fungsi Tanpa Penjelasan Lisan', 18, 600, KK.GOLD_WARM, fullSentG, 'middle');

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak8a = lt >= 1.05 && lt <= 9.40;
    const op8a = subSceneEnv(lt, 0.0, 10.22, 0.01, 0.24);
    const op8b = subSceneEnv(lt, 10.30, null, 0.24, 0.25);
    setActVis(act8a, op8a, 960, 520, 0.02);
    setActVis(act8b, op8b, 960, 515, 0.02);

    if (op8a > 0.01) {
      animPop(own1G, 637, 321, lt, 1.28, 0.34, 15);
      animPop(own2G, 637, 438, lt, 2.58, 0.34, 15);
      animPop(ask1G, 1272, 321, lt, 5.57, 0.34, 15);
      animPop(ask2G, 1272, 438, lt, 7.30, 0.34, 15);
      lockMouthIfSilent(raka8a, speak8a);
      setCharPosAndOpacity(raka8a, 245, 825, op8a, 0.78);
      setCharPosAndOpacity(atas8a, 1665, 825, op8a, 0.76);
      animateSceneActor(raka8a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak8a, B);
      animateSceneActor(atas8a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
    }
    if (op8b > 0.01) {
      animPop(fullSentG, 960, 571, lt, 10.50, 0.34, 16);
      animPop(topDecisionG, 960, 382, lt, 11.88, 0.36, 16);
    }
  };
}

/* ============================================================================
   B09 (Slot 8, B = 360.0, dur = 22.033s) — Langkah 6: Tinjau Berkala & Pemicu 3 Periode
   - 9a (0.00..15.79s): 3 Review Cadences (Mingguan/2-Mingguan, Kuartalan, Tahunan)
   - 9b (15.79..22.03s): Off-Schedule Trigger — Indikator Menurun 3 Periode Berturut-turut!
============================================================================ */
{
  const B = 8 * SLOT_STRIDE;
  const s = createStage('b09_langkah6_tinjau_berkala', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 9a: 3 Review Cadences
  const act9a = G({}, env.hero);
  drawSolidPill(act9a, 960, 160, 'Langkah 6 • Irama Tinjauan Berkala', '#15254E', KK.CYAN_NEON, 22, B + 0.55, B + 15.65, 28);

  const cadSpecs9a = [
    { x: 430, title: 'MINGGUAN / 2-MINGGUAN', desc: 'Baca Arah Indikator', sub: 'Pantau Tren Berjalan', col: '#174A75', t0: 3.21 },
    { x: 960, title: 'KUARTALAN', desc: 'Perbarui Tren & Target', sub: 'Sesuaikan Garis Dasar', col: '#1B667D', t0: 6.53 },
    { x: 1490, title: 'TAHUNAN', desc: 'Tinjau Seluruh Rancangan', sub: 'Lanjutkan • Ubah • Hentikan', col: KK.MINT_DEEP, t0: 10.71 }
  ];
  const cadCards9a = cadSpecs9a.map((cd) => {
    const cg = G({}, act9a);
    R(cd.x - 235, 248, 470, 355, '#0E244D', 26, cg, { filter: 'url(#propRimShadow)' });
    R(cd.x - 205, 282, 410, 62, cd.col, 18, cg);
    TX_Compat(cd.x, 322, cd.title, 19.5, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(cd.x, 438, cd.desc, 24, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(cd.x, 518, cd.sub, 18.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...cd };
  });

  // 9b: Off-Schedule Trigger (3 Consecutive Declining Periods!)
  const act9b = G({}, env.hero);
  const trigCard9b = G({}, act9b);
  R(410, 198, 1100, 515, '#191B3D', 28, trigCard9b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 264, 'PEMICU PERUBAHAN DI LUAR JADWAL RUTIN', 21, 700, KK.GOLD_WARM, trigCard9b, 'middle');

  // 3 consecutive declining bars (Periode 1 -> Periode 2 -> Periode 3)
  const bars9b = [
    { x: 660, h: 210, lbl: 'Periode 1 ↓', col: '#D98A3C', t0: 18.25 },
    { x: 960, h: 148, lbl: 'Periode 2 ↓', col: '#E65C4F', t0: 18.85 },
    { x: 1260, h: 92, lbl: 'Periode 3 ↓', col: KK.CORAL_CRISIS, t0: 19.35 }
  ].map((b) => {
    const bg = G({}, trigCard9b);
    R(b.x - 85, 545 - b.h, 170, b.h, b.col, 16, bg);
    TX_Compat(b.x, 584, b.lbl, 18.5, 700, '#FFFFFF', bg, 'middle');
    return { el: bg, ...b };
  });

  const alertPill9b = G({}, trigCard9b);
  R(585, 618, 750, 62, KK.CORAL_CRISIS, 31, alertPill9b);
  TX_Compat(960, 658, 'Menurun 3 Periode Beruntun -> Segera Tinjau Ulang !', 20.5, 700, '#FFFFFF', alertPill9b, 'middle');
  const raka9b = mkLu3Actor(act9b, 235, 825, 0.78, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak9b = lt >= 16.10 && lt <= 20.45;
    const op9a = subSceneEnv(lt, 0.0, 15.72, 0.01, 0.25);
    const op9b = subSceneEnv(lt, 15.80, null, 0.25, 0.25);
    setActVis(act9a, op9a, 960, 515, 0.02);
    setActVis(act9b, op9b, 960, 515, 0.02);

    if (op9a > 0.01) {
      cadCards9a.forEach((cc) => animPop(cc.el, cc.x, 425, lt, cc.t0, 0.35, 16));
    }
    if (op9b > 0.01) {
      bars9b.forEach((b) => animPop(b.el, b.x, 500, lt, b.t0, 0.32, 14));
      animPop(alertPill9b, 960, 649, lt, 19.60, 0.36, 14);
      lockMouthIfSilent(raka9b, speak9b);
      setCharPosAndOpacity(raka9b, 235, 825, op9b, 0.78);
      animateSceneActor(raka9b, t, [{ t: B + 15.8, dur: 0, pose: 'pointR' }], speak9b, B);
    }
  };
}

/* ============================================================================
   B10 (Slot 9, B = 405.0, dur = 23.967s) — Kebiasaan Kunci, 3 Lakukan, & 3 Hindari
   - 10a (0.00..6.29s): Brass Padlock Locking "Syarat Lanjut <= 4 Hari" BEFORE Uji Coba Starts!
   - 10b (6.29..15.57s): 3 Emerald LAKUKAN ✓ Pillars
   - 10c (15.57..23.97s): 3 Coral HINDARI ✗ Pitfall Cards
============================================================================ */
{
  const B = 9 * SLOT_STRIDE;
  const s = createStage('b10_kebiasaan_lakukan_hindari', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 10a: Pre-Pilot Threshold Padlock ("Syarat Lanjut Sebelum Uji Coba Dimulai!")
  const act10a = G({}, env.hero);
  R(450, 215, 1020, 485, '#0F254E', 28, act10a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 280, 'KEBIASAAN PALING SERING TERLEWAT', 20, 700, KK.GOLD_WARM, act10a, 'middle');

  const lockWrap10a = G({}, act10a);
  const lockIcon10a = G({ transform: 'translate(960, 425)' }, lockWrap10a);
  PA('M -42 -20 L -42 -62 C -42 -98 42 -98 42 -62 L 42 -20', 'none', lockIcon10a, { stroke: KK.GOLD_WARM, 'stroke-width': '16', 'stroke-linecap': 'round' });
  R(-68, -24, 136, 104, KK.GOLD_WARM, 20, lockIcon10a);
  CI(0, 24, 14, '#15254E', lockIcon10a);

  R(550, 558, 820, 82, KK.MINT_DEEP, 24, act10a);
  TX_Compat(960, 609, 'Tetapkan Syarat Lanjut Sebelum Uji Coba Dimulai ✓', 23, 700, '#FFFFFF', act10a, 'middle');
  const raka10a = mkLu3Actor(act10a, 240, 825, 0.78, 'raka', 1);

  // 10b: 3 Emerald LAKUKAN ✓
  const act10b = G({}, env.hero);
  drawSolidPill(act10b, 960, 165, 'Tiga Kebiasaan yang Wajib Dilakukan ✓', KK.MINT_DEEP, '#FFFFFF', 22, B + 6.50, B + 15.45, 28);
  const doSpecs10b = [
    { x: 430, title: '1. Tulis Sebagai Hasil', sub: 'Bukan Pembelian Alat ✓', t0: 7.68 },
    { x: 960, title: '2. Bersama Pelaksana', sub: 'Target Disepakati Tim ✓', t0: 10.06 },
    { x: 1490, title: '3. Pisahkan Wewenang', sub: 'Sendiri vs Konsultasi ✓', t0: 11.90 }
  ];
  const doCards10b = doSpecs10b.map((ds) => {
    const cg = G({}, act10b);
    R(ds.x - 235, 285, 470, 285, '#0F3847', 26, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ds.x, 405, ds.title, 25, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(ds.x, 478, ds.sub, 19.5, 600, KK.MINT_VIVID, cg, 'middle');
    return { el: cg, ...ds };
  });

  // 10c: 3 Coral HINDARI ✗
  const act10c = G({}, env.hero);
  drawSolidPill(act10c, 960, 165, 'Tiga Jebakan yang Harus Dihindari ✗', KK.CORAL_CRISIS, '#FFFFFF', 22, B + 15.70, null, 28);
  const dontSpecs10c = [
    { x: 430, title: 'Target Sepihak', sub: 'Tanpa Melibatkan Pelaksana ✗', t0: 15.94 },
    { x: 960, title: 'Melampaui Bukti', sub: 'Klaim Manfaat Berlebihan ✗', t0: 17.49 },
    { x: 1490, title: 'Geser Standar', sub: 'Diubah Setelah Lihat Hasil ✗', t0: 19.84 }
  ];
  const dontCards10c = dontSpecs10c.map((dn) => {
    const cg = G({}, act10c);
    R(dn.x - 235, 285, 470, 285, '#2E1633', 26, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(dn.x, 405, dn.title, 25, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(dn.x, 478, dn.sub, 19.5, 600, KK.CORAL_CRISIS, cg, 'middle');
    return { el: cg, ...dn };
  });

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak10a = lt >= 1.00 && lt <= 5.45;
    const op10a = subSceneEnv(lt, 0.0, 6.23, 0.01, 0.24);
    const op10b = subSceneEnv(lt, 6.31, 15.51, 0.24, 0.24);
    const op10c = subSceneEnv(lt, 15.59, null, 0.24, 0.25);
    setActVis(act10a, op10a, 960, 515, 0.02);
    setActVis(act10b, op10b, 960, 515, 0.02);
    setActVis(act10c, op10c, 960, 515, 0.02);

    if (op10a > 0.01) {
      animPop(lockWrap10a, 960, 425, lt, 2.85, 0.36, 16);
      lockMouthIfSilent(raka10a, speak10a);
      setCharPosAndOpacity(raka10a, 240, 825, op10a, 0.78);
      animateSceneActor(raka10a, t, [{ t: B, dur: 0, pose: 'pointR' }], speak10a, B);
    }
    if (op10b > 0.01) {
      doCards10b.forEach((dc) => animPop(dc.el, dc.x, 427, lt, dc.t0, 0.35, 16));
    }
    if (op10c > 0.01) {
      dontCards10c.forEach((dn) => animPop(dn.el, dn.x, 427, lt, dn.t0, 0.35, 16));
    }
  };
}

/* ============================================================================
   B11 (Slot 10, B = 450.0, dur = 25.467s) — Enam Kendala Umum & Pindahkan Rincian ke Lampiran
============================================================================ */
{
  const B = 10 * SLOT_STRIDE;
  const s = createStage('b11_enam_kendala_lampiran', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 825 });

  const act11 = G({}, env.hero);
  R(-420, 765, 2760, 360, '#122E4D', 0, act11);
  drawModernHouseModel(act11, 1615, 768, 0.68);

  const card11G = G({}, act11);
  R(390, 215, 960, 415, '#0F2248', 28, card11G, { filter: 'url(#propRimShadow)' });
  const badge11Bg = R(440, 250, 128, 46, KK.GOLD_WARM, 23, card11G);
  const badge11Tx = TX_Compat(504, 281, '1/6', 21, 700, '#0E1C3D', card11G, 'middle');
  TX_Compat(600, 281, 'KENDALA UMUM & SOLUSI RANCANGAN', 19, 700, KK.CYAN_NEON, card11G, 'start');

  R(440, 326, 860, 112, '#3D1B35', 20, card11G);
  const prob11Tx = TX_Compat(870, 392, '', 24, 700, '#FFFFFF', card11G, 'middle');

  const sol11Wrap = G({}, card11G);
  R(440, 468, 860, 118, KK.MINT_DEEP, 20, sol11Wrap);
  const sol11Tx = TX_Compat(870, 537, '', 24.5, 700, KK.GOLD_WARM, sol11Wrap, 'middle');

  const raka11 = mkLu3Actor(act11, 210, 825, 0.78, 'raka', 1);

  const obs6List = [
    { t0: 1.10, tSol: 5.20, idx: '1/6', prob: 'Kebutuhan Terdengar Seperti Pembelian Alat', sol: 'Tulis Sebagai Hasil Kinerja ✓' },
    { t0: 6.95, tSol: 8.20, idx: '2/6', prob: 'Target Ditolak oleh Tim', sol: 'Libatkan Pelaksana Sejak Awal ✓' },
    { t0: 9.75, tSol: 11.75, idx: '3/6', prob: 'Target Bertentangan Antarfungsi', sol: 'Adakan Penyelarasan Lintas Fungsi ✓' },
    { t0: 13.35, tSol: 15.05, idx: '4/6', prob: 'Manfaat Dianggap Berlebihan', sol: 'Pakai Angka yang Dapat Diuji ✓' },
    { t0: 16.75, tSol: 19.05, idx: '5/6', prob: 'Uji Coba Gagal Saat Diperluas', sol: 'Pilih Area Uji Coba yang Beragam ✓' },
    { t0: 20.70, tSol: 23.10, idx: '6/6', prob: 'Rancangan Melebihi Satu Halaman', sol: 'Pindahkan Rincian ke Lampiran ✓' }
  ];

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak11 = lt >= 1.10 && lt <= 24.45;
    let cur = obs6List[0];
    for (const ob of obs6List) {
      if (lt >= ob.t0) cur = ob;
    }
    badge11Tx.textContent = cur.idx;
    prob11Tx.textContent = cur.prob;
    sol11Tx.textContent = cur.sol;
    const uSol = backOutC(clamp01((lt - cur.tSol) / 0.32), 1.25);
    sol11Wrap.setAttribute('opacity', clamp01((lt - cur.tSol) / 0.20).toFixed(2));
    sol11Wrap.setAttribute('transform', 'translate(870,527) scale(' + Math.max(0.01, lerp(0.88, 1.0, uSol)).toFixed(3) + ') translate(-870,-527)');

    lockMouthIfSilent(raka11, speak11);
    setCharPosAndOpacity(raka11, 210, 825, 1.0, 0.78);
    animateSceneActor(raka11, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak11, B);
  };
}

/* ============================================================================
   B12 (Slot 11, B = 495.0, dur = 14.100s) — Sintesis 6 Langkah -> Gedung Kokoh & Senja Penutup
   - 12a (0.00..9.07s): 6 Synthesis Badges + Completed NusaNet Service House/Building!
   - 12b (9.07..14.10s): Golden-Hour Courtyard Sunset + 4 Characters Waving (3.50s Serene Outro!)
============================================================================ */
{
  const B = 11 * SLOT_STRIDE;
  const s = createStage('b12_sintesis_gedung_closing', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'warm_sunset', { horizonY: 825 });

  // 12a: 6 Synthesis Stones Flanking Completed Modern House/Hub (Callback to B01 Painting -> Real Building!)
  const act12a = G({}, env.hero);
  const completedHouseWrap12a = G({}, act12a);
  drawModernHouseModel(completedHouseWrap12a, 960, 775, 0.96);
  drawSolidPill(act12a, 960, 168, 'Dari Denah & Ukuran Menjadi Kebutuhan yang Siap Dibangun ✓', '#15254E', KK.GOLD_WARM, 22, B + 0.75, B + 8.95, 28);

  const syn6Specs = [
    { x: 355, y: 305, lbl: '1. Tulis Hasil ✓', t0: 0.95 },
    { x: 355, y: 445, lbl: '2. Sepakati Target ✓', t0: 2.81 },
    { x: 355, y: 585, lbl: '3. Timbang Jujur ✓', t0: 3.95 },
    { x: 1565, y: 305, lbl: '4. Uji Coba ✓', t0: 5.33 },
    { x: 1565, y: 445, lbl: '5. Satu Halaman ✓', t0: 6.05 },
    { x: 1565, y: 585, lbl: '6. Tinjau Berkala ✓', t0: 7.87 }
  ];
  const syn6Pills = syn6Specs.map((sy) => {
    const cg = G({}, act12a);
    R(sy.x - 195, sy.y - 46, 390, 92, KK.MINT_DEEP, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(sy.x, sy.y + 8, sy.lbl, 21.5, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sy };
  });

  // 12b: Golden-Hour Courtyard Sunset + Completed Building + 4 Characters Waving (Pure Warm Focus — Zero Floating Text!)
  const act12b = G({}, env.hero);
  R(-420, 790, 2760, 330, '#163457', 0, act12b);
  R(95, 796, 1210, 28, KK.WOOD_WARM, 10, act12b);
  drawModernHouseModel(act12b, 1560, 795, 0.84);

  const atas12b = mkLu3Actor(act12b, 315, 825, 0.76, 'atasan', 1);
  const raka12b = mkLu3Actor(act12b, 585, 825, 0.80, 'raka', 1);
  const nad12b = mkLu3Actor(act12b, 855, 825, 0.77, 'nadia', -1);
  const tek12b = mkLu3Actor(act12b, 1115, 825, 0.77, 'teknisi', -1, { helmet: true });

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak12b = lt >= 9.20 && lt <= 10.15; // Strict mouth lock during 3.50s silent sunset outro!
    const op12a = subSceneEnv(lt, 0.0, 9.02, 0.01, 0.25);
    const op12b = subSceneEnv(lt, 9.10, null, 0.25, 0.25);
    setActVis(act12a, op12a, 960, 520, 0.02);
    setActVis(act12b, op12b, 960, 520, 0.02);

    if (op12a > 0.01) {
      syn6Pills.forEach((sp) => animPop(sp.el, sp.x, sp.y, lt, sp.t0, 0.32, 14));
      animPop(completedHouseWrap12a, 960, 620, lt, 0.45, 0.45, 18);
    }
    if (op12b > 0.01) {
      lockMouthIfSilent(raka12b, speak12b);
      setCharPosAndOpacity(atas12b, 315, 825, op12b, 0.76);
      setCharPosAndOpacity(raka12b, 585, 825, op12b, 0.80);
      setCharPosAndOpacity(nad12b, 855, 825, op12b, 0.77);
      setCharPosAndOpacity(tek12b, 1115, 825, op12b, 0.77);
      animateSceneActor(atas12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      animateSceneActor(raka12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], speak12b, B);
      animateSceneActor(nad12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      animateSceneActor(tek12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      applyActorMood(atas12b, t, 'happy');
      applyActorMood(raka12b, t, 'happy', { isSpeaking: speak12b });
      applyActorMood(nad12b, t, 'happy');
      applyActorMood(tek12b, t, 'happy');
    }
  };
}

/* ============================================================================
   PERSISTENT TOP-LEFT STUDIO STEPPER HUD (1..6 Foundation Pillars Morphing from B01 1c!)
============================================================================ */
(function initKb3Lu3StepperHud() {
  const hudG = G({ id: 'kkPersistentStepperHud', 'pointer-events': 'none' }, rootSvg);
  const pillBg = R(24, 18, 430, 62, '#102048', 31, hudG, { opacity: '0' });
  const stepLbl = TX_Compat(239, 102, '', 14.5, 600, KK.GOLD_WARM, hudG, 'middle', { opacity: '0' });

  const morphSheetG = G({ transform: 'translate(399, 49)' }, hudG);
  R(-37, -22, 74, 44, '#0B1736', 6, morphSheetG, { stroke: '#7CC6CE', 'stroke-width': '1.5' });
  const thumbCells = [0, 1, 2, 3, 4, 5].map((idx) => {
    const cx = -32 + (idx % 2) * 34;
    const cy = -18 + Math.floor(idx / 2) * 13;
    return R(cx, cy, 30, 10, '#243B6B', 2, morphSheetG);
  });

  const stones = Array.from({ length: 6 }, (_, i) => {
    const sx = 58 + i * 50;
    const g = G({ transform: 'translate(' + sx + ', 49)' }, hudG);
    const halo = CI(0, 0, 22, KK.GOLD_WARM, g, { opacity: '0' });
    const stone = CI(0, 0, 17, '#243B6B', g);
    const num = TX_Compat(0, 6, String(i + 1), 15, 600, '#8FA8D6', g, 'middle');
    return { g, sx, halo, stone, num };
  });

  const slotStepMap = {
    1: { active: 0, done: 0, filled: 0, txt: 'Kasus NusaNet • Penyelarasan Lintas Fungsi' },
    2: { active: 1, done: 0, filled: 1, txt: 'Langkah 1 • Pernyataan Kebutuhan 5 Unsur' },
    3: { active: 2, done: 1, filled: 2, txt: 'Langkah 2 • Tetapkan Target Bersama' },
    4: { active: 3, done: 2, filled: 3, txt: 'Langkah 3 • Timbang 5 Hal & Biaya Tersembunyi' },
    5: { active: 4, done: 3, filled: 4, txt: 'Langkah 4 • Uji Coba & Pihak Terkait' },
    6: { active: 5, done: 4, filled: 5, txt: 'Langkah 5 • Satu Halaman 8 Bagian' },
    7: { active: 5, done: 4, filled: 5, txt: 'Langkah 5 • Wewenang & Keputusan Diminta' },
    8: { active: 6, done: 5, filled: 6, txt: 'Langkah 6 • Tinjau Berkala & Pemicu' }
  };

  function setDocked(info, alpha = 1.0) {
    hudG.setAttribute('opacity', alpha.toFixed(3));
    pillBg.setAttribute('opacity', (0.92 * alpha).toFixed(3));
    stepLbl.textContent = info.txt;
    stepLbl.setAttribute('opacity', (0.95 * alpha).toFixed(3));
    morphSheetG.setAttribute('opacity', alpha.toFixed(3));
    thumbCells.forEach((el, ci) => el.setAttribute('fill', ci < info.filled ? '#7CC6CE' : '#243B6B'));
    for (let i = 0; i < 6; i++) {
      const idx1 = i + 1;
      const se = stones[i];
      let sCol = '#243B6B', tCol = '#9BB4E2', haloOp = 0, sc = 1.0;
      if (idx1 <= info.done) { sCol = '#2796A3'; tCol = '#FFFFFF'; }
      else if (idx1 === info.active) { sCol = KK.GOLD_WARM; tCol = '#0E1C3D'; haloOp = 0.42; sc = 1.12; }
      se.stone.setAttribute('fill', sCol);
      se.num.setAttribute('fill', tCol);
      se.halo.setAttribute('opacity', haloOp.toFixed(2));
      se.g.setAttribute('opacity', '1');
      se.g.setAttribute('transform', 'translate(' + se.sx.toFixed(1) + ', 49) scale(' + sc.toFixed(3) + ')');
    }
  }

  const hudFn = (t) => {
    const activeSlot = window.__ACTIVE_SLOT !== undefined ? window.__ACTIVE_SLOT : Math.floor((t + 0.0005) / SLOT_STRIDE);
    const curLt = window.__CUR_LT !== undefined ? window.__CUR_LT : Math.max(0, t - activeSlot * SLOT_STRIDE);

    if (activeSlot === 0) {
      if (curLt < 10.10) { hudG.setAttribute('opacity', '0'); return; }
      hudG.setAttribute('opacity', '1');
      const MORPH_T0 = 13.45;
      const uCap = easeInOutCubic(clamp01((curLt - (MORPH_T0 + 0.40)) / 0.55));
      pillBg.setAttribute('opacity', (0.92 * uCap).toFixed(3));
      stepLbl.textContent = '6 Langkah • Kebutuhan Terukur 1 Halaman';
      stepLbl.setAttribute('opacity', (0.95 * uCap).toFixed(3));
      morphSheetG.setAttribute('opacity', uCap.toFixed(3));

      for (let i = 0; i < 6; i++) {
        const se = stones[i];
        const tDrop = 10.15 + i * 0.15;
        const dropU = clamp01((curLt - tDrop) / 0.30);
        if (dropU <= 0.001) { se.g.setAttribute('opacity', '0'); continue; }
        const sx0 = 345 + i * 165;
        const sy0 = 602 - (1 - backOutC(dropU, 1.30)) * 30;
        const uM = easeInOutCubic(clamp01((curLt - (MORPH_T0 + i * 0.03)) / 0.80));
        const curX = lerp(sx0, se.sx, uM);
        const curY = lerp(sy0, 49, uM) - Math.sin(uM * Math.PI) * 52;
        const curSc = lerp(1.28, i === 0 ? 1.12 : 1.0, uM);
        se.g.setAttribute('opacity', clamp01(dropU * 2.2).toFixed(3));
        se.g.setAttribute('transform', 'translate(' + curX.toFixed(1) + ',' + curY.toFixed(1) + ') scale(' + curSc.toFixed(3) + ')');
        se.stone.setAttribute('fill', i === 0 ? KK.GOLD_WARM : (uM > 0.65 ? '#243B6B' : '#2796A3'));
        se.num.setAttribute('fill', i === 0 ? '#0E1C3D' : (uM > 0.65 ? '#9BB4E2' : '#FFFFFF'));
      }
      return;
    }

    const info = slotStepMap[activeSlot];
    if (!info) { hudG.setAttribute('opacity', '0'); return; }
    setDocked(info, 1.0);
  };
  hudFn._stageIdx = -1;
  ANIMS.push(hudFn);
})();

/* ============================================================================
   MULTI-ANGLE LINEAR SPATIAL + EASY-EASE TEMPORAL CAMERA KEYS (Zero Wobble!)
============================================================================ */
KEYS = {
  b01_arsitek_denah_rumah: [
    [0.0,   960, 535, 1.00],
    [4.20,  980, 540, 1.03],
    [8.60,  960, 535, 1.00],
    [8.90,  960, 520, 0.98],
    [16.70, 980, 520, 1.01]
  ],
  b02_nusanet_lintas_fungsi: [
    [0.0,   945, 520, 1.00],
    [9.60,  985, 515, 1.03],
    [9.85,  960, 520, 0.99],
    [16.43, 960, 510, 1.03]
  ],
  b03_langkah1_lima_unsur: [
    [0.0,   960, 520, 0.98],
    [4.60,  960, 520, 0.98],
    [10.90, 960, 580, 1.24],
    [11.65, 960, 580, 1.24],
    [11.95, 960, 515, 0.99],
    [16.50, 980, 505, 1.05],
    [16.80, 960, 515, 0.99],
    [21.67, 985, 510, 1.03]
  ],
  b04_langkah2_target_bersama: [
    [0.0,   940, 520, 0.99],
    [11.15, 990, 520, 1.02],
    [11.40, 960, 515, 1.00],
    [14.33, 960, 505, 1.06]
  ],
  b05_langkah3_timbang_lima: [
    [0.0,   960, 515, 0.99],
    [13.95, 960, 515, 1.03],
    [14.20, 960, 515, 0.99],
    [21.05, 960, 505, 1.05],
    [21.30, 960, 520, 1.00],
    [25.60, 960, 530, 1.06]
  ],
  b06_langkah4_ujicoba_pihak: [
    [0.0,   960, 515, 0.99],
    [20.15, 980, 515, 1.03],
    [20.45, 960, 515, 0.99],
    [31.77, 960, 510, 1.03]
  ],
  b07_langkah5_delapan_bagian: [
    [0.0,   960, 515, 0.98],
    [4.80,  960, 515, 0.99],
    [15.60, 960, 485, 1.15],
    [16.80, 960, 485, 1.15]
  ],
  b08_wewenang_dan_pembuka: [
    [0.0,   940, 520, 0.99],
    [10.15, 990, 520, 1.02],
    [10.40, 960, 515, 0.99],
    [14.80, 960, 495, 1.08]
  ],
  b09_langkah6_tinjau_berkala: [
    [0.0,   940, 515, 0.99],
    [15.65, 990, 515, 1.02],
    [15.90, 960, 515, 0.99],
    [22.03, 960, 510, 1.05]
  ],
  b10_kebiasaan_lakukan_hindari: [
    [0.0,   960, 515, 1.00],
    [6.15,  960, 505, 1.06],
    [6.40,  960, 515, 0.99],
    [15.45, 960, 515, 1.02],
    [15.70, 960, 515, 0.99],
    [23.97, 960, 515, 1.02]
  ],
  b11_enam_kendala_lampiran: [
    [0.0,   945, 515, 0.99],
    [12.80, 970, 510, 1.02],
    [25.47, 990, 510, 1.04]
  ],
  b12_sintesis_gedung_closing: [
    [0.0,   960, 520, 0.99],
    [8.95,  960, 510, 1.04],
    [9.20,  960, 525, 0.99],
    [14.10, 950, 520, 0.97]
  ]
};

