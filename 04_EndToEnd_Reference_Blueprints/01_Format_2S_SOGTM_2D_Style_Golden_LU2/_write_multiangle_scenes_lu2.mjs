import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sceneFile = path.join(__dirname, '_scenes_kurz_kokbisa_lu2.js');
const lines = fs.readFileSync(sceneFile, 'utf8').split('\n');
const headLines = lines.slice(0, 1652).join('\n');

const multiAngleBody = `

/* ============================================================================
   SCENE B02 (Slot 1 | dur = 27.60s | P = 1.10s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Act 1 (x = 0..1450): OVER-THE-SHOULDER (OTS) Executive Briefing — blurred
       foreground Boss back-of-head & shoulder + angled 2.5D trapezoidal desk +
       Waist-Up Medium Shot (MS) of Raka (VO lip-sync) & Nadia!
     * Act 2 (x = 1850..3450): HIGH-ANGLE ESTABLISHING WIDE SHOT (EWS) of a giant
       multi-row NusaNet NOC Hall with miniature 0.46x operators!
     * Act 3: EXTREME CLOSE-UP (ECU, z=1.48) on the frantic sweating 18% Chat
       Agent ('gasp' mouth expression + raining coral chat bubbles)!
============================================================================ */
{
  const B = 15.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b02_nusanet_command_5stations_gag', B, B + 30.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 265, customFg: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 760, y: 540, rx: 320, ry: 210, grad: 'url(#kkHaloCyan)', op: 0.28 },
    { lt: P + 10.2, x: 2560, y: 520, rx: 520, ry: 310, grad: 'url(#kkHaloCyan)', op: 0.36 },
    { lt: P + 21.5, x: 3180, y: 585, rx: 360, ry: 250, grad: 'url(#kkHaloCoral)', op: 0.78 }
  ]);

  // ---------------- ACT 1 (x = 0..1450): OTS BRIEFING SUITE ----------------
  const act1G = G({ 'data-is-char': '1' }, env.hero);
  R(-400, 120, 1920, 980, '#163552', 0, act1G);
  [120, 560, 1000].forEach((wx) => {
    R(wx, 150, 340, 430, '#6FB4CA', 16, act1G, { opacity: '0.25' });
  });
  R(-400, 650, 1920, 520, '#10263E', 0, act1G);

  // Waist-Up Medium Shot (MS) of Raka (facing left toward Boss, lip-syncing) & Nadia
  const rakaBrief = mkKurzChar(env.hero, 775, 1055, 1.32, 'raka', -1, { withClipboard: true });
  const nadiaBrief = mkKurzChar(env.hero, 1065, 1055, 1.28, 'nadia', -1, { withTablet: true });

  // Angled 2.5D Trapezoidal Executive Desk in front of Raka & Nadia's waists
  const otsDeskG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 90 1120 L 430 748 L 1220 748 L 1430 1120 Z', '#8A5630', otsDeskG);
  PA('M 115 1095 L 442 758 L 1208 758 L 1405 1095 Z', KK.WOOD_WARM, otsDeskG);
  drawCoffeeMugProp(otsDeskG, 485, 835, KK.GOLD_WARM, B + 0.1, V + 9.9);

  // Mission Dossier sliding across perspective desk during 1.10s B-Roll lead-in!
  const dossierG = G({ 'data-is-char': '1', 'data-self-tf': '1' }, env.hero);
  PA('M -68 -24 L 58 -30 L 76 22 L -52 30 Z', KK.MINT_VIVID, dossierG);
  PA('M -48 -12 L 38 -16 L 46 8 L -40 12 Z', KK.WHITE_PURE, dossierG);

  // Briefing Floating Visuals (0% overlap with heads!)
  drawSolidPill(env.hero, 640, 172, 'Kasus NusaNet', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.75, { size: 19, tExit: V + 9.90 });
  drawMorphActor(env.hero, 555, 420, [
    { t: V + 0.95, shape: 'orb', col: KK.CYAN_NEON, scale: 0.84 },
    { t: V + 5.15, shape: 'shield', col: KK.MINT_VIVID, scale: 0.94 },
    { t: V + 7.55, shape: 'bars3', col: KK.GOLD_WARM, scale: 0.98 }
  ], { haloGrad: 'url(#kkHaloCyan)', tExit: V + 9.90, noBob: true });
  drawSolidPill(env.hero, 435, 272, 'Nilai Daya Saing', KK.MINT_DEEP, KK.WHITE_PURE, V + 5.35, { size: 16, tExit: V + 9.90 });
  drawSolidPill(env.hero, 655, 272, '3 Tren Prioritas', KK.NAVY_CARD, KK.GOLD_WARM, V + 7.75, { size: 16, tExit: V + 9.90 });

  // Blurred Foreground OTS Boss Back-of-Head & Broad Suit Shoulder on Left!
  const otsBossFg = drawOTSForegroundActor(env.hero, 235, 975, 1.32, 'boss', 'left');

  // -------- ACT 2 & 3 (x = 1750..3650): HIGH-ANGLE GIANT NOC HALL -> ECU 18% --------
  const nocHallG = G({ 'data-is-char': '1' }, env.hero);
  R(1620, -240, 2350, 520, '#0C1D3E', 0, nocHallG);
  // Giant NOC curved video-wall at top of high-angle hall
  R(1980, 95, 1380, 145, '#132D5E', 20, nocHallG);
  R(2010, 112, 420, 110, '#0A1938', 12, nocHallG);
  R(2460, 112, 420, 110, '#0A1938', 12, nocHallG);
  R(2910, 112, 420, 110, '#2B1028', 12, nocHallG);
  // Steep High-Angle Perspective NOC Floor Grid (y = 265 .. 1180)
  PA('M 1620 265 L 3970 265 L 3970 1220 L 1620 1220 Z', '#0E2348', nocHallG);
  for (let gx = 1850; gx <= 3550; gx += 240) {
    PA('M ' + gx + ' 265 L ' + (gx + (gx - 2680) * 0.55).toFixed(0) + ' 1150 L ' + (gx + 6 + (gx - 2680) * 0.55).toFixed(0) + ' 1150 L ' + (gx + 4) + ' 265 Z', 'rgba(92,225,230,0.10)', nocHallG);
  }
  [360, 500, 670, 860].forEach((gy) => {
    R(1720, gy, 1980, 3, 'rgba(92,225,230,0.10)', 0, nocHallG);
  });

  // Elevated Glass Mezzanine Walkway on upper-left where miniature Raka & Nadia overlook the giant NOC!
  PA('M 1760 465 L 2260 465 L 2310 505 L 1760 505 Z', '#1D3E6E', nocHallG);
  R(1760, 418, 515, 48, 'rgba(92,225,230,0.18)', 6, nocHallG);
  const rakaNoc = mkKurzChar(env.hero, 2035, 468, 0.54, 'raka', 1, { withClipboard: true });
  const nadiaNoc = mkKurzChar(env.hero, 2155, 468, 0.52, 'nadia', 1, { withTablet: true });

  // Multi-row Miniature 0.45x NOC Agents showing vast 80-Agent scale!
  const miniSeats = [
    [2160, 625, 'cs_agent'], [2430, 625, 'analyst_m'], [2700, 625, 'cs_agent'],
    [2090, 790, 'analyst_m'], [2380, 790, 'cs_agent'], [2670, 790, 'analyst_m']
  ].map(([sx, sy, rl]) => mkKurzSeatedActor(env.hero, sx, sy, 0.46, rl, 1, {
    monCol: KK.CYAN_SOFT, monScreen: '#0E2A47'
  }));

  drawSolidPill(env.hero, 2580, 155, 'Data Ilustrasi NusaNet', KK.NAVY_CARD, KK.GOLD_WARM, V + 10.20, { size: 18, tExit: V + 21.30 });
  drawKineticStat(env.hero, 2365, 292, 80, '', 'Agen Ahli', KK.MINT_VIVID, KK.MINT_DEEP, V + 12.55, { numSize: 44, labelSize: 15, icon: 'check', tExit: V + 21.30 });
  drawSolidPill(env.hero, 2650, 338, 'Riwayat Terpusat', KK.NAVY_CARD, KK.CYAN_SOFT, V + 14.40, { size: 15, tExit: V + 21.30 });
  drawSolidPill(env.hero, 2925, 338, 'Bantuan 24 Jam', KK.NAVY_CARD, KK.GOLD_WARM, V + 16.35, { size: 15, tExit: V + 21.30 });
  drawKineticStat(env.hero, 2550, 505, 62, '%', 'Kontak Pertama', KK.CYAN_NEON, KK.NAVY_CARD, V + 18.45, { numSize: 44, labelSize: 15, tExit: V + 21.30 });

  // ACT 3 HERO TARGET (x = 3160, y = 785): Large Forefront Red-Alert Chat Desk for Extreme Close-Up (ECU)!
  const chatEcuUnit = mkKurzSeatedActor(env.hero, 3140, 835, 1.08, 'cs_agent', 1, {
    monCol: KK.CORAL_CRISIS,
    monScreen: '#3A102B'
  });
  drawKineticStat(env.hero, 3235, 355, 18, '%', 'Chat Daring', KK.CORAL_CRISIS, KK.CRIMSON_DEEP, V + 21.85, {
    numSize: 52, labelSize: 17, icon: 'cross'
  });
  for (let m = 0; m < 5; m++) {
    const bx = 2850 + (m % 2) * 86;
    const by = 452 + Math.floor(m / 2) * 48;
    const bub = G({ opacity: '0' }, env.hero);
    R(-28, -15, 56, 30, KK.CORAL_CRISIS, 11, bub);
    CI(-9, 0, 3.2, KK.WHITE_PURE, bub);
    CI(0, 0, 3.2, KK.WHITE_PURE, bub);
    CI(9, 0, 3.2, KK.WHITE_PURE, bub);
    animateSquashBounceProp(bub, bx, by, V + 22.15 + m * 0.14, { dropH: 54, squash: 0.24 });
  }

  // Blurred Foreground Glass Railing Silhouette on right edge
  PA('M 3490 1160 L 3560 760 L 3780 760 L 3780 1160 Z', '#060F26', env.hero, { opacity: '0.52', filter: 'url(#kkFgHeavyBlur)' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    // Smooth 1.10s B-Roll slide of mission dossier across OTS desk before VO starts!
    const dU = easeOutCubic(clamp01(lt / 1.05));
    dossierG.setAttribute('transform', 'translate(' + lerp(395, 690, dU).toFixed(1) + ',' + lerp(885, 818, dU).toFixed(1) + ') scale(' + lerp(1.12, 0.94, dU).toFixed(2) + ')');
    // Subtle OTS foreground parallax shift
    const otsShift = (camNull.cx - 650) * -0.18;
    otsBossFg.setAttribute('transform', 'translate(' + (235 + otsShift).toFixed(1) + ', 975) scale(1.32)');

    // Raka-only VO Lip-Sync on Act 1 MS & Act 2 NOC Mezzanine!
    animateSceneActor(rakaBrief, t, [
      { t: B + 0.0, dur: 0.4, pose: 'calmFront' },
      { t: V + 0.6, dur: 0.5, pose: 'presentLeft' },
      { t: V + 5.1, dur: 0.5, pose: 'pointLeft' }
    ], lt >= P && lt <= P + 9.95, B);
    animateSceneActor(nadiaBrief, t, 'calmFront', false, B);

    animateSceneActor(rakaNoc, t, 'pointRight', lt > P + 10.1 && lt <= P + 21.4, B);
    animateSceneActor(nadiaNoc, t, 'presentRight', false, B);
    miniSeats.forEach((u) => animateSceneActor(u.ch, t, 'typingSeated', false, B));

    // ECU 18% Chat Agent: frantic typing + sweat drop + contextual 'gasp' mouth (NOT VO lip-sync!)
    animateSceneActor(chatEcuUnit.ch, t, 'typingSeated', false, B);
    if (lt >= P + 21.6) {
      const cyc = ((lt - (P + 21.6)) * 1.9) % 1;
      if (chatEcuUnit.ch.__sweatG) {
        chatEcuUnit.ch.__sweatG.setAttribute('opacity', Math.sin(cyc * Math.PI).toFixed(2));
        chatEcuUnit.ch.__sweatG.setAttribute('transform', 'translate(44,' + (-96 + cyc * 24).toFixed(1) + ')');
      }
      chatEcuUnit.ch.__mouthGesture = { mode: 'gasp', amt: 0.88 };
      setCharMoodFace(chatEcuUnit.ch, 'sad');
    } else {
      if (chatEcuUnit.ch.__sweatG) chatEcuUnit.ch.__sweatG.setAttribute('opacity', '0');
      chatEcuUnit.ch.__mouthGesture = null;
      setCharMoodFace(chatEcuUnit.ch, 'normal');
    }
  });
}

/* ============================================================================
   SCENE B03 (Slot 2 | dur = 21.20s | P = 1.00s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Act 1 (Left, x = 150..920): 1-Point Vanishing-Perspective Vault Corridor
       (receding floor/ceiling lines & angled 2.5D resource bays)
     * Act 2 (Right, x = 1120..2020): WAIST-UP MEDIUM SHOT (MS, y=1065, sc=1.30)
       at an angled 2.5D Customer Service Counter framed by blurred foreground
       monstera leaves!
============================================================================ */
{
  const B = 30.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b03_step1_resources_morph_capabilities', B, B + 23.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 660, customFg: true });

  // Blurred Foreground Potted Leaves & Counter Rim in fgBokeh (1.45x parallax)
  PA('M -220 1160 C -170 860 -20 820 95 1160 Z', '#0B2438', env.fgBokeh, { opacity: '0.55', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1760 1160 C 1820 830 1980 790 2120 1160 Z', '#0D3842', env.fgBokeh, { opacity: '0.58', filter: 'url(#kkFgHeavyBlur)' });

  // Left: 1-Point Vanishing-Point Vault Architecture converging toward (880, 505)
  PA('M -120 980 L 860 640 L 860 220 L -120 60 Z', '#132D52', env.hero, { opacity: '0.72' });
  PA('M -120 980 L 860 640 L 1060 640 L 420 1080 Z', '#17385C', env.hero);
  // 3 Angled Perspective Vault Bays
  [
    { x: 350, y: 270, w: 185, h: 460 },
    { x: 565, y: 315, w: 162, h: 375 },
    { x: 752, y: 355, w: 138, h: 305 }
  ].forEach((bay) => {
    R(bay.x, bay.y, bay.w, bay.h, '#10224A', 16, env.hero);
    R(bay.x + 14, bay.y + 22, bay.w - 28, bay.h - 44, '#091533', 12, env.hero);
  });

  // Sliding Vault Door opening during 1.00s B-Roll lead-in!
  const vaultDoor = R(350, 270, 185, 460, KK.TEAL_BRIGHT, 16, env.hero, { 'data-self-tf': '1', opacity: '0.88' });

  drawSolidPill(env.hero, 555, 162, 'Langkah 1 · Inventaris', KK.NAVY_CARD, KK.GOLD_WARM, V + 0.35, { size: 19 });
  drawSolidPill(env.hero, 555, 238, 'Sumber Daya', KK.NAVY_CARD, KK.CYAN_NEON, V + 4.45, { size: 17 });
  drawSolidPill(env.hero, 442, 435, 'Karyawan', '#1D3775', KK.WHITE_PURE, V + 7.10, { size: 16, w: 164 });
  drawSolidPill(env.hero, 646, 485, 'Peralatan', '#1D3775', KK.CYAN_SOFT, V + 7.85, { size: 16, w: 156 });
  drawSolidPill(env.hero, 821, 528, 'Kas & Dana', '#1D3775', KK.GOLD_WARM, V + 8.90, { size: 15, w: 152 });

  const rakaVault = mkKurzChar(env.hero, 215, 855, 0.98, 'raka', 1, { withClipboard: true });

  // Right (x = 1140..1980): WAIST-UP MEDIUM SHOT (MS) Service Counter + 5-Item Data Board!
  const csAct = mkKurzChar(env.hero, 1325, 1068, 1.24, 'cs_agent', 1);
  const custAct = mkKurzChar(env.hero, 1565, 1068, 1.24, 'customer_f', -1);
  const rakaCounter = mkKurzChar(env.hero, 1045, 1078, 1.24, 'raka', 1, { withClipboard: true });
  const nadiaCounter = mkKurzChar(env.hero, 1935, 1068, 1.24, 'nadia', -1, { withTablet: true });

  // Angled 2.5D Service Counter spanning across lower waist level (y = 835..1120)
  PA('M 1015 1120 L 1135 842 L 1735 842 L 1855 1120 Z', '#142959', env.hero);
  PA('M 1120 842 L 1745 842 L 1775 872 L 1095 872 Z', KK.TEAL_BRIGHT, env.hero);

  drawMorphActor(env.hero, 1420, 315, [
    { t: V + 10.25, shape: 'gear', col: KK.GOLD_WARM, scale: 0.78 },
    { t: V + 12.10, shape: 'shield', col: KK.CYAN_NEON, scale: 0.92 }
  ], { haloGrad: 'url(#kkHaloCyan)', noBob: true });
  fxElectricSparks(env.hero, 1420, 315, V + 12.15, KK.CYAN_NEON, 66);
  drawSolidPill(env.hero, 1420, 185, 'Kapabilitas Melayani', KK.MINT_DEEP, KK.WHITE_PURE, V + 10.55, { size: 18, icon: 'check' });

  // Verified 5-Item Evidence Board at (1745, 455) — 0% overlap with Nadia (1935) & Customer (1545)!
  const sheetG = G({ opacity: '0' }, env.hero);
  R(-95, -122, 190, 232, KK.NAVY_CARD, 20, sheetG, { filter: 'url(#cardShadow)' });
  R(-95, -122, 190, 42, KK.TEAL_BRIGHT, 20, sheetG);
  TX(0, -95, '5 BUTIR UTAMA', 15, KK.WHITE_PURE, sheetG, { weight: 600, 'letter-spacing': '0.065em' });
  for (let r = 0; r < 5; r++) {
    const ry = -54 + r * 33;
    CI(-66, ry, 8.5, KK.MINT_VIVID, sheetG);
    R(-46, ry - 5.5, 82, 11, 'rgba(255,255,255,0.86)', 5.5, sheetG);
    R(46, ry - 7.5, 30, 15, KK.GOLD_WARM, 6, sheetG);
  }
  animateSquashBounceProp(sheetG, 1745, 455, V + 15.50, { dropH: 70, squash: 0.18 });
  drawSolidPill(env.hero, 1745, 622, 'Angka & Sumber Data', KK.MINT_DEEP, KK.WHITE_PURE, V + 17.65, { size: 16, icon: 'check' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    // 1.00s B-Roll: Vault door glides upward smoothly before VO starts!
    const doorU = easeInOutCubic(clamp01(lt / 0.92));
    vaultDoor.setAttribute('height', Math.max(18, 460 * (1 - doorU * 0.92)).toFixed(1));
    vaultDoor.setAttribute('opacity', (0.88 - doorU * 0.58).toFixed(2));

    // Raka-only VO Lip-Sync across Act 1 (rakaVault) & Act 2 (rakaCounter)!
    rakaVault.place.setAttribute('opacity', lt < P + 10.1 ? '1' : '0');
    rakaCounter.place.setAttribute('opacity', lt >= P + 9.7 ? '1' : '0');
    animateSceneActor(rakaVault, t, [
      { t: B + 0.0, dur: 0.4, pose: 'presentRight' },
      { t: V + 6.8, dur: 0.5, pose: 'pointRight' }
    ], lt >= P && lt < P + 10.0, B);
    animateSceneActor(rakaCounter, t, 'presentRight', lt >= P + 10.0 && lt <= P + 19.6, B);

    animateSceneActor(csAct, t, lt >= P + 10.2 ? 'presentRight' : 'calmFront', false, B);
    animateSceneActor(custAct, t, lt >= P + 12.0 ? 'confidentChest' : 'calmFront', false, B);
    animateSceneActor(nadiaCounter, t, [
      { t: B + 0.0, dur: 0.4, pose: 'calmFront' },
      { t: V + 15.3, dur: 0.5, pose: 'pointLeft' }
    ], false, B);
  });
}

/* ============================================================================
   SCENE B04 (Slot 3 | dur = 17.40s | P = 1.10s B-Roll + Sadaltager VO)
   - USER S04 SPECIFIC ANGLE FIX: ISOMETRIC / HIGH-ANGLE VIEW (30° Diagonal Above)
     Winding S-curve glowing pathway passing through 4 3D-extruded Isometric
     Gates ([V] -> [R] -> [I] -> [O]) to a stepped 3D Golden Crown Pedestal!
============================================================================ */
{
  const B = 45.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b04_step2_vrio_leaping_orb_gates', B, B + 19.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 165, noFloorRim: true, customFg: true });

  // Isometric Diamond Ground Grid across high-angle floor (y = 165..1080)
  const isoGridG = G({ 'data-is-char': '1', opacity: '0.26' }, env.hero);
  for (let i = -8; i <= 12; i++) {
    const a1 = isoPt(i * 110, -500, 960, 560);
    const a2 = isoPt(i * 110, 700, 960, 560);
    PA(\`M \${a1[0].toFixed(0)} \${a1[1].toFixed(0)} L \${a2[0].toFixed(0)} \${a2[1].toFixed(0)} L \${(a2[0] + 3).toFixed(0)} \${a2[1].toFixed(0)} L \${(a1[0] + 3).toFixed(0)} \${a1[1].toFixed(0)} Z\`, KK.CYAN_SOFT, isoGridG);
    const b1 = isoPt(-700, i * 110, 960, 560);
    const b2 = isoPt(700, i * 110, 960, 560);
    PA(\`M \${b1[0].toFixed(0)} \${b1[1].toFixed(0)} L \${b2[0].toFixed(0)} \${b2[1].toFixed(0)} L \${b2[0].toFixed(0)} \${(b2[1] + 3).toFixed(0)} L \${b1[0].toFixed(0)} \${(b1[1] + 3).toFixed(0)} Z\`, KK.CYAN_SOFT, isoGridG);
  }

  // Blurred Foreground High-Angle Drone / Gantry Corner Silhouettes
  PA('M -180 -60 L 210 -60 L 70 185 L -180 265 Z', '#040A1C', env.fgBokeh, { opacity: '0.58', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1710 1120 L 2080 860 L 2080 1120 Z', '#040A1C', env.fgBokeh, { opacity: '0.58', filter: 'url(#kkFgHeavyBlur)' });

  // Winding S-Curve Isometric Pathway snaking diagonally from lower-left (330, 800) to upper-right (1585, 345)!
  const sPathD = 'M 320 805 C 565 825 510 585 715 615 C 930 645 880 420 1095 455 C 1285 485 1265 320 1585 335';
  PA(sPathD + ' L 1585 375 C 1265 360 1285 525 1095 495 C 880 460 930 685 715 655 C 510 625 565 865 320 845 Z', '#10295A', env.hero);
  PA(sPathD, 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '9', 'stroke-dasharray': '18 12', 'stroke-linecap': 'round', opacity: '0.68' });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 585, y: 695, rx: 250, ry: 165, grad: 'url(#kkHaloCyan)', op: 0.42 },
    { lt: P + 7.6, x: 1185, y: 445, rx: 280, ry: 185, grad: 'url(#kkHaloMint)', op: 0.52 },
    { lt: P + 12.4, x: 1585, y: 315, rx: 320, ry: 215, grad: 'url(#kkHaloGold)', op: 0.72 }
  ]);

  drawSolidPill(env.hero, 885, 155, 'Langkah 2 · Uji VRIO', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.25, { size: 19 });

  // 4 True 3D Isometric Scanner Gates placed along the winding S-curve!
  const isoGates = [
    { code: 'V', label: 'Bernilai', x: 585, y: 705, pillY: 795, hitT: 5.08 },
    { code: 'R', label: 'Jarang', x: 835, y: 565, pillY: 660, hitT: 5.76 },
    { code: 'I', label: 'Sulit Ditiru', x: 1095, y: 465, pillY: 560, hitT: 7.64 },
    { code: 'O', label: 'Organisasi Siap', x: 1345, y: 375, pillY: 472, hitT: 9.49 }
  ];

  const isoGateRefs = isoGates.map((g, idx) => {
    const gg = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
    // Long diagonal isometric shadow on floor
    EL(g.x + 36, g.y + 18, 72, 24, 'rgba(4,9,24,0.48)', gg);
    // Left & Right 3D Isometric Pillars + Angled Lintel Beam
    drawIsoBox(gg, g.x - 42, g.y + 14, -18, -18, 36, 36, 132, '#2B5B9C', '#1A386B', '#11254A');
    drawIsoBox(gg, g.x + 42, g.y - 14, -18, -18, 36, 36, 132, '#2B5B9C', '#1A386B', '#11254A');
    const roof = drawIsoBox(gg, g.x, g.y, -68, -22, 136, 44, 28, KK.CYAN_SOFT, '#1B7B94', '#135369');
    roof.g.setAttribute('transform', 'translate(0, -118)');
    const badge = CI(g.x, g.y - 148, 22, KK.NAVY_CARD, gg);
    TX(g.x, g.y - 141, g.code, 19, KK.GOLD_WARM, gg, { weight: 600 });
    drawSolidPill(env.hero, g.x, g.pillY, g.label, KK.NAVY_CARD, KK.WHITE_PURE, V + 1.40 + idx * 0.16, { size: 15, w: 174 });
    fxElectricSparks(env.hero, g.x, g.y - 78, V + g.hitT, KK.MINT_VIVID, 62);
    return { gg, badge, g };
  });

  // Stepped 3D Isometric Golden Pedestal at Upper-Right (1595, 335)
  drawIsoBox(env.hero, 1595, 355, -62, -62, 124, 124, 26, '#23447A', '#162C54', '#0E1D3B');
  drawIsoBox(env.hero, 1595, 329, -44, -44, 88, 88, 28, KK.GOLD_WARM, '#D99B26', '#A67214');

  drawMorphActor(env.hero, 1595, 225, [
    { t: V + 12.10, shape: 'orb', col: KK.MINT_VIVID, scale: 0.72 },
    { t: V + 12.75, shape: 'crown', col: KK.GOLD_WARM, scale: 1.04 }
  ], { haloGrad: 'url(#kkHaloGold)' });
  fxEnergySplash(env.hero, 1595, 225, V + 12.80, KK.GOLD_WARM);
  drawSolidPill(env.hero, 1565, 125, 'Keunggulan Bersaing', KK.MINT_DEEP, KK.WHITE_PURE, V + 13.15, { size: 17, icon: 'check' });

  // High-Angle Miniature Raka (0.60x at lower-left start, lip-syncing!) & Nadia (0.58x at upper-right)
  const rakaIso = mkKurzChar(env.hero, 275, 818, 0.62, 'raka', 1, { withClipboard: true });
  const nadiaIso = mkKurzChar(env.hero, 1745, 435, 0.58, 'nadia', -1, { withTablet: true });

  const heroOrb = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 40, 'url(#kkHaloGold)', heroOrb);
  CI(0, 0, 20, KK.GOLD_WARM, heroOrb);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    // Gates pop up sequentially during the 1.10s B-Roll isometric fly-in!
    isoGateRefs.forEach((gr, idx) => {
      const wIn = clamp01((lt - (0.18 + idx * 0.18)) / 0.42);
      gr.gg.setAttribute('opacity', easeOutCubic(wIn).toFixed(3));
      const passed = lt >= P + gr.g.hitT;
      gr.badge.setAttribute('fill', passed ? KK.MINT_DEEP : KK.NAVY_CARD);
    });

    const vlt = lt - P;
    if (vlt < 4.45 || vlt > 12.25) {
      heroOrb.setAttribute('opacity', '0');
    } else {
      heroOrb.setAttribute('opacity', '1');
      const hops = [
        [4.45, 5.08, 345, 765, 465, 610, 585, 650],
        [5.08, 5.76, 585, 650, 710, 480, 835, 510],
        [5.76, 7.64, 835, 510, 965, 370, 1095, 410],
        [7.64, 9.49, 1095, 410, 1220, 280, 1345, 320],
        [9.49, 12.10, 1345, 320, 1475, 175, 1595, 225]
      ];
      let px = 345, py = 765, sx = 1, sy = 1;
      for (const [tA, tB, x0, y0, cx, cy, x1, y1] of hops) {
        if (vlt >= tA && vlt <= tB) {
          const u = clamp01((vlt - tA) / (tB - tA));
          const p = kkQuadBezier(x0, y0, cx, cy, x1, y1, u);
          px = p.x; py = p.y;
          const stretch = Math.sin(u * Math.PI) * 0.18;
          sx = 1 + stretch; sy = 1 / sx;
          break;
        } else if (vlt > tB) {
          px = x1; py = y1;
        }
      }
      heroOrb.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sx.toFixed(2) + ',' + sy.toFixed(2) + ')');
    }

    animateSceneActor(rakaIso, t, 'pointRight', lt >= P && lt <= P + 15.7, B);
    animateSceneActor(nadiaIso, t, [
      { t: B + 0.0, dur: 0.4, pose: 'calmFront' },
      { t: V + 12.1, dur: 0.5, pose: 'presentLeft' }
    ], false, B);
  });
}

/* ============================================================================
   SCENE B05 (Slot 4 | dur = 8.80s | P = 0.90s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Elevated Diagonal Skyway (Top) + TIGHT SIDE-PROFILE WAIST-UP MCU FACE-OFF
       (Bottom, sc=1.34, viewAngle='profile') where Raka & Rival Staff stop
       nose-to-nose with identical 24h carts at Gate [R]!
============================================================================ */
{
  const B = 60.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b05_vrio_race_parity_clone_gag', B, B + 10.8, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 885 });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1120, y: 245, rx: 320, ry: 130, grad: 'url(#kkHaloMint)', op: 0.42 },
    { lt: P + 4.8, x: 960, y: 635, rx: 340, ry: 210, grad: 'url(#kkHaloCoral)', op: 0.64 }
  ]);

  // Elevated Diagonal Skyway (y = 265 -> 195): 80 Agen Ahli clears V-R-I-O!
  PA('M 260 285 L 1660 195 L 1660 215 L 260 305 Z', '#183670', env.hero);
  ['V', 'R', 'I', 'O'].forEach((c, i) => {
    const gx = 520 + i * 245;
    const gy = lerp(278, 212, i / 3);
    CI(gx, gy, 23, KK.MINT_VIVID, env.hero);
    TX(gx, gy + 7, c, 16, KK.INK_DARK, env.hero, { weight: 600 });
  });
  const topRunner = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-92, -23, 184, 46, KK.MINT_DEEP, 23, topRunner);
  TX(0, 6, '80 Agen Ahli', 16, KK.WHITE_PURE, topRunner, { weight: 600 });
  drawSolidPill(env.hero, 1485, 295, 'Lulus Semua', KK.MINT_DEEP, KK.WHITE_PURE, V + 2.05, { size: 17, icon: 'check' });

  // Center Gate [R] Barrier & Nose-to-Nose Side-Profile Waist-Up MCU Face-Off!
  R(928, 465, 64, 420, KK.CORAL_CRISIS, 18, env.hero);
  CI(960, 520, 28, KK.NAVY_CARD, env.hero);
  TX(960, 528, 'R', 22, KK.GOLD_WARM, env.hero, { weight: 600 });

  const rakaProf = mkKurzChar(env.hero, 640, 1085, 1.34, 'raka', 1, { viewAngle: 'profile', withClipboard: true });
  const rivalProf = mkKurzChar(env.hero, 1280, 1085, 1.34, 'staff_manual', -1, { viewAngle: 'profile' });

  // Twin Identical 'Riwayat & 24h' Carts colliding nose-to-nose at Gate [R]!
  const ourCart = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-105, -42, 210, 84, KK.NAVY_CARD, 18, ourCart);
  TX(0, -6, 'Riwayat & 24h', 16, KK.CYAN_NEON, ourCart, { weight: 600 });
  R(-65, 14, 130, 12, KK.GOLD_WARM, 6, ourCart);

  const rivalCart = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-105, -42, 210, 84, '#2B1544', 18, rivalCart);
  TX(0, -6, 'Pesaing · 24h', 16, KK.AMBER_HOT, rivalCart, { weight: 600 });
  R(-65, 14, 130, 12, KK.GOLD_WARM, 6, rivalCart);

  fxSmokePoof(env.hero, 960, 685, V + 5.05, '#FFD0DC', 72);
  fxElectricSparks(env.hero, 960, 640, V + 5.08, KK.GOLD_WARM, 68);
  drawSolidPill(env.hero, 960, 395, 'Setara Pesaing', KK.CRIMSON_DEEP, KK.GOLD_WARM, V + 5.75, { size: 18, icon: 'cross' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    // 80-Agent pod launches smoothly during the 0.90s B-Roll lead-in!
    const u1 = easeOutCubic(clamp01((lt - 0.15) / 2.55));
    topRunner.setAttribute('opacity', '1');
    topRunner.setAttribute('transform', 'translate(' + lerp(380, 1480, u1).toFixed(1) + ',' + lerp(286, 202, u1).toFixed(1) + ') rotate(-3.5)');

    const vlt = lt - P;
    if (vlt >= 3.20) {
      const u2 = easeOutCubic(clamp01((vlt - 3.20) / 1.75));
      const bump = (vlt >= 4.95 && vlt <= 5.55) ? Math.sin(((vlt - 4.95) / 0.60) * Math.PI) * 24 : 0;
      ourCart.setAttribute('opacity', '1');
      ourCart.setAttribute('transform', 'translate(' + (lerp(520, 815, u2) - bump).toFixed(1) + ', 735)');
      rivalCart.setAttribute('opacity', clamp01((vlt - 4.70) / 0.28).toFixed(2));
      rivalCart.setAttribute('transform', 'translate(' + (lerp(1380, 1105, clamp01((vlt - 4.70) / 0.35)) + bump).toFixed(1) + ', 735)');
    } else {
      ourCart.setAttribute('opacity', '0');
      rivalCart.setAttribute('opacity', '0');
    }

    animateSceneActor(rakaProf, t, 'pointRight', lt >= P && lt <= P + 7.3, B);
    animateSceneActor(rivalProf, t, vlt >= 4.9 ? 'confused' : 'calmFront', false, B);
    rivalProf.__mouthGesture = vlt >= 4.95 ? { mode: 'gasp', amt: 0.82 } : null;
  });
}

/* ============================================================================
   SCENE B06 (Slot 5 | dur = 13.20s | P = 1.00s B-Roll + Sadaltager VO)
   - USER S06 SPECIFIC ANGLE FIX: DRAMATIC LOW-ANGLE (Horizon y = 960) + WAIST-UP 3/4
     Camera near floor looking steeply UP at the towering 680px perspective
     Gate [O] Logging Tower under a swinging pendant work-lamp!
============================================================================ */
{
  const B = 75.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b06_gate_o_jammed_machine_morph', B, B + 15.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 960, customFg: true });

  // Upward-Converging Low-Angle Architectural Buttresses (Perspective Vanishing Point at (960, -240)!)
  PA('M -80 1080 L 340 -60 L 420 -60 L 80 1080 Z', '#1A0B24', env.bgMid, { opacity: '0.65' });
  PA('M 1840 1080 L 1500 -60 L 1580 -60 L 2000 1080 Z', '#1A0B24', env.bgMid, { opacity: '0.65' });

  drawPhysicalInspectionLamp(env, B, 960, [
    { lt: 0.0, col: KK.GOLD_WARM, fadeGrad: 'url(#kkLampFadeGold)', op: 0.42 },
    { lt: P + 4.4, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.94 },
    { lt: P + 7.4, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.90 }
  ], 88);

  // Towering Low-Angle Trapezoidal Gate [O] Logging Monolith (wider at base y=960, tapering upward to y=250!)
  const towerG = G({ 'data-self-tf': '1' }, env.hero);
  PA('M 735 960 L 815 265 L 1105 265 L 1185 960 Z', '#2F122E', towerG);
  PA('M 770 960 L 838 290 L 1082 290 L 1150 960 Z', '#1B0A20', towerG);
  // Upper V-R-I Cleared Status Lights on Tower Crown
  ['V', 'R', 'I'].forEach((c, idx) => {
    const lx = 875 + idx * 85;
    CI(lx, 340, 22, KK.MINT_VIVID, towerG);
    TX(lx, 347, c, 16, KK.INK_DARK, towerG, { weight: 600 });
  });
  const oCoreBadge = CI(960, 445, 36, KK.CORAL_CRISIS, towerG);
  TX(960, 454, 'O', 28, KK.WHITE_PURE, towerG, { weight: 600 });

  drawSolidPill(env.hero, 960, 175, 'Kontak Pertama: V · R · I Lulus', KK.MINT_DEEP, KK.WHITE_PURE, V + 0.85, { size: 17, icon: 'check' });

  fxSteamWisps(env.hero, 960, 415, V + 4.50, V + 7.10, 'rgba(255,120,145,0.82)', 1.05);
  fxSmokePoof(env.hero, 960, 485, V + 4.65, '#FFC2D1', 84);
  drawSolidPill(env.hero, 960, 565, 'Pencatatan Macet', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 4.70, { size: 18, icon: 'cross', tExit: V + 7.05 });

  drawMorphActor(env.hero, 960, 650, [
    { t: V + 6.85, shape: 'gear', col: KK.CORAL_CRISIS, scale: 1.02 },
    { t: V + 7.55, shape: 'doc', col: KK.MINT_VIVID, scale: 1.18 }
  ], { haloGrad: 'url(#kkHaloMint)', noBob: true });
  fxEnergySplash(env.hero, 960, 650, V + 7.60, KK.MINT_VIVID);
  drawSolidPill(env.hero, 960, 545, 'Perbaiki Organisasi', KK.MINT_DEEP, KK.WHITE_PURE, V + 7.35, { size: 18, icon: 'check' });
  drawSolidPill(env.hero, 1455, 335, 'Bukan Perekrutan', KK.NAVY_CARD, KK.CORAL_CRISIS, V + 9.95, { size: 17, icon: 'cross' });

  // Low-Angle Waist-Up 3/4 Raka (left, lip-syncing) & Nadia (right, silent) looking UP at the towering machine!
  const rakaLow = mkKurzChar(env.hero, 475, 1115, 1.34, 'raka', 1, { withClipboard: true });
  const nadiaLow = mkKurzChar(env.hero, 1445, 1115, 1.32, 'nadia', -1, { withTablet: true });

  // Blurred Foreground Floor Cable Coils at bottom corners
  EL(120, 1085, 190, 55, '#090412', env.fgBokeh, { opacity: '0.62', filter: 'url(#kkFgHeavyBlur)' });
  EL(1800, 1085, 190, 55, '#090412', env.fgBokeh, { opacity: '0.62', filter: 'url(#kkFgHeavyBlur)' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    if (vlt >= 4.50 && vlt < 7.10) {
      const shX = Math.sin(lt * 34) * 6.0;
      towerG.setAttribute('transform', 'translate(' + shX.toFixed(1) + ', 0)');
      oCoreBadge.setAttribute('fill', KK.CORAL_CRISIS);
    } else if (vlt >= 7.10) {
      towerG.setAttribute('transform', 'translate(0, 0)');
      oCoreBadge.setAttribute('fill', KK.MINT_VIVID);
    }
    animateSceneActor(rakaLow, t, [
      { t: B + 0.0, dur: 0.4, pose: 'pointRight' },
      { t: V + 4.6, dur: 0.4, pose: 'confused' },
      { t: V + 7.2, dur: 0.5, pose: 'confidentChest' }
    ], lt >= P && lt <= P + 11.6, B);
    animateSceneActor(nadiaLow, t, [
      { t: B + 0.0, dur: 0.4, pose: 'calmFront' },
      { t: V + 6.8, dur: 0.5, pose: 'presentLeft' },
      { t: V + 9.8, dur: 0.5, pose: 'pointRight' }
    ], false, B);
  });
}

/* ============================================================================
   SCENE B07 (Slot 6 | dur = 13.40s | P = 1.00s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Opens Tight MS via Blurred Glass Mullion on Upper Customer Counter (y=515) ->
       Pulls Back to a KURZGESAGT 2-FLOOR ARCHITECTURAL CUTAWAY WIDE SHOT
       revealing Underground Support Vault (y=865: IT, SOP, Pelatihan) pumping
       glowing cyan conduits upward!
============================================================================ */
{
  const B = 90.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b07_step3_value_chain_synapse', B, B + 15.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 515, noFloorRim: true, customFg: true });

  // Architectural 2-Floor Cross-Section Slab: Upper Customer Floor (y=120..515) + Underground Support Vault (y=545..920)
  R(-400, 512, 2720, 34, '#284E75', 0, env.hero);
  R(-400, 546, 2720, 540, '#091632', 0, env.hero);
  // Underground support room bays
  [440, 960, 1480].forEach((bx) => {
    R(bx - 185, 575, 370, 290, '#10244F', 18, env.hero);
  });
  R(-400, 865, 2720, 14, KK.CYAN_SOFT, 0, env.hero, { opacity: '0.38' });

  // Blurred Foreground Glass Mullion on Left Edge
  R(-45, -60, 95, 1200, '#0A1E36', 0, env.fgBokeh, { opacity: '0.52', filter: 'url(#kkFgHeavyBlur)' });

  drawSolidPill(env.hero, 960, 138, 'Langkah 3 · Rantai Nilai', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.30, { size: 19 });

  // UPPER FLOOR (y = 515): Customer Touchpoint Counter + Raka (lip-syncing!)
  drawEnvTable(env.hero, 635, 515, 220, 96, KK.TEAL_BRIGHT, '#152A5C');
  const csRep = mkKurzChar(env.hero, 535, 515, 0.66, 'cs_agent', 1);
  const custGood = mkKurzChar(env.hero, 745, 515, 0.66, 'customer_f', -1);
  const custBad = mkKurzChar(env.hero, 1155, 515, 0.66, 'customer_m', -1);
  const rakaUpper = mkKurzChar(env.hero, 1385, 515, 0.70, 'raka', -1, { withClipboard: true });

  drawSolidPill(env.hero, 640, 148, 'Lebih Baik', KK.MINT_DEEP, KK.WHITE_PURE, V + 5.20, { size: 16, icon: 'check' });
  drawSolidPill(env.hero, 1155, 148, 'Lebih Buruk', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 6.20, { size: 16, icon: 'cross' });

  // UNDERGROUND SUPPORT VAULT (y = 865): IT, SOP, Pelatihan + Nadia activating upward conduits!
  const nadiaSub = mkKurzChar(env.hero, 315, 865, 0.66, 'nadia', 1, { withTablet: true });
  const supNodes = [
    { x: 520, title: 'SISTEM IT', col: KK.CYAN_NEON, t0: 8.05 },
    { x: 960, title: 'ALUR SOP', col: KK.MINT_VIVID, t0: 8.22 },
    { x: 1400, title: 'PELATIHAN', col: KK.GOLD_WARM, t0: 8.38 }
  ];
  const pipes = supNodes.map((nd) => {
    const card = G({ opacity: '0' }, env.hero);
    R(-105, -42, 210, 84, '#17336B', 16, card);
    TX(0, 6, nd.title, 16, nd.col, card, { weight: 600 });
    animateSquashBounceProp(card, nd.x, 735, V + nd.t0, { dropH: 44 });
    const pipe = PA(\`M \${nd.x} 690 L \${nd.x} 515\`, 'none', env.hero, {
      'data-keep-facial-detail': '1', stroke: nd.col, 'stroke-width': '7', 'stroke-dasharray': '12 9', opacity: '0'
    });
    const pulse = CI(nd.x, 690, 10, nd.col, env.hero, { opacity: '0', filter: 'url(#kkSoftBloom)' });
    return { nd, pipe, pulse };
  });

  drawSolidPill(env.hero, 960, 618, 'Aktivitas Pendukung', KK.NAVY_CARD, KK.CYAN_SOFT, V + 8.35, { size: 17 });
  drawSolidPill(env.hero, 960, 468, 'Hubungan Antaraktivitas', KK.MINT_DEEP, KK.WHITE_PURE, V + 9.85, { size: 17, icon: 'check' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    pipes.forEach(({ pipe, pulse }, idx) => {
      const op = clamp01((vlt - (8.15 + idx * 0.12)) / 0.35);
      pipe.setAttribute('opacity', op.toFixed(2));
      pulse.setAttribute('opacity', op.toFixed(2));
      if (op > 0) {
        const u = ((lt * 1.15) + idx * 0.33) % 1;
        pulse.setAttribute('cy', lerp(690, 520, u).toFixed(1));
      }
    });
    animateSceneActor(csRep, t, 'presentRight', false, B);
    animateSceneActor(custGood, t, 'confidentChest', false, B);
    animateSceneActor(custBad, t, 'ponderChin', false, B);
    custBad.__mouthGesture = vlt >= 6.0 ? { mode: 'frown', amt: 0.88 } : null;
    animateSceneActor(rakaUpper, t, 'pointLeft', lt >= P && lt <= P + 11.8, B);
    animateSceneActor(nadiaSub, t, 'presentRight', false, B);
  });
}

/* ============================================================================
   SCENE B08 (Slot 7 | dur = 16.40s | P = 1.10s B-Roll + Sadaltager VO)
   - USER S08 SPECIFIC ANGLE FIX: OVER-THE-SHOULDER (OTS) RED NOTIFICATION MONITOR
     * Act 1 (x = 0..1650): Blurred Foreground Back-of-Head & Shoulder of Ops
       Staff + Steaming Mug staring at a GIANT 2.5D Angled Monitor packed with
       glowing red 'MENUNGGU 3 HARI' notifications!
     * Act 2 (x = 1950..3450): High-Angle End-to-End 1-Case Magnifier Trace!
============================================================================ */
{
  const B = 105.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b08_3day_backlog_gag_magnifier_trace', B, B + 18.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 830, customFg: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1080, y: 445, rx: 420, ry: 280, grad: 'url(#kkHaloCoral)', op: 0.72 },
    { lt: P + 9.9, x: 2700, y: 510, rx: 420, ry: 260, grad: 'url(#kkHaloCyan)', op: 0.56 }
  ]);

  // -------- ACT 1 (x = 0..1680): OTS GIANT RED 3-DAY MONITOR --------
  // Giant 2.5D Perspective-Tilted Operations Monitor Screen (receding left-to-right!)
  const monG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 580 145 L 1565 85 L 1565 775 L 580 715 Z', '#1D0C29', monG);
  PA('M 608 172 L 1532 118 L 1532 742 L 608 688 Z', '#2D0E26', monG);
  R(995, 745, 95, 95, '#190B24', 10, monG);

  // Crisp Green PIP Corner Window on Monitor showing 'Agen CS Sigap ✓' firing ticket instantly!
  const pipG = G({ opacity: '0' }, env.hero);
  R(-145, -52, 290, 104, '#0E333C', 16, pipG);
  CI(-95, 0, 26, KK.MINT_VIVID, pipG);
  TX(-95, 7, 'CS', 16, KK.INK_DARK, pipG, { weight: 600 });
  TX(26, -6, 'Agen CS Sigap', 17, KK.WHITE_PURE, pipG, { weight: 600 });
  TX(26, 20, 'Kirim 0.2 Detik ✓', 14, KK.MINT_VIVID, pipG, { weight: 600 });
  animateSquashBounceProp(pipG, 795, 255, V + 1.85, { dropH: 40, squash: 0.16 });

  // Stacked Red Notification Alerts flooding the Giant OTS Monitor (starting in 1.10s B-Roll + climax at V+5.6s!)
  for (let i = 0; i < 5; i++) {
    const card = G({ opacity: '0' }, env.hero);
    const wCard = 430;
    R(-wCard / 2, -26, wCard, 52, i % 2 === 0 ? KK.CORAL_CRISIS : '#C92A4E', 12, card);
    CI(-wCard / 2 + 28, 0, 12, KK.GOLD_WARM, card);
    TX(-wCard / 2 + 28, 5, '!', 15, KK.INK_DARK, card, { weight: 600 });
    TX(18, 6, 'TIKET OPERASI #' + (401 + i) + ' · TERTAHAN', 15, KK.WHITE_PURE, card, { weight: 600 });
    const tPop = i < 2 ? (B + 0.22 + i * 0.34) : (V + 5.45 + (i - 2) * 0.18);
    animateSquashBounceProp(card, 1215, 255 + i * 74, tPop, { dropH: 46, squash: 0.20 });
  }
  drawKineticStat(env.hero, 815, 515, 3, ' HARI', 'Menunggu di Operasi', KK.GOLD_WARM, KK.CRIMSON_DEEP, V + 7.20, {
    numSize: 54, labelSize: 17, icon: 'cross'
  });

  // Angled Foreground Desk Corner + Steaming Coffee Mug + Blurred OTS Ops Staff Shoulder!
  PA('M -120 1120 L 280 820 L 940 855 L 980 1120 Z', '#211332', env.hero);
  drawCoffeeMugProp(env.hero, 585, 855, KK.AMBER_HOT, B + 0.05, V + 9.9);
  const otsOpsFg = drawOTSForegroundActor(env.hero, 265, 995, 1.35, 'ops', 'left');

  // -------- ACT 2 (x = 1980..3480): HIGH-ANGLE 1-CASE END-TO-END TRACE --------
  R(1920, -200, 1850, 1400, '#0C1D3E', 0, env.hero);
  PA('M 2120 680 L 3280 680 L 3360 835 L 2040 835 Z', '#163366', env.hero);
  // 3 Case Stage Nodes on High-Angle Trace Table
  [
    [2260, '1. Tiket Masuk', KK.MINT_VIVID],
    [2700, '2. Macet Operasi', KK.CORAL_CRISIS],
    [3140, '3. Tuntas', KK.CYAN_NEON]
  ].forEach(([nx, lbl, col]) => {
    CI(nx, 745, 28, col, env.hero);
    TX(nx, 798, lbl, 15, KK.WHITE_PURE, env.hero, { weight: 600 });
  });
  PA('M 2290 745 L 3110 745', 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '6', 'stroke-dasharray': '14 10' });

  const rakaTrace = mkKurzChar(env.hero, 2125, 1085, 1.28, 'raka', 1, { withClipboard: true });
  const nadiaTrace = mkKurzChar(env.hero, 3275, 1085, 1.26, 'nadia', -1, { withTablet: true });

  const magLens = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 64, 'rgba(0,229,255,0.20)', magLens);
  PA('M -52 0 A 52 52 0 1 0 52 0 A 52 52 0 1 0 -52 0 M -66 0 A 66 66 0 1 1 66 0 A 66 66 0 1 1 -66 0 Z', KK.CYAN_NEON, magLens);
  R(38, 38, 16, 54, KK.GOLD_WARM, 7, magLens, { transform: 'rotate(-45 38 38)' });

  drawSolidPill(env.hero, 2700, 195, 'Telusuri 1 Kasus Nyata', KK.NAVY_CARD, KK.CYAN_NEON, V + 10.15, { size: 19, icon: 'check' });
  drawSolidPill(env.hero, 2700, 278, 'Awal Sampai Akhir', KK.MINT_DEEP, KK.WHITE_PURE, V + 12.60, { size: 17, icon: 'check' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const otsShift = (camNull.cx - 880) * -0.16;
    otsOpsFg.setAttribute('transform', 'translate(' + (265 + otsShift).toFixed(1) + ', 995) scale(1.35)');

    if (vlt >= 9.85) {
      const u = easeInOutCubic(clamp01((vlt - 9.85) / 3.40));
      magLens.setAttribute('opacity', clamp01((vlt - 9.85) / 0.35).toFixed(2));
      magLens.setAttribute('transform', 'translate(' + lerp(2260, 3140, u).toFixed(1) + ', 735)');
    } else {
      magLens.setAttribute('opacity', '0');
    }
    animateSceneActor(rakaTrace, t, 'pointRight', lt >= P + 9.8 && lt <= P + 14.8, B);
    animateSceneActor(nadiaTrace, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   SCENE B09 (Slot 8 | dur = 31.60s | P = 1.00s B-Roll + 30.075s Unbroken SWOT VO)
   - UNIFIED CONTINUOUS 3-ZONE NUSANET STRATEGY & OBSERVATION SUITE:
     * Zone 1 (x = 240..1660): Angled 2.5D Evidence Desk (Hasil Analisis Dossier ✓
       replacing sketchy pink Kesan Draft Note ✕) + Live 4-Quadrant Glass SWOT Wall
       (Dalam: S = 80 Agen Ahli ✓, W = 18% Chat Daring ✕)
     * Zone 2 (x = 1745..2495): Panoramic Sunset Exterior Window right beside the
       SWOT Wall (100% unclipped!) showing Toko UKM chat bubbles (lighting [O]) &
       Rival 24/7 Self-Service Kiosk (lighting [T]) as Raka & Nadia walk alongside
     * Zone 3 (x = 2520..3460): Warm Golden-Hour CS Agent Workstation in the exact
       same room — Raka & Nadia walk up to place the Capability Training Bridge
       (Kesenjangan ≠ Kesalahan ✓), turning the CS Agent's frown into a smile!
============================================================================ */
{
  const B = 120.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b09_step4_swot_unified_story', B, B + 33.6, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825, customFg: true });

  // Continuous Single-Room Interior Wall, Clerestory Light Strip, Baseboard & Polished Floor (x = -320 .. 4120)
  const roomArchG = G({ 'data-is-char': '1' }, env.hero);
  const sunsetWinDefs = N('defs', {}, roomArchG);
  const sunsetWinGrad = N('linearGradient', { id: 'b09SunsetWinGrad', x1: '0', y1: '0', x2: '0', y2: '1' }, sunsetWinDefs);
  N('stop', { offset: '0%', 'stop-color': '#1D3363' }, sunsetWinGrad);
  N('stop', { offset: '46%', 'stop-color': '#555A88' }, sunsetWinGrad);
  N('stop', { offset: '78%', 'stop-color': '#E38D5B' }, sunsetWinGrad);
  N('stop', { offset: '100%', 'stop-color': '#FFD07B' }, sunsetWinGrad);

  R(-320, 40, 4440, 785, '#0D1E42', 0, roomArchG);
  R(-320, 82, 4440, 8, 'rgba(92,225,230,0.28)', 0, roomArchG);
  for (let wx = 160; wx <= 3860; wx += 420) {
    R(wx, 118, 360, 665, '#10244E', 16, roomArchG, { opacity: '0.55' });
  }
  // Warm Sunset Window Light Wash streaming diagonally from Panoramic Window (x = 1785..2485) onto Zone 3 CS Desk!
  PA('M 1840 225 L 2475 225 L 3660 920 L 2420 920 Z', 'url(#kkLampFadeGold)', roomArchG, { opacity: '0.52' });
  R(-320, 808, 4440, 18, KK.WOOD_DARK, 0, roomArchG);
  R(-320, 825, 4440, 360, '#091530', 0, roomArchG);
  R(-320, 825, 4440, 5, 'rgba(92,225,230,0.34)', 0, roomArchG);

  // Potted Indoor Office Plant bridging Zone 1 (SWOT Wall) & Zone 2 (Panoramic Window) at x = 1745
  const plantG = G({ transform: 'translate(1745, 825)', 'data-is-char': '1' }, env.hero);
  R(-24, -48, 48, 48, KK.WOOD_WARM, 10, plantG);
  PA('M 0 -46 C -34 -92 -28 -142 -4 -168 C 8 -132 10 -86 0 -46 Z', '#178F68', plantG);
  PA('M 4 -46 C 36 -88 38 -134 16 -160 C -2 -126 -4 -84 4 -46 Z', KK.MINT_VIVID, plantG);

  // 3-Layer Blurred Foreground Parallax Framing (fgBokeh 1.35x)
  PA('M -180 1160 C -120 820 35 810 135 1160 Z', '#050C1F', env.fgBokeh, { opacity: '0.55', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 3720 1160 C 3810 800 3980 790 4090 1160 Z', '#162848', env.fgBokeh, { opacity: '0.55', filter: 'url(#kkFgHeavyBlur)' });
  CI(3760, 195, 92, KK.GOLD_WARM, env.fgBokeh, { opacity: '0.28', filter: 'url(#kkFgHeavyBlur)' });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1335, y: 455, rx: 450, ry: 255, grad: 'url(#kkHaloCyan)', op: 0.44 },
    { lt: P + 11.4, x: 1155, y: 395, rx: 350, ry: 215, grad: 'url(#kkHaloMint)', op: 0.58 },
    { lt: P + 15.0, x: 1155, y: 590, rx: 350, ry: 215, grad: 'url(#kkHaloCoral)', op: 0.58 },
    { lt: P + 19.3, x: 2135, y: 455, rx: 460, ry: 270, grad: 'url(#kkHaloGold)', op: 0.58 },
    { lt: P + 26.5, x: 3205, y: 545, rx: 470, ry: 285, grad: 'url(#kkHaloGold)', op: 0.72 }
  ]);

  // ---------------- ZONE 1: 2.5D EVIDENCE DESK & 4-QUADRANT GLASS SWOT WALL ----------------
  drawEnvTable(env.hero, 780, 920, 260, 148, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(env.hero, 692, 770, 3, KK.TEAL_BRIGHT, '#197D8A');
  // Glowing Evidence Scanner Pad + Fiber Conduit feeding the 4-Quadrant SWOT Wall
  R(750, 758, 120, 14, KK.CYAN_NEON, 6, env.hero, { opacity: '0.86' });
  const scanBeam = PA('M 870 765 L 922 765 L 922 465 L 968 465', 'none', env.hero, {
    'data-keep-facial-detail': '1',
    stroke: KK.CYAN_NEON,
    'stroke-width': '5',
    'stroke-dasharray': '12 8',
    opacity: '0.28'
  });

  // Beat 1B ("Isilah dari hasil analisis, bukan kesan"): Crisp Verified Analysis Dossier vs Dismissed Pink Sticky Note!
  const dossierCardG = G({ opacity: '0' }, env.hero);
  R(-62, -74, 124, 144, '#143D59', 16, dossierCardG, { filter: 'url(#cardShadow)' });
  R(-48, -58, 96, 112, KK.WHITE_PURE, 10, dossierCardG);
  R(-34, -12, 18, 38, KK.TEAL_BRIGHT, 4, dossierCardG);
  R(-8, -32, 18, 58, KK.MINT_VIVID, 4, dossierCardG);
  R(18, -46, 18, 72, KK.CYAN_NEON, 4, dossierCardG);
  CI(26, 26, 22, KK.GOLD_WARM, dossierCardG);
  CI(26, 26, 13, '#143D59', dossierCardG);
  R(39, 39, 18, 7, KK.GOLD_WARM, 3.5, dossierCardG, { transform: 'rotate(42 39 39)' });
  animateSquashBounceProp(dossierCardG, 805, 668, V + 8.32, { dropH: 56, squash: 0.16, tExit: V + 11.35 });
  drawSolidPill(env.hero, 795, 536, 'Hasil Analisis', KK.MINT_DEEP, KK.WHITE_PURE, V + 8.48, {
    size: 16, icon: 'check', tExit: V + 11.35
  });

  const kesanNoteG = G({ opacity: '0' }, env.hero);
  const kesanTilt = G({ transform: 'rotate(-7)' }, kesanNoteG);
  R(-58, -52, 116, 104, '#FF6B8B', 14, kesanTilt, { filter: 'url(#cardShadow)' });
  PA('M -32 8 C -38 -12 -18 -28 2 -22 C 20 -28 38 -10 32 8 C 22 20 -20 20 -32 8 Z', '#FFE3EC', kesanTilt);
  TX(0, 5, 'Kesan ?', 15, KK.CRIMSON_DEEP, kesanTilt, { weight: 600 });
  animateSquashBounceProp(kesanNoteG, 795, 372, V + 9.68, { dropH: 42, squash: 0.18, tExit: V + 10.65 });
  drawSolidPill(env.hero, 795, 258, 'Bukan Kesan', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 9.78, {
    size: 16, icon: 'cross', tExit: V + 10.95
  });
  fxSmokePoof(env.hero, 795, 372, V + 10.62, '#FFD6E3', 76);

  // 4-Quadrant Glass SWOT Wall Board (x = 965..1705, y = 210..716 — 100% unobstructed!)
  const swotWallG = G({ 'data-is-char': '1' }, env.hero);
  R(965, 210, 740, 506, '#0E2048', 24, swotWallG, { filter: 'url(#cardShadow)' });
  R(977, 222, 716, 482, '#0A1736', 18, swotWallG);
  const qSBox = R(989, 290, 336, 194, '#102D3A', 16, swotWallG);
  const qWBox = R(989, 498, 336, 194, '#2A152C', 16, swotWallG);
  const qOBox = R(1345, 290, 336, 194, '#112948', 16, swotWallG);
  const qTBox = R(1345, 498, 336, 194, '#291D24', 16, swotWallG);

  // Corner Letter Badges [S], [W], [O], [T]
  [
    [1019, 320, 'S', KK.MINT_DEEP, KK.WHITE_PURE],
    [1019, 528, 'W', KK.CRIMSON_DEEP, KK.WHITE_PURE],
    [1375, 320, 'O', '#1E5B70', KK.CYAN_NEON],
    [1375, 528, 'T', '#63321B', KK.GOLD_WARM]
  ].forEach(([bx, by, ltr, bg, fg]) => {
    R(bx - 18, by - 18, 36, 36, bg, 10, swotWallG);
    TX(bx, by + 6, ltr, 17, fg, swotWallG, { weight: 600 });
  });

  drawSolidPill(env.hero, 1335, 148, 'Langkah 4 · Matriks SWOT', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.36, { size: 19 });
  drawSolidPill(env.hero, 1157, 252, 'Dalam · S & W', KK.MINT_DEEP, KK.WHITE_PURE, V + 3.32, { size: 16, w: 224 });
  drawSolidPill(env.hero, 1513, 252, 'Luar · O & T', '#1F356E', KK.GOLD_WARM, V + 5.55, { size: 16, w: 224 });

  // Beat 2: Internal Quadrants [S] 80 Agen Ahli & [W] 18% Chat Daring
  drawKineticStat(env.hero, 1162, 368, 80, '', 'Agen Ahli', KK.MINT_VIVID, KK.MINT_DEEP, V + 11.45, {
    numSize: 44, labelSize: 15, icon: 'check'
  });
  drawKineticStat(env.hero, 1162, 576, 18, '%', 'Chat Daring', KK.CORAL_CRISIS, KK.CRIMSON_DEEP, V + 15.05, {
    numSize: 44, labelSize: 15, icon: 'cross'
  });

  // Beat 3 Mirrors inside [O] & [T] Quadrants on SWOT Wall (synced with Panoramic Window!)
  const oBoardIcon = G({ opacity: '0' }, env.hero);
  R(-34, -22, 68, 44, KK.MINT_VIVID, 12, oBoardIcon);
  PA('M -10 22 L -20 36 L 4 22 Z', KK.MINT_VIVID, oBoardIcon);
  CI(-12, 0, 4.5, KK.WHITE_PURE, oBoardIcon);
  CI(0, 0, 4.5, KK.WHITE_PURE, oBoardIcon);
  CI(12, 0, 4.5, KK.WHITE_PURE, oBoardIcon);
  animateSquashBounceProp(oBoardIcon, 1518, 350, V + 19.65, { dropH: 36, squash: 0.16 });
  drawSolidPill(env.hero, 1518, 428, 'Pesan UKM', KK.MINT_DEEP, KK.WHITE_PURE, V + 20.35, { size: 15, icon: 'check' });

  const tBoardIcon = G({ opacity: '0' }, env.hero);
  R(-28, -28, 56, 56, KK.CRIMSON_DEEP, 12, tBoardIcon);
  R(-20, -16, 40, 24, KK.CORAL_CRISIS, 6, tBoardIcon);
  TX(0, 1, '24/7', 12, KK.WHITE_PURE, tBoardIcon, { weight: 600 });
  animateSquashBounceProp(tBoardIcon, 1518, 556, V + 23.60, { dropH: 36, squash: 0.16 });
  drawSolidPill(env.hero, 1518, 636, 'Mandiri Pesaing', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 24.45, { size: 15, icon: 'cross' });

  // ---------------- ZONE 2 (x = 1785..2485): PANORAMIC SUNSET EXTERIOR WINDOW (0% CLIPPED!) ----------------
  const winG = G({ 'data-is-char': '1' }, env.hero);
  R(1785, 210, 700, 506, '#122752', 24, winG, { filter: 'url(#cardShadow)' });
  R(1805, 230, 660, 466, 'url(#b09SunsetWinGrad)', 18, winG);
  CI(2320, 315, 42, '#FFE89E', winG, { opacity: '0.68' });
  // Distant sunset city silhouettes & street horizon inside window
  R(1825, 425, 86, 155, '#2A3F68', 6, winG, { opacity: '0.65' });
  R(1925, 385, 102, 195, '#223558', 6, winG, { opacity: '0.65' });
  R(2175, 372, 108, 208, '#223558', 6, winG, { opacity: '0.65' });
  R(2300, 405, 125, 175, '#2A3F68', 6, winG, { opacity: '0.65' });
  R(1805, 566, 660, 130, '#162C4E', 12, winG);
  R(2131, 230, 8, 466, '#122752', 0, winG);

  // Left Window Pane: Cozy Toko UKM Storefront + Rising Green Chat Bubbles ('O · Aplikasi Pesan UKM')
  const ukmShopG = G({ transform: 'translate(1968, 518)', 'data-is-char': '1' }, env.hero);
  R(-74, -42, 148, 94, '#1F486E', 12, ukmShopG);
  R(-58, -16, 116, 52, '#FFE09E', 8, ukmShopG);
  PA('M -84 -42 L -66 -72 L 66 -72 L 84 -42 Z', KK.AMBER_HOT, ukmShopG);
  TX(0, -49, 'TOKO UKM', 13, KK.INK_DARK, ukmShopG, { weight: 600, 'letter-spacing': '0.06em' });

  drawMorphActor(env.hero, 1968, 345, [
    { t: V + 19.42, shape: 'orb', col: KK.GOLD_WARM, scale: 0.72 },
    { t: V + 20.15, shape: 'chat', col: KK.MINT_VIVID, scale: 0.92 }
  ], { haloGrad: 'url(#kkHaloMint)', noBob: true });
  drawSolidPill(env.hero, 1968, 636, 'Aplikasi Pesan UKM', KK.MINT_DEEP, KK.WHITE_PURE, V + 20.55, {
    size: 15, icon: 'check'
  });

  // Right Window Pane: Rival's Automated 24/7 Self-Service Kiosk ('T · Mandiri Pesaing')
  const kioskExtG = G({ opacity: '0' }, env.hero);
  R(-52, -82, 104, 164, KK.CRIMSON_DEEP, 18, kioskExtG, { filter: 'url(#cardShadow)' });
  R(-36, -60, 72, 66, KK.CORAL_CRISIS, 10, kioskExtG);
  TX(0, -21, '24/7', 19, KK.WHITE_PURE, kioskExtG, { weight: 600 });
  R(-26, 22, 52, 12, KK.GOLD_WARM, 6, kioskExtG);
  animateSquashBounceProp(kioskExtG, 2302, 455, V + 23.50, { dropH: 58, squash: 0.20 });
  drawSolidPill(env.hero, 2302, 636, 'Mandiri Pesaing', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 24.65, {
    size: 15, icon: 'cross'
  });

  // Glowing Connector Arcs linking Exterior Window Insights straight into [O] & [T] on the SWOT Wall!
  const arcO = PA('M 1895 345 Q 1755 292 1672 345', 'none', env.hero, {
    'data-keep-facial-detail': '1', stroke: KK.MINT_VIVID, 'stroke-width': '4.5', 'stroke-dasharray': '10 8', opacity: '0'
  });
  const arcT = PA('M 2245 485 Q 1960 595 1672 575', 'none', env.hero, {
    'data-keep-facial-detail': '1', stroke: KK.CORAL_CRISIS, 'stroke-width': '4.5', 'stroke-dasharray': '10 8', opacity: '0'
  });

  // ---------------- ZONE 3 (x = 2680..3660): CS AGENT WORKSTATION & EMPATHY TRAINING BRIDGE ----------------
  const trainUnit = mkKurzSeatedActor(env.hero, 3445, 920, 0.98, 'cs_agent', -1, {
    monCol: KK.GOLD_WARM, monScreen: '#1A355B', deskTop: KK.WOOD_WARM
  });

  const bridgeProp = G({ opacity: '0' }, env.hero);
  PA('M -102 22 Q 0 -46 102 22 L 84 40 Q 0 -14 -84 40 Z', KK.GOLD_WARM, bridgeProp, { filter: 'url(#kkSoftBloom)' });
  animateSquashBounceProp(bridgeProp, 3205, 472, V + 27.05, { dropH: 46, squash: 0.16 });
  drawSolidPill(env.hero, 3205, 366, 'Pelatihan Kapabilitas', '#1E3A6E', KK.CYAN_NEON, V + 27.35, { size: 15 });
  drawSolidPill(env.hero, 3205, 258, 'Kesenjangan ≠ Kesalahan', KK.NAVY_CARD, KK.GOLD_WARM, V + 28.45, {
    size: 18, icon: 'check'
  });
  fxElectricSparks(env.hero, 3205, 458, V + 28.50, KK.GOLD_WARM, 68);

  // SINGLE CONTINUOUS RAKA & NADIA INSTANCES WALKING SEAMLESSLY ACROSS ALL 3 ZONES (0% overlap!)
  const nadiaSwot = mkKurzChar(env.hero, 240, 920, 0.96, 'nadia', 1, { withTablet: true });
  const rakaSwot = mkKurzChar(env.hero, 510, 920, 1.00, 'raka', 1);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;

    // Illuminate scanner conduit & SWOT quadrant backgrounds as each finding locks in!
    scanBeam.setAttribute('opacity', vlt >= 8.32 ? '0.82' : '0.24');
    qSBox.setAttribute('fill', vlt >= 11.45 ? '#124A47' : '#102D3A');
    qWBox.setAttribute('fill', vlt >= 15.05 ? '#48162E' : '#2A152C');
    qOBox.setAttribute('fill', vlt >= 19.65 ? '#134D4B' : '#112948');
    qTBox.setAttribute('fill', vlt >= 23.60 ? '#4B1B2E' : '#291D24');
    arcO.setAttribute('opacity', clamp01((vlt - 19.95) / 0.40).toFixed(2));
    arcT.setAttribute('opacity', clamp01((vlt - 23.95) / 0.40).toFixed(2));

    // CS Agent emotional arc in Zone 3: worried ('sad' + frown) -> relieved smile ('happy') when Training Bridge lands!
    if (vlt < 27.65) {
      animateSceneActor(trainUnit.ch, t, 'idleWaitSeated', false, B);
      setCharMoodFace(trainUnit.ch, 'sad');
      trainUnit.ch.__mouthGesture = { mode: 'frown', amt: 0.78 };
    } else {
      animateSceneActor(trainUnit.ch, t, 'nodApproveSeated', false, B);
      setCharMoodFace(trainUnit.ch, 'happy');
      trainUnit.ch.__mouthGesture = null;
    }

    // Continuous 3-zone walking choreography for Raka (speaking VO) & Nadia across the single room (yFloor = 920)
    // - Zone 1 (lt < 19.15): Nadia (240) & Raka (510) to the left of Evidence Desk & SWOT Wall (0% overlap!)
    // - Zone 2 (19.15 .. 26.25): Raka (2665, pointing left at Window) & Nadia (2925) stand to the right of the Panoramic Window so BOTH [O/T] on SWOT Wall & the Sunset Window are 100% unobstructed!
    // - Zone 3 (lt >= 26.25): Nadia (2695) & Raka (2975) step right toward CS Agent (3445) for the warm Empathy Bridge!
    const rakaSpeaking = lt >= P && vlt <= 29.85;
    if (lt < 19.15) {
      setCharPosAndOpacity(nadiaSwot, 240, 920, 1, 0.96);
      setCharPosAndOpacity(rakaSwot, 510, 920, 1, 1.00);
      animateSceneActor(nadiaSwot, t, vlt >= 8.2 && vlt < 11.2 ? 'presentRight' : 'pointRight', false, B);
      animateSceneActor(rakaSwot, t, [
        { t: B + 0.0, dur: 0.4, pose: 'presentRight' },
        { t: V + 9.6, dur: 0.4, pose: 'pointRight' },
        { t: V + 11.4, dur: 0.5, pose: 'confidentChest' },
        { t: V + 15.0, dur: 0.5, pose: 'pointRight' }
      ], rakaSpeaking, B);
    } else if (lt < 26.25) {
      animateCharWalkSegment(nadiaSwot, t, 240, 2925, 920, 0.96, B + 19.15, 1.85, 'pointRight', 'calmFront', false, B);
      animateCharWalkSegment(rakaSwot, t, 510, 2665, 920, 1.00, B + 19.15, 1.85, 'pointRight', 'pointLeft', rakaSpeaking, B);
    } else {
      animateCharWalkSegment(nadiaSwot, t, 2925, 2695, 920, 0.96, B + 26.25, 1.35, 'calmFront', 'presentRight', false, B);
      animateCharWalkSegment(rakaSwot, t, 2665, 2975, 920, 1.00, B + 26.25, 1.45, 'pointLeft', 'presentRight', rakaSpeaking, B);
    }
  });
}

/* ============================================================================
   SCENE B10 (Slot 9 | dur = 18.50s | P = 1.10s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Act 1 (x = 0..1650): LOW-ANGLE STARRY OBSERVATORY DOME (horizon y = 940)
       looking steeply up past Waist-Up Raka & giant telescope into merging Trend Comet!
     * Act 2 (x = 1980..3480): EXTREME CLOSE-UP (ECU) on a Giant 4-Lens Rotary
       Optical Filter Wheel clicking through the 4 Trend Stages!
============================================================================ */
{
  const B = 135.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b11_step5_signal_firefly_morph_trend_comet', B, B + 20.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'night_radar', { horizonY: 940, customFg: true });

  // Curved Observatory Dome Ribs arching across the starry night sky!
  PA('M -120 940 Q 780 -180 1680 940 L 1610 940 Q 780 -95 -50 940 Z', '#0E2452', env.bgMid, { opacity: '0.68' });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 760, y: 315, rx: 250, ry: 185, grad: 'url(#kkHaloGold)', op: 0.48 },
    { lt: P + 7.2, x: 1185, y: 275, rx: 360, ry: 210, grad: 'url(#kkHaloCyan)', op: 0.66 },
    { lt: P + 11.2, x: 2740, y: 525, rx: 390, ry: 280, grad: 'url(#kkHaloMint)', op: 0.58 }
  ]);

  // -------- ACT 1: LOW-ANGLE TELESCOPE & STARRY DOME --------
  drawSolidPill(env.hero, 560, 155, 'Langkah 5 · Sinyal vs Tren', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.20, { size: 19 });

  const scopeG = G({ transform: 'translate(615, 765)', 'data-is-char': '1' }, env.hero);
  PA('M 0 0 L -64 195 L -44 195 L 0 32 L 44 195 L 64 195 Z', '#1D3B6E', scopeG);
  const barrelG = G({ transform: 'rotate(-32)' }, scopeG);
  R(-84, -24, 185, 48, KK.TEAL_BRIGHT, 14, barrelG);
  R(82, -32, 36, 64, KK.GOLD_WARM, 10, barrelG);

  const rakaObs = mkKurzChar(env.hero, 355, 1105, 1.32, 'raka', 1);

  const firefly = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 42, 'url(#kkHaloGold)', firefly);
  CI(0, 0, 14, KK.GOLD_WARM, firefly);
  drawSolidPill(env.hero, 785, 395, '1 Sinyal Diamati', KK.NAVY_CARD, KK.GOLD_WARM, V + 4.25, { size: 17 });

  const cometG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  PA('M -210 20 L 0 -24 L 0 24 Z', 'rgba(0,229,255,0.42)', cometG);
  drawMorphActor(env.hero, 1215, 265, [
    { t: V + 7.10, shape: 'orb', col: KK.CYAN_SOFT, scale: 0.76 },
    { t: V + 7.85, shape: 'arrowTrend', col: KK.CYAN_NEON, scale: 1.16 }
  ], { haloGrad: 'url(#kkHaloCyan)' });
  fxElectricSparks(env.hero, 1215, 265, V + 7.90, KK.CYAN_NEON, 78);
  drawSolidPill(env.hero, 1215, 405, 'Pola Searah = Tren', KK.MINT_DEEP, KK.WHITE_PURE, V + 7.95, { size: 18, icon: 'check' });

  // -------- ACT 2 (x = 1980..3480): EXTREME CLOSE-UP (ECU) 4-LENS ROTARY WHEEL --------
  R(1920, -200, 1850, 1400, '#07112B', 0, env.hero);
  const wheelCenter = G({ transform: 'translate(2740, 505)', 'data-self-tf': '1' }, env.hero);
  CI(0, 0, 255, '#102452', wheelCenter);
  CI(0, 0, 215, '#091636', wheelCenter);
  CI(0, 0, 56, KK.GOLD_WARM, wheelCenter);
  for (let k = 0; k < 4; k++) {
    const ang = k * 90;
    const arm = G({ transform: 'rotate(' + ang + ')' }, wheelCenter);
    R(-12, -215, 24, 165, '#1D3E7A', 8, arm);
    CI(0, -145, 58, '#17366E', arm);
    CI(0, -145, 44, k === 3 ? KK.MINT_VIVID : KK.CYAN_NEON, arm, { opacity: '0.52' });
  }

  const rakaEcuSide = mkKurzChar(env.hero, 2175, 1105, 1.28, 'raka', 1, { withClipboard: true });
  const nadiaEcuSide = mkKurzChar(env.hero, 3295, 1105, 1.26, 'nadia', -1, { withTablet: true });

  const stages4 = [
    { label: '1. Ruang Lingkup', x: 2515, y: 215, t0: 11.70, col: KK.NAVY_CARD, txt: KK.CYAN_SOFT },
    { label: '2. Pindai Luas', x: 2965, y: 215, t0: 13.15, col: KK.NAVY_CARD, txt: KK.WHITE_PURE },
    { label: '3. Saring & Maknai', x: 2515, y: 785, t0: 14.28, col: KK.NAVY_CARD, txt: KK.GOLD_WARM },
    { label: '4. Prioritaskan', x: 2965, y: 785, t0: 15.70, col: KK.MINT_DEEP, txt: KK.WHITE_PURE, icon: 'check' }
  ];
  stages4.forEach((stItem) => {
    drawSolidPill(env.hero, stItem.x, stItem.y, stItem.label, stItem.col, stItem.txt, V + stItem.t0, {
      size: 17, w: 245, icon: stItem.icon || null
    });
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    // Telescope smoothly tilts skyward during 1.10s B-Roll lead-in!
    const tiltDeg = lerp(-14, -32, easeOutCubic(clamp01(lt / 1.05)));
    barrelG.setAttribute('transform', 'rotate(' + tiltDeg.toFixed(1) + ')');

    if (lt >= 0.45) {
      firefly.setAttribute('opacity', clamp01((lt - 0.45) / 0.40).toFixed(2));
      firefly.setAttribute('transform', 'translate(' + (785 + Math.sin(lt * 3.0) * 14).toFixed(1) + ',' + (295 + Math.cos(lt * 2.4) * 10).toFixed(1) + ')');
    }
    if (vlt >= 7.10) {
      cometG.setAttribute('opacity', clamp01((vlt - 7.10) / 0.40).toFixed(2));
      cometG.setAttribute('transform', 'translate(1215, 265) rotate(-14)');
    }
    // 4-step precision optical wheel rotation in ECU Act 2!
    let wRot = 0;
    if (vlt >= 11.60) wRot = 90 * easeInOutCubic(clamp01((vlt - 11.60) / 0.55));
    if (vlt >= 13.05) wRot = 90 + 90 * easeInOutCubic(clamp01((vlt - 13.05) / 0.55));
    if (vlt >= 14.18) wRot = 180 + 90 * easeInOutCubic(clamp01((vlt - 14.18) / 0.55));
    if (vlt >= 15.60) wRot = 270 + 90 * easeInOutCubic(clamp01((vlt - 15.60) / 0.55));
    wheelCenter.setAttribute('transform', 'translate(2740, 505) rotate(' + wRot.toFixed(1) + ')');

    animateSceneActor(rakaObs, t, 'pointRight', lt >= P && vlt <= 10.7, B);
    animateSceneActor(rakaEcuSide, t, 'presentRight', vlt > 10.7 && vlt <= 16.9, B);
    animateSceneActor(nadiaEcuSide, t, 'pointLeft', false, B);
  });
}

/* ============================================================================
   SCENE B11 (Slot 10 | dur = 13.10s | P = 0.90s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     3/4 Signal Fusion Tubes (Left) -> DRAMATIC LOW-ANGLE TOWERING BALANCE SCALE
     (Right, horizon y = 945) where giant 'TREN GLOBAL' boulder slams down!
============================================================================ */
{
  const B = 150.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b12_signal_fusion_global_boulder_scale_gag', B, B + 15.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'night_radar', { horizonY: 945 });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 580, y: 455, rx: 280, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.48 },
    { lt: P + 7.6, x: 1285, y: 465, rx: 360, ry: 250, grad: 'url(#kkHaloCoral)', op: 0.62 },
    { lt: P + 9.6, x: 1285, y: 465, rx: 360, ry: 250, grad: 'url(#kkHaloGold)', op: 0.66 }
  ]);

  const rakaScale = mkKurzChar(env.hero, 365, 1095, 1.24, 'raka', 1, { withClipboard: true });
  const nadiaScale = mkKurzChar(env.hero, 1685, 1095, 1.24, 'nadia', -1, { withTablet: true });

  // Left: 2 Angled Signal Fusion Capsules (active immediately in 0.90s B-Roll!)
  drawMorphActor(env.hero, 585, 315, [
    { t: B + 0.25, shape: 'chat', col: KK.CYAN_SOFT, scale: 0.84 },
    { t: V + 1.85, shape: 'arrowTrend', col: KK.MINT_VIVID, scale: 1.02 }
  ], { haloGrad: 'url(#kkHaloMint)', noBob: true });
  drawSolidPill(env.hero, 585, 438, 'Pergeseran Saluran', KK.MINT_DEEP, KK.WHITE_PURE, V + 2.05, { size: 17, icon: 'check' });

  drawMorphActor(env.hero, 585, 595, [
    { t: V + 3.65, shape: 'doc', col: KK.GOLD_WARM, scale: 0.80 },
    { t: V + 5.25, shape: 'bars3', col: KK.AMBER_HOT, scale: 0.98 }
  ], { haloGrad: 'url(#kkHaloGold)', noBob: true });
  drawSolidPill(env.hero, 585, 718, 'Sensitivitas Biaya', KK.NAVY_CARD, KK.GOLD_WARM, V + 5.55, { size: 17, icon: 'check' });

  // Right (x = 1265): Towering 520px Low-Angle Monumental Golden Balance Scale!
  PA('M 1165 945 L 1235 415 L 1295 415 L 1365 945 Z', '#213E75', env.hero);
  R(1248, 395, 34, 550, KK.GOLD_WARM, 10, env.hero);
  CI(1265, 395, 24, KK.WHITE_PURE, env.hero);

  const beamG = G({ transform: 'translate(1265, 395)', 'data-self-tf': '1' }, env.hero);
  R(-225, -9, 450, 18, KK.CYAN_SOFT, 9, beamG);
  const boulderG = G({ opacity: '0', transform: 'translate(-175, -72)' }, beamG);
  PA('M -68 24 L -58 -42 L -12 -68 L 48 -52 L 68 18 L 28 52 L -42 48 Z', KK.CRIMSON_DEEP, boulderG);
  TX(0, 4, 'GLOBAL', 17, KK.WHITE_PURE, boulderG, { weight: 600 });

  const relGemG = G({ opacity: '0', transform: 'translate(175, -66)' }, beamG);
  PA('M 0 -58 L 56 0 L 0 58 L -56 0 Z', KK.MINT_VIVID, relGemG);
  TX(0, 6, 'FUNGSI', 15, KK.INK_DARK, relGemG, { weight: 600 });

  fxSmokePoof(env.hero, 1090, 355, V + 7.72, '#FFC4D4', 76);
  fxElectricSparks(env.hero, 1440, 340, V + 9.56, KK.MINT_VIVID, 72);
  drawSolidPill(env.hero, 1085, 215, 'Jangan Salin Mentah', KK.CRIMSON_DEEP, KK.WHITE_PURE, V + 7.85, { size: 16, icon: 'cross' });
  drawSolidPill(env.hero, 1445, 215, 'Timbang Relevansi', KK.MINT_DEEP, KK.WHITE_PURE, V + 9.65, { size: 17, icon: 'check' });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    boulderG.setAttribute('opacity', clamp01((vlt - 7.65) / 0.25).toFixed(2));
    relGemG.setAttribute('opacity', clamp01((vlt - 9.50) / 0.28).toFixed(2));
    let tilt = 0;
    if (vlt >= 7.65 && vlt < 9.54) {
      tilt = -18 * backOutC(clamp01((vlt - 7.65) / 0.42), 1.5);
    } else if (vlt >= 9.54) {
      tilt = lerp(-18, 0, backOutC(clamp01((vlt - 9.54) / 0.55), 1.4));
    }
    beamG.setAttribute('transform', 'translate(1265, 395) rotate(' + tilt.toFixed(2) + ')');
    animateSceneActor(rakaScale, t, 'pointRight', lt >= P && vlt <= 11.6, B);
    animateSceneActor(nadiaScale, t, [
      { t: B + 0.0, dur: 0.4, pose: 'calmFront' },
      { t: V + 7.6, dur: 0.5, pose: 'presentLeft' }
    ], false, B);
  });
}

/* ============================================================================
   SCENE B12 (Slot 11 | dur = 16.20s | P = 1.10s B-Roll + Sadaltager VO)
   - USER S13 SPECIFIC ANGLE FIX: PURE 90° TOP-DOWN / BIRD'S-EYE VIEW!
     Camera straight down from ceiling! Raka & Nadia (seen from top of hair
     crowns, shoulders, pointing arms & long shadows) walk and stand directly
     on giant illuminated 2x2 floor matrix squares!
============================================================================ */
{
  const B = 165.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b13_step6_matrix_top_quadrants', B, B + 18.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: -860, noFloorRim: true, customFg: true });

  // Full-Canvas 90° Ceiling Architectural Floor Tile Grid
  const ceilFloorG = G({ 'data-is-char': '1' }, env.hero);
  R(-400, -240, 2720, 1560, '#091532', 0, ceilFloorG);
  for (let gx = 120; gx <= 1800; gx += 120) {
    R(gx, -120, 2, 1320, 'rgba(92,225,230,0.08)', 0, ceilFloorG);
  }
  for (let gy = 60; gy <= 980; gy += 120) {
    R(-120, gy, 2160, 2, 'rgba(92,225,230,0.08)', 0, ceilFloorG);
  }

  // Blurred Foreground Ceiling Catwalk / Lighting Truss Corners (proves 90° bird's-eye height!)
  PA('M -180 -120 L 290 -120 L -180 310 Z', '#030816', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1630 -120 L 2100 -120 L 2100 310 Z', '#030816', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });

  // 4 GIANT ILLUMINATED FLOOR MATRIX SQUARES (Center = 960, 505)
  const qTL = R(320, 195, 624, 298, '#1B2F63', 26, env.hero); // Tinggi x Rendah
  const qTR = R(976, 195, 624, 298, '#104448', 26, env.hero); // Tinggi x Tinggi
  R(320, 517, 624, 298, '#101F46', 26, env.hero);             // Rendah x Rendah
  R(976, 517, 624, 298, '#142958', 26, env.hero);             // Rendah x Tinggi

  // Floor Axis Markings
  TX(960, 842, 'KEMUNGKINAN TERJADI  →', 15, KK.CYAN_SOFT, env.hero, { weight: 600, 'letter-spacing': '0.08em' });
  TX(268, 505, 'DAMPAK ↑', 15, KK.GOLD_WARM, env.hero, { weight: 600, transform: 'rotate(-90 268 505)', 'letter-spacing': '0.08em' });

  drawSolidPill(env.hero, 960, 125, 'Langkah 6 · Dampak × Kemungkinan', KK.NAVY_CARD, KK.CYAN_NEON, V + 0.45, { size: 19 });

  // Giant Floor Emblems inside Top-Right & Top-Left Floor Squares (clear of top-down actors!)
  drawMorphActor(env.hero, 1415, 345, [
    { t: V + 4.95, shape: 'orb', col: KK.MINT_VIVID, scale: 0.78 },
    { t: V + 6.55, shape: 'arrowTrend', col: KK.GOLD_WARM, scale: 0.98 }
  ], { haloGrad: 'url(#kkHaloMint)', noBob: true });
  drawSolidPill(env.hero, 1285, 248, 'Rancang Sekarang', KK.MINT_DEEP, KK.WHITE_PURE, V + 6.65, { size: 17, icon: 'check' });
  drawSolidPill(env.hero, 1285, 442, 'Saluran Digital', KK.NAVY_CARD, KK.CYAN_NEON, V + 8.20, { size: 16 });

  drawMorphActor(env.hero, 495, 345, [
    { t: V + 10.50, shape: 'orb', col: KK.AMBER_HOT, scale: 0.78 },
    { t: V + 12.65, shape: 'shield', col: KK.GOLD_WARM, scale: 0.96 }
  ], { haloGrad: 'url(#kkHaloGold)', noBob: true });
  drawSolidPill(env.hero, 635, 248, 'Rencana Cadangan', '#2A3F7A', KK.GOLD_WARM, V + 12.75, { size: 17 });
  drawSolidPill(env.hero, 635, 442, 'Pantau Indikator', KK.NAVY_CARD, KK.WHITE_PURE, V + 13.85, { size: 16 });

  // TOP-DOWN CHARACTERS standing & walking directly across the giant illuminated floor squares!
  const rakaSpeakRip = CI(1095, 345, 58, 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_NEON, 'stroke-width': '3', opacity: '0' });
  const rakaTD = drawTopDownActor(env.hero, 960, 560, 0.96, 'raka', 35);
  const nadiaTD = drawTopDownActor(env.hero, 1140, 585, 0.92, 'nadia', -25);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    // 1.10s B-Roll: Raka & Nadia walk from center crossroad onto Top-Right Floor Square, then at V+10.3s step across to Top-Left!
    let rx = 1095, ry = 355, rDeg = 55;
    let nx = 1195, ny = 385, nDeg = 25;
    if (lt < 1.25) {
      const u = easeInOutCubic(clamp01(lt / 1.25));
      rx = lerp(940, 1095, u); ry = lerp(555, 355, u); rDeg = lerp(18, 55, u);
      nx = lerp(1125, 1195, u); ny = lerp(585, 385, u); nDeg = lerp(-10, 25, u);
    } else if (vlt >= 10.20) {
      const u2 = easeInOutCubic(clamp01((vlt - 10.20) / 1.45));
      rx = lerp(1095, 795, u2); ry = lerp(355, 345, u2); rDeg = lerp(55, -65, u2);
      nx = lerp(1195, 865, u2); ny = lerp(385, 415, u2); nDeg = lerp(25, -45, u2);
    }
    const pointAmt = 0.5 + 0.5 * Math.sin(lt * 3.2);
    rakaTD.setPose(rx, ry, rDeg, pointAmt, Math.sin(lt * 7.0) * (lt < 1.25 || (vlt >= 10.2 && vlt <= 11.65) ? 1 : 0));
    nadiaTD.setPose(nx, ny, nDeg, pointAmt * 0.6, 0);

    // Subtle concentric voice indicator around Raka's crown during male VO narration
    if (lt >= P && vlt <= 14.5) {
      const pCyc = (lt * 1.8) % 1;
      rakaSpeakRip.setAttribute('cx', rx.toFixed(1));
      rakaSpeakRip.setAttribute('cy', ry.toFixed(1));
      rakaSpeakRip.setAttribute('r', (44 + pCyc * 28).toFixed(1));
      rakaSpeakRip.setAttribute('opacity', ((1 - pCyc) * 0.42).toFixed(2));
    } else {
      rakaSpeakRip.setAttribute('opacity', '0');
    }
    qTR.setAttribute('fill', vlt >= 4.8 && vlt < 10.3 ? '#166368' : '#104448');
    qTL.setAttribute('fill', vlt >= 10.3 ? '#2B488C' : '#1B2F63');
  });
}

/* ============================================================================
   SCENE B13 (Slot 12 | dur = 12.10s | P = 0.90s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY: ELEVATED 45° ISOMETRIC ARENA + ORBITING Q1-Q4 RING
============================================================================ */
{
  const B = 180.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b14_matrix_bottom_quarterly_orbit', B, B + 14.2, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 195, noFloorRim: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 1120, y: 615, rx: 280, ry: 185, grad: 'url(#kkHaloCyan)', op: 0.58 },
    { lt: P + 4.1, x: 800, y: 615, rx: 280, ry: 185, grad: 'url(#kkHaloCyan)', op: 0.58 },
    { lt: P + 7.5, x: 960, y: 525, rx: 460, ry: 265, grad: 'url(#kkHaloGold)', op: 0.64 }
  ]);

  // Tilted 3D Elliptical Q1-Q2-Q3-Q4 Quarterly Orbital Ring around the Isometric Matrix Arena!
  const orbitRingG = G({ transform: 'translate(960, 545)', opacity: '0', 'data-self-tf': '1' }, env.hero);
  EL(0, 0, 560, 235, 'none', orbitRingG, { 'data-keep-facial-detail': '1', stroke: KK.GOLD_WARM, 'stroke-width': '5', 'stroke-dasharray': '18 12', opacity: '0.68' });
  [[-560, 0, 'Q1'], [0, -235, 'Q2'], [560, 0, 'Q3'], [0, 235, 'Q4']].forEach(([qx, qy, ql]) => {
    CI(qx, qy, 26, KK.GOLD_WARM, orbitRingG);
    TX(qx, qy + 6, ql, 15, KK.INK_DARK, orbitRingG, { weight: 600 });
  });

  // 4 Extruded 3D Isometric Matrix Slabs
  drawIsoBox(env.hero, 960, 565, -250, -250, 235, 235, 28, '#1E356B', '#14254D', '#0D1936');
  drawIsoBox(env.hero, 960, 565, 15, -250, 235, 235, 28, '#145458', '#0E3C3F', '#09282A');
  drawIsoBox(env.hero, 960, 565, -250, 15, 235, 235, 28, '#172C5C', '#101F42', '#0A142B');
  drawIsoBox(env.hero, 960, 565, 15, 15, 235, 235, 28, '#1E3D7A', '#152B57', '#0E1D3B');

  drawSolidPill(env.hero, 960, 355, 'Rancang Sekarang · Cadangan', KK.MINT_DEEP, KK.WHITE_PURE, B + 0.15, { size: 15, icon: 'check' });

  const gearRoutine = G({ opacity: '0' }, env.hero);
  CI(0, 0, 32, KK.CYAN_SOFT, gearRoutine);
  CI(0, 0, 14, '#183269', gearRoutine);
  animateSquashBounceProp(gearRoutine, 1145, 555, V + 0.55, { dropH: 48 });
  drawSolidPill(env.hero, 1175, 648, 'Pekerjaan Rutin', KK.NAVY_CARD, KK.CYAN_NEON, V + 2.55, { size: 16 });

  const noteLow = G({ opacity: '0' }, env.hero);
  R(-28, -32, 56, 64, '#29437E', 10, noteLow);
  R(-16, -14, 32, 7, KK.WHITE_PURE, 3.5, noteLow);
  R(-16, 2, 24, 7, KK.GOLD_WARM, 3.5, noteLow);
  animateSquashBounceProp(noteLow, 775, 555, V + 4.15, { dropH: 48 });
  drawSolidPill(env.hero, 745, 648, 'Catat & Tinjau', '#1E3366', KK.WHITE_PURE, V + 5.15, { size: 16 });

  const stampG = G({ opacity: '0' }, env.hero);
  CI(0, 0, 48, KK.NAVY_CARD, stampG);
  CI(0, 0, 38, KK.GOLD_WARM, stampG);
  TX(0, 6, 'ALASAN', 14, KK.INK_DARK, stampG, { weight: 600 });
  animateSquashBounceProp(stampG, 960, 485, V + 7.50, { dropH: 76, squash: 0.24 });
  drawSolidPill(env.hero, 960, 175, 'Tulis Alasan & Tinjau Tiap Kuartal', KK.MINT_DEEP, KK.WHITE_PURE, V + 7.80, { size: 18, icon: 'check' });

  const rakaArena = mkKurzChar(env.hero, 245, 765, 0.64, 'raka', 1, { withClipboard: true });
  const nadiaArena = mkKurzChar(env.hero, 1675, 765, 0.62, 'nadia', -1, { withTablet: true });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    orbitRingG.setAttribute('opacity', clamp01((vlt - 7.45) / 0.45).toFixed(2));
    animateSceneActor(rakaArena, t, 'pointRight', lt >= P && vlt <= 10.6, B);
    animateSceneActor(nadiaArena, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   SCENE B14 (Slot 13 | dur = 30.90s | P = 1.00s B-Roll + Sadaltager VO)
   - USER S15 SPECIFIC ANGLE FIX: ANGLED 2.5D QC WORKBENCH + BLURRED FOREGROUND
     LAMP + DIAGONAL DEPTH STAGGER (Waist-Up Raka FG-Left & Mid-Depth Nadia Right)
============================================================================ */
{
  const B = 195.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b15_5_mythbuster_visual_gags', B, B + 33.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 740, customFg: true });

  drawPhysicalInspectionLamp(env, B, 1020, [
    { lt: 0.0, col: KK.GOLD_WARM, fadeGrad: 'url(#kkLampFadeGold)', op: 0.55 },
    { lt: P + 3.8, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 6.5, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.84 },
    { lt: P + 8.6, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 11.0, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.84 },
    { lt: P + 13.8, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 15.6, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.84 },
    { lt: P + 19.0, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 21.0, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.84 },
    { lt: P + 24.1, col: KK.CORAL_CRISIS, fadeGrad: 'url(#kkLampFadeCoral)', op: 0.88 },
    { lt: P + 26.8, col: KK.MINT_VIVID, fadeGrad: 'url(#kkLampFadeMint)', op: 0.88 }
  ], 72);

  // Blurred Foreground Overhead Industrial Lamp Hood Silhouette in Top-Left Corner!
  PA('M -120 -40 L 340 -40 L 240 135 L -120 95 Z', '#0B0718', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });

  // Mid-Depth Nadia (sc=0.84 at y=760) behind the angled 2.5D conveyor + Waist-Up Raka (sc=1.32 at y=1110) in Foreground Left!
  const nadiaQc = mkKurzChar(env.hero, 1565, 775, 0.84, 'nadia', -1, { withTablet: true });

  // Receding 2.5D Diagonal Conveyor Workbench spanning from lower-center (580, 960) to mid-right (1520, 665)!
  const convG = G({ 'data-is-char': '1' }, env.hero);
  PA('M 545 985 L 745 668 L 1545 668 L 1415 985 Z', '#172856', convG);
  PA('M 585 955 L 768 682 L 1510 682 L 1380 955 Z', '#243D78', convG);
  const rollers = [0.18, 0.38, 0.58, 0.78].map((u) => {
    const ry = lerp(925, 705, u);
    const rx0 = lerp(615, 775, u);
    const rx1 = lerp(1365, 1490, u);
    return R(rx0, ry, rx1 - rx0, 8, KK.CYAN_SOFT, 4, convG, { opacity: '0.45' });
  });

  const rakaQc = mkKurzChar(env.hero, 435, 1110, 1.22, 'raka', 1, { withClipboard: true });

  drawSolidPill(env.hero, 1035, 152, 'Periksa 5 Masalah Umum', KK.NAVY_CARD, KK.GOLD_WARM, V + 0.40, { size: 19 });

  const cases = [
    { idx: 1, tIn: 3.80, tFix: 6.44, tOut: 8.20, badShape: 'crown', goodShape: 'bars3', badTxt: 'Klaim Sendiri', goodTxt: 'Bandingkan Pesaing' },
    { idx: 2, tIn: 8.58, tFix: 10.94, tOut: 13.40, badShape: 'gear', goodShape: 'doc', badTxt: 'SWOT Mengulang', goodTxt: 'Rujuk Temuan Awal' },
    { idx: 3, tIn: 13.78, tFix: 15.56, tOut: 18.65, badShape: 'chat', goodShape: 'compass', badTxt: '1 Berita = Tren', goodTxt: 'Cek Sumber Lain' },
    { idx: 4, tIn: 19.02, tFix: 20.96, tOut: 23.85, badShape: 'cloud', goodShape: 'arrowRight', badTxt: 'Tren Terlalu Umum', goodTxt: 'Pertanyaan Spesifik' },
    { idx: 5, tIn: 24.06, tFix: 26.74, tOut: 29.35, badShape: 'star', goodShape: 'bars3', badTxt: 'Terlalu Banyak', goodTxt: 'Batasi 3 Prioritas' }
  ];

  cases.forEach((c) => {
    drawSolidPill(env.hero, 1035, 252, 'Masalah #' + c.idx, KK.NAVY_CARD, KK.CYAN_NEON, V + c.tIn, {
      size: 16, tExit: V + c.tOut
    });
    drawMorphActor(env.hero, 1035, 445, [
      { t: V + c.tIn, shape: c.badShape, col: KK.CORAL_CRISIS, scale: 1.04 },
      { t: V + c.tFix, shape: c.goodShape, col: KK.MINT_VIVID, scale: 1.14 }
    ], { haloGrad: 'url(#kkHaloCyan)', morphDur: 0.52, tExit: V + c.tOut, noBob: true });
    fxSmokePoof(env.hero, 1035, 445, V + c.tFix, '#DDFEF2', 74);

    drawSolidPill(env.hero, 835, 582, c.badTxt, KK.CRIMSON_DEEP, KK.WHITE_PURE, V + c.tIn + 0.18, {
      size: 16, icon: 'cross', tExit: V + c.tOut
    });
    drawSolidPill(env.hero, 1235, 582, c.goodTxt, KK.MINT_DEEP, KK.WHITE_PURE, V + c.tFix + 0.08, {
      size: 16, icon: 'check', tExit: V + c.tOut
    });
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    // Conveyor belt pulse during 1.00s B-Roll & transitions
    rollers.forEach((rl, i) => {
      rl.setAttribute('opacity', (0.28 + 0.35 * (0.5 + 0.5 * Math.sin(lt * 5.0 - i * 1.1))).toFixed(2));
    });
    animateSceneActor(rakaQc, t, 'pointRight', lt >= P && lt <= P + 29.3, B);
    animateSceneActor(nadiaQc, t, 'presentLeft', false, B);
  });
}

/* ============================================================================
   SCENE B15 (Slot 14 | dur = 23.00s | P = 1.00s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY:
     * Act 1 (x = 0..1680): OTS RECEDING PERSPECTIVE BOARDROOM — blurred
       foreground executive shoulders framing the 1-Page Presentation Wall!
     * Act 2 (x = 2050..3480): TIGHT WAIST-UP MCU TABLETOP HANDOVER (z=1.32) of
       Raka placing the physical emerald Binder into Boss's hands (Rule 6)!
============================================================================ */
{
  const B = 210.0;
  const P = 1.00;
  const V = B + P;
  const s = createStage('b16_one_page_blueprint_handover_rule6', B, B + 25.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 775, customFg: true });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 960, y: 395, rx: 390, ry: 255, grad: 'url(#kkHaloCyan)', op: 0.44 },
    { lt: P + 17.0, x: 2740, y: 545, rx: 390, ry: 255, grad: 'url(#kkHaloGold)', op: 0.62 }
  ]);

  // -------- ACT 1: OTS RECEDING PERSPECTIVE BOARDROOM --------
  const boardG = G({ opacity: '0' }, env.hero);
  R(-305, -205, 610, 405, KK.NAVY_CARD, 24, boardG, { filter: 'url(#cardShadow)' });
  R(-305, -205, 610, 52, KK.TEAL_BRIGHT, 24, boardG);
  TX(0, -172, 'TEMPLATE RINGKASAN 1 LEMBAR', 18, KK.WHITE_PURE, boardG, { weight: 600, 'letter-spacing': '0.055em' });
  animateSquashBounceProp(boardG, 960, 385, B + 0.35, { dropH: 58, squash: 0.15 });

  const rows5 = [
    { txt: '1 · Uji VRIO 5 Sumber Daya', t0: 3.28, bg: '#1A336B', col: KK.CYAN_SOFT },
    { txt: '2 · Hambatan Rantai Nilai', t0: 6.08, bg: '#1A336B', col: KK.WHITE_PURE },
    { txt: '3 · SWOT Ringkas 1-2 Butir', t0: 7.70, bg: '#1A336B', col: KK.GOLD_WARM },
    { txt: '4 · Maks 3 Tren + Alasan', t0: 10.81, bg: '#1A336B', col: KK.CYAN_NEON },
    { txt: '5 · Kelemahan & Ancaman Utama', t0: 13.76, bg: KK.MINT_DEEP, col: KK.WHITE_PURE, icon: 'check' }
  ];
  rows5.forEach((rw, i) => {
    drawSolidPill(env.hero, 960, 260 + i * 60, rw.txt, rw.bg, rw.col, V + rw.t0, {
      size: 16, w: 505, h: 46, icon: rw.icon || null
    });
  });

  const nadiaBr = mkKurzChar(env.hero, 535, 785, 0.78, 'nadia', 1, { withTablet: true });
  const rakaBr = mkKurzChar(env.hero, 1385, 785, 0.80, 'raka', -1);

  // Receding 1-Point Perspective Conference Table + Blurred OTS Foreground Executives!
  PA('M 280 1120 L 660 725 L 1260 725 L 1640 1120 Z', KK.WOOD_WARM, env.hero);
  PA('M 330 1120 L 680 738 L 1240 738 L 1590 1120 Z', '#B57844', env.hero);
  const otsExecL = drawOTSForegroundActor(env.hero, 195, 995, 1.25, 'boss', 'left');
  const otsExecR = drawOTSForegroundActor(env.hero, 1725, 995, 1.25, 'nadia', 'right');

  // -------- ACT 2 (x = 2050..3480): TIGHT TABLETOP MCU BINDER HANDOVER --------
  R(1780, -200, 2150, 1400, '#1C3658', 0, env.hero);
  [2120, 2640, 3160].forEach((wx) => {
    R(wx, 90, 410, 560, '#96CBE0', 18, env.hero, { opacity: '0.26' });
  });
  const rakaHand = mkKurzChar(env.hero, 2465, 1095, 1.34, 'raka', 1);
  const bossHand = mkKurzChar(env.hero, 3015, 1095, 1.36, 'assumption_exec', -1);
  R(2020, 885, 1520, 260, KK.WOOD_WARM, 12, env.hero);

  // Rule 6 Physical Strategy Binder layered cleanly above hands with gripping fingertips!
  const binderG = G({ opacity: '0', 'data-self-tf': '1' }, env.hero);
  R(-56, -70, 112, 140, KK.MINT_VIVID, 14, binderG, { filter: 'url(#cardShadow)' });
  R(-56, -70, 18, 140, KK.MINT_DEEP, 7, binderG);
  R(-24, -40, 62, 12, KK.WHITE_PURE, 5, binderG);
  R(-24, -16, 48, 10, KK.GOLD_WARM, 4, binderG);
  CI(10, 26, 17, KK.INK_DARK, binderG);
  CI(-53, -10, 8, '#F9FCFE', binderG);
  CI(-53, 10, 8, '#F9FCFE', binderG);
  CI(53, -8, 8, '#F9FCFE', binderG);
  CI(53, 12, 8, '#F9FCFE', binderG);

  fxSmokePoof(env.hero, 2740, 685, V + 18.25, '#FFF2C6', 64);
  drawSolidPill(env.hero, 2740, 215, 'Chat Daring & Alur Tiket', KK.NAVY_CARD, KK.GOLD_WARM, V + 18.35, {
    size: 19, icon: 'check'
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    const vlt = lt - P;
    const otsShift = (camNull.cx - 960) * -0.14;
    otsExecL.setAttribute('transform', 'translate(' + (195 + otsShift).toFixed(1) + ', 995) scale(1.25)');
    otsExecR.setAttribute('transform', 'translate(' + (1725 + otsShift).toFixed(1) + ', 995) scale(-1.25, 1.25)');

    animateSceneActor(nadiaBr, t, 'presentRight', false, B);
    animateSceneActor(rakaBr, t, 'pointLeft', lt >= P && vlt <= 16.8, B);
    animateSceneActor(rakaHand, t, 'presentRight', vlt > 16.8 && vlt <= 21.4, B);
    animateSceneActor(bossHand, t, vlt >= 17.5 ? 'presentLeft' : 'calmFront', false, B);

    if (vlt >= 17.05) {
      const u = easeInOutCubic(clamp01((vlt - 17.05) / 1.20));
      binderG.setAttribute('opacity', clamp01((vlt - 17.05) / 0.28).toFixed(2));
      binderG.setAttribute('transform', 'translate(' + lerp(2635, 2795, u).toFixed(1) + ',' + lerp(725, 698, Math.sin(u * Math.PI)).toFixed(1) + ')');
    } else {
      binderG.setAttribute('opacity', '0');
    }
  });
}

/* ============================================================================
   SCENE B16 (Slot 15 | dur = 14.00s | P = 1.10s B-Roll + Sadaltager VO)
   - MULTI-ANGLE CINEMATOGRAPHY: EPIC ESTABLISHING EXTREME WIDE SHOT (EWS)
     Tiny 0.42x Raka & Nadia crossing a monumental glowing suspension bridge
     over a vast misty mountain chasm toward 'Temukan Kesenjangan ✓'!
============================================================================ */
{
  const B = 225.0;
  const P = 1.10;
  const V = B + P;
  const s = createStage('b17_canyon_bridge_synthesis_walk', B, B + 16.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 625, noFloorRim: true, customFg: true });

  // Blurred Foreground Canyon Crags framing Left & Right Edges for Epic Depth!
  PA('M -240 1160 L -80 560 L 95 720 L 185 1160 Z', '#040C1A', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1735 1160 L 1850 680 L 2040 520 L 2160 1160 Z', '#040C1A', env.fgBokeh, { opacity: '0.68', filter: 'url(#kkFgHeavyBlur)' });

  drawPracticalSourceGlow(env.bgMid, B, [
    { lt: 0.0, x: 960, y: 635, rx: 480, ry: 185, grad: 'url(#kkHaloCyan)', op: 0.36 },
    { lt: P + 9.8, x: 1585, y: 445, rx: 320, ry: 230, grad: 'url(#kkHaloGold)', op: 0.72 }
  ]);

  // Deep Misty Canyon Abyss (x = 0..1920, y = 600..1150) + Towering Left & Right Cliffs!
  R(-400, 600, 2720, 620, '#061325', 0, env.hero);
  EL(960, 865, 860, 145, 'url(#kkHaloCyan)', env.hero, { opacity: '0.35' });
  PA('M -220 625 L 470 625 L 395 1160 L -220 1160 Z', '#12364E', env.hero);
  PA('M 1450 625 L 2140 625 L 2140 1160 L 1525 1160 Z', '#12364E', env.hero);
  // Suspension Bridge Towers & Glowing Cables
  R(435, 385, 28, 250, KK.TEAL_BRIGHT, 8, env.hero);
  R(1455, 385, 28, 250, KK.GOLD_WARM, 8, env.hero);
  PA('M 449 398 Q 960 595 1469 398', 'none', env.hero, { 'data-keep-facial-detail': '1', stroke: KK.CYAN_SOFT, 'stroke-width': '4', opacity: '0.55' });

  const spans = [
    { x: 635, pillX: 615, txt: 'Analisis Data', t0: 0.35, col: KK.MINT_VIVID },
    { x: 960, pillX: 960, txt: 'Prioritas Dampak', t0: 3.80, col: KK.CYAN_NEON },
    { x: 1285, pillX: 1305, txt: 'Tekanan Utama', t0: 7.55, col: KK.GOLD_WARM }
  ];
  spans.forEach((sp, i) => {
    const bSeg = G({ opacity: '0' }, env.hero);
    R(-158, -14, 316, 28, sp.col, 8, bSeg);
    R(-148, 14, 296, 14, '#14324E', 5, bSeg);
    const trigT = i === 0 ? (B + 0.35) : (V + sp.t0);
    animateSquashBounceProp(bSeg, sp.x, 622, trigT, { dropH: 75, squash: 0.20 });
    drawSolidPill(env.hero, sp.pillX, 205, sp.txt, KK.NAVY_CARD, sp.col, i === 0 ? (V + 0.55) : (V + sp.t0 + 0.25), { size: 16 });
  });

  // Towering Sunlit Golden Portal on Far Right Cliff (1625, 455)
  PA('M 1565 625 L 1585 375 L 1695 375 L 1715 625 Z', '#214A63', env.hero);
  drawMorphActor(env.hero, 1640, 465, [
    { t: V + 9.80, shape: 'orb', col: KK.GOLD_WARM, scale: 0.78 },
    { t: V + 10.85, shape: 'star', col: KK.GOLD_WARM, scale: 1.06 }
  ], { haloGrad: 'url(#kkHaloGold)' });
  fxElectricSparks(env.hero, 1640, 465, V + 10.90, KK.GOLD_WARM, 76);
  drawSolidPill(env.hero, 1615, 315, 'Temukan Kesenjangan', KK.MINT_DEEP, KK.WHITE_PURE, V + 10.95, { size: 17, icon: 'check' });

  // Tiny 0.42x Miniature Characters showing breathtaking canyon scale!
  const rakaTiny = mkKurzChar(env.hero, 320, 625, 0.42, 'raka', 1);
  const nadiaTiny = mkKurzChar(env.hero, 235, 625, 0.40, 'nadia', 1);

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    animateCharWalkSegment(rakaTiny, t, 320, 1485, 610, 0.42, V + 7.65, 4.65, 'presentRight', 'confidentChest', lt >= P && lt <= P + 12.3, B);
    animateCharWalkSegment(nadiaTiny, t, 235, 1385, 610, 0.40, V + 7.80, 4.65, 'presentRight', 'presentRight', false, B);
  });
}

/* ============================================================================
   SCENE B17 (Slot 16 | dur = 4.30s | P = 0.90s B-Roll + Sadaltager VO + 1.18s Tail)
   - MULTI-ANGLE CINEMATOGRAPHY: INTIMATE WAIST-UP MEDIUM SHOT (MS) SUNSET TERRACE
     Lush blurred golden foliage bokeh in foreground + Boss, Raka & Nadia
     waving warmly + single solid '#15254E' capsule 'Sampai Jumpa!'
============================================================================ */
{
  const B = 240.0;
  const P = 0.90;
  const V = B + P;
  const s = createStage('b18_warm_sunset_character_outro', B, B + 6.5, 'dark');
  const env = buildKurzKokBisaWorld(s, 'warm_sunset', { horizonY: 915, customFg: true });

  // Lush Blurred Golden-Hour Foliage & Warm Bokeh Orbs in Foreground Corners!
  PA('M -220 1160 C -140 780 45 790 165 1160 Z', '#1D3354', env.fgBokeh, { opacity: '0.62', filter: 'url(#kkFgHeavyBlur)' });
  PA('M 1755 1160 C 1875 790 2060 780 2140 1160 Z', '#1D3354', env.fgBokeh, { opacity: '0.62', filter: 'url(#kkFgHeavyBlur)' });
  CI(110, 210, 78, KK.GOLD_WARM, env.fgBokeh, { opacity: '0.32', filter: 'url(#kkFgHeavyBlur)' });
  CI(1810, 195, 88, KK.AMBER_HOT, env.fgBokeh, { opacity: '0.28', filter: 'url(#kkFgHeavyBlur)' });

  R(180, 835, 1560, 14, '#284B72', 7, env.hero, { opacity: '0.55' });

  const bossOut = mkKurzChar(env.hero, 435, 1095, 1.26, 'assumption_exec', 1);
  const rakaOut = mkKurzChar(env.hero, 835, 1105, 1.32, 'raka', -1);
  const nadiaOut = mkKurzChar(env.hero, 1215, 1095, 1.26, 'nadia', -1);

  drawSolidPill(env.hero, 1545, 425, 'Sampai Jumpa!', '#15254E', KK.WHITE_PURE, V + 0.12, {
    size: 27, h: 76, padX: 40, rx: 38
  });

  ANIM((t) => {
    const lt = Math.max(0, t - B);
    animateSceneActor(bossOut, t, 'wave', false, B);
    animateSceneActor(rakaOut, t, 'wave', lt >= P && lt <= P + 2.22, B);
    animateSceneActor(nadiaOut, t, 'wave', false, B);
  });
}

/* ============================================================================
   MULTI-ANGLE CINEMATIC CAMERA KEYFRAMES (KEYS[st.id] + camNull)
   - Every consecutive scene rotates Camera Angle & Shot Size (ECU / MS / EWS /
     OTS / Isometric / Top-Down / Low-Angle / High-Angle)!
   - Pure B-Roll camera glide in [0 .. prePadSec], 2-4 clean keyframes per scene,
     Linear Spatial + Easy-Ease Temporal, 0 Sinusoidal Wobble!
============================================================================ */
const KEYS = {
  b01_alpine_expedition_morph: [
    [0.0, 435, 598, 1.38],
    [8.95, 735, 455, 1.28],
    [10.25, 2860, 520, 1.12],
    [21.00, 2905, 520, 1.02]
  ],
  b02_nusanet_command_5stations_gag: [
    [0.0, 650, 560, 1.18],
    [10.8, 725, 555, 1.12],
    [12.3, 2520, 515, 1.02],
    [22.9, 3165, 575, 1.46]
  ],
  b03_step1_resources_morph_capabilities: [
    [0.0, 520, 535, 1.22],
    [10.8, 1420, 565, 1.18],
    [17.2, 1525, 560, 1.06]
  ],
  b04_step2_vrio_leaping_orb_gates: [
    [0.0, 620, 585, 1.20],
    [11.0, 1265, 435, 1.18],
    [16.2, 985, 495, 1.00]
  ],
  b05_vrio_race_parity_clone_gag: [
    [0.0, 880, 485, 1.06],
    [4.4, 960, 625, 1.36],
    [8.2, 960, 555, 1.08]
  ],
  b06_gate_o_jammed_machine_morph: [
    [0.0, 960, 545, 1.04],
    [5.6, 960, 515, 1.28],
    [11.8, 995, 545, 1.02]
  ],
  b07_step3_value_chain_synapse: [
    [0.0, 760, 365, 1.34],
    [8.6, 960, 520, 1.00],
    [12.8, 960, 520, 1.02]
  ],
  b08_3day_backlog_gag_magnifier_trace: [
    [0.0, 905, 525, 1.12],
    [10.4, 965, 515, 1.20],
    [11.8, 2700, 565, 1.06],
    [15.8, 2700, 565, 1.14]
  ],
  b09_step4_swot_unified_story: [
    [0.0, 980, 525, 1.04],
    [9.5, 965, 525, 1.08],
    [19.2, 965, 525, 1.08],
    [21.1, 2175, 525, 0.98],
    [26.3, 2175, 525, 0.98],
    [28.0, 3105, 555, 1.22]
  ],
  b11_step5_signal_firefly_morph_trend_comet: [
    [0.0, 645, 545, 1.22],
    [8.6, 985, 485, 1.06],
    [12.2, 2740, 515, 1.08],
    [17.6, 2740, 515, 1.22]
  ],
  b12_signal_fusion_global_boulder_scale_gag: [
    [0.0, 585, 545, 1.18],
    [8.4, 1125, 515, 1.12],
    [12.4, 1020, 540, 1.02]
  ],
  b13_step6_matrix_top_quadrants: [
    [0.0, 960, 505, 1.02],
    [6.4, 1185, 365, 1.26],
    [11.8, 735, 365, 1.26],
    [15.6, 960, 485, 1.02]
  ],
  b14_matrix_bottom_quarterly_orbit: [
    [0.0, 1110, 565, 1.22],
    [5.0, 810, 565, 1.22],
    [8.6, 960, 505, 1.00]
  ],
  b15_5_mythbuster_visual_gags: [
    [0.0, 960, 545, 1.04],
    [7.2, 960, 495, 1.18],
    [16.2, 960, 535, 1.04],
    [27.4, 960, 495, 1.18]
  ],
  b16_one_page_blueprint_handover_rule6: [
    [0.0, 960, 535, 1.04],
    [16.8, 960, 485, 1.14],
    [18.2, 2740, 585, 1.26],
    [22.4, 2740, 565, 1.12]
  ],
  b17_canyon_bridge_synthesis_walk: [
    [0.0, 780, 545, 1.08],
    [8.2, 985, 545, 1.00],
    [13.4, 1285, 515, 1.14]
  ],
  b18_warm_sunset_character_outro: [
    [0.0, 985, 565, 1.16],
    [4.0, 960, 560, 1.00]
  ]
};
`;

fs.writeFileSync(sceneFile, headLines + multiAngleBody);
console.log('Successfully wrote multi-angle scenes B02..B18 + KEYS to _scenes_kurz_kokbisa_lu2.js!');
