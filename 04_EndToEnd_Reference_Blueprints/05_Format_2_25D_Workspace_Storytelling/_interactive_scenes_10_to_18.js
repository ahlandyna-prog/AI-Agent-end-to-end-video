/* ============================================================================
   MOTIONFORMAT INTERACTIVE METAPHOR STORYTELLING — SCENES 10 TO 18 (BLOK 10..18)
   Ref: https://youtu.be/0H8hh3ynXbc
   - 100% Outdoor Valley & Bridge Architectural Structures (Zero Floating Cards, Zero Office Desks!)
   - Glowing Blueprint Contours (drawGlowingContour) + Minimalist Leader Callouts (drawLeaderCallout)
   - Curved Wind/Motion Arcs (drawWindArcs) + Character Locomotion & Water Reflections
============================================================================ */

function setRot(part, deg) {
  if (!part) return;
  if (typeof part.apply === 'function') {
    part.r = deg;
    part.apply();
  } else if (part.el && typeof part.el.setAttribute === 'function') {
    part.el.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ')');
  } else if (typeof part.setAttribute === 'function') {
    part.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ')');
  }
}

const _POSE_ALIAS_MAP = {
  idle: 'calmFront',
  tabletStudy: 'usePhone',
  nodApprove: 'confidentChest',
  shrugQuestion: 'confused',
  celebrateRaise: 'presentBoth'
};

// Hoisted upgrade of animateActorWalkAndPose so ch.place, ch.scale, floorShadow, backHalo, and pose aliases work seamlessly across all 18 scenes
function animateActorWalkAndPose(ch, refl, t, B, walkWaypoints, poseTimeline, isSpeaking = false) {
  if (!ch) return;
  const mappedTimeline = (poseTimeline || []).map((seg) => ({
    t: seg.t,
    dur: seg.dur,
    pose: _POSE_ALIAS_MAP[seg.pose] || seg.pose
  }));
  animateLeadPresenter(ch, t, B, mappedTimeline, isSpeaking);

  if (!walkWaypoints || !walkWaypoints.length) return;
  let curX = walkWaypoints[0].x;
  let curY = walkWaypoints[0].y;
  let curFacing = walkWaypoints[0].facing !== undefined ? walkWaypoints[0].facing : (ch.facing || 1);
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
        walkSpeed = Math.sin(u * Math.PI);
      }
      break;
    } else if (t > b.t) {
      curX = b.x;
      curY = b.y;
      if (b.facing !== undefined) curFacing = b.facing;
    }
  }

  const sc = ch.scale || ch.sc || 0.90;
  const baseFacing = ch.facing || 1;
  const flipX = (curFacing * baseFacing) >= 0 ? 1 : -1;
  const bobY = walkSpeed > 0.02 ? -Math.abs(Math.sin(t * 7.5)) * 7.5 * walkSpeed : 0;
  const targetEl = ch.place || (ch.root && ch.root.el) || ch.root;
  if (targetEl && typeof targetEl.setAttribute === 'function') {
    targetEl.setAttribute(
      'transform',
      'translate(' + curX.toFixed(1) + ',' + (curY + bobY).toFixed(1) + ') scale(' + (flipX * sc).toFixed(3) + ',' + sc.toFixed(3) + ')'
    );
  }
  if (ch.floorShadow) {
    ch.floorShadow.setAttribute('cx', curX.toFixed(1));
    ch.floorShadow.setAttribute('cy', (curY + 7).toFixed(1));
  }
  if (ch.backHalo) {
    ch.backHalo.setAttribute('cx', curX.toFixed(1));
    ch.backHalo.setAttribute('cy', (curY - 210 * sc).toFixed(1));
  }

  if (!ch.__isSeated && walkSpeed > 0.02 && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
    const stride = Math.sin(t * 7.5) * 24 * walkSpeed;
    const kneeL = Math.max(0, -Math.sin(t * 7.5 + 0.5)) * 22 * walkSpeed;
    const kneeR = Math.max(0,  Math.sin(t * 7.5 + 0.5)) * 22 * walkSpeed;
    setRot(ch.Lthigh, stride);
    setRot(ch.Rthigh, -stride);
    setRot(ch.Lshin, kneeL);
    setRot(ch.Rshin, kneeR);
    if (ch.Lfoot) setRot(ch.Lfoot, -(stride + kneeL) * 0.35);
    if (ch.Rfoot) setRot(ch.Rfoot, -(-stride + kneeR) * 0.35);
  }

  if (refl && typeof refl.setPos === 'function') {
    refl.setPos(curX);
  }
}

/* ============================================================================
   1. BLOK 10 · B07 (Slot 09: 135.0..150.0s | VO 0.08..12.16s)
   Stage ID: 'b07_three_feasibility_criteria_evaluation'
   VO: "Apakah biaya dan waktunya masuk akal? (0.08–3.38) Apakah SDM yang ada siap menjalankannya? (3.62–6.94) Apakah opsi ini selaras dengan solusi CRM yang sudah berjalan? (7.38–12.16)"
   Physical World: 3 Stone Water-Sluice Arches & Balance Towers along the Valley Causeway (x = 560, 960, 1360)
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_criteria_evaluation', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'terraced_valley', { B, warm: false });

  // Water reflections for characters & sluice arches
  const reflRaka  = addWaterReflection(env.bgMid, B, 250, env.waterY, TEAL_LIGHT, 0.92);
  const reflAgent = addWaterReflection(env.bgMid, B, 860, env.waterY, GOLD_ACCENT, 0.88);
  const reflNadia = addWaterReflection(env.bgMid, B, 1660, env.waterY, TEAL_LIGHT, 0.90);

  // Connecting Valley Aqueduct Crest Channel across the 3 towers
  drawGlowingContour(
    env.hero,
    B,
    'M 440 740 L 1480 740 M 560 470 Q 760 510 960 470 Q 1160 510 1360 470',
    TEAL_LIGHT,
    B + 0.20,
    2.40,
    3.4
  );

  // --- GATE 1 (x = 560, B + 0.25s): Timber Balance Beam & Hourglass Stone Pillar ---
  const gate1G = G({ transform: 'translate(560,' + env.floorY + ')' }, env.hero);
  // Carved stone pillar base & arch
  PA('M -68 0 L -58 -240 Q 0 -295 58 -240 L 68 0 L 38 0 L 32 -185 Q 0 -220 -32 -185 L -38 0 Z', '#2A436B', gate1G, {
    stroke: '#5C82B5',
    'stroke-width': 2.2
  });
  R(-76, -16, 152, 16, '#C88D54', 5, gate1G);
  // Carved stone hourglass inside the arch
  PA('M -22 -150 L 22 -150 L 5 -112 L 22 -74 L -22 -74 L -5 -112 Z', 'rgba(255, 213, 107, 0.25)', gate1G, {
    stroke: GOLD_ACCENT,
    'stroke-width': 2.5
  });
  CI(0, -90, 8, GOLD_ACCENT, gate1G);
  // Rotating Timber Balance Beam at crown (y = -250)
  const beamPivotG = G({ transform: 'translate(0, -252)', 'data-self-tf': '1' }, gate1G);
  R(-110, -7, 220, 14, '#D99B52', 6, beamPivotG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  LN('M -92 7 L -92 52 M 92 7 L 92 52', GOLD_ACCENT, 2.5, beamPivotG);
  PA('M -116 52 Q -92 72 -68 52 Z', GOLD_ACCENT, beamPivotG);
  PA('M  68 52 Q  92 72 116 52 Z', TEAL_LIGHT, beamPivotG);
  CI(0, 0, 11, GOLD_ACCENT, beamPivotG, { stroke: WHITE, 'stroke-width': 2.2 });

  drawGlowingContour(
    env.hero,
    B,
    'M 492 748 L 502 508 Q 560 453 618 508 L 628 748 M 450 496 L 670 496',
    GOLD_ACCENT,
    B + 0.25,
    1.10,
    4.0
  );
  drawWindArcs(env.hero, B, 560, 465, 115, 48, GOLD_ACCENT, B + 0.35, 1.8);
  drawLeaderCallout(env.hero, B, 560, 445, 445, 320, 'Estimasi Biaya & Waktu', 'Implementasi Masuk Akal', GOLD_ACCENT, B + 0.55, 'check');

  // --- GATE 2 (x = 960, B + 3.62s): Wooden Capstan Wheel & Rising Water Sluice Gate ---
  const gate2G = G({ transform: 'translate(960,' + env.floorY + ')' }, env.hero);
  PA('M -74 0 L -64 -255 Q 0 -310 64 -255 L 74 0 L 42 0 L 38 -195 Q 0 -230 -38 -195 L -42 0 Z', '#243D63', gate2G, {
    stroke: '#4E7AA8',
    'stroke-width': 2.2
  });
  R(-82, -16, 164, 16, '#C88D54', 5, gate2G);
  // Sliding Sluice Gate Panel inside arch
  const sluiceDoorG = G({ 'data-self-tf': '1' }, gate2G);
  R(-34, -155, 68, 138, '#386282', 6, sluiceDoorG, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  LN('M -24 -120 L 24 -120 M -24 -85 L 24 -85 M -24 -50 L 24 -50', TEAL_LIGHT, 2.4, sluiceDoorG);
  // Flowing water cascade revealed when sluice opens
  const sluiceFlowG = G({ opacity: '0', 'data-self-tf': '1' }, gate2G);
  PA('M -30 -95 Q 0 -105 30 -95 L 36 75 L -36 75 Z', 'rgba(92, 225, 230, 0.38)', sluiceFlowG);
  LN('M -14 -80 L -18 70 M 0 -85 L 0 72 M 14 -80 L 18 70', WHITE, 2.6, sluiceFlowG, { 'stroke-dasharray': '18 14' });
  // Wooden Capstan Wheel at (-48, -110) turned by Crafter (cs_agent)
  const capstanG = G({ transform: 'translate(-48, -110)', 'data-self-tf': '1' }, gate2G);
  CI(0, 0, 34, 'none', capstanG, { stroke: '#D99B52', 'stroke-width': 6.0 });
  for (let a = 0; a < 360; a += 45) {
    LN('M 0 0 L ' + (Math.cos((a * Math.PI) / 180) * 42).toFixed(1) + ' ' + (Math.sin((a * Math.PI) / 180) * 42).toFixed(1), GOLD_ACCENT, 3.6, capstanG);
  }
  CI(0, 0, 10, TEAL_LIGHT, capstanG, { stroke: WHITE, 'stroke-width': 2.0 });

  drawGlowingContour(
    env.hero,
    B,
    'M 886 748 L 896 493 Q 960 438 1024 493 L 1034 748 M 926 593 L 994 593',
    TEAL_LIGHT,
    B + 3.62,
    1.15,
    4.0
  );
  drawWindArcs(env.hero, B, 960, 480, 125, 52, TEAL_LIGHT, B + 3.75, 2.0);
  drawLeaderCallout(env.hero, B, 960, 435, 900, 290, 'Kesiapan SDM Pelaksana', 'Tim Siap Menjalankan', TEAL_LIGHT, B + 4.00, 'check');

  // --- GATE 3 (x = 1360, B + 7.38s): Aqueduct Stone Arch Interlocking into Main Valley Bridge ---
  const gate3G = G({ transform: 'translate(1360,' + env.floorY + ')' }, env.hero);
  PA('M -72 0 L -62 -245 Q 0 -300 62 -245 L 72 0 L 40 0 L 34 -188 Q 0 -224 -34 -188 L -40 0 Z', '#26456B', gate3G, {
    stroke: '#4EB89D',
    'stroke-width': 2.4
  });
  R(-80, -16, 160, 16, '#C88D54', 5, gate3G);
  // Interlocking stone bridge span sliding into alignment
  const lockArchG = G({ 'data-self-tf': '1' }, gate3G);
  PA('M -95 -195 Q 0 -245 95 -195 L 85 -165 Q 0 -210 -85 -165 Z', '#2E6E78', lockArchG, {
    stroke: MINT_OK,
    'stroke-width': 2.6
  });
  CI(0, -202, 13, MINT_OK, lockArchG, { stroke: WHITE, 'stroke-width': 2.2 });

  drawGlowingContour(
    env.hero,
    B,
    'M 1288 748 L 1298 503 Q 1360 448 1422 503 L 1432 748 M 1265 553 Q 1360 503 1455 553',
    MINT_OK,
    B + 7.38,
    1.20,
    4.2,
    MINT_OK,
    0.15
  );
  drawWindArcs(env.hero, B, 1360, 495, 130, 52, MINT_OK, B + 7.50, 2.0);
  drawLeaderCallout(env.hero, B, 1360, 445, 1310, 320, 'Selaras Rancangan Solusi CRM', 'Sesuai Sistem yang Ada', MINT_OK, B + 7.80, 'check');

  // Characters in Valley
  const raka    = mkInsightChar(env.hero, 250,  env.floorY, 0.92, 'raka',     1, { withTablet: true });
  const csAgent = mkInsightChar(env.hero, 860,  env.floorY, 0.88, 'cs_agent', 1);
  const nadia   = mkInsightChar(env.hero, 1660, env.floorY, 0.90, 'nadia',   -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    // Gate 1 balance beam settles from tilted (-12 deg) to level (0 deg)
    const u1 = easeOutCubic(clamp01((lt - 0.25) / 1.40));
    const tilt = (1 - u1) * -13 + Math.sin(lt * 2.2) * (1 - u1 * 0.85) * 3.0;
    beamPivotG.setAttribute('transform', 'translate(0, -252) rotate(' + tilt.toFixed(2) + ')');

    // Gate 2 capstan wheel rotates & lifts sluice gate
    const u2 = easeInOutCubic(clamp01((lt - 3.62) / 1.80));
    capstanG.setAttribute('transform', 'translate(-48, -110) rotate(' + (u2 * 240).toFixed(1) + ')');
    sluiceDoorG.setAttribute('transform', 'translate(0,' + (-u2 * 62).toFixed(1) + ')');
    sluiceFlowG.setAttribute('opacity', (u2 * 0.92).toFixed(2));

    // Gate 3 interlocking arch lowers smoothly into crown
    const u3 = easeOutCubic(clamp01((lt - 7.38) / 1.35));
    lockArchG.setAttribute('transform', 'translate(0,' + ((1 - u3) * -42).toFixed(1) + ')');

    const speaking = lt >= 0.08 && lt <= 12.16;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.20, x: 250, y: env.floorY, facing: 1 },
        { t: B + 2.50, x: 420, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 0.55, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.62, dur: 0.85, pose: 'pointRight' },
        { t: B + 7.38, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      csAgent,
      reflAgent,
      t,
      B,
      [
        { t: B + 3.40, x: 845, y: env.floorY, facing: 1 },
        { t: B + 4.80, x: 895, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 3.62, dur: 0.75, pose: 'presentRight' },
        { t: B + 7.50, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B + 0.00, x: 1660, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 7.38, dur: 0.85, pose: 'presentLeft' },
        { t: B + 10.20, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   2. BLOK 11 · TH04 (Slot 10: 150.0..165.0s | VO 0.08..12.02s)
   Stage ID: 'th04_beyond_technology_customer_perspective'
   VO: "Kelayakan itu bukan hanya soal teknologi, tapi juga soal pelanggan. (0.08–4.85) Pertimbangkan bagaimana setiap opsi berdampak langsung pada pengalaman mereka. (5.42–12.02)"
   Physical World: Cramped Dark Rock Tunnel (Left x = 680) vs Wide Sunlit Arch Bridge (Right x = 1220)
============================================================================ */
{
  const B = 150.0;
  const s = createStage('th04_beyond_technology_customer_perspective', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'canyon_chasm', { B, warm: false });

  const reflRaka  = addWaterReflection(env.bgMid, B, 330,  env.waterY, TEAL_LIGHT, 0.92);
  const reflNadia = addWaterReflection(env.bgMid, B, 180,  env.waterY, TEAL_LIGHT, 0.88);
  const reflSari  = addWaterReflection(env.bgMid, B, 1580, env.waterY, GOLD_ACCENT, 0.92);

  // --- LEFT SIDE (x = 680, y = 580, B + 0.20s): Cramped Jagged Rock Crevice/Tunnel with Heavy Iron Gears ---
  const tunnelG = G({ transform: 'translate(680, 742)' }, env.hero);
  PA('M -125 0 L -110 -220 L -55 -275 L 15 -260 L 95 -215 L 115 0 Z', '#172442', tunnelG, {
    stroke: '#465B82',
    'stroke-width': 2.5
  });
  // Narrow jagged dark opening
  PA('M -58 0 L -48 -148 L -12 -175 L 28 -145 L 48 0 Z', '#091126', tunnelG, {
    stroke: CORAL_ALERT,
    'stroke-width': 2.2
  });
  // Heavy mechanical iron gears blocking the narrow crevice
  const gear1G = G({ transform: 'translate(-18, -95)', 'data-self-tf': '1' }, tunnelG);
  gearShape(gear1G, 0, 0, 38, 18, 8, '#2B3B5E', CORAL_ALERT);
  const gear2G = G({ transform: 'translate(26, -62)', 'data-self-tf': '1' }, tunnelG);
  gearShape(gear2G, 0, 0, 30, 14, 8, '#233252', CORAL_ALERT);
  // Iron bars across tunnel
  LN('M -46 -115 L 42 -85 M -44 -55 L 44 -75', CORAL_ALERT, 3.6, tunnelG);

  drawGlowingContour(
    env.hero,
    B,
    'M 555 742 L 570 522 L 625 467 L 695 482 L 775 527 L 795 742 M 622 742 L 632 594 L 668 567 L 708 597 L 728 742',
    CORAL_ALERT,
    B + 0.20,
    1.15,
    4.0
  );
  drawLeaderCallout(env.hero, B, 680, 472, 575, 330, 'Kemudahan Teknis Semata', 'Terbatas Aspek Teknologi', CORAL_ALERT, B + 0.65, 'cross');

  // --- RIGHT SIDE (x = 1220, y = 560, B + 3.10s): Wide Sunlit Timber-and-Stone Arch Bridge with Warm Lanterns ---
  const sunlitBridgeG = G({ transform: 'translate(1220, 742)', opacity: '0.35', 'data-self-tf': '1' }, env.hero);
  drawVolumetricSpotlight(sunlitBridgeG, 0, -420, 0, 10, 120, 440, 'rgba(255, 213, 107, 0.14)');
  // Graceful wide stone & timber arch spanning to the right cliff
  PA('M -210 0 Q 0 -185 210 0 L 175 0 Q 0 -125 -175 0 Z', '#2E5476', sunlitBridgeG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 2.8
  });
  // Level timber bridge deck & warm handrails at y = -98
  R(-205, -104, 410, 16, '#D99B52', 6, sunlitBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  LN('M -190 -104 L -190 -148 M -95 -104 L -95 -148 M 0 -104 L 0 -148 M 95 -104 L 95 -148 M 190 -104 L 190 -148', '#8B5A32', 4.0, sunlitBridgeG);
  LN('M -195 -146 Q 0 -158 195 -146', GOLD_ACCENT, 3.4, sunlitBridgeG);
  // Hanging warm lanterns on bridge posts
  [-140, 0, 140].forEach((lx) => {
    CI(lx, -160, 16, 'rgba(255, 213, 107, 0.28)', sunlitBridgeG);
    CI(lx, -160, 8.5, GOLD_ACCENT, sunlitBridgeG, { stroke: WHITE, 'stroke-width': 1.8 });
  });

  drawGlowingContour(
    env.hero,
    B,
    'M 1010 742 Q 1220 557 1430 742 M 1015 638 L 1425 638 M 1025 596 Q 1220 584 1415 596',
    GOLD_ACCENT,
    B + 3.10,
    1.30,
    4.2,
    GOLD_ACCENT,
    0.14
  );
  drawWindArcs(env.hero, B, 1220, 560, 165, 62, GOLD_ACCENT, B + 3.25, 2.2);
  drawLeaderCallout(env.hero, B, 1220, 555, 1105, 235, 'Sudut Pandang Pelanggan', 'Penilaian Dampak Pengalaman', MINT_OK, B + 5.80, 'check');

  // Characters
  const nadia   = mkInsightChar(env.hero, 180,  env.floorY, 0.88, 'nadia',      1);
  const raka    = mkInsightChar(env.hero, 330,  env.floorY, 0.92, 'raka',       1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1580, env.floorY, 0.92, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    // Jammed gears twitch in cramped tunnel
    const jam = Math.sin(lt * 9.0) * 4.5 * clamp01(1 - (lt - 4.0) * 0.3);
    gear1G.setAttribute('transform', 'translate(-18, -95) rotate(' + jam.toFixed(1) + ')');
    gear2G.setAttribute('transform', 'translate(26, -62) rotate(' + (-jam).toFixed(1) + ')');

    // Sunlit bridge brightens warmly at B + 3.10s
    const brU = easeOutCubic(clamp01((lt - 3.00) / 1.00));
    sunlitBridgeG.setAttribute('opacity', (0.35 + 0.65 * brU).toFixed(2));

    const speaking = lt >= 0.08 && lt <= 12.02;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.20, x: 330, y: env.floorY, facing: 1 },
        { t: B + 3.40, x: 460, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'pointRight' },
        { t: B + 3.10, dur: 0.85, pose: 'presentRight' },
        { t: B + 5.42, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B + 0.00, x: 180, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 3.20, dur: 0.85, pose: 'presentRight' },
        { t: B + 5.60, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1580, y: env.floorY, facing: -1 },
        { t: B + 5.42, x: 1580, y: env.floorY, facing: -1 },
        { t: B + 8.60, x: 1485, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 5.42, dur: 0.85, pose: 'presentLeft' },
        { t: B + 9.20, dur: 0.85, pose: 'wave' }
      ],
      false
    );
  });
}

/* ============================================================================
   3. BLOK 12 · B08 (Slot 11: 165.0..180.0s | VO 0.08..10.02s)
   Stage ID: 'b08_cheap_fast_option_customer_experience_test'
   VO: "Opsi yang murah dan cepat belum tentu tepat (0.08–3.45) kalau justru membuat pengalaman pelanggan jadi lebih rumit atau lambat. (3.75–10.02)"
   Physical World: Two Physical Crossings Over the Canyon Chasm:
     - Upper/Left Crossing (x = 740, y = 520, B + 0.15s): Sagging Rope-and-Plank Suspension Bridge
     - Lower/Right Crossing (x = 1160, y = 650, B + 3.75s): Solid Stone-and-Oak Arch Bridge
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b08_cheap_fast_option_customer_experience_test', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'canyon_chasm', { B, warm: false });

  const reflNadia = addWaterReflection(env.bgMid, B, 210,  env.waterY, TEAL_LIGHT, 0.88);
  const reflRaka  = addWaterReflection(env.bgMid, B, 360,  env.waterY, TEAL_LIGHT, 0.92);
  const reflSari  = addWaterReflection(env.bgMid, B, 1560, env.waterY, GOLD_ACCENT, 0.92);

  // --- UPPER/LEFT CROSSING (x = 740, y = 520, B + 0.15s): Cheap Sagging Rope-and-Plank Bridge ---
  const ropeBridgeG = G({ 'data-self-tf': '1' }, env.hero);
  // Wooden posts at 540 and 940
  R(532, 468, 16, 68, '#6E4726', 4, ropeBridgeG);
  R(932, 468, 16, 68, '#6E4726', 4, ropeBridgeG);
  // Sagging ropes
  const ropeMain = PA('M 540 520 Q 740 610 940 520', 'none', ropeBridgeG, {
    stroke: '#C87A52',
    'stroke-width': 3.5
  });
  const ropeHand = PA('M 540 478 Q 740 572 940 478', 'none', ropeBridgeG, {
    stroke: CORAL_ALERT,
    'stroke-width': 2.4,
    'stroke-dasharray': '10 6'
  });
  // Crooked wooden planks along the catenary curve + 2 falling planks
  const fallingPlank1 = R(695, 558, 28, 8, '#8C5832', 2, ropeBridgeG, { stroke: CORAL_ALERT, 'stroke-width': 1.5 });
  const fallingPlank2 = R(775, 555, 28, 8, '#8C5832', 2, ropeBridgeG, { stroke: CORAL_ALERT, 'stroke-width': 1.5 });
  [575, 615, 655, 735, 815, 855, 895].forEach((px, idx) => {
    const u = (px - 540) / 400;
    const py = 520 + 4 * u * (1 - u) * 45;
    R(px - 13, py - 4, 26, 8, idx % 2 === 0 ? '#7A4B28' : '#5E3A1E', 2, ropeBridgeG);
  });

  drawGlowingContour(
    env.hero,
    B,
    'M 540 520 Q 740 610 940 520 M 540 478 Q 740 572 940 478',
    CORAL_ALERT,
    B + 0.15,
    1.10,
    4.0
  );
  drawLeaderCallout(env.hero, B, 740, 555, 620, 340, 'Opsi Murah & Cepat', 'Rawan Menyulitkan Pelanggan', CORAL_ALERT, B + 0.55, 'cross');

  // --- LOWER/RIGHT CROSSING (x = 1160, y = 650, B + 3.75s): Solid Stone-and-Oak Arch Bridge ---
  const sturdyBridgeG = G({ 'data-self-tf': '1', opacity: '0.25' }, env.hero);
  // Stone abutment piers at x = 960 and x = 1380 reaching waterY
  PA('M 935 820 L 945 640 L 990 640 L 1000 820 Z', '#243D63', sturdyBridgeG, { stroke: '#4E7AA8', 'stroke-width': 2.2 });
  PA('M 1350 820 L 1360 640 L 1405 640 L 1415 820 Z', '#243D63', sturdyBridgeG, { stroke: '#4E7AA8', 'stroke-width': 2.2 });
  // Sturdy Stone-and-Oak Arch (M 960 650 Q 1160 575 1380 650)
  PA('M 960 650 Q 1160 575 1380 650 L 1380 692 Q 1160 618 960 692 Z', '#2D5873', sturdyBridgeG, {
    stroke: MINT_OK,
    'stroke-width': 2.8
  });
  // Level oak deck & golden lanterns
  R(950, 610, 440, 16, '#D99B52', 6, sturdyBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  [1010, 1165, 1320].forEach((lx) => {
    LN('M ' + lx + ' 610 L ' + lx + ' 568', '#8B5A32', 4.0, sturdyBridgeG);
    CI(lx, 562, 8.5, GOLD_ACCENT, sturdyBridgeG, { stroke: WHITE, 'stroke-width': 1.8 });
  });

  drawGlowingContour(
    env.hero,
    B,
    'M 960 650 Q 1160 575 1380 650 M 950 610 L 1390 610',
    MINT_OK,
    B + 3.75,
    1.25,
    4.2,
    MINT_OK,
    0.16
  );
  drawWindArcs(env.hero, B, 1160, 605, 160, 58, MINT_OK, B + 3.90, 2.2);
  drawLeaderCallout(env.hero, B, 1160, 595, 1185, 340, 'Pengaruh Pengalaman Pelanggan', 'Dinilai Sebelum Diajukan', MINT_OK, B + 4.25, 'check');

  // Characters
  const nadia   = mkInsightChar(env.hero, 210,  env.floorY, 0.88, 'nadia',      1);
  const raka    = mkInsightChar(env.hero, 360,  env.floorY, 0.92, 'raka',       1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1560, env.floorY, 0.92, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    // Rope bridge sways & drops loose planks into the chasm
    const swayY = Math.sin(lt * 5.2) * 7.5;
    ropeBridgeG.setAttribute('transform', 'translate(0,' + (swayY * 0.45).toFixed(1) + ')');
    const drop1 = clamp01((lt - 1.10) / 1.80);
    const drop2 = clamp01((lt - 1.75) / 1.80);
    fallingPlank1.setAttribute('transform', 'translate(0,' + (drop1 * drop1 * 210).toFixed(1) + ') rotate(' + (drop1 * 38).toFixed(1) + ' 709 562)');
    fallingPlank1.setAttribute('opacity', (1 - drop1 * 0.85).toFixed(2));
    fallingPlank2.setAttribute('transform', 'translate(0,' + (drop2 * drop2 * 220).toFixed(1) + ') rotate(' + (-drop2 * 44).toFixed(1) + ' 789 559)');
    fallingPlank2.setAttribute('opacity', (1 - drop2 * 0.85).toFixed(2));

    // Sturdy arch bridge locks into place at B + 3.75s
    const lockU = easeOutCubic(clamp01((lt - 3.65) / 1.10));
    sturdyBridgeG.setAttribute('opacity', (0.25 + 0.75 * lockU).toFixed(2));
    sturdyBridgeG.setAttribute('transform', 'translate(0,' + ((1 - lockU) * 18).toFixed(1) + ')');

    const speaking = lt >= 0.08 && lt <= 10.02;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [{ t: B + 0.00, x: 360, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'pointRight' },
        { t: B + 3.75, dur: 0.85, pose: 'presentRight' },
        { t: B + 7.20, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B + 0.00, x: 210, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'shrugQuestion' },
        { t: B + 3.85, dur: 0.85, pose: 'presentRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1560, y: env.floorY, facing: -1 },
        { t: B + 3.85, x: 1560, y: env.floorY, facing: -1 },
        { t: B + 6.40, x: 1390, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 3.90, dur: 0.85, pose: 'presentLeft' },
        { t: B + 6.50, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   4. BLOK 13 · B09 (Slot 12: 180.0..195.0s | VO 0.08..9.74s)
   Stage ID: 'b09_end_to_end_kb3_synthesis_chain'
   VO: "Di titik ini kita menyatukan semuanya (0.08–2.95) mulai dari temuan analisis, prioritas kesenjangan, opsi tindakan, hingga penilaian kelayakannya (3.20–9.74)"
   Physical World: 4 Interlocking Stone Causeway Piers Rising Across the Reflective Lake (x = 560, 820, 1080, 1340) Connected by a Continuous Golden Energy Arch
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b09_end_to_end_kb3_synthesis_chain', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'stepping_lake', { B, warm: false });

  const reflRaka  = addWaterReflection(env.bgMid, B, 260,  env.waterY, TEAL_LIGHT, 0.92);
  const reflNadia = addWaterReflection(env.bgMid, B, 140,  env.waterY, TEAL_LIGHT, 0.88);
  const reflSari  = addWaterReflection(env.bgMid, B, 1620, env.waterY, GOLD_ACCENT, 0.92);

  // Water reflections under all 4 lake causeway piers
  [
    [560,  TEAL_LIGHT],
    [820,  GOLD_ACCENT],
    [1080, TEAL_LIGHT],
    [1340, MINT_OK]
  ].forEach(([px, col]) => {
    addWaterReflection(env.bgMid, B, px, env.waterY, col, 0.72);
  });

  const piersSpec = [
    { x: 560,  t0: B + 0.40, callT: B + 0.65, col: TEAL_LIGHT,  title: '1. Temuan Analisis',     sub: 'Kesenjangan Layanan', labelX: 480,  labelY: 360, kind: 'lens' },
    { x: 820,  t0: B + 3.20, callT: B + 3.45, col: GOLD_ACCENT, title: '2. Prioritas Kesenjangan', sub: 'Dampak Terbesar',     labelX: 740,  labelY: 275, kind: 'obelisk' },
    { x: 1080, t0: B + 5.10, callT: B + 5.35, col: TEAL_LIGHT,  title: '3. Opsi Tindakan',       sub: 'Pilihan Solusi CRM',  labelX: 1010, labelY: 360, kind: 'ribs' },
    { x: 1340, t0: B + 7.10, callT: B + 7.35, col: MINT_OK,     title: '4. Penilaian Kelayakan', sub: 'Biaya, SDM, & Pelanggan', labelX: 1270, labelY: 275, kind: 'gate' }
  ];

  const pierGroups = piersSpec.map((p) => {
    const pg = G({ transform: 'translate(' + p.x + ',' + env.waterY + ')', 'data-self-tf': '1' }, env.hero);
    // Stone causeway pier column rising from lake bed
    PA('M -58 25 L -48 -145 L 48 -145 L 58 25 Z', '#243D63', pg, { stroke: p.col, 'stroke-width': 2.4 });
    R(-64, -155, 128, 16, '#C88D54', 5, pg);

    if (p.kind === 'lens') {
      // Carved magnifying lens relief
      CI(0, -205, 32, 'rgba(92,225,230,0.20)', pg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
      CI(0, -205, 12, WHITE, pg);
      LN('M 22 -183 L 40 -162', GOLD_ACCENT, 5.0, pg);
    } else if (p.kind === 'obelisk') {
      // Golden beacon obelisk
      PA('M -24 -155 L -12 -252 L 0 -274 L 12 -252 L 24 -155 Z', '#35547E', pg, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
      CI(0, -242, 11, GOLD_ACCENT, pg, { stroke: WHITE, 'stroke-width': 2.0 });
    } else if (p.kind === 'ribs') {
      // Interlocked timber arch ribs
      PA('M -46 -155 Q 0 -255 46 -155', 'none', pg, { stroke: '#D99B52', 'stroke-width': 7.0 });
      PA('M -32 -155 Q 0 -225 32 -155', 'none', pg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
      CI(0, -202, 9, GOLD_ACCENT, pg);
    } else if (p.kind === 'gate') {
      // Balanced gate arch
      PA('M -38 -155 L -34 -240 Q 0 -268 34 -240 L 38 -155', 'none', pg, { stroke: MINT_OK, 'stroke-width': 4.5 });
      LN('M -28 -212 L 28 -212', GOLD_ACCENT, 3.5, pg);
      CI(0, -212, 8.5, MINT_OK, pg, { stroke: WHITE, 'stroke-width': 1.8 });
    }

    drawGlowingContour(
      env.hero,
      B,
      'M ' + (p.x - 58) + ' ' + env.waterY + ' L ' + (p.x - 48) + ' ' + (env.waterY - 155) + ' L ' + (p.x + 48) + ' ' + (env.waterY - 155) + ' L ' + (p.x + 58) + ' ' + env.waterY,
      p.col,
      p.t0,
      0.95,
      3.8
    );
    drawLeaderCallout(env.hero, B, p.x, env.waterY - 215, p.labelX, p.labelY, p.title, p.sub || '', p.col, p.callT, 'check');
    return { pg, p };
  });

  // Continuous Golden Energy Arch linking all 4 piers
  drawGlowingContour(
    env.hero,
    B,
    'M 420 740 Q 690 650 820 710 Q 950 650 1080 710 Q 1210 650 1480 740',
    GOLD_ACCENT,
    B + 1.20,
    6.20,
    4.8
  );
  drawWindArcs(env.hero, B, 950, 620, 280, 68, GOLD_ACCENT, B + 2.80, 3.0);

  // Characters
  const nadia   = mkInsightChar(env.hero, 140,  env.floorY, 0.88, 'nadia',      1);
  const raka    = mkInsightChar(env.hero, 260,  env.floorY, 0.92, 'raka',       1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1620, env.floorY, 0.92, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    pierGroups.forEach(({ pg, p }) => {
      const u = easeOutCubic(clamp01((t - p.t0) / 0.85));
      const riseY = (1 - u) * 75;
      pg.setAttribute('transform', 'translate(' + p.x + ',' + (env.waterY + riseY).toFixed(1) + ')');
      pg.setAttribute('opacity', clamp01(u * 2.2).toFixed(2));
    });

    const speaking = lt >= 0.08 && lt <= 9.74;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.15, x: 260, y: env.floorY, facing: 1 },
        { t: B + 2.80, x: 415, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'presentRight' },
        { t: B + 3.20, dur: 0.85, pose: 'pointRight' },
        { t: B + 7.10, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.20, x: 140, y: env.floorY, facing: 1 },
        { t: B + 2.80, x: 265, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 3.40, dur: 0.85, pose: 'presentRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B + 0.00, x: 1620, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 7.20, dur: 0.85, pose: 'presentLeft' },
        { t: B + 8.80, dur: 0.85, pose: 'wave' }
      ],
      false
    );
  });
}

/* ============================================================================
   5. BLOK 14 · B10 (Slot 13: 195.0..210.0s | VO 0.08..10.92s)
   Stage ID: 'b10_four_pillars_recommendation_report'
   VO: "menjadi satu rekomendasi yang utuh: (0.08–2.55) apa kesenjangannya, (2.85–4.25) mengapa itu penting, (4.55–6.10) apa solusi yang disarankan, (6.35–8.35) dan bagaimana langkah awalnya. (8.60–10.92)"
   Physical World: Constructing the 4 Structural Stone-and-Timber Parts of the Valley Arch Bridge (cx = 980, y = 740)
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'terraced_valley', { B, warm: false });

  const reflNadia = addWaterReflection(env.bgMid, B, 240,  env.waterY, TEAL_LIGHT, 0.90);
  const reflRaka  = addWaterReflection(env.bgMid, B, 450,  env.waterY, TEAL_LIGHT, 0.92);
  const reflSari  = addWaterReflection(env.bgMid, B, 1650, env.waterY, GOLD_ACCENT, 0.90);

  const bridgeRoot = G({ transform: 'translate(980,' + env.floorY + ')' }, env.hero);

  // Part 1 (B + 2.85s): Left & Right Canyon Abutment Foundations (-360 and +360)
  const part1G = G({ 'data-self-tf': '1', opacity: '0' }, bridgeRoot);
  PA('M -410 0 L -390 -165 L -285 -165 L -260 0 Z', '#243D63', part1G, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  PA('M  260 0 L  285 -165 L  390 -165 L  410 0 Z', '#243D63', part1G, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-418, -18, 168, 18, '#C88D54', 5, part1G);
  R( 250, -18, 168, 18, '#C88D54', 5, part1G);
  drawGlowingContour(
    env.hero,
    B,
    'M 570 748 L 590 583 L 695 583 L 720 748 M 1240 748 L 1265 583 L 1370 583 L 1390 748',
    TEAL_LIGHT,
    B + 2.85,
    1.05,
    4.0
  );
  drawLeaderCallout(env.hero, B, 645, 583, 550, 355, '1. Kesenjangan Ditemukan', 'Beserta Skala Prioritas', TEAL_LIGHT, B + 2.95, 'check');

  // Part 2 (B + 4.55s): Central River Pier & Golden Beacon Tower (x = 0)
  const part2G = G({ 'data-self-tf': '1', opacity: '0' }, bridgeRoot);
  PA('M -68 0 L -54 -285 L 0 -335 L 54 -285 L 68 0 Z', '#2A4870', part2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  CI(0, -265, 18, GOLD_ACCENT, part2G, { stroke: WHITE, 'stroke-width': 2.4 });
  drawGlowingContour(
    env.hero,
    B,
    'M 912 748 L 926 463 L 980 413 L 1034 463 L 1048 748',
    GOLD_ACCENT,
    B + 4.55,
    1.05,
    4.2
  );
  drawLeaderCallout(env.hero, B, 980, 425, 895, 255, '2. Alasan Pentingnya Gap', 'Dampak terhadap Layanan', GOLD_ACCENT, B + 4.65, 'check');

  // Part 3 (B + 6.35s): Sweeping Timber Arch Span locking across the piers
  const part3G = G({ 'data-self-tf': '1', opacity: '0' }, bridgeRoot);
  PA('M -345 -165 Q -172 -295 0 -215 Q 172 -295 345 -165 L 325 -130 Q 172 -245 0 -175 Q -172 -245 -325 -130 Z', '#2E6B78', part3G, {
    stroke: MINT_OK,
    'stroke-width': 2.8
  });
  R(-360, -182, 720, 16, '#D99B52', 6, part3G, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  drawGlowingContour(
    env.hero,
    B,
    'M 635 583 Q 808 453 980 533 Q 1152 453 1325 583 M 620 566 L 1340 566',
    MINT_OK,
    B + 6.35,
    1.25,
    4.2,
    MINT_OK,
    0.15
  );
  drawWindArcs(env.hero, B, 980, 520, 220, 62, MINT_OK, B + 6.40, 2.0);
  drawLeaderCallout(env.hero, B, 1165, 495, 1185, 355, '3. Opsi Solusi Penutupan', 'Rekomendasi yang Diajukan', MINT_OK, B + 6.45, 'check');

  // Part 4 (B + 8.60s): Entry Stone Steps & Guiding Lanterns at the bridge approach
  const part4G = G({ 'data-self-tf': '1', opacity: '0' }, bridgeRoot);
  R(-465, -42, 95, 22, '#D99B52', 4, part4G, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  R(-435, -82, 85, 22, '#D99B52', 4, part4G, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  R(-405, -122, 75, 22, '#D99B52', 4, part4G, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  [-385, 385].forEach((lx) => {
    LN('M ' + lx + ' -165 L ' + lx + ' -235', '#8B5A32', 4.5, part4G);
    CI(lx, -242, 12, GOLD_ACCENT, part4G, { stroke: WHITE, 'stroke-width': 2.0 });
  });
  drawGlowingContour(
    env.hero,
    B,
    'M 515 706 L 610 706 L 610 666 L 650 666 L 650 626 L 690 626',
    GOLD_ACCENT,
    B + 8.60,
    1.00,
    3.8
  );
  drawLeaderCallout(env.hero, B, 1365, 506, 1385, 255, '4. Kelayakan & Langkah Awal', 'Laporan Rekomendasi Utuh', GOLD_ACCENT, B + 8.70, 'check');

  // Characters
  const nadia   = mkInsightChar(env.hero, 240,  env.floorY, 0.90, 'nadia',      1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 450,  env.floorY, 0.92, 'raka',       1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1650, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    const u1 = easeOutCubic(clamp01((lt - 2.85) / 0.85));
    part1G.setAttribute('opacity', u1.toFixed(2));
    part1G.setAttribute('transform', 'translate(0,' + ((1 - u1) * 35).toFixed(1) + ')');

    const u2 = easeOutCubic(clamp01((lt - 4.55) / 0.85));
    part2G.setAttribute('opacity', u2.toFixed(2));
    part2G.setAttribute('transform', 'translate(0,' + ((1 - u2) * 45).toFixed(1) + ')');

    const u3 = easeOutCubic(clamp01((lt - 6.35) / 0.95));
    part3G.setAttribute('opacity', u3.toFixed(2));
    part3G.setAttribute('transform', 'translate(0,' + ((1 - u3) * -35).toFixed(1) + ')');

    const u4 = easeOutCubic(clamp01((lt - 8.60) / 0.85));
    part4G.setAttribute('opacity', u4.toFixed(2));

    const speaking = lt >= 0.08 && lt <= 10.92;
    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.15, x: 240, y: env.floorY, facing: 1 },
        { t: B + 2.60, x: 330, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'tabletStudy' },
        { t: B + 2.85, dur: 0.85, pose: 'presentRight' },
        { t: B + 6.35, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [{ t: B + 0.00, x: 450, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'presentRight' },
        { t: B + 4.55, dur: 0.85, pose: 'pointRight' },
        { t: B + 8.60, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B + 0.00, x: 1650, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 6.45, dur: 0.85, pose: 'presentLeft' },
        { t: B + 8.80, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   6. BLOK 15 · TH05 (Slot 14: 210.0..225.0s | VO 0.08..4.85s)
   Stage ID: 'th05_full_accountability_for_recommendation'
   VO: "Di level ini kita juga bertanggung jawab penuh atas rekomendasi yang kita ajukan. (0.08–4.85)"
   Physical World: Locking the Central Golden Keystone (Batu Kunci Utama) into the Crown of the Stone Arch Bridge (cx = 960, cy = 540)
============================================================================ */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_for_recommendation', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'terraced_valley', { B, warm: false });

  const reflNadia = addWaterReflection(env.bgMid, B, 310,  env.waterY, TEAL_LIGHT, 0.90);
  const reflRaka  = addWaterReflection(env.bgMid, B, 460,  env.waterY, GOLD_ACCENT, 0.94);
  const reflAgent = addWaterReflection(env.bgMid, B, 1420, env.waterY, TEAL_LIGHT, 0.88);
  const reflSari  = addWaterReflection(env.bgMid, B, 1610, env.waterY, GOLD_ACCENT, 0.90);

  // Grand Stone Arch spanning x = 580..1340 (floorY = 748)
  const archG = G({}, env.hero);
  PA('M 580 748 Q 960 320 1340 748 L 1255 748 Q 960 420 665 748 Z', '#254068', archG, {
    stroke: '#5C82B5',
    'stroke-width': 2.8
  });
  // Voussoir stone block joints along the arch ring
  [680, 755, 835, 1085, 1165, 1240].forEach((bx) => {
    LN('M ' + bx + ' 615 L ' + bx + ' 565', '#5C82B5', 2.2, archG);
  });

  // Builder's Plumb-Line & Compass Banner beside the arch at x = 695
  const bannerG = G({ transform: 'translate(695, 585)' }, env.hero);
  LN('M 0 -95 L 0 163', '#8B5A32', 5.0, bannerG);
  LN('M -38 -80 L 38 -80', GOLD_ACCENT, 4.0, bannerG);
  PA('M -32 -80 L 32 -80 L 32 -6 L 0 18 L -32 -6 Z', '#1D385E', bannerG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  PA('M 0 -62 L -14 -26 L 0 -32 L 14 -26 Z', GOLD_ACCENT, bannerG);

  // Golden Trapezoidal Keystone (Batu Kunci Utama) lowering into crown (cx = 960, cy = 495)
  const keystoneG = G({ transform: 'translate(960, 495)', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 74, 'rgba(255, 213, 107, 0.20)', keystoneG);
  PA('M -46 -44 L 46 -44 L 30 44 L -30 44 Z', '#D99B52', keystoneG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.5
  });
  PA('M 0 -24 L 18 0 L 0 24 L -18 0 Z', GOLD_ACCENT, keystoneG, { stroke: WHITE, 'stroke-width': 2.0 });

  // Structural golden wave contour across the entire arch when keystone locks
  drawGlowingContour(
    env.hero,
    B,
    'M 580 748 Q 960 320 1340 748 M 665 748 Q 960 420 1255 748 M 914 451 L 1006 451 L 990 539 L 930 539 Z',
    GOLD_ACCENT,
    B + 0.25,
    1.45,
    4.6,
    GOLD_ACCENT,
    0.16
  );
  drawWindArcs(env.hero, B, 960, 485, 195, 68, GOLD_ACCENT, B + 0.45, 2.4);
  drawLeaderCallout(env.hero, B, 960, 451, 910, 295, 'Tanggung Jawab Penuh', 'Atas Simpulan & Rekomendasi', GOLD_ACCENT, B + 0.90, 'check');

  // Characters
  const nadia   = mkInsightChar(env.hero, 310,  env.floorY, 0.90, 'nadia',      1);
  const raka    = mkInsightChar(env.hero, 460,  env.floorY, 0.94, 'raka',       1, { withTablet: true });
  const csAgent = mkInsightChar(env.hero, 1420, env.floorY, 0.88, 'cs_agent',  -1);
  const kakSari = mkInsightChar(env.hero, 1610, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    // Keystone lowers into crown at B + 0.25..1.35s and locks solid
    const kU = easeOutCubic(clamp01((lt - 0.25) / 1.10));
    const ky = 495 - (1 - kU) * 78;
    keystoneG.setAttribute('transform', 'translate(960,' + ky.toFixed(1) + ')');

    const speaking = lt >= 0.08 && lt <= 4.85;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.15, x: 460, y: env.floorY, facing: 1 },
        { t: B + 2.40, x: 640, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'presentRight' },
        { t: B + 1.20, dur: 0.85, pose: 'nodApprove' },
        { t: B + 3.20, dur: 0.85, pose: 'pointRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.15, x: 310, y: env.floorY, facing: 1 },
        { t: B + 2.40, x: 490, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.35, dur: 0.85, pose: 'presentRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      csAgent,
      reflAgent,
      t,
      B,
      [{ t: B + 0.00, x: 1420, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.40, dur: 0.85, pose: 'presentLeft' },
        { t: B + 3.40, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B + 0.00, x: 1610, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.60, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   7. BLOK 16 · B11 (Slot 15: 225.0..240.0s | VO 0.08..6.65s)
   Stage ID: 'b11_direct_delivery_to_customer_and_organization'
   VO: "Rekomendasi itu kita sampaikan langsung sebagai masukan perbaikan, baik untuk pelanggan maupun organisasi. (0.08–6.65)"
   Physical World: Opening the Grand Valley Bridge — Lantern Light Flows Both Ways to the Village Guild (Left) & Traveler Community (Right)
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b11_direct_delivery_to_customer_and_organization', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'grand_bridge', { B, warm: true });

  const reflDir   = addWaterReflection(env.bgMid, B, 260,  env.waterY, TEAL_LIGHT, 0.90);
  const reflAgent = addWaterReflection(env.bgMid, B, 410,  env.waterY, TEAL_LIGHT, 0.88);
  const reflRaka  = addWaterReflection(env.bgMid, B, 860,  env.waterY, GOLD_ACCENT, 0.92);
  const reflNadia = addWaterReflection(env.bgMid, B, 1040, env.waterY, GOLD_ACCENT, 0.90);
  const reflSari  = addWaterReflection(env.bgMid, B, 1660, env.waterY, GOLD_ACCENT, 0.92);

  // Center Lantern Pavilion at cx = 950 on the Grand Bridge
  const pavG = G({ transform: 'translate(950,' + env.floorY + ')' }, env.hero);
  R(-18, -245, 36, 245, '#7A4B28', 6, pavG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  PA('M -115 -235 Q 0 -310 115 -235 Z', '#2A4870', pavG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  CI(0, -205, 34, 'rgba(255, 213, 107, 0.26)', pavG);
  CI(0, -205, 16, GOLD_ACCENT, pavG, { stroke: WHITE, 'stroke-width': 2.4 });

  // Leftward glowing light stream along bridge railing (x = 950 -> 420) to Village Guild
  drawGlowingContour(
    env.hero,
    B,
    'M 950 535 Q 685 595 420 655 M 950 732 L 420 732',
    TEAL_LIGHT,
    B + 0.45,
    1.35,
    4.4
  );
  drawWindArcs(env.hero, B, 665, 595, 175, 55, TEAL_LIGHT, B + 0.65, 2.2);
  drawLeaderCallout(env.hero, B, 635, 610, 565, 235, 'Masukan Perbaikan Organisasi', 'Keluaran Akhir Analisis', TEAL_LIGHT, B + 1.40, 'check');

  // Rightward glowing light stream along bridge railing (x = 950 -> 1480) to Traveler Community
  drawGlowingContour(
    env.hero,
    B,
    'M 950 535 Q 1215 595 1480 655 M 950 732 L 1480 732',
    GOLD_ACCENT,
    B + 1.65,
    1.35,
    4.4
  );
  drawWindArcs(env.hero, B, 1235, 595, 175, 55, GOLD_ACCENT, B + 1.85, 2.2);
  drawLeaderCallout(env.hero, B, 1265, 610, 1235, 235, 'Masukan bagi Pelanggan', 'Siap Disampaikan Langsung', GOLD_ACCENT, B + 2.80, 'check');

  // Traveling Lantern Orbs moving Left & Right along the streams
  const orbLeft  = CI(950, 535, 11, TEAL_LIGHT,  env.hero, { stroke: WHITE, 'stroke-width': 2.2, 'data-self-tf': '1' });
  const orbRight = CI(950, 535, 11, GOLD_ACCENT, env.hero, { stroke: WHITE, 'stroke-width': 2.2, 'data-self-tf': '1' });

  // Characters on the Grand Bridge
  const director = mkInsightChar(env.hero, 260,  env.floorY, 0.90, 'director',   1);
  const csAgent  = mkInsightChar(env.hero, 410,  env.floorY, 0.88, 'cs_agent',   1);
  const raka     = mkInsightChar(env.hero, 860,  env.floorY, 0.92, 'raka',      -1, { withTablet: true });
  const nadia    = mkInsightChar(env.hero, 1040, env.floorY, 0.90, 'nadia',      1, { withTablet: true });
  const kakSari  = mkInsightChar(env.hero, 1660, env.floorY, 0.92, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    const uL = easeInOutCubic(clamp01((lt - 0.45) / 1.35));
    orbLeft.setAttribute('cx', lerp(950, 420, uL).toFixed(1));
    orbLeft.setAttribute('cy', lerp(535, 655, uL).toFixed(1));
    orbLeft.setAttribute('opacity', (uL > 0 ? 1 : 0).toFixed(2));

    const uR = easeInOutCubic(clamp01((lt - 1.65) / 1.35));
    orbRight.setAttribute('cx', lerp(950, 1480, uR).toFixed(1));
    orbRight.setAttribute('cy', lerp(535, 655, uR).toFixed(1));
    orbRight.setAttribute('opacity', (uR > 0 ? 1 : 0).toFixed(2));

    const speaking = lt >= 0.08 && lt <= 6.65;
    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [{ t: B + 0.00, x: 860, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'presentLeft' },
        { t: B + 1.40, dur: 0.85, pose: 'pointLeft' },
        { t: B + 3.60, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B + 0.00, x: 1040, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.65, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.80, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      director,
      reflDir,
      t,
      B,
      [{ t: B + 0.00, x: 260, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.45, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.20, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      csAgent,
      reflAgent,
      t,
      B,
      [{ t: B + 0.00, x: 410, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 1.55, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1660, y: env.floorY, facing: -1 },
        { t: B + 1.65, x: 1660, y: env.floorY, facing: -1 },
        { t: B + 3.85, x: 1490, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 2.80, dur: 0.85, pose: 'presentLeft' },
        { t: B + 4.40, dur: 0.85, pose: 'wave' }
      ],
      false
    );
  });
}

/* ============================================================================
   8. BLOK 17 · TH06 (Slot 16: 240.0..255.0s | VO 0.08..13.12s)
   Stage ID: 'th06_closing_recommendation_synthesis'
   VO: "Dengan rekomendasi yang tepat dan layak dijalankan, (0.08–3.35) analisis kebutuhan dan perilaku pelanggan benar-benar berubah (3.65–7.80) menjadi peningkatan solusi CRM yang nyata. (8.10–13.12)"
   Physical World: Travelers & Crafters Crossing the Illuminated Grand Valley Bridge Together (floorY = 740)
============================================================================ */
{
  const B = 240.0;
  const s = createStage('th06_closing_recommendation_synthesis', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'grand_bridge', { B, warm: true });

  const reflNadia = addWaterReflection(env.bgMid, B, 360,  env.waterY, TEAL_LIGHT, 0.90);
  const reflRaka  = addWaterReflection(env.bgMid, B, 520,  env.waterY, GOLD_ACCENT, 0.94);
  const reflSari  = addWaterReflection(env.bgMid, B, 1520, env.waterY, GOLD_ACCENT, 0.92);
  const reflAgent = addWaterReflection(env.bgMid, B, 1680, env.waterY, MINT_OK,     0.88);

  // Ornamental Timber & Stone Arch Gates above the 3 bridge spans (x = 510, 960, 1410)
  [
    { cx: 510,  col: TEAL_LIGHT,  t0: B + 0.25 },
    { cx: 960,  col: GOLD_ACCENT, t0: B + 3.65 },
    { cx: 1410, col: MINT_OK,     t0: B + 8.00 }
  ].forEach((arch) => {
    const ag = G({ transform: 'translate(' + arch.cx + ',' + env.floorY + ')' }, env.hero);
    PA('M -145 0 Q 0 -175 145 0', 'none', ag, { stroke: arch.col, 'stroke-width': 3.5, opacity: '0.65' });
    CI(0, -92, 11, arch.col, ag, { stroke: WHITE, 'stroke-width': 2.0 });
  });

  // Entire 3-Arch Bridge glows with golden contour lines (tracing the three arches & deck)
  drawGlowingContour(
    env.hero,
    B,
    'M 220 732 L 1700 732 M 360 845 A 150 68 0 0 1 660 845 M 810 845 A 150 68 0 0 1 1110 845 M 1260 845 A 150 68 0 0 1 1560 845 M 365 740 Q 510 565 655 740 M 815 740 Q 960 565 1105 740 M 1265 740 Q 1410 565 1555 740',
    GOLD_ACCENT,
    B + 0.25,
    3.20,
    4.2
  );
  drawWindArcs(env.hero, B, 960, 580, 290, 72, GOLD_ACCENT, B + 3.65, 3.0);

  // 3 Minimalist Callouts along the Bridge Arches (60px+ vertical/horizontal clearance)
  drawLeaderCallout(env.hero, B, 510,  648, 415,  335, 'Opsi Solusi Konkret',   'Terjemahan Temuan Gap',  TEAL_LIGHT,  B + 0.85, 'check');
  drawLeaderCallout(env.hero, B, 960,  648, 865,  255, 'Dinilai Kelayakannya',   'Biaya, SDM, & Pelanggan', GOLD_ACCENT, B + 4.10, 'check');
  drawLeaderCallout(env.hero, B, 1410, 648, 1315, 335, 'Peningkatan Solusi CRM','Laporan Siap Ditindaklanjuti', MINT_OK, B + 8.20, 'check');

  // Characters walking to meet on the illuminated Grand Bridge
  const nadia   = mkInsightChar(env.hero, 360,  env.floorY, 0.90, 'nadia',      1);
  const raka    = mkInsightChar(env.hero, 520,  env.floorY, 0.94, 'raka',       1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1520, env.floorY, 0.92, 'customer_f', -1);
  const csAgent = mkInsightChar(env.hero, 1680, env.floorY, 0.88, 'cs_agent',  -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);
    const speaking = lt >= 0.08 && lt <= 13.12;

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 520, y: env.floorY, facing: 1 },
        { t: B + 3.65, x: 520, y: env.floorY, facing: 1 },
        { t: B + 7.60, x: 760, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'presentRight' },
        { t: B + 3.65, dur: 0.85, pose: 'pointRight' },
        { t: B + 8.10, dur: 0.85, pose: 'celebrateRaise' },
        { t: B + 11.20, dur: 0.85, pose: 'nodApprove' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.00, x: 360, y: env.floorY, facing: 1 },
        { t: B + 3.65, x: 360, y: env.floorY, facing: 1 },
        { t: B + 7.60, x: 580, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 4.10, dur: 0.85, pose: 'presentRight' },
        { t: B + 8.20, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1520, y: env.floorY, facing: -1 },
        { t: B + 3.65, x: 1520, y: env.floorY, facing: -1 },
        { t: B + 7.80, x: 1160, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 4.20, dur: 0.85, pose: 'presentLeft' },
        { t: B + 8.20, dur: 0.85, pose: 'wave' }
      ],
      false
    );

    animateActorWalkAndPose(
      csAgent,
      reflAgent,
      t,
      B,
      [
        { t: B + 0.00, x: 1680, y: env.floorY, facing: -1 },
        { t: B + 3.65, x: 1680, y: env.floorY, facing: -1 },
        { t: B + 7.80, x: 1340, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.50, pose: 'idle' },
        { t: B + 8.30, dur: 0.85, pose: 'presentLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   9. BLOK 18 · TH07 (Slot 17: 255.0..270.0s | VO 0.08..3.45s)
   Stage ID: 'th07_command_finale_outro'
   VO: "Sampai jumpa di video lainnya. (0.08–2.10)"
   Physical World: Warm Sunset Finale on the Grand Valley Bridge — Zero Text/Cards, Pure Character & Rising Sky Lanterns (Rule 4 & Rule 9)
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_command_finale_outro', B, B + 14.95, 'dark');
  const env = buildMotionformatWorld(s, 'grand_bridge', { B, warm: true });

  // Crisp optical focus across all layers for warm finale
  s.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const rf = easeInOutCubic(clamp01((lt - 0.25) / 1.10));
    return {
      far:   lerp(2.8, 0.8, rf),
      mid:   lerp(1.4, 0.0, rf),
      hero:  0.0,
      bokeh: lerp(9.0, 6.5, rf)
    };
  };

  // Water reflections for all 4 characters
  const reflNadia = addWaterReflection(env.bgMid, B, 640,  env.waterY, TEAL_LIGHT,  0.92);
  const reflRaka  = addWaterReflection(env.bgMid, B, 850,  env.waterY, GOLD_ACCENT, 0.96);
  const reflSari  = addWaterReflection(env.bgMid, B, 1070, env.waterY, GOLD_ACCENT, 0.92);
  const reflAgent = addWaterReflection(env.bgMid, B, 1280, env.waterY, MINT_OK,     0.90);

  // Subtle golden bridge arch contour glow (ZERO text, ZERO callouts, ZERO cards!)
  drawGlowingContour(
    env.hero,
    B,
    'M 260 732 L 1660 732 M 360 845 A 150 68 0 0 1 660 845 M 810 845 A 150 68 0 0 1 1110 845 M 1260 845 A 150 68 0 0 1 1560 845',
    GOLD_ACCENT,
    B + 0.15,
    1.80,
    3.6
  );
  drawWindArcs(env.hero, B, 960, 420, 340, 75, GOLD_ACCENT, B + 0.25, 3.5);

  // Warm Golden Sky Lanterns floating gently upward into twilight sky
  const lanterns = [
    { x: 380,  y0: 560, spd: 18, sway: 14, ph: 0.2, sc: 0.85 },
    { x: 540,  y0: 470, spd: 22, sway: 18, ph: 1.1, sc: 1.00 },
    { x: 760,  y0: 390, spd: 16, sway: 12, ph: 2.0, sc: 0.90 },
    { x: 960,  y0: 340, spd: 20, sway: 16, ph: 0.7, sc: 1.10 },
    { x: 1180, y0: 400, spd: 19, sway: 15, ph: 1.6, sc: 0.95 },
    { x: 1390, y0: 485, spd: 21, sway: 17, ph: 2.5, sc: 1.00 },
    { x: 1560, y0: 550, spd: 17, sway: 13, ph: 0.9, sc: 0.82 }
  ].map((spec) => {
    const lg = G({ 'data-self-tf': '1' }, env.bgMid);
    CI(0, 0, 28 * spec.sc, 'rgba(255, 213, 107, 0.22)', lg);
    R(-11 * spec.sc, -15 * spec.sc, 22 * spec.sc, 28 * spec.sc, '#FFE082', 6 * spec.sc, lg, {
      stroke: GOLD_ACCENT,
      'stroke-width': 2.0
    });
    CI(0, 2 * spec.sc, 5 * spec.sc, WHITE, lg);
    return { lg, spec };
  });

  // All 4 Characters together on the Grand Valley Bridge
  const nadia   = mkInsightChar(env.hero, 640,  env.floorY, 0.92, 'nadia',      1,  { frontGaze: true });
  const raka    = mkInsightChar(env.hero, 850,  env.floorY, 0.96, 'raka',       1,  { frontGaze: true });
  const kakSari = mkInsightChar(env.hero, 1070, env.floorY, 0.92, 'customer_f', -1, { frontGaze: true });
  const csAgent = mkInsightChar(env.hero, 1280, env.floorY, 0.90, 'cs_agent',   -1, { frontGaze: true });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 15.1) return;
    const lt = Math.max(0, t - B);

    // Rising sky lanterns
    lanterns.forEach(({ lg, spec }) => {
      const lx = spec.x + Math.sin(lt * 1.1 + spec.ph) * spec.sway;
      const ly = spec.y0 - lt * spec.spd;
      lg.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')');
    });

    const speaking = lt >= 0.08 && lt <= 2.10;
    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B + 0.00, x: 640, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.40, pose: 'idle' },
        { t: B + 0.30, dur: 0.75, pose: 'wave' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [{ t: B + 0.00, x: 850, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.40, pose: 'idle' },
        { t: B + 0.20, dur: 0.75, pose: 'wave' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B + 0.00, x: 1070, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.40, pose: 'idle' },
        { t: B + 0.35, dur: 0.75, pose: 'wave' }
      ],
      false
    );

    animateActorWalkAndPose(
      csAgent,
      reflAgent,
      t,
      B,
      [{ t: B + 0.00, x: 1280, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.40, pose: 'idle' },
        { t: B + 0.45, dur: 0.75, pose: 'wave' }
      ],
      false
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
   - 4 Prinsip Kamera Sinematik Stabil:
     1. Less is More (2–4 keyframes per scene)
     2. Null Object Controller (100% bebas Math.sin/cos camera shake)
     3. Linear Spatial (lerp) + Easy-Ease Temporal (easeInOutCubic)
     4. Horizontal Camera Truck locks `cy = 495` constant across scenes!
============================================================================ */
const KEYS = {
  // 01 · TH01 (0.0..15.0s)
  th01_gap_and_priority_not_enough: [
    { t: 0.00,  cx: 860, cy: 495, z: 1.05 },
    { t: 2.20,  cx: 860, cy: 495, z: 1.05 },
    { t: 5.50,  cx: 960, cy: 495, z: 1.00 },
    { t: 14.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 02 · B01 (15.0..30.0s)
  b01_findings_without_options_zero_value: [
    { t: 15.00, cx: 880, cy: 495, z: 1.05 },
    { t: 16.40, cx: 880, cy: 495, z: 1.05 },
    { t: 18.60, cx: 960, cy: 495, z: 1.00 },
    { t: 29.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 03 · TH02 (30.0..45.0s)
  th02_actionable_recommendation_compass: [
    { t: 30.00, cx: 885, cy: 495, z: 1.04 },
    { t: 31.60, cx: 885, cy: 495, z: 1.04 },
    { t: 33.40, cx: 960, cy: 495, z: 1.00 },
    { t: 44.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 04 · B02 (45.0..60.0s)
  b02_translate_prioritized_gap_to_options: [
    { t: 45.00, cx: 875, cy: 495, z: 1.05 },
    { t: 46.80, cx: 875, cy: 495, z: 1.05 },
    { t: 48.80, cx: 960, cy: 495, z: 1.00 },
    { t: 59.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 05 · B03 (60.0..75.0s)
  b03_feature_upgrade_and_system_integration: [
    { t: 60.00, cx: 860, cy: 495, z: 1.05 },
    { t: 64.20, cx: 860, cy: 495, z: 1.05 },
    { t: 66.00, cx: 965, cy: 495, z: 1.00 },
    { t: 74.80, cx: 965, cy: 495, z: 1.00 }
  ],

  // 06 · B04 (75.0..90.0s)
  b04_workflow_adjustment_and_user_training: [
    { t: 75.00, cx: 890, cy: 495, z: 1.04 },
    { t: 76.80, cx: 890, cy: 495, z: 1.04 },
    { t: 78.50, cx: 960, cy: 495, z: 1.00 },
    { t: 89.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 07 · B05 (90.0..105.0s)
  b05_customization_maintenance_complexity_risk: [
    { t: 90.00,  cx: 915, cy: 495, z: 1.00 },
    { t: 92.80,  cx: 975, cy: 495, z: 1.04 },
    { t: 104.80, cx: 975, cy: 495, z: 1.04 }
  ],

  // 08 · B06 (105.0..120.0s)
  b06_proportional_workflow_vs_customization_split: [
    { t: 105.00, cx: 960, cy: 495, z: 1.00 },
    { t: 119.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 09 · TH03 (120.0..135.0s)
  th03_feasibility_assessment_gate_ots: [
    { t: 120.00, cx: 900, cy: 495, z: 1.05 },
    { t: 121.60, cx: 900, cy: 495, z: 1.05 },
    { t: 123.40, cx: 960, cy: 495, z: 1.00 },
    { t: 134.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 10 · B07 (135.0..150.0s): 3 Stone Sluice Arches & Balance Towers (x=560 -> 960 -> 1360, cy=495 LOCKED!)
  b07_three_feasibility_criteria_evaluation: [
    { t: 135.00, cx: 840, cy: 495, z: 1.05 },
    { t: 138.80, cx: 940, cy: 495, z: 1.03 },
    { t: 142.80, cx: 960, cy: 495, z: 1.00 },
    { t: 149.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 11 · TH04 (150.0..165.0s): Cramped Dark Rock Tunnel (Left) -> Sunlit Arch Bridge & Kak Sari (Right, cy=495 LOCKED!)
  th04_beyond_technology_customer_perspective: [
    { t: 150.00, cx: 850, cy: 495, z: 1.05 },
    { t: 153.20, cx: 960, cy: 495, z: 1.02 },
    { t: 156.40, cx: 980, cy: 495, z: 1.00 },
    { t: 164.80, cx: 980, cy: 495, z: 1.00 }
  ],

  // 12 · B08 (165.0..180.0s): Sagging Rope Bridge (Left) -> Sturdy Stone-and-Oak Bridge (Right, cy=495 LOCKED!)
  b08_cheap_fast_option_customer_experience_test: [
    { t: 165.00, cx: 880, cy: 495, z: 1.04 },
    { t: 168.50, cx: 960, cy: 495, z: 1.00 },
    { t: 179.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 13 · B09 (180.0..195.0s): 4 Interlocking Stone Causeway Piers across Reflective Lake (cy=495 LOCKED!)
  b09_end_to_end_kb3_synthesis_chain: [
    { t: 180.00, cx: 850, cy: 495, z: 1.05 },
    { t: 183.80, cx: 930, cy: 495, z: 1.03 },
    { t: 187.50, cx: 960, cy: 495, z: 1.00 },
    { t: 194.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 14 · B10 (195.0..210.0s): Constructing 4 Structural Parts of the Valley Arch Bridge (cy=495 LOCKED!)
  b10_four_pillars_recommendation_report: [
    { t: 195.00, cx: 885, cy: 495, z: 1.04 },
    { t: 198.20, cx: 960, cy: 495, z: 1.02 },
    { t: 203.50, cx: 970, cy: 495, z: 1.00 },
    { t: 209.80, cx: 970, cy: 495, z: 1.00 }
  ],

  // 15 · TH05 (210.0..225.0s): Locking the Central Golden Keystone into the Arch Crown (cy=495 LOCKED!)
  th05_full_accountability_for_recommendation: [
    { t: 210.00, cx: 920, cy: 495, z: 1.05 },
    { t: 212.20, cx: 960, cy: 495, z: 1.00 },
    { t: 224.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 16 · B11 (225.0..240.0s): Lantern Light Flows Both Ways from Center Pavilion (cy=495 LOCKED!)
  b11_direct_delivery_to_customer_and_organization: [
    { t: 225.00, cx: 950, cy: 495, z: 1.04 },
    { t: 227.20, cx: 960, cy: 495, z: 1.00 },
    { t: 239.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 17 · TH06 (240.0..255.0s): Travelers & Crafters Crossing the Illuminated Grand Valley Bridge Together (cy=495 LOCKED!)
  th06_closing_recommendation_synthesis: [
    { t: 240.00, cx: 890, cy: 495, z: 1.04 },
    { t: 244.50, cx: 960, cy: 495, z: 1.00 },
    { t: 254.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 18 · TH07 (255.0..270.0s): Warm Sunset Finale on the Grand Valley Bridge (cy=495 LOCKED!)
  th07_command_finale_outro: [
    { t: 255.00, cx: 960, cy: 495, z: 1.03 },
    { t: 257.20, cx: 960, cy: 495, z: 0.96 },
    { t: 269.95, cx: 960, cy: 495, z: 0.96 }
  ]
};
