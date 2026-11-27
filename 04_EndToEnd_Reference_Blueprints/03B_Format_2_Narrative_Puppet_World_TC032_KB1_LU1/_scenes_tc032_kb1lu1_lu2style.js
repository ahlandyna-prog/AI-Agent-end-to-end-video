/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU2 / LU3 ENGINE & PANORAMIC CHARACTER CHOREOGRAPHY
   - 12 Panoramic Multi-Zone Living Worlds (W01 .. W12) seamlessly spanning all 31 Shots (01A .. 10D)
   - 100% Authentic mkKurzChar & mkKurzSeatedActor (#tpl-boy/girl-normal 0.255 locked head, 5-finger hands)
   - 0% Long Floating Bottom/Top HUD Ribbon (Removed!) -> Scene-Integrated TypewriterTitlePill, drawSolidPill, drawKineticStat
   - Smooth Panoramic Camera Tracks (KEYS[st.id], locked cy) + 0.66s Zero-Rewind Inter-World Transitions
   - 1:1 Millisecond-Accurate Word Sync to VO_KB1V1_master.json (221.07s / 6,632 frames @ 30fps)
============================================================================ */

// 1. Custom TC-032 Character Attire & 2.5D 3/4 Parametric Head-Turn Controller (Built on Authentic LU2/LU3 Rig!)
function bindZoneEnvelope(node, tEnter, tExit, fadeInDur = 0.40, fadeOutDur = 0.40) {
  if (!node) return node;
  ANIM((t) => {
    let op = 1.0;
    if (tEnter !== null && tEnter !== undefined && fadeInDur > 0) {
      op *= easeInOutCubic(clamp01((t - (tEnter - fadeInDur * 0.5)) / fadeInDur));
    }
    if (tExit !== null && tExit !== undefined && fadeOutDur > 0) {
      op *= (1.0 - easeInOutCubic(clamp01((t - (tExit - fadeOutDur * 0.5)) / fadeOutDur)));
    }
    node.setAttribute('opacity', op.toFixed(3));
    node.style.display = op <= 0.008 ? 'none' : '';
  });
  return node;
}

// 3-Layer Anatomical Upright Magnifying Glass Grip (Rule 6 — Palm Behind, Upright Handle & Lens Middle, 4 Curled Fingers & Thumb In Front!)
function attachAnatomicalMagnifierRight(ch) {
  if (!ch || !ch.Rhand || !ch.Rhand.el) return null;
  const handEl = ch.Rhand.el;
  // Promote Rarm.el to topmost layer of torso.el (above torso coat AND above head.el)
  if (ch.Rarm && ch.Rarm.el && ch.torso && ch.torso.el) {
    ch.torso.el.appendChild(ch.Rarm.el);
  }
  // Hide default downward-hanging palm & finger lines so fingers never protrude upside-down when forearm bends upward
  Array.from(handEl.children).forEach((child) => child.setAttribute('display', 'none'));

  const holdG = G({ transform: 'rotate(12)', 'data-keep-facial-detail': '1' }, handEl);

  // Layer 1 (Behind Handle): Seamless #FDFEFE Studio Wrist & Cupped Palm Heel emerging from sleeve cuff (0,0)
  CI(0, 2, 11.8, '#FDFEFE', holdG);
  R(-11.5, -28, 23, 32, '#FDFEFE', 11, holdG);

  // Layer 2 (Middle): Upright Walnut Handle + Gold Brass Collar + Translucent Cyan Optical Magnifier Lens above hand
  R(-6.5, -52, 13, 56, '#7A4924', 6.5, holdG);
  R(-3.2, -48, 3.2, 48, '#C98A55', 1.6, holdG);
  R(-9.0, -58, 18, 10, KK.GOLD_WARM, 4.5, holdG);
  // Outer Lens Rim & Glass at (0, -106)
  CI(0, -106, 48, 'rgba(92, 225, 230, 0.22)', holdG, {
    'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '8.5'
  });
  CI(0, -106, 39, 'none', holdG, {
    'data-keep-facial-detail': '1', stroke: '#FFFFFF', 'stroke-width': '2.4', opacity: '0.55'
  });
  PA('M -24 -122 Q -8 -136 16 -123', 'none', holdG, {
    'data-keep-facial-detail': '1', stroke: '#FFFFFF', 'stroke-width': '4.4', 'stroke-linecap': 'round', opacity: '0.88'
  });

  // Layer 3 (In Front of Handle — Rule 6): Anatomical Thumb + 4 Curled #FDFEFE Fingers wrapping around the handle
  PA('M -11 -4 C -18 -10 -18 -26 -7 -31 C -2 -32 -1 -24 -6 -16 Z', 'rgba(10, 22, 54, 0.20)', holdG);
  PA('M -10 -3 C -17 -9 -17 -25 -6 -30 C -2 -31 -1 -23 -5 -15 Z', '#FDFEFE', holdG);
  [-36, -27.5, -19, -10.5].forEach((fy, idx) => {
    const fw = idx === 3 ? 15.5 : 17.0;
    R(-fw / 2 + 1.5, fy + 1.2, fw, 6.8, 'rgba(10, 22, 54, 0.22)', 3.4, holdG);
    R(-fw / 2 + 1.0, fy, fw, 6.6, '#FDFEFE', 3.3, holdG);
  });

  ch.__holdsMagnifierUpR = true;
  return holdG;
}

function drawAnimClockIcon(parent, x, y, t0, r = 24, col = KK.GOLD_WARM) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', opacity: '0', 'data-self-tf': '1', 'data-keep-facial-detail': '1' }, parent);
  CI(0, 0, r, KK.NAVY_CARD, g, { stroke: col, 'stroke-width': '3.5' });
  LN('M 0 0 L 0 ' + (-r * 0.56).toFixed(1), col, 3.2, g);
  const minHand = LN('M 0 0 L ' + (r * 0.45).toFixed(1) + ' 0', KK.WHITE_PURE, 2.8, g);
  CI(0, 0, 3.2, col, g);
  ANIM((t) => {
    if (t < t0) { g.setAttribute('opacity', '0'); return; }
    const u = easeInOutCubic(clamp01((t - t0) / 0.42));
    const ang = ((t - t0) * 140) % 360;
    minHand.setAttribute('transform', 'rotate(' + ang.toFixed(1) + ')');
    g.setAttribute('opacity', u.toFixed(3));
    g.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + lerp(0.85, 1.0, u).toFixed(3) + ')');
  });
  return g;
}

function applyNadiaBlazerAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const blzG = G({}, null);
  const firstRef = findGarmentInsertRef(charObj, tEl);
  if (firstRef) tEl.insertBefore(blzG, firstRef);
  else tEl.appendChild(blzG);

  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#35235C', blzG);
  PA('M -20 -144 L 0 -108 L 20 -144 Z', '#EAF6FA', blzG);
  PA('M -24 -144 L 0 -102 L 24 -144 L 18 -144 L 0 -110 L -18 -144 Z', KK.TEAL_BRIGHT, blzG);
  R(18, -94, 22, 8, KK.GOLD_WARM, 4, blzG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#2A1B4A' : '#432D73';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return blzG;
}

function applyDarmaExecutiveAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const suitG = G({}, null);
  const firstRef = findGarmentInsertRef(charObj, tEl);
  if (firstRef) tEl.insertBefore(suitG, firstRef);
  else tEl.appendChild(suitG);

  // Executive Navy Blazer + Gold Batik Lapel Accent + Tie
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#162952', suitG);
  PA('M -22 -144 L 0 -92 L 22 -144 Z', '#F7FAFC', suitG);
  PA('M -6 -138 L 6 -138 L 9 -94 L 0 -82 L -9 -94 Z', KK.GOLD_WARM, suitG);
  PA('M -26 -144 L -10 -106 L -2 -118 Z', '#24427A', suitG);
  PA('M 26 -144 L 10 -106 L 2 -118 Z', '#24427A', suitG);
  R(18, -90, 24, 7, KK.GOLD_WARM, 3.5, suitG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#112042' : '#1D3566';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });

  // Add executive moustache on headTurnG
  const htg = charObj.__headTurnG || (charObj.head && charObj.head.el ? charObj.head.el.firstChild : null);
  if (htg) {
    PA('M -19 -33 Q 0 -42 19 -33 Q 10 -25 0 -31 Q -10 -25 -19 -33 Z', '#5C6F8C', htg);
  }
  return suitG;
}

function applyWulanProcurementAttire(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const wulG = G({}, null);
  const firstRef = findGarmentInsertRef(charObj, tEl);
  if (firstRef) tEl.insertBefore(wulG, firstRef);
  else tEl.appendChild(wulG);

  // Warm Terracotta-Amber Procurement Blazer + Cream Blouse + Teal Lanyard
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#B8523B', wulG);
  PA('M -20 -144 L 0 -104 L 20 -144 Z', '#FFF8E8', wulG);
  const badgeG = G({ 'data-keep-facial-detail': '1' }, wulG);
  PA('M -14 -142 L -2 -84 L 14 -142', 'none', badgeG, { stroke: KK.CYAN_SOFT, 'stroke-width': '3.0', 'stroke-linecap': 'round' });
  R(-12, -86, 24, 30, '#FFFFFF', 5, wulG);
  R(-12, -86, 24, 8, KK.TEAL_BRIGHT, 3, wulG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#96402C' : '#C95E45';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return wulG;
}

function applyJokoWarehouseVest(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return null;
  const tEl = charObj.torso.el;
  const vestG = G({}, null);
  const firstRef = findGarmentInsertRef(charObj, tEl);
  if (firstRef) tEl.insertBefore(vestG, firstRef);
  else tEl.appendChild(vestG);

  // High-Visibility Logistics Safety Vest (#FF9F1C + Reflective #FFD166 & #5CE1E6 Stripes) over Teal Work Shirt
  PA('M -46 -143 C -58 -135 -62 -96 -66 -40 L -69 12 C -30 18 30 18 69 12 L 64 -40 C 60 -96 56 -135 45 -143 Z', '#E67E22', vestG);
  PA('M -18 -144 L 18 -144 L 14 12 L -14 12 Z', '#17546B', vestG);
  R(-58, -56, 116, 11, KK.GOLD_WARM, 4, vestG);
  R(-62, -26, 124, 11, KK.CYAN_SOFT, 4, vestG);
  R(-36, -138, 12, 118, KK.GOLD_WARM, 4, vestG);
  R(24, -138, 12, 118, KK.GOLD_WARM, 4, vestG);

  [charObj.Rarm, charObj.Larm, charObj.Rfore, charObj.Lfore].forEach((part, idx) => {
    if (!part || !part.el) return;
    const col = (idx % 2 === 0) ? '#134558' : '#1E6985';
    part.el.querySelectorAll('path, circle, rect').forEach((p) => {
      if (charObj.Rhand && charObj.Rhand.el && charObj.Rhand.el.contains(p)) return;
      if (charObj.Lhand && charObj.Lhand.el && charObj.Lhand.el.contains(p)) return;
      p.setAttribute('fill', col);
    });
  });
  return vestG;
}

function mkTc032Char(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const baseRole = (role === 'wulan' || role === 'nadia') ? 'nadia' : (role === 'raka' ? 'raka' : 'analyst_m');
  const ch = mkKurzChar(parent, x, y, sc, baseRole, facing, {
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia' || role === 'darma'),
    ...opts
  });
  if (role === 'nadia') applyNadiaBlazerAttire(ch);
  else if (role === 'darma') applyDarmaExecutiveAttire(ch);
  else if (role === 'wulan') applyWulanProcurementAttire(ch);
  else if (role === 'joko') applyJokoWarehouseVest(ch);
  else if (role === 'courier') applyOfficeWorkerAttire(ch);

  // Promote arms above torso coat and behind head for natural front-of-body gestures
  if (ch && ch.torso && ch.torso.el && ch.head && ch.head.el) {
    if (ch.Rarm && ch.Rarm.el) ch.torso.el.insertBefore(ch.Rarm.el, ch.head.el);
    if (ch.Larm && ch.Larm.el) ch.torso.el.insertBefore(ch.Larm.el, ch.head.el);
  }
  return ch;
}

function mkTc032SeatedActor(parent, seatX, floorY, sc, role = 'raka', facing = 1, opts = {}) {
  const baseRole = (role === 'wulan' || role === 'nadia') ? 'nadia' : (role === 'raka' ? 'raka' : 'analyst_m');
  const unit = mkKurzSeatedActor(parent, seatX, floorY, sc, baseRole, facing, {
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia' || role === 'darma'),
    ...opts
  });
  if (unit && unit.ch) {
    if (role === 'nadia') applyNadiaBlazerAttire(unit.ch);
    else if (role === 'darma') applyDarmaExecutiveAttire(unit.ch);
    else if (role === 'wulan') applyWulanProcurementAttire(unit.ch);
    else if (role === 'joko') applyJokoWarehouseVest(unit.ch);
  }
  return unit;
}

// Parametric 2.5D 3/4 Head & Glasses Turn Controller (From LU3 S01!)
function attach34HeadTurnController(charObj, withGlasses = true) {
  if (!charObj || !charObj.__headTurnG) return () => {};
  const htg = charObj.__headTurnG;
  htg.setAttribute('data-keep-facial-detail', '1');
  const dynPatchG = G({ 'data-keep-facial-detail': '1' }, htg);
  if (charObj.lidHalfG && charObj.lidHalfG.parentNode === htg) {
    htg.insertBefore(dynPatchG, charObj.lidHalfG);
  }
  R(-43, -76.5, 86, 56, '#FDFEFE', 10, dynPatchG);
  const dEyeL = EL(-36.5, -53.1, 5.7, 10.9, '#1F2855', dynPatchG);
  const dEyeR = EL(9.5, -53.1, 7.4, 10.9, '#1F2855', dynPatchG);
  const dBrowL = PA('', '#1F2855', dynPatchG);
  const dBrowR = PA('', '#1F2855', dynPatchG);

  const dynGlG = withGlasses ? G({ 'data-keep-facial-detail': '1' }, htg) : null;
  if (dynGlG && charObj.__mouth && charObj.__mouth.smilePath && charObj.__mouth.smilePath.parentNode && charObj.__mouth.smilePath.parentNode.parentNode === htg) {
    htg.insertBefore(dynGlG, charObj.__mouth.smilePath.parentNode);
  }
  const glCol = '#364B88';
  const glLensL = dynGlG ? R(-47.5, -64, 24.0, 18.8, 'rgba(92,225,230,0.14)', 5, dynGlG, { stroke: glCol, 'stroke-width': '2.4' }) : null;
  const glLensR = dynGlG ? R(-4.0, -64, 27.5, 18.8, 'rgba(92,225,230,0.14)', 5, dynGlG, { stroke: glCol, 'stroke-width': '2.4' }) : null;
  const glBridge = dynGlG ? PA('', 'none', dynGlG, { stroke: glCol, 'stroke-width': '2.2', 'stroke-linecap': 'round' }) : null;
  const docMouthG = (charObj.__mouth && charObj.__mouth.smilePath) ? charObj.__mouth.smilePath.parentNode : null;

  return (gVal, gyVal = 0) => {
    const g = Math.max(-1, Math.min(1, gVal));
    const gy = Math.max(-5, Math.min(5, gyVal));
    htg.setAttribute('transform', 'translate(' + (10.2 * g).toFixed(2) + ',' + (gy * 0.55).toFixed(2) + ')');
    const exL = -23.0 + 13.5 * g;
    const exR = 23.0 + 13.5 * g;
    const rxL = 6.55 + 0.85 * g;
    const rxR = 6.55 - 0.85 * g;
    const ecy = -53.1 + gy;
    const by0 = -68.6 + gy;
    const byP = -75.0 + gy;
    dEyeL.setAttribute('cx', exL.toFixed(2)); dEyeL.setAttribute('cy', ecy.toFixed(2)); dEyeL.setAttribute('rx', rxL.toFixed(2));
    dEyeR.setAttribute('cx', exR.toFixed(2)); dEyeR.setAttribute('cy', ecy.toFixed(2)); dEyeR.setAttribute('rx', rxR.toFixed(2));
    dBrowL.setAttribute('d', 'M ' + (exL - 10.8).toFixed(1) + ' ' + (by0 - 1.3).toFixed(1) + ' Q ' + exL.toFixed(1) + ' ' + (byP - 1.6).toFixed(1) + ' ' + (exL + 10.2).toFixed(1) + ' ' + (by0 - 0.9).toFixed(1) + ' L ' + (exL + 9.6).toFixed(1) + ' ' + (by0 + 2.1).toFixed(1) + ' Q ' + exL.toFixed(1) + ' ' + (byP + 1.7).toFixed(1) + ' ' + (exL - 10.2).toFixed(1) + ' ' + (by0 + 1.5).toFixed(1) + ' Z');
    dBrowR.setAttribute('d', 'M ' + (exR - 10.2).toFixed(1) + ' ' + (by0 - 0.9).toFixed(1) + ' Q ' + exR.toFixed(1) + ' ' + (byP - 1.6).toFixed(1) + ' ' + (exR + 10.8).toFixed(1) + ' ' + (by0 - 1.3).toFixed(1) + ' L ' + (exR + 10.2).toFixed(1) + ' ' + (by0 + 1.5).toFixed(1) + ' Q ' + exR.toFixed(1) + ' ' + (byP + 1.7).toFixed(1) + ' ' + (exR - 9.6).toFixed(1) + ' ' + (by0 + 2.1).toFixed(1) + ' Z');
    if (dynGlG) {
      const lw = 25.75 + 1.75 * g, rw = 25.75 - 1.75 * g;
      const lx = exL - lw * 0.5, rx = exR - rw * 0.5, ly = -63.8 + gy;
      glLensL.setAttribute('x', lx.toFixed(2)); glLensL.setAttribute('y', ly.toFixed(2)); glLensL.setAttribute('width', lw.toFixed(2));
      glLensR.setAttribute('x', rx.toFixed(2)); glLensR.setAttribute('y', ly.toFixed(2)); glLensR.setAttribute('width', rw.toFixed(2));
      glBridge.setAttribute('d', 'M ' + (lx + lw).toFixed(1) + ' ' + (ly + 9.0).toFixed(1) + ' L ' + rx.toFixed(1) + ' ' + (ly + 9.0).toFixed(1));
    }
    if (docMouthG) {
      docMouthG.setAttribute('transform', 'translate(' + (13.5 * g).toFixed(2) + ',' + (-27.0 + gy * 0.42).toFixed(2) + ')');
    }
  };
}

// Reusable 9-Slot Papan Musim Component (Continuity Prop in Set A)
function drawSeasonBoardProp(parent, x, y, sc = 1.0, filledSlot1 = false) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-self-tf': '1' }, parent);
  R(-165, -135, 330, 270, '#8A5630', 18, g, { filter: 'url(#propRimShadow)' });
  R(-152, -122, 304, 244, '#C98A55', 14, g);
  R(-110, -154, 220, 34, KK.NAVY_CARD, 12, g);
  TX(0, -131, 'PAPAN MUSIM · 9 SLOT', 13.5, KK.GOLD_WARM, g, { weight: 600, 'letter-spacing': '0.055em' });
  const slots = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      const sx = -96 + c * 96;
      const sy = -72 + r * 74;
      const isFilled = filledSlot1 && idx === 0;
      const box = R(sx - 38, sy - 26, 76, 52, isFilled ? KK.MINT_DEEP : 'rgba(16, 29, 66, 0.24)', 9, g);
      const lbl = TX(sx, sy + 5, isFilled ? 'LU 1 ✓' : ('#' + (idx + 1)), 13, isFilled ? KK.WHITE_PURE : 'rgba(255,255,255,0.58)', g, { weight: 600 });
      slots.push({ box, lbl, sx, sy });
    }
  }
  return { g, slots };
}

// Reusable Waterwheel + Reservoir Component for Set C (Kebun Hubungan)
function drawGardenWaterwheelAndReservoir(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-self-tf': '1' }, parent);
  // Stone Reservoir & Canal
  R(-170, -68, 340, 68, '#1B3F5E', 16, g, { filter: 'url(#propRimShadow)' });
  R(-156, -54, 312, 44, KK.TEAL_BRIGHT, 12, g);
  R(-140, -40, 280, 12, KK.CYAN_SOFT, 6, g, { opacity: '0.45' });
  // Wooden A-Frame Stand & Rotating Wheel
  const wheelHub = G({ transform: 'translate(-155, -88)' }, g);
  CI(0, 0, 52, '#8A5630', wheelHub);
  CI(0, 0, 42, '#14324E', wheelHub);
  for (let i = 0; i < 8; i++) {
    const a = i * 45;
    const sp = G({ transform: 'rotate(' + a + ')' }, wheelHub);
    R(-4, -50, 8, 100, '#C98A55', 3, sp);
    R(-12, -54, 24, 10, KK.GOLD_WARM, 4, sp);
  }
  CI(0, 0, 12, KK.GOLD_WARM, wheelHub);
  PA('M -185 0 L -155 -88 L -125 0 L -137 0 L -155 -56 L -173 0 Z', '#6B4223', g);
  ANIM((t) => {
    wheelHub.setAttribute('transform', 'translate(-155, -88) rotate(' + ((t * 38) % 360).toFixed(1) + ')');
  });
  return g;
}

// Reusable 7-Block TC-032 One-Page Interaction Plan Charter
function buildTc032OnePagePlan(parent, x, y, sc = 1.0, opts = {}) {
  const defs = document.getElementById('masterDefs');
  const uid = 'tc032plan_' + Math.random().toString(36).slice(2, 8);
  const wrap = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')', 'data-is-char': '1', 'data-self-tf': '1' }, parent);
  const w = 680, h = 510;
  R(-w / 2, -h / 2, w, h, KK.CREAM_WARM, 22, wrap, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 58, KK.NAVY_CARD, 22, wrap);
  R(-w / 2, -h / 2 + 34, w, 24, KK.NAVY_CARD, 0, wrap);
  CI(-w / 2 + 34, -h / 2 + 29, 10, KK.GOLD_WARM, wrap);
  TX(0, -h / 2 + 36, opts.title || 'RENCANA INTERAKSI · 1 HALAMAN', 19, KK.WHITE_PURE, wrap, {
    weight: 600, 'letter-spacing': '0.055em'
  });

  const blockDefs = [
    { num: '1', label: 'Pihak & Peran', sub: 'Pak Darma · Pengambil Keputusan', x: -316, y: -178, bw: 306, bh: 92, col: '#1C3568' },
    { num: '2', label: 'Skor & Target', sub: 'Skor 0 (Netral) → Target +1', x: 10, y: -178, bw: 306, bh: 92, col: '#17546B' },
    { num: '3', label: 'Pesan yang Dibawa', sub: 'Efisiensi Waktu Gudang 18%', x: -316, y: -72, bw: 306, bh: 92, col: '#1C3568' },
    { num: '4', label: 'Saluran & Frekuensi', sub: 'Email Ringkas + Rapat · 2x/Bln', x: 10, y: -72, bw: 306, bh: 92, col: '#1C3568' },
    { num: '5', label: 'Penanggung Jawab', sub: 'Utama: Raka · Cadangan: Nadia', x: -316, y: 34, bw: 306, bh: 92, col: '#24427A' },
    { num: '6', label: 'Bukti Keberhasilan', sub: 'Balas Pesan & Hadir Tinjauan', x: 10, y: 34, bw: 306, bh: 92, col: '#1C3568' },
    { num: '7', label: 'Jadwal Tinjauan', sub: 'Evaluasi Minggu ke-4 · 28 Oktober', x: -316, y: 140, bw: 632, bh: 94, col: KK.MINT_DEEP }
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
    TX(bd.x + 52, bd.y + 37, bd.label, 16.5, KK.WHITE_PURE, bgG, { anchor: 'start', weight: 600, 'letter-spacing': '0.032em' });
    TX(bd.x + 22, bd.y + 70, bd.sub, 13.5, 'rgba(255,255,255,0.88)', bgG, { anchor: 'start', weight: 400, 'letter-spacing': '0.028em' });
    return { g: bgG, box, hiBorder, def: bd };
  });

  return { wrap, blocks, w, h };
}

/* ============================================================================
   W01 · 00:00.00–00:16.20 · PANORAMIC SET A KANTOR RAKA (Covers 01A, 02A, 02B, 02C)
   - Zone 1 (01A · 0.00..3.50s, cx=660->820): Raka walks in carrying Kalender Musim folder, Nadia actively typing at background workstation, Raka sits with foot-locked knee bend into swivel chair.
   - Zone 2 (02A · 3.50..8.10s, cx=820->1380): Seated Raka turns 3/4 right & places 3 Sticky Notes (Akun Baru, Panggilan, Rapat Penuh) onto Kalender Minggu ke-2 at exact VO words (4.10s, 6.32s, 7.02s).
   - Zone 3 (02B · 8.10..12.50s, cx=1380->2280): Smooth camera glide + Rack-Focus DoF to Panel Pesan Pak Darma (Kepala Operasional) — 3 outgoing bubbles, 0 replies, clock ticking, "Belum Dibalas ✗" at 10.86s.
   - Zone 4 (02C · 12.50..16.20s, cx=2280->3160): J-Cut phone vibrate pre-lap (12.30s) -> Smartphone vibrates with Mas Joko (Koordinator Gudang) live call card & counter "+5x/Hari" at 13.76s..15.27s.
============================================================================ */
{
  const s = createStage('w01_setA_intro_and_hook_panorama', 0.00, 16.20, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  drawPracticalSourceGlow(env.bgMid, 0.0, [
    { lt: 0.0,  x: 780,  y: 470, rx: 420, ry: 250, grad: 'url(#kkHaloCyan)',  op: 0.40 },
    { lt: 5.5,  x: 1520, y: 450, rx: 440, ry: 250, grad: 'url(#kkHaloGold)',  op: 0.42 },
    { lt: 10.0, x: 2320, y: 440, rx: 440, ry: 250, grad: 'url(#kkHaloCoral)', op: 0.38 },
    { lt: 14.0, x: 3180, y: 450, rx: 450, ry: 250, grad: 'url(#kkHaloGold)',  op: 0.44 }
  ]);

  // Continuous office floor runner strip across all 4 zones (x=80..3880)
  R(80, 838, 3800, 7, '#226582', 3.5, env.hero, { opacity: '0.45' });

  // --- ZONE 1 (01A · x=160..1260): Papan Musim 9 Slot, Nadia Active Workstation, & Raka's Main Desk ---
  const z1IntroOnlyG = bindZoneEnvelope(G({}, env.hero), 0.00, 3.85, 0.01, 0.45);
  drawSeasonBoardProp(z1IntroOnlyG, 230, 395, 0.88, false);

  // Nadia seated & actively typing at her background office bay (x=520, y=825)
  const nadiaW01 = mkTc032SeatedActor(z1IntroOnlyG, 520, 825, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_SOFT
  });

  const z1RakaDeskG = bindZoneEnvelope(G({}, env.hero), 0.00, 8.35, 0.01, 0.45);

  // TypewriterTitlePill for 01A Opening Bumper
  pill(z1RakaDeskG, 820, 138, 520, 56, 'MINGGU KE-2 · MUSIM TANAM', 22, KK.NAVY_CARD, KK.GOLD_WARM, 0.35);

  // Raka's Ergonomic Swivel Chair (Behind Raka at x=980, y=845)
  const rakaChairW01 = G({ transform: 'translate(980, 845) scale(0.88)', 'data-self-tf': '1' }, z1RakaDeskG);
  EL(0, 4, 84, 11, 'rgba(8, 16, 42, 0.24)', rakaChairW01);
  R(-25, -110, 14, 98, '#536A86', 5, rakaChairW01);
  R(-72, -14, 108, 9, '#6E87A4', 4.5, rakaChairW01);
  [-70, -18, 34].forEach((wx) => CI(wx, -5, 7, '#1A274D', rakaChairW01));
  R(-80, -254, 50, 116, '#172959', 22, rakaChairW01);
  R(-60, -114, 114, 20, '#162856', 10, rakaChairW01);

  // Raka's Monitor & Task Lamp (Behind Desk at x=1235, y=699)
  const rakaMonW01 = G({ transform: 'translate(1235, 699)', 'data-self-tf': '1' }, z1RakaDeskG);
  R(-24, -8, 48, 8, '#87A2BC', 4, rakaMonW01);
  R(-6, -28, 12, 22, '#738FA9', 3, rakaMonW01);
  R(-74, -124, 148, 100, '#101A3B', 12, rakaMonW01);
  R(-68, -118, 136, 88, '#14385C', 8, rakaMonW01);
  R(-52, -102, 72, 10, KK.CYAN_NEON, 4, rakaMonW01);
  R(-52, -84, 96, 9, 'rgba(255,255,255,0.85)', 4, rakaMonW01);
  R(-52, -67, 64, 9, KK.MINT_VIVID, 4, rakaMonW01);

  // Raka Main Single Continuous Rig (Walks 340 -> 980 at 0.15..2.20s, then sits 2.15..2.85s!)
  const rakaW01 = mkTc032Char(z1RakaDeskG, 340, 845, 0.88, 'raka', 1, { frontGaze: true, glasses: false });
  const updateRakaTurnW01 = attach34HeadTurnController(rakaW01, true);
  updateRakaTurnW01(1.0, 0.2);

  // Raka's Open-Knee Desk & Steaming Coffee Mug (In Front of Raka's Knees at x=1155, y=702)
  const rakaDeskW01 = G({ transform: 'translate(1155, 702)', 'data-self-tf': '1' }, z1RakaDeskG);
  drawEnvTable(rakaDeskW01, 0, 143, 310, 143, KK.WOOD_WARM, KK.SLATE_DESK);
  drawCoffeeMugProp(rakaDeskW01, 110, 0, KK.AMBER_HOT, 0.10, 16.0);

  // Hand-Coupled "KALENDER MUSIM" Folder Prop (Carried by Raka 0.00..2.25s -> Placed on Desk Stand!)
  const seasonFolderProp = G({ 'data-self-tf': '1' }, z1RakaDeskG);
  R(-48, -42, 96, 84, '#EAF5FC', 11, seasonFolderProp, { filter: 'url(#propRimShadow)' });
  R(-48, -42, 96, 22, KK.TEAL_BRIGHT, 10, seasonFolderProp);
  TX(0, -26, 'AKUN B2B', 11, KK.WHITE_PURE, seasonFolderProp, { weight: 600 });
  R(-32, -8, 64, 8, KK.CYAN_NEON, 4, seasonFolderProp);
  R(-32, 6, 48, 8, KK.GOLD_WARM, 4, seasonFolderProp);
  [-12, 0, 12].forEach((fy) => R(-53, fy, 12, 6.5, '#FDFEFE', 3.2, seasonFolderProp));

  // --- ZONE 2 (02A · x=1420..1920): Interactive Kalender Kerja Minggu ke-2 & 3 Sticky Notes ---
  const z2CalG = bindZoneEnvelope(G({}, env.hero), 3.35, 8.35, 0.40, 0.45);
  const calBoardG = G({ opacity: '0' }, z2CalG);
  R(-270, -185, 540, 350, KK.CREAM_WARM, 24, calBoardG, { filter: 'url(#propRimShadow)' });
  R(-270, -185, 540, 56, KK.NAVY_CARD, 24, calBoardG);
  R(-270, -155, 540, 26, KK.NAVY_CARD, 0, calBoardG);
  TX(0, -150, 'KALENDER KERJA · MINGGU KE-2', 18, KK.WHITE_PURE, calBoardG, { weight: 600, 'letter-spacing': '0.05em' });
  [-165, 0, 165].forEach((gx) => {
    R(gx - 72, -105, 144, 115, '#E2EEF7', 14, calBoardG);
    R(gx - 72, 26, 144, 115, '#E2EEF7', 14, calBoardG);
  });
  animateEasyProp(calBoardG, 1650, 415, 3.55, { dy: 20, dur: 0.54 });

  const stickySpecs = [
    { x: 1485, y: 365, col: KK.GOLD_WARM,   ink: KK.INK_DARK,   title: '1. Akun Baru',   sub: '2 Minggu Jalan', t0: 4.10 },
    { x: 1650, y: 365, col: KK.CYAN_SOFT,   ink: KK.INK_DARK,   title: '2. Panggilan',   sub: 'Jadwal Padat',   t0: 6.32 },
    { x: 1815, y: 365, col: KK.AMBER_HOT,   ink: KK.INK_DARK,   title: '3. Rapat Penuh', sub: 'Kalender Penuh', t0: 7.02 }
  ];
  stickySpecs.forEach((st) => {
    const nG = G({ opacity: '0' }, z2CalG);
    R(-66, -50, 132, 100, st.col, 14, nG, { filter: 'url(#propRimShadow)' });
    R(-66, -50, 132, 18, 'rgba(16,29,66,0.14)', 10, nG);
    TX(0, -4, st.title, 15.5, st.ink, nG, { weight: 600 });
    TX(0, 24, st.sub, 12.5, st.ink, nG, { weight: 500 });
    animateEasyProp(nG, st.x, st.y, st.t0, { dx: -45, dy: 28, dur: 0.48 });
  });

  drawSolidPill(z2CalG, 1650, 655, 'Kalender Penuh Panggilan & Rapat', KK.NAVY_CARD, KK.GOLD_WARM, 5.45, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.50
  });

  // --- ZONE 3 (02B · x=1860..2740): Seated Raka Investigating Pak Darma's Unanswered Messages ---
  const z3DarmaG = bindZoneEnvelope(G({}, env.hero), 8.15, 12.55, 0.42, 0.42);
  const rakaDesk02B = mkTc032SeatedActor(z3DarmaG, 1910, 845, 0.86, 'raka', 1, { monCol: KK.CORAL_CRISIS });

  const darmaChatG = G({ opacity: '0' }, z3DarmaG);
  R(-255, -195, 510, 370, '#132852', 24, darmaChatG, { filter: 'url(#propRimShadow)' });
  R(-255, -195, 510, 62, KK.NAVY_CARD, 24, darmaChatG);
  CI(-205, -164, 18, KK.CORAL_CRISIS, darmaChatG);
  TX(-20, -158, 'Pak Darma · Kepala Operasional', 18, KK.WHITE_PURE, darmaChatG, { weight: 600 });
  animateEasyProp(darmaChatG, 2510, 410, 8.25, { dy: 24, dur: 0.54 });

  [
    { y: -92, txt: 'Selamat pagi Pak Darma, izin kirim jadwal...', t0: 8.87 },
    { y: -32, txt: 'Mohon arahan terkait prioritas operasi...',  t0: 9.75 },
    { y: 28,  txt: 'Izin tindak lanjut usulan minggu lalu...',   t0: 10.53 }
  ].forEach((msg) => {
    const mG = G({ opacity: '0' }, z3DarmaG);
    R(-215, -22, 430, 44, '#1D3D73', 14, mG);
    TX(-195, 6, msg.txt, 14.5, KK.CYAN_SOFT, mG, { anchor: 'start', weight: 500 });
    animateEasyProp(mG, 2510, 410 + msg.y, msg.t0, { dx: -18, dy: 10, dur: 0.42 });
  });

  const noReplyBadge = G({ opacity: '0' }, z3DarmaG);
  R(-170, -24, 340, 48, KK.CRIMSON_DEEP, 16, noReplyBadge);
  TX(0, 6, 'Terkirim · 0 Balasan', 17, KK.GOLD_WARM, noReplyBadge, { weight: 600 });
  animateEasyProp(noReplyBadge, 2510, 518, 10.86, { dy: 14, dur: 0.45 });

  drawSolidPill(z3DarmaG, 2510, 660, 'Kepala Operasional Belum Membalas', KK.NAVY_CARD, KK.CORAL_CRISIS, 11.10, {
    size: 22, h: 56, padX: 30, icon: 'cross', dur: 0.50
  });
  drawContextualManpuQuestionLU2(z3DarmaG, 1935, 455, 8.85, 12.20);

  // --- ZONE 4 (02C · x=2780..3680): Mas Joko (Koordinator Gudang) Calling Almost Every Day ---
  const z4JokoG = bindZoneEnvelope(G({}, env.hero), 12.35, 16.25, 0.42, 0.01);
  const jokoDeskG = G({ opacity: '0' }, z4JokoG);
  R(-245, -195, 490, 370, '#162F5C', 24, jokoDeskG, { filter: 'url(#propRimShadow)' });
  R(-245, -195, 490, 62, '#1F4278', 24, jokoDeskG);
  TX(0, -158, 'PANGGILAN MASUK · GUDANG', 18, KK.GOLD_WARM, jokoDeskG, { weight: 600, 'letter-spacing': '0.05em' });
  animateEasyProp(jokoDeskG, 3360, 410, 12.40, { dy: 24, dur: 0.52 });

  // Live Mas Joko Character standing cleanly to the left of the incoming call card (x=2835, y=845)!
  const jokoCallerWrap = G({ opacity: '0' }, z4JokoG);
  const jokoCaller = mkTc032Char(jokoCallerWrap, 0, 0, 0.84, 'joko', 1, { withPhone: true });
  animateEasyProp(jokoCallerWrap, 2835, 845, 12.45, { dx: -24, dy: 0, dur: 0.52 });

  // Vibrating Phone Icon & Radiating Sonic Rings at (3360, 375)
  const phoneRingG = G({ transform: 'translate(3360, 375)', opacity: '0', 'data-self-tf': '1' }, z4JokoG);
  const ringWave1 = CI(0, 0, 56, 'none', phoneRingG, { 'data-keep-facial-detail': '1', stroke: KK.AMBER_HOT, 'stroke-width': '3.5', opacity: '0' });
  const ringWave2 = CI(0, 0, 82, 'none', phoneRingG, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '2.5', opacity: '0' });
  CI(0, 0, 44, KK.AMBER_HOT, phoneRingG);
  R(-16, -26, 32, 52, KK.NAVY_VOID, 7, phoneRingG);
  R(-12, -20, 24, 38, KK.CYAN_NEON, 4, phoneRingG);

  drawKineticStat(z4JokoG, 3360, 515, 5, 'x / Minggu', 'Mas Joko · Telepon Setiap Hari', KK.GOLD_WARM, KK.NAVY_CARD, 13.76, {
    numSize: 42, labelSize: 18, countDur: 1.10
  });

  ANIM((t) => {
    // 1. Nadia actively typing at her workstation
    animateSceneActor(nadiaW01.ch, t, [{ t: 0, dur: 0, pose: 'typingSeated' }], false, 0);

    // 2. Raka Continuous Walk (0.15..2.15s) -> Foot-Locked Sit-Down (2.15..2.85s) -> Multi-Zone Acting!
    const wStart = 0.15, wDur = 2.00;
    const wU = easeInOutCubic(clamp01((t - wStart) / wDur));
    const rakaX = lerp(340, 980, wU);
    let wEnv = 0, bounceY = 0, stridePh = 0;
    if (t > wStart && t < wStart + wDur) {
      const dt = t - wStart;
      const ramp = 0.36;
      wEnv = easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01((wDur - dt) / ramp));
      stridePh = dt * 7.4;
      bounceY = -Math.abs(Math.sin(stridePh)) * 6.0 * wEnv;
    }
    setCharPosAndOpacity(rakaW01, rakaX, 845 + bounceY, 1, 0.88);
    animateSceneActor(rakaW01, t, [
      { t: 0.00, dur: 0,    pose: 'calmFront' },
      { t: 2.30, dur: 0.65, pose: 'inspectMonitorSeated' },
      { t: 3.80, dur: 0.65, pose: 'pointRight' }
    ], t >= 3.55 && t <= 7.95, 0);

    if (wEnv > 0.005 && rakaW01.Lthigh && rakaW01.Rthigh && rakaW01.Lshin && rakaW01.Rshin) {
      const sw = Math.sin(stridePh) * 18.5 * wEnv;
      rakaW01.Lthigh.r = lerp(rakaW01.Lthigh.r || 0, sw, wEnv); rakaW01.Lthigh.apply();
      rakaW01.Rthigh.r = lerp(rakaW01.Rthigh.r || 0, -sw, wEnv); rakaW01.Rthigh.apply();
      rakaW01.Lshin.r = lerp(rakaW01.Lshin.r || 0, Math.max(0, -sw * 0.60), wEnv); rakaW01.Lshin.apply();
      rakaW01.Rshin.r = lerp(rakaW01.Rshin.r || 0, Math.max(0, sw * 0.60), wEnv); rakaW01.Rshin.apply();
    }

    const uSit = easeInOutCubic(clamp01((t - 2.15) / 0.70));
    if (uSit > 0.001 && rakaW01.root && rakaW01.Lthigh && rakaW01.Rthigh && rakaW01.Lshin && rakaW01.Rshin) {
      const thL = -76.0 * uSit, thR = -70.0 * uSit;
      const sitDropY = 86.0 * (1 - Math.cos(thL * Math.PI / 180));
      rakaW01.root.x = lerp(rakaW01.root.x || 0, -8.0, uSit);
      rakaW01.root.y = sitDropY;
      rakaW01.root.apply();
      rakaW01.Lthigh.r = lerp(rakaW01.Lthigh.r || 0, thL, uSit); rakaW01.Lthigh.apply();
      rakaW01.Lshin.r = lerp(rakaW01.Lshin.r || 0, -thL, uSit); rakaW01.Lshin.apply();
      rakaW01.Rthigh.r = lerp(rakaW01.Rthigh.r || 0, thR, uSit); rakaW01.Rthigh.apply();
      rakaW01.Rshin.r = lerp(rakaW01.Rshin.r || 0, -thR, uSit); rakaW01.Rshin.apply();
    }

    // Folder trajectory from Raka's hand onto the desk stand (1135, 656)
    const uPlace = easeInOutCubic(clamp01((t - 2.15) / 0.60));
    const fx = lerp(rakaX + 66, 1135, uPlace);
    const fy = lerp(630 + bounceY, 656, uPlace);
    const fSc = lerp(1.0, 0.84, uPlace);
    seasonFolderProp.setAttribute('transform', 'translate(' + fx.toFixed(1) + ',' + fy.toFixed(1) + ') scale(' + fSc.toFixed(3) + ')');

    // Zone 3 (02B) Raka acting
    animateSceneActor(rakaDesk02B.ch, t, [
      { t: 8.10, dur: 0,    pose: 'inspectMonitorSeated' },
      { t: 8.85, dur: 0.65, pose: 'ponderChin' }
    ], t >= 8.30 && t <= 12.20, 0);

    // Mas Joko caller acting & vibrating phone waves in Zone 4
    animateSceneActor(jokoCaller, t, [
      { t: 12.40, dur: 0, pose: 'pointRight' },
      { t: 14.10, dur: 0.65, pose: 'presentRight' }
    ], false, 0);

    if (t >= 12.30) {
      const pOp = easeInOutCubic(clamp01((t - 12.30) / 0.35));
      const buzz = Math.sin(t * 36) * 4.5 * (t < 15.60 ? 1 : 0);
      phoneRingG.setAttribute('opacity', pOp.toFixed(3));
      phoneRingG.setAttribute('transform', 'translate(' + (3360 + buzz).toFixed(1) + ', 375)');
      const cyc = (t * 1.8) % 1;
      ringWave1.setAttribute('r', (46 + cyc * 38).toFixed(1));
      ringWave1.setAttribute('opacity', ((1 - cyc) * 0.85).toFixed(2));
      ringWave2.setAttribute('r', (58 + ((cyc + 0.45) % 1) * 44).toFixed(1));
      ringWave2.setAttribute('opacity', ((1 - ((cyc + 0.45) % 1)) * 0.65).toFixed(2));
    }
  });
}

/* ============================================================================
   W02 · 00:16.20–00:28.35 · MEJA RANCANG & 3 PILAR RENCANA INTERAKSI (Covers 02D & 02E)
   - Zone 1 (02D · 16.20..21.55s, cx=860->960): Raka & Nadia at Drafting Table; Raka places 1-Page Plan Charter at 18.54s ("menyusun rencana interaksi yang terarah").
   - Zone 2 (02E · 21.55..28.35s, cx=960->2320): Camera glides right as 3 Interactive Pillar Stations unfold one-by-one: 1. Siapa Dihubungi (21.92s), 2. Seberapa Kuat (23.52s), 3. Sesuai Etika (25.62s).
============================================================================ */
{
  const s = createStage('w02_setA_three_pillars_charter', 16.20, 28.35, 'dark');
  const env = buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  drawPracticalSourceGlow(env.bgMid, 16.20, [
    { lt: 0.0, x: 860,  y: 460, rx: 420, ry: 250, grad: 'url(#kkHaloCyan)', op: 0.40 },
    { lt: 5.5, x: 2320, y: 450, rx: 520, ry: 260, grad: 'url(#kkHaloGold)', op: 0.44 }
  ]);

  // Zone 1 (02D · 16.20..21.55s): Nadia, Raka, Drafting Table + 1-Page Plan Blueprint Board
  const z1DraftG = bindZoneEnvelope(G({}, env.hero), 16.20, 21.65, 0.01, 0.45);
  pill(z1DraftG, 920, 136, 540, 56, 'RENCANA INTERAKSI TERARAH', 22, KK.NAVY_CARD, KK.CYAN_SOFT, 17.15);

  const nadiaW02 = mkTc032Char(z1DraftG, 270, 845, 0.88, 'nadia', 1);
  const rakaW02  = mkTc032Char(z1DraftG, 575, 845, 0.92, 'raka', 1);

  const draftTblG = G({ transform: 'translate(1035, 703)', 'data-self-tf': '1' }, z1DraftG);
  drawEnvTable(draftTblG, 0, 142, 320, 142, KK.WOOD_WARM, KK.SLATE_DESK);

  const planPreviewG = G({ opacity: '0' }, z1DraftG);
  R(-210, -145, 420, 270, KK.CREAM_WARM, 22, planPreviewG, { filter: 'url(#propRimShadow)' });
  R(-210, -145, 420, 52, KK.NAVY_CARD, 22, planPreviewG);
  TX(0, -112, 'RENCANA 1 HALAMAN', 18, KK.GOLD_WARM, planPreviewG, { weight: 600, 'letter-spacing': '0.05em' });
  [-54, -8, 38, 84].forEach((ry, i) => {
    R(-170, ry, 340 - (i % 2) * 44, 22, i === 0 ? KK.TEAL_BRIGHT : '#CBDCEB', 8, planPreviewG);
  });
  drawAnimCheck(planPreviewG, 162, -118, 19.44, 15, KK.WHITE_PURE, KK.MINT_VIVID);
  animateEasyProp(planPreviewG, 1035, 415, 18.30, { dy: 24, dur: 0.54 });

  drawSolidPill(z1DraftG, 1035, 615, 'Rencana Interaksi Terarah', KK.MINT_DEEP, KK.WHITE_PURE, 19.44, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.50
  });

  // Zone 2 (02E · 21.40..28.35s): Raka Presenting 3 Interactive Pillar Cards (Zero Overlap!)
  const z2PillarG = bindZoneEnvelope(G({}, env.hero), 21.40, 28.40, 0.42, 0.01);
  const rakaPillarW02 = mkTc032Char(z2PillarG, 1680, 845, 0.92, 'raka', 1);

  const pillarSpecs = [
    {
      x: 2080, t0: 21.92, col: '#17546B', accent: KK.CYAN_NEON,
      num: '01', title: 'Siapa Dihubungi', sub: 'Pemetaan Pihak & Peran'
    },
    {
      x: 2430, t0: 23.52, col: '#1C3568', accent: KK.GOLD_WARM,
      num: '02', title: 'Seberapa Kuat', sub: 'Skor Bukti Perilaku'
    },
    {
      x: 2780, t0: 25.62, col: KK.MINT_DEEP, accent: KK.MINT_VIVID,
      num: '03', title: 'Sesuai Etika', sub: 'Patuh PDP & Aturan'
    }
  ];
  pillarSpecs.forEach((ps) => {
    const cG = G({ opacity: '0' }, z2PillarG);
    R(-155, -155, 310, 310, ps.col, 24, cG, { filter: 'url(#propRimShadow)' });
    R(-155, -155, 310, 56, KK.NAVY_CARD, 24, cG);
    CI(-112, -127, 16, ps.accent, cG);
    TX(-112, -122, ps.num, 14, KK.INK_DARK, cG, { weight: 600 });
    TX(14, -121, ps.title, 19, KK.WHITE_PURE, cG, { weight: 600 });
    // Center Emblem inside Pillar Card
    CI(0, -18, 46, 'rgba(255,255,255,0.12)', cG);
    CI(0, -18, 32, ps.accent, cG);
    drawAnimCheck(cG, 0, -18, ps.t0 + 0.32, 18, KK.INK_DARK, ps.accent);
    R(-125, 64, 250, 52, 'rgba(8,17,38,0.42)', 14, cG);
    TX(0, 96, ps.sub, 15.5, KK.WHITE_PURE, cG, { weight: 500 });
    animateEasyProp(cG, ps.x, 435, ps.t0, { dy: 26, dur: 0.54 });
  });

  drawSolidPill(z2PillarG, 2430, 665, '3 Pilar Rencana Interaksi B2B', KK.NAVY_CARD, KK.GOLD_WARM, 26.52, {
    size: 23, h: 58, padX: 32, icon: 'check', dur: 0.52
  });

  ANIM((t) => {
    animateSceneActor(nadiaW02, t, [
      { t: 16.20, dur: 0,    pose: 'calmFront' },
      { t: 18.50, dur: 0.75, pose: 'presentRight' }
    ], false, 16.20);

    animateSceneActor(rakaW02, t, [
      { t: 16.20, dur: 0,    pose: 'presentRight' },
      { t: 18.30, dur: 0.70, pose: 'pointRight' }
    ], t >= 17.05 && t <= 21.25, 16.20);

    animateSceneActor(rakaPillarW02, t, [
      { t: 21.40, dur: 0,    pose: 'pointRight' },
      { t: 23.52, dur: 0.65, pose: 'presentRight' },
      { t: 25.62, dur: 0.65, pose: 'confidentChest' }
    ], t >= 21.55 && t <= 27.68, 16.20);
  });
}

/* ============================================================================
   W03 · 00:28.35–00:40.15 · SET B CUTAWAY 2 LANTAI PT MITRA LOGISTIK (Covers 03A & 03B)
   - Zone 1 (03A · 28.35..35.05s, cx=920->1020): 2-Floor Architectural Cutaway with Seated Pak Darma (Floor 2 Left), Seated Bu Wulan (Floor 2 Right), Standing Mas Joko & Moving Forklift (Floor 1 Warehouse).
   - Zone 2 (03B · 35.05..40.15s, cx=1020->1100): Glowing Mint-Cyan "Jejak Interaksi Konsisten ✓" connecting Floor 1 -> Stairs -> Floor 2 vs fizzling Coral firework "1 Pertemuan Sesaat ✗" (38.40s).
============================================================================ */
{
  const s = createStage('w03_setB_mitra_logistik_cutaway', 28.35, 40.15, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 855 });

  // 2-Floor Building Cutaway Structure (x=180..1860, y=125..855)
  const bldgG = G({ 'data-self-tf': '1' }, env.hero);
  R(180, 125, 1680, 730, '#102347', 22, bldgG, { filter: 'url(#propRimShadow)' });
  // Floor 2 & Floor 1 Interior Rooms
  R(210, 155, 780, 320, '#16335E', 14, bldgG); // Floor 2 Left: Pak Darma Office
  R(1020, 155, 810, 320, '#193866', 14, bldgG); // Floor 2 Right: Bu Wulan Procurement Office
  R(210, 505, 1620, 335, '#0D1D3A', 14, bldgG); // Floor 1: Warehouse & Loading Bay
  // Mid-floor concrete slab & teal trim
  R(170, 475, 1700, 30, '#244B7A', 8, bldgG);
  R(170, 487, 1700, 6, KK.CYAN_SOFT, 3, bldgG, { opacity: '0.75' });
  // Staircase shaft connecting Floor 1 -> Floor 2 at x=960..1030
  for (let st = 0; st < 8; st++) {
    R(955 + st * 8, 810 - st * 42, 48, 10, '#3B6998', 3, bldgG);
  }
  // Warehouse shelving racks on Floor 1 Left (x=250..680)
  [260, 480].forEach((rx) => {
    R(rx, 545, 175, 290, '#17325B', 8, bldgG);
    [625, 715, 805].forEach((sy, si) => {
      R(rx + 8, sy, 159, 10, '#2C588F', 4, bldgG);
      R(rx + 20, sy - 54, 52, 54, si % 2 === 0 ? '#C98A55' : KK.TEAL_BRIGHT, 6, bldgG);
      R(rx + 86, sy - 46, 56, 46, si === 1 ? KK.GOLD_WARM : '#8A5630', 6, bldgG);
    });
  });

  // Building Roof Header Pill
  pill(env.hero, 620, 92, 520, 50, 'PT MITRA LOGISTIK · PENJUALAN B2B', 20, KK.NAVY_CARD, KK.GOLD_WARM, 28.55);

  // --- Actors inside the 2-Floor Cutaway (Name Pills placed BESIDE characters, 0% head overlap!) ---
  // 1. Floor 2 Left: Pak Darma (Kepala Operasional) seated at executive desk (x=370, y=475)
  const darmaCut = mkTc032SeatedActor(env.hero, 370, 475, 0.68, 'darma', 1, { monCol: KK.GOLD_WARM });
  drawSolidPill(env.hero, 745, 235, 'Pak Darma · Operasi', KK.NAVY_CARD, KK.GOLD_WARM, 31.88, {
    size: 18, h: 46, padX: 22, dur: 0.46
  });

  // 2. Floor 2 Right: Bu Wulan (Manajer Pengadaan) seated at procurement desk (x=1635, y=475)
  const wulanCut = mkTc032SeatedActor(env.hero, 1635, 475, 0.68, 'wulan', -1, { monCol: KK.CYAN_SOFT });
  drawSolidPill(env.hero, 1265, 235, 'Bu Wulan · Pengadaan', KK.NAVY_CARD, KK.CYAN_SOFT, 32.54, {
    size: 18, h: 46, padX: 22, dur: 0.46
  });

  // 3. Floor 1 Right: Mas Joko (Koordinator Gudang) standing & inspecting cargo (x=1655, y=840)
  const jokoCut = mkTc032Char(env.hero, 1655, 840, 0.72, 'joko', -1, { withClipboard: true });
  drawSolidPill(env.hero, 1345, 585, 'Mas Joko · Gudang', KK.NAVY_CARD, KK.MINT_VIVID, 33.35, {
    size: 18, h: 46, padX: 22, dur: 0.46
  });

  // 4. Moving Warehouse Forklift on Floor 1 Center (x=760..920, y=838)
  const forkliftG = G({ transform: 'translate(760, 838)', 'data-self-tf': '1' }, env.hero);
  R(-58, -54, 96, 42, KK.GOLD_WARM, 10, forkliftG);
  R(-42, -108, 64, 56, '#1B3563', 10, forkliftG);
  R(38, -118, 10, 108, '#87A2BC', 4, forkliftG);
  R(48, -48, 52, 8, '#87A2BC', 3, forkliftG);
  R(52, -92, 46, 44, '#C98A55', 6, forkliftG);
  CI(-34, -12, 16, '#0B132B', forkliftG);
  CI(18, -12, 16, '#0B132B', forkliftG);

  // --- ZONE 2 (03B · 35.05..40.15s): Jejak Interaksi Konsisten vs 1 Pertemuan Sesaat ---
  const trailG = G({ opacity: '0', 'data-self-tf': '1', 'data-keep-facial-detail': '1' }, env.hero);
  PA('M 1540 740 L 1010 740 L 1010 355 L 540 355 M 1010 355 L 1460 355', 'none', trailG, {
    'data-keep-facial-detail': '1', stroke: KK.MINT_VIVID, 'stroke-width': '7', 'stroke-linecap': 'round', 'stroke-dasharray': '16 12'
  });
  [[1540, 740], [1010, 740], [1010, 355], [540, 355], [1460, 355]].forEach(([nx, ny]) => {
    CI(nx, ny, 13, KK.MINT_VIVID, trailG);
    CI(nx, ny, 6, KK.WHITE_PURE, trailG);
  });

  drawSolidPill(env.hero, 1010, 315, 'Jejak Interaksi Konsisten', KK.MINT_DEEP, KK.WHITE_PURE, 35.63, {
    size: 21, h: 54, padX: 28, icon: 'check', dur: 0.48
  });

  // Single Firework Burst & Fizzle for "1 Pertemuan Sesaat ✗" (38.40s)
  const fireworkG = G({ transform: 'translate(1225, 650)', opacity: '0', 'data-self-tf': '1' }, env.hero);
  for (let i = 0; i < 10; i++) {
    const ang = (i * 36) * Math.PI / 180;
    LN('M ' + (Math.cos(ang) * 14).toFixed(1) + ' ' + (Math.sin(ang) * 14).toFixed(1) + ' L ' + (Math.cos(ang) * 44).toFixed(1) + ' ' + (Math.sin(ang) * 44).toFixed(1), KK.CORAL_CRISIS, 4.5, fireworkG);
  }
  drawSolidPill(env.hero, 1225, 745, '1 Pertemuan Sesaat', KK.CRIMSON_DEEP, KK.GOLD_WARM, 38.40, {
    size: 21, h: 54, padX: 28, icon: 'cross', dur: 0.48
  });

  ANIM((t) => {
    animateSceneActor(darmaCut.ch, t, [{ t: 28.35, dur: 0, pose: 'typingSeated' }, { t: 31.88, dur: 0.70, pose: 'inspectMonitorSeated' }], false, 28.35);
    animateSceneActor(wulanCut.ch, t, [{ t: 28.35, dur: 0, pose: 'inspectMonitorSeated' }, { t: 32.54, dur: 0.70, pose: 'typingSeated' }], false, 28.35);
    animateSceneActor(jokoCut, t, [{ t: 28.35, dur: 0, pose: 'presentLeft' }, { t: 33.35, dur: 0.70, pose: 'pointLeft' }], false, 28.35);

    const fkX = 720 + Math.sin((t - 28.35) * 0.55) * 95;
    forkliftG.setAttribute('transform', 'translate(' + fkX.toFixed(1) + ', 838)');

    const trOp = easeInOutCubic(clamp01((t - 35.55) / 0.50));
    trailG.setAttribute('opacity', trOp.toFixed(3));

    const fwOp = easeInOutCubic(clamp01((t - 38.30) / 0.35)) * (1 - 0.55 * easeInOutCubic(clamp01((t - 39.20) / 0.70)));
    fireworkG.setAttribute('opacity', fwOp.toFixed(3));
  });
}

/* ============================================================================
   W04 · 00:40.15–00:59.75 · REAKTIF VS TERENCANA & PORTAL ZOOM KE KEBUN (Covers 03C & 03D)
   - Zone 1 (03C · 40.15..49.50s, cx=820->960): Left — Seated Raka waiting passively beside silent phone ("Tunggu Pelanggan ✗" 44.03s); Right — Locked Door vs Easily Reachable Mas Joko ("Pihak Mudah Dijangkau ✗" 47.26s).
   - Zone 2 (03D · 49.50..59.75s, cx=960->2280 -> Portal Zoom z=1.85): Raka stands confidently beside Peta Kebun Hubungan as 4 Pillars lock (Siapa 53.57s, Kapan 54.60s, Saluran 55.55s, Tujuan 56.97s) + Pagar Kewenangan (58.65s) -> Silent Portal Zoom!
============================================================================ */
{
  const s = createStage('w04_setA_reactive_vs_planned_portal', 40.15, 59.75, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  drawPracticalSourceGlow(env.bgMid, 40.15, [
    { lt: 0.0,  x: 780,  y: 470, rx: 460, ry: 250, grad: 'url(#kkHaloCoral)', op: 0.42 },
    { lt: 10.0, x: 2280, y: 460, rx: 520, ry: 270, grad: 'url(#kkHaloMint)',  op: 0.46 }
  ]);

  // --- ZONE 1 (03C · x=180..1460): Pola Reaktif ---
  const z1ReactG = bindZoneEnvelope(G({}, env.hero), 40.15, 49.65, 0.01, 0.45);
  pill(z1ReactG, 820, 132, 480, 52, 'TANPA RENCANA · POLA REAKTIF', 21, KK.CRIMSON_DEEP, KK.GOLD_WARM, 40.56);

  // Left Sub-Zone (x=420): Raka waiting passively by a silent red phone
  const waitDesk = mkTc032SeatedActor(z1ReactG, 430, 845, 0.84, 'raka', 1, { monCol: KK.CORAL_CRISIS });
  setCharMoodFace(waitDesk.ch, 'sad');
  drawAnimClockIcon(z1ReactG, 560, 485, 42.16, 28, KK.CORAL_CRISIS);
  drawSolidPill(z1ReactG, 460, 325, 'Tunggu Dihubungi', KK.CRIMSON_DEEP, KK.WHITE_PURE, 44.03, {
    size: 21, h: 54, padX: 26, icon: 'cross', dur: 0.48
  });

  // Right Sub-Zone (x=1140): Locked Executive Door vs Easily Reachable Mas Joko
  const closedDoorG = G({ opacity: '0' }, z1ReactG);
  R(-135, -245, 270, 445, '#172E54', 18, closedDoorG, { filter: 'url(#propRimShadow)' });
  R(-115, -220, 230, 240, '#274B7A', 12, closedDoorG, { opacity: '0.45' });
  R(-100, -130, 200, 42, KK.CRIMSON_DEEP, 10, closedDoorG);
  TX(0, -103, 'PAK DARMA · TERTUTUP', 13.5, KK.GOLD_WARM, closedDoorG, { weight: 600 });
  animateEasyProp(closedDoorG, 1020, 645, 45.80, { dy: 20, dur: 0.50 });

  const jokoEasyWrap = G({ opacity: '0' }, z1ReactG);
  const jokoEasy = mkTc032Char(jokoEasyWrap, 0, 0, 0.82, 'joko', -1);
  animateEasyProp(jokoEasyWrap, 1340, 845, 46.20, { dx: 20, dy: 0, dur: 0.50 });

  drawSolidPill(z1ReactG, 1180, 325, 'Hanya yang Mudah Dijangkau', KK.CRIMSON_DEEP, KK.GOLD_WARM, 47.26, {
    size: 21, h: 54, padX: 26, icon: 'cross', dur: 0.48
  });

  // --- ZONE 2 (03D · x=1660..2860): Pola Terencana + Pagar Kewenangan + Portal Map ---
  const z2PlanG = bindZoneEnvelope(G({}, env.hero), 49.40, 59.80, 0.42, 0.01);
  const rakaPlanW04 = mkTc032Char(z2PlanG, 1690, 845, 0.90, 'raka', 1);

  // Center Portal Garden Map Table at (2390, 475)
  const portalMapG = G({ opacity: '0' }, z2PlanG);
  R(-230, -155, 460, 310, '#123652', 26, portalMapG, { filter: 'url(#propRimShadow)' });
  R(-208, -133, 416, 266, '#1D5E6E', 20, portalMapG);
  EL(0, 20, 175, 88, '#2E8B6E', portalMapG);
  CI(0, -12, 42, KK.GOLD_WARM, portalMapG, { opacity: '0.85' });
  TX(0, -100, 'PETA KEBUN HUBUNGAN B2B', 16.5, KK.WHITE_PURE, portalMapG, { weight: 600, 'letter-spacing': '0.05em' });
  animateEasyProp(portalMapG, 2390, 475, 49.85, { dy: 24, dur: 0.54 });

  // 4 Planned Decision Pillars around the Portal Map (> 210px clear of Raka!)
  [
    { x: 2115, y: 265, txt: '1. Siapa Dihubungi', t0: 53.57 },
    { x: 2665, y: 265, txt: '2. Kapan Waktu Tepat', t0: 54.60 },
    { x: 2115, y: 690, txt: '3. Saluran Terbaik', t0: 55.55 },
    { x: 2665, y: 690, txt: '4. Tujuan Jelas', t0: 56.97 }
  ].forEach((pl) => {
    drawSolidPill(z2PlanG, pl.x, pl.y, pl.txt, KK.NAVY_CARD, KK.CYAN_SOFT, pl.t0, {
      size: 20, h: 52, padX: 26, icon: 'check', dur: 0.48
    });
  });

  // Authority Fence Badge ("Batas Kewenangan & Kebijakan ✓" at 58.65s)
  drawSolidPill(z2PlanG, 2390, 175, 'Dalam Batas Kewenangan & Kebijakan', KK.MINT_DEEP, KK.WHITE_PURE, 58.65, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.48
  });

  ANIM((t) => {
    animateSceneActor(waitDesk.ch, t, [{ t: 40.15, dur: 0, pose: 'confused' }], false, 40.15);
    animateSceneActor(jokoEasy, t, [{ t: 46.20, dur: 0, pose: 'presentLeft' }], false, 40.15);
    animateSceneActor(rakaPlanW04, t, [
      { t: 49.50, dur: 0,    pose: 'presentRight' },
      { t: 53.50, dur: 0.70, pose: 'pointRight' },
      { t: 57.50, dur: 0.70, pose: 'confidentChest' }
    ], t >= 50.35 && t <= 61.10, 40.15);
  });
}

/* ============================================================================
   W05 · 00:59.75–01:33.25 · SET C KEBUN HUBUNGAN: BUYING CENTER & CHAMPION (Covers 04A, 04B, 04C, 04D)
   - Zone 1 (04A & 04B · 59.75..75.60s, cx=860->1000): Raka & Nadia enter Set C Morning Garden with rotating Waterwheel; 5 Buying Center Role Stakes plant one-by-one at exact VO words (Pengguna 70.90s, Pemberi Pengaruh 71.38s, Pembeli 72.35s, Pengambil Keputusan 73.16s, Penjaga Akses 74.21s).
   - Zone 2 (04C · 75.60..84.40s, cx=1000->2360): Track-Matte Boardroom Vignette where Mas Joko (Champion) stands defending Raka's leaf-emblem proposal before seated Pak Darma & Bu Wulan (without Raka!).
   - Zone 3 (04D · 84.40..93.25s, cx=2360->3680): Camera trucks along 3 Character Plots mapping Pak Darma (Pengambil Keputusan 86.37s), Bu Wulan (Pembeli 89.22s), and Mas Joko (Pengguna 91.15s).
============================================================================ */
{
  const s = createStage('w05_setC_buying_center_and_champion', 59.75, 93.25, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 835 });
  const defs = document.getElementById('masterDefs');

  // --- ZONE 1 (04A & 04B · x=200..1760): Kebun Hubungan & 5 Papan Peran Buying Center ---
  const z1BuyG = bindZoneEnvelope(G({}, env.hero), 59.75, 75.75, 0.01, 0.45);
  const z1WheelOnlyG = bindZoneEnvelope(G({}, z1BuyG), 59.75, 65.45, 0.01, 0.45);
  drawGardenWaterwheelAndReservoir(z1WheelOnlyG, 1035, 785, 0.92);

  pill(z1BuyG, 980, 132, 540, 54, 'LANGKAH 1 · KENALI BUYING CENTER', 21, KK.NAVY_CARD, KK.GOLD_WARM, 62.49);

  const rakaW05  = mkTc032Char(z1BuyG, 240, 835, 0.88, 'raka', 1);
  const nadiaW05 = mkTc032Char(z1BuyG, 1720, 835, 0.86, 'nadia', -1);

  // 5 Buying Center Garden Beds & Stakes (Planted at 70.90s, 71.38s, 72.35s, 73.16s, 74.21s — > 140px clear of Raka & Nadia!)
  const bcStakes = [
    { x: 570,  y: 695, role: '1. Pengguna',            col: KK.MINT_DEEP,   accent: KK.MINT_VIVID, t0: 70.90 },
    { x: 775,  y: 555, role: '2. Pemberi Pengaruh',    col: '#17546B',      accent: KK.CYAN_NEON,  t0: 71.38 },
    { x: 980,  y: 695, role: '3. Pembeli',             col: '#8A422E',      accent: KK.AMBER_HOT,  t0: 72.35 },
    { x: 1185, y: 555, role: '4. Pengambil Keputusan', col: '#1C3568',      accent: KK.GOLD_WARM,  t0: 73.16 },
    { x: 1390, y: 695, role: '5. Penjaga Akses',       col: '#35235C',      accent: KK.CYAN_SOFT,  t0: 74.21 }
  ];
  bcStakes.forEach((st) => {
    // Soil Plot
    const plotG = G({ opacity: '0' }, z1BuyG);
    R(-82, -18, 164, 36, '#6B4223', 14, plotG);
    EL(0, -18, 72, 12, '#4E2E16', plotG);
    animateEasyProp(plotG, st.x, st.y + 42, 65.62, { dy: 16, dur: 0.50 });

    // Wooden Stake + Role Plaque + Sprout
    const stkG = G({ opacity: '0' }, z1BuyG);
    R(-6, -110, 12, 135, '#C98A55', 4, stkG);
    PA('M 0 -32 C -24 -52 -28 -24 0 -18 C 28 -24 24 -52 0 -32 Z', st.accent, stkG);
    R(-92, -148, 184, 52, st.col, 16, stkG, { filter: 'url(#propRimShadow)' });
    R(-92, -148, 184, 8, st.accent, 4, stkG);
    TX(0, -116, st.role, 15, KK.WHITE_PURE, stkG, { weight: 600 });
    animateEasyProp(stkG, st.x, st.y, st.t0, { dy: -32, dur: 0.48 });
  });

  // --- ZONE 2 (04C · x=1960..2760): Vignette Ruang Rapat Internal Pelanggan (Champion Mas Joko!) ---
  const z2ChampG = bindZoneEnvelope(G({}, env.hero), 75.50, 84.55, 0.42, 0.45);
  const champMatte = mkTrackMatte(defs, 'w05ChampClip', -380, -210, 760, 420, 28, null);
  const champFrameG = G({ opacity: '0' }, z2ChampG);
  R(-392, -222, 784, 444, KK.GOLD_WARM, 34, champFrameG, { filter: 'url(#propRimShadow)' });
  R(-380, -210, 760, 420, '#132A4F', 28, champFrameG);
  const champInnerG = G({ 'clip-path': 'url(#w05ChampClip)' }, champFrameG);
  R(-380, -210, 760, 70, KK.NAVY_CARD, 0, champInnerG);
  TX(0, -166, 'RUANG RAPAT INTERNAL PELANGGAN (TANPA RAKA)', 16.5, KK.GOLD_WARM, champInnerG, { weight: 600, 'letter-spacing': '0.045em' });
  // Boardroom table & Seated Pak Darma + Bu Wulan listening to Champion Mas Joko (0% overlap!)
  const brDarma = mkTc032SeatedActor(champInnerG, -235, 205, 0.62, 'darma', 1, { monCol: KK.GOLD_WARM });
  const brWulan = mkTc032SeatedActor(champInnerG, -20, 205, 0.62, 'wulan', 1, { monCol: KK.CYAN_SOFT });
  const brJoko  = mkTc032Char(champInnerG, 275, 205, 0.68, 'joko', -1);
  // Green Leaf Proposal Board presented cleanly between Bu Wulan and Mas Joko
  const leafPropG = G({ transform: 'translate(150, -35)' }, champInnerG);
  R(-58, -42, 116, 84, KK.CREAM_WARM, 12, leafPropG, { filter: 'url(#propRimShadow)' });
  R(-58, -42, 116, 22, KK.MINT_DEEP, 10, leafPropG);
  TX(0, -26, 'SOLUSI RAKA', 11, KK.WHITE_PURE, leafPropG, { weight: 600 });
  CI(0, 10, 18, KK.MINT_VIVID, leafPropG);
  animateEasyProp(champFrameG, 2360, 435, 76.55, { dy: 26, dur: 0.56 });

  drawSolidPill(z2ChampG, 2360, 715, 'Champion · Membela Solusimu di Rapat', KK.MINT_DEEP, KK.WHITE_PURE, 79.02, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.50
  });

  // --- ZONE 3 (04D · x=3060..4320): Pemetaan 3 Tokoh PT Mitra Logistik (Name plaque below feet, 0% face overlap!) ---
  const z3MapG = bindZoneEnvelope(G({}, env.hero), 84.30, 93.30, 0.42, 0.01);
  const mapChars = [
    { x: 3240, role: 'darma', name: 'Pak Darma · Operasi',  badge: 'Pengambil Keputusan', col: '#1C3568', t0: 86.37 },
    { x: 3680, role: 'wulan', name: 'Bu Wulan · Pengadaan', badge: 'Pembeli Resmi',       col: '#8A422E', t0: 89.22 },
    { x: 4120, role: 'joko',  name: 'Mas Joko · Gudang',    badge: 'Pengguna Harian',     col: KK.MINT_DEEP, t0: 91.15 }
  ];
  const mapActors = mapChars.map((mc) => {
    const pG = G({ opacity: '0' }, z3MapG);
    R(-135, -22, 270, 44, '#6B4223', 16, pG);
    const ch = mkTc032Char(pG, 0, -10, 0.82, mc.role, -1);
    R(-145, 16, 290, 48, KK.NAVY_CARD, 16, pG, { filter: 'url(#propRimShadow)' });
    TX(0, 46, mc.name, 16.5, KK.WHITE_PURE, pG, { weight: 600 });
    animateEasyProp(pG, mc.x, 770, 84.80, { dy: 22, dur: 0.52 });

    drawSolidPill(z3MapG, mc.x, 265, mc.badge, mc.col, KK.GOLD_WARM, mc.t0, {
      size: 20, h: 52, padX: 26, icon: 'check', dur: 0.48
    });
    return { ch, t0: mc.t0 };
  });

  ANIM((t) => {
    animateCharWalkSegment(
      rakaW05, t, 220, 290, 835, 0.88,
      60.10, 1.40, 'presentRight', 'pointRight',
      t >= 62.49 && t <= 75.10, 59.75
    );
    animateSceneActor(nadiaW05, t, [
      { t: 59.75, dur: 0,    pose: 'calmFront' },
      { t: 70.90, dur: 0.80, pose: 'presentLeft' }
    ], false, 59.75);

    // Zone 2 Champion Boardroom Acting
    animateSceneActor(brJoko, t, [
      { t: 76.50, dur: 0,    pose: 'presentLeft' },
      { t: 79.02, dur: 0.70, pose: 'pointLeft' },
      { t: 81.68, dur: 0.70, pose: 'confidentChest' }
    ], false, 59.75);
    animateSceneActor(brDarma.ch, t, [{ t: 76.50, dur: 0, pose: 'inspectMonitorSeated' }, { t: 81.68, dur: 0.70, pose: 'nodApproveSeated' }], false, 59.75);
    animateSceneActor(brWulan.ch, t, [{ t: 76.50, dur: 0, pose: 'inspectMonitorSeated' }, { t: 81.99, dur: 0.70, pose: 'nodApproveSeated' }], false, 59.75);

    // Zone 3 Mapped Actors Acting
    mapActors.forEach((ma) => {
      animateSceneActor(ma.ch, t, [
        { t: 84.50, dur: 0,    pose: 'calmFront' },
        { t: ma.t0, dur: 0.65, pose: 'confidentChest' }
      ], false, 59.75);
    });
  });
}

/* ============================================================================
   W06 · 01:33.25–02:10.20 · SKALA -3..+3 & U, NERACA BUKTI, & PATOK SKOR (Covers 05A, 05B, 05C, 05D)
   - Zone 1 (05A · 93.25..102.35s, cx=920->980): Botanical Meteran Hubungan -3..+3 (97.25..98.86s) & Seed Pouch "U · Belum Dikenal" (99.85s). Zero floating bottom HUD bar!
   - Zone 2 (05B · 102.35..115.70s, cx=980->2320): Neraca Bukti Perilaku — 3 Evidence Weights tip scale +14° (Kontak 106.12s, Terbuka Info 108.05s, Sebutan Positif 110.77s) -> 1.52s dramatic pause as "Sekadar Ramah" lands at 112.22s with 0° tip -> "Keramahan ≠ Bukti ✗" at 113.74s!
   - Zone 3 (05C & 05D · 115.70..130.20s, cx=2320->3560->3660 z=1.06): Raka plants Stake "Pak Darma · Skor 0" (118.69s) & Stake "Mas Joko · Skor +2 ✓" (124.23s), then attaches Evidence Tag (Tanggal 127.39s & 1 Bukti Utama 128.33s).
============================================================================ */
{
  const s = createStage('w06_setC_scale_and_evidence_balance', 93.25, 130.20, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 840 });

  // --- ZONE 1 (05A · x=160..1760): Meteran Hubungan -3 s.d. +3 & Kantong Benih U ---
  const z1ScaleG = bindZoneEnvelope(G({}, env.hero), 93.25, 102.45, 0.01, 0.45);
  pill(z1ScaleG, 960, 132, 540, 54, 'LANGKAH 2 · UKUR KEKUATAN HUBUNGAN', 21, KK.NAVY_CARD, KK.GOLD_WARM, 94.18);

  const rakaW06 = mkTc032Char(z1ScaleG, 225, 840, 0.90, 'raka', 1);

  // Raised Botanical Bed for -3..+3 & U
  const bedG = G({ opacity: '0' }, z1ScaleG);
  R(-640, -28, 1280, 56, '#6B4223', 20, bedG, { filter: 'url(#propRimShadow)' });
  R(-620, -20, 1240, 16, '#4E2E16', 8, bedG);
  animateEasyProp(bedG, 1040, 675, 94.50, { dy: 20, dur: 0.52 });

  const scaleStages = [
    { x: 470,  code: '-3', lbl: 'Layu',        col: KK.CRIMSON_DEEP, h: 28, t0: 97.25 },
    { x: 625,  code: '-2', lbl: 'Menurun',     col: KK.CORAL_CRISIS, h: 42, t0: 97.48 },
    { x: 780,  code: '-1', lbl: 'Rapuh',       col: KK.AMBER_HOT,    h: 56, t0: 97.70 },
    { x: 935,  code: '0',  lbl: 'Netral',      col: '#536A86',       h: 72, t0: 97.93 },
    { x: 1090, code: '+1', lbl: 'Tumbuh',      col: KK.TEAL_BRIGHT,  h: 94, t0: 98.18 },
    { x: 1245, code: '+2', lbl: 'Kuat',        col: KK.MINT_DEEP,    h: 118, t0: 98.41 },
    { x: 1400, code: '+3', lbl: 'Mitra Utama', col: KK.MINT_VIVID,   h: 144, t0: 98.65 },
    { x: 1585, code: 'U',  lbl: 'Belum Kenal', col: KK.GOLD_WARM,    h: 64,  t0: 99.85, isSeed: true }
  ];
  scaleStages.forEach((st) => {
    const sG = G({ opacity: '0' }, z1ScaleG);
    if (st.isSeed) {
      R(-44, -82, 88, 76, '#C98A55', 16, sG, { filter: 'url(#propRimShadow)' });
      CI(0, -44, 20, KK.NAVY_CARD, sG);
      TX(0, -37, '?', 20, KK.GOLD_WARM, sG, { weight: 600 });
    } else {
      R(-4, -st.h, 8, st.h, '#2E8B6E', 4, sG);
      CI(0, -st.h, 18 + Math.max(0, Number(st.code) + 2) * 4, st.col, sG);
    }
    R(-48, 22, 96, 44, st.col, 22, sG, { filter: 'url(#propRimShadow)' });
    TX(0, 50, st.code, 20, st.code === 'U' || st.code === '+3' ? KK.INK_DARK : KK.WHITE_PURE, sG, { weight: 600 });
    TX(0, 96, st.lbl, 15, KK.WHITE_PURE, sG, { weight: 600 });
    animateEasyProp(sG, st.x, 650, st.t0, { dy: 24, dur: 0.44 });
  });

  drawSolidPill(z1ScaleG, 1020, 255, 'Skala -3 s.d. +3 · Huruf U Belum Dikenal', KK.NAVY_CARD, KK.CYAN_SOFT, 100.25, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.50
  });

  // --- ZONE 2 (05B · x=1820..2740): Raka & Neraca Bukti Perilaku vs Keramahan ---
  const z2BalG = bindZoneEnvelope(G({}, env.hero), 102.20, 115.80, 0.42, 0.45);
  const rakaScale05 = mkTc032Char(z2BalG, 1830, 840, 0.90, 'raka', 1);

  const scaleBaseG = G({ opacity: '0' }, z2BalG);
  R(-130, -32, 260, 32, '#1C3568', 12, scaleBaseG);
  R(-22, -410, 44, 382, '#274B8A', 12, scaleBaseG);
  CI(0, -410, 28, KK.GOLD_WARM, scaleBaseG);
  animateEasyProp(scaleBaseG, 2380, 840, 102.60, { dy: 26, dur: 0.54 });

  const beamHubG = G({ transform: 'translate(2380, 430)', opacity: '0', 'data-self-tf': '1' }, z2BalG);
  const beamRotG = G({}, beamHubG);
  R(-280, -10, 560, 20, KK.GOLD_WARM, 10, beamRotG);

  // Left Pan: "Sekadar Ramah" (Lands at 112.22s during the 1.52s dramatic silence pause — fails to move scale!)
  const leftPanG = G({ transform: 'translate(-240, 0)' }, beamRotG);
  R(-3, 0, 6, 115, '#8FB8DE', 3, leftPanG);
  R(-125, 115, 250, 18, '#536A86', 9, leftPanG);
  const politeCardG = G({ opacity: '0' }, leftPanG);
  R(-105, 18, 210, 94, '#4A2545', 18, politeCardG, { filter: 'url(#propRimShadow)' });
  CI(0, 50, 18, KK.PINK_WEAK, politeCardG);
  TX(0, 56, ':)', 16, KK.INK_DARK, politeCardG, { weight: 600 });
  TX(0, 94, 'Sekadar Ramah', 17, KK.WHITE_PURE, politeCardG, { weight: 600 });

  // Right Pan: 3 Heavy Behavioral Evidence Blocks (106.12s, 108.05s, 110.77s)
  const rightPanG = G({ transform: 'translate(240, 0)' }, beamRotG);
  R(-3, 0, 6, 115, '#8FB8DE', 3, rightPanG);
  R(-135, 115, 270, 18, KK.MINT_VIVID, 9, rightPanG);
  const evBlocks = [
    { y: 62,  txt: '1. Frekuensi Kontak ✓',  col: '#17546B',    t0: 106.12 },
    { y: 6,   txt: '2. Terbuka Informasi ✓', col: KK.MINT_DEEP, t0: 108.05 },
    { y: -50, txt: '3. Sebutan Positif ✓',   col: '#1C3568',    t0: 110.77 }
  ].map((eb) => {
    const bG = G({ transform: 'translate(0, ' + eb.y + ')', opacity: '0' }, rightPanG);
    R(-118, 0, 236, 48, eb.col, 12, bG, { filter: 'url(#propRimShadow)' });
    TX(0, 30, eb.txt, 16, KK.WHITE_PURE, bG, { weight: 600 });
    return { bG, t0: eb.t0 };
  });

  drawSolidPill(z2BalG, 2380, 215, 'Keramahan Bukanlah Bukti Perilaku', KK.CRIMSON_DEEP, KK.GOLD_WARM, 113.74, {
    size: 24, h: 60, padX: 32, icon: 'cross', dur: 0.50
  });

  // --- ZONE 3 (05C & 05D · x=3040..4220): Patok Skor Pak Darma (0) vs Mas Joko (+2) & Kartu Bukti ---
  const z3StakeG = bindZoneEnvelope(G({}, env.hero), 115.55, 130.25, 0.42, 0.01);
  const rakaStakeW06 = mkTc032Char(z3StakeG, 3040, 840, 0.88, 'raka', 1);

  // Pak Darma Plot & Stake Skor 0 (118.69s — cleanly to the right of Raka!)
  const darmaPlot05 = G({ opacity: '0' }, z3StakeG);
  R(-130, -24, 260, 48, '#6B4223', 16, darmaPlot05);
  R(-8, -145, 16, 130, '#8A5630', 5, darmaPlot05);
  R(-135, -215, 270, 78, '#2C3E55', 18, darmaPlot05, { filter: 'url(#propRimShadow)' });
  TX(0, -180, 'Pak Darma · Skor 0', 19, KK.WHITE_PURE, darmaPlot05, { weight: 600 });
  TX(0, -152, 'Belum Pernah Membalas', 14, KK.CYAN_SOFT, darmaPlot05, { weight: 500 });
  animateEasyProp(darmaPlot05, 3510, 780, 118.33, { dy: -28, dur: 0.50 });

  // Mas Joko Plot & Stake Skor +2 (124.23s)
  const jokoPlot05 = G({ opacity: '0' }, z3StakeG);
  R(-130, -24, 260, 48, '#6B4223', 16, jokoPlot05);
  R(-8, -165, 16, 150, '#C98A55', 5, jokoPlot05);
  CI(-45, -85, 22, KK.MINT_VIVID, jokoPlot05);
  CI(45, -95, 26, KK.CYAN_NEON, jokoPlot05);
  R(-145, -235, 290, 82, KK.MINT_DEEP, 18, jokoPlot05, { filter: 'url(#propRimShadow)' });
  TX(0, -198, 'Mas Joko · Skor +2 ✓', 20, KK.WHITE_PURE, jokoPlot05, { weight: 600 });
  TX(0, -170, 'Rutin Telepon & Terbuka', 14, KK.GOLD_WARM, jokoPlot05, { weight: 500 });
  animateEasyProp(jokoPlot05, 3960, 780, 123.86, { dy: -28, dur: 0.50 });

  // 05D Close-Up Evidence Card above Mas Joko's Stake (126.42s..129.46s — > 550px clear of Raka's head!)
  const evTagCard = G({ opacity: '0' }, z3StakeG);
  R(-225, -130, 450, 240, KK.CREAM_WARM, 22, evTagCard, { filter: 'url(#propRimShadow)' });
  R(-225, -130, 450, 50, KK.NAVY_CARD, 22, evTagCard);
  TX(0, -98, 'CATATAN SKOR & BUKTI UTAMA', 17, KK.GOLD_WARM, evTagCard, { weight: 600, 'letter-spacing': '0.05em' });
  animateEasyProp(evTagCard, 3960, 330, 126.42, { dy: 22, dur: 0.48 });

  const rowDateG = G({ opacity: '0' }, z3StakeG);
  R(-190, -22, 380, 44, '#17546B', 12, rowDateG);
  TX(0, 7, 'Tanggal : 14 Oktober ✓', 16.5, KK.WHITE_PURE, rowDateG, { weight: 600 });
  animateEasyProp(rowDateG, 3960, 312, 127.39, { dx: 18, dy: 0, dur: 0.42 });

  const rowProofG = G({ opacity: '0' }, z3StakeG);
  R(-190, -22, 380, 44, KK.MINT_DEEP, 12, rowProofG);
  TX(0, 7, '1 Bukti Utama : Rutin Telepon ✓', 16.5, KK.WHITE_PURE, rowProofG, { weight: 600 });
  animateEasyProp(rowProofG, 3960, 372, 128.33, { dx: 18, dy: 0, dur: 0.42 });

  ANIM((t) => {
    animateSceneActor(rakaW06, t, [
      { t: 93.25, dur: 0,    pose: 'presentRight' },
      { t: 97.25, dur: 0.70, pose: 'pointRight' }
    ], t >= 94.18 && t <= 101.90, 93.25);

    animateSceneActor(rakaScale05, t, [
      { t: 102.35, dur: 0,    pose: 'presentRight' },
      { t: 106.12, dur: 0.65, pose: 'pointRight' },
      { t: 112.22, dur: 0.65, pose: 'ponderChin' },
      { t: 113.74, dur: 0.60, pose: 'confidentChest' }
    ], t >= 103.21 && t <= 115.15, 93.25);

    // Balance scale beam tilt in Zone 2 (05B)
    const bOp = easeInOutCubic(clamp01((t - 102.70) / 0.50));
    beamHubG.setAttribute('opacity', bOp.toFixed(3));
    let tilt = 0;
    evBlocks.forEach((eb, idx) => {
      const u = easeInOutCubic(clamp01((t - eb.t0) / 0.42));
      eb.bG.setAttribute('opacity', u.toFixed(3));
      tilt += u * 4.8;
    });
    // At 112.22s (during the 1.52s dramatic pause!), "Sekadar Ramah" lands on Left Pan but tilt stays locked at +14.4 deg!
    const uPolite = easeInOutCubic(clamp01((t - 112.22) / 0.42));
    politeCardG.setAttribute('opacity', uPolite.toFixed(3));
    beamRotG.setAttribute('transform', 'rotate(' + tilt.toFixed(2) + ')');
    leftPanG.setAttribute('transform', 'translate(-240, 0) rotate(' + (-tilt).toFixed(2) + ')');
    rightPanG.setAttribute('transform', 'translate(240, 0) rotate(' + (-tilt).toFixed(2) + ')');

    // Zone 3 Raka walking slightly while staying cleanly left of both stakes
    animateCharWalkSegment(
      rakaStakeW06, t, 3040, 3140, 840, 0.88,
      120.20, 1.35, 'pointRight', 'confidentChest',
      t >= 116.46 && t <= 129.46, 93.25
    );
  });
}

/* ============================================================================
   W07 · 02:10.20–02:29.25 · LANGKAH 3: TARGET +1, PJ UTAMA/CADANGAN, & PRIORITAS SIRAM (Covers 06A & 06B)
   - Zone 1 (06A · 130.20..140.00s, cx=880->980): Target +1 sprout arc (133.50s), Kalender 1 Periode (135.23s), & Raka (PJ Utama 137.18s) + Nadia (PJ Cadangan 138.61s).
   - Zone 2 (06B · 140.00..149.25s, cx=980->2320): Raka waters Pak Darma's plot 3x ("Hubungi Lebih Sering 3x" 143.91s) then points to Mas Joko's thriving +2 plot ("Sudah Kuat · Cukup Dijaga 1x" 147.32s).
============================================================================ */
{
  const s = createStage('w07_setC_target_and_priority_watering', 130.20, 149.25, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 840 });

  // --- ZONE 1 (06A · x=200..1720): Target +1, 1 Periode, PJ Utama & Cadangan ---
  const z1TargetG = bindZoneEnvelope(G({}, env.hero), 130.20, 140.15, 0.01, 0.45);
  pill(z1TargetG, 920, 132, 520, 54, 'LANGKAH 3 · TETAPKAN ARAH & PJ', 21, KK.NAVY_CARD, KK.GOLD_WARM, 130.84);

  // Target +1 Bridge Plot at (450, 745)
  const targetBedG = G({ opacity: '0' }, z1TargetG);
  R(-200, -26, 400, 52, '#6B4223', 18, targetBedG, { filter: 'url(#propRimShadow)' });
  CI(-105, -48, 22, '#536A86', targetBedG);
  TX(-105, -41, '0', 18, KK.WHITE_PURE, targetBedG, { weight: 600 });
  PA('M -75 -64 Q 0 -138 75 -84', 'none', targetBedG, {
    'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '5', 'stroke-dasharray': '12 8', 'stroke-linecap': 'round'
  });
  R(92, -98, 8, 72, KK.MINT_VIVID, 4, targetBedG);
  CI(96, -108, 28, KK.MINT_DEEP, targetBedG);
  TX(96, -101, '+1', 19, KK.WHITE_PURE, targetBedG, { weight: 600 });
  animateEasyProp(targetBedG, 450, 745, 133.10, { dy: 22, dur: 0.52 });

  drawSolidPill(z1TargetG, 450, 485, 'Naik +1 Langkah Skala', KK.MINT_DEEP, KK.WHITE_PURE, 133.50, {
    size: 21, h: 54, padX: 28, icon: 'check', dur: 0.48
  });

  // 1 Periode Peninjauan Calendar Card at (870, 435)
  const calPeriodG = G({ opacity: '0' }, z1TargetG);
  R(-135, -95, 270, 190, KK.NAVY_CARD, 22, calPeriodG, { filter: 'url(#propRimShadow)' });
  R(-135, -95, 270, 48, KK.TEAL_BRIGHT, 22, calPeriodG);
  TX(0, -64, 'PERIODE TINJAUAN', 15.5, KK.WHITE_PURE, calPeriodG, { weight: 600 });
  drawAnimClockIcon(calPeriodG, 0, 8, 135.47, 26, KK.GOLD_WARM);
  TX(0, 66, '1 Periode Evaluasi', 18, KK.CYAN_SOFT, calPeriodG, { weight: 600 });
  animateEasyProp(calPeriodG, 870, 435, 135.23, { dy: 22, dur: 0.50 });

  // Raka (PJ Utama) & Nadia (PJ Cadangan) standing with generous 330px spacing (x=1250 & x=1580)
  const rakaPJ  = mkTc032Char(z1TargetG, 1250, 840, 0.88, 'raka', -1);
  const nadiaPJ = mkTc032Char(z1TargetG, 1580, 840, 0.86, 'nadia', -1);

  drawSolidPill(z1TargetG, 1250, 295, 'PJ Utama · Raka', KK.NAVY_CARD, KK.CYAN_SOFT, 137.18, {
    size: 20, h: 52, padX: 24, icon: 'check', dur: 0.46
  });
  drawSolidPill(z1TargetG, 1580, 365, 'PJ Cadangan · Nadia', '#35235C', KK.GOLD_WARM, 138.61, {
    size: 20, h: 52, padX: 24, icon: 'check', dur: 0.46
  });

  // --- ZONE 2 (06B · x=1780..2940): Prioritas Siram Petak Darma (3x) vs Petak Joko (1x) ---
  const z2WaterG = bindZoneEnvelope(G({}, env.hero), 139.85, 149.30, 0.42, 0.01);
  const rakaWater = mkTc032Char(z2WaterG, 1780, 840, 0.90, 'raka', 1);

  // Petak Pak Darma (Keputusan · Jauh dari Target -> Siram 3x!) at x=2240 (cleanly right of Raka!)
  const darmaBed06 = G({ opacity: '0' }, z2WaterG);
  R(-135, -24, 270, 48, '#6B4223', 16, darmaBed06);
  R(-6, -85, 12, 65, KK.MINT_VIVID, 4, darmaBed06);
  CI(0, -95, 24, KK.TEAL_BRIGHT, darmaBed06);
  TX(0, 6, 'Pak Darma · Keputusan (0 → +1)', 15, KK.WHITE_PURE, darmaBed06, { weight: 600 });
  animateEasyProp(darmaBed06, 2240, 785, 140.50, { dy: 20, dur: 0.48 });

  // Animated Water Stream Drops over Darma Bed
  const waterDropsDarma = [-24, 0, 24].map((dx, i) => {
    return CI(2240 + dx, 635 + i * 18, 6.5, KK.CYAN_NEON, z2WaterG, { opacity: '0' });
  });

  drawSolidPill(z2WaterG, 2240, 435, 'Prioritas Keputusan · Hubungi 3x', KK.NAVY_CARD, KK.CYAN_NEON, 143.91, {
    size: 20, h: 52, padX: 24, icon: 'check', dur: 0.48
  });

  // Petak Mas Joko (Sudah Kuat +2 -> Cukup Dijaga 1x!) at x=2750
  const jokoBed06 = G({ opacity: '0' }, z2WaterG);
  R(-135, -24, 270, 48, '#6B4223', 16, jokoBed06);
  R(-8, -145, 16, 125, '#2E8B6E', 5, jokoBed06);
  CI(-32, -135, 24, KK.MINT_VIVID, jokoBed06);
  CI(32, -145, 28, KK.GOLD_WARM, jokoBed06);
  TX(0, 6, 'Mas Joko · Sudah Kuat (+2)', 15, KK.WHITE_PURE, jokoBed06, { weight: 600 });
  animateEasyProp(jokoBed06, 2750, 785, 145.60, { dy: 20, dur: 0.48 });

  drawSolidPill(z2WaterG, 2750, 435, 'Sudah Kuat · Cukup Dijaga 1x', KK.MINT_DEEP, KK.WHITE_PURE, 147.32, {
    size: 20, h: 52, padX: 24, icon: 'check', dur: 0.48
  });

  ANIM((t) => {
    animateSceneActor(rakaPJ, t, [
      { t: 130.20, dur: 0,    pose: 'presentLeft' },
      { t: 137.18, dur: 0.65, pose: 'confidentChest' }
    ], t >= 130.84 && t <= 139.43, 130.20);
    animateSceneActor(nadiaPJ, t, [
      { t: 130.20, dur: 0,    pose: 'calmFront' },
      { t: 138.61, dur: 0.65, pose: 'presentLeft' }
    ], false, 130.20);

    // Zone 2 Raka watering Darma plot then pointing to Joko plot while staying cleanly on the left (1780 -> 1860)
    animateCharWalkSegment(
      rakaWater, t, 1780, 1860, 840, 0.90,
      144.80, 1.25, 'pointRight', 'presentRight',
      t >= 140.71 && t <= 148.12, 130.20
    );

    const wAct = (t >= 141.00 && t <= 144.80) ? 1 : 0;
    waterDropsDarma.forEach((d, idx) => {
      if (!wAct) { d.setAttribute('opacity', '0'); return; }
      const cyc = ((t * 2.4) + idx * 0.33) % 1;
      d.setAttribute('cy', (605 + cyc * 125).toFixed(1));
      d.setAttribute('opacity', Math.sin(cyc * Math.PI).toFixed(2));
    });
  });
}

/* ============================================================================
   W08 · 02:29.25–02:47.80 · LANGKAH 4: RENCANA 1 HALAMAN (7 BLOK) & PESAN BERGUNA (Covers 07A & 07B)
   - Zone 1 (07A · 149.25..162.10s, cx=920->960): Seated Raka types as 7 Blocks of the One-Page Interaction Plan light up 1:1 with VO (153.38s..160.54s).
   - Zone 2 (07B · 162.10..167.80s, cx=960->2240): Raka presents Value-Rich Insight Envelope ("Pesan Berguna ✓" 163.37s) vs Crossed-Out Empty Meeting Request ("Sekadar Minta Ketemu ✗" 165.70s).
============================================================================ */
{
  const s = createStage('w08_setA_one_page_charter_and_message_value', 149.25, 167.80, 'dark');
  const env = buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  // --- ZONE 1 (07A · x=200..1580): Rencana Interaksi 1 Halaman (7 Blok) ---
  const z1CharterG = bindZoneEnvelope(G({}, env.hero), 149.25, 162.20, 0.01, 0.45);
  pill(z1CharterG, 960, 126, 560, 52, 'LANGKAH 4 · RENCANA INTERAKSI 1 HALAMAN', 21, KK.NAVY_CARD, KK.GOLD_WARM, 149.54);

  const rakaDesk07 = mkTc032SeatedActor(z1CharterG, 390, 845, 0.88, 'raka', 1, { monCol: KK.CYAN_NEON });
  const charterHolder07 = G({ opacity: '0' }, z1CharterG);
  const plan07 = buildTc032OnePagePlan(charterHolder07, 0, 0, 0.96, { title: 'RENCANA INTERAKSI · 1 HALAMAN (7 UNSUR)' });
  animateEasyProp(charterHolder07, 1140, 465, 150.34, { dy: 24, dur: 0.56 });

  const blockTrigs07 = [153.38, 154.44, 155.50, 156.49, 158.51, 159.20, 160.54];

  // --- ZONE 2 (07B · x=1760..2740): Pesan Berguna ✓ vs Sekadar Minta Ketemu ✗ ---
  const z2MsgValG = bindZoneEnvelope(G({}, env.hero), 161.95, 167.85, 0.42, 0.01);
  const rakaStand07 = mkTc032Char(z2MsgValG, 1780, 845, 0.90, 'raka', 1);

  // Left Card: Amplop & Grafik Pesan Berguna (x=2160, y=425)
  const valCardG = G({ opacity: '0' }, z2MsgValG);
  R(-165, -155, 330, 310, '#143957', 24, valCardG, { filter: 'url(#propRimShadow)' });
  R(-165, -155, 330, 54, KK.MINT_DEEP, 24, valCardG);
  TX(0, -121, 'ISI PESAN BERGUNA', 18, KK.WHITE_PURE, valCardG, { weight: 600 });
  R(-125, -75, 250, 145, KK.CREAM_WARM, 16, valCardG);
  R(-92, 10, 38, 45, KK.CYAN_SOFT, 6, valCardG);
  R(-24, -18, 38, 73, KK.MINT_VIVID, 6, valCardG);
  R(44, -44, 38, 99, KK.GOLD_WARM, 6, valCardG);
  drawAnimCheck(valCardG, 0, 112, 163.50, 20, KK.WHITE_PURE, KK.MINT_VIVID);
  animateEasyProp(valCardG, 2160, 425, 162.90, { dy: 24, dur: 0.50 });

  drawSolidPill(z2MsgValG, 2160, 645, 'Bawa Solusi & Data Berguna', KK.MINT_DEEP, KK.WHITE_PURE, 163.37, {
    size: 20, h: 52, padX: 26, icon: 'check', dur: 0.48
  });

  // Right Card: Amplop Kosong Sekadar Minta Ketemu (x=2590, y=425)
  const emptyCardG = G({ opacity: '0' }, z2MsgValG);
  R(-165, -155, 330, 310, '#2B1435', 24, emptyCardG, { filter: 'url(#propRimShadow)' });
  R(-165, -155, 330, 54, KK.CRIMSON_DEEP, 24, emptyCardG);
  TX(0, -121, 'TANPA NILAI TAMBAH', 18, KK.GOLD_WARM, emptyCardG, { weight: 600 });
  R(-125, -75, 250, 145, 'rgba(255,255,255,0.10)', 16, emptyCardG);
  TX(0, 6, 'Kapan Bisa Ketemu?', 18, 'rgba(255,255,255,0.70)', emptyCardG, { weight: 500 });
  drawAnimCross(emptyCardG, 0, 112, 165.80, 20, KK.WHITE_PURE, KK.CORAL_CRISIS);
  animateEasyProp(emptyCardG, 2590, 425, 165.47, { dy: 24, dur: 0.50 });

  drawSolidPill(z2MsgValG, 2590, 645, 'Sekadar Minta Bertemu', KK.CRIMSON_DEEP, KK.GOLD_WARM, 165.70, {
    size: 20, h: 52, padX: 26, icon: 'cross', dur: 0.48
  });

  ANIM((t) => {
    animateSceneActor(rakaDesk07.ch, t, [
      { t: 149.25, dur: 0,    pose: 'typingSeated' },
      { t: 155.50, dur: 0.70, pose: 'inspectMonitorSeated' },
      { t: 158.50, dur: 0.70, pose: 'typingSeated' }
    ], t >= 149.38 && t <= 161.67, 149.25);

    plan07.blocks.forEach((blk, idx) => {
      const u = easeInOutCubic(clamp01((t - blockTrigs07[idx]) / 0.42));
      blk.g.setAttribute('opacity', (0.18 + 0.82 * u).toFixed(3));
    });

    animateSceneActor(rakaStand07, t, [
      { t: 162.10, dur: 0,    pose: 'presentRight' },
      { t: 165.47, dur: 0.65, pose: 'pointRight' }
    ], t >= 162.90 && t <= 167.24, 149.25);
  });
}

/* ============================================================================
   W09 · 02:47.80–03:08.65 · LANGKAH 5: ETIKA, BRANKAS PDP, SHREDDER & ANTIGRATIFIKASI (Covers 08A, 08B, 08C)
   - Zone 1 (08A · 167.80..177.90s, cx=880->960): Seated Raka stores Relevant Work Data (172.75s) into Armored Sistem Resmi CRM Vault (175.78s).
   - Zone 2 (08B · 177.90..183.90s, cx=960->2160): Standing Raka feeds 3 Forbidden Personal Data Cards into Industrial Paper Shredder (Keyakinan 179.24s, Kabar Keluarga 180.65s, Opini Pribadi 182.60s).
   - Zone 3 (08C · 183.90..188.65s, cx=2160->3340): Two-Shot — Raka politely declines luxury gift parcel from Courier with Official "Kebijakan Antigratifikasi ✓" shield seal (185.81s).
============================================================================ */
{
  const s = createStage('w09_setA_ethics_pdp_and_antigratifikasi', 167.80, 188.65, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  // --- ZONE 1 (08A · x=200..1580): Data Relevan -> Brankas Sistem Resmi Perusahaan ---
  const z1VaultG = bindZoneEnvelope(G({}, env.hero), 167.80, 178.00, 0.01, 0.45);
  pill(z1VaultG, 920, 132, 540, 54, 'LANGKAH 5 · ETIKA & PERLINDUNGAN DATA (PDP)', 20, KK.NAVY_CARD, KK.CYAN_SOFT, 168.64);

  const rakaPdpDesk = mkTc032SeatedActor(z1VaultG, 420, 845, 0.88, 'raka', 1, { monCol: KK.MINT_VIVID });

  // Armored Sistem Resmi CRM Vault at (1260, 455)
  const vaultG = G({ opacity: '0' }, z1VaultG);
  R(-185, -185, 370, 370, '#132B52', 28, vaultG, { filter: 'url(#propRimShadow)' });
  R(-162, -162, 324, 324, '#1B3E6E', 22, vaultG);
  CI(0, -10, 74, KK.NAVY_CARD, vaultG);
  CI(0, -10, 56, KK.MINT_DEEP, vaultG);
  drawAnimCheck(vaultG, 0, -10, 176.04, 24, KK.WHITE_PURE, KK.MINT_VIVID);
  TX(0, -122, 'SISTEM RESMI PERUSAHAAN', 16.5, KK.CYAN_SOFT, vaultG, { weight: 600, 'letter-spacing': '0.05em' });
  TX(0, 118, 'Terenkripsi & Patuh UU PDP ✓', 15.5, KK.WHITE_PURE, vaultG, { weight: 600 });
  animateEasyProp(vaultG, 1260, 455, 170.05, { dy: 24, dur: 0.54 });

  // 2 Verified Work Data Cards sliding into the Vault
  [
    { y: 385, txt: '1. Data Kerja Relevan',      t0: 172.75 },
    { y: 465, txt: '2. Catatan Interaksi Resmi', t0: 174.09 }
  ].forEach((dc) => {
    drawSolidPill(z1VaultG, 835, dc.y, dc.txt, KK.MINT_DEEP, KK.WHITE_PURE, dc.t0, {
      size: 20, h: 52, padX: 26, icon: 'check', dur: 0.46
    });
  });

  // --- ZONE 2 (08B · x=1780..2680): Mesin Penghancur Kertas (3 Data Terlarang) ---
  const z2ShredG = bindZoneEnvelope(G({}, env.hero), 177.75, 184.00, 0.42, 0.45);
  const rakaShred = mkTc032Char(z2ShredG, 1820, 845, 0.90, 'raka', 1);

  const shredderG = G({ opacity: '0' }, z2ShredG);
  R(-155, -210, 310, 210, '#16284C', 20, shredderG, { filter: 'url(#propRimShadow)' });
  R(-170, -236, 340, 34, '#274472', 12, shredderG);
  R(-115, -226, 230, 10, KK.CORAL_CRISIS, 5, shredderG);
  TX(0, -162, 'PENGHANCUR DATA PRIBADI', 15, KK.GOLD_WARM, shredderG, { weight: 600 });
  [-85, -42, 0, 42, 85].forEach((sx) => {
    R(sx - 6, -125, 12, 95, 'rgba(255,255,255,0.22)', 4, shredderG);
  });
  animateEasyProp(shredderG, 2260, 845, 178.00, { dy: 22, dur: 0.48 });

  [
    { y: 315, txt: 'Keyakinan Pribadi',         t0: 179.24 },
    { y: 395, txt: 'Kabar Keluarga Tidak Resmi', t0: 180.65 },
    { y: 475, txt: 'Opini Pribadi Subjektif',    t0: 182.60 }
  ].forEach((fc) => {
    drawSolidPill(z2ShredG, 2260, fc.y, fc.txt, KK.CRIMSON_DEEP, KK.GOLD_WARM, fc.t0, {
      size: 20, h: 52, padX: 26, icon: 'cross', dur: 0.44
    });
  });

  // --- ZONE 3 (08C · x=2900..3820): Kebijakan Antigratifikasi (Tolak Parsel — generous clearance!) ---
  const z3AntiG = bindZoneEnvelope(G({}, env.hero), 183.75, 188.70, 0.42, 0.01);
  const rakaAnti = mkTc032Char(z3AntiG, 2940, 845, 0.90, 'raka', 1);
  const courierAnti = mkTc032Char(z3AntiG, 3720, 845, 0.88, 'courier', -1);

  // Gift Hamper Box on Pedestal Table between Raka & Courier (x=3330, y=703)
  const giftTblG = G({ transform: 'translate(3330, 703)', 'data-self-tf': '1' }, z3AntiG);
  drawEnvTable(giftTblG, 0, 142, 220, 142, KK.WOOD_WARM, KK.SLATE_DESK);
  R(-62, -84, 124, 84, KK.CRIMSON_DEEP, 14, giftTblG);
  R(-10, -84, 20, 84, KK.GOLD_WARM, 4, giftTblG);
  R(-62, -48, 124, 16, KK.GOLD_WARM, 4, giftTblG);

  // Antigratifikasi Official Shield Stamp (185.81s — placed at y=315 with > 110px clearance from both actors!)
  const stampG = G({ opacity: '0' }, z3AntiG);
  R(-205, -58, 410, 116, KK.NAVY_CARD, 24, stampG, { filter: 'url(#propRimShadow)' });
  R(-195, -48, 390, 96, '#17546B', 18, stampG);
  TX(0, -8, 'PATUH ANTIGRATIFIKASI ✓', 21, KK.GOLD_WARM, stampG, { weight: 600, 'letter-spacing': '0.05em' });
  TX(0, 26, 'Tolak Hadiah & Jamuan di Luar Aturan', 15, KK.WHITE_PURE, stampG, { weight: 500 });
  animateEasyProp(stampG, 3330, 315, 185.29, { dy: -28, dur: 0.48 });

  ANIM((t) => {
    animateSceneActor(rakaPdpDesk.ch, t, [
      { t: 167.80, dur: 0,    pose: 'typingSeated' },
      { t: 175.78, dur: 0.65, pose: 'nodApproveSeated' }
    ], t >= 168.64 && t <= 177.37, 167.80);

    animateSceneActor(rakaShred, t, [
      { t: 177.90, dur: 0,    pose: 'pointRight' },
      { t: 180.65, dur: 0.65, pose: 'presentRight' }
    ], t >= 178.20 && t <= 183.44, 167.80);

    animateSceneActor(rakaAnti, t, [
      { t: 183.90, dur: 0,    pose: 'presentRight' },
      { t: 185.29, dur: 0.60, pose: 'confidentChest' }
    ], t >= 184.73 && t <= 187.53, 167.80);
    animateSceneActor(courierAnti, t, [{ t: 183.90, dur: 0, pose: 'presentLeft' }], false, 167.80);
  });
}

/* ============================================================================
   W10 · 03:08.65–03:21.30 · LANGKAH 6: UJI KENYATAAN & FULL-SCREEN ZOOM-IN KACA PEMBESAR AKAR (Covers 09A & 09B)
   - Zone 1 (09A · 188.65..197.30s, cx=760->820): Skor Tetap 0 (191.97s) -> "Ubah Isi & Cara Interaksi ✓" (192.96s) vs "Sekadar Tambah Frekuensi ✗" (195.58s).
   - Zone 2 (09B · 197.30..201.30s, Camera Transition Zoom-In cx=2320->2350, cy=500, z=1.24->1.32): Full-Screen focus on Raka holding Upright 3-Layer Anatomical Magnifying Glass in his raised Right Hand inspecting the underground root bottleneck ("Uji Dugaan Penyebab Lebih Dahulu ✓" 197.83s).
============================================================================ */
{
  const s = createStage('w10_setC_reality_test_and_root_inspection', 188.65, 201.30, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 840 });

  // --- ZONE 1 (09A · x=200..1360): Skor Tidak Bergerak -> Ubah Isi & Cara ---
  const z1StuckG = bindZoneEnvelope(G({}, env.hero), 188.65, 197.40, 0.01, 0.45);
  pill(z1StuckG, 880, 132, 540, 54, 'LANGKAH 6 · UJI RENCANA DENGAN KENYATAAN', 20, KK.NAVY_CARD, KK.GOLD_WARM, 188.90);

  const nadiaW10 = mkTc032Char(z1StuckG, 280, 840, 0.86, 'nadia', 1);
  const rakaW10  = mkTc032Char(z1StuckG, 560, 840, 0.90, 'raka', 1);

  // Stuck Plot Card at (1020, 485) — generous clearance between circle 0 and text!
  const stuckPlotG = G({ opacity: '0' }, z1StuckG);
  R(-220, -145, 440, 290, '#162F54', 24, stuckPlotG, { filter: 'url(#propRimShadow)' });
  R(-220, -145, 440, 54, KK.NAVY_CARD, 24, stuckPlotG);
  TX(0, -112, 'EVALUASI PETAK · PAK DARMA', 17.5, KK.GOLD_WARM, stuckPlotG, { weight: 600 });
  CI(-125, -22, 40, '#536A86', stuckPlotG);
  TX(-125, -14, '0', 26, KK.WHITE_PURE, stuckPlotG, { weight: 600 });
  TX(38, -16, 'Skor Tidak Bergerak', 18, KK.CORAL_CRISIS, stuckPlotG, { weight: 600 });
  R(-175, 52, 350, 46, 'rgba(8, 17, 38, 0.45)', 12, stuckPlotG);
  TX(0, 81, 'Belum Ada Balasan · Evaluasi Ulang', 15, KK.CYAN_SOFT, stuckPlotG, { weight: 500 });
  animateEasyProp(stuckPlotG, 1020, 485, 191.00, { dy: 24, dur: 0.50 });

  drawSolidPill(z1StuckG, 1020, 265, 'Ubah Isi & Cara Interaksi', KK.MINT_DEEP, KK.WHITE_PURE, 192.96, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.48
  });
  drawSolidPill(z1StuckG, 1020, 705, 'Bukan Sekadar Tambah Frekuensi', KK.CRIMSON_DEEP, KK.GOLD_WARM, 195.58, {
    size: 21, h: 54, padX: 28, icon: 'cross', dur: 0.48
  });

  // --- ZONE 2 (09B · Full-Screen Camera Transition Zoom-In Focus around cx=2340, cy=500, z=1.30): Raka Inspecting Underground Roots ---
  const z2RootG = bindZoneEnvelope(G({}, env.hero), 197.15, 201.35, 0.42, 0.01);

  // Soil & Root Cross-Section Cutaway centered at (2470, 565) (w=540, h=310)
  const rootCutG = G({ opacity: '0' }, z2RootG);
  R(-270, -155, 540, 310, '#4E2E16', 26, rootCutG, { filter: 'url(#propRimShadow)' });
  R(-270, -155, 540, 44, '#2E8B6E', 20, rootCutG);
  TX(115, -127, 'PENAMPANG AKAR · PETAK PAK DARMA', 13.5, KK.WHITE_PURE, rootCutG, { weight: 600, 'letter-spacing': '0.04em' });
  // Plant stem above + glowing roots inside soil
  R(-6, -225, 12, 75, KK.MINT_VIVID, 4, rootCutG);
  CI(0, -235, 26, KK.TEAL_BRIGHT, rootCutG);
  PA('M 0 -110 C -55 -65 -115 -20 -150 55 M 0 -110 C 50 -55 105 -10 140 60 M 0 -110 L 0 70', 'none', rootCutG, {
    'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '7', 'stroke-linecap': 'round'
  });
  // Glowing Root Bottleneck Highlight Circle inside soil
  CI(0, -24, 52, 'rgba(0, 229, 255, 0.24)', rootCutG, {
    'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '4.5'
  });
  CI(0, -24, 14, KK.CORAL_CRISIS, rootCutG);
  R(-235, 84, 470, 48, 'rgba(15, 25, 54, 0.86)', 14, rootCutG);
  TX(0, 114, 'Akar Masalah : Butuh Data Operasi Nyata', 17, KK.GOLD_WARM, rootCutG, { weight: 600 });
  animateEasyProp(rootCutG, 2470, 565, 197.30, { dy: 22, dur: 0.48 });

  // Optical Inspection Light Cone projecting from Raka's Upright Magnifying Glass onto the Root Bottleneck!
  const rootBeamG = G({ opacity: '0', 'data-self-tf': '1', 'pointer-events': 'none' }, z2RootG);
  PA('M 0 0 L 345 45 L 325 185 Z', 'rgba(92, 225, 230, 0.18)', rootBeamG);

  // Raka standing on the left of the zoomed-in frame (x=1960, y=840) holding Upright 3-Layer Magnifier in raised Right Hand!
  const rakaInspect = mkTc032Char(z2RootG, 1960, 840, 0.92, 'raka', 1);
  attachAnatomicalMagnifierRight(rakaInspect);

  drawSolidPill(z2RootG, 2345, 215, 'Uji Dugaan Penyebab Lebih Dahulu', KK.NAVY_CARD, KK.CYAN_NEON, 197.75, {
    size: 22, h: 56, padX: 30, icon: 'check', dur: 0.48
  });

  ANIM((t) => {
    animateSceneActor(nadiaW10, t, [{ t: 188.65, dur: 0, pose: 'presentRight' }], false, 188.65);
    animateSceneActor(rakaW10, t, [
      { t: 188.65, dur: 0,    pose: 'ponderChin' },
      { t: 192.96, dur: 0.65, pose: 'pointRight' }
    ], t >= 188.90 && t <= 196.92, 188.65);

    animateSceneActor(rakaInspect, t, [
      { t: 197.30, dur: 0, pose: 'calmFront' }
    ], t >= 197.57 && t <= 200.81, 188.65);

    // Expressive Upright Magnifying Glass Inspection Pose (Raka raises Right Hand holding Upright Magnifier in front of him!)
    if (t >= 197.10) {
      const dtMag = Math.max(0, t - 197.30);
      const sweep = Math.sin(dtMag * 2.2);
      const sweepCos = Math.cos(dtMag * 2.2);
      const torsoLean = 4.5;
      const headTilt = 3.5 + sweep * 1.4;
      const rArmAng = -50 + sweep * 4.5;
      const rForeAng = -68 + sweepCos * 5.5;
      // Counter-rotate Rhand so the 3-Layer Magnifying Glass stays 100% UPRIGHT in world space!
      const rHandAng = -(torsoLean + rArmAng + rForeAng);

      if (rakaInspect.torso) { rakaInspect.torso.r = torsoLean; rakaInspect.torso.apply(); }
      if (rakaInspect.head) { rakaInspect.head.r = headTilt; rakaInspect.head.apply(); }
      if (rakaInspect.Rarm) { rakaInspect.Rarm.r = rArmAng; rakaInspect.Rarm.apply(); }
      if (rakaInspect.Rfore) { rakaInspect.Rfore.r = rForeAng; rakaInspect.Rfore.apply(); }
      if (rakaInspect.Rhand) { rakaInspect.Rhand.r = rHandAng; rakaInspect.Rhand.apply(); }
      if (rakaInspect.Larm) { rakaInspect.Larm.r = 18; rakaInspect.Larm.apply(); }
      if (rakaInspect.Lfore) { rakaInspect.Lfore.r = -22; rakaInspect.Lfore.apply(); }

      const bOp = easeInOutCubic(clamp01((t - 197.45) / 0.40));
      rootBeamG.setAttribute('opacity', (bOp * 0.90).toFixed(3));
      rootBeamG.setAttribute('transform', 'translate(' + (2135 + sweep * 8).toFixed(1) + ',' + (435 + sweepCos * 6).toFixed(1) + ')');
    }
  });
}

/* ============================================================================
   W11 · 03:21.30–03:30.15 · SINTESIS 4 PILAR DI KEBUN HUBUNGAN (Covers 10A)
   - Raka & Nadia stand in the flourishing Set C Morning Garden with Waterwheel as the 4 Monumental Pillar Cards emerge one-by-one at exact VO words (Pemetaan Pihak 203.85s, Bukti Perilaku 205.38s, Tujuan Jelas 207.27s, Pencatatan Etis 208.40s).
============================================================================ */
{
  const s = createStage('w11_setC_four_pillars_garden_synthesis', 201.30, 210.15, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 835 });

  drawGardenWaterwheelAndReservoir(env.hero, 1025, 785, 0.66);

  pill(env.hero, 960, 128, 560, 54, '4 PILAR INTERAKSI TERENCANA', 22, KK.NAVY_CARD, KK.GOLD_WARM, 202.26);

  const rakaW11  = mkTc032Char(env.hero, 675, 835, 0.90, 'raka', 1);
  const nadiaW11 = mkTc032Char(env.hero, 1245, 835, 0.88, 'nadia', -1);

  const synthCards = [
    { x: 315,  y: 340, num: '01', title: 'Pemetaan Pihak',   sub: 'Buying Center & Champion', col: '#17546B',    t0: 203.85 },
    { x: 1605, y: 340, num: '02', title: 'Bukti Perilaku',   sub: 'Skala -3..+3 & U Nyata',   col: '#1C3568',    t0: 205.38 },
    { x: 315,  y: 605, num: '03', title: 'Tujuan Jelas',     sub: 'Target +1 & Pesan Berguna',col: KK.MINT_DEEP, t0: 207.27 },
    { x: 1605, y: 605, num: '04', title: 'Pencatatan Etis',  sub: 'Sistem Resmi & UU PDP',    col: '#35235C',    t0: 208.40 }
  ];
  synthCards.forEach((sc) => {
    const cG = G({ opacity: '0' }, env.hero);
    R(-215, -95, 430, 190, sc.col, 24, cG, { filter: 'url(#propRimShadow)' });
    R(-215, -95, 430, 48, KK.NAVY_CARD, 24, cG);
    CI(-172, -71, 15, KK.GOLD_WARM, cG);
    TX(-172, -66, sc.num, 13.5, KK.INK_DARK, cG, { weight: 600 });
    TX(10, -65, sc.title, 19, KK.WHITE_PURE, cG, { weight: 600 });
    TX(0, 16, sc.sub, 16, KK.CYAN_SOFT, cG, { weight: 500 });
    drawAnimCheck(cG, 172, 12, sc.t0 + 0.25, 17, KK.WHITE_PURE, KK.MINT_VIVID);
    animateEasyProp(cG, sc.x, sc.y, sc.t0, { dy: 24, dur: 0.48 });
  });

  ANIM((t) => {
    animateSceneActor(rakaW11, t, [
      { t: 201.30, dur: 0,    pose: 'presentRight' },
      { t: 205.38, dur: 0.70, pose: 'confidentChest' }
    ], t >= 202.26 && t <= 209.66, 201.30);
    animateSceneActor(nadiaW11, t, [
      { t: 201.30, dur: 0,    pose: 'presentLeft' },
      { t: 207.27, dur: 0.70, pose: 'nodApproveSeated' }
    ], false, 201.30);
  });
}

/* ============================================================================
   W12 · 03:30.15–03:41.07 · PAPAN MUSIM SLOT #1, SAMPAI JUMPA! & CLIFFHANGER BU WULAN (Covers 10B, 10C, 10D)
   - Zone 1 (10B · 210.15..215.25s, cx=660->720): Raka pins Kartu #1 (Rencana Interaksi) into Slot 1 of the 9-Slot Papan Musim (212.87s).
   - Zone 2 (10C & 10D · 215.25..221.07s, cx=720->1280): Raka & Nadia smile and wave ("Sampai Jumpa!" capsule at 216.10s), followed at 219.45s by Raka's desk phone vibrating with Incoming Call "Bu Wulan · Pengadaan" (cliffhanger to LU2!).
============================================================================ */
{
  const s = createStage('w12_setA_season_board_and_cliffhanger_outro', 210.15, 221.07, 'dark');
  const env = buildKurzKokBisaWorld(s, 'warm_sunset', { horizonY: 845 });

  // Zone 1 (10B): 9-Slot Papan Musim at (440, 415) with Slot 1 lighting up at 212.87s
  const z1BoardG = bindZoneEnvelope(G({}, env.hero), 210.15, 215.45, 0.01, 0.42);
  const board12 = drawSeasonBoardProp(z1BoardG, 440, 415, 1.02, false);

  drawSolidPill(z1BoardG, 440, 655, 'Kartu #1 Terpasang · Arah Jelas', KK.MINT_DEEP, KK.WHITE_PURE, 212.87, {
    size: 21, h: 54, padX: 28, icon: 'check', dur: 0.48
  });

  // Zone 2 (10C & 10D): Raka (x=880) & Nadia (x=1680) Waving + Desk Phone Cliffhanger "Bu Wulan · Pengadaan" (x=1280, w=380 -> > 110px shoulder clearance!)
  const rakaW12  = mkTc032Char(env.hero, 880, 845, 0.92, 'raka', 1);
  const nadiaW12 = mkTc032Char(env.hero, 1680, 845, 0.88, 'nadia', -1);

  // Desk with Cliffhanger Smartphone between Raka & Nadia (x=1280, y=703)
  const outroDeskG = G({ transform: 'translate(1280, 703)', 'data-self-tf': '1' }, env.hero);
  drawEnvTable(outroDeskG, 0, 142, 290, 142, KK.WOOD_WARM, KK.SLATE_DESK);

  // Solid Outro Capsule "Sampai Jumpa!" (Rule 4 & Rule 9)
  drawSolidPill(env.hero, 1280, 235, 'Sampai Jumpa!', '#15254E', KK.WHITE_PURE, 216.05, {
    size: 36, h: 86, padX: 46, rx: 43, dur: 0.52
  });

  // Cliffhanger Incoming Call Card from Bu Wulan (Pengadaan) at 219.20s (w=400, centered at 1280 -> 0% overlap with Raka at 860, Nadia at 1700, or internal avatar circle!)
  const cliffCardG = G({ opacity: '0' }, env.hero);
  R(-200, -62, 400, 124, KK.NAVY_CARD, 22, cliffCardG, { filter: 'url(#propRimShadow)' });
  R(-200, -62, 400, 40, KK.AMBER_HOT, 22, cliffCardG);
  TX(0, -36, 'PANGGILAN MASUK · CLIFFHANGER LU 2', 13.5, KK.INK_DARK, cliffCardG, { weight: 600, 'letter-spacing': '0.045em' });
  CI(-160, 18, 17, '#B8523B', cliffCardG);
  TX(-160, 23, 'W', 13, KK.WHITE_PURE, cliffCardG, { weight: 600 });
  TX(18, 24, 'Bu Wulan · Manajer Pengadaan', 16.5, KK.GOLD_WARM, cliffCardG, { weight: 600 });
  animateEasyProp(cliffCardG, 1280, 495, 219.15, { dy: 20, dur: 0.45 });

  ANIM((t) => {
    // Slot 1 on Papan Musim turns Mint Green at 212.30s
    const uPin = easeInOutCubic(clamp01((t - 212.30) / 0.45));
    if (board12.slots[0]) {
      board12.slots[0].box.setAttribute('fill', uPin > 0.5 ? KK.MINT_DEEP : 'rgba(16, 29, 66, 0.24)');
      board12.slots[0].lbl.textContent = uPin > 0.5 ? 'LU 1 ✓' : '#1';
      board12.slots[0].lbl.setAttribute('fill', uPin > 0.5 ? KK.WHITE_PURE : 'rgba(255,255,255,0.58)');
    }

    const isWaving = t >= 215.80;
    animateSceneActor(rakaW12, t, [
      { t: 210.15, dur: 0,    pose: 'pointLeft' },
      { t: 213.00, dur: 0.70, pose: 'confidentChest' },
      { t: 215.80, dur: 0.65, pose: 'wave' }
    ], (t >= 211.00 && t <= 214.97) || (t >= 216.00 && t <= 217.28), 210.15);
    if (isWaving) rakaW12.anim.mode = 'wave';

    animateSceneActor(nadiaW12, t, [
      { t: 210.15, dur: 0,    pose: 'calmFront' },
      { t: 215.85, dur: 0.65, pose: 'wave' }
    ], false, 210.15);
    if (isWaving) nadiaW12.anim.mode = 'wave';
  });
}

/* ============================================================================
   CLEAN STUDIO 6-STONE STEPPER HUD (#v2HudRoot, Top-Left x=44, y=38)
   - Automatically tracks Steps 1..6 across W01..W12
============================================================================ */
(function initTc032CleanStepperHud() {
  const hudRoot = document.getElementById('v2HudRoot') || worldRoot;
  const stepperG = G({ transform: 'translate(44, 38)', opacity: '0', 'data-is-char': '1' }, hudRoot);
  R(0, 0, 176, 44, '#15254E', 22, stepperG, { opacity: '0.92', filter: 'url(#cardShadow)' });
  const stoneEls = Array.from({ length: 6 }, (_, i) => {
    const sx = 22 + i * 26.5;
    const g = G({ transform: 'translate(' + sx.toFixed(1) + ', 22)' }, stepperG);
    const halo = CI(0, 0, 15, KK.GOLD_WARM, g, { opacity: '0' });
    const stone = EL(0, 0, 10.5, 8.5, '#2A4073', g);
    const num = TX(0, 4.5, String(i + 1), 12, '#FFFFFF', g, { weight: 600 });
    return { g, halo, stone, num, sx };
  });

  function getStepStateAt(t) {
    if (t < 59.75 || t >= 215.25) return { visible: false, active: 0, done: 0 };
    if (t < 93.25)  return { visible: true, active: 1, done: 0 };
    if (t < 130.20) return { visible: true, active: 2, done: 1 };
    if (t < 149.25) return { visible: true, active: 3, done: 2 };
    if (t < 167.80) return { visible: true, active: 4, done: 3 };
    if (t < 188.65) return { visible: true, active: 5, done: 4 };
    if (t < 201.30) return { visible: true, active: 6, done: 5 };
    return { visible: true, active: 0, done: 6 };
  }

  const hudFn = (t) => {
    const st = getStepStateAt(t);
    if (!st.visible) {
      stepperG.setAttribute('opacity', '0');
      return;
    }
    stepperG.setAttribute('opacity', '0.92');
    for (let i = 0; i < 6; i++) {
      const idx1 = i + 1;
      const se = stoneEls[i];
      let sCol = '#2A4073', tCol = 'rgba(255,255,255,0.65)', haloOp = 0;
      if (idx1 <= st.done) {
        sCol = KK.MINT_VIVID;
        tCol = KK.INK_DARK;
      } else if (idx1 === st.active) {
        sCol = KK.GOLD_WARM;
        tCol = KK.INK_DARK;
        haloOp = 0.55;
      }
      se.stone.setAttribute('fill', sCol);
      se.num.setAttribute('fill', tCol);
      se.halo.setAttribute('opacity', haloOp.toFixed(2));
    }
  };
  ANIMS.push(hudFn);
  hudFn._stageIdx = -1;
})();

/* ============================================================================
   PANORAMIC CINEMATIC CAMERA KEYFRAMES (KEYS[st.id] in Global Real-Time t!)
   - Pure Linear Spatial + easeInOutCubic Temporal, cy locked on horizontal trucks!
============================================================================ */
const KEYS = {
  w01_setA_intro_and_hook_panorama: [
    [0.00,  720,  525, 1.02],
    [3.30,  860,  525, 1.04],
    [4.25,  1360, 520, 1.06],
    [7.85,  1400, 520, 1.06],
    [8.65,  2280, 520, 1.04],
    [12.15, 2320, 520, 1.04],
    [12.95, 3160, 520, 1.04],
    [16.20, 3200, 520, 1.04]
  ],
  w02_setA_three_pillars_charter: [
    [16.20, 740,  520, 1.02],
    [21.20, 800,  520, 1.04],
    [22.15, 2280, 520, 0.98],
    [28.35, 2340, 520, 0.98]
  ],
  w03_setB_mitra_logistik_cutaway: [
    [28.35, 960,  515, 0.98],
    [34.80, 1020, 515, 1.00],
    [35.80, 1060, 515, 1.03],
    [40.15, 1080, 515, 1.03]
  ],
  w04_setA_reactive_vs_planned_portal: [
    [40.15, 760,  520, 1.02],
    [45.80, 920,  520, 1.00],
    [49.15, 960,  520, 1.00],
    [50.25, 2240, 515, 1.00],
    [58.50, 2320, 515, 1.02],
    [59.75, 2390, 475, 1.85]
  ],
  w05_setC_buying_center_and_champion: [
    [59.75, 920,  520, 0.98],
    [64.80, 980,  520, 0.98],
    [75.25, 980,  520, 0.98],
    [76.35, 2360, 515, 1.04],
    [84.15, 2360, 515, 1.04],
    [85.25, 3680, 520, 0.96],
    [93.25, 3700, 520, 0.96]
  ],
  w06_setC_scale_and_evidence_balance: [
    [93.25,  960,  520, 0.98],
    [102.05, 1000, 520, 1.00],
    [103.05, 2320, 515, 1.02],
    [115.35, 2340, 515, 1.02],
    [116.45, 3540, 520, 0.98],
    [125.55, 3580, 520, 1.00],
    [126.45, 3640, 495, 1.04],
    [130.20, 3660, 495, 1.04]
  ],
  w07_setC_target_and_priority_watering: [
    [130.20, 920,  520, 0.96],
    [139.70, 980,  520, 0.98],
    [140.70, 2300, 520, 0.96],
    [149.25, 2340, 520, 0.96]
  ],
  w08_setA_one_page_charter_and_message_value: [
    [149.25, 900,  515, 1.00],
    [161.80, 940,  515, 1.02],
    [162.75, 2240, 515, 0.98],
    [167.80, 2280, 515, 0.98]
  ],
  w09_setA_ethics_pdp_and_antigratifikasi: [
    [167.80, 880,  515, 1.02],
    [177.60, 920,  515, 1.02],
    [178.55, 2120, 515, 1.04],
    [183.60, 2160, 515, 1.04],
    [184.55, 3330, 515, 1.00],
    [188.65, 3330, 515, 1.02]
  ],
  w10_setC_reality_test_and_root_inspection: [
    [188.65, 760,  515, 1.00],
    [197.00, 820,  515, 1.02],
    [197.78, 2310, 495, 1.24],
    [201.30, 2340, 495, 1.32]
  ],
  w11_setC_four_pillars_garden_synthesis: [
    [201.30, 960,  510, 1.02],
    [210.15, 960,  520, 0.98]
  ],
  w12_setA_season_board_and_cliffhanger_outro: [
    [210.15, 640,  520, 1.04],
    [215.00, 680,  520, 1.02],
    [215.85, 1280, 520, 0.98],
    [221.07, 1280, 520, 0.98]
  ]
};
