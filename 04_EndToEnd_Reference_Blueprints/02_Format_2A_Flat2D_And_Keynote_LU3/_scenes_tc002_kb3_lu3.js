/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   100% FULL ANIMASI STORYTELLING (18 BLOCKS B01..B18 · 1:1 REAL-TIME SLOTS 0..17)
   LEMO-OPUSCAR BESPOKE VISUAL WORLD: `white-model` × `halftone-dossier`
   (Studio Maket Arsitektur, Jembatan Penyelarasan Lintas Fungsi & Ruang Sidang Dossier)
   - 0% Stroke on characters & text cards (`stroke: none`), 0% Overlap (`y < 845` safe zone)
   - Rule 6 Physical 1-Page Executive Proposal Handover (above palm + gripping fingers) in `B13`
   - Contextual `manpu` discipline (`?` ONLY in `B05` when questioning disguised solutions; `null` on solution/evaluation/outro)
   - 4 Principles of `camNull` Linear Spatial + `easeInOutCubic` Temporal (`<= 3` keyframes/scene, `0%` shake)
============================================================================ */

function addOfficeMetaphorContour(parent, pathD, col = TEAL_LIGHT, t0 = 0, dur = 0.85, sw = 4.5) {
  const g = G({ 'data-self-tf': '1' }, parent);
  const p = PA(pathD, 'none', g, {
    stroke: col,
    'stroke-width': sw,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  ANIM((t) => {
    const u = easeInOutCubic(clamp01((t - t0) / Math.max(0.15, dur)));
    p.setAttribute('stroke-dashoffset', (1 - u).toFixed(3));
    p.setAttribute('opacity', u > 0.01 ? '0.92' : '0');
  });
  return g;
}

// Rule 6 Physical Hardcover "USULAN 1 HALAMAN" Executive Dossier with Bezel-Gripping Fingers
function drawHandoverProposalDossier(parent, x, y, titleTop, rows, checkTime) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')', 'data-self-tf': '1' }, parent);
  const cardG = G({ 'data-self-tf': '1' }, wrap);

  R(-72, -84, 144, 174, 'rgba(10, 22, 54, 0.22)', 14, cardG, { transform: 'translate(4, 7)' });
  R(-72, -88, 144, 174, '#14254E', 14, cardG);
  R(-72, -88, 20, 174, GOLD_ACCENT, 10, cardG);
  R(-46, -76, 106, 150, '#FFFFFF', 9, cardG);
  R(-38, -66, 90, 22, '#2796A3', 5, cardG);
  TX(7, -51, titleTop, 9.2, WHITE, cardG, { weight: 600, 'letter-spacing': '0.04em' });

  const rowCols = [CORAL_ALERT, '#152754', '#2796A3', GOLD_ACCENT, MINT_OK, '#152754', '#2796A3', MINT_OK];
  for (let i = 0; i < Math.min(8, rows || 8); i++) {
    R(-38, -36 + i * 11, i % 2 === 0 ? 80 : 66, 5.2, rowCols[i % rowCols.length], 2.6, cardG);
  }
  CI(7, 54, 12, '#EFF7FB', cardG);
  PA('M 2 54 L 6 58 L 13 49', 'none', cardG, { stroke: MINT_OK, 'stroke-width': 3.2, 'stroke-linecap': 'round' });

  if (checkTime > 0) {
    drawAnimCheck(cardG, 62, -78, checkTime, 16, WHITE, MINT_OK);
  }

  // Left-bezel wrapping thumb & fingertips (Raka holding dossier above palm)
  const leftGrip = G({ 'data-self-tf': '1' }, cardG);
  PA('M -78 -6 C -64 -12 -58 -4 -60 10 C -62 18 -72 20 -78 12 Z', '#F6C9A8', leftGrip);
  [-28, -17, 20, 30].forEach((fy) => {
    R(-77, fy, 11, 6.5, '#F6C9A8', 3.2, leftGrip);
  });

  // Right-bezel receiving thumb & fingertips (Nadia gripping dossier edge)
  const rightGrip = G({ opacity: '0', 'data-self-tf': '1' }, cardG);
  PA('M 78 -6 C 64 -12 58 -4 60 10 C 62 18 72 20 78 12 Z', '#F6C9A8', rightGrip);
  [-28, -17, 20, 30].forEach((fy) => {
    R(66, fy, 11, 6.5, '#F6C9A8', 3.2, rightGrip);
  });

  return { wrap, cardG, leftGrip, rightGrip };
}

/* ============================================================================
   BESPOKE LEMO-OPUSCAR WORLD BUILDER FOR KB3 LU3:
   `white-model` × `halftone-dossier`
   (Studio Maket Arsitektur Putih Bersih, Jembatan Lintas Unit & Ruang Dossier Eksekutif)
============================================================================ */
function buildArchitecturalDossierWorld(stage, preset = 'architect_model_studio') {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);

  const drawArchitecturalStudioFloor = (topCol, mainCol, deepCol, lineCol, trimCol) => {
    R(-560, 790, 3040, 12, trimCol, 0, floorG);
    R(-560, 798, 3040, 34, topCol, 0, floorG);
    R(-560, 828, 3040, 360, mainCol, 0, floorG);
    R(-560, 960, 3040, 230, deepCol, 0, floorG);
    for (let i = -3; i <= 11; i++) {
      const xTop = i * 210;
      const xBot = 960 + (xTop - 960) * 1.48;
      LN('M ' + xTop.toFixed(0) + ' 798 L ' + xBot.toFixed(0) + ' 1160', lineCol, 2, floorG, { opacity: '0.26' });
    }
  };

  const drawHalftoneCornerDots = (col) => {
    [[140, 130], [1780, 130]].forEach(([bx, by]) => {
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          CI(bx + c * 22 - 33, by + r * 22 - 22, 3.5, col, bgMid, { opacity: '0.32' });
        }
      }
    });
  };

  if (preset === 'architect_model_studio') {
    // Architectural White Scale-Model Studio (`white-model` aesthetic)
    R(-560, -360, 3040, 1220, '#F5F7FA', 0, bgFar);
    R(160, 85, 1600, 705, '#EAEEF5', 22, bgMid);
    // White architectural louver fins
    for (let i = 0; i < 11; i++) {
      R(210 + i * 145, 95, 22, 685, '#FFFFFF', 6, bgMid);
    }
    // Scale-model pedestal table silhouette in background
    R(680, 620, 560, 24, '#D5DFEC', 8, bgMid);
    R(740, 644, 440, 146, '#E2E9F2', 0, bgMid);
    drawHalftoneCornerDots('#2796A3');
    drawArchitecturalStudioFloor('#DDE4EE', '#C7D2E0', '#B0BECE', '#94A6BC', '#FFFFFF');

  } else if (preset === 'cross_unit_bridge') {
    // Cross-Unit Alignment Bridge Hall (Sales - Operations - Finance)
    R(-560, -360, 3040, 1220, '#EEF5FA', 0, bgFar);
    R(140, 105, 1640, 685, '#DFECF5', 24, bgMid);
    // Architectural arch bridge span across the 3 units
    PA('M 260 680 Q 960 280 1660 680 L 1660 725 Q 960 335 260 725 Z', '#C5DDEA', bgMid);
    [480, 960, 1440].forEach((px) => {
      R(px - 28, 490, 56, 295, '#D2E4F0', 8, bgMid);
    });
    drawHalftoneCornerDots('#2796A3');
    drawArchitecturalStudioFloor('#D0DEE8', '#B8CBD9', '#9FB5C7', '#839CB0', '#EAF2F8');

  } else if (preset === 'requirement_builder') {
    // 5-Element Blueprint & Spec Drafting Room
    R(-560, -360, 3040, 1220, '#EDF3FB', 0, bgFar);
    R(200, 105, 1520, 650, '#DCE7F5', 24, bgMid);
    for (let gx = 280; gx <= 1640; gx += 136) {
      LN('M ' + gx + ' 125 L ' + gx + ' 735', '#C2D5EC', 1.5, bgMid, { opacity: '0.55' });
    }
    for (let gy = 185; gy <= 685; gy += 100) {
      LN('M 220 ' + gy + ' L 1700 ' + gy, '#C2D5EC', 1.5, bgMid, { opacity: '0.55' });
    }
    drawHalftoneCornerDots('#152754');
    drawArchitecturalStudioFloor('#CEDAE8', '#B6C6D8', '#9CB0C6', '#7F96B0', '#E8F0F8');

  } else if (preset === 'milestone_track') {
    // 4-Stage Shared Target & Milestone Atrium
    R(-560, -360, 3040, 1220, '#F4F8FB', 0, bgFar);
    [320, 740, 1180, 1600].forEach((cx) => {
      R(cx - 45, 110, 90, 680, '#E1ECF4', 10, bgMid);
    });
    R(220, 440, 1480, 16, '#C8DCEB', 8, bgMid);
    drawArchitecturalStudioFloor('#D8E2EC', '#C0CEDC', '#A6B7C8', '#8A9EB2', '#FFFFFF');

  } else if (preset === 'balance_beam_hall') {
    // 5-Scale Executive Balance Beam Hall
    R(-560, -360, 3040, 1220, '#F7F3EB', 0, bgFar);
    CI(960, 430, 290, '#EFE6D5', bgMid);
    CI(960, 430, 210, '#F9F6F0', bgMid);
    R(936, 260, 48, 530, '#DFD2BC', 10, bgMid);
    drawHalftoneCornerDots('#D89B2B');
    drawArchitecturalStudioFloor('#DFD5C5', '#C8BBA7', '#B0A18B', '#92836D', '#F5EFE4');

  } else if (preset === 'pilot_gate_arena') {
    // 2-City 6-Week Pilot Testing Arena
    R(-560, -360, 3040, 1220, '#ECF6F8', 0, bgFar);
    R(220, 120, 680, 640, '#DAEBF0', 22, bgMid);
    R(1020, 120, 680, 640, '#DAEBF0', 22, bgMid);
    drawHalftoneCornerDots('#2796A3');
    drawArchitecturalStudioFloor('#CFE0E6', '#B6CCD4', '#9CB6C0', '#7E9AA6', '#EBF5F8');

  } else if (preset === 'executive_dossier_hall' || preset === 'review_cadence_chamber') {
    // Halftone Dossier Executive Proposal Hall
    R(-560, -360, 3040, 1220, '#F2EFE9', 0, bgFar);
    [180, 680, 1240, 1740].forEach((px) => {
      R(px - 36, 90, 72, 700, '#DFD8CC', 8, bgMid);
    });
    R(310, 145, 1300, 560, '#E8E2D6', 20, bgMid);
    drawHalftoneCornerDots('#14254E');
    drawArchitecturalStudioFloor('#D6CFC2', '#BFB6A6', '#A69C8B', '#8A806F', '#FAF7F2');

  } else if (preset === 'habits_boardroom_ots') {
    // Executive Boardroom for OTS Habits Review
    R(-560, -360, 3040, 1220, '#F3E7D5', 0, bgFar);
    [130, 620, 1280, 1770].forEach((cx) => {
      R(cx - 42, 95, 84, 695, '#C29363', 6, bgMid);
    });
    [220, 710, 1370].forEach((wx, idx) => {
      const ww = idx === 1 ? 520 : 350;
      R(wx, 185, ww, 515, '#E4F2F7', 14, bgMid);
    });
    drawArchitecturalStudioFloor('#3A4F74', '#283B5C', '#1D2C47', '#566E96', '#D8B48A');

  } else {
    // Sunlit White-Model Courtyard Plaza (for B18 Outro)
    R(-560, -360, 3040, 1220, '#E8F5FC', 0, bgFar);
    CI(960, 380, 340, 'rgba(255, 245, 205, 0.45)', bgMid);
    [[240, 755, '#5FB382'], [540, 765, '#7EC699'], [1400, 760, '#E6B658'], [1690, 755, '#55A876']].forEach(([tx, ty, tc]) => {
      R(tx - 8, ty - 60, 16, 65, '#7A563C', 5, bgMid);
      CI(tx, ty - 95, 52, tc, bgMid);
    });
    drawArchitecturalStudioFloor('#D6CEC2', '#B7ADA0', '#9E9487', '#7F766A', '#EAE3D8');
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

/* ============================================================================
   SCENE B01 (Slot 0: 0.0..15.0s) — ARCHITECTURAL SCALE-MODEL STUDIO (`architect_model_studio`)
   VO: "Gambar rumah yang indah belum bisa dibangun sebelum ada denah, ukuran,
        dan anggaran. Di video ini, kita membahas enam langkah mengubah peluang
        prioritas menjadi kebutuhan yang terukur dan dirangkum dalam satu halaman."
============================================================================ */
{
  const B = 0.0;
  const s = createStage('b01_architect_scale_model_blueprint_budget', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'architect_model_studio');

  const raka = mkInsightChar(env.hero, 235, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1675, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Left Station (`x = 640, y = 460`): Gambar Rumah Indah (`B + 0.40s`)
  const sketchSt = drawPedestalOrbitalStation(env.hero, 640, 460, 88, CORAL_ALERT, '', 'Gambar Rumah Indah', 'Belum Bisa Langsung Dibangun', B + 0.40, false);
  PA('M -38 10 L 0 -28 L 38 10 L 28 10 L 28 36 L -28 36 L -28 10 Z', '#14244E', sketchSt);
  R(-10, 12, 20, 24, GOLD_ACCENT, 3, sketchSt);

  // Connector Arrow (`B + 2.60s`)
  addOfficeMetaphorContour(env.hero, 'M 770 390 L 1090 390', TEAL_LIGHT, B + 2.60, 0.70, 5.0);

  // Right Station (`x = 1245, y = 450`): Denah, Ukuran & Anggaran -> 6 Langkah 1 Halaman (`B + 3.10s`)
  const planWrap = G({ transform: 'translate(1245, 450)' }, env.hero);
  const planRev = REV(planWrap, B + 3.10, 14, 12);
  const planFloat = G({ 'data-self-tf': '1' }, planRev);
  R(-210, -150, 420, 300, '#14244E', 22, planFloat, { filter: 'url(#cardShadow)' });
  R(-175, -118, 350, 130, '#1E366E', 14, planFloat);
  // White architectural model + blueprint grid inside card
  R(-145, -96, 120, 86, '#2796A3', 8, planFloat);
  R(-130, -82, 90, 58, '#FFFFFF', 4, planFloat);
  R(-5, -96, 155, 24, GOLD_ACCENT, 6, planFloat);
  TX(72, -80, 'DENAH & UKURAN', 11.0, '#121E3E', planFloat, { weight: 600 });
  R(-5, -62, 155, 24, MINT_OK, 6, planFloat);
  TX(72, -46, 'ANGGARAN JELAS', 11.0, '#121E3E', planFloat, { weight: 600 });
  R(-5, -28, 155, 24, WHITE, 6, planFloat);
  TX(72, -12, 'USULAN 1 HALAMAN', 11.0, '#121E3E', planFloat, { weight: 600 });
  TX(0, 56, 'Denah, Ukuran & Anggaran', 18.5, WHITE, planFloat, { weight: 600 });
  TX(0, 88, '6 Langkah Kebutuhan Terukur (1 Halaman)', 14.0, TEAL_LIGHT, planFloat, { weight: 400 });
  drawAnimCheck(planFloat, 178, -118, B + 7.20, 17, WHITE, MINT_OK);

  drawEditorialRibbon(env.hero, 960, 185, 510, 58, '06', '6 Langkah Merancang Kebutuhan Terukur', 'Dari Peluang Prioritas ke Usulan 1 Halaman', GOLD_ACCENT, B + 6.40, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    planFloat.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.2) * 2.5).toFixed(1) + ')');
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.10, dur: 0.75, pose: 'pointRight' },
        { t: B + 6.40, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 13.80);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 3.40, dur: 0.80, pose: 'presentLeft' },
      { t: B + 7.20, dur: 0.80, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B02 (Slot 1: 15.0..30.0s) — NUSANET TOP 2 PRIORITIES (`cross_unit_bridge`)
   VO: "Kita lanjutkan kasus Raka di NusaNet, sebuah perusahaan layanan internet
        fiktif. Perbaikan alur aktivasi dan pelatihan petugas menempati urutan teratas."
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b02_nusanet_top_two_priorities_recap', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'cross_unit_bridge');

  const raka = mkInsightChar(env.hero, 240, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1020, 185, 500, 56, '01', 'Kasus Raka di NusaNet', '2 Peluang Prioritas Teratas Siap Dirancang', TEAL_LIGHT, B + 0.35, true);

  drawPedestalOrbitalStation(env.hero, 740, 465, 92, MINT_OK, '', '#1 Perbaikan Alur Aktivasi', 'Pangkas Serah Terima & Verifikasi Awal', B + 3.20, true, 'check');
  drawPedestalOrbitalStation(env.hero, 1280, 465, 92, GOLD_ACCENT, '', '#2 Pelatihan Petugas', 'Tutup Gap Kompetensi Lapangan', B + 6.10, false, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.20, dur: 0.75, pose: 'pointRight' },
        { t: B + 6.10, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 10.80);
  });
}

/* ============================================================================
   SCENE B03 (Slot 2: 30.0..45.0s) — CROSS-UNIT ALIGNMENT BRIDGE (`cross_unit_bridge`)
   VO: "Kini Raka menyelaraskan penjualan, operasi, dan keuangan sebelum anggaran diajukan."
============================================================================ */
{
  const B = 30.0;
  const s = createStage('b03_align_sales_operations_finance_bridge', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'cross_unit_bridge');

  const raka = mkInsightChar(env.hero, 225, 798, 0.89, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1685, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 180, 520, 56, '⇄', 'Penyelarasan Lintas Fungsi NusaNet', 'Sebelum Usulan Anggaran Diajukan', GOLD_ACCENT, B + 0.25, true);

  drawPedestalOrbitalStation(env.hero, 560,  465, 84, TEAL_LIGHT, '', 'Fungsi Penjualan', 'Data Pelanggan Lengkap di Awal', B + 1.10, false, 'check');
  addOfficeMetaphorContour(env.hero, 'M 680 395 L 835 395', GOLD_ACCENT, B + 2.10, 0.50, 4.5);
  drawPedestalOrbitalStation(env.hero, 960,  465, 84, MINT_OK, '', 'Fungsi Operasi', 'Aktivasi Tuntas ≤ 3 Hari Kerja', B + 2.40, true, 'check');
  addOfficeMetaphorContour(env.hero, 'M 1080 395 L 1235 395', GOLD_ACCENT, B + 3.40, 0.50, 4.5);
  drawPedestalOrbitalStation(env.hero, 1360, 465, 84, GOLD_ACCENT, '', 'Fungsi Keuangan', 'Anggaran Bertahap & Tagihan Cepat', B + 3.80, false, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.40, dur: 0.75, pose: 'pointRight' },
        { t: B + 3.80, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 6.80);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 2.80, dur: 0.75, pose: 'presentLeft' }
    ], false);
  });
}

/* ============================================================================
   SCENE B04 (Slot 3: 45.0..60.0s) — 5-ELEMENT REQUIREMENT BUILDER PART 1 (`requirement_builder`)
   VO: "Langkah pertama, rumuskan kebutuhan yang terukur dengan lima unsur: pihak,
        kebutuhan, tujuan, waktu, serta indikator, garis dasar, dan target."
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b04_step1_five_elements_of_measured_requirement', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'requirement_builder');

  const nadia = mkInsightChar(env.hero, 220, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1045, 175, 520, 56, '01', 'Langkah 1 · Rumuskan Kebutuhan Terukur (5 Unsur)', 'Spesifikasi Lengkap Sebelum Eksekusi', TEAL_LIGHT, B + 0.25, true);

  const elems = [
    { x: 560,  y: 350, t0: B + 2.40, idx: '01', title: 'Pihak Terkait', sub: 'Tim Aktivasi & Operasi', col: TEAL_LIGHT },
    { x: 1045, y: 350, t0: B + 3.60, idx: '02', title: 'Kebutuhan Perubahan', sub: 'Hasil Kerja yang Diperlukan', col: MINT_OK },
    { x: 1530, y: 350, t0: B + 4.80, idx: '03', title: 'Tujuan Bisnis', sub: 'Pangkas Waktu & Cegah Batal', col: GOLD_ACCENT },
    { x: 800,  y: 545, t0: B + 6.00, idx: '04', title: 'Batas Waktu', sub: 'Target Dalam 2 Kuartal', col: TEAL_LIGHT },
    { x: 1290, y: 545, t0: B + 7.40, idx: '05', title: 'Indikator, Dasar & Target', sub: '6 Hari → 3 Hari Kerja', col: MINT_OK }
  ];
  elems.forEach((el) => {
    drawEditorialRibbon(env.hero, el.x, el.y, 415, 74, el.idx, el.title, el.sub, el.col, el.t0, el.idx === '02' || el.idx === '05', 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 3.60, dur: 0.75, pose: 'pointRight' },
      { t: B + 7.40, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B05 (Slot 4: 60.0..75.0s) — 5-ELEMENT REQUIREMENT BUILDER PART 2 (`requirement_builder`)
   VO: "Misalnya, waktu aktivasi turun dari enam hari kerja menjadi tiga dalam dua
        kuartal. Hindari solusi yang menyamar: tulis hasil yang dibutuhkan, bukan alat."
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b05_outcome_vs_disguised_tool_solution', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'requirement_builder');

  const raka = mkInsightChar(env.hero, 235, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });

  // Left Card (`x = 710, y = 460`): Hasil yang Dibutuhkan (`Aktivasi 6 -> 3 Hari dalam 2 Kuartal` ✓)
  const outWrap = G({ transform: 'translate(710, 460)' }, env.hero);
  const outRev = REV(outWrap, B + 0.35, -14, 12);
  const outFloat = G({ 'data-self-tf': '1' }, outRev);
  R(-220, -160, 440, 320, '#14244E', 22, outFloat, { filter: 'url(#cardShadow)' });
  R(-185, -130, 235, 32, MINT_OK, 9, outFloat);
  TX(-67, -109, 'TULIS HASIL TERUKUR ✓', 12.5, '#121E3E', outFloat, { weight: 600 });
  TX(0, -36, 'Aktivasi: 6 → 3 Hari Kerja', 22.0, WHITE, outFloat, { weight: 600 });
  R(-165, 4, 330, 42, '#1E366E', 10, outFloat);
  TX(0, 30, 'Target Waktu: Dalam 2 Kuartal', 15.5, GOLD_ACCENT, outFloat, { weight: 600 });
  TX(0, 96, 'Fokus pada Perubahan Kinerja Nyata', 14.0, TEAL_LIGHT, outFloat, { weight: 400 });
  drawAnimCheck(outFloat, 186, -125, B + 2.40, 17, WHITE, MINT_OK);

  // Right Card (`x = 1280, y = 460`): Hindari Solusi Menyamar (`"Beli Aplikasi / Alat Baru"` ✕)
  const toolWrap = G({ transform: 'translate(1280, 460)' }, env.hero);
  const toolRev = REV(toolWrap, B + 5.20, 14, 12);
  const toolFloat = G({ 'data-self-tf': '1' }, toolRev);
  R(-220, -160, 440, 320, '#FFFFFF', 22, toolFloat, { filter: 'url(#cardShadow)' });
  R(-185, -130, 250, 32, CORAL_ALERT, 9, toolFloat);
  TX(-60, -109, 'SOLUSI MENYAMAR ✕', 12.5, WHITE, toolFloat, { weight: 600 });
  TX(0, -36, '"Beli Aplikasi / Alat Baru"', 21.0, '#121E3E', toolFloat, { weight: 600 });
  R(-165, 4, 330, 42, '#FFE8EC', 10, toolFloat);
  TX(0, 30, 'Menyebut Alat Tanpa Ukuran Hasil', 15.0, CORAL_ALERT, toolFloat, { weight: 600 });
  TX(0, 96, 'Tulis Hasilnya, Bukan Barang Belanjaan', 14.0, '#526886', toolFloat, { weight: 400 });
  drawAnimCross(toolFloat, 186, -125, B + 7.20, 17, WHITE, CORAL_ALERT);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    const lt = t - B;
    outFloat.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.2) * 2.4).toFixed(1) + ')');
    toolFloat.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.2) * 2.4).toFixed(1) + ')');
    // Contextual `manpu: '?'` ONLY at `lt = 4.8..6.4s` when questioning disguised tool-buying solution
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight', manpu: null },
        { t: B + 4.80, dur: 0.65, pose: 'ponderChin', manpu: '?' },
        { t: B + 6.50, dur: 0.70, pose: 'pointRight', manpu: null }
      ]
    }, lt <= 10.60);
  });
}

/* ============================================================================
   SCENE B06 (Slot 5: 75.0..90.0s) — 4-STAGE SHARED MILESTONE TRACK (`milestone_track`)
   VO: "Langkah kedua, tetapkan target bersama. Siapkan usulan dari garis dasar
        dan tren, bahas dengan pelaksana, selaraskan dengan fungsi lain, lalu tinjau
        bersama atasan. Catat pula alasan di balik tiap target."
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b06_step2_four_stage_shared_target_track', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'milestone_track');

  const nadia = mkInsightChar(env.hero, 215, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1045, 175, 520, 56, '02', 'Langkah 2 · Tetapkan Target Bersama', '4 Tahap Kesepakatan + Catat Alasan Target', GOLD_ACCENT, B + 0.25, true);

  const stages = [
    { x: 640,  y: 350, t0: B + 2.60, idx: '01', t: 'Usulan Garis Dasar & Tren', s: 'Berangkat dari Data Historis', c: TEAL_LIGHT, d: false },
    { x: 1330, y: 350, t0: B + 5.10, idx: '02', t: 'Bahas dengan Pelaksana', s: 'Uji Realitas Kerja Lapangan', c: MINT_OK, d: true },
    { x: 640,  y: 535, t0: B + 7.40, idx: '03', t: 'Selaraskan Fungsi Lain', s: 'Penjualan, Operasi & Keuangan', c: GOLD_ACCENT, d: false },
    { x: 1330, y: 535, t0: B + 9.60, idx: '04', t: 'Tinjau Atasan & Catat Alasan', s: 'Dokumentasi Dasar Keputusan', c: MINT_OK, d: true }
  ];
  stages.forEach((st) => {
    drawEditorialRibbon(env.hero, st.x, st.y, 530, 74, st.idx, st.t, st.s, st.c, st.t0, st.d, 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.10, dur: 0.75, pose: 'pointRight' },
      { t: B + 9.60, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B07 (Slot 6: 90.0..105.0s) — 5-SCALE EXECUTIVE BALANCE BEAM PART 1 (`balance_beam_hall`)
   VO: "Langkah ketiga, timbang lima hal: manfaat, biaya, risiko dan rencana
        cadangan, dampak jangka panjang dan etika, serta batas wewenang."
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b07_step3_five_scale_executive_balance_beam', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'balance_beam_hall');

  const raka = mkInsightChar(env.hero, 215, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1045, 175, 510, 56, '03', 'Langkah 3 · Timbang 5 Dimensi Keputusan', 'Neraca Manfaat, Biaya, Risiko, Etika & Wewenang', TEAL_LIGHT, B + 0.25, true);

  const weights = [
    { x: 560,  y: 350, t0: B + 1.80, idx: '01', title: 'Manfaat Terukur', sub: 'Dampak Nyata pada Kinerja', col: MINT_OK },
    { x: 1045, y: 350, t0: B + 3.10, idx: '02', title: 'Biaya Langsung & Tersembunyi', sub: 'Anggaran + Waktu Pendampingan', col: GOLD_ACCENT },
    { x: 1530, y: 350, t0: B + 4.40, idx: '03', title: 'Risiko & Cadangan', sub: 'Mitigasi Jika Kendala Muncul', col: CORAL_ALERT },
    { x: 800,  y: 545, t0: B + 6.20, idx: '04', title: 'Dampak Jangka Panjang & Etika', sub: 'Perlindungan Data Pelanggan', col: TEAL_LIGHT },
    { x: 1290, y: 545, t0: B + 8.10, idx: '05', title: 'Batas Wewenang', sub: 'Mandiri vs Persetujuan Atasan', col: MINT_OK }
  ];
  weights.forEach((w) => {
    drawEditorialRibbon(env.hero, w.x, w.y, 415, 74, w.idx, w.title, w.sub, w.col, w.t0, w.idx === '01' || w.idx === '03', 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.10, dur: 0.75, pose: 'pointRight' },
        { t: B + 6.20, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 10.60);
  });
}

/* ============================================================================
   SCENE B08 (Slot 7: 105.0..120.0s) — 5-SCALE BALANCE BEAM PART 2: 39% AI & HIDDEN COST (`balance_beam_hall`)
   VO: "Nyatakan manfaat dalam ukuran yang dapat diuji dan jangan melampaui bukti —
        survei global menunjukkan baru 39 persen organisasi melihat dampak AI pada laba
        operasional. Hitung pula biaya tersembunyi, seperti waktu pimpinan petugas."
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b08_evidence_based_benefit_39pct_and_hidden_cost', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'balance_beam_hall');

  const nadia = mkInsightChar(env.hero, 235, 798, 0.90, 'nadia', 1, { withTablet: false, withPhone: false });

  // Left Dial Card (`x = 710, y = 460`): Bukti Survei Global 39% Dampak AI pada Laba Operasional
  drawRadialGaugeDial(env.hero, 710, 460, 118, GOLD_ACCENT, 0.39, 'SURVEI GLOBAL: 39%', 'Dampak AI ke Laba Operasional', B + 0.45, true);

  // Right Card (`x = 1275, y = 460`): Biaya Tersembunyi (Waktu Pimpinan Petugas)
  const costWrap = G({ transform: 'translate(1275, 460)' }, env.hero);
  const costRev = REV(costWrap, B + 8.20, 14, 12);
  const costFloat = G({ 'data-self-tf': '1' }, costRev);
  R(-215, -155, 430, 310, '#FFFFFF', 22, costFloat, { filter: 'url(#cardShadow)' });
  R(-180, -125, 235, 32, CORAL_ALERT, 9, costFloat);
  TX(-62, -104, 'HITUNG BIAYA TERSEMBUNYI', 12.0, WHITE, costFloat, { weight: 600 });
  CI(0, -28, 38, '#14244E', costFloat);
  PA('M 0 -48 L 0 -28 L 16 -18', 'none', costFloat, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  TX(0, 48, 'Waktu Pimpinan Petugas', 19.0, '#121E3E', costFloat, { weight: 600 });
  TX(0, 82, 'Jam Pendampingan & Penyesuaian Kerja', 14.0, '#526886', costFloat, { weight: 400 });
  drawAnimCheck(costFloat, 182, -122, B + 11.40, 16, WHITE, MINT_OK);

  drawEditorialRibbon(env.hero, 1020, 180, 520, 56, '!', 'Manfaat Wajib Dapat Diuji & Jangan Melampaui Bukti', 'Sertakan Biaya Tersembunyi di Luar Harga Alat', TEAL_LIGHT, B + 0.25, true);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    costFloat.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.2) * 2.4).toFixed(1) + ')');
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 4.20, dur: 0.75, pose: 'pointRight' },
      { t: B + 8.20, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B09 (Slot 8: 120.0..135.0s) — 4 ELEMENTS OF PILOT PLAN (`pilot_gate_arena`)
   VO: "Langkah keempat, rencanakan uji coba dengan empat unsur: cakupan,
        pembanding, ukuran, dan syarat lanjut."
============================================================================ */
{
  const B = 120.0;
  const s = createStage('b09_step4_four_elements_of_pilot_test', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'pilot_gate_arena');

  const raka = mkInsightChar(env.hero, 225, 798, 0.89, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1040, 180, 520, 56, '04', 'Langkah 4 · Rencanakan Uji Coba (4 Unsur)', 'Uji Skala Terbatas Sebelum Perluasan Penuh', TEAL_LIGHT, B + 0.25, true);

  const p4 = [
    { x: 640,  y: 355, t0: B + 1.80, idx: '01', t: 'Cakupan Uji Coba', s: 'Lokasi & Durasi Terbatas', c: TEAL_LIGHT, d: false },
    { x: 1330, y: 355, t0: B + 2.90, idx: '02', t: 'Pembanding Jelas', s: 'Periode Sebelum vs Sesudah', c: GOLD_ACCENT, d: true },
    { x: 640,  y: 535, t0: B + 3.90, idx: '03', t: 'Ukuran Keberhasilan', s: 'Indikator Utama yang Dipantau', c: MINT_OK, d: false },
    { x: 1330, y: 535, t0: B + 4.90, idx: '04', t: 'Syarat Lanjut Tegas', s: 'Ambang Lulus Sebelum Diperluas', c: MINT_OK, d: true }
  ];
  p4.forEach((p) => {
    drawEditorialRibbon(env.hero, p.x, p.y, 520, 74, p.idx, p.t, p.s, p.c, p.t0, p.d, 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.90, dur: 0.75, pose: 'pointRight' },
        { t: B + 4.90, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 6.40);
  });
}

/* ============================================================================
   SCENE B10 (Slot 9: 135.0..150.0s) — 2-CITY 6-WEEK PILOT GATE (`pilot_gate_arena`)
   VO: "Di NusaNet, alur baru diuji di dua kota selama enam minggu, dibandingkan
        dengan enam minggu sebelumnya, dengan syarat lanjut aktivasi paling lama
        empat hari kerja. Tulis ambangnya sebelum uji coba dimulai."
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b10_nusanet_two_cities_six_weeks_pilot_gate', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'pilot_gate_arena');

  const nadia = mkInsightChar(env.hero, 235, 798, 0.89, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1030, 180, 520, 56, '✓', 'Uji Coba NusaNet · Tulis Ambang Sebelum Mulai', 'Cegah Standar Digeser Setelah Melihat Hasil', GOLD_ACCENT, B + 0.25, true);

  drawPedestalOrbitalStation(env.hero, 615,  465, 86, TEAL_LIGHT, '', '2 Kota × 6 Minggu', 'Cakupan Uji Coba Alur Baru', B + 1.40, false, 'check');
  drawPedestalOrbitalStation(env.hero, 1030, 465, 86, GOLD_ACCENT, '', 'vs 6 Minggu Sebelum', 'Pembanding Kinerja Historis', B + 4.60, false, 'check');
  drawPedestalOrbitalStation(env.hero, 1445, 465, 86, MINT_OK, '', 'Syarat: ≤ 4 Hari Kerja', 'Ambang Lanjut Ditulis di Awal', B + 7.80, true, 'check');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 4.60, dur: 0.75, pose: 'pointRight' },
      { t: B + 7.80, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B11 (Slot 10: 150.0..165.0s) — STAKEHOLDER POWER-INTEREST MATRIX (`pilot_gate_arena`)
   VO: "Petakan pula keterlibatan pihak terkait menurut pengaruh dan minatnya:
        atasan dilibatkan sejak awal, pengadaan dan operasi diajak berunding,
        petugas diminta masukannya, dan keuangan cukup diberi ringkasan."
============================================================================ */
{
  const B = 150.0;
  const s = createStage('b11_stakeholder_power_interest_matrix', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'pilot_gate_arena');

  const raka = mkInsightChar(env.hero, 225, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1040, 175, 530, 56, '4×', 'Peta Keterlibatan Pihak Terkait (Pengaruh × Minat)', 'Sesuaikan Cara Komunikasi Tiap Pemangku Kepentingan', TEAL_LIGHT, B + 0.25, true);

  const stks = [
    { x: 640,  y: 355, t0: B + 2.60, idx: 'A1', t: 'Atasan Langsung', s: 'Libatkan Sejak Awal Perumusan', c: MINT_OK, d: true },
    { x: 1330, y: 355, t0: B + 4.50, idx: 'A2', t: 'Pengadaan & Operasi', s: 'Ajak Berunding Teknis Alur', c: TEAL_LIGHT, d: true },
    { x: 640,  y: 535, t0: B + 6.40, idx: 'B1', t: 'Petugas Lapangan', s: 'Diminta Masukan Praktis', c: GOLD_ACCENT, d: false },
    { x: 1330, y: 535, t0: B + 8.20, idx: 'B2', t: 'Fungsi Keuangan', s: 'Diberi Ringkasan Anggaran & Hasil', c: '#8FA6C0', d: false }
  ];
  stks.forEach((st) => {
    drawEditorialRibbon(env.hero, st.x, st.y, 520, 74, st.idx, st.t, st.s, st.c, st.t0, st.d, 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.50, dur: 0.75, pose: 'pointRight' },
        { t: B + 8.20, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 10.80);
  });
}

/* ============================================================================
   SCENE B12 (Slot 11: 165.0..180.0s) — 8-SECTION 1-PAGE EXECUTIVE PROPOSAL (`executive_dossier_hall`)
   VO: "Langkah kelima, susun usulan satu halaman dengan delapan bagian: ringkasan,
        kesenjangan dan bukti, kebutuhan terukur, manfaat-biaya-risiko, rencana uji
        coba, pihak terkait, batas wewenang yang kamu putuskan sendiri, serta yang
        perlu persetujuan atasan."
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b12_step5_eight_section_one_page_proposal', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'executive_dossier_hall');

  const nadia = mkInsightChar(env.hero, 210, 798, 0.87, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1055, 165, 530, 54, '05', 'Langkah 5 · Usulan 1 Halaman (8 Bagian Inti)', 'Ringkas, Padat & Langsung Siap Diputuskan', GOLD_ACCENT, B + 0.25, true);

  const secs = [
    { x: 650,  y: 280, t0: B + 2.40, i: '01', t: 'Ringkasan & Keputusan', s: 'Keputusan yang Diminta di Awal', c: MINT_OK },
    { x: 1360, y: 280, t0: B + 4.10, i: '02', t: 'Kesenjangan & Bukti', s: 'Data Garis Dasar & Tren', c: TEAL_LIGHT },
    { x: 650,  y: 400, t0: B + 5.80, i: '03', t: 'Kebutuhan Terukur', s: '5 Unsur Hasil & Target Waktu', c: GOLD_ACCENT },
    { x: 1360, y: 400, t0: B + 7.40, i: '04', t: 'Manfaat, Biaya & Risiko', s: 'Angka Teruji + Rencana Cadangan', c: TEAL_LIGHT },
    { x: 650,  y: 520, t0: B + 9.20, i: '05', t: 'Rencana Uji Coba', s: '2 Kota × 6 Minggu (≤ 4 Hari)', c: MINT_OK },
    { x: 1360, y: 520, t0: B + 11.00, i: '06', t: 'Pihak Terkait', s: 'Matriks Pengaruh × Minat', c: GOLD_ACCENT },
    { x: 650,  y: 640, t0: B + 12.60, i: '07', t: 'Wewenang Mandiri', s: 'Diputuskan Analis Sendiri', c: MINT_OK },
    { x: 1360, y: 640, t0: B + 14.00, i: '08', t: 'Persetujuan Atasan', s: 'Lintas Fungsi & Anggaran', c: CORAL_ALERT }
  ];
  secs.forEach((sc) => {
    drawEditorialRibbon(env.hero, sc.x, sc.y, 520, 62, sc.i, sc.t, sc.s, sc.c, sc.t0, sc.i === '01' || sc.i === '08', 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.80, dur: 0.75, pose: 'pointRight' },
      { t: B + 12.60, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B13 (Slot 12: 180.0..195.0s) — AUTHORITY SPLIT & RULE 6 PROPOSAL HANDOVER (`executive_dossier_hall`)
   VO: "Di NusaNet, daftar periksa dan urutan kota uji coba diputuskan Raka sendiri,
        sedangkan perubahan alur lintas fungsi, asisten virtual, dan tambahan jam
        pelatihan perlu persetujuan. Pindahkan rincian ke lampiran, dan buka dengan
        keputusan yang diminta."
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b13_rule6_one_page_proposal_handover_keputusan_diminta', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'executive_dossier_hall');

  // Left Board (`x = 560, y = 435`): Buka dengan Keputusan yang Diminta + Rincian di Lampiran
  const boardG = G({ transform: 'translate(560, 435)' }, env.hero);
  const boardRev = REV(boardG, B + 0.25, -14, 0);
  R(-330, -230, 660, 450, '#14244E', 22, boardRev, { filter: 'url(#cardShadow)' });
  R(-295, -195, 590, 46, GOLD_ACCENT, 12, boardRev);
  TX(0, -166, 'BUKA DENGAN: KEPUTUSAN YANG DIMINTA', 14.5, '#121E3E', boardRev, { weight: 600, 'letter-spacing': '0.04em' });

  // Left sub-box: Keputusan Raka Sendiri
  R(-295, -125, 280, 210, '#1E366E', 14, boardRev);
  TX(-155, -92, 'PUTUSKAN SENDIRI ✓', 13.0, MINT_OK, boardRev, { weight: 600 });
  TX(-155, -45, '• Daftar Periksa Lokasi', 14.5, WHITE, boardRev, { weight: 600 });
  TX(-155,  -5, '• Urutan Kota Uji Coba', 14.5, WHITE, boardRev, { weight: 600 });

  // Right sub-box: Perlu Persetujuan
  R(15, -125, 280, 210, '#1E366E', 14, boardRev);
  TX(155, -92, 'PERLU PERSETUJUAN !', 13.0, GOLD_ACCENT, boardRev, { weight: 600 });
  TX(155, -50, '• Alur Lintas Fungsi', 14.0, WHITE, boardRev, { weight: 600 });
  TX(155, -14, '• Anggaran Asisten Virtual', 14.0, WHITE, boardRev, { weight: 600 });
  TX(155,  22, '• Tambahan Jam Pelatihan', 14.0, WHITE, boardRev, { weight: 600 });

  R(-295, 110, 590, 68, '#2796A3', 12, boardRev);
  TX(0, 150, 'Tetap 1 Halaman Utama · Pindahkan Rincian Teknis ke Lampiran', 15.0, WHITE, boardRev, { weight: 600 });
  drawAnimCheck(boardRev, 295, -195, B + 11.20, 17, WHITE, MINT_OK);

  // Rule 6 Physical Dossier Handover from Raka (`x = 1145`) to Nadia (`x = 1495`)
  const raka = mkInsightChar(env.hero, 1145, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1495, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  if (raka.torso && raka.torso.el && raka.head && raka.head.el && raka.Rarm && raka.Rarm.el) {
    raka.torso.el.insertBefore(raka.Rarm.el, raka.head.el);
  }
  if (nadia.torso && nadia.torso.el && nadia.head && nadia.head.el && nadia.Larm && nadia.Larm.el) {
    nadia.torso.el.insertBefore(nadia.Larm.el, nadia.head.el);
  }

  const dossier = drawHandoverProposalDossier(env.hero, 1280, 530, 'USULAN 1 HAL', 8, B + 12.20);
  dossier.wrap.setAttribute('opacity', '0');

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    const lt = t - B;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'pointLeft', manpu: null },
        { t: B + 9.20, dur: 0.75, pose: 'presentRight', manpu: null }
      ]
    }, lt <= 14.20);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 9.40, dur: 0.75, pose: 'presentLeft' },
      { t: B + 12.60, dur: 0.75, pose: 'confident' }
    ], false);

    const showU = easeOutCubic(clamp01((lt - 9.20) / 0.45));
    const passU = easeInOutCubic(clamp01((lt - 9.40) / 1.35));
    dossier.wrap.setAttribute('opacity', showU.toFixed(3));
    if (showU > 0.02) {
      const bx = lerp(1255, 1320, passU);
      const by = lerp(535, 524, passU) + Math.sin(t * 2.4) * 2.0;
      dossier.wrap.setAttribute('transform', 'translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')');
      dossier.leftGrip.setAttribute('opacity', showU.toFixed(3));
      dossier.rightGrip.setAttribute('opacity', passU.toFixed(3));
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
    }
  });
}

/* ============================================================================
   SCENE B14 (Slot 13: 195.0..210.0s) — STEP 6: 3-CADENCE REVIEW & TRIGGER (`review_cadence_chamber`)
   VO: "Langkah keenam, tinjau berkala. Mingguan atau dua mingguan: baca arah
        indikator. Kuartalan: perbarui tren, garis dasar, dan target. Tahunan:
        tinjau ulang seluruh rancangan — lanjutkan, ubah, atau hentikan. Tambahkan
        pemicu di luar jadwal, seperti indikator menurun tiga periode berturut-turut."
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b14_step6_periodic_review_and_three_period_trigger', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'review_cadence_chamber');

  const nadia = mkInsightChar(env.hero, 220, 798, 0.88, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1045, 175, 520, 56, '06', 'Langkah 6 · Irama Tinjauan Berkala & Pemicu', 'Mingguan · Kuartalan · Tahunan + Pemicu Luar Jadwal', TEAL_LIGHT, B + 0.25, true);

  const cads = [
    { x: 640,  y: 350, t0: B + 2.10, idx: '1W', t: 'Mingguan / Dua Mingguan', s: 'Baca Arah Pergerakan Indikator', c: TEAL_LIGHT, d: false },
    { x: 1330, y: 350, t0: B + 5.20, idx: '1Q', t: 'Kuartalan (3 Bulan)', s: 'Perbarui Tren, Garis Dasar & Target', c: GOLD_ACCENT, d: true },
    { x: 640,  y: 535, t0: B + 8.60, idx: '1Y', t: 'Tahunan (1 Tahun)', s: 'Lanjutkan, Ubah, atau Hentikan', c: MINT_OK, d: false },
    { x: 1330, y: 535, t0: B + 12.00, idx: '3×', t: 'Pemicu di Luar Jadwal !', s: 'Indikator Turun 3 Periode Berturut-turut', c: CORAL_ALERT, d: true }
  ];
  cads.forEach((cd) => {
    drawEditorialRibbon(env.hero, cd.x, cd.y, 530, 74, cd.idx, cd.t, cd.s, cd.c, cd.t0, cd.d, 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.20, dur: 0.75, pose: 'pointRight' },
      { t: B + 12.00, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B15 (Slot 14: 210.0..225.0s) — HELPFUL HABITS VS AVOID OTS (`habits_boardroom_ots`)
   VO: "Beberapa kebiasaan membantu. Lakukan: tulis kebutuhan sebagai hasil,
        tetapkan syarat lanjut sebelum uji coba dimulai, dan pisahkan keputusan
        sendiri dari yang dikonsultasikan. Hindari: menyamarkan solusi sebagai
        kebutuhan, menghitung manfaat tanpa biaya tersembunyi, dan menyesuaikan
        standar setelah melihat hasil."
============================================================================ */
{
  const B = 210.0;
  const s = createStage('b15_habits_do_vs_avoid_boardroom_ots', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'habits_boardroom_ots');

  const raka = mkInsightChar(env.hero, 960, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });

  // Left Board (`x = 515`): LAKUKAN (3 Kebiasaan Utama ✓)
  drawEditorialRibbon(env.hero, 515, 225, 460, 62, '✓', 'LAKUKAN: Tulis Sebagai Hasil', 'Ambang Uji di Awal & Pisahkan Wewenang', MINT_OK, B + 0.60, true, 'check');
  drawEditorialRibbon(env.hero, 515, 345, 460, 62, '01', 'Syarat Lanjut Sebelum Uji Coba', 'Keputusan Mandiri vs Konsultasi Jelas', TEAL_LIGHT, B + 3.80, false, 'check');

  // Right Board (`x = 1405`): HINDARI (3 Jebakan ✕)
  drawEditorialRibbon(env.hero, 1405, 225, 460, 62, '✕', 'HINDARI: Solusi Menyamar Alat', 'Klaim Manfaat Tanpa Biaya Tersembunyi', CORAL_ALERT, B + 7.80, false, 'cross');
  drawEditorialRibbon(env.hero, 1405, 345, 460, 62, '!', 'Jangan Geser Standar di Akhir', 'Dilarang Ubah Ambang Setelah Lihat Hasil', GOLD_ACCENT, B + 11.40, true, 'cross');

  // OTS Foreground Audience (`0% stroke` strictly enforced!)
  const fgPlaneG = G({}, s.fgBokeh);
  R(240 - 104, 912, 208, 180, '#101935', 36, fgPlaneG);
  R(1680 - 104, 916, 208, 180, '#101935', 36, fgPlaneG);
  const otsL = createPerfectedChar(fgPlaneG, 240, 1405, 1.38, { role: 'raka', back: true });
  otsL.customRig = true;
  if (otsL.backHalo) otsL.backHalo.setAttribute('display', 'none');
  if (otsL.floorShadow) otsL.floorShadow.setAttribute('display', 'none');
  if (otsL.place) otsL.place.removeAttribute('filter');
  if (otsL.Lthigh && otsL.Lthigh.el) otsL.Lthigh.el.setAttribute('display', 'none');
  if (otsL.Rthigh && otsL.Rthigh.el) otsL.Rthigh.el.setAttribute('display', 'none');
  if (otsL.head && otsL.head.el) otsL.head.el.querySelectorAll('[stroke]').forEach((el) => el.remove());

  const otsR = createPerfectedChar(fgPlaneG, 1680, 1410, 1.38, { role: 'nadia', back: true });
  otsR.customRig = true;
  if (otsR.backHalo) otsR.backHalo.setAttribute('display', 'none');
  if (otsR.floorShadow) otsR.floorShadow.setAttribute('display', 'none');
  if (otsR.place) otsR.place.removeAttribute('filter');
  if (otsR.Lthigh && otsR.Lthigh.el) otsR.Lthigh.el.setAttribute('display', 'none');
  if (otsR.Rthigh && otsR.Rthigh.el) otsR.Rthigh.el.setAttribute('display', 'none');
  if (otsR.head && otsR.head.el) otsR.head.el.querySelectorAll('[stroke]').forEach((el) => el.remove());
  PA('M -120 1044 L 2040 1048 L 2040 1160 L -120 1160 Z', '#17223B', fgPlaneG);

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    if (otsL.head) { otsL.head.ty = -114 + Math.sin(t * 1.9) * 1.4; otsL.head.apply(); }
    if (otsR.head) { otsR.head.ty = -126 + Math.cos(t * 1.8) * 1.4; otsR.head.apply(); }
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 7.80, dur: 0.75, pose: 'presentRight' },
        { t: B + 11.40, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 14.00);
  });
}

/* ============================================================================
   SCENE B16 (Slot 15: 225.0..240.0s) — 6 COMMON PITFALLS & SOLUTIONS (`executive_dossier_hall`)
   VO: "Enam kendala umum. Kebutuhan terdengar seperti pembelian alat: tulis sebagai
        hasil. Target ditolak: libatkan pelaksana. Target bertentangan antarfungsi:
        adakan penyelarasan. Manfaat dianggap berlebihan: pakai angka teruji. Uji coba
        berhasil tetapi gagal saat diperluas: pilih area beragam. Usulan terlalu
        panjang: satu halaman, pindahkan rincian ke lampiran."
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b16_six_common_pitfalls_in_requirement_design', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'executive_dossier_hall');

  const nadia = mkInsightChar(env.hero, 210, 798, 0.86, 'nadia', 1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 1055, 165, 530, 54, '06', 'Solusi 6 Kendala Umum Perancangan Kebutuhan', 'Hasil Terukur, Pelaksana, Penyelarasan & 1 Halaman', TEAL_LIGHT, B + 0.20, true);

  const fixes = [
    { x: 740,  y: 295, t0: B + 1.20, idx: '01', t: 'Mirip Pembelian Alat', s: 'Tulis Ulang Sebagai Hasil Terukur', c: TEAL_LIGHT },
    { x: 1365, y: 295, t0: B + 3.40, idx: '02', t: 'Target Ditolak Tim', s: 'Libatkan Pelaksana Sejak Awal', c: MINT_OK },
    { x: 740,  y: 435, t0: B + 5.60, idx: '03', t: 'Target Bertentangan', s: 'Adakan Penyelarasan Antarfungsi', c: GOLD_ACCENT },
    { x: 1365, y: 435, t0: B + 7.80, idx: '04', t: 'Manfaat Dianggap Lebih', s: 'Pakai Angka Bukti Teruji', c: CORAL_ALERT },
    { x: 740,  y: 575, t0: B + 10.10, idx: '05', t: 'Gagal Saat Diperluas', s: 'Pilih Area Uji Coba yang Beragam', c: TEAL_LIGHT },
    { x: 1365, y: 575, t0: B + 12.00, idx: '06', t: 'Usulan Terlalu Panjang', s: '1 Halaman · Rincian ke Lampiran', c: MINT_OK }
  ];
  fixes.forEach((fx) => {
    drawEditorialRibbon(env.hero, fx.x, fx.y, 540, 66, fx.idx, fx.t, fx.s, fx.c, fx.t0, fx.idx === '01' || fx.idx === '06', 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.60, dur: 0.75, pose: 'pointRight' },
      { t: B + 10.10, dur: 0.75, pose: 'presentBoth' }
    ], false);
  });
}

/* ============================================================================
   SCENE B17 (Slot 16: 240.0..255.0s) — 6-STEP SYNTHESIS & KB3 JOURNEY (`architect_model_studio`)
   VO: "Rangkaian ini menutup perjalanan dari membaca data dan mencari peluang
        hingga merancang kebutuhan terukur: rumuskan kebutuhan, tetapkan target
        bersama, timbang manfaat-biaya-risiko, uji coba sebelum perluas, ajukan
        dalam satu halaman, lalu tinjau berkala."
============================================================================ */
{
  const B = 240.0;
  const s = createStage('b17_six_step_synthesis_complete_journey', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'architect_model_studio');

  const raka = mkInsightChar(env.hero, 220, 798, 0.88, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1700, 798, 0.87, 'nadia', -1, { withTablet: false, withPhone: false });

  drawEditorialRibbon(env.hero, 960, 165, 560, 56, '✓', 'Rangkuman Utuh: Data → Peluang → Kebutuhan Terukur', '6 Langkah Merancang Kebutuhan Perbaikan Kinerja', GOLD_ACCENT, B + 0.25, true, 'check');

  const steps6 = [
    { x: 660,  y: 295, t0: B + 1.80, idx: '01', t: 'Rumuskan Kebutuhan', s: '5 Unsur Hasil Terukur', c: TEAL_LIGHT },
    { x: 1260, y: 295, t0: B + 3.10, idx: '02', t: 'Tetapkan Target Bersama', s: 'Pelaksana, Lintas Fungsi & Atasan', c: MINT_OK },
    { x: 660,  y: 435, t0: B + 4.40, idx: '03', t: 'Timbang Manfaat-Biaya-Risiko', s: 'Bukti Teruji + Biaya Tersembunyi', c: GOLD_ACCENT },
    { x: 1260, y: 435, t0: B + 5.70, idx: '04', t: 'Uji Coba Sebelum Perluas', s: '2 Kota × 6 Minggu (Ambang di Awal)', c: TEAL_LIGHT },
    { x: 660,  y: 575, t0: B + 7.00, idx: '05', t: 'Ajukan Dalam 1 Halaman', s: 'Buka dengan Keputusan yang Diminta', c: MINT_OK },
    { x: 1260, y: 575, t0: B + 8.30, idx: '06', t: 'Tinjau Secara Berkala', s: 'Mingguan, Kuartalan, Tahunan & Pemicu', c: GOLD_ACCENT }
  ];
  steps6.forEach((st) => {
    drawEditorialRibbon(env.hero, st.x, st.y, 510, 66, st.idx, st.t, st.s, st.c, st.t0, st.idx === '01' || st.idx === '05', 'check');
  });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.40, dur: 0.75, pose: 'pointRight' },
        { t: B + 7.00, dur: 0.75, pose: 'presentBoth' }
      ]
    }, (t - B) <= 9.60);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 4.80, dur: 0.75, pose: 'presentLeft' },
      { t: B + 8.30, dur: 0.75, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   SCENE B18 (Slot 17: 255.0..270.0s) — WARM CHARACTER OUTRO (`Sampai Jumpa!`)
   VO: "Sampai jumpa di video lainnya."
   - Standard #4: Warm focus on characters waving with a single solid capsule
     `Sampai Jumpa!` (`stroke: none`, `manpu: null`, zero summary card clutter!)
============================================================================ */
{
  const B = 255.0;
  const s = createStage('b18_warm_character_outro_sampai_jumpa', B, B + 14.8, 'light');
  const env = buildArchitecturalDossierWorld(s, 'outro_plaza');

  const raka = mkInsightChar(env.hero, 780, 798, 0.94, 'raka', 1, { withTablet: false, withPhone: false });
  const nadia = mkInsightChar(env.hero, 1140, 798, 0.92, 'nadia', -1, { withTablet: false, withPhone: false });

  const pillWrap = G({ transform: 'translate(960, 235)' }, env.hero);
  const pillRev = REV(pillWrap, B + 0.25, 0, 12);
  const pillFloat = G({ 'data-self-tf': '1' }, pillRev);
  R(-195, -36, 390, 72, '#15254E', 36, pillFloat, { filter: 'url(#cardShadow)' });
  TX(0, 9, 'Sampai Jumpa!', 24.0, WHITE, pillFloat, { weight: 600, 'letter-spacing': '0.04em' });

  ANIM((t) => {
    if (t < B - 0.5 || t > B + 15.2) return;
    pillFloat.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.2) * 2.4).toFixed(1) + ')');
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'waveGreet', manpu: null },
        { t: B + 1.20, dur: 0.80, pose: 'presentBoth', manpu: null }
      ]
    }, (t - B) <= 2.40);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'waveSlow' },
      { t: B + 1.20, dur: 0.80, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   4 PRINCIPLES OF STABLE CINEMATIC CAMERA (`KEYS[st.id]` + `camNull`)
   - Max 2-3 keyframes per scene, Pure Linear Spatial + `easeInOutCubic` Temporal
   - Horizontal Track locks `cy` constant (`0%` sinusoidal shake)
============================================================================ */
const KEYS = {
  b01_architect_scale_model_blueprint_budget: [
    [0.0, 920, 520, 1.02],
    [3.2, 975, 520, 1.00]
  ],
  b02_nusanet_top_two_priorities_recap: [
    [0.0, 930, 520, 1.02],
    [5.5, 970, 520, 1.00]
  ],
  b03_align_sales_operations_finance_bridge: [
    [0.0, 925, 520, 1.02],
    [4.2, 975, 520, 1.00]
  ],
  b04_step1_five_elements_of_measured_requirement: [
    [0.0, 925, 515, 1.02],
    [6.5, 975, 515, 1.00]
  ],
  b05_outcome_vs_disguised_tool_solution: [
    [0.0, 930, 520, 1.02],
    [5.5, 975, 520, 1.00]
  ],
  b06_step2_four_stage_shared_target_track: [
    [0.0, 930, 515, 1.02],
    [7.5, 975, 515, 1.00]
  ],
  b07_step3_five_scale_executive_balance_beam: [
    [0.0, 930, 515, 1.02],
    [6.5, 975, 515, 1.00]
  ],
  b08_evidence_based_benefit_39pct_and_hidden_cost: [
    [0.0, 930, 520, 1.02],
    [6.5, 975, 520, 1.00]
  ],
  b09_step4_four_elements_of_pilot_test: [
    [0.0, 930, 515, 1.02],
    [4.5, 975, 515, 1.00]
  ],
  b10_nusanet_two_cities_six_weeks_pilot_gate: [
    [0.0, 925, 520, 1.02],
    [6.5, 975, 520, 1.00]
  ],
  b11_stakeholder_power_interest_matrix: [
    [0.0, 930, 515, 1.02],
    [6.5, 975, 515, 1.00]
  ],
  b12_step5_eight_section_one_page_proposal: [
    [0.0, 930, 515, 1.02],
    [8.0, 975, 515, 1.00]
  ],
  b13_rule6_one_page_proposal_handover_keputusan_diminta: [
    [0.0, 925, 525, 1.02],
    [8.5, 975, 525, 1.00]
  ],
  b14_step6_periodic_review_and_three_period_trigger: [
    [0.0, 930, 515, 1.02],
    [8.5, 975, 515, 1.00]
  ],
  b15_habits_do_vs_avoid_boardroom_ots: [
    [0.0, 960, 525, 1.03],
    [7.5, 960, 540, 1.00]
  ],
  b16_six_common_pitfalls_in_requirement_design: [
    [0.0, 935, 515, 1.02],
    [8.5, 975, 515, 1.00]
  ],
  b17_six_step_synthesis_complete_journey: [
    [0.0, 935, 515, 1.02],
    [6.5, 965, 515, 1.00]
  ],
  b18_warm_character_outro_sampai_jumpa: [
    [0.0, 960, 525, 1.02],
    [2.0, 960, 525, 0.96]
  ]
};
