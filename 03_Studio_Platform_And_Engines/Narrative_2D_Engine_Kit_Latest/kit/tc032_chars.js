/* ============================================================================
   TC-032 LEVEL 3 · "KEBUN HUBUNGAN" — LINELESS CHIBI CHARACTER RIG (0% STROKE)
   - Head scale locked at 0.255, face #FDFEFE, hair #1F2855
   - 7 Named Cast: raka, nadia, bram, laras, darma, wulan, joko (+ figuran)
   - Angles: front (0°), 3/4 (±42°), side (±90°), rear34 (±140° OTS), rear (180°)
   - Poses: idle, walk, presentRight, presentLeft, pointR, pointL, seated,
            typingSeated, phone, holdHelmet, holdFolder, holdTablet, waterCan,
            wave, ponder, ots
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const {
    TC032_PALETTE: P,
    TC032_SVG_PATHS: S,
    G, R, CI, EL, PA,
    nextClipId
  } = T;

  // Cast Specification Table (1:1 Bible §1)
  const CAST_SPECS = {
    raka: {
      id: 'raka', name: 'Raka', role: 'Pengelola Hubungan',
      scaleMul: 1.00, shoulderW: 46, hairStyle: 'raka',
      glasses: 'thin_teal', mustache: false,
      jacket: '#057A7C', jacketShade: '#045D5F', lapel: '#2796A3',
      inner: '#FDFEFE', pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      lanyard: true, satchel: true, defaultPose: 'idle'
    },
    nadia: {
      id: 'nadia', name: 'Nadia', role: 'Team Lead',
      scaleMul: 1.00, shoulderW: 45, hairStyle: 'nadia',
      glasses: null, mustache: false,
      jacket: '#5B3A6E', jacketShade: '#442A54', lapel: '#734B8A',
      inner: '#F7EFE2', pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      lanyard: false, satchel: false, defaultPose: 'idle'
    },
    bram: {
      id: 'bram', name: 'Pak Bram', role: 'Kepala Unit',
      scaleMul: 1.06, shoulderW: 59, hairStyle: 'bram',
      glasses: null, mustache: false,
      jacket: '#3A4256', jacketShade: '#282E3D', lapel: '#4D5770',
      inner: '#FDFEFE', tie: '#057A7C', pantsA: '#232938', pantsB: '#191E2B', shoe: '#0E1329',
      lanyard: false, satchel: false, defaultPose: 'idle'
    },
    laras: {
      id: 'laras', name: 'Bu Laras', role: 'Pemilik Program',
      scaleMul: 1.00, shoulderW: 45, hairStyle: 'hijab_laras',
      glasses: null, mustache: false,
      jacket: '#E0A93B', jacketShade: '#BD8A22', lapel: '#ECC062',
      inner: '#FDFEFE', hijab: '#8FD3D6', hijabShade: '#62B3B8',
      pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      defaultPose: 'holdFolder'
    },
    darma: {
      id: 'darma', name: 'Pak Darma', role: 'Kepala Ops Mitra',
      scaleMul: 1.02, shoulderW: 48, hairStyle: 'darma',
      glasses: 'thick_navy', mustache: true,
      jacket: '#163368', jacketShade: '#0F244A', isBatik: true,
      inner: '#112752', pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      defaultPose: 'idle'
    },
    wulan: {
      id: 'wulan', name: 'Bu Wulan', role: 'Manajer Pengadaan',
      scaleMul: 0.99, shoulderW: 44, hairStyle: 'sanggul',
      glasses: null, mustache: false,
      jacket: '#B5523B', jacketShade: '#8C3B28', lapel: '#CC6750',
      inner: '#FDFEFE', pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      defaultPose: 'phone'
    },
    joko: {
      id: 'joko', name: 'Mas Joko', role: 'Koordinator Gudang',
      scaleMul: 1.00, shoulderW: 47, hairStyle: 'joko',
      glasses: null, mustache: false,
      jacket: '#F28C28', jacketShade: '#D17013', shirtBase: '#6C7687', shirtShade: '#565E6E',
      isSafetyVest: true, pantsA: '#232D42', pantsB: '#182030', shoe: '#0E1329',
      defaultPose: 'holdHelmet'
    },
    figuran: {
      id: 'figuran', name: 'Staf', role: 'Pendukung',
      scaleMul: 0.97, shoulderW: 44, hairStyle: 'joko',
      glasses: null, mustache: false,
      jacket: '#4F6580', jacketShade: '#3D5066', inner: '#DCE8F2',
      pantsA: '#22314D', pantsB: '#182338', shoe: '#0E1329',
      defaultPose: 'idle'
    }
  };

  // Even-odd filled rounded rect eyeglass frame (TRUE 0% stroke!)
  function drawFilledFrameRect(parent, x, y, w, h, rx, t, fillCol) {
    const outer = roundedRectPath(x, y, w, h, rx);
    const irx = Math.max(1, rx - t);
    const inner = roundedRectPath(x + t, y + t, Math.max(2, w - 2 * t), Math.max(2, h - 2 * t), irx);
    return PA(`${outer} ${inner}`, fillCol, parent, { 'fill-rule': 'evenodd' });
  }

  function roundedRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    return (
      `M ${(x + rr).toFixed(2)} ${y.toFixed(2)} ` +
      `H ${(x + w - rr).toFixed(2)} ` +
      `Q ${(x + w).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + rr).toFixed(2)} ` +
      `V ${(y + h - rr).toFixed(2)} ` +
      `Q ${(x + w).toFixed(2)} ${(y + h).toFixed(2)} ${(x + w - rr).toFixed(2)} ${(y + h).toFixed(2)} ` +
      `H ${(x + rr).toFixed(2)} ` +
      `Q ${x.toFixed(2)} ${(y + h).toFixed(2)} ${x.toFixed(2)} ${(y + h - rr).toFixed(2)} ` +
      `V ${(y + rr).toFixed(2)} ` +
      `Q ${x.toFixed(2)} ${y.toFixed(2)} ${(x + rr).toFixed(2)} ${y.toFixed(2)} Z`
    );
  }

  // Zero-stroke filled smile / frown / open mouth
  function drawFilledSmile(parent, cx, cy, w, curveY, col = '#1F2855') {
    const hw = w / 2;
    return PA(
      `M ${(cx - hw).toFixed(1)} ${cy.toFixed(1)} ` +
      `Q ${cx.toFixed(1)} ${(cy + curveY).toFixed(1)} ${(cx + hw).toFixed(1)} ${cy.toFixed(1)} ` +
      `C ${(cx + hw + 1.5).toFixed(1)} ${(cy + 1.8).toFixed(1)} ${(cx + hw - 0.5).toFixed(1)} ${(cy + 3.2).toFixed(1)} ${(cx + hw - 2).toFixed(1)} ${(cy + 2.8).toFixed(1)} ` +
      `Q ${cx.toFixed(1)} ${(cy + curveY + 2.8).toFixed(1)} ${(cx - hw + 2).toFixed(1)} ${(cy + 2.8).toFixed(1)} ` +
      `C ${(cx - hw + 0.5).toFixed(1)} ${(cy + 3.2).toFixed(1)} ${(cx - hw - 1.5).toFixed(1)} ${(cy + 1.8).toFixed(1)} ${(cx - hw).toFixed(1)} ${cy.toFixed(1)} Z`,
      col,
      parent
    );
  }

  // Zero-stroke 5-finger chibi hand capsule builder
  function drawLinelessHand(parent, sideSign = 1, handStyle = 'relaxed') {
    const hf = G(sideSign < 0 ? {} : { transform: 'scale(-1,1)' }, parent);
    CI(0, 0, 11.2, '#FDFEFE', hf);
    PA('M -11.5 -2 L 11.5 -2 L 12 4 C 14.5 9 14.5 17 11 22.5 C 6.5 27.5 -8.5 27.5 -13.5 22.5 C -17 17 -15.5 8 -11.5 4 Z', '#FDFEFE', hf);

    // Thumb (filled capsule, 0% stroke)
    const thRot = handStyle === 'wave' || handStyle === 'openPalm' ? 68 : (handStyle === 'grip' ? 42 : 52);
    const thG = G({ transform: `translate(-12, 6) rotate(${thRot})` }, hf);
    R(-3, 0, 6, 13, '#FDFEFE', 3, thG);

    // 4 fingers (filled capsules, 0% stroke)
    const curls = handStyle === 'point'
      ? [0.02, 0.78, 0.82, 0.85]
      : (handStyle === 'openPalm' || handStyle === 'wave'
        ? [0.04, 0.04, 0.06, 0.10]
        : (handStyle === 'grip' ? [0.68, 0.72, 0.76, 0.80] : [0.28, 0.30, 0.32, 0.36]));
    const spread = handStyle === 'wave' ? 0.55 : (handStyle === 'openPalm' ? 0.30 : 0.05);
    const fMeta = [[-12.2, 20, 13.5], [-6.2, 23.2, 15.2], [-0.2, 24.0, 14.8], [5.6, 21.0, 12.2]];
    fMeta.forEach(([kx, ky, len], i) => {
      const ci = curls[i];
      const ang = 16 + (1.5 - i) * 10 * spread + ci * 38;
      const L = len * (1 - 0.42 * ci);
      const fg = G({ transform: `translate(${kx},${ky}) rotate(${ang.toFixed(1)})` }, hf);
      R(-2.8, 0, 5.6, L, '#FDFEFE', 2.8, fg);
    });
    return hf;
  }

  // Props attached cleanly inside hand/arm (0% floating!)
  function attachPhoneToHand(handEl, nearEar = false) {
    // Note: when elbow bends ~192 deg up to ear, local +Y in hand space points upward toward ear!
    const pg = G({ transform: nearEar ? 'translate(0, 14) rotate(180)' : 'translate(0, -10) rotate(-6)' }, handEl);
    R(-10, -28, 20, 38, '#0E1329', 5, pg);
    R(-7.5, -24, 15, 28, '#1E3C75', 3, pg);
    R(-5.5, -20, 11, 5, '#5CE1E6', 2, pg);
    R(-5.5, -12, 8, 4, '#F4B942', 2, pg);
    R(-12, -8, 6, 12, '#FDFEFE', 3, pg);
    R(6, -14, 6, 6, '#FDFEFE', 3, pg);
    R(6, -6, 6, 6, '#FDFEFE', 3, pg);
    return pg;
  }

  function attachLeafFolder(handEl, sideSign = 1) {
    const fg = G({ transform: `translate(${sideSign * 4}, 14) rotate(${sideSign * -8})` }, handEl);
    R(-28, -22, 56, 68, '#FDFEFE', 7, fg, { filter: 'url(#propRimShadow)' });
    R(-28, -22, 12, 68, '#057A7C', 4, fg);
    R(-8, -8, 26, 5, '#1F2855', 2.5, fg, { opacity: '0.35' });
    // Green leaf mark (Map program bertanda daun)
    PA('M 4 14 C -10 10 -12 -4 4 -8 C 18 -4 18 10 4 14 Z', '#7BC67E', fg);
    PA('M 4 14 L 4 -6', '#057A7C', fg);
    // Wrapping fingers over top-inner edge
    R(-12, -26, 24, 9, '#FDFEFE', 4.5, fg);
    return fg;
  }

  function attachHelmetInHand(handEl) {
    // White safety helmet carried naturally by brim (dijinjing!)
    const hg = G({ transform: 'translate(4, 22) rotate(48)' }, handEl);
    PA('M -34 10 C -34 -24 34 -24 34 10 Z', '#FDFEFE', hg, { filter: 'url(#propRimShadow)' });
    PA('M -10 -15 L 10 -15 L 14 10 L -14 10 Z', '#E6F2FA', hg);
    R(-4, -17, 8, 26, '#057A7C', 3, hg);
    R(-39, 7, 78, 8, '#DCE8F2', 4, hg);
    R(-39, 7, 78, 3, '#057A7C', 1.5, hg);
    R(-12, 2, 24, 9, '#FDFEFE', 4.5, hg);
    return hg;
  }

  function attachClipboardInHand(handEl) {
    const cg = G({ transform: 'translate(-2, 10) rotate(-8)' }, handEl);
    R(-24, -18, 48, 62, '#8A5630', 6, cg, { filter: 'url(#propRimShadow)' });
    R(-19, -11, 38, 48, '#FDFEFE', 3, cg);
    R(-10, -22, 20, 8, '#057A7C', 3, cg);
    R(-13, -3, 26, 4.5, '#2796A3', 2, cg);
    R(-13, 6, 22, 4.5, '#1F2855', 2, cg, { opacity: '0.45' });
    R(-13, 15, 24, 4.5, '#7BC67E', 2, cg);
    R(-13, 24, 18, 4.5, '#1F2855', 2, cg, { opacity: '0.35' });
    return cg;
  }

  function attachTabletInHand(handEl) {
    const tg = G({ transform: 'translate(0, -18) rotate(-5)' }, handEl);
    R(-26, -34, 52, 68, '#0E1329', 7, tg, { filter: 'url(#propRimShadow)' });
    R(-21, -28, 42, 54, '#162D5E', 4, tg);
    R(-16, -22, 32, 7, '#057A7C', 2.5, tg);
    R(-16, -10, 14, 18, '#5CE1E6', 2.5, tg);
    R(2, -10, 14, 18, '#F4B942', 2.5, tg);
    R(-16, 13, 32, 7, '#7BC67E', 2.5, tg);
    R(-28, 2, 7, 14, '#FDFEFE', 3.5, tg);
    R(21, -4, 7, 14, '#FDFEFE', 3.5, tg);
    return tg;
  }

  function attachWaterCanInHand(handEl) {
    const wg = G({ transform: 'translate(18, 14) rotate(56)' }, handEl);
    // Handle
    PA('M -18 -20 C -26 -38 8 -40 12 -20', '#2796A3', wg);
    // Spout tilted gently forward-down in pouring pose
    PA('M 14 -6 L 44 -20 L 48 -14 L 16 4 Z', '#2796A3', wg);
    EL(47, -17, 4, 7, '#5CE1E6', wg);
    // Can body
    R(-18, -20, 36, 34, '#057A7C', 7, wg);
    R(-14, -16, 28, 8, '#5CE1E6', 4, wg, { opacity: '0.45' });
    return wg;
  }

  // Canonical Head Renderer (Front 0° & 3/4 ±42°) — head scale strictly 0.255!
  function buildFrontOr34Head(parent, spec, gDir = 0, opts = {}) {
    const headG = G({ transform: 'translate(0, -142)' }, parent);
    const turnX = gDir * 8.5;
    const htg = G({ transform: `translate(${turnX.toFixed(1)}, 0)` }, headG);

    const svgWrap = (fn) => {
      const wg = G({ transform: 'scale(0.255) translate(-3435.80, -856.87)' }, htg);
      fn(wg);
      return wg;
    };

    const hairCol = '#1F2855';

    // 1. Back hair dome per character
    if (spec.hairStyle === 'nadia') {
      svgWrap((wg) => PA(S.NADIA_HAIR_BACK, hairCol, wg));
    } else if (spec.hairStyle === 'hijab_laras') {
      // Hijab outer rounded dome behind face & neck
      PA('M -86 -52 C -94 -138 -52 -174 0 -174 C 52 -174 94 -138 86 -52 C 84 -10 72 14 54 18 L -54 18 C -72 14 -84 -10 -86 -52 Z', spec.hijab, htg);
      PA('M -72 -58 C -76 -120 -42 -152 0 -152 C 42 -152 76 -120 72 -58 C 70 -18 54 8 0 12 C -54 8 -70 -18 -72 -58 Z', spec.hijabShade, htg);
    } else if (spec.hairStyle === 'sanggul') {
      // Prominent high sanggul chignon bun sitting visibly above/behind crown!
      CI(gDir * -14, -172, 33, hairCol, htg);
      CI(gDir * -14, -172, 26, '#293570', htg, { opacity: '0.42' });
      // Gold hairpin accent
      R(gDir * -14 - 22, -176, 44, 5, '#F4B942', 2.5, htg, { transform: 'rotate(-14)' });
      svgWrap((wg) => PA(S.RAKA_HAIR_BACK, hairCol, wg));
    } else {
      svgWrap((wg) => PA(S.RAKA_HAIR_BACK, hairCol, wg));
    }

    // 2. Canonical #FDFEFE Face Bowl (scale 0.255, 0% stroke!)
    svgWrap((wg) => PA(S.FACE_HERO, '#FDFEFE', wg));

    // Rim highlight on face edge if seasonal rim specified
    if (opts.rimColor) {
      PA('M 54 -128 C 76 -108 78 -56 64 -24', opts.rimColor, htg, { opacity: '0.28' });
    }

    // 3. Facial Features (Eyes, Brows, Mustache, Glasses, Mouth — 0% stroke!)
    const exL = -25.5 + gDir * 12.5;
    const exR =  25.5 + gDir * 12.5;
    const rxL = 7.2 + gDir * 0.8;
    const rxR = 7.2 - gDir * 0.8;
    const ecy = -53.0;

    EL(exL, ecy, rxL, 11.2, '#1F2855', htg);
    EL(exR, ecy, rxR, 11.2, '#1F2855', htg);
    CI(exL + (gDir >= 0 ? 1.8 : -1.5), ecy - 4.0, 2.2, '#FFFFFF', htg);
    CI(exR + (gDir >= 0 ? 1.8 : -1.5), ecy - 4.0, 2.2, '#FFFFFF', htg);

    // Expressive Brows (filled paths, 0% stroke!)
    const bY = ecy - 18.5;
    if (opts.mood === 'worried') {
      PA(`M ${(exL - 10).toFixed(1)} ${(bY + 3).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 2).toFixed(1)} ${(exL + 10).toFixed(1)} ${(bY - 4).toFixed(1)} L ${(exL + 9).toFixed(1)} ${(bY - 0.5).toFixed(1)} Q ${exL.toFixed(1)} ${(bY + 1).toFixed(1)} ${(exL - 9).toFixed(1)} ${(bY + 5.5).toFixed(1)} Z`, '#1F2855', htg);
      PA(`M ${(exR - 10).toFixed(1)} ${(bY - 4).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 2).toFixed(1)} ${(exR + 10).toFixed(1)} ${(bY + 3).toFixed(1)} L ${(exR + 9).toFixed(1)} ${(bY + 5.5).toFixed(1)} Q ${exR.toFixed(1)} ${(bY + 1).toFixed(1)} ${(exR - 9).toFixed(1)} ${(bY - 0.5).toFixed(1)} Z`, '#1F2855', htg);
    } else {
      PA(`M ${(exL - 11).toFixed(1)} ${(bY + 1).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 6).toFixed(1)} ${(exL + 10).toFixed(1)} ${(bY + 1).toFixed(1)} L ${(exL + 9).toFixed(1)} ${(bY + 4).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 2.5).toFixed(1)} ${(exL - 10).toFixed(1)} ${(bY + 4).toFixed(1)} Z`, '#1F2855', htg);
      PA(`M ${(exR - 10).toFixed(1)} ${(bY + 1).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 6).toFixed(1)} ${(exR + 11).toFixed(1)} ${(bY + 1).toFixed(1)} L ${(exR + 10).toFixed(1)} ${(bY + 4).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 2.5).toFixed(1)} ${(exR - 9).toFixed(1)} ${(bY + 4).toFixed(1)} Z`, '#1F2855', htg);
    }

    // Pak Darma Mustache (berkumis — clean lineless crescent)
    const mx = gDir * 12.5;
    if (spec.mustache) {
      PA(
        `M ${mx - 15} -30 C ${mx - 10} -37 ${mx - 2} -37 ${mx} -33 C ${mx + 2} -37 ${mx + 10} -37 ${mx + 15} -30 ` +
        `C ${mx + 12} -27 ${mx + 4} -28 ${mx} -30 C ${mx - 4} -28 ${mx - 12} -27 ${mx - 15} -30 Z`,
        '#1F2855',
        htg
      );
      drawFilledSmile(htg, mx, -22, 11, 2.2, '#1F2855');
    } else if (opts.mood === 'worried') {
      drawFilledSmile(htg, mx, -23, 12, -3.5, '#1F2855');
    } else {
      drawFilledSmile(htg, mx, -26, 15, 4.8, '#1F2855');
    }

    // Eyeglasses (filled evenodd frames — 0% stroke!)
    if (spec.glasses === 'thin_teal') {
      const lw = 28 + gDir * 2.0, rw = 28 - gDir * 2.0;
      const lx = exL - lw / 2, rx = exR - rw / 2, gy = ecy - 10.5;
      R(lx + 1, gy + 1, lw - 2, 19, 'rgba(92,225,230,0.14)', 4, htg);
      R(rx + 1, gy + 1, rw - 2, 19, 'rgba(92,225,230,0.14)', 4, htg);
      drawFilledFrameRect(htg, lx, gy, lw, 21, 5, 2.3, '#2796A3');
      drawFilledFrameRect(htg, rx, gy, rw, 21, 5, 2.3, '#2796A3');
      R(lx + lw - 0.5, gy + 8.5, Math.max(2, rx - (lx + lw) + 1), 2.3, '#2796A3', 1, htg);
    } else if (spec.glasses === 'thick_navy') {
      const lw = 30 + gDir * 2.0, rw = 30 - gDir * 2.0;
      const lx = exL - lw / 2, rx = exR - rw / 2, gy = ecy - 11.5;
      R(lx + 2, gy + 2, lw - 4, 19, 'rgba(207,227,238,0.22)', 3, htg);
      R(rx + 2, gy + 2, rw - 4, 19, 'rgba(207,227,238,0.22)', 3, htg);
      drawFilledFrameRect(htg, lx, gy, lw, 23, 4.5, 4.2, '#1F2855');
      drawFilledFrameRect(htg, rx, gy, rw, 23, 4.5, 4.2, '#1F2855');
      R(lx + lw - 0.5, gy + 8, Math.max(2, rx - (lx + lw) + 1), 4.0, '#1F2855', 1.5, htg);
    }

    // 4. Front Hair / Bangs / Hijab Frame
    if (spec.hairStyle === 'nadia') {
      svgWrap((wg) => PA(S.NADIA_BANGS, hairCol, wg));
    } else if (spec.hairStyle === 'hijab_laras') {
      // Hijab top forehead curve framing face cleanly in oval
      PA('M -84 -58 C -86 -136 -46 -170 0 -170 C 46 -170 86 -136 84 -58 C 72 -96 42 -118 0 -118 C -42 -118 -72 -96 -84 -58 Z', spec.hijab, htg);
      PA('M -74 -64 C -68 -114 -36 -136 0 -136 C 36 -136 68 -114 74 -64 C 58 -94 32 -112 0 -112 C -32 -112 -58 -94 -74 -64 Z', spec.hijabShade, htg, { opacity: '0.68' });
    } else if (spec.hairStyle === 'bram') {
      // Neat swept executive hair + greying silver temples (#9AA6B8)
      PA('M -76 -48 C -88 -108 -56 -166 0 -166 C 58 -166 88 -112 76 -48 C 68 -96 34 -116 -6 -112 C -46 -108 -68 -86 -76 -48 Z', hairCol, htg);
      // Side sweep accent
      PA('M -18 -140 C 16 -138 48 -118 68 -84 C 34 -102 -8 -106 -36 -96 Z', '#2B366B', htg, { opacity: '0.45' });
      // Grey temples (rambut beruban di pelipis)
      PA('M -78 -54 C -82 -76 -78 -98 -68 -108 C -65 -88 -66 -68 -70 -50 Z', '#A7B4C7', htg);
      PA('M 78 -54 C 82 -76 78 -98 68 -108 C 65 -88 66 -68 70 -50 Z', '#A7B4C7', htg);
    } else if (spec.hairStyle === 'darma') {
      // Senior parted hair (higher forehead)
      PA('M -76 -52 C -86 -110 -54 -164 0 -164 C 54 -164 86 -110 76 -52 C 64 -92 36 -112 10 -112 C -14 -112 -46 -98 -76 -52 Z', hairCol, htg);
    } else if (spec.hairStyle === 'sanggul') {
      // Sleek side-parted hair with face-framing wisps
      PA('M -76 -46 C -86 -108 -54 -164 0 -164 C 54 -164 86 -108 76 -46 C 64 -94 34 -116 6 -114 C -26 -112 -58 -92 -76 -46 Z', hairCol, htg);
    } else if (spec.hairStyle === 'joko') {
      // Short sporty cropped bangs
      PA('M -74 -58 C -84 -114 -52 -164 0 -164 C 52 -164 84 -114 74 -58 C 62 -92 34 -106 0 -106 C -34 -106 -62 -92 -74 -58 Z', hairCol, htg);
      PA('M -28 -106 L -12 -92 L 2 -106 L 16 -93 L 32 -106 Z', hairCol, htg);
    } else {
      // Raka canonical center-parted curtain hair
      svgWrap((wg) => PA(S.RAKA_BANGS, hairCol, wg));
    }

    return { headG, htg };
  }

  // Canonical Side-Profile Renderer (±90°, 0% stroke, aligned 1:1 to floor=0, collar=-334, eye=-387, crown=-500)
  function drawCharacterSide(parent, x, y, sc, spec, pose = 'idle', dir = 1, opts = {}) {
    const effSc = sc * spec.scaleMul;
    const g = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${(effSc * dir).toFixed(4)},${effSc.toFixed(4)})`,
      'data-is-char': '1'
    }, parent);

    EL(0, 5, 56, 10, 'url(#tcFloorContact)', g);

    // 1. Wide straight-flared side trousers + forward rounded-toe side shoes flush on floor y=0 (0% stroke)
    const drawSideLeg = (hipX, pCol, sCol, thighRot, shinRot) => {
      const tg = G({ transform: `translate(${hipX}, -192) rotate(${thighRot})` }, g);
      PA('M -23 -10 C -23 -24 21 -24 21 -10 L 23 94 C 23 106 -24 106 -24 94 Z', pCol, tg);
      const sg = G({ transform: `translate(0, 92) rotate(${shinRot})` }, tg);
      CI(0, 0, 22.5, pCol, sg);
      const fg = G({ transform: 'translate(0, 88)' }, sg);
      PA('M -24 -12 L 18 -12 C 34 -12 42 -1 37 11 C 24 12 -14 12 -24 11 C -27 6 -26 -6 -24 -12 Z', sCol, fg);
      PA('M -23 -8 L 22 -8 L 25 81 C 10 84 -12 84 -26 81 Z', pCol, sg);
      return { tg, sg, hipX };
    };
    const isWalk = pose === 'walk';
    const sideLegB = drawSideLeg(4, spec.pantsB, spec.shoe, isWalk ? -18 : 0, isWalk ? 16 : 0);
    const sideLegA = drawSideLeg(-2, spec.pantsA, spec.shoe, isWalk ? 18 : 0, isWalk ? 6 : 0);

    // 2. Torso (y = -334 .. -192, anchored at -192)
    const tEl = G({ transform: 'translate(0, -192)' }, g);

    // Far arm helper (0% stroke)
    const drawSideArm = (shX, shY, armCol, cuffCol, aRot, fRot, propFn) => {
      const ag = G({ transform: `translate(${shX},${shY}) rotate(${aRot})` }, tEl);
      CI(0, 0, 17, armCol, ag);
      PA('M -17 0 L 17 0 L 16.5 54 L -16.5 54 Z', armCol, ag);
      const fg = G({ transform: `translate(0, 52) rotate(${fRot})` }, ag);
      CI(0, 0, 16.5, armCol, fg);
      PA('M -16.5 0 L 16.5 0 L 15.5 36 L -15.5 36 Z', armCol, fg);
      const hg = G({ transform: 'translate(0, 42)' }, fg);
      // Rounded U-mitten palm + forward thumb (0% stroke!)
      PA('M 8 2 C 19 4 21 15 12 19 C 9 20 6 17 6 13 Z', '#FDFEFE', hg);
      PA('M -12 -4 L 11 -4 L 11 18 C 11 31 -12 31 -12 18 Z', '#FDFEFE', hg);
      PA('M -11 -2 L -4 -2 L -4 25 C -9 24 -11 21 -11 17 Z', '#DCE7F3', hg, { opacity: '0.72' });
      if (propFn) propFn(hg);
      // Thick rolled wrist cuff (0% stroke)
      R(-20, 24, 40, 17, cuffCol, 7, fg);
      return ag;
    };

    const farArmCol = spec.isSafetyVest ? spec.shirtShade : spec.jacketShade;
    const nearArmCol = spec.isSafetyVest ? spec.shirtBase : spec.jacket;
    const farArmPack = drawSideArm(8, -122, farArmCol, spec.jacketShade, isWalk ? -18 : 0, isWalk ? -12 : -4);

    // A-line trapezoidal side torso (`y = -142 .. -8` -> global `-334 .. -200`)
    const sw = spec.shoulderW > 50 ? 1.12 : 1.0;
    const torsoFill = spec.isBatik ? 'url(#tcBatikDarmaPat)' : spec.jacket;
    PA(
      `M ${(-24 * sw).toFixed(1)} -140 C ${(-33 * sw).toFixed(1)} -130 -38 -78 -46 -12 ` +
      'C -47 -7 -42 -5 -32 -5 C -8 -3 18 -3 36 -6 C 43 -7 45 -10 44 -15 ' +
      `C 37 -78 ${(32 * sw).toFixed(1)} -128 ${(20 * sw).toFixed(1)} -140 C 8 -144 -12 -144 ${(-24 * sw).toFixed(1)} -140 Z`,
      torsoFill,
      tEl
    );
    PA(`M ${(-24 * sw).toFixed(1)} -140 C ${(-33 * sw).toFixed(1)} -130 -38 -78 -46 -12 C -47 -7 -42 -5 -32 -5 L -8 -4 L -8 -140 Z`, spec.jacketShade, tEl, { opacity: '0.45' });

    if (spec.id === 'raka') {
      PA('M 17 -140 L 25 -140 C 33 -118 37 -72 41 -8 L 30 -6 Z', '#FDFEFE', tEl);
      PA('M 10 -140 L 21 -140 L 28 -88 L 16 -72 Z', spec.lapel, tEl);
      // Crossbody strap + compact satchel clearly visible at back-hip
      PA('M -22 -138 L 22 -28 L 14 -22 L -30 -132 Z', '#0E1329', tEl);
      R(-38, -32, 46, 36, '#17254A', 8, tEl);
      R(-38, -32, 46, 14, '#2796A3', 6, tEl);
      R(-19, -22, 8, 6, '#F4B942', 2, tEl);
    } else if (spec.hairStyle === 'hijab_laras') {
      // Draped teal hijab cape over side shoulder
      PA('M -32 -142 C -38 -110 -32 -84 -10 -78 C 12 -74 32 -88 32 -128 Z', spec.hijab, tEl);
    }

    // 3. Canon Side Head (pivot at y = -142 -> global -334, matching Front/3-4 chin exactly!)
    const hEl = G({ transform: 'translate(0, -142)' }, tEl);
    const hairCol = '#1F2855';
    if (spec.hairStyle === 'nadia') {
      PA('M -92 2 C -104 -56 -88 -172 -14 -188 C 40 -190 74 -148 78 -82 L 18 2 Z', '#161E42', hEl);
    }

    // Porcelain side head + cute subtle button nose + neck (0% stroke!)
    PA(
      'M -19 4 L -19 -34 L -22 -106 ' +
      'C 26 -108 58 -96 61 -62 ' +
      'L 62 -52 C 63 -49 70 -45 70 -40 C 70 -35 64 -33 62 -30 ' +
      'C 62 -9 48 0 18 0 L 11 0 L 11 4 Z',
      '#FDFEFE',
      hEl
    );
    // Subtle chin shade (0% stroke)
    PA('M -18 -2 Q 2 -1 12 0 L 11 5 Q -2 8 -18 4 Z', '#C9D8E8', hEl, { opacity: '0.78' });

    // Eye & Brow (`x = 47, y = -53` -> global `-387`, matching front!)
    EL(47, -53, 5.8, 11.2, '#1F2855', hEl);
    CI(48.8, -56.8, 2.1, '#FFFFFF', hEl);
    PA('M 35.5 -71.5 Q 46 -77.5 56.5 -72.0 L 55.5 -68.2 Q 46 -73.2 36.5 -68.4 Z', '#1F2855', hEl);

    if (spec.mustache) {
      PA('M 42 -30 C 48 -36 58 -36 62 -30 C 57 -27 48 -27 42 -30 Z', '#1F2855', hEl);
    }
    drawFilledSmile(hEl, 53, -18.5, 11, 2.8, '#1F2855');

    // Hair Dome (with crown dip, temple sideburn, pointed nape tuft, C-ear!)
    if (spec.hairStyle === 'nadia') {
      PA('M -96 0 C -106 -54 -90 -174 -14 -189.5 C 0 -183 12 -188 26 -188 C 68 -182 82 -126 83 -74 L 64 -73 L 22 -72 C 21 -32 20 -4 18 2 Q -38 5 -96 0 Z', hairCol, hEl);
    } else if (spec.hairStyle === 'hijab_laras') {
      PA('M -88 12 C -102 -54 -84 -172 -10 -178 C 46 -182 78 -134 78 -72 L 42 -74 C 12 -74 -6 -40 -6 10 Z', spec.hijab, hEl);
      PA('M -84 12 C -94 -40 -80 -132 -18 -164 C 24 -168 58 -130 62 -76 L 44 -76 C 14 -76 -4 -40 -4 12 Z', spec.hijabShade, hEl, { opacity: '0.55' });
    } else {
      PA(
        'M -18 -8 L -34 0 L -39 -12 C -76 -24 -96 -56 -96 -94 ' +
        'C -96 -140 -58 -168 -14 -166 C -4 -165 2 -159 8 -160 C 18 -165 32 -166 46 -162 ' +
        'C 74 -152 84 -122 82 -86 C 81 -72 76 -60 70 -54 C 66 -72 53 -90 34 -98 ' +
        'C 26 -78 18 -58 10 -44 L 2 -44 L 2 -58 L -6 -26 L -18 -8 Z',
        hairCol,
        hEl
      );
      if (spec.hairStyle === 'sanggul') {
        CI(-84, -124, 30, hairCol, hEl);
        R(-96, -138, 28, 4.5, '#F4B942', 2, hEl, { transform: 'rotate(-28 -82 -136)' });
      }
      if (spec.hairStyle === 'bram') {
        PA('M -4 -52 C 4 -68 12 -86 18 -102 L 24 -98 C 18 -80 12 -64 4 -48 Z', '#A7B4C7', hEl);
      }
      // Large C-shaped porcelain ear nestled seamlessly in hair (0% stroke)
      PA('M 1 -58 C -14 -64 -24 -54 -22 -40 C -21 -28 -10 -23 0 -26 Z', '#FDFEFE', hEl);
      PA('M -4 -50 C -11 -52 -15 -45 -14 -38 C -13 -33 -8 -31 -4 -33 Z', '#CFDCEB', hEl, { opacity: '0.75' });
    }

    // Side Eyeglasses (filled evenodd — 0% stroke!)
    if (spec.glasses === 'thin_teal') {
      R(36.5, -62.5, 22, 16.5, 'rgba(92,225,230,0.14)', 4, hEl);
      drawFilledFrameRect(hEl, 35.5, -63.5, 24, 18.5, 5, 2.4, '#2796A3');
      R(2, -55, 34, 2.4, '#2796A3', 1, hEl);
    } else if (spec.glasses === 'thick_navy') {
      R(36.5, -63.5, 23, 18, 'rgba(207,227,238,0.22)', 4, hEl);
      drawFilledFrameRect(hEl, 34.5, -65.5, 27, 22, 5, 4.0, '#1F2855');
      R(2, -56, 33, 3.6, '#1F2855', 1.5, hEl);
    }

    // 4. Near Arm
    let nearAR = 0, nearFR = -6;
    if (pose === 'presentRight' || pose === 'pointR' || pose === 'presentForward') {
      nearAR = -62; nearFR = -14;
    } else if (pose === 'walk') {
      nearAR = 20; nearFR = -14;
    } else if (pose === 'phone') {
      nearAR = -44; nearFR = -96;
    }
    const nearArmPack = drawSideArm(-3, -122, nearArmCol, spec.jacketShade, nearAR, nearFR, pose === 'phone' ? (hg) => attachPhoneToHand(hg, true) : null);

    return {
      root: g, place: g, torso: tEl,
      parts: {
        isSide: true, effSc, dir, rootEl: g, torso: tEl, torsoY: -192,
        headG: hEl,
        legA: sideLegA, legB: sideLegB,
        nearArm: nearArmPack, farArm: farArmPack
      }
    };
  }

  // Canonical Rear-3/4 OTS & 180° Full Rear Renderer (0% stroke!)
  function drawCharacterRear(parent, x, y, sc, spec, isOts34 = false, dir = 1, pose = 'idle') {
    const effSc = sc * spec.scaleMul;
    const g = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${(effSc * dir).toFixed(4)},${effSc.toFixed(4)})`,
      'data-is-char': '1'
    }, parent);

    EL(0, 6, 62, 12, 'url(#tcFloorContact)', g);

    // 1. Rear Shoe Heels + Wide Flared Trousers (0% stroke)
    PA('M -54 -22 L -11 -22 C -11 8 -54 8 -54 -22 Z', spec.shoe, g);
    PA('M 11 -22 L 54 -22 C 54 8 11 8 11 -22 Z', spec.shoe, g);
    PA('M -44 -202 L -7 -202 L -9 -16 L -56 -16 C -52 -78 -47 -142 -44 -202 Z', spec.pantsA, g);
    PA('M 7 -202 L 44 -202 C 47 -142 52 -78 56 -16 L 9 -16 Z', spec.pantsB, g);

    const tEl = G({ transform: 'translate(0, -192)' }, g);
    const armCol = spec.isSafetyVest ? spec.shirtBase : spec.jacket;
    const armShCol = spec.isSafetyVest ? spec.shirtShade : spec.jacketShade;

    const drawBackArm = (sx, rot, col, cuff, foreRot = 0) => {
      const ag = G({ transform: `translate(${sx}, -124) rotate(${rot})` }, tEl);
      CI(0, 0, 17, col, ag);
      PA('M -17 0 L 17 0 L 16.5 64 L -16.5 64 Z', col, ag);
      const fg = G({ transform: `translate(0, 64) rotate(${foreRot})` }, ag);
      CI(0, 0, 16.5, col, fg);
      PA('M -16.5 0 L 16.5 0 L 13.5 52 L -13.5 52 Z', col, fg);
      const hg = G({ transform: 'translate(0, 50)' }, fg);
      CI(0, 0, 11, '#FDFEFE', hg);
      PA('M -11 -2 L 11 -2 L 13 18 C 13 26 -13 26 -13 18 Z', '#FDFEFE', hg);
      PA(sx > 0 ? 'M -11 4 C -19 6 -21 14 -15 18 L -9 14 Z' : 'M 11 4 C 19 6 21 14 15 18 L 9 14 Z', '#E4ECF5', hg);
      R(-21, 40, 42, 16, cuff, 7, fg);
    };

    const armDeg = pose === 'aPose' ? 38 : (isOts34 ? 22 : 26);
    if (pose === 'presentRight' || pose === 'pointR') {
      drawBackArm(-40, armDeg, armShCol, spec.jacketShade, 0);
      drawBackArm(40, -56, armCol, spec.jacketShade, -16);
    } else {
      drawBackArm(-40, armDeg, armShCol, spec.jacketShade, 0);
      drawBackArm(40, -armDeg, armCol, spec.jacketShade, 0);
    }

    // Clean back jacket torso (`y = -142 .. -4`, no front buttons/collars!)
    const sw = spec.shoulderW > 50 ? 1.12 : 1.0;
    const torsoFill = spec.isBatik ? 'url(#tcBatikDarmaPat)' : spec.jacket;
    PA(`M -19 -144 C -12 -150 12 -150 19 -144 L 19 -134 L -19 -134 Z`, spec.inner || '#FDFEFE', tEl);
    PA(
      `M ${(-44 * sw).toFixed(1)} -140 C ${(-54 * sw).toFixed(1)} -130 -52 -78 -62 -12 ` +
      'C -63 -6 -56 -4 -46 -4 C -18 -2 18 -2 46 -4 C 56 -4 63 -6 62 -12 ' +
      `C 52 -78 ${(54 * sw).toFixed(1)} -130 ${(44 * sw).toFixed(1)} -140 C 26 -146 -26 -146 ${(-44 * sw).toFixed(1)} -140 Z`,
      torsoFill,
      tEl
    );
    PA(`M ${(-44 * sw).toFixed(1)} -140 C ${(-54 * sw).toFixed(1)} -130 -52 -78 -62 -12 L -10 -3 L -12 -142 Z`, spec.jacketShade, tEl, { opacity: '0.35' });

    if (spec.satchel) {
      // Crossbody satchel strap across back + satchel resting at hip
      PA('M -32 -142 L 46 -24 L 36 -18 L -42 -136 Z', '#0E1329', tEl);
      R(26, -34, 42, 34, '#17254A', 8, tEl);
      R(26, -34, 42, 13, '#2796A3', 6, tEl);
      R(44, -24, 7, 5, '#F4B942', 2, tEl);
    }

    // Back Head (pivot at y = -142 -> global -334)
    const hEl = G({ transform: 'translate(0, -142)' }, tEl);
    const hairCol = '#1F2855';

    if (isOts34) {
      // +140° Rear 3/4 OTS: lower-right cheek & jaw rim + C-ear peeking cleanly out of sculpted hair (0% stroke)
      PA('M -8 -24 L 68 -88 L 78 -48 C 76 -14 48 2 14 2 L -16 2 Z', '#FDFEFE', hEl);
      PA('M -68 -36 C -96 -74 -92 -162 -8 -166 C 4 -159 10 -159 18 -165 C 72 -166 94 -116 86 -72 Q 76 -50 54 -56 C 46 -24 22 -2 -12 -2 L -22 8 L -32 -4 C -50 -8 -60 -20 -68 -36 Z', hairCol, hEl);
      // C-shaped porcelain ear cutout
      CI(52, -46, 13, '#FDFEFE', hEl);
      CI(52, -46, 6, '#CFDCEB', hEl, { opacity: '0.75' });
      if (spec.glasses === 'thin_teal') {
        R(46, -59, 20, 3, '#2796A3', 1.5, hEl, { transform: 'rotate(-8 46 -59)' });
      }
    } else {
      // 180° Full Rear: symmetrical cheek crescents + clean neck + plush wide hair dome + 2 pointed nape tufts!
      PA('M -64 -38 C -52 -10 -32 0 -16 2 L -17 8 L 17 8 L 16 2 C 32 0 52 -10 64 -38 Z', '#FDFEFE', hEl);
      if (spec.hairStyle === 'nadia') {
        PA('M 0 -174 C -16 -178 -56 -174 -78 -138 C -96 -106 -102 -54 -98 -8 C -97 -1 -90 1 -78 0 C -38 -4 38 -4 78 0 C 90 1 97 -1 98 -8 C 102 -54 96 -106 78 -138 C 56 -174 16 -178 0 -174 Z', hairCol, hEl);
      } else if (spec.hairStyle === 'hijab_laras') {
        PA('M 0 -174 C -52 -174 -86 -136 -84 -54 C -82 -10 -66 14 -36 18 L 36 18 C 66 14 82 -10 84 -54 C 86 -136 52 -174 0 -174 Z', spec.hijab, hEl);
      } else {
        PA(
          'M -6 -165 C -46 -172 -84 -138 -84 -86 C -84 -46 -60 -16 -16 -8 ' +
          'L -11 2 L -3 -6 L 4 2 L 11 -6 ' +
          'C 56 -14 84 -46 84 -86 C 84 -140 46 -172 6 -165 C 0 -162 -2 -162 -6 -165 Z',
          hairCol,
          hEl
        );
        PA('M -54 -138 C -22 -156 22 -156 54 -138 C 22 -145 -22 -145 -54 -138 Z', '#2C3B78', hEl, { opacity: '0.45' });
      }
    }

    return { root: g, place: g };
  }

  // Main Unified Character Builder:
  // Supports:
  //   drawCharacter(parent, x, y, sc, id, pose, facing, opts)
  //   OR drawCharacter(id, pose, facing, opts) where opts = { parent, x, y, sc, ... }
  function drawCharacter(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    let parent, x, y, sc, id, pose, facing, opts;
    if (typeof arg1 === 'string') {
      id = arg1;
      pose = arg2 || 'idle';
      facing = arg3 === undefined ? 'front' : arg3;
      opts = arg4 || {};
      parent = opts.parent || null;
      x = opts.x ?? 0;
      y = opts.y ?? 0;
      sc = opts.sc ?? 1.0;
    } else {
      parent = arg1;
      x = arg2 ?? 0;
      y = arg3 ?? 0;
      sc = arg4 ?? 1.0;
      id = arg5 || 'raka';
      pose = arg6 || 'idle';
      facing = arg7 === undefined ? 'front' : arg7;
      opts = arg8 || {};
    }

    const spec = CAST_SPECS[id] || CAST_SPECS.raka;
    const effPose = (pose === 'default' || !pose) ? (spec.defaultPose || 'idle') : pose;

    // Normalize facing angle
    let fNorm = facing;
    if (typeof facing === 'number') {
      const a = Math.abs(facing);
      if (facing === 1 || facing === -1) fNorm = 'threeQuarter';
      else if (a === 0) fNorm = 'front';
      else if (a >= 165) fNorm = 'rear';
      else if (a >= 115) fNorm = 'rear34';
      else if (a >= 68) fNorm = 'side';
      else fNorm = 'threeQuarter';
    }
    const dir = (typeof facing === 'number' && facing < 0) || facing === 'left' || facing === 'sideL' ? -1 : 1;

    if (fNorm === 'side' || fNorm === 'sideL' || fNorm === 'sideR') {
      return drawCharacterSide(parent, x, y, sc, spec, effPose, dir, opts);
    }
    if (fNorm === 'rear' || fNorm === 'back') {
      return drawCharacterRear(parent, x, y, sc, spec, false, dir, effPose);
    }
    if (fNorm === 'rear34' || fNorm === 'ots') {
      return drawCharacterRear(parent, x, y, sc, spec, true, dir, effPose);
    }

    const gDir = fNorm === 'front' ? 0 : dir;
    const effSc = sc * spec.scaleMul;
    const isSeated = effPose === 'seated' || effPose === 'typingSeated';

    const place = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${effSc.toFixed(4)})`,
      'data-is-char': '1'
    }, parent);
    const rootEl = G({}, place);

    // Ground contact shadow
    if (!isSeated) {
      EL(0, 6, 72, 13, 'url(#tcFloorContact)', rootEl);
    }

    // 1. Legs or Seated Chair + Bent Knees (0% stroke!)
    let legL = null, legR = null;
    if (isSeated) {
      const chairG = G({}, rootEl);
      const cAccent = opts.chairAccent || '#2796A3';
      EL(4 * dir, 4, 86, 12, 'url(#tcFloorContact)', chairG);
      R(-16 * dir - 7, -108, 14, 96, '#536A86', 5, chairG);
      PA(`M ${-16 * dir - 50} -10 L ${-16 * dir} -17 L ${-16 * dir + 50} -10 L ${-16 * dir + 48} -2 L ${-16 * dir} -8 L ${-16 * dir - 48} -2 Z`, '#6E87A4', chairG);
      [-48, 0, 48].forEach((wx) => CI(-16 * dir + wx, -5, 6.5, '#1A274D', chairG));
      PA(`M ${-16 * dir - 5} -112 C ${-52 * dir} -112 ${-62 * dir} -148 ${-58 * dir} -224 L ${-48 * dir} -224 C ${-52 * dir} -152 ${-44 * dir} -122 ${-16 * dir + 5} -122 Z`, '#4A617D', chairG);
      R(dir > 0 ? -78 : 28, -252, 48, 114, '#172959', 20, chairG);
      R(dir > 0 ? -70 : 34, -236, 34, 82, cAccent, 14, chairG, { opacity: '0.28' });

      // Far leg
      const farKneeX = 72 * dir;
      PA(`M ${-8 * dir} -138 L ${farKneeX} -130 C ${farKneeX + 20 * dir} -129 ${farKneeX + 20 * dir} -95 ${farKneeX} -95 L ${-8 * dir} -98 Z`, spec.pantsB, chairG);
      R(farKneeX - 19, -112, 38, 98, spec.pantsB, 16, chairG);
      PA(`M ${farKneeX - 20 * dir} -16 L ${farKneeX + 32 * dir} -12 C ${farKneeX + 42 * dir} -10 ${farKneeX + 40 * dir} 4 ${farKneeX + 22 * dir} 4 L ${farKneeX - 20 * dir} 4 Z`, spec.shoe, chairG);

      // Seat pad
      R(-56, -112, 108, 19, '#162856', 9, chairG);

      // Near leg
      const nearKneeX = 58 * dir;
      PA(`M ${-16 * dir} -134 L ${nearKneeX} -124 C ${nearKneeX + 21 * dir} -123 ${nearKneeX + 21 * dir} -88 ${nearKneeX} -88 L ${-16 * dir} -92 Z`, spec.pantsA, chairG);
      R(nearKneeX - 20, -106, 40, 94, spec.pantsA, 16, chairG);
      PA(`M ${nearKneeX - 20 * dir} -14 L ${nearKneeX + 34 * dir} -10 C ${nearKneeX + 44 * dir} -8 ${nearKneeX + 42 * dir} 6 ${nearKneeX + 24 * dir} 6 L ${nearKneeX - 20 * dir} 6 Z`, spec.shoe, chairG);
    } else {
      const drawStandLeg = (sx, pCol, thR, shR) => {
        const tg = G({ transform: `translate(${sx}, -192) rotate(${thR})` }, rootEl);
        PA('M -24 -12 C -24 -28 24 -28 24 -12 L 26 88 C 26 106 -26 106 -26 88 Z', pCol, tg);
        const sg = G({ transform: `translate(0, 86) rotate(${shR})` }, tg);
        CI(0, 0, 27, pCol, sg);
        PA('M -25 -10 C -25 -24 25 -24 25 -10 L 31 86 C 31 89 -31 89 -31 86 Z', pCol, sg);
        const fg = G({ transform: 'translate(0, 84)' }, sg);
        PA('M -33 -18 L 33 -18 C 36 8 26 28 0 28 C -26 28 -36 8 -33 -18 Z', spec.shoe, fg);
        return { tg, sg, sx };
      };
      const isWalk = effPose === 'walk';
      legL = drawStandLeg(-31, spec.pantsA, isWalk ? 16 : 0, isWalk ? 8 : 0);
      legR = drawStandLeg(31, spec.pantsB, isWalk ? -16 : 0, isWalk ? 14 : 0);
    }

    // 2. Torso container (seated drops hip to -122 so knees rest naturally)
    const torsoY = isSeated ? -122 : -192;
    const tEl = G({ transform: `translate(0, ${torsoY})` }, rootEl);

    const buildFrontArm = (sideSign, col, poseCfg) => {
      const sx = sideSign * spec.shoulderW;
      const ag = G({ transform: `translate(${sx}, -126) rotate(${poseCfg.armR})` }, tEl);
      CI(0, 0, 17.5, col, ag);
      PA('M -17.5 0 L 17.5 0 L 17 64 L -17 64 Z', col, ag);
      CI(0, 64, 17, col, ag);

      const fg = G({ transform: `translate(0, 64) rotate(${poseCfg.foreR})` }, ag);
      CI(0, 0, 17, col, fg);
      PA('M -17 0 L 17 0 L 13.5 56 L -13.5 56 Z', col, fg);
      CI(0, 56, 13.5, col, fg);

      const hg = G({ transform: `translate(0, 54) rotate(${poseCfg.handR || 0})` }, fg);
      drawLinelessHand(hg, sideSign, poseCfg.hand || 'relaxed');
      if (poseCfg.prop === 'phoneEar') attachPhoneToHand(hg, true);
      if (poseCfg.prop === 'folder') attachLeafFolder(hg, sideSign);
      if (poseCfg.prop === 'helmet') attachHelmetInHand(hg);
      if (poseCfg.prop === 'clipboard') attachClipboardInHand(hg);
      if (poseCfg.prop === 'tablet') attachTabletInHand(hg);
      if (poseCfg.prop === 'waterCan') attachWaterCanInHand(hg);

      // Clean cuff lip on jacket/blazer sleeves
      if (!spec.isSafetyVest && spec.id !== 'darma') {
        R(-16, 48, 32, 8, spec.jacketShade, 4, fg);
      }
      return { ag, fg, sx, poseCfg, sideSign };
    };

    // Pose table for left/right arms
    const armColL = spec.isSafetyVest ? spec.shirtBase : spec.jacket;
    const armColR = spec.isSafetyVest ? spec.shirtShade : spec.jacketShade;

    let poseL = { armR: 19, foreR: -8, hand: 'relaxed' };
    let poseR = { armR: -19, foreR: 8, hand: 'relaxed' };

    if (effPose === 'presentRight') {
      poseR = { armR: -66, foreR: -18, hand: 'openPalm' };
      poseL = { armR: 18, foreR: -10, hand: 'relaxed' };
    } else if (effPose === 'presentLeft') {
      poseL = { armR: 66, foreR: 18, hand: 'openPalm' };
      poseR = { armR: -18, foreR: 10, hand: 'relaxed' };
    } else if (effPose === 'pointR') {
      poseR = { armR: -76, foreR: -12, hand: 'point' };
    } else if (effPose === 'pointL') {
      poseL = { armR: 76, foreR: 12, hand: 'point' };
    } else if (effPose === 'wave') {
      poseR = { armR: -116, foreR: -22, hand: 'wave' };
    } else if (effPose === 'ponder') {
      poseR = { armR: -32, foreR: -106, hand: 'grip' };
    } else if (effPose === 'phone') {
      if (dir >= 0) {
        // Screen-left arm raised cleanly up beside ear
        poseL = { armR: 54, foreR: 138, hand: 'grip', prop: 'phoneEar' };
        poseR = { armR: -16, foreR: 12, hand: 'relaxed' };
      } else {
        // Screen-right arm raised cleanly up beside ear when facing left
        poseR = { armR: -54, foreR: -138, hand: 'grip', prop: 'phoneEar' };
        poseL = { armR: 16, foreR: -12, hand: 'relaxed' };
      }
    } else if (effPose === 'holdHelmet') {
      poseL = { armR: 18, foreR: -4, hand: 'grip', prop: 'helmet' };
      poseR = { armR: -24, foreR: -28, hand: 'grip', prop: 'clipboard' };
    } else if (effPose === 'holdFolder') {
      poseL = { armR: 22, foreR: 26, hand: 'grip', prop: 'folder' };
      poseR = { armR: -16, foreR: 8, hand: 'relaxed' };
    } else if (effPose === 'holdTablet') {
      poseL = { armR: 24, foreR: 52, hand: 'grip', prop: 'tablet' };
      poseR = { armR: -24, foreR: 12, hand: 'openPalm' };
    } else if (effPose === 'waterCan') {
      poseR = { armR: -42, foreR: -18, hand: 'grip', prop: 'waterCan' };
      poseL = { armR: 18, foreR: -10, hand: 'relaxed' };
    } else if (effPose === 'seated' || effPose === 'typingSeated') {
      poseL = dir >= 0 ? { armR: -26, foreR: -44, hand: 'relaxed' } : { armR: -12, foreR: 70, hand: 'relaxed' };
      poseR = dir >= 0 ? { armR: 12, foreR: -70, hand: 'relaxed' } : { armR: 26, foreR: 44, hand: 'relaxed' };
    }

    // Rear arm before torso
    let armPackL = null, armPackR = null;
    if (dir >= 0) armPackR = buildFrontArm(1, armColR, poseR);
    else armPackL = buildFrontArm(-1, armColR, poseL);

    // Torso Garment (0% stroke!)
    const sw = spec.shoulderW / 46;
    const txL = -46 * sw, txR = 46 * sw;
    const tBotL = -72 * sw, tBotR = 72 * sw;
    const torsoClipId = nextClipId('torso');
    const defs = document.querySelector('defs');
    if (defs && spec.isBatik) {
      const cp = T.N('clipPath', { id: torsoClipId }, defs);
      PA(`M ${txL} -144 C ${txL - 12} -136 ${txL - 16} -96 ${tBotL} 8 C -34 18 34 18 ${tBotR} 8 C ${txR + 16} -96 ${txR + 12} -136 ${txR} -144 Z`, '#000', cp);
    }

    if (spec.isSafetyVest) {
      // Mas Joko: Grey tee + Orange safety vest + reflective high-vis stripes
      PA(`M ${txL} -144 C ${txL - 12} -136 ${txL - 16} -96 ${tBotL} 8 C -34 18 34 18 ${tBotR} 8 C ${txR + 16} -96 ${txR + 12} -136 ${txR} -144 Z`, spec.shirtBase, tEl);
      PA('M -17 -144 C -8 -126 8 -126 17 -144 Z', '#E6EEF5', tEl);
      // Orange vest front panels
      PA(`M -16 -144 L ${txL} -144 C ${txL - 10} -136 ${txL - 12} -96 ${tBotL + 4} 10 L -14 14 Z`, spec.jacket, tEl);
      PA(`M 16 -144 L ${txR} -144 C ${txR + 10} -136 ${txR + 12} -96 ${tBotR - 4} 10 L 14 14 Z`, spec.jacket, tEl);
      R(-14, -64, 28, 76, spec.jacket, 4, tEl);
      // Reflective high-vis strips (#E8F2F7)
      R(-56, -42, 112, 11, '#E8F2F7', 3, tEl);
      R(-39, -142, 11, 102, '#E8F2F7', 3, tEl);
      R(28, -142, 11, 102, '#E8F2F7', 3, tEl);
      // Central zipper line (filled thin rect)
      R(-2, -64, 4, 78, spec.jacketShade, 2, tEl);
    } else if (spec.isBatik) {
      // Pak Darma: Dark blue batik shirt
      PA(`M ${txL} -144 C ${txL - 12} -136 ${txL - 16} -96 ${tBotL} 8 C -34 18 34 18 ${tBotR} 8 C ${txR + 16} -96 ${txR + 12} -136 ${txR} -144 Z`, 'url(#tcBatikDarmaPat)', tEl);
      PA('M -22 -144 L -32 -124 L -6 -130 Z', '#112752', tEl);
      PA('M 22 -144 L 32 -124 L 6 -130 Z', '#112752', tEl);
      R(-5, -138, 10, 152, '#112752', 3, tEl);
      [-110, -76, -42, -8].forEach((by) => CI(0, by, 2.2, '#F4B942', tEl));
    } else if (spec.id === 'bram') {
      // Pak Bram: Broad charcoal executive suit + white shirt + teal tie
      PA(`M ${txL} -144 C ${txL - 14} -136 ${txL - 18} -96 ${tBotL} 12 C -34 22 34 22 ${tBotR} 12 C ${txR + 18} -96 ${txR + 14} -136 ${txR} -144 Z`, spec.jacket, tEl);
      PA(`M ${txL - 6} -98 C ${txL - 12} -66 ${txL - 14} -32 ${tBotL} 12 L ${tBotL + 16} 12 C ${txL} -28 ${txL} -66 ${txL + 4} -94 Z`, spec.jacketShade, tEl, { opacity: '0.55' });
      PA('M -24 -144 L 0 -70 L 24 -144 Z', spec.inner, tEl);
      PA('M -5.5 -134 L 5.5 -134 L 9 -80 L 0 -68 L -9 -80 Z', spec.tie, tEl);
      PA('M -24 -144 L -44 -108 L -30 -98 L -36 -84 L 0 -70 Z', spec.lapel, tEl);
      PA('M 24 -144 L 44 -108 L 30 -98 L 36 -84 L 0 -70 Z', spec.lapel, tEl);
    } else if (spec.hairStyle === 'hijab_laras') {
      // Bu Laras: Mustard blouse + gracefully draped light-teal hijab over shoulders
      PA(`M ${txL} -144 C ${txL - 12} -136 ${txL - 16} -96 ${tBotL} 12 C -34 20 34 20 ${tBotR} 12 C ${txR + 16} -96 ${txR + 12} -136 ${txR} -144 Z`, spec.jacket, tEl);
      PA('M -52 -144 C -58 -116 -46 -80 0 -74 C 46 -80 58 -116 52 -144 Z', spec.hijab, tEl);
      PA('M -38 -144 C -40 -122 -24 -94 0 -90 C 24 -94 40 -122 38 -144 Z', spec.hijabShade, tEl, { opacity: '0.50' });
    } else {
      // Raka / Nadia / Wulan tailored open-front jacket/blazer over inner shirt
      PA(`M -24 -144 L 24 -144 L 22 14 L -22 14 Z`, spec.inner, tEl);
      PA('M -16 -144 L 0 -116 L 16 -144 Z', 'rgba(20,34,68,0.10)', tEl);
      PA(`M -18 -144 L ${txL} -144 C ${txL - 12} -136 ${txL - 16} -96 ${tBotL} 14 C ${tBotL} 20 -64 23 -52 23 L -19 23 C -15 23 -14 18 -14 11 L -14 -72 Z`, spec.jacket, tEl);
      PA(`M 18 -144 L ${txR} -144 C ${txR + 12} -136 ${txR + 16} -96 ${tBotR} 14 C ${tBotR} 20 64 23 52 23 L 19 23 C 15 23 14 18 14 11 L 14 -72 Z`, spec.jacket, tEl);
      PA('M -18 -144 L -38 -108 L -26 -98 L -32 -84 L -14 -58 Z', spec.lapel || spec.jacketShade, tEl);
      PA('M 18 -144 L 38 -108 L 26 -98 L 32 -84 L 14 -58 Z', spec.lapel || spec.jacketShade, tEl);

      // Raka Lanyard ID + Crossbody Satchel Strap & Bag
      if (spec.lanyard) {
        PA('M -16 -144 L -3 -84 L 3 -84 L 16 -144 L 11 -144 L 0 -92 L -11 -144 Z', '#0E1329', tEl);
        R(-10, -86, 20, 26, '#FDFEFE', 4, tEl);
        R(-10, -86, 20, 7, '#5CE1E6', 3, tEl);
        CI(0, -73, 3.2, '#1F2855', tEl);
      }
      if (spec.satchel) {
        PA('M -32 -144 L 58 -22 L 50 -16 L -40 -138 Z', '#0E1329', tEl);
        R(44, -28, 34, 34, '#17254A', 7, tEl);
        R(44, -28, 34, 12, '#2796A3', 5, tEl);
        R(58, -19, 6, 5, '#F4B942', 2, tEl);
      }
    }

    // Front arm (in front of torso, behind head)
    if (dir >= 0) armPackL = buildFrontArm(-1, armColL, poseL);
    else armPackR = buildFrontArm(1, armColL, poseR);

    // 3. Head on top of torso
    const headPack = buildFrontOr34Head(tEl, spec, gDir, opts);

    return {
      root: place, place, torso: tEl,
      parts: {
        isSide: false, effSc, dir, rootEl, torso: tEl, torsoY,
        headG: headPack.headG, htg: headPack.htg,
        legL, legR, armL: armPackL, armR: armPackR
      }
    };
  }

  // ============================================================================
  // REUSABLE 2-BONE IK SOLVER & PROPORTIONAL TOP-DOWN RAKA SHOULDER-IN-FRAME RIG
  // Strict constant bone lengths (L1, L2) with 0% stretch + plush chibi hand!
  // ============================================================================
  function solveTwoBoneIK(sx, sy, tx, ty, L1, L2, bendSign = 1) {
    const dx = tx - sx;
    const dy = ty - sy;
    const rawD = Math.hypot(dx, dy);
    const maxD = (L1 + L2) * 0.992;
    const minD = Math.abs(L1 - L2) + 14;
    const d = Math.max(minD, Math.min(maxD, rawD));
    const baseAng = Math.atan2(dy, dx);
    const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / Math.max(1e-6, 2 * L1 * d)));
    const alpha = Math.acos(cosA);
    const armAng = baseAng + bendSign * alpha;
    const ex = sx + Math.cos(armAng) * L1;
    const ey = sy + Math.sin(armAng) * L1;
    const clampedTx = sx + Math.cos(baseAng) * d;
    const clampedTy = sy + Math.sin(baseAng) * d;
    const foreAng = Math.atan2(clampedTy - ey, clampedTx - ex);
    const fx = ex + Math.cos(foreAng) * L2;
    const fy = ey + Math.sin(foreAng) * L2;
    return {
      sx, sy, ex, ey, fx, fy, L1, L2,
      armDeg: (armAng * 180) / Math.PI,
      foreDeg: (foreAng * 180) / Math.PI
    };
  }

  function drawTopDownRakaIK(parent, opts = {}) {
    const L1 = opts.L1 || 144;
    const L2 = opts.L2 || 136;
    const shDx = opts.shDx !== undefined ? opts.shDx : 82;
    const shDy = opts.shDy !== undefined ? opts.shDy : -12;
    const sleeveCol = opts.sleeveCol || '#057A7C';
    const sleeveShade = opts.sleeveShade || '#045D5F';
    const bendSign = opts.bendSign !== undefined ? opts.bendSign : 1;

    const root = G({ 'data-is-char': '1', 'data-qc-role': 'topdown_raka' }, parent);

    // 1. Top-down Body + Head + Resting Left Arm (anchors scale visibly to Raka's proportions!)
    const bodyG = G({}, root);
    if (!opts.hideBody) {
      // Soft desk/floor contact shadow under shoulders
      EL(0, 12, 118, 62, 'rgba(9,14,34,0.22)', bodyG);
      // Resting left forearm & chibi hand near lower-left desk edge
      PA('M -82 -8 C -106 2 -118 -34 -96 -62 L -74 -50 C -92 -28 -82 -14 -68 -16 Z', sleeveCol, bodyG);
      R(-101, -68, 28, 12, '#FDFEFE', 5, bodyG, { transform: 'rotate(24 -87 -62)' });
      CI(-82, -74, 15, '#FDFEFE', bodyG);
      R(-73, -88, 12, 18, '#FDFEFE', 6, bodyG, { transform: 'rotate(18 -67 -79)' });

      // Broad tailored #057A7C jacket shoulders & upper back
      PA('M -102 36 C -106 -14 -82 -44 -48 -48 L 48 -48 C 82 -44 106 -14 102 36 C 98 68 -98 68 -102 36 Z', sleeveCol, bodyG);
      PA('M -102 36 C -106 -14 -82 -44 -48 -48 L -14 -48 L -18 58 C -66 56 -98 48 -102 36 Z', sleeveShade, bodyG, { opacity: '0.45' });
      // White inner shirt collar + crossbody dark satchel strap
      PA('M -32 -46 C -16 -58 16 -58 32 -46 L 26 -30 C 12 -36 -12 -36 -26 -30 Z', '#FDFEFE', bodyG);
      PA('M -56 -44 L 64 52 L 50 60 L -68 -36 Z', '#0E1329', bodyG);

      // Plush #1F2855 top-down chibi head dome + subtle brow/glasses edge peeking forward
      const headG = G({ transform: 'translate(0, -34)' }, bodyG);
      EL(0, 6, 86, 74, 'rgba(9,14,34,0.20)', headG);
      // Subtle porcelain forehead & glasses temple peeking forward under bangs
      PA('M -34 -56 C -18 -70 18 -70 34 -56 L 24 -44 L -24 -44 Z', '#FDFEFE', headG);
      R(-24, -67, 18, 6, '#2796A3', 2, headG);
      R(6, -67, 18, 6, '#2796A3', 2, headG);
      R(-7, -65, 14, 3.5, '#2796A3', 1.5, headG);
      // Plush dark-navy chibi hair crown
      PA('M -76 2 C -82 -48 -46 -68 -6 -62 C 0 -58 4 -58 10 -62 C 48 -68 82 -46 76 2 C 72 44 40 62 0 62 C -40 62 -72 44 -76 2 Z', '#1F2855', headG);
      PA('M -46 -32 C -18 -46 18 -46 46 -32 C 18 -38 -18 -38 -46 -32 Z', '#2C3B78', headG, { opacity: '0.45' });
    }

    // 2. Fixed-Length Bone 1: Upper Arm (length === L1 strictly! 0% stroke filled shadow capsule!)
    const upperShadowG = G({}, root);
    PA(`M 0 -22 L ${L1} -20 C ${L1 + 14} -20 ${L1 + 14} 20 ${L1} 20 L 0 22 C -14 22 -14 -22 0 -22 Z`, 'rgba(9,14,34,0.20)', upperShadowG);

    const upperG = G({}, root);
    CI(0, 0, 22, sleeveCol, upperG);
    PA(`M 0 -22 L ${L1} -20 C ${L1 + 14} -20 ${L1 + 14} 20 ${L1} 20 L 0 22 Z`, sleeveCol, upperG);
    PA(`M 0 -22 L ${L1} -20 L ${L1} -6 L 0 -6 Z`, sleeveShade, upperG, { opacity: '0.38' });

    // 3. Fixed-Length Bone 2: Forearm + Shirt Cuff + Chibi Hand + Prop Layer (length === L2 strictly! 0% stroke!)
    const foreShadowG = G({}, root);
    PA(`M 0 -20 L ${L2} -17 C ${L2 + 12} -17 ${L2 + 12} 17 ${L2} 17 L 0 20 C -12 20 -12 -20 0 -20 Z`, 'rgba(9,14,34,0.20)', foreShadowG);

    const foreG = G({}, root);
    CI(0, 0, 20, sleeveCol, foreG);
    PA(`M 0 -20 L ${L2 - 14} -17 L ${L2 - 14} 17 L 0 20 Z`, sleeveCol, foreG);
    // Tailored jacket sleeve cuff + crisp white shirt inner cuff
    R(L2 - 22, -19, 10, 38, sleeveShade, 4, foreG);
    R(L2 - 13, -16, 11, 32, '#FDFEFE', 4, foreG);

    // Chibi Hand anchored cleanly at wrist (L2, 0) — 0% stroke, matching chibi width!
    const handG = G({ transform: `translate(${L2}, 0)` }, foreG);
    // Prop behind fingers (if held between thumb/index, e.g. pen/note/stake)
    const propBackG = G({}, handG);
    // Soft palm bowl + thumb + 4 readable capsule fingers (top-down chibi silhouette)
    PA('M -4 -17 L 18 -18 C 30 -18 32 18 18 18 L -4 17 Z', '#FDFEFE', handG);
    // Thumb angled cleanly downward-forward (side grip)
    R(2, 8, 22, 12, '#FDFEFE', 6, handG, { transform: 'rotate(26 4 14)' });
    // Four rounded fingers (gentle taper, subtle separation shades without strokes)
    [-14, -5, 4].forEach((fy, fi) => {
      const fLen = fi === 1 ? 26 : 23;
      R(10, fy, fLen, 9, '#FDFEFE', 4.5, handG);
    });
    // Foreground prop layer (e.g. thumb/finger over edge or clip)
    const propFrontG = G({}, handG);

    return {
      root, bodyG, upperShadowG, upperG, foreShadowG, foreG, handG, propBackG, propFrontG,
      L1, L2, shDx, shDy, bendSign, lastSolve: null
    };
  }

  function updateTopDownRakaIK(rig, bx, by, wx, wy, opts = {}) {
    if (!rig) return null;
    const bodyRot = opts.bodyDeg || 0;
    rig.bodyG.setAttribute('transform', `translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${bodyRot.toFixed(2)})`);
    const rad = (bodyRot * Math.PI) / 180;
    const sx = bx + rig.shDx * Math.cos(rad) - rig.shDy * Math.sin(rad);
    const sy = by + rig.shDx * Math.sin(rad) + rig.shDy * Math.cos(rad);
    const sol = solveTwoBoneIK(sx, sy, wx, wy, rig.L1, rig.L2, opts.bendSign !== undefined ? opts.bendSign : rig.bendSign);

    rig.upperShadowG.setAttribute('transform', `translate(${(sol.sx + 6).toFixed(1)},${(sol.sy + 12).toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
    rig.upperG.setAttribute('transform', `translate(${sol.sx.toFixed(1)},${sol.sy.toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
    rig.foreShadowG.setAttribute('transform', `translate(${(sol.ex + 6).toFixed(1)},${(sol.ey + 12).toFixed(1)}) rotate(${sol.foreDeg.toFixed(2)})`);
    rig.foreG.setAttribute('transform', `translate(${sol.ex.toFixed(1)},${sol.ey.toFixed(1)}) rotate(${sol.foreDeg.toFixed(2)})`);
    const handRelDeg = opts.handWorldDeg !== undefined ? (opts.handWorldDeg - sol.foreDeg) : (opts.handRelDeg || 0);
    rig.handG.setAttribute('transform', `translate(${rig.L2},0) rotate(${handRelDeg.toFixed(2)})`);

    rig.lastSolve = sol;
    rig.root.setAttribute('data-sx', sol.sx.toFixed(2));
    rig.root.setAttribute('data-sy', sol.sy.toFixed(2));
    rig.root.setAttribute('data-ex', sol.ex.toFixed(2));
    rig.root.setAttribute('data-ey', sol.ey.toFixed(2));
    rig.root.setAttribute('data-fx', sol.fx.toFixed(2));
    rig.root.setAttribute('data-fy', sol.fy.toFixed(2));
    rig.root.setAttribute('data-l1', rig.L1.toFixed(2));
    rig.root.setAttribute('data-l2', rig.L2.toFixed(2));
    return sol;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    CAST_SPECS,
    drawCharacter,
    solveTwoBoneIK,
    drawTopDownRakaIK,
    updateTopDownRakaIK
  });
})(typeof window !== 'undefined' ? window : globalThis);
