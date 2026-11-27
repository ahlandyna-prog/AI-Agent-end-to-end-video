/* ============================================================================
   BLOK 10 · B07 (Slot 9: 135.0..150.0s | Video 01:06.65 – 01:20.02 · dur = 13.37s)
   VO: "Penilaian ini mencakup estimasi biaya dan waktu implementasi, kesiapan sumber daya manusia
        yang akan menjalankannya, serta keselarasan opsi tersebut dengan rancangan solusi CRM yang sudah ditetapkan sebelumnya."
   ANALOGI 3 ALTAR UJI KELAYAKAN DI AULA DUNGEON ("KOK BISA?" 3 PHYSICAL CHECKPOINTS — 0% UI):
   - Pos 1 (lt=0.55s, Kiri): Peti Koin Emas Terbuka & Jam Pasir Kristal Mengalir di Atas Altar Batu (Biaya & Waktu ✓)
   - Pos 2 (lt=4.75s, Tengah): Petualang Nadia & Artificer Mengangkat Kunci Inggris Guild & Palu Tempa Emas (Kesiapan SDM ✓)
   - Pos 3 (lt=8.00s, Kanan): Raka Memutar Kunci Master Emas Raksasa Masuk ke Lubang Kunci Gerbang Rune CRM (Keselarasan Rancangan ✓)
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_criteria', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'meadow_day');

  // Carved Dungeon Stone Causeway with Glowing Rune Conduit sitting flush on `y = 768`!
  R(155, 735, 1610, 34, KB_STONE_MID, 8, env.bgMid, { stroke: KB_STONE_LIGHT, 'stroke-width': 2.8 });
  PA('M 260 752 L 1660 752', 'none', env.bgMid, {
    stroke: GOLD_ACCENT,
    'stroke-width': 6,
    'stroke-dasharray': '22 16',
    'stroke-linecap': 'round'
  });
  drawArcaneBlueprintOverlay(env.bgMid, 960, 495, 1460, 415, B + 0.50, [
    { x: -550, y: 25, t: B + 0.65, col: TEAL_LIGHT  },
    { x:    0, y: 25, t: B + 4.80, col: GOLD_ACCENT },
    { x:  565, y: 25, t: B + 8.05, col: MINT_OK     }
  ], TEAL_LIGHT);

  // 1. CHECKPOINT 1 (`lt = 0.55s`, `cx = 410`): Dungeon Treasury Altar — Open Gold Coin Chest & Flowing Crystal Hourglass
  const cp1 = G({ transform: 'translate(410, 520)' }, env.hero);
  // Carved Stone Altar Pedestal with Runes (`520 + 215 = 735` flush on causeway!)
  PA('M -165 215 L -138 92 L 138 92 L 165 215 Z', KB_STONE_MID, cp1, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-152, 78, 304, 24, TEAL_LIGHT, 10, cp1, { stroke: WHITE, 'stroke-width': 2.0 });
  for (let i = -2; i <= 2; i++) {
    R(i * 48 - 16, 128, 32, 18, KB_STONE_DARK, 4, cp1, { stroke: 'rgba(92, 225, 230, 0.35)', 'stroke-width': 1.5 });
  }
  // Open Iron-Bound Treasure Chest overflowing with Gold Coins (Left of altar)
  const chestG = G({ transform: 'translate(-68, 18)' }, cp1);
  R(-54, 10, 108, 52, KB_WOOD_DARK, 8, chestG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  PA('M -56 10 Q 0 -22 56 10 Z', KB_WOOD_LIGHT, chestG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  [-32, -12, 10, 28, -20, 4].forEach((cx, idx) => {
    CI(cx, 6 - (idx % 3) * 8, 12, GOLD_ACCENT, chestG, { stroke: WHITE, 'stroke-width': 1.8 });
  });
  R(-12, 24, 24, 20, GOLD_ACCENT, 5, chestG, { stroke: NAVY_DEEP, 'stroke-width': 2.0 });
  // Flowing Crystal Sand Hourglass in Ornate Brass Frame (Right of altar)
  const hg = G({ transform: 'translate(68, 4)' }, cp1);
  R(-46, -86, 92, 14, GOLD_ACCENT, 7, hg, { stroke: WHITE, 'stroke-width': 2.0 });
  R(-46,  62, 92, 14, GOLD_ACCENT, 7, hg, { stroke: WHITE, 'stroke-width': 2.0 });
  LN('M -38 -72 L -38 62 M 38 -72 L 38 62', GOLD_ACCENT, 3.2, hg);
  PA('M -34 -72 L 34 -72 L 7 -5 L 34 62 L -34 62 L -7 -5 Z', 'rgba(92, 225, 230, 0.24)', hg, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.2,
    'stroke-linejoin': 'round'
  });
  PA('M -22 -48 L 22 -48 L 0 -8 Z', GOLD_ACCENT, hg);
  const sandStream = LN('M 0 -8 L 0 48', GOLD_ACCENT, 3.5, hg, { 'stroke-dasharray': '6 5' });
  PA('M -28 58 L 28 58 L 0 20 Z', GOLD_ACCENT, hg);
  drawAnimCheck(cp1, 0, -242, B + 2.85, 26, WHITE, MINT_OK);
  REV(cp1, B + 0.55, 0, 24);
  drawCrmUseCaseCard(env.hero, 410, 275, 244, 88, B + 0.72, 'budget_timeline', 'ESTIMASI BIAYA & WAKTU', TEAL_LIGHT);
  drawMotionKeywordBadge(env.hero, 410, 198, B + 0.85, '1. BIAYA & WAKTU', '', TEAL_LIGHT);

  // 2. CHECKPOINT 2 (`lt = 4.75s`, `cx = 960`): Guild Forge Altar — Adventurer Nadia & Artificer Flanking the Anvil (Zero Face Overlap!)
  const cp2 = G({ transform: 'translate(960, 520)' }, env.hero);
  PA('M -185 215 L -155 92 L 155 92 L 185 215 Z', KB_STONE_MID, cp2, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-172, 78, 344, 24, GOLD_ACCENT, 10, cp2, { stroke: WHITE, 'stroke-width': 2.0 });
  // Forged Iron Anvil in center of Altar 2 (`x = 0`)
  PA('M -42 78 L -28 38 L 28 38 L 42 78 Z', '#22314E', cp2, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  PA('M -58 38 L 48 38 L 68 22 L 48 14 L -42 14 Z', '#334870', cp2, { stroke: WHITE, 'stroke-width': 2.2 });
  // Adventurer Nadia & Artificer flanking the anvil cleanly (`x = -132` and `x = +132`, zero overlap!)
  const crewChar = mkInsightChar(cp2, -132, 78, 0.66, 'nadia', 1);
  const artChar  = mkInsightChar(cp2,  132, 78, 0.66, 'agent_cs', -1);
  // Floating Crossed Golden Guild Wrench & Master Forge Hammer Crest centered above the Anvil (`0, -68`)
  const wrenchG = G({ transform: 'translate(0, -68)', 'data-self-tf': '1' }, cp2);
  CI(0, 0, 44, '#152B59', wrenchG, { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  R(-7, -30, 14, 60, GOLD_ACCENT, 6, wrenchG, { stroke: WHITE, 'stroke-width': 2.0, transform: 'rotate(-28)' });
  R(-22, -32, 44, 18, TEAL_LIGHT, 6, wrenchG, { stroke: WHITE, 'stroke-width': 2.0, transform: 'rotate(28)' });
  drawAnimCheck(cp2, 0, -285, B + 6.45, 26, WHITE, MINT_OK);
  REV(cp2, B + 4.75, 0, 24);
  drawCrmUseCaseCard(env.hero, 960, 222, 244, 88, B + 4.92, 'hr_readiness', 'KESIAPAN KOMPETENSI SDM', GOLD_ACCENT);
  drawMotionKeywordBadge(env.hero, 960, 145, B + 5.05, '2. KESIAPAN SDM', '', GOLD_ACCENT);

  // 3. CHECKPOINT 3 (`lt = 8.00s`, `cx = 1525`): Ancient Dungeon Master Gate — Raka Walking Across All 3 Altars to Turn the Master Key!
  const cp3 = G({ transform: 'translate(1525, 520)' }, env.hero);
  PA('M -175 215 L -145 92 L 145 92 L 175 215 Z', KB_STONE_MID, cp3, {
    stroke: MINT_OK,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-158, 78, 316, 24, MINT_OK, 10, cp3, { stroke: WHITE, 'stroke-width': 2.0 });
  // Stone Rune Portal Arch with Glowing CRM Keyhole
  PA('M -98 78 L -98 -98 A 98 98 0 0 1 98 -98 L 98 78 Z', '#16356C', cp3, {
    stroke: MINT_OK,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  CI(22, -32, 26, '#09142B', cp3, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  PA('M 10 -16 L 34 -16 L 40 38 L 4 38 Z', '#09142B', cp3, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  // Golden Master Key sliding & turning smoothly into the keyhole
  const fitKey = drawPhysicalKey(cp3, -92, -28, 0.90, 0, GOLD_ACCENT);
  drawAnimCheck(cp3, 0, -242, B + 10.20, 26, WHITE, MINT_OK);
  REV(cp3, B + 8.00, 24, 0);
  drawCrmUseCaseCard(env.hero, 1525, 255, 254, 88, B + 8.18, 'crm_arch_fit', 'SELARAS ARSITEKTUR CRM', MINT_OK);
  drawMotionKeywordBadge(env.hero, 1525, 178, B + 8.30, '3. SELARAS RANCANGAN CRM', '', MINT_OK);
  drawMacroInsertLoupe(env.hero, 1755, 365, 52, B + 8.35, 'keylock', MINT_OK);

  // Main Character Raka standing on the Stone Causeway (`y = 735`) and walking continuously from Altar 1 -> Altar 2 -> Altar 3!
  const rakaKeyChar = mkInsightChar(env.hero, 155, 735, 0.78, 'raka', 1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    sandStream.setAttribute('stroke-dashoffset', (-lt * 24).toFixed(2));
    const bobW = Math.sin(lt * 2.4) * 4.0;
    wrenchG.setAttribute('transform', 'translate(0, ' + (-68 + bobW).toFixed(2) + ')');

    const slideK = easeInOutCubic(clamp01((lt - 8.35) / 1.15));
    const kx = lerp(-112, -30, slideK);
    const kRot = Math.sin(clamp01((lt - 9.50) / 0.65) * Math.PI) * 14;
    fitKey.setAttribute('transform', 'translate(' + kx.toFixed(2) + ', -28) rotate(' + kRot.toFixed(2) + ') scale(0.90)');

    animateLeadPresenter(crewChar, t, B, [
      { t: B + 4.75, dur: 1.50, pose: 'plantFlagHeroic' },
      { t: B + 6.25, dur: 1.80, pose: 'presentRight' }
    ], false);
    animateLeadPresenter(artChar, t, B, [
      { t: B + 4.75, dur: 1.50, pose: 'heaveLever' },
      { t: B + 6.25, dur: 1.80, pose: 'presentLeft' }
    ], false);
    animateLeadPresenter(rakaKeyChar, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 2.60, dur: 0.70, pose: 'pointRight' },
      { t: B + 8.00, dur: 0.75, pose: 'turnCompassWheel' },
      { t: B + 9.65, dur: 0.75, pose: 'pointRight' },
      { t: B + 11.40, dur: 0.60, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x:  165, y: 735 },
      { t: B + 0.95, x:  235, y: 735 },
      { t: B + 2.85, x:  235, y: 735 },
      { t: B + 4.85, x:  665, y: 735 },
      { t: B + 6.45, x:  665, y: 735 },
      { t: B + 8.55, x: 1185, y: 735 },
      { t: B + 11.35, x: 1185, y: 735 },
      { t: B + 13.30, x: 1525, y: 735 }
    ]);
  });
}

/* ============================================================================
   BLOK 11 · TH04 (Slot 10: 150.0..165.0s | Video 01:20.02 – 01:32.72 · dur = 12.70s)
   VO: "Namun, rekomendasi yang baik tidak berhenti pada aspek teknologi semata —
        penilaian dampak juga perlu dilakukan dari sudut pandang pelanggan, bukan hanya dari sudut pandang kemudahan teknis penerapannya."
   ANALOGI 2 OBSERVATORIUM DUNGEON: LENSA ASTRONOMI EMAS PELANGGAN vs PERISKOP BESI SEMPIT (0% POP-UP TEXT CARD):
   - Kanan (lt=0.85s): Periskop Besi Sempit Berjeruji yang hanya mengintip Roda Gigi Mesin Dingin (✕ di lt=9.20s)
   - Kiri-Tengah (lt=4.75s): Main Character Raka berjalan ke Podium Observatorium mengarahkan Lensa Astronomi Emas Raksasa ke Pelanggan Kak Sari (✓ di lt=6.80s)
============================================================================ */
{
  const B = 150.0;
  const s = createStage('th04_customer_perspective_vs_technical_ease', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'meadow_day');
  drawOtsForegroundSilhouette(s, 'left', TEAL_LIGHT);

  // Stone Observatory Platform for Raka on Left
  PA('M 85 775 L 115 698 L 355 698 L 385 775 Z', KB_STONE_MID, env.bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  const raka = mkInsightChar(env.hero, 95, 768, 0.90, 'raka', 1);

  // 1. RIGHT (`lt = 0.85s` on "aspek teknologi semata"): Narrow Iron Dungeon Periscope Looking Only at Cold Gears (`✕` at `lt = 9.20s`)
  const techScopeG = G({ transform: 'translate(1435, 505)' }, env.hero);
  PA('M -75 265 L -42 155 L 42 155 L 75 265 Z', '#1D253B', techScopeG, { stroke: CORAL_ALERT, 'stroke-width': 3.0 });
  CI(0, 0, 178, '#1B2238', techScopeG, { stroke: CORAL_ALERT, 'stroke-width': 7.0, filter: 'url(#cardShadow)' });
  CI(0, 0, 146, '#101626', techScopeG, { stroke: SLATE_LIGHT, 'stroke-width': 3.0 });
  const g1 = gearShape(techScopeG, -42, -22, 54, 22, 8, SLATE_LIGHT, '#101626');
  const g2 = gearShape(techScopeG,  48,  32, 46, 18, 8, CORAL_ALERT, '#101626');
  R(-138, -138, 276, 52, '#28314E', 10, techScopeG, { stroke: CORAL_ALERT, 'stroke-width': 2.0 });
  R(-138,   86, 276, 52, '#28314E', 10, techScopeG, { stroke: CORAL_ALERT, 'stroke-width': 2.0 });
  drawAnimCross(techScopeG, 140, -140, B + 9.20, 28, WHITE, CORAL_ALERT);
  REV(techScopeG, B + 0.85, 24, 0);
  drawCrmUseCaseCard(env.hero, 1435, 240, 248, 88, B + 1.05, 'tech_backend_view', 'ASPEK TEKNOLOGI SEMATA', CORAL_ALERT);
  drawMotionKeywordBadge(env.hero, 1435, 162, B + 1.20, 'KEMUDAHAN TEKNIS SAJA', '', CORAL_ALERT);

  // 2. LEFT-CENTER (`lt = 4.75s` on "sudut pandang pelanggan"): Giant Brass Astronomical Customer Lens Framing Traveler Kak Sari (`✓` at `lt = 6.80s`)
  const custLensG = G({ transform: 'translate(755, 485)' }, env.hero);
  PA('M -115 285 L -28 195 L 28 195 L 115 285 Z', KB_STONE_MID, custLensG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
  R(-265, 82, 142, 32, GOLD_ACCENT, 16, custLensG, {
    stroke: WHITE,
    'stroke-width': 3.0,
    transform: 'rotate(-26 -195 98)'
  });
  CI(0, 0, 215, '#143C6E', custLensG, { stroke: GOLD_ACCENT, 'stroke-width': 9.0, filter: 'url(#cardShadow)' });
  CI(0, 0, 192, '#1D528C', custLensG, { stroke: MINT_OK, 'stroke-width': 3.5 });
  CI(-95, -95, 34, GOLD_ACCENT, custLensG, { opacity: '0.85' });
  const custSari = mkInsightChar(custLensG, 0, 175, 0.74, 'sari', 1);
  const heartG = G({ transform: 'translate(94, -94)', 'data-self-tf': '1' }, custLensG);
  CI(0, 0, 42, MINT_OK, heartG, { stroke: WHITE, 'stroke-width': 3.0 });
  PA('M 0 18 C -24 2 -28 -16 -12 -22 C -2 -26 0 -14 0 -14 C 0 -14 2 -26 12 -22 C 28 -16 24 2 0 18 Z', WHITE, heartG);
  drawAnimCheck(custLensG, 165, -162, B + 6.80, 30, WHITE, MINT_OK);
  REV(custLensG, B + 4.75, -24, 0);
  drawCrmUseCaseCard(env.hero, 755, 195, 256, 88, B + 4.92, 'customer_cx_view', 'DAMPAK KE PELANGGAN', MINT_OK);
  drawMotionKeywordBadge(env.hero, 755, 118, B + 5.05, 'SUDUT PANDANG PELANGGAN', '', MINT_OK);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const ang = lt * 28;
    g1.setAttribute('transform', 'translate(-42, -22) rotate(' + ang.toFixed(1) + ')');
    g2.setAttribute('transform', 'translate(48, 32) rotate(' + (-ang * 1.2).toFixed(1) + ')');
    const hPulse = 1 + 0.06 * Math.sin(lt * 3.4);
    heartG.setAttribute('transform', 'translate(94, -94) scale(' + hPulse.toFixed(3) + ')');

    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'pointRight' },
      { t: B + 4.50, dur: 0.75, pose: 'inspectKneelRight' },
      { t: B + 6.60, dur: 0.75, pose: 'presentRight' },
      { t: B + 9.00, dur: 0.75, pose: 'handsOpen' },
      { t: B + 11.20, dur: 0.55, pose: 'walkAdventureRight' }
    ], true, [
      { t: B + 0.00, x:  95, y: 768 },
      { t: B + 1.15, x: 225, y: 702 },
      { t: B + 11.15, x: 225, y: 702 },
      { t: B + 12.50, x: 355, y: 702 }
    ]);
    animateLeadPresenter(custSari, t, B, [
      { t: B + 4.75, dur: 0.00, pose: 'wave' },
      { t: B + 7.25, dur: 0.75, pose: 'presentLeft' }
    ], false);
  });
}

/* ============================================================================
   BLOK 12 · B08 (Slot 11: 165.0..180.0s | Video 01:32.72 – 01:43.38 · dur = 10.66s)
   VO: "Sebuah opsi yang murah dan cepat diterapkan tetap perlu dinilai dulu bagaimana pengaruhnya
        terhadap pengalaman pelanggan setelah diterapkan, sebelum benar-benar diajukan."
   VIADUK BATU BERLENTERA YANG MENYATU DENGAN TEBING JURANG (0–7.85s) → SPLIT-SCREEN JEMBATAN KAYU PATAH (7.85s+):
   - Babak 1 (0.00–7.85s): Main Character Raka mengawal langsung Pelanggan Kak Sari menyeberangi Jembatan Viaduk Batu 3-Lengkung yang menyatu utuh dengan Tebing Kiri & Kanan (`y = 720..1240`) (✓)
   - Babak 2 (7.85s+): Split-Screen Kanan memperlihatkan Tebing Jurang (`y = 720..1240`) & Jembatan Kayu Murah-Cepat yang Patah di Tengah Jurang (✕)
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b08_cheap_fast_option_cx_simulation', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'canyon_bridge', [{ t0: 7.85, t1: 10.80 }]);

  // 1. ARCHITECTURALLY UNIFIED VIADUCT & CLIFF ABUTMENTS (`0.00..7.85s` centered at `960`, glides horizontally to `480` at 1.00x scale!)
  const safeBridgeG = G({ transform: 'translate(960, 0)', 'data-self-tf': '1' }, env.hero);

  // Left & Right Stone Cliff Bastion Abutments extending all the way to the bottom (`y = 720..1240`)
  PA('M -1040 720 L -290 720 L -290 1240 L -1040 1240 Z', '#142244', safeBridgeG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  PA('M   290 720 L 1040 720 L 1040 1240 L   290 1240 Z', '#142244', safeBridgeG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  for (let cy = 775; cy <= 1045; cy += 76) {
    LN('M -1020 ' + cy + ' L -294 ' + cy, '#0A1228', 3.0, safeBridgeG);
    LN('M   294 ' + cy + ' L 1020 ' + cy, '#0A1228', 3.0, safeBridgeG);
  }
  R(-325, 704, 42, 536, KB_STONE_DARK, 4, safeBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R( 283, 704, 42, 536, KB_STONE_DARK, 4, safeBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });

  // 3-Arch Carved Masonry Dungeon Viaduct Bridge (`x = -290..+290, y = 720..1240` — piers descend all the way into the chasm!)
  PA(
    'M -290 720 L 290 720 L 290 1240 ' +
    'L 236 1240 L 236 842 A 58 68 0 0 0 120 842 L 120 1240 ' +
    'L  58 1240 L  58 842 A 58 68 0 0 0 -58 842 L -58 1240 ' +
    'L -120 1240 L -120 842 A 58 68 0 0 0 -236 842 L -236 1240 ' +
    'L -290 1240 Z',
    KB_STONE_MID,
    safeBridgeG,
    { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' }
  );
  [-178, 0, 178].forEach((ax) => {
    PA('M ' + (ax - 64) + ' 842 A 64 74 0 0 1 ' + (ax + 64) + ' 842', 'none', safeBridgeG, {
      stroke: GOLD_ACCENT,
      'stroke-width': 4.5,
      'stroke-linecap': 'round'
    });
  });
  [755, 895, 965, 1035].forEach((py) => {
    LN('M -286 ' + py + ' L -238 ' + py + ' M -118 ' + py + ' L -60 ' + py + ' M 60 ' + py + ' L 118 ' + py + ' M 238 ' + py + ' L 286 ' + py, '#172544', 2.8, safeBridgeG);
  });

  // Continuous Stone & Teal Roadway Deck (`y = 702..728`) spanning seamlessly across Left Cliff + Bridge + Right Cliff!
  R(-1040, 704, 2080, 24, KB_STONE_LIGHT, 4, safeBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  R( -318, 700,  636, 28, TEAL, 10, safeBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });

  for (let bx = -280; bx <= 280; bx += 70) {
    R(bx - 9, 666, 18, 34, KB_STONE_LIGHT, 4, safeBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  }
  R(-306, 658, 612, 10, GOLD_ACCENT, 5, safeBridgeG);

  // 3 Tall Gothic Experience Lantern Posts anchored into the stone parapet (`lt = 0.44s`, `lt = 3.10s`, `lt = 5.40s`)
  // Spaced at `lx = -275, 0, +275` with tall overhead shafts (`y = -325`, world `y = 335`) so globes & checkmark sit cleanly ABOVE Raka & Kak Sari (0% overlap!)
  [-275, 0, 275].forEach((lx, li) => {
    const tLantern = B + (li === 0 ? 0.44 : li === 1 ? 3.10 : 5.40);
    const lPost = G({ transform: 'translate(' + lx + ', 660)' }, safeBridgeG);
    R(-15, -14, 30, 18, KB_STONE_MID, 4, lPost, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
    R(-5, -305, 10, 293, KB_WOOD_DARK, 4, lPost, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
    CI(0, -328, 32, li === 2 ? MINT_OK : GOLD_ACCENT, lPost, { stroke: WHITE, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
    CI(0, -328, 14, WHITE, lPost);
    REV(lPost, tLantern, 0, 20);
  });

  // Main Character Raka escorting Traveler Kak Sari smoothly across the stone viaduct roadway (`y = 704`)!
  const rakaEscort = mkInsightChar(safeBridgeG, -325, 704, 0.84, 'raka', 1);
  const custWalk   = mkInsightChar(safeBridgeG, -155, 704, 0.82, 'sari', 1);
  drawAnimCheck(safeBridgeG, 275, 258, B + 6.50, 26, WHITE, MINT_OK);
  drawDimensionCallout(safeBridgeG, -280, 280, 145, B + 1.25, 'PENGALAMAN PELANGGAN AMAN', MINT_OK);
  drawMotionKeywordBadge(safeBridgeG, 0, 222, B + 1.55, 'UJI PENGALAMAN PELANGGAN', '', MINT_OK);

  // 2. RIGHT SPLIT-SCREEN WIPE (`lt = 7.85s` on "sebelum benar-benar diajukan"): Unified Dungeon Chasm & Snapped Timber Bridge (`y = 720..1240`)!
  const splitRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(960, -120, 1180, 1360, '#0B1228', 0, splitRightG);
  for (let row = 0; row < 9; row++) {
    const ry = 40 + row * 84;
    LN('M 964 ' + ry + ' L 2100 ' + ry, 'rgba(6, 11, 26, 0.62)', 3.0, splitRightG);
  }
  drawDungeonChain(splitRightG, 1085, 20, 6, 0.85);
  drawDungeonTorch(splitRightG, 1825, 290, 0.90, 2.2);

  R(1230, 720, 450, 520, '#050914', 0, splitRightG);
  PA('M 1230 960 Q 1455 935 1680 960 L 1680 1240 L 1230 1240 Z', 'rgba(255, 107, 107, 0.14)', splitRightG);

  PA('M 960 720 L 1255 720 L 1230 1240 L 960 1240 Z', '#172548', splitRightG, { stroke: CORAL_ALERT, 'stroke-width': 3.2 });
  PA('M 1655 720 L 2140 720 L 2140 1240 L 1680 1240 Z', '#172548', splitRightG, { stroke: CORAL_ALERT, 'stroke-width': 3.2 });
  for (let cy = 775; cy <= 1045; cy += 76) {
    LN('M 966 ' + cy + ' L 1242 ' + cy + ' M 1668 ' + cy + ' L 2100 ' + cy, '#0A1228', 3.0, splitRightG);
  }
  R(960,  704, 302, 24, KB_STONE_MID, 6, splitRightG, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  R(1648, 704, 492, 24, KB_STONE_MID, 6, splitRightG, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  R(1228, 646, 26, 62, KB_WOOD_DARK, 5, splitRightG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  R(1656, 646, 26, 62, KB_WOOD_DARK, 5, splitRightG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });

  const brokenBridge = G({ transform: 'translate(1455, 708)' }, splitRightG);
  CI(0, -295, 42, '#1B2952', brokenBridge, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  PA('M 7 -322 L -13 -292 L 5 -292 L -7 -266 L 19 -298 L 1 -298 Z', GOLD_ACCENT, brokenBridge);
  const leftBrokenPlank  = R(-205, -4, 175, 20, KB_WOOD_LIGHT, 6, brokenBridge, { stroke: CORAL_ALERT, 'stroke-width': 3.0 });
  const rightBrokenPlank = R(  30,  0, 175, 20, KB_WOOD_LIGHT, 6, brokenBridge, { stroke: CORAL_ALERT, 'stroke-width': 3.0 });
  R(-28, 68, 56, 14, KB_WOOD_DARK, 4, brokenBridge, { stroke: CORAL_ALERT, 'stroke-width': 2.0, transform: 'rotate(28 0 75)' });
  PA('M -215 -52 Q -105 18 -38 56 M 215 -52 Q 105 22 42 60', 'none', brokenBridge, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, 'stroke-dasharray': '10 6' });
  drawAnimCross(brokenBridge, 0, -195, B + 8.65, 30, WHITE, CORAL_ALERT);
  REV(brokenBridge, B + 7.95, 22, 0);
  drawMotionKeywordBadge(splitRightG, 1455, 215, B + 8.05, 'MURAH-CEPAT TANPA UJI', '', CORAL_ALERT);
  drawTimeStopFreezeFX(splitRightG, 1455, 345, B + 8.05, B + 10.65, 'HOLD // UJI DAMPAK DULU!', CORAL_ALERT);

  const custStumble = mkInsightChar(splitRightG, 1125, 704, 0.82, 'vip_male', 1, { sweat: true, sweatColor: '#7CE8FF' });
  LN('M 960 -80 L 960 1240', CORAL_ALERT, 7, splitRightG);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    // Split-Screen Wipe at `lt = 7.85s` — Horizontal translation at 1.00x scale so cliffs & bridge stay 100% anchored!
    const splitU = easeInOutCubic(clamp01((lt - 7.85) / 0.55));
    const hx = lerp(960, 480, splitU);
    safeBridgeG.setAttribute('transform', 'translate(' + hx.toFixed(2) + ', 0)');
    splitRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(2) + ', 0)');

    // Snapping downward tilt on the rotted timber planks from their cliff hinges (`-205, 6` and `+205, 10`)
    const snapU = easeInOutCubic(clamp01((lt - 8.05) / 0.65));
    leftBrokenPlank.setAttribute('transform', 'rotate(' + lerp(4, 22, snapU).toFixed(2) + ' -205 6)');
    rightBrokenPlank.setAttribute('transform', 'rotate(' + lerp(-4, -24, snapU).toFixed(2) + ' 205 10)');

    animateLeadPresenter(rakaEscort, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 6.20, dur: 0.75, pose: 'pointRight' }
    ], true, [
      { t: B + 0.30, x: -345, y: 704 },
      { t: B + 6.10, x: -165, y: 704 }
    ]);
    animateLeadPresenter(custWalk, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'walkAdventureRight' },
      { t: B + 6.20, dur: 0.75, pose: 'wave' }
    ], false, [
      { t: B + 0.30, x: -145, y: 704 },
      { t: B + 6.10, x:   65, y: 704 }
    ]);
    animateLeadPresenter(custStumble, t, B, [
      { t: B + 7.85, dur: 0.00, pose: 'stumbleBrokenPlank' }
    ], false);
  });
}

/* ============================================================================
   BLOK 13 · B09 (Slot 12: 180.0..195.0s | Video 01:43.38 – 01:54.38 · dur = 11.00s)
   VO: "Seluruh proses ini — mulai dari identifikasi jenis kesenjangan, analisis lintas instrumen komunikasi
        dan tatap muka, hingga penilaian kelayakan opsi —"
   3 BENTENG PILAR BAWAH TANAH YANG MENANCAP KE DASAR KANAL & DIHUBUNGKAN JEMBATAN VIADUK RANTAI EMAS:
   - Pilar Benteng 1 (lt=0.45s, Kiri): Monolit Tebing Retak & Kaca Pembesar Emas (Identifikasi Jenis Kesenjangan ✓)
   - Jembatan Viaduk Rantai 1->2 terbentang menyatu dengan kepala dermaga (lt=3.80s)
   - Pilar Benteng 2 (lt=4.60s, Tengah): 3 Menara Suar Sinyal Chat, Suara & Tatap Muka Terhubung (Lintas Instrumen ✓)
   - Jembatan Viaduk Rantai 2->3 terbentang menyatu dengan kepala dermaga (lt=7.50s)
   - Pilar Benteng 3 (lt=8.15s, Kanan): Neraca Katedral Emas (Penilaian Kelayakan Opsi ✓)
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b09_end_to_end_kb3_synthesis_chain', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'island_sea');

  // Left & Right Stone Observation Bastion Quays (`y = 755..1240`) where Raka & Nadia stand
  PA('M -260 755 L 285 755 L 315 1240 L -260 1240 Z', '#152347', env.bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  R(-260, 742, 552, 20, KB_STONE_MID, 6, env.bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  PA('M 1635 755 L 2200 755 L 2200 1240 L 1605 1240 Z', '#152347', env.bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  R(1628, 742, 572, 20, KB_STONE_MID, 6, env.bgMid, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });

  const mapStage = G({ transform: 'translate(960, 520)' }, env.hero);

  // Extending Golden Iron-Chain & Stone Arch Bridges linking Bastion 1 (`x = -460`) -> Bastion 2 (`x = 0`) -> Bastion 3 (`x = +460`)
  const bridge12 = G({}, mapStage);
  PA('M -305 110 L -305 56 L -155 56 L -155 110 A 75 38 0 0 0 -305 110 Z', KB_STONE_MID, bridge12, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  R(-315, 42, 170, 22, GOLD_ACCENT, 8, bridge12, { stroke: WHITE, 'stroke-width': 2.5 });
  for (let px = -290; px <= -170; px += 30) {
    R(px - 5, 22, 10, 20, KB_STONE_LIGHT, 3, bridge12, { stroke: GOLD_ACCENT, 'stroke-width': 1.5 });
  }
  PA('M -312 22 Q -230 -26 -148 22', 'none', bridge12, { stroke: GOLD_ACCENT, 'stroke-width': 4.0, 'stroke-dasharray': '10 6' });
  REV(bridge12, B + 3.80, -22, 0);

  const bridge23 = G({}, mapStage);
  PA('M 155 110 L 155 56 L 305 56 L 305 110 A 75 38 0 0 0 155 110 Z', KB_STONE_MID, bridge23, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  R(145, 42, 170, 22, GOLD_ACCENT, 8, bridge23, { stroke: WHITE, 'stroke-width': 2.5 });
  for (let px = 170; px <= 290; px += 30) {
    R(px - 5, 22, 10, 20, KB_STONE_LIGHT, 3, bridge23, { stroke: GOLD_ACCENT, 'stroke-width': 1.5 });
  }
  PA('M 148 22 Q 230 -26 312 22', 'none', bridge23, { stroke: GOLD_ACCENT, 'stroke-width': 4.0, 'stroke-dasharray': '10 6' });
  REV(bridge23, B + 7.50, -22, 0);

  // Helper to draw a full-depth Submerged Masonry Bastion Pier descending into the underground canal (`y = 40..620` -> `560..1140`)
  function drawBastionFoundation(parent, wTop, strokeCol) {
    PA('M ' + (-wTop * 0.82) + ' 55 L ' + (wTop * 0.82) + ' 55 L ' + (wTop * 0.92) + ' 620 L ' + (-wTop * 0.92) + ' 620 Z', '#132042', parent, {
      stroke: '#3A5488',
      'stroke-width': 3.0
    });
    [135, 215, 295].forEach((by) => {
      LN('M ' + (-wTop * 0.84) + ' ' + by + ' L ' + (wTop * 0.84) + ' ' + by, '#091126', 3.0, parent);
    });
    PA('M ' + (-wTop) + ' 40 L ' + wTop + ' 40 L ' + (wTop * 0.86) + ' 115 L ' + (-wTop * 0.86) + ' 115 Z', KB_STONE_MID, parent, {
      stroke: strokeCol,
      'stroke-width': 3.8,
      filter: 'url(#cardShadow)'
    });
    R(-wTop - 6, 30, (wTop + 6) * 2, 18, KB_STONE_LIGHT, 6, parent, { stroke: strokeCol, 'stroke-width': 2.5 });
  }

  // 1. BASTION 1 (`lt = 0.45s`, `x = -460`): Gap Identification Bastion (Cracked Stone Monolith + Brass Magnifier)
  const isl1 = G({ transform: 'translate(-460, 40)' }, mapStage);
  drawBastionFoundation(isl1, 155, TEAL_LIGHT);
  R(-68, -85, 136, 115, '#16284C', 14, isl1, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  PA('M -18 -78 L 8 -28 L -12 4 L 16 28 L -4 28 L -24 0 L -2 -30 Z', CORAL_ALERT, isl1, { stroke: WHITE, 'stroke-width': 1.8 });
  drawPhysicalMagnifier(isl1, 24, -42, 54, 35, TEAL_LIGHT);
  drawAnimCheck(isl1, 0, -242, B + 2.40, 26, WHITE, MINT_OK);
  REV(isl1, B + 0.45, 0, 24);
  drawMotionKeywordBadge(mapStage, -460, -142, B + 0.58, '1. IDENTIFIKASI GAP', '', TEAL_LIGHT);

  // 2. BASTION 2 (`lt = 4.60s`, `x = 0`): Cross-Instrument Beacon Bastion (Chat, Voice & Face-to-Face Arcane Towers Linked)
  const isl2 = G({ transform: 'translate(0, 40)' }, mapStage);
  drawBastionFoundation(isl2, 165, GOLD_ACCENT);
  [-95, 0, 95].forEach((bx, bi) => {
    const th = bi === 1 ? 88 : 52;
    R(bx - 16, 30 - th, 32, th, KB_STONE_LIGHT, 6, isl2, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  });
  LN('M -95 -55 L 0 -95 L 95 -55', GOLD_ACCENT, 5.0, isl2);
  CI(-95, -55, 36, '#143368', isl2, { stroke: TEAL_LIGHT, 'stroke-width': 3.2 });
  R(-112, -68, 34, 24, TEAL_LIGHT, 8, isl2);
  CI(  0, -95, 40, '#143368', isl2, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  PA('M -18 -95 Q 0 -122 18 -95', 'none', isl2, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  CI( 95, -55, 36, '#143368', isl2, { stroke: MINT_OK, 'stroke-width': 3.2 });
  CI( 84, -58, 9, WHITE, isl2);
  CI(106, -58, 9, GOLD_ACCENT, isl2);
  drawAnimCheck(isl2, 0, -252, B + 6.50, 26, WHITE, MINT_OK);
  REV(isl2, B + 4.60, 0, 24);
  drawMotionKeywordBadge(mapStage, 0, -152, B + 4.72, '2. LINTAS INSTRUMEN', '', GOLD_ACCENT);

  // 3. BASTION 3 (`lt = 8.15s`, `x = 460`): Feasibility Equilibrium Scale Bastion
  const isl3 = G({ transform: 'translate(460, 40)' }, mapStage);
  drawBastionFoundation(isl3, 155, MINT_OK);
  PA('M -44 30 L 0 -86 L 44 30 Z', TEAL, isl3, { stroke: WHITE, 'stroke-width': 2.8 });
  R(-118, -92, 236, 12, GOLD_ACCENT, 6, isl3, { stroke: WHITE, 'stroke-width': 2.2 });
  CI(-95, -43, 24, GOLD_ACCENT, isl3, { stroke: WHITE, 'stroke-width': 2.2 });
  CI( 95, -43, 24, MINT_OK, isl3, { stroke: WHITE, 'stroke-width': 2.2 });
  drawAnimCheck(isl3, 0, -242, B + 9.45, 26, WHITE, MINT_OK);
  REV(isl3, B + 8.15, 0, 24);
  drawMotionKeywordBadge(mapStage, 460, -142, B + 8.28, '3. UJI KELAYAKAN', '', MINT_OK);

  // Adventurer Raka & Nadia guiding the synthesis from the Foreground Stone Observation Quays (`y = 742`)
  const rakaGuide  = mkInsightChar(env.hero,  85, 744, 0.84, 'raka', 1);
  const nadiaGuide = mkInsightChar(env.hero, 1845, 744, 0.82, 'nadia', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(rakaGuide, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'pointRight' },
      { t: B + 3.80, dur: 0.70, pose: 'presentRight' },
      { t: B + 7.50, dur: 0.75, pose: 'plantFlagHeroic' }
    ], true, [
      { t: B + 0.00, x:  85, y: 744 },
      { t: B + 1.10, x: 185, y: 744 }
    ]);
    animateLeadPresenter(nadiaGuide, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 4.60, dur: 0.70, pose: 'pointLeft' },
      { t: B + 8.15, dur: 0.75, pose: 'wave' },
      { t: B + 9.80, dur: 0.50, pose: 'walkAdventureRight' }
    ], false, [
      { t: B + 0.00, x: 1845, y: 744 },
      { t: B + 1.15, x: 1735, y: 744 },
      { t: B + 9.75, x: 1735, y: 744 },
      { t: B + 10.90, x: 1845, y: 744 }
    ]);
  });
}

/* ============================================================================
   BLOK 14 · B10 (Slot 13: 195.0..210.0s | Video 01:54.38 – 02:06.16 · dur = 11.78s)
   VO: "pada akhirnya dituangkan dalam satu laporan rekomendasi yang merangkum kesenjangan yang ditemukan,
        prioritasnya, opsi penutupan yang diajukan, serta penilaian kelayakan dan dampaknya."
   POP-UP HOOK #3 + ANALOGI 4 PRASASTI PUZZLE BATU RELIC MENYATU DI MEJA STRATEGIS DUNGEON (0% TEKS KARTU):
   - Keping 1 (lt=4.10s, Kiri-Atas): Prasasti Kaca Pembesar & Celah (Temuan Kesenjangan ✓)
   - Keping 2 (lt=5.83s, Kanan-Atas): Prasasti Mahkota Bintang Emas (Prioritas ✓)
   - Keping 3 (lt=6.77s, Kiri-Bawah): Prasasti Kunci Emas & Roda Gigi (Opsi Penutupan ✓)
   - Keping 4 (lt=9.09s, Kanan-Bawah): Prasasti Neraca & Hati Pelanggan (Kelayakan & Dampak ✓)
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'castle_bridge');

  // Pop-Up Card #3 (Final Chapter Transition, `lt = 0.08..1.72s`)
  addTopicPopUpCard(s, B, 0.08, 1.72, '', 'The Final Recommendation Blueprint', GOLD_ACCENT);
  drawArcaneBlueprintOverlay(env.bgMid, 960, 495, 920, 530, B + 2.00, [
    { x: -155, y: -95, t: B + 4.10, col: TEAL_LIGHT  },
    { x:  155, y: -95, t: B + 5.83, col: GOLD_ACCENT },
    { x: -155, y:  95, t: B + 6.77, col: '#69B8FF'   },
    { x:  155, y:  95, t: B + 9.09, col: MINT_OK     }
  ], GOLD_ACCENT);

  const raka  = mkInsightChar(env.hero,  95, 775, 0.90, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 1825, 775, 0.88, 'nadia', -1);

  // Carved Dungeon Strategist Map Table Frame (`lt = 1.85s` — anchored onto `y = 768` stone floor!)
  const tableG = G({ transform: 'translate(960, 495)' }, env.hero);
  PA('M -325 273 L -285 225 L -145 225 L -115 273 Z', KB_STONE_MID, tableG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  PA('M  115 273 L  145 225 L  285 225 L  325 273 Z', KB_STONE_MID, tableG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R(-340, 258, 240, 16, KB_STONE_LIGHT, 5, tableG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  R( 100, 258, 240, 16, KB_STONE_LIGHT, 5, tableG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  R(-395, -238, 790, 476, '#10234E', 34, tableG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 5.5,
    filter: 'url(#cardShadow)'
  });
  R(-364, -208, 728, 416, '#16326C', 24, tableG, {
    stroke: 'rgba(92, 225, 230, 0.38)',
    'stroke-width': 2.5
  });
  REV(tableG, B + 1.85, 0, 22);

  // 4 Interlocking Carved Relic Jigsaw Slabs sliding together into the center of the Strategist Table!
  const pz1 = G({ transform: 'translate(-155, -95)' }, tableG);
  drawJigsawPiece(pz1, 0, 0, 270, 175, '#1B498A', TEAL_LIGHT, { right: 1, bottom: 1 });
  drawPhysicalMagnifier(pz1, 0, -10, 40, 35, TEAL_LIGHT);
  drawAnimCheck(pz1, -95, -55, B + 4.70, 22, WHITE, MINT_OK);
  REV(pz1, B + 4.10, -32, -20);
  drawMotionKeywordBadge(tableG, -155, -182, B + 4.22, '1. TEMUAN GAP', '', TEAL_LIGHT);

  const pz2 = G({ transform: 'translate(155, -95)' }, tableG);
  drawJigsawPiece(pz2, 0, 0, 270, 175, '#214E8A', GOLD_ACCENT, { left: -1, bottom: 1 });
  PA('M -48 28 L -36 -28 L 0 4 L 36 -28 L 48 28 Z', GOLD_ACCENT, pz2, { stroke: WHITE, 'stroke-width': 2.8 });
  CI(0, -34, 9, WHITE, pz2);
  drawAnimCheck(pz2, 95, -55, B + 6.35, 22, WHITE, MINT_OK);
  REV(pz2, B + 5.83, 32, -20);
  drawMotionKeywordBadge(tableG, 155, -182, B + 5.95, '2. PRIORITAS', '', GOLD_ACCENT);

  const pz3 = G({ transform: 'translate(-155, 95)' }, tableG);
  drawJigsawPiece(pz3, 0, 0, 270, 175, '#19437E', '#69B8FF', { top: -1, right: 1 });
  drawPhysicalKey(pz3, 0, 6, 0.72, 0, GOLD_ACCENT);
  drawAnimCheck(pz3, -95, 55, B + 7.45, 22, WHITE, MINT_OK);
  REV(pz3, B + 6.77, -32, 20);
  drawMotionKeywordBadge(tableG, -155, 198, B + 6.90, '3. OPSI SOLUSI', '', '#69B8FF');

  const pz4 = G({ transform: 'translate(155, 95)' }, tableG);
  drawJigsawPiece(pz4, 0, 0, 270, 175, '#174B78', MINT_OK, { top: -1, left: -1 });
  PA('M -28 38 L 0 -28 L 28 38 Z', TEAL_LIGHT, pz4, { stroke: WHITE, 'stroke-width': 2.4 });
  R(-68, -32, 136, 10, GOLD_ACCENT, 5, pz4);
  CI(-52, 4, 16, GOLD_ACCENT, pz4);
  CI( 52, 4, 16, MINT_OK, pz4);
  drawAnimCheck(pz4, 95, 55, B + 9.68, 22, WHITE, MINT_OK);
  REV(pz4, B + 9.09, 32, 20);
  drawMotionKeywordBadge(tableG, 155, 198, B + 9.22, '4. KELAYAKAN & DAMPAK', '', MINT_OK);

  // Center Golden Seal Medallion locking all 4 puzzle slabs together (`lt = 9.95s`)
  const centerLock = G({}, tableG);
  CI(0, 0, 44, GOLD_ACCENT, centerLock, { stroke: WHITE, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  drawAnimCheck(centerLock, 0, 0, B + 10.25, 24, WHITE, MINT_OK);
  REV(centerLock, B + 9.95, 0, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 4.00, dur: 0.70, pose: 'pushPuzzleSlabRight' },
      { t: B + 6.70, dur: 0.70, pose: 'pushPuzzleSlabRight' },
      { t: B + 8.40, dur: 0.70, pose: 'presentRight' }
    ], true, [
      { t: B + 1.50, x:  95, y: 775 },
      { t: B + 2.55, x: 255, y: 775 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 5.75, dur: 0.70, pose: 'pushPuzzleSlabLeft' },
      { t: B + 9.00, dur: 0.70, pose: 'pushPuzzleSlabLeft' },
      { t: B + 10.50, dur: 0.70, pose: 'presentLeft' }
    ], false, [
      { t: B + 1.50, x: 1825, y: 775 },
      { t: B + 2.55, x: 1665, y: 775 }
    ]);
  });
}

/* ============================================================================
   BLOK 15 · TH05 (Slot 14: 210.0..225.0s | Video 02:06.16 – 02:11.68 · dur = 5.52s)
   VO: "Laporan ini disusun dengan tanggung jawab penuh atas simpulan dan rekomendasi yang diajukan,"
   ANALOGI PERISAI AEGIS TANGGUNG JAWAB & STEMPEL SEGEL MAHKOTA DI ATAS ALTAR DUNGEON (0% UI):
   - Main Character Raka & Nadia berjalan mengapit Altar Batu Suci menjaga Gulungan Blueprint Emas
   - Raka mengetukkan Stempel Segel Mahkota (`stampRoyalSeal`) mengunci Perisai Tanggung Jawab Penuh (✓)
============================================================================ */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_ownership', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'castle_bridge');

  const raka  = mkInsightChar(env.hero, 245, 775, 0.92, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 1675, 775, 0.90, 'nadia', -1);

  // Grand Stone Sanctuary Altar & Aegis Shield of Full Accountability (`lt = 0.25s`)
  const pedG = G({ transform: 'translate(960, 525)' }, env.hero);
  const auraG = G({ 'data-self-tf': '1' }, pedG);
  CI(0, -35, 255, 'rgba(245, 194, 107, 0.12)', auraG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5, 'stroke-dasharray': '14 12' });
  REV(auraG, B + 1.65, 0, 0);

  // Carved Stone Altar Base with steps (`525 + 243 = 768` flush on floor!)
  R(-235, 217, 470, 26, KB_STONE_DARK, 8, pedG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  PA('M -210 217 L -165 85 L 165 85 L 210 217 Z', KB_STONE_MID, pedG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  R(-190, 68, 380, 26, GOLD_ACCENT, 12, pedG, { stroke: WHITE, 'stroke-width': 2.0 });

  // Giant Knight Aegis Shield of Full Responsibility (`lt = 0.55s`)
  const shieldG = G({ transform: 'translate(0, -55)' }, pedG);
  PA('M 0 -185 L 155 -125 L 155 15 C 155 115 0 185 0 185 C 0 185 -155 115 -155 15 L -155 -125 Z', '#173A73', shieldG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 7.0,
    filter: 'url(#cardShadow)'
  });
  PA('M 0 -152 L 122 -102 L 122 10 C 122 92 0 148 0 148 C 0 148 -122 92 -122 10 L -122 -102 Z', '#1E4B8F', shieldG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0
  });
  drawGoldenScrollProp(shieldG, 0, -18, 1.05);
  drawAnimCheck(shieldG, 0, -135, B + 2.85, 30, WHITE, MINT_OK);
  REV(pedG, B + 0.25, 0, 22);
  REV(shieldG, B + 0.55, 0, -24);
  drawMotionKeywordBadge(env.hero, 960, 142, B + 0.72, 'TANGGUNG JAWAB PENUH', 'SIMPULAN & REKOMENDASI', GOLD_ACCENT);
  drawMacroInsertLoupe(env.hero, 1295, 295, 54, B + 1.15, 'seal', GOLD_ACCENT);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    auraG.setAttribute('transform', 'rotate(' + (lt * 8).toFixed(1) + ' 0 -35)');
    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'stampRoyalSeal' },
      { t: B + 2.25, dur: 0.70, pose: 'presentRight' }
    ], true, [
      { t: B + 0.00, x: 245, y: 775 },
      { t: B + 1.15, x: 435, y: 775 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'plantFlagHeroic' },
      { t: B + 2.25, dur: 0.70, pose: 'presentLeft' },
      { t: B + 4.30, dur: 0.50, pose: 'walkAdventureRight' }
    ], false, [
      { t: B + 0.00, x: 1675, y: 775 },
      { t: B + 1.15, x: 1485, y: 775 },
      { t: B + 4.25, x: 1485, y: 775 },
      { t: B + 5.40, x: 1795, y: 775 }
    ]);
  });
}

/* ============================================================================
   BLOK 16 · B11 (Slot 15: 225.0..240.0s | Video 02:11.68 – 02:19.15 · dur = 7.47s)
   VO: "siap disampaikan langsung kepada pelanggan atau organisasi sebagai keluaran akhir dari keseluruhan proses analisis."
   ANALOGI SERAH TERIMA GULUNGAN EMAS & KUNCI MASTER DI GERBANG BENTENG UTAMA (0% UI):
   - Di bawah Gerbang Portcullis Benteng Kemenangan, Main Character Raka & Nadia melangkah maju menyerahkan Gulungan Blueprint Emas & Kunci Master (`handoverScrollRight`)
   - Pelanggan Kak Sari & Pimpinan Guild menerima dengan hangat di sisi kanan (`receiveScrollLeft`) (✓)
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b11_ready_deliverable_for_stakeholders', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'meadow_day');

  // Grand Portcullis Citadel Archway in the center (`lt = 0.20s` — `485 + 283 = 768` flush on floor!)
  const archG = G({ transform: 'translate(960, 485)' }, env.bgMid);
  PA('M -355 283 L -355 -165 A 355 265 0 0 1 355 -165 L 355 283 L 272 283 L 272 -140 A 272 198 0 0 0 -272 -140 L -272 283 Z', KB_STONE_LIGHT, archG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.5,
    filter: 'url(#cardShadow)'
  });
  R(-372, 267, 118, 20, KB_STONE_MID, 5, archG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  R( 254, 267, 118, 20, KB_STONE_MID, 5, archG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  for (let gx = -210; gx <= 210; gx += 70) {
    PA('M ' + (gx - 10) + ' -245 L ' + (gx + 10) + ' -245 L ' + gx + ' -205 Z', GOLD_ACCENT, archG);
  }
  REV(archG, B + 0.20, 0, 20);

  // Left Adventurer Team: Nadia & Main Character Raka walking forward to hand over the Final Deliverable
  const nadia = mkInsightChar(env.hero, 185, 775, 0.86, 'nadia', 1);
  const raka  = mkInsightChar(env.hero, 415, 768, 0.90, 'raka', 1);

  // Right Recipients: Traveler Kak Sari & Guild Organization Leader (`lt = 1.45s`)
  const recipG = G({}, env.hero);
  const custSari = mkInsightChar(recipG, 1365, 768, 0.88, 'sari', -1);
  const orgVip   = mkInsightChar(recipG, 1620, 775, 0.88, 'vip_male', -1);
  REV(recipG, B + 1.45, 26, 0);

  // Center Floating Golden Blueprint Scroll + Master Key Deliverable (`lt = 0.35s`)
  const delivG = G({ transform: 'translate(960, 505)', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 145, 'rgba(39, 150, 163, 0.22)', delivG, { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' });
  drawGoldenScrollProp(delivG, 0, -22, 1.12);
  drawPhysicalKey(delivG, 12, 68, 0.78, 0, GOLD_ACCENT);
  drawAnimCheck(delivG, 0, -135, B + 2.85, 30, WHITE, MINT_OK);
  REV(delivG, B + 0.35, -24, 0);
  drawMotionKeywordBadge(env.hero, 960, 275, B + 0.55, 'KELUARAN AKHIR SIAP', 'KE PELANGGAN & ORGANISASI', MINT_OK);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const handU = easeInOutCubic(clamp01((lt - 0.45) / 2.65));
    const dx = lerp(875, 985, handU);
    const dy = 505 + Math.sin(lt * 2.6) * 5.0;
    delivG.setAttribute('transform', 'translate(' + dx.toFixed(2) + ', ' + dy.toFixed(2) + ')');

    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 2.70, dur: 0.75, pose: 'wave' }
    ], false, [
      { t: B + 0.00, x: 185, y: 775 },
      { t: B + 1.25, x: 315, y: 775 }
    ]);
    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'handoverScrollRight' },
      { t: B + 3.00, dur: 0.75, pose: 'presentRight' }
    ], true, [
      { t: B + 0.00, x: 415, y: 768 },
      { t: B + 1.35, x: 565, y: 768 }
    ]);
    animateLeadPresenter(custSari, t, B, [
      { t: B + 1.45, dur: 0.00, pose: 'receiveScrollLeft' },
      { t: B + 3.65, dur: 0.75, pose: 'wave' }
    ], false);
    animateLeadPresenter(orgVip, t, B, [
      { t: B + 1.45, dur: 0.00, pose: 'receiveScrollLeft' },
      { t: B + 3.65, dur: 0.75, pose: 'presentLeft' }
    ], false);
  });
}

/* ============================================================================
   BLOK 17 · TH06 (Slot 16: 240.0..255.0s | Video 02:19.15 – 02:32.72 · dur = 13.57s)
   VO: "Rekomendasi penutupan kesenjangan yang baik menerjemahkan temuan menjadi opsi konkret,
        dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan,
        lalu dirangkum dalam laporan yang siap ditindaklanjuti."
   PANORAMA JEMBATAN VIADUK EMAS 3 PILAR UTUH YANG MENYATUKAN TEBING JURANG DUNGEON ("KOK BISA?" GRAND FINALE BRIDGE — 0% UI):
   - Tebing Kiri (`x = -320..360, y = 720..1240`), Jembatan Viaduk Emas 3 Pilar (`x = 360..1500, y = 720..1240`), dan Tebing Kanan (`x = 1500..2240, y = 720..1240`) menyatu rata pada lantai `y = 704..732`!
   - Main Character Raka berjalan menyeberangi Jembatan Viaduk Emas yang telah tersambung utuh (`x = 195 -> 580 -> 930 -> 1365`) saat Medali Pilar 1, 2, dan 3 menyala (✓), menyambut Nadia & Kak Sari di Tebing Kanan!
============================================================================ */
{
  const B = 240.0;
  const s = createStage('th06_closing_synthesis_actionable_report', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'canyon_bridge', [{ t0: 2.20, t1: 13.50 }]);
  drawDimensionCallout(env.hero, 420, 1440, 245, B + 2.45, 'OPSI KONKRET • UJI KELAYAKAN • LAPORAN FINAL', GOLD_ACCENT);

  // 1. LEFT & RIGHT CLIFF BASTION ABUTMENTS (`y = 720..1240`, flush with the `y = 704..732` Grand Viaduct Roadway!)
  const cliffAbutG = G({}, env.bgMid);
  PA('M -320 720 L 360 720 L 360 1240 L -320 1240 Z', '#142244', cliffAbutG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  PA('M 1500 720 L 2240 720 L 2240 1240 L 1500 1240 Z', '#142244', cliffAbutG, { stroke: '#4A669C', 'stroke-width': 3.2 });
  for (let cy = 775; cy <= 1045; cy += 76) {
    LN('M -300 ' + cy + ' L 356 ' + cy + ' M 1504 ' + cy + ' L 2200 ' + cy, '#0A1228', 3.0, cliffAbutG);
  }
  R(-320, 704, 688, 26, KB_STONE_MID, 6, cliffAbutG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R(1492, 704, 748, 26, KB_STONE_MID, 6, cliffAbutG, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  R( 332, 704,  38, 536, KB_STONE_DARK, 4, cliffAbutG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(1490, 704,  38, 536, KB_STONE_DARK, 4, cliffAbutG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });

  // 2. COMPLETED GRAND GOLDEN SUSPENSION & MASONRY VIADUCT BRIDGE (`cx = 930`, spanning `x = 360..1500` flush at `y = 704..734`!)
  const grandBridge = G({ transform: 'translate(930, 704)' }, env.hero);
  PA(
    'M -570 16 L 570 16 L 570 536 ' +
    'L 465 536 L 465 165 A 115 110 0 0 0 235 165 L 235 536 ' +
    'L 115 536 L 115 165 A 115 110 0 0 0 -115 165 L -115 536 ' +
    'L -235 536 L -235 165 A 115 110 0 0 0 -465 165 L -465 536 ' +
    'L -570 536 Z',
    KB_STONE_MID,
    grandBridge,
    { stroke: GOLD_ACCENT, 'stroke-width': 3.5, filter: 'url(#cardShadow)' }
  );
  [-350, 0, 350].forEach((ax) => {
    PA('M ' + (ax - 122) + ' 165 A 122 118 0 0 1 ' + (ax + 122) + ' 165', 'none', grandBridge, {
      stroke: GOLD_ACCENT,
      'stroke-width': 4.8,
      'stroke-linecap': 'round'
    });
  });
  PA('M -570 -95 Q -460 -15 -350 -245 Q -175 -25 0 -245 Q 175 -25 350 -245 Q 460 -15 570 -95', 'none', grandBridge, {
    stroke: GOLD_ACCENT,
    'stroke-width': 6.0
  });
  [-350, 0, 350].forEach((tx) => {
    R(tx - 24, -265, 48, 275, KB_STONE_LIGHT, 10, grandBridge, { stroke: GOLD_ACCENT, 'stroke-width': 3.2 });
    PA('M ' + (tx - 32) + ' -265 L ' + tx + ' -302 L ' + (tx + 32) + ' -265 Z', GOLD_ACCENT, grandBridge, { stroke: WHITE, 'stroke-width': 2.2 });
  });
  for (let bx = -520; bx <= 520; bx += 80) {
    R(bx - 8, -38, 16, 36, KB_STONE_LIGHT, 4, grandBridge, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  }
  R(-555, -44, 1110, 9, GOLD_ACCENT, 4, grandBridge);
  R(-582, -4, 1164, 32, GOLD_ACCENT, 12, grandBridge, {
    stroke: WHITE,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  REV(grandBridge, B + 0.45, 0, 20);

  // 1. PILLAR MEDALLION 1 (`lt = 2.40s` on "opsi konkret", `x = -350`): Concrete Options (Gear & Key)
  const pMed1 = G({ transform: 'translate(-350, -155)' }, grandBridge);
  CI(0, 0, 82, '#132E63', pMed1, { stroke: TEAL_LIGHT, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  gearShape(pMed1, -22, -8, 32, 13, 8, TEAL_LIGHT, '#132E63');
  drawPhysicalKey(pMed1, 14, 18, 0.55, -25, GOLD_ACCENT);
  drawAnimCheck(pMed1, 0, -98, B + 3.25, 24, WHITE, MINT_OK);
  REV(pMed1, B + 2.40, 0, -22);
  drawMotionKeywordBadge(grandBridge, -350, 64, B + 2.52, '1. OPSI KONKRET', '', TEAL_LIGHT);

  // 2. PILLAR MEDALLION 2 (`lt = 5.46s` on "biaya, kesiapan, dan dampak terhadap pelanggan", `x = 0`): Feasibility & Customer Balance Scale
  const pMed2 = G({ transform: 'translate(0, -155)' }, grandBridge);
  CI(0, 0, 82, '#132E63', pMed2, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  PA('M -24 32 L 0 -24 L 24 32 Z', TEAL, pMed2, { stroke: WHITE, 'stroke-width': 2.2 });
  R(-54, -28, 108, 9, GOLD_ACCENT, 4, pMed2);
  CI(-42, 4, 14, GOLD_ACCENT, pMed2);
  CI( 42, 4, 14, MINT_OK, pMed2);
  drawAnimCheck(pMed2, 0, -98, B + 6.45, 24, WHITE, MINT_OK);
  REV(pMed2, B + 5.46, 0, -22);
  drawMotionKeywordBadge(grandBridge, 0, 64, B + 5.58, '2. LAYAK & BERDAMPAK', '', GOLD_ACCENT);

  // 3. PILLAR MEDALLION 3 (`lt = 10.44s` on "laporan yang siap ditindaklanjuti", `x = 350`): Actionable Sealed Recommendation Scroll
  const pMed3 = G({ transform: 'translate(350, -155)' }, grandBridge);
  CI(0, 0, 82, '#132E63', pMed3, { stroke: MINT_OK, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  drawGoldenScrollProp(pMed3, 0, 0, 0.68);
  drawAnimCheck(pMed3, 0, -98, B + 11.45, 24, WHITE, MINT_OK);
  REV(pMed3, B + 10.44, 0, -22);
  drawMotionKeywordBadge(grandBridge, 350, 64, B + 10.56, '3. SIAP TINDAK LANJUT', '', MINT_OK);

  // Main Character Raka walks across the Completed Grand Golden Viaduct (`y = 706`) toward Nadia & Kak Sari on the Right Cliff!
  const raka  = mkInsightChar(env.hero, 195, 706, 0.86, 'raka', 1);
  const nadia = mkInsightChar(env.hero, 1585, 706, 0.82, 'nadia', -1);
  const sari  = mkInsightChar(env.hero, 1795, 706, 0.82, 'sari', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(raka, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 5.40, dur: 0.75, pose: 'pointRight' },
      { t: B + 10.40, dur: 0.75, pose: 'plantFlagHeroic' }
    ], true, [
      { t: B + 0.00,  x:  175, y: 706 },
      { t: B + 2.35,  x:  435, y: 706 },
      { t: B + 3.80,  x:  435, y: 706 },
      { t: B + 5.55,  x:  755, y: 706 },
      { t: B + 7.60,  x:  755, y: 706 },
      { t: B + 10.35, x: 1110, y: 706 }
    ]);
    animateLeadPresenter(nadia, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 5.40, dur: 0.75, pose: 'pointLeft' },
      { t: B + 10.40, dur: 0.75, pose: 'wave' }
    ], false);
    animateLeadPresenter(sari, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'wave' }
    ], false);
  });
}

/* ============================================================================
   BLOK 18 · TH07 (Slot 17: 255.0..270.0s | Video 02:32.72 – 02:37.75 · dur = 5.03s)
   VO: "Sampai jumpa di video lainnya."
   PENUTUP HANGAT DI GERBANG SANCTUM DUNGEON — FOKUS PENUH KE PARA PETUALANG TANPA TEKS / UI:
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_warm_signoff_outro', B, B + 14.8, 'dark');
  const env = buildKokBisaWorld(s, 'sunset_hill');

  const nadia = mkInsightChar(env.hero, 430,  770, 0.90, 'nadia', 1);
  const raka  = mkInsightChar(env.hero, 710,  760, 0.96, 'raka', 1);
  const sari  = mkInsightChar(env.hero, 1180, 768, 0.90, 'sari', -1);
  const agent = mkInsightChar(env.hero, 1460, 774, 0.88, 'agent_cs', -1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(nadia, t, B, [{ t: B, dur: 0, pose: 'wave' }], false, [
      { t: B + 0.00, x: 430, y: 770 },
      { t: B + 1.25, x: 540, y: 770 }
    ]);
    animateLeadPresenter(raka,  t, B, [{ t: B, dur: 0, pose: 'wave' }], true, [
      { t: B + 0.00, x: 710, y: 760 },
      { t: B + 1.25, x: 825, y: 760 }
    ]);
    animateLeadPresenter(sari,  t, B, [{ t: B, dur: 0, pose: 'wave' }], false, [
      { t: B + 0.00, x: 1180, y: 768 },
      { t: B + 1.25, x: 1095, y: 768 }
    ]);
    animateLeadPresenter(agent, t, B, [{ t: B, dur: 0, pose: 'wave' }], false, [
      { t: B + 0.00, x: 1460, y: 774 },
      { t: B + 1.25, x: 1380, y: 774 }
    ]);
  });
}

/* ============================================================================
   STEADY NON-FLICKERING DUNGEON AMBIENT LIGHTING OVERRIDE
   - Guarantees zero sudden lighting or color shifts across frames or cuts
============================================================================ */
function updateCinematicLighting(t) {
  if (!cineLightEl) return;
  cineLightEl.style.background =
    'radial-gradient(46% 42% at 24% 28%, rgba(255, 168, 72, 0.14) 0%, transparent 100%), ' +
    'radial-gradient(46% 42% at 76% 28%, rgba(255, 168, 72, 0.14) 0%, transparent 100%), ' +
    'radial-gradient(72% 42% at 50% 88%, rgba(92, 225, 230, 0.10) 0%, transparent 100%)';
}

/* ============================================================================
   CAMERA KEYFRAMES (`KEYS[stageId]` — 100% Linear Spatial + Easy-Ease Temporal)
   - Less is More: 2–3 keyframes per scene, zero sinusoidal wobble (`Math.sin`/`Math.cos`)
   - Continuous Left-to-Right Quest Progression Tracking (`cy = 540` locked during horizontal trucks)
============================================================================ */
const KEYS = {
  // Blok 01 (TH01 · 0..15s): Connected 3-Zone Dungeon Chasm Quest Hook (Tracks Raka Left -> Center -> Right Abyss)
  th01_opening_gap_not_enough: [
    { t: 0.0,  cx: 932, cy: 540, z: 1.00 },
    { t: 3.6,  cx: 958, cy: 540, z: 1.02 },
    { t: 6.2,  cx: 984, cy: 540, z: 1.03 }
  ],
  // Blok 02 (B01 · 15..30s): Seesaw Balance Scale with Empty Treasure Chest ("0")
  b01_idle_findings_zero_value_scale: [
    { t: 15.0, cx: 945, cy: 540, z: 1.00 },
    { t: 18.2, cx: 968, cy: 540, z: 1.02 },
    { t: 29.8, cx: 968, cy: 540, z: 1.02 }
  ],
  // Blok 03 (TH02 · 30..45s): Astrolabe Wheel Raising 3-Span Stone Viaduct Bridge to Lighthouse
  th02_actionable_recommendation_question: [
    { t: 30.0, cx: 942, cy: 540, z: 1.00 },
    { t: 34.0, cx: 978, cy: 540, z: 1.03 },
    { t: 44.8, cx: 978, cy: 540, z: 1.03 }
  ],
  // Blok 04 (B02 · 45..60s): Dwarven Forge Translating Priority Gap into 3 Concrete Relics
  b02_translate_priority_to_concrete_options: [
    { t: 45.0, cx: 945, cy: 540, z: 1.00 },
    { t: 48.5, cx: 968, cy: 536, z: 1.03 },
    { t: 59.8, cx: 968, cy: 536, z: 1.03 }
  ],
  // Blok 05 (B03 · 60..75s): Windlass Crane Keystone & 3-Pipe Aqueduct Confluence
  b03_feature_upgrade_and_system_integration: [
    { t: 60.0, cx: 942, cy: 540, z: 1.00 },
    { t: 65.2, cx: 972, cy: 540, z: 1.02 },
    { t: 74.8, cx: 972, cy: 540, z: 1.02 }
  ],
  // Blok 06 (B04 · 75..90s): Subterranean Dragon Galley Rowing Across Canal & Raka Disembarking onto Right Quay
  b04_workflow_sop_and_user_training: [
    { t: 75.0, cx: 880, cy: 540, z: 1.00 },
    { t: 78.8, cx: 985, cy: 540, z: 1.02 },
    { t: 80.3, cx: 1035, cy: 540, z: 1.03 }
  ],
  // Blok 07 (B05 · 90..105s): Over-Engineered Boiler Tower & 1-Ton Iron Ball & Chain
  b05_customization_maintenance_burden: [
    { t: 90.0,  cx: 945, cy: 540, z: 1.00 },
    { t: 93.4,  cx: 975, cy: 540, z: 1.03 },
    { t: 104.8, cx: 975, cy: 540, z: 1.03 }
  ],
  // Blok 08 (B06 · 105..120s): Proportional Scale -> Monster Machine Split-Screen
  b06_proportional_sop_vs_overcustomization: [
    { t: 105.0, cx: 960, cy: 540, z: 1.00 },
    { t: 119.8, cx: 960, cy: 540, z: 1.00 }
  ],
  // Blok 09 (TH03 · 120..135s): 3-Gate Castle Filter Viaduct Causeway
  th03_feasibility_assessment_gate_ots: [
    { t: 120.0, cx: 945, cy: 540, z: 1.00 },
    { t: 124.0, cx: 982, cy: 540, z: 1.02 },
    { t: 134.8, cx: 982, cy: 540, z: 1.02 }
  ],
  // Blok 10 (B07 · 135..150s): Horizontal Truck Left -> Center -> Right Following Raka Across 3 Altars (`cy = 540` locked)
  b07_three_feasibility_criteria: [
    { t: 135.0, cx: 932, cy: 540, z: 1.00 },
    { t: 140.5, cx: 960, cy: 540, z: 1.02 },
    { t: 144.2, cx: 986, cy: 540, z: 1.02 }
  ],
  // Blok 11 (TH04 · 150..165s): Customer Golden Astronomical Lens vs Narrow Iron Periscope
  th04_customer_perspective_vs_technical_ease: [
    { t: 150.0, cx: 955, cy: 540, z: 1.00 },
    { t: 155.0, cx: 940, cy: 536, z: 1.02 },
    { t: 164.8, cx: 940, cy: 536, z: 1.02 }
  ],
  // Blok 12 (B08 · 165..180s): Masonry Viaduct Bridge (Raka Escorting Kak Sari) -> Broken Timber Shortcut Split-Screen
  b08_cheap_fast_option_cx_simulation: [
    { t: 165.0, cx: 960, cy: 540, z: 1.00 },
    { t: 179.8, cx: 960, cy: 540, z: 1.00 }
  ],
  // Blok 13 (B09 · 180..195s): Horizontal Truck across 3 Cavern Bastion Piers (`cy = 540` locked)
  b09_end_to_end_kb3_synthesis_chain: [
    { t: 180.0, cx: 938, cy: 540, z: 1.00 },
    { t: 187.5, cx: 970, cy: 540, z: 1.02 },
    { t: 194.8, cx: 970, cy: 540, z: 1.02 }
  ],
  // Blok 14 (B10 · 195..210s): 4 Interlocking Relic Slabs on Strategist Table
  b10_four_pillars_recommendation_report: [
    { t: 195.0, cx: 960, cy: 540, z: 1.00 },
    { t: 199.0, cx: 960, cy: 532, z: 1.03 },
    { t: 209.8, cx: 960, cy: 532, z: 1.03 }
  ],
  // Blok 15 (TH05 · 210..225s): Aegis Shield & Royal Wax Seal Altar
  th05_full_accountability_ownership: [
    { t: 210.0, cx: 960, cy: 540, z: 1.00 },
    { t: 213.0, cx: 960, cy: 532, z: 1.03 },
    { t: 224.8, cx: 960, cy: 532, z: 1.03 }
  ],
  // Blok 16 (B11 · 225..240s): Golden Scroll & Key Handover at Portcullis Citadel Gate
  b11_ready_deliverable_for_stakeholders: [
    { t: 225.0, cx: 944, cy: 540, z: 1.00 },
    { t: 229.0, cx: 966, cy: 540, z: 1.02 },
    { t: 239.8, cx: 966, cy: 540, z: 1.02 }
  ],
  // Blok 17 (TH06 · 240..255s): Grand 3-Pillar Completed Viaduct Bridge Panorama (Tracks Raka Crossing Bridge, `cy = 540` locked)
  th06_closing_synthesis_actionable_report: [
    { t: 240.0, cx: 934, cy: 540, z: 1.00 },
    { t: 246.0, cx: 960, cy: 540, z: 1.02 },
    { t: 251.5, cx: 984, cy: 540, z: 1.02 }
  ],
  // Blok 18 (TH07 · 255..270s): Dungeon Sanctum Portal Warm Wave Finale
  th07_warm_signoff_outro: [
    { t: 255.0, cx: 960, cy: 540, z: 1.00 },
    { t: 259.0, cx: 960, cy: 540, z: 1.02 },
    { t: 269.8, cx: 960, cy: 540, z: 1.02 }
  ]
};
