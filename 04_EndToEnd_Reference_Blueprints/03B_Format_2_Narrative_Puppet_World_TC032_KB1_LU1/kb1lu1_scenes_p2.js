/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 — SCENE BUILDERS PART 2 (06A .. 10D = 13 SHOTS)
   Uses TC032 reusable kit + TC032_LU1 deterministic animation helpers.
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const H = global.TC032_LU1;
  const {
    TC032_PALETTE: P,
    clamp01, lerp, easeInOutCubic,
    G, R, CI, EL, PA, LN, TX, TXS,
    createStage, createRackFocusPair,
    drawAppleKeynoteText, wordLt, fxSteamWisps, drawMotifMug,
    buildSetA, buildSetC,
    drawCharacter,
    drawMeteranPlant, drawPapanMusim,
    drawKartuSatuHalaman,
    addTagPill, applySeasonLighting
  } = T;

  const {
    evalCam, applyMultiplaneCam,
    popEl, fadeEl, drawStrokeProg,
    animateCharBreath, animateCharWalk, animateCharWave,
    drawOtsRaka, drawTopDownRakaIK, updateTopDownRakaIK,
    createOtsReachArmIK, updateOtsReachArmIK, drawKebunMeadow,
    drawShotIcon, drawIconCard
  } = H;

  function padBg(st, topCol = '#EBF3F5', botCol = '#102042') {
    R(-900, -500, 3800, 1400, topCol, 0, st.bgFar);
    R(-900, 620, 3800, 1400, botCol, 0, st.bgFar);
  }

  function registerPart2(SCENES) {
    // ------------------------------------------------------------------------
    // 06A · 02:10.20–02:20.40 · Set C · C3 Medium · Target +1 & Konsol Penanggung Jawab B2B
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '06A', file: 's06a.jpg', start: 130.20, end: 140.40, peakT: 139.65,
      stepActive: 3, stepDone: 2,
      build(svg) {
        const st = createStage(svg, 'shot_06A');
        drawKebunMeadow(st, 635);

        // 1. Left: Female Protagonist Rani (PJ Utama) standing beside Pak Darma's B2B Telemetry Pod (0% overlap!)
        const rani06A = drawCharacter(st.hero, 240, 742, 0.68, 'raka', 'pointR', 1);
        rani06A.place.setAttribute('data-qc-asset', 'rani_06A');

        // 2. Center-Left: Pak Darma's B2B Stakeholder Telemetry Pod (Skor 0 -> Target +1 Projection + Arrow)
        const darmaBedG = G({ 'data-qc-asset': 'bed_06A' }, st.hero);
        EL(615, 650, 225, 14, 'rgba(9,14,34,0.32)', darmaBedG);
        R(410, 562, 410, 86, '#15254E', 16, darmaBedG, { filter: 'url(#cardShadow)' });
        R(410, 562, 410, 18, '#057A7C', 8, darmaBedG);
        LN('M 424 604 L 806 604', '#2EB3C0', 2.8, darmaBedG, { opacity: '0.55' });
        [410, 607, 804].forEach((px) => {
          R(px, 558, 16, 90, '#0E1A38', 4, darmaBedG);
          CI(px + 8, 574, 3, '#5CE1E6', darmaBedG);
          CI(px + 8, 632, 3, '#F4B942', darmaBedG);
        });

        drawMeteranPlant(darmaBedG, 535, 560, 1.45, 0, { withMound: true });
        const targetGhost = G({ transform: 'translate(705, 560)', opacity: '0' }, darmaBedG);
        G({ opacity: '0.62' }, targetGhost);
        drawMeteranPlant(targetGhost.firstChild, 0, 0, 1.45, 1, { withMound: true });

        const darmaLbl = G({ transform: 'translate(615, 686)', 'data-qc-label-for': 'bed_06A' }, st.hero);
        addTagPill(darmaLbl, 0, 0, 'Pak Darma · Skor 0', '#1F2855', '#8FA4BC', { size: 14, h: 34, w: 204 });

        const targetLbl = G({ transform: 'translate(705, 408)', opacity: '0', 'data-qc-label-for': 'bed_06A' }, st.hero);
        addTagPill(targetLbl, 0, 0, 'Target +1', '#057A7C', '#F4B942', { size: 15, h: 36, w: 136 });

        const arrowTarget = PA('M 568 495 Q 618 442 672 475', 'none', st.hero, {
          stroke: '#F4B942', 'stroke-width': '5', 'stroke-dasharray': '10 6', opacity: '0'
        });

        // 2.5. Supporting Scaled B2B Props (Executive Dossier Case & Portable Telemetry Dock)
        T.drawGardenBucket(st.hero, 345, 650, 0.72);
        T.drawSeedlingPot(st.hero, 862, 650, 0.75, 0);

        // 3. Center: Calendar "1 Periode" (135.47)
        const calBadge = G({ transform: 'translate(965, 336)', opacity: '0', 'data-qc-asset': 'cal_06A' }, st.hero);
        drawIconCard(calBadge, 0, 0, 198, 122, 'clock', '1 Periode', { bg: '#15254E', accent: '#5CE1E6', size: 16 });

        // 4. Center-Right: Konsol Penanggung Jawab Akun B2B (B2B PIC Assignment Console, y=362..648) + 2 Executive ID Lanyard Badges (PJ Utama Rani · Cadangan Nadia)
        const rackG = G({}, st.hero);
        EL(1310, 648, 165, 12, 'rgba(9,14,34,0.28)', rackG);
        R(1168, 385, 22, 263, '#0E1A38', 6, rackG);
        R(1430, 385, 22, 263, '#0E1A38', 6, rackG);
        R(1190, 408, 240, 226, 'rgba(15,30,66,0.55)', 12, rackG, { stroke: 'rgba(92,225,230,0.28)', 'stroke-width': '2' });
        R(1142, 396, 336, 20, '#057A7C', 8, rackG, { filter: 'url(#propRimShadow)' });
        PA('M 1132 398 L 1310 362 L 1488 398 Z', '#15254E', rackG);
        CI(1310, 382, 5.5, '#5CE1E6', rackG);
        R(1152, 634, 316, 14, '#15254E', 6, rackG);

        const drawPicBadge = (id, parent, x, y, col, accentCol, roleTxt, nameTxt, initials) => {
          const g = G({ transform: `translate(${x},${y})`, opacity: '1', 'data-qc-asset': id }, parent);
          const swayG = G({}, g);
          // Lanyard strap & metallic clip
          PA('M -14 -36 L 0 -16 L 14 -36', 'none', swayG, { stroke: accentCol, 'stroke-width': '3.5', 'stroke-linecap': 'round' });
          R(-5, -20, 10, 10, '#F4B942', 2.5, swayG);
          // Sleek B2B Executive Smart ID Card
          R(-34, -12, 68, 86, '#FDFEFE', 10, swayG, { filter: 'url(#propRimShadow)' });
          R(-34, -12, 68, 22, col, 9, swayG);
          CI(0, 24, 15, col, swayG);
          TX(0, 29, initials, 12, '#FDFEFE', swayG, { weight: 600 });
          R(-22, 48, 44, 5, accentCol, 2.5, swayG);
          R(-16, 58, 32, 4, '#8FA4BC', 2, swayG);
          addTagPill(g, 0, 102, roleTxt, '#1F2855', '#FDFEFE', { size: 13.5, h: 32, w: 138, dotColor: accentCol });
          TX(0, 138, nameTxt, 14.5, '#F4B942', g, { weight: 600 });
          g._swayG = swayG;
          return g;
        };

        const glMain = drawPicBadge('glove_raka_06A', st.hero, 1235, 438, '#057A7C', '#5CE1E6', 'PJ Utama', 'Rani', 'RN');
        const glBack = drawPicBadge('glove_nadia_06A', st.hero, 1385, 438, '#1F2855', '#2EB3C0', 'Cadangan', 'Nadia', 'ND');

        // 5. Right: Nadia (Cadangan) standing beside the B2B PIC Assignment Console facing left (0% overlap!)
        const nadia06A = drawCharacter(st.hero, 1635, 742, 0.66, 'nadia', 'presentLeft', -1);
        nadia06A.place.setAttribute('data-qc-asset', 'nadia_06A');

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Langkah 3: Targetkan Kenaikan +1 Tingkat & Tunjuk Penanggung Jawab',
          titleSize: 25.5,
          highlights: ['Langkah', '3:', 'Kenaikan', '+1', 'Penanggung', 'Jawab'],
          tIn: 0.35,
          tOut: 9.60
        }, 130.20);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of Rani, Pak Darma Target +1 Pod, B2B PIC Console, and Nadia
            const cam = evalCam([
              [0.00, 960, 520, 0.96],
              [4.50, 940, 515, 1.06],
              [10.20, 960, 512, 1.00]
            ], lt);
            applyMultiplaneCam(st, cam);
            popEl(targetGhost, 705, 560, t, 133.10, { dur: 0.45, dy: 16 });
            popEl(targetLbl, 705, 408, t, 133.25, { dur: 0.40, dy: 12 });
            fadeEl(arrowTarget, t, 133.00, 0.40);
            popEl(calBadge, 965, 336, t, 134.50, { dur: 0.40, dy: 16 });
            // Both B2B PIC ID badges are visibly mounted inside the console at F1, F2, and F3, pulsing gently on cue!
            const pMain = 1 + 0.08 * Math.sin(clamp01((t - 137.18) / 0.52) * Math.PI);
            const pBack = 1 + 0.08 * Math.sin(clamp01((t - 138.61) / 0.52) * Math.PI);
            glMain.setAttribute('opacity', '1');
            glMain.setAttribute('transform', `translate(1235,438) scale(${pMain.toFixed(4)})`);
            glBack.setAttribute('opacity', '1');
            glBack.setAttribute('transform', `translate(1385,438) scale(${pBack.toFixed(4)})`);
            if (glMain._swayG) glMain._swayG.setAttribute('transform', `rotate(${(Math.sin(t * 2.2) * 2.5).toFixed(2)} 0 -22)`);
            if (glBack._swayG) glBack._swayG.setAttribute('transform', `rotate(${(Math.sin(t * 2.2 + 0.9) * 2.5).toFixed(2)} 0 -22)`);

            // Multi-phase character acting for Rani (PJ Utama) and Nadia (Cadangan)
            const uGlove = easeInOutCubic(clamp01((t - 137.00) / 0.85));
            const uNadia = easeInOutCubic(clamp01((t - 138.50) / 0.85));
            animateCharBreath(rani06A, t, 0.25, {
              gazeX: lerp(0.75, 0.92, uGlove),
              gazeY: lerp(0.18, -0.15, uGlove),
              browMode: 'happy',
              armRRot: lerp(-52, -74, uGlove),
              foreRRot: lerp(-12, -24, uGlove)
            });
            animateCharBreath(nadia06A, t, 1.15, {
              gazeX: lerp(-0.65, -0.88, uNadia),
              gazeY: lerp(0.10, -0.18, uNadia),
              browMode: 'happy',
              armLRot: lerp(28, 62, uNadia),
              foreLRot: lerp(12, 24, uNadia)
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 06B · 02:20.40–02:28.85 · Set C · C4 Low-Angle Hero · Prioritas Kontak Darma 3x vs Joko 1x
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '06B', file: 's06b.jpg', start: 140.40, end: 148.85, peakT: 148.25,
      stepActive: 3, stepDone: 2,
      build(svg) {
        const st = createStage(svg, 'shot_06B');
        drawKebunMeadow(st, 680);

        // Left Pod: B2B Stakeholder Telemetry Pod for Pak Darma (0 -> +1 priority 3x touchpoints!)
        const darmaPlotG = G({ 'data-qc-asset': 'bed_darma_06B' }, st.hero);
        EL(460, 706, 175, 12, 'rgba(9,14,34,0.30)', darmaPlotG);
        R(295, 640, 330, 66, '#15254E', 14, darmaPlotG, { filter: 'url(#propRimShadow)' });
        R(295, 640, 330, 16, '#057A7C', 6, darmaPlotG);
        LN('M 308 674 L 612 674', '#2EB3C0', 2.6, darmaPlotG, { opacity: '0.55' });
        [295, 453, 611].forEach((px) => R(px, 637, 14, 69, '#0E1A38', 3, darmaPlotG));
        drawMeteranPlant(darmaPlotG, 460, 642, 1.35, 0, { withMound: true });
        const darmaSub = G({ transform: 'translate(460, 738)', 'data-qc-label-for': 'bed_darma_06B' }, st.hero);
        addTagPill(darmaSub, 0, 0, 'Darma · Prioritas 3×', '#057A7C', '#FDFEFE', { size: 14, h: 34, w: 210 });

        // Right Pod: B2B Stakeholder Telemetry Pod for Mas Joko (+2 maintain 1x)
        const jokoPlotG = G({ 'data-qc-asset': 'bed_joko_06B' }, st.hero);
        EL(1520, 706, 175, 12, 'rgba(9,14,34,0.30)', jokoPlotG);
        R(1355, 640, 330, 66, '#15254E', 14, jokoPlotG, { filter: 'url(#propRimShadow)' });
        R(1355, 640, 330, 16, '#2796A3', 6, jokoPlotG);
        LN('M 1368 674 L 1672 674', '#5CE1E6', 2.6, jokoPlotG, { opacity: '0.55' });
        [1355, 1513, 1671].forEach((px) => R(px, 637, 14, 69, '#0E1A38', 3, jokoPlotG));
        drawMeteranPlant(jokoPlotG, 1520, 642, 1.35, 2, { withMound: true });
        const jokoSub = G({ transform: 'translate(1520, 738)', 'data-qc-label-for': 'bed_joko_06B' }, st.hero);
        addTagPill(jokoSub, 0, 0, 'Joko · Jaga +2', '#1F2855', '#5CE1E6', { size: 14, h: 34, w: 176 });

        // Low-angle hero Rani with B2B Account Strategy Tablet moving inside center corridor (860 -> 1115, >=60px clear of pods!)
        const raka = drawCharacter(st.hero, 860, 725, 0.72, 'raka', 'waterCan', 1);
        raka.place.setAttribute('data-qc-asset', 'raka_06B');

        // Glowing B2B Value Touchpoint Data Pulses transmitted from Rani's Strategy Tablet onto Darma Pod (141.00..145.00) & Joko Pod (146.50..148.65)
        const dropsG = G({ transform: 'translate(755, 515)', opacity: '0' }, st.hero);
        [[-14, 10], [-62, 28], [-116, 48], [-172, 70], [-228, 92], [-282, 114]].forEach(([dx, dy], idx) => {
          CI(dx, dy, 6.5, idx % 2 === 0 ? '#5CE1E6' : '#F4B942', dropsG);
          CI(dx, dy, 3.0, '#FDFEFE', dropsG);
        });
        const darmaDewG = G({ transform: 'translate(460, 626)', opacity: '0' }, st.hero);
        [[-22, 6], [4, -4], [24, 8]].forEach(([dx, dy]) => {
          CI(dx, dy, 4.2, '#5CE1E6', darmaDewG);
        });
        const dropsJoko = G({ transform: 'translate(1208, 515)', opacity: '0' }, st.hero);
        [[14, 10], [64, 28], [122, 48], [182, 70], [244, 92], [302, 114]].forEach(([dx, dy], idx) => {
          CI(dx, dy, 6.0, idx % 2 === 0 ? '#5CE1E6' : '#2EB3C0', dropsJoko);
          CI(dx, dy, 2.8, '#FDFEFE', dropsJoko);
        });

        const badgePri = G({ transform: 'translate(460, 532)', opacity: '0', 'data-qc-label-for': 'bed_darma_06B', 'data-qc-max-gap': '62' }, st.hero);
        addTagPill(badgePri, 0, 0, 'Hubungi Lebih Sering', '#F4B942', '#0E1329', { size: 15.5, h: 38, w: 236 });

        const badgeKeep = G({ transform: 'translate(1520, 456)', opacity: '0', 'data-qc-label-for': 'bed_joko_06B', 'data-qc-max-gap': '62' }, st.hero);
        addTagPill(badgeKeep, 0, 0, 'Cukup Dijaga', '#1F2855', '#7BC67E', { size: 15.5, h: 38, w: 176 });

        // Supporting scaled B2B Executive Dossier Case beside center corridor
        T.drawGardenBucket(st.hero, 695, 718, 0.74);

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Prioritaskan Penentu Keputusan yang Masih Jauh dari Target',
          titleSize: 25.5,
          highlights: ['Prioritaskan', 'Penentu', 'Keputusan', 'Jauh', 'Target'],
          tIn: 0.20,
          tOut: 8.00
        }, 140.40);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of both B2B Stakeholder Telemetry Pods and Rani
            const cam = evalCam([
              [0.00, 960, 520, 0.96],
              [4.20, 945, 522, 1.06],
              [8.45, 975, 520, 0.98]
            ], lt);
            applyMultiplaneCam(st, cam);
            const faceDir = t < 145.02 ? -1 : 1;
            const pourPulse = (t >= 141.00 && t <= 145.00) ? (0.5 + 0.5 * Math.sin((t - 141.0) * 4.8)) : ((t >= 146.50 && t <= 148.65) ? 0.65 : 0);
            animateCharWalk(raka, t, 860, 1115, 725, 145.02, 1.45, 0.2, {
              torsoRot: pourPulse * 9.5,
              gazeX: 0.85,
              gazeY: 0.38,
              browMode: faceDir < 0 ? 'focus' : 'happy',
              armRRot: -42 - pourPulse * 14,
              foreRRot: -18 - pourPulse * 8
            });
            if (faceDir < 0) {
              raka.place.setAttribute('transform', 'translate(860,725) scale(-0.7200,0.7200)');
            }
            const dropActive = (t >= 141.00 && t <= 145.00) ? (0.65 + 0.35 * Math.sin(t * 14)) : 0;
            const dropJ = (t >= 146.50 && t <= 148.65) ? (0.72 + 0.28 * Math.sin(t * 12)) : 0;
            dropsG.setAttribute('opacity', dropActive.toFixed(2));
            darmaDewG.setAttribute('opacity', t >= 142.20 ? '0.88' : '0');
            dropsJoko.setAttribute('opacity', dropJ.toFixed(2));
            popEl(badgePri, 460, 532, t, 143.91, { dur: 0.40, dy: 12 });
            popEl(badgeKeep, 1520, 456, t, 147.21, { dur: 0.40, dy: 12 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 07A · 02:28.85–02:42.35 · Set A · A3 Overhead 90° · Kartu 1 Halaman (7 Baris)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '07A', file: 's07a.jpg', start: 148.85, end: 162.35, peakT: 161.75,
      stepActive: 4, stepDone: 3,
      build(svg) {
        const st = createStage(svg, 'shot_07A');
        // Modern Daylight B2B Studio Floor Perimeter + Sleek Walnut & Deep Navy Executive Workstation Top-Down Surface
        R(-400, -300, 2720, 1680, '#102042', 0, st.bgFar);
        R(-400, -300, 2720, 210, '#EBF3F5', 0, st.bgFar);
        R(-400, -100, 2720, 18, '#057A7C', 0, st.bgFar);
        R(-140, 24, 2200, 1010, '#15254E', 34, st.bgFar, { filter: 'url(#cardShadow)' });
        R(-108, 52, 2136, 954, '#A66E40', 24, st.bgFar);
        R(-92, 68, 2104, 922, 'none', 20, st.bgFar, { stroke: '#2EB3C0', 'stroke-width': '2.5', opacity: '0.45' });
        for (let y = 130; y < 960; y += 96) {
          R(-92, y, 2104, 2.5, '#8E5B30', 0, st.bgFar, { opacity: '0.32' });
        }
        PA('M 1200 -200 L 2200 -200 L 1600 1200 L 600 1200 Z', 'url(#tcBeamMorning)', st.lighting, { opacity: '0.42' });
        EL(385, 250, 220, 145, 'url(#dirWarmPool)', st.bgMid, { opacity: '0.72' });

        // Porcelain saucer + ceramic mug + steaming tea/coffee + stabilo highlighter pen on far left desk
        CI(411, 258, 70, 'rgba(20, 10, 4, 0.26)', st.hero);
        CI(405, 250, 66, '#FAF5EC', st.hero);
        CI(405, 250, 52, 'none', st.hero, { stroke: '#E2D6BE', 'stroke-width': '2.2' });
        R(438, 238, 24, 24, '#057A7C', 7, st.hero);
        CI(405, 250, 44, '#057A7C', st.hero, { filter: 'url(#propRimShadow)' });
        CI(405, 250, 33, '#4A2C1D', st.hero);
        fxSteamWisps(st.hero, 405, 238, 148.85, 163.0, 'rgba(255,250,235,0.75)', 0.92);
        // Stabilo highlighter pen & sticky pad on left desk surface (scaled to realistic pen size)
        const deskPenG = G({ transform: 'translate(390, 495) rotate(-18)' }, st.hero);
        R(-7, -58, 14, 116, '#5CE1E6', 5, deskPenG, { filter: 'url(#propRimShadow)' });
        R(-7, -58, 14, 26, '#1F2855', 4, deskPenG);
        R(-4.5, 42, 9, 10, '#F4B942', 2.5, deskPenG);

        // Centered 1-Page Charter Card (w=700, h=650 -> y=97..747, >=50px L/R pad, >=45px bottom pad, clear of seated Rani below!)
        const cardG = G({
          transform: 'translate(960, 422)',
          'data-qc-asset': 'card_07A',
          'data-qc-container': 'card_07A', 'data-qc-pad-min': '40', 'data-qc-body-top': '164'
        }, st.hero);
        R(-350, -325, 700, 650, '#FDFEFE', 24, cardG, { filter: 'url(#cardShadow)' });
        R(-350, -325, 700, 70, '#057A7C', 24, cardG);
        R(-350, -279, 700, 24, '#057A7C', 0, cardG);
        CI(-302, -290, 11, '#F4B942', cardG);
        TX(0, -282, 'Rencana Interaksi · 1 Halaman', 22, '#FDFEFE', cardG, { weight: 600 });

        const rows = [
          { n: '1', k: 'Pihak & Peran',     v: 'Darma · Wulan · Joko', col: '#1F2855', t0: 153.38 },
          { n: '2', k: 'Skor & Target',     v: '0 → +1 · Jaga +2',     col: '#057A7C', t0: 154.44 },
          { n: '3', k: 'Pesan Utama',       v: 'Nilai Terukur',        col: '#2796A3', t0: 155.50 },
          { n: '4', k: 'Saluran & Frek.',   v: 'Tatap Muka · 2 Pekan', col: '#1F2855', t0: 156.49 },
          { n: '5', k: 'Penanggung Jawab',  v: 'Rani · Cad. Nadia',    col: '#057A7C', t0: 158.51 },
          { n: '6', k: 'Bukti Berhasil',    v: 'Balas & Hadir',        col: '#7BC67E', t0: 159.20 },
          { n: '7', k: 'Jadwal Tinjauan',   v: 'Tiap 2 Minggu',        col: '#F4B942', t0: 160.54 }
        ].map((rw, idx) => {
          const ry = -204 + idx * 75;
          const rg = G({ transform: `translate(0,${ry})`, opacity: '0', 'data-qc-child': 'card_07A' }, cardG);
          R(-300, -29, 600, 58, '#EEF5FA', 12, rg);
          // Skewed stabilo highlight bar sweeping behind the value column as Rani writes each row!
          const stabBar = R(72, -16, 0, 32, idx % 2 === 0 ? 'rgba(92,225,230,0.34)' : 'rgba(244,185,66,0.34)', 6, rg, {
            transform: 'skewX(-6)'
          });
          CI(-264, 0, 16, rw.col, rg);
          TX(-264, 6, rw.n, 15, (rw.col === '#F4B942' || rw.col === '#7BC67E') ? '#0E1329' : '#FFFFFF', rg, { weight: 600 });
          TXS(-232, 6, rw.k, 17, '#1F2855', rg, { weight: 600 });
          TX(278, 6, rw.v, 15.5, '#057A7C', rg, { anchor: 'end', weight: 600 });
          return { rw, ry, rg, stabBar };
        });

        // Proportional 2-Bone Top-Down Rani Rig (L1=98, L2=90, bendSign=+1 so right elbow curves gently outward, 0% crossing head or card!)
        const rakaIK = drawTopDownRakaIK(st.hero, { L1: 98, L2: 90, shDx: 66, shDy: -10, bendSign: 1 });
        // Proportional Fountain Pen prop held neatly between thumb & index finger inside hand layer!
        const penHeld = G({ transform: 'translate(16, -4) rotate(-24)' }, rakaIK.propFrontG);
        R(-5.5, -62, 11, 112, '#1F2855', 5, penHeld, { filter: 'url(#propRimShadow)' });
        R(-5.5, -20, 11, 8, '#F4B942', 2, penHeld);
        PA('M -5.5 -62 L 0 -82 L 5.5 -62 Z', '#F4B942', penHeld);
        R(-9, -6, 17, 8, '#FDFEFE', 4, penHeld);

        // Rani stays seated naturally at the bottom-right edge of the desk (by = 844..852, >42px below card bottom y=747 -> 0% body overlap with card!)
        const WRITE_KEYS = [
          [148.85, 1320, 960, 1365, 800,  -8],
          [151.20, 1262, 846, 1306, 672, -10],
          [153.38, 1256, 844, 1302, 666, -11], // Row 1..2 check
          [155.50, 1260, 846, 1306, 672, -12], // Row 3..4 check
          [158.51, 1264, 848, 1310, 680, -13], // Row 5..6 check
          [160.54, 1268, 850, 1314, 688, -14], // Row 7 sign-off
          [161.75, 1266, 850, 1312, 690, -14], // Peak rest at Row 7
          [162.35, 1268, 852, 1314, 694, -14]
        ];
        function evalWrite(t) {
          if (t <= WRITE_KEYS[0][0]) return WRITE_KEYS[0];
          const last = WRITE_KEYS[WRITE_KEYS.length - 1];
          if (t >= last[0]) return last;
          for (let i = 0; i < WRITE_KEYS.length - 1; i++) {
            const a = WRITE_KEYS[i], b = WRITE_KEYS[i + 1];
            if (t >= a[0] && t <= b[0]) {
              const u = easeInOutCubic((t - a[0]) / Math.max(0.01, b[0] - a[0]));
              return [t, lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u), lerp(a[4], b[4], u), lerp(a[5], b[5], u)];
            }
          }
          return last;
        }

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady overhead framing of 7-row Rencana 1 Halaman as Rani signs off each row
            const cam = evalCam([
              [0.00,  960, 485, 0.96],
              [6.50,  960, 485, 1.06],
              [13.50, 960, 480, 1.00]
            ], lt);
            applyMultiplaneCam(st, cam);
            rows.forEach(({ rw, ry, rg, stabBar }) => {
              popEl(rg, 0, ry, t, rw.t0, { dur: 0.36, dy: 12, noAutoExit: true });
              const uStab = easeInOutCubic(clamp01((t - (rw.t0 + 0.16)) / 0.42));
              stabBar.setAttribute('width', (214 * uStab).toFixed(1));
            });
            const [, bx, by, wx, wy, bDeg] = evalWrite(t);
            updateTopDownRakaIK(rakaIK, bx, by, wx, wy, { bodyDeg: bDeg, handWorldDeg: -112, lockBodyPos: true });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 07B · 02:42.35–02:48.00 · Set A · Split 2 Panel · Berguna vs Minta Ketemu
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '07B', file: 's07b.jpg', start: 162.35, end: 168.00, peakT: 167.40,
      stepActive: 4, stepDone: 3,
      build(svg) {
        const st = createStage(svg, 'shot_07B');
        R(-400, -300, 2720, 1680, '#132445', 0, st.bgFar);
        R(-400, -100, 1356, 1280, '#1B4968', 0, st.hero);
        R(964, -100, 1356, 1280, '#162544', 0, st.hero);
        R(-400, 785, 1356, 395, '#13354D', 0, st.hero);
        R(964, 785, 1356, 395, '#101B33', 0, st.hero);
        R(-400, -100, 2720, 204, '#10203E', 0, st.hero);
        R(954, -100, 12, 1280, '#0E1329', 0, st.hero);

        // Left Panel Characters: Rani presenting data-backed value proposal to receptive Pak Darma
        const raniL = drawCharacter(st.hero, 225, 788, 0.60, 'raka', 'presentRight', 1);
        const darmaL = drawCharacter(st.hero, 745, 788, 0.58, 'darma', 'neutral', -1);

        // Left Envelope (x=480, y=455)
        const envL = G({ transform: 'translate(480, 455)', opacity: '0', 'data-qc-asset': 'envL_07B' }, st.hero);
        R(-165, -92, 330, 200, '#057A7C', 18, envL, { filter: 'url(#cardShadow)' });
        PA('M -165 -92 L 0 -178 L 165 -92 Z', '#045D5F', envL);
        R(-126, -158, 252, 162, '#FDFEFE', 12, envL);
        R(-98, -126, 196, 12, '#2796A3', 5, envL);
        R(-98, -96, 38, 64, '#5CE1E6', 6, envL);
        R(-44, -110, 38, 78, '#7BC67E', 6, envL);
        R(10, -100, 38, 68, '#F4B942', 6, envL);
        PA('M -165 -92 L 0 22 L 165 -92 L 165 108 L -165 108 Z', '#2796A3', envL);
        const envLLbl = G({ transform: 'translate(480, 616)', opacity: '0', 'data-qc-label-for': 'envL_07B' }, st.hero);
        addTagPill(envLLbl, 0, 0, 'Pesan Berguna ✓', '#7BC67E', '#0E1329', { size: 16.5, h: 42, w: 224 });

        // Right Panel Characters: Reactive staff offering empty "Minta Ketemu?" request while Pak Darma declines
        const staffR = drawCharacter(st.hero, 1175, 788, 0.58, 'figuran', 'presentRight', 1);
        const darmaR = drawCharacter(st.hero, 1695, 788, 0.58, 'darma', 'neutral', -1);

        // Right Envelope (x=1440, y=455)
        const envR = G({ transform: 'translate(1440, 455)', opacity: '0', 'data-qc-asset': 'envR_07B' }, st.hero);
        R(-165, -92, 330, 200, '#2A395C', 18, envR, { filter: 'url(#cardShadow)' });
        PA('M -165 -92 L 0 -178 L 165 -92 Z', '#1D2944', envR);
        R(-112, -134, 224, 118, '#EAEFF5', 10, envR);
        TX(0, -92, 'Minta Ketemu?', 17.5, '#6E8299', envR, { weight: 600 });
        PA('M -165 -92 L 0 22 L 165 -92 L 165 108 L -165 108 Z', '#384B76', envR);
        const envRLbl = G({ transform: 'translate(1440, 616)', opacity: '0', 'data-qc-label-for': 'envR_07B' }, st.hero);
        addTagPill(envRLbl, 0, 0, 'Sekadar Ketemu ✗', '#D9534F', '#FFFFFF', { size: 16.5, h: 42, w: 234 });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 46, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Pastikan Pesanmu Membawa Nilai Berguna, Bukan Sekadar Bertemu',
          titleSize: 25,
          highlights: ['Pesanmu', 'Nilai', 'Berguna,', 'Bukan', 'Sekadar', 'Bertemu'],
          tIn: 0.15,
          tOut: 5.20
        }, 162.35);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of both comparison panels (Pesan Berguna ✓ vs Sekadar Ketemu ✗)
            const cam = evalCam([
              [0.00, 960, 515, 0.96],
              [2.80, 945, 510, 1.06],
              [5.65, 960, 505, 1.00]
            ], lt);
            applyMultiplaneCam(st, cam);
            animateCharBreath(raniL, t, 0.2, { gazeX: 0.85, gazeY: -0.15, browMode: 'happy' });
            animateCharBreath(darmaL, t, 0.9, { gazeX: -0.82, gazeY: -0.12, browMode: 'happy', headRot: Math.sin(lt * 3.8) * 3.5 });
            animateCharBreath(staffR, t, 1.4, { gazeX: 0.78, gazeY: -0.10, browMode: 'worried' });
            animateCharBreath(darmaR, t, 2.1, { gazeX: -0.65 + Math.sin(lt * 5.2) * 0.28, gazeY: 0.08, browMode: 'focus', headRot: Math.sin(lt * 5.2) * 5.0 });
            popEl(envL, 480, 455, t, 162.55, { dur: 0.42, dy: 20 });
            popEl(envLLbl, 480, 616, t, 162.68, { dur: 0.40, dy: 12 });
            popEl(envR, 1440, 455, t, 164.55, { dur: 0.42, dy: 20 });
            popEl(envRLbl, 1440, 616, t, 164.68, { dur: 0.40, dy: 12 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 08A · 02:48.00–02:58.30 · Set A · A2 OTS Layar · Simpan di Sistem Resmi
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '08A', file: 's08a.jpg', start: 168.00, end: 178.30, peakT: 177.55,
      stepActive: 5, stepDone: 4,
      build(svg) {
        const st = createStage(svg, 'shot_08A');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });

        // Dynamic 2-Way Rack-Focus: Starts sharp on OTS Rani -> Racks focus directly onto Sistem Resmi Perusahaan board!
        const rack08A = createRackFocusPair(st, 'rf_08A', 0.0, 3.6);

        // Rich Close-up Desk with oak top, navy apron, monitor stand & desktop props (in fgFilterUrl so outer desk blurs gently when focusing on board!)
        const deskFront = G({ transform: 'translate(1100, 690)' }, st.hero);
        if (rack08A) deskFront.setAttribute('filter', rack08A.fgFilterUrl);
        R(-480, 14, 960, 240, '#152548', 14, deskFront);
        R(-500, 0, 1000, 34, '#C98A55', 12, deskFront, { filter: 'url(#cardShadow)' });
        R(-500, 0, 1000, 10, '#E0A472', 5, deskFront);
        R(-26, -32, 52, 34, '#526B87', 4, deskFront);
        R(-80, -8, 160, 12, '#6E87A4', 5, deskFront);
        R(-420, -40, 32, 40, '#F4B942', 7, deskFront);
        R(-392, -32, 10, 22, '#F4B942', 4, deskFront);
        fxSteamWisps(deskFront, -404, -44, 168.0, 179.0, 'rgba(253,254,254,0.68)', 0.78);
        R(320, -16, 130, 16, '#1F2855', 5, deskFront);
        R(332, -14, 106, 5, '#5CE1E6', 2, deskFront);

        // Main Board Group (100% razor-sharp target of 2-Way Rack-Focus!)
        const boardFocusG = G({}, st.hero);
        if (rack08A) boardFocusG.setAttribute('filter', rack08A.bgFilterUrl);

        R(670, 165, 860, 505, '#0E1329', 26, boardFocusG, { filter: 'url(#cardShadow)' });
        const monScreen = G({ 'data-qc-container': 'mon_08A', 'data-qc-pad-min': '40', 'data-qc-body-top': '252' }, boardFocusG);
        R(695, 190, 810, 455, '#132854', 18, monScreen);
        R(695, 190, 810, 62, '#057A7C', 16, monScreen);
        R(695, 228, 810, 24, '#057A7C', 0, monScreen);
        CI(732, 221, 9, '#7BC67E', monScreen);
        CI(756, 221, 9, '#F4B942', monScreen);
        TX(1100, 231, 'Sistem Resmi Perusahaan', 21, '#FDFEFE', monScreen, { weight: 600 });

        // BEAT 1: Left Verification Bay & Animated Privacy Filter Scan ("Filter Privasi PDP · Aktif")
        const intakeBayG = G({}, boardFocusG);
        R(722, 268, 436, 350, '#0F2147', 16, intakeBayG);
        R(722, 268, 436, 36, '#173266', 12, intakeBayG);
        CI(752, 286, 6, '#5CE1E6', intakeBayG);
        TX(940, 292, 'Filter Privasi PDP · Aktif', 13.5, '#5CE1E6', intakeBayG, { weight: 600 });
        // Placeholder verification slots inside intake bay before cards arrive
        R(745, 336, 280, 90, 'rgba(92,225,230,0.06)', 12, intakeBayG, { stroke: 'rgba(92,225,230,0.22)', 'stroke-width': '1.8', 'stroke-dasharray': '6 5' });
        R(745, 482, 280, 90, 'rgba(92,225,230,0.06)', 12, intakeBayG, { stroke: 'rgba(92,225,230,0.22)', 'stroke-width': '1.8', 'stroke-dasharray': '6 5' });
        // Sweeping optical Privacy Filter Scan Beam
        const scanBeamG = G({ transform: 'translate(734, 340)', opacity: '0' }, intakeBayG);
        R(0, -24, 412, 24, 'rgba(92,225,230,0.20)', 4, scanBeamG);
        LN('M 0 0 L 412 0', '#5CE1E6', 3.4, scanBeamG);

        // Glowing Docking Conduit Bars bridging Verified Cards (x=1168) into Brankas Sistem Resmi (x=1205) during Beat 3
        const dockBeam1 = LN('M 1164 382 L 1205 382', '#7BC67E', 4.5, boardFocusG, { 'stroke-dasharray': '6 5', opacity: '0' });
        const dockBeam2 = LN('M 1164 528 L 1205 528', '#7BC67E', 4.5, boardFocusG, { 'stroke-dasharray': '6 5', opacity: '0' });

        // BEAT 3 TARGET: Brankas Sistem Resmi (Right Vault x=1205..1465, y=294..590) with Physical Open -> Locked Padlock Shackle!
        const vaultG = G({ transform: 'translate(1335, 442)', 'data-qc-asset': 'vault_08A', 'data-qc-child': 'mon_08A' }, boardFocusG);
        const vaultBgRect = R(-130, -148, 260, 296, '#18366B', 22, vaultG);
        const vaultTopAccent = R(-130, -148, 260, 10, '#F4B942', 5, vaultG);
        TX(0, -110, 'Brankas Sistem Resmi', 15, '#5CE1E6', vaultG, { weight: 600 });
        // Left intake docking notches on vault border
        R(-130, -76, 8, 32, '#5CE1E6', 3, vaultG);
        R(-130, 70, 8, 32, '#5CE1E6', 3, vaultG);

        // Animated Padlock inside Brankas Sistem Resmi (physically animates from OPEN to LOCKED!)
        const lockWrapG = G({ transform: 'translate(0, -14)' }, vaultG);
        const lockPulseRing = CI(0, 8, 52, 'none', lockWrapG, { stroke: '#7BC67E', 'stroke-width': '3.5', opacity: '0' });
        // Padlock Shackle (pivots at right hinge (20, -8): lifted & tilted open when uLock=0 -> drops & locks shut when uLock=1)
        const shackleG = G({ transform: 'translate(0, -14) rotate(24 20 -8)' }, lockWrapG);
        const shacklePath = PA('M -20 -4 V -24 C -20 -44 20 -44 20 -24 V -4', 'none', shackleG, {
          stroke: '#F4B942', 'stroke-width': '8.5', 'stroke-linecap': 'round'
        });
        // Padlock Body
        const lockBodyRect = R(-34, -8, 68, 52, '#2796A3', 12, lockWrapG, { filter: 'url(#propRimShadow)' });
        CI(0, 14, 6.5, '#0E1329', lockWrapG);
        R(-3, 16, 6, 13, '#0E1329', 2, lockWrapG);

        // Vault Status Badge at bottom of vault (updates from "Siap Simpan Data" -> "Tersimpan di Sistem Resmi ✓")
        const vaultStatusG = G({ transform: 'translate(0, 96)' }, vaultG);
        const vaultStatusBg = R(-118, -20, 236, 40, '#102349', 20, vaultStatusG);
        const vaultStatusTxt = TX(0, 5, 'Siap Simpan Data', 13, '#8FA4BC', vaultStatusG, { weight: 600 });

        // BEAT 2: Sequential Arrival & Checkmark Verification of Data Kerja Relevan & Catatan Interaksi
        const data1 = G({ transform: 'translate(880, 382)', opacity: '0', 'data-qc-asset': 'data1_08A', 'data-qc-child': 'mon_08A' }, boardFocusG);
        R(-135, -44, 270, 88, '#FDFEFE', 14, data1, { filter: 'url(#propRimShadow)' });
        R(-135, -44, 14, 88, '#2796A3', 6, data1);
        const stab1 = R(-112, 7, 0, 22, 'rgba(92,225,230,0.32)', 5, data1, { transform: 'skewX(-6)' });
        TXS(-106, -5, 'Data Kerja Relevan', 15, '#1F2855', data1, { weight: 600 });
        TXS(-106, 22, 'Skor & Bukti Sah', 12.5, '#057A7C', data1, { weight: 600 });
        const chk1G = G({ transform: 'translate(104, 0) scale(0.01)', opacity: '0' }, data1);
        CI(0, 0, 16, '#7BC67E', chk1G);
        PA('M -6 1 L -1.5 6 L 7 -5', 'none', chk1G, { stroke: '#0E1329', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

        const data2 = G({ transform: 'translate(880, 528)', opacity: '0', 'data-qc-asset': 'data2_08A', 'data-qc-child': 'mon_08A' }, boardFocusG);
        R(-135, -44, 270, 88, '#FDFEFE', 14, data2, { filter: 'url(#propRimShadow)' });
        R(-135, -44, 14, 88, '#7BC67E', 6, data2);
        const stab2 = R(-112, 7, 0, 22, 'rgba(123,198,126,0.34)', 5, data2, { transform: 'skewX(-6)' });
        TXS(-106, -5, 'Catatan Interaksi', 15, '#1F2855', data2, { weight: 600 });
        TXS(-106, 22, 'Sesuai Etika & PDP', 12.5, '#057A7C', data2, { weight: 600 });
        const chk2G = G({ transform: 'translate(104, 0) scale(0.01)', opacity: '0' }, data2);
        CI(0, 0, 16, '#7BC67E', chk2G);
        PA('M -6 1 L -1.5 6 L 7 -5', 'none', chk2G, { stroke: '#0E1329', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

        const ots8 = drawOtsRaka(st.fgBokeh, 240, 890, 1.25);
        ots8.setAttribute('data-qc-bleed', '1');
        if (rack08A) {
          ots8.setAttribute('filter', rack08A.fgFilterUrl);
          st.bgFar.setAttribute('filter', rack08A.fgFilterUrl);
          st.bgMid.setAttribute('filter', rack08A.fgFilterUrl);
        }

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046) + 2-Way Dynamic Rack-Focus directly onto Sistem Resmi Perusahaan board!
            const cam = evalCam([
              [0.00, 960,  505, 1.00],
              [4.10, 995,  475, 1.12],
              [9.05, 1005, 470, 1.16],
              [10.30, 1005, 470, 1.16]
            ], lt);
            if (rack08A) {
              // Beat 1 Rack-Focus: blurs OTS Rani & room walls (0.0 -> 3.8px) while sharpening Sistem Resmi Perusahaan board (3.6 -> 0.0px)
              const uRack = easeInOutCubic(clamp01((lt - 0.25) / 1.05));
              rack08A.setRack(lerp(0.0, 3.8, uRack), lerp(3.6, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);

            // BEAT 1 (168.00..171.50s): Privacy Filter Scan sweeping across intake bay
            const scanActive = lt >= 0.15 && t < 172.10;
            if (scanActive) {
              const scanCyc = 0.5 - 0.5 * Math.cos(lt * 3.6);
              const scanY = lerp(322, 596, scanCyc);
              const fadeScan = t > 171.30 ? (1 - clamp01((t - 171.30) / 0.80)) : clamp01((lt - 0.15) / 0.35);
              scanBeamG.setAttribute('opacity', (0.92 * fadeScan).toFixed(2));
              scanBeamG.setAttribute('transform', `translate(734, ${scanY.toFixed(1)})`);
            } else {
              scanBeamG.setAttribute('opacity', '0');
            }

            // BEAT 2 (171.25..175.20s): Sequential arrival & checkmark verification of Data Kerja Relevan & Catatan Interaksi
            // BEAT 3 (175.25..178.30s): Cards sliding/docking toward Brankas Sistem Resmi (x: 880 -> 1028, keeping >=39px docking gap from vault x=1205)
            const uSlide = easeInOutCubic(clamp01((t - 175.25) / 1.15));
            const cardX = lerp(880, 1028, uSlide);
            popEl(data1, cardX, 382, t, 171.25, { dur: 0.40, dy: 12, noAutoExit: true });
            popEl(data2, cardX, 528, t, 172.30, { dur: 0.40, dy: 12, noAutoExit: true });

            const uStab1 = easeInOutCubic(clamp01((t - 171.70) / 0.45));
            const uStab2 = easeInOutCubic(clamp01((t - 172.75) / 0.45));
            stab1.setAttribute('width', (186 * uStab1).toFixed(1));
            stab2.setAttribute('width', (186 * uStab2).toFixed(1));

            const uChk1 = easeInOutCubic(clamp01((t - 171.80) / 0.32));
            const uChk2 = easeInOutCubic(clamp01((t - 172.85) / 0.32));
            chk1G.setAttribute('opacity', uChk1.toFixed(2));
            chk1G.setAttribute('transform', `translate(104, 0) scale(${Math.max(0.01, uChk1).toFixed(3)})`);
            chk2G.setAttribute('opacity', uChk2.toFixed(2));
            chk2G.setAttribute('transform', `translate(104, 0) scale(${Math.max(0.01, uChk2).toFixed(3)})`);

            // Docking beams & Physical Padlock Shackle Open -> Locked animation (t = 176.20..176.95s)
            dockBeam1.setAttribute('opacity', (uSlide * 0.90).toFixed(2));
            dockBeam2.setAttribute('opacity', (uSlide * 0.90).toFixed(2));
            const uLock = easeInOutCubic(clamp01((t - 176.20) / 0.65));
            const shDy = lerp(-14, 0, uLock);
            const shRot = lerp(24, 0, uLock);
            shackleG.setAttribute('transform', `translate(0, ${shDy.toFixed(2)}) rotate(${shRot.toFixed(2)} 20 -8)`);
            shacklePath.setAttribute('stroke', uLock > 0.65 ? '#7BC67E' : '#F4B942');
            lockBodyRect.setAttribute('fill', uLock > 0.65 ? '#7BC67E' : '#2796A3');
            vaultTopAccent.setAttribute('fill', uLock > 0.65 ? '#7BC67E' : '#F4B942');
            vaultBgRect.setAttribute('fill', uLock > 0.65 ? '#153464' : '#18366B');

            const pulseU = clamp01((t - 176.55) / 0.85);
            const pulseOp = pulseU > 0 && pulseU < 1 ? Math.sin(pulseU * Math.PI) * 0.85 : 0;
            lockPulseRing.setAttribute('opacity', pulseOp.toFixed(2));
            lockPulseRing.setAttribute('r', (44 + pulseU * 22).toFixed(1));

            if (uLock > 0.55) {
              vaultStatusBg.setAttribute('fill', '#057A7C');
              vaultStatusTxt.setAttribute('fill', '#FDFEFE');
              vaultStatusTxt.textContent = 'Tersimpan di Sistem Resmi ✓';
            } else {
              vaultStatusBg.setAttribute('fill', '#102349');
              vaultStatusTxt.setAttribute('fill', '#8FA4BC');
              vaultStatusTxt.textContent = 'Siap Simpan Data';
            }
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 08B · 02:58.30–03:04.15 · Set A · A1 Medium · Penghancur Kertas (3 Data Terlarang)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '08B', file: 's08b.jpg', start: 178.30, end: 184.15, peakT: 183.55,
      stepActive: 5, stepDone: 4,
      build(svg) {
        const st = createStage(svg, 'shot_08B');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });

        // Warm Audit Desk Stand beside Rani with Steaming Mug, Pen & PDP Audit Checklist Sheet (skewed red strike-through stabilo marks!)
        const auditDeskG = G({ transform: 'translate(445, 790)' }, st.hero);
        EL(0, 4, 130, 11, 'url(#tcFloorContact)', auditDeskG);
        R(-105, -132, 16, 132, '#526885', 4, auditDeskG);
        R(89, -132, 16, 132, '#526885', 4, auditDeskG);
        R(-92, -124, 184, 52, '#182B52', 8, auditDeskG);
        R(-118, -142, 236, 18, '#C98A55', 7, auditDeskG);
        drawMotifMug(auditDeskG, -78, -142, 0.92, 'warmSteam', 178.30);
        // Angled Audit Checklist Pad on desk stand (graphic bars + skewed stabilo strike-throughs -> 0 text collisions!)
        const padG = G({ transform: 'translate(28, -196)' }, auditDeskG);
        R(-64, -52, 128, 104, '#FDFEFE', 10, padG, { filter: 'url(#propRimShadow)' });
        R(-64, -52, 128, 22, '#057A7C', 8, padG);
        const strikeBars = [-14, 10, 34].map((ry) => {
          R(-48, ry - 5, 96, 10, '#DDE7F2', 4, padG);
          CI(-38, ry, 3.5, '#D9534F', padG);
          return R(-48, ry - 4, 0, 8, 'rgba(217,83,79,0.78)', 3, padG, { transform: 'skewX(-6)' });
        });

        // Marker pen resting neatly on the audit desk beside the pad (0% stray pen in mid-air!)
        const penDeskG = G({ transform: 'translate(104, -148) rotate(14)' }, auditDeskG);
        R(-3, -18, 6, 28, '#1F2855', 3, penDeskG);
        R(-3, 4, 6, 7, '#D9534F', 2, penDeskG);

        // Rani standing beside audit desk & paper shredder presenting the 3 prohibited items cleanly
        const raka = drawCharacter(st.hero, 715, 790, 0.72, 'raka', 'presentRight', 1, { mood: 'worried' });

        // Paper Shredder Machine scaled to realistic waist-high office scale (72cm = 216px tall, x=985 completely separated from Set A credenza at x=1225!)
        const shredG = G({ transform: 'translate(985, 790)' }, st.hero);
        EL(0, 4, 105, 11, 'url(#tcFloorContact)', shredG);
        R(-86, -216, 172, 216, '#1F2855', 16, shredG, { filter: 'url(#cardShadow)' });
        R(-76, -216, 152, 34, '#0E1329', 9, shredG);
        R(-60, -206, 120, 10, '#D9534F', 5, shredG);
        // Shredded paper strips inside bin window
        R(-66, -158, 132, 124, '#132448', 10, shredG);
        for (let sx = -52; sx <= 52; sx += 17) {
          R(sx, -146, 8, 98, '#EAEFF5', 2.5, shredG, { opacity: '0.62' });
        }

        // 3 Prohibited Red Cards cascading sequentially toward shredder slot (all 3 remain clearly readable in cascade with >=20px vertical gap!)
        const badCards = [
          { x: 985, y0: 236, y1: 272, t0: 178.45, lbl: 'Keyakinan ✗' },
          { x: 985, y0: 344, y1: 380, t0: 179.65, lbl: 'Kabar Keluarga ✗' },
          { x: 985, y0: 452, y1: 488, t0: 180.85, lbl: 'Opini Pribadi ✗' }
        ].map((bc, idx) => {
          const g = G({ transform: `translate(${bc.x},${bc.y0})`, opacity: '0', 'data-qc-asset': `bad_${idx}_08B` }, st.hero);
          R(-88, -26, 176, 52, '#FDFEFE', 11, g, { filter: 'url(#propRimShadow)' });
          R(-88, -26, 176, 6, '#D9534F', 3, g);
          TX(0, 6, bc.lbl, 14, '#D9534F', g, { weight: 600 });
          return { bc, g };
        });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of Rani, Audit Desk, and Paper Shredder
            const cam = evalCam([
              [0.00, 880, 535, 1.00],
              [3.40, 895, 515, 1.08],
              [5.85, 910, 520, 1.06]
            ], lt);
            applyMultiplaneCam(st, cam);
            // Multi-Phase Character Acting: Rani marks the audit desk pad with her left hand as each card is flagged, then turns & feeds each card into the shredder
            const uShred = easeInOutCubic(clamp01((t - 179.40) / 0.85));
            const markPulse = Math.sin(lt * 7.5) * 8;
            const headShake = Math.sin(lt * 5.2) * 0.22;
            animateCharBreath(raka, t, 0.5, {
              gazeX: lerp(-0.78, 0.88, uShred) + headShake,
              gazeY: lerp(0.38, -0.05, uShred),
              browMode: 'focus',
              armLRot: lerp(62, 34, uShred) + markPulse * 0.4,
              foreLRot: lerp(28, 12, uShred) + markPulse,
              armRRot: lerp(-36, -68, uShred),
              foreRRot: lerp(-12, -22, uShred)
            });
            badCards.forEach(({ bc, g }, idx) => {
              const dropU = easeInOutCubic(clamp01((t - (bc.t0 + 0.30)) / 1.45));
              const curY = lerp(bc.y0, bc.y1, dropU);
              popEl(g, bc.x, curY, t, bc.t0, { dur: 0.32, dy: 12 });
              if (strikeBars[idx]) {
                const uStrike = easeInOutCubic(clamp01((t - bc.t0) / 0.38));
                strikeBars[idx].setAttribute('width', (96 * uStrike).toFixed(1));
              }
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 08C · 03:04.15–03:08.25 · Set A · A6 Two-Shot · Tolak Parsel Antigratifikasi
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '08C', file: 's08c.jpg', start: 184.15, end: 188.25, peakT: 187.65,
      stepActive: 5, stepDone: 4,
      build(svg) {
        const st = createStage(svg, 'shot_08C');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });

        // Rani (left) politely declines gift parcel held firmly on courier's palm (right, zero floating box!)
        const raka = drawCharacter(st.hero, 740, 788, 0.72, 'raka', 'presentRight', 1);
        const courier = drawCharacter(st.hero, 1155, 788, 0.70, 'figuran', 'presentLeft', -1);

        // Gift Hamper Box scaled to proportional handheld human scale (28cm = 84x64px) gripped solidly by courier's left hand!
        const giftG = G({ transform: 'translate(1056, 560)', 'data-qc-asset': 'gift_08C' }, st.hero);
        R(-42, -32, 84, 64, '#F4B942', 10, giftG, { filter: 'url(#cardShadow)' });
        R(-8, -32, 16, 64, '#D9534F', 2, giftG);
        R(-42, -6, 84, 13, '#D9534F', 2, giftG);
        CI(-11, -39, 9.5, '#D9534F', giftG);
        CI(11, -39, 9.5, '#D9534F', giftG);
        // Courier chibi gripping fingers wrapping front-right corner of parcel (0% stroke, continuous contact!)
        R(22, 22, 18, 12, '#FDFEFE', 5, giftG);
        R(32, 10, 12, 16, '#FDFEFE', 5, giftG);

        // Bold "Antigratifikasi" Shield Stamp sealing cleanly above gift parcel (centered over x=1056!)
        const stampG = G({ transform: 'translate(1056, 412)', opacity: '0', 'data-qc-label-for': 'gift_08C' }, st.ui);
        R(-128, -32, 256, 64, '#D9534F', 14, stampG, { filter: 'url(#cardShadow)' });
        R(-120, -24, 240, 48, 'none', 10, stampG, { stroke: '#FDFEFE', 'stroke-width': '2.5' });
        TX(0, 7, 'ANTIGRATIFIKASI', 17, '#FDFEFE', stampG, { weight: 600, 'letter-spacing': '0.07em' });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Two-Shot drift as Rani politely declines parcel & ANTIGRATIFIKASI stamp locks
            const cam = evalCam([
              [0.00, 960, 535, 1.00],
              [1.85, 962, 520, 1.08],
              [4.10, 960, 524, 1.04]
            ], lt);
            applyMultiplaneCam(st, cam);
            // Multi-Phase Character Acting: Rani looks at gift parcel, shakes head gently & raises right palm in polite refusal
            const uDecline = easeInOutCubic(clamp01((lt - 0.45) / 0.75));
            const politeShake = Math.sin(lt * 6.5) * 0.24 * (1 - clamp01((lt - 2.3) / 0.8));
            animateCharBreath(raka, t, 0.2, {
              gazeX: 0.78 + politeShake,
              gazeY: lerp(0.28, -0.08, uDecline),
              browMode: 'focus',
              headRot: politeShake * 10 + (lt > 2.2 ? 3.5 : 0),
              armRRot: lerp(-46, -74, uDecline),
              foreRRot: lerp(-14, -38, uDecline)
            });
            animateCharBreath(courier, t, 1.1, {
              gazeX: -0.75,
              gazeY: 0.12,
              torsoRot: -2.5
            });
            popEl(stampG, 1056, 412, t, 185.65, { dur: 0.34, dy: -22, scale: 1.0 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 09A · 03:08.25–03:17.70 · Set C · C3 Medium · Konsol Diagnosa Akar Masalah B2B — Ubah Isi Bukan Frekuensi
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '09A', file: 's09a.jpg', start: 188.25, end: 197.70, peakT: 196.95,
      stepActive: 6, stepDone: 5,
      build(svg) {
        const st = createStage(svg, 'shot_09A');
        drawKebunMeadow(st, 680);

        // Multi-Layer B2B Interaction Diagnostic Console for Pak Darma (x=820..1355, stuck at Skor 0)
        const bed09A = G({ 'data-qc-asset': 'bed_09A' }, st.hero);
        EL(1090, 712, 275, 14, 'rgba(9,14,34,0.34)', bed09A);
        // 3-Layer Translucent B2B Telemetry Cross-Section Matrix (Deep Navy & Slate-Blue Diagnostic Strata, y=616..708)
        PA('M 820 616 L 1355 616 L 1355 708 L 820 708 Z', '#081126', bed09A);
        PA('M 820 616 L 1355 616 L 1355 684 Q 1215 692 1090 682 Q 955 674 820 686 Z', '#0E1C3D', bed09A);
        PA('M 820 616 L 1355 616 L 1355 654 Q 1218 660 1090 652 Q 960 646 820 656 Z', '#152956', bed09A);
        // Anodized Deep Navy side pillars & Brushed Teal-Cyan upper console bezel
        R(806, 612, 16, 98, '#0E1A38', 4, bed09A);
        R(1351, 612, 16, 98, '#0E1A38', 4, bed09A);
        R(806, 610, 561, 14, '#057A7C', 6, bed09A);
        R(816, 612, 541, 4, '#2EB3C0', 2, bed09A);
        [852, 932, 1012, 1092, 1172, 1252, 1322].forEach((gx, gi) => {
          CI(gx, 617, 2.8, gi % 2 === 0 ? '#5CE1E6' : '#F4B942', bed09A);
        });
        // Branching B2B interaction circuit pathways & glowing coral-amber Root-Cause Node (x=869, y=638) framed dead-center inside Rani's proportional r=32 magnifying glass lens!
        PA('M 1165 628 C 1065 631 955 635 869 638 M 1165 628 C 1168 662 1162 688 1156 702 M 1165 636 C 1208 660 1255 678 1294 694', 'none', bed09A, {
          stroke: '#5CE1E6', 'stroke-width': '4.2', 'stroke-linecap': 'round', opacity: '0.92'
        });
        PA('M 869 638 C 892 666 918 688 942 704 M 985 634 C 966 660 948 682 932 698 M 1228 666 C 1242 680 1254 694 1264 704', 'none', bed09A, {
          stroke: '#2EB3C0', 'stroke-width': '2.6', 'stroke-linecap': 'round', opacity: '0.82'
        });
        CI(869, 638, 15, 'rgba(217,83,79,0.42)', bed09A);
        CI(869, 638, 9.5, '#D9534F', bed09A);
        CI(869, 638, 4.4, '#F4B942', bed09A);
        CI(869, 638, 2.2, '#FFFFFF', bed09A);
        // Anodized bottom console base trim
        R(805, 704, 565, 12, '#15254E', 5, bed09A);

        drawMeteranPlant(st.hero, 1165, 616, 1.25, 0, { withMound: true });
        const darmaLbl = G({ transform: 'translate(1165, 742)', 'data-qc-label-for': 'bed_09A' }, st.hero);
        addTagPill(darmaLbl, 0, 0, 'Darma · Tetap 0', '#1F2855', '#8FA4BC', { size: 14, h: 34, w: 176 });

        // Supporting scaled B2B Executive Dossier Case on left strategy floor
        T.drawGardenBucket(st.hero, 595, 742, 0.72);

        // Rani standing planted beside the B2B Diagnostic Console (x=792, y=762, 0.0px foot slip, natural -6/+6 knee bend!) holding her proportional r=32 magnifying glass dead-center over (869, 638)!
        const raka = drawCharacter(st.hero, 792, 762, 0.72, 'raka', 'holdMagnifier', 1);
        if (raka.parts && raka.parts.headG) raka.parts.headG.setAttribute('data-qc-asset', 'raka_09A');

        // Label cleanly above Darma beacon (~24px gap) + Ubah Isi card (>=60px right of console!)
        const stuckTag = G({ transform: 'translate(1165, 530)', opacity: '0', 'data-qc-label-for': 'bed_09A' }, st.hero);
        addTagPill(stuckTag, 0, 0, 'Skor Tidak Naik', '#1F2855', '#FFD6E0', { size: 15, h: 36, w: 188, dotColor: '#D9534F' });

        const isiCard = G({ transform: 'translate(1545, 480)', opacity: '0', 'data-qc-asset': 'isi_09A' }, st.hero);
        drawIconCard(isiCard, 0, 0, 196, 148, 'target', 'Ubah Isi ✓', { bg: '#057A7C', accent: '#5CE1E6', size: 16 });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Langkah 6: Bila Skor Tidak Naik, Ubah Isi & Cara Interaksinya',
          titleSize: 25.5,
          highlights: ['Langkah', '6:', 'Skor', 'Tidak', 'Naik,', 'Ubah', 'Isi', 'Cara'],
          tIn: 0.35,
          tOut: 8.85
        }, 188.25);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of Rani, B2B Diagnostic Console, and Ubah Isi ✓ card
            const cam = evalCam([
              [0.00, 960, 525, 0.98],
              [4.50, 995, 522, 1.08],
              [9.45, 985, 520, 1.04]
            ], lt);
            applyMultiplaneCam(st, cam);
            const uCard = easeInOutCubic(clamp01((t - 191.85) / 0.70));
            const uBend = easeInOutCubic(clamp01((t - 195.20) / 1.25));
            animateCharBreath(raka, t, 0.3, {
              torsoRot: 8,
              hipDropY: 3,
              crouchThigh: -6,
              crouchShin: 6,
              lockRightArm: true,
              gazeX: lerp(0.75, 0.90, uCard),
              gazeY: lerp(0.36, 0.52, uBend),
              browMode: uBend > 0.3 ? 'focus' : (uCard > 0.4 ? 'happy' : 'ponder'),
              headRot: lerp(4, 8, uBend),
              armLRot: lerp(-18, -46, uCard) * (1 - uBend) + 18 * uBend,
              foreLRot: lerp(-10, -78, uCard) * (1 - uBend) + (-10) * uBend,
              armRRot: -18,
              foreRRot: 46
            });
            popEl(stuckTag, 1165, 530, t, 190.25, { dur: 0.38, dy: 12 });
            popEl(isiCard, 1545, 480, t, 191.85, { dur: 0.42, dy: 16 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 09B · 03:17.70–03:21.60 · Set C · Insert CU · Diagnosa Akar Masalah B2B dgn Kaca Pembesar
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '09B', file: 's09b.jpg', start: 197.70, end: 201.60, peakT: 199.85,
      stepActive: 6, stepDone: 5,
      build(svg) {
        const st = createStage(svg, 'shot_09B');
        // B2B Strategy Atrium & Calibration Hall Backdrop (horizon at y=505)
        drawKebunMeadow(st, 505);

        // Deep-Section B2B Root-Cause Diagnostic Matrix (Matriks Diagnosa Akar Masalah B2B, y=568..832)
        const cutG = G({ 'data-qc-asset': 'cutaway_09B' }, st.hero);
        // Sleek Deep Navy diagnostic floor platform extending beneath Rani's feet (x=425..1600, y=798..836)
        PA('M 425 812 Q 565 802 685 806 L 1545 806 Q 1600 810 1630 822 L 1565 836 L 440 834 Z', '#081126', cutG, { opacity: '0.92' });

        // Supporting scaled B2B props on the diagnostic deck left of Rani (Executive Dossier Case & Portable Telemetry Dock)
        T.drawGardenBucket(cutG, 445, 796, 0.76);
        T.drawSeedlingPot(cutG, 518, 798, 0.76, 0);

        // 1. Layer 3 — Deep Navy Root-Cause Core Matrix (x=688..1535, y=726..824)
        PA('M 688 568 L 1525 568 L 1545 822 L 688 822 Z', '#081126', cutG);
        // 2. Layer 2 — Mid-Level B2B Interaction Signal Matrix (y=642..732)
        PA('M 688 568 L 1525 568 L 1536 728 Q 1345 740 1120 722 Q 905 708 688 732 Z', '#0E1C3D', cutG);
        // 3. Layer 1 — Surface Symptom Telemetry Layer (y=568..646)
        PA('M 688 568 L 1525 568 L 1530 642 Q 1340 654 1110 638 Q 895 624 688 646 Z', '#152956', cutG);
        // Subtle blueprint grid overlay inside diagnostic matrix
        R(688, 568, 845, 254, 'url(#tcBlueprintPat)', 0, cutG, { opacity: '0.26' });

        // Anodized Deep Navy left pillar (x=674..692, cleanly left of lens at x=768!) & brushed teal right frame
        R(674, 566, 18, 256, '#0E1A38', 4, cutG);
        R(678, 566, 6, 256, '#2EB3C0', 2, cutG, { opacity: '0.65' });
        [602, 674, 746, 804].forEach((by) => CI(683, by, 3.5, '#5CE1E6', cutG));
        R(1522, 566, 18, 256, '#0E1A38', 4, cutG);

        // Anodized Signature Teal-Cyan Top Console Bezel & Telemetry Status LEDs along top edge (x=670..1542, y=558..578)
        R(670, 558, 872, 18, '#057A7C', 8, cutG);
        R(682, 561, 848, 5, '#5CE1E6', 2.5, cutG, { opacity: '0.82' });
        [725, 815, 905, 995, 1145, 1235, 1325, 1415, 1495].forEach((gx, gi) => {
          CI(gx, 567, 3.2, gi % 2 === 0 ? '#FDFEFE' : '#F4B942', cutG);
        });
        // Anodized bottom console base sill (y=816..832)
        R(674, 816, 868, 16, '#15254E', 6, cutG);

        // Micro telemetry nodes across the 3 B2B diagnostic layers
        [
          [855, 612, 4.5, '#2EB3C0'], [1245, 608, 5.0, '#2EB3C0'], [1415, 618, 4.5, '#2EB3C0'],
          [835, 686, 5.5, '#128C94'], [965, 704, 5.0, '#128C94'], [1235, 682, 5.5, '#128C94'],
          [885, 772, 6.0, '#1F2855'], [1025, 788, 5.5, '#1F2855'], [1175, 768, 6.0, '#1F2855']
        ].forEach(([px, py, pr, pCol]) => {
          CI(px, py, pr, pCol, cutG, { opacity: '0.80' });
        });

        drawMeteranPlant(cutG, 1065, 560, 1.68, 0, { withMound: true });

        // Branching B2B Interaction Circuit Pathways leading directly through (768, 639) where Rani's proportional r=32 magnifying glass frames the Root-Cause Bottleneck!
        PA('M 1065 576 C 962 594 855 616 768 639 C 748 647 732 660 718 674 M 1065 576 C 1088 648 1144 702 1218 756 M 1065 608 C 1060 682 1072 742 1052 798', 'none', cutG, {
          stroke: '#5CE1E6', 'stroke-width': '6.8', 'stroke-linecap': 'round'
        });
        PA('M 768 639 C 796 686 824 738 852 786 M 935 600 C 915 650 896 702 876 752 M 995 588 C 976 630 952 670 928 710 M 1132 676 C 1178 688 1228 684 1272 708 M 1064 698 C 1022 726 986 752 958 784', 'none', cutG, {
          stroke: '#2EB3C0', 'stroke-width': '3.8', 'stroke-linecap': 'round', opacity: '0.88'
        });

        // Root-Cause Bottleneck Node ("Titik Akar Masalah B2B") at (768, 639) — framed dead-center inside Rani's human-scale r=32 magnifying glass lens!
        const blockPulse = CI(768, 639, 22, 'rgba(217,83,79,0.42)', cutG);
        CI(768, 639, 12, '#D9534F', cutG);
        CI(768, 639, 5.8, '#F4B942', cutG);
        CI(768, 639, 2.8, '#FFFFFF', cutG);

        // 2.5x Optical Magnified B2B Diagnostic Callout Ring on right of console (shows zoomed detail while handheld magnifier stays 100% true to human scale!)
        const zoomInsetG = G({ transform: 'translate(1355, 675)', opacity: '0' }, cutG);
        LN('M -565 -33 L -78 -2', '#5CE1E6', 2.4, zoomInsetG, { 'stroke-dasharray': '7 5', opacity: '0.85' });
        CI(0, 0, 72, '#0B1736', zoomInsetG, { stroke: '#15254E', 'stroke-width': '8', filter: 'url(#cardShadow)' });
        CI(0, 0, 66, 'none', zoomInsetG, { stroke: '#5CE1E6', 'stroke-width': '2.5' });
        PA('M -52 -24 C -18 -8 18 8 52 22 M -10 -4 C 12 18 28 34 42 46', 'none', zoomInsetG, {
          stroke: '#5CE1E6', 'stroke-width': '8.5', 'stroke-linecap': 'round'
        });
        CI(0, 0, 26, 'rgba(217,83,79,0.45)', zoomInsetG);
        CI(0, 0, 15, '#D9534F', zoomInsetG);
        CI(0, 0, 7.5, '#F4B942', zoomInsetG);
        CI(0, 0, 3.5, '#FFFFFF', zoomInsetG);
        addTagPill(zoomInsetG, 0, 94, 'Diagnosa Akar Masalah 2.5×', '#15254E', '#5CE1E6', { size: 12.5, h: 28, w: 204 });

        // Female Protagonist Rani standing planted on the diagnostic platform (x=666, y=782, 0.0px foot slip, natural -6/+6 knee bend!) holding proportional r=32 magnifying glass dead-center over (768, 639)
        const raka = drawCharacter(st.hero, 666, 782, 0.76, 'raka', 'holdMagnifier', 1);

        const loupeLbl = G({ transform: 'translate(1065, 424)', opacity: '0', 'data-qc-label-for': 'cutaway_09B' }, st.hero);
        addTagPill(loupeLbl, 0, 0, 'Uji Dugaan Penyebab', '#1F2855', '#5CE1E6', { size: 16, h: 40, w: 244 });

        return {
          st,
          update(t, lt) {
            // Smooth Camera Zoom-In (z = 1.00 -> 1.14 -> 1.22) + Rack-Focus DoF into the magnifying glass & B2B root-cause diagnostic node!
            const cam = evalCam([[0, 960, 535, 1.00], [1.65, 920, 552, 1.14], [3.90, 900, 560, 1.22]], lt);
            applyMultiplaneCam(st, cam);
            // Planted multi-phase diagnostic scan (0.0px foot slip, natural -6/+6 knee bend, locked right arm so r=32 lens centers dead-on (768, 639)!)
            const uScan = easeInOutCubic(clamp01(lt / 2.15));
            const nodDisc = lt > 2.15 ? Math.sin((lt - 2.15) * 7.2) * 3.8 : 0;
            animateCharBreath(raka, t, 0.4, {
              torsoRot: 8,
              hipDropY: 3,
              crouchThigh: -6,
              crouchShin: 6,
              lockRightArm: true,
              gazeX: lerp(0.65, 0.92, uScan),
              gazeY: lerp(0.28, 0.56, uScan),
              browMode: 'focus',
              headRot: lerp(4, 8, uScan) + nodDisc,
              armRRot: -22,
              foreRRot: 32
            });
            blockPulse.setAttribute('r', (19 + Math.sin(t * 7.5) * 4.5).toFixed(1));
            const blurAmt = Math.max(0, 2.5 * (1 - easeInOutCubic(clamp01(lt / 0.65))));
            cutG.style.filter = blurAmt > 0.05 ? `blur(${blurAmt.toFixed(2)}px)` : 'none';
            popEl(loupeLbl, 1065, 424, t, 197.95, { dur: 0.36, dy: 10 });
            popEl(zoomInsetG, 1355, 675, t, 198.45, { dur: 0.42, dy: 14 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 10A · 03:21.60–03:30.40 · Set C · Eye-Level -> Bird's-Eye Drone Crane-Out · 4 Pondasi Strategi B2B
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '10A', file: 's10a.jpg', start: 201.60, end: 210.40, peakT: 207.55,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_10A');
        padBg(st, '#EBF3F5', '#0E1C3D');
        // Non-Isometric 2.5D B2B Strategy Hall craning from Eye-Level (uDrone=0.12) to Bird's-Eye / Drone View (uDrone=0.92)
        // Shifted right/up via mapTransform so the foreground lower-left terrace is 100% clear for Rani & her B2B Strategy Desk!
        buildSetC(st, 'KB1', {
          uDrone: 0.12,
          noRaka: true,
          noNadia: true,
          noSignposts: true,
          noFenceLabel: true,
          mapTransform: 'translate(215, -54) scale(0.80)',
          plotStages: { penjaga: 0 }
        });

        // Foreground B2B Strategy Desk & Living Workbook: Rani summarizes & marks the 4 pillars with pen + stabilo before locking Modul #1 in 10B!
        const raniStationG = G({ 'data-qc-asset': 'rani_station_10A' }, st.hero);
        const fieldDeskG = G({ transform: 'translate(188, 838)' }, raniStationG);
        EL(0, 4, 145, 11, 'url(#tcFloorContact)', fieldDeskG);
        R(-115, -118, 16, 118, '#526885', 4, fieldDeskG);
        R(99, -118, 16, 118, '#526885', 4, fieldDeskG);
        R(-102, -110, 204, 48, '#182B52', 8, fieldDeskG);
        R(-132, -126, 264, 18, '#C98A55', 7, fieldDeskG);
        drawMotifMug(fieldDeskG, -92, -126, 0.88, 'warmSteam', 201.60);
        const wbG = G({ transform: 'translate(22, -178)' }, fieldDeskG);
        R(-74, -50, 148, 98, '#FDFEFE', 10, wbG, { filter: 'url(#propRimShadow)' });
        R(-74, -50, 148, 20, '#057A7C', 8, wbG);
        const wbStabBars = [
          { ry: -18, col: '#5CE1E6', t0: 203.40 },
          { ry: -2,  col: '#7BC67E', t0: 204.85 },
          { ry: 14,  col: '#F4B942', t0: 207.05 },
          { ry: 30,  col: '#5CE1E6', t0: 208.25 }
        ].map((wb) => {
          R(-56, wb.ry - 4, 112, 8, '#DDE7F2', 3, wbG);
          CI(-46, wb.ry, 3, wb.col, wbG);
          return { wb, bar: R(-36, wb.ry - 3.5, 0, 7, wb.col, 3, wbG, { transform: 'skewX(-6)' }) };
        });

        const rani10A = drawCharacter(raniStationG, 358, 838, 0.48, 'raka', 'presentLeft', -1);
        if (rani10A.parts && rani10A.parts.armL && rani10A.parts.armL.hg) {
          const pen10A = G({ transform: 'translate(6, 14) rotate(-36)' }, rani10A.parts.armL.hg);
          R(-3, -20, 6, 30, '#1F2855', 3, pen10A);
          R(-3, 4, 6, 7, '#F4B942', 2, pen10A);
        }

        const summaryCards = [
          { x: 195,  y: 230, t0: 203.40, ic: 'map',         acc: '#5CE1E6', lbl: 'Pemetaan Pihak' },
          { x: 1725, y: 230, t0: 204.85, ic: 'heart_meter', acc: '#7BC67E', lbl: 'Bukti Perilaku' },
          { x: 195,  y: 475, t0: 207.05, ic: 'target',      acc: '#F4B942', lbl: 'Tujuan Jelas' },
          { x: 1725, y: 475, t0: 208.25, ic: 'shield',      acc: '#5CE1E6', lbl: 'Catat Etis' }
        ].map((sc) => {
          const g = G({ transform: `translate(${sc.x},${sc.y})`, opacity: '0', 'data-qc-asset': `sum_${sc.lbl}` }, st.ui);
          drawIconCard(g, 0, 0, 214, 146, sc.ic, sc.lbl, { bg: '#15254E', accent: sc.acc, size: 15 });
          // Skewed stabilo underline bar sweeping across bottom of card as each pillar is checked off
          const stabBar = R(-80, 44, 0, 7, sc.acc, 3.5, g, { transform: 'skewX(-6)' });
          return { sc, g, stabBar };
        });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 46, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Empat Pondasi Rencana: Pemetaan Pihak, Bukti, Tujuan, dan Etika',
          titleSize: 26,
          highlights: ['Empat', 'Pondasi', 'Pihak,', 'Bukti,', 'Tujuan,', 'Etika'],
          tIn: 0.20,
          tOut: 8.30
        }, 201.60);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Eye-Level Focus on Rani Marking Strategy Workbook -> Smooth Bird's-Eye / Drone View Crane-Out
            const cam = evalCam([
              [0.00, 905, 535, 1.08, 0.12],
              [4.20, 945, 515, 1.02, 0.58],
              [7.20, 960, 505, 0.96, 0.92],
              [8.80, 960, 505, 0.96, 0.92]
            ], lt);
            applyMultiplaneCam(st, cam);
            const curDrone = cam.drone !== undefined ? cam.drone : 0.5;
            const writeBeat = Math.sin(lt * 6.5) * 9;
            animateCharBreath(rani10A, t, 0.35, {
              uDrone: curDrone * 0.65,
              gazeX: -0.78,
              gazeY: 0.38,
              browMode: 'happy',
              armLRot: 58 + writeBeat * 0.4,
              foreLRot: 24 + writeBeat
            });
            wbStabBars.forEach(({ wb, bar }) => {
              const uWb = easeInOutCubic(clamp01((t - wb.t0) / 0.38));
              bar.setAttribute('width', (88 * uWb).toFixed(1));
            });
            summaryCards.forEach(({ sc, g, stabBar }) => {
              popEl(g, sc.x, sc.y, t, sc.t0, { dur: 0.42, dy: 16 });
              const uStab = easeInOutCubic(clamp01((t - (sc.t0 + 0.22)) / 0.44));
              stabBar.setAttribute('width', (160 * uStab).toFixed(1));
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 10B · 03:30.40–03:35.55 · Set A · A5 Insert Peta Strategi Akun · Kunci Modul #1
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '10B', file: 's10b.jpg', start: 210.40, end: 215.55, peakT: 213.45,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_10B');
        // Set A Cool Mist Daylight Upper Wall & Deep Navy Wainscoting Backdrop (grounds Rani & Peta Strategi Akun in Set A!)
        R(-400, -300, 2720, 860, '#EBF3F5', 0, st.bgFar);
        R(-400, -300, 2720, 860, 'url(#tcBlueprintPat)', 0, st.bgFar, { opacity: '0.32' });
        R(-400, 550, 2720, 230, '#15254E', 0, st.bgFar);
        R(-400, 546, 2720, 8, '#057A7C', 0, st.bgFar);
        R(-400, 775, 2720, 16, '#0E1C3D', 0, st.bgFar);
        R(-400, 791, 2720, 560, '#102042', 0, st.bgFar);
        // Architectural B2B Studio Telemetry Totem on far right to balance frame
        T.drawPlantPot(st.bgMid, 1685, 792, 0.95);
        applySeasonLighting(st, 'KB1', { floorY: 795 });

        // Close-up Peta Strategi Akun centered-right cleanly (x=1040, w=840 -> left edge 620, right edge 1460)
        const pmG = drawPapanMusim(st.hero, 1040, 462, 840, 550, 0, { title: 'Peta Strategi Akun · 9 Modul' });
        const slot1Num = Array.from(pmG.querySelectorAll('text')).find((el) => el.textContent === '1');

        const card1G = G({ transform: 'translate(960, 140)', opacity: '0', 'data-qc-asset': 'card1_10B', 'data-wbw-managed': '1' }, st.hero);
        R(-118, -72, 236, 144, '#FDFEFE', 10, card1G, { filter: 'url(#cardShadow)' });
        R(-118, -72, 236, 36, '#057A7C', 9, card1G);
        R(-118, -48, 236, 12, '#057A7C', 0, card1G);
        TX(0, -48, 'KB1 · V1', 15, '#FFFFFF', card1G, { weight: 600 });
        TX(0, 6, 'Rencana Interaksi', 15.5, '#1F2855', card1G, { weight: 600 });
        R(-80, 26, 160, 8, '#5CE1E6', 4, card1G);
        CI(0, -72, 9, '#F4B942', card1G);

        // Full/Medium-Shot Female Protagonist Rani standing beside Peta Strategi Akun in Set A locking & presenting Modul #1 with her connected right arm
        const rani10B = drawCharacter(st.hero, 385, 808, 0.72, 'raka', 'pointR', 1);
        rani10B.place.setAttribute('data-qc-asset', 'rani_10B');

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Establish Peta Strategi Akun -> Smooth drift as Rani locks Modul #1 into Slot 1
            const cam = evalCam([
              [0.00, 905, 480, 0.98],
              [2.95, 930, 462, 1.08],
              [5.15, 940, 465, 1.06]
            ], lt);
            applyMultiplaneCam(st, cam);
            const uArc = easeInOutCubic(clamp01((t - 210.85) / 1.45));
            const cx = lerp(705, 780, uArc);
            const cy = lerp(420, 324, uArc) - Math.sin(uArc * Math.PI) * 38;
            card1G.setAttribute('opacity', easeInOutCubic(clamp01((t - 210.72) / 0.35)).toFixed(3));
            card1G.setAttribute('transform', `translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${lerp(1.06, 1.0, uArc).toFixed(3)})`);
            if (T.animateWbwTree) T.animateWbwTree(card1G, t - 210.72, 0.14, 0.16);
            if (slot1Num) slot1Num.setAttribute('opacity', uArc > 0.62 ? '0' : '1');

            // Rani walks in cleanly from x=365 to x=418 (0.0px foot-sliding, >=105px clear of Modul #1 at all frames!)
            const uPin = Math.sin(clamp01((t - 211.10) / 1.90) * Math.PI);
            animateCharWalk(rani10B, t, 365, 418, 808, 210.45, 1.05, 0.3, {
              torsoRot: uPin * 5.5,
              gazeX: 0.88,
              gazeY: lerp(-0.22, -0.42, uArc),
              browMode: 'happy',
              headRot: lerp(-2, -6, uArc),
              armRRot: lerp(-58, -86, uArc) - uPin * 14,
              foreRRot: lerp(-14, -24, uArc)
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 10C · 03:35.55–03:37.57 · Set A · A1 Medium · Rani Tersenyum Tenang
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '10C', file: 's10c.jpg', start: 215.55, end: 217.57, peakT: 216.95,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_10C');
        padBg(st, '#EBF3F5', '#102042');
        // Sit Rani properly BEHIND her desk inside Set A (0% chair/arms overlapping front desk apron!)
        const setA = buildSetA(st, 'KB1', { papanFilled: 1, rakaPose: 'seated', rakaFacing: 1 });
        const raka = setA.raka;
        // Completed B2B Strategy Dossier on Rani's desk
        const nbDoneG = G({ transform: 'translate(684, 658)' }, st.hero);
        PA('M -28 0 L -22 -14 L 4 -14 L 6 0 Z', '#FDFEFE', nbDoneG);
        PA('M 4 -14 L 30 -14 L 34 0 L 6 0 Z', '#E6F2FA', nbDoneG);
        R(-18, -10, 16, 3, '#5CE1E6', 1.5, nbDoneG);
        R(8, -10, 16, 3, '#2EB3C0', 1.5, nbDoneG);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Gentle MCU focus (z = 1.16 -> 1.10) before 10D pulls back to Wide z = 1.00
            const cam = evalCam([[0, 825, 535, 1.16], [2.02, 845, 530, 1.10]], lt);
            applyMultiplaneCam(st, cam);
            const uTurn = easeInOutCubic(clamp01(lt / 1.15));
            animateCharBreath(raka, t, 0.2, {
              gazeX: lerp(-0.68, 0.25, uTurn),
              gazeY: lerp(-0.15, 0.08, uTurn),
              browMode: 'happy',
              headRot: lerp(-4, 3, uTurn),
              armRRot: lerp(12, -28, uTurn),
              foreRRot: lerp(-70, -48, uTurn)
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 10D · 03:37.57–03:41.07 · Set A · A1→A4 Pull-Back · Outro Lambaian + Cliffhanger
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '10D', file: 's10d.jpg', start: 217.57, end: 221.07, peakT: 220.25,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_10D');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 1, noRaka: true });
        const raka = drawCharacter(st.hero, 435, 788, 0.72, 'raka', 'wave', 'front');

        // Clean "Sampai Jumpa!" capsule (0% stroke, 0% summary list!)
        const byePill = G({ transform: 'translate(1190, 310)', opacity: '0' }, st.ui);
        addTagPill(byePill, 0, 0, 'Sampai Jumpa!', '#1F2855', '#F4B942', { size: 22, h: 56, w: 244 });

        // Cliffhanger final 1.27s: Phone pulses red at (735, 650) in st.hero with badge cleanly high above Rani's waving hand & left of monitor!
        const cliffG = G({ transform: 'translate(735, 650)', opacity: '0' }, st.hero);
        CI(0, 0, 34, 'rgba(217,83,79,0.38)', cliffG);
        LN('M -38 -190 L -2 -16', '#D9534F', 2.6, cliffG, { 'stroke-dasharray': '5 4' });
        addTagPill(cliffG, -52, -214, 'Bu Wulan · Pengadaan', '#D9534F', '#FFFFFF', { size: 13.5, h: 34, w: 214, dotColor: '#F4B942' });

        return {
          st,
          update(t, lt) {
            const cam = evalCam([[0, 865, 530, 1.10], [3.50, 960, 540, 1.00]], lt);
            applyMultiplaneCam(st, cam);
            animateCharWave(raka, t);
            // When cliffhanger call from Bu Wulan arrives at 219.80s, Rani turns her 2.5D head curiously toward the buzzing phone on her desk!
            const uCliff = easeInOutCubic(clamp01((t - 219.75) / 0.45));
            if (uCliff > 0.01) {
              animateCharBreath(raka, t, 0.3, {
                gazeX: lerp(0.0, 0.92, uCliff),
                gazeY: lerp(0.0, 0.35, uCliff),
                browMode: 'question',
                headRot: lerp(0, 6.5, uCliff)
              });
            }
            popEl(byePill, 1190, 310, t, 217.72, { dur: 0.45, dy: 16 });
            popEl(cliffG, 735, 650, t, 219.80, { dur: 0.30, dy: 10 });
          }
        };
      }
    });
  }

  global.TC032_LU1_REGISTER_P2 = registerPart2;
})(typeof window !== 'undefined' ? window : globalThis);
