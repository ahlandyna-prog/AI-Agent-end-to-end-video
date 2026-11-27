/* ============================================================================
   TC-032 LEVEL 3 · KB1 · LU1 — ANIMATION ENGINE HELPERS
   - Pure deterministic time-based helpers (zero stateful drift!)
   - Linear Spatial + easeInOutCubic Temporal camNull
   - Uniform scale(U) backOut reveals (0% skew, 0% lip-sync)
   - MEM-026 >=1550px top-down forearms, OTS blurred shoulder, 2D icons
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const {
    TC032_PALETTE: P,
    clamp01, lerp, easeInOutCubic, sanText,
    G, R, CI, EL, PA, LN, TX, TXS,
    solveTwoBoneIK, drawTopDownRakaIK, updateTopDownRakaIK
  } = T;

  function backOut(u, overshoot = 1.35) {
    const c = clamp01(u);
    const s = overshoot;
    const t = c - 1;
    return 1 + (s + 1) * t * t * t + s * t * t;
  }

  function easeOutCubic(u) {
    const c = clamp01(u);
    return 1 - Math.pow(1 - c, 3);
  }

  // Linear Spatial + easeInOutCubic Temporal Camera Keyframe Evaluator (2-3 keyframes, supports 5th param uDrone for Eye-Level <-> Bird's-Eye/Drone View)
  function evalCam(kfs, lt) {
    if (!kfs || !kfs.length) return { x: 960, y: 540, z: 1.0 };
    if (lt <= kfs[0][0]) {
      return { x: kfs[0][1], y: kfs[0][2], z: kfs[0][3], drone: kfs[0][4] };
    }
    const last = kfs[kfs.length - 1];
    if (lt >= last[0]) {
      return { x: last[1], y: last[2], z: last[3], drone: last[4] };
    }
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (lt >= a[0] && lt <= b[0]) {
        const u = easeInOutCubic((lt - a[0]) / Math.max(0.01, b[0] - a[0]));
        const drone = (a[4] !== undefined && b[4] !== undefined)
          ? lerp(a[4], b[4], u)
          : (b[4] !== undefined ? b[4] : a[4]);
        return {
          x: lerp(a[1], b[1], u),
          y: lerp(a[2], b[2], u),
          z: lerp(a[3], b[3], u),
          drone
        };
      }
    }
    return { x: last[1], y: last[2], z: last[3], drone: last[4] };
  }

  function applyMultiplaneCam(st, cam) {
    const t = Number(global.__curRenderT) || 0;

    // 1. Run all registered stage updaters (drawAppleKeynoteText, fxSteamWisps, drawDirectorClock, drawMotifMug)
    if (Array.isArray(st._updaters)) {
      for (let i = 0; i < st._updaters.length; i++) {
        st._updaters[i](t);
      }
    }

    // 2. Auto-populate rich contextual 3D foreground bokeh framing silhouettes (1.45x parallax, 0% overlap with QC assets!)
    if (st.fgBokeh && !st._fgBokehInit) {
      st._fgBokehInit = true;
      const bkG = G({ filter: 'url(#dofFar)', 'pointer-events': 'none' }, st.fgBokeh);
      if (st._setA) {
        // Set A Studio Strategi Akun: Blurred architectural glass mullion on far-left & warm task lamp halo on far-right
        R(-34, -40, 44, 1160, 'rgba(14,26,56,0.44)', 0, bkG);
        CI(18, 920, 68, 'rgba(46,179,192,0.18)', bkG);
        R(1892, -40, 42, 1160, 'rgba(14,26,56,0.46)', 0, bkG);
        CI(1915, 195, 92, 'rgba(244,185,66,0.16)', bkG);
      } else if (st._setB) {
        // Set B PT Mitra Logistik: Blurred warehouse steel girder & safety rail silhouette at far frame edges
        R(-38, -40, 52, 1160, 'rgba(14,26,56,0.52)', 0, bkG);
        R(1906, -40, 52, 1160, 'rgba(14,26,56,0.52)', 0, bkG);
        CI(1930, 520, 88, 'rgba(92,225,230,0.16)', bkG);
      } else {
        // Set C Hall Buying Center & Strategy Floor: Blurred architectural navy-teal atrium columns & cyan-gold optical bokeh at far edges (0% grass!)
        R(-44, -40, 54, 1160, 'rgba(14,26,56,0.48)', 0, bkG);
        R(1910, -40, 54, 1160, 'rgba(14,26,56,0.48)', 0, bkG);
        CI(42, 965, 68, 'rgba(46,179,192,0.18)', bkG);
        CI(1878, 965, 68, 'rgba(46,179,192,0.18)', bkG);
        CI(-25, 145, 78, 'rgba(92,225,230,0.16)', bkG);
        CI(1945, 165, 88, 'rgba(244,185,66,0.16)', bkG);
      }
    }

    const cx = cam.x - 960;
    const cy = cam.y - 540;
    const z = cam.z;
    const zFar = 1 + (z - 1) * 0.35;
    const zMid = 1 + (z - 1) * 0.65;
    const zFg  = 1 + (z - 1) * 1.45;
    if (st.bgFar)    st.bgFar.setAttribute('transform', `translate(${(960 - (960 + cx * 0.25) * zFar).toFixed(2)},${(540 - (540 + cy * 0.25) * zFar).toFixed(2)}) scale(${zFar.toFixed(4)})`);
    if (st.bgMid)    st.bgMid.setAttribute('transform', `translate(${(960 - (960 + cx * 0.55) * zMid).toFixed(2)},${(540 - (540 + cy * 0.55) * zMid).toFixed(2)}) scale(${zMid.toFixed(4)})`);
    if (st.hero)     st.hero.setAttribute('transform', `translate(${(960 - (960 + cx * 1.00) * z).toFixed(2)},${(540 - (540 + cy * 1.00) * z).toFixed(2)}) scale(${z.toFixed(4)})`);
    if (st.lighting) st.lighting.setAttribute('transform', `translate(${(960 - (960 + cx * 0.85) * zMid).toFixed(2)},${(540 - (540 + cy * 0.85) * zMid).toFixed(2)}) scale(${zMid.toFixed(4)})`);
    if (st.fgBokeh)  st.fgBokeh.setAttribute('transform', `translate(${(960 - (960 + cx * 1.45) * zFg).toFixed(2)},${(540 - (540 + cy * 1.45) * zFg).toFixed(2)}) scale(${zFg.toFixed(4)})`);

    // 3. Set A Micro-Physics & Active Nadia Secondary Business
    if (st._setA) {
      const sa = st._setA;
      if (sa.plantG) {
        const sway = Math.sin(t * 1.65) * 1.8;
        sa.plantG.setAttribute('transform', `translate(435,692) rotate(${sway.toFixed(2)}) scale(0.92)`);
      }
      if (sa.lampCone) {
        sa.lampCone.setAttribute('opacity', (0.64 + 0.12 * Math.sin(t * 2.2)).toFixed(2));
      }
    }
    if (st.setANadia) {
      // Nadia in her glass office actively reviews monitor, points at chart, and types (2.5D gaze + arm gesture)
      const nBeat = Math.sin(t * 1.4);
      animateCharBreath(st.setANadia, t, 0.85, {
        gazeX: -0.55 + nBeat * 0.35,
        gazeY: nBeat > 0.2 ? -0.25 : 0.20,
        armLRot: nBeat > 0.3 ? -34 : -12,
        foreLRot: nBeat > 0.3 ? 48 : 70
      });
    }

    // 4. Set B (PT Mitra Logistik 2-Floor Cutaway) Active Secondary Business & Micro-Physics
    if (st._setB) {
      const sb = st._setB;
      // Pak Darma (Lantai 2 Kiri): reviews operations monitor & periodically points at wall KPI indicator board!
      if (sb.darmaChar) {
        const dPoint = Math.sin(t * 1.55) > 0.15 ? 1 : 0;
        const dSmooth = 0.5 + 0.5 * Math.sin(t * 1.55);
        animateCharBreath(sb.darmaChar, t, 0.2, {
          gazeX: lerp(-0.45, -0.95, dSmooth),
          gazeY: lerp(0.18, -0.35, dSmooth),
          browMode: dPoint ? 'focus' : 'ponder',
          armLRot: lerp(-12, -56, dSmooth),
          foreLRot: lerp(70, 28, dSmooth)
        });
      }
      if (sb.darmaKpi1) {
        const h1 = 28 + Math.sin(t * 2.4) * 7;
        sb.darmaKpi1.setAttribute('y', (252 - h1).toFixed(1));
        sb.darmaKpi1.setAttribute('height', h1.toFixed(1));
      }
      if (sb.darmaKpi2) {
        const h2 = 30 + Math.cos(t * 2.1) * 6;
        sb.darmaKpi2.setAttribute('y', (252 - h2).toFixed(1));
        sb.darmaKpi2.setAttribute('height', h2.toFixed(1));
      }
      if (sb.darmaMonBar) {
        sb.darmaMonBar.setAttribute('width', (38 + Math.sin(t * 3.0) * 12).toFixed(1));
      }
      // Admin Staff (Lantai 2 Tengah): active typing & monitor scan
      if (sb.adminChar) {
        animateCharBreath(sb.adminChar, t, 1.1, {
          gazeX: 0.55 + Math.sin(t * 2.3) * 0.25,
          gazeY: 0.15
        });
      }
      // Bu Wulan (Lantai 2 Kanan): compares procurement contract sheets on desk while talking on phone
      if (sb.wulanChar) {
        const wFlip = 0.5 + 0.5 * Math.sin(t * 2.2 + 0.8);
        animateCharBreath(sb.wulanChar, t, 2.0, {
          gazeX: lerp(-0.75, -0.30, wFlip),
          gazeY: lerp(0.35, -0.10, wFlip),
          armLRot: lerp(14, 34, wFlip),
          foreLRot: lerp(-12, 22, wFlip)
        });
        if (sb.wulanDocG) {
          sb.wulanDocG.setAttribute('transform', `translate(${(1414 + (wFlip - 0.5) * 6).toFixed(1)}, ${(378 - wFlip * 3).toFixed(1)}) rotate(${((wFlip - 0.5) * 8).toFixed(1)})`);
        }
      }
      // Mas Joko (Lantai 1 Gudang): lifts scanner/clipboard toward logistics package with cyan laser scan beam!
      if (sb.jokoChar) {
        const jScan = 0.5 + 0.5 * Math.sin(t * 2.0 + 0.4);
        animateCharBreath(sb.jokoChar, t, 2.9, {
          gazeX: lerp(-0.85, -0.45, jScan),
          gazeY: lerp(0.28, -0.15, jScan),
          armRRot: lerp(-22, -52, jScan),
          foreRRot: lerp(-24, -44, jScan)
        });
        if (sb.jokoScanBeam) {
          const beamOp = jScan > 0.35 ? (0.20 + 0.32 * Math.sin(t * 14)) : 0.04;
          sb.jokoScanBeam.setAttribute('opacity', Math.max(0, beamOp).toFixed(2));
        }
      }
      if (sb.jokoLed1) sb.jokoLed1.setAttribute('opacity', Math.sin(t * 6.5) > 0 ? '1' : '0.25');
      if (sb.jokoLed2) sb.jokoLed2.setAttribute('opacity', Math.cos(t * 5.0) > 0 ? '1' : '0.25');
      if (sb.forkliftG) {
        const fkX = 920 + Math.sin(t * 1.15) * 24;
        sb.forkliftG.setAttribute('transform', `translate(${fkX.toFixed(1)}, 812)`);
      }
    }

    // 5. Set C (Kebun Hubungan) Micro-Physics & Continuous Eye-Level <-> Bird's-Eye/Drone Camera Pitch
    if (st._setC) {
      const sc = st._setC;
      if (cam && cam.drone !== undefined && typeof sc.setCameraPitch === 'function') {
        sc.setCameraPitch(cam.drone);
      }
      if (sc.waterwheelG && sc.waterwheelPos) {
        sc.waterwheelG.setAttribute(
          'transform',
          `translate(${sc.waterwheelPos[0].toFixed(1)},${sc.waterwheelPos[1].toFixed(1)}) rotate(${(t * 46).toFixed(1)})`
        );
      }
      if (sc.wadukRip1 && sc.wMid) {
        const c1 = (t * 0.55) % 1;
        sc.wadukRip1.setAttribute('rx', (12 + c1 * 28).toFixed(1));
        sc.wadukRip1.setAttribute('ry', (4.5 + c1 * 10.5).toFixed(1));
        sc.wadukRip1.setAttribute('opacity', ((1 - c1) * 0.78).toFixed(2));
      }
      if (sc.wadukRip2 && sc.wMid) {
        const c2 = (t * 0.55 + 0.5) % 1;
        sc.wadukRip2.setAttribute('rx', (12 + c2 * 28).toFixed(1));
        sc.wadukRip2.setAttribute('ry', (4.5 + c2 * 10.5).toFixed(1));
        sc.wadukRip2.setAttribute('opacity', ((1 - c2) * 0.72).toFixed(2));
      }
      if (Array.isArray(sc.canalFlows)) {
        const flowOff = (-t * 28).toFixed(1);
        for (let i = 0; i < sc.canalFlows.length; i++) {
          sc.canalFlows[i].setAttribute('stroke-dashoffset', flowOff);
        }
      }
      if (Array.isArray(sc.plotPlants)) {
        for (let i = 0; i < sc.plotPlants.length; i++) {
          const pl = sc.plotPlants[i];
          const bend = Math.sin(t * 2.4 + pl.ph) * 2.8;
          pl.el.setAttribute('transform', `translate(${pl.cx.toFixed(1)},${pl.cy.toFixed(1)}) rotate(${bend.toFixed(2)}) scale(${pl.sc})`);
        }
      }
      if (Array.isArray(sc.spores)) {
        for (let i = 0; i < sc.spores.length; i++) {
          const sp = sc.spores[i];
          const dx = Math.sin(t * 1.3 + sp.ph) * 14;
          const dy = -((t * 16 + i * 24) % 120);
          const op = Math.sin((((t * 16 + i * 24) % 120) / 120) * Math.PI) * 0.58;
          sp.el.setAttribute('cx', (sp.bx + dx).toFixed(1));
          sp.el.setAttribute('cy', (sp.by + dy).toFixed(1));
          sp.el.setAttribute('opacity', op.toFixed(2));
        }
      }
      if (sc.setCNadia) {
        const nWave = Math.sin(t * 1.9);
        animateCharBreath(sc.setCNadia, t, 0.7, {
          gazeX: -0.65 + nWave * 0.25,
          gazeY: -0.15,
          armLRot: 62 + nWave * 10,
          foreLRot: 18 + nWave * 8
        });
      }
      if (sc.setCRaka) {
        animateCharBreath(sc.setCRaka, t, 1.6, {
          gazeX: -0.55 + Math.sin(t * 1.5) * 0.45,
          gazeY: 0.15 + Math.cos(t * 1.8) * 0.20
        });
      }
    }
  }

  function animateUnmanagedStageWbw() {
    // Clean no-op: In-scene labels reveal as whole units via popEl/fadeEl (TC002_L3_KB3_LU3 standard)
  }

  // Uniform scale(U) + smooth In AND Out animation (100% skew-free, whole-unit reveal like TC002_L3_KB3_LU3!)
  function popEl(el, baseX, baseY, t, t0, opts = {}) {
    if (!el) return;
    const dur = opts.dur || 0.42;
    const dy = opts.dy !== undefined ? opts.dy : 18;
    const dx = opts.dx !== undefined ? opts.dx : 0;
    const baseSc = opts.scale || 1.0;
    const actSh = global.__activeShot;
    const autoExitT = (!opts.noAutoExit && actSh && t >= actSh.start && (actSh.end - t0) > 1.05)
      ? (actSh.end - 0.32)
      : null;
    const tExit = opts.tExit !== undefined ? opts.tExit : autoExitT;

    if (t < t0) {
      el.setAttribute('opacity', '0');
      el.setAttribute('transform', `translate(${baseX},${baseY}) scale(0.01)`);
      return;
    }
    if (tExit !== null && t > tExit + 0.34) {
      el.setAttribute('opacity', '0');
      return;
    }
    const dt = t - t0;
    const uIn = clamp01(dt / dur);
    const eIn = backOut(uIn, opts.overshoot !== undefined ? opts.overshoot : 1.35);
    const opIn = easeOutCubic(clamp01(dt / (dur * 0.65)));
    const uOut = tExit !== null ? easeInOutCubic(clamp01((t - tExit) / 0.30)) : 0;

    const U = baseSc * lerp(0.84, 1.00, eIn) * lerp(1.00, 0.90, uOut);
    const curX = baseX + dx * (1 - easeOutCubic(uIn));
    const curY = baseY + dy * (1 - easeOutCubic(uIn)) - uOut * 12;
    const op = opIn * (1 - uOut);

    el.setAttribute('opacity', op.toFixed(3));
    if (uIn >= 1 && uOut === 0 && Math.abs(baseSc - 1) < 0.001) {
      el.setAttribute('transform', `translate(${baseX.toFixed(1)},${baseY.toFixed(1)})`);
    } else {
      el.setAttribute('transform', `translate(${curX.toFixed(1)},${curY.toFixed(1)}) scale(${Math.max(0.01, U).toFixed(4)})`);
    }
  }

  function fadeEl(el, t, t0, dur = 0.40, tExit = undefined) {
    if (!el) return;
    if (t < t0) {
      el.setAttribute('opacity', '0');
      return;
    }
    const actSh = global.__activeShot;
    const effExit = tExit !== undefined
      ? tExit
      : ((actSh && t >= actSh.start && (actSh.end - t0) > 1.05) ? (actSh.end - 0.32) : null);
    const opIn = easeInOutCubic(clamp01((t - t0) / dur));
    const opOut = effExit !== null ? (1 - easeInOutCubic(clamp01((t - effExit) / 0.30))) : 1;
    el.setAttribute('opacity', (opIn * opOut).toFixed(3));
  }

  function drawStrokeProg(el, totalLen, t, t0, dur = 0.65) {
    if (!el) return;
    const u = easeInOutCubic(clamp01((t - t0) / dur));
    el.setAttribute('stroke-dasharray', `${(totalLen * u).toFixed(1)} ${(totalLen + 40).toFixed(1)}`);
    el.setAttribute('opacity', u > 0.01 ? '1' : '0');
  }

  // Smooth LU2/LU3 Pose-to-Pose Easy-Ease Acting + True 2.5D Head Turnaround (gazeX, gazeY, Brow Deformation, Eyelid Blink)
  function evalEasyCycle(t, period = 2.4, ph = 0) {
    const raw = ((t + ph) % period + period) % period;
    const half = period * 0.5;
    if (raw < half) return -1 + 2 * easeInOutCubic(raw / half);
    return 1 - 2 * easeInOutCubic((raw - half) / half);
  }

  function animateCharBreath(ch, t, ph = 0, opts = {}) {
    if (!ch || !ch.parts) return;
    const p = ch.parts;

    // 1. Natural 2-Stage Eyelid Blink (150ms blink every 3.15s, offset by ph)
    const blinkPeriod = 3.15;
    const bPhase = ((t + ph * 0.91 + 0.75) % blinkPeriod + blinkPeriod) % blinkPeriod;
    let halfOp = 0, fullOp = 0;
    if (bPhase < 0.045) {
      halfOp = 1;
    } else if (bPhase < 0.105) {
      fullOp = 1;
    } else if (bPhase < 0.150) {
      halfOp = 1;
    }
    if (p.lidHalfG) p.lidHalfG.setAttribute('opacity', String(halfOp));
    if (p.lidFullG) p.lidFullG.setAttribute('opacity', String(fullOp));

    // 2. Continuous 30/60fps Smooth Biomechanical Acting Cadence (MEM-046: ZERO 15fps stepped on-twos!)
    //    + Successive Motion Hierarchy (Eye Saccade +0.08s -> Head 0.00s -> Shoulder -0.06s -> Elbow/Hand -0.14s -> Hair Secondary Lag -0.10s)
    const tAct = t;
    const br = evalEasyCycle(tAct, 2.70, ph);
    const saccadeCycle = evalEasyCycle(tAct + 0.08, 3.80, ph * 0.7);
    const gest = evalEasyCycle(tAct - 0.06, 2.20, ph + 0.45);
    const elbowLag = evalEasyCycle(tAct - 0.14, 2.20, ph - 0.18);
    const hairLag = evalEasyCycle(tAct - 0.10, 3.10, ph + 0.80);
    const nod = evalEasyCycle(tAct, 3.10, ph + 0.90);
    const gazeX = opts.gazeX !== undefined
      ? opts.gazeX
      : (opts.gaze !== undefined ? opts.gaze : saccadeCycle * 0.78);
    const gazeY = opts.gazeY !== undefined
      ? opts.gazeY
      : (nod * 0.45);
    // Eye saccade leads head turn slightly for lifelike organic acting
    const eyeLeadX = clamp01(Math.abs(gazeX) + 0.08) * Math.sign(gazeX || 1);

    // 3. Torso breathing + optional multi-phase bend/lean + Bird's-Eye / Drone perspective 2.5D parallax (100% uniform scale(U), 0% non-uniform scaleY!)
    const uDrone = clamp01(opts.uDrone !== undefined ? opts.uDrone : (p.uDrone || 0));
    p.uDrone = uDrone;
    if (p.rootEl && p.rootEl !== ch.place && opts.crouchThigh === undefined && opts.hipDropY === undefined) {
      const uSc = 1 - 0.03 * uDrone;
      p.rootEl.setAttribute('transform', uDrone > 0.005 ? `scale(${uSc.toFixed(4)})` : 'translate(0,0)');
    }
    const dropY = opts.hipDropY || 0;
    const baseTorsoRot = opts.torsoRot !== undefined ? opts.torsoRot : (gest * 1.25);
    const extraTorsoDy = (opts.torsoDy || 0) + dropY + lerp(0, 8, uDrone);
    const brTorso = opts.lockRightArm ? 0 : (br * 2.2);
    if (p.torso) {
      p.torso.setAttribute('transform', `translate(0,${(p.torsoY + extraTorsoDy - brTorso).toFixed(2)}) rotate(${baseTorsoRot.toFixed(2)})`);
    }
    if (p.shadowEl) {
      p.shadowEl.setAttribute('rx', lerp(72, 78, uDrone).toFixed(1));
      p.shadowEl.setAttribute('ry', lerp(13, 20, uDrone).toFixed(1));
      p.shadowEl.setAttribute('cy', lerp(6, 4, uDrone).toFixed(1));
    }
    if (p.legsWrapG) {
      p.legsWrapG.removeAttribute('transform');
    }

    // 4. Head nod/tilt + True 2.5D Parallax Turnaround (hairBack <-> face <-> features <-> hairFront) + Drone Crown & Brow Deformation
    const headRot = opts.headRot !== undefined ? opts.headRot : (nod * 2.8 + gazeX * 1.8);
    if (p.headG) {
      const baseHeadY = (p.isSide ? -142 : -144) + lerp(0, 7, uDrone);
      p.headG.setAttribute('transform', `translate(0,${(baseHeadY - br * 0.7).toFixed(2)}) rotate(${headRot.toFixed(2)})`);
    }
    if (!p.isSide && p.htg) {
      const baseTurnX = (p.baseGDir || 0) * 8.5;
      const gx = baseTurnX + gazeX * 3.8;
      const gy = gazeY * 2.4;
      p.htg.setAttribute('transform', `translate(${gx.toFixed(2)},${gy.toFixed(2)})`);

      // Seamless 2.5D Parallax across the 4 depth planes of the head + 2-Frame Secondary Hair Lag + Bird's-Eye / Drone downward feature tilt (0% non-uniform scaleY!)
      if (p.hairBackShiftG) {
        p.hairBackShiftG.setAttribute('transform', `translate(${(-1.2 * gazeX - hairLag * 0.9).toFixed(2)},${(-0.8 * gazeY - 2.5 * uDrone).toFixed(2)})`);
      }
      if (p.faceShiftG) {
        p.faceShiftG.setAttribute('transform', `translate(${(1.2 * gazeX).toFixed(2)},${(0.8 * gazeY + 2.0 * uDrone).toFixed(2)})`);
      }
      if (p.featuresShiftG) {
        p.featuresShiftG.setAttribute('transform', `translate(${(6.8 * gazeX).toFixed(2)},${(3.8 * gazeY + 3.5 * uDrone).toFixed(2)})`);
      }
      if (p.hairFrontShiftG) {
        p.hairFrontShiftG.setAttribute('transform', `translate(${(2.2 * gazeX + hairLag * 1.1).toFixed(2)},${(1.4 * gazeY).toFixed(2)})`);
      }
      if (p.droneCrownG) {
        p.droneCrownG.setAttribute('opacity', (uDrone * 0.88).toFixed(2));
        p.droneCrownG.setAttribute('transform', `translate(0,${(-4 + uDrone * 4).toFixed(1)})`);
      }
      // Eye pupil gaze tracking (saccade-led) & subtle 2.5D eye foreshortening
      if (p.pupilL && p.pupilR && p.exL !== undefined && p.exR !== undefined && p.ecy !== undefined) {
        const basePupX = (p.baseGDir || 0) >= 0 ? 1.8 : -1.5;
        const pDx = basePupX + eyeLeadX * 2.95;
        const pDy = -4.0 + gazeY * 2.25;
        p.pupilL.setAttribute('cx', (p.exL + pDx).toFixed(2));
        p.pupilL.setAttribute('cy', (p.ecy + pDy).toFixed(2));
        p.pupilR.setAttribute('cx', (p.exR + pDx).toFixed(2));
        p.pupilR.setAttribute('cy', (p.ecy + pDy).toFixed(2));
      }
      if (p.eyeLEl && p.eyeREl) {
        const rxL = Math.max(4.8, 7.2 + ((p.baseGDir || 0) + gazeX * 0.65) * 0.85);
        const rxR = Math.max(4.8, 7.2 - ((p.baseGDir || 0) + gazeX * 0.65) * 0.85);
        p.eyeLEl.setAttribute('rx', rxL.toFixed(2));
        p.eyeREl.setAttribute('rx', rxR.toFixed(2));
      }
    }

    // Dynamic Expressive Asymmetric Brow & Mouth Deformation (question / ponder / focus / worried / happy — Law #18 Facial Performance Asymmetry & Zero Default Smile!)
    const effMood = opts.browMode || (p.initMood === 'worried' ? 'worried' : 'happy');
    if (p.browsWrapG) {
      const browLift = opts.browLift !== undefined ? opts.browLift : (-Math.max(0, gest) * 2.6 + gazeY * 1.8);
      p.browsWrapG.setAttribute('transform', `translate(0,${browLift.toFixed(2)})`);
      if (p.browLG && p.browRG) {
        let lRot = 0, rRot = 0, lDy = 0, rDy = 0;
        if (effMood === 'question') {
          lRot = -7.6; rRot = -2.4; lDy = -3.2; rDy = 1.6;
        } else if (effMood === 'ponder' || effMood === 'worried') {
          lRot = 6.2; rRot = -4.2; lDy = 1.8; rDy = -1.6;
        } else if (effMood === 'focus') {
          lRot = 6.8; rRot = -5.0; lDy = 2.1; rDy = 1.1;
        } else {
          lRot = -gest * 2.4 - 0.9; rRot = gest * 1.8 + 0.5; lDy = -0.7; rDy = 0.4;
        }
        p.browLG.setAttribute('transform', `translate(0,${lDy.toFixed(2)}) rotate(${lRot.toFixed(2)} ${p.exL || -20} ${(p.ecy || -53) - 18})`);
        p.browRG.setAttribute('transform', `translate(0,${rDy.toFixed(2)}) rotate(${rRot.toFixed(2)} ${p.exR || 20} ${(p.ecy || -53) - 18})`);
      }
    }
    if (p.mouthEl && !p.hasMustache) {
      const mx = p.mouthX || 0;
      let mw = 14.5, cy = -25.5, curveY = 4.6, rTilt = -0.6;
      if (effMood === 'worried' || effMood === 'ponder') {
        // Zero default smile during problem/concern beats (Law #18): asymmetrical contemplative/worried mouth
        mw = 12.2; cy = -23.2; curveY = -3.2; rTilt = 0.8;
      } else if (effMood === 'question') {
        mw = 11.4; cy = -23.6; curveY = -1.8; rTilt = -0.9;
      } else if (effMood === 'focus') {
        mw = 13.0; cy = -24.4; curveY = 0.9; rTilt = -0.5;
      }
      const hw = mw * 0.5;
      const ly = cy - rTilt * 0.5, ry = cy + rTilt * 0.5;
      p.mouthEl.setAttribute(
        'd',
        `M ${(mx - hw).toFixed(1)} ${ly.toFixed(1)} ` +
        `Q ${mx.toFixed(1)} ${(cy + curveY).toFixed(1)} ${(mx + hw).toFixed(1)} ${ry.toFixed(1)} ` +
        `C ${(mx + hw + 1.5).toFixed(1)} ${(ry + 1.8).toFixed(1)} ${(mx + hw - 0.5).toFixed(1)} ${(ry + 3.2).toFixed(1)} ${(mx + hw - 2).toFixed(1)} ${(ry + 2.8).toFixed(1)} ` +
        `Q ${mx.toFixed(1)} ${(cy + curveY + 2.8).toFixed(1)} ${(mx - hw + 2).toFixed(1)} ${(ly + 2.8).toFixed(1)} ` +
        `C ${(mx - hw + 0.5).toFixed(1)} ${(ly + 3.2).toFixed(1)} ${(mx - hw - 1.5).toFixed(1)} ${(ly + 1.8).toFixed(1)} ${(mx - hw).toFixed(1)} ${ly.toFixed(1)} Z`
      );
    }

    // Planted-Foot Crouch / Kneel Kinematics (0.0px vertical foot slip, hips stay 100% connected to jacket hem!)
    if ((opts.crouchThigh !== undefined || opts.hipDropY !== undefined) && p.rootEl) {
      const uSc = 1 - 0.04 * uDrone;
      p.rootEl.setAttribute('transform', uDrone > 0.005 ? `scale(${uSc.toFixed(4)})` : 'translate(0,0)');
      const cTh = opts.crouchThigh || 0;
      const cSh = opts.crouchShin !== undefined ? opts.crouchShin : (-cTh * 1.9);
      const hipY = -192 + dropY;
      if (!p.isSide && p.legL && p.legR) {
        p.legL.tg.setAttribute('transform', `translate(${p.legL.sx},${hipY.toFixed(1)}) rotate(${cTh.toFixed(1)})`);
        if (p.legL.sg) p.legL.sg.setAttribute('transform', `translate(0,86) rotate(${cSh.toFixed(1)})`);
        p.legR.tg.setAttribute('transform', `translate(${p.legR.sx},${hipY.toFixed(1)}) rotate(${(cTh * 0.85).toFixed(1)})`);
        if (p.legR.sg) p.legR.sg.setAttribute('transform', `translate(0,86) rotate(${(cSh * 0.85).toFixed(1)})`);
      }
    }

    // 5. Overlapping 2-Bone Shoulder (ag, L1=54) & Phase-Lagged Elbow (fg, L2=48) Articulation (+ multi-phase acting overrides)
    if (!p.isSide) {
      if (p.armL && p.armL.ag && p.armL.fg && p.armL.poseCfg) {
        const bA = opts.armLRot !== undefined ? opts.armLRot : (p.armL.poseCfg.armR || 0);
        const bF = opts.foreLRot !== undefined ? opts.foreLRot : (p.armL.poseCfg.foreR || 0);
        p.armL.ag.setAttribute('transform', `translate(${p.armL.sx},-126) rotate(${(bA + gest * 5.8).toFixed(2)})`);
        p.armL.fg.setAttribute('transform', `translate(0,54) rotate(${(bF + elbowLag * 8.6).toFixed(2)})`);
      }
      if (p.armR && p.armR.ag && p.armR.fg && p.armR.poseCfg) {
        const bA = opts.armRRot !== undefined ? opts.armRRot : (p.armR.poseCfg.armR || 0);
        const bF = opts.foreRRot !== undefined ? opts.foreRRot : (p.armR.poseCfg.foreR || 0);
        const rGest = opts.lockRightArm ? 0 : (gest * 6.6);
        const rElbow = opts.lockRightArm ? 0 : (elbowLag * 9.8);
        p.armR.ag.setAttribute('transform', `translate(${p.armR.sx},-126) rotate(${(bA - rGest).toFixed(2)})`);
        p.armR.fg.setAttribute('transform', `translate(0,54) rotate(${(bF - rElbow).toFixed(2)})`);
      }
    } else if (p.nearArm && p.nearArm.ag && p.nearArm.fg) {
      const bA = opts.nearArmRot !== undefined ? opts.nearArmRot : (p.nearArm.baseAR || 0);
      const bF = opts.nearForeRot !== undefined ? opts.nearForeRot : (p.nearArm.baseFR || -6);
      p.nearArm.ag.setAttribute('transform', `translate(${p.nearArm.shX},${p.nearArm.shY}) rotate(${(bA + gest * 6.8).toFixed(2)})`);
      p.nearArm.fg.setAttribute('transform', `translate(0,52) rotate(${(bF + elbowLag * 10.2).toFixed(2)})`);
      if (p.farArm && p.farArm.ag && p.farArm.fg) {
        const fA = p.farArm.baseAR || 0;
        const fF = p.farArm.baseFR || -4;
        p.farArm.ag.setAttribute('transform', `translate(${p.farArm.shX},${p.farArm.shY}) rotate(${(fA - gest * 4.5).toFixed(2)})`);
        p.farArm.fg.setAttribute('transform', `translate(0,52) rotate(${(fF - elbowLag * 6.5).toFixed(2)})`);
      }
    }
  }

  // 8-Keyframe 4-Pose Contrapposto Walk Cycle Table (HPL Canon TC-002 Character_Sheet_05_SideView_CutOut_Rigging_WalkCycle.jpg)
  // 1. Contact -> 2. Down / Recoil -> 3. Passing -> 4. Up / High Point (and opposite-leg half)
  const WALK_4POSE_KEYS = [
    { u: 0.000, nTh: -24, nSh:  6, nFt:  14, fTh:  22, fSh: 18, fFt: -12, nAr:  24, nFo: -16, fAr: -22, fFo:  -8, tLean: 2.2 }, // 1. Contact (Near Forward)
    { u: 0.125, nTh: -16, nSh: 22, nFt:   3, fTh:  26, fSh: 34, fFt: -20, nAr:  17, nFo: -24, fAr: -16, fFo: -12, tLean: 3.1 }, // 2. Down / Recoil
    { u: 0.250, nTh:  -2, nSh:  8, nFt:   0, fTh:  -6, fSh: 52, fFt:  18, nAr:   0, nFo: -14, fAr:   2, fFo: -16, tLean: 2.0 }, // 3. Passing
    { u: 0.375, nTh:  12, nSh:  4, nFt:  -9, fTh: -24, fSh: 24, fFt:   8, nAr: -18, nFo: -10, fAr:  18, fFo: -22, tLean: 1.5 }, // 4. Up / High Point
    { u: 0.500, nTh:  22, nSh: 18, nFt: -12, fTh: -24, fSh:  6, fFt:  14, nAr: -22, nFo:  -8, fAr:  24, fFo: -16, tLean: 2.2 }, // 5. Contact (Far Forward)
    { u: 0.625, nTh:  26, nSh: 34, nFt: -20, fTh: -16, fSh: 22, fFt:   3, nAr: -16, nFo: -12, fAr:  17, fFo: -24, tLean: 3.1 }, // 6. Down / Recoil
    { u: 0.750, nTh:  -6, nSh: 52, nFt:  18, fTh:  -2, fSh:  8, fFt:   0, nAr:   2, fFo: -16, fAr:   0, fFo: -14, tLean: 2.0 }, // 7. Passing
    { u: 0.875, nTh: -24, nSh: 24, nFt:   8, fTh:  12, fSh:  4, fFt:  -9, nAr:  18, fFo: -22, fAr: -18, fFo: -10, tLean: 1.5 }, // 8. Up / High Point
    { u: 1.000, nTh: -24, nSh:  6, nFt:  14, fTh:  22, fSh: 18, fFt: -12, nAr:  24, nFo: -16, fAr: -22, fFo:  -8, tLean: 2.2 }
  ];

  function evalWalk4PoseKey(cycU) {
    const u = ((cycU % 1) + 1) % 1;
    let k0 = WALK_4POSE_KEYS[0], k1 = WALK_4POSE_KEYS[1];
    for (let i = 0; i < WALK_4POSE_KEYS.length - 1; i++) {
      if (u >= WALK_4POSE_KEYS[i].u && u <= WALK_4POSE_KEYS[i + 1].u) {
        k0 = WALK_4POSE_KEYS[i];
        k1 = WALK_4POSE_KEYS[i + 1];
        break;
      }
    }
    const span = Math.max(1e-6, k1.u - k0.u);
    const s = easeInOutCubic((u - k0.u) / span);
    return {
      nTh: lerp(k0.nTh, k1.nTh, s), nSh: lerp(k0.nSh, k1.nSh, s), nFt: lerp(k0.nFt, k1.nFt, s),
      fTh: lerp(k0.fTh, k1.fTh, s), fSh: lerp(k0.fSh, k1.fSh, s), fFt: lerp(k0.fFt, k1.fFt, s),
      nAr: lerp(k0.nAr, k1.nAr, s), nFo: lerp(k0.nFo, k1.nFo, s),
      fAr: lerp(k0.fAr, k1.fAr, s), fFo: lerp(k0.fFo, k1.fFo, s),
      tLean: lerp(k0.tLean, k1.tLean, s)
    };
  }

  function shoeLowestY2Bone(thDeg, shDeg, ftDeg, L1 = 92, L2 = 88) {
    const d2r = Math.PI / 180;
    const a1 = thDeg * d2r;
    const a2 = (thDeg + shDeg) * d2r;
    const a3 = (thDeg + shDeg + ftDeg) * d2r;
    const ankleY = -192 + L1 * Math.cos(a1) + L2 * Math.cos(a2);
    const c = Math.cos(a3), s = Math.sin(a3);
    const heelY = ankleY + (-24 * s + 11.5 * c);
    const toeY  = ankleY + ( 35 * s + 11.5 * c);
    const midY  = ankleY + (  6 * s + 12.0 * c);
    return Math.max(heelY, toeY, midY);
  }

  function animateCharWalk(ch, t, x0, x1, floorY, tStart, dur, ph = 0, actOpts = {}) {
    if (!ch || !ch.parts) return;
    const p = ch.parts;
    const sc = p.effSc;
    const dir = p.dir || 1;
    const safeDur = Math.max(0.05, dur);
    const dt = t - tStart;
    const rem = (tStart + safeDur) - t;
    const ramp = Math.min(0.34, safeDur * 0.25);
    const walkEnv = (t > tStart && t < tStart + safeDur)
      ? easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01(rem / ramp))
      : 0;
    const u = easeInOutCubic(clamp01(dt / safeDur));
    const curX = lerp(x0, x1, u);

    // Distance-coupled gait cycle so foot travel matches floor displacement (0.0px foot slip!)
    const stridePx = Math.max(24, 148 * sc);
    const distPx = Math.abs(curX - x0);
    const cycU = (distPx / stridePx) + ph * 0.16;
    const k = evalWalk4PoseKey(cycU);

    const dropY = actOpts.hipDropY || 0;
    const crouchTh = actOpts.crouchThigh || 0;
    const crouchSh = actOpts.crouchShin !== undefined ? actOpts.crouchShin : (-crouchTh * 1.9);

    const nTh = k.nTh * walkEnv + crouchTh;
    const nSh = k.nSh * walkEnv + crouchSh;
    const nFt = k.nFt * walkEnv;
    const fTh = k.fTh * walkEnv + crouchTh * 0.85;
    const fSh = k.fSh * walkEnv + crouchSh * 0.85;
    const fFt = k.fFt * walkEnv;

    const L1 = p.isSide ? 92 : 86;
    const L2 = p.isSide ? 88 : 84;
    const lowN = shoeLowestY2Bone(nTh, nSh, nFt, L1, L2);
    const lowF = shoeLowestY2Bone(fTh, fSh, fFt, L1, L2);
    const groundClampY = -Math.max(lowN, lowF) * walkEnv;
    const hipY = -192 + dropY + groundClampY;

    const targetEl = ch.place || p.rootEl;
    targetEl.setAttribute('transform', `translate(${curX.toFixed(1)},${floorY.toFixed(1)}) scale(${(sc * (p.isSide ? dir : 1)).toFixed(4)},${sc.toFixed(4)})`);
    animateCharBreath(ch, t, ph, Object.assign({}, actOpts, {
      torsoDy: (actOpts.torsoDy || 0) + groundClampY,
      torsoRot: (actOpts.torsoRot !== undefined ? actOpts.torsoRot : 0) + k.tLean * walkEnv
    }));

    if (p.isSide && p.legA && p.legB) {
      p.legA.tg.setAttribute('transform', `translate(${p.legA.hipX},${hipY.toFixed(1)}) rotate(${nTh.toFixed(1)})`);
      p.legA.sg.setAttribute('transform', `translate(0,92) rotate(${nSh.toFixed(1)})`);
      if (p.legA.fg) p.legA.fg.setAttribute('transform', `translate(0,88) rotate(${nFt.toFixed(1)})`);

      p.legB.tg.setAttribute('transform', `translate(${p.legB.hipX},${hipY.toFixed(1)}) rotate(${fTh.toFixed(1)})`);
      p.legB.sg.setAttribute('transform', `translate(0,92) rotate(${fSh.toFixed(1)})`);
      if (p.legB.fg) p.legB.fg.setAttribute('transform', `translate(0,88) rotate(${fFt.toFixed(1)})`);

      if (p.nearArm && p.farArm && walkEnv > 0.01) {
        const nAg = p.nearArm.ag || p.nearArm;
        const fAg = p.farArm.ag || p.farArm;
        nAg.setAttribute('transform', `translate(-3,-122) rotate(${(k.nAr * walkEnv).toFixed(1)})`);
        fAg.setAttribute('transform', `translate(8,-122) rotate(${(k.fAr * walkEnv).toFixed(1)})`);
        if (p.nearArm.fg) p.nearArm.fg.setAttribute('transform', `translate(0,52) rotate(${(k.nFo * walkEnv).toFixed(1)})`);
        if (p.farArm.fg)  p.farArm.fg.setAttribute('transform', `translate(0,52) rotate(${(k.fFo * walkEnv).toFixed(1)})`);
      }
    } else if (!p.isSide && p.legL && p.legR) {
      p.legL.tg.setAttribute('transform', `translate(${p.legL.sx},${hipY.toFixed(1)}) rotate(${nTh.toFixed(1)})`);
      if (p.legL.sg) p.legL.sg.setAttribute('transform', `translate(0,86) rotate(${nSh.toFixed(1)})`);
      if (p.legL.fg) p.legL.fg.setAttribute('transform', `translate(0,84) rotate(${nFt.toFixed(1)})`);

      p.legR.tg.setAttribute('transform', `translate(${p.legR.sx},${hipY.toFixed(1)}) rotate(${fTh.toFixed(1)})`);
      if (p.legR.sg) p.legR.sg.setAttribute('transform', `translate(0,86) rotate(${fSh.toFixed(1)})`);
      if (p.legR.fg) p.legR.fg.setAttribute('transform', `translate(0,84) rotate(${fFt.toFixed(1)})`);
    }
  }

  function animateCharWave(ch, t) {
    if (!ch || !ch.parts) return;
    animateCharBreath(ch, t, 0.3);
    const arm = ch.parts.armR;
    if (arm && arm.ag && arm.fg) {
      const wv = Math.sin(t * 7.2);
      arm.ag.setAttribute('transform', `translate(${arm.sx},-126) rotate(${(-114 + wv * 10).toFixed(1)})`);
      arm.fg.setAttribute('transform', `translate(0,54) rotate(${(-22 + wv * 14).toFixed(1)})`);
    }
  }

  // Over-The-Shoulder Contemplative Rear-3/4 Rani (Locked to Size Comparison Chart anatomy: L1=60, L2=52, compact hand, 0% stroke!)
  function drawOtsRaka(parent, x = 225, y = 940, sc = 1.15, opts = {}) {
    const g = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})`,
      filter: 'url(#dofOts)',
      'data-is-char': '1'
    }, parent);
    const torsoAnimG = G({}, g);
    // Teal jacket back torso + left shoulder depth shade
    PA('M -124 210 C -115 44 -90 -54 -58 -82 C -22 -100 34 -100 72 -82 C 98 -54 116 44 124 210 Z', '#057A7C', torsoAnimG);
    PA('M -124 210 C -115 44 -90 -54 -58 -82 L -16 -94 L -26 210 Z', '#045D5F', torsoAnimG, { opacity: '0.55' });
    // Crossbody satchel strap
    PA('M -44 -88 L 68 156 L 50 164 L -60 -80 Z', '#0E1329', torsoAnimG);
    // White inner collar sliver
    PA('M -26 -94 C -12 -104 16 -104 30 -94 L 24 -80 L -20 -80 Z', '#FDFEFE', torsoAnimG);

    // Rear-3/4 Articulated Head: proportional neck, clearly exposed porcelain right cheek/jawline, ear & sculpted #1F2855 female bob hair
    const hg = G({ transform: 'translate(8, -88)' }, torsoAnimG);
    const headInnerG = G({}, hg);
    R(-15, -24, 30, 26, '#FDFEFE', 8, headInnerG);
    PA('M -44 -76 C -34 -38 -10 -15 22 -13 C 58 -11 82 -32 88 -76 L 66 -114 L -36 -104 Z', '#FDFEFE', headInnerG);
    CI(62, -72, 13.5, '#FDFEFE', headInnerG);
    CI(61, -72, 5.5, '#CFDCEB', headInnerG);
    R(52, -83, 24, 4.2, '#2796A3', 2, headInnerG);
    PA('M -12 -200 C -62 -208 -102 -168 -102 -102 C -102 -52 -82 -14 -30 -8 L -16 -24 L -4 -14 C 16 -20 40 -46 48 -80 C 68 -84 80 -98 82 -120 C 82 -172 42 -210 -12 -200 Z', '#1F2855', headInnerG);
    PA('M -64 -168 C -34 -194 20 -198 54 -170 C 20 -182 -30 -180 -64 -168 Z', '#2C3F7D', headInnerG, { opacity: '0.48' });

    // Proportional 2-Bone Right Arm matched 1:1 to 1.38x OTS torso/head coordinate space (shoulder at (68,-72), L1=76, L2=68, hand=28!)
    let rArmG = null, rForeG = null;
    const isReachDesk = opts.pose === 'reachDesk';
    const baseArmDeg = isReachDesk ? -56 : -32;
    const baseForeDeg = isReachDesk ? -34 : -108;
    if (!opts.noRightArm) {
      rArmG = G({ transform: `translate(68, -72) rotate(${baseArmDeg})` }, torsoAnimG);
      CI(0, 0, 21.5, '#057A7C', rArmG);
      PA('M -21.5 0 L 21.5 0 L 19.5 76 L -19.5 76 Z', '#057A7C', rArmG);
      rForeG = G({ transform: `translate(0, 74) rotate(${baseForeDeg})` }, rArmG);
      CI(0, 0, 19.5, '#057A7C', rForeG);
      PA('M -19.5 0 L 19.5 0 L 16.5 68 L -16.5 68 Z', '#2796A3', rForeG);
      R(-19, 54, 38, 10, '#045D5F', 5, rForeG);
      R(-17, 62, 34, 9, '#FDFEFE', 4.5, rForeG);
      const rHandG = G({ transform: 'translate(0, 70)' }, rForeG);
      PA('M -12 0 L -16 24 C -16.5 30 -9 31 -5.5 25.5 L 2 14.5 L 8.5 21.5 C 12.5 25 18 21.5 15 15.5 L 11.5 0 Z', '#FDFEFE', rHandG);
    }

    if (T.registerStageUpdater) {
      T.registerStageUpdater(parent, (t) => {
        const br = Math.sin(t * 1.85);
        const nod = Math.sin(t * 2.25 - 0.4) * 2.4;
        const pan = Math.sin(t * 0.95) * 3.5;
        torsoAnimG.setAttribute('transform', `translate(${(pan * 0.45).toFixed(2)},${(-br * 2.4).toFixed(2)}) rotate(${(1.2 + br * 0.85).toFixed(2)})`);
        headInnerG.setAttribute('transform', `translate(${pan.toFixed(2)},${(-br * 0.9).toFixed(2)}) rotate(${(2.4 + nod).toFixed(2)})`);
        if (rArmG && rForeG) {
          rArmG.setAttribute('transform', `translate(68, -72) rotate(${(baseArmDeg + br * 2.4).toFixed(2)})`);
          rForeG.setAttribute('transform', `translate(0, 74) rotate(${(baseForeDeg - nod * 1.6).toFixed(2)})`);
        }
      });
    }
    return g;
  }

  // Continuous B2B Strategy Atrium & Calibration Hall Background (Cool Mist Daylight Clerestory + Corporate Skyline + Deep Navy-Teal Telemetry Floor, 0% grass/trees!)
  function drawKebunMeadow(st, horizonY = 635) {
    // 1. Cool Mist Daylight Upper Atrium Clerestory & Morning Sky Backdrop (bgFar)
    R(-400, -300, 2720, 1680, '#EBF3F5', 0, st.bgFar);
    R(-400, -260, 2720, horizonY - 40, 'url(#tcSkyKB1)', 0, st.bgFar, { opacity: '0.84' });
    CI(1685, 168, 230, 'url(#tcGlowSunAmber)', st.bgFar, { opacity: '0.72' });
    CI(1685, 168, 64, 'rgba(255,252,240,0.80)', st.bgFar);

    // Curved Architectural Atrium Roof Ribs
    PA('M -320 92 Q 960 -36 2240 92', 'none', st.bgFar, { stroke: 'rgba(14,26,56,0.22)', 'stroke-width': '10' });
    PA('M -320 158 Q 960 28 2240 158', 'none', st.bgFar, { stroke: 'rgba(5,122,124,0.24)', 'stroke-width': '6' });

    // Distant Enterprise Campus High-Rise Towers & Data Center Dome visible through Clerestory Windows
    const farY = horizonY - 195;
    [
      [85, farY - 55, 110, 175], [215, farY - 90, 125, 210], [360, farY - 40, 95, 160],
      [720, farY - 75, 130, 195], [870, farY - 45, 115, 165],
      [1420, farY - 65, 115, 185], [1555, farY - 100, 135, 220], [1710, farY - 50, 105, 170]
    ].forEach(([bx, by, bw, bh], bi) => {
      R(bx, by, bw, bh, bi % 2 ? '#15254E' : '#1E3C66', 6, st.bgFar, { opacity: '0.52' });
      R(bx, by, bw, 6, '#2EB3C0', 3, st.bgFar, { opacity: '0.68' });
    });

    // Clerestory Window Mullions & Cool Mist Daylight Mezzanine Fascia
    for (let mx = -240; mx <= 2160; mx += 160) {
      R(mx, 120, 8, Math.max(120, horizonY - 210), '#15254E', 2, st.bgFar, { opacity: '0.24' });
    }
    R(-400, horizonY - 110, 2720, 68, '#E5EEF6', 0, st.bgMid);
    R(-400, horizonY - 110, 2720, 8, '#057A7C', 0, st.bgMid);
    R(-400, horizonY - 46, 2720, 38, '#15254E', 0, st.bgMid);

    // Architectural Brushed-Teal Mezzanine Railing along Upper Strategy Terrace
    const fenceY = horizonY - 28;
    R(-120, fenceY - 16, 540, 5, '#2796A3', 2, st.bgMid, { opacity: '0.62' });
    R(-120, fenceY - 7, 540, 5, '#5CE1E6', 2, st.bgMid, { opacity: '0.45' });
    [-60, 60, 180, 300, 400].forEach((fx) => R(fx, fenceY - 24, 7, 26, '#0E1A38', 2, st.bgMid, { opacity: '0.70' }));
    R(1480, fenceY - 16, 540, 5, '#2796A3', 2, st.bgMid, { opacity: '0.62' });
    R(1480, fenceY - 7, 540, 5, '#5CE1E6', 2, st.bgMid, { opacity: '0.45' });
    [1510, 1630, 1750, 1870].forEach((fx) => R(fx, fenceY - 24, 7, 26, '#0E1A38', 2, st.bgMid, { opacity: '0.70' }));

    // 2. Midground Deep Navy & Slate-Teal Architectural Strategy Floor (bgMid — 0% green lawn!)
    R(-400, horizonY, 2720, 740, '#132548', 0, st.bgMid);
    R(-400, horizonY, 2720, 740, 'url(#tcBlueprintPat)', 0, st.bgMid, { opacity: '0.72' });
    // Illuminated Fiber-Optic B2B Telemetry Conduit Ribbon along the Strategy Hall horizon
    R(-400, horizonY - 12, 2720, 14, '#057A7C', 0, st.bgMid, { opacity: '0.88' });
    const streamLine = LN(`M -320 ${(horizonY - 5).toFixed(0)} L 2240 ${(horizonY - 5).toFixed(0)}`, '#5CE1E6', 2.6, st.bgMid, { 'stroke-dasharray': '18 24', opacity: '0.88' });
    R(-400, horizonY, 2720, 6, '#2EB3C0', 0, st.bgMid, { opacity: '0.78' });

    // 6 Pulsing B2B Telemetry Beacons along the Strategy Hall Horizon (replaces grass tufts!)
    const tufts = [140, 385, 670, 1265, 1540, 1785].map((tx, ti) => {
      const ty = horizonY + 2 + (ti % 2) * 4;
      const tg = G({ transform: `translate(${tx},${ty})` }, st.bgMid);
      R(-10, -24, 20, 24, '#0E1A38', 4, tg);
      R(-7, -20, 14, 5, '#2EB3C0', 2, tg);
      CI(0, -30, 4.5, '#5CE1E6', tg);
      return { tg, tx, ty, ph: ti * 0.95 };
    });

    // Floating cyan-gold telemetry data particles across the Strategy Hall
    const spores = [];
    for (let i = 0; i < 10; i++) {
      const bx = 180 + ((i * 173) % 1560);
      const by = 220 + ((i * 83) % 360);
      const el = CI(bx, by, 2.2 + (i % 3) * 0.8, i % 2 === 0 ? '#5CE1E6' : '#F4B942', st.bgMid, { opacity: '0.42' });
      spores.push({ el, bx, by, ph: i * 0.7 });
    }

    // Calm Deep-Navy foreground floor apron (y=815..1080 completely calm for native [CC] captions!)
    PA('M -400 812 Q 480 795 960 814 Q 1460 832 2320 808 L 2320 1280 L -400 1280 Z', '#0B162E', st.bgMid, { opacity: '0.94' });
    LN('M -360 812 Q 480 795 960 814 Q 1460 832 2280 808', '#057A7C', 2.2, st.bgMid, { opacity: '0.52' });
    [[210, 792, 22, 7], [345, 816, 20, 6], [1565, 805, 22, 7], [1695, 788, 19, 6]].forEach(([sx, sy, rx, ry]) => {
      EL(sx, sy, rx, ry, '#2EB3C0', st.bgMid, { opacity: '0.24' });
    });
    T.applySeasonLighting(st, 'KB1', { floorY: horizonY + 140 });

    if (T.registerStageUpdater) {
      T.registerStageUpdater(st.bgMid, (t) => {
        streamLine.setAttribute('stroke-dashoffset', (-t * 32).toFixed(1));
        for (let i = 0; i < tufts.length; i++) {
          const tf = tufts[i];
          const pulse = 1 + 0.04 * Math.sin(t * 2.3 + tf.ph);
          tf.tg.setAttribute('transform', `translate(${tf.tx},${tf.ty}) scale(${pulse.toFixed(3)})`);
        }
        for (let i = 0; i < spores.length; i++) {
          const sp = spores[i];
          const dx = Math.sin(t * 1.3 + sp.ph) * 14;
          const dy = -((t * 15 + i * 24) % 110);
          const op = Math.sin((((t * 15 + i * 24) % 110) / 110) * Math.PI) * 0.56;
          sp.el.setAttribute('cx', (sp.bx + dx).toFixed(1));
          sp.el.setAttribute('cy', (sp.by + dy).toFixed(1));
          sp.el.setAttribute('opacity', op.toFixed(2));
        }
      });
    }
  }

  // Proportional 2-Bone OTS Reaching Arm Rig for 02D (constant L1 & L2, 0% detached stretch!)
  function createOtsReachArmIK(parent, sx, sy, L1 = 225, L2 = 215) {
    const g = G({ 'data-is-char': '1' }, parent);
    const upper = G({}, g);
    CI(0, 0, 30, '#057A7C', upper);
    PA(`M 0 -30 L ${L1} -24 C ${L1 + 15} -24 ${L1 + 15} 24 ${L1} 24 L 0 30 Z`, '#057A7C', upper);
    const fore = G({}, g);
    CI(0, 0, 24, '#057A7C', fore);
    PA(`M 0 -24 L ${L2 - 14} -19 L ${L2 - 14} 19 L 0 24 Z`, '#057A7C', fore);
    R(L2 - 22, -21, 10, 42, '#045D5F', 4, fore);
    R(L2 - 13, -18, 11, 36, '#FDFEFE', 4, fore);
    const hand = G({ transform: `translate(${L2}, 0)` }, fore);
    PA('M -4 -19 L 19 -19 C 32 -19 34 19 19 19 L -4 19 Z', '#FDFEFE', hand);
    R(2, 8, 22, 12, '#FDFEFE', 6, hand, { transform: 'rotate(24 4 14)' });
    [-14, -5, 4].forEach((fy, fi) => R(10, fy, fi === 1 ? 26 : 23, 9, '#FDFEFE', 4.5, hand));
    return { g, upper, fore, hand, sx, sy, L1, L2 };
  }

  function updateOtsReachArmIK(arm, wx, wy, handWorldDeg = -18) {
    if (!arm) return null;
    const sol = solveTwoBoneIK(arm.sx, arm.sy, wx, wy, arm.L1, arm.L2, 1);
    arm.upper.setAttribute('transform', `translate(${sol.sx.toFixed(1)},${sol.sy.toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
    arm.fore.setAttribute('transform', `translate(${sol.ex.toFixed(1)},${sol.ey.toFixed(1)}) rotate(${sol.foreDeg.toFixed(2)})`);
    arm.hand.setAttribute('transform', `translate(${arm.L2},0) rotate(${(handWorldDeg - sol.foreDeg).toFixed(2)})`);
    return sol;
  }

  // Clean Flat-2D Vector Icon Library (0% overlap, readable at 48-96px)
  function drawShotIcon(parent, kind, x, y, sc = 1.0, col = '#5CE1E6') {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    if (kind === 'person') {
      CI(0, -14, 13, col, g);
      PA('M -22 24 C -22 4 22 4 22 24 Z', col, g);
    } else if (kind === 'heart_meter') {
      PA('M 0 18 C -24 2 -26 -18 -10 -22 C -2 -24 0 -14 0 -14 C 0 -14 2 -24 10 -22 C 26 -18 24 2 0 18 Z', col, g);
    } else if (kind === 'shield') {
      PA('M 0 -24 L 22 -14 V 4 C 22 18 10 26 0 30 C -10 26 -22 18 -22 4 V -14 Z', col, g);
      PA('M -8 2 L -2 9 L 10 -6', 'none', g, { stroke: '#0E1329', 'stroke-width': '4.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    } else if (kind === 'clock') {
      CI(0, 0, 22, col, g);
      CI(0, 0, 16, '#0E1329', g);
      LN('M 0 -10 L 0 0 L 8 6', col, 3.6, g);
    } else if (kind === 'channel') {
      R(-22, -16, 44, 30, col, 6, g);
      PA('M -20 -13 L 0 3 L 20 -13', 'none', g, { stroke: '#0E1329', 'stroke-width': '3.6', 'stroke-linecap': 'round' });
    } else if (kind === 'target') {
      CI(0, 0, 22, col, g);
      CI(0, 0, 14, '#0E1329', g);
      CI(0, 0, 7, '#F4B942', g);
    } else if (kind === 'smile') {
      CI(0, 0, 22, col, g);
      CI(-7, -5, 3, '#0E1329', g);
      CI(7, -5, 3, '#0E1329', g);
      PA('M -9 4 Q 0 13 9 4', 'none', g, { stroke: '#0E1329', 'stroke-width': '3.5', 'stroke-linecap': 'round' });
    } else if (kind === 'leaf') {
      PA('M 0 20 C -22 10 -22 -18 0 -24 C 22 -18 22 10 0 20 Z', col, g);
      LN('M 0 20 L 0 -14', '#0E1329', 3.0, g);
    } else if (kind === 'lock') {
      PA('M -11 -4 V -14 C -11 -24 11 -24 11 -14 V -4', 'none', g, { stroke: col, 'stroke-width': '5', 'stroke-linecap': 'round' });
      R(-18, -4, 36, 26, col, 6, g);
      CI(0, 9, 4.5, '#0E1329', g);
    } else if (kind === 'phone') {
      R(-13, -22, 26, 44, col, 6, g);
      R(-9, -16, 18, 30, '#0E1329', 3, g);
      CI(0, 18, 2.2, '#0E1329', g);
    } else if (kind === 'magnifier') {
      LN('M 8 8 L 22 22', col, 6, g);
      CI(-4, -4, 15, 'rgba(92,225,230,0.28)', g, { stroke: col, 'stroke-width': '4.5' });
    } else if (kind === 'map') {
      PA('M -22 -16 L -8 -20 L 8 -14 L 22 -18 V 16 L 8 20 L -8 14 L -22 18 Z', col, g);
      LN('M -8 -20 V 14 M 8 -14 V 20', '#0E1329', 2.4, g);
    } else if (kind === 'check') {
      CI(0, 0, 20, col, g);
      PA('M -8 1 L -2 8 L 10 -6', 'none', g, { stroke: '#0E1329', 'stroke-width': '4.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    } else if (kind === 'cross') {
      CI(0, 0, 20, col, g);
      LN('M -7 -7 L 7 7 M 7 -7 L -7 7', '#FFFFFF', 4.0, g);
    }
    return g;
  }

  // Clean 1-3 word floating/anchored badge card (0% stroke)
  function drawIconCard(parent, x, y, w, h, iconKind, label, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const bg = opts.bg || '#15254E';
    const acc = opts.accent || '#5CE1E6';
    const fg = opts.fg || '#FDFEFE';
    R(-w / 2, -h / 2, w, h, bg, 16, g, { filter: 'url(#propRimShadow)' });
    R(-w / 2, -h / 2, w, 6, acc, 3, g);
    if (iconKind) {
      CI(0, -14, 24, '#0E1329', g);
      drawShotIcon(g, iconKind, 0, -14, 0.72, acc);
      TX(0, 32, sanText(label), opts.size || 14.5, fg, g, { weight: 600 });
    } else {
      TX(0, 6, sanText(label), opts.size || 15.5, fg, g, { weight: 600 });
    }
    return g;
  }

  global.TC032_LU1 = {
    backOut,
    easeOutCubic,
    evalCam,
    applyMultiplaneCam,
    animateUnmanagedStageWbw,
    popEl,
    fadeEl,
    drawStrokeProg,
    animateCharBreath,
    animateCharWalk,
    animateCharWave,
    drawOtsRaka,
    solveTwoBoneIK,
    drawTopDownRakaIK,
    updateTopDownRakaIK,
    createOtsReachArmIK,
    updateOtsReachArmIK,
    drawKebunMeadow,
    drawShotIcon,
    drawIconCard
  };
})(typeof window !== 'undefined' ? window : globalThis);
