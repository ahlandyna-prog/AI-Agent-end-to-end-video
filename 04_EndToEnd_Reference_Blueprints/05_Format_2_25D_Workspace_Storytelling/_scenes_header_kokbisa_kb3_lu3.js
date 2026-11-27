/* ============================================================================
   TC-271 LEVEL 3 · KB 3 · LU 3 — MERUMUSKAN REKOMENDASI PENUTUPAN KESENJANGAN CRM
   DUNGEON ADVENTURE WORLD ("KOK BISA?" VISUAL METAPHOR ENGINE)
   - 18 Blok Utuh (1:1 Real-Time VO Sync, Natural Studio Breathing Pauses)
   - Dungeon Adventurer Wardrobe (Cloaks, Leather Baldrics, Pauldrons, Bracers, Boots, Goggles)
   - Realistic Head-Attached Sweat & Exertion FX (Bead Swell -> Cheek Slide -> Collar Splash)
   - Full-Body Multi-Joint Biomechanical Acting (Legs, Hips, Torso, Arms, Head, Cloak)
   - Smooth 3-Plane Optical Depth of Field & Flicker-Free Atmospheric Lighting
============================================================================ */

const TEAL_LIGHT  = '#5CE1E6';
const TEAL_PALE   = '#E6F6F9';
const NAVY_DEEP   = '#0F1836';
const NAVY_SOFT   = '#23346B';
const SLATE_LIGHT = '#D9E3EC';
const SLATE_BG    = '#EFF5F9';
const GOLD_ACCENT = '#FFD56B';
const CORAL_ALERT = '#FF6473';
const MINT_OK     = '#2ED598';
const CARD_WHITE  = '#F8FCFF';
const OAK_WARM    = '#DFAF7B';

function easeOutCubic(x) {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(x) {
  const c = clamp01(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutBack(x) {
  const c = clamp01(x);
  const c1 = 1.52;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function gearShape(parent, cx, cy, rOuter = 40, rInner = 23, teeth = 8, fillCol = NAVY, centerCol = TEAL_LIGHT) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')' }, parent);
  for (let i = 0; i < teeth; i++) {
    const a = (i * 360) / teeth;
    R(-6.5, -rOuter - 5.5, 13, 14, fillCol, 3, g, { transform: 'rotate(' + a.toFixed(1) + ')' });
  }
  CI(0, 0, rOuter - 2, fillCol, g, { stroke: centerCol, 'stroke-width': 2.8 });
  CI(0, 0, rInner, centerCol, g);
  CI(0, 0, rInner * 0.42, NAVY_DEEP, g);
  return g;
}

/* ============================================================================
   ONE-BY-ONE SEQUENTIAL ASSET REVEAL ENGINE (100% UNIFORM SCALE, ZERO SKEW)
============================================================================ */
function revealOneByOne(groupEl, t, tStart, spanSec = 1.05, itemDur = 0.48) {
  if (!groupEl) return;
  if (!groupEl.__oboInit) {
    groupEl.__oboInit = true;
    const kids = Array.from(groupEl.children || []).filter(
      (ch) => ch.getAttribute('data-is-char') !== '1' && ch.tagName.toLowerCase() !== 'defs'
    );
    const n = kids.length;
    kids.forEach((ch, idx) => {
      ch.__baseTf = ch.getAttribute('transform') || '';
      ch.__baseOp = parseFloat(ch.getAttribute('opacity') || '1');
      ch.__delay = n > 1 ? (idx / Math.max(1, n - 1)) * spanSec : 0;
      ch.__bb = null;
      const pillNode = ch.getAttribute('data-asset') === 'pill'
        ? ch
        : (ch.querySelector ? ch.querySelector('[data-asset="pill"]') : null);
      if (pillNode && pillNode.__pillItem) {
        pillNode.__pillItem.props.startTime = tStart + ch.__delay + 0.04;
      }
    });
    groupEl.__oboKids = kids;
  }
  const kids = groupEl.__oboKids || [];
  for (let i = 0; i < kids.length; i++) {
    const ch = kids[i];
    const dt = t - (tStart + ch.__delay);
    if (dt <= 0) {
      ch.setAttribute('opacity', '0');
      continue;
    }
    const op = clamp01(dt / 0.26) * ch.__baseOp;
    ch.setAttribute('opacity', op.toFixed(3));
    if (ch.getAttribute('data-asset') === 'pill' || ch.getAttribute('data-self-tf') === '1') continue;

    if (dt >= itemDur * 1.25) {
      if (ch.__baseTf) ch.setAttribute('transform', ch.__baseTf);
      else if (ch.hasAttribute('transform')) ch.removeAttribute('transform');
      continue;
    }
    if (!ch.__bb) {
      try {
        const b = ch.getBBox();
        if (b && (b.width > 0.5 || b.height > 0.5)) {
          ch.__bb = { cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
        }
      } catch (e) {}
    }
    const u = easeOutBack(clamp01(dt / itemDur));
    const liftY = ((1 - u) * 18).toFixed(1);
    const sc = (0.84 + 0.16 * u).toFixed(4);
    const cx = ch.__bb ? ch.__bb.cx.toFixed(1) : '0';
    const cy = ch.__bb ? ch.__bb.cy.toFixed(1) : '0';
    const animTf =
      'translate(0,' + liftY + ') translate(' + cx + ',' + cy + ') scale(' + sc + ') translate(' + (-parseFloat(cx)).toFixed(1) + ',' + (-parseFloat(cy)).toFixed(1) + ')';
    ch.setAttribute('transform', ch.__baseTf ? ch.__baseTf + ' ' + animTf : animTf);
  }
}

/* ============================================================================
   SELF-ANIMATED ICONS & REALISTIC FX HELPERS (data-self-tf="1")
============================================================================ */
function drawAnimCheck(parent, x, y, tStart, size = 20, strokeCol = WHITE, bgCol = MINT_OK) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.88, bgCol, g, { stroke: WHITE, 'stroke-width': 2.2 });
  }
  const s = size * 0.44;
  const checkPath = PA(
    'M ' + (-s) + ' ' + (s * 0.05) + ' L ' + (-s * 0.18) + ' ' + (s * 0.80) + ' L ' + (s * 1.08) + ' ' + (-s * 0.68),
    'none',
    g,
    {
      stroke: strokeCol,
      'stroke-width': Math.max(3, size * 0.22),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );
  ANIM((t) => {
    const p = clamp01((t - tStart) / 0.42);
    const e = easeOutCubic(p);
    const sc = p <= 0 ? 0.01 : easeOutBack(p);
    checkPath.setAttribute('stroke-dashoffset', (1 - e).toFixed(3));
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawAnimCross(parent, x, y, tStart, size = 22, strokeCol = WHITE, bgCol = CORAL_ALERT) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.86, bgCol, g, { stroke: WHITE, 'stroke-width': 2.2 });
  }
  const s = size * 0.36;
  const line1 = PA('M ' + (-s) + ' ' + (-s) + ' L ' + s + ' ' + s, 'none', g, {
    stroke: strokeCol,
    'stroke-width': Math.max(3, size * 0.20),
    'stroke-linecap': 'round',
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  const line2 = PA('M ' + s + ' ' + (-s) + ' L ' + (-s) + ' ' + s, 'none', g, {
    stroke: strokeCol,
    'stroke-width': Math.max(3, size * 0.20),
    'stroke-linecap': 'round',
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  ANIM((t) => {
    const p1 = clamp01((t - tStart) / 0.24);
    const p2 = clamp01((t - (tStart + 0.12)) / 0.24);
    line1.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p1)).toFixed(3));
    line2.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p2)).toFixed(3));
    const sc = p1 <= 0 ? 0.01 : easeOutBack(Math.min(1, p1 * 1.2));
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawVolumetricSpotlight(parent, topX, topY, botX, botY, topW, botW, col = 'rgba(255,248,214,0.12)') {
  const g = G({ 'data-is-char': '1' }, parent);
  const p =
    'M ' + (topX - topW / 2) + ' ' + topY +
    ' L ' + (topX + topW / 2) + ' ' + topY +
    ' L ' + (botX + botW / 2) + ' ' + botY +
    ' L ' + (botX - botW / 2) + ' ' + botY + ' Z';
  PA(p, col, g);
  EL(botX, botY, botW * 0.48, 24, col, g);
  return g;
}

/* ============================================================================
   1:1 REAL-TIME VO WAVEFORM LIP-SYNC LOOKUP (18 SLOTS x 15.0s = 270.0s)
============================================================================ */
const SLOT_VSTART = [
  -2.00,   // 00: TH01 (vo 0.00..8.44s)
  8.44,    // 01: B01  (vo 8.44..14.59s)
  14.59,   // 02: TH02 (vo 14.59..20.68s)
  20.68,   // 03: B02  (vo 20.68..26.88s)
  26.88,   // 04: B03  (vo 26.88..36.65s)
  36.65,   // 05: B04  (vo 36.65..41.95s)
  41.95,   // 06: B05  (vo 41.95..48.19s)
  48.19,   // 07: B06  (vo 48.19..60.47s)
  60.47,   // 08: TH03 (vo 60.47..66.65s)
  66.65,   // 09: B07  (vo 66.65..80.02s)
  80.02,   // 10: TH04 (vo 80.02..92.72s)
  92.72,   // 11: B08  (vo 92.72..103.38s)
  103.38,  // 12: B09  (vo 103.38..114.38s)
  114.38,  // 13: B10  (vo 114.38..126.16s)
  126.16,  // 14: TH05 (vo 126.16..131.68s)
  131.68,  // 15: B11  (vo 131.68..139.15s)
  139.15,  // 16: TH06 (vo 139.15..152.72s)
  152.72   // 17: TH07 (vo 152.72..157.75s)
];
const _ENV_LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function getRealVoMouthOpen(engineT) {
  if (typeof VO_ENV_60HZ !== 'string' || !VO_ENV_60HZ.length) return -1;
  const slot = Math.max(0, Math.min(17, Math.floor((engineT + 0.001) / 15.0)));
  const lt = Math.max(0, engineT - slot * 15.0);
  const vSec = SLOT_VSTART[slot] + lt;
  const maxDur = typeof VO_MASTER_DUR === 'number' ? VO_MASTER_DUR : 157.75;
  if (vSec < 0.0 || vSec > maxDur) return 0;
  const fIdx = vSec * 60.0;
  const i0 = Math.max(0, Math.min(VO_ENV_60HZ.length - 1, Math.floor(fIdx)));
  const i1 = Math.min(VO_ENV_60HZ.length - 1, i0 + 1);
  const frac = fIdx - i0;
  const v0 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i0])) / 61.0;
  const v1 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i1])) / 61.0;
  return v0 + (v1 - v0) * frac;
}

function getSmoothedVoMouthOpen(t) {
  const e0 = getRealVoMouthOpen(t - 0.018);
  const e1 = getRealVoMouthOpen(t);
  const e2 = getRealVoMouthOpen(t + 0.018);
  if (e1 < 0) return -1;
  return Math.max(0, e0) * 0.24 + e1 * 0.52 + Math.max(0, e2) * 0.24;
}

function updateCharSpeech(ch, t, isSpeaking) {
  if (!ch || !ch.__mouth) return;
  const { smilePath, talkMouth, talkTongue } = ch.__mouth;
  if (!isSpeaking || !talkMouth || !talkTongue) {
    smilePath.setAttribute('opacity', '1');
    if (talkMouth) talkMouth.setAttribute('opacity', '0');
    if (talkTongue) talkTongue.setAttribute('opacity', '0');
    return;
  }
  const realEnv = getSmoothedVoMouthOpen(t);
  let openAmt;
  if (realEnv >= 0) {
    const gentleSyllable = 0.88 + 0.12 * Math.sin(t * 20.5);
    openAmt = clamp01(((realEnv - 0.075) / 0.76) * gentleSyllable);
  } else {
    const syl = 0.5 + 0.5 * Math.sin(t * 23.0) * Math.cos(t * 14.0);
    openAmt = clamp01((syl - 0.18) / 0.72);
  }
  if (openAmt > 0.09) {
    smilePath.setAttribute('opacity', (1 - openAmt * 0.88).toFixed(2));
    talkMouth.setAttribute('opacity', Math.min(1, openAmt * 1.18).toFixed(2));
    talkMouth.setAttribute('rx', (4.8 + openAmt * 3.3).toFixed(2));
    talkMouth.setAttribute('ry', (1.7 + openAmt * 4.2).toFixed(2));
    talkTongue.setAttribute('opacity', (openAmt * 0.80).toFixed(2));
  } else {
    smilePath.setAttribute('opacity', '1');
    talkMouth.setAttribute('opacity', '0');
    talkTongue.setAttribute('opacity', '0');
  }
}

/* ============================================================================
   REALISTIC HEAD-ATTACHED FLUID SWEAT & EXERTION FX (`attachRealisticCharSweat`)
   - Parented directly inside `ch.head.el` so droplets follow every head tilt,
     nod, and body bounce 1:1 (NEVER a static stage-level pasted icon!)
   - 3 Staggered Fluid Teardrops:
     Phase 1: Bead swells on temple/brow (`scale(0.15 -> 1.0)`)
     Phase 2: Slides down cheek contour with gravity acceleration & vertical elongation + wet sheen trail
     Phase 3: Detaches from jawline & bursts into a 2-droplet micro-splash at collar!
   - Also animates a soft Dungeon Exertion Breath Mist puff from mouth!
============================================================================ */
function attachRealisticCharSweat(ch, opts = {}) {
  if (!ch || !ch.head || !ch.head.el) return null;
  if (ch.__sweatRig) return ch.__sweatRig;

  const headEl = ch.head.el;
  const sweatRoot = G({ 'data-self-tf': '1' }, headEl);
  const colMain = opts.col || '#7CEBFF';

  // Subtle glistening forehead exertion sheen
  const browSheen = EL(-8, -82, 26, 6.5, 'rgba(180, 248, 255, 0.24)', sweatRoot);

  // Subtle cold-dungeon exertion breath mist puff near mouth
  const breathG = G({ transform: 'translate(22, -24)', opacity: '0' }, sweatRoot);
  EL(0, 0, 14, 7, 'rgba(215, 248, 255, 0.28)', breathG);
  EL(12, -3, 10, 5.5, 'rgba(215, 248, 255, 0.20)', breathG);

  // 3 Staggered Fluid Sweat Channels across Temple, Cheek, and Brow
  const dropletSpecs = [
    { x0: -32, y0: -78, x1: -36, y1: -18, period: 1.55, phase: 0.00, sc: 1.05 },
    { x0:  28, y0: -72, x1:  33, y1: -14, period: 1.75, phase: 0.58, sc: 0.96 },
    { x0: -14, y0: -86, x1: -18, y1: -26, period: 1.90, phase: 1.15, sc: 0.88 }
  ];

  const drops = dropletSpecs.map((sp) => {
    const wrap = G({}, sweatRoot);
    // Glistening moisture trail line behind the sliding droplet
    const trail = LN('M ' + sp.x0 + ' ' + sp.y0 + ' L ' + sp.x0 + ' ' + sp.y0, 'rgba(165, 245, 255, 0.38)', 2.4, wrap, {
      'stroke-linecap': 'round',
      opacity: '0'
    });
    // Fluid teardrop body + specular highlight bead
    const dropG = G({}, wrap);
    PA('M 0 -13 C 6.5 -3 7.8 5.5 0 10.5 C -7.8 5.5 -6.5 -3 0 -13 Z', colMain, dropG, {
      stroke: '#FFFFFF',
      'stroke-width': 1.3
    });
    EL(-2.0, 2.2, 2.1, 3.4, '#FFFFFF', dropG, { opacity: '0.88' });
    // Collar micro-splash droplets at the bottom of the slide
    const splashG = G({ opacity: '0' }, wrap);
    CI(-7, 0, 2.4, '#FFFFFF', splashG);
    CI( 7, 0, 2.2, colMain, splashG);
    return { sp, wrap, trail, dropG, splashG };
  });

  const phBase = (ch.anim && ch.anim.phaseOffset) || 0;
  ANIM((t) => {
    const time = t + phBase;
    const sheenOp = 0.16 + 0.12 * Math.sin(time * 3.8);
    browSheen.setAttribute('opacity', sheenOp.toFixed(3));

    // Rhythmic exertion breath puff every ~1.8s
    const bCyc = (time * 0.58) % 1;
    const bOp = bCyc < 0.55 ? Math.sin((bCyc / 0.55) * Math.PI) * 0.48 : 0;
    const bx = 18 + bCyc * 26;
    const by = -24 - bCyc * 9;
    const bSc = 0.65 + bCyc * 0.85;
    breathG.setAttribute('opacity', bOp.toFixed(3));
    breathG.setAttribute('transform', 'translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ') scale(' + bSc.toFixed(2) + ')');

    drops.forEach((d) => {
      const { sp, trail, dropG, splashG } = d;
      const u = ((time / sp.period) + sp.phase) % 1;
      if (u < 0.22) {
        // Phase 1: Pore bead swells on forehead/temple
        const p = u / 0.22;
        const sc = (0.18 + 0.82 * easeOutBack(p)) * sp.sc;
        const op = clamp01(p * 1.4);
        dropG.setAttribute('opacity', op.toFixed(3));
        dropG.setAttribute('transform', 'translate(' + sp.x0.toFixed(1) + ',' + sp.y0.toFixed(1) + ') scale(' + sc.toFixed(3) + ')');
        trail.setAttribute('opacity', '0');
        splashG.setAttribute('opacity', '0');
      } else if (u < 0.78) {
        // Phase 2: Gravity-accelerated slide down cheek contour + vertical teardrop elongation
        const p = (u - 0.22) / 0.56;
        const gCurve = Math.pow(p, 1.62);
        const cx = lerp(sp.x0, sp.x1, gCurve);
        const cy = lerp(sp.y0, sp.y1, gCurve);
        const sx = (1.0 - 0.14 * Math.sin(p * Math.PI)) * sp.sc;
        const sy = (1.0 + 0.32 * Math.sin(p * Math.PI)) * sp.sc;
        dropG.setAttribute('opacity', '0.96');
        dropG.setAttribute('transform', 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')');
        const ty0 = lerp(sp.y0, cy, 0.35);
        trail.setAttribute('d', 'M ' + sp.x0.toFixed(1) + ' ' + ty0.toFixed(1) + ' L ' + cx.toFixed(1) + ' ' + (cy - 6).toFixed(1));
        trail.setAttribute('opacity', (0.42 * (1 - p * 0.4)).toFixed(3));
        splashG.setAttribute('opacity', '0');
      } else {
        // Phase 3: Jawline detach & 2-droplet micro-splash
        const p = (u - 0.78) / 0.22;
        const fy = sp.y1 + p * 18;
        const fOp = Math.max(0, 1 - p * 1.35);
        dropG.setAttribute('opacity', fOp.toFixed(3));
        dropG.setAttribute('transform', 'translate(' + sp.x1.toFixed(1) + ',' + fy.toFixed(1) + ') scale(' + (0.75 * sp.sc).toFixed(3) + ')');
        trail.setAttribute('opacity', '0');
        const spOp = Math.sin(p * Math.PI) * 0.85;
        const spY = sp.y1 + 10 - Math.sin(p * Math.PI) * 6;
        splashG.setAttribute('opacity', spOp.toFixed(3));
        splashG.setAttribute('transform', 'translate(' + sp.x1.toFixed(1) + ',' + spY.toFixed(1) + ') scale(' + (0.7 + p * 0.7).toFixed(2) + ')');
      }
    });
  });

  ch.__sweatRig = sweatRoot;
  return sweatRoot;
}

// Legacy stage-level helper redirected cleanly if ever called
function drawSweatExaggeration(parent, x, y, col = TEAL_LIGHT) {
  return G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
}

/* ============================================================================
   DETERMINISTIC 5-FINGER HAND & DUNGEON ADVENTURER CHARACTER RIGS (`mkInsightChar`)
============================================================================ */
const HAND_VECS = {
  relaxed:  [0.32, 0.34, 0.36, 0.40, 0.02, 0.18],
  openPalm: [0.08, 0.10, 0.14, 0.18, 0.28, 0.52],
  point:    [0.02, 0.78, 0.82, 0.85, 0.15, 0.32],
  grip:     [0.72, 0.75, 0.78, 0.82, 0.06, 0.65],
  wave:     [0.04, 0.04, 0.05, 0.08, 0.50, 0.72]
};

function lerpHandVec(v0, v1, u) {
  const out = new Array(6);
  for (let i = 0; i < 6; i++) out[i] = v0[i] + (v1[i] - v0[i]) * u;
  return out;
}

function applyHandVecDeterministic(hand, vec) {
  const r = hand && hand.rig;
  if (!r || !vec) return;
  for (let i = 0; i < r.fingers.length; i++) {
    const f = r.fingers[i];
    const ci = vec[i];
    const ang = 26 + (1.5 - i) * 9 * vec[4] + ci * 42;
    const L = f.len * (1 - 0.5 * ci);
    f.ln.setAttribute('d', 'M 0 0 L 0 ' + L.toFixed(2));
    f.g.setAttribute('transform', 'translate(' + f.kx + ',' + f.ky + ') rotate(' + ang.toFixed(2) + ')');
  }
  const th = vec[5];
  r.thumbG.setAttribute('transform', 'translate(-13,6) rotate(' + (48 + th * 36).toFixed(2) + ')');
  r.thumbLn.setAttribute('d', 'M 0 0 L 0 ' + (11 * (0.85 + 0.15 * th)).toFixed(2));
}

function mkInsightChar(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  if (role === 'sari') role = 'customer_f';
  else if (role === 'agent_cs') role = 'cs_agent';
  else if (role === 'vip_male') role = 'customer_m';
  const frontGaze = !!opts.frontGaze;

  const NON_GLASSES_ROLES = new Set(['customer_f', 'customer_m', 'cs_agent', 'staff_manual', 'assumption_exec']);
  const wearingGlasses = opts.glasses !== undefined ? !!opts.glasses : !NON_GLASSES_ROLES.has(role);

  const effFacing = facing === 0 ? 1 : (facing >= 0 ? 1 : -1);
  const MALE_ROLES = new Set(['raka', 'analyst_m', 'customer_m', 'staff_manual', 'assumption_exec']);
  const isMale = MALE_ROLES.has(role);
  const baseRole = isMale ? 'raka' : 'nadia';

  // Wrap character in `posWrap` so `(x, y)` can be smoothly animated across the Dungeon Arena!
  const posWrap = G({
    transform: 'translate(' + x + ',' + y + ')',
    'data-is-char': '1',
    'data-self-tf': '1'
  }, parent);

  const ch = mkChar(posWrap, 0, 0, sc, baseRole, effFacing, 'idle', 'normal', false);
  if (!ch || !ch.root) return ch;
  ch.posWrap = posWrap;
  ch.__baseX = x;
  ch.__baseY = y;
  ch.__sc = sc;
  ch.place.setAttribute('data-is-char', '1');
  ch.place.removeAttribute('filter');
  if (ch.backHalo) ch.backHalo.setAttribute('data-is-char', '1');
  if (ch.floorShadow) ch.floorShadow.setAttribute('data-is-char', '1');
  ch.customRig = true;
  ch.__role = role;
  ch.__dir = effFacing;

  const torsoEl = ch.torso ? ch.torso.el : null;
  const headTurnG = ch.head && ch.head.el ? ch.head.el.firstChild : null;
  const defsEl = document.getElementById('masterDefs');
  const uid = 'chr_' + Math.random().toString(36).slice(2, 9);

  // DUNGEON ADVENTURER WARDROBE PALETTE (Harmonious, 100% Body-Integrated)
  const WARDROBE = {
    raka: {
      style: 'ranger_explorer',
      tunic: '#1B3566', jacket: '#122448', inner: '#0C1832',
      cloak: '#0F1E3D', leather: '#7C4B20', leatherDark: '#523012', accent: GOLD_ACCENT, gem: TEAL_LIGHT,
      pantsA: '#162347', pantsB: '#101A36', boot: '#462912', bootCuff: '#683F1D'
    },
    nadia: {
      style: 'alchemist_scout',
      tunic: '#238391', jacket: '#165E69', inner: '#0E3F47',
      cloak: '#104750', leather: '#78471E', leatherDark: '#4F2D11', accent: GOLD_ACCENT, gem: MINT_OK,
      pantsA: '#18254A', pantsB: '#121C3A', boot: '#4A2B13', bootCuff: '#6E421F'
    },
    cs_agent: {
      style: 'dungeon_artificer',
      tunic: '#247888', jacket: '#195663', inner: '#103942',
      cloak: '#123F4A', leather: '#6E401B', leatherDark: '#48290F', accent: TEAL_LIGHT, gem: GOLD_ACCENT,
      pantsA: '#1A264B', pantsB: '#131C38', boot: '#3E2410', bootCuff: '#5E381A'
    },
    staff_manual: {
      style: 'dungeon_mechanist',
      tunic: '#465873', jacket: '#313F54', inner: '#1E2838',
      cloak: '#253142', leather: '#6B3E1A', leatherDark: '#46270E', accent: GOLD_ACCENT, gem: TEAL_LIGHT,
      pantsA: '#1D2744', pantsB: '#151D34', boot: '#3B2310', bootCuff: '#5B3618'
    },
    customer_f: {
      style: 'traveler_noble_f',
      tunic: '#D95667', jacket: '#A83847', inner: '#6E202C',
      cloak: '#872936', leather: '#78461E', leatherDark: '#502D11', accent: GOLD_ACCENT, gem: MINT_OK,
      pantsA: '#203461', pantsB: '#17274B', boot: '#4A2B13', bootCuff: '#6E421F'
    },
    customer_m: {
      style: 'guild_master',
      tunic: '#423075', jacket: '#2C1F52', inner: '#1B1236',
      cloak: '#221742', leather: '#7E4B20', leatherDark: '#522F11', accent: GOLD_ACCENT, gem: TEAL_LIGHT,
      pantsA: '#1E1940', pantsB: '#151130', boot: '#3D2410', bootCuff: '#5E381A'
    }
  };
  const wd = WARDROBE[role] || WARDROBE.raka;

  // 1. Seamless Legs & Full-Width Contoured Knee-High Boots (100% Clipped to Shin Silhouette — Zero Sticker Effect!)
  // NOTE: In `createPerfectedChar`, `Lthigh`/`Lshin`/`Lfoot` (idx === 0) is drawn SECOND (in front = Near Leg),
  // while `Rthigh`/`Rshin`/`Rfoot` (idx === 1) is drawn FIRST (behind = Far Leg `inkFar`)!
  const SHIN_SILHOUETTE = 'M -25 -10 C -25 -24 25 -24 25 -10 L 31 86 C 31 89 -31 89 -31 86 Z';
  [ch.Lthigh, ch.Rthigh].forEach((legPart, idx) => {
    if (legPart && legPart.el) {
      const pCol = idx === 0 ? wd.pantsA : wd.pantsB;
      legPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        p.setAttribute('fill', pCol);
        p.removeAttribute('stroke');
      });
    }
  });
  [ch.Lshin, ch.Rshin].forEach((shinPart, idx) => {
    if (shinPart && shinPart.el) {
      const pCol = idx === 0 ? wd.pantsA : wd.pantsB;
      const footNode = idx === 0 ? (ch.Lfoot && ch.Lfoot.el) : (ch.Rfoot && ch.Rfoot.el);
      shinPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (footNode && footNode.contains(p)) return;
        p.setAttribute('fill', pCol);
        p.removeAttribute('stroke');
      });
      const shinClipId = uid + '_shin_' + idx;
      if (defsEl) {
        const cp = N('clipPath', { id: shinClipId }, defsEl);
        PA(SHIN_SILHOUETTE, '#000', cp);
      }
      // Insert boot shaft BEFORE footNode so boot and foot blend into one seamless piece!
      const bootG = G({ 'clip-path': 'url(#' + shinClipId + ')' }, shinPart.el);
      if (footNode && footNode.parentNode === shinPart.el) {
        shinPart.el.insertBefore(bootG, footNode);
      }
      // idx === 0 is Near Leg (`Lshin` = bright `wd.boot`), idx === 1 is Far Leg (`Rshin` = depth-shaded `#351E0D`)
      PA('M -34 26 Q 0 32 34 26 L 34 92 L -34 92 Z', idx === 0 ? wd.boot : '#351E0D', bootG);
      PA('M -34 22 Q 0 29 34 22 L 34 36 Q 0 43 -34 36 Z', idx === 0 ? wd.bootCuff : '#523015', bootG);
      PA('M -34 35 Q 0 42 34 35', 'none', bootG, { stroke: wd.accent, 'stroke-width': 2.0 });
      // GrowKaz Directional Rim-Light on Near Boot (`Lshin`, idx === 0) & Subtle Cyan Rim on Far Boot (`Rshin`, idx === 1)
      // Starts strictly at `y = 25` (below the boot cuff `y = 22`) so it never protrudes into the knee when the leg bends!
      if (idx === 0) {
        PA('M 25 25 L 28 84', 'none', bootG, { stroke: 'rgba(255, 213, 107, 0.68)', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
      } else {
        PA('M 25 25 L 28 84', 'none', bootG, { stroke: 'rgba(92, 225, 230, 0.38)', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
      }
    }
  });
  [ch.Lfoot, ch.Rfoot].forEach((ft, idx) => {
    if (ft && ft.el) {
      const bootFill = idx === 0 ? wd.boot : '#351E0D';
      const soleFill = idx === 0 ? '#241409' : '#180D05';
      const weltCol  = idx === 0 ? wd.accent : 'rgba(255, 213, 107, 0.55)';
      // Replace symmetric vertical oval with a sculpted 3/4 directional adventurer boot (distinct heel block + forward toe-box + flat sole tread!)
      ft.el.innerHTML = '';
      PA(
        'M -25 -14 L 16 -14 C 21 -3 39 4 42 15 C 42 22 35 25 18 25 L -22 25 C -27 25 -28 19 -26 6 Z',
        bootFill,
        ft.el
      );
      // Thick flat leather/rubber sole tread at bottom (`y = 19..25`) for clear heel-strike & flat ground contact
      PA('M -25 19 L 40 19 C 41 23 36 25 18 25 L -22 25 C -26 25 -27 22 -25 19 Z', soleFill, ft.el);
      // Gold welt stitch line & toe cap highlight
      LN('M -23 18 L 37 18', weltCol, 1.8, ft.el, { 'stroke-linecap': 'round' });
      if (idx === 0) {
        PA('M 16 2 C 26 4 34 9 36 15', 'none', ft.el, { stroke: 'rgba(255, 213, 107, 0.52)', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
      }
    }
  });

  // 2. Seamless Sleeves & Forearm Cuffs + Authentic Depth Separation (`Larm` = Front Arm over Torso, `Rarm` = Far Leading Arm)
  const FORE_SILHOUETTE = 'M -17.5 0 L 17.5 0 L 13.5 58 L -13.5 58 Z';
  [ch.Larm, ch.Rarm].forEach((armPart, idx) => {
    if (armPart && armPart.el) {
      // Rule #7 Zero-Jitter Rig: Never attach SVG filter (`#armTorsoShadow`) to rotating arm groups (`Larm`/`Rarm`)!
      armPart.el.removeAttribute('filter');
      const armCol = idx === 0 ? wd.jacket : wd.inner;
      armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (armPart === ch.Rarm && ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p)) return;
        if (armPart === ch.Larm && ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) return;
        p.setAttribute('fill', armCol);
        p.removeAttribute('stroke');
        if (idx === 0) {
          p.setAttribute('stroke', 'rgba(8, 12, 26, 0.42)');
          p.setAttribute('stroke-width', '2.2');
        }
      });
    }
  });
  [ch.Lfore, ch.Rfore].forEach((forePart, idx) => {
    if (forePart && forePart.el) {
      const hNode = idx === 0 ? (ch.Lhand && ch.Lhand.el) : (ch.Rhand && ch.Rhand.el);
      const foreClipId = uid + '_fore_' + idx;
      if (defsEl) {
        const cp = N('clipPath', { id: foreClipId }, defsEl);
        PA(FORE_SILHOUETTE, '#000', cp);
      }
      const bracerG = G({ 'clip-path': 'url(#' + foreClipId + ')' }, forePart.el);
      if (hNode && hNode.parentNode === forePart.el) {
        forePart.el.insertBefore(bracerG, hNode);
      }
      // Full-width contoured forearm cuff/vambrace clipped to the exact arm taper (zero stroke box!)
      PA('M -20 30 Q 0 34 20 30 L 20 56 L -20 56 Z', idx === 0 ? wd.leather : wd.leatherDark, bracerG);
      PA('M -20 30 Q 0 34 20 30', 'none', bracerG, { stroke: wd.accent, 'stroke-width': 2.2 });
      // Crisp directional rim-light on BOTH forearms so gestures always read clearly against dark backgrounds
      PA('M 14 4 L 11 54', 'none', bracerG, {
        stroke: idx === 0 ? 'rgba(255, 213, 107, 0.72)' : 'rgba(92, 225, 230, 0.52)',
        'stroke-width': 3.2,
        'stroke-linecap': 'round'
      });
    }
  });

  // 2B. Footstep Dust Puff Emitter attached to `posWrap` (activates automatically during `walkTrack` heel-strikes!)
  const stepDustG = G({ opacity: '0', 'data-is-char': '1' }, posWrap);
  const dustPuffs = [
    EL(-18, 4, 14, 6, 'rgba(92, 225, 230, 0.32)', stepDustG),
    EL( 16, 6, 12, 5, 'rgba(255, 213, 107, 0.28)', stepDustG),
    CI( -6, 0,  5,    'rgba(248, 252, 255, 0.35)', stepDustG)
  ];
  ch.__stepDust = { g: stepDustG, puffs: dustPuffs };
  ch.__headTurnG = headTurnG;
  ch.__frontGaze = frontGaze;

  // 3. Seamless Body-Conforming Torso Outfit (100% Clipped to Exact Studio Torso Silhouette `TORSO_SILHOUETTE`)
  const TORSO_SILHOUETTE = 'M -46 -144 C -58 -136 -62 -98 -68 -46 L -76 8 C -36 18 36 18 76 8 L 68 -46 C 62 -98 58 -136 46 -144 Z';
  if (torsoEl) {
    Array.from(torsoEl.children).forEach((child) => {
      const tag = child.tagName ? child.tagName.toLowerCase() : '';
      if (tag === 'path' || tag === 'circle' || tag === 'rect') {
        child.setAttribute('opacity', '0');
        child.removeAttribute('stroke');
      }
    });

    // Subtle, stroke-free integrated back cape/drape behind the torso shoulders
    const cloakG = G({ transform: 'translate(0, -138)' }, torsoEl);
    if (torsoEl.firstChild) torsoEl.insertBefore(cloakG, torsoEl.firstChild);
    PA('M -42 0 C -58 46 -68 108 -66 146 C -28 156 28 156 66 146 C 68 108 58 46 42 0 Z', wd.cloak, cloakG);
    // Subtle cyan back-rim edge on the flowing cloak
    PA('M -42 2 C -57 46 -66 106 -64 144', 'none', cloakG, { stroke: 'rgba(92, 225, 230, 0.45)', 'stroke-width': 3.0, 'stroke-linecap': 'round' });
    ch.__cloakG = cloakG;

    // Create exact Torso ClipPath so every vest panel, strap, belt, and rim-light conforms 100% to the body curve!
    const torsoClipId = uid + '_torso';
    if (defsEl) {
      const cp = N('clipPath', { id: torsoClipId }, defsEl);
      PA(TORSO_SILHOUETTE, '#000', cp);
    }

    const outfitWrap = G({}, torsoEl);
    if (ch.Larm && ch.Larm.el && ch.Larm.el.parentNode === torsoEl) {
      torsoEl.insertBefore(outfitWrap, ch.Larm.el);
    }
    const outfitG = G({ 'clip-path': 'url(#' + torsoClipId + ')' }, outfitWrap);

    // A) Base Tunic Body (Exact Studio Torso Silhouette, Zero Stroke)
    PA(TORSO_SILHOUETTE, wd.tunic, outfitG);

    // B) Open Adventurer Coat / Vest Side Panels (Conforming to the left & right sides of the torso)
    PA('M -80 -148 L -18 -148 L -24 22 L -80 22 Z', wd.jacket, outfitG);
    PA('M  18 -148 L  80 -148 L  80 22 L  24 22 Z', wd.jacket, outfitG);
    // Subtle lapel trim lines inside the torso
    PA('M -18 -144 L -24 14 M 18 -144 L 24 14', 'none', outfitG, { stroke: wd.accent, 'stroke-width': 2.0, opacity: '0.75' });

    // C) Inner Shirt V-Neck & Adventurer Shoulder Mantle (Clipped cleanly inside shoulders `-46..+46`)
    PA('M -20 -146 L 0 -106 L 20 -146 Z', wd.inner, outfitG);
    PA('M -52 -146 Q 0 -116 52 -146 L 56 -120 Q 0 -96 -56 -120 Z', wd.cloak, outfitG);
    PA('M -52 -120 Q 0 -96 52 -120', 'none', outfitG, { stroke: wd.accent, 'stroke-width': 2.2 });

    // D) Cross-Body Leather Baldric Strap (Clipped cleanly to chest & hip contour)
    PA('M -42 -144 L 48 14 L 34 18 L -54 -136 Z', wd.leather, outfitG);
    PA('M -42 -144 L 48 14', 'none', outfitG, { stroke: wd.accent, 'stroke-width': 1.4, opacity: '0.8' });

    // E) Contoured Waist Belt following the natural hip curve (`y = -14..+4`, clipped inside torso!)
    PA('M -80 -14 Q 0 -6 80 -14 L 80 4 Q 0 12 -80 4 Z', wd.leatherDark, outfitG);
    PA('M -80 -14 Q 0 -6 80 -14', 'none', outfitG, { stroke: wd.accent, 'stroke-width': 1.8 });
    // Center Belt Buckle & Collar Brooch Clasp (Raka wears the Main Character Golden Compass Star Crest!)
    R(-11, -12, 22, 14, wd.accent, 4, outfitG);
    CI(0, -5, 4.0, wd.gem, outfitG);
    if (role === 'raka') {
      CI(0, -110, 11.5, GOLD_ACCENT, outfitG);
      CI(0, -110, 8.2, '#0F254E', outfitG);
      PA('M 0 -118 L 2.4 -112.4 L 8 -110 L 2.4 -107.6 L 0 -102 L -2.4 -107.6 L -8 -110 L -2.4 -112.4 Z', TEAL_LIGHT, outfitG);
    } else {
      CI(0, -112, 7.5, wd.accent, outfitG);
      CI(0, -112, 3.5, wd.gem, outfitG);
    }

    // F) GrowKaz Directional Rim-Light Crescent along the Lit & Back Edges of the Torso (100% Clipped Inside Torso Silhouette!)
    PA('M 44 -142 C 56 -134 60 -96 66 -44 L 74 6', 'none', outfitG, {
      stroke: 'rgba(255, 213, 107, 0.78)',
      'stroke-width': 4.8,
      'stroke-linecap': 'round'
    });
    PA('M -44 -142 C -56 -134 -60 -96 -66 -44 L -74 6', 'none', outfitG, {
      stroke: 'rgba(92, 225, 230, 0.52)',
      'stroke-width': 4.0,
      'stroke-linecap': 'round'
    });
  }

  // 4. Clean Studio Head & 60Hz Lip-Sync Mouth (No bulky unclipped forehead goggles!)
  if (headTurnG) {
    if (frontGaze) {
      headTurnG.setAttribute('transform', 'translate(0, 0)');
    }
    if (wearingGlasses) {
      const glG = G({}, headTurnG);
      const frameCol = role === 'raka' ? '#2796A3' : '#364B88';
      R(-42, -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
      R(14,  -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
      LN('M -14 -55 L 14 -55', frameCol, 2.2, glG);
    }

    const mouthG = G({ transform: 'translate(0, -27)' }, headTurnG);
    const smilePath = PA('M -8 -1 Q 0 5 8 -1', 'none', mouthG, {
      stroke: NAVY,
      'stroke-width': 2.8,
      'stroke-linecap': 'round'
    });
    const talkMouth = EL(0, 1, 7.2, 4.4, NAVY, mouthG, { opacity: 0 });
    const talkTongue = EL(0, 3.1, 4.3, 1.9, CORAL_ALERT, mouthG, { opacity: 0 });
    ch.__mouth = { smilePath, talkMouth, talkTongue };
  }

  if (opts.sweat) {
    attachRealisticCharSweat(ch, { col: opts.sweatCol || TEAL_LIGHT });
  }

  return ch;
}

/* ============================================================================
   FULL-BODY MULTI-JOINT BIOMECHANICAL POSE ENGINE (`evalStandingPresenterPose`)
   - Powered by `/make-2d-video` (`kit/engine/rig2d.js` + `style-bible.md`) & SOGTM Rig:
   - Animates Root/Hips (`rootTx`, `rootTy`), Legs (`lThighR`, `rThighR`, `lShinR`,
     `rShinR`, `lFootR`, `rFootR`), Spine (`torsoTy`, `torsoR`), Head (`headTx`,
     `headTy`, `headR`), 3/4 Gaze Turn (`lookX`, `lookY`), Dynamic Facial Expression
     (`expr`), Both Arms/Hands, and Flowing Cloak (`cloakR`)!
============================================================================ */
function evalStandingPresenterPose(ch, poseName, t) {
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const breath = Math.sin((t + ph) * 2.15);
  const breathLag = Math.sin((t + ph - 0.22) * 2.15);
  const sway = Math.cos((t + ph) * 1.45);
  const swayLag = Math.cos((t + ph - 0.18) * 1.45);

  const baseHipY = ch.__isSeated ? -122 : -192;
  let rootTx  = sway * 2.4;
  let rootTy  = Math.abs(breath) * 1.8;
  let torsoTy = baseHipY - breath * 1.5;
  let torsoR  = sway * 1.25;
  let headTx  = sway * 0.8;
  let headTy  = -142 - breathLag * 0.85;
  let headR   = swayLag * 1.55 - breathLag * 0.75;
  let lookX   = 4.2 + sway * 0.7;
  let lookY   = 0.0;
  let expr    = 'normal';

  // Parallel / slightly abducted stance (`Lthigh` is at x=-28, `Rthigh` is at x=+28):
  // `lThighR >= 0` and `rThighR <= 0` keeps the legs parallel/slightly wide so boots NEVER mash together!
  let lThighR =  2.0 + sway * 1.2;
  let rThighR = -2.0 + sway * 1.2;
  let lShinR  =  2.0 + Math.max(0, -sway) * 2.0;
  let rShinR  =  2.0 + Math.max(0,  sway) * 2.0;
  let lFootR  =  0.0;
  let rFootR  =  0.0;

  // Anatomically natural resting arms (`Larm` at x=-46 stays on left side `lArmR > 0`, `Rarm` at x=+46 stays on right side `rArmR < 0`)
  let lArmR  =  18 + breath * 1.8 + sway * 1.4;
  let lForeR = -16 - breathLag * 2.0;
  let lHandR =   4 + breathLag * 1.5;
  let lVec   = HAND_VECS.relaxed;

  let rArmR  = -18 - breath * 1.8 + sway * 1.4;
  let rForeR = -16 - breathLag * 2.0;
  let rHandR =  -4 - breathLag * 1.5;
  let rVec   = HAND_VECS.relaxed;

  let cloakR = swayLag * 4.0 + breathLag * 2.2;

  if (poseName === 'inspectKneelRight') {
    // Explorer forward lunge holding magnifier to inspect chasm crack (clean parallel knee bend)
    const scan = Math.sin((t + ph) * 2.65);
    const scanLag = Math.sin((t + ph - 0.18) * 2.65);
    rootTx  = 7 + scan * 2.6;
    rootTy  = 16 + Math.abs(scan) * 2.2;
    torsoR  = 14.0 + scan * 2.4;
    headTx  = 4.5;
    headR   = 9.0 + scanLag * 2.8;
    lookX   = 6.5; lookY = 4.0;
    expr    = 'normal';
    lThighR =  14; lShinR = 16; lFootR = -6;
    rThighR = -18; rShinR = 24; rFootR =  8;
    rArmR   = -62 + scan * 6.5;
    rForeR  = -38 + Math.cos((t + ph) * 2.65) * 8.0;
    rHandR  = -8 + scanLag * 3.5;
    rVec    = HAND_VECS.grip;
    lArmR   =  22 + scan * 3.5;
    lForeR  = -28 + scanLag * 4.0;
    lVec    = HAND_VECS.openPalm;
    cloakR  = -10 + scanLag * 4.5;
  } else if (poseName === 'plantFlagHeroic') {
    // Heroic wide stance planting the Priority #1 Golden Flag on the dungeon bastion
    const pulse = Math.sin((t + ph) * 2.45);
    const pulseLag = Math.sin((t + ph - 0.16) * 2.45);
    rootTx  = 4.0;
    rootTy  = 3.5 + Math.abs(pulse) * 2.2;
    torsoR  = 4.5 + pulse * 1.5;
    headTx  = 2.8;
    headR   = -2.5 + pulseLag * 2.0;
    lookX   = 5.5; lookY = -2.0;
    expr    = 'happy';
    lThighR =  7; lShinR = 6;
    rThighR = -9; rShinR = 8;
    rArmR   = -68 + pulse * 5.0;
    rForeR  = -36 + pulseLag * 4.5;
    rHandR  = -6;
    rVec    = HAND_VECS.grip;
    lArmR   =  24 + pulse * 3.5;
    lForeR  = -26 + pulseLag * 3.5;
    lVec    = HAND_VECS.openPalm;
    cloakR  =  8 + pulseLag * 5.0;
  } else if (poseName === 'teeterChasmEdge') {
    // Smooth balanced lean on the edge of the snapped rope bridge over the abyss (arms abducted cleanly outside hair!)
    const wob = Math.sin((t + ph) * 2.2);
    const wobFast = Math.cos((t + ph) * 2.2);
    rootTx  = wob * 4.2;
    rootTy  = 6 + Math.abs(wob) * 2.8;
    torsoR  = -6.0 + wob * 5.2;
    headTx  = wob * 2.2;
    headR   = 5.5 + wob * 3.5;
    lookX   = 5.5; lookY = 4.5;
    expr    = 'sad';
    lThighR =  8 + wob * 2.8; lShinR = 12;
    rThighR = -10 + wob * 3.2; rShinR = 16; rFootR = 6;
    rArmR   = -68 + wobFast * 8.5;
    rForeR  = -46 + wob * 7.5;
    rVec    = HAND_VECS.openPalm;
    lArmR   =  66 - wobFast * 8.5;
    lForeR  =  44 - wob * 7.5;
    lVec    = HAND_VECS.openPalm;
    cloakR  = -wob * 7.0;
  } else if (poseName === 'pushWheelbarrowHeavy') {
    // Straining forward pushing/heaving heavy wooden wheelbarrow of scrolls
    const h = Math.sin((t + ph) * 2.4);
    rootTx  = 5.5 + h * 3.0;
    rootTy  = 10 + Math.abs(h) * 2.6;
    torsoR  = 14.0 + h * 2.4;
    headR   = 7.5 + h * 1.8;
    lookX   = 5.5; lookY = 2.5;
    expr    = 'poker';
    lThighR =  10 + h * 6; lShinR = 14;
    rThighR = -12 - h * 6; rShinR = 16;
    rArmR   = -52 + h * 4.5; rForeR = -38; rVec = HAND_VECS.grip;
    lArmR   = -28 - h * 4.0; lForeR = -42; lVec = HAND_VECS.grip;
    cloakR  = -11 + h * 4.5;
  } else if (poseName === 'turnCompassWheel' || poseName === 'heaveLever') {
    // Active two-handed mechanical wheel / lever operation
    const cyc = Math.sin((t + ph) * 2.4);
    const cycCos = Math.cos((t + ph) * 2.4);
    rootTx  = cyc * 4.5;
    rootTy  = 6.5 + Math.abs(cyc) * 2.8;
    torsoR  = 4.5 + cyc * 6.0;
    headTx  = 2.2 + cyc * 1.8;
    headR   = 2.8 + cyc * 3.2;
    lookX   = 5.5; lookY = 1.5;
    expr    = 'poker';
    lThighR =  6 + cyc * 3.2; lShinR = 10;
    rThighR = -8 - cyc * 3.2; rShinR = 12;
    rArmR   = -64 + cyc * 13.0;
    rForeR  = -40 + cycCos * 11.0;
    rVec    = HAND_VECS.grip;
    lArmR   = -28 - cyc * 11.0;
    lForeR  = -44 - cycCos * 10.0;
    lVec    = HAND_VECS.grip;
    cloakR  = -cyc * 7.0;
  } else if (poseName === 'rowBoatSync') {
    // Full-body synchronized dragon-boat rowing drive & recovery (locked phase with oars at 2.6 rad/s)!
    const row = Math.sin(t * 2.6);
    const rowLag = Math.cos(t * 2.6);
    rootTx  = row * 6.0;
    rootTy  = 8 + Math.abs(row) * 2.4;
    torsoR  = row * 10.0;
    headTx  = row * 2.4;
    headR   = row * 4.2;
    lookX   = 5.5; lookY = 0;
    expr    = 'poker';
    lThighR =  6 + row * 4.0; lShinR = 16;
    rThighR = -8 + row * 4.0; rShinR = 18;
    rArmR   = -56 + row * 18.0;
    rForeR  = -44 - rowLag * 12.0;
    rVec    = HAND_VECS.grip;
    lArmR   = -32 + row * 16.0;
    lForeR  = -46 - rowLag * 12.0;
    lVec    = HAND_VECS.grip;
    cloakR  = -row * 8.5;
  } else if (poseName === 'dragHeavyChain') {
    // Smooth heavy forward-leaning strain dragging 1-Ton iron ball & chain (zero high-frequency tremor!)
    const tug = Math.sin((t + ph) * 2.2);
    rootTx  = -5 + tug * 3.5;
    rootTy  = 12 + Math.abs(tug) * 2.8;
    torsoR  = -16.5 - tug * 2.8;
    headTx  = -3.5;
    headR   = -10.0 - tug * 2.4;
    lookX   = -4.5; lookY = 3.5;
    expr    = 'sad';
    lThighR =  10 + tug * 2.0; lShinR = 18;
    rThighR = -12 - tug * 2.0; rShinR = 20;
    rArmR   =  38 + tug * 5.5; rForeR = 28; rVec = HAND_VECS.grip;
    lArmR   =  52 + tug * 5.5; lForeR = 24; lVec = HAND_VECS.grip;
    cloakR  =  12 + tug * 4.5;
  } else if (poseName === 'walkAdventureRight' || poseName === 'walkAdventureLeft') {
    const dir = poseName === 'walkAdventureLeft' ? -1 : 1;
    return evalWalkCycleFromPhase(ch, (t + ph) * 6.2, dir);
  } else if (poseName === 'stumbleBrokenPlank') {
    // Startled recoil at the snapping shortcut bridge plank (smooth 2.4 rad/s balance arc)
    const shk = Math.sin((t + ph) * 2.4);
    rootTx  = -6 + shk * 3.2;
    rootTy  = 9 + Math.abs(shk) * 2.6;
    torsoR  = -11.5 + shk * 3.8;
    headR   = -8.0 + shk * 3.2;
    lookX   = 4.5; lookY = 4.5;
    expr    = 'sad';
    lThighR =  8; lShinR = 16;
    rThighR = -14 + shk * 3.5; rShinR = 20; rFootR = -8;
    rArmR   = -70 + shk * 8.5; rForeR = -48; rVec = HAND_VECS.openPalm;
    lArmR   =  68 - shk * 8.5; lForeR =  44; lVec = HAND_VECS.openPalm;
    cloakR  =  13 - shk * 5.5;
  } else if (poseName === 'pushPuzzleSlabRight' || poseName === 'pushPuzzleSlabLeft') {
    // Athletic braced push sliding giant stone puzzle relics into the altar!
    const push = Math.sin((t + ph) * 2.8);
    rootTx  = 6.5 + push * 3.5;
    rootTy  = 9.5 + Math.abs(push) * 2.8;
    torsoR  = 12.5 + push * 2.8;
    headTx  = 3.5;
    headR   = 5.5 + push * 2.2;
    lookX   = 6.0; lookY = 1.5;
    expr    = 'poker';
    lThighR =  14; lShinR = 12;
    rThighR = -16; rShinR = 22;
    rArmR   = -68 + push * 6.5; rForeR = -28; rVec = HAND_VECS.openPalm;
    lArmR   = -38 + push * 6.5; lForeR = -36; lVec = HAND_VECS.openPalm;
    cloakR  = -10 + push * 4.5;
  } else if (poseName === 'stampRoyalSeal') {
    // Ceremonial two-stage royal seal press & heroic salute
    const p = Math.sin((t + ph) * 2.5);
    const pLag = Math.sin((t + ph - 0.16) * 2.5);
    rootTy  = 4 + Math.abs(p) * 3.2;
    torsoR  = 4.8 + p * 2.8;
    headR   = 3.5 + pLag * 2.4;
    lookX   = 5.0; lookY = 1.0;
    expr    = 'happy';
    lThighR =  5; rThighR = -6;
    rArmR   = -68 + p * 13.0;
    rForeR  = -38 - pLag * 11.0;
    rVec    = HAND_VECS.grip;
    lArmR   =  22 + p * 4.5;
    lForeR  = -24;
    lVec    = HAND_VECS.openPalm;
    cloakR  = 6 + pLag * 4.5;
  } else if (poseName === 'handoverScrollRight' || poseName === 'receiveScrollLeft') {
    // Warm ceremonial two-handed scroll handover / reception
    const g = Math.sin((t + ph) * 2.2);
    const gl = Math.sin((t + ph - 0.16) * 2.2);
    rootTx  = 4.0 + g * 2.2;
    rootTy  = 2.5 + Math.abs(g) * 2.0;
    torsoR  = 5.5 + g * 1.8;
    headTx  = 2.5;
    headR   = 4.0 + gl * 2.0;
    lookX   = 5.5; lookY = 0.0;
    expr    = 'happy';
    lThighR =  4; rThighR = -5;
    rArmR   = -62 + g * 5.5; rForeR = -30 + gl * 4.5; rVec = HAND_VECS.openPalm;
    lArmR   = -28 + g * 5.5; lForeR = -38 + gl * 4.5; lVec = HAND_VECS.openPalm;
    cloakR  = -5 + gl * 4.0;
  } else if (poseName === 'presentRight') {
    const g = Math.sin((t + ph) * 2.45);
    const gl = Math.sin((t + ph - 0.18) * 2.45);
    rootTx  = 3.5 + g * 2.2;
    rootTy  = 2.0 + Math.abs(g) * 2.0;
    torsoR  = 4.0 + g * 1.8;
    headTx  = 2.5;
    headR   = 3.5 + gl * 2.4;
    lookX   = 5.5; lookY = -0.8;
    expr    = Math.sin((t + ph) * 0.85) > -0.25 ? 'happy' : 'normal';
    lThighR =  3.5 + g * 1.5; rThighR = -4.5 + g * 1.5;
    lShinR  =  3.0 + Math.max(0, -g) * 2.5; rShinR = 3.0 + Math.max(0, g) * 2.5;
    rArmR   = -62 + g * 8.0;
    rForeR  = -38 + gl * 10.5;
    rHandR  = -8 + gl * 5.5;
    rVec    = HAND_VECS.openPalm;
    lArmR   =  20 + g * 4.0;
    lForeR  = -22 + gl * 5.0;
    lHandR  =  4 + gl * 3.5;
    lVec    = HAND_VECS.relaxed;
    cloakR  = -5 + gl * 5.0;
  } else if (poseName === 'pointRight' || poseName === 'pointR') {
    const g = Math.sin((t + ph) * 2.60);
    const gl = Math.sin((t + ph - 0.18) * 2.60);
    rootTx  = 4.2 + g * 2.4;
    rootTy  = 2.5 + Math.abs(g) * 2.2;
    torsoR  = 5.0 + g * 2.0;
    headTx  = 3.0;
    headR   = 4.2 + gl * 2.5;
    lookX   = 6.2; lookY = -1.2;
    expr    = Math.sin((t + ph) * 0.95) > -0.15 ? 'happy' : 'normal';
    lThighR =  4.5 + g * 1.8; rThighR = -5.5 + g * 1.8;
    lShinR  =  4.0 + Math.max(0, -g) * 2.8; rShinR = 4.0 + Math.max(0, g) * 2.8;
    rArmR   = -72 + g * 7.0;
    rForeR  = -28 + gl * 9.0;
    rHandR  = -5 + gl * 5.0;
    rVec    = HAND_VECS.point;
    lArmR   =  22 + g * 4.5;
    lForeR  = -24 + gl * 5.0;
    lVec    = HAND_VECS.openPalm;
    cloakR  = -6 + gl * 5.5;
  } else if (poseName === 'presentLeft') {
    const g = Math.sin((t + ph) * 2.45);
    const gl = Math.sin((t + ph - 0.18) * 2.45);
    rootTx  = -3.5 - g * 2.2;
    rootTy  = 2.0 + Math.abs(g) * 2.0;
    torsoR  = -4.0 - g * 1.8;
    headTx  = -2.5;
    headR   = -3.5 - gl * 2.4;
    lookX   = -5.5; lookY = -0.8;
    expr    = Math.sin((t + ph) * 0.85) > -0.25 ? 'happy' : 'normal';
    lThighR =  4.5 - g * 1.5; rThighR = -3.5 - g * 1.5;
    lShinR  =  3.0 + Math.max(0, g) * 2.5; rShinR = 3.0 + Math.max(0, -g) * 2.5;
    lArmR   =  62 - g * 8.0;
    lForeR  =  38 - gl * 10.5;
    lHandR  =  8 - gl * 5.5;
    lVec    = HAND_VECS.openPalm;
    rArmR   = -20 + g * 4.0;
    rForeR  = -22 + gl * 5.0;
    cloakR  =  5 - gl * 5.0;
  } else if (poseName === 'pointLeft' || poseName === 'pointL') {
    const g = Math.sin((t + ph) * 2.60);
    const gl = Math.sin((t + ph - 0.18) * 2.60);
    rootTx  = -4.2 - g * 2.4;
    rootTy  = 2.5 + Math.abs(g) * 2.2;
    torsoR  = -5.0 - g * 2.0;
    headTx  = -3.0;
    headR   = -4.2 - gl * 2.5;
    lookX   = -6.2; lookY = -1.2;
    expr    = Math.sin((t + ph) * 0.95) > -0.15 ? 'happy' : 'normal';
    lThighR =  5.5 - g * 1.8; rThighR = -4.5 - g * 1.8;
    lArmR   =  72 - g * 7.0;
    lForeR  =  28 - gl * 9.0;
    lHandR  =  5 - gl * 5.0;
    lVec    = HAND_VECS.point;
    rArmR   = -22 + g * 4.5;
    rForeR  = -24 + gl * 5.0;
    cloakR  =  6 - gl * 5.5;
  } else if (poseName === 'presentBoth' || poseName === 'handsOpen') {
    const g = Math.sin((t + ph) * 2.45);
    const gl = Math.sin((t + ph - 0.18) * 2.45);
    rootTy  = 2.5 + Math.abs(g) * 2.4;
    torsoR  = sway * 1.8;
    headR   = gl * 2.5;
    lookX   = 4.5; lookY = -1.5;
    expr    = 'happy';
    lThighR =  4.5; rThighR = -4.5;
    rArmR   = -60 + g * 7.5;
    rForeR  = -38 + gl * 9.0;
    rHandR  = -8;
    rVec    = HAND_VECS.openPalm;
    lArmR   =  60 - g * 7.5;
    lForeR  =  38 - gl * 9.0;
    lHandR  =  8;
    lVec    = HAND_VECS.openPalm;
    cloakR  = g * 5.5;
  } else if (poseName === 'confused') {
    const scr = Math.sin((t + ph) * 2.8);
    const scrLag = Math.sin((t + ph - 0.16) * 2.8);
    rootTx  = scr * 3.0;
    rootTy  = 3.5 + Math.abs(scr) * 2.2;
    torsoR  = -4.0 + scr * 2.6;
    headR   = -6.5 + scrLag * 3.5;
    lookX   = -3.5; lookY = -2.0;
    expr    = 'sad';
    lThighR =  4.5; rThighR = -5.5;
    rArmR   = -70 + scr * 6.5;
    rForeR  = -54 + scrLag * 8.0;
    rHandR  = 6;
    rVec    = HAND_VECS.point;
    lArmR   =  46 - scr * 5.0;
    lForeR  =  32;
    lVec    = HAND_VECS.openPalm;
    cloakR  = scrLag * 6.0;
  } else if (poseName === 'wave') {
    // Open-arm friendly wave: `rArmR = -68` extends elbow cleanly out to the right of the bob hair (`x = +108`),
    // and `rForeR = -52` bends the forearm gracefully upward into open air (`x = +154, y = -138`)!
    const wv = Math.sin((t + ph) * 3.0);
    const wvLag = Math.sin((t + ph - 0.15) * 3.0);
    rootTx  = sway * 2.8;
    rootTy  = 2.0 + Math.abs(wv) * 2.2;
    torsoR  = 3.0 + breath * 1.5;
    headTx  = 2.0;
    headR   = 3.0 + wvLag * 2.8;
    lookX   = 5.0; lookY = -2.0;
    expr    = 'happy';
    lThighR =  4.0; rThighR = -4.0;
    rArmR   = -68 + wv * 9.5;
    rForeR  = -52 + wvLag * 15.0;
    rHandR  = wvLag * 9.0;
    rVec    = HAND_VECS.wave;
    lArmR   =  22 + breath * 3.0;
    lForeR  = -20;
    lVec    = HAND_VECS.openPalm;
    cloakR  = wvLag * 6.5;
  }

  return {
    rootTx, rootTy, torsoTy, torsoR, headTx, headTy, headR, lookX, lookY, expr,
    lThighR, rThighR, lShinR, rShinR, lFootR, rFootR,
    lArmR, lForeR, lHandR, lVec, rArmR, rForeR, rHandR, rVec, cloakR
  };
}

// ============================================================================
// TRUE 8-KEYFRAME CLASSICAL BIOMECHANICAL WALK & RUN ENGINE (`WALK_KEYS_8` & `RUN_KEYS_8`)
// - Eliminates "AI Slop" (zero symmetric Math.sin puppet leg wiggling, zero wide-hip scissoring, zero foot slip)
// - 8 Classical Richard Williams Keyframes per 2-Step Cycle (`u = 0.000..0.875`):
//   0.000: Contact (R Lead Heel-Strike, L Trail Toe-Off)
//   0.125: Down / Recoil (R Knee Cushions Weight, L Lifts Into Swing)
//   0.250: Passing (L Swings Past R Mid-Stance)
//   0.375: High-Point / Push-Off (R Heel Rises, L Reaches Forward)
//   0.500: Contact (L Lead Heel-Strike, R Trail Toe-Off)
//   0.625: Down / Recoil (L Knee Cushions Weight, R Lifts Into Swing)
//   0.750: Passing (R Swings Past L Mid-Stance)
//   0.875: High-Point / Push-Off (L Heel Rises, R Reaches Forward)
// - Interpolated via Periodic Cubic Hermite Spline (`sample8KeyframeCycle`) with phase-delayed
//   secondary follow-through on Spine (`-0.03`), Upper Arms (`-0.05`), Forearms/Head (`-0.09`), and Hands/Cloak (`-0.13`).
// ============================================================================
const WALK_KEYS_8 = [
  // 0: Contact (R forward heel-strike, L trailing toe-off)
  { rootTx:  1.5, rootTy:  3.5, torsoTy: -1.0, torsoR: 5.2, headTy:  0.8, headR: -2.2, rThighR: -25, rShinR:  5, rFootR:  6, lThighR:  21, lShinR: 22, lFootR: -25, rArmR:  20, rForeR: -14, rHandR:  6, lArmR: -22, lForeR: -28, lHandR: -8, cloakR: -13 },
  // 1: Down / Recoil (R knee flexes absorbing weight flat-footed, L knee bends lifting off)
  { rootTx:  2.8, rootTy: 10.5, torsoTy:  1.8, torsoR: 6.8, headTy:  2.4, headR: -3.5, rThighR: -15, rShinR: 19, rFootR: -4, lThighR:   8, lShinR: 48, lFootR: -18, rArmR:  25, rForeR: -18, rHandR: 10, lArmR: -26, lForeR: -36, lHandR: -12, cloakR: -19 },
  // 2: Passing (R stance vertical & flat-footed, L swings past R with high knee lift)
  { rootTx:  1.0, rootTy:  1.5, torsoTy: -0.5, torsoR: 4.6, headTy:  0.0, headR: -1.6, rThighR:  -3, rShinR:  6, rFootR: -3, lThighR: -14, lShinR: 54, lFootR: -14, rArmR:   4, rForeR: -20, rHandR:  3, lArmR:  -4, lForeR: -24, lHandR: -3, cloakR: -14 },
  // 3: High-Point / Push-Off (R pushes off ball of foot, L extends forward in air)
  { rootTx: -1.2, rootTy: -4.8, torsoTy: -2.2, torsoR: 3.8, headTy: -1.6, headR: -0.8, rThighR:  11, rShinR:  9, rFootR: -6, lThighR: -27, lShinR: 18, lFootR:  -2, rArmR: -14, rForeR: -24, rHandR: -5, lArmR:  14, lForeR: -16, lHandR:  4, cloakR: -10 },
  // 4: Contact (L forward heel-strike, R trailing toe-off)
  { rootTx: -1.5, rootTy:  3.5, torsoTy: -1.0, torsoR: 5.2, headTy:  0.8, headR: -2.2, rThighR:  21, rShinR: 22, rFootR: -25, lThighR: -25, lShinR:  5, lFootR:  6, rArmR: -22, rForeR: -28, rHandR: -8, lArmR:  20, lForeR: -14, lHandR:  6, cloakR: -13 },
  // 5: Down / Recoil (L knee flexes absorbing weight flat-footed, R knee bends lifting off)
  { rootTx: -2.8, rootTy: 10.5, torsoTy:  1.8, torsoR: 6.8, headTy:  2.4, headR: -3.5, rThighR:   8, rShinR: 48, rFootR: -18, lThighR: -15, lShinR: 19, lFootR: -4, rArmR: -26, rForeR: -36, rHandR: -12, lArmR:  25, lForeR: -18, lHandR: 10, cloakR: -19 },
  // 6: Passing (L stance vertical & flat-footed, R swings past L with high knee lift)
  { rootTx: -1.0, rootTy:  1.5, torsoTy: -0.5, torsoR: 4.6, headTy:  0.0, headR: -1.6, rThighR: -14, rShinR: 54, rFootR: -14, lThighR:  -3, lShinR:  6, lFootR: -3, rArmR:  -4, rForeR: -24, rHandR: -3, lArmR:   4, lForeR: -20, lHandR:  3, cloakR: -14 },
  // 7: High-Point / Push-Off (L pushes off ball of foot, R extends forward in air)
  { rootTx:  1.2, rootTy: -4.8, torsoTy: -2.2, torsoR: 3.8, headTy: -1.6, headR: -0.8, rThighR: -27, rShinR: 18, rFootR:  -2, lThighR:  11, lShinR:  9, lFootR: -6, rArmR:  14, rForeR: -16, rHandR:  4, lArmR: -14, lForeR: -24, lHandR: -5, cloakR: -10 }
];

const RUN_KEYS_8 = [
  // 0: Strike R
  { rootTx:  3.0, rootTy:  4.0, torsoTy: -1.5, torsoR: 13.5, headTy:  1.0, headR: -5.5, rThighR: -36, rShinR: 10, rFootR:  8, lThighR:  28, lShinR: 38, lFootR: -28, rArmR:  34, rForeR: -48, rHandR: 10, lArmR: -38, lForeR: -62, lHandR: -14, cloakR: -24 },
  // 1: Cushion R (Deep knee compression)
  { rootTx:  4.5, rootTy: 15.0, torsoTy:  2.8, torsoR: 15.5, headTy:  3.2, headR: -7.0, rThighR: -20, rShinR: 30, rFootR: -10, lThighR:  6, lShinR: 72, lFootR: -22, rArmR:  40, rForeR: -54, rHandR: 14, lArmR: -44, lForeR: -68, lHandR: -18, cloakR: -30 },
  // 2: Drive R (Explosive mid-stance drive)
  { rootTx:  2.0, rootTy:  0.5, torsoTy: -1.2, torsoR: 12.8, headTy: -0.5, headR: -4.5, rThighR:   2, rShinR: 12, rFootR: -14, lThighR: -24, lShinR: 68, lFootR: -16, rArmR:   6, rForeR: -52, rHandR:  4, lArmR:  -6, lForeR: -56, lHandR:  -4, cloakR: -22 },
  // 3: Flight Suspension (Airborne leap, L driving high forward, R pushing off behind)
  { rootTx: -1.8, rootTy: -11.5, torsoTy: -4.0, torsoR: 11.5, headTy: -2.8, headR: -3.2, rThighR:  24, rShinR: 22, rFootR: -22, lThighR: -40, lShinR: 22, lFootR:  4, rArmR: -28, rForeR: -58, rHandR: -10, lArmR:  26, lForeR: -46, lHandR:   8, cloakR: -18 },
  // 4: Strike L
  { rootTx: -3.0, rootTy:  4.0, torsoTy: -1.5, torsoR: 13.5, headTy:  1.0, headR: -5.5, rThighR:  28, rShinR: 38, rFootR: -28, lThighR: -36, lShinR: 10, lFootR:  8, rArmR: -38, rForeR: -62, rHandR: -14, lArmR:  34, lForeR: -48, lHandR: 10, cloakR: -24 },
  // 5: Cushion L
  { rootTx: -4.5, rootTy: 15.0, torsoTy:  2.8, torsoR: 15.5, headTy:  3.2, headR: -7.0, rThighR:   6, rShinR: 72, rFootR: -22, lThighR: -20, lShinR: 30, lFootR: -10, rArmR: -44, rForeR: -68, rHandR: -18, lArmR:  40, lForeR: -54, lHandR: 14, cloakR: -30 },
  // 6: Drive L
  { rootTx: -2.0, rootTy:  0.5, torsoTy: -1.2, torsoR: 12.8, headTy: -0.5, headR: -4.5, rThighR: -24, rShinR: 68, rFootR: -16, lThighR:   2, lShinR: 12, lFootR: -14, rArmR:  -6, rForeR: -56, rHandR:  -4, lArmR:   6, lForeR: -52, lHandR:  4, cloakR: -22 },
  // 7: Flight Suspension (Airborne leap, R driving high forward)
  { rootTx:  1.8, rootTy: -11.5, torsoTy: -4.0, torsoR: 11.5, headTy: -2.8, headR: -3.2, rThighR: -40, rShinR: 22, rFootR:   4, lThighR:  24, lShinR: 22, lFootR: -22, rArmR:  26, rForeR: -46, rHandR:   8, lArmR: -28, lForeR: -58, lHandR: -10, cloakR: -18 }
];

function sample8KeyframeChannel(keys, prop, uNorm) {
  const u = ((uNorm % 1) + 1) % 1;
  const f = u * 8.0;
  const i1 = Math.floor(f) % 8;
  const i0 = (i1 + 7) % 8;
  const i2 = (i1 + 1) % 8;
  const i3 = (i1 + 2) % 8;
  const t = f - Math.floor(f);
  const t2 = t * t;
  const t3 = t2 * t;
  const p0 = keys[i0][prop];
  const p1 = keys[i1][prop];
  const p2 = keys[i2][prop];
  const p3 = keys[i3][prop];
  // Periodic Catmull-Rom / Cubic Hermite Spline (C1 continuous velocity across all 8 keyframes!)
  const m1 = (p2 - p0) * 0.5;
  const m2 = (p3 - p1) * 0.5;
  return (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * m2;
}

function evalLocomotionFromTable(keys, uCycle, baseHipY, localDir, isRun) {
  // Staggered secondary follow-through phases (`Pelvis 0.00 -> Spine -0.03 -> Upper Arm -0.05 -> Forearm/Head -0.09 -> Hand/Cloak -0.13`)
  const uPelvis = uCycle;
  const uSpine  = uCycle - 0.03;
  const uArm    = uCycle - 0.05;
  const uFore   = uCycle - 0.09;
  const uHand   = uCycle - 0.13;

  const lThighR = sample8KeyframeChannel(keys, 'lThighR', uPelvis);
  const rThighR = sample8KeyframeChannel(keys, 'rThighR', uPelvis);
  const lShinR  = Math.max(0, sample8KeyframeChannel(keys, 'lShinR', uPelvis));
  const rShinR  = Math.max(0, sample8KeyframeChannel(keys, 'rShinR', uPelvis));
  const DEG = Math.PI / 180;
  const reachL = 86 * Math.cos(lThighR * DEG) + 84 * Math.cos((lThighR + lShinR) * DEG);
  const reachR = 86 * Math.cos(rThighR * DEG) + 84 * Math.cos((rThighR + rShinR) * DEG);
  const rawRootTy = sample8KeyframeChannel(keys, 'rootTy', uPelvis);
  const flightLift = isRun ? Math.max(0, -rawRootTy) * 0.22 : 0;
  // C2-smooth soft-max between left and right leg reach (eliminates C0 derivative cusp at step handoff!)
  const smoothMaxReach = 0.5 * (reachL + reachR + Math.hypot(reachL - reachR, 4.5));
  const solvedRootTy = (170 - smoothMaxReach) - flightLift;

  return {
    rootTx:  sample8KeyframeChannel(keys, 'rootTx',  uPelvis) * localDir,
    rootTy:  solvedRootTy,
    torsoTy: baseHipY + sample8KeyframeChannel(keys, 'torsoTy', uSpine),
    torsoR:  sample8KeyframeChannel(keys, 'torsoR',  uSpine) * localDir,
    headTx:  (isRun ? 4.8 : 2.8) * localDir,
    headTy:  -142 + sample8KeyframeChannel(keys, 'headTy', uFore),
    headR:   sample8KeyframeChannel(keys, 'headR',   uFore) * localDir,
    lookX:   (isRun ? 6.8 : 5.5) * localDir,
    lookY:   0.0,
    expr:    'normal',
    lThighR,
    rThighR,
    lShinR,
    rShinR,
    lFootR:  sample8KeyframeChannel(keys, 'lFootR',  uPelvis),
    rFootR:  sample8KeyframeChannel(keys, 'rFootR',  uPelvis),
    lArmR:   sample8KeyframeChannel(keys, 'lArmR',   uArm),
    lForeR:  sample8KeyframeChannel(keys, 'lForeR',  uFore),
    lHandR:  sample8KeyframeChannel(keys, 'lHandR',  uHand),
    lVec:    isRun ? HAND_VECS.grip : HAND_VECS.relaxed,
    rArmR:   sample8KeyframeChannel(keys, 'rArmR',   uArm),
    rForeR:  sample8KeyframeChannel(keys, 'rForeR',  uFore),
    rHandR:  sample8KeyframeChannel(keys, 'rHandR',  uHand),
    rVec:    isRun ? HAND_VECS.grip : HAND_VECS.relaxed,
    cloakR:  sample8KeyframeChannel(keys, 'cloakR',  uHand) * localDir
  };
}

function evalWalkCycleFromPhase(ch, phase, moveDir = 1, runBlend = 0) {
  const baseHipY = ch.__isSeated ? -122 : -192;
  const localDir = (moveDir || 1) * (ch.__dir || 1) >= 0 ? 1 : -1;
  // Convert radians `phase` (where `2 * Math.PI` = 1 full 2-step cycle) to normalized `[0..1)` cycle parameter `uCycle`
  const uCycle = ((phase / (2 * Math.PI)) % 1 + 1) % 1;
  const walkPose = evalLocomotionFromTable(WALK_KEYS_8, uCycle, baseHipY, localDir, false);
  if (runBlend <= 0.01) return walkPose;
  const runPose = evalLocomotionFromTable(RUN_KEYS_8, uCycle, baseHipY, localDir, true);
  return lerpPoseStatesDirect(walkPose, runPose, clamp01(runBlend));
}

// 5-Stage Biomechanical Overlapping Action Cascade + Anticipation Dip + Spring Overshoot (`backOutC`)
function blendStandingPoseStates(A, B, t0, dur, t) {
  const safeDur = Math.max(0.14, dur || 0.72);
  const rawProgress = clamp01((t - t0) / safeDur);
  // Subtle knee/pelvis anticipation dip during weight transfer
  const anticDip = Math.sin(clamp01(rawProgress / 0.65) * Math.PI) * 3.8;

  // 5 staggered biomechanical joint windows (`Pelvis -> Spine -> Upper Arm -> Forearm -> Wrist/Head/Cloak`)
  const uPelvis = easeInOutCubic(clamp01((t - t0) / (safeDur * 0.74)));
  const uTorso  = backOutC(clamp01((t - (t0 + safeDur * 0.04)) / (safeDur * 0.78)), 1.16);
  const uArm    = backOutC(clamp01((t - (t0 + safeDur * 0.08)) / (safeDur * 0.80)), 1.24);
  const uFore   = backOutC(clamp01((t - (t0 + safeDur * 0.14)) / (safeDur * 0.80)), 1.32);
  const uHand   = backOutC(clamp01((t - (t0 + safeDur * 0.20)) / (safeDur * 0.78)), 1.36);
  const uLinear = clamp01(uHand);

  return {
    rootTx:  lerp(A.rootTx,  B.rootTx,  uPelvis),
    rootTy:  lerp(A.rootTy,  B.rootTy,  uPelvis) + anticDip,
    torsoTy: lerp(A.torsoTy, B.torsoTy, uTorso),
    torsoR:  lerp(A.torsoR,  B.torsoR,  uTorso),
    headTx:  lerp(A.headTx,  B.headTx,  uFore),
    headTy:  lerp(A.headTy,  B.headTy,  uFore),
    headR:   lerp(A.headR,   B.headR,   uHand),
    lookX:   lerp(A.lookX !== undefined ? A.lookX : 4, B.lookX !== undefined ? B.lookX : 4, uFore),
    lookY:   lerp(A.lookY !== undefined ? A.lookY : 0, B.lookY !== undefined ? B.lookY : 0, uFore),
    expr:    rawProgress < 0.45 ? (A.expr || 'normal') : (B.expr || 'normal'),
    lThighR: lerp(A.lThighR, B.lThighR, uPelvis),
    rThighR: lerp(A.rThighR, B.rThighR, uPelvis),
    lShinR:  lerp(A.lShinR,  B.lShinR,  uTorso) + anticDip * 0.85,
    rShinR:  lerp(A.rShinR,  B.rShinR,  uTorso) + anticDip * 0.85,
    lFootR:  lerp(A.lFootR,  B.lFootR,  uFore),
    rFootR:  lerp(A.rFootR,  B.rFootR,  uFore),
    lArmR:   lerp(A.lArmR,   B.lArmR,   uArm),
    lForeR:  lerp(A.lForeR,  B.lForeR,  uFore),
    lHandR:  lerp(A.lHandR,  B.lHandR,  uHand),
    lVec:    lerpHandVec(A.lVec, B.lVec, uLinear),
    rArmR:   lerp(A.rArmR,   B.rArmR,   uArm),
    rForeR:  lerp(A.rForeR,  B.rForeR,  uFore),
    rHandR:  lerp(A.rHandR,  B.rHandR,  uHand),
    rVec:    lerpHandVec(A.rVec, B.rVec, uLinear),
    cloakR:  lerp(A.cloakR,  B.cloakR,  uHand)
  };
}

function lerpPoseStatesDirect(A, B, u) {
  const k = clamp01(u);
  return {
    rootTx:  lerp(A.rootTx,  B.rootTx,  k),
    rootTy:  lerp(A.rootTy,  B.rootTy,  k),
    torsoTy: lerp(A.torsoTy, B.torsoTy, k),
    torsoR:  lerp(A.torsoR,  B.torsoR,  k),
    headTx:  lerp(A.headTx,  B.headTx,  k),
    headTy:  lerp(A.headTy,  B.headTy,  k),
    headR:   lerp(A.headR,   B.headR,   k),
    lookX:   lerp(A.lookX !== undefined ? A.lookX : 4, B.lookX !== undefined ? B.lookX : 4, k),
    lookY:   lerp(A.lookY !== undefined ? A.lookY : 0, B.lookY !== undefined ? B.lookY : 0, k),
    expr:    k < 0.5 ? (A.expr || 'normal') : (B.expr || 'normal'),
    lThighR: lerp(A.lThighR, B.lThighR, k),
    rThighR: lerp(A.rThighR, B.rThighR, k),
    lShinR:  lerp(A.lShinR,  B.lShinR,  k),
    rShinR:  lerp(A.rShinR,  B.rShinR,  k),
    lFootR:  lerp(A.lFootR,  B.lFootR,  k),
    rFootR:  lerp(A.rFootR,  B.rFootR,  k),
    lArmR:   lerp(A.lArmR,   B.lArmR,   k),
    lForeR:  lerp(A.lForeR,  B.lForeR,  k),
    lHandR:  lerp(A.lHandR,  B.lHandR,  k),
    lVec:    lerpHandVec(A.lVec, B.lVec, k),
    rArmR:   lerp(A.rArmR,   B.rArmR,   k),
    rForeR:  lerp(A.rForeR,  B.rForeR,  k),
    rHandR:  lerp(A.rHandR,  B.rHandR,  k),
    rVec:    lerpHandVec(A.rVec, B.rVec, k),
    cloakR:  lerp(A.cloakR,  B.cloakR,  k)
  };
}

function animateLeadPresenter(ch, t, stageStartT, poseTimeline, isSpeaking = false, walkTrack = null) {
  if (!ch || !ch.root || !ch.torso || !ch.head) return;
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;

  // 1. Evaluate optional continuous quest movement path (`walkTrack = [{ t, x, y, run }, ...]`) with Exact Arc-Length Stride Lock!
  let walkBlend = 0;
  let runBlend  = 0;
  let walkPhase = (t + ph) * 7.8;
  let walkDir   = ch.__dir || 1;
  if (walkTrack && walkTrack.length >= 2 && ch.posWrap) {
    let curX = walkTrack[0].x !== undefined ? walkTrack[0].x : ch.__baseX;
    let curY = walkTrack[0].y !== undefined ? walkTrack[0].y : ch.__baseY;
    let cumDistPx = 0;
    const scChar = ch.__sc || 0.90;

    for (let i = 0; i < walkTrack.length - 1; i++) {
      const w0 = walkTrack[i];
      const w1 = walkTrack[i + 1];
      const x0 = w0.x !== undefined ? w0.x : ch.__baseX;
      const y0 = w0.y !== undefined ? w0.y : ch.__baseY;
      const x1 = w1.x !== undefined ? w1.x : x0;
      const y1 = w1.y !== undefined ? w1.y : y0;
      const segDur = Math.max(0.05, w1.t - w0.t);
      const segDist = Math.hypot(x1 - x0, y1 - y0);

      if (t >= w1.t) {
        curX = x1;
        curY = y1;
        cumDistPx += segDist;
      } else if (t > w0.t) {
        const rawU = clamp01((t - w0.t) / segDur);
        const u = easeInOutCubic(rawU);
        curX = lerp(x0, x1, u);
        curY = lerp(y0, y1, u);
        cumDistPx += segDist * u;
        if (segDist > 6) {
          walkDir = (x1 - x0) >= -1 ? 1 : -1;
          const rampWindow = Math.min(0.22, segDur * 0.30);
          const rampIn  = easeInOutCubic(clamp01((t - w0.t) / rampWindow));
          const rampOut = easeInOutCubic(clamp01((w1.t - t) / rampWindow));
          walkBlend = Math.max(walkBlend, Math.min(rampIn, rampOut));
          const avgSpeed = segDist / segDur;
          const segRun = w1.run ? 1.0 : clamp01((avgSpeed - 125) / 85);
          runBlend = segRun * walkBlend;
          // Exact trigonometric 1-step stride distance (`96 * sc` px for walk, `122 * sc` px for run -> `2 * Math.PI` per 2 steps)
          const stepLenPx = Math.max(58, lerp(96, 122, runBlend) * scChar);
          walkPhase = (cumDistPx / stepLenPx) * Math.PI + ph;
        }
        break;
      } else {
        break;
      }
    }
    ch.posWrap.setAttribute('transform', 'translate(' + curX.toFixed(2) + ',' + curY.toFixed(2) + ')');
  }

  // 2. Evaluate full-body biomechanical pose timeline + 8-keyframe classical walk/run stride blend
  const list = (poseTimeline && poseTimeline.length) ? poseTimeline : [{ t: stageStartT, dur: 0, pose: 'presentRight' }];
  let state = evalStandingPresenterPose(ch, list[0].pose, t);
  let activePoseName = list[0].pose;
  if (list[0].expr) state.expr = list[0].expr;
  for (let i = 1; i < list.length; i++) {
    const seg = list[i];
    if (t <= seg.t) break;
    activePoseName = seg.pose;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    if (seg.expr) target.expr = seg.expr;
    const dur = Math.max(0.14, seg.dur || 0.72);
    state = t >= seg.t + dur ? target : blendStandingPoseStates(state, target, seg.t, dur, t);
  }
  if (activePoseName === 'runAdventureRight' || activePoseName === 'walkAdventureRight') {
    walkBlend = Math.max(walkBlend, 1.0);
    if (activePoseName === 'runAdventureRight') runBlend = Math.max(runBlend, 1.0);
  }
  if (walkBlend > 0.01) {
    const walkState = evalWalkCycleFromPhase(ch, walkPhase, walkDir, runBlend);
    state = lerpPoseStatesDirect(state, walkState, walkBlend);
  }

  // 3. Conversational Gesture Dynamics: `VO_ENV_60HZ` drives ONLY mouth lip-sync (`updateCharSpeech` below),
  // NEVER high-frequency body/arm/head joint angles (prevents 60Hz syllable vibration on forearms and head!).

  // 4. Apply Root, Floor Shadow, Back Halo, & Heel-Strike Footstep Dust Puffs
  ch.root.x = state.rootTx;
  ch.root.y = state.rootTy;
  ch.root.apply();

  if (ch.floorShadow) {
    const shScale = 1.0 - Math.min(0.35, Math.abs(state.rootTy) * 0.012);
    ch.floorShadow.setAttribute('cx', state.rootTx.toFixed(2));
    ch.floorShadow.setAttribute('rx', (92 * (ch.__sc || 0.9) * shScale).toFixed(2));
  }
  if (ch.backHalo) {
    ch.backHalo.setAttribute('cx', state.rootTx.toFixed(2));
    ch.backHalo.setAttribute('cy', (-210 * (ch.__sc || 0.9) + state.rootTy * 0.5).toFixed(2));
  }
  if (ch.__stepDust && ch.__stepDust.g) {
    if (walkBlend > 0.15) {
      const stepHit = Math.pow(Math.max(0, Math.cos(walkPhase * 2.0)), 2.2) * walkBlend;
      ch.__stepDust.g.setAttribute('opacity', (stepHit * 0.78).toFixed(3));
      const spread = 0.75 + (1 - stepHit) * 0.65;
      ch.__stepDust.g.setAttribute('transform', 'translate(' + state.rootTx.toFixed(2) + ', 4) scale(' + spread.toFixed(2) + ', 1)');
    } else {
      ch.__stepDust.g.setAttribute('opacity', '0');
    }
  }

  // 5. Apply Legs (with Dynamic Profile Hip Convergence so legs cross cleanly in Passing!), Spine, Head, 3/4 Gaze Turn, Cloak, & 5-Finger Hands
  if (!ch.__isSeated && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    // Converge hip X-offsets (`Lthigh.tx` & `Rthigh.tx`) from standing (`-22 / +22`) to profile pelvis center (`-4 / +4`) during walking/running!
    ch.Lthigh.tx = lerp(-22, -4, walkBlend);
    ch.Rthigh.tx = lerp( 22,  4, walkBlend);
    ch.Lthigh.r = state.lThighR; ch.Lthigh.apply();
    ch.Rthigh.r = state.rThighR; ch.Rthigh.apply();
    ch.Lshin.r  = state.lShinR;  ch.Lshin.apply();
    ch.Rshin.r  = state.rShinR;  ch.Rshin.apply();
    ch.Lfoot.r  = state.lFootR;  ch.Lfoot.apply();
    ch.Rfoot.r  = state.rFootR;  ch.Rfoot.apply();
  }

  ch.torso.tx = 0; ch.torso.ty = state.torsoTy; ch.torso.r = state.torsoR; ch.torso.apply();
  ch.head.tx  = state.headTx; ch.head.ty = state.headTy; ch.head.r = state.headR; ch.head.apply();

  if (ch.__headTurnG && !ch.__frontGaze) {
    const lx = state.lookX !== undefined ? state.lookX : (4.0 * (ch.__dir || 1));
    const ly = state.lookY !== undefined ? state.lookY : 0.0;
    ch.__headTurnG.setAttribute('transform', 'translate(' + lx.toFixed(2) + ',' + ly.toFixed(2) + ')');
  }

  if (ch.__cloakG) {
    ch.__cloakG.setAttribute('transform', 'translate(0, -138) rotate(' + state.cloakR.toFixed(2) + ')');
  }

  if (ch.Larm && ch.Lfore && ch.Lhand) {
    ch.Larm.r  = state.lArmR;  ch.Larm.apply();
    ch.Lfore.r = state.lForeR; ch.Lfore.apply();
    ch.Lhand.r = state.lHandR; ch.Lhand.apply();
    if (!ch.__holdsPhoneShowL) applyHandVecDeterministic(ch.Lhand, state.lVec);
  }
  if (ch.Rarm && ch.Rfore && ch.Rhand) {
    ch.Rarm.r  = state.rArmR;  ch.Rarm.apply();
    ch.Rfore.r = state.rForeR; ch.Rfore.apply();
    ch.Rhand.r = state.rHandR; ch.Rhand.apply();
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) applyHandVecDeterministic(ch.Rhand, state.rVec);
  }

  // 6. Rule #7 Consistent Head Scale (`'normal'` 0.255): Lock `ch.faces` to `'normal'` so head scale never pops to `0.270` (`happy`/`poker`/`sad`)!
  const activeExpr = 'normal';
  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === activeExpr ? '1' : '0');
    }
  }
  const blinkCyc = (t + 0.65 + ph * 1.7) % 3.8;
  const canBlink = activeExpr === 'normal' || activeExpr === 'happy' || activeExpr === 'poker';
  const isFullBlink = canBlink && blinkCyc >= 3.60 && blinkCyc <= 3.68;
  const isHalfBlink = canBlink && !isFullBlink && ((blinkCyc >= 3.56 && blinkCyc < 3.60) || (blinkCyc > 3.68 && blinkCyc <= 3.72));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

function animateSceneActor(ch, t, modeOrTimeline = 'presentRight', isSpeaking = false, stageStartT = 0) {
  if (!ch) return;
  if (Array.isArray(modeOrTimeline)) {
    animateLeadPresenter(ch, t, stageStartT, modeOrTimeline, isSpeaking);
  } else {
    animateLeadPresenter(ch, t, stageStartT, [{ t: stageStartT, dur: 0, pose: modeOrTimeline }], isSpeaking);
  }
}

/* ============================================================================
   SELECTIVE POP-UP TOPIC CARD WITH SMOOTH OPTICAL RACK-FOCUS & STEADY LIGHTING
   - Used ONLY at the 3 Major Chapter Transitions (Blok 04, Blok 09, Blok 14)
   - Gentle 0.45s optical rack-focus blur and subtle 0.22 scrim (zero dark flash!)
============================================================================ */
function addTopicPopUpCard(stage, B, enterLt, exitLt, badgeTxt, titleTxt, accentCol = GOLD_ACCENT) {
  const prevDofFn = stage.dofFn;
  stage.dofFn = (t) => {
    const base = typeof prevDofFn === 'function'
      ? prevDofFn(t)
      : { far: 2.25, mid: 0.55, hero: 0.0, bokeh: 8.5 };
    const lt = Math.max(0, t - B);
    const inU  = easeInOutCubic(clamp01((lt - enterLt) / 0.44));
    const outU = easeInOutCubic(clamp01((lt - exitLt) / 0.44));
    const blurU = inU * (1 - outU);
    if (blurU <= 0.001) return base;
    return {
      far:   lerp(base.far !== undefined ? base.far : 2.25, 9.5, blurU),
      mid:   lerp(base.mid !== undefined ? base.mid : 0.55, 7.8, blurU),
      hero:  lerp(base.hero !== undefined ? base.hero : 0.0, 6.5, blurU),
      bokeh: lerp(base.bokeh !== undefined ? base.bokeh : 8.5, 13.0, blurU)
    };
  };

  const popRoot = G({ opacity: '0', 'data-self-tf': '1' }, stage.ui);
  // Soft atmospheric veil (0.22 max opacity so lighting never shifts abruptly!)
  const veil = R(-120, -120, 2160, 1320, 'rgba(8, 15, 36, 0.22)', 0, popRoot);
  const cardWrap = G({ transform: 'translate(960, 520)' }, popRoot);
  const cardG = G({}, cardWrap);

  const initW = Math.max(520, Math.round(titleTxt.length * 19.5 + 96));
  const cardH = 104;

  // Pure Cyan (`TEAL`) background rectangle without stroke, per user feedback
  const bgRect = R(-initW / 2, -cardH / 2, initW, cardH, TEAL, 26, cardG, {
    filter: 'url(#cardShadow)'
  });

  // Poppins SemiBold (600) hook title
  const titleEl = TX(0, 12, titleTxt, 34, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
  let measured = false;

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.95) return;
    if (!measured && titleEl && typeof titleEl.getComputedTextLength === 'function') {
      const tw = titleEl.getComputedTextLength();
      if (tw > 40) {
        const wFit = Math.round(tw + 96);
        bgRect.setAttribute('x', String(-Math.round(wFit / 2)));
        bgRect.setAttribute('width', String(wFit));
        measured = true;
      }
    }
    const lt = t - B;
    const wIn = (lt - enterLt) / 0.46;
    const outU = clamp01((lt - exitLt) / 0.42);
    if (wIn <= 0 || outU >= 1) {
      popRoot.setAttribute('opacity', '0');
      return;
    }
    const opIn = easeInOutCubic(clamp01(wIn / 0.36));
    const op = opIn * (1 - easeInOutCubic(outU));
    popRoot.setAttribute('opacity', op.toFixed(3));
    veil.setAttribute('opacity', (op * 0.85).toFixed(3));

    const pIn = backOutC(clamp01(wIn), 1.28);
    const U = (0.86 + 0.14 * pIn) * (1 - 0.06 * easeInOutCubic(outU));
    const liftY = 20 * (1 - pIn) - 12 * easeInOutCubic(outU);
    cardG.setAttribute('transform', 'translate(0,' + liftY.toFixed(2) + ') scale(' + U.toFixed(4) + ')');
  });

  return popRoot;
}

/* ============================================================================
   6 PENINGKATAN SINEMATIK GROWKAZ STUDIO + IDENTITAS BRAND SOGTM
   1. Directional Rim-Light & Far-Limb Depth Shading (`mkInsightChar` above)
   2. 12-Shot Camera Vocabulary (`drawOtsForegroundSilhouette`, `drawMacroInsertLoupe`)
   3. Signature Freeze-Frame / Time-Stop (`drawTimeStopFreezeFX`)
   4. Dungeon Arcane Blueprint Vision (`drawArcaneBlueprintOverlay`)
   5. Dynamic Cinematic Letterbox Bars (`attachStageLetterbox`)
   6. Word-Synced Glowing Readouts & Dimension Callouts (`drawDimensionCallout`)
============================================================================ */

// Helper 2A: Over-The-Shoulder (OTS) / Foreground Blurred Archway & Torch Silhouette (`stage.fgBokeh`)
function drawOtsForegroundSilhouette(stage, side = 'left', accentCol = GOLD_ACCENT) {
  if (!stage || !stage.fgBokeh) return null;
  const xBase = side === 'left' ? 75 : 1845;
  const dir = side === 'left' ? 1 : -1;
  const g = G({ transform: 'translate(' + xBase + ', 540)', opacity: '0.84' }, stage.fgBokeh);
  // Dark foreground dungeon pillar & shoulder silhouette framing the shot
  PA(
    'M ' + (-95 * dir) + ' -580 L ' + (42 * dir) + ' -580 L ' + (68 * dir) + ' 580 L ' + (-95 * dir) + ' 580 Z',
    '#040711',
    g,
    { stroke: accentCol, 'stroke-width': 2.5, opacity: '0.88' }
  );
  // Warm/Cyan rim halo along the inner foreground edge
  CI(52 * dir, -140, 110, accentCol === TEAL_LIGHT ? 'rgba(92,225,230,0.16)' : 'rgba(255,213,107,0.16)', g);
  return g;
}

// Helper 2B: Cinematic Macro / Insert Focus Loupe (`drawMacroInsertLoupe`)
function drawMacroInsertLoupe(parent, cx, cy, r = 74, tStart = 0, kind = 'gear', accentCol = GOLD_ACCENT) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ') scale(0.01)', opacity: '0', 'data-self-tf': '1' }, parent);
  // Outer glowing brass/cyan macro lens ring
  CI(0, 0, r + 10, 'rgba(92, 225, 230, 0.14)', g);
  CI(0, 0, r, '#0D1D42', g, { stroke: accentCol, 'stroke-width': 5.5, filter: 'url(#cardShadow)' });
  CI(0, 0, r - 9, '#132A5E', g, { stroke: TEAL_LIGHT, 'stroke-width': 2.0, 'stroke-dasharray': '8 6' });

  const innerG = G({}, g);
  if (kind === 'gear') {
    gearShape(innerG, -16, -8, 32, 13, 8, GOLD_ACCENT, '#132A5E');
    gearShape(innerG,  20, 14, 24, 10, 8, TEAL_LIGHT,  '#132A5E');
  } else if (kind === 'keylock') {
    CI(0, 0, 34, '#09142B', innerG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
    R(-28, -6, 44, 12, GOLD_ACCENT, 5, innerG, { stroke: WHITE, 'stroke-width': 2.0 });
    R(  6,  4, 10, 14, MINT_OK, 3, innerG);
  } else if (kind === 'seal') {
    CI(0, 0, 38, CORAL_ALERT, innerG, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
    PA('M -14 2 L -4 12 L 16 -10', 'none', innerG, { stroke: WHITE, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  }
  // Specular lens glint arc
  PA('M ' + (-r * 0.58) + ' ' + (-r * 0.25) + ' A ' + (r * 0.62) + ' ' + (r * 0.62) + ' 0 0 1 ' + (-r * 0.16) + ' ' + (-r * 0.62), 'none', g, {
    stroke: WHITE,
    'stroke-width': 4.0,
    'stroke-linecap': 'round',
    opacity: '0.72'
  });

  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    const u = easeOutBack(clamp01(dt / 0.48));
    const op = clamp01(dt / 0.24);
    const pulse = 1 + 0.025 * Math.sin(dt * 3.2);
    g.setAttribute('opacity', op.toFixed(3));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ') scale(' + (u * pulse).toFixed(3) + ')');
    if (kind === 'gear') {
      innerG.setAttribute('transform', 'rotate(' + ((dt * 38) % 360).toFixed(1) + ')');
    }
  });
  return g;
}

// Helper 3: GrowKaz Signature Freeze-Frame / Time-Stop Moment (`drawTimeStopFreezeFX`)
function drawTimeStopFreezeFX(parent, cx, cy, tStart, tEnd, badgeTxt = 'HOLD // CRITICAL POINT', accentCol = CORAL_ALERT) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')', opacity: '0', 'data-self-tf': '1' }, parent);

  // Expanding concentric time-stop ripple rings (`FX.rings`)
  const ring1 = CI(0, 0, 85,  'none', g, { stroke: TEAL_LIGHT, 'stroke-width': 2.6, 'stroke-dasharray': '14 10' });
  const ring2 = CI(0, 0, 145, 'none', g, { stroke: accentCol,  'stroke-width': 2.2, 'stroke-dasharray': '10 12' });
  const ring3 = CI(0, 0, 205, 'none', g, { stroke: GOLD_ACCENT, 'stroke-width': 1.8, opacity: '0.65' });

  // 10 Suspended Frozen Time-Stop Particles hanging in mid-air around the hazard
  const frozenPts = [
    [-135, -85, 4.5], [-75, -130, 3.5], [65, -125, 4.2], [140, -70, 3.8],
    [-150,  35, 3.6], [155,   42, 4.4], [-85, 115, 3.4], [95,  110, 4.0]
  ].map(([px, py, pr], idx) => CI(px, py, pr, idx % 2 === 0 ? TEAL_LIGHT : GOLD_ACCENT, g, { stroke: WHITE, 'stroke-width': 1.2 }));

  // Compact SOGTM Brand Readout Pill above the Time-Stop ring (Zero Overlap!)
  const badgeG = G({ transform: 'translate(0, -182)' }, g);
  const bw = Math.max(210, Math.round(badgeTxt.length * 12.2 + 44));
  R(-bw / 2, -21, bw, 42, '#0B1633', 21, badgeG, { stroke: accentCol, 'stroke-width': 2.6, filter: 'url(#cardShadow)' });
  CI(-bw / 2 + 22, 0, 6.5, accentCol, badgeG);
  TX(10, 6, badgeTxt, 17, WHITE, badgeG, { weight: 600, 'letter-spacing': '0.065em' });

  ANIM((t) => {
    if (t < tStart || t > tEnd + 0.5) {
      g.setAttribute('opacity', '0');
      return;
    }
    const inU  = clamp01((t - tStart) / 0.35);
    const outU = clamp01((t - tEnd) / 0.42);
    const op = easeOutCubic(inU) * (1 - easeInOutCubic(outU));
    g.setAttribute('opacity', op.toFixed(3));

    const dt = t - tStart;
    const sc1 = 0.88 + 0.16 * easeOutCubic(clamp01(dt / 0.65));
    ring1.setAttribute('transform', 'scale(' + sc1.toFixed(3) + ') rotate(' + (dt * 18).toFixed(1) + ')');
    ring2.setAttribute('transform', 'scale(' + (0.92 + 0.12 * Math.sin(dt * 2.2)).toFixed(3) + ') rotate(' + (-dt * 14).toFixed(1) + ')');
    ring3.setAttribute('transform', 'scale(' + (0.95 + 0.08 * Math.cos(dt * 1.8)).toFixed(3) + ')');
    frozenPts.forEach((pt, idx) => {
      const hover = Math.sin(dt * 1.4 + idx) * 2.2;
      pt.setAttribute('transform', 'translate(0,' + hover.toFixed(1) + ')');
    });
  });
  return g;
}

// Helper 4: Dungeon Arcane Blueprint Vision (`drawArcaneBlueprintOverlay`)
function drawArcaneBlueprintOverlay(parent, cx, cy, w, h, tStart, nodes = [], accentCol = TEAL_LIGHT) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const hw = w / 2;
  const hh = h / 2;

  // Translucent SOGTM Navy-Cyan Blueprint Schematic Backdrop & Grid
  R(-hw, -hh, w, h, 'rgba(11, 25, 58, 0.36)', 22, g, {
    stroke: accentCol,
    'stroke-width': 2.2,
    'stroke-dasharray': '14 8'
  });
  for (let gx = -hw + 80; gx < hw; gx += 80) {
    LN('M ' + gx + ' ' + (-hh + 12) + ' L ' + gx + ' ' + (hh - 12), 'rgba(92, 225, 230, 0.12)', 1.4, g);
  }
  for (let gy = -hh + 70; gy < hh; gy += 70) {
    LN('M ' + (-hw + 12) + ' ' + gy + ' L ' + (hw - 12) + ' ' + gy, 'rgba(92, 225, 230, 0.12)', 1.4, g);
  }
  // Corner architectural calibration crosshairs (`+`)
  [
    [-hw + 24, -hh + 24], [hw - 24, -hh + 24],
    [-hw + 24,  hh - 24], [hw - 24,  hh - 24]
  ].forEach(([kx, ky]) => {
    LN('M ' + (kx - 10) + ' ' + ky + ' L ' + (kx + 10) + ' ' + ky + ' M ' + kx + ' ' + (ky - 10) + ' L ' + kx + ' ' + (ky + 10), GOLD_ACCENT, 2.2, g);
  });

  // Animated Word-Synced Schematic Connector Vectors between nodes
  const segLines = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    const n0 = nodes[i];
    const n1 = nodes[i + 1];
    const ln = PA('M ' + n0.x + ' ' + n0.y + ' L ' + n1.x + ' ' + n1.y, 'none', g, {
      stroke: GOLD_ACCENT,
      'stroke-width': 3.2,
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1',
      pathLength: '1'
    });
    segLines.push({ ln, t0: n1.t || (tStart + 0.5 + i * 0.8) });
  }
  const nodeRings = nodes.map((nd) => {
    const ng = G({ transform: 'translate(' + nd.x + ',' + nd.y + ') scale(0.01)' }, g);
    CI(0, 0, 22, 'rgba(92, 225, 230, 0.20)', ng, { stroke: nd.col || GOLD_ACCENT, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
    return { ng, t0: nd.t || tStart };
  });

  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    g.setAttribute('opacity', clamp01(dt / 0.45).toFixed(3));
    segLines.forEach((sl) => {
      const p = clamp01((t - sl.t0) / 0.55);
      sl.ln.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p)).toFixed(3));
    });
    nodeRings.forEach((nr) => {
      const p = clamp01((t - nr.t0) / 0.42);
      const sc = p <= 0 ? 0.01 : easeOutBack(p);
      nr.ng.setAttribute('transform', 'translate(' + nodes[nodeRings.indexOf(nr)].x + ',' + nodes[nodeRings.indexOf(nr)].y + ') scale(' + sc.toFixed(3) + ')');
    });
  });
  return g;
}

// Helper 6: Word-Synced Glowing Dimension Callout & Readout Badge (`drawDimensionCallout`)
function drawDimensionCallout(parent, x0, x1, y, tStart, labelTxt, col = GOLD_ACCENT) {
  const cx = (x0 + x1) / 2;
  const halfSpan = Math.abs(x1 - x0) / 2;
  const g = G({ transform: 'translate(' + cx + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);

  // Left & Right Dimension Extension Ticks + Animated Measure Line
  LN('M ' + (-halfSpan) + ' -12 L ' + (-halfSpan) + ' 12', col, 3.0, g, { 'stroke-linecap': 'round' });
  LN('M ' + halfSpan + ' -12 L ' + halfSpan + ' 12', col, 3.0, g, { 'stroke-linecap': 'round' });
  const spanLn = PA('M ' + (-halfSpan) + ' 0 L ' + halfSpan + ' 0', 'none', g, {
    stroke: col,
    'stroke-width': 2.8,
    'stroke-dasharray': '10 7'
  });
  PA('M ' + (-halfSpan + 14) + ' -7 L ' + (-halfSpan) + ' 0 L ' + (-halfSpan + 14) + ' 7', 'none', g, { stroke: col, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M ' + (halfSpan - 14) + ' -7 L ' + halfSpan + ' 0 L ' + (halfSpan - 14) + ' 7', 'none', g, { stroke: col, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

  // Center Compact Readout Pill (1-3 words, Poppins SemiBold, positive tracking)
  const pillW = Math.max(170, Math.round(labelTxt.length * 12.6 + 42));
  const badgeG = G({}, g);
  R(-pillW / 2, -20, pillW, 40, '#0C1938', 20, badgeG, { stroke: col, 'stroke-width': 2.5, filter: 'url(#cardShadow)' });
  TX(0, 6, labelTxt, 17, col, badgeG, { weight: 600, 'letter-spacing': '0.065em' });

  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    const u = easeOutBack(clamp01(dt / 0.46));
    const op = clamp01(dt / 0.25);
    g.setAttribute('opacity', op.toFixed(3));
    badgeG.setAttribute('transform', 'scale(' + u.toFixed(3) + ')');
    spanLn.setAttribute('opacity', clamp01(dt / 0.40).toFixed(2));
  });
  return g;
}

// Helper 5: Dynamic Cinematic Letterbox Bars (`attachStageLetterbox`)
function attachStageLetterbox(stage, B, scopeWindows = []) {
  if (!stage || !stage.ui) return null;
  const lbG = G({ 'data-self-tf': '1' }, stage.ui);
  const topBar = R(-120, -40, 2160, 68, '#040711', 0, lbG);
  const botBar = R(-120, 1052, 2160, 68, '#040711', 0, lbG);
  const topLine = LN('M -120 26 L 2040 26', 'rgba(92, 225, 230, 0.28)', 1.5, lbG);
  const botLine = LN('M -120 1054 L 2040 1054', 'rgba(92, 225, 230, 0.28)', 1.5, lbG);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.95) return;
    const lt = t - B;
    let scopeAmt = 0;
    for (let i = 0; i < scopeWindows.length; i++) {
      const w = scopeWindows[i];
      const inU  = easeInOutCubic(clamp01((lt - w.t0) / 0.45));
      const outU = w.t1 ? easeInOutCubic(clamp01((lt - w.t1) / 0.45)) : 0;
      scopeAmt = Math.max(scopeAmt, inU * (1 - outU));
    }
    const barH = lerp(24, 46, scopeAmt);
    topBar.setAttribute('y', (-68 + barH).toFixed(1));
    botBar.setAttribute('y', (1080 - barH).toFixed(1));
    topLine.setAttribute('d', 'M -120 ' + barH.toFixed(1) + ' L 2040 ' + barH.toFixed(1));
    botLine.setAttribute('d', 'M -120 ' + (1080 - barH).toFixed(1) + ' L 2040 ' + (1080 - barH).toFixed(1));
  });
  return lbG;
}

// Helper 7: Purposeful Animated Motion Text Keyword Badge (`drawMotionKeywordBadge`)
// - 100% Zero-Skew Uniform Scale (`scale(U)`) + `backOutC` vertical lift + Typewriter character reveal
// - Positive letter-spacing (`0.055em`) + Poppins SemiBold (600) so letters never touch or overlap
function drawMotionKeywordBadge(parent, x, y, tStart, labelTxt, subTxt = '', accentCol = TEAL_LIGHT) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const innerG = G({}, g);
  const hasSub = !!(subTxt && subTxt.trim().length);
  const mainLen = (labelTxt || '').length;
  const subLen  = hasSub ? subTxt.length : 0;
  const boxW = Math.max(188, Math.round(Math.max(mainLen * 13.0, subLen * 10.6) + 58));
  const boxH = hasSub ? 62 : 42;

  // Translucent dark navy badge pill with glowing accent border & left accent indicator bar
  const bgRect = R(-boxW / 2, -boxH / 2, boxW, boxH, 'rgba(10, 22, 52, 0.92)', boxH / 2, innerG, {
    stroke: accentCol,
    'stroke-width': 2.5,
    filter: 'url(#cardShadow)'
  });
  const dotEl = CI(-boxW / 2 + 22, hasSub ? -8 : 0, 6.5, accentCol, innerG, { stroke: WHITE, 'stroke-width': 1.6 });
  const mainEl = TX(10, hasSub ? -3 : 6, labelTxt, 17, WHITE, innerG, {
    weight: 600,
    'letter-spacing': '0.058em'
  });
  let subEl = null;
  if (hasSub) {
    subEl = TX(6, 18, subTxt, 13, accentCol, innerG, {
      weight: 600,
      'letter-spacing': '0.048em'
    });
  }

  let measured = false;
  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    if (!measured && mainEl && typeof mainEl.getComputedTextLength === 'function') {
      mainEl.textContent = labelTxt;
      const tw1 = mainEl.getComputedTextLength();
      const tw2 = (subEl && typeof subEl.getComputedTextLength === 'function') ? subEl.getComputedTextLength() : 0;
      const tw = Math.max(tw1, tw2);
      if (tw > 20) {
        const wFit = Math.max(188, Math.round(tw + 66));
        bgRect.setAttribute('x', String(-Math.round(wFit / 2)));
        bgRect.setAttribute('width', String(wFit));
        dotEl.setAttribute('cx', String(-Math.round(wFit / 2) + 22));
        measured = true;
      }
    }
    const u = backOutC(clamp01(dt / 0.44), 1.32);
    const op = clamp01(dt / 0.22);
    const sc = 0.84 + 0.16 * u;
    const liftY = (1 - u) * 16;
    g.setAttribute('opacity', op.toFixed(3));
    innerG.setAttribute('transform', 'translate(0,' + liftY.toFixed(1) + ') scale(' + sc.toFixed(3) + ')');

    // Typewriter progressive reveal over `0.38s`
    const charCount = Math.max(1, Math.min(mainLen, Math.ceil((dt / 0.36) * mainLen)));
    mainEl.textContent = dt >= 0.38 ? labelTxt : labelTxt.slice(0, charCount);
  });
  return g;
}

// Helper 8: Real-World CRM & Customer Service Use-Case Visual Card (`drawCrmUseCaseCard`)
// - Renders tangible CRM UI dashboards, SLA bars, Omnichannel data flows, SOP flowcharts,
//   CS Agent training modules, custom code debt warnings, and CX scorecards inside the scene!
function drawCrmUseCaseCard(parent, x, y, wIn, h, tStart, kind, titleTxt = '', accentCol = TEAL_LIGHT) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const innerG = G({}, g);
  const w = Math.max(wIn, Math.round(titleTxt.length * 10.8 + 114));
  const hw = w / 2;
  const hh = h / 2;

  // Glassmorphic CRM Use-Case Frame with top window header bar & 3 status dots
  R(-hw, -hh, w, h, 'rgba(11, 24, 56, 0.92)', 18, innerG, {
    stroke: accentCol,
    'stroke-width': 2.8,
    filter: 'url(#cardShadow)'
  });
  R(-hw + 4, -hh + 4, w - 8, 28, 'rgba(26, 52, 108, 0.85)', 14, innerG);
  CI(-hw + 18, -hh + 18, 4.2, CORAL_ALERT, innerG);
  CI(-hw + 31, -hh + 18, 4.2, GOLD_ACCENT, innerG);
  CI(-hw + 44, -hh + 18, 4.2, MINT_OK, innerG);
  if (titleTxt) {
    TX(22, -hh + 23, titleTxt, 13, accentCol, innerG, { weight: 600, 'letter-spacing': '0.055em' });
  }

  // Use-Case Specific Visual Content inside `y = -hh + 36 .. hh - 10`
  const bodyG = G({ transform: 'translate(0, 14)' }, innerG);
  let animHook = null;

  if (kind === 'gap_sla') {
    // Current vs Target CRM SLA Progress Bars with Red Gap Delta
    TX(-hw + 22, -16, 'TARGET SLA', 12, MINT_OK, bodyG, { anchor: 'start', weight: 600, 'letter-spacing': '0.05em' });
    R(-hw + 22, -8, w - 44, 10, '#162C5E', 5, bodyG);
    R(-hw + 22, -8, (w - 44) * 0.92, 10, MINT_OK, 5, bodyG);
    TX(-hw + 22, 18, 'AKTUAL CRM', 12, CORAL_ALERT, bodyG, { anchor: 'start', weight: 600, 'letter-spacing': '0.05em' });
    R(-hw + 22, 26, w - 44, 10, '#162C5E', 5, bodyG);
    R(-hw + 22, 26, (w - 44) * 0.52, 10, CORAL_ALERT, 5, bodyG);
    // Dashed gap zone
    R(-hw + 22 + (w - 44) * 0.52, 24, (w - 44) * 0.40, 14, 'rgba(255, 100, 115, 0.28)', 4, bodyG, { stroke: CORAL_ALERT, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
  } else if (kind === 'priority_matrix') {
    // 2x2 Impact vs Urgency Priority Matrix with glowing P1 top-right quadrant
    R(-hw + 22, -26, (w - 52) / 2, 26, '#162C5E', 6, bodyG, { stroke: '#33528E', 'stroke-width': 1.5 });
    R(4, -26, (w - 52) / 2, 26, 'rgba(255, 213, 107, 0.28)', 6, bodyG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
    TX(4 + (w - 52) / 4, -8, 'P1 UTAMA', 13, GOLD_ACCENT, bodyG, { weight: 600, 'letter-spacing': '0.05em' });
    R(-hw + 22, 6, (w - 52) / 2, 24, '#13244E', 6, bodyG);
    R(4, 6, (w - 52) / 2, 24, '#162C5E', 6, bodyG);
  } else if (kind === 'zero_roi') {
    // Business Value / Impact Bar Flatlined at 0%
    LN('M ' + (-hw + 24) + ' 20 L ' + (hw - 24) + ' 20', CORAL_ALERT, 3.5, bodyG, { 'stroke-dasharray': '8 5' });
    CI(0, -4, 22, 'rgba(255, 100, 115, 0.22)', bodyG, { stroke: CORAL_ALERT, 'stroke-width': 2.4 });
    TX(0, 3, '0%', 16, CORAL_ALERT, bodyG, { weight: 600 });
  } else if (kind === 'crm_feature_ui') {
    // Modular CRM Dashboard UI with SLA Auto-Routing Module Active
    R(-hw + 20, -24, w - 40, 22, '#16346E', 6, bodyG, { stroke: TEAL_LIGHT, 'stroke-width': 1.8 });
    CI(-hw + 36, -13, 5, MINT_OK, bodyG);
    TX(8, -8, 'MODUL AUTO-SLA: AKTIF', 12, WHITE, bodyG, { weight: 600, 'letter-spacing': '0.05em' });
    R(-hw + 20, 6, (w - 48) / 2, 24, 'rgba(255, 213, 107, 0.24)', 6, bodyG, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
    TX(-hw + 20 + (w - 48) / 4, 22, '+ FITUR BARU', 11, GOLD_ACCENT, bodyG, { weight: 600 });
    R(4, 6, (w - 48) / 2, 24, 'rgba(46, 213, 152, 0.22)', 6, bodyG, { stroke: MINT_OK, 'stroke-width': 1.8 });
    TX(4 + (w - 48) / 4, 22, 'RESPON 2X', 11, MINT_OK, bodyG, { weight: 600 });
  } else if (kind === 'omnichannel_api') {
    // Omnichannel API Sync (WA Chat + Call + Walk-In -> 1 CRM Profile)
    [-68, 0, 68].forEach((nx, ni) => {
      const col = ni === 0 ? TEAL_LIGHT : (ni === 1 ? GOLD_ACCENT : MINT_OK);
      const lbl = ni === 0 ? 'CHAT' : (ni === 1 ? 'VOICE' : 'TATAP');
      R(nx - 28, -26, 56, 22, '#152F66', 6, bodyG, { stroke: col, 'stroke-width': 1.8 });
      TX(nx, -11, lbl, 11, col, bodyG, { weight: 600 });
      LN('M ' + nx + ' -4 L 0 12', col, 2.2, bodyG);
    });
    R(-78, 10, 156, 22, 'rgba(46, 213, 152, 0.25)', 8, bodyG, { stroke: MINT_OK, 'stroke-width': 2.0 });
    TX(0, 25, '1 PROFIL CRM TERPADU', 11, WHITE, bodyG, { weight: 600, 'letter-spacing': '0.05em' });
  } else if (kind === 'sop_flowchart') {
    // 3-Step CS Escalation SOP Workflow
    [-66, 0, 66].forEach((sx, si) => {
      const col = si === 2 ? MINT_OK : TEAL_LIGHT;
      R(sx - 26, -12, 52, 28, '#16336C', 7, bodyG, { stroke: col, 'stroke-width': 2.0 });
      TX(sx, 6, si === 0 ? 'TIKET' : (si === 1 ? 'FILTER' : 'SOLUSI'), 11, WHITE, bodyG, { weight: 600 });
      if (si < 2) LN('M ' + (sx + 28) + ' 2 L ' + (sx + 38) + ' 2', GOLD_ACCENT, 2.5, bodyG);
    });
  } else if (kind === 'agent_training') {
    // CS Agent Skill & Playbook Readiness Bar
    TX(-hw + 22, -8, 'KOMPETENSI TIM CS', 12, GOLD_ACCENT, bodyG, { anchor: 'start', weight: 600 });
    R(-hw + 22, 2, w - 44, 12, '#162C5E', 6, bodyG);
    const fillBar = R(-hw + 22, 2, (w - 44) * 0.94, 12, MINT_OK, 6, bodyG);
    TX(0, 28, 'PLAYBOOK & SIMULASI ✓', 11, WHITE, bodyG, { weight: 600, 'letter-spacing': '0.05em' });
    animHook = (dt) => {
      const p = easeOutCubic(clamp01(dt / 1.1));
      fillBar.setAttribute('width', ((w - 44) * (0.35 + 0.59 * p)).toFixed(1));
    };
  } else if (kind === 'custom_code_debt') {
    // Custom Code Conflict & Bug Debt Console
    R(-hw + 18, -24, w - 36, 54, '#1A1430', 8, bodyG, { stroke: CORAL_ALERT, 'stroke-width': 2.0 });
    LN('M ' + (-hw + 30) + ' -10 L -10 -10 M 10 -10 L ' + (hw - 30) + ' -10', CORAL_ALERT, 3.5, bodyG, { 'stroke-linecap': 'round' });
    LN('M ' + (-hw + 30) + ' 4 L 25 4', GOLD_ACCENT, 3.5, bodyG, { 'stroke-linecap': 'round' });
    TX(0, 22, 'BUG & KONFLIK UPDATE !', 12, CORAL_ALERT, bodyG, { weight: 600, 'letter-spacing': '0.05em' });
  } else if (kind === 'budget_timeline') {
    // Budget Cost & Implementation Timeline Gantt
    TX(-hw + 20, -10, 'BIAYA: SESUAI PAGU ✓', 12, TEAL_LIGHT, bodyG, { anchor: 'start', weight: 600 });
    R(-hw + 20, 2, (w - 40) * 0.45, 10, GOLD_ACCENT, 5, bodyG);
    R(-hw + 20 + (w - 40) * 0.35, 16, (w - 40) * 0.55, 10, MINT_OK, 5, bodyG);
  } else if (kind === 'hr_readiness') {
    // HR Team Capacity & Readiness Scorecard
    TX(0, -6, 'KAPASITAS TIM SDM: SIAP', 12, GOLD_ACCENT, bodyG, { weight: 600 });
    [-48, 0, 48].forEach((px) => {
      CI(px, 16, 11, 'rgba(46, 213, 152, 0.25)', bodyG, { stroke: MINT_OK, 'stroke-width': 2.0 });
      PA('M ' + (px - 4) + ' 16 L ' + (px - 1) + ' 20 L ' + (px + 5) + ' 12', 'none', bodyG, { stroke: WHITE, 'stroke-width': 2.2, 'stroke-linecap': 'round' });
    });
  } else if (kind === 'crm_arch_fit') {
    // CRM Architecture Schema Alignment
    R(-70, -16, 56, 36, '#15346E', 6, bodyG, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
    TX(-42, 6, 'OPSI', 11, TEAL_LIGHT, bodyG, { weight: 600 });
    LN('M -10 2 L 10 2', GOLD_ACCENT, 3.0, bodyG);
    R(14, -16, 62, 36, '#143C68', 6, bodyG, { stroke: MINT_OK, 'stroke-width': 2.0 });
    TX(45, 6, 'CORE CRM', 11, MINT_OK, bodyG, { weight: 600 });
  } else if (kind === 'customer_cx_view') {
    // Customer CSAT 5-Star & Fast Resolution Card
    TX(0, -6, ' ★ ★ ★ ★ ★  CSAT 4.9', 14, GOLD_ACCENT, bodyG, { weight: 600, 'letter-spacing': '0.06em' });
    R(-76, 6, 152, 22, 'rgba(46, 213, 152, 0.25)', 11, bodyG, { stroke: MINT_OK, 'stroke-width': 1.8 });
    TX(0, 21, ' PENGALAMAN MUDAH & CEPAT', 11, WHITE, bodyG, { weight: 600 });
  } else if (kind === 'tech_backend_view') {
    // Narrow Technical Ease Only View (Ignores Customer)
    TX(0, -4, 'SERVER MUDAH DI-DEPLOY', 12, SLATE_LIGHT, bodyG, { weight: 600 });
    TX(0, 18, 'TAPI MENYULITKAN USER ✕', 12, CORAL_ALERT, bodyG, { weight: 600 });
  }

  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    const u = backOutC(clamp01(dt / 0.48), 1.28);
    const op = clamp01(dt / 0.24);
    const sc = 0.85 + 0.15 * u;
    const liftY = (1 - u) * 18;
    g.setAttribute('opacity', op.toFixed(3));
    innerG.setAttribute('transform', 'translate(0,' + liftY.toFixed(1) + ') scale(' + sc.toFixed(3) + ')');
    if (animHook) animHook(dt);
  });
  return g;
}
/* ============================================================================
