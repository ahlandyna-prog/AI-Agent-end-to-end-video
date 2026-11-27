/* ============================================================================
   TC-271 LEVEL 3 KB 2 LU 2 — ANALISIS MANDIRI PERILAKU, KEBUTUHAN, DAN VoC
   AUTONOMOUS CRM INSIGHT COMMAND ROOM · TRIANGULASI 3 BUKTI + REAL CRM UI
   - 18 Blok Utuh (00:00.00 – 02:41.00 = 161.00s, 18 x 15.0s 1:1 Real-Time Slots)
   - Menjawab 4 Pain Point Praktisi Level 3 (Transisi Menuju Pengambilan Keputusan Mandiri):
     1. Mandiri menyimpulkan arti data tanpa menunggu tafsir analis/atasan
     2. Menerjemahkan angka presisi amalgamasi CRM menjadi keputusan layanan nyata
     3. Merajut titik kontak terpisah menjadi satu narasi pengalaman pelanggan koheren
     4. Mematahkan jebakan asumsi klik perilaku dengan Live VoC & menyusun prioritas program interaksi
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
function revealOneByOne(groupEl, t, tStart, spanSec = 1.05, itemDur = 0.44) {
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
    const op = clamp01(dt / 0.24) * ch.__baseOp;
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
   SELF-ANIMATED ICONS & REAL CRM UI HELPERS (data-self-tf="1")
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
    const p = clamp01((t - tStart) / 0.40);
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
    const p1 = clamp01((t - tStart) / 0.22);
    const p2 = clamp01((t - (tStart + 0.12)) / 0.22);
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

function drawKokBisaBubble(parent, x, y, textStr, tailDir = -1, accentCol = GOLD_ACCENT, tStart = 0, subStr = '') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const w = Math.max(142, textStr.length * 13.8 + 56);
  const h = subStr ? 76 : 56;
  CI(tailDir * (w * 0.34), h * 0.56, 8, WHITE, g, { stroke: accentCol, 'stroke-width': 2.4 });
  CI(tailDir * (w * 0.46), h * 0.78, 5, WHITE, g, { stroke: accentCol, 'stroke-width': 2.0 });
  R(-w / 2, -h / 2, w, h, WHITE, 24, g, { stroke: accentCol, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  if (subStr) {
    TX(0, -5, textStr, 18.2, NAVY_DEEP, g, { weight: 700 });
    TX(0, 20, subStr, 14, '#2796A3', g, { weight: 600 });
  } else {
    TX(0, 7, textStr, 19.2, NAVY_DEEP, g, { weight: 700 });
  }
  if (tStart > 0) REV(g, tStart, -tailDir * 14, -14);
  return g;
}

function drawObjectTagPill(parent, x, y, textStr, bgCol = CORAL_ALERT, txtCol = WHITE, tStart = 0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const w = Math.max(138, textStr.length * 11.8 + 46);
  R(-w / 2, -21, w, 42, bgCol, 13, g, { stroke: WHITE, 'stroke-width': 2.2, filter: 'url(#cardShadow)' });
  TX(0, 6, textStr, 16.2, txtCol, g, { weight: 600 });
  if (tStart > 0) REV(g, tStart, 0, 14);
  return g;
}

function drawConcentricSignalEmitter(parent, cx, cy, col, maxR, tStart) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')', 'data-self-tf': '1' }, parent);
  const rings = [0, 1, 2].map(() => CI(0, 0, 10, 'none', g, { stroke: col, 'stroke-width': 2.8, opacity: 0 }));
  ANIM((t) => {
    if (t < tStart) {
      g.setAttribute('opacity', '0');
      return;
    }
    g.setAttribute('opacity', '1');
    const dt = t - tStart;
    rings.forEach((rg, idx) => {
      const cyc = ((dt * 0.72) + idx / 3) % 1;
      const r = 16 + cyc * (maxR - 16);
      const op = Math.sin(cyc * Math.PI) * 0.68;
      rg.setAttribute('r', r.toFixed(1));
      rg.setAttribute('opacity', op.toFixed(3));
    });
  });
  return g;
}

// Domain-Authentic Enterprise CRM Window Frame Shell
function drawCrmWindowShell(parent, x, y, w, h, moduleTitle, accentCol = TEAL_LIGHT, badgeTxt = 'LIVE CRM') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const hw = w / 2, hh = h / 2;
  R(-hw, -hh, w, h, 'rgba(13, 25, 58, 0.94)', 24, g, {
    stroke: accentCol,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  R(-hw + 4, -hh + 4, w - 8, 42, '#162C64', 20, g);
  const compact = w < 340;
  const dotR = compact ? 4.4 : 5.2;
  CI(-hw + (compact ? 20 : 26), -hh + 25, dotR, CORAL_ALERT, g);
  CI(-hw + (compact ? 34 : 43), -hh + 25, dotR, GOLD_ACCENT, g);
  CI(-hw + (compact ? 48 : 60), -hh + 25, dotR, MINT_OK, g);
  const titleFontSz = compact ? 11.5 : 14.5;
  const titleX = compact ? -10 : -16;
  TX(titleX, -hh + 30, moduleTitle, titleFontSz, WHITE, g, { weight: 600, 'letter-spacing': compact ? '0.038em' : '0.068em' });
  const bw = Math.max(compact ? 56 : 92, badgeTxt.length * (compact ? 7.8 : 9.5) + (compact ? 16 : 24));
  R(hw - bw - (compact ? 11 : 14), -hh + 12, bw, 26, accentCol, 13, g);
  TX(hw - bw / 2 - (compact ? 11 : 14), -hh + 29, badgeTxt, compact ? 10.2 : 11.5, NAVY_DEEP, g, { weight: 700, 'letter-spacing': '0.055em' });
  return g;
}

// Centered Optical-Blur Takeaway Overlay (`s.ui`, sharp over softly blurred world!)
function installBlurCenterTakeaway(stage, B, tBlurStart, titleStr, subStr = '', accentCol = MINT_OK) {
  stage.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const bU = easeInOutCubic(clamp01((lt - tBlurStart) / 0.72));
    return {
      far:   lerp(3.2, 14.5, bU),
      mid:   lerp(1.8, 12.2, bU),
      hero:  lerp(0.0, 9.4,  bU),
      bokeh: lerp(9.8, 13.0, bU)
    };
  };
  const priorUiNodes = Array.from(stage.ui.children);
  const scrimG = G({ opacity: 0 }, stage.ui);
  R(-40, -40, 2000, 1160, 'rgba(11, 20, 48, 0.36)', 0, scrimG);

  const cardWrap = G({ transform: 'translate(960, 540)' }, stage.ui);
  const cardG = G({}, cardWrap);
  const hasSub = !!(subStr && String(subStr).trim().length > 0);
  const titleFontSz = hasSub ? 24.5 : 22.5;
  const cw = Math.max(
    700,
    Math.round(titleStr.length * (hasSub ? 17.6 : 16.4) + 250),
    hasSub ? Math.round(subStr.length * 12.8 + 250) : 0
  );
  const ch = hasSub ? 142 : 122;
  R(-cw / 2, -ch / 2, cw, ch, 'rgba(15, 31, 74, 0.96)', 36, cardG, {
    stroke: accentCol,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  CI(-cw / 2 + 64, 0, 32, 'rgba(92,225,230,0.18)', cardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  gearShape(cardG, -cw / 2 + 64, 0, 20, 10.5, 8, accentCol, GOLD_ACCENT);
  if (hasSub) {
    TX(6, -9, titleStr, titleFontSz, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
    TX(6, 28, subStr, 16.5, GOLD_ACCENT, cardG, { weight: 600 });
  } else {
    TX(6, 8, titleStr, titleFontSz, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
  }
  drawAnimCheck(cardG, cw / 2 - 58, 0, B + tBlurStart + 0.52, 22, WHITE, accentCol);
  REV(cardG, B + tBlurStart + 0.16, 0, 20);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = Math.max(0, t - B);
    const op = easeInOutCubic(clamp01((lt - tBlurStart) / 0.55));
    scrimG.setAttribute('opacity', op.toFixed(3));
    priorUiNodes.forEach((nd) => nd.setAttribute('opacity', (1 - op).toFixed(3)));
  });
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
   DETERMINISTIC 5-FINGER HAND & SEAMLESS STROKE-FREE CRM SPECIALIST RIGS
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
  const frontGaze     = !!opts.frontGaze;
  const withTablet    = !!opts.withTablet;
  const withClipboard = !!opts.withClipboard;
  const withPhone     = !!opts.withPhone;
  const withHeadset   = !!opts.withHeadset || role === 'cs_agent';

  const NON_GLASSES_ROLES = new Set(['customer_f', 'customer_m', 'cs_agent', 'staff_manual', 'assumption_exec']);
  const wearingGlasses = opts.glasses !== undefined ? !!opts.glasses : !NON_GLASSES_ROLES.has(role);

  const effFacing = facing === 0 ? 1 : (facing >= 0 ? 1 : -1);
  const MALE_ROLES = new Set(['raka', 'analyst_m', 'customer_m', 'staff_manual', 'assumption_exec']);
  const isMale = MALE_ROLES.has(role);
  const baseRole = isMale ? 'raka' : 'nadia';

  const ch = mkChar(parent, x, y, sc, baseRole, effFacing, 'idle', 'normal', false);
  if (!ch || !ch.root) return ch;
  ch.place.setAttribute('data-is-char', '1');
  ch.place.removeAttribute('filter'); // 0% raster edge shimmer
  if (ch.backHalo) ch.backHalo.setAttribute('data-is-char', '1');
  if (ch.floorShadow) ch.floorShadow.setAttribute('data-is-char', '1');
  ch.customRig = true;
  ch.__role = role;
  ch.__dir = effFacing;

  const torsoEl = ch.torso ? ch.torso.el : null;
  const headTurnG = ch.head && ch.head.el ? ch.head.el.firstChild : null;

  // 100% SEAMLESS STROKE-FREE WARDROBE (Bespoke CRM Specialist Smart-Casual Blazers, Cardigans & Polos — ZERO Lab Coats!)
  const WARDROBE = {
    raka:            { style: 'smart_blazer', front: '#22366E', frontShade: '#1B2B59', rear: '#1A2A57', rearShade: '#142044', sideShade: 'rgba(6,12,34,0.18)', cuff: '#F4F9FD', inner: '#EFF8FB', lapel: '#2D468A', badge: 'CRM', pantsA: '#17224A', pantsB: '#111A3B', shoe: '#0C122A' },
    nadia:           { style: 'cardigan',     front: '#228B99', frontShade: '#1B7783', rear: '#19717C', rearShade: '#135E68', sideShade: 'rgba(8,44,54,0.14)', cuff: '#228B99', inner: '#F9FCFE', pantsA: '#192550', pantsB: '#131C3E', shoe: '#0E1532' },
    analyst_m:       { style: 'polo_pro',     front: '#2B5B9C', frontShade: '#224C84', rear: '#1F467A', rearShade: '#183864', sideShade: 'rgba(8,24,62,0.14)', cuff: '#2B5B9C', inner: '#FFFFFF', collar: '#193566', pantsA: '#1C2854', pantsB: '#151E41', shoe: '#0E1634' },
    cs_agent:        { style: 'polo_pro',     front: '#2596A4', frontShade: '#1E8390', rear: '#1C7C88', rearShade: '#166974', sideShade: 'rgba(9,50,62,0.14)', cuff: '#2596A4', inner: '#FFFFFF', collar: '#173263', pantsA: '#1B2752', pantsB: '#141D40', shoe: '#0F1736' },
    customer_f:      { style: 'cardigan',     front: '#F26B7A', frontShade: '#E25A69', rear: '#DA5463', rearShade: '#C74655', sideShade: 'rgba(110,22,38,0.12)', cuff: '#F26B7A', inner: '#FFF7EB', pantsA: '#243B6B', pantsB: '#1B2E55', shoe: '#172347' },
    customer_m:      { style: 'casual_top',   front: '#F0B352', frontShade: '#E0A342', rear: '#D79A3A', rearShade: '#C48A2D', sideShade: 'rgba(110,66,8,0.12)', cuff: '#F0B352', inner: '#FFFFFF', pantsA: '#233863', pantsB: '#1A2A4D', shoe: '#152040' },
    staff_manual:    { style: 'casual_top',   front: '#5D708A', frontShade: '#4D5F77', rear: '#485970', rearShade: '#3B4A5E', sideShade: 'rgba(14,22,38,0.16)', cuff: '#5D708A', inner: '#E8EEF5', pantsA: '#1E2846', pantsB: '#171F38', shoe: '#0E1428' },
    assumption_exec: { style: 'exec_suit',    front: '#3A2463', frontShade: '#2F1D52', rear: '#281847', rearShade: '#1E1138', sideShade: 'rgba(8,6,24,0.20)',   cuff: '#F3F8FC', inner: '#FFFFFF', tie: CORAL_ALERT, lapel: '#4B317D', pantsA: '#231742', pantsB: '#180F30', shoe: '#0D0920' }
  };
  const wd = WARDROBE[role] || WARDROBE.raka;

  // 1. Seamless Trousers & Shoes (ZERO strokes)
  [ch.Lthigh, ch.Rthigh, ch.Lshin, ch.Rshin].forEach((legPart, idx) => {
    if (legPart && legPart.el) {
      const pCol = idx % 2 === 0 ? wd.pantsA : wd.pantsB;
      legPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        p.setAttribute('fill', pCol);
        p.removeAttribute('stroke');
        p.removeAttribute('stroke-width');
      });
    }
  });
  [ch.Lfoot, ch.Rfoot].forEach((ft) => {
    if (ft && ft.el) {
      ft.el.querySelectorAll('path').forEach((p) => {
        p.setAttribute('fill', wd.shoe);
        p.removeAttribute('stroke');
      });
    }
  });

  // 2. 100% Seamless One-Piece Sleeves (ZERO stroke, ZERO shoulder/elbow joint seam!)
  [ch.Rarm, ch.Larm].forEach((armPart, idx) => {
    if (armPart && armPart.el) {
      armPart.el.removeAttribute('filter');
      const armCol = idx === 0 ? wd.rear : wd.front;
      const shadeCol = idx === 0 ? wd.rearShade : wd.frontShade;
      armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (armPart === ch.Rarm && ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p)) return;
        if (armPart === ch.Larm && ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) return;
        p.setAttribute('fill', armCol);
        p.removeAttribute('stroke');
        p.removeAttribute('stroke-width');
      });
      const uShade = PA('M -17.3 18 C -12.6 24 -12.6 46 -17.1 51 Z', shadeCol, armPart.el);
      if (armPart.el.firstChild) armPart.el.insertBefore(uShade, armPart.el.childNodes[2] || null);
    }
  });
  [ch.Rfore, ch.Lfore].forEach((forePart, idx) => {
    if (forePart && forePart.el) {
      const shadeCol = idx === 0 ? wd.rearShade : wd.frontShade;
      const hNode = idx === 0 ? (ch.Rhand && ch.Rhand.el) : (ch.Lhand && ch.Lhand.el);
      const sleeveShadeG = G({}, forePart.el);
      if (hNode && hNode.parentNode === forePart.el) {
        forePart.el.insertBefore(sleeveShadeG, hNode);
      }
      PA('M -16.2 15 C -11.6 21 -11.0 41 -13.6 48 Z', shadeCol, sleeveShadeG);
      if (wd.style === 'smart_blazer' || wd.style === 'exec_suit') {
        PA('M -13.4 51 C -5 54 5 54 13.4 51 L 13.1 55.2 C 5 57.5 -5 57.5 -13.1 55.2 Z', wd.cuff, sleeveShadeG);
      }
      EL(0, 56.0, 10.8, 2.5, 'rgba(12,26,58,0.12)', sleeveShadeG);
    }
  });

  // 3. Seamless One-Piece Natural Garment Torso (ZERO box strokes!)
  if (torsoEl) {
    Array.from(torsoEl.children).forEach((child) => {
      const tag = child.tagName ? child.tagName.toLowerCase() : '';
      if (tag === 'path' || tag === 'circle' || tag === 'rect') {
        child.setAttribute('opacity', '0');
        child.removeAttribute('stroke');
      }
    });

    const outfitG = G({}, torsoEl);
    if (ch.Larm && ch.Larm.el && ch.Larm.el.parentNode === torsoEl) {
      torsoEl.insertBefore(outfitG, ch.Larm.el);
    }

    if (wd.style === 'smart_blazer') {
      // Bespoke Smart-Casual Open Blazer for Lead CRM Specialist Raka (Open-collar shirt + cyan accent pin, ZERO stroke!)
      EL(0, 24, 62, 9, 'rgba(6,12,34,0.20)', outfitG);
      // Crisp sky-ivory open-collar shirt underneath
      PA('M -26 -144 L 26 -144 L 24 16 L -24 16 Z', wd.inner, outfitG);
      PA('M -18 -144 L 0 -116 L 18 -144 Z', '#D6EEF6', outfitG);
      LN('M 0 -116 L 0 14', 'rgba(25,65,105,0.16)', 2.0, outfitG);
      CI(0, -96, 2.1, '#9AB8CE', outfitG);
      CI(0, -72, 2.1, '#9AB8CE', outfitG);
      CI(0, -48, 2.1, '#9AB8CE', outfitG);
      // Soft inner shadow cast by blazer edges
      PA('M -22 -138 L -14 -138 L -13 15 L -22 15 Z', 'rgba(7,15,40,0.18)', outfitG);
      PA('M 14 -138 L 22 -138 L 22 15 L 13 15 Z', 'rgba(7,15,40,0.18)', outfitG);
      // Left & Right Tailored Smart-Blazer Panels
      PA('M -19 -144 L -47 -144 C -59 -136 -64 -96 -70 -36 L -73 17 C -73 24 -66 27 -56 27 L -19 27 C -15 27 -14 22 -14 15 L -14 -72 Z', wd.front, outfitG);
      PA('M 19 -144 L 47 -144 C 59 -136 64 -96 70 -36 L 73 17 C 73 24 66 27 56 27 L 19 27 C 15 27 14 22 14 15 L 14 -72 Z', wd.front, outfitG);
      PA('M -62 -98 C -66 -68 -69 -32 -73 17 C -73 24 -66 27 -57 27 L -51 27 C -58 17 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      // Soft Notched Lapels + Cyan Pocket Handkerchief & Gold CRM Pin
      PA('M -19 -142 L -40 -108 L -28 -99 L -34 -84 L -14 -56 Z', 'rgba(5,10,28,0.20)', outfitG);
      PA('M 19 -142 L 40 -108 L 28 -99 L 34 -84 L 14 -56 Z', 'rgba(5,10,28,0.20)', outfitG);
      PA('M -19 -144 L -38 -110 L -27 -101 L -32 -86 L -14 -58 Z', wd.lapel, outfitG);
      PA('M 19 -144 L 38 -110 L 27 -101 L 32 -86 L 14 -58 Z', wd.lapel, outfitG);
      CI(-25, -104, 3.6, GOLD_ACCENT, outfitG);
      PA('M 25 -95 L 43 -95 L 39 -103 L 29 -100 Z', TEAL_LIGHT, outfitG);
      R(23, -95, 22, 4.5, 'rgba(8,16,42,0.22)', 2, outfitG);
      EL(-42, -88, 10.5, 25, 'rgba(5,10,28,0.18)', outfitG);

    } else if (wd.style === 'exec_suit') {
      EL(0, 23, 61, 9, 'rgba(6,12,34,0.20)', outfitG);
      PA('M -47 -144 C -59 -136 -64 -96 -70 -38 L -73 14 C -73 22 -66 25 -56 25 L -6 25 C -2 25 -1 20 -1 12 L 1 12 C 1 20 2 25 6 25 L 56 25 C 66 25 73 22 73 14 L 70 -38 C 64 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -62 -98 C -66 -68 -69 -32 -73 14 C -73 22 -66 25 -57 25 L -51 25 C -58 16 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      PA('M -23 -144 L 0 -72 L 23 -144 Z', wd.inner, outfitG);
      PA('M -5 -135 L 5 -135 L 8 -82 L 0 -71 L -8 -82 Z', wd.tie, outfitG);
      PA('M -23 -144 L -40 -111 L -28 -102 L -33 -88 L 0 -72 Z', wd.lapel, outfitG);
      PA('M 23 -144 L 40 -111 L 28 -102 L 33 -88 L 0 -72 Z', wd.lapel, outfitG);
      EL(-42, -88, 10.5, 25, 'rgba(5,10,28,0.18)', outfitG);

    } else if (wd.style === 'cardigan') {
      EL(0, 18, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -24 -144 L 24 -144 L 22 14 L -22 14 Z', wd.inner, outfitG);
      PA('M -19 -144 C -10 -126 10 -126 19 -144 Z', 'rgba(20,30,65,0.11)', outfitG);
      PA('M -20 -138 L -13 -138 L -12 14 L -20 14 Z', 'rgba(18,30,48,0.12)', outfitG);
      PA('M 13 -138 L 20 -138 L 20 14 L 12 14 Z', 'rgba(18,30,48,0.12)', outfitG);
      PA('M -18 -144 L -47 -144 C -59 -136 -63 -96 -69 -38 L -73 12 C -73 19 -66 22 -54 22 L -20 22 C -15 22 -14 18 -14 11 L -14 -82 Z', wd.front, outfitG);
      PA('M 18 -144 L 47 -144 C 59 -136 63 -96 69 -38 L 73 12 C 73 19 66 22 54 22 L 20 22 C 15 22 14 18 14 11 L 14 -82 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -32 -73 12 C -73 19 -66 22 -57 22 L -51 22 C -57 14 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);

    } else if (wd.style === 'polo_pro') {
      EL(0, 14, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -47 -144 C -59 -136 -63 -96 -69 -42 L -74 8 C -36 18 36 18 74 8 L 69 -42 C 63 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -36 -74 8 C -64 11 -56 12 -52 12 C -58 0 -58 -42 -54 -94 Z', wd.sideShade, outfitG);
      R(-4.2, -136, 8.4, 40, wd.collar, 4.2, outfitG);
      CI(0, -118, 2.0, WHITE, outfitG);
      CI(0, -104, 2.0, WHITE, outfitG);
      PA('M -20 -144 L -29 -128 L -12 -123 L -2 -137 Z', wd.collar, outfitG);
      PA('M 20 -144 L 29 -128 L 12 -123 L 2 -137 Z', wd.collar, outfitG);
      CI(25, -102, 3.8, GOLD_ACCENT, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);

    } else {
      EL(0, 14, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -47 -144 C -59 -136 -63 -96 -69 -42 L -74 8 C -36 18 36 18 74 8 L 69 -42 C 63 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -36 -74 8 C -64 11 -56 12 -52 12 C -58 0 -58 -42 -54 -94 Z', wd.sideShade, outfitG);
      PA('M -18 -144 C -9 -128 9 -128 18 -144 Z', wd.inner, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);
    }
  }

  // 4A & 4B. NATURAL & REALISTIC UPRIGHT SMARTPHONE GRIP RIG (3-Layer Wrist/Palm Cradle + Upright UI Screen + Anatomical Thumb & 4 Wrapping Fingers)
  function prepUpwardPhoneForearm(armPart, forePart, handPart) {
    // Remove downward-arm underside dark shade strip on upward-bent phone forearm & ensure crisp tailored sleeve cuff
    if (forePart && forePart.el) {
      forePart.el.querySelectorAll('path, ellipse').forEach((el) => {
        if (handPart && handPart.el && handPart.el.contains(el)) return;
        const fl = el.getAttribute('fill') || '';
        if (fl === wd.frontShade || fl === wd.rearShade || fl.indexOf('rgba(12,26,58') === 0) {
          el.setAttribute('opacity', '0');
        }
      });
      if (wd.style === 'cardigan' && handPart && handPart.el && handPart.el.parentNode === forePart.el) {
        const cuffEl = PA('M -13.4 51 C -5 54 5 54 13.4 51 L 13.1 55.2 C 5 57.5 -5 57.5 -13.1 55.2 Z', wd.cuff || '#F9FCFE', forePart.el);
        forePart.el.insertBefore(cuffEl, handPart.el);
      }
    }
    if (armPart && armPart.el) {
      armPart.el.querySelectorAll('path').forEach((el) => {
        if (forePart && forePart.el && forePart.el.contains(el)) return;
        const fl = el.getAttribute('fill') || '';
        if (fl === wd.frontShade || fl === wd.rearShade) el.setAttribute('opacity', '0');
      });
    }
  }

  function attachNaturalSmartphoneGrip(handEl, sideSign, modeType = 'crm_ui') {
    // Hide default downward-hanging palm & finger rig so fingers never protrude upside-down when forearm bends upward
    Array.from(handEl.children).forEach((child) => child.setAttribute('display', 'none'));

    // Anatomical check:
    // - Screen-Left (`sideSign = -1`, `ch.Lhand`) is the character's RIGHT hand showing screen forward -> Thumb on outer Left (`-1`), 4 fingers wrap inner Right (`+1`)!
    // - Screen-Right (`sideSign = +1`, `ch.Rhand`) is the character's LEFT hand showing screen forward -> Thumb on outer Right (`+1`), 4 fingers wrap inner Left (`-1`)!
    const thumbSide = sideSign;
    const fingerSide = -sideSign;
    const tiltDeg = modeType === 'clipboard' ? (sideSign * 3.5) : (modeType === 'customer_chat' ? -6.5 : (sideSign * 4.0));
    const showG = G({ transform: 'rotate(' + tiltDeg + ')' }, handEl);
    const cx = sideSign * 4.5;

    // Layer 1 (Behind & Below Device): Seamless `#FDFEFE` Studio Wrist & Cupped Lower Palm Heel emerging from sleeve cuff `(0,0)`
    CI(0, 2, 11.8, '#FDFEFE', showG);
    PA(
      'M ' + (-11.5 + sideSign * 1.5) + ' 8 C ' + (-15 + sideSign * 2) + ' -2 ' + (-15 + cx * 0.5) + ' -18 ' + (cx - 12) + ' -28 L ' +
      (cx + 12) + ' -28 C ' + (15 + cx * 0.5) + ' -18 ' + (15 + sideSign * 2) + ' -2 ' + (11.5 + sideSign * 1.5) + ' 8 Z',
      '#FDFEFE',
      showG
    );
    // Subtle palm-cup crease right below the phone's bottom bezel
    PA(
      'M ' + (cx - 8) + ' -1.5 Q ' + cx + ' 2.8 ' + (cx + 8) + ' -1.5',
      'none',
      showG,
      { stroke: '#C6D6E6', 'stroke-width': 1.7, 'stroke-linecap': 'round' }
    );

    // Layer 2 (Middle): Upright Portrait Smartphone / Clipboard resting naturally in the cupped palm (`y = -90 .. -5`)
    const halfW = modeType === 'clipboard' ? 25 : 23.5;
    if (modeType === 'clipboard') {
      R(cx - 25, -18, 50, 16, 'rgba(10, 22, 54, 0.16)', 7, showG);
      R(cx - 25, -88, 50, 83, '#C8925A', 8.5, showG);
      R(cx - 20.5, -79, 41, 67, WHITE, 4.5, showG);
      R(cx - 11.5, -91, 23, 8.5, '#8FA2B2', 3.5, showG);
      R(cx - 14.5, -67, 25, 5.2, TEAL, 2.6, showG);
      R(cx - 14.5, -56, 29, 4.2, '#95A6B8', 2.1, showG);
      PA('M ' + (cx - 13.5) + ' -25 L ' + (cx - 3.5) + ' -36 L ' + (cx + 6) + ' -29 L ' + (cx + 15.5) + ' -42', 'none', showG, {
        stroke: MINT_OK,
        'stroke-width': 2.6,
        'stroke-linecap': 'round'
      });
    } else {
      // Soft palm contact shadow behind lower phone chassis
      R(cx - 23.5, -18, 47, 16, 'rgba(10, 22, 54, 0.18)', 8, showG);
      // Sleek Upright Smartphone Chassis (`47 x 85`, crisp portrait proportion!)
      R(cx - 23.5, -90, 47, 85, '#0E193B', 10.5, showG, { stroke: TEAL_LIGHT, 'stroke-width': 2.1 });
      // Upright High-Contrast OLED Screen (`39 x 72`)
      R(cx - 19.5, -83.5, 39, 72, '#162F6A', 7.2, showG);
      // Top Dynamic Island / Speaker Pill
      R(cx - 6.8, -80.2, 13.6, 2.8, '#09112B', 1.4, showG);

      if (modeType === 'customer_chat') {
        // Upright Customer WhatsApp / CRM Live Chat UI
        R(cx - 16, -74, 32, 7.2, MINT_OK, 3.6, showG);
        R(cx - 15.5, -62, 22, 8.2, '#234999', 4.1, showG);
        R(cx - 5.5, -50, 21, 8.2, GOLD_ACCENT, 4.1, showG);
        R(cx - 15.5, -38, 24, 8.2, TEAL_LIGHT, 4.1, showG);
        R(cx - 15.5, -25, 31, 6.0, '#0F214F', 3.0, showG);
      } else {
        // Upright Mobile CRM Analytics UI (Presented clearly to viewer!)
        R(cx - 16, -74, 32, 7.4, TEAL, 3.7, showG);
        CI(cx + 11.5, -70.3, 2.0, MINT_OK, showG);
        // Mini KPI Trend Sparkline Card
        R(cx - 16, -63, 32, 16, '#1F418B', 4.2, showG);
        PA(
          'M ' + (cx - 11.8) + ' -52 L ' + (cx - 4.0) + ' -57.8 L ' + (cx + 3.4) + ' -54.2 L ' + (cx + 11.8) + ' -60',
          'none',
          showG,
          { stroke: GOLD_ACCENT, 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
        );
        // 3 Upright Vertical Analytics Bars on clean baseline
        R(cx - 13.5, -34, 7.0, 15.0, TEAL_LIGHT, 2.2, showG);
        R(cx - 3.5,  -41.5, 7.0, 22.5, MINT_OK, 2.2, showG);
        R(cx + 6.5,  -37.5, 7.0, 18.5, GOLD_ACCENT, 2.2, showG);
      }
      // Upright Bottom Home Indicator Pill
      R(cx - 7.5, -15.2, 15, 2.1, 'rgba(255,255,255,0.58)', 1.05, showG);
    }

    // Layer 3 (Above Phone Bezel — Rule 6): Continuous Anatomical Studio Thumb (`thumbSide`) + 4 Wrapping Side Fingers (`fingerSide`)
    // 3A. Continuous Thenar Base + Curved `#FDFEFE` Thumb hooking naturally onto the lower-outer bezel (`y = +4 -> -34`)
    PA(
      'M ' + (cx + thumbSide * 8) + ' 1.5 C ' + (cx + thumbSide * (halfW + 4.8)) + ' -5 ' +
      (cx + thumbSide * (halfW + 5.2)) + ' -24 ' + (cx + thumbSide * (halfW - 3.8)) + ' -33 C ' +
      (cx + thumbSide * (halfW - 8.2)) + ' -34.5 ' + (cx + thumbSide * (halfW - 9.4)) + ' -26.5 ' +
      (cx + thumbSide * (halfW - 5.6)) + ' -18.5 Z',
      'rgba(10, 22, 54, 0.22)',
      showG
    );
    PA(
      'M ' + (cx + thumbSide * 5.5) + ' 4.5 C ' + (cx + thumbSide * (halfW + 4.8)) + ' -2.5 ' +
      (cx + thumbSide * (halfW + 5.4)) + ' -23.5 ' + (cx + thumbSide * (halfW - 3.8)) + ' -32.5 C ' +
      (cx + thumbSide * (halfW - 8.4)) + ' -34.2 ' + (cx + thumbSide * (halfW - 9.6)) + ' -26.5 ' +
      (cx + thumbSide * (halfW - 5.8)) + ' -18.5 C ' + (cx + thumbSide * (halfW - 4.2)) + ' -11.5 ' +
      (cx + thumbSide * 10.5) + ' -5.0 ' + (cx + thumbSide * 3.0) + ' 4.5 Z',
      '#FDFEFE',
      showG,
      { stroke: '#C6D6E6', 'stroke-width': 1.15 }
    );

    // 3B. 4 Neatly Stacked Rounded `#FDFEFE` Studio Fingertips wrapping around the opposite side bezel (`y = -60 .. -26`)
    [[-59, 9.2], [-48.5, 9.8], [-38, 9.4], [-27.5, 8.2]].forEach(([fy, fw]) => {
      const fx = fingerSide < 0 ? (cx - halfW - 3.0) : (cx + halfW - fw + 3.0);
      const fRot = (fingerSide < 0 ? 7 : -7);
      const fCx = fx + fw * 0.5;
      R(fx + (fingerSide < 0 ? 1.3 : -1.3), fy - 2.2, fw, 6.4, 'rgba(10, 22, 54, 0.22)', 3.2, showG, {
        transform: 'rotate(' + fRot + ' ' + fCx.toFixed(1) + ' ' + fy.toFixed(1) + ')'
      });
      R(fx, fy - 3.1, fw, 6.2, '#FDFEFE', 3.1, showG, {
        stroke: '#C6D6E6',
        'stroke-width': 1.05,
        transform: 'rotate(' + fRot + ' ' + fCx.toFixed(1) + ' ' + fy.toFixed(1) + ')'
      });
    });
  }

  if (withTablet || withClipboard) {
    const modeType = withClipboard ? 'clipboard' : 'crm_ui';
    if (effFacing >= 0 && ch.Lhand && ch.Lhand.el) {
      // Character on Left facing Right: outer Left-screen arm bends naturally at elbow showing upright Smartphone UI!
      prepUpwardPhoneForearm(ch.Larm, ch.Lfore, ch.Lhand);
      attachNaturalSmartphoneGrip(ch.Lhand.el, -1, modeType);
      ch.__holdsPhoneShowL = true;
    } else if (effFacing < 0 && ch.Rhand && ch.Rhand.el) {
      // Character on Right facing Left: outer Right-screen arm bends naturally at elbow showing upright Smartphone UI, freeing Larm to gesture Left!
      if (torsoEl && ch.Rarm && ch.Rarm.el && ch.head && ch.head.el) {
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      }
      prepUpwardPhoneForearm(ch.Rarm, ch.Rfore, ch.Rhand);
      attachNaturalSmartphoneGrip(ch.Rhand.el, 1, modeType);
      ch.__holdsPhoneShowR = true;
    }
  }

  if (withPhone && ch.Rhand && ch.Rhand.el) {
    if (torsoEl && ch.Rarm && ch.Rarm.el && ch.head && ch.head.el) {
      // Layer order front-to-back: Head -> Larm (anatomical RIGHT arm tapping ON TOP) -> Rarm (anatomical LEFT arm holding phone) -> Torso
      torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      if (ch.Larm && ch.Larm.el) {
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
      }
    }
    prepUpwardPhoneForearm(ch.Rarm, ch.Rfore, ch.Rhand);
    if (ch.Larm && ch.Lfore) {
      prepUpwardPhoneForearm(ch.Larm, ch.Lfore, null);
    }
    attachNaturalSmartphoneGrip(ch.Rhand.el, 1, 'customer_chat');
    ch.__holdsPhoneR = true;
  }

  // 4C. ANATOMICAL SEATED ERGONOMIC OFFICE CHAIR & SEATED LEGS RIG (`opts.seated: true`)
  if (opts.seated && ch.root && ch.root.el) {
    ch.__isSeated = true;
    const rootEl = ch.root.el;
    const dir = effFacing >= 0 ? 1 : -1;
    if (ch.Lthigh && ch.Lthigh.el) ch.Lthigh.el.setAttribute('display', 'none');
    if (ch.Rthigh && ch.Rthigh.el) ch.Rthigh.el.setAttribute('display', 'none');

    // Insert Chair Backrest/Base + Seated Horizontal-Thigh & Vertical-Shin Legs behind Torso
    const seatRigG = G({}, rootEl);
    if (torsoEl && torsoEl.parentNode === rootEl) {
      rootEl.insertBefore(seatRigG, torsoEl);
    }

    const chairAccent = opts.chairAccent || TEAL_LIGHT;
    // Floor contact shadow & 5-star ergonomic swivel chair caster base (`y = 0` is exact floor!)
    EL(4 * dir, 4, 92, 13, 'rgba(8, 16, 42, 0.22)', seatRigG);
    R(-18 * dir - 7, -110, 14, 98, '#536A86', 5, seatRigG);
    PA(
      'M ' + (-18 * dir - 54) + ' -10 L ' + (-18 * dir) + ' -18 L ' + (-18 * dir + 54) + ' -10',
      'none',
      seatRigG,
      { stroke: '#6E87A4', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
    );
    [-52, 0, 52].forEach((wx) => {
      CI(-18 * dir + wx, -5, 7.2, '#1A274D', seatRigG, { stroke: '#8AA3BE', 'stroke-width': 2.2 });
    });

    // Ergonomic Curved Lumbar Backrest & Support Frame behind character's back
    PA(
      'M ' + (-16 * dir) + ' -112 C ' + (-58 * dir) + ' -112 ' + (-66 * dir) + ' -148 ' + (-62 * dir) + ' -226',
      'none',
      seatRigG,
      { stroke: '#4A617D', 'stroke-width': 10, 'stroke-linecap': 'round' }
    );
    R(dir > 0 ? -80 : 30, -256, 50, 118, '#172959', 22, seatRigG, { stroke: chairAccent, 'stroke-width': 2.6 });
    R(dir > 0 ? -70 : 36, -238, 34, 82, '#213976', 14, seatRigG);

    // Far Seated Leg (`wd.pantsB` — horizontal thigh forward + 90-deg knee + vertical shin + flat shoe on floor)
    const farKneeX = 76 * dir;
    PA(
      'M ' + (-8 * dir) + ' -140 L ' + farKneeX + ' -132 C ' + (farKneeX + 20 * dir) + ' -131 ' +
      (farKneeX + 20 * dir) + ' -95 ' + farKneeX + ' -95 L ' + (-8 * dir) + ' -98 Z',
      wd.pantsB,
      seatRigG
    );
    CI(farKneeX, -113, 20, wd.pantsB, seatRigG);
    R(farKneeX - 20, -113, 40, 99, wd.pantsB, 16, seatRigG);
    PA(
      'M ' + (farKneeX - 22 * dir) + ' -18 L ' + (farKneeX + 34 * dir) + ' -14 C ' +
      (farKneeX + 44 * dir) + ' -12 ' + (farKneeX + 42 * dir) + ' 4 ' + (farKneeX + 24 * dir) + ' 4 L ' +
      (farKneeX - 22 * dir) + ' 4 Z',
      wd.shoe,
      seatRigG
    );

    // Cushioned Ergonomic Chair Seat Pad (`y = -114.. -94`)
    R(-58, -114, 112, 20, '#162856', 10, seatRigG, { stroke: chairAccent, 'stroke-width': 2.2 });

    // Near Seated Leg (`wd.pantsA` — slightly closer for rich 2.5D seated depth!)
    const nearKneeX = 62 * dir;
    PA(
      'M ' + (-18 * dir) + ' -136 L ' + nearKneeX + ' -126 C ' + (nearKneeX + 22 * dir) + ' -125 ' +
      (nearKneeX + 22 * dir) + ' -88 ' + nearKneeX + ' -88 L ' + (-18 * dir) + ' -92 Z',
      wd.pantsA,
      seatRigG
    );
    CI(nearKneeX, -107, 21, wd.pantsA, seatRigG);
    R(nearKneeX - 21, -107, 42, 95, wd.pantsA, 17, seatRigG);
    PA(
      'M ' + (nearKneeX - 22 * dir) + ' -16 L ' + (nearKneeX + 36 * dir) + ' -12 C ' +
      (nearKneeX + 46 * dir) + ' -10 ' + (nearKneeX + 44 * dir) + ' 6 ' + (nearKneeX + 26 * dir) + ' 6 L ' +
      (nearKneeX - 22 * dir) + ' 6 Z',
      wd.shoe,
      seatRigG
    );
  }

  // 5. Directional 3/4 Gaze (`opts.gazeTarget`: 'right_monitor' | 'left_audience'), Glasses, Headset, & 60Hz Lip-Sync
  if (headTurnG) {
    const gazeTarget = opts.gazeTarget || null;
    const gDir = gazeTarget === 'right_monitor' ? 1 : (gazeTarget === 'left_audience' ? -1 : 0);
    const gazeGy = gazeTarget === 'right_monitor' ? -2.6 : (gazeTarget === 'left_audience' ? 0.4 : 0);

    if (frontGaze) {
      headTurnG.setAttribute('transform', 'translate(0, 0)');
    } else if (gDir !== 0) {
      headTurnG.setAttribute('transform', 'translate(' + (gDir * 9.5).toFixed(1) + ', ' + (gazeTarget === 'right_monitor' ? '-2.2' : '0') + ')');
      // Mask default centered eyes & brows inside pure #FDFEFE face zone (y = -76..-39, 100% below hair bangs y <= -83.6)
      const gazePatchG = G({}, headTurnG);
      if (ch.lidHalfG && ch.lidHalfG.parentNode === headTurnG) {
        headTurnG.insertBefore(gazePatchG, ch.lidHalfG);
      }
      R(-42, -76.5, 84, 38.5, '#FDFEFE', 10, gazePatchG);

      const eyeLX  = gDir > 0 ? -9.5  : -36.5;
      const eyeRX  = gDir > 0 ?  36.5 :   9.5;
      const rxL    = gDir > 0 ?   7.4 :   5.7;
      const rxR    = gDir > 0 ?   5.7 :   7.4;
      const eyeCY  = -53.1 + gazeGy;
      const browY0 = -68.6 + gazeGy;
      const browYP = -75.2 + gazeGy;

      EL(eyeLX, eyeCY, rxL, 10.9, NAVY, gazePatchG);
      EL(eyeRX, eyeCY, rxR, 10.7, NAVY, gazePatchG);
      PA('M ' + (eyeLX - 11.0) + ' ' + browY0.toFixed(1) + ' Q ' + eyeLX + ' ' + browYP.toFixed(1) + ' ' + (eyeLX + 10.0) + ' ' + (browY0 + 0.6).toFixed(1), 'none', gazePatchG, {
        stroke: NAVY,
        'stroke-width': 3.3,
        'stroke-linecap': 'round'
      });
      PA('M ' + (eyeRX - 9.5) + ' ' + (browY0 + 0.6).toFixed(1) + ' Q ' + eyeRX + ' ' + browYP.toFixed(1) + ' ' + (eyeRX + 10.5) + ' ' + browY0.toFixed(1), 'none', gazePatchG, {
        stroke: NAVY,
        'stroke-width': 3.3,
        'stroke-linecap': 'round'
      });

      // Align 2-stage blinking eyelids cleanly to the 3/4-turned eye positions
      if (ch.lidHalfG) {
        while (ch.lidHalfG.firstChild) ch.lidHalfG.removeChild(ch.lidHalfG.firstChild);
        PA('M ' + (eyeLX - 10) + ' ' + (eyeCY - 2) + ' Q ' + eyeLX + ' ' + (eyeCY - 13) + ' ' + (eyeLX + 10) + ' ' + (eyeCY - 2) + ' Z', '#FDFEFE', ch.lidHalfG);
        PA('M ' + (eyeRX - 10) + ' ' + (eyeCY - 2) + ' Q ' + eyeRX + ' ' + (eyeCY - 13) + ' ' + (eyeRX + 10) + ' ' + (eyeCY - 2) + ' Z', '#FDFEFE', ch.lidHalfG);
        PA('M ' + (eyeLX - 9.5) + ' ' + (eyeCY - 2) + ' Q ' + eyeLX + ' ' + (eyeCY + 1) + ' ' + (eyeLX + 9.5) + ' ' + (eyeCY - 2), 'none', ch.lidHalfG, { stroke: NAVY, 'stroke-width': 3.3, 'stroke-linecap': 'round' });
        PA('M ' + (eyeRX - 9.5) + ' ' + (eyeCY - 2) + ' Q ' + eyeRX + ' ' + (eyeCY + 1) + ' ' + (eyeRX + 9.5) + ' ' + (eyeCY - 2), 'none', ch.lidHalfG, { stroke: NAVY, 'stroke-width': 3.3, 'stroke-linecap': 'round' });
      }
      if (ch.lidG) {
        while (ch.lidG.firstChild) ch.lidG.removeChild(ch.lidG.firstChild);
        EL(eyeLX, eyeCY, rxL + 3.2, 12.8, '#FDFEFE', ch.lidG);
        EL(eyeRX, eyeCY, rxR + 3.2, 12.8, '#FDFEFE', ch.lidG);
        LN('M ' + (eyeLX - 9.5) + ' ' + eyeCY.toFixed(1) + ' L ' + (eyeLX + 9.5) + ' ' + eyeCY.toFixed(1), NAVY, 3.6, ch.lidG);
        LN('M ' + (eyeRX - 9.5) + ' ' + eyeCY.toFixed(1) + ' L ' + (eyeRX + 9.5) + ' ' + eyeCY.toFixed(1), NAVY, 3.6, ch.lidG);
      }
    }

    if (wearingGlasses) {
      const glG = G({}, headTurnG);
      const frameCol = role === 'raka' ? '#2796A3' : '#364B88';
      if (gDir > 0) {
        const gy = -64 + gazeGy;
        R(-23.5, gy, 27.5, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(23.5, gy, 24.0, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M 4 ' + (gy + 9) + ' L 23.5 ' + (gy + 9), frameCol, 2.2, glG);
        LN('M -23.5 ' + (gy + 8) + ' L -55 ' + (gy + 10.5), frameCol, 2.2, glG);
      } else if (gDir < 0) {
        const gy = -64 + gazeGy;
        R(-47.5, gy, 24.0, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(-4.0, gy, 27.5, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M -23.5 ' + (gy + 9) + ' L -4.0 ' + (gy + 9), frameCol, 2.2, glG);
        LN('M 23.5 ' + (gy + 8) + ' L 55 ' + (gy + 10.5), frameCol, 2.2, glG);
      } else {
        R(-42, -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(14,  -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M -14 -55 L 14 -55', frameCol, 2.2, glG);
        LN('M -42 -56 L -47 -54', frameCol, 2.0, glG);
        LN('M 42 -56 L 47 -54', frameCol, 2.0, glG);
      }
    }
    if (withHeadset) {
      const hsG = G({}, headTurnG);
      if (isMale) {
        PA('M -84 -56 C -88 -124 -58 -173 0 -173 C 58 -173 88 -124 84 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 7.5, 'stroke-linecap': 'round' });
        PA('M -84 -56 C -88 -124 -58 -173 0 -173 C 58 -173 88 -124 84 -56', 'none', hsG, { stroke: '#E4F9FC', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
        PA('M -26 -172 Q 0 -176 26 -172', 'none', hsG, { stroke: TEAL, 'stroke-width': 9.0, 'stroke-linecap': 'round' });
        R(-86, -73, 10, 34, TEAL_LIGHT, 5, hsG);
        R(-94, -76, 15, 40, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
        R(76,  -73, 10, 34, TEAL_LIGHT, 5, hsG);
        R(79,  -76, 15, 40, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
        PA('M -86 -38 C -78 -8 -44 -14 -14 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.4, 'stroke-linecap': 'round' });
        R(-20, -27, 13, 9, MINT_OK, 4.5, hsG, { stroke: WHITE, 'stroke-width': 1.6 });
      } else {
        PA('M -110 -56 C -115 -136 -78 -193 -5 -193 C 68 -193 105 -136 99 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 8.2, 'stroke-linecap': 'round' });
        PA('M -110 -56 C -115 -136 -78 -193 -5 -193 C 68 -193 105 -136 99 -56', 'none', hsG, { stroke: '#E4F9FC', 'stroke-width': 3.8, 'stroke-linecap': 'round' });
        PA('M -34 -191 Q -5 -196 24 -191', 'none', hsG, { stroke: TEAL, 'stroke-width': 9.8, 'stroke-linecap': 'round' });
        R(-111, -73, 11, 35, TEAL_LIGHT, 5.5, hsG);
        R(-120, -77, 16, 43, '#132552', 8, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
        R(91, -73, 10, 35, TEAL_LIGHT, 5, hsG);
        R(95, -77, 15, 43, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
        if (gDir > 0) {
          PA('M 91 -36 C 78 -5 42 -13 15 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.6, 'stroke-linecap': 'round' });
          R(9, -27, 13.5, 9.4, MINT_OK, 4.7, hsG, { stroke: WHITE, 'stroke-width': 1.7 });
        } else {
          PA('M -111 -36 C -98 -3 -54 -12 -15 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.6, 'stroke-linecap': 'round' });
          R(-21, -27, 13.5, 9.4, MINT_OK, 4.7, hsG, { stroke: WHITE, 'stroke-width': 1.7 });
        }
      }
    }

    const mouthDx = gDir * 13.5;
    const mouthDy = -27 + gazeGy * 0.45;
    const mouthG = G({ transform: 'translate(' + mouthDx.toFixed(1) + ', ' + mouthDy.toFixed(1) + ')' }, headTurnG);
    const smilePath = PA('M -8 -1 Q 0 5 8 -1', 'none', mouthG, {
      stroke: NAVY,
      'stroke-width': 2.8,
      'stroke-linecap': 'round'
    });
    const talkMouth = EL(0, 1, 7.2, 4.4, NAVY, mouthG, { opacity: 0 });
    const talkTongue = EL(0, 3.1, 4.3, 1.9, CORAL_ALERT, mouthG, { opacity: 0 });
    ch.__mouth = { smilePath, talkMouth, talkTongue };
  }

  return ch;
}

/* ============================================================================
   STANDALONE BIOMECHANICAL POSE ANIMATORS (100% DETERMINISTIC, ZERO SNAP/JITTER)
============================================================================ */
function evalStandingPresenterPose(ch, poseName, t) {
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const d = ch.__dir || 1;
  const breath = Math.sin((t + ph) * 1.65);
  const breathLag = Math.sin((t + ph - 0.22) * 1.65);
  const sway = Math.cos((t + ph) * 1.02);

  const baseHipY = ch.__isSeated ? -122 : -192;
  let torsoTy = baseHipY - breath * 0.95;
  let torsoR  = sway * 0.48;
  let headTx  = 0;
  let headTy  = -142 - breathLag * 0.50;
  let headR   = sway * 0.78 - breathLag * 0.40;

  let lArmR  = ch.__isSeated ? (-30 * d + breath * 0.50) : (18 + breath * 0.70);
  let lForeR = ch.__isSeated ? (-68 * d - breath * 0.65) : (-28 - breath * 0.85);
  let lHandR = ch.__isSeated ? (4 * d) : 6;
  let lVec   = HAND_VECS.relaxed;

  let rArmR  = ch.__isSeated ? (-34 * d - breath * 0.50) : (-18 - breath * 0.70);
  let rForeR = ch.__isSeated ? (-62 * d + breath * 0.65) : (28 + breath * 0.85);
  let rHandR = ch.__isSeated ? (2 * d) : -6;
  let rVec   = HAND_VECS.relaxed;

  if (ch.__holdsPhoneShowL) {
    lArmR  = 18 + breath * 0.60;
    lForeR = 94 + breath * 0.80;
    lHandR = -(torsoR + lArmR + lForeR);
  }
  if (ch.__holdsPhoneShowR) {
    rArmR  = -18 - breath * 0.60;
    rForeR = -94 - breath * 0.80;
    rHandR = -(torsoR + rArmR + rForeR);
  }
  if (ch.__holdsPhoneR) {
    rArmR  = -22 + breath * 0.50;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
  }

  if (poseName === 'presentRight') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = 1.8 + breath * 0.42;
    headTx = 1.2;
    headR  = 1.8 + gl * 0.95;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -56 + g * 2.2;
      rForeR = -32 + gl * 2.8;
      rHandR = -8 + gl * 2.1;
      rVec   = HAND_VECS.openPalm;
    }
  } else if (poseName === 'pointRight' || poseName === 'pointR') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    torsoR = 2.1 + breath * 0.38;
    headTx = 1.5;
    headR  = 2.3 + gl * 0.85;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -70 + g * 1.6;
      rForeR = -18 + gl * 2.2;
      rHandR = -4 + gl * 1.6;
      rVec   = HAND_VECS.point;
    }
  } else if (poseName === 'presentLeft') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -1.8 - breath * 0.42;
    headTx = -1.2;
    headR  = -1.8 - gl * 0.95;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 56 - g * 2.2;
      lForeR = 32 - gl * 2.8;
      lHandR = 8 - gl * 2.1;
      lVec   = HAND_VECS.openPalm;
    }
  } else if (poseName === 'pointLeft' || poseName === 'pointL') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    torsoR = -2.1 - breath * 0.38;
    headTx = -1.5;
    headR  = -2.3 - gl * 0.85;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 70 - g * 1.6;
      lForeR = 18 - gl * 2.2;
      lHandR = 4 - gl * 1.6;
      lVec   = HAND_VECS.point;
    }
  } else if (poseName === 'presentBoth') {
    const g = Math.sin((t + ph) * 1.70);
    const gl = Math.sin((t + ph - 0.18) * 1.70);
    torsoR = sway * 0.42;
    headR  = gl * 0.85;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -52 + g * 2.0;
      rForeR = -34 + gl * 2.6;
      rHandR = -8;
      rVec   = HAND_VECS.openPalm;
    }
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 52 - g * 2.0;
      lForeR = 34 - gl * 2.6;
      lHandR = 8;
      lVec   = HAND_VECS.openPalm;
    }
  } else if (poseName === 'typing' || poseName === 'typingSeated') {
    // Silky-smooth ergonomic typing motion (gentle human rhythm, ZERO rapid jitter!)
    const tap1 = Math.sin((t + ph) * 4.4);
    const tap2 = Math.cos((t + ph + 0.5) * 4.8);
    const scan = Math.sin((t + ph) * 1.35);
    torsoR = 2.2 * d + breath * 0.45;
    headTx = 1.4 * d;
    headR  = 3.4 * d + scan * 0.95;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = (-36 + breath * 0.45) * d;
      rForeR = (-64 + tap1 * 2.8) * d;
      rHandR = (tap1 * 3.0) * d;
      rVec   = HAND_VECS.point;
    }
    if (!ch.__holdsPhoneShowL) {
      lArmR  = (-32 - breath * 0.40) * d;
      lForeR = (-70 + tap2 * 2.8) * d;
      lHandR = (tap2 * 3.0) * d;
      lVec   = HAND_VECS.point;
    }
  } else if (poseName === 'idleWaitSeated') {
    // Passive waiting posture (hands resting idly on lap/desk, calm slow glance)
    const drift = Math.sin((t + ph) * 1.15);
    torsoR = -1.2 * d + breath * 0.35;
    headR  = -2.4 * d + drift * 1.1;
    rArmR  = (-16 + breath * 0.35) * d;
    rForeR = (-54 + drift * 1.2) * d;
    rHandR = 2 * d;
    lArmR  = (-8 - breath * 0.35) * d;
    lForeR = (-62 - drift * 1.2) * d;
    lHandR = 4 * d;
    lVec   = HAND_VECS.relaxed;
    rVec   = HAND_VECS.relaxed;
  } else if (poseName === 'usePhone') {
    // Left arm (`Rarm`) steadily holds upright smartphone; Right arm (`Larm`, layered ON TOP!) smoothly taps screen
    const tap = Math.sin((t + ph) * 3.5);
    const tapLag = Math.sin((t + ph - 0.14) * 3.5);
    torsoR = 1.8 + breath * 0.45;
    headTx = 1.2;
    headR  = 3.8 + Math.sin((t + ph) * 1.55) * 0.90;
    rArmR  = -22 + breath * 0.45;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
    lArmR  = -38 + tap * 1.3;
    lForeR = -58 + tapLag * 3.2;
    lHandR = -6 + tapLag * 2.5;
    lVec   = HAND_VECS.point;
  } else if (poseName === 'confused') {
    // Smooth puzzled chin/head ponder (gentle 2.1 rad/s sway, never jerky!)
    const scr = Math.sin((t + ph) * 2.1);
    const scrLag = Math.sin((t + ph - 0.16) * 2.1);
    torsoR = -1.6 + breath * 0.55;
    headR  = -4.8 + scr * 1.35;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -126 + scr * 1.8;
      rForeR = -102 + scrLag * 3.2;
      rHandR = 6;
      rVec   = HAND_VECS.point;
    }
  } else if (poseName === 'ponderChin') {
    const g = Math.sin((t + ph) * 1.5);
    torsoR = -1.2 + breath * 0.4;
    headR  = -2.8 + g * 0.8;
    rArmR  = -26;
    rForeR = -118 + g * 1.6;
    rHandR = 8;
    rVec   = HAND_VECS.point;
  } else if (poseName === 'confidentChest') {
    const g = Math.sin((t + ph) * 1.6);
    torsoR = 0.8;
    headR  = 1.1;
    rArmR  = -28;
    rForeR = -104 + g * 1.4;
    rHandR = 4;
    rVec   = HAND_VECS.openPalm;
  } else if (poseName === 'wave') {
    const wv = Math.sin((t + ph) * 3.4);
    const wvLag = Math.sin((t + ph - 0.15) * 3.4);
    torsoR = 1.4 * d + breath * 0.42;
    headTx = 1.0 * d;
    headR  = 1.6 * d + wvLag * 0.95;
    if (ch.__holdsPhoneR || ch.__holdsPhoneShowR) {
      // Right-hand phone holder waves warmly with free Left arm (`Larm`)!
      lArmR  = 96 - wv * 5.2;
      lForeR = 26 - wvLag * 7.8;
      lHandR = -wvLag * 4.5;
      lVec   = HAND_VECS.wave;
    } else {
      rArmR  = -96 + wv * 5.2;
      rForeR = -26 + wvLag * 7.8;
      rHandR = wvLag * 4.5;
      rVec   = HAND_VECS.wave;
    }
  } else if (poseName === 'boardroomOpen') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -1.2 + breath * 0.40;
    headTx = -1.6;
    headR  = -1.5 + gl * 0.85;
    lArmR  = 34 - g * 1.8;
    lForeR = 26 - gl * 2.2;
    lHandR = 8;
    lVec   = HAND_VECS.openPalm;
    rArmR  = -42 + g * 1.8;
    rForeR = -22 + gl * 2.2;
    rHandR = -6;
    rVec   = HAND_VECS.openPalm;
  } else if (poseName === 'boardroomPointMonitor') {
    const g = Math.sin((t + ph) * 1.85);
    const gl = Math.sin((t + ph - 0.18) * 1.85);
    torsoR = 0.8 + breath * 0.40;
    headTx = -1.2;
    headR  = -0.8 + gl * 0.85;
    lArmR  = 28 - g * 1.5;
    lForeR = 24 - gl * 2.0;
    lHandR = 6;
    lVec   = HAND_VECS.openPalm;
    rArmR  = -64 + g * 1.8;
    rForeR = -18 + gl * 2.4;
    rHandR = -4;
    rVec   = HAND_VECS.point;
  } else if (poseName === 'boardroomPresentBoth') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -0.6 + sway * 0.40;
    headTx = -1.4;
    headR  = -1.2 + gl * 0.85;
    lArmR  = 36 - g * 1.8;
    lForeR = 28 - gl * 2.2;
    lHandR = 8;
    lVec   = HAND_VECS.openPalm;
    rArmR  = -54 + g * 2.0;
    rForeR = -24 + gl * 2.4;
    rHandR = -8;
    rVec   = HAND_VECS.openPalm;
  }

  return { torsoTy, torsoR, headTx, headTy, headR, lArmR, lForeR, lHandR, lVec, rArmR, rForeR, rHandR, rVec };
}

function blendStandingPoseStates(A, B, t0, dur, t) {
  const safeDur = Math.max(0.12, dur || 0.90);
  const uBody = easeInOutCubic(clamp01((t - t0) / (safeDur * 0.88)));
  const uFore = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.06)) / (safeDur * 0.88)));
  const uHand = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.12)) / (safeDur * 0.88)));
  return {
    torsoTy: lerp(A.torsoTy, B.torsoTy, uBody),
    torsoR:  lerp(A.torsoR,  B.torsoR,  uBody),
    headTx:  lerp(A.headTx,  B.headTx,  uBody),
    headTy:  lerp(A.headTy,  B.headTy,  uBody),
    headR:   lerp(A.headR,   B.headR,   uBody),
    lArmR:   lerp(A.lArmR,   B.lArmR,   uBody),
    lForeR:  lerp(A.lForeR,  B.lForeR,  uFore),
    lHandR:  lerp(A.lHandR,  B.lHandR,  uHand),
    lVec:    lerpHandVec(A.lVec, B.lVec, uHand),
    rArmR:   lerp(A.rArmR,   B.rArmR,   uBody),
    rForeR:  lerp(A.rForeR,  B.rForeR,  uFore),
    rHandR:  lerp(A.rHandR,  B.rHandR,  uHand),
    rVec:    lerpHandVec(A.rVec, B.rVec, uHand)
  };
}

function animateLeadPresenter(ch, t, stageStartT, poseTimeline, isSpeaking = false) {
  if (!ch || !ch.root || !ch.torso || !ch.head) return;
  ch.root.x = 0; ch.root.y = 0; ch.root.apply();
  if (!ch.__isSeated && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    ch.Lthigh.r = -2.5; ch.Lthigh.apply();
    ch.Rthigh.r =  2.5; ch.Rthigh.apply();
    ch.Lshin.r  =  1.5; ch.Lshin.apply();
    ch.Rshin.r  = -1.5; ch.Rshin.apply();
    ch.Lfoot.r  =  0;   ch.Lfoot.apply();
    ch.Rfoot.r  =  0;   ch.Rfoot.apply();
  }

  const list = (poseTimeline && poseTimeline.length) ? poseTimeline : [{ t: stageStartT, dur: 0, pose: 'calmFront' }];
  let state = evalStandingPresenterPose(ch, list[0].pose, t);
  for (let i = 1; i < list.length; i++) {
    const seg = list[i];
    if (t <= seg.t) break;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    const dur = Math.max(0.12, seg.dur || 0.90);
    state = t >= seg.t + dur ? target : blendStandingPoseStates(state, target, seg.t, dur, t);
  }

  ch.torso.tx = 0; ch.torso.ty = state.torsoTy; ch.torso.r = state.torsoR; ch.torso.apply();
  ch.head.tx  = state.headTx; ch.head.ty = state.headTy; ch.head.r = state.headR; ch.head.apply();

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

  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const blinkCyc = (t + 0.65 + ph * 1.7) % 4.0;
  const isFullBlink = blinkCyc >= 3.80 && blinkCyc <= 3.88;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.76 && blinkCyc < 3.80) || (blinkCyc > 3.88 && blinkCyc <= 3.92));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// Backwards-compatible alias that routes through the 100% smooth deterministic rig (zero 1-frame pose snaps!)
function animateSceneActor(ch, t, modeOrTimeline = 'presentRight', isSpeaking = false, stageStartT = 0) {
  if (!ch) return;
  if (Array.isArray(modeOrTimeline)) {
    animateLeadPresenter(ch, t, stageStartT, modeOrTimeline, isSpeaking);
  } else {
    animateLeadPresenter(ch, t, stageStartT, [{ t: stageStartT, dur: 0, pose: modeOrTimeline }], isSpeaking);
  }
}

/* ============================================================================
   BESPOKE WORLD: AUTONOMOUS CRM SOLUTION & RECOMMENDATION HUB ROOM (TH01..TH07)
   - Architectural Twilight Skyline Windows + Warm Walnut Acoustic Slat Pillars
   - Rear Omnichannel Customer Pulse Wall & Seated Live CRM Analysts (100% Smooth Motion!)
============================================================================ */
function populateInsightFgBokeh(stage, variant = 'command') {
  if (!stage || !stage.fgBokeh) return;
  const { fgBokeh } = stage;
  fgBokeh.setAttribute('filter', 'url(#dofBokeh)');
  fgBokeh.setAttribute('opacity', variant === 'command' ? '0.72' : '0.58');
  R(-95, 968, 240, 140, '#09122A', 28, fgBokeh, { opacity: 0.42 });
  R(1775, 968, 240, 140, '#09122A', 28, fgBokeh, { opacity: 0.42 });
  [
    { x: 64,   y: 120, rx: 46, ry: 54, col: TEAL_LIGHT,  op: 0.25 },
    { x: 1856, y: 128, rx: 50, ry: 58, col: GOLD_ACCENT, op: 0.22 },
    { x: 56,   y: 882, rx: 52, ry: 62, col: TEAL,        op: 0.24 },
    { x: 1864, y: 868, rx: 50, ry: 60, col: MINT_OK,     op: 0.22 }
  ].forEach((o) => EL(o.x, o.y, o.rx, o.ry, o.col, fgBokeh, { opacity: o.op }));
}

function drawOfficePlant(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  EL(0, 48, 34, 8, 'rgba(12,24,56,0.14)', g);
  PA('M -26 4 L 26 4 L 20 46 C 10 50 -10 50 -20 46 Z', '#D98E5F', g);
  R(-29, -2, 58, 9, '#E6A073', 4.5, g);
  PA('M 0 2 C -34 -22 -42 -66 -16 -84 C 0 -64 4 -24 0 2 Z', '#268C7E', g);
  PA('M 0 2 C 36 -24 44 -68 18 -86 C 2 -66 -2 -24 0 2 Z', '#2EAD99', g);
  PA('M 0 4 C -14 -36 -10 -86 2 -104 C 14 -84 12 -36 0 4 Z', '#38C6AD', g);
  return g;
}

function drawWorkstationDesk(parent, x, y, w = 270, opts = {}) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const monDir = opts.monDir || 1;
  const monCol = opts.monCol || TEAL_LIGHT;
  const monScreen = opts.monScreen || '#152B61';
  const deskH = opts.deskH || 148;
  const hw = w / 2;
  EL(0, deskH, hw * 0.96, 11, 'rgba(10,20,48,0.16)', g);
  R(-hw + 16, 18, 16, deskH - 18, '#6F88A2', 4, g);
  R(hw - 32,  18, 16, deskH - 18, '#6F88A2', 4, g);
  R(-hw + 24, 22, w - 48, Math.min(86, deskH - 52), opts.deskBody || '#213263', 10, g);
  R(-hw, 0, w, 20, opts.deskTop || OAK_WARM, 8, g);
  if (!opts.noMonitor) {
    const mx = monDir * (hw * 0.34);
    const mg = G({ transform: 'translate(' + mx.toFixed(1) + ', 0)' }, g);
    R(-24, -8, 48, 8, '#87A2BC', 4, mg);
    R(-6, -28, 12, 22, '#738FA9', 3, mg);
    R(-70, -120, 140, 96, '#101A3B', 12, mg, { stroke: monCol, 'stroke-width': 2.8 });
    R(-62, -112, 124, 78, monScreen, 8, mg);
    R(-48, -98, 62, 11, monCol, 4, mg);
    R(-48, -80, 94, 9, 'rgba(255,255,255,0.78)', 3, mg);
    R(-48, -64, 74, 9, MINT_OK, 3, mg);
    // Tactile keyboard aligned right under the seated character's hands
    R(mx - monDir * 76 - 30, -6, 60, 6, '#9BB4CA', 3, g);
  }
  return g;
}

// Synchronized Seated Character + Ergonomic Swivel Chair + Open-Knee-Well Desk & Monitor Unit
function mkSeatedWorkstationActor(parent, seatX, floorY, sc, role, facing = 1, opts = {}) {
  const dir = facing >= 0 ? 1 : -1;
  const unitG = G({ 'data-is-char': '1' }, parent);
  const ch = mkInsightChar(unitG, seatX, floorY, sc, role, facing, Object.assign({}, opts, {
    seated: true,
    chairAccent: opts.monCol || TEAL_LIGHT
  }));
  const deskW = opts.deskW || Math.round(256 * sc);
  const deskH = Math.round(166 * sc);
  const deskX = seatX + dir * Math.round(118 * sc);
  const deskTopY = floorY - deskH;
  const deskG = drawWorkstationDesk(unitG, deskX, deskTopY, deskW, {
    monDir: dir,
    monCol: opts.monCol || TEAL_LIGHT,
    monScreen: opts.monScreen || '#152B61',
    deskBody: opts.deskBody || '#1D3060',
    deskTop: opts.deskTop || OAK_WARM,
    deskH,
    noMonitor: !!opts.noMonitor
  });
  return { unitG, ch, deskG, deskX, deskTopY };
}

function buildInsightCommandRoom(stage, opts = {}) {
  const { bgFar, bgMid, hero } = stage;
  const B = opts.B || 0;
  const focusTopic = opts.topic || 'tri_stream';

  // 1. FAR PLANE: Twilight Enterprise Architecture + Walnut Slat Accent Pillars + Panoramic Skyline Windows
  R(-700, -360, 3320, 1140, '#101A3D', 0, bgFar);
  R(-700, -360, 3320, 210,  '#172654', 0, bgFar);

  // Warm walnut architectural acoustic slat pillars flanking the panoramic glass
  [-160, 560, 1160, 1790].forEach((px) => {
    R(px, 110, 86, 565, '#1D294D', 6, bgFar);
    for (let sx = px + 10; sx <= px + 74; sx += 16) {
      R(sx, 118, 6, 548, '#8D6240', 2, bgFar, { opacity: 0.55 });
    }
  });

  // Panoramic Twilight City-Skyline Windows & Wall-Mounted Customer Pulse Boards
  [
    { x: -40,  type: 'skyline' },
    { x: 675,  type: 'pulse_wall' },
    { x: 1275, type: 'skyline' }
  ].forEach((win) => {
    if (win.type === 'skyline') {
      R(win.x, 145, 480, 280, '#15295A', 16, bgFar, { stroke: 'rgba(130,190,230,0.34)', 'stroke-width': 2.6 });
      // Subtle twilight skyline silhouettes + warm glowing office lights
      [34, 118, 210, 312, 396].forEach((bx, bi) => {
        const bh = 110 + (bi % 3) * 44;
        R(win.x + bx, 420 - bh, 64, bh, '#0D1B40', 4, bgFar);
        R(win.x + bx + 12, 434 - bh, 14, 6, GOLD_ACCENT, 2, bgFar, { opacity: 0.45 });
        R(win.x + bx + 34, 452 - bh, 14, 6, TEAL_LIGHT, 2, bgFar, { opacity: 0.45 });
      });
    } else {
      // Center Rear Omnichannel Customer Pulse Wall
      const pw = G({ transform: 'translate(' + win.x + ', 145)' }, bgFar);
      R(0, 0, 455, 275, '#0C1636', 16, pw, { stroke: 'rgba(92,225,230,0.38)', 'stroke-width': 2.6 });
      R(18, 16, 419, 32, '#162A60', 8, pw);
      TX(227, 37, 'CRM CUSTOMER INSIGHT COMMAND', 12, TEAL_LIGHT, pw, { weight: 600, 'letter-spacing': '0.068em' });
      // 3 Mini telemetry tiles on wall: Behavior, Journey, VoC
      [
        { x: 24,  col: TEAL_LIGHT,  t: 'BEHAVIOR' },
        { x: 164, col: GOLD_ACCENT, t: 'JOURNEY' },
        { x: 304, col: MINT_OK,     t: 'LIVE VoC' }
      ].forEach((tl) => {
        R(tl.x, 62, 126, 92, '#132452', 10, pw, { stroke: tl.col, 'stroke-width': 1.6 });
        TX(tl.x + 63, 84, tl.t, 10.5, tl.col, pw, { weight: 700, 'letter-spacing': '0.065em' });
        PA('M ' + (tl.x + 16) + ' 132 L ' + (tl.x + 48) + ' 110 L ' + (tl.x + 80) + ' 122 L ' + (tl.x + 110) + ' 98', 'none', pw, {
          stroke: tl.col, 'stroke-width': 2.6, 'stroke-linecap': 'round'
        });
      });
      R(24, 168, 406, 86, '#11204A', 10, pw);
      LN('M 54 212 L 154 212 L 254 212 L 374 212', TEAL_LIGHT, 2.4, pw, { opacity: 0.65 });
      [54, 154, 254, 374].forEach((nx, ni) => CI(nx, 212, 8, ni === 2 ? CORAL_ALERT : MINT_OK, pw));
    }
  });

  // 2. MIDGROUND PLANE: Warm Slate-Navy Command Floor, Volumetric Lamps, & Curved Oak-Glass CRM Console
  R(-700, 682, 3320, 560, '#0B132E', 0, bgMid);
  R(-700, 682, 3320, 7, GOLD_ACCENT, 0, bgMid, { opacity: 0.58 });
  for (let fx = -360; fx <= 2280; fx += 240) {
    LN('M 960 682 L ' + fx + ' 1080', TEAL_LIGHT, 1.3, bgMid, { opacity: 0.09 });
  }

  [290, 880, 1460].forEach((lx, li) => {
    R(lx - 115, 22, 230, 15, '#192B60', 7.5, bgMid, { stroke: li === 1 ? GOLD_ACCENT : TEAL_LIGHT, 'stroke-width': 1.8 });
    R(lx - 94, 34, 188, 5, '#FFF9E6', 2.5, bgMid);
    drawVolumetricSpotlight(bgMid, lx, 40, lx, 695, 165, 430, li === 1 ? 'rgba(255,213,107,0.08)' : 'rgba(92,225,230,0.08)');
  });

  // Background CRM Team Seated Smoothly at Curved Oak-and-Midnight Insight Console (`x = 660..1090`)
  const bgCrewG = G({ 'data-is-char': '1' }, bgMid);
  const bgNadia = mkInsightChar(bgCrewG, 765, 696, 0.80, 'nadia', 1, {
    withTablet: !opts.teamWaveAfter,
    seated: true,
    chairAccent: TEAL_LIGHT
  });
  const bgAgent = mkInsightChar(bgCrewG, 995, 696, 0.80, opts.teamWaveAfter ? 'customer_f' : 'cs_agent', -1, {
    withHeadset: !opts.teamWaveAfter,
    seated: true,
    chairAccent: MINT_OK
  });

  const rearConsole = G({ transform: 'translate(880, 566)' }, bgCrewG);
  R(-235, 0, 470, 134, '#172859', 16, rearConsole, { stroke: 'rgba(92,225,230,0.45)', 'stroke-width': 2.4 });
  R(-248, -10, 496, 16, OAK_WARM, 7, rearConsole);
  R(-192, 28, 384, 72, '#0E1B40', 10, rearConsole, { stroke: 'rgba(255,213,107,0.38)', 'stroke-width': 1.6 });

  // Contextual Console Screen on Rear Table matching the TH topic
  const conG = G({}, rearConsole);
  if (focusTopic === 'journey') {
    [-110, -36, 38, 112].forEach((jx, ji) => {
      CI(jx, -36, 13, ji === 2 ? CORAL_ALERT : TEAL_LIGHT, conG);
      if (ji < 3) LN('M ' + (jx + 14) + ' -36 L ' + (jx + 60) + ' -36', WHITE, 2.2, conG);
    });
  } else if (focusTopic === 'voc') {
    for (let bi = -110; bi <= 110; bi += 22) {
      const bh = 16 + (Math.abs(bi) % 3) * 14;
      R(bi - 5, -20 - bh, 10, bh, bi % 44 === 0 ? GOLD_ACCENT : MINT_OK, 4, conG);
    }
  } else {
    R(-125, -66, 110, 54, '#10224E', 9, conG, { stroke: TEAL_LIGHT, 'stroke-width': 2 });
    R(15, -66, 110, 54, '#10224E', 9, conG, { stroke: GOLD_ACCENT, 'stroke-width': 2 });
    CI(-70, -39, 14, TEAL_LIGHT, conG);
    CI(70, -39, 14, MINT_OK, conG);
  }

  drawOfficePlant(bgMid, 125, 650, 0.88);
  drawOfficePlant(bgMid, 1795, 650, 0.88);

  const bgNadiaTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'presentRight' },
        { t: B + opts.teamWaveAfter, dur: 1.05, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'presentRight' },
        { t: B + 2.40,  dur: 1.25, pose: 'pointRight' },
        { t: B + 5.60,  dur: 1.25, pose: 'presentRight' },
        { t: B + 8.80,  dur: 1.25, pose: 'pointRight' },
        { t: B + 12.00, dur: 1.25, pose: 'presentRight' }
      ];

  const bgAgentTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'presentLeft' },
        { t: B + opts.teamWaveAfter, dur: 1.05, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.90,  dur: 1.25, pose: 'presentLeft' },
        { t: B + 6.20,  dur: 1.25, pose: 'typingSeated' },
        { t: B + 9.50,  dur: 1.25, pose: 'presentLeft' },
        { t: B + 12.60, dur: 1.25, pose: 'typingSeated' }
      ];

  ANIM((t) => {
    if (t < B - 0.2 || t > B + 14.95) return;
    animateLeadPresenter(bgNadia, t, B, bgNadiaTimeline, false);
    animateLeadPresenter(bgAgent, t, B, bgAgentTimeline, false);
  });

  // 3. FOREGROUND SPOTLIGHT ON LEAD CRM SPECIALIST RAKA
  drawVolumetricSpotlight(hero, 395, -40, 395, 920, 220, 520, 'rgba(255,250,224,0.08)');

  return { bgFar, bgMid, hero, bgNadia, bgAgent };
}

/* ============================================================================
   REAL-WORLD B-ROLL ENVIRONMENTS (SUNLIT CRM OFFICES, CUSTOMER LOUNGE, WAR ROOM)
============================================================================ */
function buildRealWorldWorkspace(stage, variant = 'crm_office_warm') {
  const { bgFar, bgMid, hero } = stage;

  if (variant === 'customer_lounge_full') {
    // Warm Full-Bleed Customer Cafe / Digital Lounge (-480..2400 — ZERO empty wall before Split-Screen!)
    R(-480, -320, 2880, 1020, '#F7EFE4', 0, bgFar);
    R(-480, -320, 2880, 175,  '#FDF8F1', 0, bgFar);
    [110, 775, 1420].forEach((wx) => {
      R(wx, 130, 360, 255, '#D7EEF9', 16, bgMid, { stroke: '#E0C7A8', 'stroke-width': 4 });
      R(wx + 42, 232, 68, 148, '#A9CEE3', 6, bgMid);
      R(wx + 132, 192, 86, 188, '#95C0DA', 6, bgMid);
      R(wx + 244, 245, 72, 135, '#B7D7EA', 6, bgMid);
    });
    [480, 960, 1480].forEach((lx) => {
      LN('M ' + lx + ' -20 L ' + lx + ' 96', '#8C6A4A', 3, bgMid);
      PA('M ' + (lx - 46) + ' 96 C ' + (lx - 36) + ' 60 ' + (lx + 36) + ' 60 ' + (lx + 46) + ' 96 Z', '#E39B5F', bgMid);
      drawVolumetricSpotlight(bgMid, lx, 98, lx, 705, 92, 370, 'rgba(255,226,172,0.22)');
    });
    drawOfficePlant(bgMid, 105, 650, 0.94);
    drawOfficePlant(bgMid, 1815, 650, 0.94);
    R(-480, 695, 2880, 520, '#6B4C3B', 0, bgMid);
    R(-480, 695, 2880, 8, GOLD_ACCENT, 0, bgMid, { opacity: 0.84 });
    return { hero };
  }

  if (variant === 'voc_command_dark') {
    // Deep Precision Telemetry & Omnichannel VoC Room (-480..2400)
    R(-480, -320, 2880, 1030, '#12264E', 0, bgFar);
    for (let gx = -320; gx <= 2240; gx += 80) {
      LN('M ' + gx + ' -240 L ' + gx + ' 700', TEAL_LIGHT, gx % 240 === 0 ? 1.5 : 0.8, bgFar, { opacity: gx % 240 === 0 ? 0.20 : 0.10 });
    }
    for (let gy = -160; gy <= 700; gy += 80) {
      LN('M -320 ' + gy + ' L 2240 ' + gy, TEAL_LIGHT, gy % 240 === 0 ? 1.5 : 0.8, bgFar, { opacity: gy % 240 === 0 ? 0.20 : 0.10 });
    }
    R(-480, 695, 2880, 520, '#0B1633', 0, bgMid);
    R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.82 });
    drawVolumetricSpotlight(bgMid, 960, -40, 960, 820, 420, 1280, 'rgba(92,225,230,0.09)');
    return { hero };
  }

  // Sunlit Modern CRM Strategy & Decision Office (`crm_office_warm`)
  R(-480, -320, 2880, 1020, '#E7F0F7', 0, bgFar);
  R(-480, -320, 2880, 205,  '#F3F8FC', 0, bgFar);
  [145, 755, 1365].forEach((wx) => {
    R(wx, 120, 405, 260, '#CBE4F5', 16, bgMid, { stroke: '#9ABBD2', 'stroke-width': 3 });
    R(wx + 48, 215, 76, 160, '#AED0E6', 8, bgMid);
    R(wx + 152, 170, 94, 205, '#9BC3DE', 8, bgMid);
    R(wx + 272, 230, 80, 145, '#B5D5EA', 8, bgMid);
  });
  drawOfficePlant(bgMid, 105, 650, 0.95);
  drawOfficePlant(bgMid, 1815, 650, 0.95);
  [440, 960, 1480].forEach((lx) => {
    R(lx - 105, 18, 210, 15, '#203264', 7.5, bgMid);
    R(lx - 86, 30, 172, 5, '#FFFBE2', 2.5, bgMid);
    drawVolumetricSpotlight(bgMid, lx, 36, lx, 700, 160, 430, 'rgba(255,248,212,0.20)');
  });
  R(-480, 695, 2880, 520, '#192954', 0, bgMid);
  R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.84 });
  return { hero };
}


// Compact Floating Status / Confidence Meter Bar helper
function drawInsightMeterBar(parent, x, y, w, labelTxt, barCol, tStart, targetFill = 1.0, bgDark = true) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const shellFill = bgDark ? 'rgba(13,24,56,0.94)' : 'rgba(255,255,255,0.96)';
  const txtCol = bgDark ? WHITE : NAVY_DEEP;
  R(-w / 2, -31, w, 60, shellFill, 16, g, { stroke: barCol, 'stroke-width': 2.6, filter: 'url(#cardShadow)' });
  TX(0, -8, labelTxt, 14.5, txtCol, g, { weight: 600, 'letter-spacing': '0.048em' });
  const innerW = w - 34;
  R(-innerW / 2, 6, innerW, 13, bgDark ? '#091028' : '#DCE7F0', 6.5, g);
  const fillRect = R(-innerW / 2, 6, 4, 13, barCol, 6.5, g);
  ANIM((t) => {
    const u = easeOutCubic(clamp01((t - (tStart + 0.12)) / 0.78));
    fillRect.setAttribute('width', Math.max(4, innerW * targetFill * u).toFixed(1));
  });
  REV(g, tStart, 0, -14);
  return g;
}

// Warm Bistro Side-Table + Ceramic Latte Cup for Real Customer Lounge Activity Scenes
function drawCafeSideTable(parent, x, floorY) {
  const g = G({ transform: 'translate(' + x + ',' + floorY + ')' }, parent);
  EL(0, 0, 58, 10, 'rgba(10,20,48,0.16)', g);
  EL(0, -4, 42, 8, '#4F5F76', g);
  R(-7, -148, 14, 144, '#6A7B93', 4, g);
  EL(0, -148, 68, 15, '#A86D3E', g);
  EL(0, -152, 68, 15, OAK_WARM, g);
  // Warm ceramic coffee cup & saucer
  EL(-16, -156, 19, 5, '#FFFFFF', g);
  PA('M -28 -175 L -4 -175 L -7 -157 L -25 -157 Z', '#F26B7A', g);
  PA('M -4 -172 C 4 -172 4 -161 -5 -161', 'none', g, { stroke: '#F26B7A', 'stroke-width': 3.0 });
  PA('M -20 -182 Q -23 -191 -18 -198 M -11 -182 Q -14 -191 -9 -198', 'none', g, {
    stroke: 'rgba(255,255,255,0.65)',
    'stroke-width': 2.0,
    'stroke-linecap': 'round'
  });
  return g;
}


/* ============================================================================
   SELECTIVE POP-UP TOPIC CARD WITH SMOOTH OPTICAL RACK-FOCUS & STEADY LIGHTING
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
  const veil = R(-120, -120, 2160, 1320, 'rgba(8, 15, 36, 0.22)', 0, popRoot);
  const cardWrap = G({ transform: 'translate(960, 520)' }, popRoot);
  const cardG = G({}, cardWrap);

  const initW = Math.max(520, Math.round(titleTxt.length * 19.5 + 96));
  const cardH = 104;

  const bgRect = R(-initW / 2, -cardH / 2, initW, cardH, TEAL, 26, cardG, {
    filter: 'url(#cardShadow)'
  });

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
