/* ============================================================================
   INTERACTIVE MOTIONFORMAT SCENES: BLOK 01 .. BLOK 09 (0.0s .. 135.0s)
   - Inspired by Motionformat (https://youtu.be/0H8hh3ynXbc)
   - 100% Physical 2.5D Outdoor Valley & River World (ZERO Floating UI Boxes, ZERO Desks!)
   - Glowing Blueprint Contour Draw-Ons, Minimalist Leader Callouts, Water Reflections,
     Curved Wind Arcs, & Real Character Locomotion
============================================================================ */

/* ============================================================================
   BLOK 01 · TH01 (Slot 0: 0.0..15.0s | Video 00:00.00 – 00:07.83 · dur = 7.83s)
   - VO (lt = 2.00..7.83s):
     "Kesenjangan(2.03) sudah(2.58) ditemukan,(2.80) prioritasnya(3.36) sudah(4.24)
      ditentukan.(4.55) Tapi(5.42) analisis(5.76) saja(6.27) tidak(6.62) cukup.(6.90-7.64)"
   - INTERACTIVE MOTIONFORMAT SCENE:
     Raka & Nadia walk to the left canyon cliff edge; Stone Pier 1 (Surveyor Lens) and
     Stone Pier 2 (Golden Beacon) rise out of the river with glowing blueprint contours,
     but the final arch span to Kak Sari on the right cliff remains an open chasm!
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_gap_and_priority_not_enough', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'canyon_chasm', { B });

  // Water reflections for river piers & characters
  const reflRaka = addWaterReflection(env.bgMid, B, 420, env.waterY, TEAL_LIGHT, 0.85);
  const reflSari = addWaterReflection(env.bgMid, B, 1480, env.waterY, GOLD_ACCENT, 0.85);

  // 1. PHYSICAL RIVER STRUCTURE: 2 Completed Stone Bridge Piers + 1 Unbridged Canyon Chasm
  const bridgeG = G({}, env.hero);

  // Pier 1 (x = 720): Rises at B + 2.03s ("Kesenjangan sudah ditemukan") with Surveyor Magnifying Arch
  const pier1G = G({ transform: 'translate(720, 742)' }, bridgeG);
  PA('M -58 95 L -44 -65 L 44 -65 L 58 95 Z', '#243D66', pier1G, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  R(-66, -78, 132, 18, '#D99B52', 6, pier1G, { stroke: '#7A4B26', 'stroke-width': 2.0 });
  // Timber walkway connecting left cliff (545) to Pier 1 (720)
  R(-185, -74, 130, 14, '#C88D54', 4, pier1G, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  // Physical Brass Surveyor Ring & Compass on Pier 1
  CI(0, -128, 34, 'rgba(14, 28, 60, 0.85)', pier1G, { stroke: TEAL_LIGHT, 'stroke-width': 4.0 });
  CI(0, -128, 22, 'none', pier1G, { stroke: WHITE, 'stroke-width': 1.8, 'stroke-dasharray': '8 6' });
  LN('M 0 -94 L 0 -78', GOLD_ACCENT, 5.0, pier1G);
  REV(pier1G, B + 2.03, 0, 28);

  drawGlowingContour(
    bridgeG,
    B,
    'M 540 668 L 720 668 L 720 614 A 34 34 0 1 1 720 546 A 34 34 0 1 1 720 614',
    TEAL_LIGHT,
    B + 2.05,
    0.85,
    4.0
  );
  drawLeaderCallout(bridgeG, B, 720, 580, 610, 435, 'Kesenjangan Ditemukan', 'Hasil Identifikasi Gap', TEAL_LIGHT, B + 2.18, 'check');

  // Pier 2 (x = 965): Rises at B + 3.36s ("prioritasnya sudah ditentukan") with Golden Beacon Brazier
  const pier2G = G({ transform: 'translate(965, 742)' }, bridgeG);
  PA('M -58 95 L -44 -95 L 44 -95 L 58 95 Z', '#284573', pier2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-68, -108, 136, 18, GOLD_ACCENT, 6, pier2G, { stroke: '#7A4B26', 'stroke-width': 2.0 });
  // Arch span connecting Pier 1 to Pier 2
  PA('M -245 -68 Q -122 -125 0 -98 L 0 -82 Q -122 -108 -245 -54 Z', '#D99B52', pier2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  // Glowing Golden Priority #1 Beacon Brazier on top of Pier 2
  PA('M -28 -108 L -18 -148 L 18 -148 L 28 -108 Z', '#7A4B26', pier2G, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  const beaconFlame = PA('M 0 -212 C 24 -185 28 -155 0 -148 C -28 -155 -24 -185 0 -212 Z', GOLD_ACCENT, pier2G);
  CI(0, -172, 12, WHITE, pier2G);
  REV(pier2G, B + 3.36, 0, 28);

  drawGlowingContour(
    bridgeG,
    B,
    'M 720 668 Q 842 612 965 640 L 965 530',
    GOLD_ACCENT,
    B + 3.40,
    0.85,
    4.2
  );
  drawLeaderCallout(bridgeG, B, 965, 555, 965, 385, 'Prioritas Ditentukan', 'Fokus Masalah Utama', GOLD_ACCENT, B + 3.55, 'check');

  // Unbridged Chasm (x = 965..1375): At B + 5.42s ("Tapi analisis saja tidak cukup")
  // Broken timber beams jutting out + glowing dashed coral contour showing the missing arch
  const chasmG = G({ transform: 'translate(1170, 660)' }, bridgeG);
  R(-195, -24, 58, 14, '#8B5A32', 4, chasmG, { stroke: CORAL_ALERT, 'stroke-width': 2.2 });
  R(140,  62,  62, 14, '#8B5A32', 4, chasmG, { stroke: CORAL_ALERT, 'stroke-width': 2.2 });
  REV(chasmG, B + 5.42, 0, 16);

  drawGlowingContour(
    bridgeG,
    B,
    'M 975 642 Q 1170 555 1365 735',
    CORAL_ALERT,
    B + 5.42,
    0.90,
    4.2
  );
  drawWindArcs(bridgeG, B, 1175, 655, 135, 55, CORAL_ALERT, B + 5.45);
  drawLeaderCallout(bridgeG, B, 1175, 615, 1265, 455, 'Analisis Saja Tidak Cukup', 'Butuh Opsi Tindak Lanjut', CORAL_ALERT, B + 5.62, 'cross');

  // 2. CHARACTERS ON LEFT & RIGHT CANYON CLIFFS (Zero Desks!)
  const nadia = mkInsightChar(env.hero, 230, env.floorY, 0.88, 'nadia', 1, { withTablet: true });
  const raka  = mkInsightChar(env.hero, 355, env.floorY, 0.92, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 1620, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 2.00 && lt <= 7.70;

    // Flame flicker on Pier 2 Beacon
    const flS = 1.0 + 0.08 * Math.sin(t * 6.5);
    beaconFlame.setAttribute('transform', 'translate(0, -148) scale(' + flS.toFixed(3) + ') translate(0, 148)');

    animateActorWalkAndPose(
      nadia,
      null,
      t,
      B,
      [
        { t: B + 0.00, x: 210, y: env.floorY, facing: 1 },
        { t: B + 2.40, x: 310, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 2.10, dur: 0.85, pose: 'presentRight' },
        { t: B + 5.45, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 355, y: env.floorY, facing: 1 },
        { t: B + 2.60, x: 485, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.03, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.36, dur: 0.85, pose: 'pointRight' },
        { t: B + 5.42, dur: 0.85, pose: 'shrugQuestion' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1640, y: env.floorY, facing: -1 },
        { t: B + 3.20, x: 1465, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.60, dur: 0.90, pose: 'wave' },
        { t: B + 5.50, dur: 0.90, pose: 'presentLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 02 · B01 (Slot 1: 15.0..30.0s | Video 00:07.83 – 00:13.52 · dur = 5.69s)
   - VO (lt = 0.08..5.58s):
     "Karena(0.08) temuan(0.42) tanpa(0.84) opsi(1.22) tindakan(1.56)
      tidak(2.58) menghasilkan(2.90) nilai(3.64) apa(3.96) pun.(4.22-4.88)"
   - INTERACTIVE MOTIONFORMAT SCENE:
     On the reflective lake, paper scrolls of raw findings drift into the water and
     sink into ripples (Left), while the giant carved Timber Waterwheel on the right
     remains dry and motionless because no channel directs the flow!
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_findings_without_options_zero_value', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'stepping_lake', { B });

  const reflNadia = addWaterReflection(env.bgMid, B, 235, env.waterY, TEAL_LIGHT, 0.84);
  const reflRaka  = addWaterReflection(env.bgMid, B, 390, env.waterY, GOLD_ACCENT, 0.88);
  const reflSari  = addWaterReflection(env.bgMid, B, 1590, env.waterY, CORAL_ALERT, 0.86);

  const stageG = G({}, env.hero);

  // 1. LEFT-CENTER COURTYARD PLAZA (x = 735, y = 748): Giant Brass & Timber Balance Scale Tilted by Raw Findings (B + 0.15s)
  const driftG = G({ transform: 'translate(735, 748)' }, stageG);
  PA('M -52 0 L -38 -155 L 38 -155 L 52 0 Z', '#233B62', driftG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  LN('M 0 -155 L 0 -225', GOLD_ACCENT, 7.0, driftG);
  // Tilted balance beam (Left pan heavy with raw findings scrolls, Right pan empty = 0 value!)
  const ring1 = G({ transform: 'translate(0, -215) rotate(-16)' }, driftG);
  R(-115, -5, 230, 10, GOLD_ACCENT, 5, ring1);
  // Left pan with heavy stack of findings scrolls
  LN('M -95 5 L -112 56 M -95 5 L -78 56', CORAL_ALERT, 2.8, ring1);
  PA('M -128 56 L -62 56 L -72 72 L -118 72 Z', CORAL_ALERT, ring1);
  const scrollBoat1 = G({ transform: 'translate(-95, 36)' }, ring1);
  R(-36, -18, 72, 22, '#FDF3DC', 5, scrollBoat1, { stroke: '#C88D54', 'stroke-width': 2.2 });
  R(-32, -38, 64, 20, '#FDF3DC', 5, scrollBoat1, { stroke: CORAL_ALERT, 'stroke-width': 2.2 });
  // Right pan empty ("0")
  LN('M 95 5 L 78 56 M 95 5 L 112 56', TEAL_LIGHT, 2.8, ring1);
  PA('M 62 56 L 128 56 L 118 72 L 72 72 Z', TEAL_LIGHT, ring1);
  const scrollBoat2 = G({ transform: 'translate(95, 32)' }, ring1);
  TX(0, 0, '0', 24, CORAL_ALERT, scrollBoat2, { weight: 700 });
  const ring2 = CI(0, -215, 14, WHITE, driftG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  REV(driftG, B + 0.14, 0, 22);

  drawGlowingContour(
    stageG,
    B,
    'M 620 565 L 850 505',
    CORAL_ALERT,
    B + 0.18,
    0.75,
    3.8
  );
  drawWindArcs(stageG, B, 735, 555, 115, 42, CORAL_ALERT, B + 0.25);
  drawLeaderCallout(stageG, B, 645, 565, 620, 520, 'Temuan Tanpa Opsi Konkret', 'Berhenti di Catatan Analisis', CORAL_ALERT, B + 0.42, 'cross');

  // 2. RIGHT-CENTER PLAZA (x = 1175, y = 748): Giant Carved Timber Drive-Wheel Standing Still (B + 2.58s)
  const wheelPierG = G({ transform: 'translate(1175, 748)' }, stageG);
  PA('M -72 0 L -54 -135 L 54 -135 L 72 0 Z', '#21385C', wheelPierG, { stroke: '#4A6B9C', 'stroke-width': 2.4 });
  PA('M -215 -185 L -95 -165 L -95 -142 L -215 -162 Z', '#6E4726', wheelPierG, { stroke: CORAL_ALERT, 'stroke-width': 2.4 });
  const wheelRotG = G({ transform: 'translate(0, -135)' }, wheelPierG);
  CI(0, 0, 108, 'none', wheelRotG, { stroke: '#D99B52', 'stroke-width': 12 });
  CI(0, 0, 82,  'none', wheelRotG, { stroke: '#8B5A32', 'stroke-width': 6 });
  for (let a = 0; a < 8; a++) {
    const rad = (a * Math.PI) / 4;
    const x2 = (Math.cos(rad) * 106).toFixed(1);
    const y2 = (Math.sin(rad) * 106).toFixed(1);
    LN('M 0 0 L ' + x2 + ' ' + y2, '#C88D54', 6.5, wheelRotG);
  }
  CI(0, 0, 22, GOLD_ACCENT, wheelRotG, { stroke: '#5C3A1E', 'stroke-width': 4 });
  REV(wheelPierG, B + 2.55, 0, 26);

  drawGlowingContour(
    stageG,
    B,
    'M 1175 505 A 108 108 0 1 1 1174.9 505',
    GOLD_ACCENT,
    B + 2.60,
    0.90,
    4.0
  );
  drawLeaderCallout(stageG, B, 1175, 505, 1235, 385, 'Tidak Memberi Nilai', 'Dampak Organisasi = 0', GOLD_ACCENT, B + 2.78, 'cross');

  // 3. CHARACTERS ON COURTYARD PLAZA
  const nadia   = mkInsightChar(env.hero, 235, env.floorY, 0.86, 'nadia', 1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 365, env.floorY, 0.92, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 1590, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 4.95;

    const tiltDeg = -16 + Math.sin(t * 2.4) * 1.8;
    ring1.setAttribute('transform', 'translate(0, -215) rotate(' + tiltDeg.toFixed(2) + ')');

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [{ t: B, x: 235, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 0.50, dur: 0.80, pose: 'pointRight' },
        { t: B + 2.65, dur: 0.85, pose: 'presentRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 350, y: env.floorY, facing: 1 },
        { t: B + 1.80, x: 420, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.20, dur: 0.80, pose: 'pointRight' },
        { t: B + 2.58, dur: 0.85, pose: 'shrugQuestion' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B, x: 1590, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.60, dur: 0.85, pose: 'shrugQuestion' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 03 · TH02 (Slot 2: 30.0..45.0s | Video 00:13.52 – 00:19.14 · dur = 5.62s)
   - VO (lt = 0.08..5.52s):
     "Di(0.08) level(0.24) ini(0.58) kita(0.92) perlu(1.22) menyusun(1.62)
      rekomendasi(2.38) yang(2.98) benar-benar(3.22) bisa(3.82) dijalankan.(4.16-5.12)"
   - INTERACTIVE MOTIONFORMAT SCENE (like sb_L3_1.jpg tiles 1-7):
     A Wayfinder Compass Monument locks direction on the left shore, raising 4 Solid
     Carved Stepping-Stone Piers across the lake! Raka physically walks out across
     the stepping stones with his shimmering reflection moving in the water below!
============================================================================ */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_compass', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'stepping_lake', { B });

  const reflNadia = addWaterReflection(env.bgMid, B, 260, env.waterY, TEAL_LIGHT, 0.85);
  const reflRaka  = addWaterReflection(env.bgMid, B, 410, env.waterY, GOLD_ACCENT, 0.92);
  const reflSari  = addWaterReflection(env.bgMid, B, 1580, env.waterY, MINT_OK, 0.88);

  const stageG = G({}, env.hero);

  // 1. Wayfinder Astrolabe & Compass Pedestal on Left Shore (x = 415, y = 752)
  const compassPedG = G({ transform: 'translate(415, 752)' }, stageG);
  PA('M -38 0 L -28 -110 L 28 -110 L 38 0 Z', '#26416B', compassPedG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  CI(0, -155, 48, '#102248', compassPedG, { stroke: GOLD_ACCENT, 'stroke-width': 4.0 });
  CI(0, -155, 36, 'none', compassPedG, { stroke: TEAL_LIGHT, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
  const needleG = G({ transform: 'translate(0, -155)' }, compassPedG);
  PA('M 0 -32 L 9 0 L 0 32 L -9 0 Z', GOLD_ACCENT, needleG);
  CI(0, 0, 6, WHITE, needleG);
  REV(compassPedG, B + 0.12, 0, 20);

  drawLeaderCallout(stageG, B, 415, 597, 365, 445, 'Merumuskan Rekomendasi', 'Arah Solusi Terukur', GOLD_ACCENT, B + 0.45, 'check');

  // 2. 4 Solid Stepping-Stone Causeway Piers Rising Out of the Lake (x = 640, 855, 1070, 1285)
  const stoneXs = [640, 855, 1070, 1285];
  const stoneTimes = [B + 0.75, B + 1.35, B + 1.95, B + 2.55];
  stoneXs.forEach((sx, idx) => {
    const sg = G({ transform: 'translate(' + sx + ', 752)' }, stageG);
    // Water reflection under stone pier
    EL(0, 32, 68, 12, TEAL_LIGHT, sg, { opacity: 0.25 });
    // Carved stone stepping pier & glowing top slab
    PA('M -62 35 L -52 -16 L 52 -16 L 62 35 Z', '#25426B', sg, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
    R(-66, -24, 132, 14, idx === 3 ? MINT_OK : GOLD_ACCENT, 6, sg, { stroke: '#5C3A1E', 'stroke-width': 1.8 });
    // Low timber lantern bollard on each stepping stone
    R(-8, -58, 16, 34, '#7A4B26', 4, sg);
    CI(0, -64, 9, idx === 3 ? MINT_OK : TEAL_LIGHT, sg, { stroke: WHITE, 'stroke-width': 1.8 });
    REV(sg, stoneTimes[idx], 0, 32);
  });

  // Glowing Blueprint Contour connecting all 4 stepping stones across the lake
  drawGlowingContour(
    stageG,
    B,
    'M 455 734 Q 548 690 640 734 Q 748 690 855 734 Q 962 690 1070 734 Q 1178 690 1285 734 Q 1385 690 1485 734',
    MINT_OK,
    B + 0.85,
    2.40,
    4.0
  );
  drawWindArcs(stageG, B, 960, 685, 280, 55, TEAL_LIGHT, B + 1.20);
  drawLeaderCallout(stageG, B, 1070, 688, 1090, 520, 'Benar-Benar Bisa Dijalankan', 'Langkah Tindak Lanjut Nyata', MINT_OK, B + 2.35, 'check');

  // 3. CHARACTERS: Raka physically walks across the stepping stones (x = 320 -> 640 -> 855)!
  const nadia   = mkInsightChar(env.hero, 240, env.floorY, 0.86, 'nadia', 1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 320, env.floorY, 0.92, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 1580, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 5.20;

    // Compass needle smoothly rotates from -35deg to +90deg (pointing East across the stepping stones)
    const wNeedle = easeOutCubic(clamp01((lt - 0.20) / 1.20));
    const ang = lerp(-35, 90, wNeedle) + Math.sin(t * 2.5) * 2.0;
    needleG.setAttribute('transform', 'translate(0, -155) rotate(' + ang.toFixed(1) + ')');

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.00, x: 220, y: env.floorY, facing: 1 },
        { t: B + 2.20, x: 310, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 1.20, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.20, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 320, y: env.floorY, facing: 1 },
        { t: B + 1.10, x: 320, y: env.floorY, facing: 1 },
        { t: B + 2.50, x: 640, y: env.floorY - 20, facing: 1 },
        { t: B + 4.10, x: 855, y: env.floorY - 20, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.60, dur: 0.80, pose: 'pointRight' },
        { t: B + 3.80, dur: 0.85, pose: 'presentRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1620, y: env.floorY, facing: -1 },
        { t: B + 3.00, x: 1515, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.40, dur: 0.85, pose: 'wave' },
        { t: B + 4.00, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 04 · B02 (Slot 3: 45.0..60.0s | Video 00:19.14 – 00:24.87 · dur = 5.73s)
   - VO (lt = 0.08..5.62s):
     "Artinya,(0.08) setiap(0.56) kesenjangan(1.04) yang(1.68) sudah(1.88)
      diprioritaskan(2.22) harus(2.98) kita(3.22) terjemahkan(3.52) menjadi(4.14)
      pilihan(4.52) solusi(4.88) yang(5.26) konkret.(5.42-5.68)"
   - INTERACTIVE MOTIONFORMAT SCENE (like sb_L3_1.jpg tiles 8-9):
     From the Golden Priority #1 Beacon on the left cliff, Raka launches 3 Glowing
     Blueprint Bridge Trajectories across the canyon chasm (Upper Arch Timber Span,
     Middle Water Aqueduct, Lower Ferry Crossing)!
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b02_translate_prioritized_gap_to_options', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'canyon_chasm', { B });

  const reflRaka = addWaterReflection(env.bgMid, B, 455, env.waterY, GOLD_ACCENT, 0.88);
  const reflSari = addWaterReflection(env.bgMid, B, 1520, env.waterY, TEAL_LIGHT, 0.86);

  const stageG = G({}, env.hero);

  // 1. Left Cliff Edge: Priority #1 Stone Beacon Pedestal (x = 535, y = 742)
  const prioBeaconG = G({ transform: 'translate(535, 742)' }, stageG);
  PA('M -42 0 L -32 -125 L 32 -125 L 42 0 Z', '#284573', prioBeaconG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-50, -138, 100, 16, GOLD_ACCENT, 6, prioBeaconG);
  CI(0, -172, 26, GOLD_ACCENT, prioBeaconG, { stroke: WHITE, 'stroke-width': 3.0 });
  TX(0, -165, '#1', 20, NAVY_DEEP, prioBeaconG, { weight: 700 });
  REV(prioBeaconG, B + 0.12, 0, 20);

  drawLeaderCallout(stageG, B, 535, 570, 445, 425, 'Kesenjangan Diprioritaskan', 'Fokus Masalah Utama CRM', GOLD_ACCENT, B + 0.45, 'check');

  // 2. Three Physical Bridge Option Contours Launching Across the Chasm (x = 560..1365)
  // Trajectory 1 (Upper Arch — Timber Bridge Span, B + 2.20s)
  drawGlowingContour(
    stageG,
    B,
    'M 560 572 Q 960 365 1365 572',
    TEAL_LIGHT,
    B + 2.20,
    0.95,
    4.5
  );
  // Physical miniature timber arch ribs along Upper Trajectory
  const opt1Node = G({ transform: 'translate(960, 468)' }, stageG);
  R(-64, -22, 128, 44, '#18355E', 12, opt1Node, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  PA('M -48 12 Q 0 -22 48 12', 'none', opt1Node, { stroke: GOLD_ACCENT, 'stroke-width': 4.0 });
  REV(opt1Node, B + 2.55, 0, 14);
  drawLeaderCallout(stageG, B, 960, 446, 1045, 345, 'Opsi 1: Tambah Fitur', 'Peningkatan Solusi CRM', TEAL_LIGHT, B + 2.65, 'check');

  // Trajectory 2 (Middle Aqueduct — Connected Water Channel, B + 3.10s)
  drawGlowingContour(
    stageG,
    B,
    'M 560 645 Q 960 555 1365 645',
    GOLD_ACCENT,
    B + 3.10,
    0.95,
    4.5
  );
  const opt2Node = G({ transform: 'translate(960, 600)' }, stageG);
  R(-64, -20, 128, 40, '#1C3B64', 12, opt2Node, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  LN('M -42 0 L 42 0', TEAL_LIGHT, 5.0, opt2Node, { 'stroke-dasharray': '12 8' });
  REV(opt2Node, B + 3.40, 0, 14);
  drawLeaderCallout(stageG, B, 960, 600, 1110, 525, 'Opsi 2: Integrasi Sistem', 'Aliran Data Lintas Kanal', GOLD_ACCENT, B + 3.55, 'check');

  // Trajectory 3 (Lower River Ferry & Route — Workflow & Training, B + 3.95s)
  drawGlowingContour(
    stageG,
    B,
    'M 560 725 Q 960 705 1365 725',
    MINT_OK,
    B + 3.95,
    0.95,
    4.5
  );
  const opt3Node = G({ transform: 'translate(960, 715)' }, stageG);
  PA('M -58 -10 L 58 -10 L 42 18 L -42 18 Z', '#D99B52', opt3Node, { stroke: MINT_OK, 'stroke-width': 2.6 });
  REV(opt3Node, B + 4.20, 0, 14);
  drawLeaderCallout(stageG, B, 960, 715, 1085, 795, 'Opsi 3: Proses & Pelatihan', 'Tanpa Ubah Sistem Inti', MINT_OK, B + 4.35, 'check');

  drawWindArcs(stageG, B, 960, 585, 260, 95, GOLD_ACCENT, B + 2.25);

  // 3. CHARACTERS
  const nadia   = mkInsightChar(env.hero, 235, env.floorY, 0.86, 'nadia', 1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 395, env.floorY, 0.92, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 1545, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 5.65;

    animateActorWalkAndPose(
      nadia,
      null,
      t,
      B,
      [{ t: B, x: 235, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 2.20, dur: 0.85, pose: 'presentRight' },
        { t: B + 4.00, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 365, y: env.floorY, facing: 1 },
        { t: B + 2.10, x: 445, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.15, dur: 0.80, pose: 'pointRight' },
        { t: B + 3.50, dur: 0.85, pose: 'presentRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 1580, y: env.floorY, facing: -1 },
        { t: B + 3.20, x: 1485, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.60, dur: 0.85, pose: 'presentLeft' },
        { t: B + 4.30, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 05 · B03 (Slot 4: 60.0..75.0s | Video 00:24.87 – 00:34.01 · dur = 9.14s)
   - VO (lt = 0.08..9.02s):
     "Opsinya(0.08) bisa(0.58) berupa(0.88) penambahan(1.38) atau(1.94)
      peningkatan(2.26) fitur,(2.96-3.75) dan(4.42) integrasi(4.78) dengan(5.48)
      sistem(5.84) lain,(6.32-7.18)"
   - INTERACTIVE MOTIONFORMAT SCENE (like sb_L3_2.jpg tiles 2-4):
     Act 1 (Left-Center): A tall Timber River Crane lowers a new Golden-Oak Bridge Arch
     Rib onto the stone pier ("penambahan atau peningkatan fitur").
     Act 2 (Right-Center): Nadia turns a brass wheel that locks a Twin Stone Aqueduct
     Pipe connecting two water channels ("integrasi dengan sistem lain").
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'river_crossing', { B });

  const reflRaka  = addWaterReflection(env.bgMid, B, 375, env.waterY, GOLD_ACCENT, 0.88);
  const reflNadia = addWaterReflection(env.bgMid, B, 1520, env.waterY, TEAL_LIGHT, 0.86);

  const stageG = G({}, env.hero);

  // 1. ACT 1 (Left-Center x = 685): Timber River Crane Lowering a Modular Bridge Arch Span (B + 0.20s)
  const craneG = G({ transform: 'translate(685, 746)' }, stageG);
  // Stone river pier foundation
  PA('M -125 35 L -110 -45 L 110 -45 L 125 35 Z', '#233B62', craneG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  // Timber A-Frame Crane Mast & Boom on left side of pier
  PA('M -185 0 L -145 -320 L -115 -320 L -85 0 Z', '#7A4B26', craneG, { stroke: '#C88D54', 'stroke-width': 2.2 });
  PA('M -155 -310 L 65 -360 L 65 -338 L -155 -288 Z', '#A86E3B', craneG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  CI(-135, -305, 16, GOLD_ACCENT, craneG);
  // Lowering cable & Modular Golden-Oak Bridge Arch Rib
  const cableLn = LN('M 0 -342 L 0 -185', GOLD_ACCENT, 4.0, craneG, { 'stroke-dasharray': '8 5' });
  const archModuleG = G({ transform: 'translate(0, -185)' }, craneG);
  PA('M -98 35 Q 0 -45 98 35 L 98 58 Q 0 -18 -98 58 Z', '#D99B52', archModuleG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R(-88, 12, 176, 14, GOLD_ACCENT, 6, archModuleG);
  CI(0, -8, 12, MINT_OK, archModuleG, { stroke: WHITE, 'stroke-width': 2.2 });
  REV(craneG, B + 0.18, 0, 24);

  drawGlowingContour(
    stageG,
    B,
    'M 587 678 Q 685 598 783 678',
    GOLD_ACCENT,
    B + 1.35,
    0.95,
    4.2
  );
  drawWindArcs(stageG, B, 685, 625, 125, 48, GOLD_ACCENT, B + 1.35);
  drawLeaderCallout(stageG, B, 685, 615, 625, 455, 'Penambahan / Peningkatan Fitur', 'Pada Solusi CRM yang Ada', GOLD_ACCENT, B + 1.45, 'check');

  // 2. ACT 2 (Right-Center x = 1195): Twin Stone & Brass Water Aqueduct Integration (B + 4.42s)
  const pipeG = G({ transform: 'translate(1195, 746)' }, stageG);
  PA('M -135 35 L -115 -45 L 115 -45 L 135 35 Z', '#1E385E', pipeG, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  // Left Aqueduct Channel + Right Aqueduct Channel + Central Brass Valve Wheel
  R(-135, -145, 105, 36, '#173A60', 10, pipeG, { stroke: TEAL_LIGHT, 'stroke-width': 2.8 });
  R( 30,  -145, 105, 36, '#173A60', 10, pipeG, { stroke: MINT_OK, 'stroke-width': 2.8 });
  // Glowing water stream inside the joined aqueduct
  const waterFlowLine = LN('M -120 -127 L 120 -127', TEAL_LIGHT, 10.0, pipeG, {
    'stroke-linecap': 'round',
    'stroke-dasharray': '22 16',
    opacity: '0'
  });
  // Central Brass Integration Valve Wheel
  const valveWheelG = G({ transform: 'translate(0, -127)' }, pipeG);
  CI(0, 0, 38, '#102448', valveWheelG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5 });
  LN('M -34 0 L 34 0 M 0 -34 L 0 34', GOLD_ACCENT, 4.0, valveWheelG);
  CI(0, 0, 12, MINT_OK, valveWheelG, { stroke: WHITE, 'stroke-width': 2.2 });
  REV(pipeG, B + 4.40, 0, 24);

  drawGlowingContour(
    stageG,
    B,
    'M 1060 619 L 1330 619',
    TEAL_LIGHT,
    B + 4.55,
    0.90,
    4.5
  );
  drawWindArcs(stageG, B, 1195, 619, 135, 48, TEAL_LIGHT, B + 4.65);
  drawLeaderCallout(stageG, B, 1195, 580, 1235, 445, 'Integrasi Antar-Sistem', 'Data Mengalir Lintas Instrumen', TEAL_LIGHT, B + 4.80, 'check');

  // 3. CHARACTERS
  const raka  = mkInsightChar(env.hero, 355, env.floorY, 0.92, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 1560, env.floorY, 0.88, 'nadia', -1, { withTablet: true });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 7.25;

    // Crane lowers the bridge arch rib smoothly onto the pier at lt = 0.8..2.4s
    const dropU = easeOutCubic(clamp01((lt - 0.80) / 1.60));
    const archY = lerp(-185, -102, dropU);
    archModuleG.setAttribute('transform', 'translate(0,' + archY.toFixed(1) + ')');
    cableLn.setAttribute('d', 'M 0 -342 L 0 ' + (archY - 8).toFixed(1));

    // Aqueduct valve wheel turns & glowing water flows across at lt = 4.6..7.0s
    const valveU = easeInOutCubic(clamp01((lt - 4.55) / 1.50));
    valveWheelG.setAttribute('transform', 'translate(0, -127) rotate(' + (valveU * 180).toFixed(1) + ')');
    waterFlowLine.setAttribute('opacity', (valveU * 0.92).toFixed(2));
    waterFlowLine.setAttribute('stroke-dashoffset', (-t * 65).toFixed(1));

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 330, y: env.floorY, facing: 1 },
        { t: B + 1.80, x: 430, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.38, dur: 0.85, pose: 'pointRight' },
        { t: B + 4.45, dur: 0.85, pose: 'presentRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.00, x: 1585, y: env.floorY, facing: -1 },
        { t: B + 4.60, x: 1465, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 4.42, dur: 0.85, pose: 'presentLeft' },
        { t: B + 6.00, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:34.01 – 00:38.99 · dur = 4.99s)
   - VO (lt = 0.08..4.88s):
     "penyesuaian(0.08) alur(0.76) kerja,(1.08) atau(1.86) pelatihan(2.26)
      pengguna.(2.88-3.68)"
   - INTERACTIVE MOTIONFORMAT SCENE (like sb_L3_3.jpg tile 2 — rowing boat on river):
     Left-Center: Tangled river route buoys straighten into a direct glowing channel
     ("penyesuaian alur kerja").
     Right-Center: Raka & the Perajin crew row a handcrafted wooden ferry boat across
     the shimmering river ("pelatihan pengguna").
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'river_crossing', { B });

  const reflNadia = addWaterReflection(env.bgMid, B, 320, env.waterY, TEAL_LIGHT, 0.86);
  const reflBoat  = addWaterReflection(env.bgMid, B, 960, env.waterY + 12, GOLD_ACCENT, 1.35);

  const stageG = G({}, env.hero);

  // 1. LEFT-CENTER RIVER (x = 520..880, y = 710): 3 Floating Lantern Route Buoys Straightening the Waterway (B + 0.12s)
  const routeG = G({}, stageG);
  const buoyXs = [540, 690, 840];
  const buoys = buoyXs.map((bx, i) => {
    const bg = G({ transform: 'translate(' + bx + ', 735)' }, routeG);
    PA('M -26 12 L 26 12 L 18 26 L -18 26 Z', '#7A4B26', bg, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
    LN('M 0 12 L 0 -28', '#C88D54', 4.0, bg);
    CI(0, -34, 11, i === 1 ? GOLD_ACCENT : TEAL_LIGHT, bg, { stroke: WHITE, 'stroke-width': 2.0 });
    return bg;
  });
  REV(routeG, B + 0.12, 0, 18);

  drawGlowingContour(
    stageG,
    B,
    'M 465 735 L 865 735',
    TEAL_LIGHT,
    B + 0.25,
    0.85,
    4.2
  );
  drawLeaderCallout(stageG, B, 690, 700, 650, 520, 'Penyesuaian Proses Kerja', 'Alur Layanan Lebih Efisien', TEAL_LIGHT, B + 0.45, 'check');

  // 2. RIGHT-CENTER RIVER (x = 920 -> 1240, y = 756): Handcrafted Wooden River Boat with Crew Rowing (B + 1.85s)
  const boatWorldG = G({ 'data-self-tf': '1' }, env.hero);
  // Characters standing/rowing inside the boat (placed before hull rim so they sit inside the boat!)
  const rakaBoat  = mkInsightChar(boatWorldG, 0, 0, 0.82, 'raka', 1);
  const agentBoat = mkInsightChar(boatWorldG, -95, 0, 0.80, 'cs_agent', 1);
  // Handcrafted curved wooden boat hull (Motionformat sb_L3_3.jpg style)
  PA('M -185 -18 Q -150 38 0 38 Q 155 38 195 -24 Q 140 -8 0 -8 Q -140 -8 -185 -18 Z', '#C88D54', boatWorldG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0
  });
  PA('M -155 6 Q 0 26 162 4', 'none', boatWorldG, { stroke: '#6E4726', 'stroke-width': 3.0 });
  // Glowing prow lantern on the bow of the wooden boat
  LN('M 175 -20 L 192 -62', '#7A4B26', 4.5, boatWorldG);
  CI(192, -68, 12, GOLD_ACCENT, boatWorldG, { stroke: WHITE, 'stroke-width': 2.2 });
  // Wooden Oar Paddle pivoting in water
  const oarG = G({ transform: 'translate(-55, -8)' }, boatWorldG);
  LN('M -25 -32 L 48 42', '#FFE082', 5.0, oarG, { 'stroke-linecap': 'round' });
  PA('M 38 32 L 62 48 L 52 58 L 28 42 Z', TEAL_LIGHT, oarG);

  drawWindArcs(stageG, B, 1120, 705, 165, 45, MINT_OK, B + 2.00);
  drawLeaderCallout(stageG, B, 1145, 690, 1185, 510, 'Pelatihan Pengguna', 'Tanpa Mengubah Sistem Inti', MINT_OK, B + 2.25, 'check');

  // Nadia guiding from Left Pier & Kak Sari welcoming on Right Pier
  const nadia   = mkInsightChar(env.hero, 310, env.floorY, 0.88, 'nadia', 1, { withTablet: true });
  const kakSari = mkInsightChar(env.hero, 1590, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 3.85;

    // Buoys align from zig-zag to straight line at lt = 0.2..1.4s
    const alignU = easeInOutCubic(clamp01((lt - 0.15) / 1.15));
    const offsetYs = [-28, 32, -22];
    buoys.forEach((bEl, idx) => {
      const by = 735 + offsetYs[idx] * (1 - alignU) + Math.sin(t * 2.6 + idx) * 3.0;
      bEl.setAttribute('transform', 'translate(' + buoyXs[idx] + ',' + by.toFixed(1) + ')');
    });

    // Boat glides smoothly across the river from x = 940 to x = 1210
    const rowU = easeInOutCubic(clamp01((lt - 1.20) / 4.20));
    const boatX = lerp(940, 1210, rowU);
    const boatY = 758 + Math.sin(t * 3.0) * 3.5;
    boatWorldG.setAttribute('transform', 'translate(' + boatX.toFixed(1) + ',' + boatY.toFixed(1) + ')');
    reflBoat.setPos(boatX);

    // Rowing oar stroke rotation
    const oarAng = Math.sin(t * 4.2) * 24;
    oarG.setAttribute('transform', 'translate(-55, -8) rotate(' + oarAng.toFixed(1) + ')');

    animateLeadPresenter(
      rakaBoat,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.10, dur: 0.85, pose: 'pointRight' }
      ],
      speaking
    );
    animateLeadPresenter(
      agentBoat,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.25, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      nadia,
      reflNadia,
      t,
      B,
      [
        { t: B + 0.00, x: 280, y: env.floorY, facing: 1 },
        { t: B + 1.60, x: 375, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.90, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      kakSari,
      null,
      t,
      B,
      [{ t: B, x: 1590, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 2.30, dur: 0.85, pose: 'wave' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | Video 00:38.99 – 00:44.75 · dur = 5.76s)
   - VO (lt = 0.08..5.65s):
     "Misalnya,(0.08) kustomisasi(0.68) besar(1.42) mungkin(1.78) terlihat(2.14)
      ideal,(2.58) tapi(3.12) bisa(3.38) menambah(3.72) beban(4.18)
      pemeliharaan(4.52) dan(5.12) kompleksitas.(5.32-5.68)"
   - INTERACTIVE MOTIONFORMAT SCENE:
     In the center of the river rises an Over-Engineered Giant Iron-and-Stone
     Clockwork Bridge Tower ("kustomisasi besar mungkin terlihat ideal"). At 3.12s,
     the heavy interlocking gears jam, structural cracks trace in coral-red, and the
     bridge pier sags under its own maintenance weight!
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_complexity_risk', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'river_crossing', { B });

  const reflRaka  = addWaterReflection(env.bgMid, B, 385, env.waterY, TEAL_LIGHT, 0.88);
  const reflAgent = addWaterReflection(env.bgMid, B, 1520, env.waterY, CORAL_ALERT, 0.86);

  const stageG = G({}, env.hero);

  // 1. CENTER RIVER (x = 960, y = 746): Colossal Over-Engineered Clockwork Bridge Tower
  const towerWrap = G({ transform: 'translate(960, 746)' }, stageG);
  const towerBody = G({ 'data-self-tf': '1' }, towerWrap);

  // Heavy Stone Foundation Pier
  PA('M -210 38 L -185 -55 L 185 -55 L 210 38 Z', '#223556', towerBody, { stroke: '#5C7694', 'stroke-width': 2.6 });
  // Multi-tiered ornate fortress arches & scaffolding
  PA('M -165 -55 L -140 -265 L 140 -265 L 165 -55 Z', '#1B2D4E', towerBody, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  PA('M -95 -265 L -70 -375 L 70 -375 L 95 -265 Z', '#243B64', towerBody, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  // Ornate golden spire top ("terlihat ideal" at B + 0.68s)
  PA('M -35 -375 L 0 -445 L 35 -375 Z', GOLD_ACCENT, towerBody);

  // 3 Heavy Interlocking Iron Cogwheels inside the tower
  const gear1 = G({ transform: 'translate(-58, -165)' }, towerBody);
  CI(0, 0, 52, '#101E3C', gear1, { stroke: GOLD_ACCENT, 'stroke-width': 8, 'stroke-dasharray': '18 10' });
  CI(0, 0, 20, GOLD_ACCENT, gear1);

  const gear2 = G({ transform: 'translate(54, -145)' }, towerBody);
  CI(0, 0, 44, '#101E3C', gear2, { stroke: CORAL_ALERT, 'stroke-width': 7, 'stroke-dasharray': '15 9' });
  CI(0, 0, 16, CORAL_ALERT, gear2);

  const gear3 = G({ transform: 'translate(0, -295)' }, towerBody);
  CI(0, 0, 38, '#101E3C', gear3, { stroke: TEAL_LIGHT, 'stroke-width': 6, 'stroke-dasharray': '14 8' });
  CI(0, 0, 14, TEAL_LIGHT, gear3);

  // Heavy Iron Ball-and-Chain Counterweights hanging off the sides (appearing at B + 3.12s)
  const weightG = G({ opacity: '0' }, towerBody);
  LN('M -155 -220 L -195 -95', CORAL_ALERT, 4.0, weightG, { 'stroke-dasharray': '6 4' });
  CI(-195, -75, 28, '#2B192E', weightG, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  TX(-195, -69, 'BEBAN', 12, WHITE, weightG, { weight: 700 });
  LN('M 155 -220 L 195 -95', CORAL_ALERT, 4.0, weightG, { 'stroke-dasharray': '6 4' });
  CI(195, -75, 28, '#2B192E', weightG, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  TX(195, -69, 'RUMIT', 12, WHITE, weightG, { weight: 700 });

  REV(towerWrap, B + 0.18, 0, 28);

  // Act 1 Callout (B + 0.68s): "kustomisasi besar mungkin terlihat ideal"
  drawGlowingContour(
    stageG,
    B,
    'M 795 691 L 820 481 L 890 371 L 960 301 L 1030 371 L 1100 481 L 1125 691',
    GOLD_ACCENT,
    B + 0.45,
    0.95,
    4.0
  );
  drawLeaderCallout(stageG, B, 890, 410, 685, 360, 'Kustomisasi Sistem Besar', 'Terlihat Ideal di Awal', GOLD_ACCENT, B + 0.72, '');

  // Act 2 Callout & Structural Stress Cracks (B + 3.12s): "tapi bisa menambah beban pemeliharaan dan kompleksitas"
  drawGlowingContour(
    stageG,
    B,
    'M 845 685 L 885 615 L 860 565 L 915 510 M 1075 685 L 1035 610 L 1065 555 L 1015 495',
    CORAL_ALERT,
    B + 3.15,
    0.85,
    4.5
  );
  drawWindArcs(stageG, B, 960, 560, 210, 75, CORAL_ALERT, B + 3.20);
  drawLeaderCallout(stageG, B, 1085, 555, 1265, 435, 'Risiko Kompleksitas Tinggi', 'Beban Pemeliharaan Masa Depan', CORAL_ALERT, B + 3.35, 'cross');

  // 2. CHARACTERS ON PIERS
  const nadia = mkInsightChar(env.hero, 230, env.floorY, 0.86, 'nadia', 1, { withTablet: true });
  const raka  = mkInsightChar(env.hero, 385, env.floorY, 0.92, 'raka', 1);
  const agent = mkInsightChar(env.hero, 1535, env.floorY, 0.88, 'cs_agent', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 5.65;

    // Before 3.12s gears spin smoothly; after 3.12s they strain/stutter and the tower tilts slightly under weight!
    const strainU = easeInOutCubic(clamp01((lt - 3.12) / 0.85));
    const rot1 = lt < 3.12 ? lt * 55 : 3.12 * 55 + Math.sin(t * 14) * 4.5;
    const rot2 = lt < 3.12 ? -lt * 65 : -3.12 * 65 - Math.sin(t * 14) * 4.5;
    gear1.setAttribute('transform', 'translate(-58, -165) rotate(' + rot1.toFixed(1) + ')');
    gear2.setAttribute('transform', 'translate(54, -145) rotate(' + rot2.toFixed(1) + ')');
    gear3.setAttribute('transform', 'translate(0, -295) rotate(' + (rot1 * 0.8).toFixed(1) + ')');

    weightG.setAttribute('opacity', strainU.toFixed(2));
    const sinkY = strainU * 12;
    const tiltDeg = strainU * 2.4;
    towerBody.setAttribute('transform', 'translate(0,' + sinkY.toFixed(1) + ') rotate(' + tiltDeg.toFixed(2) + ')');

    animateActorWalkAndPose(
      nadia,
      null,
      t,
      B,
      [{ t: B, x: 230, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 3.15, dur: 0.85, pose: 'pointRight' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 365, y: env.floorY, facing: 1 },
        { t: B + 2.20, x: 430, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.12, dur: 0.85, pose: 'shrugQuestion' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      agent,
      reflAgent,
      t,
      B,
      [
        { t: B + 0.00, x: 1560, y: env.floorY, facing: -1 },
        { t: B + 3.30, x: 1480, y: env.floorY, facing: -1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 3.20, dur: 0.85, pose: 'shrugQuestion' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 08 · B06 (Slot 7: 105.0..120.0s | Video 00:44.75 – 00:56.80 · dur = 12.05s)
   - VO (lt = 0.08..11.95s):
     "Sementara(0.08) penyesuaian(0.68) alur(1.36) kerja(1.68) yang(2.02)
      lebih(2.26) sederhana(2.62) bisa(3.52) jadi(3.84) jauh(4.22) lebih(4.56)
      cepat(4.92) diterapkan(5.38) dan(6.32) tetap(6.68) efektif(7.12)
      menjawab(7.78) masalah(8.34) utama.(8.84-9.62)"
   - INTERACTIVE MOTIONFORMAT SCENE:
     Side-by-side in the river valley:
     Left Half: A Streamlined Timber Arch Footbridge snaps into place in 3 clean spans,
     and Kak Sari walks across it smoothly ("lebih cepat diterapkan & efektif").
     Right Half: The Over-Customized Iron Gear Tower remains bogged down in scaffolding.
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b06_proportional_workflow_vs_customization_split', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'river_crossing', { B });

  const reflRaka = addWaterReflection(env.bgMid, B, 285, env.waterY, TEAL_LIGHT, 0.86);
  const reflSari = addWaterReflection(env.bgMid, B, 650, env.waterY, MINT_OK, 0.88);

  const stageG = G({}, env.hero);

  // 1. LEFT-CENTER RIVER (x = 460..980, y = 746): Streamlined Modular Timber Footbridge
  const fastBridgeG = G({}, stageG);
  // Central support pier at x = 720
  PA('M 675 782 L 690 695 L 750 695 L 765 782 Z', '#234268', fastBridgeG, { stroke: MINT_OK, 'stroke-width': 2.4 });
  // Smooth arched timber deck spanning x = 455..985
  PA('M 455 742 Q 720 665 985 742 L 985 758 Q 720 682 455 758 Z', '#D99B52', fastBridgeG, {
    stroke: MINT_OK,
    'stroke-width': 3.0
  });
  // Clean wooden handrails & warm guiding lanterns
  PA('M 470 702 Q 720 628 970 702', 'none', fastBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  [540, 720, 900].forEach((lx) => {
    const ly = lx === 720 ? 664 : 684;
    LN('M ' + lx + ' ' + (ly + 38) + ' L ' + lx + ' ' + ly, '#7A4B26', 4.0, fastBridgeG);
    CI(lx, ly - 6, 10, MINT_OK, fastBridgeG, { stroke: WHITE, 'stroke-width': 2.0 });
  });
  // Central stone landing pier at x = 985
  PA('M 945 782 L 955 732 L 1035 732 L 1045 782 Z', '#25426B', fastBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  REV(fastBridgeG, B + 0.25, 0, 24);

  drawGlowingContour(
    stageG,
    B,
    'M 455 742 Q 720 665 985 742',
    MINT_OK,
    B + 0.40,
    1.10,
    4.5
  );
  drawWindArcs(stageG, B, 720, 680, 195, 52, MINT_OK, B + 0.80);
  drawLeaderCallout(stageG, B, 640, 685, 560, 485, 'Proses Kerja & Pelatihan', 'Opsi Lebih Proporsional', TEAL_LIGHT, B + 0.75, 'check');
  drawLeaderCallout(stageG, B, 845, 695, 865, 545, 'Cepat Diterapkan & Efektif', 'Untuk Gap Non-Fungsional', MINT_OK, B + 3.60, 'check');

  // 2. RIGHT RIVER (x = 1295, y = 746): Bogged-Down Over-Customized Tower in Scaffolding (Contrast)
  const slowTowerG = G({ transform: 'translate(1295, 746)' }, stageG);
  PA('M -115 36 L -95 -195 L 95 -195 L 115 36 Z', '#1D2C4B', slowTowerG, { stroke: CORAL_ALERT, 'stroke-width': 2.5 });
  // Criss-cross bamboo/iron scaffolding still unfinished
  LN('M -125 20 L 125 -180 M -125 -180 L 125 20 M -130 -80 L 130 -80', '#8B5A32', 3.5, slowTowerG);
  CI(-32, -110, 34, '#101E3C', slowTowerG, { stroke: CORAL_ALERT, 'stroke-width': 6, 'stroke-dasharray': '14 8' });
  CI( 38, -95,  28, '#101E3C', slowTowerG, { stroke: GOLD_ACCENT, 'stroke-width': 5, 'stroke-dasharray': '12 7' });
  REV(slowTowerG, B + 1.40, 0, 24);

  drawLeaderCallout(stageG, B, 1295, 555, 1345, 415, 'Kustomisasi Sistem Berlebih', 'Tidak Proporsional & Rumit', CORAL_ALERT, B + 4.80, 'cross');

  // 3. CHARACTERS: Kak Sari physically walks across the streamlined timber bridge (x = 435 -> 975)!
  const nadia   = mkInsightChar(env.hero, 175, env.floorY, 0.85, 'nadia', 1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 305, env.floorY, 0.90, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 435, env.floorY, 0.88, 'customer_f', 1);
  const agent   = mkInsightChar(env.hero, 1565, env.floorY, 0.86, 'cs_agent', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 9.70;

    // Calculate Kak Sari's arch height as she walks across the curved bridge (x = 455..975)
    const walkU = easeInOutCubic(clamp01((lt - 1.50) / 5.60));
    const sariX = lerp(455, 975, walkU);
    const archLift = Math.sin(walkU * Math.PI) * 38;
    const sariY = env.floorY - 6 - archLift;

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [
        { t: B + 0.00, x: 455, y: env.floorY - 6, facing: 1 },
        { t: B + 1.50, x: 455, y: env.floorY - 6, facing: 1 },
        { t: B + 4.30, x: 720, y: env.floorY - 44, facing: 1 },
        { t: B + 7.10, x: 975, y: env.floorY - 10, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 3.80, dur: 0.85, pose: 'presentRight' },
        { t: B + 7.20, dur: 0.85, pose: 'celebrateRaise' }
      ],
      false
    );
    // Keep Kak Sari locked on the curved arch surface
    if (lt >= 1.50 && lt <= 7.10) {
      const bob = -Math.abs(Math.sin(t * 7.5)) * 6.5 * Math.sin(walkU * Math.PI);
      const sariTarget = kakSari.place || (kakSari.root && kakSari.root.el) || kakSari.root;
      if (sariTarget && typeof sariTarget.setAttribute === 'function') {
        sariTarget.setAttribute('transform', 'translate(' + sariX.toFixed(1) + ',' + (sariY + bob).toFixed(1) + ') scale(0.88, 0.88)');
      }
      if (kakSari.floorShadow) {
        kakSari.floorShadow.setAttribute('cx', sariX.toFixed(1));
        kakSari.floorShadow.setAttribute('cy', (sariY + 7).toFixed(1));
      }
    }

    animateActorWalkAndPose(
      nadia,
      null,
      t,
      B,
      [{ t: B, x: 175, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 3.50, dur: 0.85, pose: 'presentRight' },
        { t: B + 7.10, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [{ t: B, x: 305, y: env.floorY, facing: 1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.52, dur: 0.85, pose: 'pointRight' },
        { t: B + 6.68, dur: 0.85, pose: 'presentRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      agent,
      null,
      t,
      B,
      [{ t: B, x: 1565, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'shrugQuestion' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 09 · TH03 (Slot 8: 120.0..135.0s | Video 00:56.80 – 01:03.13 · dur = 6.33s)
   - VO (lt = 0.08..6.22s):
     "Karena(0.08) itu,(0.44) setiap(1.04) opsi(1.52) yang(1.82) kita(2.04)
      susun(2.38) harus(3.02) dinilai(3.42) kelayakannya(4.12) terlebih(4.88)
      dahulu.(5.32-5.95)"
   - INTERACTIVE MOTIONFORMAT SCENE:
     On the Terraced Valley Causeway stands the Grand Stone & Brass Weighbridge
     Gate ("Gerbang Uji Kelayakan"). Raka & Nadia place the bridge blueprint onto
     the physical Balance Scale Pedestal; as the scale levels in green, the heavy
     timber portcullis gate rises to open the valley path!
============================================================================ */
{
  const B = 120.0;
  const s = createStage('th03_feasibility_assessment_gate_ots', B, B + 14.8, 'dark');
  const env = buildMotionformatWorld(s, 'terraced_valley', { B });

  const reflRaka = addWaterReflection(env.bgMid, B, 520, env.waterY, GOLD_ACCENT, 0.88);
  const reflSari = addWaterReflection(env.bgMid, B, 1540, env.waterY, MINT_OK, 0.86);

  const stageG = G({}, env.hero);

  // 1. LEFT-CENTER (x = 735, y = 748): Physical Brass & Timber Balance Weigh-Scale Pedestal
  const scalePedG = G({ transform: 'translate(735, 748)' }, stageG);
  PA('M -44 0 L -32 -125 L 32 -125 L 44 0 Z', '#243E66', scalePedG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  LN('M 0 -125 L 0 -215', GOLD_ACCENT, 7.0, scalePedG);
  const beamG = G({ transform: 'translate(0, -205)' }, scalePedG);
  R(-95, -5, 190, 10, GOLD_ACCENT, 5, beamG);
  // Left pan (Blueprint Scroll) & Right pan (Counterweight Stone)
  LN('M -78 5 L -92 48 M -78 5 L -64 48', TEAL_LIGHT, 2.5, beamG);
  PA('M -105 48 L -51 48 L -60 62 L -96 62 Z', TEAL_LIGHT, beamG);
  LN('M 78 5 L 64 48 M 78 5 L 92 48', MINT_OK, 2.5, beamG);
  PA('M 51 48 L 105 48 L 96 62 L 60 62 Z', MINT_OK, beamG);
  CI(0, 0, 12, WHITE, beamG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  REV(scalePedG, B + 0.18, 0, 22);

  drawLeaderCallout(stageG, B, 735, 540, 635, 405, 'Dinilai Kelayakannya Dulu', 'Evaluasi Setiap Opsi Solusi', GOLD_ACCENT, B + 0.65, 'check');

  // 2. RIGHT-CENTER (x = 1135, y = 748): Carved Stone Archway & Lifting Timber Portcullis Gate
  const gateArchG = G({ transform: 'translate(1135, 748)' }, stageG);
  // Left & Right Stone Gate Towers
  R(-165, -310, 62, 310, '#223A60', 8, gateArchG, { stroke: '#5C7A9E', 'stroke-width': 2.6 });
  R( 103, -310, 62, 310, '#223A60', 8, gateArchG, { stroke: '#5C7A9E', 'stroke-width': 2.6 });
  // Overhead Stone Arch Lintels
  PA('M -180 -310 Q 0 -395 180 -310 L 165 -265 Q 0 -335 -165 -265 Z', '#2C4A78', gateArchG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0
  });
  // Lifting Timber Portcullis Gate Grate inside the archway
  const portcullisG = G({ transform: 'translate(0, -10)' }, gateArchG);
  R(-98, -245, 196, 235, 'rgba(20, 38, 72, 0.55)', 6, portcullisG, { stroke: '#D99B52', 'stroke-width': 3.5 });
  [-60, -20, 20, 60].forEach((gx) => LN('M ' + gx + ' -245 L ' + gx + ' -10', '#D99B52', 4.5, portcullisG));
  [-195, -135, -75].forEach((gy) => LN('M -98 ' + gy + ' L 98 ' + gy, '#D99B52', 4.5, portcullisG));
  // Glowing lantern crown on top of the gate
  CI(0, -342, 22, MINT_OK, gateArchG, { stroke: WHITE, 'stroke-width': 3.0 });
  REV(gateArchG, B + 1.05, 0, 26);

  drawGlowingContour(
    stageG,
    B,
    'M 955 438 Q 1135 353 1315 438',
    MINT_OK,
    B + 2.85,
    0.95,
    4.5
  );
  drawWindArcs(stageG, B, 1135, 585, 155, 55, MINT_OK, B + 3.10);
  drawLeaderCallout(stageG, B, 1135, 405, 1225, 295, 'Saringan Rekomendasi Akhir', 'Layak Sebelum Diajukan', MINT_OK, B + 3.30, 'check');

  // 3. CHARACTERS
  const nadia   = mkInsightChar(env.hero, 260, env.floorY, 0.86, 'nadia', 1, { withTablet: true });
  const raka    = mkInsightChar(env.hero, 430, env.floorY, 0.92, 'raka', 1);
  const kakSari = mkInsightChar(env.hero, 1545, env.floorY, 0.90, 'customer_f', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.08 && lt <= 6.00;

    // Balance beam tips then locks level at lt = 1.5..3.2s
    const balW = clamp01((lt - 0.80) / 2.40);
    const tilt = Math.sin(balW * Math.PI * 2.5) * 14 * (1 - easeOutCubic(balW));
    beamG.setAttribute('transform', 'translate(0, -205) rotate(' + tilt.toFixed(2) + ')');

    // Portcullis gate rises smoothly at lt = 3.0..4.8s once feasibility is weighed!
    const liftU = easeInOutCubic(clamp01((lt - 3.00) / 1.75));
    portcullisG.setAttribute('transform', 'translate(0,' + (-10 - liftU * 165).toFixed(1) + ')');

    animateActorWalkAndPose(
      nadia,
      null,
      t,
      B,
      [
        { t: B + 0.00, x: 245, y: env.floorY, facing: 1 },
        { t: B + 2.20, x: 355, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'tabletStudy' },
        { t: B + 1.50, dur: 0.85, pose: 'presentRight' },
        { t: B + 3.40, dur: 0.85, pose: 'nodApprove' }
      ],
      false
    );

    animateActorWalkAndPose(
      raka,
      reflRaka,
      t,
      B,
      [
        { t: B + 0.00, x: 410, y: env.floorY, facing: 1 },
        { t: B + 2.30, x: 545, y: env.floorY, facing: 1 }
      ],
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.52, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.42, dur: 0.85, pose: 'presentRight' }
      ],
      speaking
    );

    animateActorWalkAndPose(
      kakSari,
      reflSari,
      t,
      B,
      [{ t: B, x: 1545, y: env.floorY, facing: -1 }],
      [
        { t: B + 0.00, dur: 0.00, pose: 'idle' },
        { t: B + 3.50, dur: 0.85, pose: 'presentLeft' }
      ],
      false
    );
  });
}
