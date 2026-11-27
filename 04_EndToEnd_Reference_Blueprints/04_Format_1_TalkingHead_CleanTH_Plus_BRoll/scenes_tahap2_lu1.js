/* ============================================================================
   TC-271 L3 KB1 LU1 — TAHAP 2 & 3 B-ROLL SCENES (17 SCENES: B01 .. B16 + B03B)
   1:1 REAL-TIME WORD-LEVEL VO SYNC EDITION (1.00s Engine = 1.00s Real Video/VO!)
   - Setiap slot menggunakan lebar 15.0 detik (slotBase = slotIdx * 15.0, DUR = 260.0)
     sehingga TIDAK ADA time-stretching: 1 detik di kode = 1 detik nyata pada VO!
   - Seluruh aset muncul SATU PER SATU (revealOneByOne) tepat pada detik kata
     diucapkan narator di dalam transkrip Whisper (VO_1.json, VO_2.json, VO_3.json).
   - 100% Bebas Skew (scale(U) seragam), Kamera Stabil (KEYS + camNull + Linear Spatial),
     Tipografi Proporsional (bebas tight kerning / touching, shadow halus).
============================================================================ */

const TEAL_LIGHT  = '#5CE1E6';
const TEAL_PALE   = '#E6F5F8';
const NAVY_DEEP   = '#141B3D';
const NAVY_SOFT   = '#2B376E';
const SLATE_LIGHT = '#DCE3EA';
const SLATE_BG    = '#F2F5F8';
const GOLD_ACCENT = '#FFD56B';
const CORAL_ALERT = '#FF6B7A';

function easeOutCubic(x) {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

function easeOutBack(x) {
  const c = clamp01(x);
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

/* ============================================================================
   ONE-BY-ONE SEQUENTIAL ASSET REVEAL ENGINE (100% UNIFORM SCALE, ZERO SKEW)
============================================================================ */
function revealOneByOne(groupEl, t, tStart, spanSec = 1.10, itemDur = 0.44) {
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
    const liftY = ((1 - u) * 20).toFixed(1);
    const sc = (0.84 + 0.16 * u).toFixed(4);
    const cx = ch.__bb ? ch.__bb.cx.toFixed(1) : '0';
    const cy = ch.__bb ? ch.__bb.cy.toFixed(1) : '0';
    const animTf =
      'translate(0,' + liftY + ') translate(' + cx + ',' + cy + ') scale(' + sc + ') translate(' + (-parseFloat(cx)).toFixed(1) + ',' + (-parseFloat(cy)).toFixed(1) + ')';
    ch.setAttribute('transform', ch.__baseTf ? ch.__baseTf + ' ' + animTf : animTf);
  }
}

/* ============================================================================
   MICRO-ANIMATED VECTOR ASSETS: CHECK (✓), UNCHECK->CHECK (☐->☑), CROSS (✕), CLOCK
============================================================================ */
function drawAnimCheck(parent, x, y, tStart, size = 18, strokeCol = WHITE, bgCol = null) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.85, bgCol, g, { stroke: WHITE, 'stroke-width': 2 });
  }
  const s = size * 0.45;
  const checkPath = PA(
    'M ' + (-s) + ' ' + (s * 0.05) + ' L ' + (-s * 0.2) + ' ' + (s * 0.82) + ' L ' + (s * 1.1) + ' ' + (-s * 0.68),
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

function drawAnimCheckbox(parent, x, y, tCheck, size = 24, boxCol = TEAL, checkCol = WHITE) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  const half = size / 2;
  R(-half, -half, size, size, 'rgba(253,254,254,0.18)', 6, g, {
    stroke: SLATE_LIGHT,
    'stroke-width': 2.5
  });
  const fillBox = R(-half, -half, size, size, boxCol, 6, g, {
    stroke: WHITE,
    'stroke-width': 2,
    opacity: 0
  });
  const s = size * 0.34;
  const checkPath = PA(
    'M ' + (-s) + ' 0 L ' + (-s * 0.18) + ' ' + (s * 0.82) + ' L ' + (s * 1.05) + ' ' + (-s * 0.72),
    'none',
    g,
    {
      stroke: checkCol,
      'stroke-width': Math.max(2.8, size * 0.16),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );
  ANIM((t) => {
    const p = clamp01((t - tCheck) / 0.40);
    const e = easeOutCubic(p);
    fillBox.setAttribute('opacity', e.toFixed(3));
    checkPath.setAttribute('stroke-dashoffset', (1 - e).toFixed(3));
    const pop = p > 0 && p < 1 ? 1 + Math.sin(p * Math.PI) * 0.16 : 1.0;
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + pop.toFixed(3) + ')');
  });
  return g;
}

function drawAnimCross(parent, x, y, tStart, size = 22, strokeCol = CORAL_ALERT, bgCol = null) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.82, bgCol, g, { stroke: strokeCol, 'stroke-width': 2 });
  }
  const s = size * 0.38;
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
    const p2 = clamp01((t - (tStart + 0.14)) / 0.22);
    line1.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p1)).toFixed(3));
    line2.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p2)).toFixed(3));
    const shake = p2 > 0 && p2 < 1 ? Math.sin(p2 * Math.PI * 3) * 2.5 : 0;
    const sc = p1 <= 0 ? 0.01 : easeOutBack(Math.min(1, p1 * 1.25));
    g.setAttribute('transform', 'translate(' + (x + shake).toFixed(1) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawAnimClockIcon(parent, x, y, tStart, r = 20, col = TEAL) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  CI(0, 0, r, WHITE, g, { stroke: col, 'stroke-width': 3.5 });
  const handMin = LN('M 0 0 L 0 ' + (-r * 0.65).toFixed(1), NAVY, 3, g, { 'stroke-linecap': 'round' });
  LN('M 0 0 L ' + (r * 0.45).toFixed(1) + ' 0', col, 3, g, { 'stroke-linecap': 'round' });
  CI(0, 0, 3, NAVY, g);
  ANIM((t) => {
    const deg = Math.max(0, t - tStart) * 200;
    handMin.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  });
  return g;
}

/* ============================================================================
   CORPORATE STUDIO & STORY ENVIRONMENT ENGINE
============================================================================ */
function drawOfficePlant(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')' }, parent);
  PA('M -28 0 L 28 0 L 22 52 L -22 52 Z', NAVY, g);
  R(-32, -8, 64, 10, TEAL, 4, g);
  PA('M 0 -8 C -38 -42 -48 -88 -18 -112 C 2 -90 8 -45 0 -8 Z', TEAL, g);
  PA('M 0 -8 C 38 -46 52 -92 22 -118 C -2 -92 -6 -45 0 -8 Z', '#1E7A85', g);
  PA('M 0 -12 C -18 -64 -8 -124 4 -142 C 18 -118 16 -62 0 -12 Z', NAVY_SOFT, g);
  return g;
}

function drawActiveOfficeWorkstation(parent, x, y, sc = 1.0, facing = 1, hasHeadset = false) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')' }, parent);
  R(-36 * facing, -124, 72, 90, SLATE, 16, g);
  R(-8 * facing, -34, 16, 42, NAVY, 4, g);
  const cw = G({}, g);
  CI(0, -148, 26, WHITE, cw, { stroke: NAVY, 'stroke-width': 3 });
  PA('M -26 -154 C -28 -182 28 -182 26 -154 Z', NAVY, cw);
  if (hasHeadset) {
    PA('M -26 -150 C -26 -182 26 -182 26 -150', 'none', cw, { stroke: TEAL, 'stroke-width': 4 });
    CI(18 * facing, -142, 5, TEAL, cw);
  }
  PA('M -42 -66 C -42 -110 42 -110 42 -66 L 46 0 L -46 0 Z', facing > 0 ? TEAL : NAVY_SOFT, cw);
  R(-115, -50, 230, 12, WHITE, 6, g, { stroke: SLATE_LIGHT, 'stroke-width': 2.5 });
  R(-98, -38, 12, 74, SLATE, 3, g);
  R(86, -38, 12, 74, SLATE, 3, g);
  R(20 * facing - 40, -110, 80, 52, NAVY, 7, g, { stroke: TEAL, 'stroke-width': 2.5 });
  R(20 * facing - 8, -58, 16, 10, SLATE, 2, g);
  return g;
}

function drawCorporateOfficeEnv(stage, theme = 'open_workspace') {
  const { bgFar, bgMid } = stage;
  bgFar.setAttribute('filter', 'url(#dofMid)');
  bgMid.removeAttribute('filter');

  const startX = -480, w = 2880;
  R(startX, -180, w, 820, '#EEF3F8', 0, bgFar);
  for (let gx = -120; gx <= 2040; gx += 56) {
    for (let gy = 40; gy <= 580; gy += 56) {
      CI(gx, gy, 1.8, SLATE, bgFar, { opacity: 0.18 });
    }
  }
  R(startX, -60, w, 92, '#DCE5F0', 0, bgFar);
  R(startX, 30, w, 5, TEAL, 0, bgFar, { opacity: 0.50 });

  if (theme === 'open_workspace' || theme === 'cx_command_floor') {
    R(80, 62, 1760, 445, '#DCEBF2', 18, bgFar, { stroke: NAVY, 'stroke-width': 3.5, opacity: 0.75 });
    const buildings = [
      [150, 210, 115, 297, SLATE], [295, 145, 140, 362, NAVY], [465, 190, 110, 317, TEAL],
      [605, 125, 160, 382, NAVY],  [800, 175, 130, 332, SLATE], [965, 135, 150, 372, TEAL],
      [1155, 200, 125, 307, NAVY], [1315, 150, 145, 357, SLATE], [1500, 175, 140, 332, TEAL]
    ];
    buildings.forEach((b) => R(b[0], b[1], b[2], b[3], b[4], 4, bgFar, { opacity: 0.20 }));
    drawActiveOfficeWorkstation(bgFar, 250, 600, 0.74, 1, theme === 'cx_command_floor');
    drawActiveOfficeWorkstation(bgFar, 1670, 600, 0.74, -1, theme === 'cx_command_floor');
  } else if (theme === 'strategy_warroom') {
    R(120, 74, 500, 410, WHITE, 16, bgFar, { stroke: SLATE_LIGHT, 'stroke-width': 3, opacity: 0.72 });
    R(670, 74, 580, 410, '#DCEBF2', 16, bgFar, { stroke: NAVY, 'stroke-width': 3, opacity: 0.58 });
    R(1300, 74, 500, 410, WHITE, 16, bgFar, { stroke: SLATE_LIGHT, 'stroke-width': 3, opacity: 0.72 });
    drawActiveOfficeWorkstation(bgFar, 250, 602, 0.72, 1, false);
    drawActiveOfficeWorkstation(bgFar, 1670, 602, 0.72, -1, false);
  } else if (theme === 'it_architecture_lab') {
    for (let bx = 160; bx <= 1560; bx += 350) {
      R(bx, 78, 290, 410, WHITE, 14, bgFar, { stroke: TEAL, 'stroke-width': 2, opacity: 0.65 });
    }
    drawActiveOfficeWorkstation(bgFar, 230, 602, 0.72, 1, false);
    drawActiveOfficeWorkstation(bgFar, 1690, 602, 0.72, -1, false);
  }

  drawOfficePlant(bgMid, 64, 622, 0.86);
  drawOfficePlant(bgMid, 1856, 622, 0.86);

  R(startX, 618, w, 7, TEAL, 0, bgMid, { opacity: 0.60 });
  PA('M ' + startX + ' 624 L ' + (startX + w) + ' 624 L ' + (startX + w + 90) + ' 845 L ' + (startX - 90) + ' 845 Z', '#DCE4EE', bgMid);
  PA('M -260 682 L 2180 682 L 2280 848 L -360 848 Z', NAVY, bgMid, { opacity: 0.94 });
  R(-300, 679, 2520, 5, TEAL, 0, bgMid);
  R(startX, 848, w, 250, NAVY_DEEP, 0, bgMid);
}

function setupStockStage(id, t0, t1, imgA, imgB) {
  const st = createStage(id, t0, t1, 'dark');
  st.bgFar.removeAttribute('filter');
  st.bgMid.removeAttribute('filter');
  const isTransparent = typeof location !== 'undefined' && location.search.includes('transparent=1');
  if (isTransparent) {
    document.documentElement.style.background = 'transparent';
    document.body.style.background = 'transparent';
    ['stage', 'stageWrap', 'viewport'].forEach((idStr) => {
      const el = document.getElementById(idStr);
      if (el) el.style.background = 'transparent';
    });
    ['grainLayer', 'grainFineLayer', 'grainyGradientMesh', 'cinematicLightLayer', 'vignetteLayer'].forEach((idStr) => {
      const el = document.getElementById(idStr);
      if (el) el.style.display = 'none';
    });
    Array.from(st.root.children).forEach((ch) => {
      if (ch !== st.hero && ch !== st.ui) ch.style.display = 'none';
    });
    return st;
  }
  const plateG = G({}, st.bgFar);
  IMG(imgA, 0, 0, 1920, 1080, plateG, { ratio: 'xMidYMid slice' });
  const imB = IMG(imgB, 0, 0, 1920, 1080, plateG, { ratio: 'xMidYMid slice', opacity: 0 });
  R(-100, -100, 2120, 1280, 'rgba(31, 40, 85, 0.26)', 0, st.bgMid);
  R(0, 850, 1920, 230, 'rgba(20, 27, 61, 0.62)', 0, st.bgMid);

  ANIM((t) => {
    if (t < t0 - 0.1 || t > t1 + 0.1) return;
    const lt = clamp01((t - t0) / (t1 - t0));
    const sc = 1.01 + lt * 0.04;
    const tx = -lt * 24;
    const ty = -lt * 10;
    plateG.setAttribute('transform', 'translate(960,540) scale(' + sc.toFixed(4) + ') translate(' + (-960 + tx).toFixed(1) + ',' + (-540 + ty).toFixed(1) + ')');
    imB.setAttribute('opacity', clamp01((lt - 0.40) / 0.20).toFixed(3));
  });
  return st;
}

/* ============================================================================
   SCENE B01 (Slot 0: 0..14.5s | Timeline 10.50s – 15.28s · dur = 4.78s)
   EXACT VO: "solusi(0.00s) CRM(0.58s) yang(0.82s) benar-benar(1.09s) dirancang(1.82s)
              untuk(2.50s) kebutuhan(2.75s) spesifik(3.26s) organisasi,(3.71s)"
   METAFORA: 3 Keping Custom Puzzle dirancang & mengunci presisi untuk Organisasi!
============================================================================ */
{
  const B = 0.0;
  const s = createStage('b01_office_fit_vs_hype', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  const board = G({ transform: 'translate(960, 425)', filter: 'url(#propRimShadow)' }, s.hero);
  const deskG = G({}, board);
  R(-390, 145, 780, 18, WHITE, 9, deskG, { stroke: TEAL, 'stroke-width': 3 });
  R(-330, 163, 18, 95, SLATE, 4, deskG);
  R(312, 163, 18, 95, SLATE, 4, deskG);

  const frameG = G({}, board);
  R(-370, -185, 740, 290, NAVY, 28, frameG, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  pill(frameG, 0, -218, 250, 40, 'Rancangan Solusi CRM', 16, TEAL, WHITE, B + 0.18);

  // 3 Keping Puzzle Custom (mengunci tepat saat "benar-benar dirancang untuk kebutuhan spesifik organisasi")
  const puzSpecs = [
    { x: -215, off: -70, t0: B + 0.85, lbl: 'Proses',     col: TEAL,      isOrg: false },
    { x: 0,    off: 0,   t0: B + 1.55, lbl: 'Organisasi', col: '#1E7A85', isOrg: true },
    { x: 215,  off: 70,  t0: B + 2.15, lbl: 'Pelanggan',  col: TEAL,      isOrg: false }
  ];
  const puzItems = puzSpecs.map((pz, idx) => {
    const wrap = G({}, board);
    const inner = G({ transform: 'translate(' + pz.x + ', -40)' }, wrap);
    R(-98, -74, 196, 148, pz.col, 20, inner, { stroke: pz.isOrg ? GOLD_ACCENT : WHITE, 'stroke-width': 3.5 });
    if (idx < 2) CI(98, 0, 20, pz.col, inner, { stroke: WHITE, 'stroke-width': 3 });
    if (pz.isOrg) {
      // Ikon Gedung Organisasi Spesifik
      R(-28, -46, 56, 52, WHITE, 6, inner);
      R(-18, -36, 12, 12, NAVY, 2, inner);
      R(6, -36, 12, 12, NAVY, 2, inner);
      R(-18, -16, 12, 12, TEAL, 2, inner);
      R(6, -16, 12, 12, TEAL, 2, inner);
    } else {
      CI(0, -22, 20, 'rgba(253,254,254,0.22)', inner, { stroke: WHITE, 'stroke-width': 2.5 });
    }
    TX(0, 42, pz.lbl, 21, WHITE, inner, { weight: 600 });
    return { wrap, inner, targetX: pz.x, off: pz.off, t0: pz.t0 };
  });

  // Badge Bawah: muncul tepat pada "kebutuhan(2.75s) spesifik(3.26s) organisasi(3.71s)"
  const specBadge = G({}, board);
  R(-225, 68, 450, 58, WHITE, 29, specBadge, { stroke: TEAL, 'stroke-width': 3 });
  drawAnimCheckbox(specBadge, -172, 97, B + 3.05, 25, TEAL, WHITE);
  TX(20, 105, 'Kebutuhan Spesifik Organisasi', 21, NAVY, specBadge, { weight: 600 });

  mkChar(s.hero, 235, 808, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1685, 808, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(deskG, t, B + 0.08, 0.25);
    revealOneByOne(frameG, t, B + 0.15, 0.35);
    puzItems.forEach((pi) => {
      revealOneByOne(pi.wrap, t, pi.t0, 0.20);
      const p = easeOutBack(clamp01((t - pi.t0) / 0.65));
      const cx = pi.targetX + pi.off * (1 - p);
      pi.inner.setAttribute('transform', 'translate(' + cx.toFixed(1) + ', -40)');
    });
    revealOneByOne(specBadge, t, B + 2.75, 0.40);
  });
}

/* ============================================================================
   SCENE B02 (Slot 1: 15..29.5s | Timeline 27.00s – 30.52s · dur = 3.52s)
   EXACT VO: "pelanggan(0.09s) yang(0.72s) telah(1.05s) tervalidasi(1.36s)
              secara(2.13s) data,(2.59s)"
   METAFORA: Jejak Pelanggan Diverifikasi Kompas Data (100% Fokus Validasi Data!)
============================================================================ */
{
  const B = 15.0;
  const s = setupStockStage(
    'b02_stock_data_validation',
    B, B + 14.5,
    'assets/stock/stock_01_a.jpg',
    'assets/stock/stock_01_b.jpg'
  );

  const card = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);
  const bgG = G({}, card);
  R(-360, -175, 720, 340, 'rgba(253,254,254,0.96)', 30, bgG, { stroke: TEAL, 'stroke-width': 3.5 });

  // Kiri Kartu: 3 Jejak Langkah Pelanggan ("pelanggan..." 0.10s..0.90s)
  const tracksG = G({}, card);
  [-235, -185, -135].forEach((fx, i) => {
    const fy = 38 - i * 38;
    const fg = G({}, tracksG);
    EL(fx, fy, 13, 21, TEAL, fg, { transform: 'rotate(24 ' + fx + ' ' + fy + ')' });
    CI(fx + 10, fy - 24, 6, NAVY, fg);
  });

  // Tengah-Kanan Kartu: Kompas Validasi Mengunci ke Utara ("tervalidasi(1.36s) secara data(2.59s)")
  const compDial = G({ transform: 'translate(45, -24)' }, card);
  CI(0, 0, 92, NAVY, compDial, { stroke: TEAL, 'stroke-width': 6 });
  CI(0, 0, 74, 'none', compDial, { stroke: 'rgba(92,225,230,0.38)', 'stroke-width': 2, 'stroke-dasharray': '6 6' });
  TX(0, -54, 'DATA', 15, GOLD_ACCENT, compDial, { weight: 700 });
  const compNeedle = G({}, compDial);
  PA('M 0 -54 L 15 0 L 0 14 L -15 0 Z', TEAL_LIGHT, compNeedle);
  PA('M 0 54 L 13 0 L -13 0 Z', SLATE, compNeedle);
  CI(0, 0, 10, GOLD_ACCENT, compNeedle, { stroke: NAVY, 'stroke-width': 2.5 });

  // Badge Validasi muncul tepat saat "tervalidasi(1.36s) secara(2.13s) data(2.59s)"
  const valBadge = G({}, card);
  R(-210, 92, 420, 56, NAVY, 28, valBadge, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  drawAnimCheckbox(valBadge, -155, 120, B + 1.55, 25, TEAL, WHITE);
  TX(18, 128, 'Tervalidasi Secara Data', 22, WHITE, valBadge, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(bgG, t, B + 0.08, 0.15);
    revealOneByOne(tracksG, t, B + 0.18, 0.65);
    revealOneByOne(compDial, t, B + 1.05, 0.35);
    revealOneByOne(valBadge, t, B + 1.38, 0.35);
    const lt = Math.max(0, t - (B + 1.15));
    const lockAng = Math.sin(lt * 5.0) * Math.exp(-lt * 1.8) * 44;
    compNeedle.setAttribute('transform', 'rotate(' + lockAng.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B03 (Slot 2: 30..44.5s | Timeline 30.52s – 39.95s · dur = 9.43s)
   EXACT VO:
   - 0.01..1.50s: "(bukan) dari asumsi(0.29s) tim(0.71s) perancang.(0.92s)"
   - 2.60..5.50s: "Hasil segmentasi(2.61s) dan persona(3.10s) pelanggan(3.62s) menjadi bukti(4.80s) empiris(5.16s)"
   - 5.67..9.00s: "tentang siapa(6.20s) yang akan dilayani(7.19s) oleh solusi(8.04s) ini.(8.70s)"
============================================================================ */
{
  const B = 30.0;
  const s = createStage('b03_office_translation_bridge', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  // Babak 1 (0.10s): Bukan Asumsi Tim
  const st1 = G({ transform: 'translate(390, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -155, 430, 290, WHITE, 26, st1, { stroke: SLATE_LIGHT, 'stroke-width': 3 });
  const cloudWrap = G({}, st1);
  const cloudL = G({}, cloudWrap);
  EL(-45, -35, 76, 44, '#CFD8E3', cloudL);
  EL(25, -48, 68, 42, '#DCE4EE', cloudL);
  TX(-10, -32, '?', 38, NAVY_SOFT, cloudL, { weight: 700 });
  const cross1 = G({}, st1);
  drawAnimCross(cross1, -116, 76, B + 0.55, 22, CORAL_ALERT);
  TX(18, 84, 'Bukan Asumsi', 22, NAVY, cross1, { weight: 600 });
  pill(st1, 0, -182, 260, 38, 'Bukan Tebakan Tim', 15, NAVY, TEAL_LIGHT, B + 0.25);

  // Babak 2 (2.55s): Segmentasi & Persona -> Bukti Empiris
  const st2 = G({ transform: 'translate(960, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-235, -165, 470, 310, NAVY, 28, st2, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  const lensRing = G({}, st2);
  CI(0, -28, 92, 'rgba(92,225,230,0.16)', lensRing, { stroke: TEAL_LIGHT, 'stroke-width': 7 });
  LN('M 66 36 L 118 88', GOLD_ACCENT, 12, lensRing, { 'stroke-linecap': 'round' });
  const pLeft = G({}, st2);
  CI(-46, -24, 18, TEAL, pLeft);
  PA('M -70 16 C -70 -6 -22 -6 -22 16 Z', TEAL, pLeft);
  const pMid = G({}, st2);
  CI(0, -34, 22, GOLD_ACCENT, pMid);
  PA('M -28 16 C -28 -10 28 -10 28 16 Z', GOLD_ACCENT, pMid);
  const pRight = G({}, st2);
  CI(46, -24, 18, TEAL_LIGHT, pRight);
  PA('M 22 16 C 22 -6 70 -6 70 16 Z', TEAL_LIGHT, pRight);
  const lbl2 = G({}, st2);
  TX(0, 98, 'Segmentasi & Persona', 21, WHITE, lbl2, { weight: 600 });
  pill(st2, 0, -194, 265, 38, 'Bukti Empiris Nyata', 15, TEAL, WHITE, B + 4.65);

  // Babak 3 (6.00s): Siapa yang Akan Dilayani Solusi Ini
  const st3 = G({ transform: 'translate(1530, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -155, 430, 290, WHITE, 26, st3, { stroke: TEAL, 'stroke-width': 3.5 });
  const doorArch = G({}, st3);
  PA('M -78 48 L -78 -56 A 78 78 0 0 1 78 -56 L 78 48 Z', TEAL_PALE, doorArch, { stroke: TEAL, 'stroke-width': 4 });
  const fitPerson = G({}, st3);
  CI(0, -46, 22, NAVY, fitPerson);
  PA('M -34 36 C -34 -12 34 -12 34 36 Z', TEAL, fitPerson);
  CI(52, -4, 7, GOLD_ACCENT, fitPerson);
  const lbl3 = G({}, st3);
  drawAnimCheckbox(lbl3, -118, 84, B + 7.10, 24, TEAL, WHITE);
  TX(16, 92, 'Siapa Dilayani', 22, NAVY, lbl3, { weight: 600 });
  pill(st3, 0, -182, 270, 38, 'Sasaran Solusi Tepat', 15, NAVY, WHITE, B + 6.30);

  const rakaB03 = mkChar(s.hero, 130, 812, 0.80, 'raka', 1, 'pointR', 'happy');
  const nadiaB03 = mkChar(s.hero, 1790, 812, 0.78, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    const wR = smoothWalkStep(t, B, 1.05);
    setCharPosAndOpacity(rakaB03, lerp(60, 130, wR.posU), 812, 1);
    poseChar(rakaB03, t, 'presentRight', 'happy', wR.walkEnv);

    const wN = smoothWalkStep(t, B + 5.8, 1.05);
    setCharPosAndOpacity(nadiaB03, lerp(1860, 1790, wN.posU), 812, 1);
    blendCharPose(nadiaB03, t, 'idle', 'presentLeft', B + 6.0, 0.60, 'happy', wN.walkEnv);

    revealOneByOne(st1, t, B + 0.10, 0.85);
    revealOneByOne(st2, t, B + 2.55, 2.00);
    revealOneByOne(st3, t, B + 6.00, 1.25);

    const part = easeOutCubic(clamp01((t - (B + 0.45)) / 1.1)) * 18;
    cloudL.setAttribute('transform', 'translate(' + (-part).toFixed(1) + ',0)');
  });
}

/* ============================================================================
   SCENE B04 (Slot 3: 45..59.5s | Timeline 60.85s – 69.50s · dur = 8.65s)
   EXACT VO:
   - 0.00..2.20s: "dibutuhkan teknik(0.51s) penggalian(0.88s) yang sistematis,(1.74s)"
   - 2.57..5.30s: "tidak(2.57s) sekedar mengandalkan(3.31s) data(4.01s) historis(4.31s) semata.(4.73s)"
   - 6.05..8.65s: "Ada tiga(6.05s) teknik(6.20s) yang umum(6.69s) digunakan.(7.01s)"
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b04_office_three_techniques', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  // FASE 1 (0.10s .. 5.80s): Penggalian Sistematis (Kiri) vs Data Historis Semata (Kanan)
  const phase1G = G({}, s.hero);

  const sysCard = G({ transform: 'translate(545, 405)', filter: 'url(#propRimShadow)' }, phase1G);
  R(-255, -155, 510, 300, WHITE, 28, sysCard, { stroke: TEAL, 'stroke-width': 3.5 });
  const compassMini = G({ transform: 'translate(0, -28)' }, sysCard);
  CI(0, 0, 62, NAVY, compassMini, { stroke: TEAL, 'stroke-width': 5 });
  PA('M 0 -40 L 12 0 L -12 0 Z', TEAL_LIGHT, compassMini);
  PA('M 0 40 L 10 0 L -10 0 Z', SLATE, compassMini);
  CI(0, 0, 8, GOLD_ACCENT, compassMini);
  const sysLbl = G({}, sysCard);
  drawAnimCheckbox(sysLbl, -155, 86, B + 1.15, 25, TEAL, WHITE);
  TX(18, 94, 'Penggalian Sistematis', 22, NAVY, sysLbl, { weight: 600 });

  const histCard = G({ transform: 'translate(1375, 405)', filter: 'url(#propRimShadow)' }, phase1G);
  R(-255, -155, 510, 300, NAVY, 28, histCard, { stroke: SLATE, 'stroke-width': 3 });
  const oldBooks = G({ transform: 'translate(0, -24)' }, histCard);
  R(-78, 12, 156, 26, SLATE, 6, oldBooks);
  R(-70, -18, 140, 26, '#7C8594', 6, oldBooks);
  R(-62, -48, 124, 26, SLATE_LIGHT, 6, oldBooks);
  const histLbl = G({}, histCard);
  drawAnimCross(histLbl, -152, 86, B + 3.85, 24, CORAL_ALERT);
  TX(18, 94, 'Data Historis Semata', 22, WHITE, histLbl, { weight: 600 });

  // FASE 2 (5.95s .. 8.65s): Tepat saat "Ada tiga(6.05s) teknik yang umum digunakan"
  // 3 Nama Teknik 100% Sesuai VO: 01 Wawancara, 02 Pemetaan Proses, 03 Analisis Gap!
  const phase2G = G({ opacity: 0 }, s.hero);
  const tools = [
    { x: 430,  t0: B + 5.95, num: '01', title: 'Wawancara',       col: TEAL, kind: 'mic' },
    { x: 960,  t0: B + 6.45, num: '02', title: 'Pemetaan Proses', col: NAVY, kind: 'lens' },
    { x: 1490, t0: B + 6.95, num: '03', title: 'Analisis Gap',    col: TEAL, kind: 'bridge' }
  ];
  const toolGroups = [];
  tools.forEach((st) => {
    const card = G({ transform: 'translate(' + st.x + ', 395)', filter: 'url(#propRimShadow)' }, phase2G);
    R(-215, -175, 430, 325, WHITE, 28, card, { stroke: st.col, 'stroke-width': 3.5 });
    const badge = G({}, card);
    CI(-148, -116, 26, st.col, badge);
    TX(-148, -108, st.num, 20, WHITE, badge, { weight: 600 });
    drawAnimCheckbox(badge, 152, -116, st.t0 + 0.55, 25, st.col, WHITE);

    const stageBox = G({}, card);
    R(-178, -70, 356, 148, TEAL_PALE, 20, stageBox);

    const iconG = G({}, card);
    if (st.kind === 'mic') {
      CI(-78, -4, 20, NAVY, iconG);
      PA('M -108 52 C -108 18 -48 18 -48 52 Z', NAVY, iconG);
      CI(78, -4, 20, TEAL, iconG);
      PA('M 48 52 C 48 18 108 18 108 52 Z', TEAL, iconG);
      micIcon(iconG, 0, 16, 0.78, NAVY);
    } else if (st.kind === 'lens') {
      R(-110, -24, 140, 72, WHITE, 12, iconG, { stroke: NAVY, 'stroke-width': 2.5 });
      PA('M -85 12 L -35 12 L 5 12', 'none', iconG, { stroke: TEAL, 'stroke-width': 5 });
      CI(-85, 12, 9, TEAL, iconG);
      CI(-40, 12, 9, NAVY, iconG);
      CI(5, 12, 9, TEAL, iconG);
      magnifierProp(iconG, 72, 4, 0.72, -20);
    } else {
      PA('M -135 45 L -135 -10 L -45 -10 L -25 45 Z', NAVY, iconG);
      PA('M 25 45 L 45 -10 L 135 -10 L 135 45 Z', TEAL, iconG);
      R(-62, -24, 124, 16, GOLD_ACCENT, 6, iconG, { stroke: NAVY, 'stroke-width': 2.5 });
    }

    const titleG = G({}, card);
    TX(0, 118, st.title, 23, NAVY, titleG, { weight: 600 });
    toolGroups.push({ card, t0: st.t0 });
  });

  mkChar(s.hero, 125, 812, 0.82, 'raka', 1, 'pointR', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    // Phase 1 active 0..5.85s, smoothly fades out 5.55..5.90s right before "Ada tiga teknik (6.05s)"
    const p1Fade = 1 - clamp01((t - (B + 5.55)) / 0.35);
    phase1G.setAttribute('opacity', p1Fade.toFixed(3));
    phase1G.style.display = p1Fade <= 0.01 ? 'none' : 'block';
    if (p1Fade > 0.01) {
      revealOneByOne(sysCard, t, B + 0.15, 0.70);
      revealOneByOne(histCard, t, B + 2.55, 0.85);
    }

    const p2In = clamp01((t - (B + 5.85)) / 0.25);
    phase2G.setAttribute('opacity', p2In.toFixed(3));
    if (p2In > 0.01) {
      toolGroups.forEach((tg) => revealOneByOne(tg.card, t, tg.t0, 0.45));
    }
  });
}

/* ============================================================================
   SCENE B05 (Slot 4: 60..74.5s | Timeline 69.50s – 81.15s · dur = 11.65s)
   EXACT VO:
   - 0.12..2.50s: "Pertama(0.12s), wawancara stakeholder(0.78s), berbicara langsung(1.82s..2.45s)"
   - 3.50..3.97s: "dengan tim layanan(3.50s..3.97s),"
   - 4.46..4.69s: "tim pemasaran(4.46s..4.69s),"
   - 5.47..7.44s: "dan perwakilan pelanggan(5.70s..6.44s) atau organisasi(7.44s)"
   - 8.68..10.85s: "memahami kebutuhan(9.17s) dari berbagai sudut pandang.(10.85s)"
   METAFORA GUNUNG ES (ICEBERG) + 3 Sorot Lampu Sesuai Nama Tim pada VO!
============================================================================ */
{
  const B = 60.0;
  const s = setupStockStage(
    'b05_stock_stakeholder_interview',
    B, B + 14.5,
    'assets/stock/stock_02_a.jpg',
    'assets/stock/stock_02_b.jpg'
  );

  const iceWrap = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);

  const seaFrame = G({}, iceWrap);
  R(-610, -245, 1220, 470, 'rgba(20, 27, 61, 0.88)', 30, seaFrame, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  R(-606, -55, 1212, 276, 'rgba(39, 150, 163, 0.24)', 24, seaFrame);

  // 1. Puncak Gunung Es & Judul Teknik 01 (0.15s: "Pertama, wawancara stakeholder")
  const tipG = G({}, iceWrap);
  PA('M -95 -55 L -32 -168 L 18 -135 L 54 -158 L 105 -55 Z', WHITE, tipG, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  PA('M -32 -168 L 18 -135 L 0 -55 L -95 -55 Z', '#DCEFF5', tipG);
  pill(tipG, 0, -200, 295, 38, '01 Wawancara Stakeholder', 15, WHITE, NAVY, B + 0.22);

  // 2. Garis Air & Bongkahan Bawah Air (1.65s: "berbicara langsung...")
  const deepIceG = G({}, iceWrap);
  PA('M -575 -55 Q -285 -68 0 -55 T 575 -55', 'none', deepIceG, { stroke: TEAL_LIGHT, 'stroke-width': 5 });
  PA('M -235 -52 L 235 -52 L 295 75 L 175 188 L -15 202 L -205 178 L -285 68 Z', '#1E7A85', deepIceG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5
  });

  // 3. Sorot 1 (3.40s): "tim layanan"
  const beam1 = G({}, iceWrap);
  PA('M -345 -12 L -175 20 L -205 86 Z', 'rgba(255,213,107,0.28)', beam1);
  R(-565, -42, 225, 56, WHITE, 28, beam1, { stroke: TEAL, 'stroke-width': 3 });
  TX(-452, -7, 'Tim Layanan', 19, NAVY, beam1, { weight: 600 });

  // 4. Sorot 2 (4.40s): "tim pemasaran"
  const beam2 = G({}, iceWrap);
  PA('M -345 92 L -185 78 L -195 142 Z', 'rgba(92,225,230,0.30)', beam2);
  R(-565, 62, 225, 56, WHITE, 28, beam2, { stroke: NAVY, 'stroke-width': 3 });
  TX(-452, 97, 'Tim Pemasaran', 19, NAVY, beam2, { weight: 600 });

  // 5. Sorot 3 (5.60s): "perwakilan pelanggan"
  const beam3 = G({}, iceWrap);
  PA('M 335 35 L 185 25 L 205 108 Z', 'rgba(255,213,107,0.28)', beam3);
  R(330, 8, 248, 56, WHITE, 28, beam3, { stroke: TEAL, 'stroke-width': 3 });
  TX(454, 43, 'Wakil Pelanggan', 19, NAVY, beam3, { weight: 600 });

  // 6. Inti Pemahaman Multi-Sudut Pandang (8.55s: "memahami kebutuhan dari berbagai sudut pandang")
  const coreG = G({}, iceWrap);
  R(-175, 22, 350, 118, NAVY, 22, coreG, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  TX(0, 68, 'Kebutuhan Utuh', 24, WHITE, coreG, { weight: 600 });
  TX(0, 104, 'Berbagai Sudut Pandang', 17, GOLD_ACCENT, coreG, { weight: 600 });
  drawAnimCheck(coreG, 0, 162, B + 9.20, 20, GOLD_ACCENT, NAVY);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(seaFrame, t, B + 0.10, 0.20);
    revealOneByOne(tipG, t, B + 0.18, 0.35);
    revealOneByOne(deepIceG, t, B + 1.65, 0.45);
    revealOneByOne(beam1, t, B + 3.40, 0.30);
    revealOneByOne(beam2, t, B + 4.40, 0.30);
    revealOneByOne(beam3, t, B + 5.60, 0.35);
    revealOneByOne(coreG, t, B + 8.55, 0.55);
  });
}

/* ============================================================================
   SCENE B06 (Slot 5: 75..89.5s | Timeline 81.15s – 88.10s · dur = 6.95s)
   EXACT VO:
   - 0.29..1.99s: "Kedua(0.29s), pemetaan(0.89s) proses(1.44s) bisnis,(1.99s)"
   - 2.54..4.24s: "yaitu memahami(2.92s) alur(3.54s) kerja(4.09s) aktual(4.24s)"
   - 4.71..5.72s: "sebelum(4.71s) solusi(5.26s) dirancang.(5.72s)"
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b06_office_journey_friction', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // Kiri-Tengah: Jendela Panorama Pemetaan Alur Kerja Aktual (0.20s..4.30s)
  const mapCard = G({ transform: 'translate(615, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const mapBg = G({}, mapCard);
  R(-335, -175, 670, 340, WHITE, 28, mapBg, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(mapBg, 0, -204, 285, 38, '02 Pemetaan Proses Bisnis', 15, TEAL, WHITE, B + 0.28);

  const panoBox = G({}, mapCard);
  R(-285, -118, 570, 178, '#DDF0F6', 20, panoBox, { stroke: NAVY, 'stroke-width': 3 });

  // 3 Simpul Alur Kerja Aktual muncul tepat saat "memahami(2.92s) alur(3.54s) kerja aktual(4.24s)"
  const flowNodes = G({}, mapCard);
  const flowLine = PA('M -185 -28 L 0 -28 L 185 -28', 'none', flowNodes, {
    stroke: TEAL,
    'stroke-width': 7,
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  [-185, 0, 185].forEach((nx, idx) => {
    const ng = G({}, flowNodes);
    CI(nx, -28, 30, idx === 1 ? NAVY : TEAL, ng, { stroke: WHITE, 'stroke-width': 3 });
    TX(nx, -20, '0' + (idx + 1), 19, WHITE, ng, { weight: 600 });
  });

  const actBadge = G({}, mapCard);
  drawAnimCheckbox(actBadge, -138, 108, B + 3.85, 25, TEAL, WHITE);
  TX(18, 116, 'Alur Kerja Aktual', 23, NAVY, actBadge, { weight: 600 });

  // Kanan (4.70s: "sebelum solusi dirancang"): Kartu Cetak Biru Rancangan Solusi
  const designCard = G({ transform: 'translate(1435, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-235, -155, 470, 300, NAVY, 28, designCard, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const bpIcon = G({ transform: 'translate(0, -24)' }, designCard);
  R(-85, -52, 170, 104, '#1E7A85', 14, bpIcon, { stroke: WHITE, 'stroke-width': 3 });
  LN('M -55 -20 L 55 -20 M -55 8 L 25 8 M -55 32 L 45 32', TEAL_LIGHT, 4, bpIcon);
  const desLbl = G({}, designCard);
  TX(0, 102, 'Baru Solusi Dirancang', 22, GOLD_ACCENT, desLbl, { weight: 600 });

  // Raka dengan Kaca Pembesar Ter-parent di Tangannya
  const rakaB06 = mkChar(s.hero, 155, 808, 0.84, 'raka', 1, 'pointR', 'happy');
  const handMag = G({ transform: 'translate(4, 10) rotate(-48) scale(0.95)' }, rakaB06.Rhand.el);
  LN('M 0 -10 L 0 58', NAVY, 15, handMag, { 'stroke-linecap': 'round' });
  CI(0, 96, 42, 'rgba(214,237,245,0.62)', handMag, { stroke: TEAL, 'stroke-width': 9 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(mapBg, t, B + 0.18, 0.30);
    revealOneByOne(panoBox, t, B + 0.75, 0.30);
    revealOneByOne(flowNodes, t, B + 2.55, 0.95);
    revealOneByOne(actBadge, t, B + 3.45, 0.35);
    revealOneByOne(designCard, t, B + 4.70, 0.65);

    const fp = easeOutCubic(clamp01((t - (B + 2.70)) / 1.25));
    flowLine.setAttribute('stroke-dashoffset', (1 - fp).toFixed(3));
  });
}

/* ============================================================================
   SCENE B07 (Slot 6: 90..104.5s | Timeline 88.10s – 94.72s · dur = 6.62s)
   EXACT VO:
   - 0.46..3.30s: "Misalnya(0.46s), bagaimana sebenarnya alur(2.01s) penanganan(2.21s) tiket(2.97s) berjalan(3.26s)"
   - 3.81..4.55s: "dari kontak(4.38s) awal(4.52s)"
   - 4.80..5.50s: "hingga(4.80s) penutupan.(5.22s)"
   METAFORA: Pipa Saluran Perjalanan Tiket dari Kontak Awal -> Proses -> Penutupan!
============================================================================ */
{
  const B = 90.0;
  const s = setupStockStage(
    'b07_stock_process_mapping',
    B, B + 14.5,
    'assets/stock/stock_03_a.jpg',
    'assets/stock/stock_03_b.jpg'
  );

  const pipeWrap = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);

  const glassCard = G({}, pipeWrap);
  R(-620, -205, 1240, 390, 'rgba(20, 27, 61, 0.90)', 30, glassCard, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  pill(glassCard, 0, -234, 285, 38, 'Alur Penanganan Tiket', 15, TEAL, WHITE, B + 0.45);

  // Saluran Pipa Transparan
  const pipeBody = G({}, pipeWrap);
  R(-510, -36, 1020, 72, 'rgba(253,254,254,0.16)', 36, pipeBody, { stroke: WHITE, 'stroke-width': 3.5 });
  const flowFill = R(-504, -30, 80, 60, TEAL, 30, pipeBody);

  // Kartu Tiket Emas yang bergerak di sepanjang pipa dari Kontak Awal (-380) hingga Penutupan (+380)!
  const ticketMover = G({ transform: 'translate(-380, 0)' }, pipeWrap);
  R(-46, -24, 92, 48, GOLD_ACCENT, 10, ticketMover, { stroke: NAVY, 'stroke-width': 3 });
  TX(0, 7, 'TIKET', 16, NAVY, ticketMover, { weight: 700 });

  // Pos 1: Kontak Awal (muncul saat "kontak awal" 4.10s, atau siluet pos di 1.8s lalu aktif di 4.10s)
  const stStart = G({ transform: 'translate(-380, -112)' }, pipeWrap);
  R(-125, -32, 250, 64, WHITE, 32, stStart, { stroke: TEAL, 'stroke-width': 3 });
  TX(0, 8, '01 Kontak Awal', 20, NAVY, stStart, { weight: 600 });

  // Pos 2: Proses Penanganan (di tengah)
  const stMid = G({ transform: 'translate(0, 112)' }, pipeWrap);
  R(-125, -32, 250, 64, NAVY_SOFT, 32, stMid, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  TX(0, 8, '02 Penanganan', 20, WHITE, stMid, { weight: 600 });

  // Pos 3: Penutupan (menyala tepat saat "hingga(4.80s) penutupan(5.22s)"!)
  const stClose = G({ transform: 'translate(380, -112)' }, pipeWrap);
  R(-135, -32, 270, 64, TEAL, 32, stClose, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  drawAnimCheckbox(stClose, -96, 0, B + 5.15, 24, NAVY, GOLD_ACCENT);
  TX(20, 8, '03 Penutupan', 20, WHITE, stClose, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(glassCard, t, B + 0.20, 0.35);
    revealOneByOne(pipeBody, t, B + 0.90, 0.30);
    revealOneByOne(ticketMover, t, B + 2.00, 0.30);
    revealOneByOne(stStart, t, B + 3.85, 0.30);
    revealOneByOne(stMid, t, B + 4.45, 0.25);
    revealOneByOne(stClose, t, B + 4.95, 0.30);

    // Pergerakan tiket & aliran pipa sinkron dari "berjalan(3.26s) dari kontak awal(4.38s) hingga penutupan(5.22s)"
    const moveP = easeOutCubic(clamp01((t - (B + 3.20)) / 2.15));
    const tx = -380 + moveP * 760;
    ticketMover.setAttribute('transform', 'translate(' + tx.toFixed(1) + ', 0)');
    flowFill.setAttribute('width', String(Math.round(125 + moveP * 883)));
  });
}

/* ============================================================================
   SCENE B08 (Slot 7: 105..119.5s | Timeline 102.90s – 108.05s · dur = 5.15s)
   EXACT VO:
   - 0.28..1.65s: "Misalnya(0.28s), menemukan bahwa sistem(1.17s) lama(1.54s)"
   - 1.83..2.75s: "ternyata tidak(2.26s) mendukung(2.57s)"
   - 3.11..3.90s: "integrasi(3.11s) WhatsApp.(3.65s)"
   + Karakter tech_youth menggenggam Smartphone DI ATAS Layer Tangan Kanan!
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b08_office_whatsapp_preference', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  // Kiri (0.25s..2.60s): Mesin/Server Sistem Lama Tidak Mendukung Soket
  const oldSysCard = G({ transform: 'translate(505, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -185, 570, 360, WHITE, 28, oldSysCard, { stroke: SLATE, 'stroke-width': 3.5 });

  const srvBox = G({}, oldSysCard);
  R(-155, -108, 310, 145, SLATE, 20, srvBox, { stroke: NAVY, 'stroke-width': 3.5 });
  R(-120, -78, 160, 22, NAVY_DEEP, 6, srvBox);
  R(-120, -40, 160, 22, NAVY_DEEP, 6, srvBox);
  CI(85, -67, 9, CORAL_ALERT, srvBox);
  CI(85, -29, 9, GOLD_ACCENT, srvBox);
  TX(0, 14, 'Sistem Lama', 22, WHITE, srvBox, { weight: 600 });

  // Tanda Silang "Tidak Mendukung" tepat saat "tidak(2.26s) mendukung(2.57s)"
  const noSupBadge = G({}, oldSysCard);
  R(-205, 68, 410, 62, '#FFF1F3', 31, noSupBadge, { stroke: CORAL_ALERT, 'stroke-width': 3 });
  drawAnimCross(noSupBadge, -145, 99, B + 2.20, 24, CORAL_ALERT);
  TX(18, 107, 'Tidak Mendukung', 22, NAVY, noSupBadge, { weight: 600 });

  // Kanan (3.00s): Pesawat Jet Pesan Instan & Integrasi WhatsApp ("integrasi(3.11s) WhatsApp(3.65s)")
  const waCard = G({ transform: 'translate(1415, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -185, 570, 360, NAVY, 28, waCard, { stroke: '#2ECC8F', 'stroke-width': 4 });

  const jetWrap = G({}, waCard);
  const jetInner = G({ transform: 'translate(10, -35)' }, jetWrap);
  LN('M -215 12 L -115 12', '#2ECC8F', 6, jetInner, { 'stroke-dasharray': '16 10' });
  PA('M -95 8 L 155 -52 L 42 54 L -12 20 Z', '#2ECC8F', jetInner, { stroke: WHITE, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  PA('M -12 20 L 155 -52 L 10 34 Z', '#1FA874', jetInner);
  whatsappIcon(jetInner, 28, -4, 0.84);

  const waLbl = G({}, waCard);
  pill(waLbl, 0, 98, 285, 42, 'Integrasi WhatsApp', 16, '#2ECC8F', WHITE, B + 3.08);

  // Karakter Pelanggan di tengah menggenggam smartphone (layer smartphone di atas tangan kanan!)
  mkScene01PersonaCustomer(s.hero, 960, 815, 0.92, 'tech_youth', 1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(srvBox, t, B + 0.35, 0.45);
    revealOneByOne(noSupBadge, t, B + 2.10, 0.35);
    revealOneByOne(waCard, t, B + 2.95, 0.65);

    const glideX = 10 + Math.sin((t - B) * 2.4) * 12;
    const glideY = -35 + Math.cos((t - B) * 2.4) * 5;
    jetInner.setAttribute('transform', 'translate(' + glideX.toFixed(1) + ',' + glideY.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B09 (Slot 8: 120..134.5s | Timeline 108.05s – 113.15s · dur = 5.10s)
   EXACT VO:
   - 0.30..2.67s: "Lemahnya(0.30s) penggalian(0.69s) kebutuhan(1.31s) di tahap(2.05s) awal ini(2.67s)"
   - 2.89..4.60s: "adalah salah satu(3.30s) penyebab(4.02s) utama(4.46s)"
   METAFORA: Pondasi Tebing Awal yang Retak/Dangkal -> Jembatan Solusi Terputus (! Penyebab Utama)
============================================================================ */
{
  const B = 120.0;
  const s = createStage('b09_office_gap_bridge', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  // Kiri (0.20s): Pondasi Tahap Awal yang Retak ("Lemahnya penggalian kebutuhan di tahap awal ini")
  const cliffL = G({ transform: 'translate(510, 420)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -165, 570, 320, WHITE, 28, cliffL, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  const baseBlock = G({}, cliffL);
  R(-185, -68, 370, 108, SLATE_LIGHT, 16, baseBlock, { stroke: NAVY, 'stroke-width': 3 });
  // Garis retakan merah di pondasi tahap awal
  PA('M -25 -68 L 5 -22 L -18 8 L 14 40', 'none', baseBlock, { stroke: CORAL_ALERT, 'stroke-width': 5, 'stroke-linejoin': 'round' });
  const weakLbl = G({}, cliffL);
  drawAnimCross(weakLbl, -152, 92, B + 1.15, 24, CORAL_ALERT);
  TX(18, 100, 'Penggalian Awal Lemah', 21, NAVY, weakLbl, { weight: 600 });
  pill(cliffL, 0, -194, 245, 38, 'Pondasi Tahap Awal', 15, NAVY, WHITE, B + 0.28);

  // Kanan (2.90s): Peringatan Penyebab Utama Kegagalan ("adalah salah satu penyebab utama")
  const causeR = G({ transform: 'translate(1410, 420)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -165, 570, 320, NAVY, 28, causeR, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const warnTri = G({}, causeR);
  CI(0, -32, 62, 'rgba(255,213,107,0.18)', warnTri, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  PA('M 0 -76 L 44 -2 L -44 -2 Z', GOLD_ACCENT, warnTri, { stroke: NAVY, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  TX(0, -14, '!', 36, NAVY, warnTri, { weight: 700 });
  const causeLbl = G({}, causeR);
  TX(0, 92, 'Penyebab Utama Gagal', 23, GOLD_ACCENT, causeLbl, { weight: 600 });

  mkChar(s.hero, 960, 812, 0.80, 'raka', 1, 'worried', 'sad');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(cliffL, t, B + 0.18, 0.95);
    revealOneByOne(causeR, t, B + 2.88, 0.85);
  });
}

/* ============================================================================
   SCENE B10 (Slot 9: 135..149.5s | Timeline 113.15s – 119.52s · dur = 6.37s)
   EXACT VO (URUTAN KATA 100% PRESISI!):
   - 0.05..2.80s: "sebuah solusi CRM(0.51s) tidak memberikan(1.13s) nilai(1.71s) bisnis(1.93s) yang diharapkan,(2.43s)"
   - 3.59..5.60s: "meskipun(3.59s) secara teknis(4.07s) implementasinya(4.39s) berhasil.(5.37s)"
   METAFORA SEDERHANA & SIMETRIS:
   1. Kiri (0.20s): Permata Nilai Kosong & Panah Turun (✕ Minim Nilai Bisnis)
   2. Tengah (3.20s): Badge ≠
   3. Kanan (3.60s): Roda Gigi Mesin Berputar Mulus (☑ Teknis Berhasil)
============================================================================ */
{
  const B = 135.0;
  const s = setupStockStage(
    'b10_stock_omnichannel_platform',
    B, B + 14.5,
    'assets/stock/stock_04_a.jpg',
    'assets/stock/stock_04_b.jpg'
  );

  const b10Stage = G({ filter: 'url(#propRimShadow)' }, s.ui);

  // 1. Kartu Kiri (x=615 — Muncul PERTAMA saat "tidak memberikan nilai bisnis yang diharapkan"!)
  const valCard = G({ transform: 'translate(615, 450)' }, b10Stage);
  R(-215, -135, 430, 270, 'rgba(20, 27, 61, 0.94)', 26, valCard, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  const gemG = G({ transform: 'translate(-18, -24)' }, valCard);
  PA('M -44 -14 L -22 -42 L 22 -42 L 44 -14 L 0 38 Z', 'rgba(150, 151, 153, 0.25)', gemG, {
    stroke: SLATE_LIGHT,
    'stroke-width': 3,
    'stroke-dasharray': '7 5'
  });
  LN('M 56 -34 L 56 26', CORAL_ALERT, 6, gemG);
  PA('M 42 12 L 56 30 L 70 12', 'none', gemG, { stroke: CORAL_ALERT, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const valLbl = G({}, valCard);
  drawAnimCross(valLbl, -124, 82, B + 1.55, 24, CORAL_ALERT);
  TX(16, 90, 'Minim Nilai Bisnis', 22, WHITE, valLbl, { weight: 600 });

  // 2. Konektor Tengah (x=960 — Muncul saat transisi "meskipun...")
  const neqBadge = G({ transform: 'translate(960, 450)' }, b10Stage);
  CI(0, 0, 42, NAVY, neqBadge, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  LN('M -16 -8 L 16 -8 M -16 8 L 16 8', WHITE, 5, neqBadge);
  LN('M -14 18 L 14 -18', CORAL_ALERT, 5, neqBadge);

  // 3. Kartu Kanan (x=1305 — Muncul KEDUA tepat saat "meskipun secara teknis implementasinya berhasil"!)
  const techCard = G({ transform: 'translate(1305, 450)' }, b10Stage);
  R(-215, -135, 430, 270, 'rgba(253, 254, 254, 0.96)', 26, techCard, { stroke: TEAL, 'stroke-width': 3.5 });
  const gearWrap = G({ transform: 'translate(0, -24)' }, techCard);
  const gearSpin = G({}, gearWrap);
  for (let k = 0; k < 8; k++) {
    R(-11, -56, 22, 18, TEAL, 4, gearSpin, { transform: 'rotate(' + (k * 45) + ')' });
  }
  CI(0, 0, 42, TEAL, gearSpin);
  CI(0, 0, 18, WHITE, gearSpin, { stroke: NAVY, 'stroke-width': 4 });
  const techLbl = G({}, techCard);
  drawAnimCheckbox(techLbl, -116, 82, B + 4.85, 25, TEAL, WHITE);
  TX(18, 90, 'Teknis Berhasil', 23, NAVY, techLbl, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(valCard, t, B + 0.25, 0.90);
    revealOneByOne(neqBadge, t, B + 3.20, 0.25);
    revealOneByOne(techCard, t, B + 3.60, 0.85);
    const deg = Math.max(0, t - (B + 3.50)) * 55;
    gearSpin.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B11 (Slot 10: 150..164.5s | Timeline 125.70s – 130.85s · dur = 5.15s)
   EXACT VO:
   "Kebutuhan(0.34s) fungsional(0.34s) menjelaskan(0.95s) fitur(1.72s) atau(2.07s)
    kemampuan(2.35s) yang harus(3.26s) dimiliki(3.61s) solusi,(4.17s)"
   METAFORA: Toples Kaca Besar "Kebutuhan Fungsional" diisi Batu Besar Fitur & Kemampuan!
============================================================================ */
{
  const B = 150.0;
  const s = createStage('b11_office_auto_log_access', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  const jarStage = G({ transform: 'translate(960, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const jarCard = G({}, jarStage);
  R(-350, -190, 700, 365, WHITE, 30, jarCard, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(jarCard, 0, -218, 285, 40, 'Kebutuhan Fungsional', 16, TEAL, WHITE, B + 0.22);

  // Badan Toples Kaca Prioritas
  const jarGlass = G({}, jarStage);
  R(-195, -118, 390, 200, 'rgba(220, 242, 248, 0.68)', 38, jarGlass, { stroke: TEAL, 'stroke-width': 5 });
  PA('M -165 -92 L -165 52', 'none', jarGlass, { stroke: WHITE, 'stroke-width': 6, 'stroke-linecap': 'round' });

  // Batu Besar 1 (1.70s: "fitur")
  const stone1 = G({}, jarStage);
  R(-152, -26, 128, 86, TEAL, 43, stone1, { stroke: WHITE, 'stroke-width': 3 });
  TX(-88, 24, 'Fitur', 20, WHITE, stone1, { weight: 600 });

  // Batu Besar 2 (2.30s: "atau kemampuan") — kapsul batu lebar agar teks 'Kemampuan' punya ruang lega di kiri-kanan
  const stone2 = G({}, jarStage);
  R(-6, -26, 162, 86, NAVY, 43, stone2, { stroke: WHITE, 'stroke-width': 3 });
  TX(75, 23, 'Kemampuan', 18, GOLD_ACCENT, stone2, { weight: 600 });

  // Tutup Toples & Badge Mengunci (3.45s: "yang harus dimiliki solusi")
  const lidG = G({}, jarStage);
  R(-118, -144, 236, 26, NAVY, 10, lidG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  drawAnimCheckbox(lidG, -155, 128, B + 3.65, 25, TEAL, WHITE);
  TX(18, 136, 'Wajib Dimiliki Solusi', 22, NAVY, lidG, { weight: 600 });

  mkChar(s.hero, 235, 810, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1685, 810, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(jarCard, t, B + 0.12, 0.30);
    revealOneByOne(jarGlass, t, B + 0.55, 0.30);
    revealOneByOne(stone1, t, B + 1.68, 0.30);
    revealOneByOne(stone2, t, B + 2.28, 0.30);
    revealOneByOne(lidG, t, B + 3.40, 0.45);
  });
}

/* ============================================================================
   SCENE B12 (Slot 11: 165..179.5s | Timeline 130.85s – 137.35s · dur = 6.50s)
   SCENE SCREENSHOT USER — TIMING DIPASKAN 100% KATA DEMI KATA DENGAN VO!
   EXACT VO:
   - 0.17..2.95s: "misalnya(0.17s) kemampuan(0.33s) mencatat(0.79s) riwayat(1.32s)
                   interaksi(1.78s) lintas(2.37s) channel(2.76s)"
   - 3.31..5.20s: "atau(3.31s) membuat(3.60s) tiket(4.11s) secara(4.51s) otomatis.(4.92s)"
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b12_office_functional_req', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // KARTU KIRI (0.18s .. 3.00s): Buku Jurnal Berpena ("mencatat riwayat interaksi lintas channel")
  const bookCard = G({ transform: 'translate(495, 395)', filter: 'url(#propRimShadow)' }, s.hero);
  const bookBg = G({}, bookCard);
  R(-275, -175, 550, 340, WHITE, 28, bookBg, { stroke: TEAL, 'stroke-width': 3.5 });

  const openBook = G({}, bookCard);
  PA('M -190 -85 Q -95 -105 0 -82 L 0 75 Q -95 55 -190 75 Z', TEAL_PALE, openBook, { stroke: NAVY, 'stroke-width': 3 });
  PA('M 0 -82 Q 95 -105 190 -85 L 190 75 Q 95 55 0 75 Z', WHITE, openBook, { stroke: NAVY, 'stroke-width': 3 });

  // 3 Catatan Lintas Channel terisi berurutan saat "mencatat(0.79s) riwayat(1.32s) interaksi lintas channel(2.37s)"
  const chRow1 = G({}, bookCard);
  CI(-145, -42, 11, '#2ECC8F', chRow1);
  LN('M -120 -42 L -35 -42', TEAL, 6, chRow1);

  const chRow2 = G({}, bookCard);
  CI(-145, -4, 11, NAVY, chRow2);
  LN('M -120 -4 L -35 -4', NAVY, 6, chRow2);

  const chRow3 = G({}, bookCard);
  CI(45, -42, 11, TEAL, chRow3);
  LN('M 70 -42 L 150 -42', TEAL, 6, chRow3);
  drawAnimClockIcon(chRow3, 95, 20, B + 1.50, 22, TEAL);

  const penWrap = G({}, bookCard);
  const penInner = G({ transform: 'translate(85, -45) rotate(-32)' }, penWrap);
  R(-8, -58, 16, 56, NAVY, 4, penInner, { stroke: GOLD_ACCENT, 'stroke-width': 2 });
  PA('M -8 -2 L 8 -2 L 0 18 Z', GOLD_ACCENT, penInner);

  const bookLbl = G({}, bookCard);
  drawAnimCheckbox(bookLbl, -152, 122, B + 2.10, 25, TEAL, WHITE);
  TX(18, 130, 'Catat Lintas Kanal', 22, NAVY, bookLbl, { weight: 600 });

  // KARTU KANAN (BARU MUNCUL TEPAT DI 3.32s SAAT KATA "atau membuat tiket secara otomatis"!)
  const ticketCard = G({ transform: 'translate(1425, 395)', filter: 'url(#propRimShadow)' }, s.hero);
  const ticketBg = G({}, ticketCard);
  R(-275, -175, 550, 340, NAVY, 28, ticketBg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });

  // Mesin Pembuat Tiket Otomatis
  const machineG = G({}, ticketCard);
  R(-135, -108, 270, 74, '#1E7A85', 16, machineG, { stroke: WHITE, 'stroke-width': 3 });
  R(-95, -52, 190, 12, NAVY_DEEP, 6, machineG);
  CI(-95, -75, 8, '#2ECC8F', machineG);
  CI(-70, -75, 8, GOLD_ACCENT, machineG);

  // Kertas Tiket Emas keluar otomatis saat "tiket(4.11s) secara otomatis(4.92s)"
  const ticketOutWrap = G({}, ticketCard);
  const ticketOut = G({ transform: 'translate(0, -10)' }, ticketOutWrap);
  R(-82, -24, 164, 92, GOLD_ACCENT, 14, ticketOut, { stroke: WHITE, 'stroke-width': 3 });
  LN('M -52 2 L 52 2 M -52 24 L 25 24', NAVY, 5, ticketOut);
  TX(0, -4, 'TIKET #01', 16, NAVY, ticketOut, { weight: 700 });

  const ticketLbl = G({}, ticketCard);
  drawAnimCheckbox(ticketLbl, -135, 122, B + 4.80, 25, TEAL, WHITE);
  TX(18, 130, 'Tiket Otomatis', 23, WHITE, ticketLbl, { weight: 600 });

  const rakaB12 = mkChar(s.hero, 960, 812, 0.80, 'raka', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    // Kartu Kiri muncul & menulis pada 0.15s .. 2.40s
    revealOneByOne(bookBg, t, B + 0.15, 0.20);
    revealOneByOne(openBook, t, B + 0.35, 0.25);
    revealOneByOne(penWrap, t, B + 0.65, 0.20);
    revealOneByOne(chRow1, t, B + 0.80, 0.20);
    revealOneByOne(chRow2, t, B + 1.35, 0.20);
    revealOneByOne(chRow3, t, B + 1.80, 0.22);
    revealOneByOne(bookLbl, t, B + 2.05, 0.18);

    const wx = 85 + Math.sin((t - B) * 5.2) * 26;
    const wy = -45 + Math.cos((t - B) * 2.6) * 7;
    penInner.setAttribute('transform', 'translate(' + wx.toFixed(1) + ',' + wy.toFixed(1) + ') rotate(-32)');

    // Kartu Kanan 100% TERSEMBUNYI sebelum 3.32s ("atau membuat tiket secara otomatis")!
    revealOneByOne(ticketBg, t, B + 3.32, 0.22);
    revealOneByOne(machineG, t, B + 3.55, 0.25);
    revealOneByOne(ticketOutWrap, t, B + 3.95, 0.25);
    revealOneByOne(ticketLbl, t, B + 4.65, 0.25);

    const slideY = -28 + easeOutBack(clamp01((t - (B + 3.95)) / 0.65)) * 34;
    ticketOut.setAttribute('transform', 'translate(0,' + slideY.toFixed(1) + ')');

    // Raka menunjuk kiri saat Kartu Kiri dibahas, lalu berbalik menunjuk kanan tepat di 3.30s!
    if (t < B + 3.25) {
      poseChar(rakaB12, t, 'presentLeft', 'happy', 0);
    } else {
      blendCharPose(rakaB12, t, 'presentLeft', 'presentRight', B + 3.25, 0.50, 'happy', 0);
    }
  });
}

/* ============================================================================
   SCENE B13 (Slot 12: 180..194.5s | Timeline 137.35s – 142.05s · dur = 4.70s)
   EXACT VO:
   "Kebutuhan(0.11s) non-fungsional(0.11s) menjelaskan(0.95s) kualitas(1.76s)
    dan batasan(2.64s) operasional(3.09s) solusi,(3.91s)"
   METAFORA POHON CRM: Akar Non-Fungsional (0.15s) -> Batang Kualitas (1.75s) -> Tajuk Operasional (2.95s)
============================================================================ */
{
  const B = 180.0;
  const s = setupStockStage(
    'b13_stock_nonfunctional_ops',
    B, B + 14.5,
    'assets/stock/stock_05_a.jpg',
    'assets/stock/stock_05_b.jpg'
  );

  const treeCard = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);
  const bgG = G({}, treeCard);
  R(-480, -245, 960, 480, 'rgba(20, 27, 61, 0.90)', 30, bgG, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  R(-476, 75, 952, 156, 'rgba(39, 150, 163, 0.20)', 24, bgG);
  LN('M -445 75 L 445 75', GOLD_ACCENT, 4, bgG);

  // 1. Akar Pohon (0.15s: "Kebutuhan non-fungsional")
  const rootsG = G({}, treeCard);
  PA('M 0 75 C -35 125 -115 155 -210 185', 'none', rootsG, { stroke: GOLD_ACCENT, 'stroke-width': 10, 'stroke-linecap': 'round' });
  PA('M 0 75 C -15 135 -45 178 -85 205', 'none', rootsG, { stroke: TEAL_LIGHT, 'stroke-width': 8, 'stroke-linecap': 'round' });
  PA('M 0 75 C 18 135 55 178 95 205', 'none', rootsG, { stroke: TEAL_LIGHT, 'stroke-width': 8, 'stroke-linecap': 'round' });
  PA('M 0 75 C 40 125 120 155 215 185', 'none', rootsG, { stroke: GOLD_ACCENT, 'stroke-width': 10, 'stroke-linecap': 'round' });
  pill(rootsG, 0, 158, 325, 40, 'Akar: Non-Fungsional', 16, TEAL, WHITE, B + 0.25);

  // 2. Batang Kokoh (1.70s: "kualitas...")
  const trunkG = G({}, treeCard);
  PA('M -38 75 C -32 10 -26 -35 -24 -75 L 24 -75 C 26 -35 32 10 38 75 Z', '#D9A76C', trunkG, { stroke: WHITE, 'stroke-width': 2.5 });
  pill(trunkG, 235, 8, 255, 38, 'Kualitas Sistem', 15, WHITE, NAVY, B + 1.75);

  // 3. Tajuk Daun & Buah (2.85s: "...dan batasan operasional solusi")
  const crownG = G({}, treeCard);
  CI(-78, -118, 62, '#1E7A85', crownG);
  CI(78, -118, 62, '#1E7A85', crownG);
  CI(0, -148, 78, TEAL, crownG, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  CI(-45, -142, 12, GOLD_ACCENT, crownG);
  CI(42, -132, 12, GOLD_ACCENT, crownG);
  CI(5, -172, 12, GOLD_ACCENT, crownG);
  pill(crownG, -245, -145, 265, 38, 'Batasan Operasional', 15, NAVY, TEAL_LIGHT, B + 2.95);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(bgG, t, B + 0.08, 0.20);
    revealOneByOne(rootsG, t, B + 0.18, 0.35);
    revealOneByOne(trunkG, t, B + 1.65, 0.25);
    revealOneByOne(crownG, t, B + 2.55, 0.25);
  });
}

/* ============================================================================
   SCENE B14 (Slot 13: 195..209.5s | Timeline 142.05s – 150.82s · dur = 8.77s)
   EXACT VO (4 CONTOH NON-FUNGSIONAL MUNCUL TEPAT SESUAI URUTAN & DETIK VO!):
   1. 0.46..2.67s: "misalnya skalabilitas(0.46s) untuk melayani ribuan(2.25s) pengguna,(2.67s)"
   2. 3.40..4.02s: "kemudahan(3.40s) pemeliharaan,(4.02s)"
   3. 5.00..5.57s: "keamanan(5.00s) data,(5.57s)"
   4. 6.42..7.35s: "atau kecepatan(6.42s) respon(6.92s) sistem.(7.35s)"
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b14_office_four_nonfunctional', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'it_architecture_lab');

  const guards = [
    { x: 465,  y: 285, t0: B + 0.30, title: 'Skalabilitas Pengguna', col: TEAL, kind: 'scale' },
    { x: 1455, y: 285, t0: B + 3.35, title: 'Mudah Dipelihara',      col: NAVY, kind: 'wrench' },
    { x: 465,  y: 515, t0: B + 4.95, title: 'Keamanan Data',         col: NAVY, kind: 'castle' },
    { x: 1455, y: 515, t0: B + 6.35, title: 'Respon Cepat',          col: TEAL, kind: 'bolt' }
  ];

  let speedPtr = null;
  const guardCards = [];

  guards.forEach((gItem) => {
    const card = G({ transform: 'translate(' + gItem.x + ',' + gItem.y + ')', filter: 'url(#propRimShadow)' }, s.hero);
    R(-265, -88, 530, 176, WHITE, 26, card, { stroke: gItem.col, 'stroke-width': 3.5 });

    const iconBox = G({}, card);
    R(-240, -64, 128, 128, gItem.col, 22, iconBox);

    if (gItem.kind === 'scale') {
      // 3 Siluet Pengguna & Panah Ekspansi Skalabilitas
      CI(-198, -8, 12, WHITE, iconBox);
      PA('M -216 26 C -216 8 -180 8 -180 26 Z', WHITE, iconBox);
      CI(-154, -8, 12, TEAL_LIGHT, iconBox);
      PA('M -172 26 C -172 8 -136 8 -136 26 Z', TEAL_LIGHT, iconBox);
      CI(-176, -22, 14, GOLD_ACCENT, iconBox);
      PA('M -198 18 C -198 -4 -154 -4 -154 18 Z', GOLD_ACCENT, iconBox);
    } else if (gItem.kind === 'wrench') {
      // Roda Gigi & Kunci Pemeliharaan Mudah
      CI(-176, 0, 32, 'none', iconBox, { stroke: TEAL_LIGHT, 'stroke-width': 7, 'stroke-dasharray': '14 8' });
      CI(-176, 0, 14, GOLD_ACCENT, iconBox);
    } else if (gItem.kind === 'castle') {
      // Benteng Kastil & Perisai Keamanan Data
      PA('M -208 -38 L -196 -38 L -196 -26 L -182 -26 L -182 -38 L -170 -38 L -170 -26 L -156 -26 L -156 -38 L -144 -38 L -144 38 L -208 38 Z', TEAL_LIGHT, iconBox);
      PA('M -176 -12 L -156 -4 L -156 16 C -156 30 -176 40 -176 40 C -176 40 -196 30 -196 16 L -196 -4 Z', GOLD_ACCENT, iconBox);
    } else {
      // Speedometer Kecepatan Respon Sistem
      PA('M -216 24 A 40 40 0 1 1 -136 24', 'none', iconBox, { stroke: WHITE, 'stroke-width': 6 });
      speedPtr = LN('M -176 20 L -148 -14', GOLD_ACCENT, 6, iconBox);
      CI(-176, 20, 8, WHITE, iconBox);
    }

    const txtG = G({}, card);
    TXS(-90, 9, gItem.title, 23, NAVY, txtG, { weight: 600 });
    drawAnimCheckbox(txtG, 215, 0, gItem.t0 + 0.55, 25, gItem.col, WHITE);
    guardCards.push({ card, t0: gItem.t0 });
  });

  mkChar(s.hero, 960, 810, 0.84, 'raka', 1, 'pointR', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    guardCards.forEach((gc) => revealOneByOne(gc.card, t, gc.t0, 0.50));
    if (speedPtr) {
      const sp = easeOutBack(clamp01((t - (B + 6.55)) / 0.80));
      const ang = -72 + sp * 96;
      speedPtr.setAttribute('transform', 'translate(-176,20) rotate(' + ang.toFixed(1) + ') translate(176,-20)');
    }
  });
}

/* ============================================================================
   SCENE B15 (Slot 14: 210..224.5s | Timeline 153.75s – 164.80s · dur = 11.05s)
   EXACT VO:
   - 0.00..1.40s: "Kualitas sistem(0.26s) dan kualitas informasi(1.14s)"
   - 1.93..3.45s: "memberikan pengaruh(2.43s) yang setara(3.23s)"
   - 3.63..5.00s: "terhadap kepuasan(4.16s) pengguna(4.73s)"
   - 5.37..7.40s: "dibandingkan kelengkapan(6.13s) fitur(6.82s) semata,(7.31s)"
   - 7.63..10.30s: "sehingga tidak boleh diabaikan(8.75s) dalam perumusan kebutuhan.(10.20s)"
============================================================================ */
{
  const B = 210.0;
  const s = createStage('b15_office_balance_scale', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  const scaleWorld = G({}, s.hero);
  const pedestalG = G({}, scaleWorld);
  R(825, 635, 270, 28, NAVY, 10, pedestalG);
  R(870, 608, 180, 27, TEAL, 8, pedestalG);
  PA('M 942 215 L 978 215 L 996 608 L 924 608 Z', NAVY, pedestalG);

  const beamWrap = G({}, scaleWorld);
  const beamGroup = G({ transform: 'translate(960, 215)' }, beamWrap);
  const beamBarG = G({}, beamGroup);
  R(-580, -10, 1160, 20, TEAL, 10, beamBarG, { stroke: NAVY, 'stroke-width': 3 });
  CI(0, 0, 32, GOLD_ACCENT, beamBarG, { stroke: NAVY, 'stroke-width': 4 });

  // Piringan Kiri (0.25s: "Kualitas sistem dan kualitas informasi")
  const panLGroup = G({}, beamGroup);
  LN('M -485 10 L -565 118 M -485 10 L -405 118', NAVY, 4, panLGroup);
  const panL = G({ transform: 'translate(-485, 195)', filter: 'url(#propRimShadow)' }, panLGroup);
  R(-225, -82, 450, 164, WHITE, 24, panL, { stroke: NAVY, 'stroke-width': 3.5 });
  PA('M 0 -54 L 36 -38 L 36 -4 C 36 18 0 32 0 32 C 0 32 -36 18 -36 -4 L -36 -38 Z', NAVY, panL);
  PA('M -4 -36 L -14 -10 L 2 -10 L -6 14 L 16 -14 L 0 -14 Z', GOLD_ACCENT, panL);
  TX(0, 62, 'Kualitas Sistem & Info', 22, NAVY, panL, { weight: 600 });

  // Badge Poros Tengah (4.05s: "terhadap kepuasan pengguna")
  const eqBadge = G({ transform: 'translate(960, 435)', filter: 'url(#propRimShadow)' }, scaleWorld);
  R(-185, -76, 370, 152, NAVY, 26, eqBadge, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  drawAnimCheckbox(eqBadge, -132, 0, B + 8.55, 26, TEAL, WHITE);
  TX(18, 9, 'Kepuasan Pengguna', 21, WHITE, eqBadge, { weight: 600 });

  // Piringan Kanan (5.95s: "dibandingkan kelengkapan fitur semata")
  const panRGroup = G({}, beamGroup);
  LN('M 485 10 L 405 118 M 485 10 L 565 118', NAVY, 4, panRGroup);
  const panR = G({ transform: 'translate(485, 195)', filter: 'url(#propRimShadow)' }, panRGroup);
  R(-225, -82, 450, 164, WHITE, 24, panR, { stroke: TEAL, 'stroke-width': 3.5 });
  PA('M -45 -25 L -22 -52 L 22 -52 L 45 -25 L 0 22 Z', TEAL, panR, { stroke: NAVY, 'stroke-width': 2.5 });
  TX(0, 62, 'Kelengkapan Fitur', 23, TEAL, panR, { weight: 600 });

  mkChar(s.hero, 145, 810, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1775, 810, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(pedestalG, t, B + 0.10, 0.25);
    revealOneByOne(beamBarG, t, B + 0.20, 0.25);
    revealOneByOne(panLGroup, t, B + 0.35, 0.45);
    revealOneByOne(eqBadge, t, B + 4.05, 0.45);
    revealOneByOne(panRGroup, t, B + 5.95, 0.45);

    const lt = Math.max(0, t - (B + 2.2));
    const tilt = Math.sin(lt * 3.0) * Math.exp(-lt * 0.65) * 6.0;
    beamGroup.setAttribute('transform', 'translate(960, 215) rotate(' + tilt.toFixed(2) + ')');
  });
}

/* ============================================================================
   SCENE B16 (Slot 15: 225..239.5s | Timeline 164.80s – 171.47s · dur = 6.67s)
   EXACT VO:
   - 0.80..2.20s: "Requirement(0.80s) solusi(1.07s) CRM(1.49s) yang solid(2.05s)"
   - 2.46..3.80s: "lahir(2.46s) dari penerjemahan(3.20s)"
   - 4.18..5.80s: "data(4.18s) pelanggan(4.51s) yang tervalidasi(5.57s)"
   METAFORA PENDAKIAN GUNUNG: Puncak Bendera "Requirement CRM Solid" + Pos Lereng & Kaki Gunung!
============================================================================ */
{
  const B = 225.0;
  const s = setupStockStage(
    'b16_stock_executive_blueprint',
    B, B + 14.5,
    'assets/stock/stock_06_a.jpg',
    'assets/stock/stock_06_b.jpg'
  );

  const climbStage = G({ transform: 'translate(960, 465)', filter: 'url(#propRimShadow)' }, s.ui);

  const mtnBase = G({}, climbStage);
  PA('M -680 230 L -360 45 L -125 88 L 125 -78 L 255 -32 L 435 -215 L 690 230 Z', 'rgba(20, 27, 61, 0.90)', mtnBase, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5,
    'stroke-linejoin': 'round'
  });
  PA('M 435 -215 L 355 -112 L 405 -95 L 435 -125 L 470 -92 L 515 -112 Z', WHITE, mtnBase);
  PA('M -490 185 Q -320 65 -90 42 Q 115 -78 245 -35 Q 345 -135 430 -210', 'none', mtnBase, {
    stroke: GOLD_ACCENT,
    'stroke-width': 5,
    'stroke-dasharray': '14 10'
  });

  // 1. Puncak Gunung (0.80s: "Requirement solusi CRM yang solid")
  const summitG = G({ transform: 'translate(435, -215)' }, climbStage);
  LN('M 0 0 L 0 -108', WHITE, 6, summitG);
  const flagCloth = PA('M 0 -104 Q 55 -118 110 -98 Q 165 -80 218 -96 L 218 -42 Q 162 -26 110 -44 Q 55 -62 0 -48 Z', TEAL, summitG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3
  });
  TX(110, -67, 'Requirement Solid', 18, WHITE, summitG, { weight: 600 });
  drawAnimCheckbox(summitG, -34, -22, B + 1.85, 26, TEAL, WHITE);

  // 2. Pos Lereng Tengah (3.00s: "lahir dari penerjemahan")
  const campMid = G({ transform: 'translate(45, -35)' }, climbStage);
  CI(0, 0, 26, TEAL, campMid, { stroke: WHITE, 'stroke-width': 3 });
  TX(0, 7, '02', 18, WHITE, campMid, { weight: 600 });
  pill(campMid, 0, 52, 235, 36, 'Penerjemahan Data', 15, WHITE, NAVY, B + 3.10);

  // 3. Pos Kaki Gunung (4.20s: "data pelanggan yang tervalidasi")
  const campBase = G({ transform: 'translate(-415, 125)' }, climbStage);
  CI(0, 0, 26, NAVY, campBase, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  TX(0, 7, '01', 18, WHITE, campBase, { weight: 600 });
  pill(campBase, 0, 52, 225, 36, 'Data Tervalidasi', 15, TEAL, WHITE, B + 4.35);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(mtnBase, t, B + 0.18, 0.35);
    revealOneByOne(summitG, t, B + 0.80, 0.45);
    revealOneByOne(campMid, t, B + 3.00, 0.40);
    revealOneByOne(campBase, t, B + 4.25, 0.45);

    const wave = Math.sin((t - B) * 5.0) * 7;
    flagCloth.setAttribute(
      'd',
      'M 0 -104 Q 55 ' + (-116 + wave).toFixed(1) + ' 110 -98 Q 165 ' + (-82 - wave).toFixed(1) + ' 218 -96 L 218 -42 Q 162 ' + (-28 - wave).toFixed(1) + ' 110 -44 Q 55 ' + (-60 + wave).toFixed(1) + ' 0 -48 Z'
    );
  });
}

/* ============================================================================
   SCENE B03B (Slot 16: 240..254.5s | Timeline 39.95s – 48.65s [00:40 – 00:50] · dur = 8.70s)
   EXACT VO:
   - 0.31..2.50s: "Sementara hasil customer journey(0.63..1.20s) dan voice of customer(1.91..2.42s)"
   - 3.08..4.60s: "menunjukkan titik-titik(3.79s) di mana"
   - 4.92..7.80s: "solusi(4.92s) perlu memberikan dukungan(6.45s) paling(7.08s) besar.(7.52s)"
============================================================================ */
{
  const B = 240.0;
  const s = createStage('b03b_story_journey_voc_support', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // Babak 1 (Kiri): Customer Journey (0.55s) + Voice of Customer Megafon (1.85s)
  const act1 = G({ transform: 'translate(395, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const act1Bg = G({}, act1);
  R(-225, -165, 450, 310, WHITE, 26, act1Bg, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(act1Bg, 0, -192, 285, 38, 'Perjalanan & Suara', 15, NAVY, TEAL_LIGHT, B + 0.50);

  const pathStepG = G({}, act1);
  PA('M -155 -45 Q -75 -85 0 -45 T 155 -45', 'none', pathStepG, { stroke: TEAL, 'stroke-width': 6, 'stroke-dasharray': '10 8' });
  CI(-155, -45, 20, TEAL, pathStepG);
  CI(0, -45, 20, TEAL, pathStepG);
  pinIcon(pathStepG, 155, -45, 0.56, NAVY);

  const vocSpeech = G({}, act1);
  R(-185, 16, 370, 86, NAVY, 20, vocSpeech, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  megaphoneIcon(vocSpeech, -125, 58, 0.72, TEAL_LIGHT, GOLD_ACCENT);
  TX(26, 66, '"Butuh Bantuan!"', 20, WHITE, vocSpeech, { weight: 600 });

  // Babak 2 (Tengah — 3.25s: "menunjukkan titik-titik...")
  const act2 = G({ transform: 'translate(960, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -165, 430, 310, NAVY, 26, act2, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const chasmG = G({}, act2);
  PA('M -185 85 L -185 -15 L -62 -15 L -32 85 Z', SLATE, chasmG);
  PA('M 32 85 L 62 -15 L 185 -15 L 185 85 Z', SLATE, chasmG);
  const beaconPulse = CI(0, -58, 44, 'rgba(255,213,107,0.22)', chasmG, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  PA('M 0 -92 L 32 -34 L -32 -34 Z', GOLD_ACCENT, chasmG, { stroke: NAVY, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  TX(0, -44, '!', 28, NAVY, chasmG, { weight: 700 });
  const chasmLbl = G({}, act2);
  TX(0, 118, 'Titik Kritis', 23, GOLD_ACCENT, chasmLbl, { weight: 600 });
  pill(act2, 0, -192, 255, 38, 'Celah Hambatan', 15, TEAL, WHITE, B + 3.45);

  // Babak 3 (Kanan — 5.00s: "solusi perlu memberikan dukungan paling besar")
  const act3 = G({ transform: 'translate(1525, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const act3Bg = G({}, act3);
  R(-225, -165, 450, 310, WHITE, 26, act3Bg, { stroke: NAVY, 'stroke-width': 3.5 });
  pill(act3Bg, 0, -192, 275, 38, 'Penopang Solusi CRM', 15, TEAL, WHITE, B + 5.10);

  const supportBridge = G({}, act3);
  R(-175, 28, 350, 26, NAVY, 10, supportBridge, { stroke: TEAL, 'stroke-width': 3 });
  PA('M -145 54 L -115 92 M 145 54 L 115 92', 'none', supportBridge, { stroke: TEAL, 'stroke-width': 7, 'stroke-linecap': 'round' });

  const umbrellaG = G({}, act3);
  PA('M -115 -38 A 115 95 0 0 1 115 -38 Z', TEAL, umbrellaG, { stroke: NAVY, 'stroke-width': 3 });
  LN('M 0 -38 L 0 36', NAVY, 6, umbrellaG);

  const supLbl = G({}, act3);
  drawAnimCheckbox(supLbl, -138, 106, B + 6.50, 25, TEAL, WHITE);
  TX(18, 114, 'Dukungan Besar', 22, NAVY, supLbl, { weight: 600 });

  const rakaB03B = mkChar(s.hero, 130, 812, 0.80, 'raka', 1, 'pointR', 'happy');
  const custB03B = mkScene01PersonaCustomer(s.hero, 675, 815, 0.76, 'housewife', -1);
  const nadiaB03B = mkChar(s.hero, 1790, 812, 0.78, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    const wR = smoothWalkStep(t, B, 1.05);
    setCharPosAndOpacity(rakaB03B, lerp(60, 130, wR.posU), 812, 1);
    poseChar(rakaB03B, t, 'presentRight', 'happy', wR.walkEnv);

    const wC = smoothWalkStep(t, B + 0.2, 1.10);
    setCharPosAndOpacity(custB03B, lerp(735, 675, wC.posU), 815, 1);
    poseChar(custB03B, t, 'idle', 'happy', wC.walkEnv);

    const wN = smoothWalkStep(t, B + 5.0, 1.05);
    setCharPosAndOpacity(nadiaB03B, lerp(1860, 1790, wN.posU), 812, 1);
    blendCharPose(nadiaB03B, t, 'idle', 'presentLeft', B + 5.2, 0.60, 'happy', wN.walkEnv);

    revealOneByOne(act1Bg, t, B + 0.25, 0.30);
    revealOneByOne(pathStepG, t, B + 0.60, 0.45);
    revealOneByOne(vocSpeech, t, B + 1.85, 0.35);

    revealOneByOne(act2, t, B + 3.25, 0.85);

    revealOneByOne(act3Bg, t, B + 4.95, 0.30);
    revealOneByOne(supportBridge, t, B + 5.45, 0.35);
    revealOneByOne(umbrellaG, t, B + 5.95, 0.35);
    revealOneByOne(supLbl, t, B + 6.45, 0.30);

    const pSc = 1 + Math.sin((t - B) * 4.2) * 0.12;
    beaconPulse.setAttribute('r', (44 * pSc).toFixed(1));
  });
}

/* ============================================================================
   CAMERA KEYFRAMES (KEYS) — 1:1 REAL SECONDS (lt = t - st.startT)
   4 Prinsip Kamera Stabil: Less is More, Null Lock POI, Linear Spatial + Easy-Ease,
   Pure Horizontal Truck (Locked Y & Z) & Pure Dolly!
============================================================================ */
const KEYS = {
  b01_office_fit_vs_hype: [
    [0.0, 960, 485, 1.02],
    [2.4, 960, 485, 1.02],
    [3.5, 960, 465, 1.16],
    [4.8, 960, 465, 1.16]
  ],
  b02_stock_data_validation: [
    [0.0, 960, 540, 1.00],
    [5.0, 960, 540, 1.00]
  ],
  b03_office_translation_bridge: [
    [0.0, 450, 480, 1.25],
    [1.9, 450, 480, 1.25],
    [2.7, 960, 480, 1.25],
    [5.4, 960, 480, 1.25],
    [6.2, 1470, 480, 1.25],
    [8.3, 1470, 480, 1.25],
    [9.3, 960, 505, 1.00]
  ],
  b03b_story_journey_voc_support: [
    [0.0, 465, 480, 1.25],
    [2.6, 465, 480, 1.25],
    [3.5, 960, 480, 1.25],
    [4.6, 960, 480, 1.25],
    [5.5, 1455, 480, 1.25],
    [7.6, 1455, 480, 1.25],
    [8.6, 960, 505, 1.00]
  ],
  b04_office_three_techniques: [
    [0.0, 960, 490, 1.02],
    [5.8, 960, 490, 1.02],
    [7.4, 960, 485, 1.06],
    [8.7, 960, 485, 1.06]
  ],
  b05_stock_stakeholder_interview: [
    [0.0, 960, 540, 1.00],
    [12.0, 960, 540, 1.00]
  ],
  b06_office_journey_friction: [
    [0.0, 620, 480, 1.18],
    [4.2, 620, 480, 1.18],
    [5.2, 960, 490, 1.00],
    [7.0, 960, 490, 1.00]
  ],
  b07_stock_process_mapping: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ],
  b08_office_whatsapp_preference: [
    [0.0, 560, 470, 1.20],
    [2.5, 560, 470, 1.20],
    [3.3, 1360, 470, 1.20],
    [4.4, 1360, 470, 1.20],
    [5.1, 960, 495, 1.00]
  ],
  b09_office_gap_bridge: [
    [0.0, 560, 475, 1.18],
    [2.5, 560, 475, 1.18],
    [3.4, 960, 475, 1.00],
    [5.1, 960, 475, 1.00]
  ],
  b10_stock_omnichannel_platform: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ],
  b11_office_auto_log_access: [
    [0.0, 960, 485, 1.02],
    [1.6, 960, 485, 1.02],
    [3.5, 960, 465, 1.16],
    [5.2, 960, 465, 1.16]
  ],
  b12_office_functional_req: [
    [0.0, 520, 465, 1.24],
    [3.1, 520, 465, 1.24],
    [3.9, 1400, 465, 1.24],
    [5.5, 1400, 465, 1.24],
    [6.4, 960, 495, 1.00]
  ],
  b13_stock_nonfunctional_ops: [
    [0.0, 960, 540, 1.00],
    [6.0, 960, 540, 1.00]
  ],
  b14_office_four_nonfunctional: [
    [0.0, 960, 485, 1.00],
    [8.8, 960, 485, 1.06]
  ],
  b15_office_balance_scale: [
    [0.0, 960, 490, 1.00],
    [5.8, 960, 490, 1.00],
    [7.8, 960, 455, 1.20],
    [9.9, 960, 455, 1.20],
    [11.0, 960, 490, 1.00]
  ],
  b16_stock_executive_blueprint: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ]
};
