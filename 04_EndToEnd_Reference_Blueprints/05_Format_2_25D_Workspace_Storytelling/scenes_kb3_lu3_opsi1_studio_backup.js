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


// Illustrated Character Portrait Avatar inside CRM Customer Profile Cards (100% consistent with studio character rig)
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

/* ============================================================================
   BLOK 01 · TH01 (Slot 0: 0.0..15.0s | Video 00:00.00 – 00:07.83 · dur = 7.83s)
   - VO (lt = 2.00..7.83s):
     "Kesenjangan(2.03) sudah(2.58) ditemukan,(2.80) prioritasnya(3.36) sudah(4.24)
      ditentukan.(4.55) Tapi(5.42) analisis(5.76) saja(6.27) tidak(6.62) cukup.(6.90-7.64)"
   ANALOGI METAFORA LEVEL DEVELOPING — JEMBATAN LAYANAN CRM YANG MASIH TERPUTUS:
   - Kiri: Nadia duduk mengetik di workstation CRM & Raka memaparkan peta diagnosis
   - Tengah: Jembatan Layanan dengan Pilar 1 ("Gap Ditemukan ✓") & Pilar 2 ("Prioritas #1 Jelas ✓"),
     namun bentang jembatan ke kanan masih terputus ("Analisis Saja Tidak Cukup ✕")
   - Kanan: Kak Sari (Pelanggan) berdiri menunggu di seberang karena celah layanan belum ditutup
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_gap_and_priority_not_enough', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Nadia typing at CRM workstation (`seatX = 185`) + Raka (`x = 445`)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 185, 798, 0.82, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });
  const raka = mkInsightChar(env.hero, 445, 798, 0.90, 'raka', 1, { withTablet: true });

  // 2. RIGHT: Customer Kak Sari waiting on the far side of the unbridged service gap (`x = 1735`)
  const kakSari = mkInsightChar(env.hero, 1735, 798, 0.90, 'customer_f', -1, { withPhone: true });

  // 3. CENTER METAPHOR (`cx = 1085, cy = 485`): Physical 3-Span Service Bridge with Unfinished Gap
  const bridgeStage = G({ transform: 'translate(1085, 485)' }, env.hero);

  // Span 1 (`B + 2.03s` — "Kesenjangan sudah ditemukan"): Left Bridge Pier + Magnifying Lens Diagnosis
  const pier1G = G({ transform: 'translate(-330, -15)' }, bridgeStage);
  R(-110, 85, 220, 145, '#1B3568', 14, pier1G, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-122, 68, 244, 24, TEAL_LIGHT, 10, pier1G);
  R(-112, -135, 224, 185, 'rgba(17, 36, 84, 0.96)', 22, pier1G, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  R(-44, -104, 68, 82, '#17377A', 10, pier1G, { stroke: WHITE, 'stroke-width': 2.2 });
  LN('M -28 -82 L 6 -82 M -28 -62 L -4 -62 M -28 -42 L 8 -42', TEAL_LIGHT, 3.8, pier1G, { 'stroke-linecap': 'round' });
  CI(14, -48, 28, '#0D1C44', pier1G, { stroke: GOLD_ACCENT, 'stroke-width': 4.0 });
  LN('M 34 -28 L 52 -10', GOLD_ACCENT, 5.5, pier1G, { 'stroke-linecap': 'round' });
  TX(0, 22, 'Gap Ditemukan', 17.0, WHITE, pier1G, { weight: 700 });
  drawAnimCheck(pier1G, 82, -104, B + 2.75, 16, WHITE, MINT_OK);
  REV(pier1G, B + 2.03, 0, -18);

  // Span 2 (`B + 3.36s` — "prioritasnya sudah ditentukan"): Center Bridge Pier + Golden Priority #1 Podium
  const pier2G = G({ transform: 'translate(-45, -15)' }, bridgeStage);
  R(-110, 85, 220, 145, '#1B3568', 14, pier2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-122, 68, 244, 24, GOLD_ACCENT, 10, pier2G);
  R(-112, -135, 224, 185, 'rgba(17, 36, 84, 0.96)', 22, pier2G, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  R(-58, -48, 34, 40, TEAL_LIGHT, 6, pier2G);
  R(-17, -88, 34, 80, GOLD_ACCENT, 6, pier2G);
  TX(0, -60, '1', 19, NAVY_DEEP, pier2G, { weight: 700 });
  R(24, -64, 34, 56, MINT_OK, 6, pier2G);
  PA('M 0 -114 L 5 -102 L 18 -102 L 8 -94 L 12 -82 L 0 -89 L -12 -82 L -8 -94 L -18 -102 L -5 -102 Z', GOLD_ACCENT, pier2G);
  TX(0, 22, 'Prioritas Jelas', 17.0, GOLD_ACCENT, pier2G, { weight: 700 });
  drawAnimCheck(pier2G, 82, -104, B + 4.45, 16, WHITE, MINT_OK);
  REV(pier2G, B + 3.36, 0, -18);

  // Span 3 (`B + 5.42s` — "Tapi analisis saja tidak cukup"): Unbridged Chasm & Barrier Before Customer
  const chasmG = G({ transform: 'translate(255, -15)' }, bridgeStage);
  // Broken bridge deck edges & red gap warning
  R(-125, 68, 68, 24, '#4A6288', 8, chasmG);
  R(58, 68, 82, 24, '#4A6288', 8, chasmG);
  LN('M -52 80 L 52 80', CORAL_ALERT, 5.0, chasmG, { 'stroke-dasharray': '10 8' });
  // Warning barrier & card above the open gap
  R(-122, -135, 244, 185, 'rgba(58, 20, 42, 0.96)', 22, chasmG, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  PA('M 0 -100 L 38 -36 L -38 -36 Z', CORAL_ALERT, chasmG, { stroke: WHITE, 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
  TX(0, -46, '!', 30, WHITE, chasmG, { weight: 700 });
  TX(0, -2, 'Jembatan Solusi', 15.5, '#FFD4DC', chasmG, { weight: 600 });
  TX(0, 24, 'Belum Tersambung!', 16.5, GOLD_ACCENT, chasmG, { weight: 700 });
  drawAnimCross(chasmG, 88, -104, B + 6.10, 16, CORAL_ALERT, WHITE);
  REV(chasmG, B + 5.42, 0, -18);

  // Bottom reinforcement banner (`B + 5.75s`)
  const warnBridgePill = G({ transform: 'translate(-40, 178)' }, bridgeStage);
  R(-255, -26, 510, 52, 'rgba(58, 22, 44, 0.96)', 26, warnBridgePill, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  TX(0, 7, 'Analisis Saja Tidak Cukup Tanpa Solusi', 18.0, GOLD_ACCENT, warnBridgePill, { weight: 700 });
  REV(warnBridgePill, B + 5.75, 0, 14);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 2.00 && lt <= 7.70;
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.10, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 3.60, dur: 0.85, pose: 'typingSeated' },
        { t: B + 5.50, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.03, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.36, dur: 0.85, pose: 'presentRight' },
        { t: B + 5.35, dur: 0.78, pose: 'ponderChin' },
        { t: B + 6.25, dur: 0.82, pose: 'presentBoth' }
      ],
      speaking
    );
    animateLeadPresenter(
      kakSari,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 5.40, dur: 0.85, pose: 'confused' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 02 · B01 (Slot 1: 15.0..30.0s | Video 00:07.83 – 00:13.52 · dur = 5.69s)
   VO (lt = 0.00..5.69s):
   "Tanpa(0.17) opsi(0.20) tindak(0.35) lanjut(0.71) yang konkret,(1.07-1.89)
    semua temuan itu(1.89-2.70) tidak memberikan nilai apapun bagi organisasi.(2.70-5.43)"
   AKTIVITAS NYATA + METAFORA TIMBANGAN NILAI ORGANISASI (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Staf duduk pasif di meja kerja dengan map temuan mengendap
   - Tengah: Metafora Timbangan Nilai Organisasi yang jatuh ke angka "NILAI = 0"
   - Kanan: Raka membawa roda gigi & tablet tindak lanjut konkret
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_findings_without_options_zero_value', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT REAL ACTIVITY: Seated staff with idle stack of gap-finding reports
  const idleDesk = mkSeatedWorkstationActor(env.hero, 215, 798, 0.85, 'analyst_m', 1, {
    monCol: '#8CA0B5',
    monScreen: '#32425A',
    deskBody: '#556780'
  });

  // Illustrated Stack of Idle Report Folders above left desk (`B + 0.25s`, minimal 2-word label)
  const idleStackG = G({ transform: 'translate(310, 340)' }, env.hero);
  R(-135, -56, 270, 112, '#1B2D58', 22, idleStackG, { stroke: CORAL_ALERT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-95, -32, 64, 16, '#6E85A6', 4, idleStackG);
  R(-95, -12, 76, 16, '#8CA4C4', 4, idleStackG);
  R(-95, 8, 56, 16, '#5A7192', 4, idleStackG);
  TX(26, -4, 'Tanpa Opsi', 17.5, WHITE, idleStackG, { weight: 700 });
  TX(26, 22, 'Konkret', 17.5, CORAL_ALERT, idleStackG, { weight: 700 });
  drawAnimCross(idleStackG, 102, -32, B + 0.75, 16, CORAL_ALERT, WHITE);
  REV(idleStackG, B + 0.25, 0, -14);

  // 2. CENTER METAPHOR (`cx = 940, cy = 500`): Large Organizational Value Scale tipping down to 0
  const scaleWrap = G({ transform: 'translate(940, 505)' }, env.hero);
  R(-110, 155, 220, 24, '#1A2B56', 12, scaleWrap);
  R(-14, -95, 28, 255, '#273E74', 10, scaleWrap);
  CI(0, -95, 26, GOLD_ACCENT, scaleWrap, { stroke: NAVY_DEEP, 'stroke-width': 3.2 });

  const beamG = G({ transform: 'translate(0, -95)', 'data-self-tf': '1' }, scaleWrap);
  R(-250, -9, 500, 18, GOLD_ACCENT, 9, beamG, { stroke: NAVY_DEEP, 'stroke-width': 2.4 });
  // Left pan: Stack of findings ("Temuan Gap")
  const panL = G({ transform: 'translate(-195, 0)' }, beamG);
  LN('M -48 8 L 0 92 M 48 8 L 0 92', '#4A6282', 3.0, panL);
  R(-95, 88, 190, 18, '#1D3368', 9, panL);
  R(-78, 28, 156, 60, '#173475', 14, panL, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  TX(0, 64, 'Temuan Gap', 16.5, WHITE, panL, { weight: 700 });
  // Right pan: Organizational Value = 0
  const panR = G({ transform: 'translate(195, 0)' }, beamG);
  LN('M -48 8 L 0 92 M 48 8 L 0 92', '#4A6282', 3.0, panR);
  R(-95, 88, 190, 18, '#3B1830', 9, panR);
  R(-86, 18, 172, 70, CORAL_ALERT, 16, panR, { stroke: WHITE, 'stroke-width': 2.8 });
  TX(0, 50, 'NILAI = 0', 21.0, WHITE, panR, { weight: 700 });
  TX(0, 74, 'Bagi Organisasi', 13.5, '#FFE4E8', panR, { weight: 600 });
  REV(scaleWrap, B + 1.85, 0, 18);

  // 3. RIGHT PROTAGONIST ACTIVITY (`x = 1615, floorY = 800`): Raka stepping up with concrete action
  const raka = mkInsightChar(env.hero, 1615, 800, 0.94, 'raka', -1, { withTablet: true });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const tipU = easeOutBack(clamp01((lt - 1.95) / 1.10));
    const tiltDeg = lerp(0, -12.0, tipU);
    beamG.setAttribute('transform', 'translate(0, -95) rotate(' + tiltDeg.toFixed(2) + ')');

    animateLeadPresenter(
      idleDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'idleWaitSeated' },
        { t: B + 0.85, dur: 0.82, pose: 'inspectMonitorSeated' },
        { t: B + 1.90, dur: 0.92, pose: 'confused' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.85, dur: 0.88, pose: 'pointLeft' },
        { t: B + 3.55, dur: 0.88, pose: 'presentBoth' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 03 · TH02 (Slot 2: 30.0..45.0s | Video 00:13.52 – 00:19.14 · dur = 5.62s)
   VO (lt = 0.00..5.62s):
   "Bagaimana(0.26) merumuskan(0.30) rekomendasi(0.80) yang benar-benar bisa dijalankan?(1.41-3.30)
    Itu yang akan kita bahas di video ini.(3.60-5.30)"
   ANALOGI METAFORA LEVEL DEVELOPING — KOMPAS PETUNJUK SOLUSI & KOTAK PERKAKAS 3 JALUR PERBAIKAN CRM:
   - Kiri: Nadia duduk mengetik di workstation CRM menyusun peta tindak lanjut
   - Tengah: Kompas Emas Penentu Arah Solusi & 3 Perkakas Perbaikan (Fitur, Pipa Integrasi, SOP & Tim)
   - Kanan: Raka memandu arah eksekusi rekomendasi yang benar-benar bisa dijalankan
============================================================================ */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_compass', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Topic Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Actionable CRM Recommendation', GOLD_ACCENT);

  // 1. LEFT: Nadia typing at CRM workstation (`seatX = 195`)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 195, 798, 0.86, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });

  // 2. RIGHT: Raka guiding the Actionable Recommendation Compass (`x = 1715`)
  const raka = mkInsightChar(env.hero, 1715, 798, 0.92, 'raka', -1, { withTablet: true });

  // 3. CENTER METAPHOR (`x = 965, y = 470`): Blueprint Workbench + Compass & 3 Solution Tools
  const triG = G({ transform: 'translate(965, 470)' }, env.hero);

  // Satellite 1 (Left): Jigsaw Feature Tool (`Upgrade Fitur`)
  const sat1 = G({ transform: 'translate(-295, -135)' }, triG);
  LN('M 65 35 L 185 115', TEAL_LIGHT, 3.4, sat1, { 'stroke-dasharray': '8 6' });
  R(-118, -44, 236, 88, '#13285E', 20, sat1, { stroke: TEAL_LIGHT, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
  CI(-72, 0, 26, '#0D1C44', sat1, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
  R(-84, -12, 24, 24, TEAL_LIGHT, 5, sat1);
  TX(-30, 6, 'Opsi Fitur', 16.5, WHITE, sat1, { weight: 700, anchor: 'start' });
  REV(sat1, B + 1.65, -16, -12);

  // Satellite 2 (Top): Balance Feasibility Scale (`Uji Kelayakan`)
  const sat2 = G({ transform: 'translate(0, -210)' }, triG);
  LN('M 0 44 L 0 135', GOLD_ACCENT, 3.4, sat2, { 'stroke-dasharray': '8 6' });
  R(-132, -44, 264, 88, '#13285E', 20, sat2, { stroke: GOLD_ACCENT, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
  CI(-82, 0, 26, '#0D1C44', sat2, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  R(-96, 10, 28, 4, GOLD_ACCENT, 2, sat2);
  R(-84, -12, 4, 24, GOLD_ACCENT, 2, sat2);
  R(-98, -8, 32, 4, WHITE, 2, sat2);
  TX(-38, 6, 'Uji Kelayakan', 16.5, GOLD_ACCENT, sat2, { weight: 700, anchor: 'start' });
  REV(sat2, B + 1.95, 0, -16);

  // Satellite 3 (Right): Customer Impact Smile (`Dampak Pelanggan`)
  const sat3 = G({ transform: 'translate(295, -135)' }, triG);
  LN('M -65 35 L -185 115', MINT_OK, 3.4, sat3, { 'stroke-dasharray': '8 6' });
  R(-132, -44, 264, 88, '#13285E', 20, sat3, { stroke: MINT_OK, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
  CI(-82, 0, 26, '#0D1C44', sat3, { stroke: MINT_OK, 'stroke-width': 2.4 });
  CI(-82, 0, 14, MINT_OK, sat3);
  PA('M -88 3 Q -82 9 -76 3', 'none', sat3, { stroke: NAVY_DEEP, 'stroke-width': 2.4, 'stroke-linecap': 'round' });
  TX(-38, 6, 'Dampak Nyata', 16.5, MINT_OK, sat3, { weight: 700, anchor: 'start' });
  REV(sat3, B + 2.25, 16, -12);

  // Active Magnetic Execution Compass Core ("yang benar-benar bisa dijalankan" @ B + 2.55s)
  const compWrap = G({ transform: 'translate(0, 32)', 'data-self-tf': '1' }, triG);
  const compG = G({}, compWrap);
  CI(0, 0, 134, 'rgba(17, 36, 84, 0.96)', compG, { stroke: GOLD_ACCENT, 'stroke-width': 4.4, filter: 'url(#cardShadow)' });
  CI(0, 0, 106, '#0D1C44', compG, { stroke: TEAL_LIGHT, 'stroke-width': 2.4, 'stroke-dasharray': '10 7' });
  const needleG = G({ 'data-self-tf': '1' }, compG);
  PA('M 0 -76 L 18 0 L 0 18 L -18 0 Z', GOLD_ACCENT, needleG);
  PA('M 0 76 L 14 0 L -14 0 Z', '#5C7699', needleG);
  CI(0, 0, 12, WHITE, needleG, { stroke: NAVY_DEEP, 'stroke-width': 3.2 });
  drawAnimCheck(compG, 110, -94, B + 3.45, 21, WHITE, MINT_OK);
  REV(compG, B + 2.55, 0, 20);

  // Single short reinforcement keyword pill (`3 kata`)
  drawObjectTagPill(triG, 0, 206, 'Rekomendasi Bisa Dijalankan', MINT_OK, NAVY_DEEP, B + 3.15);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const bob = Math.sin(t * 2.2) * 4.5;
    compWrap.setAttribute('transform', 'translate(0,' + (32 + bob).toFixed(2) + ')');

    const calU = easeOutBack(clamp01((lt - 2.65) / 1.15));
    const sweep = lt < 2.65 ? -58 : lerp(-58, 0, calU) + Math.sin(t * 3.1) * (1 - clamp01((lt - 3.5) / 0.8)) * 4;
    needleG.setAttribute('transform', 'rotate(' + sweep.toFixed(2) + ')');

    const speaking = lt >= 0.16 && lt <= 5.45;
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.85, dur: 0.82, pose: 'inspectMonitorSeated' },
        { t: B + 3.20, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.65, dur: 0.85, pose: 'pointLeft' },
        { t: B + 3.10, dur: 0.85, pose: 'presentBoth' },
        { t: B + 4.20, dur: 0.85, pose: 'confidentChest' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 04 · B02 (Slot 3: 45.0..60.0s | Video 00:19.14 – 00:24.87 · dur = 5.73s)
   VO (lt = 0.00..5.73s):
   "Kesenjangan yang sudah diprioritaskan(0.05-2.00) perlu diterjemahkan(2.00-3.08)
    menjadi opsi-opsi konkret untuk menutupnya.(3.08-5.46)"
   AKTIVITAS NYATA + JEMBATAN RODA GIGI PENERJEMAH KE 3 IKON OPSI (MINIM TEKS, 0% OVERLAP):
   - Kiri: Raka + Ilustrasi Podium Prioritas Gap #1
   - Tengah: Mesin Roda Gigi Penerjemah Berputar
   - Kanan: Nadia duduk di workstation CRM memunculkan 3 Ikon Opsi Konkret (1-by-1)
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b02_translate_prioritized_gap_to_options', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Turn Priority Gaps into Concrete Options', TEAL_LIGHT);

  // 1. LEFT: Raka holding CRM smartphone + Visual Prioritized Gap Emblem (`B + 1.65s`)
  const raka = mkInsightChar(env.hero, 195, 798, 0.92, 'raka', 1, { withTablet: true });

  const gapCard = G({ transform: 'translate(515, 455)' }, env.hero);
  R(-155, -105, 310, 210, '#132A63', 24, gapCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  // Visual Podium #1 + Broken Pipe Gap Icon
  R(-36, -68, 72, 68, GOLD_ACCENT, 12, gapCard);
  TX(0, -24, '#1', 28, NAVY_DEEP, gapCard, { weight: 700 });
  LN('M -85 26 L -22 26 M 22 26 L 85 26', TEAL_LIGHT, 10, gapCard, { 'stroke-linecap': 'round' });
  CI(0, 26, 14, CORAL_ALERT, gapCard);
  TX(0, 74, 'Gap Prioritas', 18.0, WHITE, gapCard, { weight: 700 });
  REV(gapCard, B + 1.65, -18, 0);

  // 2. CENTER (`x = 835, y = 455`): Active Translation Gear Bridge ("perlu diterjemahkan" @ B + 2.15s)
  const bridgeG = G({ transform: 'translate(835, 455)' }, env.hero);
  LN('M -110 0 L 110 0', GOLD_ACCENT, 7, bridgeG);
  PA('M 88 -16 L 116 0 L 88 16', 'none', bridgeG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 6.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const rotGearWrap = G({ 'data-self-tf': '1' }, bridgeG);
  CI(0, 0, 62, NAVY_DEEP, rotGearWrap, { stroke: GOLD_ACCENT, 'stroke-width': 3.4, filter: 'url(#cardShadow)' });
  const innerGear = gearShape(rotGearWrap, 0, 0, 36, 18, 8, TEAL_LIGHT, GOLD_ACCENT);
  REV(bridgeG, B + 2.15, 0, 16);

  // 3. RIGHT REAL ACTIVITY: Nadia seated at CRM Workstation + 3 Illustrated Concrete Option Badges (1-by-1)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1735, 798, 0.88, 'nadia', -1, {
    monCol: MINT_OK
  });

  const optCards = [
    { y: 335, t0: B + 3.05, col: TEAL_LIGHT,  icon: 'puzzle', txt: 'Upgrade Fitur' },
    { y: 455, t0: B + 3.48, col: GOLD_ACCENT, icon: 'pipe',   txt: 'Integrasi Sistem' },
    { y: 575, t0: B + 3.92, col: MINT_OK,     icon: 'sop',    txt: 'SOP & Pelatihan' }
  ];
  optCards.forEach((oc) => {
    const cg = G({ transform: 'translate(1235,' + oc.y + ')' }, env.hero);
    R(-195, -42, 390, 84, 'rgba(17, 36, 84, 0.96)', 22, cg, {
      stroke: oc.col,
      'stroke-width': 2.8,
      filter: 'url(#cardShadow)'
    });
    CI(-132, 0, 28, '#0D1C44', cg, { stroke: oc.col, 'stroke-width': 2.6 });
    if (oc.icon === 'puzzle') {
      R(-144, -12, 24, 24, oc.col, 5, cg);
      CI(-132, -16, 6, oc.col, cg);
    } else if (oc.icon === 'pipe') {
      LN('M -148 0 L -116 0', oc.col, 6, cg, { 'stroke-linecap': 'round' });
      CI(-144, 0, 6, WHITE, cg);
      CI(-120, 0, 6, WHITE, cg);
    } else {
      R(-143, -14, 22, 28, WHITE, 4, cg);
      LN('M -138 -4 L -126 -4 M -138 4 L -126 4', TEAL, 2.6, cg);
    }
    TX(-82, 7, oc.txt, 18.5, WHITE, cg, { weight: 700, anchor: 'start' });
    drawAnimCheck(cg, 148, 0, oc.t0 + 0.55, 16, WHITE, MINT_OK);
    REV(cg, oc.t0, 18, 0);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    innerGear.setAttribute('transform', 'rotate(' + ((t * 52) % 360).toFixed(1) + ')');
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.65, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.15, dur: 0.88, pose: 'presentBoth' }
      ],
      false
    );
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.00, dur: 0.82, pose: 'inspectMonitorSeated' },
        { t: B + 3.05, dur: 0.88, pose: 'pointLeft' },
        { t: B + 4.30, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 05 · B03 (Slot 4: 60.0..75.0s | Video 00:24.38 – 00:33.36 · dur = 8.98s)
   VO (lt = 0.00..8.98s):
   "Opsi ini bisa berupa(0.06-0.86) penambahan atau peningkatan fitur(0.86-2.74)
    pada solusi CRM yang sudah ada,(2.74-4.52) integrasi antar-sistem(4.90-5.81)
    agar data bisa mengalir lintas instrumen komunikasi,(6.08-8.82)"
   ANALOGI METAFORA VISUAL MURNI TANPA MOTION TEXT (1-BY-1, 0% OVERLAP):
   - Kiri: Nadia di konsol menggerakkan Derek Lengan Mekanis yang memasang Kepingan Puzzle
     Modul Fitur Baru ke atas Bangunan Modular Solusi CRM yang sudah ada
   - Kanan: Spesialis CS memantau Jembatan Pipa Transparan & Katup Emas yang mengalirkan
     Bola Data dari 3 Menara Instrumen (Chat, Suara, Tatap Muka) ke Tangki Inti CRM
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // 1. LEFT WORKSTATION & PURE VISUAL METAPHOR (`seatX = 185`, `cx = 585`):
  //    Mechanical Crane lowering a New Feature Puzzle Block into Existing CRM Modular Tower
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 185, 800, 0.84, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });

  const modTowerWrap = G({ transform: 'translate(585, 520)' }, env.hero);
  // Glowing Base Pedestal
  EL(0, 168, 175, 22, 'rgba(92, 225, 230, 0.16)', modTowerWrap);
  R(-155, 142, 310, 24, '#183572', 12, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  // Existing CRM Base Block 1 (Bottom)
  R(-128, 52, 256, 88, '#13285E', 18, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-98, 76, 84, 14, TEAL_LIGHT, 7, modTowerWrap, { opacity: 0.85 });
  R(-98, 100, 142, 12, '#4A78B8', 6, modTowerWrap, { opacity: 0.75 });
  CI(82, 96, 18, '#0D1C44', modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
  CI(82, 96, 7, TEAL_LIGHT, modTowerWrap);
  // Existing CRM Base Block 2 (Middle — with top puzzle socket notch)
  R(-128, -42, 256, 90, '#173475', 18, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-32, -44, 64, 22, '#0B173D', 10, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
  R(-98, -14, 110, 14, MINT_OK, 7, modTowerWrap, { opacity: 0.85 });
  R(-98, 10, 76, 12, '#5CE1E6', 6, modTowerWrap, { opacity: 0.75 });
  CI(82, 4, 18, '#0D1C44', modTowerWrap, { stroke: MINT_OK, 'stroke-width': 2.4 });
  CI(82, 4, 7, MINT_OK, modTowerWrap);
  REV(modTowerWrap, B + 0.35, 0, 18);

  // Crane & New Feature Puzzle Module descending and clicking in (`B + 0.86s`)
  const craneDropWrap = G({ transform: 'translate(585, 520)' }, env.hero);
  const craneClawG = G({ 'data-self-tf': '1' }, craneDropWrap);
  // Crane cable & prongs
  LN('M 0 -360 L 0 -208', GOLD_ACCENT, 5, craneClawG);
  R(-36, -214, 72, 16, GOLD_ACCENT, 8, craneClawG, { stroke: NAVY_DEEP, 'stroke-width': 2.2 });
  PA('M -32 -198 L -52 -172 L -38 -156', 'none', craneClawG, { stroke: GOLD_ACCENT, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M 32 -198 L 52 -172 L 38 -156', 'none', craneClawG, { stroke: GOLD_ACCENT, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  // Glowing Golden New Feature Puzzle Block with Bottom Interlocking Tab
  const newModBlock = G({}, craneClawG);
  R(-128, -142, 256, 92, '#1F4B6E', 18, newModBlock, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Interlocking bottom jigsaw tab that fits into the middle block's socket
  R(-28, -54, 56, 22, GOLD_ACCENT, 9, newModBlock, { stroke: WHITE, 'stroke-width': 2.0 });
  // Star / Plus feature upgrade icon inside the new module (pure visual, zero text)
  CI(-64, -96, 26, '#0E224D', newModBlock, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  LN('M -64 -110 L -64 -82 M -78 -96 L -50 -96', GOLD_ACCENT, 4.2, newModBlock, { 'stroke-linecap': 'round' });
  R(-20, -112, 108, 14, GOLD_ACCENT, 7, newModBlock);
  R(-20, -88, 78, 12, WHITE, 6, newModBlock, { opacity: 0.88 });
  drawAnimCheck(newModBlock, 106, -120, B + 2.55, 18, WHITE, MINT_OK);
  REV(craneDropWrap, B + 0.86, 0, -20);

  // 2. RIGHT WORKSTATION & PURE VISUAL METAPHOR (`seatX = 1735`, `cx = 1235`):
  //    3 Communication Instrument Silos (Chat, Voice, Tatap Muka) connected by Glass Pipes & Golden Valve into Core CRM Tank
  const csDesk = mkSeatedWorkstationActor(env.hero, 1735, 800, 0.84, 'cs_agent', -1, {
    withHeadset: true,
    monCol: MINT_OK
  });

  const pipeSystemWrap = G({ transform: 'translate(1235, 505)' }, env.hero);
  // Outer Glass Conduit Pipes from 3 Silos to Central Valve & Bottom CRM Reservoir
  PA('M -185 -105 L -185 -10 L 185 -10 L 185 -105', 'none', pipeSystemWrap, {
    stroke: '#1A3B75',
    'stroke-width': 24,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  LN('M 0 -105 L 0 95', '#1A3B75', 24, pipeSystemWrap, { 'stroke-linecap': 'round' });
  // Animated Glowing Liquid / Data Stream inside the pipes
  const flowLeftRight = PA('M -185 -105 L -185 -10 L 0 -10 M 185 -105 L 185 -10 L 0 -10', 'none', pipeSystemWrap, {
    stroke: TEAL_LIGHT,
    'stroke-width': 10,
    'stroke-dasharray': '14 12',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const flowDownCore = LN('M 0 -105 L 0 95', MINT_OK, 10, pipeSystemWrap, {
    'stroke-dasharray': '14 12',
    'stroke-linecap': 'round'
  });
  REV(pipeSystemWrap, B + 4.85, 0, 16);

  // 3 Instrument Silo Domes on Top (`B + 5.10s`, `B + 5.45s`, `B + 5.80s` — Pure visual icons!)
  // Left Silo: Smartphone & Chat Bubble
  const siloChat = G({ transform: 'translate(-185, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloChat, { stroke: TEAL_LIGHT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  R(-20, -24, 26, 44, '#0B1739', 6, siloChat, { stroke: WHITE, 'stroke-width': 2.2 });
  R(-15, -16, 16, 26, TEAL_LIGHT, 3, siloChat);
  R(2, -22, 26, 20, GOLD_ACCENT, 6, siloChat);
  PA('M 6 -2 L 2 5 L 12 -2 Z', GOLD_ACCENT, siloChat);
  REV(siloChat, B + 5.10, 0, -16);

  // Center Silo: Headset & Soundwave
  const siloVoice = G({ transform: 'translate(0, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloVoice, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  PA('M -22 4 C -22 -22 22 -22 22 4', 'none', siloVoice, { stroke: WHITE, 'stroke-width': 4.0, 'stroke-linecap': 'round' });
  R(-26, -2, 10, 18, GOLD_ACCENT, 5, siloVoice);
  R(16, -2, 10, 18, GOLD_ACCENT, 5, siloVoice);
  LN('M -8 2 L -8 12 M 0 -4 L 0 16 M 8 2 L 8 12', TEAL_LIGHT, 3.2, siloVoice, { 'stroke-linecap': 'round' });
  REV(siloVoice, B + 5.45, 0, -16);

  // Right Silo: Face-to-Face Kiosk / Two People Meeting Icon
  const siloMeet = G({ transform: 'translate(185, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloMeet, { stroke: MINT_OK, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  CI(-14, -10, 9, TEAL_LIGHT, siloMeet);
  PA('M -28 16 C -28 2 -2 2 -2 16 Z', TEAL_LIGHT, siloMeet);
  CI(14, -10, 9, GOLD_ACCENT, siloMeet);
  PA('M 2 16 C 2 2 28 2 28 16 Z', GOLD_ACCENT, siloMeet);
  REV(siloMeet, B + 5.80, 0, -16);

  // Central Rotating Golden Integration Valve Wheel (`y = -10`)
  const valveWheelG = G({ transform: 'translate(0, -10)', 'data-self-tf': '1' }, pipeSystemWrap);
  CI(0, 0, 34, '#0E204D', valveWheelG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  LN('M -28 0 L 28 0 M 0 -28 L 0 28', GOLD_ACCENT, 4.5, valveWheelG);
  CI(0, 0, 12, MINT_OK, valveWheelG, { stroke: WHITE, 'stroke-width': 2.4 });

  // Bottom Unified CRM Reservoir Core (`y = +118`, `B + 6.35s`)
  const coreTankG = G({ transform: 'translate(0, 118)' }, pipeSystemWrap);
  R(-165, -44, 330, 88, '#122B64', 24, coreTankG, { stroke: MINT_OK, 'stroke-width': 3.4, filter: 'url(#cardShadow)' });
  R(-142, -22, 220, 16, MINT_OK, 8, coreTankG, { opacity: 0.90 });
  R(-142, 4, 165, 14, TEAL_LIGHT, 7, coreTankG, { opacity: 0.80 });
  drawAnimCheck(coreTankG, 118, 0, B + 7.10, 22, WHITE, MINT_OK);
  REV(coreTankG, B + 6.35, 0, 16);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    // Smooth crane lowering & locking into the top puzzle socket (`lt = 1.00..2.35s`)
    const dropU = easeOutBack(clamp01((lt - 1.00) / 1.35));
    const dropY = lerp(-68, 6, dropU);
    craneClawG.setAttribute('transform', 'translate(0,' + dropY.toFixed(2) + ')');

    // Continuous data stream & rotating golden integration valve
    flowLeftRight.setAttribute('stroke-dashoffset', (-t * 54).toFixed(1));
    flowDownCore.setAttribute('stroke-dashoffset', (-t * 54).toFixed(1));
    valveWheelG.setAttribute('transform', 'translate(0, -10) rotate(' + ((t * 46) % 360).toFixed(1) + ')');

    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 0.85, dur: 0.88, pose: 'pointRight' },
        { t: B + 2.55, dur: 0.85, pose: 'nodApproveSeated' },
        { t: B + 4.20, dur: 0.90, pose: 'typingSeated' }
      ],
      false
    );
    animateLeadPresenter(
      csDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 3.40, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 4.95, dur: 0.88, pose: 'presentLeft' },
        { t: B + 6.95, dur: 0.88, pose: 'nodApproveSeated' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:34.01 – 00:39.00 · dur = 4.99s)
   VO (lt = 0.00..4.99s):
   "atau penyesuaian proses kerja(0.21-1.24) dan pelatihan pengguna(1.41-2.41)
    tanpa harus mengubah sistem itu sendiri.(2.41-4.73)"
   AKTIVITAS NYATA COACHING & PENYESUAIAN SOP DI MEJA KERJA (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Raka berdiri memandu langsung
   - Tengah: 2 Ilustrasi Ikon Besar (Papan Alur SOP & Lencana Pelatihan) + Kubah Perisai Sistem Utuh
   - Kanan: Nadia & Agen CS duduk di workstation CRM mempraktikkan SOP
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Left: Raka standing coaching the team (`x = 185, floorY = 798`)
  const raka = mkInsightChar(env.hero, 185, 798, 0.92, 'raka', 1);

  // Right: Two frontline users seated at workstations receiving live SOP & training (`seatX = 1365 & 1740`)
  const agent1Desk = mkSeatedWorkstationActor(env.hero, 1365, 798, 0.80, 'nadia', -1, {
    monCol: TEAL_LIGHT
  });
  const agent2Desk = mkSeatedWorkstationActor(env.hero, 1740, 798, 0.80, 'cs_agent', -1, {
    withHeadset: true,
    monCol: MINT_OK
  });

  // Center-Left Illustrated Cards (`cx = 715` — short 2-3 word labels, generous spacing, 0% overlap!)
  // Visual 1 (`B + 0.20s`): Penyesuaian Proses Kerja (Illustrated 3-Step Flowchart Board)
  const sopCard = G({ transform: 'translate(555, 415)' }, env.hero);
  R(-135, -110, 270, 220, 'rgba(17, 36, 84, 0.96)', 24, sopCard, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  // Illustrated Workflow Clipboard & 3 Connected Steps
  R(-46, -74, 92, 96, '#0E214F', 12, sopCard, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-22, -84, 44, 16, GOLD_ACCENT, 6, sopCard);
  CI(-22, -46, 8, TEAL_LIGHT, sopCard);
  LN('M -6 -46 L 28 -46', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-22, -22, 8, GOLD_ACCENT, sopCard);
  LN('M -6 -22 L 28 -22', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-22, 2, 8, MINT_OK, sopCard);
  LN('M -6 2 L 28 2', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  TX(0, 68, 'Penyesuaian SOP', 18.0, WHITE, sopCard, { weight: 700 });
  drawAnimCheck(sopCard, 96, -78, B + 1.15, 17, WHITE, MINT_OK);
  REV(sopCard, B + 0.20, 0, -18);

  // Visual 2 (`B + 1.45s`): Pelatihan Pengguna (Illustrated Graduation Cap & Coaching Emblem)
  const trainCard = G({ transform: 'translate(875, 415)' }, env.hero);
  R(-135, -110, 270, 220, 'rgba(17, 36, 84, 0.96)', 24, trainCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -26, 48, '#0E214F', trainCard, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  PA('M -34 -32 L 0 -50 L 34 -32 L 0 -14 Z', GOLD_ACCENT, trainCard);
  R(-18, -16, 36, 16, TEAL_LIGHT, 5, trainCard);
  LN('M 28 -30 L 28 -8', WHITE, 3.0, trainCard);
  TX(0, 68, 'Pelatihan Tim', 18.0, GOLD_ACCENT, trainCard, { weight: 700 });
  drawAnimCheck(trainCard, 96, -78, B + 2.30, 17, WHITE, MINT_OK);
  REV(trainCard, B + 1.45, 0, -18);

  // Visual 3 (`B + 2.55s`): Tanpa Ubah Sistem Pill (`y = 588` — 63px clear below cards!)
  const noCodePill = G({ transform: 'translate(715, 588)' }, env.hero);
  R(-215, -25, 430, 50, MINT_OK, 25, noCodePill, { stroke: WHITE, 'stroke-width': 2.5, filter: 'url(#cardShadow)' });
  TX(-18, 7, 'Tanpa Mengubah Sistem CRM', 17.5, NAVY_DEEP, noCodePill, { weight: 700 });
  drawAnimCheck(noCodePill, 178, 0, B + 3.30, 17, WHITE, NAVY);
  REV(noCodePill, B + 2.55, 0, 14);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.40, dur: 0.85, pose: 'pointRight' },
        { t: B + 2.55, dur: 0.85, pose: 'presentBoth' }
      ],
      false
    );
    animateLeadPresenter(
      agent1Desk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.45, dur: 0.85, pose: 'presentLeft' },
        { t: B + 2.80, dur: 0.85, pose: 'nodApproveSeated' },
        { t: B + 3.80, dur: 0.85, pose: 'typingSeated' }
      ],
      false
    );
    animateLeadPresenter(
      agent2Desk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.55, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 2.65, dur: 0.85, pose: 'typingSeated' },
        { t: B + 3.85, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | Video 00:39.00 – 00:44.76 · dur = 5.76s)
   VO (lt = 0.00..5.76s):
   "Menutup kesenjangan(0.12-0.95) lewat kustomisasi sistem(0.95-2.27)
    perlu mempertimbangkan risiko kompleksitas(2.27-4.41) pemeliharaan di masa depan.(4.41-5.65)"
   METAFORA FISIK MENARA RODA GIGI RUMIT & BOLA BESI BEBAN PEMELIHARAAN (MINIM TEKS, 1-BY-1):
   - Kiri: Raka memegang tablet memberi peringatan arsitektur
   - Tengah: Menara Roda Gigi Kustomisasi Kusut + Bola Beban Besi Raksasa "BEBAN MAINTENANCE"
   - Kanan: Teknisi IT duduk kewalahan di meja kerja
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_complexity_risk', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // Key Point Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Hidden Risk of Over-Customization', CORAL_ALERT);

  // 1. LEFT: Raka evaluating long-term maintenance risk (`x = 215, floorY = 800`)
  const raka = mkInsightChar(env.hero, 215, 800, 0.94, 'raka', 1, { withTablet: true });

  // 2. CENTER VISUAL METAPHOR (`cx = 895, cy = 465`):
  //    Step 1 (`B + 1.68s`): Tangled Custom Gear Tower ("kustomisasi sistem")
  const towerG = G({ transform: 'translate(735, 455)' }, env.hero);
  R(-175, -165, 350, 330, 'rgba(34, 18, 48, 0.95)', 26, towerG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  const gear1 = gearShape(towerG, -58, -42, 54, 26, 8, CORAL_ALERT, '#2A142D');
  const gear2 = gearShape(towerG, 56, -8, 44, 21, 8, GOLD_ACCENT, '#2A142D');
  const gear3 = gearShape(towerG, -18, 48, 38, 18, 7, '#9E7BB8', '#2A142D');
  TX(0, 128, 'Kustomisasi Sistem', 18.5, GOLD_ACCENT, towerG, { weight: 700 });
  REV(towerG, B + 1.68, -18, 0);

  //    Step 2 (`B + 2.65s`): Giant Heavy Iron Ball & Chain ("risiko kompleksitas pemeliharaan di masa depan")
  const ballWrap = G({ transform: 'translate(1165, 455)' }, env.hero);
  R(-165, -165, 330, 330, 'rgba(54, 16, 36, 0.95)', 26, ballWrap, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Heavy chain & iron ball
  LN('M 0 -145 L 0 -62', '#9EB2C8', 8, ballWrap, { 'stroke-dasharray': '10 7', 'stroke-linecap': 'round' });
  CI(0, 12, 74, '#182238', ballWrap, { stroke: CORAL_ALERT, 'stroke-width': 4.0 });
  CI(-22, -14, 14, 'rgba(255,255,255,0.18)', ballWrap);
  TX(0, 6, 'BEBAN', 19.0, GOLD_ACCENT, ballWrap, { weight: 700 });
  TX(0, 32, 'MAINTENANCE', 14.5, WHITE, ballWrap, { weight: 700 });
  TX(0, 128, 'Risiko Kompleksitas !', 18.5, '#FFD4DC', ballWrap, { weight: 700 });
  drawAnimCross(ballWrap, 122, -124, B + 4.35, 18, CORAL_ALERT, WHITE);
  REV(ballWrap, B + 2.65, 18, 0);

  // 3. RIGHT REAL IT ACTIVITY (`seatX = 1715`): Stressed IT Staff at workstation
  const itStaff = mkSeatedWorkstationActor(env.hero, 1715, 800, 0.86, 'staff_manual', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#3A1830',
    deskBody: '#3A2348'
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const wobble = Math.sin(t * 6.5) * 4.0;
    gear1.setAttribute('transform', 'translate(-58,-42) rotate(' + (t * 28 + wobble).toFixed(1) + ')');
    gear2.setAttribute('transform', 'translate(56,-8) rotate(' + (-t * 34 - wobble).toFixed(1) + ')');
    gear3.setAttribute('transform', 'translate(-18,48) rotate(' + (t * 22 + wobble).toFixed(1) + ')');

    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.65, dur: 0.82, pose: 'pointRight' },
        { t: B + 2.55, dur: 0.82, pose: 'ponderChin' },
        { t: B + 3.70, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      itStaff.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.65, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 2.65, dur: 0.90, pose: 'confused' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 08 · B06 (Slot 7: 105.0..120.0s | Video 00:44.76 – 00:56.81 · dur = 12.05s)
   VO (lt = 0.00..12.05s):
   "Pada banyak kasus,(0.65-1.20) penyesuaian proses kerja atau pelatihan(1.20-3.30)
    justru menjadi opsi yang lebih proporsional(3.30-5.75) dibandingkan(5.75-6.50)
    menambah kustomisasi pada sistem,(6.50-7.95) terutama untuk kesenjangan
    yang sifatnya bukan kesenjangan fungsional murni.(8.41-11.71)"
   CONTOH USECASE DUNIA KERJA NYATA CRM (PROPORSIONAL SOP & FORM RINGKAS vs OVER-CUSTOMIZATION FORM 42 FIELD):
   - Babak 1 (0.00..5.75s) & Panel Kiri Split-Screen:
     Nadia duduk mengetik di workstation CRM dengan Panduan SOP 3 Langkah + Layar UI CRM Proporsional
     ("CRM TICKET — 3 FIELD INTI": Data Pelanggan, Kategori, Solusi ✓) + Neraca "Lebih Proporsional ✓"
   - Babak 2 (lt = 5.75s) Panel Kanan Split-Screen:
     Usecase Kustomisasi Berlebih di Dunia Kerja Nyata CRM: Hanya karena masalah disiplin pengisian tiket
     (Gap Non-Fungsional), layar CRM dirombak menjadi "FORM KUSTOM 42 FIELD WAJIB *" + Pop-Up Berlapis
     ("! Wajib 4x Approval Supervisor", "! Script Validasi Kustom Error") yang membuat Agen CRM kewalahan (✕)
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b06_proportional_workflow_vs_customization_split', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // 1. FULL-FRAME HERO GROUP: Centered at `x = 960` (`0..5.70s`), slides smoothly to Left (`x = 468`) at `lt = 5.75s`!
  const propWrap = G({ transform: 'translate(960, 495)', 'data-self-tf': '1' }, env.hero);

  // Nadia seated at her CRM Workstation (`floorY = 305` local -> `800` world!)
  const nadiaDesk = mkSeatedWorkstationActor(propWrap, -385, 305, 0.84, 'nadia', 1, {
    monCol: MINT_OK
  });

  // 1-by-1 Visual 1 (`B + 1.20s`): Real CRM Proportional Ticket Screen + SOP & Training Badges (`x = -15, y = -35`)
  const crmPropWin = G({ transform: 'translate(-15, -35)' }, propWrap);
  R(-185, -145, 370, 290, 'rgba(15, 34, 76, 0.97)', 22, crmPropWin, {
    stroke: MINT_OK,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  R(-168, -128, 336, 34, '#163868', 10, crmPropWin);
  CI(-146, -111, 5.5, CORAL_ALERT, crmPropWin);
  CI(-128, -111, 5.5, GOLD_ACCENT, crmPropWin);
  CI(-110, -111, 5.5, MINT_OK, crmPropWin);
  TX(18, -106, 'CRM TICKET · SOP STANDAR', 12.5, MINT_OK, crmPropWin, { weight: 700, 'letter-spacing': '0.05em' });

  // 3 Clean Standard CRM Ticket Fields
  [
    { y: -62, lbl: '01 · Nama & Kontak',     col: TEAL_LIGHT },
    { y: -14, lbl: '02 · Kategori Keluhan',  col: GOLD_ACCENT },
    { y:  34, lbl: '03 · Tindakan Solusi',   col: MINT_OK }
  ].forEach((fd) => {
    R(-156, fd.y - 18, 312, 36, '#132A5E', 10, crmPropWin, { stroke: fd.col, 'stroke-width': 2.0 });
    CI(-134, fd.y, 8, fd.col, crmPropWin);
    TX(-114, fd.y + 5, fd.lbl, 14.0, WHITE, crmPropWin, { weight: 600, anchor: 'start' });
    CI(134, fd.y, 10, MINT_OK, crmPropWin);
  });

  // Bottom SOP + Coaching Pills inside Proportional CRM Panel
  R(-156, 78, 148, 42, '#174A66', 12, crmPropWin, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
  TX(-82, 104, 'SOP 3 Langkah', 13.5, WHITE, crmPropWin, { weight: 700 });
  R(8, 78, 148, 42, '#174A66', 12, crmPropWin, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  TX(82, 104, 'Pelatihan Agen', 13.5, GOLD_ACCENT, crmPropWin, { weight: 700 });
  REV(crmPropWin, B + 1.20, -16, 0);

  // 1-by-1 Visual 2 (`B + 3.45s`): Balanced Proportional Scale Emblem (`x = +325, y = -35`)
  const balG = G({ transform: 'translate(325, -35)' }, propWrap);
  CI(0, 0, 118, 'rgba(14, 34, 72, 0.96)', balG, { stroke: MINT_OK, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  R(-70, 46, 140, 12, GOLD_ACCENT, 6, balG);
  R(-6, -50, 12, 98, GOLD_ACCENT, 5, balG);
  R(-78, -38, 156, 9, TEAL_LIGHT, 4.5, balG);
  CI(-60, -4, 24, '#143C5E', balG, { stroke: MINT_OK, 'stroke-width': 2.4 });
  CI(60, -4, 24, '#143C5E', balG, { stroke: MINT_OK, 'stroke-width': 2.4 });
  TX(0, 84, 'Lebih Proporsional', 15.0, MINT_OK, balG, { weight: 700 });
  drawAnimCheck(balG, 88, -84, B + 4.80, 18, WHITE, MINT_OK);
  REV(balG, B + 3.45, 18, 0);

  // 2. RIGHT SPLIT-SCREEN WIPE PANEL: Enters at `lt = 5.75s` ("dibandingkan menambah kustomisasi pada sistem")!
  //    Shows Real-World CRM Over-Customization Use-Case: Bloated 42-Mandatory-Field Ticket Form + Multi-Popup Blockers!
  const splitRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(964, -120, 1020, 1300, '#261830', 0, splitRightG);
  LN('M 964 -80 L 964 1140', CORAL_ALERT, 6, splitRightG);

  const overCustDesk = mkSeatedWorkstationActor(splitRightG, 1745, 804, 0.82, 'staff_manual', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#3A1830',
    deskBody: '#483454'
  });

  // Real-World Over-Customized CRM UI Screen (`cx = 1285, cy = 445`)
  const custWarn = G({ transform: 'translate(1285, 445)' }, splitRightG);
  R(-255, -180, 510, 360, '#2D142C', 22, custWarn, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Top CRM Window Header: Over-Customized Form
  R(-236, -162, 472, 36, '#481838', 10, custWarn);
  CI(-212, -144, 5.5, CORAL_ALERT, custWarn);
  CI(-194, -144, 5.5, GOLD_ACCENT, custWarn);
  TX(-22, -139, 'CRM FORM KUSTOM · 42 FIELD WAJIB *', 12.5, '#FFD4DC', custWarn, { weight: 700, 'letter-spacing': '0.045em' });
  R(142, -156, 86, 24, CORAL_ALERT, 8, custWarn);
  TX(185, -140, 'OVERLOAD', 11.0, WHITE, custWarn, { weight: 700 });

  // Grid of 9 Mandatory Custom Fields (#01* .. #09*) + "...+33 Field Lainya" cluttering the CRM Ticket Screen (0% overlap!)
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const fx = -230 + col * 156;
      const fy = -114 + row * 40;
      const fNum = String(row * 3 + col + 1).padStart(2, '0');
      R(fx, fy, 144, 30, '#3D1B38', 7, custWarn, { stroke: row < 2 ? CORAL_ALERT : '#8A4268', 'stroke-width': 1.6 });
      const lbl = (row === 2 && col === 2) ? '+34 Field Wajib *' : ('Field Kustom #' + fNum + ' *');
      TX(fx + 12, fy + 20, lbl, 11.2, '#FFCCD5', custWarn, { weight: 600, anchor: 'start' });
    }
  }
  REV(custWarn, B + 6.35, 16, 0);

  // Cascading Over-Customization Blocker Banner 1 (`B + 6.95s` — Approval & Custom Script Overload)
  const popErr1 = G({ transform: 'translate(1285, 492)' }, splitRightG);
  R(-225, -24, 450, 48, '#581936', 12, popErr1, { stroke: GOLD_ACCENT, 'stroke-width': 2.4, filter: 'url(#cardShadow)' });
  TX(0, 6, '! Wajib 4x Approval & Validasi Script Kustom', 14.5, GOLD_ACCENT, popErr1, { weight: 700 });
  REV(popErr1, B + 6.95, 0, 12);

  // Bottom Summary Label Inside Right Panel (`B + 7.55s` — Non-Functional Gap Over-Customized)
  const popErr2 = G({ transform: 'translate(1285, 565)' }, splitRightG);
  R(-235, -28, 470, 56, '#42122B', 16, popErr2, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  TX(-14, 7, 'Kustomisasi Berlebih (Gap Non-Fungsional)', 15.5, WHITE, popErr2, { weight: 700 });
  drawAnimCross(popErr2, 202, 0, B + 7.85, 16, CORAL_ALERT, WHITE);
  REV(popErr2, B + 7.55, 0, 12);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const splitU = easeInOutCubic(clamp01((lt - 5.75) / 0.58));
    const heroX = lerp(960, 468, splitU);
    const heroSc = lerp(1.00, 0.84, splitU);
    propWrap.setAttribute('transform', 'translate(' + heroX.toFixed(1) + ', 495) scale(' + heroSc.toFixed(3) + ')');
    splitRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(1) + ', 0)');

    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.25, dur: 0.88, pose: 'inspectMonitorSeated' },
        { t: B + 3.45, dur: 0.90, pose: 'presentRight' },
        { t: B + 4.95, dur: 0.85, pose: 'nodApproveSeated' },
        { t: B + 6.60, dur: 0.92, pose: 'typingSeated' }
      ],
      false
    );
    animateLeadPresenter(
      overCustDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 6.80, dur: 0.85, pose: 'confused' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 09 · TH03 (Slot 8: 120.0..135.0s | Video 00:55.39 – 01:01.10 · dur = 5.71s)
   VO (lt = 0.00..5.71s):
   "Setiap opsi yang sudah disusun(0.30-1.81) perlu dinilai kelayakannya(2.13-3.34)
    sebelum diajukan sebagai rekomendasi akhir.(3.34-5.56)"
   MEDIUM OVER-THE-SHOULDER (OTS) 3/4 MEETING COMPOSITION (TAMPAK BELAKANG AUDIENS MELIHAT KE PRESENTASI):
   - Audiens depan tampak belakang melihat ke Smart Presentation Board
   - Di papan tampil Visual Corong / Gerbang Filter 3 Tahap dengan label singkat (0% overlap!)
============================================================================ */
{
  const B = 120.0;
  const s = createStage('th03_feasibility_assessment_gate_ots', B, B + 14.8, 'light');

  // 1. ARCHITECTURAL DAYLIGHT MEETING ROOM IN 3/4 PERSPECTIVE
  {
    const { bgFar, bgMid } = s;
    R(-320, -240, 2560, 1340, '#F3F7FB', 0, bgFar);
    PA('M -320 -240 L 352 -240 L 352 980 L -320 980 Z', '#E4ECF3', bgFar);
    LN('M 352 -180 L 352 960', '#D1DCE7', 3.0, bgFar);
    PA('M 1420 -240 L 2240 -240 L 2240 980 L 1420 980 Z', '#F0EEE9', bgFar);

    R(136, 152, 168, 560, '#1B2542', 4, bgFar);
    R(152, 168, 136, 530, '#DAE7F2', 2, bgFar);
    LN('M 152 365 L 288 365', '#1B2542', 10, bgFar);

    R(-42, 134, 152, 102, '#D5A26C', 6, bgFar);
    R(-48, 126, 164, 18, '#C08B55', 4, bgFar);
    [238, 434, 628].forEach((sy) => R(-64, sy, 194, 12, '#99A8B8', 3, bgFar));
    [276, 472].forEach((ry) => {
      [-44, -2, 40, 82].forEach((bx, bi) => {
        R(bx, ry, 36, 154, bi % 2 === 0 ? '#182344' : '#202E56', 4, bgFar);
        R(bx + 7, ry + 20, 22, 46, '#E8EFF6', 2, bgFar);
        CI(bx + 18, ry + 116, 6.5, '#C9D6E4', bgFar);
        CI(bx + 18, ry + 116, 3.5, '#182344', bgFar);
      });
    });

    const glassDefs = N('defs', {}, bgMid);
    const glassClip = N('clipPath', { id: 'th03Kb3GlassPartClip' }, glassDefs);
    PA('M 696 124 L 1416 14 L 1416 930 L 696 930 Z', WHITE, glassClip);

    const glassPaneG = G({ 'clip-path': 'url(#th03Kb3GlassPartClip)' }, bgMid);
    R(680, 0, 750, 940, '#EEF5FB', 0, glassPaneG);
    PA('M 680 400 L 1430 322 L 1430 940 L 680 940 Z', '#E1EEF8', glassPaneG);
    PA('M 760 0 L 895 0 L 735 930 L 615 930 Z', 'rgba(255,255,255,0.56)', glassPaneG);
    PA('M 1145 0 L 1320 0 L 1150 930 L 985 930 Z', 'rgba(255,255,255,0.62)', glassPaneG);

    LN('M 696 124 L 1416 14', '#19233E', 18, bgMid);
    LN('M 696 294 L 1416 204', '#19233E', 13, bgMid);
    [696, 902, 1108, 1416].forEach((mx, mi) => {
      const topY = 124 + ((mx - 696) / (1416 - 696)) * (14 - 124);
      R(mx - (mi === 3 ? 10 : 8), topY - 4, mi === 3 ? 20 : 16, 945 - topY, '#19233E', 2, bgMid);
    });

    R(1426, 692, 366, 268, '#D79452', 6, bgMid);
    R(1426, 684, 366, 14, '#E6AD73', 4, bgMid);

    LN('M 1712 -40 L 1712 84', '#2A3656', 4.5, bgMid);
    R(1697, 80, 30, 26, '#435375', 5, bgMid);
    drawVolumetricSpotlight(bgMid, 1712, 186, 1690, 720, 185, 420, 'rgba(255, 246, 208, 0.22)');
    PA('M 1600 186 C 1604 118 1650 106 1712 106 C 1774 106 1820 118 1824 186 Z', '#17203A', bgMid);
    EL(1712, 186, 112, 13, '#2B395C', bgMid);
  }

  s.dofFn = () => ({ far: 2.5, mid: 1.05, hero: 0.0, bokeh: 10.5 });

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.58s`)
  addTopicPopUpCard(s, B, 0.08, 1.58, '', 'Feasibility Check Before Final Pitch', GOLD_ACCENT);

  // 2. MIDGROUND LEFT-CENTER: UPRIGHT SMART PRESENTATION BOARD (`cx = 675` — shifted left so Raka's hand has 60px+ clearance!)
  const boardRootG = G({}, s.hero);
  LN('M 481 824 L 449 978', '#151F3D', 15, boardRootG, { 'stroke-linecap': 'round' });
  LN('M 869 824 L 901 978', '#151F3D', 15, boardRootG, { 'stroke-linecap': 'round' });
  LN('M 675 824 L 687 972', '#0E162E', 11, boardRootG, { 'stroke-linecap': 'round' });
  R(461, 892, 428, 9, '#1E2D56', 4.5, boardRootG);

  const boardG = G({ transform: 'translate(675, 501)' }, boardRootG);
  R(-276, -325, 552, 650, '#0B132B', 20, boardG, {
    stroke: '#385582',
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  const uiWin = drawCrmWindowShell(boardG, 0, 1, 520, 616, 'FEASIBILITY FILTER', TEAL_LIGHT, 'GATE');

  // Visual Step 1 ("Setiap opsi yang sudah disusun" @ B + 1.72s): 3 Option Blocks Entering Funnel
  const w1 = G({ transform: 'translate(0, -172)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w1, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  CI(-155, 0, 32, '#0D1C44', w1, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-170, -15, 30, 30, TEAL_LIGHT, 6, w1);
  TX(-95, 8, '01 · Daftar Opsi Solusi', 21.0, WHITE, w1, { weight: 700, anchor: 'start' });
  REV(w1, B + 1.72, 0, 16);

  // Visual Step 2 ("perlu dinilai kelayakannya" @ B + 2.35s): Golden Feasibility Filter Funnel
  const w2 = G({ transform: 'translate(0, -8)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w2, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  PA('M -182 -24 L -128 -24 L -144 4 L -144 24 L -166 24 L -166 4 Z', GOLD_ACCENT, w2);
  TX(-95, 8, '02 · Uji Kelayakan', 21.0, GOLD_ACCENT, w2, { weight: 700, anchor: 'start' });
  REV(w2, B + 2.35, 0, 16);

  // Visual Step 3 ("sebelum diajukan sebagai rekomendasi akhir" @ B + 3.45s): Verified Final Recommendation
  const w3 = G({ transform: 'translate(0, 156)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w3, { stroke: MINT_OK, 'stroke-width': 3.0 });
  CI(-155, 0, 32, '#0D1C44', w3, { stroke: MINT_OK, 'stroke-width': 2.8 });
  drawAnimCheck(w3, -155, 0, B + 4.15, 20, WHITE, MINT_OK);
  TX(-95, 8, '03 · Rekomendasi Akhir', 21.0, MINT_OK, w3, { weight: 700, anchor: 'start' });
  REV(w3, B + 3.45, 0, 16);

  // 3. MIDGROUND RIGHT-CENTER: RAKA IN MEDIUM SHOT (`x = 1315` so his pointing hand never touches the board!)
  const raka = mkInsightChar(s.hero, 1315, 1086, 1.92, 'raka', -1, { gazeTarget: 'left_audience' });
  if (raka && raka.torso && raka.torso.el) {
    const tEl = raka.torso.el;
    if (raka.Larm && raka.Larm.el && raka.Rarm && raka.Rarm.el && raka.head && raka.head.el) {
      tEl.insertBefore(raka.Larm.el, tEl.firstChild);
      tEl.insertBefore(raka.Rarm.el, raka.head.el);
      raka.Larm.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (raka.Lhand && raka.Lhand.el && raka.Lhand.el.contains(p)) return;
        const fl = p.getAttribute('fill');
        if (fl === '#22366E' || fl === '#1B2B59') p.setAttribute('fill', '#1B2D5E');
      });
      raka.Rarm.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (raka.Rhand && raka.Rhand.el && raka.Rhand.el.contains(p)) return;
        const fl = p.getAttribute('fill');
        if (fl === '#1A2A57' || fl === '#142044') p.setAttribute('fill', '#22366E');
        if (fl && fl.indexOf('rgba(12,26,58') === 0) p.setAttribute('opacity', '0');
      });
    }
    if (raka.Rhand && raka.Rhand.el && raka.Rhand.el.firstChild) {
      raka.Rhand.el.firstChild.removeAttribute('transform');
    }
    const threeQuarterShiftG = G({ transform: 'translate(-8, 0)' });
    Array.from(tEl.children).forEach((chNode) => {
      if (chNode !== (raka.Larm && raka.Larm.el) && chNode !== (raka.Rarm && raka.Rarm.el) && chNode !== (raka.head && raka.head.el)) {
        if (chNode.getAttribute('opacity') !== '0') threeQuarterShiftG.appendChild(chNode);
      }
    });
    threeQuarterShiftG.querySelectorAll('ellipse, path').forEach((el) => {
      const fl = el.getAttribute('fill');
      if (el.tagName.toLowerCase() === 'ellipse' && el.getAttribute('cx') === '-42') el.setAttribute('opacity', '0');
      else if (fl === '#EFF8FB') el.setAttribute('fill', '#D5EAF7');
      else if (fl === '#D6EEF6') el.setAttribute('fill', '#BCDCF0');
    });
    R(-15, 8, 30, 9, '#0F1836', 2, threeQuarterShiftG);
    R(-6.5, 7.5, 13, 10, 'none', 2, threeQuarterShiftG, { stroke: '#C8D8E8', 'stroke-width': 2.0 });
    if (raka.Rarm && raka.Rarm.el) tEl.insertBefore(threeQuarterShiftG, raka.Rarm.el);
  }

  // 4. FOREGROUND OTS MEETING TABLE & COLLEAGUES (TAMPAK BELAKANG MELIHAT KE PRESENTASI!)
  const fgMeetingG = G({}, s.root);
  if (s.fgBokeh && s.fgBokeh.parentNode === s.root) {
    s.root.insertBefore(fgMeetingG, s.fgBokeh);
  }
  const fgDefs = N('defs', {}, fgMeetingG);
  const fgDofFilter = N('filter', { id: 'th03Kb3FgOtsSoft', x: '-15%', y: '-15%', width: '130%', height: '130%' }, fgDefs);
  N('feGaussianBlur', { stdDeviation: '0.75' }, fgDofFilter);

  const fgPlaneG = G({ filter: 'url(#th03Kb3FgOtsSoft)' }, fgMeetingG);

  const origApplyCamTh03 = s.applyCam.bind(s);
  s.applyCam = () => {
    origApplyCamTh03();
    const cx = (s.cam.x + s.cam.ox) - 960;
    const cy = (s.cam.y + s.cam.oy) - 540;
    const z = s.cam.z;
    const zNear = 1 + (z - 1) * 1.18;
    fgPlaneG.setAttribute(
      'transform',
      'translate(' + (960 - (960 + cx * 1.16) * zNear).toFixed(2) + ', ' + (540 - (540 + cy * 1.16) * zNear).toFixed(2) + ') scale(' + zNear.toFixed(4) + ')'
    );
  };
  s.applyCam();

  const fgTableG = G({}, fgPlaneG);
  PA('M -80 946 L 1990 960 L 1990 1120 L -80 1120 Z', '#212942', fgTableG);
  PA('M -80 946 L 1990 960 L 1990 972 L -80 958 Z', '#39486E', fgTableG);

  // Foreground Left OTS Colleague (`tampak belakang` looking at presentation)
  const colleague = createPerfectedChar(fgPlaneG, 212, 1316, 2.02, { role: 'raka', back: true });
  colleague.customRig = true;
  if (colleague.backHalo) colleague.backHalo.setAttribute('display', 'none');
  if (colleague.floorShadow) colleague.floorShadow.setAttribute('display', 'none');
  if (colleague.place) colleague.place.removeAttribute('filter');
  if (colleague.Lthigh && colleague.Lthigh.el) colleague.Lthigh.el.setAttribute('display', 'none');
  if (colleague.Rthigh && colleague.Rthigh.el) colleague.Rthigh.el.setAttribute('display', 'none');
  if (colleague.torso && colleague.torso.el) {
    const ctEl = colleague.torso.el;
    Array.from(ctEl.children).forEach((chNode) => {
      if (chNode.tagName && chNode.tagName.toLowerCase() === 'path') chNode.setAttribute('display', 'none');
    });
    const cSuitG = G({}, ctEl);
    if (colleague.head && colleague.head.el) ctEl.insertBefore(cSuitG, colleague.head.el);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L 78 92 L 72 -38 C 65 -96 60 -136 48 -144 Z', '#1E3168', cSuitG);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L -46 92 C -49 -12 -46 -88 -36 -144 Z', '#172652', cSuitG);
    PA('M -27 -144 C -11 -150 13 -150 29 -143 L 25 -136 C 10 -141 -9 -141 -24 -137 Z', '#F5FAFD', cSuitG);
  }
  if (colleague.head && colleague.head.el) {
    const chTurnG = colleague.head.el.firstChild;
    if (chTurnG) {
      while (chTurnG.firstChild) chTurnG.removeChild(chTurnG.firstChild);
      PA('M 28 -134 C 66 -126 81 -94 76 -52 C 72 -20 50 -3 22 -1 L 12 -124 Z', '#FDFEFE', chTurnG);
      PA('M -8 -172 C -60 -172 -88 -134 -85 -74 C -82 -26 -50 -2 -4 -1 C 28 0 50 -14 60 -42 C 65 -56 62 -74 56 -90 C 69 -104 78 -120 76 -138 C 72 -162 38 -172 -8 -172 Z', '#1F2855', chTurnG);
    }
  }

  const fgLaptopG = G({}, fgPlaneG);
  PA('M 18 864 L 494 872 C 510 872 522 882 526 898 L 562 1095 L -22 1095 L -2 884 C 0 871 8 864 18 864 Z', '#5A6C86', fgLaptopG);

  // Foreground Right OTS Nadia (`tampak belakang` looking at presentation)
  const nadiaOts = createPerfectedChar(fgPlaneG, 1702, 1338, 2.00, { role: 'nadia', back: true });
  nadiaOts.customRig = true;
  if (nadiaOts.backHalo) nadiaOts.backHalo.setAttribute('display', 'none');
  if (nadiaOts.floorShadow) nadiaOts.floorShadow.setAttribute('display', 'none');
  if (nadiaOts.place) nadiaOts.place.removeAttribute('filter');
  if (nadiaOts.Lthigh && nadiaOts.Lthigh.el) nadiaOts.Lthigh.el.setAttribute('display', 'none');
  if (nadiaOts.Rthigh && nadiaOts.Rthigh.el) nadiaOts.Rthigh.el.setAttribute('display', 'none');
  if (nadiaOts.torso && nadiaOts.torso.el) {
    const ntEl = nadiaOts.torso.el;
    Array.from(ntEl.children).forEach((chNode) => {
      if (chNode.tagName && chNode.tagName.toLowerCase() === 'path') chNode.setAttribute('display', 'none');
    });
    const nSuitG = G({}, ntEl);
    if (nadiaOts.head && nadiaOts.head.el) ntEl.insertBefore(nSuitG, nadiaOts.head.el);
    PA('M -47 -144 C -59 -136 -64 -96 -71 -38 L -77 92 L 77 92 L 71 -38 C 64 -96 59 -136 47 -144 Z', '#1D808D', nSuitG);
    PA('M 47 -144 C 59 -136 64 -96 71 -38 L 77 92 L 45 92 C 48 -12 45 -88 35 -144 Z', '#15646F', nSuitG);
  }
  if (nadiaOts.head && nadiaOts.head.el) {
    const nTurnG = nadiaOts.head.el.firstChild;
    if (nTurnG) {
      while (nTurnG.firstChild) nTurnG.removeChild(nTurnG.firstChild);
      PA('M -28 -134 C -68 -126 -83 -94 -78 -50 C -74 -20 -52 -4 -24 -2 L -12 -124 Z', '#FDFEFE', nTurnG);
      PA('M 6 -176 C 56 -176 88 -140 94 -78 C 97 -46 101 -20 96 -6 C 68 8 -18 8 -54 -8 C -60 -24 -56 -56 -58 -88 C -70 -102 -79 -118 -77 -136 C -73 -162 -38 -176 6 -176 Z', '#1F2855', nTurnG);
    }
  }

  const evalRakaOtsPose = (mode, t) => {
    const breath = Math.sin(t * 1.75);
    const gl = Math.sin((t - 0.18) * 1.90);
    const baseNear = {
      torsoTy: -192 - breath * 1.0,
      torsoR:  -1.2 + breath * 0.35,
      headTx:  -5.0,
      headTy:  -142 - gl * 0.50,
      headR:   -1.4 + gl * 0.80,
      rArmR:    -7 + breath * 0.8,
      rForeR:   80 + gl * 2.2,
      rHandR:    8 + gl * 1.6,
      rVec:    HAND_VECS.openPalm
    };
    if (mode === 'pointCard1') {
      return Object.assign(baseNear, { headR: -2.2 + gl * 0.75, lArmR: 74 + gl * 1.5, lForeR: 35 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
    }
    if (mode === 'pointCard2') {
      return Object.assign(baseNear, { headR: -1.4 + gl * 0.75, lArmR: 58 + gl * 1.5, lForeR: 31 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
    }
    return Object.assign(baseNear, { headR: -0.8 + gl * 0.75, lArmR: 47 + gl * 1.5, lForeR: 26 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
  };

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.25 && lt <= 5.95;

    const segs = [
      { t: B + 0.00, dur: 0.00, mode: 'pointCard1' },
      { t: B + 2.05, dur: 0.85, mode: 'pointCard2' },
      { t: B + 3.40, dur: 0.85, mode: 'pointCard3' }
    ];
    let stPose = evalRakaOtsPose(segs[0].mode, t);
    for (let i = 1; i < segs.length; i++) {
      if (t <= segs[i].t) break;
      const tgt = evalRakaOtsPose(segs[i].mode, t);
      stPose = t >= segs[i].t + segs[i].dur ? tgt : blendStandingPoseStates(stPose, tgt, segs[i].t, segs[i].dur, t);
    }

    if (raka && raka.root && raka.torso && raka.head) {
      raka.root.x = 0; raka.root.y = 0; raka.root.apply();
      raka.torso.tx = 0; raka.torso.ty = stPose.torsoTy; raka.torso.r = stPose.torsoR; raka.torso.apply();
      raka.head.tx  = stPose.headTx; raka.head.ty = stPose.headTy; raka.head.r = stPose.headR; raka.head.apply();
      if (raka.Larm && raka.Lfore && raka.Lhand) {
        raka.Larm.r  = stPose.lArmR;  raka.Larm.apply();
        raka.Lfore.r = stPose.lForeR; raka.Lfore.apply();
        raka.Lhand.r = stPose.lHandR; raka.Lhand.apply();
        applyHandVecDeterministic(raka.Lhand, stPose.lVec);
      }
      if (raka.Rarm && raka.Rfore && raka.Rhand) {
        raka.Rarm.r  = stPose.rArmR;  raka.Rarm.apply();
        raka.Rfore.r = stPose.rForeR; raka.Rfore.apply();
        raka.Rhand.r = stPose.rHandR; raka.Rhand.apply();
        applyHandVecDeterministic(raka.Rhand, stPose.rVec);
      }
      updateCharSpeech(raka, t, speaking);
    }

    const nodL = Math.sin((t + 0.3) * 1.75);
    if (colleague && colleague.root && colleague.torso && colleague.head) {
      colleague.root.x = 0; colleague.root.y = 0; colleague.root.apply();
      colleague.torso.tx = 0; colleague.torso.ty = -192 - nodL * 0.45; colleague.torso.r = 1.4; colleague.torso.apply();
      colleague.head.tx = 2.0; colleague.head.ty = -142 - nodL * 0.35; colleague.head.r = 1.8 + nodL * 0.65; colleague.head.apply();
    }
    const nodR = Math.sin((t + 1.1) * 1.85);
    if (nadiaOts && nadiaOts.root && nadiaOts.torso && nadiaOts.head) {
      nadiaOts.root.x = 0; nadiaOts.root.y = 0; nadiaOts.root.apply();
      nadiaOts.torso.tx = 0; nadiaOts.torso.ty = -192 - nodR * 0.45; nadiaOts.torso.r = -1.4; nadiaOts.torso.apply();
      nadiaOts.head.tx = -2.2; nadiaOts.head.ty = -142 - nodR * 0.35; nadiaOts.head.r = -2.0 - nodR * 0.65; nadiaOts.head.apply();
    }
  });
}

/* ============================================================================
   BLOK 10 · B07 (Slot 9: 135.0..150.0s | Video 01:01.10 – 01:13.25 · dur = 12.15s)
   VO (lt = 0.00..12.15s):
   "Penilaian ini mencakup(0.24-1.25) estimasi biaya dan waktu implementasi,(1.25-3.73)
    kesiapan sumber daya manusia yang akan menjalankannya,(4.15-6.59)
    serta keselarasan opsi tersebut dengan rancangan solusi CRM yang sudah ditetapkan sebelumnya.(7.09-11.98)"
   AKTIVITAS EVALUASI 3 PILAR VISUAL KELAYAKAN OLEH NADIA & RAKA (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Nadia duduk di meja CRM
   - Tengah: 3 Ilustrasi Ikon Besar (1. Koin & Jam, 2. Tim SDM, 3. Puzzle Blueprint CRM)
   - Kanan: Raka berdiri menginspeksi
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_criteria_evaluation', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Nadia anatomically seated at her CRM Workstation (`seatX = 195, floorY = 798`)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 195, 798, 0.86, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });

  // 2. RIGHT: Raka standing with CRM smartphone verifying alignment (`x = 1735, floorY = 798`)
  const raka = mkInsightChar(env.hero, 1735, 798, 0.92, 'raka', -1, { withTablet: true });

  // 3. CENTER: 3 Large Visual Pillar Cards appearing strictly 1-by-1 (`cx = 965`, 0% overlap!)
  const critWrap = G({ transform: 'translate(965, 465)' }, env.hero);

  // Pillar 01 (`B + 1.25s`): Coin & Stopwatch Illustration + "Biaya & Waktu"
  const c1 = G({ transform: 'translate(-320, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c1, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(-44, -24, 38, '#0D1C44', c1, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  TX(-44, -16, 'Rp', 21, GOLD_ACCENT, c1, { weight: 700 });
  CI(44, -24, 38, '#0D1C44', c1, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  LN('M 44 -24 L 44 -44 M 44 -24 L 60 -12', WHITE, 3.4, c1, { 'stroke-linecap': 'round' });
  TX(0, 68, 'Biaya & Waktu', 19.0, WHITE, c1, { weight: 700 });
  drawAnimCheck(c1, 96, -96, B + 2.85, 17, WHITE, MINT_OK);
  REV(c1, B + 1.25, 0, -18);

  // Pillar 02 (`B + 4.15s`): Team Readiness Illustration + "Kesiapan SDM"
  const c2 = G({ transform: 'translate(0, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c2, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -24, 48, '#0D1C44', c2, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  CI(-14, -36, 11, TEAL_LIGHT, c2);
  PA('M -32 -8 C -32 -22 4 -22 4 -8 Z', TEAL_LIGHT, c2);
  CI(16, -34, 10, MINT_OK, c2);
  PA('M 0 -8 C 0 -20 32 -20 32 -8 Z', MINT_OK, c2);
  TX(0, 68, 'Kesiapan SDM', 19.0, GOLD_ACCENT, c2, { weight: 700 });
  drawAnimCheck(c2, 96, -96, B + 6.45, 17, WHITE, MINT_OK);
  REV(c2, B + 4.75, 0, -18);

  // Pillar 03 (`B + 7.09s`): Interlocking Blueprint Illustration + "Selaras Solusi CRM"
  const c3 = G({ transform: 'translate(320, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c3, {
    stroke: MINT_OK,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -24, 48, '#0D1C44', c3, { stroke: MINT_OK, 'stroke-width': 3.0 });
  R(-26, -42, 52, 36, '#174A66', 6, c3, { stroke: WHITE, 'stroke-width': 2.2 });
  LN('M -14 -24 L 14 -24 M 0 -36 L 0 -12', GOLD_ACCENT, 3.0, c3);
  TX(0, 68, 'Selaras Solusi CRM', 18.5, MINT_OK, c3, { weight: 700 });
  drawAnimCheck(c3, 96, -96, B + 10.20, 17, WHITE, MINT_OK);
  REV(c3, B + 8.00, 0, -18);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.25, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.00, dur: 0.85, pose: 'typingSeated' },
        { t: B + 6.80, dur: 0.90, pose: 'inspectMonitorSeated' },
        { t: B + 8.80, dur: 0.90, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 4.50, dur: 0.85, pose: 'pointLeft' },
        { t: B + 7.90, dur: 0.90, pose: 'presentBoth' },
        { t: B + 10.20, dur: 0.90, pose: 'confidentChest' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 11 · TH04 (Slot 10: 150.0..165.0s | Video 01:15.41 – 01:27.54 · dur = 12.13s)
   VO (lt = 0.00..12.13s):
   "Namun,(0.41) rekomendasi yang baik(0.44-1.58) tidak berhenti pada aspek teknologi semata(1.58-4.23)
    — penilaian dampak(5.18-5.98) juga perlu dilakukan dari sudut pandang pelanggan,(6.25-8.94)
    bukan hanya dari sudut pandang kemudahan teknis penerapannya.(8.94-11.92)"
   PENYAMPAIAN VISUAL SECARA METAFORA ANALOGI (JENDELA PANORAMA & JEMBATAN PELANGGAN vs LUBANG KUNCI SEMPIT TEKNIS):
   - Kiri: Raka memandu perbandingan dua sudut pandang
   - Tengah-Kiri (Sudut Pandang Pelanggan ✓): Jendela Panorama Lebar yang memperlihatkan Kak Sari
     menyeberangi Jembatan Layanan dengan nyaman menuju Solusi Mudah & Cepat
   - Kanan (Kemudahan Teknis Semata ✕): Dinding Sekat dengan Lubang Kunci Sempit (Tunnel Vision)
     di mana Teknisi hanya melihat Tuas "Mudah bagi IT" sementara jalan pelanggan terhalang palang merah
============================================================================ */
{
  const B = 150.0;
  const s = createStage('th04_beyond_technology_customer_perspective', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Key Point Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.65s`)
  addTopicPopUpCard(s, B, 0.08, 1.65, '', 'Customer Impact Over Tech Convenience', MINT_OK);

  // 1. LEFT: Raka guiding the visual metaphor analogy (`x = 175, floorY = 798`)
  const raka = mkInsightChar(env.hero, 175, 798, 0.90, 'raka', 1, { withTablet: true });

  // 2. RIGHT WORKSTATION: Technical Executor (`seatX = 1745, floorY = 798`) peering only through the narrow keyhole
  const techExecDesk = mkSeatedWorkstationActor(env.hero, 1745, 798, 0.82, 'assumption_exec', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#3A1830',
    deskBody: '#483454'
  });

  // 3. RIGHT METAPHOR (`B + 1.65s` & `B + 8.94s` — "aspek teknologi semata / kemudahan teknis penerapannya"):
  //    Physical Architectural Keyhole Partition Wall + Closed Road Barrier (`cx = 1325, cy = 465`)
  const keyholeWallG = G({ transform: 'translate(1325, 465)' }, env.hero);
  // Heavy Dark-Brick Partition Wall standing on pedestal
  R(-225, 172, 450, 22, '#2B1732', 8, keyholeWallG, { stroke: CORAL_ALERT, 'stroke-width': 2.2 });
  R(-210, -185, 420, 358, 'rgba(42, 22, 48, 0.97)', 20, keyholeWallG, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Architectural brick/stone joints on the blind partition wall
  LN('M -195 -115 L 195 -115 M -195 -45 L -80 -45 M 65 -45 L 195 -45 M -195 35 L -80 35 M 65 35 L 195 35 M -195 102 L 195 102', 'rgba(255,100,115,0.20)', 2.0, keyholeWallG);
  // Top Metaphor Header Pill: Lubang Kunci Sempit
  R(-172, -166, 344, 34, '#4E1A36', 12, keyholeWallG, { stroke: CORAL_ALERT, 'stroke-width': 1.8 });
  TX(0, -144, 'LUBANG KUNCI SEMPIT (TEKNIS)', 12.5, '#FFD4DC', keyholeWallG, { weight: 700, 'letter-spacing': '0.05em' });

  // Giant Keyhole Cutout Silhouette in Center of Wall (`x = -12, y = -18`)
  CI(-12, -44, 48, '#130E24', keyholeWallG, { stroke: GOLD_ACCENT, 'stroke-width': 3.4 });
  PA('M -36 -8 L 12 -8 L 26 66 L -50 66 Z', '#130E24', keyholeWallG, { stroke: GOLD_ACCENT, 'stroke-width': 3.4, 'stroke-linejoin': 'round' });
  // Inside the narrow keyhole: only spinning gears & "IT OK" switch are visible!
  gearShape(keyholeWallG, -24, -46, 22, 10, 8, GOLD_ACCENT, '#130E24');
  gearShape(keyholeWallG, 8, -30, 16, 7, 6, TEAL_LIGHT, '#130E24');
  R(-38, 24, 52, 22, CORAL_ALERT, 6, keyholeWallG);
  TX(-12, 39, 'IT OK', 11.0, WHITE, keyholeWallG, { weight: 700 });

  // Dashed narrow sightline cone from Tech Executor on the right into the tiny keyhole
  LN('M 192 -18 L 36 -38 M 192 12 L 36 26', GOLD_ACCENT, 2.6, keyholeWallG, { 'stroke-dasharray': '7 6' });

  // Physical Red-and-White Closed Barrier Gate (`Palang Pintu Tertutup`) blocking customer on left (`x = -135`)
  R(-188, 12, 14, 68, '#8A9BB2', 4, keyholeWallG);
  R(-186, 2, 102, 18, CORAL_ALERT, 5, keyholeWallG, { stroke: WHITE, 'stroke-width': 1.8 });
  LN('M -166 2 L -154 20 M -136 2 L -124 20 M -106 2 L -94 20', WHITE, 3.2, keyholeWallG);
  TX(-135, -16, 'Jalan Buntu', 12.5, '#FFB8C2', keyholeWallG, { weight: 700 });

  // Bottom Label inside Keyhole Metaphor Structure
  R(-182, 114, 364, 44, '#481632', 16, keyholeWallG, { stroke: CORAL_ALERT, 'stroke-width': 2.4 });
  TX(0, 142, 'Kemudahan Teknis Semata', 16.5, '#FFD4DC', keyholeWallG, { weight: 700 });
  drawAnimCross(keyholeWallG, 172, -148, B + 9.10, 18, CORAL_ALERT, WHITE);
  REV(keyholeWallG, B + 1.65, 22, 0);

  // 4. LEFT-CENTER METAPHOR (`B + 5.15s` — "penilaian dampak juga perlu dilakukan dari sudut pandang pelanggan"):
  //    Wide Open Panoramic Window with Louvered Shutters + Arched Customer Footbridge (`cx = 685, cy = 465`)
  const panoWinG = G({ transform: 'translate(685, 465)' }, env.hero);
  // Window Sill & Archway Frame
  R(-276, 172, 552, 22, '#1A4E66', 8, panoWinG, { stroke: MINT_OK, 'stroke-width': 2.4 });
  R(-260, -185, 520, 358, 'rgba(15, 42, 78, 0.97)', 22, panoWinG, {
    stroke: MINT_OK,
    'stroke-width': 3.8,
    filter: 'url(#cardShadow)'
  });
  // Open Window Shutters on Left & Right Edges (`Daun Jendela Terbuka Lebar`)
  R(-292, -116, 30, 214, '#1B5E72', 8, panoWinG, { stroke: MINT_OK, 'stroke-width': 2.2 });
  R(262, -116, 30, 214, '#1B5E72', 8, panoWinG, { stroke: MINT_OK, 'stroke-width': 2.2 });
  for (let sy = -92; sy <= 76; sy += 28) {
    LN('M -286 ' + sy + ' L -268 ' + sy, TEAL_LIGHT, 2.2, panoWinG);
    LN('M 268 ' + sy + ' L 286 ' + sy, TEAL_LIGHT, 2.2, panoWinG);
  }

  // Wide Panoramic Window Header
  R(-228, -166, 456, 34, '#14495E', 12, panoWinG, { stroke: MINT_OK, 'stroke-width': 1.8 });
  TX(0, -144, 'JENDELA PANORAMA PELANGGAN', 12.5, MINT_OK, panoWinG, { weight: 700, 'letter-spacing': '0.05em' });

  // Bright Sky Panorama Interior + Physical Arched Customer Footbridge with Railings
  R(-228, -116, 456, 214, '#133566', 16, panoWinG, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
  CI(185, -82, 18, GOLD_ACCENT, panoWinG, { opacity: 0.85 });
  // Bridge stone abutments & arched deck
  R(-218, 46, 36, 48, '#28527A', 6, panoWinG);
  R(182, 46, 36, 48, '#28527A', 6, panoWinG);
  PA('M -205 56 Q 0 10 205 56 L 205 80 Q 0 34 -205 80 Z', MINT_OK, panoWinG, { opacity: 0.94 });
  PA('M -195 30 Q 0 -14 195 30', 'none', panoWinG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, 'stroke-dasharray': '8 6' });

  // Customer Kak Sari Portrait + Happy Experience Nodes along the Panoramic Bridge
  drawCustomerPortraitAvatar(panoWinG, -105, -18, 48);
  R(-168, 40, 126, 28, '#0E244D', 14, panoWinG, { stroke: MINT_OK, 'stroke-width': 1.8 });
  TX(-105, 59, 'Pelanggan', 12.5, WHITE, panoWinG, { weight: 700 });

  // Smooth Bridge Arrow leading to Customer Comfort Goal (`Solusi Nyaman & Cepat ✓`)
  LN('M -32 -12 L 58 -12', MINT_OK, 5.0, panoWinG, { 'stroke-linecap': 'round' });
  PA('M 46 -24 L 68 -12 L 46 0', 'none', panoWinG, { stroke: MINT_OK, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

  R(78, -68, 134, 110, '#164864', 16, panoWinG, { stroke: MINT_OK, 'stroke-width': 2.6 });
  CI(145, -28, 22, MINT_OK, panoWinG);
  CI(138, -32, 3.0, NAVY_DEEP, panoWinG);
  CI(152, -32, 3.0, NAVY_DEEP, panoWinG);
  PA('M 136 -22 Q 145 -13 154 -22', 'none', panoWinG, { stroke: NAVY_DEEP, 'stroke-width': 2.8, 'stroke-linecap': 'round' });
  TX(145, 16, 'Solusi Nyaman', 13.0, WHITE, panoWinG, { weight: 700 });
  TX(145, 34, '& Cepat', 12.5, GOLD_ACCENT, panoWinG, { weight: 600 });

  // Bottom Label inside Panoramic Window Metaphor Card
  R(-210, 114, 420, 44, MINT_OK, 16, panoWinG);
  TX(0, 142, 'Sudut Pandang Pelanggan', 17.0, NAVY_DEEP, panoWinG, { weight: 700 });
  drawAnimCheck(panoWinG, 218, -148, B + 6.45, 19, WHITE, MINT_OK);
  REV(panoWinG, B + 5.15, -22, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.40 && lt <= 11.90;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.65, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.60, dur: 0.85, pose: 'ponderChin' },
        { t: B + 5.15, dur: 0.85, pose: 'presentRight' },
        { t: B + 8.85, dur: 0.85, pose: 'presentBoth' },
        { t: B + 10.75, dur: 0.85, pose: 'confidentChest' }
      ],
      speaking
    );
    animateLeadPresenter(
      techExecDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.20, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 5.40, dur: 0.85, pose: 'typingSeated' },
        { t: B + 9.00, dur: 0.85, pose: 'confused' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 12 · B08 (Slot 11: 165.0..180.0s | Video 01:27.54 – 01:37.68 · dur = 10.14s)
   VO (lt = 0.00..10.14s):
   "Sebuah opsi yang murah dan cepat diterapkan(0.11-2.53) tetap perlu dinilai dulu
    bagaimana pengaruhnya(3.01-5.40) terhadap pengalaman pelanggan setelah diterapkan,(5.67-7.83)
    sebelum benar-benar diajukan.(7.95-9.84)"
   AKTIVITAS PELANGGAN NYATA KAK SARI DI KAFE + SIMULASI LAYAR SMARTPHONE (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b08_cheap_fast_option_customer_experience_test', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_lounge_full');

  // 1. FULL-FRAME HERO (`0.00..7.80s` centered at `x = 960`, slides to `x = 485` at `lt = 7.85s`!)
  const cxHeroWrap = G({ transform: 'translate(960, 495)', 'data-self-tf': '1' }, env.hero);

  drawCafeSideTable(cxHeroWrap, -225, 305);
  drawConcentricSignalEmitter(cxHeroWrap, -290, -15, MINT_OK, 108, B + 0.45);
  // Kak Sari (`facing = 1, withPhone: true` — RIGHT arm layered ON TOP of LEFT arm!)
  const kakSari = mkInsightChar(cxHeroWrap, -375, 305, 0.98, 'customer_f', 1, { withPhone: true });

  // Visual Metaphor: Large Smartphone Experience Simulator Screen (`x = +145, y = -10`)
  const simPhone = G({ transform: 'translate(145, -10)' }, cxHeroWrap);
  R(-215, -165, 430, 330, '#102554', 32, simPhone, {
    stroke: MINT_OK,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  R(-195, -138, 390, 276, '#173778', 22, simPhone);
  // Top speaker notch
  R(-46, -154, 92, 8, '#3962A8', 4, simPhone);
  REV(simPhone, B + 0.45, 22, 0);

  // Step 1 (`B + 0.65s`): Candidate Option Tag (Price Tag + Stopwatch Icon)
  const optBadge = G({ transform: 'translate(0, -88)' }, simPhone);
  R(-165, -28, 330, 56, '#1E4694', 16, optBadge, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  CI(-122, 0, 18, GOLD_ACCENT, optBadge);
  TX(-122, 6, '$', 16, NAVY_DEEP, optBadge, { weight: 700 });
  TX(18, 6, 'Opsi Murah & Cepat', 17.5, WHITE, optBadge, { weight: 700 });
  REV(optBadge, B + 0.65, 0, -12);

  // Step 2 (`B + 3.00s`): Customer Experience Journey Flow on Screen (3 Connected Visual Nodes -> Smile)
  const cxFlow = G({ transform: 'translate(0, 6)' }, simPhone);
  LN('M -115 0 L 115 0', MINT_OK, 4.5, cxFlow);
  [-115, 0, 115].forEach((nx, idx) => {
    CI(nx, 0, 28, idx === 2 ? MINT_OK : '#102C64', cxFlow, { stroke: MINT_OK, 'stroke-width': 3.0 });
  });
  // Step icons inside nodes: Touch -> Fast Sync -> Happy Smile
  CI(-115, 0, 10, TEAL_LIGHT, cxFlow);
  PA('M -12 0 L 8 -10 L 8 10 Z', GOLD_ACCENT, cxFlow);
  CI(107, -5, 3.5, NAVY_DEEP, cxFlow);
  CI(123, -5, 3.5, NAVY_DEEP, cxFlow);
  PA('M 105 5 Q 115 15 125 5', 'none', cxFlow, { stroke: NAVY_DEEP, 'stroke-width': 3.0, 'stroke-linecap': 'round' });
  REV(cxFlow, B + 3.00, 18, 0);

  // Step 3 (`B + 5.65s`): Customer Experience Verified Stamp (`Uji Pengalaman ✓`)
  const passStamp = G({ transform: 'translate(0, 92)' }, simPhone);
  R(-165, -24, 330, 48, MINT_OK, 24, passStamp, { stroke: WHITE, 'stroke-width': 2.2 });
  TX(-16, 6, 'Nyaman bagi Pelanggan', 16.5, NAVY_DEEP, passStamp, { weight: 700 });
  drawAnimCheck(passStamp, 132, 0, B + 6.30, 17, WHITE, NAVY);
  REV(passStamp, B + 5.65, 0, 14);

  // 2. RIGHT SPLIT-SCREEN WIPE PANEL: Enters at `lt = 7.85s` ("sebelum benar-benar diajukan")!
  const rushRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(968, -120, 1020, 1300, '#231836', 0, rushRightG);
  LN('M 968 -80 L 968 1140', CORAL_ALERT, 6, rushRightG);

  const rushDesk = mkSeatedWorkstationActor(rushRightG, 1705, 804, 0.88, 'assumption_exec', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#351B38',
    deskBody: '#36234A'
  });

  // Visual Metaphor of Unverified Shortcut: Tangled Red Maze Screen + Cross
  const rushMaze = G({ transform: 'translate(1265, 445)' }, rushRightG);
  R(-195, -110, 390, 220, '#3D1D38', 24, rushMaze, { stroke: CORAL_ALERT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  PA('M -135 -35 L -55 -35 L -55 25 L 35 -25 L 35 35 L 125 -15', 'none', rushMaze, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.5,
    'stroke-dasharray': '8 6',
    'stroke-linecap': 'round'
  });
  R(-145, 46, 290, 42, CORAL_ALERT, 21, rushMaze, { stroke: WHITE, 'stroke-width': 2.0 });
  TX(-16, 73, 'Tanpa Uji Pelanggan', 16.2, WHITE, rushMaze, { weight: 700 });
  drawAnimCross(rushMaze, 114, 67, B + 8.65, 16, CORAL_ALERT, WHITE);
  REV(rushMaze, B + 8.05, 16, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const splitU = easeInOutCubic(clamp01((lt - 7.85) / 0.56));
    const hx = lerp(960, 485, splitU);
    const hSc = lerp(1.00, 0.85, splitU);
    cxHeroWrap.setAttribute('transform', 'translate(' + hx.toFixed(1) + ', 495) scale(' + hSc.toFixed(3) + ')');
    rushRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(1) + ', 0)');

    animateLeadPresenter(
      kakSari,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'usePhone' },
        { t: B + 5.65, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      rushDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 8.10, dur: 0.85, pose: 'confused' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 13 · B09 (Slot 12: 180.0..195.0s | Video 01:37.68 – 01:47.52 · dur = 9.84s)
   VO (lt = 0.00..9.84s):
   "Seluruh proses ini(0.28-1.44) — mulai dari identifikasi jenis kesenjangan,(1.83-4.10)
    analisis lintas instrumen komunikasi dan tatap muka,(4.36-7.43)
    hingga penilaian kelayakan opsi —(7.80-9.36)"
   KOLABORASI RAKA & NADIA MERANGKAI 3 SIMPUL VISUAL TONGGAK ANALISIS (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b09_end_to_end_kb3_synthesis_chain', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  const raka = mkInsightChar(env.hero, 175, 800, 0.94, 'raka', 1);
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1735, 800, 0.86, 'nadia', -1, {
    monCol: GOLD_ACCENT
  });

  const chainWrap = G({ transform: 'translate(925, 470)' }, env.hero);

  // Golden connecting thread (`B + 1.80s`)
  const threadG = G({}, chainWrap);
  const goldArc = PA(
    'M -340 0 L 340 0',
    'none',
    threadG,
    {
      stroke: GOLD_ACCENT,
      'stroke-width': 7.0,
      'stroke-linecap': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );

  // 3 Visual Milestone Nodes appearing strictly 1-by-1 (`B + 1.85s`, `B + 4.40s`, `B + 7.80s`)
  const milestones = [
    { x: -340, t0: B + 1.85, col: TEAL_LIGHT,  kind: 'gap',   label: 'Identifikasi Gap' },
    { x: 0,    t0: B + 4.40, col: GOLD_ACCENT, kind: 'multi', label: 'Lintas Instrumen' },
    { x: 340,  t0: B + 7.80, col: MINT_OK,     kind: 'scale', label: 'Uji Kelayakan' }
  ];

  milestones.forEach((ms) => {
    const mg = G({ transform: 'translate(' + ms.x + ', 0)' }, chainWrap);
    CI(0, -18, 92, '#152E69', mg, {
      stroke: ms.col,
      'stroke-width': 4.0,
      filter: 'url(#cardShadow)'
    });
    if (ms.kind === 'gap') {
      // Magnifying Glass over Puzzle Gap
      CI(-8, -26, 30, 'rgba(92,225,230,0.20)', mg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
      LN('M 14 -4 L 36 18', TEAL_LIGHT, 6, mg, { 'stroke-linecap': 'round' });
    } else if (ms.kind === 'multi') {
      // 3 Connected Instrument Nodes (Digital, Voice, Face-to-Face)
      LN('M -38 -8 L 0 -42 L 38 -8 Z', GOLD_ACCENT, 2.8, mg);
      CI(-38, -8, 13, TEAL_LIGHT, mg);
      CI(0, -42, 13, GOLD_ACCENT, mg);
      CI(38, -8, 13, MINT_OK, mg);
    } else {
      // Balance Scale Icon
      LN('M 0 -52 L 0 10', MINT_OK, 4.5, mg);
      LN('M -38 -32 L 38 -32', GOLD_ACCENT, 4.0, mg);
      PA('M -52 -12 L -24 -12 L -38 2 Z', MINT_OK, mg);
      PA('M 24 -12 L 52 -12 L 38 2 Z', MINT_OK, mg);
    }
    R(-118, 56, 236, 40, '#102556', 20, mg, { stroke: ms.col, 'stroke-width': 2.4 });
    TX(0, 82, ms.label, 16.5, WHITE, mg, { weight: 700 });
    drawAnimCheck(mg, 74, -74, ms.t0 + 0.65, 17, WHITE, MINT_OK);
    REV(mg, ms.t0, 0, 18);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const weaveU = easeOutCubic(clamp01((lt - 2.10) / 5.70));
    goldArc.setAttribute('stroke-dashoffset', (1 - weaveU).toFixed(3));

    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.85, dur: 0.85, pose: 'pointRight' },
        { t: B + 4.40, dur: 0.85, pose: 'presentBoth' },
        { t: B + 7.80, dur: 0.85, pose: 'presentRight' }
      ],
      false
    );
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 4.45, dur: 0.90, pose: 'inspectMonitorSeated' },
        { t: B + 6.10, dur: 0.85, pose: 'typingSeated' },
        { t: B + 7.80, dur: 0.90, pose: 'presentLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 14 · B10 (Slot 13: 195.0..210.0s | Video 01:47.52 – 01:58.55 · dur = 11.03s)
   VO (lt = 0.00..11.03s):
   "pada akhirnya dituangkan dalam satu laporan rekomendasi(0.11-3.17)
    yang merangkum kesenjangan yang ditemukan,(3.58-5.46) prioritasnya,(5.82-6.64)
    opsi penutupan yang diajukan,(6.94-8.52) serta penilaian kelayakan dan dampaknya.(8.89-10.67)"
   NADIA MENYUSUN MAP BINDER LAPORAN REKOMENDASI + 4 MODUL VISUAL MASUK 1-BY-1 (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.85s`)
  addTopicPopUpCard(s, B, 0.08, 1.85, '', 'The Final Recommendation Blueprint', GOLD_ACCENT);

  // 1. LEFT: Nadia anatomically seated on ergonomic office chair compiling the Report!
  const nadiaSeated = mkSeatedWorkstationActor(env.hero, 235, 798, 0.95, 'nadia', 1, {
    monCol: MINT_OK,
    deskW: 260
  });

  // 2. RIGHT: Visual Metaphor of an Open Executive Recommendation Binder (`cx = 1210, cy = 465`)
  const binderG = G({ transform: 'translate(1210, 465)' }, env.hero);
  R(-460, -215, 920, 430, '#132A60', 30, binderG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  // Binder spine & rings in center
  LN('M 0 -195 L 0 195', 'rgba(246,196,83,0.45)', 4, binderG);
  [-110, 0, 110].forEach((ry) => {
    R(-18, ry - 6, 36, 12, GOLD_ACCENT, 6, binderG);
  });
  REV(binderG, B + 1.85, 18, 0);

  // 4 Illustrated Report Modules slotting in 1-by-1 (`B + 3.58s`, `B + 5.82s`, `B + 6.94s`, `B + 8.89s`)
  const modules = [
    { x: -230, y: -92, t0: B + 3.58, col: TEAL_LIGHT,  kind: 'gap',      label: 'Temuan Gap' },
    { x:  230, y: -92, t0: B + 5.82, col: GOLD_ACCENT, kind: 'priority', label: 'Skala Prioritas' },
    { x: -230, y:  92, t0: B + 6.94, col: '#69B8FF',   kind: 'option',   label: 'Opsi Penutupan' },
    { x:  230, y:  92, t0: B + 8.89, col: MINT_OK,     kind: 'impact',   label: 'Kelayakan & Dampak' }
  ];

  modules.forEach((m) => {
    const mg = G({ transform: 'translate(' + m.x + ',' + m.y + ')' }, binderG);
    R(-190, -68, 380, 136, '#1B3B82', 20, mg, {
      stroke: m.col,
      'stroke-width': 2.8
    });
    // Left icon circle
    CI(-122, 0, 38, 'rgba(10, 22, 54, 0.85)', mg, { stroke: m.col, 'stroke-width': 2.6 });
    if (m.kind === 'gap') {
      CI(-126, -4, 14, 'none', mg, { stroke: m.col, 'stroke-width': 3.0 });
      LN('M -115 7 L -104 18', m.col, 3.5, mg, { 'stroke-linecap': 'round' });
    } else if (m.kind === 'priority') {
      PA('M -122 -20 L -116 -6 L -101 -6 L -113 4 L -108 18 L -122 9 L -136 18 L -131 4 L -143 -6 L -128 -6 Z', m.col, mg);
    } else if (m.kind === 'option') {
      R(-138, -16, 32, 32, m.col, 6, mg);
      CI(-122, -22, 8, m.col, mg);
    } else {
      LN('M -140 -6 L -104 -6', m.col, 3.2, mg);
      LN('M -122 -20 L -122 16', m.col, 3.2, mg);
      CI(-138, 6, 7, m.col, mg);
      CI(-106, 6, 7, m.col, mg);
    }
    TX(-68, 7, m.label, 16.5, WHITE, mg, { weight: 700, anchor: 'start' });
    drawAnimCheck(mg, 158, 0, m.t0 + 0.50, 15, WHITE, MINT_OK);
    REV(mg, m.t0, 18, 0);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      nadiaSeated.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 3.55, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 4.90, dur: 0.85, pose: 'typingSeated' },
        { t: B + 6.95, dur: 0.90, pose: 'pointRight' },
        { t: B + 8.90, dur: 0.90, pose: 'presentRight' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 15 · TH05 (Slot 14: 210.0..225.0s | Video 01:58.55 – 02:03.51 · dur = 4.96s)
   VO (lt = 0.00..4.96s):
   "Laporan ini(0.16-0.70) disusun dengan tanggung jawab penuh(0.70-2.70)
    atas simpulan dan rekomendasi yang diajukan,(2.96-4.74)"
   ANALOGI METAFORA LEVEL DEVELOPING — PODIUM BLUEPRINT & PERISAI SEGEL TANGGUNG JAWAB PENUH TIM CRM:
   - Kiri: Nadia & Agen CS duduk di dua workstation mengetik verifikasi akhir laporan lalu mengangguk setuju
   - Tengah: Podium Blueprint Rekomendasi CRM dengan Perisai Emas & Segel Tanggung Jawab Penuh (✓)
   - Kanan: Raka berdiri tegap mengesahkan laporan rekomendasi
============================================================================ */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_for_recommendation', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Nadia & CS Agent seated at twin CRM workstations (`seatX = 195 & 510`)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 195, 798, 0.82, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });
  const csDesk = mkSeatedWorkstationActor(env.hero, 510, 798, 0.82, 'cs_agent', 1, {
    monCol: MINT_OK
  });

  // 2. RIGHT: Raka standing with full accountability (`x = 1710`)
  const raka = mkInsightChar(env.hero, 1710, 798, 0.94, 'raka', -1, { withTablet: true });

  // 3. CENTER-RIGHT METAPHOR (`cx = 1145, cy = 470`): Official Signed Recommendation Podium + Golden Shield of Full Responsibility
  const accWrap = G({ transform: 'translate(1145, 470)' }, env.hero);
  R(-235, -195, 470, 390, 'rgba(16, 34, 78, 0.96)', 28, accWrap, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  REV(accWrap, B + 0.25, 22, 0);

  // Step 1 (`B + 0.55s`): Large Golden Shield of Accountability (`y = -42`)
  const shG = G({ transform: 'translate(0, -42)' }, accWrap);
  CI(0, 8, 96, 'rgba(46, 213, 152, 0.12)', shG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2, 'stroke-dasharray': '8 6' });
  PA('M 0 -76 L 68 -50 L 62 18 C 54 64 26 92 0 106 C -26 92 -54 64 -62 18 L -68 -50 Z', '#174A66', shG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.2
  });
  drawAnimCheck(shG, 0, 12, B + 1.15, 28, WHITE, MINT_OK);
  REV(shG, B + 0.55, 0, -14);

  // Step 2 (`B + 1.85s`): 1-Phrase Reinforcement Stamp (`y = +122`)
  const fullTag = G({ transform: 'translate(0, 122)' }, accWrap);
  R(-185, -24, 370, 48, MINT_OK, 24, fullTag, { stroke: WHITE, 'stroke-width': 2.4 });
  TX(0, 6, 'Tanggung Jawab Penuh', 18.0, NAVY_DEEP, fullTag, { weight: 700 });
  REV(fullTag, B + 1.85, 0, 12);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.15 && lt <= 4.78;
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.20, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 2.40, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      csDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.60, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 0.65, dur: 0.80, pose: 'confidentChest' },
        { t: B + 1.85, dur: 0.80, pose: 'pointLeft' },
        { t: B + 2.95, dur: 0.80, pose: 'presentBoth' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 16 · B11 (Slot 15: 225.0..240.0s | Video 02:03.51 – 02:10.27 · dur = 6.76s)
   VO (lt = 0.00..6.76s):
   "siap disampaikan langsung(0.08-1.48) kepada pelanggan atau organisasi(1.48-3.44)
    sebagai keluaran akhir dari keseluruhan proses analisis.(3.90-6.51)"
   AKTIVITAS NYATA SERAH TERIMA LAPORAN REKOMENDASI KEPADA PELANGGAN & ORGANISASI (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b11_direct_delivery_to_customer_and_organization', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Raka (`x = 215`) presenting the final Recommendation Deliverable
  const raka = mkInsightChar(env.hero, 215, 798, 0.95, 'raka', 1, { withTablet: true });

  // 2. RIGHT: Seated Organization Stakeholder & Customer Representative at Executive Desk (`seatX = 1365 & 1715`)
  const orgExecDesk = mkSeatedWorkstationActor(env.hero, 1365, 798, 0.85, 'analyst_m', -1, {
    monCol: GOLD_ACCENT
  });
  const custRepDesk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.85, 'customer_f', -1, {
    monCol: MINT_OK
  });

  // 3. CENTER VISUAL HANDOVER ILLUSTRATION (`cx = 765, cy = 465` — Executive Report Folio + Dual Delivery Arrows)
  const handG = G({ transform: 'translate(765, 465)' }, env.hero);

  // Step 1 (`B + 0.25s`): Final Recommendation Folio Document
  const folioCard = G({ transform: 'translate(-110, 0)' }, handG);
  R(-135, -145, 270, 290, '#142D69', 24, folioCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-100, -110, 200, 150, '#1D4191', 16, folioCard, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
  // Document bars & verified seal inside folio
  R(-72, -82, 110, 12, GOLD_ACCENT, 6, folioCard);
  R(-72, -56, 144, 10, WHITE, 5, folioCard);
  R(-72, -34, 126, 10, TEAL_LIGHT, 5, folioCard);
  drawAnimCheck(folioCard, 0, 8, B + 1.10, 22, WHITE, MINT_OK);
  R(-108, 66, 216, 42, MINT_OK, 21, folioCard);
  TX(0, 93, 'Keluaran Akhir', 16.5, NAVY_DEEP, folioCard, { weight: 700 });
  REV(folioCard, B + 0.25, -18, 0);

  // Step 2 (`B + 1.50s`): Delivery Arrows to Pelanggan & Organisasi Badges
  const recivG = G({ transform: 'translate(165, 0)' }, handG);
  PA('M -125 -10 L -45 -68', 'none', recivG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  PA('M -125 10 L -45 68', 'none', recivG, { stroke: MINT_OK, 'stroke-width': 4.5, 'stroke-linecap': 'round' });

  // Organisasi Receiver Node (`y = -68`)
  R(-40, -112, 220, 88, '#163372', 20, recivG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  CI(70, -78, 18, 'rgba(246,196,83,0.22)', recivG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  R(62, -86, 16, 16, GOLD_ACCENT, 3, recivG);
  TX(70, -38, 'Organisasi', 16.5, WHITE, recivG, { weight: 700 });

  // Pelanggan Receiver Node (`y = +68`)
  R(-40, 24, 220, 88, '#163372', 20, recivG, { stroke: MINT_OK, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  CI(70, 58, 18, 'rgba(46,213,152,0.22)', recivG, { stroke: MINT_OK, 'stroke-width': 2.0 });
  CI(70, 54, 6, MINT_OK, recivG);
  PA('M 60 66 Q 70 59 80 66', 'none', recivG, { stroke: MINT_OK, 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  TX(70, 98, 'Pelanggan', 16.5, WHITE, recivG, { weight: 700 });
  REV(recivG, B + 1.50, 18, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.50, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.85, dur: 0.85, pose: 'presentBoth' },
        { t: B + 5.20, dur: 0.85, pose: 'confidentChest' }
      ],
      false
    );
    animateLeadPresenter(
      orgExecDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.60, dur: 0.85, pose: 'presentLeft' },
        { t: B + 3.90, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      custRepDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + 1.80, dur: 0.85, pose: 'presentLeft' },
        { t: B + 4.10, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 17 · TH06 (Slot 16: 240.0..255.0s | Video 02:10.27 – 02:23.50 · dur = 13.23s)
   VO (lt = 0.00..13.23s):
   "Rekomendasi penutupan kesenjangan yang baik(0.11-2.15) menerjemahkan temuan menjadi opsi konkret,(2.37-4.53)
    dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan,(5.39-9.50)
    lalu dirangkum dalam laporan yang siap ditindaklanjuti.(10.02-12.97)"
   PENYAMPAIAN PRESENTASI DI LAYAR MONITOR BESAR DALAM RUANGAN RAPAT (SESUAI KOMENTAR USER!)
   - Raka berdiri di kiri (`x = 185`) mempresentasikan di depan Layar Monitor Rapat (`cx = 760, cy = 445`)
   - Nadia & Pimpinan Organisasi duduk di kursi meja ruang rapat di sisi kanan (`seatX = 1415 & 1745`)
============================================================================ */
{
  const B = 240.0;
  const s = createStage('th06_closing_recommendation_synthesis', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Raka presenting in the Meeting Room (`x = 185, y = 798`)
  const raka = mkInsightChar(env.hero, 185, 798, 0.96, 'raka', 1);

  // 2. RIGHT: Meeting Room Participants (Nadia & Pimpinan Organisasi) seated facing the Presentation Monitor
  const nadiaMeeting = mkSeatedWorkstationActor(env.hero, 1415, 798, 0.85, 'nadia', -1, {
    monCol: TEAL_LIGHT
  });
  const execMeeting = mkSeatedWorkstationActor(env.hero, 1745, 798, 0.85, 'analyst_m', -1, {
    monCol: GOLD_ACCENT
  });

  // 3. CENTER: Large Meeting Room Presentation Monitor on Dual Pedestal Stand (`cx = 760, cy = 435`)
  const monG = G({ transform: 'translate(760, 435)' }, env.hero);
  // Monitor pedestal stand touching floor (`y = +363` -> floor `798`)
  R(-95, 210, 190, 145, '#243B6B', 10, monG);
  R(-155, 345, 310, 20, '#172952', 10, monG);
  // Outer Widescreen Monitor Bezel (`w = 780, h = 430`)
  R(-390, -215, 780, 430, '#0D1C42', 26, monG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 5.0,
    filter: 'url(#cardShadow)'
  });
  // Inner Monitor Display Screen
  R(-366, -191, 732, 382, '#132A60', 18, monG);
  // Top Presentation Status Bar on Monitor
  R(-366, -191, 732, 42, '#1B3B82', 14, monG);
  CI(-336, -170, 7, CORAL_ALERT, monG);
  CI(-314, -170, 7, GOLD_ACCENT, monG);
  CI(-292, -170, 7, MINT_OK, monG);

  // 3 Visual Slide Modules inside the Monitor appearing 1-by-1 synced to VO (`2.37s`, `5.39s`, `10.02s`)
  const slides = [
    { x: -228, t0: B + 2.37, col: TEAL_LIGHT,  kind: 'puzzle', label: 'Opsi Konkret' },
    { x:    0, t0: B + 5.39, col: GOLD_ACCENT, kind: 'scale',  label: 'Uji Kelayakan' },
    { x:  228, t0: B + 10.02, col: MINT_OK,     kind: 'report', label: 'Laporan Akhir' }
  ];

  slides.forEach((sl) => {
    const sg = G({ transform: 'translate(' + sl.x + ', -12)' }, monG);
    R(-102, -110, 204, 220, '#19387C', 18, sg, {
      stroke: sl.col,
      'stroke-width': 2.8
    });
    CI(0, -28, 48, 'rgba(10, 22, 54, 0.85)', sg, { stroke: sl.col, 'stroke-width': 2.8 });
    if (sl.kind === 'puzzle') {
      R(-22, -50, 44, 44, sl.col, 8, sg);
      CI(0, -58, 11, sl.col, sg);
    } else if (sl.kind === 'scale') {
      LN('M 0 -56 L 0 0', sl.col, 4.0, sg);
      LN('M -28 -38 L 28 -38', GOLD_ACCENT, 3.6, sg);
      PA('M -38 -20 L -18 -20 L -28 -8 Z', MINT_OK, sg);
      PA('M 18 -20 L 38 -20 L 28 -8 Z', MINT_OK, sg);
    } else {
      R(-22, -54, 44, 54, WHITE, 6, sg);
      R(-14, -42, 28, 6, NAVY, 3, sg);
      R(-14, -30, 22, 6, TEAL, 3, sg);
      drawAnimCheck(sg, 0, -12, sl.t0 + 0.60, 14, WHITE, MINT_OK);
    }
    R(-86, 48, 172, 38, sl.col, 19, sg);
    TX(0, 73, sl.label, 15.0, NAVY_DEEP, sg, { weight: 700 });
    REV(sg, sl.t0, 0, 16);
  });

  // Bottom Status Bar inside Monitor (`B + 10.80s`)
  const monReady = G({ transform: 'translate(0, 142)' }, monG);
  R(-235, -22, 470, 44, MINT_OK, 22, monReady);
  TX(-14, 6, 'Siap Ditindaklanjuti', 16.5, NAVY_DEEP, monReady, { weight: 700 });
  drawAnimCheck(monReady, 196, 0, B + 11.45, 16, WHITE, NAVY);
  REV(monReady, B + 10.80, 0, 12);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.11 && lt <= 13.00;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.35, dur: 0.85, pose: 'pointRight' },
        { t: B + 5.35, dur: 0.85, pose: 'presentRight' },
        { t: B + 8.00, dur: 0.85, pose: 'pointRight' },
        { t: B + 10.00, dur: 0.85, pose: 'presentBoth' },
        { t: B + 11.80, dur: 0.85, pose: 'confidentChest' }
      ],
      speaking
    );
    animateLeadPresenter(
      nadiaMeeting.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 2.40, dur: 0.85, pose: 'typingSeated' },
        { t: B + 5.45, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: B + 8.20, dur: 0.85, pose: 'typingSeated' },
        { t: B + 10.10, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
    animateLeadPresenter(
      execMeeting.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + 5.40, dur: 0.85, pose: 'presentLeft' },
        { t: B + 10.05, dur: 0.85, pose: 'nodApproveSeated' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 18 · TH07 (Slot 17: 255.0..270.0s | Video 02:23.50 – 02:28.60 · dur = 5.10s)
   VO (lt = 0.00..1.77s + 3.33s Deep-Focus Team Finale):
   "Sampai jumpa(0.08-0.61) di video lainnya.(0.61-1.77)"
   PENUTUP SEDERHANA FOKUS KE PARA KARAKTER TANPA BANYAK DISTRAKSI (SESUAI KOMENTAR USER!)
   - Kotak/emblem melayang dihilangkan sepenuhnya
   - Fokus hangat pada Raka, Nadia, dan Agen CS yang melambaikan tangan bersama
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_command_finale_outro', B, B + 14.95, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'voc', teamWaveAfter: 0.45 });

  // Crisp optical focus on both Raka and the background team so all characters shine without distraction
  s.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const rf = easeInOutCubic(clamp01((lt - 0.35) / 1.10));
    return {
      far:   lerp(4.2, 1.0, rf),
      mid:   lerp(2.4, 0.0, rf),
      hero:  0.0,
      bokeh: lerp(10.0, 7.5, rf)
    };
  };

  const raka = mkInsightChar(room.hero, 520, 1005, 1.36, 'raka', 1, { frontGaze: true });

  drawKokBisaBubble(room.hero, 540, 250, 'Sampai Jumpa!', 1, MINT_OK, B + 0.25);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.98) return;
    const lt = t - B;
    const speaking = lt >= 0.05 && lt <= 1.80;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 0.35, dur: 0.80, pose: 'wave' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   POPULATE OPTICAL DEPTH-OF-FIELD FOREGROUND BOKEH ACROSS ALL 18 STAGES
============================================================================ */
STAGES.forEach((st) => {
  populateInsightFgBokeh(st, st.mode === 'dark' ? 'command' : 'office');
});

/* ============================================================================
   18-STAGE CINEMATIC CAMERA CONTROLLER (`KEYS[st.id]` + `camNull`)
   - 4 Prinsip Kamera Sinematik Stabil & Penekanan Konteks:
     1. Less is More (2–3 keyframes per scene)
     2. Null Object Controller (100% bebas Math.sin/cos camera shake)
     3. Linear Spatial (lerp) + Easy-Ease Temporal (easeInOutCubic)
     4. Contextual Emphasis:
        - Talking Head: Buka Medium Focus pada Presenter & Aktivitas Kerja Tim -> 1x Smooth Zoom-Out saat ilustrasi metafora muncul
        - B-Roll Multi-Pilar / Multi-Langkah: Horizontal Camera Truck sejajar (`cy` terkunci konstan) mengikuti simpul aktif dari kiri ke kanan
        - B06 & B08: Full-Frame `1.00x` Lock untuk menjaga transisi Split-Screen Wipe tetap bersih dan proporsional
============================================================================ */
const KEYS = {
  // 01 · TH01 (0.0..15.0s, dur=7.83s): Contextual Horizontal Camera Truck along the Unfinished Service Bridge (cy=490 LOCKED!)
  th01_gap_and_priority_not_enough: [
    { t: 0.00,  cx: 855, cy: 490, z: 1.05 },
    { t: 2.20,  cx: 855, cy: 490, z: 1.05 },
    { t: 5.50,  cx: 970, cy: 490, z: 1.00 },
    { t: 14.80, cx: 970, cy: 490, z: 1.00 }
  ],

  // 02 · B01 (15.0..30.0s, dur=5.69s): Contextual Horizontal Camera Truck from Raka & Nadia -> Balance Scale Value Drop (cy=490 LOCKED!)
  b01_findings_without_options_zero_value: [
    { t: 15.00, cx: 880, cy: 490, z: 1.05 },
    { t: 16.20, cx: 880, cy: 490, z: 1.05 },
    { t: 18.20, cx: 970, cy: 490, z: 1.00 },
    { t: 29.80, cx: 970, cy: 490, z: 1.00 }
  ],

  // 03 · TH02 (30.0..45.0s, dur=5.62s): Contextual Truck from Nadia Workstation -> Actionable Recommendation Compass & 3 Solution Tools (cy=490 LOCKED!)
  th02_actionable_recommendation_compass: [
    { t: 30.00, cx: 885, cy: 490, z: 1.04 },
    { t: 31.60, cx: 885, cy: 490, z: 1.04 },
    { t: 33.20, cx: 965, cy: 490, z: 1.00 },
    { t: 44.80, cx: 965, cy: 490, z: 1.00 }
  ],

  // 04 · B02 (45.0..60.0s, dur=5.73s): Contextual Camera Truck from Prioritized Gap (Left) -> Concrete Options Bridge (Right, cy=490 LOCKED!)
  b02_translate_prioritized_gap_to_options: [
    { t: 45.00, cx: 875, cy: 490, z: 1.05 },
    { t: 46.80, cx: 875, cy: 490, z: 1.05 },
    { t: 48.60, cx: 975, cy: 490, z: 1.00 },
    { t: 59.80, cx: 975, cy: 490, z: 1.00 }
  ],

  // 05 · B03 (60.0..75.0s, dur=9.14s): 2-Act Contextual Horizontal Camera Truck — Act 1 Modular Crane (Left) -> Act 2 Glass Pipe (Right, cy=490 LOCKED!)
  b03_feature_upgrade_and_system_integration: [
    { t: 60.00, cx: 855, cy: 490, z: 1.06 },
    { t: 64.20, cx: 855, cy: 490, z: 1.06 },
    { t: 65.80, cx: 975, cy: 490, z: 1.00 },
    { t: 74.80, cx: 975, cy: 490, z: 1.00 }
  ],

  // 06 · B04 (75.0..90.0s, dur=4.99s): Contextual Camera Truck from Workflow Board -> User Training Desk with CS Agent Typing (cy=490 LOCKED!)
  b04_workflow_adjustment_and_user_training: [
    { t: 75.00, cx: 895, cy: 490, z: 1.04 },
    { t: 76.80, cx: 895, cy: 490, z: 1.04 },
    { t: 78.30, cx: 970, cy: 490, z: 1.00 },
    { t: 89.80, cx: 970, cy: 490, z: 1.00 }
  ],

  // 07 · B05 (90.0..105.0s, dur=5.76s): Contextual Dolly/Truck to Heavy Customization Maintenance Tower (cy=490 LOCKED!)
  b05_customization_maintenance_complexity_risk: [
    { t: 90.00,  cx: 920, cy: 490, z: 1.00 },
    { t: 92.80,  cx: 985, cy: 490, z: 1.05 },
    { t: 104.80, cx: 985, cy: 490, z: 1.05 }
  ],

  // 08 · B06 (105.0..120.0s, dur=12.05s): Full-Frame 1.00x Lock for Proportional Workflow -> Split-Screen Customization Wipe
  b06_proportional_workflow_vs_customization_split: [
    { t: 105.00, cx: 960, cy: 495, z: 1.00 },
    { t: 119.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 09 · TH03 (120.0..135.0s, dur=6.33s): Medium OTS 3/4 Rear-View Audience Focus on Presentation Board -> Smooth Pull-Back
  th03_feasibility_assessment_gate_ots: [
    { t: 120.00, cx: 990, cy: 505, z: 1.08 },
    { t: 121.30, cx: 990, cy: 505, z: 1.08 },
    { t: 122.60, cx: 960, cy: 540, z: 1.00 },
    { t: 134.80, cx: 960, cy: 540, z: 1.00 }
  ],

  // 10 · B07 (135.0..150.0s, dur=12.27s): 3-Pillar Contextual Horizontal Camera Truck (Biaya & Waktu -> Kesiapan SDM -> Selaras Solusi CRM, cy=490 LOCKED!)
  b07_three_feasibility_criteria_evaluation: [
    { t: 135.00, cx: 865, cy: 490, z: 1.05 },
    { t: 139.40, cx: 945, cy: 490, z: 1.04 },
    { t: 143.20, cx: 965, cy: 490, z: 1.00 },
    { t: 149.80, cx: 965, cy: 490, z: 1.00 }
  ],

  // 11 · TH04 (150.0..165.0s, dur=12.13s): Contextual Camera Truck from Narrow Tech Keyhole -> Panoramic Customer Window -> Full Comparison (cy=490 LOCKED!)
  th04_beyond_technology_customer_perspective: [
    { t: 150.00, cx: 1035, cy: 490, z: 1.04 },
    { t: 154.80, cx: 895,  cy: 490, z: 1.04 },
    { t: 158.80, cx: 965,  cy: 490, z: 1.00 },
    { t: 164.80, cx: 965,  cy: 490, z: 1.00 }
  ],

  // 12 · B08 (165.0..180.0s, dur=10.14s): Full-Frame 1.00x Lock for Customer Lounge Kak Sari -> Split-Screen Wipe
  b08_cheap_fast_option_customer_experience_test: [
    { t: 165.00, cx: 960, cy: 495, z: 1.00 },
    { t: 179.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 13 · B09 (180.0..195.0s, dur=9.84s): Contextual Horizontal Camera Truck Following Golden Synthesis Thread across 3 Milestones (cy=490 LOCKED!)
  b09_end_to_end_kb3_synthesis_chain: [
    { t: 180.00, cx: 860, cy: 490, z: 1.05 },
    { t: 184.20, cx: 935, cy: 490, z: 1.03 },
    { t: 188.00, cx: 965, cy: 490, z: 1.00 },
    { t: 194.80, cx: 965, cy: 490, z: 1.00 }
  ],

  // 14 · B10 (195.0..210.0s, dur=11.03s): Focus on Nadia Typing Report -> Smooth Horizontal Truck to Open 4-Module Recommendation Binder (cy=490 LOCKED!)
  b10_four_pillars_recommendation_report: [
    { t: 195.00, cx: 885, cy: 490, z: 1.03 },
    { t: 198.20, cx: 885, cy: 490, z: 1.03 },
    { t: 200.40, cx: 985, cy: 490, z: 1.04 },
    { t: 209.80, cx: 985, cy: 490, z: 1.04 }
  ],

  // 15 · TH05 (210.0..225.0s, dur=4.96s): Contextual Camera Truck from Typing Team -> Full Accountability Shield & Raka (cy=490 LOCKED!)
  th05_full_accountability_for_recommendation: [
    { t: 210.00, cx: 895, cy: 490, z: 1.04 },
    { t: 211.80, cx: 965, cy: 490, z: 1.00 },
    { t: 224.80, cx: 965, cy: 490, z: 1.00 }
  ],

  // 16 · B11 (225.0..240.0s, dur=6.76s): Contextual Horizontal Camera Truck from Raka Deliverable -> Seated Organization & Customer Receivers (cy=490 LOCKED!)
  b11_direct_delivery_to_customer_and_organization: [
    { t: 225.00, cx: 890, cy: 490, z: 1.04 },
    { t: 226.40, cx: 890, cy: 490, z: 1.04 },
    { t: 228.40, cx: 970, cy: 490, z: 1.00 },
    { t: 239.80, cx: 970, cy: 490, z: 1.00 }
  ],

  // 17 · TH06 (240.0..255.0s, dur=13.23s): Meeting Room Monitor Presentation — Focus on Raka & Monitor -> Smooth Pull-Back to Include Seated Meeting Participants (cy=490 LOCKED!)
  th06_closing_recommendation_synthesis: [
    { t: 240.00, cx: 880, cy: 490, z: 1.05 },
    { t: 245.20, cx: 880, cy: 490, z: 1.05 },
    { t: 247.50, cx: 960, cy: 490, z: 1.00 },
    { t: 254.80, cx: 960, cy: 490, z: 1.00 }
  ],

  // 18 · TH07 (255.0..270.0s, dur=5.10s): Character-Focused Team Finale -> Smooth Wide Deep-Focus Pull-Back so All Characters Wave Together
  th07_command_finale_outro: [
    { t: 255.00, cx: 880, cy: 520, z: 1.02 },
    { t: 256.20, cx: 880, cy: 520, z: 1.02 },
    { t: 258.20, cx: 920, cy: 505, z: 0.90 },
    { t: 269.95, cx: 920, cy: 505, z: 0.90 }
  ]
};
