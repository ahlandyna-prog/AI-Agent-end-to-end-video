/* ============================================================================
   BLOK 10 · B07 (Slot 9: 135.0..150.0s | Video 01:03.14 – 01:15.41 · dur = 12.27s)
   VO: "Penilaian ini mempertimbangkan beberapa hal sekaligus: seberapa besar biaya dan waktu yang dibutuhkan,
        seberapa siap sumber daya manusia yang akan menjalankannya, serta seberapa selaras opsi tersebut dengan rancangan solusi CRM yang sedang dibangun."
   CHARACTER ACTIVITY & 3-PILLAR VISUAL METAPHOR SCENE (`Raka Left x = 235`, `3 Visual Pedestals x = 590 / 960 / 1330`, `Nadia Right x = 1685`):
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_dimensions_scale', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'circular_strategy_amphitheater', ['← RUANG 08 · RAPAT EVALUASI', '→ RUANG 10 · SUDUT PANDANG']);

  const raka = mkInsightChar(env.hero, 235, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1685, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Horizontal Connecting Track across the 3 Visual Pedestals (`y = 435`)
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', GOLD_ACCENT, B + 2.55, 1.25, 4.8);

  // PILLAR 1 (`B + 2.45s`, Left `x = 590, y = 435`): 1. Biaya & Waktu (Animated Balance Scale & Coins/Clock Scene!)
  const pCost = drawPedestalOrbitalStation(env.hero, 590, 435, 86, GOLD_ACCENT, '', '1. Biaya & Waktu', 'Efisiensi Sumber Daya', B + 2.45, false, 'check');
  drawUseCaseSceneInCircle(pCost, 'th06_feasibility_test', 86, B, B + 2.45);

  // PILLAR 2 (`B + 5.75s`, Center `x = 960, y = 435`): 2. Kesiapan SDM (Animated Team Training & Readiness Scene!)
  const pSdm = drawPedestalOrbitalStation(env.hero, 960, 435, 86, '#2796A3', '', '2. Kesiapan SDM', 'Tim Siap Menjalankan', B + 5.75, false, 'check');
  drawUseCaseSceneInCircle(pSdm, 'b04_user_training', 86, B, B + 5.75);

  // PILLAR 3 (`B + 8.65s`, Right `x = 1330, y = 435`): 3. Selaras Solusi CRM (Animated CRM Blueprint Alignment Scene!)
  const pAlign = drawPedestalOrbitalStation(env.hero, 1330, 435, 86, MINT_OK, '', '3. Selaras Solusi CRM', 'Sesuai Rancangan Sistem', B + 8.65, true, 'check');
  drawUseCaseSceneInCircle(pAlign, 'b09_tested_solution', 86, B, B + 8.65);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.45, dur: 0.75, pose: 'pointRight' },
        { t: B + 5.75, dur: 0.75, pose: 'presentRight' },
        { t: B + 8.65, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.75, dur: 0.85, pose: 'presentLeft' },
      { t: B + 8.65, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 11 · TH04 (Slot 10: 150.0..165.0s | Video 01:15.41 – 01:27.54 · dur = 12.13s)
   VO: "Dalam proses ini, sudut pandang pelanggan tetap menjadi pertimbangan utama,
        bukan sekadar kemudahan teknis implementasi."
   CHARACTER SCENE LAYOUT F — CROSS-STAGE BRIDGE WALK (`Raka walks Left-to-Right x = 280 -> 900` comparing `Kemudahan Teknis Saja ✕` vs `Sudut Pandang Pelanggan ✓`):
=========================================================================== */
{
  const B = 150.0;
  const s = createStage('th04_not_just_ideal_on_paper_but_realistic', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'circular_strategy_amphitheater', ['← RUANG 09 · EVALUASI', '→ RUANG 11 · UJI DAMPAK']);

  // LEFT ZONE (`x = 535, y = 435`): Mechanical Gear & Paper Plane Disc ("Kemudahan Teknis Saja ✕")
  const leftSketchG = G({ transform: 'translate(535, 435)' }, env.hero);
  const sketchOrbPos = G({ transform: 'translate(0, -55)' }, leftSketchG);
  const sketchOrbRev = REV(sketchOrbPos, B + 1.85, -14, 0);
  CI(0, 0, 84, '#FFFFFF', sketchOrbRev, {
    filter: 'url(#cardShadow)', 'data-self-tf': '1'
  });
  CI(0, 0, 70, '#EFF7FB', sketchOrbRev);
  const paperPlaneG = G({ transform: 'translate(0, -5)', 'data-self-tf': '1' }, sketchOrbRev);
  PA('M -56 14 L 56 -24 L -12 34 L -22 8 Z', '#2796A3', paperPlaneG);
  PA('M -56 14 L 56 -24 L -22 8 Z', '#5CE1E6', paperPlaneG);
  PA('M -22 8 L -12 34 L 8 16 Z', '#1B6E7A', paperPlaneG);
  drawAnimCross(sketchOrbRev, 66, -65, B + 3.65, 17, WHITE, CORAL_ALERT);

  drawEditorialRibbon(leftSketchG, 0, 88, 340, 62, '', 'Kemudahan Teknis Saja', 'Bukan Pertimbangan Tunggal', CORAL_ALERT, B + 2.15, false);

  // Solid Golden Transition Bridge (`x = 655 -> 1195`)
  const bridgeLine = PA('M 655 380 C 850 275, 1020 275, 1195 380', 'none', env.hero, {
    stroke: GOLD_ACCENT, 'stroke-width': 5.0, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });
  const bridgeDot = CI(655, 380, 7.5, GOLD_ACCENT, env.hero, { opacity: '0' });

  // RIGHT ZONE (`x = 1315, y = 445`): 2.5D Customer Perspective Pedestal + Animated Customer Experience Scene ("Sudut Pandang Pelanggan ✓", 0% overlap with Nadia!)
  const launchOrb = drawPedestalOrbitalStation(env.hero, 1315, 445, 84, MINT_OK, '', 'Sudut Pandang Pelanggan', 'Pertimbangan Utama Evaluasi', B + 5.45, true, 'check');
  drawUseCaseSceneInCircle(launchOrb, 'b09_tested_solution', 84, B, B + 5.45);

  // Nadia operates the customer experience console on the far right (`x = 1715`) while Raka walks from `x = 280 -> 900`!
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.78, 'nadia', -1, { monCol: MINT_OK });
  const raka = mkInsightChar(env.hero, 280, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.30 && lt <= 12.10;

    const floatY = -5 + Math.sin(t * 2.8) * 7;
    const floatR = Math.sin(t * 2.1) * 4;
    paperPlaneG.setAttribute('transform', 'translate(0,' + floatY.toFixed(1) + ') rotate(' + floatR.toFixed(1) + ')');

    const brU = easeOutCubic(clamp01((lt - 4.80) / 1.10));
    bridgeLine.setAttribute('stroke-dashoffset', (1 - brU).toFixed(3));
    bridgeLine.setAttribute('opacity', (brU <= 0.01 ? 0 : 1).toFixed(2));
    if (lt >= 4.85) {
      const du = (lt - 4.85) % 1.6 / 1.6;
      const bx = (1 - du) * (1 - du) * 655 + 2 * (1 - du) * du * 925 + du * du * 1195;
      const by = (1 - du) * (1 - du) * 380 + 2 * (1 - du) * du * 295 + du * du * 380;
      bridgeDot.setAttribute('cx', bx.toFixed(1));
      bridgeDot.setAttribute('cy', by.toFixed(1));
      bridgeDot.setAttribute('opacity', (Math.sin(du * Math.PI) * 0.92).toFixed(3));
    } else {
      bridgeDot.setAttribute('opacity', '0');
    }

    animateOfficeTourRaka(raka, t, B, {
      walks: [
        { t0: B + 4.85, t1: B + 6.85, x0: 280, x1: 900, y0: 798, y1: 798 }
      ],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.15, dur: 0.80, pose: 'pointRight' },
        { t: B + 3.80, dur: 0.80, pose: 'ponderChin' },
        { t: B + 6.85, dur: 0.80, pose: 'presentRight' },
        { t: B + 8.80, dur: 0.85, pose: 'confidentChest' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 5.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 7.60, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 12 · B08 (Slot 11: 165.0..180.0s | Video 01:27.54 – 01:37.68 · dur = 10.14s)
   VO: "Sebuah opsi yang murah dan cepat diterapkan tetap perlu dinilai dulu bagaimana pengaruhnya
        terhadap pengalaman pelanggan setelah diterapkan, sebelum benar-benar diajukan."
   CHARACTER ACTIVITY & CUSTOMER IMPACT STORY SCENE (`Raka Left x = 240`, `3 Story Stations x = 590 / 960 / 1330`, `Pelanggan Kak Sari Right x = 1680`):
=========================================================================== */
{
  const B = 165.0;
  const s = createStage('b08_identified_gap_details_inventory', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_experience_glass_pavilion', ['← RUANG 10 · SUDUT PANDANG', '→ RUANG 12 · RANTAI SOLUSI']);

  const raka = mkInsightChar(env.hero, 240, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const customerChar = mkInsightChar(env.hero, 1680, 798, 0.88, 'customer_f', -1, { withTablet: false, withPhone: false });

  // Connecting Flow Line across the 3 Customer Impact Story Stations (`x = 590 -> 960 -> 1330, y = 435`)
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', '#2796A3', B + 1.15, 1.35, 4.8);

  // Station 1 (`x = 590, y = 435`, `B + 0.45s`): 1. Opsi Murah & Cepat
  const stCheap = drawPedestalOrbitalStation(env.hero, 590, 435, 86, GOLD_ACCENT, '', '1. Opsi Murah & Cepat', 'Kandidat Solusi Awal', B + 0.45, false, null);
  drawUseCaseSceneInCircle(stCheap, 'th06_feasibility_test', 86, B, B + 0.45);

  // Station 2 (`x = 960, y = 435`, `B + 3.25s`): 2. Uji Dampak Pelanggan
  const stCxTest = drawPedestalOrbitalStation(env.hero, 960, 435, 86, '#2796A3', '', '2. Uji Dampak Pelanggan', 'Pengalaman Saat Dipakai', B + 3.25, false, 'check');
  drawUseCaseSceneInCircle(stCxTest, 'b09_tested_solution', 86, B, B + 3.25);

  // Station 3 (`x = 1330, y = 435`, `B + 7.15s`): 3. Layak Diajukan ✓
  const stSubmit = drawPedestalOrbitalStation(env.hero, 1330, 435, 86, MINT_OK, '', '3. Layak Diajukan', 'Terbukti Nyaman & Efektif', B + 7.15, true, 'check');
  drawUseCaseSceneInCircle(stSubmit, 'b11_handover_dispatch', 86, B, B + 7.15);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.25, dur: 0.75, pose: 'pointRight' },
        { t: B + 7.15, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(customerChar, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 3.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 7.25, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 13 · B09 (Slot 12: 180.0..195.0s | Video 01:37.68 – 01:47.52 · dur = 9.84s)
   VO: "penetapan skala prioritas, hingga alternatif solusi penutupan kesenjangan beserta rekomendasinya,"
   CHARACTER SCENE LAYOUT G — ASCENDING 3-STEP GALLERY WITH RAKA ON THE RIGHT (`x = 1585 facing LEFT`):
=========================================================================== */
{
  const B = 180.0;
  const s = createStage('b09_priority_to_solution_alternatives_chain', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_experience_glass_pavilion', ['← RUANG 11 · UJI DAMPAK', '→ RUANG 13 · LAPORAN']);

  // Raka stands on the RIGHT (`x = 1585, y = 798, facing = -1` looking left at the ascending 3-step chain!)
  const raka = mkInsightChar(env.hero, 1585, 798, 0.94, 'raka', -1, { withTablet: false, withPhone: false });

  // Sweeping S-Curve Synthesis Track connecting 3 Ascending Pedestal Orbital Stations (`x = 390, 790, 1190` — 400px apart!)
  const goldArc = PA('M 390 430 C 590 430, 590 375, 790 375 C 990 375, 990 320, 1190 320', 'none', env.hero, {
    stroke: GOLD_ACCENT, 'stroke-width': 6.0, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });

  const st1 = drawPedestalOrbitalStation(env.hero, 390, 505, 88, '#2796A3', '', '1. Identifikasi Gap', 'Rincian Masalah CRM', B + 0.35, false, 'check');
  drawUseCaseSceneInCircle(st1, 'b09_gap_inventory', 88, B, B + 0.35);

  const st2 = drawPedestalOrbitalStation(env.hero, 790, 450, 88, GOLD_ACCENT, '', '2. Skala Prioritas', 'Urutan Kepentingan', B + 1.85, false, 'check');
  drawUseCaseSceneInCircle(st2, 'b09_priority_matrix', 88, B, B + 1.85);

  const st3 = drawPedestalOrbitalStation(env.hero, 1190, 395, 88, MINT_OK, '', '3. Solusi & Rekomendasi', 'Opsi Teruji Kelayakan', B + 3.25, true, 'check');
  drawUseCaseSceneInCircle(st3, 'b09_tested_solution', 88, B, B + 3.25);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    goldArc.setAttribute('stroke-dashoffset', (1 - easeOutCubic(clamp01((lt - 0.85) / 3.20))).toFixed(3));

    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.55, dur: 0.70, pose: 'pointLeft' },
        { t: B + 3.25, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
  });
}

/* ============================================================================
   BLOK 14 · B10 (Slot 13: 195.0..210.0s | Video 01:47.52 – 01:58.55 · dur = 11.03s)
   VO: "pada akhirnya dituangkan dalam satu laporan rekomendasi yang merangkum kesenjangan yang ditemukan,
        prioritasnya, opsi penutupan yang diajukan, serta penilaian kelayakan dan dampaknya."
   CHARACTER ACTIVITY & 4-PILLAR REPORT ASSEMBLY SCENE (`Raka Left x = 225`, `4-Quadrant Report Hub Center x = 960`, `Nadia Right x = 1695`):
=========================================================================== */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 12 · RANTAI SOLUSI', '→ RUANG 14 · PENYERAHAN']);

  const raka = mkInsightChar(env.hero, 195, 798, 0.86, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1725, 798, 0.86, 'nadia', -1, { withTablet: false, withPhone: false });

  // Centered Radial 4-Quadrant Blueprint Hub (`cx = 960, cy = 445` — Clean solid animated connectors, 0% overlap with Raka & Nadia!)
  const hubG = G({ transform: 'translate(960, 445)' }, env.hero);
  addOfficeMetaphorContour(hubG, 'M -90 -40 C -150 -100 -180 -150 -215 -150', '#2796A3', B + 3.35, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M  90 -40 C  150 -100  180 -150  215 -150', GOLD_ACCENT, B + 5.55, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M -90  40 C -150  100 -180  150 -215  150', '#2796A3', B + 6.70, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M  90  40 C  150  100  180  150  215  150', MINT_OK, B + 8.65, 0.55, 3.8, false);

  // Central Circular Blueprint Core (`B + 1.45s`, `r = 86`, animated report scene inside circle!)
  const coreDoc = drawKineticOrbitalNode(hubG, 0, 0, 86, GOLD_ACCENT, '', 'Laporan Rekomendasi', 'Dokumen Keluaran Inti', B + 1.45, true);
  drawUseCaseSceneInCircle(coreDoc, 'b10_master_report_core', 86, B, B + 1.45);
  drawAnimCheck(coreDoc, 68, -68, B + 2.20, 17, WHITE, MINT_OK);

  // 4 Symmetrical Quadrant Editorial Cards at `x = ±370, y = ±150` (`w = 310, h = 66` — 90px+ clear of Raka's hand!)
  drawEditorialRibbon(hubG, -370, -150, 310, 66, '01', 'Temuan Gap', 'Diagnosis Masalah', '#2796A3', B + 3.58, false, 'check');
  drawEditorialRibbon(hubG,  370, -150, 310, 66, '02', 'Skala Prioritas', 'Urutan Kepentingan', GOLD_ACCENT, B + 5.82, false, 'check');
  drawEditorialRibbon(hubG, -370,  150, 310, 66, '03', 'Opsi Penutupan', 'Fitur, Integrasi & SOP', '#2796A3', B + 6.94, false, 'check');
  drawEditorialRibbon(hubG,  370,  150, 310, 66, '04', 'Uji Kelayakan', 'Biaya, SDM & Dampak', MINT_OK, B + 8.89, true, 'check');

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.55, dur: 0.75, pose: 'pointRight' },
        { t: B + 6.90, dur: 0.75, pose: 'presentRight' }
      ]
    }, false);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.80, dur: 0.85, pose: 'presentLeft' },
      { t: B + 8.85, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 15 · TH05 (Slot 14: 210.0..225.0s | Video 01:58.55 – 02:03.51 · dur = 4.96s)
   VO: "Laporan ini disusun dengan tanggung jawab penuh atas simpulan dan rekomendasi yang diajukan,"
   CHARACTER SCENE LAYOUT H — DIRECT REPORT HANDOVER (`Raka Menyerahkan Laporan Rekomendasi CRM kepada Karakter Perempuan Nadia`):
=========================================================================== */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_for_recommendation', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 13 · LAPORAN', '→ RUANG 15 · PENYERAHAN']);

  // Raka (`x = 640 -> 768, facing = 1`) walks forward and hands over the Master Recommendation Report directly to Nadia (`x = 1152, facing = -1`)!
  const raka = mkInsightChar(env.hero, 640, 798, 0.95, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1152, 798, 0.92, 'nadia', -1, { withTablet: false, withPhone: false });

  // Bring Raka's Rarm and Nadia's Larm in front of their outfits (before head.el) so both characters' arms extend cleanly into the handover!
  if (raka.torso && raka.torso.el && raka.head && raka.head.el && raka.Rarm && raka.Rarm.el) {
    raka.torso.el.insertBefore(raka.Rarm.el, raka.head.el);
  }
  if (nadiaStand.torso && nadiaStand.torso.el && nadiaStand.head && nadiaStand.head.el && nadiaStand.Larm && nadiaStand.Larm.el) {
    nadiaStand.torso.el.insertBefore(nadiaStand.Larm.el, nadiaStand.head.el);
  }
  if (raka.Rhand && raka.Rhand.el) {
    raka.Rhand.el.setAttribute('opacity', '0');
  }

  // Top Context Editorial Card (`x = 960, y = 230` — 100% clear above Raka, Nadia & Report Handover!)
  drawEditorialRibbon(env.hero, 960, 230, 490, 66, '', 'Tanggung Jawab Penuh', 'Simpulan & Rekomendasi Teruji Diserahkan', GOLD_ACCENT, B + 0.35, true, 'check');

  // Physical Executive Recommendation Report Binder (`reportHandoverG` — Layered ABOVE both characters' arms/palms per Rule 6!)
  const reportHandoverG = G({ transform: 'translate(835, 536)', 'data-self-tf': '1' }, env.hero);
  const binderCardG = G({ 'data-self-tf': '1' }, reportHandoverG);

  // Soft elevation shadow & Navy-Teal Hardcover Portfolio (`132 x 164`, centered at `0, 0`)
  R(-66, -78, 132, 164, 'rgba(10, 22, 54, 0.22)', 14, binderCardG, { transform: 'translate(4, 7)' });
  R(-66, -82, 132, 164, '#12244E', 14, binderCardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-66, -82, 20, 164, '#2796A3', 10, binderCardG);
  // Crisp White Inner Report Document Sheet (`98 x 142`)
  R(-42, -71, 98, 142, '#FFFFFF', 9, binderCardG);
  R(-34, -61, 82, 18, '#2796A3', 5, binderCardG);
  TX(7, -48, 'LAPORAN CRM', 9.5, WHITE, binderCardG, { weight: 600, 'letter-spacing': '0.05em' });
  // 4 Structured Summary Rows inside Report Sheet (Gap, Prioritas, Opsi, Kelayakan)
  R(-34, -34, 54, 6.5, '#152754', 3, binderCardG);
  R(-34, -22, 76, 5.5, '#7E99B4', 2.5, binderCardG);
  R(-34, -10, 68, 5.5, '#2796A3', 2.5, binderCardG);
  R(-34,   2, 74, 5.5, MINT_OK,   2.5, binderCardG);
  // Mini Analytical Bar Chart & Golden Accountability Seal on Lower Page
  R(-32,  32, 11, 18, '#2796A3', 2.5, binderCardG);
  R(-17,  24, 11, 26, GOLD_ACCENT, 2.5, binderCardG);
  R( -2,  16, 11, 34, MINT_OK, 2.5, binderCardG);
  CI(30,  34, 15, GOLD_ACCENT, binderCardG);
  CI(30,  34, 10, '#12244E', binderCardG);
  PA('M 25 34 L 28.5 37.5 L 35.5 30.5', 'none', binderCardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

  // Verified Check Badge on Report Corner (`B + 1.85s`)
  drawAnimCheck(binderCardG, 58, -74, B + 1.85, 16, WHITE, MINT_OK);

  // Rule 6: Raka's Left-Bezel Wrapping Thumb & Fingertips (`x = -66`, on top of the binder bezel!)
  const rakaGripG = G({ 'data-self-tf': '1' }, binderCardG);
  PA('M -72 -6 C -58 -12 -52 -4 -54 10 C -56 18 -66 20 -72 12 Z', '#FDFEFE', rakaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.2 });
  [-28, -17, 20, 30].forEach((fy) => {
    R(-71, fy, 11, 6.5, '#FDFEFE', 3.2, rakaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.1 });
  });

  // Rule 6: Nadia's Right-Bezel Receiving Thumb & Fingertips (`x = +66`, on top of the binder bezel as she receives it!)
  const nadiaGripG = G({ opacity: '0', 'data-self-tf': '1' }, binderCardG);
  PA('M 72 -6 C 58 -12 52 -4 54 10 C 56 18 66 20 72 12 Z', '#FDFEFE', nadiaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.2 });
  [-28, -17, 20, 30].forEach((fy) => {
    R(60, fy, 11, 6.5, '#FDFEFE', 3.2, nadiaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.1 });
  });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.15 && lt <= 4.78;

    animateOfficeTourRaka(raka, t, B, {
      walks: [
        { t0: B + 0.08, t1: B + 1.35, x0: 640, x1: 768, y0: 798, y1: 798 }
      ],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.20, dur: 0.70, pose: 'presentRight' },
        { t: B + 2.80, dur: 0.75, pose: 'presentRight' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 1.25, dur: 0.75, pose: 'presentLeft' },
      { t: B + 2.45, dur: 0.80, pose: 'presentLeft' }
    ], false);

    // Override Raka & Nadia arm kinematics smoothly for direct report handover & reception (Rule 6)!
    const handExtendU = easeInOutCubic(clamp01((lt - 0.10) / 1.25));
    const receiveU = easeInOutCubic(clamp01((lt - 0.85) / 0.85));
    const gentleBob = Math.sin(t * 2.4) * 2.2;

    if (raka.Rarm && raka.Rfore && raka.Rhand && raka.Larm && raka.Lfore) {
      raka.Rarm.r  = lerp(-54, -72, handExtendU) + Math.sin(t * 2.1) * 1.0; raka.Rarm.apply();
      raka.Rfore.r = lerp(-32, -16, handExtendU); raka.Rfore.apply();
      raka.Rhand.r = 0; raka.Rhand.apply();
      raka.Larm.r  = 14;  raka.Larm.apply();
      raka.Lfore.r = -16; raka.Lfore.apply();
    }
    if (nadiaStand.Larm && nadiaStand.Lfore && nadiaStand.Lhand && nadiaStand.Rarm && nadiaStand.Rfore) {
      nadiaStand.Larm.r  = lerp(36, 72, receiveU) - Math.sin(t * 2.1) * 1.0; nadiaStand.Larm.apply();
      nadiaStand.Lfore.r = lerp(28, 16, receiveU); nadiaStand.Lfore.apply();
      nadiaStand.Lhand.r = 0; nadiaStand.Lhand.apply();
      nadiaStand.Rarm.r  = -14; nadiaStand.Rarm.apply();
      nadiaStand.Rfore.r = 16;  nadiaStand.Rfore.apply();
      if (nadiaStand.Lhand.el) {
        nadiaStand.Lhand.el.setAttribute('opacity', (1 - receiveU).toFixed(2));
      }
      // Subtle approving nod from Nadia as she receives the report (`lt >= 1.85s`)
      if (lt >= 1.85 && nadiaStand.head) {
        const nodEnv = Math.sin(clamp01((lt - 1.85) / 0.95) * Math.PI * 2) * 2.8;
        nadiaStand.head.r = (nadiaStand.head.r || 0) - nodEnv;
        nadiaStand.head.apply();
      }
    }

    // Move Report Binder smoothly from Raka's walking carry (`x = 835, y = 536`) into the central handover (`x = 960, y = 526`)!
    const passU = easeInOutCubic(clamp01((lt - 0.08) / 1.45));
    const repX = lerp(835, 960, passU);
    const repY = lerp(536, 526, passU) + gentleBob;
    const repTilt = lerp(-4.5, 0.0, passU);
    reportHandoverG.setAttribute('transform', 'translate(' + repX.toFixed(1) + ',' + repY.toFixed(1) + ') rotate(' + repTilt.toFixed(2) + ')');
    nadiaGripG.setAttribute('opacity', receiveU.toFixed(3));
  });
}

/* ============================================================================
   BLOK 16 · B11 (Slot 15: 225.0..240.0s | Video 02:03.51 – 02:10.27 · dur = 6.76s)
   VO: "siap disampaikan langsung kepada pelanggan atau organisasi sebagai keluaran akhir dari keseluruhan proses analisis."
   CHARACTER SCENE LAYOUT I — EXECUTIVE HANDOVER LOBBY (`Raka Left x = 355` → `Output Hub x = 760` → `Stakeholder & Customer on Right`):
=========================================================================== */
{
  const B = 225.0;
  const s = createStage('b11_direct_delivery_to_customer_and_organization', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 14 · AKUNTABILITAS', '→ RUANG 16 · AUDITORIUM']);

  const raka = mkInsightChar(env.hero, 355, 798, 0.94, 'raka', 1, { withTablet: false, withPhone: false });
  const orgExecDesk = mkSeatedWorkstationActor(env.hero, 1435, 798, 0.80, 'analyst_m', -1, { monCol: GOLD_ACCENT });
  const custRepDesk = mkSeatedWorkstationActor(env.hero, 1735, 798, 0.80, 'customer_f', -1, { monCol: MINT_OK });

  const handG = G({ transform: 'translate(785, 445)' }, env.hero);
  const outOrb = drawKineticOrbitalNode(handG, -140, 0, 86, GOLD_ACCENT, '', 'Keluaran Akhir', 'Siap Diserahkan', B + 0.25, true);
  drawUseCaseSceneInCircle(outOrb, 'b11_handover_dispatch', 86, B, B + 0.25);
  drawAnimCheck(outOrb, 68, -68, B + 1.05, 16, WHITE, MINT_OK);

  addOfficeMetaphorContour(handG, 'M -40 -20 C 30 -85 60 -85 115 -85 M -40 20 C 30 85 60 85 115 85', '#2796A3', B + 1.45, 1.05, 5.0);
  const delivDot1 = CI(-40, -20, 6.5, GOLD_ACCENT, handG, { opacity: '0' });
  const delivDot2 = CI(-40,  20, 6.5, MINT_OK, handG, { opacity: '0' });

  drawEditorialRibbon(handG, 295, -85, 330, 68, '01', 'Organisasi', 'Keputusan Manajemen', GOLD_ACCENT, B + 1.50, false, 'check');
  drawEditorialRibbon(handG, 295,  85, 330, 68, '02', 'Pelanggan', 'Layanan Lebih Nyaman', MINT_OK, B + 1.85, true, 'check');

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    if (lt >= 1.50) {
      const u1 = ((lt - 1.50) * 0.75) % 1;
      const u2 = ((lt - 1.50) * 0.75 + 0.45) % 1;
      delivDot1.setAttribute('cx', lerp(-40, 115, u1).toFixed(1));
      delivDot1.setAttribute('cy', lerp(-20, -85, easeOutCubic(u1)).toFixed(1));
      delivDot1.setAttribute('opacity', (Math.sin(u1 * Math.PI) * 0.90).toFixed(3));
      delivDot2.setAttribute('cx', lerp(-40, 115, u2).toFixed(1));
      delivDot2.setAttribute('cy', lerp(20, 85, easeOutCubic(u2)).toFixed(1));
      delivDot2.setAttribute('opacity', (Math.sin(u2 * Math.PI) * 0.90).toFixed(3));
    } else {
      delivDot1.setAttribute('opacity', '0');
      delivDot2.setAttribute('opacity', '0');
    }
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.45, dur: 0.75, pose: 'pointRight' },
        { t: B + 3.40, dur: 0.75, pose: 'presentBoth' },
        { t: B + 5.20, dur: 0.75, pose: 'confidentChest' }
      ]
    }, false);

    animateLeadPresenter(orgExecDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.60, dur: 0.85, pose: 'presentLeft' },
      { t: B + 3.90, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
    animateLeadPresenter(custRepDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
      { t: B + 1.80, dur: 0.85, pose: 'presentLeft' },
      { t: B + 4.10, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 17 · TH06 (Slot 16: 240.0..255.0s | Video 02:10.27 – 02:23.50 · dur = 13.23s)
   VO: "Rekomendasi penutupan kesenjangan yang baik menerjemahkan temuan menjadi opsi konkret,
        dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan,
        lalu dirangkum dalam laporan yang siap ditindaklanjuti."
   CHARACTER ACTIVITY & 3-PILLAR EXECUTIVE SYNTHESIS SCENE (`Raka Left x = 225`, `3 Pedestals x = 590 / 960 / 1330`, `Nadia Right x = 1695`):
=========================================================================== */
{
  const B = 240.0;
  const s = createStage('th06_closing_recommendation_synthesis', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 15 · PENYERAHAN', '→ PLAZA TIM CRM']);

  const raka = mkInsightChar(env.hero, 225, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1695, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Connecting Flow Line across the 3 Grand Pillar Stations (`x = 590 -> 960 -> 1330, y = 435`)
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', '#2796A3', B + 2.50, 1.40, 5.0);

  // Pillar 1 (`x = 590, y = 435`, `B + 2.37s`): Opsi Tindakan Konkret — Animated Use-Case Scene
  const s1 = drawPedestalOrbitalStation(env.hero, 590, 435, 92, '#2796A3', '', '1. Opsi Konkret', 'Terjemahan Temuan Gap', B + 2.37, false, 'check');
  drawUseCaseSceneInCircle(s1, 'th06_concrete_options', 92, B, B + 2.37);

  // Pillar 2 (`x = 960, y = 435`, `B + 5.39s`): Uji Kelayakan 3 Dimensi — Animated Use-Case Scene
  const s2 = drawPedestalOrbitalStation(env.hero, 960, 435, 92, GOLD_ACCENT, '', '2. Uji Kelayakan', 'Biaya, Kesiapan & Dampak CX', B + 5.39, false, 'check');
  drawUseCaseSceneInCircle(s2, 'th06_feasibility_test', 92, B, B + 5.39);

  // Pillar 3 (`x = 1330, y = 435`, `B + 10.02s`): Laporan Rekomendasi Akhir — Animated Use-Case Scene
  const s3 = drawPedestalOrbitalStation(env.hero, 1330, 435, 92, MINT_OK, '', '3. Laporan Akhir', 'Siap Ditindaklanjuti', B + 10.02, true, 'check');
  drawUseCaseSceneInCircle(s3, 'th06_final_report', 92, B, B + 10.02);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.20 && lt <= 12.80;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.37, dur: 0.75, pose: 'pointRight' },
        { t: B + 5.39, dur: 0.75, pose: 'presentRight' },
        { t: B + 10.02, dur: 0.75, pose: 'presentBoth' }
      ]
    }, speaking);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 10.10, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 18 · TH07 (Slot 17: 255.0..270.0s | Video 02:23.50 – 02:28.60 · dur = 5.10s)
   VO: "Sampai jumpa di video lainnya."
   CHARACTER SCENE LAYOUT J — STANDING 3-CHARACTER TEAM FINALE PLAZA (`Nadia Left x = 620`, `Raka Center x = 960`, `Agen CS Right x = 1300`):
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_command_finale_outro', B, B + 14.95, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 16 · AUDITORIUM', 'PLAZA TIM CRM ✓']);

  const nadiaStand = mkInsightChar(env.hero, 620, 798, 0.90, 'nadia', 1, { frontGaze: true, withTablet: false, withPhone: false });
  const raka = mkInsightChar(env.hero, 960, 798, 0.98, 'raka', 1, { frontGaze: true, withTablet: false, withPhone: false });
  const csStand = mkInsightChar(env.hero, 1300, 798, 0.90, 'cs_agent', -1, { frontGaze: true, withTablet: false, withPhone: false });

  // Clean Solid Sign-Off Pill (`Sampai Jumpa!` ONLY — Solid fill, zero subtitle, zero checkmark, zero bullet dot, zero stroke!)
  const signOffWrap = G({ transform: 'translate(960, 238)' }, env.hero);
  const signOffRev = REV(signOffWrap, B + 0.35, 0, 12);
  const signOffFloat = G({ 'data-self-tf': '1' }, signOffRev);
  R(-132, -28, 264, 56, '#122044', 14, signOffFloat, { filter: 'url(#cardShadow)' });
  TX(0, 7, 'Sampai Jumpa!', 21.5, WHITE, signOffFloat, { weight: 600, 'letter-spacing': '0.036em' });
  drawFlatStarSparkle(env.hero, 480, 280, 14, GOLD_ACCENT, 0.2);
  drawFlatStarSparkle(env.hero, 1440, 260, 12, '#2796A3', 1.4);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.05 && lt <= 1.80;
    const sBob = (Math.sin(t * 2.2) * 2.2).toFixed(2);
    signOffFloat.setAttribute('transform', 'translate(0,' + sBob + ')');
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 0.55, dur: 0.75, pose: 'wave' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 0.65, dur: 0.85, pose: 'wave' }
    ], false);
    animateLeadPresenter(csStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 0.75, dur: 0.85, pose: 'wave' }
    ], false);
  });
}

/* ============================================================================
   VARIED STORYLINE CAMERA CHOREOGRAPHY (`KEYS[st.id]` + `camNull`)
   - Setiap scene memiliki titik fokus & gerakan kamera yang berbeda sesuai layout:
     Wide Corridor Track, Right-Inspector Pan, Close-Up Hero Push-In, Full-Focus
     Blueprint/Matrix Scans, Split-Screen Reveal, dan Centered Radial Pull-Back.
============================================================================ */
const KEYS = {
  // 01: Left-to-Center Corridor Walk -> Smooth Wide Reveal -> Outgoing Pan Right
  th01_gap_and_priority_not_enough: [
    { t: 0.00,  cx: 750,  cy: 495, z: 1.10 },
    { t: 2.80,  cx: 885,  cy: 492, z: 1.04 },
    { t: 5.60,  cx: 960,  cy: 495, z: 1.00 },
    { t: 7.20,  cx: 960,  cy: 495, z: 1.00 },
    { t: 9.20,  cx: 1035, cy: 495, z: 1.06 }
  ],
  // 02: Flipped Right-Side Inspector -> Left-to-Center Track -> Outgoing Push
  b01_findings_without_options_zero_value: [
    { t: 15.00, cx: 875,  cy: 495, z: 1.08 },
    { t: 17.80, cx: 960,  cy: 495, z: 1.00 },
    { t: 20.10, cx: 960,  cy: 495, z: 1.00 },
    { t: 22.00, cx: 1010, cy: 490, z: 1.06 }
  ],
  // 03: Medium Close-Up Hero & Strategy Compass -> Pull-Back -> Outgoing Push to Compass
  th02_actionable_recommendation_compass: [
    { t: 30.00, cx: 910,  cy: 485, z: 1.09 },
    { t: 32.50, cx: 960,  cy: 490, z: 1.00 },
    { t: 34.00, cx: 960,  cy: 490, z: 1.00 },
    { t: 35.80, cx: 960,  cy: 485, z: 1.06 }
  ],
  // 04: Full-Focus Infographic 1 (Blueprint Translation) -> Left-to-Right Scan -> Outgoing Glide
  b02_translate_prioritized_gap_to_options: [
    { t: 45.00, cx: 850,  cy: 505, z: 1.08 },
    { t: 48.20, cx: 960,  cy: 505, z: 1.00 },
    { t: 51.60, cx: 960,  cy: 505, z: 1.00 },
    { t: 53.60, cx: 1020, cy: 505, z: 1.05 }
  ],
  // 05: Full-Focus Infographic 2 (Dual-Module Architecture) -> Left Module to Right Hub Track
  b03_feature_upgrade_and_system_integration: [
    { t: 60.00, cx: 840,  cy: 505, z: 1.08 },
    { t: 64.50, cx: 960,  cy: 505, z: 1.00 },
    { t: 69.80, cx: 960,  cy: 505, z: 1.00 },
    { t: 72.40, cx: 1020, cy: 505, z: 1.05 }
  ],
  // 06: 3-Character Workshop -> Right-to-Center Track -> Outgoing Glide Left
  b04_workflow_adjustment_and_user_training: [
    { t: 75.00, cx: 1030, cy: 495, z: 1.08 },
    { t: 77.60, cx: 960,  cy: 495, z: 1.00 },
    { t: 79.30, cx: 960,  cy: 495, z: 1.00 },
    { t: 81.10, cx: 905,  cy: 495, z: 1.06 }
  ],
  // 07: Full-Focus Infographic 3 (IT Architecture Warning) -> Left-to-Center Track -> Outgoing Push
  b05_customization_maintenance_complexity_risk: [
    { t: 90.00, cx: 860,  cy: 500, z: 1.08 },
    { t: 93.20, cx: 960,  cy: 500, z: 1.00 },
    { t: 95.60, cx: 960,  cy: 500, z: 1.00 },
    { t: 97.50, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 08: Full-Focus Infographic 4 (50/50 Split Comparison) -> Left SOP Zone to Full Arena
  b06_proportional_workflow_vs_customization_split: [
    { t: 105.0, cx: 835,  cy: 510, z: 1.08 },
    { t: 109.8, cx: 960,  cy: 510, z: 1.00 },
    { t: 115.6, cx: 960,  cy: 510, z: 1.00 },
    { t: 117.8, cx: 1015, cy: 505, z: 1.05 }
  ],
  // 09: Over-The-Shoulder Boardroom -> Pull-Back Over Audience Shoulders -> Outgoing Push to Easel
  th03_feasibility_assessment_gate_ots: [
    { t: 120.0, cx: 905,  cy: 485, z: 1.08 },
    { t: 123.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 125.6, cx: 960,  cy: 495, z: 1.00 },
    { t: 127.6, cx: 895,  cy: 490, z: 1.05 }
  ],
  // 10: Full-Focus Infographic 5 (3-Column Feasibility Matrix) -> Column 1-2-3 Scan
  b07_three_feasibility_dimensions_scale: [
    { t: 135.0, cx: 840,  cy: 500, z: 1.08 },
    { t: 140.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 145.6, cx: 960,  cy: 500, z: 1.00 },
    { t: 147.8, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 11: Cross-Stage Bridge Walk -> Tracks Raka Walking from Left Theory to Right Launchpad
  th04_not_just_ideal_on_paper_but_realistic: [
    { t: 150.0, cx: 825,  cy: 495, z: 1.09 },
    { t: 155.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 160.4, cx: 960,  cy: 495, z: 1.00 },
    { t: 162.6, cx: 1020, cy: 490, z: 1.05 }
  ],
  // 12: Full-Focus Infographic 6 (Radar Scanner & 3 Breakdown Cards) -> Left Radar to Full Inventory
  b08_identified_gap_details_inventory: [
    { t: 165.0, cx: 845,  cy: 500, z: 1.08 },
    { t: 169.4, cx: 960,  cy: 500, z: 1.00 },
    { t: 175.0, cx: 960,  cy: 500, z: 1.00 },
    { t: 177.2, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 13: Ascending 3-Step Gallery with Raka on Right -> Horizontal Track Across 3 Pillars
  b09_priority_to_solution_alternatives_chain: [
    { t: 180.0, cx: 840,  cy: 490, z: 1.08 },
    { t: 184.8, cx: 960,  cy: 490, z: 1.00 },
    { t: 189.8, cx: 960,  cy: 490, z: 1.00 },
    { t: 192.0, cx: 1015, cy: 490, z: 1.05 }
  ],
  // 14: Full-Focus Infographic 7 (Centered 4-Quadrant Master Report) -> Dolly-Out Reveal
  b10_four_pillars_recommendation_report: [
    { t: 195.0, cx: 960,  cy: 515, z: 1.09 },
    { t: 200.5, cx: 960,  cy: 515, z: 1.00 },
    { t: 206.6, cx: 960,  cy: 515, z: 1.00 },
    { t: 208.8, cx: 960,  cy: 510, z: 1.05 }
  ],
  // 15: Symmetrical Center-Podium Duo (Raka + Shield + Nadia) -> Pull-Back Reveal -> Outgoing Pan
  th05_full_accountability_for_recommendation: [
    { t: 210.0, cx: 960,  cy: 485, z: 1.08 },
    { t: 213.0, cx: 960,  cy: 495, z: 1.00 },
    { t: 215.4, cx: 960,  cy: 495, z: 1.00 },
    { t: 217.5, cx: 910,  cy: 495, z: 1.05 }
  ],
  // 16: Executive Handover -> Left-to-Center Delivery Track -> Outgoing Push
  b11_direct_delivery_to_customer_and_organization: [
    { t: 225.0, cx: 865,  cy: 495, z: 1.08 },
    { t: 228.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 230.6, cx: 960,  cy: 495, z: 1.00 },
    { t: 232.6, cx: 1015, cy: 495, z: 1.05 }
  ],
  // 17: Full-Focus Infographic 8 (Grand 3-Pillar Executive Summary Board) -> Pillar 1-2-3 Scan
  th06_closing_recommendation_synthesis: [
    { t: 240.0, cx: 840,  cy: 500, z: 1.08 },
    { t: 246.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 252.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 254.4, cx: 960,  cy: 495, z: 1.05 }
  ],
  // 18: Standing 3-Character Plaza Finale -> Smooth Pull-Back to Full Team Wave
  th07_command_finale_outro: [
    { t: 255.0, cx: 960,  cy: 490, z: 1.08 },
    { t: 257.8, cx: 960,  cy: 495, z: 1.00 },
    { t: 269.9, cx: 960,  cy: 495, z: 1.00 }
  ]
};

const camNull = {
  x: 960, y: 500, z: 1.00,
  evalAt(kfs, t) {
    if (!kfs || !kfs.length) return { cx: 960, cy: 500, z: 1.00 };
    if (t <= kfs[0].t) return kfs[0];
    if (t >= kfs[kfs.length - 1].t) return kfs[kfs.length - 1];
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (t >= a.t && t <= b.t) {
        const dur = Math.max(0.0001, b.t - a.t);
        const u = easeInOutCubic(clamp01((t - a.t) / dur));
        return {
          cx: lerp(a.cx, b.cx, u),
          cy: lerp(a.cy, b.cy, u),
          z:  lerp(a.z,  b.z,  u)
        };
      }
    }
    return kfs[kfs.length - 1];
  }
};
