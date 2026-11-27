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
    const mx = monDir * (hw * 0.42);
    const monHost = opts.monParent
      ? G({ transform: 'translate(' + (x + mx).toFixed(1) + ',' + y.toFixed(1) + ')' }, opts.monParent)
      : G({ transform: 'translate(' + mx.toFixed(1) + ', 0)' }, g);
    R(-24, -8, 48, 8, '#87A2BC', 4, monHost);
    R(-6, -28, 12, 22, '#738FA9', 3, monHost);
    R(-70, -120, 140, 96, '#101A3B', 12, monHost, { stroke: monCol, 'stroke-width': 2.8 });
    R(-62, -112, 124, 78, monScreen, 8, monHost);
    const statusDot = CI(48, -94, 4.2, MINT_OK, monHost);
    const line1 = R(-48, -98, 62, 10, monCol, 4, monHost);
    const line2 = R(-48, -81, 86, 8.5, 'rgba(255,255,255,0.82)', 3, monHost);
    const line3 = R(-48, -65, 64, 8.5, MINT_OK, 3, monHost);
    const cursorEl = R(18, -66, 4.5, 10.5, GOLD_ACCENT, 1.5, monHost);

    // Tactile keyboard chassis & 4 animated keycap clusters aligned right under the seated character's both hands
    const kbX = -monDir * (hw * 0.24);
    const kbG = G({ transform: 'translate(' + kbX.toFixed(1) + ', 0)' }, g);
    R(-34, -5, 68, 5, '#6E87A2', 2.5, kbG);
    R(-32, -8, 64, 4.5, '#9BB4CA', 2.2, kbG);
    const keycaps = [-22, -7, 7, 22].map((kx) => R(kx - 4.8, -11.2, 9.6, 3.6, '#E6F4FA', 1.4, kbG));

    const ph = opts.phaseOffset !== undefined ? opts.phaseOffset : ((Math.abs(x) * 0.013) % 3.14);
    ANIM((t) => {
      const burst = getTypingBurstEnvelope(t, ph);
      const cyc = ((t + ph * 0.73) % 2.60 + 2.60) % 2.60;
      const typeProg = clamp01(cyc / 1.65);
      const w2 = 38 + Math.round(54 * easeInOutCubic(clamp01(typeProg * 1.35)));
      const w3 = 20 + Math.round(62 * easeInOutCubic(clamp01((typeProg - 0.22) / 0.78)));
      line1.setAttribute('width', (52 + Math.round(14 * Math.sin((t + ph) * 1.4))).toString());
      line2.setAttribute('width', w2.toString());
      line3.setAttribute('width', w3.toString());
      cursorEl.setAttribute('x', (-48 + w3 + 4).toString());
      cursorEl.setAttribute('opacity', (Math.sin(t * 7.5 + ph) > -0.15 ? 0.95 : 0.18).toFixed(2));
      statusDot.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * 3.2 + ph)).toFixed(2));

      for (let ki = 0; ki < keycaps.length; ki++) {
        const press = Math.max(0, Math.sin((t + ph) * 4.25 + ki * 1.45)) * burst;
        keycaps[ki].setAttribute('y', (-11.2 + press * 2.1).toFixed(2));
        keycaps[ki].setAttribute('fill', press > 0.55 ? monCol : '#E6F4FA');
      }
    });
  }
  return g;
}

// Synchronized Seated Character + Ergonomic Swivel Chair + Open-Knee-Well Desk & Monitor Unit
function mkSeatedWorkstationActor(parent, seatX, floorY, sc, role, facing = 1, opts = {}) {
  const dir = facing >= 0 ? 1 : -1;
  const unitG = G({ 'data-is-char': '1' }, parent);
  const monBgG = G({}, unitG);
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
    noMonitor: !!opts.noMonitor,
    monParent: monBgG,
    phaseOffset: (ch && ch.anim && ch.anim.phaseOffset) || 0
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
  const rearConsoleMonBg = G({ transform: 'translate(880, 566)' }, bgCrewG);
  const bgNadia = mkInsightChar(bgCrewG, 755, 696, 0.80, 'nadia', 1, {
    seated: true,
    chairAccent: TEAL_LIGHT
  });
  const bgAgent = mkInsightChar(bgCrewG, 1005, 696, 0.80, opts.teamWaveAfter ? 'customer_f' : 'cs_agent', -1, {
    withHeadset: !opts.teamWaveAfter,
    seated: true,
    chairAccent: MINT_OK
  });

  const rearConsole = G({ transform: 'translate(880, 566)' }, bgCrewG);
  R(-235, 0, 470, 134, '#172859', 16, rearConsole, { stroke: 'rgba(92,225,230,0.45)', 'stroke-width': 2.4 });
  R(-248, -10, 496, 16, OAK_WARM, 7, rearConsole);
  R(-192, 28, 384, 72, '#0E1B40', 10, rearConsole, { stroke: 'rgba(255,213,107,0.38)', 'stroke-width': 1.6 });

  // Dual Tactile Keyboards on Oak Console Deck aligned right under bgNadia (`x = -58`) and bgAgent (`x = +58`) hands
  const kbLeftG = G({ transform: 'translate(-58, -10)' }, rearConsole);
  R(-28, -4, 56, 4, '#6E87A2', 2, kbLeftG);
  R(-26, -7, 52, 4, '#9BB4CA', 2, kbLeftG);
  const leftKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -9.8, 7.6, 3.2, '#E6F4FA', 1.2, kbLeftG));

  const kbRightG = G({ transform: 'translate(58, -10)' }, rearConsole);
  R(-28, -4, 56, 4, '#6E87A2', 2, kbRightG);
  R(-26, -7, 52, 4, '#9BB4CA', 2, kbRightG);
  const rightKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -9.8, 7.6, 3.2, '#E6F4FA', 1.2, kbRightG));

  // Contextual Console Screen on Rear Table matching the TH topic (placed in `rearConsoleMonBg` so hands stay in front!)
  const conG = G({}, rearConsoleMonBg);
  let conAnimNodes = [];
  if (focusTopic === 'journey') {
    [-110, -36, 38, 112].forEach((jx, ji) => {
      if (ji < 3) LN('M ' + (jx + 14) + ' -36 L ' + (jx + 60) + ' -36', WHITE, 2.2, conG);
      conAnimNodes.push(CI(jx, -36, 13, ji === 2 ? CORAL_ALERT : TEAL_LIGHT, conG));
    });
  } else if (focusTopic === 'voc') {
    for (let bi = -110; bi <= 110; bi += 22) {
      const bh = 16 + (Math.abs(bi) % 3) * 14;
      conAnimNodes.push(R(bi - 5, -20 - bh, 10, bh, bi % 44 === 0 ? GOLD_ACCENT : MINT_OK, 4, conG));
    }
  } else {
    R(-125, -66, 110, 54, '#10224E', 9, conG, { stroke: TEAL_LIGHT, 'stroke-width': 2 });
    R(15, -66, 110, 54, '#10224E', 9, conG, { stroke: GOLD_ACCENT, 'stroke-width': 2 });
    conAnimNodes.push(CI(-70, -39, 14, TEAL_LIGHT, conG));
    conAnimNodes.push(CI(70, -39, 14, MINT_OK, conG));
  }

  drawOfficePlant(bgMid, 125, 650, 0.88);
  drawOfficePlant(bgMid, 1795, 650, 0.88);

  const bgNadiaTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'typingSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.10,  dur: 1.05, pose: 'inspectMonitorSeated' },
        { t: B + 4.50,  dur: 1.05, pose: 'pointRight' },
        { t: B + 7.10,  dur: 1.05, pose: 'typingSeated' },
        { t: B + 9.80,  dur: 1.05, pose: 'nodApproveSeated' },
        { t: B + 12.10, dur: 1.05, pose: 'typingSeated' }
      ];

  const bgAgentTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + 1.85,  dur: 1.05, pose: 'typingSeated' },
        { t: B + 4.80,  dur: 1.05, pose: 'nodApproveSeated' },
        { t: B + 7.40,  dur: 1.05, pose: 'presentLeft' },
        { t: B + 10.10, dur: 1.05, pose: 'typingSeated' },
        { t: B + 12.60, dur: 1.05, pose: 'inspectMonitorSeated' }
      ];

  const phN = (bgNadia && bgNadia.anim && bgNadia.anim.phaseOffset) || 0.4;
  const phA = (bgAgent && bgAgent.anim && bgAgent.anim.phaseOffset) || 1.7;

  ANIM((t) => {
    if (t < B - 0.2 || t > B + 14.95) return;
    animateLeadPresenter(bgNadia, t, B, bgNadiaTimeline, false);
    animateLeadPresenter(bgAgent, t, B, bgAgentTimeline, false);

    const bN = getTypingBurstEnvelope(t, phN);
    const bA = getTypingBurstEnvelope(t, phA);
    for (let i = 0; i < 4; i++) {
      const pL = Math.max(0, Math.sin((t + phN) * 4.25 + i * 1.45)) * bN;
      leftKeys[i].setAttribute('y', (-9.8 + pL * 1.8).toFixed(2));
      leftKeys[i].setAttribute('fill', pL > 0.55 ? TEAL_LIGHT : '#E6F4FA');

      const pR = Math.max(0, Math.sin((t + phA) * 4.25 + i * 1.45)) * bA;
      rightKeys[i].setAttribute('y', (-9.8 + pR * 1.8).toFixed(2));
      rightKeys[i].setAttribute('fill', pR > 0.55 ? MINT_OK : '#E6F4FA');
    }
    if (focusTopic === 'voc') {
      for (let bi = 0; bi < conAnimNodes.length; bi++) {
        const h = 14 + Math.round(18 * (0.5 + 0.5 * Math.sin(t * 2.6 + bi * 0.7)));
        conAnimNodes[bi].setAttribute('y', (-20 - h).toString());
        conAnimNodes[bi].setAttribute('height', h.toString());
      }
    }
  });

  // 3. FOREGROUND SPOTLIGHT ON LEAD CRM SPECIALIST RAKA
  drawVolumetricSpotlight(hero, 395, -40, 395, 920, 220, 520, 'rgba(255,250,224,0.08)');

  return { bgFar, bgMid, hero, bgNadia, bgAgent };
}


/* ============================================================================
   TC-271 LEVEL 3 · KB 3 · LU 3 — REKOMENDASI PENUTUPAN KESENJANGAN (GAP CLOSING)
   2D FLAT ANIMATION (LEMO-OPUSCAR + SOGTM STUDIO) · 3-LAYER SPATIAL SEPARATION
   1. Pemisahan Tegas 3 Layer Spasial:
      - Latar Belakang (`bgFar` 0.25x & `bgMid` 0.55x): Dinding kantor, jendela kaca,
        kisi arsitektur, dan kanopi plafon (`y = -320..798`).
      - Lantai (`floorG` di dalam `hero` 1.00x): Baseboard, garis horison lantai `y = 798`,
        bidang lantai 2D flat, grid perspektif, karpet studio runner, dan pintu kaca ruangan
        yang terkunci 100% presisi dengan pijakan kaki karakter & meja kerja.
      - Latar Depan (`fgBokeh` 1.35x, 100% Crisp Vector tanpa blur): Pilar proscenium kiri-kanan
        dan siluet tanaman sudut depan yang memberi kedalaman multiplane 2D Flat Animation.
   2. Gerak Karakter Kontekstual (Acting Over Moving — Jangan Selalu Berjalan/Berlari):
      - Raka hanya melangkah santai pada 2 adegan transisi kontekstual (`Blok 01` & `Blok 11`).
      - Pada 16 adegan lainnya, Raka berdiri mantap di titik presentasi (`walks: []`)
        dengan akting tangan, tubuh, kepala, mata, dan lip-sync yang ekspresif (100% tanpa HP).
============================================================================ */

// 0. LEMO-OPUSCAR 2D FLAT ANIMATION SPARKLE ACCENT (Disabled per Studio Rule: Zero Lens Flare / Twinkling Light Flashes)
function drawFlatStarSparkle(parent) {
  return G({}, parent);
}

// 1. EXPRESSIVE STORYTELLING PRESENTER & DYNAMIC WEIGHT-SHIFT ANIMATOR (100% HANDS-FREE & DETERMINISTIC)
function animateOfficeTourRaka(ch, t, stageStartT, tourSpec, isSpeaking = false) {
  if (!ch || !ch.root || !ch.torso || !ch.head) return;

  const walks = (tourSpec && tourSpec.walks) || [];
  const poses = (tourSpec && tourSpec.poses) || [{ t: stageStartT, dur: 0, pose: 'presentRight' }];

  // Evaluate continuous position (curX, curY) & calm walking envelope (walkEnv: 0..1)
  let curX = ch.baseX || 365;
  let curY = ch.baseY || 798;
  let walkEnv = 0;
  let walkFreq = 4.9;
  let walkPhaseT = t;
  let walkDir = 1;

  for (let i = 0; i < walks.length; i++) {
    const w = walks[i];
    if (i === 0 && t <= w.t0) {
      curX = w.x0;
      curY = w.y0 !== undefined ? w.y0 : curY;
    }
    if (t >= w.t0 && t <= w.t1) {
      const dur = Math.max(0.25, w.t1 - w.t0);
      const u = clamp01((t - w.t0) / dur);
      const sm = easeInOutCubic(u);
      curX = lerp(w.x0, w.x1, sm);
      curY = lerp(w.y0 !== undefined ? w.y0 : curY, w.y1 !== undefined ? w.y1 : curY, sm);
      walkDir = w.x1 >= w.x0 ? 1 : -1;
      walkFreq = 4.9;
      const fadeIn = clamp01((t - w.t0) / Math.min(0.35, dur * 0.32));
      const fadeOut = clamp01((w.t1 - t) / Math.min(0.35, dur * 0.32));
      walkEnv = easeInOutCubic(Math.min(fadeIn, fadeOut));
      walkPhaseT = t - w.t0;
      break;
    } else if (t > w.t1) {
      curX = w.x1;
      curY = w.y1 !== undefined ? w.y1 : curY;
    }
  }

  // Purposeful Weight-Shift & Interactive Stepping when Raka changes poses (makes Raka feel genuinely alive!)
  let poseShiftX = 0;
  let stepPulseEnv = 0;
  let activePoseName = poses[0].pose;
  const poseStepOffsets = [0, 22, 38, 18, 34, 14];
  for (let i = 1; i < poses.length; i++) {
    const seg = poses[i];
    if (t <= seg.t) break;
    activePoseName = seg.pose;
    const dur = Math.max(0.45, seg.dur || 0.78);
    const u = easeInOutCubic(clamp01((t - seg.t) / dur));
    const prevOff = poseStepOffsets[(i - 1) % poseStepOffsets.length];
    const nextOff = poseStepOffsets[i % poseStepOffsets.length];
    poseShiftX = lerp(prevOff, nextOff, u) * (ch.facing || 1);
    if (t >= seg.t && t <= seg.t + dur) {
      stepPulseEnv = Math.sin(clamp01((t - seg.t) / dur) * Math.PI);
    }
  }

  // Subtle living weight-shift sway even between pose transitions
  const idleWeightShift = Math.sin(t * 1.45 + stageStartT * 0.1) * 4.5 * (1 - walkEnv);
  const finalX = curX + poseShiftX * (1 - walkEnv) + idleWeightShift;
  const finalY = curY;

  // Update character world placement (`ch.place`, `ch.backHalo`, `ch.floorShadow`)
  const sc = ch.scale || 0.92;
  if (ch.place) {
    ch.place.setAttribute('transform', 'translate(' + finalX.toFixed(2) + ',' + finalY.toFixed(2) + ') scale(' + sc + ')');
  }
  if (ch.backHalo) {
    ch.backHalo.setAttribute('cx', finalX.toFixed(1));
    ch.backHalo.setAttribute('cy', (finalY - 210 * sc).toFixed(1));
  }
  if (ch.floorShadow) {
    ch.floorShadow.setAttribute('cx', finalX.toFixed(1));
    ch.floorShadow.setAttribute('cy', (finalY + 7).toFixed(1));
  }

  // Evaluate standing gesture state from `poses`
  let standState = evalStandingPresenterPose(ch, poses[0].pose, t);
  for (let i = 1; i < poses.length; i++) {
    const seg = poses[i];
    if (t <= seg.t) break;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    const dur = Math.max(0.18, seg.dur || 0.85);
    standState = t >= seg.t + dur ? target : blendStandingPoseStates(standState, target, seg.t, dur, t);
  }

  // Expressive Storytelling Amplification: Anticipation dip + lively head nod + speaking emphasis
  const speakBeat = isSpeaking ? (Math.sin(t * 6.8) * 1.6 + Math.cos(t * 4.2) * 1.1) : (Math.sin(t * 2.1) * 0.65);
  const stepDipY = -stepPulseEnv * 3.8;
  const stepKneeBend = stepPulseEnv * 9.5;

  // Calm, relaxed human stroll cycle (only active when walkEnv > 0)
  const cyc = Math.sin(walkPhaseT * walkFreq);
  const cycCos = Math.cos(walkPhaseT * walkFreq);
  const armLag = Math.sin((walkPhaseT - 0.08) * walkFreq);

  const walkBobY = -Math.abs(cyc) * 3.2;
  const walkTorsoR = 1.6 * walkDir + cyc * 1.2;
  const walkHeadR = -0.8 * walkDir - cycCos * 1.0;

  const wLThighR = cyc * 15 * walkDir;
  const wRThighR = -cyc * 15 * walkDir;
  const wLShinR  = Math.max(0, -cycCos * walkDir) * 16 * walkDir;
  const wRShinR  = Math.max(0,  cycCos * walkDir) * 16 * walkDir;

  const wLArmR   = 12 - cyc * 14;
  const wLForeR  = -15 + armLag * 9;
  const wLHandR  = armLag * 5;
  const wRArmR   = -12 + cyc * 14;
  const wRForeR  = 15 - armLag * 9;
  const wRHandR  = -armLag * 5;

  // Blend between calm walk stride and expressive presenter pose + step articulation
  const rootTx  = lerp(standState.rootTx || 0, 0, walkEnv);
  const rootTy  = lerp(stepDipY, walkBobY, walkEnv);
  const lThighR = lerp((standState.lThighR ?? -2.0) - stepKneeBend * 0.6, wLThighR, walkEnv);
  const rThighR = lerp((standState.rThighR ??  2.0) + stepKneeBend * 0.8, wRThighR, walkEnv);
  const lShinR  = lerp((standState.lShinR  ??  1.2) + stepKneeBend * 0.5, wLShinR,  walkEnv);
  const rShinR  = lerp((standState.rShinR  ?? -1.2) - stepKneeBend * 0.7, wRShinR,  walkEnv);
  const torsoTy = standState.torsoTy + Math.sin(t * 2.2) * 0.9;
  const torsoR  = lerp(standState.torsoR + speakBeat * 0.45 + stepPulseEnv * 1.4, walkTorsoR, walkEnv);
  const headTx  = lerp(standState.headTx + speakBeat * 0.35, 1.0 * walkDir, walkEnv);
  const headTy  = standState.headTy + Math.cos(t * 2.2) * 0.6;
  const headR   = lerp(standState.headR + speakBeat * 0.85, walkHeadR, walkEnv);
  const lookX   = lerp((standState.lookX || 0) + Math.sin(t * 1.6) * 0.55, 1.8 * walkDir, walkEnv);
  const lookY   = lerp((standState.lookY || 0) + Math.cos(t * 1.9) * 0.35, -0.3, walkEnv);

  const lArmR   = lerp(standState.lArmR  + speakBeat * 1.1, wLArmR,  walkEnv);
  const lForeR  = lerp(standState.lForeR - speakBeat * 1.6, wLForeR, walkEnv);
  const lHandR  = lerp(standState.lHandR + speakBeat * 1.2, wLHandR, walkEnv);
  const rArmR   = lerp(standState.rArmR  - speakBeat * 1.3, wRArmR,  walkEnv);
  const rForeR  = lerp(standState.rForeR + speakBeat * 1.9, wRForeR, walkEnv);
  const rHandR  = lerp(standState.rHandR - speakBeat * 1.4, wRHandR, walkEnv);

  const lVec = lerpHandVec(standState.lVec, HAND_VECS.relaxed, walkEnv);
  const rVec = lerpHandVec(standState.rVec, HAND_VECS.relaxed, walkEnv);

  ch.root.x = rootTx;
  ch.root.y = rootTy;
  ch.root.apply();

  if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    ch.Lthigh.r = lThighR; ch.Lthigh.apply();
    ch.Rthigh.r = rThighR; ch.Rthigh.apply();
    ch.Lshin.r  = lShinR;  ch.Lshin.apply();
    ch.Rshin.r  = rShinR;  ch.Rshin.apply();
    ch.Lfoot.r  = -(lThighR + lShinR) * 0.32; ch.Lfoot.apply();
    ch.Rfoot.r  = -(rThighR + rShinR) * 0.32; ch.Rfoot.apply();
  }

  ch.torso.tx = 0; ch.torso.ty = torsoTy; ch.torso.r = torsoR; ch.torso.apply();
  ch.head.tx  = headTx; ch.head.ty = headTy; ch.head.r = headR; ch.head.apply();

  if (ch.__headTurnG) {
    const gx = (ch.__baseGazeX || 0) + lookX;
    const gy = (ch.__baseGazeY || 0) + lookY;
    ch.__headTurnG.setAttribute('transform', 'translate(' + gx.toFixed(2) + ', ' + gy.toFixed(2) + ')');
  }

  if (ch.Larm && ch.Lfore && ch.Lhand) {
    ch.Larm.r  = lArmR;  ch.Larm.apply();
    ch.Lfore.r = lForeR; ch.Lfore.apply();
    ch.Lhand.r = lHandR; ch.Lhand.apply();
    applyHandVecDeterministic(ch.Lhand, lVec);
  }
  if (ch.Rarm && ch.Rfore && ch.Rhand) {
    ch.Rarm.r  = rArmR;  ch.Rarm.apply();
    ch.Rfore.r = rForeR; ch.Rfore.apply();
    ch.Rhand.r = rHandR; ch.Rhand.apply();
    applyHandVecDeterministic(ch.Rhand, rVec);
  }

  // Dynamic Storytelling Dual Question-Mark Icons Flanking Main Character's Head (`ch._storyCueG` — Left Sharp 94px `?` + Right Larger 142px Gaussian-Blurred DoF `?`, ZERO Bubble Background!)
  if (!ch._storyCueG && ch.place && ch.place.parentNode) {
    const cueG = G({ opacity: '0', 'data-self-tf': '1' }, ch.place.parentNode);

    // 1) Left Question Mark (`kepala kiri karakter`): Sharp focal plane, 94px, tilted -14°
    const leftPosG = G({ 'data-self-tf': '1' }, cueG);
    const leftTiltG = G({ transform: 'rotate(-14)' }, leftPosG);
    const cueTxt = TX(0, 26, '?', 94, CORAL_ALERT, leftTiltG, {
      weight: 600,
      'letter-spacing': '0em',
      filter: 'url(#cardShadow)'
    });

    // 2) Right Question Mark (`sebelah kanan kepala karakter`): Larger size (`142px`), Gaussian Blur (`url(#dofQuestionBlur)`) for optical Depth of Field!
    const rightPosG = G({ 'data-self-tf': '1' }, cueG);
    const rightTiltG = G({ transform: 'rotate(16)' }, rightPosG);
    const cueTxtRight = TX(0, 38, '?', 142, CORAL_ALERT, rightTiltG, {
      weight: 600,
      'letter-spacing': '0em',
      filter: 'url(#dofQuestionBlur)'
    });

    ch._storyCueG = cueG;
    ch._storyCueLeftPos = leftPosG;
    ch._storyCueRightPos = rightPosG;
    ch._storyCueTxt = cueTxt;
    ch._storyCueTxtRight = cueTxtRight;
  }
  if (ch._storyCueG) {
    let cueEnv = 0;
    let cueEnvRight = 0;
    let cueSym = '?';
    for (let i = 0; i < poses.length; i++) {
      const mSym = poses[i].manpu;
      if (!mSym) continue;
      const segStart = poses[i].t;
      const segEnd = (i + 1 < poses.length) ? poses[i + 1].t : (stageStartT + 7.80);
      if (t >= segStart - 0.05 && t <= segEnd + 0.40) {
        const fIn  = easeInOutCubic(clamp01((t - segStart) / 0.38));
        const fOut = 1 - easeInOutCubic(clamp01((t - segEnd) / 0.38));
        const env  = fIn * fOut * clamp01(1 - walkEnv * 2.5);
        const fInR = easeInOutCubic(clamp01((t - (segStart + 0.08)) / 0.40));
        const envR = fInR * fOut * clamp01(1 - walkEnv * 2.5);
        if (env > cueEnv) {
          cueEnv = env;
          cueEnvRight = envR;
          cueSym = mSym;
        }
      }
    }
    if (cueEnv > 0.01) {
      if (ch._storyCueTxt.textContent !== cueSym) {
        ch._storyCueTxt.textContent = cueSym;
        ch._storyCueTxtRight.textContent = cueSym;
      }
      // Left `?` positioned cleanly beside the LEFT of the character's head (`0% overlap` with hair)
      const lx = finalX - 136 * sc;
      const ly = finalY - 462 * sc + Math.sin(t * 3.0) * 4.0;
      const lScale = (0.86 + 0.14 * cueEnv) * sc;
      ch._storyCueLeftPos.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ') scale(' + lScale.toFixed(3) + ')');

      // Right `?` (larger + Gaussian Blur DoF) positioned cleanly beside the RIGHT of the character's head (`0% overlap` with hair)
      const rx = finalX + 142 * sc;
      const ry = finalY - 468 * sc + Math.cos(t * 2.6) * 5.2;
      const rScale = (0.84 + 0.16 * cueEnvRight) * sc;
      ch._storyCueRightPos.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ') scale(' + rScale.toFixed(3) + ')');
      ch._storyCueRightPos.setAttribute('opacity', (cueEnvRight * 0.90).toFixed(3));

      ch._storyCueG.setAttribute('opacity', (cueEnv * 0.98).toFixed(3));
    } else {
      ch._storyCueG.setAttribute('opacity', '0');
    }
  }

  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const blinkCyc = (t + 0.65 + ph * 1.7) % 3.6;
  const isFullBlink = blinkCyc >= 3.40 && blinkCyc <= 3.48;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.36 && blinkCyc < 3.40) || (blinkCyc > 3.48 && blinkCyc <= 3.52));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// 1B. LEMO-OPUSCAR 2D FLAT ANIMATION ORNAMENTS & LIVING WORLD HELPERS (`midcentury-toon` + `pictogram-motion` + `memphis-diorama`)
function drawFlatAtomicSunburst(parent, cx, cy, rOuter = 110, rInner = 36, numRays = 16, col = GOLD_ACCENT, op = 0.14, speed = 12) {
  const wrap = G({ transform: 'translate(' + cx + ',' + cy + ')', opacity: op.toFixed(2), 'data-self-tf': '1' }, parent);
  const rotG = G({}, wrap);
  const step = (Math.PI * 2) / numRays;
  const halfW = step * 0.28;
  let d = '';
  for (let i = 0; i < numRays; i++) {
    const a0 = i * step - halfW;
    const a1 = i * step + halfW;
    const x0 = Math.cos(a0) * rInner, y0 = Math.sin(a0) * rInner;
    const x1 = Math.cos(a0) * rOuter, y1 = Math.sin(a0) * rOuter;
    const x2 = Math.cos(a1) * rOuter, y2 = Math.sin(a1) * rOuter;
    const x3 = Math.cos(a1) * rInner, y3 = Math.sin(a1) * rInner;
    d += 'M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L ' + x3.toFixed(1) + ' ' + y3.toFixed(1) + ' Z ';
  }
  PA(d, col, rotG);
  ANIM((t) => {
    rotG.setAttribute('transform', 'rotate(' + ((t * speed) % 360).toFixed(1) + ')');
  });
  return wrap;
}

function drawPictogramSlidingFrieze(parent, yTop = 58, cell = 64, c1 = '#2796A3', c2 = '#FFD56B', c3 = '#5CE1E6', op = 0.18, dir = 1) {
  const wrap = G({ opacity: op.toFixed(2), 'data-self-tf': '1' }, parent);
  const rowG = G({}, wrap);
  for (let i = -6; i <= 36; i++) {
    const x = i * cell;
    const kind = ((i % 4) + 4) % 4;
    if (kind === 0) {
      CI(x + cell * 0.5, yTop + cell * 0.5, cell * 0.34, c1, rowG);
      CI(x + cell * 0.5, yTop + cell * 0.5, cell * 0.15, c2, rowG);
    } else if (kind === 1) {
      PA('M ' + (x + 8) + ' ' + (yTop + cell - 8) + ' A ' + (cell * 0.42) + ' ' + (cell * 0.42) + ' 0 0 1 ' + (x + cell - 8) + ' ' + (yTop + cell - 8) + ' Z', c2, rowG);
    } else if (kind === 2) {
      R(x + 12, yTop + 14, cell - 24, cell - 28, c3, 10, rowG);
      CI(x + cell * 0.5, yTop + cell * 0.5, 6, c1, rowG);
    } else {
      PA('M ' + (x + cell * 0.5) + ' ' + (yTop + 10) + ' L ' + (x + cell - 10) + ' ' + (yTop + cell * 0.5) + ' L ' + (x + cell * 0.5) + ' ' + (yTop + cell - 10) + ' L ' + (x + 10) + ' ' + (yTop + cell * 0.5) + ' Z', c1, rowG);
    }
  }
  ANIM((t) => {
    const shift = ((t * 22 * dir) % (cell * 4)).toFixed(1);
    rowG.setAttribute('transform', 'translate(' + shift + ', 0)');
  });
  return wrap;
}

function drawLivingWindowCityscape(parent, x, y, w, h, bldCol1 = '#A9C9DC', bldCol2 = '#8AB4CC', cloudCol = '#FFFFFF') {
  const g = G({}, parent);
  // 2D Flat Skyline Silhouettes inside window pane
  const baseBlds = [
    { rx: 0.06, rw: 0.16, rh: 0.44, c: bldCol1 },
    { rx: 0.20, rw: 0.18, rh: 0.62, c: bldCol2 },
    { rx: 0.36, rw: 0.15, rh: 0.48, c: bldCol1 },
    { rx: 0.50, rw: 0.20, rh: 0.68, c: bldCol2 },
    { rx: 0.68, rw: 0.16, rh: 0.52, c: bldCol1 },
    { rx: 0.82, rw: 0.14, rh: 0.38, c: bldCol2 }
  ];
  baseBlds.forEach((b, idx) => {
    const bx = x + w * b.rx;
    const bw = w * b.rw;
    const bh = h * b.rh;
    const by = y + h - bh;
    R(bx, by, bw, bh, b.c, 4, g, { opacity: 0.55 });
    // Tiny warm 2D flat lit windows
    if (idx % 2 === 1) {
      R(bx + bw * 0.22, by + 18, bw * 0.22, 8, '#FFE28A', 2, g, { opacity: 0.85 });
      R(bx + bw * 0.56, by + 36, bw * 0.22, 8, '#FFE28A', 2, g, { opacity: 0.85 });
    }
  });
  // Drifting 2D Flat Pill Clouds (`memphis-diorama` §5 procedural motion)
  const c1 = R(x + w * 0.18, y + h * 0.16, 68, 20, cloudCol, 10, g, { opacity: 0.82, 'data-self-tf': '1' });
  const c2 = R(x + w * 0.58, y + h * 0.25, 84, 22, cloudCol, 11, g, { opacity: 0.76, 'data-self-tf': '1' });
  ANIM((t) => {
    const dx1 = Math.sin(t * 0.55 + x * 0.01) * 22;
    const dx2 = Math.cos(t * 0.45 + x * 0.02) * 26;
    c1.setAttribute('transform', 'translate(' + dx1.toFixed(1) + ', 0)');
    c2.setAttribute('transform', 'translate(' + dx2.toFixed(1) + ', 0)');
  });
  return g;
}

const SCENE_HUD_META = [
  { num: '01', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'KORIDOR UTAMA MARKETING & CRM', col: TEAL_LIGHT },
  { num: '02', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'RUANG 01 · ARSIP & TEMUAN', col: CORAL_ALERT },
  { num: '03', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'RUANG 02 · STUDIO NAVIGASI', col: GOLD_ACCENT },
  { num: '04', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 03 · LAB PERUMUSAN OPSI', col: TEAL_LIGHT },
  { num: '05', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 04 · HUB OMNICHANNEL', col: MINT_OK },
  { num: '06', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 05 · STUDIO PELATIHAN & SOP', col: GOLD_ACCENT },
  { num: '07', chap: 'BAB 01 · RISIKO KUSTOMISASI', room: 'RUANG 06 · LAB ARSITEKTUR IT', col: CORAL_ALERT },
  { num: '08', chap: 'BAB 01 · SOLUSI PROPORSIONAL', room: 'RUANG 07 · ARENA KOMPARASI CRM', col: MINT_OK },
  { num: '09', chap: 'BAB 02 · UJI KELAYAKAN OPSI', room: 'RUANG 08 · RAPAT EVALUASI OTS', col: GOLD_ACCENT },
  { num: '10', chap: 'BAB 02 · UJI KELAYAKAN 3 ASPEK', room: 'RUANG 09 · AMFITEATER 3 DIMENSI', col: TEAL_LIGHT },
  { num: '11', chap: 'BAB 02 · UJI PENGALAMAN PELANGGAN', room: 'RUANG 10 · GALERI SIMULASI VS REALITA', col: MINT_OK },
  { num: '12', chap: 'BAB 02 · EVALUASI PENGALAMAN CX', room: 'RUANG 11 · LAB PENGUJIAN CX', col: CORAL_ALERT },
  { num: '13', chap: 'BAB 03 · SINTESIS ANALISIS KB 3', room: 'RUANG 12 · KORIDOR SINTESIS', col: GOLD_ACCENT },
  { num: '14', chap: 'BAB 03 · LAPORAN REKOMENDASI', room: 'RUANG 13 · PAVILIUN DOKUMEN', col: TEAL_LIGHT },
  { num: '15', chap: 'BAB 03 · AKUNTABILITAS TIM', room: 'RUANG 14 · PODIUM PENGESAHAN', col: GOLD_ACCENT },
  { num: '16', chap: 'BAB 03 · SERAH TERIMA KELUARAN', room: 'RUANG 15 · LOBBY PENYERAHAN', col: MINT_OK },
  { num: '17', chap: 'BAB 03 · RANGKUMAN EKSEKUTIF', room: 'RUANG 16 · AUDITORIUM KEYNOTE', col: TEAL_LIGHT },
  { num: '18', chap: 'PENUTUP · DIVISI MARKETING & CRM', room: 'PLAZA UTAMA TIM CRM', col: GOLD_ACCENT }
];

function drawStorylineThread(hero, slotIdx, isDark = false, accentCol = TEAL_LIGHT) {
  // Clean 2D Flat Canvas: Decorative full-screen dashed storyline threads removed so visuals stay uncluttered!
  if (!hero) return;
}

function drawLemoBroadcastHudAndTransitions(stage, slotIdx, isDark = false) {
  // Clean Human-Crafted Storytelling View: Top AI dashboard HUD bars & shutter wipes removed so camera transitions shine!
  if (!stage || stage._hasLemoHud) return;
  stage._hasLemoHud = true;
}

// 2. DEDICATED FLOOR PLANE (`floorG`) + DEFOCUSED BACK-WALL GLASS DOORWAYS (`bgMid`) + NEAR-LENS BOKEH FOREGROUND (`fgBokeh`)
function drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftRoomCode, rightRoomCode, isDark = false, accentCol = TEAL_LIGHT, floorPalette = null) {
  const frameCol = isDark ? '#324B82' : '#7FAABF';
  const glassCol = isDark ? 'rgba(92, 225, 230, 0.12)' : 'rgba(255, 255, 255, 0.66)';

  const baseCol   = (floorPalette && floorPalette.base)   || (isDark ? '#091026' : '#112248');
  const apronCol  = (floorPalette && floorPalette.apron)  || (isDark ? '#101D42' : '#172E5E');
  const runnerCol = (floorPalette && floorPalette.runner) || (isDark ? '#162856' : '#1D3972');
  const skirtCol  = (floorPalette && floorPalette.skirt)  || (isDark ? '#1A2D5C' : '#C2D5E4');

  // A0. BACKGROUND MID-PLANE DEPTH ELEMENTS (`bgMid` — Blurred by `#dofMid` behind the characters!)
  if (bgMid) {
    // Subtle background office credenzas & potted plants along the back wall (`y = 695..780`) so DoF blur is tangibly visible behind characters
    const credCol = isDark ? '#14224A' : '#C8DCEB';
    const credTop = isDark ? '#243B74' : '#9BBCD4';
    R(255, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(250, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    R(1475, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(1470, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    drawOfficePlant(bgMid, 185, 756, 0.82);
    drawOfficePlant(bgMid, 1735, 756, 0.82);

    // Back-wall Glass Doorway Frames placed in `bgMid` (pure 2D flat color planes without heavy stroke)
    const leftDoorBg = G({}, bgMid);
    R(24, 265, 130, 533, glassCol, 12, leftDoorBg);
    R(24, 353, 130, 4, frameCol, 0, leftDoorBg, { opacity: 0.45 });
    R(130, 515, 8, 56, GOLD_ACCENT, 4, leftDoorBg);

    const rightDoorBg = G({}, bgMid);
    R(1766, 265, 130, 533, glassCol, 12, rightDoorBg);
    R(1766, 353, 130, 4, frameCol, 0, rightDoorBg, { opacity: 0.45 });
    R(1782, 515, 8, 56, GOLD_ACCENT, 4, rightDoorBg);

    // Aerial Perspective Depth Veil & Wall-Base Ambient Occlusion Cushion (`y = 752..798`) for rich figure-ground separation
    R(-480, -320, 2880, 1118, isDark ? 'rgba(7, 13, 32, 0.22)' : 'rgba(236, 245, 253, 0.22)', 0, bgMid);
    R(-480, 756, 2880, 42, isDark ? 'rgba(5, 10, 26, 0.42)' : 'rgba(15, 28, 62, 0.16)', 0, bgMid);
  }

  // A. LAYER 2 — LANTAI (`floorG` inside `hero` at 1.00x — 100% Tack-Sharp so character feet & desks NEVER slip!)
  // 1) Architectural Skirting / Baseboard (`y = 780..798`)
  R(-480, 780, 2880, 18, skirtCol, 0, floorG);
  LN('M -480 780 L 2400 780', isDark ? '#2B4684' : '#9EBBD2', 2.2, floorG);

  // 2) Main 2D Flat Floor Plane (`y = 798..1280`) + Upper Studio Floor Apron (`y = 798..858`)
  R(-480, 798, 2880, 482, baseCol, 0, floorG);
  R(-480, 798, 2880, 58,  apronCol, 0, floorG);

  // 2B) `memphis-diorama` Staggered Halftone Dot Field along Floor Apron (`y = 804..852`)
  const dotG = G({ opacity: '0.22' }, floorG);
  for (let dx = -360; dx <= 2280; dx += 48) {
    CI(dx, 806, 2.4, accentCol, dotG);
    CI(dx + 24, 852, 2.4, GOLD_ACCENT, dotG);
  }

  // 3) 2D Flat Perspective Floor Tile Lines (`y = 798 -> 1220`)
  for (let fx = -240; fx <= 2160; fx += 240) {
    const botX = 960 + (fx - 960) * 1.42;
    LN('M ' + fx + ' 798 L ' + botX.toFixed(0) + ' 1220', isDark ? 'rgba(92,225,230,0.13)' : 'rgba(92,225,230,0.16)', 1.8, floorG);
  }

  // 4) Studio Floor Runner Strip (`y = 812..846`) + Animated Directional Guide Chevrons (`»`)
  R(-360, 812, 2640, 34, runnerCol, 0, floorG);
  LN('M -360 812 L 2280 812', accentCol, 2.4, floorG, { opacity: 0.78 });
  LN('M -360 846 L 2280 846', GOLD_ACCENT, 2.0, floorG, { opacity: 0.60 });
  const chevrons = [];
  for (let cx = 220; cx <= 1700; cx += 185) {
    const chv = PA('M ' + (cx - 8) + ' 822 L ' + (cx + 2) + ' 829 L ' + (cx - 8) + ' 836 M ' + (cx + 4) + ' 822 L ' + (cx + 14) + ' 829 L ' + (cx + 4) + ' 836', 'none', floorG, {
      stroke: accentCol, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.28'
    });
    chevrons.push(chv);
  }
  ANIM((t) => {
    for (let i = 0; i < chevrons.length; i++) {
      const wave = 0.20 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.8 - i * 0.7), 2);
      chevrons[i].setAttribute('opacity', wave.toFixed(2));
    }
  });

  // 5) Crisp Floor Horizon Line (`y = 798`)
  LN('M -480 798 L 2400 798', accentCol, 4.5, floorG);

  // B. LAYER 3 — LATAR DEPAN (`fgBokeh` at 1.45x Parallax — Clean Architectural Proscenium Framing, ZERO Lens Flare / Bokeh Orbs!)
  if (fgBokeh) {
    const fgCol = '#0C1838';
    const fgTrim = '#2796A3';

    // Left & Right Foreground Proscenium Architectural Pillars (`x = -120..16` & `x = 1904..2040`)
    R(-120, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(12, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });
    R(1904, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(1903, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });

    // Bottom-Left Foreground Botanical Planter Silhouette (`x = -30..85, y = 925..1120` — animated gentle wind sway!)
    const fgLeftPlant = G({ transform: 'translate(22, 1065)' }, fgBokeh);
    PA('M -36 0 L 36 0 L 28 65 L -28 65 Z', '#0A1530', fgLeftPlant);
    const leftLeaves = G({ 'data-self-tf': '1' }, fgLeftPlant);
    PA('M -6 2 C -38 -36 -52 -82 -24 -108 C -2 -86 4 -42 -6 2 Z', '#134E5E', leftLeaves);
    PA('M 6 0 C 4 -48 28 -96 58 -112 C 52 -72 30 -32 6 0 Z', '#1E7888', leftLeaves);
    PA('M 0 4 C -16 -38 -4 -84 18 -102 C 26 -68 16 -28 0 4 Z', '#2796A3', leftLeaves);

    // Bottom-Right Foreground Botanical Planter Silhouette (`x = 1835..1950, y = 925..1120`)
    const fgRightPlant = G({ transform: 'translate(1898, 1065) scale(-1, 1)' }, fgBokeh);
    PA('M -36 0 L 36 0 L 28 65 L -28 65 Z', '#0A1530', fgRightPlant);
    const rightLeaves = G({ 'data-self-tf': '1' }, fgRightPlant);
    PA('M -6 2 C -38 -36 -52 -82 -24 -108 C -2 -86 4 -42 -6 2 Z', '#134E5E', rightLeaves);
    PA('M 6 0 C 4 -48 28 -96 58 -112 C 52 -72 30 -32 6 0 Z', '#1E7888', rightLeaves);
    PA('M 0 4 C -16 -38 -4 -84 18 -102 C 26 -68 16 -28 0 4 Z', '#2796A3', rightLeaves);

    ANIM((t) => {
      const swL = (Math.sin(t * 1.85) * 3.4).toFixed(2);
      const swR = (Math.cos(t * 1.75 + 0.9) * 3.4).toFixed(2);
      leftLeaves.setAttribute('transform', 'rotate(' + swL + ')');
      rightLeaves.setAttribute('transform', 'rotate(' + swR + ')');
    });
  }
}

// 3. SEVEN MARKETING & CRM OFFICE STUDIO SETS (100% UNIFIED COLOR PALETTE & STEADY LIGHTING ACROSS ALL SCENES — ZERO SUDDEN COLOR/LIGHTING SHIFTS!)
function buildRealWorldWorkspace(stage, theme = 'marketing_war_room_editorial', tourDoors = null) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const slotIdx = Math.max(0, Math.min(17, Math.round((stage.startT || 0) / 15.0)));
  const isDark = false;

  // Create the dedicated Floor group (`floorG`) as the FIRST child of `hero` (`1.00x` parallax)
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
  const floorAccent = '#2796A3';
  const floorPalette = { base: '#112248', apron: '#172E5E', runner: '#1D3972', skirt: '#C2D5E4' };

  // LAYER 1 — LATAR BELAKANG (`bgFar` 0.25x & `bgMid` 0.55x: Unified Studio Wall Palette `#E6F2FA` / `#D4E6F4` + Smooth Contextual Window Daylight Glow)
  R(-480, -320, 2880, 1220, '#E6F2FA', 0, bgFar);
  PA('M -480 -140 L 2400 -140 L 2020 140 L -100 140 Z', '#D8E9F5', bgFar);
  R(-480, 650, 2880, 260, '#D4E6F4', 0, bgMid);
  const winGlowEl = EL(960, 410, 740, 285, 'rgba(255, 250, 228, 0.24)', bgMid, { 'data-self-tf': '1' });
  ANIM((t) => {
    const gOp = (0.20 + 0.04 * Math.sin(t * 0.9 + slotIdx * 0.5)).toFixed(3);
    winGlowEl.setAttribute('opacity', gOp);
  });

  if (theme === 'office_corridor_tour_start') {
    [
      { x: 210, w: 390, lbl: 'DIVISI MARKETING & CRM' },
      { x: 665, w: 430, lbl: 'UNIT ANALISIS & PRIORITAS' },
      { x: 1160, w: 430, lbl: 'UNIT SOLUSI & REKOMENDASI' }
    ].forEach((win, idx) => {
      R(win.x, 175, win.w, 545, idx === 1 ? '#DCF0FA' : '#E8F5FB', 18, bgMid);
      drawLivingWindowCityscape(bgMid, win.x + 12, 235, win.w - 24, 355, '#9BC3D8', '#7AA8C2', '#FFFFFF');
      R(win.x, 299, win.w, 3, '#B2D4E6', 0, bgMid);
      R(win.x, 594, win.w, 3, '#B2D4E6', 0, bgMid);
      const sw = Math.max(190, win.lbl.length * 8.2 + 32);
      R(win.x + win.w / 2 - sw / 2, 190, sw, 28, NAVY_DEEP, 14, bgMid);
      TX(win.x + win.w / 2, 209, win.lbl, 10.5, TEAL_LIGHT, bgMid, { weight: 600, 'letter-spacing': '0.055em' });
    });
    drawOfficePlant(bgMid, 170, 745, 0.84);
    drawOfficePlant(bgMid, 1745, 745, 0.84);
  } else if (theme === 'marketing_war_room_editorial') {
    [340, 960, 1580].forEach((ax, idx) => {
      PA('M ' + (ax - 185) + ' 735 L ' + (ax - 185) + ' 295 A 185 185 0 0 1 ' + (ax + 185) + ' 295 L ' + (ax + 185) + ' 735 Z',
        idx === 1 ? '#DDF0F8' : '#E5F2F8', bgMid);
      drawLivingWindowCityscape(bgMid, ax - 165, 310, 330, 420, '#9EC4D8', '#7FAAC2', '#FFFFFF');
    });
  } else if (theme === 'crm_blueprint_drafting_lab') {
    [360, 960, 1560].forEach((wx, idx) => {
      R(wx - 170, 210, 340, 460, idx === 1 ? '#DCF0FA' : '#E5F3FB', 16, bgMid);
      drawLivingWindowCityscape(bgMid, wx - 154, 230, 308, 420, '#9CC2D6', '#7DA8C0', '#FFFFFF');
    });
  } else if (theme === 'it_architecture_stress_arena') {
    [220, 1640].forEach((sx) => {
      R(sx, 210, 96, 460, '#BFD6E8', 10, bgMid);
      for (let sy = 235; sy <= 620; sy += 42) {
        R(sx + 14, sy, 68, 22, '#E8F3FA', 5, bgMid);
        CI(sx + 28, sy + 11, 4, '#2796A3', bgMid);
        R(sx + 42, sy + 8, 30, 6, '#8AB2CC', 3, bgMid);
      }
    });
  } else if (theme === 'circular_strategy_amphitheater') {
    [360, 960, 1560].forEach((ax, idx) => {
      R(ax - 175, 200, 350, 480, idx === 1 ? '#DCF0FA' : '#E6F4FB', 18, bgMid);
      drawLivingWindowCityscape(bgMid, ax - 158, 220, 316, 440, '#9BC3D8', '#7BA7C0', '#FFFFFF');
    });
  } else if (theme === 'customer_experience_glass_pavilion') {
    [360, 960, 1560].forEach((px, i) => {
      const pr = i === 1 ? 210 : 165;
      CI(px, 415, pr, '#DCF0FA', bgMid);
      drawLivingWindowCityscape(bgMid, px - pr * 0.72, 415 - pr * 0.45, pr * 1.44, pr * 0.95, '#98C0D6', '#78A6C0', '#FFFFFF');
    });
  } else {
    [340, 960, 1580].forEach((ax, idx) => {
      PA('M ' + (ax - 185) + ' 735 L ' + (ax - 185) + ' 295 A 185 185 0 0 1 ' + (ax + 185) + ' 295 L ' + (ax + 185) + ' 735 Z',
        idx === 1 ? '#DCF0FA' : '#E6F4FB', bgMid);
      drawLivingWindowCityscape(bgMid, ax - 165, 310, 330, 420, '#9BC3D8', '#7BA7C0', '#FFFFFF');
    });
  }

  // LAYER 2 (LANTAI `floorG`), MID-BACKGROUND DOORWAYS (`bgMid`), & LAYER 3 (LATAR DEPAN `fgBokeh`)
  const leftLbl = tourDoors ? tourDoors[0] : '';
  const rightLbl = tourDoors ? tourDoors[1] : '';
  drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftLbl, rightLbl, isDark, floorAccent, floorPalette);

  // Continuous Cross-Scene Storytelling Thread (`drawStorylineThread` linking rooms horizontally!)
  drawStorylineThread(hero, slotIdx, isDark, floorAccent);

  // LAYER 4 (SCREEN-LOCKED `stage.ui`)
  drawLemoBroadcastHudAndTransitions(stage, slotIdx, isDark);

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

// 3B. FULL-FOCUS MOTION & INFOGRAPHIC STAGE (`buildFocusedInfographicStage` — 100% Unified Studio Palette, Zero Dark/Color Flashes, Zero Bokeh Orbs!)
function buildFocusedInfographicStage(stage, styleMode = 'blueprint_grid', headerTitle = '', headerSub = '', accentCol = TEAL_LIGHT) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isInfographicStage = true;
  const slotIdx = Math.max(0, Math.min(17, Math.round((stage.startT || 0) / 15.0)));
  const isDark = false;
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);

  // Unified Studio Wall Background (`#E6F2FA`) across all infographic scenes so transitions never flash color!
  R(-480, -320, 2880, 1720, '#E6F2FA', 0, bgFar);

  if (styleMode === 'split_comparison_arena') {
    // Left & Right Symmetric Light Artboards (`#F7FCFE` — zero dark/purple half-screen flash!)
    R(90, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
    R(974, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
  } else {
    // Unified Clean Full-Screen 2D Flat Artboard (`1740x900` centered at `960, 536` — consistent `#F7FCFE` across all infographic scenes!)
    R(90, 86, 1740, 900, '#F7FCFE', 28, hero, {
      filter: 'url(#cardShadow)'
    });
  }

  // Continuous Golden-Teal Storytelling Thread flowing across the infographic board (`y = 515`)
  drawStorylineThread(hero, slotIdx, isDark, accentCol);

  // Clean Editorial Context Header Bar at Top of Artboard (`y = 142` — animated entrance + breathing float!)
  if (headerTitle) {
    const hdrWrap = G({ transform: 'translate(960, 142)' }, hero);
    const hdrRev = REV(hdrWrap, (stage.startT || 0) + 0.12, 0, -10);
    const hdrG = G({ 'data-self-tf': '1' }, hdrRev);
    const hw = Math.max(540, headerTitle.length * 12.0 + (headerSub ? headerSub.length * 10.0 + 140 : 90));
    R(-hw / 2, -26, hw, 52, '#121E3E', 14, hdrG, {
      filter: 'url(#cardShadow)'
    });
    const hdrDot = CI(-hw / 2 + 26, 0, 6.5, accentCol, hdrG, { 'data-self-tf': '1' });
    TX(0, 6, headerTitle, 16.5, WHITE, hdrG, { weight: 600, 'letter-spacing': '0.038em' });
    ANIM((t) => {
      const bob = (Math.sin(t * 2.1) * 1.6).toFixed(2);
      const dotR = (6.5 * (0.92 + 0.12 * Math.sin(t * 3.4))).toFixed(2);
      hdrG.setAttribute('transform', 'translate(0,' + bob + ')');
      hdrDot.setAttribute('r', dotR);
    });
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

/* ============================================================================
   HUMAN-CRAFTED EDITORIAL MOTION GRAPHICS PRIMITIVES (ZERO AI CLICHÉS & ZERO UNDERLINE!)
   - High-contrast readable Poppins typography, rounded editorial cards (`rx = 14`),
     zero text underlines, and zero redundant floating badge clutter!
============================================================================ */

// 1. 2.5D Isometric Architectural Platform / Pedestal (Clean 2D Flat Planes — Zero Stroke & Zero Dashed Ring, 100% Animated!)
function drawIsoPedestal(parent, x, y, w = 220, h = 42, depth = 30, topCol = '#FFFFFF', leftCol = '#D5E5F2', rightCol = '#B5CCE0', accentCol = TEAL_LIGHT, t0 = 0) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const g = t0 > 0 ? REV(wrap, t0, 0, 12) : G({}, wrap);
  const hw = w / 2;
  const shadEl = EL(0, h + 10, hw * 0.92, 14, 'rgba(10, 22, 54, 0.20)', g, { 'data-self-tf': '1' });
  const bodyG = G({ 'data-self-tf': '1' }, g);
  PA('M ' + (-hw) + ' 0 L 0 ' + (-depth) + ' L ' + hw + ' 0 L 0 ' + depth + ' Z', topCol, bodyG);
  PA('M ' + (-hw) + ' 0 L 0 ' + depth + ' L 0 ' + (depth + h) + ' L ' + (-hw) + ' ' + h + ' Z', leftCol, bodyG);
  PA('M 0 ' + depth + ' L ' + hw + ' 0 L ' + hw + ' ' + h + ' L 0 ' + (depth + h) + ' Z', rightCol, bodyG);
  const coreDisc = EL(0, 0, hw * 0.50, depth * 0.48, accentCol, bodyG, { opacity: 0.22, 'data-self-tf': '1' });
  ANIM((t) => {
    const bob = (Math.sin(t * 2.2 + x * 0.01) * 1.8).toFixed(2);
    const pulseOp = (0.18 + 0.08 * Math.sin(t * 3.1 + x * 0.02)).toFixed(3);
    bodyG.setAttribute('transform', 'translate(0,' + bob + ')');
    coreDisc.setAttribute('opacity', pulseOp);
    shadEl.setAttribute('rx', (hw * 0.92 * (1.0 - Math.sin(t * 2.2 + x * 0.01) * 0.03)).toFixed(1));
  });
  return g;
}

// 2. Rotating Circular Kinetic Orbital Node (Zero Dashed Ring, Zero Flash Ring, Selective Focus Stroke, Zero Nested REV!)
function drawKineticOrbitalNode(parent, x, y, r, accentCol, stepLabel, titleTxt, subTxt, t0, isDark = false) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const orbRev = t0 > 0 ? REV(wrap, t0, 0, 14) : G({}, wrap);
  const floatG = G({ 'data-self-tf': '1' }, orbRev);

  CI(0, 0, r + 10, accentCol, floatG, { opacity: '0.12', 'data-self-tf': '1' });

  const satG = G({ 'data-self-tf': '1' }, floatG);
  CI(r + 13, 0, 5.5, accentCol, satG);
  CI(-(r + 13), 0, 5.5, GOLD_ACCENT, satG);

  // Stroke used ONLY when `isDark` (Visual Focus & Emphasis node); standard nodes use clean 2D flat fill + soft shadow!
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', floatG, mainCircleAttrs);
  CI(0, 0, r - 11, isDark ? '#1D356E' : '#EFF7FB', floatG);

  // Animated inner icon container (`iconHostG`) — any custom icon appended by the caller is automatically animated!
  const iconHostG = G({ 'data-self-tf': '1' }, floatG);

  // Only show top label on small icon-only satellite nodes (`!titleTxt`)
  if (stepLabel && !titleTxt) {
    const sw = Math.max(108, stepLabel.length * 9.8 + 34);
    const pillG = G({ 'data-self-tf': '1' }, floatG);
    R(-sw / 2, -r - 46, sw, 28, '#FFFFFF', 10, pillG, { filter: 'url(#cardShadow)' });
    CI(-sw / 2 + 13, -r - 32, 4.5, accentCol, pillG);
    TX(5, -r - 27, stepLabel, 12.2, NAVY_DEEP, pillG, { weight: 600, 'letter-spacing': '0.045em' });
  }

  // Clean Centered Editorial Card (`rx = 14`, sibling of `orbRev` so it NEVER double-scales!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.2 + 54, subTxt ? subTxt.length * 10.2 + 54 : 0);
    const bh = subTxt ? 66 : 48;
    const cyCard = r + 20 + bh / 2;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    const cardAttrs = { filter: 'url(#cardShadow)' };
    R(-bw / 2, -bh / 2, bw, bh, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, cardAttrs);
    if (subTxt) {
      TX(0, -bh / 2 + 27, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
      TX(0, -bh / 2 + 50, subTxt, 13.8, isDark ? '#C8DCF0' : '#485E7E', cardFloatG, { weight: 400, 'letter-spacing': '0.025em' });
    } else {
      TX(0, 6, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
    }
  }

  ANIM((t) => {
    const deg = ((t * 28) % 360).toFixed(1);
    satG.setAttribute('transform', 'rotate(' + (-deg) + ')');
    const bobY = (Math.sin(t * 2.4 + x * 0.01) * 3.0).toFixed(2);
    floatG.setAttribute('transform', 'translate(0,' + bobY + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.2 + x * 0.01) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return iconHostG;
}

// 3. Integrated Pedestal + Orbital Station (Zero Dashed Ring, Zero Flash Ring, Zero Nested REV!)
function drawPedestalOrbitalStation(parent, x, y, r, accentCol, stepLabel, titleTxt, subTxt, t0, isDark = false, iconType = 'check') {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);

  const cy = -76;
  const orbWrap = G({ transform: 'translate(0,' + cy + ')' }, wrap);
  const orbRev = t0 > 0 ? REV(orbWrap, t0, 0, 14) : G({}, orbWrap);
  const orbG = G({ 'data-self-tf': '1' }, orbRev);

  CI(0, 0, r + 9, accentCol, orbG, { opacity: '0.12', 'data-self-tf': '1' });

  const satG = G({ 'data-self-tf': '1' }, orbG);
  CI(r + 12, 0, 5, accentCol, satG);
  CI(-(r + 12), 0, 5, GOLD_ACCENT, satG);

  // Selective Focus Stroke only when `isDark` (emphasized primary station) is true
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', orbG, mainCircleAttrs);
  CI(0, 0, r - 10, isDark ? '#1D356E' : '#EFF7FB', orbG);

  // Upright circular stage container (`iconHostG`) — internal use-case scene elements animate independently!
  const iconHostG = G({ 'data-self-tf': '1' }, orbG);

  if (iconType === 'check') {
    drawAnimCheck(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, MINT_OK);
  } else if (iconType === 'cross') {
    drawAnimCross(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, CORAL_ALERT);
  }

  // B. 2.5D Isometric Pedestal sitting below the circle at `y = +42` (sibling inside `wrap`, zero double-scale!)
  drawIsoPedestal(wrap, 0, 42, Math.max(200, r * 2.5), 38, 26, '#FFFFFF', '#D8EEF5', '#B0D8E6', accentCol, t0 > 0 ? t0 + 0.06 : 0);

  // C. Clean Centered Editorial Card (`rx = 14`, sibling inside `wrap`, centered at local `0, 0`!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.2 + 54, subTxt ? subTxt.length * 10.2 + 54 : 0);
    const bh = subTxt ? 66 : 48;
    const cyCard = 98 + bh / 2;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    const cardAttrs = { filter: 'url(#cardShadow)' };
    R(-bw / 2, -bh / 2, bw, bh, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, cardAttrs);
    if (subTxt) {
      TX(0, -bh / 2 + 27, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
      TX(0, -bh / 2 + 50, subTxt, 13.8, isDark ? '#C8DCF0' : '#485E7E', cardFloatG, { weight: 400, 'letter-spacing': '0.025em' });
    } else {
      TX(0, 6, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
    }
  }

  ANIM((t) => {
    const deg = ((t * 28) % 360).toFixed(1);
    satG.setAttribute('transform', 'rotate(' + (-deg) + ')');
    const bobY = (Math.sin(t * 2.4 + x * 0.012) * 3.0).toFixed(2);
    orbG.setAttribute('transform', 'translate(0,' + bobY + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.2 + x * 0.012) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return iconHostG;
}

// 4. Clean Human-Crafted Editorial Typography Card (`rx = 14`, ZERO UNDERLINE, ZERO HORIZONTAL/VERTICAL LINE, Selective Focus Stroke, 100% Animated!)
function drawEditorialRibbon(parent, x, y, w, h, badgeTxt, titleTxt, subTxt, accentCol, t0, isDark = false, iconType = null) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const g = G({}, wrap);
  const floatG = G({ 'data-self-tf': '1' }, g);

  const cleanBadge = String(badgeTxt || '').trim();
  const isShortIndex = cleanBadge.length > 0 && cleanBadge.length <= 2;
  const leftPad = isShortIndex ? 72 : 42;
  const rightPad = iconType ? 66 : 32;
  const txtNeedW = Math.max(
    titleTxt ? Math.round(titleTxt.length * 11.8) : 0,
    subTxt ? Math.round(subTxt.length * 9.8) : 0
  );
  const W = Math.max(w, leftPad + txtNeedW + rightPad);
  const H = Math.max(h, subTxt ? 68 : 54);
  const hw = W / 2, hh = H / 2;

  // All editorial text cards use clean solid fill + soft shadow (`stroke: 'none'`, 0% border stroke!)
  const cardAttrs = { filter: 'url(#cardShadow)' };
  R(-hw, -hh, W, H, isDark ? '#15254E' : '#FFFFFF', 14, floatG, cardAttrs);

  const badgeCx = isShortIndex ? (-hw + 33) : (-hw + 22);
  const badgePulseG = G({ transform: 'translate(' + badgeCx.toFixed(1) + ', 0)', 'data-self-tf': '1' }, floatG);
  if (isShortIndex) {
    // Compact 38x38 rounded square index badge (`rx = 10`) centered at `(0, 0)` inside `badgePulseG`
    R(-19, -19, 38, 38, accentCol, 10, badgePulseG);
    TX(0, 6, cleanBadge, 14.5, NAVY_DEEP, badgePulseG, { weight: 600, 'letter-spacing': '0.03em' });
  } else {
    // Clean circular accent dot (zero line/bar!) centered at `(0, 0)` inside `badgePulseG`
    CI(0, 0, 6.5, accentCol, badgePulseG);
  }

  const tx = -hw + leftPad;
  if (subTxt) {
    TX(tx, -6, titleTxt, 18.0, isDark ? WHITE : '#121E3E', floatG, { weight: 600, anchor: 'start', 'letter-spacing': '0.032em' });
    TX(tx, 19, subTxt, 14.0, isDark ? '#C6DAEE' : '#485E7E', floatG, { weight: 400, anchor: 'start', 'letter-spacing': '0.028em' });
  } else {
    TX(tx, 7, titleTxt, 18.0, isDark ? WHITE : '#121E3E', floatG, { weight: 600, anchor: 'start', 'letter-spacing': '0.032em' });
  }

  const iconX = hw - 30;
  g.iconX = iconX;
  if (iconType === 'check') {
    drawAnimCheck(floatG, iconX, 0, t0 + 0.45, 16, WHITE, MINT_OK);
  } else if (iconType === 'cross') {
    drawAnimCross(floatG, iconX, 0, t0 + 0.45, 16, WHITE, CORAL_ALERT);
  }

  if (t0 > 0) REV(g, t0, -18, 0);
  ANIM((t) => {
    const bob = (Math.sin(t * 2.3 + x * 0.008 + y * 0.012) * 2.4).toFixed(2);
    floatG.setAttribute('transform', 'translate(0,' + bob + ')');
    const bPulse = (0.96 + 0.06 * Math.sin(t * 3.4 + y * 0.02)).toFixed(3);
    badgePulseG.setAttribute('transform', 'translate(' + badgeCx.toFixed(1) + ', 0) scale(' + bPulse + ')');
  });
  return floatG;
}

// 5. Animated Radial Speedometer / Gauge Dial (Stroke ONLY on Active Progress Arc for Visual Focus, Zero Nested REV!)
function drawRadialGaugeDial(parent, x, y, r, accentCol, pctTarget, valueTxt, titleTxt, t0, isDark = false) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const dialRev = t0 > 0 ? REV(wrap, t0, 0, 14) : G({}, wrap);
  const dialFloatG = G({ 'data-self-tf': '1' }, dialRev);

  // Outer dial circle uses pure 2D flat fill + soft shadow (zero outer border stroke!)
  CI(0, 0, r, isDark ? '#14244F' : '#FFFFFF', dialFloatG, {
    filter: 'url(#cardShadow)'
  });

  const pivotY = -6;
  const gr = r - 22;
  const arcD = 'M ' + (-gr) + ' ' + pivotY + ' A ' + gr + ' ' + gr + ' 0 0 1 ' + gr + ' ' + pivotY;
  PA(arcD, 'none', dialFloatG, { stroke: isDark ? '#283E75' : '#DFEEF5', 'stroke-width': 13, 'stroke-linecap': 'round' });
  // Visual Focus Stroke: ONLY the active gauge progress arc has a bold colored stroke!
  const activeArc = PA(arcD, 'none', dialFloatG, {
    stroke: accentCol, 'stroke-width': 14, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });

  const needleHost = G({ transform: 'translate(0,' + pivotY + ')' }, dialFloatG);
  const needleG = G({ transform: 'rotate(-90)' }, needleHost);
  PA('M -4.5 0 L 0 ' + (-(gr - 10)) + ' L 4.5 0 Z', isDark ? GOLD_ACCENT : NAVY_DEEP, needleG);
  CI(0, 0, 8.5, accentCol, needleG);

  const vw = Math.max(138, valueTxt.length * 10.0 + 28);
  const valBadgeG = G({ transform: 'translate(0, 37)', 'data-self-tf': '1' }, dialFloatG);
  R(-vw / 2, -15, vw, 30, isDark ? '#0D1938' : '#EFF7FB', 9, valBadgeG);
  TX(0, 5, valueTxt, 13.0, isDark ? GOLD_ACCENT : '#121E3E', valBadgeG, { weight: 600, 'letter-spacing': '0.036em' });

  // Clean Centered Editorial Card below the dial (`rx = 14`, sibling inside `wrap` so it NEVER double-scales!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.0 + 52);
    const cyCard = r + 20 + 24;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    R(-bw / 2, -24, bw, 48, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, {
      filter: 'url(#cardShadow)'
    });
    TX(0, 6, titleTxt, 17.0, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
  }

  ANIM((t) => {
    const p = easeOutCubic(clamp01((t - (t0 + 0.15)) / 0.95));
    const liveOsc = p >= 0.98 ? Math.sin(t * 3.2 + x * 0.01) * 0.018 : 0;
    const cur = clamp01(pctTarget * p + liveOsc);
    activeArc.setAttribute('stroke-dashoffset', (1 - cur).toFixed(3));
    const deg = -90 + cur * 180;
    needleG.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
    const bob = (Math.sin(t * 2.3 + x * 0.01) * 2.6).toFixed(2);
    dialFloatG.setAttribute('transform', 'translate(0,' + bob + ')');
    const vSc = (0.97 + 0.04 * Math.sin(t * 3.6 + x * 0.02)).toFixed(3);
    valBadgeG.setAttribute('transform', 'translate(0, 37) scale(' + vSc + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.1 + x * 0.01) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return dialFloatG;
}


/* ============================================================================
   TC-002 LEVEL 3 · KB 1 · LU 2 — MENILAI DAYA SAING DAN TREN FUNGSI
   18 FULL ANIMASI STORYTELLING SCENES (B01 .. B18 | Slots 0..17 | 1:1 Real-Time VO Sync)
   Lemo-Opuscar Style World: `isometric-picture-book` x `transit-map`
   (Ekspedisi Pendaki Gunung, Benteng 4 Gerbang VRIO, Jalur Rantai Nilai 5 Stasiun,
    Kompas Cuaca SWOT, Menara Radar Sinyal-ke-Tren, Matriks 2x2 Tajam 4x, & Serah Terima Peta 1 Lembar)
   - 100% Full Animasi Karakter Berakting Penuh (`Raka`, `Nadia`, Agen CS, Teknisi Lapangan)
   - Strict `0% stroke` flat 2D characters & solid capsules (`stroke: none`), `0% overlap`
   - Contextual `manpu` (`?`) ONLY in `B01` ("cukupkah bekal, dan kuatkah sepatunya?"), `null` elsewhere
   - Rule 6 Physical 1-Page Map Folder Handover in `B16` (fingers gripping bezel above palms)
   - Warm Character Outro in `B18` with a single solid capsule `Sampai Jumpa!`
============================================================================ */

// Helper: Physical Hardcover "TEMPLATE 1 LEMBAR" Binder with Bezel-Gripping Fingers (Rule 6)
function drawHandoverMapBinderLU2(parent, x, y, titleTop, checkTime) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', 'data-self-tf': '1' }, parent);
  const cardG = G({ 'data-self-tf': '1' }, wrap);

  R(-72, -84, 144, 174, 'rgba(10, 22, 54, 0.22)', 14, cardG, { transform: 'translate(4, 7)' });
  R(-72, -88, 144, 174, '#14254E', 14, cardG);
  R(-72, -88, 22, 174, '#D0573A', 10, cardG);
  R(-45, -76, 104, 150, '#F2EEE5', 9, cardG);
  R(-37, -66, 88, 20, '#3D6B59', 5, cardG);
  TX(7, -52, titleTop, 9.5, WHITE, cardG, { weight: 600, 'letter-spacing': '0.045em' });

  const rowCols = ['#152754', '#D0573A', '#3D6B59', '#E2AE3A', MINT_OK];
  for (let i = 0; i < 5; i++) {
    R(-37, -38 + i * 12, i % 2 === 0 ? 78 : 64, 6, rowCols[i], 3, cardG);
  }
  CI(7, 40, 18, '#EAE2D3', cardG);
  PA('M 7 25 L 13 40 L 7 46 L 1 40 Z', '#D0573A', cardG);
  CI(7, 40, 3.5, '#3D6B59', cardG);

  if (checkTime > 0) {
    drawAnimCheck(cardG, 62, -78, checkTime, 16, WHITE, MINT_OK);
  }

  // Left-bezel wrapping thumb & fingertips (Raka holding binder above palm — Rule 6)
  const leftGrip = G({ 'data-self-tf': '1' }, cardG);
  PA('M -78 -6 C -64 -12 -58 -4 -60 10 C -62 18 -72 20 -78 12 Z', '#F6C9A8', leftGrip);
  [-28, -17, 20, 30].forEach((fy) => {
    R(-77, fy, 11, 6.5, '#F6C9A8', 3.2, leftGrip);
  });

  // Right-bezel receiving thumb & fingertips (Nadia gripping binder edge — Rule 6)
  const rightGrip = G({ opacity: '0', 'data-self-tf': '1' }, cardG);
  PA('M 78 -6 C 64 -12 58 -4 60 10 C 62 18 72 20 78 12 Z', '#F6C9A8', rightGrip);
  [-28, -17, 20, 30].forEach((fy) => {
    R(66, fy, 11, 6.5, '#F6C9A8', 3.2, rightGrip);
  });

  return { wrap, cardG, leftGrip, rightGrip };
}

// Helper: Contextual Manpu `?` (No background bubble, left sharp 94px + right DoF blurred 142px, 0% hair overlap)
function drawContextualManpuQuestionLU2(parent, x, y, tStart, tEnd) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1' }, parent);
  const qLeft = G({ transform: 'translate(-56, -12) rotate(-11)' }, g);
  TX(0, 0, '?', 94, GOLD_ACCENT, qLeft, { weight: 600 });
  const qRight = G({ transform: 'translate(58, -28) rotate(12)', filter: 'url(#dofQuestionBlur)' }, g);
  TX(0, 0, '?', 142, CORAL_ALERT, qRight, { weight: 600, opacity: '0.85' });
  ANIM((t) => {
    if (t < tStart || (tEnd && t > tEnd + 0.5)) {
      g.setAttribute('opacity', '0');
      return;
    }
    const inU = easeOutCubic(clamp01((t - tStart) / 0.35));
    const outU = tEnd ? easeInOutCubic(clamp01((t - tEnd) / 0.45)) : 0;
    const op = Math.max(0, inU * (1 - outU));
    const bob = Math.sin(t * 3.2) * 4.5;
    g.setAttribute('opacity', op.toFixed(3));
    g.setAttribute('transform', 'translate(' + x + ',' + (y + bob).toFixed(1) + ')');
  });
  return g;
}

// Bespoke Lemo-Opuscar `isometric-picture-book` x `transit-map` Environments
function buildLemoLu2World(stage, preset = 'mountain_expedition') {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);

  const drawPaperIsoFloor = (paperBase, slabMid, umberDeep, gridCol, trimCol) => {
    R(-560, 790, 3040, 12, trimCol, 0, floorG);
    R(-560, 798, 3040, 36, paperBase, 0, floorG);
    R(-560, 830, 3040, 350, slabMid, 0, floorG);
    R(-560, 960, 3040, 230, umberDeep, 0, floorG);
    // Isometric 30-degree picture-book floor slab markings
    for (let i = -4; i <= 12; i++) {
      const xTop = i * 195;
      const xBot = 960 + (xTop - 960) * 1.44;
      LN('M ' + xTop.toFixed(0) + ' 798 L ' + xBot.toFixed(0) + ' 1160', gridCol, 2, floorG, { opacity: '0.24' });
    }
  };

  const drawPictureBookCutawayWalls = (wallCol, trimCol, accentCol) => {
    // Low cut-away side parapet walls per `isometric-picture-book` §1 & §2
    PA('M -180 792 L 160 660 L 160 792 Z', trimCol, bgMid);
    PA('M 2100 792 L 1760 660 L 1760 792 Z', trimCol, bgMid);
    R(120, 650, 1680, 18, accentCol, 6, bgMid, { opacity: '0.32' });
  };

  if (preset === 'mountain_expedition') {
    // Warm paper sky (#F1E8D8) + Three-tone faceted isometric mountain ridge (#3D6B59 / #A7C2B2 / #D0573A)
    R(-560, -360, 3040, 1220, '#F1E8D8', 0, bgFar);
    CI(1580, 165, 88, '#F8D99B', bgFar);
    // Faceted 3-tone isometric alpine peaks
    PA('M -220 798 L 360 230 L 820 798 Z', '#A7C2B2', bgFar);
    PA('M 360 230 L 820 798 L 590 798 Z', '#3D6B59', bgFar);
    PA('M 540 798 L 1160 175 L 1740 798 Z', '#C5D7CC', bgFar);
    PA('M 1160 175 L 1740 798 L 1390 798 Z', '#3D6B59', bgFar);
    PA('M 1035 285 L 1160 175 L 1265 285 L 1195 320 L 1110 295 Z', '#FAF6EE', bgFar);
    // Pine trees in 3 flat tones
    [[140, 765, 1.0], [1740, 760, 1.05], [1845, 775, 0.85]].forEach(([tx, ty, ts]) => {
      const tg = G({ transform: 'translate(' + tx + ',' + ty + ') scale(' + ts + ')' }, bgMid);
      R(-9, -54, 18, 60, '#6E503B', 4, tg);
      PA('M -46 -44 L 0 -138 L 46 -44 Z', '#3D6B59', tg);
      PA('M 0 -138 L 46 -44 L 8 -44 Z', '#2B4F41', tg);
    });
    drawPaperIsoFloor('#EAE2D3', '#DCD1BE', '#C6B8A1', '#8C7D68', '#F6F0E4');

  } else if (preset === 'nusanet_basecamp') {
    // Isometric Picture-Book Cutaway Customer Service Basecamp (#F1E8D8 paper, #3D6B59 subject green, #D0573A persimmon)
    R(-560, -360, 3040, 1220, '#F1E8D8', 0, bgFar);
    R(-560, 650, 3040, 150, '#E5DAC6', 0, bgMid);
    // Cut-away roof header flap lifted at top
    PA('M 180 -40 L 1740 -40 L 1660 72 L 260 72 Z', '#3D6B59', bgFar);
    // Basecamp panoramic window showing mountain trail & NusaNet tower
    R(560, 150, 800, 460, '#D6C8B2', 18, bgMid);
    R(580, 170, 760, 420, '#EBF3F0', 12, bgMid);
    PA('M 580 510 L 830 310 L 1090 510 Z', '#A7C2B2', bgMid);
    PA('M 890 510 L 1140 280 L 1340 510 Z', '#3D6B59', bgMid);
    drawPictureBookCutawayWalls('#E5DAC6', '#C9B99F', '#3D6B59');
    drawPaperIsoFloor('#F2E5CE', '#E2D2B5', '#CDB998', '#8A7960', '#FAF3E6');

  } else if (preset === 'vrio_fortress') {
    // 4-Gate Isometric VRIO Fortress Citadel (#F1E8D8 warm stone, #3D6B59 emerald ramparts, #D0573A persimmon keystone)
    R(-560, -360, 3040, 1220, '#EFE6D5', 0, bgFar);
    // Distant fortress battlements & arches
    for (let i = 0; i < 9; i++) {
      R(140 + i * 190, 130, 110, 60, '#DFD2BC', 8, bgFar);
    }
    R(140, 175, 1630, 590, '#E6DAC6', 16, bgFar);
    // 4 Grand Arch silhouettes in background wall
    [380, 760, 1140, 1520].forEach((ax, idx) => {
      PA('M ' + (ax - 125) + ' 765 L ' + (ax - 125) + ' 320 A 125 125 0 0 1 ' + (ax + 125) + ' 320 L ' + (ax + 125) + ' 765 Z',
        idx === 3 ? '#D6EAE2' : '#F6F0E4', bgMid);
    });
    drawPaperIsoFloor('#E5D8C3', '#D4C4AA', '#BDA98C', '#7D6D56', '#F4ECE0');

  } else if (preset === 'transit_map') {
    // Authentic Lemo-Opuscar `transit-map`: Warm off-white sheet (#F2EEE5) on dark warm table (#1B1918) + water band (#BCD6EA)
    R(-560, -360, 3040, 1560, '#23201E', 0, bgFar);
    // Physical printed map sheet lying on table
    R(70, 54, 1780, 960, 'rgba(0,0,0,0.32)', 22, bgFar, { transform: 'translate(8, 12)' });
    R(70, 54, 1780, 960, '#F2EEE5', 18, bgFar);
    // Octilinear river band across sheet (#BCD6EA with #8FB5D6 edge)
    PA('M 70 660 L 620 660 L 790 490 L 1380 490 L 1540 650 L 1850 650', 'none', bgMid, {
      stroke: '#8FB5D6', 'stroke-width': 84, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.55'
    });
    PA('M 70 660 L 620 660 L 790 490 L 1380 490 L 1540 650 L 1850 650', 'none', bgMid, {
      stroke: '#BCD6EA', 'stroke-width': 74, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.65'
    });
    // Subtle G-grid lines on the transit sheet
    for (let gx = 160; gx <= 1780; gx += 135) {
      LN('M ' + gx + ' 64 L ' + gx + ' 790', '#E2DDD2', 1.5, bgMid);
    }
    for (let gy = 140; gy <= 760; gy += 120) {
      LN('M 80 ' + gy + ' L 1840 ' + gy, '#E2DDD2', 1.5, bgMid);
    }
    drawPaperIsoFloor('#E8E2D5', '#D8D0C0', '#C4B9A5', '#8C8270', '#F5F1E8');

  } else if (preset === 'swot_observatory') {
    // 4-Quadrant Weather Compass Observatory Dome
    R(-560, -360, 3040, 1220, '#EEF4F1', 0, bgFar);
    CI(960, 445, 390, '#E1ECE7', bgFar);
    CI(960, 445, 310, '#F7FAF8', bgMid);
    LN('M 520 445 L 1400 445 M 960 95 L 960 765', '#BFD4CA', 3, bgMid);
    drawPaperIsoFloor('#DCE8E2', '#C8D8D0', '#B0C4BA', '#6E857A', '#F0F6F3');

  } else if (preset === 'radar_tower') {
    // Signal-to-Trend Horizon Radar Observatory
    R(-560, -360, 3040, 1220, '#EBF2F7', 0, bgFar);
    // Concentric radar sweep arcs in background sky
    [180, 290, 400, 510].forEach((rr) => {
      CI(1020, 455, rr, 'none', bgMid, { stroke: '#C5D8E8', 'stroke-width': 2.2, 'stroke-dasharray': '10 8' });
    });
    drawPaperIsoFloor('#D9E5EE', '#C4D4E0', '#ACC0CF', '#6B8294', '#EFF5F9');

  } else {
    // Crisp Strategy Matrix & Boardroom Handover Studio
    R(-560, -360, 3040, 1220, '#F1ECE1', 0, bgFar);
    R(140, 120, 1640, 640, '#F9F6F0', 22, bgMid);
    drawPaperIsoFloor('#E5D9C5', '#D4C5AC', '#BEA98B', '#7E6D55', '#F6F0E6');
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

/* ============================================================================
   SCENE B01 (Slot 0: 0.0..15.0s | VO_1 [0.00, 21.30] + 0.80s pad · dur = 22.10s)
   VO: "Pendaki yang sudah membaca ramalan cuaca dan peta jalur masih harus memeriksa ranselnya:
        cukupkah bekal, dan kuatkah sepatunya? Di video ini, kita menoleh ke dalam untuk menilai
        daya saing sebuah fungsi, lalu menoleh ke depan untuk membaca tren, dalam enam langkah
        yang kamu kerjakan secara mandiri."
   LEMO-OPUSCAR WORLD: `mountain_expedition` (Ransel Sama, Isi Berbeda + Menoleh ke Dalam & ke Depan)
============================================================================ */
{
  const B = 0.0;
  const s = createStage('b01_mountain_expedition_backpack_check', B, B + 26.0, 'light');
  const env = buildLemoLu2World(s, 'mountain_expedition');

  const raka = mkInsightChar(env.hero, 310, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1610, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Contextual Manpu `?` ONLY during "cukupkah bekal, dan kuatkah sepatunya?" (`lt = 5.4s .. 9.8s`)
  drawContextualManpuQuestionLU2(env.hero, 310, 415, B + 5.30, B + 9.80);

  // Top Expedition Banner (`B + 0.85s`)
  drawEditorialRibbon(env.hero, 960, 175, 560, 58, '01', 'Ransel Tampak Sama, Isi Berbeda', 'Analogi Pendaki · Cek Bekal & Sepatu Internal', '#3D6B59', B + 0.85, true);

  // Phase 1 (`lt = 0.8s .. 10.5s`): Two Identical-Looking Expedition Backpacks X-Ray Comparison (`x = 735` vs `x = 1185`)
  const packLeftWrap = G({ transform: 'translate(735, 455)' }, env.hero);
  const packLeftRev = REV(packLeftWrap, B + 1.80, -16, 14, B + 10.60);
  R(-185, -155, 370, 300, '#FFFFFF', 20, packLeftRev, { filter: 'url(#cardShadow)' });
  R(-155, -130, 310, 34, '#3D6B59', 10, packLeftRev);
  TX(0, -108, 'RANSEL SIAP NAIK PUNCAK', 13.0, WHITE, packLeftRev, { weight: 600, 'letter-spacing': '0.045em' });
  // Backpack silhouette + X-ray supplies & strong hiking boots
  R(-78, -74, 156, 134, '#D0573A', 22, packLeftRev);
  R(-58, -52, 116, 88, '#F6F0E4', 14, packLeftRev);
  R(-44, -36, 42, 54, '#3D6B59', 8, packLeftRev);
  R(6, -24, 38, 42, '#E2AE3A', 8, packLeftRev);
  TX(0, 92, 'Bekal Cukup & Sepatu Kuat', 17.5, '#121E3E', packLeftRev, { weight: 600 });
  TX(0, 118, 'Siap Hadapi Jalur Terjal', 13.5, '#4A5E78', packLeftRev, { weight: 400 });
  drawAnimCheck(packLeftRev, 152, -122, B + 6.20, 17, WHITE, MINT_OK);

  const packRightWrap = G({ transform: 'translate(1185, 455)' }, env.hero);
  const packRightRev = REV(packRightWrap, B + 4.80, 16, 14, B + 10.60);
  R(-185, -155, 370, 300, '#14244E', 20, packRightRev, { filter: 'url(#cardShadow)' });
  R(-155, -130, 310, 34, CORAL_ALERT, 10, packRightRev);
  TX(0, -108, 'RANSEL LUAR SAMA, ISI KOSONG', 13.0, WHITE, packRightRev, { weight: 600, 'letter-spacing': '0.045em' });
  R(-78, -74, 156, 134, '#D0573A', 22, packRightRev);
  R(-58, -52, 116, 88, '#1D3366', 14, packRightRev);
  LN('M -32 -28 L 32 18 M 32 -28 L -32 18', CORAL_ALERT, 5, packRightRev, { 'stroke-linecap': 'round' });
  TX(0, 92, 'Bekal Kurang & Sol Aus', 17.5, WHITE, packRightRev, { weight: 600 });
  TX(0, 118, 'Rawan Terhenti di Tengah Jalur', 13.5, '#C8DCF0', packRightRev, { weight: 400 });
  drawAnimCross(packRightRev, 152, -122, B + 8.10, 17, WHITE, CORAL_ALERT);

  // Phase 2 (`lt = 10.8s .. 22.1s`): Menoleh ke Dalam (Daya Saing) & Menoleh ke Depan (Tren — 6 Langkah Mandiri)
  const inWrap = G({ transform: 'translate(735, 455)' }, env.hero);
  const inRev = REV(inWrap, B + 10.90, -16, 14);
  R(-190, -150, 380, 290, '#FFFFFF', 20, inRev, { filter: 'url(#cardShadow)' });
  R(-160, -124, 210, 32, '#3D6B59', 9, inRev);
  TX(-55, -103, 'MENOLEH KE DALAM', 12.5, WHITE, inRev, { weight: 600, 'letter-spacing': '0.045em' });
  CI(0, -18, 54, '#EAF4F0', inRev);
  PA('M -22 -18 L 0 -42 L 22 -18 L 10 -18 L 10 16 L -10 16 L -10 -18 Z', '#3D6B59', inRev);
  TX(0, 74, 'Nilai Daya Saing Fungsi', 18.0, '#121E3E', inRev, { weight: 600 });
  TX(0, 102, 'Sumber Daya, VRIO, Rantai Nilai & SWOT', 13.5, '#4A5E78', inRev, { weight: 400 });
  drawAnimCheck(inRev, 155, -116, B + 13.80, 17, WHITE, MINT_OK);

  const fwdWrap = G({ transform: 'translate(1185, 455)' }, env.hero);
  const fwdRev = REV(fwdWrap, B + 15.20, 16, 14);
  R(-190, -150, 380, 290, '#14244E', 20, fwdRev, { filter: 'url(#cardShadow)' });
  R(-160, -124, 210, 32, '#E2AE3A', 9, fwdRev);
  TX(-55, -103, 'MENOLEH KE DEPAN', 12.5, '#14244E', fwdRev, { weight: 600, 'letter-spacing': '0.045em' });
  CI(0, -18, 54, '#1D356E', fwdRev);
  PA('M -28 -18 L 18 -38 L 18 2 Z', '#E2AE3A', fwdRev);
  TX(0, 74, 'Baca Tren · 6 Langkah Mandiri', 18.0, WHITE, fwdRev, { weight: 600 });
  TX(0, 102, 'Sinyal -> Tren -> Matriks Prioritas', 13.5, '#C8DCF0', fwdRev, { weight: 400 });
  drawAnimCheck(fwdRev, 155, -116, B + 18.50, 17, WHITE, MINT_OK);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 26.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 5.20, dur: 0.75, pose: 'pointRight' },
        { t: B + 11.00, dur: 0.75, pose: 'presentRight' },
        { t: B + 15.30, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 21.30);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 4.80, dur: 0.75, pose: 'presentLeft' },
      { t: B + 15.30, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B02 (Slot 1: 15.0..30.0s | VO_1 [21.30, 50.30] · dur = 29.00s)
   VO: "Kita lanjutkan kasus NusaNet, perusahaan internet fiktif. Atasan meminta penilaian daya saing
        Layanan Pelanggan dan tiga tren prioritas. Datamu, sebagai angka ilustrasi: 80 agen berpengalaman,
        riwayat pelanggan terpusat, pusat bantuan 24 jam, penyelesaian pada kontak pertama 62 persen,
        dan hanya 18 persen agen yang mampu melayani percakapan daring."
   LEMO-OPUSCAR WORLD: `nusanet_basecamp` (5 Data Ilustrasi Fungsi Layanan Pelanggan NusaNet)
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b02_nusanet_basecamp_five_metrics', B, B + 32.0, 'light');
  const env = buildLemoLu2World(s, 'nusanet_basecamp');

  const raka = mkInsightChar(env.hero, 215, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1715, 798, 0.86, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 165, 580, 56, 'CS', 'Kasus NusaNet · Daya Saing & 3 Tren Prioritas', '5 Data Ilustrasi Fungsi Layanan Pelanggan', '#3D6B59', B + 0.60, true);

  // Top Row: 3 Capabilities/Resources (`x = 580, 960, 1340`, `y = 370`)
  const m1 = G({ transform: 'translate(580, 370)' }, env.hero);
  const m1Rev = REV(m1, B + 12.80, 0, 14);
  R(-165, -90, 330, 175, '#FFFFFF', 18, m1Rev, { filter: 'url(#cardShadow)' });
  R(-140, -68, 120, 28, '#3D6B59', 8, m1Rev);
  TX(-80, -49, 'SDM INTI', 11.5, WHITE, m1Rev, { weight: 600 });
  TX(0, 2, '80 Agen', 32, '#14244E', m1Rev, { weight: 600 });
  TX(0, 36, 'Berpengalaman Melayani', 14.5, '#3D6B59', m1Rev, { weight: 600 });
  drawAnimCheck(m1Rev, 135, -62, B + 13.80, 15, WHITE, MINT_OK);

  const m2 = G({ transform: 'translate(960, 370)' }, env.hero);
  const m2Rev = REV(m2, B + 15.30, 0, 14);
  R(-165, -90, 330, 175, '#FFFFFF', 18, m2Rev, { filter: 'url(#cardShadow)' });
  R(-140, -68, 136, 28, '#2796A3', 8, m2Rev);
  TX(-72, -49, 'BASIS DATA', 11.5, WHITE, m2Rev, { weight: 600 });
  TX(0, 2, 'Riwayat Terpusat', 24, '#14244E', m2Rev, { weight: 600 });
  TX(0, 36, '200 FAQ & Log Pelanggan', 14.5, '#4A5E78', m2Rev, { weight: 400 });

  const m3 = G({ transform: 'translate(1340, 370)' }, env.hero);
  const m3Rev = REV(m3, B + 17.70, 0, 14);
  R(-165, -90, 330, 175, '#FFFFFF', 18, m3Rev, { filter: 'url(#cardShadow)' });
  R(-140, -68, 140, 28, '#E2AE3A', 8, m3Rev);
  TX(-70, -49, 'JAM LAYANAN', 11.5, '#14244E', m3Rev, { weight: 600 });
  TX(0, 2, 'Bantuan 24 Jam', 25, '#14244E', m3Rev, { weight: 600 });
  TX(0, 36, 'Siaga Sepanjang Hari', 14.5, '#4A5E78', m3Rev, { weight: 400 });

  // Bottom Row: 2 Key Performance & Skill Gap Metrics (`x = 740, 1180`, `y = 605`)
  const m4 = G({ transform: 'translate(740, 605)' }, env.hero);
  const m4Rev = REV(m4, B + 20.00, 0, 14);
  R(-195, -90, 390, 175, '#14244E', 18, m4Rev, { filter: 'url(#cardShadow)' });
  R(-165, -68, 175, 28, GOLD_ACCENT, 8, m4Rev);
  TX(-77, -49, 'KONTAK PERTAMA', 11.5, '#14244E', m4Rev, { weight: 600 });
  TX(0, 4, '62% Selesai', 30, WHITE, m4Rev, { weight: 600 });
  TX(0, 38, 'Penyelesaian Kontak Pertama', 14.5, '#C8DCF0', m4Rev, { weight: 400 });

  const m5 = G({ transform: 'translate(1180, 605)' }, env.hero);
  const m5Rev = REV(m5, B + 23.80, 0, 14);
  R(-195, -90, 390, 175, '#14244E', 18, m5Rev, { filter: 'url(#cardShadow)' });
  R(-165, -68, 185, 28, CORAL_ALERT, 8, m5Rev);
  TX(-72, -49, 'CELAH KAPABILITAS', 11.5, WHITE, m5Rev, { weight: 600 });
  TX(0, 4, 'Hanya 18% Agen', 28, CORAL_ALERT, m5Rev, { weight: 600 });
  TX(0, 38, 'Mampu Melayani Chat Daring', 14.5, WHITE, m5Rev, { weight: 400 });
  drawAnimCross(m5Rev, 160, -60, B + 25.40, 16, WHITE, CORAL_ALERT);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 32.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 12.80, dur: 0.75, pose: 'pointRight' },
        { t: B + 20.00, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 28.80);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 17.70, dur: 0.75, pose: 'pointLeft' },
      { t: B + 23.80, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B03 (Slot 2: 30.0..45.0s | VO_1 [50.30, 72.17] + 0.43s · dur = 22.30s)
   VO: "Langkah pertama, daftarkan sumber daya dan kapabilitas. Sumber daya adalah hal yang dimiliki
        fungsi, seperti karyawan, peralatan, dan kas. Kapabilitas adalah hal yang mampu dilakukan
        fungsi, seperti melayani pelanggan. Daftarkan sekitar lima butir, lengkap dengan angka dan sumber datanya."
   LEMO-OPUSCAR WORLD: `nusanet_basecamp` (Langkah 1 — Sumber Daya vs Kapabilitas + 5 Butir & Sumber)
============================================================================ */
{
  const B = 30.0;
  const s = createStage('b03_step1_resources_vs_capabilities', B, B + 26.0, 'light');
  const env = buildLemoLu2World(s, 'nusanet_basecamp');

  const raka = mkInsightChar(env.hero, 230, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1690, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 175, 560, 56, '01', 'Langkah 1 · Daftar Sumber Daya & Kapabilitas', 'Sekitar 5 Butir Lengkap Angka & Sumber Data', '#3D6B59', B + 0.40, true, 'check');

  // Card 1 (`x = 635, y = 465`, `B + 4.10s`): SUMBER DAYA (Hal yang Dimiliki)
  const resWrap = G({ transform: 'translate(635, 465)' }, env.hero);
  const resRev = REV(resWrap, B + 4.10, -16, 12);
  R(-195, -155, 390, 300, '#FFFFFF', 20, resRev, { filter: 'url(#cardShadow)' });
  R(-165, -130, 190, 32, '#3D6B59', 9, resRev);
  TX(-70, -109, 'SUMBER DAYA', 12.5, WHITE, resRev, { weight: 600, 'letter-spacing': '0.045em' });
  R(-155, -76, 310, 118, '#EFF6F3', 14, resRev);
  TX(0, -38, 'Hal yang Dimiliki Fungsi', 16.5, '#3D6B59', resRev, { weight: 600 });
  TX(0, -4, '• Karyawan (80 Agen)', 14.5, '#14244E', resRev, { weight: 600 });
  TX(0, 22, '• Peralatan & Kas Fungsi', 14.5, '#14244E', resRev, { weight: 600 });
  TX(0, 84, 'Aset Terhitung & Nyata', 17.5, '#121E3E', resRev, { weight: 600 });
  TX(0, 112, 'Dimiliki Langsung oleh Unit', 13.5, '#4A5E78', resRev, { weight: 400 });
  drawAnimCheck(resRev, 160, -118, B + 8.50, 16, WHITE, MINT_OK);

  // Card 2 (`x = 1045, y = 465`, `B + 11.00s`): KAPABILITAS (Hal yang Mampu Dilakukan)
  const capWrap = G({ transform: 'translate(1045, 465)' }, env.hero);
  const capRev = REV(capWrap, B + 11.00, 16, 12);
  R(-195, -155, 390, 300, '#14244E', 20, capRev, { filter: 'url(#cardShadow)' });
  R(-165, -130, 190, 32, '#E2AE3A', 9, capRev);
  TX(-70, -109, 'KAPABILITAS', 12.5, '#14244E', capRev, { weight: 600, 'letter-spacing': '0.045em' });
  R(-155, -76, 310, 118, '#1D356E', 14, capRev);
  TX(0, -38, 'Hal yang Mampu Dilakukan', 16.5, '#E2AE3A', capRev, { weight: 600 });
  TX(0, -4, '• Melayani Pelanggan (FCR 62%)', 14.5, WHITE, capRev, { weight: 600 });
  TX(0, 22, '• Mengelola Percakapan (18%)', 14.5, WHITE, capRev, { weight: 600 });
  TX(0, 84, 'Kemampuan Kerja Fungsi', 17.5, WHITE, capRev, { weight: 600 });
  TX(0, 112, 'Kinerja Aktual di Lapangan', 13.5, '#C8DCF0', capRev, { weight: 400 });
  drawAnimCheck(capRev, 160, -118, B + 15.80, 16, WHITE, MINT_OK);

  // Right Pill (`x = 1425, y = 465`, `B + 16.90s`): ~5 Butir + Angka & Sumber
  const ledWrap = G({ transform: 'translate(1425, 465)' }, env.hero);
  const ledRev = REV(ledWrap, B + 16.90, 14, 12);
  R(-150, -155, 300, 300, '#FFFFFF', 20, ledRev, { filter: 'url(#cardShadow)' });
  R(-120, -130, 240, 32, '#D0573A', 9, ledRev);
  TX(0, -109, '5 BUTIR + BUKTI DATA', 12.0, WHITE, ledRev, { weight: 600 });
  [0, 1, 2, 3, 4].forEach((i) => {
    R(-115, -72 + i * 28, 230, 18, i < 3 ? '#3D6B59' : '#2796A3', 5, ledRev, { opacity: '0.85' });
  });
  TX(0, 92, 'Angka + Sumber Data', 16.5, '#121E3E', ledRev, { weight: 600 });
  TX(0, 116, 'Terverifikasi & Objektif', 13.2, '#4A5E78', ledRev, { weight: 400 });
  drawAnimCheck(ledRev, 122, -118, B + 19.80, 16, WHITE, MINT_OK);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 26.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.10, dur: 0.75, pose: 'pointRight' },
        { t: B + 11.00, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 21.50);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 16.90, dur: 0.75, pose: 'pointLeft' }
    ], false);
  });
}

/* ============================================================================
   SCENE B04 (Slot 3: 45.0..60.0s | VO_2 [0.00, 16.70] · dur = 16.70s)
   VO: "Langkah kedua, uji dengan VRIO, yaitu empat pertanyaan: apakah bernilai, jarang dimiliki pesaing,
        sulit ditiru, dan apakah organisasi siap menangkap nilainya. Bila keempatnya ya, itu dapat menjadi
        dasar keunggulan."
   LEMO-OPUSCAR WORLD: `vrio_fortress` (Benteng 4 Gerbang VRIO -> Dasar Keunggulan)
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b04_vrio_four_gate_fortress', B, B + 22.0, 'light');
  const env = buildLemoLu2World(s, 'vrio_fortress');

  const raka = mkInsightChar(env.hero, 210, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 980, 170, 560, 56, '02', 'Langkah 2 · Benteng Uji 4 Gerbang VRIO', '4 Pertanyaan Penentu Dasar Keunggulan Fungsi', '#D0573A', B + 0.45, true, 'check');

  const gates = [
    { x: 520,  t0: B + 4.50, code: 'V', title: 'Bernilai',       sub: 'Memberi Nilai Nyata?', col: '#3D6B59' },
    { x: 820,  t0: B + 5.85, code: 'R', title: 'Langka',         sub: 'Jarang Dimiliki Pesaing?', col: '#2796A3' },
    { x: 1120, t0: B + 7.65, code: 'I', title: 'Sulit Ditiru',   sub: 'Tak Mudah Disalin?', col: '#E2AE3A' },
    { x: 1420, t0: B + 9.20, code: 'O', title: 'Terkelola',      sub: 'Organisasi Siap?', col: '#D0573A' }
  ];

  gates.forEach((gt) => {
    const gWrap = G({ transform: 'translate(' + gt.x + ', 445)' }, env.hero);
    const gRev = REV(gWrap, gt.t0, 0, 16);
    // Isometric fortress gate pillar
    R(-125, -155, 250, 290, '#FFFFFF', 20, gRev, { filter: 'url(#cardShadow)' });
    PA('M -85 -20 L -85 -105 A 85 85 0 0 1 85 -105 L 85 -20 Z', gt.col, gRev);
    TX(0, -62, gt.code, 38, WHITE, gRev, { weight: 600 });
    TX(0, 32, gt.title, 20.0, '#14244E', gRev, { weight: 600 });
    TX(0, 62, gt.sub, 13.5, '#4A5E78', gRev, { weight: 400 });
    drawAnimCheck(gRev, 96, -125, gt.t0 + 0.70, 16, WHITE, MINT_OK);
  });

  // Bottom Verdict Banner (`B + 12.70s`: "Bila keempatnya ya -> Dasar Keunggulan ✓")
  drawEditorialRibbon(env.hero, 970, 690, 640, 62, '4×', 'Keempat Gerbang "YA" = Dasar Keunggulan Bersaing', 'Lulus Bernilai + Langka + Sulit Ditiru + Terkelola', MINT_OK, B + 12.70, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 22.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 5.85, dur: 0.75, pose: 'pointRight' },
        { t: B + 12.70, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 16.40);
  });
}

/* ============================================================================
   SCENE B05 (Slot 4: 60.0..75.0s | VO_2 [16.70, 25.60] · dur = 8.90s)
   VO: "Pada kasus ini, agen berpengalaman lulus. Riwayat pelanggan dan pusat bantuan 24 jam
        hanya setara pesaing."
   LEMO-OPUSCAR WORLD: `vrio_fortress` (80 Agen Lulus 4 Gerbang vs Database 200 FAQ / 24 Jam Setara Pesaing)
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b05_vrio_agents_pass_vs_faq_parity', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'vrio_fortress');

  const nadia = mkInsightChar(env.hero, 235, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 175, 540, 56, 'VRIO', 'Hasil Uji VRIO NusaNet (Bagian 1/2)', 'Keunggulan SDM vs Kapabilitas Setara Pesaing', '#3D6B59', B + 0.30, true);

  // Left Card (`x = 710, y = 465`, `B + 0.65s`): 80 Agen Berpengalaman -> LULUS 4 GERBANG
  const agWrap = G({ transform: 'translate(710, 465)' }, env.hero);
  const agRev = REV(agWrap, B + 0.65, -16, 14);
  R(-225, -155, 450, 305, '#14244E', 22, agRev, { filter: 'url(#cardShadow)' });
  R(-195, -128, 240, 32, MINT_OK, 9, agRev);
  TX(-75, -107, 'LULUS 4 GERBANG VRIO', 12.2, '#14244E', agRev, { weight: 600 });
  // 4 green VRIO gate pills
  ['V ✓', 'R ✓', 'I ✓', 'O ✓'].forEach((lbl, i) => {
    R(-185 + i * 96, -68, 82, 42, '#3D6B59', 10, agRev);
    TX(-144 + i * 96, -41, lbl, 16, WHITE, agRev, { weight: 600 });
  });
  TX(0, 28, '80 Agen Berpengalaman', 22.0, WHITE, agRev, { weight: 600 });
  TX(0, 62, '5 Thn Riwayat Solusi UKM · Keunggulan Utama', 14.0, '#C8DCF0', agRev, { weight: 400 });
  drawAnimCheck(agRev, 188, -116, B + 2.40, 18, WHITE, MINT_OK);

  // Right Card (`x = 1230, y = 465`, `B + 3.40s`): Riwayat Pelanggan (200 FAQ) & Bantuan 24 Jam -> SETARA PESAING
  const eqWrap = G({ transform: 'translate(1230, 465)' }, env.hero);
  const eqRev = REV(eqWrap, B + 3.40, 16, 14);
  R(-225, -155, 450, 305, '#FFFFFF', 22, eqRev, { filter: 'url(#cardShadow)' });
  R(-195, -128, 250, 32, '#E2AE3A', 9, eqRev);
  TX(-70, -107, 'SETARA PESAING · MUDAH DITIRU', 11.8, '#14244E', eqRev, { weight: 600 });
  ['V ✓', 'R ✕', 'I ✕', 'O ✓'].forEach((lbl, i) => {
    R(-185 + i * 96, -68, 82, 42, (i === 1 || i === 2) ? '#E8ECEF' : '#3D6B59', 10, eqRev);
    TX(-144 + i * 96, -41, lbl, 16, (i === 1 || i === 2) ? '#687C94' : WHITE, eqRev, { weight: 600 });
  });
  TX(0, 28, 'Riwayat Terpusat & Bantuan 24 Jam', 20.0, '#14244E', eqRev, { weight: 600 });
  TX(0, 62, 'Database 200 FAQ Standar Dimiliki Semua Pesaing', 13.8, '#4A5E78', eqRev, { weight: 400 });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.40, dur: 0.75, pose: 'pointRight' }
    ], false);
  });
}

/* ============================================================================
   SCENE B06 (Slot 5: 75.0..90.0s | VO_2 [25.60, 39.00] · dur = 13.40s)
   VO: "Penyelesaian pada kontak pertama bernilai, langka, dan sulit ditiru, tetapi sistem pencatatan
        belum mendukung, sehingga yang perlu dirancang adalah perbaikan organisasi, bukan perekrutan."
   LEMO-OPUSCAR WORLD: `vrio_fortress` (Kontak Pertama Tertahan di Gerbang O -> Perbaikan Organisasi, Bukan Perekrutan)
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b06_vrio_fcr_organization_fix', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'vrio_fortress');

  const raka = mkInsightChar(env.hero, 225, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1705, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 170, 580, 56, 'O!', 'Penyelesaian Kontak Pertama · Keunggulan Sementara', 'Lulus V, R, I — Tertahan di Gerbang Organisasi (O)', '#D0573A', B + 0.35, true);

  // 4 Gates Status Bar (`y = 355`, `B + 1.20s`)
  const barWrap = G({ transform: 'translate(960, 355)' }, env.hero);
  const barRev = REV(barWrap, B + 1.20, 0, 12);
  R(-520, -68, 1040, 136, '#FFFFFF', 20, barRev, { filter: 'url(#cardShadow)' });
  [
    { x: -375, lbl: 'V · Bernilai ✓', col: '#3D6B59', tc: WHITE },
    { x: -125, lbl: 'R · Langka ✓', col: '#3D6B59', tc: WHITE },
    { x:  125, lbl: 'I · Sulit Ditiru ✓', col: '#3D6B59', tc: WHITE },
    { x:  375, lbl: 'O · Pencatatan Belum Siap ✕', col: CORAL_ALERT, tc: WHITE }
  ].forEach((gItem) => {
    R(gItem.x - 115, -38, 230, 76, gItem.col, 14, barRev);
    TX(gItem.x, 6, gItem.lbl, 14.5, gItem.tc, barRev, { weight: 600 });
  });

  // Bottom Contrast Cards (`B + 8.20s`): Perbaikan Organisasi ✓ vs Bukan Perekrutan Baru ✕
  drawEditorialRibbon(env.hero, 680, 575, 470, 78, '✓', 'Rancang Perbaikan Organisasi', 'Benahi Sistem Pencatatan & Alur Kerja (12 Jam)', MINT_OK, B + 8.20, true, 'check');
  drawEditorialRibbon(env.hero, 1240, 575, 450, 78, '✕', 'Bukan Perekrutan Agen Baru', 'Agen Sudah Mampu, Sistem yang Menghambat', CORAL_ALERT, B + 10.80, false, 'cross');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.80, dur: 0.75, pose: 'pointRight' },
        { t: B + 8.20, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 13.00);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 8.20, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B07 (Slot 6: 90.0..105.0s | VO_2 [39.00, 52.50] · dur = 13.50s)
   VO: "Langkah ketiga, cek rantai nilai. Mulailah dari aktivitas tempat pelanggan menilai lebih baik
        atau lebih buruk daripada pesaing, lalu lihat aktivitas pendukungnya dan hubungan antaraktivitas."
   LEMO-OPUSCAR WORLD: `transit_map` (Peta Jalur Rantai Nilai 5 Stasiun + Jalur Pendukung)
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b07_transit_map_five_stations_overview', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'transit_map');

  const raka = mkInsightChar(env.hero, 205, 798, 0.86, 'raka', 1, { withTablet: false, withPhone: false });

  // Transit Map Cartouche Header (`#1B1C1E` ink bar on `#F2EEE5` sheet)
  drawEditorialRibbon(env.hero, 960, 150, 580, 56, '03', 'Langkah 3 · Peta Transit Rantai Nilai (5 Stasiun)', 'Aktivitas Utama Pelanggan & Hubungan Antaraktivitas', '#24346E', B + 0.35, true, 'check');

  // Main Octilinear Metro Line (`#3D6B59` emerald track connecting 5 stations horizontally at `y = 410`)
  const mapG = G({ 'data-self-tf': '1' }, env.hero);
  PA('M 390 410 L 1630 410', 'none', mapG, { stroke: '#3D6B59', 'stroke-width': 22, 'stroke-linecap': 'round' });
  // Parallel Support Line below (`#24346E` navy hollow/thin line at `y = 575` linked by vertical transfer bars)
  PA('M 480 575 L 1540 575', 'none', mapG, { stroke: '#24346E', 'stroke-width': 10, 'stroke-dasharray': '18 12', 'stroke-linecap': 'round' });

  const stations = [
    { x: 420,  t0: B + 1.80, code: 'S1', name: 'Penerimaan',    sub: 'Keluhan Masuk' },
    { x: 715,  t0: B + 3.20, code: 'S2', name: 'Pengelompokan', sub: 'Klasifikasi Tiket' },
    { x: 1010, t0: B + 4.80, code: 'S3', name: 'Penanganan',    sub: 'Solusi Awal CS' },
    { x: 1305, t0: B + 6.40, code: 'S4', name: 'Kirim Teknisi', sub: 'Eskalasi Operasi' },
    { x: 1600, t0: B + 8.00, code: 'S5', name: 'Penutupan',     sub: 'Tiket Selesai' }
  ];

  stations.forEach((stItem) => {
    // Vertical transfer bar to support line
    LN('M ' + stItem.x + ' 410 L ' + stItem.x + ' 575', '#8C8270', 4, mapG);
    const stWrap = G({ transform: 'translate(' + stItem.x + ', 410)' }, env.hero);
    const stRev = REV(stWrap, stItem.t0, 0, 14);
    // Interchange stadium capsule per `transit-map` §2
    R(-28, -42, 56, 84, '#FFFFFF', 28, stRev);
    CI(0, -14, 18, '#3D6B59', stRev);
    TX(0, -8, stItem.code, 12.5, WHITE, stRev, { weight: 600 });
    CI(0, 18, 10, '#24346E', stRev);
    // Station label plate above/below
    R(-115, -135, 230, 74, '#FFFFFF', 12, stRev, { filter: 'url(#cardShadow)' });
    TX(0, -102, stItem.name, 16.5, '#1B1C1E', stRev, { weight: 600 });
    TX(0, -76, stItem.sub, 13.0, '#4A4740', stRev, { weight: 400 });
  });

  // Support Line Label at `y = 615` (`B + 9.20s`)
  drawEditorialRibbon(env.hero, 1010, 635, 620, 58, '⇄', 'Aktivitas Pendukung & Hubungan Antaraktivitas', 'Sistem Pencatatan Tiket · Koordinasi Lintas Fungsi Operasi', '#24346E', B + 9.20, false, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.80, dur: 0.75, pose: 'pointRight' },
        { t: B + 9.20, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 13.10);
  });
}

/* ============================================================================
   SCENE B08 (Slot 7: 105.0..120.0s | VO_2 [52.50, 71.10] · dur = 18.60s)
   VO: "Pada kasus ini, penyelesaian pada kontak pertama rendah bukan karena agen kurang mampu,
        melainkan karena tiket yang diteruskan ke Operasi menunggu rata-rata tiga hari. Telusuri
        satu kasus nyata dari awal sampai akhir untuk melihat hambatan seperti ini."
   LEMO-OPUSCAR WORLD: `transit_map` (Bottleneck Merah di Stasiun 4: Tiket Lapangan 3 Hari vs Pesaing 1 Hari)
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b08_transit_map_station4_bottleneck_3days', B, B + 22.0, 'light');
  const env = buildLemoLu2World(s, 'transit_map');

  const nadia = mkInsightChar(env.hero, 205, 798, 0.86, 'nadia', 1, { withTablet: false, withPhone: false });
  const fieldTech = mkInsightChar(env.hero, 1715, 798, 0.86, 'staff_manual', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 148, 620, 56, 'S4!', 'Telusuri 1 Kasus Nyata · Hambatan di Stasiun 4', 'FCR Rendah (Turun 15%) Bukan Karena Agen Kurang Mampu', '#E3002B', B + 0.40, true);

  const trackG = G({ 'data-self-tf': '1' }, env.hero);
  // Green smooth track S1 -> S2 -> S3 (`x = 390 .. 1010`), then RED jammed bottleneck S3 -> S4 (`x = 1010 .. 1350`)
  PA('M 390 420 L 1010 420', 'none', trackG, { stroke: '#3D6B59', 'stroke-width': 22, 'stroke-linecap': 'round' });
  PA('M 1010 420 L 1350 420', 'none', trackG, { stroke: '#E3002B', 'stroke-width': 26, 'stroke-linecap': 'round' });
  PA('M 1350 420 L 1560 420', 'none', trackG, { stroke: '#8C8270', 'stroke-width': 18, 'stroke-dasharray': '14 10', 'stroke-linecap': 'round' });

  // Stations S1, S2, S3 (Green fast)
  [
    { x: 420,  lbl: 'S1 Terima', sub: 'Lancar ✓' },
    { x: 715,  lbl: 'S2 Kelompok', sub: 'Lancar ✓' },
    { x: 1010, lbl: 'S3 Agen CS', sub: 'Agen Mampu ✓' }
  ].forEach((stNode, idx) => {
    const gN = REV(G({ transform: 'translate(' + stNode.x + ', 420)' }, env.hero), B + 1.20 + idx * 1.1, 0, 12);
    CI(0, 0, 26, '#FFFFFF', gN);
    CI(0, 0, 16, '#3D6B59', gN);
    R(-95, -108, 190, 62, '#FFFFFF', 12, gN, { filter: 'url(#cardShadow)' });
    TX(0, -80, stNode.lbl, 15.5, '#1B1C1E', gN, { weight: 600 });
    TX(0, -58, stNode.sub, 12.8, '#3D6B59', gN, { weight: 600 });
  });

  // Station 4 (`x = 1350, y = 420`, `B + 7.20s`): RED BOTTLENECK "Tiket Operasi Menunggu 3 Hari vs Pesaing 1 Hari"
  const s4Wrap = G({ transform: 'translate(1350, 420)' }, env.hero);
  const s4Rev = REV(s4Wrap, B + 7.20, 0, 16);
  drawConcentricSignalEmitter(s4Rev, 0, 0, '#E3002B', 82, B + 7.40);
  CI(0, 0, 36, '#FFFFFF', s4Rev);
  CI(0, 0, 24, '#E3002B', s4Rev);
  R(-175, -148, 350, 92, '#14244E', 16, s4Rev, { filter: 'url(#cardShadow)' });
  TX(0, -112, 'HAMBATAN STASIUN 4 · OPERASI', 13.0, GOLD_ACCENT, s4Rev, { weight: 600 });
  TX(0, -82, 'Tunggu 3 Hari vs Pesaing 1 Hari', 18.0, WHITE, s4Rev, { weight: 600 });
  drawAnimCross(s4Rev, 148, -124, B + 8.60, 17, WHITE, CORAL_ALERT);

  // Animated Metro Capsule Train moving from S1 (x=420) to S4 (x=1310) and halting at S4 (`B + 12.0s`)
  const trainG = G({ transform: 'translate(420, 420)', 'data-self-tf': '1' }, env.hero);
  R(-36, -15, 72, 30, '#FFFFFF', 15, trainG, { filter: 'url(#cardShadow)' });
  R(-22, -8, 12, 16, '#E3002B', 3, trainG);
  R(-4,  -8, 12, 16, '#E3002B', 3, trainG);
  R(14,  -8, 12, 16, '#E3002B', 3, trainG);

  // Bottom Takeaway Strip (`B + 12.40s`: "Telusuri 1 Kasus Nyata Awal -> Akhir ✓")
  drawEditorialRibbon(env.hero, 960, 625, 650, 64, '01', 'Telusuri 1 Kasus Tiket Nyata dari Awal s.d. Akhir', 'Menemukan Titik Macet Antara Layanan Pelanggan & Operasi', MINT_OK, B + 12.40, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 22.0) return;
    const lt = Math.max(0, t - B);
    const prog = easeInOutCubic(clamp01((lt - 1.50) / 6.20));
    const tx = lerp(420, 1285, prog);
    trainG.setAttribute('transform', 'translate(' + tx.toFixed(1) + ', 420)');
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 7.20, dur: 0.75, pose: 'pointRight' },
      { t: B + 12.40, dur: 0.75, pose: 'confident' }
    ], false);
    animateOfficeTourRaka(fieldTech, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 7.50, dur: 0.75, pose: 'pointLeft' }
      ]
    }, false);
  });
}

/* ============================================================================
   SCENE B09 (Slot 8: 120.0..135.0s | VO_2 [71.10, 91.00] · dur = 19.90s)
   VO: "Langkah keempat, rangkum dengan SWOT: kekuatan dan kelemahan dari dalam, serta peluang
        dan ancaman dari luar. Isilah dari hasil analisis, bukan kesan. Kekuatannya 80 agen
        berpengalaman. Kelemahannya hanya 18 persen agen menguasai percakapan daring."
   LEMO-OPUSCAR WORLD: `swot_observatory` (Kompas SWOT Bagian 1: S & W Internal Berbasis Bukti)
============================================================================ */
{
  const B = 120.0;
  const s = createStage('b09_swot_compass_internal_strengths_weaknesses', B, B + 24.0, 'light');
  const env = buildLemoLu2World(s, 'swot_observatory');

  const raka = mkInsightChar(env.hero, 215, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 160, 600, 56, '04', 'Langkah 4 · Kompas SWOT Berbasis Analisis (Bukan Kesan)', 'Pasangkan VRIO & Rantai Nilai (Dalam) dengan Peta Industri (Luar)', '#3D6B59', B + 0.40, true, 'check');

  // Top-Left Quadrant (`x = 680, y = 395`, `B + 11.40s`): S — KEKUATAN (DALAM)
  const sWrap = G({ transform: 'translate(680, 395)' }, env.hero);
  const sRev = REV(sWrap, B + 11.40, -16, -12);
  R(-235, -110, 470, 210, '#FFFFFF', 20, sRev, { filter: 'url(#cardShadow)' });
  R(-205, -86, 220, 32, '#3D6B59', 9, sRev);
  TX(-95, -65, 'S · KEKUATAN (DALAM)', 12.0, WHITE, sRev, { weight: 600 });
  TX(0, 2, '80 Agen Berpengalaman', 22.0, '#14244E', sRev, { weight: 600 });
  TX(0, 36, 'Lulus Uji VRIO · Riwayat Solusi UKM Kuat', 14.0, '#3D6B59', sRev, { weight: 600 });
  drawAnimCheck(sRev, 198, -74, B + 12.80, 16, WHITE, MINT_OK);

  // Top-Right Quadrant (`x = 1240, y = 395`, `B + 14.80s`): W — KELEMAHAN (DALAM)
  const wWrap = G({ transform: 'translate(1240, 395)' }, env.hero);
  const wRev = REV(wWrap, B + 14.80, 16, -12);
  R(-235, -110, 470, 210, '#14244E', 20, wRev, { filter: 'url(#cardShadow)' });
  R(-205, -86, 235, 32, CORAL_ALERT, 9, wRev);
  TX(-87, -65, 'W · KELEMAHAN (DALAM)', 12.0, WHITE, wRev, { weight: 600 });
  TX(0, 2, 'Hanya 18% Agen Chat Daring', 21.0, WHITE, wRev, { weight: 600 });
  TX(0, 36, '+ Tiket Operasi Menunggu Rata-Rata 3 Hari', 14.0, GOLD_ACCENT, wRev, { weight: 600 });
  drawAnimCross(wRev, 198, -74, B + 16.50, 16, WHITE, CORAL_ALERT);

  // Evidence Rule Banner (`B + 7.80s`: "Isilah dari Hasil Analisis, Bukan Kesan ✓")
  drawEditorialRibbon(env.hero, 960, 625, 580, 60, '✓', 'Isi dari Hasil Analisis VRIO & Rantai Nilai', 'Bukan Tebakan atau Kesan Umum Semata', MINT_OK, B + 7.80, false, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 24.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 7.80, dur: 0.75, pose: 'pointRight' },
        { t: B + 14.80, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 19.50);
  });
}

/* ============================================================================
   SCENE B10 (Slot 9: 135.0..150.0s | VO_2 [91.00, 103.074] + 0.426s · dur = 12.50s)
   VO: "Peluangnya UKM makin terbiasa memakai aplikasi pesan, dan ancamannya layanan mandiri pesaing.
        Kelemahan berupa kesenjangan kapabilitas belum tentu kesalahan."
   LEMO-OPUSCAR WORLD: `swot_observatory` (Kompas SWOT Bagian 2: O & T Eksternal + Kesenjangan != Kesalahan)
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b10_swot_compass_external_opportunities_threats', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'swot_observatory');

  const nadia = mkInsightChar(env.hero, 220, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });
  const raka = mkInsightChar(env.hero, 1705, 798, 0.88, 'raka', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 160, 560, 56, 'SWOT', 'Kuadran Luar SWOT · Peluang & Ancaman Industri', 'Dipasangkan Langsung dari Peta Lingkungan LU 1', '#2796A3', B + 0.25, true);

  // O — PELUANG (LUAR) (`x = 680, y = 395`, `B + 0.50s`)
  const oWrap = G({ transform: 'translate(680, 395)' }, env.hero);
  const oRev = REV(oWrap, B + 0.50, -16, 12);
  R(-235, -110, 470, 210, '#FFFFFF', 20, oRev, { filter: 'url(#cardShadow)' });
  R(-205, -86, 215, 32, '#2796A3', 9, oRev);
  TX(-97, -65, 'O · PELUANG (LUAR)', 12.0, WHITE, oRev, { weight: 600 });
  TX(0, 2, 'UKM Terbiasa Aplikasi Pesan', 20.5, '#14244E', oRev, { weight: 600 });
  TX(0, 36, 'Peluang Perluasan Kanal Layanan Digital', 14.0, '#2796A3', oRev, { weight: 600 });
  drawAnimCheck(oRev, 198, -74, B + 2.80, 16, WHITE, MINT_OK);

  // T — ANCAMAN (LUAR) (`x = 1240, y = 395`, `B + 4.10s`)
  const tWrap = G({ transform: 'translate(1240, 395)' }, env.hero);
  const tRev = REV(tWrap, B + 4.10, 16, 12);
  R(-235, -110, 470, 210, '#14244E', 20, tRev, { filter: 'url(#cardShadow)' });
  R(-205, -86, 215, 32, '#E2AE3A', 9, tRev);
  TX(-97, -65, 'T · ANCAMAN (LUAR)', 12.0, '#14244E', tRev, { weight: 600 });
  TX(0, 2, 'Layanan Mandiri Pesaing', 21.0, WHITE, tRev, { weight: 600 });
  TX(0, 36, 'Membuat Pelanggan UKM Mudah Berpindah', 14.0, '#C8DCF0', tRev, { weight: 400 });

  // Bottom Key Insight (`B + 7.50s`: "Kesenjangan Kapabilitas Belum Tentu Kesalahan ✓")
  drawEditorialRibbon(env.hero, 960, 625, 620, 62, '!', 'Kesenjangan Kapabilitas Belum Tentu Kesalahan', 'Kelemahan Menunjukkan Kebutuhan Baru akibat Perubahan Industri', MINT_OK, B + 7.50, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 4.10, dur: 0.75, pose: 'pointRight' },
      { t: B + 7.50, dur: 0.75, pose: 'confident' }
    ], false);
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 7.50, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 11.80);
  });
}

/* ============================================================================
   SCENE B11 (Slot 10: 150.0..165.0s | VO_3 [0.00, 18.90] · dur = 18.90s)
   VO: "Langkah kelima, kenali sinyal dan kelompokkan menjadi tren. Sinyal adalah satu kejadian yang
        diamati, sedangkan tren adalah pola dari beberapa sinyal yang searah. Tahapannya: tetapkan
        ruang lingkup, pindai secara luas, saring dan maknai, lalu prioritaskan."
   LEMO-OPUSCAR WORLD: `radar_tower` (Menara Radar Sinyal -> Tren & 4 Tahap Pemindaian)
============================================================================ */
{
  const B = 150.0;
  const s = createStage('b11_radar_tower_signals_to_trends_4steps', B, B + 23.0, 'light');
  const env = buildLemoLu2World(s, 'radar_tower');

  const raka = mkInsightChar(env.hero, 210, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 155, 580, 56, '05', 'Langkah 5 · Menara Radar Sinyal Menjadi Tren', 'Sinyal = 1 Kejadian · Tren = Pola Beberapa Sinyal Searah', '#2796A3', B + 0.40, true, 'check');

  // Top Visual Comparison (`y = 355`): 1 Sinyal Tunggal (`B + 4.20s`) -> Pola Tren Searah (`B + 7.80s`)
  const sigCard = REV(G({ transform: 'translate(690, 355)' }, env.hero), B + 4.20, -14, 12);
  R(-215, -92, 430, 184, '#FFFFFF', 18, sigCard, { filter: 'url(#cardShadow)' });
  drawConcentricSignalEmitter(sigCard, -135, 0, '#E2AE3A', 46, B + 4.30);
  CI(-135, 0, 12, '#E2AE3A', sigCard);
  TX(25, -14, 'SINYAL = 1 Kejadian', 19.0, '#14244E', sigCard, { weight: 600 });
  TX(25, 20, 'Satu Titik Pengamatan Awal', 14.0, '#4A5E78', sigCard, { weight: 400 });

  const trnCard = REV(G({ transform: 'translate(1230, 355)' }, env.hero), B + 7.80, 14, 12);
  R(-215, -92, 430, 184, '#14244E', 18, trnCard, { filter: 'url(#cardShadow)' });
  PA('M -175 28 L -135 -4 L -95 8 L -55 -34', 'none', trnCard, { stroke: MINT_OK, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  [-175, -135, -95, -55].forEach((px, idx) => CI(px, [28, -4, 8, -34][idx], 7, GOLD_ACCENT, trnCard));
  TX(45, -14, 'TREN = Pola Searah', 19.0, WHITE, trnCard, { weight: 600 });
  TX(45, 20, 'Gabungan Beberapa Sinyal', 14.0, '#C8DCF0', trnCard, { weight: 400 });
  drawAnimCheck(trnCard, 185, -64, B + 9.20, 16, WHITE, MINT_OK);

  // Bottom 4 Stages Pipeline (`y = 605`, `B + 12.30s .. 17.40s`)
  [
    { x: 480,  t0: B + 12.30, code: '01', lbl: 'Ruang Lingkup' },
    { x: 800,  t0: B + 14.10, code: '02', lbl: 'Pindai Luas' },
    { x: 1120, t0: B + 15.65, code: '03', lbl: 'Saring & Maknai' },
    { x: 1440, t0: B + 17.30, code: '04', lbl: 'Prioritaskan' }
  ].forEach((stP) => {
    const pG = REV(G({ transform: 'translate(' + stP.x + ', 605)' }, env.hero), stP.t0, 0, 12);
    R(-135, -52, 270, 104, '#FFFFFF', 16, pG, { filter: 'url(#cardShadow)' });
    R(-115, -24, 48, 48, '#2796A3', 12, pG);
    TX(-91, 7, stP.code, 16.0, WHITE, pG, { weight: 600 });
    TX(22, 6, stP.lbl, 16.5, '#14244E', pG, { weight: 600 });
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 23.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 7.80, dur: 0.75, pose: 'pointRight' },
        { t: B + 14.10, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 18.50);
  });
}

/* ============================================================================
   SCENE B12 (Slot 11: 165.0..180.0s | VO_3 [18.90, 33.20] · dur = 14.30s)
   VO: "Tiga sinyal digital menjadi satu tren pergeseran saluran, dan kenaikan pertanyaan tagihan
        menjadi tren sensitivitas biaya. Tren global tidak boleh disalin; timbang dulu relevansinya
        bagi fungsimu."
   LEMO-OPUSCAR WORLD: `radar_tower` (3 Horison 0-1, 1-3, 3-5 Thn: Chat 44%->62%, Sensitivitas Biaya, AI 2 Thn)
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b12_radar_tower_three_horizons_and_relevance', B, B + 19.0, 'light');
  const env = buildLemoLu2World(s, 'radar_tower');

  const nadia = mkInsightChar(env.hero, 215, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 155, 600, 56, '3H', 'Peta Radar 3 Horison Tren & Uji Relevansi Fungsi', '0–1 Tahun · 1–3 Tahun · 3–5 Tahun (Jangan Salin Mentah)', '#3D6B59', B + 0.30, true);

  // 3 Horizon Cards (`x = 560, 960, 1360`, `y = 415`)
  const h1 = REV(G({ transform: 'translate(560, 415)' }, env.hero), B + 0.50, -14, 14);
  R(-180, -135, 360, 265, '#14244E', 20, h1, { filter: 'url(#cardShadow)' });
  R(-150, -110, 185, 30, MINT_OK, 8, h1);
  TX(-57, -90, 'HORISON 0–1 TAHUN', 11.5, '#14244E', h1, { weight: 600 });
  TX(0, -28, 'Pergeseran Saluran', 20.0, WHITE, h1, { weight: 600 });
  TX(0, 8, '3 Sinyal Digital · Chat 44% -> 62%', 14.0, GOLD_ACCENT, h1, { weight: 600 });
  TX(0, 44, 'Prioritas Segera Fungsi CS', 13.2, '#C8DCF0', h1, { weight: 400 });
  drawAnimCheck(h1, 148, -98, B + 3.40, 16, WHITE, MINT_OK);

  const h2 = REV(G({ transform: 'translate(960, 415)' }, env.hero), B + 4.30, 0, 14);
  R(-180, -135, 360, 265, '#FFFFFF', 20, h2, { filter: 'url(#cardShadow)' });
  R(-150, -110, 185, 30, '#E2AE3A', 8, h2);
  TX(-57, -90, 'HORISON 1–3 TAHUN', 11.5, '#14244E', h2, { weight: 600 });
  TX(0, -28, 'Sensitivitas Biaya', 20.0, '#14244E', h2, { weight: 600 });
  TX(0, 8, 'Kenaikan Tanya Tagihan & AI 2 Thn', 14.0, '#D0573A', h2, { weight: 600 });
  TX(0, 44, 'Siapkan Diagnostik Mandiri', 13.2, '#4A5E78', h2, { weight: 400 });
  drawAnimCheck(h2, 148, -98, B + 7.80, 16, WHITE, MINT_OK);

  const h3 = REV(G({ transform: 'translate(1360, 415)' }, env.hero), B + 9.20, 14, 14);
  R(-180, -135, 360, 265, '#FFFFFF', 20, h3, { filter: 'url(#cardShadow)' });
  R(-150, -110, 185, 30, '#2796A3', 8, h3);
  TX(-57, -90, 'HORISON 3–5 TAHUN', 11.5, WHITE, h3, { weight: 600 });
  TX(0, -28, 'Saring Tren Global', 20.0, '#14244E', h3, { weight: 600 });
  TX(0, 8, 'Tidak Boleh Disalin Mentah', 14.0, '#2796A3', h3, { weight: 600 });
  TX(0, 44, 'Timbang Relevansi Fungsi Dulu', 13.2, '#4A5E78', h3, { weight: 400 });
  drawAnimCheck(h3, 148, -98, B + 12.20, 16, WHITE, MINT_OK);

  drawEditorialRibbon(env.hero, 960, 645, 580, 58, '✓', 'Timbang Relevansi Tren Global terhadap Fungsi', 'Hanya Ambil Tren yang Berdampak Nyata pada Layanan NusaNet', '#3D6B59', B + 10.20, false, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 19.0) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 4.30, dur: 0.75, pose: 'pointRight' },
      { t: B + 9.20, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B13 (Slot 12: 180.0..195.0s | VO_3 [33.20, 50.80] · dur = 17.60s)
   VO: "Langkah keenam, prioritaskan tren dengan matriks dampak dan kemungkinan. Dampak dan kemungkinan
        tinggi: rancang kebutuhan sekarang, seperti pergeseran ke saluran digital. Dampak tinggi tetapi
        kemungkinan rendah: siapkan rencana cadangan dan pantau."
   LEMO-OPUSCAR WORLD: `video-shotcraft` 4x Crisp 2x2 Impact x Probability Matrix (Part 1: Top Quadrants)
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b13_matrix_2x2_high_impact_quadrants', B, B + 22.0, 'light');
  const env = buildLemoLu2World(s, 'matrix_board');

  const raka = mkInsightChar(env.hero, 205, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 980, 148, 600, 54, '06', 'Langkah 6 · Matriks 2×2 Dampak × Kemungkinan', 'Prioritaskan Tren yang Wajib Dirancang Sekarang', '#D0573A', B + 0.35, true);

  // 4x Crisp 2x2 Matrix Board (`x = 980, y = 475`)
  const matG = G({ transform: 'translate(980, 475)' }, env.hero);
  const matRev = REV(matG, B + 1.10, 0, 14);
  R(-530, -255, 1060, 510, '#14244E', 24, matRev, { filter: 'url(#cardShadow)' });

  // Top-Left (`B + 11.80s`): Dampak Tinggi × Kemungkinan Rendah -> Rencana Cadangan & Pantau
  const qTL = REV(G({ transform: 'translate(-250, -110)' }, matG), B + 11.80, -12, 10);
  R(-245, -115, 490, 220, '#FFFFFF', 16, qTL);
  R(-220, -92, 260, 28, '#E2AE3A', 8, qTL);
  TX(-90, -73, 'DAMPAK TINGGI · KEMUNGKINAN RENDAH', 10.8, '#14244E', qTL, { weight: 600 });
  TX(0, -12, 'Siapkan Rencana Cadangan', 21.0, '#14244E', qTL, { weight: 600 });
  TX(0, 24, 'Pantau Perkembangan Berkala', 14.5, '#4A5E78', qTL, { weight: 400 });

  // Top-Right (`B + 5.30s`): Dampak Tinggi × Kemungkinan Tinggi -> PRIORITAS UTama (Rancang Sekarang!)
  const qTR = REV(G({ transform: 'translate(255, -110)' }, matG), B + 5.30, 12, 10);
  R(-245, -115, 490, 220, '#3D6B59', 16, qTR);
  R(-220, -92, 280, 28, GOLD_ACCENT, 8, qTR);
  TX(-80, -73, 'TINGGI × TINGGI · PRIORITAS UTAMA', 11.0, '#14244E', qTR, { weight: 600 });
  TX(0, -18, 'Rancang Kebutuhan Sekarang!', 21.5, WHITE, qTR, { weight: 600 });
  TX(0, 16, '1. Pergeseran ke Saluran Digital (Pesan Singkat)', 14.0, '#FAF6EE', qTR, { weight: 600 });
  TX(0, 44, '2. Atasi Keterlambatan Tiket Lapangan (3 Hari)', 14.0, GOLD_ACCENT, qTR, { weight: 600 });
  drawAnimCheck(qTR, 210, -82, B + 8.50, 18, WHITE, MINT_OK);

  // Placeholder bottom row preview
  R(-495, 125, 490, 105, 'rgba(255,255,255,0.12)', 14, matRev);
  R(10,   125, 490, 105, 'rgba(255,255,255,0.18)', 14, matRev);
  TX(-250, 182, 'Kuadran Dampak Rendah (Lanjut di B14)', 14.5, '#C8DCF0', matRev, { weight: 400 });
  TX(255,  182, 'Pekerjaan Rutin & Tinjauan Kuartal', 14.5, '#C8DCF0', matRev, { weight: 400 });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 22.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 5.30, dur: 0.75, pose: 'pointRight' },
        { t: B + 11.80, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 17.20);
  });
}

/* ============================================================================
   SCENE B14 (Slot 13: 195.0..210.0s | VO_3 [50.80, 63.20] · dur = 12.40s)
   VO: "Dampak rendah tetapi kemungkinan tinggi: tangani sebagai pekerjaan rutin. Keduanya rendah:
        catat dan tinjau berkala. Tulis alasan penempatan, dan tinjau setiap kuartal."
   LEMO-OPUSCAR WORLD: `video-shotcraft` 4x Crisp 2x2 Matrix (Part 2: Bottom Quadrants & Quarterly Review)
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b14_matrix_2x2_routine_and_quarterly_review', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'matrix_board');

  const nadia = mkInsightChar(env.hero, 205, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 980, 148, 600, 54, 'Q1-4', 'Matriks 2×2 · Kuadran Rutin, Catat & Tinjau Kuartal', 'Wajib Tulis Alasan Penempatan di Setiap Kuadran', '#3D6B59', B + 0.25, true, 'check');

  const matG = G({ transform: 'translate(980, 435)' }, env.hero);
  R(-530, -210, 1060, 390, '#14244E', 24, matG, { filter: 'url(#cardShadow)' });

  // Bottom-Right (`B + 0.40s`): Dampak Rendah × Kemungkinan Tinggi -> Pekerjaan Rutin
  const qBR = REV(G({ transform: 'translate(255, -15)' }, matG), B + 0.40, 14, 12);
  R(-245, -155, 490, 310, '#FFFFFF', 18, qBR);
  R(-215, -128, 290, 30, '#2796A3', 8, qBR);
  TX(-70, -108, 'RENDAH × TINGGI · OPERASI HARIAN', 11.0, WHITE, qBR, { weight: 600 });
  TX(0, -25, 'Tangani Sebagai Pekerjaan Rutin', 20.5, '#14244E', qBR, { weight: 600 });
  TX(0, 15, 'Diselesaikan dalam SOP Layanan Harian', 14.0, '#4A5E78', qBR, { weight: 400 });
  drawAnimCheck(qBR, 210, -115, B + 3.80, 16, WHITE, MINT_OK);

  // Bottom-Left (`B + 5.20s`): Keduanya Rendah -> Catat & Tinjau Berkala
  const qBL = REV(G({ transform: 'translate(-250, -15)' }, matG), B + 5.20, -14, 12);
  R(-245, -155, 490, 310, '#EFF5F9', 18, qBL);
  R(-215, -128, 250, 30, '#687C94', 8, qBL);
  TX(-90, -108, 'RENDAH × RENDAH · PANTAU', 11.0, WHITE, qBL, { weight: 600 });
  TX(0, -25, 'Catat & Tinjau Berkala', 20.5, '#14244E', qBL, { weight: 600 });
  TX(0, 15, 'Tidak Menyita Sumber Daya Utama', 14.0, '#4A5E78', qBL, { weight: 400 });

  // Bottom Banner (`B + 8.40s`: "Tulis Alasan Penempatan & Tinjau Setiap Kuartal ✓")
  drawEditorialRibbon(env.hero, 980, 685, 620, 60, '✓', 'Tulis Alasan Penempatan & Tinjau Setiap Kuartal', 'Disiplin Evaluasi Kuartalan (Q1–Q4)', MINT_OK, B + 8.40, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.20, dur: 0.75, pose: 'pointRight' },
      { t: B + 8.40, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B15 (Slot 14: 210.0..225.0s | VO_3 [63.20, 94.50] · dur = 31.30s)
   VO: "Periksa juga masalah umum sebelum menyerahkan hasil. Bila semua sumber daya lulus VRIO,
        bandingkan dengan pesaing nyata. Bila SWOT berisi pernyataan umum, rujuk tiap butir ke
        temuan sebelumnya. Bila sinyal terlalu sedikit, cari sumber lain atau catat sebagai sinyal
        lemah. Bila tren global tidak cocok, ubah menjadi pertanyaan bagi fungsi atau singkirkan.
        Bila semua tren berdampak tinggi, urutkan dan batasi tiga prioritas."
   LEMO-OPUSCAR WORLD: `quality_audit_gate` (5 Pemeriksaan Masalah Umum Sebelum Menyerahkan Hasil)
============================================================================ */
{
  const B = 210.0;
  const s = createStage('b15_five_common_pitfalls_audit', B, B + 34.0, 'light');
  const env = buildLemoLu2World(s, 'matrix_board');

  const raka = mkInsightChar(env.hero, 195, 798, 0.86, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1725, 798, 0.86, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 150, 580, 54, 'QC', 'Periksa 5 Masalah Umum Sebelum Menyerahkan Hasil', 'Daftar Periksa Kendali Mutu Mandiri Analis', '#3D6B59', B + 0.40, true, 'check');

  const checks = [
    { y: 260, t0: B + 4.10,  code: '01', title: 'Semua Lulus VRIO? -> Bandingkan Pesaing Nyata', sub: 'Uji Ulang terhadap Tolok Ukur Kompetitor Langsung' },
    { y: 355, t0: B + 9.20,  code: '02', title: 'SWOT Terlalu Umum? -> Rujuk ke Temuan Analisis', sub: 'Setiap Butir Wajib Punya Bukti VRIO / Rantai Nilai / PESTEL' },
    { y: 450, t0: B + 14.30, code: '03', title: 'Sinyal Sedikit? -> Cari Sumber Lain / Catat Sinyal Lemah', sub: 'Perkaya Sumber Pengamatan Lintas Saluran' },
    { y: 545, t0: B + 20.20, code: '04', title: 'Tren Global Tak Cocok? -> Ubah Jadi Pertanyaan / Singkirkan', sub: 'Jangan Paksakan Tren yang Tidak Relevan bagi Fungsi' },
    { y: 640, t0: B + 26.30, code: '05', title: 'Semua Tren Tinggi? -> Urutkan & Batasi Maksimal 3 Prioritas', sub: 'Fokuskan Sumber Daya pada 3 Tren Paling Menekan' }
  ];

  checks.forEach((ck, idx) => {
    drawEditorialRibbon(env.hero, 960, ck.y, 820, 68, ck.code, ck.title, ck.sub, idx % 2 === 0 ? '#3D6B59' : '#2796A3', ck.t0, idx === 4, 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 34.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 9.20, dur: 0.75, pose: 'pointRight' },
        { t: B + 20.20, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 30.80);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 14.30, dur: 0.75, pose: 'pointLeft' },
      { t: B + 26.30, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B16 (Slot 15: 225.0..240.0s | VO_3 [94.50, 118.70] · dur = 24.20s)
   VO: "Rangkum semuanya dalam template satu lembar: uji VRIO untuk lima sumber daya, hambatan rantai
        nilai, SWOT ringkas satu sampai dua butir per kuadran, maksimal tiga tren prioritas beserta
        alasannya, dan kelemahan serta ancaman yang paling menekan untuk dibawa ke rancangan, misalnya
        keterampilan percakapan daring dan alur tiket."
   LEMO-OPUSCAR WORLD: `Rule 6` 1-Page Competitiveness & Trend Map Handover (Raka -> Nadia)
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b16_one_page_template_handover_rule6', B, B + 28.0, 'light');
  const env = buildLemoLu2World(s, 'matrix_board');

  // Left 1-Page Template Summary Board (`x = 580, y = 435`)
  const boardG = G({ transform: 'translate(580, 435)' }, env.hero);
  const boardRev = REV(boardG, B + 0.40, -14, 0);
  R(-330, -245, 660, 470, '#FFFFFF', 22, boardRev, { filter: 'url(#cardShadow)' });
  R(-305, -220, 610, 42, '#14244E', 10, boardRev);
  TX(0, -193, 'TEMPLATE 1 LEMBAR · DAYA SAING & TREN FUNGSI', 13.5, GOLD_ACCENT, boardRev, { weight: 600, 'letter-spacing': '0.045em' });

  drawEditorialRibbon(boardG, 0, -115, 560, 58, '01', 'Uji VRIO 5 Sumber Daya & Hambatan Rantai Nilai', '80 Agen Lulus · Tiket Operasi Tunggu 3 Hari', '#3D6B59', B + 2.80, false, 'check');
  drawEditorialRibbon(boardG, 0, -35,  560, 58, '02', 'SWOT Ringkas (1–2 Butir) & Maks 3 Tren Prioritas', 'Lengkap dengan Alasan Penempatan Kuadran', '#2796A3', B + 8.00, false, 'check');
  drawEditorialRibbon(boardG, 0,  45,  560, 58, '03', 'Kelemahan & Ancaman Paling Menekan -> Rancangan', 'Keterampilan Chat Daring (18%) & Alur Tiket (3 Hari)', '#D0573A', B + 15.00, true, 'check');

  // Raka (`x = 1135`) physically handing over the 1-Page Competitiveness & Trend Map Folder to Nadia (`x = 1485`) — Rule 6!
  const raka = mkInsightChar(env.hero, 1135, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1485, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  if (raka.torso && raka.torso.el && raka.head && raka.head.el && raka.Rarm && raka.Rarm.el) {
    raka.torso.el.insertBefore(raka.Rarm.el, raka.head.el);
  }
  if (nadia.torso && nadia.torso.el && nadia.head && nadia.head.el && nadia.Larm && nadia.Larm.el) {
    nadia.torso.el.insertBefore(nadia.Larm.el, nadia.head.el);
  }

  const mapBinder = drawHandoverMapBinderLU2(env.hero, 1265, 535, 'PETA 1 HALAMAN', B + 18.50);
  mapBinder.wrap.setAttribute('opacity', '0');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 28.0) return;
    const lt = t - B;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'pointLeft' },
        { t: B + 8.00, dur: 0.75, pose: 'presentLeft' },
        { t: B + 14.50, dur: 0.75, pose: 'presentRight' }
      ]
    }, lt <= 23.60);

    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 14.60, dur: 0.75, pose: 'presentLeft' },
      { t: B + 19.00, dur: 0.75, pose: 'confident' }
    ], false);

    // Rule 6 Physical Folder Handover at `lt >= 14.20s`
    const showU = easeOutCubic(clamp01((lt - 14.20) / 0.50));
    const passU = easeInOutCubic(clamp01((lt - 14.40) / 1.40));
    mapBinder.wrap.setAttribute('opacity', showU.toFixed(3));
    if (showU > 0.02) {
      const bx = lerp(1245, 1310, passU);
      const by = lerp(535, 524, passU) + Math.sin(t * 2.4) * 2.0;
      mapBinder.wrap.setAttribute('transform', 'translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')');
      mapBinder.leftGrip.setAttribute('opacity', showU.toFixed(3));
      mapBinder.rightGrip.setAttribute('opacity', passU.toFixed(3));
      if (raka.Rarm && raka.Rfore && raka.Rhand) {
        raka.Rarm.r = lerp(-28, -68, showU); raka.Rarm.apply();
        raka.Rfore.r = lerp(-20, -14, showU); raka.Rfore.apply();
        if (raka.Rhand.el) raka.Rhand.el.setAttribute('opacity', (1 - showU).toFixed(2));
      }
      if (passU > 0.2 && nadia.Larm && nadia.Lfore && nadia.Lhand) {
        nadia.Larm.r = lerp(28, 68, passU); nadia.Larm.apply();
        nadia.Lfore.r = lerp(20, 14, passU); nadia.Lfore.apply();
        if (nadia.Lhand.el) nadia.Lhand.el.setAttribute('opacity', (1 - passU).toFixed(2));
      }
    } else {
      if (raka.Rhand && raka.Rhand.el) raka.Rhand.el.setAttribute('opacity', '1');
      if (nadia.Lhand && nadia.Lhand.el) nadia.Lhand.el.setAttribute('opacity', '1');
    }
  });
}

/* ============================================================================
   SCENE B17 (Slot 16: 240.0..255.0s | VO_3 [118.70, 131.90] · dur = 13.20s)
   VO: "Daya saing dinilai dari analisis, bukan kesan, dan tren diprioritaskan menurut dampak dan
        kemungkinan. Kelemahan serta ancaman yang paling menekan menjadi bahan untuk menemukan kesenjangan."
   LEMO-OPUSCAR WORLD: `synthesis_bridge` (3 Pilar Sintesis Menuju Analisis Kesenjangan LU 3)
============================================================================ */
{
  const B = 240.0;
  const s = createStage('b17_synthesis_bridge_to_gap_analysis', B, B + 18.0, 'light');
  const env = buildLemoLu2World(s, 'nusanet_basecamp');

  const raka = mkInsightChar(env.hero, 225, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1705, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 175, 560, 56, 'LU2', 'Sintesis Menilai Daya Saing & Tren Fungsi', 'Pijakan Menuju Perancangan Kebutuhan di LU 3', '#3D6B59', B + 0.25, true);

  const p1 = drawPedestalOrbitalStation(env.hero, 590, 465, 84, '#3D6B59', '', 'Daya Saing = Analisis', 'VRIO, Rantai Nilai & SWOT', B + 0.60, false, 'check');
  R(-32, -24, 64, 48, '#3D6B59', 10, p1);
  TX(0, 6, 'VRIO', 16, WHITE, p1, { weight: 600 });

  const p2 = drawPedestalOrbitalStation(env.hero, 960, 465, 84, '#E2AE3A', '', 'Prioritas Tren 2×2', 'Dampak × Kemungkinan', B + 3.40, true, 'check');
  R(-32, -24, 64, 48, '#E2AE3A', 10, p2);
  TX(0, 6, '2×2', 18, '#14244E', p2, { weight: 600 });

  const p3 = drawPedestalOrbitalStation(env.hero, 1330, 465, 84, '#D0573A', '', 'Bahan Kesenjangan', 'Kelemahan & Ancaman Utama', B + 7.50, false, 'check');
  R(-32, -24, 64, 48, '#D0573A', 10, p3);
  TX(0, 6, 'GAP', 16, WHITE, p3, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 18.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.40, dur: 0.75, pose: 'pointRight' },
        { t: B + 7.50, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 12.80);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 7.50, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B18 (Slot 17: 255.0..270.0s | VO_3 [131.90, 134.642] + 1.458s · dur = 4.20s)
   VO: "Sampai jumpa di video selanjutnya."
   LEMO-OPUSCAR WORLD: `outro_warm` (Warm Character Outro — Single Solid Capsule `Sampai Jumpa!`, stroke: none, manpu: null)
============================================================================ */
{
  const B = 255.0;
  const s = createStage('b18_warm_character_outro', B, B + 15.0, 'light');
  const env = buildLemoLu2World(s, 'nusanet_basecamp');

  const raka = mkInsightChar(env.hero, 780, 798, 0.94, 'raka', 1, { frontGaze: true, withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1140, 798, 0.92, 'nadia', -1, { frontGaze: true, withTablet: false, withPhone: false });

  // Single solid capsule `Sampai Jumpa!` (`stroke: none`, zero sub-text or summary clutter per Standard #4!)
  const pillWrap = G({ transform: 'translate(960, 195)' }, env.hero);
  const pillRev = REV(pillWrap, B + 0.20, 0, -12);
  R(-210, -42, 420, 84, '#15254E', 42, pillRev, { filter: 'url(#cardShadow)' });
  TX(0, 10, 'Sampai Jumpa!', 30.0, WHITE, pillRev, { weight: 600, 'letter-spacing': '0.04em' });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.0) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'waveRight' }
      ]
    }, (t - B) <= 2.50);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'waveWarm' }
    ], false);
  });
}

/* ============================================================================
   4 PRINCIPLES OF STABLE CINEMATIC CAMERA (`KEYS[st.id]` + `camNull`)
   - <= 3 keyframes per scene, Pure Linear Spatial + `easeInOutCubic` Temporal
   - Horizontal Track locks `cy` constant (0% vertical bobbing / 0% sinusoidal shake)
============================================================================ */
const KEYS = {
  b01_mountain_expedition_backpack_check: [
    [0.0, 935, 535, 1.02],
    [10.5, 985, 535, 1.02],
    [21.5, 960, 535, 1.00]
  ],
  b02_nusanet_basecamp_five_metrics: [
    [0.0, 935, 535, 1.01],
    [16.0, 985, 535, 1.02],
    [28.5, 960, 535, 1.00]
  ],
  b03_step1_resources_vs_capabilities: [
    [0.0, 935, 535, 1.02],
    [11.0, 985, 535, 1.02],
    [21.8, 960, 535, 1.00]
  ],
  b04_vrio_four_gate_fortress: [
    [0.0, 930, 535, 1.02],
    [8.5, 990, 535, 1.02],
    [16.2, 960, 535, 1.00]
  ],
  b05_vrio_agents_pass_vs_faq_parity: [
    [0.0, 940, 535, 1.02],
    [4.0, 980, 535, 1.02],
    [8.6, 960, 535, 1.00]
  ],
  b06_vrio_fcr_organization_fix: [
    [0.0, 960, 535, 1.00],
    [7.8, 985, 535, 1.03],
    [13.0, 960, 535, 1.00]
  ],
  b07_transit_map_five_stations_overview: [
    [0.0, 925, 535, 1.02],
    [7.5, 995, 535, 1.02],
    [13.2, 960, 535, 1.00]
  ],
  b08_transit_map_station4_bottleneck_3days: [
    [0.0, 930, 535, 1.02],
    [7.5, 1005, 535, 1.04],
    [18.0, 960, 535, 1.00]
  ],
  b09_swot_compass_internal_strengths_weaknesses: [
    [0.0, 935, 535, 1.02],
    [11.5, 985, 535, 1.02],
    [19.4, 960, 535, 1.00]
  ],
  b10_swot_compass_external_opportunities_threats: [
    [0.0, 935, 535, 1.02],
    [4.5, 985, 535, 1.02],
    [12.0, 960, 535, 1.00]
  ],
  b11_radar_tower_signals_to_trends_4steps: [
    [0.0, 935, 535, 1.02],
    [10.0, 985, 535, 1.02],
    [18.4, 960, 535, 1.00]
  ],
  b12_radar_tower_three_horizons_and_relevance: [
    [0.0, 935, 535, 1.02],
    [6.5, 985, 535, 1.02],
    [13.8, 960, 535, 1.00]
  ],
  b13_matrix_2x2_high_impact_quadrants: [
    [0.0, 960, 540, 1.00],
    [6.5, 990, 540, 1.03],
    [17.2, 960, 540, 1.00]
  ],
  b14_matrix_2x2_routine_and_quarterly_review: [
    [0.0, 945, 540, 1.02],
    [6.0, 980, 540, 1.02],
    [12.0, 960, 540, 1.00]
  ],
  b15_five_common_pitfalls_audit: [
    [0.0, 960, 540, 1.00],
    [16.0, 960, 540, 1.02],
    [30.8, 960, 540, 1.00]
  ],
  b16_one_page_template_handover_rule6: [
    [0.0, 935, 540, 1.01],
    [14.5, 995, 540, 1.03],
    [23.8, 960, 540, 1.00]
  ],
  b17_synthesis_bridge_to_gap_analysis: [
    [0.0, 935, 540, 1.02],
    [6.5, 985, 540, 1.02],
    [12.8, 960, 540, 1.00]
  ],
  b18_warm_character_outro: [
    [0.0, 960, 535, 1.02],
    [4.0, 960, 535, 1.00]
  ]
};
