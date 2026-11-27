/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   PART 1: SHARED HELPERS + BLOCKS B01..B06 (SLOT_STRIDE = 45.0s)
   - Bespoke Architectural Studio & Blueprint Metaphor ("Gambar Rumah Indah -> Denah, Ukuran, Anggaran")
   - NusaNet Priority Follow-Through (#1 Alur Aktivasi & #2 Pelatihan Petugas -> Penjualan, Operasi, Keuangan)
   - Multi-Angle Cinematography (OTS Architect Easel & Blueprint Table, Courtyard 6 Foundation Pillars,
     Top-Down 5-Element Blueprint + Zoom-In, 4-Stage Collaborative Target Relay,
     5-Factor Precision Balance + 39% Global AI Survey + Sub-Floor X-Ray Hidden Cost,
     2-City Pilot Testbed + 4-Quadrant Stakeholder Map)
============================================================================ */

const rootSvg = document.getElementById('v2HudRoot') || document.getElementById('scene') || worldRoot;
const masterDefsGlobal = document.getElementById('masterDefs') || rootSvg;
const SLOT_STRIDE = 45.0;

const _origTX = TX;
const TX_Compat = function(x, y, text, size, a5, a6, a7, a8, a9) {
  if (typeof a5 === 'number') {
    const weight = a5;
    const fill = a6;
    const parent = a7 || worldRoot;
    const anchor = typeof a8 === 'string' ? a8 : 'middle';
    const extra = (a9 && typeof a9 === 'object') ? a9 : ((a8 && typeof a8 === 'object') ? a8 : {});
    return _origTX(x, y, text, size, fill, parent, { weight, anchor, ...extra });
  }
  return _origTX(x, y, text, size, a5, a6 || worldRoot, a7 || {});
};

const _origDrawSolidPill = drawSolidPill;
drawSolidPill = function(parent, x, y, textStr, bgCol, txtCol, arg7, arg8, arg9, arg10) {
  if (typeof arg8 === 'number') {
    return _origDrawSolidPill(parent, x, y, textStr, bgCol, txtCol, arg8, { size: arg7 || 20, tExit: arg9 || null, padX: arg10 || 24 });
  }
  return _origDrawSolidPill(parent, x, y, textStr, bgCol, txtCol, arg7, arg8 || {});
};

const _origDrawAnimCheck = drawAnimCheck;
drawAnimCheck = function(parent, x, y, a4, a5, a6, a7) {
  if (typeof a6 === 'number') {
    return _origDrawAnimCheck(parent, x, y, a6, a4 || 20, a5 || '#FFFFFF', KK.MINT_VIVID);
  }
  return _origDrawAnimCheck(parent, x, y, a4, a5, a6, a7);
};

function subSceneEnv(lt, tIn, tOut, fadeIn = 0.28, fadeOut = 0.26) {
  const uIn = tIn <= 0.001 ? 1.0 : easeInOutCubic(clamp01((lt - tIn) / fadeIn));
  const uOut = tOut === null || tOut === undefined ? 1.0 : (1.0 - easeInOutCubic(clamp01((lt - tOut) / fadeOut)));
  return clamp01(uIn * uOut);
}

function setActVis(el, op, cx = 960, cy = 515, zoomDelta = 0.025) {
  if (!el) return;
  if (op <= 0.012) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';
  el.setAttribute('opacity', op.toFixed(3));
  if (zoomDelta > 0 && op < 0.999) {
    const sc = lerp(1.0 - zoomDelta, 1.0, op);
    el.setAttribute('transform', 'translate(' + cx + ',' + cy + ') scale(' + sc.toFixed(4) + ') translate(' + (-cx) + ',' + (-cy) + ')');
  } else {
    el.removeAttribute('transform');
  }
}

function animPop(el, cx, cy, lt, t0, dur = 0.34, liftY = 14) {
  if (!el) return;
  if (lt < t0) {
    el.setAttribute('opacity', '0');
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';
  const w = clamp01((lt - t0) / dur);
  if (w >= 1.0) {
    el.setAttribute('opacity', '1');
    el.removeAttribute('transform');
    return;
  }
  const sc = Math.max(0.01, lerp(0.56, 1.0, backOutC(w, 1.32)));
  const dy = lerp(liftY, 0, backOutC(w, 1.22));
  el.setAttribute('opacity', easeOutCubic(Math.min(1, w * 1.5)).toFixed(3));
  el.setAttribute(
    'transform',
    'translate(' + cx.toFixed(1) + ',' + (cy + dy).toFixed(1) + ') scale(' + sc.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
  );
}

function applyTeknisiSafetyGear(charObj) {
  if (!charObj || !charObj.torso || !charObj.torso.el) return;
  const tEl = charObj.torso.el;
  const vestG = G({}, null);
  const frontRef = (charObj.Larm && charObj.Larm.el && charObj.Larm.el.parentNode === tEl)
    ? charObj.Larm.el
    : ((charObj.head && charObj.head.el && charObj.head.el.parentNode === tEl) ? charObj.head.el : null);
  if (frontRef) tEl.insertBefore(vestG, frontRef);
  else tEl.appendChild(vestG);
  PA('M -46 -140 L -18 -140 L -14 8 L -58 8 L -54 -96 Z', '#FF9F43', vestG);
  PA('M 18 -140 L 46 -140 L 54 -96 L 58 8 L 14 8 Z', '#FF9F43', vestG);
  R(-55, -52, 40, 10, KK.GOLD_WARM, 4, vestG);
  R(15, -52, 40, 10, KK.GOLD_WARM, 4, vestG);
  if (charObj.head && charObj.head.el) {
    const hatG = G({ transform: 'translate(0, -118)' }, charObj.head.el);
    PA('M -68 8 C -66 -46 66 -46 68 8 Z', KK.GOLD_WARM, hatG);
    R(-16, -40, 32, 44, '#FFE599', 10, hatG);
    R(-78, 4, 156, 12, '#F0A500', 6, hatG);
  }
}

function mkLu3Actor(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const ch = mkInsightChar(parent, x, y, sc, role, facing, {
    ...opts,
    withTablet: false,
    withClipboard: false,
    withPhone: false,
    glasses: opts.glasses !== undefined ? opts.glasses : (role === 'raka' || role === 'nadia')
  });
  if (!ch || !ch.place) return ch;
  ch.place.setAttribute('data-actor-box', '1');
  stripAllStrokes(ch.place);
  if (role === 'teknisi' && opts.helmet === true) {
    applyTeknisiSafetyGear(ch);
  }

  const browHost = ch.__headTurnG || (ch.head && ch.head.el);
  if (browHost) {
    const lx = -25.5, rx = 25.5, by = -69.5;
    const browWrap = G({ opacity: '0', 'data-keep-facial-detail': '1' }, browHost);
    if (ch.lidHalfG && ch.lidHalfG.parentNode === browHost) {
      browHost.insertBefore(browWrap, ch.lidHalfG);
    }
    R(lx - 13, by - 6.5, (rx - lx) + 26, 10.5, '#FDFEFE', 4, browWrap);
    const bWorried = G({ opacity: '0' }, browWrap);
    PA('M ' + (lx - 11) + ' ' + (by + 2.2) + ' L ' + (lx + 10) + ' ' + (by - 3.8) + ' L ' + (lx + 10) + ' ' + (by - 0.2) + ' L ' + (lx - 11) + ' ' + (by + 5.2) + ' Z', '#1F2855', bWorried);
    PA('M ' + (rx - 10) + ' ' + (by - 3.8) + ' L ' + (rx + 11) + ' ' + (by + 2.2) + ' L ' + (rx + 11) + ' ' + (by + 5.2) + ' L ' + (rx - 10) + ' ' + (by - 0.2) + ' Z', '#1F2855', bWorried);
    const bHappy = G({ opacity: '0' }, browWrap);
    PA('M ' + (lx - 11) + ' ' + (by + 0.5) + ' Q ' + lx + ' ' + (by - 6.8) + ' ' + (lx + 10) + ' ' + (by + 0.5) + ' L ' + (lx + 9.5) + ' ' + (by + 3.6) + ' Q ' + lx + ' ' + (by - 3.2) + ' ' + (lx - 10.5) + ' ' + (by + 3.6) + ' Z', '#1F2855', bHappy);
    PA('M ' + (rx - 10) + ' ' + (by + 0.5) + ' Q ' + rx + ' ' + (by - 6.8) + ' ' + (rx + 11) + ' ' + (by + 0.5) + ' L ' + (rx + 10.5) + ' ' + (by + 3.6) + ' Q ' + rx + ' ' + (by - 3.2) + ' ' + (rx - 9.5) + ' ' + (by + 3.6) + ' Z', '#1F2855', bHappy);
    ch.__brows = { wrap: browWrap, worried: bWorried, happy: bHappy };
  }
  return ch;
}

function lockMouthIfSilent(ch, isSpeaking) {
  if (!ch) return;
  ch.__mouthGesture = isSpeaking ? null : { mode: 'closed', amt: 0 };
}

function applyActorMood(ch, t, mood = 'neutral', opts = {}) {
  if (!ch) return;
  const isVoSpeaker = Boolean(opts.isSpeaking && ch.__role === 'raka');
  const b = ch.__brows;
  if (b) {
    if (mood === 'neutral' || mood === 'focused') {
      b.wrap.setAttribute('opacity', '0');
    } else {
      b.wrap.setAttribute('opacity', '1');
      b.worried.setAttribute('opacity', (mood === 'worried' || mood === 'skeptical') ? '1' : '0');
      b.happy.setAttribute('opacity', (mood === 'happy' || mood === 'proud' || mood === 'relieved') ? '1' : '0');
    }
  }
  if (!isVoSpeaker) {
    if (mood === 'worried' || mood === 'skeptical') ch.__mouthGesture = { mode: 'frown', amt: 0.72 };
    else if (mood === 'happy' || mood === 'proud' || mood === 'relieved') ch.__mouthGesture = { mode: 'smile', amt: 0.78 };
    else ch.__mouthGesture = { mode: 'closed', amt: 0 };
  } else {
    ch.__mouthGesture = null;
  }
}

function animateWalkClean(ch, t, x0, x1, yFloor, sc, tStart, walkDur, walkPose, endPose, isSpeaking, stageStartT, opacityVal = 1.0) {
  if (!ch) return;
  lockMouthIfSilent(ch, isSpeaking);
  const dt = t - tStart;
  const walkEnv = clamp01(dt / 0.22) * clamp01((walkDur - dt) / 0.24);
  const poseTimeline = [
    { t: stageStartT, dur: 0, pose: walkPose || 'neutral' },
    { t: tStart + walkDur - 0.16, dur: 0.34, pose: endPose || 'presentRight' }
  ];
  const resetLegs = () => {
    ['Lthigh', 'Rthigh', 'Lshin', 'Rshin'].forEach((k) => {
      if (ch[k]) { ch[k].r = 0; ch[k].apply(); }
    });
  };
  if (dt <= 0) {
    setCharPosAndOpacity(ch, x0, yFloor, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    resetLegs();
  } else if (dt < walkDur) {
    const u = easeInOutCubic(clamp01(dt / walkDur));
    const curX = lerp(x0, x1, u);
    const stridePh = dt * 7.4;
    const bounceY = -Math.abs(Math.sin(stridePh)) * 6.4 * walkEnv;
    setCharPosAndOpacity(ch, curX, yFloor + bounceY, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    if (ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin) {
      const sw = Math.sin(stridePh) * 18.0 * walkEnv;
      ch.Lthigh.r = sw; ch.Lthigh.apply();
      ch.Rthigh.r = -sw; ch.Rthigh.apply();
      ch.Lshin.r = Math.max(0, -sw * 0.58); ch.Lshin.apply();
      ch.Rshin.r = Math.max(0, sw * 0.58); ch.Rshin.apply();
    }
  } else {
    setCharPosAndOpacity(ch, x1, yFloor, opacityVal, sc);
    animateSceneActor(ch, t, poseTimeline, isSpeaking, stageStartT);
    resetLegs();
  }
}

function drawSubLampClean(parent, lampX, mode = 'cyan', lampY = 98) {
  const lampWrap = G({ transform: 'translate(' + lampX + ', 0)', 'pointer-events': 'none' }, parent);
  const grad = mode === 'coral' ? 'url(#kkLampFadeCoral)' : (mode === 'gold' ? 'url(#kkLampFadeGold)' : 'url(#kkLampFadeMint)');
  const bCol = mode === 'coral' ? KK.CORAL_CRISIS : (mode === 'gold' ? KK.GOLD_WARM : KK.MINT_VIVID);
  PA('M -54 ' + lampY + ' L 54 ' + lampY + ' L 285 825 L -285 825 Z', grad, lampWrap, { opacity: '0.74' });
  R(-4, -180, 8, 180 + lampY - 20, '#1B294F', 3, lampWrap);
  PA('M -58 ' + lampY + ' C -50 ' + (lampY - 34) + ' 50 ' + (lampY - 34) + ' 58 ' + lampY + ' Z', '#24386B', lampWrap);
  EL(0, lampY + 2, 38, 7, bCol, lampWrap, { opacity: '0.88' });
  return lampWrap;
}

// Reusable Modern Architectural House/Hub Building (Lineless 0% stroke, warm windows, clean roof!)
function drawModernHouseModel(parent, cx, floorY, sc = 1.0, opts = {}) {
  const g = G({ transform: 'translate(' + cx + ',' + floorY + ') scale(' + sc + ')' }, parent);
  EL(0, 8, 250, 14, 'rgba(6,14,32,0.34)', g);
  // Concrete terrace base
  R(-235, -24, 470, 26, '#284570', 8, g);
  // Main 2-wing modern facade
  R(-195, -225, 255, 202, opts.wireframe ? '#13325C' : '#FDFEFE', 10, g);
  R(40, -175, 155, 152, opts.wireframe ? '#0F284A' : '#DCEAF7', 10, g);
  // Pitched warm slate/teal architectural roof + overhang
  PA('M -222 -218 L -68 -318 L 88 -218 Z', opts.wireframe ? '#1E5478' : '#1E6E85', g);
  R(28, -188, 182, 20, KK.GOLD_WARM, 6, g);
  // Warm glowing windows & entrance door
  const winCol = opts.wireframe ? '#2796A3' : KK.GOLD_WARM;
  R(-152, -182, 68, 56, winCol, 8, g);
  R(-62, -182, 68, 56, winCol, 8, g);
  R(76, -138, 84, 54, winCol, 8, g);
  R(-98, -98, 62, 75, '#152B56', 8, g);
  CI(-48, -58, 4.5, KK.GOLD_WARM, g);
  // Garden shrubs
  CI(-205, -36, 22, KK.MINT_DEEP, g);
  CI(205, -36, 22, KK.MINT_DEEP, g);
  return g;
}

/* ============================================================================
   B01 (Slot 0, B = 0.0, dur = 16.700s) — Cold Open Studio Arsitek: Gambar Rumah vs Denah, Ukuran & Anggaran
   - 1a (0.00..3.60s): 3.50s Silent Intro — OTS Architect Raka viewing Framed Dream House Painting vs Empty Lot
   - 1b (3.60..8.74s): Unrolling Blueprint (Denah @ 6.55s), Brass Ruler (Ukuran @ 6.97s), Budget Ledger (Anggaran @ 7.63s)
   - 1c (8.74..16.70s): Wide Architectural Courtyard — 6 Foundation Pillars rise -> Morph into Top-Left HUD!
============================================================================ */
{
  const B = 0 * SLOT_STRIDE;
  const s = createStage('b01_arsitek_denah_rumah', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 825, customFg: true });

  // Act 1a + 1b: Architect's Studio Interior (OTS POV)
  const actStudio = G({}, env.hero);
  R(-220, -120, 2360, 1320, '#09152E', 0, actStudio);

  // Studio Panorama Window looking out at Empty Staked Lot ("Belum Dapat Dibangun")
  const stWinId = 'kb3_lu3_archWinClip';
  const stWinCp = N('clipPath', { id: stWinId }, masterDefsGlobal);
  R(785, 86, 995, 412, '#FFFFFF', 22, stWinCp);

  const lotViewG = G({ 'clip-path': 'url(#' + stWinId + ')' }, actStudio);
  R(760, 75, 1040, 285, 'url(#kkSkyAlpine)', 0, lotViewG);
  PA('M 760 360 L 1030 235 L 1310 360 Z', '#1E466E', lotViewG);
  PA('M 1180 360 L 1510 205 L 1820 360 Z', '#163859', lotViewG);
  CI(1625, 168, 42, '#FFE8A3', lotViewG);
  R(760, 352, 1040, 160, '#13334F', 0, lotViewG);
  // Empty staked construction plot markers
  R(1055, 388, 450, 72, '#1A4363', 12, lotViewG);
  R(1070, 362, 10, 44, KK.GOLD_WARM, 3, lotViewG);
  R(1485, 362, 10, 44, KK.GOLD_WARM, 3, lotViewG);
  const lotStatusPill = G({}, lotViewG);
  R(1115, 118, 340, 44, '#13264F', 22, lotStatusPill);
  const lotStatusTx = TX_Compat(1285, 147, 'LAHAN MASIH KOSONG', 16.5, 700, KK.GOLD_WARM, lotStatusPill, 'middle');
  R(785, 86, 995, 412, 'none', 22, actStudio, { stroke: '#1F3A6E', 'stroke-width': '12' });

  // Left Framed Painting on Wooden Easel: "GAMBAR RUMAH INDAH"
  const easelG = G({ transform: 'translate(495, 295)' }, actStudio);
  PA('M -95 235 L -24 -195 L 24 -195 L 95 235 L 72 235 L 0 -145 L -72 235 Z', '#9E6B43', easelG);
  R(-215, -165, 430, 295, KK.WOOD_WARM, 20, easelG, { filter: 'url(#propRimShadow)' });
  R(-195, -145, 390, 255, '#DDF6FF', 14, easelG);
  R(-195, 44, 390, 66, '#7ED9B4', 10, easelG);
  drawModernHouseModel(easelG, 0, 62, 0.56);
  R(-150, -132, 300, 36, '#152B56', 18, easelG);
  TX_Compat(0, -108, 'GAMBAR RUMAH INDAH', 15, 700, KK.GOLD_WARM, easelG, 'middle');

  // Wide Mahogany Drafting Desk across Foreground (y = 532..1080)
  R(-120, 532, 2160, 560, '#0D1D40', 0, actStudio);
  R(60, 526, 1800, 18, KK.WOOD_WARM, 8, actStudio);

  // 1) Unrolling Cyan Architectural Blueprint ("DENAH" @ 6.55s)
  const denahCardG = G({ opacity: '0' }, actStudio);
  R(685, 566, 390, 245, '#0E3B66', 20, denahCardG, { filter: 'url(#propRimShadow)' });
  R(701, 582, 358, 213, '#134E80', 14, denahCardG);
  PA('M 745 635 L 1015 635 L 1015 755 L 745 755 Z M 875 635 L 875 755 M 745 695 L 875 695', 'none', denahCardG, {
    stroke: '#8CF0FF', 'stroke-width': '4'
  });
  R(795, 594, 170, 34, '#092647', 17, denahCardG);
  TX_Compat(880, 617, '1. DENAH ✓', 16.5, 700, KK.CYAN_NEON, denahCardG, 'middle');

  // 2) Brass Architectural Scale Ruler & Caliper ("UKURAN" @ 6.97s)
  const ukuranCardG = G({ opacity: '0' }, actStudio);
  R(1105, 566, 330, 245, '#16315E', 20, ukuranCardG, { filter: 'url(#propRimShadow)' });
  R(1145, 668, 250, 38, KK.GOLD_WARM, 8, ukuranCardG);
  for (let ti = 0; ti < 9; ti++) {
    R(1162 + ti * 26, 668, 4, ti % 2 === 0 ? 20 : 12, '#15254E', 1, ukuranCardG);
  }
  TX_Compat(1270, 748, '12m × 8m • Presisi', 18, 700, '#FFFFFF', ukuranCardG, 'middle');
  R(1185, 594, 170, 34, '#0B1D3D', 17, ukuranCardG);
  TX_Compat(1270, 617, '2. UKURAN ✓', 16.5, 700, KK.GOLD_WARM, ukuranCardG, 'middle');

  // 3) Emerald Approved Budget Ledger ("ANGGARAN" @ 7.63s)
  const anggaranCardG = G({ opacity: '0' }, actStudio);
  R(1465, 566, 335, 245, '#0F3B3E', 20, anggaranCardG, { filter: 'url(#propRimShadow)' });
  R(1505, 654, 255, 58, KK.MINT_DEEP, 14, anggaranCardG);
  TX_Compat(1632, 691, 'Rp Terukur ✓', 22, 700, '#FFFFFF', anggaranCardG, 'middle');
  TX_Compat(1632, 752, 'Siap Dibangun', 17.5, 600, KK.GOLD_WARM, anggaranCardG, 'middle');
  R(1532, 594, 200, 34, '#082629', 17, anggaranCardG);
  TX_Compat(1632, 617, '3. ANGGARAN ✓', 16.5, 700, KK.MINT_VIVID, anggaranCardG, 'middle');

  // Foreground OTS Architect Raka (Left Shoulder & Head, Seamless Neck, Right Hand reaching table!)
  const otsArchG = G({}, actStudio);
  const archRightArm = PA('', '#24356E', otsArchG);
  const archRightHand = G({}, otsArchG);
  CI(0, 0, 21, '#FDFEFE', archRightHand);

  const archBody = G({}, otsArchG);
  R(274, 464, 68, 86, '#E8EEF7', 24, archBody);
  PA('M 42 1120 L 86 642 C 102 574 166 538 262 538 L 356 538 C 442 538 496 576 510 648 L 550 1120 Z', '#1F2E60', archBody);
  PA('M 42 1120 L 86 642 C 102 574 166 538 262 538 L 292 538 L 272 1120 Z', '#162147', archBody);
  PA('M 222 542 C 264 520 344 520 386 542 L 372 564 C 334 548 272 548 236 564 Z', '#FDFEFE', archBody);

  const archHeadG = G({ transform: 'translate(308, 392)' }, otsArchG);
  PA('M 68 -48 C 108 -34 118 22 92 64 C 78 84 52 92 32 90 Z', '#FDFEFE', archHeadG);
  CI(78, 22, 18, '#FDFEFE', archHeadG);
  R(72, -16, 38, 6, '#2796A3', 3, archHeadG);
  PA('M -112 12 C -122 -76 -64 -138 14 -138 C 86 -138 122 -84 106 -14 C 98 18 76 18 68 38 C 56 68 34 88 -12 88 C -68 88 -104 58 -112 12 Z', '#1F2855', archHeadG);

  // Act 1c (8.74..16.70s): Wide Architectural Courtyard + 6 Foundation Pillars + One-Page Summary Icon!
  const actSite1c = G({}, env.hero);
  R(-420, 745, 2760, 380, '#102A4A', 0, actSite1c);
  R(180, 726, 1560, 34, '#1B426B', 12, actSite1c);
  const wireHouse1c = drawModernHouseModel(actSite1c, 1525, 728, 0.72, { wireframe: true });

  const sitePillars1c = Array.from({ length: 6 }, (_, pi) => {
    const px = 345 + pi * 165;
    const wrap = G({ opacity: '0' }, actSite1c);
    const pg = G({ transform: 'translate(' + px + ', 726)' }, wrap);
    R(-34, -88, 68, 88, pi === 0 ? KK.GOLD_WARM : '#2796A3', 12, pg);
    R(-42, -98, 84, 16, '#FDFEFE', 6, pg);
    TX_Compat(0, -40, String(pi + 1), 24, 700, '#0D1D40', pg, 'middle');
    return { g: wrap, px, t0: 10.05 + pi * 0.16 };
  });

  const onePageBadge1c = G({ opacity: '0' }, actSite1c);
  R(620, 255, 680, 92, '#152B56', 24, onePageBadge1c, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 310, 'Kebutuhan Terukur • Dirangkum 1 Halaman ✓', 24, 700, KK.GOLD_WARM, onePageBadge1c, 'middle');

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const opStudio = subSceneEnv(lt, 0.0, 8.68, 0.01, 0.25);
    const opSite = subSceneEnv(lt, 8.76, null, 0.25, 0.25);
    setActVis(actStudio, opStudio, 960, 530, 0.02);
    setActVis(actSite1c, opSite, 960, 520, 0.02);

    if (opStudio > 0.01) {
      animPop(denahCardG, 880, 688, lt, 6.45, 0.34, 16);
      animPop(ukuranCardG, 1270, 688, lt, 6.92, 0.34, 16);
      animPop(anggaranCardG, 1632, 688, lt, 7.55, 0.34, 16);

      if (lt < 6.45) {
        lotStatusTx.textContent = 'BELUM ADA DENAH & UKURAN';
        lotStatusTx.setAttribute('fill', KK.GOLD_WARM);
      } else {
        lotStatusTx.textContent = 'DENAH, UKURAN & ANGGARAN SIAP ✓';
        lotStatusTx.setAttribute('fill', KK.MINT_VIVID);
      }

      const reachU = easeInOutCubic(clamp01((lt - 6.25) / 1.45));
      const rhX = lerp(615, 1185, reachU);
      const rhY = lerp(685, 665, reachU);
      archRightHand.setAttribute('transform', 'translate(' + rhX.toFixed(1) + ',' + rhY.toFixed(1) + ')');
      archRightArm.setAttribute(
        'd',
        'M 456 648 Q 585 735 ' + rhX.toFixed(1) + ' ' + (rhY - 14).toFixed(1) +
        ' L ' + rhX.toFixed(1) + ' ' + (rhY + 18).toFixed(1) +
        ' Q 575 782 442 718 Z'
      );
      archHeadG.setAttribute('transform', 'translate(308, 392) rotate(' + lerp(1.0, 5.5, reachU).toFixed(2) + ')');
    }

    if (opSite > 0.01) {
      sitePillars1c.forEach((sp) => animPop(sp.g, sp.px, 680, lt, sp.t0, 0.32, 20));
      animPop(onePageBadge1c, 960, 301, lt, 13.20, 0.38, 16);
      wireHouse1c.setAttribute('opacity', clamp01((lt - 9.10) / 0.50).toFixed(2));
    }
  };
}

/* ============================================================================
   B02 (Slot 1, B = 45.0, dur = 16.433s) — Kasus NusaNet: Urutan Teratas & Meja Lintas Fungsi
   - 2a (0.00..9.73s): Raka walks into NusaNet Design Room + Top-2 Priority Blueprint (#1 Aktivasi, #2 Pelatihan)
   - 2b (9.73..16.43s): Cross-Functional Review with Penjualan, Operasi, & Keuangan before Budget Submission!
============================================================================ */
{
  const B = 1 * SLOT_STRIDE;
  const s = createStage('b02_nusanet_lintas_fungsi', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 2a: Top-2 Priorities from LU2 (#1 Perbaikan Alur Aktivasi & #2 Pelatihan Petugas)
  const act2a = G({}, env.hero);
  const board2a = G({}, act2a);
  R(620, 195, 980, 445, '#10244A', 26, board2a, { filter: 'url(#propRimShadow)' });
  TX_Compat(1110, 254, 'PRIORITAS TERATAS NUSANET • DARI LU SEBELUMNYA', 19.5, 700, KK.CYAN_NEON, board2a, 'middle');

  const prio1G = G({}, board2a);
  R(675, 295, 870, 132, KK.MINT_DEEP, 22, prio1G);
  CI(748, 361, 38, KK.GOLD_WARM, prio1G);
  TX_Compat(748, 370, '#1', 24, 700, '#0E1C3D', prio1G, 'middle');
  TX_Compat(822, 370, 'Perbaikan Alur Aktivasi', 25, 700, '#FFFFFF', prio1G, 'start');

  const prio2G = G({}, board2a);
  R(675, 455, 870, 132, '#1A5276', 22, prio2G);
  CI(748, 521, 38, KK.CYAN_NEON, prio2G);
  TX_Compat(748, 530, '#2', 24, 700, '#0E1C3D', prio2G, 'middle');
  TX_Compat(822, 530, 'Pelatihan Petugas', 25, 700, '#FFFFFF', prio2G, 'start');

  const raka2a = mkLu3Actor(act2a, 240, 825, 0.80, 'raka', 1);

  // 2b: Cross-Functional Alignment Table (Penjualan, Operasi, Keuangan)
  const act2b = G({}, env.hero);
  drawSolidPill(act2b, 960, 168, 'Dibahas Lintas Fungsi Sebelum Anggaran Diajukan', '#15254E', KK.GOLD_WARM, 22, B + 10.10, null, 28);

  const fnSpecs2b = [
    { x: 435, title: 'PENJUALAN', sub: 'Janji Waktu ke Pelanggan', col: '#1C5B7E', t0: 11.35 },
    { x: 960, title: 'OPERASI', sub: 'Kapasitas Tim Lapangan', col: KK.MINT_DEEP, t0: 12.15 },
    { x: 1485, title: 'KEUANGAN', sub: 'Kelayakan Anggaran', col: '#283F73', t0: 13.00 }
  ];
  const fnCards2b = fnSpecs2b.map((fn) => {
    const cg = G({}, act2b);
    R(fn.x - 225, 248, 450, 235, '#0F2248', 24, cg, { filter: 'url(#propRimShadow)' });
    R(fn.x - 195, 280, 390, 62, fn.col, 16, cg);
    TX_Compat(fn.x, 320, fn.title, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(fn.x, 405, fn.sub, 19.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...fn };
  });

  drawEnvTable(act2b, 960, 825, 920, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const raka2b = mkLu3Actor(act2b, 275, 825, 0.78, 'raka', 1);
  const nadia2b = mkLu3Actor(act2b, 755, 825, 0.75, 'nadia', 1);
  const tek2b = mkLu3Actor(act2b, 1165, 825, 0.75, 'teknisi', -1, { helmet: true });
  const atas2b = mkLu3Actor(act2b, 1645, 825, 0.76, 'atasan', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak2a = lt >= 1.10 && lt <= 8.80;
    const speak2b = lt >= 10.10 && lt <= 15.10;
    const op2a = subSceneEnv(lt, 0.0, 9.68, 0.01, 0.25);
    const op2b = subSceneEnv(lt, 9.76, null, 0.25, 0.25);
    setActVis(act2a, op2a, 960, 520, 0.02);
    setActVis(act2b, op2b, 960, 520, 0.02);

    if (op2a > 0.01) {
      animateWalkClean(raka2a, t, 195, 435, 825, 0.80, B + 0.35, 3.80, 'presentRight', 'pointR', speak2a, B, op2a);
      animPop(prio1G, 1110, 361, lt, 5.45, 0.36, 16);
      animPop(prio2G, 1110, 521, lt, 6.45, 0.36, 16);
    }
    if (op2b > 0.01) {
      fnCards2b.forEach((fc) => animPop(fc.el, fc.x, 365, lt, fc.t0, 0.35, 16));
      lockMouthIfSilent(raka2b, speak2b);
      setCharPosAndOpacity(raka2b, 275, 825, op2b, 0.78);
      setCharPosAndOpacity(nadia2b, 755, 825, op2b, 0.75);
      setCharPosAndOpacity(tek2b, 1165, 825, op2b, 0.75);
      setCharPosAndOpacity(atas2b, 1645, 825, op2b, 0.76);
      animateSceneActor(raka2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentRight' }], speak2b, B);
      animateSceneActor(nadia2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentRight' }], false, B);
      animateSceneActor(tek2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentLeft' }], false, B);
      animateSceneActor(atas2b, t, [{ t: B + 9.8, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}

/* ============================================================================
   B03 (Slot 2, B = 90.0, dur = 21.667s) — Langkah 1: Pernyataan Kebutuhan 5 Unsur & Hasil Bukan Alat
   - 3a (0.00..11.78s): Top-Down Blueprint Table + Camera Zoom-In onto 5 Requirement Elements!
   - 3b (11.78..16.65s): NusaNet Concrete Gauge (Waktu Aktivasi 6 Hari Kerja -> 3 Hari dalam 2 Kuartal)
   - 3c (16.65..21.67s): Physical Contrast — Solusi Terselubung/Alat ✗ vs Hasil yang Dibutuhkan ✓
============================================================================ */
{
  const B = 2 * SLOT_STRIDE;
  const s = createStage('b03_langkah1_lima_unsur', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 3a: 5 Structural Blueprint Cards on Drafting Table + Camera Zoom-In!
  const act3a = G({}, env.hero);
  drawEnvTable(act3a, 960, 825, 1360, 138, KK.WOOD_WARM, KK.SLATE_DESK);
  drawSolidPill(act3a, 960, 195, 'Langkah 1 • Pernyataan Kebutuhan 5 Unsur', '#15254E', KK.GOLD_WARM, 22, B + 0.95, B + 4.95, 28);

  const el5Specs = [
    { x: 350, lbl: '1. Pihak', sub: 'Tim Aktivasi', col: '#184A78', t0: 5.48 },
    { x: 655, lbl: '2. Kebutuhan', sub: 'Pangkas Waktu', col: '#1B618C', t0: 6.12 },
    { x: 960, lbl: '3. Tujuan', sub: 'Cegah Batal', col: '#1E788F', t0: 6.94 },
    { x: 1265, lbl: '4. Waktu', sub: '2 Kuartal', col: '#196F65', t0: 7.58 },
    { x: 1570, lbl: '5. Indikator', sub: 'Dasar & Target', col: KK.MINT_DEEP, t0: 8.54 }
  ];
  const el5Cards = el5Specs.map((es) => {
    const cg = G({}, act3a);
    R(es.x - 138, 495, 276, 178, es.col, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(es.x, 566, es.lbl, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(es.x, 616, es.sub, 17.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...es };
  });

  // 3b: Concrete NusaNet Target Gauge (6 Hari Kerja -> 3 Hari Kerja dalam 2 Kuartal!)
  const act3b = G({}, env.hero);
  const gaugeBox3b = G({}, act3b);
  R(410, 215, 1100, 465, '#0E244D', 28, gaugeBox3b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 282, 'CONTOH PERNYATAAN KEBUTUHAN NUSANET', 21, 700, KK.CYAN_NEON, gaugeBox3b, 'middle');

  R(495, 342, 355, 165, '#3E1A33', 22, gaugeBox3b);
  TX_Compat(672, 405, 'Garis Dasar', 19, 600, KK.CORAL_CRISIS, gaugeBox3b, 'middle');
  TX_Compat(672, 462, '6 Hari Kerja', 34, 700, '#FFFFFF', gaugeBox3b, 'middle');

  PA('M 885 425 L 1025 425', 'none', gaugeBox3b, { stroke: KK.GOLD_WARM, 'stroke-width': '10', 'stroke-linecap': 'round' });
  PA('M 1005 403 L 1042 425 L 1005 447 Z', KK.GOLD_WARM, gaugeBox3b);

  const tgt3bCard = G({}, gaugeBox3b);
  R(1070, 342, 355, 165, KK.MINT_DEEP, 22, tgt3bCard);
  TX_Compat(1247, 405, 'Target Terukur', 19, 600, KK.GOLD_WARM, tgt3bCard, 'middle');
  TX_Compat(1247, 462, '3 Hari Kerja ✓', 34, 700, '#FFFFFF', tgt3bCard, 'middle');

  const qPill3b = G({}, gaugeBox3b);
  R(735, 556, 450, 64, '#163B6E', 32, qPill3b);
  TX_Compat(960, 597, 'Batas Waktu • Dalam 2 Kuartal', 22, 700, KK.GOLD_WARM, qPill3b, 'middle');
  const raka3b = mkLu3Actor(act3b, 235, 825, 0.78, 'raka', 1);

  // 3c: Solusi Terselubung (Alat ✗) vs Hasil yang Dibutuhkan ✓
  const act3c = G({}, env.hero);
  const wrongToolG = G({}, act3c);
  R(165, 225, 735, 510, '#221536', 26, wrongToolG, { filter: 'url(#propRimShadow)' });
  R(335, 258, 395, 50, KK.CORAL_CRISIS, 25, wrongToolG);
  TX_Compat(532, 291, 'SOLUSI TERSELUBUNG (ALAT) ✗', 19.5, 700, '#FFFFFF', wrongToolG, 'middle');
  R(245, 378, 575, 132, '#3D1933', 20, wrongToolG);
  TX_Compat(532, 456, '"Beli Aplikasi Baru"', 28, 700, '#FFD4DC', wrongToolG, 'middle');
  TX_Compat(532, 618, 'Mengunci Alat Sebelum Diuji ✗', 20, 600, KK.CORAL_CRISIS, wrongToolG, 'middle');

  const rightOutcomeG = G({}, act3c);
  R(1020, 225, 735, 510, '#0D2B42', 26, rightOutcomeG, { filter: 'url(#propRimShadow)' });
  R(1190, 258, 395, 50, KK.MINT_DEEP, 25, rightOutcomeG);
  TX_Compat(1387, 291, 'HASIL YANG DIBUTUHKAN ✓', 19.5, 700, '#FFFFFF', rightOutcomeG, 'middle');
  R(1100, 378, 575, 132, '#14524F', 20, rightOutcomeG);
  TX_Compat(1387, 456, '"Aktivasi <= 3 Hari Kerja"', 28, 700, '#FFFFFF', rightOutcomeG, 'middle');
  TX_Compat(1387, 618, 'Fokus pada Hasil Kinerja Nyata ✓', 20, 600, KK.GOLD_WARM, rightOutcomeG, 'middle');
  const raka3c = mkLu3Actor(act3c, 960, 825, 0.74, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak3b = lt >= 12.10 && lt <= 16.05;
    const speak3c = lt >= 16.95 && lt <= 20.80;
    const op3a = subSceneEnv(lt, 0.0, 11.72, 0.01, 0.25);
    const op3b = subSceneEnv(lt, 11.80, 16.59, 0.24, 0.24);
    const op3c = subSceneEnv(lt, 16.68, null, 0.24, 0.25);
    setActVis(act3a, op3a, 960, 540, 0.02);
    setActVis(act3b, op3b, 960, 515, 0.02);
    setActVis(act3c, op3c, 960, 515, 0.02);

    if (op3a > 0.01) {
      el5Cards.forEach((ec) => animPop(ec.el, ec.x, 584, lt, ec.t0, 0.34, 18));
    }
    if (op3b > 0.01) {
      animPop(tgt3bCard, 1247, 424, lt, 14.45, 0.36, 16);
      animPop(qPill3b, 960, 588, lt, 15.15, 0.34, 14);
      lockMouthIfSilent(raka3b, speak3b);
      setCharPosAndOpacity(raka3b, 235, 825, op3b, 0.78);
      animateSceneActor(raka3b, t, [{ t: B + 11.8, dur: 0, pose: 'presentRight' }], speak3b, B);
    }
    if (op3c > 0.01) {
      animPop(wrongToolG, 532, 480, lt, 17.00, 0.36, 18);
      animPop(rightOutcomeG, 1387, 480, lt, 18.50, 0.36, 18);
      lockMouthIfSilent(raka3c, speak3c);
      setCharPosAndOpacity(raka3c, 960, 825, op3c, 0.74);
      animateSceneActor(raka3c, t, [{ t: B + 16.8, dur: 0, pose: 'pointR' }], speak3c, B);
    }
  };
}

/* ============================================================================
   B04 (Slot 3, B = 135.0, dur = 14.333s) — Langkah 2: Tetapkan Target Bersama 4 Tahap & Catat Alasan
   - 4a (0.00..11.27s): 4-Station Collaborative Alignment Relay (Usulan -> Pelaksana -> Fungsi Lain -> Atasan)
   - 4b (11.27..14.33s): Target Rationale Plaque Locked ("Alasan di Balik Tiap Target Tercatat ✓")
============================================================================ */
{
  const B = 3 * SLOT_STRIDE;
  const s = createStage('b04_langkah2_target_bersama', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  const act4a = G({}, env.hero);
  drawSolidPill(act4a, 960, 165, 'Langkah 2 • Tetapkan Target Bersama (4 Tahap)', '#15254E', KK.CYAN_NEON, 22, B + 0.65, B + 11.15, 28);

  const st4Specs = [
    { x: 335, lbl: '1. Siapkan Usulan', sub: 'Garis Dasar & Tren', col: '#184A78', t0: 3.97 },
    { x: 750, lbl: '2. Bahas Pelaksana', sub: 'Realistis di Lapangan', col: '#1D6A8A', t0: 6.05 },
    { x: 1165, lbl: '3. Fungsi Lain', sub: 'Selaras Antarunit', col: '#1B7B74', t0: 7.53 },
    { x: 1580, lbl: '4. Tinjau Atasan', sub: 'Target Disepakati ✓', col: KK.MINT_DEEP, t0: 9.54 }
  ];
  const st4Cards = st4Specs.map((st, idx) => {
    if (idx > 0) {
      LN('M ' + (st4Specs[idx - 1].x + 165) + ' 395 L ' + (st.x - 165) + ' 395', KK.GOLD_WARM, 6, act4a, { opacity: '0.65' });
    }
    const cg = G({}, act4a);
    R(st.x - 175, 295, 350, 200, st.col, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(st.x, 378, st.lbl, 22, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(st.x, 434, st.sub, 17.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...st };
  });

  const raka4a = mkLu3Actor(act4a, 335, 825, 0.72, 'raka', 1);
  const tek4a = mkLu3Actor(act4a, 750, 825, 0.72, 'teknisi', 1, { helmet: true });
  const nad4a = mkLu3Actor(act4a, 1165, 825, 0.72, 'nadia', -1);
  const atas4a = mkLu3Actor(act4a, 1580, 825, 0.72, 'atasan', -1);

  // 4b: Rationale Card Locked beneath Target
  const act4b = G({}, env.hero);
  const ratCard4b = G({}, act4b);
  R(440, 235, 1040, 435, '#0F254E', 28, ratCard4b, { filter: 'url(#propRimShadow)' });
  R(560, 292, 800, 118, KK.MINT_DEEP, 22, ratCard4b);
  TX_Compat(960, 364, 'Target Aktivasi: 6 Hari -> 3 Hari Kerja', 27, 700, '#FFFFFF', ratCard4b, 'middle');
  const reasonPlaque4b = G({}, ratCard4b);
  R(520, 455, 880, 152, '#173A6E', 22, reasonPlaque4b);
  TX_Compat(960, 516, 'ALASAN DI BALIK TARGET TERCATAT ✓', 21, 700, KK.GOLD_WARM, reasonPlaque4b, 'middle');
  TX_Compat(960, 568, 'Verifikasi digital memangkas 2 hari + pelatihan 1 hari', 19.5, 600, '#FFFFFF', reasonPlaque4b, 'middle');
  const raka4b = mkLu3Actor(act4b, 255, 825, 0.78, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak4a = lt >= 0.60 && lt <= 10.75;
    const speak4b = lt >= 11.50 && lt <= 13.45;
    const op4a = subSceneEnv(lt, 0.0, 11.21, 0.01, 0.24);
    const op4b = subSceneEnv(lt, 11.30, null, 0.24, 0.25);
    setActVis(act4a, op4a, 960, 520, 0.02);
    setActVis(act4b, op4b, 960, 515, 0.02);

    if (op4a > 0.01) {
      st4Cards.forEach((sc) => animPop(sc.el, sc.x, 395, lt, sc.t0, 0.34, 16));
      lockMouthIfSilent(raka4a, speak4a);
      setCharPosAndOpacity(raka4a, 335, 825, op4a, 0.72);
      setCharPosAndOpacity(tek4a, 750, 825, op4a, 0.72);
      setCharPosAndOpacity(nad4a, 1165, 825, op4a, 0.72);
      setCharPosAndOpacity(atas4a, 1580, 825, op4a, 0.72);
      animateSceneActor(raka4a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak4a, B);
      animateSceneActor(tek4a, t, [{ t: B, dur: 0, pose: 'presentRight' }], false, B);
      animateSceneActor(nad4a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
      animateSceneActor(atas4a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
    }
    if (op4b > 0.01) {
      animPop(reasonPlaque4b, 960, 531, lt, 11.65, 0.36, 16);
      lockMouthIfSilent(raka4b, speak4b);
      setCharPosAndOpacity(raka4b, 255, 825, op4b, 0.78);
      animateSceneActor(raka4b, t, [{ t: B + 11.3, dur: 0, pose: 'pointR' }], speak4b, B);
    }
  };
}

/* ============================================================================
   B05 (Slot 4, B = 180.0, dur = 25.600s) — Langkah 3: Timbang 5 Hal, Survei 39% AI, & Biaya Tersembunyi
   - 5a (0.00..14.09s): 5-Factor Balance Cards + "Angka Dapat Diuji • Jangan Melampaui Bukti ✓"
   - 5b (14.09..21.18s): Global Survey Reality Gauge — Hanya 39% Responden Melihat Dampak AI pada Laba
   - 5c (21.18..25.60s): Sub-Floor X-Ray Reveal — Biaya Tersembunyi: Waktu Pimpinan Petugas!
============================================================================ */
{
  const B = 4 * SLOT_STRIDE;
  const s = createStage('b05_langkah3_timbang_lima', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 5a: 5 Factors Weighed Honestly
  const act5a = G({}, env.hero);
  drawSolidPill(act5a, 960, 158, 'Langkah 3 • Timbang 5 Hal Secara Jujur', '#15254E', KK.GOLD_WARM, 22, B + 0.95, B + 13.95, 28);

  const w5Specs = [
    { x: 350, lbl: '1. Manfaat', sub: 'Angka Teruji', t0: 3.21 },
    { x: 655, lbl: '2. Biaya', sub: '& Sumber Daya', t0: 3.82 },
    { x: 960, lbl: '3. Risiko', sub: 'Mitigasi Awal', t0: 5.41 },
    { x: 1265, lbl: '4. Jangka Panjang', sub: '& Etika', t0: 6.48 },
    { x: 1570, lbl: '5. Wewenang', sub: 'Batas Keputusan', t0: 8.61 }
  ];
  const w5Cards = w5Specs.map((ws) => {
    const cg = G({}, act5a);
    R(ws.x - 138, 280, 276, 185, '#153966', 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ws.x, 358, ws.lbl, 21.5, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(ws.x, 412, ws.sub, 17.5, 600, KK.CYAN_NEON, cg, 'middle');
    return { el: cg, ...ws };
  });

  const proofBanner5a = G({}, act5a);
  R(480, 545, 960, 86, KK.MINT_DEEP, 24, proofBanner5a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 598, 'Tulis Manfaat dengan Angka Teruji • Jangan Melampaui Bukti ✓', 22.5, 700, '#FFFFFF', proofBanner5a, 'middle');

  // 5b: Global AI Survey Reality Check (39% Impact on Operating Profit)
  const act5b = G({}, env.hero);
  const aiCard5b = G({}, act5b);
  R(390, 195, 1140, 510, '#0E224A', 28, aiCard5b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 265, 'GAMBARAN SURVEI GLOBAL • DAMPAK AI PADA LABA OPERASIONAL', 20, 700, KK.CYAN_NEON, aiCard5b, 'middle');

  // Large proportional progress bar: 39% Gold/Mint vs 61% Dark Muted
  R(490, 355, 940, 110, '#1B2D52', 24, aiCard5b);
  const bar39Fill = R(490, 355, 366, 110, KK.GOLD_WARM, 24, aiCard5b);
  TX_Compat(673, 424, 'Hanya 39%', 38, 700, '#0E1C3D', aiCard5b, 'middle');
  TX_Compat(1145, 420, '61% Belum Terbukti di Laba', 22, 600, '#9BB4E2', aiCard5b, 'middle');

  R(580, 545, 760, 68, '#163B66', 34, aiCard5b);
  TX_Compat(960, 588, 'Klaim Manfaat Harus Realistis & Sesuai Bukti ✓', 21.5, 700, KK.MINT_VIVID, aiCard5b, 'middle');
  const raka5b = mkLu3Actor(act5b, 225, 825, 0.78, 'raka', 1);

  // 5c: Architectural Sub-Floor X-Ray — Biaya Tersembunyi (Waktu Pimpinan Petugas!)
  const act5c = G({}, env.hero);
  drawSubLampClean(act5c, 960, 'gold', 96);
  R(430, 235, 1060, 165, '#163863', 24, act5c, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 302, 'BIAYA TERLIHAT DI PERMUKAAN', 18, 700, KK.CYAN_SOFT, act5c, 'middle');
  TX_Compat(960, 358, 'Modul & Materi Pelatihan', 25, 700, '#FFFFFF', act5c, 'middle');

  LN('M 340 442 L 1580 442', KK.GOLD_WARM, 5, act5c, { 'stroke-dasharray': '14 10' });

  const hiddenCostBox = G({}, act5c);
  R(430, 482, 1060, 215, '#381E38', 26, hiddenCostBox, { filter: 'url(#propRimShadow)' });
  R(700, 508, 520, 46, KK.GOLD_WARM, 23, hiddenCostBox);
  TX_Compat(960, 539, 'BIAYA TERSEMBUNYI • WAJIB DICATAT !', 18.5, 700, '#0E1C3D', hiddenCostBox, 'middle');
  TX_Compat(960, 628, 'Waktu Pimpinan Petugas Mendampingi Tim', 26, 700, '#FFFFFF', hiddenCostBox, 'middle');

  const raka5c = mkLu3Actor(act5c, 235, 825, 0.78, 'raka', 1);
  const atas5c = mkLu3Actor(act5c, 1685, 825, 0.76, 'atasan', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak5b = lt >= 14.10 && lt <= 20.30;
    const speak5c = lt >= 21.40 && lt <= 24.40;
    const op5a = subSceneEnv(lt, 0.0, 14.02, 0.01, 0.25);
    const op5b = subSceneEnv(lt, 14.10, 21.12, 0.24, 0.24);
    const op5c = subSceneEnv(lt, 21.20, null, 0.24, 0.25);
    setActVis(act5a, op5a, 960, 515, 0.02);
    setActVis(act5b, op5b, 960, 515, 0.02);
    setActVis(act5c, op5c, 960, 515, 0.02);

    if (op5a > 0.01) {
      w5Cards.forEach((wc) => animPop(wc.el, wc.x, 372, lt, wc.t0, 0.34, 16));
      animPop(proofBanner5a, 960, 588, lt, 10.70, 0.38, 16);
    }
    if (op5b > 0.01) {
      const u39 = easeOutCubic(clamp01((lt - 15.45) / 0.85));
      bar39Fill.setAttribute('width', Math.max(24, Math.round(366 * u39)));
      lockMouthIfSilent(raka5b, speak5b);
      setCharPosAndOpacity(raka5b, 225, 825, op5b, 0.78);
      animateSceneActor(raka5b, t, [{ t: B + 14.1, dur: 0, pose: 'presentRight' }], speak5b, B);
    }
    if (op5c > 0.01) {
      animPop(hiddenCostBox, 960, 589, lt, 21.85, 0.38, 18);
      lockMouthIfSilent(raka5c, speak5c);
      setCharPosAndOpacity(raka5c, 235, 825, op5c, 0.78);
      setCharPosAndOpacity(atas5c, 1685, 825, op5c, 0.76);
      animateSceneActor(raka5c, t, [{ t: B + 21.3, dur: 0, pose: 'pointR' }], speak5c, B);
      animateSceneActor(atas5c, t, [{ t: B + 21.3, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}

/* ============================================================================
   B06 (Slot 5, B = 225.0, dur = 31.767s) — Langkah 4: Rencana Uji Coba & Peta Pemangku Kepentingan
   - 6a (0.00..20.30s): 4-Element Pilot Blueprint (2 Kota 6 Minggu, Pembanding, Ukuran, Syarat <= 4 Hari di Awal!)
   - 6b (20.30..31.77s): 4-Quadrant Influence × Interest Stakeholder Engagement Grid!
============================================================================ */
{
  const B = 5 * SLOT_STRIDE;
  const s = createStage('b06_langkah4_ujicoba_pihak', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 6a: NusaNet 2-City Pilot Blueprint
  const act6a = G({}, env.hero);
  drawSolidPill(act6a, 960, 154, 'Langkah 4 • Rencana Uji Coba Terukur (Kasus NusaNet)', '#15254E', KK.CYAN_NEON, 22, B + 0.95, B + 20.15, 28);

  const pilSpecs6a = [
    { x: 560, y: 235, title: '1. CAKUPAN UJI COBA', val: '2 Kota • Selama 6 Minggu', col: '#163E6C', t0: 7.55 },
    { x: 1360, y: 235, title: '2. PEMBANDING', val: '6 Minggu Sebelumnya', col: '#1A4E7A', t0: 9.05 },
    { x: 560, y: 445, title: '3. UKURAN KEBERHASILAN', val: 'Waktu Aktivasi & Kepuasan', col: '#1B6678', t0: 12.05 },
    { x: 1360, y: 445, title: '4. SYARAT LANJUT (DI AWAL !)', val: 'Aktivasi <= 4 Hari Kerja ✓', col: KK.MINT_DEEP, t0: 15.20 }
  ];
  const pilCards6a = pilSpecs6a.map((ps) => {
    const cg = G({}, act6a);
    R(ps.x - 355, ps.y, 710, 175, ps.col, 24, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ps.x, ps.y + 62, ps.title, 19, 700, KK.GOLD_WARM, cg, 'middle');
    TX_Compat(ps.x, ps.y + 124, ps.val, 26, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...ps };
  });

  const preLockPill6a = G({}, act6a);
  R(555, 668, 810, 66, '#152B56', 33, preLockPill6a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 710, 'Tulis Ambang Syarat Lanjut Sebelum Uji Coba Dimulai ✓', 21.5, 700, KK.GOLD_WARM, preLockPill6a, 'middle');

  // 6b: 4-Quadrant Influence × Interest Stakeholder Grid
  const act6b = G({}, env.hero);
  drawSolidPill(act6b, 960, 154, 'Libatkan Pihak Terkait Menurut Pengaruh & Minat', '#15254E', KK.GOLD_WARM, 22, B + 20.55, null, 28);

  const stkSpecs6b = [
    { x: 605, y: 245, role: 'ATASAN', act: 'Libatkan Sejak Awal ✓', col: KK.MINT_DEEP, t0: 23.15 },
    { x: 1315, y: 245, role: 'PENGADAAN & OPERASI', act: 'Koordinasi Secara Berkala', col: '#1B6185', t0: 24.02 },
    { x: 605, y: 465, role: 'PETUGAS LAPANGAN', act: 'Didengar Masukannya', col: '#1D4E78', t0: 26.59 },
    { x: 1315, y: 465, role: 'KEUANGAN', act: 'Cukup Diberi Ringkasan', col: '#283C6E', t0: 28.96 }
  ];
  const stkCards6b = stkSpecs6b.map((sk) => {
    const cg = G({}, act6b);
    R(sk.x - 315, sk.y, 630, 185, sk.col, 24, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(sk.x, sk.y + 68, sk.role, 21, 700, KK.GOLD_WARM, cg, 'middle');
    TX_Compat(sk.x, sk.y + 128, sk.act, 24, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sk };
  });
  const raka6b = mkLu3Actor(act6b, 155, 825, 0.74, 'raka', 1);
  const nad6b = mkLu3Actor(act6b, 1765, 825, 0.74, 'nadia', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak6b = lt >= 20.55 && lt <= 30.30;
    const op6a = subSceneEnv(lt, 0.0, 20.24, 0.01, 0.25);
    const op6b = subSceneEnv(lt, 20.32, null, 0.25, 0.25);
    setActVis(act6a, op6a, 960, 520, 0.02);
    setActVis(act6b, op6b, 960, 520, 0.02);

    if (op6a > 0.01) {
      pilCards6a.forEach((pc) => animPop(pc.el, pc.x, pc.y + 87, lt, pc.t0, 0.35, 16));
      animPop(preLockPill6a, 960, 701, lt, 17.85, 0.36, 16);
    }
    if (op6b > 0.01) {
      stkCards6b.forEach((sc) => animPop(sc.el, sc.x, sc.y + 92, lt, sc.t0, 0.35, 16));
      lockMouthIfSilent(raka6b, speak6b);
      setCharPosAndOpacity(raka6b, 155, 825, op6b, 0.74);
      setCharPosAndOpacity(nad6b, 1765, 825, op6b, 0.74);
      animateSceneActor(raka6b, t, [{ t: B + 20.4, dur: 0, pose: 'presentRight' }], speak6b, B);
      animateSceneActor(nad6b, t, [{ t: B + 20.4, dur: 0, pose: 'presentLeft' }], false, B);
    }
  };
}
