import fs from 'fs';

const src = fs.readFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/scenes_kb3_lu3_recommendation.js', 'utf8');
const lines = src.split('\n');
const basePart = lines.slice(0, 1555).join('\n');

const motionformatToolkit = `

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
`;

fs.writeFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/_core_char_rig.js', basePart + '\n' + motionformatToolkit, 'utf8');
console.log('Successfully wrote _core_char_rig.js (' + (basePart.length + motionformatToolkit.length) + ' bytes)');
