/* ============================================================================
   TC-002 · LEVEL 2 (DEVELOPING) · KB 1 · VIDEO 1 (LU 1)
   ("Merumuskan Kebutuhan Spesifik Suatu Fungsi" — 181.07s / 10 Narrative Shots)
   ----------------------------------------------------------------------------
   - Voice Over Profile: Google Gemini TTS "Leda" (Wanita, profesional, analitis,
     edukatif, dan berwibawa) @ 48 kHz, -14.0 LUFS.
   - Main Lip-Sync Protagonist: Rani (Associate Business Partner NusaNet, wanita
     profesional berkacamata & blazer teal) yang melakukan lip-sync 1:1 terhadap
     60Hz amplitude envelope suara Leda (dan berhenti lip-sync saat karakter
     lain mengucapkan kalimat kutipan langsung).
   - Visual Philosophy (Playbook Dirkom Level 2 Developing & Anti-Overstimulus):
     Minim infografis/tembok teks; mengutamakan cerita visual naratif (Show,
     Don't Tell), aksi situasi nyata (Teknisi Servis AC, Pusat Bantuan NusaNet
     menyalin manual di antara 2 sistem terputus, pengetikan rumusan 80%,
     coaching/tinjauan bersama Atasan Team Lead Nadia), ekspresi & gestur hidup,
     serta seluruh aset teranimasikan satu per satu (revealOneByOne).
   ============================================================================ */

(function (global) {
  'use strict';

  const E = global.TC032_NARRATIVE;
  const {
    PAL, clamp, clamp01, lerp, easeInOutCubic, easeOutCubic, easeOutBackSoft,
    applyActCam, applySmoothSubActDissolve,
    setA, sN, sG, sR, sCI, sEL, sPA, sLN, sTX, addGrad,
    filledQuadRibbonD,
    charScaleAt, createNarrativeActor,
    buildWorkplaceEnv, drawMetricDesk, drawDiegeticWindow,
    drawOtsDeskForeground,
    drawStoryBubble, drawContextPill, drawStepBadge
  } = E;

  // ===========================================================================
  // HELPER A: Pop-In Element One-by-One with Smooth Back-Out Scale (0% Skew)
  // ===========================================================================
  function popAt(el, lt, t0, dur = 0.42, cx = 0, cy = 0, dyFrom = 12) {
    const u = easeOutBackSoft(clamp01((lt - t0) / dur));
    const op = easeInOutCubic(clamp01((lt - t0) / (dur * 0.75)));
    if (op <= 0.002) {
      el.setAttribute('opacity', '0');
      return 0;
    }
    const sc = lerp(0.90, 1.0, u);
    const dy = (1 - easeOutCubic(clamp01((lt - t0) / dur))) * dyFrom;
    el.setAttribute('opacity', op.toFixed(3));
    if (cx !== 0 || cy !== 0 || dy !== 0 || Math.abs(sc - 1) > 0.001) {
      el.setAttribute(
        'transform',
        `translate(${(cx * (1 - sc)).toFixed(2)}, ${(cy * (1 - sc) + dy).toFixed(2)}) scale(${sc.toFixed(4)})`
      );
    } else {
      el.removeAttribute('transform');
    }
    return op;
  }

  // ===========================================================================
  // HELPER B: Active Seated Over-The-Shoulder (OTS) Character Working at Desk
  // ===========================================================================
  function drawActiveOtsDeskWorker(fgParent, defs) {
    const g = sG({ 'data-bg-fixed': '1', 'data-is-char': '1' }, fgParent);

    const deskWorkG = sG({}, g);
    sPA('M 235 776 L 675 776 L 705 898 L 205 898 Z', '#132347', deskWorkG, { opacity: '0.88' });
    sPA('M 244 782 L 548 782 L 566 862 L 226 862 Z', '#DCE6F0', deskWorkG);
    for (let r = 0; r < 4; r++) {
      const yRow = 794 + r * 15;
      for (let c = 0; c < 10; c++) {
        const kw = r === 3 && c === 4 ? 54 : 22;
        if (r === 3 && c > 4 && c < 7) continue;
        sR(248 + c * 28 - r * 2, yRow, kw, 11, '#263B63', 2.5, deskWorkG);
      }
    }
    const mouseG = sG({}, deskWorkG);
    sEL(618, 826, 20, 28, '#E8F1F7', mouseG);
    sR(616, 802, 4, 13, '#5CE1E6', 2, mouseG);

    const armL = sPA('', '#176E7A', g);
    const cuffL = sPA('', '#EBF4FA', g);
    const handLG = sG({}, g);
    sEL(0, 0, 17, 14, '#FDFEFE', handLG);
    sR(-13, -18, 5.5, 16, '#FDFEFE', 2.7, handLG, { transform: 'rotate(-8)' });
    sR(-5, -21, 5.5, 19, '#FDFEFE', 2.7, handLG, { transform: 'rotate(-2)' });
    sR(3, -20, 5.5, 18, '#FDFEFE', 2.7, handLG, { transform: 'rotate(4)' });
    sR(10, -16, 5.2, 14, '#FDFEFE', 2.5, handLG, { transform: 'rotate(10)' });
    sEL(16, -3, 5.5, 9, '#FDFEFE', handLG, { transform: 'rotate(32, 16, -3)' });

    const armR = sPA('', '#24919E', g);
    const cuffR = sPA('', '#EBF4FA', g);
    const handRG = sG({}, g);
    sEL(0, 0, 18, 15, '#FDFEFE', handRG);
    sR(-12, -19, 5.6, 17, '#FDFEFE', 2.8, handRG, { transform: 'rotate(-6)' });
    sR(-4, -22, 5.6, 20, '#FDFEFE', 2.8, handRG, { transform: 'rotate(0)' });
    sR(4, -20, 5.6, 18, '#FDFEFE', 2.8, handRG, { transform: 'rotate(5)' });
    sR(11, -16, 5.2, 14, '#FDFEFE', 2.5, handRG, { transform: 'rotate(12)' });
    sEL(-16, -3, 5.5, 9, '#FDFEFE', handRG, { transform: 'rotate(-32, -16, -3)' });

    const torsoG = sG({}, g);
    sPA('M 52 728 Q 195 708 326 736 L 368 1090 L 18 1090 Z', '#166F7B', torsoG);
    sPA('M 84 734 Q 195 718 304 742 L 336 1090 L 54 1090 Z', '#2495A3', torsoG, { opacity: '0.78' });
    sPA('M 142 712 Q 195 726 248 714 L 242 734 Q 195 746 148 732 Z', '#F4FAFD', torsoG);
    sR(24, 792, 265, 295, '#0E1B3A', 32, torsoG);
    sR(42, 812, 228, 255, '#182C59', 24, torsoG);
    sR(58, 834, 196, 16, '#122146', 8, torsoG);
    sR(58, 868, 196, 16, '#122146', 8, torsoG);
    sR(58, 902, 196, 16, '#122146', 8, torsoG);
    sPA('M 290 882 L 385 858 L 392 878 L 296 906 Z', '#101D3D', torsoG);

    const headG = sG({}, g);
    sEL(195, 736, 98, 14, 'rgba(8, 17, 38, 0.26)', headG);
    sPA('M 252 538 C 284 548 294 592 288 634 C 282 670 264 692 238 696 L 220 545 Z', '#FDFEFE', headG);
    sEL(272, 622, 12, 18, '#FDFEFE', headG);
    sEL(272, 622, 6, 10, '#DCE8F2', headG);
    sPA('M 266 604 L 302 598 L 302 605 L 266 610 Z', '#364B88', headG);
    sR(288, 586, 18, 24, '#364B88', 5, headG);
    sR(291, 589, 12, 18, '#EBF7FA', 3, headG);
    sPA(
      'M 192 456 C 148 452 94 468 70 526 C 50 574 44 654 52 722 C 55 736 72 742 98 744 C 154 749 218 748 262 740 C 282 736 292 726 292 706 C 294 646 286 588 274 542 C 254 478 222 458 192 456 Z',
      '#1F2855',
      headG
    );
    sPA('M 122 484 C 164 464 218 464 254 484 C 220 474 160 474 122 484 Z', PAL.CYAN_ELEC, headG, { opacity: '0.20' });

    return {
      el: g,
      update(lt, tSec, opts = {}) {
        const focusIdx = opts.focusIdx || 0;
        const typing = opts.typing !== false;
        const pointScreen = !!opts.pointScreen;

        const breathY = Math.sin(tSec * 2.1) * 2.5;
        const torsoLeanX = Math.sin(tSec * 1.1) * 2.0 + focusIdx * 1.8;
        torsoG.setAttribute('transform', `translate(${torsoLeanX.toFixed(2)}, ${breathY.toFixed(2)})`);

        const nodDeg = Math.sin(tSec * 3.4) * 2.2 + (focusIdx % 2 === 0 ? -1.2 : 1.4);
        const headShiftX = torsoLeanX * 1.25 + focusIdx * 3.2;
        const headShiftY = breathY * 0.9 + Math.cos(tSec * 2.8) * 1.8;
        headG.setAttribute(
          'transform',
          `translate(${headShiftX.toFixed(2)}, ${headShiftY.toFixed(2)}) rotate(${nodDeg.toFixed(2)}, 195, 620)`
        );

        const lx = 338 + (typing ? Math.sin(tSec * 8.5) * 14 : 0);
        const ly = 816 + (typing ? Math.cos(tSec * 11.0) * 5 : 0);
        armL.setAttribute('d', filledQuadRibbonD(118 + torsoLeanX, 785 + breathY, 215, 845, lx - 10, ly + 12, 26, 16));
        cuffL.setAttribute('d', filledQuadRibbonD(lx - 14, ly + 15, lx - 8, ly + 9, lx - 3, ly + 4, 15, 13, 3));
        handLG.setAttribute('transform', `translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${(28 + Math.sin(tSec * 9) * 4).toFixed(1)})`);

        let rx = 472 + Math.cos(tSec * 7.8) * 14;
        let ry = 818 + Math.sin(tSec * 10.2) * 5;
        let rRot = -18 + Math.cos(tSec * 8) * 4;
        if (pointScreen) {
          rx = 575 + focusIdx * 18 + Math.sin(tSec * 3.2) * 6;
          ry = 742 - (focusIdx % 2) * 16 + Math.cos(tSec * 3.0) * 4;
          rRot = 24;
        } else if (opts.useMouse) {
          const mx = Math.sin(tSec * 2.6) * 10 + focusIdx * 4;
          const my = Math.cos(tSec * 2.2) * 6;
          mouseG.setAttribute('transform', `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`);
          rx = 618 + mx;
          ry = 828 + my;
          rRot = -6;
        }
        armR.setAttribute('d', filledQuadRibbonD(288 + torsoLeanX, 788 + breathY, 412, 856, rx - 10, ry + 12, 27, 16));
        cuffR.setAttribute('d', filledQuadRibbonD(rx - 14, ry + 15, rx - 8, ry + 9, rx - 3, ry + 4, 15, 13, 3));
        handRG.setAttribute('transform', `translate(${rx.toFixed(1)}, ${ry.toFixed(1)}) rotate(${rRot.toFixed(1)})`);
      }
    };
  }

  // ===========================================================================
  // HELPER C: Realistic 2.5D Angled Executive Laptop & Natural Ergonomic Hands
  // ===========================================================================
  function drawRealisticDeskLaptopAndHands(heroParent, fgParent, defs, headerTitle) {
    const uid = 'lap07a';
    addGrad(defs, uid + '_chassis', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
      ['0%', '#D5E0EC'],
      ['55%', '#BACAD9'],
      ['100%', '#96A9BC']
    ]);
    addGrad(defs, uid + '_screenBezel', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
      ['0%', '#111F42'],
      ['100%', '#081126']
    ]);
    addGrad(defs, uid + '_keyWell', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
      ['0%', '#8A9EB3'],
      ['100%', '#73879D']
    ]);

    const lapG = sG({ 'data-self-tf': '1', opacity: '0' }, heroParent);

    sEL(0, 295, 650, 46, 'rgba(8, 17, 38, 0.24)', lapG);
    sPA('M -565 -235 L 565 -235 L 620 305 L -620 305 Z', 'rgba(8, 17, 38, 0.14)', lapG);

    sPA('M -554 -258 L 554 -258 L 538 148 L -538 148 Z', '#8FA4B8', lapG);
    sPA('M -548 -252 L 548 -252 L 532 144 L -532 144 Z', `url(#${uid}_screenBezel)`, lapG);
    sCI(0, -239, 3.8, '#263B66', lapG);
    sCI(0, -239, 1.6, PAL.CYAN_ELEC, lapG);

    sR(-520, -226, 1040, 352, '#F7FBFC', 8, lapG);
    sR(-520, -226, 1040, 42, PAL.NAVY_PRIMARY, 6, lapG);
    sR(-520, -186, 1040, 3, PAL.TEAL_PRIMARY, 0, lapG);
    sCI(-494, -205, 5.5, PAL.CORAL_WARN, lapG);
    sCI(-476, -205, 5.5, PAL.GOLD_ACCENT, lapG);
    sCI(-458, -205, 5.5, PAL.MINT_OK, lapG);
    sTX(0, -199, headerTitle, 14.5, PAL.WHITE, lapG, { weight: 600 });

    const screenBody = sG({}, lapG);

    sR(-410, 142, 820, 11, '#081126', 3, lapG);
    sPA('M -534 150 L 534 150 L 612 372 L -612 372 Z', `url(#${uid}_chassis)`, lapG);
    sPA('M -612 372 L 612 372 L 602 386 L -602 386 Z', '#7B90A6', lapG);
    sR(-68, 372, 136, 6, '#566B82', 3, lapG);

    sPA('M -492 162 L 492 162 L 534 286 L -534 286 Z', `url(#${uid}_keyWell)`, lapG);
    const activeKeys = [];
    const rowConfigs = [
      { y: 168, h: 18, cols: 14, spreadTop: 476 },
      { y: 190, h: 21, cols: 13, spreadTop: 485 },
      { y: 215, h: 21, cols: 12, spreadTop: 495 },
      { y: 240, h: 21, cols: 11, spreadTop: 506 },
      { y: 264, h: 18, cols: 8,  spreadTop: 516 }
    ];
    rowConfigs.forEach((rc, rIdx) => {
      const totalW = rc.spreadTop * 2;
      const cellW = totalW / rc.cols;
      for (let c = 0; c < rc.cols; c++) {
        if (rIdx === 4 && (c === 3 || c === 4)) {
          if (c === 3) {
            const kEl = sR(-totalW / 2 + c * cellW + 3, rc.y, cellW * 2 - 6, rc.h, '#17284A', 3.5, lapG);
            activeKeys.push(kEl);
          }
          continue;
        }
        const kx = -totalW / 2 + c * cellW + 3;
        const kEl = sR(kx, rc.y, cellW - 6, rc.h, '#17284A', 3.5, lapG);
        if (rIdx >= 1 && rIdx <= 3 && c >= 2 && c <= 9) activeKeys.push(kEl);
      }
    });

    sPA('M -126 296 L 126 296 L 136 362 L -136 362 Z', '#A8BACB', lapG);
    sPA('M -123 298 L 123 298 L 133 360 L -133 360 Z', '#C2D1DF', lapG);

    function buildNaturalTypingHand(side) {
      const isR = side === 'right';
      const sSign = isR ? 1 : -1;
      const hg = sG({ 'data-is-char': '1' }, fgParent);

      const forearmShadow = sPA('', 'rgba(8, 17, 38, 0.18)', hg);
      const sleeveRibbon  = sPA('', isR ? '#24919E' : '#1A7B88', hg);
      const cuffWhite     = sPA('', '#F2F9FC', hg);
      const wristBridge   = sPA('', '#FDFEFE', hg);

      const palmG = sG({}, hg);
      sEL(0, -14, 38, 42, 'rgba(8, 17, 38, 0.16)', palmG);

      const fingerLayout = isR
        ? [
            { x: -24, y: -64, w: 12.0, h: 44, rot: -4 },
            { x:  -9, y: -70, w: 12.4, h: 50, rot: -1 },
            { x:   6, y: -65, w: 11.8, h: 45, rot:  3 },
            { x:  20, y: -53, w: 10.6, h: 34, rot:  8 }
          ]
        : [
            { x: -30, y: -53, w: 10.6, h: 34, rot: -8 },
            { x: -17, y: -65, w: 11.8, h: 45, rot: -3 },
            { x:  -3, y: -70, w: 12.4, h: 50, rot:  1 },
            { x:  12, y: -64, w: 12.0, h: 44, rot:  4 }
          ];

      fingerLayout.forEach((f) => {
        sR(f.x - 1.1, f.y - 1.1, f.w + 2.2, f.h + 2.2, '#B6C7D6', (f.w + 2.2) / 2, palmG, {
          transform: `rotate(${f.rot}, ${f.x + f.w / 2}, ${f.y + f.h})`
        });
      });

      const thumbX = isR ? -36 : 22;
      const thumbRot = isR ? -26 : 26;
      sR(thumbX - 1.1, -29, 15.2, 34, '#B6C7D6', 7.6, palmG, { transform: `rotate(${thumbRot}, ${thumbX + 6}, 2)` });

      sPA('M -28 -10 C -31 -29 31 -29 28 -10 C 29 14 19 29 0 30 C -19 29 -29 14 -28 -10 Z', '#B6C7D6', palmG);
      sPA('M -26.5 -10 C -29 -27 29 -27 26.5 -10 C 27.5 13 18 27.5 0 28.5 C -18 27.5 -27.5 13 -26.5 -10 Z', '#FDFEFE', palmG);
      sEL(0, -16, 18, 5, '#F4978E', palmG, { opacity: '0.16' });

      const fEls = fingerLayout.map((f) => {
        const fg = sG({ transform: `rotate(${f.rot}, ${f.x + f.w / 2}, ${f.y + f.h})` }, palmG);
        const bar = sR(f.x, f.y, f.w, f.h, '#FDFEFE', f.w / 2, fg);
        const nail = sR(f.x + 2.0, f.y + 2.5, f.w - 4.0, 6.5, '#F2F7FA', (f.w - 4.0) / 2, fg);
        return { bar, nail, baseY: f.y };
      });

      const thumbEl = sR(thumbX, -28, 13.0, 32, '#FDFEFE', 6.5, palmG, {
        transform: `rotate(${thumbRot}, ${thumbX + 6}, 2)`
      });

      return {
        update(wristX, wristY, tSec, phaseOff = 0) {
          const anchorX = isR ? 1235 : 685;
          const anchorY = 1135;
          const ctrlX = (anchorX + wristX) * 0.5 + sSign * 14;
          const ctrlY = (anchorY + wristY) * 0.5 + 10;

          const dx = wristX - ctrlX, dy = wristY - ctrlY;
          const dl = Math.max(1, Math.hypot(dx, dy));
          const ux = dx / dl, uy = dy / dl;

          const sleeveEndX = wristX - ux * 36, sleeveEndY = wristY - uy * 36;
          const cuffEndX   = wristX - ux * 20, cuffEndY   = wristY - uy * 20;

          forearmShadow.setAttribute('d', filledQuadRibbonD(anchorX + 6, anchorY + 8, ctrlX + 6, ctrlY + 8, wristX + 6, wristY + 8, 42, 21));
          sleeveRibbon.setAttribute('d', filledQuadRibbonD(anchorX, anchorY, ctrlX, ctrlY, sleeveEndX, sleeveEndY, 42, 26));
          cuffWhite.setAttribute('d', filledQuadRibbonD(sleeveEndX, sleeveEndY, (sleeveEndX + cuffEndX) * 0.5, (sleeveEndY + cuffEndY) * 0.5, cuffEndX, cuffEndY, 24, 21, 3));
          wristBridge.setAttribute('d', filledQuadRibbonD(cuffEndX, cuffEndY, (cuffEndX + wristX) * 0.5, (cuffEndY + wristY) * 0.5, wristX, wristY, 19.5, 18.5, 3));

          const ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          palmG.setAttribute('transform', `translate(${wristX.toFixed(1)}, ${wristY.toFixed(1)}) rotate(${ang.toFixed(1)})`);

          fEls.forEach((fe, fi) => {
            const strokeTap = Math.sin(tSec * 13.5 + fi * 1.85 + phaseOff) * 3.6;
            fe.bar.setAttribute('y', (fe.baseY + strokeTap).toFixed(1));
            fe.nail.setAttribute('y', (fe.baseY + 2.5 + strokeTap).toFixed(1));
          });
          const thumbTap = Math.max(0, Math.sin(tSec * 6.5 + phaseOff)) * 2.5;
          thumbEl.setAttribute('y', (-28 + thumbTap).toFixed(1));
        }
      };
    }

    const handL = buildNaturalTypingHand('left');
    const handR = buildNaturalTypingHand('right');

    return {
      el: lapG,
      body: screenBody,
      update(lt, tSec) {
        const u = easeInOutCubic(clamp01((lt - 0.15) / 0.42));
        lapG.setAttribute('opacity', clamp01(u * 1.35).toFixed(3));
        lapG.setAttribute('transform', `translate(960, ${(368 + (1 - u) * 10).toFixed(1)}) scale(${lerp(0.96, 1.0, u).toFixed(4)})`);

        activeKeys.forEach((kEl, ki) => {
          const active = Math.sin(tSec * 11.5 + ki * 2.3) > 0.84;
          kEl.setAttribute('fill', active ? PAL.TEAL_BRIGHT : '#17284A');
        });

        const lx = 772 + Math.sin(tSec * 5.2) * 11;
        const ly = 638 + Math.cos(tSec * 6.4) * 4;
        const rx = 1148 + Math.cos(tSec * 5.2) * 11;
        const ry = 638 + Math.sin(tSec * 6.4) * 4;
        handL.update(lx, ly, tSec, 0.0);
        handR.update(rx, ry, tSec, 1.6);
      }
    };
  }

  // ===========================================================================
  // SHOTS 01A .. 10A (181.07s / 5432 frames)
  // ===========================================================================
  const SHOTS = [
    // =========================================================================
    // 01A (0.00 - 24.10s):
    //   Opening Story: Sinta (Pusat Bantuan) Overwhelmed with Vague Complaint
    //   "Antrean keluhan tidak pernah habis, kami butuh dukungan." -> Split-screen
    //   Riko (TI) confused because the request is vague -> Rani (Main Lip-Sync
    //   Protagonist matching Leda's voice) introduces the 4 steps!
    // =========================================================================
    {
      id: '01A', file: 's01a.jpg', scene: 'SC01 · Keluhan Umum yang Masih Kabur',
      title: 'Pusat Bantuan Kewalahan ("Kami Butuh Dukungan!") → Fungsi Lain Bingung → 4 Langkah Spesifik',
      setSetup: 'Full-Screen Pusat Bantuan → Split-Screen dengan Fungsi TI → Rani Memperkenalkan 4 Langkah',
      size: 'Full-Screen Workplace → Split-Screen → Guided 4-Step Roadmap', angle: 'Eye-level 35mm',
      camMove: 'Calm Full-Screen Helpdesk → Smooth Split-Screen Reveal → Guided Focus on Rani & 4 Steps', lens: '35mm',
      start: 0.00, end: 24.10, inT: 5.50, midT: 13.50, peakT: 21.50, transMode: 'portalZoomScreen',
      sfx: [
        { t: 1.20,  type: 'phone',    x: 420,  label: '01A Helpdesk queue phone alert' },
        { t: 3.65,  type: 'sub_pop',  x: 420,  label: '01A Sinta complaint bubble: Antrean keluhan tidak pernah habis' },
        { t: 11.10, type: 'whoosh',   x: 960,  label: '01A Split-screen opens IT confused by vague request' },
        { t: 13.60, type: 'cross',    x: 1380, label: '01A Kebutuhan masih kabur' },
        { t: 18.20, type: 'card_pop', x: 520,  label: '01A 4 Langkah mengubah keluhan menjadi kebutuhan spesifik' }
      ],
      camKfs: [
        [0.00,  960, 540, 1.00],
        [24.10, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const clipLId = 'split01L_' + idx, clipRId = 'split01R_' + idx;
        const cpL = sN('clipPath', { id: clipLId }, defs);
        const clipLRect = sR(-700, -400, 2620, 1880, '#000', 0, cpL);
        const cpR = sN('clipPath', { id: clipRId }, defs);
        const clipRRect = sR(1920, -400, 0, 1880, '#000', 0, cpR);

        const leftHost  = sG({ 'clip-path': `url(#${clipLId})` }, camG);
        const rightHost = sG({ 'clip-path': `url(#${clipRId})`, display: 'none' }, camG);

        const envL = buildWorkplaceEnv(leftHost, defs, idx, 'rani_desk_office', {
          vp: { x: 520, y: 452 }, windowAlign: 'left', clockHour: 9.0, noDoor: true, noSign: true
        });
        const envR = buildWorkplaceEnv(rightHost, defs, idx, 'nadia_huddle_room', {
          vp: { x: 1440, y: 452 }, windowAlign: 'right', clockHour: 9.0, noDoor: true, noSign: true
        });

        const dividerG = sG({ opacity: '0' }, camG);
        sR(955, -260, 10, 1600, PAL.NAVY_DARKEST, 0, dividerG);
        sR(958, -260, 4,  1600, PAL.TEAL_BRIGHT, 0, dividerG);

        // Left Panel: Sinta (Helpdesk Coordinator) overwhelmed at desk + Rani (Protagonist) listening & analyzing
        const scSinta = charScaleAt(822, envL.horizonY, 164);
        const scRani  = charScaleAt(826, envL.horizonY, 166);
        const sinta = createNarrativeActor(envL.hero, defs, 'sinta', 315, 822, scSinta, { initDir: 0.62 });
        drawMetricDesk(envL.hero, 355, 832, envL.horizonY, {
          widthCm: 136, laptop: true, laptopOffset: 76, phone: true, phoneOffset: -95, phoneAlert: true
        });
        const rani = createNarrativeActor(envL.hero, defs, 'rani', 665, 826, scRani, { initDir: -0.55 });

        // Visual illustration of piled-up red ticket alerts on Sinta's desk (0% wall of text!)
        const ticketAlertG = sG({ 'data-self-tf': '1', opacity: '0' }, envL.uiG);
        sR(88, 345, 225, 106, '#FFF0EE', 16, ticketAlertG);
        sR(88, 345, 225, 32, PAL.CORAL_DARK, 12, ticketAlertG);
        sTX(200, 366, 'PUSAT BANTUAN', 12.0, PAL.WHITE, ticketAlertG, { weight: 700 });
        sCI(130, 412, 22, PAL.CORAL_WARN, ticketAlertG);
        sTX(130, 418, '99+', 14.5, PAL.WHITE, ticketAlertG, { weight: 700 });
        sTX(162, 405, 'Antrean Tiket', 14.2, PAL.NAVY_PRIMARY, ticketAlertG, { anchor: 'start', weight: 700 });
        sTX(162, 428, 'Menumpuk !', 13.0, PAL.CORAL_DARK, ticketAlertG, { anchor: 'start', weight: 700 });

        // Sinta's Pop-Up Speech Bubble (3.65 - 10.50s)
        const bubSinta = drawStoryBubble(
          envL.uiG, 365, 215,
          '"Antrean keluhan tidak pernah habis,"',
          '"kami butuh dukungan!"',
          'downLeft',
          { bg: '#FFF0EE', col1: PAL.CORAL_DARK, col2: PAL.NAVY_PRIMARY, dotCol: PAL.CORAL_WARN }
        );

        // Right Panel: Riko (Fungsi Teknologi Informasi) confused by the vague request (11.0 - 16.4s)
        const scRiko = charScaleAt(822, envR.horizonY, 170);
        const riko = createNarrativeActor(envR.hero, defs, 'riko', 1535, 822, scRiko, { initDir: -0.62 });
        drawMetricDesk(envR.hero, 1505, 832, envR.horizonY, { widthCm: 142, laptop: true, laptopOffset: -84 });

        const bubRiko = drawStoryBubble(
          envR.uiG, 1455, 215,
          'Fungsi Lain Bingung Menindaklanjuti:',
          '"Butuh dukungan apa? Kebutuhannya masih kabur!"',
          'downRight',
          { isThought: true, bg: PAL.WHITE, col1: PAL.NAVY_PRIMARY, col2: PAL.CORAL_DARK, dotCol: PAL.AMBER_WARM }
        );

        const vagueCard = sG({ 'data-self-tf': '1', opacity: '0' }, envR.uiG);
        sR(1020, 360, 265, 118, '#FFF4E6', 16, vagueCard);
        sR(1020, 360, 265, 32, PAL.AMBER_WARM, 12, vagueCard);
        sTX(1152, 381, 'KELUHAN MASIH KABUR ✗', 12.2, PAL.NAVY_DARKEST, vagueCard, { weight: 700 });
        sCI(1067, 430, 22, PAL.CORAL_WARN, vagueCard);
        sTX(1067, 437, '?', 20, PAL.WHITE, vagueCard, { weight: 700 });
        sTX(1103, 424, 'Belum Spesifik', 15.0, PAL.NAVY_PRIMARY, vagueCard, { anchor: 'start', weight: 700 });
        sTX(1103, 448, 'Sulit Ditindaklanjuti', 12.8, PAL.CORAL_DARK, vagueCard, { anchor: 'start', weight: 600 });

        // 4-Step Visual Roadmap Pills popping ONE BY ONE (16.8 - 24.1s)
        const stepPills = [
          { t0: 17.80, y: 310, col: PAL.TEAL_PRIMARY, txt: '1. Gali Lewat Percakapan 💬' },
          { t0: 18.85, y: 376, col: PAL.TEAL_BRIGHT,  txt: '2. Pilah Gejala, Isu & Kebutuhan 🔍' },
          { t0: 19.90, y: 442, col: PAL.MINT_DARK,    txt: '3. Tulis Rumusan & Ukuran 📝' },
          { t0: 21.10, y: 508, col: PAL.NAVY_PRIMARY, txt: '4. Periksa & Tinjauan Atasan ✓' }
        ].map((sp) => {
          const g = sG({ 'data-self-tf': '1', opacity: '0' }, envR.uiG);
          sR(1010, sp.y, 350, 52, sp.col, 26, g);
          sTX(1185, sp.y + 32, sp.txt, 14.0, PAL.WHITE, g, { weight: 700 });
          return { g, t0: sp.t0, cx: 1185, cy: sp.y + 26 };
        });

        return {
          tick(lt, t) {
            // Split screen opens at lt = 10.85s ("Namun, fungsi lain belum bisa menindaklanjutinya...")
            const uSplit = easeInOutCubic(clamp01((lt - 10.85) / 0.75));
            const seamX = lerp(1920, 960, uSplit);
            rightHost.setAttribute('display', uSplit > 0.01 ? 'block' : 'none');
            clipLRect.setAttribute('width', Math.max(0, seamX + 700).toFixed(1));
            clipRRect.setAttribute('x', seamX.toFixed(1));
            clipRRect.setAttribute('width', Math.max(0, 2620 - seamX).toFixed(1));
            dividerG.setAttribute('opacity', uSplit.toFixed(3));

            // Sinta speaks the quoted complaint (3.65..6.65s); Rani lip-syncs to Leda VO everywhere else!
            const sintaQuoting = lt >= 3.60 && lt <= 6.70;
            sinta.update({
              t,
              sitAmt: 1.0,
              uBodyDir: 0.62,
              mood: lt < 16.5 ? 'concerned' : 'focused',
              sweat: lt < 11.0,
              gesture: sintaQuoting ? 'explain' : 'typeDesk',
              isSpeaking: sintaQuoting,
              nodAmt: sintaQuoting ? 2.6 : 1.0
            });

            const raniToViewer = lt >= 16.30;
            const turnRani = raniToViewer
              ? rani.evalStaggeredTurn(lt, 16.30, 0.70, -0.55, 0.25)
              : { uBodyDir: -0.55, uHeadDir: -0.55, uGaze: -0.60, uBangs: -0.55, uBackHair: -0.55 };

            rani.update({
              t,
              sitAmt: 0,
              ...turnRani,
              mood: raniToViewer ? 'smile' : 'focused',
              gesture: raniToViewer ? 'pointR' : 'explain',
              propL: 'folder',
              isSpeaking: !sintaQuoting,
              nodAmt: 2.0
            });

            if (uSplit > 0.01) {
              riko.update({
                t: t + 0.5,
                sitAmt: 1.0,
                uBodyDir: -0.62,
                mood: lt < 16.8 ? 'concerned' : 'smile',
                gesture: lt < 16.8 ? 'chinPonder' : 'explain',
                isSpeaking: false,
                nodAmt: 1.6
              });
            }

            popAt(ticketAlertG, lt, 0.85, 0.42, 200, 398);
            bubSinta.show(lt, 3.55, 10.65);
            bubRiko.show(lt, 11.15, 17.20);
            if (lt >= 17.40) {
              vagueCard.setAttribute('opacity', '0');
            } else {
              popAt(vagueCard, lt, 12.80, 0.42, 1167, 419);
            }
            stepPills.forEach((sp) => {
              popAt(sp.g, lt, sp.t0, 0.40, sp.cx, sp.cy);
            });
          }
        };
      }
    },

    // =========================================================================
    // 02A (24.10 - 45.00s):
    //   Analogi Nyata Tukang Servis AC (Sejak Kapan, Bunyinya Apa, Ruangan Mana)
    //   -> 5 Pertanyaan Kebutuhan Spesifik (Siapa, Apa, Untuk Apa, Kapan, Ukuran)
    // =========================================================================
    {
      id: '02A', file: 's02a.jpg', scene: 'SC02 · Analogi Servis AC & 5 Pertanyaan Spesifik',
      title: 'Adegan Tukang Servis AC Memeriksa Gejala → 5 Pertanyaan Kebutuhan Spesifik',
      setSetup: 'Ruang Kantor dengan Unit AC Bermasalah, Teknisi Servis AC Joko & Rani',
      size: 'Wide Narrative Scene → Guided 5 Questions → Wide', angle: 'Eye-level 35mm',
      camMove: 'Calm Wide z1.00 (Teknisi AC) → Smooth Pan/Push z1.12 (5 Pertanyaan Spesifik) → Pull-Back z1.00', lens: '35mm',
      start: 24.10, end: 45.00, inT: 28.50, midT: 36.50, peakT: 43.20, transMode: 'glassMullionPan',
      sfx: [
        { t: 26.65, type: 'card_pop', x: 850,  label: '02A Teknisi Servis AC memeriksa unit' },
        { t: 28.30, type: 'sub_pop',  x: 850,  label: '02A Tanya 1: Sejak kapan?' },
        { t: 29.65, type: 'sub_pop',  x: 850,  label: '02A Tanya 2: Bunyinya seperti apa?' },
        { t: 30.60, type: 'sub_pop',  x: 850,  label: '02A Tanya 3: Di ruangan mana?' },
        { t: 39.52, type: 'tick',     x: 1320, label: '02A 1. Siapa' },
        { t: 40.39, type: 'tick',     x: 1320, label: '02A 2. Apa' },
        { t: 40.80, type: 'tick',     x: 1320, label: '02A 3. Untuk apa' },
        { t: 41.60, type: 'tick',     x: 1320, label: '02A 4. Kapan' },
        { t: 42.25, type: 'check',    x: 1320, label: '02A 5. Bagaimana mengukurnya' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [10.50, 960,  540, 1.00],
        [12.20, 1035, 495, 1.12],
        [19.40, 1035, 495, 1.12],
        [20.50, 960,  540, 1.00],
        [20.90, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', {
          solidBoardWall: true, noDoor: true, noSign: true, clockHour: 9.15
        });

        // Visual Wall-Mounted Split AC Unit on the Upper Left Back Wall (x = 460..760, y = 315..395)
        const acUnitG = sG({}, env.bgMid);
        sR(468, 318, 284, 74, 'rgba(8,17,38,0.16)', 14, acUnitG);
        sR(462, 312, 284, 72, PAL.WHITE, 12, acUnitG);
        sR(476, 364, 256, 12, '#BDCEDB', 4, acUnitG);
        sCI(722, 334, 6, PAL.CORAL_WARN, acUnitG);
        // Animated rattle/buzz waves coming from the malfunctioning AC unit!
        const acBuzzG = sG({}, acUnitG);
        sPA('M 442 325 L 424 315 L 434 338 L 416 334', 'none', acBuzzG, { stroke: PAL.CORAL_WARN, 'stroke-width': '3', 'stroke-linecap': 'round' });
        sPA('M 764 325 L 782 315 L 772 338 L 790 334', 'none', acBuzzG, { stroke: PAL.CORAL_WARN, 'stroke-width': '3', 'stroke-linecap': 'round' });
        sR(545, 324, 118, 24, '#FDEEEE', 12, acUnitG);
        sTX(604, 341, 'AC BERISIK !', 11.5, PAL.CORAL_DARK, acUnitG, { weight: 700 });

        // Characters on the Floor: Rani (x = 410, y = 832) & AC Technician Joko (x = 685, y = 832)
        const sc = charScaleAt(832, env.horizonY, 166);
        const rani = createNarrativeActor(env.hero, defs, 'rani', 410, 832, sc, { initDir: 0.65 });
        const joko = createNarrativeActor(env.hero, defs, 'joko', 685, 832, sc * 1.02, { initDir: -0.62 });

        // 3 Visual Diagnostic Badges from the AC Technician placed at x=855..1125 (clear of Joko's head!)
        const acQuestions = [
          { t0: 4.10, y: 340, icon: '🗓️', q: '1. Sejak Kapan?', a: 'Sejak kemarin siang' },
          { t0: 5.55, y: 420, icon: '🔊', q: '2. Bunyinya Apa?', a: 'Kompresor berdengung' },
          { t0: 6.45, y: 500, icon: '📍', q: '3. Ruangan Mana?', a: 'Ruang Server Lt. 3' }
        ].map((aq) => {
          const g = sG({ 'data-self-tf': '1', opacity: '0' }, env.uiG);
          sR(855, aq.y, 268, 66, PAL.WHITE, 14, g);
          sR(855, aq.y, 8, 66, PAL.AMBER_WARM, 4, g);
          sCI(889, aq.y + 33, 18, '#FFF4E0', g);
          sTX(889, aq.y + 39, aq.icon, 15, PAL.NAVY_PRIMARY, g);
          sTX(917, aq.y + 28, aq.q, 14.0, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 700 });
          sTX(917, aq.y + 50, aq.a, 12.2, PAL.TEAL_DARK, g, { anchor: 'start', weight: 600 });
          return { g, t0: aq.t0, cx: 989, cy: aq.y + 33 };
        });

        // Right Side: Visual 5-Question Requirement Board (Minimalist Icon Cards popping 1-by-1!)
        // VO: "cukup menjawab lima pertanyaan, yaitu siapa (39.52s -> lt=15.42s), apa (40.39s -> lt=16.29s),
        //      untuk apa (40.80s -> lt=16.70s), kapan (41.60s -> lt=17.50s), dan bagaimana mengukurnya (42.23s -> lt=18.13s)"
        const qBoard = drawDiegeticWindow(env.uiG, 1335, 425, 650, 495, '5 PERTANYAAN KEBUTUHAN SPESIFIK', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.TEAL_BRIGHT
        });

        const fiveQs = [
          { t0: 15.35, y: -165, col: PAL.TEAL_PRIMARY, num: '1. SIAPA',     desc: 'Fungsi / pihak mana yang membutuhkan?' },
          { t0: 16.25, y:  -92, col: PAL.TEAL_BRIGHT,  num: '2. APA',       desc: 'Dukungan spesifik apa yang diperlukan?' },
          { t0: 16.70, y:  -19, col: PAL.NAVY_PRIMARY, num: '3. UNTUK APA', desc: 'Tujuan & dampak kerja apa yang disasar?' },
          { t0: 17.48, y:   54, col: PAL.AMBER_WARM,   num: '4. KAPAN',     desc: 'Batas waktu yang realistis & terkonfirmasi' },
          { t0: 18.12, y:  127, col: PAL.MINT_DARK,    num: '5. UKURAN ✓',  desc: 'Bagaimana mengukur keberhasilannya?' }
        ].map((fq) => {
          const g = sG({ opacity: '0' }, qBoard.body);
          sR(-296, fq.y, 592, 60, PAL.WHITE, 12, g);
          sR(-296, fq.y, 165, 60, fq.col, 12, g);
          sTX(-213, fq.y + 36, fq.num, 14.5, fq.col === PAL.AMBER_WARM ? PAL.NAVY_DARKEST : PAL.WHITE, g, { weight: 700 });
          sTX(-112, fq.y + 36, fq.desc, 13.8, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 600 });
          return { g, t0: fq.t0, cy: fq.y + 30 };
        });

        return {
          tick(lt, t) {
            // AC unit vibration effect
            const vibX = Math.sin(t * 28) * 1.8;
            const vibY = Math.cos(t * 24) * 1.2;
            acBuzzG.setAttribute('transform', `translate(${vibX.toFixed(1)}, ${vibY.toFixed(1)})`);

            const focusFive = lt >= 11.2;
            rani.update({
              t,
              sitAmt: 0,
              uBodyDir: 0.65,
              uHeadDir: focusFive ? 0.78 : 0.60,
              uGaze: focusFive ? 0.85 : 0.65,
              mood: 'smile',
              gesture: focusFive ? 'pointR' : 'explain',
              propL: 'folder',
              isSpeaking: true,
              nodAmt: 2.0
            });

            joko.update({
              t: t + 0.6,
              sitAmt: 0,
              uBodyDir: focusFive ? 0.55 : -0.62,
              mood: 'focused',
              gesture: lt >= 2.5 && lt < 9.5 ? 'pointL' : 'explain',
              propR: 'clipboard',
              isSpeaking: false,
              nodAmt: 1.8
            });

            acQuestions.forEach((aq) => {
              if (lt >= 10.75) {
                aq.g.setAttribute('opacity', '0');
              } else {
                popAt(aq.g, lt, aq.t0, 0.40, aq.cx, aq.cy);
              }
            });

            qBoard.pop(lt, 11.0);
            fiveQs.forEach((fq) => {
              popAt(fq.g, lt, fq.t0, 0.38, 0, fq.cy, 8);
            });
          }
        };
      }
    },

    // =========================================================================
    // 03A (45.00 - 64.10s):
    //   Langkah 1: Gali Lewat Percakapan, Rangkum & Konfirmasi, serta Libatkan
    //   Anggota Tim Lapangan (Bram) yang Tahu Rincian Nyata!
    // =========================================================================
    {
      id: '03A', file: 's03a.jpg', scene: 'SC03 · Langkah 1: Gali Lewat Percakapan & Tim',
      title: 'Langkah 1 — Gali Lewat Percakapan, Rangkum Pemahaman & Libatkan Anggota Tim Lapangan',
      setSetup: 'Ruang Diskusi Pusat Bantuan: Rani Berdialog dengan Koordinator Sinta & Agen Lapangan Bram',
      size: 'Medium Two-Shot → Three-Shot Team Involvement', angle: 'Eye-level 35mm',
      camMove: 'Calm Medium z1.00 (Rani & Sinta) → Guided Pan Right z1.08 (Anggota Tim Bram Masuk) → Wide z1.00', lens: '35mm',
      start: 45.00, end: 64.10, inT: 48.50, midT: 56.50, peakT: 61.80, transMode: 'rackFocusDissolve',
      sfx: [
        { t: 45.45, type: 'tick',     x: 160,  label: '03A Step 1/4 badge: Gali Lewat Percakapan' },
        { t: 48.95, type: 'sub_pop',  x: 620,  label: '03A Tanya: Apa terjadi & siapa terdampak?' },
        { t: 55.50, type: 'check',    x: 620,  label: '03A Rangkum pemahaman & minta konfirmasi' },
        { t: 59.30, type: 'footstep', x: 1320, label: '03A Anggota tim Bram bergabung memberi rincian teknis' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [13.50, 960,  540, 1.00],
        [15.00, 1020, 520, 1.06],
        [18.10, 1020, 520, 1.06],
        [19.10, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'nadia_huddle_room', {
          solidBoardWall: true, signSide: 'R', sDoorA: 2.08, sDoorB: 2.65
        });
        drawStepBadge(env.uiG, 1, 4, 'Langkah 1: Gali Lewat Percakapan');

        // Rani (x = 450, y = 834) & Sinta (x = 760, y = 834) standing around huddle table + Frontline Agent Bram (x = 1280, y = 834)
        const sc = charScaleAt(834, env.horizonY, 166);
        const rani  = createNarrativeActor(env.hero, defs, 'rani',  450,  834, sc, { initDir: 0.65 });
        const sinta = createNarrativeActor(env.hero, defs, 'sinta', 760,  834, sc * 0.99, { initDir: -0.60 });
        const bram  = createNarrativeActor(env.hero, defs, 'bram',  1340, 834, sc * 1.03, { initDir: -0.68 });

        // Huddle Table between Rani & Sinta
        const tblG = sG({}, env.hero);
        sEL(605, 840, 74, 10, 'rgba(8,17,38,0.18)', tblG);
        sR(599, 738, 12, 102, '#182C56', 4, tblG);
        sR(562, 830, 86, 10, '#101D3B', 5, tblG);
        sR(525, 728, 160, 14, PAL.OAK_LIGHT, 6, tblG);
        sR(548, 718, 52, 10, PAL.WHITE, 2, tblG);

        // 4 Visual Inquiry Bubbles popping ONE BY ONE (48.95s..53.50s -> lt = 3.95..8.50s)
        const inqSpecs = [
          { t0: 3.95, x: 865,  y: 255, icon: '❓', title: '1. Apa yang Terjadi?',   sub: 'Keluhan & antrean menumpuk' },
          { t0: 5.60, x: 1155, y: 255, icon: '👥', title: '2. Siapa Terdampak?',    sub: 'Agen & pelanggan internet' },
          { t0: 6.90, x: 865,  y: 350, icon: '🗓️', title: '3. Sejak Kapan?',        sub: '2 bulan terakhir ini' },
          { t0: 7.60, x: 1155, y: 350, icon: '🎯', title: '4. Hasil Diharapkan?',   sub: 'Tiket cepat selesai 1 hari' }
        ];
        const inqCards = inqSpecs.map((iq) => {
          const g = sG({ 'data-self-tf': '1', opacity: '0' }, env.uiG);
          sR(iq.x, iq.y, 265, 78, PAL.WHITE, 14, g);
          sR(iq.x, iq.y, 8, 78, PAL.TEAL_PRIMARY, 4, g);
          sCI(iq.x + 36, iq.y + 39, 19, '#E8F6F8', g);
          sTX(iq.x + 36, iq.y + 45, iq.icon, 15, PAL.NAVY_PRIMARY, g);
          sTX(iq.x + 66, iq.y + 33, iq.title, 14.0, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 700 });
          sTX(iq.x + 66, iq.y + 56, iq.sub, 12.2, PAL.SLATE_COOL, g, { anchor: 'start', weight: 600 });
          return { g, t0: iq.t0, cx: iq.x + 132, cy: iq.y + 39 };
        });

        // Summary & Confirmation Badge (55.49s -> lt = 10.49s)
        const confirmCard = sG({ 'data-self-tf': '1', opacity: '0' }, env.uiG);
        sR(865, 448, 555, 68, '#EAF8F4', 16, confirmCard);
        sCI(905, 482, 20, PAL.MINT_OK, confirmCard);
        sTX(905, 488, '✓', 16, PAL.NAVY_DARKEST, confirmCard, { weight: 700 });
        sTX(940, 476, 'Rangkum Pemahaman & Minta Konfirmasi ✓', 15.0, PAL.MINT_DARK, confirmCard, { anchor: 'start', weight: 700 });
        sTX(940, 498, 'Pastikan fungsi membenarkan rincian sebelum melangkah', 12.6, PAL.NAVY_PRIMARY, confirmCard, { anchor: 'start', weight: 600 });

        // Frontline Team Member Bram's Pop-Up Bubble (59.29s -> lt = 14.29s: "Libatkan juga anggota tim...")
        const bubBram = drawStoryBubble(
          env.uiG, 1185, 225,
          'Anggota Tim Pelaksana (Bram):',
          '"Di meja agen, kami harus salin tiket manual ke 2 sistem!"',
          'downRight',
          { bg: '#FFF8E7', col1: PAL.NAVY_PRIMARY, col2: PAL.TEAL_DARK, dotCol: PAL.AMBER_WARM }
        );

        return {
          tick(lt, t) {
            const bramActive = lt >= 14.10;
            const uBramWalk = easeInOutCubic(clamp01((lt - 13.80) / 1.35));
            const bx = lerp(1420, 1225, uBramWalk);
            bram.setPlace(bx, 834, sc * 1.03, clamp01((lt - 13.60) / 0.45));
            bram.update({
              t: t + 0.8,
              walkAmt: (lt >= 13.80 && lt < 15.15) ? (1 - uBramWalk) : 0,
              uBodyDir: -0.68,
              mood: 'focused',
              gesture: bramActive ? 'explain' : 'idle',
              propL: 'clipboard',
              isSpeaking: false,
              nodAmt: bramActive ? 2.4 : 0
            });

            rani.update({
              t,
              sitAmt: 0,
              uBodyDir: 0.65,
              uHeadDir: bramActive ? 0.78 : 0.65,
              uGaze: bramActive ? 0.85 : 0.70,
              mood: lt >= 10.5 ? 'smile' : 'focused',
              gesture: lt < 3.8 ? 'idle' : 'explain',
              propL: 'folder',
              propR: 'pen',
              isSpeaking: true,
              nodAmt: 2.2
            });

            sinta.update({
              t: t + 0.4,
              sitAmt: 0,
              uBodyDir: bramActive ? 0.55 : -0.60,
              uHeadDir: bramActive ? 0.65 : -0.60,
              mood: lt >= 10.5 ? 'smile' : 'focused',
              gesture: 'explain',
              isSpeaking: false,
              nodAmt: 2.0
            });

            inqCards.forEach((ic) => {
              if (lt >= 13.35) {
                ic.g.setAttribute('opacity', '0');
              } else {
                popAt(ic.g, lt, ic.t0, 0.40, ic.cx, ic.cy);
              }
            });
            if (lt >= 13.35) {
              confirmCard.setAttribute('opacity', '0');
            } else {
              popAt(confirmCard, lt, 10.45, 0.42, 1142, 482);
            }
            bubBram.show(lt, 14.30, 19.00);
          }
        };
      }
    },

    // =========================================================================
    // 04A (64.10 - 74.80s):
    //   Kasus Pusat Bantuan NusaNet: Laporan Gangguan Naik +30% & Waktu
    //   Penyelesaian Memanjang dari 1 Hari Menjadi 3 Hari!
    // =========================================================================
    {
      id: '04A', file: 's04a.jpg', scene: 'SC03 · Ilustrasi Kasus Pusat Bantuan NusaNet',
      title: 'Kasus Pusat Bantuan NusaNet: Laporan Gangguan Naik +30% & Penyelesaian 1 Hari → 3 Hari',
      setSetup: 'Ruang Operasional Pusat Bantuan NusaNet + Visual Metrik Gangguan & Kalender SLA',
      size: 'Wide Operational Stage → Guided Metric Focus', angle: 'Eye-level 35mm',
      camMove: 'Calm Wide z1.00 → Guided Push-In z1.14 (+30% & 1→3 Hari) → Settle z1.04', lens: '35mm',
      start: 64.10, end: 74.80, inT: 66.80, midT: 70.50, peakT: 73.80, transMode: 'portalZoomScreen',
      sfx: [
        { t: 67.00, type: 'warn',     x: 840,  label: '04A Laporan gangguan naik +30%' },
        { t: 69.30, type: 'card_pop', x: 1320, label: '04A Waktu penyelesaian memanjang 1 hari -> 3 hari' }
      ],
      camKfs: [
        [0.00, 960,  540, 1.00],
        [2.40, 960,  540, 1.00],
        [3.80, 1040, 485, 1.12],
        [9.80, 1040, 485, 1.12],
        [10.70, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', {
          solidBoardWall: true, signSide: 'L', sDoorA: 2.08, sDoorB: 2.65,
          signTitle: 'PUSAT BANTUAN NUSANET', signSub: 'OPERASIONAL LAYANAN PELANGGAN'
        });
        drawStepBadge(env.uiG, 1, 4, 'Ilustrasi Kasus: Pusat Bantuan NusaNet');

        const sc = charScaleAt(828, env.horizonY, 166);
        const rani  = createNarrativeActor(env.hero, defs, 'rani',  455, 828, sc, { initDir: 0.68 });
        const sinta = createNarrativeActor(env.hero, defs, 'sinta', 675, 828, sc * 0.99, { initDir: 0.62 });

        // Visual Case Dashboard (Minimalist, High-Impact Visual Graphics — NOT text paragraphs!)
        const caseBoard = drawDiegeticWindow(env.uiG, 1255, 420, 820, 480, 'DATA LAPANGAN · PUSAT BANTUAN NUSANET (ILUSTRASI)', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.CORAL_WARN
        });

        // Visual Card 1 (67.04s -> lt = 2.94s): Laporan Gangguan Naik +30% (Animated Rising Bar Chart & Counter)
        const card30G = sG({ opacity: '0' }, caseBoard.body);
        sR(-382, -162, 366, 338, '#FFF3F1', 16, card30G);
        sR(-382, -162, 366, 40, PAL.CORAL_DARK, 12, card30G);
        sTX(-199, -136, '1. VOLUME LAPORAN GANGGUAN', 13.5, PAL.WHITE, card30G, { weight: 700 });
        // Visual Bar Comparison (Bulan Lalu vs Bulan Ini +30%)
        sR(-328, -28, 72, 118, '#9FB4C7', 8, card30G);
        sTX(-292, 112, 'Normal', 12.2, PAL.SLATE_COOL, card30G, { weight: 600 });
        const barRise = sR(-212, 90, 82, 0, PAL.CORAL_WARN, 8, card30G);
        sTX(-171, 112, 'Saat Ini', 12.2, PAL.CORAL_DARK, card30G, { weight: 700 });
        const txt30 = sTX(-171, -68, '+0%', 38, PAL.CORAL_DARK, card30G, { weight: 700 });
        sR(-354, 130, 310, 32, PAL.CORAL_WARN, 16, card30G);
        sTX(-199, 151, 'Laporan Gangguan Naik +30% 📈', 13.2, PAL.WHITE, card30G, { weight: 700 });

        // Visual Card 2 (69.25s -> lt = 5.15s): Waktu Penyelesaian Memanjang 1 Hari -> 3 Hari!
        const card3DaysG = sG({ opacity: '0' }, caseBoard.body);
        sR(16, -162, 366, 338, '#FFF8EB', 16, card3DaysG);
        sR(16, -162, 366, 40, PAL.AMBER_WARM, 12, card3DaysG);
        sTX(199, -136, '2. DURASI PENYELESAIAN TIKET', 13.5, PAL.NAVY_DARKEST, card3DaysG, { weight: 700 });
        // 1 Hari badge -> arrow -> 3 Hari badge
        sR(44, -84, 118, 92, '#EAF8F4', 14, card3DaysG);
        sTX(103, -42, '1 Hari', 24, PAL.MINT_DARK, card3DaysG, { weight: 700 });
        sTX(103, -12, 'Target Awal', 11.8, PAL.SLATE_COOL, card3DaysG, { weight: 600 });
        sPA('M 176 -38 L 216 -38 L 204 -48 M 216 -38 L 204 -28', 'none', card3DaysG, { stroke: PAL.CORAL_DARK, 'stroke-width': '4', 'stroke-linecap': 'round' });
        sR(232, -84, 124, 92, '#FDEEEE', 14, card3DaysG);
        sTX(294, -42, '3 Hari !', 24, PAL.CORAL_DARK, card3DaysG, { weight: 700 });
        sTX(294, -12, 'Memanjang', 11.8, PAL.CORAL_DARK, card3DaysG, { weight: 700 });
        // Visual 3-day calendar timeline bar
        [0, 1, 2].forEach((d) => {
          sR(46 + d * 106, 36, 96, 64, d === 0 ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN, 10, card3DaysG);
          sTX(94 + d * 106, 74, `Hari ${d + 1}`, 14.5, PAL.WHITE, card3DaysG, { weight: 700 });
        });
        sR(44, 130, 310, 32, PAL.NAVY_PRIMARY, 16, card3DaysG);
        sTX(199, 151, 'Penyelesaian Molor: 1 ➔ 3 Hari ⏳', 13.2, PAL.GOLD_ACCENT, card3DaysG, { weight: 700 });

        return {
          tick(lt, t) {
            rani.update({
              t,
              sitAmt: 0,
              uBodyDir: 0.68,
              uHeadDir: 0.76,
              uGaze: 0.82,
              mood: 'focused',
              gesture: 'pointR',
              propL: 'folder',
              isSpeaking: true,
              nodAmt: 2.0
            });
            sinta.update({
              t: t + 0.5,
              sitAmt: 0,
              uBodyDir: 0.62,
              uHeadDir: 0.70,
              mood: 'concerned',
              gesture: 'explain',
              isSpeaking: false,
              nodAmt: 1.8
            });

            caseBoard.pop(lt, 0.30);

            const op1 = popAt(card30G, lt, 2.75, 0.42, -199, 7);
            if (op1 > 0.01) {
              const uCnt = easeOutCubic(clamp01((lt - 2.85) / 1.10));
              const hBar = Math.round(154 * uCnt);
              barRise.setAttribute('y', (90 - hBar).toFixed(1));
              barRise.setAttribute('height', hBar.toFixed(1));
              txt30.textContent = `+${Math.round(30 * uCnt)}%`;
            }

            popAt(card3DaysG, lt, 5.05, 0.42, 199, 7);
          }
        };
      }
    },

    // =========================================================================
    // 05A (74.80 - 92.90s):
    //   Langkah 2: Pilah Gejala (Apa yang Terlihat), Isu (Hambatan Penyebab),
    //   dan Kebutuhan (Solusi Mengatasi Isu) + Tanya "Mengapa?" Berulang!
    // =========================================================================
    {
      id: '05A', file: 's05a.jpg', scene: 'SC04 · Langkah 2: Pilah Gejala, Isu & Kebutuhan',
      title: 'Langkah 2 — Pilah Gejala, Isu, dan Kebutuhan dengan Bertanya "Mengapa?" Berulang',
      setSetup: 'Ruang Analisis Rani + Pohon Visual 3 Lapis (Gejala → Isu → Kebutuhan)',
      size: 'Wide Analysis Stage → Guided 3-Layer Root Cause', angle: 'Eye-level 35mm',
      camMove: 'Calm Wide z1.00 → Guided Push-In z1.14 (Gejala → Isu → Kebutuhan & Tanya Mengapa) → Wide z1.00', lens: '35mm',
      start: 74.80, end: 92.90, inT: 79.60, midT: 85.00, peakT: 90.50, transMode: 'floorCraneTilt',
      sfx: [
        { t: 75.25, type: 'tick',     x: 160,  label: '05A Step 2/4 badge: Pilah Gejala, Isu & Kebutuhan' },
        { t: 79.50, type: 'card_pop', x: 1180, label: '05A 1. Gejala: Apa yang terlihat' },
        { t: 81.70, type: 'card_pop', x: 1180, label: '05A 2. Isu: Hambatan penyebab' },
        { t: 84.70, type: 'check',    x: 1180, label: '05A 3. Kebutuhan: Apa yang diperlukan' },
        { t: 88.55, type: 'sub_pop',  x: 680,  label: '05A Tanya Mengapa berulang' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [4.20,  960,  540, 1.00],
        [5.60,  1040, 480, 1.14],
        [16.40, 1040, 480, 1.14],
        [17.60, 960,  540, 1.00],
        [18.10, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'nadia_huddle_room', {
          solidBoardWall: true, signSide: 'R', sDoorA: 2.08, sDoorB: 2.65
        });
        drawStepBadge(env.uiG, 2, 4, 'Langkah 2: Pilah Gejala, Isu & Kebutuhan');

        const sc = charScaleAt(832, env.horizonY, 166);
        const rani = createNarrativeActor(env.hero, defs, 'rani', 465, 832, sc, { initDir: 0.68 });

        // Pop-up "Mengapa? -> Mengapa?" investigative thought bubble above Rani (88.53s -> lt = 13.73s)
        const bubWhy = drawStoryBubble(
          env.uiG, 485, 235,
          'Tanyakan "Mengapa?" berulang kali 🔍',
          'sampai ketemu hambatan akar yang bisa ditindaklanjuti!',
          'downLeft',
          { bg: '#FFF8E7', col1: PAL.NAVY_PRIMARY, col2: PAL.TEAL_DARK, dotCol: PAL.AMBER_WARM }
        );

        // 3-Tier Visual Diagnostic Board (cx = 1145, cy = 415, w = 780, h = 510 -> right edge 1535 < 1573 door sign!)
        const pilahBoard = drawDiegeticWindow(env.uiG, 1145, 415, 780, 510, 'MEMILAH GEJALA, ISU, DAN KEBUTUHAN (AKAR MASALAH)', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.TEAL_BRIGHT
        });

        const tiers = [
          {
            t0: 4.55, y: -175, col: PAL.CORAL_WARN, bg: '#FFF2F0', icon: '👀',
            tag: '1. GEJALA (PERMUKAAN)', title: 'Apa yang Terlihat di Lapangan',
            example: 'Ilustrasi: Laporan naik +30% & tiket selesai 3 hari'
          },
          {
            t0: 6.80, y: -42, col: PAL.AMBER_WARM, bg: '#FFF8EA', icon: '⚙️',
            tag: '2. ISU (AKAR HAMBATAN)', title: 'Hambatan yang Menyebabkannya',
            example: 'Mengapa lambat? → Salin data manual antar 2 sistem'
          },
          {
            t0: 9.80, y: 91, col: PAL.MINT_DARK, bg: '#EAF8F4', icon: '🔗',
            tag: '3. KEBUTUHAN (SOLUSI)', title: 'Apa yang Diperlukan Agar Isu Teratasi ✓',
            example: 'Kebutuhan: Menghubungkan kedua sistem bersama TI'
          }
        ];

        const tierEls = tiers.map((tr) => {
          const g = sG({ opacity: '0' }, pilahBoard.body);
          sR(-358, tr.y, 716, 112, tr.bg, 14, g);
          sR(-358, tr.y, 12, 112, tr.col, 6, g);
          sCI(-304, tr.y + 56, 28, tr.col, g);
          sTX(-304, tr.y + 64, tr.icon, 20, PAL.WHITE, g);
          sR(-256, tr.y + 14, 235, 24, tr.col, 12, g);
          sTX(-138, tr.y + 30, tr.tag, 11.4, tr.col === PAL.AMBER_WARM ? PAL.NAVY_DARKEST : PAL.WHITE, g, { weight: 700 });
          sTX(-256, tr.y + 64, tr.title, 15.8, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 700 });
          sTX(-256, tr.y + 92, tr.example, 13.2, PAL.TEAL_DARK, g, { anchor: 'start', weight: 600 });
          return { g, t0: tr.t0, cy: tr.y + 56 };
        });

        // "Mengapa?" connecting badges on the right of the tiers (lt >= 13.70s)
        const whyArrowsG = sG({ opacity: '0' }, pilahBoard.body);
        sR(188, -88, 154, 34, PAL.NAVY_PRIMARY, 17, whyArrowsG);
        sTX(265, -66, 'Mengapa #1? ⬇', 12.6, PAL.GOLD_ACCENT, whyArrowsG, { weight: 700 });
        sR(188, 45, 154, 34, PAL.TEAL_PRIMARY, 17, whyArrowsG);
        sTX(265, 67, 'Mengapa #2? ⬇', 12.6, PAL.WHITE, whyArrowsG, { weight: 700 });

        return {
          tick(lt, t) {
            const pondering = lt >= 13.60 && lt < 16.50;
            rani.update({
              t,
              sitAmt: 0,
              uBodyDir: 0.68,
              uHeadDir: 0.74,
              uGaze: 0.80,
              mood: pondering ? 'focused' : 'smile',
              gesture: pondering ? 'chinPonder' : 'pointR',
              propL: pondering ? null : 'folder',
              isSpeaking: true,
              nodAmt: 2.2
            });

            pilahBoard.pop(lt, 0.30);
            tierEls.forEach((te) => {
              popAt(te.g, lt, te.t0, 0.42, 0, te.cy, 10);
            });
            popAt(whyArrowsG, lt, 13.70, 0.42, 265, 0, 8);
            bubWhy.show(lt, 13.70, 17.80);
          }
        };
      }
    },

    // =========================================================================
    // 06A (92.90 - 105.50s):
    //   Situasi Nyata Akar Masalah: Petugas Menyalin Data Manual di Antara
    //   2 Sistem yang Belum Terhubung -> Tambah Petugas Hanya Sementara vs
    //   Libatkan Teknologi Informasi!
    // =========================================================================
    {
      id: '06A', file: 's06a.jpg', scene: 'SC04 · Akar Masalah Nyata: Salin Manual 2 Sistem',
      title: 'Adegan Nyata: Petugas Menyalin Manual di Antara 2 Sistem Terputus → Libatkan Teknologi Informasi',
      setSetup: 'Meja Kerja Agen Bram dengan 2 Monitor Sistem Terputus + Rani & Riko (TI)',
      size: 'Medium Live Action Workplace → Comparison Insight', angle: 'Eye-level 35mm',
      camMove: 'Calm Medium z1.00 (Aksi Salin Manual 2 Monitor) → Guided Push-In z1.12 (Libatkan TI) → Wide z1.00', lens: '35mm',
      start: 92.90, end: 105.50, inT: 95.50, midT: 99.50, peakT: 103.80, transMode: 'glassMullionPan',
      sfx: [
        { t: 93.80,  type: 'typing', x: 760, dur: 4.5, label: '06A Bram manually copying data between 2 systems' },
        { t: 99.95,  type: 'cross',  x: 1180, label: '06A Menambah petugas hanya meredakan sementara' },
        { t: 102.50, type: 'check',  x: 1520, label: '06A Fungsi yang perlu dilibatkan: Teknologi Informasi' }
      ],
      camKfs: [
        [0.00,  960, 540, 1.00],
        [6.50,  960, 540, 1.00],
        [7.60,  990, 505, 1.08],
        [11.80, 990, 505, 1.08],
        [12.60, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', {
          solidBoardWall: true, noDoor: true, noSign: true, clockHour: 10.0
        });
        drawStepBadge(env.uiG, 2, 4, 'Akar Masalah: 2 Sistem Belum Terhubung');

        // Left/Center-Left Live Workplace Action:
        // Rani (x = 275, y = 830) observing Agent Bram (x = 640, y = 826) sitting at a wide desk
        // with TWO disconnected computer monitors (Sistem A & Sistem B) and turning his head back & forth!
        const sc = charScaleAt(828, env.horizonY, 166);
        const rani = createNarrativeActor(env.hero, defs, 'rani', 275, 830, sc, { initDir: 0.68 });
        const bram = createNarrativeActor(env.hero, defs, 'bram', 640, 826, sc * 1.02, { initDir: 0.25 });
        const deskBram = drawMetricDesk(env.hero, 650, 836, env.horizonY, {
          widthCm: 172, laptop: false, mug: true, mugOffset: -135
        });

        // Two Disconnected System Monitors on Bram's Desk flanking Bram's head cleanly (x=455..547 & x=745..837)!
        const dTop = deskBram.topY;
        const dualSysG = sG({}, env.hero);
        // Monitor A (Left of Bram)
        sR(455, dTop - 78, 92, 62, '#111F42', 6, dualSysG);
        sR(461, dTop - 72, 80, 48, '#FFF0EE', 3, dualSysG);
        sR(461, dTop - 72, 80, 15, PAL.CORAL_DARK, 2, dualSysG);
        sTX(501, dTop - 61, 'SISTEM A', 10.0, PAL.WHITE, dualSysG, { weight: 700 });
        sR(469, dTop - 50, 62, 6, PAL.CORAL_WARN, 2, dualSysG);
        sR(469, dTop - 38, 48, 6, PAL.NAVY_PRIMARY, 2, dualSysG);
        sR(493, dTop - 16, 16, 16, '#6E8198', 2, dualSysG);
        // Monitor B (Right of Bram)
        sR(745, dTop - 78, 92, 62, '#111F42', 6, dualSysG);
        sR(751, dTop - 72, 80, 48, '#EBF5FA', 3, dualSysG);
        sR(751, dTop - 72, 80, 15, PAL.TEAL_DARK, 2, dualSysG);
        sTX(791, dTop - 61, 'SISTEM B', 10.0, PAL.WHITE, dualSysG, { weight: 700 });
        sR(759, dTop - 50, 62, 6, PAL.TEAL_PRIMARY, 2, dualSysG);
        sR(759, dTop - 38, 48, 6, PAL.SLATE_COOL, 2, dualSysG);
        sR(783, dTop - 16, 16, 16, '#6E8198', 2, dualSysG);
        // Disconnected cable icon on desk surface (vector X path, 0 text overlap with head!)
        sCI(646, dTop - 12, 15, PAL.CORAL_WARN, dualSysG);
        sPA(`M 640 ${dTop - 18} L 652 ${dTop - 6} M 652 ${dTop - 18} L 640 ${dTop - 6}`, 'none', dualSysG, { stroke: PAL.WHITE, 'stroke-width': '2.8', 'stroke-linecap': 'round' });
        // Visible hands typing between the two keyboards
        const handBramL = sEL(545, dTop - 8, 10, 6, PAL.WHITE, dualSysG);
        const handBramR = sEL(755, dTop - 8, 10, 6, PAL.WHITE, dualSysG);

        const bubManual = drawStoryBubble(
          env.uiG, 645, 225,
          'Salin Data Manual Antar 2 Sistem ✗',
          '"Satu tiket harus diketik ulang dari Sistem A ke Sistem B!"',
          'downLeft',
          { bg: '#FFF0EE', col1: PAL.CORAL_DARK, col2: PAL.NAVY_PRIMARY, dotCol: PAL.CORAL_WARN }
        );

        // Right Comparison Panel (lt >= 7.0s):
        // "Maka menambah petugas hanya meredakan sementara; fungsi yang perlu dilibatkan adalah Teknologi Informasi."
        const compCard1 = sG({ 'data-self-tf': '1', opacity: '0' }, env.uiG);
        sR(1025, 255, 680, 142, '#FFF2F0', 18, compCard1);
        sR(1025, 255, 12, 142, PAL.CORAL_DARK, 6, compCard1);
        sCI(1082, 326, 28, PAL.CORAL_WARN, compCard1);
        sTX(1082, 334, '✗', 22, PAL.WHITE, compCard1, { weight: 700 });
        sTX(1132, 304, 'MENAMBAH PETUGAS = HANYA SEMENTARA ✗', 16.0, PAL.CORAL_DARK, compCard1, { anchor: 'start', weight: 700 });
        sTX(1132, 338, 'Menjawab gejala permukaan, tetapi salinan manual tetap terjadi', 13.4, PAL.NAVY_PRIMARY, compCard1, { anchor: 'start', weight: 600 });
        sTX(1132, 366, 'dan waktu penyelesaian tiket tetap rawan lambat.', 12.8, PAL.SLATE_COOL, compCard1, { anchor: 'start', weight: 500 });

        const compCard2 = sG({ 'data-self-tf': '1', opacity: '0' }, env.uiG);
        sR(1025, 425, 680, 168, '#EAF8F4', 18, compCard2);
        sR(1025, 425, 12, 168, PAL.MINT_DARK, 6, compCard2);
        sCI(1082, 509, 30, PAL.MINT_OK, compCard2);
        sTX(1082, 517, '✓', 22, PAL.NAVY_DARKEST, compCard2, { weight: 700 });
        sTX(1132, 474, 'LIBATKAN FUNGSI TEKNOLOGI INFORMasi (TI) ✓', 16.5, PAL.MINT_DARK, compCard2, { anchor: 'start', weight: 700 });
        sTX(1132, 508, 'Menjawab akar isu: menghubungkan Sistem Keluhan & Sistem Jaringan', 13.5, PAL.NAVY_PRIMARY, compCard2, { anchor: 'start', weight: 600 });
        sR(1132, 530, 395, 36, PAL.TEAL_PRIMARY, 18, compCard2);
        sTX(1329, 553, 'Sistem A ⟷ Sistem B Terhubung Otomatis ✓', 13.2, PAL.WHITE, compCard2, { weight: 700 });

        return {
          tick(lt, t) {
            // Bram turns his head left & right repeatedly between Monitor A and Monitor B while copying data!
            const lookCycle = Math.sin(t * 3.8);
            bram.update({
              t,
              sitAmt: 1.0,
              uBodyDir: 0.25,
              uHeadDir: lookCycle * 0.55,
              uGaze: lookCycle * 0.72,
              mood: 'concerned',
              sweat: lt < 9.5,
              gesture: 'typeDesk',
              isSpeaking: false,
              nodAmt: 1.4
            });
            handBramL.setAttribute('cy', (dTop - 8 + Math.sin(t * 14) * 3.5).toFixed(1));
            handBramR.setAttribute('cy', (dTop - 8 + Math.cos(t * 14) * 3.5).toFixed(1));

            rani.update({
              t,
              sitAmt: 0,
              uBodyDir: 0.68,
              uHeadDir: lt >= 7.0 ? 0.80 : 0.65,
              uGaze: lt >= 7.0 ? 0.88 : 0.70,
              mood: lt >= 9.5 ? 'smile' : 'focused',
              gesture: lt >= 7.0 ? 'pointR' : 'explain',
              propL: 'clipboard',
              isSpeaking: true,
              nodAmt: 2.0
            });

            bubManual.show(lt, 0.55, 7.20);
            popAt(compCard1, lt, 7.00, 0.42, 1365, 326);
            popAt(compCard2, lt, 9.45, 0.44, 1365, 509);
          }
        };
      }
    },

    // =========================================================================
    // 07A (105.50 - 130.30s):
    //   Langkah 3: Tulis Pernyataan Kebutuhan dengan Kerangka Baku di Atas
    //   Laptop Kerja (Perspektif 2.5D Natural & Tangan Mengetik) + Ukuran
    //   Keberhasilan >= 80% Tiket Tercatat Tanpa Salinan Manual & Bahasa Netral!
    // =========================================================================
    {
      id: '07A', file: 's07a.jpg', scene: 'SC05 · Langkah 3: Tulis Pernyataan Kebutuhan & Ukuran 80%',
      title: 'Langkah 3 — Mengetik Pernyataan Kebutuhan Baku, Ukuran ≥80% & Bahasa Netral',
      setSetup: 'Perspektif Laptop 2.5D & Tangan Mengetik Natural di Atas Meja Kerja Rani',
      size: 'Wide Desk Laptop → Guided Push-In (Rumusan & Ukuran 80%) → Wide', angle: 'Ergonomic Desk POV',
      camMove: 'Wide Desk z1.00 → Guided Push-In z1.16 (Kerangka Baku & Target ≥80%) → Pull-Back z1.00', lens: '35mm Desk POV',
      start: 105.50, end: 130.30, inT: 109.50, midT: 118.50, peakT: 127.50, transMode: 'portalZoomScreen',
      sfx: [
        { t: 106.05, type: 'tick',     x: 160, label: '07A Step 3/4 badge: Tulis Pernyataan Kebutuhan' },
        { t: 107.20, type: 'typing',   x: 960, dur: 5.5, label: '07A Typing structured requirement statement' },
        { t: 117.05, type: 'check',    x: 960, label: '07A Ukuran keberhasilan >= 80% tiket tercatat otomatis' },
        { t: 121.55, type: 'card_pop', x: 960, label: '07A Bahasa netral & lulus uji maksudnya apa' }
      ],
      camKfs: [
        [0.00,  960, 540, 1.00],
        [4.50,  960, 540, 1.00],
        [6.10,  960, 425, 1.16],
        [21.80, 960, 425, 1.16],
        [23.50, 960, 540, 1.00],
        [24.80, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'topdown_desk');
        drawStepBadge(env.uiG, 3, 4, 'Langkah 3: Tulis Rumusan & Ukuran');

        const laptop = drawRealisticDeskLaptopAndHands(
          env.hero,
          env.fgG,
          defs,
          'DOKUMEN PERNYATAAN KEBUTUHAN SPESIFIK · PUSAT BANTUAN NUSANET'
        );

        // 4 Structured Framework Slots (108.99s..114.15s -> lt = 3.49..8.65s)
        // VO: "seperti fungsi membutuhkan apa (108.99s -> lt=3.49s), agar tujuan apa (110.99s -> lt=5.49s),
        //      paling lambat kapan (111.92s -> lt=6.42s), karena isu apa (113.14s -> lt=7.64s)"
        const slots = [
          { x: -498, y: -172, w: 488, t0: 3.35, col: PAL.TEAL_PRIMARY, k: '1. FUNGSI MEMBUTUHKAN APA', v: 'Pusat Bantuan butuh integrasi otomatis Sistem A & B' },
          { x:   10, y: -172, w: 488, t0: 5.35, col: PAL.TEAL_BRIGHT,  k: '2. AGAR TUJUAN APA',        v: 'Waktu penyelesaian tiket kembali dari 3 hari ke 1 hari' },
          { x: -498, y:  -88, w: 488, t0: 6.35, col: PAL.AMBER_WARM,   k: '3. PALING LAMBAT KAPAN',    v: 'Target akhir Kuartal II (dikonfirmasi bersama TI)' },
          { x:   10, y:  -88, w: 488, t0: 7.55, col: PAL.NAVY_PRIMARY, k: '4. KARENA ISU APA',         v: 'Karena petugas masih menyalin data manual antar sistem' }
        ];

        const slotEls = slots.map((s) => {
          const g = sG({ opacity: '0' }, laptop.body);
          sR(s.x, s.y, s.w, 72, '#F1F8FB', 10, g);
          sR(s.x, s.y, 8, 72, s.col, 4, g);
          sTX(s.x + 22, s.y + 25, s.k, 12.6, PAL.TEAL_DARK, g, { anchor: 'start', weight: 700 });
          const tx = sTX(s.x + 22, s.y + 52, '', 13.0, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 600 });
          return { g, s, tx };
        });

        // Success Metric Bar (115.27s..120.37s -> lt = 9.77..14.87s):
        // "Lengkapi dengan ukuran keberhasilan, misalnya sedikitnya 80 persen tiket tercatat tanpa salinan manual."
        const metricBox = sG({ opacity: '0' }, laptop.body);
        sR(-498, -2, 996, 62, '#EAF8F4', 10, metricBox);
        sR(-498, -2, 10, 62, PAL.MINT_OK, 5, metricBox);
        sTX(-472, 24, '5. UKURAN KEBERHASILAN TERUKUR:', 13.2, PAL.MINT_DARK, metricBox, { anchor: 'start', weight: 700 });
        sTX(-472, 47, 'Sedikitnya ≥ 80% tiket gangguan tercatat otomatis tanpa salinan manual ✓', 13.6, PAL.NAVY_PRIMARY, metricBox, { anchor: 'start', weight: 700 });
        sR(240, 12, 236, 36, '#12264E', 18, metricBox);
        const gaugeFill = sR(244, 16, 0, 28, PAL.MINT_OK, 14, metricBox);
        const gaugeTxt = sTX(358, 35, 'Target: 0% Otomatis', 12.2, PAL.WHITE, metricBox, { weight: 700 });

        // Neutral Language & Clarity Test Bar (121.51s..129.59s -> lt = 16.01..24.09s):
        // "Gunakan kata yang netral dan hindari kalimat yang menyalahkan. Ujinya sederhana: bila fungsi lain masih perlu bertanya maksudnya apa, rumusan belum cukup spesifik."
        const testBox = sG({ opacity: '0' }, laptop.body);
        sR(-498, 68, 996, 52, PAL.NAVY_PRIMARY, 10, testBox);
        sTX(-472, 100, '✓ Bahasa Netral (0% Menyalahkan)   ·   ✓ Lulus Uji Kejelasan: Tidak Ada Lagi Pertanyaan "Maksudnya Apa?"', 13.2, PAL.CYAN_ELEC, testBox, { anchor: 'start', weight: 700 });

        return {
          tick(lt, t) {
            laptop.update(lt, t);

            slotEls.forEach((se) => {
              const op = popAt(se.g, lt, se.s.t0, 0.36, se.s.x + se.s.w / 2, se.s.y + 36, 8);
              if (op > 0.01) {
                const uType = clamp01((lt - (se.s.t0 + 0.10)) / 1.15);
                const n = Math.floor(uType * se.s.v.length);
                const caret = (uType < 1 && Math.floor(t * 5) % 2 === 0) ? ' |' : '';
                se.tx.textContent = se.s.v.slice(0, n) + caret;
              }
            });

            const opM = popAt(metricBox, lt, 9.80, 0.40, 0, 29, 8);
            if (opM > 0.01) {
              const u80 = easeOutCubic(clamp01((lt - 11.40) / 1.25));
              gaugeFill.setAttribute('width', (188 * u80).toFixed(1));
              gaugeTxt.textContent = `Target: ≥${Math.round(80 * u80)}% Otomatis ✓`;
            }

            popAt(testBox, lt, 16.00, 0.42, 0, 94, 8);
          }
        };
      }
    },

    // =========================================================================
    // 08A (130.30 - 146.10s):
    //   Langkah 4 (Bagian A): Periksa dengan Checklist 4 Butir di Monitor Meja
    //   (50mm OTS Rani Duduk Aktif Bekerja di Depan Komputer)
    // =========================================================================
    {
      id: '08A', file: 's08a.jpg', scene: 'SC06 · Langkah 4: Periksa dengan Checklist 4 Butir',
      title: '50mm OTS Rani Aktif di Meja: Memeriksa Rumusan dengan Checklist 4 Butir',
      setSetup: '50mm OTS Rani Duduk Aktif Mengetik & Menggerakkan Mouse di Depan Monitor Checklist',
      size: 'Wide OTS → Guided Push-In Checklist 1..4 → Wide OTS', angle: 'Over-The-Shoulder 50mm',
      camMove: 'Wide OTS z1.00 → Guided Push-In z1.18 (Checklist 1→4) → Pull-Back z1.00', lens: '50mm',
      start: 130.30, end: 146.10, inT: 136.80, midT: 141.50, peakT: 145.20, transMode: 'rackFocusDissolve',
      sfx: [
        { t: 130.90, type: 'tick',    x: 160,  label: '08A Step 4/4 badge: Periksa & Tinjauan Atasan' },
        { t: 136.70, type: 'sub_pop', x: 1185, label: '08A Checklist 1: Pihak & kebutuhan jelas' },
        { t: 139.30, type: 'sub_pop', x: 1185, label: '08A Checklist 2: Tujuan & batas waktu masuk akal' },
        { t: 141.88, type: 'sub_pop', x: 1185, label: '08A Checklist 3: Rumusan berasal dari isu' },
        { t: 143.05, type: 'check',   x: 1185, label: '08A Checklist 4: Fungsi terdampak teridentifikasi' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [4.80,  960,  540, 1.00],
        [6.10,  1120, 420, 1.18],
        [14.50, 1120, 420, 1.18],
        [15.40, 960,  540, 1.00],
        [15.80, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', { noDoor: true, noSign: true });
        drawOtsDeskForeground(env.hero);
        drawStepBadge(env.uiG, 4, 4, 'Langkah 4: Checklist Sebelum Ditinjau');

        const otsWorker = drawActiveOtsDeskWorker(env.fgG, defs);

        const chkMon = drawDiegeticWindow(env.hero, 1185, 420, 1140, 515, 'CHECKLIST PEMERIKSAAN MANDIRI · SEBELUM DIBAWA KE ATASAN & FUNGSI LAIN', {
          fixture: 'monitor', withDeskStand: true, stickyNote: true, hdrCol: PAL.NAVY_PRIMARY, accent: PAL.MINT_OK
        });

        // VO timestamps (start = 130.30s):
        // - "apakah pihak dan kebutuhan jelas" (136.71s -> lt = 6.41s)
        // - "tujuan dan batas waktu masuk akal" (139.30s -> lt = 9.00s)
        // - "rumusan berasal dari isu" (141.88s -> lt = 11.58s)
        // - "dan fungsi terdampak sudah teridentifikasi" (143.04s -> lt = 12.74s)
        const items = [
          { t0: 5.85,  badge: 'BUTIR 1 ✓', col: PAL.TEAL_PRIMARY, q: '1. Apakah pihak dan kebutuhan spesifik sudah jelas?', sub: 'Pusat Bantuan membutuhkan integrasi tiket otomatis (bukan sekadar "butuh dukungan")' },
          { t0: 8.85,  badge: 'BUTIR 2 ✓', col: PAL.TEAL_BRIGHT,  q: '2. Apakah tujuan dan batas waktu masuk akal?',        sub: 'Target penyelesaian 3 hari → 1 hari dengan ukuran ≥ 80% tanpa salin manual' },
          { t0: 11.45, badge: 'BUTIR 3 ✓', col: PAL.MINT_DARK,    q: '3. Apakah rumusan berasal dari akar isu nyata?',      sub: 'Berangkat dari isu 2 sistem belum terhubung (bukan sekadar gejala antrean)' },
          { t0: 12.65, badge: 'SIAP TINJAU ✓', col: PAL.MINT_OK,  q: '4. Apakah fungsi terdampak sudah teridentifikasi? ✓', sub: 'Fungsi Teknologi Informasi (TI) & Operasi Jaringan telah dipetakan' }
        ];

        const chkEls = items.map((item, i) => {
          const g = sG({ opacity: '0' }, chkMon.body);
          const y = -172 + i * 96;
          sR(-532, y, 1064, 82, i === 3 ? '#EAF8F4' : PAL.WHITE, 12, g);
          sR(-532, y, 10, 82, item.col, 5, g);
          // Animated check circle on left
          sCI(-492, y + 41, 18, item.col, g);
          sTX(-492, y + 47, '✓', 15, i === 3 ? PAL.NAVY_DARKEST : PAL.WHITE, g, { weight: 700 });
          sR(392, y + 22, 122, 36, item.col, 18, g);
          sTX(453, y + 45, item.badge, 12.0, i === 3 ? PAL.NAVY_DARKEST : PAL.WHITE, g, { weight: 700 });
          sTX(-456, y + 34, item.q, 16.0, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 700 });
          sTX(-456, y + 63, item.sub, 13.0, PAL.SLATE_COOL, g, { anchor: 'start', weight: 500 });
          return { g, t0: item.t0, y };
        });

        return {
          tick(lt, t) {
            const activeIdx = lt < 8.8 ? 0 : (lt < 11.4 ? 1 : (lt < 12.6 ? 2 : 3));
            otsWorker.update(lt, t, {
              focusIdx: activeIdx,
              typing: lt < 5.8,
              useMouse: lt >= 5.8 && lt <= 13.5,
              pointScreen: lt > 13.5
            });
            chkMon.pop(lt, 0.25);
            chkEls.forEach((ce) => {
              popAt(ce.g, lt, ce.t0, 0.40, 0, ce.y + 41, 10);
            });
          }
        };
      }
    },

    // =========================================================================
    // 09A (146.10 - 162.50s):
    //   Langkah 4 (Bagian B): Diskusi Tinjauan Bersama Atasan (Team Lead Nadia)
    //   — Konfirmasi Tenggat ke TI Lebih Dulu & Pembagian Peran Level 2 Developing!
    // =========================================================================
    {
      id: '09A', file: 's09a.jpg', scene: 'SC06 · Tinjauan Atasan & Pembagian Peran Level 2',
      title: 'Tinjauan Atasan (Team Lead Nadia): Konfirmasi Tenggat ke TI & Pembagian Peran Level 2',
      setSetup: 'Ruang Diskusi Team Lead Nadia: Rani Menyerahkan Rumusan & Menerima Arahan Atasan',
      size: 'Wide Two-Shot Coaching → Guided Role Split → Wide', angle: 'Eye-level 35mm',
      camMove: 'Wide Entrance z1.00 → Guided Push-In z1.18 (Arahan Atasan & Pembagian Peran) → Pull-Back z1.00', lens: '35mm',
      start: 146.10, end: 162.50, inT: 148.50, midT: 156.50, peakT: 161.20, transMode: 'glassMullionPan',
      sfx: [
        { t: 147.00, type: 'sub_pop',  x: 1480, label: '09A Atasan menyarankan konfirmasi batas waktu ke TI' },
        { t: 152.10, type: 'lock',     x: 1005, label: '09A Jangan janjikan tenggat yang belum tentu terpenuhi' },
        { t: 156.10, type: 'card_pop', x: 840,  label: '09A Peranmu: Menggali, memilah, dan merumuskan' },
        { t: 160.20, type: 'check',    x: 1180, label: '09A Peran Atasan: Meninjau dan memberi pandangan' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [3.20,  960,  540, 1.00],
        [4.50,  1005, 455, 1.16],
        [14.60, 1005, 455, 1.16],
        [15.80, 960,  540, 1.00],
        [16.40, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'nadia_huddle_room', {
          vp: { x: 960, y: 452 }, signSide: 'L', sDoorA: 2.08, sDoorB: 2.68
        });
        drawStepBadge(env.uiG, 4, 4, 'Tinjauan Atasan & Pembagian Peran');

        const sc = charScaleAt(826, env.horizonY, 166);
        const rani  = createNarrativeActor(env.hero, defs, 'rani',  475,  826, sc, { initDir: 0.72 });
        const nadia = createNarrativeActor(env.hero, defs, 'nadia', 1535, 826, sc, { initDir: -0.72 });

        // Team Lead Nadia's Coaching Bubble (147.00s..154.00s -> lt = 0.90..3.60s before zoom-in!)
        const bubNadia = drawStoryBubble(
          env.uiG, 1485, 195,
          'Arahan Atasan (Team Lead Nadia):',
          '"Konfirmasi dulu batas waktunya ke TI, jangan janjikan tenggat sepihak!"',
          'downRight',
          { bg: '#EFF9FB', col1: PAL.NAVY_PRIMARY, col2: PAL.TEAL_DARK, dotCol: PAL.TEAL_PRIMARY }
        );

        // Visual Role Boundary & Coaching Board in Center (cx = 1005, cy = 395, w = 740, h = 445)
        const roleBoard = drawDiegeticWindow(env.hero, 1005, 395, 740, 445, 'TINJAUAN ATASAN & PEMBAGIAN PERAN (LEVEL 2 DEVELOPING)', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.GOLD_ACCENT
        });

        // Top Advice Card (lt >= 1.10s)
        const adviceCard = sG({ opacity: '0' }, roleBoard.body);
        sR(-342, -152, 684, 88, '#FFF8E7', 14, adviceCard);
        sR(-342, -152, 10, 88, PAL.AMBER_WARM, 5, adviceCard);
        sCI(-296, -108, 22, PAL.AMBER_WARM, adviceCard);
        sTX(-296, -101, '💡', 17, PAL.NAVY_DARKEST, adviceCard);
        sTX(-256, -118, 'SARAN TINJAUAN ATASAN SEBELUM DIBAWA KE FUNGSI LAIN:', 13.5, PAL.NAVY_PRIMARY, adviceCard, { anchor: 'start', weight: 700 });
        sTX(-256, -88, 'Konfirmasi batas waktu ke Teknologi Informasi dulu → hindari janji tenggat sepihak ✓', 13.2, PAL.TEAL_DARK, adviceCard, { anchor: 'start', weight: 600 });

        // Bottom 2-Column Role Split: Peranmu (Menggali, Memilah, Merumuskan) vs Peran Atasan (Meninjau & Memberi Pandangan)
        // VO: "Pembagian perannya jelas, yaitu kamu menggali, memilah, dan merumuskan (156.02s -> lt=9.92s);
        //      atasan meninjau dan memberi pandangan (160.20s -> lt=14.10s)."
        const roleYouG = sG({ opacity: '0' }, roleBoard.body);
        sR(-342, -44, 330, 232, '#EAF8F4', 14, roleYouG);
        sR(-342, -44, 330, 38, PAL.TEAL_PRIMARY, 10, roleYouG);
        sTX(-177, -19, 'PERANMU (PELAKSANA)', 13.8, PAL.WHITE, roleYouG, { weight: 700 });
        sTX(-314, 28, '1. Menggali lewat percakapan', 14.0, PAL.NAVY_PRIMARY, roleYouG, { anchor: 'start', weight: 700 });
        sTX(-314, 68, '2. Memilah gejala, isu & kebutuhan', 14.0, PAL.NAVY_PRIMARY, roleYouG, { anchor: 'start', weight: 700 });
        sTX(-314, 108, '3. Merumuskan draf & ukuran ≥80%', 14.0, PAL.NAVY_PRIMARY, roleYouG, { anchor: 'start', weight: 700 });
        sR(-314, 136, 274, 34, PAL.MINT_OK, 17, roleYouG);
        sTX(-177, 158, 'Menyiapkan Bahan Faktual ✓', 12.6, PAL.NAVY_DARKEST, roleYouG, { weight: 700 });

        const roleBossG = sG({ opacity: '0' }, roleBoard.body);
        sR(12, -44, 330, 232, '#EFF5FA', 14, roleBossG);
        sR(12, -44, 330, 38, PAL.NAVY_PRIMARY, 10, roleBossG);
        sTX(177, -19, 'PERAN ATASAN (PEMBIMBING)', 13.8, PAL.GOLD_ACCENT, roleBossG, { weight: 700 });
        sTX(40, 28, '1. Meninjau ketepatan rumusan', 14.0, PAL.NAVY_PRIMARY, roleBossG, { anchor: 'start', weight: 700 });
        sTX(40, 68, '2. Memberi pandangan lintas fungsi', 14.0, PAL.NAVY_PRIMARY, roleBossG, { anchor: 'start', weight: 700 });
        sTX(40, 108, '3. Menjaga batas komitmen & tenggat', 14.0, PAL.NAVY_PRIMARY, roleBossG, { anchor: 'start', weight: 700 });
        sR(40, 136, 274, 34, PAL.TEAL_DARK, 17, roleBossG);
        sTX(177, 158, 'Menyetujui Langkah Lanjut ✓', 12.6, PAL.WHITE, roleBossG, { weight: 700 });

        return {
          tick(lt, t) {
            const uWalk = easeInOutCubic(clamp01(lt / 1.35));
            const rx = lerp(385, 475, uWalk);
            rani.setPlace(rx, 826, sc, 1);

            const nadiaCoaching = lt >= 0.90 && lt < 5.80;
            rani.update({
              t,
              walkAmt: 1 - uWalk,
              uBodyDir: 0.72,
              mood: 'smile',
              gesture: lt >= 9.8 ? 'pointR' : 'explain',
              propR: 'folder',
              isSpeaking: !nadiaCoaching,
              nodAmt: nadiaCoaching ? 2.6 : 1.6
            });

            nadia.update({
              t: t + 0.5,
              uBodyDir: -0.72,
              mood: 'proud',
              gesture: 'explain',
              propL: 'guideBook',
              isSpeaking: nadiaCoaching,
              nodAmt: 2.2
            });

            roleBoard.pop(lt, 3.85);
            popAt(adviceCard, lt, 4.10, 0.42, 0, -108, 10);
            popAt(roleYouG, lt, 9.85, 0.44, -177, 72, 10);
            popAt(roleBossG, lt, 13.80, 0.44, 177, 72, 10);
            bubNadia.show(lt, 0.75, 3.55);
          }
        };
      }
    },

    // =========================================================================
    // 10A (162.50 - 181.07s):
    //   Penutup di Lorong Lobby Kantor: Rani, Team Lead Nadia & Sinta Melihat
    //   Papan Rangkuman 4 Langkah di Dinding Lobby + Camera Push-In, Optical
    //   Rack Focus, & "Sampai Jumpa!"
    // =========================================================================
    {
      id: '10A', file: 's10a.jpg', scene: 'SC07 · Penutup 4 Langkah di Lorong Lobby Kantor',
      title: 'Lorong Lobby Kantor: 4 Langkah Merumuskan Kebutuhan Spesifik + Rack Focus & Sampai Jumpa!',
      setSetup: 'Lorong Lobby Utama Kantor NusaNet + Papan Informasi Dinding & 3 Karakter Berinteraksi Natural',
      size: 'Wide Lobby Establishing → Push-In + Rack Focus Wall Board → Wide Sampai Jumpa!', angle: 'Eye-level 35mm',
      camMove: 'Wide Lobby z1.00 → Smooth Push-In z1.24 + Rack Focus to Wall Board (4 Langkah) → Pull-Back z1.00 Sampai Jumpa!', lens: '35mm',
      start: 162.50, end: 181.07, inT: 167.20, midT: 171.50, peakT: 177.80, transMode: 'windowDaylightLapse',
      sfx: [
        { t: 167.15, type: 'card_pop', x: 1210, label: '10A 1. Menggali lewat percakapan' },
        { t: 167.85, type: 'card_pop', x: 1210, label: '10A 2. Memilah gejala, isu & kebutuhan' },
        { t: 168.50, type: 'card_pop', x: 1210, label: '10A 3. Menulis rumusan baku & ukuran' },
        { t: 169.15, type: 'check',    x: 1210, label: '10A 4. Meminta tinjauan atasan' },
        { t: 175.95, type: 'card_pop', x: 960,  label: '10A Kapsul Sampai Jumpa!' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [1.80,  960,  540, 1.00],
        [3.35,  1155, 405, 1.24],
        [11.40, 1155, 405, 1.24],
        [13.10, 960,  540, 1.00],
        [18.57, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'compliance_lobby', {
          solidBoardWall: true, clockHour: 16.0, signSide: 'L', sDoorA: 2.08, sDoorB: 2.65,
          signTitle: 'LORONG LOBBY UTAMA', signSub: 'PT NUSANET TELEKOMUNIKASI'
        });

        const charFilterId = 'rackChar10_' + idx;
        const fChar = sN('filter', { id: charFilterId, x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
        const feCharBlur = sN('feGaussianBlur', { stdDeviation: '0' }, fChar);

        const boardFilterId = 'rackBoard10_' + idx;
        const fBoard = sN('filter', { id: boardFilterId, x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
        const feBoardBlur = sN('feGaussianBlur', { stdDeviation: '0' }, fBoard);

        const charRackG = sG({ filter: `url(#${charFilterId})` }, env.hero);
        const boardRackG = sG({ filter: `url(#${boardFilterId})` }, env.uiG);

        const scSinta = charScaleAt(834, env.horizonY, 164);
        const scRani  = charScaleAt(828, env.horizonY, 166);
        const scNadia = charScaleAt(824, env.horizonY, 167);
        const sinta = createNarrativeActor(charRackG, defs, 'sinta', 255, 834, scSinta, { initDir: 0.68 });
        const rani  = createNarrativeActor(charRackG, defs, 'rani',  455, 828, scRani,  { initDir: 0.72 });
        const nadia = createNarrativeActor(charRackG, defs, 'nadia', 665, 824, scNadia, { initDir: 0.58 });

        const finBoard = drawDiegeticWindow(boardRackG, 1210, 376, 720, 445, 'PAPAN RANGKUMAN LOBBY · 4 LANGKAH MERUMUSKAN KEBUTUHAN SPESIFIK', {
          fixture: 'glassboard', hdrCol: PAL.TEAL_DARK, accent: PAL.MINT_OK
        });

        // VO timestamps (start = 162.50s):
        // "yaitu menggali (167.18s -> lt=4.68s), memilah (167.85s -> lt=5.35s),
        //  menulis (168.49s -> lt=5.99s), dan meminta tinjauan (169.12s -> lt=6.62s).
        //  Rumusan yang matang menjadi bahan untuk mencari titik temu dengan fungsi lain (171.66s -> lt=9.16s)."
        const sumSpecs = [
          { y: -146, t0: 4.55, col: PAL.TEAL_PRIMARY, badge: 'LANGKAH 1', t: '1. Menggali Lewat Percakapan & Anggota Tim ✓', sub: 'Dengarkan, tanya 4 hal, rangkum & minta konfirmasi' },
          { y:  -76, t0: 5.25, col: PAL.TEAL_BRIGHT,  badge: 'LANGKAH 2', t: '2. Memilah Gejala, Isu, dan Kebutuhan ✓',      sub: 'Tanya "Mengapa?" berulang hingga ketemu akar hambatan' },
          { y:   -6, t0: 5.90, col: PAL.MINT_DARK,    badge: 'LANGKAH 3', t: '3. Menulis Rumusan Baku & Ukuran Keberhasilan ✓', sub: 'Bahasa netral + target terukur (mis. ≥ 80% otomatis)' },
          { y:   64, t0: 6.55, col: PAL.AMBER_WARM,   badge: 'LANGKAH 4', t: '4. Memeriksa Checklist & Meminta Tinjauan Atasan ✓', sub: 'Konfirmasi batas waktu sebelum dibawa ke fungsi lain' }
        ];

        const sumRows = sumSpecs.map((s) => {
          const g = sG({ opacity: '0' }, finBoard.body);
          sR(-332, s.y, 664, 60, PAL.WHITE, 11, g);
          sR(-332, s.y, 10, 60, s.col, 5, g);
          sR(208, s.y + 14, 108, 32, s.col, 16, g);
          sTX(262, s.y + 34, s.badge, 11.2, s.col === PAL.AMBER_WARM ? PAL.NAVY_DARKEST : PAL.WHITE, g, { weight: 700 });
          sTX(-306, s.y + 25, s.t, 14.0, PAL.NAVY_PRIMARY, g, { anchor: 'start', weight: 700 });
          sTX(-306, s.y + 47, s.sub, 12.0, PAL.SLATE_COOL, g, { anchor: 'start', weight: 600 });
          return { g, s };
        });

        const bridgeFooter = sG({ opacity: '0' }, finBoard.body);
        sR(-332, 136, 664, 64, PAL.NAVY_PRIMARY, 12, bridgeFooter);
        sTX(0, 164, 'RUMUSAN MATANG = MODAL MENCARI TITIK TEMU LINTAS FUNGSI ✓', 13.8, PAL.CYAN_ELEC, bridgeFooter, { weight: 700 });
        sTX(0, 188, 'Siap dilanjutkan ke Video 2: Memetakan Kepentingan & Titik Temu Antarfungsi', 12.0, PAL.GOLD_ACCENT, bridgeFooter, { weight: 600 });

        const bubLobby = drawStoryBubble(
          env.uiG, 665, 215,
          'Dari keluhan kabur jadi kebutuhan yang jelas!',
          'Rumusan ini siap kita bawa untuk mencari titik temu.',
          'downLeft',
          { bg: '#EAF8F4', col1: PAL.MINT_DARK, col2: PAL.NAVY_PRIMARY, dotCol: PAL.MINT_OK }
        );

        const byePill = drawContextPill(env.uiG, 960, 785, 'Sampai Jumpa!', { bg: PAL.TEAL_PRIMARY, size: 22 });

        return {
          tick(lt, t) {
            const uFocusBoard = easeInOutCubic(clamp01((lt - 2.10) / 1.10)) * (1 - easeInOutCubic(clamp01((lt - 11.50) / 1.25)));
            const charBlur = (uFocusBoard * 2.35).toFixed(2);
            const boardBlur = ((1 - clamp01(lt / 1.4)) * 1.1).toFixed(2);
            feCharBlur.setAttribute('stdDeviation', charBlur);
            feBoardBlur.setAttribute('stdDeviation', boardBlur);

            const wavePhase = lt >= 13.30;
            const turnSinta = wavePhase
              ? sinta.evalStaggeredTurn(lt, 13.30, 0.75, 0.68, 0.05)
              : { uBodyDir: 0.68, uHeadDir: 0.74, uGaze: 0.82, uBangs: 0.74, uBackHair: 0.74 };
            const turnRani = wavePhase
              ? rani.evalStaggeredTurn(lt, 13.30, 0.75, 0.72, 0.0)
              : { uBodyDir: 0.72, uHeadDir: 0.78, uGaze: 0.86, uBangs: 0.78, uBackHair: 0.78 };
            const turnNadia = wavePhase
              ? nadia.evalStaggeredTurn(lt, 13.30, 0.75, 0.58, -0.06)
              : { uBodyDir: 0.58, uHeadDir: 0.68, uGaze: 0.76, uBangs: 0.68, uBackHair: 0.68 };

            sinta.update({
              t: t + 0.4,
              ...turnSinta,
              mood: 'smile',
              gesture: wavePhase ? 'wave' : 'explain',
              isSpeaking: false,
              nodAmt: wavePhase ? 1.5 : 2.2
            });
            rani.update({
              t,
              ...turnRani,
              mood: wavePhase ? 'proud' : 'smile',
              gesture: wavePhase ? 'wave' : (lt < 7.5 ? 'pointR' : 'explain'),
              propL: wavePhase ? null : 'folder',
              isSpeaking: true,
              nodAmt: 2.2
            });
            nadia.update({
              t: t + 0.8,
              ...turnNadia,
              mood: 'proud',
              gesture: wavePhase ? 'wave' : 'explain',
              propR: wavePhase ? null : 'guideBook',
              isSpeaking: false,
              nodAmt: 2.4
            });

            finBoard.pop(lt, 0.25);
            sumRows.forEach((sr) => {
              popAt(sr.g, lt, sr.s.t0, 0.42, 0, sr.s.y + 30, 10);
            });
            popAt(bridgeFooter, lt, 9.00, 0.44, 0, 168, 10);

            bubLobby.show(lt, 0.55, 2.55);
            byePill.show(lt, 13.45);
          }
        };
      }
    }
  ];

  global.TC032_SCENES_SPEC = SHOTS;
})(window);
