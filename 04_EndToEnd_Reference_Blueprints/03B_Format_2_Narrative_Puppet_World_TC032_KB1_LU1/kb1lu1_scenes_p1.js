/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 — SCENE BUILDERS PART 1 (01A .. 05D = 18 SHOTS)
   Uses TC032 reusable kit + TC032_LU1 deterministic animation helpers.
   Retimed 1:1 to Female 165 WPM Voice Over (0.00s .. 99.45s).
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
    drawAppleKeynoteText, wordLt, fxSteamWisps,
    buildSetA, buildSetB, buildSetC,
    drawCharacter,
    drawMeteranPlant, drawMeteranHubungan, drawPapanMusim,
    drawKartuSatuHalaman, drawKalenderMusimBumper,
    addTagPill, applySeasonLighting
  } = T;

  const {
    evalCam, applyMultiplaneCam,
    popEl, fadeEl, drawStrokeProg,
    animateCharBreath, animateCharWalk,
    drawOtsRaka, drawTopDownRakaIK, updateTopDownRakaIK,
    createOtsReachArmIK, updateOtsReachArmIK, drawKebunMeadow,
    drawShotIcon, drawIconCard
  } = H;

  function padBg(st, topCol = '#EBF3F5', botCol = '#102042') {
    R(-900, -500, 3800, 1400, topCol, 0, st.bgFar);
    R(-900, 620, 3800, 1400, botCol, 0, st.bgFar);
  }

  function registerPart1(SCENES) {
    // ------------------------------------------------------------------------
    // 01A · 00:00.00–00:03.50 · Set A · A4 Wide · Intro Bumper & Raka Masuk
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '01A', file: 's01a.jpg', start: 0.00, end: 3.50, peakT: 3.05,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_01A');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true });
        // Dynamic 2-Way Rack-Focus: Sharp foreground Rani -> Racks focus to Studio Strategi Akun & Peta Strategi Akun
        const rack01A = createRackFocusPair(st, 'rf_01A', 0.0, 4.5);
        const rakaWalk = drawCharacter(st.hero, 260, 788, 0.72, 'raka', 'walk', 'side');
        if (rack01A) {
          rakaWalk.root.setAttribute('filter', rack01A.fgFilterUrl);
          st.bgFar.setAttribute('filter', rack01A.bgFilterUrl);
          st.bgMid.setAttribute('filter', rack01A.bgFilterUrl);
        }
        const bumperG = G({ transform: 'translate(1240, 290)' }, st.ui);
        drawKalenderMusimBumper(bumperG, 0, 0, 'Minggu ke-2', 'Fase Pemetaan', { w: 460, h: 174 });
        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Establish Wide -> Smooth drift with Rani to her executive workstation
            const cam = evalCam([
              [0.00, 960, 540, 0.98],
              [1.85, 940, 536, 1.04],
              [3.50, 922, 534, 1.08]
            ], lt);
            if (rack01A) {
              const uRack = easeInOutCubic(clamp01((lt - 0.35) / 1.05));
              rack01A.setRack(0.0, lerp(4.5, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);
            // Multi-phase physical acting: walk in -> pause at desk -> glance at Peta Strategi Akun & raise hand thoughtfully
            const uPause = easeInOutCubic(clamp01((lt - 2.10) / 0.65));
            animateCharWalk(rakaWalk, t, 260, 540, 788, 0.25, 2.05, 0.0, {
              headRot: lerp(0, -6.5, uPause),
              nearArmRot: lerp(18, -46, uPause),
              nearForeRot: lerp(-12, -58, uPause)
            });
            popEl(bumperG, 1240, 290, lt, 0.00, { dur: 0.45, dy: -22, tExit: 2.30, wbwStagger: 0.06 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 02A · 00:03.50–00:08.20 · Set A · A3 Top-Down 90° · Kalender Penuh
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '02A', file: 's02a.jpg', start: 3.50, end: 8.20, peakT: 7.75,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_02A');
        // Modern Daylight B2B Studio Floor Perimeter + Sleek Walnut & Deep Navy Executive Workstation Top-Down Surface
        R(-400, -300, 2720, 1680, '#102042', 0, st.bgFar);
        R(-400, -300, 2720, 220, '#EBF3F5', 0, st.bgFar);
        R(-400, -90, 2720, 18, '#057A7C', 0, st.bgFar);
        R(-140, 36, 2200, 990, '#15254E', 34, st.bgFar, { filter: 'url(#cardShadow)' });
        R(-108, 64, 2136, 934, '#A66E40', 24, st.bgFar);
        R(-92, 80, 2104, 902, 'none', 20, st.bgFar, { stroke: '#2EB3C0', 'stroke-width': '2.5', opacity: '0.45' });
        for (let y = 140; y < 960; y += 96) {
          R(-92, y, 2104, 2.5, '#8E5B30', 0, st.bgFar, { opacity: '0.32' });
        }
        PA('M 1200 -200 L 2200 -200 L 1600 1200 L 600 1200 Z', 'url(#tcBeamMorning)', st.lighting, { opacity: '0.42' });

        EL(305, 215, 220, 145, 'url(#dirWarmPool)', st.bgMid, { opacity: '0.72' });
        R(160, 110, 290, 210, '#0E1A38', 18, st.bgMid);
        R(180, 130, 250, 170, '#15254E', 12, st.bgMid);
        R(196, 148, 218, 18, '#057A7C', 5, st.bgMid);
        R(196, 178, 140, 10, '#5CE1E6', 4, st.bgMid);
        R(196, 198, 180, 10, '#2796A3', 4, st.bgMid);
        // Fountain pen & stabilo highlighter resting beside top-left B2B tablet
        R(478, 148, 12, 138, '#1F2855', 6, st.bgMid, { transform: 'rotate(14 484 217)' });
        R(478, 182, 12, 10, '#F4B942', 2, st.bgMid, { transform: 'rotate(14 484 217)' });
        // Porcelain saucer + steaming morning coffee mug
        CI(1586, 238, 70, 'rgba(20, 10, 4, 0.26)', st.bgMid);
        CI(1580, 230, 66, '#FAF5EC', st.bgMid);
        CI(1580, 230, 52, 'none', st.bgMid, { stroke: '#D3E2EE', 'stroke-width': '2.2' });
        R(1615, 216, 26, 28, '#057A7C', 8, st.bgMid);
        CI(1580, 230, 45, '#057A7C', st.bgMid);
        CI(1580, 230, 34, '#4A2C1D', st.bgMid);
        fxSteamWisps(st.bgMid, 1580, 218, 3.50, 9.0, 'rgba(255,250,235,0.75)', 0.95);

        const calG = G({
          transform: 'translate(960, 412)',
          'data-qc-asset': 'cal_02A',
          'data-qc-container': 'cal_02A',
          'data-qc-pad-min': '40'
        }, st.hero);
        R(-400, -190, 800, 380, '#1F2855', 22, calG, { filter: 'url(#cardShadow)' });
        R(-382, -172, 764, 344, '#FDFEFE', 14, calG);
        R(-382, -172, 764, 54, '#057A7C', 14, calG);
        R(-382, -140, 764, 22, '#057A7C', 0, calG);
        TX(0, -138, 'Kalender Kerja · Minggu ke-2', 20, '#FDFEFE', calG, { weight: 600 });
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 4; c++) {
            R(-352 + c * 179, -98 + r * 128, 164, 114, '#EEF5FA', 10, calG);
          }
        }

        const stickies = [
          { x: 755,  y: 386, col: '#F4B942', txt: 'Rapat',     t0: 5.45, rot: -2 },
          { x: 1165, y: 386, col: '#5CE1E6', txt: 'Telepon',   t0: 6.32, rot: 2 },
          { x: 960,  y: 512, col: '#7BC67E', txt: 'Follow Up', t0: 7.02, rot: -1.5 }
        ].map((sn) => {
          const g = G({
            transform: `translate(${sn.x},${sn.y})`, opacity: '0',
            'data-qc-asset': `sticky_${sn.txt}`, 'data-qc-child': 'cal_02A'
          }, st.hero);
          const inG = G({ transform: `rotate(${sn.rot})` }, g);
          R(-66, -46, 132, 92, sn.col, 8, inG, { filter: 'url(#propRimShadow)' });
          R(-66, -46, 132, 16, 'rgba(14,19,41,0.12)', 4, inG);
          TX(0, -2, sn.txt, 16.5, '#0E1329', inG, { weight: 600 });
          return { sn, g };
        });

        const rakaIK = drawTopDownRakaIK(st.hero, { L1: 98, L2: 90, shDx: 66, shDy: -10, bendSign: 1 });
        const heldNote = G({ transform: 'translate(42, -2) rotate(90)' }, rakaIK.propFrontG);
        const heldBg = R(-48, -36, 96, 72, '#F4B942', 7, heldNote, { filter: 'url(#propRimShadow)' });
        R(-48, -36, 96, 13, 'rgba(14,19,41,0.14)', 3, heldNote);
        const heldTxt = TX(0, -3, 'Rapat', 14, '#0E1329', heldNote, { weight: 600 });
        R(-22, 22, 18, 9, '#FDFEFE', 4.5, heldNote);

        // Smooth organic overhead arm reach trajectory (L1=98, L2=90, Rani stays below calendar board at by >= 704 -> 0% body overlap!)
        const IK_KEYS = [
          [3.50, 760,  890, 825, 755,  0],
          [4.45, 725,  728, 768, 568, -5],
          [5.28, 695,  704, 755, 535, -5],
          [5.45, 695,  704, 755, 532, -5],
          [5.60, 702,  710, 758, 542, -5],
          [5.90, 885,  732, 955, 565,  0],
          [6.20, 1095, 704, 1165, 535, 4],
          [6.32, 1095, 704, 1165, 532, 4],
          [6.45, 1090, 710, 1165, 542, 4],
          [6.70, 960,  736, 1025, 575, 1],
          [6.92, 895,  736, 960, 575, -3],
          [7.02, 895,  734, 960, 572, -3],
          [7.15, 898,  740, 965, 582, -3],
          [7.75, 905,  754, 995, 602, -5],
          [8.20, 908,  758, 1000, 606, -5]
        ];
        function evalIKKeys(t) {
          if (t <= IK_KEYS[0][0]) return IK_KEYS[0];
          const last = IK_KEYS[IK_KEYS.length - 1];
          if (t >= last[0]) return last;
          for (let i = 0; i < IK_KEYS.length - 1; i++) {
            const a = IK_KEYS[i], b = IK_KEYS[i + 1];
            if (t >= a[0] && t <= b[0]) {
              const u = easeInOutCubic((t - a[0]) / Math.max(0.01, b[0] - a[0]));
              return [
                t, lerp(a[1], b[1], u), lerp(a[2], b[2], u),
                lerp(a[3], b[3], u), lerp(a[4], b[4], u), lerp(a[5], b[5], u)
              ];
            }
          }
          return last;
        }

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Top-Down 90° Establish -> Smooth focus on 2-Bone IK hand placing Rapat -> Telepon -> Follow Up
            const cam = evalCam([
              [0.00, 960, 530, 0.98],
              [1.95, 945, 515, 1.06],
              [2.85, 975, 515, 1.06],
              [3.75, 960, 518, 1.06],
              [4.70, 960, 515, 1.02]
            ], lt);
            applyMultiplaneCam(st, cam);
            const [, bx, by, wx, wy, bDeg] = evalIKKeys(t);
            updateTopDownRakaIK(rakaIK, bx, by, wx, wy, { bodyDeg: bDeg, handWorldDeg: -102, lockBodyPos: true });

            let activeHold = null;
            if (t < 5.45) activeHold = { col: '#F4B942', txt: 'Rapat' };
            else if (t >= 5.82 && t < 6.32) activeHold = { col: '#5CE1E6', txt: 'Telepon' };
            else if (t >= 6.65 && t < 7.02) activeHold = { col: '#7BC67E', txt: 'Follow Up' };
            if (activeHold) {
              heldNote.setAttribute('opacity', '1');
              heldBg.setAttribute('fill', activeHold.col);
              heldTxt.textContent = activeHold.txt;
            } else {
              heldNote.setAttribute('opacity', '0');
            }

            stickies.forEach(({ sn, g }) => {
              if (t < sn.t0) {
                g.setAttribute('opacity', '0');
              } else {
                const settle = easeInOutCubic(clamp01((t - sn.t0) / 0.14));
                const dy = (1 - settle) * 3;
                g.setAttribute('opacity', '1');
                g.setAttribute('transform', `translate(${sn.x},${(sn.y + dy).toFixed(1)})`);
              }
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 02B · 00:08.20–00:13.25 · Set A · A5 MCU Rani & Ponsel · Darma Tanpa Balasan (L-Cut + J-Cut)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '02B', file: 's02b.jpg', start: 8.20, end: 13.25, peakT: 12.15,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_02B');
        padBg(st, '#EBF3F5', '#102042');
        const setA = buildSetA(st, 'KB1', {
          papanFilled: 0,
          rakaPose: 'seated',
          rakaFacing: 1,
          rakaOpts: { mood: 'worried' }
        });
        const raka = setA.raka;
        // Attach scaled smartphone in Rani's right hand as she checks Pak Darma's chat
        if (raka && raka.parts && raka.parts.armR && raka.parts.armR.hg) {
          const hPhone = G({ transform: 'translate(2, -8) rotate(-14)' }, raka.parts.armR.hg);
          R(-8, -22, 16, 30, '#0E1329', 4, hPhone);
          R(-6, -19, 12, 22, '#5CE1E6', 2.5, hPhone);
        }

        // Dynamic 2-Way Rack-Focus: Starts focused on Rani at desk -> Racks focus to zoomed Pak Darma Chat Screen
        const rack02B = createRackFocusPair(st, 'rf_02B', 0.0, 3.2);
        if (rack02B) {
          st.bgFar.setAttribute('filter', 'url(#dofMid)');
          if (raka && raka.place) raka.place.setAttribute('filter', rack02B.fgFilterUrl);
        }

        const phoneG = G({ transform: 'translate(1245, 455)', 'data-qc-asset': 'phone_02B' }, st.hero);
        if (rack02B) phoneG.setAttribute('filter', rack02B.bgFilterUrl);
        EL(0, 295, 205, 22, 'rgba(9,14,34,0.38)', phoneG);
        R(-170, -280, 340, 560, '#0E1329', 34, phoneG, { filter: 'url(#cardShadow)' });
        R(-154, -262, 308, 524, '#13244A', 24, phoneG);
        R(-154, -262, 308, 72, '#1F2855', 22, phoneG);
        R(-154, -210, 308, 20, '#1F2855', 0, phoneG);
        CI(-105, -226, 20, '#163368', phoneG);
        TX(-105, -219, 'PD', 13, '#F4B942', phoneG, { weight: 600 });
        TXS(-72, -230, 'Pak Darma', 16, '#FDFEFE', phoneG, { weight: 600 });
        TXS(-72, -211, 'Kepala Ops Mitra', 11.5, '#8FA4BC', phoneG, { weight: 500 });

        const msg1 = G({ opacity: '0' }, phoneG);
        R(-102, -148, 232, 82, '#057A7C', 16, msg1);
        TXS(-84, -116, 'Selamat pagi Pak,', 13.5, '#FDFEFE', msg1, { weight: 500 });
        TXS(-84, -95, 'Mohon waktu diskusi.', 13.5, '#E6F2FA', msg1, { weight: 500 });
        TX(92, -74, '✓✓ Terkirim', 10.5, '#CFE3EE', msg1, { anchor: 'end', weight: 600 });

        const noReplyTag = G({ transform: 'translate(0, 62)', opacity: '0' }, phoneG);
        R(-114, -24, 228, 48, '#1E2D52', 24, noReplyTag);
        TX(0, 5, 'Belum Ada Balasan', 14.5, '#8FA4BC', noReplyTag, { weight: 600 });
        const cursor = R(-122, 172, 4, 22, '#5CE1E6', 2, phoneG);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046) + 2-Way Rack-Focus to Pak Darma Chat Screen
            const cam = evalCam([
              [0.00, 935, 530, 1.02],
              [1.45, 960, 518, 1.08],
              [3.60, 975, 512, 1.08],
              [5.05, 955, 518, 1.04]
            ], lt);
            if (rack02B) {
              const uRack = easeInOutCubic(clamp01(lt / 0.85));
              rack02B.setRack(lerp(0.0, 1.2, uRack), lerp(3.2, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);
            // Multi-Phase Character Acting: Rani raises phone, checks screen anxiously, then sighs/tilts head
            const uSigh = easeInOutCubic(clamp01((t - 10.40) / 0.90));
            animateCharBreath(raka, t, 0.25, {
              gazeX: lerp(0.65, 0.88, uSigh),
              gazeY: lerp(0.18, 0.42, uSigh),
              browMode: 'ponder',
              headRot: lerp(2, 7.5, uSigh),
              torsoDy: uSigh * 3.5,
              armRRot: lerp(-38, -26, uSigh),
              foreRRot: lerp(-82, -68, uSigh)
            });
            popEl(msg1, 0, 0, t, 8.48, { dur: 0.36, dy: 14 });
            popEl(noReplyTag, 0, 62, t, 10.35, { dur: 0.36, dy: 14 });
            cursor.setAttribute('opacity', Math.sin(lt * 5.0) > 0 ? '0.9' : '0.15');
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 02C · 00:13.25–00:16.55 · Set A · A1 Medium · Joko Menelepon Tiap Hari
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '02C', file: 's02c.jpg', start: 13.25, end: 16.55, peakT: 15.80,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_02C');
        padBg(st, '#EBF3F5', '#102042');
        const setA = buildSetA(st, 'KB1', {
          papanFilled: 0,
          rakaPose: 'seated',
          rakaFacing: 1,
          rakaOpts: { mood: 'worried' }
        });
        const raka = setA.raka;
        // Dynamic 2-Way Rack-Focus: Softly blurs distant room walls/window while keeping vibrating phone, 3 badges & Rani razor sharp
        const rack02C = createRackFocusPair(st, 'rf_02C', 0.0, 2.6);
        if (rack02C) {
          st.bgFar.setAttribute('filter', rack02C.bgFilterUrl);
          st.bgMid.setAttribute('filter', rack02C.bgFilterUrl);
        }

        const nbDeskG = G({ transform: 'translate(684, 658)' }, st.hero);
        PA('M -28 0 L -22 -14 L 4 -14 L 6 0 Z', '#FDFEFE', nbDeskG);
        PA('M 4 -14 L 30 -14 L 34 0 L 6 0 Z', '#E6F2FA', nbDeskG);
        R(-18, -10, 16, 2.5, '#057A7C', 1, nbDeskG);
        R(8, -10, 16, 2.5, '#2796A3', 1, nbDeskG);
        R(32, -12, 4, 15, '#1F2855', 2, nbDeskG, { transform: 'rotate(24 34 -5)' });

        const ringG = G({ transform: 'translate(735, 650)' }, st.hero);
        const r1 = CI(0, 0, 26, 'none', ringG, { stroke: '#F28C28', 'stroke-width': '3', opacity: '0' });
        const r2 = CI(0, 0, 42, 'none', ringG, { stroke: '#F4B942', 'stroke-width': '2.5', opacity: '0' });

        const alertArc = PA('M 748 638 Q 885 505 948 450', 'none', st.hero, {
          stroke: '#F28C28', 'stroke-width': '2.6', 'stroke-dasharray': '7 6', opacity: '0'
        });

        const badges = [
          { y: 446, t0: 13.30, txt: 'Joko +1' },
          { y: 388, t0: 13.95, txt: 'Telepon Masuk' },
          { y: 330, t0: 14.55, txt: 'Setiap Hari' }
        ].map((b) => {
          const g = G({ transform: `translate(1040, ${b.y})`, opacity: '0' }, st.hero);
          R(-92, -21, 184, 42, '#F28C28', 21, g, { filter: 'url(#propRimShadow)' });
          CI(-68, 0, 8, '#FDFEFE', g);
          TX(10, 5.5, b.txt, 14, '#0E1329', g, { weight: 600 });
          return { b, g };
        });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Connected from 02B -> gentle drift on vibrating phone & 3 cascading Joko badges
            const cam = evalCam([
              [0.00, 885, 530, 1.04],
              [1.45, 870, 518, 1.08],
              [2.65, 850, 522, 1.08],
              [3.30, 855, 524, 1.06]
            ], lt);
            if (rack02C) {
              const uRack = easeInOutCubic(clamp01(lt / 0.75));
              rack02C.setRack(0.0, lerp(0.8, 2.8, uRack));
            }
            applyMultiplaneCam(st, cam);
            const uP2 = easeInOutCubic(clamp01((lt - 0.85) / 0.65));
            const uP3 = easeInOutCubic(clamp01((lt - 2.05) / 0.60));
            const gazeX = lerp(-0.70, 0.88, uP2) - uP3 * 0.25;
            const gazeY = lerp(-0.22, 0.42, uP2) + uP3 * 0.15;
            const armRRot = lerp(12, -34, uP2) * (1 - uP3) + 16 * uP3;
            const foreRRot = lerp(-70, -108, uP2) * (1 - uP3) + (-66) * uP3;
            const armLRot = lerp(-38, -24, uP2);
            const foreLRot = lerp(-34, -46, uP2);
            animateCharBreath(raka, t, 0.4, {
              gazeX,
              gazeY,
              browMode: uP3 > 0.5 ? 'focus' : (uP2 > 0.4 ? 'ponder' : 'question'),
              headRot: lerp(-4, 5, uP2) + uP3 * 3.5,
              armLRot,
              foreLRot,
              armRRot,
              foreRRot
            });
            badges.forEach(({ b, g }) => popEl(g, 1040, b.y, t, b.t0, { dur: 0.30, dy: 12 }));
            fadeEl(alertArc, t, 13.30, 0.30);
            const vib = Math.sin(t * 28) * 0.5 + 0.5;
            r1.setAttribute('opacity', (0.75 * vib).toFixed(2));
            r2.setAttribute('opacity', (0.55 * (1 - vib)).toFixed(2));
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 02D · 00:16.55–00:22.12 · Set A · A2 OTS Raka → Lembar Rencana (3-Beat Progressive Blueprint Board)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '02D', file: 's02d.jpg', start: 16.55, end: 22.12, peakT: 21.15,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_02D');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });

        const rack02D = createRackFocusPair(st, 'rf_02D', 0.0, 3.8);

        const deskSurf = G({ transform: 'translate(1100, 680)', 'data-qc-bleed': '1' }, st.hero);
        R(-500, 16, 1000, 340, '#16274C', 14, deskSurf);
        R(-520, 0, 1040, 44, '#C98A55', 14, deskSurf, { filter: 'url(#cardShadow)' });
        R(-520, 0, 1040, 12, '#E0A472', 6, deskSurf);
        R(-440, 18, 620, 16, '#1B315C', 6, deskSurf);
        R(325, -30, 32, 34, '#526B87', 4, deskSurf);
        R(295, -6, 92, 10, '#6E87A4', 5, deskSurf);
        R(210, -252, 268, 224, '#0E1329', 16, deskSurf, { filter: 'url(#propRimShadow)' });
        R(224, -238, 240, 196, '#132C5E', 10, deskSurf);
        R(238, -224, 212, 24, '#057A7C', 6, deskSurf);
        R(238, -186, 94, 124, '#1B3F7D', 8, deskSurf);
        CI(285, -124, 24, '#7BC67E', deskSurf);
        R(348, -184, 102, 16, '#5CE1E6', 5, deskSurf);
        R(348, -154, 82, 14, '#F4B942', 5, deskSurf);
        R(348, -124, 96, 14, '#7BC67E', 5, deskSurf);
        R(348, -94, 70, 14, '#2796A3', 5, deskSurf);
        R(-455, -26, 110, 26, '#1F2855', 6, deskSurf);
        R(-445, -24, 90, 8, '#5CE1E6', 3, deskSurf);
        R(145, -42, 34, 42, '#F4B942', 8, deskSurf);
        R(174, -32, 12, 22, '#F4B942', 5, deskSurf);
        fxSteamWisps(deskSurf, 162, -45, 16.55, 23.0, 'rgba(253,254,254,0.68)', 0.82);

        const sheetG = G({ transform: 'translate(900, 515)', opacity: '0', 'data-qc-asset': 'paper_02D' }, st.hero);
        R(-230, -152, 460, 304, '#FDFEFE', 18, sheetG, { filter: 'url(#cardShadow)' });
        R(-230, -152, 460, 52, '#057A7C', 18, sheetG);
        R(-230, -122, 460, 22, '#057A7C', 0, sheetG);
        CI(-192, -126, 7.5, '#F4B942', sheetG);
        TX(0, -119, 'Rencana Interaksi Terarah', 18, '#FDFEFE', sheetG, { weight: 600 });

        // 3-Beat Progressive Blueprint Slots inside Rencana Interaksi board (F1: 3 Slot Bays -> F2: Stabilo Sweep 1&2 -> F3: Stabilo 3 & Ready Checkmarks!)
        const slotSpecs = [
          { y: -56, col: '#057A7C', stabCol: 'rgba(92,225,230,0.38)', tStab: 18.25, tChk: 18.85, wBar: 248 },
          { y:   8, col: '#2796A3', stabCol: 'rgba(244,185,66,0.38)', tStab: 19.10, tChk: 19.65, wBar: 224 },
          { y:  72, col: '#7BC67E', stabCol: 'rgba(123,198,126,0.40)', tStab: 20.15, tChk: 20.65, wBar: 236 }
        ].map((sp) => {
          const rg = G({ transform: `translate(0, ${sp.y})` }, sheetG);
          R(-194, -22, 388, 44, '#EEF5FA', 10, rg);
          R(-194, -22, 12, 44, sp.col, 5, rg);
          CI(-158, 0, 10, sp.col, rg);
          R(-132, -6, sp.wBar, 12, '#D3E2EE', 6, rg);
          const stab = R(-132, -8, 0, 16, sp.stabCol, 6, rg, { transform: 'skewX(-6)' });
          const chkG = G({ transform: 'translate(164, 0) scale(0.01)', opacity: '0' }, rg);
          CI(0, 0, 12, '#7BC67E', chkG);
          PA('M -4.5 0.5 L -1 4.5 L 5.5 -3.5', 'none', chkG, { stroke: '#0E1329', 'stroke-width': '2.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
          return { sp, stab, chkG };
        });

        // Beat 3 Vertical Progress Conduit linking Slot 1 -> Slot 2 -> Slot 3 on right side of board
        const slotLinkLine = LN('M 164 -56 L 164 72', '#057A7C', 2.6, sheetG, { 'stroke-dasharray': '5 4', opacity: '0' });
        const readyPillG = G({ transform: 'translate(0, 124)', opacity: '0' }, sheetG);
        R(-112, -14, 224, 28, '#15254E', 14, readyPillG);
        TX(0, 5, '3 Pilar Siap Dipetakan ✓', 12.5, '#5CE1E6', readyPillG, { weight: 600 });

        const otsRaka = drawOtsRaka(st.fgBokeh, 238, 882, 1.14, { pose: 'reachDesk' });
        otsRaka.setAttribute('data-qc-bleed', '1');
        if (rack02D) {
          otsRaka.setAttribute('filter', rack02D.fgFilterUrl);
          st.bgFar.setAttribute('filter', rack02D.fgFilterUrl);
          st.bgMid.setAttribute('filter', rack02D.fgFilterUrl);
          st.hero.setAttribute('filter', rack02D.bgFilterUrl);
        }

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Establish OTS -> Smooth drift + 2-Way Rack-Focus to Rencana Interaksi Terarah Board
            const cam = evalCam([
              [0.00, 935, 535, 0.98],
              [1.80, 940, 522, 1.06],
              [4.20, 928, 516, 1.08],
              [5.57, 925, 515, 1.06]
            ], lt);
            if (rack02D) {
              const uRack = easeInOutCubic(clamp01((lt - 0.35) / 1.10));
              rack02D.setRack(lerp(0.6, 3.4, uRack), lerp(3.8, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);
            const uS = easeInOutCubic(clamp01((t - 16.95) / 0.70));
            const curX = lerp(805, 900, uS);
            const curY = lerp(552, 515, uS);
            sheetG.setAttribute('opacity', uS.toFixed(3));
            sheetG.setAttribute('transform', `translate(${curX.toFixed(1)},${curY.toFixed(1)})`);

            slotSpecs.forEach(({ sp, stab, chkG }) => {
              const uStab = easeInOutCubic(clamp01((t - sp.tStab) / 0.45));
              stab.setAttribute('width', (sp.wBar * uStab).toFixed(1));
              const uChk = easeInOutCubic(clamp01((t - sp.tChk) / 0.30));
              chkG.setAttribute('opacity', uChk.toFixed(2));
              chkG.setAttribute('transform', `translate(164, 0) scale(${Math.max(0.01, uChk).toFixed(3)})`);
            });
            fadeEl(slotLinkLine, t, 20.25, 0.35, 22.50);
            popEl(readyPillG, 0, 124, t, 20.45, { dur: 0.34, dy: 8, noAutoExit: true });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 02E · 00:22.12–00:28.60 · Set A · Connected OTS Desk CU (3 Pilar Muncul 1-by-1 + Calm Drift)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '02E', file: 's02e.jpg', start: 22.12, end: 28.60, peakT: 27.85,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_02E');
        // Preserve Connected Set A Studio Backdrop & Walnut Desk Surface from 02D (with 2-Way Rack-Focus depth of field!)
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });
        const rack02E = createRackFocusPair(st, 'rf_02E', 3.4, 0.0);
        if (rack02E) {
          st.bgFar.setAttribute('filter', rack02E.fgFilterUrl);
          st.bgMid.setAttribute('filter', rack02E.fgFilterUrl);
        }

        // Connected Walnut Desk Surface beneath the expanded 3-Pillar Charter Sheet
        const deskBg02E = G({ 'data-qc-bleed': '1' }, st.hero);
        if (rack02E) deskBg02E.setAttribute('filter', rack02E.fgFilterUrl);
        R(-400, 560, 2720, 620, '#16274C', 0, deskBg02E);
        R(-400, 540, 2720, 48, '#C98A55', 0, deskBg02E);
        R(-400, 540, 2720, 14, '#E0A472', 0, deskBg02E);

        const paperG = G({
          transform: 'translate(960, 448)',
          'data-qc-container': 'paper_02E', 'data-qc-pad-min': '56', 'data-qc-body-top': '306'
        }, st.hero);
        R(-450, -210, 900, 420, '#FDFEFE', 24, paperG, { filter: 'url(#cardShadow)' });
        R(-450, -210, 900, 68, '#057A7C', 24, paperG);
        R(-450, -166, 900, 24, '#057A7C', 0, paperG);
        CI(-402, -176, 9, '#F4B942', paperG);
        TX(0, -168, 'Rencana Interaksi Terarah', 23, '#FDFEFE', paperG, { weight: 600 });

        // Connecting Workflow Conduit Arrows between Pillar 1 -> Pillar 2 -> Pillar 3
        const link12 = LN('M 796 482 L 846 482', '#057A7C', 3.8, st.hero, { 'stroke-dasharray': '6 5', opacity: '0' });
        const link23 = LN('M 1074 482 L 1124 482', '#2796A3', 3.8, st.hero, { 'stroke-dasharray': '6 5', opacity: '0' });

        const pillars = [
          { x: 682,  y: 482, t0: 22.18, ic: 'person',      acc: '#057A7C', stabCol: '#5CE1E6', lbl: 'Siapa' },
          { x: 960,  y: 482, t0: 23.52, ic: 'heart_meter', acc: '#2796A3', stabCol: '#F4B942', lbl: 'Seberapa Kuat' },
          { x: 1238, y: 482, t0: 26.25, ic: 'shield',      acc: '#7BC67E', stabCol: '#7BC67E', lbl: 'Sesuai Etika' }
        ].map((pl) => {
          const g = G({
            transform: `translate(${pl.x},${pl.y})`, opacity: '0',
            'data-qc-asset': `pillar_${pl.lbl}`, 'data-qc-child': 'paper_02E'
          }, st.hero);
          drawIconCard(g, 0, 0, 224, 216, pl.ic, pl.lbl, { bg: '#15254E', accent: pl.acc, size: 17 });
          const stabBar = R(-78, 72, 0, 8, pl.stabCol, 4, g, { transform: 'skewX(-6)' });
          return { pl, g, stabBar };
        });

        const ots = drawOtsRaka(st.fgBokeh, 218, 865, 0.96, { pose: 'reachDesk' });
        ots.setAttribute('data-qc-bleed', '1');
        if (rack02E) ots.setAttribute('filter', rack02E.fgFilterUrl);

        // Concise & Contextual Title (TC002_L3_KB3_LU3 riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Tiga Pilar: Siapa Dihubungi, Seberapa Kuat, dan Sesuai Etika',
          titleSize: 26.5,
          highlights: ['Tiga', 'Pilar:', 'Siapa', 'Seberapa', 'Kuat,', 'Sesuai', 'Etika'],
          tIn: 0.15,
          tOut: 6.10
        }, 22.12);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): 0% whip step-tracking! All 3 pillars remain comfortably framed in full view as they pop in sequentially
            const cam = evalCam([
              [0.00, 945, 495, 1.00],
              [2.60, 960, 488, 1.06],
              [6.48, 960, 490, 1.04]
            ], lt);
            applyMultiplaneCam(st, cam);
            pillars.forEach(({ pl, g, stabBar }) => {
              popEl(g, pl.x, pl.y, t, pl.t0, { dur: 0.40, dy: 20 });
              const uStab = easeInOutCubic(clamp01((t - (pl.t0 + 0.24)) / 0.42));
              stabBar.setAttribute('width', (156 * uStab).toFixed(1));
            });
            fadeEl(link12, t, 23.45, 0.30);
            fadeEl(link23, t, 26.15, 0.30);
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 03A · 00:28.60–00:35.70 · Set B · Unified 2-Floor B2B Complex (Darma -> Wulan -> Joko)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '03A', file: 's03a.jpg', start: 28.60, end: 35.70, peakT: 34.65,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_03A');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetB(st, { withStairs: true });

        // Connected 2-Floor B2B Workflow Conduit across Set B (Floor 2 Darma -> Admin -> Wulan -> Stairwell -> Floor 1 Joko)
        const wfL2 = PA('M 518 462 L 775 462 L 1345 462', 'none', st.hero, {
          stroke: '#5CE1E6', 'stroke-width': '5.5', 'stroke-dasharray': '10 10', 'stroke-linecap': 'round', opacity: '0'
        });
        const wfStairL1 = PA('M 775 462 L 775 804 L 1390 804', 'none', st.hero, {
          stroke: '#5CE1E6', 'stroke-width': '5.5', 'stroke-dasharray': '10 10', 'stroke-linecap': 'round', opacity: '0'
        });
        const wfNodeDarma = CI(518, 462, 7.5, '#F4B942', st.hero, { opacity: '0' });
        const wfNodeWulan = CI(1345, 462, 7.5, '#5CE1E6', st.hero, { opacity: '0' });
        const wfNodeJoko  = CI(1390, 804, 7.5, '#F28C28', st.hero, { opacity: '0' });

        const hiDarma = G({ transform: 'translate(430, 218)', opacity: '0' }, st.hero);
        addTagPill(hiDarma, 0, 0, 'Kepala Operasional', '#1F2855', '#F4B942', { size: 13, h: 30, w: 184, dotColor: '#F4B942' });
        const hiWulan = G({ transform: 'translate(1345, 224)', opacity: '0' }, st.hero);
        addTagPill(hiWulan, 0, 0, 'Manajer Pengadaan', '#1F2855', '#FFD6D0', { size: 13, h: 30, w: 188, dotColor: '#B5523B' });
        const hiJoko  = G({ transform: 'translate(1265, 594)', opacity: '0' }, st.hero);
        addTagPill(hiJoko, 0, 0, 'Koordinator Gudang', '#1F2855', '#FFE5C2', { size: 13, h: 30, w: 192, dotColor: '#F28C28' });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady panoramic view of PT Mitra Logistik 2-Floor B2B Complex as Darma, Wulan, and Joko light up sequentially
            const cam = evalCam([
              [0.00, 960, 500, 0.98],
              [2.20, 935, 485, 1.06],
              [4.60, 975, 505, 1.06],
              [7.10, 965, 510, 1.04]
            ], lt);
            applyMultiplaneCam(st, cam);
            popEl(hiDarma, 430, 218, t, 29.05, { dur: 0.36, dy: 10, noAutoExit: true });
            popEl(hiWulan, 1345, 224, t, 31.65, { dur: 0.36, dy: 10, noAutoExit: true });
            popEl(hiJoko, 1265, 594, t, 33.25, { dur: 0.36, dy: 10, noAutoExit: true });

            const uL2 = easeInOutCubic(clamp01((t - 30.40) / 1.45));
            const uStair = easeInOutCubic(clamp01((t - 32.65) / 1.35));
            wfL2.setAttribute('opacity', uL2 > 0.02 ? (0.85 * uL2).toFixed(2) : '0');
            wfL2.setAttribute('stroke-dashoffset', (-(t - 30.40) * 34).toFixed(1));
            wfStairL1.setAttribute('opacity', uStair > 0.02 ? (0.85 * uStair).toFixed(2) : '0');
            wfStairL1.setAttribute('stroke-dashoffset', (-(t - 32.65) * 34).toFixed(1));
            wfNodeDarma.setAttribute('opacity', t >= 29.15 ? '1' : '0');
            wfNodeWulan.setAttribute('opacity', t >= 31.75 ? '1' : '0');
            wfNodeJoko.setAttribute('opacity', t >= 33.35 ? '1' : '0');
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 03B · 00:35.70–00:40.25 · Set B · Unified 2-Floor Cutaway (Track Cyan Trail Up Across Floors vs Isolated Red Spark)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '03B', file: 's03b.jpg', start: 35.70, end: 40.25, peakT: 39.65,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_03B');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetB(st, { withStairs: true });

        // Persistent Role Badges & Endpoint Nodes from 03A on the unified Set B canvas (100% seamless continuity across 03A -> 03B!)
        const hiDarma = G({ transform: 'translate(430, 218)' }, st.hero);
        addTagPill(hiDarma, 0, 0, 'Kepala Operasional', '#1F2855', '#F4B942', { size: 13, h: 30, w: 184, dotColor: '#F4B942' });
        const hiWulan = G({ transform: 'translate(1345, 224)' }, st.hero);
        addTagPill(hiWulan, 0, 0, 'Manajer Pengadaan', '#1F2855', '#FFD6D0', { size: 13, h: 30, w: 188, dotColor: '#B5523B' });
        const hiJoko  = G({ transform: 'translate(1265, 594)', 'data-qc-asset': 'hi_joko_03B' }, st.hero);
        addTagPill(hiJoko, 0, 0, 'Koordinator Gudang', '#1F2855', '#FFE5C2', { size: 13, h: 30, w: 192, dotColor: '#F28C28' });

        const trailGlowL2 = PA('M 518 462 L 775 462 L 1345 462', 'none', st.hero, {
          stroke: 'rgba(92,225,230,0.28)', 'stroke-width': '14', 'stroke-linecap': 'round', opacity: '0'
        });
        const trailGlowStair = PA('M 775 462 L 775 804 L 1390 804', 'none', st.hero, {
          stroke: 'rgba(92,225,230,0.28)', 'stroke-width': '14', 'stroke-linecap': 'round', opacity: '0'
        });
        const trailL2 = PA('M 518 462 L 775 462 L 1345 462', 'none', st.hero, {
          stroke: '#5CE1E6', 'stroke-width': '6', 'stroke-dasharray': '10 10', 'stroke-linecap': 'round', opacity: '0.88'
        });
        const trailStairL1 = PA('M 775 462 L 775 804 L 1390 804', 'none', st.hero, {
          stroke: '#5CE1E6', 'stroke-width': '6', 'stroke-dasharray': '10 10', 'stroke-linecap': 'round', opacity: '0.88'
        });
        const wfNodeDarma = CI(518, 462, 7.5, '#F4B942', st.hero);
        const wfNodeWulan = CI(1345, 462, 7.5, '#5CE1E6', st.hero);
        const wfNodeJoko  = CI(1390, 804, 7.5, '#F28C28', st.hero);

        // Traveling cyan interaction pulse orb climbing up from Floor 1 (Joko) -> Stairwell -> Floor 2 (Darma & Wulan)
        const pulseOrbG = G({ opacity: '0' }, st.hero);
        CI(0, 0, 14, 'rgba(92,225,230,0.38)', pulseOrbG);
        CI(0, 0, 7, '#5CE1E6', pulseOrbG);
        CI(0, 0, 3.2, '#FFFFFF', pulseOrbG);

        const trailGuide = LN('M 960 252 L 960 458', '#5CE1E6', 2.4, st.hero, { 'stroke-dasharray': '5 5', opacity: '0' });
        const trailBadge = G({ transform: 'translate(960, 224)', opacity: '0', 'data-qc-asset': 'trail_badge_03B' }, st.hero);
        addTagPill(trailBadge, 0, 0, 'Jejak Konsisten ✓', '#057A7C', '#FDFEFE', { size: 15, h: 38, w: 224 });

        const burstG = G({ transform: 'translate(1070, 514)', opacity: '0', 'data-qc-asset': 'burst_03B' }, st.hero);
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          LN(`M ${(Math.cos(ang) * 12).toFixed(1)} ${(Math.sin(ang) * 12).toFixed(1)} L ${(Math.cos(ang) * 34).toFixed(1)} ${(Math.sin(ang) * 34).toFixed(1)}`, '#D9534F', 4, burstG);
        }
        const burstLbl = G({ transform: 'translate(1070, 568)', opacity: '0', 'data-qc-asset': 'burst_lbl_03B', 'data-qc-label-for': 'burst_03B', 'data-wbw-managed': '1' }, st.hero);
        addTagPill(burstLbl, 0, 0, '1 Pertemuan ✗', '#6E1433', '#FFD6E0', { size: 13.5, h: 32, w: 168 });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Continuous 1:1 from 03A end camera [965, 510, 1.04]
            const cam = evalCam([
              [0.00, 965, 510, 1.04],
              [2.20, 950, 495, 1.08],
              [4.55, 960, 495, 1.02]
            ], lt);
            applyMultiplaneCam(st, cam);
            const uTr = easeInOutCubic(clamp01((t - 35.70) / 0.65));
            const uExit = easeInOutCubic(clamp01((t - 39.92) / 0.30));
            const baseOp = ((0.85 + 0.11 * uTr) * (1 - uExit)).toFixed(2);
            [trailL2, trailStairL1].forEach((p) => {
              p.setAttribute('opacity', baseOp);
              p.setAttribute('stroke-dashoffset', (-(t - 30.40) * 38).toFixed(1));
            });
            [wfNodeDarma, wfNodeWulan, wfNodeJoko].forEach((nd) => {
              nd.setAttribute('opacity', (1 - uExit).toFixed(2));
            });
            [trailGlowL2, trailGlowStair].forEach((p) => {
              p.setAttribute('opacity', (0.72 * uTr * (1 - uExit)).toFixed(2));
            });
            // Animate pulse orb climbing from Floor 1 (1390,804) -> Stairwell bottom (775,804) -> Stairwell top (775,462) -> Floor 2 (1345,462)
            const uOrb = clamp01(lt / 2.20);
            let ox = 775, oy = 462;
            if (uOrb < 0.35) {
              ox = lerp(1390, 775, uOrb / 0.35);
              oy = 804;
            } else if (uOrb < 0.70) {
              ox = 775;
              oy = lerp(804, 462, (uOrb - 0.35) / 0.35);
            } else {
              ox = lerp(775, 1345, (uOrb - 0.70) / 0.30);
              oy = 462;
            }
            pulseOrbG.setAttribute('opacity', (1 - uExit).toFixed(2));
            pulseOrbG.setAttribute('transform', `translate(${ox.toFixed(1)},${oy.toFixed(1)})`);

            fadeEl(trailGuide, t, 35.95, 0.30);
            popEl(trailBadge, 960, 224, t, 35.95, { dur: 0.36, dy: 10 });
            const uB = clamp01((t - 38.40) / 0.30) * (1 - uExit);
            const bOp = uB.toFixed(2);
            burstG.setAttribute('opacity', bOp);
            burstLbl.setAttribute('opacity', bOp);
            if (T.animateWbwTree) T.animateWbwTree(burstLbl, t - 38.40, 0.14, 0.16);
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 03C · 00:40.25–00:49.75 · Set A · Split Komik Kiri (Reaktif)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '03C', file: 's03c.jpg', start: 40.25, end: 49.75, peakT: 49.10,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_03C');
        R(-400, -300, 2720, 1680, '#0E1A38', 0, st.bgFar);
        PA('M -400 -200 L 1160 -200 L 920 1280 L -400 1280 Z', '#101F42', st.hero);
        PA('M -400 775 L 990 775 L 920 1280 L -400 1280 Z', '#0A142C', st.hero);

        const deskWait = G({ transform: 'translate(360, 775)' }, st.hero);
        R(-120, -108, 240, 18, '#8A5630', 6, deskWait);
        R(-100, -90, 14, 90, '#1B3260', 3, deskWait);
        R(86, -90, 14, 90, '#1B3260', 3, deskWait);
        R(20, -118, 24, 10, '#0E1329', 3, deskWait);
        const rakaWait = drawCharacter(st.hero, 235, 775, 0.54, 'raka', 'ponder', 1, { mood: 'worried' });
        rakaWait.place.setAttribute('data-qc-asset', 'raka_wait_03C');

        const darmaDoor = G({ transform: 'translate(795, 258)', opacity: '0', 'data-qc-asset': 'darma_door_03C' }, st.hero);
        R(-120, -110, 240, 186, '#15254E', 14, darmaDoor);
        R(-106, -96, 212, 158, '#0E1A38', 10, darmaDoor);
        R(-106, -96, 212, 158, 'rgba(217,83,79,0.14)', 10, darmaDoor);
        R(-5, -96, 10, 158, '#2796A3', 2, darmaDoor);
        CI(24, -18, 9, '#D9534F', darmaDoor);
        const darmaDoorLbl = G({ transform: 'translate(795, 356)', opacity: '0', 'data-qc-label-for': 'darma_door_03C' }, st.hero);
        TX(0, 5, 'Darma Tertutup', 13, '#FFD6E0', darmaDoorLbl, { weight: 600 });

        const jokoGroup = G({ opacity: '0', 'data-qc-asset': 'joko_03C' }, st.hero);
        const jokoAct = drawCharacter(jokoGroup, 795, 775, 0.54, 'joko', 'holdHelmet', -1);

        const waitTag = G({ transform: 'translate(235, 468)', opacity: '0', 'data-qc-label-for': 'raka_wait_03C' }, st.hero);
        addTagPill(waitTag, 0, 0, 'Menunggu Telepon', '#1F2855', '#FFD6E0', { size: 13.5, h: 32, w: 196 });

        const jokoTag = G({ transform: 'translate(795, 468)', opacity: '0', 'data-qc-label-for': 'joko_03C' }, st.hero);
        addTagPill(jokoTag, 0, 0, 'Mudah Dijangkau', '#1F2855', '#F4B942', { size: 13.5, h: 32, w: 186 });

        const defs = document.querySelector('defs');
        const cpRight = T.N('clipPath', { id: 'splitRight03C' }, defs);
        PA('M 1160 0 L 2320 0 L 2320 1280 L 920 1280 Z', '#000', cpRight);
        const rightPreview = G({ 'clip-path': 'url(#splitRight03C)', 'data-qc-compound': '1' }, st.hero);
        R(880, -200, 1440, 1480, '#13284A', 0, rightPreview);
        R(1140, 140, 740, 480, '#183662', 14, rightPreview, { opacity: '0.55' });
        PA('M 920 775 L 2320 775 L 2320 1280 L 850 1280 Z', '#10213F', rightPreview);
        const rightContent = G({ opacity: '0.45' }, rightPreview);
        drawCharacter(rightContent, 1480, 775, 0.56, 'raka', 'holdFolder', 'front');
        EL(1480, 770, 210, 34, 'none', rightContent, { stroke: '#2796A3', 'stroke-width': '4.5', 'stroke-dasharray': '12 8' });
        drawIconCard(rightContent, 1280, 345, 138, 108, 'person', 'Siapa', { bg: '#15254E', accent: '#5CE1E6', size: 14 });
        drawIconCard(rightContent, 1680, 345, 138, 108, 'target', 'Tujuan', { bg: '#15254E', accent: '#F4B942', size: 14 });
        LN('M 1160 0 L 920 1080', '#D9534F', 6, st.hero);

        // Concise & Contextual Title centered cleanly in active left comic panel (100% clear of diagonal split line at x=1148!)
        drawAppleKeynoteText(st.ui, 535, 46, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Tanpa Rencana: Interaksi Menjadi Reaktif',
          titleSize: 26,
          highlights: ['Tanpa', 'Rencana:', 'Reaktif'],
          tIn: 0.20,
          tOut: 9.05
        }, 40.25);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady view of split contrast panel
            const cam = evalCam([
              [0.00, 960, 540, 0.98],
              [4.50, 935, 530, 1.06],
              [9.50, 955, 535, 1.02]
            ], lt);
            applyMultiplaneCam(st, cam);
            const uDoor = easeInOutCubic(clamp01((t - 44.10) / 0.85));
            const uJoko = easeInOutCubic(clamp01((t - 46.70) / 0.75));
            animateCharBreath(rakaWait, t, 0.2, {
              gazeX: lerp(0.55, 0.90, uDoor),
              gazeY: lerp(0.45, -0.52, uDoor) * (1 - uJoko) + 0.15 * uJoko,
              browMode: uDoor > 0.3 && uJoko < 0.5 ? 'question' : 'ponder',
              armLRot: lerp(18, 48, uDoor) * (1 - uJoko) + 28 * uJoko,
              foreLRot: lerp(-8, 24, uDoor),
              armRRot: lerp(-32, -46, uJoko),
              foreRRot: lerp(-106, -82, uJoko)
            });
            const jWave = Math.sin(t * 3.2);
            animateCharBreath(jokoAct, t, 1.1, {
              gazeX: -0.75 + jWave * 0.20,
              gazeY: -0.10,
              armRRot: -36 + jWave * 12,
              foreRRot: -32 + jWave * 10
            });
            popEl(waitTag, 235, 468, t, 44.03, { dur: 0.36, dy: 12 });
            fadeEl(jokoGroup, t, 46.63, 0.40);
            popEl(darmaDoor, 795, 258, t, 46.94, { dur: 0.36, dy: 12 });
            fadeEl(darmaDoorLbl, t, 47.05, 0.30);
            popEl(jokoTag, 795, 468, t, 47.65, { dur: 0.36, dy: 12 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 03D · 00:49.75–01:01.95 · Set A · Split Kanan → C6 Portal Zoom ke Hall Strategi B2B
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '03D', file: 's03d.jpg', start: 49.75, end: 61.95, peakT: 58.30,
      stepActive: 0, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_03D');
        padBg(st, '#EBF3F5', '#102042');
        buildSetA(st, 'KB1', { papanFilled: 0, noRaka: true, noDesk: true });
        // Dynamic 2-Way Rack-Focus: Sharp on Rani at start -> Racks focus to room & 4 decision cards
        const rack03D = createRackFocusPair(st, 'rf_03D', 0.0, 4.5);
        if (rack03D) {
          st.bgFar.setAttribute('filter', rack03D.bgFilterUrl);
          st.bgMid.setAttribute('filter', rack03D.bgFilterUrl);
        }

        const fenceRing = G({ transform: 'translate(960, 762)', opacity: '0', 'data-qc-asset': 'fence_03D' }, st.hero);
        EL(0, 0, 260, 42, 'rgba(5,122,124,0.22)', fenceRing);
        EL(0, 0, 260, 42, 'none', fenceRing, { stroke: '#2796A3', 'stroke-width': '5', 'stroke-dasharray': '14 10' });
        const fenceLbl = G({ transform: 'translate(960, 824)', opacity: '0', 'data-qc-label-for': 'fence_03D' }, st.hero);
        addTagPill(fenceLbl, 0, 0, 'Batas Kewenangan', '#057A7C', '#FDFEFE', { size: 14, h: 32, w: 196 });

        const raka = drawCharacter(st.hero, 960, 770, 0.72, 'raka', 'holdFolder', 'front');
        if (rack03D) {
          raka.place.setAttribute('filter', rack03D.fgFilterUrl);
        }

        const cards = [
          { x: 520,  y: 310, lx: 618,  ly: 336, rx: 895, ry: 535, t0: 53.57, ic: 'person',  acc: '#5CE1E6', lbl: 'Siapa' },
          { x: 1400, y: 310, lx: 1302, ly: 336, rx: 1025, ry: 535, t0: 54.45, ic: 'clock',   acc: '#F4B942', lbl: 'Kapan' },
          { x: 520,  y: 530, lx: 618,  ly: 530, rx: 895, ry: 565, t0: 55.05, ic: 'channel', acc: '#7BC67E', lbl: 'Saluran' },
          { x: 1400, y: 530, lx: 1302, ly: 530, rx: 1025, ry: 565, t0: 55.65, ic: 'target',  acc: '#5CE1E6', lbl: 'Tujuan' }
        ].map((cd) => {
          const linkEl = LN(`M ${cd.rx} ${cd.ry} L ${cd.lx} ${cd.ly}`, cd.acc, 2.8, st.hero, {
            'stroke-dasharray': '7 6', opacity: '0'
          });
          const g = G({ transform: `translate(${cd.x},${cd.y})`, opacity: '0' }, st.hero);
          drawIconCard(g, 0, 0, 190, 148, cd.ic, cd.lbl, { bg: '#15254E', accent: cd.acc, size: 16 });
          const stabBar = R(-64, 48, 0, 6.5, cd.acc, 3.2, g, { transform: 'skewX(-6)' });
          return { cd, g, linkEl, stabBar };
        });

        const portalG = G({ transform: 'translate(960, 490)', opacity: '0' }, st.ui);
        CI(0, 0, 220, '#057A7C', portalG, { stroke: '#5CE1E6', 'stroke-width': '8' });
        CI(0, 0, 160, '#15254E', portalG);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046) across 4 Decision Quadrants (49.75..60.35s) -> Portal Zoom-Through (60.35..61.95s)
            const uZ = easeInOutCubic(clamp01((t - 60.35) / 1.55));
            const baseCam = evalCam([
              [0.00,  960, 540, 0.98],
              [5.20,  960, 525, 1.06],
              [10.50, 960, 535, 1.02]
            ], lt);
            const cam = {
              x: lerp(baseCam.x, 960, uZ),
              y: lerp(baseCam.y, 490, uZ),
              z: lerp(baseCam.z, 2.50, uZ)
            };
            if (rack03D) {
              const uRack = easeInOutCubic(clamp01((t - 52.35) / 1.25));
              const uPortalBlur = easeInOutCubic(clamp01((t - 59.80) / 0.85));
              rack03D.setRack(lerp(0.0, 2.8, uPortalBlur), lerp(4.5, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);
            let gx = 0.0, gy = -0.10, armR = -18, foreR = 8, bMode = 'focus';
            if (t >= 53.40 && t < 54.50) {
              gx = -0.85; gy = -0.45; armR = -56; foreR = -32;
            } else if (t >= 54.50 && t < 55.45) {
              gx = 0.85; gy = -0.45; armR = -76; foreR = -14;
            } else if (t >= 55.45 && t < 56.85) {
              gx = -0.78; gy = 0.22; armR = -44; foreR = -26;
            } else if (t >= 56.85 && t < 58.55) {
              gx = 0.82; gy = 0.22; armR = -68; foreR = -16;
            } else if (t >= 58.55) {
              gx = 0.15; gy = 0.45; armR = -34; foreR = -12; bMode = 'happy';
            }
            animateCharBreath(raka, t, 0.6, {
              gazeX: gx,
              gazeY: gy,
              browMode: bMode,
              armRRot: armR,
              foreRRot: foreR
            });
            cards.forEach(({ cd, g, linkEl, stabBar }) => {
              popEl(g, cd.x, cd.y, t, cd.t0, { dur: 0.36, dy: 16, tExit: 60.20 });
              fadeEl(linkEl, t, cd.t0 + 0.10, 0.28, 60.15);
              const uStab = easeInOutCubic(clamp01((t - (cd.t0 + 0.22)) / 0.38));
              stabBar.setAttribute('width', (128 * uStab).toFixed(1));
            });
            fadeEl(fenceRing, t, 57.10, 0.38, 60.30);
            popEl(fenceLbl, 960, 822, t, 57.25, { dur: 0.34, dy: 8, tExit: 60.20 });
            portalG.setAttribute('opacity', easeInOutCubic(clamp01((t - 60.35) / 0.65)).toFixed(3));
            portalG.setAttribute('transform', `translate(960,490) scale(${lerp(0.15, 4.8, uZ).toFixed(3)})`);
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 04A · 01:01.95–01:05.25 · Set C · Non-Isometric Eye-Level -> Bird's-Eye/Drone View
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '04A', file: 's04a.jpg', start: 61.95, end: 65.25, peakT: 63.65,
      stepActive: 1, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_04A');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetC(st, 'KB1', {
          uDrone: 0.06, noSignposts: true, noNadia: false, noRaka: true,
          plotStages: { keputusan: 0, pembeli: -1, pengguna: 2, pengaruh: 1, penjaga: 'U' }
        });
        // Real-Situation Character Action: Rani walks along the central B2B Strategy Floor holding her Strategy Tablet as camera cranes from Eye-Level to Bird's-Eye/Drone View!
        const rani04A = drawCharacter(st.hero, 855, 788, 0.34, 'raka', 'waterCan', 1);
        rani04A.place.setAttribute('data-qc-asset', 'rani_04A');
        const rack04A = createRackFocusPair(st, 'rf_04A', 0.0, 4.2);
        if (rack04A) {
          rani04A.place.setAttribute('filter', rack04A.fgFilterUrl);
          st.bgFar.setAttribute('filter', rack04A.bgFilterUrl);
          st.bgMid.setAttribute('filter', rack04A.bgFilterUrl);
        }

        return {
          st,
          update(t, lt) {
            // Camera cranes smoothly from Eye-Level (drone=0.06, z=1.06) to Bird's-Eye / Drone View (drone=0.90, z=0.98)
            const cam = evalCam([[0, 960, 560, 1.06, 0.06], [3.30, 960, 512, 0.98, 0.90]], lt);
            if (rack04A) {
              const uRack = easeInOutCubic(clamp01((t - 62.30) / 1.15));
              rack04A.setRack(0.0, lerp(4.2, 0.0, uRack));
            }
            applyMultiplaneCam(st, cam);
            const curDrone = cam.drone !== undefined ? cam.drone : 0.5;
            const floorY = lerp(788, 682, curDrone);
            animateCharWalk(rani04A, t, 855, 910, floorY, 62.05, 2.55, 0.2, {
              uDrone: curDrone,
              gazeX: 0.78,
              gazeY: -0.15,
              browMode: 'happy'
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 04B · 01:05.25–01:15.80 · Set C · Non-Isometric Bird's-Eye / Drone View · 5 Pod Peran Buying Center
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '04B', file: 's04b.jpg', start: 65.25, end: 75.80, peakT: 72.65,
      stepActive: 1, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_04B');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetC(st, 'KB1', { uDrone: 0.92, noSignposts: true, noRaka: true });

        // Active Protagonist Rani walking along the central B2B Strategy Floor in Bird's-Eye / Drone perspective pointing to each of the 5 Buying Center role terminals!
        const rani04B = drawCharacter(st.hero, 865, 682, 0.34, 'raka', 'pointR', 1, { uDrone: 0.92 });
        rani04B.place.setAttribute('data-qc-asset', 'rani_04B');

        const roleStakes = [
          { id: 'pengguna',  role: 'Pengguna',      t0: 70.48, col: '#F28C28', dx: 96 },
          { id: 'pengaruh',  role: 'Pengaruh',      t0: 71.38, col: '#5CE1E6', dx: 96 },
          { id: 'pembeli',   role: 'Pembeli',       t0: 72.35, col: '#B5523B', dx: 96 },
          { id: 'keputusan', role: 'Keputusan',     t0: 73.16, col: '#F4B942', dx: 96 },
          { id: 'penjaga',   role: 'Penjaga Akses', t0: 74.21, col: '#7BC67E', dx: 108 }
        ].map((rs) => {
          const pos = st._getPlotPos(rs.id, 0.96);
          const topD = lerp(14, 90, 0.96);
          const sp = [pos.cx + rs.dx, pos.cy - topD - 8];
          const g = G({ transform: `translate(${sp[0].toFixed(1)},${sp[1].toFixed(1)})`, opacity: '0', 'data-qc-asset': `stake_${rs.id}` }, st.hero);
          R(-3, -12, 6, 12, '#2EB3C0', 2, g);
          const sw = Math.max(106, rs.role.length * 8.4 + 26);
          R(-sw / 2, -40, sw, 28, '#15254E', 8, g, { filter: 'url(#propRimShadow)' });
          R(-sw / 2, -40, sw, 4.5, rs.col, 2.2, g);
          TX(0, -21, rs.role, 12, '#FDFEFE', g, { weight: 600 });
          return { rs, sp, g };
        });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 42, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Langkah 1: Petakan Lima Peran Utama di Organisasi Pelanggan',
          titleSize: 26,
          highlights: ['Langkah', '1:', 'Lima', 'Peran', 'Utama', 'Pelanggan'],
          tIn: 0.35,
          tOut: 9.95
        }, 65.25);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Bird's-Eye / Drone View over the 5 Buying Center Department Hubs
            const cam = evalCam([
              [0.00, 960, 515, 0.98, 0.90],
              [5.20, 945, 515, 1.06, 0.96],
              [10.55, 960, 508, 1.02, 1.00]
            ], lt);
            applyMultiplaneCam(st, cam);
            const curDrone = cam.drone !== undefined ? cam.drone : 0.94;
            const floorY = lerp(756, 676, curDrone);
            animateCharWalk(rani04B, t, 855, 925, floorY, 66.20, 7.80, 0.3, {
              uDrone: curDrone,
              gazeX: Math.sin(lt * 1.4) * 0.75,
              gazeY: -0.25,
              browMode: 'focus',
              armRRot: -68 + Math.sin(lt * 2.2) * 14
            });
            roleStakes.forEach(({ rs, g }) => {
              const pCur = st._getPlotPos(rs.id, curDrone);
              const curTopD = lerp(14, 90, curDrone);
              popEl(g, pCur.cx + rs.dx, pCur.cy - curTopD - 8, t, rs.t0, { dur: 0.34, dy: -18 });
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 04C · 01:15.80–01:24.70 · Set C · Window Vignette · Champion Internal
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '04C', file: 's04c.jpg', start: 75.80, end: 84.70, peakT: 82.40,
      stepActive: 1, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_04C');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetC(st, 'KB1', { uDrone: 0.65, noSignposts: true, noPlotQc: true, noFenceLabel: true, noRaka: true, noNadia: true });
        st.bgMid.setAttribute('filter', 'url(#dofMid)');
        st.hero.setAttribute('filter', 'url(#dofMid)');
        R(-400, -300, 2720, 1680, 'rgba(14,19,41,0.58)', 0, st.lighting);

        const defs = document.querySelector('defs');
        const cp = T.N('clipPath', { id: 'winClip04C' }, defs);
        CI(960, 445, 295, '#000', cp);

        const winWrap = G({ transform: 'translate(960, 445)', 'data-qc-asset': 'win_04C' }, st.ui);
        CI(0, 0, 308, '#2796A3', winWrap, { filter: 'url(#cardShadow)' });
        CI(0, 0, 298, '#172E54', winWrap);

        const winIn = G({ 'clip-path': 'url(#winClip04C)' }, st.ui);
        R(640, 140, 640, 620, '#1C355E', 0, winIn);
        R(640, 560, 640, 200, '#132445', 0, winIn);
        // Real Situation Boardroom Scene: Pak Darma (left) and Bu Wulan (right) seated at conference table while Mas Joko stands at center championing Rani's B2B efficiency proposal!
        const darmaMeet = drawCharacter(winIn, 782, 575, 0.48, 'darma', 'seated', 1);
        const wulanMeet = drawCharacter(winIn, 1138, 575, 0.46, 'wulan', 'seated', -1);
        const jokoChamp = drawCharacter(winIn, 932, 565, 0.54, 'joko', 'presentRight', 1);
        // Grounded executive conference table with solid modesty pedestal base + briefing folders on desk
        const tbl = G({ transform: 'translate(960, 558)' }, winIn);
        EL(0, 48, 205, 16, 'rgba(9,14,34,0.38)', tbl);
        R(-168, -4, 336, 52, '#152548', 12, tbl);
        R(-148, 6, 296, 32, '#1E3563', 8, tbl);
        EL(0, 0, 224, 36, '#8A5630', tbl);
        EL(0, -8, 224, 32, '#C98A55', tbl);
        // Diegetic open briefing documents & central strategy display on conference table (Beat 1)
        R(-142, -16, 54, 12, '#FDFEFE', 3, tbl);
        R(-136, -13, 34, 3, '#057A7C', 1.5, tbl);
        R(88, -16, 54, 12, '#FDFEFE', 3, tbl);
        R(94, -13, 34, 3, '#2796A3', 1.5, tbl);

        // Beat 2 (t >= 79.45s, visible at F2 @ 80.61s): Mas Joko holds up B2B Efficiency Target proposal card
        const leafCard = G({ transform: 'translate(1032, 412)', opacity: '0' }, winIn);
        R(-36, -45, 72, 90, '#FDFEFE', 10, leafCard, { filter: 'url(#propRimShadow)' });
        R(-36, -45, 72, 17, '#057A7C', 8, leafCard);
        drawShotIcon(leafCard, 'target', 0, 8, 0.98, '#057A7C');
        R(-38, 15, 12, 14, '#FDFEFE', 6, leafCard);

        // Beat 3 (t >= 82.05s, visible at F3 @ 84.34s): Approval check badges above Pak Darma & Bu Wulan as they nod in consensus!
        const chkDarmaG = G({ transform: 'translate(782, 342)', opacity: '0' }, winIn);
        CI(0, 0, 18, '#7BC67E', chkDarmaG, { filter: 'url(#propRimShadow)' });
        PA('M -7 1 L -2 6.5 L 7.5 -5', 'none', chkDarmaG, { stroke: '#0E1329', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        const chkWulanG = G({ transform: 'translate(1138, 342)', opacity: '0' }, winIn);
        CI(0, 0, 18, '#5CE1E6', chkWulanG, { filter: 'url(#propRimShadow)' });
        PA('M -7 1 L -2 6.5 L 7.5 -5', 'none', chkWulanG, { stroke: '#0E1329', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

        const champPill = G({ transform: 'translate(960, 788)', opacity: '0', 'data-qc-label-for': 'win_04C' }, st.ui);
        addTagPill(champPill, 0, 0, 'Champion Internal ✓', '#F4B942', '#0E1329', { size: 16, h: 40, w: 236 });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 44, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Kenali Pendukung Internal yang Memperjuangkan Solusi Kita',
          titleSize: 26,
          highlights: ['Pendukung', 'Internal', 'Memperjuangkan', 'Solusi'],
          tIn: 0.35,
          tOut: 8.30
        }, 75.80);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Establish Circular Boardroom Window -> Gentle focus as Joko defends B2B proposal
            const cam = evalCam([
              [0.00, 960, 460, 0.98, 0.65],
              [4.50, 960, 448, 1.08, 0.65],
              [8.90, 960, 448, 1.04, 0.65]
            ], lt);
            applyMultiplaneCam(st, cam);
            animateCharBreath(jokoChamp, t, 0.4, {
              gazeX: Math.sin(lt * 1.8) * 0.65,
              armRRot: -64 + Math.sin(lt * 3.0) * 10
            });
            const nodConsensus = t >= 82.00 ? Math.sin(lt * 5.2) * 3.5 : 0;
            animateCharBreath(darmaMeet, t, 1.1, { gazeX: 0.75, gazeY: -0.15, headRot: nodConsensus, browMode: t >= 82.00 ? 'happy' : 'focus' });
            animateCharBreath(wulanMeet, t, 1.9, { gazeX: -0.75, gazeY: -0.15, headRot: -nodConsensus, browMode: t >= 82.25 ? 'happy' : 'focus' });
            popEl(champPill, 960, 788, t, 78.85, { dur: 0.36, dy: 14 });
            popEl(leafCard, 1032, 412, t, 79.45, { dur: 0.36, dy: 14 });
            popEl(chkDarmaG, 782, 342, t, 81.35, { dur: 0.32, dy: 10 });
            popEl(chkWulanG, 1138, 342, t, 81.75, { dur: 0.32, dy: 10 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 04D · 01:24.70–01:33.60 · Set C · Drone View -> Eye-Level Lateral Truck · Mitra Logistik Mapping
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '04D', file: 's04d.jpg', start: 84.70, end: 93.60, peakT: 90.20,
      stepActive: 1, stepDone: 0,
      build(svg) {
        const st = createStage(svg, 'shot_04D');
        padBg(st, '#EBF3F5', '#0E1C3D');
        buildSetC(st, 'KB1', { uDrone: 0.78, noRaka: true, noNadia: true, noFenceLabel: true });
        const rani04D = drawCharacter(st.hero, 196, 710, 0.42, 'raka', 'pointR', 1, { uDrone: 0.78 });
        rani04D.place.setAttribute('data-qc-asset', 'rani_04D');

        const badges = [
          { plotId: 'keputusan', cx: 965,  cy: 236, standDx: 202, standDy: 14, pinDy: -115, pinDx: -8, charId: 'darma', t0: 87.16, name: 'Pak Darma', role: 'Keputusan', col: '#163368' },
          { plotId: 'pembeli',   cx: 1515, cy: 236, standDx: 215, standDy: 14, pinDy: -115, pinDx: -8, charId: 'wulan', t0: 89.71, name: 'Bu Wulan',  role: 'Pembeli',   col: '#B5523B' },
          { plotId: 'pengguna',  cx: 1480, cy: 694, standDx: 210, standDy: 42, pinDy: -88,  pinDx: 14, charId: 'joko',  t0: 91.98, name: 'Mas Joko',  role: 'Pengguna',  col: '#F28C28' }
        ].map((b) => {
          const pos0 = st._getPlotPos(b.plotId, 0.78);
          const stand0 = [pos0.cx + b.standDx, pos0.cy + b.standDy];
          const lineG = G({ transform: `translate(${b.cx},${b.cy})`, opacity: '0' }, st.hero);
          const dx = (stand0[0] + b.pinDx) - b.cx, dy = (stand0[1] + b.pinDy) - b.cy;
          const lineEl = LN(`M 0 0 L ${dx.toFixed(1)} ${dy.toFixed(1)}`, '#5CE1E6', 2.8, lineG, { 'stroke-dasharray': '5 4' });
          const pinDot = CI(dx, dy, 5.5, '#F4B942', lineG);
          const charWrap = G({ opacity: '0', 'data-qc-asset': `char_${b.charId}` }, st.hero);
          const ch = drawCharacter(charWrap, stand0[0], stand0[1], 0.34, b.charId, 'default', -1, { uDrone: 0.78 });
          const g = G({ transform: `translate(${b.cx},${b.cy})`, opacity: '0', 'data-qc-asset': `card_${b.name}` }, st.hero);
          R(-84, -36, 168, 72, '#15254E', 14, g, { filter: 'url(#cardShadow)' });
          R(-84, -36, 168, 6, b.col, 3, g);
          TX(0, -4, b.name, 15, '#FDFEFE', g, { weight: 600 });
          TX(0, 19, b.role, 12.5, '#5CE1E6', g, { weight: 500 });
          return { b, g, lineG, lineEl, pinDot, charWrap, ch };
        });

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Smooth crane descent from Bird's-Eye Drone View (drone=0.78) to Eye-Level (drone=0.08)
            const cam = evalCam([
              [0.00, 915, 495, 0.98, 0.78],
              [4.50, 945, 500, 1.06, 0.38],
              [8.90, 945, 506, 1.02, 0.08]
            ], lt);
            applyMultiplaneCam(st, cam);
            const curDrone = cam.drone !== undefined ? cam.drone : 0.12;
            const kneelEnv = Math.sin(clamp01((t - 87.20) / 2.20) * Math.PI);
            const gazeY = t < 89.4 ? lerp(-0.35, 0.45, kneelEnv) : (t < 91.5 ? -0.15 : 0.28);
            const raniY = lerp(710, 718, curDrone);
            animateCharWalk(rani04D, t, 184, 198, raniY, 85.10, 2.20, 0.25, {
              uDrone: curDrone,
              torsoRot: kneelEnv * 8,
              hipDropY: kneelEnv * 3,
              crouchThigh: -kneelEnv * 6,
              crouchShin: kneelEnv * 6,
              gazeX: 0.88,
              gazeY,
              browMode: kneelEnv > 0.3 ? 'focus' : 'happy',
              armRRot: lerp(-68, -42, kneelEnv)
            });
            badges.forEach(({ b, g, lineG, lineEl, pinDot, charWrap, ch }, idx) => {
              const pCur = st._getPlotPos(b.plotId, curDrone);
              const sx = pCur.cx + b.standDx, sy = pCur.cy + b.standDy;
              if (ch && ch.place) {
                ch.place.setAttribute('transform', `translate(${sx.toFixed(1)},${sy.toFixed(1)}) scale(0.3400)`);
              }
              const dx = (sx + b.pinDx) - b.cx, dy = (sy + b.pinDy) - b.cy;
              lineEl.setAttribute('d', `M 0 0 L ${dx.toFixed(1)} ${dy.toFixed(1)}`);
              pinDot.setAttribute('cx', dx.toFixed(1));
              pinDot.setAttribute('cy', dy.toFixed(1));
              fadeEl(charWrap, t, b.t0 - 0.10, 0.35);
              animateCharBreath(ch, t, 0.5 + idx * 0.7, { uDrone: curDrone });
              fadeEl(lineG, t, b.t0, 0.30);
              popEl(g, b.cx, b.cy, t, b.t0, { dur: 0.38, dy: 16 });
            });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 05A · 01:33.60–01:42.60 · Set C · C3 Medium · Konsol Kalibrasi Sinyal Hubungan (−3..+3 & U)
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '05A', file: 's05a.jpg', start: 93.60, end: 102.60, peakT: 102.00,
      stepActive: 2, stepDone: 1,
      build(svg) {
        const st = createStage(svg, 'shot_05A');
        drawKebunMeadow(st, 615);

        const raka = drawCharacter(st.hero, 225, 740, 0.72, 'raka', 'pointR', 1);
        raka.place.setAttribute('data-qc-asset', 'raka_05A');
        // Scaled Supporting B2B Props: Executive Dossier Case & Portable Telemetry Dock beside the B2B Signal Calibrator Console
        T.drawGardenBucket(st.hero, 345, 738, 0.72);
        T.drawSeedlingPot(st.hero, 1745, 736, 0.78, 1);

        // Sleek Deep Navy & Signature Teal B2B Signal Calibrator Console Deck
        R(395, 520, 1295, 56, '#0E1A38', 16, st.hero, { filter: 'url(#cardShadow)' });
        R(395, 520, 1295, 14, '#057A7C', 6, st.hero);
        R(415, 542, 1255, 6, '#15254E', 3, st.hero);
        LN('M 465 622 L 1625 622', '#2EB3C0', 4, st.hero, { opacity: '0.65' });

        const stageHalo = CI(470, 622, 42, 'rgba(92,225,230,0.34)', st.hero, { opacity: '0' });

        const specs = [
          { id: -3,  lbl: '-3', sub: 'Menolak',     col: '#D9534F', txt: '#FFFFFF', t0: 96.20, armA: -62 },
          { id: -2,  lbl: '-2', sub: 'Ragu',        col: '#D9534F', txt: '#FFFFFF', t0: 96.44, armA: -65 },
          { id: -1,  lbl: '-1', sub: 'Pasif',       col: '#E2A44B', txt: '#0E1329', t0: 96.68, armA: -68 },
          { id: 0,   lbl: '0',  sub: 'Netral',      col: '#8FA4BC', txt: '#0E1329', t0: 96.92, armA: -71 },
          { id: 1,   lbl: '+1', sub: 'Terbuka',     col: '#7BC67E', txt: '#0E1329', t0: 97.16, armA: -73 },
          { id: 2,   lbl: '+2', sub: 'Pendukung',   col: '#2796A3', txt: '#FFFFFF', t0: 97.40, armA: -75 },
          { id: 3,   lbl: '+3', sub: 'Strategis',   col: '#057A7C', txt: '#FFFFFF', t0: 97.64, armA: -77 },
          { id: 'U', lbl: 'U',  sub: 'Belum Kenal', col: '#F4B942', txt: '#0E1329', t0: 99.70, armA: -79 }
        ];

        const nodes = specs.map((sp, i) => {
          const cx = 470 + i * 165;
          const pG = G({ transform: `translate(${cx}, 522)`, opacity: '0' }, st.hero);
          drawMeteranPlant(pG, 0, 0, 1.15, sp.id, { withMound: true });
          const bG = G({ transform: `translate(${cx}, 622)`, opacity: '0' }, st.hero);
          R(-32, -20, 64, 40, sp.col, 20, bG, { filter: 'url(#propRimShadow)' });
          TX(0, 6, sp.lbl, 16.5, sp.txt, bG, { weight: 600 });
          TX(0, 48, sp.sub, 13.5, '#FDFEFE', bG, { weight: 600 });
          return { sp, cx, pG, bG };
        });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Langkah 2: Ukur Kekuatan Hubungan pada Skala −3 hingga +3 & Kode U',
          titleSize: 26,
          highlights: ['Langkah', '2:', 'Skala', '−3', '+3', 'Kode', 'U'],
          tIn: 0.35,
          tOut: 8.45
        }, 93.60);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady view of all 8 B2B Signal Beacons (−3..+3 & U) as Rani points sequentially
            const cam = evalCam([
              [0.00, 960, 520, 0.98],
              [4.50, 940, 522, 1.06],
              [9.00, 960, 515, 1.00]
            ], lt);
            applyMultiplaneCam(st, cam);
            let activeNode = null;
            let activeIdx = 0;
            nodes.forEach(({ sp, cx, pG, bG }, idx) => {
              popEl(pG, cx, 522, t, sp.t0, { dur: 0.36, dy: 16 });
              popEl(bG, cx, 622, t, sp.t0 + 0.06, { dur: 0.32, dy: 10 });
              if (t >= sp.t0) {
                activeNode = { sp, cx };
                activeIdx = idx;
              }
            });
            const uScan = activeNode ? (activeIdx / 7) : 0;
            animateCharBreath(raka, t, 0.25, {
              gazeX: lerp(0.35, 0.98, uScan),
              gazeY: lerp(0.35, -0.15, uScan),
              browMode: activeIdx === 7 ? 'question' : (activeIdx <= 2 ? 'ponder' : 'focus'),
              armRRot: activeNode ? activeNode.sp.armA : -54,
              foreRRot: -10
            });
            if (activeNode) {
              stageHalo.setAttribute('opacity', '1');
              stageHalo.setAttribute('cx', activeNode.cx);
            } else {
              stageHalo.setAttribute('opacity', '0');
            }
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 05B · 01:42.60–01:55.90 · Set C · Close MCU · Timbangan Bukti vs Keramahan
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '05B', file: 's05b.jpg', start: 102.60, end: 115.90, peakT: 115.20,
      stepActive: 2, stepDone: 1,
      build(svg) {
        const st = createStage(svg, 'shot_05B');
        drawKebunMeadow(st, 650);

        const rani05B = drawCharacter(st.hero, 285, 742, 0.72, 'raka', 'pointR', 1);
        rani05B.place.setAttribute('data-qc-asset', 'rani_05B');

        const scX = 1095;
        EL(scX, 682, 235, 18, 'rgba(9,14,34,0.28)', st.hero);
        R(scX - 190, 656, 380, 24, '#0E1A38', 10, st.hero, { filter: 'url(#cardShadow)' });
        R(scX - 165, 642, 330, 18, '#057A7C', 8, st.hero);
        R(scX - 42, 622, 84, 24, '#F4B942', 6, st.hero);
        R(scX - 24, 322, 48, 304, '#15254E', 12, st.hero);
        R(scX - 12, 330, 24, 288, '#2796A3', 6, st.hero, { opacity: '0.45' });
        R(scX - 30, 465, 60, 12, '#F4B942', 5, st.hero);
        R(scX - 32, 346, 64, 14, '#F4B942', 6, st.hero);

        const beamG = G({ transform: `translate(${scX}, 322)` }, st.hero);
        R(-320, -10, 640, 20, '#2796A3', 10, beamG);
        R(-300, -10, 600, 6, '#5CE1E6', 3, beamG, { opacity: '0.65' });
        CI(-310, 0, 11, '#F4B942', beamG);
        CI(310, 0, 11, '#F4B942', beamG);
        PA('M -7 0 L 0 -46 L 7 0 Z', '#F4B942', beamG);

        CI(scX, 322, 28, '#1F2855', st.hero);
        CI(scX, 322, 21, '#F4B942', st.hero);
        CI(scX, 322, 9, '#057A7C', st.hero);

        const leftPanX = scX - 310;
        const rightPanX = scX + 310;

        const leftPan = G({ transform: `translate(${leftPanX}, 472)` }, st.hero);
        LN('M 0 -150 L -75 -10 M 0 -150 L 75 -10', '#8FA4BC', 3.5, leftPan);
        PA('M -112 -10 H 112 C 96 28 -96 28 -112 -10 Z', '#1F2855', leftPan);
        R(-114, -14, 228, 7, '#F4B942', 3.5, leftPan);
        const smileWt = G({ transform: 'translate(0, -68)', opacity: '0' }, leftPan);
        drawIconCard(smileWt, 0, 0, 168, 108, 'smile', 'Keramahan ≠ Bukti', { bg: '#15254E', accent: '#D9534F', size: 13 });

        const rightPan = G({ transform: `translate(${rightPanX}, 472)` }, st.hero);
        LN('M 0 -150 L -95 -10 M 0 -150 L 95 -10', '#5CE1E6', 3.5, rightPan);
        PA('M -132 -10 H 132 C 116 32 -116 32 -132 -10 Z', '#057A7C', rightPan);
        R(-134, -14, 268, 7, '#F4B942', 3.5, rightPan);
        const weights = [
          { x: -68, y: -42, t0: 106.50, col: '#5CE1E6', lbl: 'Kontak' },
          { x:  68, y: -42, t0: 107.85, col: '#7BC67E', lbl: 'Terbuka' },
          { x:   0, y: -102, t0: 108.95, col: '#F4B942', lbl: 'Sebutan' }
        ].map((w) => {
          const g = G({ transform: `translate(${w.x},${w.y})`, opacity: '0' }, rightPan);
          R(-60, -25, 120, 50, w.col, 12, g, { filter: 'url(#propRimShadow)' });
          TX(0, 6, w.lbl, 14, '#0E1329', g, { weight: 600 });
          return { w, g };
        });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 48, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Timbang Bukti Perilaku Nyata: Kontak, Keterbukaan, dan Sebutan',
          titleSize: 25.5,
          highlights: ['Bukti', 'Perilaku', 'Kontak,', 'Keterbukaan,', 'Sebutan'],
          tIn: 0.35,
          tOut: 12.65
        }, 102.60);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Steady framing of both balance pans and Rani
            const cam = evalCam([
              [0.00, 950, 490, 0.98],
              [6.50, 965, 485, 1.06],
              [13.30, 955, 478, 1.02]
            ], lt);
            applyMultiplaneCam(st, cam);

            const t1 = easeInOutCubic(clamp01((t - 106.50) / 0.40)) * 4.5;
            const t2 = easeInOutCubic(clamp01((t - 107.85) / 0.40)) * 4.5;
            const t3 = easeInOutCubic(clamp01((t - 108.95) / 0.40)) * 4.5;
            const tiltDeg = t1 + t2 + t3;
            const rad = (tiltDeg * Math.PI) / 180;
            const dy = Math.sin(rad) * 310;
            beamG.setAttribute('transform', `translate(${scX},322) rotate(${tiltDeg.toFixed(2)})`);
            leftPan.setAttribute('transform', `translate(${leftPanX},${(472 - dy).toFixed(1)})`);
            rightPan.setAttribute('transform', `translate(${rightPanX},${(472 + dy).toFixed(1)})`);

            const uEv = clamp01((t - 106.50) / 4.50);
            const uSmile = easeInOutCubic(clamp01((t - 112.30) / 0.70));
            const headShake = (t >= 112.40 && t <= 114.80) ? Math.sin(lt * 6.2) * 0.22 : 0;
            animateCharBreath(rani05B, t, 0.35, {
              gazeX: lerp(0.65, 0.92, uEv) - uSmile * 0.18 + headShake,
              gazeY: lerp(-0.10, 0.28, uEv) - uSmile * 0.32,
              browMode: uSmile > 0.3 ? 'focus' : 'happy',
              headRot: lerp(2, 6, uEv) + headShake * 10,
              armRRot: lerp(-52, -72, uEv) + uSmile * 10,
              foreRRot: lerp(-12, -22, uEv)
            });

            weights.forEach(({ w, g }) => popEl(g, w.x, w.y, t, w.t0, { dur: 0.34, dy: -40 }));
            popEl(smileWt, 0, -68, t, 112.40, { dur: 0.36, dy: -28 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 05C · 01:55.90–02:06.15 · Set C · C2 Overhead 90° · Pod Telemetri Darma 0 & Joko +2
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '05C', file: 's05c.jpg', start: 115.90, end: 126.15, peakT: 125.45,
      stepActive: 2, stepDone: 1,
      build(svg) {
        const st = createStage(svg, 'shot_05C');
        // 90° Top-Down B2B Strategy Assessment Deck (Deep Navy & Signature Teal-Cyan Telemetry Grid)
        R(-400, -300, 2720, 1680, '#0A142C', 0, st.bgFar);
        R(-400, -300, 2720, 240, '#EBF3F5', 0, st.bgFar);
        R(-400, -70, 2720, 14, '#057A7C', 0, st.bgFar);
        R(-160, 20, 2240, 1020, '#0F1E42', 32, st.bgFar);
        R(-160, 20, 2240, 1020, 'url(#tcBlueprintPat)', 32, st.bgFar, { opacity: '0.32' });
        LN('M 560 435 L 1360 435', '#2EB3C0', 5, st.bgMid, { 'stroke-dasharray': '14 10', opacity: '0.45' });
        PA('M 1180 -200 L 2220 -200 L 1580 1200 L 540 1200 Z', 'url(#tcBeamMorning)', st.lighting, { opacity: '0.36' });

        const drawOverheadBed = (id, cx, cy, title, stage) => {
          const g = G({ transform: `translate(${cx},${cy})`, 'data-qc-asset': id }, st.hero);
          R(-230, -172, 460, 344, '#15254E', 24, g, { filter: 'url(#cardShadow)' });
          R(-220, -162, 440, 324, '#0B1736', 20, g);
          R(-206, -148, 412, 296, '#10224C', 16, g);
          R(-206, -148, 412, 10, stage === 0 ? '#6E8198' : '#2EB3C0', 5, g);
          // Concentric top-down holographic B2B radar rings
          CI(0, -10, 118, 'rgba(46,179,192,0.08)', g, { stroke: 'rgba(92,225,230,0.28)', 'stroke-width': '2', 'stroke-dasharray': '8 6' });
          CI(0, -10, 78, 'rgba(46,179,192,0.14)', g, { stroke: stage === 0 ? '#6E8198' : '#5CE1E6', 'stroke-width': '2.5' });
          [[-216, -158], [192, -158], [-216, 134], [192, 134]].forEach(([px, py]) => {
            R(px, py, 24, 24, '#057A7C', 6, g);
            CI(px + 12, py + 12, 3.8, '#5CE1E6', g);
          });
          if (stage === 0) {
            CI(0, -10, 36, '#1F2855', g, { stroke: '#8FA4BC', 'stroke-width': '3' });
            CI(0, -10, 12, '#8FA4BC', g);
          } else {
            CI(0, -10, 48, 'rgba(5,122,124,0.45)', g, { stroke: '#5CE1E6', 'stroke-width': '3.5' });
            CI(0, -10, 26, '#057A7C', g);
            CI(0, -10, 11, '#F4B942', g);
            [[-54, -44], [54, -44], [0, 48]].forEach(([bx, by]) => {
              CI(bx, by, 10, '#2EB3C0', g);
              CI(bx, by, 4.5, '#FDFEFE', g);
            });
          }
          const lbl = G({ transform: `translate(${cx},${cy - 210})`, 'data-qc-label-for': id }, st.hero);
          addTagPill(lbl, 0, 0, title, '#1F2855', '#5CE1E6', { size: 15, h: 36, w: 220 });
          return g;
        };

        drawOverheadBed('bed_darma_05C', 560, 435, 'Pak Darma · Ops', 0);
        drawOverheadBed('bed_joko_05C', 1360, 435, 'Mas Joko · Gudang', 2);

        const stake0 = G({ transform: 'translate(505, 535)', opacity: '0' }, st.hero);
        R(-52, -26, 104, 52, '#8FA4BC', 14, stake0, { filter: 'url(#propRimShadow)' });
        TX(0, 7, 'Skor 0', 18, '#0E1329', stake0, { weight: 600 });

        const stake2 = G({ transform: 'translate(1295, 535)', opacity: '0' }, st.hero);
        R(-56, -26, 112, 52, '#057A7C', 14, stake2, { filter: 'url(#propRimShadow)' });
        TX(0, 7, 'Skor +2', 18, '#FDFEFE', stake2, { weight: 600 });

        const rakaIK = drawTopDownRakaIK(st.hero, { L1: 98, L2: 90, shDx: 66, shDy: -10, bendSign: 1 });
        const heldStake = G({ transform: 'translate(14, 0) rotate(90)' }, rakaIK.propFrontG);
        const hStakeBg = R(-48, -22, 96, 44, '#8FA4BC', 12, heldStake, { filter: 'url(#propRimShadow)' });
        const hStakeTx = TX(0, 6, 'Skor 0', 16, '#0E1329', heldStake, { weight: 600 });
        R(-18, 12, 18, 9, '#FDFEFE', 4.5, heldStake);

        const IK_KEYS = [
          [115.90, 435,  890, 505, 735,  0],
          [117.60, 438,  710, 505, 560, -4],
          [118.92, 438,  706, 505, 548, -4],
          [119.65, 455,  732, 545, 588,  0],
          [121.60, 860,  748, 945, 600,  3],
          [123.80, 1228, 710, 1295, 560, -3],
          [124.75, 1228, 706, 1295, 548, -3],
          [125.45, 1245, 738, 1335, 595, -4],
          [126.15, 1252, 744, 1340, 602, -4]
        ];
        function evalIK(t) {
          if (t <= IK_KEYS[0][0]) return IK_KEYS[0];
          const last = IK_KEYS[IK_KEYS.length - 1];
          if (t >= last[0]) return last;
          for (let i = 0; i < IK_KEYS.length - 1; i++) {
            const a = IK_KEYS[i], b = IK_KEYS[i + 1];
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
            // Calm Educational Camera Drift (MEM-046): Steady overhead framing of both B2B Telemetry Pods as Rani places Skor 0 and Skor +2
            const cam = evalCam([
              [0.00, 950, 505, 0.98],
              [4.80, 935, 495, 1.06],
              [10.25, 960, 495, 1.02]
            ], lt);
            applyMultiplaneCam(st, cam);
            const [, bx, by, wx, wy, bDeg] = evalIK(t);
            updateTopDownRakaIK(rakaIK, bx, by, wx, wy, { bodyDeg: bDeg, handWorldDeg: -100, lockBodyPos: true });

            if (t < 118.92) {
              heldStake.setAttribute('opacity', '1');
              hStakeBg.setAttribute('fill', '#8FA4BC');
              hStakeTx.setAttribute('fill', '#0E1329');
              hStakeTx.textContent = 'Skor 0';
            } else if (t >= 119.75 && t < 124.75) {
              heldStake.setAttribute('opacity', '1');
              hStakeBg.setAttribute('fill', '#057A7C');
              hStakeTx.setAttribute('fill', '#FDFEFE');
              hStakeTx.textContent = 'Skor +2';
            } else {
              heldStake.setAttribute('opacity', '0');
            }
            popEl(stake0, 505, 535, t, 118.92, { dur: 0.22, dy: -6 });
            popEl(stake2, 1295, 535, t, 124.75, { dur: 0.22, dy: -6 });
          }
        };
      }
    });

    // ------------------------------------------------------------------------
    // 05D · 02:06.15–02:10.20 · Set C · Insert ECU · Konsol Bukti & Tanggal
    // ------------------------------------------------------------------------
    SCENES.push({
      id: '05D', file: 's05d.jpg', start: 126.15, end: 130.20, peakT: 129.65,
      stepActive: 2, stepDone: 1,
      build(svg) {
        const st = createStage(svg, 'shot_05D');
        drawKebunMeadow(st, 645);

        const bgBedG = G({ filter: 'url(#dofMid)' }, st.bgMid);
        R(1080, 628, 390, 64, '#15254E', 12, bgBedG);
        R(1080, 628, 390, 15, '#057A7C', 6, bgBedG);
        [1080, 1268, 1456].forEach((px) => R(px, 625, 14, 67, '#0E1A38', 3, bgBedG));
        drawMeteranPlant(bgBedG, 1345, 628, 1.85, 2, { withMound: true });
        T.drawGardenBucket(bgBedG, 1545, 688, 0.78);

        const rani05D = drawCharacter(st.hero, 295, 742, 0.72, 'raka', 'pointR', 1);
        rani05D.place.setAttribute('data-qc-asset', 'rani_05D');

        // Sleek B2B CRM Telemetry Pedestal & Evidence Display Stand
        const stakeG = G({ transform: 'translate(960, 460)' }, st.hero);
        EL(0, 285, 165, 16, 'rgba(9,14,34,0.32)', stakeG);
        PA('M -28 -245 L 0 -272 L 28 -245 L 28 282 L -28 282 Z', '#0E1A38', stakeG, { filter: 'url(#cardShadow)' });
        R(-10, -242, 8, 524, '#2EB3C0', 4, stakeG, { opacity: '0.55' });
        R(-125, 256, 250, 28, '#15254E', 12, stakeG);
        R(-110, 252, 220, 8, '#057A7C', 4, stakeG);
        [-84, 0, 84].forEach((gx) => CI(gx, 270, 4.5, '#5CE1E6', stakeG));

        const tagG = G({
          transform: 'translate(960, 415)', opacity: '0',
          'data-qc-asset': 'tag_05D',
          'data-qc-container': 'tag_05D', 'data-qc-pad-min': '40', 'data-qc-body-top': '312'
        }, st.hero);
        R(-260, -165, 520, 330, '#FDFEFE', 22, tagG, { filter: 'url(#cardShadow)' });
        R(-260, -165, 520, 62, '#057A7C', 22, tagG);
        R(-260, -125, 520, 22, '#057A7C', 0, tagG);
        CI(0, -148, 7, '#F4B942', tagG);
        TX(0, -121, 'Mas Joko · Skor +2', 22, '#FDFEFE', tagG, { weight: 600 });

        const dateRow = G({ transform: 'translate(0, -34)', opacity: '0', 'data-qc-child': 'tag_05D' }, tagG);
        R(-210, -28, 420, 56, '#EEF5FA', 12, dateRow);
        const stabDate = R(54, -14, 0, 28, 'rgba(92,225,230,0.34)', 6, dateRow, { transform: 'skewX(-6)' });
        TXS(-182, 7, 'Tanggal:', 16, '#1F2855', dateRow, { weight: 600 });
        TX(182, 7, '14 Okt', 16, '#057A7C', dateRow, { anchor: 'end', weight: 600 });

        const evRow = G({ transform: 'translate(0, 64)', opacity: '0', 'data-qc-child': 'tag_05D' }, tagG);
        R(-210, -28, 420, 56, '#E6F2FA', 12, evRow);
        const stabEv = R(8, -14, 0, 28, 'rgba(123,198,126,0.36)', 6, evRow, { transform: 'skewX(-6)' });
        TXS(-182, 7, 'Bukti Utama:', 16, '#1F2855', evRow, { weight: 600 });
        TX(182, 7, 'Rutin Telepon ✓', 16, '#057A7C', evRow, { anchor: 'end', weight: 600 });

        // Concise & Contextual Title (TC002_L3_KB3_LU3 single-line riseBlur style)
        drawAppleKeynoteText(st.ui, 960, 46, {
          align: 'center',
          variant: 'riseBlur',
          title: 'Catat Setiap Skor Bersama Tanggal & Satu Bukti Utamanya',
          titleSize: 25.5,
          highlights: ['Skor', 'Tanggal', 'Satu', 'Bukti', 'Utamanya'],
          tIn: 0.12,
          tOut: 3.65
        }, 126.15);

        return {
          st,
          update(t, lt) {
            // Calm Educational Camera Drift (MEM-046): Smooth drift on Rani & B2B CRM Evidence Tag
            const cam = evalCam([
              [0.00, 945, 485, 0.98],
              [2.10, 930, 468, 1.08],
              [4.05, 945, 472, 1.04]
            ], lt);
            applyMultiplaneCam(st, cam);
            const uEv = easeInOutCubic(clamp01((t - 127.15) / 1.40));
            animateCharBreath(rani05D, t, 0.35, {
              gazeX: lerp(0.72, 0.92, uEv),
              gazeY: lerp(-0.18, 0.15, uEv),
              browMode: 'happy',
              headRot: lerp(2, 6, uEv),
              armRRot: lerp(-58, -74, uEv),
              foreRRot: lerp(-12, -22, uEv)
            });
            const blurAmt = Math.max(0, 2.6 * (1 - easeInOutCubic(clamp01(lt / 0.65))));
            tagG.style.filter = blurAmt > 0.05 ? `blur(${blurAmt.toFixed(2)}px)` : 'none';
            popEl(tagG, 960, 415, t, 126.22, { dur: 0.36, dy: 18 });
            popEl(dateRow, 0, -34, t, 127.15, { dur: 0.32, dy: 10, noAutoExit: true });
            popEl(evRow, 0, 64, t, 127.65, { dur: 0.32, dy: 10, noAutoExit: true });
            const uStabD = easeInOutCubic(clamp01((t - 127.35) / 0.38));
            const uStabE = easeInOutCubic(clamp01((t - 127.85) / 0.42));
            stabDate.setAttribute('width', (136 * uStabD).toFixed(1));
            stabEv.setAttribute('width', (182 * uStabE).toFixed(1));
          }
        };
      }
    });
  }

  global.TC032_LU1_REGISTER_P1 = registerPart1;
})(typeof window !== 'undefined' ? window : globalThis);
