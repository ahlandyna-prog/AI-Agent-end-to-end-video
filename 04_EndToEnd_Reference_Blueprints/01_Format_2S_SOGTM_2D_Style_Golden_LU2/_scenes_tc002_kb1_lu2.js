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
