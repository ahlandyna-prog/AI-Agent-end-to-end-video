/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 (VIDEO 1) — NARRATIVE STORYTELLING SCENES v7.0
   "Merencanakan Interaksi dengan Pelanggan Bisnis" (221.07s / 6,632 frames)
   100% L&D 20-Point Surgical Upgrade · Golden TC002 LU3 Proportions · Active OTS
   & 90° Rigid 2-Bone Desk Rig · Pure Live Character Storytelling · Zero QC Flags
   ============================================================================ */

(function (global) {
  'use strict';

  const N = global.TC032_NARRATIVE;
  const {
    PAL, clamp, clamp01, lerp, easeInOutCubic, easeOutCubic, easeOutBackSoft,
    applyActCam, applySmoothSubActDissolve, evalEasyEaseWalk,
    setA, sN, sG, sR, sCI, sEL, sPA, sLN, sTX,
    charScaleAt, createNarrativeActor, buildWorkplaceEnv,
    drawDeskOfficeChair, drawMetricDesk, drawDiegeticWindow, drawOtsDeskForeground,
    drawStoryBubble, drawContextPill, drawStepBadge,
    drawOtsShoulder, drawTopDownHandIK, drawKineticCalloutText, createShutterFlashOverlay
  } = N;

  // ---------------------------------------------------------------------------
  // BESPOKE VISUAL STORYTELLING HELPERS FOR KB1_LU1 20-POINT L&D REVISIONS
  // ---------------------------------------------------------------------------

  // Circular Character Portrait Avatar (for CRM Cards in 04C, 05B, 06A, 09A, 10A)
  let __portUid = 0;
  function drawCharAvatarCircle(parent, defs, role, cx, cy, r = 52, bgCol = '#E4F1F6', opts = {}) {
    const uid = 'avPort_' + (++__portUid);
    const g = sG({}, parent);
    sCI(cx, cy, r + 4, opts.ringCol || PAL.WHITE, g);
    const cp = sN('clipPath', { id: uid }, defs);
    sCI(cx, cy, r, '#000', cp);
    const inner = sG({ 'clip-path': `url(#${uid})` }, g);
    sCI(cx, cy, r, bgCol, inner);
    const sc = (r / 102) * 0.60;
    const actorY = cy + r * 2.14;
    const actor = createNarrativeActor(inner, defs, role, cx, actorY, sc, { initDir: opts.dir ?? 0.14 });
    actor.holder.querySelectorAll('[data-char-head-box]').forEach((el) => el.removeAttribute('data-char-head-box'));
    actor.update({ t: 0, uBodyDir: opts.dir ?? 0.14, mood: opts.mood || 'smile', gesture: 'idle' });
    return { g, actor };
  }

  // Note #3: Soft-Glowing Paired Left/Right Footstep Trail (03A)
  function drawGlowingFootstepTrail(parent) {
    const g = sG({ 'pointer-events': 'none' }, parent);
    // Waypoints: Lt.1 Gudang -> Lt.1 Resepsionis -> Up Staircase -> Lt.2 Kepala Ops -> Pengadaan -> IT
    const pts = [];
    for (let x = 640; x <= 1445; x += 85) pts.push([x, 824]);
    for (let i = 0; i <= 5; i++) pts.push([1485 + i * 40, 805 - i * 67.4]);
    for (let x = 1635; x >= 535; x -= 100) pts.push([x, 468]);

    const steps = pts.map((p, i) => {
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len;
      const ny = dx / len;
      const side = (i % 2 === 0 ? 1 : -1) * 8.2;
      const sx = p[0] + nx * side;
      const sy = p[1] + ny * side;
      const angDeg = Math.atan2(dy, dx) * 180 / Math.PI;

      const sg = sG({ opacity: '0' }, g);
      // Soft pulsing double halo bloom behind each shoe print (gentle connected glow!)
      const haloOuter = sEL(1, 0, 24, 14.5, PAL.CYAN_ELEC, sg, { filter: 'url(#footstepSoftGlow)', opacity: '0.45' });
      const haloInner = sEL(1, 0, 15.5, 9.8, '#8AF0F4', sg, { opacity: '0.52' });
      // Crisp high-contrast shoe sole + heel silhouette rotated along walking direction
      sPA('M 1.0 -5.6 C 6.2 -6.2 13.4 -4.6 13.8 0 C 13.4 4.6 6.2 6.2 1.0 5.6 C -0.4 3.4 -0.4 -3.4 1.0 -5.6 Z', PAL.TEAL_PRIMARY, sg);
      sPA('M -8.8 -4.2 C -4.6 -4.6 -2.2 -3.4 -2.2 0 C -2.2 3.4 -4.6 4.6 -8.8 4.2 C -11.4 3.6 -11.8 -3.6 -8.8 -4.2 Z', PAL.NAVY_PRIMARY, sg);
      sEL(6.4, 0, 3.8, 2.1, PAL.CYAN_ELEC, sg, { opacity: '0.88' });
      return { sg, haloOuter, haloInner, sx, sy, angDeg, idx: i };
    });

    return {
      el: g,
      update(lt, tSec, tStart = 4.60) {
        steps.forEach((st) => {
          const tStep = tStart + st.idx * 0.115;
          const uRev = easeOutCubic(clamp01((lt - tStep) / 0.36));
          if (uRev <= 0.005) {
            st.sg.setAttribute('opacity', '0');
            return;
          }
          // Gentle traveling breathing glow wave!
          const wave = 0.5 + 0.5 * Math.sin(tSec * 3.1 - st.idx * 0.42);
          const op = uRev * (0.78 + 0.22 * wave);
          const hOutOp = 0.24 + 0.44 * wave;
          const hInOp  = 0.30 + 0.42 * wave;
          const sc = lerp(0.72, 1.04, uRev) * (0.96 + 0.08 * wave);
          st.sg.setAttribute('opacity', op.toFixed(3));
          st.haloOuter.setAttribute('opacity', hOutOp.toFixed(3));
          st.haloInner.setAttribute('opacity', hInOp.toFixed(3));
          st.sg.setAttribute('transform', `translate(${st.sx.toFixed(1)}, ${st.sy.toFixed(1)}) rotate(${st.angDeg.toFixed(1)}) scale(${sc.toFixed(3)})`);
        });
      }
    };
  }

  // Note #5: Monochrome Grayscale Thought-Cloud Illustration (Customer Calling on Phone -> Fading Silence)
  function drawMonochromeCallThoughtCloud(parent, cx, cy) {
    const wrap = sG({ 'data-self-tf': '1', opacity: '0' }, parent);
    // 3 Rising thought puffs below cloud (kept well above Rani's headBox!)
    const puff1 = sCI(-34, 96, 5.5, '#EDF1F6', wrap, { opacity: '0' });
    const puff2 = sCI(-22, 82, 8.2, '#F2F5F9', wrap, { opacity: '0' });
    const puff3 = sCI(-8,  65, 11.5, '#F8FAFC', wrap, { opacity: '0' });

    const cloudG = sG({ opacity: '0' }, wrap);
    // Soft sculpted cloud silhouette + drop shadow (0% text inside!)
    sR(-146, -66, 296, 128, 'rgba(14, 22, 38, 0.18)', 58, cloudG);
    sR(-153, -75, 306, 136, '#CBD5E1', 62, cloudG);
    [[-92, -62, 44], [-22, -72, 52], [54, -64, 46], [108, -32, 38], [-108, -28, 38]].forEach(([bx, by, br]) => {
      sCI(bx, by, br + 5, '#CBD5E1', cloudG);
    });
    sR(-148, -70, 296, 126, '#F7F9FC', 58, cloudG);
    [[-92, -62, 44], [-22, -72, 52], [54, -64, 46], [108, -32, 38], [-108, -28, 38]].forEach(([bx, by, br]) => {
      sCI(bx, by, br, '#F7F9FC', cloudG);
    });
    // Subtle monochrome inner vignette frame
    sR(-124, -48, 248, 86, '#E6EBF2', 36, cloudG);

    // Grayscale Customer Executive Silhouette on Left (#2B3340 / #5A6475 / #9AA4B4)
    const custG = sG({ transform: 'translate(-56, 8)' }, cloudG);
    // Shoulders & suit in monochrome charcoal/slate
    sPA('M -34 30 C -32 4 -18 -6 0 -6 C 18 -6 32 4 34 30 Z', '#3B4454', custG);
    sPA('M -8 -6 L 0 14 L 8 -6 Z', '#F2F5F8', custG);
    sPA('M -2.5 -4 L 2.5 -4 L 3.5 14 L 0 19 L -3.5 14 Z', '#687385', custG);
    // Grayscale head + hair + glasses
    sCI(0, -24, 18, '#F2F5F8', custG);
    sPA('M -19 -25 C -20 -44 -8 -48 0 -48 C 10 -48 20 -42 19 -24 C 15 -34 5 -36 -4 -35 C -12 -34 -16 -30 -19 -25 Z', '#232A36', custG);
    sR(-12, -26, 9, 5.5, '#4A5363', 2, custG);
    sR(  3, -26, 9, 5.5, '#4A5363', 2, custG);
    // Monochrome telephone handset held to ear!
    sR(14, -32, 9, 22, '#1E2430', 4, custG, { transform: 'rotate(18, 18, -21)' });

    // Animated Monochrome Sound / Ring Arcs -> Dimming into Dashed Silence
    const wavesG = sG({ transform: 'translate(-12, -12)' }, cloudG);
    const w1 = sPA('M 0 -8 Q 9 0 0 8', 'none', wavesG, { stroke: '#3B4454', 'stroke-width': '3.0', 'stroke-linecap': 'round' });
    const w2 = sPA('M 10 -15 Q 23 0 10 15', 'none', wavesG, { stroke: '#5D6778', 'stroke-width': '2.8', 'stroke-linecap': 'round' });
    const w3 = sPA('M 21 -22 Q 38 0 21 22', 'none', wavesG, { stroke: '#848F9F', 'stroke-width': '2.5', 'stroke-linecap': 'round' });

    // Grayscale Desk Phone Receiver on Right of Cloud
    const phG = sG({ transform: 'translate(68, 4)' }, cloudG);
    sR(-24, 2, 48, 18, '#495262', 5, phG);
    const handsetG = sG({}, phG);
    sPA('M -26 -6 C -16 -16 16 -16 26 -6 L 22 2 C 12 -5 -12 -5 -22 2 Z', '#232A36', handsetG);
    // Monochrome '...' silence dots when call doesn't happen
    const silenceDotsG = sG({ opacity: '0' }, cloudG);
    sCI(16, -24, 3.2, '#6E7889', silenceDotsG);
    sCI(28, -24, 3.2, '#6E7889', silenceDotsG);
    sCI(40, -24, 3.2, '#6E7889', silenceDotsG);

    return {
      el: wrap,
      update(lt, tSec, tIn = 0.90, tOut = 5.45) {
        const uAllOut = tOut !== null ? easeInOutCubic(clamp01((lt - tOut) / 0.36)) : 0;
        if (lt < tIn || uAllOut >= 0.995) {
          wrap.setAttribute('opacity', '0');
          return;
        }
        wrap.setAttribute('opacity', (1 - uAllOut).toFixed(3));
        puff1.setAttribute('opacity', easeOutCubic(clamp01((lt - tIn) / 0.18)).toFixed(2));
        puff2.setAttribute('opacity', easeOutCubic(clamp01((lt - (tIn + 0.14)) / 0.18)).toFixed(2));
        puff3.setAttribute('opacity', easeOutCubic(clamp01((lt - (tIn + 0.28)) / 0.18)).toFixed(2));

        const uCloud = easeOutBackSoft(clamp01((lt - (tIn + 0.38)) / 0.42));
        cloudG.setAttribute('opacity', clamp01(uCloud * 1.2).toFixed(3));
        const floatY = Math.sin(tSec * 2.2) * 3.0;
        wrap.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + floatY).toFixed(1)}) scale(${lerp(0.88, 1.0, clamp01(uCloud)).toFixed(3)})`);

        // First half (lt < 3.6s): imagined customer actively ringing; Second half (lt >= 3.6s): fades into silent monochrome!
        const uFadeSilent = easeInOutCubic(clamp01((lt - 3.55) / 0.65));
        const ringPulse = (1 - uFadeSilent) * (0.5 + 0.5 * Math.sin(tSec * 10.0));
        w1.setAttribute('opacity', (0.20 + 0.75 * ringPulse).toFixed(2));
        w2.setAttribute('opacity', (0.14 + 0.75 * clamp01(Math.sin(tSec * 10.0 - 0.7)) * (1 - uFadeSilent)).toFixed(2));
        w3.setAttribute('opacity', (0.10 + 0.75 * clamp01(Math.sin(tSec * 10.0 - 1.4)) * (1 - uFadeSilent)).toFixed(2));
        custG.setAttribute('opacity', lerp(0.96, 0.72, uFadeSilent).toFixed(2));
        const ringShake = (1 - uFadeSilent) * Math.sin(tSec * 22.0) * 3.5;
        handsetG.setAttribute('transform', `translate(0, ${(-Math.abs(ringShake) * 0.5).toFixed(1)}) rotate(${ringShake.toFixed(1)})`);
        silenceDotsG.setAttribute('opacity', (uFadeSilent * 0.88).toFixed(2));
      }
    };
  }

  // Note #6: Motion Role Badge Positioned Cleanly ABOVE Each Character's Head (04A)
  function drawOverheadRoleBadge(parent, cx, cy, labelStr, bgCol, iconType) {
    const fs = 14.2;
    const w = Math.max(158, Math.ceil(labelStr.length * fs * 0.61 + 66));
    const h = 38;
    const hw = w / 2, hh = h / 2;

    const g = sG({ 'data-self-tf': '1', opacity: '0' }, parent);
    // Downward pointer triangle aimed at character crown + soft shadow
    sPA(`M -8 ${hh - 1} L 0 ${hh + 9} L 8 ${hh - 1} Z`, bgCol, g);
    sR(-hw + 2, -hh + 4, w, h, 'rgba(8, 17, 38, 0.24)', hh, g);
    sR(-hw, -hh, w, h, bgCol, hh, g);

    // Role Icon Medallion on Left
    const ix = -hw + 21;
    sCI(ix, 0, 12.5, PAL.CYAN_ELEC, g);
    if (iconType === 'user') {
      sCI(ix, -3, 4.0, PAL.NAVY_DARKEST, g);
      sPA(`M ${ix - 6.5} 6 C ${ix - 6} 1 ${ix + 6} 1 ${ix + 6.5} 6 Z`, PAL.NAVY_DARKEST, g);
    } else if (iconType === 'tech') {
      sR(ix - 5.5, -5.5, 11, 8, PAL.NAVY_DARKEST, 1.5, g);
      sR(ix - 3, 4, 6, 2, PAL.NAVY_DARKEST, 1, g);
    } else if (iconType === 'buyer') {
      sR(ix - 5, -3, 10, 8.5, PAL.NAVY_DARKEST, 1.5, g);
      sPA(`M ${ix - 3} -3 C ${ix - 3} -7 ${ix + 3} -7 ${ix + 3} -3`, 'none', g, { stroke: PAL.NAVY_DARKEST, 'stroke-width': '1.8' });
    } else if (iconType === 'decider') {
      sPA(`M ${ix - 6} 4 L ${ix - 5} -4 L ${ix - 1.5} 0 L ${ix} -5.5 L ${ix + 1.5} 0 L ${ix + 5} -4 L ${ix + 6} 4 Z`, PAL.NAVY_DARKEST, g);
    } else {
      sPA(`M ${ix} -6.5 L ${ix + 6} -3.5 V 1.5 C ${ix + 6} 5 ${ix + 3} 6.8 ${ix} 7.8 C ${ix - 3} 6.8 ${ix - 6} 5 ${ix - 6} 1.5 V -3.5 Z`, PAL.NAVY_DARKEST, g);
    }

    sTX(12, 5, labelStr, fs, PAL.WHITE, g, { weight: 600 });

    return {
      el: g,
      show(lt, tSec, tIn) {
        const u = easeOutBackSoft(clamp01((lt - tIn) / 0.42));
        if (u <= 0.005) {
          g.setAttribute('opacity', '0');
          return;
        }
        const floatY = Math.sin(tSec * 2.8 + cx * 0.01) * 2.4;
        const dy = (1 - clamp01(u)) * 12 + floatY;
        const sc = lerp(0.86, 1.0, clamp01(u));
        g.setAttribute('opacity', clamp01(u * 1.25).toFixed(3));
        g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + dy).toFixed(1)}) scale(${sc.toFixed(4)})`);
      }
    };
  }

  // Helper: 3-Phase Animated Split-Screen Stage Controller (Full-Screen Establish -> Split-In + Auto-Recenter -> Split-Out Resolution!)
  function createFullToSplitRig(parentG, defs, tagId) {
    const clipL = sN('clipPath', { id: 'fsClipL_' + tagId }, defs);
    const rectL = sR(-320, -240, 2560, 1560, '#000', 0, clipL);
    const clipR = sN('clipPath', { id: 'fsClipR_' + tagId }, defs);
    const rectR = sR(1928, -240, 2560, 1560, '#000', 0, clipR);

    const leftOuter  = sG({ 'clip-path': `url(#fsClipL_${tagId})` }, parentG);
    const leftPanG   = sG({}, leftOuter);
    const rightOuter = sG({ 'clip-path': `url(#fsClipR_${tagId})`, display: 'none', opacity: '0' }, parentG);
    const rightPanG  = sG({}, rightOuter);
    const dividerEl  = sR(1928, -240, 8, 1560, PAL.NAVY_DARKEST, 0, parentG, { opacity: '0' });

    return {
      leftPanG,
      rightHost: rightPanG,
      updateSplit(uInRaw, uOutRaw = 0, outWinner = 'right') {
        const uIn  = easeInOutCubic(clamp01(uInRaw));
        const uOut = easeInOutCubic(clamp01(uOutRaw));

        let splitX = lerp(1928, 956, uIn);
        let panLX  = lerp(480, 0, uIn);
        let panRX  = lerp(220, 0, uIn);

        if (uOut > 0.0001) {
          if (outWinner === 'left') {
            splitX = lerp(splitX, 1928, uOut);
            panLX  = lerp(panLX, 480, uOut);
            panRX  = lerp(panRX, 220, uOut);
          } else {
            splitX = lerp(splitX, -12, uOut);
            panLX  = lerp(panLX, -260, uOut);
            panRX  = lerp(panRX, -480, uOut);
          }
        }

        leftPanG.setAttribute('transform', `translate(${panLX.toFixed(2)}, 0)`);
        rightPanG.setAttribute('transform', `translate(${panRX.toFixed(2)}, 0)`);

        const showL = !(outWinner === 'right' && uOut >= 0.998);
        const showR = uIn > 0.002 && !(outWinner === 'left' && uOut >= 0.998);

        if (!showL) {
          leftOuter.setAttribute('display', 'none');
          leftOuter.setAttribute('opacity', '0');
        } else {
          leftOuter.setAttribute('display', 'block');
          leftOuter.setAttribute('opacity', outWinner === 'right' ? clamp01(1 - (uOut - 0.85) / 0.15).toFixed(3) : '1');
          setA(rectL, { x: '-320', width: Math.max(0, splitX + 320).toFixed(1) });
        }

        if (!showR) {
          rightOuter.setAttribute('display', 'none');
          rightOuter.setAttribute('opacity', '0');
        } else {
          rightOuter.setAttribute('display', 'block');
          const opIn  = clamp01(uIn * 1.5);
          const opOut = outWinner === 'left' ? clamp01(1 - (uOut - 0.82) / 0.18) : 1;
          rightOuter.setAttribute('opacity', (opIn * opOut).toFixed(3));
          const rx0 = Math.max(-320, splitX + 8);
          setA(rectR, { x: rx0.toFixed(1), width: Math.max(0, 2320 - rx0).toFixed(1) });
        }

        const divVisible = splitX > 2 && splitX < 1918;
        if (!divVisible) {
          dividerEl.setAttribute('opacity', '0');
        } else {
          const dOp = clamp01(uIn * 2.0) * clamp01((1 - uOut) * 2.2);
          setA(dividerEl, { x: splitX.toFixed(1), opacity: dOp.toFixed(3) });
        }
      }
    };
  }

  const SHOTS = [
    // =========================================================================
    // 01A (0.00 - 8.40s): Kantor Rani Pagi -> Active Seated OTS Monitor Kalender
    // =========================================================================
    {
      id: '01A', file: 's01a.jpg', scene: 'SC01 · Minggu ke-2 di Kantor Rani',
      title: 'Pagi di Area Kerja Rani: Jalan Masuk Halus & Aktif Bekerja di Depan Monitor Kalender',
      setSetup: 'Studio B2B Rani Pagi → 50mm Active OTS Monitor Meja', size: 'Medium Follow → Active OTS', angle: 'Eye-level 35mm → OTS 50mm',
      camMove: 'Calm Follow Walk z1.08→1.02 → Active OTS Drift z1.00→1.06', lens: '35mm / 50mm',
      start: 0.00, end: 8.40, inT: 0.70, midT: 4.35, peakT: 7.55, transMode: 'characterWalkPass',
      sfx: [
        { t: 0.48, type: 'footstep', x: 700, label: '01A Rani calm morning walk step 1' },
        { t: 1.24, type: 'footstep', x: 605, label: '01A Rani calm morning walk step 2' },
        { t: 2.00, type: 'footstep', x: 515, label: '01A Rani calm morning walk step 3' },
        { t: 2.58, type: 'cloth',    x: 500, label: '01A Rani sits at oak desk' },
        { t: 3.90, type: 'card_pop', x: 1140, label: '01A OTS Monitor Kalender Minggu ke-2' },
        { t: 5.55, type: 'sub_pop',  x: 1140, label: '01A Blok Panggilan & Rapat Padat' },
        { t: 6.25, type: 'typing',   x: 720, dur: 1.7, label: '01A Rani checks busy schedule' }
      ],
      camKfs: [[0, 960, 540, 1.00], [8.40, 960, 540, 1.00]],
      build(camG, defs, idx) {
        const act1 = sG({}, camG);
        const env1 = buildWorkplaceEnv(act1, defs, idx, 'rani_desk_office', {
          vp: { x: 960, y: 452 }, roomHalfW: 355, clockHour: 8.15, noDoor: true, noSign: true
        });
        drawDeskOfficeChair(env1.hero, 1265, 686, 0.44);
        const bgColleague = createNarrativeActor(env1.hero, defs, 'riko', 1265, 688, 0.46, { initDir: -0.55 });
        bgColleague.holder.querySelectorAll('[data-char-head-box]').forEach((el) => el.removeAttribute('data-char-head-box'));
        drawMetricDesk(env1.hero, 1230, 692, env1.horizonY, { widthCm: 125, laptop: true, laptopOffset: -42 });

        const raniGroundY = 838;
        const scRani = charScaleAt(raniGroundY, env1.horizonY, 166);
        // Grounded squarely on open tiled floor (140px clear of left wall wainscot!)
        drawDeskOfficeChair(env1.hero, 545, 836, scRani * 0.95);
        const rani = createNarrativeActor(env1.hero, defs, 'rani', 825, raniGroundY, scRani, { initDir: -0.78 });
        const desk01 = drawMetricDesk(env1.hero, 560, 844, env1.horizonY, {
          widthCm: 144, laptop: true, laptopOffset: 88, mug: true, calendar: true, phone: true
        });

        // Live incoming notification badge above laptop as Rani sits down at her busy desk!
        const notifPingG = sG({ 'data-self-tf': '1', opacity: '0' }, env1.uiG);
        sR(-118, -22, 236, 44, PAL.CORAL_DARK, 22, notifPingG);
        sCI(-92, 0, 10, PAL.GOLD_ACCENT, notifPingG);
        sTX(12, 6, '6 Agenda & Panggilan!', 13.4, PAL.WHITE, notifPingG, { weight: 700 });

        const pillIn = drawContextPill(act1, 435, 258, 'Minggu ke-2 · Akun Baru', { bg: PAL.NAVY_PRIMARY });
        const kinIntro = drawKineticCalloutText(act1, defs, 885, 188, {
          text: 'Jadwal padat belum tentu punya arah jelas',
          accentWords: ['padat', 'arah', 'jelas'],
          size: 20,
          tIn: 0.45,
          tOut: 3.05,
          wordStep: 0.085
        });
        const act1CamKfs = [[0.00, 760, 585, 1.16], [2.46, 635, 582, 1.15], [3.10, 635, 582, 1.15], [4.05, 860, 555, 1.04]];

        // Sub-Act 2: Active 3/4-Rear Seated Working Rani (2-Hand Keyboard Typing -> Mouse) + Monitor Kalender!
        const act2 = sG({ display: 'none', opacity: '0' }, camG);
        const env2 = buildWorkplaceEnv(act2, defs, idx, 'rani_desk_office', {
          solidBoardWall: true, clockHour: 8.20, noDoor: true, noSign: true
        });
        drawOtsDeskForeground(env2.hero);
        const ots = drawOtsShoulder(env2.fgG, defs, 'left', 'rani');

        const calMon = drawDiegeticWindow(env2.hero, 1118, 468, 1010, 430, 'KALENDER KERJA RANI · MINGGU KE-2 (AKUN PT MITRA LOGISTIK)', {
          fixture: 'monitor', withDeskStand: true, standH: 54, hdrSize: 13.8, stickyNote: true, bg: '#F4F9FC', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.TEAL_PRIMARY
        });
        const calInner = sG({ transform: 'translate(0, 5) scale(0.84)' }, calMon.body);
        const slots = [
          { x: -555, y: -156, time: '09:00', txt: 'Panggilan Koordinasi Gudang',    col: PAL.TEAL_PRIMARY },
          { x:   15, y: -156, time: '10:30', txt: 'Rapat Tinjauan SLA Mingguan',    col: PAL.NAVY_MID },
          { x: -555, y:  -62, time: '13:00', txt: 'Tindak Lanjut Tiket Armada #14', col: PAL.AMBER_WARM },
          { x:   15, y:  -62, time: '14:30', txt: 'Panggilan Teknis Integrasi IT',  col: PAL.TEAL_BRIGHT },
          { x: -555, y:   32, time: '15:30', txt: 'Rapat Evaluasi Kuota Layanan',   col: PAL.CORAL_WARN },
          { x:   15, y:   32, time: '16:30', txt: 'Rekap Harian & Jadwal Besok',    col: PAL.NAVY_PRIMARY }
        ];
        const slotEls = slots.map((s, si) => {
          const sg = sG({ opacity: '0' }, calInner);
          sR(s.x, s.y, 540, 74, PAL.WHITE, 12, sg);
          sR(s.x, s.y, 106, 74, s.col, 12, sg);
          sTX(s.x + 53, s.y + 44, s.time, 16, PAL.WHITE, sg, { weight: 700 });
          sTX(s.x + 126, s.y + 44, s.txt, 15.0, PAL.NAVY_PRIMARY, sg, { anchor: 'start', weight: 600 });
          return { sg, t0: 4.15 + si * 0.24 };
        });
        const sumBar = sG({ opacity: '0' }, calInner);
        sR(-555, 130, 1110, 68, '#EAF6F8', 12, sumBar);
        sTX(0, 171, 'Kalender Penuh Panggilan & Rapat — Namun Apakah Arahnya Sudah Tepat?', 15.2, PAL.TEAL_DARK, sumBar, { weight: 700 });
        const act2CamKfs = [[3.45, 960, 540, 1.00], [5.55, 960, 540, 1.00], [7.25, 1085, 488, 1.20], [8.40, 1085, 488, 1.20]];

        return {
          tick(lt, t) {
            const uSw = (lt - 3.45) / 0.58;
            applySmoothSubActDissolve(act1, act2, uSw);
            applyActCam(act1, act1CamKfs, lt);
            applyActCam(act2, act2CamKfs, lt);

            if (uSw < 0.999) {
              bgColleague.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: -0.55, mood: 'focused', gesture: 'typeDesk' });
              const wSeg = evalEasyEaseWalk(lt, 0.06, 2.32, 825, 545, 1.65);
              let sit = 0, mood = 'smile', gest = 'idle';
              let turn = { uBodyDir: -0.78, uHeadDir: -0.78, uGaze: -0.88, uBangs: -0.78, uBackHair: -0.78 };
              if (wSeg.done) {
                sit = clamp01((lt - 2.40) / 0.85);
                turn = rani.evalStaggeredTurn(lt, 2.40, 0.65, -0.78, 0.65);
                mood = lt > 2.75 ? 'concerned' : 'focused';
                gest = sit > 0.62 ? 'typeDesk' : 'idle';
              }
              rani.setPlace(wSeg.x, raniGroundY, scRani, 1);
              rani.update({
                t, walkAmt: wSeg.walkAmt, phase: wSeg.active ? wSeg.phase : undefined,
                sitAmt: sit, showChair: false, mood, gesture: gest, propL: sit < 0.35 ? 'folder' : null,
                isSpeaking: lt > 0.35 && lt < 3.25, nodAmt: lt > 2.6 ? 1.8 : 0.8,
                ...turn, extraBlinks: [2.15]
              });
              const uPing = easeOutBackSoft(clamp01((lt - 2.48) / 0.36)) * (1 - easeInOutCubic(clamp01((lt - 3.32) / 0.25)));
              notifPingG.setAttribute('opacity', clamp01(uPing * 1.2).toFixed(3));
              notifPingG.setAttribute('transform', `translate(865, 536) scale(${lerp(0.88, 1.0, clamp01(uPing)).toFixed(3)})`);
              pillIn.show(lt, 0.25, 3.20);
              kinIntro.update(lt);
            }
            if (uSw > 0.001) {
              ots.work(t, { mode: lt < 6.35 ? 'typing' : 'mouse' });
              calMon.pop(lt, 3.85);
              slotEls.forEach((se) => se.sg.setAttribute('opacity', easeInOutCubic(clamp01((lt - se.t0) / 0.35)).toFixed(3)));
              sumBar.setAttribute('opacity', easeInOutCubic(clamp01((lt - 5.85) / 0.42)).toFixed(3));
            }
          }
        };
      }
    },

    // =========================================================================
    // 02A (8.40 - 16.60s): 3-Phase Animated Split — Full-Screen Pak Darma -> Split-In Mas Joko -> Split-Out!
    // =========================================================================
    {
      id: '02A', file: 's02a.jpg', scene: 'SC01 · Paradoks Dua Pihak Pelanggan',
      title: 'Full-Screen Kepala Operasional Bisu → Split-In Gudang Mas Joko → Split-Out',
      setSetup: 'Full-Screen Ruang Pak Darma → Split-In ↔ Split-Out Gudang Mas Joko', size: 'Full → 50/50 Split → Full', angle: 'Eye-level 50mm',
      camMove: 'Direct Push-In Pak Darma z1.00→1.18 → Pull-Back Split-In z1.00 → Split-Out Push z1.14', lens: '50mm',
      start: 8.40, end: 16.60, inT: 10.80, midT: 14.30, peakT: 16.25, transMode: 'cameraDollyPan',
      sfx: [
        { t: 10.20, type: 'cross',   x: 960,  label: '02A Pak Darma 0 balasan' },
        { t: 12.58, type: 'wipe',    x: 960, dur: 0.44, label: '02A Motivated Split-In opens Mas Joko' },
        { t: 12.95, type: 'phone',   x: 1385, label: '02A J-Cut Mas Joko phone call' },
        { t: 13.45, type: 'sub_pop', x: 1385, label: '02A Bubble Mas Joko' },
        { t: 14.55, type: 'check',   x: 1385, label: '02A Panggilan tiap hari' }
      ],
      camKfs: [
        [0.00, 960, 540, 1.00],
        [1.90, 960, 526, 1.18],
        [3.85, 960, 526, 1.18],
        [4.65, 960, 540, 1.00],
        [7.00, 960, 540, 1.00],
        [7.85, 945, 535, 1.12],
        [8.20, 945, 535, 1.12]
      ],
      build(camG, defs, idx) {
        const splitRig = createFullToSplitRig(camG, defs, '02a_' + idx);

        const envL = buildWorkplaceEnv(splitRig.leftPanG, defs, idx, 'client_darma_office', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true, lowWindow: true, noClock: true
        });
        const scDarma = charScaleAt(828, envL.horizonY, 172);
        drawDeskOfficeChair(envL.hero, 495, 826, scDarma * 0.94);
        const darma = createNarrativeActor(envL.hero, defs, 'darma', 495, 828, scDarma, { initDir: 0.52 });
        drawMetricDesk(envL.hero, 520, 838, envL.horizonY, { widthCm: 126, executive: true, laptop: true, laptopOffset: 80 });

        const chatMon = drawDiegeticWindow(splitRig.leftPanG, 480, 198, 456, 172, 'KOTAK PESAN · PAK DARMA (KEPALA OPS)', {
          fixture: 'monitor', withDeskStand: false, ceilingRods: true, hdrCol: PAL.NAVY_DEEP, accent: PAL.CORAL_WARN
        });
        const msgSentG = sG({ opacity: '0' }, chatMon.body);
        sR(-204, -24, 330, 34, '#EBF3F7', 8, msgSentG);
        sTX(-188, -2, 'Rani: Selamat pagi Pak, izin kirim...', 12.8, PAL.NAVY_PRIMARY, msgSentG, { anchor: 'start' });
        const msgZeroG = sG({ opacity: '0' }, chatMon.body);
        sR(-204, 18, 408, 42, '#FDECEC', 8, msgZeroG);
        sTX(0, 44, '3 Pesan Terkirim · 0 Balasan', 14.2, PAL.CORAL_DARK, msgZeroG, { weight: 700 });
        // Cleanly placed in open space between chatMon and Pak Darma (ZERO desk/leg overlap!)
        const pillL = drawContextPill(splitRig.leftPanG, 485, 386, 'Belum Membalas', { bg: PAL.CORAL_DARK, badge: 'cross' });

        const envR = buildWorkplaceEnv(splitRig.rightHost, defs, idx, 'client_warehouse', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true
        });
        const scJoko = charScaleAt(828, envR.horizonY, 171);
        const joko = createNarrativeActor(envR.hero, defs, 'joko', 1415, 828, scJoko, { initDir: -0.35 });
        const bubJoko = drawStoryBubble(splitRig.rightHost, 1420, 212, 'Halo Mbak Rani!', 'Truk Dok 2 sudah siap muat!', 'downRight');
        // Cleanly placed in open space below bubble & above Mas Joko (ZERO leg overlap!)
        const pillR = drawContextPill(splitRig.rightHost, 1435, 376, 'Menelepon Tiap Hari', { bg: PAL.TEAL_PRIMARY, badge: 'check' });

        return {
          tick(lt, t) {
            const uIn  = (lt - 4.15) / 0.63;
            const uOut = (lt - 7.10) / 0.62;
            splitRig.updateSplit(uIn, uOut, 'right');

            darma.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: 0.52, uHeadDir: 0.62, uGaze: 0.82,
              mood: 'focused', gesture: 'typeDesk', lookDown: 0.55
            });
            chatMon.pop(lt, 0.35);
            const uMsg1 = easeOutCubic(clamp01((lt - 0.65) / 0.38));
            msgSentG.setAttribute('opacity', uMsg1.toFixed(3));
            msgSentG.setAttribute('transform', `translate(0, ${((1 - uMsg1) * 8).toFixed(1)})`);
            const uMsg2 = easeOutBackSoft(clamp01((lt - 1.55) / 0.42));
            msgZeroG.setAttribute('opacity', clamp01(uMsg2 * 1.2).toFixed(3));
            msgZeroG.setAttribute('transform', `scale(${lerp(0.92, 1.0, clamp01(uMsg2)).toFixed(3)})`);
            pillL.show(lt, 1.75);

            if (uIn > 0.005) {
              const jokoActive = lt > 4.25;
              joko.update({
                t, sitAmt: 0, uBodyDir: -0.32, uHeadDir: -0.25, uGaze: -0.35,
                mood: jokoActive ? 'smile' : 'neutral',
                gesture: jokoActive ? 'phoneEar' : 'idle',
                propL: 'clipboard',
                propR: jokoActive ? 'phone' : null,
                nodAmt: jokoActive ? 2.2 : 0.8,
                isSpeaking: jokoActive && lt < 7.05
              });
              bubJoko.show(lt, 4.55);
              pillR.show(lt, 5.25);
            }
          }
        };
      }
    },

    // =========================================================================
    // 02B (16.60 - 28.60s): Realistic Grounded 3/4 Office Consultation (Rani & Nadia + 3 Fokus Glassboard!)
    // =========================================================================
    {
      id: '02B', file: 's02b.jpg', scene: 'SC02 · Tiga Fokus Rencana Interaksi',
      title: 'Diskusi Meja Rani & Team Lead Nadia: Menyusun 3 Fokus Rencana Interaksi Akun B2B',
      setSetup: 'Ruang Kerja Rani & Nadia + Papan Kaca 3 Fokus Rencana Interaksi', size: 'Wide Collaboration → Guided Push-In → Wide', angle: 'Eye-level 35mm',
      camMove: 'Wide Two-Shot z1.00 → Guided Push-In Fokus 01–03 z1.14 → Pull-Back z1.00', lens: '35mm',
      start: 16.60, end: 28.60, inT: 18.20, midT: 22.65, peakT: 28.15, transMode: 'smoothCrossFade', transDur: 0.20,
      sfx: [
        { t: 17.05, type: 'paper',    x: 960, label: '02B Papan 3 Fokus Rencana settles' },
        { t: 21.85, type: 'card_pop', x: 1050, label: '02B Kolom 1 Siapa Dihubungi' },
        { t: 23.45, type: 'card_pop', x: 1325, label: '02B Kolom 2 Kekuatan Hubungan' },
        { t: 25.55, type: 'card_pop', x: 1600, label: '02B Kolom 3 Sesuai Etika' }
      ],
      camKfs: [
        [0.00, 960,  540, 1.00],
        [1.90, 960,  540, 1.00],
        [3.20, 1085, 472, 1.14],
        [10.40, 1085, 472, 1.14],
        [11.60, 960, 540, 1.00],
        [12.00, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', {
          vp: { x: 960, y: 452 }, roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const sc = charScaleAt(840, env.horizonY, 166);
        drawDeskOfficeChair(env.hero, 445, 838, sc * 0.94);
        const rani  = createNarrativeActor(env.hero, defs, 'rani',  445, 840, sc, { initDir: 0.68 });
        drawMetricDesk(env.hero, 482, 848, env.horizonY, { widthCm: 132, laptop: true, laptopOffset: -72, mug: true, mugOffset: 78 });
        const nadia = createNarrativeActor(env.hero, defs, 'nadia', 725, 840, sc * 0.99, { initDir: 0.58 });

        const sheet = drawDiegeticWindow(env.uiG, 1335, 398, 860, 418, 'LEMBAR KERJA · RENCANA INTERAKSI AKUN B2B', {
          fixture: 'glassboard', hdrSize: 13.8, bg: PAL.CREAM_PAPER, hdrCol: PAL.NAVY_PRIMARY, accent: PAL.GOLD_ACCENT
        });
        const sheetInner = sG({ transform: 'translate(0, 10) scale(0.715)' }, sheet.body);
        sTX(0, -182, 'AKUN SASARAN: PT MITRA LOGISTIK', 17.5, PAL.TEAL_PRIMARY, sheetInner, { weight: 700, allCaps: true });

        const cols = [
          { cx: -385, t0: 2.15, num: '01', title: 'Siapa Dihubungi', sub: 'Pemetaan peran Buying Center', col: PAL.NAVY_PRIMARY, icon: 'net' },
          { cx:    0, t0: 5.40, num: '02', title: 'Seberapa Kuat',   sub: 'Skor bukti perilaku (-3..+3)', col: PAL.TEAL_PRIMARY, icon: 'bar' },
          { cx:  385, t0: 8.40, num: '03', title: 'Sesuai Etika',    sub: 'Patuh UU PDP & antigratifikasi', col: PAL.TEAL_DARK,   icon: 'shield' }
        ];
        const skelG = sG({}, sheetInner);
        const skelCols = cols.map((c) => {
          const sg1 = sG({ opacity: '0' }, skelG);
          const r = sR(c.cx - 174, -142, 348, 348, 'none', 16, sg1);
          r.setAttribute('stroke', '#B8C7D3'); r.setAttribute('stroke-width', '2'); r.setAttribute('stroke-dasharray', '8 7');
          sTX(c.cx, 32, `FOKUS ${c.num}`, 16, '#9AAABB', sg1, { weight: 600, allCaps: true });
          return { sg1, t0: c.t0 };
        });

        const colCards = cols.map((c) => {
          const cg = sG({ 'data-self-tf': '1', opacity: '0' }, sheetInner);
          sR(c.cx - 174, -142, 348, 348, '#F2F7FA', 16, cg);
          sR(c.cx - 174, -142, 348, 54, c.col, 16, cg);
          sR(c.cx - 174, -108, 348, 20, c.col, 0, cg);
          sTX(c.cx, -108, `FOKUS ${c.num}`, 15.5, PAL.CYAN_ELEC, cg, { weight: 700, allCaps: true });
          if (c.icon === 'net') {
            sCI(c.cx, -38, 16, PAL.TEAL_PRIMARY, cg);
            sCI(c.cx - 46, -12, 12, PAL.NAVY_MID, cg);
            sCI(c.cx + 46, -12, 12, PAL.NAVY_MID, cg);
            sLN(`M ${c.cx - 34} -18 L ${c.cx - 14} -31`, PAL.TEAL_BRIGHT, 3, cg);
            sLN(`M ${c.cx + 34} -18 L ${c.cx + 14} -31`, PAL.TEAL_BRIGHT, 3, cg);
          } else if (c.icon === 'bar') {
            sR(c.cx - 48, -28, 22, 26, PAL.SLATE_COOL, 4, cg);
            sR(c.cx - 12, -44, 22, 42, PAL.TEAL_BRIGHT, 4, cg);
            sR(c.cx + 24, -60, 22, 58, PAL.MINT_OK, 4, cg);
          } else {
            sPA(`M ${c.cx} -64 L ${c.cx + 30} -52 V -26 C ${c.cx + 30} -8 ${c.cx + 14} 2 ${c.cx} 8 C ${c.cx - 14} 2 ${c.cx - 30} -8 ${c.cx - 30} -26 V -52 Z`, PAL.TEAL_PRIMARY, cg);
            sPA(`M ${c.cx - 9} -28 L ${c.cx - 2} -20 L ${c.cx + 12} -36 L ${c.cx + 9} -39 L ${c.cx - 2} -26 L ${c.cx - 6} -31 Z`, PAL.WHITE, cg);
          }
          sTX(c.cx, 52, c.title, 20.5, PAL.NAVY_PRIMARY, cg, { weight: 700 });
          sTX(c.cx, 88, c.sub, 14, PAL.SLATE_COOL, cg, { weight: 500 });
          sR(c.cx - 115, 128, 230, 10, '#DAE7F0', 5, cg);
          sR(c.cx - 115, 152, 175, 10, '#DAE7F0', 5, cg);
          return { cg, ...c };
        });

        return {
          tick(lt, t) {
            sheet.pop(lt, 0.20);
            skelCols.forEach((k) => {
              const alive = lt < k.t0 - 0.04 ? easeInOutCubic(clamp01((lt - 0.65) / 0.45)) : 0;
              k.sg1.setAttribute('opacity', alive.toFixed(3));
            });
            colCards.forEach((c) => {
              const u = easeInOutCubic(clamp01((lt - c.t0) / 0.48));
              c.cg.setAttribute('opacity', u.toFixed(3));
              c.cg.setAttribute('transform', `translate(0, ${((1 - u) * 14).toFixed(1)})`);
            });
            rani.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: 0.68,
              mood: lt > 8.4 ? 'calm_assured' : 'focused',
              gesture: lt > 5.4 ? 'pointR' : 'writeDesk',
              propR: 'pen', nodAmt: lt > 5.4 ? 2.0 : 1.2
            });
            nadia.update({
              t: t + 0.4, sitAmt: 0, uBodyDir: lt > 2.0 ? 0.65 : -0.62,
              mood: 'calm_assured', gesture: lt > 2.1 ? 'pointR' : 'explain',
              propL: 'guideBook', isSpeaking: lt < 11.4, nodAmt: 2.0
            });
          }
        };
      }
    },

    // =========================================================================
    // 03A (28.60 - 40.25s): Cutaway 2 Lantai + Jejak Langkah Kaki Glow Halus (Note #3)
    // =========================================================================
    {
      id: '03A', file: 's03a.jpg', scene: 'SC03 · Siklus Panjang B2B',
      title: 'Gedung 2 Lantai PT Mitra Logistik: Jejak Langkah Interaksi Terhubung Berkedip Halus',
      setSetup: 'Cutaway 2 Lantai PT Mitra Logistik', size: 'Wide 2-Floor Cutaway', angle: 'Eye-level 28mm',
      camMove: 'Direct Follow Lt.1 Mas Joko z1.24 → Crane-Pan Up Lt.2 z1.20 → Wide Trail Overview z1.00', lens: '28mm',
      start: 28.60, end: 40.25, inT: 30.20, midT: 35.60, peakT: 39.20, transMode: 'cameraPushThrough',
      sfx: [
        { t: 29.30, type: 'sub_pop', x: 560,  label: '03A Lt.1 Mas Joko' },
        { t: 31.80, type: 'sub_pop', x: 980,  label: '03A Lt.2 Bu Wulan & Riko' },
        { t: 33.40, type: 'sub_pop', x: 1480, label: '03A Lt.2 Pak Darma' },
        { t: 35.75, type: 'check',   x: 620,  label: '03A Jejak Interaksi Konsisten' },
        { t: 38.45, type: 'cross',   x: 1320, label: '03A Satu Pertemuan Sesaat' }
      ],
      camKfs: [
        [0.00, 505, 602, 1.40],
        [1.50, 505, 602, 1.40],
        [3.60, 1345, 425, 1.36],
        [5.40, 1345, 425, 1.36],
        [6.80, 960, 540, 1.00],
        [11.65, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'mitra_2floor_cutaway');
        const riko  = createNarrativeActor(env.hero, defs, 'riko',  495,  454, 0.45, { initDir: 0.62 });
        drawMetricDesk(env.hero, 545, 458, 245, { widthCm: 135, laptop: true, laptopOffset: 52 });

        const wulan = createNarrativeActor(env.hero, defs, 'wulan', 985,  454, 0.45, { initDir: 0.58 });
        drawMetricDesk(env.hero, 1035, 458, 245, { widthCm: 135, executive: true, laptop: true, laptopOffset: 52 });

        const darma = createNarrativeActor(env.hero, defs, 'darma', 1485, 454, 0.46, { initDir: -0.58 });
        drawMetricDesk(env.hero, 1440, 458, 245, { widthCm: 138, executive: true, laptop: true, laptopOffset: -54 });

        const joko  = createNarrativeActor(env.hero, defs, 'joko',  565,  812, 0.47, { initDir: 0.65 });
        const sinta = createNarrativeActor(env.hero, defs, 'sinta', 1345, 812, 0.46, { initDir: -0.55 });
        drawMetricDesk(env.hero, 1315, 816, 603, { widthCm: 135, laptop: true, laptopOffset: -50, phone: true });

        const footTrail = drawGlowingFootstepTrail(env.uiG);
        const pill1 = drawContextPill(env.uiG, 735, 818, 'Jejak Interaksi Konsisten', { bg: PAL.TEAL_PRIMARY, badge: 'check', size: 16 });
        const pill2 = drawContextPill(env.uiG, 1185, 818, 'Satu Pertemuan Sesaat', { bg: PAL.CORAL_DARK, badge: 'cross', size: 16 });

        return {
          tick(lt, t) {
            const uRikoIn = clamp01(lt / 0.85);
            riko.setPlace(lerp(465, 495, easeInOutCubic(uRikoIn)), 454, 0.45);
            riko.update({ t, sitAmt: easeInOutCubic(uRikoIn), walkAmt: uRikoIn < 0.9 ? 0.5 : 0, showChair: false, uBodyDir: 0.62, mood: 'focused', gesture: 'typeDesk' });
            wulan.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: 0.58, mood: 'focused', gesture: 'writeDesk' });
            darma.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: -0.58, mood: 'focused', gesture: 'chinPonder', nodAmt: 1.4 });
            const uJokoIn = clamp01((lt - 0.5) / 2.2);
            joko.setPlace(lerp(565, 625, easeInOutCubic(uJokoIn)), 812, 0.47);
            joko.update({ t, sitAmt: 0, walkAmt: (uJokoIn > 0.04 && uJokoIn < 0.94) ? Math.sin(uJokoIn * Math.PI) : 0, uBodyDir: 0.65, mood: 'smile', gesture: 'pointR', propL: 'clipboard' });
            sinta.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: -0.55, mood: 'smile', gesture: 'phoneEar', propR: 'phone' });

            footTrail.update(lt, t, 4.55);
            pill1.show(lt, 6.95);
            pill2.show(lt, 9.65);
          }
        };
      }
    },

    // =========================================================================
    // 03B (40.25 - 49.75s): Full Screen -> Split Screen + Monochrome Call Bubble (Notes #4 & #5)
    // =========================================================================
    {
      id: '03B', file: 's03b.jpg', scene: 'SC04 · Reaktif vs Terencana',
      title: 'Full Screen ke Split Screen: Membayangkan Panggilan (Hitam-Putih) vs Hanya ke Gudang',
      setSetup: 'Full Screen Kantor Rani → Split Gudang Mas Joko', size: 'Full Screen → 50/50 Split', angle: 'Eye-level 35mm',
      camMove: 'Direct Medium Focus Rani z1.20 → Pull-Back Split-In z1.00 → Split-Out Warehouse', lens: '35mm',
      start: 40.25, end: 49.75, inT: 43.10, midT: 47.40, peakT: 49.30, transMode: 'opticalRackDissolve',
      sfx: [
        { t: 41.20, type: 'sub_pop', x: 960, label: '03B Thought bubble customer call' },
        { t: 42.60, type: 'tick',    x: 960, label: '03B Clock ticking on silent desk' },
        { t: 44.10, type: 'cross',   x: 960, label: '03B Menunggu Dihubungi' },
        { t: 45.75, type: 'wipe',    x: 960, dur: 0.45, label: '03B Split screen opens to warehouse' },
        { t: 47.80, type: 'cross',   x: 1415, label: '03B Hanya Pihak Mudah' }
      ],
      camKfs: [
        [0.00, 980, 520, 1.16],
        [2.80, 980, 505, 1.22],
        [3.30, 980, 505, 1.22],
        [4.30, 960, 540, 1.00],
        [9.50, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const splitRig = createFullToSplitRig(camG, defs, '03b_' + idx);

        // Left Room (Grounded on tiled floor + solidBoardWall so monochrome cloud never touches window/clock!)
        const envL = buildWorkplaceEnv(splitRig.leftPanG, defs, idx, 'rani_desk_office', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const scL = charScaleAt(828, envL.horizonY, 166);
        drawDeskOfficeChair(envL.hero, 485, 826, scL * 0.94);
        const raniWait = createNarrativeActor(envL.hero, defs, 'rani', 485, 828, scL, { initDir: 0.42 });
        drawMetricDesk(envL.hero, 515, 838, envL.horizonY, { widthCm: 132, laptop: true, laptopOffset: 76, phone: true });

        const monoCloud = drawMonochromeCallThoughtCloud(splitRig.leftPanG, 615, 292);
        const pillWait = drawContextPill(splitRig.leftPanG, 480, 92, 'Menunggu Dihubungi', {
          bg: PAL.NAVY_PRIMARY, badge: 'cross', size: 20, haloRing: true, haloCol: PAL.WHITE
        });

        // Right Room (Warehouse — grounded on floor!)
        const envR = buildWorkplaceEnv(splitRig.rightHost, defs, idx, 'client_warehouse', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true
        });
        sR(1248, 158, 344, 104, '#1B2E54', 10, envR.bgMid);
        sR(1262, 184, 316, 68, '#344B6E', 6, envR.bgMid);
        for (let by = 196; by <= 240; by += 14) sLN(`M 1270 ${by} L 1570 ${by}`, '#5A7396', 2.8, envR.bgMid);
        sTX(1420, 176, 'LT. 2 KEPALA OPS · BELUM TERJANGKAU', 11.2, PAL.GOLD_ACCENT, envR.bgMid, { weight: 700 });

        const scR = charScaleAt(828, envR.horizonY, 168);
        const raniEasy = createNarrativeActor(splitRig.rightHost, defs, 'rani', 1315, 828, scR * 0.96, { initDir: 0.68 });
        const jokoEasy = createNarrativeActor(splitRig.rightHost, defs, 'joko', 1525, 828, scR * 0.98, { initDir: -0.68 });
        const bubEasy  = drawStoryBubble(splitRig.rightHost, 1420, 318, 'Ngobrol di gudang lagi yuk!', '', 'downRight');
        const pillEasy = drawContextPill(splitRig.rightHost, 1440, 92, 'Hanya Pihak Mudah', {
          bg: PAL.NAVY_PRIMARY, badge: 'cross', size: 20, haloRing: true, haloCol: PAL.WHITE
        });

        return {
          tick(lt, t) {
            const uSplit = (lt - 5.45) / 0.72;
            const uOut   = (lt - 8.65) / 0.56;
            splitRig.updateSplit(uSplit, uOut, 'right');

            // Natural Multi-Beat Expressive Acting for Rani Waiting by Silent Phone!
            let mood = 'neutral';
            let gest = 'idle';
            let sigh = 0;
            let lookDown = 0.35;
            let headDir = 0.46;
            let gazeDir = 0.78;
            let fTap = false;

            if (lt >= 1.90 && lt < 3.65) {
              // Sighing shoulder droop + resting chin on hand + tapping left fingers on desk!
              mood = 'concerned';
              gest = 'chinPonder';
              sigh = Math.sin(clamp01((lt - 1.90) / 1.40) * Math.PI);
              lookDown = 0.45;
              headDir = 0.36;
              gazeDir = 0.68;
              fTap = true;
            } else if (lt >= 3.65) {
              // Glances wistfully up at her monochrome thought bubble, then back down at silent phone
              mood = 'concerned';
              gest = 'chinPonder';
              sigh = 0.45 + 0.25 * Math.sin(t * 1.8);
              const uLookUp = lt < 5.1 ? Math.sin(clamp01((lt - 3.65) / 1.45) * Math.PI) : 0;
              lookDown = lerp(0.42, -0.28, uLookUp);
              headDir = lerp(0.38, 0.14, uLookUp);
              gazeDir = lerp(0.66, 0.05, uLookUp);
              fTap = true;
            }

            raniWait.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: 0.42, uHeadDir: headDir, uGaze: gazeDir,
              mood, gesture: gest, sighAmt: sigh, lookDown, fingerTap: fTap,
              extraBlinks: [1.85, 3.72, 5.20]
            });

            monoCloud.update(lt, t, 0.85, null);
            pillWait.show(lt, 3.45);

            if (uSplit > 0.01) {
              raniEasy.update({ t, uBodyDir: 0.68, mood: 'smile', gesture: 'explain', propL: 'mug' });
              jokoEasy.update({ t, uBodyDir: -0.68, mood: 'smile', gesture: 'explain', propR: 'mug', nodAmt: 2.0 });
              bubEasy.show(lt, 6.20);
              pillEasy.show(lt, 6.65);
            }
          }
        };
      }
    },

    // =========================================================================
    // 03C (49.75 - 61.95s): Ruang Diskusi Kaca Nadia — Glassboard Dinding Panel Kayu!
    // =========================================================================
    {
      id: '03C', file: 's03c.jpg', scene: 'SC04 · Interaksi Terencana & Kewenangan',
      title: 'Ruang Diskusi Nadia: Memutuskan Siapa, Kapan, Saluran & Tujuan di Papan Kaca Dinding',
      setSetup: 'Ruang Diskusi Kaca Team Lead Nadia', size: 'Wide Two-Shot', angle: 'Eye-level 35mm',
      camMove: 'Character-First Follow Walk z1.20 → Direct Push-In Glassboard z1.24 → Wide Two-Shot z1.00', lens: '35mm',
      start: 49.75, end: 61.95, inT: 51.00, midT: 57.40, peakT: 61.10, transMode: 'cameraDollyPan',
      sfx: [
        { t: 50.10, type: 'footstep', x: 340, label: '03C Rani enters Nadia room 1' },
        { t: 50.55, type: 'footstep', x: 430, label: '03C Rani enters Nadia room 2' },
        { t: 53.55, type: 'sub_pop',  x: 1005, label: '03C Siapa & Kapan' },
        { t: 55.55, type: 'sub_pop',  x: 1005, label: '03C Saluran & Tujuan' },
        { t: 58.75, type: 'lock',     x: 1005, label: '03C Batas Kewenangan & Kebijakan' }
      ],
      camKfs: [
        [0.00, 760, 565, 1.14],
        [1.80, 910, 548, 1.06],
        [3.50, 965, 445, 1.15],
        [7.85, 965, 445, 1.15],
        [9.20, 960, 540, 1.00],
        [12.20, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'nadia_huddle_room', {
          vp: { x: 960, y: 452 }, roomHalfW: 355, solidBoardWall: true, noDoor: true, noSign: true
        });
        const scRani  = charScaleAt(832, env.horizonY, 166);
        const scNadia = charScaleAt(832, env.horizonY, 167);

        const board = drawDiegeticWindow(env.hero, 965, 346, 720, 355, 'PAPAN RENCANA INTERAKSI PROAKTIF', {
          fixture: 'glassboard', bg: '#F4FAFC', hdrCol: PAL.TEAL_DARK, accent: PAL.CYAN_ELEC
        });
        const qBoxes = [
          { x: -328, y: -98, t0: 3.75, k: '1. SIAPA',   v: 'Pemangku kepentingan sasaran' },
          { x:   12, y: -98, t0: 4.80, k: '2. KAPAN',   v: 'Jadwal & momen yang tepat' },
          { x: -328, y:  14, t0: 5.75, k: '3. SALURAN', v: 'Telepon, surel, atau tatap muka' },
          { x:   12, y:  14, t0: 7.10, k: '4. TUJUAN',  v: 'Hasil konkret tiap pertemuan' }
        ];
        const qEls = qBoxes.map((q) => {
          const g = sG({ opacity: '0' }, board.body);
          sR(q.x, q.y, 316, 94, PAL.NAVY_PRIMARY, 12, g);
          sR(q.x, q.y, 8, 94, PAL.CYAN_ELEC, 4, g);
          sTX(q.x + 22, q.y + 36, q.k, 16, PAL.CYAN_ELEC, g, { anchor: 'start', weight: 700 });
          sTX(q.x + 22, q.y + 68, q.v, 13.2, PAL.WHITE, g, { anchor: 'start' });
          return { g, t0: q.t0 };
        });

        const policyBar = drawContextPill(env.uiG, 965, 598, 'Dalam Batas Kewenangan', { bg: PAL.TEAL_PRIMARY, badge: 'check' });
        const rani  = createNarrativeActor(env.hero, defs, 'rani',  395,  832, scRani,  { initDir: 0.72 });
        const nadia = createNarrativeActor(env.hero, defs, 'nadia', 1465, 832, scNadia, { initDir: -0.68 });

        return {
          tick(lt, t) {
            const uRWalk = clamp01((lt - 0.05) / 1.45);
            const rx3c = lerp(395, 515, easeInOutCubic(uRWalk));
            const walk3c = uRWalk > 0.04 && uRWalk < 0.94 ? Math.sin(uRWalk * Math.PI) : 0;
            rani.setPlace(rx3c, 832, scRani, 1);
            rani.update({
              t, walkAmt: walk3c,
              uBodyDir: 0.72, uHeadDir: 0.65, uGaze: 0.80,
              mood: 'smile', gesture: lt > 3.5 ? 'pointR' : 'explain',
              isSpeaking: lt >= 1.5 && lt < 7.2
            });
            nadia.update({
              t, walkAmt: 0, uBodyDir: -0.68, uHeadDir: -0.60, uGaze: -0.75,
              mood: 'smile', gesture: 'explain', propR: 'guideBook',
              nodAmt: lt > 8.5 ? 2.5 : 1.4, isSpeaking: lt >= 7.2
            });
            board.pop(lt, 0.35);
            qEls.forEach((qe) => {
              qe.g.setAttribute('opacity', easeInOutCubic(clamp01((lt - qe.t0) / 0.40)).toFixed(3));
            });
            policyBar.show(lt, 8.85);
          }
        };
      }
    },

    // =========================================================================
    // 04A (61.95 - 75.80s): 5 Ruang Sibuk Hidup + Badge Role di Atas Kepala (Notes #6 & #7)
    // =========================================================================
    {
      id: '04A', file: 's04a.jpg', scene: 'SC05 · Langkah 1 — Buying Center',
      title: 'Langkah 1: Aktivitas Sibuk 5 Ruangan & 5 Badge Peran di Atas Kepala Karakter',
      setSetup: 'Cutaway 2 Lantai Buying Center Aktif', size: 'Wide Multi-Room Ensemble', angle: 'Eye-level 28mm',
      camMove: 'Guided Room Tour Lt.1 z1.22 → Lt.2 z1.20 → Pull-Back 5-Role Reveal z1.00', lens: '28mm',
      start: 61.95, end: 75.80, inT: 64.20, midT: 72.30, peakT: 75.25, transMode: 'cameraCraneDrift',
      sfx: [
        { t: 62.10, type: 'tick',     x: 160,  label: '04A Step 1/6 badge' },
        { t: 63.40, type: 'typing',   x: 520, dur: 1.8, label: '04A Busy IT & Procurement activity' },
        { t: 70.85, type: 'card_pop', x: 565,  label: '04A Pengguna' },
        { t: 71.38, type: 'card_pop', x: 495,  label: '04A Pemberi Pengaruh' },
        { t: 72.35, type: 'card_pop', x: 985,  label: '04A Pembeli' },
        { t: 73.16, type: 'card_pop', x: 1485, label: '04A Pengambil Keputusan' },
        { t: 74.21, type: 'card_pop', x: 1345, label: '04A Penjaga Akses' }
      ],
      camKfs: [
        [0.00, 505, 602, 1.40],
        [2.05, 505, 602, 1.40],
        [3.15, 505, 355, 1.36],
        [4.45, 1355, 355, 1.36],
        [6.40, 1355, 355, 1.36],
        [8.20, 960, 540, 1.00],
        [13.85, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'mitra_2floor_cutaway');
        drawStepBadge(env.uiG, 1, 6, 'Kenali Buying Center');

        // Animated Busy Room Props (Note #7):
        // 1) IT Server Blinking LEDs + Live Telemetry Mini-Bars
        const itLeds = [268, 304, 340, 376, 412].map((sy, li) => ({
          a: sCI(266, sy + 10, 3.6, PAL.MINT_OK, env.hero),
          b: sCI(278, sy + 10, 3.6, PAL.CYAN_ELEC, env.hero),
          li
        }));
        const itMonBars = [0, 1, 2].map((bi) => sR(595 + bi * 14, 388, 9, 22, PAL.CYAN_ELEC, 2, env.hero));

        // 2) Procurement Bu Wulan Contract Sheet + Coffee Steam
        const wulanSteam1 = sPA('M 1094 404 C 1090 394 1098 388 1095 380 C 1101 388 1095 394 1098 404 Z', PAL.WHITE, env.hero, { opacity: '0.6' });
        const wulanDoc = sR(1005, 408, 42, 10, PAL.CREAM_PAPER, 2, env.hero);

        // 3) Ops Head Pak Darma Animated Wall KPI Pulse Dot
        const opsPulse = sCI(1310, 206, 5.5, PAL.MINT_OK, env.hero);

        // 4) Warehouse Dock Status Beacon + Cargo Check
        const dockBeacon = sCI(506, 538, 6.5, PAL.MINT_OK, env.hero);

        // 5) Receptionist Sinta Animated Phone Call Ring Waves
        const sintaWaves = [0, 1].map((wi) =>
          sPA(`M ${1376 + wi * 9} ${676 - wi * 6} Q ${1386 + wi * 11} 686 ${1376 + wi * 9} ${696 + wi * 6}`, 'none', env.hero, {
            stroke: PAL.TEAL_BRIGHT, 'stroke-width': '2.4', 'stroke-linecap': 'round'
          })
        );

        const riko  = createNarrativeActor(env.hero, defs, 'riko',  495,  454, 0.45, { initDir: 0.55 });
        drawMetricDesk(env.hero, 555, 458, 245, { widthCm: 130, laptop: true, laptopOffset: 48 });

        const wulan = createNarrativeActor(env.hero, defs, 'wulan', 985,  454, 0.45, { initDir: 0.48 });
        drawMetricDesk(env.hero, 1040, 458, 245, { widthCm: 130, executive: true, laptop: true, laptopOffset: 48, mug: true, mugOffset: 76 });

        const darma = createNarrativeActor(env.hero, defs, 'darma', 1485, 454, 0.46, { initDir: -0.52 });
        drawMetricDesk(env.hero, 1435, 458, 245, { widthCm: 132, executive: true, laptop: true, laptopOffset: -50 });

        const joko  = createNarrativeActor(env.hero, defs, 'joko',  525,  812, 0.46, { initDir: 0.62 });
        const sinta = createNarrativeActor(env.hero, defs, 'sinta', 1345, 812, 0.46, { initDir: -0.50 });
        drawMetricDesk(env.hero, 1305, 816, 603, { widthCm: 130, laptop: true, laptopOffset: -48, phone: true });

        // Note #6: All 5 Role Motion Badges Positioned DIRECTLY ABOVE Each Character's Head!
        const bUser  = drawOverheadRoleBadge(env.uiG, 565,  552, '1. Pengguna',            PAL.TEAL_PRIMARY, 'user');
        const bInfl  = drawOverheadRoleBadge(env.uiG, 495,  198, '2. Pemberi Pengaruh',    PAL.NAVY_PRIMARY, 'tech');
        const bBuyer = drawOverheadRoleBadge(env.uiG, 985,  198, '3. Pembeli',             PAL.TEAL_MID,     'buyer');
        const bDecid = drawOverheadRoleBadge(env.uiG, 1485, 198, '4. Pengambil Keputusan', PAL.TEAL_DARK,    'decider');
        const bGate  = drawOverheadRoleBadge(env.uiG, 1345, 554, '5. Penjaga Akses',       PAL.NAVY_MID,     'gate');

        return {
          tick(lt, t) {
            // 1) Mas Joko walks actively checking boxes in Lt.1 Warehouse, then settles at x=565 before his badge pops!
            let jx = 565, jWalk = 0, jPhase = 0, jDir = 0.62, jGest = 'explain';
            if (lt < 3.4) {
              const w1 = evalEasyEaseWalk(lt, 0.15, 3.10, 515, 610, 1.5);
              jx = w1.x; jWalk = w1.walkAmt; jPhase = w1.phase; jDir = 0.72; jGest = 'idle';
            } else if (lt < 7.2) {
              const w2 = evalEasyEaseWalk(lt, 3.60, 3.20, 610, 565, 1.0);
              jx = w2.x; jWalk = w2.walkAmt; jPhase = w2.phase; jDir = w2.active ? -0.65 : 0.60; jGest = w2.active ? 'idle' : 'pointR';
            }
            joko.setPlace(jx, 812, 0.46, 1);
            joko.update({
              t, walkAmt: jWalk, phase: jWalk > 0.01 ? jPhase : undefined,
              uBodyDir: jDir, mood: 'smile', gesture: jGest, propL: 'clipboard'
            });
            dockBeacon.setAttribute('opacity', (0.45 + 0.55 * Math.abs(Math.sin(t * 3.6))).toFixed(2));

            // 2) Riko walks up to seat & actively checks server rack in Lt.2 IT
            const uRiko04 = clamp01(lt / 0.70);
            riko.setPlace(lerp(465, 495, easeInOutCubic(uRiko04)), 454, 0.45);
            const rikoPoint = (lt > 2.2 && lt < 4.5);
            riko.update({
              t, sitAmt: easeInOutCubic(uRiko04), showChair: false,
              uBodyDir: rikoPoint ? -0.52 : 0.58,
              mood: 'focused',
              gesture: rikoPoint ? 'pointL' : 'typeDesk',
              nodAmt: 1.4
            });
            itLeds.forEach((ld) => {
              ld.a.setAttribute('opacity', (0.35 + 0.65 * Math.abs(Math.sin(t * 6.2 + ld.li * 1.3))).toFixed(2));
              ld.b.setAttribute('opacity', (0.35 + 0.65 * Math.abs(Math.cos(t * 7.8 + ld.li * 1.9))).toFixed(2));
            });
            itMonBars.forEach((mb, bi) => {
              const bh = 8 + 14 * (0.5 + 0.5 * Math.sin(t * 4.5 + bi * 1.4));
              setA(mb, { y: (410 - bh).toFixed(1), height: bh.toFixed(1) });
            });

            // 3) Bu Wulan reviewing & stamping procurement contracts
            wulan.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: 0.48, mood: 'focused',
              gesture: (Math.sin(t * 2.2) > 0.3) ? 'writeDesk' : 'typeDesk', nodAmt: 1.5
            });
            wulanDoc.setAttribute('transform', `translate(${(Math.sin(t * 2.4) * 4).toFixed(1)}, 0)`);
            wulanSteam1.setAttribute('opacity', (0.35 + 0.35 * Math.sin(t * 2.8)).toFixed(2));

            // 4) Pak Darma reviewing operations folder & nodding at live wall KPI
            darma.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: -0.52, mood: 'focused',
              gesture: lt < 5.5 ? 'explain' : 'chinPonder', propL: lt < 5.5 ? 'folder' : null, nodAmt: 1.8
            });
            opsPulse.setAttribute('r', (4.2 + 2.2 * Math.abs(Math.sin(t * 3.8))).toFixed(1));

            // 5) Sinta answering reception phone with live talk & wave arcs
            sinta.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: -0.50, mood: 'smile',
              gesture: 'phoneEar', propR: 'phone',
              talkOpen: 0.28 + 0.28 * Math.sin(t * 9.5)
            });
            sintaWaves.forEach((sw, wi) => {
              sw.setAttribute('opacity', (0.25 + 0.65 * Math.abs(Math.sin(t * 6.5 - wi * 0.9))).toFixed(2));
            });

            // Overhead Role Motion Badges pop synced 1:1 to VO!
            bUser.show(lt,  t, 8.75);
            bInfl.show(lt,  t, 9.35);
            bBuyer.show(lt, t, 10.25);
            bDecid.show(lt, t, 11.10);
            bGate.show(lt,  t, 12.10);
          }
        };
      }
    },

    // =========================================================================
    // 04B (75.80 - 84.70s): Through-the-Glass Pass-Through -> Mas Joko Champion (Note #8)
    // =========================================================================
    {
      id: '04B', file: 's04b.jpg', scene: 'SC05 · Peran Champion Internal',
      title: 'Kamera Menembus Kaca Koridor Masuk ke Ruang Rapat & Menyorot Champion Mas Joko',
      setSetup: 'Koridor Kaca → Masuk Menembus Kaca ke Mas Joko', size: 'Wide Corridor → Medium Close-Up Champion → Room Wide', angle: 'Eye-level 50mm',
      camMove: 'Corridor Wide z1.00 → Zoom Pass-Through Glass onto Mas Joko z1.38 → Boardroom z1.12', lens: '50mm',
      start: 75.80, end: 84.70, inT: 76.70, midT: 80.50, peakT: 84.10, transMode: 'objectFolderPass',
      sfx: [
        { t: 77.60, type: 'sub_pop', x: 640, label: '04B Bubble Joko defends solution' },
        { t: 79.05, type: 'check',   x: 685, label: '04B Champion Internal badge' }
      ],
      camKfs: [
        [0.00, 960, 540, 1.00], [1.15, 960, 540, 1.00],
        [3.45, 865, 505, 1.16], [5.75, 865, 505, 1.16],
        [7.75, 960, 526, 1.08], [8.90, 960, 526, 1.08]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'client_boardroom_corridor', {
          vp: { x: 960, y: 452 }, roomHalfW: 365, solidBoardWall: true, noArt: true, noDoor: true, noSign: true
        });

        // Lifted to cy=242 (bottom=358) for generous 85px headroom above Bu Wulan & Pak Darma!
        const tv = drawDiegeticWindow(env.hero, 1240, 242, 500, 232, 'LAYAR TV RAPAT · ANTREAN TRUK TURUN 28%', {
          fixture: 'monitor', withDeskStand: false, ceilingRods: true, hdrCol: PAL.TEAL_DARK, accent: PAL.MINT_OK
        });
        const tvBar1 = sR(-205, 88, 74, 0, PAL.SLATE_COOL, 6, tv.body);
        const tvBar2 = sR(-92,  88, 74, 0, PAL.TEAL_BRIGHT, 6, tv.body);
        const tvBar3 = sR( 22,  88, 74, 0, PAL.MINT_OK, 6, tv.body);
        const tvPctTx = sTX(162, 18, '0%', 34, PAL.MINT_DARK, tv.body, { weight: 700 });
        sTX(162, 52, 'Waktu Tunggu', 13.8, PAL.NAVY_PRIMARY, tv.body);

        const sc = charScaleAt(832, env.horizonY, 170);
        const joko  = createNarrativeActor(env.hero, defs, 'joko',  455,  832, sc, { initDir: 0.72 });
        const wulan = createNarrativeActor(env.hero, defs, 'wulan', 1095, 834, sc * 0.98, { initDir: -0.65 });
        const darma = createNarrativeActor(env.hero, defs, 'darma', 1325, 834, sc * 1.01, { initDir: -0.75 });
        drawMetricDesk(env.hero, 1210, 842, env.horizonY, { widthCm: 185, executive: true, laptop: false });

        // Dedicated Parallax Corridor Glass Partition Plane (scales outward & fades to 0 as camera passes THROUGH glass!)
        const corridorGlassG = sG({ 'data-bg-fixed': '1' }, env.fgG);
        sR(-480, -320, 562, 1720, '#0E1A38', 0, corridorGlassG);
        sR(1838, -320, 562, 1720, '#0E1A38', 0, corridorGlassG);
        sR(82, -260, 1756, 276, '#0E1A38', 0, corridorGlassG);
        sR(82, 1020, 1756, 340, '#0E1A38', 0, corridorGlassG);
        sR(898, 14, 11, 1010, 'rgba(14, 26, 56, 0.56)', 0, corridorGlassG);
        sR(82, 686, 1756, 48, 'rgba(220, 238, 248, 0.36)', 0, corridorGlassG);
        sR(82, 744, 1756, 18, 'rgba(220, 238, 248, 0.26)', 0, corridorGlassG);
        sPA('M 190 16 L 325 16 L 155 1020 L 82 1020 L 82 420 Z', 'rgba(255,255,255,0.16)', corridorGlassG);
        sPA('M 1640 16 L 1735 16 L 1555 1020 L 1465 1020 Z', 'rgba(255,255,255,0.14)', corridorGlassG);

        drawStepBadge(env.uiG, 1, 6, 'Peran Tambahan: Champion');

        // Cleanly placed in open space (ZERO overlap with TV bezel or Mas Joko's orange vest!)
        const bub = drawStoryBubble(env.uiG, 585, 248, 'Sistem tim Rani terbukti', 'memangkas antrean gudang Pak!', 'downLeft');
        const pill = drawContextPill(env.uiG, 755, 428, 'Champion Internal', { bg: PAL.TEAL_PRIMARY, badge: 'check' });

        return {
          tick(lt, t) {
            tv.pop(lt, 0.15);
            const h1 = 48 * easeOutCubic(clamp01((lt - 0.55) / 0.48));
            const h2 = 78 * easeOutCubic(clamp01((lt - 0.95) / 0.52));
            const h3 = 124 * easeOutCubic(clamp01((lt - 1.35) / 0.58));
            setA(tvBar1, { y: (88 - h1).toFixed(1), height: h1.toFixed(1) });
            setA(tvBar2, { y: (88 - h2).toFixed(1), height: h2.toFixed(1) });
            setA(tvBar3, { y: (88 - h3).toFixed(1), height: h3.toFixed(1) });
            const pctVal = Math.round(28 * easeOutCubic(clamp01((lt - 1.40) / 0.85)));
            tvPctTx.textContent = pctVal > 0 ? `-${pctVal}%` : '0%';
            // Camera physically passes THROUGH the corridor glass between lt = 1.15s and lt = 3.25s!
            const uPass = easeInOutCubic(clamp01((lt - 1.15) / 2.10));
            if (uPass >= 0.995) {
              corridorGlassG.setAttribute('display', 'none');
            } else {
              corridorGlassG.setAttribute('display', 'block');
              const gSc = lerp(1.00, 2.75, uPass);
              const gOp = clamp01(1 - (uPass - 0.28) / 0.62);
              const px = 760, py = 510;
              corridorGlassG.setAttribute('opacity', gOp.toFixed(3));
              corridorGlassG.setAttribute('transform', `translate(${(px - px * gSc).toFixed(1)}, ${(py - py * gSc).toFixed(1)}) scale(${gSc.toFixed(4)})`);
            }

            const uJ4b = clamp01((lt - 0.15) / 1.40);
            joko.setPlace(lerp(400, 455, easeInOutCubic(uJ4b)), 832, sc);
            joko.update({
              t, walkAmt: uJ4b > 0.04 && uJ4b < 0.94 ? Math.sin(uJ4b * Math.PI) : 0,
              uBodyDir: 0.72, uHeadDir: 0.65, uGaze: 0.85, mood: 'smile',
              gesture: 'pointR', propL: 'clipboard', talkOpen: (lt > 1.3 && lt < 7.2) ? (0.3 + 0.3 * Math.sin(t * 10)) : 0
            });
            wulan.update({ t, sitAmt: 1.0, showChair: true, uBodyDir: -0.65, mood: lt > 5.5 ? 'smile' : 'focused', gesture: 'idle', nodAmt: lt > 4.2 ? 2.4 : 0 });
            darma.update({ t, sitAmt: 1.0, showChair: true, uBodyDir: -0.75, mood: lt > 5.8 ? 'smile' : 'focused', gesture: 'chinPonder', nodAmt: lt > 4.6 ? 2.8 : 0 });
            bub.show(lt, 1.85, 8.35);
            pill.show(lt, 3.15);
          }
        };
      }
    },

    // =========================================================================
    // 04C (84.70 - 93.60s): Active OTS Rani + Rack-Focus Zoom Into Monitor! (Notes #9, #10, #20)
    // =========================================================================
    {
      id: '04C', file: 's04c.jpg', scene: 'SC05 · Pemetaan 3 Tokoh PT Mitra Logistik',
      title: 'Active OTS Rani Bekerja di Komputer → Rack-Focus Zoom Masuk ke Layar Langkah 2',
      setSetup: '50mm Active OTS Meja Rani → Zoom-In ke Layar Monitor', size: 'Active OTS → Zoom-Into-Screen', angle: 'Over-The-Shoulder 50mm',
      camMove: 'Active OTS Work z1.00→1.05 → Rack-Focus Zoom-In Into Monitor z1.56', lens: '50mm',
      start: 84.70, end: 93.60, inT: 85.65, midT: 88.50, peakT: 92.40, transMode: 'cameraPushThrough',
      sfx: [
        { t: 85.50, type: 'typing',   x: 720, dur: 1.8, label: '04C Rani types CRM Buying Center' },
        { t: 86.35, type: 'card_pop', x: 760,  label: '04C Pak Darma Pengambil Keputusan' },
        { t: 89.20, type: 'card_pop', x: 1155, label: '04C Bu Wulan Pembeli' },
        { t: 91.15, type: 'card_pop', x: 1545, label: '04C Mas Joko Pengguna' }
      ],
      camKfs: [
        [0.00, 960, 540, 1.00],
        [1.40, 960, 540, 1.00],
        [2.75, 950, 480, 1.18],
        [4.15, 950, 480, 1.18],
        [6.10, 1085, 485, 1.14],
        [8.20, 1085, 485, 1.14],
        [8.90, 1118, 466, 1.82]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', { solidBoardWall: true, noDoor: true, noSign: true });
        drawOtsDeskForeground(env.hero);
        drawStepBadge(env.uiG, 1, 6, 'Peta Akun PT Mitra Logistik');
        const ots = drawOtsShoulder(env.fgG, defs, 'left', 'rani');

        const crm = drawDiegeticWindow(env.hero, 1118, 466, 1010, 442, 'SISTEM CRM · PROFIL BUYING CENTER PT MITRA LOGISTIK', {
          fixture: 'monitor', withDeskStand: true, standH: 54, hdrSize: 13.8, stickyNote: true, bg: '#F5FAFC', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.TEAL_BRIGHT
        });
        const crmInner = sG({ transform: 'translate(0, 5) scale(0.845)' }, crm.body);

        const cards = [
          { cx: -385, role: 'darma', name: 'Pak Darma', title: 'Kepala Operasional', badge: 'Pengambil Keputusan', col: PAL.NAVY_PRIMARY, t0: 1.55 },
          { cx:    0, role: 'wulan', name: 'Bu Wulan',  title: 'Manajer Pengadaan',  badge: 'Pembeli Resmi',       col: PAL.TEAL_MID,     t0: 4.40 },
          { cx:  385, role: 'joko',  name: 'Mas Joko',  title: 'Koordinator Gudang', badge: 'Pengguna & Champion', col: PAL.TEAL_PRIMARY, t0: 6.35 }
        ];
        const cardObjs = cards.map((c) => {
          const g = sG({ opacity: '0' }, crmInner);
          sR(c.cx - 172, -184, 344, 392, PAL.WHITE, 16, g);
          sR(c.cx - 172, -184, 344, 14, c.col, 8, g);
          sTX(c.cx, 108, c.name, 20, PAL.NAVY_PRIMARY, g, { weight: 700 });
          sTX(c.cx, 136, c.title, 14, PAL.SLATE_COOL, g, { weight: 500 });
          sR(c.cx - 146, 154, 292, 38, c.col, 14, g);
          sTX(c.cx, 179, c.badge, 14.2, PAL.WHITE, g, { weight: 600 });
          const av = drawCharAvatarCircle(g, defs, c.role, c.cx, -42, 98, '#E6F2F7', { dir: 0.14, mood: 'smile' });
          return { g, actor: av.actor, t0: c.t0 };
        });

        return {
          tick(lt, t) {
            ots.work(t, { mode: lt < 3.4 ? 'typing' : 'mouse' });
            // Note #10: Keep Active OTS Rani 100% crisp through 92.98s (lt=8.28s), then Rack-Focus + Zoom into Monitor!
            const uRack = easeInOutCubic(clamp01((lt - 8.28) / 0.62));
            ots.setRackBlur(lerp(0.30, 9.5, uRack));
            ots.el.setAttribute('opacity', lerp(0.99, 0.22, uRack).toFixed(3));

            crm.pop(lt, 0.15);
            cardObjs.forEach((co) => {
              const u = easeInOutCubic(clamp01((lt - co.t0) / 0.48));
              co.g.setAttribute('opacity', u.toFixed(3));
              co.actor.update({ t, uBodyDir: 0.12, mood: 'smile', gesture: 'idle' });
            });
          }
        };
      }
    },

    // =========================================================================
    // 05A (93.60 - 115.90s): Full-Screen Layar Langkah 2 -> Camera Shutter Flash ->
    //                        Full-Screen ke Split-Screen Lobi! (Notes #10, #11, #12)
    // =========================================================================
    {
      id: '05A', file: 's05a.jpg', scene: 'SC06 · Langkah 2 — Bukti Perilaku vs Keramahan',
      title: 'Layar Penuh Skala -3..+3 & 3 Bukti → Shutter Flash → Full ke Split Lobi Ramah vs 0 Balasan',
      setSetup: 'Layar Penuh CRM Langkah 2 → Shutter Flash → Full-to-Split Lobi', size: 'Full-Screen UI → Full-to-Split Live', angle: 'Screen Full 0° → Eye-level 35mm',
      camMove: 'Seamless Zoom-Into-Screen Full UI z1.00 → Camera Shutter Flash → Full-to-Split Reveal', lens: '35mm',
      start: 93.60, end: 115.90, inT: 99.80, midT: 110.80, peakT: 115.40,
      transMode: 'seamlessMonitorZoom', transDur: 0.44,
      sfx: [
        { t: 93.80,  type: 'tick',          x: 160,  label: '05A Step 2/6 badge' },
        { t: 97.20,  type: 'sub_pop',       x: 960,  label: '05A Skala -3 s.d. +3' },
        { t: 99.80,  type: 'card_pop',      x: 1580, label: '05A Kode U Belum Dikenal' },
        { t: 105.00, type: 'sub_pop',       x: 420,  label: '05A Bukti 1 Mulai Kontak' },
        { t: 107.80, type: 'sub_pop',       x: 960,  label: '05A Bukti 2 Bagi Informasi' },
        { t: 110.00, type: 'check',         x: 1500, label: '05A Bukti 3 Sebut Baik Perusahaan' },
        { t: 112.34, type: 'shutter_flash', x: 960,  label: '05A Camera shutter flash transition' },
        { t: 113.75, type: 'wipe',          x: 960, dur: 0.42, label: '05A Full to split screen open' },
        { t: 114.20, type: 'cross',         x: 1445, label: '05A Keramahan Bukanlah Bukti' }
      ],
      camKfs: [[0, 960, 540, 1.00], [22.30, 960, 540, 1.00]],
      build(camG, defs, idx) {
        // Sub-Act 1 (lt = 0..18.74s): Seamless Full-Screen Monitor Workspace (continues directly from 04C zoom-in!)
        const act1 = sG({}, camG);
        sR(-80, -80, 2080, 1240, '#EBF3F5', 0, act1);
        sR(64, 92, 1792, 742, PAL.WHITE, 22, act1);
        sR(64, 92, 1792, 62, PAL.NAVY_PRIMARY, 20, act1);
        sR(64, 134, 1792, 20, PAL.NAVY_PRIMARY, 0, act1);
        sR(64, 152, 1792, 4, PAL.CYAN_ELEC, 0, act1);
        sCI(104, 123, 8, PAL.CYAN_ELEC, act1);
        sTX(960, 130, 'SISTEM CRM · SKALA KEKUATAN HUBUNGAN (-3 S.D. +3) & KODE U', 18, PAL.WHITE, act1, { weight: 700 });
        drawStepBadge(act1, 2, 6, 'Skala Hubungan & Bukti Perilaku');

        const scaleVals = ['-3', '-2', '-1', '0', '+1', '+2', '+3', 'U'];
        const scaleCards = scaleVals.map((sv, i) => {
          const bx = 128 + i * 208;
          const isU = sv === 'U';
          const col = isU ? PAL.GOLD_ACCENT : (sv.startsWith('+') ? PAL.TEAL_PRIMARY : (sv === '0' ? PAL.SLATE_COOL : PAL.CORAL_DARK));
          const sg = sG({ opacity: '0' }, act1);
          sR(bx, 194, 186, 94, col, 16, sg);
          sTX(bx + 93, 251, sv, 30, isU ? PAL.NAVY_DARKEST : PAL.WHITE, sg, { weight: 700 });
          return { sg, t0: isU ? 6.05 : (1.15 + i * 0.18) };
        });

        // Zone legend bar (y=318..356) + moving highlight + skeleton proof slots (never empty white)
        const zones = [
          { x: 128, w: 602, col: PAL.CORAL_DARK, txt: '-3..-1 · Menolak / Ragu', t0: 2.2 },
          { x: 752, w: 186, col: PAL.SLATE_COOL, txt: '0 · Netral', t0: 2.8 },
          { x: 960, w: 602, col: PAL.TEAL_PRIMARY, txt: '+1..+3 · Mendukung & Terbuka', t0: 3.4 },
          { x: 1584, w: 186, col: PAL.GOLD_ACCENT, txt: 'U · Belum Ada Kontak', t0: 6.05 }
        ].map((z) => {
          const zg = sG({ opacity: '0' }, act1);
          sR(z.x, 318, z.w, 38, z.col, 12, zg);
          sTX(z.x + z.w / 2, 343, z.txt, 15, z.col === PAL.GOLD_ACCENT ? PAL.NAVY_DARKEST : PAL.WHITE, zg, { weight: 700 });
          return { zg, t0: z.t0 };
        });
        const hiRect = sR(124, 190, 194, 102, 'none', 18, act1);
        hiRect.setAttribute('stroke', PAL.GOLD_ACCENT); hiRect.setAttribute('stroke-width', '5'); hiRect.setAttribute('opacity', '0');
        const slotG = sG({ opacity: '0' }, act1);
        [128, 696, 1264].forEach((x, i) => {
          const r = sR(x, 372, 528, 412, '#F4F9FC', 20, slotG);
          r.setAttribute('stroke', '#B8C7D3'); r.setAttribute('stroke-width', '2'); r.setAttribute('stroke-dasharray', '9 8');
          sCI(x + 264, 488, 56, '#DCE7EF', slotG);
          sTX(x + 264, 488 + 12, String(i + 1), 34, '#8FA3B5', slotG, { weight: 700 });
          sR(x + 90, 600, 348, 16, '#CFE3EA', 8, slotG);
          sR(x + 90, 630, 300, 12, '#E3EDF3', 6, slotG);
          sR(x + 90, 650, 348, 14, '#DAE7F0', 7, slotG);
          sR(x + 140, 680, 248, 14, '#DAE7F0', 7, slotG);
        });

        const proofs = [
          { x: 128,  t0: 11.15, h: '1. Mulai Kontak Duluan',  s: 'Pelanggan aktif menghubungi saat butuh', icon: 'call' },
          { x: 696,  t0: 14.05, h: '2. Terbuka Bagi Data',    s: 'Berbagi informasi kendala & jadwal',     icon: 'doc' },
          { x: 1264, t0: 16.25, h: '3. Sebut Baik Perusahaan', s: 'Merekomendasikan solusi di internal',    icon: 'star' }
        ];
        const proofEls = proofs.map((p) => {
          const g = sG({ opacity: '0' }, act1);
          sR(p.x, 372, 528, 412, '#F4F9FC', 20, g);
          sR(p.x, 372, 528, 14, PAL.TEAL_PRIMARY, 7, g);
          const cx = p.x + 264;
          sCI(cx, 488, 56, PAL.NAVY_PRIMARY, g);
          if (p.icon === 'call') {
            sR(cx - 16, 468, 32, 42, PAL.CYAN_ELEC, 7, g);
            sCI(cx + 26, 468, 12, PAL.MINT_OK, g);
          } else if (p.icon === 'doc') {
            sR(cx - 24, 466, 48, 46, PAL.GOLD_ACCENT, 6, g);
            sR(cx - 16, 476, 32, 6, PAL.NAVY_PRIMARY, 3, g);
            sR(cx - 16, 488, 24, 6, PAL.TEAL_PRIMARY, 3, g);
          } else {
            sPA(`M ${cx} 456 L ${cx + 9} 476 L ${cx + 31} 479 L ${cx + 15} 494 L ${cx + 19} 516 L ${cx} 505 L ${cx - 19} 516 L ${cx - 15} 494 L ${cx - 31} 479 L ${cx - 9} 476 Z`, PAL.GOLD_ACCENT, g);
          }
          sTX(cx, 608, p.h, 22, PAL.NAVY_PRIMARY, g, { weight: 700 });
          sTX(cx, 650, p.s, 15.5, PAL.SLATE_COOL, g, { weight: 500 });
          sR(cx - 110, 692, 220, 42, PAL.TEAL_PRIMARY, 14, g);
          sTX(cx, 719, 'Bukti Perilaku ✓', 15, PAL.WHITE, g, { weight: 600 });
          return { g, t0: p.t0 };
        });
        const act1CamKfs = [
          [0.00, 960, 540, 0.94],
          [0.85, 960, 540, 1.00],
          [5.80, 960, 540, 1.00],
          [7.30, 1315, 325, 1.32],
          [9.30, 1315, 325, 1.32],
          [11.20, 960, 512, 1.12],
          [16.60, 960, 512, 1.12],
          [18.50, 960, 540, 1.00],
          [18.74, 960, 540, 1.00]
        ];

        // Sub-Act 2 (lt = 18.74..22.30s): Full-Screen Lobby Greeting -> Split-Screen 0 Balasan!
        const act2 = sG({ display: 'none', opacity: '0' }, camG);
        const split2 = createFullToSplitRig(act2, defs, '05a_' + idx);

        const envL = buildWorkplaceEnv(split2.leftPanG, defs, idx, 'office_lobby_pantry', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, noArt: true, noDoor: true, noSign: true
        });
        drawStepBadge(act2, 2, 6, 'Keramahan ≠ Bukti Perilaku');
        const scL = charScaleAt(828, envL.horizonY, 166);
        const raniLobby = createNarrativeActor(envL.hero, defs, 'rani',    365, 828, scL, { initDir: 0.72 });
        const politeGuy = createNarrativeActor(envL.hero, defs, 'figuran', 605, 828, scL * 1.01, { initDir: -0.72 });
        const bubPolite = drawStoryBubble(split2.leftPanG, 485, 242, 'Senang bertemu Mbak Rani!', 'Silakan kopinya ya...', 'downRight');
        // Cleanly placed above characters (ZERO leg overlap!)
        const pillLobby = drawContextPill(split2.leftPanG, 485, 386, 'Saat Bertemu: Ramah', { bg: PAL.AMBER_WARM, size: 16 });

        const envR = buildWorkplaceEnv(split2.rightHost, defs, idx, 'rani_desk_office', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true, lowWindow: true, noClock: true
        });
        const scR = charScaleAt(828, envR.horizonY, 166);
        drawDeskOfficeChair(envR.hero, 1410, 826, scR * 0.94);
        const raniAfter = createNarrativeActor(envR.hero, defs, 'rani', 1410, 828, scR, { initDir: 0.55 });
        drawMetricDesk(envR.hero, 1432, 838, envR.horizonY, { widthCm: 124, laptop: true, laptopOffset: 78 });

        const zeroMon = drawDiegeticWindow(split2.rightHost, 1445, 200, 456, 168, '1 MINGGU KEMUDIAN · KOTAK PESAN', {
          fixture: 'monitor', withDeskStand: false, ceilingRods: true, hdrCol: PAL.CORAL_DARK, accent: PAL.CORAL_WARN
        });
        sR(-204, -18, 408, 72, '#FDEEEE', 10, zeroMon.body);
        sTX(0, 26, '0 Balasan  ·  0 Data Dibagi', 16.5, PAL.CORAL_DARK, zeroMon.body, { weight: 700 });
        // Cleanly placed between monitor & desk (ZERO desk overlap!)
        const pillTrap = drawContextPill(split2.rightHost, 1445, 386, 'Keramahan ≠ Bukti', { bg: PAL.CORAL_DARK, badge: 'cross', size: 16 });

        // Note #11: Optical Camera Shutter Flash between Sub-Act 1 and Sub-Act 2 at lt = 18.58..19.04s!
        const innerShutter = createShutterFlashOverlay(camG);

        return {
          tick(lt, t) {
            const cutT = 18.88;
            if (lt < cutT) {
              act1.setAttribute('display', 'block'); act1.setAttribute('opacity', '1');
              act2.setAttribute('display', 'none');  act2.setAttribute('opacity', '0');
              applyActCam(act1, act1CamKfs, lt);
              scaleCards.forEach((sc) => sc.sg.setAttribute('opacity', easeInOutCubic(clamp01((lt - sc.t0) / 0.36)).toFixed(3)));
              proofEls.forEach((pe) => pe.g.setAttribute('opacity', easeInOutCubic(clamp01((lt - pe.t0) / 0.42)).toFixed(3)));
              zones.forEach((z) => z.zg.setAttribute('opacity', easeInOutCubic(clamp01((lt - z.t0) / 0.4)).toFixed(3)));
              slotG.setAttribute('opacity', easeInOutCubic(clamp01((lt - 0.8) / 0.5)).toFixed(3));
              const hi = Math.max(0, Math.min(7, Math.floor((lt - 1.8) / 0.75)));
              hiRect.setAttribute('transform', `translate(${hi * 208}, 0)`);
              hiRect.setAttribute('opacity', (lt > 1.8 && lt < 8.0 ? 1 : 0).toString());
            } else {
              act1.setAttribute('display', 'none');  act1.setAttribute('opacity', '0');
              act2.setAttribute('display', 'block'); act2.setAttribute('opacity', '1');
              // Phase 1: Full-Screen Lobby (18.88..20.02s) -> Phase 2: Split-In (20.02..20.58s) -> Phase 3: Split-Out Right (21.52..22.08s)!
              split2.updateSplit((lt - 20.02) / 0.56, (lt - 21.52) / 0.56, 'right');
              raniLobby.update({ t, uBodyDir: 0.72, mood: 'smile', gesture: 'explain' });
              politeGuy.update({ t, uBodyDir: -0.72, mood: 'smile', gesture: 'explain', propL: 'mug' });
              raniAfter.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: 0.55, mood: 'concerned', gesture: 'chinPonder', fingerTap: true });
              bubPolite.show(lt, 18.96);
              pillLobby.show(lt, 19.12);
              zeroMon.pop(lt, 20.32);
              pillTrap.show(lt, 20.52);
            }

            if (lt >= 18.66 && lt <= 19.16) {
              innerShutter.update((lt - 18.66) / 0.50);
            } else {
              innerShutter.update(0);
            }
          }
        };
      }
    },

    // =========================================================================
    // 05B (115.90 - 130.20s): Active OTS Rani + Profile Portraits di CRM! (Notes #9, #13, #20)
    // =========================================================================
    {
      id: '05B', file: 's05b.jpg', scene: 'SC06 · Pencatatan Skor, Tanggal & Bukti Utama',
      title: 'Active OTS Monitor CRM Rani: Profil Pak Darma (Skor 0) vs Mas Joko (Skor +2)',
      setSetup: '50mm Active OTS Meja Rani & Profil CRM', size: 'Active OTS Workstation', angle: 'Over-The-Shoulder 50mm',
      camMove: 'Direct Push-In Skor 0 z1.22 → Pan Skor +2 z1.22 → Pull-Back Bukti Utama z1.00', lens: '50mm',
      start: 115.90, end: 130.20, inT: 119.20, midT: 125.81, peakT: 129.20, transMode: 'opticalRackDissolve',
      sfx: [
        { t: 118.65, type: 'tick',   x: 860,  label: '05B Skor 0 Pak Darma' },
        { t: 124.40, type: 'check',  x: 1380, label: '05B Skor +2 Mas Joko' },
        { t: 126.45, type: 'typing', x: 720, dur: 2.4, label: '05B Rani types date & primary evidence' }
      ],
      camKfs: [
        [0.00, 960, 540, 1.00],
        [1.50, 960, 540, 1.00],
        [2.80, 945, 470, 1.22],
        [4.50, 945, 470, 1.22],
        [5.90, 1215, 470, 1.22],
        [8.60, 1215, 470, 1.22],
        [10.20, 1055, 510, 1.10],
        [13.10, 1055, 510, 1.10],
        [14.30, 960, 540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', { solidBoardWall: true, noDoor: true, noSign: true });
        drawOtsDeskForeground(env.hero);
        drawStepBadge(env.uiG, 2, 6, 'Catat Skor, Tanggal & 1 Bukti');
        const ots = drawOtsShoulder(env.fgG, defs, 'left', 'rani');

        const crm = drawDiegeticWindow(env.hero, 1118, 468, 1010, 438, 'INPUT SKOR HUBUNGAN · SISTEM CRM RESMI PERUSAHAAN', {
          fixture: 'monitor', withDeskStand: true, standH: 54, hdrSize: 13.8, stickyNote: true, hdrCol: PAL.NAVY_PRIMARY, accent: PAL.TEAL_PRIMARY
        });
        const crmInner = sG({ transform: 'translate(0, 5) scale(0.845)' }, crm.body);

        // Left Panel: Pak Darma Profile Avatar + SKOR 0 + Evidence (Note #13)
        const d1 = sG({ opacity: '0' }, crmInner);
        sR(-555, -172, 535, 392, '#F2F7FB', 16, d1);
        const avDarma = drawCharAvatarCircle(d1, defs, 'darma', -452, -74, 58, '#DFECF4', { dir: 0.16, mood: 'neutral', ringCol: PAL.SLATE_COOL });
        sTX(-225, -118, 'Pak Darma', 20, PAL.NAVY_PRIMARY, d1, { weight: 700 });
        sTX(-225, -92, 'Kepala Operasional', 13.8, PAL.SLATE_COOL, d1, { weight: 500 });
        sR(-315, -72, 180, 58, PAL.SLATE_COOL, 14, d1);
        sTX(-225, -34, 'SKOR 0', 24, PAL.WHITE, d1, { weight: 700 });
        sTX(-288, 28, 'Belum pernah membalas pesan', 14.5, PAL.NAVY_PRIMARY, d1, { weight: 600 });
        const aud1 = sG({ opacity: '0' }, d1);
        sR(-528, 58, 480, 136, PAL.WHITE, 12, aud1);
        sR(-528, 58, 8, 136, PAL.SLATE_COOL, 4, aud1);
        sTX(-502, 102, 'Tanggal: 14 Oktober 2026', 14.8, PAL.TEAL_PRIMARY, aud1, { anchor: 'start', weight: 700 });
        sTX(-502, 146, 'Bukti Utama: 3 pesan terkirim, 0 respons', 13.8, PAL.NAVY_PRIMARY, aud1, { anchor: 'start', weight: 600 });

        // Right Panel: Mas Joko Profile Avatar + SKOR +2 + Evidence (Note #13)
        const d2 = sG({ opacity: '0' }, crmInner);
        sR(20, -172, 535, 392, '#EAF8F5', 16, d2);
        const avJoko = drawCharAvatarCircle(d2, defs, 'joko', 124, -74, 58, '#D8F2EE', { dir: 0.16, mood: 'smile', ringCol: PAL.TEAL_PRIMARY });
        sTX(348, -118, 'Mas Joko', 20, PAL.NAVY_PRIMARY, d2, { weight: 700 });
        sTX(348, -92, 'Koordinator Gudang', 13.8, PAL.SLATE_COOL, d2, { weight: 500 });
        sR(258, -72, 180, 58, PAL.TEAL_PRIMARY, 14, d2);
        sTX(348, -34, 'SKOR +2', 24, PAL.WHITE, d2, { weight: 700 });
        sTX(288, 28, 'Rutin menelepon & terbuka bagi keluhan', 14.5, PAL.NAVY_PRIMARY, d2, { weight: 600 });
        const aud2 = sG({ opacity: '0' }, d2);
        sR(48, 58, 480, 136, PAL.WHITE, 12, aud2);
        sR(48, 58, 8, 136, PAL.MINT_OK, 4, aud2);
        sTX(74, 102, 'Tanggal: 14 Oktober 2026 ✓', 14.8, PAL.MINT_DARK, aud2, { anchor: 'start', weight: 700 });
        sTX(74, 146, 'Bukti Utama: 5x telepon & bagi log antrean', 13.8, PAL.NAVY_PRIMARY, aud2, { anchor: 'start', weight: 600 });

        return {
          tick(lt, t) {
            ots.work(t, { mode: (lt >= 1.2 && lt < 3.4) || lt >= 9.8 ? 'typing' : 'mouse' });
            crm.pop(lt, 0.20);
            d1.setAttribute('opacity', easeInOutCubic(clamp01((lt - 1.6) / 0.45)).toFixed(3));
            d2.setAttribute('opacity', easeInOutCubic(clamp01((lt - 4.8) / 0.45)).toFixed(3));
            avDarma.actor.update({ t, uBodyDir: 0.16, mood: 'neutral', gesture: 'idle' });
            avJoko.actor.update({ t, uBodyDir: 0.16, mood: 'smile', gesture: 'idle' });
            const uAud = easeInOutCubic(clamp01((lt - 10.3) / 0.45)).toFixed(3);
            aud1.setAttribute('opacity', uAud);
            aud2.setAttribute('opacity', uAud);
          }
        };
      }
    },

    // =========================================================================
    // 06A (130.20 - 148.85s): Muncul Satu per Satu di Papan → Zoom-In & Dissolve ke
    //                         Aksi Nyata Pak Darma (3x/Bulan) vs Mas Joko (1x/Bulan)! (Notes #14 & #15)
    // =========================================================================
    {
      id: '06A', file: 's06a.jpg', scene: 'SC07 · Langkah 3 — Target +1 & Prioritas Kontak',
      title: 'Papan Target Muncul Satu per Satu → Zoom-In Dissolve ke Aksi Nyata Kontak 3x vs 1x',
      setSetup: 'Ruang Diskusi Nadia → Live Split Aksi Kontak Pak Darma & Mas Joko', size: 'Wide Board → Zoom-Dissolve → Live Split', angle: 'Eye-level 35mm',
      camMove: 'Board 1-by-1 Reveal z1.04 → Zoom-In Board z1.54 + Dissolve → Live Real-World Action z1.00', lens: '35mm',
      start: 130.20, end: 148.85, inT: 140.20, midT: 143.50, peakT: 146.30, transMode: 'cameraDollyPan',
      sfx: [
        { t: 130.40, type: 'tick',     x: 160,  label: '06A Step 3/6 badge' },
        { t: 133.10, type: 'sub_pop',  x: 840,  label: '06A Card 1 Target Realistis' },
        { t: 134.20, type: 'check',    x: 1180, label: '06A Card 2 Skor 0 ke +1' },
        { t: 136.80, type: 'card_pop', x: 830,  label: '06A Card 3 PJ Utama Rani' },
        { t: 138.15, type: 'card_pop', x: 1180, label: '06A Card 4 PJ Cadangan Nadia' },
        { t: 140.10, type: 'wipe',     x: 960, dur: 0.48, label: '06A Zoom-dissolve to live action' },
        { t: 143.90, type: 'check',    x: 480,  label: '06A Pak Darma 3x/Bulan' },
        { t: 147.20, type: 'check',    x: 1440, label: '06A Mas Joko cukup dijaga 1x/Bulan' }
      ],
      camKfs: [[0, 960, 540, 1.00], [18.65, 960, 540, 1.00]],
      build(camG, defs, idx) {
        // Sub-Act 1 (lt = 0..11.80s): Grounded Huddle Room + Staggered 1-by-1 Board Assets!
        const act1 = sG({}, camG);
        const env1 = buildWorkplaceEnv(act1, defs, idx, 'nadia_huddle_room', {
          vp: { x: 960, y: 452 }, roomHalfW: 355, solidBoardWall: true, noDoor: true, noSign: true
        });
        drawStepBadge(env1.uiG, 3, 6, 'Target +1, PJ & Prioritas');

        const sc = charScaleAt(832, env1.horizonY, 166);
        const rani1  = createNarrativeActor(env1.hero, defs, 'rani',  465,  832, sc, { initDir: 0.72 });
        const nadia1 = createNarrativeActor(env1.hero, defs, 'nadia', 1465, 832, sc, { initDir: -0.72 });

        const planBoard = drawDiegeticWindow(env1.hero, 965, 365, 720, 385, 'PAPAN ARAH TARGET & PENANGGUNG JAWAB · 1 PERIODE', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.GOLD_ACCENT
        });

        // 4 Distinct Graphic Assets Appearing Strictly ONE BY ONE!
        const item1 = sG({ opacity: '0' }, planBoard.body);
        sR(-342, -118, 388, 104, PAL.WHITE, 14, item1);
        sR(-342, -118, 8, 104, PAL.TEAL_PRIMARY, 4, item1);
        sTX(-316, -74, '1. Target Realistis 1 Periode', 15.8, PAL.NAVY_PRIMARY, item1, { anchor: 'start', weight: 700 });
        sTX(-316, -40, 'Naik bertahap 1 tingkat skala', 13.0, PAL.SLATE_COOL, item1, { anchor: 'start' });

        const item2 = sG({ opacity: '0' }, planBoard.body);
        sR(64, -118, 278, 104, PAL.TEAL_PRIMARY, 14, item2);
        sTX(203, -72, 'Skor 0  →  +1', 22, PAL.WHITE, item2, { weight: 700 });
        sTX(203, -38, 'Bukan lompat ke +3 ✓', 12.8, PAL.CYAN_ELEC, item2, { weight: 600 });

        const item3 = sG({ opacity: '0' }, planBoard.body);
        sR(-342, 8, 332, 136, PAL.NAVY_PRIMARY, 14, item3);
        drawCharAvatarCircle(item3, defs, 'rani', -276, 76, 38, '#DDF2F6', { dir: 0.2, mood: 'smile', ringCol: PAL.CYAN_ELEC });
        sTX(-218, 66, 'PJ Utama: Rani', 16.5, PAL.CYAN_ELEC, item3, { anchor: 'start', weight: 700 });
        sTX(-218, 96, 'Pengelola Akun Harian', 12.6, PAL.WHITE, item3, { anchor: 'start' });

        const item4 = sG({ opacity: '0' }, planBoard.body);
        sR(10, 8, 332, 136, '#1D3A73', 14, item4);
        drawCharAvatarCircle(item4, defs, 'nadia', 76, 76, 38, '#E3ECF8', { dir: -0.2, mood: 'smile', ringCol: PAL.GOLD_ACCENT });
        sTX(134, 66, 'PJ Cadangan: Nadia', 16.2, PAL.GOLD_ACCENT, item4, { anchor: 'start', weight: 700 });
        sTX(134, 96, 'Menjaga saat berhalangan', 12.6, PAL.WHITE, item4, { anchor: 'start' });

        const boardItems = [
          { el: item1, t0: 2.4 },
          { el: item2, t0: 4.6 },
          { el: item3, t0: 7.0 },
          { el: item4, t0: 9.2 }
        ];
        const act1CamKfs = [
          [0.00,  890, 525, 1.10],
          [2.10,  960, 540, 1.00],
          [4.60,  965, 445, 1.14],
          [10.40, 965, 445, 1.14],
          [11.45, 965, 365, 1.12],
          [12.35, 965, 365, 1.48]
        ];

        // Sub-Act 2 (lt = 11.80..18.65s): 3-Phase Animated Split — Full-Screen Pak Darma 3x/Bulan -> Split-In Mas Joko 1x/Bulan -> Split-Out!
        const act2 = sG({ display: 'none', opacity: '0' }, camG);
        const split06 = createFullToSplitRig(act2, defs, '06a_' + idx);
        const leftHost  = split06.leftPanG;
        const rightHost = split06.rightHost;
        drawStepBadge(act2, 3, 6, 'Prioritas Frekuensi Kontak Nyata');

        // Left Live Scene: Rani conducting structured 3x/Month outreach to Pak Darma (Grounded on floor!)
        const envL = buildWorkplaceEnv(leftHost, defs, idx, 'client_darma_office', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true, lowWindow: true, noClock: true
        });
        const scD = charScaleAt(828, envL.horizonY, 170);
        const raniOutreach = createNarrativeActor(envL.hero, defs, 'rani',  355, 828, scD * 0.96, { initDir: 0.72 });
        drawDeskOfficeChair(envL.hero, 635, 826, scD * 0.94);
        const darmaFocus   = createNarrativeActor(envL.hero, defs, 'darma', 635, 828, scD, { initDir: -0.62 });
        drawMetricDesk(envL.hero, 620, 838, envL.horizonY, { widthCm: 120, executive: true, laptop: true, laptopOffset: -64 });

        // 3 Touchpoint Calendar Badges above Pak Darma & Rani popping 1-by-1!
        const touchBadges = ['Kontak 1', 'Kontak 2', 'Kontak 3'].map((lbl, bi) => {
          const bx = 265 + bi * 155;
          const bg = sG({ 'data-self-tf': '1', opacity: '0' }, leftHost);
          sR(bx, 152, 138, 66, PAL.NAVY_PRIMARY, 14, bg);
          sR(bx, 152, 138, 16, PAL.TEAL_PRIMARY, 8, bg);
          sCI(bx + 26, 192, 11, PAL.MINT_OK, bg);
          sTX(bx + 26, 197, String(bi + 1), 13, PAL.NAVY_DARKEST, bg, { weight: 700 });
          sTX(bx + 82, 197, lbl, 14, PAL.WHITE, bg, { weight: 600 });
          return { bg, t0: 12.35 + bi * 0.45 };
        });
        const pillHigh = drawContextPill(leftHost, 480, 356, 'Penentu (Skor 0) · 3x / Bulan', { bg: PAL.TEAL_DARK, badge: 'check', size: 15.5 });

        // Right Live Scene: Effortless 1x/Month maintenance check-in with Mas Joko
        const envR = buildWorkplaceEnv(rightHost, defs, idx, 'client_warehouse', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true
        });
        const scJ = charScaleAt(828, envR.horizonY, 170);
        const jokoStrong = createNarrativeActor(envR.hero, defs, 'joko', 1425, 828, scJ, { initDir: -0.45 });
        const keepBadge = sG({ 'data-self-tf': '1', opacity: '0' }, rightHost);
        sR(1315, 156, 250, 74, PAL.TEAL_PRIMARY, 16, keepBadge);
        sCI(1352, 193, 16, PAL.GOLD_ACCENT, keepBadge);
        sTX(1352, 199, '1x', 15, PAL.NAVY_DARKEST, keepBadge, { weight: 700 });
        sTX(1462, 199, 'Sapaan Rutin', 16, PAL.WHITE, keepBadge, { weight: 700 });
        const pillKeep = drawContextPill(rightHost, 1440, 356, 'Kuat (Skor +2) · Jaga 1x / Bulan', { bg: PAL.TEAL_PRIMARY, badge: 'check', size: 15.5 });

        const act2CamKfs = [[11.80, 960, 520, 1.14], [14.50, 960, 540, 1.00], [17.40, 960, 540, 1.00], [18.65, 960, 525, 1.12]];

        return {
          tick(lt, t) {
            const uSw = (lt - 11.80) / 0.60;
            applySmoothSubActDissolve(act1, act2, uSw);
            applyActCam(act1, act1CamKfs, lt);
            applyActCam(act2, act2CamKfs, lt);

            if (uSw < 0.999) {
              const uR6 = clamp01((lt - 0.25) / 1.50);
              rani1.setPlace(lerp(415, 465, easeInOutCubic(uR6)), 832, sc);
              rani1.update({ t, walkAmt: uR6 > 0.04 && uR6 < 0.94 ? Math.sin(uR6 * Math.PI) : 0, uBodyDir: 0.72, mood: 'smile', gesture: lt > 6.0 ? 'pointR' : 'explain', propL: 'folder' });
              nadia1.update({ t, uBodyDir: -0.72, mood: 'smile', gesture: 'pointL', nodAmt: 2.0 });
              planBoard.pop(lt, 0.30);
              if (lt > 11.55) {
                const uBoardOut = easeInOutCubic(clamp01((lt - 11.55) / 0.5));
                planBoard.el.setAttribute('opacity', (1 - uBoardOut).toFixed(3));
              }
              boardItems.forEach((bi) => {
                const u = easeOutBackSoft(clamp01((lt - bi.t0) / 0.44));
                bi.el.setAttribute('opacity', clamp01(u * 1.25).toFixed(3));
                bi.el.setAttribute('transform', `translate(0, ${((1 - clamp01(u)) * 12).toFixed(1)})`);
              });
            }
            if (uSw > 0.001) {
              const uIn06  = (lt - 14.55) / 0.64;
              const uOut06 = (lt - 17.55) / 0.62;
              split06.updateSplit(uIn06, uOut06, 'left');

              raniOutreach.update({
                t, uBodyDir: 0.72, mood: 'smile', gesture: 'explain', propL: 'folder',
                talkOpen: (lt > 12.6 && lt < 16.5) ? (0.28 + 0.28 * Math.sin(t * 9.5)) : 0
              });
              darmaFocus.update({
                t, sitAmt: 1.0, showChair: false, uBodyDir: -0.62, mood: lt > 13.5 ? 'smile' : 'focused',
                gesture: 'idle', nodAmt: lt > 13.0 ? 2.4 : 0.8
              });
              touchBadges.forEach((tb) => {
                tb.bg.setAttribute('opacity', easeInOutCubic(clamp01((lt - tb.t0) / 0.38)).toFixed(3));
              });
              pillHigh.show(lt, 13.9);

              if (uIn06 > 0.005) {
                jokoStrong.update({
                  t, uBodyDir: -0.45, mood: 'smile',
                  gesture: lt > 15.8 ? 'wave' : 'phoneEar',
                  propL: 'clipboard', propR: lt > 15.8 ? null : 'phone'
                });
                keepBadge.setAttribute('opacity', easeInOutCubic(clamp01((lt - 14.85) / 0.42)).toFixed(3));
                pillKeep.show(lt, 15.15);
              }
            }
          }
        };
      }
    },

    // =========================================================================
    // 07A (148.85 - 168.00s): Ergonomic 3/4 OTS Workstation (2-Hand Typing -> Mouse) + 7 Blok Kontras Tinggi!
    // =========================================================================
    {
      id: '07A', file: 's07a.jpg', scene: 'SC08 · Langkah 4 — Rencana 1 Halaman & Pesan Berguna',
      title: 'Langkah 4: 3/4 OTS Ergonomis Merangkai 7 Blok Rencana Interaksi 1 Halaman',
      setSetup: '3/4 Ergonomic OTS Meja Rani + Monitor Rencana 1 Halaman (7 Unsur)', size: 'Active OTS → Push-In 7 Unsur → Wide OTS', angle: 'Over-The-Shoulder 50mm',
      camMove: 'Active OTS z1.00 → Guided Push-In Row 1–7 z1.20 → Pull-Back Full Plan z1.00', lens: '50mm OTS',
      start: 148.85, end: 168.00, inT: 151.20, midT: 161.50, peakT: 166.90, transMode: 'cameraCraneDrift',
      sfx: [
        { t: 149.15, type: 'paper',  x: 1118, label: '07A Rencana 1 Halaman settles' },
        { t: 153.40, type: 'typing', x: 720, dur: 6.0, label: '07A 2-hand typing 7 elements' },
        { t: 163.35, type: 'check',  x: 960, label: '07A Pesan Berguna bagi Pelanggan' },
        { t: 165.70, type: 'cross',  x: 1280, label: '07A Bukan Sekadar Minta Bertemu' }
      ],
      camKfs: [
        [0.00,  960,  540, 1.00],
        [3.90,  960,  540, 1.00],
        [5.20,  1085, 478, 1.20],
        [14.20, 1085, 478, 1.20],
        [15.80, 960,  540, 1.00],
        [19.15, 960,  540, 1.00]
      ],
      build(camG, defs, idx) {
        const env = buildWorkplaceEnv(camG, defs, idx, 'rani_desk_office', { solidBoardWall: true, noDoor: true, noSign: true });
        drawOtsDeskForeground(env.hero);
        drawStepBadge(env.uiG, 4, 6, 'Rencana 1 Halaman (7 Unsur)');
        const ots = drawOtsShoulder(env.fgG, defs, 'left', 'rani');

        const charter = drawDiegeticWindow(env.hero, 1118, 468, 1010, 442, 'LEMBAR RENCANA INTERAKSI 1 HALAMAN · PT MITRA LOGISTIK', {
          fixture: 'monitor', withDeskStand: true, standH: 54, hdrSize: 13.6, stickyNote: true, bg: PAL.CREAM_PAPER, hdrCol: PAL.NAVY_PRIMARY, accent: PAL.GOLD_ACCENT
        });
        const charterInner = sG({ transform: 'translate(0, 8) scale(0.795)' }, charter.body);

        const items = [
          { x: -585, y: -168, w: 376, t0: 4.30, num: '1', n: 'Pihak & Peran',    v: 'Pak Darma (Penentu), Wulan, Joko', col: PAL.NAVY_PRIMARY, bar: PAL.CYAN_ELEC },
          { x: -188, y: -168, w: 376, t0: 5.35, num: '2', n: 'Skor & Target',    v: 'Skor 0 → Target +1 (1 Kuartal)',   col: PAL.TEAL_PRIMARY, bar: PAL.GOLD_ACCENT },
          { x:  208, y: -168, w: 376, t0: 6.40, num: '3', n: 'Pesan Dibawa',     v: 'Opsi Pangkas Antrean Truk 25 Menit', col: PAL.NAVY_PRIMARY, bar: PAL.CYAN_ELEC },
          { x: -585, y:  -52, w: 376, t0: 7.50, num: '4', n: 'Saluran & Frek.',  v: 'Surel Ringkas + Telepon · 3x/Bulan', col: PAL.TEAL_DARK,    bar: PAL.CYAN_ELEC },
          { x: -188, y:  -52, w: 376, t0: 9.40, num: '5', n: 'Penanggung Jawab', v: 'Utama: Rani · Cadangan: Nadia',    col: PAL.NAVY_PRIMARY, bar: PAL.GOLD_ACCENT },
          { x:  208, y:  -52, w: 376, t0: 10.30, num: '6', n: 'Bukti Berhasil',  v: 'Balasan & Jadwal Diskusi Operasi', col: PAL.TEAL_PRIMARY, bar: PAL.CYAN_ELEC },
          { x: -585, y:   64, w: 1170, t0: 11.45, num: '7', n: 'Jadwal Tinjauan & Nilai Pesan', v: 'Tinjau tiap 2 minggu  ·  Pesan memberi solusi nyata bagi pelanggan, BUKAN sekadar minta bertemu ✓', col: '#0E1A38', bar: PAL.GOLD_ACCENT }
        ];
        const charterSkels = items.map((it, i) => {
          const bh = i === 6 ? 104 : 100;
          const sg = sG({ opacity: '0' }, charterInner);
          sR(it.x, it.y, it.w, bh, '#F4F7FA', 14, sg, { stroke: '#C5D3E0', 'stroke-width': '1.8', 'stroke-dasharray': '7 6' });
          sCI(it.x + 28, it.y + 36, 14, '#DCE7F0', sg);
          sR(it.x + 54, it.y + 29, Math.min(180, it.w - 80), 12, '#DCE7F0', 6, sg);
          sR(it.x + 22, it.y + 64, Math.min(260, it.w - 60), 9, '#E6EEF5', 4.5, sg);
          return { sg, t0: it.t0 };
        });

        const itemEls = items.map((it, i) => {
          const g = sG({ opacity: '0' }, charterInner);
          const bh = i === 6 ? 104 : 100;
          sR(it.x, it.y, it.w, bh, it.col, 14, g);
          sR(it.x, it.y, it.w, 7, it.bar, 4, g);
          sCI(it.x + 28, it.y + 36, 15, it.bar, g);
          sTX(it.x + 28, it.y + 41, it.num, 14.5, PAL.NAVY_DARKEST, g, { weight: 700 });
          sTX(it.x + 52, it.y + 42, it.n, 16.5, i === 6 ? PAL.GOLD_ACCENT : PAL.WHITE, g, { anchor: 'start', weight: 700 });
          sTX(it.x + 22, it.y + 76, it.v, 13.8, '#EBF3F5', g, { anchor: 'start', weight: i === 6 ? 600 : 500 });
          return { g, ...it };
        });

        return {
          tick(lt, t) {
            ots.work(t, { mode: lt >= 3.8 && lt < 12.2 ? 'typing' : 'mouse' });
            charter.pop(lt, 0.20);
            const uSkelIn = easeInOutCubic(clamp01((lt - 0.55) / 0.45));
            charterSkels.forEach((sk) => {
              const alive = lt < sk.t0 - 0.04 ? uSkelIn : 0;
              sk.sg.setAttribute('opacity', alive.toFixed(3));
            });
            itemEls.forEach((el) => {
              const u = easeOutCubic(clamp01((lt - el.t0) / 0.42));
              el.g.setAttribute('opacity', u.toFixed(3));
              el.g.setAttribute('transform', `translate(0, ${((1 - u) * 10).toFixed(1)})`);
            });
          }
        };
      }
    },

    // =========================================================================
    // 08A (168.00 - 188.25s): Camera Shutter Flash + Pure Live Visual Storytelling!
    //   1) Kunci CRM Resmi  2) Hancurkan 3 Ikon Gosip di Shredder  3) Tolak Bingkisan
    //   (Notes #18 & #19 — Minimal Text, Rich Character Acting!)
    // =========================================================================
    {
      id: '08A', file: 's08a.jpg', scene: 'SC09 · Langkah 5 — Etika, UU PDP & Antigratifikasi',
      title: 'Praktek Etika Nyata: Kunci CRM Resmi → Hancurkan Gosip Pribadi → Tolak Bingkisan',
      setSetup: 'Meja CRM Resmi → Sudut Mesin Shredder → Lobi Antigratifikasi', size: 'Medium Action Vignettes', angle: 'Eye-level 35mm',
      camMove: 'Shutter Flash In → 3 Live Workplace Storytelling Acts z1.04→1.00', lens: '35mm',
      start: 168.00, end: 188.25, inT: 173.50, midT: 180.50, peakT: 186.80,
      transMode: 'cameraShutterFlash', transDur: 0.46,
      sfx: [
        { t: 168.00, type: 'shutter_flash', x: 960,  label: '08A Camera shutter flash transition' },
        { t: 168.55, type: 'tick',          x: 160,  label: '08A Step 5/6 badge' },
        { t: 172.80, type: 'typing',        x: 620, dur: 2.0, label: '08A Rani types relevant work notes' },
        { t: 175.75, type: 'lock',          x: 1080, label: '08A Sistem CRM Resmi padlock clicks shut' },
        { t: 179.40, type: 'shred',         x: 925,  label: '08A Shred personal rumor slip' },
        { t: 184.80, type: 'cloth',         x: 820,  label: '08A Polite chest refusal of luxury hamper' }
      ],
      camKfs: [[0, 960, 540, 1.00], [20.25, 960, 540, 1.00]],
      build(camG, defs, idx) {
        drawStepBadge(camG, 5, 6, 'Etika, UU PDP & Antigratifikasi');

        // ---------------------------------------------------------------------
        // Sub-Act 1 (lt = 0..9.6s): Rani Locking Work-Relevant Data in Official CRM
        // ---------------------------------------------------------------------
        const act1 = sG({}, camG);
        const env1 = buildWorkplaceEnv(act1, defs, idx, 'rani_desk_office', {
          roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const sc1 = charScaleAt(830, env1.horizonY, 166);
        drawDeskOfficeChair(env1.hero, 555, 828, sc1 * 0.94);
        const raniCrm = createNarrativeActor(env1.hero, defs, 'rani', 555, 830, sc1, { initDir: 0.65 });
        drawMetricDesk(env1.hero, 595, 840, env1.horizonY, { widthCm: 146, laptop: true, laptopOffset: 88, mug: true });

        // Pure Visual CRM Vault Screen (Briefcase + Calendar + Animated Padlock Shield!)
        const vaultMon = drawDiegeticWindow(env1.hero, 1225, 355, 520, 310, 'CRM RESMI PERUSAHAAN', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.CYAN_ELEC
        });
        // Left: Relevant Work Briefcase & Schedule Icon Card
        sR(-224, -84, 206, 178, '#EBF5FA', 16, vaultMon.body);
        sR(-156, -34, 70, 50, PAL.TEAL_PRIMARY, 8, vaultMon.body);
        sPA('M -136 -34 V -46 H -106 V -34', 'none', vaultMon.body, { stroke: PAL.NAVY_PRIMARY, 'stroke-width': '4' });
        sR(-128, -14, 14, 10, PAL.GOLD_ACCENT, 2, vaultMon.body);
        sCI(-84, 34, 16, PAL.MINT_OK, vaultMon.body);
        sPA('M -91 34 L -86 39 L -77 29', 'none', vaultMon.body, { stroke: PAL.NAVY_DARKEST, 'stroke-width': '3.2', 'stroke-linecap': 'round' });
        sTX(-121, 74, 'Data Kerja ✓', 15.5, PAL.NAVY_PRIMARY, vaultMon.body, { weight: 700 });

        // Right: Animated Glowing Shield + Padlock Shackle!
        const shieldG = sG({ transform: 'translate(116, 4)' }, vaultMon.body);
        sPA('M 0 -86 L 78 -56 V 8 C 78 52 40 82 0 96 C -40 82 -78 52 -78 8 V -56 Z', PAL.NAVY_PRIMARY, shieldG);
        sPA('M 0 -72 L 64 -46 V 6 C 64 42 32 68 0 80 C -32 68 -64 42 -64 6 V -46 Z', PAL.TEAL_PRIMARY, shieldG);
        const shackleG = sG({}, shieldG);
        sPA('M -18 -8 V -28 C -18 -46 18 -46 18 -28 V -8', 'none', shackleG, { stroke: PAL.GOLD_ACCENT, 'stroke-width': '7', 'stroke-linecap': 'round' });
        sR(-26, -10, 52, 42, PAL.GOLD_ACCENT, 8, shieldG);
        sCI(0, 8, 6, PAL.NAVY_DARKEST, shieldG);
        sR(-2.5, 10, 5, 11, PAL.NAVY_DARKEST, 2, shieldG);
        const pillCrm = drawContextPill(act1, 1225, 588, 'CRM Resmi ✓', { bg: PAL.TEAL_PRIMARY, size: 17 });

        // ---------------------------------------------------------------------
        // Sub-Act 2 (lt = 9.6..16.15s): Gossipy Coworker -> Rani Shakes Head & Shreds Rumor (ZERO wall-frame overlap!)
        // ---------------------------------------------------------------------
        const act2 = sG({ display: 'none', opacity: '0' }, camG);
        const env2 = buildWorkplaceEnv(act2, defs, idx, 'office_lobby_pantry', {
          roomHalfW: 355, solidBoardWall: true, noWindow: true, noArt: true, noDoor: true, noSign: true, shredder: true, shredderX: 935, shredderY: 828
        });
        const sc2 = charScaleAt(828, env2.horizonY, 167);
        const gossiper = createNarrativeActor(env2.hero, defs, 'bram', 565, 828, sc2, { initDir: 0.72 });
        const raniShred = createNarrativeActor(env2.hero, defs, 'rani', 1155, 828, sc2, { initDir: -0.68 });

        // Auto-Expanding Visual-Only Gossip Speech Cloud
        const gossipCloud = sG({ 'data-self-tf': '1', opacity: '0' }, env2.uiG);
        const gcShadow = sR(-74, -64, 148, 124, 'rgba(8,17,38,0.18)', 48, gossipCloud);
        sPA('M -32 54 L -54 78 L -10 56 Z', PAL.WHITE, gossipCloud);
        const gcBg = sR(-76, -68, 148, 124, PAL.WHITE, 48, gossipCloud);
        const iconGroup = sG({}, gossipCloud);
        const badTimes = [10.45, 12.40, 14.35];
        const badIcons = [0, 1, 2].map((bi) => {
          const ix = -116 + bi * 116;
          const ig = sG({ opacity: '0' }, iconGroup);
          sCI(ix, -6, 38, '#FDEEEE', ig);
          if (bi === 0) {
            sPA(`M ${ix} 14 C ${ix - 22} -2 ${ix - 24} -20 ${ix - 10} -22 C ${ix - 3} -23 ${ix} -16 ${ix} -14 C ${ix} -16 ${ix + 3} -23 ${ix + 10} -22 C ${ix + 24} -20 ${ix + 22} -2 ${ix} 14 Z`, PAL.SLATE_COOL, ig);
          } else if (bi === 1) {
            sPA(`M ${ix - 22} -4 L ${ix} -24 L ${ix + 22} -4 V 16 H ${ix - 22} Z`, PAL.SLATE_COOL, ig);
            sR(ix - 6, 2, 12, 14, PAL.WHITE, 2, ig);
          } else {
            sCI(ix, -6, 18, PAL.AMBER_WARM, ig);
            sPA(`M ${ix - 8} 4 Q ${ix} -3 ${ix + 8} 4`, 'none', ig, { stroke: PAL.NAVY_DARKEST, 'stroke-width': '3', 'stroke-linecap': 'round' });
            sCI(ix - 6, -10, 2.6, PAL.NAVY_DARKEST, ig);
            sCI(ix + 6, -10, 2.6, PAL.NAVY_DARKEST, ig);
          }
          sCI(ix, -6, 35, 'none', ig, { stroke: PAL.CORAL_WARN, 'stroke-width': '5' });
          sLN(`M ${ix - 23} -29 L ${ix + 23} 17`, PAL.CORAL_WARN, 5, ig);
          return { ig, t0: badTimes[bi] };
        });

        // Pink Rumor Slip Feeding Into Shredder + Falling Shredded Strips!
        const rumorSlip = sG({ opacity: '0' }, env2.hero);
        sR(-22, -36, 44, 50, '#FFD6D6', 4, rumorSlip);
        sR(-14, -24, 28, 5, PAL.CORAL_WARN, 2, rumorSlip);
        sR(-14, -12, 22, 5, PAL.CORAL_WARN, 2, rumorSlip);
        const shredStrips = [-16, -6, 4, 14].map((ox) => sR(935 + ox, 758, 4, 22, '#FFD6D6', 1.5, env2.hero, { opacity: '0' }));
        const pillShred = drawContextPill(act2, 1285, 365, 'Data Pribadi ✗', { bg: PAL.CORAL_DARK, size: 16.5 });

        // ---------------------------------------------------------------------
        // Sub-Act 3 (lt = 16.15..20.25s): Politely Declining Luxury Gift Hamper in Lobby!
        // ---------------------------------------------------------------------
        const act3 = sG({ display: 'none', opacity: '0' }, camG);
        const env3 = buildWorkplaceEnv(act3, defs, idx, 'office_lobby_pantry', {
          roomHalfW: 355, solidBoardWall: true, noWindow: true, noArt: true, noDoor: true, noSign: true
        });
        const sc3 = charScaleAt(828, env3.horizonY, 166);
        const raniPolite = createNarrativeActor(env3.hero, defs, 'rani',    715,  828, sc3, { initDir: 0.55 });
        const vendorGift = createNarrativeActor(env3.hero, defs, 'figuran', 1195, 828, sc3 * 1.01, { initDir: -0.68 });

        // Diegetic Anti-Gratification Shield Stand on Counter/Pedestal (1 word!)
        const plaqueG = sG({ 'data-self-tf': '1', opacity: '0' }, env3.uiG);
        sR(-128, -54, 256, 108, PAL.NAVY_PRIMARY, 18, plaqueG);
        sR(-128, -54, 256, 8, PAL.GOLD_ACCENT, 4, plaqueG);
        sPA('M -82 -24 L -56 -14 V 8 C -56 24 -70 34 -82 38 C -94 34 -108 24 -108 8 V -14 Z', PAL.MINT_OK, plaqueG);
        sPA('M -89 8 L -83 14 L -73 2', 'none', plaqueG, { stroke: PAL.NAVY_DARKEST, 'stroke-width': '3.5', 'stroke-linecap': 'round' });
        sTX(24, 8, 'ANTIGRATIFIKASI', 16.5, PAL.WHITE, plaqueG, { weight: 700 });

        return {
          tick(lt, t) {
            if (lt < 10.1) {
              const u12 = (lt - 9.55) / 0.55;
              applySmoothSubActDissolve(act1, act2, u12);
              act3.setAttribute('display', 'none'); act3.setAttribute('opacity', '0');
            } else {
              act1.setAttribute('display', 'none'); act1.setAttribute('opacity', '0');
              const u23 = (lt - 16.15) / 0.55;
              applySmoothSubActDissolve(act2, act3, u23);
            }

            applyActCam(act1, [[0, 960, 540, 1.00], [5.6, 960, 540, 1.00], [7.4, 1105, 485, 1.28], [9.6, 1105, 485, 1.28]], lt);
            applyActCam(act2, [[9.5, 810, 535, 1.18], [12.1, 810, 535, 1.18], [13.6, 965, 585, 1.20], [16.2, 965, 585, 1.20]], lt);
            applyActCam(act3, [[16.1, 960, 540, 1.00], [17.6, 945, 550, 1.28], [20.25, 945, 550, 1.28]], lt);

            // Act 1 tick
            if (lt < 10.2) {
              const locked = lt > 7.55;
              raniCrm.update({
                t, sitAmt: 1.0, showChair: false, uBodyDir: 0.65, mood: 'smile',
                gesture: 'typeDesk', nodAmt: locked ? 2.4 : 0.8
              });
              vaultMon.pop(lt, 0.35);
              const uLock = easeInOutCubic(clamp01((lt - 7.55) / 0.35));
              shackleG.setAttribute('transform', `translate(0, ${((-10) * (1 - uLock)).toFixed(1)})`);
              pillCrm.show(lt, 7.60);
            }

            // Act 2 tick
            if (lt > 9.4 && lt < 16.8) {
              gossiper.update({
                t, uBodyDir: 0.72, mood: 'neutral', gesture: 'explain',
                talkOpen: lt < 14.5 ? (0.28 + 0.25 * Math.sin(t * 10)) : 0
              });
              const uCloud = easeOutBackSoft(clamp01((lt - 10.2) / 0.42));
              const uExp2 = easeInOutCubic(clamp01((lt - 12.25) / 0.36));
              const uExp3 = easeInOutCubic(clamp01((lt - 14.20) / 0.36));
              const cloudW = 148 + uExp2 * 118 + uExp3 * 118;
              const iconShift = (1 - uExp2) * 58 + (1 - uExp3) * 58;
              setA(gcShadow, { x: (-cloudW / 2 + 2).toFixed(1), width: cloudW.toFixed(1) });
              setA(gcBg,     { x: (-cloudW / 2).toFixed(1),     width: cloudW.toFixed(1) });
              iconGroup.setAttribute('transform', `translate(${iconShift.toFixed(1)}, 0)`);
              gossipCloud.setAttribute('opacity', clamp01(uCloud * 1.2).toFixed(3));
              gossipCloud.setAttribute('transform', `translate(745, ${(278 + Math.sin(t * 2.4) * 3).toFixed(1)}) scale(${lerp(0.88, 1.0, clamp01(uCloud)).toFixed(3)})`);
              badIcons.forEach((bi) => bi.ig.setAttribute('opacity', easeOutCubic(clamp01((lt - bi.t0) / 0.35)).toFixed(3)));

              const wShred = evalEasyEaseWalk(lt, 12.4, 1.05, 1155, 1055, 1.0);
              const shaking = (lt > 10.6 && lt < 12.5) ? 1.0 : 0.0;
              const feeding = lt >= 13.45;
              raniShred.setPlace(wShred.x, 828, sc2, 1);
              raniShred.update({
                t, walkAmt: wShred.walkAmt, phase: wShred.active ? wShred.phase : undefined,
                uBodyDir: -0.68, mood: feeding ? 'focused' : 'concerned',
                gesture: feeding ? 'feedShredder' : 'politeRefuse',
                headShake: shaking
              });

              if (lt >= 13.3 && lt <= 15.8) {
                const uS = clamp01((lt - 13.3) / 1.85);
                rumorSlip.setAttribute('opacity', (1 - Math.pow(uS, 2.5)).toFixed(2));
                rumorSlip.setAttribute('transform', `translate(935, ${(672 + uS * 48).toFixed(1)})`);
                shredStrips.forEach((st, si) => {
                  st.setAttribute('opacity', clamp01(uS * 1.6).toFixed(2));
                  st.setAttribute('y', (742 + ((uS * 28 + si * 5) % 24)).toFixed(1));
                });
              } else {
                rumorSlip.setAttribute('opacity', '0');
              }
              pillShred.show(lt, 13.6);
            }

            // Act 3 tick
            if (lt > 16.0) {
              const turn = raniPolite.evalStaggeredTurn(lt, 16.4, 0.65, 0.55, 0.15);
              const bowY = Math.sin(clamp01((lt - 16.8) / 1.4) * Math.PI) * 4.5;
              raniPolite.update({
                t, ...turn, mood: 'smile', gesture: 'politeRefuse', sighAmt: bowY * 0.12, nodAmt: 1.6
              });
              vendorGift.update({
                t, uBodyDir: -0.68, mood: lt > 17.8 ? 'smile' : 'neutral',
                gesture: 'explain', propL: 'giftBox', nodAmt: lt > 18.0 ? 2.2 : 0
              });
              const uPlq = easeOutBackSoft(clamp01((lt - 16.65) / 0.42));
              plaqueG.setAttribute('opacity', clamp01(uPlq * 1.25).toFixed(3));
              plaqueG.setAttribute('transform', `translate(960, 268) scale(${lerp(0.9, 1.0, clamp01(uPlq)).toFixed(3)})`);
            }
          }
        };
      }
    },

    // =========================================================================
    // 09A (188.25 - 201.60s): Pure Live Storytelling — Ide Grafik Baru +
    //   Cek Kenyataan Lapangan (08:00 Truk Gudang vs 15:00 Tenang di Meja)! (Note #19)
    // =========================================================================
    {
      id: '09A', file: 's09a.jpg', scene: 'SC10 · Langkah 6 — Uji Rencana dengan Kenyataan',
      title: 'Uji Kenyataan: Ganti Isi Interaksi (Bukan Spam 5x) & Cek Jadwal Lapangan 08:00 vs 15:00',
      setSetup: 'Meja Rani (Aha! Grafik) → Split Cek Lapangan 08:00 vs 15:00 Pak Darma', size: 'Full Screen → 50/50 Split Action', angle: 'Eye-level 50mm',
      camMove: 'Direct Push-In Aha Pivot z1.20 → Pull-Back Split-In (08:00→15:00) → Split-Out Desk z1.14', lens: '50mm',
      start: 188.25, end: 201.60, inT: 193.30, midT: 199.10, peakT: 201.20, transMode: 'characterWalkPass',
      sfx: [
        { t: 188.45, type: 'tick',  x: 160,  label: '09A Step 6/6 badge' },
        { t: 191.95, type: 'cross', x: 1180, label: '09A Skor 0 & Spam 5x ditolak' },
        { t: 193.25, type: 'check', x: 960,  label: '09A Lightbulb Aha ubah isi grafik' },
        { t: 195.60, type: 'wipe',  x: 960, dur: 0.44, label: '09A Split field investigation opens' },
        { t: 198.65, type: 'check', x: 1440, label: '09A Temuan 15:00 sore di meja' }
      ],
      camKfs: [
        [0.00, 960, 540, 1.00],
        [4.20, 960, 526, 1.18],
        [6.30, 960, 526, 1.18],
        [7.35, 960, 540, 1.00],
        [12.00, 960, 540, 1.00],
        [12.90, 960, 535, 1.12],
        [13.35, 960, 535, 1.12]
      ],
      build(camG, defs, idx) {
        const splitRig = createFullToSplitRig(camG, defs, '09a_' + idx);
        drawStepBadge(camG, 6, 6, 'Uji Rencana dengan Kenyataan');

        // Left Panel (Grounded on tiled floor + solidBoardWall!)
        const envL = buildWorkplaceEnv(splitRig.leftPanG, defs, idx, 'rani_desk_office', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const scL = charScaleAt(828, envL.horizonY, 166);
        drawDeskOfficeChair(envL.hero, 475, 826, scL * 0.94);
        const rani = createNarrativeActor(envL.hero, defs, 'rani', 475, 828, scL, { initDir: 0.55 });
        drawMetricDesk(envL.hero, 510, 838, envL.horizonY, { widthCm: 132, laptop: true, laptopOffset: 80, phone: true });

        // Visual Gauge Stuck at '0' -> Swapping '5x Spam Envelopes ✗' for '1-Page Visual Chart ✓'
        const ideaStageG = sG({ 'data-self-tf': '1', transform: 'translate(515, 218)' }, splitRig.leftPanG);
        const dialG = sG({ transform: 'translate(-155, 0)' }, ideaStageG);
        sR(-86, -54, 172, 108, PAL.NAVY_PRIMARY, 18, dialG);
        drawCharAvatarCircle(dialG, defs, 'darma', -38, 0, 32, '#DFECF4', { dir: 0.15, mood: 'neutral', ringCol: PAL.SLATE_COOL });
        sCI(36, -6, 26, PAL.SLATE_COOL, dialG);
        sTX(36, 3, '0', 24, PAL.WHITE, dialG, { weight: 700 });
        sTX(36, 38, 'Stagnan', 12.5, PAL.CYAN_ELEC, dialG, { weight: 600 });

        const spamG = sG({ transform: 'translate(105, 0)' }, ideaStageG);
        sR(-108, -54, 216, 108, '#FDEEEE', 18, spamG);
        for (let ei = 0; ei < 4; ei++) {
          const ex = -68 + ei * 24, ey = -18 + (ei % 2) * 6;
          sR(ex, ey, 44, 30, PAL.WHITE, 4, spamG);
          sPA(`M ${ex} ${ey} L ${ex + 22} ${ey + 16} L ${ex + 44} ${ey}`, 'none', spamG, { stroke: PAL.CORAL_WARN, 'stroke-width': '2.2' });
        }
        sCI(66, 0, 22, PAL.CORAL_WARN, spamG);
        sTX(66, 7, '5x ✗', 15, PAL.WHITE, spamG, { weight: 700 });

        const chartIdeaG = sG({ transform: 'translate(105, 0)', opacity: '0' }, ideaStageG);
        sR(-112, -56, 224, 112, '#EAF8F4', 18, chartIdeaG);
        sR(-112, -56, 224, 8, PAL.MINT_OK, 4, chartIdeaG);
        sR(-82, 6, 22, 28, PAL.SLATE_COOL, 4, chartIdeaG);
        sR(-50, -12, 22, 46, PAL.TEAL_BRIGHT, 4, chartIdeaG);
        sR(-18, -30, 22, 64, PAL.MINT_OK, 4, chartIdeaG);
        sCI(56, -4, 24, PAL.GOLD_ACCENT, chartIdeaG);
        sCI(56, -10, 10, PAL.WHITE, chartIdeaG);
        sR(51, 0, 10, 6, PAL.NAVY_PRIMARY, 2, chartIdeaG);
        sTX(56, 36, 'Grafik Baru ✓', 13.5, PAL.MINT_DARK, chartIdeaG, { weight: 700 });

        const sintaCallBadge = sG({ 'data-self-tf': '1', opacity: '0' }, splitRig.leftPanG);
        sR(-125, -42, 250, 84, PAL.WHITE, 42, sintaCallBadge);
        drawCharAvatarCircle(sintaCallBadge, defs, 'sinta', -74, 0, 32, '#E2F4F7', { dir: 0.15, mood: 'smile', ringCol: PAL.TEAL_PRIMARY });
        sTX(28, -4, 'Tanya Sinta', 15.5, PAL.NAVY_PRIMARY, sintaCallBadge, { weight: 700 });
        sTX(28, 20, 'Cek Jadwal ✓', 13.5, PAL.TEAL_PRIMARY, sintaCallBadge, { weight: 600 });

        // Cleanly placed above Rani's desk (ZERO desk/leg overlap!)
        const pillLeft = drawContextPill(splitRig.leftPanG, 485, 378, 'Ubah Isi & Cara', { bg: PAL.TEAL_PRIMARY, badge: 'check', size: 16 });

        // Right Panel: Live Field Cause Check — Sub-phase A (08:00 Busy Truck Yard) -> Sub-phase B (15:00 Calm Desk)!
        const fieldMorningG = sG({}, splitRig.rightHost);
        const envYard = buildWorkplaceEnv(fieldMorningG, defs, idx, 'client_warehouse', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true
        });
        const scYard = charScaleAt(828, envYard.horizonY, 172);
        const darmaYard = createNarrativeActor(envYard.hero, defs, 'darma', 1435, 828, scYard, { initDir: -0.58 });
        const hardHatHost = darmaYard.holder.querySelector('[data-char-head-box]')?.parentNode;
        if (hardHatHost) {
          sPA('M -80 -102 C -80 -160 -44 -180 0 -180 C 44 -180 80 -160 80 -102 Z', PAL.GOLD_ACCENT, hardHatHost);
          sR(-94, -106, 188, 12, PAL.AMBER_WARM, 6, hardHatHost);
          sR(-18, -182, 36, 54, '#FFE599', 6, hardHatHost);
        }
        const badge08 = drawContextPill(fieldMorningG, 1440, 184, '08:00 · Sibuk di Lapangan', { bg: PAL.CORAL_DARK, badge: 'cross', size: 16 });

        const fieldAfternoonG = sG({ display: 'none', opacity: '0' }, splitRig.rightHost);
        const envDesk = buildWorkplaceEnv(fieldAfternoonG, defs, idx, 'client_darma_office', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        drawDeskOfficeChair(envDesk.hero, 1415, 826, scYard * 0.94);
        const darmaDesk = createNarrativeActor(envDesk.hero, defs, 'darma', 1415, 828, scYard, { initDir: 0.50 });
        drawMetricDesk(envDesk.hero, 1435, 838, envDesk.horizonY, { widthCm: 126, executive: true, laptop: true, laptopOffset: 76, mug: true });
        const badge15 = drawContextPill(fieldAfternoonG, 1440, 184, '15:00 · Fokus di Meja', { bg: PAL.TEAL_PRIMARY, badge: 'check', size: 16 });
        // Cleanly placed above Pak Darma's desk (ZERO desk/leg overlap!)
        const pillCause = drawContextPill(splitRig.rightHost, 1440, 378, 'Uji Dugaan Penyebab', { bg: PAL.MINT_DARK, badge: 'check', size: 16 });

        return {
          tick(lt, t) {
            const uSplit = (lt - 7.30) / 0.70;
            const uOut   = (lt - 12.10) / 0.62;
            splitRig.updateSplit(uSplit, uOut, 'right');

            const hasIdea = lt >= 4.45;
            const callingSinta = lt >= 7.20;

            rani.update({
              t, sitAmt: 1.0, showChair: false, uBodyDir: 0.55, uHeadDir: 0.52, uGaze: 0.72,
              mood: (hasIdea || callingSinta) ? 'smile' : 'concerned',
              gesture: callingSinta ? 'phoneEar' : (hasIdea ? 'pointR' : 'chinPonder'),
              propR: callingSinta ? 'phone' : null,
              talkOpen: (callingSinta && lt < 10.2) ? (0.3 + 0.25 * Math.sin(t * 9.5)) : 0,
              nodAmt: lt > 10.5 ? 2.6 : 0
            });

            const uPivot = easeInOutCubic(clamp01((lt - 4.45) / 0.48));
            const uHideIdea = easeInOutCubic(clamp01((lt - 7.15) / 0.38));
            ideaStageG.setAttribute('opacity', (1 - uHideIdea).toFixed(3));
            spamG.setAttribute('opacity', (1 - uPivot).toFixed(3));
            spamG.setAttribute('transform', `translate(${(105 + uPivot * 45).toFixed(1)}, 0) scale(${(1 - 0.15 * uPivot).toFixed(3)})`);
            chartIdeaG.setAttribute('opacity', uPivot.toFixed(3));
            chartIdeaG.setAttribute('transform', `translate(105, ${((1 - uPivot) * 14).toFixed(1)}) scale(${lerp(0.88, 1.0, uPivot).toFixed(3)})`);

            const uCall = easeOutBackSoft(clamp01((lt - 7.45) / 0.42));
            sintaCallBadge.setAttribute('opacity', clamp01(uCall * 1.2).toFixed(3));
            sintaCallBadge.setAttribute('transform', `translate(485, 224) scale(${lerp(0.9, 1.0, clamp01(uCall)).toFixed(3)})`);
            pillLeft.show(lt, 4.65);

            if (uSplit > 0.01) {
              const u15 = (lt - 10.15) / 0.58;
              applySmoothSubActDissolve(fieldMorningG, fieldAfternoonG, u15);
              if (u15 < 0.999) {
                darmaYard.update({ t, uBodyDir: -0.58, mood: 'focused', gesture: 'pointL', propR: 'clipboard' });
                badge08.show(lt, 7.85, 9.95);
              }
              if (u15 > 0.001) {
                darmaDesk.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: 0.50, mood: 'smile', gesture: 'typeDesk', nodAmt: 2.2 });
                badge15.show(lt, 10.40);
              }
              if (uSplit > 0.85) pillCause.show(lt, 8.25);
            }
          }
        };
      }
    },

    // =========================================================================
    // 10A (201.60 - 221.07s): Pure Live Payoff & Warm Finale! (Note #19)
    //   1) 4 Medali Visual 1-per-1  2) Pak Darma Senyum & Setuju Kamis 15:00 ✓
    //   3) Jalan Maju Halus, Lambaian Sampai Jumpa! & Dering Bu Wulan
    // =========================================================================
    {
      id: '10A', file: 's10a.jpg', scene: 'SC10 · Arah Terukur & Jembatan ke Video 2',
      title: '4 Medali Visual → Pak Darma Senyum Setuju Kamis 15:00 → Sampai Jumpa!',
      setSetup: 'Studio Rani & Nadia → Live Payoff Pak Darma → Studio Sore Sampai Jumpa', size: 'Wide Two-Shot → Live Split → Medium Finale', angle: 'Eye-level 35mm',
      camMove: 'Calm Studio Medallions z1.02 → Live Payoff Split z1.00 → Warm Finale Drift z1.05→1.00', lens: '35mm',
      start: 201.60, end: 221.07, inT: 209.20, midT: 213.20, peakT: 219.60, transMode: 'opticalRackDissolve',
      sfx: [
        { t: 203.85, type: 'sub_pop',  x: 520,  label: '10A Medallion 1 Peta Pihak' },
        { t: 205.55, type: 'sub_pop',  x: 810,  label: '10A Medallion 2 Bukti Nyata' },
        { t: 207.25, type: 'sub_pop',  x: 1110, label: '10A Medallion 3 Tujuan +1' },
        { t: 208.45, type: 'check',    x: 1400, label: '10A Medallion 4 Catat Etis' },
        { t: 211.55, type: 'wipe',     x: 960, dur: 0.42, label: '10A Motivated Split-In to Pak Darma' },
        { t: 212.05, type: 'check',    x: 1440, label: '10A Pak Darma smiles & confirms Kamis 15:00' },
        { t: 216.05, type: 'card_pop', x: 775,  label: '10A Kapsul Sampai Jumpa!' },
        { t: 219.10, type: 'phone',    x: 1485, label: '10A Cliffhanger incoming call Bu Wulan' }
      ],
      camKfs: [[0, 960, 540, 1.00], [19.47, 960, 540, 1.00]],
      build(camG, defs, idx) {
        // ---------------------------------------------------------------------
        // Sub-Act 1 (lt = 0..8.9s): Rani & Nadia + 4 Visual Pillar Medallions 1-by-1!
        // ---------------------------------------------------------------------
        const act1 = sG({}, camG);
        const env1 = buildWorkplaceEnv(act1, defs, idx, 'nadia_huddle_room', {
          roomHalfW: 355, clockHour: 15.0, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const sc1 = charScaleAt(830, env1.horizonY, 166);
        drawDeskOfficeChair(env1.hero, 465, 828, sc1 * 0.94);
        const raniSend  = createNarrativeActor(env1.hero, defs, 'rani',  465,  830, sc1, { initDir: 0.55 });
        const nadiaTeam = createNarrativeActor(env1.hero, defs, 'nadia', 1465, 830, sc1, { initDir: -0.58 });
        drawMetricDesk(env1.hero, 505, 840, env1.horizonY, { widthCm: 142, laptop: true, laptopOffset: 84 });
        const medBoard = drawDiegeticWindow(env1.hero, 975, 368, 760, 330, 'PAPAN KACA · 4 LANGKAH RENCANA', {
          fixture: 'glassboard', hdrCol: PAL.NAVY_PRIMARY, accent: PAL.GOLD_ACCENT
        });

        const medSpecs = [
          { cx: -279, t0: 2.15, lbl: 'Peta Pihak',  col: PAL.NAVY_PRIMARY, kind: 'net' },
          { cx:  -93, t0: 3.85, lbl: 'Bukti Nyata', col: PAL.TEAL_PRIMARY, kind: 'bar' },
          { cx:   93, t0: 5.55, lbl: 'Tujuan +1',   col: PAL.TEAL_DARK,    kind: 'target' },
          { cx:  279, t0: 6.75, lbl: 'Catat Etis',  col: PAL.NAVY_MID,     kind: 'shield' }
        ];
        const medObjs = medSpecs.map((m) => {
          const mg = sG({ 'data-self-tf': '1', opacity: '0' }, medBoard.body);
          sR(-104, -66, 208, 132, PAL.WHITE, 22, mg);
          sR(-104, -66, 208, 10, m.col, 5, mg);
          sCI(0, -14, 30, m.col, mg);
          if (m.kind === 'net') {
            sCI(0, -20, 7, PAL.CYAN_ELEC, mg);
            sCI(-13, -4, 5.5, PAL.WHITE, mg);
            sCI( 13, -4, 5.5, PAL.WHITE, mg);
          } else if (m.kind === 'bar') {
            sR(-14, -10, 7, 12, PAL.WHITE, 2, mg);
            sR( -3, -18, 7, 20, PAL.CYAN_ELEC, 2, mg);
            sR(  8, -26, 7, 28, PAL.MINT_OK, 2, mg);
          } else if (m.kind === 'target') {
            sCI(0, -14, 17, 'none', mg, { stroke: PAL.GOLD_ACCENT, 'stroke-width': '3.5' });
            sCI(0, -14, 6.5, PAL.CYAN_ELEC, mg);
          } else {
            sPA('M 0 -30 L 16 -23 V -10 C 16 0 8 7 0 10 C -8 7 -16 0 -16 -10 V -23 Z', PAL.MINT_OK, mg);
          }
          sTX(0, 44, m.lbl, 16.5, PAL.NAVY_PRIMARY, mg, { weight: 700 });
          return { mg, ...m };
        });

        // ---------------------------------------------------------------------
        // Sub-Act 2 (lt = 8.9..13.95s): 3-Phase Animated Payoff Split — Full Rani & Nadia -> Split-In Pak Darma -> Split-Out!
        // ---------------------------------------------------------------------
        const act2 = sG({ display: 'none', opacity: '0' }, camG);
        const split10 = createFullToSplitRig(act2, defs, '10a_' + idx);
        const leftHost  = split10.leftPanG;
        const rightHost = split10.rightHost;

        const env2L = buildWorkplaceEnv(leftHost, defs, idx, 'rani_desk_office', {
          vp: { x: 480, y: 452 }, roomHalfW: 355, noDoor: true, noSign: true, clockHour: 15.08
        });
        const sc2L = charScaleAt(828, env2L.horizonY, 166);
        const raniJoy  = createNarrativeActor(env2L.hero, defs, 'rani',  365, 828, sc2L, { initDir: 0.62 });
        const nadiaJoy = createNarrativeActor(env2L.hero, defs, 'nadia', 625, 828, sc2L, { initDir: -0.62 });
        // Cleanly placed above characters (ZERO leg overlap!)
        const pillDir  = drawContextPill(leftHost, 495, 362, 'Arah Jelas ✓', { bg: PAL.TEAL_PRIMARY, size: 17 });

        const env2R = buildWorkplaceEnv(rightHost, defs, idx, 'client_darma_office', {
          vp: { x: 1440, y: 452 }, roomHalfW: 355, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const sc2D = charScaleAt(828, env2R.horizonY, 172);
        drawDeskOfficeChair(env2R.hero, 1425, 826, sc2D * 0.94);
        const darmaSmile = createNarrativeActor(env2R.hero, defs, 'darma', 1425, 828, sc2D, { initDir: -0.48 });
        drawMetricDesk(env2R.hero, 1400, 838, env2R.horizonY, { widthCm: 126, executive: true, laptop: true, laptopOffset: -76 });

        const confirmCard = sG({ 'data-self-tf': '1', opacity: '0' }, rightHost);
        sR(-142, -52, 284, 104, PAL.NAVY_PRIMARY, 20, confirmCard);
        sR(-142, -52, 284, 10, PAL.MINT_OK, 5, confirmCard);
        sCI(-88, 4, 26, PAL.MINT_OK, confirmCard);
        sPA('M -98 4 L -91 12 L -77 -5', 'none', confirmCard, { stroke: PAL.NAVY_DARKEST, 'stroke-width': '4.2', 'stroke-linecap': 'round' });
        sTX(24, -4, 'Kamis 15:00 ✓', 19, PAL.WHITE, confirmCard, { weight: 700 });
        sTX(24, 26, 'Skor 0 → +1', 15, PAL.GOLD_ACCENT, confirmCard, { weight: 700 });

        // ---------------------------------------------------------------------
        // Sub-Act 3 (lt = 13.95..19.47s): Grounded Studio Wave + Sampai Jumpa! + Bu Wulan Ring Cue!
        // ---------------------------------------------------------------------
        const act3 = sG({ display: 'none', opacity: '0' }, camG);
        const env3 = buildWorkplaceEnv(act3, defs, idx, 'nadia_huddle_room', {
          roomHalfW: 360, solidBoardWall: true, noClock: true, noDoor: true, noSign: true
        });
        const scOut = charScaleAt(830, env3.horizonY, 166);
        drawMetricDesk(env3.hero, 1345, 836, env3.horizonY, { widthCm: 132, laptop: true, laptopOffset: -66, phone: true, phoneAlert: true });

        const ringArcsG = sG({ opacity: '0' }, env3.uiG);
        sPA('M 1444 630 Q 1460 612 1476 630', 'none', ringArcsG, { stroke: PAL.CORAL_WARN, 'stroke-width': '3.5', 'stroke-linecap': 'round' });
        sPA('M 1434 620 Q 1460 594 1486 620', 'none', ringArcsG, { stroke: PAL.GOLD_ACCENT, 'stroke-width': '3.0', 'stroke-linecap': 'round' });

        const callerBadge = sG({ 'data-self-tf': '1', opacity: '0' }, env3.uiG);
        sR(-128, -42, 256, 84, PAL.WHITE, 42, callerBadge);
        drawCharAvatarCircle(callerBadge, defs, 'wulan', -76, 0, 32, '#FCEAE6', { dir: -0.15, mood: 'focused', ringCol: PAL.CORAL_WARN });
        sTX(26, -2, 'Bu Wulan', 16.5, PAL.CORAL_DARK, callerBadge, { weight: 700 });
        sTX(26, 22, 'Pengadaan', 13.5, PAL.NAVY_PRIMARY, callerBadge, { weight: 600 });

        const raniWave  = createNarrativeActor(env3.hero, defs, 'rani',  545, 830, scOut, { initDir: 0.45 });
        const nadiaWave = createNarrativeActor(env3.hero, defs, 'nadia', 995, 830, scOut * 0.99, { initDir: -0.45 });
        const byePill   = drawContextPill(env3.uiG, 770, 804, 'Sampai Jumpa!', { bg: PAL.TEAL_PRIMARY, size: 22 });
        const kinOutro  = drawKineticCalloutText(env3.uiG, defs, 770, 248, {
          text: 'Peta pihak · Bukti nyata · Tujuan jelas · Catat etis',
          accentWords: ['Peta', 'Bukti', 'Tujuan', 'Etis'],
          size: 19.5,
          tIn: 14.55,
          tOut: 17.15,
          wordStep: 0.08
        });

        return {
          tick(lt, t) {
            if (lt < 9.15) {
              const u12 = (lt - 8.45) / 0.55;
              applySmoothSubActDissolve(act1, act2, u12);
              act3.setAttribute('display', 'none'); act3.setAttribute('opacity', '0');
            } else {
              act1.setAttribute('display', 'none'); act1.setAttribute('opacity', '0');
              const u23 = (lt - 13.95) / 0.62;
              applySmoothSubActDissolve(act2, act3, u23);
            }

            applyActCam(act1, [[0, 960, 540, 1.00], [2.4, 975, 452, 1.14], [7.3, 975, 452, 1.14], [8.45, 960, 540, 1.00]], lt);
            applyActCam(act2, [[8.4, 960, 535, 1.12], [9.85, 960, 540, 1.00], [12.95, 960, 540, 1.00], [14.0, 960, 535, 1.10]], lt);
            applyActCam(act3, [[13.9, 775, 575, 1.16], [16.5, 775, 575, 1.16], [17.65, 960, 545, 1.04], [19.47, 960, 545, 1.04]], lt);

            if (lt < 9.1) {
              raniSend.update({ t, sitAmt: 1.0, showChair: false, uBodyDir: 0.55, mood: 'smile', gesture: 'typeDesk', nodAmt: 1.4 });
              const uN10 = clamp01((lt - 0.30) / 1.50);
              nadiaTeam.setPlace(lerp(1505, 1465, easeInOutCubic(uN10)), 830, sc1);
              nadiaTeam.update({ t, walkAmt: uN10 > 0.04 && uN10 < 0.94 ? Math.sin(uN10 * Math.PI) : 0, uBodyDir: -0.58, mood: 'smile', gesture: 'explain', propR: 'guideBook', nodAmt: 1.8 });
              medBoard.pop(lt, 0.30);
              if (lt > 7.9) medBoard.el.setAttribute('opacity', (1 - easeInOutCubic(clamp01((lt - 7.9) / 0.45))).toFixed(3));
              medObjs.forEach((m) => {
                const u = easeOutBackSoft(clamp01((lt - m.t0) / 0.42));
                m.mg.setAttribute('opacity', clamp01(u * 1.25).toFixed(3));
                m.mg.setAttribute('transform', `translate(${m.cx}, ${(12 + (1 - clamp01(u)) * 14).toFixed(1)}) scale(${(0.84 * lerp(0.86, 1.0, clamp01(u))).toFixed(3)})`);
              });
            }

            if (lt > 8.4 && lt < 14.6) {
              const uIn10  = (lt - 9.95) / 0.60;
              const uOut10 = (lt - 12.85) / 0.58;
              split10.updateSplit(uIn10, uOut10, 'left');

              const confirmed = lt > 10.35;
              if (uIn10 > 0.005) {
                darmaSmile.update({
                  t, sitAmt: 1.0, showChair: false, uBodyDir: -0.48,
                  mood: confirmed ? 'smile' : 'focused',
                  gesture: 'typeDesk',
                  nodAmt: confirmed ? 2.8 : 0.6
                });
                const uConf = easeOutBackSoft(clamp01((lt - 10.30) / 0.44));
                confirmCard.setAttribute('opacity', clamp01(uConf * 1.25).toFixed(3));
                confirmCard.setAttribute('transform', `translate(1440, 224) scale(${lerp(0.88, 1.0, clamp01(uConf)).toFixed(3)})`);
              }

              raniJoy.update({
                t, uBodyDir: 0.62, mood: 'proud',
                gesture: confirmed ? 'celebrate' : 'explain', nodAmt: 2.2
              });
              nadiaJoy.update({
                t, uBodyDir: -0.62, mood: 'smile',
                gesture: confirmed ? 'celebrate' : 'explain', nodAmt: 2.2
              });
              pillDir.show(lt, 8.85);
            }

            if (lt > 13.8) {
              const wR = evalEasyEaseWalk(lt, 14.0, 1.15, 545, 580, 1.0);
              const wN = evalEasyEaseWalk(lt, 14.0, 1.15, 995, 960, 1.0);
              const phoneAlerting = lt > 17.35;
              const turnR = phoneAlerting
                ? raniWave.evalStaggeredTurn(lt, 17.4, 0.55, 0.0, 0.45)
                : raniWave.evalStaggeredTurn(lt, 14.5, 0.70, 0.45, 0.0);
              const turnN = phoneAlerting
                ? nadiaWave.evalStaggeredTurn(lt, 17.4, 0.55, -0.05, 0.42)
                : nadiaWave.evalStaggeredTurn(lt, 14.5, 0.70, -0.45, -0.05);

              raniWave.setPlace(wR.x, 830, scOut, 1);
              raniWave.update({
                t, walkAmt: wR.walkAmt, phase: wR.active ? wR.phase : undefined,
                ...turnR, mood: 'smile', gesture: wR.active ? 'idle' : 'wave',
                isSpeaking: lt > 14.2 && lt < 17.1
              });
              nadiaWave.setPlace(wN.x, 830, scOut * 0.99, 1);
              nadiaWave.update({
                t, walkAmt: wN.walkAmt, phase: wN.active ? wN.phase : undefined,
                ...turnN, mood: 'proud', gesture: wN.active ? 'idle' : 'wave'
              });

              byePill.show(lt, 14.35);
              kinOutro.update(lt);

              if (phoneAlerting) {
                ringArcsG.setAttribute('opacity', (0.35 + 0.65 * Math.abs(Math.sin(t * 12.0))).toFixed(2));
                const uCal = easeOutBackSoft(clamp01((lt - 17.40) / 0.42));
                callerBadge.setAttribute('opacity', clamp01(uCal * 1.25).toFixed(3));
                callerBadge.setAttribute('transform', `translate(1365, 514) scale(${lerp(0.88, 1.0, clamp01(uCal)).toFixed(3)})`);
              } else {
                ringArcsG.setAttribute('opacity', '0');
                callerBadge.setAttribute('opacity', '0');
              }
            }
          }
        };
      }
    }
  ];

  global.TC032_INTRO_OVERLAY_SPEC = {
    line1: 'Merencanakan Interaksi dengan Pelanggan Bisnis',
    line2: '',
    tStart: 16.85,  // Fade-In 0.44s -> 17.29s (right on "Di video ini," 17.05s)
    tPop:   16.92,  // "Video" Easy-Ease Pop-Up at (960, 540)
    tSlide: 17.55,  // "Video" Easy-Ease Glide (0.64s) on "kita akan membahas"
    tLine1: 18.45,  // 1-line Bold 1:1 on "menyusun rencana interaksi yang terarah" (18.54..20.91s)
    tLine2: 18.45,
    tExit:  21.20,  // Fade-Out 0.55s...
    tEnd:   21.75   // ...100% sharp right before "siapa yang perlu dihubungi" (21.92s) — 4.90s <= 5.00s!
  };

  global.TC032_SCENES_SPEC = SHOTS;
})(window);
