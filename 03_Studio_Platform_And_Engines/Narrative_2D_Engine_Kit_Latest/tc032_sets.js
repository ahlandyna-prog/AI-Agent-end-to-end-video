/* ============================================================================
   TC-032 LEVEL 3 · "KEBUN HUBUNGAN" — REUSABLE SET BUILDERS (SET A, B, C)
   - Set A: Kantor Raka (Camera A4 Wide Establishing · KB1 Pagi / KB2 Siang / KB3 Golden Hour)
   - Set B: PT Mitra Logistik 2-Floor Cutaway (Camera B1 Wide · Lantai 2 Kantor + Lantai 1 Gudang)
   - Set C: Kebun Hubungan Isometric 35° Overview (Camera C1 · 3 Seasons + Waduk + Pagar Kewenangan)
   All set geometry keeps bottom zone y=850..1080 clear of important content!
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const {
    TC032_PALETTE: P,
    SEASON_LIGHTING,
    G, R, CI, EL, PA, LN, TX, TXS,
    applySeasonLighting,
    drawCharacter,
    drawMeteranPlant,
    addTagPill
  } = T;

  // Helper: Draw Flat-2D Workstation Desk (open knee-well)
  function drawOfficeDesk(parent, x, floorY, w = 340, h = 132, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(floorY - h)})` }, parent);
    const hw = w / 2;
    const topCol = opts.topCol || '#C98A55';
    const bodyCol = opts.bodyCol || '#1B2D54';
    const legCol = opts.legCol || '#526885';

    // Directional shadow if requested
    if (opts.shadow === 'long_east') {
      PA(`M ${-hw + 20} ${h} L ${hw + 150} ${h} L ${hw + 195} ${h + 26} L ${-hw + 55} ${h + 26} Z`, 'rgba(9,14,34,0.34)', g);
    } else if (opts.shadow === 'short') {
      EL(0, h + 4, hw * 0.92, 9, 'rgba(9,14,34,0.38)', g);
    } else {
      PA(`M ${-hw - 28} ${h + 6} L ${hw + 10} ${h} L ${hw - 10} ${h + 18} L ${-hw - 42} ${h + 18} Z`, 'rgba(9,14,34,0.28)', g);
    }

    R(-hw + 16, 18, 16, h - 18, legCol, 4, g);
    R(hw - 32, 18, 16, h - 18, legCol, 4, g);
    R(-hw + 28, 22, w - 56, 48, bodyCol, 8, g);
    R(-hw, 0, w, 20, topCol, 8, g);
    R(-hw + 8, 3, w - 16, 4.5, 'rgba(255,255,255,0.22)', 2, g);
    if (opts.rimColor) {
      R(-hw + 4, 0, w - 8, 2.5, opts.rimColor, 1.2, g, { opacity: '0.65' });
    }
    return { g, topY: floorY - h };
  }

  function drawPlantPot(parent, x, floorY, sc = 1.0, leafCol = '#2EAD99', shadeCol = '#1D7366') {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(floorY)}) scale(${sc})` }, parent);
    EL(0, 3, 34, 8, 'rgba(9,14,34,0.28)', g);
    PA('M -24 -44 L 24 -44 L 18 0 C 8 4 -8 4 -18 0 Z', '#B87246', g);
    R(-28, -50, 56, 9, '#D18A5B', 4, g);
    PA('M 0 -46 C -32 -70 -40 -114 -14 -130 C 0 -112 4 -72 0 -46 Z', shadeCol, g);
    PA('M 0 -46 C 34 -72 42 -116 16 -132 C 2 -114 -2 -72 0 -46 Z', leafCol, g);
    PA('M 0 -44 C -14 -84 -10 -132 2 -148 C 14 -128 12 -82 0 -44 Z', leafCol, g);
    return g;
  }

  // ============================================================================
  // SET A — KANTOR RAKA (Camera A4 Wide Establishing · 14m × 9m)
  // North: Long Glass Wall (City + Park) | West: Papan Musim (9 slots)
  // East: Nadia's Glass Office (Sliding Door) | SE: Door to Ruang Rapat A2
  // Center-West: Raka at Desk (Monitor, Phone, Desk Calendar, Practical Lamp, Mug)
  // ============================================================================
  function buildSetA(stage, season = 'KB1', opts = {}) {
    const L = SEASON_LIGHTING[season] || SEASON_LIGHTING.KB1;
    const { bgFar, bgMid, hero } = stage;
    const backHorizonY = 665;
    const frontFloorEdge = 795;

    // 1. Exterior Skyline & Park behind North Glass Wall (bgFar)
    R(0, 0, 1920, 1080, L.wallLower, 0, bgFar);
    const skyGrad = season === 'KB1' ? 'url(#tcSkyKB1)' : (season === 'KB2' ? 'url(#tcSkyKB2)' : 'url(#tcSkyKB3)');
    R(360, 85, 1040, 490, skyGrad, 0, bgFar);

    // Distant City Skyline silhouettes
    const skyBld = [
      [405, 220, 74, 310], [492, 175, 86, 355], [594, 240, 68, 290],
      [680, 155, 92, 375], [790, 205, 82, 325], [890, 165, 96, 365],
      [1005, 230, 78, 300], [1102, 180, 90, 350], [1210, 215, 84, 315], [1308, 245, 72, 285]
    ];
    skyBld.forEach(([bx, by, bw, bh], bi) => {
      const bCol = season === 'KB3' ? (bi % 2 ? '#3C476B' : '#4D5578') : (bi % 2 ? '#4D7CA1' : '#3C698E');
      R(bx, by, bw, bh, bCol, 4, bgFar, { opacity: '0.72' });
      // Subtle lit windows
      for (let wy = by + 18; wy < 460; wy += 26) {
        R(bx + 12, wy, 14, 10, season === 'KB3' ? '#F4B942' : '#E6F2FA', 2, bgFar, { opacity: season === 'KB3' ? '0.45' : '0.32' });
        R(bx + bw - 26, wy, 14, 10, season === 'KB3' ? '#FFE8A3' : '#5CE1E6', 2, bgFar, { opacity: '0.30' });
      }
    });

    // City Park Foliage visible along lower glass sill
    R(360, 465, 1040, 75, season === 'KB3' ? '#9B7538' : '#3E8A64', 0, bgFar, { opacity: '0.82' });
    [435, 535, 650, 775, 895, 1020, 1140, 1265].forEach((tx, ti) => {
      const tr = 34 + (ti % 3) * 10;
      CI(tx, 468, tr, ti % 2 ? L.foliageMain : L.foliageShade, bgFar, { opacity: '0.88' });
    });

    // 2. Office Architectural Shell (bgMid)
    // Back North Wall surrounding long window
    R(380, 0, 1000, 98, L.wallUpper, 0, bgMid);
    R(380, 520, 1000, backHorizonY - 520, L.wallLower, 0, bgMid);
    // Window frame mullions across North Wall
    R(380, 96, 1000, 14, '#1B2D4E', 0, bgMid);
    R(380, 514, 1000, 16, '#1B2D4E', 0, bgMid);
    [388, 635, 880, 1125, 1368].forEach((mx) => {
      R(mx - 8, 96, 16, 430, '#1B2D4E', 2, bgMid);
    });
    // Subtle daylight glass reflection streaks
    PA('M 450 112 L 540 112 L 420 512 L 392 512 Z', '#FFFFFF', bgMid, { opacity: '0.09' });
    PA('M 940 112 L 1060 112 L 900 512 L 780 512 Z', '#FFFFFF', bgMid, { opacity: '0.07' });

    // Overhead ceiling strip + KB2 top-light LED panels
    PA('M 0 0 L 1920 0 L 1380 86 L 380 86 Z', '#132542', bgMid);
    if (season === 'KB2') {
      [540, 880, 1220].forEach((lx) => {
        R(lx - 90, 26, 180, 14, '#E8FBFF', 7, bgMid);
      });
    } else {
      [580, 1120].forEach((lx) => R(lx - 70, 28, 140, 10, 'rgba(230,242,250,0.45)', 5, bgMid));
    }

    // West Wall (Left Perspective Wall) + Baseboard
    PA(`M 0 0 L 385 86 L 385 ${backHorizonY} L 0 ${frontFloorEdge} Z`, L.wallUpper, bgMid);
    PA(`M 0 ${frontFloorEdge} L 385 ${backHorizonY} L 385 ${backHorizonY - 22} L 0 ${frontFloorEdge - 28} Z`, '#152546', bgMid);

    // East Wall (Right Perspective Wall)
    PA(`M 1375 86 L 1920 0 L 1920 ${frontFloorEdge} L 1375 ${backHorizonY} Z`, L.wallUpper, bgMid);
    PA(`M 1375 ${backHorizonY} L 1920 ${frontFloorEdge} L 1920 ${frontFloorEdge - 28} L 1375 ${backHorizonY - 22} Z`, '#152546', bgMid);

    // Floor Plane extending cleanly across y = 665..1080 (bottom zone 850..1080 stays open floor!)
    const floorFill = season === 'KB1' ? 'url(#tcFloorKB1)' : (season === 'KB2' ? 'url(#tcFloorKB2)' : 'url(#tcFloorKB3)');
    PA(`M 0 ${frontFloorEdge} L 385 ${backHorizonY} L 1375 ${backHorizonY} L 1920 ${frontFloorEdge} L 1920 1080 L 0 1080 Z`, floorFill, bgMid);
    // Subtle perspective floor plank seams
    [480, 680, 880, 1080, 1280].forEach((fx) => {
      const bx = 960 + (fx - 960) * 1.48;
      LN(`M ${fx} ${backHorizonY} L ${bx} 1080`, 'rgba(255,255,255,0.04)', 2, bgMid);
    });
    // Subtle studio area rug under Raka's desk (cleanly above y=835!)
    PA('M 480 822 L 560 726 L 1060 726 L 1140 822 Z', '#172C52', bgMid, { opacity: '0.72' });
    PA('M 495 816 L 568 733 L 1052 733 L 1125 816 Z', 'none', bgMid, { stroke: L.rimColor, 'stroke-width': '2', opacity: '0.28' });

    // 3. WEST WALL: Papan Musim (9-Slot Corkboard in 2.5D architectural perspective, ZERO skew transform!)
    {
      const pmG = G({}, bgMid);
      // Perspective quad on left wall: x = 42..330, top y = 175..218, bot y = 550..505
      PA('M 38 170 L 336 218 L 336 510 L 38 560 Z', '#784826', pmG, { filter: 'url(#propRimShadow)' });
      PA('M 52 186 L 322 229 L 322 496 L 52 541 Z', 'url(#tcCorkPat)', pmG);
      // Small header plate
      PA('M 118 164 L 254 186 L 254 214 L 118 192 Z', '#1F2855', pmG);
      TX(186, 193, 'Papan Musim', 13, '#F4B942', pmG, { weight: 600 });

      const filledCards = opts.papanFilled !== undefined ? opts.papanFilled : (season === 'KB1' ? 2 : (season === 'KB2' ? 5 : 8));
      const cardCols = ['#057A7C', '#2796A3', '#7BC67E', '#5CE1E6', '#057A7C', '#2796A3', '#F4B942', '#E2A44B', '#7BC67E'];
      for (let idx = 0; idx < 9; idx++) {
        const c = idx % 3;
        const r = Math.floor(idx / 3);
        const u0 = 0.08 + c * 0.30, u1 = u0 + 0.25;
        const v0 = 0.10 + r * 0.29, v1 = v0 + 0.23;
        const pt = (u, v) => {
          const px = 52 + (322 - 52) * u;
          const topY = 186 + (229 - 186) * u;
          const botY = 541 + (496 - 541) * u;
          return [px, topY + (botY - topY) * v];
        };
        const p00 = pt(u0, v0), p10 = pt(u1, v0), p11 = pt(u1, v1), p01 = pt(u0, v1);
        const pStr = `M ${p00[0].toFixed(1)} ${p00[1].toFixed(1)} L ${p10[0].toFixed(1)} ${p10[1].toFixed(1)} L ${p11[0].toFixed(1)} ${p11[1].toFixed(1)} L ${p01[0].toFixed(1)} ${p01[1].toFixed(1)} Z`;
        if (idx < filledCards) {
          PA(pStr, '#FDFEFE', pmG);
          const pTop = pt(u0, v0 + 0.06), pTopR = pt(u1, v0 + 0.06);
          PA(`M ${p00[0].toFixed(1)} ${p00[1].toFixed(1)} L ${p10[0].toFixed(1)} ${p10[1].toFixed(1)} L ${pTopR[0].toFixed(1)} ${pTopR[1].toFixed(1)} L ${pTop[0].toFixed(1)} ${pTop[1].toFixed(1)} Z`, cardCols[idx], pmG);
          const pinP = pt((u0 + u1) / 2, v0 + 0.015);
          CI(pinP[0], pinP[1], 4.2, '#D9534F', pmG);
        } else {
          PA(pStr, 'rgba(253,254,254,0.14)', pmG, { stroke: 'rgba(31,40,85,0.40)', 'stroke-width': '1.5', 'stroke-dasharray': '4 3' });
        }
      }
    }

    // 4. EAST WALL: Ruang Kaca Nadia (Glass Partition + Sliding Door) + Doorway to Ruang Rapat A2
    {
      const nadiaRoomG = G({}, bgMid);
      // Subtle interior back wall inside Nadia's office
      PA('M 1388 180 L 1735 128 L 1735 678 L 1388 660 Z', '#172E4E', nadiaRoomG);
      // Nadia seated cleanly inside the right glass bay (clear of 1545 mullion & handle!)
      drawCharacter(nadiaRoomG, 1650, 676, 0.48, 'nadia', 'typingSeated', -1, { chairAccent: '#5CE1E6' });
      drawOfficeDesk(nadiaRoomG, 1598, 678, 154, 78, { topCol: '#A8744A', bodyCol: '#142342' });
      R(1542, 542, 46, 36, '#0E1329', 4, nadiaRoomG);
      R(1546, 546, 38, 28, '#1E467A', 2, nadiaRoomG);

      // Translucent Glass Curtain + Sliding Door Frame
      PA('M 1384 164 L 1742 108 L 1742 746 L 1384 672 Z', 'rgba(92,225,230,0.12)', nadiaRoomG);
      // Diagonal glass shine
      PA('M 1420 160 L 1495 148 L 1435 680 L 1392 672 Z', '#FFFFFF', nadiaRoomG, { opacity: '0.10' });
      // Aluminum frames & sliding door track
      PA('M 1380 158 L 1748 100 L 1748 116 L 1380 174 Z', '#1A2D4F', nadiaRoomG);
      R(1378, 160, 14, 515, '#1A2D4F', 2, nadiaRoomG);
      R(1542, 134, 12, 575, '#1A2D4F', 2, nadiaRoomG);
      R(1736, 104, 16, 646, '#1A2D4F', 2, nadiaRoomG);
      // Sliding door handle + sign
      R(1524, 390, 8, 66, '#5CE1E6', 4, nadiaRoomG);
      addTagPill(nadiaRoomG, 1560, 154, 'Ruang Nadia', '#15254E', '#5CE1E6', { size: 12.5, h: 28, w: 132 });

      // Far Southeast edge: Doorway trim to Ruang Rapat A2
      PA('M 1785 110 L 1900 88 L 1900 785 L 1785 756 Z', '#132240', nadiaRoomG);
      PA('M 1798 135 L 1888 118 L 1888 776 L 1798 750 Z', '#213B66', nadiaRoomG);
      addTagPill(nadiaRoomG, 1844, 210, 'R. Rapat A2', '#057A7C', '#FDFEFE', { size: 11.5, h: 26, w: 112 });
    }

    // 5. Potted Plant + Bookshelf near Back Wall
    drawPlantPot(hero, 435, 692, 0.92, L.foliageMain, L.foliageShade);
    // Low storage credenza on North-East wall
    const credG = G({ transform: 'translate(1225, 592)' }, hero);
    R(-95, 0, 190, 74, '#182C52', 8, credG);
    R(-102, -8, 204, 12, '#A8744A', 4, credG);
    R(-76, 16, 64, 42, '#223D70', 5, credG);
    R(12, 16, 64, 42, '#223D70', 5, credG);

    // 6. CENTER-WEST: Meja Raka + Raka Seated + 5 Desk Props (Monitor, Ponsel, Kalender, Lampu, Cangkir)
    const deskX = 765, deskFloorY = 788;

    // Seasonal Cast Shadow under Raka & Desk
    if (season === 'KB3') {
      // Long warm shadow stretching East/Right from West sunset key
      PA('M 540 786 L 940 786 L 1220 826 L 690 826 Z', 'rgba(10,14,34,0.36)', hero);
    } else if (season === 'KB2') {
      // Short crisp shadow straight underneath
      EL(deskX, deskFloorY + 4, 215, 11, 'rgba(8,14,32,0.44)', hero);
    } else {
      // Soft morning shadow drifting SW
      PA('M 520 792 L 940 786 L 890 818 L 460 818 Z', 'rgba(10,16,38,0.30)', hero);
    }

    // Raka Seated behind/at his desk (unless opts.noRaka for custom blocking shots)
    if (!opts.noRaka) {
      stage.raka = drawCharacter(hero, 690, deskFloorY, 0.72, 'raka',
        opts.rakaPose || 'typingSeated',
        opts.rakaFacing !== undefined ? opts.rakaFacing : 1,
        {
          chairAccent: L.rimColor,
          rimColor: L.rimColor,
          ...(opts.rakaOpts || {})
        }
      );
    }

    // Open-knee-well desk in front of Raka's knees (`deskW = 420`)
    const deskTopY = deskFloorY - 128; // y = 660
    if (!opts.noDesk) {
      drawOfficeDesk(hero, deskX, deskFloorY, 420, 128, {
        topCol: season === 'KB3' ? '#D6975E' : '#C98A55',
        bodyCol: '#182B52',
        rimColor: L.rimColor,
        shadow: season === 'KB3' ? 'long_east' : (season === 'KB2' ? 'short' : 'soft_sw')
      });

      // Practical Glows on Desk Surface
      EL(625, deskTopY - 22, 165, 82, 'url(#tcGlowGold3200)', hero, { opacity: season === 'KB2' ? '0.22' : '0.84' });
      if (season === 'KB2') {
        EL(775, deskTopY - 68, 210, 125, 'url(#tcGlowTealMonitor)', stage.lighting, { opacity: '0.88' });
      } else {
        EL(880, deskTopY - 56, 115, 70, 'url(#tcGlowTealMonitor)', hero, { opacity: '0.32' });
      }

      // Desk Props (all grounded on deskTopY = 660):
      const lampG = G({ transform: `translate(588, ${deskTopY})` }, hero);
      R(-18, -7, 36, 7, '#15254E', 3.5, lampG);
      PA('M -4 -7 L -16 -64 L 22 -96 L 28 -90 L -7 -60 L 4 -7 Z', '#2796A3', lampG);
      PA('M 12 -102 L 42 -86 L 30 -72 L 4 -86 Z', '#F4B942', lampG);
      CI(27, -84, 7, '#FFF5C8', lampG);

      const calG = G({ transform: `translate(648, ${deskTopY})` }, hero);
      PA('M -18 0 L -12 -32 L 16 -32 L 22 0 Z', '#FDFEFE', calG);
      PA('M -12 -32 L 16 -32 L 14 -21 L -14 -21 Z', '#057A7C', calG);
      R(-6, -15, 16, 4, '#1F2855', 2, calG, { opacity: '0.45' });
      R(-6, -8, 12, 4, '#2796A3', 2, calG);

      const phG = G({ transform: `translate(735, ${deskTopY})` }, hero);
      PA('M -16 0 L -10 -7 L 18 -7 L 12 0 Z', '#0E1329', phG);
      PA('M -12 -1 L -8 -5.5 L 13 -5.5 L 9 -1 Z', '#5CE1E6', phG);

      const monG = G({ transform: `translate(885, ${deskTopY})` }, hero);
      R(-26, -7, 52, 7, '#6E87A4', 3.5, monG);
      R(-6, -28, 12, 23, '#526B87', 3, monG);
      R(-78, -124, 156, 100, '#0E1329', 11, monG);
      R(-71, -117, 142, 86, '#132C5E', 7, monG);
      R(-60, -108, 120, 14, '#057A7C', 4, monG);
      R(-60, -86, 56, 44, '#1B3F7D', 5, monG);
      CI(-32, -64, 12, '#7BC67E', monG);
      R(4, -86, 56, 10, '#5CE1E6', 3, monG);
      R(4, -70, 44, 9, '#F4B942', 3, monG);
      R(4, -55, 50, 9, '#7BC67E', 3, monG);

      const mugG = G({ transform: `translate(805, ${deskTopY})` }, hero);
      R(-11, -24, 22, 24, '#F4B942', 5, mugG);
      R(8, -19, 8, 12, '#F4B942', 4, mugG);
      R(10, -16, 4, 6, '#182B52', 2, mugG);
      PA('M -4 -30 C -8 -38 2 -44 -2 -52', 'none', mugG, { stroke: 'rgba(253,254,254,0.45)', 'stroke-width': '2.2', 'stroke-linecap': 'round' });
      PA('M 4 -29 C 8 -37 -2 -43 4 -50', 'none', mugG, { stroke: 'rgba(253,254,254,0.38)', 'stroke-width': '2.0', 'stroke-linecap': 'round' });
    }

    // 7. Apply 6-Component Season Lighting (Key, Fill, Rim, Practical, Gobo, Volumetric)
    applySeasonLighting(stage, season, { floorY: frontFloorEdge });

    return stage;
  }

  // ============================================================================
  // SET B — PT MITRA LOGISTIK (Camera B1 2-Floor Cutaway)
  // Upstairs (Lantai 2): Darma's closed glass office + Admin + Wulan's desk near window
  // Downstairs (Lantai 1): 3-bay pallet racks + Forklift + Joko near open loading dock
  // ============================================================================
  function buildSetB(stage, opts = {}) {
    const { bgFar, bgMid, hero, lighting } = stage;

    // Outdoor Daylight Sky Backdrop
    R(0, 0, 1920, 1080, 'url(#tcSkyKB1)', 0, bgFar);
    // Distant industrial skyline
    [[40, 260, 110, 560], [1760, 230, 130, 590], [1640, 320, 110, 500]].forEach(([bx, by, bw, bh]) => {
      R(bx, by, bw, bh, '#4B789C', 6, bgFar, { opacity: '0.52' });
    });
    // Exterior paved dark ground extending down through y=850..1080
    R(0, 826, 1920, 254, '#111D36', 0, bgMid);
    R(0, 826, 1920, 6, '#2796A3', 0, bgMid, { opacity: '0.55' });

    // Main 2-Story Cutaway Structural Shell (x=96..1824, y=104..828)
    const bX = 96, bW = 1728;
    // Outer roof & side walls
    R(bX, 104, bW, 724, '#152547', 14, bgMid, { filter: 'url(#cardShadow)' });
    // Lantai 2 Interior Wall (y=124..468)
    R(bX + 18, 124, bW - 36, 344, '#1E355E', 6, bgMid);
    // Lantai 1 Warehouse Interior Wall (y=492..814)
    R(bX + 18, 492, bW - 36, 322, '#172A4A', 6, bgMid);

    // Structural Floor Slabs (Cross-section concrete/steel beams)
    R(bX - 10, 100, bW + 20, 26, '#2D4163', 8, bgMid);
    R(bX - 10, 466, bW + 20, 28, '#2D4163', 4, bgMid);
    R(bX, 474, bW, 8, '#057A7C', 2, bgMid, { opacity: '0.75' });
    R(bX - 10, 812, bW + 20, 20, '#2A3D5C', 4, bgMid);

    if (opts.withStairs) {
      // Subtle cutaway architectural stairwell connecting Lantai 2 (y=466) & Lantai 1 (y=812) at x=738..818
      R(738, 466, 80, 346, '#13223F', 2, bgMid);
      R(738, 452, 80, 16, '#1E355E', 2, bgMid);
      for (let stIdx = 0; stIdx < 10; stIdx++) {
        const sx = 742 + (stIdx % 2 === 0 ? stIdx * 3.5 : (9 - stIdx) * 3.5);
        const sy = 482 + stIdx * 32;
        R(742, sy, 72, 10, '#2E4A75', 2, bgMid);
        R(742, sy, 72, 3, '#4E74A6', 1, bgMid);
      }
      LN('M 744 470 L 812 806', '#5CE1E6', 3.5, bgMid, { opacity: '0.45' });
    }

    // ---------- LANTAI 2 (UPSTAIRS — KANTOR) ----------
    // A. Ruang Kaca Pak Darma (Left: x=122..720, Pintu Tertutup Motif!)
    R(122, 134, 598, 330, '#16284A', 6, bgMid);
    // Warm office ceiling lamps inside Darma's room
    R(280, 134, 150, 10, '#FFE8A3', 5, bgMid);
    EL(355, 290, 210, 120, 'url(#tcGlowGold3200)', bgMid, { opacity: '0.28' });

    // Wall KPI frame inside Darma's office
    R(160, 178, 148, 92, '#10203D', 8, hero);
    R(174, 196, 120, 10, '#2796A3', 4, hero);
    R(174, 216, 42, 36, '#057A7C', 4, hero);
    R(226, 216, 68, 36, '#F4B942', 4, hero, { opacity: '0.75' });

    // Pak Darma seated inside behind glass!
    drawCharacter(hero, 430, 466, 0.50, 'darma', 'seated', -1, { chairAccent: '#F4B942' });
    drawOfficeDesk(hero, 375, 466, 230, 86, { topCol: '#B87A4B', bodyCol: '#10203E' });
    // Darma desk monitor & folder stack
    R(315, 316, 84, 58, '#0E1329', 6, hero);
    R(321, 322, 72, 46, '#1E3F7A', 4, hero);
    R(349, 374, 14, 7, '#6E87A4', 2, hero);
    R(428, 364, 56, 8, '#057A7C', 3, hero);
    R(430, 356, 52, 8, '#F4B942', 3, hero);

    // Glass Partition & Closed Sliding Glass Door OVER Darma's Room
    R(122, 134, 598, 330, 'rgba(130, 215, 235, 0.14)', 4, hero);
    // Frosted horizontal privacy stripe across glass
    R(122, 290, 598, 42, 'rgba(230, 242, 250, 0.18)', 0, hero);
    // Partition Mullions + Closed Door Frame + Red Closed Latch
    [122, 495, 712].forEach((mx) => R(mx, 134, 10, 332, '#2796A3', 2, hero));
    R(495, 286, 10, 48, '#F4B942', 3, hero);
    // Closed door badge & red closed indicator dot
    CI(526, 282, 8, '#D9534F', hero);
    addTagPill(hero, 255, 162, 'Kantor Pak Darma', '#0E1329', '#FDFEFE', { size: 12, h: 28, w: 162, dotColor: '#D9534F' });

    // B. Center Admin Bay (x=745..1175) — Real Office Activity
    R(780, 175, 185, 105, '#0F203D', 8, bgMid);
    PA('M 800 245 L 850 210 L 895 228 L 945 192', 'none', bgMid, { stroke: '#5CE1E6', 'stroke-width': '3', 'stroke-linecap': 'round' });
    R(1025, 290, 86, 176, '#233B66', 6, bgMid);
    R(1038, 306, 60, 34, '#2F4D82', 4, bgMid);
    R(1038, 350, 60, 34, '#2F4D82', 4, bgMid);
    R(1038, 394, 60, 34, '#2F4D82', 4, bgMid);
    drawCharacter(hero, 875, 466, 0.48, 'figuran', 'typingSeated', 1);
    drawOfficeDesk(hero, 925, 466, 185, 82, { topCol: '#C98A55', bodyCol: '#172A4F' });
    R(945, 326, 68, 50, '#0E1329', 6, hero);
    R(950, 331, 58, 40, '#1B4478', 3, hero);

    // C. Meja Bu Wulan dekat Jendela Timur (x=1205..1790)
    // Bright East Window overlooking daytime sky
    R(1560, 158, 224, 210, '#B8E5F5', 10, bgMid);
    R(1560, 158, 224, 14, '#1B2D4F', 4, bgMid);
    R(1668, 158, 10, 210, '#1B2D4F', 2, bgMid);
    R(1560, 260, 224, 10, '#1B2D4F', 2, bgMid);
    PA('M 1560 165 L 1784 165 L 1690 466 L 1410 466 Z', 'url(#tcBeamMorning)', lighting, { opacity: '0.52' });

    // Bu Wulan holding phone to ear beside her procurement desk (facing left -> continuity toward Raka!)
    drawCharacter(hero, 1510, 466, 0.48, 'wulan', 'phone', -1, { chairAccent: '#B5523B' });
    drawOfficeDesk(hero, 1360, 466, 215, 84, { topCol: '#C98A55', bodyCol: '#182C52' });
    R(1286, 322, 82, 54, '#0E1329', 6, hero);
    R(1292, 328, 70, 42, '#17376B', 4, hero);
    R(1298, 336, 26, 12, '#B5523B', 3, hero);
    R(1330, 336, 26, 12, '#F4B942', 3, hero);
    R(1298, 353, 58, 8, '#5CE1E6', 3, hero);
    addTagPill(hero, 1435, 162, 'Meja Bu Wulan', '#15254E', '#FDFEFE', { size: 12, h: 28, w: 146, dotColor: '#B5523B' });

    // ---------- LANTAI 1 (DOWNSTAIRS — GUDANG) ----------
    // Warehouse High-Bay LED Lights
    [320, 620, 960, 1320].forEach((lx) => {
      R(lx - 42, 492, 84, 12, '#E8FBFF', 5, bgMid);
      PA(`M ${lx - 36} 504 L ${lx + 36} 504 L ${lx + 110} 812 L ${lx - 110} 812 Z`, 'url(#tcBeamNoon)', lighting, { opacity: '0.30' });
    });

    // A. Rak Palet Tinggi 3 Lajur (x=130..750, y=525..812)
    for (let bay = 0; bay < 3; bay++) {
      const rx = 140 + bay * 204;
      const rw = 186;
      // Steel uprights & amber crossbeams
      R(rx, 522, 12, 290, '#2A4366', 2, bgMid);
      R(rx + rw - 12, 522, 12, 290, '#2A4366', 2, bgMid);
      [588, 668, 746].forEach((sy, tier) => {
        R(rx, sy, rw, 10, '#F4B942', 2, bgMid);
        // Wooden pallet
        R(rx + 14, sy - 10, rw - 28, 10, '#9E683B', 2, bgMid);
        // Realistic stacked logistics cartons, wrapped drums & blue crates (NO giant empty text labels!)
        if ((bay + tier) % 2 === 0) {
          R(rx + 20, sy - 58, 66, 48, '#C98A55', 4, bgMid);
          R(rx + 26, sy - 50, 18, 8, '#FDFEFE', 2, bgMid);
          R(rx + 92, sy - 46, 68, 36, '#2796A3', 4, bgMid);
          R(rx + 98, sy - 38, 22, 6, '#5CE1E6', 2, bgMid);
        } else {
          R(rx + 22, sy - 48, 52, 38, '#1F4B7A', 4, bgMid);
          R(rx + 82, sy - 56, 40, 46, '#D98E54', 4, bgMid);
          R(rx + 128, sy - 44, 34, 34, '#3A587D', 4, bgMid);
        }
      });
    }

    // B. Active Forklift in Center Aisle (x=790..1110, floor y=812)
    {
      const fkG = G({ transform: 'translate(920, 812)' }, hero);
      EL(0, 2, 118, 10, 'rgba(8,14,32,0.42)', fkG);
      // Forklift operator (figuran) seated cleanly inside driver cab
      drawCharacter(fkG, -10, -44, 0.44, 'figuran', 'seated', 1);
      // Mast & raised forks lifting pallet
      R(54, -220, 14, 206, '#1F2855', 3, fkG);
      R(68, -110, 62, 8, '#6E87A4', 2, fkG);
      // Pallet + wrapped cargo on forks
      R(72, -120, 74, 10, '#8A5630', 2, fkG);
      R(78, -164, 62, 44, '#D1935E', 4, fkG);
      R(84, -156, 16, 8, '#FDFEFE', 2, fkG);
      // Counterweight & main amber chassis + lower cab cowling masking seated legs cleanly
      PA('M -88 -62 L 48 -62 L 54 -14 L -88 -14 Z', '#F4B942', fkG);
      R(-88, -62, 52, 48, '#1F2855', 6, fkG);
      R(24, -84, 24, 48, '#1F2855', 4, fkG);
      PA('M -54 -62 L -48 -154 L 32 -154 L 42 -62', 'none', fkG, { stroke: '#1F2855', 'stroke-width': '7', 'stroke-linejoin': 'round' });
      // Tires
      CI(-54, -16, 18, '#0E1329', fkG);
      CI(-54, -16, 8, '#6E87A4', fkG);
      CI(30, -20, 22, '#0E1329', fkG);
      CI(30, -20, 10, '#6E87A4', fkG);
    }

    // C. Meja Mas Joko + Mas Joko near East Loading Dock (x=1150..1520)
    drawOfficeDesk(hero, 1275, 812, 195, 92, { topCol: '#9FB5CC', bodyCol: '#1C3054' });
    // Dispatch monitor + scanner on Joko's desk
    R(1210, 658, 76, 52, '#0E1329', 6, hero);
    R(1215, 663, 66, 42, '#057A7C', 3, hero);
    R(1222, 671, 48, 8, '#FDFEFE', 2, hero);
    R(1222, 685, 36, 7, '#F4B942', 2, hero);

    // Mas Joko (Orange safety vest #F28C28, grey tee, white helmet carried + clipboard)
    drawCharacter(hero, 1445, 812, 0.50, 'joko', 'holdHelmet', -1);
    addTagPill(hero, 1345, 536, 'Area Mas Joko', '#15254E', '#FDFEFE', { size: 12, h: 28, w: 146, dotColor: '#F28C28' });

    // D. East Open Loading Dock Door + Daylight Streaming In (x=1560..1810)
    R(1568, 530, 232, 282, '#BFE6F7', 6, bgMid);
    // Exterior horizon yard & trees outside open dock bay
    R(1568, 735, 232, 77, '#A7BCCF', 0, bgMid);
    CI(1605, 725, 26, '#7BC67E', bgMid);
    CI(1642, 728, 22, '#5BA364', bgMid);
    // Parked Delivery Truck rear corner visible outside dock
    R(1690, 562, 110, 224, '#FDFEFE', 6, bgMid);
    R(1690, 562, 110, 42, '#057A7C', 4, bgMid);
    R(1698, 756, 16, 10, '#D9534F', 3, bgMid);
    R(1776, 756, 16, 10, '#D9534F', 3, bgMid);
    // Raised roll-up shutter door slats at top of bay
    R(1568, 530, 232, 54, '#5E748E', 4, hero);
    [542, 556, 570].forEach((sy) => R(1574, sy, 220, 4, '#3F546E', 2, hero));
    // Hazard stripes on dock bumper
    for (let sx = 1568; sx < 1800; sx += 28) {
      R(sx, 804, 14, 10, '#F4B942', 0, hero);
      R(sx + 14, 804, 14, 10, '#0E1329', 0, hero);
    }
    // Strong volumetric daylight beam streaming diagonally inside from open dock!
    PA('M 1568 584 L 1800 584 L 1540 812 L 1160 812 Z', 'url(#tcBeamMorning)', lighting, { opacity: '0.88' });

    return stage;
  }

  // ============================================================================
  // SET C — KEBUN HUBUNGAN (Camera C1 Isometric-35° Overview · 40m × 30m)
  // North: Waduk + Pump House/Control Panel (KB2)
  // Center: 5 Stakeholder Plots (Role Signposts + Growth Stages)
  // Around Raka's Plot: Dashed Teal Pagar Kewenangan + East Gate -> Pos Nadia
  // Irrigation Channels + Wooden Sluices + Waterwheel (W) + Harvest Shed (SW KB3)
  // ============================================================================
  function buildSetC(stage, season = 'KB1', opts = {}) {
    const L = SEASON_LIGHTING[season] || SEASON_LIGHTING.KB1;
    const { bgFar, bgMid, hero, ui } = stage;
    const labelsLayer = opts.labelsParent || ui || hero;

    // 1. Sky & Horizon Background (Clean uncluttered top backdrop, bottom y=850..1080 clean ground)
    const skyGrad = season === 'KB1' ? 'url(#tcSkyKB1)' : (season === 'KB2' ? 'url(#tcSkyKB2)' : 'url(#tcSkyKB3)');
    R(0, 0, 1920, 1080, skyGrad, 0, bgFar);

    // Subtle distant rolling hills at horizon y=360..460
    PA('M 0 430 Q 420 330 960 400 Q 1500 320 1920 420 L 1920 1080 L 0 1080 Z',
      season === 'KB3' ? '#364466' : '#254F6B', bgFar, { opacity: '0.52' });
    // Deep clean base below isometric garden island (leaves y=850..1080 unobstructed!)
    if (opts.meadowGround) {
      const topMeadow = season === 'KB1' ? '#489157' : (season === 'KB2' ? '#3F8666' : '#8C6B35');
      const botMeadow = season === 'KB1' ? '#326A3E' : (season === 'KB2' ? '#2A5E48' : '#584122');
      R(-400, 540, 2720, 320, topMeadow, 0, bgFar);
      R(-400, 820, 2720, 360, botMeadow, 0, bgFar);
      // Soft rolling lawn curve transition (calm foreground band in y=850..1080, zero text/clutter)
      PA('M -400 795 Q 420 755 960 795 Q 1500 835 2320 795 L 2320 1180 L -400 1180 Z', botMeadow, bgFar, { opacity: '0.78' });
      // Subtle garden stepping-stone trail extending gently from Kebun East gate toward south-east terrace
      [[1255, 705, 16, 7], [1310, 742, 18, 8], [1375, 782, 20, 8], [1450, 818, 22, 9]].forEach(([sx, sy, rx, ry]) => {
        EL(sx, sy, rx, ry, '#C8DCE8', bgFar, { opacity: '0.32' });
      });
      // Subtle low foreground corner timber rail far left (kept below 825 or muted out of center caption box)
      R(-220, 778, 560, 12, '#694932', 4, bgFar, { opacity: '0.45' });
      [-140, 20, 180].forEach((px) => R(px, 764, 14, 48, '#543925', 4, bgFar, { opacity: '0.45' }));
    } else {
      const baseGround = season === 'KB1' ? 'url(#tcFloorKB1)' : (season === 'KB2' ? 'url(#tcFloorKB2)' : 'url(#tcFloorKB3)');
      R(0, 560, 1920, 520, baseGround, 0, bgFar);
    }

    // Isometric 35-deg Projection Helper (Centered on 1920x1080, bottom tip at y=795!)
    const ox = 960, oy = 152, sx = 23.0, sy = 10.2;
    const iso = (u, v, z = 0) => [ox + (u - v) * sx, oy + (u + v) * sy - z];
    const isoPoly = (pts, fill, parent = hero, attrs = {}) => {
      const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
      return PA(d, fill, parent, attrs);
    };
    const isoQuad = (u0, v0, u1, v1, z, fill, parent = hero, attrs = {}) => {
      return isoPoly([iso(u0, v0, z), iso(u1, v0, z), iso(u1, v1, z), iso(u0, v1, z)], fill, parent, attrs);
    };
    const isoBox = (u0, v0, du, dv, h, topCol, leftCol, rightCol, parent = hero, zBase = Z) => {
      const g = G({}, parent);
      const u1 = u0 + du, v1 = v0 + dv;
      const z0 = zBase, z1 = zBase + h;
      isoPoly([iso(u0, v1, z1), iso(u1, v1, z1), iso(u1, v1, z0), iso(u0, v1, z0)], leftCol, g);
      isoPoly([iso(u1, v0, z1), iso(u1, v1, z1), iso(u1, v1, z0), iso(u1, v0, z0)], rightCol, g);
      isoQuad(u0, v0, u1, v1, z1, topCol, g);
      return g;
    };

    // 2. Main 40m x 30m Garden Platform Slab (`u: 0..32, v: 0..30`, thickness 34px from z=0..34)
    const Z = 34;
    const turfCol = season === 'KB1' ? '#5AA867' : (season === 'KB2' ? '#4C9B77' : '#C99C4A');
    const turfAlt = season === 'KB1' ? '#4E995B' : (season === 'KB2' ? '#418A69' : '#B5893D');
    isoBox(0, 0, 32, 30, Z, turfCol, '#694932', '#4D3422', bgMid, 0);
    isoQuad(1, 1, 31, 29, Z + 0.2, turfAlt, bgMid, { opacity: '0.28' });

    // 3. NORTH: Waduk (Reservoir `u: 2..10, v: 1.5..8.5`)
    isoBox(2, 1.5, 8, 7, 14, '#7D95AB', '#5D748A', '#475B6E', hero, Z);
    isoQuad(2.6, 2.1, 9.4, 7.9, Z + 14.3, '#2796A3', hero);
    isoQuad(3.0, 2.5, 8.8, 7.2, Z + 14.5, '#5CE1E6', hero, { opacity: '0.42' });
    const wMid = iso(6, 5, Z + 15);
    LN(`M ${wMid[0] - 32} ${wMid[1]} Q ${wMid[0]} ${wMid[1] - 6} ${wMid[0] + 32} ${wMid[1]}`, '#E6F2FA', 2.2, hero, { opacity: '0.75' });
    LN(`M ${wMid[0] - 18} ${wMid[1] + 10} Q ${wMid[0] + 8} ${wMid[1] + 5} ${wMid[0] + 28} ${wMid[1] + 10}`, '#E6F2FA', 1.8, hero, { opacity: '0.60' });
    addTagPill(labelsLayer, wMid[0], wMid[1] - 48, 'Waduk Utama', '#1F2855', '#5CE1E6', { size: 12, h: 26, w: 124 });

    // 4. Saluran Irigasi Utara -> Selatan + Pintu Air Kayu + Branch Channels
    isoQuad(9.6, 4.2, 11.4, 19.5, Z + 0.6, '#2796A3', hero);
    isoQuad(10.0, 4.6, 11.0, 19.1, Z + 0.9, '#5CE1E6', hero, { opacity: '0.52' });
    isoQuad(11.0, 13.0, 25.5, 14.2, Z + 0.6, '#2796A3', hero);
    isoQuad(4.5, 8.5, 5.7, 23.5, Z + 0.6, '#2796A3', hero);
    {
      const whPos = iso(5.1, 14.5, Z + 16);
      const whG = G({ transform: `translate(${whPos[0].toFixed(1)},${whPos[1].toFixed(1)})` }, hero);
      CI(0, 0, 18, 'none', whG, { stroke: '#8A5630', 'stroke-width': '4.5' });
      LN('M -22 0 L 22 0 M 0 -22 L 0 22', '#C98A55', 4, whG);
      CI(0, 0, 5, '#F4B942', whG);
    }

    // Wooden Sluice Gate (Pintu Air Kayu) at Reservoir Outlet
    isoBox(9.4, 7.2, 2.2, 0.7, 18, '#C98A55', '#8A5630', '#6E4223', hero, Z);

    // 5. KB2 / KB3: Rumah Pompa & Panel Kontrol + Pipa Irigasi + Active Sprinkler Mist
    if (season === 'KB2' || season === 'KB3') {
      const phG = G({}, hero);
      isoBox(12.2, 2.0, 4.3, 3.8, 42, '#DCE8F2', '#057A7C', '#035658', phG, Z);
      isoBox(11.9, 1.7, 4.9, 4.4, 8, '#1F2855', '#151C3D', '#0E1329', phG, Z + 42);
      const pScreen = iso(14.3, 5.8, Z + 24);
      R(pScreen[0] - 18, pScreen[1] - 14, 36, 24, '#0E1329', 4, phG);
      CI(pScreen[0] - 8, pScreen[1] - 2, 4, '#7BC67E', phG);
      CI(pScreen[0] + 6, pScreen[1] - 2, 4, '#5CE1E6', phG);

      const pStart = iso(13.5, 5.8, Z + 6);
      const pNode1 = iso(13.5, 11.0, Z + 3);
      const pNode2 = iso(22.5, 10.2, Z + 3);
      const pNode3 = iso(16.5, 18.2, Z + 3);
      LN(`M ${pStart[0]} ${pStart[1]} L ${pNode1[0]} ${pNode1[1]} L ${pNode2[0]} ${pNode2[1]} M ${pNode1[0]} ${pNode1[1]} L ${pNode3[0]} ${pNode3[1]}`, '#057A7C', 5.5, phG);
      LN(`M ${pStart[0]} ${pStart[1]} L ${pNode1[0]} ${pNode1[1]} L ${pNode2[0]} ${pNode2[1]} M ${pNode1[0]} ${pNode1[1]} L ${pNode3[0]} ${pNode3[1]}`, '#5CE1E6', 2.0, phG);
      CI(pNode1[0], pNode1[1] - 4, 7, '#F4B942', phG);

      // Active irrigation spray droplets in KB2
      if (season === 'KB2') {
        [pNode2, pNode3].forEach((sp) => {
          PA(`M ${sp[0]} ${sp[1] - 4} Q ${sp[0] - 14} ${sp[1] - 24} ${sp[0] - 24} ${sp[1] - 8}`, 'none', phG, { stroke: '#5CE1E6', 'stroke-width': '2', 'stroke-dasharray': '3 3' });
          PA(`M ${sp[0]} ${sp[1] - 4} Q ${sp[0] + 14} ${sp[1] - 24} ${sp[0] + 24} ${sp[1] - 8}`, 'none', phG, { stroke: '#5CE1E6', 'stroke-width': '2', 'stroke-dasharray': '3 3' });
        });
      }

      const phLbl = iso(14.3, 1.8, Z + 56);
      addTagPill(labelsLayer, phLbl[0], phLbl[1] - 26, 'Rumah Pompa', '#057A7C', '#FDFEFE', { size: 11.5, h: 25, w: 120 });
    }

    // 6. KB3: Gudang Sortir Panen cleanly in South-West outer edge (`u: 14.2..19.0, v: 24.4..28.6`)
    if (season === 'KB3') {
      const shG = G({}, hero);
      isoBox(14.2, 24.4, 4.8, 4.2, 36, '#F3E3C8', '#C98A55', '#8A5630', shG, Z);
      const rTop = iso(16.6, 26.5, Z + 62);
      const rFL = iso(14.0, 28.8, Z + 36);
      const rFR = iso(19.2, 28.8, Z + 36);
      const rBR = iso(19.2, 24.2, Z + 36);
      const rBL = iso(14.0, 24.2, Z + 36);
      isoPoly([rFL, rFR, rTop], '#B5523B', shG);
      isoPoly([rFR, rBR, rTop], '#8E3C29', shG);
      isoPoly([rBL, rFL, rTop], '#CC6750', shG);
      const crPos = iso(20.4, 26.4, Z + 4);
      R(crPos[0] - 16, crPos[1] - 12, 32, 18, '#8A5630', 3, shG);
      CI(crPos[0] - 6, crPos[1] - 13, 5, '#F4B942', shG);
      CI(crPos[0] + 6, crPos[1] - 13, 5, '#E2A44B', shG);
      const shLbl = iso(16.6, 29.5, Z);
      addTagPill(labelsLayer, shLbl[0], shLbl[1] + 20, 'Gudang Panen', '#8A5630', '#F4B942', { size: 11.5, h: 25, w: 126 });
    }

    // 7. Pagar Kewenangan (Dashed Teal #2796A3 around Raka's Stewardship Zone: u=12..25.8, v=7.8..21.5)
    {
      const fU0 = 12.0, fU1 = 25.8, fV0 = 7.8, fV1 = 21.5, gV0 = 13.5, gV1 = 16.5;
      const pNW = iso(fU0, fV0, Z + 16), pNE = iso(fU1, fV0, Z + 16);
      const pSE = iso(fU1, fV1, Z + 16), pSW = iso(fU0, fV1, Z + 16);
      const gA  = iso(fU1, gV0, Z + 16), gB  = iso(fU1, gV1, Z + 16);

      isoQuad(fU0, fV0, fU1, fV1, Z + 0.3, 'rgba(5,122,124,0.12)', hero);

      const drawFenceSeg = (a, b) => {
        LN(`M ${a[0].toFixed(1)} ${a[1].toFixed(1)} L ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, '#2796A3', 5.0, hero, { 'stroke-dasharray': '12 9' });
        LN(`M ${a[0].toFixed(1)} ${a[1].toFixed(1)} L ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, '#5CE1E6', 1.8, hero, { 'stroke-dasharray': '12 9', opacity: '0.8' });
      };
      drawFenceSeg(pNW, pNE);
      drawFenceSeg(pNW, pSW);
      drawFenceSeg(pSW, pSE);
      drawFenceSeg(pNE, gA);
      drawFenceSeg(gB, pSE);

      [
        iso(fU0, fV0, Z), iso(fU1, fV0, Z), iso(fU1, fV1, Z), iso(fU0, fV1, Z),
        iso(fU1, gV0, Z), iso(fU1, gV1, Z)
      ].forEach((pt, pi) => {
        const isGate = pi >= 4;
        R(pt[0] - 4, pt[1] - 24, 8, 24, isGate ? '#F4B942' : '#057A7C', 3, hero);
      });

      // Stepping-stone path East out of gate to Pos Nadia
      for (let step = 0; step < 4; step++) {
        const sp = iso(26.4 + step * 1.1, 15.0 + (step % 2 ? 0.3 : -0.3), Z + 1);
        EL(sp[0], sp[1], 10, 5, '#D4E4F0', hero, { opacity: '0.88' });
      }

      const fLbl = iso(19.0, fV1 + 0.8, Z + 16);
      addTagPill(labelsLayer, fLbl[0], fLbl[1] + 22, 'Pagar Kewenangan', '#057A7C', '#FDFEFE', { size: 11.5, h: 25, w: 158 });
    }

    // 8. 5 Stakeholder Plots + Growth Stages + Role Signposts (separated cleanly >=60px!)
    const ovStages = opts.plotStages || {};
    const plots = [
      {
        id: 'keputusan', u: 14.2, v: 9.6, sdu: -0.35, sdv: 2.35, role: 'Keputusan', sub: 'Darma',
        stage: ovStages.keputusan !== undefined ? ovStages.keputusan : (season === 'KB1' ? 0 : (season === 'KB2' ? 1 : 0))
      },
      {
        id: 'pembeli', u: 21.8, v: 9.5, sdu: -1.15, sdv: 1.95, role: 'Pembeli', sub: 'Wulan',
        stage: ovStages.pembeli !== undefined ? ovStages.pembeli : (season === 'KB1' ? -1 : (season === 'KB2' ? 1 : 2))
      },
      {
        id: 'pengguna', u: 16.5, v: 18.0, sdu: -1.55, sdv: 1.85, role: 'Pengguna', sub: 'Joko',
        stage: ovStages.pengguna !== undefined ? ovStages.pengguna : (season === 'KB1' ? 2 : (season === 'KB2' ? 2 : 3))
      },
      {
        id: 'pengaruh', u: 6.2, v: 17.0, sdu: -1.35, sdv: 1.85, role: 'Pengaruh', sub: 'Tim Ops',
        stage: ovStages.pengaruh !== undefined ? ovStages.pengaruh : (season === 'KB1' ? 1 : (season === 'KB2' ? 2 : 3))
      },
      {
        id: 'penjaga', u: 6.6, v: 24.0, sdu: -1.15, sdv: 1.95, role: 'Penjaga Akses', sub: 'Admin',
        stage: ovStages.penjaga !== undefined ? ovStages.penjaga : (season === 'KB1' ? 'U' : (season === 'KB2' ? 0 : 1))
      }
    ];

    plots.forEach((pl) => {
      isoBox(pl.u - 1.7, pl.v - 1.5, 3.4, 3.0, 9, '#5C3E2B', '#452D1E', '#362216', hero, Z);
      const center = iso(pl.u, pl.v, Z + 9);

      if (season === 'KB3') {
        EL(center[0] + 22, center[1] + 2, 28, 7, 'rgba(10,14,34,0.28)', hero);
      } else {
        EL(center[0], center[1] + 2, 20, 6, 'rgba(10,14,34,0.24)', hero);
      }

      if (pl.stage !== null && pl.stage !== 'none') {
        drawMeteranPlant(hero, center[0], center[1], 0.72, pl.stage, {
          withMound: false,
          leafCol: L.foliageMain,
          leafShade: L.foliageShade
        });
      }

      if (!opts.noSignposts) {
        const signPt = iso(pl.u + (pl.sdu || -1.1), pl.v + (pl.sdv || 1.9), Z + 9);
        R(signPt[0] - 2.5, signPt[1] - 28, 5, 28, '#8A5630', 2, hero);
        const sw = Math.max(98, pl.role.length * 8.2 + 24);
        R(signPt[0] - sw / 2, signPt[1] - 52, sw, 26, '#1F2855', 8, labelsLayer, { filter: 'url(#propRimShadow)' });
        R(signPt[0] - sw / 2, signPt[1] - 52, sw, 4, pl.stage === -1 ? '#D9534F' : '#5CE1E6', 2, labelsLayer);
        TX(signPt[0], signPt[1] - 35, pl.role, 11.5, '#FDFEFE', labelsLayer, { weight: 600 });
      }
    });

    // 9. Characters drawn AFTER plots for clean depth layering (0% overlap with beds!)
    if (!opts.noNadia) {
      const posN = iso(31.2, 14.5, Z);
      EL(posN[0], posN[1], 24, 11, '#1F2855', hero, { opacity: '0.35' });
      drawCharacter(hero, posN[0], posN[1], 0.31, 'nadia', 'presentLeft', -1);
      addTagPill(labelsLayer, posN[0], posN[1] - 182, 'Pos Nadia', '#5B3A6E', '#FDFEFE', { size: 11.5, h: 25, w: 106 });
    }

    if (!opts.noRaka) {
      const rakaPt = iso(24.2, 20.6, Z);
      drawCharacter(hero, rakaPt[0], rakaPt[1], 0.31, 'raka',
        season === 'KB1' ? 'waterCan' : (season === 'KB2' ? 'holdTablet' : 'holdFolder'),
        -1
      );
    }

    stage._iso = iso;
    stage._setCPlots = plots;

    // 10. Seasonal Lighting Pass
    applySeasonLighting(stage, season, { floorY: 820 });

    return stage;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    drawOfficeDesk,
    drawPlantPot,
    buildSetA,
    buildSetB,
    buildSetC
  });
})(typeof window !== 'undefined' ? window : globalThis);
