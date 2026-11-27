/* ============================================================================
   TC-271 LEVEL 3 · KB 3 · LU 3 — OPSI VISUAL "KOK BISA?" FULL ANALOGI METAFORA
   PART A: BLOK 01 (TH01) s.d. BLOK 09 (TH03) — DUNGEON ADVENTURE WORLD
   - 100% Sinkron 1:1 dengan Voice Over Natural Pauses
   - Karakter Berpakaian Petualang Dungeon + Keringat Realistis Melekat di Kepala
   - Arsitektur Jembatan & Celah Jurang Detail Bervariasi + Interaksi Fisik Karakter
   - Smooth 3-Plane Depth of Field & Pencahayaan Stabil Bebas Kedip
============================================================================ */

const KB_SKY_NIGHT   = '#0E1B3D';
const KB_SKY_DEEP    = '#162B5B';
const KB_CLIFF_DARK  = '#1B315E';
const KB_CLIFF_LIGHT = '#294880';
const KB_GRASS_DARK  = '#1D6B63';
const KB_GRASS_MID   = '#2796A3';
const KB_GRASS_LIGHT = '#48B8A8';
const KB_WOOD_DARK   = '#6E4726';
const KB_WOOD_LIGHT  = '#A66E38';
const KB_STONE_DARK  = '#32435F';
const KB_STONE_MID   = '#4E6385';
const KB_STONE_LIGHT = '#7B92B2';
const KB_WATER_DEEP  = '#14496B';
const KB_WATER_GLOW  = '#5CE1E6';

// 1. Steady, Flicker-Free Dungeon Torch (Smooth Gentle Flame Sway, Constant Lighting Halo!)
function drawDungeonTorch(parent, x, y, sc = 1.0, phase = 0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  // Constant warm radial torchlight halos on the stone wall (zero brightness pulsing!)
  CI(0, -48, 125, 'rgba(255, 150, 55, 0.16)', g);
  CI(0, -44, 68,  'rgba(255, 213, 107, 0.25)', g);
  // Heavy iron wall sconce bracket & ring
  R(-16, 18, 32, 12, '#2B3954', 4, g, { stroke: '#637B9E', 'stroke-width': 2.0 });
  PA('M -12 24 L 0 48 L 12 24', 'none', g, { stroke: '#4A5E80', 'stroke-width': 5.0, 'stroke-linejoin': 'round' });
  R(-18, -6, 36, 9, '#4A5E80', 4, g, { stroke: '#8BA3C7', 'stroke-width': 1.8 });
  // Wooden torch shaft bound with iron bands
  PA('M -10 -28 L 10 -28 L 6 38 L -6 38 Z', '#6E4726', g, { stroke: '#3D2512', 'stroke-width': 2.2 });
  R(-12, -32, 24, 10, '#364663', 3, g, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  // Smooth, gentle torch flame
  const flameG = G({ transform: 'translate(0, -34)' }, g);
  PA('M 0 -58 C 24 -32 26 -4 0 6 C -26 -4 -24 -32 0 -58 Z', '#FF5E3A', flameG);
  PA('M 0 -44 C 16 -24 18 -4 0 4 C -18 -4 -16 -24 0 -44 Z', '#FFA834', flameG);
  PA('M 0 -28 C 9 -14 10 -2 0 2 C -10 -2 -9 -14 0 -28 Z', '#FFF3B0', flameG);
  const ember1 = CI(-7, -64, 3.0, GOLD_ACCENT, flameG);
  const ember2 = CI( 8, -74, 2.4, '#FF7A45', flameG);

  ANIM((t) => {
    const flx = Math.sin(t * 2.4 + phase) * 2.2;
    const scY = 0.97 + 0.04 * Math.sin(t * 3.1 + phase);
    const scX = 0.98 + 0.03 * Math.cos(t * 2.7 + phase);
    flameG.setAttribute('transform', 'translate(0, -34) skewX(' + flx.toFixed(2) + ') scale(' + scX.toFixed(3) + ',' + scY.toFixed(3) + ')');
    const e1y = -62 - ((t * 14 + phase * 8) % 22);
    const e2y = -68 - ((t * 16 + phase * 11 + 9) % 24);
    ember1.setAttribute('cy', e1y.toFixed(1));
    ember2.setAttribute('cy', e2y.toFixed(1));
  });
  return g;
}

function drawDungeonChain(parent, x, yTop, links = 7, sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + yTop + ') scale(' + sc + ')' }, parent);
  for (let i = 0; i < links; i++) {
    const ly = i * 28;
    if (i % 2 === 0) {
      R(-11, ly, 22, 34, 'none', 11, g, { stroke: '#52668A', 'stroke-width': 6.0 });
      R(-9, ly + 2, 18, 30, 'none', 9, g, { stroke: '#8CA3C7', 'stroke-width': 1.8 });
    } else {
      R(-4, ly, 8, 34, '#394966', 4, g, { stroke: '#7B92B8', 'stroke-width': 2.5 });
    }
  }
  return g;
}

// 2. 2.5D 3-Layer Dungeon World Builder with True Optical Depth of Field (`stage.dofFn`) + Dynamic Letterbox Bars
function buildKokBisaWorld(stage, theme = 'canyon_night', scopeWindows = []) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  const fg = fgBokeh;
  attachStageLetterbox(stage, stage.t0 || 0, scopeWindows);

  // True 3-Plane Optical Depth of Field (locked constant per-stage so bgMid never shimmers during camera trucks!)
  stage.dofFn = () => ({
    far:   2.25,
    mid:   0.00,
    hero:  0.00,
    bokeh: 8.50
  });

  // 1. FAR PLANE (`bgFar`): Subterranean Obsidian-Slate Stone Brick Cavern Wall & 4 Gothic Portcullis Arches
  R(-360, -260, 2640, 1600, '#080C1C', 0, bgFar);

  for (let row = 0; row < 9; row++) {
    const ry = 30 + row * 82;
    const offset = (row % 2) * 95;
    for (let col = -2; col < 13; col++) {
      const bx = col * 190 + offset;
      const shade = (row + col) % 3 === 0 ? '#121B38' : ((row + col) % 2 === 0 ? '#162142' : '#0F1730');
      R(bx + 3, ry + 3, 184, 76, shade, 6, bgFar, {
        stroke: '#24345E',
        'stroke-width': 1.8
      });
      LN('M ' + (bx + 10) + ' ' + (ry + 7) + ' L ' + (bx + 176) + ' ' + (ry + 7), 'rgba(140, 185, 235, 0.14)', 2.0, bgFar);
    }
  }

  [250, 725, 1195, 1670].forEach((ax, idx) => {
    const archG = G({ transform: 'translate(' + ax + ', 430)' }, bgFar);
    PA('M -135 340 L -135 -80 Q -135 -235 0 -285 Q 135 -235 135 -80 L 135 340 Z', '#050813', archG, {
      stroke: '#334878',
      'stroke-width': 10.0
    });
    EL(0, 40, 95, 170, idx % 2 === 0 ? 'rgba(39, 150, 163, 0.16)' : 'rgba(255, 160, 65, 0.14)', archG);
    [-90, -45, 0, 45, 90].forEach((bx) => {
      LN('M ' + bx + ' -235 L ' + bx + ' 335', '#283652', 6.5, archG);
      LN('M ' + (bx - 1.5) + ' -235 L ' + (bx - 1.5) + ' 335', '#587099', 1.8, archG);
    });
    [-130, -20, 90, 200].forEach((by) => {
      R(-128, by - 5, 256, 10, '#2C3C5B', 3, archG, { stroke: '#6078A3', 'stroke-width': 1.5 });
      [-90, -45, 0, 45, 90].forEach((bx) => CI(bx, by, 3.2, '#9BB2D6', archG));
    });
    PA('M -142 340 L -142 -80 Q -142 -242 0 -294 Q 142 -242 142 -80 L 142 340', 'none', archG, {
      stroke: 'rgba(130, 175, 225, 0.25)',
      'stroke-width': 3.0
    });
  });

  // 2. MIDGROUND PLANE (`bgMid`): Stone Dungeon Pillars, Ceiling Stalactites, Hanging Chains, Torches, & Floor
  R(-320, -120, 2560, 145, '#070B18', 0, bgMid);
  const stalCoords = [
    [-60, 85], [45, 65], [165, 98], [320, 72], [445, 90], [610, 68], [785, 94],
    [960, 76], [1135, 95], [1310, 68], [1475, 88], [1610, 74], [1755, 96], [1890, 70]
  ];
  stalCoords.forEach(([sx, sh], si) => {
    const sw = 34 + (si % 3) * 12;
    PA('M ' + (sx - sw) + ' 15 L ' + sx + ' ' + (15 + sh) + ' L ' + (sx + sw) + ' 15 Z', si % 2 === 0 ? '#111A36' : '#182448', bgMid, {
      stroke: '#293B6B',
      'stroke-width': 2.0
    });
  });

  [55, 485, 1435, 1865].forEach((px, pi) => {
    const pilG = G({ transform: 'translate(' + px + ', 0)' }, bgMid);
    R(-42, 20, 84, 755, '#162140', 6, pilG, { stroke: '#314575', 'stroke-width': 3.0 });
    R(-30, 20, 60, 755, '#1D2B52', 0, pilG);
    [140, 280, 420, 560, 680].forEach((py, bi) => {
      LN('M -40 ' + py + ' L 40 ' + py, '#0B1124', 3.5, pilG);
      if (bi === 1 || bi === 3) {
        R(-45, py - 8, 90, 16, '#2B3A57', 4, pilG, { stroke: '#6882AB', 'stroke-width': 1.8 });
      }
    });
    R(-56, 16, 112, 28, '#243562', 6, pilG, { stroke: '#465F96', 'stroke-width': 2.4 });
    R(-58, 738, 116, 40, '#243562', 8, pilG, { stroke: '#465F96', 'stroke-width': 2.6 });
    drawDungeonTorch(pilG, 0, 315, 0.95, pi * 1.6);
  });

  drawDungeonChain(bgMid, 150, 18, 6, 0.88);
  drawDungeonChain(bgMid, 575, 18, 5, 0.82);
  drawDungeonChain(bgMid, 1345, 18, 5, 0.82);
  drawDungeonChain(bgMid, 1770, 18, 6, 0.88);

  if (theme === 'canyon_bridge') {
    // Deep Subterranean Chasm Abyss (Individual bridge scenes build their own flush cliff abutments & piers down to y = 1240!)
    R(-320, 735, 2560, 520, '#060A17', 0, bgMid);
    // Subtle subterranean rock strata & deep cyan-mist glow at the bottom of the chasm (ZERO floating ovals!)
    PA('M -320 920 L 2240 920 L 2240 1240 L -320 1240 Z', '#091229', bgMid);
    PA('M -320 1010 Q 480 985 960 1010 T 2240 1005 L 2240 1240 L -320 1240 Z', 'rgba(39, 150, 163, 0.12)', bgMid);
  } else if (theme === 'canyon_night') {
    // Continuous Subterranean Stone Gallery Floor for 3-Panel Hook
    R(-320, 845, 2560, 400, '#0B132B', 0, bgMid);
    R(-320, 845, 2560, 20, '#1E2F5C', 0, bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
    for (let fx = -160; fx <= 1960; fx += 220) {
      R(fx, 872, 204, 84, '#132042', 8, bgMid, { stroke: '#293E70', 'stroke-width': 2.0 });
    }
  } else if (theme === 'harbor_sea' || theme === 'island_sea' || theme === 'island_sky') {
    R(-260, 705, 2440, 515, '#091E38', 0, bgMid);
    R(-260, 695, 2440, 22, '#1F315C', 6, bgMid, { stroke: '#4A669C', 'stroke-width': 2.5 });
    LN('M -240 717 L 2160 717', KB_WATER_GLOW, 4.0, bgMid, { opacity: 0.80 });
    [765, 835, 905].forEach((wy, wi) => {
      LN('M ' + (110 + wi * 75) + ' ' + wy + ' L ' + (1790 - wi * 65) + ' ' + wy, 'rgba(92, 225, 230, 0.30)', 3.2, bgMid, {
        'stroke-dasharray': '52 38',
        'stroke-linecap': 'round'
      });
    });
  } else if (theme === 'workshop_forge') {
    R(-260, 770, 2440, 450, '#0D152E', 0, bgMid);
    R(-260, 770, 2440, 22, '#25355E', 0, bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
    for (let fx = -120; fx <= 1920; fx += 240) {
      R(fx, 800, 210, 85, '#152144', 10, bgMid, { stroke: '#33487A', 'stroke-width': 2.5 });
      if (fx === 360 || fx === 1320) {
        R(fx + 20, 812, 170, 60, 'rgba(255, 115, 55, 0.25)', 8, bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
        [-50, -15, 20, 55].forEach((gx) => LN('M ' + (fx + 105 + gx) + ' 812 L ' + (fx + 105 + gx) + ' 872', '#263558', 5.0, bgMid));
      }
    }
  } else if (theme === 'sunset_hill') {
    const sanctumPortal = G({ transform: 'translate(960, 455)' }, bgMid);
    EL(0, 0, 560, 340, 'rgba(255, 213, 107, 0.20)', sanctumPortal);
    PA('M -280 315 L -280 -120 Q -280 -285 0 -335 Q 280 -285 280 -120 L 280 315 Z', 'rgba(255, 225, 135, 0.16)', sanctumPortal, {
      stroke: GOLD_ACCENT,
      'stroke-width': 8.0
    });
    PA('M -230 315 L -230 -105 Q -230 -240 0 -285 Q 230 -240 230 -105 L 230 315 Z', 'rgba(92, 225, 230, 0.15)', sanctumPortal, {
      stroke: TEAL_LIGHT,
      'stroke-width': 3.5
    });
    R(-260, 765, 2440, 450, '#121D3D', 0, bgMid);
    R(-260, 765, 2440, 24, '#2A3E70', 0, bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
    for (let fx = -160; fx <= 1960; fx += 220) {
      R(fx, 796, 204, 92, '#1A2952', 10, bgMid, { stroke: '#3B5288', 'stroke-width': 2.4 });
    }
  } else {
    R(-260, 768, 2440, 450, '#0F1834', 0, bgMid);
    R(-260, 768, 2440, 22, '#243766', 0, bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 3.2 });
    for (let fx = -160; fx <= 1960; fx += 220) {
      R(fx, 798, 204, 88, '#172448', 10, bgMid, { stroke: '#314778', 'stroke-width': 2.4 });
      LN('M ' + (fx + 18) + ' 808 L ' + (fx + 186) + ' 808', 'rgba(92, 225, 230, 0.20)', 2.0, bgMid);
    }
  }

  // 2B. CONNECTED DUNGEON QUEST CORRIDOR PORTALS (Left Entry Archway & Right Exit Archway + Glowing Golden Quest Trail!)
  const floorY = theme === 'workshop_forge' ? 770 : (theme === 'sunset_hill' ? 765 : 768);
  if (theme !== 'canyon_bridge' && theme !== 'harbor_sea' && theme !== 'island_sea' && theme !== 'island_sky') {
    // Continuous Glowing Golden-Cyan Quest Waypoint Trail linking room to room!
    LN('M -220 ' + (floorY + 11) + ' L 2140 ' + (floorY + 11), GOLD_ACCENT, 4.5, bgMid, {
      'stroke-dasharray': '26 18',
      'stroke-linecap': 'round',
      opacity: 0.72
    });
  }
  // Left Entrance Corridor Portal (`x = -35`) & Right Exit Corridor Portal (`x = 1955`) connecting adjacent chambers
  [-35, 1955].forEach((px, pIdx) => {
    const pGate = G({ transform: 'translate(' + px + ',' + floorY + ')' }, bgMid);
    PA('M -58 0 L -58 -310 Q -58 -395 0 -425 Q 58 -395 58 -310 L 58 0 Z', '#070D1F', pGate, {
      stroke: GOLD_ACCENT,
      'stroke-width': 4.5
    });
    PA('M -42 0 L -42 -295 Q -42 -365 0 -390 Q 42 -365 42 -295 L 42 0 Z', pIdx === 0 ? 'rgba(92, 225, 230, 0.14)' : 'rgba(245, 194, 107, 0.18)', pGate, {
      stroke: TEAL_LIGHT,
      'stroke-width': 2.2
    });
    // Glowing Keystone Rune above the passage doorway
    CI(0, -408, 13, GOLD_ACCENT, pGate, { stroke: WHITE, 'stroke-width': 2.0 });
  });

  // 3. FOREGROUND 2.5D DUNGEON SILHOUETTES (`stage.fgBokeh` — Soft Optical Foreground Bokeh Framing)
  if (fg) {
    R(-110, -80, 125, 1240, '#050814', 12, fg, { opacity: 0.72 });
    R(1905, -80, 125, 1240, '#050814', 12, fg, { opacity: 0.72 });
    drawDungeonChain(fg, 42, -30, 8, 1.15);
    drawDungeonChain(fg, 1878, -30, 8, 1.15);
  }

  return { bgFar, bgMid, hero, fg };
}

// 3. Authentic Interlocking Carved Stone Jigsaw Relic Builder (with bevels, runes & interlocking tabs)
function drawJigsawPiece(parent, cx, cy, w, h, fillCol, strokeCol = WHITE, tabs = { top: 0, right: 0, bottom: 0, left: 0 }) {
  const hw = w / 2;
  const hh = h / 2;
  const nk = Math.min(w, h) * 0.18;
  let d = 'M ' + (-hw) + ' ' + (-hh);

  if (tabs.top) {
    const s = tabs.top;
    d += ' L ' + (-nk) + ' ' + (-hh) +
         ' C ' + (-nk * 1.4) + ' ' + (-hh - s * nk * 1.35) + ', ' + (nk * 1.4) + ' ' + (-hh - s * nk * 1.35) + ', ' + nk + ' ' + (-hh);
  }
  d += ' L ' + hw + ' ' + (-hh);

  if (tabs.right) {
    const s = tabs.right;
    d += ' L ' + hw + ' ' + (-nk) +
         ' C ' + (hw + s * nk * 1.35) + ' ' + (-nk * 1.4) + ', ' + (hw + s * nk * 1.35) + ' ' + (nk * 1.4) + ', ' + hw + ' ' + nk;
  }
  d += ' L ' + hw + ' ' + hh;

  if (tabs.bottom) {
    const s = tabs.bottom;
    d += ' L ' + nk + ' ' + hh +
         ' C ' + (nk * 1.4) + ' ' + (hh + s * nk * 1.35) + ', ' + (-nk * 1.4) + ' ' + (hh + s * nk * 1.35) + ', ' + (-nk) + ' ' + hh;
  }
  d += ' L ' + (-hw) + ' ' + hh;

  if (tabs.left) {
    const s = tabs.left;
    d += ' L ' + (-hw) + ' ' + nk +
         ' C ' + (-hw - s * nk * 1.35) + ' ' + (nk * 1.4) + ', ' + (-hw - s * nk * 1.35) + ' ' + (-nk * 1.4) + ', ' + (-hw) + ' ' + (-nk);
  }
  d += ' Z';

  const g = G({ transform: 'translate(' + cx + ',' + cy + ')' }, parent);
  PA(d, fillCol, g, {
    stroke: strokeCol,
    'stroke-width': 3.4,
    'stroke-linejoin': 'round',
    filter: 'url(#cardShadow)'
  });
  // Inner carved stone bevel frame
  R(-hw * 0.76, -hh * 0.72, w * 0.76, h * 0.72, 'none', 10, g, {
    stroke: 'rgba(255,255,255,0.22)',
    'stroke-width': 2.0,
    'stroke-dasharray': '10 6'
  });
  return g;
}

// 4. Physical Dungeon Adventure Props (Brass Explorer Magnifier, Ornate Dungeon Key, Royal Scroll)
function drawPhysicalMagnifier(parent, x, y, r = 56, angleDeg = -35, rimCol = GOLD_ACCENT) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') rotate(' + angleDeg + ')' }, parent);
  R(-9, r - 4, 18, r * 1.15, KB_WOOD_LIGHT, 8, g, { stroke: WHITE, 'stroke-width': 2.4 });
  R(-11, r - 6, 22, 14, rimCol, 5, g);
  CI(0, 0, r, 'rgba(92, 225, 230, 0.24)', g, { stroke: rimCol, 'stroke-width': 9 });
  CI(0, 0, r - 7, 'none', g, { stroke: WHITE, 'stroke-width': 2.2, opacity: 0.7 });
  PA('M ' + (-r * 0.55) + ' ' + (-r * 0.25) + ' A ' + (r * 0.6) + ' ' + (r * 0.6) + ' 0 0 1 ' + (-r * 0.15) + ' ' + (-r * 0.62), 'none', g, {
    stroke: WHITE,
    'stroke-width': 5,
    'stroke-linecap': 'round',
    opacity: 0.75
  });
  return g;
}

function drawPhysicalKey(parent, x, y, sc = 1.0, rotOrCol = GOLD_ACCENT, maybeCol = GOLD_ACCENT) {
  const isRot = typeof rotOrCol === 'number';
  const rot = isRot ? rotOrCol : 0;
  const col = isRot ? (maybeCol || GOLD_ACCENT) : (rotOrCol || GOLD_ACCENT);
  const g = G({ transform: 'translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + sc + ')' }, parent);
  CI(-48, 0, 28, col, g, { stroke: WHITE, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  CI(-48, 0, 11, KB_SKY_DEEP, g);
  R(-22, -7, 78, 14, col, 6, g, { stroke: WHITE, 'stroke-width': 2.4 });
  R(24, 5, 12, 18, col, 3, g, { stroke: WHITE, 'stroke-width': 2.0 });
  R(42, 5, 12, 24, col, 3, g, { stroke: WHITE, 'stroke-width': 2.0 });
  return g;
}

function drawGoldenScrollProp(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  R(-72, -22, 144, 44, '#FDF6E2', 20, g, { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  CI(-72, 0, 22, '#E5C883', g, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  CI(-72, 0, 9, KB_WOOD_DARK, g);
  CI(72, 0, 22, '#E5C883', g, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  CI(72, 0, 9, KB_WOOD_DARK, g);
  R(-16, -24, 32, 48, CORAL_ALERT, 6, g, { stroke: WHITE, 'stroke-width': 2.0 });
  PA('M -10 22 L -22 52 L -4 44 L 4 54 L 18 22 Z', CORAL_ALERT, g);
  CI(0, 0, 20, GOLD_ACCENT, g, { stroke: WHITE, 'stroke-width': 2.5 });
  PA('M -7 0 L -2 6 L 8 -5', 'none', g, { stroke: NAVY_DEEP, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return g;
}

/* ============================================================================
   BLOK 01 · TH01 (Slot 0: 0.0..15.0s | VO 00:00.00 – 00:08.44 · dur = 8.44s)
   VO: "Kesenjangan sudah ditemukan, prioritasnya sudah ditentukan. Tapi analisis saja tidak cukup."
   PANORAMA ARENA TEBING JURANG DUNGEON TERHUBUNG (MAIN CHARACTER RAKA BERJALAN LINTAS 3 POS MISI!):
   - Zona 1 (Kiri, lt=2.04s): Viaduk Batu Retak & Celah Magma — Raka berlutut memeriksa celah dengan Kaca Pembesar Emas (`inspectKneelRight`, ✓)
   - Zona 2 (Tengah, lt=3.43s): Bastion Tebing Bertingkat — Raka berjalan naik bersama Nadia menancapkan Panji Prioritas #1 (`plantFlagHeroic`, ✓)
   - Zona 3 (Kanan, lt=5.70s): Tepi Jurang Jembatan Gantung Tali Putus — Raka berjalan ke bibir jurang & hampir terjatuh berkeringat (`teeterChasmEdge`, !)
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_opening_gap_not_enough', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'canyon_bridge', [{ t0: 5.65, t1: 8.45 }]);
  drawOtsForegroundSilhouette(s, 'left', TEAL_LIGHT);

  // 1. CONTINUOUS CONNECTED 3-ZONE DUNGEON CLIFF BASTION (`x = -320..1240`) & DESTINATION CITADEL CLIFF (`x = 1620..2240`)
  const arenaCliffG = G({}, env.bgMid);
  // Left & Center Connected Bastion Cliff Mass descending all the way to `y = 1240`
  PA(
    'M -320 735 L 520 735 L 555 715 L 915 715 L 950 735 L 1240 735 L 1195 1240 L -320 1240 Z',
    '#142244',
    arenaCliffG,
    { stroke: '#4A669C', 'stroke-width': 3.2 }
  );
  // Ashlar stone masonry courses across the connected cliff wall
  for (let cy = 785; cy <= 1065; cy += 74) {
    LN('M -300 ' + cy + ' L 1205 ' + cy, '#0A1228', 3.0, arenaCliffG);
  }
  // Continuous Stone Roadway Parapets across Zone 1 (`y = 720`), Zone 2 Bastion (`y = 700`), and Zone 3 Edge (`y = 720`)
  R(-320, 720, 845, 22, KB_STONE_MID, 6, arenaCliffG, { stroke: TEAL_LIGHT, 'stroke-width': 2.8 });
  R( 535, 700, 395, 24, KB_STONE_LIGHT, 6, arenaCliffG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R( 930, 720, 315, 22, KB_STONE_MID, 6, arenaCliffG, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  // Glowing Golden Quest Trail along the cliff roadway
  PA('M -180 731 L 520 731 L 555 711 L 915 711 L 950 731 L 1210 731', 'none', arenaCliffG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.5,
    'stroke-dasharray': '22 16',
    'stroke-linecap': 'round',
    opacity: 0.78
  });

  // Right Destination Cliff across the Open Dungeon Abyss (`x = 1620..2240, y = 735..1240`)
  PA('M 1620 735 L 2240 735 L 2240 1240 L 1665 1240 Z', '#142244', arenaCliffG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  for (let cy = 785; cy <= 1065; cy += 74) {
    LN('M 1645 ' + cy + ' L 2200 ' + cy, '#0A1228', 3.0, arenaCliffG);
  }
  R(1612, 720, 628, 22, KB_STONE_MID, 6, arenaCliffG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  // Glowing magma fissure veins at the bottom of the open chasm (`x = 1215..1645, y = 920..1240`)
  PA('M 1215 950 Q 1430 915 1645 950 L 1665 1240 L 1195 1240 Z', 'rgba(255, 94, 58, 0.16)', arenaCliffG);

  // 2. ZONE 1 (`B + 2.04s`, Left `cx = 280, y = 720`): Cracked Stone Viaduct Arch & Glowing Gap Fissure
  const z1G = G({ transform: 'translate(280, 720)' }, env.hero);
  // Carved Stone Arch Milestone & Cracked Fissure in the Cliff Deck
  PA('M -115 0 L -95 -165 A 95 85 0 0 1 95 -165 L 115 0 L 65 0 L 55 -140 A 55 50 0 0 0 -55 -140 L -65 0 Z', KB_STONE_MID, z1G, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  // Jagged glowing gap crack splitting the stone deck & arch keystone
  PA('M -18 145 L 14 68 L -10 12 L 16 -45 L -8 -165', 'none', z1G, {
    stroke: CORAL_ALERT,
    'stroke-width': 7.0,
    'stroke-linecap': 'round'
  });
  const magP1 = drawPhysicalMagnifier(z1G, 18, -32, 64, -24, TEAL_LIGHT);
  drawAnimCheck(z1G, 0, -285, B + 3.05, 26, WHITE, MINT_OK);
  REV(z1G, B + 2.04, -22, 0);
  // Real CRM SLA Gap Use-Case Card & Motion Text Keyword Badge on Zone 1 (`lt = 2.04s`)
  drawCrmUseCaseCard(env.hero, 280, 295, 236, 92, B + 2.08, 'gap_sla', 'GAP SLA LAYANAN', TEAL_LIGHT);
  drawMotionKeywordBadge(env.hero, 280, 212, B + 2.15, '1. KESENJANGAN DITEMUKAN', '', TEAL_LIGHT);

  // 3. ZONE 2 (`B + 3.43s`, Center Bastion `cx = 685, y = 700`): Stepped Bastion Battlements & Priority #1 Golden Banner
  const z2G = G({ transform: 'translate(685, 700)' }, env.hero);
  [-145, -65, 15, 95].forEach((bx) => {
    R(bx, -26, 48, 26, KB_STONE_MID, 5, z2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  });
  // Carved Stone Flag Pedestal + Fluttering Golden Priority #1 Banner
  const flagG = G({ transform: 'translate(55, 0)' }, z2G);
  PA('M -46 0 L -32 -34 L 32 -34 L 46 0 Z', KB_STONE_LIGHT, flagG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  LN('M 0 -34 L 0 -315', GOLD_ACCENT, 9.0, flagG, { 'stroke-linecap': 'round' });
  CI(0, -322, 14, GOLD_ACCENT, flagG, { stroke: WHITE, 'stroke-width': 2.2 });
  const flagCloth = PA('M 5 -308 C 68 -322 128 -282 185 -262 C 128 -232 68 -205 5 -208 Z', GOLD_ACCENT, flagG, {
    stroke: WHITE,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  PA('M 72 -282 L 80 -262 L 102 -262 L 85 -249 L 91 -228 L 72 -240 L 53 -228 L 59 -249 L 42 -262 L 64 -262 Z', NAVY_DEEP, flagG);
  drawAnimCheck(z2G, 55, -375, B + 4.95, 26, WHITE, MINT_OK);
  REV(z2G, B + 3.43, 0, 22);
  // Real CRM Priority Matrix Use-Case Card & Motion Text Keyword Badge on Zone 2 (`lt = 3.48s`)
  drawCrmUseCaseCard(env.hero, 985, 215, 236, 92, B + 3.48, 'priority_matrix', 'MATRIKS PRIORITAS', GOLD_ACCENT);
  drawMotionKeywordBadge(env.hero, 985, 132, B + 3.55, '2. PRIORITAS DITENTUKAN', '', GOLD_ACCENT);

  // 4. ZONE 3 (`B + 5.70s`, Right Abyss Edge `cx = 1240, y = 720`): Snapped Rope & Timber Suspension Bridge Over Chasm!
  const z3G = G({ transform: 'translate(1240, 720)' }, env.hero);
  // Heavy Timber & Gold Mooring Posts anchored on Left Chasm Edge (`x = -18`) and Right Destination Cliff (`x = 395`)
  R(-28, -78, 28, 82, KB_WOOD_DARK, 6, z3G, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  R(385, -78, 28, 82, KB_WOOD_DARK, 6, z3G, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  // Swinging snapped rope bridge assembly (`dangleRopeG`) hanging down into the chasm from the left mooring post (`-12, -52`)
  const dangleRopeG = G({ transform: 'translate(-12, -52)' }, z3G);
  PA('M 0 0 Q 42 95 26 235', 'none', dangleRopeG, { stroke: GOLD_ACCENT, 'stroke-width': 5.0, 'stroke-linecap': 'round' });
  PA('M 0 34 Q 24 118 10 250', 'none', dangleRopeG, { stroke: '#C89654', 'stroke-width': 3.6, 'stroke-linecap': 'round' });
  [0, 1, 2, 3, 4, 5].forEach((pi) => {
    R(6 + pi * 4, 36 + pi * 34, 42, 12, KB_WOOD_LIGHT, 4, dangleRopeG, {
      stroke: KB_WOOD_DARK,
      'stroke-width': 2.0,
      transform: 'rotate(' + (16 + pi * 13) + ' 22 ' + (42 + pi * 34) + ')'
    });
  });
  // Hazard Exclamation Sign floating over the open chasm (`x = 190, y = -235`)
  const warnSign = G({ transform: 'translate(190, -235)' }, z3G);
  PA('M 0 -68 L 66 48 L -66 48 Z', CORAL_ALERT, warnSign, {
    stroke: WHITE,
    'stroke-width': 4.0,
    'stroke-linejoin': 'round',
    filter: 'url(#cardShadow)'
  });
  R(-6, -32, 12, 42, WHITE, 6, warnSign);
  CI(0, 28, 7.5, WHITE, warnSign);
  REV(z3G, B + 5.70, 22, 0);

  // 5. GROW-KAZ TIME-STOP / FREEZE-FRAME & DIMENSION CALLOUT ON CHASM HAZARD (`B + 5.72s`)
  drawDimensionCallout(env.hero, 1245, 1615, 645, B + 5.72, 'BUTUH OPSI TINDAK LANJUT', CORAL_ALERT);
  drawTimeStopFreezeFX(env.hero, 1430, 395, B + 5.75, B + 8.40, 'HOLD // ANALISIS SAJA ≠ SOLUSI', CORAL_ALERT);

  // 6. QUEST CHARACTERS: Scout Nadia on Center Bastion & MAIN CHARACTER RAKA walking continuously across Zones 1 -> 2 -> 3!
  const nadiaQuest = mkInsightChar(env.hero, 560, 704, 0.84, 'nadia', 1);
  const rakaHero   = mkInsightChar(env.hero, 115, 724, 0.88, 'raka', 1, { sweat: true, sweatCol: TEAL_LIGHT });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const magSweep = Math.sin(lt * 2.8) * 10;
    magP1.setAttribute('transform', 'translate(' + (18 + magSweep * 0.6).toFixed(1) + ',' + (-32 + Math.cos(lt * 2.8) * 6).toFixed(1) + ') rotate(' + (-24 + magSweep).toFixed(1) + ')');
    const ropeSwing = Math.sin(lt * 3.2) * 8.5;
    dangleRopeG.setAttribute('transform', 'translate(-12, -52) rotate(' + ropeSwing.toFixed(2) + ')');
    const flagWave = Math.sin(lt * 4.5) * 4.0;
    flagCloth.setAttribute('transform', 'skewY(' + flagWave.toFixed(1) + ')');

    // Scout Nadia enters the Center Bastion and plants the Priority #1 Banner
    animateLeadPresenter(nadiaQuest, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.40, dur: 0.65, pose: 'plantFlagHeroic' },
      { t: B + 5.60, dur: 0.65, pose: 'pointRight' }
    ], false, [
      { t: B + 0.00, x: 525, y: 704 },
      { t: B + 1.80, x: 585, y: 704 }
    ]);

    // Main Character Raka physically progresses smoothly from Left Portal -> Zone 1 (Gap) -> Zone 2 (Flag) -> Zone 3 (Abyss Edge)!
    animateLeadPresenter(rakaHero, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'inspectKneelRight' },
      { t: B + 3.40, dur: 0.65, pose: 'plantFlagHeroic' },
      { t: B + 5.55, dur: 0.65, pose: 'teeterChasmEdge' }
    ], true, [
      { t: B + 0.00, x: 185, y: 724 },
      { t: B + 1.85, x: 265, y: 724 },
      { t: B + 3.45, x: 525, y: 724 },
      { t: B + 5.75, x: 1065, y: 724 }
    ]);
  });
}

/* ============================================================================
   BLOK 02 · B01 (Slot 1: 15.0..30.0s | VO 00:08.44 – 00:14.59 · dur = 6.15s)
   VO: "— tanpa opsi tindak lanjut yang konkret, semua temuan itu tidak memberikan nilai apa pun bagi organisasi."
   ANALOGI GERobak GULUNGAN TEMUAN & TIMBANGAN RANTAI DUNGEON DENGAN PETI HARTA KOSONG = 0:
   - Kiri (lt=0.20s): Mekanis Dungeon berkeringat mendorong gerobak kayu penuh gulungan temuan (`pushWheelbarrowHeavy`)
   - Tengah (lt=2.13s): Timbangan Rantai Besi Raksasa miring tajam, Peti Harta terbuka kosong melompong ("0" + ✕)
   - Kanan: Main Character Raka berjalan masuk memeriksa peti kosong yang tidak memberi nilai lalu melangkah ke koridor kanan
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_idle_findings_zero_value_scale', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'meadow_day');

  // 1. LEFT (`B + 0.20s`): Dungeon Mechanist Pushing Heavy Oak-and-Iron Wheelbarrow of Finding Scrolls
  const barrowG = G({ transform: 'translate(370, 685)' }, env.hero);
  PA('M -115 -55 L 95 -75 L 65 18 L -85 18 Z', KB_WOOD_DARK, barrowG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  LN('M -175 -28 L -75 -12 M -55 18 L -72 68', KB_WOOD_LIGHT, 8.0, barrowG, { 'stroke-linecap': 'round' });
  CI(72, 46, 36, '#283654', barrowG, { stroke: GOLD_ACCENT, 'stroke-width': 6.0 });
  CI(72, 46, 12, GOLD_ACCENT, barrowG);
  [-55, -5, 42].forEach((sx, si) => {
    R(sx - 44, -92 - si * 18, 88, 22, '#D8C7A4', 11, barrowG, { stroke: KB_WOOD_DARK, 'stroke-width': 2.2, transform: 'rotate(' + ((si - 1) * 8) + ')' });
    CI(sx - 44, -81 - si * 18, 11, GOLD_ACCENT, barrowG);
    CI(sx + 44, -81 - si * 18, 11, GOLD_ACCENT, barrowG);
  });
  drawAnimCross(barrowG, 0, -165, B + 0.95, 24, WHITE, CORAL_ALERT);
  REV(barrowG, B + 0.20, -24, 0);
  drawMotionKeywordBadge(env.hero, 465, 305, B + 0.35, 'TEMUAN TANPA TINDAK LANJUT', 'DOKUMEN LAPORAN PASIF', TEAL_LIGHT);

  // 2. CENTER (`B + 2.13s`): Giant Chain-Suspended Dungeon Fulcrum Scale with Hinged Empty Chest ("0")
  const scaleG = G({ transform: 'translate(960, 555)' }, env.hero);
  PA('M -88 220 L -32 10 L 32 10 L 88 220 Z', KB_STONE_MID, scaleG, { stroke: GOLD_ACCENT, 'stroke-width': 3.8, filter: 'url(#cardShadow)' });
  R(-108, 198, 216, 26, KB_STONE_LIGHT, 8, scaleG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  CI(0, 26, 26, GOLD_ACCENT, scaleG, { stroke: WHITE, 'stroke-width': 3.2 });

  const beamG = G({ transform: 'translate(0, 26) rotate(-14)' }, scaleG);
  R(-325, -12, 650, 24, GOLD_ACCENT, 12, beamG, { stroke: WHITE, 'stroke-width': 2.8 });
  LN('M -270 12 L -310 115 M -270 12 L -230 115', SLATE_LIGHT, 4.0, beamG);
  R(-340, 115, 140, 20, KB_STONE_LIGHT, 10, beamG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
  R(-315, 86, 92, 26, '#D8C7A4', 12, beamG, { stroke: KB_WOOD_DARK, 'stroke-width': 2.4 });
  R(-302, 58, 78, 24, '#D8C7A4', 12, beamG, { stroke: KB_WOOD_DARK, 'stroke-width': 2.4 });
  LN('M 270 12 L 230 115 M 270 12 L 310 115', CORAL_ALERT, 4.0, beamG);
  R(200, 115, 140, 20, CORAL_ALERT, 10, beamG, { stroke: WHITE, 'stroke-width': 2.2 });
  R(216, 54, 108, 60, KB_WOOD_DARK, 10, beamG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  R(258, 72, 24, 22, GOLD_ACCENT, 5, beamG);
  const lidG = G({ transform: 'translate(216, 54) rotate(-38)' }, beamG);
  PA('M 0 0 L 104 0 C 100 -28 8 -28 0 0 Z', KB_WOOD_LIGHT, lidG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  CI(270, -36, 44, '#1D1438', beamG, { stroke: CORAL_ALERT, 'stroke-width': 3.8 });
  TX(270, -20, '0', 44, CORAL_ALERT, beamG, { weight: 600 });
  REV(scaleG, B + 2.13, 0, 24);
  drawCrmUseCaseCard(env.hero, 1255, 290, 224, 86, B + 2.25, 'zero_roi', 'DAMPAK BISNIS = 0%', CORAL_ALERT);
  drawDimensionCallout(env.hero, 640, 1280, 185, B + 2.35, 'TEMUAN TANPA OPSI = 0 NILAI', CORAL_ALERT);

  // 3. ACTORS: Sweating Mechanist Pushing Wheelbarrow & Main Character Raka Walking In then Exiting Right as Transition!
  const staffIdle = mkInsightChar(env.hero, 95, 775, 0.88, 'staff_manual', 1, { sweat: true, sweatCol: TEAL_LIGHT });
  const raka      = mkInsightChar(env.hero, 1745, 775, 0.92, 'raka', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const tipU = easeOutBack(clamp01((lt - 2.20) / 1.10));
    const ang = lerp(-2, -15, tipU) + Math.sin(lt * 2.2) * 1.2;
    beamG.setAttribute('transform', 'translate(0, 26) rotate(' + ang.toFixed(2) + ')');

    animateLeadPresenter(staffIdle, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'pushWheelbarrowHeavy' },
      { t: B + 2.40, dur: 0.75, pose: 'confused' }
    ], false, [
      { t: B + 0.00, x:  75, y: 775 },
      { t: B + 1.45, x: 185, y: 775 }
    ]);
    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'handsOpen' },
      { t: B + 2.25, dur: 0.75, pose: 'pointLeft' },
      { t: B + 4.85, dur: 0.60, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x: 1745, y: 775 },
      { t: B + 1.45, x: 1585, y: 775 },
      { t: B + 4.80, x: 1585, y: 775 },
      { t: B + 6.10, x: 1795, y: 775 }
    ]);
  });
}

/* ============================================================================
   BLOK 03 · TH02 (Slot 2: 30.0..45.0s | VO 00:14.59 – 00:20.68 · dur = 6.09s)
   VO: "Bagaimana merumuskan rekomendasi yang benar-benar bisa dijalankan? Itu yang akan kita bahas di video ini."
   ANALOGI RODA KEMUDI ASTROLABE EMAS YANG MENGANGKAT 3 BENTANG JEMBATAN VIADUK BATU MENUJU MENARA SUAR:
   - Main Character Raka & Nadia berjalan masuk ke Dermaga Kiri (`y = 728`), memutar Kemudi Astrolabe Emas, lalu melangkah maju saat 3 Bentang Viaduk terangkat!
============================================================================ */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_question', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'harbor_sea');

  // 1. LEFT STONE HARBOR QUAY ABUTMENT (`x = -260..640, y = 740..1240` — 100% anchored to bottom & left wall)
  const leftQuayG = G({}, env.bgMid);
  PA('M -260 740 L 640 740 L 640 1240 L -260 1240 Z', '#162449', leftQuayG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  for (let qy = 790; qy <= 1050; qy += 78) {
    LN('M -240 ' + qy + ' L 636 ' + qy, '#0B132B', 3.0, leftQuayG);
    for (let qx = -120 + ((qy / 78) % 2) * 80; qx <= 560; qx += 160) {
      LN('M ' + qx + ' ' + qy + ' L ' + qx + ' ' + (qy + 78), '#0B132B', 2.8, leftQuayG);
    }
  }
  R(-260, 726, 908, 24, KB_STONE_MID, 6, leftQuayG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R(612, 726, 36, 514, KB_STONE_DARK, 4, leftQuayG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });

  // 2. RIGHT LIGHTHOUSE CITADEL QUAY ABUTMENT (`x = 1420..2240, y = 740..1240` — flush with `y = 740` roadway!)
  const rightQuayG = G({}, env.bgMid);
  PA('M 1420 740 L 2240 740 L 2240 1240 L 1420 1240 Z', '#162449', rightQuayG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  for (let qy = 790; qy <= 1050; qy += 78) {
    LN('M 1424 ' + qy + ' L 2200 ' + qy, '#0B132B', 3.0, rightQuayG);
  }
  R(1412, 726, 828, 24, KB_STONE_MID, 6, rightQuayG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R(1412, 726, 36, 514, KB_STONE_DARK, 4, rightQuayG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });

  // 3. 3 RISING ARCHED STONE VIADUCT BRIDGE SPANS (`x = 640..1420`, deck flush at `y = 726..750`, piers descending into canal `y = 740..1180`)
  [
    { x0: 640,  x1: 900,  cx: 770,  t0: B + 1.85, col: TEAL_LIGHT,  lbl: '1. OPSI KONKRET' },
    { x0: 900,  x1: 1160, cx: 1030, t0: B + 2.45, col: GOLD_ACCENT, lbl: '2. UJI KELAYAKAN' },
    { x0: 1160, x1: 1420, cx: 1290, t0: B + 3.05, col: MINT_OK,     lbl: '3. SIAP EKSEKUSI' }
  ].forEach((sp) => {
    const pG = G({ transform: 'translate(' + sp.cx + ', 740)' }, env.hero);
    drawDungeonChain(pG, -88, -720, 9, 0.72);
    drawDungeonChain(pG,  88, -720, 9, 0.72);
    PA('M -130 0 L 130 0 L 130 420 L 76 420 L 76 115 A 76 72 0 0 0 -76 115 L -76 420 L -130 420 Z', KB_STONE_MID, pG, {
      stroke: sp.col,
      'stroke-width': 3.2,
      filter: 'url(#cardShadow)'
    });
    R(-132, -14, 264, 24, KB_STONE_LIGHT, 6, pG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
    [-96, -32, 32, 96].forEach((bx) => {
      R(bx - 8, -42, 16, 28, KB_STONE_MID, 4, pG, { stroke: sp.col, 'stroke-width': 1.8 });
    });
    R(-128, -48, 256, 8, GOLD_ACCENT, 4, pG);
    CI(0, 22, 12, sp.col, pG, { stroke: WHITE, 'stroke-width': 2.0 });
    REV(pG, sp.t0, 0, 32);
    drawMotionKeywordBadge(env.hero, sp.cx, 625, sp.t0 + 0.12, sp.lbl, '', sp.col);
  });

  // 4. RAKA, NADIA & GEARED BRASS ASTROLABE HELM ON LEFT QUAY (`y = 726`)
  const raka  = mkInsightChar(env.hero, 85, 728, 0.88, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 235, 732, 0.84, 'nadia', 1);

  const compG = G({ transform: 'translate(515, 555)' }, env.hero);
  PA('M -68 172 L -42 78 L 42 78 L 68 172 Z', KB_STONE_MID, compG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  R(-82, 158, 164, 18, KB_STONE_LIGHT, 6, compG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  CI(0, 0, 108, '#102552', compG, { stroke: GOLD_ACCENT, 'stroke-width': 6.5, filter: 'url(#cardShadow)' });
  CI(0, 0,  86, '#16326E', compG, { stroke: TEAL_LIGHT, 'stroke-width': 2.5, 'stroke-dasharray': '10 7' });
  [0, 45, 90, 135, 180, 225, 270, 315].forEach((ang) => {
    const rad = (ang * Math.PI) / 180;
    LN(
      'M ' + (Math.cos(rad) * 68).toFixed(1) + ' ' + (Math.sin(rad) * 68).toFixed(1) +
      ' L ' + (Math.cos(rad) * 124).toFixed(1) + ' ' + (Math.sin(rad) * 124).toFixed(1),
      GOLD_ACCENT,
      ang % 90 === 0 ? 5.5 : 3.8,
      compG,
      { 'stroke-linecap': 'round' }
    );
  });
  const needleG = G({}, compG);
  PA('M 0 -78 L 18 0 L 0 18 L -18 0 Z', MINT_OK, needleG, { stroke: WHITE, 'stroke-width': 2.2 });
  PA('M 0  78 L 14 0 L -14 0 Z', CORAL_ALERT, needleG, { opacity: 0.85 });
  CI(0, 0, 14, GOLD_ACCENT, needleG, { stroke: WHITE, 'stroke-width': 2.6 });
  REV(compG, B + 0.29, 0, 24);

  // 5. RIGHT (`B + 3.65s`): Dungeon Beacon Watchtower Citadel Anchored Flush on Right Quay (`y = 726`)
  const lightIsl = G({ transform: 'translate(1665, 726)' }, env.hero);
  PA('M 0 -365 L -340 -455 L -340 -275 Z', 'rgba(255, 213, 107, 0.20)', lightIsl);
  PA('M -175 0 L -140 -95 L 140 -95 L 175 0 Z', '#1E315E', lightIsl, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  R(-190, -14, 380, 18, KB_STONE_LIGHT, 6, lightIsl, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  PA('M -52 -95 L -34 -325 L 34 -325 L 52 -95 Z', KB_STONE_LIGHT, lightIsl, { stroke: WHITE, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
  R(-42, -368, 84, 44, GOLD_ACCENT, 8, lightIsl, { stroke: WHITE, 'stroke-width': 2.6 });
  PA('M -54 -368 L 0 -418 L 54 -368 Z', TEAL, lightIsl, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  drawAnimCheck(lightIsl, 0, -448, B + 4.45, 26, WHITE, MINT_OK);
  REV(lightIsl, B + 3.65, 24, 0);
  drawMacroInsertLoupe(env.hero, 515, 345, 58, B + 0.65, 'gear', GOLD_ACCENT);
  drawDimensionCallout(env.hero, 650, 1410, 240, B + 1.95, '3 BENTANG REKOMENDASI', GOLD_ACCENT);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const lockU = easeOutBack(clamp01((lt - 0.65) / 1.85));
    const ang = lerp(-42, 62, lockU);
    needleG.setAttribute('transform', 'rotate(' + ang.toFixed(1) + ')');
    animateLeadPresenter(raka,  t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'turnCompassWheel' },
      { t: B + 3.40, dur: 0.75, pose: 'pointRight' }
    ], true, [
      { t: B + 0.00, x:  85, y: 728 },
      { t: B + 0.85, x: 185, y: 728 },
      { t: B + 3.55, x: 185, y: 728 },
      { t: B + 5.10, x: 355, y: 728 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.60, dur: 0.75, pose: 'pointRight' }
    ], false, [
      { t: B + 0.00, x: 235, y: 732 },
      { t: B + 0.85, x: 335, y: 732 },
      { t: B + 3.65, x: 335, y: 732 },
      { t: B + 5.20, x: 695, y: 728 }
    ]);
  });
}

/* ============================================================================
   BLOK 04 · B02 (Slot 3: 45.0..60.0s | VO 00:20.68 – 00:26.88 · dur = 6.20s)
   VO: "Kesenjangan yang sudah diprioritaskan perlu diterjemahkan menjadi opsi-opsi konkret untuk menutupnya."
   POP-UP CARD #1 (CHAPTER 1) + ANALOGI TUNGKU TEMPA DWARVEN PENGUBAH BATU GAP JADI 3 ARTEFAK SOLUSI:
   - Pop-Up #1 (`0.08..1.72s`): "Turn Priority Gaps into Concrete Options"
   - Main Character Raka berjalan masuk dari Gerbang Kiri (`x = 85 -> 195`) menarik tuas Tungku Tempa (`heaveLever`) mengubah Batu Prioritas #1 menjadi 3 Artefak Penutup Celah (✓)
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b02_translate_priority_to_concrete_options', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'workshop_forge');

  // Major Chapter 1 Pop-Up Card (`lt = 0.08..1.72s`)
  addTopicPopUpCard(s, B, 0.08, 1.72, '', 'Turn Priority Gaps into Concrete Options', TEAL_LIGHT);

  // GrowKaz Arcane Blueprint Schematic Vision Behind Dwarven Forge -> 3 Relics (`B + 2.40s`)
  drawArcaneBlueprintOverlay(env.bgMid, 955, 505, 1140, 440, B + 2.40, [
    { x: -490, y:   45, t: B + 2.45, col: CORAL_ALERT },
    { x:  -35, y:    0, t: B + 2.85, col: GOLD_ACCENT },
    { x:  410, y: -170, t: B + 3.35, col: TEAL_LIGHT  },
    { x:  410, y:  -10, t: B + 3.85, col: GOLD_ACCENT },
    { x:  410, y:  150, t: B + 4.35, col: MINT_OK     }
  ], TEAL_LIGHT);

  const raka  = mkInsightChar(env.hero,  85, 780, 0.90, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 1815, 780, 0.88, 'nadia', -1);

  // 1. LEFT (`B + 1.75s`): Iron Mine-Rail Conveyor Carrying Jagged Priority #1 Gap Stone (Anchored flush to `y = 770` floor!)
  const inBelt = G({ transform: 'translate(465, 560)' }, env.hero);
  R(-125, 95, 36, 115, KB_STONE_DARK, 4, inBelt, { stroke: '#4A669C', 'stroke-width': 2.2 });
  R(  89, 95, 36, 115, KB_STONE_DARK, 4, inBelt, { stroke: '#4A669C', 'stroke-width': 2.2 });
  R(-150, 194, 300, 18, KB_STONE_MID, 6, inBelt, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  R(-165, 65, 330, 32, KB_STONE_MID, 16, inBelt, { stroke: TEAL_LIGHT, 'stroke-width': 2.8 });
  [-120, -40, 40, 120].forEach((cx) => CI(cx, 81, 10, GOLD_ACCENT, inBelt));
  PA('M -85 65 L -65 -35 L -10 -75 L 65 -45 L 90 65 Z', KB_STONE_LIGHT, inBelt, { stroke: WHITE, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  PA('M -12 -75 L -2 15 L 14 65', 'none', inBelt, { stroke: CORAL_ALERT, 'stroke-width': 6, 'stroke-linecap': 'round' });
  LN('M 15 -65 L 15 -165', GOLD_ACCENT, 6, inBelt);
  PA('M 18 -165 L 98 -138 L 18 -110 Z', GOLD_ACCENT, inBelt, { stroke: WHITE, 'stroke-width': 2.4 });
  REV(inBelt, B + 1.75, -22, 0);

  // 2. CENTER (`B + 2.45s`): Dwarven Forge Translator Press Anchored Flush on `y = 770` Forge Floor (`520 + 250 = 770`)!
  const machG = G({ transform: 'translate(920, 520)' }, env.hero);
  PA('M -205 250 L -182 182 L 182 182 L 205 250 Z', KB_STONE_MID, machG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  R(-218, 234, 436, 18, KB_STONE_LIGHT, 6, machG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  PA('M -175 185 L -155 -175 L 155 -175 L 175 185 Z', '#16326E', machG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  R(-125, -145, 250, 290, '#0E204A', 24, machG, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
  const leverArm = G({ transform: 'translate(-165, 35)' }, machG);
  LN('M 0 0 L -58 -68', GOLD_ACCENT, 9.0, leverArm, { 'stroke-linecap': 'round' });
  CI(-58, -68, 15, CORAL_ALERT, leverArm, { stroke: WHITE, 'stroke-width': 2.5 });
  const bigGear = G({ transform: 'translate(-28, -18)' }, machG);
  gearShape(bigGear, 0, 0, 72, 34, 10, GOLD_ACCENT, '#16326E');
  const smGear = G({ transform: 'translate(62, 58)' }, machG);
  gearShape(smGear, 0, 0, 46, 20, 8, TEAL_LIGHT, GOLD_ACCENT);
  REV(machG, B + 2.45, 0, 22);

  // 3. RIGHT (`B + 3.35s`, `3.85s`, `4.35s`): 3 Forged Dungeon Solution Relics Emerging 1-by-1 + Motion Text Labels
  drawMotionKeywordBadge(env.hero, 465, 315, B + 1.85, 'KESENJANGAN PRIORITAS', '', CORAL_ALERT);
  drawMotionKeywordBadge(env.hero, 920, 295, B + 2.55, 'TERJEMAHKAN SOLUSI', '', GOLD_ACCENT);
  const outTools = [
    { y: 335, t0: B + 3.35, col: TEAL_LIGHT,  kind: 'puzzle', lbl: '1. UPGRADE FITUR CRM' },
    { y: 495, t0: B + 3.85, col: GOLD_ACCENT, kind: 'pipe',   lbl: '2. INTEGRASI SISTEM' },
    { y: 655, t0: B + 4.35, col: MINT_OK,     kind: 'coach',  lbl: '3. SOP & PELATIHAN'  }
  ];
  outTools.forEach((ot) => {
    const tg = G({ transform: 'translate(1315,' + ot.y + ')' }, env.hero);
    CI(0, 0, 64, '#142E66', tg, { stroke: ot.col, 'stroke-width': 4.0, filter: 'url(#cardShadow)' });
    if (ot.kind === 'puzzle') {
      drawJigsawPiece(tg, 0, 4, 60, 60, ot.col, WHITE, { top: 1, right: 1, bottom: 0, left: 0 });
    } else if (ot.kind === 'pipe') {
      drawPhysicalKey(tg, 4, 0, 0.84, ot.col);
    } else {
      PA('M -40 -6 L 0 -26 L 40 -6 L 0 15 Z', GOLD_ACCENT, tg, { stroke: WHITE, 'stroke-width': 2.5 });
      R(-20, 10, 40, 16, TEAL_LIGHT, 6, tg, { stroke: WHITE, 'stroke-width': 2.0 });
    }
    drawAnimCheck(tg, 52, -44, ot.t0 + 0.55, 20, WHITE, MINT_OK);
    REV(tg, ot.t0, 22, 0);
    drawMotionKeywordBadge(env.hero, 1525, ot.y, ot.t0 + 0.15, ot.lbl, '', ot.col);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    bigGear.setAttribute('transform', 'translate(-28, -18) rotate(' + ((t * 52) % 360).toFixed(1) + ')');
    smGear.setAttribute('transform', 'translate(62, 58) rotate(' + (-(t * 78) % 360).toFixed(1) + ')');
    const levAng = Math.sin(lt * 2.8) * 18;
    leverArm.setAttribute('transform', 'translate(-165, 35) rotate(' + levAng.toFixed(1) + ')');

    animateLeadPresenter(raka,  t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'heaveLever' },
      { t: B + 3.20, dur: 0.70, pose: 'pointRight' }
    ], true, [
      { t: B + 1.35, x:  75, y: 780 },
      { t: B + 2.35, x: 205, y: 780 },
      { t: B + 5.20, x: 205, y: 780 },
      { t: B + 6.15, x: 345, y: 780 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 3.40, dur: 0.70, pose: 'pointLeft' }
    ], false, [
      { t: B + 1.45, x: 1855, y: 780 },
      { t: B + 2.40, x: 1815, y: 780 }
    ]);
  });
}

/* ============================================================================
   BLOK 05 · B03 (Slot 4: 60.0..75.0s | VO 00:26.88 – 00:36.65 · dur = 9.77s)
   VO: "Opsi ini bisa berupa penambahan atau peningkatan fitur pada solusi CRM yang sudah ada,
        integrasi antar-sistem agar data bisa mengalir lintas instrumen komunikasi,"
   ANALOGI DEREK KATROL BENTENG BATU & AKUEDUK PIPA GARGOYLE 3 KANAL (100% BEBAS TEKS!):
   - Kiri (lt=0.27s): Nadia memutar Katrol Derek menurunkan Blok Keystone Emas mengunci Celah Benteng CRM (✓)
   - Kanan (lt=5.37s): Raka memutar Katup Utama membuka 3 Pipa Akueduk (Chat, Suara, Tatap Muka) ke Kolam Pusat (✓)
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'workshop_forge');

  const nadia = mkInsightChar(env.hero, 155, 780, 0.88, 'nadia', 1);
  const raka  = mkInsightChar(env.hero, 1765, 780, 0.88, 'raka', -1);

  // 1. LEFT METAPHOR (`B + 0.27s`): Carved Stone Fortress Battlement + Timber Windlass Crane Dropping Golden Keystone (`560 + 210 = 770` flush!)
  const towerG = G({ transform: 'translate(535, 560)' }, env.hero);
  R(-205, 190, 410, 22, KB_STONE_DARK, 6, towerG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  R(-185, 162, 370, 32, KB_STONE_MID, 14, towerG, { stroke: TEAL_LIGHT, 'stroke-width': 3.2 });
  drawJigsawPiece(towerG, -62, 95, 120, 120, '#183A7A', TEAL_LIGHT, { top: 1, right: 1, bottom: 0, left: 0 });
  drawJigsawPiece(towerG,  62, 95, 120, 120, '#183A7A', TEAL_LIGHT, { top: -1, right: 0, bottom: 0, left: -1 });
  drawJigsawPiece(towerG, -62, -28, 120, 120, '#1E4691', TEAL_LIGHT, { top: 0, right: 1, bottom: -1, left: 0 });
  REV(towerG, B + 0.27, 0, 20);

  const craneG = G({ transform: 'translate(597, 532)', 'data-self-tf': '1' }, env.hero);
  // Overhead timber crane beam & spoked pulley wheel anchored to the ceiling beam (`y = -512`)
  R(-220, -490, 20, 70, KB_WOOD_DARK, 4, craneG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  R(-235, -428, 310, 22, KB_WOOD_DARK, 6, craneG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  CI(0, -412, 24, GOLD_ACCENT, craneG, { stroke: WHITE, 'stroke-width': 2.5 });
  const cableLn = LN('M 0 -412 L 0 -92', GOLD_ACCENT, 5.5, craneG);
  const clawG = G({}, craneG);
  PA('M -36 -92 L 36 -92 L 52 -58 M -36 -92 L -52 -58', 'none', clawG, { stroke: GOLD_ACCENT, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const newPieceG = G({}, craneG);
  drawJigsawPiece(newPieceG, 0, 0, 120, 120, GOLD_ACCENT, WHITE, { top: 0, right: 0, bottom: 1, left: -1 });
  LN('M -22 0 L 22 0 M 0 -22 L 0 22', NAVY_DEEP, 6.5, newPieceG, { 'stroke-linecap': 'round' });
  drawAnimCheck(newPieceG, 62, -62, B + 3.25, 22, WHITE, MINT_OK);
  REV(craneG, B + 0.85, 0, -24);

  // 2. RIGHT METAPHOR (`B + 5.37s`): 3 Stone Aqueduct Flumes Connected by Glass Manifold & Golden Sluice Valve
  const pipeG = G({ transform: 'translate(1285, 535)' }, env.hero);
  R(-280, -22, 560, 44, 'rgba(16, 40, 92, 0.90)', 22, pipeG, { stroke: TEAL_LIGHT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  R(-268, -10, 536, 20, TEAL_LIGHT, 10, pipeG, { opacity: 0.85 });
  const flowDots = [-210, -105, 0, 105, 210].map((dx) => CI(dx, 0, 9, GOLD_ACCENT, pipeG));
  const valveWheel = G({ transform: 'translate(0, 0)' }, pipeG);
  CI(0, 0, 44, '#102454', valveWheel, { stroke: GOLD_ACCENT, 'stroke-width': 6.0 });
  LN('M -38 0 L 38 0 M 0 -38 L 0 38', GOLD_ACCENT, 5.0, valveWheel);
  CI(0, 0, 14, MINT_OK, valveWheel, { stroke: WHITE, 'stroke-width': 2.5 });
  REV(pipeG, B + 5.37, 0, 18);

  [
    { x: -210, t0: B + 5.65, col: TEAL_LIGHT,  kind: 'chat'  },
    { x:    0, t0: B + 6.05, col: GOLD_ACCENT, kind: 'voice' },
    { x:  210, t0: B + 6.45, col: MINT_OK,     kind: 'meet'  }
  ].forEach((sl) => {
    const sg = G({ transform: 'translate(' + sl.x + ', -155)' }, pipeG);
    R(-14, 55, 28, 80, 'rgba(92,225,230,0.48)', 6, sg, { stroke: sl.col, 'stroke-width': 2.5 });
    CI(0, 0, 58, '#132A60', sg, { stroke: sl.col, 'stroke-width': 3.8, filter: 'url(#cardShadow)' });
    if (sl.kind === 'chat') {
      R(-24, -20, 48, 34, sl.col, 10, sg);
      PA('M -8 14 L -18 28 L 4 14 Z', sl.col, sg);
    } else if (sl.kind === 'voice') {
      [-18, -6, 6, 18].forEach((vx, vi) => {
        const vh = vi === 1 || vi === 2 ? 38 : 20;
        R(vx - 3, -vh / 2, 6, vh, sl.col, 3, sg);
      });
    } else {
      CI(-15, -10, 11, sl.col, sg);
      CI(15, -10, 11, WHITE, sg);
      PA('M -32 22 C -32 4 -2 4 -2 22 Z', sl.col, sg);
      PA('M 2 22 C 2 4 32 4 32 22 Z', WHITE, sg);
    }
    REV(sg, sl.t0, 0, -18);
  });

  const tankG = G({ transform: 'translate(0, 145)' }, pipeG);
  // Carved Stone Reservoir Foundation Plinth sitting flush on `y = 770` (`535 + 145 + 90 = 770`)
  PA('M -205 90 L -185 42 L 185 42 L 205 90 Z', KB_STONE_MID, tankG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  R(-218, 74, 436, 18, KB_STONE_LIGHT, 6, tankG, { stroke: MINT_OK, 'stroke-width': 2.4 });
  R(-16, -125, 32, 65, 'rgba(46, 213, 152, 0.55)', 6, tankG, { stroke: MINT_OK, 'stroke-width': 2.6 });
  R(-180, -60, 360, 105, '#12326B', 26, tankG, { stroke: MINT_OK, 'stroke-width': 4.0, filter: 'url(#cardShadow)' });
  R(-156, -24, 312, 48, 'rgba(46, 213, 152, 0.38)', 16, tankG);
  drawAnimCheck(tankG, 0, -6, B + 8.10, 26, WHITE, MINT_OK);
  REV(tankG, B + 7.10, 0, 20);
  drawMacroInsertLoupe(env.hero, 1555, 255, 56, B + 5.45, 'gear', TEAL_LIGHT);
  // Real CRM Feature UI & Omnichannel API Use-Case Cards + Motion Text Badges in Blok 05 (`B03`)
  drawCrmUseCaseCard(env.hero, 535, 255, 248, 92, B + 0.55, 'crm_feature_ui', 'MODUL FITUR CRM', GOLD_ACCENT);
  drawMotionKeywordBadge(env.hero, 535, 172, B + 0.65, 'PENINGKATAN FITUR CRM', '', GOLD_ACCENT);
  drawCrmUseCaseCard(env.hero, 1285, 225, 256, 92, B + 5.45, 'omnichannel_api', 'INTEGRASI OMNICHANNEL', TEAL_LIGHT);
  drawMotionKeywordBadge(env.hero, 1285, 142, B + 5.55, 'INTEGRASI LINTAS INSTRUMEN', '', TEAL_LIGHT);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const dropU = easeOutBack(clamp01((lt - 0.95) / 1.85));
    const py = lerp(-135, 0, dropU);
    newPieceG.setAttribute('transform', 'translate(0,' + py.toFixed(2) + ')');
    clawG.setAttribute('transform', 'translate(0,' + py.toFixed(2) + ')');
    cableLn.setAttribute('d', 'M 0 -412 L 0 ' + (-92 + py).toFixed(2));

    const vRot = clamp01((lt - 5.45) / 2.6) * 360;
    valveWheel.setAttribute('transform', 'rotate(' + vRot.toFixed(2) + ')');
    flowDots.forEach((dot, i) => {
      const xPos = -240 + (((lt * 155) + i * 105) % 480);
      dot.setAttribute('cx', xPos.toFixed(2));
    });

    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'turnCompassWheel' },
      { t: B + 3.10, dur: 0.70, pose: 'pointRight' }
    ], false, [
      { t: B + 0.00, x:  75, y: 780 },
      { t: B + 0.95, x: 175, y: 780 }
    ]);
    animateLeadPresenter(raka,  t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 5.35, dur: 0.70, pose: 'turnCompassWheel' },
      { t: B + 8.00, dur: 0.70, pose: 'pointLeft' },
      { t: B + 8.65, dur: 0.55, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x: 1840, y: 780 },
      { t: B + 1.15, x: 1725, y: 780 },
      { t: B + 8.60, x: 1725, y: 780 },
      { t: B + 9.72, x: 1865, y: 780 }
    ]);
  });
}

/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | VO 00:36.65 – 00:41.95 · dur = 5.30s)
   VO: "atau penyesuaian proses kerja dan pelatihan pengguna tanpa harus mengubah sistem itu sendiri."
   ANALOGI KAPAL DAYUNG NAGA DUNGEON (SOLVED TWO-HANDED OAR GRIP + PERAHU MELAJU LINTAS KANAL & TRANSISI KARAKTER!):
   - Kedua pendayung (Nadia & Artificer CS) berdiri di dalam lambung kapal & tangan mereka menggenggam langsung tangkai + T-handle dayung panjang (`oar1`, `oar2`) yang berporos di cincin kuningan bibir perahu!
   - Perahu Naga melaju kencang sejauh `500px` melintasi kanal bawah tanah (`glideX: 430 -> 930`), lalu berlabuh di Dermaga Kanan (`x = 1480`) di mana Main Character Raka melangkah turun dari haluan perahu menuju Gerbang Kanan sebagai transisi perpindahan scene!
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b04_workflow_sop_and_user_training', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'harbor_sea');

  // Left Embarkation Quay (`x = -260..240`) & Right Destination Quay (`x = 1490..2240`) for Boat-to-Quay Scene Transition!
  const canalQuaysG = G({}, env.bgMid);
  PA('M -260 705 L 220 705 L 250 1240 L -260 1240 Z', '#152347', canalQuaysG, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  R(-260, 692, 488, 20, KB_STONE_MID, 6, canalQuaysG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  PA('M 1490 705 L 2240 705 L 2240 1240 L 1465 1240 Z', '#152347', canalQuaysG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  R(1482, 692, 758, 20, KB_STONE_MID, 6, canalQuaysG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  R(1498, 636, 26, 60, KB_WOOD_DARK, 5, canalQuaysG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });

  const boatWrap = G({ transform: 'translate(430, 648)', 'data-self-tf': '1' }, env.hero);

  // Inner Hull Back Bench & Floor (drawn behind crew so crew stands INSIDE the boat hull, not on top of the rail!)
  PA('M -495 -6 L 510 -6 L 435 95 L -415 95 Z', '#3D2512', boatWrap, { stroke: KB_WOOD_DARK, 'stroke-width': 2.5 });

  // Crew characters positioned INSIDE the hull (`y = 64`) so gunwale (`y = 0`) sits naturally across their lower legs
  const rower1    = mkInsightChar(boatWrap, -245, 64, 0.84, 'nadia', 1);
  const rower2    = mkInsightChar(boatWrap,   35, 64, 0.84, 'agent_cs', 1);
  const coachRaka = mkInsightChar(boatWrap,  345, 52, 0.88, 'raka', 1);

  // Outer Ornate Wooden Dragon-Prow Dungeon Galley Hull (drawn OVER the crew's lower shins/boots so they are inside the boat!)
  const hullFrontG = G({}, boatWrap);
  PA('M -530 0 L 545 0 L 450 118 L -440 118 Z', KB_WOOD_LIGHT, hullFrontG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.5,
    filter: 'url(#cardShadow)'
  });
  R(-495, -14, 1010, 18, GOLD_ACCENT, 9, hullFrontG);
  PA('M 510 -10 C 565 -45 595 -115 545 -155 L 595 -135 L 575 -95 L 615 -80 L 555 -40 L 545 10 Z', GOLD_ACCENT, hullFrontG, {
    stroke: WHITE,
    'stroke-width': 2.6
  });
  CI(565, -118, 5.5, TEAL_LIGHT, hullFrontG);
  PA('M -515 0 C -555 -45 -565 -105 -525 -140 L -495 -115 C -520 -80 -515 -35 -485 0 Z', KB_WOOD_DARK, hullFrontG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 2.6
  });
  [-340, -105, 165, 395].forEach((sx, si) => {
    CI(sx, 48, 26, si % 2 === 0 ? '#163868' : '#1E6E7C', hullFrontG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
    CI(sx, 48, 9, GOLD_ACCENT, hullFrontG);
  });

  // Helper to build a Solved Full-Length Oar (`260px` total length) pivoted at gunwale oarlock `(pivotX, -8)`
  // whose upper T-handle (`0, -102`) sits directly inside the rower's two gripping hands (`y = -110`)!
  function buildSolvedOar(pivotX) {
    // Brass Oarlock Thole Ring on Gunwale
    CI(pivotX, -8, 12, '#243558', hullFrontG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
    const oarG = G({ transform: 'translate(' + pivotX + ', -8)' }, hullFrontG);
    // Full-length wooden & gold oar shaft from upper T-grip (`0, -102` in hands!) through oarlock (`0, 0`) into water (`-68, +138`)
    LN('M 0 -102 L -68 138', KB_WOOD_DARK, 12.0, oarG, { 'stroke-linecap': 'round' });
    LN('M 0 -102 L -68 138', GOLD_ACCENT,   7.5, oarG, { 'stroke-linecap': 'round' });
    // Upper Ergonomic T-Grip Handle + Wrapped Finger Knuckle Clasps right at `(0, -102)` so hands visibly hold the oar!
    R(-18, -109, 36, 11, KB_WOOD_DARK, 5, oarG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
    // Sculpted Finger-Grip Clasps wrapped over the T-handle & upper shaft (`solveGrip` contact!)
    R(-13, -106, 11, 14, '#FFFFFF', 5, oarG, { stroke: '#102348', 'stroke-width': 1.8 });
    R(  2, -96,  11, 14, '#FFFFFF', 5, oarG, { stroke: '#102348', 'stroke-width': 1.8 });
    // Brass Oar Collar at Pivot `(0, 0)`
    R(-9, -6, 18, 12, GOLD_ACCENT, 4, oarG, { stroke: WHITE, 'stroke-width': 1.8 });
    // Hydrodynamic Teal & Gold Paddle Blade dipping into the canal (`-68, 138`)
    const bladeG = G({ transform: 'translate(-68, 138) rotate(26)' }, oarG);
    PA('M 0 -26 C 19 -14 22 22 0 38 C -22 22 -19 -14 0 -26 Z', TEAL_LIGHT, bladeG, { stroke: WHITE, 'stroke-width': 2.6 });
    LN('M 0 -20 L 0 26', GOLD_ACCENT, 3.0, bladeG, { 'stroke-linecap': 'round' });
    // Water entry ripple around blade
    EL(-68, 144, 34, 9, 'rgba(92, 225, 230, 0.42)', oarG, { stroke: WHITE, 'stroke-width': 1.8 });
    return oarG;
  }

  const oar1 = buildSolvedOar(-208);
  const oar2 = buildSolvedOar(  72);

  // 1. Real CRM SOP Workflow Use-Case Card & Motion Text (`B + 0.25s`, "penyesuaian proses kerja") — mounted in upper cavern sky with 0% overlap!
  drawCrmUseCaseCard(env.hero, 560, 215, 242, 92, B + 0.25, 'sop_flowchart', 'ALUR KERJA (SOP)', TEAL_LIGHT);
  drawMotionKeywordBadge(env.hero, 560, 132, B + 0.35, '1. PENYESUAIAN PROSES', '', TEAL_LIGHT);

  // 2. Real CS Agent Training Use-Case Card & Motion Text (`B + 1.82s`, "dan pelatihan pengguna")
  drawCrmUseCaseCard(env.hero, 1140, 215, 248, 92, B + 1.82, 'agent_training', 'PELATIHAN PENGGUNA', GOLD_ACCENT);
  drawMotionKeywordBadge(env.hero, 1140, 132, B + 1.92, '2. PELATIHAN TIM CS', '', GOLD_ACCENT);

  // 3. Intact CRM System Hull Badge & Bow Speed Wake (`B + 3.05s`, "tanpa harus mengubah sistem itu sendiri")
  drawMotionKeywordBadge(boatWrap, 125, 58, B + 3.05, 'SISTEM CRM TETAP UTUH', '', MINT_OK);
  const speedWake = G({ transform: 'translate(535, 45)' }, boatWrap);
  PA('M 0 40 Q 85 10 165 45', 'none', speedWake, { stroke: TEAL_LIGHT, 'stroke-width': 6, 'stroke-linecap': 'round' });
  PA('M -40 70 Q 65 45 145 75', 'none', speedWake, { stroke: WHITE, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  drawAnimCheck(speedWake, -30, -72, B + 3.55, 28, WHITE, MINT_OK);
  REV(speedWake, B + 3.05, 20, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    // Synchronized Rowing Stroke (`2.6 rad/s` locked 1:1 with `rowBoatSync` pose so BOTH hands smoothly grip the oar T-handle!)
    const rowSin = Math.sin(lt * 2.6);
    const rowAng = rowSin * 18;
    const handleShiftX = -rowSin * 28;
    oar1.setAttribute('transform', 'translate(-208, -8) rotate(' + rowAng.toFixed(2) + ')');
    oar2.setAttribute('transform', 'translate(72, -8) rotate(' + rowAng.toFixed(2) + ')');

    // Full 510px forward boat voyage across the canal (`430 -> 940`), docking at the Right Quay at `lt = 4.10s`!
    const sailU = easeInOutCubic(clamp01(lt / 4.15));
    const glideX = lerp(430, 940, sailU);
    const bobY = 648 + Math.sin(lt * 2.2) * 3.2;
    boatWrap.setAttribute('transform', 'translate(' + glideX.toFixed(2) + ',' + bobY.toFixed(2) + ')');

    animateLeadPresenter(rower1, t, B, [{ t: B, dur: 0, pose: 'rowBoatSync' }], false);
    animateLeadPresenter(rower2, t, B, [{ t: B, dur: 0, pose: 'rowBoatSync' }], false);
    // Lock rower1 & rower2 upper body and both arms (`Larm` & `Rarm`) directly onto the oar T-handle (`solveGrip` 1:1 tracking!)
    [rower1, rower2].forEach((rw) => {
      if (rw && rw.torso && rw.Larm && rw.Rarm && rw.Lfore && rw.Rfore) {
        rw.torso.r = 8 + rowSin * 10; rw.torso.apply();
        rw.Larm.r  = -38 + rowSin * 16; rw.Larm.apply();
        rw.Lfore.r = -16 - rowSin * 10; rw.Lfore.apply();
        rw.Rarm.r  =   6 + rowSin * 16; rw.Rarm.apply();
        rw.Rfore.r =   6 - rowSin * 10; rw.Rfore.apply();
        rw.root.x  = handleShiftX * 0.35; rw.root.apply();
      }
    });

    // At `lt = 3.40..5.15s`, Main Character Raka steps off the Dragon Galley onto the Right Quay and strides smoothly toward the Right Exit Portal!
    animateLeadPresenter(coachRaka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 1.80, dur: 0.65, pose: 'pointLeft' },
      { t: B + 3.40, dur: 0.55, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x: 345, y: 44 },
      { t: B + 3.40, x: 355, y: 44 },
      { t: B + 5.15, x: 635, y: 44 }
    ]);
  });
}

/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | VO 00:41.95 – 00:48.19 · dur = 6.24s)
   VO: "Menutup kesenjangan lewat kustomisasi sistem perlu mempertimbangkan risiko kompleksitas pemeliharaan di masa depan."
   ANALOGI MENARA BOILER KUSTOMISASI KUSUT & MEKANIS BERKERINGAT MENYERET BOLA BESI "1 TON":
   - Tanpa Pop-Up Teks! Fokus langsung pada Menara Boiler Tambal-Sulam Berasap (`lt=0.29s`)
   - Mekanis Dungeon berkeringat realistis (`sweat: true`) menyeret Bola Besi "1 TON" (`dragHeavyChain`, `lt=2.65s`) sementara Main Character Raka berjalan masuk memperingatkan
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_burden', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'workshop_forge', [{ t0: 2.60, t1: 6.20 }]);

  // 1. LEFT (`B + 0.29s`): Patchwork Over-Customized Steampunk Boiler Tower Anchored Flush on `y = 770` Forge Floor (`505 + 265 = 770`)!
  const tangleTower = G({ transform: 'translate(465, 505)' }, env.hero);
  PA('M -205 265 L -180 205 L 180 205 L 205 265 Z', KB_STONE_MID, tangleTower, { stroke: CORAL_ALERT, 'stroke-width': 3.2 });
  R(-218, 248, 436, 18, KB_STONE_LIGHT, 6, tangleTower, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  R(-175, -210, 350, 420, '#1D2242', 30, tangleTower, { stroke: CORAL_ALERT, 'stroke-width': 4.2, filter: 'url(#cardShadow)' });
  R(-145, -175, 125, 95, '#2A3358', 10, tangleTower, { stroke: GOLD_ACCENT, 'stroke-width': 2.2, transform: 'rotate(-6 -80 -125)' });
  R(  15,   45, 130, 105, '#2A3358', 10, tangleTower, { stroke: TEAL_LIGHT, 'stroke-width': 2.2, transform: 'rotate(8 80 95)' });
  PA('M -125 -130 C -20 -195 45 -40 125 -110 C 165 -20 -95 60 115 130', 'none', tangleTower, {
    stroke: GOLD_ACCENT,
    'stroke-width': 13,
    'stroke-linecap': 'round'
  });
  const gA = gearShape(tangleTower, -65, -55, 62, 26, 9, CORAL_ALERT, '#151933');
  const gB = gearShape(tangleTower,  52, -10, 54, 22, 8, GOLD_ACCENT, '#151933');
  const gC = gearShape(tangleTower, -25,  82, 48, 20, 8, TEAL_LIGHT,  '#151933');
  CI(-95, -165, 26, 'rgba(150, 151, 153, 0.55)', tangleTower);
  CI( 85, -150, 32, 'rgba(150, 151, 153, 0.50)', tangleTower);
  CI( 15, -185, 22, 'rgba(150, 151, 153, 0.45)', tangleTower);
  REV(tangleTower, B + 0.29, -22, 0);
  drawCrmUseCaseCard(env.hero, 465, 222, 248, 92, B + 0.42, 'custom_code_debt', 'KUSTOMISASI KODE RUMIT', CORAL_ALERT);
  drawMotionKeywordBadge(env.hero, 465, 138, B + 0.52, 'KUSTOMISASI BERLEBIH', '', CORAL_ALERT);

  // 2. CENTER-RIGHT (`B + 2.65s`): Exhausted Mechanist with Realistic Head-Attached Sweat Dragging "1 TON" Ball & Chain!
  const techStrain = mkInsightChar(env.hero, 960, 780, 0.92, 'staff_manual', -1, { sweat: true, sweatCol: TEAL_LIGHT });
  const rakaWarn   = mkInsightChar(env.hero, 1840, 780, 0.88, 'raka', -1);

  const ballChainG = G({ transform: 'translate(1395, 600)' }, env.hero);
  [-340, -285, -230, -175].forEach((cx, ci) => {
    const cy = 145 - ci * 22;
    R(cx, cy, 48, 22, SLATE_LIGHT, 11, ballChainG, {
      fill: 'none',
      stroke: SLATE_LIGHT,
      'stroke-width': 7.5,
      transform: 'rotate(' + (-20 + (ci % 2) * 14) + ' ' + (cx + 24) + ' ' + (cy + 11) + ')'
    });
  });
  EL(0, 172, 145, 24, 'rgba(5, 10, 25, 0.65)', ballChainG);
  CI(0, 20, 148, '#1A233B', ballChainG, { stroke: CORAL_ALERT, 'stroke-width': 5.0, filter: 'url(#cardShadow)' });
  CI(-48, -32, 34, 'rgba(253, 254, 254, 0.12)', ballChainG);
  R(-92, -6, 184, 54, '#0D1326', 14, ballChainG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  TX(0, 32, '1 TON', 34, GOLD_ACCENT, ballChainG, { weight: 600, 'letter-spacing': '0.06em' });
  drawAnimCross(ballChainG, 118, -98, B + 4.35, 26, WHITE, CORAL_ALERT);
  REV(ballChainG, B + 2.65, 24, 0);
  drawTimeStopFreezeFX(env.hero, 1395, 365, B + 2.75, B + 6.10, 'RISK // BEBAN PEMELIHARAAN', CORAL_ALERT);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const rot = (lt * 32) % 360;
    gA.setAttribute('transform', 'translate(-65, -55) rotate(' + rot.toFixed(2) + ')');
    gB.setAttribute('transform', 'translate(52, -10) rotate(' + (-rot * 1.15).toFixed(2) + ')');
    gC.setAttribute('transform', 'translate(-25, 82) rotate(' + (rot * 0.85).toFixed(2) + ')');

    animateLeadPresenter(techStrain, t, B, [{ t: B, dur: 0, pose: 'dragHeavyChain' }], false, [
      { t: B + 0.00, x: 990, y: 780 },
      { t: B + 4.80, x: 935, y: 780 }
    ]);
    animateLeadPresenter(rakaWarn, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'pointLeft' },
      { t: B + 5.10, dur: 0.55, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x: 1840, y: 780 },
      { t: B + 1.20, x: 1695, y: 780 },
      { t: B + 5.05, x: 1695, y: 780 },
      { t: B + 6.15, x: 1845, y: 780 }
    ]);
  });
}

/* ============================================================================
   BLOK 08 · B06 (Slot 7: 105.0..120.0s | VO 00:48.19 – 01:00.47 · dur = 12.28s)
   VO: "Pada banyak kasus, penyesuaian proses kerja atau pelatihan justru menjadi opsi yang lebih proporsional
        dibandingkan menambah kustomisasi pada sistem, terutama untuk kesenjangan yang sifatnya bukan kesenjangan fungsional murni."
   FULL-FRAME NERACA PROPORSIONAL (0–5.85s) → SPLIT-SCREEN MESIN MONSTER RAKSASA (5.85s+):
   - Kiri: Main Character Raka & Nadia di samping Neraca Emas Katedral menopang Ikon SOP & Topi Pelatihan secara seimbang di atas lantai batu `y = 768` (✓)
   - Kanan (Split-Screen lt=5.85s): Lantai Batu Dungeon Berkesinambungan (`y = 768..1240`) + Mesin Monster vs Kerikil Kecil (✕)
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b06_proportional_sop_vs_overcustomization', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'meadow_day');

  // 1. FULL-FRAME HERO WRAP (`0.00..5.85s` centered at `960`, glides to `485` at 1.00x scale so feet & pedestal stay flush on `y = 768`!)
  const leftHeroG = G({ transform: 'translate(960, 520)', 'data-self-tf': '1' }, env.hero);
  const raka  = mkInsightChar(leftHeroG, -415, 248, 0.88, 'raka', 1);
  const nadia = mkInsightChar(leftHeroG, -255, 248, 0.84, 'nadia', 1);

  const scaleBase = G({ transform: 'translate(105, 28)' }, leftHeroG);
  // Carved stone plinth sitting flush on `y = 768` (`520 + 28 + 220 = 768`)
  R(-95, 202, 190, 20, KB_STONE_LIGHT, 6, scaleBase, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  PA('M -68 204 L 0 16 L 68 204 Z', TEAL, scaleBase, { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  R(-220, 10, 440, 18, GOLD_ACCENT, 9, scaleBase, { stroke: WHITE, 'stroke-width': 2.5 });
  CI(0, 19, 22, MINT_OK, scaleBase, { stroke: WHITE, 'stroke-width': 3.0 });
  REV(scaleBase, B + 0.45, 0, 20);

  const panSop = G({ transform: 'translate(-172, 20)' }, scaleBase);
  LN('M 0 0 L -42 95 M 0 0 L 42 95', GOLD_ACCENT, 3.5, panSop);
  R(-68, 95, 136, 16, TEAL_LIGHT, 8, panSop);
  CI(0, 48, 44, '#132C62', panSop, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  R(-20, 24, 40, 48, WHITE, 6, panSop);
  LN('M -10 38 L 12 38 M -10 50 L 12 50 M -10 62 L 6 62', TEAL, 3.5, panSop, { 'stroke-linecap': 'round' });
  REV(panSop, B + 1.15, -18, 0);
  drawMotionKeywordBadge(scaleBase, -172, 168, B + 1.25, 'PENYESUAIAN SOP', '', TEAL_LIGHT);

  const panTrn = G({ transform: 'translate(172, 20)' }, scaleBase);
  LN('M 0 0 L -42 95 M 0 0 L 42 95', GOLD_ACCENT, 3.5, panTrn);
  R(-68, 95, 136, 16, GOLD_ACCENT, 8, panTrn);
  CI(0, 48, 44, '#132C62', panTrn, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  PA('M -28 44 L 0 28 L 28 44 L 0 60 Z', GOLD_ACCENT, panTrn, { stroke: WHITE, 'stroke-width': 2.0 });
  R(-16, 56, 32, 12, TEAL_LIGHT, 4, panTrn);
  REV(panTrn, B + 2.15, 18, 0);
  drawMotionKeywordBadge(scaleBase, 172, 168, B + 2.25, 'PELATIHAN TIM', '', GOLD_ACCENT);

  drawAnimCheck(scaleBase, 0, -58, B + 4.35, 28, WHITE, MINT_OK);
  drawMotionKeywordBadge(scaleBase, 0, -138, B + 3.10, 'OPSI PROPORSIONAL', 'NON-FUNGSIONAL MURNI', MINT_OK);

  // 2. RIGHT SPLIT-SCREEN WIPE (`lt = 5.85s` on "dibandingkan"): Unified Midnight-Slate Dungeon Chamber + Flush Stone Floor (`y = 768..1240`)!
  const splitRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(968, -120, 1180, 1360, '#0E1734', 0, splitRightG);
  for (let row = 0; row < 9; row++) {
    const ry = 40 + row * 84;
    LN('M 972 ' + ry + ' L 2100 ' + ry, 'rgba(6, 10, 24, 0.55)', 3.0, splitRightG);
  }
  R(968, 768, 1180, 472, '#0F1834', 0, splitRightG);
  R(968, 768, 1180, 22, '#243766', 0, splitRightG, { stroke: CORAL_ALERT, 'stroke-width': 3.2 });
  for (let fx = 990; fx <= 1980; fx += 220) {
    R(fx, 798, 204, 88, '#172448', 10, splitRightG, { stroke: '#314778', 'stroke-width': 2.4 });
  }
  drawDungeonChain(splitRightG, 1085, 20, 6, 0.85);
  drawDungeonTorch(splitRightG, 1825, 290, 0.90, 1.5);
  LN('M 968 -80 L 968 1240', GOLD_ACCENT, 7, splitRightG);

  const monsterMach = G({ transform: 'translate(1365, 555)' }, splitRightG);
  R(-215, 185, 430, 28, KB_STONE_MID, 8, monsterMach, { stroke: CORAL_ALERT, 'stroke-width': 3.0 });
  R(-195, -165, 390, 350, '#1A2850', 28, monsterMach, { stroke: CORAL_ALERT, 'stroke-width': 4.0, filter: 'url(#cardShadow)' });
  gearShape(monsterMach, -95, -75, 68, 28, 10, CORAL_ALERT, '#0E1734');
  gearShape(monsterMach,  75, -65, 58, 24,  8, GOLD_ACCENT, '#0E1734');
  gearShape(monsterMach, -20,  45, 74, 30, 10, '#969799',    '#0E1734');
  gearShape(monsterMach, 105,  65, 46, 18,  8, CORAL_ALERT, '#0E1734');
  R(-145, -225, 36, 65, SLATE_LIGHT, 6, monsterMach);
  R(  95, -225, 36, 65, SLATE_LIGHT, 6, monsterMach);
  CI(-127, -255, 28, 'rgba(150,151,153,0.50)', monsterMach);
  CI( 113, -255, 32, 'rgba(150,151,153,0.50)', monsterMach);
  drawAnimCross(monsterMach, 155, -135, B + 7.45, 28, WHITE, CORAL_ALERT);
  REV(monsterMach, B + 6.30, 22, 0);
  drawCrmUseCaseCard(splitRightG, 1365, 212, 256, 92, B + 6.45, 'custom_code_debt', 'OVER-CUSTOMIZATION', CORAL_ALERT);

  const staffOver = mkInsightChar(splitRightG, 1755, 768, 0.86, 'staff_manual', -1, { sweat: true, sweatCol: CORAL_ALERT });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const splitU = easeInOutCubic(clamp01((lt - 5.85) / 0.62));
    const hx = lerp(960, 485, splitU);
    leftHeroG.setAttribute('transform', 'translate(' + hx.toFixed(2) + ', 520)');
    splitRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(2) + ', 0)');

    animateLeadPresenter(raka,      t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.10, dur: 0.70, pose: 'pointRight' }
    ], true, [
      { t: B + 0.00, x: -515, y: 248 },
      { t: B + 1.00, x: -425, y: 248 }
    ]);
    animateLeadPresenter(nadia,     t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.20, dur: 0.70, pose: 'pointRight' }
    ], false, [
      { t: B + 0.00, x: -315, y: 248 },
      { t: B + 1.00, x: -225, y: 248 }
    ]);
    animateLeadPresenter(staffOver, t, B, [{ t: B, dur: 0, pose: 'confused' }], false);
  });
}

/* ============================================================================
   BLOK 09 · TH03 (Slot 8: 120.0..135.0s | VO 01:00.47 – 01:06.65 · dur = 6.18s)
   VO: "Setiap opsi yang sudah disusun perlu dinilai kelayakannya sebelum diajukan sebagai rekomendasi akhir."
   POP-UP CARD #2 (CHAPTER 2) + JEMBATAN VIADUK 3 GERBANG SARINGAN DUNGEON:
   - Pop-Up #2 (`0.08..1.72s`): "Feasibility & Customer Impact Check"
   - Main Character Raka & Nadia berjalan dari Gerbang Kiri menaiki tangga Viaduk Batu menyalakan 3 Gerbang Saringan Kelayakan!
============================================================================ */
{
  const B = 120.0;
  const s = createStage('th03_feasibility_assessment_gate_ots', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'castle_bridge');

  // Major Chapter 2 Pop-Up Card (`lt = 0.08..1.72s`)
  addTopicPopUpCard(s, B, 0.08, 1.72, '', 'Feasibility & Customer Impact Check', GOLD_ACCENT);
  drawOtsForegroundSilhouette(s, 'left', GOLD_ACCENT);
  drawDimensionCallout(env.hero, 585, 1625, 195, B + 2.10, '3 GERBANG UJI KELAYAKAN', GOLD_ACCENT);

  const raka  = mkInsightChar(env.hero,  95, 768, 0.90, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 235, 768, 0.85, 'nadia', 1);

  // Monumental Arched Stone Viaduct Bridge (`x = 460..1820`) Anchored Flush onto the `y = 768` Stone Floor!
  const viaductG = G({}, env.bgMid);
  R(395, 734, 95, 34, KB_STONE_MID, 6, viaductG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  R(425, 700, 75, 34, KB_STONE_LIGHT, 6, viaductG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  PA('M 465 768 L 465 665 L 1810 665 L 1810 768 L 1665 768 A 110 72 0 0 0 1445 768 L 1245 768 A 110 72 0 0 0 1025 768 L 825 768 A 110 72 0 0 0 605 768 Z', '#1D2D56', viaductG, {
    stroke: '#4A6498',
    'stroke-width': 3.0
  });
  R(455, 655, 1365, 26, KB_STONE_MID, 10, viaductG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  [535, 925, 1345, 1735].forEach((px) => {
    R(px - 65, 752, 130, 20, KB_STONE_LIGHT, 6, viaductG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  });

  // Gate 1 (`B + 1.80s`, x = 680)
  const gate1 = G({ transform: 'translate(680, 505)' }, env.hero);
  PA('M -95 150 L -95 -140 A 95 95 0 0 1 95 -140 L 95 150 L 55 150 L 55 -120 A 55 55 0 0 0 -55 -120 L -55 150 Z', KB_STONE_LIGHT, gate1, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-108, 138, 216, 16, KB_STONE_MID, 5, gate1, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
  CI(-32, 35, 22, TEAL_LIGHT, gate1, { stroke: WHITE, 'stroke-width': 2.5 });
  CI( 28, 95, 22, CORAL_ALERT, gate1, { stroke: WHITE, 'stroke-width': 2.5 });
  CI(  4, 52, 24, GOLD_ACCENT, gate1, { stroke: WHITE, 'stroke-width': 2.5 });
  REV(gate1, B + 1.80, 0, 20);
  drawMotionKeywordBadge(env.hero, 680, 285, B + 1.90, '1. OPSI TERKUMPUL', '', TEAL_LIGHT);

  // Gate 2 (`B + 2.55s`, x = 1090)
  const gate2 = G({ transform: 'translate(1090, 505)' }, env.hero);
  PA('M -95 150 L -95 -140 A 95 95 0 0 1 95 -140 L 95 150 L 55 150 L 55 -120 A 55 55 0 0 0 -55 -120 L -55 150 Z', '#1D3F7A', gate2, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.8,
    filter: 'url(#cardShadow)'
  });
  R(-108, 138, 216, 16, KB_STONE_MID, 5, gate2, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  [-30, 0, 30].forEach((gx) => LN('M ' + gx + ' -120 L ' + gx + ' 40', GOLD_ACCENT, 4.0, gate2));
  CI(-18, 72, 22, TEAL_LIGHT, gate2, { stroke: WHITE, 'stroke-width': 2.5 });
  CI( 24, 65, 26, GOLD_ACCENT, gate2, { stroke: WHITE, 'stroke-width': 2.5 });
  REV(gate2, B + 2.55, 0, 20);
  drawMotionKeywordBadge(env.hero, 1090, 285, B + 2.65, '2. SARINGAN KELAYAKAN', '', GOLD_ACCENT);

  // Gate 3 (`B + 3.63s`, x = 1520)
  const gate3 = G({ transform: 'translate(1520, 505)' }, env.hero);
  PA('M -105 150 L -105 -150 A 105 105 0 0 1 105 -150 L 105 150 L 62 150 L 62 -125 A 62 62 0 0 0 -62 -125 L -62 150 Z', '#143868', gate3, {
    stroke: MINT_OK,
    'stroke-width': 4.2,
    filter: 'url(#cardShadow)'
  });
  R(-118, 138, 236, 16, KB_STONE_MID, 5, gate3, { stroke: MINT_OK, 'stroke-width': 2.2 });
  R(-48, 75, 96, 65, KB_STONE_MID, 10, gate3, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  CI(0, 12, 44, GOLD_ACCENT, gate3, { stroke: WHITE, 'stroke-width': 3.5 });
  PA('M 0 -18 L 8 0 L 28 0 L 12 12 L 18 30 L 0 18 L -18 30 L -12 12 L -28 0 L -8 0 Z', WHITE, gate3);
  drawAnimCheck(gate3, 0, -242, B + 4.45, 26, WHITE, MINT_OK);
  REV(gate3, B + 3.63, 0, 22);
  drawMotionKeywordBadge(env.hero, 1520, 325, B + 3.75, '3. REKOMENDASI LAYAK', '', MINT_OK);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(raka,  t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'heaveLever' },
      { t: B + 2.60, dur: 0.70, pose: 'pointRight' },
      { t: B + 4.45, dur: 0.60, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 1.40, x:  95, y: 768 },
      { t: B + 2.40, x: 195, y: 768 },
      { t: B + 4.40, x: 195, y: 768 },
      { t: B + 6.05, x: 455, y: 656 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.20, dur: 0.70, pose: 'pointRight' },
      { t: B + 4.45, dur: 0.60, pose: 'walkAdventureRight' }
    ], false, [
      { t: B + 1.40, x: 255, y: 768 },
      { t: B + 2.40, x: 345, y: 768 },
      { t: B + 4.40, x: 345, y: 768 },
      { t: B + 6.05, x: 565, y: 656 }
    ]);
  });
}
