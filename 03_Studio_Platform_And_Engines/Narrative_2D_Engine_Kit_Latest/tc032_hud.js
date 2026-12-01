/* ============================================================================
   TC-032 LEVEL 3 · "KEBUN HUBUNGAN" — REUSABLE HUD & CONTINUITY MOTIFS
   1. Meteran Hubungan (7 growth stages -3..+3 + U seed with "?")
   2. Pagar Kewenangan (dashed teal #2796A3 + open east gate)
   3. Papan Musim (9-slot corkboard, configurable filled cards)
   4. Kartu 1 Halaman (7-element structured single-page plan)
   5. Kalender Musim Bumper ("Minggu ke-2 · Musim Tanam")
   6. Stepper HUD (top-left x=54, y=44)
   7. Name+Role Capsule (0% stroke, Poppins, 1-3 words)
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const { TC032_PALETTE: P, G, R, CI, EL, PA, LN, TX, TXS, sanText } = T;

  // Individual botanical plant stage for both Meteran HUD and Set C Kebun plots
  function drawMeteranPlant(parent, x, y, sc = 1.0, stage = 0, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    const leafCol = opts.leafCol || '#7BC67E';
    const leafShade = opts.leafShade || '#4F9E59';
    const stemCol = opts.stemCol || '#3A8247';

    // Optional soil mound at base (y=0)
    if (opts.withMound !== false) {
      const mCol = stage === -3 ? '#5E3830' : '#573B2A';
      PA('M -38 4 C -32 -10 -12 -14 0 -14 C 12 -14 32 -10 38 4 Z', mCol, g);
    }

    if (stage === 'U' || stage === 'u') {
      // Buried seed underground cross-section + "?" badge above
      PA('M -30 4 C -24 22 24 22 30 4 Z', '#3E281B', g);
      EL(0, 10, 10, 7, '#F4B942', g);
      EL(-2, 8, 4, 2.5, '#FFE8A3', g);
      // Floating "?" seed indicator
      CI(0, -34, 17, '#15254E', g, { filter: 'url(#propRimShadow)' });
      TX(0, -27, '?', 21, '#F4B942', g, { weight: 600 });
    } else if (stage === -3) {
      // Dry cracked earth + withered dead stalk
      LN('M -18 0 L -8 -5 L 4 1 M 10 -4 L 22 0', '#2E1A16', 2.2, g);
      PA('M -3 -8 C -4 -30 12 -46 22 -42 C 14 -36 4 -24 3 -8 Z', '#8C443B', g);
      PA('M 14 -39 C 24 -38 28 -26 20 -20 C 18 -28 16 -34 14 -39 Z', '#D9534F', g);
      PA('M -2 -26 C -16 -24 -22 -12 -14 -6 C -10 -14 -6 -20 -2 -26 Z', '#A85046', g);
    } else if (stage === -2) {
      // Drooping pale dry stem
      PA('M -3 -8 C -4 -34 6 -52 18 -56 C 10 -46 3 -30 3 -8 Z', '#A6834B', g);
      PA('M 15 -54 C 28 -48 30 -34 18 -32 C 18 -40 16 -48 15 -54 Z', '#C79B4E', g);
      PA('M -2 -32 C -18 -28 -20 -16 -10 -14 C -8 -22 -5 -28 -2 -32 Z', '#B38B4C', g);
    } else if (stage === -1) {
      // Weak tilted small sprout
      PA('M -2 -8 C -3 -26 4 -38 10 -42 C 6 -32 3 -22 3 -8 Z', '#6B995E', g);
      PA('M 8 -40 C 20 -44 26 -32 14 -26 C 11 -32 9 -36 8 -40 Z', '#99B87A', g);
    } else if (stage === 0) {
      // Neutral healthy young sprout breaking soil
      R(-2.5, -38, 5, 32, stemCol, 2.5, g);
      PA('M -2 -34 C -22 -48 -24 -28 -2 -24 Z', leafCol, g);
      PA('M 2 -34 C 22 -48 24 -28 2 -24 Z', leafShade, g);
    } else if (stage === 1) {
      // Growing leafy stem (3 leaves)
      R(-3, -64, 6, 58, stemCol, 3, g);
      PA('M -2 -34 C -28 -48 -28 -24 -2 -20 Z', leafShade, g);
      PA('M 2 -48 C 28 -62 28 -38 2 -34 Z', leafCol, g);
      PA('M 0 -62 C -16 -84 16 -84 0 -62 Z', leafCol, g);
    } else if (stage === 2) {
      // Lush flowering plant (blooms!)
      R(-3.5, -82, 7, 76, stemCol, 3.5, g);
      PA('M -2 -34 C -34 -50 -34 -20 -2 -18 Z', leafShade, g);
      PA('M 2 -48 C 34 -64 34 -34 2 -32 Z', leafCol, g);
      PA('M -2 -64 C -30 -82 -26 -54 -2 -52 Z', leafCol, g);
      // Blossoms (#5CE1E6 & #F4B942 center)
      [[-20, -68], [20, -54], [0, -90]].forEach(([bx, by]) => {
        CI(bx, by, 10, '#5CE1E6', g);
        CI(bx, by, 4.5, '#F4B942', g);
      });
    } else if (stage === 3) {
      // Full thriving tree/bush laden with ripe golden fruit!
      R(-5, -72, 10, 66, '#7A4F2F', 4, g);
      CI(-20, -68, 25, leafShade, g);
      CI(20, -68, 25, leafShade, g);
      CI(0, -90, 31, leafCol, g);
      CI(-12, -84, 22, leafCol, g);
      // Ripe golden fruit
      [[-18, -72], [18, -66], [0, -98], [10, -82], [-8, -60]].forEach(([fx, fy]) => {
        CI(fx, fy, 6.2, '#F4B942', g);
        CI(fx - 1.8, fy - 1.8, 2.0, '#FFF2C2', g);
      });
    }
    return g;
  }

  // HUD Motif 1: Full Meteran Hubungan (8 stages: U, -3..+3)
  function drawMeteranHubungan(parent, x, y, opts = {}) {
    const w = opts.w || 1120;
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const stages = [
      { id: 'U',  lbl: 'U',  sub: 'Belum Kenal', col: '#F4B942', txt: '#0E1329' },
      { id: -3,   lbl: '-3', sub: 'Layu',        col: '#D9534F', txt: '#FFFFFF' },
      { id: -2,   lbl: '-2', sub: 'Menurun',     col: '#D9534F', txt: '#FFFFFF' },
      { id: -1,   lbl: '-1', sub: 'Rapuh',       col: '#E2A44B', txt: '#0E1329' },
      { id: 0,    lbl: '0',  sub: 'Tunas',       col: '#8FA4BC', txt: '#0E1329' },
      { id: 1,    lbl: '+1', sub: 'Tumbuh',      col: '#7BC67E', txt: '#0E1329' },
      { id: 2,    lbl: '+2', sub: 'Berbunga',    col: '#2796A3', txt: '#FFFFFF' },
      { id: 3,    lbl: '+3', sub: 'Berbuah',     col: '#057A7C', txt: '#FFFFFF' }
    ];

    // Continuous soil cross-section strip
    const soilW = w - 80;
    R(-soilW / 2, 0, soilW, 38, '#4A3324', 12, g);
    R(-soilW / 2, 0, soilW, 10, '#6B4935', 5, g);

    // Gradient progression track bar below soil
    LN(`M ${-soilW / 2 + 40} 66 L ${soilW / 2 - 40} 66`, '#2B4270', 4, g);

    const step = soilW / stages.length;
    stages.forEach((st, idx) => {
      const cx = -soilW / 2 + step * (idx + 0.5);
      drawMeteranPlant(g, cx, 2, 1.0, st.id, { withMound: true });
      // Score badge
      R(cx - 26, 48, 52, 32, st.col, 16, g);
      TX(cx, 69, st.lbl, 15.5, st.txt, g, { weight: 600 });
      TX(cx, 102, st.sub, 12.5, '#D4E4F4', g, { weight: 500, 'letter-spacing': '0.032em' });
    });

    return g;
  }

  // HUD Motif 2: Pagar Kewenangan + Gerbang
  function drawPagarKewenangan(parent, x, y, w = 440, h = 220, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const hw = w / 2, hh = h / 2;

    // Plot interior
    R(-hw, -hh, w, h, 'rgba(5,122,124,0.16)', 18, g);

    // Dashed Teal Boundary (Pagar Kewenangan #2796A3) with open gate on East (right)
    const gateHalf = 38;
    const fencePath =
      `M ${hw} ${-gateHalf} V ${-hh} H ${-hw} V ${hh} H ${hw} V ${gateHalf}`;
    LN(fencePath, '#2796A3', 5.5, g, { 'stroke-dasharray': '14 10' });
    LN(fencePath, '#5CE1E6', 2.0, g, { 'stroke-dasharray': '14 10', opacity: '0.75' });

    // Corner fence posts
    [[-hw, -hh], [hw, -hh], [-hw, hh], [hw, hh]].forEach(([px, py]) => {
      R(px - 6, py - 10, 12, 20, '#057A7C', 4, g);
      R(px - 6, py - 10, 12, 5, '#5CE1E6', 2, g);
    });

    // East Gate Posts + Open Swing Leaves + Stepping Stone Path Outward
    R(hw - 8, -gateHalf - 12, 16, 20, '#F4B942', 4, g);
    R(hw - 8, gateHalf - 8, 16, 20, '#F4B942', 4, g);
    // Open gate panels angled outward
    PA(`M ${hw} ${-gateHalf} L ${hw + 34} ${-gateHalf - 16} L ${hw + 34} ${-gateHalf + 4} L ${hw} ${-gateHalf + 12} Z`, '#2796A3', g);
    PA(`M ${hw} ${gateHalf} L ${hw + 34} ${gateHalf + 16} L ${hw + 34} ${gateHalf - 4} L ${hw} ${gateHalf - 12} Z`, '#2796A3', g);

    // Stepping stones outside East gate
    [hw + 52, hw + 92, hw + 132].forEach((sx, si) => {
      EL(sx, (si % 2 ? 7 : -7), 14, 9, '#9EB5CC', g);
    });

    // Concise 1-3 word labels inside / gate / outside
    R(-110, -24, 180, 48, '#057A7C', 14, g);
    TX(-20, -2, 'Dalam Pagar', 14, '#FFFFFF', g, { weight: 600 });
    TX(-20, 16, 'Kerjakan Sendiri', 11.5, '#E6F2FA', g, { weight: 400 });

    R(hw + 16, -24, 134, 48, '#1F2855', 14, g);
    TX(hw + 83, -2, 'Gerbang', 14, '#F4B942', g, { weight: 600 });
    TX(hw + 83, 16, 'Ke Nadia', 11.5, '#E6F2FA', g, { weight: 400 });

    return g;
  }

  // HUD Motif 3: Papan Musim (Corkboard 9 Slots)
  function drawPapanMusim(parent, x, y, w = 440, h = 300, filledCount = 3, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const hw = w / 2, hh = h / 2;

    // Outer wood/navy frame
    R(-hw, -hh, w, h, '#8A5630', 14, g, { filter: opts.noShadow ? null : 'url(#propRimShadow)' });
    R(-hw + 12, -hh + 12, w - 24, h - 24, 'url(#tcCorkPat)', 8, g);

    // Top title bar
    R(-110, -hh - 14, 220, 28, '#1F2855', 14, g);
    TX(0, -hh + 5, opts.title || 'Papan Musim', 13, '#F4B942', g, { weight: 600 });

    // 3x3 grid of 9 slots
    const cols = 3, rows = 3;
    const padX = 26, padY = 26;
    const gapX = 14, gapY = 12;
    const slotW = (w - padX * 2 - gapX * (cols - 1)) / cols;
    const slotH = (h - padY * 2 - gapY * (rows - 1)) / rows;
    const cardAccents = ['#057A7C', '#2796A3', '#7BC67E', '#5CE1E6', '#057A7C', '#2796A3', '#F4B942', '#E2A44B', '#7BC67E'];
    const cardNames = ['KB1 V1', 'KB1 V2', 'KB1 V3', 'KB2 V1', 'KB2 V2', 'KB2 V3', 'KB3 V1', 'KB3 V2', 'KB3 V3'];

    for (let i = 0; i < 9; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const sx = -hw + padX + c * (slotW + gapX);
      const sy = -hh + padY + r * (slotH + gapY);

      if (i < filledCount) {
        // Pinned completed card (pushpin cleanly on top edge ABOVE header label)
        R(sx, sy, slotW, slotH, '#FDFEFE', 7, g, { filter: 'url(#propRimShadow)' });
        R(sx, sy, slotW, 22, cardAccents[i], 6, g);
        R(sx, sy + 12, slotW, 10, cardAccents[i], 0, g);
        TX(sx + slotW / 2, sy + 16.5, cardNames[i], 9.5, '#FFFFFF', g, { weight: 600 });
        // Mini summary bars inside card
        R(sx + 10, sy + 30, slotW - 20, 4.5, '#D4E4F2', 2, g);
        R(sx + 10, sy + 40, slotW - 34, 4.5, '#D4E4F2', 2, g);
        R(sx + 10, sy + 50, slotW - 26, 4.5, cardAccents[i], 2, g, { opacity: '0.65' });
        // Pushpin neatly at top border edge above text
        CI(sx + slotW / 2, sy - 1, 5.2, '#D9534F', g);
        CI(sx + slotW / 2 - 1.2, sy - 2.2, 1.8, '#FFD6D6', g);
      } else {
        // Dashed empty slot
        R(sx, sy, slotW, slotH, 'rgba(253,254,254,0.16)', 7, g, {
          stroke: 'rgba(31,40,85,0.45)',
          'stroke-width': '1.8',
          'stroke-dasharray': '5 4'
        });
        TX(sx + slotW / 2, sy + slotH / 2 + 5, String(i + 1), 13, 'rgba(31,40,85,0.58)', g, { weight: 600 });
      }
    }
    return g;
  }

  // HUD Motif 4: Kartu 1 Halaman (7-row structured plan)
  function drawKartuSatuHalaman(parent, x, y, sc = 1.0, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    const w = 310, h = 400;
    const hw = w / 2, hh = h / 2;

    R(-hw, -hh, w, h, '#FDFEFE', 16, g, { filter: 'url(#cardShadow)' });
    R(-hw, -hh, w, 50, '#057A7C', 16, g);
    R(-hw, -hh + 28, w, 22, '#057A7C', 0, g);
    CI(-hw + 26, -hh + 25, 8, '#F4B942', g);
    TX(8, -hh + 31, opts.title || 'Kartu 1 Halaman', 15, '#FFFFFF', g, { weight: 600 });

    const rows = [
      { n: '1', k: 'Pihak & Peran',    v: 'Darma · Joko',    col: '#1F2855' },
      { n: '2', k: 'Skor & Target',    v: '0 → +1',          col: '#057A7C' },
      { n: '3', k: 'Pesan Utama',      v: 'Nilai Terukur',   col: '#2796A3' },
      { n: '4', k: 'Saluran',          v: 'Tatap Muka',      col: '#1F2855' },
      { n: '5', k: 'Penanggung Jawab', v: 'Raka · Nadia',    col: '#057A7C' },
      { n: '6', k: 'Bukti Berhasil',   v: 'Balas & Hadir',   col: '#7BC67E' },
      { n: '7', k: 'Jadwal Tinjauan',  v: 'Tiap 2 Pekan',    col: '#F4B942' }
    ];

    rows.forEach((rw, idx) => {
      const ry = -hh + 64 + idx * 46;
      R(-hw + 16, ry, w - 32, 38, '#EEF5FA', 9, g);
      CI(-hw + 34, ry + 19, 11, rw.col, g);
      TX(-hw + 34, ry + 23.5, rw.n, 11.5, rw.col === '#F4B942' || rw.col === '#7BC67E' ? '#0E1329' : '#FFFFFF', g, { weight: 600 });
      TXS(-hw + 54, ry + 23.5, rw.k, 12.5, '#1F2855', g, { weight: 600 });
      TX(hw - 26, ry + 23, rw.v, 11, '#2796A3', g, { anchor: 'end', weight: 500 });
    });

    return g;
  }

  // HUD Motif 5: Kalender Musim Bumper ("Minggu ke-2 · Musim Tanam")
  function drawKalenderMusimBumper(parent, x, y, weekText = 'Minggu ke-2', seasonText = 'Musim Tanam', opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const w = opts.w || 430, h = opts.h || 176;
    const hw = w / 2, hh = h / 2;

    // Card base
    R(-hw, -hh, w, h, '#FDFEFE', 20, g, { filter: 'url(#cardShadow)' });
    // Top teal header band
    R(-hw, -hh, w, 42, '#057A7C', 20, g);
    R(-hw, -hh + 22, w, 20, '#057A7C', 0, g);
    // Gold calendar binding rings
    [-hw + 54, -hw + 114, hw - 114, hw - 54].forEach((rx) => {
      R(rx - 5, -hh - 8, 10, 18, '#F4B942', 5, g);
    });

    TX(0, -hh + 27, 'Kalender Musim', 13.5, '#E6F2FA', g, { weight: 600, 'letter-spacing': '0.055em' });

    // Botanical leaf emblem on left (scaled proportionally so text never overflows card!)
    const compact = w < 380;
    const leafBg = G({ transform: `translate(${-hw + (compact ? 38 : 54)}, ${compact ? 18 : 24}) scale(${compact ? 0.80 : 1})` }, g);
    CI(0, 0, 26, '#E6F2FA', leafBg);
    PA('M 0 13 C -15 5 -15 -13 0 -17 C 15 -13 15 5 0 13 Z', '#7BC67E', leafBg);
    PA('M -1 13 L -1 -11 L 1 -11 L 1 13 Z', '#057A7C', leafBg);

    // Main bumper text auto-fitted cleanly inside card width
    const fullStr = sanText(`${weekText} · ${seasonText}`);
    const availW = w - (compact ? 92 : 124);
    const mainSz = Math.min(compact ? 16.5 : 22, Math.floor(availW / (fullStr.length * 0.56)));
    const textX = compact ? 22 : 26;
    TX(textX, compact ? 12 : 14, fullStr, mainSz, '#1F2855', g, { weight: 600, 'letter-spacing': '0.028em' });
    TX(textX, compact ? 38 : 46, 'Serial Kebun Hubungan', compact ? 11.5 : 13.5, '#2796A3', g, { weight: 500 });

    return g;
  }

  // HUD Motif 6: Top-Left Stepper HUD (x=54, y=44)
  function drawStepperHud(parent, x = 54, y = 44, activeStep = 1, doneThrough = 0, totalSteps = 6, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const pillW = 36 + totalSteps * 30;
    R(0, 0, pillW, 46, '#15254E', 23, g, { opacity: '0.94', filter: 'url(#propRimShadow)' });

    for (let i = 1; i <= totalSteps; i++) {
      const cx = 24 + (i - 1) * 30;
      const cy = 23;
      if (i < totalSteps) {
        R(cx + 9, cy - 1.5, 12, 3, i <= doneThrough ? '#7BC67E' : '#2B4073', 1.5, g);
      }
      const isDone = i <= doneThrough;
      const isActive = i === activeStep;
      const bg = isDone ? '#7BC67E' : (isActive ? '#F4B942' : '#2A4073');
      const fg = (isDone || isActive) ? '#0E1329' : '#FDFEFE';
      if (isActive) CI(cx, cy, 15, 'rgba(244,185,66,0.28)', g);
      CI(cx, cy, 11.5, bg, g);
      TX(cx, cy + 4.5, String(i), 12.5, fg, g, { weight: 600 });
    }

    if (opts.subtitle) {
      if (opts.subtitleInline) {
        TXS(pillW + 16, 28, sanText(opts.subtitle), 13.5, '#F4B942', g, { weight: 600 });
      } else {
        TXS(14, 65, sanText(opts.subtitle), 12.5, '#F4B942', g, { weight: 600 });
      }
    }
    return g;
  }

  // Name + Role Capsule ABOVE Character (0% stroke, Poppins, 1-3 words per line)
  function drawNameRoleCapsule(parent, x, y, name, role, opts = {}) {
    const w = opts.w || 200;
    const h = opts.h || 58;
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    R(-w / 2, -h / 2, w, h, opts.bg || '#15254E', 14, g, { filter: 'url(#propRimShadow)' });
    R(-w / 2, -h / 2, w, 5, opts.accent || '#5CE1E6', 2.5, g);
    TX(0, -4, sanText(name), 15.5, '#FDFEFE', g, { weight: 600, 'letter-spacing': '0.040em' });
    TX(0, 17, sanText(role), 12.0, opts.roleColor || '#5CE1E6', g, { weight: 500, 'letter-spacing': '0.034em' });
    return g;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    drawMeteranPlant,
    drawMeteranHubungan,
    drawPagarKewenangan,
    drawPapanMusim,
    drawKartuSatuHalaman,
    drawKalenderMusimBumper,
    drawStepperHud,
    drawNameRoleCapsule
  });
})(typeof window !== 'undefined' ? window : globalThis);
