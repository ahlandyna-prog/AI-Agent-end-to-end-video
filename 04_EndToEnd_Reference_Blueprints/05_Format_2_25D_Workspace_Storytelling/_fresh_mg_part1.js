/* ============================================================================
   TC-271 LEVEL 3 · KB 3 · LU 3 — REKOMENDASI PENUTUPAN KESENJANGAN (GAP CLOSING)
   2D FLAT ANIMATION (LEMO-OPUSCAR + SOGTM STUDIO) · 3-LAYER SPATIAL SEPARATION
   1. Pemisahan Tegas 3 Layer Spasial:
      - Latar Belakang (`bgFar` 0.25x & `bgMid` 0.55x): Dinding kantor, jendela kaca,
        kisi arsitektur, dan kanopi plafon (`y = -320..798`).
      - Lantai (`floorG` di dalam `hero` 1.00x): Baseboard, garis horison lantai `y = 798`,
        bidang lantai 2D flat, grid perspektif, karpet studio runner, dan pintu kaca ruangan
        yang terkunci 100% presisi dengan pijakan kaki karakter & meja kerja.
      - Latar Depan (`fgBokeh` 1.35x, 100% Crisp Vector tanpa blur): Pilar proscenium kiri-kanan
        dan siluet tanaman sudut depan yang memberi kedalaman multiplane 2D Flat Animation.
   2. Gerak Karakter Kontekstual (Acting Over Moving — Jangan Selalu Berjalan/Berlari):
      - Raka hanya melangkah santai pada 2 adegan transisi kontekstual (`Blok 01` & `Blok 11`).
      - Pada 16 adegan lainnya, Raka berdiri mantap di titik presentasi (`walks: []`)
        dengan akting tangan, tubuh, kepala, mata, dan lip-sync yang ekspresif (100% tanpa HP).
============================================================================ */

// 0. LEMO-OPUSCAR 2D FLAT ANIMATION SPARKLE ACCENT (Disabled per Studio Rule: Zero Lens Flare / Twinkling Light Flashes)
function drawFlatStarSparkle(parent) {
  return G({}, parent);
}

// 1. EXPRESSIVE STORYTELLING PRESENTER & DYNAMIC WEIGHT-SHIFT ANIMATOR (100% HANDS-FREE & DETERMINISTIC)
function animateOfficeTourRaka(ch, t, stageStartT, tourSpec, isSpeaking = false) {
  if (!ch || !ch.root || !ch.torso || !ch.head) return;

  const walks = (tourSpec && tourSpec.walks) || [];
  const poses = (tourSpec && tourSpec.poses) || [{ t: stageStartT, dur: 0, pose: 'presentRight' }];

  // Evaluate continuous position (curX, curY) & calm walking envelope (walkEnv: 0..1)
  let curX = ch.baseX || 365;
  let curY = ch.baseY || 798;
  let walkEnv = 0;
  let walkFreq = 4.9;
  let walkPhaseT = t;
  let walkDir = 1;

  for (let i = 0; i < walks.length; i++) {
    const w = walks[i];
    if (i === 0 && t <= w.t0) {
      curX = w.x0;
      curY = w.y0 !== undefined ? w.y0 : curY;
    }
    if (t >= w.t0 && t <= w.t1) {
      const dur = Math.max(0.25, w.t1 - w.t0);
      const u = clamp01((t - w.t0) / dur);
      const sm = easeInOutCubic(u);
      curX = lerp(w.x0, w.x1, sm);
      curY = lerp(w.y0 !== undefined ? w.y0 : curY, w.y1 !== undefined ? w.y1 : curY, sm);
      walkDir = w.x1 >= w.x0 ? 1 : -1;
      walkFreq = 4.9;
      const fadeIn = clamp01((t - w.t0) / Math.min(0.35, dur * 0.32));
      const fadeOut = clamp01((w.t1 - t) / Math.min(0.35, dur * 0.32));
      walkEnv = easeInOutCubic(Math.min(fadeIn, fadeOut));
      walkPhaseT = t - w.t0;
      break;
    } else if (t > w.t1) {
      curX = w.x1;
      curY = w.y1 !== undefined ? w.y1 : curY;
    }
  }

  // Purposeful Weight-Shift & Interactive Stepping when Raka changes poses (makes Raka feel genuinely alive!)
  let poseShiftX = 0;
  let stepPulseEnv = 0;
  let activePoseName = poses[0].pose;
  const poseStepOffsets = [0, 22, 38, 18, 34, 14];
  for (let i = 1; i < poses.length; i++) {
    const seg = poses[i];
    if (t <= seg.t) break;
    activePoseName = seg.pose;
    const dur = Math.max(0.45, seg.dur || 0.78);
    const u = easeInOutCubic(clamp01((t - seg.t) / dur));
    const prevOff = poseStepOffsets[(i - 1) % poseStepOffsets.length];
    const nextOff = poseStepOffsets[i % poseStepOffsets.length];
    poseShiftX = lerp(prevOff, nextOff, u) * (ch.facing || 1);
    if (t >= seg.t && t <= seg.t + dur) {
      stepPulseEnv = Math.sin(clamp01((t - seg.t) / dur) * Math.PI);
    }
  }

  // Subtle living weight-shift sway even between pose transitions
  const idleWeightShift = Math.sin(t * 1.45 + stageStartT * 0.1) * 4.5 * (1 - walkEnv);
  const finalX = curX + poseShiftX * (1 - walkEnv) + idleWeightShift;
  const finalY = curY;

  // Update character world placement (`ch.place`, `ch.backHalo`, `ch.floorShadow`)
  const sc = ch.scale || 0.92;
  if (ch.place) {
    ch.place.setAttribute('transform', 'translate(' + finalX.toFixed(2) + ',' + finalY.toFixed(2) + ') scale(' + sc + ')');
  }
  if (ch.backHalo) {
    ch.backHalo.setAttribute('cx', finalX.toFixed(1));
    ch.backHalo.setAttribute('cy', (finalY - 210 * sc).toFixed(1));
  }
  if (ch.floorShadow) {
    ch.floorShadow.setAttribute('cx', finalX.toFixed(1));
    ch.floorShadow.setAttribute('cy', (finalY + 7).toFixed(1));
  }

  // Evaluate standing gesture state from `poses`
  let standState = evalStandingPresenterPose(ch, poses[0].pose, t);
  for (let i = 1; i < poses.length; i++) {
    const seg = poses[i];
    if (t <= seg.t) break;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    const dur = Math.max(0.18, seg.dur || 0.85);
    standState = t >= seg.t + dur ? target : blendStandingPoseStates(standState, target, seg.t, dur, t);
  }

  // Expressive Storytelling Amplification: Anticipation dip + lively head nod + speaking emphasis
  const speakBeat = isSpeaking ? (Math.sin(t * 6.8) * 1.6 + Math.cos(t * 4.2) * 1.1) : (Math.sin(t * 2.1) * 0.65);
  const stepDipY = -stepPulseEnv * 3.8;
  const stepKneeBend = stepPulseEnv * 9.5;

  // Calm, relaxed human stroll cycle (only active when walkEnv > 0)
  const cyc = Math.sin(walkPhaseT * walkFreq);
  const cycCos = Math.cos(walkPhaseT * walkFreq);
  const armLag = Math.sin((walkPhaseT - 0.08) * walkFreq);

  const walkBobY = -Math.abs(cyc) * 3.2;
  const walkTorsoR = 1.6 * walkDir + cyc * 1.2;
  const walkHeadR = -0.8 * walkDir - cycCos * 1.0;

  const wLThighR = cyc * 15 * walkDir;
  const wRThighR = -cyc * 15 * walkDir;
  const wLShinR  = Math.max(0, -cycCos * walkDir) * 16 * walkDir;
  const wRShinR  = Math.max(0,  cycCos * walkDir) * 16 * walkDir;

  const wLArmR   = 12 - cyc * 14;
  const wLForeR  = -15 + armLag * 9;
  const wLHandR  = armLag * 5;
  const wRArmR   = -12 + cyc * 14;
  const wRForeR  = 15 - armLag * 9;
  const wRHandR  = -armLag * 5;

  // Blend between calm walk stride and expressive presenter pose + step articulation
  const rootTx  = lerp(standState.rootTx || 0, 0, walkEnv);
  const rootTy  = lerp(stepDipY, walkBobY, walkEnv);
  const lThighR = lerp((standState.lThighR ?? -2.0) - stepKneeBend * 0.6, wLThighR, walkEnv);
  const rThighR = lerp((standState.rThighR ??  2.0) + stepKneeBend * 0.8, wRThighR, walkEnv);
  const lShinR  = lerp((standState.lShinR  ??  1.2) + stepKneeBend * 0.5, wLShinR,  walkEnv);
  const rShinR  = lerp((standState.rShinR  ?? -1.2) - stepKneeBend * 0.7, wRShinR,  walkEnv);
  const torsoTy = standState.torsoTy + Math.sin(t * 2.2) * 0.9;
  const torsoR  = lerp(standState.torsoR + speakBeat * 0.45 + stepPulseEnv * 1.4, walkTorsoR, walkEnv);
  const headTx  = lerp(standState.headTx + speakBeat * 0.35, 1.0 * walkDir, walkEnv);
  const headTy  = standState.headTy + Math.cos(t * 2.2) * 0.6;
  const headR   = lerp(standState.headR + speakBeat * 0.85, walkHeadR, walkEnv);
  const lookX   = lerp((standState.lookX || 0) + Math.sin(t * 1.6) * 0.55, 1.8 * walkDir, walkEnv);
  const lookY   = lerp((standState.lookY || 0) + Math.cos(t * 1.9) * 0.35, -0.3, walkEnv);

  const lArmR   = lerp(standState.lArmR  + speakBeat * 1.1, wLArmR,  walkEnv);
  const lForeR  = lerp(standState.lForeR - speakBeat * 1.6, wLForeR, walkEnv);
  const lHandR  = lerp(standState.lHandR + speakBeat * 1.2, wLHandR, walkEnv);
  const rArmR   = lerp(standState.rArmR  - speakBeat * 1.3, wRArmR,  walkEnv);
  const rForeR  = lerp(standState.rForeR + speakBeat * 1.9, wRForeR, walkEnv);
  const rHandR  = lerp(standState.rHandR - speakBeat * 1.4, wRHandR, walkEnv);

  const lVec = lerpHandVec(standState.lVec, HAND_VECS.relaxed, walkEnv);
  const rVec = lerpHandVec(standState.rVec, HAND_VECS.relaxed, walkEnv);

  ch.root.x = rootTx;
  ch.root.y = rootTy;
  ch.root.apply();

  if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    ch.Lthigh.r = lThighR; ch.Lthigh.apply();
    ch.Rthigh.r = rThighR; ch.Rthigh.apply();
    ch.Lshin.r  = lShinR;  ch.Lshin.apply();
    ch.Rshin.r  = rShinR;  ch.Rshin.apply();
    ch.Lfoot.r  = -(lThighR + lShinR) * 0.32; ch.Lfoot.apply();
    ch.Rfoot.r  = -(rThighR + rShinR) * 0.32; ch.Rfoot.apply();
  }

  ch.torso.tx = 0; ch.torso.ty = torsoTy; ch.torso.r = torsoR; ch.torso.apply();
  ch.head.tx  = headTx; ch.head.ty = headTy; ch.head.r = headR; ch.head.apply();

  if (ch.__headTurnG) {
    const gx = (ch.__baseGazeX || 0) + lookX;
    const gy = (ch.__baseGazeY || 0) + lookY;
    ch.__headTurnG.setAttribute('transform', 'translate(' + gx.toFixed(2) + ', ' + gy.toFixed(2) + ')');
  }

  if (ch.Larm && ch.Lfore && ch.Lhand) {
    ch.Larm.r  = lArmR;  ch.Larm.apply();
    ch.Lfore.r = lForeR; ch.Lfore.apply();
    ch.Lhand.r = lHandR; ch.Lhand.apply();
    applyHandVecDeterministic(ch.Lhand, lVec);
  }
  if (ch.Rarm && ch.Rfore && ch.Rhand) {
    ch.Rarm.r  = rArmR;  ch.Rarm.apply();
    ch.Rfore.r = rForeR; ch.Rfore.apply();
    ch.Rhand.r = rHandR; ch.Rhand.apply();
    applyHandVecDeterministic(ch.Rhand, rVec);
  }

  // Dynamic Storytelling Dual Question-Mark Icons Flanking Main Character's Head (`ch._storyCueG` — Left Sharp 94px `?` + Right Larger 142px Gaussian-Blurred DoF `?`, ZERO Bubble Background!)
  if (!ch._storyCueG && ch.place && ch.place.parentNode) {
    const cueG = G({ opacity: '0', 'data-self-tf': '1' }, ch.place.parentNode);

    // 1) Left Question Mark (`kepala kiri karakter`): Sharp focal plane, 94px, tilted -14°
    const leftPosG = G({ 'data-self-tf': '1' }, cueG);
    const leftTiltG = G({ transform: 'rotate(-14)' }, leftPosG);
    const cueTxt = TX(0, 26, '?', 94, CORAL_ALERT, leftTiltG, {
      weight: 600,
      'letter-spacing': '0em',
      filter: 'url(#cardShadow)'
    });

    // 2) Right Question Mark (`sebelah kanan kepala karakter`): Larger size (`142px`), Gaussian Blur (`url(#dofQuestionBlur)`) for optical Depth of Field!
    const rightPosG = G({ 'data-self-tf': '1' }, cueG);
    const rightTiltG = G({ transform: 'rotate(16)' }, rightPosG);
    const cueTxtRight = TX(0, 38, '?', 142, CORAL_ALERT, rightTiltG, {
      weight: 600,
      'letter-spacing': '0em',
      filter: 'url(#dofQuestionBlur)'
    });

    ch._storyCueG = cueG;
    ch._storyCueLeftPos = leftPosG;
    ch._storyCueRightPos = rightPosG;
    ch._storyCueTxt = cueTxt;
    ch._storyCueTxtRight = cueTxtRight;
  }
  if (ch._storyCueG) {
    let cueEnv = 0;
    let cueEnvRight = 0;
    let cueSym = '?';
    for (let i = 0; i < poses.length; i++) {
      const mSym = poses[i].manpu;
      if (!mSym) continue;
      const segStart = poses[i].t;
      const segEnd = (i + 1 < poses.length) ? poses[i + 1].t : (stageStartT + 7.80);
      if (t >= segStart - 0.05 && t <= segEnd + 0.40) {
        const fIn  = easeInOutCubic(clamp01((t - segStart) / 0.38));
        const fOut = 1 - easeInOutCubic(clamp01((t - segEnd) / 0.38));
        const env  = fIn * fOut * clamp01(1 - walkEnv * 2.5);
        const fInR = easeInOutCubic(clamp01((t - (segStart + 0.08)) / 0.40));
        const envR = fInR * fOut * clamp01(1 - walkEnv * 2.5);
        if (env > cueEnv) {
          cueEnv = env;
          cueEnvRight = envR;
          cueSym = mSym;
        }
      }
    }
    if (cueEnv > 0.01) {
      if (ch._storyCueTxt.textContent !== cueSym) {
        ch._storyCueTxt.textContent = cueSym;
        ch._storyCueTxtRight.textContent = cueSym;
      }
      // Left `?` positioned cleanly beside the LEFT of the character's head (`0% overlap` with hair)
      const lx = finalX - 136 * sc;
      const ly = finalY - 462 * sc + Math.sin(t * 3.0) * 4.0;
      const lScale = (0.86 + 0.14 * cueEnv) * sc;
      ch._storyCueLeftPos.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ') scale(' + lScale.toFixed(3) + ')');

      // Right `?` (larger + Gaussian Blur DoF) positioned cleanly beside the RIGHT of the character's head (`0% overlap` with hair)
      const rx = finalX + 142 * sc;
      const ry = finalY - 468 * sc + Math.cos(t * 2.6) * 5.2;
      const rScale = (0.84 + 0.16 * cueEnvRight) * sc;
      ch._storyCueRightPos.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ') scale(' + rScale.toFixed(3) + ')');
      ch._storyCueRightPos.setAttribute('opacity', (cueEnvRight * 0.90).toFixed(3));

      ch._storyCueG.setAttribute('opacity', (cueEnv * 0.98).toFixed(3));
    } else {
      ch._storyCueG.setAttribute('opacity', '0');
    }
  }

  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const blinkCyc = (t + 0.65 + ph * 1.7) % 3.6;
  const isFullBlink = blinkCyc >= 3.40 && blinkCyc <= 3.48;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.36 && blinkCyc < 3.40) || (blinkCyc > 3.48 && blinkCyc <= 3.52));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// 1B. LEMO-OPUSCAR 2D FLAT ANIMATION ORNAMENTS & LIVING WORLD HELPERS (`midcentury-toon` + `pictogram-motion` + `memphis-diorama`)
function drawFlatAtomicSunburst(parent, cx, cy, rOuter = 110, rInner = 36, numRays = 16, col = GOLD_ACCENT, op = 0.14, speed = 12) {
  const wrap = G({ transform: 'translate(' + cx + ',' + cy + ')', opacity: op.toFixed(2), 'data-self-tf': '1' }, parent);
  const rotG = G({}, wrap);
  const step = (Math.PI * 2) / numRays;
  const halfW = step * 0.28;
  let d = '';
  for (let i = 0; i < numRays; i++) {
    const a0 = i * step - halfW;
    const a1 = i * step + halfW;
    const x0 = Math.cos(a0) * rInner, y0 = Math.sin(a0) * rInner;
    const x1 = Math.cos(a0) * rOuter, y1 = Math.sin(a0) * rOuter;
    const x2 = Math.cos(a1) * rOuter, y2 = Math.sin(a1) * rOuter;
    const x3 = Math.cos(a1) * rInner, y3 = Math.sin(a1) * rInner;
    d += 'M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L ' + x3.toFixed(1) + ' ' + y3.toFixed(1) + ' Z ';
  }
  PA(d, col, rotG);
  ANIM((t) => {
    rotG.setAttribute('transform', 'rotate(' + ((t * speed) % 360).toFixed(1) + ')');
  });
  return wrap;
}

function drawPictogramSlidingFrieze(parent, yTop = 58, cell = 64, c1 = '#2796A3', c2 = '#FFD56B', c3 = '#5CE1E6', op = 0.18, dir = 1) {
  const wrap = G({ opacity: op.toFixed(2), 'data-self-tf': '1' }, parent);
  const rowG = G({}, wrap);
  for (let i = -6; i <= 36; i++) {
    const x = i * cell;
    const kind = ((i % 4) + 4) % 4;
    if (kind === 0) {
      CI(x + cell * 0.5, yTop + cell * 0.5, cell * 0.34, c1, rowG);
      CI(x + cell * 0.5, yTop + cell * 0.5, cell * 0.15, c2, rowG);
    } else if (kind === 1) {
      PA('M ' + (x + 8) + ' ' + (yTop + cell - 8) + ' A ' + (cell * 0.42) + ' ' + (cell * 0.42) + ' 0 0 1 ' + (x + cell - 8) + ' ' + (yTop + cell - 8) + ' Z', c2, rowG);
    } else if (kind === 2) {
      R(x + 12, yTop + 14, cell - 24, cell - 28, c3, 10, rowG);
      CI(x + cell * 0.5, yTop + cell * 0.5, 6, c1, rowG);
    } else {
      PA('M ' + (x + cell * 0.5) + ' ' + (yTop + 10) + ' L ' + (x + cell - 10) + ' ' + (yTop + cell * 0.5) + ' L ' + (x + cell * 0.5) + ' ' + (yTop + cell - 10) + ' L ' + (x + 10) + ' ' + (yTop + cell * 0.5) + ' Z', c1, rowG);
    }
  }
  ANIM((t) => {
    const shift = ((t * 22 * dir) % (cell * 4)).toFixed(1);
    rowG.setAttribute('transform', 'translate(' + shift + ', 0)');
  });
  return wrap;
}

function drawLivingWindowCityscape(parent, x, y, w, h, bldCol1 = '#A9C9DC', bldCol2 = '#8AB4CC', cloudCol = '#FFFFFF') {
  const g = G({}, parent);
  // 2D Flat Skyline Silhouettes inside window pane
  const baseBlds = [
    { rx: 0.06, rw: 0.16, rh: 0.44, c: bldCol1 },
    { rx: 0.20, rw: 0.18, rh: 0.62, c: bldCol2 },
    { rx: 0.36, rw: 0.15, rh: 0.48, c: bldCol1 },
    { rx: 0.50, rw: 0.20, rh: 0.68, c: bldCol2 },
    { rx: 0.68, rw: 0.16, rh: 0.52, c: bldCol1 },
    { rx: 0.82, rw: 0.14, rh: 0.38, c: bldCol2 }
  ];
  baseBlds.forEach((b, idx) => {
    const bx = x + w * b.rx;
    const bw = w * b.rw;
    const bh = h * b.rh;
    const by = y + h - bh;
    R(bx, by, bw, bh, b.c, 4, g, { opacity: 0.55 });
    // Tiny warm 2D flat lit windows
    if (idx % 2 === 1) {
      R(bx + bw * 0.22, by + 18, bw * 0.22, 8, '#FFE28A', 2, g, { opacity: 0.85 });
      R(bx + bw * 0.56, by + 36, bw * 0.22, 8, '#FFE28A', 2, g, { opacity: 0.85 });
    }
  });
  // Drifting 2D Flat Pill Clouds (`memphis-diorama` §5 procedural motion)
  const c1 = R(x + w * 0.18, y + h * 0.16, 68, 20, cloudCol, 10, g, { opacity: 0.82, 'data-self-tf': '1' });
  const c2 = R(x + w * 0.58, y + h * 0.25, 84, 22, cloudCol, 11, g, { opacity: 0.76, 'data-self-tf': '1' });
  ANIM((t) => {
    const dx1 = Math.sin(t * 0.55 + x * 0.01) * 22;
    const dx2 = Math.cos(t * 0.45 + x * 0.02) * 26;
    c1.setAttribute('transform', 'translate(' + dx1.toFixed(1) + ', 0)');
    c2.setAttribute('transform', 'translate(' + dx2.toFixed(1) + ', 0)');
  });
  return g;
}

const SCENE_HUD_META = [
  { num: '01', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'KORIDOR UTAMA MARKETING & CRM', col: TEAL_LIGHT },
  { num: '02', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'RUANG 01 · ARSIP & TEMUAN', col: CORAL_ALERT },
  { num: '03', chap: 'BAB 01 · IDENTIFIKASI & PRIORITAS', room: 'RUANG 02 · STUDIO NAVIGASI', col: GOLD_ACCENT },
  { num: '04', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 03 · LAB PERUMUSAN OPSI', col: TEAL_LIGHT },
  { num: '05', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 04 · HUB OMNICHANNEL', col: MINT_OK },
  { num: '06', chap: 'BAB 01 · OPSI PENUTUPAN GAP', room: 'RUANG 05 · STUDIO PELATIHAN & SOP', col: GOLD_ACCENT },
  { num: '07', chap: 'BAB 01 · RISIKO KUSTOMISASI', room: 'RUANG 06 · LAB ARSITEKTUR IT', col: CORAL_ALERT },
  { num: '08', chap: 'BAB 01 · SOLUSI PROPORSIONAL', room: 'RUANG 07 · ARENA KOMPARASI CRM', col: MINT_OK },
  { num: '09', chap: 'BAB 02 · UJI KELAYAKAN OPSI', room: 'RUANG 08 · RAPAT EVALUASI OTS', col: GOLD_ACCENT },
  { num: '10', chap: 'BAB 02 · UJI KELAYAKAN 3 ASPEK', room: 'RUANG 09 · AMFITEATER 3 DIMENSI', col: TEAL_LIGHT },
  { num: '11', chap: 'BAB 02 · UJI PENGALAMAN PELANGGAN', room: 'RUANG 10 · GALERI SIMULASI VS REALITA', col: MINT_OK },
  { num: '12', chap: 'BAB 02 · EVALUASI PENGALAMAN CX', room: 'RUANG 11 · LAB PENGUJIAN CX', col: CORAL_ALERT },
  { num: '13', chap: 'BAB 03 · SINTESIS ANALISIS KB 3', room: 'RUANG 12 · KORIDOR SINTESIS', col: GOLD_ACCENT },
  { num: '14', chap: 'BAB 03 · LAPORAN REKOMENDASI', room: 'RUANG 13 · PAVILIUN DOKUMEN', col: TEAL_LIGHT },
  { num: '15', chap: 'BAB 03 · AKUNTABILITAS TIM', room: 'RUANG 14 · PODIUM PENGESAHAN', col: GOLD_ACCENT },
  { num: '16', chap: 'BAB 03 · SERAH TERIMA KELUARAN', room: 'RUANG 15 · LOBBY PENYERAHAN', col: MINT_OK },
  { num: '17', chap: 'BAB 03 · RANGKUMAN EKSEKUTIF', room: 'RUANG 16 · AUDITORIUM KEYNOTE', col: TEAL_LIGHT },
  { num: '18', chap: 'PENUTUP · DIVISI MARKETING & CRM', room: 'PLAZA UTAMA TIM CRM', col: GOLD_ACCENT }
];

function drawStorylineThread(hero, slotIdx, isDark = false, accentCol = TEAL_LIGHT) {
  // Clean 2D Flat Canvas: Decorative full-screen dashed storyline threads removed so visuals stay uncluttered!
  if (!hero) return;
}

function drawLemoBroadcastHudAndTransitions(stage, slotIdx, isDark = false) {
  // Clean Human-Crafted Storytelling View: Top AI dashboard HUD bars & shutter wipes removed so camera transitions shine!
  if (!stage || stage._hasLemoHud) return;
  stage._hasLemoHud = true;
}

// 2. DEDICATED FLOOR PLANE (`floorG`) + DEFOCUSED BACK-WALL GLASS DOORWAYS (`bgMid`) + NEAR-LENS BOKEH FOREGROUND (`fgBokeh`)
function drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftRoomCode, rightRoomCode, isDark = false, accentCol = TEAL_LIGHT, floorPalette = null) {
  const frameCol = isDark ? '#324B82' : '#7FAABF';
  const glassCol = isDark ? 'rgba(92, 225, 230, 0.12)' : 'rgba(255, 255, 255, 0.66)';

  const baseCol   = (floorPalette && floorPalette.base)   || (isDark ? '#091026' : '#112248');
  const apronCol  = (floorPalette && floorPalette.apron)  || (isDark ? '#101D42' : '#172E5E');
  const runnerCol = (floorPalette && floorPalette.runner) || (isDark ? '#162856' : '#1D3972');
  const skirtCol  = (floorPalette && floorPalette.skirt)  || (isDark ? '#1A2D5C' : '#C2D5E4');

  // A0. BACKGROUND MID-PLANE DEPTH ELEMENTS (`bgMid` — Blurred by `#dofMid` behind the characters!)
  if (bgMid) {
    // Subtle background office credenzas & potted plants along the back wall (`y = 695..780`) so DoF blur is tangibly visible behind characters
    const credCol = isDark ? '#14224A' : '#C8DCEB';
    const credTop = isDark ? '#243B74' : '#9BBCD4';
    R(255, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(250, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    R(1475, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(1470, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    drawOfficePlant(bgMid, 185, 756, 0.82);
    drawOfficePlant(bgMid, 1735, 756, 0.82);

    // Back-wall Glass Doorway Frames placed in `bgMid` (pure 2D flat color planes without heavy stroke)
    const leftDoorBg = G({}, bgMid);
    R(24, 265, 130, 533, glassCol, 12, leftDoorBg);
    R(24, 353, 130, 4, frameCol, 0, leftDoorBg, { opacity: 0.45 });
    R(130, 515, 8, 56, GOLD_ACCENT, 4, leftDoorBg);

    const rightDoorBg = G({}, bgMid);
    R(1766, 265, 130, 533, glassCol, 12, rightDoorBg);
    R(1766, 353, 130, 4, frameCol, 0, rightDoorBg, { opacity: 0.45 });
    R(1782, 515, 8, 56, GOLD_ACCENT, 4, rightDoorBg);

    // Aerial Perspective Depth Veil & Wall-Base Ambient Occlusion Cushion (`y = 752..798`) for rich figure-ground separation
    R(-480, -320, 2880, 1118, isDark ? 'rgba(7, 13, 32, 0.22)' : 'rgba(236, 245, 253, 0.22)', 0, bgMid);
    R(-480, 756, 2880, 42, isDark ? 'rgba(5, 10, 26, 0.42)' : 'rgba(15, 28, 62, 0.16)', 0, bgMid);
  }

  // A. LAYER 2 — LANTAI (`floorG` inside `hero` at 1.00x — 100% Tack-Sharp so character feet & desks NEVER slip!)
  // 1) Architectural Skirting / Baseboard (`y = 780..798`)
  R(-480, 780, 2880, 18, skirtCol, 0, floorG);
  LN('M -480 780 L 2400 780', isDark ? '#2B4684' : '#9EBBD2', 2.2, floorG);

  // 2) Main 2D Flat Floor Plane (`y = 798..1280`) + Upper Studio Floor Apron (`y = 798..858`)
  R(-480, 798, 2880, 482, baseCol, 0, floorG);
  R(-480, 798, 2880, 58,  apronCol, 0, floorG);

  // 2B) `memphis-diorama` Staggered Halftone Dot Field along Floor Apron (`y = 804..852`)
  const dotG = G({ opacity: '0.22' }, floorG);
  for (let dx = -360; dx <= 2280; dx += 48) {
    CI(dx, 806, 2.4, accentCol, dotG);
    CI(dx + 24, 852, 2.4, GOLD_ACCENT, dotG);
  }

  // 3) 2D Flat Perspective Floor Tile Lines (`y = 798 -> 1220`)
  for (let fx = -240; fx <= 2160; fx += 240) {
    const botX = 960 + (fx - 960) * 1.42;
    LN('M ' + fx + ' 798 L ' + botX.toFixed(0) + ' 1220', isDark ? 'rgba(92,225,230,0.13)' : 'rgba(92,225,230,0.16)', 1.8, floorG);
  }

  // 4) Studio Floor Runner Strip (`y = 812..846`) + Animated Directional Guide Chevrons (`»`)
  R(-360, 812, 2640, 34, runnerCol, 0, floorG);
  LN('M -360 812 L 2280 812', accentCol, 2.4, floorG, { opacity: 0.78 });
  LN('M -360 846 L 2280 846', GOLD_ACCENT, 2.0, floorG, { opacity: 0.60 });
  const chevrons = [];
  for (let cx = 220; cx <= 1700; cx += 185) {
    const chv = PA('M ' + (cx - 8) + ' 822 L ' + (cx + 2) + ' 829 L ' + (cx - 8) + ' 836 M ' + (cx + 4) + ' 822 L ' + (cx + 14) + ' 829 L ' + (cx + 4) + ' 836', 'none', floorG, {
      stroke: accentCol, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.28'
    });
    chevrons.push(chv);
  }
  ANIM((t) => {
    for (let i = 0; i < chevrons.length; i++) {
      const wave = 0.20 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.8 - i * 0.7), 2);
      chevrons[i].setAttribute('opacity', wave.toFixed(2));
    }
  });

  // 5) Crisp Floor Horizon Line (`y = 798`)
  LN('M -480 798 L 2400 798', accentCol, 4.5, floorG);

  // B. LAYER 3 — LATAR DEPAN (`fgBokeh` at 1.45x Parallax — Clean Architectural Proscenium Framing, ZERO Lens Flare / Bokeh Orbs!)
  if (fgBokeh) {
    const fgCol = '#0C1838';
    const fgTrim = '#2796A3';

    // Left & Right Foreground Proscenium Architectural Pillars (`x = -120..16` & `x = 1904..2040`)
    R(-120, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(12, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });
    R(1904, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(1903, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });

    // Bottom-Left Foreground Botanical Planter Silhouette (`x = -30..85, y = 925..1120` — animated gentle wind sway!)
    const fgLeftPlant = G({ transform: 'translate(22, 1065)' }, fgBokeh);
    PA('M -36 0 L 36 0 L 28 65 L -28 65 Z', '#0A1530', fgLeftPlant);
    const leftLeaves = G({ 'data-self-tf': '1' }, fgLeftPlant);
    PA('M -6 2 C -38 -36 -52 -82 -24 -108 C -2 -86 4 -42 -6 2 Z', '#134E5E', leftLeaves);
    PA('M 6 0 C 4 -48 28 -96 58 -112 C 52 -72 30 -32 6 0 Z', '#1E7888', leftLeaves);
    PA('M 0 4 C -16 -38 -4 -84 18 -102 C 26 -68 16 -28 0 4 Z', '#2796A3', leftLeaves);

    // Bottom-Right Foreground Botanical Planter Silhouette (`x = 1835..1950, y = 925..1120`)
    const fgRightPlant = G({ transform: 'translate(1898, 1065) scale(-1, 1)' }, fgBokeh);
    PA('M -36 0 L 36 0 L 28 65 L -28 65 Z', '#0A1530', fgRightPlant);
    const rightLeaves = G({ 'data-self-tf': '1' }, fgRightPlant);
    PA('M -6 2 C -38 -36 -52 -82 -24 -108 C -2 -86 4 -42 -6 2 Z', '#134E5E', rightLeaves);
    PA('M 6 0 C 4 -48 28 -96 58 -112 C 52 -72 30 -32 6 0 Z', '#1E7888', rightLeaves);
    PA('M 0 4 C -16 -38 -4 -84 18 -102 C 26 -68 16 -28 0 4 Z', '#2796A3', rightLeaves);

    ANIM((t) => {
      const swL = (Math.sin(t * 1.85) * 3.4).toFixed(2);
      const swR = (Math.cos(t * 1.75 + 0.9) * 3.4).toFixed(2);
      leftLeaves.setAttribute('transform', 'rotate(' + swL + ')');
      rightLeaves.setAttribute('transform', 'rotate(' + swR + ')');
    });
  }
}

// 3. SEVEN MARKETING & CRM OFFICE STUDIO SETS (100% UNIFIED COLOR PALETTE & STEADY LIGHTING ACROSS ALL SCENES — ZERO SUDDEN COLOR/LIGHTING SHIFTS!)
function buildRealWorldWorkspace(stage, theme = 'marketing_war_room_editorial', tourDoors = null) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isCharacterRoom = true;
  const slotIdx = Math.max(0, Math.min(17, Math.round((stage.startT || 0) / 15.0)));
  const isDark = false;

  // Create the dedicated Floor group (`floorG`) as the FIRST child of `hero` (`1.00x` parallax)
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
  const floorAccent = '#2796A3';
  const floorPalette = { base: '#112248', apron: '#172E5E', runner: '#1D3972', skirt: '#C2D5E4' };

  // LAYER 1 — LATAR BELAKANG (`bgFar` 0.25x & `bgMid` 0.55x: Unified Studio Wall Palette `#E6F2FA` / `#D4E6F4` + Smooth Contextual Window Daylight Glow)
  R(-480, -320, 2880, 1220, '#E6F2FA', 0, bgFar);
  PA('M -480 -140 L 2400 -140 L 2020 140 L -100 140 Z', '#D8E9F5', bgFar);
  R(-480, 650, 2880, 260, '#D4E6F4', 0, bgMid);
  const winGlowEl = EL(960, 410, 740, 285, 'rgba(255, 250, 228, 0.24)', bgMid, { 'data-self-tf': '1' });
  ANIM((t) => {
    const gOp = (0.20 + 0.04 * Math.sin(t * 0.9 + slotIdx * 0.5)).toFixed(3);
    winGlowEl.setAttribute('opacity', gOp);
  });

  if (theme === 'office_corridor_tour_start') {
    [
      { x: 210, w: 390, lbl: 'DIVISI MARKETING & CRM' },
      { x: 665, w: 430, lbl: 'UNIT ANALISIS & PRIORITAS' },
      { x: 1160, w: 430, lbl: 'UNIT SOLUSI & REKOMENDASI' }
    ].forEach((win, idx) => {
      R(win.x, 175, win.w, 545, idx === 1 ? '#DCF0FA' : '#E8F5FB', 18, bgMid);
      drawLivingWindowCityscape(bgMid, win.x + 12, 235, win.w - 24, 355, '#9BC3D8', '#7AA8C2', '#FFFFFF');
      R(win.x, 299, win.w, 3, '#B2D4E6', 0, bgMid);
      R(win.x, 594, win.w, 3, '#B2D4E6', 0, bgMid);
      const sw = Math.max(190, win.lbl.length * 8.2 + 32);
      R(win.x + win.w / 2 - sw / 2, 190, sw, 28, NAVY_DEEP, 14, bgMid);
      TX(win.x + win.w / 2, 209, win.lbl, 10.5, TEAL_LIGHT, bgMid, { weight: 600, 'letter-spacing': '0.055em' });
    });
    drawOfficePlant(bgMid, 170, 745, 0.84);
    drawOfficePlant(bgMid, 1745, 745, 0.84);
  } else if (theme === 'marketing_war_room_editorial') {
    [340, 960, 1580].forEach((ax, idx) => {
      PA('M ' + (ax - 185) + ' 735 L ' + (ax - 185) + ' 295 A 185 185 0 0 1 ' + (ax + 185) + ' 295 L ' + (ax + 185) + ' 735 Z',
        idx === 1 ? '#DDF0F8' : '#E5F2F8', bgMid);
      drawLivingWindowCityscape(bgMid, ax - 165, 310, 330, 420, '#9EC4D8', '#7FAAC2', '#FFFFFF');
    });
  } else if (theme === 'crm_blueprint_drafting_lab') {
    [360, 960, 1560].forEach((wx, idx) => {
      R(wx - 170, 210, 340, 460, idx === 1 ? '#DCF0FA' : '#E5F3FB', 16, bgMid);
      drawLivingWindowCityscape(bgMid, wx - 154, 230, 308, 420, '#9CC2D6', '#7DA8C0', '#FFFFFF');
    });
  } else if (theme === 'it_architecture_stress_arena') {
    [220, 1640].forEach((sx) => {
      R(sx, 210, 96, 460, '#BFD6E8', 10, bgMid);
      for (let sy = 235; sy <= 620; sy += 42) {
        R(sx + 14, sy, 68, 22, '#E8F3FA', 5, bgMid);
        CI(sx + 28, sy + 11, 4, '#2796A3', bgMid);
        R(sx + 42, sy + 8, 30, 6, '#8AB2CC', 3, bgMid);
      }
    });
  } else if (theme === 'circular_strategy_amphitheater') {
    [360, 960, 1560].forEach((ax, idx) => {
      R(ax - 175, 200, 350, 480, idx === 1 ? '#DCF0FA' : '#E6F4FB', 18, bgMid);
      drawLivingWindowCityscape(bgMid, ax - 158, 220, 316, 440, '#9BC3D8', '#7BA7C0', '#FFFFFF');
    });
  } else if (theme === 'customer_experience_glass_pavilion') {
    [360, 960, 1560].forEach((px, i) => {
      const pr = i === 1 ? 210 : 165;
      CI(px, 415, pr, '#DCF0FA', bgMid);
      drawLivingWindowCityscape(bgMid, px - pr * 0.72, 415 - pr * 0.45, pr * 1.44, pr * 0.95, '#98C0D6', '#78A6C0', '#FFFFFF');
    });
  } else {
    [340, 960, 1580].forEach((ax, idx) => {
      PA('M ' + (ax - 185) + ' 735 L ' + (ax - 185) + ' 295 A 185 185 0 0 1 ' + (ax + 185) + ' 295 L ' + (ax + 185) + ' 735 Z',
        idx === 1 ? '#DCF0FA' : '#E6F4FB', bgMid);
      drawLivingWindowCityscape(bgMid, ax - 165, 310, 330, 420, '#9BC3D8', '#7BA7C0', '#FFFFFF');
    });
  }

  // LAYER 2 (LANTAI `floorG`), MID-BACKGROUND DOORWAYS (`bgMid`), & LAYER 3 (LATAR DEPAN `fgBokeh`)
  const leftLbl = tourDoors ? tourDoors[0] : '';
  const rightLbl = tourDoors ? tourDoors[1] : '';
  drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftLbl, rightLbl, isDark, floorAccent, floorPalette);

  // Continuous Cross-Scene Storytelling Thread (`drawStorylineThread` linking rooms horizontally!)
  drawStorylineThread(hero, slotIdx, isDark, floorAccent);

  // LAYER 4 (SCREEN-LOCKED `stage.ui`)
  drawLemoBroadcastHudAndTransitions(stage, slotIdx, isDark);

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

// 3B. FULL-FOCUS MOTION & INFOGRAPHIC STAGE (`buildFocusedInfographicStage` — 100% Unified Studio Palette, Zero Dark/Color Flashes, Zero Bokeh Orbs!)
function buildFocusedInfographicStage(stage, styleMode = 'blueprint_grid', headerTitle = '', headerSub = '', accentCol = TEAL_LIGHT) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isInfographicStage = true;
  const slotIdx = Math.max(0, Math.min(17, Math.round((stage.startT || 0) / 15.0)));
  const isDark = false;
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);

  // Unified Studio Wall Background (`#E6F2FA`) across all infographic scenes so transitions never flash color!
  R(-480, -320, 2880, 1720, '#E6F2FA', 0, bgFar);

  if (styleMode === 'split_comparison_arena') {
    // Left & Right Symmetric Light Artboards (`#F7FCFE` — zero dark/purple half-screen flash!)
    R(90, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
    R(974, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
  } else {
    // Unified Clean Full-Screen 2D Flat Artboard (`1740x900` centered at `960, 536` — consistent `#F7FCFE` across all infographic scenes!)
    R(90, 86, 1740, 900, '#F7FCFE', 28, hero, {
      filter: 'url(#cardShadow)'
    });
  }

  // Continuous Golden-Teal Storytelling Thread flowing across the infographic board (`y = 515`)
  drawStorylineThread(hero, slotIdx, isDark, accentCol);

  // Clean Editorial Context Header Bar at Top of Artboard (`y = 142` — animated entrance + breathing float!)
  if (headerTitle) {
    const hdrWrap = G({ transform: 'translate(960, 142)' }, hero);
    const hdrRev = REV(hdrWrap, (stage.startT || 0) + 0.12, 0, -10);
    const hdrG = G({ 'data-self-tf': '1' }, hdrRev);
    const hw = Math.max(540, headerTitle.length * 12.0 + (headerSub ? headerSub.length * 10.0 + 140 : 90));
    R(-hw / 2, -26, hw, 52, '#121E3E', 14, hdrG, {
      filter: 'url(#cardShadow)'
    });
    const hdrDot = CI(-hw / 2 + 26, 0, 6.5, accentCol, hdrG, { 'data-self-tf': '1' });
    TX(0, 6, headerTitle, 16.5, WHITE, hdrG, { weight: 600, 'letter-spacing': '0.038em' });
    ANIM((t) => {
      const bob = (Math.sin(t * 2.1) * 1.6).toFixed(2);
      const dotR = (6.5 * (0.92 + 0.12 * Math.sin(t * 3.4))).toFixed(2);
      hdrG.setAttribute('transform', 'translate(0,' + bob + ')');
      hdrDot.setAttribute('r', dotR);
    });
  }

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

/* ============================================================================
   HUMAN-CRAFTED EDITORIAL MOTION GRAPHICS PRIMITIVES (ZERO AI CLICHÉS & ZERO UNDERLINE!)
   - High-contrast readable Poppins typography, rounded editorial cards (`rx = 14`),
     zero text underlines, and zero redundant floating badge clutter!
============================================================================ */

// 1. 2.5D Isometric Architectural Platform / Pedestal (Clean 2D Flat Planes — Zero Stroke & Zero Dashed Ring, 100% Animated!)
function drawIsoPedestal(parent, x, y, w = 220, h = 42, depth = 30, topCol = '#FFFFFF', leftCol = '#D5E5F2', rightCol = '#B5CCE0', accentCol = TEAL_LIGHT, t0 = 0) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const g = t0 > 0 ? REV(wrap, t0, 0, 12) : G({}, wrap);
  const hw = w / 2;
  const shadEl = EL(0, h + 10, hw * 0.92, 14, 'rgba(10, 22, 54, 0.20)', g, { 'data-self-tf': '1' });
  const bodyG = G({ 'data-self-tf': '1' }, g);
  PA('M ' + (-hw) + ' 0 L 0 ' + (-depth) + ' L ' + hw + ' 0 L 0 ' + depth + ' Z', topCol, bodyG);
  PA('M ' + (-hw) + ' 0 L 0 ' + depth + ' L 0 ' + (depth + h) + ' L ' + (-hw) + ' ' + h + ' Z', leftCol, bodyG);
  PA('M 0 ' + depth + ' L ' + hw + ' 0 L ' + hw + ' ' + h + ' L 0 ' + (depth + h) + ' Z', rightCol, bodyG);
  const coreDisc = EL(0, 0, hw * 0.50, depth * 0.48, accentCol, bodyG, { opacity: 0.22, 'data-self-tf': '1' });
  ANIM((t) => {
    const bob = (Math.sin(t * 2.2 + x * 0.01) * 1.8).toFixed(2);
    const pulseOp = (0.18 + 0.08 * Math.sin(t * 3.1 + x * 0.02)).toFixed(3);
    bodyG.setAttribute('transform', 'translate(0,' + bob + ')');
    coreDisc.setAttribute('opacity', pulseOp);
    shadEl.setAttribute('rx', (hw * 0.92 * (1.0 - Math.sin(t * 2.2 + x * 0.01) * 0.03)).toFixed(1));
  });
  return g;
}

// 2. Rotating Circular Kinetic Orbital Node (Zero Dashed Ring, Zero Flash Ring, Selective Focus Stroke, Zero Nested REV!)
function drawKineticOrbitalNode(parent, x, y, r, accentCol, stepLabel, titleTxt, subTxt, t0, isDark = false) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const orbRev = t0 > 0 ? REV(wrap, t0, 0, 14) : G({}, wrap);
  const floatG = G({ 'data-self-tf': '1' }, orbRev);

  CI(0, 0, r + 10, accentCol, floatG, { opacity: '0.12', 'data-self-tf': '1' });

  const satG = G({ 'data-self-tf': '1' }, floatG);
  CI(r + 13, 0, 5.5, accentCol, satG);
  CI(-(r + 13), 0, 5.5, GOLD_ACCENT, satG);

  // Stroke used ONLY when `isDark` (Visual Focus & Emphasis node); standard nodes use clean 2D flat fill + soft shadow!
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', floatG, mainCircleAttrs);
  CI(0, 0, r - 11, isDark ? '#1D356E' : '#EFF7FB', floatG);

  // Animated inner icon container (`iconHostG`) — any custom icon appended by the caller is automatically animated!
  const iconHostG = G({ 'data-self-tf': '1' }, floatG);

  // Only show top label on small icon-only satellite nodes (`!titleTxt`)
  if (stepLabel && !titleTxt) {
    const sw = Math.max(108, stepLabel.length * 9.8 + 34);
    const pillG = G({ 'data-self-tf': '1' }, floatG);
    R(-sw / 2, -r - 46, sw, 28, '#FFFFFF', 10, pillG, { filter: 'url(#cardShadow)' });
    CI(-sw / 2 + 13, -r - 32, 4.5, accentCol, pillG);
    TX(5, -r - 27, stepLabel, 12.2, NAVY_DEEP, pillG, { weight: 600, 'letter-spacing': '0.045em' });
  }

  // Clean Centered Editorial Card (`rx = 14`, sibling of `orbRev` so it NEVER double-scales!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.2 + 54, subTxt ? subTxt.length * 10.2 + 54 : 0);
    const bh = subTxt ? 66 : 48;
    const cyCard = r + 20 + bh / 2;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    const cardAttrs = { filter: 'url(#cardShadow)' };
    R(-bw / 2, -bh / 2, bw, bh, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, cardAttrs);
    if (subTxt) {
      TX(0, -bh / 2 + 27, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
      TX(0, -bh / 2 + 50, subTxt, 13.8, isDark ? '#C8DCF0' : '#485E7E', cardFloatG, { weight: 400, 'letter-spacing': '0.025em' });
    } else {
      TX(0, 6, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
    }
  }

  ANIM((t) => {
    const deg = ((t * 28) % 360).toFixed(1);
    satG.setAttribute('transform', 'rotate(' + (-deg) + ')');
    const bobY = (Math.sin(t * 2.4 + x * 0.01) * 3.0).toFixed(2);
    floatG.setAttribute('transform', 'translate(0,' + bobY + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.2 + x * 0.01) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return iconHostG;
}

// 3. Integrated Pedestal + Orbital Station (Zero Dashed Ring, Zero Flash Ring, Zero Nested REV!)
function drawPedestalOrbitalStation(parent, x, y, r, accentCol, stepLabel, titleTxt, subTxt, t0, isDark = false, iconType = 'check') {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);

  const cy = -76;
  const orbWrap = G({ transform: 'translate(0,' + cy + ')' }, wrap);
  const orbRev = t0 > 0 ? REV(orbWrap, t0, 0, 14) : G({}, orbWrap);
  const orbG = G({ 'data-self-tf': '1' }, orbRev);

  CI(0, 0, r + 9, accentCol, orbG, { opacity: '0.12', 'data-self-tf': '1' });

  const satG = G({ 'data-self-tf': '1' }, orbG);
  CI(r + 12, 0, 5, accentCol, satG);
  CI(-(r + 12), 0, 5, GOLD_ACCENT, satG);

  // Selective Focus Stroke only when `isDark` (emphasized primary station) is true
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', orbG, mainCircleAttrs);
  CI(0, 0, r - 10, isDark ? '#1D356E' : '#EFF7FB', orbG);

  // Upright circular stage container (`iconHostG`) — internal use-case scene elements animate independently!
  const iconHostG = G({ 'data-self-tf': '1' }, orbG);

  if (iconType === 'check') {
    drawAnimCheck(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, MINT_OK);
  } else if (iconType === 'cross') {
    drawAnimCross(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, CORAL_ALERT);
  }

  // B. 2.5D Isometric Pedestal sitting below the circle at `y = +42` (sibling inside `wrap`, zero double-scale!)
  drawIsoPedestal(wrap, 0, 42, Math.max(200, r * 2.5), 38, 26, '#FFFFFF', '#D8EEF5', '#B0D8E6', accentCol, t0 > 0 ? t0 + 0.06 : 0);

  // C. Clean Centered Editorial Card (`rx = 14`, sibling inside `wrap`, centered at local `0, 0`!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.2 + 54, subTxt ? subTxt.length * 10.2 + 54 : 0);
    const bh = subTxt ? 66 : 48;
    const cyCard = 98 + bh / 2;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    const cardAttrs = { filter: 'url(#cardShadow)' };
    R(-bw / 2, -bh / 2, bw, bh, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, cardAttrs);
    if (subTxt) {
      TX(0, -bh / 2 + 27, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
      TX(0, -bh / 2 + 50, subTxt, 13.8, isDark ? '#C8DCF0' : '#485E7E', cardFloatG, { weight: 400, 'letter-spacing': '0.025em' });
    } else {
      TX(0, 6, titleTxt, 17.5, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
    }
  }

  ANIM((t) => {
    const deg = ((t * 28) % 360).toFixed(1);
    satG.setAttribute('transform', 'rotate(' + (-deg) + ')');
    const bobY = (Math.sin(t * 2.4 + x * 0.012) * 3.0).toFixed(2);
    orbG.setAttribute('transform', 'translate(0,' + bobY + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.2 + x * 0.012) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return iconHostG;
}

// 4. Clean Human-Crafted Editorial Typography Card (`rx = 14`, ZERO UNDERLINE, ZERO HORIZONTAL/VERTICAL LINE, Selective Focus Stroke, 100% Animated!)
function drawEditorialRibbon(parent, x, y, w, h, badgeTxt, titleTxt, subTxt, accentCol, t0, isDark = false, iconType = null) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const g = G({}, wrap);
  const floatG = G({ 'data-self-tf': '1' }, g);

  const cleanBadge = String(badgeTxt || '').trim();
  const isShortIndex = cleanBadge.length > 0 && cleanBadge.length <= 2;
  const leftPad = isShortIndex ? 72 : 42;
  const rightPad = iconType ? 66 : 32;
  const txtNeedW = Math.max(
    titleTxt ? Math.round(titleTxt.length * 11.8) : 0,
    subTxt ? Math.round(subTxt.length * 9.8) : 0
  );
  const W = Math.max(w, leftPad + txtNeedW + rightPad);
  const H = Math.max(h, subTxt ? 68 : 54);
  const hw = W / 2, hh = H / 2;

  // All editorial text cards use clean solid fill + soft shadow (`stroke: 'none'`, 0% border stroke!)
  const cardAttrs = { filter: 'url(#cardShadow)' };
  R(-hw, -hh, W, H, isDark ? '#15254E' : '#FFFFFF', 14, floatG, cardAttrs);

  const badgeCx = isShortIndex ? (-hw + 33) : (-hw + 22);
  const badgePulseG = G({ transform: 'translate(' + badgeCx.toFixed(1) + ', 0)', 'data-self-tf': '1' }, floatG);
  if (isShortIndex) {
    // Compact 38x38 rounded square index badge (`rx = 10`) centered at `(0, 0)` inside `badgePulseG`
    R(-19, -19, 38, 38, accentCol, 10, badgePulseG);
    TX(0, 6, cleanBadge, 14.5, NAVY_DEEP, badgePulseG, { weight: 600, 'letter-spacing': '0.03em' });
  } else {
    // Clean circular accent dot (zero line/bar!) centered at `(0, 0)` inside `badgePulseG`
    CI(0, 0, 6.5, accentCol, badgePulseG);
  }

  const tx = -hw + leftPad;
  if (subTxt) {
    TX(tx, -6, titleTxt, 18.0, isDark ? WHITE : '#121E3E', floatG, { weight: 600, anchor: 'start', 'letter-spacing': '0.032em' });
    TX(tx, 19, subTxt, 14.0, isDark ? '#C6DAEE' : '#485E7E', floatG, { weight: 400, anchor: 'start', 'letter-spacing': '0.028em' });
  } else {
    TX(tx, 7, titleTxt, 18.0, isDark ? WHITE : '#121E3E', floatG, { weight: 600, anchor: 'start', 'letter-spacing': '0.032em' });
  }

  const iconX = hw - 30;
  g.iconX = iconX;
  if (iconType === 'check') {
    drawAnimCheck(floatG, iconX, 0, t0 + 0.45, 16, WHITE, MINT_OK);
  } else if (iconType === 'cross') {
    drawAnimCross(floatG, iconX, 0, t0 + 0.45, 16, WHITE, CORAL_ALERT);
  }

  if (t0 > 0) REV(g, t0, -18, 0);
  ANIM((t) => {
    const bob = (Math.sin(t * 2.3 + x * 0.008 + y * 0.012) * 2.4).toFixed(2);
    floatG.setAttribute('transform', 'translate(0,' + bob + ')');
    const bPulse = (0.96 + 0.06 * Math.sin(t * 3.4 + y * 0.02)).toFixed(3);
    badgePulseG.setAttribute('transform', 'translate(' + badgeCx.toFixed(1) + ', 0) scale(' + bPulse + ')');
  });
  return floatG;
}

// 5. Animated Radial Speedometer / Gauge Dial (Stroke ONLY on Active Progress Arc for Visual Focus, Zero Nested REV!)
function drawRadialGaugeDial(parent, x, y, r, accentCol, pctTarget, valueTxt, titleTxt, t0, isDark = false) {
  const wrap = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const dialRev = t0 > 0 ? REV(wrap, t0, 0, 14) : G({}, wrap);
  const dialFloatG = G({ 'data-self-tf': '1' }, dialRev);

  // Outer dial circle uses pure 2D flat fill + soft shadow (zero outer border stroke!)
  CI(0, 0, r, isDark ? '#14244F' : '#FFFFFF', dialFloatG, {
    filter: 'url(#cardShadow)'
  });

  const pivotY = -6;
  const gr = r - 22;
  const arcD = 'M ' + (-gr) + ' ' + pivotY + ' A ' + gr + ' ' + gr + ' 0 0 1 ' + gr + ' ' + pivotY;
  PA(arcD, 'none', dialFloatG, { stroke: isDark ? '#283E75' : '#DFEEF5', 'stroke-width': 13, 'stroke-linecap': 'round' });
  // Visual Focus Stroke: ONLY the active gauge progress arc has a bold colored stroke!
  const activeArc = PA(arcD, 'none', dialFloatG, {
    stroke: accentCol, 'stroke-width': 14, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });

  const needleHost = G({ transform: 'translate(0,' + pivotY + ')' }, dialFloatG);
  const needleG = G({ transform: 'rotate(-90)' }, needleHost);
  PA('M -4.5 0 L 0 ' + (-(gr - 10)) + ' L 4.5 0 Z', isDark ? GOLD_ACCENT : NAVY_DEEP, needleG);
  CI(0, 0, 8.5, accentCol, needleG);

  const vw = Math.max(138, valueTxt.length * 10.0 + 28);
  const valBadgeG = G({ transform: 'translate(0, 37)', 'data-self-tf': '1' }, dialFloatG);
  R(-vw / 2, -15, vw, 30, isDark ? '#0D1938' : '#EFF7FB', 9, valBadgeG);
  TX(0, 5, valueTxt, 13.0, isDark ? GOLD_ACCENT : '#121E3E', valBadgeG, { weight: 600, 'letter-spacing': '0.036em' });

  // Clean Centered Editorial Card below the dial (`rx = 14`, sibling inside `wrap` so it NEVER double-scales!)
  let cardFloatG = null;
  if (titleTxt) {
    const bw = Math.max(236, titleTxt.length * 12.0 + 52);
    const cyCard = r + 20 + 24;
    const cardPosG = G({ transform: 'translate(0,' + cyCard.toFixed(1) + ')' }, wrap);
    const cardRev = t0 > 0 ? REV(cardPosG, t0 + 0.12, 0, 10) : G({}, cardPosG);
    cardFloatG = G({ 'data-self-tf': '1' }, cardRev);
    R(-bw / 2, -24, bw, 48, isDark ? '#14244E' : '#FFFFFF', 14, cardFloatG, {
      filter: 'url(#cardShadow)'
    });
    TX(0, 6, titleTxt, 17.0, isDark ? WHITE : '#121E3E', cardFloatG, { weight: 600, 'letter-spacing': '0.03em' });
  }

  ANIM((t) => {
    const p = easeOutCubic(clamp01((t - (t0 + 0.15)) / 0.95));
    const liveOsc = p >= 0.98 ? Math.sin(t * 3.2 + x * 0.01) * 0.018 : 0;
    const cur = clamp01(pctTarget * p + liveOsc);
    activeArc.setAttribute('stroke-dashoffset', (1 - cur).toFixed(3));
    const deg = -90 + cur * 180;
    needleG.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
    const bob = (Math.sin(t * 2.3 + x * 0.01) * 2.6).toFixed(2);
    dialFloatG.setAttribute('transform', 'translate(0,' + bob + ')');
    const vSc = (0.97 + 0.04 * Math.sin(t * 3.6 + x * 0.02)).toFixed(3);
    valBadgeG.setAttribute('transform', 'translate(0, 37) scale(' + vSc + ')');
    if (cardFloatG) {
      const cBob = (Math.cos(t * 2.1 + x * 0.01) * 1.8).toFixed(2);
      cardFloatG.setAttribute('transform', 'translate(0,' + cBob + ')');
    }
  });
  return dialFloatG;
}

// 6. Living Multi-Layer Real-World CRM Use-Case Scene inside Circular Portals (`drawUseCaseSceneInCircle` — 100% Independently Animated Sub-Assets & Mini-Actors!)
let _ucClipSeq = 0;
function spawnMiniCircleActor(parent, x, y, sc, role, facing = 1, B = 0, poses = null, opts = {}) {
  const actor = mkInsightChar(parent, x, y, sc, role, facing, Object.assign({
    withTablet: false,
    withPhone: false
  }, opts));
  if (actor.backHalo) actor.backHalo.setAttribute('display', 'none');
  if (actor.floorShadow) actor.floorShadow.setAttribute('display', 'none');
  if (actor.place) actor.place.removeAttribute('filter');
  const poseList = poses || [
    { t: B + 0.00, dur: 0.00, pose: facing >= 0 ? 'presentRight' : 'presentLeft' },
    { t: B + 1.60, dur: 0.80, pose: facing >= 0 ? 'pointRight' : 'pointLeft' },
    { t: B + 3.30, dur: 0.80, pose: 'presentBoth' },
    { t: B + 5.10, dur: 0.80, pose: facing >= 0 ? 'presentRight' : 'presentLeft' },
    { t: B + 7.00, dur: 0.80, pose: facing >= 0 ? 'pointRight' : 'pointLeft' },
    { t: B + 9.10, dur: 0.80, pose: 'confident' }
  ];
  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateLeadPresenter(actor, t, B, poseList, false);
  });
  return actor;
}

function drawUseCaseSceneInCircle(hostG, kind, r = 84, B = 0, t0 = 0) {
  const clipId = 'ucPortalClip_' + (++_ucClipSeq);
  const defs = N('defs', {}, hostG);
  const cp = N('clipPath', { id: clipId }, defs);
  CI(0, 0, 58, WHITE, cp);

  const sc = ((r - 8) / 58).toFixed(4);
  const scaleWrap = G({ transform: 'scale(' + sc + ')' }, hostG);
  const stageG = G({ 'clip-path': 'url(#' + clipId + ')' }, scaleWrap);

  if (kind === 'th01_gap_found') {
    // BLOK 01 STATION 1 (`Gap Ditemukan`): Analyst inspecting CRM Ticket Monitor & Magnifier detecting Red SLA Gap
    R(-62, -62, 124, 124, '#E3F4FA', 0, stageG);
    R(-62, 28, 124, 36, '#172B5A', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // CRM Monitor Screen on Right (`x = -8..48, y = -36..18`)
    const monG = G({ 'data-self-tf': '1' }, stageG);
    R(16, 16, 8, 10, '#6E88A8', 2, monG);
    R(8, 23, 24, 4, '#4A6382', 2, monG);
    R(-8, -36, 56, 52, '#101F44', 7, monG);
    R(-4, -32, 48, 44, '#F5FBFF', 4, monG);
    R(0, -27, 40, 9, '#D9F2EC', 2.5, monG);
    CI(5, -22.5, 2.5, MINT_OK, monG);
    R(11, -24, 24, 3.5, '#2796A3', 1.5, monG);

    const gapRowG = G({ 'data-self-tf': '1' }, monG);
    R(0, -14, 40, 11, '#FFE2E6', 2.5, gapRowG, { stroke: CORAL_ALERT, 'stroke-width': 1.4 });
    CI(5, -8.5, 3, CORAL_ALERT, gapRowG);
    R(11, -10.5, 24, 4, CORAL_ALERT, 1.5, gapRowG);

    R(0, 1, 40, 9, '#E4F0F8', 2.5, monG);
    CI(5, 5.5, 2.5, '#2796A3', monG);
    R(11, 4, 20, 3.5, '#6A8CAF', 1.5, monG);

    const scanBeam = R(-3, -28, 46, 2.8, TEAL_LIGHT, 1.4, monG, { opacity: '0.80', 'data-self-tf': '1' });

    // Animated CRM Analyst on Left (`x = -29, y = 62`) inspecting the screen
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'analyst_m', 1, B);

    // Animated Diagnostic Magnifier Lens + Radar Pulse Ring on the Red Gap Row
    const pulseRing = CI(20, -8, 12, 'none', stageG, { stroke: CORAL_ALERT, 'stroke-width': 2.0, opacity: '0', 'data-self-tf': '1' });
    const magG = G({ 'data-self-tf': '1' }, stageG);
    LN('M 9 9 L 20 20', '#15254E', 4.5, magG, { 'stroke-linecap': 'round' });
    CI(0, 0, 13, 'rgba(92, 225, 230, 0.28)', magG, { stroke: '#2796A3', 'stroke-width': 3.0 });

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const scanY = Math.sin(t * 3.4) * 14;
      scanBeam.setAttribute('transform', 'translate(0,' + scanY.toFixed(1) + ')');
      const gx = Math.sin(t * 4.5) * 1.8;
      gapRowG.setAttribute('transform', 'translate(' + gx.toFixed(1) + ', 0)');
      const mx = 18 + Math.cos(t * 2.4) * 7;
      const my = -8 + Math.sin(t * 2.8) * 5;
      magG.setAttribute('transform', 'translate(' + mx.toFixed(1) + ',' + my.toFixed(1) + ')');
      const pu = (t * 1.4) % 1;
      pulseRing.setAttribute('cx', mx.toFixed(1));
      pulseRing.setAttribute('cy', my.toFixed(1));
      pulseRing.setAttribute('r', (11 + pu * 14).toFixed(1));
      pulseRing.setAttribute('opacity', ((1 - pu) * 0.75).toFixed(2));
    });
  } else if (kind === 'th01_priority_ranked') {
    // BLOK 01 STATION 2 (`Prioritas Jelas`): Nadia Strategist ranking #1 Gold Priority Column & Rising Arrow
    R(-62, -62, 124, 124, '#FFF8E5', 0, stageG);
    R(-62, 28, 124, 36, '#1A2D5C', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Priority Board Frame on Right (`x = -6..48, y = -36..25`)
    R(-6, -36, 54, 60, '#FFFFFF', 6, stageG);
    const b1G = G({ transform: 'translate(6, 22)', 'data-self-tf': '1' }, stageG);
    R(-5, -22, 10, 22, '#2796A3', 2.5, b1G);
    const b2G = G({ transform: 'translate(21, 22)', 'data-self-tf': '1' }, stageG);
    R(-6.5, -44, 13, 44, GOLD_ACCENT, 3, b2G);
    CI(0, -34, 4.5, NAVY_DEEP, b2G);
    const b3G = G({ transform: 'translate(36, 22)', 'data-self-tf': '1' }, stageG);
    R(-5, -30, 10, 30, MINT_OK, 2.5, b3G);

    const crownG = G({ 'data-self-tf': '1' }, stageG);
    PA('M 21 -35 L 28 -25 L 24 -25 L 24 -19 L 18 -19 L 18 -25 L 14 -25 Z', MINT_OK, crownG);

    // Animated Nadia Strategist on Left (`x = -29, y = 62`) pointing to Priority #1
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'nadia', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const s1 = (0.84 + 0.18 * Math.sin(t * 2.8)).toFixed(3);
      const s2 = (0.94 + 0.12 * Math.cos(t * 3.4)).toFixed(3);
      const s3 = (0.88 + 0.16 * Math.sin(t * 3.1 + 1.2)).toFixed(3);
      b1G.setAttribute('transform', 'translate(6, 22) scale(1,' + s1 + ')');
      b2G.setAttribute('transform', 'translate(21, 22) scale(1,' + s2 + ')');
      b3G.setAttribute('transform', 'translate(36, 22) scale(1,' + s3 + ')');
      crownG.setAttribute('transform', 'translate(0,' + (Math.sin(t * 3.8) * 3.0).toFixed(1) + ')');
    });
  } else if (kind === 'th01_analysis_not_enough') {
    // BLOK 01 STATION 3 (`Analisis Saja Tidak Cukup!`): Analyst with Report Stack stopped at Unbridged Chasm!
    R(-62, -62, 124, 124, '#FFF0F3', 0, stageG);
    PA('M -62 18 L -8 18 L -12 62 L -62 62 Z', '#1B2F60', stageG);
    PA('M 18 18 L 62 18 L 62 62 L 22 62 Z', '#1B2F60', stageG);
    R(-62, 14, 54, 5, '#2796A3', 2, stageG);
    R(18, 14, 44, 5, MINT_OK, 2, stageG);

    // Analyst on Left Cliff (`x = -34, y = 58`) + Stack of Analysis Documents at edge (`x = -16, y = -2..14`)
    spawnMiniCircleActor(stageG, -34, 58, 0.132, 'analyst_m', 1, B);
    const docStackG = G({ 'data-self-tf': '1' }, stageG);
    R(-22, -6, 16, 20, '#FFFFFF', 3, docStackG);
    R(-19, -2, 10, 3, '#2796A3', 1, docStackG);
    R(-19, 3, 8, 3, GOLD_ACCENT, 1, docStackG);

    // Right Cliff Target Service Building waiting across the unbridged chasm
    R(26, -20, 24, 34, '#FFFFFF', 4, stageG);
    R(30, -14, 16, 10, '#DDF6EE', 2, stageG);
    CI(38, 4, 4.5, MINT_OK, stageG);

    // Action Orb bouncing back at the unbridged gap + Red Warning Barrier
    const pktG = G({ 'data-self-tf': '1' }, stageG);
    CI(0, 0, 5.5, GOLD_ACCENT, pktG, { stroke: NAVY_DEEP, 'stroke-width': 1.5 });

    const warnG = G({ 'data-self-tf': '1' }, stageG);
    PA('M -9 -14 L 5 -36 L 19 -14 Z', CORAL_ALERT, warnG);
    TX(5, -18, '!', 13, WHITE, warnG, { weight: 600 });
    R(-7, 4, 24, 5, CORAL_ALERT, 2, warnG);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const cyc = (t * 0.95) % 1;
      const bounceU = cyc < 0.65 ? (cyc / 0.65) : (1 - (cyc - 0.65) / 0.35);
      const px = lerp(-16, -4, easeOutCubic(bounceU));
      const py = 6 - Math.sin(bounceU * Math.PI) * 8;
      pktG.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ')');
      const wBob = Math.sin(t * 4.2) * 2.8;
      warnG.setAttribute('transform', 'translate(0,' + wBob.toFixed(1) + ')');
      docStackG.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.5) * 1.5).toFixed(1) + ')');
    });
  } else if (kind === 'b02_priority_gap_target') {
    // Blok 04: CS Agent with Slow Response Queue + Bullseye Priority Target Lock
    R(-62, -62, 124, 124, '#142652', 0, stageG);
    R(-62, 28, 124, 36, '#0C1838', 0, stageG);
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'cs_agent', 1, B, null, { withHeadset: true });

    const targG = G({ transform: 'translate(18, -4)', 'data-self-tf': '1' }, stageG);
    CI(0, 0, 25, WHITE, targG);
    CI(0, 0, 17, CORAL_ALERT, targG);
    CI(0, 0, 9.5, WHITE, targG);
    CI(0, 0, 4.5, CORAL_ALERT, targG);
    const arrowG = G({ 'data-self-tf': '1' }, targG);
    LN('M 26 -26 L 2 -2', GOLD_ACCENT, 3.5, arrowG, { 'stroke-linecap': 'round' });
    PA('M 0 0 L 10 -3 L 3 -10 Z', GOLD_ACCENT, arrowG);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const vib = Math.sin(t * 12) * 1.8;
      arrowG.setAttribute('transform', 'translate(' + vib.toFixed(1) + ',' + (-vib).toFixed(1) + ')');
      const scT = (0.95 + 0.06 * Math.sin(t * 3.2)).toFixed(3);
      targG.setAttribute('transform', 'translate(18, -4) scale(' + scT + ')');
    });
  } else if (kind === 'b03_crm_feature_upgrade') {
    // Blok 05 Left: Analyst upgrading CRM System UI with New Feature Module + Rising Speed Bars
    R(-62, -62, 124, 124, '#E8F7FA', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-6, -34, 54, 56, '#FFFFFF', 7, stageG, { stroke: '#2796A3', 'stroke-width': 1.8 });
    R(-6, -34, 54, 11, '#162956', 4, stageG);
    CI(1, -28.5, 2.2, CORAL_ALERT, stageG);
    CI(7, -28.5, 2.2, GOLD_ACCENT, stageG);
    CI(13, -28.5, 2.2, MINT_OK, stageG);

    const modPlugG = G({ 'data-self-tf': '1' }, stageG);
    R(0, -17, 22, 16, MINT_OK, 4, modPlugG);
    LN('M 7 -9 L 15 -9 M 11 -13 L 11 -5', NAVY_DEEP, 2.4, modPlugG, { 'stroke-linecap': 'round' });

    const bar1 = R(4, 5, 8, 13, '#2796A3', 2, stageG, { 'data-self-tf': '1' });
    const bar2 = R(16, -2, 8, 20, GOLD_ACCENT, 2, stageG, { 'data-self-tf': '1' });
    const bar3 = R(28, -12, 8, 30, MINT_OK, 2, stageG, { 'data-self-tf': '1' });

    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'analyst_m', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const dy = Math.sin(t * 3.0) * 2.8;
      modPlugG.setAttribute('transform', 'translate(0,' + dy.toFixed(1) + ')');
      const s = (0.86 + 0.16 * Math.sin(t * 3.6)).toFixed(3);
      bar3.setAttribute('transform', 'translate(0,' + ((1 - parseFloat(s)) * 18).toFixed(1) + ')');
    });
  } else if (kind === 'b03_omnichannel_hub') {
    // Blok 05 Right: CS Agent receiving Unified Omnichannel Customer Data Stream
    R(-62, -62, 124, 124, '#102148', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    const orbitRing = G({ transform: 'translate(16, -4)', 'data-self-tf': '1' }, stageG);
    LN('M 0 -28 L -24 14 L 24 14 Z', 'rgba(92, 225, 230, 0.40)', 2.0, orbitRing);
    CI(0, -28, 7.5, '#2796A3', orbitRing);
    CI(-24, 14, 7.5, GOLD_ACCENT, orbitRing);
    CI(24, 14, 7.5, MINT_OK, orbitRing);

    const cardG = G({ transform: 'translate(16, -4)', 'data-self-tf': '1' }, stageG);
    R(-15, -14, 30, 28, '#FFFFFF', 5, cardG);
    CI(0, -4, 5.5, '#2796A3', cardG);
    PA('M -9 9 C -9 3 9 3 9 9 Z', '#2796A3', cardG);

    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'cs_agent', 1, B, null, { withHeadset: true });

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      orbitRing.setAttribute('transform', 'translate(16, -4) rotate(' + ((t * 38) % 360).toFixed(1) + ')');
      const sc = (0.94 + 0.08 * Math.sin(t * 3.2)).toFixed(3);
      cardG.setAttribute('transform', 'translate(16, -4) scale(' + sc + ')');
    });
  } else if (kind === 'b03_chat_node') {
    R(-62, -62, 124, 124, '#EBF7FB', 0, stageG);
    const b1 = G({ 'data-self-tf': '1' }, stageG);
    R(-36, -28, 52, 22, '#2796A3', 8, b1);
    CI(-20, -17, 3, WHITE, b1); CI(-10, -17, 3, WHITE, b1); CI(0, -17, 3, WHITE, b1);
    const b2 = G({ 'data-self-tf': '1' }, stageG);
    R(-16, 4, 52, 22, MINT_OK, 8, b2);
    R(-6, 13, 32, 4, NAVY_DEEP, 2, b2);
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      b1.setAttribute('transform', 'translate(0,' + (Math.sin(t * 3.4) * 3.0).toFixed(1) + ')');
      b2.setAttribute('transform', 'translate(0,' + (Math.cos(t * 3.4) * 3.0).toFixed(1) + ')');
    });
  } else if (kind === 'b03_voice_node') {
    R(-62, -62, 124, 124, '#FFF8E6', 0, stageG);
    PA('M -28 6 C -28 -28 28 -28 28 6', 'none', stageG, { stroke: NAVY_DEEP, 'stroke-width': 6, 'stroke-linecap': 'round' });
    R(-34, 0, 10, 18, GOLD_ACCENT, 4, stageG);
    R(24, 0, 10, 18, GOLD_ACCENT, 4, stageG);
    const bars = [-12, -4, 4, 12].map((bx) => R(bx - 2.5, -10, 5, 20, '#2796A3', 2.5, stageG, { 'data-self-tf': '1' }));
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      bars.forEach((b, i) => {
        const sy = (0.45 + 0.65 * Math.abs(Math.sin(t * 5.2 + i * 0.9))).toFixed(2);
        b.setAttribute('transform', 'scale(1,' + sy + ')');
      });
    });
  } else if (kind === 'b03_meet_node') {
    R(-62, -62, 124, 124, '#E8FAF2', 0, stageG);
    R(-42, 18, 84, 8, '#162956', 3, stageG);
    const p1 = G({ 'data-self-tf': '1' }, stageG);
    CI(-20, -6, 10, '#2796A3', p1);
    PA('M -34 18 C -34 4 -6 4 -6 18 Z', '#2796A3', p1);
    const p2 = G({ 'data-self-tf': '1' }, stageG);
    CI(20, -6, 10, GOLD_ACCENT, p2);
    PA('M 6 18 C 6 4 34 4 34 18 Z', GOLD_ACCENT, p2);
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      p1.setAttribute('transform', 'translate(0,' + (Math.sin(t * 3.2) * 2.5).toFixed(1) + ')');
      p2.setAttribute('transform', 'translate(0,' + (Math.cos(t * 3.2) * 2.5).toFixed(1) + ')');
    });
  } else if (kind === 'b04_sop_workflow') {
    // Blok 06 Left: Nadia reviewing 3-Step SOP Board with Sliding Active Highlight Bar
    R(-62, -62, 124, 124, '#E8F6FA', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-4, -36, 52, 62, '#FFFFFF', 7, stageG);
    [
      { y: -22, c: '#2796A3' },
      { y:  -4, c: GOLD_ACCENT },
      { y:  14, c: MINT_OK }
    ].forEach((r) => {
      R(1, r.y - 6, 42, 12, '#F2F8FC', 3, stageG);
      CI(7, r.y, 3.5, r.c, stageG);
      R(14, r.y - 2, 24, 4, '#1A2D5C', 1.5, stageG);
    });
    const hlBox = R(-1, -29, 46, 14, 'none', 4, stageG, { stroke: MINT_OK, 'stroke-width': 2.4, 'data-self-tf': '1' });
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'nadia', 1, B);
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const cyc = (t * 0.9) % 3;
      const s0 = Math.floor(cyc);
      const s1 = (s0 + 1) % 3;
      const frac = easeInOutCubic(cyc - s0);
      const ty = lerp(s0 * 18, s1 * 18, frac);
      hlBox.setAttribute('transform', 'translate(0,' + ty.toFixed(1) + ')');
    });
  } else if (kind === 'b04_user_training') {
    // Blok 06 Right: CS Agent coached in front of Interactive Training Screen + Rising Skill Curve
    R(-62, -62, 124, 124, '#FFF9E8', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-4, -34, 52, 42, '#162956', 6, stageG);
    PA('M 4 -2 L 16 -14 L 28 -8 L 40 -24', 'none', stageG, { stroke: MINT_OK, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
    const badgeG = G({ transform: 'translate(22, 16)', 'data-self-tf': '1' }, stageG);
    PA('M -16 0 L 0 -9 L 16 0 L 0 9 Z', GOLD_ACCENT, badgeG);
    R(-9, 6, 18, 6, '#2796A3', 2, badgeG);
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'cs_agent', 1, B, null, { withHeadset: true });
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      badgeG.setAttribute('transform', 'translate(22,' + (16 + Math.sin(t * 3.0) * 2.8).toFixed(1) + ')');
    });
  } else if (kind === 'b09_gap_inventory') {
    // BLOK 13 STATION 1 (`1. Identifikasi Gap`): Analyst inspecting CRM Chat & Database Disconnect with Scanner Lens!
    R(-62, -62, 124, 124, '#E7F5FA', 0, stageG);
    R(-62, 28, 124, 36, '#152650', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Dual Diagnostic Panels on Right (`x = -8..48, y = -34..20`)
    const chatBox = G({ 'data-self-tf': '1' }, stageG);
    R(-6, -32, 24, 44, '#FFFFFF', 4, chatBox, { stroke: '#2796A3', 'stroke-width': 1.5 });
    R(-2, -25, 16, 6, '#2796A3', 2, chatBox);
    R(-2, -15, 13, 6, GOLD_ACCENT, 2, chatBox);
    R(-2, -5, 16, 6, CORAL_ALERT, 2, chatBox);

    const dbBox = G({ 'data-self-tf': '1' }, stageG);
    R(24, -32, 24, 44, '#162956', 4, dbBox);
    R(28, -25, 16, 6, '#2796A3', 2, dbBox);
    R(28, -15, 16, 6, '#2796A3', 2, dbBox);
    R(28, -5, 16, 6, CORAL_ALERT, 2, dbBox);

    // Pulsing Red Disconnect Alert & Scanning Magnifier Lens at `x = 21, y = -10`
    const gapRing = CI(21, -10, 9, 'rgba(255, 100, 115, 0.25)', stageG, { stroke: CORAL_ALERT, 'stroke-width': 2.0, 'data-self-tf': '1' });
    const lensG = G({ 'data-self-tf': '1' }, stageG);
    CI(21, -10, 12, 'none', lensG, { stroke: '#15254E', 'stroke-width': 2.6 });
    LN('M 29 -2 L 38 7', '#15254E', 3.6, lensG, { 'stroke-linecap': 'round' });

    // Animated CRM Analyst on Left (`x = -30, y = 62`)
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'analyst_m', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const lx = Math.sin(t * 2.8) * 6;
      const ly = Math.cos(t * 2.2) * 5;
      lensG.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')');
      const gr = (8 + 3.2 * Math.sin(t * 4.5)).toFixed(1);
      gapRing.setAttribute('r', gr);
      chatBox.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.4) * 1.8).toFixed(1) + ')');
      dbBox.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.4) * 1.8).toFixed(1) + ')');
    });
  } else if (kind === 'b09_priority_matrix') {
    // BLOK 13 STATION 2 (`2. Skala Prioritas`): Nadia Strategist ranking 2x2 Impact-Urgency Matrix & Locking #1 Priority
    R(-62, -62, 124, 124, '#FFF9E6', 0, stageG);
    R(-62, 28, 124, 36, '#172A58', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // 2x2 Priority Matrix Board on Right (`x = -6..48, y = -34..20`)
    R(-6, -34, 54, 54, '#FFFFFF', 6, stageG);
    R(21, -31, 24, 24, '#FFF0C2', 4, stageG);
    LN('M -2 -7 L 44 -7 M 21 -30 L 21 16', '#B8C9DC', 1.6, stageG);

    const n3 = CI(9, 5, 5, '#2796A3', stageG, { 'data-self-tf': '1' });
    const n2 = CI(9, -19, 6, MINT_OK, stageG, { 'data-self-tf': '1' });
    const n1G = G({ transform: 'translate(33, -19)', 'data-self-tf': '1' }, stageG);
    CI(0, 0, 9.5, GOLD_ACCENT, n1G, { stroke: CORAL_ALERT, 'stroke-width': 2.0 });
    CI(0, 0, 3.5, NAVY_DEEP, n1G);

    // Animated Nadia Strategist on Left (`x = -30, y = 62`)
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'nadia', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const sc1 = (0.90 + 0.18 * Math.sin(t * 3.8)).toFixed(3);
      n1G.setAttribute('transform', 'translate(33, -19) scale(' + sc1 + ')');
      n2.setAttribute('cy', (-19 + Math.sin(t * 3.0) * 2.2).toFixed(1));
      n3.setAttribute('cx', (9 + Math.cos(t * 2.8) * 2.2).toFixed(1));
    });
  } else if (kind === 'b09_tested_solution') {
    // BLOK 13 STATION 3 (`3. Solusi & Rekomendasi`): CS Agent & Customer Connected by Green Solution Bridge Module (0% overlapping text!)
    R(-62, -62, 124, 124, '#10224A', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Left CS Agent (`x = -33`) & Right Customer (`x = 33`) collaborating smoothly!
    spawnMiniCircleActor(stageG, -33, 62, 0.132, 'cs_agent', 1, B, null, { withHeadset: true });
    spawnMiniCircleActor(stageG,  33, 62, 0.132, 'customer_f', -1, B);

    // Top-Center Interlocking Green CRM Solution Bridge (`x = -18..+18, y = -32..-8`) with clean Checkmark (zero text overlap!)
    LN('M -28 -20 L 28 -20', GOLD_ACCENT, 2.8, stageG);
    const modG = G({ transform: 'translate(0, -20)', 'data-self-tf': '1' }, stageG);
    R(-16, -12, 32, 24, MINT_OK, 6, modG, { stroke: WHITE, 'stroke-width': 1.8 });
    PA('M -6 0 L -1 5 L 7 -4', 'none', modG, { stroke: NAVY_DEEP, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

    const pkt1 = CI(-24, -20, 3.8, GOLD_ACCENT, stageG);
    const pkt2 = CI(24, -20, 3.8, TEAL_LIGHT, stageG);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const dropY = -20 + Math.sin(t * 2.8) * 2.6;
      modG.setAttribute('transform', 'translate(0,' + dropY.toFixed(1) + ')');
      const u1 = (t * 0.9) % 1;
      const u2 = (t * 0.9 + 0.5) % 1;
      pkt1.setAttribute('cx', lerp(-28, 28, u1).toFixed(1));
      pkt1.setAttribute('opacity', (Math.sin(u1 * Math.PI) * 0.92).toFixed(3));
      pkt2.setAttribute('cx', lerp(-28, 28, u2).toFixed(1));
      pkt2.setAttribute('opacity', (Math.sin(u2 * Math.PI) * 0.92).toFixed(3));
    });
  } else if (kind === 'b10_master_report_core') {
    // Blok 14 Center: Raka & Open 4-Quadrant Master Recommendation Report + Animated Writing Pen
    R(-62, -62, 124, 124, '#102148', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    const docG = G({ transform: 'translate(14, -4)', 'data-self-tf': '1' }, stageG);
    R(-26, -32, 52, 60, '#FFFFFF', 7, docG);
    R(-20, -25, 18, 16, '#DDF3F8', 3, docG);
    R(2, -25, 18, 16, '#FFF3CC', 3, docG);
    R(-20, -5, 18, 16, '#E3F2FA', 3, docG);
    R(2, -5, 18, 16, '#DCF8EC', 3, docG);
    R(-20, 16, 40, 4.5, '#162956', 2, docG);
    const penG = G({ 'data-self-tf': '1' }, stageG);
    PA('M 20 10 L 38 -8 L 43 -3 L 25 15 Z', GOLD_ACCENT, penG);
    PA('M 18 17 L 20 10 L 25 15 Z', CORAL_ALERT, penG);
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'raka', 1, B);
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      docG.setAttribute('transform', 'translate(14,' + (-4 + Math.sin(t * 2.4) * 2.0).toFixed(1) + ')');
      const px = Math.sin(t * 3.6) * 6;
      const py = Math.cos(t * 3.6) * 3.5;
      penG.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ')');
    });
  } else if (kind === 'th05_accountability_shield') {
    // Blok 15 Center: Golden Accountability Shield & Signed Charter
    R(-62, -62, 124, 124, '#102148', 0, stageG);
    const shG = G({ 'data-self-tf': '1' }, stageG);
    PA('M 0 -44 L 38 -28 L 34 10 C 28 34 14 48 0 54 C -14 48 -28 34 -34 10 L -38 -28 Z', '#174A66', shG, {
      stroke: GOLD_ACCENT, 'stroke-width': 3.2
    });
    R(-18, -22, 36, 40, '#FFFFFF', 5, shG);
    R(-11, -13, 22, 4.5, '#2796A3', 2, shG);
    R(-11, -4, 16, 4.5, GOLD_ACCENT, 2, shG);
    CI(0, 10, 9, MINT_OK, shG);
    PA('M -4 10 L -1 13 L 5 7', 'none', shG, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linecap': 'round' });
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const sc = (0.95 + 0.06 * Math.sin(t * 2.8)).toFixed(3);
      shG.setAttribute('transform', 'scale(' + sc + ')');
    });
  } else if (kind === 'b11_handover_dispatch') {
    // Blok 16: Official Recommendation Folio Handover from Analyst to Executive & Customer
    R(-62, -62, 124, 124, '#102148', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    spawnMiniCircleActor(stageG, -30, 62, 0.140, 'raka', 1, B);
    R(18, -28, 28, 22, GOLD_ACCENT, 4, stageG);
    R(23, -20, 18, 3.5, NAVY_DEEP, 1.5, stageG);
    R(18, 4, 28, 22, MINT_OK, 4, stageG);
    R(23, 12, 18, 3.5, NAVY_DEEP, 1.5, stageG);
    const flyDoc = G({ 'data-self-tf': '1' }, stageG);
    R(-8, -10, 18, 22, '#FFFFFF', 3, flyDoc);
    R(-4, -5, 10, 3, '#2796A3', 1.5, flyDoc);
    CI(0, 4, 3.5, MINT_OK, flyDoc);
    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const u = (t * 0.9) % 1;
      const fx = lerp(-8, 20, easeInOutCubic(u));
      const fy = (Math.floor(t * 0.9) % 2 === 0) ? lerp(-2, -16, easeInOutCubic(u)) : lerp(-2, 14, easeInOutCubic(u));
      flyDoc.setAttribute('transform', 'translate(' + fx.toFixed(1) + ',' + fy.toFixed(1) + ')');
      flyDoc.setAttribute('opacity', (Math.sin(u * Math.PI) * 0.96).toFixed(3));
    });
  } else if (kind === 'th06_concrete_options') {
    // BLOK 17 PILLAR 1 (`1. Opsi Konkret - Terjemahan Temuan Gap`):
    // Real Use-Case Activity: CRM Analyst (`nadia`) at Strategy Board translating Red Gap Ticket into 3 Concrete Action Cards!
    R(-62, -62, 124, 124, '#E6F5FA', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Top-Center Input: Red Gap Finding Card (`!`) + Golden Conversion Arrow (`x = -12..+4, y = -38..-20`)
    const gapCardG = G({ 'data-self-tf': '1' }, stageG);
    R(-14, -38, 20, 18, '#FFE2E6', 4, gapCardG, { stroke: CORAL_ALERT, 'stroke-width': 1.5 });
    PA('M -4 -35 L 1 -25 L -9 -25 Z', CORAL_ALERT, gapCardG);
    PA('M 9 -31 L 15 -31 L 15 -34 L 21 -29 L 15 -24 L 15 -27 L 9 -27 Z', GOLD_ACCENT, stageG);

    // Right Output: 3 Concrete Action Option Cards (1: CRM Feature UI, 2: Data Integration Link, 3: SOP & Training) — Zero Overlapping Cursor!
    const opt1G = G({ 'data-self-tf': '1' }, stageG);
    R(4, -17, 44, 13, '#FFFFFF', 3.5, opt1G, { stroke: '#2796A3', 'stroke-width': 1.5 });
    CI(11, -10.5, 3.2, '#2796A3', opt1G);
    R(18, -13, 18, 4.5, '#2796A3', 2, opt1G);
    CI(41, -10.5, 3.2, MINT_OK, opt1G);

    const opt2G = G({ 'data-self-tf': '1' }, stageG);
    R(4, -1, 44, 13, '#FFFFFF', 3.5, opt2G, { stroke: GOLD_ACCENT, 'stroke-width': 1.5 });
    CI(11, 5.5, 3.2, GOLD_ACCENT, opt2G);
    R(18, 3, 18, 4.5, GOLD_ACCENT, 2, opt2G);
    CI(41, 5.5, 3.2, MINT_OK, opt2G);

    const opt3G = G({ 'data-self-tf': '1' }, stageG);
    R(4, 15, 44, 13, '#FFFFFF', 3.5, opt3G, { stroke: MINT_OK, 'stroke-width': 1.5 });
    CI(11, 21.5, 3.2, MINT_OK, opt3G);
    R(18, 19, 18, 4.5, '#162956', 2, opt3G);
    CI(41, 21.5, 3.2, MINT_OK, opt3G);

    // Animated CRM Analyst (`nadia`) on Left (`x = -29, y = 62`) actively presenting & pointing to the 3 concrete options
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'nadia', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      gapCardG.setAttribute('transform', 'translate(' + (Math.sin(t * 3.0) * 2.0).toFixed(1) + ', 0)');
      const s1 = Math.max(0, Math.sin(t * 3.2)) * 3.5;
      const s2 = Math.max(0, Math.sin(t * 3.2 - 2.1)) * 3.5;
      const s3 = Math.max(0, Math.sin(t * 3.2 - 4.2)) * 3.5;
      opt1G.setAttribute('transform', 'translate(' + s1.toFixed(1) + ', 0)');
      opt2G.setAttribute('transform', 'translate(' + s2.toFixed(1) + ', 0)');
      opt3G.setAttribute('transform', 'translate(' + s3.toFixed(1) + ', 0)');
    });
  } else if (kind === 'th06_feasibility_test') {
    // BLOK 17 PILLAR 2 (`2. Uji Kelayakan - Biaya, Kesiapan & Dampak CX`):
    // Real Use-Case Activity: Evaluator (`analyst_m`) testing Feasibility Balance Scale (Cost Coins vs System Gears) + Live CX Impact Screen!
    R(-62, -62, 124, 124, '#FFF9E8', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Top-Right Customer Experience (CX) Impact Screen (`x = -6..46, y = -38..-16`)
    const cxMonG = G({ 'data-self-tf': '1' }, stageG);
    R(-6, -38, 52, 21, '#14244E', 5, cxMonG);
    PA('M 0 -22 L 12 -27 L 22 -24 L 34 -32 L 41 -33', 'none', cxMonG, { stroke: MINT_OK, 'stroke-width': 2.5, 'stroke-linecap': 'round' });
    CI(41, -33, 3.0, GOLD_ACCENT, cxMonG);

    // Right-Center Active Balance Scale weighing Cost (Gold Coins) vs Readiness (System Gear) (`cx = 19, y = -6..25`)
    R(7, 21, 24, 5, '#2796A3', 2.5, stageG);
    R(17, -6, 4, 28, '#162956', 2, stageG);
    const beamG = G({ transform: 'translate(19, -5)', 'data-self-tf': '1' }, stageG);
    R(-24, -2, 48, 4, GOLD_ACCENT, 2, beamG);
    CI(0, 0, 4, '#162956', beamG);

    const leftPanG = G({ 'data-self-tf': '1' }, stageG);
    LN('M -1 -5 L -7 7 M -1 -5 L 5 7', '#6E88A8', 1.4, leftPanG);
    R(-9, 7, 16, 3.5, '#2796A3', 1.5, leftPanG);
    R(-6, 2, 10, 5, GOLD_ACCENT, 1.5, leftPanG);
    R(-4, -2, 7, 4, GOLD_ACCENT, 1.5, leftPanG);

    const rightPanG = G({ 'data-self-tf': '1' }, stageG);
    LN('M 39 -5 L 33 7 M 39 -5 L 45 7', '#6E88A8', 1.4, rightPanG);
    R(31, 7, 16, 3.5, MINT_OK, 1.5, rightPanG);
    const panGear = gearShape(rightPanG, 39, 0, 6.5, 2.8, 6, '#2796A3', WHITE);

    // Animated Evaluator (`analyst_m`) on Left (`x = -30, y = 62`) evaluating the scale & CX screen
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'analyst_m', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const tiltDeg = Math.sin(t * 2.6) * 7.5;
      const rad = (tiltDeg * Math.PI) / 180;
      const dy = Math.sin(rad) * 20;
      beamG.setAttribute('transform', 'translate(19, -5) rotate(' + tiltDeg.toFixed(2) + ')');
      leftPanG.setAttribute('transform', 'translate(0,' + (-dy).toFixed(1) + ')');
      rightPanG.setAttribute('transform', 'translate(0,' + dy.toFixed(1) + ')');
      panGear.setAttribute('transform', 'translate(39, 0) rotate(' + ((t * 60) % 360).toFixed(1) + ')');
      cxMonG.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.4) * 1.6).toFixed(1) + ')');
    });
  } else if (kind === 'th06_final_report') {
    // BLOK 17 PILLAR 3 (`3. Laporan Akhir - Rangkuman Utuh & Terukur`):
    // Real Use-Case Activity: Lead Specialist Raka (`raka`) signing & stamping the Open 2-Page Master Recommendation Report!
    R(-62, -62, 124, 124, '#10224A', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Open 2-Page Executive Recommendation Report on Right (`x = -8..48, y = -32..22`)
    const bookG = G({ 'data-self-tf': '1' }, stageG);
    R(-8, -32, 56, 52, '#2796A3', 6, bookG);
    R(-4, -28, 23, 44, '#FFFFFF', 3, bookG);
    R(21, -28, 23, 44, '#F5FBFF', 3, bookG);

    // Left Page: Mini Summary Blocks & 3 Priority Bars
    R(-1, -23, 8, 8, '#DDF3F8', 1.5, bookG);
    R(9, -23, 8, 8, '#FFF2C6', 1.5, bookG);
    R(-1, -2, 5, 12, '#2796A3', 1.2, bookG);
    R(6, -7, 5, 17, GOLD_ACCENT, 1.2, bookG);
    R(13, -11, 5, 21, MINT_OK, 1.2, bookG);

    // Right Page: Recommendation Lines + Animated Approval Stamp + Writing Golden Pen
    R(24, -21, 17, 3.5, '#162956', 1.2, bookG);
    R(24, -14, 14, 3.5, '#2796A3', 1.2, bookG);
    R(24, -7, 16, 3.5, '#6E88A8', 1.2, bookG);

    const stampG = G({ transform: 'translate(34, 6)', 'data-self-tf': '1' }, bookG);
    CI(0, 0, 7.5, MINT_OK, stampG);
    PA('M -3 0 L -0.5 2.5 L 3.5 -2.5', 'none', stampG, { stroke: WHITE, 'stroke-width': 2.0, 'stroke-linecap': 'round' });

    const penG = G({ 'data-self-tf': '1' }, stageG);
    PA('M 26 -10 L 42 -26 L 47 -21 L 31 -5 Z', GOLD_ACCENT, penG);
    PA('M 23 -3 L 26 -10 L 31 -5 Z', CORAL_ALERT, penG);

    // Animated Lead Specialist Raka (`raka`) on Left (`x = -29, y = 62`) presenting the final report
    spawnMiniCircleActor(stageG, -29, 62, 0.142, 'raka', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      bookG.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.4) * 1.8).toFixed(1) + ')');
      const wCyc = (t * 0.85) % 1;
      const px = Math.sin(wCyc * Math.PI * 2) * 6;
      const py = lerp(-8, 6, wCyc);
      penG.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ')');
      const stSc = (0.90 + 0.15 * Math.abs(Math.sin(t * 3.5))).toFixed(3);
      stampG.setAttribute('transform', 'translate(34, 6) scale(' + stSc + ')');
    });
  }
  return stageG;
}

function addOfficeMetaphorContour(parent, dPath, strokeCol, tStart, dur = 0.85, sw = 4.2) {
  const attrs = {
    stroke: strokeCol, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  };
  const p = PA(dPath, 'none', parent, attrs);
  ANIM((t) => {
    const u = easeOutCubic(clamp01((t - tStart) / Math.max(0.15, dur)));
    p.setAttribute('stroke-dashoffset', (1 - u).toFixed(3));
    p.setAttribute('opacity', (u <= 0.001 ? 0 : Math.min(1, u * 3.0)).toFixed(3));
  });
  return p;
}

function addOfficeKineticArcs(parent, cx, cy, col, tStart, dir = 1) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')', 'data-self-tf': '1' }, parent);
  const a1 = PA('M ' + (-36 * dir) + ' -24 Q 0 -46 ' + (36 * dir) + ' -12', 'none', g, {
    stroke: col, 'stroke-width': 3.6, 'stroke-linecap': 'round', pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });
  const a2 = PA('M ' + (-26 * dir) + ' 14 Q 0 34 ' + (30 * dir) + ' 6', 'none', g, {
    stroke: GOLD_ACCENT, 'stroke-width': 2.8, 'stroke-linecap': 'round', pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });
  ANIM((t) => {
    const dt = t - tStart;
    if (dt <= 0 || dt >= 1.15) {
      g.setAttribute('opacity', '0');
      return;
    }
    const u = clamp01(dt / 0.55);
    const fade = clamp01((1.15 - dt) / 0.45);
    g.setAttribute('opacity', fade.toFixed(3));
    a1.setAttribute('stroke-dashoffset', (1 - easeOutCubic(u)).toFixed(3));
    a2.setAttribute('stroke-dashoffset', (1 - easeOutCubic(clamp01((dt - 0.08) / 0.55))).toFixed(3));
  });
  return g;
}

function addTopicPopUpCard(stage, B, enterLt, exitLt, badgeStr, titleStr, accentCol = TEAL_LIGHT) {
  const host = stage.ui || stage.root;
  const wrap = G({ transform: 'translate(960, 76)', opacity: '0', 'data-self-tf': '1' }, host);
  const cardG = G({}, wrap);

  const cleanTitle = String(titleStr || 'Rekomendasi Penutupan Gap').trim();
  const cw = Math.max(480, Math.round(cleanTitle.length * 13.0 + 110));
  const ch = 60;
  const hw = cw / 2, hh = ch / 2;

  R(-hw, -hh, cw, ch, '#FFFFFF', 14, cardG, {
    filter: 'url(#cardShadow)'
  });
  CI(-hw + 22, 0, 6.5, accentCol, cardG);

  TX(6, 7, cleanTitle, 19.0, '#121E3E', cardG, { weight: 600, 'letter-spacing': '0.032em' });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) {
      wrap.setAttribute('opacity', '0');
      return;
    }
    const lt = t - B;
    if (lt < enterLt || lt > exitLt + 0.56) {
      wrap.setAttribute('opacity', '0');
      return;
    }
    const uIn = clamp01((lt - enterLt) / 0.52);
    const uOut = clamp01((lt - exitLt) / 0.52);
    const scIn = 0.96 + 0.04 * easeOutCubic(uIn);
    const scOut = 1.0 - 0.04 * easeInOutCubic(uOut);
    const sc = (lt < exitLt ? scIn : scOut).toFixed(3);
    const ty = (lt < exitLt ? (1 - easeInOutCubic(uIn)) * -12 : easeInOutCubic(uOut) * -10).toFixed(1);
    const op = (easeInOutCubic(uIn) * (1 - easeInOutCubic(uOut))).toFixed(3);

    wrap.setAttribute('opacity', op);
    wrap.setAttribute('transform', 'translate(960,' + (76 + parseFloat(ty)).toFixed(1) + ')');
    cardG.setAttribute('transform', 'scale(' + sc + ')');
  });
  return wrap;
}

/* ============================================================================
   BLOK 01 · TH01 (Slot 0: 0.0..15.0s | Video 00:00.00 – 00:10.37 · dur = 10.37s)
   VO (2.00s..9.83s): "Setelah kesenjangan diidentifikasi dan diprioritaskan, pekerjaan analisis sebenarnya belum selesai."
   ADEGAN PEMBUKA (LORONG KANTOR DIVISI MARKETING & CRM — RAKA BERJALAN TANPA HANDPHONE):
   - Raka berjalan menyusuri lorong kantor (`x = 175 -> 420 -> 725 -> 1520`) TANPA memegang handphone/tablet.
   - Di sepanjang lorong, kamera tracking mengikuti langkah Raka melewati 3 Stasiun Koridor dengan
     ilustrasi scene use-case nyata yang setiap elemennya teranimasikan:
     (1) `Gap Ditemukan ✓`, (2) `Prioritas Jelas ✓`, dan (3) Celah Terputus `Analisis Saja Tidak Cukup!`.
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_gap_and_priority_not_enough', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'office_corridor_tour_start');

  // Inside the glass corridor window on the left (`env.bgMid`), Nadia works at her desktop PC (`y = 715` window sill, no handphone!)
  const nadiaDesk = mkSeatedWorkstationActor(env.bgMid, 240, 715, 0.62, 'nadia', 1, { monCol: TEAL_LIGHT });

  // 3 Corridor Stations positioned cleanly along the upper corridor wall (`x = 740`, `x = 1120`, `x = 1500`, `y = 415` — 380px apart, 0% overlap with Raka!)
  const st1 = drawPedestalOrbitalStation(env.hero, 740, 415, 80, '#2796A3', 'TAHAP 01', 'Gap Ditemukan', 'Diagnosis Selesai', B + 2.03, false, 'check');
  drawUseCaseSceneInCircle(st1, 'th01_gap_found', 80, B, B + 2.03);

  const st2 = drawPedestalOrbitalStation(env.hero, 1120, 400, 80, GOLD_ACCENT, 'TAHAP 02', 'Prioritas Jelas', 'Skala Utama #1', B + 3.36, false, 'check');
  drawUseCaseSceneInCircle(st2, 'th01_priority_ranked', 80, B, B + 3.36);

  // Station 3 (`x = 1500, y = 415`): Broken Isometric Bridge Chasm + Red Alert Orbital (`Analisis Saja Tidak Cukup!`)
  const st3Wrap = G({ transform: 'translate(1500, 415)' }, env.hero);
  const st3PedL = drawIsoPedestal(st3Wrap, -68, 42, 76, 36, 22, '#FFEFF2', '#FAD0D8', '#E2A4B0', CORAL_ALERT, B + 5.48);
  const st3PedR = drawIsoPedestal(st3Wrap,  68, 42, 76, 36, 22, '#FFEFF2', '#FAD0D8', '#E2A4B0', CORAL_ALERT, B + 5.56);
  const st3OrbWrap = G({ transform: 'translate(0, -76)' }, st3Wrap);
  const st3OrbRev = REV(st3OrbWrap, B + 5.42, 0, 14);
  const st3Orb = G({ 'data-self-tf': '1' }, st3OrbRev);
  // Selective Focus Stroke on the primary warning orb + Animated Use-Case Scene inside the circle!
  CI(0, 0, 80, '#FFF2F4', st3Orb, { stroke: CORAL_ALERT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  drawUseCaseSceneInCircle(st3Orb, 'th01_analysis_not_enough', 80, B, B + 5.42);
  drawAnimCross(st3Orb, 62, -62, B + 6.15, 17, WHITE, CORAL_ALERT);

  // Clean Centered Editorial Card below the split pedestal (`y = +131` center, sibling inside `st3Wrap`, solid background without stroke!)
  const st3CardPos = G({ transform: 'translate(0, 131)' }, st3Wrap);
  const st3CardRev = REV(st3CardPos, B + 5.58, 0, 10);
  const st3CardFloat = G({ 'data-self-tf': '1' }, st3CardRev);
  R(-156, -33, 312, 66, '#14244E', 14, st3CardFloat, { filter: 'url(#cardShadow)' });
  TX(0, -6, 'Analisis Saja Tidak Cukup!', 17.5, WHITE, st3CardFloat, { weight: 600, 'letter-spacing': '0.03em' });
  TX(0, 17, 'Butuh Arah Tindak Lanjut', 13.8, '#C8DCF0', st3CardFloat, { weight: 400, 'letter-spacing': '0.025em' });

  addOfficeMetaphorContour(env.hero, 'M 832 339 L 1028 324', '#2796A3', B + 2.85, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 1212 324 L 1408 339', CORAL_ALERT, B + 5.15, 0.65, 4.5);

  // RAKA (100% HANDS-FREE — NO HANDPHONE/TABLET!) takes a calm opening stroll (`x = 260 -> 445`) on the floor (`y = 798`)
  const raka = mkInsightChar(env.hero, 260, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 2.00 && lt <= 9.78;
    const orbBob = (Math.sin(t * 2.5) * 3.5).toFixed(2);
    const cardBob = (Math.cos(t * 2.2) * 2.2).toFixed(2);
    st3Orb.setAttribute('transform', 'translate(0,' + orbBob + ')');
    st3CardFloat.setAttribute('transform', 'translate(0,' + cardBob + ')');

    animateOfficeTourRaka(raka, t, B, {
      walks: [
        { t0: B + 0.15, t1: B + 1.85, x0: 260, x1: 445, y0: 798, y1: 798 }
      ],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.05, dur: 0.70, pose: 'pointRight', manpu: '?' },
        { t: B + 3.40, dur: 0.75, pose: 'presentRight', manpu: '?' },
        { t: B + 5.45, dur: 0.75, pose: 'ponderChin', manpu: '?' },
        { t: B + 6.80, dur: 0.75, pose: 'pointRight', manpu: '?' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 3.40, dur: 0.85, pose: 'inspectMonitorSeated' },
      { t: B + 6.10, dur: 0.85, pose: 'typingSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 02 · B01 (Slot 1: 15.0..30.0s | Video 00:07.83 – 00:13.52 · dur = 5.69s)
   VO: "Daftar temuan yang rapi belum memberikan nilai apa pun jika berhenti tanpa arah tindak lanjut."
   CHARACTER SCENE LAYOUT B — FLIPPED RIGHT-SIDE INSPECTOR (`Raka on RIGHT x = 1545 facing LEFT`, Analyst on LEFT `x = 235`):
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_findings_without_options_zero_value', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'marketing_war_room_editorial', ['← KORIDOR UTAMA', '→ RUANG 02 · NAVIGASI']);

  const analystDesk = mkSeatedWorkstationActor(env.bgMid, 235, 745, 0.66, 'analyst_m', 1, { monCol: CORAL_ALERT });
  const raka = mkInsightChar(env.hero, 1545, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });

  // Left-Center (`x = 585, y = 410`): Floating 2.5D Layered Glass Finding Sheets (Each sheet staggered & animated, zero outer double-scale!)
  const stackG = G({ transform: 'translate(585, 410)' }, env.hero);
  drawIsoPedestal(stackG, 0, 95, 230, 36, 24, '#FFFFFF', '#DCEAF5', '#B9D2E6', '#2796A3', B + 0.25);
  const sheetFloatGs = [];
  [-52, -92, -132].forEach((ly, idx) => {
    const shWrap = G({ transform: 'translate(0,' + ly + ')' }, stackG);
    const shRev = REV(shWrap, B + 0.30 + idx * 0.14, 0, 12);
    const sh = G({ 'data-self-tf': '1' }, shRev);
    // Selective Focus Stroke ONLY on the top sheet (`idx === 2`); lower sheets are pure 2D flat + soft shadow!
    const shAttrs = { filter: 'url(#cardShadow)' };
    if (idx === 2) {
      shAttrs.stroke = GOLD_ACCENT;
      shAttrs['stroke-width'] = 2.6;
    }
    PA('M -102 0 L 0 -28 L 102 0 L 0 28 Z', idx === 2 ? '#FFFFFF' : '#F2F9FC', sh, shAttrs);
    LN('M -42 -4 L 20 -16 M -30 8 L 38 -6', '#2796A3', 3.2, sh, { 'stroke-linecap': 'round' });
    CI(48, 2, 7.0, MINT_OK, sh);
    sheetFloatGs.push({ el: sh, phase: idx * 0.85 });
  });
  drawEditorialRibbon(stackG, 0, 175, 290, 54, '', 'Daftar Temuan Rapi', 'Arsip Analisis Selesai', '#2796A3', B + 0.55, false, 'check');

  // Center Broken Track (`x = 890, y = 410`) + Upper Alert Card (`y = 225`, 0% overlap!)
  addOfficeMetaphorContour(env.hero, 'M 735 410 L 1030 410', CORAL_ALERT, B + 1.85, 0.70, 5.0);
  drawAnimCross(env.hero, 890, 410, B + 2.35, 22, WHITE, CORAL_ALERT);
  drawEditorialRibbon(env.hero, 890, 225, 340, 56, '', 'Tanpa Arah Tindak Lanjut', 'Terhenti di Meja Analisis', CORAL_ALERT, B + 2.95, true);

  // Right-Center (`x = 1195, y = 410`): Radial Zero-Meter Gauge right in front of Raka (`x = 1545`)!
  drawRadialGaugeDial(env.hero, 1195, 410, 86, CORAL_ALERT, 0.04, 'NILAI BISNIS: 0%', 'Belum Memberi Dampak', B + 1.65, false);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    for (let i = 0; i < sheetFloatGs.length; i++) {
      const sf = sheetFloatGs[i];
      const dy = (Math.sin(t * 2.6 + sf.phase) * 3.2).toFixed(2);
      sf.el.setAttribute('transform', 'translate(0,' + dy + ')');
    }
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.65, dur: 0.75, pose: 'pointLeft' },
        { t: B + 3.00, dur: 0.80, pose: 'ponderChin' },
        { t: B + 4.40, dur: 0.75, pose: 'presentLeft' }
      ]
    }, false);

    animateLeadPresenter(analystDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.65, dur: 0.85, pose: 'inspectMonitorSeated' },
      { t: B + 2.95, dur: 0.88, pose: 'idleWaitSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 03 · TH02 (Slot 2: 30.0..45.0s | Video 00:13.52 – 00:19.14 · dur = 5.62s)
   VO: "Di titik inilah analisis kesenjangan harus berubah menjadi rekomendasi yang bisa dijalankan."
   CHARACTER SCENE LAYOUT C — MEDIUM CLOSE-UP HERO & STANDING NADIA COLLABORATION (`Raka sc = 1.05 at x = 480, y = 920` + `Nadia Standing at x = 1560`):
=========================================================================== */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_compass', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 01 · TEMUAN', '→ RUANG 03 · OPSI']);

  // Medium Close-Up framing: Raka closer on Left (`x = 480, y = 918, sc = 1.05`) + Nadia standing on Right (`x = 1565, y = 798, sc = 0.90, facing = -1`)!
  const raka = mkInsightChar(env.hero, 480, 918, 1.05, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1565, 798, 0.90, 'nadia', -1, { withTablet: false, withPhone: false });

  // Center (`x = 1015, y = 430`): Kinetic Gyro-Compass Hub (Zero dashed ring — clean solid compass dial!)
  const gyroG = drawKineticOrbitalNode(env.hero, 1015, 430, 108, GOLD_ACCENT, '', 'Rekomendasi Dapat Dijalankan', 'Mengubah Analisis Menjadi Aksi Nyata', B + 1.45, true);
  CI(0, 0, 72, 'rgba(92, 225, 230, 0.14)', gyroG);
  const needleG = G({ 'data-self-tf': '1' }, gyroG);
  PA('M 0 -62 L 16 0 L 0 15 L -16 0 Z', MINT_OK, needleG);
  PA('M 0 62 L 13 0 L -13 0 Z', CORAL_ALERT, needleG);
  CI(0, 0, 11, GOLD_ACCENT, needleG);
  drawAnimCheck(gyroG, 82, -82, B + 2.65, 18, WHITE, MINT_OK);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.20 && lt <= 5.05;
    const lockU = easeOutBack(clamp01((lt - 1.85) / 1.10));
    const nRot = lerp(-52, 48, lockU) + Math.sin(t * 2.4) * 2.0;
    needleG.setAttribute('transform', 'rotate(' + nRot.toFixed(1) + ')');

    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'ponderChin', manpu: '?' },
        { t: B + 1.65, dur: 0.75, pose: 'pointRight' },
        { t: B + 2.85, dur: 0.75, pose: 'presentBoth' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 1.80, dur: 0.85, pose: 'presentLeft' },
      { t: B + 3.20, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 04 · B02 (Slot 3: 45.0..60.0s | Video 00:19.14 – 00:24.87 · dur = 5.73s)
   VO: "Rekomendasi penutupan kesenjangan menerjemahkan setiap kesenjangan yang sudah diprioritaskan
        menjadi opsi tindakan yang konkret."
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE (`Raka Left x = 255`, `Gap Prioritas #1 x = 575` -> `3 Visual Action Orbs x = 1135`, `Nadia Desk Right x = 1705`):
=========================================================================== */
{
  const B = 45.0;
  const s = createStage('b02_translate_prioritized_gap_to_options', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 02 · KOMPAS AKSI', '→ RUANG 04 · OPSI TEKNIS']);

  const raka = mkInsightChar(env.hero, 255, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1705, 798, 0.78, 'nadia', -1, { monCol: '#2796A3' });

  // Left Target Hub (`x = 575, y = 445`): Pedestal + Animated Use-Case Scene "Gap Prioritas #1"
  const gapOrb = drawPedestalOrbitalStation(env.hero, 575, 445, 86, GOLD_ACCENT, '', 'Gap Prioritas #1', 'Respons Layanan Lambat', B + 0.45, true, null);
  drawUseCaseSceneInCircle(gapOrb, 'b02_priority_gap_target', 86, B, B + 0.45);

  // 3 Smooth Conduit Paths (`x = 685 -> 975`)
  addOfficeMetaphorContour(env.hero, 'M 685 375 C 810 375 845 245 975 245', '#2796A3', B + 1.45, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 685 375 L 975 435', GOLD_ACCENT, B + 1.75, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 685 375 C 810 375 845 625 975 625', MINT_OK, B + 2.05, 0.65, 4.5);

  // 3 Visual Action Nodes (`x = 1045`, `y = 245 / 435 / 625`) with Animated Use-Case Mini-Scenes & Concise 2-Word Pills on Right (`x = 1295`)
  [
    { y: 245, kind: 'b03_crm_feature_upgrade', col: '#2796A3', t0: B + 1.95, title: '1. Fitur CRM', sub: 'Otomasi & Template', focus: false },
    { y: 435, kind: 'b03_omnichannel_hub',     col: GOLD_ACCENT, t0: B + 2.45, title: '2. Integrasi Data', sub: 'Sinkronisasi Saluran', focus: false },
    { y: 625, kind: 'b04_user_training',       col: MINT_OK,     t0: B + 2.95, title: '3. SOP & Tim', sub: 'Pelatihan Agen CS', focus: true }
  ].forEach((item) => {
    const rowG = G({ transform: 'translate(1045,' + item.y + ')' }, env.hero);
    const orbRev = REV(rowG, item.t0, -12, 0);
    const orbFloat = G({ 'data-self-tf': '1' }, orbRev);
    CI(0, 0, 56, '#FFFFFF', orbFloat, { stroke: item.col, 'stroke-width': item.focus ? 3.0 : 2.2, filter: 'url(#cardShadow)' });
    drawUseCaseSceneInCircle(orbFloat, item.kind, 52, B, item.t0);
    drawEditorialRibbon(env.hero, 1295, item.y, 330, 62, '', item.title, item.sub, item.col, item.t0 + 0.12, item.focus, 'check');
  });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.55, dur: 0.75, pose: 'pointRight' },
        { t: B + 3.10, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(nadiaDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 2.10, dur: 0.85, pose: 'presentLeft' },
      { t: B + 3.60, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 05 · B03 (Slot 4: 60.0..75.0s | Video 00:24.87 – 00:34.01 · dur = 9.14s)
   VO: "Opsi tersebut bisa berupa penambahan atau peningkatan fitur pada sistem CRM,
        perbaikan integrasi data antar saluran,"
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE (`Left: Gantry Crane Feature Upgrade x = 470` | `Center: Raka x = 960` | `Right: 360° Omnichannel Hub x = 1450`):
=========================================================================== */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 03 · OPSI TINDAKAN', '→ RUANG 05 · PELATIHAN TIM']);

  // LEFT MODULE (`x = 470, y = 465`): Gantry Crane + Feature Upgrade Orbital Station (`B + 0.65s`)
  const upgStage = G({ transform: 'translate(470, 465)' }, env.hero);
  const craneRev = REV(upgStage, B + 0.55, 0, -14);
  R(-165, -245, 330, 14, '#1A2D5E', 7, craneRev);
  const craneClawG = G({ transform: 'translate(0, -135)' }, craneRev);
  LN('M 0 -170 L 0 -50', GOLD_ACCENT, 4.6, craneClawG);
  PA('M -34 -32 L -15 -50 L 15 -50 L 34 -32', 'none', craneClawG, { stroke: GOLD_ACCENT, 'stroke-width': 4.0, 'stroke-linecap': 'round' });
  R(-108, -32, 216, 44, MINT_OK, 12, craneClawG, { filter: 'url(#cardShadow)' });
  TX(0, -4, 'FITUR BARU CRM', 13.5, NAVY_DEEP, craneClawG, { weight: 600, 'letter-spacing': '0.04em' });

  const featOrb = drawKineticOrbitalNode(upgStage, 0, 64, 84, '#2796A3', '', '1. Peningkatan Fitur', 'Kapabilitas Sistem Naik', B + 0.65, false);
  drawUseCaseSceneInCircle(featOrb, 'b03_crm_feature_upgrade', 84, B, B + 0.65);
  drawAnimCheck(featOrb, 66, -66, B + 2.35, 18, WHITE, MINT_OK);

  // CENTER presenter Raka (`x = 960, y = 798`) guiding attention from Left Module to Right Hub
  const raka = mkInsightChar(env.hero, 960, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });

  // RIGHT MODULE (`x = 1450, y = 465`): 360° Orbital Omnichannel Hub (`B + 4.95s`)
  const omniHub = G({ transform: 'translate(1450, 465)' }, env.hero);
  addOfficeMetaphorContour(omniHub, 'M -185 -175 L 0 64', '#2796A3', B + 4.95, 0.65, 4.0, false);
  addOfficeMetaphorContour(omniHub, 'M 0 -208 L 0 64', GOLD_ACCENT, B + 5.25, 0.65, 4.0, false);
  addOfficeMetaphorContour(omniHub, 'M 185 -175 L 0 64', MINT_OK, B + 5.55, 0.65, 4.0, false);
  const pkt1 = CI(-185, -175, 6.5, '#2796A3', omniHub, { opacity: '0' });
  const pkt2 = CI(0, -208, 6.5, GOLD_ACCENT, omniHub, { opacity: '0' });
  const pkt3 = CI(185, -175, 6.5, MINT_OK, omniHub, { opacity: '0' });

  const oChat = drawKineticOrbitalNode(omniHub, -185, -175, 46, '#2796A3', 'CHAT', '', '', B + 4.95, false);
  drawUseCaseSceneInCircle(oChat, 'b03_chat_node', 46, B, B + 4.95);

  const oVoice = drawKineticOrbitalNode(omniHub, 0, -208, 46, GOLD_ACCENT, 'VOICE', '', '', B + 5.30, false);
  drawUseCaseSceneInCircle(oVoice, 'b03_voice_node', 46, B, B + 5.30);

  const oMeet = drawKineticOrbitalNode(omniHub, 185, -175, 46, MINT_OK, 'TATAP MUKA', '', '', B + 5.65, false);
  drawUseCaseSceneInCircle(oMeet, 'b03_meet_node', 46, B, B + 5.65);

  const coreOrb = drawKineticOrbitalNode(omniHub, 0, 64, 84, MINT_OK, '', '2. Integrasi Saluran', 'Data Mengalir Utuh', B + 6.05, true);
  drawUseCaseSceneInCircle(coreOrb, 'b03_omnichannel_hub', 84, B, B + 6.05);
  drawAnimCheck(coreOrb, 66, -66, B + 7.05, 18, WHITE, MINT_OK);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const dropU = easeOutCubic(clamp01((lt - 0.90) / 1.35));
    const hoverY = lerp(-135, -68, dropU) + (lt > 2.25 ? Math.sin(t * 2.4) * 2.8 : 0);
    craneClawG.setAttribute('transform', 'translate(0,' + hoverY.toFixed(2) + ')');

    const pktGate = clamp01((lt - 5.10) / 0.35);
    const u1 = (t * 0.85) % 1;
    const u2 = (t * 0.85 + 0.33) % 1;
    const u3 = (t * 0.85 + 0.66) % 1;
    pkt1.setAttribute('cx', lerp(-185, 0, u1).toFixed(1));
    pkt1.setAttribute('cy', lerp(-175, 64, u1).toFixed(1));
    pkt1.setAttribute('opacity', (Math.sin(u1 * Math.PI) * 0.92 * pktGate).toFixed(3));
    pkt2.setAttribute('cx', '0');
    pkt2.setAttribute('cy', lerp(-208, 64, u2).toFixed(1));
    pkt2.setAttribute('opacity', (Math.sin(u2 * Math.PI) * 0.92 * pktGate).toFixed(3));
    pkt3.setAttribute('cx', lerp(185, 0, u3).toFixed(1));
    pkt3.setAttribute('cy', lerp(-175, 64, u3).toFixed(1));
    pkt3.setAttribute('opacity', (Math.sin(u3 * Math.PI) * 0.92 * pktGate).toFixed(3));

    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.25, dur: 0.75, pose: 'pointLeft' },
        { t: B + 4.75, dur: 0.75, pose: 'presentRight' },
        { t: B + 6.10, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
  });
}

/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:34.01 – 00:39.00 · dur = 4.99s)
   VO: "atau penyesuaian proses kerja dan pelatihan pengguna tanpa harus mengubah sistem itu sendiri."
   CHARACTER SCENE LAYOUT D — 3-CHARACTER COLLABORATIVE TRAINING WORKSHOP (`Nadia Left x = 265`, `Board Center x = 825`, `Raka Right x = 1410 facing LEFT`, `Agen CS Right x = 1705`):
=========================================================================== */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 04 · INTEGRASI', '→ RUANG 06 · ARSITEKTUR IT']);

  const agent1Desk = mkSeatedWorkstationActor(env.hero, 265, 798, 0.80, 'nadia', 1, { monCol: '#2796A3' });
  const raka = mkInsightChar(env.hero, 1410, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });
  const agent2Desk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.78, 'cs_agent', -1, { withHeadset: true, monCol: MINT_OK });

  // Orbital Node 1 (`x = 640, y = 390`, `B + 0.20s`): Penyesuaian SOP (Animated Use-Case Scene inside circle!)
  const sopOrb = drawKineticOrbitalNode(env.hero, 640, 390, 84, '#2796A3', '', 'Penyesuaian SOP', 'Alur 3 Langkah Rapi', B + 0.20, false);
  drawUseCaseSceneInCircle(sopOrb, 'b04_sop_workflow', 84, B, B + 0.20);
  drawAnimCheck(sopOrb, 65, -65, B + 1.15, 17, WHITE, MINT_OK);

  // Orbital Node 2 (`x = 1015, y = 390`, `B + 1.45s` — 375px apart!): Pelatihan Pengguna (Animated Use-Case Scene inside circle!)
  const trainOrb = drawKineticOrbitalNode(env.hero, 1015, 390, 84, GOLD_ACCENT, '', 'Pelatihan Pengguna', 'Pendampingan Tim Agen', B + 1.45, false);
  drawUseCaseSceneInCircle(trainOrb, 'b04_user_training', 84, B, B + 1.45);
  drawAnimCheck(trainOrb, 65, -65, B + 2.30, 17, WHITE, MINT_OK);

  // Bottom Editorial Shield Card (`x = 828, y = 655`, 0% overlap, focal emphasis card!)
  drawEditorialRibbon(env.hero, 828, 655, 510, 58, '', 'Tanpa Mengubah Sistem CRM', '', MINT_OK, B + 2.55, true, 'check');
  addOfficeMetaphorContour(env.hero, 'M 738 390 L 918 390', GOLD_ACCENT, B + 1.60, 0.85, 4.5);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.45, dur: 0.75, pose: 'pointLeft' },
        { t: B + 2.55, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);

    animateLeadPresenter(agent1Desk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.45, dur: 0.85, pose: 'presentRight' },
      { t: B + 2.80, dur: 0.85, pose: 'nodApproveSeated' },
      { t: B + 3.80, dur: 0.85, pose: 'typingSeated' }
    ], false);
    animateLeadPresenter(agent2Desk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.55, dur: 0.85, pose: 'inspectMonitorSeated' },
      { t: B + 2.65, dur: 0.85, pose: 'typingSeated' },
      { t: B + 3.85, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | Video 00:39.00 – 00:44.76 · dur = 5.76s)
   VO: "Tidak semua kesenjangan harus diselesaikan dengan membangun atau mengubah fitur,
        karena kustomisasi yang berlebihan justru dapat menambah biaya dan kerumitan pemeliharaan."
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE (`Raka Left x = 285`, `Tangled Custom Gears x = 710` -> `Heavy Maintenance Weight & Cost Gauge x = 1210`, `Analis IT Right x = 1625`):
=========================================================================== */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_complexity_risk', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'marketing_war_room_editorial', ['← RUANG 05 · PELATIHAN TIM', '→ RUANG 07 · KOMPARASI OPSI']);

  const raka = mkInsightChar(env.hero, 285, 798, 0.92, 'raka', 1, { withTablet: false, withPhone: false });
  const itAnalyst = mkInsightChar(env.hero, 1625, 798, 0.90, 'analyst_m', -1, { withTablet: false, withPhone: false });

  // Center-Left (`x = 710, y = 425`): Over-Customized CRM UI & Code Patch Orb (`B + 0.55s`)
  const gearOrb = drawKineticOrbitalNode(env.hero, 710, 425, 96, GOLD_ACCENT, '', 'Kustomisasi CRM Berlebih', 'Field Kustom & Ubah Kode Inti', B + 0.55, false);
  const crmWinG = G({ 'data-self-tf': '1' }, gearOrb);
  R(-54, -46, 108, 76, '#14244E', 8, crmWinG);
  R(-50, -32, 100, 58, '#FFF5F7', 5, crmWinG);
  CI(-42, -39, 2.5, CORAL_ALERT, crmWinG);
  CI(-34, -39, 2.5, GOLD_ACCENT, crmWinG);
  CI(-26, -39, 2.5, MINT_OK, crmWinG);
  // 4 Mandatory Custom Fields (`*`) inside CRM Form
  [-24, -4].forEach((ry) => {
    [-44, 4].forEach((rx) => {
      R(rx, ry, 40, 14, '#FFE0E6', 3, crmWinG);
      R(rx + 4, ry + 5, 22, 4, '#14244E', 1.5, crmWinG);
      CI(rx + 33, ry + 7, 3, CORAL_ALERT, crmWinG);
    });
  });
  // Overlapping `</> Patch Kode` Badge + Custom Gear
  R(-46, 14, 62, 22, '#122044', 5, crmWinG);
  TX(-15, 29, '</> KODE', 9.5, GOLD_ACCENT, crmWinG, { weight: 600 });
  const gear1 = gearShape( gearOrb, 34, 24, 22, 10, 7, CORAL_ALERT, '#152754');
  const gear2 = gearShape( gearOrb, 12, 38, 16,  7, 6, GOLD_ACCENT, '#152754');
  const gear3 = gearShape( gearOrb, 44, -2, 14,  6, 6, TEAL_LIGHT,  '#152754');

  addOfficeMetaphorContour(env.hero, 'M 830 425 L 1090 425', CORAL_ALERT, B + 1.65, 0.70, 5.0);

  // Center-Right (`x = 1210, y = 425`): Heavy Maintenance Weight Ball + Cost Coins Metaphor (`B + 1.95s`)
  const riskOrb = drawKineticOrbitalNode(env.hero, 1210, 425, 96, CORAL_ALERT, '', 'Biaya & Rawat Tinggi', 'Beban Pemeliharaan Naik', B + 1.95, true);
  // Visual Metaphor inside Circle: Heavy Iron Weight Ball ("BEBAN IT") + Stack of Gold Cost Coins
  const weightG = G({ 'data-self-tf': '1' }, riskOrb);
  PA('M -18 -46 C -18 -62 18 -62 18 -46', 'none', weightG, { stroke: '#162956', 'stroke-width': 5.0, 'stroke-linecap': 'round' });
  CI(0, -6, 42, '#162956', weightG);
  CI(-12, -20, 10, 'rgba(255,255,255,0.16)', weightG);
  TX(0, -2, 'BEBAN', 12.5, GOLD_ACCENT, weightG, { weight: 600, 'letter-spacing': '0.05em' });
  TX(0, 14, 'TINGGI', 11.5, WHITE, weightG, { weight: 600, 'letter-spacing': '0.05em' });
  // Stack of Cost Coins on Right Side of Orb
  R(30, 8, 28, 9, GOLD_ACCENT, 4, weightG);
  R(32, -3, 28, 9, '#FFE082', 4, weightG);
  R(28, -14, 28, 9, GOLD_ACCENT, 4, weightG);
  drawAnimCross(riskOrb, 74, -74, B + 2.85, 18, WHITE, CORAL_ALERT);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const wobble = Math.sin(t * 6.5) * 4.0;
    gear1.setAttribute('transform', 'translate(34,24) rotate(' + (t * 28 + wobble).toFixed(1) + ')');
    gear2.setAttribute('transform', 'translate(12,38) rotate(' + (-t * 34 - wobble).toFixed(1) + ')');
    gear3.setAttribute('transform', 'translate(44,-2) rotate(' + (t * 22 + wobble).toFixed(1) + ')');
    crmWinG.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.8) * 2.0).toFixed(1) + ')');
    weightG.setAttribute('transform', 'translate(0,' + (Math.sin(t * 3.2) * 2.5).toFixed(1) + ')');

    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.85, dur: 0.75, pose: 'pointRight' },
        { t: B + 3.40, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(itAnalyst, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 2.00, dur: 0.85, pose: 'ponder' },
      { t: B + 3.50, dur: 0.85, pose: 'presentLeft' }
    ], false);
  });
}

/* ============================================================================
   BLOK 08 · B06 (Slot 7: 105.0..120.0s | Video 00:44.76 – 00:56.81 · dur = 12.05s)
   VO: "Dalam banyak kasus, perbaikan alur kerja atau pendampingan tim jauh lebih efektif dan proporsional."
   CHARACTER ACTIVITY SPLIT-SCREEN COMPARISON (Zero Text-Wall / Zero Cognitive Overload!):
   - LEFT ZONE (`x = 505`): Nadia (Mentor) coaching Agen CS at workstation + Smooth 3-Step SOP Orb (`Alur Kerja & Pendampingan ✓` / `Efektif & Proporsional`).
   - CENTER (`x = 960, y = 445`): `VS` Medallion.
   - RIGHT ZONE (`x = 1415`): IT Analyst weighed down by Tangled Custom Gears & Heavy Maintenance Ball (`Kustomisasi Sistem Rumit ✕` / `Biaya & Beban Tinggi`).
=========================================================================== */
{
  const B = 105.0;
  const s = createStage('b06_proportional_workflow_vs_customization_split', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 06 · ARSITEKTUR IT', '→ RUANG 08 · RAPAT EVALUASI']);

  // Subtle Soft Split Backdrop Cards behind Left & Right Character Activity Zones (Pure solid fill, zero border stroke!)
  const leftBackdrop = G({ transform: 'translate(505, 505)' }, env.bgMid);
  const leftBackRev = REV(leftBackdrop, B + 0.35, -14, 0);
  R(-370, -345, 740, 620, 'rgba(232, 250, 243, 0.82)', 26, leftBackRev);

  const rightBackdrop = G({ transform: 'translate(1415, 505)' }, env.bgMid);
  const rightBackRev = REV(rightBackdrop, B + 4.85, 14, 0);
  R(-370, -345, 740, 620, 'rgba(255, 238, 242, 0.82)', 26, rightBackRev);

  // LEFT CHARACTER ACTIVITY (`Nadia` standing at `x = 240` mentoring `Agen CS` seated at `x = 735` — 100% clear of top text & center screen!)
  const nadiaMentor = mkInsightChar(env.hero, 240, 798, 0.86, 'nadia', 1, { withTablet: false, withPhone: false });
  const csTraineeDesk = mkSeatedWorkstationActor(env.hero, 735, 798, 0.76, 'cs_agent', -1, { withHeadset: true, monCol: MINT_OK });

  // Top-Left Concise Comparison Pill (`x = 505, y = 205` — 180px above Nadia & CS Agent heads, 0% overlap, 0% stroke!)
  drawEditorialRibbon(env.hero, 505, 205, 390, 58, '', 'Alur Kerja & Pendampingan', 'Efektif & Proporsional', MINT_OK, B + 0.55, true, 'check');

  // Left Visual CRM Screen (`x = 495, y = 365`): Clean 3-Step Standard CRM SOP Screen (0% overlap with Nadia `x = 240` or CS Agent `x = 735`!)
  const leftCrmWrap = G({ transform: 'translate(495, 365)' }, env.hero);
  const leftCrmRev = REV(leftCrmWrap, B + 0.80, 0, 12);
  const leftCrmFloat = G({ 'data-self-tf': '1' }, leftCrmRev);
  R(-115, -72, 230, 144, '#14244E', 14, leftCrmFloat, { filter: 'url(#cardShadow)' });
  R(-107, -44, 214, 108, '#F3FCF8', 9, leftCrmFloat);
  CI(-94, -58, 4, CORAL_ALERT, leftCrmFloat);
  CI(-82, -58, 4, GOLD_ACCENT, leftCrmFloat);
  CI(-70, -58, 4, MINT_OK, leftCrmFloat);
  TX(12, -54, 'SOP LAYANAN CRM', 10.5, WHITE, leftCrmFloat, { weight: 600, 'letter-spacing': '0.04em' });
  [
    { y: -32, lbl: '1. Cek Riwayat', col: '#2796A3' },
    { y:   0, lbl: '2. Pilih Template', col: GOLD_ACCENT },
    { y:  32, lbl: '3. Kirim Solusi', col: MINT_OK }
  ].forEach((stRow) => {
    R(-95, stRow.y, 190, 24, '#FFFFFF', 6, leftCrmFloat);
    CI(-81, stRow.y + 12, 6, stRow.col, leftCrmFloat);
    TX(-66, stRow.y + 16, stRow.lbl, 11.5, NAVY_DEEP, leftCrmFloat, { weight: 600, anchor: 'start' });
    CI(80, stRow.y + 12, 6.5, MINT_OK, leftCrmFloat);
  });
  drawAnimCheck(leftCrmFloat, 105, -62, B + 1.85, 16, WHITE, MINT_OK);

  // CENTER `VS` MEDALLION (`x = 960, y = 445` — solid fill, zero stroke!)
  const vsWrap = G({ transform: 'translate(960, 445)' }, env.hero);
  const vsRev = REV(vsWrap, B + 4.55, 0, 12);
  const vsG = G({ 'data-self-tf': '1' }, vsRev);
  CI(0, 0, 40, '#121E3E', vsG, { filter: 'url(#cardShadow)' });
  TX(0, 7, 'VS', 18.5, GOLD_ACCENT, vsG, { weight: 600, 'letter-spacing': '0.06em' });

  // RIGHT CHARACTER ACTIVITY (`Analis IT` standing at `x = 1635` facing left toward Over-Customized CRM Screen at `x = 1255` — 0% overlap!)
  const itOverloadChar = mkInsightChar(env.hero, 1635, 798, 0.86, 'analyst_m', -1, { withTablet: false, withPhone: false });

  // Top-Right Concise Comparison Pill (`x = 1415, y = 205` — aligned horizontally with Left Pill, 0% overlap, 0% stroke!)
  drawEditorialRibbon(env.hero, 1415, 205, 390, 58, '', 'Kustomisasi Sistem Rumit', 'Biaya & Beban Tinggi', CORAL_ALERT, B + 5.05, false, 'cross');

  // Right Visual CRM Over-Customization Station (`x = 1255, y = 395`):
  // Concrete CRM Context: Over-Customized CRM Form flooded with Mandatory Custom Fields (`*`), `</> Patch Kode` Terminal, & `4x Approval` Locks!
  const rightCrmWrap = G({ transform: 'translate(1255, 395)' }, env.hero);
  const rightCrmRev = REV(rightCrmWrap, B + 5.25, 0, 12);
  const rightCrmFloat = G({ 'data-self-tf': '1' }, rightCrmRev);
  R(-145, -92, 290, 184, '#14244E', 14, rightCrmFloat, { filter: 'url(#cardShadow)' });
  R(-137, -62, 274, 146, '#FFF5F7', 9, rightCrmFloat);
  CI(-124, -77, 4, CORAL_ALERT, rightCrmFloat);
  CI(-112, -77, 4, GOLD_ACCENT, rightCrmFloat);
  CI(-100, -77, 4, MINT_OK, rightCrmFloat);
  TX(10, -73, 'FORM CRM · +25 FIELD KUSTOM *', 10.5, '#FFD0D8', rightCrmFloat, { weight: 600, 'letter-spacing': '0.035em' });

  // 6 Red-Highlighted Mandatory Custom Input Boxes (`Field Kustom *`) inside the CRM Screen
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    for (let cIdx = 0; cIdx < 2; cIdx++) {
      const bx = -126 + cIdx * 130;
      const by = -50 + rIdx * 34;
      const fNum = rIdx * 2 + cIdx + 1;
      R(bx, by, 122, 26, '#FFE0E6', 5, rightCrmFloat);
      TX(bx + 10, by + 17, 'Field Kustom #' + fNum + ' *', 10.2, '#9E1B34', rightCrmFloat, { weight: 600, anchor: 'start' });
    }
  }

  // Bottom Bar inside CRM Screen: `</> Patch Kode Inti` + `4x Approval Lock`
  R(-126, 52, 134, 24, '#122044', 6, rightCrmFloat);
  TX(-59, 68, '</> Ubah Kode Inti', 10.0, GOLD_ACCENT, rightCrmFloat, { weight: 600 });
  R(16, 52, 110, 24, CORAL_ALERT, 6, rightCrmFloat);
  TX(71, 68, '4x Approval !', 10.0, WHITE, rightCrmFloat, { weight: 600 });
  drawAnimCross(rightCrmFloat, 135, -82, B + 6.15, 17, WHITE, CORAL_ALERT);

  // Physical Heavy Maintenance Ball ("BEBAN RAWAT") + Gold Cost Coins below the CRM Screen (`x = 1255, y = 665`)
  const heavyBallWrap = G({ transform: 'translate(1255, 665)' }, env.hero);
  const heavyBallRev = REV(heavyBallWrap, B + 5.65, 0, 14);
  const heavyBallG = G({ 'data-self-tf': '1' }, heavyBallRev);
  PA('M -18 -56 C -18 -72 18 -72 18 -56', 'none', heavyBallG, { stroke: '#162956', 'stroke-width': 5.0, 'stroke-linecap': 'round' });
  CI(0, 0, 52, '#162956', heavyBallG, { filter: 'url(#cardShadow)' });
  CI(-16, -18, 12, 'rgba(255,255,255,0.15)', heavyBallG);
  TX(0, -4, 'BEBAN', 13.0, GOLD_ACCENT, heavyBallG, { weight: 600, 'letter-spacing': '0.05em' });
  TX(0, 14, 'RAWAT', 12.5, WHITE, heavyBallG, { weight: 600, 'letter-spacing': '0.05em' });
  // Stack of Cost Coins next to Maintenance Ball
  R(62, 18, 36, 11, GOLD_ACCENT, 4, heavyBallG);
  R(65,  5, 36, 11, '#FFE082', 4, heavyBallG);
  R(60, -8, 36, 11, GOLD_ACCENT, 4, heavyBallG);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const vsSc = (0.96 + 0.05 * Math.sin(t * 3.2)).toFixed(3);
    vsG.setAttribute('transform', 'scale(' + vsSc + ')');
    leftCrmFloat.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.4) * 2.4).toFixed(1) + ')');
    rightCrmFloat.setAttribute('transform', 'translate(0,' + (Math.cos(t * 2.6) * 2.4).toFixed(1) + ')');
    heavyBallG.setAttribute('transform', 'translate(0,' + (Math.sin(t * 2.8) * 2.2).toFixed(1) + ')');

    animateLeadPresenter(nadiaMentor, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
      { t: B + 1.50, dur: 0.85, pose: 'pointRight' },
      { t: B + 3.20, dur: 0.85, pose: 'confident' }
    ], false);
    animateLeadPresenter(csTraineeDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.80, dur: 0.85, pose: 'nodApproveSeated' },
      { t: B + 3.50, dur: 0.85, pose: 'typingSeated' }
    ], false);
    animateLeadPresenter(itOverloadChar, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.20, dur: 0.85, pose: 'presentLeft' },
      { t: B + 6.80, dur: 0.85, pose: 'ponder' }
    ], false);
  });
}

/* ============================================================================
   BLOK 09 · TH03 (Slot 8: 120.0..135.0s | Video 00:56.81 – 01:03.14 · dur = 6.33s)
   VO: "Karena itu, setiap opsi yang diusulkan perlu dinilai kelayakannya terlebih dahulu."
   CHARACTER SCENE LAYOUT E — OVER-THE-SHOULDER EXECUTIVE BOARDROOM (`Foreground Audience`, `Visual Funnel Easel Left x = 675`, `Raka Right x = 1310 facing LEFT`):
=========================================================================== */
{
  const B = 120.0;
  const s = createStage('th03_feasibility_assessment_gate_ots', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'marketing_war_room_editorial', ['← RUANG 07 · KOMPARASI', '→ RUANG 09 · EVALUASI']);

  const boardWrapG = G({ transform: 'translate(675, 435)' }, env.hero);
  const boardFrameRev = REV(boardWrapG, B + 0.35, -14, 0);
  const boardFrameFloat = G({ 'data-self-tf': '1' }, boardFrameRev);
  LN('M -155 245 L -180 355 M 155 245 L 180 355', '#151F3D', 14, boardFrameFloat, { 'stroke-linecap': 'round' });
  R(-180, 295, 360, 8, '#2796A3', 4, boardFrameFloat);
  R(-275, -255, 550, 510, '#FFFFFF', 22, boardFrameFloat, {
    filter: 'url(#cardShadow)'
  });

  // Visual 3-Stage Feasibility Funnel inside Easel (Clean visual metaphor + concise 2-word labels!)
  PA('M -205 -165 L 205 -165 L 95 25 L -95 25 Z', 'rgba(39, 150, 163, 0.14)', boardFrameFloat);
  R(-95, 25, 190, 85, 'rgba(245, 183, 49, 0.20)', 10, boardFrameFloat);

  // Top Stage (`y = -185`): 3 Candidate Option Dots entering Funnel + Label `1. Opsi Solusi`
  CI(-95, -185, 20, '#2796A3', boardFrameFloat);
  CI(  0, -195, 20, GOLD_ACCENT, boardFrameFloat);
  CI( 95, -185, 20, MINT_OK, boardFrameFloat);
  drawEditorialRibbon(boardWrapG, 0, -105, 340, 56, '01', 'Opsi Solusi', 'Kandidat Penutup Gap', '#2796A3', B + 1.15, false);

  // Middle Stage (`y = 10`): Feasibility Filter Sieve + Label `2. Saringan Uji`
  drawEditorialRibbon(boardWrapG, 0, 15, 340, 56, '02', 'Uji Kelayakan', 'Saringan Evaluasi', GOLD_ACCENT, B + 2.15, false);

  // Bottom Stage (`y = 145`): Verified Output Orb + Label `3. Lolos Seleksi ✓`
  drawEditorialRibbon(boardWrapG, 0, 145, 360, 60, '03', 'Layak Diajukan', 'Lolos Uji Kelayakan', MINT_OK, B + 3.25, true, 'check');

  const raka = mkInsightChar(env.hero, 1310, 798, 0.96, 'raka', -1, { gazeTarget: 'left_audience', withTablet: false, withPhone: false });

  const fgPlaneG = G({}, s.fgBokeh);
  R(270 - 107, 900, 214, 190, '#101935', 38, fgPlaneG);
  R(1645 - 107, 907, 214, 190, '#101935', 38, fgPlaneG);

  const colleague = createPerfectedChar(fgPlaneG, 270, 1395, 1.44, { role: 'raka', back: true });
  colleague.customRig = true;
  if (colleague.backHalo) colleague.backHalo.setAttribute('display', 'none');
  if (colleague.floorShadow) colleague.floorShadow.setAttribute('display', 'none');
  if (colleague.place) colleague.place.removeAttribute('filter');
  if (colleague.Lthigh && colleague.Lthigh.el) colleague.Lthigh.el.setAttribute('display', 'none');
  if (colleague.Rthigh && colleague.Rthigh.el) colleague.Rthigh.el.setAttribute('display', 'none');
  if (colleague.head && colleague.head.el) {
    colleague.head.el.querySelectorAll('[stroke]').forEach((el) => el.remove());
  }

  const nadiaOts = createPerfectedChar(fgPlaneG, 1645, 1402, 1.43, { role: 'nadia', back: true });
  nadiaOts.customRig = true;
  if (nadiaOts.backHalo) nadiaOts.backHalo.setAttribute('display', 'none');
  if (nadiaOts.floorShadow) nadiaOts.floorShadow.setAttribute('display', 'none');
  if (nadiaOts.place) nadiaOts.place.removeAttribute('filter');
  if (nadiaOts.Lthigh && nadiaOts.Lthigh.el) nadiaOts.Lthigh.el.setAttribute('display', 'none');
  if (nadiaOts.Rthigh && nadiaOts.Rthigh.el) nadiaOts.Rthigh.el.setAttribute('display', 'none');
  if (nadiaOts.head && nadiaOts.head.el) {
    nadiaOts.head.el.querySelectorAll('[stroke]').forEach((el) => el.remove());
  }

  PA('M -120 1038 L 2040 1044 L 2040 1160 L -120 1160 Z', '#17223B', fgPlaneG);
  PA('M -120 1038 L 2040 1044 L 2040 1050 L -120 1044 Z', '#2796A3', fgPlaneG, { opacity: 0.65 });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.25 && lt <= 5.95;
    const bBob = (Math.sin(t * 2.1) * 1.8).toFixed(2);
    boardFrameFloat.setAttribute('transform', 'translate(0,' + bBob + ')');
    if (colleague.head) {
      colleague.head.ty = -114 + Math.sin(t * 1.9) * 1.5;
      colleague.head.r = Math.sin(t * 1.3) * 1.4;
      colleague.head.apply();
    }
    if (nadiaOts.head) {
      nadiaOts.head.ty = -126 + Math.cos(t * 1.8) * 1.5;
      nadiaOts.head.r = Math.cos(t * 1.4) * -1.4;
      nadiaOts.head.apply();
    }
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'pointLeft' },
        { t: B + 2.05, dur: 0.85, pose: 'presentLeft' },
        { t: B + 3.40, dur: 0.85, pose: 'presentBoth' }
      ]
    }, speaking);
  });
}
