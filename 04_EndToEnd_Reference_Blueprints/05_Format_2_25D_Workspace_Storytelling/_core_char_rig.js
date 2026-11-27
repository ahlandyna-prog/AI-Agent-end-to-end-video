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

// 100% Non-Corporate Carved Timber & Brass Signboard Frame Shell
function drawCrmWindowShell(parent, x, y, w, h, moduleTitle, accentCol = TEAL_LIGHT, badgeTxt = 'SARING') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const hw = w / 2, hh = h / 2;
  R(-hw, -hh, w, h, '#263E4D', 24, g, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  R(-hw + 4, -hh + 4, w - 8, 42, '#6E4726', 18, g);
  const compact = w < 340;
  const dotR = compact ? 4.4 : 5.2;
  CI(-hw + (compact ? 20 : 28), -hh + 25, dotR, GOLD_ACCENT, g);
  CI(-hw + (compact ? 38 : 48), -hh + 25, dotR, GOLD_ACCENT, g);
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
  0.00,    // 00: TH01 (vo 0.00..7.83s)
  7.83,    // 01: B01  (vo 7.83..13.52s)
  13.52,   // 02: TH02 (vo 13.52..19.14s)
  19.14,   // 03: B02  (vo 19.14..24.87s)
  24.87,   // 04: B03  (vo 24.87..34.01s)
  34.01,   // 05: B04  (vo 34.01..39.00s)
  39.00,   // 06: B05  (vo 39.00..44.76s)
  44.76,   // 07: B06  (vo 44.76..56.81s)
  56.81,   // 08: TH03 (vo 56.81..63.14s)
  63.14,   // 09: B07  (vo 63.14..75.41s)
  75.41,   // 10: TH04 (vo 75.41..87.54s)
  87.54,   // 11: B08  (vo 87.54..97.68s)
  97.68,   // 12: B09  (vo 97.68..107.52s)
  107.52,  // 13: B10  (vo 107.52..118.55s)
  118.55,  // 14: TH05 (vo 118.55..123.51s)
  123.51,  // 15: B11  (vo 123.51..130.27s)
  130.27,  // 16: TH06 (vo 130.27..143.50s)
  143.50   // 17: TH07 (vo 143.50..148.60s)
];
const _ENV_LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function getRealVoMouthOpen(engineT) {
  if (typeof VO_ENV_60HZ !== 'string' || !VO_ENV_60HZ.length) return -1;
  const slot = Math.max(0, Math.min(17, Math.floor((engineT + 0.001) / 15.0)));
  const lt = Math.max(0, engineT - slot * 15.0);
  const vSec = SLOT_VSTART[slot] + lt;
  const maxDur = typeof VO_MASTER_DUR === 'number' ? VO_MASTER_DUR : 148.60;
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
  const withHeadset   = false; // 100% Non-Corporate: zero call-center headsets!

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

  // 100% NON-CORPORATE EXPLORER & VILLAGE CRAFTER WARDROBE (Casual Field Tunics, vests, warm scarves, trail boots — ZERO Suits/Ties!)
  const WARDROBE = {
    raka:            { style: 'cardigan',   front: '#26687A', frontShade: '#1D5261', rear: '#1B4D5B', rearShade: '#143B46', sideShade: 'rgba(8,32,42,0.16)', cuff: '#F7EFE2', inner: '#FFF9ED', lapel: '#D99B52', scarf: '#FFD56B', pantsA: '#4A5D4E', pantsB: '#3B4B3E', shoe: '#4A3222' },
    nadia:           { style: 'cardigan',   front: '#D96B43', frontShade: '#BF5934', rear: '#B3522F', rearShade: '#964223', sideShade: 'rgba(68,24,12,0.14)', cuff: '#FFF6E8', inner: '#FFFDF7', scarf: '#5CE1E6', pantsA: '#2D4C63', pantsB: '#223B4E', shoe: '#4A3222' },
    analyst_m:       { style: 'casual_top', front: '#3B7A57', frontShade: '#2E6346', rear: '#29593F', rearShade: '#1F4530', sideShade: 'rgba(8,34,20,0.15)', cuff: '#F4E8D6', inner: '#FFF9EE', collar: '#C88B4B', pantsA: '#4E5B6E', pantsB: '#3D4858', shoe: '#453020' },
    cs_agent:        { style: 'casual_top', front: '#2E8B94', frontShade: '#237178', rear: '#1F666D', rearShade: '#185056', sideShade: 'rgba(9,45,52,0.14)', cuff: '#FDF6E9', inner: '#FFFDF8', collar: '#E09F56', pantsA: '#3B4F66', pantsB: '#2D3E52', shoe: '#453020' },
    customer_f:      { style: 'cardigan',   front: '#E86878', frontShade: '#D15464', rear: '#C44B5A', rearShade: '#A83B49', sideShade: 'rgba(95,20,32,0.12)', cuff: '#FFF6EB', inner: '#FFFBF2', scarf: '#FFE082', pantsA: '#344E73', pantsB: '#283D5C', shoe: '#4D3424' },
    customer_m:      { style: 'casual_top', front: '#E5A145', frontShade: '#CE8E35', rear: '#C2832D', rearShade: '#A86E20', sideShade: 'rgba(95,55,8,0.12)', cuff: '#FFF8EC', inner: '#FFFFFF', pantsA: '#3A4F6B', pantsB: '#2C3D54', shoe: '#4A3222' },
    staff_manual:    { style: 'casual_top', front: '#7A6552', frontShade: '#635141', rear: '#594839', rearShade: '#47392C', sideShade: 'rgba(28,18,10,0.16)', cuff: '#EDE3D5', inner: '#FAF4EB', pantsA: '#3E4856', pantsB: '#2F3742', shoe: '#3B281B' },
    assumption_exec: { style: 'cardigan',   front: '#6E476B', frontShade: '#583755', rear: '#4F314C', rearShade: '#3E253C', sideShade: 'rgba(24,8,24,0.18)', cuff: '#F5EBF7', inner: '#FCF7FD', pantsA: '#382C47', pantsB: '#2A2036', shoe: '#38241A' }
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
      // Warm Non-Corporate Explorer Scarf / Field Bandana & Diagonal Leather Satchel Strap
      PA('M -32 -140 L 28 -18 L 38 -18 L -20 -140 Z', '#8C5832', outfitG, { opacity: 0.85 });
      CI(4, -76, 5.5, GOLD_ACCENT, outfitG);
      PA('M -28 -144 C -12 -124 12 -124 28 -144 L 34 -132 C 14 -112 -14 -112 -34 -132 Z', wd.scarf || GOLD_ACCENT, outfitG);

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
    if (true) {
      // 100% Non-Corporate Hand Prop: Rolled Parchment Map Scroll with Wooden Rollers & Golden Wax Seal!
      R(cx - 22, -18, 44, 15, 'rgba(20, 14, 8, 0.16)', 7, showG);
      // Wooden scroll rollers at top & bottom
      R(cx - 26, -88, 52, 9, '#7A4B28', 4.5, showG);
      CI(cx - 26, -83.5, 4.5, GOLD_ACCENT, showG);
      CI(cx + 26, -83.5, 4.5, GOLD_ACCENT, showG);
      R(cx - 26, -14, 52, 9, '#7A4B28', 4.5, showG);
      CI(cx - 26, -9.5, 4.5, GOLD_ACCENT, showG);
      CI(cx + 26, -9.5, 4.5, GOLD_ACCENT, showG);
      // Warm parchment scroll body
      R(cx - 21, -80, 42, 67, '#FDF3DC', 5, showG, { stroke: '#D9B37C', 'stroke-width': 2.0 });
      // Illustrated map trail & compass star on the parchment scroll
      PA('M ' + (cx - 13) + ' -64 Q ' + cx + ' -52 ' + (cx + 12) + ' -62 T ' + (cx + 10) + ' -32', 'none', showG, {
        stroke: '#C86D3B',
        'stroke-width': 2.6,
        'stroke-dasharray': '5 4',
        'stroke-linecap': 'round'
      });
      CI(cx - 11, -64, 4.0, TEAL, showG);
      CI(cx + 10, -32, 5.0, MINT_OK, showG);
      // Red/Gold ribbon band & wax seal
      R(cx - 21, -48, 42, 7, CORAL_ALERT, 2, showG);
      CI(cx + 4, -44.5, 6.5, GOLD_ACCENT, showG, { stroke: WHITE, 'stroke-width': 1.4 });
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

    // Layer both arms in front of torso (`outfitG`) and before `head.el` so BOTH hands are visible on the keyboard!
    if (torsoEl && ch.head && ch.head.el && ch.Larm && ch.Larm.el && ch.Rarm && ch.Rarm.el) {
      if (dir >= 0) {
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
      } else {
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      }
    }

    // Insert Chair Backrest/Base + Seated Horizontal-Thigh & Vertical-Shin Legs behind Torso
    const seatRigG = G({}, rootEl);
    if (torsoEl && torsoEl.parentNode === rootEl) {
      rootEl.insertBefore(seatRigG, torsoEl);
    }

    const chairAccent = opts.chairAccent || GOLD_ACCENT;
    // 100% Non-Corporate Carved Timber Craftsman Stool & Bench (`y = 0` is exact floor!)
    EL(4 * dir, 4, 88, 12, 'rgba(24, 16, 8, 0.20)', seatRigG);
    // Sturdy angled oak bench legs & cross-beam
    R(-46, -102, 16, 100, '#6E4726', 4, seatRigG);
    R( 26, -102, 16, 100, '#6E4726', 4, seatRigG);
    R(-42, -48, 80, 12, '#8C5B32', 4, seatRigG);
    CI(-34, -42, 3.5, GOLD_ACCENT, seatRigG);
    CI( 30, -42, 3.5, GOLD_ACCENT, seatRigG);
    // Warm timber backrest post
    R(dir > 0 ? -64 : 32, -236, 28, 134, '#7A4F2B', 10, seatRigG, { stroke: '#A67244', 'stroke-width': 2.0 });

    // Far Seated Leg (`wd.pantsB` — horizontal thigh forward + 90-deg knee + vertical shin + trail boot on floor)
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

    // Carved Oak Bench Seat Plank (`y = -114.. -94`)
    R(-58, -114, 114, 20, '#9C6839', 8, seatRigG, { stroke: '#C8925A', 'stroke-width': 2.2 });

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
    ch.__headTurnG = headTurnG;
    ch.__baseGazeX = frontGaze ? 0 : (gDir * 9.5);
    ch.__baseGazeY = frontGaze ? 0 : (gazeTarget === 'right_monitor' ? -2.2 : 0);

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
        PA('M -110 -56 C -115 -136 -78 -193 -5 -193 C 68 -193 105 -136 99 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 3.8, 'stroke-linecap': 'round' });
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
   - Phrase-Burst 5-Finger Typing Articulation (`evalTypingHandVec`)
   - Contrapposto Standing Weight Shifts + 3/4 Facial Gaze Tracking (`lookX, lookY`)
============================================================================ */
function getTypingBurstEnvelope(t, ph = 0) {
  // Natural human typing cadence: 1.85s active typing phrase -> 0.75s reading verification pause on screen
  const cyc = ((t + ph * 0.73) % 2.60 + 2.60) % 2.60;
  if (cyc < 0.24) return lerp(0.10, 1.00, easeInOutCubic(cyc / 0.24));
  if (cyc < 1.62) return 1.00;
  if (cyc < 1.92) return lerp(1.00, 0.10, easeInOutCubic((cyc - 1.62) / 0.30));
  return 0.10;
}

function evalTypingHandVec(t, ph = 0, sideSign = 1, burstEnv = 1.0) {
  // Staggered 5-finger biomechanical keystroke articulation (index, middle, ring, pinky, spread, thumb spacebar)
  const base = (t + ph) * 4.25 + (sideSign > 0 ? 0.0 : 1.55);
  const f0 = 0.36 - 0.10 * burstEnv + 0.24 * burstEnv * Math.sin(base + 0.00);
  const f1 = 0.38 - 0.10 * burstEnv + 0.25 * burstEnv * Math.sin(base + 1.45);
  const f2 = 0.42 - 0.08 * burstEnv + 0.22 * burstEnv * Math.sin(base + 2.90);
  const f3 = 0.46 - 0.06 * burstEnv + 0.18 * burstEnv * Math.sin(base + 4.25);
  const spread = 0.18 + 0.11 * burstEnv;
  const thumb  = 0.28 + 0.22 * burstEnv * (0.5 + 0.5 * Math.sin(base * 0.52 + 0.8));
  return [f0, f1, f2, f3, spread, thumb];
}

function evalSubtleIdleHandVec(baseVec, t, ph = 0, sideSign = 1) {
  // Subtle living finger breathing so resting/presenting hands never look frozen like plastic mannequins
  const s1 = Math.sin((t + ph) * 1.65 + sideSign * 0.8) * 0.035;
  const s2 = Math.cos((t + ph) * 1.45 - sideSign * 0.6) * 0.035;
  return [
    clamp01(baseVec[0] + s1),
    clamp01(baseVec[1] + s2),
    clamp01(baseVec[2] - s1),
    clamp01(baseVec[3] - s2),
    baseVec[4],
    clamp01(baseVec[5] + s1 * 0.8)
  ];
}

function evalStandingPresenterPose(ch, poseName, t) {
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const d = ch.__dir || 1;
  const breath = Math.sin((t + ph) * 1.65);
  const breathLag = Math.sin((t + ph - 0.22) * 1.65);
  const sway = Math.cos((t + ph) * 1.02);

  const baseHipY = ch.__isSeated ? -122 : -192;
  let rootTx  = ch.__isSeated ? 0 : (sway * 1.15);
  let lThighR = -2.5 + sway * 0.55;
  let rThighR =  2.5 + sway * 0.55;
  let lShinR  =  1.5 - sway * 0.35;
  let rShinR  = -1.5 - sway * 0.35;

  let torsoTy = baseHipY - breath * 0.95;
  let torsoR  = sway * 0.48;
  let headTx  = 0;
  let headTy  = -142 - breathLag * 0.50;
  let headR   = sway * 0.78 - breathLag * 0.40;
  let lookX   = sway * 0.55;
  let lookY   = -breathLag * 0.30;

  let lArmR  = ch.__isSeated ? (d >= 0 ? -24 : -12) + breath * 0.45 : (18 + breath * 0.70);
  let lForeR = ch.__isSeated ? (d >= 0 ? -42 :  74) - breath * 0.60 : (-28 - breath * 0.85);
  let lHandR = ch.__isSeated ? (d >= 0 ? -12 :  14) : 6;
  let lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);

  let rArmR  = ch.__isSeated ? (d >= 0 ?  12 :  24) - breath * 0.45 : (-18 - breath * 0.70);
  let rForeR = ch.__isSeated ? (d >= 0 ? -74 :  42) + breath * 0.60 : (28 + breath * 0.85);
  let rHandR = ch.__isSeated ? (d >= 0 ? -14 :  12) : -6;
  let rVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, 1);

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
    rootTx  = ch.__isSeated ? 0 : (2.2 + sway * 0.90);
    lThighR = -3.4 + sway * 0.45;
    rThighR =  1.6 + sway * 0.45;
    lShinR  =  2.0 - sway * 0.30;
    rShinR  = -1.0 - sway * 0.30;
    torsoR  = 1.8 + breath * 0.42;
    headTx  = 1.4;
    headR   = 1.8 + gl * 0.95;
    lookX   = 2.1 + gl * 0.45;
    lookY   = -0.4;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -56 + g * 2.2;
      rForeR = -32 + gl * 2.8;
      rHandR = -8 + gl * 2.1;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowL) {
      lArmR  = -46 + g * 1.8;
      lForeR = -36 + gl * 2.4;
      lHandR = -8 + gl * 1.8;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
  } else if (poseName === 'pointRight' || poseName === 'pointR') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    rootTx  = ch.__isSeated ? 0 : (2.8 + sway * 0.80);
    lThighR = -3.8 + sway * 0.40;
    rThighR =  1.2 + sway * 0.40;
    lShinR  =  2.2 - sway * 0.28;
    rShinR  = -0.8 - sway * 0.28;
    torsoR  = 2.2 + breath * 0.38;
    headTx  = 1.7;
    headR   = 2.3 + gl * 0.85;
    lookX   = 2.6 + gl * 0.40;
    lookY   = -0.8;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -70 + g * 1.6;
      rForeR = -18 + gl * 2.2;
      rHandR = -4 + gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'presentLeft') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    rootTx  = ch.__isSeated ? 0 : (-2.2 + sway * 0.90);
    lThighR = -1.6 + sway * 0.45;
    rThighR =  3.4 + sway * 0.45;
    lShinR  =  1.0 - sway * 0.30;
    rShinR  = -2.0 - sway * 0.30;
    torsoR  = -1.8 - breath * 0.42;
    headTx  = -1.4;
    headR   = -1.8 - gl * 0.95;
    lookX   = -2.1 - gl * 0.45;
    lookY   = -0.4;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 56 - g * 2.2;
      lForeR = 32 - gl * 2.8;
      lHandR = 8 - gl * 2.1;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = 46 - g * 1.8;
      rForeR = 36 - gl * 2.4;
      rHandR = 8 - gl * 1.8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
  } else if (poseName === 'pointLeft' || poseName === 'pointL') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    rootTx  = ch.__isSeated ? 0 : (-2.8 + sway * 0.80);
    lThighR = -1.2 + sway * 0.40;
    rThighR =  3.8 + sway * 0.40;
    lShinR  =  0.8 - sway * 0.28;
    rShinR  = -2.2 - sway * 0.28;
    torsoR  = -2.2 - breath * 0.38;
    headTx  = -1.7;
    headR   = -2.3 - gl * 0.85;
    lookX   = -2.6 - gl * 0.40;
    lookY   = -0.8;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 70 - g * 1.6;
      lForeR = 18 - gl * 2.2;
      lHandR = 4 - gl * 1.6;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = 58 - g * 1.6;
      rForeR = 24 - gl * 2.2;
      rHandR = 6 - gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'presentBoth') {
    const g = Math.sin((t + ph) * 1.70);
    const gl = Math.sin((t + ph - 0.18) * 1.70);
    rootTx  = ch.__isSeated ? 0 : (sway * 0.85);
    torsoR  = sway * 0.42;
    headR   = gl * 0.85;
    lookX   = gl * 0.90;
    lookY   = -0.5;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -52 + g * 2.0;
      rForeR = -34 + gl * 2.6;
      rHandR = -8 + gl * 1.8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 52 - g * 2.0;
      lForeR = 34 - gl * 2.6;
      lHandR = 8 - gl * 1.8;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
  } else if (poseName === 'typing' || poseName === 'typingSeated') {
    // Detailed Biomechanical Phrase-Burst Dual-Hand Typing (BOTH hands visible side-by-side on keyboard + 5-finger articulation)
    const burstEnv = getTypingBurstEnvelope(t, ph);
    const readEnv  = 1.0 - burstEnv;
    const carriageR = Math.sin((t + ph) * 2.15) * burstEnv;
    const carriageL = Math.cos((t + ph + 0.65) * 2.15) * burstEnv;
    const strokeR   = Math.sin((t + ph) * 4.10) * burstEnv;
    const strokeL   = Math.sin((t + ph + 1.57) * 4.25) * burstEnv;
    const screenScan = Math.sin((t + ph) * 1.45);

    torsoR = (2.4 * burstEnv + 1.2 * readEnv) * d + breath * 0.40;
    headTx = (1.6 * burstEnv + 2.2 * readEnv) * d;
    headR  = (3.4 * burstEnv + 1.2 * readEnv) * d + screenScan * 1.05;
    lookX  = (1.8 + screenScan * 1.15) * d;
    lookY  = lerp(-1.2, 0.9, burstEnv);

    if (d >= 0) {
      if (!ch.__holdsPhoneShowL) {
        lArmR  = -25 + carriageL * 2.0 - breath * 0.35;
        lForeR = -40 + strokeL * 4.2 - readEnv * 2.2;
        lHandR = -14 + strokeL * 5.8;
        lVec   = evalTypingHandVec(t, ph, -1, burstEnv);
      }
      if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
        rArmR  = 10 + carriageR * 2.0 + breath * 0.35;
        rForeR = -72 + strokeR * 4.2 - readEnv * 2.2;
        rHandR = -16 + strokeR * 5.8;
        rVec   = evalTypingHandVec(t, ph, 1, burstEnv);
      }
    } else {
      if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
        rArmR  = 25 - carriageR * 2.0 + breath * 0.35;
        rForeR = 40 - strokeR * 4.2 + readEnv * 2.2;
        rHandR = 14 - strokeR * 5.8;
        rVec   = evalTypingHandVec(t, ph, 1, burstEnv);
      }
      if (!ch.__holdsPhoneShowL) {
        lArmR  = -10 - carriageL * 2.0 - breath * 0.35;
        lForeR = 72 - strokeL * 4.2 + readEnv * 2.2;
        lHandR = 16 - strokeL * 5.8;
        lVec   = evalTypingHandVec(t, ph, -1, burstEnv);
      }
    }
  } else if (poseName === 'inspectMonitorSeated') {
    // Seated analyst leans forward inspecting data on monitor screen, pointing/verifying with one hand while other rests on keyboard
    const scan = Math.sin((t + ph) * 1.55);
    const scanLag = Math.sin((t + ph - 0.20) * 1.55);
    torsoR = 3.0 * d + breath * 0.35;
    headTx = 2.4 * d;
    headR  = 1.2 * d + scan * 1.10;
    lookX  = (2.8 + scan * 0.85) * d;
    lookY  = -1.3 + scanLag * 0.45;
    if (d > 0) {
      rArmR  = -56 + scan * 1.6;
      rForeR = -36 + scanLag * 2.2;
      rHandR = -6 + scanLag * 1.5;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
      lArmR  = -24 - breath * 0.35;
      lForeR = -42 + scan * 1.0;
      lHandR = -12;
      lVec   = evalTypingHandVec(t, ph, -1, 0.25);
    } else {
      lArmR  = 56 - scan * 1.6;
      lForeR = 36 - scanLag * 2.2;
      lHandR = 6 - scanLag * 1.5;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
      rArmR  = 24 + breath * 0.35;
      rForeR = 42 - scan * 1.0;
      rHandR = 12;
      rVec   = evalTypingHandVec(t, ph, 1, 0.25);
    }
  } else if (poseName === 'nodApproveSeated') {
    // Seated colleague nods warmly in agreement & gestures open-palm toward presentation/monitor
    const nod = Math.sin((t + ph) * 2.45);
    const gl  = Math.sin((t + ph - 0.18) * 1.85);
    torsoR = 1.6 * d + breath * 0.38;
    headTx = 1.8 * d;
    headR  = (1.8 + nod * 1.65) * d;
    lookX  = 2.2 * d;
    lookY  = nod * 0.75;
    if (d > 0) {
      rArmR  = -50 + gl * 1.8;
      rForeR = -34 + gl * 2.4;
      rHandR = -6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
      lArmR  = -24;
      lForeR = -42;
      lHandR = -12;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    } else {
      rArmR  = 48 - gl * 1.8;
      rForeR = 34 - gl * 2.4;
      rHandR = 6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
      lArmR  = -12;
      lForeR = 72;
      lHandR = 14;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    }
  } else if (poseName === 'idleWaitSeated') {
    // Passive waiting posture (hands resting idly on lap/desk, calm slow glance)
    const drift = Math.sin((t + ph) * 1.15);
    torsoR = -1.2 * d + breath * 0.35;
    headR  = -2.4 * d + drift * 1.1;
    lookX  = drift * 1.2 * d;
    lookY  = 0.5;
    rArmR  = (-16 + breath * 0.35) * d;
    rForeR = (-54 + drift * 1.2) * d;
    rHandR = 2 * d;
    lArmR  = (-8 - breath * 0.35) * d;
    lForeR = (-62 - drift * 1.2) * d;
    lHandR = 4 * d;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    rVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, 1);
  } else if (poseName === 'usePhone') {
    // Left arm (`Rarm`) steadily holds upright smartphone; Right arm (`Larm`, layered ON TOP!) performs phrase-burst screen taps & swipes
    const burstEnv = getTypingBurstEnvelope(t, ph);
    const tap = Math.sin((t + ph) * 3.4) * burstEnv;
    const tapLag = Math.sin((t + ph - 0.14) * 3.4) * burstEnv;
    torsoR = 1.8 + breath * 0.45;
    headTx = 1.4;
    headR  = 3.8 + Math.sin((t + ph) * 1.55) * 0.90;
    lookX  = 2.2;
    lookY  = 1.1;
    rArmR  = -22 + breath * 0.45;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
    lArmR  = -38 + tap * 1.4;
    lForeR = -58 + tapLag * 3.4;
    lHandR = -6 + tapLag * 2.8;
    lVec   = evalTypingHandVec(t, ph, -1, 0.55 * burstEnv);
  } else if (poseName === 'confused') {
    // Smooth puzzled chin/head ponder (gentle 2.1 rad/s sway, never jerky!)
    const scr = Math.sin((t + ph) * 2.1);
    const scrLag = Math.sin((t + ph - 0.16) * 2.1);
    torsoR = -1.6 + breath * 0.55;
    headR  = -4.8 + scr * 1.35;
    lookX  = scr * 1.4;
    lookY  = -0.8;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -126 + scr * 1.8;
      rForeR = -102 + scrLag * 3.2;
      rHandR = 6 + scrLag * 2.0;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'ponderChin') {
    const g = Math.sin((t + ph) * 1.5);
    rootTx = ch.__isSeated ? 0 : (-1.4 + sway * 0.70);
    torsoR = -1.2 + breath * 0.4;
    headR  = -2.8 + g * 0.8;
    lookX  = 1.6 * d;
    lookY  = -1.0;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -26;
      rForeR = -118 + g * 1.6;
      rHandR = 8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'confidentChest') {
    const g = Math.sin((t + ph) * 1.6);
    rootTx = ch.__isSeated ? 0 : (1.2 + sway * 0.75);
    torsoR = 0.8 + breath * 0.35;
    headR  = 1.1 + g * 0.65;
    lookX  = 1.2 * d;
    lookY  = -0.4;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -28 + g * 1.0;
      rForeR = -104 + g * 1.4;
      rHandR = 4;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
  } else if (poseName === 'wave') {
    const wv = Math.sin((t + ph) * 3.4);
    const wvLag = Math.sin((t + ph - 0.15) * 3.4);
    rootTx = ch.__isSeated ? 0 : (sway * 1.10);
    torsoR = 1.4 * d + breath * 0.42;
    headTx = 1.0 * d;
    headR  = 1.6 * d + wvLag * 0.95;
    lookX  = wvLag * 0.85;
    lookY  = -0.5;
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
    lookX  = -1.8;
    lookY  = -0.4;
    lArmR  = 34 - g * 1.8;
    lForeR = 26 - gl * 2.2;
    lHandR = 8;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -42 + g * 1.8;
    rForeR = -22 + gl * 2.2;
    rHandR = -6;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
  } else if (poseName === 'boardroomPointMonitor') {
    const g = Math.sin((t + ph) * 1.85);
    const gl = Math.sin((t + ph - 0.18) * 1.85);
    torsoR = 0.8 + breath * 0.40;
    headTx = -1.2;
    headR  = -0.8 + gl * 0.85;
    lookX  = 2.0;
    lookY  = -0.8;
    lArmR  = 28 - g * 1.5;
    lForeR = 24 - gl * 2.0;
    lHandR = 6;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -64 + g * 1.8;
    rForeR = -18 + gl * 2.4;
    rHandR = -4;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
  } else if (poseName === 'boardroomPresentBoth') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -0.6 + sway * 0.40;
    headTx = -1.4;
    headR  = -1.2 + gl * 0.85;
    lookX  = gl * 1.2;
    lookY  = -0.5;
    lArmR  = 36 - g * 1.8;
    lForeR = 28 - gl * 2.2;
    lHandR = 8;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -54 + g * 2.0;
    rForeR = -24 + gl * 2.4;
    rHandR = -8;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
  }

  return {
    rootTx, lThighR, rThighR, lShinR, rShinR,
    torsoTy, torsoR, headTx, headTy, headR, lookX, lookY,
    lArmR, lForeR, lHandR, lVec, rArmR, rForeR, rHandR, rVec
  };
}

function blendStandingPoseStates(A, B, t0, dur, t) {
  const safeDur = Math.max(0.12, dur || 0.90);
  const uBody = easeInOutCubic(clamp01((t - t0) / (safeDur * 0.88)));
  const uFore = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.06)) / (safeDur * 0.88)));
  const uHand = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.12)) / (safeDur * 0.88)));
  return {
    rootTx:  lerp(A.rootTx  || 0,    B.rootTx  || 0,    uBody),
    lThighR: lerp(A.lThighR ?? -2.5, B.lThighR ?? -2.5, uBody),
    rThighR: lerp(A.rThighR ??  2.5, B.rThighR ??  2.5, uBody),
    lShinR:  lerp(A.lShinR  ??  1.5, B.lShinR  ??  1.5, uBody),
    rShinR:  lerp(A.rShinR  ?? -1.5, B.rShinR  ?? -1.5, uBody),
    torsoTy: lerp(A.torsoTy, B.torsoTy, uBody),
    torsoR:  lerp(A.torsoR,  B.torsoR,  uBody),
    headTx:  lerp(A.headTx,  B.headTx,  uBody),
    headTy:  lerp(A.headTy,  B.headTy,  uBody),
    headR:   lerp(A.headR,   B.headR,   uBody),
    lookX:   lerp(A.lookX   || 0,    B.lookX   || 0,    uFore),
    lookY:   lerp(A.lookY   || 0,    B.lookY   || 0,    uFore),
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

  const list = (poseTimeline && poseTimeline.length) ? poseTimeline : [{ t: stageStartT, dur: 0, pose: 'calmFront' }];
  let state = evalStandingPresenterPose(ch, list[0].pose, t);
  for (let i = 1; i < list.length; i++) {
    const seg = list[i];
    if (t <= seg.t) break;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    const dur = Math.max(0.12, seg.dur || 0.90);
    state = t >= seg.t + dur ? target : blendStandingPoseStates(state, target, seg.t, dur, t);
  }

  ch.root.x = ch.__isSeated ? 0 : (state.rootTx || 0);
  ch.root.y = 0;
  ch.root.apply();

  if (!ch.__isSeated && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    ch.Lthigh.r = state.lThighR ?? -2.5; ch.Lthigh.apply();
    ch.Rthigh.r = state.rThighR ??  2.5; ch.Rthigh.apply();
    ch.Lshin.r  = state.lShinR  ??  1.5; ch.Lshin.apply();
    ch.Rshin.r  = state.rShinR  ?? -1.5; ch.Rshin.apply();
    ch.Lfoot.r  = -(state.lThighR + state.lShinR) * 0.35; ch.Lfoot.apply();
    ch.Rfoot.r  = -(state.rThighR + state.rShinR) * 0.35; ch.Rfoot.apply();
  }

  ch.torso.tx = 0; ch.torso.ty = state.torsoTy; ch.torso.r = state.torsoR; ch.torso.apply();
  ch.head.tx  = state.headTx; ch.head.ty = state.headTy; ch.head.r = state.headR; ch.head.apply();

  if (ch.__headTurnG) {
    const gx = (ch.__baseGazeX || 0) + (state.lookX || 0);
    const gy = (ch.__baseGazeY || 0) + (state.lookY || 0);
    ch.__headTurnG.setAttribute('transform', 'translate(' + gx.toFixed(2) + ', ' + gy.toFixed(2) + ')');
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
  // 100% Non-Corporate Scenic Outdoor Pine Tree & Riverbank Bush!
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  EL(0, 48, 48, 10, 'rgba(14,32,28,0.16)', g);
  // Warm tree trunk
  R(-9, -12, 18, 58, '#6E4726', 4, g);
  // Layered pine foliage cones
  PA('M -52 6 L 0 -58 L 52 6 Z', '#237A6E', g);
  PA('M -44 -24 L 0 -86 L 44 -24 Z', '#2E9687', g);
  PA('M -34 -54 L 0 -112 L 34 -54 Z', '#42B39F', g);
  // Small riverbank bush & flowers at base
  CI(-28, 38, 16, '#2E9687', g);
  CI( 26, 40, 14, '#38AD9B', g);
  CI(-24, 34, 4.0, GOLD_ACCENT, g);
  CI( 28, 36, 3.5, CORAL_ALERT, g);
  return g;
}



/* ============================================================================
   MOTIONFORMAT INTERACTIVE STORYTELLING TOOLKIT (ref: https://youtu.be/0H8hh3ynXbc)
   - Zero Floating Rectangular Infographic Cards & Zero Office Desks!
   - Physical 2.5D Landscapes (Canyon Chasm, Stepping-Stone Lake, River Crossing,
     Terraced Sluice Valley, Grand Arch Bridge)
   - Glowing Blueprint Contour Draw-On (drawGlowingContour)
   - Minimalist Angled Leader-Line Callouts (drawLeaderCallout)
   - Curved Motion/Wind Arcs (drawWindArcs)
   - Real-Time Character Locomotion & Inverted Water Reflections
============================================================================ */

function drawSwayingForegroundFoliage(fgParent, B = 0, theme = 'dark') {
  const leafCol1 = theme === 'light' ? '#0F2A36' : '#071024';
  const leafCol2 = theme === 'light' ? '#184352' : '#0C1D3B';
  const leftClump = G({ 'data-self-tf': '1' }, fgParent);
  const rightClump = G({ 'data-self-tf': '1' }, fgParent);

  // Left foreground bamboo & fern silhouettes
  PA('M -80 1120 Q -10 890 55 720 Q 15 910 -25 1120 Z', leafCol1, leftClump, { opacity: 0.85 });
  PA('M -35 1120 Q 45 920 125 785 Q 75 945 15 1120 Z', leafCol2, leftClump, { opacity: 0.78 });
  PA('M 10 1120 Q 85 965 165 860 Q 115 995 55 1120 Z', leafCol1, leftClump, { opacity: 0.72 });
  // Bamboo leaves left
  PA('M 28 790 Q 95 765 135 795 Q 82 805 28 790 Z', leafCol2, leftClump, { opacity: 0.82 });
  PA('M 52 845 Q 118 825 156 855 Q 105 862 52 845 Z', leafCol1, leftClump, { opacity: 0.78 });

  // Right foreground bamboo & fern silhouettes
  PA('M 2000 1120 Q 1930 890 1865 720 Q 1905 910 1945 1120 Z', leafCol1, rightClump, { opacity: 0.85 });
  PA('M 1955 1120 Q 1875 920 1795 785 Q 1845 945 1905 1120 Z', leafCol2, rightClump, { opacity: 0.78 });
  PA('M 1910 1120 Q 1835 965 1755 860 Q 1805 995 1865 1120 Z', leafCol1, rightClump, { opacity: 0.72 });
  PA('M 1892 790 Q 1825 765 1785 795 Q 1838 805 1892 790 Z', leafCol2, rightClump, { opacity: 0.82 });
  PA('M 1868 845 Q 1802 825 1764 855 Q 1815 862 1868 845 Z', leafCol1, rightClump, { opacity: 0.78 });

  ANIM((t) => {
    if (t < B - 0.2 || t > B + 15.2) return;
    const swL = Math.sin(t * 1.35 + 0.4) * 2.2;
    const swR = Math.cos(t * 1.25 + 1.1) * 2.2;
    leftClump.setAttribute('transform', 'translate(0, 1080) rotate(' + swL.toFixed(2) + ') translate(0, -1080)');
    rightClump.setAttribute('transform', 'translate(1920, 1080) rotate(' + swR.toFixed(2) + ') translate(-1920, -1080)');
  });
}

function drawFloatingFireflies(parent, B = 0, count = 12, col1 = GOLD_ACCENT, col2 = TEAL_LIGHT) {
  const g = G({ 'data-self-tf': '1' }, parent);
  const motes = [];
  for (let i = 0; i < count; i++) {
    const bx = 140 + ((i * 157) % 1640);
    const by = 180 + ((i * 97) % 520);
    const r = 2.6 + (i % 3) * 1.3;
    const c = i % 2 === 0 ? col1 : col2;
    const halo = CI(bx, by, r * 3.2, c, g, { opacity: 0.18 });
    const core = CI(bx, by, r, WHITE, g, { opacity: 0.75 });
    motes.push({ halo, core, bx, by, ph: i * 1.17, spd: 0.65 + (i % 4) * 0.18 });
  }
  ANIM((t) => {
    if (t < B - 0.2 || t > B + 15.2) return;
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      const dx = Math.sin(t * m.spd + m.ph) * 18;
      const dy = Math.cos(t * (m.spd * 0.85) + m.ph * 1.3) * 12;
      const op = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + m.ph));
      const nx = (m.bx + dx).toFixed(1);
      const ny = (m.by + dy).toFixed(1);
      m.halo.setAttribute('cx', nx);
      m.halo.setAttribute('cy', ny);
      m.halo.setAttribute('opacity', (op * 0.28).toFixed(2));
      m.core.setAttribute('cx', nx);
      m.core.setAttribute('cy', ny);
      m.core.setAttribute('opacity', op.toFixed(2));
    }
  });
  return g;
}

function drawShimmeringWaterSurface(parent, B, x0, x1, waterY, waterH, deepCol = '#0B2342', midCol = '#15476B', lineCol = TEAL_LIGHT) {
  const wg = G({}, parent);
  R(x0, waterY, x1 - x0, waterH, deepCol, 0, wg);
  R(x0, waterY, x1 - x0, Math.min(85, waterH * 0.42), midCol, 0, wg, { opacity: 0.78 });
  // Crisp water surface rim line
  LN('M ' + x0 + ' ' + waterY + ' L ' + x1 + ' ' + waterY, lineCol, 2.8, wg, { opacity: 0.75 });

  const ripples = [];
  for (let i = 0; i < 9; i++) {
    const rx = x0 + 220 + i * ((x1 - x0 - 440) / 8);
    const ry = waterY + 22 + (i % 3) * 28;
    const rw = 85 + (i % 4) * 32;
    const ln = LN('M ' + (rx - rw / 2) + ' ' + ry + ' L ' + (rx + rw / 2) + ' ' + ry, lineCol, 2.4, wg, {
      'stroke-linecap': 'round',
      opacity: 0.38
    });
    ripples.push({ ln, rx, ry, rw, ph: i * 0.95 });
  }
  ANIM((t) => {
    if (t < B - 0.2 || t > B + 15.2) return;
    for (let i = 0; i < ripples.length; i++) {
      const rp = ripples[i];
      const shift = Math.sin(t * 1.8 + rp.ph) * 22;
      const op = 0.22 + 0.32 * (0.5 + 0.5 * Math.cos(t * 2.2 + rp.ph));
      rp.ln.setAttribute('d', 'M ' + (rp.rx - rp.rw / 2 + shift).toFixed(1) + ' ' + rp.ry + ' L ' + (rp.rx + rp.rw / 2 + shift).toFixed(1) + ' ' + rp.ry);
      rp.ln.setAttribute('opacity', op.toFixed(2));
    }
  });
  return wg;
}

// Motionformat Signature Water Reflection beneath Characters & Stepping Stones
function addWaterReflection(parent, B, initX, waterY, accentCol = TEAL_LIGHT, sc = 1.0) {
  const rg = G({ 'data-self-tf': '1', opacity: '0.26' }, parent);
  // Vertically compressed inverted character reflection silhouette + shimmering rings
  EL(0, 12, 42 * sc, 8 * sc, accentCol, rg, { opacity: 0.45 });
  PA('M ' + (-24 * sc) + ' 14 C ' + (-28 * sc) + ' ' + (58 * sc) + ' ' + (28 * sc) + ' ' + (58 * sc) + ' ' + (24 * sc) + ' 14 Z', accentCol, rg, { opacity: 0.35 });
  CI(0, 68 * sc, 15 * sc, WHITE, rg, { opacity: 0.28 });
  const r1 = LN('M ' + (-34 * sc) + ' 26 L ' + (34 * sc) + ' 26', WHITE, 2.2, rg, { 'stroke-linecap': 'round', opacity: 0.5 });
  const r2 = LN('M ' + (-26 * sc) + ' 44 L ' + (26 * sc) + ' 44', accentCol, 2.2, rg, { 'stroke-linecap': 'round', opacity: 0.5 });

  let curX = initX;
  let curY = waterY;
  ANIM((t) => {
    if (t < B - 0.2 || t > B + 15.2) return;
    const sx = 1.0 + 0.06 * Math.sin(t * 3.1 + initX * 0.01);
    const dx = Math.sin(t * 2.4) * 4.5;
    rg.setAttribute('transform', 'translate(' + (curX + dx).toFixed(1) + ',' + curY.toFixed(1) + ') scale(' + sx.toFixed(3) + ', 1)');
  });
  return {
    el: rg,
    setPos(nx, ny) {
      curX = nx;
      if (ny !== undefined) curY = ny;
    }
  };
}

// Motionformat Signature Glowing Blueprint Contour Draw-On (stroke-dashoffset trace over physical structures)
function drawGlowingContour(parent, B, dPath, col = TEAL_LIGHT, tStart = 0, dur = 0.85, strokeW = 4.2, fillAfter = 'none', fillOp = 0.16) {
  const g = G({ 'data-self-tf': '1', opacity: '0' }, parent);
  const fillEl = fillAfter !== 'none'
    ? PA(dPath, fillAfter, g, { opacity: '0' })
    : null;
  const glowEl = PA(dPath, 'none', g, {
    stroke: col,
    'stroke-width': strokeW * 2.6,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    opacity: '0.28',
    'stroke-dasharray': '2600',
    'stroke-dashoffset': '2600'
  });
  const mainEl = PA(dPath, 'none', g, {
    stroke: WHITE,
    'stroke-width': strokeW * 0.78,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-dasharray': '2600',
    'stroke-dashoffset': '2600'
  });
  const rimEl = PA(dPath, 'none', g, {
    stroke: col,
    'stroke-width': strokeW,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-dasharray': '2600',
    'stroke-dashoffset': '2600'
  });

  let len = 2600;
  let measured = false;
  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    if (!measured && typeof mainEl.getTotalLength === 'function') {
      const L = mainEl.getTotalLength();
      if (L > 10) {
        len = Math.ceil(L + 20);
        glowEl.setAttribute('stroke-dasharray', String(len));
        mainEl.setAttribute('stroke-dasharray', String(len));
        rimEl.setAttribute('stroke-dasharray', String(len));
        measured = true;
      }
    }
    const w = clamp01((t - tStart) / Math.max(0.15, dur));
    if (w <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    const e = easeInOutCubic(w);
    const off = (len * (1 - e)).toFixed(1);
    g.setAttribute('opacity', Math.min(1, w * 4).toFixed(2));
    glowEl.setAttribute('stroke-dashoffset', off);
    rimEl.setAttribute('stroke-dashoffset', off);
    mainEl.setAttribute('stroke-dashoffset', off);
    if (fillEl) {
      fillEl.setAttribute('opacity', (fillOp * easeOutCubic(clamp01((w - 0.35) / 0.65))).toFixed(3));
    }
  });
  return g;
}

// Motionformat Signature Minimalist Leader-Line Callout (Glowing Dot + Angled Thin Line + Floating Clean Label, Zero Heavy Card & Zero Head Overlap!)
const __STAGE_CALLOUT_REGISTRY = {};
function drawLeaderCallout(parent, B, dotX, dotY, labelX, labelY, titleTxt, subTxt = '', col = GOLD_ACCENT, tStart = 0, statusKind = '') {
  const g = G({ 'data-self-tf': '1', opacity: '0' }, parent);
  const textLen = Math.max(titleTxt.length * 11.8, subTxt ? subTxt.length * 9.8 : 0) + (statusKind ? 64 : 34);
  const pillW = Math.round(textLen * 1.06);
  const pillH = subTxt ? 54 : 38;

  // Keep all callout pills in the 100% character-free sky band (y = 175..258, above all character heads at y >= 315!)
  // or clean lower river band (y = 822) when explicitly placed below floor
  const stageKey = String(Math.round(B));
  if (!__STAGE_CALLOUT_REGISTRY[stageKey]) __STAGE_CALLOUT_REGISTRY[stageKey] = [];
  const placed = __STAGE_CALLOUT_REGISTRY[stageKey];

  let cx = Math.max(160 + pillW / 2, Math.min(1760 - pillW / 2, labelX));
  let ly = labelY > 765 ? 824 : (labelY < 210 ? 182 : 252);

  // Resolve any horizontal/vertical collision with existing callouts in the same stage
  for (let pass = 0; pass < 6; pass++) {
    let hit = null;
    for (const p of placed) {
      const overlapX = Math.abs(cx - p.cx) < (pillW / 2 + p.w / 2 + 26);
      const overlapY = Math.abs(ly - p.ly) < 64;
      if (overlapX && overlapY) {
        hit = p;
        break;
      }
    }
    if (!hit) break;
    // Try alternating between Upper Sky Tier (180) and Lower Sky Tier (254) first
    const altLy = ly > 215 ? 180 : 254;
    let altHit = false;
    for (const p of placed) {
      if (Math.abs(cx - p.cx) < (pillW / 2 + p.w / 2 + 26) && Math.abs(altLy - p.ly) < 64) {
        altHit = true;
        break;
      }
    }
    if (!altHit && ly <= 765) {
      ly = altLy;
      break;
    }
    // Otherwise shift horizontally away from collision
    const shiftDir = cx >= hit.cx ? 1 : -1;
    cx = hit.cx + shiftDir * (hit.w / 2 + pillW / 2 + 32);
    cx = Math.max(150 + pillW / 2, Math.min(1770 - pillW / 2, cx));
  }
  placed.push({ cx, ly, w: pillW });

  const leftX = cx - pillW / 2;
  const rightX = cx + pillW / 2;
  const anchorX = Math.abs(dotX - leftX) < Math.abs(dotX - rightX) ? leftX : rightX;
  const farX = anchorX === leftX ? rightX : leftX;

  // Target dot on physical structure
  const pulseRing = CI(dotX, dotY, 14, 'none', g, { stroke: col, 'stroke-width': 2.2, opacity: '0.55' });
  CI(dotX, dotY, 8.0, col, g);
  CI(dotX, dotY, 3.8, WHITE, g);

  // Angled leader line: dot (dotX, dotY) -> elbow (anchorX, ly) -> underline (farX, ly)
  const dLine = 'M ' + dotX.toFixed(1) + ' ' + dotY.toFixed(1) + ' L ' + anchorX.toFixed(1) + ' ' + ly.toFixed(1) + ' L ' + farX.toFixed(1) + ' ' + ly.toFixed(1);
  const lineGlow = PA(dLine, 'none', g, {
    stroke: col,
    'stroke-width': 5.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    opacity: '0.24',
    'stroke-dasharray': '1200',
    'stroke-dashoffset': '1200'
  });
  const lineMain = PA(dLine, 'none', g, {
    stroke: col,
    'stroke-width': 2.4,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-dasharray': '1200',
    'stroke-dashoffset': '1200'
  });

  // Soft translucent backdrop pill strictly behind text in the open sky band
  const pillY = ly - pillH - 4;
  const scrim = R(leftX, pillY, pillW, pillH, 'rgba(10, 20, 46, 0.84)', pillH / 2, g, {
    stroke: col,
    'stroke-width': 1.6,
    opacity: '0'
  });

  const textG = G({ opacity: '0' }, g);
  const labelCenterX = statusKind ? cx - 16 : cx;
  if (subTxt) {
    TX(labelCenterX, ly - 34, titleTxt, 18.5, WHITE, textG, { weight: 700, 'letter-spacing': '0.036em' });
    TX(labelCenterX, ly - 13, subTxt, 14.0, col, textG, { weight: 600, 'letter-spacing': '0.034em' });
  } else {
    TX(labelCenterX, ly - 17, titleTxt, 19.0, WHITE, textG, { weight: 700, 'letter-spacing': '0.036em' });
  }

  if (statusKind === 'check') {
    drawAnimCheck(g, rightX - 24, pillY + pillH / 2, tStart + 0.35, 13.5, WHITE, MINT_OK);
  } else if (statusKind === 'cross') {
    drawAnimCross(g, rightX - 24, pillY + pillH / 2, tStart + 0.35, 13.5, CORAL_ALERT, WHITE);
  }

  let promoted = false;
  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    if (!promoted && g.parentNode) {
      g.parentNode.appendChild(g); // Ensure callout always renders above characters!
      promoted = true;
    }
    const w = clamp01((t - tStart) / 0.55);
    if (w <= 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    g.setAttribute('opacity', Math.min(1, w * 3.5).toFixed(2));
    const eLine = easeOutCubic(w);
    const off = (1200 * (1 - eLine)).toFixed(1);
    lineGlow.setAttribute('stroke-dashoffset', off);
    lineMain.setAttribute('stroke-dashoffset', off);

    const wTxt = clamp01((t - (tStart + 0.16)) / 0.42);
    const eTxt = easeOutCubic(wTxt);
    scrim.setAttribute('opacity', (eTxt * 0.88).toFixed(2));
    textG.setAttribute('opacity', eTxt.toFixed(2));
    textG.setAttribute('transform', 'translate(0,' + ((1 - eTxt) * 8).toFixed(1) + ')');

    const pr = 11 + 5.5 * (0.5 + 0.5 * Math.sin(t * 3.6 + dotX * 0.02));
    pulseRing.setAttribute('r', pr.toFixed(1));
  });
  return g;
}

// Motionformat Signature Curved Wind & Motion Arcs (thumb.jpg & sb_L3_2.jpg)
function drawWindArcs(parent, B, cx, cy, rx = 140, ry = 65, col = TEAL_LIGHT, tStart = 0, dur = 1.6) {
  const g = G({ 'data-self-tf': '1', opacity: '0' }, parent);
  const p1 = PA('M ' + (cx - rx) + ' ' + (cy + 12) + ' Q ' + cx + ' ' + (cy - ry) + ' ' + (cx + rx) + ' ' + (cy - 8), 'none', g, {
    stroke: col,
    'stroke-width': 3.2,
    'stroke-linecap': 'round',
    'stroke-dasharray': '120 260'
  });
  const p2 = PA('M ' + (cx - rx * 0.78) + ' ' + (cy + 34) + ' Q ' + cx + ' ' + (cy - ry * 0.65) + ' ' + (cx + rx * 0.85) + ' ' + (cy + 14), 'none', g, {
    stroke: WHITE,
    'stroke-width': 2.2,
    'stroke-linecap': 'round',
    'stroke-dasharray': '90 240',
    opacity: '0.75'
  });
  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const dt = t - tStart;
    if (dt < 0) {
      g.setAttribute('opacity', '0');
      return;
    }
    const op = dt < 0.25 ? dt / 0.25 : 0.72;
    g.setAttribute('opacity', op.toFixed(2));
    const dashOff = -((dt * 185) % 380);
    p1.setAttribute('stroke-dashoffset', dashOff.toFixed(1));
    p2.setAttribute('stroke-dashoffset', (dashOff * 1.15 + 45).toFixed(1));
  });
  return g;
}

// Deterministic Character Path Walker with Automatic Stride Swing & Water Reflection Sync
function animateActorWalkAndPose(ch, refl, t, B, walkWaypoints, poseTimeline, isSpeaking = false) {
  if (!ch) return;
  // 1. Evaluate base pose timeline (arms, torso, head, blink, speech)
  animateLeadPresenter(ch, t, B, poseTimeline, isSpeaking);

  // 2. Evaluate position along walkWaypoints: [{ t, x, y, facing }]
  if (!walkWaypoints || !walkWaypoints.length) return;
  let curX = walkWaypoints[0].x;
  let curY = walkWaypoints[0].y;
  let curFacing = walkWaypoints[0].facing !== undefined ? walkWaypoints[0].facing : ch.facing;
  let walkSpeed = 0;

  for (let i = 0; i < walkWaypoints.length - 1; i++) {
    const a = walkWaypoints[i];
    const b = walkWaypoints[i + 1];
    if (t >= a.t && t <= b.t) {
      const span = Math.max(0.05, b.t - a.t);
      const u = clamp01((t - a.t) / span);
      const e = easeInOutCubic(u);
      curX = lerp(a.x, b.x, e);
      curY = lerp(a.y, b.y, e);
      curFacing = b.facing !== undefined ? b.facing : (b.x >= a.x ? 1 : -1);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (dist > 8) {
        walkSpeed = Math.sin(u * Math.PI); // Smooth 0 -> 1 -> 0 stride envelope!
      }
      break;
    } else if (t > b.t) {
      curX = b.x;
      curY = b.y;
      if (b.facing !== undefined) curFacing = b.facing;
    }
  }

  const sc = ch.sc || 0.90;
  const bobY = walkSpeed > 0.02 ? -Math.abs(Math.sin(t * 7.5)) * 7.5 * walkSpeed : 0;
  ch.root.setAttribute(
    'transform',
    'translate(' + curX.toFixed(1) + ',' + (curY + bobY).toFixed(1) + ') scale(' + (curFacing * sc).toFixed(3) + ',' + sc.toFixed(3) + ')'
  );

  if (walkSpeed > 0.02 && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
    const stride = Math.sin(t * 7.5) * 24 * walkSpeed;
    const kneeL = Math.max(0, -Math.sin(t * 7.5 + 0.5)) * 22 * walkSpeed;
    const kneeR = Math.max(0,  Math.sin(t * 7.5 + 0.5)) * 22 * walkSpeed;
    setRot(ch.Lthigh, stride);
    setRot(ch.Rthigh, -stride);
    setRot(ch.Lshin, kneeL);
    setRot(ch.Rshin, kneeR);
  } else if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
    setRot(ch.Lthigh, 0);
    setRot(ch.Rthigh, 0);
    setRot(ch.Lshin, 0);
    setRot(ch.Rshin, 0);
  }

  if (refl && typeof refl.setPos === 'function') {
    refl.setPos(curX);
  }
}

// Master Motionformat 2.5D Multi-Scene Landscape Builder (7 Distinct Visual Worlds Across the 18 Blocks!)
function buildMotionformatWorld(stage, preset = 'canyon_chasm', opts = {}) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  const B = opts.B || 0;
  const slotIdx = Math.round(B / 15);

  // Determine which of the 7 Distinct Scene Worlds to build based on slotIdx & preset
  let worldStyle = preset;
  if (slotIdx === 0 || slotIdx === 3) worldStyle = 'sunset_canyon_overlook';
  else if (slotIdx === 1 || slotIdx === 6 || slotIdx === 8) worldStyle = 'courtyard_artisan_plaza';
  else if (slotIdx === 2 || slotIdx === 12) worldStyle = 'emerald_mirror_lake';
  else if (slotIdx === 4 || slotIdx === 5 || slotIdx === 7) worldStyle = 'aqueduct_harbor_river';
  else if (slotIdx === 9 || slotIdx === 13 || slotIdx === 14) worldStyle = 'terraced_sluice_canal';
  else if (slotIdx === 10 || slotIdx === 11) worldStyle = 'contrast_ridge_pass';
  else if (slotIdx >= 15) worldStyle = 'golden_dawn_grand_bridge';

  let waterY = 790;
  let floorY = 745;

  // =========================================================================
  // WORLD 1: SUNSET CANYON OVERLOOK (Blok 01, 04) — Warm Dusk Amber Sky, Left-Horizon Sun, Mesa Cliffs
  // =========================================================================
  if (worldStyle === 'sunset_canyon_overlook') {
    waterY = 815;
    floorY = 742;
    R(-700, -360, 3320, 1140, '#142246', 0, bgFar);
    R(-700, 170,  3320, 600,  '#2B446E', 0, bgFar);
    R(-700, 430,  3320, 360,  '#6A5368', 0, bgFar, { opacity: 0.65 });
    // Low setting golden sun on left-center horizon (x = 410, y = 310)
    CI(410, 310, 130, 'rgba(255, 213, 107, 0.22)', bgFar);
    CI(410, 310, 68, '#FFD56B', bgFar);
    drawVolumetricSpotlight(bgFar, 410, 310, 1050, 820, 140, 1280, 'rgba(255, 213, 107, 0.12)');
    // Flat-topped Canyon Mesas & Distant Gorge
    PA('M -600 760 L -320 390 L 90 390 L 260 565 L 690 340 L 1080 340 L 1310 560 L 1690 365 L 2080 365 L 2350 760 Z', '#21375E', bgFar);
    PA('M -600 760 L 80 485 L 430 485 L 620 615 L 1180 445 L 1540 445 L 1780 600 L 2400 470 L 2400 760 Z', '#1B4D63', bgFar);
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 320, '#0B1F3A', '#164668', GOLD_ACCENT);
    // Left & Right Canyon Cliff Ledges
    PA('M -500 742 L 545 742 L 585 785 L 535 1120 L -500 1120 Z', '#1E3156', bgMid, { stroke: '#4A6B9C', 'stroke-width': 2.5 });
    R(-500, 736, 1055, 14, '#C88D54', 6, bgMid);
    PA('M 1375 742 L 2420 742 L 2420 1120 L 1385 1120 L 1335 785 Z', '#1E3156', bgMid, { stroke: '#4A6B9C', 'stroke-width': 2.5 });
    R(1365, 736, 1055, 14, '#C88D54', 6, bgMid);
  }

  // =========================================================================
  // WORLD 2: COURTYARD ARTISAN PLAZA (Blok 02, 07, 09) — Full Paved Stone Plaza, Pine Grove, Overhead Lanterns
  // =========================================================================
  else if (worldStyle === 'courtyard_artisan_plaza') {
    waterY = 835;
    floorY = 748;
    R(-700, -360, 3320, 1140, '#0E1E38', 0, bgFar);
    R(-700, 180,  3320, 580,  '#173A56', 0, bgFar);
    R(-700, 450,  3320, 330,  '#1E5568', 0, bgFar, { opacity: 0.72 });
    // Rolling forested hills & misty pine grove across the horizon
    PA('M -600 748 Q -120 340 420 530 Q 960 310 1480 520 Q 1920 360 2400 748 Z', '#15324E', bgFar);
    PA('M -600 748 Q 180 430 740 575 Q 1280 410 1840 565 Q 2180 450 2400 748 Z', '#1A4B5C', bgFar);
    [130, 310, 1580, 1760].forEach((px, idx) => drawOfficePlant(bgMid, px, 692, idx % 2 === 0 ? 0.92 : 0.78));
    // Carved Stone Courtyard Balustrade Wall & Continuous Paved Stone Floor (Zero Chasm Gap!)
    R(-500, 696, 2920, 52, '#1C3152', 0, bgMid, { stroke: '#3D5C8A', 'stroke-width': 2.0 });
    for (let bx = -360; bx <= 2280; bx += 160) {
      R(bx - 12, 682, 24, 66, '#294570', 4, bgMid, { stroke: '#5276A8', 'stroke-width': 1.5 });
    }
    R(-500, 748, 2920, 360, '#162644', 0, bgMid);
    R(-500, 740, 2920, 14, '#D99B52', 4, bgMid, { stroke: '#7A4B26', 'stroke-width': 2.0 });
    // Overhead Timber Pergola Beam & Hanging Warm Plaza Lanterns
    R(-400, 18, 2720, 16, '#6E4726', 6, bgMid);
    [280, 960, 1640].forEach((lx, idx) => {
      LN('M ' + lx + ' 34 L ' + lx + ' 76', '#8B5A32', 3.8, bgMid);
      CI(lx, 84, 14, idx === 1 ? GOLD_ACCENT : TEAL_LIGHT, bgMid, { stroke: WHITE, 'stroke-width': 2.0 });
      drawVolumetricSpotlight(bgMid, lx, 88, lx, 748, 95, 360, idx === 1 ? 'rgba(255,213,107,0.09)' : 'rgba(92,225,230,0.07)');
    });
  }

  // =========================================================================
  // WORLD 3: EMERALD MIRROR STEPPING-STONE LAKE (Blok 03, 13) — Central High Moon & Calm Reflective Lake
  // =========================================================================
  else if (worldStyle === 'emerald_mirror_lake') {
    waterY = 772;
    floorY = 752;
    R(-700, -360, 3320, 1140, '#08192E', 0, bgFar);
    R(-700, 160,  3320, 620,  '#103B54', 0, bgFar);
    R(-700, 430,  3320, 360,  '#185E6E', 0, bgFar, { opacity: 0.72 });
    // Central High Full Moon casting a vertical reflection column
    CI(960, 142, 92, 'rgba(92, 225, 230, 0.20)', bgFar);
    CI(960, 142, 48, '#FFF9E2', bgFar);
    drawVolumetricSpotlight(bgFar, 960, 142, 960, 820, 95, 980, 'rgba(92, 225, 230, 0.09)');
    PA('M -600 760 L -80 345 L 410 555 L 960 390 L 1510 555 L 2000 345 L 2450 760 Z', '#112E4A', bgFar);
    R(-600, 635, 3120, 85, 'rgba(92, 225, 230, 0.10)', 0, bgFar);
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 350, '#071E36', '#124D6B', TEAL_LIGHT);
    // Sloping Shore Embankments
    PA('M -500 752 L 430 752 L 475 790 L 440 1120 L -500 1120 Z', '#1A3454', bgMid);
    R(-500, 746, 940, 12, '#C88D54', 6, bgMid);
    PA('M 1490 752 L 2420 752 L 2420 1120 L 1480 1120 L 1445 790 Z', '#1A3454', bgMid);
    R(1480, 746, 940, 12, '#C88D54', 6, bgMid);
  }

  // =========================================================================
  // WORLD 4: AQUEDUCT HARBOR & RIVER CHANNEL (Blok 05, 06, 08) — Distant Multi-Arch Viaduct & Timber Harbor
  // =========================================================================
  else if (worldStyle === 'aqueduct_harbor_river') {
    waterY = 776;
    floorY = 746;
    R(-700, -360, 3320, 1140, '#0C1A3B', 0, bgFar);
    R(-700, 180,  3320, 600,  '#183664', 0, bgFar);
    R(-700, 440,  3320, 360,  '#215472', 0, bgFar, { opacity: 0.68 });
    PA('M -600 760 L -150 350 L 380 540 L 960 330 L 1540 540 L 2070 350 L 2450 760 Z', '#162F59', bgFar);
    // Grand 6-Arch Stone Aqueduct Viaduct spanning the background valley (y = 435..650)
    const viaG = G({ opacity: '0.52' }, bgFar);
    R(180, 435, 1560, 18, '#6B8AB0', 4, viaG);
    for (let ax = 220; ax <= 1520; ax += 240) {
      PA('M ' + ax + ' 453 L ' + ax + ' 660 L ' + (ax + 55) + ' 660 L ' + (ax + 55) + ' 535 A 65 55 0 0 1 ' + (ax + 185) + ' 535 L ' + (ax + 185) + ' 660 L ' + (ax + 240) + ' 660 L ' + (ax + 240) + ' 453 Z', '#3A5882', viaG);
    }
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 345, '#09203C', '#164E73', TEAL_LIGHT);
    // Left & Right Timber Harbor Piers with Mooring Bollards
    PA('M -500 746 L 465 746 L 485 780 L 455 1120 L -500 1120 Z', '#24385A', bgMid);
    R(-500, 738, 975, 14, '#D99B52', 6, bgMid, { stroke: '#7A4B26', 'stroke-width': 2.0 });
    R(415, 708, 22, 32, '#7A4B26', 5, bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
    PA('M 1455 746 L 2420 746 L 2420 1120 L 1465 1120 L 1435 780 Z', '#24385A', bgMid);
    R(1445, 738, 975, 14, '#D99B52', 6, bgMid, { stroke: '#7A4B26', 'stroke-width': 2.0 });
    R(1485, 708, 22, 32, '#7A4B26', 5, bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  }

  // =========================================================================
  // WORLD 5: TERRACED SLUICE CANAL (Blok 10, 14, 15) — Continuous Stone Causeway & Sluice Arches
  // =========================================================================
  else if (worldStyle === 'terraced_sluice_canal') {
    waterY = 825;
    floorY = 748;
    R(-700, -360, 3320, 1140, '#0D1C3E', 0, bgFar);
    R(-700, 170,  3320, 600,  '#1B3B69', 0, bgFar);
    R(-700, 430,  3320, 360,  '#245C75', 0, bgFar, { opacity: 0.65 });
    CI(340, 175, 78, 'rgba(92, 225, 230, 0.16)', bgFar);
    CI(340, 175, 42, '#FFF6D6', bgFar);
    PA('M -600 760 L -90 360 L 420 550 L 960 315 L 1490 545 L 1980 350 L 2450 760 Z', '#18345E', bgFar);
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 300, '#0A203C', '#144568', TEAL_LIGHT);
    PA('M -500 748 L 2420 748 L 2420 830 L 1650 830 A 130 55 0 0 0 1390 830 L 1090 830 A 130 55 0 0 0 830 830 L 530 830 A 130 55 0 0 0 270 830 L -500 830 Z', '#233A5E', bgMid, {
      stroke: '#4B6B99',
      'stroke-width': 2.4
    });
    R(-500, 740, 2920, 14, '#C88D54', 4, bgMid);
  }

  // =========================================================================
  // WORLD 6: CONTRAST RIDGE PASS (Blok 11, 12) — Dark Rugged Left Gorge vs Warm Sunlit Right Valley
  // =========================================================================
  else if (worldStyle === 'contrast_ridge_pass') {
    waterY = 815;
    floorY = 742;
    // Left half dark technical/risky mood; Right half warm customer-friendly golden valley!
    R(-700, -360, 1660, 1140, '#0D1530', 0, bgFar);
    R(960,  -360, 1660, 1140, '#162F56', 0, bgFar);
    R(960,  180,  1660, 580,  '#285A78', 0, bgFar, { opacity: 0.78 });
    CI(1480, 205, 110, 'rgba(255, 213, 107, 0.24)', bgFar);
    CI(1480, 205, 56, '#FFE082', bgFar);
    drawVolumetricSpotlight(bgFar, 1480, 205, 1320, 800, 120, 960, 'rgba(255, 213, 107, 0.14)');
    // Rugged dark peaks on left, gentle green-gold hills on right
    PA('M -600 760 L -180 280 L 240 520 L 680 260 L 980 620 L -600 760 Z', '#142244', bgFar);
    PA('M 880 760 Q 1240 360 1620 510 Q 1980 340 2420 760 Z', '#1E5266', bgFar);
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 320, '#091E3A', '#144466', TEAL_LIGHT);
    PA('M -500 742 L 545 742 L 585 785 L 535 1120 L -500 1120 Z', '#1B2B4E', bgMid, { stroke: '#3E5E8E', 'stroke-width': 2.5 });
    R(-500, 736, 1055, 14, '#8B5A32', 6, bgMid);
    PA('M 1375 742 L 2420 742 L 2420 1120 L 1385 1120 L 1335 785 Z', '#213D64', bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
    R(1365, 736, 1055, 14, '#D99B52', 6, bgMid);
  }

  // =========================================================================
  // WORLD 7: GOLDEN DAWN GRAND 3-ARCH VALLEY BRIDGE (Blok 16, 17, 18)
  // =========================================================================
  else {
    waterY = 828;
    floorY = 740;
    R(-700, -360, 3320, 1140, '#162850', 0, bgFar);
    R(-700, 150,  3320, 620,  '#2D527C', 0, bgFar);
    R(-700, 410,  3320, 420,  '#785E6B', 0, bgFar, { opacity: 0.58 });
    CI(960, 225, 135, 'rgba(255, 213, 107, 0.25)', bgFar);
    CI(960, 225, 68, '#FFE082', bgFar);
    drawVolumetricSpotlight(bgFar, 960, 225, 960, 820, 150, 1380, 'rgba(255, 213, 107, 0.13)');
    PA('M -600 760 L -140 330 L 320 550 L 780 295 L 1240 545 L 1710 310 L 2350 760 Z', '#25436E', bgFar);
    PA('M -600 760 L 130 415 L 590 595 L 1060 375 L 1520 580 L 2010 400 L 2450 760 Z', '#215B6D', bgFar);
    drawShimmeringWaterSurface(bgMid, B, -500, 2420, waterY, 300, '#0D2646', '#1B5678', GOLD_ACCENT);
    PA('M -500 740 L 2420 740 L 2420 845 L 1560 845 A 150 68 0 0 0 1260 845 L 1110 845 A 150 68 0 0 0 810 845 L 660 845 A 150 68 0 0 0 360 845 L -500 845 Z', '#2C466E', bgMid, {
      stroke: GOLD_ACCENT,
      'stroke-width': 2.6
    });
    R(-500, 732, 2920, 14, '#D99B52', 4, bgMid, { stroke: '#7A4B26', 'stroke-width': 2.0 });
    [320, 740, 1180, 1600].forEach((lx) => {
      LN('M ' + lx + ' 732 L ' + lx + ' 672', '#8B5A32', 4.5, bgMid);
      CI(lx, 666, 11, GOLD_ACCENT, bgMid, { stroke: WHITE, 'stroke-width': 2.0 });
    });
  }

  // Soft stars & drifting clouds in upper sky
  [[210, 95], [520, 78], [840, 105], [1220, 88], [1690, 102]].forEach(([sx, sy], idx) => {
    CI(sx, sy, idx % 2 === 0 ? 2.6 : 1.9, '#FFF8D6', bgFar, { opacity: 0.62 });
  });
  [[250, 150, 1.0], [1360, 165, 0.88]].forEach(([cx, cy, sc]) => {
    const cg = G({ transform: 'translate(' + cx + ',' + cy + ') scale(' + sc + ')', opacity: 0.20 }, bgFar);
    R(-76, -14, 152, 28, '#DCEEFF', 14, cg);
    CI(-26, -14, 23, '#DCEEFF', cg);
    CI( 22, -18, 27, '#DCEEFF', cg);
  });

  // 4. FLOATING FIREFLIES & SWAYING FOREGROUND FOLIAGE SILHOUETTES
  drawFloatingFireflies(bgMid, B, 11, GOLD_ACCENT, TEAL_LIGHT);
  if (fgBokeh) {
    drawSwayingForegroundFoliage(fgBokeh, B, 'dark');
  }

  return { bgFar, bgMid, hero, floorY, waterY };
}

let __portraitSeq = 0;
function drawCustomerPortraitAvatar(parent, cx, cy, r = 48) {
  const clipId = 'kakSariAvatarClip_' + (++__portraitSeq);
  const defs = N('defs', {}, parent);
  const cp = N('clipPath', { id: clipId }, defs);
  CI(0, 0, r - 2, WHITE, cp);

  const wrap = G({ transform: 'translate(' + cx + ',' + cy + ')' }, parent);
  CI(0, 0, r + 3, '#FDECEF', wrap, { stroke: '#F26B7A', 'stroke-width': 3.2 });
  CI(0, 0, r - 2, '#FFF5F6', wrap);

  const inner = G({ 'clip-path': 'url(#' + clipId + ')' }, wrap);
  PA('M -34 -18 C -36 -44 36 -44 34 -18 L 37 16 C 37 22 28 24 22 22 L -22 22 C -28 24 -37 22 -37 16 Z', '#1D2B5B', inner);
  R(-8, 12, 16, 16, '#FFFFFF', 6, inner);
  PA('M -36 52 C -34 26 -18 22 0 22 C 18 22 34 26 36 52 Z', '#F26B7A', inner);
  PA('M -13 23 L 0 50 L 13 23 Z', '#FFF7EB', inner);
  EL(0, -4, 23, 22, '#FFFFFF', inner);
  EL(-13, 1, 4.5, 2.6, '#FFB7C2', inner, { opacity: 0.55 });
  EL(13,  1, 4.5, 2.6, '#FFB7C2', inner, { opacity: 0.55 });
  EL(-8.5, -5, 3.2, 4.0, '#18244E', inner);
  EL(8.5,  -5, 3.2, 4.0, '#18244E', inner);
  CI(-7.5, -6.5, 1.2, WHITE, inner);
  CI(9.5,  -6.5, 1.2, WHITE, inner);
  PA('M -13 -12 Q -8.5 -14.5 -4.5 -12.5', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
  PA('M 4.5 -12.5 Q 8.5 -14.5 13 -12', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
  PA('M -5.5 5.5 Q 0 10.5 5.5 5.5', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  PA('M -25 -15 C -22 -34 22 -34 25 -15 C 14 -21 -2 -18 -14 -12 C -19 -9 -23 -11 -25 -15 Z', '#24356E', inner);
  return wrap;
}
